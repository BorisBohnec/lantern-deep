// Collects the cube models of the art studio into live/models.js.   node tools/live/models.js <art-studio folder>
'use strict';
const fs = require('fs'), path = require('path');
const S = process.argv[2], json = f => JSON.parse(fs.readFileSync(path.join(S, f), 'utf8'));
const D = json('studio-3d/site/designs.json'), H = json('studio-3d/site/heroes.json'), M = {};
// What the game draws itself where the target really is: flying shots, marks, bursts. They stay out of the figure.
const far = f => (Array.isArray(f.at) && typeof f.at[0] === 'number' && Math.abs(f.at[0]) >= 0.9) || f.k === 'aim';
const until = { missile: 95, coin: 285, tox: 95, ball: 365, dmark: 95 }, whole = ['attack', 'crit', 'leap', 'tame', 'walk', 'idle', 'dodge'];
// Without these keys in the resting pose a move cannot use them (EXTRA in rig.js).
const EXTRA = { cape: 0, spin: 0, two: 0, grip: 0.3, open: 0, bite: 0, drop: 0, bones: 0, stow: 0, sling: 0, ps: 0, pu: [0, 1, 0], pf: [1, 0, 0] };
function hero(d, moves, fx = {}) {
  const o = {};
  for (const n in moves) {
    const { name, T, fx: own, ...m } = moves[n];
    let L = fx[n] || own || [];
    // The game draws the rest of the chain, as far as the foe is.
    if (n === 'hook') L = L.map(f => (f.k === 'chain' ? { ...f, r: 0.5 } : f));
    if (!whole.includes(n)) L = L.filter(f => !far(f) && !(until[n] && f.t[0] >= until[n] - 5)).map(f => (until[n] && f.k === 'orb' ? { ...f, t: [f.t[0], Math.min(f.t[1], until[n])] } : f));
    o[n] = L.length ? { ...m, fx: L } : m;
  }
  add(d, { rest: { ...EXTRA, ...D.hero.rest, ...d.rest }, dim: { ...D.hero.dim, ...d.dim }, moves: o });
}
function add(d, more) {
  const { id, kind, pal, joints, reach } = d;
  M[id] = { kind, pal, joints, reach, dim: d.dim, rest: d.rest, parts: d.parts.map(({ id, bone, p, r, s, at, v, hide, n }) => ({ id, bone, p, r, s, at, v: Array.isArray(v) ? v.join('') : v, hide, n })), ...more };
}
hero(D.designs.find(d => d.id === 'knight'), D.hero.moves, H.knightFx);
for (const d of H.designs) hero(d, d.moves);
// Monsters: only the trail of the weapon. Of the objects, those the start screen shows big.
for (const d of [...json('crypt-3d/out/crypt.json').designs, ...json('mobs-3d/out/mobs.json').designs]) {
  if (!/enemies|Companions/.test(d.group) && !['candle', 'skull', 'bones'].includes(d.id)) continue;
  const moves = {};
  for (const n in d.moves) { const { name, T, fx, frames, ...m } = d.moves[n]; moves[n] = m; }
  add(d, { moves });
}
// Pushing things and using items: the same moves and held things for every hero (use.js), stored once.
const use = require('./use.js'), heroes = ['knight', ...H.designs.map(d => d.id)];
for (const id of heroes) M[id].moves.push = use.pushWalk(M[id].moves.walk);
// The Beast tamer's throw, and he without his spear (spear.js).
const spear = require('./spear.js');
M.tamer.moves.spear = spear.move;
delete M.tamer.moves.snare;
// The Dancer's way to the front of the start screen (dancer.js).
M.dancer.moves.enter = require('./dancer.js').enter;
const shared = `for (const k of ${JSON.stringify(heroes)}) { const h = CUBE_MODELS[k]; h.moves = { ...h.moves, ...U.moves }; h.parts = [...h.parts, ...U.parts]; }`;
// The Necromancer in his bone armour: necro with more parts (mail.js), stored as what is added.
const mail = require('./mail.js');
// The Undead King as a man, look 1 to 6 (king_man1 ...), and all of them on the throne (king_sit0 ...) (king.js).
const K = require('./king.js');
const kings = `{ const K = ${JSON.stringify(K)}, k = CUBE_MODELS.king, pal = { ...k.pal, ...K.pal };
for (let n = 0; n < 7; n++) { const L = K.looks[n] || [], m = n ? (CUBE_MODELS['king_man' + n] = { ...k, pal, parts: [...k.parts.filter(p => !L.some(q => q.id === p.id)), ...L] }) : k;
CUBE_MODELS['king_sit' + n] = { ...m, pal, rest: { ...k.rest, ...K.seat.rest }, joints: { ...k.joints, ...K.seat.joints }, parts: [...m.parts.filter(p => !/^(beam|shade|souls)/.test(p.id)), ...K.seat.parts] }; } }`;
// Satan, for the scene after the last fight (satan.js).
M.satan = require('./satan.js').model;
fs.writeFileSync(path.join(__dirname, '../../live/models.js'), `window.CUBE_MODELS = ${JSON.stringify(M)};\n{ const U = ${JSON.stringify({ parts: use.parts, moves: use.moves })}; ${shared} }\n{ const n = CUBE_MODELS.necro; CUBE_MODELS.necro_mail = { ...n, pal: { ...n.pal, ...${JSON.stringify(mail.pal)} }, parts: [...n.parts.filter(p => p.bone !== 'armour'), ...${JSON.stringify(mail.parts)}] }; }\n${spear.bare}\n${kings}\n`);
console.log(Object.keys(M).length, 'models');
