/* ---------- the Dancer's rules (data/dancer.js) ----------
   The rest of the game asks here at a few places: beatMul (dmgMul), beatDodge (dodgeP), beatCrit (critP), danceTurn (endTurn),
   danceHit (attackMon), danceHurt (hurtP), danceKill (killMon), danceNotes and danceDraw (draw). */
const RED = '#ff4d6d';
const beatCap = () => (P.sub === 'star' ? 8 : 5);
const SCALE = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2];
const BEATUSE = 1;
const beatMul = () => (P && P.beats ? 1 + 0.15 * P.beats : 1);
const beatDodge = () => (P.beats | 0) * 0.02 * (1 + (P.perks.grace | 0));
const beatCrit = () => (P.perks.spotlight && P.beats >= 6 ? 0.25 : 0);
/* A foe gives a beat for the first step that ends beside it, corners too, and not again before she lands a hit (m.danced).
   So there is nothing to gain from walking in circles or running, and the most in the middle of a crowd.
   It has to be able to fight: awake, not stunned, not cowering. */
const partner = m => !m.dead && m.awake && !(m.stun > 0) && !m.subdued && m.st !== 'statue';
const beside = () => RUN.mons.filter(m => partner(m) && cheb(m, P) === 1);
function addBeats(n) {
  const b = P.beats | 0;
  P.beats = clamp(b + n, 0, beatCap());
  P._beatT = fxT();
  if (P.beats <= b) return;
  // Each beat is the next note of a scale, and the last one rings.
  snd('beat', null, null, { pitch: SCALE[P.beats - 1], force: 1 });
  if (P.beats === beatCap()) snd('beatFull', null, null, { at: 0.05 });
}
// Start of endTurn: a step or a turn of waiting. Blows and abilities (they make noise) are paid for where they happen.
function danceTurn() {
  if (P.cls !== 'dancer') return;
  const L = beside(),
    step = RUN.floor === P.lf && Math.abs(P.x - P.lx) + Math.abs(P.y - P.ly) === 1;
  if (!L.length) {
    if (P.beats && (step || !RUN.noise)) {
      P.beats--;
      if (!P.beats) snd('beatLost');
    }
  } else if (step) {
    const fresh = L.filter(m => !m.danced);
    fresh.forEach(m => (m.danced = 1));
    if (fresh.length) addBeats(fresh.length);
  }
  keepPlace();
}
// She landed a hit: every foe can give a beat again.
const newDance = () => RUN.mons.forEach(m => (m.danced = 0));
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

function danceHurt() {
  if (P.cls === 'dancer' && P.sub === 'star' && P.beats) P.beats--;
}
function danceHit() {
  if (P.cls !== 'dancer') return;
  snd('ringCut');
  if (!(P.perks.fullhouse && beside().length >= 3)) P.beats = Math.max(0, (P.beats | 0) - BEATUSE);
  newDance();
}
function danceKill(m) {
  if (P.cls === 'dancer' && P.perks.encore && !m.sum) addBeats(2);
}
// The free tiles of a Flourish in one direction, and the foes beside the way to tile n of it.
const sweepPath = (dx, dy) => {
  const out = [];
  for (let k = 1; k <= (P.perks.wide ? 6 : ABIL.sweep.r); k++) {
    const q = { x: P.x + dx * k, y: P.y + dy * k };
    if (!canStep(q.x, q.y)) break;
    out.push(q);
  }
  return out;
};
const sweepHits = (dx, dy, n) =>
  RUN.mons.filter(m => {
    const a = (m.x - P.x) * dx + (m.y - P.y) * dy,
      b = Math.abs((m.x - P.x) * dy + (m.y - P.y) * dx);
    return !m.dead && !m.subdued && b === 1 && a >= 0 && a <= n && !(m.st === 'statue' && !m.awake);
  });

/* ---------- aiming ---------- */
const DANCE_AB = new Set(['slip', 'swap', 'finale', 'sweep']);
// Why an ability cannot be used now, or nothing.
function danceCant(id) {
  if (id === 'finale' && !P.beats) return 'You have no beats. Step up beside a foe to get one.';
  if (id === 'slip' && !targets(id).length) return 'Slip needs a foe next to you with a free tile behind it.';
}
function danceTargets(id) {
  const at = m => I(m.x, m.y),
    see = r => RUN.mons.filter(m => !m.dead && !m.subdued && m.st !== 'statue' && vis[at(m)] === 1 && man(m, P) <= r);
  if (id === 'slip') return see(1).filter(slipPath).map(at);
  if (id === 'swap') return see(swapR()).filter(movable).map(at);
  if (id === 'sweep') return DIRS.flatMap(([dx, dy]) => sweepPath(dx, dy).map(at));
  return [];
}
// Flourish starts aimed at the shortest way past the most foes.
function danceAim(id, vt) {
  if (id !== 'sweep') return null;
  let best = vt[0],
    n = 0;
  for (const [dx, dy] of DIRS)
    sweepPath(dx, dy).forEach((q, k) => {
      const c = sweepHits(dx, dy, k + 1).length;
      if (c > n) [best, n] = [I(q.x, q.y), c];
    });
  return best;
}

/* ---------- casting ---------- */
const danceDmg = (m, k, g) => Math.max(1, Math.round(roll(atkP() * k) * dmgMul(m) * g) - m.def);
function danceCast(id, t, g) {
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
      damageMon(o, danceDmg(o, P.sub === 'acrobat' ? 1 : 0.75, g), false, 'ability');
      if (!o.dead && P.perks.dizzy) stunMon(o, 1);
    });
    newDance();
    beat(40);
    ring(P.x, P.y, RED, 0.9, { gnd: 1 });
    if (P.sub === 'acrobat' && s.L.some(o => o.dead)) {
      castRefund = true;
      addFloat(P.x, P.y - 0.4, 'again!', RED);
    }
    if (!RUN.active) return true;
    landHere();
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
    // Her rings swing round for the first time.
    beat(170);
    shake(4 + n);
    hitStop(60 + 10 * n);
    ring(P.x, P.y, RED, 1.6, { w: 0.2, dur: 420 });
    motes(P.x, P.y, RED, 4 * n);
    for (const o of L) damageMon(o, danceDmg(o, 0.4 * n, g), false, 'ability');
    newDance();
    if (P.perks.bow) P.beats = Math.max(P.beats, 2);
    log(`Grand finale: ${n} beat${n > 1 ? 's' : ''} into ${L.length} foe${L.length > 1 ? 's' : ''}.`, 'good', SEEN);
    return true;
  }
  if (id === 'sweep') {
    const dx = Math.sign(t.x - x0),
      dy = Math.sign(t.y - y0),
      n = man(t, P),
      L = sweepHits(dx, dy, n).sort((a, b) => man(a, P) - man(b, P)),
      t0 = fxT(),
      ms = 70;
    lookAt(t);
    P.x = t.x;
    P.y = t.y;
    slideTo(P, x0, y0, t0, ms * n);
    for (const o of L) {
      if (!RUN.active) break;
      const k = Math.abs((o.x - x0) * dx + (o.y - y0) * dy);
      fxCur = Math.max(fxCur, t0 + ms * k);
      slash(o.x, o.y, dx || o.x - x0, dy || o.y - y0, RED);
      damageMon(o, danceDmg(o, P.perks.wide ? 1.1 : 0.8, g), false, 'ability');
    }
    fxCur = Math.max(fxCur, t0 + ms * n);
    if (L.length) {
      newDance();
      addBeats(L.length);
    }
    ring(P.x, P.y, RED, 0.9, { gnd: 1 });
    log(L.length ? `Your flourish cuts ${L.length > 1 ? L.length + ' foes' : nm(L[0])}.` : 'You dance across the floor.', 'good', SEEN);
    if (RUN.active) landHere();
    return true;
  }
  return false;
}
// After a move that is not a step.
function landHere() {
  pickup();
  const tr = trapAt(P.x, P.y);
  if (tr) springTrap(tr);
  keepPlace();
}

/* ---------- looks ---------- */
// A note over each foe near her that has a beat to give.
const noteImg = new Image();
function danceNotes(t, ox, oy) {
  if (P.cls !== 'dancer') return;
  if (!noteImg.src) noteImg.src = icon('ab:s_beat');
  if (!noteImg.complete) return;
  const w = TS * 0.42;
  for (const m of RUN.mons) {
    if (!partner(m) || m.danced || man(m, P) > 5 || !show[I(m.x, m.y)]) continue;
    const up = reduced ? 0 : Math.sin(t / 260 + m.x) * TS * 0.04;
    cx.drawImage(noteImg, ox + (m._dx + 0.72) * TS, oy + (m._dy - 0.62) * TS + up, w, w);
  }
}
// The beats at her feet.
function danceDraw(t, ox, oy) {
  if (P.cls !== 'dancer' || P._dx === undefined) return;
  const n = beatCap(),
    b = P.beats | 0;
  if (!b && !RUN.mons.some(m => partner(m) && man(m, P) <= 5)) return;
  const w = Math.min(TS * 0.2, (TS * 1.3) / n),
    x = ox + (P._dx + 0.5) * TS - ((n - 1) * w) / 2,
    y = oy + (P._dy + 1.08) * TS,
    pop = clamp(1 - (t - (P._beatT || -1e9)) / 220, 0, 1);
  for (let i = 0; i < n; i++) {
    const r = w * 0.34 * (i === b - 1 ? 1 + 0.8 * pop : 1);
    cx.fillStyle = 'rgba(14,8,18,.85)';
    cx.beginPath();
    cx.arc(x + i * w, y, r + 1.5, 0, 6.3);
    cx.fill();
    cx.fillStyle = i < b ? (b === n ? '#ffd166' : RED) : '#4a3a4e';
    cx.beginPath();
    cx.arc(x + i * w, y, r, 0, 6.3);
    cx.fill();
  }
}
