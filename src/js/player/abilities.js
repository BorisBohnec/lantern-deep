let aim = null,
  toastT = 0;
function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('on'), 2600);
}
function say(msg) {
  snd('denied', null, null, { now: 1 });
  log(msg, 'info');
  toast(msg);
}
function aimMove(dx, dy) {
  if (!aim) return;
  const cx0 = aim.cur % MW,
    cy0 = (aim.cur - cx0) / MW;
  let best = null,
    bs = 1e9;
  for (const i of aim.valid) {
    if (i === aim.cur) continue;
    const x = i % MW,
      y = (i - x) / MW,
      vx = x - cx0,
      vy = y - cy0,
      along = vx * dx + vy * dy;
    if (along <= 0) continue;
    const perp = Math.abs(vx * dy - vy * dx),
      sc = along + perp * 2.2;
    if (sc < bs) {
      bs = sc;
      best = i;
    }
  }
  if (best != null) {
    aim.cur = best;
    showAimBar();
  }
}
function aimLabel() {
  if (!aim) return '';
  const A = ABIL[aim.id],
    x = aim.cur % MW,
    y = (aim.cur - x) / MW,
    m = monAt(x, y);
  if (m) return nm(m);
  const pc = (RUN.petCorpses || []).find(c => c.x === x && c.y === y);
  if (pc) return `your ${BEAST[pc.kind].n}'s remains`;
  if (A.tg === 'corpse') {
    if (x === P.x && y === P.y) return 'yourself: call your thralls back';
    const th = (RUN.allies || []).find(a => !a.dead && !a.pet && a.x === x && a.y === y);
    if (th) return th.champ ? 'your champion: release it' : 'your thrall: release it';
    const c = (RUN.corpses || []).find(c => c.x === x && c.y === y);
    if (!c) return 'that spot: your thralls guard it';
    return c && c.t && MON[c.t]
      ? `the ${MON[c.t].n.toLowerCase()} remains (1 charge)`
      : 'the bones there (1 charge)';
  }
  return 'the marked tile';
}
function useAbility(slot) {
  slot = slot | 0;
  if (!RUN || !RUN.active || P.dead || modal) return;
  cancelWalk();
  const id = pAbs()[slot],
    A = ABIL[id];
  if (!A) return;
  if (aim) {
    if (aim.slot === slot) {
      confirmAim(aim.cur);
      return;
    }
    cancelAim();
  }
  P.cds = P.cds || [0, 0];
  if (id === 'coin' && P.gold < 1) {
    say('You have no gold to throw.');
    return;
  }
  if ((id === 'deton' || id === 'bonearm') && !(RUN.allies || []).some(a => !a.dead && !a.pet)) {
    say(`You have no undead to ${id === 'deton' ? 'detonate' : 'wear'}. Raise some first.`);
    return;
  }
  if (id === 'sac' && !P.ess && !pets().length) {
    say('You have no companion to sacrifice.');
    return;
  }
  const cowerOk =
    id === 'tame' && P.cls === 'tamer' && RUN.mons.some(m => m.subdued && !m.dead && man(m, P) === 1);
  // Blood ink pays for an ability that recharges or lacks mana; finishCast takes the health.
  const cool = P.cds[slot] > 0 && !cowerOk,
    dry = !!A.ch && (P.charges || 0) < costOf(id),
    orders = id === 'raise' && (RUN.allies || []).some(a => !a.dead && !a.pet);
  inkPay = 0;
  if (hasR('ink') && (cool || dry)) {
    if (P.hp > inkCost()) {
      inkPay = inkCost();
      inkCool = cool;
    } else if (cool || !orders) {
      say(`Blood ink wants ${inkCost()} health for ${A.n}, and it never takes your last.`);
      return;
    }
  }
  if (cool && !inkPay) {
    say(`${A.n} recharges in ${P.cds[slot]} turn${P.cds[slot] > 1 ? 's' : ''}.`);
    return;
  }
  if (dry && !inkPay && !orders) {
    say(
      P.cls === 'necro'
        ? 'You are out of bone charges. New floors, fountains, level-ups and slain elites restore them.'
        : `${A.n} needs ${costOf(id)} mana. When you run dry it trickles back, 1 every 10 turns; new floors, fountains and level-ups restore it.`
    );
    return;
  }
  if (A.tg === 'none') {
    if (cast(id, null)) finishCast(slot, id);
    return;
  }
  if (id === 'sic' && !pets().length) {
    say(
      (RUN.petCorpses || []).length
        ? 'Your companion has fallen. Stand by its remains and use Tame to bring it back.'
        : 'You have no companion. Tame a weakened beast.'
    );
    return;
  }
  if (id === 'tame' && (P.tameCh | 0) <= 0) {
    say('No tames left on this floor. They come back on the next floor.');
    return;
  }
  if (id === 'tox' && toxLeft() <= 0) {
    say('No vials left on this floor. You brew 2 more on the next floor.');
    return;
  }
  const vt = targets(id);
  if (!vt.length && id === 'tame') {
    say(
      `Tame needs an adjacent beast under 40% health${P.perks.whisper ? ' or asleep' : ''}, or your companion's remains.`
    );
    return;
  }
  if (!vt.length && id === 'sic') {
    say('No foe in sight within 6 tiles that your companion can get next to.');
    return;
  }
  if (!vt.length) {
    say(
      {
        ally: 'None of your undead is in sight within 7 tiles.',
        pet: 'Your companion is not in sight.',
        foe: `No foe in range for ${A.n}.`,
        tile: 'No open tile in range.',
        area: 'Nothing in sight to aim at.',
        line: 'No open line to charge along.',
        corpse: 'No corpse within reach. Slain foes leave them.'
      }[A.tg]
    );
    return;
  }
  aim = { slot, id, valid: vt, cur: defaultTarget(id, vt) };
  showAimBar();
  renderUI();
}
// When frame k of the hero's animation for an ability ends (ms), or 0 without one: what the ability's effects wait for.
const artWait = (id, k) => {
  const A = HART[P.cls];
  return (A && A.T && A.T[id] && A.T[id][k]) || 0;
};
// Where a shot leaves the hero, out tiles ahead and up tiles above. The drawn heroes only ever point left or right.
function fromHand(out, up) {
  const [sx, sy] = HART[name3d(P.cls)]?.dirs ? SIDES[fdOf(P)] : [P.face, 0];
  return { x0: P.x + out * sx, y0: P.y - up + out * sy * 0.6 };
}
// When each frame of the hero's animation ends, if the ability sets it (artAnim).
let castArt = null;
let inkPay = 0,
  inkCool = false;
let freeCast = false,
  castRefund = false;
function finishCast(slot, id) {
  const A = ABIL[id];
  RUN.did |= 2;
  P.abT = RUN.turn;
  tutEv('abil');
  artAnim(id, castArt);
  castGlyph(castAt);
  abilitySnd(id);
  if (id === 'tame') P.tameCh = Math.max(0, (P.tameCh | 0) - 1);
  if (id === 'tox') P.toxCh = Math.max(0, toxLeft() - 1);
  if (inkPay && (inkCool || !freeCast) && RUN.active && !P.dead) {
    const h = Math.min(inkPay, P.hp - 1);
    P.hp -= h;
    addFloat(P.x, P.y, '-' + h, '#c08cff');
    addBurst(P.x, P.y, '#b40a3a', 10);
    log(`You write ${A.n} in blood: ${h} health.`, 'bad');
  }
  inkPay = 0;
  if (A.ch && !freeCast) P.charges = Math.max(0, (P.charges || 0) - costOf(id));
  freeCast = false;
  const rf = castRefund;
  castRefund = false;
  const echo = !rf && hasR('echo') && R() < 0.15 * relN('echo');
  if (echo) {
    addFloat(P.x, P.y - 0.4, 'echo!', '#c08cff');
    log(`The echo stone hums: ${A.n} is ready again.`, 'good');
  }
  if (
    id === 'step' ||
    id === 'hook' ||
    id === 'snare' ||
    (id === 'sac' && P.ess && ESS[P.ess] && ESS[P.ess].free && RUN._sacJ !== RUN.turn)
  ) {
    P.cds[slot] = echo || rf ? 0 : abilCd(id);
    computeFOV();
    flow();
    saveRun();
    renderUI();
    return;
  }
  // An ability that takes a turn is loud; free ones (Shadowstep, Snare...) are not.
  RUN.noise = 'fight';
  P.cds[slot] = echo || rf ? 0 : abilCd(id) + 1;
  endTurn();
}
// A trophy is the same for every beast, plus its kind's gift: it never scales with the beast's stats.
function sacGain(a) {
  const e = ESS[a.kind] || ESS.wolf,
    b = P.perks.bond ? BONDT : { hp: 0, atk: 0 };
  return {
    hp: TROPHY.hp + b.hp + (e.st.hp || 0),
    atk: TROPHY.atk + b.atk + (e.st.atk || 0),
    def: e.st.def || 0,
    crit: e.st.crit || 0,
    dodge: e.st.dodge || 0
  };
}
const gainTxt = g =>
  [
    `+${g.hp} max health`,
    g.atk ? `+${g.atk} attack` : '',
    g.def ? `+${g.def} defense` : '',
    g.crit ? `+${Math.round(g.crit * 100)}% critical` : '',
    g.dodge ? `+${Math.round(g.dodge * 100)}% dodge` : ''
  ]
    .filter(Boolean)
    .join(', ');
function sacrifice(a) {
  const k = a.kind,
    e = ESS[k] || ESS.wolf,
    G = sacGain(a),
    gh = G.hp,
    ga = G.atk;
  P.mhp += gh;
  P.hp = Math.min(P.mhp, P.hp + gh);
  P.atk += ga;
  if (G.def) P.def += G.def;
  if (G.crit) P.crit += G.crit;
  if (G.dodge) P.dodge += G.dodge;
  P.essB = P.essB || {};
  P.essB[k] = G;
  const old = P.ess;
  P.ess = k;
  applySub(P.sub || null);
  a.dead = 1;
  RUN.allies = RUN.allies.filter(q => !q.dead);
  RUN.petDown = (RUN.petDown || []).filter(q => q.kind !== k);
  RUN.banned = RUN.banned || {};
  RUN.banned[k === 'cerbpup' ? 'cerberus' : k] = 1;
  addBurst(a.x, a.y, '#e5414f', 22);
  zapFx(a.x, a.y, P.x, P.y, '#e5414f', 220);
  beat(120);
  FX.flash = { t: fxT(), c: '#e5414f' };
  shake(6);
  hitStop(120);
  ringIn(P.x, P.y, '#e5414f', 1.6, { w: 0.14, dur: 340 });
  ring(P.x, P.y, '#e5414f', 1.4, { gnd: 1, dur: 500 });
  motes(P.x, P.y, '#ff6b6b', 14);
  addFloat(P.x, P.y, 'trophy', '#e5414f', 1.3);
  banner(
    'TROPHY: ' + e.n.toUpperCase(),
    `Your ${petN(a)} is part of you now: ${gainTxt(G)}, and ${e.gift}.`,
    '#e5414f'
  );
  log(
    `You take your ${petN(a)}'s heart as a trophy: ${gainTxt(G)}, and ${e.gift}. Your second ability is now ${e.n}${old && ESS[old] ? ` (replacing ${ESS[old].n})` : ''}. No ${petN(a)} will follow you again this run.`,
    'good'
  );
  P.cds = P.cds || [0, 0];
  P.cds[1] = 0;
  RUN._sacJ = RUN.turn;
  saveRun();
  renderUI();
  return 'sac';
}
function essHit(m, k, g) {
  damageMon(m, Math.max(1, Math.round(roll(atkP() * k) * dmgMul(m) * (g || 1)) - m.def), false, 'ability');
}
function essCast(k, t, g) {
  const m = t ? monAt(t.x, t.y) : null;
  castSnd = 'essence';
  const far = (k === 'ashcat' || k === 'boar') && m && man(m, P) > 1;
  if (m && man(m, P) <= 2 && !far) {
    bump(P, Math.sign(m.x - P.x), Math.sign(m.y - P.y));
    beat(FXC.lunge);
  }
  if (k === 'rat') {
    if (!t || occupied(t.x, t.y)) return false;
    addBurst(P.x, P.y, '#b9aa95', 10);
    ghost(P.cls, P.x, P.y, P.face < 0, 0, 0.6);
    const x0 = P.x,
      y0 = P.y;
    P.x = t.x;
    P.y = t.y;
    slideTo(P, x0, y0, fxT(), 130);
    beat(130);
    pickup();
    const tr = trapAt(P.x, P.y);
    if (tr) springTrap(tr);
    log('You scurry away.', 'good');
    return true;
  }
  if (k === 'bat') {
    P.bbite = 1;
    addBurst(P.x, P.y, '#e5414f', 10);
    log('Your next hit will drink deep.', 'good');
    return true;
  }
  if (k === 'spider') {
    if (!m) return false;
    if (isMini(m)) {
      say(`A web cannot hold ${nm(m)}. Only a blow on the glowing side stuns it.`);
      return false;
    }
    m.sres = 0;
    stunLook(m, 'web');
    m.stun = Math.max(m.stun || 0, MON[m.t].boss ? 1 : 2);
    m.stunN = 1;
    m.sres = MON[m.t].boss ? 8 : 0;
    m.awake = 1;
    FX.proj.push({ x0: P.x, y0: P.y, x1: m.x, y1: m.y, t: fxT(), dur: 200, c: '#e9e4f0' });
    beat(200);
    addFloat(m.x, m.y, 'webbed', '#e9e4f0');
    log(`A web pins ${nm(m)}.`, 'good');
    return true;
  }
  if (k === 'hound') {
    if (!m) return false;
    FX.proj.push({ x0: P.x, y0: P.y, x1: m.x, y1: m.y, t: fxT(), dur: 200, c: '#ff8a3d', big: 1 });
    beat(200);
    for (const o of RUN.mons.slice())
      if (!o.dead && cheb(o, m) <= 1) {
        essHit(o, 1.2, g);
        if (!o.dead) o.burn = Math.max(o.burn || 0, 3);
      }
    addBurst(m.x, m.y, '#ff8a3d', 16);
    log('You breathe fire.', 'good');
    return true;
  }
  if (k === 'slime') {
    P.acid = 6;
    addBurst(P.x, P.y, '#a8e070', 12);
    log('Acid coats your weapon for 6 turns.', 'good');
    return true;
  }
  if (k === 'puffcap') {
    const adj = RUN.mons.filter(o => !o.dead && cheb(o, P) <= 2 && o.st !== 'statue');
    if (!adj.length) {
      say('No foe within 2 tiles to poison.');
      return false;
    }
    for (const o of adj) {
      o.poison = Math.max(o.poison || 0, 4);
      o.awake = 1;
      addBurst(o.x, o.y, '#7ee06a', 8);
    }
    ring(P.x, P.y, '#7ee06a', 2.4, { w: 0.16, dur: 420 });
    log(`Spores choke ${adj.length} foe${adj.length > 1 ? 's' : ''}.`, 'good');
    return true;
  }
  if (k === 'troll') {
    P.brute = 1;
    addBurst(P.x, P.y, '#c9a06a', 12);
    log('You gather a brutal blow.', 'good');
    return true;
  }
  if (k === 'ashcat' || k === 'boar') {
    if (!m) return false;
    if (man(m, P) > 1) {
      const sp = leapSpot(m);
      if (!sp) return false;
      addBurst(P.x, P.y, '#c9bcc4', 8);
      // The cat pounces in an arc, the boar charges low; the blow lands as you do.
      jumpP(sp, k === 'boar' ? 0.12 : 0.6);
      pickup();
      bump(P, Math.sign(m.x - P.x), Math.sign(m.y - P.y));
      beat(40);
    }
    lookAt(m);
    essHit(m, k === 'boar' ? 2 : 1.5, g);
    if (k === 'boar' && !m.dead) stunMon(m, 1);
    shake(5);
    log(k === 'boar' ? `You gore ${nm(m)}.` : `You pounce on ${nm(m)}.`, 'good');
    return true;
  }
  if (k === 'harpy') {
    const adj = RUN.mons.filter(
      o => !o.dead && cheb(o, P) === 1 && !MON[o.t].boss && !MON[o.t].rooted && o.st !== 'statue'
    );
    if (!adj.length) {
      say('No foe next to you to blow away.');
      return false;
    }
    for (const o of adj) {
      const sx = Math.sign(o.x - P.x),
        sy = Math.sign(o.y - P.y);
      for (let s2 = 0; s2 < 2; s2++) {
        const nx = o.x + sx,
          ny = o.y + sy;
        if (!canStep(nx, ny) || itemAt(nx, ny)) break;
        o.x = nx;
        o.y = ny;
      }
      o.awake = 1;
      addFloat(o.x, o.y, 'gust', '#d9e4ff');
    }
    addBurst(P.x, P.y, '#d9e4ff', 16);
    log(`A gust throws back ${adj.length} foe${adj.length > 1 ? 's' : ''}.`, 'good');
    return true;
  }
  if (k === 'gorger') {
    if (!m || man(m, P) > 1) return false;
    const h0 = m.hp;
    essHit(m, 1.5, g);
    const h = Math.round(Math.max(0, h0 - Math.max(0, m.hp)) / 2);
    if (h > 0) healP(h);
    log(`You devour a chunk of ${nm(m)}.`, 'good');
    return true;
  }
  if (k === 'frostfang') {
    const adj = RUN.mons.filter(o => !o.dead && cheb(o, P) === 1 && o.st !== 'statue' && !isMini(o));
    if (!adj.length) {
      say('No foe around you to freeze. Guardians and the King cannot be frozen.');
      return false;
    }
    for (const o of adj) {
      if (stunMon(o, 2, 'ice')) addFloat(o.x, o.y, 'frozen', '#a8f0ff');
    }
    addBurst(P.x, P.y, '#a8f0ff', 18);
    log('Frost bursts out around you.', 'good');
    return true;
  }
  if (k === 'cerbpup') {
    const adj = RUN.mons.filter(o => !o.dead && cheb(o, P) === 1 && o.st !== 'statue');
    if (!adj.length) {
      say('No foe around you to bite.');
      return false;
    }
    for (const o of adj) {
      essHit(o, 1.5, g);
      if (!o.dead) o.burn = Math.max(o.burn || 0, 3);
    }
    addBurst(P.x, P.y, '#ff8a3d', 18);
    log('Three heads bite at once.', 'good');
    return true;
  }
  if (k === 'wolf') {
    P.howl = RUN.turn + 6;
    addBurst(P.x, P.y, '#c9bcc4', 14);
    log('You howl: +3 attack for 6 turns.', 'good');
    return true;
  }
  return false;
}
// Blood gale: rage for every foe the axe hits.
function spinRage(n) {
  if (!P.perks.gale || !n || P.rage >= rageCap()) return;
  P.rage = Math.min(rageCap(), (P.rage | 0) + n);
  P.rageAct = RUN.turn;
  addFloat(P.x, P.y - 0.8, 'rage ' + P.rage, '#ff6b4a');
}
function spinHit(first) {
  const adj = RUN.mons.filter(m => !m.dead && cheb(m, P) === 1 && !(m.st === 'statue' && !m.awake));
  spinFx(P.x, P.y, '#e9dcc0');
  snd('whirl', null, null, { now: 1 });
  if (adj.length) {
    beat(90);
    hitStop(60);
  }
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * 6.28;
    FX.parts.push({
      x: P.x + 0.5 + Math.cos(a) * 0.6,
      y: P.y + 0.5 + Math.sin(a) * 0.6,
      vx: Math.cos(a + 1.6) * 3,
      vy: Math.sin(a + 1.6) * 3,
      c: '#e9dcc0',
      t: fxT(),
      life: 280,
      g: 0
    });
  }
  if (adj.length) shake(5);
  for (const m of adj) {
    damageMon(m, Math.max(1, Math.round(roll(atkP()) * dmgMul(m) * grim()) - m.def), false, 'ability');
    // Unending: only the first of the five turns stuns.
    if (!m.dead && P.perks.unend && first) stunMon(m, 1);
  }
  spinRage(adj.length);
  // One Whirlwind spin counts its kills over all its turns.
  P.spinK = (P.spinKid === P.spinId ? P.spinK | 0 : 0) + adj.filter(m => m.dead).length;
  P.spinKid = P.spinId;
  tallySet('whirl', P.spinK);
}
function hookSpot(m) {
  const elite = isElite(m),
    want = elite ? 2 : 1;
  if (man(m, P) <= want) return null;
  let best = null,
    bd = 1e9;
  for (let y = P.y - want; y <= P.y + want; y++)
    for (let x = P.x - want; x <= P.x + want; x++) {
      if (
        !inb(x, y) ||
        man({ x, y }, P) !== want ||
        !canStep(x, y) ||
        (itemAt(x, y) && isBlock(itemAt(x, y)))
      )
        continue;
      if (!los(P.x, P.y, x, y)) continue;
      const v = man({ x, y }, m);
      if (v < bd) {
        bd = v;
        best = { x, y };
      }
    }
  return best;
}
// 9.2: one snare at a time, and it falls apart after this many turns (expiry in world/turn.js).
const SNARE_T = 10;
// It catches the foe that steps on it and every foe next to that one.
function snareCheck(m) {
  const i = (RUN.snares || []).findIndex(q => q.x === m.x && q.y === m.y);
  if (i < 0) return;
  RUN.snares.splice(i, 1);
  const near = RUN.mons.filter(o => o !== m && !o.dead && o.st !== 'statue' && cheb(o, m) <= 1);
  addBurst(m.x, m.y, '#c9bcc4', 12);
  ring(m.x, m.y, '#e9d6a4', 1.8, { gnd: 1 });
  if (vis[I(m.x, m.y)]) log(`${cap(nm(m))} steps into your snare!`, 'good');
  for (const o of [m, ...near]) snareHit(o);
}
function snareHit(m) {
  const d = Math.max(1, Math.round(roll(atkP() * (P.perks.barbs ? 1.5 : 1)) * dmgMul(m)));
  damageMon(m, d, false, 'ability');
  if (!m.dead) {
    stunMon(m, P.perks.barbs ? 4 : 3, 'trap');
    if (P.cls === 'rogue') {
      for (const o of RUN.mons)
        if (o !== m && o.mark) {
          o.mark = 0;
          o.markB = 0;
        }
      m.mark = RUN.turn + 4;
      m.markB = 1;
      addFloat(m.x, m.y - 0.4, 'marked', '#ff5a5a');
    }
  }
}
function baitAct(m) {
  const b = RUN.bait;
  if (!b || RUN.turn > b.t || !TAMEABLE[m.t]) return false;
  if (m.eat > 0) {
    m.eat--;
    m.fed = 1;
    if (!m.eat && show[I(m.x, m.y)]) addFloat(m.x, m.y, 'fed', '#e58a7a');
    return true;
  }
  if (m.ate) return false;
  const dd = cheb(m, b);
  if (dd > 7) return false;
  if (!m.lure) {
    if (!los(m.x, m.y, b.x, b.y)) return false;
    m.lure = 1;
  }
  if (dd <= 1) {
    m.eat = 3;
    m.ate = 1;
    m.fed = 1;
    if (show[I(m.x, m.y)]) addFloat(m.x, m.y, 'eating', '#e58a7a');
    return true;
  }
  let best = null,
    bd = 1e9;
  for (const [dx, dy] of DIRS) {
    const x = m.x + dx,
      y = m.y + dy;
    if (!canStep(x, y) || (x === P.x && y === P.y) || blockAt(x, y)) continue;
    const v = cheb({ x, y }, b) * 10 + man({ x, y }, b);
    if (v < bd) {
      bd = v;
      best = { x, y };
    }
  }
  if (best) {
    if (best.x !== m.x) m.face = best.x < m.x ? -1 : 1;
    m.x = best.x;
    m.y = best.y;
  }
  return true;
}
// The hero flies to a tile in an arc h tiles high; the timeline moves on to the landing.
function jumpP(q, h) {
  P._jump = { t: fxT(), dur: 220, x0: P.x, y0: P.y, h };
  P._slide = null;
  P.x = q.x;
  P.y = q.y;
  P._dx = P.x;
  P._dy = P.y;
  beat(220);
}
function leapSpot(m) {
  let best = null,
    bd = 99;
  for (const [dx, dy] of DIRS) {
    const x = m.x + dx,
      y = m.y + dy;
    if (!inb(x, y)) continue;
    const t = tiles[I(x, y)];
    if (t !== 1 && t !== 2 && t !== 4) continue;
    if (monAt(x, y) || allyAt(x, y) || blockAt(x, y)) continue;
    // 9.0: against a miniboss you come down on its glowing side when there is room.
    const v =
      Math.abs(x - P.x) + Math.abs(y - P.y) + (isMini(m) && m.ws != null && !onWeak(m, { x, y }) ? 50 : 0);
    if (v < bd) {
      bd = v;
      best = { x, y };
    }
  }
  return best;
}
function targets(id) {
  const A = ABIL[id],
    out = [];
  if (A.tg === 'ally') {
    for (const a of RUN.allies || [])
      if (!a.dead && !a.pet && vis[I(a.x, a.y)] && man(a, P) <= A.r) out.push(I(a.x, a.y));
    return out;
  }
  if (A.tg === 'pet') {
    for (const a of pets()) if (vis[I(a.x, a.y)] && man(a, P) <= A.r) out.push(I(a.x, a.y));
    return out;
  }
  if (A.tg === 'foe') {
    for (const m of RUN.mons) {
      if (m.dead || !vis[I(m.x, m.y)] || man(m, P) > A.r) continue;
      if (
        (id === 'leap' || (id === 'sac' && (P.ess === 'ashcat' || P.ess === 'boar'))) &&
        man(m, P) > 1 &&
        !leapSpot(m)
      )
        continue;
      if (
        id === 'hook' &&
        (MON[m.t].boss || MON[m.t].rooted || m.st === 'statue' || man(m, P) > (P.perks.longchain ? 6 : 4))
      )
        continue;
      if (id === 'sic' && !pets().some(a => sicSpot(a, m))) continue;
      if (id === 'tame' && (!canTame(m) || ((P.cds || [0, 0])[TAME_I_()] > 0 && !m.subdued))) continue;
      out.push(I(m.x, m.y));
    }
  }
  if (id === 'tame' && (P.sub === 'soul' || pAbs().indexOf('sac') >= 0))
    for (const a of pets()) {
      const i = I(a.x, a.y);
      if (man(a, P) <= 1 && out.indexOf(i) < 0) out.push(i);
    }
  if (id === 'tame' && !((P.cds || [0, 0])[TAME_I_()] > 0))
    for (const c of RUN.petCorpses || []) {
      const i = I(c.x, c.y);
      if (man(c, P) <= 1 && !monAt(c.x, c.y) && out.indexOf(i) < 0) out.push(i);
    }
  if (A.tg === 'foe') {
  } else if (A.tg === 'tile') {
    for (let y = P.y - A.r; y <= P.y + A.r; y++)
      for (let x = P.x - A.r; x <= P.x + A.r; x++) {
        if (!inb(x, y)) continue;
        const i = I(x, y),
          t = tiles[i];
        if (
          vis[i] !== 1 ||
          (t !== 1 && t !== 2 && t !== 4) ||
          man({ x, y }, P) > A.r ||
          occupied(x, y) ||
          dist[i] < 0
        )
          continue;
        if (
          (id === 'snare' || id === 'bait') &&
          (itemAt(x, y) ||
            t === 4 ||
            (id === 'snare' && (RUN.snares || []).some(q => q.x === x && q.y === y)))
        )
          continue;
        out.push(i);
      }
  } else if (A.tg === 'area') {
    for (let y = P.y - A.r; y <= P.y + A.r; y++)
      for (let x = P.x - A.r; x <= P.x + A.r; x++) {
        if (!inb(x, y)) continue;
        const i = I(x, y);
        if (vis[i] !== 1 || solid(i) || man({ x, y }, P) > A.r) continue;
        out.push(i);
      }
  } else if (A.tg === 'line') {
    for (const [dx, dy] of DIRS)
      for (let k = 1; k <= A.r; k++) {
        const x = P.x + dx * k,
          y = P.y + dy * k;
        if (!inb(x, y)) break;
        const i = I(x, y);
        if (solid(i) || tiles[i] === 3 || blockAt(x, y) || allyAt(x, y)) break;
        out.push(i);
        if (monAt(x, y)) break;
      }
  } else if (A.tg === 'corpse') {
    for (const c of RUN.corpses || []) {
      const i = I(c.x, c.y);
      if (vis[i] === 1 && man(c, P) <= A.r && !occupied(c.x, c.y) && out.indexOf(i) < 0) out.push(i);
    }
    if (id === 'raise' && (RUN.allies || []).some(a => !a.dead && !a.pet)) {
      out.push(I(P.x, P.y));
      for (const a of RUN.allies)
        if (!a.dead && !a.pet && vis[I(a.x, a.y)] && out.indexOf(I(a.x, a.y)) < 0) out.push(I(a.x, a.y));
      for (let y = P.y - 8; y <= P.y + 8; y++)
        for (let x = P.x - 8; x <= P.x + 8; x++) {
          if (!inb(x, y)) continue;
          const i = I(x, y);
          if (
            vis[i] !== 1 ||
            man({ x, y }, P) > 8 ||
            (tiles[i] !== 1 && tiles[i] !== 4 && tiles[i] !== 2) ||
            occupied(x, y) ||
            out.indexOf(i) >= 0
          )
            continue;
          out.push(i);
        }
    }
  }
  return out;
}
function defaultTarget(id, vt) {
  const A = ABIL[id],
    xy = i => ({ x: i % MW, y: (i - (i % MW)) / MW });
  const foes = RUN.mons.filter(m => !m.dead && vis[I(m.x, m.y)]).sort((a, b) => man(a, P) - man(b, P));
  if (id === 'bonearm') {
    const gain = i => {
      const p = xy(i),
        g = mailOf(RUN.allies.find(a => !a.dead && !a.pet && a.x === p.x && a.y === p.y));
      return g.hp + g.atk * 4;
    };
    // The best armour, but the champion only when nothing else is left.
    const isCh = i => RUN.allies.some(a => !a.dead && a.champ && I(a.x, a.y) === i);
    return vt.slice().sort((a, b) => isCh(a) - isCh(b) || gain(b) - gain(a))[0];
  }
  if (A.tg === 'ally') {
    let best = vt[0],
      bn = -1;
    for (const i of vt) {
      const p = xy(i),
        n = foes.filter(m => cheb(m, p) <= 1).length - (cheb(p, P) <= 1 ? 2 : 0);
      if (n > bn) {
        bn = n;
        best = i;
      }
    }
    return best;
  }
  if (A.tg === 'pet') return vt[0];
  if (id === 'mark' || id === 'dmark') {
    const tgt = foes
      .filter(m => vt.indexOf(I(m.x, m.y)) >= 0)
      .sort(
        (a, b) =>
          (MON[b.t].boss ? 1 : 0) - (MON[a.t].boss ? 1 : 0) ||
          (isElite(b) ? 1 : 0) - (isElite(a) ? 1 : 0) ||
          man(a, P) - man(b, P)
      )[0];
    if (tgt) return I(tgt.x, tgt.y);
  }
  if (id === 'bait' && foes.length) {
    let best = vt[0],
      bd = 1e9;
    for (const i of vt) {
      const p = xy(i);
      const d2 = Math.abs(man(p, foes[0]) - 2) + man(p, P) * 0.1;
      if (d2 < bd) {
        bd = d2;
        best = i;
      }
    }
    return best;
  }
  if (A.tg === 'foe' || A.tg === 'area')
    for (const m of foes) {
      const i = I(m.x, m.y);
      if (vt.indexOf(i) >= 0) return i;
    }
  if (A.tg === 'line') {
    const mi = vt.find(i => {
      const p = xy(i);
      return monAt(p.x, p.y);
    });
    if (mi != null) return mi;
  }
  if (A.tg === 'corpse') {
    const cs = vt.filter(i => (RUN.corpses || []).some(c => I(c.x, c.y) === i) && !allyAt(xy(i).x, xy(i).y));
    if (cs.length) {
      let best = cs[0],
        bd = 1e9;
      for (const i of cs) {
        const d = man(xy(i), P);
        if (d < bd) {
          bd = d;
          best = i;
        }
      }
      return best;
    }
    if (RUN.rally && vt.indexOf(I(P.x, P.y)) >= 0) return I(P.x, P.y);
    const f0 = foes[0];
    let best = vt[0],
      bd = 1e9;
    for (const i of vt) {
      const p = xy(i);
      if (allyAt(p.x, p.y) || (p.x === P.x && p.y === P.y)) continue;
      const d = f0 ? man(p, f0) : Math.abs(man(p, P) - 4);
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    return best;
  }
  if (A.tg === 'tile' && !foes.length) {
    let best = vt[0],
      bd = -1;
    for (const i of vt) {
      const d = man(xy(i), P);
      if (d > bd) {
        bd = d;
        best = i;
      }
    }
    return best;
  }
  // Frost step is an escape: aim away from the foes.
  if (id === 'mshield') {
    const gap = i => Math.min(...foes.map(m => man(xy(i), m)));
    return vt.reduce((a, b) => (gap(b) > gap(a) ? b : a));
  }
  if (A.tg === 'tile') {
    let best = vt[0],
      bd = 1e9;
    for (const i of vt) {
      const d = man(xy(i), foes[0]);
      if (d >= 1 && d < bd) {
        bd = d;
        best = i;
      }
    }
    return best;
  }
  let best = vt[0],
    bd = -1;
  for (const i of vt) {
    const d = man(xy(i), P);
    if (d > bd) {
      bd = d;
      best = i;
    }
  }
  return best;
}
function showAimBar() {
  if (!aim) return;
  const A = ABIL[aim.id],
    k = aim.key || (aim.slot ? 'E' : 'Q');
  $('#aimbar').hidden = false;
  document.body.classList.add('aiming');
  $('#aimtxt').innerHTML = coarseQ.matches
    ? `<b>${A.n}</b> on ${aimLabel()}. Tap <b>Use</b>, or tap another lit tile. Tap anywhere else to cancel.`
    : `<b>${A.n}</b> on ${aimLabel()}. Press <b>${k}</b> again or click a lit tile to use it. Arrows pick another target. <b>Esc</b>, right-click or a click elsewhere cancels.`;
  $('#aimgo').textContent = coarseQ.matches ? 'Use' : `Use (${k})`;
  $('#aimx').textContent = coarseQ.matches ? 'Cancel' : 'Cancel (Esc)';
}
function cancelAim() {
  if (!aim) return;
  aim = null;
  $('#aimbar').hidden = true;
  document.body.classList.remove('aiming');
  renderUI();
}
function confirmAim(i) {
  if (!aim) return;
  freeCast = false;
  if (i == null || aim.valid.indexOf(i) < 0) {
    cancelAim();
    toast('Cancelled.');
    return;
  }
  const slot = aim.slot,
    id = aim.id,
    itm = aim.item;
  aim = null;
  $('#aimbar').hidden = true;
  document.body.classList.remove('aiming');
  if (itm) {
    if (!useAimedItem(itm, { x: i % MW, y: (i - (i % MW)) / MW })) renderUI();
    return;
  }
  if (cast(id, { x: i % MW, y: (i - (i % MW)) / MW })) finishCast(slot, id);
  else renderUI();
}
function cast(id, t) {
  fxStart();
  castSnd = 0;
  castArt = null;
  castAt = { t: now(), x: P.x, y: P.y };
  const g = grim(),
    arc = 1 + 0.2 * (P.perks.arcane | 0);
  if (id === 'bash') {
    const sb = P.sub,
      slam = P.perks.slam ? defP() : 0,
      adj = RUN.mons.filter(m => !m.dead && (sb === 'warden' ? cheb(m, P) : man(m, P)) === 1);
    if (!adj.length) {
      log('No foe is close enough to bash.', 'info');
      return false;
    }
    log(`You slam your shield into ${adj.length > 1 ? adj.length + ' foes' : nm(adj[0])}.`, 'good');
    // The shield drives into each foe: a lunge at the first, then one heavy impact for all.
    // A parry: he takes the foe's weight on the shield first, then whips it aside in a wide arc (10.0).
    beat(Math.max(0, artWait('bash', 1) - FXC.lunge));
    bump(P, Math.sign(adj[0].x - P.x), Math.sign(adj[0].y - P.y));
    beat(FXC.lunge);
    shake(11);
    kick(adj[0].x - P.x, adj[0].y - P.y, 6);
    hitStop(sb === 'exec' ? 130 : 115);
    for (const m of adj) {
      // Small sparks only: the swing itself must stay readable.
      spark(m.x, m.y, sb === 'exec' ? '#ff5a5a' : '#c9ccd6');
    }
    ring(P.x, P.y, '#c9ccd6', 1.3, { gnd: 1, dur: 360 });
    if (sb === 'exec') {
      let ex = 0;
      // Executioner's coin stacks (8.6): its 25% adds to Execute's threshold (30%, Headsman 40%).
      const th = (P.perks.headsman ? 0.4 : TUNE('execT') || 0.3) + (hasR('execoin') ? 0.25 : 0);
      adj.forEach(m => {
        damageMon(m, Math.max(1, Math.round(roll(atkP() * 2.5 + slam) * dmgMul(m) * g) - m.def), false, 'ability');
        if (!m.dead && !m.subdued && !m.inv && !MON[m.t].boss && m.st !== 'statue' && m.hp <= m.mhp * th) {
          addFloat(m.x, m.y - 0.4, 'executed', '#ff5a5a', 1.3);
          addBurst(m.x, m.y, '#e5414f', 16);
          ring(m.x, m.y, '#ff5a5a', 1.4, { w: 0.18 });
          hitStop(160);
          m.hp = 0;
          killMon(m);
          ex++;
        }
      });
      // Any kill (by the hit itself or an execution) refunds Execute, but only once in a row:
      // a refunded Execute always goes on cooldown, whatever it kills. The refund is held for 6
      // turns (8.8, P.exHold); unused by then, Execute goes on its normal cooldown.
      const kills = adj.filter(m => m.dead).length;
      if (ex) shake(10);
      P.exHold = 0;
      if (kills && !P.exRe) {
        castRefund = true;
        P.exRe = 1;
        P.exHold = RUN.turn + 6;
        log(
          ex > 1
            ? `${ex} executions! Execute is ready again for 6 turns.`
            : ex
              ? 'Execution! Execute is ready again for 6 turns.'
              : 'A kill! Execute is ready again for 6 turns.',
          'good'
        );
      } else {
        P.exRe = 0;
        if (ex) log(ex > 1 ? `${ex} executions!` : 'Execution!', 'good');
      }
    } else
      adj.forEach(m => {
        damageMon(m, Math.max(1, Math.round(roll(atkP() * 1.5 + slam) * dmgMul(m) * g) - m.def), false, 'ability');
        if (!m.dead) stunMon(m, sb === 'warden' ? 2 : 1);
      });
    // 9.0: the shield knocks a miniboss's guard open, so your next blow counts from any side.
    for (const m of adj) if (!m.dead && isMini(m)) miniOpen(m, WSK.bashT());
    return true;
  }
  if (id === 'smoke') {
    const tg = RUN.mons.filter(m => !m.dead && cheb(m, P) <= 3 && vis[I(m.x, m.y)] && !isMini(m));
    if (!tg.length) {
      log('No foe close enough that smoke can stun. Guardians and the King shrug it off.', 'info');
      return false;
    }
    tg.forEach(m => {
      m.awake = 1;
      if (stunMon(m, 2)) addFloat(m.x, m.y, 'stunned', '#ffd166');
    });
    smokePuff();
    ring(P.x, P.y, '#8d8296', 3.2, { w: 0.2, dur: 420 });
    ring(P.x, P.y, '#b9b0c4', 2.4, { gnd: 1, dur: 520 });
    for (const m of tg) ringIn(m.x, m.y, '#ffd166', 0.9, { delay: 120 });
    log(`Smoke chokes ${tg.length} foe${tg.length > 1 ? 's' : ''}.`, 'good');
    return true;
  }
  if (id === 'whirl' && P.sub === 'rampage') {
    P.spinId = (P.spinId | 0) + 1;
    P.spin = (P.perks.unend ? 5 : 3) - 1;
    P.spinFrom = RUN.turn + 1;
    log(`You start to spin! ${P.spin + 1} turns of whirling steel.`, 'good');
    spinHit(1);
    return true;
  }
  if (id === 'whirl') {
    const adj = RUN.mons.filter(m => !m.dead && cheb(m, P) === 1);
    if (!adj.length) {
      log('No foe is close enough to spin into.', 'info');
      return false;
    }
    let wm = 1;
    if (P.sub === 'deathsdoor') {
      let c = 5;
      if (P.perks.lastb) c = Math.min(c, P.hp - 1);
      if (
        c >= P.hp &&
        P.ddArm !== RUN.turn &&
        !(hasR('phoenix') && !P.phoenixUsed) &&
        !(P.perks.last && !P.lastUsed)
      ) {
        P.ddArm = RUN.turn;
        say(`Whirlwind costs ${c} health and you have ${P.hp}: use it again to risk it.`);
        return false;
      }
      if (c > 0) hurtP(c, 'your own fury', 'dot');
      if (!RUN.active || P.dead) return true;
      wm = 1.5 + 2.5 * Math.max(0, 1 - P.hp / P.mhp);
      if (wm >= 2.5) addFloat(P.x, P.y - 0.4, "death's door", '#ff6b4a');
    } else if (P.hp > 3) {
      P.hp -= 3;
      addFloat(P.x, P.y, '-3', '#ff6b6b');
      rageHurt();
    }
    log(`You whirl through ${adj.length} foe${adj.length > 1 ? 's' : ''}.`, 'good');
    spinFx(P.x, P.y, '#e9dcc0');
    beat(110);
    shake(6);
    hitStop(80);
    ring(P.x, P.y, '#e9dcc0', 1.5, { gnd: 1, dur: 360 });
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * 6.28;
      FX.parts.push({
        x: P.x + 0.5 + Math.cos(a) * 0.6,
        y: P.y + 0.5 + Math.sin(a) * 0.6,
        vx: Math.cos(a + 1.6) * 3,
        vy: Math.sin(a + 1.6) * 3,
        c: '#e9dcc0',
        t: fxT(),
        life: 300,
        g: 0
      });
    }
    adj.forEach(m => {
      damageMon(m, Math.max(1, Math.round(roll(atkP() * wm) * dmgMul(m) * g) - m.def), false, 'ability');
    });
    spinRage(adj.length);
    tallySet('whirl', adj.filter(m => m.dead).length);
    if (P.sub === 'deathsdoor' && P.perks.lastb && adj.length >= 3) healP(Math.round(P.mhp * 0.1));
    return true;
  }
  if (id === 'charge') {
    const dx = Math.sign(t.x - P.x),
      dy = Math.sign(t.y - P.y);
    let x = P.x,
      y = P.y,
      hit = null;
    while (x !== t.x || y !== t.y) {
      const nx = x + dx,
        ny = y + dy,
        m = monAt(nx, ny);
      if (m) {
        hit = m;
        break;
      }
      x = nx;
      y = ny;
      if (trapAt(x, y)) break;
    }
    addBurst(P.x, P.y, '#c9bcc4', 8);
    const path = [];
    for (let px = P.x, py = P.y; px !== x || py !== y; px += dx, py += dy) path.push({ x: px, y: py });
    trail(P.cls, path, dx < 0 || (!dx && P.face < 0));
    const run = Math.min(170, 40 + path.length * 30),
      sx = P.x,
      sy = P.y;
    P.x = x;
    P.y = y;
    faceDir(P, dx, dy);
    if (path.length) slideTo(P, sx, sy, fxT(), run);
    beat(run);
    pickup();
    const tr = trapAt(P.x, P.y);
    if (tr) springTrap(tr);
    if (hit && RUN.active) {
      bump(P, dx, dy);
      beat(40);
      hitStop(100);
      ring(hit.x, hit.y, '#c9ccd6', 1.2, { w: 0.16 });
      kick(dx, dy, 5);
      // Trample: everyone beside the foe you strike is hit as well.
      if (P.perks.trample)
        for (const o of RUN.mons.slice())
          if (o !== hit && !o.dead && o.st !== 'statue' && cheb(o, hit) <= 1)
            damageMon(o, Math.max(1, Math.round(roll(atkP() * 1.5) * dmgMul(o) * g) - o.def), false, 'ability');
      damageMon(
        hit,
        Math.max(1, Math.round(roll(atkP() * 1.5) * dmgMul(hit) * g) - hit.def),
        false,
        'ability'
      );
      if (!hit.dead) {
        const bx = hit.x + dx,
          by = hit.y + dy;
        if (canStep(bx, by)) {
          hit._hold = fxT();
          hit.x = bx;
          hit.y = by;
        }
        if (P.perks.bastion2) stunMon(hit, 1);
      }
      log(`You charge into ${nm(hit)}!`, 'good');
      shake(9);
      ring(P.x, P.y, '#c9bcc4', 0.9, { gnd: 1 });
    } else log('You charge forward.', 'info');
    return true;
  }
  if (id === 'step') {
    addBurst(P.x, P.y, '#8d8296', 12);
    ghost(P.cls, P.x, P.y, P.face < 0, 0, 0.7);
    ringIn(P.x, P.y, '#71e3d6', 0.9);
    lookAt(t);
    // Smoke trail: whoever stood next to you chokes in it.
    if (P.perks.strail) {
      smokePuff();
      for (const m of RUN.mons) if (!m.dead && m.st !== 'statue' && cheb(m, P) <= 1) stunDry(m, 1);
    }
    P.x = t.x;
    P.y = t.y;
    P._dx = P.x;
    P._dy = P.y;
    P.smoke = 1;
    smokePuff();
    beat(70);
    ring(P.x, P.y, '#71e3d6', 1.1, { r0: 0.1, w: 0.1, dur: 300 });
    ring(P.x, P.y, '#71e3d6', 0.9, { gnd: 1 });
    pickup();
    const tr = trapAt(P.x, P.y);
    if (tr) springTrap(tr);
    log('You step through the shadows. Your next hit will be critical.', 'good');
    return true;
  }
  if (id === 'missile' && P.sub === 'archmage') {
    const tg = RUN.mons.filter(
      m =>
        !m.dead &&
        vis[I(m.x, m.y)] === 1 &&
        man(m, P) <= 7 &&
        !(m.st === 'statue' && !m.awake) &&
        (m.awake || man(m, P) <= 3)
    );
    if (!tg.length) {
      say('No awake foe in sight within 7 tiles for Arcane barrage.');
      return false;
    }
    const t0 = fxT();
    let end = t0;
    tg.forEach((m, i) => {
      // Each bolt leaves a little after the one before; its hit lands when it arrives.
      const fly = 170 + man(m, P) * 25;
      FX.proj.push({ x0: P.x, y0: P.y, x1: m.x, y1: m.y, t: t0 + i * 55, dur: fly, c: '#9fc4ff', big: 1 });
      snd('missile', null, null, { now: 1, at: i * 0.055, force: 1 });
      castSnd = 1;
      fxCur = t0 + i * 55 + fly;
      end = Math.max(end, fxCur);
      if (man(m, P) <= 2 && !MON[m.t].boss && !MON[m.t].rooted) {
        const bx = m.x + Math.sign(m.x - P.x),
          by = m.y + Math.sign(m.y - P.y);
        if ((bx !== m.x || by !== m.y) && canStep(bx, by) && !itemAt(bx, by)) {
          m._hold = fxCur;
          m.x = bx;
          m.y = by;
        }
      }
      const bolt = () => damageMon(m, Math.max(1, Math.round((roll(spP() * 0.8 * arc) + 2) * dmgMul(m) * g)), false, 'spell');
      bolt();
      // Convergence: a lone foe takes a second bolt.
      if (P.perks.converge && tg.length === 1 && !m.dead) {
        FX.proj.push({ x0: P.x, y0: P.y, x1: m.x, y1: m.y, t: t0 + 90, dur: fly, c: '#9fc4ff', big: 1 });
        fxCur += 90;
        end = fxCur;
        bolt();
      }
      if (P.perks.wildfire && !m.dead) {
        m.burn = Math.max(m.burn || 0, 2);
        m.burnD = Math.max(m.burnD || 0, Math.round(spP() / 6));
      }
      addBurst(m.x, m.y, '#9fc4ff', 6);
    });
    fxCur = end;
    shake(4);
    log(`Arcane bolts streak out at ${tg.length} foe${tg.length > 1 ? 's' : ''}.`, 'good');
    return true;
  }
  if (id === 'missile') {
    const m = monAt(t.x, t.y);
    if (!m) return false;
    FX.proj.push({ x0: P.x, y0: P.y, x1: m.x, y1: m.y, t: fxT(), dur: 200, c: '#9fc4ff', big: 1 });
    beat(200);
    ring(m.x, m.y, '#9fc4ff', 0.9, { w: 0.12, dur: 260 });
    lookAt(m);
    log(`Your ${ABIL.missile.n.toLowerCase()} strikes ${nm(m)}.`, 'good');
    damageMon(m, Math.max(1, Math.round((roll(spP() * 0.85 * arc) + 2) * dmgMul(m) * g)), false, 'spell');
    if (P.sub === 'spellblade') {
      P.sbl = P.perks.runeblade ? 5 : 3;
      addFloat(P.x, P.y - 0.4, 'charged', '#9fc4ff');
      addBurst(P.x, P.y, '#9fc4ff', 10);
    }
    if (P.perks.wildfire && !P.sub)
      RUN.mons.forEach(o => {
        if (!o.dead && man(o, m) <= 1) {
          o.burn = Math.max(o.burn, 2);
          o.burnD = Math.max(o.burnD || 0, Math.round(spP() / 6));
          o.awake = 1;
        }
      });
    addBurst(m.x, m.y, '#9fc4ff', 10);
    return true;
  }
  if (id === 'curse') {
    const r = P.perks.hexer ? 6 : 4,
      dur = P.perks.hexer ? 8 : 5,
      tg = RUN.mons.filter(m => !m.dead && vis[I(m.x, m.y)] && cheb(m, P) <= r && m.st !== 'statue');
    if (!tg.length) {
      log('No foe in sight close enough to curse.', 'info');
      return false;
    }
    const hk = P.perks.hexer ? 1.25 : 1,
      sp0 = spP(),
      wa = Math.min(0.5, (0.15 + sp0 / 100) * hk),
      wb = Math.min(0.6, (0.1 + sp0 / 100) * hk),
      cid = (RUN.wkN = (RUN.wkN | 0) + 1);
    RUN.wkC = RUN.wkC || {};
    RUN.wkC[cid] = 0;
    ring(P.x, P.y, '#c08cff', r + 0.5, { w: 0.1, dur: 460 });
    ring(P.x, P.y, '#c08cff', 1.2, { gnd: 1, dur: 460 });
    for (const m of tg) {
      ringIn(m.x, m.y, '#c08cff', 1, { delay: 60 + cheb(m, P) * 45 });
      hitReact(m, null, 0.5);
      if (!wkOn(m)) {
        m.wkDef = m.def;
        m.def = 0;
      }
      m.wkT = RUN.turn + dur + 1;
      m.wkA = wa;
      m.wkB = wb;
      m.wkCid = cid;
      m.awake = 1;
      addFloat(m.x, m.y, 'cursed', '#c08cff');
      addBurst(m.x, m.y, '#c08cff', 8);
    }
    log(
      `A withering curse falls on ${tg.length} foe${tg.length > 1 ? 's' : ''}: no armour, ${Math.round(wa * 100)}% weaker blows, ${Math.round(wb * 100)}% softer flesh.`,
      'good'
    );
    return true;
  }
  // Frost step (9.2, id 'mshield'). 9.4: the full freeze works once on each foe (m.frz), then 1 turn,
  // so one foe cannot be kited forever.
  if (id === 'mshield') {
    if (!t || occupied(t.x, t.y)) return false;
    const from = { x: P.x, y: P.y },
      n = P.perks.award ? 3 : 2;
    addBurst(P.x, P.y, '#a8f0ff', 20);
    // She leaves a figure of ice behind, which breaks a moment later (10.0).
    const ice = HART[P.cls] && HART[name3d(P.cls)].anims.mshield;
    ghost(
      P.cls,
      P.x,
      P.y,
      P.face < 0,
      0,
      ice ? 1 : 0.7,
      ice && { k: ice[ice.length / 3 - 1], dur: 420, hold: 1 }
    );
    lookAt(t);
    P.x = t.x;
    P.y = t.y;
    P._dx = P.x;
    P._dy = P.y;
    beat(70);
    ring(from.x, from.y, '#a8f0ff', 1.8, { w: 0.2, dur: 460 });
    ring(from.x, from.y, '#eafcff', 1.5, { gnd: 1, w: 0.16, dur: 560 });
    ring(P.x, P.y, '#a8f0ff', 1.3, { gnd: 1, w: 0.14, dur: 480 });
    motes(P.x, P.y, '#a8f0ff', 6, 1.8);
    shake(5);
    let k = 0,
      fresh = 0;
    for (const m of RUN.mons)
      if (
        !m.dead &&
        m.st !== 'statue' &&
        (cheb(m, from) <= 1 || (P.perks.award && cheb(m, P) <= 1)) &&
        stunDry(m, m.frz ? 1 : n, 'ice')
      ) {
        k++;
        m.awake = 1;
        addFloat(m.x, m.y, m.frz ? 'chilled' : 'frozen', '#a8f0ff');
        if (!m.frz && !m.norew) fresh = 1;
        m.frz = 1;
        addBurst(m.x, m.y, '#a8f0ff', 8);
      }
    // Once per foe, so a slow one cannot be frozen over and over for mana.
    if (fresh && P.charges < maxCh()) {
      P.charges++;
      addFloat(P.x, P.y, '+1 mana', '#a8f0ff');
    }
    // Ice shards: the ice cuts everyone it reaches.
    if (P.perks.iceshard)
      for (const m of RUN.mons.slice())
        if (!m.dead && m.st !== 'statue' && (cheb(m, from) <= 1 || (P.perks.award && cheb(m, P) <= 1)))
          damageMon(m, Math.max(1, Math.round(roll(spP() * 0.4 * P.perks.iceshard) * dmgMul(m))), false, 'spell');
    if (!RUN.active) return true;
    pickup();
    const tr = trapAt(P.x, P.y);
    if (tr) springTrap(tr);
    log(
      k ? `You step away and freeze ${k} foe${k > 1 ? 's' : ''}.` : 'You step away in a swirl of frost.',
      'good'
    );
    return true;
  }
  // Brace (9.2, id 'stance'): covers the foes' next turn; hurtP stores what it blocks in P.brp and
  // damageMon spends it on your next hit. Bracing again starts from zero.
  if (id === 'stance') {
    P.brT = RUN.turn + (P.perks.holdfast ? 2 : 1);
    P.brp = 0;
    addBurst(P.x, P.y, '#c9bcc4', 14);
    bump(P, 0, 1);
    beat(FXC.lunge);
    shake(4);
    hitStop(60);
    ring(P.x, P.y, '#c9ccd6', 1.5, { gnd: 1, w: 0.14, dur: 380 });
    ringIn(P.x, P.y, '#c9ccd6', 1.2);
    log('You brace behind your shield.', 'good');
    return true;
  }
  if (id === 'hook') {
    const m = monAt(t.x, t.y);
    if (!m) return false;
    // 9.0: a foe already as close as it can come (or with no room to land) is hooked where it stands.
    const sp = hookSpot(m);
    // The chain leaves the hand as the hero throws (60 ms in), flies out, bites, and drags the foe over
    // tile by tile; the hit lands as it arrives. The hero pulls for as long as the drag takes.
    const x0 = m.x,
      y0 = m.y,
      out = 60 + 20 * Math.hypot(x0 - P.x, y0 - P.y),
      pull = sp ? Math.min(480, 120 + 85 * Math.hypot(x0 - sp.x, y0 - sp.y)) : 0;
    beat(60);
    chainFx(m, out);
    beat(out);
    spark(x0, y0, '#e9ecf2', 0);
    if (sp) {
      m.x = sp.x;
      m.y = sp.y;
      slideTo(m, x0, y0, fxT(), pull, 1);
      beat(pull);
      castArt = [30, 60, 60 + out, 60 + out + pull, 120 + out + pull, 180 + out + pull];
    }
    lookAt(m);
    const hk = P.perks.barbhook ? (TUNE('hookBarb') ?? 1.25) : (TUNE('hookMul') ?? 0.75);
    damageMon(m, Math.max(1, Math.round(roll(atkP() * hk) * dmgMul(m) * g) - m.def), false, 'ability');
    m.awake = 1;
    if (!m.dead && P.perks.longchain) stunMon(m, 1);
    const tr2 = trapAt(m.x, m.y);
    if (tr2 && !m.dead) {
      tr2.seen = 1;
      damageMon(m, 3 + Math.floor(RUN.floor * 0.8), false, 'blast');
    }
    log(
      sp
        ? `Your chain hooks ${nm(m)} and drags it ${isElite(m) ? 'closer' : 'to you'}.`
        : `Your chain bites into ${nm(m)}.`,
      'good'
    );
    flow();
    return true;
  }
  if (id === 'mark') {
    const m = monAt(t.x, t.y);
    if (!m) return false;
    for (const o of RUN.mons)
      if (o !== m && o.mark) {
        o.mark = 0;
        o.markB = 0;
      }
    m.mark = RUN.turn + 4;
    m.markB = 1;
    ringIn(m.x, m.y, '#ff5a5a', 1.3, { w: 0.1, dur: 300 });
    zapFx(P.x, P.y, m.x, m.y, 'rgba(255,90,90,.55)', 160);
    addFloat(m.x, m.y, 'marked', '#ff5a5a');
    log(
      `You mark ${nm(m)}. ${P.sub === 'assassin' ? 'Every hit on it deals double damage.' : P.sub === 'bounty' ? 'Every hit on it deals 30% more.' : 'Your next hit on it lands harder.'}`,
      'good'
    );
    return true;
  }
  if (id === 'coin') {
    const m = monAt(t.x, t.y);
    if (!m) return false;
    const base = coinBase(),
      cost = coinCost(),
      th = Math.min(P.gold, cost);
    if (th < 1) return false;
    P.gold -= th;
    RUN.coin = { at: coinAt(), n: coinN() + 1 };
    lookAt(m);
    // With animated art the Rogue flicks the coin up first, and the shot leaves from where it glints.
    const cf = HART[P.cls] && HART[P.cls].coinAt,
      wait = cf ? cf[2] : 0;
    FX.proj.push({
      ...(cf ? fromHand(cf[0], cf[1]) : { x0: P.x, y0: P.y }),
      x1: m.x,
      y1: m.y,
      t: fxT() + wait,
      dur: cf ? 90 : 170,
      c: '#f5d04a',
      big: 1
    });
    // The gold spent floats up after the flick, or it would cover the coin.
    if (!cf) addFloat(P.x, P.y, `-${th} gold`, '#f5d04a');
    beat(wait + (cf ? 90 : 170));
    if (cf) addFloat(P.x, P.y, `-${th} gold`, '#f5d04a');
    ring(m.x, m.y, '#f5d04a', 1, { w: 0.12, dur: 260 });
    const d = Math.max(1, Math.round((roll(atkP()) + Math.floor(((base * th) / cost) * 0.6)) * dmgMul(m) * g));
    addBurst(m.x, m.y, '#f5d04a', 12);
    const mx = m.x,
      my = m.y;
    log(`You hurl ${th} gold at ${nm(m)}.`, 'good');
    coinHit = true;
    damageMon(m, d, false, 'ability');
    // Ricochet: on to a second foe for half the damage.
    if (P.perks.ricochet) {
      const o = nextFoe(m, 3);
      if (o && vis[I(o.x, o.y)]) {
        FX.proj.push({ x0: mx, y0: my, x1: o.x, y1: o.y, t: fxT(), dur: 120, c: '#f5d04a', big: 1 });
        beat(120);
        addBurst(o.x, o.y, '#f5d04a', 8);
        damageMon(o, Math.max(1, Math.round(d / 2)), false, 'ability');
      }
    }
    coinHit = false;
    // Heavy purse: a share of the base price, never of the climb. `back` is gold no perk or relic multiplies.
    const back = Math.floor(Math.min(th, base) * 0.25 * (P.perks.purse | 0));
    if (back > 0) {
      const ex = itemAt(mx, my);
      if (ex && ex.k === 'gold') ex.back = (ex.back | 0) + back;
      else if (!ex && tiles[I(mx, my)] === 1) RUN.items.push({ k: 'gold', x: mx, y: my, v: 0, back });
      else P.gold += back;
    }
    return true;
  }
  if (id === 'tox') {
    RUN.clouds = RUN.clouds || [];
    const dur = P.perks.virul ? 8 : 4;
    const cr = toxR();
    RUN.clouds.push({ x: t.x, y: t.y, t: RUN.turn + dur, v: P.perks.virul ? 2 : 1, r: cr });
    FX.proj.push({ x0: P.x, y0: P.y, x1: t.x, y1: t.y, t: fxT(), dur: 220, c: '#7ee06a', big: 1, arc: 1 });
    beat(220);
    ring(t.x, t.y, '#7ee06a', cr + 0.6, { w: 0.14, dur: 380 });
    ring(t.x, t.y, '#7ee06a', cr + 0.3, { gnd: 1, dur: 480 });
    spark(t.x, t.y, '#b8f0a0', 0);
    lookAt(t);
    for (let dy = -cr; dy <= cr; dy++)
      for (let dx = -cr; dx <= cr; dx++)
        if (inb(t.x + dx, t.y + dy)) addBurst(t.x + dx, t.y + dy, '#7ee06a', 4);
    for (const m of RUN.mons) if (!m.dead && cheb(m, t) <= cr && m.st !== 'statue') m.awake = 1;
    log(`The vial shatters into a poison cloud. It lingers for ${dur} turns.`, 'good');
    return true;
  }
  if (id === 'snare') {
    RUN.snares = RUN.snares || [];
    const max = P.perks.trapper ? 2 : 1;
    if (RUN.snares.length >= max) log('Your old snare comes loose.', 'info');
    RUN.snares = RUN.snares.concat({ x: t.x, y: t.y, t: RUN.turn + SNARE_T }).slice(-max);
    addBurst(t.x, t.y, '#c9bcc4', 6);
    ringIn(t.x, t.y, '#e9d6a4', 0.9, { gnd: 1 });
    log(`You hide a snare. It holds for ${SNARE_T} turns.`, 'good');
    return true;
  }
  if (id === 'cry') {
    const tg = RUN.mons.filter(
      m =>
        !m.dead &&
        cheb(m, P) <= 5 &&
        m.st !== 'statue' &&
        !MON[m.t].rooted &&
        (vis[I(m.x, m.y)] || cheb(m, P) <= 2)
    );
    if (!tg.length) {
      say('No foe close enough to roar at. Battle cry needs a foe within 5 tiles.');
      return false;
    }
    // He draws breath first; the roar goes out as he rears up.
    beat(artWait('cry', 1));
    shake(8);
    for (const m of tg) {
      m.awake = 1;
      m.ai = 'hunt';
      if (m.st === 'sleep') m.st = '';
      if (!MON[m.t].boss) {
        m.en += 100;
      }
      addFloat(m.x, m.y, '!', '#f2eee6');
    }
    // Pale waves: this is a voice, not a fire spell.
    ring(P.x, P.y, '#f2eee6', 5.5, { r0: 0.8, w: 0.16, dur: 520 });
    ring(P.x, P.y, '#c9ccd6', 4.5, { r0: 0.8, w: 0.1, dur: 480, delay: 90 });
    ring(P.x, P.y, '#c9ccd6', 3.5, { r0: 0.8, w: 0.07, dur: 440, delay: 180 });
    ring(P.x, P.y, '#b8a894', 2.6, { gnd: 1, dur: 560 });
    hitStop(90);
    for (const m of tg) hitReact(m, null, 0.7);
    // Dreadful roar: the ones next to you freeze in fear.
    if (P.perks.dread) for (const m of tg) if (cheb(m, P) <= 1) stunDry(m, 2);
    P.cry = RUN.turn + 9;
    P.rage = Math.min(rageCap(), (P.rage | 0) + 2 * tg.length);
    P.rageAct = RUN.turn;
    // Health is never farmable: each foe heals you once in its life, and summoned foes never do.
    const fresh = tg.filter(m => !m.cried && !m.sum);
    for (const m of fresh) m.cried = 1;
    if (fresh.length) healP(Math.round(P.mhp * 0.03 * fresh.length));
    shake(8);
    for (let k = 0; k < 20; k++) {
      const a2 = (k / 20) * 6.28;
      FX.parts.push({
        x: P.x + 0.5 + Math.cos(a2) * 0.6,
        y: P.y + 0.5 + Math.sin(a2) * 0.6,
        vx: Math.cos(a2) * 4,
        vy: Math.sin(a2) * 4,
        c: k % 2 ? '#c9ccd6' : '#b8a894',
        t: fxT(),
        life: 420,
        g: 0
      });
    }
    log(
      `Your battle cry draws ${tg.length} foe${tg.length > 1 ? 's' : ''} straight at you!${fresh.length ? '' : ' They have heard it before: no healing.'}`,
      'good'
    );
    return true;
  }
  if (id === 'blust') {
    // It costs 5% of your current health, at least 1 but never your last, and gives no rage for it (11.3).
    const c = Math.min(P.hp - 1, Math.max(1, Math.round(P.hp * 0.05)));
    if (c > 0) {
      P.hp -= c;
      addFloat(P.x, P.y, '-' + c, '#ff6b6b');
    }
    P.blust = P.perks.redthirst ? 9 : 6;
    P.blustT = RUN.turn + (P.perks.redthirst ? 10 : 8);
    // He curls in while the blood rushes to him, then it bursts out with the roar (10.0).
    ringIn(P.x, P.y, '#e5414f', 2, { w: 0.14, dur: Math.max(160, artWait('blust', 1)) });
    beat(artWait('blust', 1));
    addBurst(P.x, P.y, '#e5414f', 18);
    shake(10);
    ring(P.x, P.y, '#ff3b4e', 2.8, { r0: 0.9, w: 0.2, dur: 460 });
    ring(P.x, P.y, '#b3122a', 2.2, { r0: 0.9, w: 0.12, dur: 420, delay: 110 });
    ring(P.x, P.y, '#e5414f', 2, { r0: 0.6, gnd: 1, w: 0.2, dur: 620 });
    motes(P.x, P.y, '#ff3b4e', 18, 1.8);
    hitStop(110);
    log(
      `Bloodlust! For ${P.blustT - RUN.turn} turns your next ${P.blust} hits heal you. No resting until it is done.`,
      'good'
    );
    return true;
  }
  if (id === 'deton') {
    const a = (RUN.allies || []).find(q => !q.dead && !q.pet && q.x === t.x && q.y === t.y);
    if (!a) return false;
    const r = 1,
      dmg = Math.round((a.mhp * 0.8 + spP()) * (P.perks.volatile ? 1.5 : 1));
    a.dead = 1;
    shake(8);
    FX.flash = { t: fxT(), c: '#a8e070' };
    const k0 = RUN.kills;
    ring(a.x, a.y, '#a8e070', r + 1.2, { w: 0.22, dur: 420 });
    ring(a.x, a.y, '#d8e4ff', r + 0.4, { w: 0.1, dur: 280 });
    ring(a.x, a.y, '#a8e070', r + 0.8, { gnd: 1, dur: 520 });
    spark(a.x, a.y, '#d8e4ff', 1);
    hitStop(110);
    fxFrom = { x: a.x, y: a.y };
    for (let dy = -r; dy <= r; dy++)
      for (let dx = -r; dx <= r; dx++) {
        const x = a.x + dx,
          y = a.y + dy;
        if (!inb(x, y)) continue;
        if (tiles[I(x, y)] === 5) {
          openSecret(x, y);
          log('The blast caves in a cracked wall.', 'gold');
          continue;
        }
        if (solid(I(x, y))) continue;
        addBurst(x, y, R() < 0.5 ? '#a8e070' : '#d8e4ff', 5);
        const m = monAt(x, y);
        if (m && !m.dead) damageMon(m, dmg, false, 'blast');
        for (const o of (RUN.allies || []).slice())
          if (o !== a && !o.dead && o.x === x && o.y === y && !o.pet) hurtAlly(o, dmg);
        const kg = itemAt(x, y);
        if (kg && kg.k === 'keg' && !kg.lit) lightKeg(kg);
        if (x === P.x && y === P.y && !P.perks.volatile)
          hurtP(Math.max(1, Math.round(dmg * 0.5) - Math.floor(defP() / 2)), 'your own undead');
      }
    fxFrom = null;
    RUN.allies = RUN.allies.filter(q => !q.dead);
    log('Your thrall bursts apart in a spray of bone.', 'good');
    if (P.perks.harvest && RUN.kills > k0 && P.charges < maxCh()) {
      P.charges++;
      addFloat(P.x, P.y, '+1 charge', '#a8e070');
    }
    return true;
  }
  if (id === 'bonearm') {
    const a = (RUN.allies || []).find(q => !q.dead && !q.pet && q.x === t.x && q.y === t.y);
    if (!a) return false;
    const g = mailOf(a);
    // Worn, not slain: the thrall gives no healing and leaves no corpse.
    a.dead = 1;
    RUN.allies = RUN.allies.filter(q => !q.dead);
    P.mail = { hp: g.hp, mhp: g.hp, atk: g.atk, src: a.src || null };
    addBurst(a.x, a.y, '#d8e4ff', 14);
    FX.proj.push({ x0: a.x, y0: a.y, x1: P.x, y1: P.y, t: fxT(), dur: 220, c: '#d8e4ff', big: 1 });
    beat(220);
    ringIn(P.x, P.y, '#d8e4ff', 1.6, { w: 0.16, dur: 320 });
    ring(P.x, P.y, '#a8e070', 1.2, { gnd: 1, dur: 460 });
    motes(P.x, P.y, '#d8e4ff', 12);
    hitStop(80);
    addFloat(P.x, P.y, `bone armour ${g.hp}`, '#d8e4ff');
    log(
      `You wear the bones of your ${a.champ ? 'champion' : 'thrall'}: they block ${g.hp} damage and give +${g.atk} attack.`,
      'good'
    );
    return true;
  }
  if (id === 'dmark') {
    const m = monAt(t.x, t.y);
    if (!m) return false;
    for (const o of RUN.mons) o.foc = 0;
    m.foc = 1;
    for (const a of RUN.allies || []) if (!a.dead && !a.pet) allyTgt.set(a, m);
    m.dmark = RUN.turn + 6;
    addFloat(m.x, m.y, 'doomed', '#a8e070');
    addBurst(m.x, m.y, '#a8e070', 10);
    ringIn(m.x, m.y, '#a8e070', 1.4, { w: 0.12, dur: 340 });
    zapFx(P.x, P.y, m.x, m.y, 'rgba(168,224,112,.6)', 180);
    log(`Death marks ${nm(m)}. Your undead rush it.`, 'good');
    return true;
  }
  if (id === 'sac' && P.ess && ESS[P.ess]) return essCast(P.ess, t, g);
  if (id === 'sac') {
    const a = pets().find(q => q.x === t.x && q.y === t.y);
    if (!a) return false;
    return sacrifice(a);
  }
  if (id === 'bait') {
    RUN.bait = { x: t.x, y: t.y, t: RUN.turn + (P.perks.prime ? 16 : 8) };
    FX.proj.push({ x0: P.x, y0: P.y, x1: t.x, y1: t.y, t: fxT(), dur: 200, c: '#e58a7a', arc: 1 });
    beat(200);
    addBurst(t.x, t.y, '#e5414f', 8);
    ring(t.x, t.y, '#e58a7a', 1.2, { gnd: 1, dur: 420 });
    log('You toss a slab of raw meat. Hungry eyes turn toward it.', 'good');
    return true;
  }
  if (id === 'bolt') {
    const m = t
      ? monAt(t.x, t.y)
      : RUN.mons
          .filter(q => !q.dead && vis[I(q.x, q.y)] === 1 && man(q, P) <= 8 && q.st !== 'statue')
          .sort((a, b) => man(a, P) - man(b, P) || a.hp - b.hp)[0];
    if (!m) {
      say('No foe in sight within 8 tiles for Firebolt.');
      return false;
    }
    FX.proj.push({ x0: P.x, y0: P.y, x1: m.x, y1: m.y, t: fxT(), dur: 220, c: '#ff9f5a', big: 1 });
    beat(220);
    ring(m.x, m.y, '#ff9f5a', 1.1, { w: 0.14, dur: 300 });
    lookAt(m);
    log(`Your firebolt engulfs ${nm(m)}.`, 'good');
    damageMon(
      m,
      Math.max(
        1,
        Math.round((roll(spP() * ((typeof window !== 'undefined' && window.__pyroDmg) || 1)) + 2) * dmgMul(m))
      ),
      false,
      'fire'
    );
    if (!m.dead) {
      m.burn = Math.max(m.burn, 3);
      m.burnD = Math.max(m.burnD || 0, Math.round(spP() / 6));
    }
    addBurst(m.x, m.y, '#ff9f5a', 10);
    if (P.perks.wildfire)
      RUN.mons.forEach(o => {
        if (o !== m && !o.dead && man(o, m) === 1) {
          o.burn = Math.max(o.burn, 2);
          o.awake = 1;
        }
      });
    return true;
  }
  if (id === 'ball') {
    // The Mage gathers it over her head first, then hurls it from there.
    lookAt(t);
    const up = artWait('ball', 2);
    beat(up);
    FX.proj.push({
      ...(up ? fromHand(0.76, 0.7) : { x0: P.x, y0: P.y }),
      x1: t.x,
      y1: t.y,
      t: fxT(),
      dur: 260,
      c: '#ff7a3d',
      big: 1,
      arc: 1
    });
    beat(260);
    ring(t.x, t.y, '#ff7a3d', 2.6, { gnd: 1, w: 0.06, dur: 500 });
    const dmg = Math.max(2, Math.round(roll(spP() * (1 + 0.25 * (P.perks.pyromania | 0))) * g));
    let n = 0,
      fid = 0;
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const x = t.x + dx,
          y = t.y + dy;
        if (!inb(x, y) || solid(I(x, y))) continue;
        RUN.warn = RUN.warn.filter(w => !(w.x === x && w.y === y && w.fb));
        if (!fid) fid = RUN.fbN = (RUN.fbN | 0) + 1;
        RUN.warn.push({
          x,
          y,
          t: RUN.turn,
          d: dmg,
          src: 'your own fireball',
          poison: 0,
          burst: dmg,
          fire: 1,
          fb: fid,
          boom: dx === 0 && dy === 0 ? 1 : 0
        });
        n++;
      }
    addBurst(t.x, t.y, '#ff9f5a', 10);
    log('Your fireball bursts!', 'good');
    return true;
  }
  if (id === 'leap') {
    const m = monAt(t.x, t.y);
    if (!m) return false;
    const lm = 1 + Math.max(0, 1 - P.hp / P.mhp);
    const ls = leapSpot(m),
      side = isMini(m) && m.ws != null && !isExposed(m) && ls && onWeak(m, ls) && !onWeak(m, P),
      land = man(m, P) === 1 && !side ? { x: P.x, y: P.y } : ls;
    if (!land) return false;
    if (land.x !== P.x || land.y !== P.y) {
      addBurst(P.x, P.y, '#c9bcc4', 8);
      // Fly in an arc from the old tile; the blow lands as you come down.
      lookAt(land);
      jumpP(land, 0.9);
      pickup();
    }
    bump(P, m.x - P.x, m.y - P.y);
    beat(40);
    shake(7);
    hitStop(110);
    ring(P.x, P.y, '#c9bcc4', 1.6, { gnd: 1, w: 0.14, dur: 380 });
    ring(m.x, m.y, '#ff6b4a', 1.1, { w: 0.14 });
    log(`You leap onto ${nm(m)}!`, 'good');
    damageMon(m, Math.max(1, Math.round(roll(atkP() * lm) * dmgMul(m) * g) - m.def), false, 'ability');
    if (!m.dead) stunMon(m, 1);
    // Crater: the landing shakes everyone else around you.
    if (P.perks.crater)
      for (const o of RUN.mons.slice())
        if (o !== m && !o.dead && o.st !== 'statue' && cheb(o, P) <= 1)
          damageMon(o, Math.max(1, Math.round(roll(atkP() * lm * 0.5) * dmgMul(o) * g) - o.def), false, 'ability');
    if (lm > 1.5) addFloat(P.x, P.y, 'fury', '#ff6b4a');
    return true;
  }
  if (id === 'raise') {
    const th = (RUN.allies || []).filter(a => !a.dead && !a.pet);
    if (t.x === P.x && t.y === P.y) {
      if (!th.length) return false;
      RUN.rally = null;
      freeCast = true;
      log('You call your thralls back to your side.', 'info');
      return true;
    }
    const own = th.find(a => a.x === t.x && a.y === t.y);
    if (own) {
      own.dead = 1;
      RUN.allies = RUN.allies.filter(a => !a.dead);
      addBurst(own.x, own.y, '#d8e4ff', 14);
      freeCast = true;
      log(`You release the ${own.champ ? 'champion' : 'thrall'}. It crumbles to dust.`, 'info');
      return true;
    }
    const c = (RUN.corpses || []).find(q => q.x === t.x && q.y === t.y);
    if (!c) {
      if (!th.length) return false;
      RUN.rally = { x: t.x, y: t.y };
      for (const a of th) allyTgt.delete(a);
      for (const m of RUN.mons) m.foc = 0;
      freeCast = true;
      addBurst(t.x, t.y, '#a8e070', 10);
      log('Your thralls guard that spot. Aim Raise dead at yourself to recall them.', 'info');
      return true;
    }
    if (occupied(c.x, c.y)) return false;
    if ((P.charges || 0) < 1 && !inkPay) {
      say('You are out of bone charges. New floors, fountains, level-ups and slain elites restore them.');
      return false;
    }
    const capN = thrallCap(),
      live = RUN.allies.filter(a => !a.dead && !a.pet);
    if (live.length >= capN) {
      const old = live.filter(a => !a.champ)[0] || live[0];
      old.dead = 1;
      addBurst(old.x, old.y, '#a8e070', 8);
      log('Your oldest thrall falls apart to make room.', 'info');
    }
    const up = q => {
      RUN.corpses.splice(RUN.corpses.indexOf(q), 1);
      RUN.allies = RUN.allies.filter(a => !a.dead);
      const o = riseThrall(q);
      addBurst(q.x, q.y, '#a8e070', 18);
      ring(q.x, q.y, '#a8e070', 1.2, { gnd: 1, dur: 460 });
      motes(q.x, q.y, '#a8e070', 12);
      zapFx(P.x, P.y, q.x, q.y, 'rgba(168,224,112,.5)', 160);
      log(
        q.t
          ? `A risen ${MON[q.t].n.toLowerCase()} claws its way up to ${o.champ ? 'be your champion' : 'serve you'}.`
          : 'The dead rise to serve you.',
        'good'
      );
    };
    up(c);
    // Horde: one charge raises a second corpse too, if there is room for it.
    if (P.sub === 'horde' && RUN.allies.filter(a => !a.dead && !a.pet).length < capN) {
      const c2 = RUN.corpses
        .filter(q => vis[I(q.x, q.y)] && man(q, P) <= ABIL.raise.r && !occupied(q.x, q.y))
        .sort((a, b) => man(a, c) - man(b, c))[0];
      if (c2) up(c2);
    }
    return true;
  }
  if (id === 'sic') {
    const m = monAt(t.x, t.y);
    if (!m) return false;
    let n = 0,
      lit = 0;
    for (const a of pets()) {
      if (m.dead) break;
      const sp = sicSpot(a, m);
      if (!sp) continue;
      if (sp.x !== a.x || sp.y !== a.y) {
        addBurst(a.x, a.y, '#c9bcc4', 6);
        ghost(a.t || a.kind, a.x, a.y, a.face < 0, 0, 0.5);
        // It runs over, then bites.
        const x0 = a.x,
          y0 = a.y;
        a.x = sp.x;
        a.y = sp.y;
        slideTo(a, x0, y0, fxT(), 150);
        beat(150);
      }
      a.face = m.x < a.x ? -1 : 1;
      bump(a, Math.sign(m.x - a.x), Math.sign(m.y - a.y));
      fxFrom = a;
      beat(FXC.lunge);
      allyTgt.set(a, m);
      biteHit(a, m, P.perks.throat ? 2 : 1.5);
      lit |= m.lit;
      n++;
    }
    fxFrom = null;
    if (!n) return false;
    if (!m.dead) hitStop(80);
    log(
      n > 1 ? `Your companions lunge at ${nm(m)} together!` : `Your ${petN(pets()[0])} lunges at ${nm(m)}!`,
      'good'
    );
    // One bite on a guardian's glowing side is enough.
    m.lit = lit;
    if (P.perks.feral && !m.dead) stunMon(m, 1);
    shake(4);
    return true;
  }
  if (id === 'tame') {
    const keep = petCap();
    const own =
      (P.sub === 'soul' || pAbs().indexOf('sac') >= 0) && pets().find(q => q.x === t.x && q.y === t.y);
    if (own && pAbs().indexOf('sac') >= 0) {
      if (RUN.relArm && RUN.relArm.k === own.kind && RUN.turn - RUN.relArm.t <= 3) {
        RUN.relArm = null;
        sacrifice(own);
        return false;
      }
      RUN.relArm = { k: own.kind, t: RUN.turn };
      const e = ESS[own.kind] || ESS.wolf;
      say(
        `Use Tame on your ${petN(own)} again to sacrifice it: ${gainTxt(sacGain(own))}, ${e.gift}, and ${e.n}${P.ess && ESS[P.ess] ? ` in place of ${ESS[P.ess].n}` : ''}. You could never tame a ${petN(own)} again this run.`
      );
      return false;
    }
    if (own) {
      const k = own.kind === 'cerbpup' ? 'cerberus' : own.kind;
      if (RUN.relArm && RUN.relArm.k === own.kind && RUN.turn - RUN.relArm.t <= 3) {
        RUN.relArm = null;
        RUN.banned = RUN.banned || {};
        RUN.banned[k] = 1;
        own.dead = 1;
        RUN.allies = RUN.allies.filter(q => !q.dead);
        RUN.petDown = [];
        addBurst(own.x, own.y, '#c9bcc4', 18);
        log(`You release your ${petN(own)}. No ${petN(own)} will follow you again this run.`, 'bad');
        saveRun();
        renderUI();
        return false;
      }
      RUN.relArm = { k: own.kind, t: RUN.turn };
      say(`Tame your ${petN(own)} again to release it forever (no ${petN(own)} again this run).`);
      return false;
    }
    const pc = (RUN.petCorpses || []).find(c => c.x === t.x && c.y === t.y);
    if (pc && !monAt(pc.x, pc.y)) {
      if (man(pc, P) > 1) return false;
      const ps0 = pets();
      if (ps0.length >= keep) {
        const old = ps0[0];
        old.dead = 1;
        addBurst(old.x, old.y, '#c9bcc4', 8);
        log(`Your ${petN(old)} slips away into the dark.`, 'info');
      }
      RUN.allies = RUN.allies.filter(a => !a.dead);
      RUN.petCorpses.splice(RUN.petCorpses.indexOf(pc), 1);
      const a = makePet(pc.kind, pc.x, pc.y, {
        weak: (pc.weak || 0) + 1,
        gear: pc.gear
      });
      a.hp = Math.ceil(a.mhp * 0.5);
      RUN.allies.push(a);
      addBurst(a.x, a.y, '#7ee06a', 14);
      log(
        `Your ${petN(a)} gets back up, ${Math.round(Math.min(60, 20 * a.weak))}% weaker than when tamed.`,
        'good'
      );
      return true;
    }
    const m = monAt(t.x, t.y);
    if (!canTame(m) || man(m, P) !== 1) return false;
    if (m.t === 'cerberus') {
      if (R() >= 0.05) {
        addBurst(m.x, m.y, '#ff8a3d', 10);
        log('Cerberus snaps at your hand with all three heads. Not today.', 'bad');
        return true;
      }
      const ps1 = pets();
      if (ps1.length >= keep) {
        const old = ps1[0];
        old.dead = 1;
        addBurst(old.x, old.y, '#c9bcc4', 8);
        log(`Your ${petN(old)} slips away into the dark.`, 'info');
      }
      RUN.allies = RUN.allies.filter(a => !a.dead);
      m.dead = 1;
      RUN.mons = RUN.mons.filter(q => q !== m);
      RUN.bossAlive = 0;
      const a = makePet('cerbpup', m.x, m.y, null);
      RUN.allies.push(a);
      addBurst(m.x, m.y, '#ffd166', 40);
      shake(12);
      banner("WHO'S A GOOD BOY", 'Cerberus lowers all three heads. It is yours now.', '#ffd166');
      log('Cerberus lowers its three heads and licks your hand. The stairs are open.', 'gold');
      gainXP(MON.cerberus.xp);
      feat('goodboy');
      const ids = offerRelics(3, null, { boss: 1 });
      if (ids.length) RUN.relicOpts = ids;
      return true;
    }
    const ps = pets();
    if (ps.length >= keep) {
      const old = ps[0];
      old.dead = 1;
      addBurst(old.x, old.y, '#c9bcc4', 8);
      log(`Your ${petN(old)} slips away into the dark.`, 'info');
    }
    RUN.allies = RUN.allies.filter(a => !a.dead);
    RUN.petDown = [];
    m.dead = 1;
    RUN.mons = RUN.mons.filter(q => q !== m);
    const a = makePet(m.t, m.x, m.y, null);
    RUN.allies.push(a);
    addBurst(m.x, m.y, '#7ee06a', 16);
    ringIn(m.x, m.y, '#7ee06a', 1.4, { w: 0.12, dur: 340 });
    ring(m.x, m.y, '#7ee06a', 1.2, { gnd: 1, dur: 500, delay: 200 });
    motes(m.x, m.y, '#b8f0a0', 12);
    log(
      `The ${petN(a)} bows its head. It is yours now. ${BEAST[a.kind].tr}`,
      'good'
    );
    if (m.t === 'puffcap') feat('bigfriend');
    RUN.tamed = Array.from(new Set((RUN.tamed || []).concat(a.kind)));
    if (P.perks.menagerie) petsGrow();
    tallySet('tame', RUN.tamed.length);
    return true;
  }
  if (id === 'drain') {
    const m = monAt(t.x, t.y);
    if (!m) return false;
    const d = Math.max(1, Math.round(roll(spP()) * dmgMul(m))),
      before = m.hp,
      sh = m.shield > 0;
    // The life is torn out first, then flows back to you and heals when it arrives.
    zapFx(P.x, P.y, m.x, m.y, '#a8e070', 160);
    damageMon(m, d, false, 'spell');
    FX.proj.push({ x0: m.x, y0: m.y, x1: P.x, y1: P.y, t: fxT(), dur: 280, c: '#a8e070', big: 1 });
    beat(280);
    const dealt = sh ? 0 : Math.max(0, Math.min(d, before));
    if (dealt) {
      ringIn(P.x, P.y, '#a8e070', 1);
      healP(Math.round(dealt * (P.perks.siphon ? 1 : 0.5)));
    }
    log(`You drain the life from ${nm(m)}.`, 'good');
    return true;
  }
  return false;
}
