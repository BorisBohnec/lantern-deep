const $ = s => document.querySelector(s);
// Open the game with #ldtest in the address to expose internals to the test bot (see boot.js).
const TESTMODE = location.hash === '#ldtest';
const MW = 48,
  MH = 30,
  DIRS = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0]
  ];
// RC is for looks only. R is for the rules: while a player action resolves it draws from the run's own
// seeded sequence (core/replay.js), so a recorded run plays out the same again.
let rpDeep = 0;
const RC = Math.random;
const R = () => {
    const r = rpDeep && RUN && RUN.rp;
    if (!r) return RC();
    r.s = (r.s + 0x6d2b79f5) >>> 0;
    let t = r.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  },
  ri = (a, b) => a + Math.floor(R() * (b - a + 1)),
  pick = a => a[Math.floor(R() * a.length)];
const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(R() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
};
const I = (x, y) => y * MW + x,
  inb = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH;
const man = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y),
  cheb = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)),
  clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const cap = s => s[0].toUpperCase() + s.slice(1),
  pct = v => Math.round(v * 100) + '%';
// Presentation clock (7.6). Every effect time (FX, flashes, bumps) and draw() run on it. It follows
// real time, except that a hit stop (vStops, queued by hitStop() in render/juice.js) holds it still
// for a few ms. Only pictures read it: game rules, turns and input never wait on it.
// vFast (7.6.1): after a new action cuts a hit stop short, the clock runs 2.5x until it has caught
// up with real time, so pictures speed through what is left instead of jumping.
let vR = performance.now(),
  vT = vR,
  vFast = 0;
const vStops = [];
function now() {
  const r = performance.now();
  let d = Math.min(200, r - vR);
  vR = r;
  const lag = r - vT;
  if (vFast && lag <= d) vFast = 0;
  // Catching up: 2.5x after a new action cut a stop short; otherwise a gentle 1.25x once no stop is
  // pending, so the clock is back on real time by the next keypress.
  if (lag > d && (vFast || !vStops.length)) d = Math.min(d * (vFast ? 2.5 : 1.25), lag);
  while (d > 0) {
    const s = vStops[0];
    if (!s) {
      vT += d;
      break;
    }
    if (vT < s.at) {
      const g = Math.min(d, s.at - vT);
      vT += g;
      d -= g;
      continue;
    }
    const u = Math.min(d, s.left);
    s.left -= u;
    d -= u;
    if (s.left <= 0) vStops.shift();
  }
  return vT;
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Walk speed (Settings, saved per device as ld_walk): ms per click-to-walk step and per held-move
// step. Its own choice, never tied to reduced motion, which only turns animation off.
const WALK_MS = { slow: [130, 190], normal: [80, 125], fast: [40, 70] };
let walkPref = 'normal';
try {
  const w = localStorage.getItem('ld_walk');
  if (WALK_MS[w]) walkPref = w;
} catch (e) {}
const walkMs = () => WALK_MS[walkPref][0];
const holdMs = () => WALK_MS[walkPref][1];
const coarseQ = matchMedia('(pointer:coarse)');
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
