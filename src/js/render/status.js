/* ---------- status effects on figures (9.8) ----------
   What a figure suffers from, drawn on it: flames, poison, ice, nets, stars, a curse, sleep. Looks only.
   Everything is drawn in the figure's own pixels on a small canvas (its frame plus ST_PAD on each side), then
   put on screen exactly as artSpr puts the figure there. statusBack goes behind the figure, statusFront over
   it, and statusMarks (Zs, icons, brackets) over all figures.
   A new state: add it to statusOf, draw it in statusFront, and give it a word in statusWords. */
const ST_PAD = 24,
  ST_IN = 160,
  ST_OUT = 220;
// How a stunned foe is held: 'ice', 'net', 'web' or 'trap', else stars. Call it before m.stun changes.
// Only pictures and the hover text read m.stk.
function stunLook(m, kind) {
  if (kind || !(m.stun > 0)) m.stk = kind || '';
  m._stT = fxT();
}
// Each state fades in once the blow that caused it has landed, and out when it ends.
function stK(e, id, on, t) {
  const S = e._sfx || (e._sfx = {});
  let r = S[id];
  if (on) {
    if (!r) r = S[id] = { at: Math.max(t, (id === 'hold' ? e._stT : e._hpT) || 0) };
    else if (r.off) {
      r.at = t - ST_IN * Math.max(0, 1 - (t - r.off) / ST_OUT);
      r.off = 0;
    }
    return t < r.at ? 0 : clamp((t - r.at) / ST_IN, 0.01, 1);
  }
  if (!r) return 0;
  if (!r.off) r.off = Math.max(t, r.at);
  const k = 1 - (t - r.off) / ST_OUT;
  if (k <= 0 || t < r.at) {
    delete S[id];
    return 0;
  }
  return k;
}
// Every state of a figure and how strongly to draw it (0 to 1), or null for none.
function statusOf(e, t) {
  const p = e === P,
    s = { e };
  let any = 0;
  const put = (id, on) => {
    const k = stK(e, id, on, t);
    if (k > 0) any = s[id] = k;
  };
  put('burn', e.burn > 0);
  put('poison', e.poison > 0);
  if (!p) {
    const statue = !e.awake && e.st === 'statue',
      B = MON[e.t] || {};
    put('hold', e.stun > 0 && !e._slide);
    put('curse', !!wkOn(e));
    put('shield', e.shield > 0);
    put('rage', !!e.enraged);
    put('sleep', !e.awake && !statue && !(e.stun > 0) && (B.boss || (e.st || 'sleep') === 'sleep'));
    s.kind = e.stk || '';
  }
  return any ? s : null;
}
// The same in words, for the line under the cursor.
function statusWords(m) {
  const w = [];
  if (m.stun)
    w.push({ ice: 'Frozen', net: 'Netted', web: 'Webbed', trap: 'Caught in your snare' }[m.stk] || 'Stunned');
  else if (m.sres > 0) w.push('Resisting stuns for now');
  if (m.burn) w.push('Burning');
  if (m.poison) w.push('Poisoned');
  if (wkOn(m)) w.push('Cursed: no armour, weaker blows');
  if (m.mark >= RUN.turn) w.push('Marked');
  if (m.dmark >= RUN.turn) w.push('Death marked');
  if (m.enraged) w.push('Enraged');
  if (m.eat > 0) w.push('Busy eating');
  return w.map(q => ` ${q}.`).join('');
}

// Where the body is in a figure's resting frame, in frame pixels. Weapons held out to the side do not count.
const stGeos = {};
function stGeo(name) {
  if (stGeos[name]) return stGeos[name];
  const A = HART[name],
    n = A.fw,
    px = artPixels(name, A.idle ? A.idle[0] : 0);
  if (!px) return null;
  const col = new Array(n).fill(0);
  let y0 = n,
    y1 = 0;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (px[(y * n + x) * 4 + 3] > 60) {
        col[x]++;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  const need = Math.max(...col) * 0.3;
  let x0 = col.findIndex(c => c >= need),
    x1 = n - 1;
  while (x1 > x0 && col[x1] < need) x1--;
  // The head: the middle of the topmost part of the body.
  let hx = 0,
    hn = 0;
  for (let y = y0; y < y0 + (y1 - y0) * 0.22; y++)
    for (let x = x0; x <= x1; x++)
      if (px[(y * n + x) * 4 + 3] > 60) {
        hx += x;
        hn++;
      }
  return (stGeos[name] = { n, x0, x1, y0, y1, w: x1 - x0 + 1, h: y1 - y0 + 1, hx: hn ? hx / hn : n / 2 });
}
const stFlip = (g, f) => (f ? { ...g, x0: g.n - 1 - g.x1, x1: g.n - 1 - g.x0, hx: g.n - 1 - g.hx } : g);

const stCv = {};
function stCanvas(id, n, own) {
  const k = id + n,
    at = own || stCv;
  let c = at[k];
  if (!c) {
    const el = document.createElement('canvas');
    el.width = el.height = n + 2 * ST_PAD;
    c = at[k] = { c: el, x: el.getContext('2d') };
    c.x.imageSmoothingEnabled = false;
  }
  c.x.setTransform(1, 0, 0, 1, 0, 0);
  c.x.globalAlpha = 1;
  c.x.globalCompositeOperation = 'source-over';
  c.x.clearRect(0, 0, c.c.width, c.c.height);
  c.x.setTransform(1, 0, 0, 1, ST_PAD, ST_PAD);
  return c;
}
// The figure's white copy, turned the way it faces.
function stMask(x, b, dx, dy) {
  const n = b.n;
  x.save();
  x.translate(dx || 0, dy || 0);
  if (b.flip) {
    x.translate(n, 0);
    x.scale(-1, 1);
  }
  if (HART[b.name].cut) x.drawImage(inkFrame(b.art.img, HART[b.name], b.k, '#fff'), 0, 0);
  else x.drawImage(artWhite(b.art), b.k * n, 0, n, n, 0, 0, n, n);
  x.restore();
}
// Paints f only where the figure is (grown by r pixels), then lays it on g.
function stInside(g, b, a, r, f) {
  const m = stCanvas('m', b.n);
  if (r) for (const [dx, dy] of DIRS) stMask(m.x, b, dx * r, dy * r);
  stMask(m.x, b);
  m.x.globalCompositeOperation = 'source-in';
  const q = stCanvas('q', b.n);
  f(q.x);
  m.x.setTransform(1, 0, 0, 1, 0, 0);
  m.x.drawImage(q.c, 0, 0);
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = a;
  g.drawImage(m.c, 0, 0);
  g.restore();
}
const stTint = (g, b, c, a) =>
  stInside(g, b, a, 0, x => {
    x.fillStyle = c;
    x.fillRect(-ST_PAD, -ST_PAD, b.n + 2 * ST_PAD, b.n + 2 * ST_PAD);
  });
const stHash = i => {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};
const stBox = (g, x, y, w, h, c) => {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), w, h);
};
// Small pictures: rows of palette letters. The dark outline is added when they are first drawn.
const ST_PAL = {
  w: '#fff8e0',
  y: '#ffd166',
  o: '#ff8a3d',
  r: '#e5414f',
  R: '#8f1f2e',
  g: '#7ee06a',
  G: '#2f8a3a',
  c: '#e8fbff',
  b: '#7cc8f5',
  p: '#c08cff',
  P: '#7a3fd0',
  t: '#e9d6a4',
  m: '#c8604a',
  l: '#d6ffcc',
  s: '#a8e070',
  k: '#160d1e',
  n: '#c9bcc4'
};
const ST_PIC = {
  star: ['...y...', '...y...', 'yyywyyy', '.ywwwy.', '..yyy..', '.yy.yy.'],
  Z: ['nnnnnnn', 'nnnnnnn', '....nn.', '...nn..', '..nn...', 'nnnnnnn', 'nnnnnnn'],
  zz: ['nnnnn', '...nn', '..nn.', 'nn...', 'nnnnn'],
  burn: ['...o....', '..oo..o.', '.ooy.oo.', '.oyyooo.', 'ooywyyoo', 'oywwwyoo', '.oywwyo.', '..oooo..'],
  poison: ['...g....', '..ggg...', '..glg...', '.glggg..', '.glgggg.', '.gggggG.', '.gggggG.', '..gGGG..'],
  ice: ['...c...', '.c.c.c.', '..bcb..', 'cccwccc', '..bcb..', '.c.c.c.', '...c...'],
  net: ['t..t..t', '.tt.tt.', '.tt.tt.', 't..t..t', '.tt.tt.', '.tt.tt.', 't..t..t'],
  curse: ['.ppppp.', 'pkkpkkp', 'pkkpkkp', 'ppppppp', '.ppkpp.', '..p.p..', '...P...', '..PPP..'],
  dmark: ['.sssss.', 'sssssss', 'skkskks', 'skkskks', 'ssskkss', '.sssss.', '.s.s.s.'],
  mark: ['...r...', '.rrrrr.', '.r...r.', 'rr.w.rr', '.r...r.', '.rrrrr.', '...r...'],
  rage: ['r.......r', 'rrr...rrr', '.rrrrrrr.', '.rwr.rwr.', '..rr.rr..'],
  eat: ['.mmmm...', 'mmommm..', 'mommmm..', 'mmmmmm..', '.mmmm...', '.....ww.', '......ww', '......w.'],
  tame: ['.g.gg.g.', 'gg.gg.gg', 'gg....gg', '..gggg..', '.gggggg.', '.gggggg.', '..g..g..'],
  lost: ['.yyyy.', 'yy..yy', '....yy', '..yyy.', '..yy..', '......', '..yy..']
};
const stPics = {};
function stPic(id, col) {
  const key = id + (col || '');
  if (stPics[key]) return stPics[key];
  const rows = ST_PIC[id],
    c = document.createElement('canvas');
  c.width = Math.max(...rows.map(r => r.length)) + 2;
  c.height = rows.length + 2;
  const x = c.getContext('2d');
  const at = f => rows.forEach((r, j) => [...r].forEach((ch, i) => ch !== '.' && f(ch, i + 1, j + 1)));
  x.fillStyle = '#0a0610';
  at((ch, i, j) => x.fillRect(i - 1, j - 1, 3, 3));
  at((ch, i, j) => {
    x.fillStyle = col || ST_PAL[ch];
    x.fillRect(i, j, 1, 1);
  });
  return (stPics[key] = c);
}
// One tongue of fire standing on (x, y), h tall and w wide.
const FIRE = ['#b3261e', '#ee5f22', '#ffab38', '#fff0b0'];
function stFlame(g, x, y, h, w, seed, tick) {
  h = Math.round(h * (0.72 + 0.28 * Math.sin(tick * 0.84 + seed * 7)));
  for (let j = 0; j < h; j++) {
    const q = j / h,
      sway = Math.sin(tick * 0.61 + seed * 5 - j * 0.45) * 1.8 * q,
      r = (w / 2) * (q < 0.2 ? 0.75 + q : Math.pow(1.18 - q, 0.85));
    for (let c = 0; c < 4; c++) {
      const rr = r - c * w * 0.13;
      if (rr < 0.5 || q > 1 - c * 0.22) break;
      stBox(g, x + sway - rr, y - j, Math.max(1, Math.round(rr * 2)), 1, FIRE[c]);
    }
  }
}
function stSpike(g, x, y, h, w, lean) {
  for (let j = 0; j < h; j++) {
    const r = Math.max(1, Math.round(w * (1 - j / h))),
      cx0 = x + lean * j;
    stBox(g, cx0 - r / 2 - 1, y - j, r + 2, 1, '#2c6f9e');
    stBox(g, cx0 - r / 2, y - j, r, 1, '#8fd4f7');
    stBox(g, cx0 - r / 2, y - j, Math.max(1, r >> 1), 1, '#e8fbff');
  }
}
// The strands of a net or web: diagonal lines every n pixels.
function stMesh(x, b, n, c, dark) {
  for (let j = -4; j < b.n + 4; j++)
    for (let i = -4; i < b.n + 4; i++) {
      const u = (((i + j) % n) + n) % n === 0,
        v = (((i - j) % n) + n) % n === 0;
      if (!u && !v) continue;
      if (dark) stBox(x, i, j + 1, 1, 1, dark);
      stBox(x, i, j, 1, 1, u && v ? '#ffffff' : c);
    }
}
function stWisps(g, b, k, t, front) {
  g.globalAlpha = k;
  const rx = b.w / 2 + 6,
    mid = (b.x0 + b.x1) / 2;
  for (let i = 0; i < 3; i++)
    for (let j = 7; j >= 0; j--) {
      const a = t / 520 + i * 2.094 - j * 0.17,
        s = Math.sin(a);
      if (s >= 0 !== front) continue;
      const z = j < 5 ? 3 : 2,
        y = b.y0 + b.h * (0.3 + 0.24 * i) + s * 4 + Math.sin(a * 2 + i) * 2;
      stBox(g, mid + Math.cos(a) * rx - z / 2, y, z, z, j < 1 ? '#f0dcff' : j < 4 ? '#c08cff' : '#7a3fd0');
    }
  g.globalAlpha = 1;
}
// An oval of pixels, dashed if on(angle step) says no.
function stOval(g, x, y, rx, ry, z, col) {
  const n = Math.ceil((rx + ry) * 3.4);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.2832,
      c = col(a);
    if (c) stBox(g, x + Math.cos(a) * rx - z / 2, y + Math.sin(a) * ry - z / 2, z, z, c);
  }
}
// b: how artSpr was asked to draw the figure. Returns null while its strip is not there.
function stBody(name, k, px, py, flip, alpha, scale, sq, rot) {
  name = smallName(name);
  const art = HART[name] && heroArt(name),
    g = art && stGeo(name);
  return g ? { ...stFlip(g, flip), name, art, k, px, py, flip, alpha, scale: scale || 1, sq, rot } : null;
}
function stLay(b, c) {
  const A = HART[b.name],
    H = TS * A.size * b.scale,
    u = H / b.n,
    S = (b.n + 2 * ST_PAD) * u;
  cx.save();
  cx.globalAlpha = b.alpha;
  cx.translate(b.px + TS / 2, b.py + TS * (0.9 - A.lift));
  if (b.rot) cx.rotate(b.rot);
  cx.scale(1 + (b.sq || 0), 1 - (b.sq || 0) * 0.8);
  cx.drawImage(c.c, -H / 2 - ST_PAD * u, -H - ST_PAD * u, S, S);
  cx.restore();
}
// Effects move in steps of ST_TICK ms. In between, a figure's pictures (kept in e._stc) are used again.
const ST_TICK = 65;
const stClock = t => (reduced ? 700 : Math.floor(t / ST_TICK) * ST_TICK);
function stKept(s, b, id, t) {
  const own = s.e._stc || (s.e._stc = {}),
    key = [
      t,
      b.name,
      b.k,
      b.flip ? 1 : 0,
      ...ST_IDS.map(q => (s[q] ? Math.ceil(s[q] * 8) : 0)),
      s.kind
    ].join();
  if (own[id + 'key'] === key) return stLay(b, own[id + b.n]);
  own[id + 'key'] = key;
  return stCanvas(id, b.n, own);
}
const ST_IDS = ['burn', 'poison', 'hold', 'curse', 'shield', 'rage', 'sleep'];
const stStarry = s => s.hold && (!s.kind || s.kind === 'trap');
function statusBack(s, b, t) {
  t = stClock(t);
  if (s.burn) {
    // The fire lights the floor around it.
    const x = b.px + TS / 2,
      y = b.py + TS * 0.6,
      r = TS * (1 + b.w / 60) * (1 + 0.05 * Math.sin(t / 90)),
      g = cx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,130,40,${0.42 * s.burn * b.alpha})`);
    g.addColorStop(1, 'rgba(255,130,40,0)');
    cx.fillStyle = g;
    cx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  if (!s.burn && !s.curse) return;
  const c = stKept(s, b, 'b', t);
  if (!c) return;
  const g = c.x,
    tick = t / ST_TICK;
  if (s.curse) {
    g.globalAlpha = s.curse;
    stOval(g, (b.x0 + b.x1) / 2, b.y1 - 1, b.w / 2 + 7, 5, 2, a =>
      Math.floor((a + t / 900) * 2.55) % 2 ? '#c08cff' : '#5b2a9e'
    );
    stWisps(g, b, s.curse, t, false);
  }
  if (s.burn) {
    g.globalAlpha = s.burn;
    const n = Math.max(3, Math.round(b.w / 8));
    for (let i = 0; i < n; i++)
      stFlame(
        g,
        b.x0 + (b.w * (i + 0.5)) / n,
        b.y0 + b.h * 0.7,
        b.h * (0.8 + 0.4 * stHash(i + 3)),
        clamp(b.w / 2.6, 9, 20),
        i + 1,
        tick
      );
  }
  stLay(b, c);
}
function statusFront(s, b, t) {
  t = stClock(t);
  const c = stKept(s, b, 'f', t);
  if (!c) return;
  const g = c.x,
    tick = t / ST_TICK,
    mid = (b.x0 + b.x1) / 2,
    ice = s.hold && s.kind === 'ice',
    wave = 0.5 + 0.5 * Math.sin(t / 300);
  // The body's own colour: one strong tint, or a weaker one of each.
  const tints = [];
  if (s.sleep) tints.push(['#141a4a', 0.34 * s.sleep]);
  if (s.poison) tints.push(['#4fd03c', (0.24 + 0.12 * wave) * s.poison]);
  if (s.curse) tints.push(['#7a3fd0', (0.32 + 0.1 * wave) * s.curse]);
  if (s.burn) tints.push(['#ff7a1e', 0.24 * s.burn]);
  if (s.rage) tints.push(['#ff2d1f', (0.14 + 0.16 * wave) * s.rage]);
  for (const [col, a] of tints) stTint(g, b, col, (a * (ice ? 0.4 : 1)) / Math.sqrt(tints.length));
  if (ice) {
    const w = b.n + 2 * ST_PAD;
    // A shell of ice round the whole figure: dark rim, pale body, a bright streak across it.
    stInside(g, b, 0.62 * s.hold, 2, x => {
      x.fillStyle = '#8fd4f7';
      x.fillRect(-ST_PAD, -ST_PAD, w, w);
      for (let j = -ST_PAD; j < b.n + ST_PAD; j++) {
        const o = (((j * 1) % 26) + 26) % 26;
        stBox(x, mid - o + 9, j, 3, 1, '#ffffff');
        stBox(x, mid - o + 14, j, 1, 1, '#ffffff');
      }
    });
    g.globalAlpha = s.hold;
    const n = Math.max(4, Math.round(b.w / 7));
    for (let i = 0; i < n; i++) {
      const q = (i + 0.5) / n;
      stSpike(
        g,
        b.x0 - 3 + (b.w + 6) * q,
        b.y1 + 1,
        Math.round(clamp(b.h * (0.2 + 0.22 * stHash(i + 5)), 6, 24)),
        clamp(b.w / 6, 4, 9),
        (q - 0.5) * 0.7
      );
    }
    // Glints.
    for (let i = 0; i < 2; i++) {
      const q = (t / 1100 + i * 0.5) % 1;
      if (q > 0.35 && !reduced) continue;
      const x = b.x0 + b.w * stHash(i * 3 + Math.floor(t / 1100 + i * 0.5)),
        y = b.y0 + b.h * 0.6 * stHash(i * 5 + 1),
        r = q < 0.1 || q > 0.25 ? 1 : 3;
      stBox(g, x - r, y, 2 * r + 1, 1, '#ffffff');
      stBox(g, x, y - r, 1, 2 * r + 1, '#ffffff');
    }
    g.globalAlpha = 1;
  }
  if (s.hold && s.kind === 'net') {
    stInside(g, b, s.hold, 2, x => stMesh(x, b, 9, '#e9d6a4', '#6b4a26'));
    g.globalAlpha = s.hold;
    for (let i = 0; i <= 4; i++) {
      stBox(g, b.x0 - 4 + ((b.w + 5) * i) / 4, b.y1 - 2, 4, 4, '#2a1c12');
      stBox(g, b.x0 - 3 + ((b.w + 5) * i) / 4, b.y1 - 1, 2, 2, '#c9a566');
    }
    g.globalAlpha = 1;
  }
  if (s.hold && s.kind === 'web') {
    g.globalAlpha = s.hold;
    // Strands pinning it to the floor.
    for (const d of [-1, 1])
      for (let i = 0; i < 3; i++) {
        const x = d < 0 ? b.x0 : b.x1,
          h = b.h * (0.25 + 0.22 * i),
          l = 8 + i * 2;
        for (let j = 0; j <= h; j++) stBox(g, x + (d * (l * j)) / h, b.y1 - h + j, 1, 1, '#e9e4f0');
      }
    stInside(g, b, 0.95 * s.hold, 1, x => {
      stMesh(x, b, 11, '#f4f0ff');
      for (let r = 6; r < b.n; r += 8) stOval(x, mid, b.y0 + b.h * 0.45, r, r * 0.9, 1, () => '#dcd4ee');
    });
    g.globalAlpha = 1;
  }
  if (s.hold && s.kind === 'trap') {
    g.globalAlpha = s.hold;
    const w = b.w + 6,
      x = b.x0 - 3,
      y = b.y1 - 2;
    for (let i = 0; i + 5 <= w + 2; i += 5)
      for (let j = 0; j < 6; j++) {
        const r = Math.max(1, 5 - j);
        stBox(g, x + i + (5 - r) / 2 - 1, y - j, r + 2, 1, '#1a1622');
      }
    for (let i = 0; i + 5 <= w + 2; i += 5)
      for (let j = 0; j < 5; j++) {
        const r = Math.max(1, 4 - j);
        stBox(g, x + i + (5 - r) / 2, y - j, r, 1, j > 2 ? '#f2f4f8' : '#aab1bf');
      }
    stBox(g, x - 2, y, w + 4, 5, '#1a1622');
    stBox(g, x - 1, y + 1, w + 2, 2, '#aab1bf');
    stBox(g, x - 1, y + 3, w + 2, 1, '#666d7c');
    g.globalAlpha = 1;
  }
  if (s.poison) {
    g.globalAlpha = s.poison;
    const n = b.w > 44 ? 8 : 4;
    // Bubbles rise off its sides and pop, clear of the face; drops run down it.
    for (let i = 0; i < n; i++) {
      const c0 = t / 1300 + i / n,
        q = c0 % 1,
        id = i * 7 + Math.floor(c0) * 3,
        h0 = 0.3 * stHash(id),
        x = b.x0 + b.w * (i % 2 ? 1.02 - h0 : h0 - 0.02) + Math.sin(q * 9 + i) * 1.5,
        y = b.y0 + b.h * 0.55 - q * (b.h * 0.55 + 12),
        r = q < 0.3 || i % 3 ? 2 : 3;
      if (q > 0.9) {
        for (const [dx, dy] of [
          [-4, -3],
          [4, -3],
          [-4, 3],
          [4, 3]
        ])
          stBox(g, x + dx, y + dy, 2, 2, '#a8f08c');
        continue;
      }
      stOval(g, x, y, r + 0.6, r + 0.6, 2, () => '#1d5a24');
      stBox(g, x - r, y - r + 1, 2 * r, 2 * r - 2, '#5fd048');
      stBox(g, x - r + 1, y - r, 2 * r - 2, 2 * r, '#5fd048');
      stBox(g, x - r + 1, y - r + 1, Math.max(1, r - 1), Math.max(1, r - 1), '#e2ffd8');
    }
    for (let i = 0; i < 3; i++) {
      const q = (t / 1000 + i * 0.37) % 1,
        x = b.x0 + b.w * (0.2 + 0.3 * i),
        y = b.y0 + b.h * (0.5 + 0.5 * q * q);
      stBox(g, x, y - 4, 2, 5, '#3da832');
      stBox(g, x, y, 2, 2, '#b6ff9c');
    }
    g.globalAlpha = 1;
  }
  if (s.burn) {
    g.globalAlpha = s.burn * (ice ? 0.75 : 1);
    const n = Math.max(3, Math.round(b.w / 7));
    for (let i = 0; i < n; i++)
      stFlame(
        g,
        b.x0 - 1 + ((b.w + 2) * (i + 0.5)) / n,
        b.y1 + 1 + (i % 2),
        b.h * (i % 2 ? 0.28 : 0.46) * (0.85 + 0.3 * stHash(i)),
        clamp(b.w / 4.5, 7, 13),
        i + 20,
        tick
      );
    g.globalAlpha = 1;
  }
  if (s.curse) stWisps(g, b, s.curse, t, true);
  if (s.shield) {
    const rx = b.w / 2 + 7,
      ry = b.h / 2 + 5,
      y = b.y0 + b.h / 2;
    g.globalAlpha = 0.9 * s.shield;
    stOval(g, mid, y, rx, ry, 2, a => {
      const d = Math.abs(((((a - t / 600) % 6.2832) + 9.4248) % 6.2832) - 3.1416);
      return d < 0.35 ? '#ffffff' : d < 0.9 ? '#a9d2ff' : '#5aa0ff';
    });
    g.globalAlpha = 1;
  }
  stLay(b, c);
}
// Over all figures: Zs, brackets round a marked foe, and a row of icons above the health bar. The icons are for
// what the body can't show, plus one for each effect as soon as two share a body.
function statusMarks(m, t) {
  const sc = figSc(artName(m), MON[m.t] && MON[m.t].boss ? MON[m.t].sc : isElite(m) ? 1.12 : 1),
    A = HART[artName(m)],
    b = A && stBody(artName(m), 0, 0, 0, m.face < 0, 1, sc);
  if (!b) return;
  const s = statusOf(m, t) || {},
    T = stClock(t),
    u = (TS * A.size * sc) / b.n,
    z = Math.max(1, (TS * 2.525 * 1.35) / 80),
    X = OX + (m._dx + 0.5) * TS,
    Y = OY + (m._dy + 0.9 - A.lift) * TS,
    at = (x, y) => [X + (x - b.n / 2) * u, Y + (y - b.n) * u],
    draw = (id, x, y, k, col, q) => {
      const c = stPic(id, col),
        zz = z * (q || 1);
      cx.globalAlpha = k;
      cx.drawImage(
        c,
        Math.round(x - (c.width * zz) / 2),
        Math.round(y - (c.height * zz) / 2),
        c.width * zz,
        c.height * zz
      );
      cx.globalAlpha = 1;
    };
  const marked = stK(m, 'mark', m.mark >= RUN.turn, t),
    foc = m.foc && P.cls === 'necro' && (RUN.allies || []).some(a => !a.dead && !a.pet);
  if (marked || foc) {
    const o = reduced ? 3 : 3 + 1.5 * Math.sin(T / 170),
      [x0, y0] = at(b.x0 - o, b.y0 - o),
      [x1, y1] = at(b.x1 + 1 + o, b.y1 + 1 + o),
      l = Math.max(5, TS * 0.2),
      w = Math.max(2, Math.round(TS * 0.065));
    for (const [c, e] of [
      ['#0a0610', 1],
      [marked ? '#ff5a5a' : '#a8e070', 0]
    ]) {
      cx.fillStyle = c;
      cx.globalAlpha = marked || 1;
      for (const [x, y, dx, dy] of [
        [x0, y0, 1, 1],
        [x1, y0, -1, 1],
        [x0, y1, 1, -1],
        [x1, y1, -1, -1]
      ]) {
        cx.fillRect(Math.min(x, x + dx * l) - e, Math.min(y, y + dy * w) - e, l + 2 * e, w + 2 * e);
        cx.fillRect(Math.min(x, x + dx * w) - e, Math.min(y, y + dy * l) - e, w + 2 * e, l + 2 * e);
      }
      cx.globalAlpha = 1;
    }
  }
  const [hx, hy0] = at(b.hx, b.y0),
    // Never lower than the health bar.
    hy = Math.min(hy0, OY + (m._dy - Math.max(0, figTop(artName(m), sc)) - 0.02) * TS);
  if (s.sleep) {
    // Stirring: the Zs turn yellow, then orange, with a pip for each sleep level (it wakes at 3).
    const sl = m.slp | 0,
      col = sl >= 2 ? '#ff8a3d' : sl ? '#ffd166' : '#dfe6ff';
    for (let i = 0; i < 3; i++) {
      const q = reduced ? (i + 0.6) / 3 : (T / 2600 + i / 3) % 1;
      draw(
        q < 0.4 ? 'zz' : 'Z',
        hx + TS * (0.18 + 0.42 * q + 0.05 * Math.sin(q * 9)),
        hy + TS * (0.12 - 0.62 * q),
        s.sleep * (q < 0.12 ? q / 0.12 : q > 0.8 ? (1 - q) / 0.2 : 1),
        col,
        q < 0.4 ? 1 : 0.8 + 0.35 * q
      );
    }
    for (let k = 0; k < sl; k++) {
      cx.fillStyle = '#0a0610';
      cx.fillRect(hx - TS * (0.42 - k * 0.15) - 1, hy - TS * 0.12 - 1, TS * 0.11 + 2, TS * 0.11 + 2);
      cx.fillStyle = col;
      cx.fillRect(hx - TS * (0.42 - k * 0.15), hy - TS * 0.12, TS * 0.11, TS * 0.11);
    }
  }
  if (stStarry(s)) {
    // Stars circle over the head, above the health bar.
    const n = b.w > 44 ? 5 : 3,
      rx = Math.max(TS * 0.34, Math.min(TS * 0.75, b.w * 0.42 * u));
    for (const front of [0, 1])
      for (let i = 0; i < n; i++) {
        const a = T / 330 + (i * 6.283) / n,
          q = Math.sin(a);
        if (q >= 0 === !front) continue;
        draw(
          'star',
          hx + Math.cos(a) * rx,
          hy - TS * 0.24 + q * TS * 0.09,
          s.hold * (front ? 1 : 0.75),
          '',
          front ? 1 : 0.8
        );
      }
  }
  const row = [],
    add = (id, k) => k > 0 && row.push([id, k]),
    body = [
      ['burn', s.burn],
      ['poison', s.poison],
      [{ ice: 'ice', net: 'net', web: 'net' }[s.kind], s.hold], // stars already circle the head
      ['curse', s.curse]
    ].filter(q => q[1] > 0);
  add('mark', marked);
  add('dmark', stK(m, 'dmark', m.dmark >= RUN.turn, t));
  add('rage', s.rage);
  if (body.length > 1) row.push(...body.filter(q => q[0]));
  add('eat', stK(m, 'eat', m.eat > 0, t));
  add('tame', stK(m, 'tame', !!m.subdued, t));
  add('lost', stK(m, 'lost', !!m.awake && m.ai === 'search' && !m.stun, t));
  if (!row.length) return;
  const gap = z * 10.5,
    top =
      hy - TS * 0.12 - z * 7 - (stStarry(s) ? TS * 0.24 : 0) + (reduced ? 0 : Math.sin(T / 380) * TS * 0.025);
  row.forEach(([id, k], i) => draw(id, X + (i - (row.length - 1) / 2) * gap, top, k));
}
