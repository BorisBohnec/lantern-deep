// The throne scene: the Undead King on his throne, seen as he is for a moment, then your hero below, then the King
// again as the skeleton the dreams show you. One 3D room, its own canvas. The game side is src/js/ui/throne.js.
import * as T from 'three';
import { PX, Figure, poseAt, material, tint } from './rig.js';
import { HALL } from './hall-data.js';
const V = (x, y, z) => new T.Vector3(x, y, z), TILE = 32 * PX, STEP = 0.4, DAIS = 3 * STEP;
const lerp = (a, b, q) => a + (b - a) * q, smooth = q => q * q * (3 - 2 * q), at = (t, a, b) => smooth(Math.min(1, Math.max(0, (t - a) / (b - a))));
const rnd = (x, y = 0, z = 0, s = 1) => { let h = Math.imul(x * 73 + y * 179 + z * 283 + s * 977 + 11, 374761393); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// When things happen (ms). swap: he is out of the picture then.
export const BEATS = { pan: 4000, hero: 6000, back: 7500, bones: 9000, line: 9500, rise: 10300, end: 12600 };
const HERO_X = 10.4;

// ---- the room, in blocks like the figures ----
const PAL = { ...HALL.pal, k: '#14101b', '1': '#2b2438', '2': '#3b3250', '3': '#4d4266', '4': '#655885', '5': '#1c1627', g: '#c98a2e', G: '#f0bd45', H: '#ffe08a', h: '#7a4a22', c: '#7a2338', C: '#9a3147', w: '#e4dac6', s: '#b8ab97', e: '#8f6bd8', '6': '#6b6f7d', '7': '#9aa0ad', '8': '#474a56', '9': '#fff0a8', '!': '#ffc23f', '?': '#ff7a2a', '/': '#c8431a' };
const stone = (x, y, z) => { const q = rnd(x >> 1, y >> 1, z >> 1, 5); return q < 0.14 ? '1' : q > 0.88 ? '3' : '2'; };
function part(id, w, h, d, f, p = [0, 0, 0]) {
  let v = '';
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) for (let z = 0; z < d; z++) v += f(x, y, z) || '.';
  return { id, bone: 'base', p, r: [0, 0, 0], s: [w, h, d], at: [-(w - 1) / 2, 0.5, -(d - 1) / 2], v };
}
const still = (parts, pal = PAL) => { const f = new Figure('still'); for (const p of parts) f.build(p, pal); return f.root; };
// The throne: a high back that ends in points, a skull in the middle, arms with skulls to rest his hands on.
const throne = () => still([
  part('back', 7, 48, 34, (x, y, z) => {
    const o = Math.abs(z - 16.5), top = 47 - o * 0.5 - (o > 6 && o < 11 ? 5 : 0);
    if (y > top) return 0;
    if (o > 14.5 || y > top - 2) return y % 8 === 3 ? 'H' : x > 5 ? 'G' : 'g';
    if (x === 6) return o < 12 && y > 14 ? 0 : stone(x, y, z);
    if (x === 5 && o < 12 && y > 14) return (y + (o | 0)) % 8 === 0 && z % 4 === 1 ? 'g' : (z + (y >> 2)) % 5 ? 'c' : 'C';
    return stone(x, y, z);
  }, [-15, 0, 0]),
  part('backTop', 7, 24, 30, (x, y, z) => { const o = Math.abs(z - 14.5), spike = o < 2 ? 23 : Math.abs(o - 7.5) < 1.6 ? 15 : Math.abs(o - 13) < 1.4 ? 7 : 5 - o * 0.3; if (y > spike) return 0; const e = y > spike - 3; return x < 1 || x > 5 || (e && (x < 2 || x > 4)) ? 0 : e ? 'H' : x === 5 ? 'G' : 'g'; }, [-15, 38, 0]),
  part('seat', 26, 11, 34, (x, y, z) => { const o = Math.min(z, 33 - z); if (y > 8) return o > 4 && x > 1 && x < 25 ? (y === 10 && (o === 5 || x === 24) ? 0 : (x + z) % 6 ? 'c' : 'C') : 0; return x === 25 && y > 5 ? (z % 6 === 2 ? 'H' : 'G') : y === 8 && o < 1 ? 'g' : stone(x, y, z + 9); }, [0, 0, 0]),
  ...[-15.5, 15.5].map((z0, i) => part('arm' + i, 24, 23, 5, (x, y, z) => { const e = z === 0 || z === 4; if (y > 18) return x > 16 && !(e && (y === 22 || x === 23 || x === 17)) ? (x === 23 && y > 19 && y < 22 && (z === 1 || z === 3) ? 'k' : (x + y + z) % 5 ? 'w' : 's') : y < 21 ? (y === 20 ? 'G' : 'g') : 0; return x > 19 || x < 3 || y < 11 ? (e || x === 23 ? stone(x, y, z) : '1') : y > 16 ? 'g' : 0; }, [1, 0, z0]))
]);
// Steps up to it, with the carpet over them. n: how many blocks high.
const steps = [0, 1, 2].map(i => ({ x1: 2.5 + (2 - i) * 1.0, z: 4.0 + (2 - i) * 0.7, y: i * STEP }));
const column = () => {
  const round = (R, f) => (x, y, z) => { const r = Math.hypot(x - 11.5, z - 11.5); return r > R(y) || r < R(y) - 2.5 ? 0 : f(x, y, z, r); }, a = (x, z) => Math.floor(((Math.atan2(z - 11.5, x - 11.5) / 6.2832 + 1) % 1) * 14);
  const shaft = part('shaft', 24, 48, 24, round(() => 8.4, (x, y, z, r) => (r < 7.6 ? '1' : a(x, z) % 2 ? stone(x, y, z) : '3')));
  return still([part('foot', 24, 12, 24, round(y => (y < 4 ? 11.8 : y < 6 ? 10.6 : y < 9 ? 9.8 : 9), (x, y, z) => (y === 5 ? 'G' : y < 4 ? stone(x, y, z) : '3'))), { ...shaft, p: [0, 12, 0] }, { ...shaft, id: 's2', p: [0, 60, 0] }, { ...shaft, id: 's3', p: [0, 108, 0] }]);
};
const banner = () => still([part('cloth', 2, 46, 22, (x, y, z) => { const o = Math.abs(z - 10.5), low = o < 4 ? 8 - o * 2 : o * 0.4; if (y < low || (x && (z >> 2) % 2)) return 0; const c = Math.hypot((y - 28) * 0.9, z - 10.5); return y > 43 || o > 9.5 ? 'g' : (y > 25 && y < 28 && o < 5) || (y > 27 && y < 33 && [0, 1, 4, 5].includes(o | 0) && y < 30 + (o < 1 ? 3 : 2)) ? 'G' : c < 9 && c > 8 ? 'g' : (z + (y >> 3)) % 6 === 0 ? '1' : 'e'; })], { ...PAL, e: '#3a2670', '1': '#2b1b57' });
const brazier = () => still([part('bowl', 16, 26, 16, (x, y, z) => { const r = Math.hypot(x - 7.5, z - 7.5); return y < 2 ? (r < 5.5 ? '8' : 0) : y < 17 ? (r < 1.8 ? '6' : r < 3 && y % 6 === 2 ? 'g' : 0) : r < 4 + (y - 17) * 0.55 && (r > 2.6 + (y - 17) * 0.55 || y < 19) ? (y === 25 ? '7' : y === 22 ? 'g' : '8') : y > 21 && y < 24 && r < 6 ? (rnd(x, y, z) < 0.5 ? '?' : '/') : 0; })]);
const flame = seed => still([part('fire', 11, 18, 11, (x, y, z) => { const t = y / 18, r = Math.hypot(x - 5, z - 5) / 5.5, m = (t < 0.25 ? 0.8 + t * 0.7 : 1.05 * (1 - t) ** 0.8) + (rnd(x, y >> 1, z, seed) - 0.5) * 0.3; return r > m ? 0 : t + r * 0.55 < 0.4 ? '9' : t + r * 0.5 < 0.62 ? '!' : t < 0.72 ? '?' : '/'; })]);
// A hanging cage; the door of an open one stands wide.
const cage = open => {
  const door = a => a === 1 || a === 2, ang = (x, z) => ((Math.atan2(z - 10, x - 10) / 6.2832 + 1) % 1) * 8;
  const bars = part('bars', 21, 48, 21, (x, y, z) => {
    const d = Math.hypot(x - 10, z - 10), q = ang(x, z), gap = open && q > 0.6 && q < 2.4;
    if (d > 10.4) return 0;
    if (y < 2 || y === 33 || y === 34) return d > 8.4 ? (y === 1 || y === 34 ? '7' : '6') : y === 0 ? '5' : 0;
    if (y > 34) { const r = 10 - (y - 34) * 1.2; return d < Math.max(1.2, r) && d > r - 2 ? '8' : 0; }
    if (gap) return 0;
    const k = ((Math.floor(q) + 0.5) / 8) * 6.2832;
    return Math.hypot(x - 10 - 9.4 * Math.cos(k), z - 10 - 9.4 * Math.sin(k)) < 0.8 ? '6' : 0;
  }), chain = part('chain', 3, 48, 3, (x, y, z) => (y % 4 < 3 ? (y % 8 < 4 ? x === 1 : z === 1) && (y % 4 !== 1 || (x !== 1 || z !== 1)) : x === 1 && z === 1) ? '8' : 0, [0, 47, 0]);
  return still([bars, chain, { ...chain, id: 'c2', p: [0, 95, 0] }, ...(open ? [part('door', 2, 32, 14, (x, y, z) => (x === 0 && (z % 4 === 1 || y === 0 || y === 31) ? '7' : 0), [13, 1, 15])] : [])]);
};
// The game's own tiles, seen from right above: one pixel a block, dark where they lie deeper.
function tiled(w, h, pick, high = 32) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), d = x.createImageData((c.width = w * 32), (c.height = h * high)), col = {}, hex = k => (col[k] = col[k] || [1, 3, 5].map(i => parseInt((HALL.pal[k] || '#ff00ff').slice(i, i + 2), 16)));
  for (let Y = 0; Y < c.height; Y++) for (let X = 0; X < c.width; X++) {
    const [t, i] = pick((X / 32) | 0, (Y / high) | 0, X % 32, Y % high), deep = +t.d[i], m = (0.94 + rnd(X, Y) * 0.12) * (1 - Math.min(deep, 4) * 0.12), q = hex(t.c[i]), o = (Y * c.width + X) * 4;
    for (let k = 0; k < 3; k++) d.data[o + k] = q[k] * m;
    d.data[o + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  const m = new T.CanvasTexture(c); m.colorSpace = T.SRGBColorSpace; m.magFilter = T.NearestFilter; m.minFilter = T.LinearMipmapLinearFilter; m.anisotropy = 8; m.wrapS = m.wrapT = T.RepeatWrapping;
  return m;
}
const flat = (tex, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshLambertMaterial({ map: tex })); m.receiveShadow = true; return m; };
const dot = (() => { let t; return () => { if (t) return t; const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return (t = new T.CanvasTexture(c)); }; })();

// hold: how long he speaks and is looked at after that (ms).
// opts: { look: 0 to 6, hero: model id, caged: model ids of the heroes still locked in, cages: how many hang there }
window.cubeThrone = (canvas, opts) => new Scene(canvas, opts);
export { V, TILE, STEP, DAIS, PAL, lerp, smooth, at, rnd, part, stone, still, flame, dot, tiled, flat, throne, column };
// What every scene of its own has: a canvas, a camera, and the dark edge round every figure.
export class Stage {
  // canvas: or another stage, whose screen this one borrows.
  constructor(canvas) {
    if (canvas.gl) { Object.assign(this, { gl: canvas.gl, rt: canvas.rt, quad: canvas.quad, flat: canvas.flat, flatCam: canvas.flatCam, scene: new T.Scene(), cam: new T.PerspectiveCamera(34, 1, 0.3, 60) }); return; }
    const gl = (this.gl = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }));
    this.scene = new T.Scene(); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.toneMapping = T.NoToneMapping;
    this.cam = new T.PerspectiveCamera(34, 1, 0.3, 60);
    // The dark edge round every figure, found where the picture jumps from near to far.
    this.rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4, depthTexture: new T.DepthTexture(4, 4, T.UnsignedIntType) });
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
      depthTest: false, depthWrite: false, uniforms: { t: { value: this.rt.texture }, d: { value: this.rt.depthTexture }, px: { value: new T.Vector2() }, w: { value: 2 }, fade: { value: 1 }, dream: { value: 0 }, time: { value: 0 }, was: { value: null }, over: { value: 0 }, mist: { value: 0 }, nf: { value: new T.Vector2(this.cam.near, this.cam.far) } },
      vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `varying vec2 u; uniform sampler2D t, d, was; uniform vec2 px, nf; uniform float w, fade, dream, time, over, mist;
        float far(vec2 p){ float z = texture2D(d, p).x * 2.0 - 1.0; return 2.0 * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); }
        void main(){
          vec2 m = u - 0.5, s = u + dream * dot(m, m) * 0.022 * vec2(sin(u.y * 14.0 + time * 1.3), cos(u.x * 12.0 + time * 1.1)); // dream: the picture swims at its edges and loses its colours
          vec3 c = texture2D(t, s).rgb; float z = far(s), e = 0.0;
          // Ground that runs away from the eye is no edge: what it drops on one side it gains on the other.
          for (int i = 0; i < 6; i++) { float a = float(i) * 0.5236; vec2 o = vec2(cos(a), sin(a)) * px * w * (6.0 / z + 0.45); float q = z - far(s + o), r = z - far(s - o); e = max(e, smoothstep(0.22, 0.4, max(q, r) - max(0.0, -min(q, r)))); }
          c = mix(c, vec3(0.0065, 0.005, 0.011), e * 0.92 * (1.0 - mist) * (1.0 - smoothstep(14.0, 24.0, z)));
          c = mix(c, vec3(0.62, 0.78, 1.25) * pow(dot(c, vec3(0.3, 0.59, 0.11)), 0.88) * 1.25, dream * 0.82);
          c = mix(c * (1.0 - dot(m, m) * 1.05), vec3(0.5, 0.62, 0.95), dream * smoothstep(0.16, 0.5, dot(m, m)) * 0.8);
          c *= fade; if (over > 0.0) c = mix(c, texture2D(was, u).rgb, over); // the last picture fades out over the new one
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`
    }));
    this.quad.frustumCulled = false; this.flat = new T.Scene(); this.flat.add(this.quad); this.flatCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }
  figure(id) { const d = window.CUBE_MODELS[id], f = new Figure(d.kind, d.dim, d.joints); f.model = d; for (const p of d.parts) if (!p.use && !p.mail) f.build(p, d.pal); return f; }
  size(w, h) { this.gl.setSize(w, h, false); this.rt.setSize(w, h); this.cam.aspect = w / h; const u = this.quad.material.uniforms; u.px.value.set(1 / w, 1 / h); u.w.value = Math.max(1, h / 520); }
  // From the scene to the screen.
  show() { this.gl.setRenderTarget(this.rt); this.gl.render(this.scene, this.cam); this.gl.setRenderTarget(null); this.gl.render(this.flat, this.flatCam); }
  // only: this scene, not the screen.
  free(only) { this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); if (only) return; this.rt.dispose(); this.gl.dispose(); this.gl.forceContextLoss(); }
}
export class Scene extends Stage {
  constructor(canvas, { look, hero, caged, cages, talk = 1000, hold = 1800 }) {
    super(canvas); const S = this.scene;
    const line = BEATS.line, rise = line + Math.max(800, talk * 0.6);
    this.talk = talk; this.beats = { ...BEATS, rise, end: Math.max(rise + 2300, line + talk + hold) };
    S.background = new T.Color('#07050d'); S.fog = new T.Fog('#07050d', 11, 27);
    // Floor: the carpet runs from the door up to the throne.
    const L = 20, W = 11, mid = (W - 1) / 2, X0 = -3;
    const road = tiled(L, W, (tx, ty, px, py) => { const z = ty - mid, c = 31 - py, i = px * 32 + c; return Math.abs(z) < 2 ? [HALL.carpet[z === 1 ? 8 : z === -1 ? 2 : 0], i] : [HALL.floor[(rnd(tx, ty, 0, 3) * 8) | 0], i]; });
    const floor = flat(road, L * TILE, W * TILE); floor.rotation.x = -Math.PI / 2; floor.position.set((X0 + L / 2) * TILE, 0, 0); S.add(floor);
    const wallTex = tiled(L, 1, (tx, ty, px, py) => [HALL.wall[(rnd(tx, 5) * 4) | 0], py * 32 + px], HALL.high), high = HALL.high * PX;
    const dark = new T.MeshLambertMaterial({ color: '#2a2338' }), wall = (len, x, z, ry) => { const g = new T.Group(), low = flat(wallTex, len, high * 1.6), up = new T.Mesh(new T.PlaneGeometry(len, 9), dark); low.position.y = high * 0.8; up.position.y = high * 1.6 + 4.5; g.add(low, up); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g); };
    const zw = (W / 2) * TILE - 0.6; wall(L * TILE, (X0 + L / 2) * TILE, -zw, 0); wall(L * TILE, -2.6, 0, Math.PI / 2);
    // The steps.
    const slab = new T.MeshLambertMaterial({ color: PAL['3'] }), edge = new T.MeshLambertMaterial({ color: PAL.G }), red = tiled(1, 3, (tx, ty, px, py) => [HALL.carpet[[2, 0, 8][ty]], px * 32 + 31 - py]);
    const box = (w, h, d, m, x, y, z) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; S.add(b); return b; };
    for (const s of steps) {
      const x0 = -2.6, w = s.x1 - x0;
      box(w, STEP, s.z * 2, slab, x0 + w / 2, s.y + STEP / 2, 0); box(0.05, 0.05, s.z * 2 + 0.02, edge, s.x1, s.y + STEP - 0.025, 0); box(w, 0.05, 0.05, edge, x0 + w / 2, s.y + STEP - 0.025, -s.z);
      const t = flat(red, 1, 3 * TILE); t.rotation.x = -Math.PI / 2; t.position.set(s.x1 - 0.52, s.y + STEP + 0.004, 0); S.add(t);
      const f = flat(red, STEP, 3 * TILE); f.rotation.set(-Math.PI / 2, Math.PI / 2, 0, 'YXZ'); f.rotation.set(0, Math.PI / 2, 0); f.geometry = new T.PlaneGeometry(3 * TILE, STEP); f.material = new T.MeshLambertMaterial({ color: HALL.pal.r }); f.position.set(s.x1 + 0.004, s.y + STEP / 2, 0); S.add(f);
    }
    const seat = throne(); seat.position.set(0, DAIS, 0); S.add(seat);
    // Columns, banners, fires, cages.
    const col = column(); for (const x of [2.6, 7.4, 12.2, 17]) for (const z of [-5.6, ...(x > 15 ? [5.6] : [])]) { const c = col.clone(); c.position.set(x, 0, z); S.add(c); }
    const ban = banner(); for (const x of [0.2, 5, 9.8, 14.6]) { const b = ban.clone(); b.rotation.y = -Math.PI / 2; b.position.set(x, 3.0, -zw + 0.12); S.add(b); }
    for (const z of [-3.4, 3.4]) { const b = ban.clone(); b.position.set(-2.5, 3.2, z); S.add(b); }
    this.fires = [];
    for (const [x, z, y] of [[2.0, -3.1, DAIS], [2.0, 3.1, DAIS], [8.4, -3.6, 0], [13, -3.6, 0]]) {
      const b = brazier(), f = flame(x * 7 + z), l = new T.PointLight('#ff9a4a', 13, 9, 1.6); b.position.set(x, y, z); f.position.set(x, y + 1.05, z); f.traverse(m => m.isMesh && (m.castShadow = false)); l.position.set(x + 0.2, y + 1.9, z * 0.93); S.add(b, f, l);
      this.fires.push({ f, l, s: x + z });
    }
    this.sway = [];
    const spots = [[4.6, 2.2], [6.2, 1.5], [8.7, 2.1], [10.6, 1.4], [13.6, 1.9], [15.2, 1.4]];
    spots.slice(0, cages).forEach(([x, y], i) => {
      const who = caged[i], g = new T.Group(), c = cage(!who); g.add(c); c.position.y = -7; g.position.set(x, y + 7, -4.55); S.add(g); this.sway.push(g);
      if (who) { const f = this.figure(who); f.root.position.y = -6.9; f.root.rotation.y = -Math.PI / 2 + (i % 2 ? 0.5 : -0.4); g.add(f.root); f.pose(this.still(who, { hp: 0.35, lean: 0.12, noShield: 1 })); f.bone.itemR.visible = f.bone.itemL.visible = false; }
    });
    // Light: cold from above on him, and a little of everything.
    const key = (this.key = new T.SpotLight('#e6dcff', 125, 26, 0.42, 0.7, 1.7)); key.position.set(6.5, 10.5, 4.5); key.target.position.set(0, 2.2, 0); key.castShadow = true;
    const low = (this.low = new T.SpotLight('#ffe2bd', 120, 20, 0.5, 0.8, 1.7)); low.position.set(HERO_X - 5, 7.5, 5); low.target.position.set(HERO_X, 0.6, 0); low.castShadow = true;
    for (const l of [key, low]) { l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.0008; l.shadow.normalBias = 0.03; l.shadow.camera.near = 2; }
    S.add(key, key.target, low, low.target, new T.AmbientLight('#8d80c8', 1.05), new T.HemisphereLight('#a99cff', '#3a2030', 0.45));
    // The two of them. Both kings are there; only one is seen.
    this.man = this.figure('king_sit' + look); this.bones = look ? this.figure('king_sit0') : this.man;
    this.hero = this.figure(hero); this.heroId = hero; this.look = look;
    for (const k of [this.man, this.bones]) { k.root.position.set(0.05, DAIS, 0); S.add(k.root); }
    this.hero.root.rotation.y = Math.PI; S.add(this.hero.root);
    // His eyes light up.
    const glow = c => new T.Sprite(new T.SpriteMaterial({ map: dot(), color: c, blending: T.AdditiveBlending, depthWrite: false, transparent: true }));
    this.eyes = [-1, 1].map(s => { const e = glow('#b58cff'); e.position.set(8.6 * PX, 0.9 * PX, s * 3.2 * PX); e.scale.setScalar(0.3); this.bones.bone.head.add(e); return e; });
    this.eyeLight = new T.PointLight('#a070ff', 0, 7, 1.5); this.eyeLight.position.set(1.4, DAIS + 2.9, 0); S.add(this.eyeLight);
    // Dust in the light.
    const n = 160, P = new Float32Array(n * 3); this.dust = [...Array(n)].map((_, i) => [rnd(i, 1) * 17 - 1, rnd(i, 2) * 5, rnd(i, 3) * 8 - 4, rnd(i, 4) * 6.28]);
    this.motes = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(P, 3)), new T.PointsMaterial({ map: dot(), color: '#cbb6ff', size: 0.06, transparent: true, opacity: 0.55, blending: T.AdditiveBlending, depthWrite: false })); this.motes.frustumCulled = false; S.add(this.motes);
  }
  still(id, more) { return { ...window.CUBE_MODELS[id].rest, ...more }; }
  // How he sits at ms: tired and bent at first, then he lifts his head; later the skeleton sits up, speaks and gets up.
  king(ms) {
    const B = this.beats, bones = ms > (B.hero + B.back) / 2, rest = this.man.model.rest, wave = Math.sin(ms / 620), j = o => [o.x || 0, o.y || 0, 0, 0, 0, o.rz || 0, o.sx ?? 1, o.sy ?? 1, o.sz ?? 1];
    const up = at(ms, B.rise, B.rise + 1100), wake = bones ? at(ms, B.back + 300, B.bones) : at(ms, 1700, 2900) * 0.72, talk = ms > B.line && ms < B.line + this.talk ? Math.abs(Math.sin((ms - B.line) / 95)) * 15 + 4 : 2;
    const look = bones ? 0 : at(ms, 2200, 3200) * 0.25;
    return { ...rest, x: 0.02 + up * 0.42, y: lerp(-0.075, 0, up), hx: 0, dip: 0, lean: lerp(lerp(0.34, 0.06, wake), 0.1 - up * 0.08, up) + wave * 0.008, tw: lerp(0.05, 0, wake), hp: lerp(0.36, -0.02, wake) + wave * 0.012, hy: look, S: [lerp(0.44, 0.52, up), lerp(0.8, 0.92, up) + wave * 0.004, -0.46], sd: [0.02, 1, -0.03], H: [lerp(0.42, 0.3, up), lerp(0.72, 0.84, up), lerp(0.36, 0.5, up)], fS: [lerp(0.5, 0.05, up), 0, -0.12], fH: [lerp(0.5, -0.05, up), 0, 0.12],
      lap: j({ sx: lerp(1, 0.05, at(up, 0.1, 0.8)), sy: lerp(1, 0.8, up), sz: lerp(1, 0.9, up) }), fall: up > 0.75 ? j({ sx: 0, sy: 0, sz: 0 }) : j({ sy: lerp(0.8, 0.9, up), sz: 1 }), hem: up > 0.02 ? j({ sy: Math.max(0.05, at(up, 0.05, 0.7)), sx: lerp(0.7, 1, up), rz: -7 * Math.sin(up * 3.1) }) : j({ sx: 0, sy: 0, sz: 0 }),
      mCape: j({ rz: up * -14 * Math.sin(up * 3.1) - 3, sy: lerp(0.62, 1, up) }), jaw2: [0, -(bones ? talk : 2) / 14, 0, 0, 0, -(bones ? talk : 2), 1, 1, 1], orb: j({ sx: 1 + (bones ? wake : 0) * 0.25, sy: 1 + (bones ? wake : 0) * 0.25, sz: 1 }) };
  }
  camera(ms) {
    const B = this.beats, tall = Math.min(1, this.cam.aspect / 1.5), Y = DAIS;
    // Where it stands and where it looks: him, the way over, your hero, him again, close.
    const A0 = [V(5.6, Y + 2.0, 3.6), V(0.1, Y + 1.55, 0)], A1 = [V(4.9, Y + 2.05, 2.8), V(0.1, Y + 2.2, 0)], H0 = [V(HERO_X - 4.0, 2.0, 3.0), V(HERO_X, 0.95, 0)], H1 = [V(HERO_X - 3.5, 1.75, 2.6), V(HERO_X, 1.0, 0)], K0 = [V(6.2, Y + 1.0, 2.9), V(0.1, Y + 1.85, 0)], K1 = [V(6.7, Y + 0.5, 2.6), V(0.45, Y + 1.95, 0)];
    let a, b, q;
    if (ms < B.pan) [a, b, q] = [A0, A1, at(ms, 0, B.pan + 300)]; else if (ms < B.hero) [a, b, q] = [A1, H0, at(ms, B.pan, B.hero)]; else if (ms < B.back) [a, b, q] = [H0, H1, at(ms, B.hero, B.back)]; else if (ms < B.bones) [a, b, q] = [H1, K0, at(ms, B.back, B.bones)]; else [a, b, q] = [K0, K1, at(ms, B.bones, B.end)];
    const p = a[0].clone().lerp(b[0], q), l = a[1].clone().lerp(b[1], q);
    if (tall < 1) p.sub(l).multiplyScalar(1 / tall).add(l);
    this.cam.position.copy(p); this.cam.lookAt(l); this.cam.updateProjectionMatrix();
  }
  draw(ms) {
    const B = this.beats, bones = ms > (B.hero + B.back) / 2, h = this.hero, M = h.model.moves, kp = this.king(ms);
    this.man.root.visible = !bones; if (bones || this.bones !== this.man) this.bones.root.visible = bones; (bones ? this.bones : this.man).pose(kp);
    // Your hero walks in and stops below the steps.
    const stop = B.hero + 150, walk = ms < stop, x = HERO_X + Math.max(0, stop - ms) * 0.0021; h.root.position.set(x, 0, 0);
    const wp = poseAt(h.model.rest, walk ? M.walk : M.idle, ms), ip = poseAt(h.model.rest, M.idle, ms), q = at(ms, stop, stop + 220); for (const k in ip) if (!walk && q < 1 && typeof ip[k] === 'number') ip[k] = lerp(poseAt(h.model.rest, M.walk, stop)[k], ip[k], q);
    const hp = walk ? wp : ip; if (typeof hp.hp === 'number') hp.hp -= 0.32 * at(ms, stop + 100, stop + 700); h.pose(hp);
    for (const { f, l, s } of this.fires) { const w = 1 + 0.09 * Math.sin(ms / 70 + s) + 0.06 * Math.sin(ms / 31 + s * 3); f.scale.set(2 - w, w, 2 - w); f.rotation.y = Math.floor(ms / 110 + s) * 1.57; l.intensity = 13 * w; }
    this.sway.forEach((g, i) => (g.rotation.x = 0.022 * Math.sin(ms / 900 + i * 1.7), g.rotation.z = 0.03 * Math.sin(ms / 1100 + i)));
    const eye = bones ? at(ms, B.back + 700, B.bones + 200) * (0.85 + 0.15 * Math.sin(ms / 90)) : 0; for (const e of this.eyes) { e.material.opacity = eye; e.visible = eye > 0; } this.eyeLight.intensity = eye * 2.2;
    const P = this.motes.geometry.attributes.position; this.dust.forEach(([a, b, c, w], i) => P.setXYZ(i, a + 0.3 * Math.sin(ms / 2600 + w), (b + ms * 0.00012) % 5, c + 0.3 * Math.cos(ms / 3100 + w))); P.needsUpdate = true;
    this.camera(ms); tint.mix.value = 0;
    this.quad.material.uniforms.fade.value = at(ms, 0, 900) * (1 - at(ms, B.end - 700, B.end));
    this.show();
  }
}
