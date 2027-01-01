// The boss fights of 13.6: each boss has its own way to be opened up, in its own kind of arena.
//   Bone Warden   bone walls. He keeps the glowing side (combat/miniboss.js); his spears leave walls, and he
//                 sinks into the ground and comes up elsewhere behind a ring of bone.
//   Mother Spore  m.sty 'cap': a shut cap. Cutting a root (a foe of its own, MON.root) opens it for some turns.
//   Forge Tyrant  m.sty 'arm': armour all round. A charge that runs into a great anvil splits it; the anvil
//                 spills lava. With the last anvil gone the armour is off for good (m.bare).
//   Undead King   m.sty 'law': three acts (m.act). His health stops at m.gate until the next act has begun.
//                 1 his court: a law you keep opens his guard. 2 he turns his back on you to hold Hell's gate shut.
//                 3 the gate bursts, the hall falls away from the edges, and he is spent after his biggest attacks.
// m.sty is set in genFloor. Without it (the Arena, saves from before) a boss has the glowing side as it used to.
// Boris sets the numbers; window.__tune overrides them for testing.
const BAK = {
  // Share of your damage that gets through a shut cap or whole armour.
  shut: () => TUNE('shutDmg') ?? 0.25,
  // The same for the King on his guard.
  king: () => TUNE('kingDmg') ?? 0.5,
  // Turns the cap stays open once every root is cut, and how much harder blows land on the Mother Spore then.
  cap: () => TUNE('capOpen') ?? 12,
  capHit: () => TUNE('capHit') ?? 3,
  // Crashes that strip his armour for good.
  plates: () => TUNE('plates') ?? 3,
  // Turns the Tyrant lies stunned and open after an anvil.
  crash: () => TUNE('crashOpen') ?? 5,
  // Turns the King's guard is open after a law you kept, and after his biggest attacks in the last act.
  law: () => TUNE('lawKept') ?? 3,
  spent: () => TUNE('kingSpent') ?? 3,
  // Blows a bone wall takes, turns it stands, and how many there can be.
  wallHp: () => TUNE('wallHp') ?? 2,
  wallT: () => TUNE('wallT') ?? 14,
  walls: () => TUNE('walls') ?? 34
};
// Size of each miniboss room.
const LAIR = { warden: [23, 17], spore: [27, 17], tyrant: [27, 17] };
// The anvils, and the first roots, from the room's corner.
const ANVILS = [
    [6, 4],
    [13, 3],
    [20, 4],
    [6, 12],
    [13, 13],
    [20, 12]
  ],
  ROOTS = [
    [6, 9],
    [18, 10],
    [13, 2]
  ];
const inArP = m => !!m.ar && inAr(m, P.x, P.y);

/* ---------- guards ---------- */
// Damage on a boss without a glowing side. Burning and poison do half even when it is open.
function styGuard(m, d, kind) {
  m.lit = 0;
  const dot = kind === 'burn' || kind === 'poison';
  if (m.sty === 'gate') gateHit(m);
  if (isExposed(m) && m.sty === 'cap') d = Math.round(d * BAK.capHit());
  if (isExposed(m)) return dot ? Math.max(1, Math.round(d / 2)) : d;
  if ((m.gTold | 0) < 3 && !dot) {
    m.gTold = (m.gTold | 0) + 1;
    addFloat(m.x, m.y - 0.45, { cap: 'cap shut', arm: 'armour' }[m.sty] || 'guarded', '#c9bcc4');
  }
  return Math.max(1, Math.round(d * (m.sty === 'law' ? BAK.king() : m.sty === 'gate' ? GK.guard() : BAK.shut())));
}
// The King's health stops where his next act begins.
function gateDmg(m, d) {
  if (!(m.gate > 0) || m.hp - d > m.gate) return d;
  if (m.hp <= m.gate) addFloat(m.x, m.y - 0.45, 'he will not fall yet', '#c9a7ff');
  return Math.max(0, m.hp - m.gate);
}
// The line beside the health bar of a boss without a glowing side: [text, how full the bar is].
function styLine(m) {
  if (m.sty === 'gate') return gateLine(m);
  if (m.sty === 'walk') return walkLine(m);
  const n = Math.max(0, (m.exp | 0) - 1),
    t = `${n} turn${n === 1 ? '' : 's'}`;
  if (m.sty === 'cap')
    return isExposed(m) ? [`Cap open, ${t}`, (100 * n) / BAK.cap(), 1] : [`Cap shut: ${rootsLeft(m)} root${rootsLeft(m) === 1 ? '' : 's'} left to cut`, 0];
  if (m.sty === 'arm') {
    if (m.bare) return ['Armour gone', 100, 1];
    const a = BAK.plates() - (m.crashes | 0);
    return isExposed(m)
      ? [`Armour split, ${t}`, (100 * n) / BAK.crash(), 1]
      : [`Armoured: lure his charge into an anvil (${a} more)`, 0];
  }
  if (m.act === 2) return ['He holds the gate: his back is open', 100, 1];
  return isExposed(m)
    ? [`Guard open, ${t}`, (100 * n) / BAK.law(), 1]
    : [m.act === 3 ? 'Guarded: he is spent after his biggest blows' : 'Guarded: keep his laws', 0];
}

/* ---------- patterns you can always get out of ---------- */
// Walking one tile a turn, can you be off every marked tile each time one lands?
function fairNow() {
  const W = RUN.warn;
  if (!W.length) return true;
  const on = new Set(W.map(w => w.t + ',' + I(w.x, w.y))),
    last = Math.max(...W.map(w => w.t));
  let at = [I(P.x, P.y)];
  for (let t = RUN.turn; t <= last; t++) {
    const next = new Set();
    for (const i of at) {
      const x = i % MW,
        y = (i - x) / MW;
      for (const [dx, dy] of [[0, 0], ...DIRS]) {
        const nx = x + dx,
          ny = y + dy,
          j = I(nx, ny);
        if (!inb(nx, ny) || solid(j) || on.has(t + ',' + j)) continue;
        if ((dx || dy) && (tiles[j] === 3 || blockAt(nx, ny) || monAt(nx, ny))) continue;
        next.add(j);
      }
    }
    if (!next.size) return false;
    at = [...next];
  }
  return true;
}
// What a pattern says and plays waits here until it is known to be fair.
let heldBack = null;
const later = f => {
  if (!heldBack) return false;
  heldBack.push(f);
  return true;
};
// Plays pattern k if you can get out of it, else takes it back. Returns the rest after it, 0 for none.
function playPat(m, k) {
  const warn = RUN.warn.slice(),
    { go, gz, spentT } = m;
  heldBack = [];
  let n = 0;
  try {
    n = MINI_PAT[k](m);
  } finally {
    const say = heldBack;
    heldBack = null;
    if (n && !fairNow()) {
      RUN.warn = warn;
      Object.assign(m, { go: go || null, gz: gz || null, spentT });
      n = 0;
    } else say.forEach(f => f());
  }
  return n;
}
// Marks with w.wall leave a bone wall, those with w.lava take the floor away. Called as they land.
function landMarks(due) {
  for (const w of due) {
    if (w.wall) boneWall(w.x, w.y);
    else if (w.lava) fallAway(w.x, w.y);
  }
}

/* ---------- the Bone Warden ---------- */
function boneWall(x, y) {
  if (!inb(x, y) || tiles[I(x, y)] !== 1 || occupied(x, y) || itemAt(x, y)) return;
  const all = RUN.items.filter(o => o.k === 'bonewall');
  if (all.length >= BAK.walls()) wallGone(all[0]);
  RUN.items.push({ k: 'bonewall', x, y, hp: BAK.wallHp(), t: RUN.turn + BAK.wallT() });
  if (show[I(x, y)]) addBurst(x, y, '#e9e2cf', 5);
}
function wallGone(o) {
  removeItem(o);
  if (show[I(o.x, o.y)]) addBurst(o.x, o.y, '#e9e2cf', 9);
}
// You strike it. Two blows; a blast or his own boots need one.
function hitWall(o, dx, dy) {
  bump(P, dx, dy);
  addBurst(o.x, o.y, '#e9e2cf', 6);
  snd(--o.hp > 0 ? 'hit' : 'crate', o.x, o.y);
  if (o.hp <= 0) wallGone(o);
  shake(3);
  endTurn();
}
const wallsDown = all =>
  RUN.items.filter(o => o.k === 'bonewall' && (all || o.t <= RUN.turn)).forEach(wallGone);
// Where he comes up: far from you, with room for the ring.
function graveSpot(m) {
  const out = [];
  for (let y = m.ar.y + 3; y < m.ar.y + m.ar.h - 3; y++)
    for (let x = m.ar.x + 3; x < m.ar.x + m.ar.w - 3; x++)
      if (tiles[I(x, y)] === 1 && canStep(x, y) && ringP({ x, y }, 1).every(q => !solid(I(q.x, q.y))) && cheb({ x, y }, P) >= 5 && cheb({ x, y }, P) <= 9 && cheb({ x, y }, m) >= 4)
        out.push({ x, y });
  return out.length ? pick(out) : null;
}
// He sinks (goTurn): up again at g, with a ring of walls two tiles out and one way in.
function graveRise(m, g) {
  const q = canStep(g.x, g.y) ? g : ringP(g, 1).find(c => inAr(m, c.x, c.y) && canStep(c.x, c.y));
  addBurst(m.x, m.y, '#5a5266', 24);
  if (!q) return;
  snd('b_raise', m.x, m.y);
  blinkTo(m, q.x, q.y);
  addBurst(q.x, q.y, '#e9e2cf', 24);
  // The way in leads to his glowing side.
  miniShift(m);
  const gap = SIDES[m.ws | 0];
  for (const c of ringP(m, 2)) {
    const ox = c.x - m.x,
      oy = c.y - m.y;
    if (ox * gap[0] + oy * gap[1] === 2 && Math.abs(ox * gap[1]) + Math.abs(oy * gap[0]) <= 0) continue;
    if (inAr(m, c.x, c.y)) boneWall(c.x, c.y);
  }
  // He stays in there for a while.
  m.still = RUN.turn + 7;
  faceDir(m, P.x - m.x, P.y - m.y);
}
// His own walls do not stop him.
function wardenStep(m, prey) {
  const T = prey || P,
    D = bfs(T.x, T.y, 60, false);
  let best = null,
    bd = D[I(m.x, m.y)];
  for (const [dx, dy] of DIRS) {
    const x = m.x + dx,
      y = m.y + dy;
    if (!inb(x, y) || !inAr(m, x, y)) continue;
    const o = itemAt(x, y),
      v = D[I(x, y)];
    if (v < 0 || v >= bd || !(canStep(x, y) || (o && o.k === 'bonewall' && !monAt(x, y)))) continue;
    bd = v;
    best = [dx, dy, o];
  }
  if (!best) return;
  if (best[2] && best[2].k === 'bonewall') wallGone(best[2]);
  moveMon(m, best[0], best[1]);
}

/* ---------- the Mother Spore ---------- */
function addRoot(x, y) {
  const r = addMon('root', x, y, 1);
  Object.assign(r, { st: 'guard', dummy: 1 });
  return r;
}
const rootsNow = () => RUN.mons.filter(m => m.t === 'root' && !m.dead);
// Roots that still feed her, with those about to grow back.
const rootsLeft = m => rootsNow().length + ((m.grow && m.grow.length) || 0);
// A root falls (killMon): no reward of its own. The last one opens the cap.
function rootCut(r) {
  r.dead = 1;
  r.hp = 0;
  addBurst(r.x, r.y, '#ff9be0', 26);
  ring(r.x, r.y, '#ff9be0', 1.6, { w: 0.18, dur: 420 });
  snd('sporeBurst', r.x, r.y);
  const m = RUN.mons.find(o => o.sty === 'cap' && !o.dead);
  if (!m) return;
  m.awake = 1;
  hitStop(120);
  shake(8);
  const left = rootsLeft(m);
  if (left) {
    addFloat(r.x, r.y - 0.5, `${left} left`, '#ff9be0', 1.2);
    log(`The root tears. ${left} more and the Mother Spore's cap opens.`, 'good');
    return;
  }
  m.exp = BAK.cap() + 1;
  m.brkG = 1;
  m.pc = 0;
  // She reels: what she had marked goes out, and she starts nothing new until you have had time to reach her.
  RUN.warn = [];
  m.cool = BAK.cap() >> 1;
  // Her sporelings wither with the last root, so the way to her is clear.
  for (const o of RUN.mons)
    if (o.t === 'sporeling' && !o.dead) {
      o.dead = 1;
      addBurst(o.x, o.y, '#8a5a86', 12);
    }
  zapFx(r.x, r.y, m.x, m.y, 'rgba(255,155,224,.7)', 320);
  addFloat(m.x, m.y - 0.9, 'THE CAP OPENS', '#fff1a8', 1.3);
  ring(m.x, m.y, '#fff1a8', 2, { w: 0.2, dur: 520 });
  bossSnd(m, { now: 1, force: 1 });
  log(`The last root tears. The Mother Spore's cap is open for ${BAK.cap()} turns and your blows land ${BAK.capHit()}x as hard!`, 'good');
}
function sporeTurn(m) {
  if (m.exp === 1) {
    addFloat(m.x, m.y - 0.9, 'cap shut', '#c9bcc4');
    log("The Mother Spore's cap closes and her roots grow back.", 'info');
  }
  if (m.exp === 1) m.grow = ROOTS.map(() => RUN.turn);
  // Her roots grow back somewhere else, one a turn and never beside you.
  if (!(m.grow && m.grow.length && m.grow[0] <= RUN.turn)) return;
  const out = [];
  for (let y = m.ar.y; y < m.ar.y + m.ar.h; y++)
    for (let x = m.ar.x; x < m.ar.x + m.ar.w; x++) {
      const q = { x, y };
      if (tiles[I(x, y)] !== 1 || !canStep(x, y) || itemAt(x, y)) continue;
      if (cheb(q, m) < 5 || cheb(q, m) > 8 || cheb(q, P) < 5 || rootsNow().some(r => cheb(r, q) < 6)) continue;
      if (DIRS.every(([dx, dy]) => inb(x + dx, y + dy) && !solid(I(x + dx, y + dy)))) out.push(q);
    }
  if (!out.length) return;
  m.grow.shift();
  const q = pick(out);
  addRoot(q.x, q.y);
  addBurst(q.x, q.y, '#8a5a86', 14);
}

/* ---------- the Forge Tyrant ---------- */
// His way: straight at T (you) and on past it, until a wall, lava or an anvil stops him. mid: where he runs, pts: all
// it marks, av: the anvil he would hit. So an anvil between you and him, or behind you, is what stops him.
function chargeLane(m, T) {
  const mid = [],
    pts = [],
    dx = T.x - m.x,
    dy = T.y - m.y,
    far = Math.max(Math.abs(dx), Math.abs(dy)),
    add = q => {
      if (!pts.some(o => o.x === q.x && o.y === q.y)) pts.push(q);
    };
  if (!far) return { mid, pts };
  for (let k = 0; k <= 30; k++) {
    const x = m.x + Math.round((dx * k) / far),
      y = m.y + Math.round((dy * k) / far);
    if (k && (!inb(x, y) || solid(I(x, y)) || tiles[I(x, y)] === 3 || !inAr(m, x, y))) break;
    const near = [[0, 0], ...DIRS].map(([a, b]) => ({ x: x + a, y: y + b })),
      av = k && near.find(q => (itemAt(q.x, q.y) || {}).k === 'ganvil');
    near.forEach(add);
    if (av) return { mid, pts, av };
    if (!k) continue;
    if (blockAt(x, y)) break;
    mid.push({ x, y });
  }
  return { mid, pts };
}
Object.assign(MINI_PAT, {
  // Charge in his own arena: see chargeLane. He does not stop behind you any more.
  bull(m) {
    const L = chargeLane(m, P);
    if (!L.mid.length) return 0;
    mwarn(m, L.pts, 1, 2, { snd: 'slam', go: 1 });
    m.go = { k: 'charge', dx: P.x - m.x, dy: P.y - m.y, way: L.mid, n: L.mid.length, t: RUN.turn + 1, av: L.av || null };
    snd('b_tyrant', m.x, m.y);
    log('The Forge Tyrant lowers his head to charge, and nothing but iron will stop him. Get out of the way!', 'bad', ONCE);
    return 5;
  }
});
// He ran into the anvil at av.
function tyrantCrash(m, av) {
  const o = itemAt(av.x, av.y),
    n = BAK.crash();
  if (!o || o.k !== 'ganvil') return;
  removeItem(o);
  stunLook(m);
  m.stun = n;
  m.stunN = 1;
  m.exp = n + 1;
  m.brkG = 1;
  m.cool = Math.max(m.cool | 0, 1);
  shake(14);
  hitStop(160);
  addBurst(av.x, av.y, '#ff8a3d', 40);
  addBurst(av.x, av.y, '#c4c8d6', 20);
  ring(av.x, av.y, '#ffb347', 2.6, { w: 0.22, dur: 520 });
  snd('explosion', av.x, av.y);
  snd('stun', m.x, m.y, { at: 0.12 });
  spill(m, av);
  m.crashes = (m.crashes | 0) + 1;
  if (m.crashes >= BAK.plates() || !RUN.items.some(q => q.k === 'ganvil')) {
    m.bare = 1;
    addFloat(m.x, m.y - 0.9, 'ARMOUR GONE', '#fff1a8', 1.3);
    log('The last of his armour falls off. Nothing protects him any more!', 'good');
  } else {
    addFloat(m.x, m.y - 0.9, 'ARMOUR SPLIT', '#fff1a8', 1.3);
    log(`The Forge Tyrant smashes into the anvil and his armour splits. Strike him for ${n} turns!`, 'good');
  }
}
// Lava runs out of a broken anvil: a pool round it that never cuts the forge in two.
function spill(m, av) {
  const was = [],
    free = D => {
      let n = 0;
      for (let y = m.ar.y; y < m.ar.y + m.ar.h; y++)
        for (let x = m.ar.x; x < m.ar.x + m.ar.w; x++) n += tiles[I(x, y)] === 1 && !blockAt(x, y) && D[I(x, y)] < 0;
      return n;
    };
  for (let dy = -2; dy <= 2; dy++)
    for (let dx = -2; dx <= 2; dx++) {
      const x = av.x + dx,
        y = av.y + dy,
        i = I(x, y);
      if (Math.abs(dx) + Math.abs(dy) > 2 || !inb(x, y) || tiles[i] !== 1 || occupied(x, y) || itemAt(x, y)) continue;
      if (man({ x, y }, P) <= 1 || fstyle[i] === 5) continue;
      was.push([i, fstyle[i]]);
      tiles[i] = 3;
      fstyle[i] = 0;
    }
  // Nothing may be cut off behind it.
  if (free(bfs(P.x, P.y, 0, true)) > 2)
    for (const [i, f] of was) {
      tiles[i] = 1;
      fstyle[i] = f;
    }
  RUN.decor = RUN.decor.filter(d => tiles[I(d.x, d.y)] !== 3);
}

/* ---------- the Undead King's three acts ---------- */
const GATE = { x: 24, y: 1 };
// The door behind you, while you are in his hall: his fight has no way out.
function hallDoor(m, shut) {
  const i = I(24, 16);
  if (!shut) {
    if (tiles[i] === 6) tiles[i] = 1;
    return;
  }
  if (tiles[i] !== 1 || !inArP(m) || occupied(24, 16)) return;
  if ((RUN.allies || []).some(a => !a.dead && !inAr(m, a.x, a.y))) return;
  tiles[i] = 6;
  snd('slam', null, null, { now: 1 });
  log('Bars crash down behind you.', 'bad');
}
// Next act. True: that was his turn.
function kingActs(m) {
  if (m.act === 1 && !m.risen) hallDoor(m, 1);
  if (!(m.gate > 0) || m.hp > m.gate) return false;
  if (m.law) lawEnd(m);
  RUN.warn = RUN.warn.filter(w => !w.mini);
  m.spentT = m.cool = m.exp = 0;
  m.act++;
  bossSnd(m, { now: 1, force: 1 });
  shake(12);
  if (m.act === 2) {
    m.gate = Math.ceil(m.mhp / 3);
    m.exp = 2;
    m.gt = 0;
    for (let x = GATE.x - 1; x <= GATE.x + 1; x++) {
      tiles[I(x, GATE.y)] = 3;
      addBurst(x, GATE.y, '#ff6a2d', 18);
    }
    const q = [0, -1, 1, 2, -2].map(d => ({ x: GATE.x + d, y: GATE.y + 1 })).find(q => (q.x === m.x && q.y === m.y) || canStep(q.x, q.y));
    if (q) {
      m._jump = { t: fxT(), dur: 420, x0: m.x, y0: m.y, h: 0.5 };
      m.x = m._dx = q.x;
      m.y = m._dy = q.y;
      m._slide = null;
      beat(420);
    }
    faceDir(m, 0, -1);
    m.busyT = RUN.turn;
    banner(kingLook() >= 3 ? '"NOT NOW. I HAVE TO HOLD IT."' : 'THE WALL CRACKS OPEN', '', '#ff8a3d');
    log('Fire breaks through the wall behind the throne. The King turns his back on you and throws his whole weight against it.', 'info');
    return true;
  }
  m.gate = 0;
  m.enraged = 1;
  m.pc = 0;
  m.cool = 2;
  m.fallT = RUN.turn + 4;
  for (let x = GATE.x - 1; x <= GATE.x + 1; x++) addBurst(x, GATE.y, '#ff6a2d', 30);
  ring(GATE.x, GATE.y, '#ff6a2d', 6, { w: 0.3, dur: 800 });
  banner(kingLook() >= 3 ? '"YOU LET IT OUT."' : 'THE GATE BURSTS', '', '#ff5a3a');
  log('His arms give way and the gate bursts. Hell eats into the hall from the edges. He has nothing left but you.', 'bad');
  return true;
}
// Act two: he never lifts a hand against you. What comes through the gate does.
function gateTurn(m) {
  m.exp = 2;
  m.busyT = RUN.turn;
  faceDir(m, 0, -1);
  const n = (m.gt = (m.gt | 0) + 1),
    left = (m.hp - m.gate) / Math.max(1, m.mhp / 3);
  if (n % 9 === 4 && canSummon(1)) {
    // No experience from them, however long you wait.
    m.waves = 8;
    if (summon(m, 'imp', 1)) log('An imp slips through the gap.', 'bad', ONCE);
  }
  if (n % 3 !== 1) return;
  // By turns down the middle and down both sides of him, so there is a time to stand behind him and a time to go.
  const cols = ((n / 3) | 0) % 2 ? [-4, -3, -2, 2, 3, 4] : [-1, 0, 1],
    warn = RUN.warn.slice();
  // The more he is hurt, the wider it opens: another stream down where you stand.
  const run = far => {
    RUN.warn = warn.slice();
    const xs = new Set(cols.map(c => GATE.x + c));
    if (far) for (const c of [-1, 0, 1]) xs.add(P.x + c);
    for (const x of xs)
      for (let y = m.ar.y; y < m.ar.y + m.ar.h; y++)
        mwarn(m, [{ x, y }], 1 + Math.floor((y - m.ar.y) / 5), 1.4, { fire: 1, snd: 'hellfire', src: 'the fire of Hell' });
    return fairNow();
  };
  if (!(left < 0.6 && Math.abs(P.x - GATE.x) > 5 && run(1)) && !run(0)) RUN.warn = warn;
  else {
    snd('b_dark', m.x, m.y);
    log('Fire pours past him down the hall. Step out of its way, then get back to him.', 'bad', ONCE);
  }
}
// Act three: a ring of the hall falls into the fire, three times, down to the middle.
function hallFalls(m) {
  if (!(m.fallT <= RUN.turn) || m.law || RUN.warn.length || (m.falls3 | 0) >= 3) return false;
  const a = m.ar,
    b = { x: a.x + 3, y: a.y + 1, w: a.w - 6, h: a.h - 2 },
    pts = [];
  for (let y = a.y; y < a.y + a.h; y++)
    for (let x = a.x; x < a.x + a.w; x++) if (!inRm2(b, x, y)) pts.push({ x, y });
  mwarn(m, pts, 3, 1, { lava: 1, fire: 1, snd: 'hellfire', src: 'the falling hall' });
  if (!fairNow()) {
    RUN.warn = [];
    m.fallT = RUN.turn + 2;
    return false;
  }
  // His own tile is never marked: it goes with the rest.
  if (!inRm2(b, m.x, m.y)) m.hop = RUN.turn + 3;
  m.ar = b;
  m.falls3 = (m.falls3 | 0) + 1;
  m.fallT = RUN.turn + 11;
  snd('b_seal', null, null, { now: 1 });
  log('The edge of the hall cracks. Get to the middle!', 'bad');
  return true;
}
function fallAway(x, y) {
  const i = I(x, y);
  if (tiles[i] !== 1) return;
  tiles[i] = 3;
  fstyle[i] = 0;
  RUN.decor = RUN.decor.filter(d => d.x !== x || d.y !== y);
  for (const o of RUN.mons) if (!o.dead && o.x === x && o.y === y && !MON[o.t].boss) killMon(o);
}
// Off the falling edge, to the nearest tile that stays.
function kingHop(m) {
  if (!m.hop || m.hop > RUN.turn) return false;
  m.hop = 0;
  if (inAr(m, m.x, m.y)) return false;
  let best = null;
  for (let y = m.ar.y; y < m.ar.y + m.ar.h; y++)
    for (let x = m.ar.x; x < m.ar.x + m.ar.w; x++)
      if (canStep(x, y) && (!best || man({ x, y }, m) < man(best, m))) best = { x, y };
  if (!best) return false;
  m._jump = { t: fxT(), dur: 300, x0: m.x, y0: m.y, h: 1 };
  m.x = m._dx = best.x;
  m.y = m._dy = best.y;
  m._slide = null;
  return true;
}
// After his biggest attacks in act three he goes down on one knee.
function kingSpent(m) {
  if (!m.spentT || m.spentT > RUN.turn) return false;
  m.spentT = 0;
  miniOpen(m, BAK.spent());
  m.still = RUN.turn + BAK.spent();
  m.cool = Math.max(m.cool | 0, BAK.spent());
  addFloat(m.x, m.y - 0.5, 'spent', '#c9a7ff');
  log('He sinks to one knee, spent. Strike now!', 'good', ONCE);
  return true;
}
// What a boss does before its usual turn (miniAct). True: nothing more this turn.
function arenaTurn(m) {
  if (m.t === 'warden') wallsDown();
  if (m.sty === 'cap') sporeTurn(m);
  if (m.sty !== 'law') return false;
  if (kingActs(m)) return true;
  if (m.act === 2) {
    gateTurn(m);
    return true;
  }
  if (m.act !== 3) return false;
  return kingHop(m) || kingSpent(m) || (!m.risen && hallFalls(m));
}
// The whole room is lit while a boss fights in it (computeFOV).
function litArena() {
  if (RUN.mode !== 'normal' || visP() < 5) return null;
  // All of Hell lies open on the chase.
  if (RUN.chase && RUN.floor === 11) return { x: 0, y: 0, w: MW, h: MH };
  const m = RUN.mons && RUN.mons.find(m => m.ar && !m.dead && isMini(m));
  return m && !m.risen && (inArP(m) || (m.ar0 && inRm2(m.ar0, P.x, P.y))) ? m.ar0 || m.ar : null;
}
// Gold frames on the anvils he would run into, and on what opens the Mother Spore.
function drawArena(t, ox, oy) {
  if (RUN.chase && RUN.floor === 11) return drawChase(t, ox, oy);
  if (RUN.gf && RUN.floor === 12) return drawGateFight(t, ox, oy);
  const g = RUN.mons.find(m => m.go && m.go.av && !m.dead),
    cap = RUN.mons.find(m => m.sty === 'cap' && !m.dead && !isExposed(m)),
    at = g ? [g.go.av] : cap ? rootsNow().filter(r => show[I(r.x, r.y)]) : [],
    pz = reduced ? 0.8 : 0.6 + 0.4 * Math.sin(t / 160);
  for (const q of at) {
    cx.fillStyle = `rgba(255,214,90,${0.25 + 0.15 * pz})`;
    cx.fillRect(ox + q.x * TS, oy + q.y * TS, TS, TS);
    cx.strokeStyle = `rgba(255,246,200,${0.6 + 0.4 * pz})`;
    cx.lineWidth = Math.max(3, TS * 0.1);
    cx.strokeRect(ox + q.x * TS + 2, oy + q.y * TS + 2, TS - 4, TS - 4);
  }
}
