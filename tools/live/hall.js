// The floor and wall of the King's hall as pictures for the throne scene, taken from the art studio's tiles:
//   node --experimental-default-type=module is not needed; run   node tools/live/hall.js <art-studio folder>
// Writes hall-data.js: { pal, floor: [8 tiles], carpet: { edges: tile }, wall: [4 tiles] }, 32 x 32 (wall 32 wide, FACE high) letters, and depths.
'use strict';
const fs = require('fs'), path = require('path'), S = path.join(process.argv[2], 'crypt-3d/src');
(async () => {
  const A = await import(path.join(S, 'areas.mjs')), T = await import(path.join(S, 'tiles.mjs')), H = A.AREAS.hall, all = f => [...Array(32)].map((_, y) => [...Array(32)].map((_, x) => f(x, y)));
  const flat = g => ({ c: g.map(r => r.map(q => q[1]).join('')).join(''), d: g.map(r => r.map(q => (q[0] === null ? 0 : q[0] < 0 ? Math.min(9, -Math.round(q[0])) : 0)).join('')).join('') });
  const out = { pal: H.pal, floor: [0, 1, 2, 3, 4, 5, 6, 7].map(v => flat(all((x, y) => H.floor(v, y, x)))), carpet: Object.fromEntries([0, 4, 8, 12, 1, 2, 5, 6, 9, 10].map(m => [m, flat(all((x, y) => T.carpetCell(m)(y, x)))])), high: T.FACE, wall: [0, 1, 2, 3].map(v => flat([...Array(T.FACE)].map((_, y) => [...Array(32)].map((_, x) => H.wall(v, T.FACE - 1 - y, x))))) };
  fs.writeFileSync(path.join(__dirname, 'hall-data.js'), '// Made by hall.js.\nexport const HALL = ' + JSON.stringify(out) + ';\n');
  console.log(fs.statSync(path.join(__dirname, 'hall-data.js')).size, 'bytes', T.FACE, Object.keys(H.pal).length);
})();
