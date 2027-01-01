// The last scene: the gate is shut and your hero stays to hold it, with the King's crown on. Years later another hero
// walks in, and sees what the dreams show: a skeleton. Built on the throne scene; the game side is src/js/ui/guard.js.
import * as T from 'three';
import { poseAt, tint } from './rig.js';
import { Scene, V, DAIS, at } from './throne.js';
const HX = 10.2, YX = 1.55; // where the other one stops, where you stand
// When things happen (ms). The picture is black from dark to dawn.
const G = { line: 1700, dark: 5600, dawn: 8900, stop: 11600, you: 12300, beg: 12900, bones: 15700, law: 16300, face: 18000, strike: 19300, black: 20100, end: 24200, hero: 0, back: 0, rise: 0 }; // the last three: for the King's own pose, on his feet
// Hell's gate, in the wall behind the throne: two iron leaves and the fire between them.
function gate() {
  const W = 96, H = 92, c = document.createElement('canvas'), x = c.getContext('2d'), px = (a, b, w, h, k) => ((x.fillStyle = k), x.fillRect(a, b, w, h));
  c.width = W; c.height = H;
  px(0, 0, W, H, '#8a6a3a'); px(2, 2, W - 4, H - 2, '#3a2a26'); px(5, 5, W - 10, H - 5, '#1d1720');
  for (let y = 8; y < H; y += 14) { px(5, y, W - 10, 4, '#4a3b4e'); px(5, y + 4, W - 10, 1, '#120c14'); for (let a = 9; a < W - 8; a += 8) if (Math.abs(a - W / 2) > 4) px(a, y + 1, 2, 2, '#c9a25a'); }
  px(W / 2 - 4, 5, 8, H, '#120c14'); px(W / 2 - 2, 5, 4, H, '#c8431a'); px(W / 2 - 1, 5, 2, H, '#ffc23f');
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.magFilter = T.NearestFilter;
  return new T.Mesh(new T.PlaneGeometry(7.4, 7.1), new T.MeshBasicMaterial({ map: t, color: '#c8b0b0' }));
}
window.cubeGuard = (canvas, opts) => new Guard(canvas, opts);
class Guard extends Scene {
  // opts: { hero: you, next: who comes, calm }
  constructor(canvas, { hero, next, calm }) {
    super(canvas, { look: 0, hero: next, caged: [], cages: 6 });
    this.beats = G; this.calm = calm;
    const S = this.scene, g = gate(); g.position.set(-2.52, 3.55, 0); g.rotation.y = Math.PI / 2; S.add(g);
    this.heat = new T.PointLight('#ff6a24', 20, 12, 1.4); this.heat.position.set(-1.3, 4.6, 0); S.add(this.heat);
    const y = (this.you = this.figure(hero)), crown = this.figure('king_man6').mesh.crown; y.root.position.set(YX, DAIS, 0); S.add(y.root);
    // The King's crown, cut down to your size.
    const c = (this.crown = crown.clone()); c.scale.setScalar(0.58); c.position.y *= 0.84; y.bone.head.add(c);
  }
  shots(ms) {
    const Y = DAIS, s = (a, b, p, l, p1, l1) => [p.clone().lerp(p1, at(ms, a, b)), l.clone().lerp(l1, at(ms, a, b))];
    if (ms < (G.dark + G.dawn) / 2) return s(0, G.dark, V(8.6, Y + 1.0, 2.2), V(0.4, Y + 1.7, 0), V(5.4, Y + 1.25, 1.5), V(YX, Y + 1.15, 0));
    if (ms < G.you) return s(G.dawn, G.you, V(HX - 4.6, 1.6, 2.8), V(HX + 1.2, 1.0, 0), V(HX - 3.6, 1.5, 2.3), V(HX, 1.05, 0));
    if (ms > G.bones + 300 && ms < G.face) return s(G.bones, G.face, V(YX + 5.6, Y + 0.5, 2.1), V(YX - 0.3, Y + 1.95, 0), V(YX + 4.7, Y + 0.3, 1.7), V(YX - 0.3, Y + 2.15, 0));
    if (ms < G.face) return s(G.you, G.face, V(YX + 3.6, Y + 0.95, 1.5), V(YX - 0.2, Y + 1.25, 0), V(YX + 3.3, Y + 0.55, 1.3), V(YX - 0.3, Y + 1.5, 0));
    return s(G.face, G.black, V(HX + 3.0, 1.9, 1.9), V(YX, Y + 1.2, 0), V(HX + 2.0, 1.5, 1.5), V(YX, Y + 1.5, 0));
  }
  draw(ms) {
    const later = ms > (G.dark + G.dawn) / 2, seen = ms > G.bones, h = this.hero, M = h.model.moves, y = this.you, far = ms > G.face;
    // You: you stand there, and you get tired.
    const f = ms - G.bones, flick = f > 0 && f < 620 && !this.calm && Math.floor(f / 70) % 2 === 1, bones = (seen && !flick) || far;
    y.root.visible = !bones; this.man.root.visible = bones;
    const p = poseAt(y.model.rest, y.model.moves.idle, ms * (later ? 0.6 : 1)); if (typeof p.hp === 'number') p.hp += later ? 0.3 - 0.25 * at(ms, G.you, G.beg) : 0.1; y.pose(p);
    // What they see instead: the skeleton, on his feet.
    if (bones) {
      const k = super.king(1e6), talk = ms > G.law && ms < G.law + 900 ? Math.abs(Math.sin((ms - G.law) / 95)) * 15 + 4 : 2; k.jaw2 = [0, -talk / 14, 0, 0, 0, -talk, 1, 1, 1];
      this.man.pose(k); this.man.root.position.set(YX - 0.5, DAIS, 0);
    }
    const eye = bones ? 0.85 + 0.15 * Math.sin(ms / 90) : 0; for (const e of this.eyes) { e.material.opacity = eye; e.visible = eye > 0; } this.eyeLight.intensity = eye * 2.2; this.eyeLight.position.x = YX + 1.2;
    // The other one walks in, stops, and lifts the weapon.
    h.root.visible = later; const x = HX + Math.max(0, G.stop - ms) * 0.0021, go = Math.max(0, ms - G.strike); h.root.position.set(x - go * 0.0035, 0, 0);
    const w = ms < G.stop ? poseAt(h.model.rest, M.walk, ms) : ms < G.strike ? poseAt(h.model.rest, M.idle, ms) : poseAt(h.model.rest, M.walk, ms * 1.15); if (typeof w.hp === 'number' && ms > G.stop) w.hp -= 0.3; h.pose(w);
    for (const { f: b, l, s } of this.fires) { const q = 1 + 0.09 * Math.sin(ms / 70 + s) + 0.06 * Math.sin(ms / 31 + s * 3), low = later ? 0.72 : 1; b.scale.set((2 - q) * low, q * low, (2 - q) * low); b.rotation.y = Math.floor(ms / 110 + s) * 1.57; l.intensity = 13 * q * low; }
    this.heat.intensity = (later ? 16 : 26) * (1 + 0.12 * Math.sin(ms / 130) + 0.06 * Math.sin(ms / 47));
    this.sway.forEach((g, i) => (g.rotation.x = 0.022 * Math.sin(ms / 900 + i * 1.7), g.rotation.z = 0.03 * Math.sin(ms / 1100 + i)));
    this.key.target.position.set(YX, DAIS + 1, 0); this.low.target.position.set(h.root.position.x, 0.6, 0); this.low.position.x = h.root.position.x - 5;
    const P = this.motes.geometry.attributes.position; this.dust.forEach(([a, b, c, q], i) => P.setXYZ(i, a + 0.3 * Math.sin(ms / 2600 + q), (b + ms * 0.00012) % 5, c + 0.3 * Math.cos(ms / 3100 + q))); P.needsUpdate = true;
    const [a, l] = this.shots(ms), tall = Math.min(1, this.cam.aspect / 1.5); if (tall < 1) a.sub(l).multiplyScalar(1 / tall).add(l);
    this.cam.position.copy(a); this.cam.lookAt(l); this.cam.updateProjectionMatrix(); tint.mix.value = 0;
    this.quad.material.uniforms.fade.value = ms < G.dark + 1200 ? at(ms, 0, 1000) * (1 - at(ms, G.dark, G.dark + 900)) : ms < G.dawn ? 0 : at(ms, G.dawn, G.dawn + 900) * (ms > G.black ? 0 : 1);
    this.show();
  }
}
