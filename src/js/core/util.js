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
const coarseQ = matchMedia('(pointer:coarse)');
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
