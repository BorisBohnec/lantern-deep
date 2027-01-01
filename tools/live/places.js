// The seven places the heroes come from, in blocks: whole, and after the fire. Used by origin.js (that night) and
// ending.js (what Satan gives back). Everything that never moves is melted into a few big meshes, so a place costs little.
import * as T from 'three';
import { PX } from './rig.js';
import { V, rnd, part, still, dot } from './throne.js';
import { ruin } from './finale.js';
import { house, lantern, pine, stump, fence, barrel, canvas, WOOD, winMat } from './intro.js';
const { PI, sin, cos, max, min, abs, floor, hypot } = Math;
const ROCK = { '1': '#4a4356', '2': '#5d5668', '3': '#6c6577', '4': '#7d7688', d: '#37313f', ...WOOD, g: '#c98a2e', G: '#f0bd45', k: '#1c1720', K: '#3a3742', w: '#d9d2c4', r: '#7a2338', R: '#9a3147', '*': '#ffffff' };
// Masonry: rows of stones, every second row shifted.
const brick = (u, y, s = 0) => { const row = y >> 2, c = (u + (row % 2) * 4) >> 3, q = rnd(c, row, s); return y % 4 === 0 || (u + (row % 2) * 4) % 8 === 0 ? 'd' : q < 0.2 ? '1' : q > 0.82 ? '4' : q > 0.5 ? '3' : '2'; };
const wallPart = (len, high, s = 0) => still([part('w', 10, high, len, (x, y, z) => { const top = y > high - 5; if (top && (z % 10 > 5 || (x > 1 && x < 8))) return 0; return brick(x < 2 || x > 7 ? z : x, y, s); })], ROCK);
const tower = (w, high, s = 0) => still([part('t', w, high, w, (x, y, z) => { const e = min(x, z, w - 1 - x, w - 1 - z), top = y > high - 5, out = y > high - 9 ? 0 : 1; if (e < out || (y > high - 7 && e > out + 2)) return 0; if (top && ((x + z) >> 2) % 2) return 0; if (y > 20 && y < 29 && (abs(x - w / 2 + 0.5) < 1.5 || abs(z - w / 2 + 0.5) < 1.5)) return e < out + 1 ? 0 : 'k'; return y === high - 9 ? '4' : brick(x < 3 || x > w - 4 ? z : x, y, s); })], ROCK);
const arch = (w, y0, h) => still([part('a', 10, h + 8, w, (x, y, z) => { const o = abs(z - (w - 1) / 2), cut = y < 8 && o < w / 2 - (y > 3 ? (y - 3) * 1.5 : 0); if (cut) return 0; const top = y > h + 3; if (top && (z % 8 > 4 || (x > 1 && x < 8))) return 0; return brick(z, y, 3); }, [0, y0 - 8, 0])], ROCK);
// One half of a gate. It turns about its edge, which lies at z = 0.
export const leaf = (w, high) => still([part('l', 3, high, w, (x, y, z) => (x === 1 ? (z % 5 === 0 ? 'd' : rnd(z, y >> 3) < 0.3 ? 'B' : 'b') : x === 2 && (y % 12 === 5 || y % 12 === 6) ? 'K' : x === 2 && y % 12 === 4 && z % 5 === 2 ? 'G' : x === 0 && (abs(y - 9) < 1 || abs(y - high + 8) < 1) ? 'i' : 0), [0, 0, (w - 1) / 2 + 0.5])], ROCK);
const grille = (w, high) => still([part('g', 3, high, w, (x, y, z) => (z % 5 === 2 ? (x < 2 && !(y < 2 && x) ? 'K' : 0) : y % 7 === 3 && x === 0 ? 'K' : 0))], ROCK);
const table = () => still([part('t', 16, 15, 34, (x, y, z) => (y > 12 ? (x % 4 === 0 ? 'b' : 'B') : (x < 3 || x > 12) && (z < 3 || z > 30) ? 'd' : 0)), part('box', 9, 8, 12, (x, y, z) => { const e = x === 0 || x === 8 || z === 0 || z === 11; return y === 0 || e ? (z === 5 && x === 8 ? 'G' : y === 7 || z % 11 === 0 ? 'K' : 'b') : y < 6 ? (rnd(x, y, z) < 0.3 ? 'g' : 'G') : 0; }, [0, 15, -6]), part('coins', 7, 4, 9, (x, y, z) => (y < 4 * rnd(x >> 1, z >> 1, 9) ? 'G' : 0), [1, 15, 9])], ROCK);
const cart = () => still([part('bed', 30, 12, 20, (x, y, z) => (y < 2 || ((z < 1 || z > 18) && y < 8) ? (x % 6 === 0 ? 'd' : 'B') : 0), [0, 9, 0]), ...[[-9, -11], [9, -11], [-9, 11], [9, 11]].map(([x, z], i) => part('w' + i, 15, 15, 2, (a, b) => { const r = hypot(a - 7, b - 7); return r < 7.5 && (r > 5.6 || r < 1.6 || abs(a - b) < 1 || abs(a + b - 14) < 1) ? 'd' : 0; }, [x, 0, z])), part('hay', 28, 9, 17, (x, y, z) => (y < 8 * rnd(x >> 2, z >> 2, 4) + 1 ? (rnd(x, y, z) < 0.3 ? 'y' : 'Y') : 0), [0, 11, 0])], { ...ROCK, y: '#c9a24a', Y: '#dcb95e' });
// ---- the school: a round tower, two wings, a court with the one fire nobody may touch ----
const roundTower = (R, H, i) => still([
  part('t', R * 2 + 1, H, R * 2 + 1, (x, y, z) => { const a = x - R, b = z - R, r = hypot(a, b), ang = (Math.atan2(b, a) / 6.283 + 1) % 1, n = floor(ang * 8), u = ang * 8 - n - 0.5; if (r > R + (y > H - 5 ? 0.4 : -1) || r < R - 3) return 0; const win = y % 24 > 9 && y % 24 < 20 - abs(u) * 30 && abs(u) < 0.16; return win ? (abs(u) < 0.02 || y % 24 === 14 ? 'K' : 0) : y > H - 5 ? '4' : brick(floor(ang * R * 6.2), y, i); }),
  part('in', R * 2 - 5, H, R * 2 - 5, (x, y, z) => { const r = hypot(x - R + 3, z - R + 3); return r < R - 3 && r > R - 4.4 ? '*' : 0; }),
  part('roof', R * 2 + 7, R * 2, R * 2 + 7, (x, y, z) => { const r = hypot(x - R - 3, z - R - 3), q = (R + 3) * (1 - y / (R * 2)) ** 0.85; return r > q ? 0 : y < 2 ? 'g' : (y + floor(Math.atan2(z - R - 3, x - R - 3) * 4)) % 5 === 0 ? 'p' : rnd(x >> 1, y >> 1, z >> 1) < 0.3 ? 'p' : 'P'; }, [0, H, 0]),
  part('tip', 3, 9, 3, (x, y, z) => (x === 1 && z === 1 ? 'G' : y > 3 && y < 7 ? 'G' : 0), [0, H + R * 2 - 1, 0])
], { ...ROCK, p: '#33406e', P: '#43538a' });
export const shrine = () => still([part('foot', 24, 16, 24, (x, y, z) => { const e = min(x, z, 23 - x, 23 - z), g = y < 3 ? 0 : y > 12 ? 2 : 5; return e < g || (e > g + 2 && y < 15) ? 0 : y === 13 && e === g ? 'g' : brick(x + z, y + 1, 2); }), part('cage', 16, 26, 16, (x, y, z) => { const e = (x === 0 || x === 15) + (z === 0 || z === 15), r = hypot(x - 7.5, z - 7.5); return y < 2 || y === 18 ? (e ? 'K' : 0) : y < 18 ? (e === 2 || (e === 1 && (x + z) % 5 === 0) ? 'K' : 0) : r < 9 - (y - 18) * 1.1 && r > 7 - (y - 18) * 1.1 ? 'K' : 0; }, [0, 16, 0])], ROCK);
// ---- the rest ----
const wheat = i => still([part('w', 9, 12, 9, (x, y, z) => { const q = rnd(x, z, i); return q < 0.17 && y < 7 + q * 30 ? (y > 4 + q * 30 ? 'Y' : 'y') : 0; })], { y: '#a8853c', Y: '#e0bb58' });
const grave = i => still([part('m', 16, 4, 30, (x, y, z) => (hypot((x - 7.5) / 8, (z - 14.5) / 15) < 1 - y * 0.2 ? (rnd(x, y, z, i) < 0.3 ? 'e' : 'E') : 0)), i % 2 ? part('c', 3, 22, 15, (x, y, z) => (x === 1 && (abs(z - 7) < 1.5 || (y > 12 && y < 16)) ? (rnd(y, z) < 0.3 ? 'd' : 'b') : 0), [0, 0, -15]) : part('s', 4, 18, 14, (x, y, z) => (y > 17 - max(0, abs(z - 6.5) - 2) ** 1.5 * 0.5 ? 0 : x === 3 && y > 7 && y < 13 && z > 3 && z < 10 && y % 3 === 0 ? 'd' : rnd(x, y >> 1, z >> 1) < 0.25 ? '3' : '4'), [0, 0, -15])], { ...ROCK, e: '#4a3a30', E: '#5a483a' });
export const podium = () => still([part('deck', 48, 9, 62, (x, y, z) => (y === 8 ? (z % 6 === 0 ? 'd' : rnd(z / 6 | 0, x >> 4) < 0.4 ? 'i' : 'B') : x === 47 || z === 0 || z === 61 || x === 0 ? ((x + z) % 9 === 0 ? 'd' : y > 5 ? 'g' : (x + z + (y >> 1)) % 6 < 3 ? 'r' : 'R') : 0)), ...[-29, 29].map((z, i) => part('post' + i, 4, 46, 4, (x, y) => (y > 43 ? 'G' : y % 9 === 0 ? 'g' : 'b'), [-20, 9, z])), part('top', 4, 8, 62, (x, y, z) => (y < 2 ? 'b' : y < 8 - abs((z % 12) - 5.5) ? (floor(z / 12) % 2 ? 'r' : 'w') : 0), [-20, 47, 0]), ...[-23, 23].map((z, i) => part('cur' + i, 3, 40, 12, (x, y, zz) => ((zz + (y >> 4)) % 4 === x + 1 || x === 1 ? (zz % 4 ? 'R' : 'r') : 0), [-21, 9, z]))], ROCK);
const stall = i => still([part('p', 30, 28, 20, (x, y, z) => ((x < 2 || x > 27) && (z < 2 || z > 17) ? 'b' : y > 9 && y < 12 ? 'B' : y >= 12 && y < 15 && rnd(x >> 2, z >> 2, i) < 0.5 && x > 3 && x < 26 ? ['o', 'q', 'G'][(x >> 2) % 3] : 0)), part('roof', 34, 6, 26, (x, y, z) => (y === 5 - floor(abs(z - 12.5) / 2.6) ? ((x >> 2) % 2 ? 'w' : ['R', 'P', 'q'][i % 3]) : 0), [0, 28, 0])], { ...ROCK, o: '#c8622e', q: '#5f8a4a', P: '#43538a' });
const well = () => still([part('w', 24, 12, 24, (x, y, z) => { const r = hypot(x - 11.5, z - 11.5); return r < 12 && r > 8.6 ? brick(floor(Math.atan2(z - 11.5, x - 11.5) * 11) + 40, y, 1) : y < 5 && r <= 8.6 ? 'k' : 0; }), part('p', 3, 34, 24, (x, y, z) => (z < 3 || z > 20 ? 'b' : y === 26 ? 'd' : 0)), part('r', 20, 9, 30, (x, y, z) => (y === 8 - floor(abs(x - 9.5) * 0.85) ? (z % 5 ? 'B' : 'b') : 0), [0, 32, 0])], ROCK);
const logs = () => still([part('l', 20, 14, 30, (x, y, z) => { const r = y >> 2, c = ((x + (r % 2) * 2) % 5) - 2; return y > 12 - abs(x - 9.5) * 0.4 ? 0 : hypot(c, (y % 5) - 2) < 2.4 ? (z < 1 || z > 28 ? 'i' : rnd(x >> 1, y >> 1, z >> 3) < 0.4 ? 'b' : 'B') : 0; })], WOOD);
// The hut: round logs, a doorway towards +x, a low roof.
const hut = () => still([
  part('wall', 48, 28, 44, (x, y, z) => { const ex = x < 3 || x > 44, ez = z < 3 || z > 40; if (!ex && !ez) return y === 0 ? 'd' : 0; if (x > 44 && z > 15 && z < 28 && y < 21) return 0; if (x > 44 && (z === 15 || z === 28) && y < 22) return 'd'; if (x > 44 && y > 10 && y < 17 && z > 32 && z < 39) return x === 46 && (z === 35 || y === 13) ? 'd' : 0; const k = y % 5; return k === 0 ? 'd' : (x < 1 || x > 46 || z < 1 || z > 42) && (k === 1 || k === 4) ? 0 : rnd((x + z) >> 3, y / 5 | 0) < 0.4 ? 'b' : 'B'; }),
  part('roof', 56, 22, 54, (x, y, z) => { const o = abs(z - 26.5), top = 20 - o * 0.78, d = top - y; return d < 0 ? 0 : d < 2.4 ? (rnd(x >> 1, y, z >> 1) < 0.3 ? 'n' : y % 4 === 0 ? 'd' : 'm') : (x === 4 || x === 51) && o < 21 ? (y % 5 === 0 ? 'd' : 'b') : 0; }, [0, 27, 0]),
  part('glow', 40, 20, 38, (x, y, z) => (x === 4 && y > 1 ? '*' : 0), [0, 1, 0])
], { ...WOOD, n: '#4b5d3c', m: '#5d5140', '*': '#ffffff' });
const cabinet = () => still([part('c', 12, 20, 30, (x, y, z) => (y % 9 === 0 || z < 1 || z > 28 || x < 1 ? 'd' : y % 9 < 6 && z % 6 > 1 && x > 3 && x < 9 ? ['o', 'w', 'q'][floor(z / 6) % 3] : 0))], { ...WOOD, o: '#8a4a2e', w: '#b9b09a', q: '#5a6a4a' });

// Melts all still meshes under g into one for each material. map: old material -> new one.
export function bake(g, map) {
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), by = new Map(), v = V(0, 0, 0), m = new T.Matrix4(), nm = new T.Matrix3(), out = new T.Group();
  g.traverse(o => { if (o.isMesh) { const k = map(o.material); by.has(k) ? by.get(k).push(o) : by.set(k, [o]); } });
  for (const [mat, L] of by) {
    const n = L.reduce((a, o) => a + o.geometry.attributes.position.count, 0), ni = L.reduce((a, o) => a + o.geometry.index.count, 0), P = new Float32Array(n * 3), N = new Int8Array(n * 3), C = new Uint8Array(n * 3), I = new Uint32Array(ni); let p = 0, q = 0;
    for (const o of L) {
      const { position: a, normal: b, color: c } = o.geometry.attributes, ix = o.geometry.index; m.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(m);
      for (let i = 0; i < ix.count; i++) I[q++] = ix.getX(i) + p;
      for (let i = 0; i < a.count; i++, p++) { v.fromBufferAttribute(a, i).applyMatrix4(m).toArray(P, p * 3); v.fromBufferAttribute(b, i).applyMatrix3(nm).normalize(); N[p * 3] = v.x * 127; N[p * 3 + 1] = v.y * 127; N[p * 3 + 2] = v.z * 127; C[p * 3] = min(1, c.getX(i)) * 255; C[p * 3 + 1] = min(1, c.getY(i)) * 255; C[p * 3 + 2] = min(1, c.getZ(i)) * 255; }
    }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(P, 3)); G.setAttribute('normal', new T.BufferAttribute(N, 3, true)); G.setAttribute('color', new T.BufferAttribute(C, 3, true)); G.setIndex(new T.BufferAttribute(I, 1));
    const M = new T.Mesh(G, mat); M.castShadow = M.receiveShadow = !mat.isMeshBasicMaterial; out.add(M);
  }
  // The pieces are copied now.
  const gone = new Set(); g.traverse(o => o.isMesh && gone.add(o.geometry)); for (const o of gone) o.dispose(); return out;
}
// A path or a square of stones on the ground: f(x, z) = '' or what lies there.
const PU = 12, TONE = { c: ['#a2978d', '#8c8178', '#81766d', '#5d5148'], d: ['#7d634b', '#8b7055', '#6b5341', '#6b5341'], f: ['#5a4634', '#665040', '#4b392b', '#3f3025'] };
function decal(w, h, f) {
  const t = canvas(w * PU, h * PU, (px, py) => { const x = px / PU - w / 2, z = py / PU - h / 2, k = f(x + (rnd(px >> 2, py >> 2) - 0.5) * 0.5, z + (rnd(px >> 2, py >> 2, 1) - 0.5) * 0.5); if (!k) return 0; const P = TONE[k]; if (k === 'c') { const row = floor(py / 6), X = px + (row % 2) * 4, s = rnd(floor(X / 8), row, 1); return X % 8 === 0 || py % 6 === 0 ? P[3] : s < 0.35 ? P[0] : s < 0.7 ? P[1] : P[2]; } return k === 'f' ? P[py % 9 < 3 ? 3 : rnd(px >> 1, py >> 1) < 0.3 ? 1 : 0] : rnd(px >> 1, py >> 1, 5) < 0.2 ? P[1] : rnd(px >> 2, py >> 2, 6) < 0.2 ? P[2] : P[0]; });
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshLambertMaterial({ map: t, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.rotation.x = -PI / 2; m.position.y = 0.012; m.receiveShadow = true; return m;
}

// Each: W what stands before the fire, N what is left, A what stays as it is. put(what, x, y, z, turn, size, where).
const BUILD = {
  // The town gate: the town lies towards -x, the road out towards +x. The gate is at 0.
  knight(put, o) {
    for (const s of [-1, 1]) { put(tower(24, 50, 1), 0, 0, s * 2.75, 0, 2, 'A'); put(wallPart(48, 34, 2), 0, 0, s * 6.2, 0, 2, 'A'); put(wallPart(48, 34, 5), 0, 0, s * 11, 0, 2, 'A'); put(wallPart(48, 34, 6), 0, 0, s * 15.8, 0, 2, 'A'); }
    put(arch(34, 32, 8), 0, 0, 0, 0, 2, 'A');
    [[-7, -5.6, 0.3], [-8, 5.4, PI - 0.25], [-14, -6.4, 0.1], [-15, 6.2, PI - 0.1], [-21, -7, 0]].forEach(([x, z, r], i) => { put(house(i % 4), x, 0, z, r, 1.65, 'W'); put(ruin((i + 1) % 4), x, 0, z, r, 1.65, 'N'); });
    put(lantern(), -2.2, 0, -2.5, -0.6, 1, 'W'); put(barrel(), -1.5, 0, 3.0, 0, 1.1, 'W'); put(barrel(), -2.1, 0, 3.4, 1, 1.1, 'W'); put(logs(), -1.6, 0, -4.2, 0.2, 1, 'W');
    for (let i = 0; i < 9; i++) { const z = (i % 2 ? 1 : -1) * (4.5 + rnd(i, 1) * 9), x = 7 + rnd(i, 2) * 15, s = 1.5 + rnd(i, 3) * 0.7; put(pine(i % 3), x, 0, z, i, s, 'W'); put(stump(i % 3), x, 0, z, i, s, 'N'); }
    o.ground = decal(46, 9, (x, z) => (abs(z) < (x < 0 ? 1.7 : 1.2 + 0.3 * sin(x)) ? (x < 4 ? 'c' : 'd') : ''));
    o.fires = [[-7, 2.2, -4.2, 1.9], [-8, 2.4, 4, 2.2], [-5.4, 0, -4.4, 1.6], [-6.4, 0, 4.0, 1.5], [-13.4, 2, -5, 2.4], [-14, 1.8, 5, 2.3], [-3.4, 0, 5.2, 1.2], [-3.8, 0, -3.9, 1.0], [-10.4, 0, -3.9, 1.5], [-11, 0, 3.8, 1.4], [6.4, 0, -5, 1.3], [8, 0, 5.4, 1.5]]; o.lamps = [[-1.8, 1.9, -2.2]];
  },
  // The walled city: the wall at 0 with the shut gate, the city towards -x, the free land towards +x.
  rogue(put, o) {
    for (const z of [-21.4, -16.6, -11.8, -7, 7, 11.8, 16.6, 21.4]) put(wallPart(48, 42, 4 + z), 0, 0, z, 0, 2, 'A');
    for (const s of [-1, 1]) put(tower(26, 58, 3), 0, 0, s * 3.3, 0, 2, 'A'); put(arch(42, 32, 16), 0, 0, 0, 0, 2, 'A'); put(grille(42, 36), 0, 0, 0, 0, 2, 'A');
    [[-9, -6.4, 0.5], [-10, 6, PI - 0.4], [-14.5, -2, 1.2], [-15, 9, 2.2], [-8, 13.5, PI - 0.2], [-15, -9.5, 0.3], [-7.6, -12.5, 0.1]].forEach(([x, z, r], i) => { const g = put(house((i + 1) % 4), x, 0, z, r, 1.7, 'W'); g.scale.y *= 1.35; put(ruin(i % 4), x, 0, z, r, 1.7, 'N').scale.y *= 1.5; });
    put(table(), -1.9, 0, 1.15, 0.2, 1.05, 'A'); put(barrel(), -1.3, 0, -3.1, 0, 1.1, 'A'); put(barrel(), -1.5, 0, 5.3, 0, 1.1, 'A'); put(cart(), -1.55, 0, 8.6, PI / 2, 1.35, 'A');
    put(lantern(), -1.3, 0, -2.0, -0.9, 1, 'W');
    for (let i = 0; i < 8; i++) put(pine(i % 3), 8 + rnd(i, 2) * 12, 0, (i % 2 ? 1 : -1) * (3.5 + rnd(i, 1) * 13), i, 1.5 + rnd(i, 3) * 0.7, 'A');
    o.ground = decal(40, 34, (x, z) => (x < 0.4 ? 'c' : abs(z) < 1.3 || hypot(x - 2.5, z - 8.6) < 1.6 ? 'd' : ''));
    o.fires = [[-9, 3, -4.6, 2.2], [-9.6, 3, 4.6, 2.2], [-7, 0, -5.2, 1.5], [-13.5, 3.2, -1, 2.6], [-7.4, 0, 6.6, 1.5], [-7.6, 2.8, 12.2, 2.3], [-8.4, 0, 9.6, 1.6], [-12, 0, 2.4, 1.8], [-14, 3, 8, 2.4], [-5.2, 0, -8.4, 1.5], [-10.6, 0, -8.2, 2]]; o.lamps = [[-1.0, 1.9, -1.7]];
  },
  // The school of magic: its court, open towards +x. The one fire stands at 0.
  pyro(put, o) {
    put(roundTower(15, 72, 1), -7.5, 0, 0, 0, 2.3, 'A'); put(roundTower(10, 48, 2), -6.6, 0, -7.2, 0.3, 2.1, 'A'); put(roundTower(10, 50, 3), -6.6, 0, 7.2, 0.7, 2.1, 'A');
    put(wallPart(48, 26, 2), -6.6, 0, -4.0, 0, 2, 'A'); put(wallPart(48, 26, 3), -6.6, 0, 4.0, 0, 2, 'A');
    for (const s of [-1, 1]) { put(wallPart(48, 20, 5), -3.6, 0, s * 8.1, PI / 2, 2, 'A'); put(wallPart(48, 20, 6), 1.2, 0, s * 8.1, PI / 2, 2, 'A'); put(tower(18, 34, 2), 4.4, 0, s * 8.1, 0, 2, 'A'); }
    put(lantern(), 1.8, 0, -3.4, -1.2, 1.1, 'W'); put(lantern(), -1.9, 0, 4.9, 1.2, 1.1, 'W');
    for (let i = 0; i < 10; i++) { const x = 9 + rnd(i, 2) * 10, z = (i % 2 ? 1 : -1) * (3.5 + rnd(i, 1) * 12); put(pine(i % 3), x, 0, z, i, 1.5 + rnd(i, 3) * 0.7, 'W'); put(stump(i % 3), x, 0, z, i, 1.6, 'N'); }
    o.ground = decal(30, 16, (x, z) => (x < 4.6 || abs(z) < 1.2 ? 'c' : ''));
    o.fires = [[-4.6, 0, 1.4, 1.6], [-4.4, 0, -1.8, 1.5], [-4.3, 2.8, 0.6, 2.2], [-5.2, 5.6, -1.2, 2.8], [-5.0, 0, 4.3, 1.8], [-5.4, 2.6, 3.9, 1.9], [-5.3, 0, -4.4, 1.9], [-5.4, 2.6, -3.8, 1.8], [-5.0, 5.0, 6.8, 2.2], [-5.0, 4.9, -6.9, 2.2], [-7.2, 9.0, 0, 3.0], [-4.6, 7.2, 1.8, 2.2], [-2.6, 0, 6.6, 1.3], [-2.9, 0, -6.7, 1.4], [0.5, 2, 7.8, 1.4], [0.2, 2, -7.8, 1.4]]; o.lamps = [[1.9, 1.9, -2.9], [-1.7, 1.9, 4.4]];
  },
  // The farm: the house at -5, its field round the path. o.cellar is under the floor.
  berserker(put, o) {
    put(house(0), -6, 0, -2.4, 1.35, 1.75, 'W'); put(ruin(1), -6, 0, -2.4, 1.35, 1.75, 'N'); put(house(2), -11, 0, 4.4, 1.9, 2.1, 'W'); put(ruin(2), -11, 0, 4.4, 1.9, 2.1, 'N');
    for (const [x, z, r] of [[-3.2, 2.1, 0.1], [-0.6, 2.3, 0], [2.0, 2.2, 0], [4.6, 2.3, 0], [-1.6, -2.4, 0], [1.0, -2.3, 0], [3.6, -2.4, 0]]) put(fence(), x, 0, z, r, 1.08, 'A');
    const w = [0, 1, 2].map(wheat); for (let i = 0; i < 210; i++) { const x = -3.4 + rnd(i, 1) * 13, z = (i % 2 ? 1 : -1) * (2.9 + rnd(i, 2) * 8); put(w[i % 3].clone(), x, 0, z, i, 1.9 + rnd(i, 3) * 0.4, 'A'); }
    put(logs(), -2.9, 0, -4.4, 0.4, 1.1, 'A'); put(cart(), -4.2, 0, 3.8, 0.5, 1.2, 'A');
    for (let i = 0; i < 8; i++) put(pine(i % 3), -14 + rnd(i, 2) * 8, 0, (i % 2 ? 1 : -1) * (8 + rnd(i, 1) * 8), i, 1.6 + rnd(i, 3) * 0.7, 'A');
    o.ground = decal(26, 24, (x, z) => (abs(z) < 2 - 0.2 * sin(x) ? 'd' : x > -4.4 && abs(z) > 2.6 ? 'f' : x < -2 && x > -7 && abs(z) < 5 ? 'd' : ''));
    o.fires = [[-6, 3.2, -1.6, 2.4], [-5, 0, -0.8, 1.6], [-5.2, 1.6, -3.4, 1.9], [-10.6, 3.4, 4, 2.8], [-9, 0, 3.4, 1.8], [-7.4, 3.3, -3.4, 2.1], [-4.6, 0, 3.6, 1.2], [-9.6, 1.8, 5.6, 2.1], [-7.8, 0, 0.6, 1.4]]; o.lamps = [];
  },
  // The small village where it was already quiet: a well, a few houses in a ring, graves behind.
  necro(put, o) {
    [[-6, -4.4, 0.7], [-7.4, 1.6, 1.6], [-3.4, 6.6, PI - 0.3], [-1.6, -7.4, 0], [3.6, 7.2, PI + 0.2]].forEach(([x, z, r], i) => put(house((i + 1) % 4), x, 0, z, r, 1.5, 'A')); put(well(), -2.9, 0, -0.9, 0.5, 1.25, 'A');
    for (let i = 0; i < 9; i++) put(grave(i), 3.6 + (i % 3) * 1.5, 0, -4.2 - floor(i / 3) * 2.1, 0.1 * (rnd(i) - 0.5), 1, 'N'); put(fence(), -2.6, 0, 3.2, 0.3, 1.05, 'A'); put(barrel(), -4.2, 0, -2.6, 0, 1, 'A');
    for (let i = 0; i < 12; i++) put((i % 3 ? stump : pine)(i % 3), -10 + rnd(i, 2) * 22, 0, (i % 2 ? 1 : -1) * (9.5 + rnd(i, 1) * 7), i, 1.7 + rnd(i, 3) * 0.6, 'A');
    o.ground = decal(24, 22, (x, z) => (hypot(x * 0.8, z) < 3.6 || (x > 0 && abs(z - 0.6) < 1.1) ? 'd' : '')); o.fires = []; o.lamps = [];
  },
  // The hut in the woods. Its door, at -1.9, opens towards +x.
  tamer(put, o) {
    put(hut(), -3.8, 0, 0, 0, 1.55, 'A'); put(logs(), -2.4, 0, 3.0, 0, 1, 'A'); put(stump(2), 1.6, 0, 2.5, 0, 1, 'A').scale.y = 0.5;
    for (let i = 0; i < 30; i++) { const a = (i / 30) * 6.283 * 3.02 + rnd(i, 1) * 0.3, r = 7.4 + floor(i / 10) * 3.6 + rnd(i, 2) * 2.4, x = cos(a) * r, z = sin(a) * r; if (x > 2 && abs(z) < 2.6) continue; put(pine(i % 3), x - 1, 0, z, i, 1.6 + rnd(i, 3), 'A'); }
    o.ground = decal(24, 12, (x, z) => (hypot((x - 0.6) * 0.8, z) < 2.7 || (x > 0 && abs(z + 0.3 * sin(x)) < 0.9) ? 'd' : ''));
    o.fires = [[-5.2, 2.6, 1.4, 1.9], [-3.6, 3.0, -1.0, 2.0], [-5, 0, -4, 1.5], [-3.0, 0, 3.4, 1.0], [-2.0, 2.2, 1.6, 1.1]]; o.lamps = [];
  },
  // The market square: the stage at 0 (its boards 0.9 high, its front at +1.2), the square towards +x.
  dancer(put, o) {
    const p = put(podium(), -0.9, 0, 0, 0, 1.75, 'A'); o.deck = 9 * PX * 1.75; put(still([part('s', 8, 5, 16, (x, y, z) => (y < 5 - (x >> 1) ? 'B' : 0))], ROCK), 1.55, 0, 1.5, 0, 1.75, 'A');
    [[6.5, -7, 0.2], [13, -6.6, -0.3], [1, -8.4, 0], [-6, -5.5, 0.6], [6.5, 7.4, PI], [13.4, 6.8, PI + 0.3], [0.6, 8.6, PI], [-6.4, 5.4, 2.4], [17.5, 0.4, -PI / 2]].forEach(([x, z, r], i) => { put(house(i % 4), x, 0, z, r, 1.65, 'W'); put(ruin(i % 4), x, 0, z, r, 1.65, 'N'); });
    put(stall(0), 5.5, 0, -4.0, 0.15, 1.35, 'W'); put(stall(1), 9.2, 0, -3.9, -0.1, 1.35, 'W'); put(stall(2), 5.4, 0, 4.4, PI - 0.1, 1.35, 'W'); put(stall(1), 9.4, 0, 4.2, PI, 1.35, 'W'); put(barrel(), 3.2, 0, -3.7, 0, 1.1, 'A'); put(barrel(), 3.0, 0, 4.0, 0, 1.1, 'A');
    o.ground = decal(36, 22, (x, z) => (hypot((x - 3) / 14, z / 8.4) < 1 ? 'c' : ''));
    o.fires = [[5.5, 0.9, -4, 1.7], [9.2, 0.8, -4, 1.8], [5.4, 0.9, 4.5, 1.6], [6.5, 3, -6, 2.4], [13, 3, -5.6, 2.4], [6.6, 3, 6.4, 2.3], [13, 2.8, 5.8, 2.4], [1, 3.2, -7.6, 2], [1, 3.2, 7.6, 2.1], [11.4, 0, -1.6, 1.3], [12, 0, 2.2, 1.5], [-2.7, 1.2, -2.4, 1.0], [-2.7, 1.2, 2.5, 1.1]]; o.lamps = [];
    // Strings of lights from the stage to the houses.
    const L = new T.Group(); for (const [a, b] of [[[-2, 4.7, -2.5], [5.2, 4.3, -5]], [[-2, 4.7, 2.5], [5.2, 4.3, 5.2]], [[-2, 4.7, -2.5], [-2, 4.7, 2.5]], [[5.2, 4.3, -5], [5.2, 4.3, 5.2]]]) for (let i = 1; i < 12; i++) { const q = i / 12, m = new T.Mesh(new T.BoxGeometry(0.13, 0.17, 0.13), new T.MeshBasicMaterial({ color: ['#ffd27a', '#ff9a6a', '#ffe9a8'][i % 3] })); m.position.set(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q - 0.95 * sin(q * PI), a[2] + (b[2] - a[2]) * q); m.userData.p = m.position.clone(); L.add(m); } o.lights = L;
  }
};
// far: where it stands. Returns { root, whole, left, mat (colour it to char it), fires, lamps, ... }.
export function place(id) {
  const root = new T.Group(), g = { W: new T.Group(), N: new T.Group(), A: new T.Group() }, o = { root, id }, mat = new T.MeshLambertMaterial({ vertexColors: true }), own = new T.MeshLambertMaterial({ vertexColors: true, color: '#c0a8a4' }); // what is left of a house is black already
  BUILD[id]((m, x, y, z, r, s, k) => { m.position.set(x, y, z); m.rotation.y = r; m.scale.setScalar(s); g[k].add(m); return m; }, o);
  const B = k => bake(g[k], m => (m === winMat ? winMat : k === 'N' ? own : mat)); o.whole = B('W'); o.left = B('N'); root.add(o.whole, o.left, B('A')); if (o.ground) root.add(o.ground); if (o.lights) root.add(o.lights); o.mat = mat; o.left.visible = false;
  // burnt: 0 as it was, 1 after the fire. char: how black it is by now.
  o.set = (burnt, char = burnt) => { o.whole.visible = !burnt; o.left.visible = !!burnt; mat.color.set('#ffffff').lerp(CHAR, char); if (o.ground) o.ground.material.color.set('#ffffff').lerp(CHAR, char * 0.8); if (o.lights) o.lights.visible = !burnt; }; return o;
}
const CHAR = new T.Color('#8f7472');

// ---- fire: small blocks that rise, turn, cool down and go out. Smooth at any frame rate ----
const HEAT = ['#fff3b8', '#ffd257', '#ff9a30', '#ef5a1e', '#9c2a14', '#2a1618'].map(c => new T.Color(c)), COLD = ['#f4f0ff', '#b9c8ff', '#7f8cff', '#6a4ae0', '#3a2a8a', '#16122a'].map(c => new T.Color(c));
const box = new T.BoxGeometry(1, 1, 1);
export class Fire {
  constructor(spots, { per = 44, cold = 0 } = {}) {
    this.spots = spots; this.per = per; this.pal = cold ? COLD : HEAT; const n = max(1, spots.length * per); this.mesh = new T.InstancedMesh(box, new T.MeshBasicMaterial({ fog: true }), n); this.mesh.frustumCulled = false; this.mesh.visible = spots.length > 0; this.mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3);
    this.glow = spots.map(() => { const s = new T.Sprite(new T.SpriteMaterial({ map: dot(), color: cold ? '#7a86ff' : '#ff7a2a', blending: T.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); return s; }); this.root = new T.Group(); this.root.add(this.mesh, ...this.glow); this.M = new T.Matrix4(); this.Q = new T.Quaternion(); this.E = new T.Euler(); this.C = new T.Color(); this.P = V(0, 0, 0); this.S = V(1, 1, 1);
  }
  // level(i): how high spot i burns, 0 to 1. lean: the wind.
  draw(ms, level = () => 1, lean = 0.12) {
    const { spots, per, mesh, M, Q, E, C, P, S, pal } = this; let n = 0;
    spots.forEach(([x, y, z, s], i) => {
      const k = level(i), g = this.glow[i], w = 1 + 0.07 * sin(ms / 130 + i * 2) + 0.05 * sin(ms / 53 + i); g.visible = k > 0.02; g.position.set(x, y + s * 0.5, z); g.scale.setScalar(max(0.01, s * 2.7 * w * k)); g.material.opacity = 0.3 * k;
      for (let j = 0; j < per; j++, n++) {
        const a = rnd(i, j, 1), b = rnd(i, j, 2), c = rnd(i, j, 3), q = (ms * (0.00075 + 0.0005 * b) + a) % 1, r = s * 0.42 * Math.sqrt(c) * (1 - q * 0.75), h = s * (0.06 + 1.45 * q * (0.55 + 0.6 * (1 - c)));
        const t = a * 40 + b * 9, size = k < 0.02 ? 0 : s * k * 0.185 * (0.7 + 0.6 * b) * Math.sqrt(max(0, sin(PI * min(1, q * 0.92 + 0.1))));
        P.set(x + cos(t) * r + 0.09 * s * sin(q * 7 + t + ms / 400) * q + lean * s * q * q, y + h * (0.35 + 0.65 * k), z + sin(t) * r + 0.08 * s * cos(q * 6 + t) * q); E.set(0, t + ms * 0.0012 * (b - 0.5), 0); M.compose(P, Q.setFromEuler(E), S.setScalar(max(0.0001, size))); mesh.setMatrixAt(n, M);
        const f = min(4.999, (q * 0.85 + 0.4 * c * (0.3 + q)) * 5), fi = floor(f); mesh.setColorAt(n, C.copy(pal[fi]).lerp(pal[fi + 1], f - fi));
      }
    });
    mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
  }
}
// Under the farm's floor: earth all round, boards overhead with light between them. Three of them lift.
export function cellar() {
  const g = new T.Group(), earth = new T.Mesh(new T.BoxGeometry(5.4, 3, 4.4), new T.MeshLambertMaterial({ color: '#4b392b', side: T.BackSide })); earth.position.y = 1.5; earth.receiveShadow = true;
  const wood = new T.MeshLambertMaterial({ vertexColors: true }), solid = still([part('side', 96, 26, 3, (x, y, z) => { const q = rnd(x >> 3, y >> 2, 1); return z === 0 || q < 0.18 ? (q > 0.82 ? 'i' : rnd(x >> 1, y >> 1) < 0.2 ? 'E' : 'e') : 0; }, [0, 0, -42]), part('back', 3, 26, 86, (x, y, z) => { const q = rnd(z >> 3, y >> 2, 2); return x === 0 || q < 0.18 ? (q > 0.82 ? 'i' : rnd(z >> 1, y >> 1) < 0.2 ? 'E' : 'e') : 0; }, [-46, 0, 0]), part('floor', 96, 2, 86, (x, y, z) => (y === 0 ? (rnd(x >> 2, z >> 2, 4) < 0.3 ? 'E' : 'e') : 0))], { e: '#4b392b', E: '#5a4634', i: '#6b6672' });
  const rest = new T.Group(); rest.add(solid); const c = cabinet(); c.position.set(-1.95, 0.05, 0.9); rest.add(c); const b = barrel(); b.position.set(-1.5, 0.05, -1.5); b.scale.setScalar(1.1); rest.add(b); const b2 = barrel(); b2.position.set(1.2, 0.05, -1.7); b2.scale.setScalar(1.1); rest.add(b2); g.add(bake(rest, () => wood));
  const boards = []; for (let i = 0; i < 13; i++) { const m = still([part('b', 104, 2, 7, (x, y, z) => (rnd(x >> 3, z, i) < 0.3 ? 'B' : x % 26 === 2 && z === 3 ? 'd' : 'b'))], WOOD); m.position.set(0, 1.42, (i - 6) * 0.4); m.userData.z = m.position.z; g.add(m); boards.push(m); }
  for (const x of [-1.7, 1.7]) { const m = still([part('beam', 5, 5, 86, (a, y, z) => (rnd(z >> 3, y) < 0.3 ? 'd' : 'b'))], WOOD); m.position.set(x, 1.16, 0); g.add(m); } return { root: g, boards, top: 1.52 };
}
