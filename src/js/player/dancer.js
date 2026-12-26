/* ---------- the Dancer's rules (data/dancer.js) ----------
   While a foe is near, the four tiles beside her light up, one for each kind of buff (STEPS), and a step onto one gives it.
   P.beats holds her buffs, the oldest first. P.lit holds the kinds of the four tiles, in the order of DIRS.
   The rest of the game asks here at a few places: beatMul (dmgMul), beatCrit (critP), beatDodge (dodgeP), beatDef (defP),
   danceTurn and danceLight (endTurn), danceHit (attackMon), danceHurt (hurtP), danceKill (killMon), danceTiles and
   danceDraw (draw). */
const RED = '#ff4d6d';
const beatCap = () => (P.sub === 'star' ? 8 : 5);
const beatN = () => (P.beats || []).length;
const beatOf = k => (P && P.cls === 'dancer' && P.beats ? P.beats.filter(q => q === k).length : 0);
const beatMul = () => 1 + STEPS.dmg.v * beatOf('dmg');
const beatCrit = () => STEPS.crit.v * beatOf('crit') + (P.perks.spotlight && beatN() >= 6 ? 0.25 : 0);
const beatDodge = () => (STEPS.dodge.v + 0.02 * (P.perks.grace | 0)) * beatOf('dodge');
const beatDef = () => STEPS.def.v * beatOf('def');
// The awake foes near enough to dance for.
const crowd = () =>
  RUN.mons.filter(
    m => !m.dead && m.awake && !m.subdued && m.st !== 'statue' && man(m, P) <= STEPR && los(P.x, P.y, m.x, m.y)
  );
const SCALE = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2];
// New buffs, by kind. Past the limit the oldest one goes.
function addBeats(L) {
  const n = beatN();
  P.beats = [...(P.beats || []), ...L].slice(-beatCap());
  P._beatT = fxT();
  // Each buff is the next note of a scale, and the last one rings.
  snd('beat', null, null, { pitch: SCALE[P.beats.length - 1], force: 1 });
  if (n < beatCap() && P.beats.length === beatCap()) snd('beatFull', null, null, { at: 0.05 });
}
const anyBeats = n => Array.from({ length: n }, () => STEPK[Math.floor(R() * STEPK.length)]);
// Start of endTurn: the buff of the tile she stepped on. The tiles are new after every step, and only then.
function danceTurn() {
  if (P.cls !== 'dancer') return;
  const d = RUN.floor === P.lf ? DIRS.findIndex(([a, b]) => P.x - P.lx === a && P.y - P.ly === b) : -1;
  if (d >= 0) {
    const k = P.lit && P.lit[d];
    if (k) {
      addBeats(P.perks.fullhouse && crowd().length >= 3 ? [k, k] : [k]);
      addFloat(P.x, P.y - 0.4, STEPS[k].t, STEPS[k].c);
    }
    P.lit = null;
  }
  keepPlace();
}
// End of endTurn: light the tiles, or let the oldest buff go when nobody is near.
function danceLight() {
  if (P.cls !== 'dancer') return;
  if (crowd().length) {
    if (!P.lit) lightUp();
    return;
  }
  P.lit = null;
  if (!beatN()) return;
  P.beats.shift();
  if (!beatN()) snd('beatLost');
}
function lightUp() {
  P.lit = STEPK.slice();
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(R() * (i + 1));
    [P.lit[i], P.lit[j]] = [P.lit[j], P.lit[i]];
  }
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

function danceHurt() {
  if (P.cls === 'dancer' && P.sub === 'star' && beatN()) P.beats.shift();
}
function danceHit() {
  if (P.cls === 'dancer') snd('ringCut');
}
function danceKill(m) {
  if (P.cls === 'dancer' && P.perks.encore && !m.sum) addBeats(anyBeats(2));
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
  if (id === 'finale' && !beatN()) return 'You have no buffs. Step on a lit tile to get one.';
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
    addBeats(anyBeats(2));
    s.L.forEach(o => {
      beat(50);
      slash(o.x, o.y, s.x - x0, s.y - y0, RED);
      damageMon(o, danceDmg(o, P.sub === 'acrobat' ? 1 : 0.75, g), false, 'ability');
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
      n = beatN();
    if (!L.length) {
      say('No foe is close enough for the finale.');
      return false;
    }
    // Her rings swing round for the first time.
    beat(170);
    shake(4 + n);
    hitStop(60 + 10 * n);
    ring(P.x, P.y, RED, 1.6, { w: 0.2, dur: 420 });
    motes(P.x, P.y, RED, 4 * n);
    for (const o of L) damageMon(o, danceDmg(o, 0.4 * n, g), false, 'ability');
    // They still count for the finale itself.
    P.beats = P.perks.bow ? P.beats.slice(-2) : [];
    log(`Grand finale: ${n} buff${n > 1 ? 's' : ''} into ${L.length} foe${L.length > 1 ? 's' : ''}.`, 'good', SEEN);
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
    if (L.length) addBeats(anyBeats(L.length));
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
  P.lit = null;
  if (crowd().length) lightUp();
}

/* ---------- looks ---------- */
// The lit tiles beside her, on the floor under the figures: the colour and the picture of their buff.
const stepImg = {};
function danceTiles(t, ox, oy) {
  if (P.cls !== 'dancer' || !P.lit || P.x !== P.lx || P.y !== P.ly) return;
  const p = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t / 260),
    w = Math.round(TS * 0.5);
  DIRS.forEach(([dx, dy], i) => {
    const x = P.x + dx,
      y = P.y + dy,
      S = STEPS[P.lit[i]];
    if (!inb(x, y) || !show[I(x, y)] || !canStep(x, y)) return;
    const im = stepImg[S.ic] || (stepImg[S.ic] = Object.assign(new Image(), { src: icon('ab:' + S.ic) })),
      px = ox + x * TS,
      py = oy + y * TS;
    cx.save();
    cx.fillStyle = S.c;
    cx.globalAlpha = 0.26 + 0.1 * p;
    cx.fillRect(px + 2, py + 2, TS - 4, TS - 4);
    cx.globalAlpha = 0.9;
    cx.strokeStyle = S.c;
    cx.lineWidth = Math.max(2, TS * 0.05);
    cx.strokeRect(px + TS * 0.07, py + TS * 0.07, TS * 0.86, TS * 0.86);
    if (im.complete) cx.drawImage(im, Math.round(px + (TS - w) / 2), Math.round(py + (TS - w) / 2), w, w);
    cx.restore();
  });
}
// Her buffs as dots at her feet, the oldest on the left.
function danceDraw(t, ox, oy) {
  if (P.cls !== 'dancer' || P._dx === undefined) return;
  const n = beatCap(),
    b = beatN();
  if (!b && !P.lit) return;
  const w = Math.min(TS * 0.22, (TS * 1.4) / n),
    x = ox + (P._dx + 0.5) * TS - ((n - 1) * w) / 2,
    y = oy + (P._dy + 1.08) * TS,
    pop = clamp(1 - (t - (P._beatT || -1e9)) / 220, 0, 1);
  for (let i = 0; i < n; i++) {
    const r = w * 0.36 * (i === b - 1 ? 1 + 0.8 * pop : 1);
    cx.fillStyle = 'rgba(14,8,18,.85)';
    cx.beginPath();
    cx.arc(x + i * w, y, r + 1.5, 0, 6.3);
    cx.fill();
    cx.fillStyle = i < b ? STEPS[P.beats[i]].c : '#4a3a4e';
    cx.beginPath();
    cx.arc(x + i * w, y, r, 0, 6.3);
    cx.fill();
  }
}
// Her buffs in the panel, a slot for each.
function beatBar() {
  const L = P.beats || [],
    sum = STEPK.filter(beatOf).map(k => STEPS[k].say(beatOf(k)));
  return `<div class="hb beats" ${tip('Rhythm', `${L.length} of ${beatCap()} buffs${sum.length ? ': ' + sum.join(', ') : ''}. A new one replaces the oldest.`)}><img src="${icon('ab:s_beat')}" alt=""><div class="slots">${Array.from(
    { length: beatCap() },
    (_, i) => (L[i] ? `<i style="--c:${STEPS[L[i]].c}"><img src="${icon('ab:' + STEPS[L[i]].ic)}" alt="${STEPS[L[i]].t}"></i>` : '<i></i>')
  ).join('')}</div></div>`;
}
