/* ---------- state ---------- */
let META,
  RUN = null,
  P = null,
  campSummary = null,
  modal = null,
  campTab = 'heroes',
  abandonArm = false,
  shopObj = null,
  altarObj = null;
let hoverT = null;
let tiles = new Uint8Array(MW * MH),
  seen = new Uint8Array(MW * MH),
  fstyle = new Uint8Array(MW * MH);
// vis: the tiles in the hero's line of sight; every rule reads this one. show: the tiles drawn live, which is
// the same unless the Cartographer's map lays the whole floor open. Both are set by computeFOV.
const vis = new Uint8Array(MW * MH),
  show = new Uint8Array(MW * MH),
  dist = new Int16Array(MW * MH),
  noise = new Float32Array(MW * MH);
// Visual effects. 7.6 added the game-feel lists made in render/juice.js: shq (queued shakes),
// spark, ring, spin, ghost, dead (dying sprites before they shatter), zap, and kick.
const FX = {
  float: [],
  parts: [],
  proj: [],
  slash: [],
  shake: 0,
  shq: [],
  spark: [],
  ring: [],
  spin: [],
  ghost: [],
  dead: [],
  zap: [],
  gone: [],
  fog: null,
  kick: null
};
let banT = 0;
function banner(title, sub, color) {
  const b = document.getElementById('banner');
  if (!b) return;
  clearTimeout(banT);
  b.innerHTML = `<div class="bt" style="color:${color}">${title}</div>${sub ? `<div class="bs">${sub}</div>` : ''}`;
  banT = setTimeout(() => {
    b.innerHTML = '';
  }, 2500);
  FX.flash = { t: now(), c: color };
}
function slash(x, y, dx, dy, c, big) {
  if (reduced || !show[I(x, y)]) return;
  FX.slash.push({ x, y, a: Math.atan2(dy || 0, dx || (dy ? 0 : 1)), t: fxT(), c, big: big ? 1 : 0 });
}
const stage = $('#stage'),
  cv = $('#map'),
  cx = cv.getContext('2d'),
  card = $('#card');
let TS = 20,
  OX = 0,
  OY = 0,
  DPR = 1;

const monAt = (x, y) => RUN.mons.find(m => !m.dead && m.x === x && m.y === y);
// The item on a tile. A pushed crate or keg can stand on loot, so a solid object comes first.
const itemAt = (x, y) => {
  let f = null;
  for (const o of RUN.items)
    if (o.x === x && o.y === y) {
      if (isBlock(o)) return o;
      if (!f) f = o;
    }
  return f;
};
const inRm2 = (r, x, y) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;
const isBlock = o =>
  !!o &&
  (o.k === 'chest' ||
    o.k === 'cage' ||
    o.k === 'fountain' ||
    o.k === 'merchant' ||
    o.k === 'altar' ||
    o.k === 'lockchest' ||
    o.k === 'peddler' ||
    o.k === 'tomb' ||
    o.k === 'brazier' ||
    o.k === 'boulder' ||
    o.k === 'tablet' ||
    o.k === 'lamp' ||
    o.k === 'mirror' ||
    o.k === 'beamer' ||
    o.k === 'prism' ||
    o.k === 'liar' ||
    o.k === 'icerock' ||
    o.k === 'crate' ||
    o.k === 'forge' ||
    o.k === 'bonewall' ||
    o.k === 'ganvil' ||
    o.k === 'hfire' ||
    o.k === 'hchain' ||
    o.k === 'shrine' ||
    o.k === 'keg');
const blockAt = (x, y) => isBlock(itemAt(x, y));
const allyAt = (x, y) => (RUN.allies || []).find(a => !a.dead && a.x === x && a.y === y);
const trapAt = (x, y) => (RUN.traps || []).find(t => t.x === x && t.y === y);
const solid = i => tiles[i] === 0 || tiles[i] === 5 || tiles[i] === 6;
const opq = i => tiles[i] === 0 || tiles[i] === 5;
const bioNow = () =>
  RUN && RUN.mode === 'arena'
    ? 5
    : RUN && RUN.route === 'hell' && RUN.floor > 10
      ? 5 + hellC()
      : biomeOf(RUN.floor);
// The chase and the gate (RUN.chase) count as the Pit, the last of the old ten.
const hellC = () => (RUN && RUN.route === 'hell' && RUN.floor > 10 ? (RUN.chase ? 10 : Math.min(10, RUN.floor - 10)) : 0);
const canDescend = () => RUN.mode !== 'arena' && (RUN.floor < 10 || (RUN.route === 'hell' && !RUN.chase && RUN.floor < 20));
const occupied = (x, y) => (P.x === x && P.y === y) || !!monAt(x, y) || !!allyAt(x, y) || blockAt(x, y);
const hasR = id => !!(RUN && RUN.relics && RUN.relics.indexOf(id) >= 0);
// relN(id): copies of a relic you carry (relics stack up to RL[id].max).
const relN = id => {
  if (!RUN || !RUN.relics) return 0;
  let n = 0;
  for (const x of RUN.relics) if (x === id) n++;
  return n;
};
// Each relic you carry once, in the order you first got it (RUN.relics holds one entry per copy).
const relicIds = () => (RUN && RUN.relics ? RUN.relics.filter((id, i, a) => a.indexOf(id) === i) : []);
const canGain = id => !!RL[id] && (!!RL[id].purse || relN(id) < (RL[id].max || 1));
const gainMhp = n => {
  const v = Math.max(1, Math.round(n * (P.hpMul || 1)));
  P.mhp += v;
  return v;
};
const loseMhp = n => {
  n = Math.max(0, Math.min(Math.round(n), P.mhp - 5));
  P.mhp -= n;
  P.hp = Math.min(P.hp, P.mhp);
  return n;
};
// Flasks you can carry: 5 (8.8, was 9), +1 per Flask belt rank.
const potCap = () => 5 + ((P && P.perks.slots) | 0);
// Damage from flame vents: none with the Dragon heart, half with the Ward stone.
const ventMul = () => (hasR('dragon') ? 0 : hasR('ward') ? 0.5 : 1);
// Ward stone and Dragon heart keep you from catching fire.
const fireproof = () => hasR('ward') || hasR('dragon');
const flaskHeal = () =>
  Math.round(
    (P.mhp * 0.28 + 4) * (1 + 0.05 * (P.perks.alch | 0)) * (1 + 0.25 * relN('kit'))
  );
// Cursed relics (9.9). Leech crown: a flask is +5 max health, no healing. Returns false without the crown.
const leechFlask = n => {
  if (!hasR('leech')) return false;
  let g = 0;
  for (let i = 0; i < n; i++) g += gainMhp(5);
  if (g) {
    addFloat(P.x, P.y, `+${g} max health`, '#c08cff');
    log(`The leech crown drinks the flask${n > 1 ? 's' : ''}: +${g} max health.`, 'good');
  }
  return true;
};
// Last candle: turns of light left on this floor (RUN.fT is the turn you arrived).
const CANDLE = 120;
const candleLeft = () => Math.max(0, CANDLE - (RUN.turn - (RUN.fT | 0)));
// Starving sigil: attack for the floors since your last flask.
const fastAtk = () => Math.min(8, 2 * (RUN.fast | 0));
// Blood ink: what a use costs. At least 4, more than a slain thrall gives back.
const inkCost = () => Math.max(4, Math.round(P.mhp * 0.1));
// Damage taken from Gilded chains and Shadow veil.
const hurtMul = () => (hasR('gchain') ? 1.25 : 1) * (hasR('veil') ? 1.25 : 1);
const loseMhpPct = f => {
  P.hpMul = (P.hpMul || 1) * (1 - f);
  const l = Math.round(P.mhp * f);
  P.mhp = Math.max(5, P.mhp - l);
  P.hp = Math.min(P.hp, P.mhp);
  return l;
};
const corrupt = () => (RUN && RUN.relics ? RUN.relics.filter(id => RL[id] && RL[id].cursed).length : 0);
const curse = id => !!(RUN && RUN.curses && RUN.curses.indexOf(id) >= 0);
const heatOf = list => list.reduce((a, id) => a + ((CURSES.find(c => c.id === id) || {}).h || 0), 0);
const isElite = m => !!(m.afx && m.afx.length);
const isBoss = m => !!MON[m.t].boss;
// Foes next to you, not counting the diagonals.
const crowded = () => RUN.mons.filter(m => !m.dead && man(m, P) === 1 && m.st !== 'statue').length;
function defP() {
  let d = P.def + P.armor;
  if (P.cry > (RUN ? RUN.turn : 0) && RUN && RUN.mons) {
    const n = RUN.mons.filter(m => !m.dead && m.awake && cheb(m, P) === 1).length;
    d += n * (P.perks.warcry ? 4 : 3);
  }
  if (P.sacT > (RUN ? RUN.turn : 0)) d += P.sacD | 0;
  if (P.cls === 'necro' && RUN && RUN.allies)
    d += Math.min(
      2,
      RUN.allies.filter(a => !a.dead && !a.pet).reduce((v, a) => v + (a.champ ? 2 : 1), 0)
    );
  if (hasR('dragon')) d += 2;
  if (P.perks.unstop && P.hp < P.mhp / 2) d += 3;
  if (P.perks.brawler && RUN && RUN.mons && crowded() >= 2) d += 2 * P.perks.brawler;
  return Math.max(0, d);
}
function atkP() {
  let a = P.atk + P.weapon;
  if (P.mail) a += P.mail.atk;
  if (P.sacT > (RUN ? RUN.turn : 0)) a += P.sacA | 0;
  if (hasR('dragon')) a += 3;
  if (hasR('miser')) a += Math.min(5 * relN('miser'), Math.floor((P.gold | 0) / 100));
  if (hasR('bpact')) a += 3;
  const df = defP();
  a += Math.floor(df * (P.cls === 'knight' ? 0.5 : 0)) + Math.floor(df / 3) * relN('bulwark');
  const miss = Math.max(0, 1 - P.hp / P.mhp);
  if (P.cls === 'berserker') a += P.rage | 0;
  if (hasR('torc')) a += Math.floor((miss * 100) / 15) * relN('torc');
  if (hasR('bloodlust')) a += Math.min(5 * relN('bloodlust'), RUN.floorKills || 0);
  if (hasR('famine')) a += fastAtk();
  if (P.howl > (RUN ? RUN.turn : 0)) a += 3;
  if (hasR('medal')) a += Math.floor((RUN.relics || []).filter(id => RL[id] && !RL[id].cursed).length / 5);
  if (RUN && RUN.mons && (hasR('banner') || P.perks.brawler)) {
    const adj = crowded();
    if (hasR('banner')) a += adj * relN('banner');
    if (adj >= 2) a += 2 * (P.perks.brawler | 0);
  }
  return a;
}
const TUNE = k =>
  typeof window !== 'undefined' && window.__tune && window.__tune[k] != null ? window.__tune[k] : null;
const HAZSRC = new Set([
  'a burning tomb',
  'a flame vent',
  'a powder keg',
  'a rolling weight',
  'your own bomb',
  'your own fireball',
  'the Styx',
  'a rune',
  'thorns',
  'trap',
  'lava',
  'poison',
  'fire',
  'your own undead',
  'your own fury'
]);
const msOk = src => (typeof src === 'object' && !!src) || !HAZSRC.has(src);
// P.hide is the last turn foes cannot see you. During the foes' move (monPhase) that turn still counts;
// on your own move it has already passed, so your hits stop being backstabs as the hiding ends.
// The turn of yours that is being played out; the foes' answer belongs to it.
const actTurn = () => RUN.turn - (monPhase ? 1 : 0);
const hidP = () => !!(P && RUN && P.hide > RUN.turn - (monPhase ? 1 : 0));
const dmgMul = m =>
  (P && P.horn > 0 ? 1.4 : 1) *
  (wkOn(m) ? 1 + (m.wkB || 0.2) : 1) *
  (P && P.perks.wbast && m && m.stun > 0 ? 1.5 : 1) *
  (P && P.perks.bfrenzy && P.blust > 0 ? 1.25 : 1) *
  wrathM() *
  (hasR('candle') ? (candleLeft() ? 1.5 : 0.75) : 1) *
  (hasR('hunter') && m && (isElite(m) || isBoss(m)) ? 1 + 0.25 * relN('hunter') : 1) *
  (hasR('irons') && m && m.stun > 0 ? 1 + 0.15 * relN('irons') : 1) *
  ((hasR('duel') || hasR('mask')) && RUN && RUN.mons ? adjMul() : 1) *
  (P && P.reborn > (RUN ? RUN.turn : 0) ? 2 : 1) *
  (P &&
  P.cls === 'tamer' &&
  m &&
  RUN &&
  (RUN.allies || []).some(a => a.pet && !a.dead && man(a, m) === 1 && !(a.x === P.x && a.y === P.y))
    ? P.perks.flank
      ? 1.5
      : 1.25
    : 1);
// Duelist's glove (one foe next to you) and Berserk mask (two or more).
const adjMul = () => {
  const n = RUN.mons.filter(m => !m.dead && cheb(m, P) === 1 && m.st !== 'statue' && !m.subdued).length;
  return (n === 1 ? 1 + 0.15 * relN('duel') : 1) * (n >= 2 && hasR('mask') ? 1.4 : 1);
};
const grim = () => 1 + 0.25 * relN('grimoire');
// What a critical hit multiplies damage by (Cutthroat: +0.25 per rank).
const critMul = () => 2 + 0.25 * (P.perks.cutthroat | 0);
// Weak point: extra critical chance against the Rogue's marked foe.
const weakPt = m => (m.mark >= RUN.turn ? 0.2 * (P.perks.weakpt | 0) : 0);
const critP = () =>
  P.crit +
  luckUp(LUCK_UP.crit) +
  0.05 * relN('lucky') +
  (hasR('wyrm') ? 0.2 : 0) +
  (hasR('bpact') ? 0.1 : 0) +
  (hasR('die') ? 0.25 : 0);
// Dodge counts in full up to 30%. Past that each point adds less and less, closing in on 60% without
// ever reaching it (9.2; it was a flat 60% cap).
const softDodge = d => (d <= 0.3 ? Math.max(0, d) : 0.6 - 0.3 * Math.exp((0.3 - d) / 0.3));
const dodgeP = () =>
  softDodge(
    P.dodge +
      luckUp(LUCK_UP.dodge) +
      0.05 * relN('lucky') +
      0.2 * relN('blackcat') +
      (hasR('bell') ? 0.2 : 0)
  );
const visP = () =>
  Math.max(
    2,
    (hasR('candle') && !candleLeft() ? -99 : P.vis) +
      (essB('bat') ? 1 : 0) -
      (curse('dim') ? 2 : 0) -
      (RUN && RUN.hell === 1 ? 2 : 0)
  );
const wrathM = () => (RUN && RUN.hell === 5 ? 1.35 : 1);
// Grimoire is in it already: damage that is also multiplied by grim() must start from P.sp (13.4).
const spP = () => Math.round(P.sp * grim());
const roll = a => Math.max(1, Math.round(a * (0.8 + R() * 0.4)));
// 7.9: about twice as many level-ups as before (was 8 + 9l). New level 2L-1 needs the XP old level L did.
const need = l => Math.round(5 + 2.25 * l);
// Growth (mana, vials, companions, thralls, champions) follows the old pace: new level 19 counts as 10.
const lvE = () => (P.lvl + 1) / 2;
// Level-up picks: a big perk every 4th level (8.8, was 3rd), a small upgrade otherwise.
const bigLv = l => l % 4 === 0;
const usesCh = () => P.cls === 'pyro' || P.cls === 'necro';
const costOf = id => ABIL[id].ch || 0;
// Toxic vials per floor: 2, +1 at levels 4, 7 and 10 (like mana). Miasma: 5x5 clouds.
const toxMax = () => 2 + Math.floor((lvE() - 1) / 3);
const toxLeft = () => (P.toxCh == null ? toxMax() : P.toxCh);
// Coin shot: the base price grows with the floor, and each throw on the same floor (Arena: wave) adds 5%.
const coinAt = () => `${RUN.floor}:${RUN.wave | 0}`;
const coinN = () => (RUN.coin && RUN.coin.at === coinAt() ? RUN.coin.n : 0);
const coinBase = () => 8 + 3 * RUN.floor;
const coinCost = () => Math.round(coinBase() * (1 + 0.05 * coinN()));
const toxR = () => (P.perks.miasma ? 2 : 1);
// Kills with one Fireball needed for each mana back.
const fbPer = () => (P.perks.kindle ? 2 : 3);
const pAbs = () => (P && P.abs) || CLASSES[P.cls].abs;
const flexOf = k => {
  const C = CLASSES[k],
    id = META.load && META.load[k];
  return C.flex.indexOf(id) >= 0 && (C.flex.indexOf(id) === 0 || (META.abUn || []).indexOf(id) >= 0)
    ? id
    : C.flex[0];
};
const wkOn = m => m && m.wkT > (RUN ? RUN.turn : 0);
const maxCh = () =>
  (P.cls === 'pyro' ? Math.floor((lvE() - 1) / 3) : 0) +
  4 +
  (P.sub === 'archmage' ? 2 : 0) +
  (P.perks.focus && P.cls === 'pyro' ? P.perks.focus : 0) +
  (P.perks.ewell ? 2 : 0) +
  (P.perks.ossuary ? 2 : 0) +
  (hasR('hourglass') ? 2 : 0);
const abilCd = a => {
  const A = ABIL[a];
  if (A.ch) return A.cd;
  let c =
    A.cd -
    (P.perks.focus || 0) -
    ((P.perks.bastion2 && a === 'charge') || (P.perks.skyfall && a === 'leap') ? 2 : 0) -
    (P.perks.feral && a === 'sic' ? 1 : 0) -
    (P.perks.trophy && a === 'sac' && P.ess ? 2 : 0);
  if (hasR('hourglass')) c = Math.ceil(c / 2);
  return Math.max(2, c);
};
const nm = m => {
  const B = MON[m.t];
  if (B.boss) return B.n.replace(/^The /, 'the ');
  return 'the ' + (isElite(m) ? AFX[m.afx[0]].n.toLowerCase() + ' ' : '') + B.n.toLowerCase();
};
// Card text plus its edge cases (the optional x field), for tooltips and the hero screen.
// An ability's text with its live numbers filled in ({dmg} -> dv()).
const liveD = (o, s) => (s && o && o.dv && s.indexOf('{dmg}') >= 0 ? s.replace('{dmg}', o.dv()) : s);
// What every ability's details end with: how long it recharges (c turns; an ability on 1 rests every other turn).
const cdTxt = c => (c === 1 ? ' Can be used every other turn.' : ` Recharges in ${c} turns.`);
const CRIT_D = "A critical hit deals 2x damage. Only melee hits can be critical (and the Rogue's thrown knives); abilities and spells are not, unless a perk says so.";
const fullD = o => (o ? liveD(o, o.d || '') + (o.x ? ' ' + o.x : '') : '');
// Only the details, for tooltips next to the short text.
const moreD = o => (o && o.x ? liveD(o, o.x) : '');
const attr = s =>
  String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
const perkFull = p => perkD(p) + (p.x ? ' ' + p.x : '');
const perkD = p =>
  p.dsub && P && p.dsub[P.sub] ? p.dsub[P.sub] : p.dp && P && P.cls === 'pyro' ? p.dp : p.d;
const TAME_I_ = () => pAbs().indexOf('tame');
// Relics of one tier that can still drop: unlocked, and fewer copies than the cap.
const relicPool = t =>
  RELICS.filter(
    r =>
      !r.cursed &&
      (!r.cls || (P && r.cls.indexOf(P.cls) >= 0)) &&
      (!t || r.tier === t) &&
      (r.start || META.relicsUnlocked.indexOf(r.id) >= 0) &&
      relN(r.id) < (r.max || 1)
  ).map(r => r.id);
// Luck (11.4) is a stat every hero has (CLASSES[k].luck), raised by fortune altars and relics, with no cap.
// It helps less the more you have: luckUp(max) is the bonus luck gives now, max * luck / (luck + 20), so
// 5 luck gives a fifth of the maximum, 10 a third, 20 half, and nobody ever reaches all of it.
// The base odds it adds to are set so that a hero with 4 luck (the average start) has the odds from before 11.4.
const LUCK_HALF = 20;
const LUCK_UP = { crit: 0.15, dodge: 0.12, anvil: 0.45, bet: 0.3, rare: 0.3, leg: 0.075, trap: 0.6 };
const luckAt = (max, l) => (max * l) / (l + (TUNE('luckHalf') ?? LUCK_HALF));
const luckBase = () => TUNE('luckBase') ?? ((P && CLASSES[P.cls].luck) || 0);
const luckRel = () => (TUNE('luckFoot') ?? 5) * relN('rabbit');
const luckN = () => (RUN && P ? Math.max(0, luckBase() + (RUN.luck | 0) + luckRel()) : 0);
const luckUp = max => luckAt(max, luckN());
// What luck l gives hero k, for tooltips. The Rogue sees every trap anyway.
const luckD = (l, k) => {
  const p = u => '+' + Math.round(luckAt(LUCK_UP[u], l) * 100) + '%';
  return `${p('crit')} critical, ${p('dodge')} dodge, ${p('anvil')} on anvils, ${p('bet')} on a merchant's coin flip, ${p('rare')} rare relics, +${(luckAt(LUCK_UP.leg, l) * 100).toFixed(1)}% legendary ones${k === 'rogue' ? '' : `, ${p('trap')} to spot traps`}. Each point helps a little less than the one before.`;
};
// Tier odds: ordinary drops are mostly common; a boss's pick-one-of-three leans rare.
const rollTier = o => {
  const x = R(),
    l = o && o.noL ? 0 : (TUNE(o && o.boss ? 'legB' : 'leg') ?? (o && o.boss ? 0.0875 : 0.0175)) + luckUp(LUCK_UP.leg),
    r = (o && o.boss ? 0.4 : 0.2) + luckUp(LUCK_UP.rare);
  return x < l ? 'l' : x < l + r ? 'r' : 'c';
};
// How much richer or poorer gold is by floor (11.4): plenty on the first floors, so the merchant on floor 2
// is worth a visit, and less from floor 6 on. The Arena keeps its own pace.
const GOLDMUL = [2.5, 2, 1.5, 1.2, 1, 0.8];
const goldFor = v =>
  Math.round(v * (RUN.mode === 'normal' ? (GOLDMUL[RUN.floor - 1] ?? TUNE('goldLate') ?? 0.7) : 1));
const floorOffers = () =>
  RUN && RUN.items
    ? RUN.items.flatMap(o =>
        o.k === 'altar' ? [o.relic] : o.k === 'relic' ? [o.id] : o.k === 'merchant' ? (o.relics || []).concat(o.cs || []) : []
      )
    : [];
// n relic offers. Each rolls its tier; when that tier has nothing left the offer becomes a purse of gold,
// unless o.noPurse (merchants and altars), which falls back to the nearest tier that still has relics.
const offerRelics = (n, ex, o) => {
  const no = new Set(floorOffers().concat(ex || [])),
    out = [];
  for (let k = 0; k < n; k++) {
    const t = rollTier(o);
    let pool = shuffle(relicPool(t).filter(id => !no.has(id) && out.indexOf(id) < 0));
    if (!pool.length && o && o.noPurse)
      for (const t2 of { c: ['r', 'l'], r: ['c', 'l'], l: ['r', 'c'] }[t]) {
        pool = shuffle(relicPool(t2).filter(id => !no.has(id) && out.indexOf(id) < 0));
        if (pool.length) break;
      }
    if (pool.length) out.push(pool[0]);
    else if (!(o && o.noPurse)) out.push(PURSE[t]);
  }
  return out;
};
// The merchant's locked case (12.1): five relics on show, two common, two rare and one legendary. A tier with
// nothing left to offer is filled from the nearest one. Whoever pays gets one of them at random (buyCase).
const mkCase = ex => {
  const no = new Set(floorOffers().concat(ex || [])),
    out = [];
  for (const t of 'ccrrl')
    for (const t2 of { c: 'crl', r: 'rcl', l: 'lrc' }[t]) {
      const pool = relicPool(t2).filter(id => !no.has(id) && !out.includes(id));
      if (!pool.length) continue;
      out.push(pick(pool));
      break;
    }
  return out;
};
const BLOOD_NO = ['glass', 'chalice', 'sandals', 'dragon'];
const mkAltar = () => {
  const kind = R() < 0.5 ? 'blood' : 'gold';
  return { k: 'altar', kind, relic: offerRelics(1, kind === 'blood' ? BLOOD_NO : [], { noPurse: 1 })[0] };
};
