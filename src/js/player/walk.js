/* ---------- finding the way ---------- */
function pathTo(tx, ty, risk, flat) {
  const iceOn = !flat && !essB('frostfang') && fstyle.indexOf(10) >= 0;
  const hall = iceOn && iceHall(tx, ty);
  const N = MW * MH,
    dist = new Int32Array(N).fill(1e9),
    prev = new Int32Array(N).fill(-1),
    s0 = I(P.x, P.y),
    g = I(tx, ty);
  if (!inb(tx, ty)) return null;
  dist[s0] = 0;
  prev[s0] = s0;
  const hp = [[0, s0]];
  const push = (c, i) => {
    hp.push([c, i]);
    let k = hp.length - 1;
    while (k > 0) {
      const q = (k - 1) >> 1;
      if (hp[q][0] <= hp[k][0]) break;
      [hp[q], hp[k]] = [hp[k], hp[q]];
      k = q;
    }
  };
  const pop = () => {
    const top = hp[0],
      l = hp.pop();
    if (hp.length) {
      hp[0] = l;
      let k = 0;
      for (;;) {
        const a = 2 * k + 1,
          b = a + 1;
        let m = k;
        if (a < hp.length && hp[a][0] < hp[m][0]) m = a;
        if (b < hp.length && hp[b][0] < hp[m][0]) m = b;
        if (m === k) break;
        [hp[m], hp[k]] = [hp[k], hp[m]];
        k = m;
      }
    }
    return top;
  };
  const warned = new Set(RUN.warn.map(w => I(w.x, w.y)));
  while (hp.length) {
    const [c, i] = pop();
    if (c > dist[i]) continue;
    if (i === g) break;
    const x = i % MW,
      y = (i - x) / MW;
    for (const [dx, dy] of DIRS) {
      const nx = x + dx,
        ny = y + dy;
      if (!inb(nx, ny)) continue;
      let j = I(nx, ny);
      if (!seen[j] || solid(j)) continue;
      if (hall && i !== s0 && fstyle[j] === 10) continue;
      let w = 1;
      if (j !== g) {
        if (blockAt(nx, ny) || (tiles[j] === 3 && !risk)) continue;
        const tr = trapAt(nx, ny);
        if (tr && tr.seen && !tr.own) w += risk ? 10 : 30;
        if (warned.has(j) || fuseHurts(nx, ny)) w += 6;
        // Go around a monster you can see where there is room.
        if (show[j] && monAt(nx, ny)) w += 12;
        if (fstyle[j] === 5) w += 1;
        if (fstyle[j] === 9) w += 3;
        if (fstyle[j] === 11) w += 8;
        if (RUN.hell === 5 && tiles[j] === 4) w += 10;
        if (tiles[j] === 3) w += 40;
      }
      if (iceOn && j !== g && fstyle[j] === 10 && !itemAt(nx, ny)) {
        let cx2 = nx,
          cy2 = ny,
          k = 0;
        while (k < 8 && fstyle[I(cx2, cy2)] === 10) {
          const sx = cx2 + dx,
            sy = cy2 + dy;
          if (!inb(sx, sy)) break;
          const q = I(sx, sy);
          if (solid(q) || tiles[q] === 3 || tiles[q] === 4 || blockAt(sx, sy) || !seen[q]) break;
          cx2 = sx;
          cy2 = sy;
          k++;
          if (q === g || trapAt(sx, sy) || itemAt(sx, sy)) break;
        }
        if (k) {
          j = I(cx2, cy2);
          w += k;
        }
      }
      const nc = c + w;
      if (nc < dist[j]) {
        dist[j] = nc;
        prev[j] = i;
        push(nc, j);
      }
    }
  }
  if (prev[g] < 0) {
    if (hall) return null;
    if (iceOn) return pathTo(tx, ty, risk, 1);
    return risk ? null : pathTo(tx, ty, 1, flat);
  }
  const out = [];
  for (let i = g; i !== s0; i = prev[i]) {
    const p = prev[i];
    out.push([
      Math.sign((i % MW) - (p % MW)),
      Math.sign(Math.floor(i / MW) - Math.floor(p / MW)),
      i % MW,
      Math.floor(i / MW)
    ]);
  }
  return out.reverse();
}
// The tile you can walk to that lies nearest to (tx, ty), for clicks on a wall. Only tiles you have
// seen count, and it must be nearer than where you stand. null if there is none.
function nearTile(tx, ty) {
  const away = (x, y) => (x - tx) * (x - tx) + (y - ty) * (y - ty),
    done = new Set([I(P.x, P.y)]),
    q = [[P.x, P.y]];
  let best = null,
    bd = away(P.x, P.y);
  for (let k = 0; k < q.length; k++)
    for (const [dx, dy] of DIRS) {
      const x = q[k][0] + dx,
        y = q[k][1] + dy,
        i = I(x, y);
      if (!inb(x, y) || done.has(i)) continue;
      done.add(i);
      if (!seen[i] || solid(i) || tiles[i] === 3 || blockAt(x, y)) continue;
      const tr = trapAt(x, y);
      if (tr && tr.seen && !tr.own) continue;
      q.push([x, y]);
      if (away(x, y) < bd) {
        bd = away(x, y);
        best = { x, y };
      }
    }
  return best;
}
/* ---------- walking ----------
   Keys, clicks, the held mouse button and the touch pad all walk through here, at one pace that is the
   same on every device: it starts slow and speeds up over the first tiles (RAMP) to STEP_MS a tile. It never comes from the keyboard's own repeat rate, the frame
   rate or a setting. A new press acts at once, or as soon as the step before it is done, so mashing is
   never faster than holding. A held key takes its second step after FIRST_MS, so a tap is one step.
   Stopping, striking or turning back starts the speed afresh; a corner costs some of it. Only the pace is slow:
   a step counts the moment you press, and a blow never waits for the glide before it.

   go is the walk under way:
     fresh   a press not carried out yet. It may do anything act() does: strike, open, step on a trap.
     held    directions held down, newest first. Two at right angles take turns, which walks a
             diagonal; one that is against a wall lets the other run and joins in when its way opens.
     prev    the direction of the last step.
     t       the tile a click walks to (goal: the nearest one in reach, if that is a wall); follow: the mouse is still down.
     foe     the monster the mouse was pressed on. Only that one is struck by holding the button.
   Every step that is not fresh is careful (stepOk): it never strikes, and never enters a marked tile, a
   known trap, lava or thorns. watchOut() ends the walk when something happens that you should see.
   cancelWalk() ends any walk, and what is held stays dead until it is pressed again.

   Diagonals: a turn is still one tile up, down, left or right, for you and for monsters. On a diagonal
   the steps alternate at DIAG_MS each, so you cross the screen about as fast as in a straight line, and
   the picture glides straight through the middle of the stairs (stepDiag, moveFig in render/juice.js).
   Two keys pressed within CHORD_MS of each other count as one press: a tap is one diagonal tile. */
const STEP_MS = 100,
  RAMP = [170, 145, 125, 110],
  BLOW_MS = 110,
  FIRST_MS = 160,
  STRIKE_MS = 150,
  WAIT_MS = 180,
  // A new press never waits longer than this after the step before it, however slow that one was.
  PRESS_MS = 100,
  DIAG_MS = 75,
  CHORD_MS = 70;
let go = null,
  goT = 0,
  paceAt = 0,
  // When the last plain step was taken; 0 after anything else.
  wentAt = 0,
  againAt = 0,
  stepGap = STEP_MS,
  stepDiag = 0,
  // Steps taken in one go, for the speed; stepLone: this one starts from standing.
  ran = 0,
  stepLone = 1,
  blowAt = 0,
  mouse = null,
  shy = null,
  // Counts the walks that were cut short, so the mouse knows not to pick one up again.
  cuts = 0;
function endGo() {
  go = null;
  clearTimeout(goT);
}
function cancelWalk() {
  cuts++;
  mouse = null;
  endGo();
}
// What you know when a walk begins; anything new after that stops it.
function newGo(o) {
  mouse = null;
  endGo();
  go = Object.assign({ held: [], known: new Map(), near: new Set() }, o);
  for (const m of foesSeen()) {
    go.known.set(m, !!m.awake);
    if (man(m, P) === 1) go.near.add(m);
  }
  return go;
}
const foesSeen = () => RUN.mons.filter(m => !m.dead && !m.subdued && m.st !== 'statue' && vis[I(m.x, m.y)]);
const across = (a, b) => !!a && !!b && !!(a[0] ? b[1] : a[1] && b[0]);
const canWalk = () => !!(RUN && RUN.active && !modal && !P.dead && !aim);
function goSoon() {
  clearTimeout(goT);
  if (!go) return;
  let at = paceAt;
  if (go.fresh) {
    // Just killed what stood there: a key still being mashed must not carry you into its place.
    const s = shy;
    if (monAt(P.x + go.fresh[0], P.y + go.fresh[1])) at = Math.min(at, blowAt);
    if (s && s.i === I(P.x + go.fresh[0], P.y + go.fresh[1])) at = Math.max(at, s.until);
    else if (wentAt) at = Math.min(at, wentAt + PRESS_MS);
  } else if (go.last && go.held[0] === go.last) at = Math.max(at, againAt);
  const ms = at - performance.now();
  if (ms > 1) goT = setTimeout(goStep, ms);
  else goStep();
}
// A key or pad arrow went down. d: [dx, dy], or [0, 0] to wait.
function pressDir(d) {
  if (!canWalk()) return;
  if (!go || go.t) newGo({});
  go.held = [d, ...go.held.filter(h => h !== d)];
  if (go.last && go.prev === go.last && across(d, go.prev) && performance.now() - go.at < CHORD_MS) {
    go.chord = 1;
    paceAt = 0;
  }
  go.fresh = d;
  goSoon();
}
function releaseDir(d) {
  if (!go || go.held.indexOf(d) < 0) return;
  go.held = go.held.filter(h => h !== d);
  if (go.fresh === d) {
    const s = shy;
    if (s && s.i === I(P.x + d[0], P.y + d[1]) && s.until > performance.now()) go.fresh = null;
  }
  goSoon();
}
// One press with nothing held: the side pad's buttons, a click on the next tile.
function tapDir(d) {
  pressDir(d);
  releaseDir(d);
}
// Walk to a tile (a click or tap on the map).
function walkTo(x, y) {
  // Only to tiles you have seen: a click into the fog does nothing and gives nothing away.
  if (!canWalk() || !inb(x, y) || !seen[I(x, y)]) return;
  newGo({ t: { x, y }, foe: show[I(x, y)] ? monAt(x, y) : null, first: 1 });
  if (man({ x, y }, P) === 1) {
    const i = I(x, y);
    if (shy && shy.i === i && shy.until > performance.now()) {
      cancelWalk();
      return;
    }
    go.fresh = [x - P.x, y - P.y];
  }
  goSoon();
}
// May a walk take this step by itself? 1 yes, 0 a wall, -1 no: stop here.
function stepOk(dx, dy) {
  const x = P.x + dx,
    y = P.y + dy,
    i = I(x, y),
    law = lawNow();
  // Walking on by itself never breaks the King's law; a fresh press still can.
  if (!dx && !dy) return (tiles[i] === 2 && canDescend()) || (law && lawForbids(law, x, y)) ? -1 : 1;
  if (!inb(x, y) || solid(i)) return 0;
  if (law && lawForbids(law, x, y)) return -1;
  // Nor does it look into the Warden's gaze.
  if (gazeForbids(dx, dy)) return -1;
  if (monAt(x, y)) return -1;
  const at = go.t && go.t.x === x && go.t.y === y,
    here = I(P.x, P.y),
    o = itemAt(x, y);
  if (isBlock(o)) {
    if (o.k !== 'crate' && o.k !== 'keg' && o.k !== 'boulder') return 1;
    const bx = x + dx,
      by = y + dy;
    return inb(bx, by) && !solid(I(bx, by)) && !occupied(bx, by) && !isBlock(itemAt(bx, by)) ? 1 : -1;
  }
  if (RUN.warn.some(w => w.x === x && w.y === y) || fuseHurts(x, y)) return -1;
  if (at) return 1;
  if (tiles[i] === 3 && tiles[here] !== 3 && !fireproof()) return -1;
  if (fstyle[i] === 11 && fstyle[here] !== 11) return -1;
  const tr = trapAt(x, y);
  return tr && tr.seen && !tr.own ? -1 : 1;
}
// The next step, or null when the walk is over.
function goNext() {
  const g = go;
  if (g.fresh) return g.fresh;
  if (!g.t) {
    // Of two directions at right angles, the one the last step did not take goes next.
    const a = g.held[0],
      b = g.held.find(h => across(h, a)),
      order = b && across(b, g.prev) ? [b, ...g.held.filter(h => h !== b)] : g.held;
    g.stay = 0;
    for (const h of order) {
      const ok = stepOk(h[0], h[1]);
      if (ok) return ok > 0 ? h : null;
    }
    // Walls all round. The keys stay live.
    g.stay = 1;
    return null;
  }
  if (g.follow && mouse && (mouse.moved || (g.t.x === P.x && g.t.y === P.y) || g.idle)) {
    const t = mouseTile();
    if (mouse.moved) g.foe = inb(t.x, t.y) && show[I(t.x, t.y)] ? monAt(t.x, t.y) : null;
    mouse.moved = 0;
    if (t.x !== g.t.x || t.y !== g.t.y) g.goal = null;
    g.t = t;
    g.len = null;
  }
  const { x, y } = g.t;
  if (x === P.x && y === P.y) return null;
  if (!inb(x, y) || !seen[I(x, y)]) return null;
  let p = null;
  if (!solid(I(x, y))) p = pathTo(x, y);
  else {
    if (!g.goal) g.goal = nearTile(x, y);
    p = g.goal && pathTo(g.goal.x, g.goal.y);
  }
  if (!p || !p.length) return null;
  // The way there closed and the new one is a long detour: ask again instead of marching off.
  if (g.len != null && p.length > g.len + 8) return null;
  g.len = p.length;
  const d = g.first ? [p[0][0], p[0][1]] : zigzag(p, g);
  if (g.first) return monAt(P.x + d[0], P.y + d[1]) ? null : d;
  if (g.follow && g.foe && !g.foe.dead && monAt(P.x + d[0], P.y + d[1]) === g.foe) return d;
  return stepOk(d[0], d[1]) > 0 ? d : null;
}
// The first step of path p, taking turns between its two directions where the floor is open, so a click
// walks a diagonal too. The way stays as short as it was.
const plain = (x, y) => {
  const i = I(x, y),
    tr = trapAt(x, y);
  return (
    inb(x, y) &&
    seen[i] &&
    tiles[i] === 1 &&
    [5, 9, 10, 11].indexOf(fstyle[i]) < 0 &&
    !blockAt(x, y) &&
    !(tr && tr.seen) &&
    !(show[i] && monAt(x, y)) &&
    !RUN.warn.some(w => w.x === x && w.y === y) &&
    !fuseHurts(x, y)
  );
};
function zigzag(p, g) {
  const d = [p[0][0], p[0][1]],
    k = p.findIndex(q => across(q, d));
  g.zig = 0;
  if (k < 0) return d;
  const o = [p[k][0], p[k][1]];
  for (let i = 0; i < k; i++) if (!plain(P.x + o[0] + i * d[0], P.y + o[1] + i * d[1])) return d;
  if (!plain(P.x + d[0], P.y + d[1])) return d;
  g.zig = 1;
  return across(o, g.prev) ? o : d;
}
function goStep() {
  const g = go;
  if (!g) return;
  if (!canWalk()) {
    cancelWalk();
    return;
  }
  const fresh = !!g.fresh,
    d = goNext();
  if (!d) {
    // Mouse held with nowhere to go: stand ready until it points somewhere else.
    if (g.follow && mouse && !g.foe) {
      g.idle = 1;
      goT = setTimeout(goStep, 50);
    } else if (g.t || !g.held.length || !g.stay) endGo();
    return;
  }
  g.fresh = null;
  g.idle = 0;
  g.first = 0;
  const chord = g.chord,
    pair = !g.t && !chord && g.held.some(h => across(h, d));
  g.chord = 0;
  g.last = fresh && !pair ? d : null;
  const x0 = P.x,
    y0 = P.y,
    t0 = RUN.turn,
    wait = !d[0] && !d[1],
    m = wait ? null : monAt(x0 + d[0], y0 + d[1]),
    now0 = performance.now(),
    // Steps keep to the beat when a slow computer is late for one: the next comes sooner to make up.
    beat0 = now0 - paceAt < STEP_MS ? Math.min(paceAt, now0) : now0;
  stepDiag = across(d, g.prev) && !chord && (g.t ? g.zig && !fresh : pair) ? 1 : 0;
  if (
    wait ||
    m ||
    (!chord && now0 - paceAt > 90) ||
    (g.prev && !wait && d[0] === -g.prev[0] && d[1] === -g.prev[1])
  )
    ran = 0;
  else if (across(d, g.prev) && !stepDiag && !chord) ran = Math.max(0, ran - 2);
  stepLone = ran ? 0 : 1;
  // Pushing has its own, slower pace (render/hands.js).
  const heavy = !wait && !m && pushing(itemAt(x0 + d[0], y0 + d[1]));
  const gap = heavy ? PUSH.ms : (RAMP[ran] ?? STEP_MS);
  stepGap = stepDiag ? (gap * DIAG_MS) / STEP_MS : g.last && g.held[0] === d ? Math.max(FIRST_MS, gap) : gap;
  g.at = now0;
  g.fight = m && g.t;
  RUN.pulled = 0;
  if (wait) waitOrDescend();
  else act(d[0], d[1]);
  // A slide or a long push takes its picture longer to play.
  const far = Math.max(Math.abs(P.x - x0), Math.abs(P.y - y0)),
    ms =
      heavy && far
        ? PUSH.ms + (P._push ? P._push.lead : 0)
        : m
          ? STRIKE_MS
          : wait && !fresh
            ? WAIT_MS
            : far > 1
              ? Math.min(220, 70 + 30 * far)
              : stepDiag
                ? stepGap
                : gap;
  paceAt = Math.max(beat0 + ms, now0 + ms * 0.6);
  blowAt = now0 + BLOW_MS;
  ran = far && !m ? ran + 1 : 0;
  wentAt = far === 1 && !m && !heavy ? now0 : 0;
  againAt = beat0 + Math.max(ms, wait ? WAIT_MS : FIRST_MS);
  shy = null;
  if (m) {
    if (m.dead) shy = { i: I(x0 + d[0], y0 + d[1]), until: now0 + 260 };
    // One press, one blow. Only the mouse, held on its target, strikes again.
    if (m.dead || !g.t) {
      if (go === g) cancelWalk();
    } else if (go === g) paceAt = beat0 + 230;
  }
  g.prev = far && !m ? d : null;
  if (go !== g) return;
  if (!canWalk()) {
    cancelWalk();
    return;
  }
  if (watchOut(g, m)) {
    cancelWalk();
    return;
  }
  // Nothing moved: an object was used, or the way is shut. Mud holds you for one step only.
  if (P.x === x0 && P.y === y0 && !m && !RUN.pulled && !(wait && RUN.turn > t0)) {
    if (RUN.turn === t0) {
      paceAt = now0;
      g.last = null;
    }
    // A key held against a wall stays live (goNext); an object is used once.
    if (g.t ? !g.follow : RUN.turn > t0 || stepOk(d[0], d[1])) {
      endGo();
      return;
    }
  }
  goSoon();
}
// Something you should see before the next step: a new monster, one that woke or reached you, or a
// marked tile under your feet. Being hit ends the walk too (hurtP).
function watchOut(g, m) {
  let stop = 0;
  for (const e of foesSeen()) {
    if (!g.known.has(e)) {
      stop = 1;
      ringIn(e.x, e.y, '#ffd166', 1.3);
    } else if (e !== m && e.awake && g.known.get(e) === false) stop = 1;
    g.known.set(e, !!e.awake);
    if (e.awake && !e.stun && man(e, P) === 1 && !g.near.has(e)) {
      g.near.add(e);
      if (!m) stop = 1;
    }
  }
  return stop || RUN.warn.some(w => w.x === P.x && w.y === P.y) || fuseHurts(P.x, P.y);
}
// You were hit. Holding the mouse on a foe keeps up the fight, unless your health runs low.
function hitStopsWalk() {
  if (go && !(go.fight && P.hp > P.mhp * 0.35)) cancelWalk();
}
