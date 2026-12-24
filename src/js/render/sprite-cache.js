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
// Relic ('relic:id') and ability ('ab:id') pictures are drawn as they are: their outline is part of the drawing.
const drawn = name => name.startsWith('relic:') || name.startsWith('ab:');
function relicSprite(name) {
  const ab = name.startsWith('ab:'),
    rows = ab ? ABIL_ART[name.slice(3)] : RELIC_ART[name.slice(6)],
    pal = ab ? ABIL_PAL : RELIC_PAL,
    mk = col => {
      const c = document.createElement('canvas');
      c.width = c.height = rows.length;
      const x = c.getContext('2d');
      rows.forEach((r, j) => {
        for (let i = 0; i < r.length; i++)
          if (r[i] !== '.') {
            x.fillStyle = col || pal[r[i]];
            x.fillRect(i, j, 1, 1);
          }
      });
      return c;
    };
  return (sprCache[name] = { c: mk(), w: mk('#ffffff') });
}
function sprite(name) {
  if (sprCache[name]) return sprCache[name];
  if (drawn(name)) return relicSprite(name);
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
// Strips (HART): each is loaded once. Its white copy, for hit flashes, is made the first time it is needed.
const artCache = {};
function artTint(img, col) {
  const w = document.createElement('canvas');
  w.width = img.width;
  w.height = img.height;
  const x = w.getContext('2d');
  x.drawImage(img, 0, 0);
  x.globalCompositeOperation = 'source-in';
  x.fillStyle = col;
  x.fillRect(0, 0, w.width, w.height);
  return w;
}
const artWhite = c => c.w || (c.w = artTint(c.img, '#ffffff'));
// The pixels of one frame, for a slain foe to burst into.
function artPixels(name, k) {
  const c = heroArt(name);
  if (!c) return null;
  const n = HART[name].fw,
    p = document.createElement('canvas');
  p.width = p.height = n;
  const x = p.getContext('2d');
  putFrame(x, c.img, HART[name], k, 0, 0, n);
  return x.getImageData(0, 0, n, n).data;
}
function heroArt(cls) {
  const A = HART[cls];
  if (!A) return null;
  if (A.small) return heroArt(cls.slice(0, -2));
  let c = artCache[cls];
  if (!c) {
    c = artCache[cls] = { ok: false };
    if (A.cut) {
      const [, , w, h] = A.cut;
      c.r = cls === 'berserker3d';
      askSheet(
        (c.due = {
          art: A,
          who: CLASSES[plainName(cls)] || (MON[plainName(cls)] || {}).boss ? plainName(cls) : '',
          cols: A.cols,
          w,
          h,
          tall: A.size / A.full,
          done(img, first) {
            const was = c.ok;
            c.img = img;
            c.first = first;
            c.ok = true;
            if (!was && RUN && P && P.cls === plainName(cls) && !modal) renderUI();
          }
        })
      );
      return null;
    }
    const img = new Image();
    img.onload = () => {
      // A red copy, laid over the Berserker as rage builds.
      if (cls === 'berserker') c.r = artTint(img, '#ff2d1f');
      c.img = img;
      c.ok = true;
      // Portraits put on screen before the art had loaded.
      if (c.old) for (const i of document.querySelectorAll('img')) if (i.src === c.old) i.src = icon(cls);
    };
    img.src = A.src;
  }
  // Asked for again before it is there: something wants to show it.
  if (!c.ok && c.due) c.due.hot = P && P.cls === c.due.who ? 2 : 1;
  return c.ok ? c : null;
}
// Old sprite name -> the dungeon picture (PROPS) that menus show for it.
const ICON_PROP = {
  potion: 'potion',
  bomb: 'bomb',
  frost: 'frost',
  bark: 'bark',
  oil: 'oil',
  ether: 'ether',
  caltrops: 'caltrops',
  horn: 'horn',
  net: 'net',
  scrollF: 'flame',
  scrollB: 'blink',
  scrollM: 'map',
  knives: 'knives',
  key: 'key',
  hellkey: 'hellkey',
  gold: 'gold',
  forge: 'forge',
  meat: 'meat',
  crate: 'crate',
  keg: 'keg'
};
function icon(name) {
  const n3 = name3d(name);
  if (n3 !== name) {
    if (iconCache[n3]) return iconCache[n3];
    const c = document.createElement('canvas'),
      A = HART[n3],
      [ix, iy, iw] = A.icon,
      u = 120 / iw;
    c.width = c.height = 120;
    putFrame(c.getContext('2d'), heroArt(n3).first, A, 0, -ix * u, -iy * u, A.full * u);
    return (iconCache[n3] = c.toDataURL());
  }
  if (iconCache[name]) return iconCache[name];
  // Relics are 22 pixels wide, so 44 keeps every pixel the same size.
  const S = drawn(name) ? 44 : 40,
    c = document.createElement('canvas');
  c.width = c.height = S;
  const x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  const pa = TILE_ART && ICON_PROP[name] && propImg.ok && PROPS.at[ICON_PROP[name]];
  if (pa) {
    // Small things fill the icon; big ones are shown whole.
    const big = name === 'forge' || name === 'crate' || name === 'keg',
      w = big ? 32 : 24;
    x.drawImage(
      propImg.c,
      (pa[0] % PROPS.cols) * 48 + 22.5 - w / 2,
      ((pa[0] / PROPS.cols) | 0) * 48 + 47 - w,
      w,
      w,
      0,
      0,
      40,
      40
    );
    return (iconCache[name] = c.toDataURL());
  }
  // A hero with hand-drawn art shows its default pose (until the art has loaded, the old sprite, not cached).
  const art = HART[name] && heroArt(name);
  if (HART[name] && !art) {
    x.drawImage(sprite(name).c, 0, 0, 40, 40);
    return (artCache[name].old = c.toDataURL());
  }
  if (art) {
    const [ix, iy, iw] = HART[name].icon || [0, 0, HART[name].fw];
    x.drawImage(art.img, ix, iy, iw, iw, 0, 0, 40, 40);
  } else x.drawImage(sprite(name).c, 0, 0, S, S);
  return (iconCache[name] = c.toDataURL());
}
// Unpacked in this order: objects, monsters, bosses. Cube heroes load when they are chosen (name3d).
CUBE_ART.props.forEach(propSheet);
// The heroes come before the tiles of later areas.
cubeImg(CUBE_ART.tiles[0]);
liveReady.then(() => [...CUBE_ART.tiles, CUBE_ART.pools].forEach(cubeImg));
for (const k in HART)
  if (!(HART[k].cut && (CLASSES[plainName(k)] || (MON[plainName(k)] || {}).boss))) heroArt(k);
for (const k in HART) if (HART[k].cut && (MON[plainName(k)] || {}).boss) heroArt(k);

/* ---------- map ---------- */
function genNoise() {
  sheetsFit();
  for (let i = 0; i < noise.length; i++) {
    let h = Math.imul(i + 1, 374761393) ^ Math.imul(RUN.floor + 7, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    noise[i] = ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
}
