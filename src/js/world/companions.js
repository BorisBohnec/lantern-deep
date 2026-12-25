const BEAST = {
  cerbpup: {
    n: 'Cerberus',
    hp: 2.2,
    atk: 1.4,
    def: 2,
    sp: 115,
    tr: 'Three heads, three bites: its bites set foes alight.'
  },
  wolf: { n: 'wolf', hp: 1, atk: 1, def: 1, sp: 115, tr: 'Quick on its feet.' },
  rat: { n: 'rat', hp: 0.75, atk: 0.85, def: 0, sp: 125, tr: 'Small and very quick.' },
  bat: {
    n: 'bat',
    hp: 0.55,
    atk: 0.8,
    def: 0,
    sp: 130,
    tr: 'Fast. Heals itself for a quarter of the damage it bites.'
  },
  spider: { n: 'spider', hp: 0.9, atk: 0.9, def: 0, sp: 110, tr: 'Its bites poison.' },
  hound: { n: 'hellhound', hp: 1.1, atk: 1.1, def: 1, sp: 130, tr: 'Fast. Its bites set foes alight.' },
  slime: { n: 'slime', hp: 1.5, atk: 0.75, def: 0, sp: 90, tr: 'Its acid strips 1 armour per bite.' },
  troll: { n: 'troll', hp: 1.9, atk: 1.15, def: 2, sp: 85, tr: 'Slow, huge and hard to hurt.' },
  puffcap: {
    n: 'puffcap',
    hp: 1.2,
    atk: 0.75,
    def: 0,
    sp: 85,
    tr: 'Slow. Its spores poison what it bites and every foe beside that.'
  },
  ashcat: {
    n: 'ash cat',
    hp: 0.8,
    atk: 1.1,
    def: 0,
    sp: 135,
    tr: 'Very quick. A third of its bites strike twice.'
  },
  harpy: {
    n: 'harpy',
    hp: 0.85,
    atk: 1,
    def: 0,
    sp: 130,
    tr: 'Fast and winged: it flies straight over lava.'
  },
  gorger: {
    n: 'gorger',
    hp: 1.7,
    atk: 0.9,
    def: 1,
    sp: 85,
    tr: 'Slow and always hungry: every kill heals it for 30% of its health.'
  },
  boar: {
    n: 'cinder boar',
    hp: 1.3,
    atk: 1,
    def: 2,
    sp: 100,
    tr: 'Thick hide: it takes 2 less damage from every hit.'
  },
  frostfang: {
    n: 'frostfang',
    hp: 1,
    atk: 1,
    def: 1,
    sp: 120,
    tr: 'Every third bite freezes its target for a turn.'
  }
};
const pets = () => ((RUN && RUN.allies) || []).filter(a => a.pet && !a.dead);
const petN = a => (BEAST[a.kind] ? BEAST[a.kind].n : 'companion');
function petStats(kind, a) {
  const B = BEAST[kind] || BEAST.wolf,
    m =
      (P.perks.alpha ? 1.3 : 1) *
      (P.perks.menagerie ? 1 + 0.06 * Math.min(5, (RUN.tamed || []).length) : 1) *
      (P.sub === 'pack' ? packMul() : P.sub === 'soul' ? TUNE('soulW') || 0.8 : 1),
    // A Soulbond companion never comes back weaker (11.8).
    w = P.sub === 'soul' ? 1 : Math.max(0.4, 1 - 0.2 * ((a && a.weak) || 0)),
    tr = (a && a.tr) || [];
  let mhp = Math.round((14 + 4 * lvE()) * B.hp * m * (hasR('kinship') ? 1.3 : 1) * w),
    atk = Math.max(1, Math.round((2 + 0.7 * lvE()) * B.atk * m * w)),
    def = B.def;
  for (const q of (a && a.gear) || []) {
    if (q.k === 'blade') atk += q.v;
    else if (q.k === 'hide') def += q.v;
    else if (q.k === 'collar') mhp = Math.round(mhp * 1.15);
  }
  if (tr.indexOf('maul') >= 0) atk = Math.round(atk * 1.15);
  if (tr.indexOf('tough') >= 0) mhp = Math.round(mhp * 1.3);
  if (tr.indexOf('hide') >= 0) def += 2;
  const u = (a && a.ups) || {};
  if (u.hp) mhp = Math.max(mhp + 3 * u.hp, Math.round(mhp * (1 + 0.05 * u.hp)));
  if (u.atk) atk = Math.max(atk + u.atk, Math.round(atk * (1 + 0.05 * u.atk)));
  if (u.def) def += u.def;
  return { mhp, atk, def, sp: B.sp + (tr.indexOf('swift') >= 0 ? 10 : 0) };
}
const SBT = {
  wolf: ['pounce', 'maul', 'swift', 'guard'],
  rat: ['swift', 'venom', 'twin', 'tough'],
  bat: ['shred', 'swift', 'twin', 'maul'],
  spider: ['venom', 'shred', 'tough', 'pounce'],
  hound: ['burn', 'swift', 'maul', 'pounce'],
  slime: ['shred', 'tough', 'hide', 'guard'],
  troll: ['hide', 'tough', 'guard', 'maul'],
  puffcap: ['tough', 'guard', 'hide', 'shred'],
  ashcat: ['pounce', 'twin', 'swift', 'maul'],
  harpy: ['pounce', 'swift', 'shred', 'twin'],
  gorger: ['shred', 'tough', 'guard', 'maul'],
  boar: ['hide', 'guard', 'maul', 'tough'],
  frostfang: ['freeze', 'swift', 'maul', 'pounce'],
  cerbpup: ['burn', 'maul', 'guard', 'twin']
};
const SBTN = {
  pounce: 'Pounce: its first bite on each new foe deals 1.5x damage',
  maul: 'Maul: 15% more attack',
  swift: 'Swift: it moves and bites faster',
  guard: 'Guardian: foes next to it attack it first',
  venom: 'Venom: its bites poison',
  twin: 'Flurry: a third of its bites strike twice',
  tough: 'Thick-skinned: 30% more health',
  shred: 'Rend: its bites strip armour',
  burn: 'Ember fangs: its bites set foes alight',
  hide: 'Iron hide: +2 defense',
  freeze: 'Frostbite: every third bite freezes its target'
};
const KINR = {
  ember: 'burn',
  whet: 'maul',
  troll: 'tough',
  tower: 'hide',
  stone: 'hide',
  spikes: 'guard',
  twin: 'twin',
  lucky: 'pounce',
  storm: 'twin',
  hunter: 'maul',
  boots: 'swift'
};
function sbTraits(a) {
  if (!a || !a.pet) return;
  if (P.sub !== 'soul') {
    a.tr = [];
    return;
  }
  const L = P.perks.kindred ? [4, 6, 8, 10] : [6, 10, 14, 18],
    all = SBT[a.kind] || SBT.wolf;
  a.tr = all.filter((t, i) => lvE() >= L[i]);
  if (P.perks.kindred && a.kin && a.tr.indexOf(a.kin) < 0) a.tr.push(a.kin);
}
function kinApply() {
  RUN.kinPend = 1;
  RUN.kinOpts = null;
}
const PUPN = { hp: '+5% health', atk: '+5% attack', def: '+1 defense' };
const upsN = a => {
  const u = (a && a.ups) || {};
  return (u.hp | 0) + (u.atk | 0) + (u.def | 0);
};
function soulPet() {
  if (!RUN || P.sub !== 'soul') return null;
  const a = pets()[0];
  if (a) return a;
  const q = (RUN.petDown || []).find(q => q.a);
  return q ? q.a : null;
}
function rollPup() {
  const o = [],
    n = P.perks.kindred ? 2 : 1;
  for (let g = 0; g < 30 && o.length < n; g++) {
    const r = R(),
      k = r < 0.4 ? 'hp' : r < 0.8 ? 'atk' : 'def';
    if (o.indexOf(k) < 0) o.push(k);
  }
  return o;
}
function petRestat(a) {
  sbTraits(a);
  const st = petStats(a.kind, a),
    g = st.mhp - a.mhp;
  a.mhp = st.mhp;
  a.atk = st.atk;
  a.def = st.def;
  a.sp = st.sp;
  a.hp = Math.min(a.mhp, a.hp + Math.max(0, g));
}
function givePup(list) {
  if (!list || !list.length) return;
  const a = soulPet(),
    txt = list.map(k => PUPN[k]).join(' and ');
  if (!a) {
    P.pupBank = (P.pupBank || []).concat(list);
    log(`Your next companion will get ${txt}.`, 'good');
    return;
  }
  a.ups = a.ups || {};
  for (const k of list) a.ups[k] = (a.ups[k] | 0) + 1;
  petRestat(a);
  if (!a.dead) addFloat(a.x, a.y, 'grows', '#ffd166');
  log(`Your ${petN(a)} grows: ${txt}.`, 'good');
}
function kinOpts(a) {
  const nat = SBT[a.kind] || SBT.wolf,
    o = [];
  for (const id of RUN.relics || []) {
    const t = KINR[id];
    if (t && nat.indexOf(t) < 0 && !o.some(q => q.t === t)) o.push({ t, r: id });
  }
  for (const t of shuffle(Object.keys(SBTN).filter(t => nat.indexOf(t) < 0 && !o.some(q => q.t === t))))
    o.push({ t });
  return o.slice(0, 5);
}
function makePet(kind, x, y, o) {
  const a = {
    t: kind,
    pet: 1,
    kind,
    x,
    y,
    en: 0,
    face: P.x < x ? -1 : 1,
    _dx: x,
    _dy: y,
    weak: (o && o.weak) || 0,
    gear: (o && o.gear) || null
  };
  if (P.perks.packgear && !a.gear) a.gearN = 2;
  if (P.sub === 'soul') {
    if (P.perks.kindred) {
      RUN.kinPend = 1;
      RUN.kinOpts = null;
    }
    if (P.pupBank && P.pupBank.length) {
      a.ups = {};
      for (const k of P.pupBank) a.ups[k] = (a.ups[k] | 0) + 1;
      P.pupBank = null;
    }
  }
  sbTraits(a);
  const st = petStats(kind, a);
  a.hp = a.mhp = st.mhp;
  a.atk = st.atk;
  a.def = st.def;
  a.sp = st.sp;
  return a;
}
function petsGrow() {
  for (const a of RUN.allies || []) {
    if (!a.pet || a.dead) continue;
    const n0 = (a.tr || []).length;
    sbTraits(a);
    if ((a.tr || []).length > n0) {
      const nt = a.tr[a.tr.length - 1];
      log(`Your ${petN(a)} learns a new trait. ${SBTN[nt]}.`, 'good');
      addFloat(a.x, a.y, 'new trait', '#ffd166');
    }
    const st = petStats(a.kind, a),
      g = st.mhp - a.mhp;
    a.mhp = st.mhp;
    a.atk = st.atk;
    a.def = st.def;
    a.sp = st.sp;
    a.hp = Math.min(a.mhp, a.hp + Math.max(0, g));
  }
}
// The pieces of your kit a companion can carry (Pack gear).
function gearList() {
  const o = [];
  if (P.weapon > 0) o.push({ k: 'blade', v: Math.max(1, Math.ceil(P.weapon / 2)), n: 'part of your weapon' });
  if (P.armor > 0) o.push({ k: 'hide', v: Math.max(1, Math.ceil(P.armor / 2)), n: 'scraps of your armour' });
  if (hasR('ember')) o.push({ k: 'ember', n: 'burning bites' });
  if (hasR('fang')) o.push({ k: 'fang', n: 'bites that heal it' });
  if (P.perks.venom) o.push({ k: 'venom', n: 'poisoned bites' });
  o.push({ k: 'collar', n: 'a sturdy collar' });
  return o;
}
const gearTxt = q =>
  ({
    blade: `+${q.v} attack.`,
    hide: `+${q.v} defense.`,
    ember: 'Its bites set foes burning.',
    fang: 'Each bite heals it 2.',
    venom: 'Its bites poison foes.',
    collar: '15% more health.'
  })[q.k];
const canShare = a => !!a && !a.dead && a.pet;
const sharerAtP = () => (RUN.allies || []).find(a => !a.dead && a.x === P.x && a.y === P.y);
let monPhase = false;
// Soulbond gets a single tame per floor (11.8), also with Beast whisperer.
const tameMax = () => (P && P.sub === 'soul' ? 1 : P && P.perks && P.perks.whisper ? 4 : 3);
function canSubdue(m, kind) {
  return (
    P.cls === 'tamer' &&
    TAMEABLE[m.t] &&
    !noTameK(m.t) &&
    !isElite(m) &&
    !MON[m.t].boss &&
    m.st !== 'statue' &&
    !m.subdued &&
    (P.tameCh | 0) > 0 &&
    man(m, P) === 1 &&
    ['burn', 'poison', 'thorn', 'blast'].indexOf(kind) < 0
  );
}
function subdue(m) {
  m.hp = 1;
  m.subdued = monPhase ? RUN.turn : RUN.turn + 1;
  m.stun = 0;
  allyTgt.delete && 0;
  addFloat(m.x, m.y, 'cowering', '#7ee06a');
  log(`${cap(nm(m))} cowers at 1 health. Tame it now (${tameKey()}), or it dies.`, 'good');
  toast(`${cap(nm(m))} cowers. Tame it now (${tameKey()}), or it dies.`);
}
const tameKey = () => (TAME_I_() === 1 ? 'E' : 'Q');
function sicSpot(a, m) {
  if (man(a, P) > 10) return null;
  if (man(a, m) === 1) return { x: a.x, y: a.y };
  let best = null,
    bd = 1e9;
  for (const [dx, dy] of DIRS) {
    const x = m.x + dx,
      y = m.y + dy;
    if (!inb(x, y)) continue;
    const t = tiles[I(x, y)];
    if (t !== 1 && t !== 2 && t !== 4) continue;
    if (monAt(x, y) || blockAt(x, y)) continue;
    const o = allyAt(x, y);
    if (o && o !== a) continue;
    if (x === P.x && y === P.y && (!canShare(a) || (sharerAtP() && sharerAtP() !== a))) continue;
    const v = man({ x, y }, a);
    if (v < bd) {
      bd = v;
      best = { x, y };
    }
  }
  return best;
}
// No trolls since 9.2 (their size beat every later beast); BEAST.troll stays for older saves.
const TAMEABLE = {
  rat: 1,
  bat: 1,
  spider: 1,
  hound: 1,
  slime: 1,
  puffcap: 1,
  ashcat: 1,
  harpy: 1,
  gorger: 1,
  boar: 1,
  frostfang: 1
};
// Beast whisperer: a sleeping beast can be tamed at any health.
const tameTh = m => (P.perks.whisper && m && asleep(m) ? 1 : m && m.fed ? 0.6 : 0.4);
const canTame = m =>
  m &&
  !m.dead &&
  ((m.t === 'cerberus' && P.cls === 'tamer' && !noTameK('cerberus') && m.hp <= m.mhp * 0.4) ||
    (TAMEABLE[m.t] &&
      !noTameK(m.t) &&
      !isElite(m) &&
      !MON[m.t].boss &&
      m.st !== 'statue' &&
      (m.subdued || m.hp <= m.mhp * tameTh(m))));
function petReturn() {
  const due = (RUN.petDown || []).filter(q => RUN.turn >= q.t);
  if (!due.length) return;
  for (const q of due) {
    let spot = null;
    for (let r = 1; r <= 3 && !spot; r++)
      for (let dy = -r; dy <= r && !spot; dy++)
        for (let dx = -r; dx <= r && !spot; dx++) {
          const x = P.x + dx,
            y = P.y + dy;
          if (inb(x, y) && tiles[I(x, y)] === 1 && !occupied(x, y) && !itemAt(x, y)) spot = { x, y };
        }
    if (!spot) continue;
    const a = q.a
      ? Object.assign(q.a, { dead: 0, x: spot.x, y: spot.y, _dx: spot.x, _dy: spot.y, en: 0 })
      : makePet(q.kind, spot.x, spot.y);
    if (q.a) petRestat(a);
    a.hp = Math.ceil(a.mhp * (q.a ? 0.4 : 0.5));
    RUN.allies.push(a);
    RUN.petDown.splice(RUN.petDown.indexOf(q), 1);
    addBurst(a.x, a.y, '#7ee06a', 10);
    log(`Your ${petN(a)} limps back to your side.`, 'good');
  }
}
// Champion strength against an ordinary thrall (2.5 before 9.5, 2 before 9.7). Its growth per level was halved in 9.5.
const CHAMP = 1.75;
function makeChamp(o, b) {
  o.champ = 1;
  o.cb = { mhp: b.mhp, atk: b.atk, def: b.def, lvl: lvE() };
  const B = MON[o.src];
  o.sp = B ? B.sp : 100;
  o.hp = 0;
  o.mhp = 0;
  champGrow(o);
  o.hp = o.mhp;
  return o;
}
function champGrow(a) {
  const lv = Math.max(0, lvE() - a.cb.lvl),
    mhp = Math.round(a.cb.mhp * (1 + 0.05 * lv)),
    atk = Math.max(1, Math.round(a.cb.atk * (1 + 0.035 * lv))),
    g = mhp - (a.mhp || 0);
  a.mhp = mhp;
  a.atk = atk;
  a.def = Math.min(6, a.cb.def);
  a.hp = Math.min(a.mhp, (a.hp || 0) + Math.max(0, g));
}
// Bone armour (9.5): wearing undead a gives { hp: damage it blocks, atk: attack it adds }. Both come from what
// the thrall has left and are capped by the hero, so a champion is not a second health bar.
function mailOf(a) {
  const k = P.perks.splinter ? 1.5 : 1;
  return {
    hp: Math.max(1, Math.round(Math.min(a.hp / 2, P.mhp / 2) * k)),
    atk: Math.max(1, Math.round(Math.min(a.atk / 3, (P.atk + P.weapon) / 2)))
  };
}
function riseThrall(c, k) {
  const st = thrallStats(c);
  k = k || 1;
  const o = {
    t: 'thrall',
    src: c.t || null,
    c: { t: c.t || null, mhp: c.mhp | 0, atk: c.atk | 0, def: c.def | 0, el: c.el | 0 },
    x: c.x,
    y: c.y,
    hp: Math.round(st.hp * k),
    mhp: Math.round(st.hp * k),
    atk: Math.round(st.atk * k),
    def: st.def,
    face: P.x < c.x ? -1 : 1,
    _dx: c.x,
    _dy: c.y
  };
  if (P.sub === 'horde') {
    const w = P.perks.legion ? 0.9 : TUNE('hordeW') || 0.75;
    o.mhp = o.hp = Math.max(3, Math.round(o.mhp * w));
    o.atk = Math.max(1, Math.round(o.atk * w));
  }
  // One champion at a time; the thralls raised beside it are ordinary.
  if (P.sub === 'champion' && !RUN.allies.some(a => !a.dead && a.champ))
    makeChamp(o, { mhp: Math.round(o.mhp * CHAMP), atk: Math.round(o.atk * CHAMP), def: o.def + 1 });
  RUN.allies.push(o);
  return o;
}
function champShoot(a, tgt, bd) {
  const B = MON[a.src];
  if (!B) return false;
  const rng = B.ranged || (B.caster ? 6 : 0) || (B.lob ? B.lr : 0);
  if (!rng || bd < 2 || bd > rng || !los(a.x, a.y, tgt.x, tgt.y)) return false;
  if ((B.caster || B.lob) && (a.scd | 0) > 0) {
    a.scd--;
    return false;
  }
  if (B.caster || B.lob) a.scd = 2;
  if (tgt.x !== a.x) a.face = tgt.x < a.x ? -1 : 1;
  monAnim(a, shotAnim(B));
  FX.proj.push({
    x0: a.x,
    y0: a.y,
    x1: tgt.x,
    y1: tgt.y,
    t: fxT() + FXC.lunge,
    dur: 200,
    c: B.fire ? '#ff9f5a' : B.caster ? '#c08cff' : B.lob ? '#a8e070' : '#d8e4ff',
    big: B.lob ? 1 : 0
  });
  tgt.awake = 1;
  const hit = (m, k) => {
    const d = Math.max(
      1,
      Math.round(roll(a.atk) * k * dmarkMul(m)) - (B.caster ? Math.floor(m.def / 2) : m.def)
    );
    dmgFrom = a;
    damageMon(m, d, false, 'ally');
    dmgFrom = null;
    if (!m.dead) {
      if (B.fire) m.burn = Math.max(m.burn || 0, 2);
      if (B.lob && (a.src === 'puffcap' || a.src === 'glutton')) m.poison = Math.max(m.poison || 0, 3);
    }
  };
  // The shot has to get there first.
  aside(FXC.lunge + 200, () => {
    if (B.lob) {
      for (const m of RUN.mons.slice()) if (!m.dead && cheb(m, tgt) <= 1) hit(m, m === tgt ? 0.9 : 0.6);
      addBurst(tgt.x, tgt.y, '#a8e070', 8);
    } else hit(tgt, B.caster ? 1 : 0.85);
  });
  return true;
}
function thrallStats(c) {
  // All raised undead are 25% weaker (9.7): the Necromancer won far more than any other hero.
  const m = 0.75 * (P.perks.bonelord ? 1.4 : 1),
    b = hasR('kinship') ? 1.3 : 1;
  if (!c.t) {
    const hp = Math.round((9 + 2.4 * lvE()) * m * b);
    return { hp, atk: Math.round((1.5 + spP() * 0.4) * m), def: 1 };
  }
  // Raised trolls are 20% weaker (9.2).
  const w = c.t === 'troll' ? 0.8 : 1;
  return {
    hp: Math.round((c.mhp * 0.4 + 5 + 2 * lvE()) * m * b * w),
    atk: Math.max(1, Math.round((c.atk * 0.35 + 1 + spP() * 0.3) * m * w)),
    def: Math.min(3, Math.round((c.def || 0) * 0.4) + (c.el ? 1 : 0))
  };
}
function placeAllies() {
  // A fallen companion is back at once on a new floor, but not in the same floor's miniboss room.
  if (!RUN.inLair && RUN.petDown && RUN.petDown.length) {
    for (const q of RUN.petDown) q.t = Math.min(q.t, RUN.turn);
  }
  if (!RUN.allies || !RUN.allies.length) return;
  const keep = [];
  for (const a of RUN.allies) {
    if (a.dead) continue;
    let spot = null;
    for (let r = 1; r <= 3 && !spot; r++)
      for (let dy = -r; dy <= r && !spot; dy++)
        for (let dx = -r; dx <= r && !spot; dx++) {
          const x = P.x + dx,
            y = P.y + dy;
          if (inb(x, y) && tiles[I(x, y)] === 1 && !occupied(x, y) && !itemAt(x, y)) spot = { x, y };
        }
    if (spot) {
      a.x = spot.x;
      a.y = spot.y;
      a._dx = a.x;
      a._dy = a.y;
      keep.push(a);
    }
  }
  RUN.allies = keep;
}
const gear = f => clamp(ri(1, 1 + Math.floor(f / 2.5)), 1, 5),
  armo = f => clamp(ri(1, 1 + Math.floor(f / 3)), 1, 4);
