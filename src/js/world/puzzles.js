/* ---------- puzzle rooms of 13.6: lanterns, a light beam, ice, one-step slabs, lying chests ---------- */
// genFloor keeps one or two big rooms free on floors 2 to 9 (r.theme 'pz') and fills them through placePuzzle. Each maker
// gets the room and genFloor's helpers, checks that its puzzle can be solved, and returns false if the room does not suit
// it. The older four (runes, boulder, plates, island) are still made in genFloor and take their turn in the same rooms.
const PZ_RELIC = 0.15; // chance of a relic in place of the chest in the five new rooms
const PZ_OLD = ['runes', 'boulder', 'plates', 'island'];
// The kinds this run has shown least come first.
function placePuzzle(r, kit, old) {
  const n = (RUN.pzN = RUN.pzN || {}),
    ks = shuffle([...PZ_OLD, ...Object.keys(PZ_MAKE)]).sort((a, b) => (n[a] | 0) - (n[b] | 0));
  for (const k of ks)
    if (PZ_MAKE[k] ? PZ_MAKE[k](r, kit) : old(r, k)) {
      n[k] = (n[k] | 0) + 1;
      return true;
    }
  return false;
}
const pzAdd = (k, r, o) => {
  const sp = Object.assign({ k, id: RUN.special.length + 1, x: r.x, y: r.y, w: r.w, h: r.h, done: 0 }, o);
  RUN.special.push(sp);
  return sp;
};
const pzRoom = (r, n) => RUN.rooms.push({ x: r.x, y: r.y, w: r.w, h: r.h, n, seen: 0 });
const pzIn = (r, x, y) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h;
// The barred corner for the prize, and which tiles are free for the puzzle itself.
function pzCorner(r, kit) {
  const v = kit.vaultCorner(r);
  if (!v) return null;
  const no = new Set([I(v.cx, v.cy), ...v.bars]);
  return {
    v,
    no,
    ok: (x, y) =>
      pzIn(r, x, y) && tiles[I(x, y)] === 1 && !no.has(I(x, y)) && !itemAt(x, y) && !kit.nearDoor(r, x, y)
  };
}
// Do these blocking things leave the rest of the floor in reach, and can you walk up to each of them?
function pzOpen(r, kit, c, list) {
  const b = new Set(list.map(q => I(q.x, q.y))),
    all = new Set([...c.v.bars, ...b]);
  if (kit.reachN(new Set()) - kit.reachN(all) !== c.v.bars.length + 1 + b.size) return false;
  return list.every(q =>
    DIRS.some(([dx, dy]) => {
      const i = I(q.x + dx, q.y + dy);
      return tiles[i] === 1 && !b.has(i) && !c.no.has(i);
    })
  );
}
const spById = id => (RUN.special || []).find(q => q.id === id);
const bits = n => {
  let c = 0;
  for (; n; n &= n - 1) c++;
  return c;
};

// Lantern row: touching one turns it and the ones right beside it on or off.
function makeLamps(r, kit) {
  const c = pzCorner(r, kit);
  if (!c) return false;
  const rows = [];
  for (const n of RUN.floor >= 6 ? [5, 4] : [4])
    for (const [dx, dy] of [
      [1, 0],
      [0, 1]
    ])
      for (let y = r.y + 1; y < r.y + r.h - 1; y++)
        for (let x = r.x + 1; x < r.x + r.w - 1; x++) {
          const q = Array.from({ length: n }, (_, k) => ({ x: x + dx * k, y: y + dy * k }));
          if (q.every(p => c.ok(p.x, p.y))) rows.push(q);
        }
  const row = shuffle(rows).find(q => pzOpen(r, kit, c, q));
  if (!row) return false;
  const n = row.length,
    full = (1 << n) - 1,
    turn = (s, k) => s ^ (((1 << k) | (1 << (k + 1)) | (k ? 1 << (k - 1) : 0)) & full);
  // How many touches each state needs: start from one that takes 2 or more.
  const far = { [full]: 0 },
    q = [full];
  for (let h = 0; h < q.length; h++)
    for (let k = 0; k < n; k++) {
      const s = turn(q[h], k);
      if (far[s] == null) {
        far[s] = far[q[h]] + 1;
        q.push(s);
      }
    }
  const s0 = pick(q.filter(s => far[s] >= 2));
  kit.sealIt(r, c.v, 0, PZ_RELIC);
  const sp = pzAdd('lamps', r, { bars: c.v.bars, cx: c.v.cx, cy: c.v.cy });
  row.forEach((p, k) => RUN.items.push({ k: 'lamp', x: p.x, y: p.y, sp: sp.id, li: k, on: (s0 >> k) & 1, fixed: 1 }));
  pzRoom(r, 'a lantern room. Touch a lantern and it changes together with the ones right beside it. Light them all');
  return true;
}
function touchLamp(o, dx, dy) {
  bump(P, dx, dy);
  const sp = spById(o.sp);
  if (!sp || sp.done) {
    log('The lanterns burn steadily.', 'info');
    return;
  }
  const row = RUN.items.filter(q => q.k === 'lamp' && q.sp === o.sp);
  for (const q of row)
    if (Math.abs(q.li - o.li) <= 1) {
      q.on = q.on ? 0 : 1;
      addBurst(q.x, q.y, q.on ? '#ffd166' : '#6b6f7d', 6);
    }
  snd('select', null, null, { now: 1, pitch: o.on ? 1.2 : 0.8 });
  if (row.every(q => q.on)) openVault(sp, 'Every lantern burns. The bars slide open.');
  endTurn();
}

// Light beam: turn the mirrors until the beam reaches the crystal.
// Every tile the beam crosses, with the way it comes in and goes out. at(x, y): the mirror there (0 is /, 1 is \) or -1.
function beamWalk(sp, at) {
  const out = [];
  let { x, y, dx, dy } = sp.src;
  out.push({ x, y, ix: 0, iy: 0, ox: dx, oy: dy });
  for (let n = 0; n < 80; n++) {
    x += dx;
    y += dy;
    if (!pzIn(sp, x, y) || solid(I(x, y)) || (x === sp.src.x && y === sp.src.y)) return { out, hit: 0 };
    if (x === sp.goal.x && y === sp.goal.y) {
      out.push({ x, y, ix: dx, iy: dy, ox: 0, oy: 0 });
      return { out, hit: 1 };
    }
    const m = at(x, y),
      ix = dx,
      iy = dy;
    if (m === 0) [dx, dy] = [-iy, -ix];
    else if (m === 1) [dx, dy] = [iy, ix];
    out.push({ x, y, ix, iy, ox: dx, oy: dy });
  }
  return { out, hit: 0 };
}
const beamNow = sp =>
  beamWalk(sp, (x, y) => {
    const o = itemAt(x, y);
    return o && o.k === 'mirror' ? o.m : -1;
  });
function makeBeam(r, kit) {
  const c = pzCorner(r, kit);
  if (!c) return false;
  const free = [];
  for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) if (c.ok(x, y)) free.push({ x, y });
  if (free.length < 12) return false;
  for (let t = 0; t < 300; t++) {
    const want = t < 200 ? 3 : 2,
      src = pick(free),
      used = new Set([I(src.x, src.y)]),
      mir = [];
    let [dx, dy] = pick(DIRS),
      x = src.x,
      y = src.y,
      goal = null,
      bad = false;
    const S = { x, y, dx, dy };
    for (let leg = 0; leg <= want && !bad; leg++) {
      const len = ri(leg ? 1 : 2, 4);
      for (let k = 0; k < len && !bad; k++) {
        x += dx;
        y += dy;
        if (!c.ok(x, y) || used.has(I(x, y))) bad = true;
        used.add(I(x, y));
      }
      if (bad) break;
      if (leg === want) goal = { x, y };
      else {
        mir.push({ x, y });
        [dx, dy] = R() < 0.5 ? [-dy, -dx] : [dy, dx];
      }
    }
    if (bad || !goal) continue;
    const sp = { x: r.x, y: r.y, w: r.w, h: r.h, src: S, goal },
      run = (ms, s) =>
        beamWalk(sp, (a, b) => {
          const k = ms.findIndex(q => q.x === a && q.y === b);
          return k < 0 ? -1 : (s >> k) & 1;
        });
    // One mirror too many, where a wrong setting sends the light.
    const lost = [];
    for (let s = 0; s < 1 << want; s++)
      for (const q of run(mir, s).out) if (!used.has(I(q.x, q.y)) && c.ok(q.x, q.y)) lost.push({ x: q.x, y: q.y });
    const ms = lost.length ? [...mir, pick(lost)] : mir;
    if (!pzOpen(r, kit, c, [src, goal, ...ms])) continue;
    const N = 1 << ms.length,
      good = [];
    for (let s = 0; s < N; s++) if (run(ms, s).hit) good.push(s);
    const start = [];
    for (let s = 0; s < N; s++) if (good.length && good.every(g => bits(g ^ s) >= 2)) start.push(s);
    if (!start.length) continue;
    const s0 = pick(start);
    kit.sealIt(r, c.v, 0, PZ_RELIC);
    const id = pzAdd('beam', r, { bars: c.v.bars, cx: c.v.cx, cy: c.v.cy, src: S, goal }).id;
    RUN.items.push({ k: 'beamer', x: src.x, y: src.y, sp: id, fixed: 1 }, { k: 'prism', x: goal.x, y: goal.y, sp: id, fixed: 1 });
    ms.forEach((q, k) => RUN.items.push({ k: 'mirror', x: q.x, y: q.y, m: (s0 >> k) & 1, sp: id, fixed: 1 }));
    pzRoom(r, 'a hall of mirrors. Walk into a mirror to turn it. Lead the light to the crystal');
    return true;
  }
  return false;
}
function turnMirror(o, dx, dy) {
  bump(P, dx, dy);
  const sp = spById(o.sp);
  if (!sp || sp.done) {
    log('The mirror no longer turns.', 'info');
    return;
  }
  o.m = o.m ? 0 : 1;
  snd('select', null, null, { now: 1 });
  addBurst(o.x, o.y, '#9fe8ff', 6);
  if (beamNow(sp).hit) {
    addBurst(sp.goal.x, sp.goal.y, '#9fe8ff', 16);
    openVault(sp, 'The crystal drinks the light and flares. The bars slide open.');
  }
  endTurn();
}

// Ice hall: you slide until something stops you. Stones and the chest itself are what you can stop against.
// Where one step from (x, y) ends, the same rule as act() in world/turn.js.
function iceStep(x, y, dx, dy, ice, wall) {
  let nx = x + dx,
    ny = y + dy;
  if (wall(nx, ny)) return null;
  for (let k = 0; k < 8 && ice(nx, ny) && !wall(nx + dx, ny + dy); k++) {
    nx += dx;
    ny += dy;
  }
  return { x: nx, y: ny };
}
function makeIce(r) {
  const inside = [],
    doors = [];
  for (let y = r.y - 1; y <= r.y + r.h; y++)
    for (let x = r.x - 1; x <= r.x + r.w; x++) {
      if (!inb(x, y)) continue;
      const t = tiles[I(x, y)];
      if (pzIn(r, x, y)) {
        if (t !== 1 || itemAt(x, y)) return false;
        inside.push({ x, y });
      } else if (t && DIRS.some(([dx, dy]) => pzIn(r, x + dx, y + dy))) {
        if (t !== 1 || blockAt(x, y)) return false;
        doors.push({ x, y });
      }
    }
  if (!doors.length || doors.length > 8) return false;
  const nearD = q => doors.some(d => man(d, q) <= 1);
  let best = null;
  for (let t = 0; t < 220; t++) {
    const pool = shuffle(inside.filter(q => !nearD(q))),
      T = pool.find(q => doors.every(d => man(d, q) >= 3)),
      stones = pool.filter(q => q !== T).slice(0, ri(3, 7));
    if (!T) return false;
    const st = new Set(stones.map(q => I(q.x, q.y))),
      tI = I(T.x, T.y),
      ice = (x, y) => pzIn(r, x, y),
      wallOf = chest => (x, y) => !inb(x, y) || solid(I(x, y)) || st.has(I(x, y)) || (chest && I(x, y) === tI);
    // No stone may stand in the way of those who walk on ice without slipping (monsters do).
    const seenW = new Set([I(doors[0].x, doors[0].y)]),
      qw = [doors[0]];
    for (let h = 0; h < qw.length; h++)
      for (const [dx, dy] of DIRS) {
        const x = qw[h].x + dx,
          y = qw[h].y + dy,
          i = I(x, y);
        if (seenW.has(i) || st.has(i) || !(pzIn(r, x, y) || doors.some(d => d.x === x && d.y === y))) continue;
        seenW.add(i);
        qw.push({ x, y });
      }
    if (qw.length !== inside.length - stones.length + doors.length) continue;
    // From every tile you could land on there must be a way to every door, with the chest there and after it is gone.
    const isDoor = new Set(doors.map(d => I(d.x, d.y)));
    const moves = (x, y, wall) => {
      const out = [];
      for (const [dx, dy] of DIRS) {
        // Outside the hall the next room begins: only steps back onto the ice count.
        if (isDoor.has(I(x, y)) && !pzIn(r, x + dx, y + dy) && !isDoor.has(I(x + dx, y + dy))) continue;
        const e = iceStep(x, y, dx, dy, ice, wall);
        if (e) out.push(e);
      }
      return out;
    };
    const reach = (from, wall) => {
      const dist = new Map([[I(from.x, from.y), 0]]),
        q = [from];
      for (let h = 0; h < q.length; h++)
        for (const e of moves(q[h].x, q[h].y, wall)) {
          const i = I(e.x, e.y);
          if (dist.has(i)) continue;
          dist.set(i, dist.get(I(q[h].x, q[h].y)) + 1);
          q.push(e);
        }
      return dist;
    };
    let fine = true,
      near = 99;
    for (const chest of [1, 0]) {
      const wall = wallOf(chest),
        cells = inside.filter(q => !wall(q.x, q.y)).concat(doors),
        d0 = reach(doors[0], wall);
      if (!doors.every(d => d0.has(I(d.x, d.y)))) break;
      if (chest) {
        for (const d of doors) {
          const dist = reach(d, wall),
            m = Math.min(...DIRS.map(([dx, dy]) => dist.get(I(T.x + dx, T.y + dy)) ?? 99));
          near = Math.min(near, m);
          if (m === 99) fine = false;
        }
        if (near < 3 || near > 8 || (best && near <= best.near)) break;
      }
      // Every tile leads to the first door; from there, all doors are in reach.
      for (const q of fine ? cells : []) if (!reach(q, wall).has(I(doors[0].x, doors[0].y))) fine = false;
      if (!fine) break;
      if (!chest) best = { near, T, stones };
    }
    if (best && best.near >= 5) break;
  }
  if (!best) return false;
  RUN.mons = RUN.mons.filter(m => !pzIn(r, m.x, m.y));
  RUN.traps = RUN.traps.filter(t => !pzIn(r, t.x, t.y));
  RUN.decor = RUN.decor.filter(d => !pzIn(r, d.x, d.y));
  for (const q of inside) fstyle[I(q.x, q.y)] = 10;
  for (const q of best.stones) RUN.items.push({ k: 'icerock', x: q.x, y: q.y, fixed: 1 });
  const rid = R() < PZ_RELIC ? offerRelics(1)[0] : null;
  RUN.items.push(Object.assign({ k: 'chest', x: best.T.x, y: best.T.y, fixed: 1 }, rid ? { rid } : {}));
  pzAdd('ice', r, { cx: best.T.x, cy: best.T.y });
  pzRoom(r, 'an ice hall. You slide until something stops you. Find the way to the chest');
  return true;
}
// A click never solves the hall for you: inside an unsolved one, a planned walk is one slide at most.
function iceHall(x, y) {
  return (RUN.special || []).find(sp => sp.k === 'ice' && !sp.done && pzIn(sp, x, y));
}

// One-step slabs: step on every slab once, without leaving them or stepping on one twice.
function makeTrace(r, kit) {
  const c = pzCorner(r, kit);
  if (!c) return false;
  for (let t = 0; t < 250; t++) {
    const w = ri(3, 4),
      h = ri(3, 4),
      x0 = ri(r.x, r.x + r.w - w),
      y0 = ri(r.y, r.y + r.h - h),
      L = Math.min(w * h - 1, ri(7, RUN.floor >= 6 ? 11 : 9)),
      inB = (x, y) => x >= x0 && y >= y0 && x < x0 + w && y < y0 + h && c.ok(x, y);
    let at = { x: ri(x0, x0 + w - 1), y: ri(y0, y0 + h - 1) };
    if (!inB(at.x, at.y)) continue;
    const cells = [at];
    while (cells.length < L) {
      const nx = shuffle(DIRS.slice())
        .map(([dx, dy]) => ({ x: at.x + dx, y: at.y + dy }))
        .find(q => inB(q.x, q.y) && !cells.some(o => o.x === q.x && o.y === q.y));
      if (!nx) break;
      cells.push((at = nx));
    }
    if (cells.length < L) continue;
    const n = cells.length,
      nb = cells.map(a => cells.map((b, k) => (man(a, b) === 1 ? k : -1)).filter(k => k >= 0)),
      go1 = (i, left) => !left || nb[i].some(k => left & (1 << k) && go1(k, left & ~(1 << k))),
      // Slabs you can step on from plain floor in the room.
      edge = cells.map(q =>
        DIRS.some(([dx, dy]) => {
          const x = q.x + dx,
            y = q.y + dy;
          return (
            pzIn(r, x, y) && tiles[I(x, y)] === 1 && !c.no.has(I(x, y)) && !blockAt(x, y) && !cells.some(o => o.x === x && o.y === y)
          );
        })
      ),
      ways = cells.map((_, i) => edge[i] && go1(i, ((1 << n) - 1) & ~(1 << i))),
      e = edge.filter(Boolean).length,
      s = ways.filter(Boolean).length;
    if (!s || s > e * 0.6 || e < 4) continue;
    if (kit.reachN(new Set()) - kit.reachN(new Set(c.v.bars)) !== c.v.bars.length + 1) return false;
    kit.sealIt(r, c.v, 0, PZ_RELIC);
    RUN.decor = RUN.decor.filter(d => !cells.some(q => q.x === d.x && q.y === d.y));
    pzAdd('trace', r, {
      bars: c.v.bars,
      cx: c.v.cx,
      cy: c.v.cy,
      cells: shuffle(cells).map(q => ({ x: q.x, y: q.y })),
      lit: []
    });
    pzRoom(r, 'a hall of slabs. Light every slab in one walk, without stepping off or on one twice');
    return true;
  }
  return false;
}
function traceTurn(sp) {
  const i = sp.cells.findIndex(q => q.x === P.x && q.y === P.y),
    last = sp.lit.length ? sp.lit[sp.lit.length - 1] : -1;
  if (i === last) return;
  if (i < 0) {
    sp.lit = [];
    log('You step off, and the slabs go dark.', 'info', SEEN);
    return;
  }
  if (sp.lit.includes(i) || (last >= 0 && man(sp.cells[last], P) > 1)) {
    sp.lit = [i];
    snd('denied', null, null, { now: 1 });
    log('The slabs go dark. You start again from this one.', 'info', SEEN);
    return;
  }
  sp.lit.push(i);
  snd('select', null, null, { now: 1, pitch: 0.8 + 0.06 * sp.lit.length });
  addBurst(P.x, P.y, '#9fe8ff', 5);
  if (sp.lit.length === sp.cells.length) openVault(sp, 'Every slab glows. The bars slide open.');
}

// Lying chests: three chests speak, one line is true, one chest holds the treasure and the others are mimics.
const CHEST3 = ['left', 'middle', 'right'];
const lieText = ([j, yes], i) =>
  `It is ${yes ? '' : 'not '}in ${j === i ? 'me' : `the ${CHEST3[j]} chest`}.`;
function makeChests(r, kit) {
  const spots = [];
  for (let y = r.y + 1; y < r.y + r.h - 1; y++)
    for (let x = r.x + 2; x < r.x + r.w - 2; x++) {
      const q = [-2, 0, 2].map(k => ({ x: x + k, y }));
      if (q.every(p => pzIn(r, p.x, p.y) && tiles[I(p.x, p.y)] === 1 && !itemAt(p.x, p.y) && !kit.nearDoor(r, p.x, p.y)))
        spots.push(q);
    }
  const at = shuffle(spots).find(
    q => kit.reachN(new Set()) - kit.reachN(new Set(q.map(p => I(p.x, p.y)))) === q.length
  );
  if (!at) return false;
  const T = ri(0, 2);
  let say = null;
  for (let t = 0; t < 300 && !say; t++) {
    const s = [0, 1, 2].map(() => [ri(0, 2), ri(0, 1)]),
      trues = k => s.filter(([j, yes]) => (j === k) === !!yes).length;
    // Exactly one line is true, and only for the right chest. No two lines say the same.
    if ([0, 1, 2].every(k => (trues(k) === 1) === (k === T)) && new Set(s.map(q => q.join())).size === 3) say = s;
  }
  if (!say) return false;
  RUN.mons = RUN.mons.filter(m => !pzIn(r, m.x, m.y));
  RUN.traps = RUN.traps.filter(t => !pzIn(r, t.x, t.y));
  const rid = R() < PZ_RELIC ? offerRelics(1)[0] : null,
    sp = pzAdd('chests', r, { say, T, rid });
  at.forEach((p, k) => RUN.items.push({ k: 'liar', x: p.x, y: p.y, li: k, sp: sp.id, fixed: 1 }));
  pzRoom(r, 'a room with three whispering chests. Only one of them tells the truth');
  return true;
}
let liarObj = null;
function askLiar(o) {
  const sp = spById(o.sp);
  if (!sp) return;
  liarObj = o;
  const left = RUN.items.filter(q => q.k === 'liar' && q.sp === o.sp).map(q => q.li);
  openModal(
    'liar',
    `<h2>Three chests</h2><p>One holds the treasure, the others are mimics. <b>Only one of these lines is true.</b></p><div class="lies">${sp.say
      .map((s, i) => `<div class="${i === o.li ? 'on' : ''}${left.includes(i) ? '' : ' gone'}"><b>${cap(CHEST3[i])}</b><span>${lieText(s, i)}</span></div>`)
      .join('')}</div><div class="foot"><button type="button" class="ghost" data-close>Leave it</button><button type="button" class="go" data-liar>Open the ${CHEST3[o.li]} chest</button></div>`
  );
}
// What you do in the window (recorded, core/replay.js): li names the chest.
function openLiar(li) {
  const o = liarObj;
  if (!o || o.li !== li || RUN.items.indexOf(o) < 0) return;
  const sp = spById(o.sp);
  liarObj = null;
  closeModal();
  if (li === sp.T) {
    sp.done = 1;
    for (const q of RUN.items.filter(q => q.k === 'liar' && q.sp === o.sp && q !== o)) {
      removeItem(q);
      addBurst(q.x, q.y, '#9a8676', 12);
    }
    o.k = 'chest';
    if (sp.rid) o.rid = sp.rid;
    log('The right one! The liars crumble to dust.', 'gold', SEEN);
  } else {
    o.k = 'chest';
    o.mimic = 1;
  }
  interact(o, Math.sign(o.x - P.x), Math.sign(o.y - P.y));
}
const PZ_MAKE = { lamps: makeLamps, beam: makeBeam, ice: makeIce, trace: makeTrace, chests: makeChests };

// Each turn, from specialTurn.
function puzzleTurn(sp) {
  // You see the whole room as you come in: a puzzle half in the dark is no fun.
  if (!sp.shown && P.x >= sp.x - 1 && P.y >= sp.y - 1 && P.x <= sp.x + sp.w && P.y <= sp.y + sp.h) {
    sp.shown = 1;
    for (let y = sp.y - 1; y <= sp.y + sp.h; y++)
      for (let x = sp.x - 1; x <= sp.x + sp.w; x++) if (inb(x, y)) seen[I(x, y)] = 1;
  }
  if (sp.done) return;
  if (sp.k === 'trace' && (sp.lit.length || pzIn(sp, P.x, P.y))) {
    if (sp.lit.length || sp.cells.some(q => q.x === P.x && q.y === P.y)) traceTurn(sp);
  } else if (sp.k === 'ice') {
    const o = itemAt(sp.cx, sp.cy);
    if (!o || o.k !== 'chest') sp.done = 1;
  }
}

/* what they look like: under the figures and things */
function drawPuzzle(sp, t, ox, oy) {
  const on = (x, y) => (show[I(x, y)] ? 1 : seen[I(x, y)] ? 0.6 : 0);
  if (sp.k === 'trace')
    for (let i = 0; i < sp.cells.length; i++) {
      const { x, y } = sp.cells[i],
        a = on(x, y),
        lit = sp.done || sp.lit.includes(i),
        px = ox + x * TS,
        py = oy + y * TS,
        b = TS * 0.09,
        s = TS - b * 2;
      if (!a) continue;
      cx.globalAlpha = a;
      cx.fillStyle = 'rgba(10,8,16,.55)';
      cx.fillRect(px + b, py + b + TS * 0.04, s, s);
      cx.fillStyle = lit ? '#3f9fb8' : '#565a72';
      cx.fillRect(px + b, py + b, s, s);
      cx.fillStyle = lit ? '#9fe8ff' : '#747993';
      cx.fillRect(px + b, py + b, s, TS * 0.06);
      cx.fillRect(px + b, py + b, TS * 0.06, s);
      cx.strokeStyle = lit ? '#e2fbff' : '#3c3f52';
      cx.lineWidth = Math.max(1.5, TS * 0.06);
      cx.strokeRect(px + TS * 0.3, py + TS * 0.3, TS * 0.4, TS * 0.4);
      if (lit && show[I(x, y)]) {
        cx.globalAlpha = reduced ? 0.25 : 0.25 + 0.1 * Math.sin(t / 240 + i);
        cx.fillStyle = '#9fe8ff';
        cx.fillRect(px, py, TS, TS);
      }
      cx.globalAlpha = 1;
    }
  if (sp.k === 'beam') {
    const k = reduced ? 0.85 : 0.85 + 0.15 * Math.sin(t / 130);
    cx.save();
    cx.lineCap = 'round';
    for (const [w, col] of [
      [0.3, 'rgba(255,209,102,.22)'],
      [0.15, 'rgba(255,221,140,.55)'],
      [0.06, '#fffbe6']
    ]) {
      cx.strokeStyle = col;
      cx.lineWidth = TS * w * k;
      for (const q of beamNow(sp).out) {
        const a = on(q.x, q.y),
          mx = ox + (q.x + 0.5) * TS,
          my = oy + (q.y + 0.5) * TS;
        if (!a) continue;
        cx.globalAlpha = a;
        cx.beginPath();
        cx.moveTo(mx - (q.ix * TS) / 2, my - (q.iy * TS) / 2);
        cx.lineTo(mx, my);
        cx.lineTo(mx + (q.ox * TS) / 2, my + (q.oy * TS) / 2);
        cx.stroke();
      }
    }
    cx.restore();
  }
}
