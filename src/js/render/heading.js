// The way a figure is turned on screen, for art photographed from several sides (HART entries with `dirs`).
// The rules know four sides (fd, combat/facing.js); the picture knows eight headings, a ring from east round
// by south: 0 E, 1 SE, 2 S, 3 SW, 4 W, 5 NW, 6 N, 7 NE. It never jumps from one to another but turns through those
// between, TURN_MS each. That is what keeps a figure from flickering between its side and its front on a diagonal,
// where the steps go sideways and down by turns.
//
// A `dirs` entry says at which frame each view begins: [side, front, back, front quarter, back quarter]. The views
// look right; for the left they are mirrored. The entry's name is the plain figure's with '3d' behind it, and it is
// used instead of the plain one while art3d is on.
const TURN_MS = 24;
const FD_RING = [6, 0, 2, 4];
// Heading -> view, mirrored (null: as it was, so front and back keep the sword in the same hand while turning).
const RING_VIEW = [
  [0, 0],
  [3, 0],
  [1, null],
  [3, 1],
  [0, 1],
  [4, 1],
  [2, null],
  [4, 0]
];
const ring8 = (dx, dy) => (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) & 7;
// Where e should be turned now: along its way while it walks, to its target while it strikes or hunts.
function wantHead(e, t) {
  const a = artOn(e, t);
  if (a && t >= a.t && a.hd != null) return a.hd;
  const m = e._mv;
  if (a && t >= a.t && a.id !== 'dodge' && e._aim != null) return e._aim;
  if (m && m.hop && (!m.done || t - m.land < 60) && (m.vx || m.vy)) return ring8(m.vx, m.vy);
  if (e !== P && e.awake && e.ai === 'hunt' && e._aim != null) return e._aim;
  if (e === P && P._look != null) return P._look;
  return e.t || e === P ? FD_RING[fdOf(e)] : e.face < 0 ? 4 : 0;
}
function turnHead(e, t) {
  const want = wantHead(e, t);
  if (e._hd == null) {
    e._hd = want;
    e._hdT = t;
  }
  if (e._hd === want) e._hdT = t;
  while (e._hd !== want && t - e._hdT >= TURN_MS) {
    // The short way round; straight about it turns by the front.
    const d = (want - e._hd + 8) & 7;
    e._hd = (e._hd + (d < 4 || (d === 4 && (e._hd === 0 || e._hd > 4)) ? 1 : 7)) & 7;
    e._hdT += TURN_MS;
  }
  const f = RING_VIEW[e._hd][1];
  if (f != null) e._hf = f;
  else if (e._hf == null) e._hf = e.face < 0 ? 1 : 0;
}
function headView(A, e) {
  const v = RING_VIEW[e._hd || 0][0];
  return A.dirs[v] ?? A.dirs[0];
}
