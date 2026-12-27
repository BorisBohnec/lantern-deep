/* ---------- saving ---------- */
const LS = {
  get(k) {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch (e) {
      return null;
    }
  },
  set(k, v) {
    let s;
    try {
      s = JSON.stringify(v);
      localStorage.setItem(k, s);
    } catch (e) {}
    try {
      if (window.__ldDesk && s != null) Neutralino.storage.setData(k, s).catch(() => {});
    } catch (e) {}
  }
};
const GAMEVER = '12.8';
function freshMeta() {
  return {
    v: 2,
    tut: 0,
    seenVer: GAMEVER,
    unlocked: { knight: 1 },
    boons: {},
    modes: {},
    prog: {},
    cls: 'knight',
    relicsUnlocked: [],
    curses: [],
    cursesOpen: 0,
    heat: 0,
    heatMax: 0,
    best: {},
    bestWave: {},
    wonWith: {},
    feats: {},
    load: {},
    abUn: [],
    stats: { runs: 0, wins: 0, best: 0, kills: 0, secrets: 0 },
    savedAt: 0
  };
}
function fixMeta(m) {
  const hadTut = !!m && typeof m === 'object' && 'tut' in m,
    hadVer = !!m && typeof m === 'object' && 'seenVer' in m;
  const d = freshMeta();
  m = Object.assign(d, m && typeof m === 'object' ? m : {});
  m.unlocked = Object.assign({ knight: 1 }, m.unlocked);
  m.boons = Object.assign({}, m.boons);
  m.modes = Object.assign({}, m.modes);
  m.prog = Object.assign({}, m.prog);
  // Left over from the first-time tips (11.5 to 12.4).
  delete m.tips;
  delete m.tipsOff;
  delete m.tut115;
  m.stats = Object.assign({ runs: 0, wins: 0, best: 0, kills: 0, secrets: 0 }, m.stats);
  // The test copy (tools/build.js --play) has everything open.
  if (window.LDTEST) {
    for (const k in CLASSES) m.unlocked[k] = 1;
    m.abUn = [...new Set([...m.abUn, ...Object.values(CLASSES).flatMap(c => c.flex.slice(1))])];
  }
  if (!hadTut) m.tut = m.stats.runs > 0 || window.LDTEST ? -1 : 0;
  if (!hadVer) m.seenVer = m.stats.runs > 0 ? '3.8' : GAMEVER;
  m.relicsUnlocked = Array.isArray(m.relicsUnlocked) ? m.relicsUnlocked.filter(id => RL[id]) : [];
  m.load = Object.assign({}, m.load);
  m.abUn = Array.isArray(m.abUn) ? m.abUn : [];
  if (!m.m60) {
    m.m60 = 1;
    m.relicsUnlocked = m.relicsUnlocked.filter(id => !RL[id].cursed);
    if (m.abUn.indexOf('bait') >= 0 && m.abUn.indexOf('snare') < 0) m.abUn.push('snare');
    if (m.abUn.indexOf('snare') >= 0 && m.abUn.indexOf('tox') < 0) m.abUn.push('tox');
    if (m.load.rogue === 'snare') m.load.rogue = 'tox';
    if (m.load.tamer === 'bait') m.load.tamer = 'snare';
  }
  // 11.8: Spear throw takes the place of Snare.
  m.abUn = [...new Set(m.abUn.map(id => (id === 'snare' ? 'spear' : id)))].filter(id => ABIL[id]);
  if (m.load.tamer === 'snare') m.load.tamer = 'spear';
  // 12.6: the Dancer came later. Whoever had the six before her free keeps the way to Satan.
  if (!m.m126) {
    m.m126 = 1;
    if (['knight', 'rogue', 'pyro', 'berserker', 'necro', 'tamer'].every(k => m.unlocked[k])) m.satanOpen = 1;
  }
  m.curses = Array.isArray(m.curses) ? m.curses.filter(id => CURSES.some(c => c.id === id)) : [];
  if ((m.maxDepth | 0) > 0 || m.stats.wins > 0) m.cursesOpen = 1;
  if (!m.cursesOpen) m.curses = [];
  if (!m.ladder) {
    m.ladder = 1;
    m.heatMax = m.cursesOpen
      ? Math.min(10, Math.max(1, ...Object.values(m.best || {}).map(v => (v | 0) + 1)))
      : 0;
    m.heat = Math.min(m.curses.length, m.heatMax);
  }
  m.heatMax = Math.max(0, Math.min(10, m.heatMax | 0));
  m.heat = Math.max(0, Math.min(m.heatMax, m.heat | 0));
  m.best = Object.assign({}, m.best);
  m.bestWave = Object.assign({}, m.bestWave);
  // 8.0: the Endless Deep is gone.
  delete m.bestEndless;
  if (m.modes) delete m.modes.endless;
  m.wonWith = Object.assign({}, m.wonWith);
  m.feats = Object.assign({}, m.feats);
  if (!m.m70) {
    // 7.0 replaced embers and camp upgrades with unlocks. Bought boons stay; so does the Arena for
    // anyone who has played it or won. Embers and stat upgrades are dropped (old fields are ignored).
    m.m70 = 1;
    const up = m.up || {};
    for (const b of ['insight', 'reroll', 'lore', 'wares']) if ((up[b] | 0) >= 1) m.boons[b] = 1;
    if (Object.keys(m.bestWave).length || m.stats.wins > 0) m.modes.arena = 1;
  }
  // Every feat done grants its unlock (idempotent, so later-added unlocks reach old saves too).
  for (const f of FEATS) {
    if (!m.feats[f.id] || !f.u) continue;
    const [k, id] = f.u.split(':');
    if (k === 'ab' && m.abUn.indexOf(id) < 0) m.abUn.push(id);
    else if (k === 'relic' && m.relicsUnlocked.indexOf(id) < 0) m.relicsUnlocked.push(id);
    else if (k === 'boon') m.boons[id] = 1;
    else if (k === 'mode') m.modes[id] = 1;
  }
  if (!CLASSES[m.cls] || !m.unlocked[m.cls]) m.cls = 'knight';
  delete m.depth;
  delete m.maxDepth;
  m.v = 2;
  return m;
}
function packRun() {
  const o = Object.assign({}, RUN, {
    tiles: Array.from(tiles).join(''),
    seen: Array.from(seen).join(''),
    fstyle: Array.from(fstyle).join('')
  });
  return JSON.parse(JSON.stringify(o, (k, v) => (k[0] === '_' ? undefined : v)));
}
function runDoc() {
  return RUN && RUN.active ? packRun() : { v: 3, active: 0, savedAt: Date.now() };
}
function saveRun() {
  if (!RUN) return;
  RUN.savedAt = Date.now();
  LS.set('ld_run', runDoc());
}
function saveMeta() {
  META.savedAt = Date.now();
  LS.set('ld_meta', META);
}
