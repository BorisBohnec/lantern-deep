// from: who steps there from the next tile, so that the corner of a wall stops a diagonal.
function canStep(x, y, from) {
  return (
    inb(x, y) &&
    !solid(I(x, y)) &&
    tiles[I(x, y)] !== 3 &&
    !monAt(x, y) &&
    !allyAt(x, y) &&
    !(P.x === x && P.y === y) &&
    !blockAt(x, y) &&
    !(from && cut(from.x, from.y, x - from.x, y - from.y))
  );
}
// Orders tiles by the steps left (s) and then by the straightest line to q, so figures make straight for it.
const toward = (s, x, y, q) => s + Math.hypot(x - q.x, y - q.y) / 1000;
const poisonStep = () => Math.max(1, Math.round(1 + atkP() * 0.15));
function moveMon(m, dx, dy) {
  m.x += dx;
  m.y += dy;
  faceDir(m, dx, dy);
  if (RUN.traps && RUN.traps.length) monTrap(m);
  // Rogue (9.2): every step hurts a poisoned foe. psT is the turn its poison last ticked, so the turn
  // the poison runs out on still counts.
  if (!m.dead && P.cls === 'rogue' && (m.poison > 0 || m.psT === RUN.turn))
    damageMon(m, poisonStep(), false, 'poison');
}
// Two steps from you with others in front: a step round them, if that gets it to a free tile beside you.
function stepRound(m) {
  const open = (x, y, from) => canStep(x, y, from) && dist[I(x, y)] > 0,
    ways = WAYS.map(([dx, dy]) => [dx, dy, m.x + dx, m.y + dy]).filter(
      ([, , x, y]) =>
        open(x, y, m) &&
        dist[I(x, y)] === 2 &&
        WAYS.some(([ex, ey]) => open(x + ex, y + ey, { x, y }) && dist[I(x + ex, y + ey)] === 1)
    );
  ways.sort((a, b) => Math.hypot(a[2] - P.x, a[3] - P.y) - Math.hypot(b[2] - P.x, b[3] - P.y));
  return ways[0];
}
function stepToward(m) {
  const cur = dist[I(m.x, m.y)];
  let best = null,
    bd = 1e9;
  for (const [dx, dy] of WAYS) {
    const nx = m.x + dx,
      ny = m.y + dy;
    if (!inb(nx, ny)) continue;
    const s = dist[I(nx, ny)],
      v = toward(s, nx, ny, P);
    if (s < 0 || (cur >= 0 && s >= cur) || v >= bd || !canStep(nx, ny, m)) continue;
    bd = v;
    best = [dx, dy];
  }
  if (!best && cur === 2) best = stepRound(m);
  if (!best && cur < 0) {
    const d0 = taxi(m, P);
    for (const [dx, dy] of WAYS) {
      if (taxi({ x: m.x + dx, y: m.y + dy }, P) < d0 && canStep(m.x + dx, m.y + dy, m)) {
        best = [dx, dy];
        break;
      }
    }
  }
  if (best) moveMon(m, best[0], best[1]);
}
function stepAway(m) {
  const cur = dist[I(m.x, m.y)];
  let best = null,
    bd = 0;
  for (const [dx, dy] of WAYS) {
    const nx = m.x + dx,
      ny = m.y + dy;
    if (!inb(nx, ny)) continue;
    const s = dist[I(nx, ny)],
      v = toward(s, nx, ny, P);
    if (s > cur && v > bd && canStep(nx, ny, m)) {
      bd = v;
      best = [dx, dy];
    }
  }
  if (best) {
    moveMon(m, best[0], best[1]);
    return true;
  }
  return false;
}
function randomStep(m) {
  const ds = shuffle(WAYS.slice());
  for (const [dx, dy] of ds)
    if (canStep(m.x + dx, m.y + dy, m)) {
      moveMon(m, dx, dy);
      return;
    }
}
function phaseStep(m, tx, ty) {
  const T = { x: tx == null ? P.x : tx, y: ty == null ? P.y : ty },
    d0 = Math.hypot(m.x - T.x, m.y - T.y);
  let best = null,
    bd = d0;
  for (const [dx, dy] of WAYS) {
    const nx = m.x + dx,
      ny = m.y + dy;
    if (nx < 1 || ny < 1 || nx > MW - 2 || ny > MH - 2) continue;
    if (monAt(nx, ny) || (P.x === nx && P.y === ny) || blockAt(nx, ny)) continue;
    const v = Math.hypot(nx - T.x, ny - T.y);
    if (v < bd) {
      bd = v;
      best = [dx, dy];
    }
  }
  if (best) {
    moveMon(m, best[0], best[1]);
    return true;
  }
  return false;
}
const pathBuf = new Int16Array(MW * MH);
function stepTo(m, tx, ty) {
  if (m.x === tx && m.y === ty) return false;
  if (MON[m.t].phase) return phaseStep(m, tx, ty);
  bfs(tx, ty, 45, true, pathBuf);
  const cur = pathBuf[I(m.x, m.y)];
  if (cur < 0) return false;
  let best = null,
    bd = 1e9;
  for (const [dx, dy] of WAYS) {
    const nx = m.x + dx,
      ny = m.y + dy;
    if (!inb(nx, ny)) continue;
    const s = pathBuf[I(nx, ny)],
      v = toward(s, nx, ny, { x: tx, y: ty });
    if (s < 0 || s >= cur || v >= bd || !canStep(nx, ny, m)) continue;
    bd = v;
    best = [dx, dy];
  }
  if (best) {
    moveMon(m, best[0], best[1]);
    return true;
  }
  return false;
}
function pickNear(cx0, cy0, r) {
  for (let t = 0; t < 30; t++) {
    const x = cx0 + ri(-r, r),
      y = cy0 + ri(-r, r);
    if (inb(x, y) && tiles[I(x, y)] === 1 && !blockAt(x, y) && !(x === P.x && y === P.y)) return { x, y };
  }
  return null;
}
const sightR = () => 7 + (curse('hunters') ? 3 : 0);
function seesP(m, d) {
  if (RUN.mode === 'arena' || d <= 1) return true;
  return d <= sightR() && los(P.x, P.y, m.x, m.y);
}
function alertMon(m) {
  m.awake = 1;
  if (m.ai !== 'hunt') {
    m.ai = 'hunt';
    m.idle = 0;
    m.wt = null;
  }
  m.lkp = { x: P.x, y: P.y };
  m.lost = 0;
}
function noticeP(m) {
  alertMon(m);
  monSnd(m, 'alert');
  if (vis[I(m.x, m.y)]) addFloat(m.x, m.y, '!', '#ffd166');
  for (const o of RUN.mons)
    if (
      o !== m &&
      !o.dead &&
      !o.awake &&
      (o.st || 'sleep') !== 'sleep' &&
      o.st !== 'statue' &&
      !MON[o.t].boss &&
      cheb(o, m) <= 3
    ) {
      alertMon(o);
      if (vis[I(o.x, o.y)]) addFloat(o.x, o.y, '!', '#ffd166');
    }
}
// Sleep level (7.8): noise near a sleeper raises it, a quiet turn lowers it by 1; at SLEEP_WAKE it wakes.
// Moving: +2 within 2 tiles, +1 within 4 (rogues 1 less). Fighting (any hit you deal or take, or an
// ability or thrown item that takes a turn): +3 within 3, +2 within 6. Beyond 2 tiles it must have
// line of sight to hear you. Waiting a turn or two lets you sneak up and strike it asleep.
const SLEEP_WAKE = 3;
function sleepNoise(m) {
  const d = cheb(m, P);
  if (d > 2 && hasR('veil')) return 0;
  if (d > 2 && !los(P.x, P.y, m.x, m.y)) return 0;
  if (RUN.noise === 'fight' || (P.fightT ?? -9) >= RUN.turn - 1) return d <= 3 ? 3 : d <= 6 ? 2 : 0;
  if (RUN.noise === 'move') return Math.max(0, (d <= 2 ? 2 : d <= 4 ? 1 : 0) - (P.cls === 'rogue' ? 1 : 0));
  return 0;
}
function sleepTick(m) {
  const n = sleepNoise(m);
  if (n > 0) {
    m.slp = (m.slp | 0) + n;
    if (m.slp >= SLEEP_WAKE) {
      m.slp = 0;
      m.st = 'guard';
      noticeP(m);
      return;
    }
    if (vis[I(m.x, m.y)]) addFloat(m.x, m.y, '?', '#ffd166');
  } else if (m.slp > 0) m.slp--;
}
function giveUp(m) {
  m.awake = 0;
  m.ai = 'return';
  m.lkp = null;
  m.reached = 0;
  m.sp2 = null;
  m.rt = 0;
  if (m.st === 'sleep') m.st = 'guard';
  if (vis[I(m.x, m.y)]) addFloat(m.x, m.y, 'lost you', '#c9bcc4');
}
function calmAct(m, B, d) {
  const st = m.st || 'sleep';
  if (st === 'statue') return;
  // Sleepers wake through their sleep level (sleepTick), not here.
  if (st === 'sleep') return;
  if (wonder(m, d)) return;
  if (m.ai === 'return') {
    if (m.x === m.hx && m.y === m.hy) {
      m.ai = null;
      return;
    }
    if (!stepTo(m, m.hx, m.hy) && ++m.rt > 5) {
      m.ai = null;
      m.hx = m.x;
      m.hy = m.y;
    }
    return;
  }
  if (st === 'wander') {
    if (m.idle > 0) {
      m.idle--;
      return;
    }
    if (!B.erratic && R() < 0.3) return;
    if (!m.wt) {
      m.wt = pickNear(m.hx, m.hy, 9);
      if (!m.wt) {
        m.idle = 2;
        return;
      }
    }
    if ((m.x === m.wt.x && m.y === m.wt.y) || !stepTo(m, m.wt.x, m.wt.y)) {
      m.wt = null;
      m.idle = ri(1, 5);
    }
    return;
  }
}
function searchAct(m, B, d) {
  m.lost = (m.lost || 0) + 1;
  if (B.caster && m.cd > 0) m.cd--;
  const al = (RUN.allies || []).find(a => !a.dead && man(a, m) === 1 && !(a.x === P.x && a.y === P.y));
  if (al) return hitAlly(m, al);
  if (!m.reached) {
    if (m.lkp && stepTo(m, m.lkp.x, m.lkp.y) && m.lost < 30) return;
    m.reached = 1;
    m.srch = ri(6, 10) * (curse('hunters') ? 2 : 1);
    if (vis[I(m.x, m.y)]) addFloat(m.x, m.y, '?', '#ffd166');
  }
  if (--m.srch <= 0) return giveUp(m);
  const c = m.lkp || { x: m.x, y: m.y };
  if (!m.sp2 || (m.x === m.sp2.x && m.y === m.sp2.y)) m.sp2 = pickNear(c.x, c.y, 4);
  if (!m.sp2 || !stepTo(m, m.sp2.x, m.sp2.y)) m.sp2 = null;
}
// Gone from one tile and there on another, when the timeline gets to it: it leaves an afterimage and takes shape.
function blinkTo(e, x, y) {
  const x0 = e.x,
    y0 = e.y;
  ghost(artName(e), x0, y0, e.face < 0);
  e.x = x;
  e.y = y;
  slideTo(e, x0, y0, fxT(), 0);
  monAnim(e, 'blink');
}
function fireFan(m) {
  const ddx = P.x - m.x,
    ddy = P.y - m.y,
    dir = Math.abs(ddx) >= Math.abs(ddy) ? [Math.sign(ddx), 0] : [0, Math.sign(ddy)],
    perp = [dir[1], dir[0]],
    dmg = Math.round(m.atk * 0.9);
  faceDir(m, dir[0], dir[1]);
  monAnim(m, 'breath', BOSS_T);
  for (let k = 1; k <= 5; k++) {
    const hw = Math.floor((k + 1) / 2);
    for (let w0 = -hw; w0 <= hw; w0++) {
      const x = m.x + dir[0] * k + perp[0] * w0,
        y = m.y + dir[1] * k + perp[1] * w0;
      if (!inb(x, y) || solid(I(x, y)) || RUN.warn.some(w => w.x === x && w.y === y)) continue;
      RUN.warn.push({
        x,
        y,
        t: RUN.turn + 1,
        d: dmg,
        src: 'hellfire breath',
        poison: 0,
        burst: dmg,
        fire: 1,
        soft: 1
      });
    }
  }
  FX.proj.push({
    x0: m.x,
    y0: m.y,
    x1: m.x + dir[0] * 4,
    y1: m.y + dir[1] * 4,
    t: fxT() + BOSS_UP,
    dur: 260,
    c: '#ff8a3d'
  });
  snd('b_fireBreath', m.x, m.y);
  log('Cerberus draws breath through three throats. Get out of the fan!', 'bad');
}
function warnArea(cx0, cy0, r, dmg, src, poison, skip, delay) {
  let n = 0;
  for (let y = cy0 - r; y <= cy0 + r; y++)
    for (let x = cx0 - r; x <= cx0 + r; x++) {
      if (!inb(x, y) || solid(I(x, y))) continue;
      if (skip && x === skip.x && y === skip.y) continue;
      RUN.warn.push({ x, y, t: RUN.turn + (delay || 2) - 1, d: dmg, src, poison: poison || 0 });
      n++;
    }
  return n;
}
const TOUGH = ['imp', 'golem', 'cultist', 'orc', 'wraith', 'troll'];
function summon(m, t, k) {
  snd('summon', m.x, m.y);
  const w = (m.waves || 0) + 1,
    nm2 = MON[m.t].n;
  let n = 0;
  for (let r = 1; r <= 2 && n < k; r++)
    for (let dy = -r; dy <= r && n < k; dy++)
      for (let dx = -r; dx <= r && n < k; dx++) {
        const x = m.x + dx,
          y = m.y + dy;
        if (inb(x, y) && tiles[I(x, y)] === 1 && !occupied(x, y) && !itemAt(x, y) && los(m.x, m.y, x, y)) {
          const o = addMon(w > 9 ? pick(TOUGH) : t, x, y, 1);
          if (!o) continue;
          o.sum = 1;
          o.wave = w;
          o.xb = t;
          if (w > 16) {
            o.mhp = o.hp = Math.round(o.mhp * (1 + 0.1 * (w - 16)));
            o.atk = Math.round(o.atk * (1 + 0.06 * (w - 16)));
          }
          if (w > 23) {
            makeElite(o, 1);
            o.norew = 1;
          }
          addBurst(x, y, 'rgb(' + MON[m.t].glow + ')', 10);
          n++;
        }
      }
  if (n) {
    monAnim(m, 'call', BOSS_T);
    m.waves = w;
    if (w === 10) log(`The ${nm2} calls on deadlier servants.`, 'bad');
    else if (w === 17) log(`The ${nm2}'s servants swell with power.`, 'bad');
    else if (w === 24) log(`Elite horrors answer the ${nm2} now. They carry no treasure.`, 'bad');
    if (w === 30 && !m.fury) {
      m.fury = 1;
      m.sp = Math.round((m.sp || MON[m.t].sp) * 1.4);
      m.atk = Math.round(m.atk * 1.5);
      shake(12);
      banner('FURY', `The ${nm2} has called thirty waves and grows stronger.`, '#ff5a5a');
      log(`The ${nm2} is consumed by fury: faster and deadlier.`, 'bad');
    }
  }
  return n;
}
const minions = () => RUN.mons.filter(o => o.sum && !o.dead).length,
  canSummon = k => minions() < k && RUN.mons.length < 40;
function poolPick() {
  const f = RUN.floor,
    bi = bioNow(),
    pool =
      bi >= 6 && HPOOL[RUN.hell]
        ? HPOOL[RUN.hell]
        : bi >= 4
          ? POOLS[0].concat(POOLS[1], POOLS[2])
          : (POOLS[bi] || POOLS[0]).filter(p => f >= p[2]),
    tw = pool.reduce((a, p) => a + p[1], 0);
  let r = R() * tw;
  for (const p of pool) {
    r -= p[1];
    if (r < 0) return p[0];
  }
  return pool[0][0];
}
const inSp = (sp, x, y) => x >= sp.x && x < sp.x + sp.w && y >= sp.y && y < sp.y + sp.h;
function lockWave(sp) {
  sp.wave++;
  const f = RUN.floor,
    n = Math.min(sp.wave === 1 ? 5 : 6, (sp.wave === 1 ? 2 : 3) + Math.floor(f / 3));
  let k = 0;
  for (let t = 0; t < 80 && k < n; t++) {
    const x = ri(sp.x, sp.x + sp.w - 1),
      y = ri(sp.y, sp.y + sp.h - 1);
    if (tiles[I(x, y)] !== 1 || occupied(x, y) || itemAt(x, y) || man({ x, y }, P) < 2) continue;
    let ty = poolPick();
    const m = addMon(ty, x, y, 1);
    m.lock = sp.id;
    if (sp.wave === 2 && !k && f >= 4) makeElite(m, 1);
    addBurst(x, y, '#b9a6ff', 10);
    k++;
  }
  log(
    sp.wave === 1
      ? 'Iron bars slam down over the doorways. Monsters crawl out of the walls!'
      : 'A second wave pours out of the walls!',
    'bad'
  );
  shake(6);
}
function unbar(sp) {
  for (const i of sp.doors) if (tiles[i] === 6) tiles[i] = 1;
  flow();
}
function wakeVault(id) {
  let n = 0;
  for (const m of RUN.mons)
    if (!m.dead && m.vault === id && m.st === 'statue') {
      m.st = 'guard';
      alertMon(m);
      addFloat(m.x, m.y, '!', '#ffd166');
      n++;
    }
  if (n) {
    log('The statues crack and step down from their plinths!', 'bad');
    shake(5);
  }
}
function specialTurn() {
  for (const sp of RUN.special || []) {
    if (sp.k === 'lock') {
      const inside = inSp(sp, P.x, P.y);
      if (sp.s === 0 && inside) {
        if (
          sp.doors.some(i => {
            const x = i % MW,
              y = (i - x) / MW;
            return occupied(x, y) || itemAt(x, y);
          })
        )
          continue;
        sp.doors.forEach(i => (tiles[i] = 6));
        sp.s = 1;
        lockWave(sp);
        flow();
      } else if (sp.s === 1) {
        if (!inside) {
          unbar(sp);
          sp.s = 3;
          log('You slip out of the chamber. The bars lift, and the reward stays locked away.', 'info');
          continue;
        }
        if (!RUN.mons.some(m => !m.dead && m.lock === sp.id)) {
          if (sp.wave < 2) lockWave(sp);
          else {
            unbar(sp);
            sp.s = 2;
            const c = { x: sp.x + (sp.w >> 1), y: sp.y + (sp.h >> 1) };
            const spots = [];
            for (let r = 0; r <= 3 && spots.length < 2; r++)
              for (let y = c.y - r; y <= c.y + r && spots.length < 2; y++)
                for (let x = c.x - r; x <= c.x + r && spots.length < 2; x++) {
                  if (
                    !inSp(sp, x, y) ||
                    tiles[I(x, y)] !== 1 ||
                    occupied(x, y) ||
                    itemAt(x, y) ||
                    spots.some(q => q.x === x && q.y === y)
                  )
                    continue;
                  spots.push({ x, y });
                }
            if (spots[0]) RUN.items.push({ k: 'chest', x: spots[0].x, y: spots[0].y });
            if (spots[1]) {
              const id = R() < 0.25 ? offerRelics(1)[0] : null;
              RUN.items.push(
                id
                  ? { k: 'relic', id, x: spots[1].x, y: spots[1].y }
                  : { k: 'gold', v: 15 + RUN.floor * 3, x: spots[1].x, y: spots[1].y }
              );
            }
            log("The bars grind open. The chamber's hoard is yours.", 'gold');
            addBurst(P.x, P.y, '#ffd166', 14);
          }
        }
      }
    } else if (sp.k === 'runes' && !sp.done) {
      const idx = sp.runes.findIndex(q => q.x === P.x && q.y === P.y);
      if (idx < 0) {
        sp.lastOn = -1;
        continue;
      }
      if (idx === sp.lastOn) continue;
      sp.lastOn = idx;
      const g = sp.runes[idx].g;
      // A rune already lit in this attempt is safe to cross again (8.6): no sting, no reset.
      if (sp.lit.indexOf(g) >= 0) continue;
      if (g === sp.order[sp.step]) {
        sp.step++;
        sp.lit.push(g);
        addBurst(P.x, P.y, '#ffd166', 10);
        if (sp.step >= sp.order.length)
          openVault(sp, 'All four runes blaze at once. The bars slide away from the corner.');
        else log(`The ${GLY[g]} rune glows.`, 'good');
      } else {
        const had = sp.step;
        sp.step = 0;
        sp.lit = [];
        addBurst(P.x, P.y, '#c08cff', 8);
        hurtP(2 + Math.floor(RUN.floor / 3), 'a rune', 'dot');
        if (g === sp.order[0]) {
          sp.step = 1;
          sp.lit = [g];
          log(`The runes reset, then the ${GLY[g]} rune glows.`, 'info');
        } else
          log(
            had
              ? `The ${GLY[g]} rune sputters and every rune goes dark. Start again.`
              : `The ${GLY[g]} rune stays dark. Read the tablet.`,
            'info'
          );
      }
    } else if (sp.k === 'boulder' && !sp.done) {
      if (P.x === sp.reset.x && P.y === sp.reset.y && !sp.onReset) {
        sp.onReset = 1;
        const b = RUN.items.find(o => o.k === 'boulder' && o.sp === sp.id);
        if (b && (b.x !== b.sx || b.y !== b.sy)) {
          if (!occupied(b.sx, b.sy) && !itemAt(b.sx, b.sy) && !(P.x === b.sx && P.y === b.sy)) {
            addBurst(b.x, b.y, '#5aa0ff', 8);
            b.x = b.sx;
            b.y = b.sy;
            addBurst(b.x, b.y, '#5aa0ff', 10);
            log('The rune flares blue. The boulder rolls back to where it started.', 'info');
          } else log("The rune flares, but something blocks the boulder's starting spot.", 'info');
        }
      } else if (P.x !== sp.reset.x || P.y !== sp.reset.y) sp.onReset = 0;
    } else if (sp.k === 'plates' && !sp.done) {
      if (P.x === sp.reset.x && P.y === sp.reset.y && !sp.onReset) {
        sp.onReset = 1;
        let n = 0;
        sp.objs.forEach((q, k) => {
          let c = RUN.items.find(o => o.k === 'crate' && o.sp === sp.id && o.oi === k);
          if (c && c.x === q.sx && c.y === q.sy) return;
          if (occupied(q.sx, q.sy) || (itemAt(q.sx, q.sy) && itemAt(q.sx, q.sy) !== c)) return;
          if (c) {
            addBurst(c.x, c.y, '#5aa0ff', 8);
            c.x = q.sx;
            c.y = q.sy;
            c.cr = 0;
          } else {
            c = { k: 'crate', x: q.sx, y: q.sy, sp: sp.id, oi: k };
            RUN.items.push(c);
          }
          addBurst(q.sx, q.sy, '#5aa0ff', 10);
          n++;
        });
        log(
          n
            ? 'The rune flares blue. The crates slide back where they started.'
            : 'The rune flares, but the crates are already in place or something blocks their spots.',
          'info'
        );
      } else if (P.x !== sp.reset.x || P.y !== sp.reset.y) sp.onReset = 0;
    } else if (sp.k === 'vent') {
      if (P.x < sp.x - 4 || P.x >= sp.x + sp.w + 4 || P.y < sp.y - 4 || P.y >= sp.y + sp.h + 4) continue;
      if ((RUN.turn + sp.ph) % 3 === 0) {
        const d = 4 + Math.floor(RUN.floor * 0.9);
        for (const i of sp.vents) {
          const x = i % MW,
            y = (i - x) / MW;
          if (!RUN.warn.some(w => w.x === x && w.y === y))
            RUN.warn.push({ x, y, t: RUN.turn, d, src: 'a flame vent', poison: 0, burst: d });
        }
      }
    }
  }
}
// How long the Minotaur's charge takes to run its line. Its blow is dealt before it moves (the marked
// tiles go off as the turn starts), so endTurn waits this long first and the picture runs meanwhile.
const chargeMs = c => Math.min(300, 60 + 35 * c.n);
function bossAct(m, d, seenM) {
  m.tick = (m.tick || 0) + 1;
  bossRoar(m);
  const name = nm(m);
  if (isMini(m)) return miniAct(m, d);
  if (m.t === 'satan') {
    return satanAct(m, d);
  } else if (m.t === 'cerberus') {
    if (!m.enraged && m.hp < m.mhp / 2) {
      m.enraged = 1;
      m.sp = Math.round(MON.cerberus.sp * 1.3);
      bossSnd(m, { now: 1, force: 1 });
      log('Cerberus howls with all three throats and quickens.', 'bad');
      shake(10);
    }
    if (m.tick % 8 === 0 && canSummon(5) && summon(m, 'hound', 2)) {
      log('Cerberus calls the pack.', 'bad');
      return;
    }
    if (seenM && d <= 6 && m.tick % 5 === 2) {
      fireFan(m);
      return;
    }
  } else if (m.t === 'minotaur') {
    if (m.chg) {
      const c = m.chg;
      m.chg = null;
      let x = m.x,
        y = m.y;
      for (let k = 0; k < c.n; k++) {
        const nx = x + c.dx,
          ny = y + c.dy;
        if (
          !inb(nx, ny) ||
          solid(I(nx, ny)) ||
          blockAt(nx, ny) ||
          monAt(nx, ny) ||
          (P.x === nx && P.y === ny)
        )
          break;
        x = nx;
        y = ny;
      }
      const x0 = m.x,
        y0 = m.y,
        go = m._chg && m._chg.n === RUN.turn ? m._chg : { t: fxT(), dur: chargeMs(c) };
      m.x = x;
      m.y = y;
      slideTo(m, x0, y0, go.t, go.dur);
      const wx = x + c.dx,
        wy = y + c.dy;
      if (!inb(wx, wy) || solid(I(wx, wy)) || blockAt(wx, wy)) {
        stunLook(m);
        m.stun = 2;
        m.stunN = 1;
        shake(10);
        addBurst(x, y, '#c9bcc4', 16);
        snd('slam', m.x, m.y);
        snd('stun', m.x, m.y, { at: 0.1 });
        log('The Minotaur smashes into the wall and staggers!', 'good');
      }
      return;
    }
    if (seenM && d >= 2 && d <= 8 && m.tick % 3 === 0) {
      const dx = Math.abs(P.x - m.x) >= Math.abs(P.y - m.y) ? Math.sign(P.x - m.x) : 0,
        dy = dx ? 0 : Math.sign(P.y - m.y);
      let n = 0,
        x = m.x,
        y = m.y;
      const pts = [];
      while (n < 9) {
        x += dx;
        y += dy;
        if (!inb(x, y) || solid(I(x, y)) || blockAt(x, y)) break;
        pts.push({ x, y });
        n++;
      }
      if (n >= 2) {
        m.chg = { dx, dy, n };
        for (const q of pts)
          RUN.warn.push({
            x: q.x,
            y: q.y,
            t: RUN.turn,
            d: Math.round(m.atk * 1.4),
            src: 'the Minotaur',
            poison: 0,
            burst: 0
          });
        faceDir(m, dx, dy);
        snd('b_paw', m.x, m.y);
        log('The Minotaur lowers its horns and paws the ground. Get off the line!', 'bad');
        return;
      }
    }
  }
  if (d === 1) return hitP(m);
  stepToward(m);
}
// Horde banner: everything is awake and knows where you are.
function hordeHunt(m) {
  if (m.dead || m.subdued || m.dummy || MON[m.t].boss || m.st === 'statue' || hidP()) return;
  m.awake = 1;
  if (m.st === 'sleep') m.st = 'guard';
  if (m.ai !== 'hunt') m.ai = 'search';
  m.lkp = { x: P.x, y: P.y };
  m.lost = 0;
  m.reached = 0;
}
function monAct(m) {
  if (!heavyTurn(m)) monAct1(m);
  eyesOnYou(m);
}
function monAct1(m) {
  const B = MON[m.t];
  if (m.dummy) return;
  // Stun counts down in endTurn, so a stunned foe stays stunned through your next turn.
  if (m.stun > 0) return;
  if (RUN.bait && !B.boss && m.st !== 'statue' && baitAct(m)) return;
  if (hasR('horde')) hordeHunt(m);
  const d = man(m, P),
    seenM = playerSees(m.x, m.y);
  if (!m.awake) {
    if (B.boss) {
      if ((seenM && d <= 7) || d <= 2) {
        m.awake = 1;
        if (seenM) addFloat(m.x, m.y, '!', '#ffd166');
      }
      return;
    }
    return calmAct(m, B, d);
  }
  if (B.boss) {
    if (!bossSees(m, d)) return;
    return bossAct(m, d, seenM);
  }
  if (hidP() && RUN.mode !== 'arena') {
    if (m.ai !== 'search') {
      m.ai = 'search';
      m.reached = 0;
      m.lost = 0;
      m.lkp = m.lkp || { x: P.x, y: P.y };
    }
    return searchAct(m, B, d);
  }
  if (m.ai !== 'hunt' && m.ai !== 'search') alertMon(m);
  // Hunting it keeps track of you all round; searching it has to look your way or hear you.
  const sees =
    m.ai === 'hunt'
      ? seesP(m, d)
      : spots(m, d) || (d <= 2 && P.cls !== 'rogue' && seesP(m, d));
  if (sees) {
    if (m.ai === 'search' && vis[I(m.x, m.y)]) addFloat(m.x, m.y, '!', '#ffd166');
    m.ai = 'hunt';
    m.lkp = { x: P.x, y: P.y };
    m.lost = 0;
    m.reached = 0;
  } else if (m.ai === 'hunt') {
    m.ai = 'search';
    m.reached = 0;
    m.lost = 0;
    m.sp2 = null;
    if (vis[I(m.x, m.y)] && RUN.mode !== 'arena') {
      addFloat(m.x, m.y, '?', '#ffd166');
      log(`${cap(nm(m))} loses sight of you.`, 'info');
    }
  }
  if (m.ai === 'search') return searchAct(m, B, d);
  // A monster you cannot see cannot shoot, throw or hex you: it has to come closer first.
  if (B.lob) {
    if (m.cd > 0) m.cd--;
    if (d === 1) {
      m.backs = 0;
      return hitP(m);
    }
    if (seenM && d <= B.lr && m.cd <= 0 && lobAt(m)) {
      m.backs = 0;
      return;
    }
    if (d === 2 && (m.backs | 0) < 2 && R() < 0.6 && stepAway(m)) {
      m.backs = (m.backs | 0) + 1;
      return;
    }
    if (d <= 2) {
      m.backs = 0;
      return stepToward(m);
    }
    if (d > B.lr || !seenM) return stepToward(m);
    if (R() < 0.3) return stepToward(m);
    return;
  }
  if (m.flee > 0) {
    m.flee--;
    if (stepAway(m)) return;
  }
  if (B.blink) {
    m.bk = (m.bk | 0) + 1;
    if (d > 2 && m.bk >= 5 && seesP(m, d)) {
      const sp = shuffle(WAYS.slice())
        .map(([dx, dy]) => ({ x: P.x + dx, y: P.y + dy }))
        .find(q => canStep(q.x, q.y, P) && !itemAt(q.x, q.y));
      if (sp) {
        m.bk = 0;
        snd('blink', sp.x, sp.y);
        addBurst(m.x, m.y, '#c08cff', 8);
        blinkTo(m, sp.x, sp.y);
        addBurst(sp.x, sp.y, '#c08cff', 10);
        if (vis[I(sp.x, sp.y)]) log(`${cap(nm(m))} steps out of nowhere beside you!`, 'bad');
        return;
      }
    }
  }
  if (B.erratic && R() < 0.45) return randomStep(m);
  if (B.ranged) {
    if (d === 1) {
      if (R() < 0.5 && stepAway(m)) return;
      return hitP(m);
    }
    // rest: full turns a shooter waits between shots, in your turns, however fast it acts.
    if (seenM && d <= B.ranged && RUN.turn >= (m.shotT | 0)) {
      if (B.rest) m.shotT = RUN.turn + B.rest + 1;
      return shootP(m, B.fire ? 'fire' : 'arrow');
    }
  }
  if (B.caster) {
    if (m.cd > 0) m.cd--;
    if (seenM && d > 1 && d <= 6 && m.cd <= 0) {
      m.cd = 3;
      return shootP(m, 'hex');
    }
  }
  if (!B.ranged) {
    const als = (RUN.allies || []).filter(a => !a.dead && man(a, m) === 1 && !(a.x === P.x && a.y === P.y)),
      al = als.find(a => a.champ || (a.tr && a.tr.indexOf('guard') >= 0)) || als[0];
    if (al && (d > 1 || R() < (al.champ || (al.tr && al.tr.indexOf('guard') >= 0) ? 0.75 : 0.4)))
      return hitAlly(m, al);
  }
  if (d === 1) return hitP(m);
  if (B.phase) return phaseStep(m);
  stepToward(m);
}
