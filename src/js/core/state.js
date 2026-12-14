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
let walkPath = null,
  walkTimer = 0,
  walkSeen = 0,
  hoverT = null;
let tiles = new Uint8Array(MW * MH),
  seen = new Uint8Array(MW * MH),
  fstyle = new Uint8Array(MW * MH);
const vis = new Uint8Array(MW * MH),
  dist = new Int16Array(MW * MH),
  noise = new Float32Array(MW * MH);
const FX = { float: [], parts: [], proj: [], slash: [], shake: 0 };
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
  if (reduced || !vis[I(x, y)]) return;
  FX.slash.push({ x, y, a: Math.atan2(dy || 0, dx || (dy ? 0 : 1)), t: now(), c, big: big ? 1 : 0 });
}
const stage = $('#stage'),
  cv = $('#map'),
  cx = cv.getContext('2d'),
  card = $('#card'),
  logEl = $('#log');
let TS = 20,
  OX = 0,
  OY = 0,
  DPR = 1;

const monAt = (x, y) => RUN.mons.find(m => !m.dead && m.x === x && m.y === y);
const itemAt = (x, y) => RUN.items.find(o => o.x === x && o.y === y);
const inRm2 = (r, x, y) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;
const isBlock = o =>
  !!o &&
  (o.k === 'chest' ||
    o.k === 'fountain' ||
    o.k === 'merchant' ||
    o.k === 'altar' ||
    o.k === 'lockchest' ||
    o.k === 'peddler' ||
    o.k === 'tomb' ||
    o.k === 'brazier' ||
    o.k === 'boulder' ||
    o.k === 'tablet' ||
    o.k === 'crate' ||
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
      ? 5 + Math.min(10, RUN.floor - 10)
      : biomeOf(RUN.floor);
const hellC = () => (RUN && RUN.route === 'hell' && RUN.floor > 10 ? Math.min(10, RUN.floor - 10) : 0);
const canDescend = () =>
  RUN.mode !== 'arena' && (RUN.floor < 10 || !!RUN.endless || (RUN.route === 'hell' && RUN.floor < 20));
const occupied = (x, y) => (P.x === x && P.y === y) || !!monAt(x, y) || !!allyAt(x, y) || blockAt(x, y);
const hasR = id => !!(RUN && RUN.relics && RUN.relics.indexOf(id) >= 0);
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
const potCap = () => (hasR('famine') ? 3 : 9);
const flaskHeal = () =>
  Math.round(
    (P.mhp * 0.28 + 4) * (1 + 0.1 * (P.perks.alch | 0)) * (hasR('kit') ? 1.5 : 1) * (hasR('leech') ? 0.5 : 1)
  );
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
  if (hasR('tower')) d += 2;
  if (hasR('thornc')) d -= 2;
  if (hasR('famine')) d += 2;
  if (hasR('anchor')) d += 1;
  if (P.perks.unstop && P.hp < P.mhp / 2) d += 3;
  return Math.max(0, d);
}
function atkP() {
  let a = P.atk + P.weapon;
  if (P.sacT > (RUN ? RUN.turn : 0)) a += P.sacA | 0;
  if (hasR('whet')) a += 2;
  if (hasR('bpact')) a += 3;
  if (hasR('hunger')) a += Math.min(6, RUN.floorKills || 0);
  const df = defP();
  a += Math.floor(df * ((P.cls === 'knight' ? 0.5 : 0) + (hasR('bulwark') ? 0.5 : 0)));
  const miss = Math.max(0, 1 - P.hp / P.mhp);
  if (P.cls === 'berserker') a += P.rage | 0;
  if (hasR('torc')) a += Math.floor(miss * 10);
  if (hasR('bloodlust')) a += RUN.floorKills || 0;
  if (hasR('famine')) a += 2;
  if (P.howl > (RUN ? RUN.turn : 0)) a += 3;
  if (hasR('medal')) a += Math.floor((RUN.relics || []).length / 4);
  if (RUN && RUN.mons && (hasR('banner') || P.perks.brawler)) {
    const adj = RUN.mons.filter(m => !m.dead && man(m, P) === 1 && m.st !== 'statue').length;
    if (hasR('banner')) a += adj;
    if (P.perks.brawler && adj >= 2) a += 2;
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
const hidP = () => !!(P && RUN && P.hide > RUN.turn - (monPhase ? 1 : 0));
const dmgMul = m =>
  (P && P.horn > 0 ? 1.4 : 1) *
  (wkOn(m) ? 1 + (m.wkB || 0.2) : 1) *
  (P && P.perks.wbast && m && m.stun > 0 ? 1.25 : 1) *
  wrathM() *
  (hasR('glass') ? 1.6 : 1) *
  (hasR('hunter') && m && (isElite(m) || isBoss(m)) ? 1.5 : 1) *
  (P &&
  P.cls === 'tamer' &&
  m &&
  RUN &&
  (RUN.allies || []).some(a => a.pet && !a.dead && man(a, m) === 1 && !(a.x === P.x && a.y === P.y))
    ? 1.25
    : 1);
const grim = () => (hasR('grimoire') ? 1.5 : 1);
const critP = () => P.crit + (hasR('lucky') ? 0.1 : 0) + (hasR('bpact') ? 0.1 : 0) + (hasR('die') ? 0.25 : 0);
const dodgeP = () =>
  Math.min(
    0.6,
    P.dodge +
      (hasR('lucky') ? 0.1 : 0) +
      (hasR('veil') ? 0.2 : 0) +
      (hasR('cloak') && P.hp > P.mhp / 2 ? 0.12 : 0)
  );
const visP = () =>
  Math.max(
    2,
    P.vis +
      (essB('bat') ? 1 : 0) +
      (hasR('cat') ? 2 : 0) -
      (curse('dim') ? 2 : 0) -
      (hasR('veil') ? 2 : 0) -
      (RUN && RUN.hell === 1 ? 2 : 0)
  );
const wrathM = () => (RUN && RUN.hell === 5 ? 1.35 : 1);
const spP = () => Math.round(P.sp * grim());
const roll = a => Math.max(1, Math.round(a * (0.8 + R() * 0.4)));
const need = l => 8 + l * 9;
const emMult = () =>
  (1 + 0.15 * (RUN.heat || 0)) *
  (P.perks.ember ? 1.3 : 1) *
  (hasR('crown') ? 1.6 : 1) *
  (hasR('horde') ? 1.3 : 1);
const usesCh = () => P.cls === 'pyro' || P.cls === 'necro';
const costOf = id => (id === 'ball' && P.perks.pyromania ? 1 : ABIL[id].ch || 0);
const pAbs = () => (P && P.abs) || CLASSES[P.cls].abs;
const FLEXCOST = [0, 60, 100];
const flexOf = k => {
  const C = CLASSES[k],
    id = META.load && META.load[k];
  return C.flex.indexOf(id) >= 0 && (C.flex.indexOf(id) === 0 || (META.abUn || []).indexOf(id) >= 0)
    ? id
    : C.flex[0];
};
const wkOn = m => m && m.wkT > (RUN ? RUN.turn : 0);
const PYV = () => (typeof window !== 'undefined' && window.__pyroV) || 'lvl';
const maxCh = () =>
  (P.cls === 'pyro' && PYV() !== 'kill' ? Math.floor((P.lvl - 1) / 3) : 0) +
  4 +
  (P.sub === 'archmage' ? 2 : 0) +
  (P.perks.focus && P.cls === 'pyro' ? P.perks.focus : 0) +
  (P.perks.ewell ? 2 : 0) +
  (P.perks.ossuary ? 2 : 0) +
  (hasR('hourglass') ? 2 : 0) +
  (META.up.reserve || 0);
const abilCd = a => {
  const A = ABIL[a];
  if (A.ch) return A.cd;
  let c =
    A.cd -
    (P.perks.focus || 0) -
    ((P.perks.bastion2 && a === 'charge') || (P.perks.skyfall && a === 'leap') ? 2 : 0) -
    (P.perks.ghost && a === 'step' ? 3 : 0) -
    (P.perks.feral && a === 'sic' ? 1 : 0);
  if (a === 'stance') return 1;
  if (hasR('hourglass')) c = Math.ceil(c / 2);
  return Math.max(2, c);
};
const nm = m => {
  const B = MON[m.t];
  if (B.boss) return B.n.replace(/^The /, 'the ');
  return 'the ' + (isElite(m) ? AFX[m.afx[0]].n.toLowerCase() + ' ' : '') + B.n.toLowerCase();
};
const perkD = p =>
  p.dsub && P && p.dsub[P.sub] ? p.dsub[P.sub] : p.dp && P && P.cls === 'pyro' ? p.dp : p.d;
const TAME_I_ = () => pAbs().indexOf('tame');
const visibleCount = () => RUN.mons.filter(m => vis[I(m.x, m.y)]).length;
const relicPool = () =>
  RELICS.filter(r => !r.cursed && (r.start || META.relicsUnlocked.indexOf(r.id) >= 0) && !hasR(r.id)).map(
    r => r.id
  );
const floorOffers = () =>
  RUN && RUN.items
    ? RUN.items.flatMap(o =>
        o.k === 'altar' ? [o.relic] : o.k === 'relic' ? [o.id] : o.k === 'merchant' ? o.relics || [] : []
      )
    : [];
const offerRelics = (n, ex) => {
  const no = new Set(floorOffers().concat(ex || []));
  return shuffle(relicPool().filter(id => !no.has(id))).slice(0, n);
};
const BLOOD_NO = ['troll', 'glass', 'chalice'];
const mkAltar = () => {
  const kind = R() < 0.5 ? 'blood' : 'gold';
  return { k: 'altar', kind, relic: offerRelics(1, kind === 'blood' ? BLOOD_NO : [])[0] };
};
