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
  if (kind === 'burn' || kind === 'poison' || kind === 'thorn') return;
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
  merge: 'boneMerge',
  deton: 'detonate',
  dmark: 'deathMark',
  sic: 'sic',
  tame: 'tame',
  sac: 'sacrifice',
  snare: 'snare'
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
  snd(q[0], null, null, Object.assign({ now: 1 }, q[1]));
}
let stepFoot = 0;
function stepSnd() {
  if (!VOL.steps) return;
  stepFoot ^= 1;
  snd('footstep', null, null, { pitch: stepFoot ? 1 : 0.92 });
}
