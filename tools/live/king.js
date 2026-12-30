// The Undead King as he really is: six looks between skeleton and man (looks[1] to looks[6], one for each open cage),
// and what he needs to sit on his throne (seat). x forward, y up, z to his left, like the models of the art studio.
'use strict';
const rnd = (x, y = 0, z = 0, s = 1) => { let h = Math.imul(x * 73 + y * 179 + z * 283 + s * 977 + 11, 374761393); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const rim = (x, y, z, w, h, d, n = 1) => { const e = (a, m) => Math.min(a, m - 1 - a), [p, q] = [e(x, w), e(y, h), e(z, d)].sort((a, b) => a - b); return p + q < n; };
function part(id, bone, w, h, d, f, p = [0, 0, 0], r = [0, 0, 0]) {
  let v = '';
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) for (let z = 0; z < d; z++) v += f(x, y, z) || '.';
  return { id, bone, p, r, s: [w, h, d], at: [-(w - 1) / 2, 0, -(d - 1) / 2], v };
}
// a b d: meat, dark meat, light muscle. t T: tendon. h H i: skin, its shade, its light. j: scar. n N M: hair. l: lips. o: iris.
const pal = { a: '#a63a38', b: '#6e2029', d: '#c65b4c', t: '#ead2b4', T: '#c9a98a', h: '#d39a76', H: '#ab7257', i: '#e6b48e', j: '#8e3b3c', n: '#5b3d2c', N: '#3f2a21', M: '#7f5a40', l: '#a8604f', o: '#4f86a8', L: '#8f8a92' };
// Patches of meat: big blots, so they read from afar.
const blot = (x, y, z, s, share) => rnd(x >> 2, y >> 1, z >> 2, s) * 0.7 + rnd(x >> 1, y, z >> 1, s + 5) * 0.3 < share;
const muscle = (x, y, z) => { const q = (y * 2 + z + (x >> 1)) % 5; return q === 0 ? 'b' : q < 3 ? 'a' : 'd'; };
const bone = (x, y, z) => (rnd(x >> 1, y >> 1, z >> 1, 2) < 0.2 ? 's' : 'w');
const skin = (x, y, z, dark) => (dark ? 'H' : rnd(x >> 1, y >> 1, z >> 1, 6) < 0.13 ? 'H' : rnd(x, y, z, 8) < 0.1 ? 'i' : 'h');
// What covers him at look n, at a place of the body (s: another seed for each).
const cover = (n, x, y, z, s, dark) =>
  n === 1 ? (blot(x, y, z, s, 0.42) ? (rnd(x, y, z, s) < 0.35 ? 'b' : 'a') : bone(x, y, z))
  : n === 2 ? (blot(x, y, z, s, 0.12) ? bone(x, y, z) : muscle(x, y, z))
  : n === 3 ? ((z + (y >> 2)) % 4 === 0 || y % 7 === 6 ? (rnd(x, y, z, 4) < 0.3 ? 'T' : 't') : muscle(x, y, z))
  : n === 4 && blot(x, y, z, s + 3, 0.36) ? muscle(x, y, z) : skin(x, y, z, dark);

function head(n) {
  const man = n > 4;
  return part('skull', 'head', 14, 11, 14, (x, y, z) => {
    const o = Math.min(z, 13 - z);
    if (rim(x, y + 3, z, 14, 17, 14, 3) || (!man && y < 2 && x < 4)) return 0;
    // Eyes: an empty socket at first, then an eye in it, at last with a lid and a shadow over it.
    if (x > 10 && y > 2 && y < 7 && o > 1 && o < 6) {
      if (n === 1 && z > 6) return x > 11 && y > 3 && y < 6 && o > 2 && o < 5 ? (y === 5 && o === 4 ? 'S' : 'p') : 'D';
      if (y === 6) return x > 12 ? cover(n, x, y, z, 1, 1) : 'D';
      if (y === 3) return x > 12 && n < 3 ? 0 : cover(n, x, y, z, 1, 1);
      if (x > 12) return 0;
      return o > 1 && o < 6 ? (o === 3 || o === 4 ? (o === 4 && y === 5 && n > 2 ? 'k' : 'o') : n === 5 || n === 6 ? 'e' : 'E') : 'D';
    }
    if (n < 4 && x > 11 && y < 3 && o === 6) return 'D';
    // Teeth, until there are lips.
    if (y === 0 && x > 6 && n < 4) return (x === 13 ? z : x) % 2 ? 's' : 'w';
    if (y === 0 && x === 13 && n === 4) return o > 3 ? ((z % 2) ? 's' : 'w') : muscle(x, y, z);
    if (y === 0 && x === 13 && man && o > 3) return 'l';
    // The statue's scar: from the brow over his left eye down the cheek.
    if (man && x > 11 && z === 9 + (y < 3 ? 1 : 0) && (y > 5 || y < 3)) return 'j';
    // Brows.
    if (n === 6 && x === 13 && y === 7 && o > 1 && o < 6) return 'N';
    if (n === 5 && x === 13 && y === 7 && o > 1 && o < 6) return 'H';
    return cover(n, x, y, z, 1, man && ((y < 3 && o < 2) || y === 2));
  }, [0.4, -4, 0]);
}
const jaw = n => part('jaw', 'jaw2', 10, 4, 11, (x, y, z) => {
  const o = Math.min(z, 10 - z);
  if (y < 3 && rim(x, 9, z, 10, 99, 11, 1)) return 0;
  if (y === 3 && n === 4) return x < 3 ? 0 : x === 9 && o > 2 ? (z % 2 ? 'w' : 's') : cover(4, x, y, z, 2);
  if (y === 3 && n > 4) return x < 3 ? 0 : n === 6 ? (x === 9 && o > 2 ? 'l' : 'n') : x === 9 && o > 2 ? 'l' : cover(n, x, y, z, 2);
  if (y === 3) return (x === 9 || o === 0) && (x === 9 ? z : x) % 2 && n < 4 ? 'w' : 0;
  if (y === 2 && x > 1 && x < 8 && o > 1) return 'D';
  if (y === 0 && !(x > 1 && o)) return 0;
  if (n === 6) return x > 1 && (y < 2 || o < 1) ? (rnd(x, y, z, 9) < 0.2 ? 'L' : rnd(x, y, z, 7) < 0.4 ? 'N' : 'n') : 'h'; // a beard
  return cover(n, x, y, z, 2, n > 3 && y === 0);
}, [2.6, -4, 0]);
const nose = n => part('nose', 'head', 3, 5, 4, (x, y, z) => (z > 0 && z < 3 && x <= 2 - (y >> 1) ? (y === 4 ? 'i' : 'h') : y === 0 && x < 1 ? 'H' : 0), [8, -3, 0]);
const ears = n => ['R', 'L'].map(s => part('ear' + s, 'head', 3, 5, 2, (x, y, z) => ((x === 0 || x === 2) && (y === 0 || y === 4) ? 0 : x === 1 && y > 0 && y < 4 && z === (s === 'L' ? 1 : 0) ? 'H' : cover(n, x, y, z, 3)), [-0.4, -1.5, s === 'L' ? 7.4 : -7.4]));
// Hair to the shoulders, open at the face.
const hair = () => part('hair', 'head', 17, 20, 18, (x, y, z) => {
  const o = Math.min(z, 17 - z), low = 3 * rnd(x >> 1, 0, z >> 1, 4) + (x > 9 ? 5 : 0);
  if (y < low || rim(x, y, z, 17, 40, 18, 3) || x > 14) return 0;
  if (!(o < 2 || x < 2 || (y > 17 && x < 14))) return 0;
  if (x > 12 && y < 15) return 0;
  const q = (z * 3 + x * 2 + (y >> 2)) % 7;
  return q === 0 ? 'M' : q === 3 && y % 5 ? 'M' : q < 3 ? 'N' : 'n';
}, [-0.6, -12, 0]);
const chest = n => part('chest', 'torso', 12, 15, 19, (x, y, z) => {
  if (rim(x, 9, z, 12, 99, 19, 3)) return 0;
  const h = Math.hypot((y - 6.5) / 1.25, z - 9);
  if (h < 4.4) {
    if (x > 8) return 0;
    const rib = Math.abs(y - 6.5) % 3 < 1.4 || Math.abs(z - 9) < 1;
    if (n === 1) return x === 8 ? (rib ? cover(1, x, y, z, 4) : 0) : x === 7 ? 'O' : robe(x, z, y);
    if (x === 8) return n > 3 && Math.abs(y - z + 3) < 1 ? 'j' : n > 3 && Math.abs(z - 9) < 1 ? 'H' : cover(n, x, y, z, 4);
  }
  if (x > 10 && h < 5.6) return 'y';
  return y === 0 ? 'x' : robe(x, z, y);
}, [0, -2, 0]);
const robe = (x, z, y) => ((z * 3 + (y >> 3)) % 13 === 0 || (x * 3 + (y >> 3)) % 11 === 0 ? 'V' : rnd(x >> 1, y >> 2, z >> 1, 3) < 0.12 ? 'u' : 'v');
const hands = n => ['R', 'L'].map(s => part(s + 'hand', s + 'hand', 5, 7, 6, (x, y, q) => {
  const z = s === 'R' ? q : 5 - q;
  if (rim(x, y, z, 5, 9, 6, 1) || (n < 3 && y > 3 && z % 2)) return 0;
  return n > 3 && y > 3 && z % 2 ? 'H' : n > 3 && x === 4 && y - z === 1 && s === 'R' ? 'j' : cover(n, x + 7, y, z, s === 'R' ? 11 : 12);
}, [0, -1.5, 0]));
const looks = {};
for (let n = 1; n <= 6; n++) looks[n] = [head(n), jaw(n), chest(n), ...hands(n), ...(n > 4 ? [nose(n)] : []), ...(n > 3 ? ears(n) : []), ...(n > 5 ? [hair()] : [])];

// Sitting: his robe over his knees (lap) and down to his feet (fall). Both fold away as he gets up.
const J0 = [0, 0, 0, 0, 0, 0, 1, 1, 1];
const seat = {
  joints: { lap: { up: 'pelvis', p: [2, -4, 0] }, fall: { up: 'lap', p: [19, 5, 0] } },
  rest: { lap: J0, fall: J0 },
  parts: [
    part('lap', 'lap', 24, 9, 24, (x, y, z) => {
      const o = Math.min(z, 23 - z), knees = Math.abs(z - 11.5);
      if (rim(x, y, z, 24, 9, 24, 2) || (y > 7 && knees < 3 && x > 5)) return 0;
      return y > 5 && knees < 1.6 ? 'y' : y > 5 && knees < 2.6 ? 'f' : o < 1 && y < 1 ? 'x' : robe(x, z, y);
    }, [8, 0, 0]),
    part('fall', 'fall', 7, 23, 26, (x, y, z) => {
      const g = y > 17 ? 1 : 0, knees = Math.abs(z - 12.5), fold = z % 6 === 0 || z % 6 === 5;
      if (z < g || z > 25 - g || rim(x, 9, z, 7, 99, 26, 2) || (x === 6 && fold && y < 18) || (x < 2 && y < 16)) return 0;
      return y === 0 ? 'f' : y < 3 ? 'y' : knees < 1.6 ? 'y' : knees < 2.6 ? 'f' : y === 3 ? 'x' : robe(x, z, y);
    }, [0, -22, 0])
  ]
};
module.exports = { pal, looks, seat };
Object.defineProperties(module.exports, { part: { value: part }, rnd: { value: rnd }, rim: { value: rim } }); // for satan.js, not part of the models
