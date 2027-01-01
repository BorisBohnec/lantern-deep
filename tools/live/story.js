// What the heroes' stories (origin.js) and the endings of Satan's offer (ending.js) share: a hero's own place under any
// light, its fire, the people in it, a camera in a steady hand, and pictures that melt into each other.
import * as T from 'three';
import { tint, poseAt } from './rig.js';
import { Stage, V, at, rnd, dot } from './throne.js';
import { burning, fireMat } from './finale.js';
import { MOODS, skyTex, grass, winMat } from './intro.js';
import { place, Fire } from './places.js';
import { KID, FOLK, villager } from './cast.js';
const { PI, sin, cos, max, min, hypot } = Math;
export const FAR = 170, read = s => 1300 + s.length * 52;
export const clamp = (v, a, b) => min(b, max(a, v)), face = (x, z, tx, tz) => Math.atan2(z - tz, tx - x);

// ---- the light of each picture ----
export const LIGHT = {
  ...MOODS,
  eve: { sky: ['#3d4a80', '#cf7a5c', '#ffc680'], fog: ['#d8a07e', 16, 85], sun: ['#ffb870', 2.5, [10, 7, 9]], amb: ['#b6a0d6', 1.05], hemi: [0.45], win: '#ffc765', lamp: 0.7, stars: 0 },
  raid: { sky: ['#080916', '#26142a', '#b84a26'], fog: ['#4a2022', 9, 62], sun: ['#93a6ff', 1.35, [8, 14, 10]], amb: ['#8f74a6', 0.95], hemi: [0.35], win: '#ffb050', lamp: 1, stars: 1 },
  spell: { sky: ['#070a1e', '#1b1f4c', '#4a52b8'], fog: ['#262c62', 9, 62], sun: ['#a6b4ff', 1.5, [8, 14, 10]], amb: ['#7c80cc', 1.0], hemi: [0.35], win: '#9fb0ff', lamp: 0.8, stars: 1 },
  fest: { sky: ['#0b1030', '#232a5c', '#6a4a7a'], fog: ['#2a2444', 13, 62], sun: ['#ffc98a', 1.5, [9, 13, 7]], amb: ['#9a86c4', 1.1], hemi: [0.4], win: '#ffc765', lamp: 1, stars: 1 },
  hush: { sky: ['#31465a', '#5e7684', '#a9bcb2'], fog: ['#93a8a2', 4.5, 30], sun: ['#dfeae2', 1.55, [7, 12, 8]], amb: ['#aebfca', 1.05], hemi: [0.4], win: '#2a3640', lamp: 0, stars: 0 },
  below: { sky: ['#1a0d10', '#4a1c18', '#ff8a3c'], fog: ['#241512', 5, 16], sun: ['#ffb573', 5.2, [0.8, 15, 1.6]], amb: ['#8a7a92', 0.8], hemi: [0.15], win: '#000000', lamp: 0, stars: 0 },
  // What Satan gives: everything a little too warm. And what is there when the haze lifts.
  gold: { sky: ['#d98f4e', '#f6c078', '#ffe7b0'], fog: ['#f4c584', 5, 27], sun: ['#ffdf9c', 2.9, [9, 9, 10]], amb: ['#ffd0a0', 1.25], hemi: [0.5], win: '#ffe9a0', lamp: 1, stars: 0 },
  lost: { sky: ['#140a16', '#3c1820', '#b0452a'], fog: ['#4a2024', 9, 60], sun: ['#ff9c70', 1.7, [9, 10, 10]], amb: ['#8d6f8c', 1.0], hemi: [0.35], win: '#241a20', lamp: 0, stars: 1 },
  cold: { sky: ['#0a0c22', '#20245a', '#5a62c8'], fog: ['#2b3170', 9, 60], sun: ['#aab6ff', 1.7, [9, 10, 10]], amb: ['#8488d0', 1.05], hemi: [0.35], win: '#1c2040', lamp: 0, stars: 1 },
  pale: { sky: ['#25303c', '#4a5a66', '#8fa09a'], fog: ['#73858a', 6, 36], sun: ['#cfe0dc', 1.6, [7, 12, 8]], amb: ['#93a4b4', 1.0], hemi: [0.35], win: '#20282e', lamp: 0, stars: 0 },
  grey: { sky: ['#55658c', '#a98fa0', '#efc6a0'], fog: ['#b9a3a4', 14, 85], sun: ['#ffdcb4', 2.2, [12, 9, 10]], amb: ['#aaaad4', 1.05], hemi: [0.45], win: '#3a3a48', lamp: 0, stars: 0 }
};

export class Story extends Stage {
  // el: a canvas, or a stage that lends its own. moods: every light this story uses.
  // this.cuts: [picture, from, to, light, what is left of the place (1: after the fire), black]. One method for each picture.
  constructor(el, hero, moods) {
    super(el); this.id = hero; const S = this.scene; this.cam.far = FAR; this.cast = []; this.folk = []; this.pack = []; this.men = [];
    const add = (o, x = 0, y = 0, z = 0, r = 0, to = S) => (o.position.set(x, y, z), (o.rotation.y = r), to.add(o), o);
    // ---- sky and ground ----
    this.sky = add(new T.Mesh(new T.SphereGeometry(FAR * 0.9, 24, 32), new T.MeshBasicMaterial({ side: T.BackSide, fog: false, depthWrite: false }))); this.sky.renderOrder = -2; this.skies = {}; for (const k of new Set(moods)) this.skies[k] = skyTex(LIGHT[k]);
    const sp = new Float32Array(420 * 3); for (let i = 0; i < 420; i++) { const a = rnd(i, 1) * 6.283, h = 0.08 + rnd(i, 2) * 0.85, r = FAR * 0.86; sp.set([cos(a) * r * Math.sqrt(1 - h * h), h * r, sin(a) * r * Math.sqrt(1 - h * h)], i * 3); }
    this.stars = add(new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(sp, 3)), new T.PointsMaterial({ color: '#dfe8ff', size: 2.4, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.8, depthWrite: false }))); this.stars.frustumCulled = false;
    this.green = grass(['#5c7f45', '#678b4b', '#4f7040', '#83a35a']); this.ash = grass(['#4d3f3c', '#574643', '#413432', '#6b5448']); this.earth = add(new T.Mesh(new T.PlaneGeometry(200, 90), new T.MeshLambertMaterial({ map: this.green })), -35); this.earth.rotation.x = -PI / 2; this.earth.receiveShadow = true;
    // ---- the place ----
    const P = (this.place = place(hero)); S.add(P.root); this.fire = new Fire(P.fires, { cold: hero === 'pyro' }); S.add(this.fire.root);
    this.lamps = P.lamps.map(([x, y, z]) => add(new T.PointLight('#ffb25a', 0, 11, 1.5), x, y, z));
    // ---- light, and what floats in the air ----
    const sun = (this.sun = new T.DirectionalLight('#fff', 1)); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04; this.amb = new T.AmbientLight('#fff', 1); this.hemi = new T.HemisphereLight('#fff2dc', '#4a4238', 0.5); this.hot = [0, 1].map(() => new T.PointLight(hero === 'pyro' ? '#7c86ff' : '#ff7a3a', 0, 17, 1.2)); this.near = new T.PointLight('#fff', 0, 9, 1.3); S.add(sun, sun.target, this.amb, this.hemi, ...this.hot, this.near); S.fog = new T.Fog('#000', 1, 2);
    const n = 260; this.spark = [...Array(n)].map((_, i) => [rnd(i, 11), rnd(i, 12), rnd(i, 13), rnd(i, 14)]); this.motes = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)), new T.PointsMaterial({ map: dot(), size: 0.1, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); this.motes.frustumCulled = false; S.add(this.motes);
  }
  join(f) { this.cast.push(f); this.scene.add(f.root); f.root.visible = false; return f; }
  people(n) { return (this.folk = FOLK.slice(0, n).map((q, i) => this.join(villager(q, i)))); }
  // Monsters that can burn away: u.burn from 0 to 1.
  beasts(n, ids = ['hound', 'imp', 'hound', 'wraith', 'hound']) {
    return (this.pack = [...Array(n)].map((_, i) => { const id = ids[i % ids.length], f = this.join(this.figure(id)), m = burning(); f.root.traverse(o => { if (o.isMesh) o.material = /^fire/.test(o.userData.id) ? fireMat : m; }); m.userData.u.y1.value = { hound: 1.2, imp: 1.6, wraith: 1.9 }[id]; f.u = m.userData.u; f.id = id; return f; }));
  }
  // ---- helpers ----
  put(f, x, y, z, r, pose, lie = 0) { if (f === this.kid) { if (f.root.parent !== this.scene) this.scene.add(f.root); f.root.scale.setScalar(KID); } f.root.visible = true; f.root.position.set(x, y, z); f.root.rotation.set(0, r, lie, 'YXZ'); f.pose(pose); return f; }
  // Standing, breathing, looking about a little.
  rest(f, ms, more = {}, i = 0) { const R = f.model.rest, w = sin(ms / 620 + i * 1.7); return { ...R, noShield: 1, lean: (R.lean || 0) + 0.012 * w, hp: 0.02 * w, S: [0.2, 0.8 + 0.008 * w, -0.34], H: [0.2, 0.8 + 0.008 * w, 0.34], ...more }; }
  move(f, k, ms, more = {}) { return { ...poseAt(f.model.rest, f.model.moves[k], ms), ...more }; }
  // ---- one frame ----
  light(k, focus, ms, burnt, fire) {
    const m = LIGHT[k], S = this.scene, set = this.set || {}; this.sky.material.map = this.skies[k]; S.fog.color.set(m.fog[0]); S.fog.near = m.fog[1]; S.fog.far = m.fog[2]; this.sun.color.set(m.sun[0]); this.sun.intensity = m.sun[1] * (set.sun || 1); this.amb.color.set(m.amb[0]); this.amb.intensity = m.amb[1]; this.hemi.intensity = m.hemi[0]; winMat.color.set(m.win); this.stars.visible = !!m.stars;
    const r = k === 'below' ? 5 : 13, c = this.sun.shadow.camera; if (c.right !== r) { Object.assign(c, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 60 }); c.updateProjectionMatrix(); }
    this.sun.target.position.copy(focus).setY(0); this.sun.position.set(focus.x + m.sun[2][0] * 1.6, m.sun[2][1] * 1.6, focus.z + m.sun[2][2] * 1.6); this.sky.position.copy(this.cam.position); this.stars.position.copy(this.cam.position);
    this.lamps.forEach((l, i) => (l.intensity = burnt || !this.place.root.visible ? 0 : 15 * m.lamp * (1 + 0.06 * sin(ms / 90 + i * 2)))); const F = this.place.fires;
    this.hot.forEach((l, i) => { const f = F[i * 2] || [0, 0, 0, 0]; l.position.set(f[0] + 1, f[1] + 1.6, f[2] * 0.75); l.intensity = F.length ? 34 * fire * (1 + 0.1 * sin(ms / 83 + i * 2) + 0.06 * sin(ms / 37 + i)) : 0; }); if (set.rear) { this.hot[1].position.set(...set.rear.slice(0, 3)); this.hot[1].intensity = set.rear[3]; }
    const n = set.near; this.near.intensity = n ? n[4] : 0; if (n) { this.near.position.set(n[0], n[1], n[2]); this.near.color.set(n[3]); }
  }
  paintFrame(ms, i) {
    const [id, a, b, mood, burnt] = this.cuts[i], s = ms - a, q = clamp(s / (b - a), 0, 1), under = mood === 'below', lights = this.place.lights; this.len = b - a; this.set = null; this.shake = 0;
    for (const f of this.cast) f.root.visible = false; this.dress(id, mood, burnt); if (lights) for (const [n, o] of lights.children.entries()) o.position.y = o.userData.p.y + 0.03 * sin(ms / 700 + n * 0.6);
    const [p0, l0, p1, l1] = this.picture(id).call(this, s, q, ms), e = this.ease(q, id), from = p0.clone().lerp(p1, e), look = l0.clone().lerp(l1, e);
    // A hand holds the camera, hardly. A blow shakes it.
    if (!this.calm) { const d = from.distanceTo(look) * 0.0016; from.add(V(0, sin(ms / 1300) * d, sin(ms / 1900) * d)); look.add(V(0, sin(ms / 1100 + 2) * d * 1.4, sin(ms / 1700 + 1) * d * 1.4)); if (this.shake) { const k = this.shake; from.add(V(0, sin(ms / 21) * k, sin(ms / 27) * k)); look.add(V(0, sin(ms / 23 + 1) * k, 0)); } }
    const tall = min(1, this.cam.aspect / 1.5); if (tall < 1) from.sub(look).multiplyScalar(1 / tall).add(look); from.y = max(from.y, under ? 0.3 : 0.55); this.cam.position.copy(from); this.cam.lookAt(look); this.cam.updateProjectionMatrix();
    const fire = this.blaze(id, s, burnt), set = this.set || {}, P = this.place, lv = set.fire; this.fire.root.visible = fire > 0; if (fire > 0) this.fire.draw(ms, n => (id === 'spread' ? at(fire, n / P.fires.length, n / P.fires.length + 0.25) : fire) * (lv ?? 1)); this.light(mood, set.focus || (under ? V(0, 0, 0) : look.clone().lerp(from, 0.25)), ms, burnt, fire);
    const A = this.motes.geometry.attributes.position, mm = this.motes.material, snow = set.snow, hot = fire > 0.3 && !snow, cold = this.id === 'pyro', rise = snow ? -0.00007 : hot ? 0.00013 : 0.000025; mm.color.set(snow ? '#eef6ff' : hot ? (cold ? '#8f9aff' : '#ff9a3a') : mood === 'dream' ? '#e8f0ff' : mood === 'gold' ? '#fff0c0' : this.id === 'necro' ? '#cfe6dc' : '#ffdfa0'); mm.opacity = snow ? 0.9 : hot ? 0.9 : mood === 'dream' ? 0.7 : under ? 0.4 : mood === 'gold' ? 0.8 : 0.35; mm.size = snow ? 0.1 : hot ? 0.12 : under ? 0.022 : 0.07; mm.blending = T.AdditiveBlending;
    this.spark.forEach(([a, b, c, d], i) => { const k = (((b + ms * rise * (0.5 + d)) % 1) + 1) % 1, x = look.x + (a - 0.5) * (under ? 5 : 17) + 0.5 * sin(k * 7 + d * 6), y = k * (under ? 1.5 : 6.5), z = look.z + (c - 0.5) * (under ? 4 : 12) + 0.4 * cos(k * 6 + a * 6); A.setXYZ(i, x, hypot(x - from.x, y - from.y, z - from.z) > (under ? 0.9 : 2.6) ? y : -9, z); }); A.needsUpdate = true; tint.mix.value = 0;
    const u = this.quad.material.uniforms; u.dream.value = mood === 'dream' ? 1 : 0; u.time.value = this.calm ? 0 : ms / 1000; u.over.value = 0; u.nf.value.set(this.cam.near, FAR);
  }
  // How the camera gets from the first view of a picture to its last.
  ease(q) { return 0.45 * at(q, 0, 1) + 0.55 * q; }
  // How long the picture before shines through at the start of picture i.
  fade() { return 650; }
  draw(ms) {
    const i = max(0, this.cuts.findLastIndex(c => ms >= c[1])), since = ms - this.cuts[i][1], F = this.fade(i);
    // The picture before this one, kept once as it was at its very end.
    if (i && since < F && this.kept !== i) { if (!this.old) this.old = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType }); this.old.setSize(this.rt.width, this.rt.height); this.paintFrame(this.cuts[i][1] - 1, i - 1); this.quad.material.uniforms.was.value = null; this.gl.setRenderTarget(this.rt); this.gl.render(this.scene, this.cam); this.gl.setRenderTarget(this.old); this.gl.render(this.flat, this.flatCam); this.gl.setRenderTarget(null); this.kept = i; }
    if (i && since >= F) this.kept = -1;
    this.paintFrame(ms, i); const u = this.quad.material.uniforms; if (this.kept === i && since < F) { u.was.value = this.old.texture; u.over.value = 1 - at(since, 0, F); }
    this.veil = this.veils(ms);
    this.show();
  }
  free(only) { if (this.old) this.old.dispose(); super.free(only); }
}
