// The last fight: you take the Undead King's place and hold Hell's gate shut while Satan tries to get past you.
// Satan has m.sty 'gate' (set in genGate); without it he is the old one of world/satan.js (saves from before).
//   RUN.gf    { open: how far the gate is open, 0 to 100 (100: he is out and the run is lost), doors, hitT }
//   act 1     one gate. He walks at it, pushes it, goes back and charges. Stand on the gold tiles as he lands: you stop
//             him, he is thrown back and lies open. Else he crashes into the gate.
//   act 2     two more breaches. Each charge picks one, and you have the turns to get there.
//   act 3     he turns his back on you and pushes without a stop. Every blow in his back drives the gate shut again.
// His health stops at m.gate until the next act has begun. What the stops on the chase (world/chase.js) did to him is in
// RUN.stops. Boris sets the numbers; window.__tune overrides them for testing.
const GK = {
  // Share of your damage that gets through his guard.
  guard: () => TUNE('gateGuard') ?? 0.5,
  hp: () => TUNE('gateHp') ?? 0.8,
  // A charge nobody holds, with and without the chain across the gate, and what holding one wins back.
  crash: () => TUNE('gateCrash') ?? (RUN.stops && RUN.stops.chain ? 11 : 22),
  held: () => TUNE('gateHeld') ?? 8,
  // Each turn he pushes, in acts one and two, and in the last one.
  push: () => TUNE('gatePush') ?? 3,
  last: () => TUNE('gateLast') ?? 6,
  // A turn in which you hurt him in the last act.
  back: () => TUNE('gateBack') ?? 9,
  // Each turn a damned soul pulls at it.
  pry: () => TUNE('gatePry') ?? 1,
  // Turns he lies open after a charge you held.
  open: () => TUNE('gateOpen') ?? 4,
  // Share of his attack a held charge still does to you, and a mark of his fire.
  hold: () => TUNE('gateHold') ?? 0.9,
  fire: () => (TUNE('gateFire') ?? 1) * (RUN.stops && RUN.stops.fire ? 0.5 : 1),
  // Turns you have at least to reach the gold tiles.
  wind: () => TUNE('gateWind') ?? 3
};
const GHALL = { x: 11, y: 5, w: 27, h: 14 },
  GDOOR = [24, 15, 33],
  GROW = GHALL.y;
// The three gold tiles before door k, and whether q stands on one.
const holdTiles = k => [0, -1, 1].map(d => ({ x: GDOOR[k] + d, y: GROW }));
const onHold = (q, k) => q.y === GROW && Math.abs(q.x - GDOOR[k]) <= 1;
const gateMon = () => RUN.mons.find(m => m.sty === 'gate' && !m.dead);

function genGate(carve, deco) {
  const a = GHALL;
  carve(a.x, a.y, a.w, a.h);
  // Lava along the sides and behind him: he comes out of it.
  for (let x = a.x; x < a.x + a.w; x++) for (let y = a.y + a.h; y < a.y + a.h + 3; y++) tiles[I(x, y)] = 3;
  for (const x of [a.x - 2, a.x - 1, a.x + a.w, a.x + a.w + 1]) for (let y = a.y + 2; y < a.y + a.h + 3; y++) tiles[I(x, y)] = 3;
  for (const k of [0, 1, 2]) for (let y = GROW; y < GROW + 3; y++) for (let d = -1; d <= 1; d++) fstyle[I(GDOOR[k] + d, y)] = k ? 0 : 1;
  P.x = 24;
  P.y = GROW + 2;
  const m = addMon('satan', 24, a.y + a.h - 2, 1);
  m.mhp = m.hp = Math.round(m.mhp * GK.hp());
  Object.assign(m, { ar: { ...a }, ar0: { x: a.x - 2, y: a.y, w: a.w + 4, h: a.h + 3 }, sty: 'gate', act: 1, gate: Math.ceil((m.mhp * 2) / 3), ph: 'walk', pt: 0, tick: 0, waves: 9 });
  const late = RUN.late | 0;
  RUN.gf = { open: late ? Math.min(45, 15 + late) : 0, doors: [0], hitT: -1 };
  RUN.bossAlive = 1;
  RUN.items.push({ k: 'potion', x: a.x + 1, y: a.y + a.h - 2 }, { k: 'potion', x: a.x + a.w - 2, y: a.y + a.h - 2 });
  for (const [x, y] of [[12, 9], [36, 10], [18, 17], [31, 16]]) deco(x, y, 'skull');
  for (const [x, y] of [[21, 5], [27, 5]]) deco(x, y, 'candle');
}

/* ---------- the gate ---------- */
function gateMove(n, x) {
  const F = RUN.gf,
    was = F.open;
  if (!n || !RUN.active) return;
  F.open = clamp(F.open + n, 0, 100);
  const d = Math.round(F.open - was);
  if (d) addFloat(x ?? GDOOR[0], GROW - 1.2, `${d > 0 ? '+' : ''}${d}%`, d > 0 ? '#ff7a5a' : '#8fe0ff', Math.abs(d) > 5 ? 1.3 : 1);
  if (was < 70 && F.open >= 70) {
    banner('THE GATE IS GIVING WAY', '', '#ff5a3a');
    log('The gate is almost open. If he gets out, it is over.', 'bad');
  }
  if (F.open >= 100) gateLost();
}
function gateLost() {
  P.hp = 0;
  log('The gate swings wide. Satan walks past you into the daylight, and he does not look back.', 'bad');
  endRun('dead', 'Satan walked out of Hell');
}
// Satan falls in the last act (satanDown).
function gateShut() {
  const F = RUN.gf;
  F.open = 0;
  shake(18);
  hitStop(220);
  for (const x of [-1, 0, 1]) addBurst(GDOOR[0] + x, GROW - 1, '#ffe6b0', 24);
  ring(GDOOR[0], GROW - 1, '#ffe6b0', 5, { w: 0.3, dur: 800 });
  snd('b_seal', null, null, { now: 1 });
  banner('THE GATE IS SHUT', 'Someone has to hold it.', '#ffe6b0');
  log('His grip breaks and the gate slams shut with him behind it. It holds, as long as someone stays.', 'gold');
}

/* ---------- Satan ---------- */
// The line under his health (hud.js): how far the gate is open.
function gateLine(m) {
  const n = Math.round(RUN.gf.open),
    how = m.go
      ? `hold the gold tiles: ${Math.max(1, m.go.t - RUN.turn + 1)}`
      : isExposed(m)
        ? m.act === 3
          ? 'his back is open'
          : m.ph === 'push'
            ? 'he pushes, his back is open'
            : 'he is open'
        : 'guarded';
  return [`Gate ${n}% open, ${how}`, n, isExposed(m) ? 1 : 0];
}
// He goes to the far end, or wherever q is, in one leap.
function gateLeap(m, q, ms = 420) {
  const at = [q, ...ringP(q, 1), ...ringP(q, 2)].find(c => (c.x === m.x && c.y === m.y) || (inAr(m, c.x, c.y) && canStep(c.x, c.y)));
  if (!at) return;
  m._jump = { t: fxT(), dur: ms, x0: m.x, y0: m.y, h: 1.2 };
  m.x = m._dx = at.x;
  m.y = m._dy = at.y;
  m._slide = null;
  beat(ms);
}
function gateActs(m) {
  if (!(m.gate > 0) || m.hp > m.gate) return false;
  const F = RUN.gf;
  m.act++;
  m.go = null;
  RUN.warn = RUN.warn.filter(w => !w.mini);
  m.still = m.exp = 0;
  bossSnd(m, { now: 1, force: 1 });
  shake(14);
  if (m.act === 2) {
    m.gate = Math.ceil(m.mhp / 3);
    F.doors = [0, 1, 2];
    for (const k of [1, 2]) for (const q of holdTiles(k)) {
      fstyle[I(q.x, q.y)] = 1;
      addBurst(q.x, q.y - 1, '#ffe6b0', 16);
    }
    m.ph = 'back';
    banner('THE WALL SPLITS', 'Two more ways out. Watch which one he wants.', '#ff8a3d');
    log('Satan roars and the wall cracks open left and right of the gate. Look where the gold lights up.', 'bad');
    return true;
  }
  m.gate = 0;
  m.enraged = 1;
  m.ph = 'last';
  m.pt = 0;
  m.exp = 2;
  F.doors = [0];
  // However it went so far, there is a last stand.
  F.open = Math.min(F.open, 50);
  for (const k of [1, 2]) for (const q of holdTiles(k)) addBurst(q.x, q.y - 1, '#8a7a80', 16);
  for (const o of RUN.mons) if (o !== m && !o.dead && onHold(o, 0)) o.dead = 1;
  if (onHold(P, 0) && P.x === GDOOR[0]) {
    const q = ringP(P, 1).find(c => canStep(c.x, c.y));
    if (q) {
      slideTo(P, P.x, P.y, fxT(), 200);
      P.x = q.x;
      P.y = q.y;
    }
  }
  gateLeap(m, { x: GDOOR[0], y: GROW });
  faceDir(m, 0, -1);
  banner('HE TURNS HIS BACK ON YOU', 'Every blow drives the gate shut again.', '#ff5a3a');
  log('Satan has had enough of you. He throws his whole weight against the gate. Strike his back before it opens!', 'bad');
  return true;
}
// Can you be on a gold tile of door k at turn t, without standing on a mark on the way?
function canHold(k, t) {
  const on = new Set(RUN.warn.map(w => w.t + ',' + I(w.x, w.y)));
  let at = new Set([I(P.x, P.y)]);
  for (let T = RUN.turn; T <= t; T++) {
    const next = new Set();
    for (const i of at) {
      const x = i % MW,
        y = (i - x) / MW;
      for (const [dx, dy] of [[0, 0], ...DIRS]) {
        const nx = x + dx,
          ny = y + dy,
          j = I(nx, ny);
        if (!inb(nx, ny) || solid(j) || tiles[j] === 3 || on.has(T + ',' + j)) continue;
        if ((dx || dy) && (blockAt(nx, ny) || monAt(nx, ny))) continue;
        next.add(j);
      }
    }
    at = next;
  }
  return holdTiles(k).some(q => at.has(I(q.x, q.y)));
}
// From the far end: a lane three wide to one of the ways out.
function gateWind(m) {
  const F = RUN.gf,
    near = k => Math.min(...holdTiles(k).map(q => man(q, P))),
    // With three ways out never the one you stand at.
    from = F.doors.length > 1 ? F.doors.filter(k => near(k) > 2 && k !== m.lastD) : F.doors,
    k = pick(from.length ? from : F.doors),
    x = GDOOR[k];
  m.lastD = k;
  gateLeap(m, { x, y: m.ar.y + m.ar.h - 1 }, 360);
  faceDir(m, 0, -1);
  // Enough turns to get there, with a few for what stands in the way.
  let n = Math.max(GK.wind(), near(k) + 1);
  RUN.warn = RUN.warn.filter(w => !w.mini);
  while (n < 24 && !canHold(k, RUN.turn + n)) n++;
  const pts = [];
  for (let y = GROW + 1; y < m.y + 1; y++) for (let d = -1; d <= 1; d++) pts.push({ x: x + d, y });
  mwarn(m, pts, n, 1.3, { snd: 'slam', go: 1 });
  m.go = { k: 'gate', d: k, t: RUN.turn + n };
  m.ph = 'charge';
  bossSnd(m, { now: 1, force: 1 });
  log(
    k ? `Satan wants the ${k === 1 ? 'left' : 'right'} breach! Stand on the gold tiles before he gets there.` : 'Satan lowers his horns at the gate. Stand on the gold tiles and hold it!',
    'bad',
    ONCE
  );
}
// The charge lands (goTurn), before the marks do.
function gateCharge(m, g) {
  const held = onHold(P, g.d),
    x = held ? P.x : GDOOR[g.d],
    x0 = m.x,
    y0 = m.y;
  // He tramples whatever is in his way.
  for (const o of RUN.mons.slice()) if (o !== m && !o.dead && Math.abs(o.x - GDOOR[g.d]) <= 1) {
    o.dead = 1;
    addBurst(o.x, o.y, '#ff6a3a', 10);
  }
  const to = held ? { x, y: GROW + 1 } : { x, y: GROW },
    at = [to, ...ringP(to, 1)].find(c => (c.x === m.x && c.y === m.y) || (inAr(m, c.x, c.y) && canStep(c.x, c.y)));
  if (at) {
    m.x = at.x;
    m.y = at.y;
  }
  faceDir(m, 0, -1);
  slideTo(m, x0, y0, fxT(), 300);
  m._slide.run = 1;
  beat(300);
  shake(16);
  hitStop(held ? 200 : 120);
  if (!held) {
    snd('explosion', x, GROW);
    addBurst(x, GROW - 1, '#ffe6b0', 30);
    log('Nobody stops him. He crashes into the gate and it bends!', 'bad');
    m.ph = 'push';
    m.pt = 2;
    gateMove(GK.crash(), x);
    return;
  }
  const raw = Math.round(m.atk * GK.hold()),
    d = Math.max(1, raw - Math.floor(defP() / 2));
  ring(P.x, P.y, '#ffd166', 2.4, { w: 0.24, dur: 480 });
  spark(P.x, P.y, '#ffd166', 1);
  snd('block');
  snd('slam', P.x, P.y);
  addFloat(P.x, P.y - 0.9, 'HELD', '#ffd166', 1.4);
  addGuard(raw - d);
  hurtP(d, m);
  if (!RUN.active) return;
  gateMove(-GK.held(), x);
  // Thrown back and open. He stands up again by himself (gateAct).
  const back = [3, 2, 4].map(n => ({ x: m.x, y: GROW + n })).find(q => canStep(q.x, q.y));
  if (back) {
    const y1 = m.y;
    m.y = back.y;
    slideTo(m, m.x, y1, fxT(), 240);
  }
  // The blow goes through the whole hall: no soul stays on its feet.
  for (const o of RUN.mons) if (o.pry && !o.dead) {
    o.dead = 1;
    addBurst(o.x, o.y, '#ff6a3a', 10);
  }
  stunLook(m);
  m.exp = GK.open() + 1;
  m.brkG = 1;
  m.still = RUN.turn + GK.open();
  m.ph = 'walk';
  m.pt = 0;
  log('You hold. Satan is thrown back and lies open. Strike now!', 'good');
}
// A damned soul (m.pry): to the nearest way out, and there it pulls. It only claws at you if you stand in its way.
function soulAct(o) {
  const F = RUN.gf;
  if (!F) return;
  for (const k of F.doors)
    if (onHold(o, k)) {
      faceDir(o, 0, -1);
      bump(o, 0, -1);
      if (!RUN.soulTold) {
        RUN.soulTold = 1;
        log('A damned soul pulls at the gate. Cut it down!', 'bad');
      }
      return gateMove(GK.pry(), o.x);
    }
  let best = null;
  for (const k of F.doors)
    for (const q of holdTiles(k)) {
      const d = man(q, o) + (monAt(q.x, q.y) || (P.x === q.x && P.y === q.y) ? 6 : 0);
      if (!best || d < best.d) best = { d, q };
    }
  const D = bfs(best.q.x, best.q.y, 45, false, preyBuf);
  let to = null,
    bd = D[I(o.x, o.y)] < 0 ? 1e9 : D[I(o.x, o.y)];
  for (const [dx, dy] of DIRS) {
    const x = o.x + dx,
      y = o.y + dy;
    if (!inb(x, y) || D[I(x, y)] < 0 || D[I(x, y)] >= bd || !canStep(x, y)) continue;
    bd = D[I(x, y)];
    to = [dx, dy];
  }
  if (to) return moveMon(o, to[0], to[1]);
  if (man(o, P) === 1) hitP(o);
}
function gateSouls(m, n) {
  const a = m.ar,
    at = [];
  for (let x = a.x; x < a.x + a.w; x++) for (const y of [a.y + a.h - 1, a.y + a.h - 2]) if (canStep(x, y) && !itemAt(x, y) && man({ x, y }, P) > 4) at.push({ x, y });
  let k = 0;
  for (const q of shuffle(at).slice(0, n)) {
    const o = addMon('damned', q.x, q.y, 1);
    o.mhp = o.hp = Math.round(o.hp * 0.45);
    o.atk = Math.round(o.atk * 0.6);
    // No experience and no gold from them, however many come.
    Object.assign(o, { sum: 1, wave: 99, xb: 'damned', pry: 1 });
    addBurst(q.x, q.y, '#ff6a3a', 12);
    k++;
  }
  if (k) {
    snd('summon', m.x, m.y);
    log('Damned souls crawl out of the fire and run for the gate.', 'bad', ONCE);
  }
}
const souls = () => RUN.mons.filter(o => o.pry && !o.dead).length;
// His fire. Each is only played if you can get out of it (playPat).
const fireO = () => ({ fire: 1, snd: 'hellfire', src: 'hellfire' });
Object.assign(MINI_PAT, {
  gRain(m) {
    const at = [];
    for (let y = P.y - 3; y <= P.y + 3; y++) for (let x = P.x - 3; x <= P.x + 3; x++) if (x !== P.x || y !== P.y) at.push({ x, y });
    mwarn(m, [{ x: P.x, y: P.y }, ...shuffle(at).slice(0, 13)], 1, 0.75 * GK.fire(), fireO());
    return 1;
  },
  gCross(m) {
    for (const [dx, dy] of DIRS) mwarn(m, Array.from({ length: 7 }, (_, k) => ({ x: P.x + dx * k, y: P.y + dy * k })), 1, 0.9 * GK.fire(), fireO());
    return 1;
  },
  gBars(m) {
    for (let a = 0; a < 2; a++)
      for (let x = m.ar.x; x < m.ar.x + m.ar.w; x++)
        if ((x + P.x) % 2 === a) for (let y = m.ar.y; y < m.ar.y + m.ar.h; y++) mwarn(m, [{ x, y }], 1 + a, 0.8 * GK.fire(), fireO());
    return 2;
  },
  gRing(m) {
    mwarn(m, [...ringP(P, 2), ...ringP(P, 3)], 1, 0.9 * GK.fire(), fireO());
    mwarn(m, [{ x: P.x, y: P.y }, ...ringP(P, 1)], 3, 0.9 * GK.fire(), fireO());
    return 3;
  }
});
function gateFire(m) {
  const pool = m.act === 1 ? ['gRain', 'gCross'] : ['gRain', 'gCross', 'gBars', 'gRing'];
  const k = pick(pool.filter(q => q !== m.lastPat));
  m.lastPat = k;
  if (!playPat(m, k)) return false;
  snd('b_satanCast', m.x, m.y);
  monAnim(m, k === 'gCross' ? 'point' : 'spell', BOSS_T);
  return true;
}
// One turn of his (arenaTurn).
function gateAct(m) {
  const F = RUN.gf;
  m.busyT = RUN.turn;
  if (gateActs(m)) return;
  const beast = RUN.stops && RUN.stops.dog;
  if (!beast && m.tick % (m.act === 3 ? 8 : 11) === 5 && souls() < 3) gateSouls(m, m.act === 2 ? 2 : 1);
  if (m.act === 3) return gateLast(m);
  if (m.still >= RUN.turn || m.go) return;
  const k = F.doors.slice().sort((a, b) => Math.abs(GDOOR[a] - m.x) - Math.abs(GDOOR[b] - m.x))[0];
  if (m.ph === 'push') {
    m.exp = 2;
    faceDir(m, 0, -1);
    bump(m, 0, -1);
    if (m.pt-- > 0) return gateMove(GK.push(), m.x);
    m.exp = 0;
    m.ph = 'back';
  }
  if (m.ph === 'back') return gateWind(m);
  // On his way to the gate. He casts at the start and now and then, and strikes you if you are in reach.
  m.pt++;
  if (m.pt % 4 === 1 && !RUN.warn.length && gateFire(m)) return;
  if (onHold(m, k)) {
    m.ph = 'push';
    m.pt = 3;
    log('He leans on the gate with his back to you. Strike him!', 'good', ONCE);
    return;
  }
  if (m.pt > 9) return gateWind(m);
  const d = man(m, P);
  if (d === 1 && m.pt % 2 === 0) return hitP(m);
  const T = holdTiles(k).find(q => canStep(q.x, q.y));
  if (T) miniStep(m, bfs(T.x, T.y, 45, false, preyBuf));
  if (d === 1 && m.ph === 'walk' && man(m, P) === 1) faceDir(m, P.x - m.x, P.y - m.y);
}
// Act three. Fire comes up the hall at you from behind, by turns down the middle and down the sides.
function gateLast(m) {
  m.exp = 2;
  faceDir(m, 0, -1);
  bump(m, 0, -1);
  m.pt++;
  gateMove(GK.last(), m.x);
  if (!RUN.active || m.pt % 4 !== 2 || RUN.warn.length) return;
  const mid = (m.pt >> 2) % 2,
    warn = RUN.warn.slice(),
    a = m.ar,
    bot = a.y + a.h - 1;
  for (let x = a.x; x < a.x + a.w; x++) {
    const c = Math.abs(x - GDOOR[0]);
    // Down the middle: only his two sides are safe. Else both sides of him: only the tile behind him is.
    if (mid ? c !== 0 && c !== 3 : c === 0 || c > 4) continue;
    for (let y = a.y; y <= bot; y++) mwarn(m, [{ x, y }], 1 + Math.floor((bot - y) / 5), 0.9 * GK.fire(), fireO());
  }
  if (!fairNow()) RUN.warn = warn;
  else {
    snd('b_dark', m.x, m.y);
    log('Hell burns up the hall behind you. Change sides, and keep striking.', 'bad', ONCE);
  }
}
// Your blows in his back (styGuard): once a turn they drive the gate shut.
function gateHit(m) {
  const F = RUN.gf;
  if (m.act !== 3 || F.hitT === RUN.turn) return;
  F.hitT = RUN.turn;
  gateMove(-GK.back(), m.x);
}

/* ---------- drawing ---------- */
// A gate three tiles wide in the wall above y, open by n of 100. way: daylight behind it, or the dark of Hell's pit.
function drawGate(x, y, n, t, ox, oy, rough) {
  const u = TS / 8,
    px = ox + (x - 1) * TS,
    py = oy + (y - 1) * TS - TS * 0.5,
    w = TS * 3,
    h = TS * 1.5,
    box = (a, b, c, d, col) => {
      cx.fillStyle = col;
      cx.fillRect(Math.round(px + a * u), Math.round(py + b * u), Math.round(c * u), Math.round(d * u));
    },
    glow = reduced ? 0.9 : 0.85 + 0.15 * Math.sin(t / 240);
  // The frame, then the daylight, then the two leaves in front of it.
  box(-1.5, -1.5, 27, 13.5, rough ? '#2a1a1e' : '#3a2a26');
  if (!rough) for (let k = 0; k < 9; k++) box(-1.5 + k * 3, -1.5, 2.6, 1.3, k % 2 ? '#8a6a3a' : '#a9854a');
  const g = cx.createLinearGradient(0, py, 0, py + h);
  g.addColorStop(0, `rgba(190,226,255,${glow})`);
  g.addColorStop(1, `rgba(255,240,200,${glow})`);
  cx.fillStyle = g;
  cx.fillRect(px, py, w, h);
  const gap = (clamp(n, 0, 100) / 100) * 11 + (n > 0 ? 0.5 : 0),
    lw = 12 - gap;
  for (const s of [0, 1]) {
    const a = s ? 24 - lw : 0;
    box(a, 0, lw, 12, rough ? '#4a3438' : '#2c2430');
    for (let b = 1; b < 12; b += 3.6) box(a, b, lw, 1.1, rough ? '#5a4046' : '#57465a');
    if (!rough) for (let b = 1.2; b < 12; b += 3.6) for (let c = 1; c < lw - 0.6; c += 2.6) box(a + c, b, 0.7, 0.7, '#c9a25a');
    box(s ? a : a + lw - 0.6, 0, 0.6, 12, '#120c14');
  }
  if (n > 0) {
    // The light falls into the hall.
    const r = TS * (0.8 + n / 45),
      q = cx.createRadialGradient(px + w / 2, py + h, 0, px + w / 2, py + h, r);
    q.addColorStop(0, `rgba(255,240,200,${0.45 * glow})`);
    q.addColorStop(1, 'rgba(255,240,200,0)');
    cx.fillStyle = q;
    cx.fillRect(px + w / 2 - r, py + h, 2 * r, r);
  }
}
function goldTile(x, y, ox, oy, a) {
  cx.fillStyle = `rgba(255,214,90,${a * 0.55})`;
  cx.fillRect(ox + x * TS, oy + y * TS, TS, TS);
  cx.strokeStyle = `rgba(255,246,200,${Math.min(1, a * 1.6)})`;
  cx.lineWidth = Math.max(2, TS * 0.08);
  cx.strokeRect(ox + x * TS + 2, oy + y * TS + 2, TS - 4, TS - 4);
}
function drawGateFight(t, ox, oy) {
  const F = RUN.gf,
    m = gateMon();
  for (const k of F.doors) drawGate(GDOOR[k], GROW, F.open, t, ox, oy, k > 0);
  if (!m || m.act === 3) return;
  const pz = reduced ? 0.8 : 0.6 + 0.4 * Math.sin(t / 130);
  if (!m.go) return;
  const n = Math.max(1, m.go.t - RUN.turn + 1);
  for (const q of holdTiles(m.go.d)) goldTile(q.x, q.y, ox, oy, 0.5 + 0.5 * pz);
  txt(`HOLD: ${n}`, ox + (GDOOR[m.go.d] + 0.5) * TS, oy + (GROW - 1.9) * TS, '#ffe08a', Math.max(14, Math.round(TS * 0.5)), 1);
}
