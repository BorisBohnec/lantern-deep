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
  // When the last slime to split has come apart: the foes' replies wait for it (endTurn).
  fxSplit = 0,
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
  fxSplit = 0;
  vStops.length = 0;
  vFast = 1;
  const r = performance.now();
  fxQuick = r - fxLastR < FXC.quick ? 1 : 0;
  fxLastR = r;
  fxFrom = null;
  hurrySlides();
}
// Runs f with the timeline ms further on, then puts it back: for blows that land side by side
// (each ally's bite) instead of one after another.
function aside(ms, f) {
  const t0 = fxT();
  beat(ms);
  f();
  fxCur = t0;
}
// A new floor (or a test) starts with no effects in flight and the clock running.
function fxClear() {
  for (const k of [
    'float',
    'parts',
    'proj',
    'slash',
    'shq',
    'spark',
    'ring',
    'spin',
    'ghost',
    'dead',
    'zap',
    'gone'
  ])
    FX[k] = [];
  FX.kick = FX.fog = null;
  if (P) P._push = null;
  vStops.length = 0;
  fxCur = fxSplit = 0;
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
  return inb(x, y) && (show[I(x, y)] || (P && x === P.x && y === P.y));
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
// o.k: strip frame to show, o.dur: how long, o.hold: stays solid, then breaks up at the end.
function ghost(name, x, y, flip, delay, a, o) {
  if (reduced || !onScreen(x, y)) return;
  // A cube figure's ghost looks the way the figure does.
  const n3 = name3d(plainName(name));
  if (HART[n3] && HART[n3].dirs) {
    const e = [P, ...RUN.mons, ...(RUN.allies || [])].find(e => e._hd != null && artName(e) === n3);
    name = n3;
    if (e) {
      flip = false;
      o = { ...o, k: ((o && o.k) || 0) + headView(HART[n3], e) };
    }
  }
  FX.ghost.push({ n: name, x, y, f: flip ? 1 : 0, t: fxT() + (delay || 0), a: a == null ? 0.55 : a, ...o });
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
// A chain from the hero to figure e: it flies out for out ms, then stays hooked in e while e is dragged
// (slideTo), or reels back in if e stays put. Part of the move, so reduced motion shows it too.
function chainFx(e, out) {
  FX.zap.push({ e, t: fxT(), out, dur: 2000, chain: 1, c: '#c9ccd6' });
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
// A slain foe: it holds its pose until the blow lands (finishing any drag or step first, moveFig), flashes white, then bursts into its pixels.
function shatter(m) {
  if (!show[I(m.x, m.y)]) return;
  const B = MON[m.t],
    sc = B && B.boss ? B.sc : isElite(m) ? 1.12 : 1,
    t = fxT(),
    t0 = now();
  const fig = artName(m),
    art = HART[fig] && heroArt(fig),
    k = art ? artFrame(m, t0) : 0;
  FX.dead.push({
    e: m,
    n: fig,
    k,
    x: m.x,
    y: m.y,
    f: !(art && HART[fig].dirs) && m.face < 0 ? 1 : 0,
    sc: figSc(fig, sc),
    t0,
    t,
    lift: sc > 1.2 && !art ? 0.18 : 0
  });
  if (reduced) return;
  const src = fxFrom || P,
    hx = src ? Math.sign(m.x - src.x) : 0,
    hy = src ? Math.sign(m.y - src.y) : 0;
  // u and v: where the piece was, in tiles from the middle of the tile.
  const piece = (u, v, c, s) =>
    FX.parts.push({
      x: m.x + 0.5 + u,
      y: m.y + 0.5 + v,
      vx: (u / sc) * 5 + hx * (1.2 + RC() * 1.6) + (RC() - 0.5) * 1.2,
      vy: (v / sc) * 3 - 2.2 - RC() * 1.8 + hy * 1.2,
      c,
      t: t + 70,
      life: 420 + RC() * 420,
      s
    });
  const px = art && artPixels(smallName(fig), k);
  if (px) {
    // Every other pixel each way is a piece two pixels wide, thinned out to about 70 (160 for a boss).
    const n = HART[smallName(fig)].fw,
      one = (HART[fig].size * figSc(fig, sc)) / n,
      at = [];
    for (let j = 0; j < n; j += 2)
      for (let i = 0; i < n; i += 2) if (px[(j * n + i) * 4 + 3]) at.push([i, j]);
    const keep = Math.min(1, (B && B.boss ? 160 : 70) / at.length);
    for (const [i, j] of at) {
      if (RC() > keep) continue;
      const o = (j * n + i) * 4;
      piece(
        (i + 1 - n / 2) * one * (m.face < 0 ? -1 : 1),
        0.4 - (n - j - 1) * one,
        `rgb(${px[o]},${px[o + 1]},${px[o + 2]})`,
        one * 2.4
      );
    }
    return;
  }
  const rows = SPR[m.t];
  if (!rows) return;
  const N = rows.length,
    keep = N > 8 ? 0.45 : 1,
    sz = (sc / (N + 2)) * 1.1;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < rows[j].length; i++) {
      const ch = rows[j][i];
      if (ch === '.' || RC() > keep) continue;
      const u = (i + 1.5) / (N + 2) - 0.5,
        v = (j + 1.5) / (N + 2) - 0.5;
      piece(u * sc, v * sc - (sc > 1.2 ? 0.18 : 0), PAL[ch] || '#fff', sz);
    }
}
// The small rune circle under the hero for every ability used, in the hero's colour.
const CAST_C = {
  knight: '#c9ccd6',
  rogue: '#71e3d6',
  pyro: '#ff9f5a',
  berserker: '#e5414f',
  necro: '#a8e070',
  tamer: '#7ee06a',
  dancer: '#ff4d6d'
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
    const q = (t - g.t) / (g.dur || 260);
    if (q >= 1) {
      if (g.hold)
        for (let i = 0; i < 22; i++)
          FX.parts.push({
            x: g.x + 0.2 + RC() * 0.6,
            y: g.y - 0.5 + RC() * 1.3,
            vx: (RC() - 0.5) * 5,
            vy: -1 - RC() * 2.5,
            t,
            life: 420 + RC() * 260,
            c: i % 3 ? '#a8f0ff' : '#ffffff'
          });
      return false;
    }
    if (q < 0) return true;
    if (g.hold) {
      spr(g.n, ox + g.x * TS, oy + g.y * TS, g.f, g.a, 0, 1, 0, 0, g.k);
      return true;
    }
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
    const px = ox + (q < 0 ? d.e._dx : d.x) * TS,
      py = oy + (q < 0 ? d.e._dy : d.y) * TS - d.lift * TS;
    if (q < 0) {
      d.k = artFrame(d.e, t);
      const s = statusOf(d.e, t),
        b = s && stBody(d.n, d.k, px, py, d.f, 1, d.sc);
      if (b) statusBack(s, b, t);
      spr(d.n, px, py, d.f, 1, 0, d.sc, 0, 0, d.k);
      if (b) statusFront(s, b, t);
    } else spr(d.n, px, py, d.f, 1, 1, d.sc * (1 + 0.12 * (q / 70)), 0, 0, d.k);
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
    if (z.chain) return drawChain(z, t, ox, oy);
    const x0 = ox + (z.x0 + 0.5) * TS,
      y0 = oy + (z.y0 + 0.5) * TS,
      x1 = ox + (z.x1 + 0.5) * TS,
      y1 = oy + (z.y1 + 0.5) * TS;
    cx.save();
    cx.lineCap = 'round';
    {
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
function drawChain(z, t, ox, oy) {
  const e = z.e,
    s = e._slide;
  // Out, hooked in while the foe is dragged, then gone; or back in if it was not dragged.
  if (s && s.on) z.on = 1;
  else if (z.on) return false;
  let k = 1;
  if (!z.on) {
    const u = (t - z.t) / z.out;
    k = u < 1 ? u : s ? 1 : 2 - u;
    if (k <= 0) return false;
  }
  let x0 = P._dx,
    y0 = P._dy,
    dx = e._dx - x0,
    dy = e._dy - y0;
  const L = Math.hypot(dx, dy) || 1;
  // It starts at the hero's hand and ends in the foe's body.
  x0 = ox + (x0 + 0.5 + (dx / L) * 0.35) * TS;
  y0 = oy + (y0 + 0.5 + (dy / L) * 0.35) * TS;
  const ex = x0 + (dx / L) * Math.max(0, L - 0.55) * k * TS,
    ey = y0 + (dy / L) * Math.max(0, L - 0.55) * k * TS;
  cx.save();
  cx.lineCap = 'round';
  cx.beginPath();
  cx.moveTo(x0, y0);
  cx.lineTo(ex, ey);
  cx.strokeStyle = 'rgba(20,14,26,.9)';
  cx.lineWidth = Math.max(3, TS * 0.12);
  cx.stroke();
  cx.strokeStyle = z.c;
  cx.lineWidth = Math.max(2, TS * 0.07);
  cx.setLineDash([Math.max(3, TS * 0.12), Math.max(2, TS * 0.07)]);
  cx.stroke();
  cx.setLineDash([]);
  cx.fillStyle = '#e9ecf2';
  cx.fillRect(ex - TS * 0.08, ey - TS * 0.08, TS * 0.16, TS * 0.16);
  cx.restore();
  return true;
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
   Rules move a figure to its new tile at once; the picture glides there. A one-tile step glides
   until the next one may come (stepGap, player/walk.js) and covers more of the way at its start (MOVE.head),
   so the figure moves in the frame after the press and trails by one step at the most. MOVE.over keeps it
   moving if the next step is a frame late.
   A step also hops, leans to alternate feet and squashes a touch on landing; the hero
   kicks up a little dust. The camera follows on a soft spring. This is the same for everyone: reduced
   motion turns off shaking, flashes and particles, never the glide. */
const MOVE = { head: 0.25, over: 12, lag: 1.1, hop: 0.07, lean: 0.06 };
// Pulls, charges and pounces: call it once the rules have moved e. The picture stays at (or finishes
// walking to) the old tile (x0, y0) until t, then takes dur ms to the new one. Beat the timeline on by
// the same dur, so the blow lands as the figure arrives. A new player action hurries it along.
function slideTo(e, x0, y0, t, dur, drag) {
  if (e._dx === undefined) {
    e._dx = x0;
    e._dy = y0;
  }
  e._slide = { x0, y0, x: e.x, y: e.y, t, dur, drag: drag ? 1 : 0 };
}
function hurrySlides() {
  if (!RUN || !P) return;
  const t = now();
  for (const e of [P, ...(RUN.mons || []), ...(RUN.allies || []), ...FX.dead.map(d => d.e)]) {
    const s = e._slide;
    if (!s) continue;
    s.dur = Math.min(FXC.lunge, s.on ? s.t + s.dur - t : s.dur);
    s.t = t;
    s.on = 0;
  }
}
// The slide's place now. False once it is over, or when something else has moved the figure since.
function slideFig(e, t) {
  const s = e._slide;
  if (e.x !== s.x || e.y !== s.y) {
    e._slide = null;
    return false;
  }
  if (t < s.t) return false;
  if (!s.on) {
    s.on = 1;
    s.fx = e._dx;
    s.fy = e._dy;
  }
  const p = s.dur > 0 ? Math.min(1, (t - s.t) / s.dur) : 1,
    q = 0.5 * p + 0.5 * p * p * (3 - 2 * p),
    was = Math.floor(Math.hypot(e._dx - s.fx, e._dy - s.fy) * 2);
  if (s.pts) {
    // Through several places on the way, the same time for each.
    const k = Math.min(s.pts.length - 1, Math.floor(p * s.pts.length)),
      a = k ? s.pts[k - 1] : { x: s.fx, y: s.fy },
      b = s.pts[k],
      u = p * s.pts.length - k;
    e._dx = a.x + (b.x - a.x) * u;
    e._dy = a.y + (b.y - a.y) * u;
  } else {
    e._dx = s.fx + (s.x - s.fx) * q;
    e._dy = s.fy + (s.y - s.fy) * q;
  }
  // A dragged foe scrapes up dust every half tile.
  if (s.drag && !reduced && Math.floor(Math.hypot(e._dx - s.fx, e._dy - s.fy) * 2) > was)
    dust(e._dx, e._dy, t);
  e._mv = { tx: s.x, ty: s.y, t0: t, dur: 1, fx: s.x, fy: s.y, done: 1, foot: 0 };
  e._mt = t;
  if (p >= 1) e._slide = null;
  return true;
}
function wayOf(old, at, on) {
  const sx = Math.sign(at.x - (old ? old.tx : at.x)),
    sy = Math.sign(at.y - (old ? old.ty : at.y)),
    corner = on && ((sx && old.sy && !old.sx) || (sy && old.sx && !old.sy));
  return { sx, sy, vx: sx + (corner ? old.sx : 0), vy: sy + (corner ? old.sy : 0) };
}
function moveFig(e, t) {
  if (e === P && e._push && pushFig(t)) return;
  if (e._slide && slideFig(e, t)) return;
  // Waiting to be dragged: still at the old tile, as far as the picture goes.
  const at = e._slide ? { x: e._slide.x0, y: e._slide.y0 } : e;
  if (e._dx === undefined) {
    e._dx = at.x;
    e._dy = at.y;
    e._mv = null;
    return;
  }
  if (e._hold) {
    if (t < e._hold && t > e._hold - 1500) return;
    e._hold = 0;
  }
  let m = e._mv;
  if (!m || m.tx !== at.x || m.ty !== at.y) {
    const dist = Math.hypot(at.x - e._dx, at.y - e._dy),
      step = m ? Math.max(Math.abs(at.x - m.tx), Math.abs(at.y - m.ty)) : dist <= 1.5 ? 1 : 9;
    if (dist < 0.01 || dist > 6) {
      e._dx = at.x;
      e._dy = at.y;
      e._mv = { tx: at.x, ty: at.y, t0: t, dur: 1, fx: at.x, fy: at.y, done: 1, foot: m ? m.foot : 0 };
      return;
    }
    const walk = step === 1,
      chained = !!(m && !m.done && walk),
      // On a diagonal the hero heads for the middle between the last tile and this one: those points lie
      // on one straight line. Only if no step follows does the glide go on to the tile (dur).
      diag = e === P && walk && m && stepDiag,
      dur = walk ? stepGap * (diag ? 2 : 1) + (stepLone ? 0 : MOVE.over) : Math.min(220, 70 + 30 * dist),
      // Two steps of a diagonal are one stride.
      half = diag && m.half === 0 && chained ? 1 : diag ? 0 : null;
    // Keep the picture within MOVE.lag tiles of the tile it is heading for.
    let fx = e._dx,
      fy = e._dy;
    if (walk && dist > MOVE.lag) {
      fx = at.x + ((e._dx - at.x) * MOVE.lag) / dist;
      fy = at.y + ((e._dy - at.y) * MOVE.lag) / dist;
    }
    const foot = m ? (half ? m.foot : 1 - (m.foot || 0)) : 0,
      old = m,
      t0 = chained ? Math.max(t - 40, Math.min(t, e._mt)) : t;
    e._mv = m = {
      fx,
      fy,
      tx: at.x,
      ty: at.y,
      // Walking on, the new glide starts where the last frame left off, so no frame is lost between.
      t0,
      dur,
      mid: diag ? stepGap : 0,
      mx: diag ? (old.tx + at.x) / 2 : 0,
      my: diag ? (old.ty + at.y) / 2 : 0,
      half,
      // When this stride began and how long it lasts, for the hop and the walk frames.
      h0: half ? old.h0 : t0,
      hopT: walk ? stepGap * (diag ? 2 : 1) : dur,
      hop: walk ? 1 : 0,
      // The way of this step, with the one before it on a diagonal (heading.js).
      ...wayOf(old, at, chained && walk),
      foot,
      amp: chained ? 0.6 : 1,
      // Speed lost over the glide: from standing it ends at rest, in a run it nearly keeps its speed.
      head: chained ? MOVE.head : 1
    };
    if (e === P && walk && foot && !half && show[I(e.x, e.y)]) dust(fx, fy);
  }
  e._mt = t;
  if (m.done) return;
  const p = Math.min(1, Math.max(0, (t - m.t0) / m.dur)),
    q = p * (1 + m.head * (1 - p));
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
function dust(x, y, at) {
  const t = at || fxT();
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
