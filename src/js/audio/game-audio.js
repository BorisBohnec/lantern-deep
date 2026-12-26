/* ---------- sound in the game (7.7) ----------
   audio/sfx.js is the engine and every sound's recipe (the same file the sound test page plays).
   This file ties it to the game: saved volumes, starting the audio on the first click or key, and
   snd(), which plays a sound at the right moment of the effect timeline (render/juice.js): a hit's
   sound lands with the blow, after the lunge, and a foe's reply after it. Sounds of foes out of
   sight are silent; sounds are panned a little toward where they happen. */

// Volumes, Mute and Footsteps, saved per device as ld_vol (Settings).
try {
  const v = JSON.parse(localStorage.getItem('ld_vol') || 'null');
  if (v && typeof v === 'object')
    for (const k of ['master', 'sfx', 'music', 'mute', 'steps']) if (typeof v[k] === 'number') VOL[k] = v[k];
} catch (e) {}
function saveVol() {
  try {
    localStorage.setItem('ld_vol', JSON.stringify(VOL));
  } catch (e) {}
  sfxVol();
}
// Browsers allow sound only after the player has pressed something.
function audioUnlock() {
  audioOn();
}
for (const ev of ['pointerdown', 'keydown', 'touchstart'])
  addEventListener(ev, audioUnlock, { capture: true, passive: true });

// The test page and the mechanics tests read what was asked to play.
const sfxLog = [];
function snd(name, x, y, o) {
  if (TESTMODE) sfxLog.push(name);
  if (!AC) return false;
  o = Object.assign({}, o);
  if (x != null && P) {
    if (!(x === P.x && y === P.y) && !(inb(x, y) && vis[I(x, y)])) return false;
    if (o.pan == null) o.pan = clamp((x - P.x) / 9, -0.6, 0.6);
  }
  // When the blow lands on the timeline, plus any hit stop still ahead of it (it holds the picture).
  // o.now plays it at once instead (casting, menus).
  if (!o.now) {
    const at = fxT();
    let ms = at - now();
    for (const s of vStops) if (s.at < at - 0.5) ms += s.left;
    o.at = Math.max(0, ms) / 1000 + (o.at || 0);
  }
  return sfx(name, o);
}
// One sound for a hit landing on a foe, by kind; several foes hit at once play it once (cd).
function hitSnd(m, crit, kind) {
  if (kind === 'burn' || kind === 'poison' || kind === 'thorn' || kind === 'thread') return;
  if (kind === 'blast') return;
  snd(crit ? 'crit' : 'hit', m.x, m.y, kind === 'ally' ? { vol: 0.45, pitch: 1.15 } : null);
}
// The sound of each ability as you use it (its impacts make their own hit sounds).
const ABSND = {
  charge: 'charge',
  stance: 'stance',
  hook: 'hook',
  mark: 'mark',
  step: 'shadowstep',
  coin: 'coin',
  tox: 'tox',
  missile: 'missile',
  ball: 'fireball',
  curse: 'curse',
  mshield: 'manaShield',
  whirl: 'whirl',
  leap: 'leap',
  cry: 'battleCry',
  blust: 'bloodlust',
  raise: 'raise',
  bonearm: 'boneArmour',
  deton: 'deathMark',
  dmark: 'deathMark',
  sic: 'sic',
  tame: 'tame',
  sac: 'sacrifice',
  spear: 'charge',
  slip: 'shadowstep',
  swap: 'shadowstep',
  finale: 'whirl',
  tango: 'mark',
  thread: 'mark',
  yank: 'hook',
  needle: 'coin',
  cocoon: 'curse'
};
// castSnd: 0 normal, 1 the cast already played its own sounds (barrage), or a sound name to play
// instead (an essence power cast through Sacrifice).
let castSnd = 0;
function abilitySnd(id) {
  if (castSnd === 1) return;
  const n = castSnd ? castSnd : id === 'bash' ? (P.sub === 'exec' ? 'execute' : 'bash') : ABSND[id];
  if (n) snd(n, null, null, { now: 1 });
}
// Interface: a soft click for menu and top-bar buttons (not the game's own action buttons).
addEventListener(
  'click',
  e => {
    const b = e.target.closest && e.target.closest('#modal button, header button');
    if (b && !b.disabled) snd('click', null, null, { now: 1 });
  },
  true
);
// Belt items used in place (flasks have their own gulp in usePack).
const PACKSND = {
  frost: ['manaShield', { pitch: 0.7 }],
  bark: ['stance', { vol: 0.6, pitch: 1.4 }],
  oil: ['fireball', { vol: 0.5, pitch: 1.5 }],
  horn: ['battleCry', { vol: 0.7, pitch: 1.25 }],
  ether: ['manaShield', { pitch: 1.2 }],
  caltrops: ['snare', { vol: 0.6, pitch: 1.3 }],
  flame: ['fireball', { vol: 0.7, pitch: 1.1 }],
  blink: ['shadowstep', {}],
  map: ['secret', { vol: 0.7 }]
};
function packSnd(k) {
  if (k === 'potion') return;
  const q = PACKSND[k] || ['pickup', { pitch: 0.8 }];
  snd(q[0], null, null, q[1]);
}
// Each monster's voice: [kind, pitch]. A kind has three sounds: m_<kind>_alert (it spots you),
// _atk (under its blow) and _die (under the kill). Bosses have their own roar, b_<type>.
const MVOICE = {
  rat: ['rat', 1],
  bat: ['bat', 1],
  harpy: ['bat', 0.6],
  spider: ['bug', 1],
  goblin: ['goblin', 1],
  sapper: ['goblin', 0.95],
  hoarder: ['goblin', 1.15],
  skel: ['bones', 1],
  archer: ['bones', 1.05],
  lancer: ['bones', 0.9],
  slime: ['slime', 1],
  puffcap: ['fungus', 1],
  sporeling: ['fungus', 1.2],
  orc: ['brute', 1],
  troll: ['brute', 0.8],
  centaur: ['brute', 1.25],
  hound: ['beast', 1],
  frostfang: ['beast', 1.1],
  boar: ['beast', 0.7],
  ashcat: ['beast', 1.4],
  imp: ['fire', 1],
  golem: ['stone', 1],
  cultist: ['caster', 1],
  heretic: ['caster', 0.9],
  wraith: ['spirit', 1],
  shade: ['spirit', 1.2],
  damned: ['spirit', 0.85],
  icewraith: ['spirit', 1.1],
  fury: ['demon', 1.1],
  deceiver: ['demon', 1.2],
  glutton: ['maw', 0.9],
  gorger: ['maw', 0.85],
  mimic: ['maw', 1.1]
};
// A monster's voice for ev ('alert', 'atk' or 'die'); elites sound a little deeper.
function monSnd(m, ev, o) {
  const v = MVOICE[m.t];
  if (!v || (MON[m.t] && MON[m.t].boss)) return false;
  return snd('m_' + v[0] + '_' + ev, m.x, m.y, Object.assign({ pitch: v[1] * (isElite(m) ? 0.88 : 1) }, o));
}
function bossSnd(m, o) {
  return SND['b_' + m.t] ? snd('b_' + m.t, m.x, m.y, o) : false;
}
// A boss roars the first time it acts in sight of you.
function bossRoar(m) {
  if (m._roar || !vis[I(m.x, m.y)]) return;
  m._roar = 1;
  bossSnd(m, { now: 1 });
}
let stepFoot = 0;
// Set while a flask heals, so the flask's own sound isn't doubled by the big-heal sound.
let healQuiet = 0;
function stepSnd() {
  if (!VOL.steps) return;
  stepFoot ^= 1;
  snd('footstep', null, null, { pitch: stepFoot ? 1 : 0.92 });
}
