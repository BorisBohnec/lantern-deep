// Torches on the walls and the shadows they throw. Looks only: nothing in the rules reads this.
// Torches hang on the wall above a room, one every few tiles, always in the same places on the same floor. The Crypt
// (floors 1 to 3) has torches; in the Forge (7 to 9) hearths burn in the walls instead (hearthAt, tileTex).
let torchesOn = true,
  torchList = [],
  torchKey = null,
  hearths = new Set();
const TORCH_R = 4.2;
function torches() {
  const bi = bioNow();
  if (!torchesOn || (bi === 0 ? RUN.mode !== 'normal' : bi !== 2 || !cubeArea(2))) {
    torchKey = null;
    hearths = new Set();
    return (torchList = []);
  }
  const key = `${RUN.floor},${RUN.inLair | 0},${RUN.savedAt},${(RUN.rooms || []).length}`;
  if (torchKey === key) return torchList;
  torchKey = key;
  torchList = [];
  hearths = new Set();
  if (bi === 2) {
    buildHearths();
    return torchList;
  }
  for (const r of RUN.rooms || [])
    for (let x = r.x + 1 + ((r.x + r.y) & 1), n = 0; x < r.x + r.w - 1; x++) {
      const y = r.y - 1;
      if (n > 0 && x - n < 5) continue;
      if (!inb(x, y) || tiles[I(x, y)] !== 0 || !inb(x, y + 1) || solid(I(x, y + 1)) || blockAt(x, y + 1))
        continue;
      n = x;
      torchList.push({ x, y, lit: litFrom(x, y) });
    }
  return torchList;
}
// The tiles a fire in the wall at (x, y) shines on.
function litFrom(x, y) {
  const lit = [];
  for (let ly = y; ly <= y + 5; ly++)
    for (let lx = x - 5; lx <= x + 5; lx++)
      if (inb(lx, ly) && (solid(I(lx, ly)) ? ly === y : los(x, y + 1, lx, ly))) lit.push([lx, ly]);
  return lit;
}
// Hearths: in walls with a room below them (three tiles wide and two deep, so not in corridors), at least six apart.
function buildHearths() {
  const open = (x, y) => inb(x, y) && tiles[I(x, y)] === 1;
  for (let y = 0; y < MH - 2; y++)
    for (let x = 1; x < MW - 1; x++) {
      if (tiles[I(x, y)] !== 0 || tiles[I(x - 1, y)] !== 0 || tiles[I(x + 1, y)] !== 0) continue;
      if (![-1, 0, 1].every(d => open(x + d, y + 1) && open(x + d, y + 2))) continue;
      if (torchList.some(o => Math.abs(o.x - x) + Math.abs(o.y - y) < 6)) continue;
      hearths.add(I(x, y));
      torchList.push({ x, y, hearth: 1, lit: litFrom(x, y) });
    }
}
const hearthAt = i => hearths.has(i);
const flick = (o, t) =>
  reduced ? 1 : 1 + 0.07 * Math.sin(t / 90 + o.x * 3) + 0.05 * Math.sin(t / 37 + o.y * 5);
// One torch's pool on the tiles you can see, 11 x 6 tiles with the torch in the middle of the top row. Kept until the
// view changes: cutting it out anew in every frame is dear.
function poolPic(o) {
  let key = TS + ',' + DPR;
  // A hearth lights only the faces of walls, not the tops of walls seen from the other side.
  const on = ([x, y]) =>
    show[I(x, y)] && !(o.hearth && solid(I(x, y)) && (solid(I(x, y + 1)) || !show[I(x, y + 1)]));
  for (const q of o.lit) key += on(q) ? 1 : 0;
  if (o.key === key) return o.pic;
  o.key = key;
  const c = (o.pic = o.pic || document.createElement('canvas')),
    s = Math.round(TS * DPR);
  c.width = 11 * s;
  c.height = 6 * s;
  const x = c.getContext('2d'),
    r = TORCH_R * s,
    g = x.createRadialGradient(5.5 * s, 0.9 * s, 0, 5.5 * s, 0.9 * s, r);
  g.addColorStop(0, 'rgba(255,170,80,.48)');
  g.addColorStop(0.35, 'rgba(255,130,50,.23)');
  g.addColorStop(1, 'rgba(255,110,40,0)');
  x.fillStyle = g;
  for (const q of o.lit) if (on(q)) x.fillRect((q[0] - o.x + 5) * s, (q[1] - o.y) * s, s, s);
  return c;
}
// Pools of torchlight on what you can see, over a slightly darker room.
function drawTorchlight(t, ox, oy) {
  const L = torches().filter(o =>
    o.lit.some(([x, y]) => show[I(x, y)] && !(o.hearth && solid(I(x, y))))
  );
  if (!L.length) return;
  cx.save();
  for (const o of L) {
    cx.globalCompositeOperation = 'lighter';
    cx.globalAlpha = Math.min(1, 0.88 * flick(o, t));
    cx.drawImage(poolPic(o), ox + (o.x - 5) * TS, oy + o.y * TS, 11 * TS, 6 * TS);
    cx.globalAlpha = 1;
    cx.globalCompositeOperation = 'source-over';
    if (show[I(o.x, o.y)] && !o.hearth) drawTorch(o, t, ox, oy);
  }
  cx.restore();
}
function drawTorch(o, t, ox, oy) {
  if (cubeProp('torch', ox + o.x * TS, oy + (o.y + 0.36) * TS, t + o.x * 170, false, 1)) return;
  const u = TS / 16,
    x = ox + (o.x + 0.5) * TS,
    y = oy + (o.y + 0.42) * TS,
    k = reduced ? 0 : ((t / 110 + o.x * 2) | 0) % 3,
    box = (c, a, b, w, h) => {
      cx.fillStyle = c;
      cx.fillRect(Math.round(x + a * u), Math.round(y + b * u), Math.ceil(w * u), Math.ceil(h * u));
    };
  box('#14101b', -1.5, 1, 3, 7);
  box('#7a4a2c', -1, 1, 2, 6);
  box('#87899f', -2, 1, 4, 1.5);
  box('#d8451f', -2, -2, 4, 3);
  box('#ff8a3d', -1.5 + (k === 1 ? 0.5 : 0), -4, 3, 4);
  box('#ffd166', -1, -3, 2, 3.5);
  box('#ff8a3d', k - 1.5, -5.5, 1, 1.5);
}
// The figure's outline in 64 pixels, kept.
const shades = new Map();
function shadePic(name, k) {
  const key = name + k;
  let c = shades.get(key);
  if (c) return c;
  if (shades.size > 500) shades.clear();
  c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d'),
    A = HART[name];
  putFrame(x, heroArt(name).img, A, k, 0, 0, 64);
  x.globalCompositeOperation = 'source-in';
  x.fillStyle = '#05030a';
  x.fillRect(0, 0, 64, 64);
  shades.set(key, c);
  return c;
}
// Throws e's shadow away from the nearest torches, and a foe's away from your lantern.
function castShadows(t, ox, oy) {
  const L = torches();
  if (!L.length) return;
  for (const e of [...RUN.mons, ...(RUN.allies || []), P]) {
    if (e.dead || (e !== P && (!show[I(e.x, e.y)] || budding(e))) || (e === P && hidP())) continue;
    const n = artName(e);
    if (!HART[n] || !heroArt(n)) continue;
    const at = [];
    for (const o of L) {
      const d = Math.hypot(e._dx - o.x, e._dy - o.y);
      if (d < TORCH_R + 0.6 && o.lit.some(([x, y]) => x === e.x && y === e.y))
        at.push([e._dx - o.x, e._dy - o.y, d, (1 - d / (TORCH_R + 0.8)) * 0.6 * flick(o, t)]);
    }
    if (e !== P) {
      const d = Math.hypot(e._dx - P._dx, e._dy - P._dy);
      if (d < 5) at.push([e._dx - P._dx, e._dy - P._dy, d, (1 - d / 5) * 0.32]);
    }
    at.sort((a, b) => b[3] - a[3]);
    const A = HART[n],
      c = at.length && shadePic(n, artFrame(e, t)),
      H = TS * A.size,
      left = !A.dirs && e.face < 0;
    for (const [dx, dy, d, a] of at.slice(0, 2)) {
      if (a <= 0.03 || d < 0.1) continue;
      // The floor is seen from above and in front: a shadow that falls up or down the screen is shorter.
      const len = Math.min(0.95, 0.35 + d * 0.16),
        ux = (dx / d) * len,
        uy = (dy / d) * len * 0.75,
        wide = 0.45 + 0.5 * Math.abs(dy / d),
        tilt = -(dx / d) * (dy < 0 ? -1 : 1) * 0.28;
      cx.save();
      cx.globalAlpha = a;
      cx.imageSmoothingEnabled = true;
      cx.translate(ox + (e._dx + 0.5) * TS, oy + (e._dy + 0.88) * TS);
      cx.transform(left ? -wide : wide, left ? -tilt : tilt, -ux, -uy, 0, 0);
      cx.drawImage(c, -H / 2, -H * (1 + (A.lift || 0)), H, H);
      cx.restore();
    }
  }
}
