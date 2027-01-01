// The opening: the old hero's statue in your town, the dream of its end, the dream of winning, the night it comes true,
// and the mountain. Everything is worked out from the time alone. The game side is src/js/ui/intro.js.
import * as T from 'three';
import { PX, Figure, poseAt, anchors, tint } from './rig.js';
import { Stage, V, lerp, at, rnd, part, still, flame, dot } from './throne.js';
import { burning, paint, fireMat, ruin, mix, J } from './finale.js';
import { Effects } from './fx.js';
const { PI, sin, cos, max, min, floor, hypot } = Math;
const FX = 4.2, GATE = -34.7, FAR = 170; // where you stand and fight, the way into the mountain, how far the eye reaches
const read = s => 1100 + s.length * 54; // how long a line stays
const FIGHT = 5600, HITS = [1000, 2650, 4330]; // the fight, and when each of the three falls

// ---- the town, in blocks ----
const WOOD = { b: '#5a3b2a', B: '#6e4a33', d: '#3f2a20', i: '#8b6a48' };
const PLASTER = [['#d9c6a0', '#cbb58c'], ['#c9b7a6', '#b9a592'], ['#d2b48a', '#c2a177'], ['#bfc0b4', '#aeb0a4']];
const ROOF = [['#9a4a3a', '#7f3a30', '#b05a45'], ['#5d6478', '#4c5266', '#6d7489'], ['#7d5a3c', '#694a32', '#8e6a48'], ['#86404a', '#6e323d', '#9a4e58']];
const winMat = new T.MeshBasicMaterial({ vertexColors: true });
const house = i => {
  const W = 46, H = 30, D = 36, win = (u, y, n) => { for (let a = 9; a < n - 8; a += 14) if (u >= a && u < a + 7 && y > 11 && y < 21) return u === a || u === a + 6 || y === 12 || y === 20 || u === a + 3 || y === 16 ? 'i' : '*'; return 0; };
  const door = (x, y) => x > 18 && x < 28 && y < 18 && (x === 19 || x === 27 || y === 17 ? 'd' : x === 25 && y === 8 ? 'G' : x % 3 ? 'B' : 'b');
  const wall = (x, y, z) => {
    if (!(x < 1 || x > W - 2 || z < 1 || z > D - 2)) return 0;
    const side = x < 1 || x > W - 2, u = side ? z : x, n = side ? D : W;
    if (z > D - 2 && door(x, y)) return door(x, y);
    const w = !(z > D - 2 && x > 15 && x < 31) && win(u, y, n); if (w) return w;
    if (y < 4) return rnd(u >> 2, y >> 1, side, 3) < 0.4 ? 's' : 'S';
    return u < 2 || u > n - 3 || y > H - 3 || y === 9 || u % 14 === 1 ? (rnd(u, y, i) < 0.3 ? 'B' : 'b') : rnd(u >> 1, y >> 1, side, i) < 0.22 ? 'q' : 'p';
  };
  const roof = (x, y, z) => {
    const o = Math.abs(z - 22), top = 25 - o * 1.12, deep = top - y;
    if (deep < 0) return 0;
    if (deep < 3) return y < 1 && x % 4 === 0 ? 0 : (y + (x >> 2) * 3) % 5 === 0 ? 'Q' : rnd(x >> 2, y >> 1, z >> 2, i) < 0.25 ? 'T' : 'R';
    return (x === 4 || x === 49) && o < 19 ? (o < 1 || y === 1 || Math.abs(o - 8) < 1 ? 'b' : 'p') : 0;
  };
  const pal = { ...WOOD, p: PLASTER[i % 4][0], q: PLASTER[i % 4][1], R: ROOF[i % 4][0], Q: ROOF[i % 4][1], T: ROOF[i % 4][2], s: '#6b6672', S: '#7d7884', G: '#f0bd45', '*': '#ffffff' };
  const lit = (x, y, z) => (wall(x, y, z) === '*' ? '*' : 0), solid = (x, y, z) => { const c = wall(x, y, z); return c === '*' ? 0 : c; };
  const g = still([part('wall', W, H, D, solid), part('win', W, H, D, lit), part('roof', 54, 26, 45, roof, [0, H - 3, 0]), part('chim', 7, 22, 7, (x, y, z) => ((x === 0 || x === 6 || z === 0 || z === 6) && !(y === 21 && (x + z) % 2) ? (rnd(x >> 1, y >> 1, z >> 1) < 0.4 ? 's' : 'S') : 0), [12, H + 8, -8])], pal);
  g.traverse(o => { if (o.isMesh && o.userData.id === 'win') { o.material = winMat; o.castShadow = false; } });
  return g;
};
// A post with a lantern on an arm.
const lantern = () => {
  const g = still([part('post', 5, 44, 5, (x, y, z) => (y < 3 || (x > 0 && x < 4 && z > 0 && z < 4 && !((x === 1 || x === 3) && (z === 1 || z === 3))) ? (y % 7 ? 'b' : 'B') : 0)), part('arm', 13, 3, 3, (x, y, z) => (z === 1 && y === 1 ? 'b' : 0), [5, 41, 0]), part('cage', 7, 10, 7, (x, y, z) => { const e = +(x === 0 || x === 6) + +(z === 0 || z === 6); return y === 0 || y === 8 ? 'k' : y === 9 ? (hypot(x - 3, z - 3) < 1.5 ? 'k' : 0) : e === 2 ? 'k' : 0; }, [9, 31, 0]), part('win', 5, 7, 5, () => '*', [9, 32, 0])], { ...WOOD, k: '#2a2430', '*': '#ffffff' });
  g.traverse(o => { if (o.isMesh && o.userData.id === 'win') { o.material = winMat; o.castShadow = false; } });
  return g;
};
const pine = i => { const h = 58 + ((rnd(i, 3) * 14) | 0); return still([part('t', 33, h, 33, (x, y, z) => { const r = hypot(x - 16, z - 16); if (y < 12) return r < 2.6 ? 'b' : 0; const k = (h - y) / (h - 12), lay = ((h - y) % 13) / 13, R = 15.5 * k * (0.62 + 0.45 * lay) + rnd(x, y >> 1, z, i) * 1.8; return r > R || r < R - 3.4 ? 0 : rnd(x >> 1, y >> 1, z >> 1, i) < 0.3 ? 'n' : lay > 0.8 ? 'N' : 'm'; })], { ...WOOD, m: '#3d6a45', n: '#4c7d50', N: '#2d5139' }); };
const stump = i => still([part('t', 9, 40, 9, (x, y, z) => { const r = hypot(x - 4, z - 4), top = 20 + 18 * rnd(i, 2) - r * 2; return r < 3.1 - y * 0.03 && y < top ? (y > top - 3 && rnd(x, y, z) < 0.35 ? 'e' : rnd(x, y >> 1, z) < 0.3 ? 'a' : 'k') : 0; }), part('arm', 12, 9, 3, (x, y, z) => (Math.abs(y - x * 0.6) < 1.3 && z === 1 ? 'k' : 0), [6, 14, 0])], { k: '#1c1518', a: '#2c2023', e: '#ff7a2a' });
const fence = () => still([part('f', 48, 14, 3, (x, y, z) => (x % 12 < 3 ? (y < 13 || x % 12 === 1 ? 'b' : 0) : z === 1 && (y === 5 || y === 6 || y === 10 || y === 11) ? 'B' : 0))], WOOD);
const barrel = () => still([part('b', 13, 17, 13, (x, y, z) => { const r = hypot(x - 6, z - 6), R = 5.4 + sin((y / 16) * PI) * 1.1; return r > R || (r < R - 2 && y < 15) || y > 15 ? 0 : y === 3 || y === 12 ? 'k' : (Math.atan2(z - 6, x - 6) * 5) % 2 < 0.6 ? 'b' : 'B'; })], { ...WOOD, k: '#4a4a55' });
const plinth = () => still([part('p', 44, 26, 44, (x, y, z) => { const g = y < 5 ? 0 : y > 21 ? 2 : 4, o = min(x, z, 43 - x, 43 - z); return o < g || o > g + 3 && y !== 25 && y !== 4 ? 0 : x === 43 - g && y > 9 && y < 18 && z > 12 && z < 31 ? (y === 10 || y === 17 || z === 13 || z === 30 ? 'g' : (y % 3 === 0 && (z * 7) % 5 > 1 ? 'd' : 'y')) : rnd(x >> 2, y >> 2, z >> 2) < 0.22 ? 'k' : 'a'; })], { a: '#857f8a', k: '#736d79', g: '#c98a2e', y: '#e0ac45', d: '#7a4a22' });
const cloud = i => { const g = still([part('c', 48, 10, 26, (x, y, z) => { const q = max(...[0, 1, 2, 3].map(k => 1 - hypot((x - 8 - k * 10.5) / (8 + 6 * rnd(i, k)), (y - 2) / (4 + 5 * rnd(i, k, 1)), (z - 13) / (7 + 5 * rnd(i, k, 2))))); return q > 0 ? (y < 3 ? 'g' : y < 5 && rnd(x >> 2, z >> 2, i) < 0.5 ? 'g' : 'w') : 0; })], { w: '#ffffff', g: '#d3dbe8' }); g.traverse(o => o.isMesh && ((o.material = cloudMat), (o.castShadow = o.receiveShadow = false))); return g; };
const cloudMat = new T.MeshBasicMaterial({ vertexColors: true, color: '#fff', transparent: true, opacity: 0.85, fog: false });

// Pixels on the ground: grass, a cobbled square with a road through it, and paw prints burnt into it.
const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), d = x.createImageData(w, h), memo = {}; for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) { const k = f(X, Y); if (!k) continue; const v = (memo[k] ??= parseInt(k.slice(1), 16)), i = (Y * w + X) * 4; d.data[i] = v >> 16; d.data[i + 1] = (v >> 8) & 255; d.data[i + 2] = v & 255; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.magFilter = T.NearestFilter; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 8; return t; };
const grass = c => { const t = canvas(256, 256, (x, y) => { const big = sin(x * 0.0736) * cos(y * 0.0491) + sin((x + y) * 0.0491), r = rnd(x, y >> 1, 0, 2); return r < 0.07 ? c[3] : rnd(x >> 1, y >> 2, 0, 4) < 0.14 ? c[2] : big + (rnd(x >> 2, y >> 2) - 0.5) > 0.35 ? c[1] : c[0]; }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(200 / 12.8, 90 / 12.8); return t; };
const PU = 16; // road pixels to a unit
function road() {
  const w = 58 * PU, h = 15 * PU, cobble = (x, y) => { const row = floor(y / 8), X = x + (row % 2) * 5, cx = floor(X / 10), fx = X % 10, fy = y % 8, s = rnd(cx, row, 1); return fx === 0 || fy === 0 || ((fx === 1 || fx === 9) && (fy === 1 || fy === 7)) ? '#5d5148' : fy < 3 ? (s < 0.3 ? '#a2978d' : s < 0.7 ? '#978b81' : '#aba096') : s < 0.3 ? '#8c8178' : s < 0.7 ? '#81766d' : '#958a80'; };
  // x from GATE - 3 to 18; the square lies round x = 1.8.
  return canvas(w, h, (px, py) => { const x = px / PU + GATE - 2, z = py / PU - 7.5, n = (rnd(px >> 3, py >> 3) - 0.5) * 0.9, sq = hypot((x - 1.8) / 7.6, z / 5.6) + n * 0.12, m = 1.45 + 0.35 * sin(x * 0.5) + n * 0.5, zz = z - 0.5 * sin(x * 0.28) * at(-x, 6, 12) * at(x, GATE + 1, GATE + 8); if (sq < 1) return cobble(px, py); if (Math.abs(zz) > m) return 0; return x > -9 && rnd(px >> 3, py >> 3, 2) < at(x, -12, -5) ? cobble(px, py) : Math.abs(Math.abs(zz) - 0.7) < 0.2 ? '#6b5341' : rnd(px >> 1, py >> 1, 5) < 0.2 ? '#8b7055' : '#7d634b'; });
}
const paw = () => canvas(12, 12, (x, y) => { const d = (a, b, r) => hypot(x - a, y - b) < r; return d(4, 5.5, 3) || d(9, 2, 1.4) || d(10, 5.5, 1.4) || d(9, 9, 1.4) ? '#ffffff' : 0; });

// ---- the mountain: columns of rock, snow on top; only what can be seen is made ----
function mountain() {
  const B = 0.55, nx = 84, nz = 170, X0 = -35, H = new Float32Array(nx * nz), hill = (x, z, a, b, h, r) => h * max(0, 1 - hypot((x - a) / r, (z - b) / (r * 1.25))) ** 1.12;
  const rough = (x, z) => 2.2 * sin(x * 0.55 + z * 0.3) * cos(z * 0.45) + 1.3 * sin(z * 1.1 + x * 0.7);
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const x = X0 - i * B, z = (k - nz / 2) * B, front = at(-x, -X0 - 0.5, -X0 + 3.5); let h = max(hill(x, z, -64, 1, 35, 36), hill(x, z, -66, -26, 24, 27), hill(x, z, -64, 27, 20, 26)) + rough(x, z) * 0.75 + (rnd(i >> 1, k >> 1, 3) - 0.5) * 1.8; h = max(h, 4.8 * front * max(0, 1 - Math.abs(z) / 15)); H[i * nz + k] = max(0, floor(h / B)); }
  const h = (i, k) => (i < 0 || k < 0 || i >= nx || k >= nz ? 0 : H[i * nz + k]), out = [];
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const t = h(i, k); if (!t) continue; const low = max(0, min(t - 1, h(i - 1, k), h(i, k - 1), h(i, k + 1))); const way = Math.abs((k - nz / 2) * B) < 1.5 && i < 5 ? 6 : 0; for (let y = max(way, way && i < 1 ? 0 : low); y < t; y++) out.push([X0 - i * B, y, (k - nz / 2) * B, t, i, k]); }
  const m = new T.InstancedMesh(new T.BoxGeometry(B, B, B), new T.MeshLambertMaterial(), out.length), M = new T.Matrix4(), c = new T.Color();
  out.forEach(([x, y, z, t, i, k], n) => { m.setMatrixAt(n, M.makeTranslation(x, (y + 0.5) * B, z)); const snow = y > 34 + 7 * rnd(i >> 2, k >> 2, 7) && y > t - 3, moss = y < 7 && y === t - 1 && rnd(i >> 1, k >> 1, 9) < 0.55, s = rnd(i >> 1, y >> 1, k >> 1, 8); m.setColorAt(n, c.set(snow ? '#e4e8f4' : moss ? '#4d6b48' : s < 0.3 ? '#5d5868' : s < 0.7 ? '#6b6576' : '#777083')); });
  m.castShadow = false; m.receiveShadow = true; m.frustumCulled = false; return m;
}
// The way in: an arch of old stone with a skull over it, and nothing but dark behind.
const gate = () => {
  const s = (x, y, z) => { const q = rnd(x >> 2, (y + (z >> 3)) >> 2, z >> 2, 5); return y % 6 === 0 && rnd(x, y, z) < 0.6 ? 'd' : q < 0.25 ? '1' : q > 0.8 ? '3' : '2'; };
  return still([part('arch', 12, 74, 92, (x, y, z) => { const o = Math.abs(z - 45.5), hole = y < 38 ? o < 23 : hypot((y - 38) * 0.95, o) < 23; if (hole || y > 73 - max(0, o - 26) * 1.3 - (z >> 3) % 2 * 2) return 0; const rim = y < 38 ? o < 28 : hypot((y - 38) * 0.95, o) < 28; return rim ? (x > 9 && !((y < 38 ? y : floor(Math.atan2(y - 38, z - 45.5) * 22)) % 7) ? 'd' : '4') : x > 9 && rnd(y >> 2, z >> 2, 3) < 0.2 ? 0 : s(x, y, z); }),
    part('skull', 8, 15, 15, (x, y, z) => { const o = Math.abs(z - 7), r = hypot((y - 9) / 6.2, o / 7.3); if (y < 4) return o < 4.5 && x < 7 && !(y < 2 && z % 2) ? 'w' : 0; if (r > 1 || x > 7 - r * 2.5) return 0; return x > 4 && hypot(y - 8, o - 3.2) < 2.1 ? 'k' : y < 6 && o < 1 ? 'k' : 'w'; }, [8, 58, 0])], { '1': '#4a4356', '2': '#585065', '3': '#665e74', '4': '#756c80', d: '#37313f', w: '#d9d2c4', k: '#120d18' });
};

// ---- the light of each hour ----
const C = c => new T.Color(c);
const MOODS = {
  day: { sky: ['#4f8fd0', '#8dbfe0', '#f3dcae'], fog: ['#cfd6cf', 34, 135], sun: ['#ffe9c0', 2.6, [14, 15, 11]], amb: ['#cfd6ff', 1.15], hemi: [0.5], win: '#4a5a72', lamp: 0, stars: 0, cloud: ['#ffffff', 0.9], grey: 1 },
  burn: { sky: ['#1c0709', '#6e1614', '#ff6a2c'], fog: ['#7a2015', 9, 62], sun: ['#ff7a3c', 2.3, [-14, 7, -7]], amb: ['#c06a70', 0.85], hemi: [0.35], win: '#000000', lamp: 0, stars: 0, cloud: ['#3a1212', 0.8], burnt: 1, grey: 1 },
  dream: { sky: ['#2b3a63', '#5a76ab', '#b9cdec'], fog: ['#8ea6cf', 10, 55], sun: ['#e4ecff', 2.5, [7, 15, 9]], amb: ['#b8c6ff', 1.25], hemi: [0.5], win: '#ffffff', lamp: 0.5, stars: 1, cloud: ['#ffffff', 0.35], grey: 1 },
  night: { sky: ['#070b1c', '#152042', '#34406a'], fog: ['#1b2444', 14, 80], sun: ['#9db4ff', 1.45, [8, 15, 10]], amb: ['#6f7ec4', 0.95], hemi: [0.35], win: '#ffc765', lamp: 1, stars: 1, cloud: ['#4a5680', 0.35], grey: 1 },
  dawn: { sky: ['#4a4a86', '#c0708a', '#ffc58a'], fog: ['#c99093', 20, 105], sun: ['#ffc094', 2.3, [16, 8, 9]], amb: ['#a99cd8', 1.0], hemi: [0.45], win: '#d99a55', lamp: 0.25, stars: 0, cloud: ['#ffc9b8', 0.75], grey: 1 }
};
const skyTex = m => canvas(1, 128, (x, y) => { const q = 1 - y / 127, h = (q - 0.5) * 2, a = C(m.sky[2]), b = C(m.sky[1]), c = C(m.sky[0]); return '#' + (h < 0.16 ? a.lerp(b, at(h, -0.02, 0.16)) : b.lerp(c, at(h, 0.16, 0.6))).getHexString(); });

window.cubeIntro = (canvas, opts) => new Intro(canvas, opts);
class Intro extends Stage {
  // lines: { old, gone, burn, turn, see, come, left, behind, now, won, tracks, only }, only their length counts here.
  constructor(canvas, { lines: L }) {
    super(canvas);
    const S = this.scene, t = (this.t = {}), says = (this.says = []), cuts = (this.cuts = []);
    const add = (o, x = 0, y = 0, z = 0, r = 0, to = S) => (o.position.set(x, y, z), (o.rotation.y = r), to.add(o), o), say = (a, s, who = '') => (says.push({ t: a, end: a + read(s), s, who }), a + read(s));
    this.cam.far = FAR; this.quad.material.uniforms.nf.value.set(this.cam.near, FAR); this.cam.layers.enable(3);
    // ---- when things happen ----
    let c = 900; cuts.push(['statue', 0]); c = say(c, L.old) + 250; t.square = c - 100; cuts.push(['square', t.square]); c = say(c + 500, L.gone) + 700;
    t.burn = c; cuts.push(['burn', c]); c = say(c + 700, L.burn) + 900; t.wake = c; c += 350;
    t.dream = c; cuts.push(['dream', c]); c = say(c + 500, L.turn) + 200; t.fight1 = c - 300; cuts.push(['dreamfight', t.fight1]); say(c, L.see); c = t.fight1 + FIGHT + 100; t.wake2 = c; c += 350;
    t.come = c; cuts.push(['come', c]); c = say(c + 500, L.come) + 300; t.fight2 = c; cuts.push(['fight', c]);
    for (const [k, i] of [['left', 0], ['behind', 1], ['now', 2]]) { const a = c + HITS[i] - 850; says.push({ t: a, end: a + 1150, s: L[k], who: 'dream' }); }
    c += FIGHT; t.cheer = c; cuts.push(['cheer', c]); c = say(c + 500, L.won) + 500; t.road = c; cuts.push(['road', c]); c = say(c + 700, L.tracks) + 500;
    t.gate = c; cuts.push(['gate', c]); c = say(c + 1500, L.only, 'dream') + 200; t.dark = c; t.end = c + 1700;
    // ---- sky ----
    this.sky = add(new T.Mesh(new T.SphereGeometry(FAR * 0.9, 24, 32), new T.MeshBasicMaterial({ side: T.BackSide, fog: false, depthWrite: false }))); this.sky.renderOrder = -2; this.skies = {}; for (const k in MOODS) this.skies[k] = skyTex(MOODS[k]);
    const sp = new Float32Array(420 * 3); for (let i = 0; i < 420; i++) { const a = rnd(i, 1) * 6.283, h = 0.08 + rnd(i, 2) * 0.85, r = FAR * 0.86; sp.set([cos(a) * r * Math.sqrt(1 - h * h), h * r, sin(a) * r * Math.sqrt(1 - h * h)], i * 3); }
    this.stars = add(new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(sp, 3)), new T.PointsMaterial({ color: '#dfe8ff', size: 2.4, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.8, depthWrite: false }))); this.stars.frustumCulled = false;
    this.clouds = [0, 1, 2, 3, 4, 5].map(i => { const o = add(cloud(i), -30 - rnd(i, 5) * 60, 30 + rnd(i, 6) * 16, -62 + i * 25); o.scale.setScalar(4 + rnd(i, 7) * 3); o.rotation.y = PI / 2; return o; });
    // ---- ground ----
    const earth = add(new T.Mesh(new T.PlaneGeometry(200, 90), new T.MeshLambertMaterial({ map: grass(['#5c7f45', '#678b4b', '#4f7040', '#83a35a']) })), -35); earth.rotation.x = -PI / 2; earth.receiveShadow = true; this.earth = earth; this.green = earth.material.map; this.ash = grass(['#3d2f30', '#463537', '#322627', '#6b4a3c']);
    const way = add(new T.Mesh(new T.PlaneGeometry(58, 15), new T.MeshLambertMaterial({ map: road(), alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })), GATE - 2 + 29, 0.012, 0); way.rotation.x = -PI / 2; way.receiveShadow = true; this.way = way;
    this.prints = new T.Group(); S.add(this.prints); const pm = new T.MeshBasicMaterial({ map: paw(), color: '#26120e', alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), pg = new T.PlaneGeometry(0.42, 0.42);
    for (let i = 0; i < 96; i++) { const x = -3.5 - i * 0.34, z = (i % 3 - 1) * 0.62 + 0.5 * sin(x * 0.28) * at(-x, 6, 12) + (i % 2 ? 0.14 : -0.14), m = new T.Mesh(pg, pm); m.rotation.set(-PI / 2, 0, PI + (rnd(i, 4) - 0.5) * 0.5); m.position.set(x, 0.02, z); this.prints.add(m); }
    // ---- town, whole and burnt ----
    const W = (this.whole = new T.Group()), N = (this.burnt = new T.Group()); S.add(W, N);
    const spots = [[-9.5, -7.6, 0.12], [-3.4, -8.8, -0.06], [2.6, -8.6, 0.05], [8.4, -7.8, -0.1], [-15.5, -9.4, 0.3], [-9.4, 8.6, PI - 0.15], [-15.8, 9.2, PI - 0.3], [-3.2, 10.2, PI], [14.4, -8.4, -0.25], [9, 11, PI + 0.1]], hs = [0, 1, 2, 3].map(house), rs = [0, 1, 2, 3].map(ruin);
    spots.forEach(([x, z, r], i) => { const s = 1.55 + rnd(i, 30) * 0.25; add(hs[i % 4].clone(), x, 0, z, r, W).scale.set(s, s * (0.95 + rnd(i, 31) * 0.2), s); add(rs[(i + 1) % 4].clone(), x, 0, z, r, N).scale.set(1.55, 1.7 + rnd(i, 32) * 0.6, 1.55); });
    const ps = [0, 1, 2].map(pine), st = [0, 1, 2].map(stump);
    for (let i = 0; i < 46; i++) { const side = i % 2 ? 1 : -1, x = 12 - rnd(i, 40) * 44, z = side * ((x > -19 ? 14.5 : 4.6) + rnd(i, 41) * 14), s = 1.5 + rnd(i, 42) * 0.9; if (z > 0 && x > 3) continue; add(ps[i % 3].clone(), x, 0, z, i, W).scale.setScalar(s); add(st[i % 3].clone(), x, 0, z, i, N).scale.setScalar(s); }
    const f = fence(), b = barrel(); for (const [x, z, r] of [[-6.4, -5.2, 0], [-12.6, -5.6, 0.1], [-6.6, 5.7, 0], [-12.4, 6, -0.1]]) add(f.clone(), x, 0, z, r, W); for (const [x, z] of [[5.4, -5.6], [6.2, -5.3], [5.8, -4.8], [-0.6, -6]]) add(b.clone(), x, 0, z, x, W);
    const lan = lantern(); this.lamps = [[-1.2, -4.6, 0.9], [7.6, -4.4, 2.2], [-8.2, 3, -0.7]].map(([x, z, r]) => { add(lan.clone(), x, 0, z, -r, W); const l = new T.PointLight('#ffb25a', 0, 11, 1.5); l.position.set(x + cos(r) * 0.45, 1.8, z + sin(r) * 0.45 + 0.3); S.add(l); return l; });
    S.add(mountain()); add(gate(), GATE, 0, 0); const hole = add(new T.Mesh(new T.PlaneGeometry(3, 3.3), new T.MeshBasicMaterial({ color: '#030207', fog: false })), GATE - 0.25, 1.65, 0); hole.rotation.y = PI / 2;
    this.gateLight = add(new T.PointLight('#ff5a2a', 0, 9, 1.4), GATE + 0.1, 0.7, 0);
    // ---- the old hero ----
    const ped = add(plinth(), 0, 0, 0); ped.scale.setScalar(1.15); const K = (this.statue = this.figure('king_man6')); paint(K.root, burning(1)); for (const k of ['beams', 'shades', 'souls', 'orb']) K.bone[k] && (K.bone[k].visible = false);
    K.build({ id: 'neck', bone: 'torso', p: [0, 8, 0], r: [0, 0, 0], s: [11, 16, 11], at: [-5, 0, -5], v: 'a'.repeat(1936) }, { a: '#8a8290' }).material = K.mesh.chest.material;
    K.pose({ ...K.model.rest, S: [0.42, 0.84, -0.4], hp: 0.1, lean: 0 }); K.root.scale.setScalar(1.12); add(K.root, 0, 26 * PX * 1.15, 0);
    // ---- you, the people, and what comes ----
    this.you = this.figure('knight'); this.fx = new Effects(); this.you.root.add(this.fx.root); S.add(this.you.root); this.reach = this.you.model.reach || {};
    this.folk = [['#8a5a3a', '#6e4630', '#4a2f22', '#c9a76a', 0, 1], ['#4f6d8a', '#3d566e', '#2b3d50', '#d8d0c0', 1, 0], ['#7a3f4a', '#61303a', '#452029', '#e0c070', 2, 0], ['#5f7a4a', '#4b613a', '#364629', '#b99a62', 3, 1], ['#8a7448', '#6e5c38', '#4d4027', '#7a5a3a', 1, 1], ['#6a5a86', '#53466b', '#3b314e', '#d8c8a0', 0, 0], ['#a0683a', '#80522d', '#5a391f', '#e6d6b0', 2, 1]].map((q, i) => this.villager(q, i));
    this.foes = [['hound', 1.2], ['imp', 1.6], ['wraith', 1.9]].map(([id, high]) => { const g = this.figure(id), m = burning(); g.root.traverse(o => { if (o.isMesh) o.material = /^fire/.test(o.userData.id) ? fireMat : m; }); m.userData.u.y1.value = high; S.add(g.root); return { id, g, m, u: m.userData.u }; });
    this.pack = [...Array(9)].map((_, i) => { const id = ['hound', 'imp', 'hound', 'wraith', 'imp'][i % 5], g = this.figure(id); S.add(g.root); return { id, g, i }; });
    this.bits = new Effects(); S.add(this.bits.root);
    this.flames = [...Array(30)].map((_, i) => { const g = flame(i * 5 + 3); paint(g, fireMat); g.traverse(m => m.isMesh && (m.castShadow = m.receiveShadow = false)); const q = spots[i % spots.length]; add(g, q[0] + (rnd(i, 50) - 0.5) * 4.6, i % 3 ? 0 : 1.4 + rnd(i, 51), q[1] + (q[1] > 0 ? -1 : 1) * (1.2 + rnd(i, 52) * 1.6)); return { g, s: 1.1 + rnd(i, 53) * 1.7, p: rnd(i, 54) * 6 }; });
    const n = 300; this.spark = [...Array(n)].map((_, i) => [rnd(i, 11), rnd(i, 12), rnd(i, 13), rnd(i, 14)]); this.motes = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)), new T.PointsMaterial({ map: dot(), size: 0.1, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); this.motes.frustumCulled = false; S.add(this.motes);
    // ---- light ----
    const sun = (this.sun = new T.DirectionalLight('#fff', 1)); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04; this.amb = new T.AmbientLight('#fff', 1); this.hemi = new T.HemisphereLight('#fff2dc', '#4a4238', 0.5); this.rim = new T.PointLight('#ff7a3a', 0, 16, 1.2); S.add(sun, sun.target, this.amb, this.hemi, this.rim);
    this.hits = HITS;
  }
  // One of the townspeople: the old King's body without his crown and cloak, smaller, in plain clothes.
  villager([v, V, u, trim, hair, man], i) {
    const H = [['#5b3d2c', '#3f2a21', '#7f5a40'], ['#b98a4a', '#94693a', '#d2a862'], ['#33262b', '#241a1f', '#473740'], ['#9a9298', '#7b747c', '#b5adb2']][hair], k = window.CUBE_MODELS.king_man6, five = window.CUBE_MODELS.king_man5, pal = { ...k.pal, v, V, u, U: V, x: u, X: u, y: trim, Y: trim, f: trim, F: trim, n: H[0], N: H[1], M: H[2], L: H[0], j: k.pal.h };
    const g = new Figure(k.kind, k.dim, k.joints); g.model = k; for (const p of k.parts) { if (/^(crown|collar|cape|sceptre|orb|beam|shade|souls)/.test(p.id)) continue; const q = p.id === 'jaw' && !man ? five.parts.find(o => o.id === 'jaw') : p; g.build(q, pal); }
    g.root.scale.setScalar(0.5 + rnd(i, 60) * 0.06 - (man ? 0 : 0.03)); this.scene.add(g.root); return g;
  }
  // ---- the fight, on its own clock ----
  battle(ms, show) {
    const y = this.you, M = y.model.moves, rest = y.model.rest, [h0, h1, h2] = HITS;
    let x = FX, turn = -0.35, move = null, mt = 0, base = poseAt(rest, M.idle, ms);
    turn = lerp(turn, -PI, at(ms, h0 - 520, h0 - 230)); turn = lerp(turn, -2 * PI, at(ms, h1 - 480, h1 - 230)); turn = lerp(turn, -2 * PI, at(ms, h2 - 700, h2 - 400));
    if (ms > h0 - 84 && ms < h0 + 346) [move, mt] = ['attack', ms - h0 + 84]; else if (ms > h1 - 215 && ms < h1 + 640) [move, mt] = ['bash', ms - h1 + 215]; else if (ms > h2 - 190 && ms < h2 + 560) { move = 'charge'; const d = ms - h2 + 190; mt = d < 85 ? d : d < 700 ? 85 + (d - 85) * 0.27 : 250 + (d - 700) * 3.6; }
    x += 1.6 * at(ms, h2 - 110, h2 + 60);
    const pose = q => y.pose(move ? poseAt(rest, M[move], q) : base); y.root.position.set(x, 0, 0); y.root.rotation.set(0, turn, 0);
    if (move) this.fx.draw(M[move].fx, mt, y, pose, () => anchors(y, this.reach)); else { this.fx.clear(); pose(0); }
    // Ready, not idle: knees bent, shield up, while something is still to come.
    if (!move) { const g = at(ms, h0 - 700, h0 - 300) * (1 - at(ms, h2 + 700, h2 + 1000)); y.pose(mix(base, { dip: 0.1, lean: 0.14, H: [0.24, 1.05, 0.3], hn: [1, 0.05, 0.6], fS: [0.2, 0, -0.14], fH: [-0.2, 0, 0.14] }, g)); }
    const die = (o, q, px, py, pz, r) => { o.g.root.position.set(px, py, pz); o.g.root.rotation.y = r; o.g.root.visible = show && q < 1; o.g.root.updateMatrixWorld(true); o.u.inv.value.copy(o.g.root.matrixWorld).invert(); o.u.burn.value = q; };
    const [A, B, D] = this.foes, dead = (h, len = 750) => max(0, (ms - h) / len);
    { // the hound: runs in from the left and leaps
      const m = A.g.model, run = min(1, max(0, (ms + 100) / (h0 - 180))), leap = min(1, max(0, (ms - h0 + 300) / 300)), k = dead(h0), px = ms < h0 ? lerp(FX - 9.5, FX - 3.4, run) + 1.8 * leap : FX - 1.6 - 1.7 * (1 - (1 - min(1, k * 1.6)) ** 2);
      A.g.pose(poseAt(m.rest, leap > 0 ? m.moves.attack : m.moves.walk, leap > 0 ? min(190, leap * 190) : ms * 1.3)); die(A, k, px, 0.75 * sin(PI * min(1, leap * 0.62)) * (k ? max(0, 1 - k * 2.4) : 1), 0, 0); A.g.root.rotation.z = k ? 0.9 * min(1, k * 2) : 0.25 * (leap ? 1 - leap * 1.4 : 0);
    }
    { // the imp: from behind, claws up
      const m = B.g.model, run = min(1, max(0, (ms - h0 + 250) / (h1 - h0 + 100))), k = dead(h1), px = ms < h1 ? lerp(FX + 8.5, FX + 1.35, run) : FX + 1.35 + 2.4 * (1 - (1 - min(1, k * 1.3)) ** 2), hit = ms > h1 - 190;
      B.g.pose(poseAt(m.rest, hit ? m.moves.attack : m.moves.walk, hit ? min(200, ms - h1 + 190) : ms * 1.2)); die(B, k, px, k ? 0.7 * sin(PI * min(1, k * 1.5)) : 0.12 * Math.abs(sin(ms / 90)), 0, PI); B.g.root.rotation.z = -0.8 * min(1, k * 2);
    }
    { // the wraith: down out of the dark
      const m = D.g.model, q = at(ms, h1 + 100, h2 + 120), k = dead(h2 + 60, 900);
      D.g.pose(poseAt(m.rest, ms > h2 - 150 && !k ? m.moves.attack : m.moves.walk, ms > h2 - 150 && !k ? min(150, ms - h2 + 150) : ms)); die(D, k, FX + lerp(8.5, 2.95, q) + 0.4 * min(1, k), lerp(4.6, 0.12, q), lerp(-3.2, 0, q), PI); D.g.root.rotation.z = 0;
    }
    if (ms < 0 || !show) for (const o of this.foes) o.g.root.visible = false;
    // Sparks where a blow lands.
    this.bits.root.position.set(0, 0, 0); this.bits.draw([[h0, [FX - 1.0, 0.95, 0.2]], [h1, [FX + 0.9, 1.0, 0.2]], [h2 + 40, [FX + 2.75, 1.05, 0.2]]].flatMap(([h, p]) => [{ k: 'star', t: [h - 10, h + 130], at: p, n: 9 }, { k: 'puff', t: [h, h + 620], at: p, n: 46, r: 1.15, grav: 0.7, cols: 'wyoOR' }]), ms, y, () => {}, () => ({})); y.root.updateMatrixWorld(true);
    return x;
  }
  shot(cut, q, ms) {
    const s = { // from where, at what, to where, at what
      statue: [V(5.0, 1.6, 3.6), V(0.1, 2.4, 0), V(4.9, 3.6, 3.1), V(0.1, 3.95, 0)],
      square: [V(8.6, 1.5, 3.3), V(0, 3.5, 0.1), V(12.2, 2.0, 3.9), V(-6, 4.6, -0.6)],
      burn: [V(12.2, 2.0, 3.9), V(-6, 4.6, -0.6), V(8.7, 1.5, 2.6), V(-1, 2.15, 0.1)],
      dream: [V(FX + 3.4, 1.25, 2.6), V(FX - 0.3, 1.25, 0), V(FX + 2.9, 1.45, 3.3), V(FX - 0.3, 1.25, 0)],
      dreamfight: [V(FX + 0.4, 5.4, 7.2), V(FX + 0.3, 0.8, 0), V(FX - 1.4, 4.4, 7.4), V(FX + 0.8, 0.8, 0)],
      come: [V(-1.6, 0.8, 1.7), V(-10, 1.35, -0.2), V(-2.4, 0.7, 1.5), V(-10, 1.35, -0.2)],
      fight: [V(FX - 0.6, 1.25, 6.9), V(FX - 0.1, 1.15, 0), V(FX + 0.9, 1.1, 5.9), V(FX + 0.9, 1.15, 0)],
      cheer: [V(FX + 6.2, 1.0, 3.2), V(FX + 1.4, 1.5, 0), V(FX + 5.4, 0.9, 2.6), V(FX + 1.4, 1.6, 0)],
      road: [V(-1.3, 1.25, 1.75), V(-8, 1.15, -0.1), V(-3.9, 2.5, 1.95), V(-15, 2.35, -0.2)],
      gate: [V(GATE + 13, 1.7, 3.0), V(GATE, 3.6, 0), V(GATE + 8.6, 1.35, 1.4), V(GATE, 2.3, 0)]
    }[cut], e = cut === 'fight' || cut === 'dreamfight' ? q : at(q, 0, 1) * 0.5 + q * 0.5, a = s[0].clone().lerp(s[2], e), l = s[1].clone().lerp(s[3], e);
    if (cut === 'fight' && !this.calm) { const f = ms - this.t.fight2; let k = 0; HITS.forEach((h, i) => { if (f > h && f < h + 260) k = (0.05 + i * 0.025) * (1 - (f - h) / 260); }); const j = i => (rnd((ms / 33) | 0, i) - 0.5) * 2 * k; a.add(V(j(1), j(2), 0)); l.add(V(j(4), j(5), 0)); }
    const tall = min(1, this.cam.aspect / 1.5); if (tall < 1) a.sub(l).multiplyScalar(1 / tall).add(l);
    a.y = max(a.y, 0.6); // stepping back in a narrow window must not lead into the ground
    this.cam.position.copy(a); this.cam.lookAt(l); this.cam.updateProjectionMatrix(); return l;
  }
  mood(k, focus, ms) {
    const m = MOODS[k], S = this.scene; if (this.now !== k) { this.now = k; this.sky.material.map = this.skies[k]; this.sky.material.needsUpdate = true; S.fog = S.fog || new T.Fog('#000', 1, 2); S.fog.color.set(m.fog[0]); S.fog.near = m.fog[1]; S.fog.far = m.fog[2]; this.sun.color.set(m.sun[0]); this.sun.intensity = m.sun[1]; this.amb.color.set(m.amb[0]); this.amb.intensity = m.amb[1]; this.hemi.intensity = m.hemi[0]; winMat.color.set(m.win); cloudMat.color.set(m.cloud[0]); cloudMat.opacity = m.cloud[1]; this.stars.visible = !!m.stars; this.whole.visible = !m.burnt; this.burnt.visible = !!m.burnt; this.earth.material.map = m.burnt ? this.ash : this.green; this.way.material.color.set(m.burnt ? '#6a5452' : '#ffffff'); }
    const c = this.sun.shadow.camera, r = 13; if (c.right !== r) { Object.assign(c, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 60 }); c.updateProjectionMatrix(); }
    this.sun.target.position.set(focus.x, 0, focus.z); this.sun.position.set(focus.x + m.sun[2][0] * 1.6, m.sun[2][1] * 1.6, focus.z + m.sun[2][2] * 1.6);
    this.lamps.forEach((l, i) => (l.intensity = 15 * m.lamp * (1 + 0.06 * sin(ms / 90 + i * 2)))); this.sky.position.copy(this.cam.position); this.stars.position.copy(this.cam.position); this.clouds.forEach((o, i) => (o.position.x = -30 - rnd(i, 5) * 60 + ms * 0.00025));
  }
  // The people: where each stands and what they do.
  people(cut, ms, since) {
    const day = [[2.2, -3.1, 2.4], [3.1, -2.5, 2.7], [-2.6, 3.0, -0.7], [5.6, -3.6, 3.0], [-3.2, -3.4, 0.6], [-6.4, 1.2, 0.1], [-7.2, 0.6, 0.2]], glad = [[FX - 2.0, -1.7, -0.75], [FX - 0.7, -2.5, -1.1], [FX + 0.9, -2.7, -1.5], [FX - 2.7, 0.6, 0.2], [FX - 1.9, 1.8, 0.7], [FX + 2.6, -2.6, -2.0], [FX - 3.5, -0.8, -0.15]], bye = [[-4.6, -2.5], [-5.7, -2.9], [-6.9, -2.6], [-8.2, -2.7], [-8.6, 2.7], [-9.8, 2.6], [-11, -2.5]];
    this.folk.forEach((g, i) => {
      const on = cut === 'square' || cut === 'statue' || cut === 'cheer' || cut === 'road'; g.root.visible = on; if (!on) return;
      const R = g.model.rest, w = sin(ms / 520 + i * 1.7); let [x, z, r = 0] = cut === 'cheer' ? glad[i] : cut === 'road' ? bye[i] : day[i], y = 0;
      let p = { ...R, lean: 0.03 + 0.01 * w, hp: 0.04 * w, hy: 0.2 * sin(ms / 1400 + i * 2), S: [0.2, 0.74, -0.36], H: [0.2, 0.74 + 0.01 * w, 0.36], noShield: 1 };
      if (cut === 'cheer') { const run = max(0, 1 - since / (650 + i * 110)), u = at(since, 500 + i * 110, 900 + i * 110), b = Math.abs(sin(ms / 170 + i * 1.3)); x -= cos(r) * run * 3; z += sin(r) * run * 3; y = 0.13 * b * u; p = mix(p, { S: [0.1, 1.72 + 0.1 * b, -0.5], H: [0.1, 1.72 + 0.1 * (1 - b), 0.5], hp: -0.16 }, u); if (run > 0) p = { ...p, fS: [0.2 * sin(ms / 60 + i), 0, -0.1], fH: [-0.2 * sin(ms / 60 + i), 0, 0.1], lean: 0.12 }; }
      if (cut === 'road') { r = z > 0 ? 1.2 : -1.2; const b = sin(ms / 150 + i); p = mix(p, { S: [0.1, 1.7, -0.5 + 0.12 * b], hp: -0.05 }, i % 2 ? 1 : 0.0); }
      g.root.position.set(x, y, z); g.root.rotation.y = r; g.pose(p);
    });
  }
  draw(ms) {
    const t = this.t, i = max(0, this.cuts.findLastIndex(c => ms >= c[1])), [cut, a] = this.cuts[i], b = this.cuts[i + 1] ? this.cuts[i + 1][1] : t.end, since = ms - a, q = min(1, since / (b - a));
    const mood = { statue: 'day', square: 'day', burn: 'burn', dream: 'dream', dreamfight: 'dream', come: 'night', fight: 'night', cheer: 'night', road: 'dawn', gate: 'dawn' }[cut];
    const focus = this.shot(cut, q, ms), near = { statue: V(0, 0, 0), square: V(2, 0, 0), burn: V(2, 0, 0), come: V(-3, 0, 0), road: V(-9, 0, 0), gate: V(GATE + 5, 0, 0) }[cut] || V(FX, 0, 0); this.mood(mood, near, ms); this.people(cut, ms, since);
    // You.
    const y = this.you, M = y.model.moves, rest = y.model.rest; let p = poseAt(rest, M.idle, ms), x = FX, z = 0, r = PI, fight = null; y.root.visible = cut !== 'statue' && cut !== 'come'; this.rim.intensity = 0;
    if (cut === 'dreamfight') fight = ms - t.fight1; if (cut === 'fight') fight = ms - t.fight2;
    if (fight !== null) this.battle(fight, true);
    else {
      for (const o of this.foes) o.g.root.visible = false; this.bits.clear(); this.fx.clear();
      if (cut === 'square') p = { ...p, hp: -0.42, tw: 0.05 };
      if (cut === 'burn') { p = mix(p, { hp: 0.42, lean: 0.22, dip: 0.08, S: [0.24, 0.82, -0.3], sd: [0.75, -0.6, -0.1], H: [0.1, 0.82, 0.36] }, at(since, 500, 1700)); this.rim.position.set(FX - 3, 2.4, -2.4); this.rim.intensity = 26 * (1 + 0.12 * sin(ms / 70)); }
      if (cut === 'dream') { r = -0.35; p = mix(p, { hp: -0.3 * (1 - at(since, 700, 1900)), hy: 0.5 * sin(since / 700) * at(since, 900, 1500) }, 1); }
      if (cut === 'cheer') { const u = at(since, 700, 1250); x = FX + 1.6; r = lerp(0, -0.25, u); p = mix(p, { S: [0.08, 1.72, -0.34], sd: [0.06, 1, -0.04], tw: -0.1, hp: -0.18, lean: -0.05 }, u); }
      if (cut === 'road') { x = -4.2 - since * 0.0012; p = poseAt(rest, M.walk, ms * 0.36); z = 0.5 * sin(x * 0.28) * at(-x, 6, 12); }
      if (cut === 'gate') { const go = max(0, ms - (t.dark - 900)); x = GATE + 5.6 - min(since, 1100) * 0.0012 - go * 0.0014; const w = since < 1100 || go > 0; p = w ? poseAt(rest, M.walk, ms * 0.36) : { ...p, hp: -0.12 }; }
      y.root.position.set(x, 0, z); y.root.rotation.set(0, r, 0); y.pose(p);
    }
    // What is on its way: out of the dark, down the road; in the first dream among the ruins.
    this.pack.forEach(({ g, id, i }) => {
      const on = cut === 'come' || cut === 'burn'; g.root.visible = on; if (!on) return; const m = g.model, W = m.moves.walk; let px, pz, r;
      if (cut === 'come') { const v = 0.0034 + rnd(i, 70) * 0.0009; px = -18 - i * 0.95 + since * v; pz = -0.6 + (rnd(i, 71) - 0.5) * 3.6; r = 0; } else { const side = i % 2 ? 1 : -1; px = -3 - i * 2.3; pz = side * (1.6 + rnd(i, 72) * 2.2) - side * since * 0.0004; r = side > 0 ? PI * 0.4 : -PI * 0.4; if (i > 5) g.root.visible = false; }
      g.root.position.set(px, id === 'wraith' ? 0.35 + 0.1 * sin(ms / 300) : 0, pz); g.root.rotation.set(0, r, 0); g.pose(poseAt(m.rest, W, ms * 1.15 + i * 130));
    });
    this.prints.visible = cut === 'road' || cut === 'gate'; this.gateLight.intensity = cut === 'gate' ? 7 * at(since, 900, 2400) * (1 + 0.15 * sin(ms / 110)) : 0;
    // Fire and what floats in the air.
    const hot = cut === 'burn'; for (const { g, s, p } of this.flames) { g.visible = hot; if (!hot) continue; const w = 1 + 0.12 * sin(ms / 70 + p) + 0.08 * sin(ms / 31 + p * 3); g.scale.set(s * (2 - w), s * w * 1.25, s * (2 - w)); g.rotation.y = floor(ms / 110 + p) * 1.57; }
    const P = this.motes.geometry.attributes.position, mm = this.motes.material; mm.color.set(hot ? '#ff9a3a' : mood === 'dream' ? '#e8f0ff' : mood === 'day' ? '#fff0c0' : '#ffcf8a'); mm.opacity = hot ? 0.95 : mood === 'dream' ? 0.7 : 0.35; mm.size = hot ? 0.13 : 0.08; const cx = this.cam.position.x * 0.5 + focus.x * 0.5;
    this.spark.forEach(([a, b, c, d], i) => { const k = (b + ms * (hot ? 0.00016 : 0.00003) * (0.5 + d)) % 1; P.setXYZ(i, max(-14, cx) + (a - 0.5) * 22 + 0.6 * sin(k * 9 + d * 6), k * 6.5, (c - 0.5) * 13 + 0.5 * cos(k * 7 + a * 6)); }); P.needsUpdate = true;
    // Over the picture: [colour, how much]. A dream begins and ends in white.
    const v = (w, d1, d2) => (ms < w ? at(ms, w - d1, w) : 1 - at(ms, w, w + d2)), dark = (w, d1, d2) => ['#000', v(w, d1, d2)], light = (w, d1, d2) => ['#e8f0ff', v(w, d1, d2)];
    this.veil = [['#000', 1 - at(ms, 0, 1000)], ['#fff', ms >= t.burn && ms < t.burn + 260 ? 1 - (ms - t.burn) / 260 : 0], dark(t.dream, 700, 10), light(t.dream, 10, 900), light(t.come, 380, 10), dark(t.come, 10, 700), dark(t.road, 450, 600), ['#000', at(ms, t.dark, t.dark + 1300)]].sort((a, b) => b[1] - a[1])[0];
    if (this.calm && this.veil[0] === '#fff') this.veil = ['#fff', 0];
    tint.mix.value = 0; const u = this.quad.material.uniforms; u.dream.value = mood === 'dream' ? 1 : 0; u.time.value = this.calm ? 0 : ms / 1000; this.show();
  }
}
