// How each hero lost everything, twenty years ago, and the dream that sends them down. One story for each: five or six
// pictures in their own place (places.js), then the dream and the way into the mountain, which all of them share.
// Everything is worked out from the time alone. Between two pictures the old one fades out over the new one.
// The game side, with every line, is src/js/ui/origin.js.
import * as T from 'three';
import { PX, poseAt } from './rig.js';
import { V, lerp, at, rnd, part, still, dot, throne, column } from './throne.js';
import { burning, paint, mix } from './finale.js';
import { canvas, mountain, gate, pine, GATE } from './intro.js';
import { Fire, cellar, shrine, leaf, bake } from './places.js';
import { Story, read, clamp, face } from './story.js';
import { KID, TALL, kid, guard, saviour, dog, stride, holding, carried } from './cast.js';
const { PI, sin, cos, max, min, abs, floor, hypot } = Math;
// Each story: [picture, light, which line, quiet before it, quiet after it, what is left of the place (1: after the fire)].
const STORY = {
  knight: [['post', 'eve', 'a', 900, 500], ['hold', 'raid', 'b', 600, 500], ['away', 'raid', 'c', 500, 300], ['shut', 'raid', '', 2700, 0], ['climb', 'dawn', 'd', 800, 600, 1], ['now', 'day', 'e', 700, 500]],
  rogue: [['toll', 'raid', 'a', 800, 400], ['coin', 'raid', 'b', 500, 500], ['wall', 'raid', 'c', 400, 500], ['back', 'raid', 'd', 500, 700], ['alone', 'grey', 'e', 900, 900, 1], ['now', 'night', 'f', 700, 500, 1]],
  pyro: [['one', 'night', 'a', 800, 400], ['touch', 'spell', 'b', 400, 900], ['spread', 'spell', 'c', 800, 700], ['out', 'spell', 'd', 600, 500], ['now', 'grey', 'e', 800, 600, 1]],
  berserker: [['under', 'below', 'a', 1000, 500], ['hear', 'below', 'b', 500, 600], ['boards', 'below', 'c', 700, 800], ['field', 'grey', 'd', 600, 500, 1], ['now', 'eve', 'e', 500, 700, 1]],
  necro: [['quiet', 'hush', 'a', 900, 500], ['wake', 'hush', 'b', 600, 800], ['past', 'hush', 'c', 600, 700], ['now', 'night', 'd', 600, 1100]],
  tamer: [['home', 'eve', 'a', 800, 600], ['door', 'raid', 'b', 600, 700], ['one', 'raid', 'c', 500, 400], ['bark', 'raid', 'd', 500, 600], ['now', 'grey', 'e', 900, 900]],
  dancer: [['dance', 'fest', 'a', 800, 400], ['behind', 'fest', 'b', 500, 700], ['off', 'raid', 'c', 500, 400], ['empty', 'raid', '', 2600, 0, 1], ['now', 'grey', 'd', 700, 700, 1]]
};
const coin = () => still([part('c', 2, 9, 9, (x, y, z) => { const r = hypot(y - 4, z - 4); return r > 4.4 ? 0 : r > 3.3 ? 'g' : (y === 4 && abs(z - 4) < 2) || (z === 4 && abs(y - 4) < 2.5) ? 'g' : 'G'; })], { g: '#c98a2e', G: '#ffd257' });
const ice = () => still([part('i', 9, 14, 9, (x, y, z) => { const r = abs(x - 4) + abs(z - 4); return r > 4.2 * (1 - abs(y - 6) / 8) ? 0 : y > 9 || rnd(x, y, z) < 0.3 ? 'w' : r < 1.5 ? 'i' : 'b'; })], { w: '#eafaff', i: '#bfeaff', b: '#7cc8f0' });

window.cubeOrigin = (canvas, opts) => new Origin(canvas, opts);
class Origin extends Story {
  // lines: { a, b, ... as STORY names them, dream, go }; only their length counts here.
  constructor(el, { hero, lines: L }) {
    const says = [], cuts = [], t = {};
    let c = 0; for (const [id, mood, line, pre, post, burnt] of [...STORY[hero], ['vision', 'dream', 'dream', 2900, 900], ['gate', 'dawn', 'go', 1500, 1500]]) { const a = c; c += pre; if (line) { says.push({ t: c, end: c + read(L[line]), s: L[line], who: line === 'dream' ? 'dream' : '' }); c += read(L[line]); } c += post; cuts.push([id, a, c, mood, burnt || 0]); t[id] = a; }
    t.dark = c - 300; t.end = c + 1200; cuts.at(-1)[2] = t.end;
    super(el, hero, new Set(cuts.map(c => c[3]))); Object.assign(this, { says, cuts, t }); const S = this.scene;
    const add = (o, x = 0, y = 0, z = 0, r = 0, to = S) => (o.position.set(x, y, z), (o.rotation.y = r), to.add(o), o);
    // ---- the mountain and the way in ----
    const G = (this.peak = new T.Group()), trees = new T.Group(); S.add(G); G.add(mountain()); add(gate(), GATE, 0, 0, 0, G); const hole = add(new T.Mesh(new T.PlaneGeometry(3, 3.3), new T.MeshBasicMaterial({ color: '#030207', fog: false })), GATE - 0.25, 1.65, 0, PI / 2, G); this.gateLight = add(new T.PointLight('#ff5a2a', 0, 9, 1.4), GATE + 0.1, 0.7, 0);
    for (let i = 0; i < 12; i++) { const z = (i % 2 ? 1 : -1) * (4.8 + rnd(i, 41) * 9); add(pine(i % 3), GATE + 1.5 + rnd(i, 40) * 9, 0, z, i, trees).scale.setScalar(1.5 + rnd(i, 42) * 0.8); } this.trees = add(bake(trees, () => new T.MeshLambertMaterial({ vertexColors: true })).children[0]);
    const PU = 12, way = (this.way = add(new T.Mesh(new T.PlaneGeometry(36, 7), new T.MeshLambertMaterial({ alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, map: canvas(36 * PU, 7 * PU, (px, py) => { const z = py / PU - 3.5, n = (rnd(px >> 2, py >> 2) - 0.5) * 0.7; return abs(z) > 1.2 + n ? 0 : abs(abs(z) - 0.6) < 0.16 ? '#6b5341' : rnd(px >> 1, py >> 1, 5) < 0.2 ? '#8b7055' : '#7d634b'; }) })), GATE + 16, 0.01, 0)); way.rotation.x = -PI / 2; way.receiveShadow = true;
    // ---- the dream: his hall, or what the dream makes of it ----
    const D = (this.hall = new T.Group()); S.add(D); const bits = new T.Group(); add(throne(), -3.2, 0, 0, 0, bits); const col = column(); for (const x of [-2.6, 2.6, 7.4]) for (const z of [-4.2, 4.2]) add(col.clone(), x, 0, z, 0, bits); D.add(bake(bits, () => new T.MeshLambertMaterial({ vertexColors: true })));
    const fl = add(new T.Mesh(new T.PlaneGeometry(60, 40), new T.MeshLambertMaterial({ map: canvas(480, 320, (x, y) => { const a = x % 16, b = y % 16, q = rnd(x >> 4, y >> 4); return a === 0 || b === 0 ? '#1c1627' : q < 0.3 ? '#4d4266' : q < 0.7 ? '#453a5c' : '#3b3250'; }) })), 0, 0.02, 0, 0, D); fl.rotation.x = -PI / 2; fl.receiveShadow = true;
    // ---- who is in it ----
    const join = f => this.join(f);
    this.man = join(saviour(this)); this.burn = burning(); paint(this.man.root, this.burn, ['crown']); this.burn.userData.u.y1.value = 3.3; this.king = join(this.figure('king')); for (const b of ['beams', 'shades', 'souls']) this.king.bone[b] && (this.king.bone[b].visible = false);
    this.eyes = [-1, 1].map(z => { const e = new T.Sprite(new T.SpriteMaterial({ map: dot(), color: '#b58cff', blending: T.AdditiveBlending, depthWrite: false, transparent: true })); e.position.set(8.6 * PX, 0.9 * PX, z * 3.2 * PX); this.king.bone.head.add(e); return e; });
    this.kid = join(kid(hero)); this.you = join(this.figure(hero)); 
    const people = n => this.people(n), beasts = (n, ids) => this.beasts(n, ids);
    if (hero === 'knight') { beasts(8, ['hound', 'hound', 'imp', 'hound', 'hound', 'imp', 'hound', 'wraith']); this.men = [join(guard())]; this.leaves = [-1, 1].map(s => { const g = new T.Group(); g.add(leaf(16, 32)); g.scale.set(2, 2, 2 * -s); g.position.set(-0.35, 0, s * 1.62); S.add(g); return g; }); }
    if (hero === 'rogue') { people(7); this.men = [join(guard(0)), join(guard(1))]; this.bro = join(kid('brother')); this.coin = coin(); S.add(this.coin); this.hood = join(kid('brother')); for (const k in this.hood.mesh) if (!/^hood/.test(k)) this.hood.mesh[k].visible = false; }
    if (hero === 'pyro') { beasts(6); this.shrine = shrine(); this.shrine.scale.setScalar(1.15); S.add(this.shrine); this.cold = new Fire([[0, 1.25, 0, 0.75]], { cold: 1, per: 40 }); this.wave = new Fire([...Array(9)].map(() => [0, 0, 0, 1]), { cold: 1, per: 30 }); S.add(this.cold.root, this.wave.root); this.ice = [0, 1, 2].map(() => { const o = ice(); S.add(o); return o; }); }
    if (hero === 'berserker') { beasts(3, ['hound', 'imp', 'hound']); this.cell = cellar(); S.add(this.cell.root); }
    if (hero === 'necro') { people(7); this.dead = [join(this.figure('thrall')), join(this.figure('thrall'))]; }
    if (hero === 'tamer') { beasts(7, ['hound']); this.dog = join(dog(this)); this.camp = new Fire([[1.95, 0.05, -1.55, 0.7]], { per: 34 }); S.add(this.camp.root); }
    if (hero === 'dancer') { people(7); beasts(6, ['hound', 'hound', 'imp']); this.rose = this.kid.mesh.rose && this.kid.mesh.rose.clone(); if (this.rose) { this.rose.scale.setScalar(KID * 1.5); S.add(this.rose); } }
  }
  // The old hero walking with the child on his arm, d metres along his way. far: how much it reaches back.
  carry(x, z, r, d, ms, far = 0, y = 0) { const m = this.man; m.root.scale.setScalar(TALL); this.put(m, x, y, z, r, { ...m.model.rest, ...stride(d * 2.7), ...holding }); this.kid.root.visible = true; carried(m, this.kid, ms, far); m.root.updateMatrixWorld(true); }
  beast(i, x, z, r, ms, kind = 'walk', y = 0) { const f = this.pack[i], m = f.model; if (f.id === 'wraith') y += 0.3 + 0.08 * sin(ms / 300 + i); f.u.burn.value = 0; return this.put(f, x, y, z, r, poseAt(m.rest, m.moves[kind], kind === 'attack' ? min(ms, m.moves.attack.len) : ms + i * 137)); }
  // ---- the pictures. s: time in it, q: 0 to 1 through it. Each returns [from, at what, to, at what] and may set this.set ----
  knight_post(s, q, ms) {
    const [f] = this.men, k = this.kid, look = at(s, 1500, 2500) * (1 - at(s, 3700, 4500)), up = at(s, 900, 1900);
    this.put(f, 0.5, 0, -0.55, 0.06, { ...f.model.rest, hy: 0.06 * sin(ms / 1500) - 1.15 * look, hp: 0.3 * look, lean: 0.05 + 0.01 * sin(ms / 640) });
    this.put(k, -0.15, 0, 0.72, 0.12, this.rest(k, ms, { hp: -0.32 * look, hy: 0.6 * look, S: [lerp(0.2, 0.33, up), lerp(0.8, 0.98, up), -0.27], H: [lerp(0.2, 0.02, up), 0.92, 0.4] })); this.doors(1);
    return [V(-4.9, 1.55, 2.0), V(0.9, 1.3, -0.1), V(-3.7, 1.2, 1.55), V(0.9, 1.2, -0.05)];
  }
  doors(open) { this.leaves.forEach((g, i) => (g.rotation.y = (i ? -1 : 1) * -1.75 * open)); }
  knight_hold(s, q, ms) {
    const [f] = this.men, back = at(s, 2100, 2700) * (1 - at(s, 3900, 4400)), g = at(s, 300, 900);
    this.put(f, 0.7, 0, 0, 0, mix({ ...f.model.rest, lean: 0.05 }, { dip: 0.1, lean: 0.14, H: [0.3, 1.05, 0.26], hn: [1, 0.05, 0.5], fS: [0.22, 0, -0.16], fH: [-0.2, 0, 0.16], hy: 1.9 * back, tw: 0.5 * back }, g));
    this.put(this.kid, -2.1, 0, 0.55, 0.05, this.rest(this.kid, ms, { S: [0.28, 1.0 + 0.01 * sin(s / 60), -0.16], H: [0.28, 1.0, 0.16], hp: -0.1, dip: 0.06 }, 1)); this.doors(1);
    for (let i = 0; i < 8; i++) { const v = 0.0017 + 0.0003 * rnd(i, 1), x = max(2.2 + (i >> 1) * 0.42, 7.9 + i * 0.85 - s * v), z = (i % 2 ? 1 : -1) * lerp(0.8 + 0.36 * (i >> 1), 1.9 + 0.1 * i, at(x, 3.4, 6.5)); this.beast(i, x, z, PI + (z > 0 ? 0.25 : -0.25), ms * 0.8); }
    return [V(7.4, 1.0, 0.35), V(0, 1.45, 0), V(6.4, 1.55, 0.25), V(0, 1.15, 0)];
  }
  knight_away(s, q, ms) {
    const x = -6.7 - s * 0.00105; this.carry(x, 0.1, PI, s * 0.00105, ms, 0.55 + 0.45 * at(s, 600, 1500)); this.doors(1);
    const x1 = -6.7 - 0.00105 * this.len; return [V(x + 4.3, 1.75, -2.3), V(x, 1.3, -0.25), V(x1 + 3.7, 1.7, -1.9), V(x1, 1.35, -0.25)];
  }
  knight_shut(s, q, ms) {
    const [f] = this.men, hit = (s + 350) % 1050; this.put(f, 1.15, 0, 0, 0, mix(this.move(f, 'attack', min(hit, 430)), { ...f.model.rest, dip: 0.1, lean: 0.16 }, max(at(hit, 300, 560), 1 - at(hit, 0, 110))));
    for (let i = 0; i < 6; i++) { const ph = (s / 1050 + i * 0.37) % 1, lunge = i < 2 ? max(0, sin(ph * PI)) : 0; this.beast(i, 3.1 + i * 0.75 - lunge * 1.0, (i % 2 ? 1 : -1) * (0.5 + i * 0.2), PI, ms, 'walk', lunge * 0.35); }
    this.doors(1 - at(s, 500, 2300) ** 1.4); return [V(-6.4, 1.85, -0.3), V(0.6, 1.25, 0), V(-7.6, 1.95, -0.35), V(0.6, 1.3, 0)];
  }
  knight_climb(s, q, ms) {
    const d = s * 0.0009, x = -14.2 - d, m = this.man; m.root.scale.setScalar(TALL); this.put(m, x, 0, 0.05, PI, { ...m.model.rest, ...stride(d * 2.7), S: [0.3, 0.9, -0.44] }); this.doors(0);
    this.put(this.kid, -10.3, 0, 0.55, PI + 0.04, this.rest(this.kid, ms, { hp: -0.2, S: [lerp(0.2, 0.3, at(s, 1700, 2500)), lerp(0.8, 1.55, at(s, 1700, 2500)) + 0.04 * sin(ms / 170) * at(s, 2500, 2700), -0.32] }));
    return [V(-6.3, 1.75, 1.75), V(-13, 1.15, 0.1), V(-6.7, 1.95, 1.7), V(-14, 1.35, 0)];
  }
  knight_now(s, q, ms) { this.doors(1); this.put(this.you, 0.7, 0, 0, 0, this.move(this.you, 'idle', ms, { hp: 0.3 * (1 - at(s, 500, 1700)) })); this.peak.visible = false; return [V(7.0, 0.95, 0.35), V(0, 1.5, 0), V(5.0, 1.0, 0.25), V(0.2, 1.38, 0)]; }

  hold(c) { c.rotation.set(0, 0, 0); c.visible = true; }
  rogue_toll(s, q, ms) {
    const [a, b] = this.men, step = at(s, 1500, 2300); this.put(a, -1.05, 0, 1.15, PI - 0.1, { ...a.model.rest, noShield: 1, H: [lerp(0.2, 0.55, at(s, 900, 1500) * (1 - step)), lerp(0.85, 1.05, at(s, 900, 1500)), 0.2], hp: 0.12 }); this.put(b, -0.9, 0, -1.25, PI + 0.15, { ...b.model.rest, hy: 0.25 * sin(ms / 1300) });
    const Q = [[-2.95, 1.1], [-3.75, 0.75], [-4.6, 0.55], [-5.4, 0.2], [-6.3, 0.35], [-7.1, -0.2], [-7.9, 0.1]]; this.folk.forEach((f, i) => { const n = i ? step : 0, [x, z] = Q[i], [x1, z1] = Q[max(0, i - 1)]; if (!i) { const go = at(s, 1500, 3600), px = lerp(x, -0.55, go), pz = lerp(z, -0.2, go); this.put(f, px, 0, pz, face(x, z, -0.5, -0.2) * go, { ...this.rest(f, ms, {}, i), ...(go > 0 && go < 1 ? { fS: stride(go * 9).fS, fH: stride(go * 9).fH } : {}) }); return; } this.put(f, lerp(x, x1, n * 0.95), 0, lerp(z, z1, n * 0.95), 0, { ...this.rest(f, ms, { hy: 0.35 * sin(ms / 900 + i * 2) }, i), ...(n > 0 && n < 1 ? { fS: stride(n * 6 + i).fS, fH: stride(n * 6 + i).fH } : {}) }); });
    this.put(this.kid, -4.1, 0, 2.55, 0.35, this.rest(this.kid, ms, { H: [0.05, 0.85, 0.5] })); this.put(this.bro, -4.35, 0, 3.15, 0.3, this.rest(this.bro, ms, { S: [0.2, 1.0, -0.4], hy: -0.4 * sin(ms / 1100) }, 2));
    return [V(-5.2, 2.0, 6.4), V(-2.3, 1.0, 1.0), V(-4.9, 1.7, 5.9), V(-2.6, 0.95, 1.2)];
  }
  rogue_coin(s, q, ms) {
    const k = this.kid, b = this.bro, u = at(s, 200, 900), turn = at(s, 2100, 2900); this.put(k, -4.15, 0, 2.5, -0.45, this.rest(k, ms, { S: [lerp(0.2, 0.46, u), lerp(0.85, 0.9, u), -0.2], sd: [0, 0, 1], hp: 0.3 - 0.1 * turn, hy: lerp(0.2, -0.75, turn) })); this.put(b, -4.25, 0, 3.2, 0, this.rest(b, ms, { S: [0.24, 1.02, -0.36], hp: -0.2 * turn, hy: lerp(-0.2, 0.85, turn) }, 2));
    k.root.updateMatrixWorld(true); this.coin.visible = true; k.bone.Rhand.getWorldPosition(this.coin.position); this.coin.position.y += 0.14; this.coin.scale.setScalar(0.42); this.coin.rotation.y = ms / 700;
    this.folk.forEach((f, i) => this.put(f, -5.6 - i * 0.9, 0, 0.3 + 0.3 * sin(i * 3), 0, this.rest(f, ms, {}, i))); return [V(-1.9, 1.05, 3.9), V(-4.05, 0.82, 2.86), V(-2.35, 0.95, 3.55), V(-4.05, 0.8, 2.88)];
  }
  rogue_wall(s, q, ms) {
    const m = this.man, k = this.kid, u = at(s, 250, 2500), over = at(s, 2300, 3300); m.root.scale.setScalar(TALL); this.put(m, -1.75, 1.0, 8.6, 0, { ...m.model.rest, noShield: 1, S: [0.34, lerp(1.05, 1.95, u), -0.3], H: [0.34, lerp(1.05, 1.95, u), 0.3], lean: -0.04, hp: -0.34 * u, sd: [0, 1, -0.3] }); m.bone.itemR.visible = false;
    this.put(k, lerp(-1.35, -0.2, over), lerp(2.05, 3.66, u) + 0.54 * over, 8.6, 0, this.rest(k, ms, { S: [0.3, lerp(1.2, 1.5, u), -0.24], H: [0.3, lerp(1.2, 1.5, u), 0.24], hp: -0.2, fS: [0.05 + 0.1 * sin(s / 240), 0.06, -0.12], fH: [0.02 - 0.1 * sin(s / 240), 0.06, 0.12], lean: 0.1 + 0.25 * over }));
    return [V(-5.4, 1.5, 14.6), V(-1.1, 2.6, 8.7), V(-5.0, 2.7, 14.0), V(-0.8, 3.65, 8.7)];
  }
  rogue_back(s, q, ms) {
    const d = max(0, s - 200) * 0.00115, m = this.man; m.root.scale.setScalar(TALL); this.put(m, -3.2 - d * 0.97, 0, 8.2 - d * 0.32, PI - 0.3, { ...m.model.rest, ...stride(d * 2.7) });
    this.put(this.kid, -0.25, 4.1, 8.7, PI - 0.15, this.rest(this.kid, ms, { dip: 0.24, lean: 0.3, S: [0.42, 0.72, -0.24], H: [0.42, 0.72, 0.24], fS: [0.1, 0, -0.16], fH: [-0.16, 0, 0.16], hp: -0.1 })); return [V(3.4, 6.6, 10.3), V(-3.6, 1.7, 7.9), V(2.6, 6.1, 10.0), V(-4.8, 1.3, 7.6)];
  }
  rogue_alone(s, q, ms) {
    const m = this.man, k = this.kid, d = at(s, 0, 1700), kn = at(s, 1600, 2700), w = sin(ms / 640); m.root.scale.setScalar(TALL);
    const walk = { ...m.model.rest, ...stride(d * 4.4, 1 - d * d), noShield: 1, H: [0.42, 0.9, 0.16], hp: 0.3 }, knee = { ...m.model.rest, dip: 0.3, lean: 0.24 + 0.012 * w, hp: 0.3, S: [0.3, 1.0, -0.36], H: [0.62, 1.16, 0.06], noShield: 1, fS: [0.26, 0, -0.14], fH: [-0.3, 0.02, 0.12], toe: [0, -0.7], hem: [0, 5, 0, 0, 0, 0, 1.12, 0.45, 1.05] };
    this.put(m, 2.4 + 1.5 * d, 0, 4.9, 0, mix(walk, knee, kn)); m.bone.itemR.visible = false; m.root.updateMatrixWorld(true);
    const h = this.hood, give = at(s, 2900, 3700); h.root.scale.setScalar(KID * 0.84); this.put(h, 0, 0, 0, 0.4, { ...h.model.rest, hp: 0.5 }); const p = m.bone.Lhand.getWorldPosition(V(0, 0, 0)); h.root.position.set(p.x + 0.16 * give, p.y - 0.62, p.z);
    this.put(k, 5.35, 0, 5.0, PI, this.rest(k, ms, { S: [lerp(0.2, 0.5, give), lerp(0.8, 1.1, give), -0.2], H: [lerp(0.2, 0.5, give), lerp(0.8, 1.1, give), 0.2], hp: lerp(-0.24, 0.3, at(s, 2100, 3000)) })); return [V(5.9, 1.15, 10.6), V(4.3, 1.15, 4.9), V(5.3, 1.05, 9.4), V(4.5, 1.0, 4.9)];
  }
  rogue_now(s, q, ms) {
    const y = this.you, T0 = 1500, f = ((s - 500) % T0) / T0, up = s > 500 && f < 0.62 ? f / 0.62 : -1, c = this.coin; this.put(y, -4.5, 0, 6.0, 0.95, this.rest(y, ms, { ...y.model.rest, noShield: 0, S: [0.42, 1.06 + (up >= 0 && up < 0.12 ? 0.12 : 0), -0.2], sd: [0.1, 0.2, 1], hp: up >= 0 ? -0.3 * sin(PI * up) : 0.1 })); y.bone.itemR.visible = y.bone.itemL.visible = false; y.root.updateMatrixWorld(true);
    c.visible = true; c.scale.setScalar(0.5); y.bone.Rhand.getWorldPosition(c.position); c.position.y += 0.13 + (up >= 0 ? 1.15 * 4 * up * (1 - up) : 0); c.rotation.set(0, 0.6, up >= 0 ? up * 18 : 0); this.set = { near: [c.position.x + 0.2, c.position.y, c.position.z + 0.5, '#ffd9a0', 6] };
    return [V(-2.3, 1.4, 1.5), V(-4.4, 1.3, 6.0), V(-2.5, 1.35, 2.2), V(-4.45, 1.4, 6.0)];
  }

  lit(c = '#8f9aff', p = 15) { this.set = { near: [0.5, 1.9, 0.3, c, p] }; }
  pyro_one(s, q, ms) {
    const k = this.kid, u = at(s, 1500, 3300); this.lit(); this.put(k, 1.75 - 0.3 * u, 0, 0.25, PI, this.rest(k, ms, { S: [lerp(0.2, 0.52, u), lerp(0.8, 1.2, u), -0.12], hp: -0.2, lean: 0.03 + 0.1 * u })); this.cold.draw(ms, () => 1, 0);
    return [V(2.6, 1.35, 5.4), V(0.6, 1.2, 0), V(1.9, 1.25, 4.2), V(0.75, 1.15, 0)];
  }
  pyro_touch(s, q, ms) {
    const k = this.kid, draw = at(s, 200, 1000), go = at(s, 1300, 1550), since = s - 1400, pull = at(s, 950, 1300) * (1 - go); this.lit('#8f9aff', 15 + 26 * at(s, 900, 1500)); this.cold.draw(ms, () => 1 - 0.5 * go, 0.4 * draw);
    this.put(k, 1.25, 0, 0.1, 0, this.rest(k, ms, { S: [lerp(-0.1, 0.56, go), lerp(1.1, 1.24, go) + 0.2 * pull, -0.2], H: [lerp(-0.1, 0.56, go), lerp(1.1, 1.24, go) + 0.2 * pull, 0.2], lean: 0.05 - 0.14 * pull + 0.22 * go, hp: -0.05, fS: [0.2 * go, 0, -0.12], fH: [-0.18 * go, 0, 0.12] }));
    for (let i = 0; i < 6; i++) { const x0 = 6.6 + i * 0.85, x = max(4.4 + i * 0.75, x0 + 2 - s * 0.0017), z = ((i % 3) - 1) * 1.35 + 0.3 * sin(i * 5), f = this.beast(i, x, z, PI, ms), h = since - 260 - i * 130, b = clamp(h / 1500, 0, 1); f.root.updateMatrixWorld(true); f.u.inv.value.copy(f.root.matrixWorld).invert(); f.u.burn.value = b; if (b >= 1) f.root.visible = false; }
    this.wave.spots.forEach((p, i) => { const d = max(0, since * 0.0075 - i * 0.2), r = min(d, 3.2 + i * 0.65), w = r * 0.34; p[0] = 1.8 + r; p[1] = lerp(0.95, 0.05, min(1, r / 2.4)); p[2] = 0.1 + w * (((i * 2) % 5) / 2 - 1); p[3] = 0.55 + r * 0.24; }); this.wave.draw(ms * 1.3, i => at(since, i * 30, 180 + i * 50) * (1 - 0.4 * at(since, 1800, 3600)), 0.5);
    const a = [V(-2.1, 2.0, 2.9), V(3.4, 0.85, -0.5), V(-1.7, 1.85, 2.7), V(3.8, 0.85, -0.5)]; this.shake = since > 0 ? 0.06 * max(0, 1 - since / 700) : 0; return a;
  }
  pyro_spread(s, q, ms) {
    const k = this.kid, h = at(s, 1100, 2000), b = s * 0.0003; this.cold.draw(ms, () => 1, 0.1); this.put(k, 2.9 + b, 0, 0.3, PI, this.rest(k, ms, { S: [lerp(0.3, 0.1, h), lerp(1.1, 1.52, h), -0.3], H: [lerp(0.3, 0.1, h), lerp(1.1, 1.52, h), 0.3], hp: -0.34, lean: -0.05, ...(s > 200 ? { fS: [0.1 * sin(s / 210), 0, -0.1], fH: [-0.1 * sin(s / 210), 0, 0.1] } : {}) }));
    return [V(8.6, 1.15, 1.9), V(-4, 2.5, 0.1), V(10.4, 1.4, 2.2), V(-4, 3.5, 0.1)];
  }
  pyro_out(s, q, ms) { const d = s * 0.00115, x = -3.4 + d; this.carry(x, 0.15, 0, d, ms, 0.7); this.cold.draw(ms, () => 0.5, 0.1); this.shrine.visible = this.cold.root.visible = false; return [V(6.6, 1.0, -1.5), V(x - 0.2, 1.9, 0.1), V(6.2, 1.05, -1.3), V(-3.4 + this.len * 0.00115 - 0.2, 1.75, 0.1)]; }
  pyro_now(s, q, ms) {
    const y = this.you, u = at(s, 500, 1600), w = sin(ms / 640); this.put(y, 1.5, 0, 0.2, 0.25, this.rest(y, ms, { ...y.model.rest, H: [lerp(0.04, 0.5, u), lerp(0.9, 1.06, u) + 0.01 * w, 0.28], hp: 0.24 * u, hy: 0.35 * u, lean: 0.02 })); y.root.updateMatrixWorld(true); const p = y.bone.Lhand.getWorldPosition(V(0, 0, 0)); this.cold.root.visible = false;
    this.ice.forEach((o, i) => { const a = ms / 900 + i * 2.1; o.visible = u > 0; o.scale.setScalar(max(0.01, (0.4 - 0.08 * i) * u)); o.position.set(p.x + 0.05 + 0.15 * cos(a) * (i ? 1 : 0), p.y + 0.16 + 0.05 * sin(ms / 400 + i) + 0.06 * i, p.z + 0.15 * sin(a) * (i ? 1 : 0)); o.rotation.y = a; }); this.set = { near: [p.x + 0.4, p.y + 0.3, p.z + 0.2, '#dff4ff', 2.2 * u], snow: 1 };
    return [V(6.0, 1.45, -1.9), V(1.2, 1.35, 0.25), V(4.9, 1.3, -1.35), V(1.4, 1.25, 0.25)];
  }

  // Who walks over the boards: seen as shadows between them.
  above(s) { for (let i = 0; i < 3; i++) { const x = -5.5 + ((s * 0.0014 + i * 3.1) % 11); this.beast(i, x, (i - 1) * 0.75, 0, s * 0.8, 'walk', this.cell.top); } }
  hide(ms, more) { const j = 0.008 * sin(ms / 37) + 0.006 * sin(ms / 23); this.put(this.kid, -0.35, 0.1, 0.15, -0.35, this.rest(this.kid, ms, { dip: 0.33, lean: 0.34, S: [0.44, 1.02 + j, -0.14], H: [0.44, 1.02 - j, 0.14], fS: [0.24, 0, -0.13], fH: [0.2, 0, 0.13], hp: 0.2 + j, x: j, ...more })); }
  berserker_under(s, q, ms) { this.above(s + 1200); this.hide(ms, { hp: lerp(0.3, -0.15, at(s, 1400, 2200)) }); return [V(2.35, 0.95, 1.45), V(-0.4, 0.62, -0.05), V(1.95, 0.8, 1.25), V(-0.4, 0.62, 0.05)]; }
  berserker_hear(s, q, ms) { this.above(s + 5200); const up = at(s, 900, 1500) * (1 - at(s, 2600, 3200)), ears = at(s, 2600, 3300); this.hide(ms, { hp: 0.12 - 0.36 * up + 0.3 * ears, hy: 0.4 * sin(s / 700) * up, S: [lerp(0.44, 0.16, ears), lerp(1.02, 1.5, ears), -0.28], H: [lerp(0.44, 0.16, ears), lerp(1.02, 1.5, ears), 0.28] }); return [V(1.35, 0.72, 0.85), V(-0.3, 0.6, 0.1), V(0.95, 0.66, 0.68), V(-0.3, 0.6, 0.12)]; }
  berserker_boards(s, q, ms) {
    const o = at(s, 500, 1500), m = this.man, r = at(s, 1500, 2500), w = sin(ms / 620); this.cell.boards.forEach((b, i) => { const k = [5, 6, 7].indexOf(i); if (k < 0) return; const e = at(s, 400 + k * 130, 1300 + k * 130); b.position.y = 1.42 + 0.35 * sin(PI * e) + 0.06 * e * (3 - k); b.position.z = b.userData.z - (2.1 + k * 0.05) * e; });
    m.root.scale.setScalar(TALL); this.put(m, 1.75, this.cell.top, -0.1, PI, { ...m.model.rest, noShield: 1, dip: 0.3, lean: 0.42, hp: 0.3, S: [0.3, 0.9, -0.44], H: [lerp(0.4, 0.95, r), lerp(0.95, 0.5, r) + 0.01 * w, 0.12], hem: [0, 5, 0, 0, 0, 0, 1.12, 0.45, 1.05], fS: [0.26, 0, -0.14], fH: [-0.3, 0.02, 0.12] }); m.root.visible = s > 350; this.hide(ms, { hp: -0.5 * o, lean: 0.2, hy: 0.25 * o, H: [lerp(0.44, 0.6, r), lerp(1.02, 1.35, r), 0.1] });
    this.set = { sun: 0.62, near: [0.3, 2.3, 0.4, '#ffd9a0', 7 * o] }; return [V(-2.3, 0.55, -0.55), V(0.6, 1.25, 0.1), V(-2.2, 0.5, -0.5), V(0.7, 1.55, 0.1)];
  }
  berserker_field(s, q, ms) { const d = s * 0.001, x = -1.6 + d; this.carry(x, 0, 0, d, ms, 0.1); return [V(x + 1.6, 1.75, 6.6), V(x + 0.1, 1.45, 0), V(x + 1.0, 1.6, 5.7), V(x + 0.1, 1.45, 0)]; }
  berserker_now(s, q, ms) { const y = this.you, t0 = s - 1300; this.put(y, 1.0, 0, 0, -0.3, t0 > 0 && t0 < 1240 ? this.move(y, 'cry', t0 / 2) : this.move(y, 'idle', ms)); this.shake = t0 > 300 && t0 < 1000 ? 0.018 : 0; return [V(4.7, 0.8, 2.3), V(0.9, 1.25, 0), V(3.9, 0.7, 1.8), V(0.9, 1.3, 0)]; }

  lying(ms, skip) { [[1.15, 0.75, 1.5], [-0.9, 2.1, 0.4], [-1.2, -2.0, 2.6], [2.6, -1.3, -0.6], [3.9, 1.9, 2.2], [-3.9, 1.0, 1.1], [0.9, -2.6, 0.2]].forEach(([x, z, r], i) => { const f = this.folk[i], R = f.model.rest, rock = i ? 0 : skip || 0; this.put(f, x, 0.27, z, r, { ...R, noShield: 1, hp: 0.1, hy: 0.3 * (i % 3 - 1), S: [0.06, 0.7 + 0.25 * (i % 2), -0.5], H: [0.1, 0.62, 0.46], lean: 0 }, PI / 2 - 0.06 + 0.07 * rock); }); }
  necro_quiet(s, q, ms) {
    this.lying(ms); const d = s * 0.0008, x = 7.6 - d, m = this.man; m.root.scale.setScalar(TALL); this.put(m, x, 0, 0.9, PI, { ...m.model.rest, ...stride(d * 2.7, 0.9), hp: 0.1, hy: 0.25 * sin(s / 900) }); const p = max(0, sin(s / 260)); this.put(this.kid, 0.35, 0, 1.5, face(0.35, 1.5, 1.15, 0.75), this.kneel(ms, p));
    return [V(11.6, 2.7, 3.4), V(1.2, 1.0, 0.4), V(10.2, 2.3, 2.9), V(1.0, 0.95, 0.5)];
  }
  kneel(ms, p) { return this.rest(this.kid, ms, { dip: 0.34, lean: 0.42, hp: 0.2, S: [0.42 + 0.14 * p, 0.74, -0.15], H: [0.42 + 0.14 * p, 0.74, 0.15], fS: [-0.16, 0, -0.1], fH: [-0.2, 0, 0.1], toe: [-0.9, -0.9] }); }
  necro_wake(s, q, ms) {
    const stop = at(s, 2900, 3500), p = (0.5 + 0.5 * sin(s / 210)) * (1 - stop); this.lying(ms, p); this.put(this.kid, 0.35, 0, 1.5, face(0.35, 1.5, 1.15, 0.75), { ...this.kneel(ms, p), hp: 0.2 + 0.16 * stop });
    const u = at(s, 1900, 3000), m = this.man; m.root.scale.setScalar(TALL); this.put(m, 3.3 - 0.6 * u, 0, 0.1 + 0.15 * u, face(2.7, 0.2, 0.35, 1.5), { ...m.model.rest, ...stride(u * 2.4, 1 - u), hp: 0.34 }); return [V(0.2, 1.15, 6.4), V(1.35, 0.9, 1.0), V(0.35, 1.0, 5.7), V(1.35, 0.95, 1.0)];
  }
  necro_past(s, q, ms) { this.lying(ms); const d = s * 0.00095, x = 2.4 + d; this.carry(x, 0.55, 0, d, ms, 0.5 + 0.5 * at(s, 500, 1400)); return [V(x - 4.9, 1.45, 3.3), V(x, 1.15, 0.75), V(x - 4.4, 1.6, 3.3), V(x + 0.2, 1.25, 0.8)]; }
  necro_now(s, q, ms) {
    const y = this.you, r = at(s, 900, 2600), M = y.model.moves.raise, p = s > 500 ? this.move(y, 'raise', min(M.len * 0.55, (s - 500) * 0.3)) : this.move(y, 'idle', ms); this.put(y, 2.7, 0, -2.2, face(2.7, -2.2, 4.6, -4.4), p);
    this.dead.forEach((f, i) => { const u = at(s, 1100 + i * 700, 2900 + i * 700); if (u > 0) this.put(f, 3.75 + i * 1.5, -1.5 * (1 - u), -3.9 - i * 0.3, face(3.75, -3.9, 2.7, -2.2), { ...poseAt(f.model.rest, f.model.moves.idle, ms + i * 300) }); }); this.set = { near: [4.3, 0.6, -3.5, '#7dff9a', 16 * r * (1 + 0.1 * sin(ms / 90))] };
    return [V(-1.2, 1.9, -0.2), V(3.6, 0.95, -3.4), V(-0.5, 1.75, -0.6), V(3.7, 0.95, -3.4)];
  }

  hound(f, ms, kind, more = {}) { const m = f.model, p = poseAt(m.rest, m.moves[kind], ms), a = (k, ...v) => (p[k] = p[k].map((x, i) => x + (v[i] || 0))); if (more.wag) a('tail1', 0, 0, 0, 0, more.wag * sin(ms / 70), 22); if (more.bark) { a('jaw', 0, 0, 0, 0, 0, -26 * more.bark); a('head', 0, 0, 0, 0, 0, 12 * more.bark); } if (more.low) a('neck', 0, 0, 0, 0, 0, -14 * more.low); if (more.up) a('neck', 0, 0, 0, 0, 0, 16 * more.up); return p; }
  barks(s, every = 560) { const d = s % every; return d < 190 ? sin((d / 190) * PI) : 0; }
  tamer_home(s, q, ms) {
    const k = this.kid, pet = sin(ms / 230); this.put(k, 0.45, 0, 0.5, face(0.45, 0.5, 1.15, -0.25), this.rest(k, ms, { dip: 0.16, lean: 0.2, S: [0.54, 0.98 + 0.03 * pet, -0.02 + 0.07 * pet], H: [0.3, 0.86, 0.3], hp: 0.2 })); this.put(this.dog, 1.2, 0, -0.32, face(1.2, -0.32, 0.45, 0.5) + 0.05 * sin(ms / 400), this.hound(this.dog, ms, 'idle', { wag: 24, up: 1 })); this.camp.draw(ms); this.set = { near: [1.95, 0.8, -1.4, '#ff9a4a', 7] };
    return [V(4.9, 1.4, 4.0), V(0.85, 0.8, 0.0), V(4.2, 1.15, 3.3), V(0.85, 0.75, 0.0)];
  }
  tamer_door(s, q, ms) {
    this.put(this.kid, -3.5, 0.08, -0.62, 0.1, this.rest(this.kid, ms, { dip: 0.16, lean: 0.14, S: [0.34, 0.98, -0.12], H: [0.34, 0.98, 0.12] })); const b = this.barks(s); this.put(this.dog, -1.95 + 0.05 * b, 0.08, 0.05, 0, this.hound(this.dog, ms, 'idle', { bark: b, low: 1 })); this.man.root.visible = false;
    for (let i = 0; i < 7; i++) { const x = max(0.9 + i * 0.75, 6 + i * 1.3 - s * 0.0015), z = (i % 2 ? 1 : -1) * (0.45 + 0.3 * (i % 3)) + 0.1; this.beast(i, x, z, PI, ms * 0.7); } this.camp.draw(ms, () => 1); this.set = { near: [0.6, 1.5, 0, '#ff7a3a', 16 * at(s, 200, 1800)] };
    return [V(-5.2, 1.3, 0.55), V(0, 0.82, -0.05), V(-4.7, 1.15, 0.45), V(0, 0.8, 0)];
  }
  tamer_one(s, q, ms) { const d = s * 0.00115, x = 3.4 + d; this.carry(x, 0.1, 0, d, ms, 0.5 + 0.5 * at(s, 500, 1300)); this.set = { near: [x - 1.8, 2.1, 1.5, '#ffb080', 9] }; return [V(x - 3.3, 1.95, 1.75), V(x, 1.55, 0.3), V(x - 2.9, 1.85, 1.6), V(x, 1.55, 0.3)]; }
  tamer_bark(s, q, ms) {
    const b = this.barks(s, 620) * (1 - at(s, this.len - 1100, this.len - 700)); this.put(this.dog, -1.75 + 0.05 * b, 0, 0.05, 0, this.hound(this.dog, ms, 'idle', { bark: b, low: 1 }));
    for (let i = 0; i < 7; i++) { const a = (i % 2 ? 1 : -1) * (0.42 + 0.3 * (i >> 1)), r = lerp(3.3, 1.95, at(s, 0, this.len)) + 0.3 * (i % 3 === 2 ? 1 : 0); this.beast(i, -1.5 + cos(a) * r, sin(a) * r, face(cos(a), sin(a), 0, 0), ms * 0.55); } this.set = { near: [-2.2, 1.3, 0.2, '#ffb45a', 9] };
    return [V(5.0, 2.5, 0.3), V(-1.6, 0.75, 0.05), V(7.8, 2.9, 0.35), V(-1.6, 1.0, 0.05)];
  }
  tamer_now(s, q, ms) {
    const y = this.you, u = at(s, 400, 1100) * (1 - at(s, 2500, 3200)), l = at(s, 3000, 3800); this.put(y, 1.5, 0, 0.5, PI - 0.2, this.rest(y, ms, { ...y.model.rest, H: [lerp(0.06, 0.36, u), lerp(0.86, 1.48, u), lerp(0.42, 0.04, u)], hp: -0.14 * u + 0.25 * l, hy: 0.25 * sin(s / 800) * (1 - u) })); y.bone.itemR.visible = false; return [V(-2.6, 1.35, 4.2), V(1.3, 1.2, 0.6), V(-2.0, 1.3, 3.5), V(1.35, 1.25, 0.55)];
  }

  // The child on the stage: round and round, arms up, on its toes.
  twirl(ms, f) { const b = ms / 470, h = abs(sin(b)); return this.rest(f, ms, { dip: 0.05 - 0.05 * h, lean: 0, S: [0.12 * cos(b), 1.5 + 0.16 * sin(b), -0.42], H: [0.12 * sin(b), 1.5 - 0.16 * sin(b), 0.42], fS: [0.12 * sin(b), 0.05 * max(0, cos(b)), -0.08], fH: [-0.12 * sin(b), 0.05 * max(0, -cos(b)), 0.08], toe: [-0.4, -0.4], cloth: 0.1 * sin(b), hp: -0.1, roll: 0.06 * sin(b) }); }
  crowd(ms, x0 = 2.9) { const O = [[0, -1.5], [0.25, -0.1], [0, 1.45], [1.25, -2.3], [1.3, -0.85], [1.35, 0.75], [1.2, 2.3]]; this.folk.forEach((f, i) => { const [x, z] = O[i], c = 0.08 + 0.15 * abs(sin(ms / 210 + i * 0.5)); this.put(f, x0 + x, 0, z, PI + z * 0.12, this.rest(f, ms, { S: [0.46, 1.14, -c], H: [0.46, 1.14, c], hp: -0.14, hy: 0.06 * sin(ms / 800 + i), y: 0.03 * abs(sin(ms / 420 + i)) }, i)); }); }
  dancer_dance(s, q, ms) { this.crowd(ms); const r = -ms / 620; this.put(this.kid, 0.15 + 0.35 * sin(ms / 900), this.place.deck, 0.5 * cos(ms / 900), r, this.twirl(ms, this.kid)); this.set = { near: [1.4, 2.6, 0, '#ffc98a', 14] }; return [V(7.6, 2.35, 2.9), V(0.4, 1.5, 0), V(6.3, 2.05, 2.1), V(0.3, 1.45, 0)]; }
  dancer_behind(s, q, ms) {
    this.crowd(ms); this.put(this.kid, -0.1, this.place.deck, -0.15 + 0.15 * sin(ms / 900), -ms / 620, this.twirl(ms, this.kid)); for (let i = 0; i < 6; i++) { const x = 13.5 + (i % 3) * 1.1 - s * 0.0011, z = -3.1 + i * 1.22; this.beast(i, x, z, PI, ms * 0.6); } this.set = { near: [1.4, 2.6, 0, '#ffc98a', 11], rear: [10.5 - s * 0.0008, 1.2, 0.3, 15 * at(s, 700, 2600)] };
    return [V(-3.1, 2.55, 1.15), V(5.4, 1.25, -0.1), V(-2.5, 2.35, 0.85), V(6.2, 1.2, 0)];
  }
  dancer_off(s, q, ms) {
    const d = s * 0.00125, x = 2.6 + d; this.carry(x, 0.2, 0, d, ms, 1); this.folk.forEach((f, i) => { const v = s * (0.0024 + 0.0004 * (i % 3)), side = i % 2 ? 1 : -1, px = 3.2 + (i % 4) * 1.4, pz = side * (1.0 + 0.2 * i + v * 0.28), r = -side * 0.3; this.put(f, px + v * 0.9, 0, pz, r, { ...this.rest(f, ms, {}, i), ...stride(s / 75 + i, 1.1), S: [0.24, 1.5 + 0.1 * sin(s / 90 + i), -0.4], H: [0.24, 1.5 - 0.1 * sin(s / 90 + i), 0.4] }); });
    for (let i = 0; i < 4; i++) this.beast(i, 1.0 - i * 0.9 + s * 0.0012, (i % 2 ? 1 : -1) * (2.3 + 0.5 * i), 0.1, ms); return [V(x - 3.7, 2.0, 2.3), V(x + 0.1, 1.5, 0.35), V(x - 3.1, 1.85, 2.0), V(x + 0.1, 1.5, 0.4)];
  }
  dancer_empty(s, q, ms) { if (this.rose) { this.rose.visible = true; this.rose.position.set(0.5, this.place.deck + 0.09, 0.25); this.rose.rotation.set(0.2, 0.5, 0.35); } this.set = { near: [0.9, 1.7, 0.5, '#ffb070', 5] }; return [V(3.6, 1.6, 2.2), V(0.1, 1.05, 0.1), V(2.9, 1.45, 1.75), V(0.35, 0.95, 0.2)]; }
  dancer_now(s, q, ms) { const y = this.you, M = y.model.moves, L = [M.sweep, M.slip, M.finale, M.swap], n = L.reduce((a, m) => a + m.len + 90, 0); let d = (ms * 0.5) % n, i = 0; while (d > L[i].len + 90) d -= L[i++].len + 90; this.put(y, 0.2 + 0.2 * sin(ms / 900), this.place.deck, 0.2 * cos(ms / 900), -s / 850, mix(poseAt(y.model.rest, L[i], min(d, L[i].len)), poseAt(y.model.rest, L[(i + 1) % 4], 0), at(d, L[i].len - 40, L[i].len + 90))); const a = -0.5 + 0.7 * q; return [V(5.6 * cos(a), 2.0, 5.6 * sin(-a)), V(0.1, 1.75, 0), V(5.0 * cos(a), 1.8, 5.0 * sin(-a)), V(0.1, 1.75, 0)]; }

  // The dream: he stands there as you knew him. Then he burns away from the feet up, and what is left wears his crown.
  vision(s, q, ms) {
    const m = this.man, k = this.king, b = clamp((s - 1200) / 1700, 0, 1), up = at(s, 2700, 3600), w = sin(ms / 640), talk = at(s, 3000, 3300) * (1 - at(s, this.len - 1300, this.len - 900)) * abs(sin(ms / 110)), p = { ...m.model.rest, S: [0.44, 0.86 + 0.006 * w, -0.42], hp: lerp(0.3, -0.04, up), lean: 0.06 - 0.05 * up };
    m.root.scale.setScalar(1); if (b < 1) { this.put(m, 0, 0, 0, 0, p); m.root.updateMatrixWorld(true); this.burn.userData.u.inv.value.copy(m.root.matrixWorld).invert(); } this.burn.userData.u.burn.value = b; if (b > 0.04) { this.put(k, 0, 0, 0, 0, { ...k.model.rest, ...p, H: [0.18, 0.8, 0.46], jaw2: k.model.rest.jaw2 && [0, -talk, 0, 0, 0, -3 - 13 * talk, 1, 1, 1] }); k.root.scale.setScalar(b < 1 ? 0.985 : 1); }
    for (const e of this.eyes) { e.scale.setScalar(0.28 + 0.5 * at(s, 2500, 2800) * (1 - at(s, 2800, 3800))); e.material.opacity = at(s, 2300, 2700); } this.set = { near: [2.2, 2.2, 0.8, '#b58cff', 18 * at(s, 2300, 2800)] };
    return [V(8.4, 1.15, 1.5), V(0, 1.75, 0), V(5.5, 0.95, 1.0), V(0, 2.15, 0)];
  }
  gate(s, q, ms) {
    const y = this.you, go = max(0, ms - (this.t.dark - 1000)), w0 = min(s, 1500), x = GATE + 6.4 - w0 * 0.0011 - go * 0.0013, walk = s < 1500 || go > 0, st = at(s, 1400, 1650) * (1 - at(go, 0, 200)); let p = walk || st < 1 ? this.move(y, 'walk', ms * 0.42) : null; const i = this.move(y, 'idle', ms, { hp: -0.12 }); this.put(y, x, 0, 0, PI, p ? mix(p, i, st) : i); this.gateLight.intensity = 7 * at(s, 700, 2400) * (1 + 0.12 * sin(ms / 110));
    this.set = { focus: V(GATE + 5, 0, 0) }; return [V(GATE + 12.4, 1.75, 3.0), V(GATE, 3.5, 0), V(GATE + 8.6, 1.35, 1.5), V(GATE, 2.3, 0)];
  }
  // How much of the place burns in this picture.
  blaze(id, s, burnt) { if (id === 'vision' || id === 'gate' || this.id === 'necro' || id === 'post' || id === 'home' || id === 'dance' || id === 'behind' || id === 'now' || id === 'one') return 0; if (id === 'touch') return 0; if (id === 'spread') return 0.15 + 0.85 * at(s, 0, this.len * 0.85); if (id === 'toll') return 0.55; if (this.id === 'tamer') return 0; return burnt ? (id === 'empty' ? 0.8 : 0.45) : id === 'out' ? 1 : 0.95; }
  picture(id) { return this[id === 'vision' || id === 'gate' ? id : this.id + '_' + id]; }
  // Into and out of the dream it goes through white and black instead.
  fade(i) { return ['vision', 'gate'].includes(this.cuts[i][0]) ? 0 : 650; }
  // What is there at all in this picture.
  dress(id, mood, burnt) {
    this.man.bone.itemR.visible = true; for (const o of [this.coin, this.rose, ...(this.ice || [])]) if (o) o.visible = false; const own = id !== 'vision' && id !== 'gate', P = this.place, under = mood === 'below';
    for (const o of [this.shrine, this.cold, this.camp]) if (o) (o.root || o).visible = own && !(o === this.camp && !['home', 'door'].includes(id)) && !(o === this.shrine && id === 'now'); if (this.wave) this.wave.root.visible = id === 'touch'; if (this.cell) this.cell.root.visible = under; if (this.leaves) for (const l of this.leaves) l.visible = own; this.burn.userData.u.burn.value = 0;
    P.root.visible = own && !under; P.set(burnt, burnt ? (id === 'now' && this.id === 'dancer' ? 0.5 : 0.8) : mood === 'raid' ? 0.2 : 0); if (this.id === 'necro') { P.left.visible = id === 'now'; P.whole.visible = false; } this.hall.visible = id === 'vision'; this.peak.visible = id === 'gate' || this.id === 'knight' && own; this.trees.visible = this.way.visible = id === 'gate' || id === 'climb'; this.earth.visible = id !== 'vision' && !under; this.earth.material.map = burnt && own ? this.ash : this.green; this.gateLight.intensity = 0;
  }
  veils(ms) {
    const t = this.t, white = (w, d1, d2) => ['#e8f0ff', ms < w ? at(ms, w - d1, w) : 1 - at(ms, w, w + d2)]; return [['#000', 1 - at(ms, 0, 1100)], white(t.vision, 700, 1100), ['#000', ms < t.gate ? at(ms, t.gate - 600, t.gate) : 1 - at(ms, t.gate, t.gate + 800)], ['#000', at(ms, t.dark - 200, t.dark + 1000)]].sort((a, b) => b[1] - a[1])[0];
  }
}
