// What you get if you take Satan's offer: the promise comes true, and it is the worst thing that could happen.
// Five pictures in the hero's own place (places.js): the gift, golden; the haze lifts (price); you try to do something
// about it and can't (tries); the place from above, for good (last). Part of finale.js, whose clock it runs on.
import * as T from 'three';
import { PX, poseAt } from './rig.js';
import { V, lerp, at, rnd, part, still, dot } from './throne.js';
import { burning, paint, mix, J } from './finale.js';
import { Fire, shrine, leaf } from './places.js';
import { Story, LIGHT, face } from './story.js';
import { KID, kid, dog, stride } from './cast.js';
const { PI, sin, cos, max, min, abs, hypot } = Math;

const heap = () => still([part('gold', 48, 26, 48, (x, y, z) => { const r = Math.hypot(x - 23.5, z - 23.5), t = 24 - r * 1.05 + 3 * rnd(x >> 1, z >> 1, 3); return y > t || r > 23 ? 0 : rnd(x, y, z) < 0.12 ? 'H' : rnd(x, y, z, 2) < 0.3 ? 'g' : rnd(x >> 1, y, z >> 1, 4) < 0.015 ? '!' : 'G'; })]);
const SWAP = 800, HAZE = 2300; // the haze is thickest, and gone, this long after it began to move
const C = new T.Color();
const LOST = { pyro: 'cold', necro: 'pale' };
// Where the people stand: round you, a gap towards the camera.
const RING = [[-1.5, -1.5], [-2.1, 0.3], [-1.2, 1.9], [0.1, -2.3], [-2.9, -1.2], [-2.8, 1.6], [1.5, -2.5]];

export class Ending extends Story {
  // stage: the finale, whose screen it borrows. t: its clock (town, reveal, tries, last, dark, over).
  constructor(stage, hero, t) {
    super(stage, hero, ['gold', LOST[hero] || 'lost']); this.t = t; const S = this.scene, lost = LOST[hero] || 'lost', dead = hero === 'necro' || hero === 'tamer' ? 0 : 1; // nothing ever burned there
    this.cuts = [['gift', t.town, t.reveal + SWAP, 'gold', 0], ['price', t.reveal + SWAP, t.tries, lost, dead], ['tries', t.tries, t.last, lost, dead], ['last', t.last, t.over + 500, lost, dead]];
    this.haze = new T.Mesh(new T.SphereGeometry(34, 20, 12), new T.MeshBasicMaterial({ side: T.BackSide, fog: false, transparent: true, depthWrite: false })); this.haze.renderOrder = -1; S.add(this.haze);
    this.you = this.join(this.figure(hero)); const own = f => { const m = burning(); paint(f.root, m); m.userData.u.y1.value = 3.1; f.u = m.userData.u; return f; }, eyes = (f, color, size, at3) => (f.eyes = [-1, 1].map(z => { const e = new T.Sprite(new T.SpriteMaterial({ map: dot(), color, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); e.position.set(at3[0] * PX, at3[1] * PX, z * at3[2] * PX); e.scale.setScalar(size); f.bone.head.add(e); return e; }));
    if (['knight', 'pyro', 'necro', 'dancer'].includes(hero)) this.people(7).forEach(own);
    if (hero === 'knight') this.leaves = [-1, 1].map(s => { const g = new T.Group(); g.add(leaf(16, 32)); g.scale.set(2, 2, 2 * -s); g.position.set(-0.35, 0, s * 1.62); g.rotation.y = s * 1.75; S.add(g); return g; });
    if (hero === 'rogue') {
      const h = heap(); this.gold = new T.Group(); S.add(this.gold); [[-7.3, 1.6, 1.5], [-7.0, 4.9, 1.3], [-4.4, 0.2, 1.1], [-9.0, 3.3, 1.9], [-3.1, 4.9, 0.7], [-6.2, 7.0, 1.4], [-4.7, 6.1, 0.8], [-8.6, -0.7, 1.5], [-2.9, 2.2, 0.45], [-11, 1.0, 1.6]].forEach(([x, z, k], i) => { const o = h.clone(); o.position.set(x, 0, z); o.rotation.y = x * 2; o.scale.setScalar(k); this.gold.add(o); });
      this.bro = own(this.join(kid('brother'))); this.bro.u.y1.value = 1.7; this.hood = this.join(kid('brother')); for (const k in this.hood.mesh) if (!/^hood/.test(k)) this.hood.mesh[k].visible = false;
    }
    if (hero === 'pyro') { this.shrine = shrine(); this.shrine.scale.setScalar(1.15); S.add(this.shrine); this.hands = new Fire([[0, 0, 0, 0.4], [0, 0, 0, 0.4]], { cold: 1, per: 30 }); this.ring = new Fire([...Array(13)].map((_, i) => { const a = 1.25 + (i / 12) * 4.7; return [1.9 + cos(a) * 2.7, 0, sin(a) * 2.7, 0.95 + 0.4 * rnd(i, 5)]; }), { cold: 1, per: 34 }); S.add(this.hands.root, this.ring.root); }
    if (hero === 'berserker') { this.devil = this.join(this.figure('satan')); eyes(this.devil, '#ffb020', 0.2, [9.6, 0.8, 4]); }
    if (hero === 'necro') for (const f of this.folk) eyes(f, '#dff6ff', 0.13, [8.6, 0.9, 3.2]);
    if (hero === 'tamer') { this.dog = own(this.join(dog(this))); eyes(this.dog, '#ff3a20', 0.16, [7, 3, 3]); this.beasts(6, ['hound']); }
  }
  picture(id) { return this[this.id + '_' + id]; }
  fade(i) { return i === 1 ? 0 : i === 3 ? 900 : 700; }
  // The view stands still while the haze lifts, and never quite stops once you are left alone.
  ease(q, id) { return id === 'gift' ? 1 - (1 - q) ** 2 : id === 'price' ? at(q, 0.18, 1) : id === 'last' ? q : 0.45 * at(q, 0, 1) + 0.55 * q; }
  dress(id, mood, burnt) {
    const P = this.place; P.set(burnt, burnt ? 0.8 : 0); this.earth.material.map = burnt ? this.ash : this.green; this.earth.visible = true;
    if (this.id === 'necro') { P.left.visible = true; P.whole.visible = false; } if (this.ring) this.ring.root.visible = this.hands.root.visible = false;
  }
  blaze(id) { return id === 'gift' || this.id === 'necro' || this.id === 'tamer' ? 0 : this.id === 'pyro' ? 1 : this.id === 'dancer' ? 0.35 : 0.55; }
  // The golden haze closes in, and when it opens again everything is different.
  light(k, focus, ms, burnt, fire) {
    super.light(k, focus, ms, burnt, fire); const d = this.since, h = at(d, 0, SWAP - 50) * (1 - at(d, SWAP + 100, HAZE)), c = at(d, SWAP, HAZE - 300), H = this.haze, F = this.scene.fog, G = LIGHT.gold; this.quad.material.uniforms.mist.value = h; H.visible = h > 0 || (d > 0 && c < 1); if (!H.visible) return;
    const w = d < SWAP ? 0 : 1 - c; F.color.lerp(C.set(G.fog[0]), w); F.near = lerp(F.near, 1.5, h); F.far = lerp(F.far, 8.5, h); H.material.color.copy(F.color); H.material.opacity = h; H.position.copy(this.cam.position); this.sun.color.lerp(C.set(G.sun[0]), w); this.sun.intensity = lerp(this.sun.intensity, G.sun[1], w); this.amb.color.lerp(C.set(G.amb[0]), w); this.amb.intensity = lerp(this.amb.intensity, G.amb[1], w);
  }
  // Since the haze began to lift; since you began to try.
  get since() { return this.ms - this.t.reveal; }
  get go() { return this.ms - this.t.tries; }
  draw(ms) { this.ms = ms; super.draw(ms); }
  paintFrame(ms, i) { const was = this.ms; this.ms = ms; super.paintFrame(ms, i); this.ms = was; }
  veils(ms) { const t = this.t; return ms < t.dark ? ['#ffb27a', 1 - at(ms, t.town, t.town + 1500)] : ['#000', at(ms, t.dark, t.dark + 900)]; }

  // ---- what they have in common ----
  bow(p, k) { return { ...p, hp: (typeof p.hp === 'number' ? p.hp : 0) + 0.42 * k, lean: (p.lean || 0) + 0.12 * k }; }
  crumble(f, q) { f.root.updateMatrixWorld(true); f.u.inv.value.copy(f.root.matrixWorld).invert(); f.u.burn.value = max(0, min(1, q)); if (q >= 1) f.root.visible = false; }
  // Glad people round (x, z): arms up, a hop now and then. After the haze: ash, one by one, while they still wave.
  crowd(x, z, more = {}) {
    const ms = this.ms; this.folk.forEach((f, i) => {
      const [a, c] = RING[i], b = abs(sin(ms / 250 + i * 1.3)), q = (this.since - 900 - i * 260) / 1700, glad = at(ms, this.t.town + 100 + i * 90, this.t.town + 700 + i * 90) * (1 - at(this.since, SWAP * 0.6, SWAP * 0.6 + 500));
      const p = mix(this.rest(f, ms, { hy: 0.2 * sin(ms / 1400 + i * 2) }, i), { S: [0.1, 1.62 + 0.12 * b, -0.46], H: [0.1, 1.62 + 0.12 * (1 - b), 0.46], hp: -0.16 }, glad); if (q >= 1) return; this.put(f, x + a, 0.07 * b * glad, z + c, face(x + a, z + c, x, z), { ...p, ...more }); this.crumble(f, q);
    });
  }

  // ---- the Knight: the one who holds the gate, and nobody behind it ----
  knight_you(ms) {
    const y = this.you, go = this.go, up = at(ms, this.t.town + 300, this.t.town + 1000) * (1 - at(this.since, 500, 1900)), call = at(go, 1500, 2000) * (1 - at(go, 3000, 3600)); let p = this.move(y, 'idle', ms);
    p = mix(p, { S: [0.08, 1.72, -0.34], sd: [0.06, 1, -0.04], hp: -0.18, lean: -0.05 }, up); p = mix(p, { H: [0.34, 1.5, 0.2], noShield: 1, hp: -0.2, lean: 0.06 }, call); p = this.bow(p, at(go, 3700, 5000));
    this.put(y, 2.4, 0, 0, 0.1 + PI * at(go, 300, 1400) - 0.7 * at(go, 2200, 2900) + 0.5 * at(go, 3300, 4100), p);
  }
  knight_gift(s, q, ms) { this.knight_you(ms); this.crowd(2.4, 0); return [V(7.6, 1.5, 3.4), V(1.9, 1.4, 0), V(6.9, 1.45, 2.3), V(1.9, 1.4, 0)]; }
  knight_price(s, q, ms) { this.knight_you(ms); this.crowd(2.4, 0); return [V(6.9, 1.45, 2.3), V(1.9, 1.4, 0), V(9.6, 2.1, 2.9), V(1.2, 1.7, -0.1)]; }
  knight_tries(s, q, ms) { this.knight_you(ms); return [V(-3.6, 1.5, 1.35), V(2.3, 1.35, 0), V(-2.3, 1.45, 1.1), V(2.3, 1.3, 0)]; }
  knight_last(s, q, ms) { this.knight_you(ms); return [V(9.5, 4.2, 3.8), V(0.6, 1.0, 0), V(15.5, 11.5, 7.0), V(-2.4, 0.4, 0)]; }

  // ---- the Rogue: enough to buy anyone free ----
  rogue_you(ms) {
    const y = this.you, since = this.since, go = this.go, reach = at(since, 1500, 2300), down = at(go, 300, 1500), w = sin(ms / 640);
    let p = this.rest(y, ms, { ...y.model.rest, hp: 0.3, S: [0.3, 0.86, -0.34], H: [0.34, 0.9, 0.3] }); p = mix(p, { S: [0.56, 0.9, -0.2], H: [0.56, 0.9, 0.2], lean: 0.16 }, reach); p = mix(p, { dip: 0.34, lean: 0.34, hp: 0.42 + 0.012 * w, S: [0.5, 0.72, -0.12], H: [0.5, 0.72, 0.12], fS: [0.24, 0, -0.14], fH: [-0.28, 0.02, 0.12], toe: [0, -0.7] }, down);
    this.put(y, -6.05, 0, 3.1, 0.15, p); y.bone.itemR.visible = y.bone.itemL.visible = false; y.root.updateMatrixWorld(true);
    // His brother, as he was. Then only the hood.
    const b = this.bro, k = abs(sin(ms / 290)), glad = at(ms, this.t.town + 500, this.t.town + 1100) * (1 - at(since, 900, 1500)), gone = (since - 1500) / 2000; if (gone < 1) { this.put(b, -4.75, 0.08 * k * glad, 2.95, -1.95, this.rest(b, ms, { hp: -0.3, S: [0.24, lerp(0.85, 1.45 + 0.1 * k, glad), -0.36], H: [0.24, lerp(0.85, 1.45 + 0.1 * (1 - k), glad), 0.36] }, 2)); this.crumble(b, gone); }
    if (gone > 0.55) { const h = this.hood, f = at(gone, 0.55, 1.05), lift = at(go, 900, 1900), R = y.bone.Rhand.getWorldPosition(V(0, 0, 0)), L = y.bone.Lhand.getWorldPosition(V(0, 0, 0)).lerp(R, 0.5); h.root.scale.setScalar(KID * 0.84); this.put(h, 0, 0, 0, -1.95 + 0.75 * lift, { ...h.model.rest, hp: 0.3 * f }); h.root.position.set(lerp(-4.75, L.x + 0.1, lift), lerp(lerp(0, -0.66, f * f), L.y - 0.7, lift), lerp(2.95, L.z, lift)); }
  }
  rogue_gift(s, q, ms) { this.rogue_you(ms); return [V(-1.6, 1.5, 7.6), V(-5.5, 1.0, 3.0), V(-2.3, 1.35, 6.4), V(-5.4, 1.0, 3.0)]; }
  rogue_price(s, q, ms) { this.rogue_you(ms); this.set = { near: [-4.0, 1.9, 4.6, '#ffe6b8', 7 * at(this.since, SWAP, HAZE)] }; return [V(-2.3, 1.35, 6.4), V(-5.4, 1.0, 3.0), V(-1.9, 1.7, 7.6), V(-5.6, 1.1, 2.6)]; }
  rogue_tries(s, q, ms) { this.rogue_you(ms); this.set = { near: [-4.0, 1.9, 4.6, '#ffe6b8', 7] }; return [V(-2.5, 1.0, 4.5), V(-5.7, 0.95, 3.05), V(-3.2, 0.95, 4.0), V(-5.7, 0.85, 3.05)]; }
  rogue_last(s, q, ms) { this.rogue_you(ms); return [V(-0.5, 4.6, 8.2), V(-6, 0.5, 2.9), V(4.5, 12.5, 12.5), V(-7.4, 0.2, 2.2)]; }

  // ---- the Mage: every fire in the world ----
  pyro_you(ms) {
    const y = this.you, go = this.go, up = at(ms, this.t.town + 200, this.t.town + 1300) * (1 - at(this.since, 900, 2200)), push = at(go, 300, 800) * (1 - at(go, 2900, 3800)), j = 0.02 * sin(ms / 31) * push; let p = this.move(y, 'idle', ms, { noShield: 1 });
    p = mix(p, { S: [0.22, 1.5, -0.56], H: [0.22, 1.5, 0.56], hp: -0.2, lean: -0.06 }, up); p = mix(p, { S: [0.56 + j, 1.1, -0.3], H: [0.56 - j, 1.1, 0.3], hp: 0.05, lean: 0.14 }, push); p = this.bow(p, at(go, 3000, 4200));
    this.put(y, 1.9, 0, 0, 0.25 + 1.3 * at(go, 0, 700) - 2.0 * at(go, 1500, 2400), p); y.bone.itemR.visible = y.bone.itemL.visible = false; y.root.updateMatrixWorld(true);
    const H = this.hands, a = this.since < 1900 ? up : push * 0.0; H.root.visible = a > 0.02; ['Rhand', 'Lhand'].forEach((b, i) => { const v = y.bone[b].getWorldPosition(V(0, 0, 0)); H.spots[i][0] = v.x; H.spots[i][1] = v.y + 0.05; H.spots[i][2] = v.z; }); if (a > 0.02) H.draw(ms, () => a, 0);
    // It does not stop. Whatever you throw at it only makes it grow.
    const r = at(this.since, 1100, 3200); this.ring.root.visible = r > 0; if (r) this.ring.draw(ms, i => at(r, i / 20, i / 20 + 0.35) * (0.8 + 0.35 * at(go, 800 + i * 60, 2400 + i * 60)), 0.05);
  }
  pyro_gift(s, q, ms) { this.pyro_you(ms); this.crowd(1.9, 0); this.set = { near: [2.6, 1.9, 0.2, '#8f9aff', 16] }; return [V(7.4, 1.4, 3.2), V(1.2, 1.6, 0), V(6.5, 1.3, 2.3), V(1.2, 1.55, 0)]; }
  pyro_price(s, q, ms) { this.pyro_you(ms); this.crowd(1.9, 0); this.set = { near: [2.6, 1.6, 1.2, '#8f9aff', 20] }; return [V(6.5, 1.3, 2.3), V(1.2, 1.55, 0), V(10.4, 1.7, 2.9), V(-1.5, 3.1, 0)]; }
  pyro_tries(s, q, ms) { this.pyro_you(ms); this.set = { near: [3.0, 1.8, 0.8, '#a6b0ff', 20] }; return [V(6.6, 1.4, 2.4), V(1.9, 1.3, 0), V(5.9, 1.35, 2.0), V(1.9, 1.3, 0)]; }
  pyro_last(s, q, ms) { this.pyro_you(ms); return [V(10.5, 5, 4.0), V(0.4, 1.2, 0), V(17, 14, 7.5), V(-2.4, 1.4, 0)]; }

  // ---- the Berserker: the one who burned your home ----
  berserker_both(ms) {
    const y = this.you, d = this.devil, go = this.go, w = sin(ms / 640), F = d.model.rest, n = (go - 420) % 800, hit = go > 420 ? max(0, 1 - abs(n - 300) / 150) : 0; let p = this.move(y, 'idle', ms); const run = at(go, 0, 420);
    const len = y.model.moves.attack.len; if (go > 420) p = mix(this.move(y, 'attack', min(len, n)), p, max(at(n, len - 90, len + 110), 1 - at(n, 0, 90))); else if (go > 0) p = this.move(y, 'walk', ms); else p = mix(p, { S: [0.6, 1.12, -0.12] }, at(ms, this.t.town + 400, this.t.town + 1000) * (1 - at(this.since, 1500, 2100)));
    this.put(y, lerp(1.15, 0.45, run), 0, 0, PI, p);
    const give = 1 - at(this.since, 1500, 2300); this.put(d, -1.5, 0, 0, 0, { ...F, lean: 0.03 + 0.012 * w + 0.02 * hit, S: [0.16, 0.73 + 0.012 * w, -0.62], H: [lerp(0.16, 0.62, give), lerp(0.73, 1.02, give), lerp(0.62, 0.1, give)], hp: 0.24, hy: 0.05 * sin(ms / 1900), wingL: J({ ry: -62, rx: -2 * w }), wingR: J({ ry: 62, rx: 2 * w }), tail: J({ ry: 9 * w }), blaze: J({ s: 1 + 0.07 * sin(ms / 60) }) }); for (const e of d.eyes) e.material.opacity = 0.75 + 0.2 * sin(ms / 90); this.shake = 0.02 * hit;
  }
  berserker_gift(s, q, ms) { this.berserker_both(ms); return [V(8.3, 1.6, 2.2), V(-0.9, 2.15, -0.1), V(7.4, 1.45, 2.0), V(-0.9, 2.15, -0.1)]; }
  berserker_price(s, q, ms) { this.berserker_both(ms); return [V(7.4, 1.45, 2.0), V(-0.9, 2.15, -0.1), V(7.6, 1.2, 2.2), V(-1.1, 2.1, -0.1)]; }
  berserker_tries(s, q, ms) { this.berserker_both(ms); return [V(3.2, 2.9, 6.6), V(-0.8, 1.7, 0), V(2.2, 2.7, 5.9), V(-0.8, 1.75, 0)]; }
  berserker_last(s, q, ms) { this.berserker_both(ms); return [V(6.5, 4.0, 6.2), V(-0.8, 1.2, 0), V(13, 12, 11), V(-1.6, 0.5, 0)]; }

  // ---- the Necromancer: everyone you buried ----
  necro_all(ms) {
    const y = this.you, since = this.since, go = this.go, X = 1.0, Z = 1.0; let p = this.move(y, 'idle', ms, { noShield: 1 }); const open = at(ms, this.t.town + 300, this.t.town + 1200) * (1 - at(since, 1500, 2500)), ask = at(go, 400, 1000) * (1 - at(go, 3000, 3900));
    p = mix(p, { S: [0.36, 1.05, -0.5], H: [0.36, 1.05, 0.5], hp: -0.06 }, open); p = mix(p, { S: [0.5, 1.28, -0.3], H: [0.5, 1.28, 0.3], hp: -0.05, lean: 0.06 }, ask); this.put(y, X, 0, Z, 0.35 + 0.5 * sin(go / 900) * ask, this.bow(p, at(go, 3300, 4600))); y.bone.itemR.visible = y.bone.itemL.visible = false;
    this.folk.forEach((f, i) => {
      // They came back glad. Now they turn away and walk, round and round.
      const [a, c] = RING[i], g = at(since, 500 + i * 120, 1700 + i * 120), walk = max(0, since - 2300), k = at(walk, 0, 1500), A = Math.atan2(c, a) + walk * 0.00021 * at(walk, 0, 2600), R0 = hypot(a, c), R = lerp(R0, 2.35 + (i % 3) * 0.5, k), px = X + cos(A) * R, pz = Z + sin(A) * R, hi = at(ms, this.t.town + 200 + i * 120, this.t.town + 900 + i * 120) * (1 - g), b = abs(sin(ms / 300 + i * 1.3)), st = stride(walk * 0.0021 * R + i * 2, k, 0.25), home = face(px, pz, X, Z), on = -A - PI / 2, turn = ((on - home + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI;
      const still = this.rest(f, ms, { hy: 0.15 * sin(ms / 1400 + i * 2) * (1 - g) }, i); let q = mix(still, { S: [0.3, 1.35 + 0.08 * b, -0.4], H: [0.3, 1.35 + 0.08 * (1 - b), 0.4], hp: -0.1 }, hi); q = { ...q, fS: st.fS, fH: st.fH, dip: st.dip * k, tw: st.tw, hem: st.hem, hp: (q.hp || 0) * (1 - g) + 0.16 * g, lean: 0.05 * k };
      this.put(f, px, 0, pz, home + turn * at(since, 2000 + i * 90, 3300 + i * 90), q); f.u.grey.value = 0.72 * g; f.u.burn.value = 0; for (const e of f.eyes) { e.visible = g > 0; e.material.opacity = 0.9 * g; }
    });
  }
  necro_gift(s, q, ms) { this.necro_all(ms); return [V(6.9, 1.6, 4.6), V(0.5, 1.2, 0.9), V(6.0, 1.45, 3.9), V(0.5, 1.2, 0.9)]; }
  necro_price(s, q, ms) { this.necro_all(ms); return [V(6.0, 1.45, 3.9), V(0.5, 1.2, 0.9), V(6.9, 1.9, 4.9), V(0.5, 1.2, 0.8)]; }
  necro_tries(s, q, ms) { this.necro_all(ms); return [V(6.6, 2.5, 3.9), V(0.9, 1.0, 0.9), V(5.7, 2.3, 3.4), V(0.9, 1.0, 0.9)]; }
  necro_last(s, q, ms) { this.necro_all(ms); return [V(6.6, 4.2, 6.0), V(0.6, 0.7, 0.8), V(10.5, 11.5, 9.5), V(-0.4, 0.2, 0)]; }

  // ---- the Beast tamer: he was a good dog ----
  lap(go) { const w = 0.00078; return [-3.0, 0, 4.45, 0.25 - w * go]; }
  tamer_all(ms) {
    const y = this.you, d = this.dog, since = this.since, go = this.go, w = sin(ms / 640), [cx, cz, R] = this.lap(0), on = at(since, 300, 1700);
    for (const e of d.eyes) { e.visible = on > 0; e.material.opacity = on; } d.u.grey.value = 0.55 * on; d.u.burn.value = 0;
    if (go < 0) {
      const back = at(since, 1500, 2600), up = at(since, 1700, 2700), jump = max(0, 1 - (ms - this.t.town - 200) / 900), px = lerp(2.2, 2.9, back), pet = 0.05 * sin(ms / 210) * (1 - on);
      this.put(d, px + 2.5 * max(0, jump), 0.25 * sin(PI * jump), 0.2, PI, { ...this.move(d, jump > 0 && jump < 1 ? 'walk' : 'idle', ms * (jump > 0 ? 1.6 : 1)) });
      const kneel = { dip: 0.34, lean: 0.24, hp: 0.06 + 0.01 * w, S: [0.5, 0.95 + pet, -0.2], H: [0.52, 0.9, 0.16], fS: [0.26, 0, -0.14], fH: [-0.3, 0.02, 0.12], toe: [0, -0.7] }; this.put(y, 1.05 - 0.45 * up, 0, 0.1, 0, mix(mix(this.move(y, 'idle', ms), kneel, 1 - up), { S: [0.3, 0.9, -0.4], H: [0.3, 1.0, 0.36], lean: -0.1 }, up)); y.bone.itemR.visible = y.bone.itemL.visible = false;
      this.pack.forEach((f, i) => { const x = 5.4 + (i % 3) * 0.95 - 0.7 * up, z = ((i * 2) % 6 - 2.5) * 0.85; f.u.burn.value = 0; this.put(f, x, 0, z, PI + 0.16 * (z > 0 ? 1 : -1), this.move(f, 'idle', ms + i * 170)); }); return;
    }
    // You run. Round and round the hut, and he leads them.
    const run = (f, lag, off, kind, rate) => { const a = this.lap(go)[3] + lag, r = R + off; this.put(f, cx + cos(a) * r, 0, cz + sin(a) * r, -a + PI / 2, this.move(f, kind, ms * rate + lag * 3000)); };
    run(y, 0, 0, 'walk', 1.5); y.bone.itemR.visible = y.bone.itemL.visible = false; run(d, 0.36, 0.1 * sin(ms / 700), 'walk', 1.9); this.pack.forEach((f, i) => { f.u.burn.value = 0; run(f, 0.66 + i * 0.16, ((i % 3) - 1) * 0.45, 'walk', 1.8); });
  }
  tamer_gift(s, q, ms) { this.tamer_all(ms); return [V(4.9, 1.25, 5.9), V(1.9, 0.95, 0.1), V(4.3, 1.15, 4.9), V(1.8, 0.9, 0.1)]; }
  tamer_price(s, q, ms) { this.tamer_all(ms); return [V(4.3, 1.15, 4.9), V(1.8, 0.9, 0.1), V(-1.0, 1.9, 2.2), V(3.3, 0.85, 0.1)]; }
  tamer_tries(s, q, ms) { this.tamer_all(ms); const [cx, cz, R, a] = this.lap(this.go), b = a - lerp(1.0, 0.84, q), c = V(cx + cos(b) * (R + 0.6), 1.25, cz + sin(b) * (R + 0.6)), l = V(cx + cos(a + 0.33) * R, 0.95, cz + sin(a + 0.33) * R); return [c, l, c, l]; }
  tamer_last(s, q, ms) { this.tamer_all(ms); return [V(0.5, 11.5, 5.5), V(-3.6, 0.5, 0.2), V(1.0, 22, 7), V(-3.8, 0.2, 0)]; }

  // ---- the Dancer: that evening again, and the song never stops ----
  dancer_all(ms) {
    const y = this.you, M = y.model.moves, U = this.place.deck, d0 = ms - this.t.town, L = [M.sweep, M.slip, M.finale, M.swap], gap = 120, n = L.reduce((a, m) => a + m.len + gap, 0); let d = (d0 * 0.72) % n, i = 0; while (d > L[i].len + gap) d -= L[i++].len + gap;
    const p = mix(poseAt(y.model.rest, L[i], min(d, L[i].len)), poseAt(y.model.rest, L[(i + 1) % 4], 0), at(d, L[i].len - 40, L[i].len + gap)); this.put(y, 0.1 + 0.3 * sin(d0 / 900), U, 0.35 * sin(d0 / 1300), -d0 / 830, this.bow(p, 0.4 * at(this.go, 1800, 3200)));
    this.folk.forEach((f, i) => {
      const hard = at(this.since, 900 + i * 210, 1700 + i * 210), on = 1 - hard, c = 0.1 + 0.16 * abs(sin(min(ms, this.t.reveal + 900 + i * 210) / 190 + i * 0.4)), x = 3.35 + (i % 2) * 0.95 + 0.25 * rnd(i, 3), z = (i - 3) * 0.86;
      this.put(f, x, 0, z, face(x, z, 0, 0), { ...this.rest(f, ms * on, {}, i), hp: -0.24, S: [0.46, 1.16, -c], H: [0.46, 1.16, c] }); f.u.grey.value = hard; f.u.burn.value = 0;
    });
  }
  dancer_gift(s, q, ms) { this.dancer_all(ms); return [V(7.9, 2.0, 2.9), V(0.3, 1.75, 0), V(7.2, 2.05, 2.1), V(0.3, 1.7, 0)]; }
  dancer_price(s, q, ms) { this.dancer_all(ms); return [V(7.2, 2.05, 2.1), V(0.3, 1.7, 0), V(-2.1, 3.1, 2.6), V(4.2, 1.0, 0)]; }
  dancer_tries(s, q, ms) { this.dancer_all(ms); return [V(4.3, 1.75, 2.0), V(0.1, 1.8, 0), V(3.7, 1.75, 1.6), V(0.1, 1.8, 0)]; }
  dancer_last(s, q, ms) { this.dancer_all(ms); return [V(9.0, 3.4, 3.6), V(0.8, 1.3, 0), V(15.5, 9.5, 6.5), V(1.2, 0.8, 0)]; }
}
