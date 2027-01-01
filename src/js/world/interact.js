function itemName(o) {
  if (o.k === 'bonewall') return 'A wall of bone. Two blows break it, or one blast. It crumbles by itself after a while.';
  if (o.k === 'hfire') return RUN.stops.fire ? 'The furnace is cold.' : "Satan's furnace. Walk into it to put it out: his fire then does half damage in the last fight.";
  if (o.k === 'hchain') return RUN.stops.chain ? 'The chain lies across the gate.' : 'The great chain. Walk into it to drop it across the gate: his charges then open it half as far.';
  if (o.k === 'ganvil') return 'A great anvil. Nothing you have can move it, but a charging Tyrant would break on it.';
  if (o.k === 'cage')
    return `A hanging cage. The ${CLASSES[o.cls].n} inside rattles the bars. Defeat the Undead King to free a prisoner.`;
  if (o.k === 'tomb') return 'A burning tomb. Every few turns it erupts and scorches the tiles around it.';
  if (o.k === 'brazier')
    return 'The Seal of Wrath: a brazier of black iron. Blast it: push a keg against it, or throw a bomb.';
  if (o.k === 'peddler')
    return 'A hooded peddler. Sells cursed relics: big gains, real costs. Walk into him to trade.';
  if (o.k === 'crate')
    return (
      (o.loot ? 'Something rattles inside. ' : '') +
      (o.sp
        ? 'A heavy crate. Walk into it to push it onto a pressure plate. Stuck? The blue rune puts every crate back.'
        : 'A wooden crate. Walk into it to push it. Push it into lava to make a bridge, onto a spike trap or a vent to jam it, or into a monster to slam it. Shove it into a wall twice to smash it open.')
    );
  if (o.k === 'keg')
    return o.lit
      ? 'The fuse is burning! It blows up after your next move. Get clear.'
      : 'A keg of blasting powder. Walk into it to push it. If it cannot move (a wall, or a monster behind it), you light the fuse: it explodes after your next move and hurts everything around it, you included. Fire and blasts set it off too.';
  if (o.k === 'boulder') return 'A heavy boulder. Walk into it to push it one tile.';
  if (o.k === 'lamp')
    return `A lantern, ${o.on ? 'lit' : 'dark'}. Walk into it to change it and the ones right beside it. Light them all.`;
  if (o.k === 'mirror') return 'A mirror on a stand. Walk into it to turn it.';
  if (o.k === 'beamer') return 'A lamp behind a lens. Its light goes straight on until a mirror turns it.';
  if (o.k === 'icerock') return 'A frozen rock. It stops you when you slide against it.';
  if (o.k === 'prism') return 'A dull crystal. Lead the light to it to open the barred corner.';
  if (o.k === 'liar') {
    const sp = spById(o.sp);
    return `A whispering chest. ${sp ? `It says: "${lieText(sp.say[o.li], o.li)}" ` : ''}Walk into it to hear all three.`;
  }
  if (o.k === 'tablet') {
    const sp = (RUN.special || []).find(q => q.id === o.sp);
    return sp
      ? `A stone tablet. It reads: ${sp.order.map((g, i) => (i ? (i === sp.order.length - 1 ? 'last the ' : 'then the ') : 'first the ') + GLY[g]).join(', ')}.`
      : 'A stone tablet.';
  }
  if (o.k === 'potion') return 'A healing flask. Heals about a third of your health.';
  if (BELT[o.k])
    return `${o.n > 1 ? o.n + ' ' : ''}${BELT[o.k].n}${o.n > 1 && o.k === 'knives' ? '' : ''}. ${BELT[o.k].d}`;
  if (o.k === 'gold') return `${o.v + (o.back | 0)} gold.`;
  if (o.k === 'weapon') return `${WN[o.v]}, +${o.v} attack.`;
  if (o.k === 'armor') return `${AN[o.v]}, +${o.v} defense.`;
  if (o.k === 'forge')
    return o.broke
      ? `A cracked anvil.${RUN.akit ? ' Your repair kit can mend it.' : ''}`
      : o.used
        ? `A cold anvil: its work is done.${RUN.akit ? ' Your repair kit can mend it.' : ''}`
        : 'An anvil, still glowing. Strike your weapon or armour: each success adds +1 and you may strike again, but a failed strike breaks it and undoes its work.';
  if (o.k === 'relic') {
    const r = RL[o.id];
    return r ? `Relic: ${r.n}. ${r.d}` : 'A relic.';
  }
  if (o.k === 'key') return 'An iron key. It opens the locked chest on this floor.';
  if (o.k === 'chest') return 'A chest. Walk into it to open it.';
  if (o.k === 'lockchest') return 'A locked chest. It holds a relic. Find the key on this floor.';
  if (o.k === 'altar') {
    if (o.used) return 'A cold altar.';
    const r = canGain(o.relic) && RL[o.relic],
      n = o.kind === 'blood' ? 'A blood altar' : 'A golden altar';
    return r && !r.purse
      ? `${n}. It offers ${r.n}: ${r.d} Walk into it to see the price.`
      : `${n}. Walk into it to see what it offers.`;
  }
  if (o.k === 'fountain') return o.dry ? 'A dry fountain.' : 'A healing fountain. Walk into it to drink.';
  if (o.k === 'merchant') return 'A wandering merchant. Walk into her to trade.';
  if (o.k === 'shrine')
    return o.used
      ? 'An altar of fortune. Its bowl is full.'
      : 'An altar of fortune. Walk into it to make an offering for luck.';
  return '';
}
// Gold given in place of a relic: a purse, or a relic you can no longer take another copy of.
function relicGold(t, why) {
  const g = purseGold(t);
  P.gold += g;
  addFloat(P.x, P.y, `+${g} gold`, '#f0c548');
  log(why ? `${why} You take ${g} gold instead.` : `A purse of gold: ${g}.`, 'gold', why ? 0 : SEEN);
}
// Sound and sparks for a relic you just got.
function relicFanfare(id) {
  const r = RL[id];
  snd(r.tier === 'l' ? 'legendary' : 'relic', null, null, { now: 1 });
  if (r.tier === 'l') {
    FX.flash = { t: fxT(), c: TIER.l.col };
    banner('LEGENDARY', r.n, TIER.l.col);
  }
  addFloat(P.x, P.y, r.n, '#ffd9a8');
  addBurst(P.x, P.y, '#f5d04a', 14);
}
function gainRelic(id, quiet) {
  const r = RL[id];
  if (!r) return;
  if (r.purse) return relicGold(r.tier);
  if (!canGain(id)) return relicGold(r.tier, `You cannot carry another ${r.n}.`);
  RUN.relics.push(id);
  if (id === 'kinship')
    for (const a of RUN.allies || [])
      if (a.dead) continue;
      else if (a.pet) petRestat(a);
      else {
        const g = Math.round(a.mhp * 0.3);
        a.mhp += g;
        a.hp += g;
      }
  if (id === 'dragon') {
    P.hp += gainMhp(30);
    P.burn = 0;
  }
  if (id === 'bpact') loseMhpPct(0.25);
  if (id === 'leech') {
    const n = RUN.pack.potion | 0;
    RUN.pack.potion = 0;
    if (n) leechFlask(n);
  }
  if (id === 'famine') RUN.fast = 0;
  if (id === 'candle' && RUN.fT == null) RUN.fT = RUN.turn;
  if (id === 'glass') loseMhpPct(0.25);
  if (id === 'hourglass' && usesCh()) P.charges += 2;
  if (id === 'aegis') P.aegis = 1;
  if (RUN.mons && RUN.mons.length) computeFOV();
  if (!quiet) relicFanfare(id);
  const n = relN(id);
  log(`Relic: ${r.n}${n > 1 ? ` (${n} copies)` : ''}. ${r.d}`, 'gold');
  tallySet('relics', RUN.relics.length);
}
function take(o) {
  if (o.k === 'gold') {
    const v =
      (o.back | 0) +
      Math.round(
        o.v *
          (P.perks.scav ? 1.5 : 1) *
          (hasR('gchain') ? 1.75 : 1) *
          (hasR('crown') ? 1.4 : 1)
      );
    P.gold += v;
    snd('gold', null, null, { now: 1 });
    addFloat(P.x, P.y, `+${v} gold`, '#f0c548');
    if (hasR('tooth')) healP(relN('tooth'));
    return true;
  }
  if (o.k === 'relic') {
    gainRelic(o.id);
    if (o.vault) wakeVault(o.vault);
    return true;
  }
  if (o.k === 'key') {
    P.keys = (P.keys || 0) + 1;
    snd('pickup', null, null, { now: 1, pitch: 1.2 });
    log('You pick up an iron key. A locked chest waits somewhere on this floor.', 'gold');
    return true;
  }
  if (o.k === 'potion') {
    if (leechFlask(1)) {
      snd('pickup', null, null, { now: 1 });
      return true;
    }
    if ((RUN.pack.potion | 0) >= potCap()) {
      log('You cannot carry more healing flasks.', 'info');
      return false;
    }
    RUN.pack.potion++;
    snd('pickup', null, null, { now: 1 });
    log('You pick up a healing flask.', '', SEEN);
    return true;
  }
  if (BELT[o.k]) {
    const n = o.n || BELT[o.k].pick || 1,
      got = beltAdd(o.k, n);
    if (got > 0) {
      snd('pickup', null, null, { now: 1 });
      log(`You pick up ${got > 1 ? got + ' ' : 'a '}${BELT[o.k].n.toLowerCase()}.`, '', SEEN);
      if (got < n) {
        o.n = n - got;
        return false;
      }
      return true;
    }
    if (beltIdx(o.k) >= 0) {
      log(`You cannot carry more ${BELT[o.k].n.toLowerCase()}.`, 'info');
      return false;
    }
    if (o.left && RUN.turn - o.left < 20) {
      toast('Your belt is full. Step back on it later to swap.');
      return false;
    }
    o.left = RUN.turn;
    openSwap(o);
    return false;
  }
  if (o.k === 'weapon' || o.k === 'armor') {
    const w = o.k === 'weapon',
      cur = w ? P.weapon : P.armor,
      names = w ? WN : AN;
    snd(o.v > cur ? 'pickup' : 'gold', null, null, { now: 1, pitch: o.v > cur ? 0.8 : 1 });
    if (o.v > cur) {
      if (w) P.weapon = o.v;
      else P.armor = o.v;
      log(`You equip a ${names[o.v].toLowerCase()} (+${o.v} ${w ? 'attack' : 'defense'}).`, 'good');
    } else {
      const g = o.v * 8;
      P.gold += g;
      log(`A ${names[o.v].toLowerCase()}, no better than yours. Sold for ${g} gold.`, 'gold');
    }
    return true;
  }
  return false;
}
function pickup() {
  const o = itemAt(P.x, P.y);
  if (!o || isBlock(o)) return;
  if (take(o)) RUN.items.splice(RUN.items.indexOf(o), 1);
}
function removeItem(o) {
  const k = RUN.items.indexOf(o);
  if (k >= 0) RUN.items.splice(k, 1);
}
function smashObj(o, noLoot) {
  removeItem(o);
  snd('hit', o.x, o.y, { pitch: 0.75, vol: 0.8 });
  addBurst(o.x, o.y, '#b07a4a', 12);
  if (o.sp || (noLoot && !o.loot)) return;
  // Scavenger (8.8): every crate holds a reward: gold, a flask or a belt item.
  const l =
    o.loot ||
    (P.perks.scav ? (R() < 0.5 ? 'gold' : R() < 0.25 ? 'potion' : randBelt()) : R() < 0.3 ? 'gold' : null);
  if (!l) return;
  if (l === 'gold') RUN.items.push({ k: 'gold', x: o.x, y: o.y, v: goldFor(ri(8, 16) + RUN.floor * 2) });
  else if (l === 'potion') RUN.items.push({ k: 'potion', x: o.x, y: o.y });
  else RUN.items.push({ k: l, x: o.x, y: o.y, n: BELT[l].pick || 1 });
  if (vis[I(o.x, o.y)])
    log(l === 'gold' ? 'Coins spill out of the crate.' : 'Something spills out of the crate.', 'gold', SEEN);
}
function lightKeg(o) {
  if (o.lit) return;
  o.lit = 1;
  const tt = monPhase ? RUN.turn : RUN.turn + 1,
    d = 5 + Math.round(RUN.floor * 1.5);
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const x = o.x + dx,
        y = o.y + dy;
      if (!inb(x, y) || solid(I(x, y))) continue;
      RUN.warn.push({
        x,
        y,
        t: tt,
        d,
        src: 'a powder keg',
        poison: 0,
        burst: d + 2,
        keg: !dx && !dy ? 1 : 0
      });
    }
  addFloat(o.x, o.y, 'hiss!', '#ffd166');
  if (vis[I(o.x, o.y)]) log('The fuse hisses! The keg blows after your next move.', 'bad');
  cancelWalk();
}
function checkPlates() {
  for (const sp of RUN.special || []) {
    if (sp.k !== 'plates' || sp.done) continue;
    if (
      sp.plates.every(q => {
        const it = itemAt(q.x, q.y);
        return it && (it.k === 'crate' || it.k === 'keg' || it.k === 'boulder');
      })
    )
      openVault(sp, 'Both plates sink with a heavy clunk. The bars slide open.');
  }
}
function pushObj(o, dx, dy) {
  if (o.spear) {
    pullSpear(o, dx, dy);
    return;
  }
  tutEv('push');
  const bx = o.x + dx,
    by = o.y + dy,
    sp = o.sp ? (RUN.special || []).find(q => q.id === o.sp) : null,
    inRoom = !sp || (bx >= sp.x && by >= sp.y && bx < sp.x + sp.w && by < sp.y + sp.h);
  if (o.k === 'keg' && o.lit) {
    bump(P, dx, dy);
    log('The fuse is burning. Get away from it!', 'bad');
    return;
  }
  const m = inb(bx, by) ? monAt(bx, by) : null;
  if (m && !m.dead) {
    shoveFx(dx, dy);
    beat(FXC.lunge);
    if (o.k === 'keg') {
      lightKeg(o);
      log(`You jam the keg against ${nm(m)} and light the fuse!`, 'good', SEEN);
      endTurn();
      return;
    }
    const d = 3 + RUN.floor;
    log(`The crate slams into ${nm(m)} and bursts apart!`, 'good', SEEN);
    // It is driven into the foe first.
    const t0 = fxT();
    beat(90);
    goneFx(o, { jolt: [dx, dy], t0 });
    smashObj(o, true);
    damageMon(m, d, false, 'slam');
    if (!m.dead) stunMon(m, 1);
    endTurn();
    return;
  }
  const t = inb(bx, by) ? tiles[I(bx, by)] : 0;
  if (!inRoom || !(t === 1 || t === 3 || t === 4) || occupied(bx, by) || isBlock(itemAt(bx, by))) {
    shoveFx(dx, dy);
    beat(FXC.lunge);
    if (o.k === 'keg') {
      lightKeg(o);
      log('The keg will not budge, so you light the fuse. Run!', 'bad');
      endTurn();
      return;
    }
    o.cr = (o.cr || 0) + 1;
    if (o.cr >= 2) {
      goneFx(o);
      smashObj(o);
      log('You smash the stuck crate to splinters.', 'info', SEEN);
    } else {
      addFloat(o.x, o.y, 'crack', '#c9a27a');
      log('The crate will not budge that way. Hit it once more to smash it.', 'info');
    }
    endTurn();
    return;
  }
  const ox0 = o.x,
    oy0 = o.y;
  o.x = bx;
  o.y = by;
  o.cr = 0;
  const px0 = P.x,
    py0 = P.y;
  P.x = ox0;
  P.y = oy0;
  // What comes of it waits until the thing has got there.
  beat(pushFx(o, px0, py0));
  pickup();
  addBurst(bx, by, '#9a8676', 4);
  if (t === 3) {
    if (o.k === 'crate') {
      tiles[I(bx, by)] = 1;
      fstyle[I(bx, by)] = 8;
      removeItem(o);
      P._push.o = pushedGone(o, { sink: 420, lava: I(bx, by) });
      addBurst(bx, by, '#ff8a3d', 16);
      log('The crate sinks into the lava and the crust cools hard. A bridge!', 'good', SEEN);
      flow();
    } else {
      log('The keg rolls into the lava. Run!', 'bad');
      lightKeg(o);
    }
  } else {
    const tr = trapAt(bx, by);
    if (tr && o.k === 'crate') {
      RUN.traps.splice(RUN.traps.indexOf(tr), 1);
      if (tr.seen) goneFx({ k: tr.own ? 'caltropsOut' : 'trap', x: bx, y: by });
      P._push.o = pushedGone(o);
      smashObj(o, true);
      log('The crate crushes the spike trap flat.', 'good');
    } else {
      // Only a crate jams a flame vent; a keg rolls over it and the vent keeps working (and lights the
      // keg if it fires while the keg sits there).
      const vs =
        o.k === 'crate' && (RUN.special || []).find(q => q.k === 'vent' && q.vents.indexOf(I(bx, by)) >= 0);
      if (vs) {
        vs.vents.splice(vs.vents.indexOf(I(bx, by)), 1);
        fstyle[I(bx, by)] = 0;
        log('The crate jams the vent shut.', 'good', SEEN);
      } else log(`You push the ${o.k === 'keg' ? 'keg' : 'crate'}.`, 'info', SEEN);
    }
  }
  checkPlates();
  endTurn();
}
function openVault(sp, msg) {
  if (sp.seal) {
    sp.done = 1;
    breakSeal(
      sp.seal,
      sp.k === 'runes' ? 'All four runes blaze at once.' : 'Both plates sink with a deep clunk.'
    );
    return;
  }
  for (const i of sp.bars) if (tiles[i] === 6) tiles[i] = 1;
  sp.done = 1;
  flow();
  snd('secret', null, null, { now: 1 });
  shake(5);
  addBurst(sp.cx, sp.cy, '#ffd166', 18);
  log(msg, 'gold');
}
function interact(o, dx, dy) {
  if (o.k === 'bonewall') return hitWall(o, dx, dy);
  if (o.k === 'hfire' || o.k === 'hchain') return useStop(o, dx, dy);
  if (o.k === 'tomb' || o.k === 'ganvil' || o.k === 'brazier' || o.k === 'cage') {
    bump(P, dx, dy);
    log(itemName(o), 'info');
    return;
  }
  if (o.k === 'peddler') {
    bump(P, dx, dy);
    openPeddler(o);
    return;
  }
  if (o.k === 'crate' || o.k === 'keg') {
    pushObj(o, dx, dy);
    return;
  }
  if (o.k === 'lamp') return touchLamp(o, dx, dy);
  if (o.k === 'mirror') return turnMirror(o, dx, dy);
  if (o.k === 'beamer' || o.k === 'prism' || o.k === 'icerock') {
    bump(P, dx, dy);
    log(itemName(o), 'info');
    return;
  }
  if (o.k === 'liar') {
    bump(P, dx, dy);
    askLiar(o);
    return;
  }
  if (o.k === 'tablet') {
    bump(P, dx, dy);
    log(itemName(o), 'info');
    const sp = (RUN.special || []).find(q => q.id === o.sp);
    openModal(
      'tablet',
      `<h2>Stone tablet</h2><p>${itemName(o)}</p>${sp ? `<div class="glyphs">${sp.order.map((g, i) => `<span><b>${i + 1}.</b> ${GLY[g]}</span>`).join('')}</div>` : ''}<p class="mute small">Step on the runes in this order. A wrong step stings and resets them.</p><div class="foot"><button type="button" class="go" data-close>Got it</button></div>`
    );
    return;
  }
  if (o.k === 'boulder') {
    const bx = o.x + dx,
      by = o.y + dy;
    const bsp = (RUN.special || []).find(q => q.id === o.sp);
    if (
      !inb(bx, by) ||
      tiles[I(bx, by)] !== 1 ||
      occupied(bx, by) ||
      isBlock(itemAt(bx, by)) ||
      trapAt(bx, by) ||
      (bsp && (bx < bsp.x || by < bsp.y || bx >= bsp.x + bsp.w || by >= bsp.y + bsp.h))
    ) {
      shoveFx(dx, dy);
      log('The boulder will not budge that way.', 'info');
      return;
    }
    o.x = bx;
    o.y = by;
    P.x += dx;
    P.y += dy;
    faceDir(P, dx, dy);
    beat(pushFx(o, P.x - dx, P.y - dy));
    addBurst(bx, by, '#b3bac6', 5);
    const sp = (RUN.special || []).find(q => q.id === o.sp);
    if (sp && !sp.done && bx === sp.plate.x && by === sp.plate.y)
      openVault(sp, 'The boulder settles on the plate with a deep clunk. The bars slide open.');
    else {
      log('You heave the boulder along.', 'info', SEEN);
      checkPlates();
    }
    endTurn();
    return;
  }
  bump(P, dx, dy);
  if (o.k === 'forge') {
    // Anvil repair kit (8.8): a cracked or cold anvil works again, from scratch.
    if ((o.broke || o.used) && RUN.akit > 0) {
      RUN.akit--;
      o.broke = 0;
      o.used = 0;
      o.n = 0;
      o.item = null;
      o.start = null;
      snd('stance', o.x, o.y, { now: 1 });
      addBurst(o.x, o.y, '#ffb347', 14);
      log(
        `You mend the anvil with your repair kit. It glows again.${RUN.akit ? ` (${RUN.akit} kit${RUN.akit > 1 ? 's' : ''} left)` : ''}`,
        'good'
      );
      saveRun();
    }
    if (!o.broke && !o.used) openForge(o);
    else log(o.broke ? 'The anvil is cracked.' : 'The anvil has gone cold.', 'info');
    return;
  }
  if (o.k === 'merchant') {
    openShop(o);
    return;
  }
  if (o.k === 'shrine') {
    openShrine(o);
    return;
  }
  if (o.k === 'altar') {
    if (o.used) {
      log('The altar is cold.', 'info');
      return;
    }
    openAltar(o);
    return;
  }
  if (o.k === 'fountain') {
    if (o.dry) {
      log('The fountain is dry.', 'info');
      return;
    }
    o.dry = 1;
    snd('flask', null, null, { now: 1 });
    P.poison = 0;
    P.burn = 0;
    healP(P.mhp);
    if (usesCh()) P.charges = maxCh();
    log(
      P.cls === 'pyro'
        ? 'You drink deep. Fully healed, fire rekindled.'
        : 'You drink deep from the fountain. Fully healed.',
      'good'
    );
    endTurn();
    return;
  }
  if (o.k === 'lockchest') {
    if (!P.keys) {
      snd('denied', null, null, { now: 1 });
      log('Locked tight. The key is somewhere on this floor.', 'info');
      return;
    }
    P.keys--;
    RUN.items.splice(RUN.items.indexOf(o), 1);
    snd('chest', null, null, { now: 1 });
    addBurst(o.x, o.y, '#f5d04a', 20);
    const g = goldFor(20 + RUN.floor * 4);
    P.gold += g;
    log(`The lock gives. Inside: ${g} gold.`, 'gold');
    const id = offerRelics(1)[0];
    if (id) gainRelic(id);
    else {
      const b = 30 + RUN.floor * 6;
      P.gold += b;
      log(`No relic left for you, so ${b} more gold.`, 'gold');
    }
    endTurn();
    return;
  }
  if (o.k === 'chest' && o.mimic) {
    RUN.items.splice(RUN.items.indexOf(o), 1);
    const mm = addMon('mimic', o.x, o.y, 1);
    snd('trap', o.x, o.y, { now: 1, pitch: 0.7 });
    if (mm) monSnd(mm, 'alert', { now: 1, at: 0.1, force: 1 });
    mm.mhp = mm.hp = Math.round(mm.hp * 1.2);
    addBurst(o.x, o.y, '#d8433a', 16);
    shake(6);
    log('The chest grows teeth! A mimic!', 'bad');
    endTurn();
    return;
  }
  if (o.k === 'chest') {
    RUN.items.splice(RUN.items.indexOf(o), 1);
    snd('chest', null, null, { now: 1 });
    sfxLast.pickup = sfxLast.gold = performance.now();
    addBurst(o.x, o.y, '#f0c548', 14);
    // A puzzle's chest with a relic in it.
    if (o.rid) {
      gainRelic(o.rid);
      endTurn();
      return;
    }
    // Gold bonuses count for everything in the chest (9.9).
    const mul =
        (P.perks.scav ? 1.5 : 1) *
        (hasR('gchain') ? 1.75 : 1) *
        (hasR('crown') ? 1.4 : 1),
      g0 = goldFor(ri(6, 12) + RUN.floor * 2),
      g = Math.round(g0 * mul);
    P.gold += g;
    const r = R();
    log(`The chest holds ${g} gold.`, 'gold', SEEN);
    if (r < 0.55) {
      const b = Math.round(g0 * 0.75 * mul);
      P.gold += b;
      log(`Under it, a purse of ${b} gold.`, 'gold', SEEN);
    } else if (r < 0.97) {
      if (!barrenCut()) take({ k: 'potion' });
      giveItem(randBelt(), 0, o.x, o.y);
    } else {
      const id = offerRelics(1)[0];
      if (id) gainRelic(id);
      else take({ k: 'potion' });
    }
    endTurn();
  }
}
