// What the rules of facing (combat/facing.js) look like on the floor.
const sightKept = new WeakMap();
// The tiles a foe can see, as far as you can see them too.
function sightTiles(m) {
  const key = `${RUN.turn},${m.x},${m.y},${fdOf(m)},${P.x},${P.y}`;
  let s = sightKept.get(m);
  if (s && s.key === key) return s;
  const r = viewR(),
    a = [];
  for (let y = m.y - r; y <= m.y + r; y++)
    for (let x = m.x - r; x <= m.x + r; x++) {
      const q = { x, y };
      if (
        inb(x, y) &&
        vis[I(x, y)] &&
        !solid(I(x, y)) &&
        crow(m, q) &&
        crow(m, q) <= r &&
        inFront(m, q) &&
        los(x, y, m.x, m.y)
      )
        a.push(q);
    }
  sightKept.set(m, (s = { key, a }));
  return s;
}
const unaware = m =>
  !m.dead && !m.awake && !MON[m.t].boss && !m.dummy && (m.st || 'sleep') !== 'sleep' && m.st !== 'statue';
// Collected while the floor is drawn, painted over the figures (drawWonders).
let wonders = [];
const drawWonder = m => m.spot > 0 && wonders.push(m);
// A question mark over a foe that thinks it saw you, filling up until it is sure.
function drawWonders(t) {
  for (const m of wonders) {
    const x = OX + (m._dx + 0.5) * TS,
      y = OY + (m._dy - Math.max(0, figTop(artName(m), 1)) - 0.12) * TS,
      n = FACEK.sure(),
      w = TS * 0.16;
    cx.font = `700 ${Math.round(TS * 0.5)}px Rubik,system-ui,sans-serif`;
    cx.textAlign = 'center';
    cx.textBaseline = 'alphabetic';
    cx.lineWidth = Math.max(2, TS * 0.1);
    cx.strokeStyle = '#14101b';
    cx.fillStyle = m.spot >= n - 1 ? '#ff8a4a' : '#ffd166';
    cx.strokeText('?', x, y - TS * 0.12);
    cx.fillText('?', x, y - TS * 0.12);
    for (let i = 0; i < n; i++) {
      cx.fillStyle = '#14101b';
      cx.fillRect(x + (i - n / 2) * w - 1, y - TS * 0.05 - 1, w, TS * 0.1 + 2);
      cx.fillStyle = i < m.spot ? '#ff8a4a' : '#5a4f63';
      cx.fillRect(x + (i - n / 2) * w, y - TS * 0.05, w - 2, TS * 0.1);
    }
  }
  wonders = [];
}
function drawSight(t, ox, oy) {
  if (RUN.mode === 'arena') return;
  const eight = cubeCrypt(bioNow()) && !!CUBE_ART.tiles;
  for (const m of RUN.mons) {
    if (!vis[I(m.x, m.y)] || !unaware(m)) continue;
    const r = viewR(),
      hot = m.spot > 0;
    drawWonder(m);
    for (const q of sightTiles(m).a) {
      cx.fillStyle = `rgba(${hot ? '255,120,70' : '255,196,84'},${(hot ? 0.26 : 0.17) - (0.1 * crow(m, q)) / r})`;
      if (!eight) {
        cx.fillRect(ox + q.x * TS, oy + q.y * TS, TS, TS);
        continue;
      }
      // Eight-sided like the slabs of the Crypt.
      const x = ox + q.x * TS,
        y = oy + q.y * TS,
        c = (TS * 9) / 32;
      cx.beginPath();
      cx.moveTo(x + c, y);
      cx.lineTo(x + TS - c, y);
      cx.lineTo(x + TS, y + c);
      cx.lineTo(x + TS, y + TS - c);
      cx.lineTo(x + TS - c, y + TS);
      cx.lineTo(x + c, y + TS);
      cx.lineTo(x, y + TS - c);
      cx.lineTo(x, y + c);
      cx.fill();
    }
  }
}
// A small arrow on the floor at the feet, on the side the figure looks to.
function drawFacing(e, px, py) {
  const [dx, dy] = FDS[fdOf(e)],
    n = Math.hypot(dx, dy),
    sx = dx / n,
    sy = dy / n,
    x = px + TS * (0.5 + sx * 0.47),
    y = py + TS * (0.86 + (sy < 0 ? -0.2 : sy * 0.19)),
    a = TS * 0.1,
    b = TS * (0.09 + 0.04 * Math.abs(sy));
  cx.beginPath();
  cx.moveTo(x + sx * a * 1.3, y + sy * a);
  cx.lineTo(x - sx * a * 0.4 - sy * b, y - sy * a * 0.5 - sx * b);
  cx.lineTo(x - sx * a * 0.4 + sy * b, y - sy * a * 0.5 + sx * b);
  cx.closePath();
  cx.lineWidth = Math.max(2, TS * 0.05);
  cx.strokeStyle = 'rgba(12,7,18,.85)';
  cx.stroke();
  cx.fillStyle = e === P ? '#ffd9a8' : e.awake ? (e.ai === 'search' ? '#ffd166' : '#ff6b6b') : '#d8cbe0';
  cx.fill();
}
// A dagger over a foe in reach that is off guard.
function drawBackMark(m, t) {
  if (m.dead || man(m, P) !== 1 || !vis[I(m.x, m.y)] || !backstabs(m)) return;
  const u = Math.max(1, TS / 18),
    x = OX + (m._dx + 0.5) * TS,
    y = OY + (m._dy - Math.max(0, figTop(artName(m), 1)) - 0.3) * TS + (reduced ? 0 : Math.sin(t / 150) * u);
  for (const [c, a, b, w, h] of [
    ['#14101b', -2.5, -7, 5, 13],
    ['#d23c7a', -0.5, -6, 1, 3],
    ['#ffcf5a', -1.5, -3, 3, 1],
    ['#fff', -0.5, -2, 1, 7]
  ]) {
    cx.fillStyle = c;
    cx.fillRect(x + a * u, y + b * u, w * u, h * u);
  }
}
// The Warden's gaze: his eyes gather light, a beam runs to you, and an eye over your head is open and red while
// you look into it, shut and green while you look away. Then it strikes.
function drawGaze(t) {
  const eye = m => [
      OX + (m._dx + 0.5) * TS,
      OY + (m._dy - Math.max(0, figTop(artName(m), MON[m.t].sc)) * 0.72 + 0.1) * TS
    ],
    beam = (m, col, w, a) => {
      const [x, y] = eye(m);
      cx.globalAlpha = a;
      cx.strokeStyle = col;
      cx.lineWidth = w;
      cx.beginPath();
      cx.moveTo(x, y);
      cx.lineTo(OX + (P._dx + 0.5) * TS, OY + (P._dy + 0.25) * TS);
      cx.stroke();
      cx.globalAlpha = 1;
    },
    glow = (m, r, a) => {
      const [x, y] = eye(m),
        g = cx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(235,250,255,${a})`);
      g.addColorStop(0.3, `rgba(120,215,255,${a * 0.7})`);
      g.addColorStop(1, 'rgba(90,170,255,0)');
      cx.fillStyle = g;
      cx.fillRect(x - r, y - r, 2 * r, 2 * r);
    };
  const f = FX.gaze;
  if (f) {
    const q = (t - f.t) / 380;
    if (q >= 1) FX.gaze = null;
    else if (q >= 0) {
      glow(f.m, TS * (1.2 + 2 * q), 1 - q);
      beam(f.m, f.hit ? '#e8fbff' : '#7fd3ff', TS * (f.hit ? 0.34 : 0.12) * (1 - q), 0.9 * (1 - q));
    }
  }
  const m = gazer();
  if (!m || !vis[I(m.x, m.y)]) return;
  const n = gazeLeft(m),
    on = gazeOn(m),
    pz = reduced ? 0.8 : 0.65 + 0.35 * Math.sin(t / (n > 1 ? 170 : 70));
  glow(m, TS * (n > 1 ? 0.9 : 1.4), pz);
  cx.setLineDash([TS * 0.14, TS * 0.12]);
  beam(m, on ? '#ff7a7a' : '#7fe0b0', Math.max(1.5, TS * 0.06), on ? 0.85 : 0.35);
  cx.setLineDash([]);
  const [ex, ey] = eye(m);
  txt(String(n), ex, ey - TS * 0.62, '#dff6ff', Math.max(14, TS * 0.5));
  // The eye over your head.
  const x = OX + (P._dx + 0.5) * TS,
    y = OY + (P._dy - Math.max(0, figTop(artName(P), 1)) - 0.34) * TS,
    w = TS * 0.3;
  cx.beginPath();
  cx.moveTo(x - w, y);
  cx.quadraticCurveTo(x, y + (on ? -w * 1.1 : w * 0.9), x + w, y);
  if (on) cx.quadraticCurveTo(x, y + w * 1.1, x - w, y);
  cx.lineWidth = Math.max(4, TS * 0.15);
  cx.lineCap = 'round';
  cx.strokeStyle = '#14101b';
  cx.stroke();
  cx.lineWidth = Math.max(2, TS * 0.07);
  cx.strokeStyle = on ? '#ff7a7a' : '#7fe0b0';
  if (on) {
    cx.fillStyle = '#fff';
    cx.fill();
  }
  cx.stroke();
  cx.lineCap = 'butt';
  if (on) {
    cx.fillStyle = '#c4213a';
    cx.beginPath();
    cx.arc(x, y, w * 0.36, 0, 6.3);
    cx.fill();
  }
}
