#!/usr/bin/env node
// Builds Lantern Deep from src/ into the files GitHub Pages serves.
//
//   node tools/build.js          (or: npm run build)
//
// Writes, at the repo root:
//   index.html                 - the web/PWA build (manifest, icons, service worker), fonts embedded
//   LanternDeep-portable.html  - one offline file with fonts and models, no PWA bits (only the zip is kept in git)
//   LanternDeep-portable.zip   - the portable file, zipped
//   (index.html also plays the music in music/, which the portable file does not have)
//   (index.html also loads the pictures in cubes/ as it needs them; the portable file holds the tiles, objects and models)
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
let js = cfg.js.map(f => `// ==== ${f} ====\n` + read(f)).join('\n');
// Exported runs name the build they were played on, so tools/replay.js can find it in git.
js = fill(js, '@build', crypto.createHash('sha1').update(js).digest('hex').slice(0, 10));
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

// ---- the cube art from cubes/ (see tools/cube-import.js): the page gets the measures, cubeFile() fetches a picture ----
const cubes = fs.readdirSync(path.join(ROOT, 'cubes')).filter(f => f.endsWith('.js')).sort().map(f => ({ f, js: fs.readFileSync(path.join(ROOT, 'cubes', f), 'utf8') }));
const sha = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const art = {};
for (const c of cubes) vm.runInNewContext(c.js, { window: { CUBES: art }, CUBES: art });
for (const c of cubes) {
  const A = art[c.f.slice(0, -3)];
  delete A.src;
  A.file = `cubes/${c.f}?v=${sha(c.js)}`;
}
// The models themselves and what draws them (tools/live). The portable file has no photographs of figures, only these.
const live = ['engine', 'models'].map(f => ({ f: `live/${f}.js`, js: fs.readFileSync(path.join(ROOT, 'live', f + '.js'), 'utf8') }));
const cubeTags = live.map(l => `<link rel="preload" as="script" href="${l.f}?v=${sha(l.js)}">\n`).join('') + `<script>window.CUBES=${JSON.stringify(art)};window.CUBE_LIVE=${JSON.stringify(live.map(l => `${l.f}?v=${sha(l.js)}`))};</script>\n`;
// The music (src/js/audio/music.js): the page knows every file and its hash. The portable file has no music.
const music = fs.readdirSync(path.join(ROOT, 'music')).filter(f => f.endsWith('.mp3')).sort().map(f => ({ f: `music/${f}`, b: fs.readFileSync(path.join(ROOT, 'music', f)) }));
const musicTag = `<script>window.MUSIC=${JSON.stringify(Object.fromEntries(music.map(m => [m.f.slice(6, -4), `${m.f}?v=${sha(m.b)}`])))};</script>\n`;
const figures = Object.fromEntries(Object.entries(art).filter(([k]) => k.endsWith('3d')));
const inline = s => `<script>${s.replace(/<\/script/g, '<\\/script')}</script>\n`;
const cubeInline = inline(`window.CUBES=${JSON.stringify(figures)};`) + cubes.filter(c => !c.f.endsWith('3d.js')).map(c => inline(c.js)).join('') + live.map(l => inline(l.js)).join('');

const pwaHead =
  '<link rel="manifest" href="manifest.webmanifest">\n' +
  '<meta name="theme-color" content="#1b1420">\n' +
  '<link rel="icon" type="image/png" href="icon-192.png">\n' +
  '<link rel="apple-touch-icon" href="icon-192.png">\n\n';
const swTag = '<script>if("serviceWorker" in navigator&&location.protocol!=="file:"&&location.hash!=="#ldtest")addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));</script>\n';

const index = fill(fill(page, '<!-- @fonts -->\n', pwaHead + fonts + cubeTags + musicTag), '</script>\n</body>', '</script>\n' + swTag + '</body>');
const portable = fill(page, '<!-- @fonts -->\n', fonts + cubeInline);
fs.writeFileSync(path.join(ROOT, 'index.html'), index);
fs.writeFileSync(path.join(ROOT, 'LanternDeep-portable.html'), portable);
fs.writeFileSync(path.join(ROOT, 'LanternDeep-portable.zip'), zip('LanternDeep-portable.html', Buffer.from(portable)));

// ---- node tools/build.js --play <folder>: the test copy, with buttons, everything unlocked and its own saves ----
if (process.argv[2] === '--play') {
  const dir = process.argv[3], out = path.join(dir, 'cubes');
  fs.mkdirSync(out, { recursive: true });
  for (const c of cubes) fs.writeFileSync(path.join(out, c.f), c.js);
  fs.mkdirSync(path.join(dir, 'live'), { recursive: true });
  for (const l of live) fs.writeFileSync(path.join(dir, l.f), l.js);
  fs.mkdirSync(path.join(dir, 'music'), { recursive: true });
  for (const m of music) fs.writeFileSync(path.join(dir, m.f), m.b);
  const play = fill(page, '<!-- @fonts -->\n', '<script>window.LDTEST=1;</script>\n' + fonts + (cubeTags + musicTag).replace(/\?v=\w+/g, ''));
  const about = 'Lantern Deep, test copy: a playable turn-based dungeon crawler in the browser. Seven heroes made of cubes, a crypt, caverns and a forge, ambushes on sleeping monsters. Dark pixel look, keyboard and mouse.';
  fs.writeFileSync(path.join(dir, 'index.html'), play.replace(/(['"`])ld_/g, '$1ldall_').replace('<title>Lantern Deep<', `<meta name="claude:search" content="${about}">\n<title>Lantern Deep (cube version)<`));
}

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

console.log(`built v${ver}: index.html ${(index.length / 1024).toFixed(0)} KB, ${cfg.js.length} scripts, sw ld-${ver}-${hash}, ${NOTES.length} notes`);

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
