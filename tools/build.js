#!/usr/bin/env node
// Builds Lantern Deep from src/ into the files GitHub Pages serves.
//
//   node tools/build.js          (or: npm run build)
//
// Writes, at the repo root:
//   index.html                 - the web/PWA build (manifest, icons, service worker), fonts embedded
//   LanternDeep-portable.html  - one offline file, fonts embedded, no PWA bits
//   LanternDeep-portable.zip   - the portable file, zipped
//   CHANGELOG.md               - generated from NOTES in src/js/data/notes.js
// and sets the cache VERSION in sw.js from the game version plus a hash of the build,
// so installed copies pick up every change. No npm packages needed.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib'), crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..'), SRC = path.join(ROOT, 'src');
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const cfg = JSON.parse(read('build.json'));

function fill(text, marker, value) {
  const n = text.split(marker).length - 1;
  if (n !== 1) throw new Error(`template marker ${marker} found ${n} times`);
  return text.replace(marker, () => value);
}

// ---- assemble the game page ----
const css = cfg.css.map(f => `/* ==== ${f} ==== */\n` + read(f)).join('\n');
const art = packArt();
const js = fill(cfg.js.map(f => `// ==== ${f} ====\n` + read(f)).join('\n'), '/* @art */ {}', JSON.stringify(art.data));
for (const f of fs.readdirSync(path.join(SRC, 'js'), { recursive: true }))
  if (f.endsWith('.js') && !cfg.js.includes('js/' + f.split(path.sep).join('/')))
    throw new Error(`src/js/${f} is not listed in src/build.json`);

// syntax check: the game runs as one block in a classic (non-module) script
const game = '{\n' + js + '}\n';
try { new vm.Script(game, { filename: 'game.js' }); }
catch (e) { console.error('Syntax error in the game script:\n' + e.stack.split('\n').slice(0, 5).join('\n')); process.exit(1); }

let page = read('index.html');
page = fill(page, '/* @css */\n', css);
page = fill(page, '/* @js */\n', js);
const fonts = read('fonts.html');

const pwaHead =
  '<link rel="manifest" href="manifest.webmanifest">\n' +
  '<meta name="theme-color" content="#1b1420">\n' +
  '<link rel="icon" type="image/png" href="icon-192.png">\n' +
  '<link rel="apple-touch-icon" href="icon-192.png">\n\n';
const swTag = '<script>if("serviceWorker" in navigator&&location.protocol!=="file:"&&location.hash!=="#ldtest")addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));</script>\n';

const index = fill(fill(page, '<!-- @fonts -->\n', pwaHead + fonts), '</script>\n</body>', '</script>\n' + swTag + '</body>');
const portable = fill(page, '<!-- @fonts -->\n', fonts);
fs.writeFileSync(path.join(ROOT, 'index.html'), index);
fs.writeFileSync(path.join(ROOT, 'LanternDeep-portable.html'), portable);
fs.writeFileSync(path.join(ROOT, 'LanternDeep-portable.zip'), zip('LanternDeep-portable.html', Buffer.from(portable)));

// ---- service worker cache version ----
const ver = (js.match(/const GAMEVER = '([^']+)'/) || [])[1];
if (!ver) throw new Error('GAMEVER not found');
const hash = crypto.createHash('sha1').update(index).digest('hex').slice(0, 8);
const swPath = path.join(ROOT, 'sw.js');
const sw = fs.readFileSync(swPath, 'utf8').replace(/const VERSION = '[^']*';/, `const VERSION = 'ld-${ver}-${hash}';`);
fs.writeFileSync(swPath, sw);

// ---- changelog from the in-game patch notes ----
const NOTES = vm.runInNewContext(read('js/data/notes.js') + '\n;NOTES');
const md = h => h.replace(/<b>(.*?)<\/b>/g, '**$1**').replace(/<i>(.*?)<\/i>/g, '*$1*').replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
let log = '# Lantern Deep patch notes\n\nNewest changes first. The same notes are in the game under Camp → Patch notes.\n';
for (const n of NOTES) log += `\n## Version ${n.v}: ${md(n.t)}\n\n` + n.l.map(x => '- ' + md(x)).join('\n') + '\n';
fs.writeFileSync(path.join(ROOT, 'CHANGELOG.md'), log);

console.log(`built v${ver}: index.html ${(index.length / 1024).toFixed(0)} KB, ${cfg.js.length} scripts, ${art.n} art sprites, sw ld-${ver}-${hash}, ${NOTES.length} notes`);

// ---- image art: src/art/art.json lists folders of PNG strips; each becomes a sprite ----
// Packed as a palette plus one byte per pixel (0 = clear, as runs; two bytes past 255 colours), so the game builds its canvases
// at once, without waiting for images to load.
function packArt() {
  const dir = path.join(SRC, 'art'), data = {};
  if (!fs.existsSync(path.join(dir, 'art.json'))) return { data, n: 0 };
  const groups = JSON.parse(fs.readFileSync(path.join(dir, 'art.json'), 'utf8'));
  for (const [g, G] of Object.entries(groups)) {
    if (g[0] === '_') continue;
    for (const k of Object.keys(G.each || {}))
      if (!fs.existsSync(path.join(dir, G.dir, k + '.png'))) throw new Error(`art.json ${g}.each.${k}: no ${G.dir}/${k}.png`);
    for (const f of fs.readdirSync(path.join(dir, G.dir)).filter(f => f.endsWith('.png')).sort()) {
      const name = f.slice(0, -4), img = readPng(path.join(dir, G.dir, f));
      if (img.h !== G.frame || img.w % G.frame) throw new Error(`art ${G.dir}/${f}: ${img.w}x${img.h} is not a strip of ${G.frame}px frames`);
      if (data[name]) throw new Error(`art name ${name} is used twice`);
      const pal = new Map(), ix = new Uint32Array(img.w * img.h);
      for (let i = 0; i < ix.length; i++) {
        if (img.px[i * 4 + 3] < 128) continue;
        const k = img.px.slice(i * 4, i * 4 + 3).toString('hex');
        if (!pal.has(k)) pal.set(k, pal.size + 1);
        ix[i] = pal.get(k);
      }
      // one byte a pixel, or two (little-endian) for strips with more than 255 colours; one-byte strips
      // store runs of clear pixels as 0 then the run length (1-255), which halves most art
      const b = pal.size > 255 ? 2 : 1;
      let idx;
      if (b === 2) {
        idx = Buffer.alloc(ix.length * 2);
        ix.forEach((v, i) => idx.writeUInt16LE(v, i * 2));
      } else {
        const o = [];
        for (let i = 0; i < ix.length; ) {
          if (ix[i]) { o.push(ix[i++]); continue; }
          let r = 0;
          while (i < ix.length && !ix[i] && r < 255) { i++; r++; }
          o.push(0, r);
        }
        idx = Buffer.from(o);
      }
      const E = (G.each || {})[name] || {};
      data[name] = { g, fw: G.frame, fh: G.frame, n: img.w / G.frame, foot: E.foot ?? G.foot, size: E.size ?? G.size, lift: E.lift ?? G.lift ?? 0, b, rle: b === 1 ? 1 : 0, pal: [...pal.keys()].join(''), px: idx.toString('base64') };
      if (E.fs) Object.assign(data[name], { fs: E.fs, ff: E.ff || E.fs.map(() => data[name].foot) });
    }
  }
  return { data, n: Object.keys(data).length };
}
// Reads an 8-bit PNG (RGBA, RGB, grey or palette; not interlaced) into RGBA pixels.
function readPng(file) {
  const b = fs.readFileSync(file);
  if (b.readUInt32BE(0) !== 0x89504e47) throw new Error(file + ' is not a PNG');
  let o = 8, w, h, depth, type, inter, plte, trns;
  const idat = [];
  while (o < b.length) {
    const len = b.readUInt32BE(o), t = b.toString('latin1', o + 4, o + 8), d = b.subarray(o + 8, o + 8 + len);
    if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); depth = d[8]; type = d[9]; inter = d[12]; }
    else if (t === 'PLTE') plte = d;
    else if (t === 'tRNS') trns = d;
    else if (t === 'IDAT') idat.push(d);
    o += 12 + len;
  }
  if (depth !== 8 || inter) throw new Error(file + ': only 8-bit, non-interlaced PNGs');
  const ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type], raw = zlib.inflateSync(Buffer.concat(idat)), st = w * ch;
  const out = Buffer.alloc(w * h * 4), line = Buffer.alloc(st), prev = Buffer.alloc(st);
  for (let y = 0; y < h; y++) {
    const ft = raw[y * (st + 1)], src = raw.subarray(y * (st + 1) + 1, (y + 1) * (st + 1));
    for (let i = 0; i < st; i++) {
      const a = i >= ch ? line[i - ch] : 0, up = prev[i], c = i >= ch ? prev[i - ch] : 0;
      let v = src[i];
      if (ft === 1) v += a; else if (ft === 2) v += up; else if (ft === 3) v += (a + up) >> 1;
      else if (ft === 4) { const p = a + up - c, pa = Math.abs(p - a), pb = Math.abs(p - up), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? up : c; }
      line[i] = v & 255;
    }
    for (let x = 0; x < w; x++) {
      const q = (y * w + x) * 4, s = line.subarray(x * ch, x * ch + ch);
      if (type === 6) s.copy(out, q);
      else if (type === 2) { s.copy(out, q); out[q + 3] = 255; }
      else if (type === 0 || type === 4) { out[q] = out[q + 1] = out[q + 2] = s[0]; out[q + 3] = type === 4 ? s[1] : 255; }
      else { plte.copy(out, q, s[0] * 3, s[0] * 3 + 3); out[q + 3] = trns && s[0] < trns.length ? trns[s[0]] : 255; }
    }
    line.copy(prev);
  }
  return { w, h, px: out };
}

// minimal single-file zip (deflate)
function zip(name, data) {
  const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  let crc = 0xffffffff; for (const b of data) crc = crcT[(crc ^ b) & 0xff] ^ (crc >>> 8); crc = (crc ^ 0xffffffff) >>> 0;
  const comp = zlib.deflateRawSync(data, { level: 9 }), fn = Buffer.from(name);
  const time = 0, date = ((2026 - 1980) << 9) | (1 << 5) | 1; // fixed date, so the same build gives the same zip
  const head = (sig, central) => { const b = Buffer.alloc(central ? 46 : 30); let o = 0; const w32 = v => { b.writeUInt32LE(v >>> 0, o); o += 4; }, w16 = v => { b.writeUInt16LE(v, o); o += 2; };
    w32(sig); if (central) w16(20); w16(20); w16(0); w16(8); w16(time); w16(date); w32(crc); w32(comp.length); w32(data.length); w16(fn.length); w16(0);
    if (central) { w16(0); w16(0); w16(0); w32(0); w32(0); } return b; };
  const local = Buffer.concat([head(0x04034b50, false), fn, comp]), cen = Buffer.concat([head(0x02014b50, true), fn]);
  const end = Buffer.alloc(22); end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(1, 8); end.writeUInt16LE(1, 10);
  end.writeUInt32LE(cen.length, 12); end.writeUInt32LE(local.length, 16);
  return Buffer.concat([local, cen, end]);
}
