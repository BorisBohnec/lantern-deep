/* ---------- sprites ---------- */
const sprCache = {},
  iconCache = {};
function bloodRows(rows) {
  let h = 7;
  return rows.map((r, j) =>
    r
      .split('')
      .map((ch, i) => {
        if (ch === '.' || ch === 'k') return ch;
        h = (h * 31 + i * 17 + j * 13) % 97;
        return h % 7 === 0 ? 'R' : h % 13 === 0 ? 'r' : ch;
      })
      .join('')
  );
}
function sprite(name) {
  if (sprCache[name]) return sprCache[name];
  if (artOf(name)) return (sprCache[name] = { art: 1 });
  name = name.replace(/@\d+$/, '');
  const bl = name.endsWith('~b'),
    rows = bl ? bloodRows(SPR[name.slice(0, -2)] || SPR.relic) : SPR[name] || SPR.relic;
  const N = rows.length;
  const mk = fn => {
    const c = document.createElement('canvas');
    c.width = c.height = N + 2;
    const x = c.getContext('2d');
    fn(x);
    return c;
  };
  const paint = (x, ox, oy, col) =>
    rows.forEach((r, j) => {
      for (let i = 0; i < r.length; i++) {
        const ch = r[i];
        if (ch !== '.') {
          x.fillStyle = col || PAL[ch] || '#fff';
          x.fillRect(i + 1 + ox, j + 1 + oy, 1, 1);
        }
      }
    });
  const c = mk(x => {
    for (const [ox, oy] of DIRS) paint(x, ox, oy, '#0a0610');
    paint(x, 0, 0);
  });
  const w = mk(x => paint(x, 0, 0, '#ffffff'));
  return (sprCache[name] = { c, w });
}
const decoCache = {};
function decoSprite(name) {
  if (decoCache[name]) return decoCache[name];
  if (artOf(name)) {
    // art decor: the first frame cropped to the figure, darkened like the 8x8 decor unless it gives light
    const [bx, by, bs] = artBox(artOf(name)),
      f = artFrame(name, 2),
      c = document.createElement('canvas');
    c.width = c.height = bs * 2;
    const x = c.getContext('2d');
    x.drawImage(f, bx * 2, by * 2, bs * 2, bs * 2, 0, 0, bs * 2, bs * 2);
    if (name !== 'candle' && name !== 'crystal') {
      x.globalCompositeOperation = 'source-atop';
      x.fillStyle = 'rgba(0,0,0,.38)';
      x.fillRect(0, 0, c.width, c.height);
    }
    return (decoCache[name] = c);
  }
  const rows = SPR[name] || SPR.bones,
    N = rows.length,
    c = document.createElement('canvas');
  c.width = c.height = N + 1;
  const x = c.getContext('2d');
  const dim = (hex, k) => {
    const v = parseInt(hex.slice(1), 16);
    return `rgb(${(((v >> 16) & 255) * k) | 0},${(((v >> 8) & 255) * k) | 0},${((v & 255) * k) | 0})`;
  };
  const light = name === 'candle' || name === 'crystal';
  rows.forEach((r, j) => {
    for (let i = 0; i < r.length; i++) {
      const ch = r[i];
      if (ch === '.') continue;
      x.fillStyle = 'rgba(0,0,0,.45)';
      x.fillRect(i + 1, j + 1, 1, 1);
    }
  });
  rows.forEach((r, j) => {
    for (let i = 0; i < r.length; i++) {
      const ch = r[i];
      if (ch === '.') continue;
      x.fillStyle = light ? PAL[ch] || '#fff' : dim(PAL[ch] || '#ffffff', 0.62);
      x.fillRect(i, j, 1, 1);
    }
  });
  return (decoCache[name] = c);
}
function icon(name) {
  if (iconCache[name]) return iconCache[name];
  const c = document.createElement('canvas');
  c.width = c.height = 40;
  const x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  if (artOf(name)) artIcon(name, x);
  else x.drawImage(sprite(name).c, 0, 0, 40, 40);
  return (iconCache[name] = c.toDataURL());
}

/* ---------- map ---------- */
function genNoise() {
  for (let i = 0; i < noise.length; i++) {
    let h = Math.imul(i + 1, 374761393) ^ Math.imul(RUN.floor + 7, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    noise[i] = ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
}
