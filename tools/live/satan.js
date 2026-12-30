// Satan in cubes, for the scene after the last fight (finale.js). After the drawn Satan of data/mon-anim.js: red, big
// pale horns, fire between them, torn wings, a goatee, a dark loincloth. x forward, y up, z to his left.
'use strict';
const { part, rnd, rim } = require('./king.js');
const J0 = [0, 0, 0, 0, 0, 0, 1, 1, 1];
const pal = { k: '#14101b', r: '#b32a33', R: '#8a1c2a', d: '#64142a', L: '#d2484a', w: '#efe6d4', s: '#cfc0a8', g: '#a08c7c', D: '#1a0c14', y: '#ffd23f', Y: '#fff2a0', b: '#241c30', B: '#352a48', n: '#4a1626', N: '#330f1e', m: '#6d1f3d', M: '#54152f', o: '#c0404a', c: '#f0bd45', f: '#c98a2e', q: '#fb384b', 1: '#fff0a8', 2: '#ffc23f', 3: '#ff7a2a', 4: '#c8431a' };
const skin = (x, y, z) => { const q = rnd(x >> 1, y >> 1, z >> 1, 21); return q < 0.07 ? 'R' : q > 0.95 ? 'L' : 'r'; };
const fur = (x, y, z) => ((z * 2 + x + (y >> 1)) % 5 === 0 ? 'N' : 'n');
const seg = (p, a, b) => { const d = b.map((v, i) => v - a[i]), l = d.reduce((s, v) => s + v * v, 0), q = Math.max(0, Math.min(1, p.reduce((s, v, i) => s + (v - a[i]) * d[i], 0) / l)); return [Math.hypot(...p.map((v, i) => v - a[i] - d[i] * q)), q]; };
const tube = (pts, r0, r1, col) => (x, y, z) => { let best = 99, t = 0; const n = pts.length - 1; for (let i = 0; i < n; i++) { const [e, q] = seg([x, y, z], pts[i], pts[i + 1]); if (e < best) { best = e; t = (i + q) / n; } } return best <= r0 + (r1 - r0) * t ? col(t, x, y, z) : 0; };
const both = (id, bone, w, h, d, f, p, own) => ['R', 'L'].map(s => part(id + s, own ? s + bone : bone, w, h, d, (x, y, z) => f(x, y, s === 'L' ? z : d - 1 - z, s), [p[0], p[1], s === 'L' ? p[2] : -p[2]]));
// Rounded limb: a tube of radius R(y) with muscles.
const limb = (w, h, R, col, bulge = 0) => (x, y, z) => { const a = x - (w - 1) / 2, b = z - (w - 1) / 2, r = R(y / (h - 1)) + (a > 0 ? bulge * Math.sin((y / (h - 1)) * 3.14) : 0); return Math.abs(a) ** 2.5 + Math.abs(b) ** 2.5 <= r ** 2.5 ? col(x, y, z, a, b) : 0; };

const chest = part('chest', 'torso', 19, 25, 35, (x, y, z) => {
  const b = Math.abs(z - 17), t = y / 24, hw = 10 + 7.2 * Math.min(1, t * 1.25) - (y > 20 ? (y - 20) * 1.7 : 0), front = x - 8, pec = y > 13 && y < 21 && b > 0.6 ? 1.6 : 0, hd = (front > 0 ? 6.6 + t * 1.6 + pec : 6.4 + t * 2);
  if ((b / hw) ** 2.8 + (Math.abs(front) / hd) ** 2.8 > 1) return 0;
  if (front > 3) {
    if (y < 13 && (b < 0.6 || ((y === 3 || y === 7 || y === 11) && b < 6))) return 'R';
    if (y === 12 && b < 13) return 'R';
    if (y === 15 && b > 7 && b < 9 && front > 6) return 'd';
    if (y > 16 && y < 20 && b > 3 && b < 9 && rnd(x, y, z, 3) < 0.3) return 'L';
    if (y > 13 && b < 0.6) return 'R';
  }
  if (front < -3 && b < 1) return 'R';
  return skin(x, y, z);
}, [0, 0, 0]);
const neck = part('neck', 'torso', 13, 8, 13, limb(13, 8, t => 6 - t * 0.6, skin), [0.5, 21, 0]);
const head = part('head', 'head', 16, 17, 16, (x, y, z) => {
  const o = Math.min(z, 15 - z);
  if (rim(x, y, z, 16, 17, 16, 3)) return 0;
  if (y < 4 && x < 4) return 0;
  if (y < 5 && o < 1) return 0;
  // Eyes: burning slits under a heavy brow.
  if (x > 12 && o > 1 && o < 7) {
    const slit = 8 + (o < 4 ? 1 : 0);
    if (y === slit || y === slit - 1) return x > 14 ? 0 : x === 14 ? (o > 2 && o < 6 ? (o === 4 && y === slit ? 'Y' : 'y') : 'D') : 'D';
    if (y === slit + 1) return x === 15 ? 'd' : 'R';
    if (y === slit - 2) return x === 15 && o > 2 ? 0 : 'R';
  }
  if (x > 13 && y > 10 && o > 5) return y % 2 ? 'R' : 'r';
  // Cheeks fall in, upper teeth, long ones at the sides.
  if (y < 2) return x > 6 ? (x === 14 && o > 2 && y < 2 ? (o === 4 || (y === 1 && z % 2) ? 'w' : 'D') : x > 13 ? 'D' : 0) : 'R';
  if (y < 5 && o < 3 && x > 6) return o < 2 ? 0 : 'R';
  return skin(x, y, z);
}, [1, -7, 0]);
const nose = part('nose', 'head', 4, 6, 4, (x, y, z) => (x > 3 - (y >> 1) || (y === 5 && x > 1) ? 0 : y === 0 && (z === 0 || z === 3) ? 'd' : y === 0 ? 'R' : 'r'), [9.5, -4, 0]);
const jaw = part('jaw', 'jaw2', 12, 5, 13, (x, y, z) => {
  const o = Math.min(z, 12 - z);
  if (y < 4 && rim(x, y, z, 12, 9, 13, 2)) return 0;
  if (y === 4) return x === 10 && o > 2 && (o === 3 || z % 2) ? 'w' : 0;
  if (y === 3 && x > 2 && x < 10 && o > 1) return 'D';
  return y < 2 ? 'R' : 'r';
}, [4, -5, 0]);
const beard = part('beard', 'jaw2', 6, 12, 8, (x, y, z) => { const t = y / 11, o = Math.abs(z - 3.5); return o > 0.6 + t * 3.4 || x < 2 - t * 2 || x > 3 + t * 2.4 ? 0 : (z + (y >> 2)) % 3 ? 'b' : 'B'; }, [8, -14, 0]);
const ears = both('ear', 'head', 5, 7, 10, (x, y, z) => { const t = z / 9, m = 3 + t * 1.6; return Math.abs(y - m) > 2.8 * (1 - t) + 0.3 || Math.abs(x - 2 + t * 2) > 1.2 ? 0 : x > 2 - t * 2 && Math.abs(y - m) < 1.2 * (1 - t) ? 'd' : 'r'; }, [-0.5, -2, 11]);
const horns = both('horn', 'head', 12, 30, 20, tube([[5, 4, 2], [5, 4, 9], [6, 9, 15], [6, 17, 16], [7, 24, 12], [8, 28, 8]], 3.6, 0.7, (t, x, y, z) => (t < 0.08 ? 'g' : Math.floor(t * 26) % 4 === 0 ? 's' : t > 0.9 ? 's' : 'w')), [-0.5, 1, 12]);
const blaze = [[0, 0, 13, 9, 1], [-1, -4.5, 9, 7, 2], [-1, 4.5, 10, 7, 3], [2, -2, 8, 6, 4], [2, 2.5, 7, 6, 5]].map(([x0, z0, h, w, i]) => part('f' + i, 'blaze', w, h, w, (x, y, z) => { const t = y / h, r = Math.hypot(x - (w - 1) / 2, z - (w - 1) / 2) / (w / 2), m = (t < 0.25 ? 0.85 + t * 0.6 : 1.05 * (1 - t) ** 0.75) + (rnd(x, y >> 1, z, i) - 0.5) * 0.25; return r > m ? 0 : t + r * 0.55 < 0.4 ? '1' : t + r * 0.5 < 0.62 ? '2' : t < 0.72 ? '3' : '4'; }, [x0, 0, z0]));
const belt = part('belt', 'pelvis', 17, 9, 25, (x, y, z) => { const b = Math.abs(z - 12), a = Math.abs(x - 8); if ((b / 12.4) ** 3 + (a / 8.4) ** 3 > 1) return 0; return y < 2 ? 'b' : y > 6 ? 'f' : (z + x) % 6 === 0 ? 'f' : 'B'; }, [0, -3, 0]);
const buckle = part('buckle', 'pelvis', 3, 9, 9, (x, y, z) => { const r = Math.hypot(y - 4, z - 4); return r > 4.5 || (x === 2 && r > 2.4) ? 0 : r < 2 ? 'q' : r < 2.6 ? 'f' : 'c'; }, [11.5, -3, 0]);
const cloth = (id, bone, w, h, x0) => part(id, bone, 2, h, w, (x, y, z) => { const o = Math.abs(z - (w - 1) / 2), low = o * 0.8 + 4 * rnd(z >> 1, 1, 0, 8); return y < low || (x && z % 5 === 2) || o > w / 2 - (h - y) * 0.06 ? 0 : z % 5 === 2 ? 'k' : (z + (y >> 2)) % 7 === 0 ? 'B' : 'b'; }, [x0, -h + 1, 0]);
// A wing as a flat picture: arm, fingers, and skin hanging between them in arcs.
const WH = 58, WD = 56, W0 = [34, 0], WR = [50, 20], TIPS = [[43, 55], [16, 47], [4, 31], [6, 13]], cut = (a, b) => [(a[0] + b[0]) / 2 * 0.7 + WR[0] * 0.3, (a[1] + b[1]) / 2 * 0.86 + WR[1] * 0.14];
const outline = [W0, WR, TIPS[0]]; for (let i = 0; i < 4; i++) { const a = TIPS[i], b = TIPS[i + 1] || [22, 1], c = cut(a, b); for (let t = 1; t <= 6; t++) { const q = t / 6; outline.push([0, 1].map(k => (1 - q) ** 2 * a[k] + 2 * q * (1 - q) * c[k] + q * q * b[k])); } }
const inside = (y, z) => { let c = false; for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) { const [yi, zi] = outline[i], [yj, zj] = outline[j]; if (zi > z !== zj > z && y < ((yj - yi) * (z - zi)) / (zj - zi) + yi) c = !c; } return c; };
const wing = both('wing', '', 5, WH, WD, (x, y, z) => {
  const p = [y, z, (x - 2) * 0.9], P = a => [...a, 0];
  for (const [a, b, r] of [[W0, WR, 2.6], [WR, TIPS[0], 1.9]]) { const [e, q] = seg(p, P(a), P(b)); if (e < r - (b === TIPS[0] ? q * 1.1 : 0)) return x > 2 ? 'o' : 'r'; }
  const claw = seg(p, P([WR[0], WR[1]]), P([57, 23])); if (claw[0] < 1.7 - claw[1] * 1.3) return 'w';
  for (const t of TIPS.slice(1)) { const [e, q] = seg(p, P(WR), P(t)); if (e < 1.5 - q * 0.6) return x > 2 ? 'o' : 'r'; }
  if (x !== 2 || !inside(y, z)) return 0;
  const near = Math.min(...TIPS.map(t => seg([y, z, 0], P(WR), P(t))[0]));
  if (near > 3 && rnd(y >> 1, z >> 1, 0, 31) < 0.025 && y < 30) return 0; // small holes
  return near < 2.6 ? 'M' : (z * 2 + y) % 9 === 0 ? 'M' : 'm';
}, [0, -34, WD / 2 - 0.5]).map((p, i) => ({ ...p, bone: i ? 'wingL' : 'wingR' }));
const tail = part('tail', 'tail', 44, 34, 11, (x, y, z) => {
  const a = tube([[43, 27, 5], [34, 16, 5], [24, 6, 5], [13, 4, 5], [6, 11, 5], [5, 21, 5]], 3, 1.5, (t, X, Y) => (Math.floor(t * 30) % 5 === 0 ? 'R' : 'r'))(x, y, z); if (a) return a;
  const t = (y - 20) / 11; return t < 0 || t > 1 || Math.abs(z - 5) > (1 - t) * 5.2 || Math.abs(x - 5) > 1.5 ? 0 : 'R';
}, [-21, -26, 0]);
const limbs = [
  ...both('pad', 'pad', 15, 14, 14, (x, y, z) => (Math.hypot((x - 7) / 7.4, (y - 6.5) / 7, (z - 6) / 7) <= 1 ? (y > 9 && rnd(x, y, z, 5) < 0.25 ? 'L' : skin(x, y, z)) : 0), [0, -7.5, 0], 1),
  ...both('ua', 'ua', 12, 15, 12, limb(12, 15, t => 5.4 - t * 0.9, (x, y, z, a) => (a > 3 && y === 12 ? 'R' : skin(x, y, z)), 0.8), [0, -0.5, 0], 1),
  ...both('fa', 'fa', 11, 15, 11, limb(11, 15, t => 4.4 + Math.sin(t * 3 + 0.4) * 1 - t * 1.1, (x, y, z) => (y > 11 ? 'f' : y === 11 || y === 14 ? 'c' : skin(x, y, z))), [0, -0.5, 0], 1),
  ...both('hand', 'hand', 10, 13, 10, (x, y, z) => {
    if (y < 6) return rim(x, y, z, 9, 9, 10, 2) ? 0 : skin(x, y, z);
    const f = (z / 2.5) | 0, gap = z % 2.5 < 0.5; if (gap || f > 3) return 0; const top = [10, 11, 11, 10][f], bend = (y - 6) * 0.35; if (x < 3 + bend || x > 5.6 + bend) return 0; return y > top + 1 ? 0 : y > top - 2 ? 'w' : 'r';
  }, [0, -2, 0], 1),
  ...both('tl', 'tl', 15, 16, 15, limb(15, 16, t => 7 - t * 1.4, fur, 0.6), [0, -1, 0], 1),
  ...both('sl', 'sl', 12, 16, 12, limb(12, 16, t => 5.4 - t * 1.6, (x, y, z) => (y > 12 && rnd(x, 0, z, 6) < 0.5 ? 'N' : fur(x, y, z))), [0, -1, 0], 1),
  ...both('foot', 'foot', 14, 6, 11, (x, y, z) => { const w = 5.4 - y * 0.3; return Math.abs(z - 5) > w || x < y * 0.4 || x > 12.5 - y * 0.8 || (z === 5 && x > 8) ? 0 : y === 5 ? 'N' : y > 3 ? 'B' : 'b'; }, [1.5, -4.6, 0], 1)
];
const model = {
  kind: 'hero', pal,
  dim: { uA: 0.29, fA: 0.29, th: 0.3, sh: 0.29, hip: 0.665, waist: 0.12, shY: 0.42, shZ: 0.4, neck: 0.72, k: 2.3, hz: 0.14 },
  joints: { jaw2: { up: 'head', p: [1, -6, 0] }, blaze: { up: 'head', p: [-1, 9, 0] }, wingR: { up: 'torso', p: [-8, 19, -5] }, wingL: { up: 'torso', p: [-8, 19, 5] }, tail: { up: 'pelvis', p: [-6, 0, 0] } },
  rest: { cape: 0, spin: 0, two: 0, grip: 0.3, open: 0, bite: 0, drop: 0, bones: 0, stow: 0, sling: 0, ps: 0, pu: [0, 1, 0], pf: [1, 0, 0], x: 0, y: 0, hx: 0, dip: 0.02, lean: 0.03, roll: 0, tw: 0, hy: 0, hp: 0.05, wind: 0, cloth: 0, S: [0.16, 0.72, -0.62], sd: [0, 1, 0], H: [0.16, 0.72, 0.62], hn: [0.4, 0.05, 1], hu: [0, 1, 0], fS: [0.05, 0, -0.17], fH: [-0.04, 0, 0.17], toe: [0, 0], noShield: 1, jaw2: J0, blaze: J0, wingR: J0, wingL: J0, tail: J0 },
  parts: [chest, neck, head, nose, jaw, beard, ...ears, ...horns, ...blaze, belt, buckle, cloth('clothF', 'clothF', 17, 22, 2), cloth('clothB', 'clothB', 21, 24, -2), ...wing, tail, ...limbs],
  moves: {}
};
module.exports = { model };
