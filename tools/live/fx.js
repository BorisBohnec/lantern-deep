// Spells, weapon trails, sparks and dust, built from blocks on the same grid as the models. An effect is one line of data
// in a move's fx list: { k: kind, t: [from, to] in ms, at: where, ... }. The picture depends only on the time in the move,
// so the slider can run back and forth. `at` is a place [forward, up, left], or a name from anchors() in rig.js, or [name, [x, y, z]].
import * as T from 'three';
import { PX } from './rig.js';
const C = { k: '#14101b', w: '#ffffff', W: '#c9cfe0', g: '#87899f', G: '#66537a', y: '#fcce56', Y: '#fdd433', a: '#e39b2d', o: '#ff7a2a', O: '#c8431a', r: '#b93c4e', R: '#862435', q: '#fb384b', Q: '#b10233', l: '#d3f7a6', L: '#4fd64a', m: '#0b7a1f', p: '#b765ad', v: '#dcb0ff', x: '#7f6bf0', V: '#a03bea', c: '#8fd8f0', u: '#0a97e3', U: '#0161b8', A: '#f5fcff', b: '#655446', B: '#936151', S: '#c79a59', d: '#552d34', s: '#e7e0dd', f: '#ff8db1', F: '#d8386f' };
const MAX = 5000, TAU = Math.PI * 2, clamp = v => Math.max(0, Math.min(1, v)), V = (x, y, z) => new T.Vector3(x, y, z);
const rnd = (i, s = 0) => { let h = Math.imul(i * 127 + s * 911 + 17, 374761393); h ^= h >>> 13; return ((Math.imul(h, 1274126177) >>> 0) % 10000) / 10000; };
const colour = {}; for (const c in C) colour[c] = new T.Color(C[c]);
const SKULL = ['..ccccccc..', '.ccccccccc.', 'ccccccccccc', 'ceeecccceee', 'ceeecccceee', 'ccccceccccc', '.cccceecccc', '..ccccccccc', '..c.c.c.c..'], JAW = ['..c.c.c.c..', '..cccccccc.', '...cccccc..'];
const HEART = ['.x.x.', 'xxxxx', 'xxxxx', '.xxx.', '..x..'];

export class Effects {
  constructor() {
    this.root = new T.Group(); const g = new T.BoxGeometry(PX, PX, PX), make = (m, layer) => { const o = new T.InstancedMesh(g, m, MAX); o.count = 0; o.frustumCulled = false; o.setColorAt(0, colour.w); o.layers.set(layer); this.root.add(o); return o; };
    this.litMat = new T.MeshLambertMaterial(); this.solid = make(this.litMat, 0); this.solid.castShadow = true; this.glow = make(new T.MeshBasicMaterial(), 3);
    // After-images: every other little square of the screen is left out.
    this.ghosts = []; this.ghostMats = {}; this.look = { tint: null, rim: null }; this.busy = false;
  }
  ghostMat(c) { return (this.ghostMats[c] ||= Object.assign(new T.MeshBasicMaterial({ color: C[c] }), { onBeforeCompile: s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position.z = gl_Position.w * 0.9999;'); s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n{ vec2 g = floor(gl_FragCoord.xy / 4.0); if (mod(g.x + g.y, 2.0) > 0.5) discard; }'); } })); }
  clear() { this.begin(); this.end(); this.look = { tint: null, rim: null }; }
  begin() { this.cells = [new Map(), new Map()]; for (const g of this.ghosts) g.visible = false; this.used = 0; this.look = { tint: null, rim: null }; }
  put(p, c, solid = 0, size = 1) { // one block, moved to the nearest place on the grid
    const x = Math.round(p.x / PX), y = Math.round(p.y / PX), z = Math.round(p.z / PX), m = this.cells[solid ? 1 : 0]; if (y < 0 || m.size >= MAX) return; m.set(x + ',' + y + ',' + z, [x, y, z, c, size]);
  }
  end() {
    const M = new T.Matrix4(); [this.glow, this.solid].forEach((o, i) => { let n = 0; for (const [x, y, z, c, s] of this.cells[i].values()) { M.makeScale(s, s, s).setPosition(x * PX, y * PX, z * PX); o.setMatrixAt(n, M); o.setColorAt(n++, colour[c] || colour.w); } o.count = n; o.instanceMatrix.needsUpdate = true; o.instanceColor.needsUpdate = true; });
    this.busy = this.glow.count > 0 || this.used > 0;
  }
  // list: the move's effects. pose(ms) puts the figure in its pose at that time, where() says where its hands and tips are then.
  draw(list, ms, fig, pose, where) {
    this.begin(); if (!list || !list.length) { this.end(); return; }
    const seen = new Map(), at = t => { const k = Math.round(t * 2); if (!seen.has(k)) { pose(t); seen.set(k, where()); } return seen.get(k); };
    const place = (a, t = ms) => { if (typeof a[0] === 'number') return V(...a); const [n, o] = typeof a === 'string' ? [a] : a, p = at(t)[n].clone(); return o ? p.add(V(...o)) : p; };
    for (const [i, f] of list.entries()) { const [a, b] = f.t; if (ms < a || ms >= b) continue; KINDS[f.k]?.(this, f, { ms, q: (ms - a) / (b - a), age: ms - a, left: b - ms, at, place, seed: f.seed ?? i, fig, pose }); }
    pose(ms); this.end();
  }
  ball(p, r, cols, solid, jag = 0, seed = 0) { const n = Math.ceil(r + 1); for (let x = -n; x <= n; x++) for (let y = -n; y <= n; y++) for (let z = -n; z <= n; z++) { const d = Math.hypot(x, y, z) + jag * (rnd(x * 7 + y * 31 + z * 57, seed) - 0.5); if (d > r + 0.2 || d < r - 2.4) continue; const face = rnd(x * 5 + y * 3 + z * 11, seed + 3); this.put(V(p.x + x * PX, p.y + y * PX, p.z + z * PX), cols[Math.min(cols.length - 1, Math.floor(clamp((Math.hypot(x - r * 0.25, y - r * 0.2, z - r * 0.45) / (r * 1.45)) + (face - 0.5) * 0.12) * cols.length))], solid); } }
  star(p, n, a, b) { for (let i = -n; i <= n; i++) { const c = Math.abs(i) <= n / 2 ? a : b, d = i * PX; this.put(V(p.x + d, p.y, p.z), c); this.put(V(p.x, p.y + d, p.z), c); this.put(V(p.x, p.y, p.z + d), c); } if (n > 2) for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) this.put(V(p.x + x * PX, p.y + y * PX, p.z + z * PX), b); }
  circle(p, r, axis, c, gap, solid, turn = 0) { const n = Math.max(8, Math.round((TAU * r) / PX)); for (let i = 0; i < n; i++) { if (gap && Math.floor(((i / n + turn) % 1) * gap * 2) % 2) continue; const a = (i / n) * TAU, u = Math.cos(a) * r, v = Math.sin(a) * r; this.put(axis === 'x' ? V(p.x, p.y + v, p.z + u) : V(p.x + u, p.y, p.z + v), typeof c === 'string' ? c[i % c.length] : c, solid); } }
  drawing(rows, p, colours, deep = 1, sx = 1) { const w = rows[0].length, h = rows.length; rows.forEach((r, j) => { for (let i = 0; i < w; i++) { const c = colours[r[i]]; if (c) for (let d = 0; d < deep; d++) this.put(V(p.x - d * PX, p.y + (h / 2 - j) * PX, p.z + (i - (w - 1) / 2) * PX * sx), c); } }); }
}
// How far things have got along a list of [ms, place, size].
const along = (path, ms, E) => { let i = path.findIndex(k => k[0] >= ms); if (i < 0) i = path.length - 1; if (!i) return [E.place(path[0][1]), path[0][2]]; const [a, b] = [path[i - 1], path[i]], q = clamp((ms - a[0]) / (b[0] - a[0])); return [E.place(a[1]).lerp(E.place(b[1]), q), a[2] + (b[2] - a[2]) * q]; };

const KINDS = {
  // The path a weapon has cut through the air, thin at its tail. of: R, L or out (a shield); long: ms of path; end: when the blow stops.
  arc(X, f, { ms, at, left }) {
    const head = Math.min(ms, f.end ?? f.t[1]), tail = Math.max(f.t[0], ms - f.long), from = Math.max(tail, f.t[0]); if (head <= from) return; const n = 36, cols = f.cols || 'wWg', [o, u] = f.of === 'out' ? ['out', 'in'] : ['tip' + f.of, (f.deep ? '' : 'mid') + f.of]; let last = null;
    for (let i = 0; i <= n; i++) { const q = i / n, w = at(from + (head - from) * q), a = w[o], b = w[u], wide = (f.wide || 0.75) * (0.15 + 0.85 * q) * Math.min(1, left / 60), steps = Math.max(1, Math.ceil((a.distanceTo(b) * wide) / (PX * 0.8)));
      const jump = last ? Math.min(6, Math.ceil(a.distanceTo(last[0]) / (PX * 0.9))) : 1;
      for (let j = 0; j < jump; j++) { const s = (j + 1) / jump, A = last ? last[0].clone().lerp(a, s) : a, B = last ? last[1].clone().lerp(b, s) : b; for (let k = 0; k <= steps; k++) { const e = k / steps; X.put(A.clone().lerp(B, e * wide), q > 0.55 && e < 0.65 ? cols[0] : q > 0.25 ? cols[1] : cols[2]); } }
      last = [a, b]; }
  },
  star(X, f, { q, place }) { X.star(place(f.at), Math.round(f.n * Math.sin(Math.PI * (0.25 + 0.7 * q)) ** 0.8), (f.cols || 'wy')[0], (f.cols || 'wy')[1]); },
  // Bits thrown out: n of them, reach r, rise up, fall by grav (over the whole time), from a spot `wide` across. back: they come in instead. size: blocks.
  puff(X, f, E) {
    const p = E.place(f.at, f.stick ? E.ms : f.t[0]), cols = f.cols; for (let i = 0; i < f.n; i++) { const r = k => rnd(i * 5 + k, E.seed), late = (f.spread || 0) * r(4); let q = clamp((E.q - late) / (1 - (f.spread || 0) + 1e-6)); if (E.q < late || q >= 1) continue; if (f.back) q = 1 - q; const a = r(0) * TAU, h = (f.flat ? 0 : (r(1) - 0.5) * 2), m = Math.sqrt(1 - h * h * 0.8), e = 1 - (1 - q) ** 2, d = f.r * (0.45 + 0.55 * r(2)) * e, w = f.wide || 0;
      const v = V(p.x + Math.cos(a) * m * d + (r(5) - 0.5) * w + (f.go ? f.go[0] * e : 0), p.y + h * d + (f.up || 0) * e * (0.5 + r(6) * 0.5) - (f.grav || 0) * q * q + (f.go ? f.go[1] * e : 0) + (r(8) - 0.5) * (f.tall ?? w), p.z + Math.sin(a) * m * d + (r(7) - 0.5) * w); if (f.floor && v.y < 0) v.y = 0;
      const c = cols[Math.min(cols.length - 1, Math.floor((f.back ? 1 - q : q) * cols.length * 0.7 + r(3) * cols.length * 0.35))], s = f.size || 1; for (let x = 0; x < s; x++) for (let y = 0; y < (f.long || s); y++) for (let z = 0; z < s; z++) if (q < 0.75 || (x + y + z) % 2 === 0) X.put(V(v.x + x * PX, v.y + y * PX, v.z + z * PX), c, f.solid); }
  },
  // A ring, lying on the floor (axis y) or facing forward (axis x), that grows or shrinks from r[0] to r[1].
  ring(X, f, { q, place, ms, t }) { const p = place(f.at), e = 1 - (1 - q) ** 2, r = f.r[0] + (f.r[1] - f.r[0]) * e; for (let w = 0; w < (f.w || 1); w++) X.circle(p, r - w * PX, f.axis || 'y', f.cols[Math.min(f.cols.length - 1, f.fade ? Math.floor(q * f.cols.length) : w)], q > 0.6 && !f.solid ? f.gap || 9 : f.gap, f.solid, (ms * (f.spin || 0)) / 1000); },
  aim(X, f, { q, place, ms }) { const p = place(f.at), e = clamp(q * 2.2), r = f.r[0] + (f.r[1] - f.r[0]) * (1 - (1 - e) ** 3), c = f.cols; if (q > 0.75 && Math.floor(ms / 25) % 2) return; X.circle(p, r, 'x', c[0], 0); X.circle(p, r - PX, 'x', c[0], 0); for (const a of [0, 1, 2, 3]) for (let i = 0; i < 4; i++) { const d = r + (i - 1) * PX, s = [[0, d], [0, -d], [d, 0], [-d, 0]][a]; X.put(V(p.x, p.y + s[0], p.z + s[1]), c[1] || c[0]); } if (f.skull) X.drawing(['.ccc.', 'ccccc', 'c.c.c', 'ccccc', '.c.c.'], p, { c: c[1] }); else X.put(p, 'w'); },
  // A ball that follows a path. fire: tongues lick up from it. tail: colours of what it leaves behind.
  orb(X, f, E) {
    const [p, r] = along(f.path, E.ms, E); if (r < 0.3) return; if (f.tail) for (let j = 9; j > 0; j--) { const t = E.ms - j * (f.lag || 9); if (t < Math.max(f.t[0], f.from ?? 0)) continue; const [o, s] = along(f.path, t, E); X.ball(o, s * (1 - j / 10), f.tail[Math.min(f.tail.length - 1, Math.floor((j / 10) * f.tail.length))]); }
    const beat = Math.floor(E.ms / 45); if (f.fire) for (let i = 0; i < r * 9; i++) { const a = rnd(i, beat) * TAU, d = Math.sqrt(rnd(i, beat + 50)) * r, h = Math.sqrt(Math.max(0, r * r - d * d)), n = Math.round((1 - d / r) * r * 0.9 * rnd(i, beat + 9) + 1); for (let j = 0; j < n; j++) X.put(V(p.x + Math.cos(a) * d * PX, p.y + (h + j) * PX, p.z + Math.sin(a) * d * PX), (f.lick || 'oO')[j > n * 0.6 ? 1 : 0]); }
    X.ball(p, r, f.cols, f.solid, f.fire ? 0.9 : 0, beat); if (f.cork) { X.put(V(p.x, p.y + (r + 1) * PX, p.z), 's', 1); X.put(V(p.x, p.y + (r + 2) * PX, p.z), 'B', 1); }
  },
  ghosts(X, f, E) { // where the figure was a moment ago
    const list = Object.values(E.fig.mesh); for (const [j, ago] of [70, 35].entries()) { const t = E.ms - ago; if (t < 0) continue; E.pose(t); E.fig.root.updateMatrixWorld(true); const inv = E.fig.root.matrixWorld.clone().invert(); for (const m of list) { let v = m.visible; for (let p = m.parent; p && v; p = p.parent) v = p.visible; if (!v) continue; let g = X.ghosts[X.used]; if (!g) { g = X.ghosts[X.used] = new T.Mesh(m.geometry, X.ghostMat('g')); g.matrixAutoUpdate = false; g.layers.set(3); g.frustumCulled = false; X.root.add(g); } X.used++; g.geometry = m.geometry; g.material = X.ghostMat(f.cols[j] || f.cols[0]); g.matrix.multiplyMatrices(inv, m.matrixWorld); g.visible = true; } }
  },
  tint(X, f, { age, left }) { X.look.tint = { mix: (f.mix ?? 1) * Math.min(1, f.in ? age / f.in : 1, f.out ? left / f.out : 1), lo: C[f.cols[0]], hi: f.hi || C[f.cols[1]] }; },
  rim(X, f, { age, left, ms }) { X.look.rim = { col: C[f.cols[Math.floor(ms / 60) % f.cols.length]], a: Math.min(1, age / 40, left / 90) }; },
  // Ice or rock growing out of the floor in a ring round `at`, up to h blocks high at the time `peak`.
  spikes(X, f, E) { const p = E.place(f.at), q = E.ms < f.peak ? (E.ms - f.t[0]) / (f.peak - f.t[0]) : 1 - ((E.ms - f.peak) / (f.t[1] - f.peak)) ** 1.6; for (let i = 0; i < f.n; i++) { const a = ((i + rnd(i, 2) * 0.5) / f.n) * TAU, r = f.r * (0.85 + 0.35 * rnd(i, 4)), h = Math.round(f.h * (0.5 + 0.5 * rnd(i, 6)) * q), w = 2.3 * (0.6 + 0.4 * rnd(i, 8)); for (let y = 0; y < h; y++) { const s = w * (1 - y / h) + 0.35, lean = (y / f.h) * 7; for (let x = -3; x <= 3; x++) for (let z = -3; z <= 3; z++) if (Math.abs(x) + Math.abs(z) <= s) X.put(V(p.x + Math.cos(a) * (r + lean * PX) + x * PX, y * PX, p.z + Math.sin(a) * (r + lean * PX) + z * PX), f.cols[z > 0 || y > h - 3 ? 0 : x + z >= 0 ? 1 : 2], 1); } } },
  // Shouts: broken rings that leave the mouth one after another, wider as they go.
  wave(X, f, { age, place }) { const p = place(f.at); for (let k = 0; k < f.n; k++) { const q = (age - k * f.gap) / f.life; if (q <= 0 || q >= 1) continue; const e = 1 - (1 - q) ** 1.6, d = 0.1 + f.r * e, r = 0.08 + f.r * 0.46 * e, n = Math.ceil((TAU * r) / PX) * 2; for (let i = 0; i < n; i++) { const a = i / n; if (((a * 6 + k * 0.5) % 1) > 0.72 - q * 0.25) continue; for (let w = 0; w < (q < 0.6 ? 3 : 2); w++) X.put(V(p.x + d - w * PX * 0.6, p.y + Math.sin(a * TAU) * (r - w * PX), p.z + Math.cos(a * TAU) * (r - w * PX)), w || q > 0.6 ? 'W' : 'w'); } } },
  // Streaks of speed along the way it goes: rows [up, left], each `long` blocks, behind `at`.
  lines(X, f, { q, place }) { const p = place(f.at); f.rows.forEach(([y, z, n, c], i) => { const len = Math.round(n * (1 - q * 0.8)), off = Math.round(q * 6 * (f.back ?? 1)); for (let j = 0; j < len; j++) X.put(V(p.x - (j + off) * PX, p.y + y, p.z + z), c || f.cols[Math.min(f.cols.length - 1, Math.floor((j / n) * f.cols.length))]); }); },
  heart(X, f, { q, place, ms }) { const p = place(f.at), s = Math.sin(ms / 60) * 0.03; p.y += f.up * (1 - (1 - q) ** 2); p.z += s; if (q > 0.8 && Math.floor(ms / 25) % 2) return; const big = f.big ? ['.xx.xx.', 'xwwxxxx', 'xwxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'] : HEART; X.cells && big.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') for (const d of [0, 1]) X.put(V(p.x - d * PX, p.y - j * PX, p.z + (i - (r.length - 1) / 2) * PX), r[i] === 'w' && !d ? 'w' : d ? 'Q' : 'q', 1); }); },
  // The big ghost of a skull that bites.
  skull(X, f, { ms, q, place }) { const p = place(f.at), shut = ms > f.bite, c = f.cols, fade = q > 0.7, cols = { c: c[0], e: c[1] }, side = 6; if (fade && Math.floor(ms / 22) % 2) return; const gap = shut ? 0 : 5 * PX; const block = (rows, y0) => rows.forEach((r, j) => { for (let i = 0; i < 11; i++) if (r[i] !== '.') { const o = Math.min(i, 10 - i), deep = j === 0 || o === 0 ? side - 1 : side; for (let d = 0; d <= deep; d++) { const edge = d === 0 || o < 2 || j < 2 || d === deep || rows === JAW; if (edge) X.put(V(p.x - (d + (o === 0 ? 1 : 0)) * PX, y0 - j * PX, p.z + (i - 5) * PX), d === 0 ? cols[r[i]] : d > 3 ? c[2] : c[0]); } } }); block(SKULL, p.y + 7 * PX); block(JAW, p.y - 2 * PX - gap); },
  // A hand of bones that claws its way out of the floor.
  claw(X, f, { ms, place }) { const p = place(f.at), q = ms < f.peak ? clamp((ms - f.t[0]) / (f.peak - f.t[0])) : 1, up = Math.round((1 - (1 - q) ** 2) * 15) - 13, grip = ms > f.peak ? clamp((ms - f.peak) / 90) : 0, b = (x, y, z, c = 's') => X.put(V(p.x + x * PX, (y + up) * PX, p.z + z * PX), c, 1); for (let y = 0; y < 7; y++) { b(0, y, -1, y % 3 ? 's' : 'W'); b(0, y, 1); } for (let z = -2; z <= 2; z++) for (let y = 7; y < 10; y++) if (!(y === 8 && z % 2)) b(0, y, z, y === 9 ? 'W' : 's'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) b(Math.round(grip * j * j * 0.35), 10 + j - Math.round(grip * (j > 2 ? 1 : 0)), i * 1.5 - 2.25, j === 3 ? 'W' : 's'); for (let j = 0; j < 3; j++) b(j + 1, 8 + j, -3); },
  chain(X, f, { ms, q, place }) { const p = place(f.at), out = Math.sin(Math.PI * clamp(q * 1.05)) * f.r, n = Math.round(out / PX); for (let i = 1; i <= n; i++) { X.put(V(p.x + i * PX, p.y, p.z), i % 3 ? 'W' : 'g', 1); if (i % 3 === 0) { X.put(V(p.x + i * PX, p.y + PX, p.z), 'g', 1); X.put(V(p.x + i * PX, p.y - PX, p.z), 'g', 1); } } const h = [[1, 0], [2, 1], [3, 2], [4, 2], [5, 1], [5, 0], [5, -1], [4, -2]]; for (const [x, y] of h) for (const z of [0, 1]) X.put(V(p.x + (n + x) * PX, p.y + y * PX, p.z + z * PX), 's', 1); },
  guard(X, f, { q, place }) { const p = place(f.at), r = 0.62 + 0.12 * q; for (let a = -0.9; a <= 0.9; a += 0.06) for (let b = -0.75; b <= 0.95; b += 0.06) { const e = Math.max(Math.abs(a) / 0.9, Math.abs(b - 0.1) / 0.85); if (e < 0.93 && Math.abs(a + b * 0.6 + 1.1 - q * 2.4) > 0.05) continue; X.put(V(p.x + Math.cos(a) * Math.cos(b) * r, p.y + Math.sin(b) * r * 1.35, p.z + Math.sin(a) * r), e > 0.93 ? 'c' : 'A'); } }
};
export { KINDS, C };
