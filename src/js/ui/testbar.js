/* ---------- test copy only (tools/build.js --play): buttons for trying things out, everything unlocked ---------- */
if (window.LDTEST) {
  // An empty floor with figures placed by hand. The hero keeps nothing from the run before.
  const lab = (rows, place) => {
    if (modal) closeModal();
    newRun(P && P.cls ? P.cls : 'knight');
    closeModal();
    Object.assign(RUN, {
      mons: [],
      items: [],
      traps: [],
      warn: [],
      corpses: [],
      clouds: [],
      decor: [],
      special: [],
      rooms: []
    });
    tiles.fill(0);
    fstyle.fill(0);
    seen.fill(0);
    const x0 = 10,
      y0 = 6;
    rows.forEach((r, y) =>
      [...r].forEach((c, x) => {
        if (c !== '#') tiles[I(x0 + x, y0 + y)] = 1;
        if (c === '@') [P.x, P.y] = [x0 + x, y0 + y];
      })
    );
    P._dx = P._dy = P._mv = undefined;
    place(
      (t, x, y, fd, o) => {
        const m = addMon(t, x0 + x, y0 + y);
        Object.assign(m, { st: 'guard', still: 1 }, o);
        faceDir(m, ...SIDES[fd]);
        return m;
      },
      x0,
      y0
    );
    computeFOV();
    flow();
    saveRun();
    renderUI();
  };
  const practice = () => {
    lab(
      [
        '######################',
        '#..........#.........#',
        '#..........#.........#',
        '#..........#.........#',
        '#..@.................#',
        '#....................#',
        '#..........#.........#',
        '#..........#.........#',
        '#..........#.........#',
        '######################'
      ],
      (put, x, y) => {
        RUN.rooms.push(
          { x: x + 1, y: y + 1, w: 10, h: 8, n: 'the practice room', seen: 1 },
          { x: x + 12, y: y + 1, w: 9, h: 8, n: 'the far room', seen: 1 }
        );
        put('goblin', 8, 4, 1, { st: 'sleep' });
        put('skel', 8, 7, 0, { st: 'sleep' });
        put('orc', 15, 3, 1);
        put('goblin', 16, 7, 3, { st: 'wander', hx: x + 16, hy: y + 6 });
      }
    );
    log(
      'Practice room. The two next to you sleep, so your first hit on each is an ambush. In the next room are an orc on guard and a goblin on patrol.',
      'info'
    );
  };
  // Straight to a boss, about as strong as a hero is by then. Pressed again: the next boss.
  const BOSS_FLOORS = [3, 6, 9, 10];
  let bossN = -1;
  const boss = () => {
    const floor = BOSS_FLOORS[Math.max(0, bossN)],
      n = Math.ceil(floor / 3);
    if (modal) closeModal();
    newRun(P && P.cls ? P.cls : 'knight');
    closeModal();
    // 1.6 times as strong as that: in a real run the relics do this.
    P.mhp = Math.round((P.mhp + 14 * n) * 1.6);
    P.hp = P.mhp;
    P.atk = Math.round((P.atk + 2 * n) * 1.6);
    P.def += n;
    RUN.pack.potion = 2 + n;
    enterFloor(floor);
    closeModal();
    if (floor < 10) enterLair();
    else {
      // The King waits on his floor itself: start a few steps in front of him.
      const k = RUN.mons.find(m => m.t === 'king');
      for (let d = 6; d > 1; d--)
        if (k && !solid(I(k.x, k.y + d)) && !monAt(k.x, k.y + d)) {
          P.x = k.x;
          P.y = k.y + d;
          break;
        }
      P._dx = P._dy = P._mv = undefined;
    }
    computeFOV();
    flow();
    saveRun();
    renderUI();
  };
  // The enemies of one area in one room, asleep until you wake them. Pressed again: the next area.
  const SHOWN = [
    [1, 'the Crypt', ['goblin', 'skel', 'archer', 'lancer', 'rat', 'slime', 'bat', 'mimic']],
    [4, 'the Caverns', ['spider', 'sporeling', 'puffcap', 'orc', 'troll']],
    [7, 'the Forge', ['sapper', 'imp', 'hound', 'golem', 'cultist', 'wraith']]
  ];
  const SPOTS = [
    [3, 2, 2],
    [5, 2, 2],
    [7, 2, 2],
    [9, 2, 2],
    [2, 4, 1],
    [10, 4, 3],
    [1, 6, 1],
    [11, 6, 3]
  ];
  let area = -1;
  const enemies = () => {
    const [floor, name, kinds] = SHOWN[Math.max(0, area)];
    lab(
      [
        '#############',
        '#...........#',
        '#...........#',
        '#...........#',
        '#...........#',
        '#...........#',
        '#.....@.....#',
        '#...........#',
        '#############'
      ],
      (put, x, y) => {
        RUN.floor = floor;
        RUN.rooms.push({ x: x + 1, y: y + 1, w: 11, h: 7, n: 'the show room', seen: 1 });
        kinds.forEach((k, i) => put(k, ...SPOTS[i], { st: 'sleep' }));
        if (floor === 1)
          ['brazier', 'bones', 'books', 'skull', 'candle', 'chain', 'barrel', 'tomb'].forEach((k, i) =>
            RUN.decor.push({ k, x: x + 1 + i + (i > 3 ? 2 : 0), y: y + 1 })
          );
      }
    );
    log(
      `The enemies of ${name}, asleep. They wake when you come close or strike. Press Enemies again for the next area.`,
      'info'
    );
  };
  const nextEnemies = () => {
    area = (area + 1) % SHOWN.length;
    enemies();
  };
  // One puzzle room after another, each on a floor of its own. The hero starts at its edge, no foes about.
  const RIDDLES = [...Object.keys(PZ_MAKE), ...PZ_OLD];
  let riddle = -1;
  const puzzle = () => {
    const k = RIDDLES[Math.max(0, riddle)];
    if (modal) closeModal();
    newRun(P && P.cls ? P.cls : 'knight');
    closeModal();
    for (let n = 0, sp; n < 200 && !sp; n++) {
      RUN.pzN = Object.fromEntries(RIDDLES.map(q => [q, q === k ? 0 : 9]));
      enterFloor(2 + (riddle % 3) * 3);
      closeModal();
      sp = RUN.special.find(q => q.k === k);
      if (!sp) continue;
      RUN.mons = [];
      const at = [];
      for (let y = sp.y - 1; y <= sp.y + sp.h; y++)
        for (let x = sp.x - 1; x <= sp.x + sp.w; x++)
          if (inb(x, y) && !pzIn(sp, x, y) && tiles[I(x, y)] === 1 && !occupied(x, y)) at.push([x, y]);
      if (!at.length) {
        sp = null;
        continue;
      }
      [P.x, P.y] = at[0];
      P._dx = P._dy = P._mv = undefined;
      if (PZ_MAKE[k]) puzzleTurn(sp);
    }
    computeFOV();
    flow();
    saveRun();
    renderUI();
  };
  const HEROES = Object.keys(CLASSES);
  // The same room again with the next hero.
  let where = practice;
  const go = f => () => (where = f)();
  const next = () => {
    if (modal) closeModal();
    newRun(HEROES[(HEROES.indexOf(P && P.cls) + 1) % HEROES.length]);
    closeModal();
    where();
  };
  const bar = document.createElement('div');
  bar.style.cssText =
    'position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;gap:4px;padding:4px;border-radius:10px;background:rgba(16,10,22,.88);border:1px solid #5a4a66;font:600 12px Rubik,system-ui,sans-serif';
  const btn = (name, f, on) => {
    const b = document.createElement('button'),
      show = () => {
        b.textContent = name === 'Heat' ? `Heat ${META.heat}` : on ? `${name}: ${on() ? 'on' : 'off'}` : name;
        b.style.background = on && on() ? '#ffd9a8' : '#3a2d45';
        b.style.color = on && on() ? '#1b1420' : '#f0e6f6';
      };
    b.style.cssText =
      'border:0;border-radius:7px;padding:5px 8px;cursor:pointer;font:inherit;white-space:nowrap';
    b.addEventListener('click', () => {
      f();
      show();
      b.blur();
    });
    show();
    bar.append(b);
  };
  btn('Next hero', next);
  // The Dancer: a big perk pick right away.
  btn('Big perk', () => {
    if (!P || P.cls !== 'dancer' || modal) return;
    RUN.pending = (RUN.pending | 0) + 1;
    RUN.pendQ = [4, ...(RUN.pendQ || [])];
    openPerk();
  });
  // A whole floor of the Crypt, from the stairs down, as a run begins.
  btn(
    'Crypt floor',
    go(() => {
      if (modal) closeModal();
      newRun(P && P.cls ? P.cls : 'knight');
      closeModal();
      renderUI();
    })
  );
  btn('Practice', go(practice));
  btn('Enemies', () => {
    where = enemies;
    nextEnemies();
  });
  btn('Bosses', () => {
    where = boss;
    bossN = (bossN + 1) % BOSS_FLOORS.length;
    boss();
  });
  // The boss in front of you loses health down to where its fight changes next.
  btn('Hurt boss', () => {
    const m = RUN && RUN.mons.find(m => !m.dead && isMini(m) && !m.inv);
    if (!m || modal) return;
    m.awake = 1;
    m.hp = m.gate > 0 ? m.gate : Math.max(1, Math.ceil(m.hp / 2));
    endTurn();
  });
  // The new Hell: the chase. Pressed again: straight to the gate, with no stop done.
  let hellN = -1;
  const hell = () => {
    bossN = BOSS_FLOORS.length - 1;
    boss();
    RUN.route = 'hell';
    RUN.chase = 1;
    RUN.won = 1;
    enterFloor(hellN ? 12 : 11);
    closeModal();
  };
  btn('Hell', () => {
    where = hell;
    hellN = (hellN + 1) % 2;
    hell();
  });
  btn('Puzzles', () => {
    where = puzzle;
    riddle = (riddle + 1) % RIDDLES.length;
    puzzle();
  });
  // The King's second fight: his tomb at heat 10, where a real run falls to when he dies the first time.
  btn('Tomb', () => {
    where = () => {
      const h = META.heat;
      META.heatMax = META.heat = 10;
      bossN = BOSS_FLOORS.length - 1;
      boss();
      META.heat = h;
      RUN.falls = 2;
      endTurn();
    };
    where();
  });
  // The four scenes, one after the other: the opening, the throne, the King's death (then on into Hell), the ending.
  let sceneN = -1;
  btn('Scenes', () => {
    if (intro || throne || finale || guard) return;
    sceneN = (sceneN + 1) % 4;
    if (modal === 'camp') leaveCamp();
    if (!sceneN) return introShow();
    bossN = BOSS_FLOORS.length - 1;
    boss();
    RUN.throne = 1;
    if (sceneN === 3) return guardShow();
    if (sceneN === 1) return throneShow();
    killMon(RUN.mons.find(m => m.t === 'king'));
    endTurn();
  });
  // What each hero tells before their first run, one hero after the other.
  let heroN = -1;
  btn('Origins', () => {
    if (intro || throne || finale || guard) return;
    const all = Object.keys(ORIGIN);
    heroN = (heroN + 1) % all.length;
    originShow(all[heroN]);
  });
  // The same rooms and bosses at heat 0, 1, 5, 6, 9 and 10, and the gold look.
  const HEATS = [0, 1, 5, 6, 9, 10];
  btn(
    'Heat',
    () => {
      META.heatMax = 10;
      META.heat = HEATS[(HEATS.indexOf(META.heat) + 1) % HEATS.length];
      if (modal === 'camp') renderCamp();
      else where();
    },
    () => META.heat > 0
  );
  btn(
    'Gold',
    () => {
      const k = modal === 'camp' ? META.cls : P.cls,
        on = isGold(k);
      META.best[k] = on ? 0 : 10;
      META.plain = {};
      goldFig(HART[k + '3d']);
      goldFresh(k);
      if (modal === 'camp') renderCamp();
    },
    () => isGold(modal === 'camp' || !P ? META.cls : P.cls)
  );
  document.body.append(bar);
  // Out of the way of the start screen's own buttons.
  setInterval(
    () => (
      (bar.style.top = modal === 'camp' ? 'auto' : '8px'),
      (bar.style.bottom = modal === 'camp' ? '8px' : 'auto')
    ),
    150
  );
}
