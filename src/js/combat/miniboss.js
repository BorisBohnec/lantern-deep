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
const isMini = m => !!(m && MON[m.t] && MON[m.t].mini);
// 9.0 weak spot tuning. Boris sets the numbers; window.__tune overrides them for testing.
const WSK = {
  // Stagger bar size, as a share of the boss's max health.
  stagCap: () => TUNE('stagCap') ?? 0.3,
  // Each break makes the next bar this much bigger (0.5 = +50%).
  stagGrow: () => TUNE('stagGrow') ?? 0.5,
  // Stagger fill per point of damage: weak spot (or exposed) hits, and guarded hits (already halved).
  stagWeak: () => TUNE('stagWeak') ?? 1.5,
  stagGuard: () => TUNE('stagGuard') ?? 1,
  // Turns a broken boss stays stunned (and exposed).
  stagStun: () => TUNE('stagStun') ?? 2,
  // Share of the Riposte bar a break fills (9.4, was all of it).
  stagRip: () => TUNE('stagRip') ?? 0.5,
  // Knight: turns Shield bash leaves a miniboss exposed.
  bashT: () => TUNE('bashT') ?? 1
};
// Exposed (9.2): only ever the player's doing, by filling the stagger bar or with Shield bash.
const isExposed = m => (m.exp | 0) > 0;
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
// poison always do half. Every other hit fills the stagger bar, weak spot hits faster.
function miniGuard(m, d, kind) {
  if (m.ws == null || d <= 0) return d;
  const src = (kind === 'ally' && dmgFrom) || fxFrom || P,
    dot = kind === 'burn' || kind === 'poison';
  if (!dot && (isExposed(m) || onWeak(m, src))) {
    if (MARKK[kind] || kind === 'ally')
      addFloat(m.x, m.y - 0.45, isExposed(m) ? 'exposed' : 'weak spot', '#fff1a8');
    miniStagger(m, d * WSK.stagWeak());
    return d;
  }
  if ((m.gTold | 0) < 3 && !dot) {
    m.gTold = (m.gTold | 0) + 1;
    addFloat(m.x, m.y - 0.45, 'guarded', '#c9bcc4');
  }
  const h = Math.max(1, Math.round(d / 2));
  if (!dot) miniStagger(m, h * WSK.stagGuard());
  return h;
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
  log(`${cap(nm(m))} staggers! It is stunned and open from every side for ${t} turns.`, 'good');
  // Your Riposte gains once this blow is done (miniTick), so the blow that breaks it doesn't spend it.
  m.brkG = 1;
  tutEv('stagger');
}
// Knight (9.0): Shield bash opens the guard for your next n turns (set in your turn, so one more).
function miniOpen(m, n) {
  if (!(n > 0) || m.ws == null) return;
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
function miniInit(m) {
  // A King from a save made before 8.8 gets his throne hall as his arena.
  if (m.t === 'king' && !m.ar && RUN.floor === 10 && RUN.mode !== 'arena')
    m.ar = { x: 8, y: 2, w: 32, h: 14 };
  m.ws = ri(0, 3);
  m.pc = 0;
  m.cool = 2;
  m.mvT = 0;
  if (!RUN.miniTold) {
    RUN.miniTold = 1;
    log(
      `${cap(nm(m))} guards every side but one. Strike it from the gold tile on the side that glows: anywhere else your blows do half. Every blow fills its stagger bar; full, it breaks.`,
      'info'
    );
  }
}
function miniShift(m) {
  const opts = [0, 1, 2, 3].filter(k => k !== m.ws);
  m.ws = pick(opts);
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
      Object.assign({ x: q.x, y: q.y, t, d: dmg, src: nm(m), poison: 0, burst: 0, mini: 1 }, o || {})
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
// Each pattern marks its tiles and returns how many turns the boss rests before the next one.
const MINI_PAT = {
  // Bone spears: four lines straight out of the Warden. One step sideways clears them.
  spears(m) {
    const pts = [];
    for (const [dx, dy] of SIDES) pts.push(...lineP(m, dx, dy, 8));
    mwarn(m, pts, 0, 2, { snd: 'slam' });
    snd('b_raise', m.x, m.y);
    log('The Bone Warden plants its halberd: bone spears burst out in four lines!', 'bad');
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
    log("The Bone Warden's empty eyes flare up. Look away before they strike!", 'bad');
    return 4;
  },
  // Bone cage: the ring around the Warden and four diagonal spears. Step straight away from it.
  cage(m) {
    const pts = ringP(m, 1);
    for (const [dx, dy] of DIAG) pts.push(...lineP(m, dx, dy, 6, 2));
    mwarn(m, pts, 0, 2, { snd: 'slam' });
    snd('b_wardShield', m.x, m.y);
    log('Bones snap shut around the Warden and spear out on the diagonals!', 'bad');
    return 3;
  },
  // Spore pulse: rings that spread out one tile a turn. Let the inner ring burst, then step inside it.
  pulse(m) {
    for (let r = 1; r <= 5; r++) mwarn(m, ringP(m, r), r - 1, 1.4, { poison: 3, snd: 'sporeBurst' });
    snd('b_sporeSwell', m.x, m.y);
    log(
      'The Mother Spore pulses: rings of spores spread outward. Slip inside a ring once it has burst!',
      'bad'
    );
    return 6;
  },
  // Spore lances: an X of spores through the Mother Spore. Step off the diagonal.
  lances(m) {
    const pts = ringP(m, 1);
    for (const [dx, dy] of DIAG) pts.push(...lineP(m, dx, dy, 8, 2));
    mwarn(m, pts, 0, 1.6, { poison: 3, snd: 'sporeBurst' });
    snd('b_spore', m.x, m.y);
    log('Spore lances shoot out on the diagonals!', 'bad');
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
    log('Spore blooms swell up around you!', 'bad');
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
    log('Molten rain falls in a checkerboard, then on the squares between. Step aside, then back!', 'bad');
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
    mwarn(m, pts, 1, 2.2, { snd: 'slam' });
    snd('b_raise', m.x, m.y);
    log('The Forge Tyrant raises its hammer toward you: a quake will run down that band!', 'bad');
    return 4;
  },
  // Forge star: the ring around the Tyrant and eight lines out of it. Two steps reach a gap.
  star(m) {
    const pts = ringP(m, 1);
    for (const [dx, dy] of SIDES.concat(DIAG)) pts.push(...lineP(m, dx, dy, 7, 2));
    mwarn(m, pts, 1, 2.2, { fire: 1, snd: 'hellfire' });
    snd('b_tyrant', m.x, m.y);
    log('Cracks of fire race out of the Forge Tyrant in eight lines!', 'bad');
    return 4;
  }
};
// The Hollow King (8.8) fights the same way in his throne hall, in two phases.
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
    snd('b_king', m.x, m.y);
    log('The Hollow King raises his sceptre: a royal decree will crash down in a great cross!', 'bad');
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
    snd('b_dark', m.x, m.y);
    log('A wall of shadow sweeps across the hall. Find the gap before it reaches you!', 'bad');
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
    log('Shadowy hands claw up out of the floor around you!', 'bad');
    return 3;
  },
  // Crown of thorns: the ring around the King and long diagonal spikes. One step clears it.
  crown(m) {
    const pts = ringP(m, 1);
    for (const [dx, dy] of DIAG) pts.push(...lineP(m, dx, dy, 15, 2));
    mwarn(m, pts, 0, 1.8, { snd: 'slam' });
    snd('b_king', m.x, m.y);
    log('A crown of thorns bursts out of the Hollow King!', 'bad');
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
    log('Shadow rains down around you in a checkerboard, then on the squares between!', 'bad');
    return 4;
  }
});
const MINI_CYCLE = {
  king: ['decree', 'sweep', 'hands'],
  king2: ['crown', 'shade', 'sweep', 'hands', 'decree'],
  warden: ['spears', 'gaze', 'rows', 'cage'],
  spore: ['pulse', 'lances', 'blooms'],
  tyrant: ['rain', 'quake', 'star']
};
// The move a miniboss plays for each pattern; any other is its spell.
const PAT_ANIM = {
  cage: 'cage',
  lances: 'lances',
  quake: 'quake',
  star: 'quake',
  sweep: 'dark',
  hands: 'dark',
  shade: 'dark'
};
function miniAct(m, d) {
  if (m.ws == null) miniInit(m);
  const B = MON[m.t];
  // The Warden calls one skeleton at 60% health and one at 30%; the Mother Spore buds sporelings.
  if (m.t === 'warden') {
    const th = [0.6, 0.3][m.calls | 0];
    if (th && m.hp < m.mhp * th) {
      m.calls = (m.calls | 0) + 1;
      if (canSummon(2) && summon(m, 'skel', 1)) {
        log('The Bone Warden calls up a guard.', 'bad');
        return;
      }
    }
  } else if (m.t === 'spore' && m.tick % 6 === 3 && canSummon(4) && summon(m, 'sporeling', 1)) {
    log('Sporelings bud from the Mother Spore.', 'bad');
    return;
  }
  // The King calls two guards at 75% health; at half he rages: two hounds, faster patterns, full speed.
  if (m.t === 'king') {
    if (!m.called && m.hp < m.mhp * 0.75) {
      m.called = 1;
      if (canSummon(4) && summon(m, 'skel', 2)) {
        log('The Hollow King calls his guards.', 'bad');
        return;
      }
    }
    if (!m.enraged && m.hp < m.mhp / 2) {
      m.enraged = 1;
      m.pc = 0;
      bossSnd(m, { now: 1, force: 1 });
      shake(10);
      log('The Hollow King roars. His crown blazes and his hounds answer.', 'bad');
      if (canSummon(4)) summon(m, 'hound', 2);
      return;
    }
  }
  // His own law binds him: he kneels with you, and starts no attack until it has ended.
  if (m.knelt === RUN.turn) return;
  const law = m.law && RUN.turn >= m.law.at ? m.law.id : null;
  if (m.cool > 0) m.cool--;
  // He holds still while his eyes gather.
  if (m.gz) return;
  if (m.cool <= 0 && d <= 9 && !m.law) {
    const cyc = MINI_CYCLE[m.t === 'king' && m.enraged ? 'king2' : m.t] || ['spears'];
    let k = cyc[(m.pc | 0) % cyc.length];
    // The Tyrant answers a far-off foe with the quake, which reaches furthest.
    if (m.t === 'tyrant' && d > 4) k = 'quake';
    faceDir(m, P.x - m.x, P.y - m.y);
    monAnim(m, PAT_ANIM[k] || (HART[artName(m)]?.anims[k] ? k : 'spell'), BOSS_T);
    m.cool = MINI_PAT[k](m) - (m.enraged && k !== 'sweep' ? 1 : 0);
    m.pc = (m.pc | 0) + 1;
    if (m.pc % 2 === 0) miniShift(m);
    if (m.t === 'king' && k !== 'decree' && m.pc > 1 && RUN.turn >= (m.lawT | 0) && !lawKing()) lawSpeak(m);
    return;
  }
  if (d === 1) return hitP(m);
  // Face me: he stands his ground.
  if (B.rooted || law === 'face') return;
  // Slower than you: a step every other turn, never out of its arena. The raging King keeps pace.
  m.mvT = (m.mvT | 0) + 1;
  if (m.mvT % 2 === 0 || m.enraged || law) miniStep(m);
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
function miniStep(m) {
  const cur = dist[I(m.x, m.y)];
  let best = null,
    bd = cur < 0 ? 1e9 : cur;
  for (const [dx, dy] of DIRS) {
    const nx = m.x + dx,
      ny = m.y + dy;
    if (!inb(nx, ny) || !inAr(m, nx, ny)) continue;
    const v = dist[I(nx, ny)];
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
  const sees = !hidP() && (d <= 1 || (d <= sightR() + 2 && los(P.x, P.y, m.x, m.y)));
  if (sees) {
    if ((m.ai === 'search' || m.ai === 'return') && show[I(m.x, m.y)]) addFloat(m.x, m.y, '!', '#ffd166');
    m.ai = 'hunt';
    m.lkp = { x: P.x, y: P.y };
    m.lost = 0;
    return true;
  }
  if (m.ai !== 'search' && m.ai !== 'return') {
    m.ai = 'search';
    m.reached = 0;
    m.lost = 0;
    m.lkp = m.lkp || { x: P.x, y: P.y };
    if (vis[I(m.x, m.y)]) {
      addFloat(m.x, m.y, '?', '#ffd166');
      log(`${cap(nm(m))} loses sight of you.`, 'info');
    }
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
