// Draws a cube model on the player's own graphics card, exactly as big as it is wanted. Built into live/engine.js by
// tools/live/build.sh. Same light, camera and dark edge as the photographs in cubes/, which are the fallback.
import * as T from 'three';
import { PX, Figure, poseAt, anchors, material, tint } from './rig.js';
import { Effects } from './fx.js';
import './throne.js';
import './finale.js';
import './intro.js';
import './guard.js';
import './origin.js';
const PITCH = 0.38, UNIT = 60, SS = 2, EDGE = '#14101b';
const V = (x, y, z) => new T.Vector3(x, y, z);

// null without a real graphics card: then pictures are the faster way.
window.cubeCamera = force => {
  const off = typeof OffscreenCanvas !== 'undefined', canvas = off ? new OffscreenCanvas(4, 4) : document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !force });
  return context && new Camera(canvas, context, off);
};

class Camera {
  constructor(canvas, context, off) {
    const gl = (this.gl = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: false }));
    this.canvas = canvas;
    this.off = off;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = T.PCFShadowMap;
    gl.toneMapping = T.NoToneMapping;
    gl.autoClear = false;
    this.scene = new T.Scene();
    this.turn = new T.Group();
    this.fx = new Effects();
    this.turn.add(this.fx.root);
    this.key = new T.DirectionalLight('#fff6e6', 2.4);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(1024, 1024);
    this.key.shadow.bias = -0.001;
    this.key.shadow.normalBias = 0.02;
    const side = new T.DirectionalLight('#ffd9b0', 0.7), all = new T.AmbientLight('#c8c4ff', 1.35);
    side.position.set(4, 1, 2);
    for (const l of [this.key, side, all]) l.layers.enable(3);
    this.scene.add(this.turn, this.key, side, all);
    this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 40);
    const target = samples => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples });
    this.rt = target(4);
    this.small = target(4);
    // mode 0: the figure with its dark edge; 1: light without an edge; 2: a weapon's trail as hard pixels.
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false,
      uniforms: { t: { value: null }, r: { value: new T.Vector2() }, edge: { value: new T.Color(EDGE) }, mode: { value: 0 }, n: { value: new T.Vector2() }, rim: { value: new T.Color() }, rimA: { value: 0 } },
      vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `varying vec2 u; uniform sampler2D t; uniform vec2 r, n; uniform vec3 edge, rim; uniform float rimA; uniform int mode;
        void main(){
          if (mode == 2) {
            vec4 c = texture2D(t, (floor(u * n) + 0.5) / n); if (c.a < 0.275) discard;
            gl_FragColor = vec4(c.rgb / c.a, 1.0);
            #include <colorspace_fragment>
            gl_FragColor.rgb = min(vec3(1.0), floor(gl_FragColor.rgb * 7.97 + 0.5) / 7.97);
            return;
          }
          vec4 c = texture2D(t, u); float o = c.a, far = 0.0;
          if (mode == 1) {
            if (c.a < 0.01) discard;
            gl_FragColor = vec4(c.rgb / c.a, c.a);
            #include <colorspace_fragment>
            return;
          }
          for (int i = 0; i < 20; i++) {
            float a = float(i) * 0.3141593; vec2 d = vec2(cos(a), sin(a)) * r;
            o = max(o, max(texture2D(t, u + d).a, texture2D(t, u + d * 0.55).a));
            if (rimA > 0.0) far = max(far, max(texture2D(t, u + d * 2.0).a, texture2D(t, u + d * 2.9).a * 0.55));
          }
          gl_FragColor = vec4(mix(mix(rim, edge, o), c.rgb / max(c.a, 0.001), c.a), max(o, far * rimA));
          #include <colorspace_fragment>
        }`
    }));
    this.quad.frustumCulled = false;
    this.flat = new T.Scene();
    this.flat.add(this.quad);
    this.flatCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.mask = new T.MeshBasicMaterial({ colorWrite: false });
    this.ribbon = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, side: T.DoubleSide, depthWrite: false });
    this.figs = {};
  }
  fig(id) {
    if (this.figs[id]) return this.figs[id];
    const d = window.CUBE_MODELS[id], f = new Figure(d.kind, d.dim, d.joints);
    for (const p of d.parts) f.build(p, d.pal);
    return (this.figs[id] = f);
  }
  put(rt, mode, n) {
    const u = this.quad.material.uniforms;
    u.t.value = rt.texture;
    u.mode.value = mode;
    if (n) u.n.value.set(...n);
    this.gl.setRenderTarget(null);
    this.gl.render(this.flat, this.flatCam);
  }
  /* Model id in its move (or at rest) at ms, turned by yaw. The picture shows the part cut [x, y, w, h] of a frame
     full x full pixels, 60 to a unit, with the ground `ground` pixels above its lower edge; it is W x H pixels. */
  shoot(id, move, ms, yaw, full, ground, cut, W, H, down) {
    const { gl, turn, cam } = this, d = window.CUBE_MODELS[id], f = this.fig(id), m = d.moves && d.moves[move], [x, y, w, h] = cut;
    if (this.shown !== f) {
      if (this.shown) turn.remove(this.shown.root);
      turn.add(f.root);
      this.shown = f;
    }
    // The light, as wide as the figure needs it.
    const size = Math.max(1, full / UNIT / 3.2);
    if (this.size !== size) {
      this.size = size;
      this.key.position.set(-1.6, 5, 4).multiplyScalar(size);
      Object.assign(this.key.shadow.camera, { left: -2 * size, right: 2 * size, top: 2.4 * size, bottom: -2 * size, far: 20 * size });
      this.key.shadow.camera.updateProjectionMatrix();
    }
    Object.assign(cam, { left: (x - full / 2) / UNIT, right: (x + w - full / 2) / UNIT, top: (full / 2 - y) / UNIT, bottom: (full / 2 - y - h) / UNIT });
    cam.updateProjectionMatrix();
    const up = V(0, Math.cos(PITCH), -Math.sin(PITCH)), mid = up.clone().multiplyScalar((full / 2 - ground) / UNIT);
    cam.up.copy(up);
    cam.position.copy(mid).add(V(0, Math.sin(PITCH), Math.cos(PITCH)).multiplyScalar(14));
    cam.lookAt(mid);
    cam.updateMatrixWorld();
    // down: it lies on its back.
    f.root.rotation.z = down ? Math.PI / 2 : 0;
    f.root.position.set(down ? 0.8 : 0, down ? 0.2 : 0, 0);
    turn.rotation.y = -yaw;
    turn.updateMatrixWorld(true);
    // Bone armour that is worn (mail) is there all the time, except before it is put on in the move of that name.
    const pose = t => {
      const p = m ? poseAt(d.rest, m, t) : d.rest;
      f.pose(p);
      // What is held for a move is only there in it.
      f.scroll = /^use_(map|flame|blink)$/.test(move);
      for (const q of d.parts) if (q.use) f.mesh[q.id].visible = q.use.includes(move);
      for (const q of d.parts) if (q.mail) f.mesh[q.id].visible = move !== 'bonearm' || p.bones > 0.5;
    };
    if (d.rest) pose(ms);
    this.fx.draw(m && m.fx, ms, f, pose, () => anchors(f, d.reach));
    const look = this.fx.look, un = this.quad.material.uniforms;
    tint.mix.value = look.tint ? look.tint.mix : 0;
    if (look.tint) {
      tint.lo.value.set(look.tint.lo);
      tint.hi.value.set(look.tint.hi);
    }
    un.rimA.value = look.rim ? look.rim.a : 0;
    un.rim.value.set(look.rim ? look.rim.col : EDGE);
    un.r.value.set((0.95 * PX * UNIT) / w, (0.95 * PX * UNIT) / h);
    if (this.W !== W || this.H !== H) {
      gl.setSize((this.W = W), (this.H = H), false);
      this.rt.setSize(W * SS, H * SS);
    }
    gl.setRenderTarget(null);
    gl.setClearColor(0, 0);
    gl.clear();
    cam.layers.set(0);
    gl.shadowMap.autoUpdate = true;
    this.pass(this.rt, this.scene);
    this.put(this.rt, 0);
    gl.shadowMap.autoUpdate = false;
    if (this.fx.busy) {
      // Light and sparks have no dark edge: a pass of their own, hidden where the figure is in front of them.
      const mats = [material, this.fx.litMat];
      mats.forEach(q => (q.colorWrite = false));
      cam.layers.enable(3);
      this.pass(this.rt, this.scene);
      mats.forEach(q => (q.colorWrite = true));
      this.put(this.rt, 1);
    }
    if (m && m.trail) this.trail(d, f, m, ms, w, h);
    if (this.off) return this.canvas.transferToImageBitmap();
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    c.getContext('2d').drawImage(this.canvas, 0, 0);
    return c;
  }
  pass(rt, scene) {
    this.gl.setRenderTarget(rt);
    this.gl.setClearColor(0, 0);
    this.gl.clear();
    this.gl.render(scene, this.cam);
  }
  // The path a monster's weapon has cut through the air, one hard pixel per pixel of the drawn game.
  trail(d, f, m, ms, w, h) {
    const { joint, a, b, t: [t0, t1] } = m.trail;
    if (ms <= t0 || ms >= t1) return;
    const long = 60, n = 40, pos = [], col = [], idx = [], life = Math.min(1, (t1 - ms) / (t1 - t0 - 40)) ** 1.3;
    const from = Math.max(t0, Math.max(t0, Math.min(ms, t0 + 60) - long) + (ms - t0) * 0.15), B = f.bone[joint];
    const inv = this.turn.matrixWorld.clone().invert();
    for (let i = 0; i <= n; i++) {
      const q = i / n;
      f.pose(poseAt(d.rest, m, from + (Math.min(ms, from + long * 1.4) - from) * q));
      f.root.updateMatrixWorld(true);
      const o = B.localToWorld(V(0, a * PX, 0)).applyMatrix4(inv), u = B.localToWorld(V(0, b * PX, 0)).applyMatrix4(inv), inn = o.clone().lerp(u, (0.25 + 0.75 * q) * 0.8), al = Math.min(1, life * 1.7) * Math.min(1, q * 2.2);
      pos.push(o.x, o.y, o.z, inn.x, inn.y, inn.z);
      col.push(1, 1, 1, al, 0.6, 0.78, 1, al * 0.85);
      if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(col, 4));
    g.setIndex(idx);
    const r = new T.Mesh(g, this.ribbon), turn = new T.Group(), only = new T.Scene();
    turn.rotation.copy(this.turn.rotation);
    turn.add(r);
    only.add(turn);
    f.pose(poseAt(d.rest, m, ms));
    const N = [Math.round(w / 3), Math.round(h / 3)];
    this.small.setSize(...N);
    this.scene.overrideMaterial = this.mask;
    this.cam.layers.set(0);
    this.pass(this.small, this.scene);
    this.scene.overrideMaterial = null;
    this.gl.render(only, this.cam);
    this.put(this.small, 2, N);
    g.dispose();
  }
  // How long one picture takes, in ms, waiting for the card to finish it.
  time(id) {
    const g = this.gl.getContext(), one = () => {
      const t = performance.now();
      this.shoot(id, 'idle', 0, 0.74, 240, 36, [40, 30, 170, 200], 170, 200);
      g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4));
      return performance.now() - t;
    };
    one();
    one();
    return Math.min(one(), one(), one());
  }
}
