/* ---------- game feel (7.6) ----------
   Pictures that make hits land: hit stop, impact timing, knockback, sparks, rings, afterimages and
   pixel shatters. All of it is presentation only: rules, turns and input never wait for it.

   One action plays out on a short timeline. fxT() is "now" on that timeline; beat(ms) moves it on.
   A melee hit: the lunge starts at fxT(), beat(FXC.lunge), and the impact (flash, number, spark,
   hit stop) lands at the lunge's peak. A bolt: it flies for its duration, then the hit lands. The
   foes' replies start FXC.reply ms after that, each attacker FXC.step ms after the one before.
   Every effect is stamped with fxT(), and draw() shows nothing before its time.

   Reduced motion turns off the effects here (hit stop, knockback, squash, shake, sparks, rings,
   afterimages, shatters). Walking, lunges and the camera are the same for everyone. */
const FXC = { lunge: 65, reply: 80, step: 45, ahead: 700, quick: 260 };
let fxCur = 0,
  fxFrom = null;
function fxT() {
  const n = now();
  return fxCur > n ? fxCur : n;
}
function beat(ms) {
  const n = now();
  fxCur = Math.min(n + FXC.ahead, Math.max(fxCur, n) + ms);
}
// A new player action starts its own timeline. Effects already scheduled still play, but any hit
// stop still pending is dropped and the clock fast-forwards (vFast) until it has caught up with real
// time, so quick play never falls behind and nothing jumps. Acting again within FXC.quick ms marks
// the action as quick: its hit stops are halved, so spamming attacks stays brisk.
let fxQuick = 0,
  fxLastR = 0;
function fxStart() {
  fxCur = now();
  vStops.length = 0;
  vFast = 1;
  const r = performance.now();
  fxQuick = r - fxLastR < FXC.quick ? 1 : 0;
  fxLastR = r;
  fxFrom = null;
}
// A new floor (or a test) starts with no effects in flight and the clock running.
function fxClear() {
  for (const k of ['float', 'parts', 'proj', 'slash', 'shq', 'spark', 'ring', 'spin', 'ghost', 'dead', 'zap'])
    FX[k] = [];
  FX.kick = null;
  vStops.length = 0;
  fxCur = 0;
  fxFrom = null;
  camX = camY = null;
  if (P) P._dx = P._mv = undefined;
}
// Hold the presentation clock still for ms at the current impact. Hits at the same moment merge.
function hitStop(ms) {
  if (reduced || !(ms > 0)) return;
  if (fxQuick) ms = Math.round(ms * 0.5);
  const at = fxT();
  for (const s of vStops)
    if (Math.abs(s.at - at) < 1) {
      s.left = Math.max(s.left, Math.min(ms, 400));
      return;
    }
  if (vStops.length >= 6) return;
  vStops.push({ at, left: Math.min(ms, 400) });
  vStops.sort((a, b) => a.at - b.at);
}
function shake(n) {
  const t = fxT();
  if (t <= now() + 1) FX.shake = Math.max(FX.shake, n);
  else FX.shq.push({ t, n });
}
// A small nudge of the whole view in the hit's direction.
function kick(dx, dy, n) {
  if (reduced || (!dx && !dy)) return;
  FX.kick = { dx: Math.sign(dx), dy: Math.sign(dy), n: n || 3, t: fxT() };
}
function onScreen(x, y) {
  return inb(x, y) && (vis[I(x, y)] || (P && x === P.x && y === P.y));
}
function spark(x, y, c, big) {
  if (reduced || !onScreen(x, y)) return;
  FX.spark.push({ x, y, c, big: big ? 1 : 0, t: fxT(), a: RC() < 0.5 ? 0 : 0.785 });
}
// A ring at tile (x, y): r0 to r1 tiles over dur ms. o.gnd draws it flat on the floor under figures.
function ring(x, y, c, r1, o) {
  if (reduced) return;
  o = o || {};
  FX.ring.push({
    x,
    y,
    c,
    r0: o.r0 == null ? 0.2 : o.r0,
    r1,
    dur: o.dur || 320,
    w: o.w || 0.12,
    gnd: o.gnd ? 1 : 0,
    t: (o.at != null ? o.at : fxT()) + (o.delay || 0)
  });
}
// A ring that closes in on a tile: a mark, a ward, a curse settling.
function ringIn(x, y, c, r, o) {
  ring(x, y, c, 0.32, Object.assign({ r0: r || 1.1, dur: 260, w: 0.08 }, o || {}));
}
function spinFx(x, y, c) {
  if (reduced) return;
  FX.spin.push({ x, y, c: c || '#e9dcc0', t: fxT() });
}
// A fading copy of a figure: dashes, leaps and blinks leave these behind.
function ghost(name, x, y, flip, delay, a) {
  if (reduced || !onScreen(x, y)) return;
  FX.ghost.push({ n: name, x, y, f: flip ? 1 : 0, t: fxT() + (delay || 0), a: a == null ? 0.55 : a });
}
function trail(name, path, flip) {
  path.forEach((p, i) => ghost(name, p.x, p.y, flip, i * 18, 0.25 + (0.4 * (i + 1)) / path.length));
}
// Particles drifting up from a tile: buffs, heals, rising dead.
function motes(x, y, c, n, spread) {
  if (reduced || !onScreen(x, y)) return;
  const t = fxT(),
    s = spread || 0.7;
  for (let i = 0; i < n; i++)
    FX.parts.push({
      x: x + 0.5 + (RC() - 0.5) * s,
      y: y + 0.6 + (RC() - 0.5) * 0.4,
      vx: (RC() - 0.5) * 0.5,
      vy: -1.2 - RC() * 1.6,
      c,
      t: t + RC() * 160,
      life: 450 + RC() * 350,
      g: 0
    });
}
function chainFx(x0, y0, x1, y1, dur) {
  if (reduced) return;
  FX.zap.push({ x0, y0, x1, y1, t: fxT(), dur: dur || 360, chain: 1, c: '#c9ccd6' });
}
function zapFx(x0, y0, x1, y1, c, dur) {
  if (reduced) return;
  FX.zap.push({ x0, y0, x1, y1, t: fxT(), dur: dur || 200, c, seed: (RC() * 1e6) | 0 });
}
// How a figure reacts to a hit: pushed back from fxFrom (or the hero) and squashed for a moment.
function hitReact(e, from, p) {
  if (reduced || !e) return;
  const f = from || fxFrom || P;
  e._hit = { t: fxT(), dx: f ? Math.sign(e.x - f.x) : 0, dy: f ? Math.sign(e.y - f.y) : 0, p: p || 1 };
}
// A slain foe: it holds its pose until the blow lands, flashes white, then bursts into its pixels.
function shatter(m) {
  if (!vis[I(m.x, m.y)]) return;
  const B = MON[m.t],
    sc = B && B.boss ? B.sc : isElite(m) ? 1.12 : 1,
    t = fxT();
  FX.dead.push({
    n: m.t,
    x: m.x,
    y: m.y,
    f: m.face < 0 ? 1 : 0,
    sc,
    t0: now(),
    t,
    lift: sc > 1.2 ? 0.18 : 0
  });
  if (reduced) return;
  const rows = SPR[m.t];
  if (!rows) return;
  const N = rows.length,
    src = fxFrom || P,
    hx = src ? Math.sign(m.x - src.x) : 0,
    hy = src ? Math.sign(m.y - src.y) : 0,
    keep = N > 8 ? 0.45 : 1,
    sz = (sc / (N + 2)) * 1.1;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < rows[j].length; i++) {
      const ch = rows[j][i];
      if (ch === '.' || RC() > keep) continue;
      const u = (i + 1.5) / (N + 2) - 0.5,
        v = (j + 1.5) / (N + 2) - 0.5;
      FX.parts.push({
        x: m.x + 0.5 + u * sc,
        y: m.y + 0.5 + v * sc - (sc > 1.2 ? 0.18 : 0),
        vx: u * 5 + hx * (1.2 + RC() * 1.6) + (RC() - 0.5) * 1.2,
        vy: v * 3 - 2.2 - RC() * 1.8 + hy * 1.2,
        c: PAL[ch] || '#fff',
        t: t + 70,
        life: 420 + RC() * 420,
        s: sz
      });
    }
}
// The small rune circle under the hero for every ability used, in the hero's colour.
const CAST_C = {
  knight: '#c9ccd6',
  rogue: '#71e3d6',
  pyro: '#ff9f5a',
  berserker: '#ff6b4a',
  necro: '#a8e070',
  tamer: '#7ee06a'
};
let castAt = null;
function castGlyph(c) {
  if (!P || !c) return;
  ring(c.x, c.y, CAST_C[P.cls] || '#ffd9a8', 0.8, { r0: 0.25, dur: 320, w: 0.08, gnd: 1, at: c.t });
}

/* ---------- drawing ---------- */
function easeOut(q) {
  return 1 - (1 - q) * (1 - q) * (1 - q);
}
// The lunge before a melee hit: a short wind-up, a snap forward peaking near FXC.lunge, an ease back.
function lungeK(p) {
  if (p < 0.18) return -0.1 * (p / 0.18);
  if (p < 0.4) {
    const q = (p - 0.18) / 0.22;
    return -0.1 + 0.5 * q * q;
  }
  const q = (p - 0.4) / 0.6;
  return 0.4 * (1 - q) * (1 - q);
}
// The lunge as an offset in tiles. A lunge started while another is still playing (spamming attacks)
// skips the wind-up and blends from where the last one left the figure, so it never snaps back.
function bumpVec(e, t) {
  const b = e._bump;
  if (!b) return null;
  const p = (t - b.t) / (b.fx != null ? 140 : 170);
  if (p >= 1) {
    e._bump = null;
    return null;
  }
  if (p < 0) return b.fx != null ? [b.fx, b.fy] : null;
  if (b.fx == null) {
    const a = lungeK(p);
    return [b.dx * a, b.dy * a];
  }
  // Blended: ease from the old offset into the thrust (peak at 40%), then ease back as usual.
  if (p < 0.4) {
    const q = p / 0.4,
      e = q * q * (3 - 2 * q);
    return [b.fx + (b.dx * 0.4 - b.fx) * e, b.fy + (b.dy * 0.4 - b.fy) * e];
  }
  const q = (p - 0.4) / 0.6,
    a = 0.4 * (1 - q) * (1 - q);
  return [b.dx * a, b.dy * a];
}
function startBump(e, dx, dy) {
  const t = fxT(),
    o = e._bump ? bumpVec(e, now()) : null;
  e._bump = { dx, dy, t };
  if (o) {
    e._bump.fx = o[0];
    e._bump.fy = o[1];
  }
}
// White flash after a hit: fully white for the first third, then fading.
function flashK(f, t) {
  if (!f) return 0;
  const q = (t - f) / 190;
  return q < 0 || q >= 1 ? 0 : q < 0.3 ? 1 : (1 - q) / 0.7;
}
// Knockback offset (tiles) and squash for a figure's current hit reaction.
function hitOff(e, t) {
  const h = e._hit;
  if (!h) return null;
  const q = (t - h.t) / 200;
  if (q >= 1) {
    e._hit = null;
    return null;
  }
  if (q < 0) return null;
  const k = (1 - q) * (1 - q),
    p = Math.min(1.6, h.p);
  return { x: h.dx * 0.15 * p * k, y: h.dy * 0.15 * p * k, sq: 0.2 * p * k };
}
function star(x, y, s, c) {
  const w = s * 0.2;
  cx.fillStyle = c;
  cx.beginPath();
  cx.moveTo(x, y - s);
  cx.lineTo(x + w, y - w);
  cx.lineTo(x + s, y);
  cx.lineTo(x + w, y + w);
  cx.lineTo(x, y + s);
  cx.lineTo(x - w, y + w);
  cx.lineTo(x - s, y);
  cx.lineTo(x - w, y - w);
  cx.closePath();
  cx.fill();
}
// Under the figures: floor rings and afterimages.
function juiceUnder(t, ox, oy) {
  FX.ring = FX.ring.filter(f => {
    if (!f.gnd) return true;
    return drawRing(f, t, ox, oy);
  });
  FX.ghost = FX.ghost.filter(g => {
    const q = (t - g.t) / 260;
    if (q >= 1) return false;
    if (q < 0) return true;
    spr(g.n, ox + g.x * TS, oy + g.y * TS, g.f, g.a * (1 - q), 0.35, 1);
    return true;
  });
}
function drawRing(f, t, ox, oy) {
  const q = (t - f.t) / f.dur;
  if (q >= 1) return false;
  if (q < 0) return true;
  const r = TS * (f.r0 + (f.r1 - f.r0) * easeOut(q)),
    x = ox + (f.x + 0.5) * TS,
    y = oy + (f.y + (f.gnd ? 0.86 : 0.5)) * TS;
  cx.save();
  cx.globalAlpha = (1 - q) * (f.gnd ? 0.8 : 0.9);
  cx.strokeStyle = f.c;
  cx.lineWidth = Math.max(1.5, TS * f.w * (1 - q * 0.7));
  cx.beginPath();
  cx.ellipse(x, y, Math.max(1, r), Math.max(1, f.gnd ? r * 0.4 : r), 0, 0, 6.3);
  cx.stroke();
  cx.restore();
  return true;
}
// Dying foes, drawn with the figures.
function juiceDead(t, ox, oy) {
  FX.dead = FX.dead.filter(d => {
    if (t - d.t0 > 1500) return false;
    const q = t - d.t;
    if (q >= (reduced ? 0 : 70)) return false;
    const px = ox + d.x * TS,
      py = oy + d.y * TS - d.lift * TS;
    if (q < 0) spr(d.n, px, py, d.f, 1, 0, d.sc);
    else spr(d.n, px, py, d.f, 1, 1, d.sc * (1 + 0.12 * (q / 70)));
    return true;
  });
}
// Over the figures: rings, spins, sparks, chains and zaps.
function juiceOver(t, ox, oy) {
  FX.ring = FX.ring.filter(f => (f.gnd ? true : drawRing(f, t, ox, oy)));
  FX.spin = FX.spin.filter(f => {
    const q = (t - f.t) / 240;
    if (q >= 1) return false;
    if (q < 0) return true;
    const x = ox + (f.x + 0.5) * TS,
      y = oy + (f.y + 0.5) * TS,
      a = -1.2 + q * 7.4,
      R0 = TS * (0.78 + 0.2 * q);
    cx.save();
    cx.lineCap = 'round';
    cx.globalAlpha = 1 - q * q;
    cx.strokeStyle = f.c;
    cx.lineWidth = Math.max(2, TS * 0.16 * (1 - q * 0.6));
    cx.beginPath();
    cx.arc(x, y, R0, a - 2.6, a);
    cx.stroke();
    cx.globalAlpha = (1 - q) * 0.7;
    cx.strokeStyle = '#ffffff';
    cx.lineWidth = Math.max(1, TS * 0.05);
    cx.beginPath();
    cx.arc(x, y, R0 * 0.82, a - 1.8, a);
    cx.stroke();
    cx.restore();
    return true;
  });
  FX.zap = FX.zap.filter(z => {
    const q = (t - z.t) / z.dur;
    if (q >= 1) return false;
    if (q < 0) return true;
    const x0 = ox + (z.x0 + 0.5) * TS,
      y0 = oy + (z.y0 + 0.5) * TS,
      x1 = ox + (z.x1 + 0.5) * TS,
      y1 = oy + (z.y1 + 0.5) * TS;
    cx.save();
    cx.lineCap = 'round';
    if (z.chain) {
      // The chain shoots out for the first half, then reels back in.
      const k = q < 0.5 ? q / 0.5 : 1 - (q - 0.5) / 0.5,
        ex = x0 + (x1 - x0) * k,
        ey = y0 + (y1 - y0) * k;
      cx.strokeStyle = 'rgba(20,14,26,.9)';
      cx.lineWidth = Math.max(3, TS * 0.12);
      cx.beginPath();
      cx.moveTo(x0, y0);
      cx.lineTo(ex, ey);
      cx.stroke();
      cx.strokeStyle = z.c;
      cx.lineWidth = Math.max(2, TS * 0.07);
      cx.setLineDash([Math.max(3, TS * 0.12), Math.max(2, TS * 0.07)]);
      cx.beginPath();
      cx.moveTo(x0, y0);
      cx.lineTo(ex, ey);
      cx.stroke();
      cx.setLineDash([]);
      cx.fillStyle = '#e9ecf2';
      cx.fillRect(ex - TS * 0.08, ey - TS * 0.08, TS * 0.16, TS * 0.16);
    } else {
      let s = z.seed + ((t / 40) | 0) * 977;
      const rnd = () => ((s = (s * 16807) % 2147483647) % 1000) / 1000,
        n = 6,
        nx = -(y1 - y0),
        ny = x1 - x0,
        L = Math.hypot(nx, ny) || 1;
      cx.globalAlpha = 1 - q;
      for (const [w, c] of [
        [Math.max(3, TS * 0.14), z.c],
        [Math.max(1, TS * 0.05), '#ffffff']
      ]) {
        cx.strokeStyle = c;
        cx.lineWidth = w;
        cx.beginPath();
        cx.moveTo(x0, y0);
        for (let i = 1; i < n; i++) {
          const k = i / n,
            j = (rnd() - 0.5) * TS * 0.5;
          cx.lineTo(x0 + (x1 - x0) * k + (nx / L) * j, y0 + (y1 - y0) * k + (ny / L) * j);
        }
        cx.lineTo(x1, y1);
        cx.stroke();
      }
    }
    cx.restore();
    return true;
  });
  FX.spark = FX.spark.filter(f => {
    const q = (t - f.t) / (f.big ? 210 : 150);
    if (q >= 1) return false;
    if (q < 0) return true;
    const x = ox + (f.x + 0.5) * TS,
      y = oy + (f.y + 0.45) * TS,
      g = q < 0.2 ? 1.15 : 1.15 - (q - 0.2) * 0.9,
      s = TS * (f.big ? 0.85 : 0.5) * g;
    cx.save();
    cx.translate(x, y);
    cx.rotate(f.a);
    cx.globalAlpha = 1 - q * q;
    star(0, 0, s, f.c);
    star(0, 0, s * 0.55, '#ffffff');
    if (f.big) {
      cx.globalAlpha = (1 - q) * 0.8;
      cx.strokeStyle = f.c;
      cx.lineWidth = Math.max(1.5, TS * 0.06);
      cx.beginPath();
      cx.arc(0, 0, TS * (0.3 + 0.5 * easeOut(q)), 0, 6.3);
      cx.stroke();
    }
    cx.restore();
    return true;
  });
}
// Queued shakes and the directional kick, as an offset for the view this frame.
function juiceView(t) {
  if (FX.shq.length)
    FX.shq = FX.shq.filter(s => {
      if (s.t > t) return true;
      FX.shake = Math.max(FX.shake, s.n);
      return false;
    });
  const k = FX.kick;
  if (!k || reduced) return [0, 0];
  const q = (t - k.t) / 130;
  if (q >= 1) {
    FX.kick = null;
    return [0, 0];
  }
  if (q < 0) return [0, 0];
  const o = k.n * (1 - q) * (1 - q);
  return [Math.round(k.dx * o), Math.round(k.dy * o)];
}

/* ---------- movement (7.6.1, 9.6) ----------
   Rules move a figure to its new tile at once; the picture glides there. A one-tile step glides evenly
   for a little longer (MOVE.over) than the time to the next one (stepGap, player/walk.js), so while you
   keep walking the figure never stands still between tiles: it settles into one even speed, a fifth of
   a tile behind. A step also hops, leans to alternate feet and squashes a touch on landing; the hero
   kicks up a little dust. The camera follows on a soft spring. This is the same for everyone: reduced
   motion turns off shaking, flashes and particles, never the glide. */
const MOVE = { over: 24, lone: 10, lag: 1.5, hop: 0.07, lean: 0.06 };
function moveFig(e, t) {
  if (e._dx === undefined) {
    e._dx = e.x;
    e._dy = e.y;
    e._mv = null;
    return;
  }
  if (e._hold) {
    if (t < e._hold && t > e._hold - 1500) return;
    e._hold = 0;
  }
  let m = e._mv;
  if (!m || m.tx !== e.x || m.ty !== e.y) {
    const dist = Math.hypot(e.x - e._dx, e.y - e._dy),
      step = m ? Math.max(Math.abs(e.x - m.tx), Math.abs(e.y - m.ty)) : dist <= 1.5 ? 1 : 9;
    if (dist < 0.01 || dist > 6) {
      e._dx = e.x;
      e._dy = e.y;
      e._mv = { tx: e.x, ty: e.y, t0: t, dur: 1, fx: e.x, fy: e.y, done: 1, foot: m ? m.foot : 0 };
      return;
    }
    const walk = step === 1,
      chained = !!(m && !m.done && walk),
      // On a diagonal the hero heads for the middle between the last tile and this one: those points lie
      // on one straight line. Only if no step follows does the glide go on to the tile (dur).
      diag = e === P && walk && m && stepDiag,
      mid = walk ? stepGap + (stepGap > STEP_MS ? MOVE.lone : MOVE.over) : 0,
      dur = walk ? mid + (diag ? stepGap : 0) : Math.min(220, 70 + 30 * dist),
      // Two steps of a diagonal are one stride.
      half = diag && m.half === 0 && chained ? 1 : diag ? 0 : null;
    // Keep the picture within MOVE.lag tiles of the tile it is heading for.
    let fx = e._dx,
      fy = e._dy;
    if (walk && dist > MOVE.lag) {
      fx = e.x + ((e._dx - e.x) * MOVE.lag) / dist;
      fy = e.y + ((e._dy - e.y) * MOVE.lag) / dist;
    }
    const foot = m ? (half ? m.foot : 1 - (m.foot || 0)) : 0,
      old = m,
      t0 = chained ? Math.max(t - 40, Math.min(t, e._mt)) : t;
    e._mv = m = {
      fx,
      fy,
      tx: e.x,
      ty: e.y,
      // Walking on, the new glide starts where the last frame left off, so no frame is lost between.
      t0,
      dur,
      mid: diag ? mid : 0,
      mx: diag ? (old.tx + e.x) / 2 : 0,
      my: diag ? (old.ty + e.y) / 2 : 0,
      half,
      // When this stride began and how long it lasts, for the hop and the walk frames.
      h0: half ? old.h0 : t0,
      hopT: walk ? stepGap * (diag ? 2 : 1) : dur,
      hop: walk ? 1 : 0,
      foot,
      amp: chained ? 0.6 : 1
    };
    if (e === P && walk && foot && !half && vis[I(e.x, e.y)]) dust(fx, fy);
  }
  e._mt = t;
  if (m.done) return;
  const p = Math.min(1, Math.max(0, (t - m.t0) / m.dur)),
    q = m.hop ? p : 1 - (1 - p) * (1 - p);
  if (m.mid) {
    const w = t - m.t0,
      two = w >= m.mid,
      k = two ? Math.min(1, (w - m.mid) / (m.dur - m.mid)) : Math.max(0, w / m.mid);
    e._dx = two ? m.mx + (m.tx - m.mx) * k : m.fx + (m.mx - m.fx) * k;
    e._dy = two ? m.my + (m.ty - m.my) * k : m.fy + (m.my - m.fy) * k;
  } else {
    e._dx = m.fx + (m.tx - m.fx) * q;
    e._dy = m.fy + (m.ty - m.fy) * q;
  }
  if (p >= 1) {
    m.done = 1;
    m.land = t;
  }
}
// Hop height (tiles), squash and lean for a figure's current step.
function stepPose(e, t) {
  const m = e._mv;
  if (!m || !m.hop) return null;
  if (!m.done) {
    const p = Math.min(1, Math.max(0, (t - m.h0) / m.hopT)),
      s = Math.sin(p * Math.PI);
    return { h: s * MOVE.hop * m.amp, sq: -0.05 * s * m.amp, rot: (m.foot ? 1 : -1) * MOVE.lean * s * m.amp };
  }
  const q = (t - m.land) / 90;
  if (q >= 1 || q < 0) return null;
  return { h: 0, sq: 0.1 * (1 - q) * m.amp, rot: 0 };
}
function dust(x, y) {
  const t = fxT();
  for (let i = 0; i < 2; i++)
    FX.parts.push({
      x: x + 0.5 + (RC() - 0.5) * 0.3,
      y: y + 0.9,
      vx: (RC() - 0.5) * 0.8,
      vy: -0.3 - RC() * 0.3,
      c: 'rgba(196,182,158,.55)',
      t,
      life: 260 + RC() * 120,
      g: 0,
      s: 0.07
    });
}
// The camera's position in tiles; it springs toward the hero. null snaps it on the next frame.
let camX = null,
  camY = null;
function camFollow(dt) {
  if (camX == null || Math.abs(camX - P._dx) > 6 || Math.abs(camY - P._dy) > 6) {
    camX = P._dx;
    camY = P._dy;
    return;
  }
  const k = 1 - Math.exp(-dt * 20);
  camX += (P._dx - camX) * k;
  camY += (P._dy - camY) * k;
}
