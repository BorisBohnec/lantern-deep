// The heat curses that change how you play (12.6); the ladder itself is CURSES in data/relics.js.
//   barren    Barren: half of the fountains and flasks you would find are missing
//   alarm     Alarm: an elite that spots you (rarely another foe) calls the others, unless you prevent it
//   reach     The King's reach: the three minibosses speak his laws (miniAct in miniboss.js)
//   rise      The King rises: he gets up once more in his tomb, with all four laws
// Boris sets the numbers; window.__tune overrides them for testing.
const HEATK = {
  hard: () => TUNE('hard') ?? 1.25,
  swarm: () => TUNE('swarm') ?? 1.3,
  affix: () => TUNE('affix') ?? 0.8,
  guard: () => TUNE('guard') ?? 1.4,
  // Alarm: moves you get before the shout, how far it carries, and how many foes that are no elites can call at all.
  shoutT: () => TUNE('shoutT') ?? 5,
  shoutP: () => TUNE('shoutP') ?? 0.05,
  shoutR: () => TUNE('shoutR') ?? 10,
  // Turns the ones it called come running, and how many times as fast.
  rushT: () => TUNE('rushT') ?? 10,
  rush: () => TUNE('rush') ?? 2
};
// Is this fountain or flask one of those that Barren takes away? Not for the King's own hall.
const barrenCut = () => curse('barren') && R() < 0.5;

/* ---------- Alarm ---------- */
const deaf = o => o.dead || o.awake || o.st === 'statue' || o.subdued || MON[o.t].boss;
const inShout = m => RUN.mons.filter(o => o !== m && !deaf(o) && cheb(o, m) <= HEATK.shoutR());
// Can m call for help at all? Rolled once for each foe.
const caller = m => isElite(m) || (m.loud ??= R() < HEATK.shoutP() ? 1 : 0) > 0;
// m has just noticed you: will it call the others? m.call: it wants to, m.shout: the turn it does.
function shoutStart(m) {
  m.call = m.shout = 0;
  if (!curse('alarm') || RUN.mode === 'arena' || MON[m.t].boss || m.sum || !caller(m)) return;
  if (RUN.mons.some(o => o.call && !o.dead && cheb(o, m) <= HEATK.shoutR()) || !inShout(m).length) return;
  m.call = 1;
  shoutCount(m);
  if (vis[I(m.x, m.y)]) {
    cancelWalk();
    log(`${cap(nm(m))} is about to call for help. Kill it, stun it or get out of its sight!`, 'bad');
  }
}
function shoutCount(m) {
  m.shout = RUN.turn + HEATK.shoutT();
}
// Its turn while it wants to call. It fights on as it counts down, and out of its sight the count starts over.
// True: the shout was its turn.
function shoutAct(m) {
  if (!m.call) m.shout = 0;
  if (!m.call || !m.awake) return false;
  if (hidP() || !seesP(m, man(m, P))) {
    m.shout = 0;
    return false;
  }
  if (!m.shout) shoutCount(m);
  if (RUN.turn < m.shout) return false;
  m.call = m.shout = 0;
  const L = inShout(m);
  // Everyone near has noticed you by now.
  if (!L.length) return false;
  monSnd(m, 'alert');
  ring(m.x, m.y, '#ffb347', 3, { w: 0.15, dur: 520 });
  if (show[I(m.x, m.y)]) addFloat(m.x, m.y, 'ALARM!', '#ffb347', 1.3);
  for (const o of L) {
    if (o.st === 'sleep') o.st = 'guard';
    alertMon(o);
    o.rush = RUN.turn + HEATK.rushT();
    if (show[I(o.x, o.y)]) addFloat(o.x, o.y, '!', '#ffd166');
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
  if (!m.call) return;
  m.call = m.shout = 0;
  if (show[I(m.x, m.y)]) addFloat(m.x, m.y, 'silenced', '#c9bcc4');
}
// Over a foe that is about to call: the moves you have left.
function drawShouts(t, ox, oy) {
  for (const m of RUN.mons) {
    if (!m.shout || m.dead || !show[I(m.x, m.y)]) continue;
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

/* ---------- The King rises ---------- */
// The King's first death at heat 10. True: no win yet. His hall breaks up: you have one more turn in it,
// then you fall into his tomb (fallTurn, at the end of endTurn), where he waits at the far end.
function kingRises(m) {
  if (m.t !== 'king' || !curse('rise') || m.risen || RUN.mode !== 'normal') return false;
  for (const o of RUN.mons) {
    if (o.dead) continue;
    o.dead = 1;
    addBurst(o.x, o.y, '#c9a7ff', o === m ? 46 : 8);
  }
  m.hp = 0;
  m.law = null;
  RUN.warn = [];
  RUN.falls = 1;
  cancelWalk();
  shatter(m);
  snd('killBoss', m.x, m.y);
  bossSnd(m, { pitch: 0.8, force: 1 });
  hitStop(320);
  shake(14);
  ring(m.x, m.y, '#c9a7ff', 4, { w: 0.2, dur: 700 });
  banner('THE FLOOR GIVES WAY', 'The King falls, and his hall falls with him.', '#c9a7ff');
  log('The Hollow King falls, and the floor of his hall breaks under you.', 'bad');
  return true;
}
function fallTurn() {
  if (!RUN.falls) return;
  if (RUN.falls === 1) {
    RUN.falls = 2;
    return;
  }
  RUN.falls = 0;
  RUN.inTomb = 1;
  if ((RUN.petCorpses || []).length) {
    log(`You leave your ${RUN.petCorpses.map(c => BEAST[c.kind].n).join(' and ')}'s remains behind.`, 'info');
    RUN.petCorpses = [];
  }
  RUN.rally = null;
  RUN.mud = -1;
  RUN.clouds = [];
  RUN.fT = RUN.turn;
  cancelWalk();
  genFloor(RUN.floor);
  shake(10);
  snd('boss', null, null, { now: 1 });
  banner('THE KING RISES', 'Death was only his first law.', '#c9a7ff');
  log(
    'You land in the tomb of the Hollow King. He gets up, whole again, and he speaks all four laws now.',
    'bad'
  );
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
  // Sheets of the start screen have no figure of their own.
  const own = A => !!A && A.goldOf === k;
  for (const s of liveAll) if (own(s.art)) for (const f of [...s.cells.keys()]) liveDrop(s, f);
  for (const s of sheets) if (own(s.art) && !isLive(s)) ((s.first = null), askSheet(s));
  if (campCubes[k]) {
    campFree(campCubes[k]);
    delete campCubes[k];
  }
}
