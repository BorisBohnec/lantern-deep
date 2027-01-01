// The people of the heroes' stories: the seven as children, the old hero when he was young, a town guard, the dog.
// All built from the game's own figures. Used by origin.js and ending.js.
import * as T from 'three';
import { PX, Figure, poseAt } from './rig.js';
import { lerp, rnd } from './throne.js';
const { sin, cos, max, PI } = Math;
export const KID = 0.6, TALL = 0.74; // a child and the old hero, next to a grown-up hero at 1
const M = id => window.CUBE_MODELS[id];
// Puts a figure together out of parts of several models: [model, which parts, colours to change].
function collage(base, L) {
  const b = M(base), g = new Figure(b.kind, b.dim, b.joints); g.model = b;
  for (const [id, want, pal] of L) { const m = M(id), P = { ...m.pal, ...pal }; for (const p of m.parts) if (!p.use && !p.mail && want.test(p.id)) g.build({ ...p, id: p.id + (id === base ? '' : '_' + id), pal: p.pal && { ...p.pal, ...pal } }, P); }
  return g;
}
const LIMBS = '[RL](pad|ua|fa|hand|tl|sl|foot)';
// What each of them looked like at seven: the same clothes, no weapon, no beard. The Knight wears a helmet too big for him.
const KIDS = {
  knight: ['knight', `^(head|crest|torso|pelvis|cloth|${LIMBS})`],
  rogue: ['rogue', `^(head|fringe|hood|cowl|torso|pelvis|cloth|${LIMBS})`],
  brother: ['rogue', `^(head|fringe|hood|cowl|torso|pelvis|cloth|${LIMBS})`],
  pyro: ['pyro', `^(head|hair|brim|hat|torso|neck|pelvis|skirt|${LIMBS})`],
  berserker: ['berserker', `^(head|nose|hair|torso|neck|pelvis|cloth|${LIMBS})`],
  necro: ['necro', `^(head|hair|torso|neck|collar|pelvis|skirt|${LIMBS})`],
  tamer: ['tamer', `^(head|nose|hair|tail|torso|collar|neck|pelvis|cloth|${LIMBS})`],
  dancer: ['dancer', `^(head|hair|tail|rose|torso|neck|pelvis|skirt|bow|${LIMBS})`]
};
export function kid(id) {
  const [m, want] = KIDS[id], f = collage(m, [[m, new RegExp(want), id === 'brother' ? BROTHER() : {}]]);
  f.root.scale.setScalar(id === 'brother' ? KID * 0.84 : KID); f.bone.head.scale.setScalar(id === 'knight' ? 1.34 : 1.22); f.bone.torso.scale.set(0.96, 1, 0.94); return f;
}
// The Rogue's little brother: the same hood in yellow.
const BROTHER = () => { const P = M('rogue').pal, o = {}; for (const k in P) { const c = new T.Color(P[k]), h = c.getHSL({}); if (h.h > 0.36 && h.h < 0.52 && h.s > 0.25) o[k] = '#' + c.setHSL(0.125, 0.8, Math.min(0.6, h.l * 1.9)).getHexString(); } return o; };
// A guard: the Knight's armour without the crest, with a man's face.
export function guard(i = 0) {
  const king = M('king_man6'), k = M('knight'), five = M('king_man5'), hair = [['#6b4630', '#4d3122', '#86593c'], ['#3a2c2a', '#2a1f1e', '#4f3d38']][i % 2], g = new Figure('hero', k.dim, king.joints); g.model = { ...k, rest: { ...king.rest, ...k.rest } };
  for (const p of k.parts) if (!p.use && !p.mail && !/^(head|crest)/.test(p.id)) g.build(p, k.pal);
  for (const p of king.parts) if (/^(skull|nose|ear|hair)/.test(p.id)) g.build(p, { ...king.pal, n: hair[0], N: hair[1], M: hair[2], L: hair[0], j: king.pal.h });
  g.build((i % 2 ? king : five).parts.find(p => p.id === 'jaw'), { ...king.pal, n: hair[0], N: hair[1], M: hair[2], L: hair[0] });
  g.bone.head.scale.setScalar(0.63); g.root.scale.setScalar(1.02); return g;
}
// The old hero, twenty years younger: crown, cloak and sceptre.
export function saviour(stage) { const f = stage.figure('king_man6'); for (const b of ['beams', 'shades', 'souls']) f.bone[b].visible = false; f.root.scale.setScalar(TALL); return f; }
// The dog: the wolf in brown.
export function dog(stage) {
  const w = M('wolf'), P = {}; for (const k in w.pal) { const c = new T.Color(w.pal[k]), h = c.getHSL({}); P[k] = h.s > 0.45 || h.l > 0.72 || h.l < 0.05 ? w.pal[k] : '#' + c.setHSL(0.075, 0.42, Math.min(0.62, h.l * 1.02)).getHexString(); }
  const f = new Figure(w.kind, w.dim, w.joints); f.model = w; for (const p of w.parts) f.build(p, P); f.root.scale.setScalar(0.72); return f;
}
const arms = (S, H) => ({ S, H, noShield: 1 });
// Walking, smoothly, at any pace: q is how far along the step he is, k how much of it shows.
export const stride = (q, k = 1, arm = 1) => ({ fS: [0.26 * sin(q) * k, max(0, cos(q)) * 0.1 * k, -0.1], fH: [-0.26 * sin(q) * k, max(0, -cos(q)) * 0.1 * k, 0.1], S: [0.16 - 0.2 * sin(q) * k * arm, 0.8, -0.38], H: [0.16 + 0.2 * sin(q) * k * arm, 0.8, 0.38], dip: 0.03 + 0.02 * cos(2 * q) * k, tw: 0.1 * sin(q) * k, lean: 0.06, hem: [0, 0, 0, 0, 0, 3 * sin(q) * k, 1, 1, 1], mCape: [0, 0, 0, 2 * sin(q) * k, 0, -8 * k - 3 * cos(2 * q) * k, 1, 1, 1] });
// The child on the old hero's arm, looking back over his shoulder. Call after posing him with holding().
export const holding = { H: [0.34, 1.02, 0.34], noShield: 1 };
export function carried(man, c, ms, far = 0) {
  if (c.root.parent !== man.bone.torso) man.bone.torso.add(c.root);
  const w = sin(ms / 420); c.root.scale.setScalar(KID / TALL); c.root.position.set(0.3, -0.1, 0.52); c.root.rotation.set(0, PI + 0.32, 0.1 + 0.015 * w, 'YXZ');
  // far: how much it still reaches back with one hand.
  c.pose({ ...c.model.rest, lean: 0.1, hp: -0.04 + 0.03 * w, hy: 0.1 * sin(ms / 900), dip: 0.02, S: [lerp(0.34, 0.66, far), lerp(1.0, 1.24 + 0.03 * sin(ms / 190), far), -0.14], H: [0.36, 0.98, 0.2], fS: [0.3, 0.16, -0.14], fH: [0.28, 0.12, 0.14], toe: [-0.5, -0.5], noShield: 1 });
}
// One of the townspeople: the old King's body without his crown and cloak, smaller, in plain clothes.
export const FOLK = [['#8a5a3a', '#6e4630', '#4a2f22', '#c9a76a', 0, 1], ['#4f6d8a', '#3d566e', '#2b3d50', '#d8d0c0', 1, 0], ['#7a3f4a', '#61303a', '#452029', '#e0c070', 2, 0], ['#5f7a4a', '#4b613a', '#364629', '#b99a62', 3, 1], ['#8a7448', '#6e5c38', '#4d4027', '#7a5a3a', 1, 1], ['#6a5a86', '#53466b', '#3b314e', '#d8c8a0', 0, 0], ['#a0683a', '#80522d', '#5a391f', '#e6d6b0', 2, 1]];
export function villager([v, V, u, trim, hair, man], i) {
  const H = [['#5b3d2c', '#3f2a21', '#7f5a40'], ['#b98a4a', '#94693a', '#d2a862'], ['#33262b', '#241a1f', '#473740'], ['#9a9298', '#7b747c', '#b5adb2']][hair], k = window.CUBE_MODELS.king_man6, five = window.CUBE_MODELS.king_man5, pal = { ...k.pal, v, V, u, U: V, x: u, X: u, y: trim, Y: trim, f: trim, F: trim, n: H[0], N: H[1], M: H[2], L: H[0], j: k.pal.h };
  const g = new Figure(k.kind, k.dim, k.joints); g.model = k; for (const p of k.parts) { if (/^(crown|collar|cape|sceptre|orb|beam|shade|souls)/.test(p.id)) continue; const q = p.id === 'jaw' && !man ? five.parts.find(o => o.id === 'jaw') : p; g.build(q, pal); }
  /* the robe is open below */ const m = new T.Mesh(new T.BoxGeometry(0.95, 0.06, 0.95), new T.MeshLambertMaterial({ color: '#33262b' })); m.position.y = 0.12; g.root.add(m);
  g.root.scale.setScalar(0.5 + rnd(i, 60) * 0.06 - (man ? 0 : 0.03)); return g;
}
