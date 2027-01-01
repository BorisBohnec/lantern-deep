// The chase (Hell's first floor): Satan has thrown you down, turned his back and walks to the gate nobody holds any more.
//   He moves as you move, a step on RUN.turn by CK.pace(). He can't be hurt or stopped (m.inv, m.sty 'walk').
//   Three stops beside the road weaken him in the fight at the gate (combat/gate-fight.js) and cost you time:
//     Cerberus      kill him: no damned souls come to the gate.                       RUN.stops.dog
//     the chain     past the rolling weights: a charge nobody holds opens it half.     RUN.stops.chain
//     the furnace   past the burning floor: his fire does half damage.                 RUN.stops.fire
//   If he is there first, the gate is already open a little, and more for every turn you are late (RUN.late, genGate).
// RUN.chase is set by dragDown, and stays set for the fight. Floor 11 is the chase, floor 12 the gate.
const CK = {
  pace: () => TUNE('chasePace') ?? 0.55,
  // Share of their usual health and attack Hell's foes have on the road, where you come straight from the King.
  foe: () => TUNE('chaseFoe') ?? 0.6,
  dog: () => TUNE('chaseDog') ?? 0.5,
  weight: () => TUNE('chaseWeight') ?? 14,
  floor: () => TUNE('chaseFloor') ?? 12
};
// # wall, ~ lava, . ground, r road, b burning floor, w the weights' rows, F furnace, C chain, D Cerberus.
// The road runs along the bottom, up the right side and back along the top.
const CMAP = [
  '################################################',
  '################################################',
  '################################################',
  '#rrr~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#',
  '#rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr#',
  '#rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr#',
  '#rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr#',
  '#~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~rrr#',
  '#~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~rrr#',
  '#~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~rrr#',
  '#~~~....F....~~~~~~.....C.....~~~~~~~~~~~~~~rrr#',
  '#~~~.........~~~~~~...........~~~~~~~~~~~~~~rrr#',
  '#~~~bbbbbbbbb~~~~~~wwwwwwwwwww~~~.......~~~~rrr#',
  '#~~~bbbbbbbbb~~~~~~wwwwwwwwwww~~.........~~~rrr#',
  '#~~~bbbbbbbbb~~~~~~...........~~.........~~~rrr#',
  '#~~~bbbbbbbbb~~~~~~wwwwwwwwwww~~....D.......rrr#',
  '#~~~bbbbbbbbb~~~~~~wwwwwwwwwww~~............rrr#',
  '#~~~bbbbbbbbb~~~~~~...........~~.........~~~rrr#',
  '#~~~bbbbbbbbb~~~~~~wwwwwwwwwww~~.........~~~rrr#',
  '#~~~bbbbbbbbb~~~~~~wwwwwwwwwww~~~.......~~~~rrr#',
  '#~~~.........~~~~~~...........~~~~~~~~~~~~~~rrr#',
  '#~~~~~~...~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~rrr#',
  '#~~~~~~...~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~rrr#',
  '#~~~~~~...~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~rrr#',
  '#~~~~~~...~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~rrr#',
  '#rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr#',
  '#rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr#',
  '#rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr#',
  '################################################',
  '################################################'
];
// The gold tiles before the gate: on any of them you are there.
const CGATE = { x: 2, y: 3 },
  atGate = q => q.y === CGATE.y && Math.abs(q.x - CGATE.x) <= 1,
  // Each room with what it is, for the map's own words as you walk in.
  CROOMS = [
    { x: 4, y: 10, w: 9, h: 11, n: "Satan's furnace. Put it out and his fire does half damage in the last fight" },
    { x: 19, y: 10, w: 11, h: 11, n: 'the great chain. Drop it across the gate and his charges open it half as far' },
    { x: 32, y: 12, w: 9, h: 8, n: "Cerberus' den. Without him no damned souls come to help Satan" }
  ];
// His way: along the middle of the road.
function chaseWay() {
  const out = [{ x: 8, y: 26 }];
  for (const [x, y] of [[45, 26], [45, 5], [2, 5], [2, 4]]) {
    const q = { ...out[out.length - 1] };
    while (q.x !== x || q.y !== y) {
      if (q.x !== x) q.x += Math.sign(x - q.x);
      else q.y += Math.sign(y - q.y);
      out.push({ ...q });
    }
  }
  return out;
}
const CWAY = chaseWay();
const chaseSatan = () => RUN.mons.find(m => m.sty === 'walk' && !m.dead);
function genChase(deco) {
  const at = {},
    rows = [];
  CMAP.forEach((r, y) =>
    [...r].forEach((c, x) => {
      tiles[I(x, y)] = c === '#' ? 0 : c === '~' ? 3 : 1;
      if (c === 'r') fstyle[I(x, y)] = 1;
      if (/[FCD]/.test(c)) at[c] = { x, y };
      if (c === 'w' && !rows.includes(y)) rows.push(y);
    })
  );
  RUN.stops = { dog: 0, chain: 0, fire: 0 };
  RUN.late = 0;
  P.x = 2;
  P.y = 26;
  const s = addMon('satan', CWAY[0].x, CWAY[0].y, 1);
  Object.assign(s, { inv: 1, sty: 'walk', ci: 0, step: 0 });
  const dog = addMon('cerberus', at.D.x, at.D.y);
  dog.mhp = dog.hp = Math.round(dog.mhp * CK.dog());
  dog.atk = Math.round(dog.atk * 0.75);
  dog.den = { x: 32, y: 12, w: 12, h: 8 };
  RUN.items.push({ k: 'hfire', ...at.F }, { k: 'hchain', ...at.C });
  // Two weights next to each other roll against each other.
  RUN.balls = rows.map((y, i) => ({ y, x0: 19, x1: 29, x: i % 2 ? 29 : 19, dx: i % 2 ? -1 : 1 }));
  RUN.rooms = CROOMS.map(r => ({ ...r, seen: 0 }));
  // A few of Hell's own along the road, none near the start.
  for (const [t, x, y] of [
    ['damned', 20, 25], ['damned', 21, 27], ['hound', 45, 20], ['damned', 44, 10], ['damned', 30, 5], ['imp', 18, 4]
  ]) {
    const m = addMon(t, x, y);
    m.st = 'guard';
    m.mhp = m.hp = Math.round(m.hp * CK.foe());
    m.atk = Math.round(m.atk * CK.foe());
  }
  RUN.items.push({ k: 'potion', x: 46, y: 27 }, { k: 'potion', x: 40, y: 13 });
  for (const [x, y, k] of [[6, 25, 'bones'], [14, 27, 'skull'], [29, 25, 'bones'], [38, 27, 'skull'], [44, 18, 'bones'], [38, 4, 'skull'], [22, 6, 'bones'], [9, 4, 'skull'], [34, 13, 'bones'], [38, 18, 'skull'], [33, 17, 'bones']])
    deco(x, y, k);
}
// How many steps he still has.
const chaseLeft = m => CWAY.length - 1 - (m.ci | 0);
// His turn. He walks whatever you do.
function walkAct(m) {
  m.busyT = RUN.turn;
  if (m.ci >= CWAY.length - 1) {
    if (!RUN.late) {
      banner('SATAN IS AT THE GATE', 'Hurry: every turn it opens further.', '#ff5a3a');
      log('Satan has reached the gate and leans on it. Every turn you are not there it opens further.', 'bad');
    }
    RUN.late = (RUN.late | 0) + 1;
    faceDir(m, 0, -1);
    bump(m, 0, -1);
    return;
  }
  m.step += CK.pace();
  if (m.step < 1) return;
  m.step -= 1;
  const q = CWAY[++m.ci],
    x0 = m.x,
    y0 = m.y;
  // In his way: he walks through you, and you change places.
  const o = monAt(q.x, q.y) || allyAt(q.x, q.y);
  if (P.x === q.x && P.y === q.y) {
    P.x = x0;
    P.y = y0;
    slideTo(P, q.x, q.y, fxT(), 200);
    addFloat(P.x, P.y - 0.5, 'shoved aside', '#ff8f8f');
    hurtP(Math.max(1, Math.round(m.atk * 0.6) - Math.floor(defP() / 2)), m);
    log('He walks straight through you without looking down.', 'bad', ONCE);
  } else if (o) {
    o.x = x0;
    o.y = y0;
  }
  m.x = q.x;
  m.y = q.y;
  faceDir(m, q.x - x0, q.y - y0);
  const n = chaseLeft(m);
  if (n === 30) log('Satan is thirty steps from the gate.', 'bad');
  // The ground burns behind him, by turns on his left and his right: there is always a side to pass him on.
  const s = m.ci & 2 ? 1 : -1,
    side = { x: x0 + s * (q.y - y0), y: y0 + s * (q.x - x0) };
  if (m.ci % 2) mwarnAt(m, [{ x: x0, y: y0 }, side], 1, CK.floor(), 'his footsteps');
}
// Marks that only matter near you, so the far side of Hell makes no noise.
function mwarnAt(m, pts, n, d, src) {
  for (const q of pts) {
    if (!inb(q.x, q.y) || tiles[I(q.x, q.y)] !== 1 || cheb(q, P) > 9 || (m && q.x === m.x && q.y === m.y)) continue;
    if (RUN.warn.some(w => w.x === q.x && w.y === q.y && w.t === RUN.turn + n)) continue;
    RUN.warn.push({ x: q.x, y: q.y, t: RUN.turn + n, d, src, poison: 0, burst: 0, mini: 1, fire: 0, snd: 'hellfire' });
  }
}
// End of a turn (hellTurn).
function chaseTurn() {
  if (RUN.floor !== 11) {
    // The game was closed after Satan fell and before the run had ended.
    if (RUN.satanDead) gateOver();
    return;
  }
  // Tamed counts as well.
  if (!RUN.stops.dog && !RUN.mons.some(m => m.den && !m.dead)) stopDone('dog', { x: 36, y: 15 });
  if (atGate(P)) {
    if (!RUN.late) feat('circle9');
    enterFloor(12);
    return;
  }
  const S = RUN.stops,
    T = RUN.turn;
  if (!S.fire && inRm2({ x: 2, y: 9, w: 13, h: 14 }, P.x, P.y) && T % 2 === 0) {
    // By turns the light and the dark squares: a step on every second turn is always safe.
    const c = (T >> 1) & 1,
      pts = [];
    for (let y = 12; y < 20; y++) for (let x = 4; x < 13; x++) if (((x + y) & 1) === c) pts.push({ x, y });
    mwarnAt(null, pts, 1, CK.floor(), 'the burning floor');
  }
  for (const b of RUN.balls || []) {
    // It rolls three tiles on, over what was marked for it a turn ago, and turns round at the end.
    b.px = b.x;
    b.at = RUN.turn;
    b.x = clamp(b.x + 3 * b.dx, b.x0, b.x1);
    if (b.x === b.x0) b.dx = 1;
    if (b.x === b.x1) b.dx = -1;
    if (!inRm2({ x: 17, y: 8, w: 15, h: 15 }, P.x, P.y)) continue;
    for (let k = 0; k <= 3; k++) {
      const x = b.x + k * b.dx;
      if (x < b.x0 || x > b.x1) break;
      RUN.warn.push({ x, y: b.y, t: T, d: CK.weight(), src: 'a rolling weight', poison: 0, burst: 0, soft: 1, mini: 1, snd: 'slam' });
    }
  }
}
// You reach what a stop is about (interact).
function stopDone(k, o) {
  const S = RUN.stops;
  if (!S || S[k]) return false;
  S[k] = 1;
  RUN.warn = RUN.warn.filter(w => w.src !== 'the burning floor');
  shake(10);
  snd('b_seal', null, null, { now: 1 });
  addBurst(o.x, o.y, '#ffd166', 30);
  const [a, b] = {
    fire: ['THE FURNACE IS OUT', "Satan's fire does half damage at the gate."],
    chain: ['THE CHAIN FALLS', 'A charge you miss opens the gate half as far.'],
    dog: ['CERBERUS IS DEAD', 'No damned souls will come to the gate.']
  }[k];
  banner(a, b, '#ffd166');
  const m = chaseSatan(),
    n = m ? chaseLeft(m) : 0;
  log(`${b} ${n ? `Satan is ${n} steps from the gate.` : 'But he is already there.'}`, 'gold');
  return true;
}
function useStop(o, dx, dy) {
  const k = o.k === 'hfire' ? 'fire' : 'chain';
  bump(P, dx, dy);
  if (!stopDone(k, o)) {
    log(itemName(o), 'info');
    return;
  }
  endTurn();
}
// Cerberus keeps to his den: when you leave it he goes home.
function denAct(m) {
  if (!m.den || inRm2(m.den, P.x, P.y)) return false;
  if (m.x === m.hx && m.y === m.hy) return true;
  miniStep(m, bfs(m.hx, m.hy, 45, false, preyBuf));
  return true;
}
// The line under his name while he walks: [text, how far he is].
const walkLine = m => {
  const n = chaseLeft(m);
  return [n ? `${n} step${n === 1 ? '' : 's'} from the gate` : `pushing the gate open for ${RUN.late | 0} turns`, (100 * m.ci) / (CWAY.length - 1), 0];
};
function drawChase(t, ox, oy) {
  const m = chaseSatan();
  drawGate(CGATE.x, CGATE.y, m && !chaseLeft(m) ? Math.min(45, 15 + (RUN.late | 0)) : 0, t, ox, oy, 0);
  const pz = reduced ? 0.7 : 0.5 + 0.3 * Math.sin(t / 200);
  for (const d of [-1, 0, 1]) goldTile(CGATE.x + d, CGATE.y, ox, oy, pz);
  for (const o of RUN.items)
    if ((o.k === 'hfire' && !RUN.stops.fire) || (o.k === 'hchain' && !RUN.stops.chain)) goldTile(o.x, o.y, ox, oy, pz);
  for (const b of RUN.balls || []) {
    const k = clamp((t - (b.seenT === b.at ? b.t0 : ((b.seenT = b.at), (b.t0 = t)))) / 260, 0, 1),
      x = b.px == null ? b.x : b.px + (b.x - b.px) * k;
    prop('boulder', ox + x * TS, oy + b.y * TS, 0, false, 1);
  }
}
