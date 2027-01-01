function los(x0, y0, x1, y1) {
  let dx = Math.abs(x1 - x0),
    dy = Math.abs(y1 - y0),
    sx = x0 < x1 ? 1 : -1,
    sy = y0 < y1 ? 1 : -1,
    err = dx - dy,
    x = x0,
    y = y0;
  while (!(x === x1 && y === y1)) {
    if (!(x === x0 && y === y0) && opq(I(x, y))) return false;
    const e2 = 2 * err,
      mx = e2 > -dy,
      my = e2 < dx;
    if (mx && my && inb(x + sx, y) && inb(x, y + sy) && opq(I(x + sx, y)) && opq(I(x, y + sy))) return false;
    if (mx) {
      err -= dy;
      x += sx;
    }
    if (my) {
      err += dx;
      y += sy;
    }
  }
  return true;
}
// Can the player see this tile from where they stand right now? Same rule as computeFOV, but always
// current: vis is only refreshed at the end of a turn, after the monsters have acted.
// los() can differ between A to B and B to A, so sight checks always run from the player.
function playerSees(x, y) {
  const r = visP(),
    dx = x - P.x,
    dy = y - P.y;
  return dx * dx + dy * dy <= r * r + r && los(P.x, P.y, x, y);
}
function computeFOV() {
  vis.fill(0);
  const r = visP(),
    r2 = r * r + r;
  for (let y = P.y - r; y <= P.y + r; y++)
    for (let x = P.x - r; x <= P.x + r; x++) {
      if (!inb(x, y)) continue;
      const dx = x - P.x,
        dy = y - P.y;
      if (dx * dx + dy * dy > r2) continue;
      if (los(P.x, P.y, x, y)) vis[I(x, y)] = 1;
    }
  // A boss's room is lit from end to end.
  const lit = litArena();
  if (lit)
    for (let y = lit.y; y < lit.y + lit.h; y++)
      for (let x = lit.x; x < lit.x + lit.w; x++) if (!vis[I(x, y)] && los(P.x, P.y, x, y)) vis[I(x, y)] = 1;
  for (let i = 0; i < vis.length; i++)
    if (vis[i] === 1 && !solid(i)) {
      const x = i % MW,
        y = (i - x) / MW;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx,
            ny = y + dy;
          if (inb(nx, ny) && solid(I(nx, ny)) && !vis[I(nx, ny)]) vis[I(nx, ny)] = 2;
        }
    }
  for (let i = 0; i < vis.length; i++) if (vis[i]) seen[i] = 1;
  show.set(vis);
  // The Cartographer's map (11.4) shows the whole floor live, but reaches no further with abilities.
  if (hasR('mapr')) {
    revealAll();
    show.fill(1);
  }
}

/* ---------- run flow ---------- */
function newRun(cls, mode, seed) {
  const C = CLASSES[cls] || CLASSES.knight;
  cancelWalk();
  P = {
    x: 0,
    y: 0,
    cls: CLASSES[cls] ? cls : 'knight',
    face: 1,
    mhp: C.hp,
    hp: 0,
    atk: C.atk,
    def: C.def,
    crit: C.crit,
    dodge: C.dodge,
    vis: C.vis,
    sp: C.sp || 0,
    lvl: 1,
    xp: 0,
    gold: 0,
    weapon: 0,
    armor: 0,
    poison: 0,
    burn: 0,
    cds: [0, 0],
    abs: mode === 'tutorial' ? C.abs.slice() : [C.sig, flexOf(cls)],
    charges: 0,
    keys: 0,
    perks: {},
    lastUsed: 0,
    aegis: 0,
    aegisT: 0
  };
  P.hp = P.mhp;
  const curses =
    mode === 'tutorial' ? [] : CURSES.slice(0, Math.min(META.heat || 0, META.heatMax || 0)).map(c => c.id);
  applySub(null);
  RUN = {
    v: 3,
    mode: mode === 'arena' ? 'arena' : mode === 'tutorial' ? 'tutorial' : 'normal',
    wave: 0,
    petCorpses: [],
    allies: [],
    corpses: [],
    decor: [],
    traps: [],
    rooms: [],
    active: 1,
    cls: P.cls,
    P,
    floor: 1,
    curses,
    heat: heatOf(curses),
    turn: 0,
    kills: 0,
    elites: 0,
    tally: {},
    rerolls: 0,
    pending: 0,
    pendQ: [],
    m79: 1,
    m128: 1,
    perkOpts: null,
    relicOpts: null,
    relics: [],
    pots: 0,
    hitN: 0,
    pack: { potion: 1, flame: 0, blink: 0, map: 0 },
    mons: [],
    items: [],
    warn: [],
    log: [],
    savedAt: Date.now()
  };
  if (RUN.mode !== 'tutorial') RUN.rp = rpNew(seed);
  campSummary = null;
  RUN.belt = [null, null, null];
  beltAdd('bomb', 1);
  if (usesCh()) P.charges = maxCh();
  if (P.cls === 'tamer') P.tameCh = tameMax();
  P.toxCh = toxMax();
  genFloor(1);
  if (RUN.mode === 'arena') {
    RUN.pack.potion++;
    log(
      `${C.n} steps into the pit${RUN.heat ? `, heat ${RUN.heat}` : ''}. Survive as long as you can.`,
      'info'
    );
    spawnWave();
  } else if (RUN.mode === 'tutorial')
    log(`The training grounds: go through the rooms one by one. ${C.n}.`, 'info');
  else log(`A new descent begins: ${C.n}${RUN.heat ? `, heat ${RUN.heat}` : ''}. ${BIOMES[0]}.`, 'info', SEEN);
  saveRun();
  renderUI();
}
function loadRun(r) {
  if (
    !r ||
    !r.active ||
    (r.v !== 2 && r.v !== 3) ||
    !r.P ||
    !Array.isArray(r.mons) ||
    typeof r.tiles !== 'string' ||
    r.tiles.length !== MW * MH ||
    typeof r.seen !== 'string'
  )
    throw new Error('bad save');
  const t = r.tiles,
    s = r.seen,
    fs = r.fstyle;
  delete r.tiles;
  delete r.seen;
  delete r.fstyle;
  RUN = r;
  P = r.P;
  rpLoad();
  tiles = Uint8Array.from(t, c => +c);
  seen = Uint8Array.from(s, c => +c);
  fstyle =
    typeof fs === 'string' && fs.length === MW * MH ? Uint8Array.from(fs, c => parseInt(c, 36)) : new Uint8Array(MW * MH);
  if (
    RUN.P &&
    CLASSES[RUN.P.cls] &&
    (!Array.isArray(RUN.P.abs) ||
      !RUN.P.abs.every(id => ABIL[id] || id === 'snare' || id === 'bait'))
  ) {
    RUN.P.abs = CLASSES[RUN.P.cls].abs.slice();
    RUN.P.cds = [0, 0];
  }
  // 9.5: Bone merge is gone; its Colossus perk becomes Reaper, for the Death mark that takes its place.
  if (RUN.P && RUN.P.perks && RUN.P.perks.colossus) {
    delete RUN.P.perks.colossus;
    RUN.P.perks.reaper = 1;
  }
  if (RUN.P && RUN.P.abs) {
    const ab = RUN.P.abs;
    if (RUN.P.cls === 'rogue' && ab[1] === 'snare') ab[1] = 'tox';
    if (RUN.P.cls === 'tamer' && (ab[1] === 'bait' || ab[1] === 'snare')) ab[1] = 'spear';
  }
  if ((RUN.perkOpts || []).some(id => !PERKS.some(p => p.id === id))) RUN.perkOpts = null;
  if (RUN.P && RUN.P.perks) {
    for (const k of ['bastion', 'packlord', 'prime', 'cyclone', 'greed', 'last', 'ghost', 'virul', 'strail']) delete RUN.P.perks[k];
    // 11.8: Spear throw takes the place of Snare, and so do its perks. 12.1: Last grasp replaces Grave rot.
    for (const [a, b] of [
      ['barbs', 'skewer'],
      ['trapper', 'fetch'],
      ['plague', 'grasp']
    ])
      if (RUN.P.perks[a]) {
        delete RUN.P.perks[a];
        RUN.P.perks[b] = 1;
      }
  }
  // 12.8: Cutthroat has 2 ranks of +0.25x. A run saved with the old one (2.5x at once) keeps its strength.
  if (!RUN.m128) {
    RUN.m128 = 1;
    if (RUN.P && RUN.P.perks && RUN.P.perks.cutthroat) RUN.P.perks.cutthroat = 2;
  }
  if (!RUN.m51) {
    RUN.m51 = 1;
    if (RUN.P)
      RUN.P.hpMul =
        ((RUN.relics || []).indexOf('bpact') >= 0 ? 0.75 : 1) *
        ((RUN.relics || []).indexOf('glass') >= 0 ? 0.75 : 1);
  }
  // 7.9: levels come about twice as often. A run saved before keeps its strength: old level L becomes
  // 2L-1 (same growth through lvE) with its XP progress kept; picks it still owes stay big perks.
  if (!RUN.m79) {
    RUN.m79 = 1;
    if (RUN.P && RUN.P.lvl > 0) {
      const o = RUN.P.lvl,
        f = Math.min(0.99, (RUN.P.xp || 0) / (8 + 9 * o));
      RUN.P.lvl = 2 * o - 1;
      RUN.P.xp = Math.floor(f * need(RUN.P.lvl));
    }
  }
  // 8.0: the Endless Deep is gone. An Endless run saved before carries on as a normal run, or ends past floor 9.
  if (RUN.endless) {
    delete RUN.endless;
    if (RUN.floor >= 10 && RUN.route !== 'hell') RUN.active = 0;
  }
  delete RUN.snares;
  delete RUN.bait;
  RUN.v = 3;
  RUN.special = RUN.special || [];
  RUN.petCorpses = RUN.petCorpses || [];
  // Until 11.8 a Soulbond companion got back up by itself; one that was down now lies where it fell.
  for (const q of RUN.petDown || [])
    if (q.a) RUN.petCorpses.push({ x: q.a.x, y: q.a.y, kind: q.kind, weak: 0, gear: q.a.gear || null, a: q.a });
  delete RUN.petDown;
  if (RUN.P && RUN.P.cls === 'tamer') {
    if (RUN.P.tameCh == null) RUN.P.tameCh = 3;
    if (RUN.P.sub === 'soul') RUN.P.tameCh = Math.min(1, RUN.P.tameCh);
    // Kindred's Bloodsucker is gone (11.8): a companion that had it picks another power.
    for (const a of (RUN.allies || []).concat(RUN.petCorpses.map(q => q.a))) {
      if (!a || !a.pet) continue;
      a.tr = (a.tr || []).filter(t => t !== 'leech');
      if (a.kin === 'leech') {
        delete a.kin;
        RUN.kinPend = 1;
      }
    }
    RUN.kinOpts = null;
    // So are Pack gear's healing bites (12.0): a companion that wears them picks another piece.
    const noFang = o => (o.gear || []).some(g => g.k === 'fang') && (o.gear = o.gear.filter(g => g.k !== 'fang'));
    for (const a of RUN.allies || []) if (a.pet && noFang(a)) a.gearN = (a.gearN | 0) + 1;
    for (const c of RUN.petCorpses) {
      noFang(c);
      if (c.a && noFang(c.a)) c.a.gearN = (c.a.gearN | 0) + 1;
    }
    RUN.gearOpts = null;
  }
  RUN.mode = RUN.mode || 'normal';
  RUN.allies = RUN.allies || [];
  // Fallen thralls left corpses until 11.1.
  RUN.corpses = (RUN.corpses || []).filter(c => c.t);
  RUN.decor = RUN.decor || [];
  for (const d of RUN.decor) if (d.k === 'anvil') d.k = 'coal'; // saves from before 9.9
  RUN.traps = RUN.traps || [];
  RUN.rooms = RUN.rooms || [];
  if (!Array.isArray(P.cds)) P.cds = [P.cd || 0, 0];
  delete P.cd;
  RUN.pack = Object.assign({ potion: 0, flame: 0, blink: 0, map: 0 }, RUN.pack);
  if (!Array.isArray(RUN.belt)) {
    RUN.belt = [null, null, null];
    let j = 0;
    for (const k of ['flame', 'blink', 'map']) if ((RUN.pack[k] | 0) > 0 && j < 3) RUN.belt[j++] = k;
  }
  RUN.log = RUN.log || [];
  RUN.items = RUN.items || [];
  RUN.warn = RUN.warn || [];
  RUN.relics = (RUN.relics || []).filter(id => RL[id] && !RL[id].purse);
  for (const o of RUN.items)
    if (o.k === 'relic' && !RL[o.id]) {
      o.k = 'gold';
      o.v = 30 + RUN.floor * 5;
    } else if (o.k === 'merchant' && o.relics) {
      o.relics = o.relics.filter(id => RL[id]);
      if (o.cs) o.cs = o.cs.filter(id => RL[id]);
    }
  RUN.curses = (RUN.curses || []).map(id => CURSE_WAS[id] || id);
  P.perks = P.perks || {};
  for (const e of [P, ...RUN.mons, ...RUN.allies]) {
    e._dx = e.x;
    e._dy = e.y;
  }
  applySub(P.sub || null);
  // The Dancer's note upgrades are perks since 12.9.
  for (const k in P.tuned || {}) P.perks['n_' + k] = 1;
  delete P.tuned;
  delete P.tuneO;
  if (P.beats) sortNotes();
  // Champions grown by Feed (removed in 9.2) go back to their normal size. Bone merge is gone (9.5): a giant
  // from an older save stays as an ordinary thrall, and Horde thralls no longer crumble.
  for (const a of RUN.allies) {
    delete a.big;
    delete a.exp;
    delete a.fury;
    if (a.champ && a.grow) {
      delete a.grow;
      champGrow(a);
    }
  }
  if (needSub(RUN.floor)) RUN.subPend = 'now';
  genNoise();
  computeFOV();
  flow();
}
function enterFloor(f) {
  const bi0 = bioNow();
  if (f > 1) tutEv('floor');
  if ((RUN.petCorpses || []).length) {
    log(`You leave your ${RUN.petCorpses.map(c => BEAST[c.kind].n).join(' and ')}'s remains behind.`, 'info');
    RUN.petCorpses = [];
  }
  if (P.cls === 'tamer') P.tameCh = tameMax();
  P.toxCh = toxMax();
  RUN.rally = null;
  RUN.mud = -1;
  RUN.clouds = [];
  RUN.wkC = {};
  RUN.undyUsed = 0;
  RUN.relArm = null;
  RUN.floor = f;
  RUN.inLair = 0;
  RUN.inTomb = 0;
  RUN.fT = RUN.turn;
  if (hasR('famine')) RUN.fast = (RUN.fast | 0) + 1;
  genFloor(f);
  if (hasR('horde')) {
    for (const m of RUN.mons) hordeHunt(m);
    log('The horde banner snaps in the wind. Everything on this floor is coming for you.', 'bad');
  }
  if (P.perks.regen) P.regenLeft = 5 * P.perks.regen;
  if (usesCh()) P.charges = maxCh();
  if (hasR('sandals')) {
    P.hp += gainMhp(relN('sandals'));
    addFloat(P.x, P.y - 0.4, `+${relN('sandals')} max health`, '#5be0b1');
  }
  healP(Math.round(P.mhp * (0.1 + 0.12 * (P.perks.mend | 0))));
  if (hasR('piggy') && P.gold >= 10) {
    const n = relN('piggy'),
      g = Math.min(100 * n, Math.round(P.gold * 0.1 * n));
    P.gold += g;
    log(`Your piggy bank pays ${g} gold of interest.`, 'gold');
  }
  if (hasR('ledger') && P.gold > 0) {
    const g = Math.round(P.gold * 0.15);
    P.gold -= g;
    if (g) log(`The usurer's ledger takes its cut: ${g} gold.`, 'bad');
  }
  const bi = bioNow();
  if (RUN.chase && f > 10) {
    banner(
      f === 11 ? 'SATAN WALKS TO THE GATE' : 'HOLD THE GATE',
      f === 11 ? 'Nobody holds it any more. Get there.' : 'He must not get past you.',
      '#ff5a3a'
    );
    log(
      f === 11
        ? 'Satan turns his back on you and walks. The road leads to the gate the King held. What stands beside it gives him strength, but every stop costs you time.'
        : RUN.late
          ? 'You are late: the gate already stands open a little. Put yourself between him and the daylight.'
          : 'You are here first. Put your back against the gate. When the gold tiles light up, stand on them.',
      'gold',
      SEEN
    );
  } else if (RUN.hell) {
    const c = RUN.hell;
    banner(
      c >= 10 ? 'THE PIT' : `CIRCLE ${c}: ${CIRCLES[c].toUpperCase()}`,
      CIRCLE_D[c],
      c >= 10 ? '#ff4a3a' : '#ff8a5a'
    );
    log(
      c >= 10
        ? `The Pit. ${CIRCLE_D[c]}`
        : `The ${['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'][c]} circle: ${CIRCLES[c]}. ${CIRCLE_D[c]}`,
      'gold',
      SEEN
    );
    if (c === 9) feat('circle9');
    if (c === 5) feat('circle5');
  } else if (bi !== bi0) {
    log(
      f === 10 ? 'Floor 10. Cold air spills from a throne room ahead.' : `You enter ${BIOMES[bi]}.`,
      'gold'
    );
    if (bi === 1) feat('first');
  } else log(`You descend to floor ${f}.`, 'info', SEEN);
  if (RUN.hell && corrupt()) {
    const bm = RUN.mons.find(q => MON[q.t].boss);
    if (bm)
      log(
        `Your corrupted soul feeds ${MON[bm.t].n}: +${12 * corrupt()}% health and +${corrupt()} attack.`,
        'bad'
      );
  }
  if (RUN.lair)
    log(
      `The stairs on this floor lead to ${nm({ t: RUN.lair })}. Explore first: there is no way back up.`,
      'bad'
    );
  if (RUN.bossAlive && f !== 10 && f !== 20 && !RUN.chase)
    log('Something guards the stairs on this floor. They stay sealed until it falls.', 'bad');
  if (f === 2 || f === 5 || f === 8 || (f > 10 && f % 3 === 0))
    log('Somewhere on this floor a merchant is humming.', 'gold');
  saveRun();
}
// 9.2: the stairs on floors 3, 6 and 9 lead to the miniboss's own room, and the stairs in there go on
// down. It is part of the same floor: no healing, recharge or interest until the next real floor.
// A run saved on an older floor, with the arena on the map, has no RUN.lair and goes straight down.
function enterLair() {
  if ((RUN.petCorpses || []).length) {
    log(`You leave your ${RUN.petCorpses.map(c => BEAST[c.kind].n).join(' and ')}'s remains behind.`, 'info');
    RUN.petCorpses = [];
  }
  RUN.rally = null;
  RUN.mud = -1;
  RUN.clouds = [];
  RUN.inLair = 1;
  RUN.fT = RUN.turn;
  genFloor(RUN.floor);
  const n = MON[BOSSES[RUN.floor]].n;
  banner(n.toUpperCase(), 'The stairs down are sealed until it falls.', '#ff8a5a');
  log(`${cap(n)} waits in the middle of the room. The stairs down are sealed until it falls.`, 'bad', SEEN);
  saveRun();
}
function descend() {
  cancelWalk();
  if (RUN.mode === 'tutorial') {
    endTutorial(true);
    return;
  }
  if (RUN.lair) {
    snd('stairs', null, null, { now: 1 });
    enterLair();
    snd('boss', null, null, { now: 1, at: 0.7 });
    renderUI();
    return;
  }
  if (needSub(RUN.floor + 1)) {
    RUN.subPend = 'descend';
    openSub();
    return;
  }
  snd('stairs', null, null, { now: 1 });
  enterFloor(RUN.floor + 1);
  if (RUN.bossAlive) snd('boss', null, null, { now: 1, at: 0.7 });
  renderUI();
}
function openSub() {
  const ss = SUBS[P.cls];
  if (!ss) return;
  const sig = baseAb(CLASSES[P.cls].sig);
  openModal(
    'sub',
    `<h2>Choose your path</h2><p class="mute">Before you go deeper, your ${sig.n} takes one of two forms for the rest of this run. This choice is for good. Keys 1 and 2 pick too.</p><div class="subs">${ss
      .map((q, i) => {
        const pk = PERKS.find(x => x.id === SUBPERK[q.id]);
        return `<button type="button" class="subc" data-sub="${i}" title="${attr(fullD(q))}"><img class="pi" src="${abPic(CLASSES[P.cls].sig, q.id)}" alt=""><span class="k">${i + 1}, ${q.tag}</span><span class="t">${q.n}</span><span class="sd">${q.d}</span>${pk ? `<span class="spk">Path perk: <b>${pk.n}</b>. ${(pk.dsub && pk.dsub[q.id]) || pk.d}</span>` : ''}</button>`;
      })
      .join('')}</div>`
  );
}
function pickSub(i) {
  const q = SUBS[P.cls] && SUBS[P.cls][i];
  if (!q || P.sub) return;
  snd('select', null, null, { now: 1 });
  P.sub = q.id;
  applySub(P.sub);
  subSetup();
  RUN.perkOpts = null;
  const go = RUN.subPend === 'descend';
  RUN.subPend = 0;
  banner(q.n.toUpperCase(), q.d, '#ffd166');
  log(`You walk the path of the ${q.n}. ${q.d}`, 'gold', SEEN);
  tutEv('sub');
  if (go) {
    enterFloor(RUN.floor + 1);
  } else saveRun();
  closeModal();
  renderUI();
}
function subSetup() {
  const sb = P.sub;
  if (sb === 'champion') {
    // Your best thrall becomes the champion; the two next best stay beside it.
    const now = a => (a.c ? thrallStats(a.c) : { hp: a.mhp, atk: a.atk, def: a.def || 0 }),
      worth = a => now(a).hp + now(a).atk * 4,
      th = (RUN.allies || []).filter(a => !a.dead && !a.pet).sort((x, y) => worth(y) - worth(x));
    th.slice(thrallCap()).forEach(a => {
      a.dead = 1;
      addBurst(a.x, a.y, '#d8e4ff', 8);
    });
    if (th[0]) {
      const n0 = now(th[0]);
      th[0].mhp = 0;
      makeChamp(th[0], {
        mhp: Math.round(n0.hp * CHAMP),
        atk: Math.round(n0.atk * CHAMP),
        def: (n0.def || 0) + 1
      });
      log('Your strongest thrall becomes your champion.', 'good');
    }
    RUN.allies = (RUN.allies || []).filter(a => !a.dead);
  }
  if (sb === 'soul') {
    const ps = pets();
    ps.slice(1).forEach(a => {
      a.dead = 1;
    });
    RUN.allies = (RUN.allies || []).filter(a => !a.dead);
    if (ps[0]) petsGrow();
  }
  if (sb === 'pack') petsGrow();
  if (sb === 'archmage') P.charges = Math.min(maxCh(), (P.charges | 0) + 2);
}
function hellDress(rooms, st) {
  const c = RUN.hell,
    inSp = (x, y) =>
      (RUN.special || []).some(
        sp => x >= sp.x - 1 && y >= sp.y - 1 && x < sp.x + sp.w + 1 && y < sp.y + sp.h + 1
      ),
    ok = (x, y) =>
      inb(x, y) &&
      tiles[I(x, y)] === 1 &&
      !fstyle[I(x, y)] &&
      !inSp(x, y) &&
      cheb({ x, y }, P) > 2 &&
      cheb({ x, y }, st) > 1;
  const rs = rooms.slice(1);
  if (c === 3)
    for (const r of rs) {
      if (R() > 0.75) continue;
      for (let b = ri(1, 2); b > 0; b--) {
        const cx0 = ri(r.x, r.x + r.w - 1),
          cy0 = ri(r.y, r.y + r.h - 1),
          rad = ri(1, 3);
        for (let y = cy0 - rad; y <= cy0 + rad; y++)
          for (let x = cx0 - rad; x <= cx0 + rad; x++)
            if (man({ x, y }, { x: cx0, y: cy0 }) <= rad + R() * 0.8 && ok(x, y)) fstyle[I(x, y)] = 9;
      }
    }
  if (c === 9)
    for (const r of rs) {
      if (R() > 0.8) continue;
      for (let y = r.y; y < r.y + r.h; y++)
        for (let x = r.x; x < r.x + r.w; x++) {
          if (!ok(x, y)) continue;
          let inner = true;
          for (let dy = -1; dy <= 1 && inner; dy++)
            for (let dx = -1; dx <= 1; dx++) {
              const j = I(x + dx, y + dy);
              if (
                tiles[j] !== 1 ||
                x + dx < r.x ||
                y + dy < r.y ||
                x + dx >= r.x + r.w ||
                y + dy >= r.y + r.h
              ) {
                inner = false;
                break;
              }
            }
          if (inner) fstyle[I(x, y)] = 10;
        }
    }
  if (c === 9) RUN.traps = RUN.traps.filter(t => fstyle[I(t.x, t.y)] !== 10);
  if (c === 7)
    for (const r of rs)
      for (let y = r.y; y < r.y + r.h; y++)
        for (let x = r.x; x < r.x + r.w; x++)
          if (R() < 0.07 && ok(x, y) && !itemAt(x, y) && !trapAt(x, y)) fstyle[I(x, y)] = 11;
  if (c === 6) {
    let n = ri(5, 7);
    for (let t = 0; t < 300 && n > 0; t++) {
      const r = pick(rs);
      if (!r) break;
      const x = ri(r.x + 1, r.x + r.w - 2),
        y = ri(r.y + 1, r.y + r.h - 2);
      if (
        !ok(x, y) ||
        itemAt(x, y) ||
        occupied(x, y) ||
        trapAt(x, y) ||
        RUN.items.some(q => q.k === 'tomb' && cheb(q, { x, y }) < 3)
      )
        continue;
      let inner = true;
      for (let dy = -1; dy <= 1 && inner; dy++)
        for (let dx = -1; dx <= 1; dx++)
          if (tiles[I(x + dx, y + dy)] !== 1) {
            inner = false;
            break;
          }
      if (!inner) continue;
      RUN.items.push({ k: 'tomb', x, y, ph: ri(0, 4) });
      n--;
    }
  }
  if (c === 8) {
    const dd = bfs(P.x, P.y),
      ctr = r => ({ x: r.x + (r.w >> 1), y: r.y + (r.h >> 1) });
    const cand = rs
      .map(r => ({ r, q: ctr(r) }))
      .filter(
        o =>
          (o.q.x === st.x && o.q.y === st.y) ||
          (ok(o.q.x, o.q.y) && !itemAt(o.q.x, o.q.y) && !occupied(o.q.x, o.q.y))
      )
      .map(o => Object.assign(o, { d: dd[I(o.q.x, o.q.y)] }))
      .filter(o => o.d > 0);
    const mx = Math.max(1, ...cand.map(o => o.d)),
      picks = [];
    for (const o of shuffle(cand.filter(o => o.d >= mx * 0.45))) {
      if (picks.every(q => cheb(q.q, o.q) >= 6)) picks.push(o);
      if (picks.length === 3) break;
    }
    if (picks.length >= 2) {
      tiles[I(st.x, st.y)] = 1;
      const real = pick(picks);
      tiles[I(real.q.x, real.q.y)] = 2;
      for (const o of picks)
        if (o !== real) {
          tiles[I(o.q.x, o.q.y)] = 2;
          RUN.fakes.push(I(o.q.x, o.q.y));
        }
    }
    let n = 3 - picks.length;
    for (const r of shuffle(rs.slice())) {
      if (n <= 0) break;
      const x = r.x + (r.w >> 1),
        y = r.y + (r.h >> 1);
      if (!ok(x, y) || itemAt(x, y) || occupied(x, y) || tiles[I(x, y)] === 2 || cheb({ x, y }, st) < 6)
        continue;
      tiles[I(x, y)] = 2;
      RUN.fakes.push(I(x, y));
      n--;
    }
    for (const o of RUN.items) if (o.k === 'chest' && !inSp(o.x, o.y) && R() < 0.5) o.mimic = 1;
    for (let k = 0; k < 2; k++) {
      const r = pick(rs);
      if (!r) break;
      for (let t = 0; t < 40; t++) {
        const x = ri(r.x, r.x + r.w - 1),
          y = ri(r.y, r.y + r.h - 1);
        if (ok(x, y) && !itemAt(x, y) && !occupied(x, y)) {
          RUN.items.push({ k: 'chest', x, y, mimic: 1 });
          break;
        }
      }
    }
  }
  if (c === 4)
    for (let k = 0; k < 3; k++) {
      const r = pick(rs);
      if (!r) break;
      for (let t = 0; t < 40; t++) {
        const x = ri(r.x, r.x + r.w - 1),
          y = ri(r.y, r.y + r.h - 1);
        if (ok(x, y) && !itemAt(x, y) && !occupied(x, y)) {
          RUN.items.push({ k: 'gold', x, y, v: goldFor(ri(8, 14) + RUN.floor * 2) });
          break;
        }
      }
    }
}
function fakeStair() {
  const i = I(P.x, P.y);
  RUN.fakes = RUN.fakes.filter(q => q !== i);
  tiles[i] = 1;
  shake(8);
  addBurst(P.x, P.y, '#c08cff', 20);
  banner('A LIE', 'The stairs dissolve into a grinning illusion.', '#c08cff');
  log('The stairs were a lie! Deceivers step out of the air.', 'bad', SEEN);
  let n = 0;
  for (const [dx, dy] of shuffle(DIRS.slice())) {
    if (n >= 2) break;
    const x = P.x + dx * 2,
      y = P.y + dy * 2;
    if (inb(x, y) && canStep(x, y) && !itemAt(x, y)) {
      addMon('deceiver', x, y, 1);
      n++;
    }
  }
  flow();
}
function hellTurn() {
  if (RUN.chase) return chaseTurn();
  const c = RUN.hell,
    T = RUN.turn;
  if (c === 5 && tiles[I(P.x, P.y)] === 4) {
    if (!RUN.styxTold) {
      RUN.styxTold = 1;
      log('The Styx boils your skin. Get out of the water!', 'bad', ONCE);
    }
    hurtP(2 + Math.floor(RUN.floor / 5), 'the Styx', 'dot');
    if (!RUN.active) return;
  }
  if (c === 2) {
    if (!RUN.gale && T % 8 === 0 && T > 2) {
      const dirs = [
          [1, 0, 'west'],
          [-1, 0, 'east'],
          [0, 1, 'north'],
          [0, -1, 'south']
        ],
        dd = pick(dirs);
      RUN.gale = { dx: dd[0], dy: dd[1], t: T + 2 };
      log(`A howling gale rises from the ${dd[2]}! Wait (Space) to brace, or be thrown.`, 'bad');
      toast('A gale is coming: wait to brace yourself.');
      for (let k = 0; k < 24; k++)
        FX.parts.push({
          x: P.x + (R() - 0.5) * 16,
          y: P.y + (R() - 0.5) * 10,
          vx: dd[0] * 6,
          vy: dd[1] * 6,
          c: 'rgba(230,200,240,.8)',
          t: fxT(),
          life: 600 + R() * 400,
          g: 0
        });
    } else if (RUN.gale && T >= RUN.gale.t) {
      const g = RUN.gale;
      RUN.gale = null;
      for (let k = 0; k < 30; k++)
        FX.parts.push({
          x: P.x + (R() - 0.5) * 16,
          y: P.y + (R() - 0.5) * 10,
          vx: g.dx * 9,
          vy: g.dy * 9,
          c: 'rgba(240,210,250,.9)',
          t: fxT(),
          life: 500 + R() * 300,
          g: 0
        });
      for (const m of RUN.mons) {
        if (m.dead || MON[m.t].boss || cheb(m, P) > 10) continue;
        const x = m.x + g.dx,
          y = m.y + g.dy;
        if (
          !inb(x, y) ||
          solid(I(x, y)) ||
          monAt(x, y) ||
          allyAt(x, y) ||
          blockAt(x, y) ||
          (P.x === x && P.y === y)
        )
          continue;
        if (tiles[I(x, y)] === 3) {
          m.x = x;
          m.y = y;
          damageMon(m, 999, false, 'blast');
          if (vis[I(x, y)]) log(`The gale hurls ${nm(m)} into the lava!`, 'good', SEEN);
          continue;
        }
        m.x = x;
        m.y = y;
      }
      RUN.mons = RUN.mons.filter(m => !m.dead);
      if ((RUN.braceT | 0) >= g.t - 1 || essB('harpy')) {
        addFloat(P.x, P.y, 'braced', '#c9bcc4');
        log('You brace yourself and the gale howls past.', 'good', SEEN);
      } else {
        let k = 0;
        for (; k < 2; k++) {
          const x = P.x + g.dx,
            y = P.y + g.dy;
          if (
            !inb(x, y) ||
            solid(I(x, y)) ||
            tiles[I(x, y)] === 3 ||
            monAt(x, y) ||
            allyAt(x, y) ||
            blockAt(x, y)
          )
            break;
          P.x = x;
          P.y = y;
          const tr = trapAt(x, y);
          if (tr) {
            springTrap(tr);
            break;
          }
        }
        if (k) {
          cancelWalk();
          addFloat(P.x, P.y, 'thrown', '#e9c6ff');
          log(`The gale throws you ${k} tile${k > 1 ? 's' : ''}.`, 'bad', SEEN);
          pickup();
        } else log('The gale slams you into the wall.', 'info', SEEN);
      }
      flow();
    }
  }
  if (c === 4 && T % 6 === 0 && T > 2) {
    const dmg = 5 + Math.round(RUN.floor * 0.6),
      pts = [],
      free = (x, y) => inb(x, y) && !solid(I(x, y)) && tiles[I(x, y)] !== 3 && !monAt(x, y) && !blockAt(x, y),
      rowOk = free(P.x, P.y - 1) || free(P.x, P.y + 1),
      colOk = free(P.x - 1, P.y) || free(P.x + 1, P.y),
      opts = [];
    if (rowOk) opts.push(1);
    if (colOk) opts.push(0);
    if (!opts.length) {
      if (DIRS.some(([dx, dy]) => free(P.x + dx, P.y + dy))) pts.push({ x: P.x, y: P.y });
    } else {
      const horiz = pick(opts) === 1;
      for (const sgn of [-1, 1])
        for (let k = sgn < 0 ? 0 : 1; k <= 9; k++) {
          const x = P.x + (horiz ? sgn * k : 0),
            y = P.y + (horiz ? 0 : sgn * k);
          if (!inb(x, y) || solid(I(x, y))) break;
          pts.push({ x, y });
        }
    }
    for (const q of pts)
      if (!RUN.warn.some(w => w.x === q.x && w.y === q.y))
        RUN.warn.push({
          x: q.x,
          y: q.y,
          t: T,
          d: dmg,
          src: 'a rolling weight',
          poison: 0,
          burst: dmg,
          soft: 1
        });
    if (pts.length)
      log(
        pts.length > 1
          ? 'An iron weight comes rumbling at you! Step off the line.'
          : 'An iron weight drops from above! Step aside.',
        'bad'
      );
  }
  if (c === 6) {
    for (const o of RUN.items) {
      if (o.k !== 'tomb' || cheb(o, P) > 7 || (T + o.ph) % 5) continue;
      const dmg = 5 + Math.round(RUN.floor * 0.7);
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const x = o.x + dx,
            y = o.y + dy;
          if (inb(x, y) && !solid(I(x, y)) && !RUN.warn.some(w => w.x === x && w.y === y && w.t === T + 1))
            RUN.warn.push({
              x,
              y,
              t: T + 1,
              d: dmg,
              src: 'a burning tomb',
              poison: 0,
              burst: dmg,
              fire: 1,
              soft: 1
            });
        }
      if (vis[I(o.x, o.y)] && !RUN.tombTold) {
        RUN.tombTold = 1;
        log('A tomb roars with flame. Get clear of the marked tiles!', 'bad', ONCE);
      }
    }
  }
}
