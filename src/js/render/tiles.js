/* ---------- dungeon textures ---------- */
// Walls and floors are painted here in code, 32x32 pixels a tile (the same pixel size as the heroes), and
// kept as small canvases. A painter only says how light or dark each pixel is; the colours come from the
// area's palette (PALS), so an area keeps its mood. A few accents (moss, gold, embers) bring their own.
// dim: how bright the area is drawn, 1 if left out.
const TX = 32;
// Floor and wall painter per area, in the order of PALS: Crypt, Caverns, Forge, King, Deep, Arena, then Hell 1 to 10.
const TEXS = [
  { f: 'flag', w: 'brick', dim: 0.82 },
  { f: 'dirt', w: 'rock', a: 'moss' },
  { f: 'flag', w: 'rock', a: 'ember' },
  { f: 'royal', w: 'panel' },
  { f: 'royal', w: 'crystal' },
  { f: 'sand', w: 'block' },
  { f: 'flag', w: 'brick', a: 'crack' },
  { f: 'petal', w: 'panel' },
  { f: 'dirt', w: 'rock', a: 'slime' },
  { f: 'flag', w: 'block', a: 'gold' },
  { f: 'crag', w: 'rock' },
  { f: 'flag', w: 'brick', a: 'ember' },
  { f: 'crag', w: 'rock' },
  { f: 'skew', w: 'panel' },
  { f: 'ice', w: 'crystal' },
  { f: 'crag', w: 'rock', a: 'ember' }
];
const texRng = s => {
  let h = (Math.imul(s + 1, 374761393) ^ 0x5bd1e995) >>> 0;
  return () => {
    h = (h + 0x6d2b79f5) >>> 0;
    let q = Math.imul(h ^ (h >>> 15), h | 1);
    q ^= q + Math.imul(q ^ (q >>> 7), q | 61);
    return ((q ^ (q >>> 14)) >>> 0) / 4294967296;
  };
};
// A tile being painted: t = light or dark steps, c = accent colours [r, g, b] laid over them.
function texNew(seed) {
  const t = new Float32Array(TX * TX),
    c = new Array(TX * TX).fill(null),
    r = texRng(seed);
  const G = {
    t,
    c,
    r,
    ri: (a, b) => a + ((r() * (b - a + 1)) | 0),
    on: (x, y) => x >= 0 && y >= 0 && x < TX && y < TX,
    add: (x, y, v) => {
      if (G.on(x, y)) t[y * TX + x] += v;
    },
    set: (x, y, v) => {
      if (G.on(x, y)) t[y * TX + x] = v;
    },
    col: (x, y, k) => {
      if (G.on(x, y)) c[y * TX + x] = k;
    },
    rect: (x, y, w, h, v) => {
      for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) G.set(i, j, v);
    },
    crect: (x, y, w, h, k) => {
      for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) G.col(i, j, k);
    },
    // A cut stone: dark joint on its left and top, a light inner edge there, a dark one opposite.
    stone: (x, y, w, h, v, joint, lit) => {
      G.rect(x, y, w, h, v);
      for (let i = 0; i < w; i++) {
        G.set(x + i, y, joint);
        if (i) G.set(x + i, y + 1, v + lit);
        if (i) G.set(x + i, y + h - 1, v - lit);
      }
      for (let j = 0; j < h; j++) {
        G.set(x, y + j, joint);
        if (j > 1) G.set(x + 1, y + j, v + lit * 0.6);
        if (j > 1) G.set(x + w - 1, y + j, v - lit * 0.6);
      }
    },
    // A wandering crack; k colours it.
    crack: (x, y, n, dx, dy, v, k) => {
      for (let i = 0; i < n; i++) {
        if (k) G.col(x, y, k);
        else {
          G.set(x, y, v);
          G.add(x, y + 1, 0.7);
        }
        if (r() < Math.abs(dx)) x += Math.sign(dx);
        if (r() < Math.abs(dy)) y += Math.sign(dy);
        if (r() < 0.25) x += r() < 0.5 ? 1 : -1;
      }
    },
    specks: (n, v) => {
      for (let i = 0; i < n; i++) G.add(G.ri(2, 29), G.ri(2, 29), v);
    },
    // Soft patches: rounded blobs a step lighter or darker.
    blobs: (n, v, r0, r1, y0) => {
      for (let k = 0; k < n; k++) {
        const a = G.ri(3, 28),
          b = G.ri(Math.max(3, y0 || 0), 28),
          rx = r0 + r() * (r1 - r0),
          ry = rx * 0.7;
        for (let j = -6; j <= 6; j++)
          for (let i = -8; i <= 8; i++)
            if ((i / rx) ** 2 + (j / ry) ** 2 <= 1 && b + j >= (y0 || 0)) G.add(a + i, b + j, v);
      }
    }
  };
  return G;
}
const hexc = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const TC = {};
for (const [k, h] of Object.entries({
  moss: '#4f8244',
  mossD: '#35613a',
  mossL: '#79a957',
  petal: '#e6dfc8',
  wood: '#7a5236',
  woodL: '#946845',
  woodD: '#5e3d29',
  woodJ: '#2e1d16',
  ember: '#d9622a',
  emberL: '#ffb04a',
  emberD: '#8a3a1e',
  gold: '#d8ab45',
  goldL: '#f7dc86',
  goldD: '#8a6426',
  slime: '#8a9a3e',
  slimeL: '#b3c35c',
  bone: '#c9bda6',
  boneD: '#8d8272',
  iron: '#5b5766',
  ironL: '#8f8b9c',
  ironD: '#2f2c38',
  black: '#120d16',
  red: '#7d2434',
  redL: '#983246',
  redD: '#5f1a29',
  thorn: '#4d7a34',
  thornD: '#2c4a22',
  thornR: '#e0453c',
  ice: '#a9d6ee',
  iceL: '#e8f8ff',
  iceD: '#7cb0d2',
  mud: '#5b4022',
  mudL: '#7d5b33',
  mudD: '#40290f',
  crust: '#33262a',
  crustL: '#4c3a3c',
  crustD: '#170f12',
  star: '#cfc6ff'
}))
  TC[k] = hexc(h);
// A cushion of moss: bright on top, dark underneath, ragged at the rim. It stays inside its tile.
function mossPad(G, x, y, rx) {
  const ry = rx * 0.62;
  for (let j = -5; j <= 5; j++)
    for (let i = -8; i <= 8; i++) {
      const d = (i / rx) ** 2 + (j / ry) ** 2;
      if (d > 1.05 || (d > 0.7 && G.r() < 0.35)) continue;
      const q = j / ry + i / rx / 3 + G.r() * 0.5 - 0.25;
      G.col(x + i, y + j, TC[q < -0.55 ? 'mossL' : q < 0.3 ? 'moss' : 'mossD']);
    }
}
function texAccent(G, a, y0) {
  const { ri, col, r } = G;
  if (a === 'moss') {
    for (let k = ri(3, 4); k > 0; k--) mossPad(G, ri(6, 25), ri(y0 + 6, 26), ri(3, 6));
  } else if (a === 'slime')
    for (let k = ri(1, 3); k > 0; k--) {
      const x = ri(3, 26),
        y = ri(y0 + 3, 27);
      for (let i = 0; i < 7; i++) {
        const p = x + ri(-2, 3),
          q = y + ri(-1, 2);
        col(p, q, TC.slime);
        if (r() < 0.4) col(p, q - 1, TC.slimeL);
      }
    }
  else if (a === 'gold') {
    const x = ri(5, 25),
      y = ri(y0 + 5, 26);
    for (const [i, j, k] of [
      [0, 0, 'goldL'],
      [1, 0, 'gold'],
      [0, 1, 'gold'],
      [1, 1, 'goldD']
    ])
      col(x + i, y + j, TC[k]);
  } else if (a === 'heat') {
    // Heat shining through a seam in the iron.
    const x = ri(3, 5),
      y = y0 ? y0 + 13 : 16,
      n = ri(22, 25);
    for (let i = 0; i < n; i++) {
      const e = Math.min(i, n - 1 - i) + (r() < 0.3 ? -1 : 0);
      col(x + i, y - 1, TC.black);
      col(x + i, y, TC[e < 3 ? 'emberD' : e < 7 ? 'ember' : 'emberL']);
      col(x + i, y + 1, TC[e < 5 ? 'black' : 'emberD']);
      G.set(x + i, y + 2, 1.6);
    }
  } else if (a === 'ember') {
    let x = ri(8, 23),
      y = ri(y0 + 4, y0 ? 17 : 9);
    const n = y0 ? 11 : ri(14, 19),
      s = r() < 0.5 ? 1 : -1;
    for (let i = 0; i < n; i++) {
      col(x, y, TC[i > 2 && i < n - 3 ? 'ember' : 'emberD']);
      if (i > 4 && i < n - 5) col(x + 1, y, TC.emberL);
      y += r() < 0.8;
      x += r() < 0.55 ? s : r() < 0.2 ? -s : 0;
    }
  } else if (a === 'crack') G.crack(ri(6, 24), ri(y0 + 3, 12), ri(9, 15), r() < 0.5 ? 0.7 : -0.7, 0.8, -2.4);
}
// v 0 to 7: 0 to 3 are plain, the rest carry a detail, so a room stays calm.
const FLOORS = {
  flag(G, v) {
    const { stone, ri } = G,
      j = -2.4,
      s = () => G.r() * 1.1 - 0.55;
    if (v === 4) {
      stone(0, 0, 32, 16, s(), j, 0.55);
      stone(0, 16, 15, 16, s(), j, 0.55);
      stone(15, 16, 17, 16, s(), j, 0.55);
    } else if (v === 5) {
      stone(0, 0, 18, 32, s(), j, 0.55);
      stone(18, 0, 14, 17, s(), j, 0.55);
      stone(18, 17, 14, 15, s(), j, 0.55);
    } else stone(0, 0, 32, 32, s(), j, 0.55);
    if (v === 6) G.crack(ri(8, 22), 2, ri(12, 20), G.r() < 0.5 ? 0.5 : -0.5, 0.9, -2);
    if (v === 2 || v === 7) {
      // a chipped corner
      const a = ri(3, 6);
      for (let y = 0; y < a; y++) for (let x = 0; x < a - y; x++) G.set(31 - x, 31 - y, -1.7);
    }
    G.specks(8, -0.55);
    G.specks(4, 0.5);
  },
  dirt(G, v) {
    G.blobs(4, -0.6, 3, 7);
    G.blobs(3, 0.55, 2, 6);
    G.specks(16, -0.7);
    for (let k = v % 4 === 1 ? 5 : 2; k > 0; k--) {
      const x = G.ri(3, 27),
        y = G.ri(3, 27);
      G.rect(x, y, 3, 2, 1.3);
      G.rect(x, y + 2, 3, 1, -1.9);
      G.set(x + 2, y + 1, 0.2);
    }
    // the tile's corners stay marked, so distances can be counted
    for (const [x, y] of [
      [0, 0],
      [1, 0],
      [2, 0],
      [0, 1],
      [0, 2],
      [31, 0],
      [30, 0],
      [0, 31],
      [0, 30]
    ])
      G.set(x, y, -1.9);
  },
  steel(G, v) {
    G.stone(0, 0, 32, 32, G.r() * 0.6 - 0.9, -4.2, 1.6);
    if (v === 1 || v === 4 || v === 6)
      // tread plate: short raised bars, turned by turns
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 4; i++) {
          const x = 6 + i * 6,
            y = 6 + j * 6,
            s = (i + j) & 1;
          for (let k = 0; k < 3; k++) {
            G.set(x + k, y + (s ? k : 2 - k), 3);
            G.set(x + k, y + (s ? k : 2 - k) + 1, -2.2);
          }
        }
    else if (v === 3) {
      // two plates bolted together
      G.rect(15, 1, 1, 31, -3);
      G.rect(16, 2, 1, 29, 1.2);
      for (const y of [8, 16, 24])
        for (const x of [12, 19]) {
          G.set(x, y, 1.8);
          G.set(x, y + 1, -1.6);
        }
    } else
      // brushed: a slanting shine
      for (let y = 3; y < 30; y++)
        for (let x = 3; x < 30; x++) {
          const q = (x + y + v * 9) % 44;
          if (q > 16 && q < 23) G.add(x, y, 1);
          if (q === 25 || q === 26) G.add(x, y, 1);
        }
    for (const x of [3, 27])
      for (const y of [3, 27]) {
        G.rect(x, y, 2, 2, 0.9);
        G.set(x, y, 2.4);
        G.set(x + 2, y + 1, -1.8);
        G.rect(x, y + 2, 2, 1, -1.8);
      }
  },
  royal(G, v) {
    G.stone(0, 0, 32, 32, 0, -2.2, 0.6);
    const d = v === 5 || v === 1;
    for (let y = 2; y < 31; y++)
      for (let x = 2; x < 31; x++) {
        const q = (x + y + v * 5) % 32;
        if (q > 20 && q < 25) G.add(x, y, 0.32);
        const m = Math.abs(x - 15.5) + Math.abs(y - 15.5);
        if (d && m > 7 && m < 9) G.set(x, y, -1.2);
        if (d && m <= 7) G.add(x, y, 0.75);
      }
    for (const [x, y] of [
      [3, 3],
      [28, 3],
      [3, 28],
      [28, 28]
    ])
      G.set(x, y, 1.3);
  },
  petal(G, v) {
    G.stone(0, 0, 32, 32, 0, -2, 0.5);
    for (let y = 2; y < 31; y++)
      for (let x = 2; x < 31; x++) {
        const a = Math.atan2(y - 15.5, x - 15.5),
          d = Math.hypot(x - 15.5, y - 15.5),
          p = 5 + 7 * Math.abs(Math.cos(a * 2));
        if (v % 2 && d < p) G.add(x, y, d < p - 1.6 ? 0.55 : -1);
        if (!(v % 2) && Math.abs(d - 13) < 0.7) G.add(x, y, -0.8);
      }
    G.specks(6, -0.5);
  },
  sand(G, v) {
    for (let y = 0; y < 32; y++)
      for (let x = 0; x < 32; x++) {
        const w = (y + Math.round(1.6 * Math.sin((x / 32) * 6.283 + (y >> 3) * 1.7))) & 7;
        if (w === 2) G.set(x, y, -0.95);
        if (w === 3) G.set(x, y, 0.55);
      }
    G.specks(22, -0.6);
    G.specks(10, 0.6);
    if (v > 4) {
      const x = G.ri(6, 22),
        y = G.ri(6, 22);
      G.rect(x, y, 4, 2, 1.2);
      G.rect(x, y + 2, 4, 1, -1.9);
    }
    for (const [x, y] of [
      [0, 0],
      [1, 0],
      [2, 0],
      [0, 1],
      [0, 2],
      [31, 0],
      [30, 0],
      [0, 31],
      [0, 30]
    ])
      G.set(x, y, -1.9);
  },
  crag(G, v) {
    // Broken rock: each pixel belongs to its nearest point, dark where two meet.
    const P0 = [];
    for (let k = 0; k < 5; k++) P0.push([G.ri(3, 28), G.ri(3, 28), G.r() * 1.2 - 0.6]);
    for (let y = 0; y < 32; y++)
      for (let x = 0; x < 32; x++) {
        let a = 99,
          b = 99,
          s = 0;
        for (const [i, j, k] of P0) {
          const d = Math.hypot(x - i, (y - j) * 1.15);
          if (d < a) {
            b = a;
            a = d;
            s = k;
          } else if (d < b) b = d;
        }
        G.set(x, y, b - a < 1.1 ? -1.8 : b - a < 2.3 ? s + 0.5 : s);
      }
    for (let i = 0; i < 32; i++) {
      G.set(i, 0, -1.9);
      G.set(0, i, -1.9);
    }
    G.specks(8, -0.5);
  },
  skew(G, v) {
    const o = [0, 10, 20, 6][v & 3];
    G.stone(0, 0, 32, 32, 0, -2.2, 0.5);
    for (let y = 1; y < 32; y++) {
      const x = (o + ((v & 4 ? y : 32 - y) >> 1)) % 32;
      G.set(x, y, -1.8);
      G.set(x + 1, y, 0.7);
      for (let i = x + 2; i < 32; i++) G.add(i, y, 0.45);
    }
  },
  ice(G, v) {
    G.stone(0, 0, 32, 32, 0, -1.8, 0.8);
    for (let k = 0; k < 2 + (v & 1); k++) {
      const x = G.ri(6, 26),
        y = G.ri(4, 18),
        n = G.ri(4, 9);
      for (let i = 0; i < n; i++) {
        G.set(x - i, y + i, 1.5);
        if (i > 1) G.set(x - i + 2, y + i, 0.8);
      }
    }
    if (v > 5) G.crack(G.ri(8, 22), 3, 16, 0.5, 0.9, -1.7);
  }
};
// Wall faces fill rows y0 to 31 (the side you see above a floor). The same stones, flat and dark, make the top.
const WALLS = {
  brick(G, y0, v) {
    for (let y = y0, r = 0; y < 32; y += 7, r++) {
      const h = Math.min(7, 32 - y);
      for (let x = r & 1 ? -8 : 0; x < 32; x += 16) G.stone(x, y, 16, h, G.r() * 1.3 - 0.65, -2.6, 0.7);
    }
    G.specks(6, -0.6);
  },
  block(G, y0, v) {
    const h = 32 - y0 > 24 ? 16 : (32 - y0) >> 1;
    for (let y = y0, r = 0; y < 32; y += h, r++)
      if (r & 1) {
        G.stone(-14, y, 30, h, G.r() - 0.5, -2.6, 0.8);
        G.stone(16, y, 30, h, G.r() - 0.5, -2.6, 0.8);
      } else G.stone(0, y, 32, h, G.r() - 0.5, -2.6, 0.8);
    G.specks(6, -0.6);
  },
  iron(G, y0, v) {
    // Riveted iron sheets under a heavy beam.
    G.stone(0, y0, 32, 32 - y0, G.r() * 0.5 - 0.6, -3, 0.8);
    if (32 - y0 > 24) return;
    G.rect(0, y0 + 1, 32, 1, 2);
    G.rect(0, y0 + 2, 32, 3, 0.7);
    G.rect(0, y0 + 5, 32, 1, -3);
    for (let x = 3; x < 32; x += 8) {
      G.set(x, y0 + 3, 2.6);
      G.set(x + 1, y0 + 3, -1.4);
      G.set(x, y0 + 4, -1.4);
    }
    if ((v & 3) === 1)
      // a pipe with two collars
      for (let y = y0 + 6; y < 31; y++) {
        const k = y === y0 + 9 || y === 27 ? 0.9 : 0;
        for (const [x, q] of [
          [11, -3],
          [12, 1.2],
          [13, 2.4],
          [14, 1.2],
          [15, 0.2],
          [16, -0.9],
          [17, -1.9],
          [18, -3]
        ])
          G.set(x, y, q + k);
      }
    else
      for (const x of [3, 28])
        for (const y of [y0 + 8, 28]) {
          G.set(x, y, 2);
          G.set(x, y + 1, -1.8);
        }
  },
  rock(G, y0, v) {
    const P0 = [];
    for (let k = 0; k < 7; k++) P0.push([G.ri(0, 31), G.ri(y0, 31), G.r() * 1.6 - 0.8]);
    for (let y = y0; y < 32; y++)
      for (let x = 0; x < 32; x++) {
        let a = 99,
          b = 99,
          s = 0,
          jy = 0;
        for (const [i, j, k] of P0) {
          const d = Math.hypot(x - i, (y - j) * 1.3);
          if (d < a) {
            b = a;
            a = d;
            s = k;
            jy = j;
          } else if (d < b) b = d;
        }
        G.set(x, y, b - a < 1.2 ? -2.3 : s + (y < jy - 1 ? 0.6 : y > jy + 2 ? -0.7 : 0));
      }
  },
  panel(G, y0, v) {
    G.rect(0, y0, 32, 32 - y0, 0);
    for (let y = y0; y < 32; y++) {
      for (const [x, k] of [
        [0, -2.4],
        [1, 1.3],
        [2, 0.9],
        [3, 0.5],
        [4, 0],
        [5, -0.6],
        [6, -2]
      ])
        G.set(x, y, k);
      for (const x of [7, 31]) G.set(x, y, -0.5);
    }
    if (32 - y0 < 25) {
      for (let x = 10; x < 29; x++) {
        G.set(x, y0 + 5, -1.7);
        G.set(x, 28, 0.9);
      }
      for (let y = y0 + 5; y < 29; y++) {
        G.set(10, y, -1.7);
        G.set(28, y, 0.9);
      }
      G.rect(0, y0 + 1, 32, 1, 1);
      G.rect(0, 30, 32, 2, -1.2);
    }
  },
  crystal(G, y0, v) {
    for (let y = y0; y < 32; y++)
      for (let x = 0; x < 32; x++) {
        const w = (x * 2 + y + v * 7) % 23,
          z = (x * 2 - y + 64 + v * 3) % 29;
        G.set(x, y, w === 0 || z === 0 ? -2 : w === 1 ? 1.6 : w < 9 ? 0.6 : z < 12 ? -0.6 : 0);
      }
  }
};
const FACE = 11; // the row where a wall's face starts; its top is above
// Colours of one painted tile. p0, p1: the palette's dark and bright ends. b0: how bright "0 steps" is.
function texCanvas(G, paint) {
  const c = document.createElement('canvas');
  c.width = c.height = TX;
  const x = c.getContext('2d'),
    d = x.createImageData(TX, TX);
  for (let i = 0; i < TX * TX; i++) {
    const q = paint(G.t[i], G.c[i], i % TX, (i / TX) | 0);
    d.data[i * 4] = q[0];
    d.data[i * 4 + 1] = q[1];
    d.data[i * 4 + 2] = q[2];
    d.data[i * 4 + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  return c;
}
const CORNER = [
  [0, 0],
  [1, 0],
  [2, 0],
  [0, 1],
  [0, 2],
  [31, 0],
  [30, 0],
  [0, 31],
  [0, 30]
];
const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const texCache = {};
// Floor. fs: the floor style (carpet, marble, ice, ...); m: which sides (1 up, 2 right, 4 down, 8 left) end the
// style, for borders; sh: walls casting shade (1 above, 2 left, 4 right). lit false = remembered, out of sight.
function floorTex(bi, v, fs, par, m, sh, lit) {
  const c3 =
    cubeArea(bi) &&
    cubeTile(
      bi,
      { 0: 'f' + v, 1: 'c' + m, 2: `k${par}${v & 1}`, 3: 'm' + v, 4: 'p' + v, 5: 'v', 8: 'h' + v }[fs],
      sh,
      lit,
      PALS[bi].mf
    );
  if (c3) return c3;
  const key = `f${bi},${v},${fs},${par},${m},${sh},${+lit}`;
  if (texCache[key]) return texCache[key];
  const pal = PALS[bi],
    S = TEXS[bi],
    G = texNew(bi * 977 + v * 131 + fs * 17);
  const side = (k, f) => {
    for (let i = 0; i < 32; i++) {
      if (m & 1) f(i, k);
      if (m & 4) f(i, 31 - k);
      if (m & 8) f(k, i);
      if (m & 2) f(31 - k, i);
    }
  };
  if (fs === 1) {
    for (let y = 0; y < 32; y++)
      for (let x = 0; x < 32; x++) {
        const d = Math.abs(((x + 16) % 32) - 15.5) + Math.abs(((y + 16) % 32) - 15.5);
        G.col(x, y, d < 5 ? TC.redL : d > 9 && d < 11 ? TC.redL : (x + y) & 1 && y & 1 ? TC.redD : TC.red);
      }
    side(0, (x, y) => G.col(x, y, TC.redD));
    side(1, (x, y) => G.col(x, y, TC.redD));
    side(2, (x, y) => G.col(x, y, TC.gold));
    side(3, (x, y) => G.col(x, y, (x + y) & 1 ? TC.gold : TC.goldD));
  } else if (fs === 2) {
    G.stone(0, 0, 32, 32, par ? -1.9 : 1, par ? -3 : -1.2, 0.5);
    for (let y = 3; y < 30; y++) {
      const x = (v * 9 + y) % 40;
      if (x > 2 && x < 30 && G.r() < 0.6) G.add(x, y, par ? 0.55 : -0.55);
    }
  } else if (fs === 3) {
    // A thick carpet of moss; its rim is plain, so tiles join up.
    for (let y = 0; y < 32; y++)
      for (let x = 0; x < 32; x++) G.col(x, y, lerp3(TC.mossD, TC.moss, (x * 3 + y * 5) % 7 ? 0.12 : 0.4));
    for (let k = 0; k < 7; k++) mossPad(G, G.ri(7, 24), G.ri(5, 27), G.ri(4, 7));
    if (v & 1)
      for (let k = 0; k < 3; k++) {
        const x = G.ri(5, 26),
          y = G.ri(5, 26);
        for (const [i, j] of DIRS) G.col(x + i, y + j, TC.petal);
        G.col(x, y, TC.gold);
      }
    for (const [x, y] of CORNER) G.col(x, y, lerp3(TC.black, TC.mossD, 0.55));
  } else if (fs === 4) {
    // Workshop planks; each board ends somewhere else.
    for (let k = 0; k < 4; k++) {
      const e = (k * 13 + v * 11 + 5) % 32,
        q = G.r() * 0.6;
      for (let y = 0; y < 8; y++)
        for (let x = 0; x < 32; x++) {
          const grain = (x + k * 9 + (y > 4 ? 5 : 0)) % 17 < 8 && (y === 3 || y === 5);
          G.col(
            x,
            k * 8 + y,
            y === 0 || x === e
              ? TC.woodJ
              : y === 1
                ? TC.woodL
                : grain || y === 7
                  ? TC.woodD
                  : lerp3(TC.wood, TC.woodD, q)
          );
        }
      for (const x of [e - 3, e + 3]) if (x > 0 && x < 31) G.crect(x, k * 8 + 4, 1, 1, TC.ironL);
    }
  } else if (fs === 5) {
    // A round grate over the fire, the floor around it black with soot.
    FLOORS[S.f](G, 0);
    for (let y = 1; y < 32; y++)
      for (let x = 1; x < 32; x++) {
        const d = Math.hypot(x - 15.5, y - 15.5);
        if (d > 13) {
          if (d < 15.5) G.add(x, y, -1.6);
        } else if (d > 12) G.col(x, y, TC.black);
        else if (d > 9.5) G.col(x, y, TC[x + y < 27 ? 'ironL' : x + y > 36 ? 'ironD' : 'iron']);
        else if (d > 8.6) G.col(x, y, TC.black);
        else if (x % 5 === 0 || y === 15 || y === 16)
          G.col(x, y, TC[x % 5 === 0 && y !== 16 ? 'iron' : 'ironD']);
        else G.col(x, y, TC[d < 4 ? 'emberL' : d < 6.5 ? 'ember' : 'emberD']);
      }
    for (const [x, y] of [
      [15, 4],
      [15, 26],
      [4, 15],
      [26, 15]
    ]) {
      G.crect(x, y, 2, 2, TC.ironL);
      G.col(x + 1, y + 1, TC.black);
    }
  } else if (fs === 8) {
    // Slabs of cooled lava. The points along the rim are the same on every tile, so the slabs run on across it.
    const P0 = [];
    for (const [i, j, k] of [
      [0, 0, 0.2],
      [11, 1, 0.7],
      [21, -1, 0.4],
      [1, 10, 0.5],
      [-1, 21, 0.1]
    ])
      for (const a of [0, 32]) for (const b of [0, 32]) P0.push([i + a, j + b, k]);
    for (const [i, j] of v & 1
      ? [
          [12, 11],
          [21, 14],
          [14, 21]
        ]
      : [
          [20, 12],
          [12, 20],
          [21, 22]
        ])
      P0.push([i + G.ri(-1, 1), j + G.ri(-1, 1), G.r()]);
    for (let y = 0; y < 32; y++)
      for (let x = 0; x < 32; x++) {
        let a = 99,
          b = 99,
          s = 0;
        for (const [i, j, k] of P0) {
          const d = Math.hypot(x - i, y - j);
          if (d < a) {
            b = a;
            a = d;
            s = k;
          } else if (d < b) b = d;
        }
        // some seams still glow
        const hot = v % 4 === 1 ? 9 - Math.hypot(x - (v > 4 ? 10 : 21), y - (v > 4 ? 19 : 13)) : 0;
        G.col(
          x,
          y,
          b - a < 1.3
            ? TC[hot > 6.5 ? 'emberL' : hot > 3.5 ? 'ember' : hot > 0 ? 'emberD' : 'crustD']
            : lerp3(TC.crust, TC.crustL, b - a < 2.8 ? Math.min(1, s + 0.45) : s * 0.6)
        );
      }
  } else if (fs === 9) {
    for (let y = 0; y < 32; y++)
      for (let x = 0; x < 32; x++) {
        const w =
          Math.sin((x / 32) * 6.283 + 1.4 * Math.sin((y / 32) * 6.283)) + Math.sin((y / 16) * 6.283 + v);
        G.col(x, y, w > 0.9 ? TC.mudL : w < -0.9 ? TC.mudD : TC.mud);
      }
    for (let k = 0; k < 2; k++) {
      const x = G.ri(5, 24),
        y = G.ri(5, 25);
      for (const [i, j] of [
        [1, 0],
        [2, 0],
        [0, 1],
        [3, 1],
        [0, 2],
        [3, 2],
        [1, 3],
        [2, 3]
      ])
        G.col(x + i, y + j, TC.mudD);
      G.col(x + 1, y + 1, TC.bone);
    }
    side(0, (x, y) => G.col(x, y, TC.mudD));
  } else if (fs === 10) {
    G.crect(0, 0, 32, 32, TC.ice);
    for (let k = 0; k < 3; k++) {
      const x = G.ri(8, 30),
        y = G.ri(1, 20),
        n = G.ri(5, 10);
      for (let i = 0; i < n; i++) {
        G.col(x - i, y + i, TC.iceL);
        G.col(x - i + 1, y + i, TC.iceL);
        G.col(x - i + 4, y + i, TC.iceD);
      }
    }
    side(0, (x, y) => G.col(x, y, TC.iceL));
    side(1, (x, y) => G.col(x, y, TC.iceD));
  } else FLOORS[S.f](G, v);
  if (S.a && !fs && (v === 7 || (v === 5 && S.a !== 'ember' && S.a !== 'heat') || (S.a === 'moss' && v > 1)))
    texAccent(G, S.a, 0);
  if (fs === 11) {
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < 32; i++) {
        const y = 6 + k * 10 + Math.round(3.4 * Math.sin((i / 32) * 6.283 * 1.0 + k * 2.1));
        G.col(i, y + 1, TC.thornD);
        G.col(i, y, TC.thorn);
        G.col(i, y - 1, TC.black);
        G.col(i, y + 2, TC.black);
      }
    for (let k = 0; k < 3; k++)
      for (let i = 3 + k * 2; i < 31; i += 9) {
        const y = 6 + k * 10 + Math.round(3.4 * Math.sin((i / 32) * 6.283 + k * 2.1));
        G.crect(i, y - 3, 2, 2, TC.thornR);
        G.col(i, y - 4, TC.bone);
        G.crect(i + 4, y + 2, 1, 3, TC.bone);
      }
  }
  // Shade at the foot of a wall.
  const dark = (x, y) =>
    (sh & 1 ? [0.5, 0.56, 0.64, 0.74, 0.85, 0.93][y] || 1 : 1) *
    (sh & 2 ? [0.68, 0.8, 0.92][x] || 1 : 1) *
    (sh & 4 ? [0.78, 0.9][31 - x] || 1 : 1);
  const mem = pal.mf,
    b0 = bi === 12 ? 0.6 : 0.74, // the reddest floor is darker, so red warnings show on it
    dim = S.dim && !fs ? S.dim : 1;
  return (texCache[key] = texCanvas(G, (t, c, x, y) => {
    const k = dark(x, y);
    if (!lit) {
      const q = c ? lerp3(mem, c, 0.24) : mem.map(q => q * (1.02 + t * 0.1));
      return q.map(q => q * (0.4 + 0.6 * k));
    }
    return (c || lerp3(pal.fl[0], pal.fl[1], b0 + t * 0.085)).map(q => q * k * dim);
  }));
}
// Wall. m: sides that open on a known floor (1 up, 2 right, 4 down, 8 left); cr: a cracked wall.
function wallTex(bi, v, m, cr, lit) {
  const c3 = cubeArea(bi) && cubeTile(bi, cr ? 'x' + m : `w${m},${v & 3}`, 0, lit, PALS[bi].mw);
  if (c3) return c3;
  const key = `w${bi},${v},${m},${+cr},${+lit}`;
  if (texCache[key]) return texCache[key];
  const pal = PALS[bi],
    S = TEXS[bi],
    G = texNew(bi * 613 + v * 97 + 5),
    face = m & 4,
    y0 = face ? FACE : 32;
  const top = new Uint8Array(1024);
  // The top: rough and quiet, so rooms read as light shapes.
  G.blobs(3, -0.5, 3, 7);
  G.specks(9, 0.5);
  if (face) {
    G.rect(0, y0, 32, 32 - y0, 0);
    WALLS[S.w](G, y0, v);
    if (S.a && v > 5) texAccent(G, S.a, y0);
    if (S.a === 'moss')
      for (let x = 0; x < 32; x++) {
        // a curtain of moss, with a long strand here and there
        const n =
          (4 +
            Math.sin(x * 0.9 + v * 2) * 1.8 +
            Math.sin(x * 0.37 + v) * 2 +
            ((x * 7 + v * 5) % 13 < 2 ? 5 : 0)) |
          0;
        for (let j = 0; j < n; j++)
          G.col(x, y0 + j, TC[j > n - 3 ? 'mossD' : j < 1 || (x + j * 3) % 7 === 0 ? 'mossL' : 'moss']);
      }
    if (S.w === 'panel')
      for (let x = 0; x < 32; x++) G.col(x, y0 + 2, bi === 3 || bi === 13 ? TC.gold : null);
    if (bi === 9) for (let x = 0; x < 32; x++) G.col(x, y0 + 1, x & 3 ? TC.gold : TC.goldL);
    for (let x = 0; x < 32; x++) {
      G.set(x, 31, -2.6);
      G.c[31 * 32 + x] = null;
    }
  }
  for (let i = 0; i < 1024; i++) top[i] = i < y0 * 32 ? 1 : 0;
  // A light lip where the top ends.
  const lip = (x, y, k) => {
    if (y < y0) {
      top[y * 32 + x] = k;
      G.c[y * 32 + x] = null;
    }
  };
  for (let i = 0; i < 32; i++) {
    if (m & 1) (lip(i, 0, 3), lip(i, 1, 2));
    if (m & 8) (lip(0, i, 3), lip(1, i, 2));
    if (m & 2) (lip(31, i, 3), lip(30, i, 2));
    if (face) (lip(i, y0 - 1, 2), lip(i, y0 - 2, 2));
  }
  if (cr) {
    const mossy = S.a === 'moss';
    const pts = mossy
        ? [
            [15, 2],
            [18, 8],
            [14, 14],
            [18, 20],
            [15, 26],
            [17, 31]
          ]
        : [
            [11, 1],
            [15, 9],
            [12, 16],
            [18, 24],
            [15, 31]
          ],
      br = mossy
        ? [
            [18, 8],
            [24, 6]
          ]
        : [
            [15, 9],
            [23, 12],
            [27, 9]
          ],
      b2 = mossy
        ? [
            [14, 14],
            [8, 19],
            [7, 23]
          ]
        : [
            [12, 16],
            [6, 21],
            [4, 27]
          ];
    for (const L of [pts, br, b2])
      for (let k = 1; k < L.length; k++)
        for (let q = 0; q <= 12; q++) {
          const x = Math.round(L[k - 1][0] + ((L[k][0] - L[k - 1][0]) * q) / 12),
            y = Math.round(L[k - 1][1] + ((L[k][1] - L[k - 1][1]) * q) / 12);
          G.col(x, y, TC.black);
          G.col(x + 1, y, TC.black);
          if (L === pts) G.col(x - 1, y, TC.black);
          if (G.on(x + 2, y) && !G.c[y * 32 + x + 2])
            G.col(x + 2, y, mossy ? TC.mossD : lerp3(pal.wa[1], [255, 226, 180], 0.45));
        }
    // In the Caverns it is overgrown: moss lines it, roots and leaves hang out of it.
    if (mossy) {
      const was = G.c.map(q => q === TC.black);
      for (let y = 0; y < 32; y++)
        for (let x = 0; x < 32; x++) {
          const at = d => G.on(x + d, y) && was[y * 32 + x + d];
          if (at(0)) continue;
          if (at(1) || (at(2) && G.r() < 0.8)) G.col(x, y, TC[G.r() < 0.4 ? 'mossL' : 'moss']);
          else if (at(-1) || (at(-2) && G.r() < 0.8)) G.col(x, y, TC[G.r() < 0.4 ? 'moss' : 'mossD']);
        }
      for (const [x, y, n] of [
        [23, 7, 3],
        [9, 14, 4],
        [23, 19, 4],
        [8, 24, 4],
        [22, 28, 4]
      ])
        mossPad(G, x, y, n);
      // two roots across the gap
      for (let i = -4; i < 6; i++) {
        G.col(16 + i, 12 + (i >> 2), TC.mossD);
        G.col(16 + i, 24 - (i >> 2), TC.moss);
      }
    }
  }
  return (texCache[key] = texCanvas(G, (t, c, x, y) => {
    const k = top[y * 32 + x],
      ft = face && y >= y0 ? (y === y0 ? 0.62 : y > 28 ? 0.86 : 1) : 1;
    if (!lit) {
      if (c) return lerp3(pal.mw, c, 0.26);
      const e = k === 3 ? 0.62 : k === 2 ? 1.5 : k ? 0.92 + t * 0.05 : (1.12 + t * 0.12) * ft;
      return pal.mw.map(q => q * e);
    }
    if (c) return c.map(q => q * ft);
    const b = k === 3 ? 0.05 : k === 2 ? 1.02 : k ? 0.44 + t * 0.05 : 0.78 + t * 0.105;
    return lerp3(pal.wa[0], pal.wa[1], b).map(q => q * ft * (S.dim || 1));
  }));
}
// Remembered lava and water: this much of their own colour is kept, the rest is the area's fog, darker than on floors
// because pools are so much brighter.
const POOL_KEEP = 0.36,
  poolMem = bi => PALS[bi].mf.map(q => q * 0.6);
// Lava and water: four frames that flow into each other. par: 2x2 tiles make one pattern. m: sides with a shore.
const LAVA = ['#8a2a14', '#b93c18', '#e2641e', '#f79a34', '#ffd56a'].map(hexc),
  WATER = ['#173c5c', '#1f5377', '#2d6f97', '#4b9abd', '#c9efff'].map(hexc);
function poolTex(bi, lava, par, m, k, lit) {
  const c3 = cubeArea(bi) && cubePool(bi, lava, par, m, k, lit, poolMem(bi));
  if (c3) return c3;
  const key = `p${bi},${+lava},${par},${m},${k},${+lit}`;
  if (texCache[key]) return texCache[key];
  const G = texNew(par),
    R = lava ? LAVA : WATER,
    pal = PALS[bi],
    w = Math.PI / 32,
    ph = (k / 4) * Math.PI * 2;
  for (let y = 0; y < 32; y++)
    for (let x = 0; x < 32; x++) {
      const gx = x + (par & 1) * 32,
        gy = y + (par >> 1) * 32,
        X = gx * w,
        Y = gy * w;
      let n;
      if (lava) {
        // bright veins between slow dark swells
        const q = Math.abs(
          Math.sin(X * 2 + 1.7 * Math.sin(Y * 3 + ph)) +
            Math.sin(Y * 4 + 1.9 * Math.sin(X * 2 - ph) + 1) +
            0.6 * Math.sin(X * 5 - Y * 3 + 2)
        );
        n = q < 0.1 ? 4 : q < 0.32 ? 3 : q < 0.95 ? 2 : q < 1.7 ? 1 : 0;
      } else {
        const q = Math.sin(Y * 6 + 1.2 * Math.sin(X * 2 + ph)) + 0.8 * Math.sin(X * 3 - Y * 2 + ph);
        n = q > 1.62 ? 4 : q > 1.05 ? 3 : q > 0 ? 2 : q > -1.1 ? 1 : 0;
      }
      G.col(x, y, R[n]);
    }
  const edge = [
    [1, (i, j) => [i, j]],
    [4, (i, j) => [i, 31 - j]],
    [8, (i, j) => [j, i]],
    [2, (i, j) => [31 - j, i]]
  ];
  for (const [b, f] of edge)
    if (m & b)
      for (let i = 0; i < 32; i++) {
        const d = b === 1 ? 5 : 2;
        for (let j = 0; j < d; j++)
          G.col(...f(i, j), b === 1 ? pal.fa[0].map(q => q * (1.3 - j * 0.12)) : pal.fa[0]);
        const o = (i * 7 + par * 5) % 11 < 4 ? 1 : 0;
        for (let j = d; j <= d + o; j++) G.col(...f(i, j), lava ? LAVA[4] : WATER[4]);
      }
  return (texCache[key] = texCanvas(G, (t, c) => (lit ? c : lerp3(poolMem(bi), c, POOL_KEEP))));
}
function stairTex(bi, lit) {
  const c3 = cubeArea(bi) && cubeTile(bi, 's', 0, lit, PALS[bi].mf);
  if (c3) return c3;
  const key = `s${bi},${+lit}`;
  if (texCache[key]) return texCache[key];
  const G = texNew(3),
    pal = PALS[bi];
  FLOORS.flag(G, 0);
  G.rect(3, 3, 26, 26, 2.6);
  G.rect(4, 28, 25, 1, -1);
  G.crect(5, 5, 22, 22, TC.black);
  // Steps going down, each lower, darker and further in.
  for (let k = 0; k < 5; k++) {
    const q = 1.15 - k * 0.21,
      y = 23 - k * 4;
    G.crect(
      5 + k,
      y,
      22 - 2 * k,
      3,
      lerp3(pal.wa[0], pal.wa[1], q).map(z => z * (1 - k * 0.12))
    );
    G.crect(
      5 + k,
      y,
      22 - 2 * k,
      1,
      lerp3(pal.wa[0], pal.wa[1], q + 0.35).map(z => Math.min(255, z * (1 - k * 0.12)))
    );
  }
  return (texCache[key] = texCanvas(G, (t, c) =>
    lit
      ? c || lerp3(pal.fl[0], pal.fl[1], 0.74 + t * 0.085).map(q => q * (TEXS[bi].dim || 1))
      : c
        ? lerp3(pal.mf, c, 0.42)
        : pal.mf.map(q => q * (1.02 + t * 0.1))
  ));
}
function barsTex(bi, v, sh, lit) {
  const c3 = cubeArea(bi) && cubeTile(bi, 'b', 0, lit, PALS[bi].mf);
  if (c3) return c3;
  const key = `b${bi},${v},${sh},${+lit}`;
  if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas');
  c.width = c.height = TX;
  const x = c.getContext('2d'),
    f = (k, ...a) => {
      const q = lit ? TC[k] : lerp3(PALS[bi].mf, TC[k], 0.4);
      x.fillStyle = `rgb(${q.map(Math.round)})`;
      x.fillRect(...a);
    };
  x.drawImage(floorTex(bi, v, 0, 0, 0, sh, lit), 0, 0);
  for (const y of [5, 24]) f('black', 0, y - 1, 32, 5);
  for (let k = 0; k < 4; k++) {
    f('black', 2 + k * 8, 0, 5, 32);
    f('iron', 3 + k * 8, 0, 3, 32);
    f('ironL', 3 + k * 8, 0, 1, 32);
  }
  for (const y of [5, 24]) {
    f('iron', 0, y, 32, 3);
    f('ironL', 0, y, 32, 1);
  }
  return (texCache[key] = c);
}
// Which picture tile (x, y) shows.
const isKnownOpen = (x, y) => inb(x, y) && seen[I(x, y)] && !solid(I(x, y));
function tileTex(x, y, bi, t, lit) {
  const i = I(x, y),
    tt = tiles[i],
    v = (noise[i] * 8) | 0;
  if (tt === 0 || tt === 5) {
    const m =
      isKnownOpen(x, y - 1) |
      (isKnownOpen(x + 1, y) << 1) |
      (isKnownOpen(x, y + 1) << 2) |
      (isKnownOpen(x - 1, y) << 3);
    if (bi === 2 && m & 4 && hearthAt(i)) {
      const k = reduced || !lit ? 0 : ((t / 150 + x * 1.7) | 0) % 4,
        c = cubeTile(bi, `H${m}${k}`, 0, lit, PALS[bi].mw);
      if (c) return c;
    }
    return wallTex(bi, (v & 3) | (v & 4), m, tt === 5 && lit, lit);
  }
  const wl = (a, b) => (inb(a, b) ? tiles[I(a, b)] === 0 || tiles[I(a, b)] === 5 : true),
    df = f => +f(x, y - 1) | (+f(x + 1, y) << 1) | (+f(x, y + 1) << 2) | (+f(x - 1, y) << 3);
  if (tt === 3 || tt === 4)
    return poolTex(
      bi,
      tt === 3,
      (x & 1) | ((y & 1) << 1),
      df((a, b) => !inb(a, b) || tiles[I(a, b)] !== tt),
      reduced ? 0 : ((t / (tt === 3 ? 320 : 420)) | 0) % 4,
      lit
    );
  const sh = +wl(x, y - 1) | (+wl(x - 1, y) << 1) | (+wl(x + 1, y) << 2);
  if (tt === 2) return stairTex(bi, lit);
  if (tt === 6) return barsTex(bi, v, sh, lit);
  let fs = fstyle[i];
  if (fs === 6 || fs === 7) fs = 0;
  const m = fs === 1 || fs === 9 || fs === 10 ? df((a, b) => !inb(a, b) || fstyle[I(a, b)] !== fs) : 0;
  return floorTex(bi, fs === 1 ? 0 : v, fs, fs === 2 ? (x + y) & 1 : 0, m, sh, lit);
}
// A tile enlarged once to its size on screen: copying it one to one is much quicker than scaling it every frame.
let sizeFor = '',
  sizeMap = new Map();
function sized(c, w, h) {
  const k = w * 4096 + h;
  let m = sizeMap.get(c);
  if (!m) sizeMap.set(c, (m = {}));
  if (m[k]) return m[k];
  const d = (m[k] = document.createElement('canvas'));
  d.width = w;
  d.height = h;
  const x = d.getContext('2d', { alpha: false });
  x.imageSmoothingEnabled = !!c.fine;
  x.imageSmoothingQuality = 'high';
  x.drawImage(c, 0, 0, w, h);
  return d;
}
// Where a pool runs on into the fog it fades out over one tile. poolEdge: the corners of remembered pool tile (x, y)
// that touch a part of the pool in sight (1 top left, 2 top right, 4 bottom left, 8 bottom right).
function poolEdge(x, y) {
  const tt = tiles[I(x, y)];
  if (tt !== 3 && tt !== 4) return 0;
  const on = (a, b) => inb(a, b) && show[I(a, b)] && tiles[I(a, b)] === tt,
    at = (a, b) => +(on(x + a, y) || on(x, y + b) || on(x + a, y + b));
  return at(-1, -1) | (at(1, -1) << 1) | (at(-1, 1) << 2) | (at(1, 1) << 3);
}
// How much fog lies on such a tile: none at the corners in m, all of it at the others.
const fadePics = [];
function fadePic(m) {
  if (fadePics[m]) return fadePics[m];
  const n = 32,
    c = (fadePics[m] = document.createElement('canvas')),
    x = c.getContext('2d'),
    d = x.createImageData(n, n),
    fog = k => (m & k ? 0 : 1);
  c.width = c.height = n;
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1),
        v = j / (n - 1),
        a = (fog(1) * (1 - u) + fog(2) * u) * (1 - v) + (fog(4) * (1 - u) + fog(8) * u) * v;
      d.data[(j * n + i) * 4 + 3] = 255 * a * a * (3 - 2 * a);
    }
  x.putImageData(d, 0, 0);
  return c;
}
let fadeC = null;
// Picture c with the fade m cut out of it. Always the same canvas: use it at once.
function faded(c, m) {
  fadeC = fadeC || document.createElement('canvas');
  fadeC.width = c.width;
  fadeC.height = c.height;
  const x = fadeC.getContext('2d');
  x.drawImage(c, 0, 0);
  x.globalCompositeOperation = 'destination-in';
  x.drawImage(fadePic(m), 0, 0, c.width, c.height);
  return fadeC;
}
// Everything under the figures: the tiles in sight, the lantern's light over them, then the remembered ones.
function drawTiles(t, ox, oy, x0, x1, y0, y1, bi, pal, lr) {
  torches();
  // Zooming or reaching a new area starts the enlarged copies afresh.
  if (sizeFor !== `${TS},${DPR},${bi}`) {
    sizeFor = `${TS},${DPR},${bi}`;
    sizeMap = new Map();
  }
  const px = k => Math.round(k * DPR) / DPR;
  const put = (x, y, lit, edge) => {
    const a = px(ox + x * TS),
      b = px(oy + y * TS);
    const w = px(ox + (x + 1) * TS) - a,
      h = px(oy + (y + 1) * TS) - b;
    const c = sized(tileTex(x, y, bi, t, lit), Math.round(w * DPR), Math.round(h * DPR));
    cx.drawImage(edge ? faded(c, edge) : c, a, b, w, h);
  };
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const i = I(x, y);
      if (!seen[i]) continue;
      if (!show[i]) {
        // Under the fade below.
        if (poolEdge(x, y)) put(x, y, true);
        continue;
      }
      put(x, y, true);
      if (fstyle[i] === 5 && tiles[i] === 1) {
        // A flame vent breathes.
        cx.fillStyle = `rgba(255,${(110 + (reduced ? 0 : 40 * Math.sin(t / 260 + x + y))) | 0},40,${reduced ? 0.4 : 0.38 + 0.14 * Math.sin(t / 260 + x + y)})`;
        cx.beginPath();
        cx.arc(ox + (x + 0.5) * TS, oy + (y + 0.5) * TS, TS * 0.27, 0, 6.3);
        cx.fill();
      }
    }
  const c0 = ox + (P._dx + 0.5) * TS,
    c1 = oy + (P._dy + 0.5) * TS,
    [r, g, b] = hexc(pal.bg),
    gr = cx.createRadialGradient(c0, c1, 0, c0, c1, lr * TS);
  gr.addColorStop(0, `rgba(${r},${g},${b},0)`);
  gr.addColorStop(0.2, `rgba(${r},${g},${b},.06)`);
  gr.addColorStop(0.86, `rgba(${r},${g},${b},.46)`);
  gr.addColorStop(1, `rgba(${r},${g},${b},.5)`);
  cx.fillStyle = gr;
  cx.fillRect(0, 0, stage.clientWidth, stage.clientHeight);
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const i = I(x, y);
      if (seen[i] && !show[i]) put(x, y, false, poolEdge(x, y));
      if (seen[i] && tiles[i] === 2) {
        cx.strokeStyle = RUN.bossAlive
          ? 'rgba(229,65,79,.8)'
          : RUN.lair
            ? 'rgba(255,138,90,.8)'
            : show[i]
              ? 'rgba(63,207,156,.8)'
              : 'rgba(63,207,156,.35)';
        cx.lineWidth = Math.max(1, TS / 16);
        cx.strokeRect(ox + (x + 0.11) * TS, oy + (y + 0.11) * TS, TS * 0.78, TS * 0.78);
      }
    }
}

/* ---------- objects, decor, loot, merchants ---------- */
const propImg = { ok: false };
{
  const im = new Image();
  im.onload = () => {
    propImg.c = im;
    propImg.ok = true;
    for (const k in ICON_PROP) delete iconCache[k];
  };
  im.src = PROPS.src;
}
// Draws one; false if there is no picture (or it has not loaded), which callers may draw in another way.
// The floor line sits 0.1 tile above the tile's lower edge, like the figures'; flat ones fill their tile.
const FLATP = { trap: 1, plate: 1, plateOn: 1, raiseRing: 1, caltropsOut: 1 };
function prop(name, px, py, t, flip, alpha, sc, lift) {
  if (cubeProp(name, px, py, t, flip, alpha, sc, lift)) return true;
  const A = PROPS.at[name];
  if (!A || !propImg.ok) return false;
  const k =
      A[0] +
      (A[1] > 1 && !reduced ? ((t / (name === 'merchant' || name === 'peddler' ? 260 : 150)) | 0) % A[1] : 0),
    S = TS * 1.5 * (sc || 1),
    fy = FLATP[name] || name.startsWith('rune') ? 0.955 : 0.9;
  cx.save();
  cx.globalAlpha = alpha;
  cx.translate(px + TS / 2, py + TS * fy - (lift || 0));
  if (flip) cx.scale(-1, 1);
  cx.drawImage(
    propImg.c,
    (k % PROPS.cols) * 48,
    ((k / PROPS.cols) | 0) * 48,
    48,
    48,
    (-S * 22.5) / 48,
    (-S * 47) / 48,
    S,
    S
  );
  cx.restore();
  return true;
}
const PROP_TWIN = { bones: 'bones2', skull: 'skull2', mushroom: 'mushroom2', books: 'books2' };
function decoProp(d, px, py, t, lit) {
  const h = (d.x * 73 + d.y * 37) % 7;
  return prop(
    h & 1 && PROP_TWIN[d.k] ? PROP_TWIN[d.k] : d.k,
    px + (((h % 3) - 1) * TS) / 16,
    py - (((h >> 1) % 3) * TS) / 16,
    lit ? t + h * 90 : 0,
    (d.x * 7 + d.y) % 2 === 1,
    lit ? 1 : 0.38
  );
}
// The picture of a thing on the floor.
const itemProp = o =>
  o.k === 'bonewall' && o.hp < 2
    ? 'bonewall2'
    : o.k === 'hfire'
    ? RUN.stops && RUN.stops.fire ? 'forgeCold' : 'forge'
    : o.k === 'hchain'
    ? RUN.stops && RUN.stops.chain ? 'forgeBroke' : 'ganvil'
    :
  o.k === 'fountain' && o.dry
    ? 'fountainDry'
    : (o.k === 'altar' || o.k === 'shrine') && o.used
      ? o.k + 'Used'
      : o.k === 'altar' && o.kind === 'blood'
        ? 'altarBlood'
        : o.k === 'forge' && (o.broke || o.used)
          ? o.broke
            ? 'forgeBroke'
            : 'forgeCold'
          : o.k === 'relic' && RL[o.id]
            ? 'r_' + RL[o.id].ic
            : o.k === 'lamp'
              ? o.on
                ? 'lampOn'
                : 'lamp'
              : o.k === 'prism'
                ? (spById(o.sp) || {}).done
                  ? 'prismOn'
                  : 'prism'
                : o.k === 'liar'
                  ? 'chest'
                  : o.k;
// The relic an altar offers floats above it. An offer you can no longer take is changed when you walk in
// (openAltar), so it is not shown.
function altarRelic(o, px, py, t, v) {
  const r = !o.used && RL[o.relic];
  if (!r || r.purse || !canGain(o.relic)) return;
  if (
    cubeProp(
      'r_' + r.ic,
      px,
      py - TS * 0.5,
      t,
      false,
      v ? 1 : 0.42,
      1,
      reduced || !v ? 0 : Math.sin(t / 420 + o.x * 1.7) * TS * 0.05
    )
  )
    return;
  const S = (TS * 22) / 32,
    bob = reduced || !v ? 0 : Math.sin(t / 420 + o.x * 1.7) * TS * 0.05;
  cx.globalAlpha = v ? 1 : 0.42;
  cx.drawImage(sprite(r.ic).c, px + (TS - S) / 2, py + TS * 0.16 - S - bob, S, S);
  cx.globalAlpha = 1;
}
// Bodies the Necromancer can raise. Once seen they stay on the map, dimmed, like everything else you know of.
// Those Raise dead reaches now lie in a circle; one with somebody standing on it has to wait.
const corpseSeen = new WeakSet();
function drawCorpses(t, ox, oy, souls) {
  if (P.cls !== 'necro') return;
  for (const c of RUN.corpses || []) {
    const i = I(c.x, c.y),
      v = show[i];
    if (v) corpseSeen.add(c);
    else if (!corpseSeen.has(c)) continue;
    const px = ox + c.x * TS,
      py = oy + c.y * TS,
      busy = occupied(c.x, c.y),
      near = vis[i] && !busy && man(c, P) <= ABIL.raise.r,
      w = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t / 300 + c.x + c.y);
    if (!souls) {
      if (near) prop('raiseRing', px, py, t, false, 0.55 + 0.45 * w);
      prop('corpse', px, py, t, false, v ? 1 : 0.5);
    } else if (!busy) prop('soul', px, py, t + c.x * 90, false, v ? 1 : 0.5, 1, TS * (0.36 + 0.05 * w));
  }
}
