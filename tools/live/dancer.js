// How the Dancer comes to the front of the start screen: two swaying steps, a turn on her toes, two crossing steps, a
// turning leap, and a pose. One round takes the whole way (CAMP_WAY in ui/start.js has the same length).
'use strict';
const TAU = Math.PI * 2, K = (t, p = {}, e = 'io') => [t, p, e];
// Her arms: one ring high over her head and the other out to the side, both high, both wide.
const UP_R = { S: [0.08, 1.86, -0.16], sd: [0.1, 1, 0], H: [0.06, 1.2, 0.64], hu: [0.1, 0.4, 1] },
  UP_L = { S: [0.06, 1.2, -0.64], sd: [0.1, 0.4, -1], H: [0.08, 1.86, 0.16], hu: [0.1, 1, 0] },
  HIGH = { S: [0.06, 1.88, -0.2], sd: [0, 1, -0.1], H: [0.06, 1.88, 0.2], hu: [0, 1, 0.1] },
  WIDE = { S: [0.1, 1.24, -0.7], sd: [0.25, 0.1, -1], H: [0.1, 1.24, 0.7], hu: [0.25, 0.1, 1], hn: [0, -1, 0] };
// A step onto one foot, the other one lifted behind, the hip swinging out.
const stepR = { fS: [0.24, 0, -0.06], fH: [-0.2, 0.2, 0.1], toe: [0, -0.9], roll: 0.1, tw: -0.3 },
  stepL = { fS: [-0.2, 0.2, -0.1], fH: [0.24, 0, 0.06], toe: [-0.9, 0], roll: -0.1, tw: 0.35 },
  toes = { y: 0.05, dip: -0.02, lean: -0.03, tw: 0, fS: [0.03, 0, -0.04], fH: [0.06, 0.32, 0.1], toe: [-0.8, -0.9] };
const A = -TAU, B = -2 * TAU;
const enter = {
  len: 2640,
  keys: [
    K(0),
    K(150, { dip: 0.1, lean: 0.08, ...stepR, ...UP_L, cape: 0.3, wind: 0.3 }, 'o'),
    K(300, { y: 0.03, dip: 0, lean: 0, ...stepR, fS: [0.02, 0, -0.06], fH: [0.16, 0.24, 0.1], ...UP_L, cape: 0.5, wind: 0.5 }),
    K(450, { dip: 0.1, lean: 0.08, ...stepL, ...UP_R, cape: 0.3, wind: -0.3 }),
    K(600, { y: 0.03, dip: 0, lean: 0, ...stepL, fH: [0.02, 0, 0.06], fS: [0.16, 0.24, -0.1], ...UP_R, cape: 0.5, wind: 0.4 }),
    // Winds up, and turns once on her toes with the rings out.
    K(740, { dip: 0.14, lean: 0.06, tw: 0.5, spin: 0.5, fS: [0.12, 0, -0.1], fH: [-0.12, 0, 0.1], S: [0.3, 1.1, -0.2], sd: [0.6, 0.6, -0.4], H: [-0.2, 1.2, 0.6], hu: [-0.4, 0.6, 0.7], cape: 0.1 }, 'o'),
    K(900, { ...toes, spin: A * 0.42, ...WIDE, cape: 1.1, wind: 1, cloth: 0.3 }, 'i'),
    K(1080, { ...toes, spin: A * 0.86, ...HIGH, cape: 1.2, wind: 1, cloth: 0.3 }, 'l'),
    K(1200, { dip: 0.08, lean: 0.06, ...stepR, spin: A, ...UP_R, cape: 0.7, wind: 0.5 }, 'o'),
    // Two crossing steps, the rings sweeping from side to side.
    K(1360, { y: 0.03, dip: 0.02, lean: 0.02, spin: A, ...stepR, fS: [0, 0, -0.04], fH: [0.2, 0.18, -0.02], S: [0.34, 1.3, -0.5], sd: [0.8, 0.5, -0.5], H: [0.36, 1.4, 0.3], hu: [0.8, 0.6, 0.2], cape: 0.4, wind: 0.2 }),
    K(1520, { dip: 0.12, lean: 0.1, spin: A, ...stepL, S: [-0.24, 1.24, -0.56], sd: [-0.6, 0.6, -0.5], H: [-0.1, 1.5, 0.5], hu: [-0.4, 0.9, 0.3], cape: 0.4, wind: -0.3 }),
    K(1680, { dip: 0.22, lean: 0.18, tw: 0.4, spin: A + 0.4, fS: [0.2, 0, -0.1], fH: [-0.14, 0, 0.1], S: [0.0, 0.98, -0.44], sd: [-0.2, 0.6, -0.7], H: [0.16, 0.98, 0.44], hu: [0.2, 0.6, 0.7], cape: 0.1 }, 'o'),
    // The leap, turning once in the air.
    K(1830, { y: 0.34, dip: 0, lean: -0.04, tw: 0, spin: A - TAU * 0.4, ...HIGH, fS: [0.24, 0.22, -0.08], fH: [-0.32, 0.36, 0.1], toe: [-0.7, -1.1], cape: 1, wind: 1, cloth: 0.3 }, 'o'),
    K(1970, { y: 0.32, dip: 0, lean: 0, tw: 0, spin: A - TAU * 0.78, ...WIDE, fS: [0.2, 0.2, -0.08], fH: [-0.3, 0.34, 0.1], toe: [-0.7, -1.1], cape: 1.2, wind: 1, cloth: 0.3 }, 'l'),
    K(2090, { dip: 0.24, lean: 0.12, tw: 0, spin: B, ...WIDE, fS: [0.22, 0, -0.1], fH: [-0.24, 0, 0.12], toe: [0, -0.6], cape: 0.9, wind: 0.5 }, 'i'),
    // The pose: one ring up, a hand on the hip side, held for a moment.
    K(2260, { y: 0.02, dip: 0, lean: -0.1, roll: -0.06, tw: 0.2, spin: B, ...UP_R, fS: [0.2, 0, -0.08], fH: [-0.1, 0, 0.1], toe: [0.1, -0.6], hp: -0.15, cape: 0.2 }, 'o'),
    K(2420, { y: 0.02, dip: 0.01, lean: -0.1, roll: -0.06, tw: 0.2, spin: B, ...UP_R, fS: [0.2, 0, -0.08], fH: [-0.1, 0, 0.1], toe: [0.1, -0.6], hp: -0.15 }),
    K(2640, { spin: B })
  ],
  fx: [
    { k: 'arc', t: [760, 1150], of: 'R', end: 300, long: 120, wide: 0.5, cols: 'wfF' },
    { k: 'arc', t: [760, 1150], of: 'L', end: 300, long: 120, wide: 0.5, cols: 'wfF' },
    { k: 'arc', t: [1720, 2110], of: 'R', end: 300, long: 120, wide: 0.5, cols: 'wyf' },
    { k: 'arc', t: [1720, 2110], of: 'L', end: 300, long: 120, wide: 0.5, cols: 'wyf' },
    { k: 'puff', t: [2085, 2330], at: [0, 0.03, 0], n: 18, r: 0.6, flat: 1, up: 0.16, floor: 1, cols: 'fFr' },
    { k: 'star', t: [2230, 2400], at: 'tipR', n: 6, cols: 'wy' }
  ]
};
module.exports = { enter };
