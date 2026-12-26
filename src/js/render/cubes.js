// Drawing the cube look (data/cube-art.js): which figures have one, and frames cut out of their sheets.
let art3d = true;
const plainName = n =>
  n === 'necro_mail3d' ? 'necro' : n === 'tamer_bare3d' ? 'tamer' : n.endsWith('3d') ? n.slice(0, -2) : n;
const name3d = n => (art3d && HART[n + '3d'] && heroArt(n + '3d') ? n + '3d' : n);
// The same sheet at a third of the size, for what is drawn pixel by pixel (status effects, a foe bursting).
for (const k in CUBE_ART.figs) {
  const A = HART[k];
  HART[k + '_s'] = { ...A, fw: A.fw / 3, small: 1 };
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
// The share of its full size at which a sheet is wanted now. s: { art, cols, w, h, tall, done }, tall = tiles a full pixel spans.
// Heroes you do not play and bosses of other floors are big: they stay small until they are needed.
const sheetIdle = s => s.who && !!RUN && !!P && P.cls !== s.who && !(RUN.mons || []).some(m => m.t === s.who);
// Is s a figure the graphics card draws? Then it is made for exactly the size on the screen.
const isLive = s => camera && s.art.idle;
const sheetFit = s =>
  isLive(s)
    ? s.tall * TS * DPR
    : Math.min(sheetIdle(s) ? 0.35 : 1, Math.ceil(s.w * s.tall * TS * DPR * (DPR > 1.5 ? 1.15 : 1.5)) / s.w);
// The picture file of figure, tile or object sheet A. The page only knows its measures (A.file, tools/build.js): the
// picture comes as a script when it is first wanted, because a page opened from disk may not read other files.
function cubeFile(A) {
  if (A.base) return cubeFile(A.base);
  if (A.blob) return A.blob;
  const blob = src => {
    const raw = atob(src.slice(src.indexOf(',') + 1)),
      a = new Uint8Array(raw.length);
    for (let i = 0; i < a.length; i++) a[i] = raw.charCodeAt(i);
    return new Blob([a], { type: src.slice(5, src.indexOf(';')) });
  };
  if (A.src) return Promise.resolve(blob(A.src));
  return (A.blob = getScript(A.file).then(
    () => {
      const name = A.file.match(/([\w-]+)\.js/)[1],
        B = window.CUBES[name];
      window.CUBES[name] = null;
      if (!B || !B.src) throw Error('no picture in ' + A.file);
      return blob(B.src);
    },
    e => {
      A.blob = null;
      throw e;
    }
  ));
}
// Unpacks s and hands the picture to s.done(img, first): cells img.cw x img.ch, first = cell 0 at full size.
// It is scaled a few rows at a time, with a pause between, so the game never stands still for it.
async function makeSheet(s) {
  const fit = sheetFit(s),
    { w, h, cols } = s,
    cw = Math.max(1, Math.round(w * fit)),
    ch = Math.max(1, Math.round(h * fit));
  s.fit = fit;
  if (isLive(s)) {
    const old = [s.live, s.first];
    s.live = liveSheet(s.art, cw, ch, 1);
    s.first = liveSheet(s.art, Math.round(w * 1.4), Math.round(h * 1.4));
    s.done(s.live, s.first);
    for (const o of old) if (o && o.free) o.free();
    return;
  }
  if (s.first && s.first.free) s.first = null;
  const full = await createImageBitmap(await cubeFile(s.art)),
    rows = Math.round(full.height / h),
    img = document.createElement('canvas'),
    x = img.getContext('2d'),
    few = Math.max(1, Math.floor(600 / h));
  const gold = goldFig(s.art);
  s.first = s.first || (await createImageBitmap(full, 0, 0, w, h));
  if (gold && !s.first.gold) (s.first = gilded(s.first)).gold = 1;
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
  if (gold) {
    const g = gilded(img);
    x.clearRect(0, 0, img.width, img.height);
    x.drawImage(g, 0, 0);
  }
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
  await liveReady;
  while (sheetsDue.length) {
    const top = Math.max(...sheetsDue.map(o => o.hot | 0)),
      q = sheetsDue.find(o => (o.hot | 0) === top);
    sheetsDue = sheetsDue.filter(o => o !== q);
    q.hot = 0;
    await (q.make ? q.make() : makeSheet(q)).catch(e => {
      console.warn(e.message);
      // No connection: the old look stays, and it is tried again now and then.
      setTimeout(() => askSheet(q), 15000);
    });
  }
  sheetBusy = 0;
}
function sheetsFit() {
  clearTimeout(sheetT);
  sheetT = setTimeout(() => {
    for (const s of sheets) {
      if (!s.fit) continue;
      const f = sheetFit(s) / s.fit;
      if (isLive(s) ? Math.abs(f - 1) > 0.01 : f > 1.1 || f < 0.6) askSheet(s);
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
  if (img.cell) {
    const c = img.cell(k);
    if (c) x.drawImage(c, X + a * u, Y + b * u, w * u, h * u);
  } else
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
// ---------- a thin line around foes, so they stand out from the floor ----------
let foeLines = LS.get('ld_lines') !== 'off';
// Red: after you. Pale: it has not noticed you. Elites keep their own colour.
const foeLine = m =>
  !foeLines
    ? ''
    : m.subdued
      ? '#7ee06a'
      : isElite(m)
        ? AFX[m.afx[0]].c
        : m.awake
          ? '#ff5f52'
          : '#a99bb8';
// The line of each frame is made once, at the size on the screen; the ones not used for longest go first.
const lineAll = new Map(),
  LINE_MAX = 40e6;
let lineBytes = 0;
function drawLine(img, A, name, k, X, Y, S, col) {
  const [a, b, w, h] = A.cut,
    u = S / A.full,
    lw = Math.max(1.25, TS * 0.032),
    p = Math.ceil(lw) + 1,
    key = `${name},${k},${Math.round(S * DPR * 4)},${col}`;
  let c = lineAll.get(key);
  if (c) lineAll.delete(key);
  else {
    const cw = Math.ceil((w * u + 2 * p) * DPR),
      ch = Math.ceil((h * u + 2 * p) * DPR),
      ink = document.createElement('canvas'),
      x = ink.getContext('2d');
    ink.width = cw;
    ink.height = ch;
    x.scale(DPR, DPR);
    putFrame(x, img, A, k, p - a * u, p - b * u, S);
    x.globalCompositeOperation = 'source-in';
    x.fillStyle = col;
    x.fillRect(0, 0, cw, ch);
    c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    const y = c.getContext('2d');
    for (let i = 0; i < 8; i++)
      y.drawImage(ink, Math.cos((i * Math.PI) / 4) * lw * DPR, Math.sin((i * Math.PI) / 4) * lw * DPR);
  }
  // A frame the graphics card has yet to draw shows the one before: that line is not kept.
  if (!img.has || img.has(k)) {
    if (!c.kept) {
      c.kept = 1;
      lineBytes += c.width * c.height * 4;
    }
    lineAll.set(key, c);
    for (const [q, o] of lineAll) {
      if (lineBytes <= LINE_MAX) break;
      lineAll.delete(q);
      lineBytes -= o.width * o.height * 4;
    }
  }
  cx.drawImage(c, X + a * u - p, Y + b * u - p, c.width / DPR, c.height / DPR);
}
// Tiles and objects.
const cubeOn = () => art3d;
function cubeImg(A) {
  if (A && !A.ask) {
    A.ask = 1;
    cubeFile(A)
      .then(createImageBitmap)
      .then(
        im => (A.im = im),
        () => setTimeout(() => (A.ask = 0), 15000)
      );
  }
  return A && A.im;
}
// Has area bi cube tiles?
const cubeArea = bi => cubeOn() && !!CUBE_ART.tiles[bi];
// A cube tile of area bi. shade: walls beside a floor (1 above, 2 left, 4 right). lit false = remembered, tinted with mem.
function cubeTile(bi, k, shade, lit, mem) {
  const own = CUBE_ART.tiles[bi],
    A = own && own.at[k] == null ? CUBE_ART.pools : own,
    im = cubeImg(A),
    n = im && A.at[k],
    key = `3${bi},${k},${shade},${+lit}`;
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
// Lava or water. par: which of the 2 x 2 tiles of its pattern; m: sides with a shore; k: frame.
function cubePool(bi, lava, par, m, k, lit, mem) {
  const A = CUBE_ART.pools,
    im = cubeImg(A),
    c = lava ? 'l' : 'a',
    key = `3p${bi},${c},${par},${m},${k},${+lit}`;
  if (!im || A.at[`+${bi}${c}1`] == null) return null;
  if (texCache[key]) return texCache[key];
  const S = A.S,
    q = document.createElement('canvas'),
    x = q.getContext('2d'),
    put = n => x.drawImage(im, (n % A.cols) * S, ((n / A.cols) | 0) * S, S, S, 0, 0, S, S);
  q.width = q.height = S;
  q.fine = true;
  put(A.at[`${c}${par}${k}`]);
  for (const s of [2, 4, 8, 1]) if (m & s) put(A.at[`+${bi}${c}${s}`]);
  if (!lit) {
    x.globalAlpha = 1 - POOL_KEEP;
    x.fillStyle = `rgb(${mem.map(Math.round)})`;
    x.fillRect(0, 0, S, S);
  }
  return (texCache[key] = q);
}
function propSheet(A) {
  if (!A.ask) {
    A.ask = 1;
    askSheet({
      art: A,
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
// Draws an object; false if it has no cube picture.
function cubeProp(name, px, py, t, flip, alpha, sc, lift) {
  const A = cubeOn() && CUBE_ART.props.find(q => q.at[name]),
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
