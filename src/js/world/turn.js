// One turn of the world after your action.
function endTurn() {
  hideTip();
  if (!RUN.active) {
    renderUI();
    return;
  }
  RUN.turn++;
  // Shadowstep's sure critical (13.1) is only for the turn of the teleport.
  P.smoke = 0;
  danceTurn();
  monPhase = true;
  // Foes answer a beat after your blow lands (7.6), so each hit reads on its own.
  if (fxCur > now()) beat(FXC.reply);
  // A slime comes apart before anyone answers.
  if (fxSplit > fxT()) beat(fxSplit - fxT());
  goTurn();
  spearTurn();
  if (RUN.warn.length) {
    petsDodge();
    const due = RUN.warn.filter(w => w.t < RUN.turn);
    if (due.length) {
      RUN.warn = RUN.warn.filter(w => w.t >= RUN.turn);
      const mt = RUN.mons.find(m => m.chg && !m.dead && !(m.stun > 0));
      if (mt) {
        mt._chg = { n: RUN.turn, t: fxT(), dur: chargeMs(mt.chg) };
        beat(mt._chg.dur);
      }
      due.forEach(w => {
        if (seen[I(w.x, w.y)])
          FX.parts.push({
            x: w.x + 0.5,
            y: w.y + 0.5,
            vx: (RC() - 0.5) * 2,
            vy: -1 - RC() * 2,
            c: w.poison ? '#7ee06a' : '#ff8a3d',
            t: fxT(),
            life: 500
          });
      });
      shake(5);
      const hit = due.find(w => w.x === P.x && w.y === P.y);
      if (hit) {
        if (hit.poison && !hasR('ward')) {
          if (!P.poison) log('Spores fill your lungs.', 'bad', SEEN);
          P.poison = Math.max(P.poison, hit.poison);
        }
        const vent = hit.src === 'a flame vent' ? ventMul() : 1,
          hd = vent && Math.max(1, Math.round((hit.d - Math.floor(defP() / 2)) * vent));
        if (msOk(hit.src)) addGuard(hit.d - hd);
        if (vent) hurtP(hd, hit.src);
        if (hit.fire && RUN.active && !fireproof()) P.burn = Math.max(P.burn, 2);
      } else if (due.some(w => cheb(w, P) <= 1)) {
        log('You slip clear of the blast.', 'info', SEEN);
        tutEv('warnok');
      }
      petsFloorHit(due);
      landMarks(due);
      // Blasts (7.6): a shock ring and a hit stop at each centre; foes are thrown back from it.
      const booms = due.filter(w => (w.boom || w.keg === 1) && seen[I(w.x, w.y)]);
      // The bomb or keg is seen until then.
      for (const w of due) if (w.bomb) goneFx({ k: 'bomb', x: w.x, y: w.y, lit: 1 });
      for (const c of booms) {
        snd(c.fb ? 'fireBlast' : 'explosion', c.x, c.y);
        const big = c.fb ? 2.6 : 1.7,
          col = c.fb ? '#ff7a3d' : c.poison ? '#7ee06a' : '#ffb347';
        ring(c.x, c.y, col, big, { w: 0.22, dur: 420 });
        ring(c.x, c.y, '#fff1c8', big * 0.6, { w: 0.1, dur: 260 });
        ring(c.x, c.y, col, big * 0.9, { gnd: 1, dur: 500 });
        spark(c.x, c.y, '#ffd166', 1);
        shake(c.fb ? 9 : 7);
        hitStop(110);
      }
      // Everything else landing now (7.7.1): one sound per kind, where it lands in sight.
      const lands = {};
      for (const w of due) {
        if (w.boom || w.keg || w.fb || booms.some(c => cheb(c, w) <= 2) || !vis[I(w.x, w.y)]) continue;
        const k = w.snd || (w.fire ? 'hellfire' : w.poison ? 'sporeBurst' : 'slam');
        if (!lands[k]) lands[k] = w;
      }
      for (const k in lands) snd(k, lands[k].x, lands[k].y);
      for (const w of due)
        if (w.burst && RUN.active) {
          const o = monAt(w.x, w.y);
          fxFrom = booms.find(c => cheb(c, w) <= (c.fb ? 2 : 1)) || null;
          if (o && !o.dead) {
            if (w.fb) {
              o.fbK = RUN.turn + 8;
              o.fbId = o.fbHit = w.fb;
            }
            damageMon(o, w.burst, false, w.fb ? 'fire' : 'blast');
            o.fbHit = 0;
            if (w.fb && !o.dead) {
              // Turns of burning that are this Fireball's own.
              o.fbBurn = 3 + (P.perks.pyromania | 0);
              o.burn = Math.max(o.burn || 0, 3 + (P.perks.pyromania | 0));
              o.burnD = Math.max(o.burnD || 0, Math.round(spP() / 6));
            }
          }
          for (const al of (RUN.allies || []).slice())
            if (!al.dead && (!al.pet || w.fb) && al.x === w.x && al.y === w.y) {
              hurtAlly(al, w.burst);
              if (vis[I(al.x, al.y)] && al.dead) log('A thrall is blown apart.', 'info', SEEN);
            }
        }
      fxFrom = null;
      RUN.allies = (RUN.allies || []).filter(a => !a.dead);
      for (const w of due) {
        if (!w.burst) continue;
        const it = itemAt(w.x, w.y);
        if (!it) continue;
        if (w.soft && it.k === 'crate') continue;
        if (it.k === 'brazier') {
          breakBrazier(it);
          continue;
        }
        if (it.k === 'keg') {
          if (w.keg && it.lit) {
            goneFx(it);
            removeItem(it);
            addBurst(it.x, it.y, '#ffb347', 26);
            shake(10);
            FX.flash = { t: fxT(), c: '#ff8a3d' };
          } else if (!it.lit) lightKeg(it);
        } else if (it.k === 'crate') smashObj(it, true);
        else if (it.k === 'bonewall') wallGone(it);
      }
      for (const w of due)
        if (w.keg === 1 || w.boom)
          for (let dy = -(w.fb ? 2 : 1); dy <= (w.fb ? 2 : 1); dy++)
            for (let dx = -(w.fb ? 2 : 1); dx <= (w.fb ? 2 : 1); dx++) {
              const x = w.x + dx,
                y = w.y + dy;
              if (inb(x, y) && tiles[I(x, y)] === 5) {
                openSecret(x, y);
                log('The blast caves in a cracked wall.', 'gold');
              }
            }
    }
  }
  if (RUN.active) lawTurn();
  if (RUN.active) gazeTurn();
  if (!RUN.active) {
    renderUI();
    return;
  }
  if (P.poison > 0) {
    P.poison--;
    if (!hasR('ward')) hurtP(1 + Math.floor(RUN.floor / 4), 'poison', 'dot');
  }
  if (RUN.active && P.burn > 0) {
    P.burn--;
    if (!fireproof()) hurtP(1 + Math.floor(RUN.floor / 3), 'fire', 'dot');
  }
  if (!RUN.active) {
    renderUI();
    return;
  }
  if (P.perks.regen && RUN.turn % 6 === 0 && P.regenLeft > 0 && P.hp < P.mhp) {
    P.regenLeft--;
    healP(1);
  }
  if (hasR('aegis') && !P.aegis) {
    P.aegisT = (P.aegisT || 10) - 1;
    if (P.aegisT <= 0) {
      P.aegis = 1;
      addFloat(P.x, P.y, 'aegis ready', '#5aa0ff');
    }
  }
  tallySet('def', defP());
  if (P.cls === 'necro') tallySet('undead', RUN.allies.filter(a => !a.dead && !a.pet).length);
  // The Riposte meter (Guard) holds while you fight or see an awake foe, and for guardIdle() turns
  // after; then it drains 1 a turn. A full meter never drains.
  if (
    (P.fightT ?? -9) >= RUN.turn - 1 ||
    RUN.mons.some(m => !m.dead && m.awake && !m.subdued && m.st !== 'statue' && vis[I(m.x, m.y)])
  )
    P.gIdle = 0;
  else P.gIdle = (P.gIdle | 0) + 1;
  if (P.guard > 0 && P.guard < guardCap() && P.gIdle > guardIdle())
    P.guard = Math.max(0, P.guard - (TUNE('guardDecay') ?? 1));
  P.cds = P.cds || [0, 0];
  // Execute's refund (8.8) is held for 6 turns; unused, Execute goes on its normal cooldown.
  if (P.exHold && RUN.turn > P.exHold) {
    P.exHold = 0;
    const k = pAbs().indexOf('bash');
    if (P.exRe && k >= 0 && !P.cds[k]) {
      P.cds[k] = abilCd('bash');
      P.exRe = 0;
      log("Execute's second wind passes. It goes on cooldown.", 'info', ONCE);
    }
  }
  for (let k = 0; k < 2; k++) if (P.cds[k] > 0 && !spearHolds(k)) P.cds[k]--;
  if (P.cry && RUN.turn === P.cry) {
    log('Your battle cry fades.', 'info', SEEN);
  }
  if (P.blust > 0 && RUN.turn > (P.blustT | 0)) {
    P.blust = 0;
    log('Your bloodlust ebbs.', 'info', SEEN);
  }
  if (P.sacT && RUN.turn === P.sacT) {
    P.sacA = 0;
    P.sacD = 0;
    log('The strength your companion gave you fades.', 'info', SEEN);
  }
  for (const m of RUN.mons)
    if (m.wkT && m.wkT <= RUN.turn) {
      if (m.wkDef != null) m.def = m.wkDef;
      m.wkT = 0;
      m.wkDef = null;
    }
  if (P.bark > 0) {
    P.bark--;
    if (!P.bark) log('The ironbark wears off.', 'info', SEEN);
  }
  if (P.horn > 0) {
    P.horn--;
    if (!P.horn) log("The war horn's fury fades.", 'info', SEEN);
  }
  if (P.acid > 0) {
    P.acid--;
    if (!P.acid) log('The acid on your weapon dries up.', 'info', SEEN);
  }
  // Festering: a cursed foe loses health each turn.
  if (P.perks.fester)
    for (const m of RUN.mons.slice())
      if (!m.dead && wkOn(m) && m.st !== 'statue')
        damageMon(m, Math.max(1, Math.round(spP() * 0.05)), false, 'poison');
  if (!RUN.active) {
    renderUI();
    return;
  }
  spinCheck();
  if (P.spin > 0 && RUN.turn > (P.spinFrom | 0) && RUN.active) {
    spinHit();
    P.spin--;
    if (!P.spin) log('Your spin slows to a stop.', 'info', SEEN);
    if (!RUN.active) {
      renderUI();
      return;
    }
  }
  if (hasR('censer') && RUN.active)
    for (const m of RUN.mons.slice())
      if (!m.dead && man(m, P) === 1 && m.st !== 'statue' && !m.subdued)
        damageMon(m, (1 + Math.floor(RUN.floor / 6)) * relN('censer'), false, 'burn');
  if (hasR('candle')) {
    const c = CANDLE - (RUN.turn - (RUN.fT | 0));
    if (c === 20) log('Your last candle burns low: 20 turns of light left.', 'bad');
    if (c === 0) {
      banner('THE CANDLE IS OUT', '25% less damage and almost no light until the next floor.', '#c08cff');
      log(
        'Your last candle goes out. You deal 25% less damage and see almost nothing until the next floor.',
        'bad'
      );
    }
  }
  if (hasR('hunger') && RUN.turn % 4 === 0 && P.hp > 1) {
    P.hp--;
    addFloat(P.x, P.y, '-1', '#c08cff');
  }
  if (
    P.cls === 'berserker' &&
    P.rage > 0 &&
    RUN.turn - (P.rageAct | 0) > 3 &&
    (!P.perks.fury || RUN.turn % 2 === 0)
  ) {
    P.rage--;
    if (!P.rage) log('Your rage cools.', 'info', SEEN);
  }
  for (const tr of RUN.traps || []) {
    if (!tr.seen && !tr.rolled && cheb(tr, P) <= 1) {
      tr.rolled = 1;
      if (R() < trapSpot()) {
        tr.seen = 1;
        cancelWalk();
        addFloat(tr.x, tr.y, 'trap!', '#ffd166');
        log('You spot a spike trap next to you.', 'info');
        toast('Careful: a spike trap next to you.');
      }
    }
  }
  for (const rm of RUN.rooms || []) {
    if (!rm.seen && P.x >= rm.x && P.x < rm.x + rm.w && P.y >= rm.y && P.y < rm.y + rm.h) {
      rm.seen = 1;
      log(`You enter ${rm.n}.`, 'info', SEEN);
      if (rm.tut) tutEv('room', rm.tut);
    }
  }
  if (RUN.clouds && RUN.clouds.length) RUN.clouds = RUN.clouds.filter(c => c.t >= RUN.turn);
  flow();
  allyTurn();
  fuseTurn();
  if (!RUN.active) {
    monPhase = false;
    renderUI();
    return;
  }
  for (const m of RUN.mons.slice()) {
    if (!RUN.active) break;
    if (m.dead) continue;
    // A stun from this turn holds; an older one counts down. A foe stunned for n turns loses n
    // turns and stays stunned through your next n turns.
    if (m.stun > 0) {
      if (m.stunN) m.stunN = 0;
      else m.stun--;
    }
    if (isMini(m)) miniTick(m);
    if (!m.awake && (m.st || 'sleep') === 'sleep' && !MON[m.t].boss && RUN.mode !== 'arena') sleepTick(m);
    if (m.subdued) {
      if (RUN.turn > m.subdued) {
        m.subdued = 0;
        m.hp = 0;
        if (vis[I(m.x, m.y)]) log(`${cap(nm(m))} gives up the ghost.`, 'info', SEEN);
        killMon(m);
      }
      continue;
    }
    const MB = MON[m.t],
      af = m.afx || [];
    if (!m.stun && m.sres > 0) m.sres--;
    if (RUN.clouds && RUN.clouds.length && m.st !== 'statue') {
      const cl = RUN.clouds.find(c => cheb(c, m) <= (c.r || 1));
      if (cl) {
        m.poison = Math.max(m.poison || 0, 2);
        damageMon(m, Math.max(1, Math.round((2 + atkP() * 0.3) * cl.v)), false, 'poison');
        if (m.dead || !RUN.active) continue;
      }
    }
    if (m.burn > 0) {
      m.burn--;
      if (m.fbBurn > 0) {
        m.fbBurn--;
        m.fbHit = m.fbId;
      }
      damageMon(m, Math.max((1 + Math.floor(RUN.floor / 3)) * (m.burnX || 1), m.burnD || 0), false, 'burn');
      m.fbHit = 0;
      if (!m.burn) m.burnD = m.fbBurn = m.burnX = 0;
      if (m.dead || !RUN.active) continue;
    }
    if (m.poison > 0) {
      m.poison--;
      m.psT = RUN.turn;
      const px = m.psX || 1;
      if (!m.poison) m.psn = m.psX = 0;
      damageMon(m, (2 + Math.floor(RUN.floor / 4)) * px, false, 'poison');
      if (m.dead || !RUN.active) continue;
    }
    if (!m.burn && m.hp < m.mhp && (MB.regen || af.indexOf('regen') >= 0))
      m.hp = Math.min(
        m.mhp,
        m.hp + (MB.regen || 0) + (af.indexOf('regen') >= 0 ? Math.ceil(m.mhp * 0.04) : 0)
      );
    if (af.indexOf('shielded') >= 0 && !m.shield) {
      m.shieldT = (m.shieldT || 6) - 1;
      if (m.shieldT <= 0) {
        m.shield = 1;
        m.shieldT = 0;
        if (show[I(m.x, m.y)]) addFloat(m.x, m.y, 'shield', '#5aa0ff');
      }
    }
    if (m.awake && m.ai === 'hunt' && !m.stun && !MB.ranged && !MB.boss && !MB.rooted) {
      const d = man(m, P),
        lunge = RUN.turn <= (m.kited || 0);
      if (d > 1 && d <= 8 && m.lastD != null && d >= m.lastD) {
        if (lunge) {
          m.tire = 0;
          m.chase = (m.chase || 0) + 1;
          if (m.chase >= 1) {
            m.chase = 0;
            m.kited = 0;
            m.en += 100;
            if (vis[I(m.x, m.y)]) {
              addFloat(m.x, m.y, 'lunge', '#ff8f8f');
              if (!m.lunged) {
                m.lunged = 1;
                log(`${cap(nm(m))} lunges after you.`, 'bad', SEEN);
              }
            }
          }
        } else if (!drawnIn(m)) {
          m.chase = 0;
          m.tire = (m.tire || 0) + 1;
          if (m.tire >= 3) {
            m.tire = 0;
            m.en -= 100;
            if (vis[I(m.x, m.y)]) {
              addFloat(m.x, m.y, 'winded', '#c9bcc4');
              if (!RUN.windTold) {
                RUN.windTold = 1;
                log(
                  `${cap(nm(m))} falls a step behind, winded from the chase. Keep running to lose it.`,
                  'info'
                );
              }
            }
          }
        }
      } else {
        m.chase = 0;
        m.tire = 0;
      }
    }
    m.en += (m.sp || MB.sp) * (rushing(m) ? HEATK.rush() : 1);
    while (m.en >= 100 && !m.dead && RUN.active) {
      m.en -= 100;
      monAct(m);
    }
    m.lastD = man(m, P);
  }
  if (RUN.active) spearTurn();
  RUN.noise = null;
  RUN.mons = RUN.mons.filter(m => !m.dead);
  if (RUN.active) specialTurn();
  if (RUN.active && RUN.hell) hellTurn();
  if (RUN.mode === 'arena' && RUN.active) {
    if (!RUN.mons.length) {
      RUN.gap = (RUN.gap || 0) + 1;
      if (RUN.gap >= 3) spawnWave();
    } else {
      RUN.waveT = (RUN.waveT || 0) + 1;
      if (RUN.waveT >= 50) spawnWave();
    }
  }
  monPhase = false;
  spinCheck();
  if (RUN.active) fallTurn();
  if (RUN.active) lawSnap();
  computeFOV();
  if (RUN.active) danceLight();
  throneTurn();
  if (RUN.active && !modal) {
    cancelWalkIfPending();
    resumePending();
  }
  saveRun();
  renderUI();
}
function cancelWalkIfPending() {
  if (RUN.relicOpts || RUN.freeOpts || RUN.paidUp || RUN.pending > 0 || RUN.pendingWin || RUN.subPend)
    cancelWalk();
}
function resumePending() {
  if (!RUN || !RUN.active || modal) return;
  if (RUN.freeOpts && RUN.freeOpts.length) {
    openFree();
    if (modal) return;
  }
  // The last fight: his death comes first, and Satan's answer leads to Hell. The relic is picked there.
  if (RUN.pendingWin && finaleNow()) {
    finaleShow(what => {
      if (!RUN.active) offerOver();
      else if (what === 'attack') dragDown();
      else resumePending();
    }, takeOffer);
    return;
  }
  if (RUN.pendingWin && RUN.relicOpts && RUN.relicOpts.length) {
    openRelicChoice();
    if (modal) return;
  }
  if (RUN.pendingWin) {
    // Satan only in the last fight, once every hero is free; until then the King's fall ends the run and you go home.
    if (!allFree() || (RUN.freedNow && !META.satanOpen)) {
      RUN.pendingWin = 0;
      endRun('win');
      return;
    }
    openVictory();
    return;
  }
  if (RUN.subPend) {
    openSub();
    return;
  }
  if (RUN.kinPend) {
    openKin();
    if (modal) return;
  }
  if (P.perks.packgear) {
    openGear();
    if (modal) return;
  }
  if (RUN.relicOpts && RUN.relicOpts.length) {
    openRelicChoice();
    if (modal) return;
  }
  if (RUN.paidUp || RUN.pending > 0) {
    openPerk();
  }
}

/* ---------- player actions ---------- */
function act(dx, dy) {
  if (!RUN || !RUN.active || P.dead || modal || aim) return false;
  fxStart();
  faceDir(P, dx, dy);
  const nx = P.x + dx,
    ny = P.y + dy;
  const m = monAt(nx, ny);
  RUN.noise = m ? 'fight' : 'move';
  if (m) {
    RUN.did |= 1;
    // Rampage (12.5): no normal attack while spinning. Walking into a foe uses up a turn of the spin.
    if (!(P.spin > 0)) attackMon(m, dx, dy);
    endTurn();
    return true;
  }
  if (
    RUN.mud >= 0 &&
    RUN.mud === I(P.x, P.y) &&
    fstyle[RUN.mud] === 9 &&
    inb(nx, ny) &&
    !solid(I(nx, ny)) &&
    !isBlock(itemAt(nx, ny))
  ) {
    RUN.mud = -1;
    RUN.pulled = 1;
    bump(P, dx, dy);
    addFloat(P.x, P.y, 'stuck', '#c9a06a');
    addBurst(P.x, P.y, '#8a6a3a', 6);
    if (!RUN.mudTold) {
      RUN.mudTold = 1;
      log('Stuck in the mud: that move only freed your boots.', 'bad', ONCE);
    }
    endTurn();
    return true;
  }
  const al = allyAt(nx, ny);
  if (al) {
    if (!canShare(al)) {
      al.x = P.x;
      al.y = P.y;
    }
    P.x = nx;
    P.y = ny;
    stepSnd();
    const st = trapAt(nx, ny);
    if (st) springTrap(st);
    if (RUN.active) pickup();
    if (fstyle[I(P.x, P.y)] === 9) RUN.mud = I(P.x, P.y);
    endTurn();
    return true;
  }
  const o = itemAt(nx, ny);
  if (isBlock(o)) {
    interact(o, dx, dy);
    return true;
  }
  if (inb(nx, ny) && tiles[I(nx, ny)] === 5 && (essB('troll') || RUN.mapF === RUN.floor || hasR('mapr'))) {
    bump(P, dx, dy);
    openSecret(nx, ny);
    shake(6);
    log(
      essB('troll')
        ? 'You smash the cracked wall with your bare fists.'
        : 'The map marked a weak spot here. You shoulder the cracked wall and it gives way.',
      'good'
    );
    endTurn();
    return true;
  }
  if (inb(nx, ny) && tiles[I(nx, ny)] === 5) {
    bump(P, dx, dy);
    addFloat(nx, ny, 'cracked', '#c9bcc4');
    say(
      P.cls === 'pyro' && pAbs().indexOf('ball') >= 0
        ? 'This wall is cracked. Blast it open: a fireball, a bomb or a keg.'
        : 'This wall is cracked. It needs an explosion: a fire bomb or a keg.'
    );
    return false;
  }
  if (!inb(nx, ny) || solid(I(nx, ny))) return false;
  P.x = nx;
  P.y = ny;
  stepSnd();
  tutEv('move');
  if (tiles[I(nx, ny)] === 4 && P.burn) {
    P.burn = 0;
    log('The water douses the flames.', 'good', ONCE);
  }
  const tr = trapAt(nx, ny);
  if (tr) springTrap(tr);
  if (tiles[I(nx, ny)] === 3) {
    if (!hasR('dragon')) log('The lava sears you!', 'bad', ONCE);
    if (!fireproof()) P.burn = Math.max(P.burn, 2);
    if (!hasR('dragon'))
      hurtP(Math.ceil((3 + Math.floor(RUN.floor / 2)) * (P.perks.sure ? 0.5 : 1)), 'lava', 'dot');
  }
  if (RUN.active && fstyle[I(P.x, P.y)] === 10 && !essB('frostfang')) {
    let k = 0;
    const first = itemAt(P.x, P.y);
    if (first && !isBlock(first)) pickup();
    while (!first && k < 8 && RUN.active) {
      const sx = P.x + dx,
        sy = P.y + dy;
      if (!inb(sx, sy) || fstyle[I(P.x, P.y)] !== 10) break;
      const j = I(sx, sy),
        al2 = allyAt(sx, sy);
      if (
        solid(j) ||
        tiles[j] === 3 ||
        tiles[j] === 4 ||
        monAt(sx, sy) ||
        (al2 && !canShare(al2)) ||
        isBlock(itemAt(sx, sy))
      )
        break;
      P.x = sx;
      P.y = sy;
      k++;
      const it = itemAt(sx, sy);
      pickup();
      const t2 = trapAt(sx, sy);
      if (t2) {
        springTrap(t2);
        break;
      }
      if (it) {
        addFloat(P.x, P.y, 'caught', '#c9bcc4');
        break;
      }
    }
    if (k) {
      if (!RUN.iceTold) {
        RUN.iceTold = 1;
        log('You slide across the ice until something stops you.', 'info', SEEN);
      }
    }
  }
  if (RUN.active && fstyle[I(P.x, P.y)] === 11) {
    if (!RUN.thornTold) {
      RUN.thornTold = 1;
      log('Thorns rake your legs. Step around them when you can.', 'bad', ONCE);
    }
    hurtP(Math.ceil((2 + Math.floor(RUN.floor / 6)) * (P.perks.sure ? 0.5 : 1)), 'thorns', 'dot');
  }
  if (RUN.active && fstyle[I(P.x, P.y)] === 9) RUN.mud = I(P.x, P.y);
  if (RUN.active) {
    pickup();
    if (tiles[I(P.x, P.y)] === 2 && canDescend())
      log(
        RUN.bossAlive
          ? 'The stairs are sealed while their guardian lives.'
          : RUN.lair
            ? `These stairs lead to ${nm({ t: RUN.lair })}, with no way back up. Press Space when you are ready.`
            : 'Stairs lead down. Press Space to descend.',
        'info'
      );
  }
  endTurn();
  return true;
}
function openSecret(x, y) {
  tiles[I(x, y)] = 1;
  snd('secret', null, null, { now: 1 });
  addBurst(x, y, '#c9bcc4', 16);
  shake(4);
  log('The cracked wall crumbles away. A hidden room!', 'gold');
  META.stats.secrets = (META.stats.secrets || 0) + 1;
  tallySet('secrets', META.stats.secrets);
  computeFOV();
  flow();
}
function springTrap(t) {
  if (t.own || (t.cd && RUN.turn < t.cd)) return;
  t.seen = 1;
  t.cd = RUN.turn + 2;
  cancelWalk();
  let d = 3 + Math.floor(RUN.floor * 0.8);
  if (P.perks.sure) d = Math.ceil(d / 2);
  snd('trap', t.x, t.y, { now: 1 });
  addBurst(t.x, t.y, '#d9dde6', 12);
  shake(6);
  log('Spikes burst from the floor!', 'bad', SEEN);
  hurtP(d, 'trap');
}
const trapSpot = () =>
  P.cls === 'rogue' || essB('rat')
    ? 1
    : Math.min(0.9, Math.max(0, 0.07 * (visP() - 4) - 0.02) + luckUp(LUCK_UP.trap));
function monTrap(m) {
  const t = trapAt(m.x, m.y);
  if (!t || (t.cd && RUN.turn < t.cd) || MON[m.t].erratic || MON[m.t].phase || MON[m.t].boss) return;
  if (t.own) {
    RUN.traps.splice(RUN.traps.indexOf(t), 1);
    if (vis[I(m.x, m.y)]) {
      addBurst(m.x, m.y, '#b3bac6', 8);
      log(`${cap(nm(m))} steps on your caltrops!`, 'good', SEEN);
    }
    damageMon(m, 3 + Math.floor(RUN.floor), false, 'thorn');
    if (!m.dead) stunMon(m, 1);
    return;
  }
  t.cd = RUN.turn + 3;
  const d = 4 + Math.floor(RUN.floor * 1.2);
  if (vis[I(m.x, m.y)]) {
    t.seen = 1;
    addBurst(m.x, m.y, '#b3bac6', 10);
    log(`${cap(nm(m))} steps on a spike trap!`, 'good', SEEN);
  }
  damageMon(m, d, false, 'blast');
}
const blustLeft = () => Math.max(1, (P.blustT | 0) - RUN.turn + 1);
function waitOrDescend() {
  if (!RUN || !RUN.active || P.dead || modal || aim) return;
  if (P.blust > 0 && !(tiles[I(P.x, P.y)] === 2 && canDescend())) {
    const n = blustLeft();
    say(`Bloodlust will not let you rest for ${n} more turn${n > 1 ? 's' : ''}.`);
    return;
  }
  if (P.spin > 0 && !(tiles[I(P.x, P.y)] === 2 && canDescend())) {
    say(`You are still spinning: ${P.spin} more turn${P.spin > 1 ? 's' : ''}. Move, walk into a foe, or press Rampage again to stop.`);
    return;
  }
  if (hasR('bell') && !(tiles[I(P.x, P.y)] === 2 && canDescend() && !RUN.bossAlive)) {
    say("The jester's bell will not let you stand still.");
    return;
  }
  if (tiles[I(P.x, P.y)] === 2 && canDescend()) {
    if ((RUN.fakes || []).indexOf(I(P.x, P.y)) >= 0) {
      fakeStair();
      endTurn();
      return;
    }
    if (RUN.bossAlive) {
      log('The stairs are sealed while their guardian lives.', 'info');
      endTurn();
      return;
    }
    descend();
    return;
  }
  tutEv('wait');
  RUN.braceT = RUN.turn + 1;
  if (RUN.mud >= 0 && RUN.mud === I(P.x, P.y)) {
    RUN.mud = -1;
    addFloat(P.x, P.y, 'free', '#c9a06a');
  }
  endTurn();
}
const GLY = ['Moon', 'Sun', 'Star', 'Eye'];
