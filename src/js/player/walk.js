/* ---------- auto walk ---------- */
function pathTo(tx, ty, risk, flat) {
  const iceOn = !flat && !hasR('anchor') && !essB('frostfang') && fstyle.indexOf(10) >= 0;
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
      let w = 1;
      if (j !== g) {
        if (blockAt(nx, ny) || (tiles[j] === 3 && !risk)) continue;
        const tr = trapAt(nx, ny);
        if (tr && tr.seen && !tr.own) w += risk ? 10 : 30;
        if (warned.has(j)) w += 6;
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
  const r = out.reverse();
  if (iceOn) r.ice = 1;
  return r;
}
function startWalk(path) {
  walkPath = path;
  walkSeen = visibleCount();
  stepWalk();
}
function stepWalk() {
  walkTimer = 0;
  if (!walkPath || !walkPath.length || modal || !RUN.active || P.dead) {
    walkPath = null;
    return;
  }
  const [dx, dy, ex, ey] = walkPath[0];
  if (monAt(P.x + dx, P.y + dy)) {
    walkPath = null;
    return;
  }
  walkPath.shift();
  if (!act(dx, dy)) {
    walkPath = null;
    return;
  }
  if (RUN.pulled) {
    RUN.pulled = 0;
    if (walkPath) walkPath.unshift([dx, dy, ex, ey]);
  }
  if (!walkPath) return;
  if (walkPath.ice && ex != null && (P.x !== ex || P.y !== ey)) {
    walkPath = null;
    return;
  }
  const near = RUN.mons.some(m => m.awake && vis[I(m.x, m.y)] && man(m, P) <= 3);
  if (visibleCount() > walkSeen || near || RUN.warn.length) {
    walkPath = null;
    return;
  }
  walkTimer = setTimeout(stepWalk, reduced ? 30 : 80);
}
function cancelWalk() {
  walkPath = null;
  clearTimeout(walkTimer);
}
