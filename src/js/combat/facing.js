// Facing: which way everyone looks, and what follows from it.
//   fd     the side a figure looks to, an index into SIDES (0 north, 1 east, 2 south, 3 west). Saved.
// - You face where you last moved, struck or aimed. A foe that hunts you turns to you as it acts.
// - Foes notice you all round (calmAct), whatever way they look; sleepers have their own rules (sleepTick).
//   Where you look counts for the Bone Warden's gaze, below.
// - Your first hit on a sleeper, from any range, is an ambush. Bosses have weak spots instead.
// Boris sets the numbers; window.__tune overrides them for testing.
const ambushMul = () => TUNE('back') ?? 1.5;
const sideOf = (dx, dy) => (Math.abs(dy) > Math.abs(dx) ? (dy > 0 ? 2 : 0) : dx < 0 ? 3 : 1);
// The side e looks to. One that has never turned (a fresh floor, an old save) gets a side with a view.
function fdOf(e) {
  if (e.fd == null) {
    if (e === P) e.fd = e.face < 0 ? 3 : 1;
    else {
      const h = (e.x * 7 + e.y * 13 + (RUN.floor | 0)) & 3;
      e.fd = [0, 1, 2, 3].map(k => (h + k) & 3).find(k => viewLen(e, k) >= 3) ?? h;
      if (SIDES[e.fd][0]) e.face = SIDES[e.fd][0];
    }
  }
  return e.fd;
}
// Open tiles in front of e if it looked to side k, up to 4.
function viewLen(e, k) {
  let n = 0;
  while (
    n < 4 &&
    inb(e.x + SIDES[k][0] * (n + 1), e.y + SIDES[k][1] * (n + 1)) &&
    !opq(I(e.x + SIDES[k][0] * (n + 1), e.y + SIDES[k][1] * (n + 1)))
  )
    n++;
  return n;
}
function faceDir(e, dx, dy) {
  if (!dx && !dy) return;
  e.fd = sideOf(dx, dy);
  // For the picture (render/heading.js).
  e._aim = ring4(dx, dy);
  if (dx) e.face = dx < 0 ? -1 : 1;
}
const lookAt = q => faceDir(P, q.x - P.x, q.y - P.y);
// How far q lies ahead of e, and to the side of that line.
function ahead(e, q) {
  const [sx, sy] = SIDES[fdOf(e)],
    dx = q.x - e.x,
    dy = q.y - e.y;
  return [dx * sx + dy * sy, Math.abs(dx * sy - dy * sx)];
}
// Is e looking straight at q? On an exact diagonal both sides count.
function looksAt(e, q) {
  const [f, s] = ahead(e, q);
  return f > 0 && f >= s;
}
const asleep = m => !m.awake && (m.st || 'sleep') === 'sleep' && !MON[m.t].boss && !m.dummy && !m.subdued;
// The kinds of hit that count: your own blows, abilities and spells.
const AMBUSH = { melee: 1, ability: 1, spell: 1, fire: 1 };
// Damage of a hit of yours on a sleeper. The Rogue's melee blow is left out: it is a sure crit already.
function ambush(m, kind) {
  // A melee blow wakes it before it lands (attackMon keeps amb).
  if (!AMBUSH[kind] || (monPhase && kind !== 'fire') || !(asleep(m) || m.amb === RUN.turn)) return 1;
  m.amb = null;
  tutEv('ambush');
  if (P.cls === 'rogue' && kind === 'melee') return 1;
  addFloat(m.x, m.y - 0.5, 'ambush', '#ff9fd0', 1.15);
  return ambushMul();
}
// After a foe has acted: a hunter keeps its eyes on you, unless it is busy with an ally or running away.
function eyesOnYou(m) {
  if (m.dead || m.stun > 0 || !m.awake || m.flee > 0 || m.gz || m.busyT === RUN.turn || hidP()) return;
  if (MON[m.t].boss ? m.ai === 'search' || m.ai === 'return' : m.ai !== 'hunt') return;
  faceDir(m, P.x - m.x, P.y - m.y);
}

/* ---------- the Bone Warden's gaze ---------- */
// m.gz = { t, d }: the last turn before it strikes, like a marked tile's t, and its damage. It hits you if you
// look at him with nothing in between. He stands still until then; a stagger puts it out.
const gazer = () => RUN && RUN.mons.find(m => m.gz && !m.dead);
const gazeLeft = m => m.gz.t - RUN.turn + 1;
const gazeOn = m => !hidP() && looksAt(P, m) && los(P.x, P.y, m.x, m.y);
// Would the step (dx, dy) leave you looking into the gaze as it strikes?
function gazeForbids(dx, dy) {
  const m = gazer();
  if (!m || gazeLeft(m) > 1) return false;
  const p = { x: P.x + dx, y: P.y + dy, fd: dx || dy ? sideOf(dx, dy) : fdOf(P) };
  return looksAt(p, m) && los(p.x, p.y, m.x, m.y);
}
function gazeTurn() {
  const m = gazer();
  if (!m) return;
  if (m.stun > 0) {
    m.gz = null;
    log('Its eyes go dark.', 'good', SEEN);
    return;
  }
  if (m.gz.t >= RUN.turn) return;
  const g = m.gz;
  m.gz = null;
  FX.gaze = { m, t: fxT(), hit: gazeOn(m) ? 1 : 0 };
  snd('b_dark', m.x, m.y);
  if (!FX.gaze.hit) {
    addFloat(P.x, P.y - 0.6, 'you look away', '#9be7c4');
    log('The gaze burns past you.', 'good', SEEN);
    tutEv('gazeok');
    return;
  }
  const d = Math.max(1, g.d - Math.floor(defP() / 2));
  addGuard(g.d - d);
  log(`You look into ${nm(m)}'s eyes. The cold goes right through you.`, 'bad', ONCE);
  hurtP(d, m);
}
const gazeLine = m => {
  if (!m.gz) return '';
  const n = gazeLeft(m);
  return `<b>Gaze</b>: ${gazeOn(m) ? 'look away' : 'you are looking away'}. It strikes after ${n === 1 ? 'your next move' : n + ' moves'}.`;
};
