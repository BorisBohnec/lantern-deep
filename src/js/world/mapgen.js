function bfs(sx, sy, limit, mon, out) {
  const d = out || new Int16Array(MW * MH);
  d.fill(-1);
  const q = [I(sx, sy)];
  d[q[0]] = 0;
  for (let h = 0; h < q.length; h++) {
    const i = q[h],
      v = d[i];
    if (limit && v >= limit) continue;
    const x = i % MW,
      y = (i - x) / MW;
    for (const [dx, dy] of DIRS) {
      const nx = x + dx,
        ny = y + dy;
      if (!inb(nx, ny)) continue;
      const j = I(nx, ny);
      if (d[j] >= 0 || solid(j)) continue;
      if (mon && (tiles[j] === 3 || blockAt(nx, ny))) continue;
      d[j] = v + 1;
      q.push(j);
    }
  }
  return d;
}
const flow = () => bfs(P.x, P.y, 60, true, dist);
function addMon(t, x, y, awake) {
  const B = MON[t],
    f = RUN.route === 'hell' && RUN.floor > 10 ? 10 + (RUN.floor - 10) * 0.6 : RUN.floor;
  let hp = B.boss ? B.hp * 1.1 : B.hp * (1 + 0.3 * (f - 1)),
    atk = B.atk + (B.boss ? 0 : Math.round((f - 1) * 0.92));
  if (f > 10) {
    hp *= Math.pow(1.1, f - 10);
    atk += Math.round((f - 10) * 0.6);
  }
  if (curse('hard')) hp *= HEATK.hard();
  if (curse('guard') && B.mini && t !== 'king') hp *= HEATK.guard();
  if (hasR('crown')) atk += 1;
  hp = Math.round(hp);
  const cor = B.boss && RUN.route === 'hell' && RUN.floor > 10 ? corrupt() : 0;
  if (cor) {
    hp = Math.round(hp * (1 + 0.12 * cor));
    atk += cor;
  }
  const m = {
    t,
    x,
    y,
    hp,
    mhp: hp,
    atk,
    def: B.def,
    en: 0,
    awake: awake ? 1 : 0,
    stun: 0,
    burn: 0,
    poison: 0,
    cd: ri(0, 2),
    gen: 0,
    face: R() < 0.5 ? -1 : 1,
    _dx: x,
    _dy: y,
    hx: x,
    hy: y
  };
  const rs = R();
  m.st =
    B.boss || B.rooted
      ? 'guard'
      : B.erratic
        ? 'wander'
        : rs < 0.2
          ? 'sleep'
          : rs < 0.72
            ? 'wander'
            : 'guard';
  if (awake) {
    m.ai = 'hunt';
    m.lkp = { x: P.x, y: P.y };
  }
  RUN.mons.push(m);
  return m;
}
function makeElite(m, n) {
  const keys = Object.keys(AFX);
  if (curse('affix') && R() < HEATK.affix()) n = Math.min(3, n + 1);
  m.afx = [];
  while (m.afx.length < n) {
    const k = pick(keys);
    if (m.afx.indexOf(k) < 0) m.afx.push(k);
  }
  m.mhp = Math.round(m.mhp * 2.5);
  m.hp = m.mhp;
  m.afx.forEach(k => {
    if (AFX[k].ap) AFX[k].ap(m);
  });
}
function revealMap() {
  const rd = bfs(P.x, P.y);
  for (let i = 0; i < tiles.length; i++)
    if (rd[i] >= 0) {
      seen[i] = 1;
      const x = i % MW,
        y = (i - x) / MW;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) if (inb(x + dx, y + dy)) seen[I(x + dx, y + dy)] = 1;
    }
}
function genFloor(f) {
  tiles = new Uint8Array(MW * MH);
  seen = new Uint8Array(MW * MH);
  fstyle = new Uint8Array(MW * MH);
  RUN.mons = [];
  RUN.items = [];
  RUN.warn = [];
  RUN.decor = [];
  RUN.traps = [];
  RUN.corpses = [];
  RUN.rooms = [];
  RUN.special = [];
  RUN.bossAlive = 0;
  RUN.fakes = [];
  RUN.hell = hellC();
  RUN.gale = null;
  spearHome();
  RUN.lair = null;
  // A miniboss room or the King's tomb is still the same floor, so what lasts "this floor" carries into it.
  if (!RUN.inLair && !RUN.inTomb) {
    RUN.floorKills = 0;
    RUN.smokeUsed = 0;
    RUN.noTame = {};
    if (P.sacT) {
      P.sacT = 0;
      P.sacA = 0;
      P.sacD = 0;
    }
  }
  const bi = bioNow();
  const carve = (x, y, w, h, v) => {
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++) if (inb(i, j)) tiles[I(i, j)] = v == null ? 1 : v;
  };
  const deco = (x, y, k) => {
    if (inb(x, y) && tiles[I(x, y)] === 1 && !RUN.decor.some(d => d.x === x && d.y === y))
      RUN.decor.push({ x, y, k });
  };
  // The three miniboss arenas (8.8): a crypt with four pillars, a round fungal grove, a forge.
  const carveArena = r => {
    const b = r.arena;
    r.shape = 'arena';
    if (b === 'spore') {
      const cxr = r.x + (r.w - 1) / 2,
        cyr = r.y + (r.h - 1) / 2;
      for (let j = r.y; j < r.y + r.h; j++)
        for (let i = r.x; i < r.x + r.w; i++) {
          const a2 = (i - cxr) / (r.w / 2),
            b2 = (j - cyr) / (r.h / 2);
          if (a2 * a2 + b2 * b2 <= 1.1) {
            tiles[I(i, j)] = 1;
            fstyle[I(i, j)] = 3;
          }
        }
      for (let k = 0; k < 36; k++) deco(ri(r.x, r.x + r.w - 1), ri(r.y, r.y + r.h - 1), 'mushroom');
      return;
    }
    carve(r.x, r.y, r.w, r.h);
    for (let a2 = 0; a2 < 2; a2++)
      for (let b2 = 0; b2 < 2 - a2; b2++) {
        tiles[I(r.x + a2, r.y + b2)] = 0;
        tiles[I(r.x + r.w - 1 - a2, r.y + b2)] = 0;
        tiles[I(r.x + a2, r.y + r.h - 1 - b2)] = 0;
        tiles[I(r.x + r.w - 1 - a2, r.y + r.h - 1 - b2)] = 0;
      }
    for (let j = r.y; j < r.y + r.h; j++)
      for (let i = r.x; i < r.x + r.w; i++)
        if (tiles[I(i, j)] === 1) fstyle[I(i, j)] = b === 'warden' ? 2 : 8;
    if (b === 'warden') {
      for (const [x, y] of [
        [r.x + 4, r.y + 3],
        [r.x + (r.w >> 1), r.y + 3],
        [r.x + r.w - 5, r.y + 3],
        [r.x + 4, r.y + r.h - 4],
        [r.x + r.w - 5, r.y + r.h - 4]
      ]) {
        tiles[I(x, y)] = 0;
        for (const [dx, dy] of DIRS) if (R() < 0.5) deco(x + dx, y + dy, 'candle');
      }
      for (let k = 0; k < 10; k++)
        deco(pick([r.x + 1, r.x + r.w - 2]), ri(r.y + 2, r.y + r.h - 3), pick(['skull', 'bones']));
    } else {
      for (let k = 0; k < 8; k++)
        deco(ri(r.x + 2, r.x + r.w - 3), pick([r.y + 1, r.y + r.h - 2]), pick(['coal', 'logs', 'quench', 'chain']));
      r.braz = [
        [r.x + 2, r.y + 2],
        [r.x + r.w - 3, r.y + 2],
        [r.x + 2, r.y + r.h - 3],
        [r.x + r.w - 3, r.y + r.h - 3]
      ];
    }
  };
  if (RUN.chase && f === 11) {
    genChase(deco);
  } else if (RUN.chase && f === 12) {
    genGate(carve, deco);
  } else if (RUN.route === 'hell' && f === 20) {
    genPit(carve, deco);
  } else if (RUN.mode === 'tutorial') {
    // The practice floor: east along the top row, down, and back west along the bottom row.
    // Each room teaches the steps of TUT (ui/tutorial.js) named in its tut; walking in goes to that step.
    const room = (x, y, w, h, n, tut) => {
      carve(x, y, w, h);
      RUN.rooms.push({ x, y, w, h, n, tut, seen: 0 });
    };
    room(2, 4, 7, 7, 'the first room. Move, zoom and get your bearings');
    carve(9, 7, 3, 1);
    room(12, 4, 7, 7, 'a room with a rat and a goblin. Let them come to you', 'fight');
    carve(19, 7, 3, 1);
    room(22, 4, 7, 7, 'a vent hall. Watch the red tiles', 'danger');
    carve(29, 7, 3, 1);
    room(32, 4, 7, 7, 'the training yard. Try your abilities and your belt on the dummies', 'abil');
    carve(39, 7, 3, 1);
    room(42, 4, 5, 7, 'a quiet corner with a chest. The way on leads south');
    carve(44, 11, 1, 4);
    room(35, 15, 11, 7, 'a den. Something sleeps in here', 'sneak');
    carve(32, 18, 3, 1);
    room(19, 14, 13, 9, "the practice guardian's hall", 'weak');
    carve(16, 18, 3, 1);
    room(9, 15, 7, 7, "a merchant's corner", 'shop');
    carve(7, 18, 2, 1);
    room(2, 15, 5, 7, 'the last room. The stairs end the tutorial', 'stats');
    tiles[I(3, 18)] = 2;
    P.x = 4;
    P.y = 7;
    for (const [x, y] of [
      [2, 4],
      [8, 4],
      [2, 10],
      [8, 10],
      [12, 4],
      [18, 10],
      [32, 4],
      [38, 10],
      [42, 4],
      [46, 10],
      [35, 15],
      [45, 21],
      [19, 14],
      [31, 14],
      [19, 22],
      [31, 22],
      [9, 15],
      [15, 21],
      [2, 15],
      [2, 21]
    ])
      deco(x, y, 'candle');
    addMon('rat', 17, 7).st = 'guard';
    addMon('goblin', 17, 5).st = 'guard';
    // Two sleepers, far enough apart that a fight with the first leaves the second one asleep.
    addMon('goblin', 41, 20).st = 'sleep';
    addMon('goblin', 36, 16).st = 'sleep';
    // The practice guardian (pracAct in combat/miniboss.js): a Bone Warden that never moves or falls.
    const pg = addMon('warden', 25, 18);
    pg.prac = 1;
    pg.atk = 3;
    const vents = [];
    for (let y = 4; y < 11; y++)
      for (let x = 22; x < 29; x++)
        if ((x + y) % 2 === 1 && !(y === 7 && (x === 22 || x === 28))) {
          vents.push(I(x, y));
          fstyle[I(x, y)] = 5;
        }
    RUN.special.push({ k: 'vent', id: 1, x: 22, y: 4, w: 7, h: 7, vents, ph: 0 });
    for (const [x, y] of [
      [36, 5],
      [36, 9]
    ]) {
      const d = addMon('skel', x, y, 1);
      d.dummy = 1;
      d.mhp = d.hp = 80;
      d.atk = 0;
      d.sp = 0;
      d.st = 'statue';
      d.awake = 1;
    }
    RUN.items.push(
      { k: 'bomb', x: 33, y: 5, n: 1 },
      { k: 'keg', x: 35, y: 7 },
      { k: 'crate', x: 40, y: 7 },
      { k: 'chest', x: 44, y: 5 },
      { k: 'potion', x: 34, y: 9 },
      { k: 'gold', x: 14, y: 18, v: 400 },
      Object.assign({ k: 'merchant', x: 12, y: 16, stock: mkStock(), gamble: 0 }, mkRelics())
    );
    for (let y = 4; y < 11; y++) for (let x = 42; x < 47; x++) fstyle[I(x, y)] = 2;
    for (let y = 15; y < 22; y++) for (let x = 2; x < 7; x++) fstyle[I(x, y)] = 2;
  } else if (RUN.mode === 'arena') {
    carve(6, 3, 36, 24);
    for (const [x, y] of [
      [12, 8],
      [34, 8],
      [12, 20],
      [34, 20]
    ])
      carve(x, y, 2, 2, 0);
    for (const [x, y] of [
      [23, 9],
      [24, 20]
    ])
      tiles[I(x, y)] = 0;
    P.x = 24;
    P.y = 15;
    for (let k = 0; k < 16; k++) deco(ri(7, 40), ri(4, 25), pick(['bones', 'skull', 'bones', 'skull']));
    for (let y = 12; y <= 18; y++) for (let x = 21; x <= 27; x++) fstyle[I(x, y)] = 2;
  } else if (RUN.inLair) {
    // 9.2: the miniboss room under floors 3, 6 and 9 (enterLair in run.js): its arena and nothing else.
    // You come in at the south edge; the way down is in the middle, under the boss's guard.
    const [aw, ah] = LAIR[BOSSES[f]],
      arena = { x: (MW - aw) >> 1, y: (MH - ah) >> 1, w: aw, h: ah, arena: BOSSES[f] };
    carveArena(arena);
    const st = { x: arena.x + (aw >> 1), y: arena.y + (ah >> 1) };
    tiles[I(st.x, st.y)] = 2;
    P.x = st.x;
    P.y = arena.y + arena.h - 1;
    RUN.rooms.push({
      x: arena.x,
      y: arena.y,
      w: arena.w,
      h: arena.h,
      n: { warden: "the Warden's crypt", spore: 'the spore grove', tyrant: "the Tyrant's forge" }[
        arena.arena
      ],
      seen: 0
    });
    // 9.0: the Tyrant's forge has fire spewers in its corners: flame vents in a small plus that flare
    // every third turn. (They used to be braziers, which belong to Satan's Seal of Wrath.)
    if (arena.braz) {
      const vents = [];
      for (const [x, y] of arena.braz)
        for (const [dx, dy] of [[0, 0], ...DIRS]) {
          const i = I(x + dx, y + dy);
          if (inb(x + dx, y + dy) && tiles[i] === 1 && vents.indexOf(i) < 0 && !itemAt(x + dx, y + dy)) {
            vents.push(i);
            fstyle[i] = 5;
          }
        }
      if (vents.length)
        RUN.special.push({
          k: 'vent',
          id: 'forge',
          x: arena.x,
          y: arena.y,
          w: arena.w,
          h: arena.h,
          vents,
          ph: ri(0, 2)
        });
    }
    const b = addMon(arena.arena, st.x - 1, st.y - 1);
    b.ar = { x: arena.x, y: arena.y, w: arena.w, h: arena.h };
    // How each is opened up: combat/boss-arenas.js.
    if (b.t === 'spore') {
      b.sty = 'cap';
      for (const [x, y] of ROOTS) addRoot(arena.x + x, arena.y + y);
    } else if (b.t === 'tyrant') {
      b.sty = 'arm';
      for (const [x, y] of ANVILS) RUN.items.push({ k: 'ganvil', x: arena.x + x, y: arena.y + y });
    }
    RUN.bossAlive = 1;
  } else if (f === 10 && RUN.inTomb) {
    // Heat 10: the King's tomb under his hall (fallTurn in combat/heat.js). You land at the south end and
    // he gets up at the north end, out of your light. No fountain here, and no way back.
    const ar = { x: 10, y: 3, w: 28, h: 22 };
    carve(ar.x, ar.y, ar.w, ar.h);
    for (const x of [10, 11, 36, 37]) for (const y of [3, 24]) tiles[I(x, y)] = 0;
    for (const y of [4, 23]) for (const x of [10, 37]) tiles[I(x, y)] = 0;
    // Pillars in two rows, two wide.
    for (const y of [8, 13, 18]) for (const x of [15, 31]) carve(x, y, 2, 2, 0);
    for (let y = ar.y; y < ar.y + ar.h; y++) for (let x = 23; x <= 24; x++) fstyle[I(x, y)] = 1;
    for (let y = 4; y <= 8; y++) for (let x = 21; x <= 26; x++) fstyle[I(x, y)] = 1;
    P.x = 24;
    P.y = 23;
    RUN.rooms.push({ ...ar, n: "the King's tomb", seen: 0 });
    const k = addMon('king', 24, 6, 1);
    // He rages from the start and calls no one.
    Object.assign(k, { ar, risen: 1, enraged: 1, called: 1, sty: 'law', act: 3 });
    RUN.bossAlive = 1;
    Object.keys(CLASSES)
      .filter(c => !META.unlocked[c])
      .forEach((c, i) => i < 6 && RUN.items.push({ k: 'cage', cls: c, x: [20, 28, 17, 31, 14, 34][i], y: 3 }));
    for (const [x, y] of [
      [22, 4],
      [26, 4],
      [13, 5],
      [34, 5],
      [13, 22],
      [34, 22],
      [18, 13],
      [30, 13]
    ])
      deco(x, y, 'candle');
    for (let i = 0; i < 14; i++) deco(ri(11, 36), ri(9, 22), pick(['bones', 'skull', 'bones']));
  } else if (f === 10) {
    carve(8, 2, 32, 14);
    carve(19, 21, 10, 6);
    carve(24, 16, 1, 5);
    for (const [x, y] of [
      [14, 6],
      [14, 11],
      [33, 6],
      [33, 11],
      [19, 8],
      [28, 8],
      [19, 9],
      [28, 9]
    ])
      tiles[I(x, y)] = 0;
    for (let y = 2; y < 16; y++) for (let x = 23; x <= 25; x++) fstyle[I(x, y)] = 1;
    for (let x = 24; x <= 24; x++) for (let y = 16; y < 27; y++) fstyle[I(x, y)] = 1;
    P.x = 24;
    P.y = 24;
    const hall = { x: 8, y: 2, w: 32, h: 14 },
      king = addMon('king', 24, 5);
    // His three acts: combat/boss-arenas.js.
    Object.assign(king, { ar: hall, ar0: { ...hall }, sty: 'law', act: 1, gate: Math.ceil((king.mhp * 2) / 3) });
    RUN.bossAlive = 1;
    // A hanging cage for every hero still locked. Killing the King frees one of them.
    const cs = [
      [20, 2],
      [28, 2],
      [16, 2],
      [32, 2],
      [12, 2],
      [36, 2]
    ];
    Object.keys(CLASSES)
      .filter(k => !META.unlocked[k])
      .forEach((k, i) => cs[i] && RUN.items.push({ k: 'cage', cls: k, x: cs[i][0], y: cs[i][1] }));
    RUN.items.push(
      { k: 'fountain', x: 20, y: 22 },
      { k: 'potion', x: 27, y: 22 },
      { k: 'potion', x: 27, y: 25 }
    );
    for (const [x, y] of [
      [9, 3],
      [38, 3],
      [9, 14],
      [38, 14],
      [13, 5],
      [34, 5]
    ])
      deco(x, y, 'candle');
    for (const [x, y] of [
      [20, 25],
      [27, 23]
    ])
      deco(x, y, 'skull');
  } else {
    const rooms = [];
    // 9.2: a miniboss floor (3, 6, 9) is a full floor; its stairs lead to the boss's own room (RUN.lair).
    const mb =
      !RUN.hell && RUN.mode !== 'custom' && f <= 9 && BOSSES[f] && MON[BOSSES[f]].mini ? BOSSES[f] : null;
    RUN.lair = mb;
    // 13.6: rooms kept for puzzles (world/puzzles.js), one or two a floor. One more is made, in case the stairs land in one.
    const pzWant = !RUN.hell && f >= 2 && f <= 9 ? (R() < 0.3 ? 2 : 1) : 0;
    for (let t = 0; t < 400 && rooms.length < 13; t++) {
      const big = pzWant && rooms.length && rooms.length <= pzWant + 1,
        w = big ? ri(7, 10) : ri(4, 10),
        h = big ? ri(6, 7) : ri(4, 7),
        x = ri(1, MW - w - 1),
        y = ri(1, MH - h - 1);
      if (rooms.some(r => x <= r.x + r.w && x + w >= r.x && y <= r.y + r.h && y + h >= r.y)) continue;
      rooms.push(big ? { x, y, w, h, theme: 'pz' } : { x, y, w, h });
    }
    const shapes =
      bi >= 6
        ? ['rect', 'chamfer', 'cross', 'ellipse', 'rect']
        : [
            ['rect', 'rect', 'chamfer', 'cross'],
            ['ellipse', 'ellipse', 'ellipse', 'cross', 'rect'],
            ['rect', 'chamfer', 'chamfer', 'cross'],
            ['rect'],
            ['rect', 'ellipse', 'chamfer', 'cross']
          ][bi] || ['rect'];
    const C = r => ({ x: r.x + (r.w >> 1), y: r.y + (r.h >> 1) });
    rooms.forEach(r => {
      r.shape = r.theme ? 'rect' : pick(shapes);
      if (r.shape === 'ellipse') {
        const cxr = r.x + (r.w - 1) / 2,
          cyr = r.y + (r.h - 1) / 2,
          rx = r.w / 2,
          ry = r.h / 2;
        for (let j = r.y; j < r.y + r.h; j++)
          for (let i = r.x; i < r.x + r.w; i++) {
            const a = (i - cxr) / rx,
              b = (j - cyr) / ry;
            if (a * a + b * b <= 1.1) tiles[I(i, j)] = 1;
          }
      } else if (r.shape === 'cross' && r.w >= 5 && r.h >= 5) {
        const c = C(r),
          hb = Math.max(1, r.h >> 2),
          wb = Math.max(1, r.w >> 2);
        carve(r.x, c.y - hb, r.w, hb * 2 + 1);
        carve(c.x - wb, r.y, wb * 2 + 1, r.h);
      } else if (r.shape === 'chamfer' && r.w >= 5 && r.h >= 5) {
        carve(r.x, r.y, r.w, r.h);
        const k = r.w >= 7 && r.h >= 6 ? 2 : 1;
        for (let a = 0; a < k; a++)
          for (let b = 0; b < k - a; b++) {
            tiles[I(r.x + a, r.y + b)] = 0;
            tiles[I(r.x + r.w - 1 - a, r.y + b)] = 0;
            tiles[I(r.x + a, r.y + r.h - 1 - b)] = 0;
            tiles[I(r.x + r.w - 1 - a, r.y + r.h - 1 - b)] = 0;
          }
      } else {
        r.shape = 'rect';
        carve(r.x, r.y, r.w, r.h);
      }
    });
    const tpool =
      bi >= 6
        ? RUN.hell === 5
          ? ['pool', 'pool', 'pool', 'pillars', 'den', 'traps']
          : ['pillars', 'den', 'ossuary', 'traps', 'shrine', 'library']
        : THEME_POOL[bi] || [];
    shuffle(rooms.slice(1).filter(r => !r.theme))
      .slice(0, ri(3, 5))
      .forEach(r => {
        const ok = tpool
          .filter(
            t => t !== 'pillars' || (r.w >= 7 && r.h >= 5 && r.shape !== 'ellipse' && r.shape !== 'cross')
          )
          .filter(t => t !== 'pool' || (r.w >= 6 && r.h >= 5));
        if (ok.length) r.theme = pick(ok);
      });
    rooms.forEach(r => {
      if (r.theme === 'pillars') {
        for (let x = r.x + 1; x <= r.x + r.w - 2; x += 2) {
          tiles[I(x, r.y + 1)] = 0;
          tiles[I(x, r.y + r.h - 2)] = 0;
        }
      } else if (r.theme === 'pool') {
        const cxr = r.x + (r.w - 1) / 2,
          cyr = r.y + (r.h - 1) / 2,
          rx = r.w / 2 - 1,
          ry = r.h / 2 - 1;
        for (let j = r.y + 1; j < r.y + r.h - 1; j++)
          for (let i = r.x + 1; i < r.x + r.w - 1; i++) {
            const a = (i - cxr) / rx,
              b = (j - cyr) / ry;
            if (a * a + b * b <= 1 && tiles[I(i, j)] === 1) tiles[I(i, j)] = 4;
          }
      } else if (
        (bi === 2 || RUN.hell === 6 || RUN.hell === 7) &&
        !r.theme &&
        r !== rooms[0] &&
        r.w >= 5 &&
        r.h >= 5 &&
        R() < (RUN.hell === 7 ? 0.65 : 0.5)
      ) {
        const lw = ri(2, Math.min(3, r.w - 2)),
          lh = ri(2, Math.min(3, r.h - 2)),
          lx = ri(r.x + 1, r.x + r.w - 1 - lw),
          ly = ri(r.y + 1, r.y + r.h - 1 - lh);
        for (let j = ly; j < ly + lh; j++)
          for (let i = lx; i < lx + lw; i++) if (tiles[I(i, j)] === 1) tiles[I(i, j)] = 3;
      }
    });
    const link = (a, b) => {
      const A = C(a),
        B = C(b);
      if (R() < 0.5) {
        carve(Math.min(A.x, B.x), A.y, Math.abs(A.x - B.x) + 1, 1);
        carve(B.x, Math.min(A.y, B.y), 1, Math.abs(A.y - B.y) + 1);
      } else {
        carve(A.x, Math.min(A.y, B.y), 1, Math.abs(A.y - B.y) + 1);
        carve(Math.min(A.x, B.x), B.y, Math.abs(A.x - B.x) + 1, 1);
      }
    };
    for (let i = 1; i < rooms.length; i++) {
      let b = 0,
        bd = 1e9;
      for (let j = 0; j < i; j++) {
        const d = man(C(rooms[i]), C(rooms[j]));
        if (d < bd) {
          bd = d;
          b = j;
        }
      }
      link(rooms[i], rooms[b]);
    }
    for (let k = 0; k < 2; k++) link(pick(rooms), pick(rooms));
    {
      const s0 = C(rooms[0]);
      for (let it = 0; it < 60; it++) {
        const reach = new Uint8Array(MW * MH),
          q = [I(s0.x, s0.y)];
        reach[q[0]] = 1;
        for (let h = 0; h < q.length; h++) {
          const i = q[h],
            x = i % MW,
            y = (i - x) / MW;
          for (const [dx, dy] of DIRS) {
            const nx = x + dx,
              ny = y + dy;
            if (!inb(nx, ny)) continue;
            const j = I(nx, ny);
            if (reach[j] || solid(j) || tiles[j] === 3) continue;
            reach[j] = 1;
            q.push(j);
          }
        }
        let both = -1,
          any = -1;
        for (let i = 0; i < MW * MH && both < 0; i++) {
          if (tiles[i] !== 3) continue;
          const x = i % MW,
            y = (i - x) / MW;
          let a = 0,
            b = 0;
          for (const [dx, dy] of DIRS) {
            const nx = x + dx,
              ny = y + dy;
            if (!inb(nx, ny)) continue;
            const j = I(nx, ny);
            if (solid(j) || tiles[j] === 3) continue;
            if (reach[j]) a = 1;
            else b = 1;
          }
          if (a && b) both = i;
          else if (b && any < 0) any = i;
        }
        const fix = both >= 0 ? both : any;
        if (fix < 0) break;
        tiles[fix] = 1;
      }
    }
    const s = rooms[0],
      sc = C(s);
    P.x = sc.x;
    P.y = sc.y;
    const d = bfs(P.x, P.y);
    let far = rooms[rooms.length - 1],
      fd = -1;
    for (const r of rooms) {
      const c = C(r),
        v = d[I(c.x, c.y)];
      if (v > fd) {
        fd = v;
        far = r;
      }
    }
    const st = C(far);
    tiles[I(st.x, st.y)] = 2;
    {
      const pz = rooms.filter(r => r.theme === 'pz');
      for (const r of pz) if (r === far || pz.indexOf(r) >= pzWant + (pz.includes(far) ? 1 : 0)) delete r.theme;
    }
    // Nothing else is put into a puzzle room.
    const openRooms = rooms.filter(r => r.theme !== 'pz');
    const bossT = RUN.hell
      ? HBOSS[RUN.hell] || null
      : mb
        ? null
        : f <= 10
          ? BOSSES[f]
          : f % 5 === 0
            ? pick(['warden', 'spore', 'tyrant'])
            : null;
    if (bossT) {
      let bp = null;
      for (let r = 1; r <= 2 && !bp; r++)
        for (let dy = -r; dy <= r && !bp; dy++)
          for (let dx = -r; dx <= r && !bp; dx++) {
            const x = st.x + dx,
              y = st.y + dy;
            if (inb(x, y) && tiles[I(x, y)] === 1 && !(x === P.x && y === P.y)) bp = { x, y };
          }
      if (bp) {
        addMon(bossT, bp.x, bp.y);
        RUN.bossAlive = 1;
      }
    }
    const inStart = (x, y) => x >= s.x - 1 && x <= s.x + s.w && y >= s.y - 1 && y <= s.y + s.h;
    const spotIn = (rs, minD, inner) => {
      for (let t = 0; t < 600; t++) {
        const r = pick(rs),
          x = ri(r.x, r.x + r.w - 1),
          y = ri(r.y, r.y + r.h - 1),
          i = I(x, y);
        if (tiles[i] !== 1 || d[i] < minD || (minD > 0 && inStart(x, y)) || occupied(x, y) || itemAt(x, y))
          continue;
        if (inner) {
          let ok = true;
          for (let dy = -1; dy <= 1 && ok; dy++)
            for (let dx = -1; dx <= 1; dx++)
              if (tiles[I(x + dx, y + dy)] !== 1) {
                ok = false;
                break;
              }
          if (!ok) continue;
        }
        return { x, y };
      }
      return null;
    };
    const spot = (minD, inner) => spotIn(openRooms, minD, inner);
    const pool =
        bi >= 6
          ? HPOOL[RUN.hell]
          : bi === 4
            ? POOLS[0].concat(POOLS[1], POOLS[2])
            : POOLS[bi].filter(p => f >= p[2]),
      tw = pool.reduce((a, p) => a + p[1], 0);
    const wp = () => {
      let r = R() * tw;
      for (const p of pool) {
        r -= p[1];
        if (r < 0) return p[0];
      }
      return pool[0][0];
    };
    let n = (RUN.hell ? 15 : Math.min(5 + Math.floor(f * 1.4), f > 10 ? 22 : 18)) - (bossT ? 2 : 0);
    // Nests and vaults place their own monsters, about a quarter of them all: the others make up for that.
    if (curse('swarm')) n = Math.round(n * (1 + (HEATK.swarm() - 1) * 1.3));
    for (let i = 0; i < n; ) {
      const p = spot(7);
      if (!p) break;
      const t = wp();
      addMon(t, p.x, p.y);
      i++;
      if (t === 'hound')
        for (let k = 0; k < 2 && i < n; k++) {
          const q = DIRS.map(([dx, dy]) => ({ x: p.x + dx, y: p.y + dy })).find(
            q => tiles[I(q.x, q.y)] === 1 && !occupied(q.x, q.y) && !itemAt(q.x, q.y)
          );
          if (q) {
            addMon('hound', q.x, q.y);
            i++;
          }
        }
    }
    let ne = RUN.hell
      ? 3
      : f > 10
        ? 3 + Math.floor((f - 10) / 3)
        : f >= 2
          ? f >= 8
            ? 3
            : f >= 5
              ? 2
              : 1
          : 0;
    if (curse('champ')) ne *= 2;
    shuffle(RUN.mons.filter(m => !MON[m.t].boss))
      .slice(0, ne)
      .forEach(m => makeElite(m, f >= 7 ? 2 : 1));
    const put = (o, inner) => {
      const p = spot(0, inner);
      if (p) {
        o.x = p.x;
        o.y = p.y;
        RUN.items.push(o);
      }
    };
    const putIn = (r, o, inner) => {
      const p = spotIn([r], 0, inner);
      if (p) {
        o.x = p.x;
        o.y = p.y;
        RUN.items.push(o);
        return true;
      }
      return false;
    };
    let pots = ri(0, 1) + (f % 2);
    if (relN('kit') >= 2) pots++;
    for (let i = pots; i > 0; i--) if (!barrenCut()) put({ k: 'potion' });
    for (
      let i = ri(0, 1) + (f % 2 ? 0 : 1);
      i > 0;
      i--
    ) {
      const k = randBelt();
      put({ k, n: BELT[k].pick || 1 });
    }
    for (let i = ri(0, 2); i > 0; i--) put({ k: 'gold', v: goldFor(ri(4, 9) + f * 2) });
    // Anvils (8.0) replace weapon and armour drops: about every other floor up to 9, never two floors in a
    // row and never three without one.
    if (f <= 9 && RUN.mode !== 'arena' && RUN.route !== 'hell') {
      const gap = f - (RUN.anvilF || 0);
      if (gap >= 2 && (gap >= 3 || R() < 0.6)) {
        put({ k: 'forge' }, 1);
        RUN.anvilF = f;
      }
    }
    if (R() < 0.3) put({ k: 'chest' }, 1);
    if (f >= 2 && R() < 0.3 && !barrenCut()) put({ k: 'fountain' }, 1);
    if ((f === 3 || f === 6 || f === 9 || f === 13 || f === 17) && R() < 0.6) put({ k: 'peddler' }, 1);
    if (f === 2 || f === 5 || f === 8 || f === 9 || (f > 10 && f % 3 === 0)) {
      const mo = Object.assign({ k: 'merchant', stock: mkStock() }, mkRelics());
      if (f >= 5) mo.cs = mkCase(mo.relics);
      const sr = shuffle(
        rooms
          .slice(1)
          .filter(
            r =>
              !r.theme && r.w * r.h >= 12 && r.w * r.h <= 48 && r.w >= 4 && r.h >= 4 && !inRm2(r, st.x, st.y)
          )
      ).sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (sr && putIn(sr, mo, 1)) {
        sr.theme = 'shop';
      } else put(mo, 1);
    }
    if (f >= 2 && R() < 0.15) {
      const a = mkAltar();
      if (a.relic) put(a, 1);
    }
    if (f >= 2 && R() < 0.25) {
      put({ k: 'lockchest' }, 1);
      put({ k: 'key' });
    }
    const props =
      bi >= 6
        ? ['bones', 'skull', 'chain', 'candle']
        : [
            ['bones', 'skull', 'candle'],
            ['mushroom', 'crystal', 'mushroom'],
            ['coal', 'logs', 'skull', 'quench'],
            ['candle'],
            ['crystal', 'skull', 'chain']
          ][bi] || ['bones'];
    const fill = (r, k, c) => {
      for (let i = 0; i < c; i++) {
        const x = ri(r.x, r.x + r.w - 1),
          y = ri(r.y, r.y + r.h - 1);
        if (!occupied(x, y) && !itemAt(x, y)) deco(x, y, Array.isArray(k) ? pick(k) : k);
      }
    };
    rooms.forEach(r => {
      const th = r.theme;
      if (th === 'pz') return;
      if (!th) {
        if (R() < 0.45) fill(r, props, ri(1, 3));
        return;
      }
      const T = THEMES[th];
      if (T.n) RUN.rooms.push({ x: r.x, y: r.y, w: r.w, h: r.h, n: T.n, seen: 0 });
      if (T.fs)
        for (let j = r.y; j < r.y + r.h; j++)
          for (let i = r.x; i < r.x + r.w; i++) if (tiles[I(i, j)] === 1) fstyle[I(i, j)] = T.fs;
      if (th === 'shop') {
        const mo = RUN.items.find(o => o.k === 'merchant' && inRm2(r, o.x, o.y));
        const ring = [];
        for (let j = r.y; j < r.y + r.h; j++)
          for (let i = r.x; i < r.x + r.w; i++)
            if (
              (i === r.x || i === r.x + r.w - 1 || j === r.y || j === r.y + r.h - 1) &&
              tiles[I(i, j)] === 1 &&
              !itemAt(i, j)
            )
              ring.push([i, j]);
        shuffle(ring)
          .slice(0, ri(4, 6))
          .forEach(([i, j], k) => deco(i, j, ['books', 'candle', 'chain', 'books', 'candle'][k % 5]));
        if (mo)
          for (const [dx, dy] of DIRS) {
            const x = mo.x + dx,
              y = mo.y + dy;
            if (R() < 0.5) deco(x, y, 'candle');
          }
      } else if (th === 'den') {
        for (let k = ri(2, 3); k > 0; k--) {
          const p = spotIn([r], 2);
          if (p) {
            const o = addMon(wp(), p.x, p.y);
            o.st = 'sleep';
          }
        }
        putIn(r, { k: 'chest' }, 1);
        fill(r, ['bones', 'skull'], 3);
      } else if (th === 'ossuary') {
        fill(r, ['bones', 'skull', 'bones'], ri(6, 9));
        if (R() < 0.6) putIn(r, { k: 'gold', v: goldFor(ri(6, 12) + f * 2) });
      } else if (th === 'library') {
        fill(r, ['books', 'candle', 'books', 'books'], ri(4, 6));
        if (R() < 0.6) putIn(r, { k: pick(['flame', 'blink', 'map']) });
      } else if (th === 'garden') {
        fill(r, 'mushroom', ri(6, 10));
        if (R() < 0.3 && !barrenCut()) putIn(r, { k: 'potion' });
      } else if (th === 'crystal') {
        fill(r, 'crystal', ri(5, 8));
        putIn(r, { k: 'gold', v: goldFor(ri(8, 14) + f * 2) });
      } else if (th === 'workshop') {
        fill(r, ['coal', 'bellows', 'logs', 'quench', 'chain'], ri(3, 5));
        for (let k = ri(2, 3); k > 0; k--) putIn(r, { k: 'crate' }, 1);
        if (f >= 2) putIn(r, { k: 'keg' }, 1);
        if (R() < 0.5) putIn(r, { k: 'gold', v: goldFor(ri(10, 16) + f * 3) });
      } else if (th === 'shrine') {
        fill(r, 'candle', 4);
        const a = RUN.items.some(o => o.k === 'altar') ? null : mkAltar();
        if ((!a || !a.relic || !putIn(r, a, 1)) && !barrenCut()) putIn(r, { k: 'fountain' }, 1);
        RUN.items = RUN.items.filter(o => o.k !== 'altar' || o.relic);
      } else if (th === 'traps') {
        for (let k = ri(3, 5); k > 0; k--) {
          const p = spotIn([r], 0, 1);
          if (p && !(p.x === C(r).x && p.y === C(r).y) && !trapAt(p.x, p.y))
            RUN.traps.push({ x: p.x, y: p.y, seen: 0 });
        }
        fill(r, 'bones', 2);
        putIn(r, { k: 'gold', v: goldFor(ri(10, 18) + f * 2) });
      }
    });
    if (f >= 2)
      for (let k = ri(0, 2); k > 0; k--) {
        const p = spot(3, 1);
        if (p && !trapAt(p.x, p.y)) RUN.traps.push({ x: p.x, y: p.y, seen: 0 });
      }
    if (RUN.mode !== 'arena' && f >= 2 && f !== 10) {
      const inRm = (r, x, y) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;
      const hasStair = r => {
        for (let j = r.y; j < r.y + r.h; j++)
          for (let i = r.x; i < r.x + r.w; i++) if (tiles[I(i, j)] === 2) return true;
        return false;
      };
      const cand = shuffle(
        rooms.filter(
          r =>
            r !== rooms[0] &&
            !r.theme &&
            r.w >= 5 &&
            r.h >= 5 &&
            !hasStair(r) &&
            man(C(r), P) >= 8 &&
            !RUN.mons.some(m => MON[m.t].boss && cheb(m, C(r)) <= Math.max(r.w, r.h))
        )
      );
      let want = (R() < 0.65 ? 1 : 0) + (f >= 3 && R() < 0.35 ? 1 : 0);
      const types = shuffle(['lock', 'vent', 'vault']);
      const make = (r, ty) => {
        const id = RUN.special.length + 1,
          c = C(r);
        if (ty === 'lock') {
          const doors = [];
          for (let y = r.y - 1; y <= r.y + r.h; y++)
            for (let x = r.x - 1; x <= r.x + r.w; x++) {
              if (inRm(r, x, y) || !inb(x, y) || tiles[I(x, y)] !== 1) continue;
              if (DIRS.some(([dx, dy]) => inRm(r, x + dx, y + dy) && tiles[I(x + dx, y + dy)] !== 0))
                doors.push(I(x, y));
            }
          if (!doors.length || doors.length > 6) return false;
          RUN.mons = RUN.mons.filter(m => !inRm(r, m.x, m.y));
          RUN.special.push({ k: 'lock', id, x: r.x, y: r.y, w: r.w, h: r.h, doors, s: 0, wave: 0 });
          RUN.rooms.push({ x: r.x, y: r.y, w: r.w, h: r.h, n: 'a sealed chamber', seen: 0 });
          fill(r, ['bones', 'chain'], 3);
          return true;
        }
        if (ty === 'vent') {
          const doors = [];
          for (let y = r.y; y < r.y + r.h; y++)
            for (let x = r.x; x < r.x + r.w; x++)
              if (
                tiles[I(x, y)] === 1 &&
                DIRS.some(([dx, dy]) => {
                  const qx = x + dx,
                    qy = y + dy;
                  return inb(qx, qy) && !inRm(r, qx, qy) && tiles[I(qx, qy)] !== 0;
                })
              )
                doors.push(I(x, y));
          const lane = new Set(doors);
          for (let a = 0; a < doors.length; a++) {
            const pv = new Map([[doors[a], -1]]),
              q = [doors[a]];
            for (let h = 0; h < q.length; h++) {
              const i = q[h],
                x = i % MW,
                y = (i - x) / MW;
              for (const [dx, dy] of DIRS) {
                const nx = x + dx,
                  ny = y + dy;
                if (!inRm(r, nx, ny)) continue;
                const j = I(nx, ny);
                if (pv.has(j) || tiles[j] !== 1) continue;
                pv.set(j, i);
                q.push(j);
              }
            }
            for (let b = a + 1; b < doors.length; b++) {
              let i = doors[b];
              if (!pv.has(i)) continue;
              while (i >= 0) {
                lane.add(i);
                i = pv.get(i);
              }
            }
          }
          const vents = [];
          for (let y = r.y; y < r.y + r.h; y++)
            for (let x = r.x; x < r.x + r.w; x++) {
              const i = I(x, y);
              if (tiles[i] === 1 && (x + y) % 2 === 0 && !itemAt(x, y)) {
                vents.push(i);
                fstyle[i] = 5;
              }
            }
          if (vents.length < 6) {
            for (const i of vents) fstyle[i] = 0;
            return false;
          }
          RUN.traps = RUN.traps.filter(t => !inRm(r, t.x, t.y));
          RUN.special.push({ k: 'vent', id, x: r.x, y: r.y, w: r.w, h: r.h, vents, ph: ri(0, 2) });
          RUN.rooms.push({
            x: r.x,
            y: r.y,
            w: r.w,
            h: r.h,
            n: 'a vent-scarred hall. The vents flare every third turn: wait for them to die down, or run and take the burn. Lure monsters onto them',
            seen: 0
          });
          {
            const vs = new Set(vents);
            for (let t = 0; t < 60; t++) {
              const x = ri(r.x + 1, r.x + r.w - 2),
                y = ri(r.y + 1, r.y + r.h - 2),
                i = I(x, y);
              if (tiles[i] !== 1 || vs.has(i) || itemAt(x, y)) continue;
              RUN.items.push({ k: 'chest', x, y });
              break;
            }
          }
          return true;
        }
        if (ty === 'vault') {
          const id2 = offerRelics(1)[0];
          if (!id2 || tiles[I(c.x, c.y)] !== 1 || itemAt(c.x, c.y)) return false;
          RUN.mons = RUN.mons.filter(m => !inRm(r, m.x, m.y));
          RUN.traps = RUN.traps.filter(t => !inRm(r, t.x, t.y));
          RUN.items.push({ k: 'relic', id: id2, x: c.x, y: c.y, vault: id });
          let n = 0;
          const want2 = f >= 6 ? ri(3, 4) : ri(2, 3);
          for (let t = 0; t < 60 && n < want2; t++) {
            const x = c.x + ri(-2, 2),
              y = c.y + ri(-2, 2);
            if (
              man({ x, y }, c) < 2 ||
              !inRm(r, x, y) ||
              tiles[I(x, y)] !== 1 ||
              occupied(x, y) ||
              itemAt(x, y)
            )
              continue;
            let ty2 = wp();
            for (let q = 0; q < 8 && (MON[ty2].ranged || MON[ty2].erratic || MON[ty2].rooted); q++)
              ty2 = wp();
            const m = addMon(ty2, x, y);
            m.st = 'statue';
            m.vault = id;
            m.mhp = m.hp = Math.round(m.mhp * 1.3);
            if (f >= 5 && !n) makeElite(m, 1);
            n++;
          }
          if (n < 2) return false;
          RUN.special.push({ k: 'vault', id, x: r.x, y: r.y, w: r.w, h: r.h });
          RUN.rooms.push({ x: r.x, y: r.y, w: r.w, h: r.h, n: 'a guarded vault', seen: 0 });
          for (let j = r.y; j < r.y + r.h; j++)
            for (let i = r.x; i < r.x + r.w; i++) if (tiles[I(i, j)] === 1) fstyle[I(i, j)] = 2;
          return true;
        }
        return false;
      };
      const reachN = blk => {
        const D = new Uint8Array(MW * MH),
          q = [I(P.x, P.y)];
        D[q[0]] = 1;
        let n = 0;
        for (let h = 0; h < q.length; h++) {
          const i = q[h],
            x = i % MW,
            y = (i - x) / MW;
          n++;
          for (const [dx, dy] of DIRS) {
            const nx = x + dx,
              ny = y + dy;
            if (!inb(nx, ny)) continue;
            const j = I(nx, ny);
            if (D[j] || tiles[j] === 0 || tiles[j] === 3 || tiles[j] === 6 || blk.has(j)) continue;
            D[j] = 1;
            q.push(j);
          }
        }
        return n;
      };
      const nearDoor = (r, x, y) =>
        DIRS.some(([dx, dy]) => {
          const qx = x + dx,
            qy = y + dy;
          return inb(qx, qy) && !inRm(r, qx, qy) && tiles[I(qx, qy)] !== 0;
        });
      const vaultCorner = r => {
        const cands = [];
        for (let y = r.y; y < r.y + r.h; y++)
          for (let x = r.x; x < r.x + r.w; x++) {
            const i = I(x, y);
            if (tiles[i] !== 1 || itemAt(x, y)) continue;
            let walls = 0,
              bars = [],
              bad = false;
            for (const [dx, dy] of DIRS) {
              const nx = x + dx,
                ny = y + dy;
              if (!inb(nx, ny)) {
                walls++;
                continue;
              }
              const j = I(nx, ny);
              if (!inRm(r, nx, ny)) {
                if (tiles[j] === 0) walls++;
                else bad = true;
              } else if (tiles[j] === 0) walls++;
              else if (tiles[j] === 1 && !itemAt(nx, ny)) bars.push(j);
              else bad = true;
            }
            if (bad || walls < 1 || !bars.length || bars.length > 3) continue;
            if (
              bars.some(j => {
                const bx = j % MW,
                  by = (j - bx) / MW;
                return DIRS.some(([dx, dy]) => {
                  const qx = bx + dx,
                    qy = by + dy;
                  return inb(qx, qy) && !inRm(r, qx, qy) && tiles[I(qx, qy)] !== 0;
                });
              })
            )
              continue;
            const open = bars.every(j => {
              const bx = j % MW,
                by = (j - bx) / MW;
              return DIRS.some(([dx, dy]) => {
                const qx = bx + dx,
                  qy = by + dy;
                return (
                  inRm(r, qx, qy) &&
                  !(qx === x && qy === y) &&
                  tiles[I(qx, qy)] === 1 &&
                  bars.indexOf(I(qx, qy)) < 0
                );
              });
            });
            if (open) cands.push({ cx: x, cy: y, bars, w: walls });
          }
        if (!cands.length) return null;
        cands.sort((a2, b2) => b2.w - a2.w || a2.bars.length - b2.bars.length);
        const top = cands.filter(c => c.w === cands[0].w && c.bars.length === cands[0].bars.length);
        return pick(top);
      };
      const sealIt = (r, v, id, relicP) => {
        RUN.mons = RUN.mons.filter(m => !inRm(r, m.x, m.y));
        RUN.traps = RUN.traps.filter(t => !inRm(r, t.x, t.y));
        for (const i of v.bars) tiles[i] = 6;
        const rid = R() < relicP ? offerRelics(1)[0] : null;
        RUN.items.push(rid ? { k: 'relic', id: rid, x: v.cx, y: v.cy } : { k: 'chest', x: v.cx, y: v.cy });
      };
      const lPlace = (r, T, ok, used, only) => {
        for (const [ax, ay] of shuffle((only || DIRS).slice())) {
          const A = { x: T.x - ax, y: T.y - ay },
            F2 = { x: T.x - 2 * ax, y: T.y - 2 * ay };
          if (!ok(A.x, A.y) || !ok(F2.x, F2.y) || used.has(I(A.x, A.y)) || used.has(I(F2.x, F2.y))) continue;
          for (const [bx, by] of shuffle([
            [ay, ax],
            [-ay, -ax]
          ]))
            for (const k of shuffle([1, 2])) {
              const S = { x: A.x - bx * k, y: A.y - by * k },
                F1 = { x: S.x - bx, y: S.y - by },
                path = [];
              for (let j = 1; j < k; j++) path.push({ x: S.x + bx * j, y: S.y + by * j });
              const all = [S, F1, ...path];
              if (!all.every(q => ok(q.x, q.y))) continue;
              const key = [A, F2, S, F1, ...path].map(q => I(q.x, q.y));
              if (key.some(i => used.has(i))) continue;
              const st = { x: A.x - bx, y: A.y - by },
                vis2 = new Set([I(st.x, st.y)]),
                qq = [st];
              let reach = false;
              for (let h = 0; h < qq.length && !reach; h++) {
                const c = qq[h];
                for (const [dx, dy] of DIRS) {
                  const nx = c.x + dx,
                    ny = c.y + dy,
                    i = I(nx, ny);
                  if (
                    vis2.has(i) ||
                    !inRm(r, nx, ny) ||
                    tiles[i] !== 1 ||
                    (nx === A.x && ny === A.y) ||
                    (nx === T.x && ny === T.y) ||
                    (used.has(i) && key.indexOf(i) < 0)
                  )
                    continue;
                  vis2.add(i);
                  if (nx === F2.x && ny === F2.y) {
                    reach = true;
                    break;
                  }
                  qq.push({ x: nx, y: ny });
                }
              }
              if (!reach) continue;
              key.forEach(i => used.add(i));
              used.add(I(T.x, T.y));
              return { S, A, F1, F2 };
            }
        }
        return null;
      };
      const make2 = (r, ty) => {
        const id = RUN.special.length + 1;
        if (ty === 'boulder') {
          if (r.w < 6 || r.h < 5) return false;
          const v = vaultCorner(r);
          if (!v) return false;
          const no = new Set([I(v.cx, v.cy), ...v.bars]);
          const ok = (x, y) =>
            inRm(r, x, y) &&
            tiles[I(x, y)] === 1 &&
            !no.has(I(x, y)) &&
            !itemAt(x, y) &&
            !nearDoor(r, x, y) &&
            !(x === P.x && y === P.y);
          const used = new Set(no);
          let plate = null,
            pl = null;
          for (let t = 0; t < 80 && !pl; t++) {
            const x = ri(r.x + 1, r.x + r.w - 2),
              y = ri(r.y + 1, r.y + r.h - 2);
            if (!ok(x, y) || used.has(I(x, y))) continue;
            pl = lPlace(r, { x, y }, ok, used);
            if (pl) plate = { x, y };
          }
          if (!pl) return false;
          let rs = null;
          for (let t = 0; t < 60 && !rs; t++) {
            const x = ri(r.x, r.x + r.w - 1),
              y = ri(r.y, r.y + r.h - 1);
            if (ok(x, y) && !used.has(I(x, y))) rs = { x, y };
          }
          if (!rs) return false;
          if (reachN(new Set()) - reachN(new Set([...v.bars, I(pl.S.x, pl.S.y)])) !== v.bars.length + 2)
            return false;
          sealIt(r, v, id, 0.35);
          fstyle[I(plate.x, plate.y)] = 6;
          fstyle[I(rs.x, rs.y)] = 7;
          RUN.items.push({ k: 'boulder', x: pl.S.x, y: pl.S.y, sx: pl.S.x, sy: pl.S.y, sp: id });
          RUN.special.push({
            k: 'boulder',
            id,
            x: r.x,
            y: r.y,
            w: r.w,
            h: r.h,
            bars: v.bars,
            cx: v.cx,
            cy: v.cy,
            plate,
            reset: rs,
            done: 0
          });
          RUN.rooms.push({
            x: r.x,
            y: r.y,
            w: r.w,
            h: r.h,
            n: 'a boulder vault. Push the boulder onto the plate (it will not get there in a straight line) to open the barred corner; the blue rune puts it back if it gets stuck',
            seen: 0
          });
          return true;
        }
        if (ty === 'runes') {
          if (r.w < 5 || r.h < 5) return false;
          const v = vaultCorner(r);
          if (!v) return false;
          const no = new Set([I(v.cx, v.cy), ...v.bars]);
          // 8.6: every spot whose 8 neighbours are open floor inside the room (no wall, water, bars,
          // blocking object or trap), so you can always walk around a rune instead of over it. All
          // such spots are tried, in a few shuffled orders, so small rooms still fit four runes.
          const spots = [];
          for (let y = r.y + 1; y <= r.y + r.h - 2; y++)
            for (let x = r.x + 1; x <= r.x + r.w - 2; x++) {
              const i = I(x, y);
              if (
                tiles[i] !== 1 ||
                no.has(i) ||
                itemAt(x, y) ||
                nearDoor(r, x, y) ||
                (x === P.x && y === P.y)
              )
                continue;
              let open = true;
              for (let dy = -1; dy <= 1 && open; dy++)
                for (let dx = -1; dx <= 1; dx++) {
                  const nx = x + dx,
                    ny = y + dy,
                    j = I(nx, ny);
                  if (!inRm(r, nx, ny) || tiles[j] !== 1 || no.has(j) || blockAt(nx, ny) || trapAt(nx, ny)) {
                    open = false;
                    break;
                  }
                }
              if (open) spots.push({ x, y });
            }
          const base0 = reachN(new Set(no));
          let runes = [];
          for (let t = 0; t < 6 && runes.length < 4 && spots.length >= 4; t++) {
            runes = [];
            for (const q of shuffle(spots.slice())) {
              if (runes.length >= 4) break;
              if (runes.some(o => cheb(o, q) < 2)) continue;
              if (
                base0 - reachN(new Set([...no, I(q.x, q.y), ...runes.map(o => I(o.x, o.y))])) !==
                runes.length + 1
              )
                continue;
              runes.push({ x: q.x, y: q.y, g: runes.length });
            }
          }
          if (runes.length < 4) return false;
          if (reachN(new Set()) - reachN(new Set(v.bars)) !== v.bars.length + 1) return false;
          sealIt(r, v, id, 0.2);
          for (let j = r.y; j < r.y + r.h; j++)
            for (let i = r.x; i < r.x + r.w; i++) if (tiles[I(i, j)] === 1) fstyle[I(i, j)] = 2;
          const order = shuffle([0, 1, 2, 3]);
          RUN.special.push({
            k: 'runes',
            id,
            x: r.x,
            y: r.y,
            w: r.w,
            h: r.h,
            bars: v.bars,
            cx: v.cx,
            cy: v.cy,
            runes,
            order,
            step: 0,
            lit: [],
            lastOn: -1,
            done: 0
          });
          {
            const base = reachN(new Set());
            for (let t = 0; t < 60; t++) {
              const x = ri(r.x + 1, r.x + r.w - 2),
                y = ri(r.y + 1, r.y + r.h - 2),
                i = I(x, y);
              if (
                tiles[i] !== 1 ||
                itemAt(x, y) ||
                runes.some(q => cheb(q, { x, y }) < 2) ||
                nearDoor(r, x, y) ||
                (x === P.x && y === P.y)
              )
                continue;
              if (base - reachN(new Set([i])) !== 1) continue;
              RUN.items.push({ k: 'tablet', sp: id, x, y });
              break;
            }
          }
          putIn(r, { k: 'gold', v: goldFor(ri(10, 18) + f * 3) });
          RUN.rooms.push({
            x: r.x,
            y: r.y,
            w: r.w,
            h: r.h,
            n: 'a rune chamber. Four runes are set in the floor and a stone tablet stands nearby. A wrong step stings',
            seen: 0
          });
          return true;
        }
        if (ty === 'plates') {
          if (r.w < 6 || r.h < 5) return false;
          const v = vaultCorner(r);
          if (!v) return false;
          const no = new Set([I(v.cx, v.cy), ...v.bars]);
          const free = (x, y) =>
            inRm(r, x, y) &&
            tiles[I(x, y)] === 1 &&
            !no.has(I(x, y)) &&
            !itemAt(x, y) &&
            !nearDoor(r, x, y) &&
            !(x === P.x && y === P.y);
          const plates = [],
            objs = [],
            used = new Set(no);
          for (let t = 0; t < 200 && plates.length < 2; t++) {
            const x = ri(r.x + 1, r.x + r.w - 2),
              y = ri(r.y + 1, r.y + r.h - 2);
            if (!free(x, y) || used.has(I(x, y)) || plates.some(q => cheb(q, { x, y }) < 2)) continue;
            const pl = lPlace(r, { x, y }, free, used);
            if (pl) {
              plates.push({ x, y });
              objs.push({ sx: pl.S.x, sy: pl.S.y });
            }
          }
          if (plates.length < 2) return false;
          let rs = null;
          for (let t = 0; t < 60 && !rs; t++) {
            const x = ri(r.x, r.x + r.w - 1),
              y = ri(r.y, r.y + r.h - 1);
            if (free(x, y) && !used.has(I(x, y))) rs = { x, y };
          }
          if (!rs) return false;
          if (
            reachN(new Set()) - reachN(new Set([...v.bars, ...objs.map(q => I(q.sx, q.sy))])) !==
            v.bars.length + 1 + objs.length
          )
            return false;
          sealIt(r, v, id, 0.3);
          plates.forEach(q => (fstyle[I(q.x, q.y)] = 6));
          fstyle[I(rs.x, rs.y)] = 7;
          objs.forEach((q, k) => RUN.items.push({ k: 'crate', x: q.sx, y: q.sy, sp: id, oi: k }));
          RUN.special.push({
            k: 'plates',
            id,
            x: r.x,
            y: r.y,
            w: r.w,
            h: r.h,
            bars: v.bars,
            cx: v.cx,
            cy: v.cy,
            plates,
            objs,
            reset: rs,
            done: 0
          });
          RUN.rooms.push({
            x: r.x,
            y: r.y,
            w: r.w,
            h: r.h,
            n: 'a weighing room. Push a crate onto each pressure plate to open the barred corner; the blue rune puts the crates back',
            seen: 0
          });
          return true;
        }
        if (ty === 'island') {
          if (r.w < 5 || r.h < 5 || (r.w < 7 && r.h < 7)) return false;
          const cxr = r.x + (r.w >> 1),
            cyr = r.y + (r.h >> 1);
          const ring = [];
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) {
              const x = cxr + dx,
                y = cyr + dy;
              if (tiles[I(x, y)] !== 1 || itemAt(x, y) || nearDoor(r, x, y) || (x === P.x && y === P.y))
                return false;
              ring.push(I(x, y));
            }
          const ringS = new Set(ring),
            okI = (x, y) =>
              inRm(r, x, y) &&
              tiles[I(x, y)] === 1 &&
              !ringS.has(I(x, y)) &&
              !itemAt(x, y) &&
              !nearDoor(r, x, y) &&
              !(x === P.x && y === P.y),
            usedI = new Set(ring),
            crates = [];
          for (const [vx, vy] of shuffle(DIRS.slice())) {
            if (crates.length >= 2) break;
            const pl = lPlace(r, { x: cxr + vx, y: cyr + vy }, okI, usedI, [[-vx, -vy]]);
            if (pl) crates.push(pl.S);
          }
          if (!crates.length) return false;
          if (
            reachN(new Set()) - reachN(new Set([...ring, ...crates.map(q => I(q.x, q.y))])) !==
            ring.length + crates.length
          )
            return false;
          RUN.mons = RUN.mons.filter(m => !(cheb(m, { x: cxr, y: cyr }) <= 1));
          RUN.traps = RUN.traps.filter(t => !inRm(r, t.x, t.y));
          for (const i of ring) if (i !== I(cxr, cyr)) tiles[i] = 3;
          const rid = R() < 0.3 ? offerRelics(1)[0] : null;
          RUN.items.push(rid ? { k: 'relic', id: rid, x: cxr, y: cyr } : { k: 'chest', x: cxr, y: cyr });
          crates.forEach(q => RUN.items.push({ k: 'crate', x: q.x, y: q.y }));
          RUN.special.push({ k: 'island', id, x: r.x, y: r.y, w: r.w, h: r.h, done: 0 });
          RUN.rooms.push({
            x: r.x,
            y: r.y,
            w: r.w,
            h: r.h,
            n: 'an ember island. Push a crate into the lava to cool a bridge to the treasure',
            seen: 0
          });
          return true;
        }
        return false;
      };
      for (const r of rooms)
        if (r.theme === 'pz') {
          if (placePuzzle(r, { nearDoor, vaultCorner, sealIt, reachN }, make2)) r.theme = 'special';
          else delete r.theme;
        }
      types.push(...PZ_OLD.filter(k => !RUN.special.some(sp => sp.k === k)));
      shuffle(types);
      for (const r of cand) {
        if (want <= 0 || !types.length) break;
        for (let q = 0; q < types.length; q++) {
          if (
            ['boulder', 'runes', 'plates', 'island'].indexOf(types[q]) >= 0
              ? make2(r, types[q])
              : make(r, types[q])
          ) {
            r.theme = 'special';
            types.splice(q, 1);
            want--;
            break;
          }
        }
      }
    }
    // Fortune altar room (8.8): an empty room with one altar in the middle of a wall, where gold buys
    // luck. Floors 2 to 9, about 40% of them.
    if (RUN.mode !== 'arena' && RUN.mode !== 'tutorial' && !RUN.hell && f >= 2 && f <= 9 && R() < 0.4) {
      const inR = (r, x, y) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;
      const cands = shuffle(
        rooms.filter(r => {
          if (r === rooms[0] || r.theme || r.w < 5 || r.h < 5) return false;
          for (let j = r.y; j < r.y + r.h; j++)
            for (let i = r.x; i < r.x + r.w; i++) if (tiles[I(i, j)] === 2) return false;
          return (
            !RUN.items.some(o => inR(r, o.x, o.y)) &&
            !RUN.mons.some(m => MON[m.t].boss && cheb(m, C(r)) <= Math.max(r.w, r.h))
          );
        })
      );
      for (const r of cands) {
        const c = C(r),
          sides = shuffle([
            [c.x, r.y, 0, -1],
            [c.x, r.y + r.h - 1, 0, 1],
            [r.x, c.y, -1, 0],
            [r.x + r.w - 1, c.y, 1, 0]
          ]);
        const sd = sides.find(
          ([x, y, dx, dy]) =>
            tiles[I(x, y)] === 1 &&
            inb(x + dx, y + dy) &&
            tiles[I(x + dx, y + dy)] === 0 &&
            DIRS.every(([ex, ey]) => {
              const nx = x + ex,
                ny = y + ey;
              return inR(r, nx, ny) || !inb(nx, ny) || tiles[I(nx, ny)] === 0;
            })
        );
        if (!sd) continue;
        // The altar must not cut anything off: everything reachable without it stays reachable.
        const reachN2 = blk => {
          const seenR = new Uint8Array(MW * MH),
            q = [I(P.x, P.y)];
          seenR[q[0]] = 1;
          for (let h = 0; h < q.length; h++) {
            const i = q[h],
              x = i % MW,
              y = (i - x) / MW;
            for (const [dx, dy] of DIRS) {
              const nx = x + dx,
                ny = y + dy,
                j = I(nx, ny);
              if (!inb(nx, ny) || seenR[j] || solid(j) || tiles[j] === 3 || j === blk || blockAt(nx, ny))
                continue;
              seenR[j] = 1;
              q.push(j);
            }
          }
          return q.length;
        };
        if (reachN2(-1) - reachN2(I(sd[0], sd[1])) > 1) continue;
        RUN.mons = RUN.mons.filter(m => !inR(r, m.x, m.y));
        RUN.traps = RUN.traps.filter(t => !inR(r, t.x, t.y));
        RUN.decor = RUN.decor.filter(d => !inR(r, d.x, d.y));
        RUN.items.push({ k: 'shrine', x: sd[0], y: sd[1], n: 0, fixed: 1 });
        for (const k of [-1, 1]) deco(sd[0] + (sd[3] ? k : 0), sd[1] + (sd[2] ? k : 0), 'candle');
        r.theme = 'special';
        RUN.rooms.push({
          x: r.x,
          y: r.y,
          w: r.w,
          h: r.h,
          n: 'a quiet shrine. An altar of fortune waits by the wall',
          seen: 0
        });
        break;
      }
    }
    {
      const plain = rooms.filter(r => r !== rooms[0] && r.theme !== 'special' && r.theme !== 'shop');
      if (plain.length) {
        for (let k = ri(1, 3); k > 0; k--) {
          const p = spotIn(plain, 4, 1);
          if (p && !trapAt(p.x, p.y)) {
            const loot = R() < 0.55 ? pick(['gold', 'gold', 'potion', randBelt(), randBelt()]) : null;
            RUN.items.push({ k: 'crate', x: p.x, y: p.y, loot: loot === 'potion' && barrenCut() ? null : loot });
          }
        }
        if (f >= 2)
          for (let k = ri(0, 2); k > 0; k--) {
            const p = spotIn(plain, 5, 1);
            if (p && !trapAt(p.x, p.y)) RUN.items.push({ k: 'keg', x: p.x, y: p.y });
          }
        for (const r of plain) {
          if (R() < 0.35) {
            let near = null;
            for (let j = r.y; j < r.y + r.h && !near; j++)
              for (let i = r.x; i < r.x + r.w; i++)
                if (tiles[I(i, j)] === 3) {
                  near = { x: i, y: j };
                  break;
                }
            if (near) {
              for (const [dx, dy] of shuffle(DIRS.slice())) {
                const x = near.x + dx * 2,
                  y = near.y + dy * 2,
                  x1 = near.x + dx,
                  y1 = near.y + dy,
                  x3 = near.x + dx * 3,
                  y3 = near.y + dy * 3;
                if (
                  inb(x3, y3) &&
                  [
                    [x, y],
                    [x1, y1],
                    [x3, y3]
                  ].every(([a, b]) => tiles[I(a, b)] === 1 && !itemAt(a, b) && !(a === P.x && b === P.y))
                ) {
                  RUN.items.push({ k: 'crate', x, y });
                  break;
                }
              }
            }
          }
        }
      }
    }
    if (R() < 0.55) {
      const sr = secretRoom(rooms);
      if (sr) {
        RUN.rooms.push({ x: sr.x, y: sr.y, w: sr.w, h: sr.h, n: 'a hidden room', seen: 0 });
        for (let j = sr.y; j < sr.y + sr.h; j++) for (let i = sr.x; i < sr.x + sr.w; i++) fstyle[I(i, j)] = 1;
        const at = () => {
          for (let t = 0; t < 60; t++) {
            const x = ri(sr.x, sr.x + sr.w - 1),
              y = ri(sr.y, sr.y + sr.h - 1);
            if (!itemAt(x, y) && Math.abs(x - sr.door.x) + Math.abs(y - sr.door.y) > 1) return { x, y };
          }
          return null;
        };
        const add = o => {
          const p = at();
          if (p) {
            o.x = p.x;
            o.y = p.y;
            RUN.items.push(o);
          }
        };
        {
          const id = offerRelics(1)[0];
          if (id) add({ k: 'relic', id });
          else add({ k: 'chest' });
        }
        const roll2 = R();
        if (roll2 < 0.4) add({ k: 'chest' });
        else if (roll2 < 0.7) {
          if (!barrenCut()) add({ k: 'fountain' });
          if (!barrenCut()) add({ k: 'potion' });
        } else {
          const k = randBelt();
          add({ k, n: BELT[k].pick || 1 });
          if (!barrenCut()) add({ k: 'potion' });
        }
        add({ k: 'gold', v: goldFor(ri(15, 25) + f * 3) });
        for (let k = 0; k < 2; k++) {
          const p = at();
          if (p) deco(p.x, p.y, 'candle');
        }
      }
    }
    if (RUN.hell && RUN.hell < 10) hellDress(rooms, st);
  }
  if (RUN.mode !== 'tutorial' && RUN.hell !== 10) {
    const blkIdx = () => {
      const b = new Uint8Array(MW * MH);
      for (const o of RUN.items) if (isBlock(o)) b[I(o.x, o.y)] = 1;
      return b;
    };
    const reachB = b => {
      const r = new Uint8Array(MW * MH),
        q = [I(P.x, P.y)];
      r[q[0]] = 1;
      for (let h = 0; h < q.length; h++) {
        const i = q[h],
          x = i % MW,
          y = (i - x) / MW;
        for (const [dx, dy] of DIRS) {
          const nx = x + dx,
            ny = y + dy;
          if (!inb(nx, ny)) continue;
          const j = I(nx, ny);
          if (r[j] || tiles[j] === 0 || tiles[j] === 3 || tiles[j] === 6 || (b && b[j])) continue;
          r[j] = 1;
          q.push(j);
        }
      }
      return r;
    };
    const base = reachB(null);
    for (let pass = 0; pass < 8; pass++) {
      const b = blkIdx(),
        r = reachB(b);
      let lost = false;
      for (let j = 0; j < MW * MH; j++)
        if (base[j] && !b[j] && !r[j]) {
          lost = true;
          break;
        }
      if (!lost) break;
      let moved = false;
      const inSp = (x, y) =>
        (RUN.special || []).some(sp => x >= sp.x && y >= sp.y && x < sp.x + sp.w && y < sp.y + sp.h);
      const lostAdj = o => {
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const j = I(o.x + dx, o.y + dy);
            if (base[j] && !b[j] && !r[j]) return true;
          }
        return false;
      };
      const movable = RUN.items.filter(
        o =>
          isBlock(o) &&
          o.k !== 'boulder' &&
          o.k !== 'tablet' &&
          !o.sp &&
          !o.fixed &&
          !(o.k === 'chest' && (RUN.special || []).some(sp => sp.cx === o.x && sp.cy === o.y))
      );
      for (const o of movable.concat(movable.filter(lostAdj))) {
        const i = I(o.x, o.y);
        b[i] = 0;
        const r2 = reachB(b);
        b[i] = 1;
        let gain = 0;
        for (let j = 0; j < MW * MH; j++) if (r2[j] && !r[j]) gain++;
        if (gain > 1 || (pass > 1 && lostAdj(o))) {
          let q = null;
          for (let t = 0; t < 400 && !q; t++) {
            const x = ri(1, MW - 2),
              y = ri(1, MH - 2);
            let ok = r[I(x, y)] && !occupied(x, y) && !itemAt(x, y) && !trapAt(x, y) && !inSp(x, y);
            for (let dy = -1; dy <= 1 && ok; dy++)
              for (let dx = -1; dx <= 1; dx++)
                if (tiles[I(x + dx, y + dy)] !== 1) {
                  ok = false;
                  break;
                }
            if (ok) q = { x, y };
          }
          if (q) {
            o.x = q.x;
            o.y = q.y;
          } else RUN.items.splice(RUN.items.indexOf(o), 1);
          moved = true;
          break;
        }
      }
      if (!moved) break;
    }
  }
  if (RUN.traps.length) {
    const bl = new Uint8Array(MW * MH);
    for (const o of RUN.items) if (isBlock(o)) bl[I(o.x, o.y)] = 1;
    const reach = tb => {
      const r = new Uint8Array(MW * MH),
        q = [I(P.x, P.y)];
      r[q[0]] = 1;
      for (let h = 0; h < q.length; h++) {
        const i = q[h],
          x = i % MW,
          y = (i - x) / MW;
        for (const [dx, dy] of DIRS) {
          const nx = x + dx,
            ny = y + dy;
          if (!inb(nx, ny)) continue;
          const j = I(nx, ny);
          if (r[j] || tiles[j] === 0 || tiles[j] === 3 || bl[j] || (tb && tb[j])) continue;
          r[j] = 1;
          q.push(j);
        }
      }
      return r;
    };
    const base = reach(null),
      tb = new Uint8Array(MW * MH),
      kept = [];
    for (const t of shuffle(RUN.traps.slice())) {
      const i = I(t.x, t.y);
      if (tiles[i] !== 1 || itemAt(t.x, t.y) || !base[i]) continue;
      tb[i] = 1;
      const r = reach(tb);
      let ok = true;
      for (let j = 0; j < MW * MH; j++)
        if (base[j] && !tb[j] && !r[j]) {
          ok = false;
          break;
        }
      if (ok) kept.push(t);
      else tb[i] = 0;
    }
    RUN.traps = kept;
  }
  genNoise();
  P._dx = P.x;
  P._dy = P.y;
  fxClear();
  placeAllies();
  computeFOV();
  flow();
}
function secretRoom(rooms) {
  for (let t = 0; t < 120; t++) {
    const r = pick(rooms.slice(1)),
      side = ri(0, 3),
      w = ri(3, 5),
      h = ri(3, 4);
    let door, rx, ry, inside;
    if (side === 0) {
      const dx = ri(r.x + 1, r.x + r.w - 2);
      door = { x: dx, y: r.y - 1 };
      inside = { x: dx, y: r.y };
      rx = dx - ri(0, w - 1);
      ry = r.y - 1 - h;
    } else if (side === 1) {
      const dx = ri(r.x + 1, r.x + r.w - 2);
      door = { x: dx, y: r.y + r.h };
      inside = { x: dx, y: r.y + r.h - 1 };
      rx = dx - ri(0, w - 1);
      ry = r.y + r.h + 1;
    } else if (side === 2) {
      const dy = ri(r.y + 1, r.y + r.h - 2);
      door = { x: r.x - 1, y: dy };
      inside = { x: r.x, y: dy };
      rx = r.x - 1 - w;
      ry = dy - ri(0, h - 1);
    } else {
      const dy = ri(r.y + 1, r.y + r.h - 2);
      door = { x: r.x + r.w, y: dy };
      inside = { x: r.x + r.w - 1, y: dy };
      rx = r.x + r.w + 1;
      ry = dy - ri(0, h - 1);
    }
    if (rx < 1 || ry < 1 || rx + w > MW - 1 || ry + h > MH - 1) continue;
    if (tiles[I(inside.x, inside.y)] !== 1 || tiles[I(door.x, door.y)] !== 0 || blockAt(inside.x, inside.y))
      continue;
    let ok = true;
    for (let j = ry - 1; j <= ry + h && ok; j++)
      for (let i = rx - 1; i <= rx + w; i++) {
        if (!inb(i, j) || tiles[I(i, j)] !== 0) {
          ok = false;
          break;
        }
      }
    if (!ok) continue;
    for (let j = ry; j < ry + h; j++) for (let i = rx; i < rx + w; i++) tiles[I(i, j)] = 1;
    tiles[I(door.x, door.y)] = 5;
    return { x: rx, y: ry, w, h, door };
  }
  return null;
}
