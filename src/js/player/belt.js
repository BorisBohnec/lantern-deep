function useSlot(i) {
  if (!RUN || !RUN.active || P.dead || modal) return;
  if (i === 0) {
    usePack('potion');
    return;
  }
  beltClean();
  if (i > RUN.belt.length) return;
  const k = RUN.belt[i - 1];
  if (!k) {
    say('Empty belt slot. Bombs, knives, vials, draughts and scrolls you find go here.');
    return;
  }
  usePack(k);
}
// Dragging an item to another belt slot (1 is the first after the flask); two items trade places. Takes no turn.
function moveBelt(a, b) {
  if (!RUN || !RUN.active || P.dead || modal) return;
  beltClean();
  const B = RUN.belt;
  if (a === b || !(a >= 1 && b >= 1 && a <= B.length && b <= B.length) || !B[a - 1]) return;
  [B[a - 1], B[b - 1]] = [B[b - 1], B[a - 1]];
  if (aim && aim.item) aim.key = String(beltIdx(aim.item) + 2);
  saveRun();
  renderUI();
}
function usePack(k) {
  if (!RUN || !RUN.active || P.dead || modal || !PK[k]) return;
  cancelWalk();
  if (k === 'potion' && hasR('leech')) {
    say('The leech crown lets you drink nothing.');
    return;
  }
  if (!RUN.pack[k]) {
    log(`You have no ${PK[k].n.toLowerCase()}.`, 'info');
    return;
  }
  if (
    k === 'potion' &&
    hasR('mask') &&
    RUN.mons.some(m => !m.dead && cheb(m, P) === 1 && m.st !== 'statue')
  ) {
    log('The berserk mask will not let you drink with a foe next to you.', 'bad');
    return;
  }
  if (k === 'potion') tutEv('flask');
  if (BELT[k] && !BELT[k].aim) tutEv('belt');
  if (BELT[k] && BELT[k].aim) {
    if (aim) {
      if (aim.item === k) {
        confirmAim(aim.cur);
        return;
      }
      cancelAim();
    }
    const id = 'item_' + k,
      vt = targets(id);
    if (!vt.length) {
      say(k === 'bomb' ? 'No open spot in sight to throw at.' : `No foe in sight within ${BELT[k].r} tiles.`);
      return;
    }
    aim = { slot: 'i', item: k, key: String(beltIdx(k) + 2), id, valid: vt, cur: defaultTarget(id, vt) };
    showAimBar();
    renderUI();
    return;
  }
  if (k === 'frost') {
    const t = RUN.mons.filter(m => !m.dead && cheb(m, P) <= 2 && !isMini(m));
    if (!t.length) {
      say('No foe within 2 tiles to freeze. Guardians and the King cannot be frozen.');
      return;
    }
    fxStart();
    beat(useArt('frost'));
    FX.flash = { t: fxT(), c: '#71e3d6' };
    for (const m of t) {
      stunLook(m, 'ice');
      m.stun = Math.max(m.stun || 0, MON[m.t].boss ? 1 : 2);
      m.stunN = 1;
      m.sres = 0;
      m.awake = 1;
      addBurst(m.x, m.y, '#a8f0ff', 10);
      addFloat(m.x, m.y, 'frozen', '#a8f0ff');
    }
    log(
      `Frost bursts out of the vial. ${t.length} foe${t.length > 1 ? 's freeze' : ' freezes'} solid.`,
      'good'
    );
    spend(k);
    packSnd(k);
    beltClean();
    endTurn();
    return;
  }
  if (k === 'bark') {
    P.bark = 6;
    fxStart();
    beat(useArt('bark'));
    addBurst(P.x, P.y, '#8fbf5a', 12);
    log('Bark-hard skin spreads over you: half damage for 6 turns.', 'good', SEEN);
    spend(k);
    packSnd(k);
    beltClean();
    endTurn();
    return;
  }
  if (k === 'oil') {
    P.oil = 6;
    fxStart();
    beat(useArt('oil'));
    addBurst(P.x, P.y, '#ff9f5a', 10);
    log('You coat your weapon in fire oil: your next 6 hits burn.', 'good', SEEN);
    spend(k);
    packSnd(k);
    beltClean();
    endTurn();
    return;
  }
  if (k === 'horn') {
    P.horn = 6;
    fxStart();
    beat(useArt('horn'));
    shake(5);
    addBurst(P.x, P.y, '#f5d04a', 14);
    log('You sound the war horn: 40% more damage for 6 turns.', 'good', SEEN);
    spend(k);
    packSnd(k);
    beltClean();
    endTurn();
    return;
  }
  if (k === 'ether') {
    if (!(P.cds || []).some(c => c > 0) && !(usesCh() && P.charges < maxCh())) {
      say('Your abilities are all ready already.');
      return;
    }
    P.cds = [0, 0];
    fxStart();
    beat(useArt('ether'));
    if (usesCh()) P.charges = Math.min(maxCh(), (P.charges | 0) + 2);
    addBurst(P.x, P.y, '#71e3d6', 14);
    addFloat(P.x, P.y, 'recharged', '#71e3d6');
    log('The ether clears your head. Your abilities are ready.', 'good', SEEN);
    spend(k);
    packSnd(k);
    beltClean();
    endTurn();
    return;
  }
  if (k === 'caltrops') {
    const out = [];
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const x = P.x + dx,
          y = P.y + dy;
        if (!inb(x, y) || tiles[I(x, y)] !== 1 || trapAt(x, y) || isBlock(itemAt(x, y))) continue;
        out.push({ x, y, seen: 1, own: 1 });
      }
    const n = out.length;
    if (!n) {
      say('No open ground around you to scatter caltrops on.');
      return;
    }
    fxStart();
    beat(useArt('caltrops'));
    // They fly out as the hero turns, and lie there once they have landed.
    out.forEach((c, i) => {
      const t = fxT() + i * 22;
      FX.proj.push({ x0: P.x, y0: P.y, x1: c.x, y1: c.y, t, dur: 170, c: '#b3bac6', arc: 1 });
      c._at = t + 170;
      RUN.traps.push(c);
    });
    log(`You scatter caltrops on ${n} tile${n > 1 ? 's' : ''} around you.`, 'good', SEEN);
    spend(k);
    packSnd(k);
    beltClean();
    endTurn();
    return;
  }
  if (k === 'potion') {
    const sp = P.sub === 'soul' ? pets()[0] : null,
      sph = !!sp && sp.hp < sp.mhp;
    if (P.hp >= P.mhp && !P.poison && !P.burn && !sph) {
      log('You are already at full health.', 'info');
      return;
    }
    P.poison = 0;
    P.burn = 0;
    fxStart();
    beat(useArt('potion'));
    RUN.pots = (RUN.pots || 0) + 1;
    if (hasR('famine') && RUN.fast) {
      log('The starving sigil goes quiet: its attack is gone.', 'bad');
      RUN.fast = 0;
    }
    snd('flask');
    const fh = flaskHeal();
    healQuiet = 1;
    healP(fh);
    healQuiet = 0;
    let sg = 0;
    if (sph) {
      sg = Math.min(sp.mhp - sp.hp, Math.max(1, Math.round(fh * (P.perks.shared ? 1 : 0.5))));
      sp.hp += sg;
      addFloat(sp.x, sp.y, '+' + sg, '#5be0b1');
    }
    log(`You drink a healing flask.${sg ? ` Your ${petN(sp)} shares it: +${sg} health.` : ''}`, 'good', SEEN);
  } else if (k === 'flame') {
    const t = RUN.mons.filter(m => !m.dead && vis[I(m.x, m.y)]);
    if (!t.length && !RUN.items.some(o => o.k === 'keg' && !o.lit && vis[I(o.x, o.y)])) {
      log('There is nothing in sight to burn.', 'info');
      return;
    }
    const d = 9 + Math.round(RUN.floor * 2.4);
    fxStart();
    beat(useArt('flame'));
    log(`Flames roar through the room, scorching ${t.length} foe${t.length > 1 ? 's' : ''}.`, 'good', SEEN);
    shake(8);
    FX.flash = { t: fxT(), c: '#ff8a3d' };
    t.forEach(m => {
      addBurst(m.x, m.y, '#ff9f5a', 12);
      damageMon(m, d, false, 'fire');
      if (!m.dead) m.burn = Math.max(m.burn, 3);
    });
    for (const o of RUN.items.slice()) if (o.k === 'keg' && !o.lit && vis[I(o.x, o.y)]) lightKeg(o);
  } else if (k === 'blink') {
    const d = bfs(P.x, P.y),
      hunt = RUN.mons.filter(m => !m.dead && m.awake);
    let best = -1,
      bs = -1e9;
    for (let i = 0; i < d.length; i++) {
      if (d[i] < 5 || d[i] > 22 || tiles[i] !== 1) continue;
      const x = i % MW,
        y = (i - x) / MW;
      if (occupied(x, y) || itemAt(x, y) || trapAt(x, y)) continue;
      let sc = Math.min(d[i], 14) - R() * 3;
      for (const m of hunt) {
        const md = man(m, { x, y });
        if (md < 5) sc -= 30;
        else sc += Math.min(md, 10) * 0.4;
        if (los(m.x, m.y, x, y)) sc -= 8;
      }
      if (sc > bs) {
        bs = sc;
        best = i;
      }
    }
    fxStart();
    beat(useArt('blink'));
    if (best < 0) {
      log('The scroll fizzles: there is nowhere safe to go.', 'info');
    } else {
      const ox2 = P.x,
        oy2 = P.y;
      addBurst(P.x, P.y, '#4f8fe0', 16);
      P.x = best % MW;
      P.y = (best - P.x) / MW;
      // Gone only once the scroll has been read.
      slideTo(P, ox2, oy2, fxT(), 0);
      addBurst(P.x, P.y, '#4f8fe0', 16);
      let n = 0;
      for (const m of hunt) {
        // 8.8: bosses lose you too, all but Satan (and nothing does in the Arena).
        if (MON[m.t].boss && (m.t === 'satan' || RUN.mode === 'arena')) continue;
        m.ai = 'search';
        m.lkp = { x: ox2, y: oy2 };
        m.reached = 0;
        m.lost = 0;
        m.sp2 = null;
        m.chase = 0;
        n++;
      }
      log(
        n
          ? `You vanish. ${n} hunter${n > 1 ? 's lose' : ' loses'} track of you.`
          : 'You vanish and reappear somewhere quieter.',
        'good'
      );
    }
  } else {
    fxStart();
    beat(useArt('map'));
    mapFog(seen.slice());
    const hid = revealFloor();
    log(
      `The floor unfolds in your mind: stairs, ${RUN.traps.length} trap${RUN.traps.length === 1 ? '' : 's'}${hid ? ` and ${hid} hidden room${hid > 1 ? 's' : ''}` : ''}.`,
      'good'
    );
  }
  if (k === 'flame' || k === 'blink' || k === 'map') tallyAdd('scroll');
  spend(k);
  packSnd(k);
  beltClean();
  endTurn();
}
// A belt item is used up, unless the Scroll case saves it.
function spend(k) {
  if (k !== 'potion' && hasR('scrollc') && R() < 0.3 * relN('scrollc')) {
    addFloat(P.x, P.y - 0.4, 'kept', '#ffd166');
    log(`Your scroll case keeps the ${PK[k].n.toLowerCase()}: it is not used up.`, 'good');
  } else RUN.pack[k]--;
}
function useAimedItem(k, t) {
  if (!RUN.pack[k]) return false;
  fxStart();
  RUN.noise = 'fight';
  tutEv('belt');
  // It leaves the hand at the end of the swing.
  const windup = () => {
    beat(useArt(k, t.x, t.y));
    if (k === 'bomb') snd('fireball', null, null, { vol: 0.6, pitch: 1.3 });
    else snd('miss', null, null, { pitch: k === 'net' ? 0.8 : 1.2 });
  };
  if (k === 'bomb') {
    const d = 6 + Math.round(RUN.floor * 1.8);
    windup();
    FX.proj.push({ x0: P.x, y0: P.y, x1: t.x, y1: t.y, t: fxT(), dur: 260, pic: 'bomb', arc: 1 });
    beat(260);
    ring(t.x, t.y, '#ffb347', 1.5, { gnd: 1, w: 0.06 });
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const x = t.x + dx,
          y = t.y + dy;
        if (!inb(x, y) || solid(I(x, y))) continue;
        RUN.warn.push({
          x,
          y,
          t: RUN.turn + 1,
          d,
          src: 'your own bomb',
          poison: 0,
          burst: d + 2,
          boom: !dx && !dy ? 1 : 0,
          bomb: !dx && !dy ? 1 : 0,
          _at: fxT()
        });
      }
    log('The bomb lands with a hiss. It blows after your next move.', 'info', SEEN);
  } else if (k === 'net') {
    const m = monAt(t.x, t.y);
    if (!m) return false;
    if (isMini(m)) {
      say(`A net cannot hold ${nm(m)}.${m.ws == null ? '' : ' Only a blow on the glowing side stuns it.'}`);
      return false;
    }
    windup();
    FX.proj.push({ x0: P.x, y0: P.y, x1: m.x, y1: m.y, t: fxT(), dur: 200, pic: 'net', arc: 1 });
    beat(200);
    snd('snare', m.x, m.y, { vol: 0.7, pitch: 1.2 });
    ringIn(m.x, m.y, '#e9d6a4', 1);
    hitReact(m, null, 0.6);
    lookAt(m);
    m.awake = 1;
    if (MON[m.t].rooted || m.inv) {
      log(`The net does nothing to ${nm(m)}.`, 'info');
    } else {
      m.sres = 0;
      stunLook(m, 'net');
      m.stun = Math.max(m.stun || 0, MON[m.t].boss ? 1 : 3);
      m.stunN = 1;
      m.sres = MON[m.t].boss ? 8 : 0;
      addFloat(m.x, m.y, 'netted', '#e9d6a4');
      log(`The net tangles ${nm(m)}.`, 'good', SEEN);
    }
  } else if (k === 'knives') {
    const m = monAt(t.x, t.y);
    if (!m) return false;
    windup();
    FX.proj.push({ x0: P.x, y0: P.y, x1: m.x, y1: m.y, t: fxT(), dur: 150, pic: 'knife' });
    beat(150);
    lookAt(m);
    const kc = P.cls === 'rogue' && (P.smoke > 0 || m.stun > 0 || !m.awake);
    if (kc) P.smoke = 0;
    const d = Math.max(
      1,
      Math.round(atkP() * 1.5 * (1 + 0.25 * relN('quiver')) * dmgMul(m) * (kc ? critMul() : 1)) -
        Math.floor((m.def || 0) / 2)
    );
    m.awake = 1;
    log(kc ? `Your knife finds a weak spot in ${nm(m)}!` : `Your knife strikes ${nm(m)}.`, 'good', SEEN);
    damageMon(m, d, kc, 'knife');
    if (!m.dead) afterHit(m, d);
  }
  spend(k);
  beltClean();
  endTurn();
  return true;
}
// The scroll of mapping and the merchant's floor map: the floor, the stairs, traps and hidden rooms.
function revealFloor() {
  revealMap();
  for (const t of RUN.traps) t.seen = 1;
  for (let i = 0; i < tiles.length; i++) if (tiles[i] === 5 || tiles[i] === 2) seen[i] = 1;
  return tiles.filter(v => v === 5).length;
}
// The Cartographer's map (11.2): the insides of hidden rooms too.
function revealAll() {
  revealFloor();
  for (let i = 0; i < tiles.length; i++)
    if (tiles[i])
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const x = (i % MW) + dx,
            y = Math.floor(i / MW) + dy;
          if (inb(x, y)) seen[I(x, y)] = 1;
        }
}
// The merchant's floor map (8.8). It also shows how a hidden room's cracked wall can be pushed in by
// hand on this floor (RUN.mapF); the card says no more than "A map of this floor."
function floorMap() {
  revealFloor();
  RUN.mapF = RUN.floor;
  P._reads = 1;
  computeFOV();
  log('You unfold the map. The whole floor lies before you.', 'good', SEEN);
}
