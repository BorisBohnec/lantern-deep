// Minibosses (8.8): the Bone Warden (floor 3), the Mother Spore (6) and the Forge Tyrant (9).
// They are slower than you and hit hard with patterns of marked tiles (rows, spears, rings,
// checkerboards, bands) that a perfect player can always step out of in the turns they give.
// Each takes half damage except from the side that glows (m.ws: 0 north, 1 east, 2 south, 3 west);
// that side moves after every 2 patterns. Few or no adds, except the Mother Spore's sporelings.
const SIDES = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0]
];
// Satan in his new fight is one too (sty 'gate'), and while he walks (sty 'walk').
const isMini = m => !!(m && MON[m.t] && (MON[m.t].mini || m.sty === 'gate' || m.sty === 'walk'));
// 9.0 weak spot tuning. Boris sets the numbers; window.__tune overrides them for testing.
const WSK = {
  // Stagger bar size, as a share of the boss's max health.
  stagCap: () => TUNE('stagCap') ?? 0.3,
  // Each break makes the next bar this much bigger (0.5 = +50%).
  stagGrow: () => TUNE('stagGrow') ?? 0.5,
  // Stagger fill per point of damage dealt to the glowing side. Nothing else fills it (11.5).
  stagWeak: () => TUNE('stagWeak') ?? 1.5,
  // Turns a broken boss stays stunned (and exposed).
  stagStun: () => TUNE('stagStun') ?? 2,
  // Share of the Riposte bar a break fills (9.4, was all of it).
  stagRip: () => TUNE('stagRip') ?? 0.5,
  // Knight (13.4): share of the first stagger bar Shield bash fills on top of its damage. Later bars are
  // bigger, so it fills less of them.
  bashFill: () => TUNE('bashFill') ?? 0.5
};
// Exposed (9.2): only ever the player's doing, by filling the stagger bar or keeping a law (combat/laws.js).
const isExposed = m => (m.exp | 0) > 0 || !!m.bare;
// Is q on the glowing side of m? A tile on the diagonal counts for both of its sides.
function onWeak(m, q) {
  const dx = q.x - m.x,
    dy = q.y - m.y;
  if (!dx && !dy) return false;
  const [wx, wy] = SIDES[m.ws | 0];
  return wx
    ? Math.sign(dx) === wx && Math.abs(dx) >= Math.abs(dy)
    : Math.sign(dy) === wy && Math.abs(dy) >= Math.abs(dx);
}
// Who a hit came from: an ally (dmgFrom), a blast's centre (fxFrom) or you.
let dmgFrom = null;
// Half damage unless the hit comes from the glowing side, or the boss is exposed. Burning and
// poison always do half. Only hits on the glowing side fill the stagger bar and can stun (11.5, m.lit),
// also while the boss is exposed. A companion's bite never does either (12.0).
function miniGuard(m, d, kind) {
  if (m.sty && d > 0) return styGuard(m, d, kind);
  if (m.ws == null || d <= 0) return d;
  const src = (kind === 'ally' && dmgFrom) || fxFrom || P,
    dot = kind === 'burn' || kind === 'poison';
  const weak = !dot && onWeak(m, src);
  m.lit = weak && !(kind === 'ally' && src.pet) ? 1 : 0;
  if (weak || (!dot && isExposed(m))) {
    if (MARKK[kind] || kind === 'ally')
      addFloat(m.x, m.y - 0.45, isExposed(m) ? 'exposed' : 'weak spot', '#fff1a8');
    if (m.lit) miniStagger(m, d * WSK.stagWeak());
    return d;
  }
  if ((m.gTold | 0) < 3 && !dot) {
    m.gTold = (m.gTold | 0) + 1;
    addFloat(m.x, m.y - 0.45, 'guarded', '#c9bcc4');
  }
  return Math.max(1, Math.round(d / 2));
}
const stagMax = m => Math.max(5, Math.round(m.mhp * WSK.stagCap() * (1 + WSK.stagGrow() * (m.brk | 0))));
// Fill the stagger bar; full, the boss breaks: stunned and exposed for a few turns, and your
// Riposte meter fills by half (stagRip).
function miniStagger(m, n) {
  if (!(n > 0) || m.dead || m.stun > 0) return;
  m.stag = (m.stag || 0) + n;
  if (m.stag < stagMax(m)) return;
  const t = WSK.stagStun();
  m.stag = 0;
  m.brk = (m.brk | 0) + 1;
  stunLook(m);
  goOff(m);
  m.stun = Math.max(m.stun || 0, t);
  m.stunN = 1;
  // Set during your turn, so one more: the countdown ticks before your next move.
  m.exp = Math.max(m.exp | 0, t + 1);
  m.cool = Math.max(m.cool | 0, 1);
  shake(8);
  hitStop(120);
  ring(m.x, m.y, '#fff1a8', 1.8, { w: 0.2, dur: 420 });
  addBurst(m.x, m.y, '#fff1a8', 16);
  addFloat(m.x, m.y - 0.9, 'STAGGERED', '#fff1a8', 1.3);
  snd('stun', m.x, m.y);
  log(`${cap(nm(m))} staggers! It is stunned and open from every side for ${t} turns.`, 'good', SEEN);
  // Your Riposte gains once this blow is done (miniTick), so the blow that breaks it doesn't spend it.
  m.brkG = 1;
  tutEv('stagger');
}
// Knight (13.4, Boris): Shield bash on the glowing side fills a big part of the stagger bar. It used to open the guard.
function miniBash(m) {
  if (m.ws != null && m.lit) miniStagger(m, m.mhp * WSK.stagCap() * WSK.bashFill());
}
// Opens the guard for your next n turns (set in your turn, so one more).
function miniOpen(m, n) {
  if (!(n > 0) || (m.ws == null && !m.sty)) return;
  m.exp = Math.max(m.exp | 0, n + 1);
  addFloat(m.x, m.y - 0.9, 'guard open!', '#fff1a8', 1.15);
}
// Called once a world turn for each miniboss, before it acts: exposure counts down.
function miniTick(m) {
  if (m.exp > 0) m.exp--;
  if (m.brkG) {
    m.brkG = 0;
    if (RUN.active && !P.dead && (P.guard || 0) < guardCap()) addGuard(guardCap() * WSK.stagRip(), 1);
  }
}
// The guards speak with the King's voice (story), and say how each is opened.
const VOICE = {
  warden: 'The Bone Warden speaks, and the voice is not his own: "No further." His bones wall you in.',
  spore: 'A voice comes out of the Mother Spore, the same as the Warden\'s: "Turn round." Her cap is shut: cut one of her roots and it opens.',
  tyrant: 'The Forge Tyrant speaks with the voice you know by now: "Go home." His armour is whole: make him charge into an anvil.',
  king: 'The voice was his all along. Keep his laws and his guard opens.'
};
function miniInit(m) {
  // A King from a save made before 8.8 gets his throne hall as his arena.
  if (m.t === 'king' && !m.ar && RUN.floor === 10 && RUN.mode !== 'arena')
    m.ar = { x: 8, y: 2, w: 32, h: 14 };
  m.pc = 0;
  m.cool = 2;
  m.mvT = 0;
  if (m.ar && VOICE[m.t]) log(VOICE[m.t], 'info');
  if (m.sty) return;
  m.ws = ri(0, 3);
  if (!RUN.miniTold) {
    RUN.miniTold = 1;
    log(
      `${cap(nm(m))} guards every side but one. Strike it from the gold tile on the side that glows: anywhere else your blows do half. Only blows on the glowing side fill its stagger bar and stun it.`,
      'info'
    );
  }
}
function miniShift(m) {
  if (m.ws == null) return;
  const opts = [0, 1, 2, 3].filter(k => k !== m.ws),
    open = opts.filter(k => inb(m.x + SIDES[k][0], m.y + SIDES[k][1]) && !solid(I(m.x + SIDES[k][0], m.y + SIDES[k][1])));
  // Never against a wall or a pillar.
  m.ws = pick(open.length ? open : opts);
  addBurst(m.x + SIDES[m.ws][0] * 0.5, m.y + SIDES[m.ws][1] * 0.5, '#fff1a8', 10);
  if (show[I(m.x, m.y)]) addFloat(m.x, m.y - 0.6, 'guard shifts', '#fff1a8');
}
// A miniboss keeps to its arena (m.ar): its patterns stay inside, and it never steps out.
const inAr = (m, x, y) => !m.ar || (x >= m.ar.x && x < m.ar.x + m.ar.w && y >= m.ar.y && y < m.ar.y + m.ar.h);
// Marks tiles for one pattern. delay 0: it lands after your next move; 1: after two; and so on.
function mwarn(m, pts, delay, k, o) {
  const dmg = Math.round(m.atk * k),
    t = RUN.turn + delay;
  for (const q of pts) {
    if (!inb(q.x, q.y) || solid(I(q.x, q.y)) || (q.x === m.x && q.y === m.y) || !inAr(m, q.x, q.y)) continue;
    if (RUN.warn.some(w => w.x === q.x && w.y === q.y && w.t === t)) continue;
    RUN.warn.push(
      Object.assign({ x: q.x, y: q.y, t, d: dmg, src: nm(m), poison: 0, burst: 0, mini: 1, by: warnBy(m) }, o || {})
    );
  }
}
// Tiles in a straight line from m, stopping at the first wall.
function lineP(m, dx, dy, len, from) {
  const out = [];
  for (let k = from || 1; k <= len; k++) {
    const x = m.x + dx * k,
      y = m.y + dy * k;
    if (!inb(x, y) || solid(I(x, y))) break;
    out.push({ x, y });
  }
  return out;
}
const ringP = (c, r) => {
  const out = [];
  for (let y = c.y - r; y <= c.y + r; y++)
    for (let x = c.x - r; x <= c.x + r; x++)
      if (Math.max(Math.abs(x - c.x), Math.abs(y - c.y)) === r) out.push({ x, y });
  return out;
};
const DIAG = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1]
];
// Can you walk off these tiles in n moves?
function wayOff(pts, n) {
  const on = q => pts.some(p => p.x === q.x && p.y === q.y);
  let at = [{ x: P.x, y: P.y }];
  for (let k = 0; ; k++) {
    if (at.some(q => !on(q))) return true;
    if (k === n) return false;
    at = at.flatMap(q => DIRS.map(([dx, dy]) => ({ x: q.x + dx, y: q.y + dy })).filter(q => canStep(q.x, q.y)));
  }
}
// Each pattern marks its tiles and returns how many turns the boss rests before the next one.
const MINI_PAT = {
  // Bone spears: four lines straight out of the Warden. One step sideways clears them.
  spears(m) {
    // In his crypt the spears stay as walls, with gaps close to him and halfway.
    const pts = [],
      far = [];
    for (const [dx, dy] of SIDES)
      lineP(m, dx, dy, 8).forEach((q, k) => (m.ar && k > 1 && k !== 4 ? far : pts).push(q));
    mwarn(m, pts, 0, 2, { snd: 'slam' });
    mwarn(m, far, 0, 2, { snd: 'slam', wall: 1 });
    snd('b_raise', m.x, m.y);
    log('The Bone Warden plants its halberd: bone spears burst out in four lines!', 'bad', ONCE);
    return 3;
  },
  // Grave rows: every other row (or column) around the Warden, then the rows between them a turn
  // later. Step across, then back.
  rows(m) {
    const hz = R() < 0.5,
      a = [],
      b = [];
    for (let v = -4; v <= 4; v++)
      for (let u = -5; u <= 5; u++) {
        const q = hz ? { x: m.x + u, y: m.y + v } : { x: m.x + v, y: m.y + u };
        (Math.abs(v) % 2 === 0 ? a : b).push(q);
      }
    mwarn(m, a, 0, 1.8, { snd: 'slam' });
    mwarn(m, b, 1, 1.8, { snd: 'slam' });
    snd('b_warden', m.x, m.y);
    log(
      `Graves split open in ${hz ? 'rows' : 'columns'}, then the ones between them. Step across, then back!`,
      'bad'
    );
    return 4;
  },
  // Gaze: no tile is marked. Whoever looks at him when it strikes is hit (facing.js): turn away, or put a
  // pillar in between.
  gaze(m) {
    m.gz = { t: RUN.turn + 1, d: Math.round(m.atk * 2.2) };
    faceDir(m, P.x - m.x, P.y - m.y);
    snd('b_wardShield', m.x, m.y);
    log("The Bone Warden's empty eyes flare up. Look away before they strike!", 'bad', ONCE);
    return 4;
  },
  // Bone cage: the ring around the Warden and four diagonal spears. Step straight away from it.
  cage(m) {
    const pts = ringP(m, 1);
    for (const [dx, dy] of DIAG) pts.push(...lineP(m, dx, dy, 6, 2));
    mwarn(m, pts, 0, 2, { snd: 'slam' });
    snd('b_wardShield', m.x, m.y);
    log('Bones snap shut around the Warden and spear out on the diagonals!', 'bad', ONCE);
    return 3;
  },
  // Grave (13.6): the ring around him bursts, and he sinks away and comes up across the crypt (graveRise).
  grave(m) {
    const q = graveSpot(m);
    if (!q) return MINI_PAT.cage(m);
    mwarn(m, ringP(m, 1), 0, 2, { snd: 'slam', go: 1 });
    m.go = { k: 'grave', x: q.x, y: q.y, t: RUN.turn };
    snd('b_wardShield', m.x, m.y);
    log('The Bone Warden sinks into the ground. He will come up elsewhere, behind a ring of bone with one way in.', 'bad', ONCE);
    return 4;
  },
  // Spore pulse: rings that spread out one tile a turn. Let the inner ring burst, then step inside it.
  pulse(m) {
    const far = m.sty ? 6 : 5;
    for (let r = 1; r <= far; r++) mwarn(m, ringP(m, r), r - 1, 1.4, { poison: 3, snd: 'sporeBurst' });
    snd('b_sporeSwell', m.x, m.y);
    log(
      'The Mother Spore pulses: rings of spores spread outward. Slip inside a ring once it has burst!',
      'bad'
    );
    return far + 1;
  },
  // Spore lances: an X of spores through the Mother Spore. Step off the diagonal.
  lances(m) {
    const pts = ringP(m, 1);
    for (const [dx, dy] of DIAG) pts.push(...lineP(m, dx, dy, 8, 2));
    mwarn(m, pts, 0, 1.6, { poison: 3, snd: 'sporeBurst' });
    snd('b_spore', m.x, m.y);
    log('Spore lances shoot out on the diagonals!', 'bad', ONCE);
    return 3;
  },
  // Blooms: crosses of spores, one on you and others nearby. Two steps get you clear.
  blooms(m) {
    const cs = [{ x: P.x, y: P.y }];
    for (let t = 0; t < 30 && cs.length < 5; t++) {
      const q = { x: P.x + ri(-5, 5), y: P.y + ri(-5, 5) };
      if (inb(q.x, q.y) && !solid(I(q.x, q.y)) && cs.every(c => man(c, q) >= 4) && cheb(q, m) >= 2)
        cs.push(q);
    }
    const pts = [];
    for (const c of cs) pts.push(c, ...DIRS.map(([dx, dy]) => ({ x: c.x + dx, y: c.y + dy })));
    mwarn(m, pts, 1, 1.5, { poison: 4, snd: 'sporeBurst' });
    snd('b_sporeSwell', m.x, m.y);
    log('Spore blooms swell up around you!', 'bad', ONCE);
    return 4;
  },
  // Molten rain: a checkerboard around the Tyrant, then the other colour a turn later.
  rain(m) {
    const a = [],
      b = [];
    for (let y = m.y - 4; y <= m.y + 4; y++)
      for (let x = m.x - 4; x <= m.x + 4; x++) ((x + y + m.x + m.y) % 2 === 0 ? a : b).push({ x, y });
    mwarn(m, a, 0, 1.8, { fire: 1, snd: 'hellfire' });
    mwarn(m, b, 1, 1.8, { fire: 1, snd: 'hellfire' });
    snd('b_tyrant', m.x, m.y);
    log('Molten rain falls in a checkerboard, then on the squares between. Step aside, then back!', 'bad', ONCE);
    return 4;
  },
  // Hammer quake: a band three tiles wide from the Tyrant toward you. Two steps sideways clear it.
  quake(m) {
    const dir =
        Math.abs(P.x - m.x) >= Math.abs(P.y - m.y)
          ? [Math.sign(P.x - m.x) || 1, 0]
          : [0, Math.sign(P.y - m.y) || 1],
      perp = [dir[1], dir[0]],
      pts = [];
    for (const w of [-1, 0, 1]) {
      const o = { x: m.x + perp[0] * w, y: m.y + perp[1] * w };
      for (let k = w ? 0 : 1; k <= 10; k++) {
        const x = o.x + dir[0] * k,
          y = o.y + dir[1] * k;
        if (!inb(x, y) || solid(I(x, y))) break;
        pts.push({ x, y });
      }
    }
    // Boxed in beside him, two steps are not enough: he leaps instead (11.7).
    if (!wayOff(pts, 2)) return MINI_PAT.drop(m);
    mwarn(m, pts, 1, 2.2, { snd: 'slam' });
    snd('b_raise', m.x, m.y);
    log('The Forge Tyrant raises its hammer toward you: a quake will run down that band!', 'bad', ONCE);
    return 4;
  },
  // Charge (11.7): a lane three tiles wide toward you, and two moves later he runs down it, two tiles
  // past you (goTurn). Two steps sideways clear it; then his back glows and he stands winded. Against a wall it is
  // a quake.
  charge(m) {
    const [dx, dy] =
        Math.abs(P.x - m.x) >= Math.abs(P.y - m.y)
          ? [Math.sign(P.x - m.x) || 1, 0]
          : [0, Math.sign(P.y - m.y)],
      path = lineP(m, dx, dy, Math.max(4, Math.abs(dx ? P.x - m.x : P.y - m.y) + 2)).filter(q => inAr(m, q.x, q.y));
    if (path.length < 2) return MINI_PAT.quake(m);
    const pts = path.slice();
    for (const w of [-1, 1])
      for (let k = 0; k <= path.length; k++) {
        const x = m.x + dy * w + dx * k,
          y = m.y + dx * w + dy * k;
        if (!inb(x, y) || solid(I(x, y))) break;
        pts.push({ x, y });
      }
    if (!wayOff(pts, 2)) return MINI_PAT.drop(m);
    mwarn(m, pts, 1, 2, { snd: 'slam', go: 1 });
    m.go = { k: 'charge', dx, dy, n: path.length, t: RUN.turn + 1 };
    snd('b_tyrant', m.x, m.y);
    log('The Forge Tyrant lowers his head to charge. Get out of the lane, then strike his back!', 'bad', ONCE);
    // Long enough to walk round behind him and strike twice.
    return 7;
  },
  // Leap (11.7): he comes down where you stand two moves later, and a turn after that a shockwave runs
  // through the ring around it. Get two tiles away, then one more, or back in beside him.
  drop(m) {
    const c = { x: P.x, y: P.y };
    mwarn(m, [c, ...ringP(c, 1)], 1, 2.2, { snd: 'slam', go: 1 });
    mwarn(m, ringP(c, 2), 2, 1.6, { fire: 1, snd: 'hellfire', go: 1 });
    m.go = { k: 'drop', x: c.x, y: c.y, t: RUN.turn + 1 };
    snd('b_raise', m.x, m.y);
    log('The Forge Tyrant crouches to leap at you. A ring of fire will follow where he lands!', 'bad', ONCE);
    return 5;
  },
  // Forge star: the ring around the Tyrant and eight lines out of it. Two steps reach a gap.
  star(m) {
    const pts = ringP(m, 1);
    for (const [dx, dy] of SIDES.concat(DIAG)) pts.push(...lineP(m, dx, dy, 7, 2));
    mwarn(m, pts, 1, 2.2, { fire: 1, snd: 'hellfire' });
    snd('b_tyrant', m.x, m.y);
    log('Cracks of fire race out of the Forge Tyrant in eight lines!', 'bad', ONCE);
    return 4;
  }
};
// The Undead King (8.8) fights the same way in his throne hall, in two phases.
Object.assign(MINI_PAT, {
  // Royal decree: bands three tiles wide in four directions through the King. Three moves to get clear.
  decree(m) {
    const pts = [];
    for (const [dx, dy] of SIDES)
      for (const w of [-1, 0, 1])
        for (let k = w ? 0 : 1; k <= 15; k++) {
          const x = m.x + dy * w + dx * k,
            y = m.y + dx * w + dy * k;
          if (!inb(x, y) || solid(I(x, y))) break;
          pts.push({ x, y });
        }
    mwarn(m, pts, 2, 1.6, { snd: 'slam' });
    if (m.act === 3) m.spentT = RUN.turn + 3;
    snd('b_king', m.x, m.y);
    log('The Undead King raises his sceptre: a royal decree will crash down in a great cross!', 'bad', ONCE);
    return 5;
  },
  // Shadow sweep: a wall of darkness crosses the hall from the far end, three columns a turn, with a
  // gap two rows wide near you. Be in the gap when it reaches you.
  sweep(m) {
    const ar = m.ar || { x: 1, y: 1, w: MW - 2, h: MH - 2 },
      x0 = ar.x,
      x1 = ar.x + ar.w - 1,
      fromLeft = P.x - x0 > x1 - P.x,
      gy = clamp(P.y + ri(-3, 3), ar.y + 1, ar.y + ar.h - 3);
    let last = 0;
    for (let k = 0; k <= x1 - x0; k++) {
      const x = fromLeft ? x0 + k : x1 - k,
        pts = [];
      for (let y = ar.y; y < ar.y + ar.h; y++) if (y !== gy && y !== gy + 1) pts.push({ x, y });
      last = Math.floor(k / 3);
      mwarn(m, pts, last, 1.8, { snd: 'b_dark' });
    }
    if (m.act === 3) m.spentT = RUN.turn + last + 1;
    snd('b_dark', m.x, m.y);
    log('A wall of shadow sweeps across the hall. Find the gap before it reaches you!', 'bad', ONCE);
    return last + 2;
  },
  // Shadow hands: crosses grasping at you and nearby. Two steps get you clear.
  hands(m) {
    const cs = [{ x: P.x, y: P.y }];
    for (let t = 0; t < 30 && cs.length < 3; t++) {
      const q = { x: P.x + ri(-5, 5), y: P.y + ri(-5, 5) };
      if (inb(q.x, q.y) && !solid(I(q.x, q.y)) && cs.every(c => man(c, q) >= 4) && cheb(q, m) >= 2)
        cs.push(q);
    }
    const pts = [];
    for (const c of cs) pts.push(c, ...DIRS.map(([dx, dy]) => ({ x: c.x + dx, y: c.y + dy })));
    mwarn(m, pts, 1, 1.6, { snd: 'b_dark' });
    snd('b_dark', P.x, P.y);
    log('Shadowy hands claw up out of the floor around you!', 'bad', ONCE);
    return 3;
  },
  // Crown of thorns: the ring around the King and long diagonal spikes. One step clears it.
  crown(m) {
    const pts = ringP(m, 1);
    for (const [dx, dy] of DIAG) pts.push(...lineP(m, dx, dy, 15, 2));
    mwarn(m, pts, 0, 1.8, { snd: 'slam' });
    snd('b_king', m.x, m.y);
    log('A crown of thorns bursts out of the Undead King!', 'bad', ONCE);
    return 3;
  },
  // Shadow rain: a checkerboard around you, then the other colour a turn later.
  shade(m) {
    const a = [],
      b = [];
    for (let y = P.y - 4; y <= P.y + 4; y++)
      for (let x = P.x - 4; x <= P.x + 4; x++) ((x + y + P.x + P.y) % 2 === 0 ? a : b).push({ x, y });
    mwarn(m, a, 0, 1.5, { snd: 'b_dark' });
    mwarn(m, b, 1, 1.5, { snd: 'b_dark' });
    snd('b_dark', P.x, P.y);
    log('Shadow rains down around you in a checkerboard, then on the squares between!', 'bad', ONCE);
    return 4;
  }
});
const MINI_CYCLE = {
  king: ['decree', 'sweep', 'hands'],
  king2: ['crown', 'shade', 'sweep', 'hands', 'decree'],
  // In their own arenas (combat/boss-arenas.js): act three, the shut and the open cap, the armoured Tyrant.
  king3: ['crown', 'decree', 'shade', 'hands', 'sweep'],
  wardenA: ['spears', 'rows', 'grave', 'rows', 'gaze', 'spears', 'rows'],
  sporeA: ['blooms', 'pulse', 'lances'],
  sporeO: ['lances', 'blooms'],
  tyrantA: ['bull', 'drop', 'bull', 'rain'],
  tyrantA2: ['star', 'bull', 'drop', 'bull', 'rain'],
  warden: ['spears', 'gaze', 'rows', 'cage'],
  spore: ['pulse', 'lances', 'blooms'],
  tyrant: ['drop', 'charge', 'rain'],
  tyrant2: ['star', 'charge', 'drop', 'quake', 'rain']
};
// The move a miniboss plays for each pattern; any other is its spell.
const PAT_ANIM = {
  cage: 'cage',
  grave: 'cage',
  lances: 'lances',
  quake: 'quake',
  star: 'quake',
  drop: 'quake',
  sweep: 'dark',
  hands: 'dark',
  shade: 'dark'
};
// The Tyrant's charge and leap (11.7). m.go = { k, t, ... }: t is the last turn before he moves, like a
// marked tile's t. His marks carry go: 1. Runs before the marks land, so he arrives with the blow.
function goTurn() {
  for (const m of RUN.mons) {
    const g = m.go;
    if (!g || m.dead || g.t >= RUN.turn) continue;
    m.go = null;
    if (g.k === 'grave') {
      graveRise(m, g);
      continue;
    }
    if (g.k === 'gate') {
      gateCharge(m, g);
      continue;
    }
    const x0 = m.x,
      y0 = m.y;
    if (g.k === 'charge') {
      const path = [];
      for (let k = 0; k < g.n; k++) {
        const q = g.way ? g.way[k] : { x: m.x + g.dx, y: m.y + g.dy };
        if (!canStep(q.x, q.y)) break;
        path.push({ x: m.x, y: m.y });
        m.x = q.x;
        m.y = q.y;
      }
      faceDir(m, g.dx, g.dy);
      const dur = Math.min(420, 90 + 35 * path.length);
      if (path.length) {
        slideTo(m, x0, y0, fxT(), dur);
        m._slide.run = 1;
      }
      beat(dur);
      // Into an anvil: his armour splits. Anything else only takes his breath.
      if (g.av && path.length === g.n) tyrantCrash(m, g.av);
      else {
        if (!m.sty) m.ws = SIDES.findIndex(([x, y]) => x === -g.dx && y === -g.dy);
        if (show[I(m.x, m.y)]) addFloat(m.x, m.y - 0.6, 'winded', '#fff1a8');
        // Time to strike his back: he neither walks nor swings.
        m.still = RUN.turn + (m.sty ? 2 : 3);
      }
      // Every step hurts a foe the Rogue poisoned (moveMon), these too.
      if (path.length && P.cls === 'rogue' && m.poison > 0) damageMon(m, poisonStep() * path.length, false, 'poison');
      if (m.dead) continue;
      // White-hot: the tiles he ran over burn after your next move.
      if (m.enraged) mwarn(m, path, 0, 1.2, { fire: 1, snd: 'hellfire' });
    } else {
      const q = [g, ...ringP(g, 1).sort((a, b) => man(a, m) - man(b, m))].find(
        q => (q.x === m.x && q.y === m.y) || (inAr(m, q.x, q.y) && canStep(q.x, q.y))
      );
      monAnim(m, 'quake', [60, 300, 480, 640]);
      if (q) {
        m.x = q.x;
        m.y = q.y;
      }
      m._jump = { t: fxT(), dur: 300, x0, y0, h: 1.6 };
      m._slide = null;
      m._dx = m.x;
      m._dy = m.y;
      beat(300);
      if (seen[I(g.x, g.y)]) ring(g.x, g.y, '#ff8a3d', 1.8, { gnd: 1, dur: 420 });
    }
    shake(10);
  }
}
// A stun or his death stops the move, and its marks go out.
function goOff(m) {
  if (!m.go) return;
  m.go = null;
  RUN.warn = RUN.warn.filter(w => !w.go);
  if (m.hp > 0) log(`${cap(nm(m))} never gets to move: his marks go out.`, 'good');
}
const cycleOf = m =>
  m.act === 3
    ? 'king3'
    : m.sty === 'cap'
      ? isExposed(m)
        ? 'sporeO'
        : 'sporeA'
      : m.sty === 'arm'
        ? m.enraged
          ? 'tyrantA2'
          : 'tyrantA'
        : m.t === 'warden' && m.ar
          ? 'wardenA'
          : m.enraged && MINI_CYCLE[m.t + 2]
            ? m.t + 2
            : m.t;
function miniAct(m, d) {
  if (m.sty === 'gate') return gateAct(m);
  if (m.sty === 'walk') return walkAct(m);
  if (m.mvT == null) miniInit(m);
  if (arenaTurn(m)) return;
  const B = MON[m.t];
  // The Warden calls one skeleton at 60% health and one at 30%; the Mother Spore buds sporelings.
  if (m.t === 'warden') {
    const th = [0.6, 0.3][m.calls | 0];
    if (th && m.hp < m.mhp * th) {
      m.calls = (m.calls | 0) + 1;
      if (canSummon(2) && summon(m, 'skel', 1)) {
        log('The Bone Warden calls up a guard.', 'bad', ONCE);
        return;
      }
    }
  } else if (m.t === 'spore' && (m.sty ? m.tick % 9 === 3 && !isExposed(m) && canSummon(3) : m.tick % 6 === 3 && canSummon(4)) && summon(m, 'sporeling', 1)) {
    // A longer fight than it was: her brood never grows into something worse.
    if (m.sty) m.waves = Math.min(m.waves, 8);
    log('Sporelings bud from the Mother Spore.', 'bad', ONCE);
    return;
  }
  // The King calls two guards at 75% health; at half he rages: two hounds, faster patterns, full speed.
  if (m.t === 'king') {
    if (!m.called && m.hp < m.mhp * 0.75) {
      m.called = 1;
      if (canSummon(4) && summon(m, 'skel', 2)) {
        log('The Undead King calls his guards.', 'bad', ONCE);
        return;
      }
    }
    if (!m.enraged && !m.sty && m.hp < m.mhp / 2) {
      m.enraged = 1;
      m.pc = 0;
      bossSnd(m, { now: 1, force: 1 });
      shake(10);
      log('The Undead King roars. His crown blazes and his hounds answer.', 'bad');
      if (canSummon(4)) summon(m, 'hound', 2);
      return;
    }
  }
  // The Tyrant burns hotter at half health: he keeps pace with you, rests less and mixes in the star and quake.
  if (m.t === 'tyrant' && !m.enraged && !m.go && m.hp < m.mhp / 2) {
    m.enraged = 1;
    m.pc = 0;
    m.cool = 1;
    bossSnd(m, { now: 1, force: 1 });
    shake(10);
    addBurst(m.x, m.y, '#ff8a3d', 30);
    log('The Forge Tyrant glows white-hot. He quickens, and his charge leaves fire behind.', 'bad');
    return;
  }
  // His own law binds him: he kneels with you, and starts no attack until it has ended.
  if (m.knelt === RUN.turn) return;
  const law = m.law && RUN.turn >= m.law.at ? m.law.id : null;
  if (m.cool > 0) m.cool--;
  // He holds still while his eyes gather, or before a charge or leap.
  if (m.gz || m.go) return;
  if (m.cool <= 0 && d <= (m.ar ? 40 : 9) && !m.law) {
    const cyc = MINI_CYCLE[cycleOf(m)] || ['spears'],
      at = m.pc | 0;
    let k, n = 0;
    // The next pattern you can get out of from where you stand.
    for (let j = 0; j < cyc.length && !n; j++) {
      k = cyc[(at + j) % cyc.length];
      // The Tyrant answers a far-off foe by coming to it.
      if (m.t === 'tyrant' && d > 4 && k !== 'drop') k = m.sty ? 'bull' : 'charge';
      n = playPat(m, k);
    }
    if (!n) {
      m.cool = 1;
      m.pc = at + 1;
      return;
    }
    faceDir(m, P.x - m.x, P.y - m.y);
    monAnim(m, PAT_ANIM[k] || (HART[artName(m)]?.anims[k] ? k : 'spell'), BOSS_T);
    // With her cap open the Mother Spore reels, and without his armour the Tyrant tires.
    m.cool = n - (m.enraged && k !== 'sweep' ? 1 : 0) + (m.sty === 'cap' && isExposed(m) ? 2 : 0) + (m.bare ? 3 : 0);
    m.pc = at + 1;
    // The Tyrant's leap leaves his guard where it is, and his charge turns it himself.
    if (m.t === 'tyrant' ? !m.go : m.t === 'warden' && m.ar ? k === 'gaze' : m.pc % 2 === 0) miniShift(m);
    if (mayLaw(m, k) && m.pc > 1 && RUN.turn >= (m.lawT | 0) && !lawKing()) lawSpeak(m);
    return;
  }
  if (m.still >= RUN.turn) return;
  const prey = petPrey(m, d);
  if (prey && man(prey, m) === 1) return hitAlly(m, prey);
  if (d === 1) return hitP(m);
  // Face me: he stands his ground.
  if (B.rooted || law === 'face') return;
  // Slower than you: a step every other turn, never out of its arena. The raging King keeps pace.
  m.mvT = (m.mvT | 0) + 1;
  if (m.mvT % 2 === 0 || m.enraged || law) {
    if (prey) m.busyT = RUN.turn;
    if (m.t === 'warden' && m.ar) return wardenStep(m, prey);
    miniStep(m, prey ? bfs(prey.x, prey.y, 45, true, preyBuf) : dist);
  }
}
// The tutorial's practice guardian (m.prac): it stands still, never falls, and only uses its gaze, and
// that only while the tutorial teaches it. Its guard moves to another side after each stagger.
function pracAct(m) {
  if (m.ws == null) miniInit(m);
  if (m.hp < m.mhp / 2) {
    m.hp = m.mhp;
    addFloat(m.x, m.y - 0.6, 'mends', '#9be7c4');
  }
  if ((m.prB | 0) !== (m.brk | 0) && !isExposed(m)) {
    m.prB = m.brk;
    miniShift(m);
  }
  if (m.gz) return;
  if (m.cool > 0) m.cool--;
  if (!tutAt('gaze') || m.cool > 0 || isExposed(m) || !playerSees(m.x, m.y)) return;
  monAnim(m, HART[artName(m)]?.anims.gaze ? 'gaze' : 'spell', BOSS_T);
  m.cool = MINI_PAT.gaze(m) + 1;
}
// to: the walking distances it follows down, to you or to a companion.
function miniStep(m, to = dist) {
  const cur = to[I(m.x, m.y)];
  let best = null,
    bd = cur < 0 ? 1e9 : cur;
  for (const [dx, dy] of DIRS) {
    const nx = m.x + dx,
      ny = m.y + dy;
    if (!inb(nx, ny) || !inAr(m, nx, ny)) continue;
    const v = to[I(nx, ny)];
    if (v < 0 || v >= bd || !canStep(nx, ny)) continue;
    bd = v;
    best = [dx, dy];
  }
  if (best) moveMon(m, best[0], best[1]);
}
// Bosses can lose you (8.8): once you are out of sight or hidden they search where they last saw you,
// then go back to their post. Satan never loses you, and nothing does in the Arena.
function bossSees(m, d) {
  if (m.t === 'satan' || RUN.mode === 'arena') return true;
  if (m.den) return true;
  const sees = !hidP() && (d <= 1 || inArP(m) || (d <= sightR() + 2 && los(P.x, P.y, m.x, m.y)));
  if (sees) {
    if ((m.ai === 'search' || m.ai === 'return') && show[I(m.x, m.y)]) addFloat(m.x, m.y, '!', '#ffd166');
    m.ai = 'hunt';
    m.lkp = { x: P.x, y: P.y };
    m.lost = 0;
    return true;
  }
  // The risen King knows where you are in his tomb and comes for you, unless you hide.
  if (m.risen && !hidP()) {
    m.ai = 'search';
    m.lkp = { x: P.x, y: P.y };
    m.lost = m.reached = 0;
  }
  if (m.ai !== 'search' && m.ai !== 'return') {
    m.ai = 'search';
    m.reached = 0;
    m.lost = 0;
    m.lkp = m.lkp || { x: P.x, y: P.y };
    if (vis[I(m.x, m.y)]) {
      addFloat(m.x, m.y, '?', '#ffd166');
      log(`${cap(nm(m))} loses sight of you.`, 'info', SEEN);
    }
  }
  // Out of your sight it still strikes a companion that bites it.
  const prey = !m.go && !m.gz && !(m.still >= RUN.turn) && petPrey(m, 99);
  if (prey && man(prey, m) === 1) {
    hitAlly(m, prey);
    return false;
  }
  if (MON[m.t].rooted) return false;
  if (isMini(m) && (m.mvT = (m.mvT | 0) + 1) % 2) return false;
  // A miniboss does not leave its arena to look for you: it goes back to its post.
  if (m.ai === 'search' && m.ar && !(m.lkp && inAr(m, m.lkp.x, m.lkp.y))) m.srch = m.reached = 1;
  if (m.ai === 'search') {
    m.lost++;
    if (!m.reached && m.lkp && m.lost < 25 && stepTo(m, m.lkp.x, m.lkp.y)) return false;
    if (!m.reached) {
      m.reached = 1;
      m.srch = 6;
    }
    if (--m.srch > 0) {
      const q = pickNear((m.lkp || m).x, (m.lkp || m).y, 3);
      if (q) stepTo(m, q.x, q.y);
      return false;
    }
    m.ai = 'return';
    m.lkp = null;
    if (show[I(m.x, m.y)]) addFloat(m.x, m.y, 'lost you', '#c9bcc4');
  }
  if (m.ai === 'return' && m.hx != null) stepTo(m, m.hx, m.hy);
  return false;
}
