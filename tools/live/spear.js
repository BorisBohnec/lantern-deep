// The Beast tamer's Spear throw (player/spear.js): the move, and the tamer without his spear while it lies somewhere.
// It leaves the hand at SPEAR.rel ms: until then the game draws the tamer, from then on tamer_bare in the same move.
'use strict';
const REL = 150, K = (t, p = {}, e = 'io') => [t, p, e];
const out = { x: 0.16, dip: 0.13, lean: 0.36, tw: -0.4, fS: [-0.24, 0, -0.13], fH: [0.32, 0, 0.14], toe: [-0.45, 0], H: [-0.2, 0.9, 0.42] };
const move = {
  len: 440,
  keys: [
    K(0),
    // Leaning back, the spear level over the shoulder, the other hand pointing the way.
    K(95, { x: -0.1, dip: 0.09, lean: -0.2, tw: 0.75, S: [-0.24, 1.46, -0.38], sd: [1, 0.1, 0.03], grip: 0.5, H: [0.52, 1.3, 0.24], fS: [-0.24, 0, -0.13], fH: [0.24, 0, 0.14], cape: 0 }, 'o'),
    K(REL, { ...out, S: [0.56, 1.36, -0.16], sd: [1, -0.03, 0.02], grip: 0.5, cape: 0.7 }, 'i'),
    K(215, { ...out, S: [0.5, 0.86, -0.04], sd: [0.7, -0.7, 0], grip: 0.5, cape: 0.8 }, 'o'),
    K(300, { ...out, lean: 0.26, S: [0.46, 0.84, -0.1], sd: [0.7, -0.7, 0], grip: 0.5, cape: 0.3 }, 'io'),
    K(440)
  ]
};
const spear = ['itemR', 'tip'];
// Bare hands leave no trail of the point.
const bare = `{ const t = CUBE_MODELS.tamer, m = {}; for (const k in t.moves) { const { fx, ...q } = t.moves[k]; m[k] = fx ? { ...q, fx: fx.filter(f => !/tipR/.test(JSON.stringify(f.at))) } : q; } CUBE_MODELS.tamer_bare = { ...t, moves: m, parts: t.parts.filter(p => !${JSON.stringify(spear)}.includes(p.id)) }; }\n`;
module.exports = { REL, move, bare };
