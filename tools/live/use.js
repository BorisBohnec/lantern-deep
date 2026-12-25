// What every hero does with their hands besides fighting: pushing things, and using each belt item. One set of poses for
// all six, since a key only holds what differs from standing. models.js adds the moves and the held things to the heroes.
// A move of an item is called use_<item>. The game times its effects by USE_AT (src/js/render/hands.js): keep them together.
'use strict';
const TAU = Math.PI * 2, K = (t, p = {}, e = 'io') => [t, p, e];
const parts = [], moves = {};
// A thing in the hand: f(x, y, z) names the colour of a cell, x and z counted from its middle, y from its foot; low: blocks of it below the hand.
function part(id, bone, use, pal, [w, h, d], f, low = 0, p = [0, 0, 0]) {
  let v = '';
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) for (let z = 0; z < d; z++) v += f(x - (w - 1) / 2, y, z - (d - 1) / 2) || '.';
  parts.push({ id, bone, p: [p[0], p[1] - low, p[2]], r: [0, 0, 0], s: [w, h, d], at: [-(w - 1) / 2, 0, -(d - 1) / 2], v, pal, use });
}
// A round bottle: rad[y] is how wide it is at height y; from `full` up it is glass, the top two are cork.
function bottle(k, pal, rad, full) {
  const h = rad.length, w = Math.ceil(Math.max(...rad)) * 2 + 1;
  part('p_' + k, 'prop', ['use_' + k], { ...pal, e: '#cfe9f7', g: '#b07a4a', w: '#ffffff' }, [w, h, w], (x, y, z) => {
    if (Math.hypot(x, z) > rad[y] + 0.2) return 0;
    if (y >= h - 2) return 'g';
    if (y >= full) return 'e';
    return x > 0 && z > 0 && x + z < 4 && y === full - 2 ? 'w' : y < 2 ? 'a' : 'b';
  }, 3);
}
bottle('potion', { a: '#862435', b: '#fb384b' }, [2, 3, 3.3, 3, 2.2, 1.2, 1.2, 1.2, 1], 5);
bottle('ether', { a: '#63339a', b: '#b06fe6' }, [1.4, 2.2, 3, 3.3, 3, 2.2, 1.2, 1.2, 1.2, 1], 6);
bottle('bark', { a: '#56693f', b: '#a5c06a' }, [2.2, 2.5, 2.5, 2.5, 2.2, 1.2, 1.2, 1], 5);
bottle('frost', { a: '#0a97e3', b: '#8fd8f0' }, [1.2, 2.2, 3, 3.2, 2.4, 1.2, 1.2, 1], 5);
// The oil is in a jug with a label and a handle.
part('p_oil', 'prop', ['use_oil'], { a: '#6b3a24', b: '#a3603a', c: '#d08a55', e: '#e8c9a0', f: '#fcce56' }, [9, 9, 7], (x, y, z) => {
  if (x === -4 || x === -3) return Math.abs(z) < 0.6 && y > 2 && y < 8 && (x === -4 || y === 3 || y === 7) ? 'a' : 0;
  const r = [2.2, 3, 3, 3, 2.6, 1.8, 1.2, 1.6, 1.6][y];
  return Math.hypot(x - 0.5, z) > r + 0.2 ? 0 : y > 7 ? 'c' : y === 2 || y === 3 ? 'e' : y < 1 ? 'a' : 'b';
}, 4);
part('p_bomb', 'prop', ['use_bomb'], { a: '#2f2c38', b: '#4a4656', c: '#7f798a', g: '#b07a4a', o: '#ff7a2a', y: '#fcce56' }, [7, 10, 7], (x, y, z) =>
  y < 7 ? (Math.hypot(x, y - 3, z) > 3.4 ? 0 : x > 0 && z > 0 && y > 4 ? 'c' : y < 2 ? 'a' : 'b') : Math.abs(x) + Math.abs(z) > 0 ? 0 : y === 9 ? 'y' : y === 8 ? 'o' : 'g', 2);
part('p_knives', 'prop', ['use_knives'], { a: '#7d5230', d: '#87899f', e: '#e7e0dd', c: '#fcce56' }, [1, 12, 11], (x, y, z) => {
  // Three blades in a fan.
  for (const s of [-1, 0, 1]) { const c = s * (0.8 + y * 0.36); if (Math.abs(z - c) <= 0.55) return y < 3 ? 'a' : y === 3 ? 'c' : (y + s) % 3 ? 'e' : 'd'; }
  return 0;
}, 1);
part('p_net', 'prop', ['use_net'], { d: '#d9a566', e: '#7d5230', a: '#7f798a' }, [9, 9, 9], (x, y, z) => {
  const r = Math.hypot(x, y - 4, z);
  if (r > 4.3 || r < 3) return 0;
  return y === 0 ? 'a' : (x + y + z + 20) % 3 === 0 ? 'e' : (x - y + z + 20) % 2 ? 'd' : 0;
}, 7);
part('p_caltrops', 'prop', ['use_caltrops'], { a: '#7d5230', b: '#a3603a', c: '#d9a566', e: '#e7e0dd', d: '#87899f' }, [7, 8, 7], (x, y, z) => {
  const r = [2.4, 3.2, 3.3, 3, 2.2, 1.6, 2.2, 2.2][y];
  if (Math.hypot(x, z) > r + 0.2) return 0;
  return y === 5 ? 'c' : y > 6 ? ((x + z + 10) % 2 ? 'e' : 'd') : y < 2 ? 'a' : 'b';
}, 4);
// The horn bends from the mouthpiece (its foot) up to the bell.
part('p_horn', 'prop', ['use_horn'], { a: '#fdd433', b: '#8d8272', c: '#c9bda6', d: '#f7f3e8', e: '#4f3222' }, [9, 13, 7], (x, y, z) => {
  const c = -2.5 + 0.034 * y * y, r = 0.7 + y * 0.2, q = Math.hypot(x - c, z);
  if (q > r + 0.2) return 0;
  return y === 12 && q < r - 0.9 ? 'e' : y < 2 || y === 11 || y === 5 ? 'a' : z > r * 0.4 ? 'b' : z < -r * 0.3 ? 'd' : 'c';
}, 4);
// Scrolls: a rod in each hand and the sheet stretched between them, a block wide for each block the hands are apart.
const SHEETS = { map: { i: '#56693f', j: '#b93c4e' }, flame: { i: '#ef6622', j: '#b83f18' }, blink: { i: '#0a97e3', j: '#0161b8' } };
const DRAWN = {
  map: ['...........', '.ii...iii..', '..i...i.i..', '..iiiii.i..', '....i...ii.', '.iiii....i.', '.i..iii..j.', '.i....iiii.', '...........'],
  flame: ['...........', '.....i.....', '....ii.....', '...iii.i...', '...ijiii...', '..iijjii...', '..ijjjji...', '...ijji....', '...........'],
  blink: ['...........', '....iii....', '..ii...ii..', '..i..j..i..', '.i..jjj..i.', '..i..j..i..', '..ii...ii..', '....iii....', '...........']
};
for (const k in SHEETS) {
  const use = ['use_' + k], pal = { a: '#7d5230', c: '#b9a988', d: '#f0e6cd', ...SHEETS[k] };
  for (const s of ['R', 'L']) part('p_rod' + s + k, 'rod' + s, use, pal, [3, 14, 3], (x, y, z) => (Math.abs(x) + Math.abs(z) > 1 ? 0 : y < 2 || y > 11 ? 'a' : 'c'), 5);
  part('p_sheet' + k, 'sheet', use, pal, [2, 9, 11], (x, y, z) => { const c = DRAWN[k][8 - y][z + 5]; return c === '.' ? (y === 0 || y === 8 ? 'c' : 'd') : c; }, 2.5);
}

const HAND = { sling: 1 }, BELT = { sling: 1, H: [-0.04, 0.84, 0.36], pu: [0, 1, 0], dip: 0.05, tw: 0.2, hp: 0.12 };
const put = (from, to) => [K(0), K(from - 35, { ...BELT, ps: 0 }, 'o'), K(from, { ...BELT, ps: 1 }, 'l')].concat(to);
const away = (t, len) => [K(t, { ...BELT, ps: 1 }), K(t + 30, { ...BELT, ps: 0 }, 'l'), K(len)];
const add = (id, name, len, keys, fx) => (moves[id] = { name, len, keys, ...(fx ? { fx } : {}) });

// Three gulps with the head back.
const SIP = { ...HAND, lean: -0.04, tw: 0.4, H: [0.44, 1.46, 0.16], pu: [-0.6, 0.8, -0.15], hp: -0.12, ps: 1 };
const GULP = { ...HAND, lean: -0.14, tw: 0.42, H: [0.44, 1.7, 0.14], pu: [-0.55, -0.8, -0.22], hp: -0.42, open: 0.5, ps: 1 };
const drink = (k, name, fx) => add('use_' + k, name, 660, put(80, [K(200, SIP, 'o'), K(270, GULP), K(330, { ...GULP, hp: -0.5 }), K(385, GULP), K(440, { ...GULP, hp: -0.5 }), K(530, { ...HAND, lean: 0.02, tw: 0.25, H: [0.3, 1.1, 0.4], pu: [-0.1, 1, 0], ps: 1 })]).concat(away(590, 660)), fx);
const swell = (cols, rim) => [{ k: 'rim', t: [300, 640], cols: rim }, { k: 'puff', t: [310, 640], at: 'chest', n: 34, r: 0.5, up: 0.5, spread: 0.4, cols }];
drink('potion', 'Healing flask', swell('wlL', 'lL'));
drink('ether', 'Ether flask', [...swell('wvx', 'vx'), { k: 'ring', t: [310, 560], at: [0, 0.05, 0], r: [0.2, 0.95], cols: 'vx', w: 2, gap: 9 }]);
drink('bark', 'Ironbark draught', [{ k: 'tint', t: [300, 660], mix: 0.8, cols: ['d', 'S'], hi: '#a98a5a', in: 120, out: 130 }, { k: 'puff', t: [310, 640], at: [0, 0.05, 0], wide: 0.9, tall: 0.05, n: 40, r: 0.15, up: 0.9, long: 2, spread: 0.5, cols: 'mBS', solid: 1 }]);

// Reading: the sheet opens as the hands part, and the head follows the lines.
const SHUT = { stow: 1, sling: 1, tw: 0, S: [0.34, 1.04, -0.07], H: [0.34, 1.04, 0.07], pu: [0.25, 1, 0], ps: 1, hp: 0.15 };
const OPEN = { stow: 1, sling: 1, tw: 0, lean: 0.03, S: [0.46, 1.26, -0.33], H: [0.46, 1.26, 0.33], pu: [0.35, 1, 0], ps: 1, hp: 0.22 };
const unroll = at => [K(0), K(50, { stow: 0.7, sling: 1, dip: 0.05, tw: 0, S: [0.1, 0.86, -0.2], H: [0.1, 0.86, 0.2], ps: 0, hp: 0.12 }, 'o'), K(85, SHUT, 'l'), K(at, OPEN, 'o')];
add('use_map', 'Reads a map', 820, [...unroll(210), K(290, { ...OPEN, hy: 0.32 }), K(400, { ...OPEN, hy: -0.3, hp: 0.3 }), K(470, { ...OPEN, hy: 0.3, hp: 0.34 }), K(570, { ...OPEN, hy: -0.2, hp: 0.3 }), K(610, { ...OPEN, hp: -0.05 }), K(700, SHUT), K(740, { ...SHUT, S: [0.12, 0.86, -0.2], H: [0.12, 0.86, 0.2], stow: 0.7, ps: 0 }, 'l'), K(820)], [{ k: 'puff', t: [290, 600], at: 'prop', n: 22, r: 0.55, up: 0.35, spread: 0.6, cols: 'wyY' }]);
const FLING = { stow: 1, sling: 1, tw: 0, y: 0.02, lean: -0.1, S: [0.16, 1.62, -0.6], H: [0.16, 1.62, 0.6], hp: -0.25, ps: 0, wind: 0.4, cape: 0.4 };
const HIGH = { ...OPEN, lean: -0.06, S: [0.36, 1.74, -0.3], H: [0.36, 1.74, 0.3], hp: -0.32 };
add('use_flame', 'Scroll of flames', 700, [...unroll(170), K(235, { ...OPEN, hy: 0.2 }), K(300, HIGH), K(330, { ...HIGH, S: [0.36, 1.76, -0.2], H: [0.36, 1.76, 0.2] }), K(352, { ...FLING, S: [0.3, 1.8, -0.4], H: [0.3, 1.8, 0.4] }, 'l'), K(390, FLING, 'o'), K(540, { ...FLING, dip: 0.02 }), K(700)],
  [{ k: 'puff', t: [215, 345], at: 'prop', stick: 1, wide: 0.55, tall: 0.35, n: 60, r: 0.15, up: 0.35, spread: 0.5, cols: 'yoO' }, { k: 'puff', t: [335, 680], at: [0.3, 1.75, 0], n: 110, r: 1.05, up: 0.3, spread: 0.3, size: 2, cols: 'wyoO' }, { k: 'ring', t: [340, 560], at: [0, 0.05, 0], r: [0.3, 1.35], cols: 'yoO', w: 3 }, { k: 'rim', t: [320, 640], cols: 'oO' }]);
add('use_blink', 'Scroll of vanishing', 640, [...unroll(170), K(240, { ...OPEN, hy: 0.15 }), K(300, { ...OPEN, y: 0.06, S: [0.4, 1.4, -0.33], H: [0.4, 1.4, 0.33], hp: 0 }), K(330, { ...SHUT, y: 0.1, dip: 0.1, ps: 0.6 }, 'i'), K(331, { ...SHUT, y: 0.1, dip: 0.2, lean: 0.2, ps: 0 }, 'l'), K(420, { stow: 1, sling: 1, tw: 0, dip: 0.18, lean: 0.2, S: [0.3, 0.9, -0.4], H: [0.3, 0.9, 0.4] }, 'o'), K(640)],
  [{ k: 'tint', t: [215, 332], cols: ['U', 'c'], hi: '#dff4ff', in: 105 }, { k: 'tint', t: [332, 560], cols: ['U', 'c'], hi: '#dff4ff', out: 210 }, { k: 'ring', t: [180, 332], at: [0, 0.05, 0], r: [1.1, 0.3], cols: 'cuU', w: 2, gap: 9, spin: 3 }, { k: 'puff', t: [190, 332], at: 'chest', back: 1, n: 60, r: 1, tall: 1, spread: 0.4, cols: 'cuU' }, { k: 'puff', t: [332, 620], at: [0, 0.8, 0], wide: 0.4, tall: 1.2, n: 70, r: 0.8, up: 0.2, cols: 'Acu' }]);

// Runs the jug along the weapon, which catches.
const LAY = { sling: 1, tw: 0, lean: 0.06, S: [0.38, 1.02, -0.3], sd: [0.55, 0.12, 0.85], hp: 0.24, ps: 1 };
add('use_oil', 'Fire oil', 760, put(80, [K(190, { ...LAY, H: [0.42, 1.42, 0.02], pu: [0.2, 1, 0] }, 'o'), K(230, { ...LAY, H: [0.42, 1.44, 0.0], pu: [0.5, -0.5, 0.2] }), K(390, { ...LAY, H: [0.52, 1.44, 0.4], pu: [0.5, -0.6, 0.2], tw: 0.15 }), K(450, { ...LAY, H: [0.2, 1.0, 0.48], pu: [0, 1, 0] }), K(490, { ...LAY, H: [-0.02, 0.84, 0.4], pu: [0, 1, 0] }), K(515, { ...LAY, H: [-0.02, 0.84, 0.4], pu: [0, 1, 0], ps: 0 }, 'l'), K(600, { sling: 1, S: [0.44, 1.2, -0.3], hp: 0, lean: 0 }), K(760)]),
  [{ k: 'puff', t: [225, 430], at: 'prop', stick: 1, n: 40, r: 0.08, grav: 0.45, spread: 0.7, floor: 1, cols: 'yaS', solid: 1 }, { k: 'puff', t: [370, 740], at: 'midR', stick: 1, wide: 0.45, tall: 0.45, n: 90, r: 0.12, up: 0.4, spread: 0.6, cols: 'yoO' }, { k: 'puff', t: [370, 740], at: 'tipR', stick: 1, wide: 0.2, tall: 0.2, n: 50, r: 0.12, up: 0.45, spread: 0.6, cols: 'wyo' }]);

const BLOW = { sling: 1, tw: 0.35, H: [0.44, 1.5, 0.16], pu: [0.85, 0.5, 0.1], pf: [0.5, -0.85, 0], ps: 1 };
add('use_horn', 'War horn', 820, put(80, [K(200, { ...BLOW, lean: -0.08, hp: -0.1 }, 'o'), K(260, { ...BLOW, lean: -0.2, dip: -0.02, hp: -0.2 }), K(310, { ...BLOW, lean: 0.02, hp: -0.22, x: 0.05, cape: 0.3, wind: 0.3 }, 'o'), K(450, { ...BLOW, lean: 0.0, hp: -0.26, x: 0.05, cape: 0.2 }), K(620, { ...BLOW, lean: 0.03, hp: -0.2, x: 0.05 }), K(700, { sling: 1, H: [0.2, 1.05, 0.4], pu: [0.2, 1, 0], ps: 1 })]).concat(away(755, 820)),
  [{ k: 'wave', t: [265, 740], at: 'prop', n: 5, gap: 70, life: 210, r: 0.95 }, { k: 'rim', t: [280, 700], cols: 'yY' }]);

// Thrown down at the feet, and ice grows out of the floor all round.
add('use_frost', 'Frost vial', 640, put(75, [K(165, { sling: 1, lean: -0.12, tw: -0.4, y: 0.03, H: [-0.06, 1.82, 0.42], pu: [-0.3, 1, 0], ps: 1, hp: -0.1 }, 'o'), K(215, { sling: 1, dip: 0.2, lean: 0.46, tw: 0.45, H: [0.62, 0.72, 0.12], pu: [0.8, -0.5, 0], ps: 1, cape: 0.5, fH: [0.2, 0, 0.14], fS: [-0.2, 0, -0.13] }, 'i'), K(228, { sling: 1, dip: 0.21, lean: 0.48, tw: 0.45, H: [0.6, 0.62, 0.12], ps: 0, cape: 0.6, fH: [0.2, 0, 0.14], fS: [-0.2, 0, -0.13] }, 'l'), K(390, { sling: 1, dip: 0.2, lean: 0.4, tw: 0.4, H: [0.52, 0.66, 0.2], fH: [0.2, 0, 0.14], fS: [-0.2, 0, -0.13] }), K(640)]),
  [{ k: 'spikes', t: [225, 640], at: [0, 0, 0], peak: 330, n: 13, r: 1.05, h: 13, cols: 'Acu' }, { k: 'puff', t: [225, 460], at: [0.8, 0.08, 0.1], n: 50, r: 0.7, up: 0.35, grav: 0.4, floor: 1, cols: 'Acu', solid: 1 }, { k: 'ring', t: [225, 480], at: [0, 0.05, 0], r: [0.3, 1.45], cols: 'Acu', w: 3 }]);
// Turns once on the spot and lets the bag run out.
const SOW = { sling: 1, dip: 0.12, lean: 0.12, tw: 0, H: [0.42, 0.98, 0.5], pu: [0.75, -0.2, 0.5], ps: 1, hp: 0.15, cloth: 0.2 };
add('use_caltrops', 'Caltrops', 620, put(75, [K(135, { ...SOW, spin: -0.4, pu: [0, 1, 0] }, 'o'), K(300, { ...SOW, spin: TAU * 0.6 }, 'i'), K(420, { ...SOW, spin: TAU }, 'o'), K(490, { ...BELT, spin: TAU, ps: 1 }), K(520, { ...BELT, spin: TAU, ps: 0 }, 'l'), K(620, { spin: TAU })]),
  [{ k: 'puff', t: [150, 430], at: [0, 0.85, 0], n: 46, r: 1.2, flat: 1, grav: 0.85, floor: 1, spread: 0.45, cols: 'WgW', solid: 1, size: 1 }]);

const STEP = { x: 0.1, dip: 0.1, lean: 0.24, tw: 0.5, fH: [0.24, 0, 0.13], fS: [-0.24, 0, -0.13], toe: [-0.4, 0], cape: 0.45 };
add('use_bomb', 'Fire bomb', 520, put(75, [K(165, { sling: 1, x: -0.06, dip: 0.08, lean: -0.14, tw: -0.6, H: [-0.26, 1.56, 0.46], pu: [-0.4, 1, 0], ps: 1 }, 'o'), K(205, { sling: 1, ...STEP, H: [0.52, 1.66, 0.14], pu: [0.3, 1, 0], ps: 1 }, 'i'), K(212, { sling: 1, ...STEP, H: [0.58, 1.56, 0.12], ps: 0 }, 'l'), K(290, { sling: 1, ...STEP, lean: 0.3, H: [0.58, 1.0, 0.06] }, 'o'), K(520)]),
  [{ k: 'puff', t: [75, 210], at: 'prop', stick: 1, n: 26, r: 0.22, up: 0.12, spread: 0.6, cols: 'wyo' }]);
add('use_knives', 'Throwing knives', 440, put(60, [K(110, { sling: 1, x: -0.05, dip: 0.08, tw: -0.65, H: [-0.02, 1.3, 0.26], pu: [-0.6, 0.8, -0.3], pf: [0, 0, 1], ps: 1 }, 'o'), K(138, { sling: 1, ...STEP, lean: 0.18, H: [0.6, 1.24, 0.3], pu: [1, 0.05, 0], pf: [0, 1, 0], ps: 1 }, 'l'), K(144, { sling: 1, ...STEP, lean: 0.18, H: [0.64, 1.22, 0.32], ps: 0 }, 'l'), K(240, { sling: 1, ...STEP, lean: 0.2, H: [0.5, 1.16, 0.5] }, 'o'), K(440)]),
  [{ k: 'lines', t: [125, 220], at: [0.7, 1.05, 0.2], cols: 'wW', rows: [[0.08, 0, 9], [-0.08, 0.04, 7]] }]);
// Swung over the head, then let go.
const WHIRL = { sling: 1, lean: -0.05, H: [0.02, 1.9, 0.3], ps: 1, hp: -0.1 };
add('use_net', 'Weighted net', 560, put(70, [K(120, { ...WHIRL, tw: -0.4, pu: [1, 0.5, 0.4] }, 'o'), K(155, { ...WHIRL, tw: -0.2, pu: [0.2, 0.5, -1] }, 'l'), K(190, { ...WHIRL, tw: -0.4, pu: [-1, 0.5, 0.2] }, 'l'), K(226, { sling: 1, ...STEP, H: [0.54, 1.62, 0.14], pu: [-0.6, 0.2, 0], ps: 1 }, 'i'), K(233, { sling: 1, ...STEP, H: [0.58, 1.5, 0.12], ps: 0 }, 'l'), K(320, { sling: 1, ...STEP, lean: 0.3, H: [0.56, 1.0, 0.06] }, 'o'), K(560)]));

// Both hands flat against what stands in the way. SHOVE holds while it will not budge.
const PUSH = { stow: 1, sling: 1, tw: 0, lean: 0.36, S: [0.68, 1.16, -0.17], H: [0.68, 1.16, 0.17], hp: -0.18, cape: 0.2 };
add('pushin', 'Leans in', 70, [K(0, { stow: 0.5, sling: 0.5 }), K(70, { ...PUSH, dip: 0.1, fS: [-0.24, 0, -0.12], fH: [0.16, 0, 0.12], toe: [-0.35, 0] }, 'o')]);
add('pushout', 'Lets go', 170, [K(0, { ...PUSH, dip: 0.09, fS: [-0.24, 0, -0.12], fH: [0.16, 0, 0.12], toe: [-0.35, 0] }), K(70, { stow: 0.8, sling: 0.8, tw: 0, lean: 0.1, S: [0.3, 1.08, -0.3], H: [0.3, 1.08, 0.3], dip: 0.05 }), K(170)]);
const SET = { fS: [-0.36, 0, -0.13], fH: [0.2, 0, 0.13], toe: [-0.5, 0] };
add('shove', 'Shoves', 420, [K(0, { stow: 0.5, sling: 0.5 }), K(40, { ...PUSH, dip: 0.08, lean: 0.1, S: [0.24, 1.14, -0.2], H: [0.24, 1.14, 0.2] }, 'o'), K(80, { ...PUSH, ...SET, x: 0.06, dip: 0.15, lean: 0.5 }, 'i'), K(170, { ...PUSH, ...SET, x: 0.04, dip: 0.17, lean: 0.52, hp: 0 }), K(230, { ...PUSH, ...SET, x: 0.05, dip: 0.15, lean: 0.48, hp: -0.1 }), K(320, { stow: 0.8, sling: 0.8, tw: 0, lean: 0.1, S: [0.3, 1.08, -0.3], H: [0.3, 1.08, 0.3] }), K(420)]);
// Walking with the hands on it: each hero's own steps, leaning in and longer in the stride.
const pushWalk = walk => ({ ...walk, name: 'Pushes', fx: undefined, keys: walk.keys.map(([t, p, e]) => [t, { ...p, ...PUSH, tw: 0, dip: (p.dip || 0) + 0.05, fS: [p.fS[0] * 1.05 - 0.06, p.fS[1], p.fS[2]], fH: [p.fH[0] * 1.05 - 0.06, p.fH[1], p.fH[2]] }, e]) });

module.exports = { parts, moves, pushWalk };
