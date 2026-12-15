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
const R = Math.random,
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
  now = () => performance.now(),
  pct = v => Math.round(v * 100) + '%';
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
