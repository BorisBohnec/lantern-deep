/* ---------- messages on the map ---------- */
// There is no message box (11.9): what matters shows on the map for a moment, at most NEWS_MAX lines, and everything
// can be read again in the log (openLog). Lines come from log() and toast().
const NEWS_MAX = 2;
let newsL = [],
  newsRun = null,
  newsAt = 0;
function newsClear() {
  for (const n of newsL) n.el.remove();
  newsL = [];
}
function news(t, c) {
  if (newsRun !== RUN) newsClear();
  newsRun = RUN;
  const left = clamp(1600 + 45 * t.length, 2600, 6500),
    was = newsL.find(n => n.t === t);
  if (was) {
    was.left = left;
    return;
  }
  const el = document.createElement('li');
  el.textContent = t;
  if (c) el.className = c;
  $('#news').append(el);
  newsL.push({ t, el, left });
  while (newsL.length > NEWS_MAX) newsL.shift().el.remove();
}
// Every animation frame. Time stands still while a window is open, so nothing is missed behind it.
function newsTick() {
  const t = performance.now(),
    dt = Math.min(100, t - newsAt);
  newsAt = t;
  if (modal) return;
  if (newsL.length && newsRun !== RUN) newsClear();
  newsL = newsL.filter(n => {
    n.left -= dt;
    n.el.classList.toggle('out', n.left < 350);
    if (n.left <= 0) n.el.remove();
    return n.left > 0;
  });
  if (t - clearAt > 100) {
    clearAt = t;
    keepClear(t);
  }
}
// ---------- nothing written over the fight ----------
// Boxes on the map go to its top or bottom edge, whichever hides less of the figures and the marked ground. If one
// still lies over somebody it turns see-through (.thin). [id, the edge it prefers]; earlier ones choose first.
const BOXES = [
  ['aimbar', 'bottom'],
  ['hover', 'top'],
  ['coach', 'bottom'],
  ['banner', 'top'],
  ['news', 'bottom']
];
const boxAt = {};
let clearAt = 0;
const hits = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
// What must stay in sight: [left, top, right, bottom, how much it counts].
function inSightBoxes() {
  const out = [],
    add = (x, y, up, w) =>
      out.push([OX + x * TS, OY + (y - up) * TS, OX + (x + 1) * TS, OY + (y + 1) * TS, w]);
  if (!RUN || !P) return out;
  add(P._dx ?? P.x, P._dy ?? P.y, 0.5, 2);
  for (const m of RUN.mons)
    if (!m.dead && show[I(m.x, m.y)])
      add(m._dx ?? m.x, m._dy ?? m.y, 0.5 * ((MON[m.t] || {}).sc || 1), m.awake ? 3 : 1);
  for (const w of RUN.warn || []) if (show[I(w.x, w.y)]) add(w.x, w.y, 0, 0.5);
  return out;
}
function keepClear(t) {
  const W = stage.clientWidth,
    H = stage.clientHeight,
    see = inSightBoxes(),
    placed = ['bossbar', 'zoom', 'tip'].map($id).filter(Boolean).map(boxOf);
  for (const [id, first] of BOXES) {
    const el = document.getElementById(id);
    if (!el || el.hidden || !el.childNodes.length || !el.offsetHeight) {
      delete boxAt[id];
      continue;
    }
    const [x0, , x1] = boxOf(el),
      h = el.offsetHeight,
      spot = side => {
        let y = side === 'top' ? 10 : H - 12 - h;
        for (let k = 0; k <= placed.length; k++) {
          const q = placed.find(p => hits(p, [x0, y - 5, x1, y + h + 5]));
          if (!q) break;
          y = side === 'top' ? q[3] + 6 : q[1] - 6 - h;
        }
        const b = [x0, y, x1, y + h];
        // Off the map is worst of all.
        const n = (y < 0 || y + h > H ? 50 : 0) + see.reduce((s, q) => s + (hits(q, b) ? q[4] : 0), 0);
        return { side, y, b, n };
      },
      other = first === 'top' ? 'bottom' : 'top',
      was = boxAt[id];
    let q = spot(was ? was.side : first);
    if (q.n) {
      const o = spot(q.side === first ? other : first);
      // It does not hop about: only for something clearly better, and not twice in a moment.
      if (!was || (o.n < q.n - 1 && t - was.t > 1200)) if (o.n < q.n) q = o;
    }
    boxAt[id] = { side: q.side, t: was && was.side === q.side ? was.t : t };
    // Held to the edge it sits at, so a new line in it does not make it jump.
    el.style.top = q.side === 'top' ? Math.round(q.y) + 'px' : 'auto';
    el.style.bottom = q.side === 'top' ? 'auto' : Math.round(H - q.y - h) + 'px';
    el.classList.toggle('thin', q.n > 0);
    placed.push(q.b);
  }
}
function $id(id) {
  const el = document.getElementById(id);
  return el && !el.hidden && el.offsetHeight ? el : null;
}
// Where an element is on the map, whatever its animation is doing.
function boxOf(el) {
  const w = el.offsetWidth,
    mid = getComputedStyle(el).left !== 'auto' && /^(bossbar|tip|aimbar|coach|banner|news)$/.test(el.id),
    x = el.offsetLeft - (mid ? w / 2 : 0);
  return [x, el.offsetTop, x + w, el.offsetTop + el.offsetHeight];
}
