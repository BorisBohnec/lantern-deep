/* ---------- image art ---------- */
// PNG strips from src/art, packed into the page by tools/build.js (see src/art/art.json):
// ART_DATA[name] = { fw, fh, n frames, foot row, size in tiles, lift in tiles, b bytes a pixel, pal (hex colours),
// px (base64 palette indices, 0 = clear) }.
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
    d.idx = new Uint16Array(bin.length / b);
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
    H = S * d.size,
    Wd = (H * d.fw) / d.fh,
    p = Math.max(2, Math.ceil(H / d.fh)),
    top = -S * (0.1 + d.lift) - (H * (d.foot + 1)) / d.fh;
  cx.imageSmoothingEnabled = true;
  cx.imageSmoothingQuality = 'high';
  cx.drawImage(artFrame(name, p), -Wd / 2, top, Wd, H);
  if (flash > 0) {
    cx.globalAlpha = alpha * Math.min(1, flash);
    cx.drawImage(artFrame(name, p, 1), -Wd / 2, top, Wd, H);
  }
}
// A 40 px icon of an art sprite's first frame, cropped to the figure.
function artIcon(name, x) {
  const d = artOf(name);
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
  const [bx, by, s] = d.box;
  x.imageSmoothingEnabled = true;
  x.imageSmoothingQuality = 'high';
  x.drawImage(artFrame(name, 4), bx * 4, by * 4, s * 4, s * 4, 0, 0, 40, 40);
}

// Pixel particles for a shatter (kills), from an art sprite's first frame: every 2nd pixel each way,
// as squares twice the size. Same fields as the 8x8 shatter in juice.js.
function artShatter(m, sc, hx, hy, t) {
  const d = artOf(m.t),
    k = (d.size * sc) / d.fh,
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
