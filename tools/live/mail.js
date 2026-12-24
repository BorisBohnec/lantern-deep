// The bones the Necromancer wears while his bone armour holds. Colours: w, W bone, k dark, L green light. f(x, y, z) says what is in a cell, z counted from his right side.
'use strict';
const L = [];
function part(id, bone, s, p, f, r = [0, 0, 0]) {
  let v = '';
  for (let x = 0; x < s[0]; x++) for (let y = 0; y < s[1]; y++) for (let z = 0; z < s[2]; z++) v += f(x, y, z) || '.';
  L.push({ id, bone, p, r, s, at: [-(s[0] - 1) / 2, 0, -(s[2] - 1) / 2], v, mail: 1 });
}
const tone = (x, y, z) => ((x * 3 + y * 5 + z * 7) % 6 === 0 ? 'W' : 'w');

// Ribs round the chest, two blocks proud of the coat, with a breastbone in front and a spine with thorns behind.
part('mailribs', 'torso', [11, 10, 13], [-0.4, 0.6, 0], (x, y, z) => {
  const o = Math.min(z, 12 - z), front = x >= 9, back = x <= 1;
  if (o >= 5 && x === 10) return y > 1 ? 'w' : 0;
  if (o === 6 && back) return y % 3 === 2 && x === 0 ? 'W' : x === 1 ? 'w' : 0;
  if (y % 3 === 0) return 0;
  // The lowest ribs end short of the middle.
  if (front) return x === 9 && o >= 1 && !(y < 3 && o > 2) ? (y % 3 === 1 ? 'W' : 'w') : 0;
  if (back) return x === 1 && o >= 1 ? (y % 3 === 1 ? 'W' : 'w') : 0;
  return o === 0 ? (y % 3 === 1 ? 'W' : 'w') : 0;
});
// A skull on each shoulder, looking outward, with a horn.
for (const [s, d] of [['R', -1], ['L', 1]])
  part('mailpad' + s, 'torso', [8, 11, 7], [-0.2, 6.6, d * 8.2], (x, y, k) => {
    const z = d > 0 ? k : 6 - k; // 6 = outermost
    const e = Math.min(x, 7 - x);
    // Two thorns of bone on top.
    if (y > 6) return (x === 2 || x === 5) && z === (y > 8 ? 4 : 3) && y < (x === 5 ? 11 : 10) ? (y > 8 ? 'w' : 'W') : 0;
    const edges = (e === 0) + (y === 6 || y === 0) + (z === 0 || z === 6);
    if (edges > 1) return 0;
    if (y < 2 && (e === 0 || z < 3)) return 0;
    if (z >= 5 && (y === 3 || y === 4) && (x === 1 || x === 2 || x === 5 || x === 6)) return z === 6 ? 'k' : 'L';
    if (z >= 5 && y === 0) return x % 2 ? 'w' : 'k';
    return tone(x, y, z);
  });
// Two horns on a band of bone.
part('mailcrown', 'head', [12, 2, 12], [0, 1.4, 0], (x, y, z) => ((x === 0 || x === 11) !== (z === 0 || z === 11) ? (y ? 'w' : 'W') : 0));
for (const [s, d] of [['R', -1], ['L', 1]])
  part('mailhorn' + s, 'head', [4, 12, 8], [0, 0.6, d * 8.6], (x, y, k) => {
    // Out from the temple, then up and in to a point.
    const z = d > 0 ? k : 7 - k, c = y < 3 ? y : y < 6 ? 4 : y < 9 ? 4.5 : 3.5, r = y < 4 ? 1.6 : y < 8 ? 1.1 : 0.6;
    return Math.abs(z - c) <= r && Math.abs(x - 1.5) <= r ? (y > 7 ? 'w' : y % 3 === 0 ? 'W' : 'w') : 0;
  });
// Long bones along the forearms.
for (const s of ['R', 'L'])
  part('mailarm' + s, s + 'fa', [7, 6, 7], [0, -0.6, 0], (x, y, z) => {
    const ex = x === 0 || x === 6, ez = z === 0 || z === 6;
    if (ex && ez) return 0;
    if (!ex && !ez) return 0;
    const i = ex ? z : x;
    return y === 0 || y === 5 ? (i % 2 ? 'w' : 'W') : i % 2 ? 0 : 'w';
  });
// A belt of bone with a skull, and bones hanging over the robe.
part('mailbelt', 'pelvis', [11, 3, 13], [-0.2, 0.6, 0], (x, y, z) => {
  const ex = x === 0 || x === 10, ez = z === 0 || z === 12;
  return ex !== ez && y === 1 ? ((x + z) % 3 ? 'w' : 'W') : 0;
});
part('mailskull', 'pelvis', [2, 5, 5], [6.2, -1.4, 0], (x, y, z) => {
  const e = Math.min(z, 4 - z);
  if (y === 0) return e === 0 ? 0 : z % 2 ? 'w' : 'k';
  if ((y === 4 || y === 1) && e === 0) return 0;
  return (y === 2 || y === 3) && e === 1 ? 'k' : 'w';
});
for (const [b, x] of [['skirtF', 6.8], ['skirtB', -6.8]])
  part('mail' + b, b, [1, 9, 13], [x, -8.6, 0], (i, y, z) => {
    const len = [0, 5, 0, 0, 8, 0, 0][Math.min(z, 12 - z)], t = 8 - y;
    return t < len ? (t === len - 1 || t === 0 ? 'W' : 'w') : 0;
  });
// Old ivory, apart from the white of his hair.
for (const p of L) p.v = p.v.replace(/w/g, 'i').replace(/W/g, 'I');
module.exports = { parts: L, pal: { i: '#efdfb2', I: '#b89760' } };
