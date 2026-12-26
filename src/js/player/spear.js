/* ---------- the Beast tamer's spear (11.8) ----------
   Spear throw flies in one of the four directions, through every foe on the way, and stays where it comes down. RUN.spear
   is where that is: { x, y, dx, dy }, with held: 1 while a companion carries it. Without RUN.spear it is in your hand.
   Until you have it back your hits are weaker (bareMul). You pick it up by walking over it, or your companion stops
   fighting and brings it (a.fetch: 1 on its way there, 2 on its way back). It comes along to the next floor. */
const SPEAR = {
  len: 5,
  mul: () => TUNE('spMul') ?? 1.5,
  // A foe on the very last tile.
  end: () => TUNE('spEnd') ?? 3,
  // Your hits without it.
  bare: () => TUNE('spBare') ?? 2 / 3,
  // When it leaves the hand, and how long it flies per tile (ms).
  rel: 150,
  fly: 28
};
const spearOut = () => !!(RUN && RUN.spear);
const bareMul = () => (spearOut() ? SPEAR.bare() : 1);
const fetcher = () => pets().find(a => a.fetch) || null;
// The tiles it flies over from where you stand. Walls, objects and lava stop it, so it always lands where you can go.
function spearPath(dx, dy) {
  const out = [];
  for (let k = 1; k <= SPEAR.len; k++) {
    const x = P.x + dx * k,
      y = P.y + dy * k,
      i = I(x, y);
    if (!inb(x, y) || solid(i) || tiles[i] === 3 || blockAt(x, y) || dist[i] < 0) break;
    out.push({ x, y });
  }
  return out;
}
const spearDir = i => {
  const x = i % MW,
    y = (i - x) / MW;
  return [Math.sign(x - P.x), Math.sign(y - P.y)];
};
const spearHits = path =>
  path.map(q => monAt(q.x, q.y)).filter(m => m && !m.subdued && !(m.st === 'statue' && !m.awake));
// Is this tile of the path the one that hits harder?
const spearEnd = k => k === SPEAR.len - 1;
// Where to aim first: the direction that does the most, then the way you look.
function spearAim() {
  let best = null,
    bs = -1;
  SIDES.forEach(([dx, dy], fd) => {
    const path = spearPath(dx, dy);
    if (!path.length) return;
    let v = (fd === fdOf(P) ? 0.5 : 0) + path.length / 100;
    path.forEach((q, k) => {
      if (vis[I(q.x, q.y)] && spearHits([q]).length) v += spearEnd(k) ? SPEAR.end() : SPEAR.mul();
    });
    if (v > bs) {
      bs = v;
      best = path[path.length - 1];
    }
  });
  return best && I(best.x, best.y);
}
function throwSpear(t, g) {
  const [dx, dy] = spearDir(I(t.x, t.y)),
    path = spearPath(dx, dy),
    end = path[path.length - 1];
  if (!end) return false;
  faceDir(P, dx, dy);
  beat(SPEAR.rel);
  const t0 = fxT(),
    hit = spearHits(path);
  FX.proj.push({
    x0: P.x + dx * 0.5,
    y0: P.y + dy * 0.5 - 0.25,
    x1: end.x,
    y1: end.y - (dy ? 0 : 0.1),
    t: t0,
    dur: path.length * SPEAR.fly,
    pic: 'spear'
  });
  snd('shoot', P.x, P.y, { pitch: 0.7 });
  RUN.spear = { x: end.x, y: end.y, dx, dy, _t: t0, _at: t0 + path.length * SPEAR.fly };
  path.forEach((q, k) => {
    const m = monAt(q.x, q.y);
    if (!hit.includes(m)) return;
    const last = spearEnd(k);
    aside((k + 1) * SPEAR.fly, () => {
      m.awake = 1;
      if (last) {
        addFloat(m.x, m.y - 0.4, 'full reach!', '#ffd166');
        ring(m.x, m.y, '#ffd166', 1.3, { w: 0.14 });
        shake(5);
      }
      const k2 = last ? SPEAR.end() : SPEAR.mul();
      damageMon(m, Math.max(1, Math.round(roll(atkP() * k2) * dmgMul(m) * g) - m.def), false, 'ability');
      if (last && P.perks.skewer && !m.dead) stunMon(m, 2);
    });
  });
  beat(path.length * SPEAR.fly);
  addBurst(end.x, end.y, '#b8a894', 5);
  log(
    hit.length
      ? `Your spear goes through ${hit.length > 1 ? hit.length + ' foes' : nm(hit[0])}. Until you have it back, your hits are weaker.`
      : 'Your spear flies past everyone and sticks in the floor.',
    hit.length ? 'good' : 'info'
  );
  return true;
}
// The ability while the spear is out: sends the nearest companion for it, or calls it back. Takes no turn.
function orderSpear() {
  const s = RUN.spear,
    a = fetcher();
  if (a && a.fetch === 2) {
    say(`Your ${petN(a)} is already bringing your spear.`);
    return;
  }
  if (a) {
    a.fetch = 0;
    log(`You call your ${petN(a)} back to the fight.`, 'info', SEEN);
    addFloat(a.x, a.y, 'back!', '#c9bcc4');
  } else {
    const b = pets().sort((p, q) => man(p, s) - man(q, s))[0];
    if (!b) {
      say('No companion to fetch your spear. Walk over it to pick it up.');
      return;
    }
    fxStart();
    b.fetch = 1;
    b.stuck = 0;
    allyTgt.delete(b);
    artAnim('sic');
    snd('sic', null, null, { now: 1 });
    addFloat(b.x, b.y, 'fetch!', '#ffd166');
    log(`Your ${petN(b)} leaves the fight to fetch your spear.`, 'good', SEEN);
  }
  RUN.did |= 2;
  saveRun();
  renderUI();
}
function spearBack(a) {
  RUN.spear = null;
  for (const q of RUN.allies || []) q.fetch = 0;
  addFloat(P.x, P.y, 'spear', '#ffd166');
  snd('pickup', P.x, P.y);
  if (a && P.perks.fetch) {
    const k = pAbs().indexOf('spear');
    if (k >= 0) P.cds[k] = 0;
  }
  log(a ? `Your ${petN(a)} brings your spear back.` : 'You pull your spear out of the floor.', 'good', SEEN);
}
// One step on the shortest way that is free, round foes and friends (allyGo waits behind them for its turn to bite).
function fetchGo(a, to) {
  const from = new Map([[I(a.x, a.y), -1]]),
    q = [I(a.x, a.y)];
  for (let h = 0; h < q.length; h++) {
    const i = q[h],
      x = i % MW,
      y = (i - x) / MW;
    if (man({ x, y }, to) <= 1) {
      let j = i;
      while (from.get(j) !== q[0] && from.get(j) >= 0) j = from.get(j);
      a.face = j % MW < a.x ? -1 : j % MW > a.x ? 1 : a.face;
      a.x = j % MW;
      a.y = (j - a.x) / MW;
      return;
    }
    for (const [dx, dy] of DIRS) {
      const j = I(x + dx, y + dy);
      if (from.has(j) || (x + dx === P.x && y + dy === P.y) || !allyPass(a, x + dx, y + dy)) continue;
      from.set(j, i);
      q.push(j);
    }
  }
  allyGo(a, to, false);
}
// A companion's turn while it fetches. False: it cannot, and fights on.
function fetchAct(a) {
  const s = RUN.spear;
  if (!s || (a.fetch === 2 && !s.held)) {
    a.fetch = 0;
    return false;
  }
  for (let n = P.perks.fetch ? 2 : 1; n > 0; n--) {
    const to = a.fetch === 2 ? P : s,
      x = a.x,
      y = a.y;
    if (man(a, to) > 1) fetchGo(a, to);
    a.stuck = a.x === x && a.y === y && man(a, to) > 1 ? (a.stuck | 0) + 1 : 0;
    if (a.fetch === 2) {
      s.x = a.x;
      s.y = a.y;
    }
    if (man(a, to) <= 1) {
      if (a.fetch === 2) {
        spearBack(a);
        return true;
      }
      a.fetch = 2;
      s.held = 1;
      s.x = a.x;
      s.y = a.y;
      addFloat(a.x, a.y, 'got it', '#ffd166');
    }
  }
  if (a.fetch === 1 && a.stuck >= 5) {
    a.fetch = 0;
    log(`Your ${petN(a)} cannot get to your spear.`, 'bad');
  }
  return true;
}
// Before and after the others move: whoever carried it is gone, something was pushed onto it, or you stand on it.
function spearTurn() {
  const s = RUN.spear;
  if (!s) return;
  if (s.held && !pets().some(a => a.fetch === 2)) {
    s.held = 0;
    log('Your spear drops to the floor.', 'bad', SEEN);
  }
  if (s.held) return;
  if (solid(I(s.x, s.y)) || tiles[I(s.x, s.y)] === 3 || blockAt(s.x, s.y)) {
    const D = bfs(P.x, P.y, 60, true);
    let best = null;
    for (let y = s.y - 3; y <= s.y + 3; y++)
      for (let x = s.x - 3; x <= s.x + 3; x++)
        if (inb(x, y) && D[I(x, y)] >= 0 && (!best || man({ x, y }, s) < man(best, s))) best = { x, y };
    Object.assign(s, best || { x: P.x, y: P.y });
  }
  if (s.x === P.x && s.y === P.y) spearBack();
}
// A new floor: it comes along.
function spearHome() {
  RUN.spear = null;
  for (const a of RUN.allies || []) a.fetch = 0;
}
// ---------- its looks ----------
// The spear lying along x with its point at (x, 0), as long as in the tamer's hand (in blocks of the cube figures).
const SPEAR_CUBES = [
  ['#14101b', -34, -2.5, 28, 5],
  ['#14101b', -9, -3.5, 7, 7],
  ['#14101b', -3, -1.5, 4, 3],
  ['#7d5230', -33, -1.5, 25, 3],
  ['#a3603a', -33, -1.5, 25, 1],
  ['#fcce56', -11, -1.5, 3, 3],
  ['#87899f', -8, -2.5, 5, 5],
  ['#e7e0dd', -8, -2.5, 5, 2.5],
  ['#f7f3e8', -3, -0.5, 3, 1]
];
function spearPic(x) {
  const u = TS / 30;
  for (const [c, a, b, w, h] of SPEAR_CUBES) {
    cx.fillStyle = c;
    cx.fillRect(x + a * u, b * u, w * u, h * u);
  }
}
// In the floor, leaning the way it came, or on the back of the companion that brings it. It glints so you find it.
function drawSpear(t, ox, oy) {
  const s = RUN.spear;
  if (!s || t < s._at || !seen[I(s.x, s.y)]) return;
  const a = s.held && pets().find(q => q.fetch === 2);
  if (a) return;
  const px = ox + (s.x + 0.5) * TS,
    py = oy + (s.y + 0.72) * TS,
    lean = s.dx ? -s.dx * 0.42 : 0.2,
    glow = reduced ? 0.6 : 0.6 + 0.4 * Math.sin(t / 260),
    // It still shakes from the blow.
    q = (t - s._at) / 260,
    wob = q < 1 && !reduced ? Math.sin(q * 22) * 0.16 * (1 - q) : 0;
  cx.save();
  cx.globalAlpha = show[I(s.x, s.y)] ? 1 : 0.55;
  cx.strokeStyle = `rgba(255,209,102,${0.35 + 0.4 * glow})`;
  cx.lineWidth = Math.max(1.5, TS * 0.05);
  cx.beginPath();
  cx.ellipse(px, py, TS * 0.36, TS * 0.17, 0, 0, 6.3);
  cx.stroke();
  cx.fillStyle = 'rgba(0,0,0,.35)';
  cx.beginPath();
  cx.ellipse(px, py, TS * 0.13, TS * 0.06, 0, 0, 6.3);
  cx.fill();
  cx.beginPath();
  cx.rect(px - TS * 1.5, py - TS * 1.6, TS * 3, TS * 1.6);
  cx.clip();
  cx.translate(px, py);
  cx.rotate(Math.PI / 2 + lean + wob);
  spearPic(TS * 0.12);
  cx.restore();
}
// Across the companion a, drawn at (px, py): its tile's corner.
function heldSpear(a, px, py) {
  if (a.fetch !== 2) return;
  cx.save();
  cx.translate(px + TS * 0.5, py + TS * 0.42);
  cx.rotate(-0.22);
  if (a.face < 0) cx.scale(-1, 1);
  spearPic(TS * 0.58);
  cx.restore();
}
