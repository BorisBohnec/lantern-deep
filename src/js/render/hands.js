/* ---------- hands (11.7): pushing things and using items ----------
   The moves are in tools/live/use.js, for the graphics card only (liveMore, render/live.js). All of it is looks: the
   rules have moved, spent and healed already. */
// When each item does what it does, in ms from the start of its move: useArt gives this to beat().
const USE_AT = {
  potion: 300,
  ether: 300,
  bark: 300,
  oil: 370,
  horn: 265,
  map: 290,
  flame: 340,
  blink: 332,
  frost: 225,
  caltrops: 150,
  bomb: 210,
  knives: 142,
  net: 230
};
// The hero uses item k, turned to (tx, ty) if it is thrown. Returns how long its effect has to wait, 0 without the move.
function useArt(k, tx, ty) {
  const A = HART[name3d(P.cls)],
    id = 'use_' + k;
  if (!A || !A.anims[id]) return 0;
  P._art = { id, t: now(), hd: tx == null || (tx === P.x && ty === P.y) ? null : ring4(tx - P.x, ty - P.y) };
  return USE_AT[k];
}

// ---------- pushing ----------
// The hero steps up to the thing (lead), then both go a tile together, the hands on it (touch: how far the hero leans over
// into the next tile). After that the hands stay a moment (hold) in case the next push follows, and let go (out).
const PUSH = { lead: 60, ms: 190, touch: 0.12, hold: 90, out: 170 };
// Object o went a tile along with the hero, who came from (x0, y0). Returns when it gets there.
function pushFx(o, x0, y0) {
  const dx = P.x - x0,
    dy = P.y - y0,
    was = P._push,
    on = was && was.o === o && was.dx === dx && was.dy === dy;
  if (was && was.o !== o) was.o._dx = undefined;
  if (P._dx === undefined) {
    P._dx = x0;
    P._dy = y0;
  }
  if (!on || o._dx === undefined) {
    o._dx = P.x;
    o._dy = P.y;
  }
  P._bump = P._art = P._slide = null;
  P._push = {
    o,
    dx,
    dy,
    x: P.x,
    y: P.y,
    t: now(),
    lead: on ? 0 : PUSH.lead,
    fx: P._dx,
    fy: P._dy,
    ox: o._dx,
    oy: o._dy,
    foot: on ? 1 - was.foot : 0
  };
  return P._push.lead + PUSH.ms;
}
const pushing = o => !!o && (o.k === 'crate' || o.k === 'keg' || o.k === 'boulder');
// Where the hero and the thing are now. False once it is over.
function pushFig(t) {
  const s = P._push,
    w = t - s.t - s.lead,
    tx = s.x + PUSH.touch * s.dx,
    ty = s.y + PUSH.touch * s.dy;
  P._mv = { tx: s.x, ty: s.y, t0: t, dur: 1, fx: s.x, fy: s.y, done: 1, foot: s.foot };
  P._mt = t;
  if (P.x !== s.x || P.y !== s.y || w >= PUSH.ms + PUSH.hold + PUSH.out) {
    s.o._dx = undefined;
    P._push = null;
    if (P.x !== s.x || P.y !== s.y) return false;
    P._dx = s.x;
    P._dy = s.y;
    return true;
  }
  const hx = tx - s.dx,
    hy = ty - s.dy;
  if (w < 0) {
    const q = 1 + w / s.lead;
    P._dx = s.fx + (hx - s.fx) * q;
    P._dy = s.fy + (hy - s.fy) * q;
  } else if (w < PUSH.ms) {
    // It takes some effort to get it moving; pushed on, it keeps its speed.
    const p = w / PUSH.ms,
      q = s.lead ? p * (0.4 + 0.6 * p) : p,
      x = s.lead ? hx : s.fx,
      y = s.lead ? hy : s.fy,
      was = Math.floor((s.q || 0) * 3);
    P._dx = x + (tx - x) * q;
    P._dy = y + (ty - y) * q;
    s.o._dx = s.ox + (s.x + s.dx - s.ox) * q;
    s.o._dy = s.oy + (s.y + s.dy - s.oy) * q;
    s.q = q;
    if (!reduced && Math.floor(q * 3) > was) dust(s.o._dx - s.dx * 0.3, s.o._dy, t);
  } else {
    s.o._dx = undefined;
    const q = Math.min(1, Math.max(0, (w - PUSH.ms - PUSH.hold) / PUSH.out));
    P._dx = tx + (s.x - tx) * q * q;
    P._dy = ty + (s.y - ty) * q * q;
  }
  return true;
}
// The frame of it: leaning in, half a walk with the hands on the thing per tile, letting go.
function pushFrame(A, t) {
  const s = P._push,
    w = t - s.t - s.lead,
    F = A.anims,
    of = (L, q) => L[Math.max(0, Math.min(L.length - 1, (q * L.length) | 0))];
  if (!F.push)
    return w >= 0 && w < PUSH.ms && A.walk ? of(A.walk, (s.foot + w / PUSH.ms) / 2) : artLoop(A, P, t);
  if (w < 0) return of(F.pushin, 1 + w / s.lead);
  if (w < PUSH.ms + PUSH.hold) return of(F.push, (s.foot + Math.min(0.99, w / PUSH.ms)) / 2);
  return of(F.pushout, (w - PUSH.ms - PUSH.hold) / PUSH.out);
}
// It will not budge: a shove with both hands, felt at FXC.lunge.
function shoveFx(dx, dy) {
  bump(P, dx, dy);
  artAnim('shove');
}

// ---------- things the rules have taken away, still to be seen ----------
// A copy of o stays until the timeline gets here. sink: it goes under in that many ms; jolt: [dx, dy], driven into what is
// next to it; lava: the tile still looks like lava.
function goneFx(o, more) {
  FX.gone.push({ o: { ...o, _dx: undefined }, t: fxT(), ...more });
  return FX.gone[FX.gone.length - 1].o;
}
// The same for what is being pushed: it is still on its way.
function pushedGone(o, more) {
  return Object.assign(goneFx(o, more), { _dx: o._dx, _dy: o._dy });
}
// The things lying on the floor just now for the picture alone: those, and lit bombs until they blow.
function floorExtras(t) {
  FX.gone = FX.gone.filter(g => t < g.t + (g.sink || 0));
  const out = FX.gone.map(g => {
    const o = g.o,
      q = g.sink && t > g.t ? (t - g.t) / g.sink : 0;
    o._sink = q;
    if (g.jolt) {
      const p = Math.min(1, Math.max(0, (t - g.t0) / (g.t - g.t0)));
      o._dx = o.x + g.jolt[0] * 0.35 * p * p;
      o._dy = o.y + g.jolt[1] * 0.35 * p * p;
    }
    return o;
  });
  for (const w of RUN.warn) if (w.bomb && t >= (w._at || 0)) out.push({ k: 'bomb', x: w.x, y: w.y, lit: 1 });
  return out;
}
// The hiss of a lit fuse, h tiles above the floor line.
function fuse(x, y, h) {
  if (reduced || RC() > 0.6) return;
  FX.parts.push({
    x: x + 0.5 + (RC() - 0.5) * 0.12,
    y: y + 0.72 - h,
    vx: (RC() - 0.5) * 1.6,
    vy: -0.8 - RC() * 1.2,
    c: RC() < 0.5 ? '#ffe9a8' : '#ff8a3d',
    t: now(),
    life: 200 + RC() * 120,
    g: 0,
    s: 0.05
  });
}
// A crate that ends in lava: the tile turns to crust only once it has gone under.
function withLava(t, f) {
  const back = [];
  for (const g of FX.gone)
    if (g.lava != null && t < g.t + g.sink * 0.8) {
      back.push([g.lava, tiles[g.lava], fstyle[g.lava]]);
      tiles[g.lava] = 3;
      fstyle[g.lava] = 0;
    }
  f();
  for (const [i, a, b] of back) {
    tiles[i] = a;
    fstyle[i] = b;
  }
}

// ---------- thrown things ----------
// p.pic: what flies instead of a streak, drawn round (x, y); q: how far it has got.
function thrown(p, x, y, q) {
  const u = TS / 20;
  cx.save();
  cx.translate(x, y);
  if (p.pic === 'net') {
    // It opens as it flies.
    const r = TS * (0.18 + 0.5 * q);
    cx.rotate(q * 3);
    cx.scale(1, 0.75);
    cx.strokeStyle = '#d9a566';
    cx.lineWidth = Math.max(1.2, u);
    cx.beginPath();
    for (let k = -2; k <= 2; k++) {
      const h = Math.sqrt(1 - (k / 2.6) ** 2) * r;
      cx.moveTo((k * r) / 2.6, -h);
      cx.lineTo((k * r) / 2.6, h);
      cx.moveTo(-h, (k * r) / 2.6);
      cx.lineTo(h, (k * r) / 2.6);
    }
    cx.stroke();
    cx.fillStyle = '#7f798a';
    for (let k = 0; k < 6; k++)
      cx.fillRect(Math.cos(k * 1.047) * r - u, Math.sin(k * 1.047) * r - u, 2 * u, 2 * u);
  } else if (p.pic === 'knife') {
    cx.rotate(Math.atan2(p.y1 - p.y0, p.x1 - p.x0));
    for (const [c, a, b, w, h] of [
      ['#14101b', -8, -2, 17, 4],
      ['#7d5230', -7, -1, 5, 2],
      ['#fcce56', -2, -1.5, 1.5, 3],
      ['#e7e0dd', -0.5, -1, 8, 2]
    ]) {
      cx.fillStyle = c;
      cx.fillRect(a * u, b * u, w * u, h * u);
    }
  } else if (p.pic === 'spear') {
    cx.rotate(Math.atan2(p.y1 - p.y0, p.x1 - p.x0));
    spearPic(TS * 0.65);
  } else {
    cx.rotate(q * 7 * (p.x1 < p.x0 ? -1 : 1));
    prop(p.pic, -TS / 2, -TS * 0.5, 0, false, 1, 0.9);
  }
  cx.restore();
}

// ---------- reading the map ----------
// The rules show the floor at once. The picture keeps the old view until the map is open, then it spreads from the hero.
function mapFog(old) {
  FX.fog = { seen: old, t: fxT(), x: P.x, y: P.y };
}
const FOG_MS = 420;
function withFog(t, f) {
  const g = FX.fog;
  if (g && (t >= g.t + FOG_MS || g.seen.length !== seen.length)) FX.fog = null;
  if (!FX.fog) return f();
  const r = ((t - g.t) / FOG_MS) * MW,
    all = seen;
  for (let i = 0; i < all.length; i++)
    if (all[i] && (show[i] || Math.hypot((i % MW) - g.x, Math.floor(i / MW) - g.y) < r)) g.seen[i] = 1;
  seen = g.seen;
  try {
    f();
  } finally {
    seen = all;
  }
}
