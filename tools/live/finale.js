// After the last fight: the Undead King, a man again, lies down in the fire and burns. Satan climbs out, offers your hero
// what the dreams promised and walks off. Then you choose: take it, or strike him in the back.
// Everything is worked out from the time alone, so a line can be skipped by jumping ahead. The game side is
// src/js/ui/finale.js; the room and the King come from throne.js and king.js.
import * as T from 'three';
import { PX, poseAt, tint } from './rig.js';
import { Scene, V, PAL, lerp, at, rnd, part, stone, still, flame, dot, STEP } from './throne.js';
const { PI, sin, cos, max, min } = Math;
const KX = 8.6, MID = 7, HX = 12.2, HZ = 1.0, DOOR = 25, FAR = 60; // where the King falls, the pit, your hero, the door, the town
const read = s => 1100 + s.length * 62; // how long a line stays
const J = o => [o.x || 0, o.y || 0, o.z || 0, o.rx || 0, o.ry || 0, o.rz || 0, o.s ?? 1, o.s ?? 1, o.sz ?? o.s ?? 1];
const mix = (a, b, q) => { const o = { ...a }; for (const k in b) o[k] = Array.isArray(b[k]) ? b[k].map((v, i) => (Array.isArray(a[k]) ? lerp(a[k][i], v, q) : v)) : typeof b[k] === 'number' && typeof a[k] === 'number' ? lerp(a[k], b[k], q) : b[k]; return o; };

// Blocks that char, glow and fall to ash, from the feet up. Or a statue's stone.
function burning(stoneGrey) {
  const m = new T.MeshLambertMaterial({ vertexColors: true }), u = (m.userData.u = { burn: { value: 0 }, y0: { value: 0 }, y1: { value: 3 }, grey: { value: stoneGrey || 0 }, inv: { value: new T.Matrix4() } });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vb; varying float vy; uniform mat4 inv;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvb = position / ${PX.toFixed(3)} - normal * 0.5; vy = (inv * modelMatrix * vec4(position, 1.0)).y;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vb; varying float vy; uniform float burn, y0, y1, grey; vec3 hot = vec3(0.0);')
      .replace('#include <color_fragment>', `#include <color_fragment>
        if (grey > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.155, 0.175) * (0.45 + 1.3 * sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)))), grey);
        if (burn > 0.0) {
          vec3 b = floor(vb + 0.5); float n = fract(sin(dot(b, vec3(12.99, 78.23, 37.72))) * 43758.55);
          float w = burn * 1.75 - clamp((vy - y0) / (y1 - y0), 0.0, 1.0) - n * 0.3;
          if (w > 0.42) discard;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012, 0.009, 0.012), smoothstep(-0.12, 0.1, w));
          hot = vec3(1.0, 0.26, 0.04) * smoothstep(0.2, 0.4, w) * (0.35 + n) + vec3(0.9, 0.16, 0.02) * smoothstep(-0.12, -0.03, w) * (1.0 - smoothstep(-0.03, 0.08, w)) * step(0.45, n);
        }`)
      .replace('#include <opaque_fragment>', 'outgoingLight += hot;\n#include <opaque_fragment>');
  };
  return m;
}
const paint = (root, m, but = []) => root.traverse(o => { if (o.isMesh && !but.includes(o.userData.id)) o.material = m; });
const fireMat = new T.MeshBasicMaterial({ vertexColors: true, color: new T.Color(1.15, 0.95, 0.85) });

// Pixels on the floor: a pit full of fire (0 to 1 from its middle) and cracks that run out from it.
function ground(kind, n, seed) {
  const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), d = x.createImageData(n, n), set = (i, h, a = 255) => { const v = parseInt(h.slice(1), 16); d.data.set([v >> 16, (v >> 8) & 255, v & 255, a], i * 4); };
  const m = n / 2, rays = [...Array(11)].map((_, i) => ({ a: (i / 11) * 6.283 + rnd(i, seed) * 0.4, l: 0.6 + rnd(i, seed, 1) * 0.4 }));
  if (kind === 'pit') for (let Y = 0; Y < n; Y++) for (let X = 0; X < n; X++) {
    const a = Math.atan2(Y - m, X - m), r = Math.hypot(X - m + 0.5, Y - m + 0.5) / m, e = 0.8 + 0.1 * sin(a * 5 + seed) + 0.07 * sin(a * 11 + seed * 2) + (rnd(X >> 1, Y >> 1, seed) - 0.5) * 0.08, q = r / e;
    if (q < 1) set(Y * n + X, q > 0.93 ? '#1a0c10' : q > 0.86 ? '#5a1410' : ['#fff0a8', '#ffc23f', '#ff9a30', '#ff7a2a', '#d8481c'][min(4, (q * 3.2 + rnd(X >> 2, Y >> 2, seed, 2) * 1.8) | 0)]);
  }
  else for (const { a, l } of rays) {
    let X = m, Y = m, b = a; const go = (X, Y, b, len, w) => { for (let i = 0; i < len; i++) { b += (rnd(i >> 2, (a * 100) | 0, seed, 3) - 0.5) * 0.5; X += cos(b); Y += sin(b); const k = i / len; for (let p = -2; p <= 2; p++) for (let q = -2; q <= 2; q++) { const g = Math.hypot(p, q), ww = w * (1 - k * 0.8), xx = (X + p) | 0, yy = (Y + q) | 0; if (g > ww + 0.8 || xx < 0 || yy < 0 || xx >= n || yy >= n) continue; const j = yy * n + xx; if (g < ww * 0.55) set(j, k < 0.4 ? '#ffc23f' : '#ff7a2a'); else if (d.data[j * 4] < 200) set(j, '#4a120e'); } if (i === (len * 0.45) | 0 && w > 1) go(X, Y, b + (rnd(i, seed) < 0.5 ? 0.8 : -0.8), len * 0.4, w * 0.6); } };
    go(X, Y, b, m * l * 0.96, 1.9);
  }
  x.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.magFilter = T.NearestFilter; return t;
}
const decal = (tex, size, y) => { const p = new T.Mesh(new T.PlaneGeometry(size, size), new T.MeshBasicMaterial({ map: tex, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); p.rotation.x = -PI / 2; p.position.y = y; return p; };

// A house after the fire: what is left of its walls, and beams.
const ruin = i => still([
  part('wall', 48, 40, 40, (x, y, z) => { const e = x < 3 || x > 44 || z < 3 || z > 36, top = 10 + 22 * rnd((x + z) >> 4, i, 1) + 5 * rnd(x >> 2, z >> 2, i); if (!e || y > top || (z > 36 && x > 18 && x < 29 && y < 20) || (x < 3 && z > 14 && z < 24 && y > 9 && y < 20)) return 0; return y > top - 3 ? 'k' : y % 7 === 0 ? '1' : (x + z) % 13 === 0 ? 'b' : rnd(x >> 2, y >> 2, z >> 2, i) < 0.4 ? 'k' : 'a'; }),
  ...[0, 1, 2].map(k => part('beam' + k, 4, 46 - k * 8, 4, (x, y, z) => (y > 40 - k * 8 && rnd(x, y, z) < 0.5 ? 0 : rnd(x, y >> 1, z, 7) < 0.05 ? 'e' : 'b'), [-14 + k * 13, 0, -10 + k * 9]))
], { k: '#1c1518', '1': '#2c2023', a: '#3b2c2e', b: '#241719', e: '#ff7a2a' });
const heap = () => still([part('gold', 48, 26, 48, (x, y, z) => { const r = Math.hypot(x - 23.5, z - 23.5), t = 24 - r * 1.05 + 3 * rnd(x >> 1, z >> 1, 3); return y > t || r > 23 ? 0 : rnd(x, y, z) < 0.12 ? 'H' : rnd(x, y, z, 2) < 0.3 ? 'g' : rnd(x >> 1, y, z >> 1, 4) < 0.015 ? '!' : 'G'; })]);

export { burning, paint, fireMat, ruin, mix, J };
window.cubeFinale = (canvas, opts) => new Finale(canvas, opts);
class Finale extends Scene {
  // lines: { king: [4], laugh, satan: [4], caught, taken, town }, only their length counts here.
  constructor(canvas, { hero, lines }) {
    super(canvas, { look: 6, hero, caged: [], cages: 6 });
    const S = this.scene, add = (o, x = 0, y = 0, z = 0) => (o.position.set(x, y, z), S.add(o), o);
    this.man.root.visible = false; this.motes.material.opacity = 0.4;
    this.cam.far = 80; this.quad.material.uniforms.nf.value.set(this.cam.near, 80);
    // ---- when things happen ----
    const t = (this.t = {}), says = (this.says = { start: [], attack: [], accept: [] });
    let c = 5300; const say = (k, who, s, gap = 250) => { says[k].push({ t: c, end: c + read(s), who, s }); c += read(s) + gap; };
    t.crack = 1300; t.fire = 2100; t.lie = 2700;
    lines.king.forEach((s, i) => { if (i === 2) t.burn = c - 200; say('start', 'king', s); });
    t.ash = c + 900; t.crown = t.ash + 300; c = t.ash + 3000; t.laugh = c; say('start', 'satan', lines.laugh, 0); t.pit = c - 500; t.hands = c; t.up = c + 1400; t.wings = c + 2900; c += 4300; t.talk = c;
    lines.satan.forEach((s, i) => { if (i === lines.satan.length - 1) t.last = c; say('start', 'satan', s); });
    t.walk = c; t.pass = c + 3500; t.choice = c + 5600;
    c = 0; t.hit = 0; t.accept = 700; c = 700; say('accept', 'satan', lines.taken); t.leave = c; t.white = c + 2600; t.town = t.white + 700; c = t.town + 2200; say('accept', 'town', lines.town, 600); t.dark = c; c += 1100; say('accept', 'wake', lines.wake, 300); t.back = c;
    this.lines = lines;
    // ---- the fire ----
    this.pit = add(decal(ground('pit', 72, 3), 5.4), MID, 0.02, 0); this.crack = add(decal(ground('crack', 220, 5), 15), MID, 0.012, 0);
    this.pit2 = add(decal(ground('pit', 72, 8), 5.4), 0, 0.022, 0); this.crack2 = add(decal(ground('crack', 160, 9), 9), 0, 0.014, 0);
    this.flames = [...Array(46)].map((_, i) => {
      const ring = i < 15, a = i * 2.4 + rnd(i, 1), r = ring ? 1.5 + rnd(i, 2) * 0.9 : 0, x = ring ? MID + cos(a) * (r + 0.7) : -1 + rnd(i, 3) * 23, z = ring ? sin(a) * r : (i % 2 && x < 2.5 ? 1 : -1) * (3.3 + rnd(i, 4) * 3.6), f = flame(i * 5 + 1);
      paint(f, fireMat); f.traverse(m => m.isMesh && (m.castShadow = m.receiveShadow = false)); add(f, x, 0, z);
      return { f, ring, s: (ring ? 0.9 : 1.2) + rnd(i, 5) * (ring ? 0.5 : 1.6), t: ring ? t.fire + 200 + rnd(i, 6) * 1300 : t.fire + 500 + Math.hypot(x - MID, z) * 330, p: rnd(i, 7) * 6 };
    });
    this.burst = [...Array(12)].map((_, i) => { const f = flame(i * 7 + 90); paint(f, fireMat); f.traverse(m => m.isMesh && (m.castShadow = m.receiveShadow = false)); S.add(f); return { f, a: (i / 12) * 6.283, p: rnd(i, 8) * 6 }; });
    this.glow = [new T.PointLight('#ff6a24', 0, 16, 1.4), new T.PointLight('#ff6a24', 0, 14, 1.4)]; this.glow[0].position.set(MID, 1.3, 0); S.add(...this.glow);
    this.back = new T.SpotLight('#ff8a5a', 0, 22, 0.7, 0.8, 1.3); S.add(this.back, this.back.target);
    const n = 260; this.ember = [...Array(n)].map((_, i) => [rnd(i, 11), rnd(i, 12), rnd(i, 13), rnd(i, 14)]);
    this.embers = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)), new T.PointsMaterial({ map: dot(), color: '#ff9a3a', size: 0.11, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); this.embers.frustumCulled = false; S.add(this.embers);
    // The hall breaks: stones come down.
    this.rocks = [...Array(22)].map((_, i) => { const s = 5 + ((rnd(i, 20) * 8) | 0), o = still([part('r', s + 3, s, s + 1, (x, y, z) => { const e = min(x, s + 2 - x) + min(y, s - 1 - y) + min(z, s - z); return e < 2 && rnd(x, y, z, i) < 0.8 ? 0 : stone(x + i, y, z); })]), z = (i % 2 ? 1 : -1) * (2.3 + rnd(i, 21) * 4); S.add(o); return { o, x: 1 + rnd(i, 22) * 20, z: i % 5 === 0 ? -z : z, t: 1000 + rnd(i, 23) * 4200 + (i > 14 ? t.pit - 1500 : 0), r: rnd(i, 24) * 6 }; });
    // The way out, light behind it.
    for (const z of [-5.4, 5.4]) add(still([part('w', 14, 48, 44, stone), part('w2', 14, 48, 44, stone, [0, 48, 0]), part('w3', 14, 48, 44, stone, [0, 96, 0]), part('g', 16, 122, 3, (x, y) => (y % 9 === 4 ? 'H' : 'G'), [0, 0, z > 0 ? -22 : 22])]), DOOR, 0, z).scale.z = 1.9;
    add(still([part('l', 14, 30, 48, stone), part('g', 16, 3, 48, () => 'G', [0, -2, 0])]), DOOR, 6, 0).scale.z = 3;
    const sky = document.createElement('canvas'); sky.width = 1; sky.height = 32; const sx = sky.getContext('2d'), g = sx.createLinearGradient(0, 0, 0, 32); g.addColorStop(0, '#7a1f2a'); g.addColorStop(0.55, '#d8532e'); g.addColorStop(1, '#ffc47a'); sx.fillStyle = g; sx.fillRect(0, 0, 1, 32); const st = new T.CanvasTexture(sky); st.colorSpace = T.SRGBColorSpace;
    const out = add(new T.Mesh(new T.PlaneGeometry(16, 9), new T.MeshBasicMaterial({ map: st, fog: false })), DOOR + 3, 3.4, 0); out.rotation.y = -PI / 2;
    this.sun = add(new T.PointLight('#ff9a5a', 26, 12, 1.3), DOOR - 1.5, 2.6, 0);
    // ---- the three of them ----
    const k = (this.king1 = this.figure('king_man6')); this.burnMat = burning(); paint(k.root, this.burnMat, ['crown']); S.add(k.root);
    for (const b of ['beams', 'shades', 'souls']) k.bone[b] && (k.bone[b].visible = false);
    this.crown = k.mesh.crown.clone(); this.crown.visible = false; S.add(this.crown);
    const s = (this.satan = this.figure('satan')); S.add(s.root);
    this.eyes2 = [-1, 1].map(z => { const e = new T.Sprite(new T.SpriteMaterial({ map: dot(), color: '#ffb020', blending: T.AdditiveBlending, depthWrite: false, transparent: true })); e.position.set(9.6 * PX, 0.8 * PX, z * 4 * PX); e.scale.setScalar(0.2); s.bone.head.add(e); return e; });
    this.town(hero);
  }
  figure(id) { if (id !== 'satan') return super.figure(id); const f = super.figure(id), M = f.model.pal, fires = []; for (const p of f.model.parts) if (p.bone === 'blaze') fires.push(f.mesh[p.id]); fires.forEach(m => (m.material = fireMat)); return f; }
  // Accept, and you get what you were promised, where your town used to be.
  town(hero) {
    const G = (this.place = new T.Group()), add = (o, x, y, z, r = 0) => (o.position.set(x, y, z), (o.rotation.y = r), G.add(o), o); G.position.z = FAR; this.scene.add(G);
    const earth = new T.Mesh(new T.PlaneGeometry(90, 90), new T.MeshLambertMaterial({ color: '#4a3436' })); earth.rotation.x = -PI / 2; earth.receiveShadow = true; G.add(earth);
    const R = [0, 1, 2, 3].map(ruin); [[-7, -5, 0.3], [-10, 3.4, 1.4], [-3, -9.5, -0.2], [-13, -2.5, 0.9], [-9, -11, 0.5], [3.4, -8.4, 0.2], [-15, -8, 0], [-5.5, 7, 2]].forEach(([x, z, r], i) => { add(R[i % 4].clone(), x, 0, z, r).scale.set(1.5, 1.6 + rnd(i, 30) * 0.6, 1.5); });
    // The old hero's statue still stands.
    const base = add(still([part('b', 36, 20, 36, (x, y, z) => { const g = y > 16 || y < 3 ? 0 : 2; return x < g || z < g || x > 35 - g || z > 35 - g ? 0 : rnd(x >> 1, y >> 1, z >> 1) < 0.2 ? 'k' : 'a'; })], { a: '#5b5156', k: '#4a4146' }), -4.2, 0, -1), st = this.figure('king_man6'); st.root.scale.setScalar(1.15); paint(st.root, burning(1)); for (const b of ['beams', 'shades', 'souls']) st.bone[b] && (st.bone[b].visible = false); st.pose({ ...st.model.rest, S: [0.36, 0.8, -0.42] }); base.add(st.root); st.root.position.y = 20 * PX; st.root.rotation.y = 0;
    this.townFire = [...Array(9)].map((_, i) => { const f = flame(i + 200); paint(f, fireMat); add(f, -14 + rnd(i, 31) * 17, 0, -11 + rnd(i, 32) * 8); return { f, s: 1 + rnd(i, 33) * 1.6, p: i }; });
    this.you = this.figure(hero); G.add(this.you.root); this.crowd = [];
    const who = { necro: 'thrall', tamer: 'hound', dancer: 'skel', berserker: 'satan' }[hero], n = hero === 'berserker' ? 1 : 9;
    if (who && window.CUBE_MODELS[who]) for (let i = 0; i < n; i++) { const f = this.figure(who), a = n === 1 ? 2.62 : 1.65 + (i * 4.3) / (n - 1), r = n === 1 ? 3 : 2.5 + (i % 2) * 1; if (f.model.rest) f.pose(f.model.rest); add(f.root, cos(a) * r, 0, sin(a) * r, PI - a); this.crowd.push(f); }
    if (hero === 'rogue') { const h = heap(); [[-1.9, 1.7, 1.2], [-1.6, -2.4, 1.5], [1.6, -2.5, 1.0], [-3, -4, 1.7], [2.4, 1.2, 0.7]].forEach(([x, z, s]) => add(h.clone(), x, 0, z, x).scale.setScalar(s)); }
    this.townSun = new T.SpotLight('#ff8a5a', 0, 60, 1.3, 1, 1.1); this.townSun.position.set(9, 10, 8); this.townSun.target.position.set(-1, 0.5, 0); G.add(this.townSun, this.townSun.target); G.visible = false;
  }
  // Satan on his way out. He stops in the doorway and waits.
  way(ms) { const t = this.t, d = max(0, ms - t.walk); return min(21.5, MID + (d < 700 ? (d * d) / 1400 : d - 350) * 0.00165); }
  side(x) { return -1.15 * at(x, MID, HX - 1); }
  // Starts the second part: strike him, or take the offer, at ms on the clock of the first.
  choose(what, ms) {
    this.at = ms; const x = this.way(ms); this.from = x; const run = max(300, ((x - 2.0 - HX) / 5.6) * 1000), t = this.t; this.run = run; t.hit = run + 260; let c = t.hit + 1300; t.turn = t.hit + 1000; this.says.attack = [{ t: c + 300, end: c + 300 + read(this.lines.caught), who: 'satan', s: this.lines.caught }]; t.grab = t.turn + 750; t.lift = t.grab + 500; c += 300 + read(this.lines.caught); t.open = c - 500; t.sink = c + 300; t.end = c + 2600; return this.says[what];
  }
  // Everything Satan does, by what is going on.
  devil(part, ms) {
    const t = this.t, R = this.satan.model.rest, w = sin(ms / 700), talk = this.says[part].some(l => l.who === 'satan' && ms > l.t && ms < l.t + l.s.length * 32 + 100) ? Math.abs(sin(ms / 95)) : 0;
    const wing = (a, s = 1) => ({ wingL: J({ ry: -a, rx: -2 * w }), wingR: J({ ry: a, rx: 2 * w }) }), sway = { blaze: J({ s: 1 + 0.07 * sin(ms / 60) }), tail: J({ ry: 9 * w }), jaw2: J({ rz: -3 - 15 * talk, x: -0.3 * talk }) };
    let p = { ...R, lean: 0.03 + 0.012 * w, S: [0.16, 0.73 + 0.012 * w, -0.62], H: [0.16, 0.73 + 0.012 * w, 0.62], ...wing(34), ...sway }, x = MID, y = 0, z = 0, turn = 0;
    const stride = (q, k = 1) => ({ fS: [0.27 * sin(q) * k, max(0, cos(q)) * 0.09 * k, -0.15], fH: [-0.27 * sin(q) * k, max(0, -cos(q)) * 0.09 * k, 0.15], S: [0.1 - 0.16 * sin(q) * k, 0.74, -0.6], H: [0.1 + 0.16 * sin(q) * k, 0.74, 0.6], dip: 0.03 + 0.02 * cos(2 * q) * k, tw: 0.08 * sin(q) * k, lean: 0.06 });
    if (part === 'start') {
      const h = at(ms, t.hands, t.hands + 420), u = at(ms, t.up, t.up + 1300), fl = at(ms, t.wings, t.wings + 260) * (1 - at(ms, t.wings + 1100, t.wings + 2000));
      y = lerp(-5.6, -2.75, h) + 2.75 * u;
      const climb = { ...p, S: [0.42, lerp(1.62, 1.32, h) - 0.5 * u, -0.66], H: [0.42, lerp(1.62, 1.32, h) - 0.5 * u, 0.66], lean: 0.3, hp: -0.25, ...wing(82) };
      if (ms < t.wings) p = climb; else p = mix(climb, p, at(ms, t.wings, t.wings + 300));
      if (fl > 0) p = mix(p, { S: [0.05, 0.95, -0.95], H: [0.05, 0.95, 0.95], lean: -0.14, hp: -0.3, ...wing(2), jaw2: J({ rz: -26, x: -0.5 }) }, fl);
      if (ms > t.talk) { const g = at(ms, t.talk + 600, t.talk + 1200) * (1 - at(ms, t.last - 500, t.last)); p = mix(p, { S: [0.5, 1.02, -0.5], H: [0.12, 0.75, 0.6], hy: -0.12, hp: 0.16, lean: 0.12 }, g); }
      // He opens both arms: all of it is yours.
      p = mix(p, { S: [0.36, 0.98, -0.8], H: [0.36, 0.98, 0.8], hp: 0.14 }, at(ms, t.last, t.last + 500) * (1 - at(ms, t.walk - 500, t.walk)));
      if (ms > t.walk) { x = this.way(ms); const m = x < 21.4 ? at(ms, t.walk, t.walk + 500) : 0; p = mix(p, { ...stride((x - MID) * 1.9, m), ...wing(62) }, at(ms, t.walk, t.walk + 500)); turn = -0.18 * at(ms, t.walk, t.walk + 400) * (1 - at(ms, t.walk + 2600, t.walk + 3800)); z = this.side(x); }
    } else {
      x = this.from; z = this.side(x); p = { ...p, ...wing(62) };
      if (part === 'accept') { const l = at(ms, 100, 700) * (1 - at(ms, t.leave - 300, t.leave + 200)); p = mix(p, { hy: -1.0, tw: -0.45, hp: 0.1 }, l); if (ms > t.leave) { x += (ms - t.leave) * 0.0024; p = { ...p, ...stride(x * 1.9) }; } }
      else {
        // His hand goes back and has the blow before it lands. He does not even look.
        const c = at(ms, t.hit - 130, t.hit - 10), b = at(ms, t.turn, t.turn + 600), g = at(ms, t.grab, t.grab + 200), up = at(ms, t.lift, t.lift + 600), o = at(ms, t.open, t.open + 300);
        p = mix(p, { ...wing(6), tail: J({ ry: -62 }) }, at(ms, 0, 350)); p = mix(p, { H: [-0.56, 0.84, 0.34], tw: -0.36, lean: 0.02 }, c); p = mix(p, { H: [0.3, 0.8, 0.55], S: [0.42, 0.95, -0.3], tw: 0, lean: 0.12, hp: 0.2, ...wing(12), tail: J({ ry: 40 }) }, b); turn = PI * b;
        p = mix(p, { S: [0.62, lerp(0.86, 1.2, up), -0.12], lean: 0.1, hp: 0.12 - 0.12 * up }, g); p = mix(p, { ...wing(3), H: [0.05, 1.1, 0.95], jaw2: J({ rz: -8 - 16 * talk }) }, o); y = -6 * at(ms, t.sink, t.sink + 1700) ** 1.4;
      }
    }
    this.satan.root.position.set(x, y, z); this.satan.root.rotation.y = turn; this.satan.root.visible = part !== 'start' || ms > t.hands - 100; this.satan.pose(p);
    this.satan.root.updateMatrixWorld(true); return { x, y, z };
  }
  // The King: on one knee, then he lies down in the fire, his sceptre on his chest.
  fall(ms) {
    const t = this.t, k = this.king1, R = k.model.rest, w = sin(ms / 640), a = at(ms, t.lie, t.lie + 900), b = at(ms, t.lie + 700, t.lie + 1900), talk = this.says.start.some(l => l.who === 'king' && ms > l.t && ms < l.t + l.s.length * 32 + 80) ? Math.abs(sin(ms / 105)) * 11 + 3 : 1;
    const kneel = { ...R, dip: 0.3, lean: 0.34 + 0.02 * w, hp: 0.34 - 0.24 * at(ms, 600, 1500) + 0.02 * w, tw: 0.1, S: [0.5, 1.18, -0.2], sd: [0.06, 1, 0], H: [0.34, 0.98, 0.3], fS: [0.26, 0, -0.14], fH: [-0.3, 0.02, 0.12], toe: [0, -0.7], mCape: J({ rz: -14 }) };
    kneel.hem = [0, 5, 0, 0, 0, 0, 1.12, 0.45, 1.05];
    const lie = { ...R, dip: 0, lean: -0.04, hp: 0.12, tw: 0, S: [0.36, 0.98 + 0.006 * w, -0.05], sd: [-0.02, 1, 0.05], H: [0.34, 0.86 + 0.006 * w, 0.06], fS: [0, 0, -0.09], fH: [0, 0, 0.09], toe: [-0.5, -0.5], mCape: J({ rz: 3 }) };
    const talks = at(ms, 5000, 5600), last = at(ms, t.burn + 2500, t.burn + 3600);
    let p = mix(kneel, lie, b); p = mix(p, { hp: 0.45, hy: -0.35 }, talks * (1 - last)); p.jaw2 = J({ rz: -talk, y: -talk / 14 });
    k.pose(p); k.root.rotation.z = (PI / 2) * b; k.root.position.set(lerp(KX - 0.6, KX, a), 0.44 * at(b, 0, 0.6), 0); k.root.updateMatrixWorld(true);
    const u = this.burnMat.userData.u; u.inv.value.copy(k.root.matrixWorld).invert(); u.y1.value = 3.1; u.burn.value = ms < t.burn ? 0 : at(ms, t.burn, t.burn + 200) * 0.02 + 0.98 * ((ms - t.burn) / (t.ash - t.burn)); k.root.visible = ms < t.ash + 60;
    // His crown stays.
    const c = this.crown; k.mesh.crown.visible = ms < t.crown; c.visible = ms >= t.crown;
    if (c.visible && !this.crownAt) { this.fallAt(k); }
    if (c.visible) { const [p0, q0] = this.crownAt, d = (ms - t.crown) / 1000, q = min(1, d / 0.34), hop = d > 0.34 && d < 0.62 ? 0.1 * sin(((d - 0.34) / 0.28) * PI) : 0; c.position.copy(p0).lerp(V(p0.x + 0.2, 0.03, 0.35), q); c.position.y = lerp(p0.y, 0.03, q * q) + hop; c.quaternion.copy(q0).slerp(new T.Quaternion().setFromEuler(new T.Euler(0, 0.6, 0)), min(1, d / 0.6)); }
  }
  fallAt(k) { const m = k.mesh.crown; m.updateWorldMatrix(true, false); this.crownAt = [new T.Vector3().setFromMatrixPosition(m.matrixWorld), new T.Quaternion().setFromRotationMatrix(m.matrixWorld)]; }
  // Your hero: stands there, steps aside, turns after him, strikes.
  yours(part, ms) {
    const t = this.t, h = this.hero, M = h.model.moves, rest = h.model.rest, r = h.root; let x = HX, y = 0, z = 0, turn = PI, p = poseAt(rest, M.idle, ms), tilt = 0;
    const back = 0.55 * at(ms, t.hands, t.hands + 350), aside = at(ms, t.walk + 300, t.walk + 1100);
    if (part === 'start') {
      x = HX + back; z = HZ * aside; if ((back > 0 && back < 0.55) || (aside > 0 && aside < 1)) p = poseAt(rest, M.walk, ms);
      if (typeof p.hp === 'number') p.hp += 0.22 * at(ms, 400, 1300) * (1 - at(ms, t.hands, t.hands + 300)) - 0.34 * at(ms, t.up, t.up + 900) * (1 - at(ms, t.walk + 800, t.walk + 2000));
      turn = PI + PI * at(ms, t.pass - 300, t.pass + 900);
    } else {
      x = HX + 0.55; z = HZ; turn = 0;
      if (part === 'attack') {
        const q = min(1, ms / this.run), s = this.satan, to = this.from - 1.95; x = lerp(x, to, q); z = lerp(HZ, this.side(this.from) - 0.1, at(q, 0, 0.8));
        if (q < 1) p = poseAt(rest, M.walk, ms * 1.1); else { const d = ms - this.run; p = poseAt(rest, M.attack, d < 260 ? (d / 260) * 78 : 78); }
        const pull = at(ms, t.turn, t.grab); if (pull) { p = mix(p, { ...rest, lean: -0.12, hp: -0.3 }, pull); x += 0.1 * pull; }
        const g = at(ms, t.grab, t.grab + 200);
        if (g) { const hand = new T.Vector3().setFromMatrixPosition(s.bone.Rhand.matrixWorld), kick = sin(ms / 75) * 0.16 * at(ms, t.lift, t.lift + 300); x = lerp(x, hand.x - 0.12, g); z = lerp(z, hand.z, g); y = max(ms > t.sink ? -9 : 0, hand.y - 1.32) * (ms > t.lift ? 1 : 0) || 0; y = ms < t.lift ? 0 : lerp(0, hand.y - 1.32, at(ms, t.lift, t.lift + 250)); p = mix(p, { hp: -0.45, lean: -0.05, fS: [0.05 + kick, 0.02, -0.1], fH: [0.02 - kick, 0.02, 0.1], S: [0.3, 1.22, -0.08], H: [0.3, 1.22, 0.1], sd: [0.3, -1, -0.5], cloth: kick * 0.6 }, g); tilt = 0.06 * sin(ms / 140); }
      }
    }
    r.position.set(x, y, z); r.rotation.set(tilt, turn, 0); h.pose(p); return { x, y, z };
  }
  // Shots: [until, from where, at what, to where, at what]. Between them it cuts.
  shot(part, ms, S, H) {
    const t = this.t, s = (a, end, p0, l0, p1 = p0, l1 = l0) => ({ a, end, p: [p0, l0, p1, l1] });
    let L;
    if (part === 'start') L = [
      s(0, t.lie + 1900, V(14.6, 2.4, 6.0), V(9.7, 1.45, 0), V(13.6, 2.9, 5.9), V(9.0, 1.15, 0)),
      s(t.lie + 1900, t.burn, V(7.4, 2.5, 3.0), V(5.9, 0.75, 0), V(7.1, 2.0, 2.5), V(5.75, 0.7, 0)),
      s(t.burn, t.ash - 500, V(8.8, 2.9, 3.9), V(6.7, 0.5, 0), V(7.2, 2.0, 2.7), V(5.9, 0.55, 0)),
      s(t.ash - 500, t.laugh, V(7.0, 1.5, 2.6), V(5.5, 0.3, 0.2), V(6.6, 1.1, 2.1), V(5.6, 0.25, 0.3)),
      s(t.laugh, t.pit, V(9.4, 1.6, 2.6), V(HX, 1.15, 0), V(9.6, 1.5, 2.3), V(HX, 1.2, 0)),
      s(t.pit, t.talk, V(14.6, 1.7, 2.3), V(MID, 1.7, 0), V(14.2, 1.1, 2.1), V(MID, 2.75, 0)),
      s(t.talk, this.says.start.at(-3).end + 120, V(12.2, 2.6, 2.9), V(MID, 3.15, 0), V(11.4, 2.7, 2.6), V(MID, 3.25, 0)),
      s(this.says.start.at(-3).end + 120, t.last - 120, V(9.2, 3.9, 2.1), V(12.6, 1.1, 0), V(9.0, 3.6, 1.9), V(12.6, 1.2, 0)),
      s(t.last - 120, t.walk + 500, V(14.8, 1.5, 1.9), V(MID, 2.4, 0), V(14.6, 1.4, 1.8), V(MID, 2.5, 0))
    ];
    let a, l;
    if (part === 'start' && ms < t.walk + 500) { const c = L.find(c => ms < c.end) || L.at(-1), q = at(ms, c.a, c.end); a = c.p[0].clone().lerp(c.p[2], q); l = c.p[1].clone().lerp(c.p[3], q); }
    else if (part === 'start') { const q = at(ms, t.walk + 500, t.pass + 1300); a = V(14.4, 1.5, 4.4).lerp(V(9.2, 1.75, 2.45), q); l = V(9.5, 1.9, 0).lerp(V(max(16, S.x), 2.05, -0.4), q); }
    else if (part === 'accept') { a = V(9.2, 1.75, 2.45); l = V(max(16, this.from), 2.05, -0.4); if (ms < t.leave) { const q = at(ms, 0, t.leave) * 0.4; a = V(this.from + 2.6 - q, 2.35, S.z + 4.1); l = V(this.from - 0.5, 2.75, S.z); } }
    else {
      const X = this.from, q = at(ms, 0, this.run + 100), c = at(ms, t.turn, t.grab), e = at(ms, t.open, t.sink + 400); a = V(9.2, 1.75, 2.45).lerp(V(X - 2.6, 1.9, S.z + 6.6), q); l = V(max(16, X), 2.05, -0.4).lerp(V(X - 0.9, 1.95, S.z), q);
      a.lerp(V(X - 3.4, 1.7, S.z + 5.9), c); l.lerp(V(X - 0.7, 2.2, S.z), c); a.lerp(V(X - 4.0, 3.0, S.z + 6.6), e); l.lerp(V(X - 0.4, 1.1, S.z), e);
    }
    if (part === 'accept' && ms > t.town) { const q = (ms - t.town) / (t.back - t.town); a = V(lerp(4.6, 5.8, q), lerp(1.2, 1.9, q), FAR + lerp(3.6, 4.6, q)); l = V(-1.7, lerp(2.0, 2.25, q), FAR - 0.6); }
    // Shaking.
    const hits = part === 'start' ? [[t.crack, 1500, 0.05], [t.fire, 900, 0.08], [t.laugh, 2200, 0.03], [t.pit, 1600, 0.1], [t.wings, 700, 0.07]] : part === 'attack' ? [[t.hit, 260, 0.1], [t.lift, 300, 0.05], [t.open, 1800, 0.08]] : []; let k = 0; for (const [h, d, f] of hits) if (ms > h && ms < h + d) k = max(k, f * (1 - (ms - h) / d)); if (this.calm) k = 0;
    const j = i => (rnd((ms / 33) | 0, i) - 0.5) * k; a.add(V(j(1), j(2), j(3))); l.add(V(j(4), j(5), j(6)));
    const tall = min(1, this.cam.aspect / 1.5); if (tall < 1) a.sub(l).multiplyScalar(1 / tall).add(l);
    this.cam.position.copy(a); this.cam.lookAt(l); this.cam.updateProjectionMatrix();
  }
  // part: start, attack or accept; ms: its own clock.
  draw(part, ms) {
    const t = this.t, S = this.scene, first = part === 'start' ? ms : 1e7, inTown = part === 'accept' && ms > t.town, clock = part === 'start' ? ms : this.at + ms;
    const s = this.devil(part, ms), h = this.yours(part, ms); this.fall(first); if (first > t.pit + 200) this.crown.visible = first < t.pit + 200;
    // Fire: it breaks through, burns low around him, then the pit opens.
    const open = at(first, t.fire, t.fire + 700) * 0.62 + 0.38 * at(first, t.pit, t.pit + 500); this.crack.scale.setScalar(max(0.001, at(first, t.crack, t.fire + 900))); this.pit.scale.setScalar(max(0.001, open)); this.pit.rotation.z = 0;
    const flick = (f, k, p, tw = clock) => { const w = 1 + 0.12 * sin(tw / 70 + p) + 0.08 * sin(tw / 31 + p * 3); f.scale.set(k * (2 - w), k * w * 1.15, k * (2 - w)); f.rotation.y = Math.floor(tw / 110 + p) * 1.57; f.visible = k > 0.02; };
    for (const f of this.flames) flick(f.f, f.s * at(first, f.t, f.t + 600) * (f.ring ? 0.62 + 0.38 * at(first, t.burn, t.ash) : 1), f.p);
    const two = part === 'attack' ? at(ms, t.open, t.open + 500) : 0, X = two ? s.x - 0.7 : MID, Z = two ? s.z : 0; this.pit2.visible = this.crack2.visible = two > 0; this.pit2.scale.setScalar(max(0.001, two)); this.crack2.scale.setScalar(max(0.001, two)); this.pit2.position.x = this.crack2.position.x = X; this.pit2.position.z = this.crack2.position.z = Z;
    const e = two ? at(ms, t.open, t.open + 300) : at(first, t.pit, t.pit + 300) * (1 - at(first, t.wings, t.wings + 700) * (part === 'start' ? 0.55 : 1)); for (const b of this.burst) { b.f.position.set(X + cos(b.a) * 2.35, 0, Z + sin(b.a) * 2.35); flick(b.f, 1.9 * e, b.p); }
    for (const { f, l, s: p } of this.fires) { flick(f, 0.9, p); l.intensity = 12; }
    const red = at(first, t.fire, t.fire + 900), w = 1 + 0.12 * sin(clock / 80) + 0.06 * sin(clock / 33); this.glow[0].intensity = (22 * red + 40 * at(first, t.pit, t.pit + 400) * (1 - 0.4 * at(first, t.walk, t.walk + 1000))) * w; this.glow[1].intensity = 60 * two * w; this.glow[1].position.set(X, 1.4, Z + 0.6);
    // Light follows what is looked at.
    const eye = part === 'start' && first < t.pit ? V(MID, 0.6, 0) : V(s.x, 2.4, s.z); this.key.color.set('#e6dcff').lerp(new T.Color('#ffb08a'), red * 0.7); this.key.position.set(eye.x + 4.5, 10, 6); this.key.target.position.copy(eye); this.key.intensity = 135; this.key.angle = 0.5;
    this.low.position.set(h.x - 3, 7, h.z + 5.5); this.low.target.position.set(h.x, 0.8, h.z); this.low.intensity = 90;
    this.back.position.set(s.x - 6, 6, s.z - 4); this.back.target.position.set(s.x, 2.4, s.z); this.back.intensity = 70 * at(first, t.pit, t.pit + 600);
    for (const q of this.eyes2) q.material.opacity = 0.75 + 0.2 * sin(clock / 90);
    for (const r of this.rocks) { const d = (first - r.t) / 1000, y = 9 - 14 * d * d, gone = d < 0; r.o.visible = !gone; r.o.position.set(r.x, max(0, y), r.z); r.o.rotation.set(0, r.r, 0); }
    this.sway.forEach((g, i) => { const k = 0.022 + 0.05 * red; g.rotation.x = k * sin(clock / 500 + i * 1.7); g.rotation.z = k * sin(clock / 610 + i); });
    const P = this.embers.geometry.attributes.position, on = inTown ? 1 : red; this.embers.material.opacity = 0.9 * on; this.ember.forEach(([a, b, c, d], i) => { const q = (b + clock * 0.00016 * (0.5 + d)) % 1; P.setXYZ(i, (inTown ? -8 + a * 14 : -1 + a * 24) + 0.5 * sin(q * 9 + d * 6), q * 6, (inTown ? FAR - 5 + c * 10 : c * 11 - 5.5) + 0.4 * cos(q * 7 + a * 6)); }); P.needsUpdate = true;
    this.motes.visible = !inTown;
    // The town.
    this.place.visible = inTown; this.townSun.intensity = inTown ? 150 : 0; const bg = inTown ? '#6e1a1c' : '#07050d'; S.background.set(bg); S.fog.color.set(bg); S.fog.near = inTown ? 9 : lerp(11, 14, red); S.fog.far = inTown ? 30 : 32;
    if (inTown) { for (const f of this.townFire) flick(f.f, f.s, f.p); const y = this.you, M = y.model.moves; const p = poseAt(y.model.rest, M.idle, ms); if (typeof p.hp === 'number') p.hp += 0.3 * at(ms, t.town + 1200, t.town + 2600); y.pose(p); y.root.rotation.y = PI * 0.94; this.crowd.forEach((f, i) => f.model.moves && f.model.moves.idle && f.pose(poseAt(f.model.rest, f.model.moves.idle, ms + i * 170))); }
    this.shot(part, ms, s, h); tint.mix.value = 0;
    // What lies over the picture: [colour, how much].
    this.veil = part === 'start' ? ['#000', 1 - at(ms, 0, 900)] : part === 'attack' ? (ms > t.sink + 700 ? ['#2a0405', at(ms, t.sink + 700, t.end - 700)] : ['#000', 0]) : ms < t.town ? ['#ffb27a', at(ms, t.leave + 700, t.white)] : ms < t.dark ? ['#ffb27a', 1 - at(ms, t.town, t.town + 1500)] : ['#000', at(ms, t.dark, t.dark + 900)];
    this.quad.material.uniforms.fade.value = 1;
    this.gl.setRenderTarget(this.rt); this.gl.render(S, this.cam); this.gl.setRenderTarget(null); this.gl.render(this.flat, this.flatCam);
  }
}
