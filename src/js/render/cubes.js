// Drawing the cube look (data/cube-art.js): which figures have one, and frames cut out of their sheets.
let art3d = true;
const plainName = n => (n.endsWith('3d') ? n.slice(0, -2) : n);
const name3d = n => (art3d && HART[n + '3d'] && heroArt(n + '3d') ? n + '3d' : n);
// The same sheet at a third of the size, for what is drawn pixel by pixel (status effects, a foe bursting).
for (const k in CUBE_ART.figs) {
  const A = HART[k];
  HART[k + '_s'] = { ...A, fw: A.fw / 3, src: null };
}
const smallName = n => (HART[n + '_s'] ? n + '_s' : n);
// ---------- sheets at the size they are drawn ----------
// A sheet unpacked at full size takes 10 to 100 MB, all of them over 1 GB, and the graphics card has to scale every
// frame of it down again. So each is unpacked once, away from the game's own thread, at a little over the size its
// frames have on the screen, and the full one is let go. A new zoom makes them again; the old ones serve meanwhile.
const sheets = [];
let sheetsDue = [],
  sheetBusy = 0,
  sheetT = 0;
// The share of its full size at which a sheet is wanted now. s: { src, cols, w, h, tall, done }, tall = tiles a full pixel spans.
// Heroes you do not play and bosses of other floors are big: they stay small until they are needed.
const sheetIdle = s => s.who && !!RUN && !!P && P.cls !== s.who && !(RUN.mons || []).some(m => m.t === s.who);
const sheetFit = s =>
  Math.min(sheetIdle(s) ? 0.35 : 1, Math.ceil(s.w * s.tall * TS * DPR * (DPR > 1.5 ? 1.15 : 1.5)) / s.w);
function sheetBlob(src) {
  const raw = atob(src.slice(src.indexOf(',') + 1)),
    a = new Uint8Array(raw.length);
  for (let i = 0; i < a.length; i++) a[i] = raw.charCodeAt(i);
  return new Blob([a], { type: src.slice(5, src.indexOf(';')) });
}
// Unpacks s and hands the picture to s.done(img, first): cells img.cw x img.ch, first = cell 0 at full size.
// It is scaled a few rows at a time, with a pause between, so the game never stands still for it.
async function makeSheet(s) {
  const fit = sheetFit(s),
    { w, h, cols } = s,
    cw = Math.max(1, Math.round(w * fit)),
    ch = Math.max(1, Math.round(h * fit));
  s.fit = fit;
  const full = await createImageBitmap(sheetBlob(s.src)),
    rows = Math.round(full.height / h),
    img = document.createElement('canvas'),
    x = img.getContext('2d'),
    few = Math.max(1, Math.floor(600 / h));
  s.first = s.first || (await createImageBitmap(full, 0, 0, w, h));
  img.width = cw * cols;
  img.height = ch * rows;
  for (let r = 0; r < rows; r += few) {
    const n = Math.min(few, rows - r),
      part = await createImageBitmap(full, 0, r * h, w * cols, n * h, {
        resizeWidth: cw * cols,
        resizeHeight: ch * n,
        resizeQuality: 'high'
      });
    x.drawImage(part, 0, r * ch);
    part.close();
    await new Promise(ok => setTimeout(ok, 4));
  }
  full.close();
  img.cw = cw;
  img.ch = ch;
  s.done(img, s.first);
}
// One at a time, so that only one is ever there at full size. What the screen is asking for (hot) goes first,
// your hero before the rest.
async function askSheet(s) {
  if (!sheets.includes(s)) sheets.push(s);
  if (!sheetsDue.includes(s)) sheetsDue.push(s);
  if (sheetBusy) return;
  sheetBusy = 1;
  // Wait for the rest of the game to be read.
  await null;
  while (sheetsDue.length) {
    const top = Math.max(...sheetsDue.map(o => o.hot | 0)),
      q = sheetsDue.find(o => (o.hot | 0) === top);
    sheetsDue = sheetsDue.filter(o => o !== q);
    q.hot = 0;
    await makeSheet(q).catch(e => console.warn('sheet', e));
  }
  sheetBusy = 0;
}
function sheetsFit() {
  clearTimeout(sheetT);
  sheetT = setTimeout(() => {
    for (const s of sheets) {
      if (!s.fit) continue;
      const f = sheetFit(s) / s.fit;
      if (f > 1.1 || f < 0.6) askSheet(s);
    }
  }, 300);
}
// Draws frame k of sheet img, S wide, with its corner at (X, Y).
function putFrame(x, img, A, k, X, Y, S) {
  if (!A.cut) return x.drawImage(img, k * A.fw, 0, A.fw, A.fw, X, Y, S, S);
  const [a, b, w, h] = A.cut,
    u = S / A.full,
    cw = img.cw || w,
    ch = img.ch || h,
    was = x.imageSmoothingEnabled;
  x.imageSmoothingEnabled = true;
  // Only much smaller pictures need the slow, careful scaling.
  x.imageSmoothingQuality = x !== cx && cw > 2 * w * u ? 'high' : 'low';
  x.drawImage(img, (k % A.cols) * cw, ((k / A.cols) | 0) * ch, cw, ch, X + a * u, Y + b * u, w * u, h * u);
  x.imageSmoothingEnabled = was;
}
// One frame in a single colour, A.fw pixels wide. Always the same canvas: use it at once.
let inkC = null;
function inkFrame(img, A, k, col) {
  inkC = inkC || document.createElement('canvas');
  const n = (inkC.width = inkC.height = A.fw),
    x = inkC.getContext('2d');
  putFrame(x, img, A, k, 0, 0, n);
  x.globalCompositeOperation = 'source-in';
  x.fillStyle = col;
  x.fillRect(0, 0, n, n);
  return inkC;
}
// Tiles and objects. The start screen keeps its drawn room.
const cubeOn = () => art3d && modal !== 'camp';
const cubeImg = A => {
  if (!A) return null;
  if (!A.im) {
    A.im = new Image();
    A.im.src = A.src;
  }
  return A.im.complete && A.im.naturalWidth ? A.im : null;
};
const cubeCrypt = bi => bi === 0 && cubeOn();
// A cube tile. shade: walls beside a floor (1 above, 2 left, 4 right). lit false = remembered, tinted with mem.
function cubeTile(k, shade, lit, mem) {
  const A = CUBE_ART.tiles,
    im = cubeImg(A),
    n = im && A.at[k],
    key = `3${k},${shade},${+lit}`;
  if (!im || n == null) return null;
  if (texCache[key]) return texCache[key];
  const S = A.S,
    c = document.createElement('canvas'),
    x = c.getContext('2d');
  c.width = c.height = S;
  c.fine = true;
  x.drawImage(im, (n % A.cols) * S, ((n / A.cols) | 0) * S, S, S, 0, 0, S, S);
  const dark = (x1, y1, a) => {
    const g = x.createLinearGradient(x1 < 0 ? S : 0, 0, x1 < 0 ? S + x1 * S : x1 * S, y1 * S);
    g.addColorStop(0, `rgba(8,4,12,${a})`);
    g.addColorStop(1, 'rgba(8,4,12,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, S, S);
  };
  if (shade & 1) dark(0, 0.24, 0.55);
  if (shade & 2) dark(0.12, 0, 0.4);
  if (shade & 4) dark(-0.08, 0, 0.3);
  if (!lit) {
    x.globalAlpha = 0.74;
    x.fillStyle = `rgb(${mem.map(Math.round)})`;
    x.fillRect(0, 0, S, S);
  }
  return (texCache[key] = c);
}
function propSheet(A) {
  if (!A.ask) {
    A.ask = 1;
    askSheet({
      src: A.src,
      cols: A.cols,
      w: 192,
      h: 192,
      tall: 2.02 / 192,
      hot: 3,
      done: img => (A.im = img)
    });
  }
  return A.im;
}
// Angled corners. Where two walls meet, the inner corner is filled as far as the eight-sided slabs are cut; an outer
// corner loses a little of its edge. Looks only: the grid stays square, and all of this lies where nobody can step.
// Returns which pieces lie over tile (x, y), two bits a piece (left, right), in the order of CORNER_BITS; 0 for none.
const CORNER_BITS = 'abcdeghi';
const isWall = (x, y) => !inb(x, y) || tiles[I(x, y)] === 0 || tiles[I(x, y)] === 5;
function cornersOf(x, y) {
  let b = 0;
  const up = isWall(x, y - 1),
    down = isWall(x, y + 1);
  if (!isWall(x, y)) {
    if (up || down)
      for (const s of [0, 1]) if (isWall(x + 2 * s - 1, y)) b |= ((up ? 1 : 0) | (down ? 16 : 0)) << s;
    return b;
  }
  const openUp = isKnownOpen(x, y - 1),
    openDown = isKnownOpen(x, y + 1);
  for (const s of [0, 1]) {
    const i = x + 2 * s - 1,
      open = isKnownOpen(i, y);
    if (!openUp && !openDown && !open) continue;
    if (openDown) b |= isWall(i, y + 1) ? 4 << s : open && isKnownOpen(i, y + 1) ? 64 << s : 0;
    if (open && !openDown && isWall(i, y + 1)) b |= 1024 << s;
    if (open && isWall(i, y - 1)) b |= 4096 << s;
    if (openUp) b |= isWall(i, y - 1) ? 16384 << s : open && isKnownOpen(i, y - 1) ? 256 << s : 0;
  }
  return b;
}
// Tile c with these pieces laid over it, kept with c. lit and mem as in cubeTile.
function withCorners(c, bits, lit, mem) {
  const A = CUBE_ART.tiles,
    im = cubeImg(A),
    key = bits * 2 + +lit;
  if (!im || A.at['+a0'] == null) return c;
  const kept = (c.cor = c.cor || {});
  if (kept[key]) return kept[key];
  const S = A.S,
    make = () => {
      const q = document.createElement('canvas');
      q.width = q.height = S;
      return q;
    },
    over = make(),
    x = over.getContext('2d');
  [...CORNER_BITS].forEach((k, i) => {
    for (const s of [0, 1]) {
      const n = A.at['+' + k + s];
      if (bits & (1 << (2 * i + s)))
        x.drawImage(im, (n % A.cols) * S, ((n / A.cols) | 0) * S, S, S, 0, 0, S, S);
    }
  });
  if (!lit) {
    x.globalCompositeOperation = 'source-atop';
    x.globalAlpha = 0.74;
    x.fillStyle = `rgb(${mem.map(Math.round)})`;
    x.fillRect(0, 0, S, S);
  }
  const out = make(),
    o = out.getContext('2d');
  o.imageSmoothingEnabled = !!c.fine;
  o.drawImage(c, 0, 0, S, S);
  o.drawImage(over, 0, 0);
  out.fine = true;
  return (kept[key] = out);
}
// Draws an object; false if it has no cube picture.
function cubeProp(name, px, py, t, flip, alpha, sc, lift) {
  const A = cubeOn() && CUBE_ART.props,
    p = A && A.at[name],
    im = p && propSheet(A);
  if (!im) return false;
  const who = name === 'merchant' || name === 'peddler',
    flat = FLATP[name] || name.startsWith('rune'),
    k = p[0] + (p[1] > 1 && !reduced ? ((t / (who ? 160 : 130)) | 0) % p[1] : 0),
    S = TS * (flat ? 1.5 : 2.02) * (sc || 1);
  cx.save();
  cx.globalAlpha = alpha;
  cx.imageSmoothingEnabled = true;
  cx.translate(px + TS / 2, flat ? py + TS / 2 : py + TS * (who ? 0.848 : 0.72) - (lift || 0));
  if (flip) cx.scale(-1, 1);
  cx.drawImage(
    im,
    (k % A.cols) * im.cw,
    ((k / A.cols) | 0) * im.ch,
    im.cw,
    im.ch,
    -S / 2,
    flat ? -S / 2 : (-S * 156) / 192,
    S,
    S
  );
  cx.restore();
  return true;
}
