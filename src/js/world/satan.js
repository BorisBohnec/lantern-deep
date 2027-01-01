function genPit(carve, deco) {
  // Satan's arena: throne across a lava moat at the top, three seals around the hall
  carve(17, 1, 14, 9, 3);
  carve(20, 3, 8, 5);
  for (let y = 3; y < 8; y++) for (let x = 20; x < 28; x++) fstyle[I(x, y)] = 1;
  carve(4, 10, 40, 18);
  for (const [x, y] of [
    [8, 13],
    [8, 22],
    [39, 13],
    [39, 22],
    [15, 17],
    [32, 17]
  ])
    tiles[I(x, y)] = 0;
  // left alcove: Seal of Pride (runes)
  carve(2, 2, 13, 7);
  carve(8, 9, 3, 1);
  for (let y = 2; y < 9; y++) for (let x = 2; x < 15; x++) fstyle[I(x, y)] = 2;
  const runes = [
    { x: 4, y: 3, g: 0 },
    { x: 12, y: 3, g: 1 },
    { x: 4, y: 7, g: 2 },
    { x: 12, y: 7, g: 3 }
  ];
  shuffle([0, 1, 2, 3]).forEach((g, k) => (runes[k].g = g));
  const sp1 = {
    k: 'runes',
    id: 1,
    x: 2,
    y: 2,
    w: 13,
    h: 7,
    bars: [],
    cx: 8,
    cy: 5,
    runes,
    order: shuffle([0, 1, 2, 3]),
    step: 0,
    lit: [],
    lastOn: -1,
    done: 0,
    seal: 'pride'
  };
  RUN.special.push(sp1);
  RUN.items.push({ k: 'tablet', sp: 1, x: 8, y: 5 });
  RUN.rooms.push({
    x: 2,
    y: 2,
    w: 13,
    h: 7,
    n: 'the Seal of Pride. Walk the runes in the order the tablet gives',
    seen: 0
  });
  // right alcove: Seal of Envy (plates)
  carve(33, 2, 13, 7);
  carve(37, 9, 3, 1);
  const plates = [
      { x: 36, y: 4 },
      { x: 42, y: 6 }
    ],
    objs = [
      { sx: 38, sy: 6 },
      { sx: 41, sy: 4 }
    ];
  plates.forEach(q => (fstyle[I(q.x, q.y)] = 6));
  fstyle[I(44, 2)] = 7;
  objs.forEach((q, k) => RUN.items.push({ k: 'crate', x: q.sx, y: q.sy, sp: 2, oi: k }));
  RUN.special.push({
    k: 'plates',
    id: 2,
    x: 33,
    y: 2,
    w: 13,
    h: 7,
    bars: [],
    cx: 39,
    cy: 5,
    plates,
    objs,
    reset: { x: 44, y: 2 },
    done: 0,
    seal: 'envy'
  });
  RUN.rooms.push({
    x: 33,
    y: 2,
    w: 13,
    h: 7,
    n: 'the Seal of Envy. Push the crates onto both plates; the blue rune puts them back',
    seen: 0
  });
  // bottom: Seal of Wrath (brazier) and kegs
  RUN.items.push({ k: 'brazier', x: 23, y: 26, sp: 3 });
  for (const [x, y] of [
    [23, 22],
    [17, 24],
    [30, 24]
  ])
    RUN.items.push({ k: 'keg', x, y });
  RUN.rooms.push({
    x: 18,
    y: 23,
    w: 12,
    h: 5,
    n: 'the Seal of Wrath. Blast the brazier: push a keg against it or throw a bomb',
    seen: 0
  });
  for (const [x, y] of [
    [5, 11],
    [42, 11],
    [5, 26],
    [42, 26],
    [19, 2],
    [28, 2]
  ])
    deco(x, y, 'candle');
  for (const [x, y] of [
    [10, 24],
    [36, 20],
    [26, 14]
  ])
    deco(x, y, 'skull');
  P.x = 23;
  P.y = 20;
  const sa = addMon('satan', 23, 4, 1);
  sa.inv = 1;
  sa.st = 'guard';
  RUN.bossAlive = 1;
  RUN.seals = 0;
  // 9.0: seals broken on earlier floors (the Forge Tyrant's old braziers) no longer count here.
  RUN.sealsDone = {};
  for (const [x, y, t] of [
    [10, 15, 'damned'],
    [37, 15, 'damned']
  ]) {
    const m = addMon(t, x, y);
    m.st = 'sleep';
  }
  RUN.items.push({ k: 'potion', x: 6, y: 25 }, { k: 'potion', x: 41, y: 25 });
  for (let i = 0; i < MW * MH; i++)
    if (tiles[i] !== 0) {
      const x = i % MW,
        y = (i - x) / MW;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) if (inb(x + dx, y + dy)) seen[I(x + dx, y + dy)] = 1;
    }
}
function breakBrazier(o) {
  if (o.broken) return;
  o.broken = 1;
  RUN.items.splice(RUN.items.indexOf(o), 1);
  addBurst(o.x, o.y, '#ff6a3a', 30);
  // Only the Seal of Wrath's brazier (sp 3, in Satan's pit) is a seal. Before 9.0 the Forge Tyrant's
  // arena had braziers too, and breaking one there used up the seal for good.
  if (o.sp === 3) breakSeal('wrath', 'The brazier shatters and its fire goes out.');
  else log('The brazier shatters.', 'info');
}
// 9.0 repair: a run that broke a Tyrant brazier before reaching Satan has the Seal of Wrath marked as
// broken but never counted, so Satan stays sealed. If the pit's brazier is gone, count it now.
function sealRepair() {
  if (!RUN.sealsDone || !RUN.sealsDone.wrath || (RUN.seals | 0) >= 3) return;
  if (RUN.items.some(o => o.k === 'brazier' && o.sp === 3)) {
    RUN.sealsDone.wrath = 0;
    return;
  }
  if ((RUN.seals | 0) >= Object.keys(RUN.sealsDone).filter(k => RUN.sealsDone[k]).length) return;
  RUN.sealsDone.wrath = 0;
  breakSeal('wrath', 'The last embers of the brazier gutter out.');
}
function breakSeal(id, msg) {
  RUN.sealsDone = RUN.sealsDone || {};
  if (RUN.sealsDone[id]) return;
  RUN.sealsDone[id] = 1;
  RUN.seals = (RUN.seals | 0) + 1;
  const sa = RUN.mons.find(m => m.t === 'satan' && !m.dead);
  shake(12);
  FX.flash = { t: fxT(), c: '#ff4a3a' };
  snd('b_seal', null, null, { now: 1 });
  log(`${msg || ''} The Seal of ${cap(id)} breaks!`, 'gold');
  if (sa) {
    const dmg = Math.round((sa.mhp * Math.max(0, 0.25 - 0.05 * corrupt())) / 3);
    if (dmg > 0) {
      sa.hp = Math.max(1, sa.hp - dmg);
      addFloat(sa.x, sa.y, '-' + dmg, '#ffd166');
    } else addFloat(sa.x, sa.y, 'unharmed', '#c08cff');
    sa._flash = fxT();
    addBurst(sa.x, sa.y, '#ff4a3a', 24);
  }
  if (RUN.seals >= 3) {
    banner(
      'THE FALLEN DESCENDS',
      'All three seals are broken. Satan steps down from his throne to face you.',
      '#ff4a3a'
    );
    log('The moat of fire cools to black glass. Satan descends!', 'bad', SEEN);
    for (let i = 0; i < MW * MH; i++)
      if (tiles[i] === 3) {
        tiles[i] = 1;
        fstyle[i] = 8;
      }
    if (sa) {
      sa.inv = 0;
      sa.down = 1;
      sa.awake = 1;
      sa.sp = 80;
    }
    flow();
  } else
    banner(
      'SEAL BROKEN',
      `${RUN.seals} of 3. ${corrupt() >= 5 ? 'Your corruption shields him.' : 'Satan howls in pain.'}`,
      '#ffb347'
    );
  saveRun();
}
function satanDown(m) {
  RUN.bossAlive = 0;
  RUN.satanDead = 1;
  feat('satan');
  RUN.mons.forEach(o => {
    if (!o.dead && o !== m) {
      o.dead = 1;
      addBurst(o.x, o.y, '#ff6a3a', 8);
    }
  });
  META.stats.hellWins = (META.stats.hellWins || 0) + 1;
  saveMeta();
  if (m.sty === 'gate') gateShut();
  else {
    banner('SATAN FALLS', 'Hell is harrowed. The true ending.', '#ffd166');
    log('Satan falls to his knees and crumbles into ash. Hell goes quiet.', 'gold', SEEN);
  }
  if (m.sty === 'gate') return gateOver();
  setTimeout(() => {
    if (RUN && RUN.active) endRun('win');
  }, 1600);
}
function pitImps(m) {
  let n = 0;
  const k = m.down ? 2 : 1;
  for (let t = 0; t < 120 && n < k; t++) {
    const x = ri(4, 43),
      y = ri(10, 27),
      dd = man({ x, y }, P);
    if (dd < 4 || dd > 8 || !canStep(x, y) || itemAt(x, y)) continue;
    const o = addMon('damned', x, y, 1);
    o.mhp = o.hp = Math.round(o.hp * 0.4);
    o.atk = Math.round(o.atk * 0.6);
    o.sum = 1;
    o.wave = (m.waves | 0) + 1;
    o.xb = 'damned';
    addBurst(x, y, '#ff6a3a', 10);
    n++;
  }
  if (n) {
    m.waves = (m.waves | 0) + 1;
    monAnim(m, 'call', BOSS_T);
  }
  return n;
}
function satanAct(m, d) {
  if (m.inv) sealRepair();
  m.tick = (m.tick || 0) + 1;
  bossRoar(m);
  const T = RUN.turn,
    dmg = k => Math.round(m.atk * k);
  const add = (x, y, t, dd, src, fire) => {
    if (
      inb(x, y) &&
      !solid(I(x, y)) &&
      !(x === m.x && y === m.y) &&
      !RUN.warn.some(w => w.x === x && w.y === y)
    )
      RUN.warn.push({ x, y, t, d: dd, src, poison: 0, fire: fire ? 1 : 0, by: warnBy(m) });
  };
  const free = (x, y) =>
    inb(x, y) && !solid(I(x, y)) && tiles[I(x, y)] !== 3 && !monAt(x, y) && !blockAt(x, y);
  const PAT = {
    rain() {
      const n = 7 - (RUN.seals | 0),
        cand = [];
      for (let y = P.y - 3; y <= P.y + 3; y++)
        for (let x = P.x - 3; x <= P.x + 3; x++)
          if (inb(x, y) && !solid(I(x, y)) && !(x === P.x && y === P.y)) cand.push({ x, y });
      const esc = pick(DIRS.filter(([dx, dy]) => free(P.x + dx, P.y + dy))) || [0, 0];
      add(P.x, P.y, T, dmg(0.65), 'hellfire', 1);
      for (const q of shuffle(cand)
        .filter(q => !(q.x === P.x + esc[0] && q.y === P.y + esc[1]))
        .slice(0, n - 1))
        add(q.x, q.y, T, dmg(0.65), 'hellfire', 1);
      return 'Hellfire rains down. Move!';
    },
    cross() {
      for (const [dx, dy] of DIRS)
        for (let k = 0; k <= 6; k++) {
          const x = P.x + dx * k,
            y = P.y + dy * k;
          if (!inb(x, y) || solid(I(x, y))) break;
          add(x, y, T + 1, dmg(0.75), "Satan's gaze");
        }
      FX.proj.push({ x0: m.x, y0: m.y, x1: P.x, y1: P.y, t: fxT() + BOSS_UP, dur: 300, c: '#ff4a3a' });
      return 'Satan points at you. Get off both lines!';
    },
    diag() {
      for (const [dx, dy] of [
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1]
      ])
        for (let k = 0; k <= 5; k++) {
          const x = P.x + dx * k,
            y = P.y + dy * k;
          if (!inb(x, y) || solid(I(x, y))) break;
          add(x, y, T, dmg(0.7), 'hellfire', 1);
        }
      return 'Fire splits into an X around you. Step straight out of it!';
    },
    stripes() {
      const rowOk = free(P.x, P.y - 1) || free(P.x, P.y + 1),
        colOk = free(P.x - 1, P.y) || free(P.x + 1, P.y);
      if (!rowOk && !colOk) return PAT.rain();
      const rows = rowOk && (!colOk || R() < 0.5);
      for (let a = -4; a <= 4; a += 2)
        for (let b2 = -5; b2 <= 5; b2++) {
          const x = P.x + (rows ? b2 : a),
            y = P.y + (rows ? a : b2);
          add(x, y, T, dmg(0.7), 'hellfire', 1);
        }
      return rows
        ? 'Bars of fire rake the rows. Step up or down!'
        : 'Bars of fire rake the columns. Step sideways!';
    },
    ring() {
      for (let y = P.y - 2; y <= P.y + 2; y++)
        for (let x = P.x - 2; x <= P.x + 2; x++)
          if (cheb({ x, y }, P) === 2) add(x, y, T + 1, dmg(0.8), 'a ring of fire', 1);
      return 'A ring of fire closes around you. Stay inside it!';
    },
    burst() {
      warnArea(P.x, P.y, 1, dmg(0.85), 'hellfire', 0, m);
      return 'Hellfire gathers around you. Move two steps!';
    }
  };
  const cast = pool => {
    const opts = pool.filter(k => k !== m.lastPat);
    const k = pick(opts.length ? opts : pool);
    m.lastPat = k;
    snd('b_satanCast', m.x, m.y);
    faceDir(m, P.x - m.x, P.y - m.y);
    monAnim(m, k === 'cross' ? 'point' : 'spell', BOSS_T);
    log(PAT[k](), 'bad', ONCE);
  };
  if (!m.down) {
    if (m.tick % 12 === 0 && canSummon(3) && pitImps(m)) {
      snd('summon', m.x, m.y);
      log('Satan drags damned souls up out of the fire.', 'bad', ONCE);
      return;
    }
    if (m.nextAt == null) m.nextAt = m.tick + 2;
    if (m.tick >= m.nextAt) {
      m.nextAt = m.tick + ri(4, 5);
      const pool = ['rain', 'cross'];
      if ((RUN.seals | 0) >= 1) pool.push('diag');
      if ((RUN.seals | 0) >= 2) pool.push('stripes', 'ring');
      cast(pool);
    }
    return;
  }
  if (m.sp >= 100 && !m.enraged) m.sp = 80;
  if (!m.enraged && m.hp < m.mhp * 0.3) {
    m.enraged = 1;
    m.sp = 92;
    shake(12);
    log('Satan roars with fury and quickens.', 'bad');
  }
  if (m.tick % 12 === 0 && canSummon(3) && pitImps(m)) {
    log('Satan drags damned souls up out of the fire.', 'bad', ONCE);
    return;
  }
  if (m.nextAt == null || m.nextAt < m.tick - 20) m.nextAt = m.tick + 3;
  if (m.tick >= m.nextAt) {
    m.nextAt = m.tick + (m.enraged ? ri(5, 6) : ri(6, 7));
    cast(['burst', 'cross', 'diag', 'stripes', 'ring', 'rain']);
    return;
  }
  const prey = petPrey(m, d);
  if (prey && huntPet(m, prey)) return;
  if (d === 1) return hitP(m);
  stepToward(m);
}
