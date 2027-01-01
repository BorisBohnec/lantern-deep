/* ---------- feats and unlocks ---------- */
// An unlock is 'hero:id', 'ab:id' (an E option), 'relic:id' or 'mode:id' (arena).
const ROLE = {
  knight: 'Tank',
  rogue: 'Crits and stealth',
  pyro: 'Spells',
  berserker: 'Rage',
  necro: 'Undead army',
  tamer: 'Beasts',
  dancer: 'Rhythm and movement'
};
const modeOpen = id => !!(META.modes && META.modes[id]);
const featFor = u => FEATS.find(f => f.u === u);
function unlockName(u) {
  const [k, id] = String(u).split(':');
  if (k === 'hero') return CLASSES[id] ? CLASSES[id].n : id;
  if (k === 'ab') {
    const c = Object.keys(CLASSES).find(c => CLASSES[c].flex.indexOf(id) >= 0);
    return `${baseAb(id).n}${c ? ` (${CLASSES[c].n})` : ''}`;
  }
  if (k === 'relic') return RL[id] ? `${RL[id].n} (relic)` : id;
  if (k === 'mode') return 'The Arena';
  return u;
}
function hasUnl(u) {
  const [k, id] = String(u).split(':');
  if (k === 'hero') return !!META.unlocked[id];
  if (k === 'ab') return (META.abUn || []).indexOf(id) >= 0;
  if (k === 'relic') return (META.relicsUnlocked || []).indexOf(id) >= 0;
  if (k === 'mode') return modeOpen(id);
  return false;
}
// Unlock something for good. quiet: no banner (save migration).
// Every hero freed from the Undead King's cages: only then is Satan's way open.
// (satanOpen: it was open before the Dancer came, 12.6.)
const allFree = () => !!META.satanOpen || Object.keys(CLASSES).every(k => META.unlocked[k]);
// The Rogue also comes free without beating the King: lose this many runs that reach this floor (11.4).
const ROGUE_LOSS = { n: 2, floor: 4 };
const rogueHow = () =>
  `lose ${ROGUE_LOSS.n} runs that reach floor ${ROGUE_LOSS.floor} (${Math.min(META.stats.deepLoss | 0, ROGUE_LOSS.n)}/${ROGUE_LOSS.n})`;
function countLoss() {
  if (RUN.mode === 'arena' || RUN.won || RUN.floor < ROGUE_LOSS.floor) return;
  META.stats.deepLoss = (META.stats.deepLoss | 0) + 1;
  if (META.stats.deepLoss >= ROGUE_LOSS.n && grant('hero:rogue')) RUN.brokeOut = 1;
}
function grant(u, quiet) {
  if (!u || hasUnl(u)) return false;
  const [k, id] = u.split(':');
  if (k === 'hero') META.unlocked[id] = 1;
  else if (k === 'ab') META.abUn = (META.abUn || []).concat(id);
  else if (k === 'relic') META.relicsUnlocked = (META.relicsUnlocked || []).concat(id);
  else if (k === 'mode') META.modes = Object.assign({}, META.modes, { [id]: 1 });
  else return false;
  if (!quiet && RUN) {
    RUN.newUnl = (RUN.newUnl || []).concat(u);
    if (k !== 'hero') snd('unlock', null, null, { now: 1, at: 0.2 });
    banner('UNLOCKED', unlockName(u), '#ffd166');
    log(`Unlocked: ${unlockName(u)}.`, 'gold', SEEN);
  }
  return true;
}
function feat(id) {
  if (META.feats[id]) return;
  const F = FEATS.find(q => q.id === id);
  if (!F) return;
  META.feats[id] = 1;
  if (RUN) {
    RUN.newFeats = (RUN.newFeats || []).concat(id);
    log(`Feat: ${F.n}.`, 'gold');
  }
  if (F.u) grant(F.u);
  saveMeta();
}
// Counted goals live here and only here: raise a tally, keep the best in META.prog, award the feat.
function tallySet(k, v) {
  if (!RUN || !P || RUN.mode === 'tutorial') return;
  RUN.tally = RUN.tally || {};
  if (!(v > (RUN.tally[k] || 0))) return;
  RUN.tally[k] = v;
  for (const F of FEATS) {
    if (!F.p || F.p.k !== k || META.feats[F.id] || (F.p.cls && F.p.cls !== P.cls)) continue;
    META.prog = META.prog || {};
    if (v > (META.prog[F.id] || 0)) META.prog[F.id] = Math.min(v, F.p.n);
    if (v >= F.p.n) feat(F.id);
  }
}
const tallyAdd = (k, n) => tallySet(k, ((RUN && RUN.tally && RUN.tally[k]) || 0) + (n || 1));
function winRewards() {
  if (RUN.won) return;
  RUN.won = 1;
  META.stats.wins++;
  RUN.firstWin = !META.cursesOpen;
  META.cursesOpen = 1;
  if (RUN.mode !== 'arena' && RUN.heat >= (META.heatMax || 0) && (META.heatMax || 0) < 10) {
    META.heatMax = RUN.heat + 1;
    RUN.newHeat = META.heatMax;
  }
  META.wonWith[P.cls] = 1;
  const plain = !goldWon(P.cls);
  META.best[P.cls] = Math.max(META.best[P.cls] || 0, RUN.mode === 'arena' ? 0 : RUN.heat);
  if (plain && goldWon(P.cls)) {
    RUN.goldNow = 1;
    goldFresh(P.cls);
  }
  feat('win');
  tallySet('wins', Object.keys(CLASSES).filter(k => META.wonWith[k]).length);
  if (RUN.heat >= 5) feat('heat5');
  if (RUN.heat >= 10) feat('heat10');
  if (RUN.heat >= 3) feat('heat16');
  if (!RUN.pots) feat('nopot');
  if (RUN.turn < 1500) feat('speed');
  saveMeta();
}
function endRun(kind, cause, src) {
  if (!RUN.active) return;
  if (RUN.mode === 'tutorial') {
    endTutorial(false);
    return;
  }
  cancelWalk();
  cancelAim();
  if (kind === 'dead') snd('death', null, null, { now: 1, at: 0.3 }); // a win has its music
  mus.cue = kind === 'win' ? 'win' : kind === 'dead' ? 'defeat' : null;
  if (kind === 'win') winRewards();
  const arena = RUN.mode === 'arena',
    c0 = hellC();
  fell = kind === 'dead' && {
    cls: P.cls,
    mail: !!P.mail,
    by: killerOf(src),
    bi: bioNow(),
    arena,
    floor: RUN.floor,
    circle: c0,
    record: c0 ? c0 > (META.bestCircle || 0) : RUN.floor > META.stats.best,
    relics: relicIds()
  };
  RUN.active = 0;
  META.stats.runs++;
  META.stats.kills += RUN.kills;
  if (kind === 'dead') countLoss();
  if (!arena) META.stats.best = Math.max(META.stats.best, RUN.floor);
  if (arena) {
    META.bestWave = Object.assign({}, META.bestWave);
    META.bestWave[P.cls] = Math.max(META.bestWave[P.cls] || 0, RUN.wave);
  }
  if (RUN.route === 'hell' && !RUN.chase && !arena) META.bestCircle = Math.max(META.bestCircle || 0, hellC());
  let title, line;
  if (arena) {
    title = kind === 'abandon' ? 'You leave the pit' : 'The pit claims you';
    line =
      kind === 'abandon'
        ? `You walked out after wave ${RUN.wave}.`
        : `${cause} on wave ${RUN.wave}, after ${RUN.turn} turns.`;
  } else if (kind === 'win' && RUN.satanDead) {
    title = RUN.chase ? 'The gate holds' : 'Satan falls';
    line = RUN.chase
      ? `You kept Satan in Hell after ${RUN.turn} turns${RUN.heat ? ` at heat ${RUN.heat}` : ''}, and you stayed to hold the gate. The true ending.`
      : `You harrowed Hell and cast down its lord in ${RUN.turn} turns${RUN.heat ? ` at heat ${RUN.heat}` : ''}. The true ending.`;
  } else if (kind === 'offer') {
    title = "You took Satan's offer";
    line = 'He kept his word, and he walks free. You beat the Undead King, so your win still counts.';
  } else if (kind === 'win') {
    const caged = Object.keys(CLASSES).filter(k => !META.unlocked[k]).length;
    title = 'The Undead King falls';
    line = `You cleared the descent in ${RUN.turn} turns${RUN.heat ? ` at heat ${RUN.heat}` : ''}.${RUN.freedNow ? ` The ${CLASSES[RUN.freedNow].n} is free.` : ''}${caged ? ` ${caged} hero${caged > 1 ? 'es' : ''} still caged${allFree() ? '.' : ': free them all to face Satan.'}` : RUN.freedNow ? ' Every hero is free. The King has one last fight in him.' : ''}${RUN.newHeat ? ` Heat ${RUN.newHeat} is now open at camp${RUN.newHeat === 1 ? ': each heat level adds one curse' : ''}.` : ''}${RUN.goldNow ? ` The ${CLASSES[P.cls].n} wears gold from now on.` : ''}`;
  } else if (kind === 'abandon') {
    title = 'Back to camp';
    line = RUN.won ? 'You beat the Undead King and turned back in Hell. Your win still counts.' : `Run abandoned on floor ${RUN.floor}.`;
  } else if (RUN.won && RUN.chase && RUN.floor > 10) {
    title = RUN.gf && RUN.gf.open >= 100 ? 'Satan is free' : RUN.floor === 11 ? 'Lost on the road to the gate' : 'Fallen at the gate';
    line = `You beat the Undead King and followed Satan into Hell. ${cause}. Your win still counts.`;
  } else if (RUN.won && RUN.route === 'hell') {
    const c = hellC();
    title =
      c >= 10
        ? 'Fallen in the Pit'
        : `Lost in the ${['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'][c]} circle`;
    line = `You beat the Undead King and went down into Hell. ${cause} in ${c >= 10 ? 'the Pit' : CIRCLES[c]}. Your win still counts.`;
  } else {
    title = `Fallen on floor ${RUN.floor}`;
    line = `${cause} after ${RUN.turn} turns.`;
  }
  if (fell) fell.best = arena ? META.bestWave[P.cls] : c0 ? META.bestCircle : META.stats.best;
  const fe = (RUN.newFeats || []).map(id => FEATS.find(q => q.id === id).n);
  campSummary = {
    gem: RUN.freedNow || null,
    rp: !!(RUN.rp && RUN.turn),
    title,
    line: line + (fe.length ? ` Feats earned: ${fe.join(', ')}.` : ''),
    unl: (RUN.newUnl || []).map(unlockName),
    brokeOut: !!RUN.brokeOut,
    items: [
      arena ? ['Wave', RUN.wave] : ['Floor', RUN.floor],
      ['Level', P.lvl],
      ['Slain', RUN.kills],
      ['Relics', RUN.relics.length],
      ['Ripostes', RUN.ripN | 0]
    ]
  };
  log(
    kind === 'win'
      ? 'Victory!'
      : kind === 'offer'
        ? 'You took the offer.'
      : kind === 'abandon'
        ? arena
          ? 'You leave the pit.'
          : 'Run abandoned.'
        : 'You have fallen.',
    kind === 'win' ? 'good' : 'bad'
  );
  saveMeta();
  saveRun();
  if (RUN.rp && RUN.turn) LS.set('ld_replay', rpDoc({ kind, cause }));
  renderUI();
  if (kind === 'offer') return; // camp opens after the scene (offerOver)
  setTimeout(
    () => {
      campTab = 'heroes';
      armNext = kind !== 'abandon';
      if (fell) openDefeat();
      else openCamp();
    },
    kind === 'abandon' ? 0 : kind === 'win' ? 1400 : 900
  );
}
function openVictory() {
  openModal(
    'victory',
    `<h2>The Undead King falls</h2><p class="mute">Your win is already counted. You can claim it now, or keep going.</p><div class="srow"><img src="${icon('hellkey')}" alt=""><div><b>Use the Key to Hell</b><div class="mute">Satan walks to the gate nobody holds any more. Get there first and keep him in. Much harder. The true ending.</div></div><button type="button" class="go" data-hell>Unlock</button></div><div class="foot"><button type="button" class="ghost" data-claim>Claim victory</button></div>`
  );
}
function claimWin() {
  RUN.pendingWin = 0;
  modal = null;
  $('#modal').hidden = true;
  endRun('win');
}
function enterHell() {
  dragDown();
}
// The end of the finale (ui/finale.js): Satan pulls you straight into the first circle. The win is counted already.
function dragDown() {
  RUN.pendingWin = 0;
  RUN.route = 'hell';
  RUN.chase = 1;
  enterFloor(11);
  feat('circle5');
  // Once, and only here: what strength the King had left is yours.
  P.hp = P.mhp;
  shake(14);
  saveRun();
  closeModal();
}
// You take Satan's offer: the run is over at once, and its ending plays (ui/finale.js). The King is beaten, so the win counts.
function takeOffer() {
  RUN.pendingWin = 0;
  endRun('offer');
}
function offerOver() {
  campTab = 'heroes';
  armNext = true;
  openCamp();
}
function spawnWave() {
  const w = ++RUN.wave;
  RUN.gap = 0;
  RUN.waveT = 0;
  RUN.fT = RUN.turn;
  if (w > 1) {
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
  // Every 4th wave an anvil rises at the edge of the pit (8.0; it was weapon and armour drops).
  if (w > 1 && w % 4 === 0) {
    for (let t = 0; t < 40; t++) {
      const x = ri(19, 29),
        y = ri(12, 18);
      if (tiles[I(x, y)] === 1 && !occupied(x, y) && !itemAt(x, y)) {
        RUN.items.push({ k: 'forge', x, y });
        log('An anvil rises at the edge of the pit, still glowing.', 'gold');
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
  if (curse('swarm')) n = Math.round(n * HEATK.swarm());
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
  tallySet('wave', w);
}
