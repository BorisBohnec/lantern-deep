function feat(id) {
  if (META.feats[id]) return;
  const F = FEATS.find(q => q.id === id);
  if (!F) return;
  META.feats[id] = 1;
  META.embers += F.r;
  if (RUN) {
    RUN.newFeats = (RUN.newFeats || []).concat(id);
    log(`Feat: ${F.n}. +${F.r} embers.`, 'gold');
  }
  saveMeta();
}
function winRewards() {
  if (RUN.won) return;
  RUN.won = 1;
  RUN.emb += (30 + 10 * RUN.heat) * emMult();
  META.stats.wins++;
  RUN.firstWin = !META.cursesOpen;
  META.cursesOpen = 1;
  if (RUN.mode !== 'arena' && RUN.heat >= (META.heatMax || 0) && (META.heatMax || 0) < 10) {
    META.heatMax = RUN.heat + 1;
    RUN.newHeat = META.heatMax;
  }
  META.wonWith[P.cls] = 1;
  META.best[P.cls] = Math.max(META.best[P.cls] || 0, RUN.heat);
  feat('win');
  if (Object.keys(CLASSES).every(k => META.wonWith[k])) feat('allwin');
  if (RUN.heat >= 5) feat('heat5');
  if (RUN.heat >= 10) feat('heat10');
  if (RUN.heat >= 3) feat('heat16');
  if (!RUN.pots) feat('nopot');
  if (RUN.turn < 1500) feat('speed');
  saveMeta();
}
function endRun(kind, cause) {
  if (!RUN.active) return;
  if (RUN.mode === 'tutorial') {
    endTutorial(false);
    return;
  }
  cancelWalk();
  cancelAim();
  if (kind === 'win') winRewards();
  const e = Math.round(RUN.emb),
    arena = RUN.mode === 'arena';
  RUN.active = 0;
  META.embers += e;
  META.stats.runs++;
  META.stats.kills += RUN.kills;
  if (!arena) META.stats.best = Math.max(META.stats.best, RUN.floor);
  if (arena) {
    META.bestWave = Object.assign({}, META.bestWave);
    META.bestWave[P.cls] = Math.max(META.bestWave[P.cls] || 0, RUN.wave);
  }
  if (RUN.floor > 10 && !arena && RUN.route !== 'hell')
    META.bestEndless = Math.max(META.bestEndless || 0, RUN.floor);
  if (RUN.route === 'hell' && !arena) META.bestCircle = Math.max(META.bestCircle || 0, hellC());
  let title, line;
  if (arena) {
    title = kind === 'abandon' ? 'You leave the pit' : 'The pit claims you';
    line =
      kind === 'abandon'
        ? `You walked out after wave ${RUN.wave}.`
        : `${cause} on wave ${RUN.wave}, after ${RUN.turn} turns.`;
  } else if (kind === 'win' && RUN.satanDead) {
    title = 'Satan falls';
    line = `You harrowed Hell and cast down its lord in ${RUN.turn} turns${RUN.heat ? ` at heat ${RUN.heat}` : ''}. The true ending.`;
  } else if (kind === 'win') {
    title = 'The Hollow King falls';
    line = `You cleared the descent in ${RUN.turn} turns${RUN.heat ? ` at heat ${RUN.heat}` : ''}.${RUN.newHeat ? ` Heat ${RUN.newHeat} is now open at camp${RUN.newHeat === 1 ? ': each heat level adds one curse and raises the ember reward' : ''}.` : ''}`;
  } else if (kind === 'abandon') {
    title = 'Back to camp';
    line = `Run abandoned on floor ${RUN.floor}. You keep the embers you earned.`;
  } else if (RUN.won && RUN.route === 'hell') {
    const c = hellC();
    title =
      c >= 10
        ? 'Fallen in the Pit'
        : `Lost in the ${['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'][c]} circle`;
    line = `You beat the Hollow King and went down into Hell. ${cause} in ${c >= 10 ? 'the Pit' : CIRCLES[c]}. Your win still counts.`;
  } else if (RUN.won) {
    title = `Lost on endless floor ${RUN.floor}`;
    line = `You beat the Hollow King, then went on into the Endless Deep. ${cause} on floor ${RUN.floor}. Your win still counts.`;
  } else {
    title = `Fallen on floor ${RUN.floor}`;
    line = `${cause} after ${RUN.turn} turns. The embers you earned are yours to keep.`;
  }
  const fe = (RUN.newFeats || []).map(id => FEATS.find(q => q.id === id).n);
  campSummary = {
    title,
    line: line + (fe.length ? ` Feats earned: ${fe.join(', ')}.` : ''),
    items: [
      arena ? ['Wave', RUN.wave] : ['Floor', RUN.floor],
      ['Level', P.lvl],
      ['Slain', RUN.kills],
      ['Relics', RUN.relics.length],
      ['Ripostes', RUN.ripN | 0],
      ['Embers', `+${e}`]
    ]
  };
  log(
    kind === 'win'
      ? 'Victory!'
      : kind === 'abandon'
        ? arena
          ? 'You leave the pit.'
          : 'Run abandoned.'
        : 'You have fallen.',
    kind === 'win' ? 'good' : 'bad'
  );
  saveMeta();
  saveRun();
  renderUI();
  setTimeout(
    () => {
      campTab = 'heroes';
      armNext = kind !== 'abandon';
      openCamp();
    },
    kind === 'abandon' ? 0 : kind === 'win' ? 1400 : 900
  );
}
function openVictory() {
  openModal(
    'victory',
    `<h2>The Hollow King falls</h2><p class="mute">Your win is already counted. You can claim it now, or keep going.</p><div class="srow"><img src="${icon('hourglass')}" alt=""><div><b>The Endless Deep</b><div class="mute">Floors that never end and only grow crueler, with a guardian every fifth floor and a merchant every third.</div></div><button type="button" data-endless>Descend</button></div><div class="srow"><img src="${icon('hellkey')}" alt=""><div><b>Use the Key to Hell</b><div class="mute">Nine circles of Hell, each with its own rules, then Satan himself. Much harder. The true ending.</div></div><button type="button" class="go" data-hell>Unlock</button></div><div class="foot"><button type="button" class="ghost" data-claim>Claim victory</button></div>`
  );
}
function spawnWave() {
  const w = ++RUN.wave;
  RUN.gap = 0;
  RUN.waveT = 0;
  if (w > 1) {
    RUN.emb += (2 + Math.floor(w / 5)) * emMult();
    if ((w - 1) % 5 === 0) {
      const ids = offerRelics(3, null, { boss: 1 });
      if (ids.length) RUN.relicOpts = ids;
      healP(Math.round(P.mhp * 0.3));
      log(`Wave ${w - 1} cleared. Choose a relic.`, 'gold');
    }
    if (w === 6 && !P.sub && SUBS[P.cls]) RUN.subPend = 'now';
    else {
      healP(Math.round(P.mhp * 0.2));
      if (R() < 0.5)
        for (let t = 0; t < 40; t++) {
          const x = ri(18, 30),
            y = ri(11, 19);
          if (tiles[I(x, y)] === 1 && !occupied(x, y) && !itemAt(x, y)) {
            RUN.items.push({ k: 'potion', x, y });
            log('A healing flask rolls across the sand.', 'good');
            break;
          }
        }
    }
  }
  RUN.floor = Math.min(40, 1 + Math.floor(w * 0.4));
  if (w > 1 && w % 2 === 0) {
    const k = (w / 2) % 2 ? 'weapon' : 'armor',
      v = k === 'weapon' ? gear(RUN.floor + 1) : armo(RUN.floor + 1);
    for (let t = 0; t < 40; t++) {
      const x = ri(19, 29),
        y = ri(12, 18);
      if (tiles[I(x, y)] === 1 && !occupied(x, y) && !itemAt(x, y)) {
        RUN.items.push({ k, x, y, v });
        log(
          k === 'weapon' ? 'A weapon clatters down into the pit.' : 'A piece of armour drops into the pit.',
          'gold'
        );
        break;
      }
    }
  }
  const pool = w < 5 ? POOLS[0] : w < 10 ? POOLS[0].concat(POOLS[1]) : POOLS[1].concat(POOLS[2]),
    tw = pool.reduce((a, p) => a + p[1], 0);
  const wp = () => {
    let r = R() * tw;
    for (const p of pool) {
      r -= p[1];
      if (r < 0) return p[0];
    }
    return pool[0][0];
  };
  const free = () => {
    for (let t = 0; t < 300; t++) {
      const x = ri(7, 40),
        y = ri(4, 25);
      if (tiles[I(x, y)] === 1 && !occupied(x, y) && !itemAt(x, y) && man({ x, y }, P) >= 6) return { x, y };
    }
    return null;
  };
  let n = Math.min(15, 2 + Math.floor(w * 0.55));
  if (w % 10 === 0) n = Math.floor(n / 2);
  if (curse('swarm')) n = Math.round(n * 1.4);
  const fresh = [];
  if (w % 10 === 0) {
    const p = free();
    if (p) {
      fresh.push(addMon(pick(['warden', 'spore', 'tyrant']), p.x, p.y, 1));
      RUN.bossAlive = 1;
    }
  }
  for (let i = 0; i < n; i++) {
    const p = free();
    if (!p) break;
    fresh.push(addMon(wp(), p.x, p.y, 1));
  }
  let ne = w >= 6 ? Math.floor(w / 6) : 0;
  if (curse('champ')) ne *= 2;
  shuffle(fresh.filter(m => !MON[m.t].boss))
    .slice(0, ne)
    .forEach(m => makeElite(m, w >= 12 ? 2 : 1));
  fresh.forEach(m => addBurst(m.x, m.y, '#c8a060', 6));
  log(`Wave ${w}${w % 10 === 0 ? ': a guardian enters the pit!' : ''}.`, 'bad');
  if (w >= 10) feat('arena10');
  if (w >= 20) feat('arena20');
}
