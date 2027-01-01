// The Undead King's laws (10.2). Along with an attack he speaks a law that comes into force two turns
// later. Break it and a shadow hand strikes you. It binds him too: until it ends he starts no new attack.
// Every fight uses two of the four, in turn. The one in force (or on its way) is m.law on the King:
//   id     which law            at, to  the first and last turn (RUN.turn before your move) it counts
//   px,py  where you stood      qx,qy   where you stood the turn before (-1: you did not step)
//   kx,ky  where he stood
// At heat 9 the three minibosses speak laws too: read "the King" below as whoever spoke.
// Two turns' notice and never with the royal decree: with less, obeying can cost you the dodge.
const LAWS = {
  kneel: { n: 'KNEEL', len: 1, d: 'Wait in place when the bell rings', w: 'Wait in place, strike nothing' },
  march: {
    n: 'MARCH',
    len: 4,
    d: 'Step or strike every turn, never straight back',
    w: 'Step or strike, never straight back'
  },
  face: { n: 'FACE ME', len: 4, d: 'Do not step away from $', w: 'Do not step away from $' },
  silence: { n: 'SILENCE', len: 4, d: 'Use no abilities', w: 'Use no abilities' }
};
// Boris sets the numbers; window.__tune overrides them for testing.
const LAWK = {
  // Turns between hearing a law and having to obey it.
  notice: () => TUNE('lawNotice') ?? 2,
  // What breaking it costs, as a share of your max health.
  hit: () => TUNE('lawHit') ?? 0.25,
  // Turns after a law ends before he may speak the next.
  rest: () => TUNE('lawRest') ?? 2,
  // Turns his guard stays open after you both knelt.
  open: () => TUNE('lawOpen') ?? 1
};
const lawKing = () => RUN && RUN.mons.find(m => m.law && !m.dead);
// The law your next move must obey, if any.
function lawNow() {
  const m = lawKing();
  return m && RUN.turn >= m.law.at ? m.law : null;
}
// Would using an ability break the law now?
const lawHush = () => {
  const L = lawNow();
  return !!L && (L.id === 'silence' || (L.id === 'kneel' && !L.nw));
};
// Something that makes standing still impossible. Kneel and Face me could not always be obeyed then, so
// he does not speak them, and one already spoken does not count on such a turn (L.nw).
const cantWait = n => hasR('bell') || (P.blust > 0 && blustLeft() > n) || P.spin > n;
const NEEDW = { kneel: 1, face: 1 };
const lawDist = (L, x, y) => Math.abs(x - L.kx) + Math.abs(y - L.ky);
// Would stepping from where you are to x, y break the law? (Your own tile: would waiting?)
function lawForbids(L, x, y) {
  const still = x === L.px && y === L.py;
  if (L.nw && NEEDW[L.id]) return false;
  if (L.id === 'kneel') return !still;
  if (L.id === 'march') return still || (x === L.qx && y === L.qy);
  if (L.id === 'face') return lawDist(L, x, y) > lawDist(L, L.px, L.py);
  return false;
}
// May m speak a law together with attack k? Never when the attack still lands once the law counts, nor
// during the gaze: obeying could cost you the dodge. The King's sweep leaves time for both.
const mayLaw = (m, k) =>
  m.t === 'king'
    ? k !== 'decree' && !(m.act === 3 && k === 'sweep') && !RUN.warn.some(w => w.lava)
    : curse('reach') && isMini(m) && !m.gz && !m.go && !RUN.warn.some(w => w.t >= RUN.turn + LAWK.notice());
// A law's text, with whoever spoke it for the $.
const lawTxt = (s, m) => s.replace('$', nm(m));
function lawSpeak(m) {
  if (!m.laws)
    m.laws = shuffle(Object.keys(LAWS).filter(k => !NEEDW[k] || !hasR('bell'))).slice(0, m.risen ? 4 : 2);
  let id = m.laws[(m.lawN | 0) % m.laws.length];
  if (NEEDW[id] && cantWait(LAWK.notice())) id = m.laws.find(k => !NEEDW[k]) || 'march';
  const A = LAWS[id],
    n = LAWK.notice();
  m.lawN = (m.lawN | 0) + 1;
  m.law = { id, at: RUN.turn + n, to: RUN.turn + n + A.len - 1 };
  lawSnap();
  cancelWalk();
  // The word alone: what it asks stands under his health, and the marks stay readable.
  banner(A.n, '', '#d9b8ff');
  bossSnd(m, { force: 1 });
  log(
    `${cap(nm(m))} speaks a law: ${A.n}. ${lawTxt(A.d, m)}, or a shadow strikes you. It counts in ${n} turns.`,
    'bad',
    SEEN
  );
  if (!RUN.lawTold) {
    RUN.lawTold = 1;
    log('The law binds both of you: until it ends, no new attack begins.', 'info', ONCE);
  }
}
// Remembers where you both stand as your next move begins. Called once a turn, after everyone moved.
function lawSnap() {
  const m = lawKing();
  RUN.did = 0;
  if (!m) return;
  const L = m.law,
    moved = L.px != null && (L.px !== P.x || L.py !== P.y);
  Object.assign(L, {
    qx: moved ? L.px : -1,
    qy: moved ? L.py : -1,
    px: P.x,
    py: P.y,
    kx: m.x,
    ky: m.y,
    nw: cantWait(0) ? 1 : 0
  });
  if (RUN.turn !== L.at) return;
  cancelWalk();
  addFloat(P.x, P.y - 0.9, LAWS[L.id].n, '#d9b8ff', 1.3);
  ring(m.x, m.y, '#c9a7ff', 2, { gnd: 1, dur: 520 });
  snd('b_seal', m.x, m.y);
}
// Did the move you just made keep the law? RUN.did: 1 you struck, 2 you used an ability.
function lawBroken(L) {
  const still = P.x === L.px && P.y === L.py;
  if (L.id === 'silence') return !!(RUN.did & 2);
  if (L.id === 'march') return still ? !RUN.did : lawForbids(L, P.x, P.y);
  if (L.id === 'kneel') return !L.nw && (!still || !!RUN.did);
  return lawForbids(L, P.x, P.y);
}
// Called once a turn, right after marked tiles land and before anyone answers.
function lawTurn() {
  const m = lawKing();
  if (!m) return;
  const L = m.law,
    a = RUN.turn - 1;
  if (m.stun > 0) {
    lawEnd(m);
    addFloat(m.x, m.y - 1.2, 'law broken off', '#fff1a8');
    log(`${cap(nm(m))} reels, and the law is forgotten.`, 'good', SEEN);
    return;
  }
  if (a < L.at) return;
  if (lawBroken(L)) {
    lawEnd(m);
    addFloat(P.x, P.y - 0.9, 'you broke the law', '#ff8f8f', 1.2);
    addBurst(P.x, P.y, '#6a3fa0', 20);
    ring(P.x, P.y, '#6a3fa0', 1.6, { w: 0.2, dur: 420 });
    shake(9);
    snd('b_dark', P.x, P.y);
    log(`You broke the law (${LAWS[L.id].n}). A shadow hand strikes you down.`, 'bad', SEEN);
    hurtP(Math.ceil(P.mhp * LAWK.hit()), 'the shadow of the law');
    return;
  }
  if (a < L.to) return;
  lawEnd(m);
  if (L.id !== 'kneel') {
    // In his own hall a law you kept opens his guard (combat/boss-arenas.js).
    if (m.sty === 'law' && !(L.nw && NEEDW[L.id])) {
      miniOpen(m, BAK.law());
      log(`You kept the law, and ${nm(m)} lowers his guard. Strike!`, 'good', ONCE);
    } else log(`You kept the law. ${cap(nm(m))} is free to attack again.`, 'good', SEEN);
    return;
  }
  if (L.nw) return;
  // He kneels as well: no move this turn, and his guard is open on your next.
  m.knelt = RUN.turn;
  miniOpen(m, m.sty === 'law' ? BAK.law() : LAWK.open());
  log(`You kneel, and so must ${nm(m)}. The guard is open: strike!`, 'good');
}
function lawEnd(m) {
  m.law = null;
  m.lawT = RUN.turn + (m.risen ? 0 : LAWK.rest());
}
// The line under the King's stagger bar.
function lawLine(m) {
  const L = m.law;
  if (!L) return '';
  const A = LAWS[L.id],
    wait = L.at - RUN.turn,
    left = L.to - RUN.turn + 1;
  return wait > 0
    ? `<b>${A.n}</b> in ${wait} turn${wait > 1 ? 's' : ''}: ${lawTxt(A.d.toLowerCase(), m)}`
    : `<b>${A.n}</b> now${A.len > 1 ? `, ${left} turn${left > 1 ? 's' : ''} left` : ''}: ${lawTxt(A.w.toLowerCase(), m)}`;
}
