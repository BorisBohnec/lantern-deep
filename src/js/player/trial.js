/* ---------- the rules of the two trial heroes (data/trial-heroes.js) ----------
   The rest of the game asks here at a few places: beatMul (dmgMul), beatDodge (dodgeP), trialMove (endTurn), trialHit
   (attackMon), threadPain (damageMon), trialHurt (hurtP), trialKill (killMon), trialDraw (draw). */
const RED = '#ff4d6d';
Object.assign(ABIL_ART, {
  slip: ABIL_ART.step,
  swap: ABIL_ART.p_shadow,
  finale: ABIL_ART.whirl,
  tango: ABIL_ART.p_flank,
  thread: ABIL_ART.p_longchain,
  thread_heart: ABIL_ART.p_shared,
  yank: ABIL_ART.hook,
  needle: ABIL_ART.p_skewer,
  cocoon: ABIL_ART.curse,
  slip_acrobat: ABIL_ART.p_trample,
  p_encore: ABIL_ART.p_blood,
  p_fullhouse: ABIL_ART.p_brawler,
  p_grace: ABIL_ART.p_nimble,
  p_dizzy: ABIL_ART.p_strail,
  p_cutin: ABIL_ART.p_ghost,
  p_bow: ABIL_ART.p_award,
  p_lead: ABIL_ART.p_throat,
  p_flow: ABIL_ART.p_slip,
  p_spotlight: ABIL_ART.p_deadeye,
  p_tight: ABIL_ART.p_barbhook,
  p_grief: ABIL_ART.p_knell,
  p_spindle: ABIL_ART.p_converge,
  p_hardpull: ABIL_ART.p_longchain,
  p_eye: ABIL_ART.p_weakpt,
  p_silk: ABIL_ART.p_miasma,
  p_barbs: ABIL_ART.p_thorns,
  p_scar: ABIL_ART.p_bond
});

/* ---------- the Dancer ---------- */
const beatCap = () => (P.sub === 'star' ? 8 : 5);
const beatMul = () => (P && P.beats ? 1 + 0.15 * P.beats : 1);
const beatDodge = () => (P.beats | 0) * 0.02 * (1 + (P.perks.grace | 0));
const beatCrit = () => (P.perks.spotlight && P.beats >= 6 ? 0.25 : 0);
// The awake foes who can see you.
const watchers = () =>
  RUN.mons.filter(
    m => !m.dead && m.awake && !m.subdued && m.st !== 'statue' && man(m, P) <= visP() + 2 && los(P.x, P.y, m.x, m.y)
  );
function addBeats(n) {
  const b = P.beats | 0;
  P.beats = clamp(b + n, 0, beatCap());
  P._beatT = fxT();
  // Each beat sounds a little higher than the one before.
  if (P.beats > b) snd('click', null, null, { pitch: 0.9 + 0.14 * P.beats, vol: 0.7, force: 1 });
}
const grabbed = () => (P.tango > 0 ? RUN.mons.find(m => m.grab && !m.dead) : null);
function letGo() {
  for (const m of RUN.mons) m.grab = 0;
  P.tango = 0;
}
// Start of endTurn: what the hero did with this turn.
function trialMove() {
  if (P.cls !== 'dancer') return;
  const from = { x: P.lx, y: P.ly },
    moved = RUN.floor === P.lf && (P.x !== P.lx || P.y !== P.ly),
    eyes = watchers().length;
  if (moved && eyes) addBeats(P.perks.fullhouse && eyes >= 3 ? 2 : 1);
  else if (!moved && !RUN.noise && P.beats) {
    P.beats = 0;
    addFloat(P.x, P.y - 0.4, 'rhythm lost', '#c9bcc4');
  } else if (!eyes && P.beats) P.beats--;
  const m = grabbed();
  if (m) {
    const step = moved && man(P, from) === 1 && !occupied(from.x, from.y);
    if (step) {
      const x0 = m.x,
        y0 = m.y;
      m.x = from.x;
      m.y = from.y;
      slideTo(m, x0, y0, fxT(), 140);
      monTrap(m);
      if (!m.dead) damageMon(m, Math.max(1, Math.round(roll(atkP() * 0.5) * dmgMul(m) * grim()) - m.def), false, 'ability');
    }
    if (!m.dead) {
      m.stun = 1;
      m.stunN = 1;
    }
    P.tango--;
    if (m.dead || P.tango <= 0 || man(m, P) > 2) letGo();
  }
  keepPlace();
}
// Where the hero stands now, for the next turn's step.
function keepPlace() {
  P.lx = P.x;
  P.ly = P.y;
  P.lf = RUN.floor;
}
// The foes a slip toward m would go through, and where it ends.
function slipPath(m) {
  const dx = m.x - P.x,
    dy = m.y - P.y,
    L = [];
  if (Math.abs(dx) + Math.abs(dy) !== 1) return null;
  let x = m.x,
    y = m.y,
    o = m;
  while (o && L.length < (P.sub === 'acrobat' ? 3 : 1)) {
    L.push(o);
    x += dx;
    y += dy;
    o = monAt(x, y);
  }
  return canStep(x, y) ? { L, x, y } : null;
}
const swapR = () => (P.perks.cutin ? 6 : ABIL.swap.r);
const movable = m => !MON[m.t].boss && !MON[m.t].rooted && m.st !== 'statue';

/* ---------- the Weaver ---------- */
const tieMax = () => (P.sub === 'web' ? 5 : 3);
const tiedUp = () => RUN.mons.filter(m => m.tie && !m.dead).sort((a, b) => a.tie - b.tie);
function tieFoe(m) {
  if (m.dead || m.subdued || m.st === 'statue') return false;
  const L = tiedUp();
  if (!m.tie) {
    if (L.length >= tieMax()) (L.find(o => !o.heart) || L[0]).tie = 0;
    RUN.tieN = (RUN.tieN | 0) + 1;
    m.tie = RUN.tieN;
    m._tieT = fxT();
    addFloat(m.x, m.y - 0.3, 'tied', RED);
  }
  return true;
}
const threadShare = m => (m.coc > RUN.turn ? 1 : 0.5 + 0.1 * (P.perks.tight | 0));
// m took n damage: everyone else on the thread feels it. What they feel goes no further.
function threadPain(m, n) {
  const d = Math.round(n * threadShare(m));
  if (d < 1) return;
  for (const o of tiedUp())
    if (o !== m && !o.dead && RUN.active) {
      m._thr = o._thr = fxT();
      damageMon(o, d, false, 'thread');
    }
}
// Heartstring: the bound foe feels the blows you take.
function trialHurt(d) {
  if (P.cls === 'dancer' && P.sub === 'star' && P.beats) P.beats = Math.max(0, P.beats - 1);
  const m = P.sub === 'heart' && RUN.mons.find(o => o.heart && !o.dead);
  if (!m || d < 1) return;
  P._thr = m._thr = fxT();
  damageMon(m, d * (P.perks.scar ? 3 : 2), false, 'thread');
}
function trialHit(m) {
  if (P.cls === 'dancer' && P.beats) P.beats = Math.max(0, P.beats - 2);
  if (P.cls === 'weaver' && !m.dead) tieFoe(m);
}
function trialKill(m) {
  if (P.cls === 'dancer' && P.perks.encore && !m.sum) addBeats(2);
  if (!m.tie) return;
  m.tie = 0;
  m.heart = 0;
  if (P.perks.grief) for (const o of tiedUp()) stunDry(o, 1);
}
const spindle = () => (P && P.perks.spindle ? 1 + 0.08 * tiedUp().length : 1);
// Drags m up to n tiles toward t. Returns what it crashed into: a foe, 'wall' or nothing; m.lavaN counts the lava.
function dragFoe(m, t, n) {
  const x0 = m.x,
    y0 = m.y;
  let hit = null;
  for (let k = 0; k < n; k++) {
    const dx = t.x - m.x,
      dy = t.y - m.y,
      ways = [
        [Math.sign(dx), 0, Math.abs(dx)],
        [0, Math.sign(dy), Math.abs(dy)]
      ]
        .filter(w => w[2])
        .sort((a, b) => b[2] - a[2]);
    if (!ways.length) break;
    const open = ([a, b]) => {
        const x = m.x + a,
          y = m.y + b;
        return inb(x, y) && !solid(I(x, y)) && !blockAt(x, y) && !allyAt(x, y);
      },
      foe = ([a, b]) => monAt(m.x + a, m.y + b),
      w = ways.find(q => open(q) && !foe(q) && !(m.x + q[0] === P.x && m.y + q[1] === P.y));
    if (!w) {
      hit = ways.map(foe).find(Boolean) || (ways.some(q => !open(q)) ? 'wall' : null);
      break;
    }
    m.x += w[0];
    m.y += w[1];
    if (tiles[I(m.x, m.y)] === 3) m._lava = (m._lava | 0) + 1;
  }
  const far = Math.hypot(m.x - x0, m.y - y0);
  if (far) slideTo(m, x0, y0, fxT(), 60 + 60 * far, 1);
  return { hit, ms: far ? 60 + 60 * far : 0 };
}
const needlePath = (dx, dy) => {
  const out = [];
  for (let k = 1; k <= ABIL.needle.r; k++) {
    const x = P.x + dx * k,
      y = P.y + dy * k;
    if (!inb(x, y) || solid(I(x, y)) || blockAt(x, y)) break;
    out.push({ x, y });
  }
  return out;
};
const needleHits = path => path.map(q => monAt(q.x, q.y)).filter(m => m && m.st !== 'statue');

/* ---------- aiming ---------- */
const TRIAL_AB = new Set(['slip', 'swap', 'finale', 'tango', 'thread', 'yank', 'needle', 'cocoon']);
// Why an ability cannot be used now, or nothing.
function trialCant(id) {
  if (id === 'yank' && !tiedUp().length) return 'No foe is tied. Hit one or use Red thread first.';
  if (id === 'finale' && !P.beats) return 'You have no beats. Keep moving while foes watch you.';
  if (id === 'slip' && !targets(id).length) return 'Slip needs a foe next to you with a free tile behind it.';
  if (id === 'tango' && P.tango > 0) return 'You already have a partner.';
}
function trialTargets(id) {
  const at = m => I(m.x, m.y),
    see = r => RUN.mons.filter(m => !m.dead && !m.subdued && m.st !== 'statue' && vis[at(m)] === 1 && man(m, P) <= r);
  if (id === 'slip') return see(1).filter(m => slipPath(m)).map(at);
  if (id === 'swap') return see(swapR()).filter(movable).map(at);
  if (id === 'tango') return see(1).filter(movable).map(at);
  if (id === 'thread') return see(5).map(at);
  if (id === 'cocoon') return see(5).filter(m => !MON[m.t].boss).map(at);
  if (id === 'needle') return DIRS.flatMap(([dx, dy]) => needlePath(dx, dy).map(at));
  if (id === 'yank') {
    const out = [];
    for (let i = 0; i < MW * MH; i++) {
      const q = { x: i % MW, y: (i / MW) | 0 };
      if (vis[i] === 1 && !solid(i) && man(q, P) <= 6) out.push(i);
    }
    return out;
  }
  return [];
}
function trialAim(id, vt) {
  if (id === 'needle') {
    let best = vt[0],
      n = 0;
    for (const [dx, dy] of DIRS) {
      const p = needlePath(dx, dy),
        L = needleHits(p);
      if (L.length > n) [best, n] = [I(L[0].x, L[0].y), L.length];
    }
    return best;
  }
  if (id === 'yank') {
    // The spot between the tied foes; a lone one is pulled to you.
    const L = tiedUp(),
      far = i => L.reduce((s, m) => s + man(m, { x: i % MW, y: (i / MW) | 0 }), 0);
    return L.length < 2 ? I(P.x, P.y) : vt.reduce((a, b) => (far(b) < far(a) ? b : a));
  }
  return null;
}

/* ---------- casting ---------- */
const trialDmg = (m, k, g) => Math.max(1, Math.round(roll(atkP() * k) * dmgMul(m) * g) - m.def);
function trialCast(id, t, g) {
  const m = t && monAt(t.x, t.y),
    x0 = P.x,
    y0 = P.y;
  if (id === 'slip') {
    const s = m && slipPath(m);
    if (!s) return false;
    lookAt(m);
    ghost(P.cls, x0, y0, P.face < 0, 0, 0.6);
    P.x = s.x;
    P.y = s.y;
    slideTo(P, x0, y0, fxT(), 90 + 50 * s.L.length);
    addBeats(2);
    s.L.forEach(o => {
      beat(50);
      slash(o.x, o.y, s.x - x0, s.y - y0, RED);
      damageMon(o, trialDmg(o, P.sub === 'acrobat' ? 1 : 0.75, g), false, 'ability');
      if (!o.dead && P.perks.dizzy) stunMon(o, 1);
    });
    beat(40);
    ring(P.x, P.y, RED, 0.9, { gnd: 1 });
    if (P.sub === 'acrobat' && s.L.some(o => o.dead)) {
      castRefund = true;
      addFloat(P.x, P.y - 0.4, 'again!', RED);
    }
    if (!RUN.active) return true;
    landHere();
    keepPlace();
    log(`You slip through ${s.L.length > 1 ? s.L.length + ' foes' : nm(m)}.`, 'good', SEEN);
    return true;
  }
  if (id === 'swap') {
    if (!m) return false;
    const crowd = RUN.mons.filter(
      o => o !== m && !o.dead && o.awake && !(o.stun > 0) && !o.subdued && o.st !== 'statue' && man(o, P) === 1
    );
    const mx = m.x,
      my = m.y;
    ghost(P.cls, x0, y0, P.face < 0, 0, 0.6);
    P.x = mx;
    P.y = my;
    m.x = x0;
    m.y = y0;
    m.awake = 1;
    slideTo(P, x0, y0, fxT(), 180);
    slideTo(m, mx, my, fxT(), 180, 1);
    beat(180);
    ring(P.x, P.y, RED, 1, { gnd: 1 });
    ring(m.x, m.y, RED, 1, { gnd: 1 });
    monTrap(m);
    for (const o of crowd) {
      if (m.dead) break;
      o.en -= 100;
      bump(o, m.x - o.x, m.y - o.y);
      beat(FXC.lunge);
      slash(m.x, m.y, m.x - o.x, m.y - o.y, '#ff5a5a');
      fxFrom = o;
      damageMon(m, Math.max(1, roll(o.atk) - m.def), false, 'ally');
      fxFrom = null;
    }
    if (!m.dead && P.perks.cutin) stunMon(m, 1);
    if (RUN.active) landHere();
    log(
      `You swap places with ${nm(m)}${crowd.length ? `, and ${crowd.length > 1 ? crowd.length + ' foes hit' : 'a foe hits'} it instead of you` : ''}.`,
      'good',
      SEEN
    );
    return true;
  }
  if (id === 'finale') {
    const L = RUN.mons.filter(o => !o.dead && !o.subdued && cheb(o, P) === 1 && !(o.st === 'statue' && !o.awake)),
      n = P.beats | 0;
    if (!L.length) {
      say('No foe is close enough for the finale.');
      return false;
    }
    P.beats = 0;
    spinFx(P.x, P.y, RED);
    beat(110);
    shake(4 + n);
    hitStop(60 + 10 * n);
    ring(P.x, P.y, RED, 1.6, { w: 0.2, dur: 420 });
    motes(P.x, P.y, RED, 4 * n);
    for (const o of L) damageMon(o, trialDmg(o, 0.4 * n, g), false, 'ability');
    if (P.perks.bow) P.beats = Math.max(P.beats, 2);
    log(`Grand finale: ${n} beat${n > 1 ? 's' : ''} into ${L.length} foe${L.length > 1 ? 's' : ''}.`, 'good', SEEN);
    return true;
  }
  if (id === 'tango') {
    if (!m) return false;
    letGo();
    lookAt(m);
    m.grab = 1;
    m.awake = 1;
    // This turn counts too, but it takes no step.
    P.tango = (P.perks.lead ? 5 : 3) + 1;
    goOff(m);
    ringIn(m.x, m.y, RED, 1.2);
    addFloat(m.x, m.y, 'grabbed', RED);
    log(`You take ${nm(m)} by the hand. Now lead.`, 'good', SEEN);
    return true;
  }
  if (id === 'thread') {
    if (!m) return false;
    lookAt(m);
    zapFx(P.x, P.y, m.x, m.y, RED, 220);
    beat(60);
    let L = [m];
    if (P.sub === 'heart') {
      for (const o of RUN.mons) o.heart = 0;
      m.heart = 1;
      addFloat(m.x, m.y - 0.7, 'bound to you', RED);
    } else
      L = L.concat(
        RUN.mons
          .filter(o => o !== m && !o.dead && !o.subdued && o.st !== 'statue' && vis[I(o.x, o.y)] === 1 && man(o, m) <= 4)
          .sort((a, b) => man(a, m) - man(b, m))
          .slice(0, tieMax() - 1)
      );
    for (const o of L) {
      tieFoe(o);
      ringIn(o.x, o.y, RED, 0.9);
    }
    if (P.perks.barbs) for (const o of L) if (!o.dead && RUN.active) damageMon(o, trialDmg(o, 0.5, g), false, 'ability');
    log(P.sub === 'heart' ? `${cap(nm(m))} is bound to you.` : `Red thread ties ${L.length} foe${L.length > 1 ? 's' : ''}.`, 'good', SEEN);
    return true;
  }
  if (id === 'yank') {
    const L = tiedUp()
        .filter(movable)
        .sort((a, b) => man(a, t) - man(b, t)),
      far = P.perks.hardpull ? 6 : 4,
      k = P.perks.hardpull ? 1.2 : 0.8,
      hits = [];
    let ms = 0;
    lookAt(t);
    for (const o of L) {
      o._lava = 0;
      const r = dragFoe(o, t, far);
      ms = Math.max(ms, r.ms);
      o.awake = 1;
      if (r.hit) hits.push([o, r.hit]);
    }
    if (!ms && !hits.length) {
      say('No tied foe can be pulled that way.');
      return false;
    }
    beat(ms);
    if (hits.length) {
      shake(6 + 2 * hits.length);
      hitStop(90);
    }
    for (const o of L) {
      if (o.dead || !RUN.active) continue;
      if (o._lava) {
        o.burn = Math.max(o.burn || 0, 3);
        addFloat(o.x, o.y - 0.4, 'lava!', '#ff8a3d');
        damageMon(o, o._lava * (6 + 2 * RUN.floor), false, 'blast');
      }
      if (!o.dead) monTrap(o);
    }
    for (const [o, w] of hits)
      for (const q of w === 'wall' ? [o] : [o, w])
        if (!q.dead && RUN.active) {
          fxFrom = q === o ? null : o;
          spark(q.x, q.y, RED, 1);
          damageMon(q, trialDmg(q, k, g), false, 'ability');
          fxFrom = null;
        }
    flow();
    log(`You yank the thread${hits.length ? `: ${hits.length} crash${hits.length > 1 ? 'es' : ''}` : ''}.`, 'good', SEEN);
    return true;
  }
  if (id === 'needle') {
    const dx = Math.sign(t.x - P.x),
      dy = Math.sign(t.y - P.y),
      path = needlePath(dx, dy),
      L = needleHits(path),
      end = path[path.length - 1];
    if (!end) return false;
    lookAt(t);
    const t0 = fxT(),
      ms = 40 * path.length;
    FX.proj.push({ x0: P.x, y0: P.y, x1: end.x, y1: end.y, t: t0, dur: ms, c: RED, big: 1 });
    for (const o of L) {
      fxCur = Math.max(fxCur, t0 + 40 * man(o, P));
      if (!RUN.active) break;
      tieFoe(o);
      damageMon(o, trialDmg(o, P.perks.eye ? 1.5 : 1, g), false, 'ability');
    }
    log(L.length ? `Your needle goes through ${L.length > 1 ? L.length + ' foes' : nm(L[0])}.` : 'Your needle hits nobody.', 'good', SEEN);
    return true;
  }
  if (id === 'cocoon') {
    if (!m) return false;
    const n = P.perks.silk ? 4 : 3;
    lookAt(m);
    FX.proj.push({ x0: P.x, y0: P.y, x1: m.x, y1: m.y, t: fxT(), dur: 180, c: RED, big: 1 });
    beat(180);
    tieFoe(m);
    goOff(m);
    stunLook(m, 'web');
    m.stun = Math.max(m.stun || 0, n);
    m.stunN = 1;
    m.sres = 4;
    m.coc = RUN.turn + n + 1;
    m.awake = 1;
    ringIn(m.x, m.y, RED, 1.2);
    addFloat(m.x, m.y - 0.7, 'wrapped', RED);
    log(`You wrap ${nm(m)} up. What it feels, the others feel in full.`, 'good', SEEN);
    return true;
  }
  return false;
}
// After a move that is not a step.
function landHere() {
  pickup();
  const tr = trapAt(P.x, P.y);
  if (tr) springTrap(tr);
}
const TRIAL_FREE = { slip: 1, thread: 1 };

/* ---------- looks ---------- */
// The red thread between tied foes, and the beats at the Dancer's feet.
function trialDraw(t, ox, oy) {
  if (P.cls === 'weaver') {
    const L = tiedUp().filter(m => show[I(m.x, m.y)]),
      line = (a, b, w) => {
        const x0 = ox + (a._dx + 0.5) * TS,
          y0 = oy + (a._dy + 0.45) * TS,
          x1 = ox + (b._dx + 0.5) * TS,
          y1 = oy + (b._dy + 0.45) * TS,
          hot = Math.max(0, 1 - (t - Math.max(a._thr || -1e9, b._thr || -1e9)) / 420),
          live = hot > 0 && hot <= 1 ? hot : 0,
          sag = TS * (reduced ? 0.25 : 0.25 + 0.06 * Math.sin(t / 380 + a.x)) * (1 - live);
        for (const [c, q] of [
          ['rgba(20,8,16,.6)', w + 2],
          [live ? '#ffd0da' : RED, w + 2.5 * live]
        ]) {
          cx.strokeStyle = c;
          cx.lineWidth = q;
          cx.beginPath();
          cx.moveTo(x0, y0);
          cx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1);
          cx.stroke();
        }
      };
    cx.save();
    cx.lineCap = 'round';
    // Each foe hangs on the nearest one before it, so the lines cross as little as they can.
    const on = L.filter(m => m._dx !== undefined);
    on.forEach((m, i) => {
      if (i) line(on.slice(0, i).reduce((a, b) => (man(b, m) < man(a, m) ? b : a)), m, Math.max(1.5, TS * 0.045));
    });
    const h = on.find(m => m.heart);
    if (h && P._dx !== undefined) line(P, h, Math.max(2, TS * 0.07));
    for (const m of on) {
      cx.strokeStyle = RED;
      cx.lineWidth = Math.max(1.5, TS * 0.05);
      cx.beginPath();
      cx.ellipse(ox + (m._dx + 0.5) * TS, oy + (m._dy + 0.52) * TS, TS * 0.26, TS * 0.09, 0, 0, 6.3);
      cx.stroke();
    }
    cx.restore();
  }
  if (P.cls === 'dancer' && P._dx !== undefined) {
    const n = beatCap(),
      b = P.beats | 0;
    if (!b && !watchers().length) return;
    const w = Math.min(TS * 0.2, (TS * 1.3) / n),
      x = ox + (P._dx + 0.5) * TS - ((n - 1) * w) / 2,
      y = oy + (P._dy + 1.08) * TS,
      pop = clamp(1 - (t - (P._beatT || -1e9)) / 220, 0, 1);
    for (let i = 0; i < n; i++) {
      const r = w * 0.34 * (i === b - 1 && pop <= 1 ? 1 + 0.8 * pop : 1);
      cx.fillStyle = 'rgba(14,8,18,.85)';
      cx.beginPath();
      cx.arc(x + i * w, y, r + 1.5, 0, 6.3);
      cx.fill();
      cx.fillStyle = i < b ? (b === n ? '#ffd166' : RED) : '#4a3a4e';
      cx.beginPath();
      cx.arc(x + i * w, y, r, 0, 6.3);
      cx.fill();
    }
    const m = grabbed();
    if (m && m._dx !== undefined) {
      cx.strokeStyle = RED;
      cx.lineWidth = Math.max(2, TS * 0.07);
      cx.beginPath();
      cx.moveTo(ox + (P._dx + 0.5) * TS, oy + (P._dy + 0.45) * TS);
      cx.lineTo(ox + (m._dx + 0.5) * TS, oy + (m._dy + 0.45) * TS);
      cx.stroke();
    }
  }
}
// Lines for the hero panel: [picture, number, name, text, kind].
function trialFx() {
  const o = [];
  if (P.cls === 'dancer' && P.tango > 0) o.push(['ab:tango', P.tango, 'Tango', 'Every step drags your partner along and hurts it.', 'gold']);
  if (P.cls === 'weaver') {
    const L = tiedUp(),
      h = L.find(m => m.heart);
    if (L.length) o.push(['ab:thread', L.length, 'Tied foes', `${L.length} of ${tieMax()}. Each takes ${pct(0.5 + 0.1 * (P.perks.tight | 0))} of the damage the others take.`, 'gold']);
    if (h) o.push(['ab:thread_heart', `${Math.max(0, h.hp)}/${h.mhp}`, 'Heartstring', `${cap(nm(h))} takes ${P.perks.scar ? 'triple' : 'double'} the damage enemy blows deal to you.`, 'gold']);
  }
  return o;
}
