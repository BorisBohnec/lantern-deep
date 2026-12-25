// The heat curses that change how you play (11.4); the ladder itself is CURSES in data/relics.js.
//   linger    Burning low: stay too long on a floor and an elite comes for you
//   alarm     Alarm: whoever spots you stops to call the others, unless you prevent it
//   restless  Restless dead: the slain get up once more unless you step on them
//   reach     The King's reach: the three minibosses speak his laws (miniAct in miniboss.js)
//   rise      The King rises: he gets up once more, with all four laws
// Boris sets the numbers; window.__tune overrides them for testing.
const HEATK = {
  // Burning low: turns on a floor until the first hunter, and between one and the next.
  linger: () => TUNE('linger') ?? 300,
  lingerNext: () => TUNE('lingerNext') ?? 150,
  // Alarm: moves you get before the shout, and how far it carries.
  shoutT: () => TUNE('shoutT') ?? 2,
  shoutR: () => TUNE('shoutR') ?? 10,
  // Turns the ones it called come running, and how many times as fast.
  rushT: () => TUNE('rushT') ?? 10,
  rush: () => TUNE('rush') ?? 2,
  // Restless dead: turns until a corpse gets up, and with how much of its health.
  riseT: () => TUNE('riseT') ?? 8,
  riseHp: () => TUNE('riseHp') ?? 0.5
};
// Sharpened: +1 attack on floors 1 to 3, +2 on 4 to 6, +3 below.
const sharpA = () => Math.min(3, 1 + Math.floor((RUN.floor - 1) / 3));
// A foe that must not be worth anything: no experience, gold, relic or healing (as a boss's late summons).
function worthless(m) {
  m.sum = 1;
  m.wave = 99;
  m.xb = m.t;
  m.norew = 1;
  m.heat = 1;
}

/* ---------- Burning low ---------- */
const lingers = () => curse('linger') && RUN.mode === 'normal' && !RUN.hell && !RUN.inLair && !RUN.bossAlive;
function lingerTurn() {
  if (!lingers()) return;
  const left = HEATK.linger() - (RUN.turn - (RUN.fT | 0));
  if (left === 50) {
    log('Your lantern burns low. In 50 turns something will come for you.', 'bad');
    toast('Your lantern burns low: 50 turns until something comes.');
  }
  if (left > 0 || -left % HEATK.lingerNext()) return;
  // Out of sight and a good walk away, but with a way to you.
  const spots = [];
  for (let i = 0; i < tiles.length; i++) {
    const x = i % MW,
      y = (i - x) / MW;
    if (tiles[i] === 1 && dist[i] >= 10 && !vis[i] && !occupied(x, y) && !itemAt(x, y))
      spots.push([dist[i], x, y]);
  }
  if (!spots.length) return;
  spots.sort((a, b) => a[0] - b[0]);
  const [, x, y] = spots[ri(0, Math.min(spots.length, 40) - 1)],
    m = addMon(poolPick(), x, y, 1);
  makeElite(m, 1);
  worthless(m);
  m.hunter = 1;
  cancelWalk();
  banner('YOU ARE HUNTED', 'It knows where you are, and it carries nothing.', '#ff8a5a');
  snd('b_dark', P.x, P.y);
  log(`You stayed too long. ${cap(nm(m))} is hunting you, and it carries nothing worth taking.`, 'bad');
}

/* ---------- Alarm ---------- */
const deaf = o => o.dead || o.awake || o.st === 'statue' || o.subdued || MON[o.t].boss;
const inShout = m => RUN.mons.filter(o => o !== m && !deaf(o) && cheb(o, m) <= HEATK.shoutR());
// m has just noticed you: does it stop to call the others?
function shoutStart(m) {
  if (!curse('alarm') || RUN.mode === 'arena' || MON[m.t].boss || m.sum) return false;
  if (RUN.mons.some(o => o.shout && !o.dead && cheb(o, m) <= HEATK.shoutR()) || !inShout(m).length)
    return false;
  m.shout = RUN.turn + HEATK.shoutT();
  if (vis[I(m.x, m.y)]) {
    cancelWalk();
    log(`${cap(nm(m))} draws breath to shout. Kill it, stun it or get out of its sight!`, 'bad');
  }
  return true;
}
// Its turn while it draws breath. True: that was its turn.
function shoutAct(m) {
  if (!m.shout) return false;
  if (hidP() || !seesP(m, man(m, P))) {
    shoutOff(m);
    return false;
  }
  if (RUN.turn < m.shout) return true;
  m.shout = 0;
  const L = inShout(m);
  monSnd(m, 'alert');
  ring(m.x, m.y, '#ffb347', 3, { w: 0.15, dur: 520 });
  if (vis[I(m.x, m.y)]) addFloat(m.x, m.y, 'ALARM!', '#ffb347', 1.3);
  for (const o of L) {
    if (o.st === 'sleep') o.st = 'guard';
    alertMon(o);
    o.rush = RUN.turn + HEATK.rushT();
    if (vis[I(o.x, o.y)]) addFloat(o.x, o.y, '!', '#ffd166');
  }
  log(
    `${cap(nm(m))} raises the alarm. ${L.length === 1 ? 'Another foe comes' : `${L.length} more foes come`} for you.`,
    'bad'
  );
  return true;
}
// Called by an alarm, a foe runs until it is next to you, or a shooter until it can shoot.
function rushing(m) {
  if (!(m.rush > RUN.turn)) return false;
  const B = MON[m.t],
    d = man(m, P);
  return d > 1 && !((B.ranged || B.lob || B.caster) && playerSees(m.x, m.y));
}
function shoutOff(m) {
  if (!m.shout) return;
  m.shout = 0;
  if (vis[I(m.x, m.y)]) addFloat(m.x, m.y, 'silenced', '#c9bcc4');
}
// Over a foe that draws breath: the moves you have left.
function drawShouts(t, ox, oy) {
  for (const m of RUN.mons) {
    if (!m.shout || m.dead || !vis[I(m.x, m.y)]) continue;
    const n = Math.max(1, m.shout - RUN.turn),
      px = ox + (m._dx + 0.5) * TS,
      py = oy + (m._dy + 0.5) * TS;
    cx.strokeStyle = '#ffb347';
    cx.lineWidth = Math.max(2, TS * 0.07);
    cx.globalAlpha = reduced ? 0.8 : 0.55 + 0.4 * Math.sin(t / 90);
    cx.beginPath();
    cx.arc(px, py, TS * 0.6, 0, 6.3);
    cx.stroke();
    cx.globalAlpha = 1;
    txt(`! ${n}`, px, py - TS * 1.15, '#ffb347', Math.max(14, Math.round(TS * 0.5)), 1);
  }
}

/* ---------- Restless dead ---------- */
// What a corpse needs to get up again, or null. Only once each, and nothing a boss called.
function restless(m) {
  if (!curse('restless') || m.sum || MON[m.t].mimic || MON[m.t].boss) return null;
  return { rise: RUN.turn + HEATK.riseT(), sp: m.sp, afx: m.afx, gen: m.gen };
}
function restlessTurn() {
  for (const c of (RUN.corpses || []).slice()) {
    if (!c.rise) continue;
    if (c.x === P.x && c.y === P.y) {
      c.rise = 0;
      addBurst(c.x, c.y, '#d8c3b0', 8);
      addFloat(c.x, c.y, 'laid to rest', '#5be0b1');
      continue;
    }
    // Someone stands on it: it waits.
    if (RUN.turn < c.rise || occupied(c.x, c.y)) continue;
    RUN.corpses.splice(RUN.corpses.indexOf(c), 1);
    const m = addMon(c.t, c.x, c.y, 1);
    m.mhp = m.hp = Math.max(1, Math.round(c.mhp * HEATK.riseHp()));
    m.atk = c.atk;
    m.def = c.def;
    if (c.sp) m.sp = c.sp;
    if (c.afx) m.afx = c.afx;
    // A slime that got up does not split again.
    m.gen = MON[c.t].split ? 2 : c.gen || 0;
    worthless(m);
    addBurst(c.x, c.y, '#a8e070', 14);
    if (vis[I(c.x, c.y)]) {
      cancelWalk();
      snd('b_raise', c.x, c.y);
      addFloat(c.x, c.y, 'rises!', '#a8e070', 1.2);
      log(`${cap(nm(m))} gets up again.`, 'bad');
    }
  }
}
// Corpses about to get up, with the turns that are left, for every hero.
function drawRestless(t, ox, oy) {
  if (!curse('restless')) return;
  for (const c of RUN.corpses || []) {
    if (!c.rise || !vis[I(c.x, c.y)] || occupied(c.x, c.y)) continue;
    const n = Math.max(1, c.rise - RUN.turn),
      px = ox + c.x * TS,
      py = oy + c.y * TS;
    if (P.cls !== 'necro' && !(TILE_ART && prop('corpse', px, py, t, false, 1)))
      spr('bones', px, py + TS * 0.08, false, 0.85, 0, 0.72);
    cx.strokeStyle = n <= 3 ? 'rgba(255,140,120,.9)' : 'rgba(168,224,112,.75)';
    cx.lineWidth = Math.max(1.5, TS * 0.05);
    cx.strokeRect(px + 2, py + 2, TS - 4, TS - 4);
    if (TS >= 18)
      txt(
        String(n),
        px + TS * 0.8,
        py + TS * 0.24,
        n <= 3 ? '#ffb0a0' : '#d6ffcc',
        Math.max(11, Math.round(TS * 0.34)),
        1
      );
  }
}

/* ---------- The King rises ---------- */
// The King's first death at heat 10. True: he is up again and the fight goes on.
function kingRises(m) {
  if (m.t !== 'king' || !curse('rise') || m.risen || RUN.mode !== 'normal') return false;
  Object.assign(m, { risen: 1, hp: m.mhp, enraged: 1, called: 1, stag: 0, brk: 0, exp: 0, brkG: 0 });
  Object.assign(m, { burn: 0, poison: 0, psn: 0, stun: 0, wkT: 0, mark: 0, dmark: 0, pc: 0, cool: 3 });
  if (m.wkDef != null) m.def = m.wkDef;
  m.wkDef = null;
  // His old law and attacks end with him, and he starts over with all four laws.
  m.law = m.laws = null;
  m.lawT = m.lawN = 0;
  RUN.warn = RUN.warn.filter(w => !w.mini);
  cancelWalk();
  shake(14);
  hitStop(320);
  addBurst(m.x, m.y, '#c9a7ff', 46);
  ring(m.x, m.y, '#c9a7ff', 4, { w: 0.2, dur: 700 });
  bossSnd(m, { now: 1, force: 1 });
  banner('THE KING RISES', 'Death was only his first law.', '#c9a7ff');
  log('The Hollow King falls, and gets up again. He is whole, and he knows all four of his laws now.', 'bad');
  return true;
}

/* ---------- the gold look, for a win at heat 10 ---------- */
const goldWon = k => ((META.best || {})[k] | 0) >= 10;
const isGold = k => goldWon(k) && !(META.plain || {})[k];
// Is figure A a hero who wears gold now?
const goldFig = A => {
  if (A.goldOf === undefined)
    A.goldOf =
      Object.keys(CLASSES).find(k => HART[k + '3d'] === A) || (HART.necro_mail3d === A ? 'necro' : '');
  return !!A.goldOf && isGold(A.goldOf);
};
// Picture im in gold: its own light and shade, with the colour of gold.
function gilded(im) {
  const c = document.createElement('canvas'),
    x = c.getContext('2d');
  c.width = im.width;
  c.height = im.height;
  x.drawImage(im, 0, 0);
  x.globalAlpha = 0.85;
  x.globalCompositeOperation = 'color';
  x.fillStyle = '#e8a820';
  x.fillRect(0, 0, c.width, c.height);
  x.globalAlpha = 0.45;
  x.globalCompositeOperation = 'overlay';
  x.fillStyle = '#ffdc7a';
  x.fillRect(0, 0, c.width, c.height);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'destination-in';
  x.drawImage(im, 0, 0);
  return c;
}
// Hero k has won or changed the gold look: its pictures are made anew.
function goldFresh(k) {
  const own = A => A.goldOf === k;
  for (const s of liveAll) if (own(s.art)) for (const f of [...s.cells.keys()]) liveDrop(s, f);
  for (const s of sheets) if (own(s.art) && !isLive(s)) ((s.first = null), askSheet(s));
  if (campCubes[k]) {
    campFree(campCubes[k]);
    delete campCubes[k];
  }
}
