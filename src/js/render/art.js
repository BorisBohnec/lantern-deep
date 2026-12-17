/* ---------- image art ---------- */
// PNG strips from src/art, packed into the page by tools/build.js (see src/art/art.json):
// ART_DATA[name] = { fw, fh, n frames, foot row, size in tiles, lift in tiles, b bytes a pixel, pal (hex colours),
// px (base64 palette indices, 0 = clear; with rle, clear runs are 0 and the run length), and for strips whose frames were drawn at different sizes
// fs (each frame's drawing scale) and ff (each frame's feet row) }.
// A sprite name can carry a look and a frame: 'berserker+r2~b@1' is the berserker strip, rage look 2,
// bloodied, frame 1. Names without art fall back to the 8x8 sprites in data/sprites.js.
const ART_DATA = /* @art */ {};
const artCache = {};
function artOf(name) {
  const d = ART_DATA[name.replace(/[+~@].*$/, '')];
  if (!d) return null;
  if (!d.idx) {
    const bin = atob(d.px),
      b = d.b || 1;
    d.idx = new Uint16Array(d.rle ? d.fw * d.n * d.fh : bin.length / b);
    if (d.rle)
      // runs of clear pixels are stored as 0 and the run length
      for (let i = 0, o = 0; i < bin.length; i++) {
        const v = bin.charCodeAt(i);
        if (v) d.idx[o++] = v;
        else o += bin.charCodeAt(++i);
      }
    else
      for (let i = 0; i < d.idx.length; i++)
        d.idx[i] = b === 2 ? bin.charCodeAt(i * 2) | (bin.charCodeAt(i * 2 + 1) << 8) : bin.charCodeAt(i);
    d.rgb = [];
    for (let i = 0; i < d.pal.length; i += 6)
      d.rgb.push([0, 2, 4].map(k => parseInt(d.pal.slice(i + k, i + k + 2), 16)));
  }
  return d;
}
// Colour changes for sprite looks. The berserker turns redder at 5, 10 and 15 rage (rageLook).
const ART_LOOK = {
  '+r1': c => artWarm(c, 0.2),
  '+r2': c => artWarm(c, 0.38),
  '+r3': c => artWarm(c, 0.56)
};
function artWarm([r, g, b], k) {
  if (r + g + b < 70) return [r, g, b];
  return [Math.min(255, r + (255 - r) * k * 0.55 + 18 * k), g * (1 - k * 0.5), b * (1 - k * 0.6)];
}
// One frame of a sprite as a canvas, each art pixel p x p (nearest), or a white silhouette for hit flashes.
function artFrame(name, p, white) {
  const key = name + '|' + p + (white ? '|w' : '');
  if (artCache[key]) return artCache[key];
  const d = artOf(name),
    fm = /@(\d+)$/.exec(name),
    f = fm ? Math.min(d.n - 1, +fm[1]) : 0,
    lm = /\+[a-z]\d*/.exec(name),
    look = lm && ART_LOOK[lm[0]],
    blood = name.includes('~b'),
    one = document.createElement('canvas');
  one.width = d.fw;
  one.height = d.fh;
  const ox = one.getContext('2d'),
    im = ox.createImageData(d.fw, d.fh),
    W = d.fw * d.n;
  let h = 7;
  for (let y = 0; y < d.fh; y++)
    for (let x = 0; x < d.fw; x++) {
      const v = d.idx[y * W + f * d.fw + x];
      if (!v) continue;
      let c = d.rgb[v - 1];
      if (white) c = [255, 255, 255];
      else {
        if (look) c = look(c);
        // bloodied (low health): the same speckle rule as the 8x8 sprites, spread thinner
        if (blood && c[0] + c[1] + c[2] > 70) {
          h = (h * 31 + x * 17 + y * 13) % 97;
          if (h % 11 === 0) c = [126, 36, 48];
          else if (h % 23 === 0) c = [216, 67, 58];
        }
      }
      const q = (y * d.fw + x) * 4;
      im.data[q] = c[0];
      im.data[q + 1] = c[1];
      im.data[q + 2] = c[2];
      im.data[q + 3] = 255;
    }
  ox.putImageData(im, 0, 0);
  if (p === 1) return (artCache[key] = one);
  const c = document.createElement('canvas');
  c.width = d.fw * p;
  c.height = d.fh * p;
  const x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  x.drawImage(one, 0, 0, c.width, c.height);
  return (artCache[key] = c);
}
// Draws an art sprite at the origin the way spr() places sprites: feet on the line 0.1 S above it
// (flyers 'lift' higher). It's scaled up by whole pixels first and then smoothly down to size, so
// pixels stay even at any zoom.
function artDraw(name, S, flash, alpha) {
  const d = artOf(name),
    fm = d.fs && /@(\d+)$/.exec(name),
    f = fm ? +fm[1] : 0,
    H = S * d.size * (d.fs ? d.fs[f] : 1),
    Wd = (H * d.fw) / d.fh,
    p = Math.max(2, Math.ceil(H / d.fh)),
    top = -S * (0.1 + d.lift) - (H * ((d.ff ? d.ff[f] : d.foot) + 1)) / d.fh;
  cx.imageSmoothingEnabled = true;
  cx.imageSmoothingQuality = 'high';
  cx.drawImage(artFrame(name, p), -Wd / 2, top, Wd, H);
  if (flash > 0) {
    cx.globalAlpha = alpha * Math.min(1, flash);
    cx.drawImage(artFrame(name, p, 1), -Wd / 2, top, Wd, H);
  }
}
// The square around the figure in a sprite's first frame: [x, y, side] in art pixels.
function artBox(d) {
  if (!d.box) {
    let x0 = d.fw,
      y0 = d.fh,
      x1 = 0,
      y1 = 0;
    for (let y = 0; y < d.fh; y++)
      for (let i = 0; i < d.fw; i++)
        if (d.idx[y * d.fw * d.n + i]) {
          x0 = Math.min(x0, i);
          y0 = Math.min(y0, y);
          x1 = Math.max(x1, i);
          y1 = Math.max(y1, y);
        }
    const s = Math.max(x1 - x0, y1 - y0) + 3;
    d.box = [(x0 + x1 + 1 - s) / 2, (y0 + y1 + 1 - s) / 2, s];
  }
  return d.box;
}
// A 40 px icon of an art sprite's first frame, cropped to the figure.
function artIcon(name, x) {
  const [bx, by, s] = artBox(artOf(name));
  x.imageSmoothingEnabled = true;
  x.imageSmoothingQuality = 'high';
  x.drawImage(artFrame(name, 4), bx * 4, by * 4, s * 4, s * 4, 0, 0, 40, 40);
}

// Pixel particles for a shatter (kills), from an art sprite's first frame: every 2nd pixel each way,
// as squares twice the size. Same fields as the 8x8 shatter in juice.js.
function artShatter(m, sc, hx, hy, t) {
  const d = artOf(m.t),
    k = (d.size * sc * (d.fs ? d.fs[0] : 1)) / d.fh,
    feet = m.y + 0.5 + 0.4 * sc - (d.lift + (sc > 1.2 ? 0.18 : 0)) * sc;
  for (let y = 0; y < d.fh; y += 2)
    for (let x = (y >> 1) & 1; x < d.fw; x += 2) {
      const v = d.idx[y * d.fw * d.n + x];
      if (!v || R() > 0.8) continue;
      const u = (x + 1 - d.fw / 2) * k,
        w = -(d.foot + 1 - (y + 1)) * k,
        c = d.rgb[v - 1];
      FX.parts.push({
        x: m.x + 0.5 + u,
        y: feet + w,
        vx: u * 4.5 + hx * (1.2 + R() * 1.6) + (R() - 0.5) * 1.2,
        vy: w * 2.2 - 2.2 - R() * 1.8 + hy * 1.2,
        c: `rgb(${c[0]},${c[1]},${c[2]})`,
        t: t + 70,
        life: 420 + R() * 420,
        s: k * 2.2
      });
    }
}

/* ---------- floor textures ---------- */
// Floor tiles per biome (bioNow index): [texture, weight]. A tile's texture is picked from its noise
// value, so a floor keeps the same look from frame to frame. Biomes without a list keep the drawn floors.
const CRYPT_FLOOR = [
  ['crypt_stone', 5],
  ['crypt_cracked', 4],
  ['crypt_brick', 2],
  ['crypt_moss', 1.2],
  ['crypt_bloodstone', 0.5],
  ['crypt_skull', 0.25]
];
const HELL_FLOOR = [
  ['hell_ashstone', 5],
  ['hell_cracked_red', 3],
  ['hell_blood_rune', 0.3]
];
const FLOOR_ART = {
  0: CRYPT_FLOOR,
  1: [
    ['fungal_earth', 6],
    ['fungal_spore_floor', 1.5],
    ['fungal_mushroom_floor', 0.4],
    ['fungal_crystal_floor', 0.25]
  ],
  2: [
    ['ember_cinder', 5],
    ['ember_lava_crack', 1]
  ],
  3: [
    ['crypt_brick', 4],
    ['crypt_stone', 3],
    ['crypt_bloodstone', 1]
  ],
  4: CRYPT_FLOOR,
  5: [
    ['crypt_stone', 4],
    ['crypt_cracked', 3]
  ],
  14: [
    ['ice_frozen_stone', 4],
    ['ice_snow', 3],
    ['ice_crystal_floor', 1]
  ]
};
for (let b = 6; b <= 15; b++) if (!FLOOR_ART[b]) FLOOR_ART[b] = HELL_FLOOR;
// The textures are drawn bright; the dungeon is lit by the lantern. A floor tile is multiplied by its
// biome's floor colour for the light it gets (PALS fl, mf), brightened by FLOOR_K, so every biome and
// Hell circle keeps its tint. Ember floors glow, so they're kept darker than the lava that hurts;
// the ice of Treachery is bright already.
const FLOOR_K = 1.75,
  FLOOR_DIM = { 2: 0.72, 14: 0.55 };
function floorArt(bi, n) {
  const L = FLOOR_ART[bi];
  if (!L || !artOf(L[0][0])) return null;
  let tot = 0;
  for (const [, w] of L) tot += w;
  let r = (n * 7919) % 1;
  for (const [k, w] of L) if ((r -= w / tot) < 0) return k;
  return L[0][0];
}
// Paints a texture over a tile (whole pixels, so tiles meet without seams) and multiplies it by the
// colour c ([r, g, b], times k), which is how textures take the light and the biome's tint.
// Returns the tile's whole-pixel box.
function texDraw(name, px, py, T, c, k) {
  const x0 = Math.round(px),
    y0 = Math.round(py),
    w = Math.round(px + T) - x0,
    h = Math.round(py + T) - y0;
  cx.imageSmoothingEnabled = true;
  cx.imageSmoothingQuality = 'high';
  cx.drawImage(artFrame(name, Math.max(2, Math.ceil(T / artOf(name).fh))), x0, y0, w, h);
  cx.imageSmoothingEnabled = false;
  cx.globalCompositeOperation = 'multiply';
  cx.fillStyle = `rgb(${Math.min(255, c[0] * k) | 0},${Math.min(255, c[1] * k) | 0},${Math.min(255, c[2] * k) | 0})`;
  cx.fillRect(x0, y0, w, h);
  cx.globalCompositeOperation = 'source-over';
  return [x0, y0, w, h];
}
const lerp3 = (a, b, t) => [0, 1, 2].map(j => a[j] + (b[j] - a[j]) * t);
// Draws a floor texture over a tile; L is the light (0..1), v whether the tile is in sight.
function floorDraw(name, px, py, T, L, v, bi, pal) {
  texDraw(name, px, py, T, v ? lerp3(pal.fl[0], pal.fl[1], L) : pal.mf, FLOOR_K * (FLOOR_DIM[bi] || 1));
}
// Walls (8.4.1): the stone wall texture lit and tinted by the biome's wall colours; the face above a
// floor is darker, as the drawn walls had it. Returns false when there is no wall art.
const WALL_K = 1.6;
function wallDraw(px, py, T, L, v, n, pal, face) {
  if (!artOf('wall_stone')) return false;
  const [x0, y0, w, h] = texDraw('wall_stone', px, py, T, v ? lerp3(pal.wa[0], pal.wa[1], L * (0.88 + n * 0.12)) : pal.mw, WALL_K);
  if (face) {
    const f = Math.round(h * 0.62);
    cx.fillStyle = 'rgba(6,4,10,.42)';
    cx.fillRect(x0, y0 + f, w, h - f);
    cx.fillStyle = 'rgba(0,0,0,.35)';
    cx.fillRect(x0, y0 + f, w, Math.max(1, T >> 4));
  }
  return true;
}
// Lava and water (8.4.1): their textures, lava always glowing and pulsing, water lit by the lantern.
function lavaDraw(px, py, T, v, w) {
  if (!artOf('lava')) return false;
  texDraw('lava', px, py, T, v ? lerp3([200, 120, 80], [255, 236, 200], w) : [92, 50, 36], 1);
  return true;
}
function waterDraw(px, py, T, L, v, w) {
  if (!artOf('water')) return false;
  texDraw('water', px, py, T, v ? lerp3([60, 90, 130], [235, 250, 255], L * (0.65 + w * 0.35)) : [44, 56, 80], 1);
  return true;
}

/* ---------- attack plays ---------- */
// Strips have 4 frames: 0 ready / idle, 1 windup, 2 action, 3 recover. A play is a list of
// [frame, ms]; the windup lasts the lunge (FXC.lunge), so the action frame lands on the impact.
const ANIM = {
  full: [
    [1, 65],
    [2, 120],
    [3, 160]
  ],
  chop: [
    [1, 65],
    [3, 190]
  ]
};
// Which play each hero uses for a basic attack (hit) and an ability (cast); an ability id can override.
// The berserker's action frame is Whirlwind and the necromancer's is Raise dead, so their basic hits chop.
const HERO_ANIM = {
  knight: { hit: 'full', cast: 'full' },
  rogue: { hit: 'full', cast: 'full' },
  pyro: { hit: 'full', cast: 'full' },
  berserker: { hit: 'chop', cast: 'chop', whirl: 'full' },
  necro: { hit: 'chop', cast: 'full' },
  tamer: { hit: 'full', cast: 'full' }
};
// Starts a play for the hero on the effect timeline (fxT).
function heroAnim(kind, t0) {
  const h = HERO_ANIM[P.cls];
  if (h) figAnim(P, P.cls, ANIM[h[kind] || h.cast], t0);
}
// Starts a play for any figure drawn from art (hero, monster, ally); monsters and allies use 'full'.
// keep: don't restart a play that is still running (a monster hitting an ally mid-attack).
// The state lives in e._anim and is never saved; reduced motion plays nothing.
function figAnim(e, name, play, t0, keep) {
  const d = artOf(name);
  if (reduced || !d || d.n < 4) return;
  const t = t0 == null ? fxT() : t0;
  if (keep && e._anim && t - e._anim.t < 400) return;
  e._anim = { t, s: play || ANIM.full };
}
// '@frame' for a figure's current play at presentation time t, or '' when standing.
function figFrame(e, t) {
  const a = e._anim;
  if (!a) return '';
  let q = t - a.t;
  if (q < 0) return '';
  for (const [f, ms] of a.s) {
    if (q < ms) return '@' + f;
    q -= ms;
  }
  e._anim = null;
  return '';
}
function heroFrame(t) {
  return figFrame(P, t);
}
