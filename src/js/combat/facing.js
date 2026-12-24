// Facing: which way everyone looks, and what follows from it.
//   fd     the side a figure looks to, an index into SIDES (0 north, 1 east, 2 south, 3 west). Saved.
// - Turning never costs you a turn: you face where you last moved, struck or aimed, and standing still you look
//   to the mouse (lookToMouse in ui/input.js, turnTo here).
// - A foe that is not hunting you sees VIEW tiles ahead of it in a wedge, and needs a few turns to be sure of you:
//   it stops, looks and wonders (m.spot) first. Out of its sight that wears off. It does not hear steps, only
//   fights; sleepers have their own rules (sleepTick). You always see all round.
// - A foe that has not noticed you is off guard: your first hit on it, from any side and from any range, is an
//   ambush. So is a blow from right behind one that is awake (stunned, busy with an ally, slow to turn).
//   Bosses have weak spots instead, so they are left out.
// - A foe that hunts you turns to you for free as it acts; the heavy ones (HEAVY) lose that action to it.
// Boris sets the numbers; window.__tune overrides them for testing.
const FACEK = {
  // Ambush damage, and what the Rogue gets on top of her sure crit.
  back: () => TUNE('back') ?? 1.5,
  backRogue: () => TUNE('backRogue') ?? 1.25,
  // Fighting near a waking foe: how much of it (earTick) makes it turn round.
  hear: () => TUNE('hear') ?? 3,
  // How far a foe that is not hunting you sees, and the turns in its sight before it is sure. One more for the Rogue.
  view: () => (TUNE('view') ?? 5) + (curse('hunters') ? 3 : 0),
  sure: () => (TUNE('sure') ?? 3) + (P.cls === 'rogue' ? 1 : 0)
};
const HEAVY = { orc: 1, troll: 1, golem: 1, glutton: 1, gorger: 1 };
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
  while (n < 4 && inb(e.x + SIDES[k][0] * (n + 1), e.y + SIDES[k][1] * (n + 1)) && !opq(I(e.x + SIDES[k][0] * (n + 1), e.y + SIDES[k][1] * (n + 1)))) n++;
  return n;
}
function faceDir(e, dx, dy) {
  if (!dx && !dy) return;
  e.fd = sideOf(dx, dy);
  // The exact way, for the picture (render/heading.js).
  e._aim = ring8(dx, dy);
  if (e._look != null) e._look = null;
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
// In front of e: a wedge as wide as it is long.
function inFront(e, q) {
  const [f, s] = ahead(e, q);
  return f > 0 && s <= f;
}
// Right behind e, close enough to strike.
function isBehind(e, q) {
  const [f, s] = ahead(e, q);
  return f === -1 && s === 0;
}
// Is e looking straight at q? On an exact diagonal both sides count.
function looksAt(e, q) {
  const [f, s] = ahead(e, q);
  return f > 0 && f >= s;
}
const canBackstab = m => !MON[m.t].boss && !m.dummy && !m.subdued && !(m.st === 'statue' && !m.awake);
const backstabs = m => canBackstab(m) && (!m.awake || isBehind(m, P));
// The kinds of hit that count: your own blows, abilities and spells.
const AMBUSH = { melee: 1, ability: 1, spell: 1, fire: 1 };
// Damage of a hit of yours on a foe off guard. crit: a melee blow of the Rogue's, which is a crit already.
function backMul(m, kind) {
  // A melee blow wakes it before it lands (attackMon keeps amb).
  const amb = !m.awake || m.amb === RUN.turn;
  if ((monPhase && kind !== 'fire') || !canBackstab(m) || !(amb ? AMBUSH[kind] : (kind === 'melee' || kind === 'ability') && isBehind(m, P))) return 1;
  m.amb = null;
  addFloat(m.x, m.y - 0.5, amb ? 'ambush' : 'backstab', '#ff9fd0', 1.15);
  tutEv('backstab');
  return P.cls === 'rogue' && kind === 'melee' ? FACEK.backRogue() : FACEK.back();
}
// Turn on the spot. Costs nothing, not even a turn.
function turnTo(dx, dy) {
  if (!RUN || !RUN.active || P.dead || modal || aim) return;
  faceDir(P, dx, dy);
  saveRun();
  renderUI();
}
// Can m, which is not hunting you, see you from here?
function spots(m, d) {
  return RUN.mode === 'arena' || (inFront(m, P) && seesP(m, d));
}
const viewR = () => (hasR('veil') ? 2 : FACEK.view());
// A calm foe's turn when it might see you. True if that is what it did with its turn.
function wonder(m, d) {
  if (RUN.mode === 'arena') {
    if (!spots(m, d) || d > sightR()) return false;
    noticeP(m);
    return true;
  }
  if (!spots(m, d) || d > viewR()) {
    if (m.spot > 0 && m.spotT !== RUN.turn) m.spot--;
    m.spotT = RUN.turn;
    return false;
  }
  if (m.spotT !== RUN.turn || !m.spot) m.spot = (m.spot | 0) + 1;
  m.spotT = RUN.turn;
  faceDir(m, P.x - m.x, P.y - m.y);
  if (m.spot >= FACEK.sure()) {
    m.spot = 0;
    noticeP(m);
  }
  return true;
}
// A fight behind its back, once a turn: it turns round to it. Quiet turns wear it off.
function earTick(m, d) {
  const c = cheb(m, P),
    n =
      hidP() || spots(m, d) || hasR('veil') || !los(P.x, P.y, m.x, m.y)
        ? 0
        : RUN.noise === 'fight' || (P.fightT ?? -9) >= RUN.turn - 1
          ? c <= 3
            ? 3
            : c <= 6
              ? 2
              : 0
          : 0;
  if (!n) {
    if (m.ear > 0) m.ear--;
    return;
  }
  m.ear = (m.ear | 0) + n;
  if (m.ear < FACEK.hear()) return;
  m.ear = 0;
  // It looks before it is sure.
  faceDir(m, P.x - m.x, P.y - m.y);
  m.spot = Math.max(m.spot | 0, 1);
  m.spotT = RUN.turn;
}
// Before a heavy foe acts: with you behind it, it has to turn round first, and that is its action.
function heavyTurn(m) {
  if (!HEAVY[m.t] || !m.awake || m.ai !== 'hunt' || m.stun > 0 || m.flee > 0 || hidP()) return false;
  const [f, s] = ahead(m, P);
  if (f >= 0 || s >= -f || !seesP(m, man(m, P))) return false;
  faceDir(m, P.x - m.x, P.y - m.y);
  if (vis[I(m.x, m.y)]) addFloat(m.x, m.y, 'turns', '#c9bcc4');
  return true;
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
    log('Its eyes go dark.', 'good');
    return;
  }
  if (m.gz.t >= RUN.turn) return;
  const g = m.gz;
  m.gz = null;
  FX.gaze = { m, t: fxT(), hit: gazeOn(m) ? 1 : 0 };
  snd('b_dark', m.x, m.y);
  if (!FX.gaze.hit) {
    addFloat(P.x, P.y - 0.6, 'you look away', '#9be7c4');
    log('The gaze burns past you.', 'good');
    return;
  }
  const d = Math.max(1, g.d - Math.floor(defP() / 2));
  addGuard(g.d - d);
  log(`You look into ${nm(m)}'s eyes. The cold goes right through you.`, 'bad');
  hurtP(d, m);
}
const gazeLine = m => {
  if (!m.gz) return '';
  const n = gazeLeft(m);
  return `<b>Gaze</b>: ${gazeOn(m) ? 'look away' : 'you are looking away'}. It strikes after ${n === 1 ? 'your next move' : n + ' moves'}.`;
};
