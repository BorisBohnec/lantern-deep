// Death mark (8.6): undead deal 1.2x damage to the marked foe (1.5x with Reaper) and rush it at
// double speed (allyAct). Companions are not undead.
function dmarkMul(m) {
  return m && m.dmark >= RUN.turn ? (P.perks.reaper ? 1.5 : 1.2) : 1;
}
// An ally strikes: the hurt lands at the peak of its lunge. Allies strike side by side, not in turn.
function allyBite(a, tgt) {
  bump(a, tgt.x - a.x, tgt.y - a.y);
  aside(FXC.lunge, () => biteHit(a, tgt));
}
function biteHit(a, tgt, mult) {
  slash(tgt.x, tgt.y, tgt.x - a.x, tgt.y - a.y, '#a8e070');
  tgt.awake = 1;
  const tr = a.tr || [],
    bk = a.pet ? a.kind : a.champ ? a.src : null,
    MB = (a.champ && MON[bk]) || {},
    has = t => tr.indexOf(t) >= 0;
  let mm = (mult || 1) * (a.pet ? 1 : dmarkMul(tgt));
  if (has('pounce') && a.lastT !== tgt) {
    mm *= 1.5;
    addFloat(a.x, a.y - 0.4, 'pounce', '#a8e070');
  }
  a.lastT = tgt;
  const d = Math.max(1, Math.round(roll(a.atk) * mm) - tgt.def);
  dmgFrom = a;
  damageMon(tgt, d, false, 'ally');
  dmgFrom = null;
  if (tgt.dead && MB.thief) {
    const gg = 5 + RUN.floor;
    P.gold += gg;
    addFloat(tgt.x, tgt.y, `+${gg} gold`, '#f5d04a');
  }
  if (bk && !tgt.dead) {
    if (bk === 'spider' || MB.poison || has('venom')) tgt.poison = Math.max(tgt.poison || 0, 3);
    if (bk === 'hound' || bk === 'cerbpup' || MB.fire || has('burn')) tgt.burn = Math.max(tgt.burn || 0, 2);
    if ((bk === 'slime' || has('shred')) && tgt.def > 0) {
      tgt.def--;
      addFloat(tgt.x, tgt.y, '-1 armour', '#a8e070');
    }
  }
  if (bk === 'bat' || MB.drain) {
    const h = Math.min(a.mhp - a.hp, Math.floor(d / (MB.drain ? 2 : 4)));
    if (h > 0) {
      a.hp += h;
      addFloat(a.x, a.y, '+' + h, '#5be0b1');
    }
  }
  if ((bk === 'ashcat' || has('twin')) && !tgt.dead && R() < 0.33) {
    dmgFrom = a;
    damageMon(tgt, Math.max(1, Math.round(roll(a.atk) * (mult || 1)) - tgt.def), false, 'ally');
    dmgFrom = null;
    addFloat(a.x, a.y - 0.4, 'twice!', '#a8e070');
  }
  if (a.pet && bk === 'puffcap') {
    for (const o of RUN.mons)
      if (!o.dead && cheb(o, tgt) <= 1 && o.st !== 'statue') o.poison = Math.max(o.poison || 0, 3);
    addBurst(tgt.x, tgt.y, '#7ee06a', 8);
  }
  if (bk === 'gorger' && tgt.dead && a.hp < a.mhp) {
    const h = Math.min(a.mhp - a.hp, Math.round(a.mhp * 0.3));
    a.hp += h;
    addFloat(a.x, a.y, '+' + h, '#5be0b1');
  }
  // Companions never stun a boss (12.0).
  if ((bk === 'frostfang' || has('freeze')) && !tgt.dead && !(a.pet && isBoss(tgt))) {
    a.fz = (a.fz | 0) + 1;
    if (a.fz % 3 === 0 && stunMon(tgt, 1, 'ice')) addFloat(tgt.x, tgt.y, 'frozen', '#a8f0ff');
  }
  for (const q of (a.pet && a.gear) || []) {
    if (q.k === 'ember' && !tgt.dead) tgt.burn = Math.max(tgt.burn || 0, 2);
    else if (q.k === 'venom' && !tgt.dead) tgt.poison = Math.max(tgt.poison || 0, 3);
  }
}
// ---------- Detonate (12.1) ----------
// Marking (a.fuse) is free. A marked undead stands still and bursts after your next move, before the foes act, so
// whoever stands next to it then is hit. Walking into it still swaps places. Slain early, it bursts at once.
const thralls = () => (RUN.allies || []).filter(a => !a.dead && !a.pet);
const fuseAt = (x, y) => thralls().find(a => a.fuse && cheb(a, { x, y }) <= 1);
// Would standing on (x, y) hurt you when a marked undead bursts?
const fuseHurts = (x, y) => !P.perks.volatile && !!fuseAt(x, y);
function fuseTurn() {
  for (const a of thralls()) if (a.fuse && !a.dead && RUN.active) burstAlly(a);
}
function burstAlly(a) {
  const dmg = Math.round((a.mhp * 0.8 + spP()) * (P.perks.volatile ? 1.5 : 1)),
    from = fxFrom;
  let slain = 0;
  a.fuse = 0;
  a.dead = 1;
  snd('detonate', a.x, a.y);
  shake(8);
  FX.flash = { t: fxT(), c: '#a8e070' };
  ring(a.x, a.y, '#a8e070', 2.2, { w: 0.22, dur: 420 });
  ring(a.x, a.y, '#d8e4ff', 1.4, { w: 0.1, dur: 280 });
  ring(a.x, a.y, '#a8e070', 1.8, { gnd: 1, dur: 520 });
  spark(a.x, a.y, '#d8e4ff', 1);
  hitStop(110);
  log('Your undead bursts apart in a spray of bone.', 'good', SEEN);
  for (let y = a.y - 1; y <= a.y + 1; y++)
    for (let x = a.x - 1; x <= a.x + 1; x++) {
      if (!inb(x, y)) continue;
      if (tiles[I(x, y)] === 5) {
        openSecret(x, y);
        log('The blast caves in a cracked wall.', 'gold');
        continue;
      }
      if (solid(I(x, y))) continue;
      addBurst(x, y, RC() < 0.5 ? '#a8e070' : '#d8e4ff', 5);
      fxFrom = { x: a.x, y: a.y };
      const m = monAt(x, y);
      if (m && !m.dead) {
        damageMon(m, dmg, false, 'blast');
        if (m.dead) slain++;
      }
      for (const o of thralls()) if (o.x === x && o.y === y) hurtAlly(o, dmg);
      const kg = itemAt(x, y);
      if (kg && kg.k === 'keg' && !kg.lit) lightKeg(kg);
      if (x === P.x && y === P.y && !P.perks.volatile && RUN.active)
        hurtP(Math.max(1, Math.round(dmg * 0.5) - Math.floor(defP() / 2)), 'your own undead');
    }
  fxFrom = from;
  RUN.allies = RUN.allies.filter(q => !q.dead);
  // Grave harvest (12.1): 1 charge for every 2 foes that one burst kills.
  const n = P.perks.harvest ? Math.min(Math.floor(slain / 2), maxCh() - P.charges) : 0;
  if (n > 0) {
    P.charges += n;
    addFloat(P.x, P.y, `+${n} charge${n > 1 ? 's' : ''}`, '#a8e070');
  }
}
const allyTgt = new WeakMap();
function petsAssist(m) {
  if (!m || m.dead || m.subdued || m.st === 'statue') return;
  for (const a of pets()) {
    if (man(a, m) > 10) continue;
    const ft = allyTgt.get(a);
    if (ft && ft !== m && !ft.dead && !ft.subdued && man(ft, a) === 1) continue;
    allyTgt.set(a, m);
  }
}
// ---------- companions and marked tiles (12.0) ----------
// Attacks on the floor hurt companions, all but your own bomb (a fireball of yours always did). They step out of
// the marks, unless a foe other than the attacker is near: then they fight on. w.by is the attacker's wid.
const PET_NEAR = 3;
const warnBy = m => (m.wid = m.wid || (RUN.widN = (RUN.widN | 0) + 1));
const petMark = w => !w.fb && w.src !== 'your own bomb';
function petWary(a) {
  if (!a.pet || !RUN.warn.some(petMark)) return false;
  const by = new Set(RUN.warn.map(w => w.by).filter(Boolean));
  return !RUN.mons.some(
    m =>
      !m.dead &&
      m.awake &&
      !m.subdued &&
      m.st !== 'statue' &&
      !by.has(m.wid) &&
      man(m, a) <= (TUNE('petNear') ?? PET_NEAR)
  );
}
// The tiles a wary companion does not step onto; null while it does not care. Read by allyPass.
let petShun = null;
const petMarks = () => new Set(RUN.warn.filter(petMark).map(w => I(w.x, w.y)));
// One step out of the marks. It leaves at once, but with a foe to bite (busy) only when no turn is left to spare.
// A mark lands after T - RUN.turn + 2 more steps, counting this one; true if it moved.
function petDodge(a, busy) {
  const at = i => RUN.warn.filter(w => petMark(w) && I(w.x, w.y) === i),
    here = at(I(a.x, a.y));
  if (!here.length) return false;
  const T = Math.min(...here.map(w => w.t)),
    left = T - RUN.turn + 2,
    marks = petMarks(),
    ft = allyTgt.get(a),
    to = ft && !ft.dead ? ft : P,
    from = new Set([I(a.x, a.y)]);
  let ring0 = [{ x: a.x, y: a.y, s: null }];
  for (let k = 1; k <= left; k++) {
    const next = [];
    let best = null;
    for (const c of ring0)
      for (const [dx, dy] of DIRS) {
        const x = c.x + dx,
          y = c.y + dy,
          i = I(x, y);
        if ((x === P.x && y === P.y) || !allyPass(a, x, y) || from.has(i)) continue;
        from.add(i);
        // Something else lands there just as it would arrive.
        if (at(i).some(w => w.t === RUN.turn + k - 2)) continue;
        const q = { x, y, s: c.s || [dx, dy] };
        next.push(q);
        if (!marks.has(i) && (!best || man(q, to) < man(best, to))) best = q;
      }
    if (best) {
      if (busy && k < left) return false;
      a.x += best.s[0];
      a.y += best.s[1];
      if (best.s[0]) a.face = best.s[0] < 0 ? -1 : 1;
      return true;
    }
    ring0 = next;
  }
  return false;
}
// Before the marks land: whoever stands on one that goes off now jumps aside, and pays with its next action.
function petsDodge() {
  for (const a of pets()) {
    if ((a.en || 0) + (a.sp || 100) < 100 || !petWary(a)) continue;
    if (petDodge(a, true)) a.en = (a.en || 0) - 100;
  }
}
// The marks have landed: a companion takes one hit, like you, and half its defense counts, like yours.
function petsFloorHit(due) {
  for (const a of pets()) {
    const w = due.find(q => petMark(q) && q.x === a.x && q.y === a.y);
    if (w && w.d > 0) hurtAlly(a, w.d - Math.floor(a.def / 2) - (a.kind === 'boar' ? 2 : 0));
  }
}
// ---------- foes that go for a companion (12.0) ----------
// The companion foe m goes for instead of you: one it sees that is nearer to it than you are (hd steps away; 99 if
// it cannot see you). Walkers count the way they have to walk, all others the straight line. Raised undead are not hunted.
function petPrey(m, hd) {
  const B = MON[m.t],
    walks = !(B.phase || B.ranged || B.caster || B.lob),
    dp = dist[I(m.x, m.y)];
  let best = null,
    bd = hd < 99 && walks && dp >= 0 ? dp : hd;
  for (const a of pets()) {
    const d = man(a, m);
    if (d >= bd || d > sightR() || (d > 1 && !los(a.x, a.y, m.x, m.y))) continue;
    if (walks && d > 1) {
      const w = bfs(a.x, a.y, Math.min(bd, 20), true, preyBuf)[I(m.x, m.y)];
      if (w < 0 || w >= bd) continue;
      bd = w;
    } else bd = d;
    best = a;
  }
  return best;
}
const preyBuf = new Int16Array(MW * MH);
// Foe m spends its action on companion a: strikes, shoots, throws or walks up to it. False if it can do nothing.
function huntPet(m, a) {
  const B = MON[m.t],
    d = man(a, m);
  if (d <= 1) {
    if (B.lob || B.caster) m.cd = Math.max(0, (m.cd | 0) - 1);
    hitAlly(m, a);
    return true;
  }
  if (B.erratic && R() < 0.45) {
    randomStep(m);
    return true;
  }
  if (B.lob || B.caster) {
    if (m.cd > 0) m.cd--;
    if (B.lob && d <= B.lr) {
      if (m.cd <= 0) lobAt(m, a);
      m.busyT = RUN.turn;
      faceDir(m, a.x - m.x, a.y - m.y);
      return true;
    }
    if (B.caster && d <= 6 && m.cd <= 0) {
      m.cd = 3;
      shootPet(m, a, 'hex');
      return true;
    }
  }
  if (B.ranged && d <= B.ranged && RUN.turn >= (m.shotT | 0)) {
    if (B.rest) m.shotT = RUN.turn + B.rest + 1;
    shootPet(m, a, B.fire ? 'fire' : 'arrow');
    return true;
  }
  if (!stepTo(m, a.x, a.y)) return false;
  m.busyT = RUN.turn;
  return true;
}
function shootPet(m, a, kind) {
  shotFx(m, a, kind);
  m.busyT = RUN.turn;
  allyHurt(m, a);
}
const goBuf = new Int16Array(MW * MH);
function allyPass(a, x, y) {
  if (!inb(x, y)) return false;
  const i = I(x, y);
  if (solid(i) || (tiles[i] === 3 && a.kind !== 'harpy' && a.src !== 'harpy') || blockAt(x, y) || monAt(x, y))
    return false;
  if (petShun && petShun.has(i)) return false;
  if (x === P.x && y === P.y) {
    const sh = sharerAtP();
    return !sh || sh === a;
  }
  const o = allyAt(x, y);
  return !o || o === a;
}
function allyGo(a, g, isMon) {
  goBuf.fill(-1);
  const q = [],
    add = (x, y) => {
      const i = I(x, y);
      if (goBuf[i] < 0) {
        goBuf[i] = 0;
        q.push(i);
      }
    };
  if (isMon) {
    // 9.0: undead and beasts go for a miniboss's glowing side when they can reach it.
    const ws = isMini(g) && g.ws != null && !isExposed(g);
    for (const [dx, dy] of DIRS) {
      const x = g.x + dx,
        y = g.y + dy;
      if (ws && !onWeak(g, { x, y })) continue;
      if ((x === a.x && y === a.y) || allyPass(a, x, y)) add(x, y);
    }
    if (ws && !q.length)
      for (const [dx, dy] of DIRS) {
        const x = g.x + dx,
          y = g.y + dy;
        if ((x === a.x && y === a.y) || allyPass(a, x, y)) add(x, y);
      }
  } else {
    if (!(g.x === P.x && g.y === P.y) && allyPass(a, g.x, g.y)) add(g.x, g.y);
    for (const [dx, dy] of DIRS) {
      const x = g.x + dx,
        y = g.y + dy;
      if (!(x === P.x && y === P.y) && ((x === a.x && y === a.y) || allyPass(a, x, y))) add(x, y);
    }
  }
  if (!q.length) return false;
  for (let h = 0; h < q.length; h++) {
    const i = q[h],
      v = goBuf[i];
    if (v >= 40) continue;
    const x = i % MW,
      y = (i - x) / MW;
    for (const [dx, dy] of DIRS) {
      const nx = x + dx,
        ny = y + dy;
      if (!inb(nx, ny)) continue;
      const j = I(nx, ny);
      if (
        goBuf[j] >= 0 ||
        solid(j) ||
        (tiles[j] === 3 && a.kind !== 'harpy' && a.src !== 'harpy') ||
        blockAt(nx, ny)
      )
        continue;
      goBuf[j] = v + 1;
      q.push(j);
    }
  }
  const cur = goBuf[I(a.x, a.y)];
  if (cur === 0) return true;
  let best = null,
    bv = cur < 0 ? 1e9 : cur;
  for (const [dx, dy] of DIRS) {
    const x = a.x + dx,
      y = a.y + dy;
    if (!allyPass(a, x, y)) continue;
    const v = goBuf[I(x, y)];
    if (v < 0) continue;
    if (v < bv) {
      bv = v;
      best = [dx, dy];
    }
  }
  if (!best) return false;
  a.x += best[0];
  a.y += best[1];
  if (best[0]) a.face = best[0] < 0 ? -1 : 1;
  if (!a.pet) {
    const tr = trapAt(a.x, a.y);
    if (tr && !tr.own && !(tr.cd && RUN.turn < tr.cd)) {
      tr.cd = RUN.turn + 3;
      if (vis[I(a.x, a.y)]) {
        tr.seen = 1;
        addBurst(a.x, a.y, '#b3bac6', 8);
      }
      hurtAlly(a, 4 + Math.floor(RUN.floor * 1.2));
    }
  }
  return true;
}
// Is the glowing side of miniboss m free and within 3 steps of ally a?
function weakNear(a, m) {
  const [wx, wy] = SIDES[m.ws | 0],
    x = m.x + wx,
    y = m.y + wy;
  return allyPass(a, x, y) && !(x === P.x && y === P.y) && man(a, { x, y }) <= 3;
}
function allyAct(a) {
  if (a.fuse) return;
  if (a.fetch && fetchAct(a)) return;
  const thrall = !a.pet;
  let tgt = null,
    bd = 99,
    focus = false;
  if (thrall) {
    const f = RUN.mons.find(m => m.foc && !m.dead && !m.subdued);
    if (f) {
      tgt = f;
      bd = man(f, a);
      focus = true;
    }
  }
  if (!tgt) {
    const ft = allyTgt.get(a);
    if (ft && !ft.dead && !ft.subdued && RUN.mons.indexOf(ft) >= 0 && man(ft, a) <= 12) {
      tgt = ft;
      bd = man(ft, a);
    }
  }
  const rally = thrall && RUN.rally ? RUN.rally : null;
  if (!tgt) {
    allyTgt.delete(a);
    for (const m of RUN.mons) {
      if (m.dead || m.subdued || (m.st === 'statue' && !m.awake)) continue;
      if (
        !rally &&
        !m.awake &&
        man(m, P) > 1 &&
        man(m, a) > 1 &&
        !(a.pet && vis[I(m.x, m.y)] === 1 && man(m, a) <= 5)
      )
        continue;
      if (rally && man(m, rally) > 5) continue;
      const d = man(m, a);
      if (d < bd && d <= (rally ? 12 : 8) && (vis[I(m.x, m.y)] || d <= 2 || rally)) {
        bd = d;
        tgt = m;
      }
    }
  }
  if (tgt && a.champ && bd > 1 && champShoot(a, tgt, bd)) return;
  if (tgt && a.champ && MON[a.src] && MON[a.src].blink && bd > 2) {
    a.bk = (a.bk | 0) + 1;
    if (a.bk >= 5) {
      const sp = DIRS.map(([dx, dy]) => ({ x: tgt.x + dx, y: tgt.y + dy })).find(
        q => allyPass(a, q.x, q.y) && !(q.x === P.x && q.y === P.y)
      );
      if (sp) {
        a.bk = 0;
        addBurst(a.x, a.y, '#c08cff', 8);
        blinkTo(a, sp.x, sp.y);
        addBurst(sp.x, sp.y, '#c08cff', 8);
        return;
      }
    }
  }
  if (tgt && bd === 1) {
    // Next to a miniboss on a guarded side: step round to the glowing side if it is close and free.
    if (isMini(tgt) && tgt.ws != null && !isExposed(tgt) && !onWeak(tgt, a) && weakNear(a, tgt)) {
      const ox = a.x,
        oy = a.y;
      allyGo(a, tgt, true);
      if (a.x !== ox || a.y !== oy) return;
    }
    allyBite(a, tgt);
    return;
  }
  const home = rally || P,
    lead = man(a, home) > (rally ? 1 : a.pet ? 2 : 3);
  if (tgt && (focus || !(lead && man(a, home) > (rally ? 7 : 6)))) {
    if (allyGo(a, tgt, true)) {
      // Death mark: thralls close in on the marked foe at double speed (a second step, no attack).
      if (thrall && focus && tgt.dmark >= RUN.turn && man(a, tgt) > 1) allyGo(a, tgt, true);
      return;
    }
  }
  if (lead) allyGo(a, home, false);
}
function allyTurn() {
  if (P.sub === 'pack') {
    const n = pets().length;
    if (n !== RUN.packN) {
      RUN.packN = n;
      petsGrow();
    }
  }
  for (const a of RUN.allies || []) {
    if (a.dead || !RUN.active) continue;
    a.en = (a.en || 0) + (a.sp || 100);
    let n = 0;
    while (a.en >= 100 && n < 2 && !a.dead && RUN.active) {
      a.en -= 100;
      n++;
      if (petWary(a)) {
        if (
          petDodge(
            a,
            RUN.mons.some(m => !m.dead && !m.subdued && m.awake && man(m, a) === 1)
          )
        )
          continue;
        petShun = petMarks();
      }
      allyAct(a);
      petShun = null;
    }
  }
  RUN.allies = (RUN.allies || []).filter(a => !a.dead);
}
function hurtAlly(a, d) {
  if (a.dead) return;
  a.hitT = RUN.turn;
  d = Math.max(1, Math.round(d));
  a.hp -= d;
  a._flash = fxT();
  addFloat(a.x, a.y, '-' + d, '#ffb3b3');
  if (a.hp <= 0) allyDies(a);
}
// landed: the blow or shot at the hero has already played, and hits this ally instead.
function hitAlly(m, a, landed) {
  if (landed) return allyHurt(m, a);
  bump(m, a.x - m.x, a.y - m.y);
  m.busyT = RUN.turn;
  aside(FXC.lunge, () => allyHurt(m, a));
}
function allyHurt(m, a) {
  a.hitT = RUN.turn;
  const d = Math.max(1, roll(m.atk) - a.def - (a.pet && a.kind === 'boar' ? 2 : 0));
  a.hp -= d;
  a._flash = fxT();
  addFloat(a.x, a.y, '-' + d, '#ffb3b3');
  if (a.hp > 0) return;
  allyDies(a);
  if (a.dead && !a.pet) lastGrasp(m, a);
}
// Last grasp (12.1): the bones of a slain undead hold its killer for one turn. Guardians and bosses shake them off.
function lastGrasp(m, a) {
  if (!P.perks.grasp || m.dead || isBoss(m) || isMini(m) || !stunMon(m, 1)) return;
  if (man(a, m) > 1) zapFx(a.x, a.y, m.x, m.y, '#d8e4ff', 200);
  addBurst(m.x, m.y, '#d8e4ff', 10);
  addFloat(m.x, m.y, 'held', '#d8e4ff');
}
function allyDies(a) {
  {
    if (a.fuse) {
      burstAlly(a);
      return;
    }
    if (a.champ && P.perks.undying && !RUN.undyUsed) {
      RUN.undyUsed = 1;
      a.hp = Math.ceil(a.mhp / 2);
      addBurst(a.x, a.y, '#a8e070', 20);
      addFloat(a.x, a.y, 'undying', '#a8e070');
      log('Your champion falls, and rises again. Undying.', 'good', SEEN);
      return;
    }
    a.dead = 1;
    if (hasR('tether') && RUN.active && !P.dead) {
      const h = Math.min(P.hp - 1, Math.max(4, Math.round(P.mhp * 0.1)));
      if (h > 0) {
        P.hp -= h;
        addFloat(P.x, P.y, '-' + h, '#c08cff');
        zapFx(a.x, a.y, P.x, P.y, '#b04ae0', 220);
        log(`The soul tether snaps back: you lose ${h} health.`, 'bad', SEEN);
      }
    }
    if (a.champ) {
      const B = MON[a.src] || {};
      if (B.spores || B.pyre || B.volatile) {
        for (const m of RUN.mons.slice())
          if (!m.dead && cheb(m, a) <= 1) {
            damageMon(m, Math.round(a.atk * 1.5), false, 'blast');
            if (!m.dead) {
              if (B.spores) m.poison = Math.max(m.poison || 0, 3);
              else m.burn = Math.max(m.burn || 0, 3);
            }
          }
        addBurst(a.x, a.y, B.spores ? '#7ee06a' : '#ff8a3d', 18);
      }
    }
    if (a.pet) {
      addBurst(a.x, a.y, '#ff8f8f', 12);
      (RUN.petCorpses = RUN.petCorpses || []).push({
        x: a.x,
        y: a.y,
        kind: a.kind,
        weak: a.weak || 0,
        gear: a.gear || null,
        // A Soulbond companion comes back as itself, with all it has learned.
        a: P.sub === 'soul' ? a : null
      });
      log(
        `Your ${petN(a)} falls! Tame its remains to bring it back${P.sub === 'soul' ? '' : ', weaker'}.`,
        'bad'
      );
      toast(`Your ${petN(a)} falls. Tame its remains to bring it back.`);
      return;
    }
    addBurst(a.x, a.y, '#d8e4ff', 12);
    log(a.champ ? 'Your champion falls apart into bone.' : 'Your thrall crumbles to bone dust.', 'bad');
    if (P.cls === 'necro') healP(3);
    // Raised once: it leaves nothing to raise again (Boris, 11.1).
  }
}
