/* ---------- the Dancer's rules (data/dancer.js) ----------
   While a foe is near, the four tiles beside her light up, one for each kind of note (STEPS), and a step onto one gives it.
   P.beats holds her notes, the oldest first. A hit plays the oldest one (playNote). P.lit holds the kinds of the four
   tiles, in the order of DIRS.
   The rest of the game asks here at a few places: beatMul (dmgMul), beatCrit (critP), beatDodge (dodgeP), beatDef (defP),
   danceTurn and danceLight (endTurn), playNote and danceHit (attackMon), noteBlock (hurtP), slipOn (confirmAim),
   tuneDue (resumePending), danceTiles and danceDraw (draw). */
const RED = '#ff4d6d';
// A slip that can go on: n dashes made, hit the foes it went through.
let chain = null;
const beatCap = () => (P && P.sub === 'harmony' ? 6 : 5);
const beatN = () => (P.beats || []).length;
// Notes of a kind she holds: each also helps a little.
const beatOf = k => (P && P.cls === 'dancer' && P.beats ? P.beats.filter(q => q === k).length : 0);
const beatMul = () => 1 + STEPS.red.v * beatOf('red');
const beatCrit = () => STEPS.gold.v * beatOf('gold');
const beatDodge = () => STEPS.green.v * beatOf('green');
const beatDef = () => STEPS.blue.v * beatOf('blue');
// The awake foes near enough to dance for.
const crowd = () =>
  RUN.mons.filter(
    m => !m.dead && m.awake && !m.subdued && m.st !== 'statue' && man(m, P) <= STEPR && los(P.x, P.y, m.x, m.y)
  );
const SCALE = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2];
// New notes, by kind. Past the limit one goes (dropNote).
function addBeats(L) {
  const n = beatN();
  P.beats = [...(P.beats || []), ...L];
  while (beatN() > beatCap()) dropNote();
  P._beatT = fxT();
  // Each one is the next note of a scale, and the last one rings.
  snd('beat', null, null, { pitch: SCALE[P.beats.length - 1], force: 1 });
  if (n < beatCap() && P.beats.length === beatCap()) snd('beatFull', null, null, { at: 0.05 });
}
const anyBeats = n => Array.from({ length: n }, () => STEPK[Math.floor(R() * STEPK.length)]);
// Start of endTurn: the note of the tile she stepped on; waiting loses the oldest one. The tiles are new after every step, and only then.
function danceTurn() {
  if (P.cls !== 'dancer') return;
  const d = RUN.floor === P.lf ? DIRS.findIndex(([a, b]) => P.x - P.lx === a && P.y - P.ly === b) : -1;
  if (d >= 0) {
    const k = P.lit && P.lit[d];
    if (k) {
      addBeats([k]);
    }
    P.lit = null;
  } else if (!RUN.noise && beatN() && crowd().length) loseNote();
  keepPlace();
}
// Which note goes when one has to: the oldest, but on the Harmony path one without a pair first.
function dropNote() {
  const i = P.sub === 'harmony' ? noteGroups().findIndex(g => g.n === 1) : 0;
  P.beats.splice(Math.max(0, i), 1);
}
function loseNote() {
  dropNote();
  if (!beatN()) snd('beatLost');
}
// End of endTurn: light the tiles, or let the oldest note go when nobody is near.
function danceLight() {
  if (P.cls !== 'dancer') return;
  if (crowd().length) {
    if (!P.lit) lightUp();
    return;
  }
  P.lit = null;
  P.nblock = 0;
  if (beatN()) loseNote();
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
/* ---------- playing notes ----------
   A hit on foe m uses up her oldest note. Returns k the kind, n how many of them, e how many times the effect, r if it is
   upgraded and mul the damage of the blow.
   On the Harmony path 2 notes of one colour in a row play together, 3 with Triad, and one alone is weak (noteForce). */
const tuned = k => (P.tuned && P.tuned[k]) | 0;
const notePow = k => STEPS[k].pow[tuned(k)];
// How many of the notes L play together from place i on. With Triad 4 of a colour are two pairs, not 3 and a weak one.
function noteRun(L, i) {
  if (P.sub !== 'harmony') return 1;
  let n = 1;
  while (L[i + n] === L[i]) n++;
  return P.perks.triad && n > 2 && n !== 4 ? 3 : Math.min(n, 2);
}
const noteForce = n => (P.sub === 'harmony' ? [0.5, 3, 5][n - 1] : 1);
// For each note she holds, how many play together with it and its place among them.
function noteGroups() {
  const L = P.beats || [],
    out = [];
  for (let i = 0; i < L.length; ) {
    const n = noteRun(L, i);
    for (let j = 0; j < n; j++) out.push({ n, j });
    i += n;
  }
  return out;
}
const ailing = m => m.poison > 0 || m.burn > 0 || wkOn(m);
function playNote(m) {
  if (P.cls !== 'dancer' || !beatN()) return null;
  const k = P.beats[0],
    r = tuned(k),
    n = noteRun(P.beats, 0),
    e = noteForce(n),
    hp = m.hp / m.mhp;
  if (P.leadin) P.leadin = 0;
  else P.beats.splice(0, n);
  tallyAdd('notes', n);
  // nfull: only a full note stuns the attacker and gives one back.
  if (k === 'blue') {
    P.nfull = e < 1 ? (P.nblock ? P.nfull | 0 : 0) : 1;
    P.nblock = Math.max(P.nblock || 0, e);
  }
  motes(m.x, m.y, STEPS[k].c, 5 * n);
  const mul = 1 + (k === 'red' ? notePow(k) * e * (hp > 0.5 ? 3 : 1) : k === 'gold' && hp < 0.4 ? notePow(k) * e : 0);
  if (mul > 1) addFloat(m.x, m.y - 0.5, `+${Math.round(100 * (mul - 1))}%`, STEPS[k].c);
  if (k === 'blue') addFloat(P.x, P.y - 0.4, 'guard', STEPS.blue.c);
  // A weak note has nothing of its upgrade but the bigger number.
  return { k, n, e, r: e < 1 ? 0 : r, mul };
}
// After a blow of d damage on m that played a note.
function noteAfter(note, m, d) {
  if (!note || !RUN.active) return;
  if (note.k === 'red' && note.r)
    RUN.mons
      .filter(o => o !== m && !o.dead && !o.subdued && cheb(o, P) === 1 && !(o.st === 'statue' && !o.awake))
      .forEach(o => damageMon(o, Math.max(1, Math.round(d / 2)), false, 'blast'));
  if (note.k === 'gold' && m.dead && !m.sum) {
    const g = Math.ceil(note.e * (1 + note.r) * (2 + RUN.floor));
    P.gold += g;
    snd('gold');
    addFloat(m.x, m.y - 0.5, `+${g} gold`, '#f5d04a');
    if (note.r) addBeats(anyBeats(2));
  }
  if (note.k === 'green' && !m.dead) ail(m, shuffle(['poison', 'burn', 'curse']).slice(0, ailN(note.r, note.e)), ailT(note.r, note.e, ailing(m)));
}
// Ailments L for n turns.
function ail(m, L, n) {
  if (L.includes('poison')) m.poison = Math.max(m.poison || 0, n);
  if (L.includes('burn')) m.burn = Math.max(m.burn || 0, n);
  if (L.includes('curse')) {
    // Like the Mage's curse: no armour and weaker blows, but it takes no more damage than that.
    if (!wkOn(m)) {
      m.wkDef = m.def;
      m.def = 0;
      m.wkA = 0.25;
      m.wkB = 0.001;
    }
    m.wkT = Math.max(m.wkT | 0, RUN.turn + n + 1);
  }
  addFloat(m.x, m.y - 0.5, L.map(k => ({ poison: 'poison', burn: 'fire', curse: 'curse' })[k]).join(' + '), STEPS.green.c);
}
function danceHit() {
  if (P.cls === 'dancer') snd('ringCut');
}
// The part of the next blow that the played blue notes take, at most all of it.
const guardPart = () => Math.min(1, P.nblock * notePow('blue'));
// Returns what is left of a blow of d.
function noteBlock(d, src) {
  const left = Math.floor(d * (1 - guardPart()));
  P.nblock = Math.max(0, P.nblock - 1 / notePow('blue'));
  if (P.nblock < 0.01) P.nblock = 0;
  snd('block');
  addFloat(P.x, P.y - 0.4, `blocked ${d - left}`, STEPS.blue.c);
  addGuard(d - left);
  const full = P.nfull;
  if (!P.nblock) P.nfull = 0;
  if (full && tuned('blue') && src && typeof src === 'object' && src.en != null && !src.dead) stunMon(src, 1);
  if (full && src && typeof src === 'object' && src.t && (MON[src.t].boss || isMini(src) || isElite(src))) addBeats(anyBeats(1));
  return left;
}

/* ---------- upgrading a note ----------
   Its own pick, on top of the perks, once for each kind. P.tuneO holds the 2 on offer, so that a reload shows the same ones. */
const tuneLeft = () => STEPK.filter(k => !tuned(k));
function tuneDue() {
  if (P.cls !== 'dancer') return false;
  let n = TUNE_AT.filter(l => P.lvl >= l).length;
  if (RUN.mode !== 'arena') {
    const late = TUNE_LATE.filter(q => RUN.floor >= q[0]).pop();
    if (late) n = Math.max(n, late[1]);
  }
  return STEPK.length - tuneLeft().length < Math.min(STEPK.length, n + (P.tuneX | 0));
}
// The upgrades she has, for the panel.
const tuneList = () => STEPK.filter(tuned).map(k => ({ n: STEPS[k].up.n, d: `${STEPS[k].n}. ${STEPS[k].up.d}` }));
function openTune() {
  if (!P.tuneO) P.tuneO = shuffle(tuneLeft()).slice(0, 2);
  const L = P.tuneO;
  openModal(
    'tune',
    `<h2>Upgrade a note</h2><p class="mute">Choose which note gets better.${L.length > 1 ? ` Keys 1 to ${L.length} pick too.` : ''}</p><div class="choices">${L.map((k, i) => {
      const S = STEPS[k];
      return `<button type="button" class="choice" data-tune="${i}" style="border-color:${S.c}"><span class="k">${i + 1}, ${S.n.toLowerCase()}</span><img class="pi" src="${icon('ab:n_' + k)}" alt=""><span class="t">${S.up.n}</span><span>${S.up.d}</span></button>`;
    }).join('')}</div>`
  );
}
function pickTune(i) {
  const k = P.tuneO && P.tuneO[i];
  if (!k) return;
  P.tuneO = null;
  snd('select', null, null, { now: 1 });
  P.tuned = { ...P.tuned, [k]: 1 };
  log(`${STEPS[k].n} upgraded: ${STEPS[k].up.n}.`, 'good', SEEN);
  saveRun();
  closeModal();
}

/* ---------- where her moves go ---------- */
/* Where a slip through m ends, or nothing. Any of the 8 sides will do, but on a diagonal not between two walls.
   With Long leap m may be 2 tiles away in a straight line, with a free tile between. */
function slipPath(m) {
  const n = cheb(m, P),
    dx = Math.sign(m.x - P.x),
    dy = Math.sign(m.y - P.y),
    gap = (x, y) => !dx || !dy || !solid(I(x + dx, y)) || !solid(I(x, y + dy));
  if (!n || n > slipReach() || m.x !== P.x + dx * n || m.y !== P.y + dy * n) return null;
  for (let k = 0; k <= n; k++) {
    const x = P.x + dx * k,
      y = P.y + dy * k;
    if (!gap(x, y) || (k !== n - 1 && !canStep(x + dx, y + dy))) return null;
  }
  return { x: m.x + dx, y: m.y + dy };
}
const slipReach = () => (P.perks.fourth ? 2 : 1);
const slipMax = () => (P.sub === 'acrobat' ? 3 : 1);
const movable = m => !MON[m.t].boss && !MON[m.t].rooted && m.st !== 'statue';

/* The way of a Flourish in one direction, through foes, up to its last free tile: [{ x, y, m }], m the foe that stands there. */
const sweepPath = (dx, dy) => {
  const out = [];
  for (let k = 1; k <= ABIL.sweep.r; k++) {
    const x = P.x + dx * k,
      y = P.y + dy * k,
      m = inb(x, y) && monAt(x, y);
    if (m ? m.st === 'statue' || solid(I(x, y)) : !canStep(x, y)) break;
    out.push({ x, y, m });
  }
  while (out.length && out[out.length - 1].m) out.pop();
  return out;
};
// Aimed at tile i: the way to it, or past it if a foe stands there.
const sweepTo = i => {
  const L = sweepPath(...spearDir(i)),
    k = L.findIndex(q => I(q.x, q.y) === i),
    n = L.findIndex((q, j) => j >= k && !q.m);
  return k < 0 ? [] : L.slice(0, n + 1);
};
// The foes it cuts: on the way, and beside it with Wide skirt.
const sweepHits = L => {
  const on = L.map(q => q.m).filter(m => m && !m.subdued),
    side = P.perks.replay ? RUN.mons.filter(m => !m.dead && !m.subdued && !on.includes(m) && !(m.st === 'statue' && !m.awake) && L.length && (L[0].x === P.x ? m.x !== P.x : m.y !== P.y) && [P, ...L].some(q => man(q, m) === 1)) : [];
  return { on, side };
};

/* ---------- aiming ---------- */
const DANCE_AB = new Set(['slip', 'swap', 'finale', 'sweep']);
// Why an ability cannot be used now, or nothing.
function danceCant(id) {
  if (id === 'finale' && !beatN()) return 'You have no notes. Step on a lit tile to get one.';
  if (id === 'sweep' && !targets(id).length) return 'Flourish needs a free tile to stop on.';
  if (id === 'slip' && !targets(id).length) return `Slip needs a foe ${slipReach() > 1 ? 'up to 2 tiles away in a straight line' : 'on one of your 8 sides'} with a free tile behind it.`;
}
function danceTargets(id) {
  const at = m => I(m.x, m.y),
    see = r => RUN.mons.filter(m => !m.dead && !m.subdued && m.st !== 'statue' && vis[at(m)] === 1 && man(m, P) <= r);
  if (id === 'slip') return see(2 * slipReach()).filter(m => slipPath(m) && !(chain && chain.hit.includes(m))).map(at);
  if (id === 'swap') return see(ABIL.swap.r).filter(movable).map(at);
  if (id === 'sweep') return DIRS.flatMap(d => sweepPath(...d).map(at));
  return [];
}
// Flourish starts aimed at the shortest way through the most foes.
function danceAim(id, vt) {
  if (id !== 'sweep') return null;
  let best = null,
    n = 0;
  for (const i of vt.filter(i => !monAt(i % MW, Math.floor(i / MW)))) {
    const { on, side } = sweepHits(sweepTo(i)),
      c = on.length * 10 + side.length;
    if (c > n) [best, n] = [i, c];
  }
  if (best != null) return best;
  // Nobody to cut: all the way where she looks, else the longest way.
  const L = [[P.face < 0 ? -1 : 1, 0], ...DIRS].map(d => sweepPath(...d)),
    q = (L[0].length ? L[0] : L.sort((a, b) => b.length - a.length)[0]).slice(-1)[0];
  return I(q.x, q.y);
}
// An arrow key aims a Flourish all the way in that direction; the same key again stops her a tile sooner.
function sweepTurn(dx, dy) {
  const free = sweepPath(dx, dy)
    .filter(q => !q.m)
    .map(q => I(q.x, q.y));
  if (!free.length) return;
  const way = sweepTo(aim.cur).slice(-1)[0],
    k = free.indexOf(I(way.x, way.y));
  aim.cur = free[(k > 0 && aim.dir === dx + 2 * dy ? k : free.length) - 1];
  aim.dir = dx + 2 * dy;
}
// The tile a click on tile i stops her at: past a foe, and beside the way in the direction it lies in.
function sweepNear(i) {
  const to = sweepTo(i).pop();
  if (to) return I(to.x, to.y);
  const dx = (i % MW) - P.x,
    dy = Math.floor(i / MW) - P.y,
    d = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)],
    L = sweepPath(...d),
    n = Math.min(L.length, Math.max(Math.abs(dx), Math.abs(dy))),
    q = L.find((q, k) => k >= n - 1 && !q.m);
  return q ? I(q.x, q.y) : i;
}
// The way while she aims a Flourish: gold where she stops, red on the foes she cuts.
function sweepDraw(ox, oy, pulse) {
  const L = sweepTo(aim.cur),
    end = L[L.length - 1],
    { on, side } = sweepHits(L),
    box = (q, c, a) => {
      cx.globalAlpha = a;
      cx.fillStyle = c;
      cx.fillRect(ox + q.x * TS, oy + q.y * TS, TS, TS);
      cx.globalAlpha = 1;
    };
  for (const q of L) if (!q.m) box(q, '#ffd9a8', 0.18);
  for (const m of [...on, ...side]) box(m, '#ff4d5e', 0.3 + 0.15 * pulse);
  if (end) box(end, '#ffd166', 0.35 + 0.2 * pulse);
}

/* ---------- casting ---------- */
// Foe m does nothing in the turn that ends now, however fast it is.
function skipTurn(m) {
  m.en = -(m.sp || MON[m.t].sp);
  m.lastD = null;
}
const danceDmg = (m, k, g) => Math.max(1, Math.round(roll(atkP() * k) * dmgMul(m) * g) - m.def);
function danceCast(id, t, g) {
  const m = t && monAt(t.x, t.y),
    x0 = P.x,
    y0 = P.y;
  if (id === 'slip') return !!m && danceSlip(m, g);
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
    // Else it would step out of her old place at once, and it would not look like a swap. It can still
    // attack from there. No lastD: it does not lunge.
    m.held = RUN.turn + 1;
    m.lastD = null;
    slideTo(P, x0, y0, fxT(), 180);
    slideTo(m, mx, my, fxT(), 180, 1);
    beat(180);
    ring(P.x, P.y, RED, 1, { gnd: 1 });
    ring(m.x, m.y, RED, 1, { gnd: 1 });
    monTrap(m);
    for (const o of crowd) {
      if (m.dead) break;
      skipTurn(o);
      bump(o, m.x - o.x, m.y - o.y);
      beat(FXC.lunge);
      slash(m.x, m.y, m.x - o.x, m.y - o.y, '#ff5a5a');
      fxFrom = o;
      damageMon(m, Math.max(1, roll(o.atk) - m.def), false, 'ally');
      fxFrom = null;
    }
    if (P.perks.request && crowd.length) addBeats(anyBeats(crowd.length));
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
    for (const o of L) damageMon(o, danceDmg(o, 0.5 * n, g), false, 'ability');
    // They still count for the finale itself.
    P.beats = [];
    if (P.perks.curtain && n >= 5) L.forEach(o => !o.dead && stunMon(o, 1));
    log(`Grand finale: ${n} note${n > 1 ? 's' : ''} into ${L.length} foe${L.length > 1 ? 's' : ''}.`, 'good', SEEN);
    return true;
  }
  if (id === 'sweep') {
    const way = sweepTo(I(t.x, t.y)),
      end = way[way.length - 1];
    if (!end) return false;
    const [dx, dy] = spearDir(I(t.x, t.y)),
      { on, side } = sweepHits(way),
      far = o => (o.x - x0) * dx + (o.y - y0) * dy,
      n = way.length,
      t0 = fxT(),
      ms = 70;
    lookAt(end);
    P.x = end.x;
    P.y = end.y;
    slideTo(P, x0, y0, t0, ms * n);
    for (const o of [...on, ...side].sort((a, b) => far(a) - far(b))) {
      if (!RUN.active) break;
      if (o.dead) continue;
      fxCur = Math.max(fxCur, t0 + ms * Math.max(0, far(o)));
      slash(o.x, o.y, dx, dy, RED);
      // The held notes count for the blow, also the one it plays. The foes beside her play none.
      const base = danceDmg(o, 0.75, g),
        note = on.includes(o) ? playNote(o) : null,
        d = Math.round(base * (note ? note.mul : 1));
      damageMon(o, d, false, 'ability');
      noteAfter(note, o, d);
    }
    fxCur = Math.max(fxCur, t0 + ms * n);
    ring(P.x, P.y, RED, 0.9, { gnd: 1 });
    const c = on.length + side.length;
    log(c ? `Your flourish cuts ${c > 1 ? c + ' foes' : nm(on[0] || side[0])}.` : 'You dance across the floor.', 'good', SEEN);
    if (RUN.active) landHere();
    return true;
  }
  return false;
}
/* A slip through m. An Acrobat goes on through a foe beside the place where she lands, each foe once: by herself if there
   is one, and if there are more the player picks (chain, slipOn). */
function danceSlip(m, g) {
  const c = chain || { n: 0, hit: [] },
    t0 = fxT(),
    x0 = P.x,
    y0 = P.y,
    ms = 140,
    pts = [];
  chain = null;
  if (!slipPath(m)) return false;
  if (!c.n) addBeats(P.sub === 'harmony' ? (k => [k, k])(anyBeats(1)[0]) : anyBeats(2));
  for (let o = m; o; ) {
    const s = slipPath(o),
      dx = s.x - P.x,
      dy = s.y - P.y;
    lookAt(o);
    ghost(P.cls, P.x, P.y, P.face < 0, 0, 0.6);
    P.x = s.x;
    P.y = s.y;
    pts.push(s);
    fxCur = Math.max(fxCur, t0 + ms * (pts.length - 0.5));
    slash(o.x, o.y, dx, dy, RED);
    damageMon(o, danceDmg(o, 1 + 0.25 * c.n, g), false, 'ability');
    c.n++;
    c.hit.push(o);
    if (!RUN.active) return true;
    landHere();
    if (P.dead || !RUN.active) return true;
    o = null;
    if (c.n < slipMax()) {
      chain = c;
      computeFOV();
      const L = danceTargets('slip');
      if (L.length === 1) o = monAt(L[0] % MW, Math.floor(L[0] / MW));
      if (L.length < 2) chain = null;
    }
  }
  slideTo(P, x0, y0, t0, ms * pts.length);
  P._slide.pts = pts;
  fxCur = Math.max(fxCur, t0 + ms * pts.length);
  ring(P.x, P.y, RED, 0.9, { gnd: 1 });
  if (P.perks.leadin) P.leadin = 1;
  log(`You slip through ${c.n > 1 ? c.n + ' foes' : nm(m)}.`, 'good', SEEN);
  return true;
}
// After a slip that can go on: pick the next foe.
function slipOn(slot) {
  if (!chain) return;
  const vt = chain.n < slipMax() ? targets('slip') : [];
  if (!vt.length || !RUN.active || P.dead) {
    chain = null;
    return;
  }
  aim = { slot, id: 'slip', valid: vt, cur: defaultTarget('slip', vt) };
  showAimBar();
  renderUI();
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
// The lit tiles beside her, on the floor under the figures: the colour and the picture of their note.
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
// Her notes as dots at her feet, the oldest, which plays next, on the left.
function danceDraw(t, ox, oy) {
  if (P.cls !== 'dancer' || P._dx === undefined) return;
  const n = beatCap(),
    b = beatN();
  if (!b && !P.lit) return;
  const w = Math.min(TS * 0.22, (TS * 1.4) / n),
    x = ox + (P._dx + 0.5) * TS - ((n - 1) * w) / 2,
    y = oy + (P._dy + 1.08) * TS,
    pop = clamp(1 - (t - (P._beatT || -1e9)) / 220, 0, 1);
  const G = noteGroups(),
    harm = P.sub === 'harmony';
  for (let i = 0; i < n; i++) {
    // Harmony: notes that play together hang on a bar, one without a pair is small.
    const lone = harm && i < b && G[i].n === 1,
      r = w * (lone ? 0.24 : 0.36) * (i === b - 1 ? 1 + 0.8 * pop : 1);
    if (i < b && G[i].j) {
      cx.fillStyle = STEPS[P.beats[i]].c;
      cx.fillRect(x + (i - 1) * w, y - w * 0.14, w, w * 0.28);
    }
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
// Her notes in the panel, a slot for each, the one that plays next first.
function beatBar() {
  const L = P.beats || [],
    G = noteGroups(),
    sum = STEPK.filter(beatOf).map(k => STEPS[k].say(beatOf(k)));
  return `<div class="hb beats" ${tip('Rhythm', `${L.length ? `Your next hit plays ${noteRun(L, 0) > 1 ? `the first ${noteRun(L, 0)} notes together` : 'the first note'}: ${STEPS[L[0]].does(noteForce(noteRun(L, 0)) < 1 ? 0 : tuned(L[0]), noteForce(noteRun(L, 0)))}.` : 'Step on a lit tile to get a note.'}${sum.length ? ` Held notes give ${sum.join(', ')}.` : ''}`)}><img src="${icon('ab:s_beat')}" alt=""><div class="slots">${Array.from(
    { length: beatCap() },
    (_, i) => (L[i] ? `<i class="${i < noteRun(L, 0) ? 'next' : ''}${P.sub !== 'harmony' ? '' : G[i].n === 1 ? ' lone' : G[i].j ? ' tied' : ''}" style="--c:${STEPS[L[i]].c}"><img src="${icon('ab:' + STEPS[L[i]].ic)}" alt="${STEPS[L[i]].t}"></i>` : '<i></i>')
  ).join('')}</div></div>`;
}
