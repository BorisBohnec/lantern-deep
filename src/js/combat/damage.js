/* ---------- combat ---------- */
// z sizes the text: crits and heavy blows show bigger numbers (7.6).
function addFloat(x, y, s, c, z) {
  if (!show[I(x, y)] && !(x === P.x && y === P.y)) return;
  const t = fxT(),
    n = FX.float.filter(f => f.x === x && f.y0 === y && Math.abs(t - f.t) < 350).length;
  FX.float.push({ x, y0: y, y: y - n * 0.38, s, c, t, z: z || 1 });
}
function addBurst(x, y, c, n) {
  if (!show[I(x, y)]) return;
  for (let i = 0; i < n; i++) {
    const a = RC() * 6.28,
      v = 1.5 + RC() * 3;
    FX.parts.push({
      x: x + 0.5,
      y: y + 0.5,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 1.5,
      c,
      t: fxT(),
      life: 400 + RC() * 450
    });
  }
}
function bump(e, dx, dy) {
  startBump(e, dx, dy);
  faceDir(e, dx, dy);
  // The hero's own moves are started where they are used (artAnim).
  if (e !== P) monAnim(e, 'attack');
}
// Guard meter: damage you avoid from real enemy attacks (dodged, blocked by defense, soaked by Aegis,
// Brace and the like) fills it by half its amount (9.4, was all of it). Full, your next hit adds the
// meter as a Riposte. whole: count n in full (a boss break).
const guardCap = () => TUNE('guardCap') ?? 20;
const guardFill = () => TUNE('guardFill') ?? 0.5;
function addGuard(n, whole) {
  if (!RUN || !RUN.active || !P || P.dead || !(n > 0)) return;
  P.fightT = RUN.turn;
  const cap = guardCap(),
    was = P.guard || 0;
  if (was >= cap) return;
  P.guard = Math.min(cap, was + n * (whole ? 1 : guardFill()) * (1 + 0.25 * relN('gambeson')));
  const got = Math.floor(P.guard) - Math.floor(was);
  if (got > 0) addFloat(P.x + 0.35, P.y - 0.55, `+${got} guard`, '#8fb6ff');
  if (P.guard >= cap) {
    snd('guardFull');
    addBurst(P.x, P.y, '#ffd166', 12);
    addFloat(P.x, P.y - 0.9, 'Riposte ready', '#ffd166');
    log('Your guard is full: your next hit is a Riposte.', 'good', SEEN);
  }
}
// Leaves a corpse. Two never share a tile: the stronger keeps it and the weaker slides to the nearest
// free tile in sight (lost if there is none). Past 12 on a floor, the weakest goes.
const corpseV = c => {
  const s = thrallStats(c);
  return s.hp + s.atk * 4;
};
function dropCorpse(c) {
  const L = (RUN.corpses = RUN.corpses || []),
    k = L.findIndex(q => q.x === c.x && q.y === c.y);
  if (k < 0) L.push(c);
  else {
    let low = c;
    if (corpseV(c) >= corpseV(L[k])) {
      low = L[k];
      L[k] = c;
    }
    const spot = [];
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const x = c.x + dx,
          y = c.y + dy;
        if (
          inb(x, y) &&
          tiles[I(x, y)] === 1 &&
          !L.some(q => q.x === x && q.y === y) &&
          !occupied(x, y) &&
          !isBlock(itemAt(x, y)) &&
          los(c.x, c.y, x, y)
        )
          spot.push({ x, y });
      }
    spot.sort((a, b) => man(a, c) - man(b, c));
    if (spot.length) L.push(Object.assign({}, low, spot[0]));
  }
  if (L.length > 12) L.splice(L.indexOf(L.reduce((a, b) => (corpseV(b) < corpseV(a) ? b : a))), 1);
}
function healP(n) {
  if (!P || P.dead) return 0;
  const b = P.hp;
  P.hp = Math.min(P.mhp, P.hp + n);
  const g = P.hp - b;
  if (g > 0) addFloat(P.x, P.y, '+' + g, '#5be0b1', g >= P.mhp * 0.2 ? 1.2 : 1);
  if (g >= Math.max(3, P.mhp * 0.1) && !healQuiet) snd('heal');
  if (g >= Math.max(3, P.mhp * 0.1)) motes(P.x, P.y, '#5be0b1', Math.min(14, 4 + g));
  return g;
}
function causeOf(src) {
  if (typeof src === 'string')
    return (
      {
        poison: 'Poison took you',
        fire: 'Burned to ash',
        lava: 'Lost to the lava',
        blast: 'Caught in a blast',
        thorns: 'Cut down by thorns',
        trap: 'Impaled by a spike trap',
        flamevent: 'Burned by a flame vent'
      }[src] || `Slain by ${src}`
    );
  return `Slain by ${nm(src)}`;
}
// Being hurt this turn: +1 rage (once a turn).
// Turns the Riposte meter waits, out of a fight, before it drains.
const guardIdle = () => TUNE('guardIdle') ?? 10;
function rageHurt() {
  P.rageAct = RUN.turn;
  if (P.rageGain !== RUN.turn && (P.rage | 0) < rageCap()) {
    P.rage = (P.rage | 0) + 1;
    P.rageGain = RUN.turn;
    addFloat(P.x, P.y, 'rage ' + P.rage, '#ff6b4a');
  }
}
// Returns the health it cost, or nothing if the blow was stopped.
function hurtP(d, src, kind) {
  if (!RUN.active || P.dead) return;
  if (kind !== 'dot' || P.hp - d <= P.mhp * 0.35) hitStopsWalk();
  const hp0 = P.hp;
  const real = kind !== 'dot' && msOk(src);
  if (real) P.fightT = RUN.turn;
  if (kind !== 'dot' && P.perks.sblock && typeof src === 'object' && src && R() < 0.2) {
    snd('block');
    addFloat(P.x, P.y, 'block!', '#c9ccd6');
    addBurst(P.x, P.y, '#c9ccd6', 8);
    addGuard(d);
    return;
  }
  if (kind !== 'dot') {
    if (hasR('aegis') && P.aegis) {
      P.aegis = 0;
      P.aegisT = relN('aegis') >= 2 ? 7 : 10;
      snd('block');
      addFloat(P.x, P.y, 'blocked', '#5aa0ff');
      if (real) addGuard(d);
      return;
    }
    if (hasR('stone')) {
      if (real && d > 0) addGuard(1);
      d = Math.max(0, d - 1);
    }
  }
  if (d <= 0) {
    if (kind !== 'dot') snd('block');
    addFloat(P.x, P.y, '0', '#c9bcc4');
    return;
  }
  if (kind !== 'greedy') d = Math.max(d, Math.round(d * hurtMul()));
  if (P.bark > 0) {
    const h = Math.max(1, Math.ceil(d / 2));
    if (real) addGuard(d - h);
    d = h;
  }
  if (real && P.nblock > 0) {
    d = noteBlock(d, src);
    if (!d) return;
  }
  if (P.reborn > RUN.turn && d > 0) d = Math.max(1, Math.ceil(d / 2));
  if (kind !== 'dot' && P.brT >= RUN.turn && monPhase && d > 0 && msOk(src)) {
    // At least 1 damage always gets through (12.2). A blow of 1 is not blocked, but still stores 1.
    const bl = Math.min(d - 1, Math.round(d * (P.perks.ironwill ? 0.75 : 0.5))),
      kept = Math.max(1, bl);
    d -= bl;
    P.brp = (P.brp | 0) + kept;
    addGuard(bl);
    addBurst(P.x, P.y, '#ffd166', 6);
    addFloat(P.x, P.y - 0.4, `braced ${kept}`, '#ffd166');
  }
  // Bone armour takes the hit first; what it cannot hold goes through.
  if (P.mail && kind !== 'dot' && d > 0) {
    const bl = Math.min(d, P.mail.hp);
    d -= bl;
    P.mail.hp -= bl;
    addBurst(P.x, P.y, '#d8e4ff', 6);
    addFloat(P.x, P.y - 0.4, `bone ${bl}`, '#d8e4ff');
    if (P.mail.hp <= 0) mailBreak();
    if (!RUN.active) return;
    if (d <= 0) {
      snd('block');
      hitReact(P, src && typeof src === 'object' && src.x != null ? src : null, 0.7);
      return;
    }
  }
  if (RUN.mode === 'tutorial' && P.hp - d < 1) d = Math.max(0, P.hp - 1);
  // Golden skin: gold takes the hit, 10 a point (5 before 11.2). What it cannot pay for hurts 50% more.
  if (hasR('gskin') && kind !== 'dot' && d > 0 && RUN.mode !== 'tutorial') {
    const pay = Math.min(d, Math.floor(P.gold / 10));
    if (pay) {
      P.gold -= pay * 10;
      addFloat(P.x, P.y - 0.4, `-${pay * 10} gold`, '#f5d04a');
      addBurst(P.x, P.y, '#f5d04a', 8);
      snd('gold', null, null, { pitch: 0.75 });
    }
    d = Math.round((d - pay) * 1.5);
    if (d <= 0) {
      hitReact(P, src && typeof src === 'object' && src.x != null ? src : null, 0.7);
      return;
    }
  }
  if (P.cls === 'berserker' && d > 0) rageHurt();
  if (real && hasR('vengeance') && d >= P.mhp * 0.15 && !P.veng) {
    P.veng = 1;
    addFloat(P.x, P.y - 0.9, 'vengeance', '#ff5a5a');
  }
  P.hp -= d;
  if (hp0 >= P.mhp * 0.25 && P.hp < P.mhp * 0.25 && P.hp > 0) snd('lowHp', null, null, { at: 0.25 });
  const heavy = d >= P.mhp * 0.15;
  addFloat(P.x, P.y, '-' + d, '#ff6b6b', heavy ? 1.3 : 1.1);
  P._flash = fxT();
  if (kind !== 'dot') {
    const from = src && typeof src === 'object' && src.x != null ? src : null;
    snd(heavy ? 'hurtBig' : 'hurt', null, null, from ? { pan: clamp((from.x - P.x) / 9, -0.6, 0.6) } : null);
    hitReact(P, from, heavy ? 1.4 : 1);
    if (from) kick(P.x - from.x, P.y - from.y, heavy ? 5 : 3);
    hitStop(heavy ? 95 : 50);
  }
  if (hasR('wind') && P.windF !== RUN.floor && P.hp > 0 && P.hp <= P.mhp / 4 && hp0 > P.mhp / 4) {
    P.windF = RUN.floor;
    healP(Math.round(P.mhp * 0.25));
    banner('SECOND WIND', 'You catch your breath and heal.', '#5be0b1');
    log('Second wind! You catch your breath.', 'good', SEEN);
  }
  shake(d >= 6 ? 8 : 4);
  if (P.hp <= 0) {
    if (P.perks.last && !P.lastUsed) {
      P.lastUsed = 1;
      P.hp = 1;
      shake(12);
      addBurst(P.x, P.y, '#e5414f', 30);
      banner('LAST STAND', 'A killing blow, and you refuse to fall. 1 health left.', '#ff5a5a');
      log('LAST STAND: you refuse to fall and hold on at 1 health.', 'good', SEEN);
      return d;
    }
    if (hasR('phoenix') && !P.phoenixUsed) {
      P.phoenixUsed = 1;
      P.hp = P.mhp;
      P.reborn = RUN.turn + 5;
      shake(12);
      FX.flash = { t: fxT(), c: '#ffcf5a' };
      addBurst(P.x, P.y, '#f5d04a', 40);
      addBurst(P.x, P.y, '#ff8a3d', 30);
      FX.rise = { x: P.x, y: P.y, t: fxT() };
      banner(
        'REBORN',
        'The phoenix feather burns away. Full health, and for 5 turns you hit twice as hard and take half.',
        '#ffcf5a'
      );
      log('Phoenix feather: full health, and 5 turns of double damage, half taken.', 'good', SEEN);
      return d;
    }
    P.hp = 0;
    P.dead = 1;
    addBurst(P.x, P.y, '#e5414f', 18);
    endRun('dead', causeOf(src), src);
    return d;
  }
  if (hasR('smokev') && !RUN.smokeUsed && P.hp < P.mhp * 0.3) {
    RUN.smokeUsed = 1;
    let k = 0;
    RUN.mons.forEach(m => {
      if (!m.dead && cheb(m, P) <= 2 && stunDry(m, 2)) k++;
    });
    smokePuff();
    log(`Your smoke vial shatters${k ? `, stunning ${k} foe${k > 1 ? 's' : ''}` : ''}.`, 'good', SEEN);
  }
  return d;
}
// A monster's blow: its line in the log says what it really cost, after Brace, blocks and armour (12.2).
function hurtBy(m, d, who) {
  const line = log(`${who} hits you for ${d}.`, 'bad', SEEN),
    got = hurtP(d, m, 'greedy') || 0;
  if (got !== d) line.t = got ? `${who} hits you for ${got}.` : `${who} hits you, but does no damage.`;
}
function mailBreak() {
  P.mail = null;
  addBurst(P.x, P.y, '#d8e4ff', 22);
  ring(P.x, P.y, '#d8e4ff', 1.4, { w: 0.16, dur: 320 });
  addFloat(P.x, P.y - 0.8, 'armour breaks', '#d8e4ff');
  log(
    `Your bone armour breaks${P.perks.splinter ? ' and showers the foes around you with splinters' : ''}.`,
    'info'
  );
  if (P.perks.splinter)
    for (const m of RUN.mons.slice())
      if (!m.dead && m.st !== 'statue' && cheb(m, P) <= 1) damageMon(m, spP(), false, 'blast');
}
function smokePuff() {
  for (let i = 0; i < 26; i++) {
    const a = R() * 6.28,
      v = R() * 2.4;
    FX.parts.push({
      x: P.x + 0.5,
      y: P.y + 0.5,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      c: '#8d8296',
      t: fxT(),
      life: 700 + R() * 500,
      g: 0
    });
  }
}
const bracePow = () => Math.round((P.brp | 0) * (P.perks.ironwill ? 1.5 : 1));
// kind: how it is held, for the picture (stunLook, render/status.js).
// A guardian or the King is only stunned by a blow that hurt it on its glowing side (11.5, m.lit).
function stunMon(m, n, kind) {
  if (m.dead || MON[m.t].rooted) return false;
  if (isMini(m) && !m.lit) return false;
  if (m.sres > 0) {
    addFloat(m.x, m.y, 'resists', '#c9bcc4');
    return false;
  }
  if (MON[m.t].boss) n = 1;
  stunLook(m, kind);
  goOff(m);
  m.stun = Math.max(m.stun || 0, n);
  m.stunN = 1;
  m.sres = MON[m.t].boss ? 8 : 4;
  if (P && P.cls === 'knight') tallyAdd('stun');
  return true;
}
// A stun that comes without a blow (smoke, frost, fear) does nothing to a guardian or the King (11.5).
function stunDry(m, n, kind) {
  if (!isMini(m)) return stunMon(m, n, kind);
  if (!m.dead) addFloat(m.x, m.y, 'resists', '#c9bcc4');
  return false;
}
// Spend a full Guard meter on m: returns the bonus damage, and Breaker's buckle hits the foes next to you.
const ripPow = () =>
  Math.round((Math.floor(P.guard || 0) + 5 * relN('gauntlet')) * (1 + 0.25 * (P.perks.judge | 0)));
function riposte(m) {
  const b = ripPow();
  P.guard = Math.min(0.6, 0.3 * relN('oath')) * guardCap();
  RUN.ripN = (RUN.ripN | 0) + 1;
  tutEv('riposte');
  RUN.ripD = (RUN.ripD | 0) + b;
  shake(12);
  FX.flash = { t: fxT(), c: '#ffd166' };
  addBurst(m.x, m.y, '#ffd166', 30);
  addBurst(P.x, P.y, '#8fb6ff', 16);
  hitStop(140);
  snd('riposte', m.x, m.y);
  ring(m.x, m.y, '#ffd166', 1.6, { w: 0.16 });
  ring(P.x, P.y, '#8fb6ff', 1.1, { gnd: 1 });
  addFloat(m.x, m.y - 0.8, `Riposte! +${b}`, '#ffd166', 1.25);
  log(`Riposte! Everything you held back lands at once: +${b} damage.`, 'good', SEEN);
  if (P.perks.judge && m.hp > b) stunMon(m, 1);
  if (hasR('breaker'))
    for (const o of RUN.mons.filter(o => o !== m && !o.dead && cheb(o, P) === 1 && o.st !== 'statue'))
      damageMon(o, b, false, 'blast');
  return b;
}
// How hard a hit lands on screen (7.6): your blows stop time for a moment, spark and knock the foe
// back; crits more so. Burns, poison and allies' bites only flash.
const HITK = { melee: 1, ability: 1, spell: 1, fire: 1, knife: 1, blast: 0.8, thorn: 0.5, ally: 0.4 };
function impactFx(m, d, crit, kind, col) {
  hitSnd(m, crit, kind);
  const k = HITK[kind];
  if (!k) return;
  hitReact(m, null, (crit ? 1.6 : 1) * k);
  if (k >= 0.8)
    spark(m.x, m.y, kind === 'melee' || kind === 'knife' ? (crit ? critCol(kind) : '#ffffff') : col, crit);
  hitStop(Math.round((crit ? 90 : 45) * k));
  if (crit) {
    shake(3);
    const f = fxFrom || P;
    kick(m.x - f.x, m.y - f.y, 3);
  }
}
function damageMon(m, d, crit, kind) {
  if (m.dead) return;
  // Deadeye (12.8): attacking ends the hiding, but not with the rest of the attack that earned it.
  if (P.perks.deadeye && MARKK[kind] && P.hide && P.hideAt !== actTurn()) {
    if (hidP()) log('Your attack gives you away.', 'info', SEEN);
    P.hide = 0;
  }
  m.lit = 0;
  P.fightT = RUN.turn;
  if (m.inv) {
    m._flash = fxT();
    addFloat(m.x, m.y, 'sealed', '#c08cff');
    if (!RUN.sealTold) {
      RUN.sealTold = 1;
      log('Your blow does nothing. Satan is untouchable while his seals hold.', 'info', ONCE);
    }
    return;
  }
  if (m.shield > 0 && BLOCKABLE[kind]) {
    m.shield--;
    if (!m.shield && m.afx && m.afx.indexOf('shielded') >= 0) m.shieldT = 6;
    m._flash = fxT();
    m.awake = 1;
    addFloat(m.x, m.y, 'blocked', '#5aa0ff');
    snd('block', m.x, m.y);
    return;
  }
  d = Math.max(0, Math.round(d));
  // Black cat: your own hits can miss too.
  if (MARKK[kind] && d > 0 && hasR('blackcat') && R() < 0.15) {
    m.awake = 1;
    addFloat(m.x, m.y, 'miss', '#c9bcc4');
    return;
  }
  // Weak point (12.8): on the marked foe, abilities, knives and bombs can be critical too. Melee hits roll in attackMon.
  if (!crit && d > 0 && kind !== 'melee' && MARKK[kind] && weakPt(m) && R() < weakPt(m)) {
    crit = true;
    d = Math.round(d * critMul());
  }
  if (kind === 'ally' && hasR('tether')) d = Math.round(d * 1.3);
  // Companions deal half damage to bosses (12.0), and fill no stagger bar (miniGuard).
  if (kind === 'ally' && dmgFrom && dmgFrom.pet && isBoss(m) && d > 0) d = Math.max(1, Math.round(d / 2));
  if (d > 0) d = Math.round(d * ambush(m, kind));
  if (isMini(m)) d = miniGuard(m, d, kind);
  // First blood and Glass blade: your first hit on each foe.
  if (MARKK[kind] && d > 0) {
    if (hasR('glass') && !m.bled) d = Math.round(d * 1.6);
    if (hasR('fblood')) {
      if (!m.bled) addFloat(m.x, m.y - 0.4, 'first blood', '#ff5a5a');
      d = Math.max(1, Math.round(d * (m.bled ? 0.7 : 1.75)));
    }
    m.bled = 1;
  }
  m._lk = kind;
  if (crit && MARKK[kind]) tallyAdd('crit');
  if (P.sub === 'assassin' && MARKK[kind] && !(m.mark >= RUN.turn)) d = Math.round(d * 0.85);
  if (m.mark >= RUN.turn && MARKK[kind]) {
    if (P.sub === 'assassin') {
      d = Math.round(d * (P.perks.deadeye ? 2.5 : 2));
      addFloat(m.x, m.y - 0.4, 'mark!', '#ff5a5a');
    } else if (P.sub === 'bounty') {
      d = Math.round(d * 1.5);
      addFloat(m.x, m.y - 0.4, 'mark!', '#ff5a5a');
    } else if (m.markB) {
      d = Math.round(d * 1.5);
      m.markB = 0;
      addFloat(m.x, m.y - 0.4, 'mark!', '#ff5a5a');
    }
  }
  // Rogue (9.2): poison hurts a marked foe more, without using up the mark.
  if (kind === 'poison' && P.cls === 'rogue' && m.mark >= RUN.turn) d = Math.round(d * 1.5);
  if (MARKK[kind] && d > 0) {
    // Brace: the damage it blocked lands with your next hit (not with a counter on the foes' turn).
    if (P.brp > 0 && !monPhase) {
      const b = bracePow();
      d += b;
      P.brp = 0;
      addFloat(m.x, m.y - 0.8, `braced +${b}`, '#ffd166', 1.2);
      ring(m.x, m.y, '#ffd166', 1.3, { w: 0.14 });
    }
    if (P.veng) {
      d = Math.round(d * (1 + 0.5 * relN('vengeance')));
      P.veng = 0;
      addFloat(m.x, m.y - 0.4, 'vengeance!', '#ff5a5a');
    }
    if ((P.guard || 0) >= guardCap()) d += riposte(m);
    if (hasR('execoin') && m.st !== 'statue') {
      if (MON[m.t].boss) {
        if (m.hp <= m.mhp * 0.25) d *= 2;
      } else if (m.hp - d > 0 && m.hp - d <= m.mhp * 0.25) {
        d = m.hp;
        addFloat(m.x, m.y - 0.4, 'executed', '#ffb02e');
      }
    }
  }
  if (P.blust > 0 && (kind === 'melee' || kind === 'ability') && d > 0) {
    const h = Math.round(Math.min(d, Math.max(0, m.hp)) * (P.perks.redthirst ? 0.5 : 0.33));
    if (h > 0) healP(h);
    P.blust--;
    if (!P.blust) log('Your bloodlust ebbs.', 'info', SEEN);
  }
  if (m.st === 'statue') wakeVault(m.vault);
  if (P.cls === 'berserker' && !monPhase && ['ally', 'burn', 'poison', 'thorn'].indexOf(kind) < 0)
    P.rageAct = RUN.turn;
  if (
    P.cls === 'necro' &&
    !monPhase &&
    ['ally', 'burn', 'poison', 'thorn', 'blast'].indexOf(kind) < 0 &&
    !m.foc
  ) {
    for (const o of RUN.mons) o.foc = 0;
    m.foc = 1;
  }
  if (P.cls === 'tamer' && !monPhase && ['ally', 'burn', 'poison', 'thorn'].indexOf(kind) < 0) petsAssist(m);
  if (m.prac) d = Math.min(d, m.hp - 1);
  if (fxT() > now() && !(m._hpT > now())) {
    m._hp0 = m.hp;
    m._hpT = fxT();
  }
  m.hp -= d;
  if (!MON[m.t].boss && ((kind !== 'burn' && kind !== 'poison') || !m.awake)) alertMon(m);
  m.awake = 1;
  m._flash = fxT();
  if (RUN && kind !== 'burn' && kind !== 'poison' && kind !== 'ally' && kind !== 'thorn' && kind !== 'blast')
    m.kited = RUN.turn + 3;
  const col = crit
    ? critCol(kind)
    : kind === 'fire' || kind === 'burn' || kind === 'blast'
      ? '#ff9f5a'
      : kind === 'poison'
        ? '#7ee06a'
        : kind === 'spell'
          ? '#bcd6ff'
          : '#f2e7d4';
  addFloat(m.x, m.y, crit ? d + '!' : String(d), col, crit ? 1.5 : d >= m.mhp * 0.3 ? 1.2 : 1);
  // A melee crit's number stands clear of the blow.
  if (crit && kind === 'melee') liftFloat(m.x, m.y, 0.65);
  impactFx(m, d, crit, kind, col);
  if (crit && hasR('bloodgem') && !(m.sum && m.wave > 8)) healP(2 * relN('bloodgem'));
  if (m.hp <= 0) {
    if (canSubdue(m, kind)) {
      subdue(m);
      return;
    }
    killMon(m);
    return;
  }
  if (MON[m.t].split && m.hp >= 2 && m.gen < 2) {
    const sp = DIRS.map(([dx, dy]) => [m.x + dx, m.y + dy]).find(
      ([x, y]) => inb(x, y) && tiles[I(x, y)] === 1 && !occupied(x, y)
    );
    if (sp) {
      const h = Math.floor(m.hp / 2);
      m.hp -= h;
      m.gen++;
      const c = addMon('slime', sp[0], sp[1], 1);
      c.hp = h;
      c.mhp = m.mhp;
      c.atk = m.atk;
      c.gen = m.gen;
      c.split = 1;
      if (m.bled) c.bled = 1;
      m.split = 1;
      splitFx(m, c);
      snd('split', m.x, m.y);
      log('The slime splits in two!', 'info', SEEN);
    }
  }
}
function explode(m, spores) {
  const dmg = spores ? 2 : 3 + Math.floor(RUN.floor * 0.8),
    src = spores ? `${nm(m)}'s spores` : `${nm(m)}'s blast`;
  addBurst(m.x, m.y, spores ? '#7ee06a' : '#ff8a3d', 8);
  for (let y = m.y - 1; y <= m.y + 1; y++)
    for (let x = m.x - 1; x <= m.x + 1; x++) {
      if (!inb(x, y) || solid(I(x, y))) continue;
      RUN.warn.push({
        x,
        y,
        t: RUN.turn + 1,
        d: dmg,
        src,
        poison: spores ? 3 : 0,
        burst: spores ? 0 : dmg,
        snd: spores ? 'sporeBurst' : 'explosion'
      });
    }
  if (vis[I(m.x, m.y)])
    log(
      spores
        ? `${cap(nm(m))} swells with spores. Step clear before it bursts!`
        : `${cap(nm(m))} glows white-hot. Step clear before it explodes!`,
      'bad'
    );
}
// Bloodrage: the kill was an ability's, or came within 2 turns of using one.
const rageFed = m => m._lk === 'ability' || (P.abT != null && RUN.turn - P.abT <= 2);
// The nearest foe a mark can jump to when m falls.
const nextFoe = (m, r) =>
  RUN.mons
    .filter(o => !o.dead && o !== m && !o.subdued && o.st !== 'statue' && man(o, m) <= r)
    .sort((a, b) => man(a, m) - man(b, m))[0];
// True while a Coin shot lands: its kills pay no bounty gold.
let coinHit = false;
function killMon(m) {
  const B = MON[m.t],
    el = isElite(m);
  if (kingRises(m)) return;
  goOff(m);
  m.dead = 1;
  m.hp = 0;
  RUN.kills++;
  RUN.floorKills = (RUN.floorKills || 0) + 1;
  if (!m.sum || m.wave <= 4) {
    tallySet('floorK', RUN.floorKills);
    if (m._lk === 'ability' || m._lk === 'spell' || m._lk === 'fire') tallyAdd('abilK');
    if (m.mark >= RUN.turn && P.cls === 'rogue') tallyAdd('mark');
    if (m.fbK >= RUN.turn && m.fbId) {
      RUN.fbKs = RUN.fbKs || {};
      RUN.fbKs[m.fbId] = (RUN.fbKs[m.fbId] | 0) + 1;
      tallySet('ball', RUN.fbKs[m.fbId]);
    }
  }
  addBurst(m.x, m.y, B.boss ? '#c9a7ff' : el ? AFX[m.afx[0]].c : '#d8c3b0', B.boss ? 46 : el ? 20 : 12);
  shatter(m);
  snd(B.boss ? 'killBoss' : el ? 'killElite' : 'kill', m.x, m.y);
  if (B.boss) bossSnd(m, { pitch: 0.8, force: 1 });
  else monSnd(m, 'die');
  hitStop(B.boss ? 320 : el ? 110 : 70);
  shake(B.boss ? 12 : el ? 6 : 3);
  if (el || B.boss)
    ring(m.x, m.y, B.boss ? '#c9a7ff' : AFX[m.afx[0]].c, B.boss ? 3 : 1.5, {
      w: 0.15,
      dur: B.boss ? 600 : 380
    });
  if (
    P.cls === 'pyro' &&
    PYV() !== 'lvl' &&
    !el &&
    !B.boss &&
    !(m.sum && m.wave > 4) &&
    P.charges < maxCh()
  ) {
    P.pk = (P.pk | 0) + 1;
    if (P.pk >= ((typeof window !== 'undefined' && window.__pyroK) || 3)) {
      P.pk = 0;
      P.charges++;
      addFloat(P.x, P.y, '+1 charge', '#ff9f5a');
    }
  }
  if (el && !m.norew) {
    RUN.elites++;
    tallySet('elites', RUN.elites);
    if (usesCh() && P.charges < maxCh()) {
      P.charges++;
      addFloat(P.x, P.y, '+1 charge', P.cls === 'necro' ? '#a8e070' : '#ff9f5a');
    }
  }
  if (hasR('chalice') && ((el && !m.norew) || B.boss)) {
    P.hp += gainMhp(2 * relN('chalice'));
  }
  if (el && !m.norew && hasR('quiver')) beltAdd('knives', 2);
  if (m.burn > 0 && hasR('emberheart'))
    for (const o of RUN.mons)
      if (!o.dead && o !== m && cheb(o, m) === 1) {
        o.burn = Math.max(o.burn || 0, 3);
        addBurst(o.x, o.y, '#ff8a3d', 6);
      }
  if (B.spores) explode(m, true);
  if (B.pyre) {
    const dd = 4 + Math.round(RUN.floor * 0.8);
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const x = m.x + dx,
          y = m.y + dy;
        if (inb(x, y) && !solid(I(x, y)) && !RUN.warn.some(w => w.x === x && w.y === y))
          RUN.warn.push({
            x,
            y,
            t: RUN.turn + (monPhase ? 0 : 1),
            d: dd,
            src: "a heretic's pyre",
            poison: 0,
            burst: dd,
            fire: 1,
            soft: 1
          });
      }
    if (vis[I(m.x, m.y)]) log('The heretic bursts into flame. Get clear!', 'bad', ONCE);
  }
  if (m.loot) {
    P.gold += m.loot;
    log(`You take back ${m.loot} gold.`, 'gold', SEEN);
    addFloat(m.x, m.y, `+${m.loot} gold`, '#f5d04a');
    m.loot = 0;
  }
  if (B.mimic && tiles[I(m.x, m.y)] === 1 && !itemAt(m.x, m.y))
    RUN.items.push({ k: 'chest', x: m.x, y: m.y });
  else if (m.afx && m.afx.indexOf('volatile') >= 0) explode(m, false);
  if (!RUN.active) return;
  if (m.mark >= RUN.turn && P.cls === 'rogue') {
    m.mark = 0;
    if (P.sub === 'assassin') {
      // Hidden for the rest of this turn plus N full turns (your move and the foes' reply).
      const hn = P.perks.deadeye ? 4 : 2;
      P.hide = Math.max(P.hide | 0, RUN.turn + hn + (monPhase ? 0 : 1));
      P.hideAt = actTurn();
      addFloat(P.x, P.y, 'unseen', '#b9b0c4');
      smokePuff();
      for (const o of RUN.mons)
        if (!o.dead && !MON[o.t].boss && o.ai === 'hunt') {
          o.ai = 'search';
          o.reached = 0;
          o.lost = 0;
        }
      log(`The kill goes unseen. Foes lose track of you for ${hn} more turns.`, 'good', SEEN);
    } else {
      if (!m.sum && P.cds && P.cds[1] > 0 && TUNE('noReset') == null) {
        P.cds[1] = 0;
        addFloat(P.x, P.y, 'reset!', '#ffd166');
        log(`The mark pays off: ${ABIL[pAbs()[1]].n} is ready again.`, 'good', SEEN);
      }
      if (P.sub === 'bounty') {
        const pr = P.perks.price;
        if (!m.sum && !coinHit) {
          const gg = (4 + RUN.floor * 2) * (pr ? 2 : 1);
          P.gold += gg;
          addFloat(m.x, m.y, `+${gg} gold`, '#f5d04a');
        }
        const nx = nextFoe(m, pr ? 6 : 4);
        if (nx) {
          nx.mark = RUN.turn + 4;
          nx.markB = 1;
          FX.proj.push({ x0: m.x, y0: m.y, x1: nx.x, y1: nx.y, t: fxT(), dur: 140, c: '#ff5a5a' });
          beat(140);
          addFloat(nx.x, nx.y, 'marked', '#ff5a5a');
        }
      }
    }
  }
  // Fireball: every few kills with the same cast give 1 mana back (12.4). Only its blast and its own
  // burning count (m.fbHit is set while they strike), not other hits, items or companions.
  if (m.fbHit && P.cls === 'pyro' && !m.sum) {
    RUN.fbMana = RUN.fbMana || {};
    RUN.fbMana[m.fbHit] = (RUN.fbMana[m.fbHit] | 0) + 1;
    if (RUN.fbMana[m.fbHit] % fbPer() === 0 && P.charges < maxCh()) {
      P.charges++;
      addFloat(P.x, P.y - 0.4, '+1 mana', '#ff9f5a');
    }
  }
  if (wkOn(m) && m.wkCid && RUN.wkC && RUN.wkC[m.wkCid] != null && RUN.wkC[m.wkCid] < 2) {
    RUN.wkC[m.wkCid]++;
    if (RUN.wkC[m.wkCid] === 2 && P.cls === 'pyro') {
      if (P.charges < maxCh()) P.charges++;
      addFloat(P.x, P.y - 0.4, '+1 mana', '#c08cff');
      log('Two cursed foes have fallen: 1 mana flows back to you.', 'good', SEEN);
    }
  }
  if (wkOn(m) && m.wkDef != null) m.def = m.wkDef;
  // Death knell: the mark goes on to the nearest foe in sight.
  if (P.perks.knell && m.dmark >= RUN.turn) {
    const nx = nextFoe(m, 6);
    if (nx && vis[I(nx.x, nx.y)]) {
      nx.dmark = RUN.turn + 6;
      for (const o of RUN.mons) o.foc = 0;
      nx.foc = 1;
      zapFx(m.x, m.y, nx.x, nx.y, 'rgba(168,224,112,.6)', 180);
      addFloat(nx.x, nx.y, 'doomed', '#a8e070');
    }
  }
  if (!B.boss && tiles[I(m.x, m.y)] === 1) {
    dropCorpse({
      x: m.x,
      y: m.y,
      t: m.t,
      mhp: m.mhp,
      atk: m.atk,
      def: m.def || 0,
      el: isElite(m) ? 1 : 0
    });
  }
  if (B.boss) {
    bossDown(m);
    return;
  }
  const sumK = m.sum ? (m.wave <= 4 ? 1 : m.wave <= 8 ? 0.5 : 0) : m.split ? 0.5 : 1,
    xB = m.sum && MON[m.xb] ? MON[m.xb].xp : B.xp;
  if (sumK)
    gainXP(
      Math.max(1, Math.round((xB + Math.floor((RUN.floor - 1) / 2)) * (el && !m.norew ? 2.5 : 1) * sumK))
    );
  else if (m.sum && vis[I(m.x, m.y)] && !RUN.noXpTold) {
    RUN.noXpTold = 1;
    log('Summoned minions stop giving experience after a few waves. Go for the boss!', 'info', ONCE);
  }
  if (sumK && hasR('hunger')) healP(Math.max(4, Math.round(P.mhp * 0.1)));
  if (sumK && P.perks.blood) healP(P.perks.blood | 0);
  if (sumK && P.perks.bloodrage && rageFed(m)) healP((P.perks.bloodrage | 0) * (el ? 2 : 1));
  if (sumK && hasR('axe') && P.cds) P.cds = P.cds.map((c, k) => (spearHolds(k) ? c : Math.max(0, c - relN('axe'))));
  const free = !m.sum && tiles[I(m.x, m.y)] === 1 && !itemAt(m.x, m.y);
  if (el && free) {
    if (R() < (hasR('horde') ? 0.36 : 0.12)) {
      const id = offerRelics(1)[0];
      if (id) RUN.items.push({ k: 'relic', id, x: m.x, y: m.y });
      else RUN.items.push({ k: 'gold', x: m.x, y: m.y, v: goldFor(15 + RUN.floor * 3) });
    } else RUN.items.push({ k: 'gold', x: m.x, y: m.y, v: goldFor(15 + RUN.floor * 3) });
  } else if (free && R() < (P.perks.scav ? 0.6 : 0.3))
    RUN.items.push({ k: 'gold', x: m.x, y: m.y, v: goldFor(ri(2, 5) + RUN.floor) });
  log(`You slay ${nm(m)}.`, 'good', SEEN);
}
function bossDown(m) {
  const B = MON[m.t];
  shake(12);
  gainXP(B.xp);
  if (P.hp < P.mhp * 0.15) feat('lowboss');
  if (m.t === 'king') {
    log('The Hollow King crumbles to dust. His guards fall with him.', 'good');
    RUN.mons.forEach(o => {
      if (!o.dead && o !== m) {
        o.dead = 1;
        addBurst(o.x, o.y, '#c9a7ff', 8);
      }
    });
    RUN.bossAlive = 0;
    winRewards();
    RUN.pendingWin = 1;
    tiles[I(m.x, m.y)] = 2;
    RUN.hellKey = 1;
    addBurst(m.x, m.y, '#ff5a3a', 30);
    log('The Key to Hell falls from his ribs, hot as a coal.', 'gold');
    // Heroes still caged here: free one. Once all are free, the King gives a relic like any boss.
    const caged = RUN.items.filter(o => o.k === 'cage' && !META.unlocked[o.cls]).map(o => o.cls);
    if (caged.length) RUN.freeOpts = caged;
    else {
      const ids = offerRelics(3, null, { boss: 1 });
      if (ids.length) RUN.relicOpts = ids;
    }
    return;
  }
  if (m.t === 'satan') {
    satanDown(m);
    return;
  }
  RUN.bossAlive = 0;
  feat(m.t);
  if (m.t === 'tyrant') feat('tyr_' + P.cls);
  log(`${cap(nm(m))} falls. The seal on the stairs breaks.`, 'good');
  const ids = offerRelics(3, null, { boss: 1 });
  if (ids.length) RUN.relicOpts = ids;
  else {
    P.gold += 60;
    log('A pile of 60 gold spills out.', 'gold', SEEN);
  }
}
function gainXP(n) {
  P.xp += Math.round(n * (hasR('crown') ? 1.4 : 1));
  while (P.xp >= need(P.lvl)) {
    P.xp -= need(P.lvl);
    const tm0 = toxMax();
    P.lvl++;
    // Twice as many level-ups as before 7.9, so each gives half: health +1 / +2 by turns, 10% heal,
    // and mana, bone charges and necro spell power only on odd levels.
    const odd = P.lvl % 2 === 1;
    gainMhp(odd ? 2 : 1);
    healP(Math.round(P.mhp * 0.1));
    RUN.pending++;
    (RUN.pendQ = RUN.pendQ || []).push(P.lvl);
    if (P.cls === 'tamer') petsGrow();
    if (toxMax() > tm0 && pAbs().indexOf('tox') >= 0) {
      P.toxCh = Math.min(toxMax(), toxLeft() + 1);
      addFloat(P.x, P.y - 0.4, '+1 vial', '#7ee06a');
    }
    if (P.cls === 'pyro') {
      P.sp += 1;
      if (odd) P.charges = Math.min(maxCh(), P.charges + 1);
    }
    if (P.cls === 'necro') {
      if (odd) {
        P.sp += 1;
        P.charges = Math.min(maxCh(), P.charges + 1);
      }
      for (const a of RUN.allies || []) if (a.champ && !a.dead) champGrow(a);
    }
    addFloat(P.x, P.y, 'Level up', '#5be0b1', 1.3);
    snd('levelUp');
    ring(P.x, P.y, '#5be0b1', 1.4, { gnd: 1, dur: 500 });
    motes(P.x, P.y, '#5be0b1', 14);
    log(
      `You reach level ${P.lvl}. ${bigLv(P.lvl) ? 'Choose a big perk.' : 'Choose a small upgrade.'}`,
      'good'
    );
  }
}
function afterHit(m, d) {
  if (hasR('fang') && !(m.sum && m.wave > 8)) {
    P.fangN = (P.fangN | 0) + 1;
    if (P.fangN % 3 === 0) healP(relN('fang'));
  }
  if (!m.dead) {
    if (hasR('ember') && R() < 0.25 * relN('ember')) m.burn = Math.max(m.burn, 2);
    if (P.perks.venom) m.poison = Math.max(m.poison || 0, 3);
    if (hasR('shard') && R() < 0.15 * relN('shard') && stunMon(m, 1, 'ice'))
      addFloat(m.x, m.y - 0.4, 'frozen', '#a8f0ff');
  }
  if (m.afx && m.afx.indexOf('thorned') >= 0 && RUN.active) hurtP(Math.max(1, Math.ceil(d * 0.25)), 'thorns');
  if (hasR('storm') && RUN.active) {
    RUN.hitN = (RUN.hitN || 0) + 1;
    if (RUN.hitN % (relN('storm') >= 2 ? 3 : 6) === 0) {
      const t = RUN.mons.filter(o => !o.dead && vis[I(o.x, o.y)]);
      if (t.length) {
        log('Lightning answers your strike!', 'good', SEEN);
        shake(6);
        const t0 = fxT();
        t.forEach((o, i) => {
          FX.proj.push({ x0: o.x, y0: o.y - 4, x1: o.x, y1: o.y, t: t0, dur: 110, c: '#bfe9ff', big: 1 });
          if (!i) beat(110);
          damageMon(o, Math.max(1, atkP()), false, 'blast');
        });
      }
    }
  }
}
// The Necromancer's own crits shine green like his skull, everyone else's gold.
const critCol = kind => (kind === 'melee' && P.cls === 'necro' ? '#9cf27a' : '#ffd166');
function attackMon(m, dx, dy) {
  bump(P, dx, dy);
  artAnim('attack');
  beat(FXC.lunge);
  tutEv('hit');
  // Counterstep: the hit after a dodge is a sure critical.
  const back = (P.cls === 'rogue' && ((m.stun > 0 && !isMini(m)) || !m.awake || P.smoke > 0 || hidP())) || P.slip > 0,
    shade = P.smoke > 0 ? P.perks.shadow | 0 : 0;
  if (P.smoke) P.smoke = 0;
  P.slip = 0;
  const unaware = !m.awake,
    // Opportunist (8.8): sleeping foes count too; 11.4: and poisoned, burning, cursed or marked ones.
    dazed =
      m.stun > 0 ||
      (!m.awake && (m.st || 'sleep') === 'sleep') ||
      m.poison > 0 ||
      m.burn > 0 ||
      wkOn(m) ||
      m.mark >= RUN.turn;
  if (asleep(m)) m.amb = RUN.turn;
  m.awake = 1;
  const hits = hasR('twin') && R() < 0.25 * relN('twin') ? 2 : 1;
  let last = 1;
  for (let h = 0; h < hits && !m.dead && RUN.active; h++) {
    // Rogue (9.2): the first melee hit on a poisoned foe always crits, once per poisoning.
    const ven = !back && P.cls === 'rogue' && m.poison > 0 && !m.psn;
    if (ven) m.psn = 1;
    const heldMul = dmgMul(m) * bareMul(),
      note = playNote(m),
      crit = back || ven || R() < critP() + weakPt(m);
    if (crit) {
      artAnim('crit', CRIT_T);
      // The lunge waits for the longer windup too.
      if (!h && P._art && P._art.id === 'crit') {
        beat(CRIT_UP);
        if (P._bump) P._bump.t += CRIT_UP;
      }
    }
    slash(m.x, m.y, dx, dy, crit ? critCol('melee') : '#ffffff', crit);
    let d = Math.max(1, Math.round(roll(atkP()) * heldMul) - m.def);
    if (note) d = Math.round(d * note.mul);
    if (P.perks.exec && m.hp < m.mhp * 0.5) d = Math.round(d * 1.5);
    if (hasR('owl') && unaware && h === 0) d = Math.round(d * (1 + 0.25 * relN('owl')));
    if (shade && h === 0) d = Math.round(d * (1 + 0.25 * shade));
    if (P.perks.opport && dazed) d = Math.round(d * 1.5);
    if (crit) d = Math.round(d * critMul());
    if (hasR('thornc')) d = Math.max(1, Math.round(d * 0.6));
    if (hasR('die') && !crit) d = Math.max(1, Math.round(d * 0.65));
    let oiled = false;
    if (P.oil > 0) {
      d += 3;
      P.oil--;
      oiled = true;
    }
    let brute = false;
    if (P.brute && h === 0) {
      d = Math.round(d * 2.5);
      P.brute = 0;
      brute = true;
      addFloat(m.x, m.y - 0.4, 'brute!', '#c9a06a');
    }
    let sbh = false;
    if (P.sbl > 0 && h === 0) {
      d += spP();
      P.sbl--;
      sbh = true;
      addBurst(m.x, m.y, '#9fc4ff', 8);
    }
    damageMon(m, d, crit, 'melee');
    last = d;
    noteAfter(note, m, d);
    if (crit && hasR('wyrm'))
      for (const o of RUN.mons.filter(o => o !== m && !o.dead && cheb(o, m) === 1 && o.st !== 'statue'))
        damageMon(o, d, false, 'blast');
    if (crit && hasR('bonedice') && P.cds) P.cds = P.cds.map((c, k) => (spearHolds(k) ? c : Math.max(0, c - 1)));
    afterHit(m, d);
    if (brute && !m.dead) stunMon(m, 1);
    if (P.bbite && h === 0) {
      P.bbite = 0;
      const hh = Math.round(d / 2);
      if (hh > 0) healP(hh);
    }
    if (P.acid > 0 && !m.dead && m.def > 0) {
      m.def--;
      addFloat(m.x, m.y, '-1 armour', '#a8e070');
    }
    if (sbh && P.perks.wildfire && !m.dead) {
      m.burn = Math.max(m.burn || 0, 3);
      m.burnD = Math.max(m.burnD || 0, Math.round(spP() / 6));
    }
    if ((oiled || hasR('wildfire')) && !m.dead) m.burn = Math.max(m.burn || 0, 3);
    if (hasR('wildfire') && P.hp > 1) {
      P.hp--;
      addFloat(P.x, P.y, '-1', '#ff9f5a');
    }
  }
  danceHit();
  // Cleave (8.8): a fourth of the hit per rank.
  if (P.perks.cleave && RUN.active)
    RUN.mons
      .filter(o => o !== m && !o.dead && man(o, P) === 1)
      .forEach(o => {
        o.awake = 1;
        damageMon(o, Math.max(1, Math.ceil(last * 0.25 * P.perks.cleave)), false, 'melee');
      });
}
// Raises the word or number just put over a tile, clear of a move that shows there.
function liftFloat(x, y, up) {
  const f = FX.float[FX.float.length - 1];
  if (f && f.x === x && f.y0 === y) f.y -= up;
}
function dodgeFloat() {
  if (P.perks.slip) P.slip = 1;
  addFloat(P.x, P.y, 'dodge', '#c9bcc4');
  liftFloat(P.x, P.y, 0.6);
}
function hitP(m) {
  const B = MON[m.t],
    af = m.afx || [];
  beat(FXC.step);
  bump(m, P.x - m.x, P.y - m.y);
  beat(FXC.lunge);
  monSnd(m, 'atk');
  const raw = roll(m.atk);
  if (R() < dodgeP()) {
    hitStopsWalk();
    dodgeAnim(m);
    snd('dodge', m.x, m.y);
    dodgeFloat();
    addGuard(raw * (hasR('bell') ? 2 : 1));
    return;
  }
  slash(P.x, P.y, P.x - m.x, P.y - m.y, '#ff5a5a');
  {
    const sh = sharerAtP();
    if (sh) return hitAlly(m, sh, 1);
  }
  let d = Math.max(1, raw - defP());
  addGuard(raw - d);
  d = Math.round(d * hurtMul());
  d = Math.round(d * wrathM() * (wkOn(m) ? 1 - (m.wkA || 0.25) : 1));
  const mail = !!P.mail;
  hurtBy(m, d, cap(nm(m)));
  if (P.dead || !RUN.active) return;
  if (B.thief && P.gold > 0 && !m.flee) {
    const g = Math.min(P.gold, 8 + 2 * RUN.floor);
    P.gold -= g;
    m.loot = (m.loot | 0) + g;
    m.flee = 7;
    addFloat(P.x, P.y, `-${g} gold`, '#f5d04a');
    snd('gold', null, null, { pitch: 0.75, force: 1 });
    monSnd(m, 'alert', { force: 1, at: 0.08 });
    log(`${cap(nm(m))} snatches ${g} of your gold and runs!`, 'bad', SEEN);
  }
  if ((B.drain || af.indexOf('vampiric') >= 0) && m.hp < m.mhp)
    m.hp = Math.min(m.mhp, m.hp + Math.ceil(d / 2));
  if (B.poison && !hasR('ward')) {
    if (!P.poison) log('You are poisoned.', 'bad', SEEN);
    P.poison = Math.max(P.poison, B.poison);
  }
  let back = 0;
  if (P.perks.thorns) back += P.perks.thorns;
  if (hasR('spikes')) back += Math.floor(defP() * 0.5 * relN('spikes'));
  if (hasR('thornc')) back += raw;
  if (P.perks.jagged && mail) back += Math.round(spP() / 2);
  if (back && !m.dead) damageMon(m, back, false, 'thorn');
  if (P.perks.riposte && !m.dead && RUN.active && R() < 0.3) {
    log('Counter!', 'good', SEEN);
    attackMon(m, m.x - P.x, m.y - P.y);
  }
}
// T: who it is thrown at, you or a companion.
function lobAt(m, T = P) {
  const B = MON[m.t],
    ddx = m.x - T.x,
    ddy = m.y - T.y;
  if (!ddx && !ddy) return false;
  const dir = Math.abs(ddx) >= Math.abs(ddy) ? [Math.sign(ddx), 0] : [0, Math.sign(ddy)],
    perp = [dir[1], dir[0]];
  let pts = [];
  const at = (x, y) => {
    if (inb(x, y) && !solid(I(x, y)) && tiles[I(x, y)] !== 3 && !(x === m.x && y === m.y)) pts.push({ x, y });
  };
  if (B.lob === 'line') {
    for (let k = 1; k <= 3; k++) {
      const x = T.x + dir[0] * k,
        y = T.y + dir[1] * k;
      if (!inb(x, y) || solid(I(x, y)) || (x === m.x && y === m.y)) break;
      at(x, y);
    }
  } else if (B.lob === 'pair') {
    for (let k = 1; k <= 2; k++) {
      const x = T.x + dir[0] * k,
        y = T.y + dir[1] * k;
      if (!inb(x, y) || solid(I(x, y)) || (x === m.x && y === m.y)) break;
      at(x, y);
    }
  } else {
    const cx0 = T.x + dir[0],
      cy0 = T.y + dir[1];
    if (inb(cx0, cy0) && !solid(I(cx0, cy0))) {
      at(cx0, cy0);
      at(cx0 + perp[0], cy0 + perp[1]);
      at(cx0 - perp[0], cy0 - perp[1]);
    }
  }
  if (!pts.length) return false;
  // About a third of the time the throw also covers the tile you stand on, so waiting is not always safe.
  const onYou = R() < (TUNE('lobYou') ?? 0.33) && tiles[I(T.x, T.y)] !== 3;
  if (onYou) pts.unshift({ x: T.x, y: T.y });
  m.cd = B.lcd;
  faceDir(m, -ddx, -ddy);
  monAnim(m, 'throw');
  const dmg = Math.max(2, Math.round(m.atk * 1.3)),
    src = nm(m),
    pois = B.lob === 'wall' ? 3 : 0;
  snd('lob', m.x, m.y);
  monSnd(m, 'atk');
  for (const q of pts)
    if (!RUN.warn.some(w => w.x === q.x && w.y === q.y))
      RUN.warn.push({
        x: q.x,
        y: q.y,
        t: RUN.turn,
        d: dmg,
        src,
        poison: pois,
        burst: dmg,
        by: warnBy(m),
        snd: B.lob === 'pair' ? 'explosion' : B.lob === 'line' ? 'slam' : 'sporeBurst'
      });
  const mid = pts[Math.floor(pts.length / 2)];
  // The Sapper's bomb lies there until it blows.
  if (B.lob === 'pair') {
    const w = RUN.warn.find(
      w => w.x === mid.x && w.y === mid.y && w.src === src && w.t === RUN.turn && !w.bomb
    );
    if (w) {
      w.bomb = 1;
      w._at = fxT() + FXC.lunge + 240;
    }
  }
  // It leaves the hand once the arm comes round.
  FX.proj.push({
    x0: m.x,
    y0: m.y,
    x1: mid.x,
    y1: mid.y,
    t: fxT() + FXC.lunge,
    dur: 240,
    c: B.lob === 'wall' ? '#a8e070' : B.lob === 'pair' ? '#ffb04a' : '#efe2c6',
    ...(B.lob === 'pair' ? { pic: 'bomb', arc: 1 } : {})
  });
  if (T === P && vis[I(m.x, m.y)])
    log(
      (B.lob === 'line'
        ? `${cap(nm(m))} hurls bone spears into your path`
        : B.lob === 'pair'
          ? `${cap(nm(m))} lobs a bomb where you are about to step`
          : `${cap(nm(m))} puffs a spore cloud across your path`) + (onYou ? ', and onto you. Move!' : '.'),
      'bad'
    );
  return true;
}
// The shot itself, at you or a companion; it has arrived when this returns.
function shotFx(m, T, kind) {
  faceDir(m, T.x - m.x, T.y - m.y);
  monAnim(m, { arrow: 'shoot', hex: 'cast', fire: 'fire' }[kind]);
  beat(FXC.lunge);
  FX.proj.push({
    x0: m.x,
    y0: m.y,
    x1: T.x,
    y1: T.y,
    t: fxT(),
    dur: kind === 'hex' ? 260 : 180,
    c: { arrow: '#efe2c6', hex: '#c08cff', fire: '#ff8a3d' }[kind]
  });
  if (kind === 'fire') monSnd(m, 'atk');
  else {
    snd(kind === 'hex' ? 'hex' : 'shoot', m.x, m.y);
    if (kind === 'hex') monSnd(m, 'atk');
  }
  beat(kind === 'hex' ? 260 : 180);
}
function shootP(m, kind) {
  shotFx(m, P, kind);
  const what = kind === 'hex' ? 'hex' : kind === 'fire' ? 'fire' : 'arrow';
  const raw = roll(m.atk);
  if (R() < dodgeP()) {
    hitStopsWalk();
    dodgeAnim(m);
    snd('dodge');
    dodgeFloat();
    log(`You dodge ${nm(m)}'s ${what}.`, 'info', SEEN);
    addGuard(raw * (hasR('bell') ? 2 : 1));
    return;
  }
  {
    const sh = sharerAtP();
    if (sh) return hitAlly(m, sh, 1);
  }
  const df = kind === 'hex' ? (hasR('hexward') ? defP() : Math.floor(defP() / 2)) : defP();
  let d = Math.max(1, raw - df);
  addGuard(raw - d);
  d = Math.round(d * hurtMul());
  d = Math.round(d * wrathM() * (wkOn(m) ? 1 - (m.wkA || 0.25) : 1));
  hurtBy(m, d, `${cap(nm(m))}'s ${what}`);
  if (kind === 'fire' && RUN.active && !fireproof()) {
    if (!P.burn) log('You catch fire!', 'bad', SEEN);
    P.burn = Math.max(P.burn, 2);
  }
}
