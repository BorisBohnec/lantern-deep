// The way a figure is turned on screen, for art photographed from four sides (HART entries with `dirs`): 0 east,
// 1 south, 2 west, 3 north. It turns at once.
//
// A `dirs` entry says at which frame each view begins: [right, front, back, left]. The left is a picture of its own
// and never the right one mirrored, or a shield would change hands. The entry's name is the plain figure's with '3d'
// behind it, and it is used instead of the plain one while art3d is on.
//
// The headings of SIDES (combat/facing.js).
const FD_RING = [3, 0, 1, 2],
  RING_VIEW = [0, 1, 3, 2];
const ring4 = (dx, dy) => (Math.abs(dy) > Math.abs(dx) ? (dy > 0 ? 1 : 3) : dx < 0 ? 2 : 0);
// Where e should be turned now: along its way while it walks, to its target while it strikes or hunts.
function wantHead(e, t) {
  const a = artOn(e, t);
  if (a && t >= a.t && a.hd != null) return a.hd;
  const m = e._mv;
  if (a && t >= a.t && a.id !== 'dodge' && e._aim != null) return e._aim;
  // Going up stairs of single tiles it stays turned to the side, or it would flicker.
  if (m && m.hop && (!m.done || t - m.land < 60) && (m.vx || m.vy)) return ring4(m.vx, m.vy);
  if (e !== P && e.awake && e.ai === 'hunt' && e._aim != null) return e._aim;
  return e.t || e === P ? FD_RING[fdOf(e)] : e.face < 0 ? 2 : 0;
}
function turnHead(e, t) {
  e._hd = wantHead(e, t);
}
const headView = (A, e) => A.dirs[RING_VIEW[e._hd || 0]] ?? A.dirs[0];
