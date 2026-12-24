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
// Draws frame k of sheet img, S wide, with its corner at (X, Y).
function putFrame(x, img, A, k, X, Y, S) {
  if (!A.cut) return x.drawImage(img, k * A.fw, 0, A.fw, A.fw, X, Y, S, S);
  const [a, b, w, h] = A.cut,
    u = S / A.full,
    was = x.imageSmoothingEnabled;
  x.imageSmoothingEnabled = true;
  x.imageSmoothingQuality = 'high';
  x.drawImage(img, (k % A.cols) * w, ((k / A.cols) | 0) * h, w, h, X + a * u, Y + b * u, w * u, h * u);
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
// Draws an object; false if it has no cube picture.
function cubeProp(name, px, py, t, flip, alpha, sc, lift) {
  const A = cubeOn() && CUBE_ART.props,
    p = A && A.at[name],
    im = p && cubeImg(A);
  if (!im) return false;
  const who = name === 'merchant' || name === 'peddler',
    flat = FLATP[name] || name.startsWith('rune'),
    k = p[0] + (p[1] > 1 && !reduced ? ((t / (who ? 160 : 130)) | 0) % p[1] : 0),
    S = TS * (flat ? 1.5 : 2.02) * (sc || 1);
  cx.save();
  cx.globalAlpha = alpha;
  cx.imageSmoothingEnabled = true;
  cx.imageSmoothingQuality = 'high';
  cx.translate(px + TS / 2, flat ? py + TS / 2 : py + TS * (who ? 0.848 : 0.72) - (lift || 0));
  if (flip) cx.scale(-1, 1);
  cx.drawImage(im, (k % A.cols) * 192, ((k / A.cols) | 0) * 192, 192, 192, -S / 2, flat ? -S / 2 : (-S * 156) / 192, S, S);
  cx.restore();
  return true;
}
