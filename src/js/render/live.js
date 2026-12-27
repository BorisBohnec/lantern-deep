// Figures drawn from their cube models by the player's graphics card (live/engine.js, made from tools/live), each frame
// once, when it is first wanted, at exactly the size it is shown. Without a graphics card the photographs in cubes/ serve.
let camera = null;
const getScript = src =>
  new Promise((ok, no) => {
    const el = document.createElement('script');
    el.onload = () => (el.remove(), ok());
    el.onerror = () => (el.remove(), no(Error('could not load ' + src)));
    el.src = src;
    document.head.append(el);
  });
let liveTries = 3;
async function liveStart() {
  if (!window.WebGL2RenderingContext || !liveTries--) return false;
  // The rest of the game has to be read first (liveMore).
  await null;
  if (!window.cubeCamera) await Promise.all((window.CUBE_LIVE || []).map(getScript));
  // The portable file has no photographs, so it draws without a graphics card too.
  const must = window.LIVE3D || !window.CUBE_LIVE,
    cam = window.cubeCamera && window.CUBE_MODELS && window.cubeCamera(must);
  if (!cam || (!must && cam.time('knight') > 40)) return false;
  cam.canvas.addEventListener('webglcontextlost', liveLost);
  camera = cam;
  liveMore(true);
  return true;
}
const liveTry = () =>
  liveStart().catch(e => {
    console.warn(e.message);
    return false;
  });
// Whether figures are drawn (true) or photographs (false). Sheets wait for it.
let liveReady = liveTry();
// The graphics card dropped the game (a driver update, a laptop waking up): everything is asked for anew.
function liveLost() {
  camera = null;
  liveMore(false);
  liveReady = liveTry();
  campDrop();
  for (const n in artCache) {
    const c = artCache[n];
    if (!c.due || !c.img || !c.img.cell) continue;
    c.img.free();
    c.first.free();
    sheets.splice(sheets.indexOf(c.due), 1);
    delete artCache[n];
  }
}
// Moves only the graphics card has: pushing and using items (tools/live/use.js), the Dancer's way to the front (dancer.js), a frame about every MORE_MS. They come
// after the photographed frames of each view, so without a card the sheets fit again.
const MORE_MS = 30,
  ENTER_MS = 40;
function liveMore(on) {
  shades.clear();
  for (const k in HART) {
    const A = HART[k],
      moves = A.id && CLASSES[plainName(k.replace(/_s$/, ''))] && window.CUBE_MODELS[A.id].moves;
    if (!moves) continue;
    if (A.was) Object.assign(A, A.was);
    A.was = A.shows = null;
    if (!on) continue;
    A.was = { dirs: A.dirs, anims: A.anims, T: A.T };
    let n = A.dirs[1];
    const anims = { ...A.anims },
      T = { ...A.T };
    A.more = n;
    for (const id in moves) {
      if (!/^(use_|push|shove|spear|enter)/.test(id)) continue;
      const m = moves[id],
        c = id === 'push' ? 16 : Math.max(3, Math.round(m.len / (id === 'enter' ? ENTER_MS : MORE_MS)));
      anims[id] = Array.from({ length: c }, (_, i) => n + i);
      T[id] = anims[id].map((_, i) => ((i + 1) * m.len) / c);
      n += c;
    }
    Object.assign(A, { anims, T, dirs: [0, n, 2 * n, 3 * n] });
  }
}
// What frame f of figure A shows: [move, ms].
function liveMoves(A) {
  if (A.shows) return A.shows;
  const out = [],
    moves = window.CUBE_MODELS[A.id].moves;
  for (const [n, L] of Object.entries({ idle: A.idle, walk: A.walk || [], ...A.anims }))
    L.forEach((f, i) => {
      const m = moves[n]; // a skull has none
      out[f] = [n, !m ? 0 : m.loop ? (i * m.len) / L.length : (A.T[n][i] + (A.T[n][i - 1] || 0)) / 2];
    });
  return (A.shows = out);
}
// The frames that are there are kept, the ones not used for longest go when there are too many.
const LIVE_MAX = 220e6,
  LIVE_YAW = [0.74, 1.5, -1, 2.4],
  liveAll = new Set();
let liveBytes = 0,
  liveUse = 0,
  liveMade = 0;
function liveDrop(sheet, k) {
  const c = sheet.cells.get(k);
  sheet.cells.delete(k);
  liveBytes -= c.width * c.height * 4;
  if (c.close) c.close();
}
function liveTrim() {
  const old = [...liveAll]
    .flatMap(s => [...s.cells].map(([k, c]) => [s.used.get(k), s, k, c]))
    .sort((a, b) => a[0] - b[0]);
  for (const [, s, k] of old) {
    if (liveBytes < LIVE_MAX * 0.7) break;
    liveDrop(s, k);
  }
}
// Stands in for a sheet's picture (putFrame): cell(k) is frame k, cw x ch pixels. late: when a frame of the game has
// already spent LIVE_MS on new pictures, the last one stays a moment longer.
const LIVE_MS = 10;
let liveSpent = 0;
function liveSheet(A, cw, ch, late) {
  const s = {
    art: A,
    cw,
    ch,
    cells: new Map(),
    used: new Map(),
    has: k => s.cells.has(k),
    cell(k) {
      let c = s.cells.get(k);
      if (!c) {
        if (!camera) return null;
        if (late && liveSpent > LIVE_MS && (c = s.cells.get(s.last))) return c;
        const t0 = performance.now();
        const n = A.dirs[1],
          [move, ms] = liveMoves(A)[k % n];
        c = camera.shoot(
          A.id,
          move,
          ms,
          (A.yaws || LIVE_YAW)[(k / n) | 0],
          A.full,
          A.full === 192 && !A.yaws ? 20 : 36,
          A.cut,
          cw,
          ch
        );
        if (goldFig(A)) c = gilded(c);
        liveSpent += performance.now() - t0;
        s.cells.set(k, c);
        liveMade++;
        liveBytes += cw * ch * 4;
        if (liveBytes > LIVE_MAX) liveTrim();
      }
      s.last = k;
      s.used.set(k, ++liveUse);
      return c;
    },
    free() {
      for (const k of [...s.cells.keys()]) liveDrop(s, k);
      liveAll.delete(s);
    }
  };
  liveAll.add(s);
  return s;
}
// Once a frame: draws one or two frames ahead that will be wanted soon, your hero's first, then those of foes in sight.
let liveSeen = 0;
function liveWarm() {
  const busy = liveMade !== liveSeen;
  liveSpent = 0;
  liveSeen = liveMade;
  if (!camera || busy) return;
  const soon = [P, ...RUN.mons.filter(m => !m.dead && show[I(m.x, m.y)] && inView(m))];
  let left = 2;
  for (const e of soon) {
    const n = artName(e),
      A = HART[n],
      c = A && A.dirs && heroArt(n);
    if (!c || !c.img.cell) continue;
    const N = A.dirs[1] * 4,
      v = headView(A, e);
    // The way it looks now, then the others.
    for (let i = c.img.next | 0; i < N; i++) {
      const k = (i + v) % N;
      // Items are drawn when they are used.
      if (c.img.has(k) || (A.more && k % A.dirs[1] >= A.more && !A.anims.push.includes(k % A.dirs[1])))
        continue;
      c.img.cell(k);
      if (!--left) return;
    }
    c.img.next = N;
  }
}
