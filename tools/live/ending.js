// What you get if you take Satan's offer: the promise comes true, and it is the worst thing that could happen.
// Four steps, all worked out from the time alone: a golden moment (gift), the haze lifts and you see the price (reveal),
// you try to do something about it and can't (tries), and the place from above, for good (last). Part of finale.js.
import * as T from 'three';
import { PX, Figure, poseAt } from './rig.js';
import { V, lerp, at, rnd, part, still, flame } from './throne.js';
import { burning, paint, fireMat, ruin, mix, J } from './finale.js';
const { PI, sin, cos, max, min, abs } = Math;

// One of the townspeople: the old King's body without his crown and cloak, smaller, in plain clothes.
export const FOLK = [['#8a5a3a', '#6e4630', '#4a2f22', '#c9a76a', 0, 1], ['#4f6d8a', '#3d566e', '#2b3d50', '#d8d0c0', 1, 0], ['#7a3f4a', '#61303a', '#452029', '#e0c070', 2, 0], ['#5f7a4a', '#4b613a', '#364629', '#b99a62', 3, 1], ['#8a7448', '#6e5c38', '#4d4027', '#7a5a3a', 1, 1], ['#6a5a86', '#53466b', '#3b314e', '#d8c8a0', 0, 0], ['#a0683a', '#80522d', '#5a391f', '#e6d6b0', 2, 1]];
export function villager([v, V, u, trim, hair, man], i) {
  const H = [['#5b3d2c', '#3f2a21', '#7f5a40'], ['#b98a4a', '#94693a', '#d2a862'], ['#33262b', '#241a1f', '#473740'], ['#9a9298', '#7b747c', '#b5adb2']][hair], k = window.CUBE_MODELS.king_man6, five = window.CUBE_MODELS.king_man5, pal = { ...k.pal, v, V, u, U: V, x: u, X: u, y: trim, Y: trim, f: trim, F: trim, n: H[0], N: H[1], M: H[2], L: H[0], j: k.pal.h };
  const g = new Figure(k.kind, k.dim, k.joints); g.model = k; for (const p of k.parts) { if (/^(crown|collar|cape|sceptre|orb|beam|shade|souls)/.test(p.id)) continue; const q = p.id === 'jaw' && !man ? five.parts.find(o => o.id === 'jaw') : p; g.build(q, pal); }
  g.root.scale.setScalar(0.5 + rnd(i, 60) * 0.06 - (man ? 0 : 0.03)); return g;
}
const heap = () => still([part('gold', 48, 26, 48, (x, y, z) => { const r = Math.hypot(x - 23.5, z - 23.5), t = 24 - r * 1.05 + 3 * rnd(x >> 1, z >> 1, 3); return y > t || r > 23 ? 0 : rnd(x, y, z) < 0.12 ? 'H' : rnd(x, y, z, 2) < 0.3 ? 'g' : rnd(x >> 1, y, z >> 1, 4) < 0.015 ? '!' : 'G'; })]);
// Where the people stand: round you, a gap towards the camera.
const RING = [[-1.5, -1.3], [-2.2, 0.2], [-1.3, 1.7], [-0.1, -2.1], [-3.0, -1.1], [-2.7, 1.5], [1.3, -2.2]];
const GOLD = new T.Color('#f2bd78'), RED = new T.Color('#6e1a1c');

export class Ending {
  constructor(stage, hero, far) {
    const G = (this.root = new T.Group()), add = (o, x = 0, y = 0, z = 0, r = 0) => (o.position.set(x, y, z), (o.rotation.y = r), G.add(o), o); G.position.z = far; stage.scene.add(G); this.hero = hero; this.far = far;
    const earth = new T.Mesh(new T.PlaneGeometry(120, 120), new T.MeshLambertMaterial({ color: '#4a3436' })); earth.rotation.x = -PI / 2; earth.receiveShadow = true; G.add(earth);
    // The haze has a wall, or the far end of the ground would show as a line.
    this.haze = add(new T.Mesh(new T.SphereGeometry(13, 20, 12), new T.MeshBasicMaterial({ color: GOLD, side: T.BackSide, fog: false })));
    const B = (this.back = new T.Group()), behind = (...a) => { const o = add(...a); B.add(o); return o; }; G.add(B);
    const R = [0, 1, 2, 3].map(ruin); [[-7, -5, 0.3], [-10, 3.4, 1.4], [-3, -9.5, -0.2], [-13, -2.5, 0.9], [-9, -11, 0.5], [3.4, -8.4, 0.2], [-15, -8, 0], [-5.5, 7, 2], [9.5, -7, 1], [12, -1, 0.4]].forEach(([x, z, r], i) => behind(R[i % 4].clone(), x, 0, z, r).scale.set(1.5, 1.6 + rnd(i, 30) * 0.6, 1.5));
    // The old hero's statue still stands.
    const base = behind(still([part('b', 36, 20, 36, (x, y, z) => { const g = y > 16 || y < 3 ? 0 : 2; return x < g || z < g || x > 35 - g || z > 35 - g ? 0 : rnd(x >> 1, y >> 1, z >> 1) < 0.2 ? 'k' : 'a'; })], { a: '#5b5156', k: '#4a4146' }), -5.2, 0, -1.6), st = stage.figure('king_man6'); st.root.scale.setScalar(1.15); paint(st.root, burning(1)); for (const b of ['beams', 'shades', 'souls']) st.bone[b] && (st.bone[b].visible = false); st.pose({ ...st.model.rest, S: [0.36, 0.8, -0.42] }); base.add(st.root); st.root.position.y = 20 * PX;
    this.fires = [...Array(12)].map((_, i) => { const f = flame(i + 200); paint(f, fireMat); add(f, -14 + rnd(i, 31) * 24, 0, -12 + rnd(i, 32) * 7); return { f, s: 1 + rnd(i, 33) * 1.6, p: i }; });
    this.you = stage.figure(hero); G.add(this.you.root);
    const pack = (id, n) => (this.pack = [...Array(n)].map((_, i) => { const f = stage.figure(id); G.add(f.root); return f; }));
    this.pack = [];
    this.folk = ['knight', 'pyro', 'necro', 'dancer'].includes(hero) ? FOLK.map((q, i) => { const g = villager(q, i), m = burning(); paint(g.root, m); m.userData.u.y1.value = 3.1; G.add(g.root); return { g, u: m.userData.u }; }) : [];
    if (hero === 'necro') pack('thrall', 7);
    if (hero === 'tamer') pack('hound', 6);
    if (hero === 'berserker') { pack('satan', 1); add(this.pack[0].root, -2.9, 0, -0.2); }
    if (hero === 'rogue') { const h = heap(); [[-1.9, 1.7, 1.2], [-1.6, -2.4, 1.5], [1.6, -2.5, 1.0], [-3, -4.4, 1.7], [2.4, 1.2, 0.55], [-3.4, 0.4, 1.3], [0.2, 2.6, 0.8]].forEach(([x, z, s]) => add(h.clone(), x, 0, z, x).scale.setScalar(s)); }
    // The Mage's own fire.
    this.ring = hero === 'pyro' ? [...Array(10)].map((_, i) => { const f = flame(i + 300), a = 1.45 + (i / 9) * 4.5; paint(f, fireMat); add(f, -0.6 + cos(a) * 3.9, 0, sin(a) * 3.9); return { f, p: i }; }) : [];
    const sun = (this.sun = new T.SpotLight('#ff8a5a', 150, 60, 1.3, 1, 1.1)); sun.position.set(9, 10, 8); sun.target.position.set(-1, 0.5, 0); G.add(sun, sun.target);
    this.warm = new T.PointLight('#ffc070', 0, 14, 1.2); this.warm.position.set(3, 3.4, 2.6); G.add(this.warm); G.visible = false;
  }
  // ms on the clock of the offer; t: town, reveal, tries, last, dark, over. Returns [colour of the air, how clear it is].
  draw(ms, t, flick) {
    const H = this.hero, y = this.you, M = y.model.moves, rest = y.model.rest, clear = at(ms, t.reveal, t.reveal + 1500), since = ms - t.reveal, go = ms - t.tries, w = sin(ms / 640);
    for (const f of this.fires) flick(f.f, f.s * clear, f.p, ms);
    this.sun.color.set('#ffcf90').lerp(new T.Color('#ff8a5a'), clear); this.warm.intensity = 30 * (1 - clear);
    this.haze.visible = !clear; this.back.visible = clear > 0; // in the haze not even an outline of it
    // You.
    const play = (m, rate = 1, gap = 0) => { const d = ((ms - t.town) * rate) % (m.len + gap); return poseAt(rest, m, min(d, m.len)); }, sad = at(ms, t.tries + 1600, t.tries + 3000), bow = (p, k) => (typeof p.hp === 'number' ? { ...p, hp: p.hp + 0.42 * k, lean: (p.lean || 0) + 0.12 * k } : p);
    let p = poseAt(rest, M.idle, ms), x = 0, z = 0, r = -0.25;
    if (H === 'knight') {
      // You look round for anyone at all.
      if (go < 0) p = mix(p, { S: [0.08, 1.72, -0.34], sd: [0.06, 1, -0.04], hp: -0.18, lean: -0.05 }, at(ms, t.town + 300, t.town + 800) * (1 - at(since, 300, 1300)));
      r = -0.25 - 1.5 * at(go, 0, 700) + 2.9 * at(go, 1500, 2500) - 1.2 * at(go, 3300, 4100); p = bow(p, at(go, 3800, 5000));
    } else if (H === 'rogue') { r = -0.25 + 1.1 * at(go, 0, 800) - 1.7 * at(go, 1500, 2400); p = bow(p, at(go, 2600, 3900)); }
    else if (H === 'pyro') { if (go < 2600) p = play(go < 0 ? M.ball : M.missile, 0.8, go < 0 ? 900 : 300); p = bow(p, at(go, 2600, 3800)); }
    else if (H === 'berserker') { r = PI; x = -0.95 * at(go, 0, 350); if (go > 350) p = poseAt(rest, M.attack, min(M.attack.len, (go - 350) % 760)); else if (go > 0) p = poseAt(rest, M.walk, ms); }
    else if (H === 'necro') { if (go > 200 && go < 2600) p = play(M.raise, 0.5, 300); r = -0.25 - 0.9 * at(go, 0, 600); p = bow(p, at(go, 2900, 4100)); }
    else if (H === 'tamer') {
      if (go < 0) r = -0.25 + 2.6 * at(since, 700, 1300);
      else { const a = this.run(go), b = at(go, 0, 500); x = cos(a) * 2.7 * b; z = sin(a) * 2.7 * b; r = -a - PI / 2; p = poseAt(rest, M.walk, ms * 1.15); }
    } else if (H === 'dancer') { const L = [M.sweep, M.slip, M.finale, M.swap], n = L.reduce((a, m) => a + m.len + 60, 0); let d = ((ms - t.town) * 0.72) % n, i = 0; while (d > L[i].len + 60) d -= L[i++].len + 60; p = poseAt(rest, L[i], min(d, L[i].len)); r = -0.25 - ((ms - t.town) / 2600) * PI; x = 0.3 * sin(ms / 900); z = 0.3 * cos(ms / 900); }
    y.root.position.set(x, 0, z); y.root.rotation.set(0, r, 0); y.pose(p);
    // The people: glad, and then ash, bones or stone.
    this.folk.forEach(({ g, u }, i) => {
      const [px, pz] = RING[i], F = g.model.rest, b = abs(sin(ms / 170 + i * 1.3)), glad = (H === 'dancer' ? 0 : 1) * at(ms, t.town + 200 + i * 90, t.town + 700 + i * 90) * (1 - at(since, -100, 300)), q = (since - 250 - i * 190) / 1500, hard = H === 'dancer' ? at(since, i * 130, 500 + i * 130) : 0, still = 1 - hard;
      let p = { ...F, lean: 0.03, hy: 0.2 * sin(ms / 1400 + i * 2) * still, S: [0.2, 0.74, -0.36], H: [0.2, 0.74, 0.36], noShield: 1 };
      p = mix(p, { S: [0.1, 1.72 + 0.1 * b, -0.5], H: [0.1, 1.72 + 0.1 * (1 - b), 0.5], hp: -0.16 }, glad);
      // The Dancer's crowd claps.
      if (H === 'dancer') { const c = 0.1 + 0.16 * abs(sin(ms / 150 + i * 0.4)) * still; p = { ...p, S: [0.46, 1.16, -c], H: [0.46, 1.16, c] }; }
      g.root.position.set(px, 0.13 * b * glad, pz); g.root.rotation.y = Math.atan2(pz, -px); g.pose(p); g.root.updateMatrixWorld(true); u.inv.value.copy(g.root.matrixWorld).invert(); u.grey.value = hard; u.burn.value = H === 'dancer' ? 0 : min(1, max(0, q)); g.root.visible = H === 'dancer' || q < 1;
    });
    const walk = (f, i, pace) => f.pose(poseAt(f.model.rest, f.model.moves.walk, ms * pace + i * 170)), idle = (f, i) => f.pose(poseAt(f.model.rest, f.model.moves.idle, ms + i * 170));
    this.pack.forEach((f, i) => {
      const o = f.root;
      if (H === 'necro') { // What is left of them gets up where they stood, and goes to work: round and round.
        const [px, pz] = RING[i], up = at(since, 500 + i * 190, 1700 + i * 190), a0 = Math.atan2(pz, px), R0 = Math.hypot(px, pz), g = max(0, go + 1200), k = at(g, 0, 1500), a = a0 + g * 0.0003 * k, rr = lerp(R0, 2.2 + (i % 2) * 0.7, k); o.visible = up > 0; o.position.set(cos(a) * rr, -1.2 * (1 - up), sin(a) * rr); o.rotation.y = lerp(Math.atan2(pz, -px), -a - PI / 2, k); if (g > 0) walk(f, i, 1); else idle(f, i);
      } else if (H === 'tamer') {
        const a0 = 2.1 + i * 0.75, px = cos(a0) * (1.9 + (i % 2) * 0.6), pz = sin(a0) * (1.9 + (i % 2) * 0.6);
        if (go < 0) { const look = at(since, 200 + i * 90, 700 + i * 90); o.position.set(px, 0, pz); o.rotation.y = lerp(-0.25, Math.atan2(pz, -px), look); idle(f, i); }
        else { const a = this.run(go) - 0.62 - i * 0.24, b = at(go, 0, 700), rr = 2.7 + ((i % 3) - 1) * 0.42; o.position.set(lerp(px, cos(a) * rr, b), 0, lerp(pz, sin(a) * rr, b)); o.rotation.y = -a - PI / 2; walk(f, i, 1.5); }
      } else { // Satan lets the Berserker swing.
        const F = f.model.rest; f.pose({ ...F, lean: 0.03 + 0.012 * w, S: [0.16, 0.73 + 0.012 * w, -0.62], H: mix({ H: [0.16, 0.73, 0.62] }, { H: [0.62, 1.02, 0.1] }, 1 - at(since, 300, 1000)).H, hp: 0.24, wingL: J({ ry: -62, rx: -2 * w }), wingR: J({ ry: 62, rx: 2 * w }), tail: J({ ry: 9 * w }), blaze: J({ s: 1 + 0.07 * sin(ms / 60) }) });
      }
    });
    for (const { f, p } of this.ring) flick(f, 1.7 * at(ms, t.town + 500 + p * 60, t.town + 1300 + p * 60) * (1 - 0.55 * at(go, 2600, 3800)), p, ms);
    return [GOLD.clone().lerp(RED, clear), clear];
  }
  run(go) { return 0.4 - go * 0.00125; }
  // Close and golden; then wide; then you; then from above, further and further away.
  shot(ms, t) {
    const H = this.hero, q = (a, b) => max(0, min(1, (ms - a) / (b - a))); let a, l;
    if (ms < t.reveal) { const k = q(t.town, t.reveal); a = H === 'berserker' ? V(3.9 - 0.3 * k, 1.5, 3.0) : V(3.9 - 0.4 * k, 1.35, 1.9 - 0.3 * k); l = H === 'berserker' ? V(-1.5, 1.95, 0) : V(-0.5, 1.15, -0.1); }
    else if (ms < t.tries) { const k = q(t.reveal, t.tries); a = V(lerp(4.4, 5.9, k), lerp(1.5, 2.3, k), lerp(3.2, 4.8, k)); l = V(-1.6, lerp(1.5, 1.75, k), -0.7); }
    else if (ms < t.last) { const k = q(t.tries, t.last); a = H === 'tamer' ? V(5.6, 2.7, 4.6) : H === 'berserker' ? V(1.5 + 0.4 * k, 1.8, 5.0) : H === 'necro' || H === 'dancer' ? V(4.5 - 0.5 * k, 1.8, 3.2) : V(3.4 - 0.6 * k, 1.5, 2.3 - 0.3 * k); l = H === 'tamer' ? V(-0.2, 0.8, 0) : H === 'berserker' ? V(-1.7, 1.55, 0) : V(-0.2, 1.05, 0); }
    else { const k = q(t.last, t.dark + 900); a = V(lerp(5.2, 8.6, k), lerp(4.2, 9.2, k), lerp(5.0, 8.4, k)); l = V(-0.6, H === 'berserker' ? 1.5 : 0.6, -0.4); }
    a.z += this.far; l.z += this.far; return [a, l];
  }
}
