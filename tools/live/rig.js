// Turns a model's data into cubes on joints, and poses them. Forward is +X, up is +Y, +Z is the figure's left side.
// A part: { id, name, bone, p: where it sits on its joint (in blocks), r: turn in degrees, s: grid size, at: the place of
// the grid's first cell, v: one letter per cell in x, y, z order ('.' is empty), pal[letter] is the colour, tw: its twin on the other side }.
import * as T from 'three';
export const PX = 0.05; // one block: a 64-pixel frame of the game is 3.2 units
const V = (x, y, z) => new T.Vector3(x, y, z), UP = V(0, 1, 0);
const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

export const material = new T.MeshLambertMaterial({ vertexColors: true });
export const lines = { value: 0 }; // 1 shows the edges of every block
// A spell can change the colour of the whole figure: dark blocks turn to lo, light ones to hi, by mix.
export const tint = { mix: { value: 0 }, lo: { value: new T.Color() }, hi: { value: new T.Color() } };
material.onBeforeCompile = s => {
  Object.assign(s.uniforms, { lines, tintMix: tint.mix, tintLo: tint.lo, tintHi: tint.hi });
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 q; varying vec2 vq;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvq = q;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vq; uniform float lines, tintMix; uniform vec3 tintLo, tintHi;').replace('#include <color_fragment>', '#include <color_fragment>\nif (tintMix > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, mix(tintLo, tintHi, smoothstep(0.0, 0.75, sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))))), tintMix);\n{ vec2 e = min(vq, 1.0 - vq) / fwidth(vq); diffuseColor.rgb *= 1.0 - lines * 0.45 * (1.0 - smoothstep(0.4, 1.3, min(e.x, e.y))); }');
};

// Cells. c is a cell's place counted from the part's own joint point, so it stays the same when the grid grows.
const index = (P, c) => { const i = [0, 1, 2].map(a => Math.round(c[a] - P.at[a])); return i.some((v, a) => v < 0 || v >= P.s[a]) ? -1 : (i[0] * P.s[1] + i[1]) * P.s[2] + i[2]; };
export const getCell = (P, c) => { const i = index(P, c); return i < 0 ? '.' : P.v[i]; };
export function setCell(P, c, ch) {
  let i = index(P, c);
  if (i < 0) {
    if (ch === '.') return false;
    const lo = [0, 1, 2].map(a => Math.min(0, Math.round(c[a] - P.at[a]))), hi = [0, 1, 2].map(a => Math.max(P.s[a], Math.round(c[a] - P.at[a]) + 1)), s = hi.map((h, a) => h - lo[a]);
    if (s.some(v => v > 48)) return false;
    const old = { ...P, s: P.s }, at = P.at.map((v, a) => v + lo[a]), v = [];
    for (let x = 0; x < s[0]; x++) for (let y = 0; y < s[1]; y++) for (let z = 0; z < s[2]; z++) v.push(getCell(old, [at[0] + x, at[1] + y, at[2] + z]));
    P.s = s; P.at = at; P.v = v; i = index(P, c);
  }
  if (P.v[i] === ch) return false;
  P.v[i] = ch; return true;
}
export const cells = P => { const o = []; let i = 0; for (let x = 0; x < P.s[0]; x++) for (let y = 0; y < P.s[1]; y++) for (let z = 0; z < P.s[2]; z++, i++) if (P.v[i] !== '.') o.push([[P.at[0] + x, P.at[1] + y, P.at[2] + z], P.v[i]]); return o; };

function geometry(P, pal) {
  const pos = [], nor = [], col = [], q = [], idx = [], quads = [], c = new T.Color(), n0 = P.n || [...P.at, P.s[0]];
  for (const [m, ch] of cells(P)) {
    // Blocks of one colour differ a touch, so they can be told apart.
    let h = Math.imul(Math.round(m[0] - n0[0]) * 73 + Math.round(m[1] - n0[1]) * 179 + Math.round(m[2] - n0[2]) * 283 + n0[3] * 31 + 7, 374761393); h = ((h ^ (h >>> 13)) >>> 0) % 100;
    const hex = pal[ch] || '#ff00ff'; c.set(hex).multiplyScalar(hex === '#14101b' ? 1 : 0.9 + h * 0.0016);
    for (const n of DIRS) {
      if (getCell(P, [m[0] + n[0], m[1] + n[1], m[2] + n[2]]) !== '.') continue;
      const u = n[0] ? [0, 1, 0] : [1, 0, 0], t = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], b = pos.length / 3;
      for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { for (let a = 0; a < 3; a++) pos.push((m[a] + (n[a] + u[a] * i + t[a] * j) / 2) * PX); nor.push(...n); col.push(c.r, c.g, c.b); q.push((i + 1) / 2, (j + 1) / 2); }
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3); quads.push([m, n]);
    }
  }
  const g = new T.BufferGeometry(), f = (k, a, n) => g.setAttribute(k, new T.Float32BufferAttribute(a, n));
  f('position', pos, 3); f('normal', nor, 3); f('color', col, 3); f('q', q, 2); g.setIndex(idx); g.userData.quads = quads; return g;
}

const SIDE = { pad: 'Shoulder', ua: 'Upper arm', fa: 'Forearm', hand: 'Hand', tl: 'Upper leg', sl: 'Lower leg', foot: 'Foot' };
export const JOINTS = {
  hero: { head: 'Head', crest: 'Head, sways', torso: 'Chest', pelvis: 'Hips', clothF: 'Cloth, front', clothB: 'Cloth, back', skirt: 'Long skirt, middle', skirtF: 'Long skirt, front', skirtB: 'Long skirt, back', cape: 'Cloak', capeL: 'Cloak, lower half', jaw: 'Jaw', armour: 'Bone armour (Bone armour move only)', itemR: 'Held in right hand', itemL: 'Held in left hand', bite: 'Jaw of what the right hand holds', prop: 'Item in use, in the left hand', rodR: 'Scroll, right rod', rodL: 'Scroll, left rod', sheet: 'Scroll, its sheet', ...Object.fromEntries(['R', 'L'].flatMap(s => Object.entries(SIDE).map(([b, n]) => [s + b, n + (s === 'R' ? ', right' : ', left')]))) },
  still: { base: 'On the ground' },
  rig: { base: 'On the ground' }
};
// A design can bring joints of its own: joints = { id: { n: name, up: the joint it hangs on, p: its place there in blocks } }.
// A pose moves them by a key of that name: [x, y, z in blocks, turns about x, y, z in degrees, size along x, y, z].
export const jointsOf = (kind, joints) => ({ ...JOINTS[kind], ...Object.fromEntries(Object.entries(joints || {}).map(([k, j]) => [k, j.n])) });
const LOW = 0.13; // the poses were made for longer legs: hands come down this much

export class Figure {
  constructor(kind, dim, joints = {}) {
    this.root = new T.Group(); this.body = new T.Group(); this.root.add(this.body); this.kind = kind; this.dim = dim; this.bone = {}; this.mesh = {};
    for (const b in JOINTS[kind]) this.bone[b] = new T.Group();
    const B = this.bone; for (const b in B) (b === 'crest' || b === 'jaw' ? B.head : /^(cloth|skirt)/.test(b) ? B.pelvis : b === 'cape' || b === 'armour' ? B.torso : b === 'capeL' ? B.cape : b === 'bite' ? B.itemR : this.body).add(B[b]);
    if (kind === 'hero') { B.crest.position.y = 0.02; B.clothF.position.set(3.5 * PX, 0.1, 0); B.clothB.position.set(-3.5 * PX, 0.1, 0); for (const b of ['skirt', 'skirtF', 'skirtB']) B[b].position.y = 0.1; const c = (dim && dim.cape) || [-3.5, 9, 9]; B.cape.position.set(c[0] * PX, c[1] * PX, 0); B.capeL.position.y = -c[2] * PX; B.bite.position.set(-1.5 * PX, 4 * PX, 0); if (dim && dim.k) for (const b of ['crest', 'clothF', 'clothB']) B[b].position.multiplyScalar(dim.k); }
    this.joints = joints; for (const b in joints) B[b] = new T.Group(); for (const b in joints) { (B[joints[b].up] || this.body).add(B[b]); B[b].position.set(...joints[b].p).multiplyScalar(PX); }
  }
  build(P, pal) {
    let m = this.mesh[P.id]; const g = geometry(P, P.pal || pal);
    if (!m) { m = this.mesh[P.id] = new T.Mesh(g, material); m.castShadow = m.receiveShadow = true; } else { if (!m.userData.keep) m.geometry.dispose(); m.geometry = g; }
    const b = this.bone[P.bone] || Object.values(this.bone)[0]; if (m.parent !== b) b.add(m);
    m.userData.id = P.id; m.position.set(...P.p).multiplyScalar(PX); m.rotation.set(...P.r.map(v => (v * Math.PI) / 180)); m.visible = !P.hide; return m;
  }
  drop(id) { const m = this.mesh[id]; if (m) { m.removeFromParent(); m.geometry.dispose(); delete this.mesh[id]; } }
  // Two bones from a to t, bent toward pole. Returns the joint and the end.
  ik(a, t, l1, l2, pole) {
    const d = t.clone().sub(a); let n = d.length(); d.normalize(); n = Math.min(n, (l1 + l2) * 0.995);
    const c = (l1 * l1 + n * n - l2 * l2) / (2 * n), h = Math.sqrt(Math.max(0, l1 * l1 - c * c)), p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
    return [a.clone().addScaledVector(d, c).addScaledVector(p, h), a.clone().addScaledVector(d, n)];
  }
  aimY(o, a, b, front) {
    const y = b.clone().sub(a).normalize(), x = front.clone().addScaledVector(y, -front.dot(y)).normalize(), z = x.clone().cross(y);
    o.position.copy(a); o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z));
  }
  pose(p) {
    for (const b in this.joints) { const v = p[b], o = this.joints[b].p, B = this.bone[b]; if (!v) continue; B.position.set(o[0] + v[0], o[1] + v[1], o[2] + v[2]).multiplyScalar(PX); B.rotation.set(...[3, 4, 5].map(i => (v[i] * Math.PI) / 180)); B.scale.set(v[6], v[7], v[8]); B.visible = Math.max(v[6], v[7], v[8]) > 0.02; }
    if (this.kind === 'hero') this.poseBody(p);
  }
  poseBody(p) {
    const D = this.dim, B = this.bone, q = (ax, a) => new T.Quaternion().setFromAxisAngle(ax, a), X = V(1, 0, 0), Z = V(0, 0, 1), O = V(p.x, p.y, 0);
    const hip = V(p.x + p.hx, D.hip + p.y - p.dip, 0), yaw = q(UP, p.tw), lean = q(Z, -p.lean), roll = q(X, p.roll);
    B.pelvis.position.copy(hip); B.pelvis.quaternion.copy(q(Z, -p.lean * 0.35).multiply(q(UP, p.tw * 0.4)));
    const tq = lean.clone().multiply(roll).multiply(yaw), waist = hip.clone().add(V(0, D.waist, 0).applyQuaternion(B.pelvis.quaternion));
    B.torso.position.copy(waist); B.torso.quaternion.copy(tq);
    B.head.position.copy(waist).add(V(0.02, D.neck, 0).applyQuaternion(tq));
    B.head.quaternion.copy(q(Z, -p.lean * 0.45 - p.hp).multiply(q(UP, p.hy + p.tw * 0.25)));
    B.crest.rotation.z = (p.wind * 7) / 30; B.clothF.rotation.z = p.cloth + 0.1 + Math.max(0, p.lean * 0.3); B.clothB.rotation.z = p.cloth - 0.12;
    const fw = V(1, 0, 0), hands = [p.S, p.H], feet = [p.fS, p.fH], wrists = [], legs = [], d = V(...p.sd); if (d.lengthSq() < 1e-4) d.set(0, 1, 0); d.normalize();
    this.body.rotation.y = p.spin || 0;
    ['R', 'L'].forEach((s, i) => {
      const z = i ? 1 : -1, sh = waist.clone().add(V(0, D.shY, z * D.shZ).applyQuaternion(tq)), t = V(...hands[i]).add(O); t.y -= p.dip * 0.85 + LOW; if (i && p.two) t.lerp(wrists[0].clone().addScaledVector(d, p.grip || 0.3), p.two); // both hands on the weapon
      const [el, wr] = this.ik(sh, t, D.uA, D.fA, V(-0.45, -0.75, z * 0.55).applyQuaternion(yaw));
      this.aimY(B[s + 'ua'], sh, el, fw); this.aimY(B[s + 'fa'], el, wr, fw); B[s + 'hand'].position.copy(wr); B[s + 'hand'].quaternion.copy(B[s + 'fa'].quaternion);
      const up = wr.y > sh.y + 0.05 ? Math.min(0.7, (wr.y - sh.y) * 1.6) : 0; B[s + 'pad'].position.copy(sh); B[s + 'pad'].quaternion.copy(tq).multiply(q(X, -z * up));
      const hj = hip.clone().add(V(0, -0.02, z * (D.hz || 0.115)).applyQuaternion(B.pelvis.quaternion)), f = feet[i], ft = V(p.x + f[0], p.y + 0.1 + f[1], f[2]);
      const [kn, an] = this.ik(hj, ft, D.th, D.sh, V(1, 0.1, z * 0.22));
      this.aimY(B[s + 'tl'], hj, kn, fw); this.aimY(B[s + 'sl'], kn, an, V(1, 0, z * 0.15)); B[s + 'foot'].position.copy(an);
      B[s + 'foot'].quaternion.copy(q(UP, -z * 0.22).multiply(q(Z, p.toe[i]))); wrists.push(wr); legs.push(kn, an);
    });
    const flat = V(0.15, 0.1, 1), x = d.clone().cross(flat).normalize(); B.itemR.position.copy(wrists[0]); B.itemR.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, d, x.clone().cross(d)));
    const n = V(...p.hn); if (n.lengthSq() < 1e-4) n.set(0, 0, 1); n.normalize(); const u = V(...p.hu).addScaledVector(n, -V(...p.hu).dot(n)); if (u.lengthSq() < 1e-4) u.set(-1, 0, 0); u.normalize();
    B.itemL.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u.clone().cross(n), u, n)); B.itemL.position.copy(wrists[1]).addScaledVector(n, D.off ?? 0.13); B.itemL.visible = !p.noShield;
    this.held(p, wrists, waist, tq);
    if (p.drop) { const f = V(0.62, 0.06, -0.42).add(O); f.y -= p.y; B.itemR.position.lerp(f, p.drop); B.itemR.quaternion.slerp(new T.Quaternion().setFromAxisAngle(Z, -1.55), p.drop); } // let go, it lies on the floor
    B.jaw.rotation.z = -0.5 * (p.open || 0); B.jaw.position.y = -0.05 * (p.open || 0); B.bite.rotation.z = -0.75 * (p.bite || 0); B.armour.visible = p.bones > 0.5;
    // A cloak hangs straight down unless the back is in its way. A long skirt opens as far as the legs reach, and gives way to the floor.
    B.cape.rotation.z = Math.min(-0.1, p.lean) - (p.cape || 0); B.capeL.rotation.z = -0.5 * (p.cape || 0) + 0.04;
    const inv = B.pelvis.matrix.compose(B.pelvis.position, B.pelvis.quaternion, B.pelvis.scale).clone().invert(), reach = legs.map(l => l.clone().applyMatrix4(inv)), open = s => Math.max(0, ...reach.map(l => Math.atan2(l.x * s - 0.07, 0.1 - l.y)));
    B.skirtF.rotation.z = Math.min(1.1, open(1) * 0.85) + Math.max(0, p.cloth); B.skirtB.rotation.z = -Math.min(1.1, open(-1) * 0.85) + Math.min(0, p.cloth);
    const room = hip.y + 0.1 - p.y; for (const b of ['skirt', 'skirtF', 'skirtB']) B[b].scale.y = Math.min(1, Math.max(0.35, (room - 0.03) / 0.7 / Math.cos(B[b].rotation.z * 0.8)));
    // Bigger and smaller bodies: worked out at the usual size, then spread. The blocks keep their size.
    if (D.k) for (const b in JOINTS.hero) if (B[b].parent === this.body) B[b].position.multiplyScalar(D.k);
  }
}

// While the hands are needed, the weapon (stow) and the shield or second blade (sling) hang on the back. What is used
// instead is in the left hand (prop), or a scroll between both. ps: its size, pu and pf: its up and its front.
Figure.prototype.held = function (p, wrists, waist, tq) {
  const B = this.bone, basis = (y, f) => { y = V(...y).normalize(); const x = V(...f).addScaledVector(y, -V(...f).dot(y)); if (x.lengthSq() < 1e-3) x.set(0, 1, 0).addScaledVector(y, -y.y); x.normalize(); return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, x.clone().cross(y))); };
  const back = (b, q, z, turn) => { if (!q) return; b.position.lerp(waist.clone().add(V(-0.34, 0.2, z).applyQuaternion(tq)), q); b.quaternion.slerp(tq.clone().multiply(turn), q); };
  back(B.itemR, p.stow, 0.02, new T.Quaternion().setFromAxisAngle(V(1, 0, 0), -0.6));
  back(B.itemL, p.sling, 0, new T.Quaternion().setFromAxisAngle(V(1, 0, 0), 0.6).multiply(new T.Quaternion().setFromAxisAngle(UP, -Math.PI / 2)));
  const s = p.ps || 0, up = p.pu || [0, 1, 0], [r, l] = wrists, wide = l.clone().sub(r), k = Math.max(s, 0.001);
  for (const b of ['prop', 'rodR', 'rodL', 'sheet']) B[b].visible = s > 0.02;
  B.prop.position.copy(l); B.prop.quaternion.copy(basis(up, p.pf || [1, 0, 0])); B.prop.scale.setScalar(k);
  const u = V(...up), z = wide.clone().normalize(); u.addScaledVector(z, -u.dot(z)).normalize(); const q = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(u.clone().cross(z), u, z));
  B.rodR.position.copy(r); B.rodL.position.copy(l); B.sheet.position.copy(r).lerp(l, 0.5);
  for (const b of ['rodR', 'rodL', 'sheet']) { B[b].quaternion.copy(q); B[b].scale.setScalar(k); }
  B.sheet.scale.z = Math.max(0.05, wide.length() / (11 * PX));
};

const E = { l: q => q, i: q => q * q, o: q => 1 - (1 - q) ** 2, io: q => q * q * (3 - 2 * q) };
// Keys hold only what differs from the resting pose.
const SNAP = { noShield: 1, bones: 1 }; // there or not, nothing in between
export const EXTRA = { cape: 0, spin: 0, two: 0, grip: 0.3, open: 0, bite: 0, drop: 0, bones: 0, stow: 0, sling: 0, ps: 0, pu: [0, 1, 0], pf: [1, 0, 0] }; // what every resting pose has besides the Knight's
export function poseAt(rest, m, ms) {
  const ks = m.keys, full = k => ({ ...rest, ...k[1] }); if (m.loop) ms = ((ms % m.len) + m.len) % m.len;
  const i = ks.findIndex(k => k[0] >= ms); if (i < 0) return full(ks.at(-1)); if (!i) return full(ks[0]);
  const a = full(ks[i - 1]), b = full(ks[i]), q = E[ks[i][2]]((ms - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0])), o = {};
  for (const k in rest) o[k] = SNAP[k] ? (q < 0.5 ? a : b)[k] : Array.isArray(rest[k]) ? a[k].map((v, j) => v + (b[k][j] - v) * q) : a[k] + (b[k] - a[k]) * q;
  return o;
}

// Where a figure's hands, weapon tips, mouth and so on are in its present pose. reach: how far along each weapon its middle and tip are.
export function anchors(fig, reach = {}) {
  const B = fig.bone, o = {}, on = (b, x, y, z) => V(x, y, z).applyQuaternion(B[b].quaternion).add(B[b].position).applyQuaternion(fig.body.quaternion);
  for (const s of ['R', 'L']) { const [mid, tip] = reach[s] || (s === 'R' ? [0.3, 0.86] : [0, 0.1]); o[s] = on('item' + s, 0, 0, 0); o['mid' + s] = on('item' + s, 0, mid, 0); o['tip' + s] = on('item' + s, 0, tip, 0); }
  o.mouth = on('head', 0.26, -0.14, 0); o.head = on('head', 0, 0, 0); if (B.sheet) o.prop = B.sheet.parent && fig.scroll ? on('sheet', 0, 0, 0) : on('prop', 0, 0.35, 0); o.chest = on('torso', 0, 0.28, 0); o.out = on('itemL', 0, 0.35, 0.05); o.in = on('itemL', 0, -0.35, 0.05); return o;
}
