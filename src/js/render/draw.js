/* ---------- drawing ---------- */
let zoom = clamp(+(LS.get('ld_zoom') || 0) | 0, -4, 5);
function resize() {
  const W = stage.clientWidth,
    H = stage.clientHeight;
  DPR = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.max(1, Math.round(W * DPR));
  cv.height = Math.max(1, Math.round(H * DPR));
  const fit = Math.floor(Math.min(W / MW, H / MH));
  TS = clamp(Math.max(fit, W < 600 ? 24 : 30) + zoom * 4, 12, 60);
  sheetsFit();
}
function setZoom(z) {
  const o = zoom;
  zoom = clamp(z, -4, 5);
  LS.set('ld_zoom', zoom);
  resize();
  if (zoom !== o) tutEv('zoom');
}
const stageRO = new ResizeObserver(resize);
stageRO.observe(stage);
resize();
const mix = (a, b, t) =>
  `rgb(${(a[0] + (b[0] - a[0]) * t) | 0},${(a[1] + (b[1] - a[1]) * t) | 0},${(a[2] + (b[2] - a[2]) * t) | 0})`;
function tile(i, x, y, px, py, L, t, pal, bi) {
  const n = noise[i],
    tt = tiles[i],
    v = L > 0,
    T = TS,
    u = Math.max(1, T >> 4);
  if (tt === 3) {
    const w = 0.5 + 0.5 * Math.sin(t / 380 + n * 9);
    cx.fillStyle = v ? mix([200, 66, 22], [255, 170, 62], w) : mix([92, 34, 18], [124, 54, 24], w);
    cx.fillRect(px, py, T, T);
    if (v) {
      cx.fillStyle = 'rgba(255,232,150,.55)';
      const s = Math.max(1, T >> 3);
      cx.fillRect(px + ((n * 997 + t / 60) % 1) * T * 0.8, py + ((n * 577 + t / 90) % 1) * T * 0.8, s, s);
    }
    return;
  }
  if (tt === 4) {
    const w = 0.5 + 0.5 * Math.sin(t / 520 + n * 7 + x * 0.7);
    cx.fillStyle = v
      ? mix([22, 64, 104], [70, 150, 196], L * (0.65 + w * 0.35))
      : mix([18, 32, 52], [24, 42, 64], w);
    cx.fillRect(px, py, T, T);
    if (v) {
      cx.fillStyle = `rgba(200,236,255,${0.16 + 0.14 * w})`;
      cx.fillRect(px + T * 0.12, py + T * (0.28 + 0.18 * w), T * 0.5, u);
      cx.fillRect(px + T * 0.42, py + T * (0.68 - 0.14 * w), T * 0.42, u);
    }
    return;
  }
  if (tt === 6) {
    cx.fillStyle = v ? mix(pal.fl[0], pal.fl[1], L * 0.8) : `rgb(${pal.mf[0]},${pal.mf[1]},${pal.mf[2]})`;
    cx.fillRect(px, py, T, T);
    const bw = Math.max(2, Math.round(T * 0.1));
    cx.fillStyle = v ? '#1d1b24' : '#15131a';
    for (let k = 1; k <= 3; k++) cx.fillRect(px + Math.round((T * k) / 4 - bw / 2), py, bw, T);
    cx.fillRect(px, py + Math.round(T * 0.14), T, bw);
    cx.fillRect(px, py + Math.round(T * 0.78), T, bw);
    if (v) {
      cx.fillStyle = 'rgba(210,200,225,.4)';
      for (let k = 1; k <= 3; k++) cx.fillRect(px + Math.round((T * k) / 4 - bw / 2), py, 1, T);
    }
    return;
  }
  if (tt === 0 || tt === 5) {
    cx.fillStyle = v ? mix(pal.wa[0], pal.wa[1], L * (0.88 + n * 0.12)) : mix(pal.mw, pal.mw, 0);
    cx.fillRect(px, py, T, T);
    const face = y + 1 < MH && !solid(I(x, y + 1));
    if (face) {
      cx.fillStyle = v ? mix(pal.fa[0], pal.fa[1], L) : mix(pal.mfa, pal.mfa, 0);
      cx.fillRect(px, py + Math.round(T * 0.62), T, T - Math.round(T * 0.62));
    }
    cx.fillStyle = 'rgba(0,0,0,.22)';
    if (bi === 1) {
      cx.fillStyle = 'rgba(0,0,0,.2)';
      cx.fillRect(px + T * (0.1 + n * 0.4), py + T * (0.12 + n * 0.2), T * 0.32, T * 0.18);
      cx.fillRect(px + T * (0.5 - n * 0.3), py + T * (0.4 + n * 0.1), T * 0.26, T * 0.14);
      if (v && n > 0.7) {
        cx.fillStyle = 'rgba(126,224,106,.45)';
        cx.fillRect(px + T * 0.2, py + T * 0.5, u * 2, u * 2);
      }
    } else if (bi === 2) {
      cx.fillRect(px + (T >> 1), py, 1, face ? Math.round(T * 0.62) : T);
      cx.fillStyle = 'rgba(255,220,180,.25)';
      cx.fillRect(px + T * 0.18, py + T * 0.16, u * 2, u * 2);
      cx.fillRect(px + T * 0.7, py + T * 0.16, u * 2, u * 2);
    } else if (bi === 4) {
      cx.strokeStyle = 'rgba(170,140,255,.32)';
      cx.lineWidth = 1;
      cx.beginPath();
      cx.moveTo(px + T * n, py);
      cx.lineTo(px + T * (0.3 + n * 0.4), py + T * 0.5);
      cx.lineTo(px + T * (1 - n * 0.5), py + T * 0.62);
      cx.stroke();
    } else if (bi === 5) {
      const h = Math.round(T * 0.5);
      cx.fillRect(px, py + h, T, 1);
      cx.fillRect(px + (y & 1 ? T >> 2 : (3 * T) >> 2), py, 1, h);
    } else {
      const h = Math.round(T * 0.31),
        o = y & 1 ? T >> 1 : 0;
      cx.fillRect(px, py + h, T, 1);
      cx.fillRect(px + ((o + (T >> 2)) % T), py, 1, h);
      cx.fillRect(px + ((o + Math.round(T * 0.75)) % T), py + h, 1, h);
    }
    if (tt === 5 && v) {
      cx.strokeStyle = 'rgba(8,5,12,.9)';
      cx.lineWidth = Math.max(1.5, T / 12);
      cx.beginPath();
      cx.moveTo(px + T * 0.32, py + T * 0.08);
      cx.lineTo(px + T * 0.48, py + T * 0.36);
      cx.lineTo(px + T * 0.36, py + T * 0.58);
      cx.lineTo(px + T * 0.58, py + T * 0.9);
      cx.moveTo(px + T * 0.48, py + T * 0.36);
      cx.lineTo(px + T * 0.7, py + T * 0.42);
      cx.stroke();
      cx.strokeStyle = 'rgba(255,217,168,.28)';
      cx.lineWidth = 1;
      cx.beginPath();
      cx.moveTo(px + T * 0.34 + 1, py + T * 0.08);
      cx.lineTo(px + T * 0.5 + 1, py + T * 0.36);
      cx.lineTo(px + T * 0.38 + 1, py + T * 0.58);
      cx.stroke();
    }
    return;
  }
  cx.fillStyle = v
    ? mix(pal.fl[0], pal.fl[1], L * (0.8 + n * 0.2))
    : `rgb(${(pal.mf[0] + n * 7) | 0},${(pal.mf[1] + n * 6) | 0},${(pal.mf[2] + n * 8) | 0})`;
  cx.fillRect(px, py, T, T);
  const fs = fstyle[i],
    fa = v ? 1 : 0.45;
  if (fs === 1) {
    cx.fillStyle = `rgba(124,28,40,${0.55 * fa})`;
    cx.fillRect(px, py, T, T);
    cx.fillStyle = `rgba(240,197,72,${0.4 * fa})`;
    if (!inb(x - 1, y) || fstyle[I(x - 1, y)] !== 1) cx.fillRect(px + u, py, u, T);
    if (!inb(x + 1, y) || fstyle[I(x + 1, y)] !== 1) cx.fillRect(px + T - 2 * u, py, u, T);
    if (!inb(x, y - 1) || fstyle[I(x, y - 1)] !== 1) cx.fillRect(px, py + u, T, u);
    if (!inb(x, y + 1) || fstyle[I(x, y + 1)] !== 1) cx.fillRect(px, py + T - 2 * u, T, u);
  } else if (fs === 2) {
    cx.fillStyle = (x + y) & 1 ? `rgba(0,0,0,${0.22 * fa})` : `rgba(255,240,220,${0.06 * fa})`;
    cx.fillRect(px, py, T, T);
  } else if (fs === 3) {
    cx.fillStyle = `rgba(90,170,90,${0.2 * fa})`;
    cx.fillRect(px, py, T, T);
    cx.fillStyle = `rgba(150,230,120,${0.45 * fa})`;
    cx.fillRect(px + T * n, py + T * (1 - n) * 0.8, u * 2, u * 2);
    cx.fillRect(px + T * (1 - n) * 0.8, py + T * n * 0.7, u * 2, u * 2);
  } else if (fs === 5) {
    cx.fillStyle = `rgba(0,0,0,${0.45 * fa})`;
    cx.fillRect(px + T * 0.14, py + T * 0.14, T * 0.72, T * 0.72);
    cx.fillStyle = `rgba(255,${(110 + (reduced ? 0 : 40 * Math.sin(t / 260 + x + y))) | 0},40,${0.35 * fa})`;
    cx.fillRect(px + T * 0.28, py + T * 0.28, T * 0.44, T * 0.44);
    cx.fillStyle = `rgba(0,0,0,${0.5 * fa})`;
    cx.fillRect(px + T * 0.14, py + T * 0.47, T * 0.72, Math.max(1, T >> 4));
    cx.fillRect(px + T * 0.47, py + T * 0.14, Math.max(1, T >> 4), T * 0.72);
  } else if (fs === 9) {
    cx.fillStyle = `rgba(74,52,26,${0.72 * fa})`;
    cx.fillRect(px, py, T, T);
    cx.fillStyle = `rgba(150,112,62,${0.5 * fa})`;
    const b = reduced ? 0 : 0.5 + 0.5 * Math.sin(t / 500 + x * 1.7 + y);
    cx.fillRect(px + T * (0.2 + n * 0.4), py + T * (0.25 + n * 0.3), u * 2 * (1 + b), u * 2 * (1 + b));
    cx.fillRect(px + T * (0.65 - n * 0.3), py + T * (0.6 + n * 0.15), u * 2, u * 2);
  } else if (fs === 10) {
    cx.fillStyle = `rgba(170,220,250,${0.35 * fa})`;
    cx.fillRect(px, py, T, T);
    cx.fillStyle = `rgba(240,252,255,${0.45 * fa})`;
    cx.fillRect(px + T * (0.15 + n * 0.3), py + T * 0.2, T * 0.3, u);
    cx.fillRect(px + T * 0.5, py + T * (0.55 + n * 0.2), T * 0.3, u);
  } else if (fs === 11) {
    cx.strokeStyle = `rgba(40,70,30,${0.95 * fa})`;
    cx.lineWidth = Math.max(1.5, T / 12);
    cx.beginPath();
    cx.moveTo(px + T * 0.15, py + T * 0.85);
    cx.lineTo(px + T * 0.5, py + T * 0.2);
    cx.lineTo(px + T * 0.85, py + T * 0.85);
    cx.moveTo(px + T * 0.3, py + T * 0.55);
    cx.lineTo(px + T * 0.7, py + T * 0.55);
    cx.stroke();
    cx.fillStyle = `rgba(210,60,60,${0.85 * fa})`;
    cx.fillRect(px + T * 0.47, py + T * 0.17, u * 2, u * 2);
    cx.fillRect(px + T * 0.14, py + T * 0.8, u * 2, u * 2);
    cx.fillRect(px + T * 0.82, py + T * 0.8, u * 2, u * 2);
  } else if (fs === 8) {
    cx.fillStyle = `rgba(30,18,16,${0.55 * fa})`;
    cx.fillRect(px, py, T, T);
    cx.strokeStyle = `rgba(255,120,50,${(0.45 + (reduced ? 0 : 0.15 * Math.sin(t / 400 + x))) * fa})`;
    cx.lineWidth = Math.max(1, T / 16);
    cx.beginPath();
    cx.moveTo(px + T * 0.1, py + T * 0.3);
    cx.lineTo(px + T * 0.45, py + T * 0.42);
    cx.lineTo(px + T * 0.6, py + T * 0.2);
    cx.moveTo(px + T * 0.45, py + T * 0.42);
    cx.lineTo(px + T * 0.5, py + T * 0.85);
    cx.moveTo(px + T * 0.6, py + T * 0.6);
    cx.lineTo(px + T * 0.9, py + T * 0.7);
    cx.stroke();
  } else if (fs === 4) {
    cx.fillStyle = `rgba(0,0,0,${0.3 * fa})`;
    for (let k = 1; k < 3; k++) {
      cx.fillRect(px + Math.round((T * k) / 3), py, 1, T);
      cx.fillRect(px, py + Math.round((T * k) / 3), T, 1);
    }
  } else if (bi === 1) {
    if (n > 0.55) {
      cx.fillStyle = `rgba(110,190,90,${0.35 * fa})`;
      cx.fillRect(px + T * n * 0.7, py + T * (1 - n) * 1.4, u * 2, u * 2);
    }
  } else if (bi === 2) {
    cx.strokeStyle = `rgba(0,0,0,${0.22 * fa})`;
    cx.lineWidth = 1;
    cx.beginPath();
    cx.moveTo(px, py + T * 0.5);
    cx.lineTo(px + T * 0.5, py);
    cx.moveTo(px + T * 0.5, py + T);
    cx.lineTo(px + T, py + T * 0.5);
    cx.stroke();
  } else if (bi === 4) {
    if (n > 0.8) {
      cx.fillStyle = `rgba(200,190,255,${0.5 * fa})`;
      cx.fillRect(px + T * n * 0.8, py + T * (1 - n) * 3.5, u, u);
    }
    cx.fillStyle = 'rgba(0,0,0,.2)';
    cx.fillRect(px, py, T, 1);
    cx.fillRect(px, py, 1, T);
  } else if (bi === 5) {
    cx.strokeStyle = `rgba(90,60,30,${0.28 * fa})`;
    cx.lineWidth = 1;
    cx.beginPath();
    cx.moveTo(px, py + T * (0.35 + n * 0.2));
    cx.quadraticCurveTo(px + T * 0.5, py + T * (0.2 + n * 0.2), px + T, py + T * (0.35 + n * 0.2));
    cx.stroke();
  } else {
    cx.fillStyle = 'rgba(0,0,0,.2)';
    cx.fillRect(px, py, T, 1);
    cx.fillRect(px, py, 1, T);
  }
  if (n > 0.86 && !fs) {
    cx.fillStyle = 'rgba(0,0,0,.25)';
    cx.fillRect(
      px + Math.round(T * n * 0.6),
      py + Math.round(T * (1 - n) * 3),
      Math.max(1, T >> 3),
      Math.max(1, T >> 3)
    );
  }
  if (tt === 2) {
    const a = Math.round(T * 0.14),
      w = T - 2 * a;
    cx.fillStyle = '#0d0910';
    cx.fillRect(px + a, py + a, w, w);
    for (let k = 0; k < 3; k++) {
      cx.fillStyle = v ? mix([60, 48, 58], [160, 132, 112], L * (1 - k * 0.28)) : 'rgb(58,50,68)';
      cx.fillRect(
        px + a + k * Math.round(T * 0.08),
        py + a + Math.round(T * 0.1) + k * Math.round(T * 0.22),
        w - k * Math.round(T * 0.16),
        Math.max(1, Math.round(T * 0.1))
      );
    }
    cx.strokeStyle = RUN.bossAlive
      ? 'rgba(229,65,79,.7)'
      : RUN.lair
        ? 'rgba(255,138,90,.7)'
        : v
          ? 'rgba(63,207,156,.6)'
          : 'rgba(63,207,156,.3)';
    cx.lineWidth = 1;
    cx.strokeRect(px + a + 0.5, py + a + 0.5, w - 1, w - 1);
  }
}
// sq squashes the sprite from its feet: above 0 wider and shorter (a hit landing). rot leans it
// around its feet (radians).
// A figure with a strip (HART) is drawn from it instead: frame k, or how it stands at rest.
function spr(name, px, py, flip, alpha, flash, scale, sq, rot, k) {
  const art = HART[name] && heroArt(name);
  if (art) return artSpr(art, name, k || 0, px, py, flip, alpha, flash, scale, sq, rot);
  const s = sprite(name),
    S = TS * (scale || 1);
  cx.save();
  cx.globalAlpha = alpha;
  cx.translate(px + TS / 2, py + TS / 2 + S / 2);
  if (rot) cx.rotate(rot);
  cx.scale((flip ? -1 : 1) * (1 + (sq || 0)), 1 - (sq || 0) * 0.8);
  cx.drawImage(s.c, -S / 2, -S, S, S);
  if (flash > 0) {
    cx.globalAlpha = alpha * Math.min(1, flash);
    cx.drawImage(s.w, -S / 2, -S, S, S);
  }
  cx.restore();
}
// Which frame to show: the default pose, or the 3, 4 or 6 frames of an attack or ability just after it.
// ART_T holds when each frame ends (ms), by how many frames the animation has; a strip's T has its exceptions.
// The action frame (the second of 4, the third of 6) starts just as the lunge lands (FXC.lunge).
const ART_T = { 3: [90, 230, 380], 4: [60, 200, 300, 420], 6: [30, 60, 200, 290, 360, 430] };
// A crit winds up for CRIT_UP ms more, so its glint and leap show, and its blow is held longer.
const CRIT_T = [60, 130, 300, 400, 490, 570],
  CRIT_UP = 70;
// Which strip a figure uses: a raised thrall looks like what it was, a companion like its kind.
// The Necromancer in his bone armour has a figure of his own, if the graphics card draws them.
const boned = e => e === P && P.mail && P.cls === 'necro' && camera && heroArt('necro_mail3d');
// The Beast tamer after his spear has left the hand, likewise.
const unarmed = e =>
  e === P && P.cls === 'tamer' && RUN.spear && !(now() < RUN.spear._t) && camera && heroArt('tamer_bare3d');
const artName = e => (boned(e) ? 'necro_mail3d' : unarmed(e) ? 'tamer_bare3d' : name3d(artName0(e)));
const artName0 = e =>
  e === P ? P.cls : e.t === 'slime' && e.gen ? slimeArt(e) : e.src && !e.pet ? e.src : e.t || 'thrall';
// A slime is smaller each time it has split (gen), once the picture has got that far.
const slimeArt = e => 'slime' + (e.gen - (splitting(e) ? 1 : 0) || '');
// A slime tearing in two (9.8). The rules split it at once; its picture stretches toward the new tile for
// SPLIT_T, and the new slime (_bud) is not drawn until it comes loose and slides the rest of the way.
const SPLIT_T = [80, 160, 235, 300],
  SPLIT_MS = SPLIT_T[3],
  // How far apart the two are in each frame, in tiles: sideways and up or down (as drawn, mon-anim.js).
  SPLIT_X = 27 / 31.7,
  SPLIT_Y = [0, 7, 15, 22].map(n => n / 31.7);
const budding = c => !!(c._bud && !c.dead && c._slide && !c._slide.on && now() < c._slide.t + 100);
const splitting = e => !!(e._split && budding(e._split.c));
const splitK = (e, t) => SPLIT_T.findIndex((end, k) => t - e._split.t < end || k === 3);
function splitFx(m, c) {
  const x0 = m.x,
    y0 = m.y,
    dx = c.x - x0,
    dy = c.y - y0,
    t = fxT(),
    k = dx ? SPLIT_X : SPLIT_Y[3];
  m._split = { c, t, dx, dy };
  c._bud = 1;
  c._dx = x0;
  c._dy = y0;
  slideTo(c, x0 + dx * k, y0 + dy * k, t + SPLIT_MS, 110);
  aside(SPLIT_MS, () => {
    monAnim(m, 'land');
    monAnim(c, 'land');
    if (!reduced && onScreen(x0, y0))
      for (let i = 0; i < 9; i++)
        FX.parts.push({
          x: x0 + 0.5 + dx * k * 0.5 + (RC() - 0.5) * 0.3,
          y: y0 + 0.7 + dy * k * 0.5,
          vx: (RC() - 0.5) * 2.2,
          vy: -1 - RC() * 1.6,
          c: RC() < 0.6 ? '#6fd6cf' : '#c5fbf0',
          t: fxT(),
          life: 320 + RC() * 200,
          s: 0.07
        });
  });
  fxSplit = Math.max(fxSplit, t + SPLIT_MS);
}
// The move e is in. Its next one may be planned but not begun: until then it finishes the one before.
function artOn(e, t) {
  let a = e._art;
  while (a && t < a.t && a.prev) a = a.prev;
  return a;
}
function artFrame(e, t) {
  const A = HART[artName(e)],
    k = artFrame0(e, t);
  // Tearing in two is only photographed from the side.
  return A && A.dirs && !(splitting(e) && t >= e._split.t) ? k + headView(A, e) : k;
}
function artFrame0(e, t) {
  const A = HART[artName(e)];
  if (!A) return 0;
  if (splitting(e) && t >= e._split.t) return A.anims[e._split.dy ? 'splitup' : 'split'][splitK(e, t)];
  // The Minotaur scrapes the ground until it charges, then runs until it gets there.
  if (A.anims.charge && A.anims.paw) {
    const s = e._slide;
    if (s && !s.drag && s.on) return A.anims.charge[((t / 60) | 0) % 4];
    if (e.chg || (s && !s.drag)) return A.anims.paw[((t / 150) | 0) % 4];
  }
  // The Forge Tyrant runs while he charges (goTurn, combat/miniboss.js).
  if (e._slide && e._slide.run && e._slide.on) return A.walk[((t / 70) | 0) % A.walk.length];
  const a = artOn(e, t),
    f = a && A.anims[a.id];
  if (e === P && P._push && !(f && t >= a.t)) return pushFrame(A, t);
  // The Warden keeps his eyes on you until the gaze strikes.
  if (e.gz && A.anims.gaze && !(a && a.id === 'gaze' && t < a.t + 400))
    return A.anims.gaze[5 + (((t / 160) | 0) % 2)];
  if (!f || t < a.t) return artLoop(A, e, t);
  let q = t - a.t;
  // Art with more frames keeps the plain strip's timing, so blows land when the game expects them. A move timed by
  // distance (Chain hook) stretches its frames the same way.
  const old =
    (A.dirs && HART[plainName(artName(e))]?.T?.[a.id]) ||
    (a.id === 'crit' ? CRIT_T : a.id === 'dodge' ? DODGE_T : ART_T[6]);
  if (A.dirs && a.T && a.T.length === 6 && f.length !== 6) {
    const i = a.T.findIndex(end => q < end),
      s = (L, i) => L[i - 1] || 0;
    q = i < 0 ? 1e9 : s(old, i) + ((q - s(a.T, i)) / (a.T[i] - s(a.T, i))) * (old[i] - s(old, i));
  }
  const T = [a.T, A.T && A.T[a.id], ART_T[f.length]].find(l => l && l.length === f.length),
    k = T.findIndex(end => q < end);
  if (k < 0) {
    if (a === e._art) e._art = null;
    return artLoop(A, e, t);
  }
  // Already walking on: the legs take over once the blow has landed.
  const m = e._mv;
  if (
    (A.dirs && f.length > 6 ? q >= old[old.length > 4 ? 2 : 1] : k > (f.length > 4 ? 2 : 1)) &&
    A.walk &&
    m &&
    m.hop &&
    !m.done &&
    m.t0 > a.t
  )
    return artLoop(A, e, t);
  return f[k];
}
// No attack or ability playing: half the walk cycle per step (the other half on the other foot), else breathing.
function artLoop(A, e, t) {
  const m = e._mv;
  if (A.walk && m && m.hop && !m.done) {
    const n = A.walk.length / 2;
    return A.walk[(m.foot ? n : 0) + Math.max(0, Math.min(n - 1, (((t - m.h0) / m.hopT) * n) | 0))];
  }
  if (!A.idle) return 0;
  // Statues and stunned foes hold still, sleepers breathe slowly, and no two breathe in step.
  if (e.stun > 0 || (e !== P && e.st === 'statue' && !e.awake)) return A.idle[0];
  if (e !== P && e._ph == null) e._ph = (RC() * 960) | 0;
  // A breath takes about a second, twice that asleep.
  const beatT =
    (e !== P && MON[e.t] && !e.awake && (e.st || 'sleep') === 'sleep' ? 1920 : 960) / A.idle.length;
  return A.idle[(((t + (e._ph || 0)) / beatT) | 0) % A.idle.length];
}
// T: when each frame ends, for an ability whose length depends on the distance (Chain hook).
function artAnim(id, T) {
  const { anims } = HART[name3d(P.cls)] || HART[P.cls] || { anims: {} };
  // Only the graphics card has the throw.
  if (id === 'spear' && !anims.spear) id = 'attack';
  if (anims[id] != null) P._art = { id, t: now(), T };
}
// The hero gets out of the way of m's blow or shot, on the timeline: crouched just before it lands and gone
// as it does. Turned to m while it lasts (face), so the hop always goes away from it. Several dodges can wait
// in one turn, each after the one before. Looks only: nothing waits for it.
const DODGE_T = [30, 60, 210, 290, 350, 410];
function dodgeAnim(m) {
  const A = HART[P.cls],
    a = P._art,
    n = now();
  if (!A || !A.anims.dodge) return;
  P._art = {
    id: 'dodge',
    t: Math.max(n, fxT() - DODGE_T[1]),
    T: DODGE_T,
    face: Math.sign(m.x - P.x) || P.face,
    hd: ring4(m.x - P.x, m.y - P.y),
    prev: a && a.t <= n ? { ...a, prev: null } : a
  };
}
// A monster or ally starts a move, on the timeline: call it before the beat that its blow, shot or spell waits
// for. Names are the strip's (mon-anim.js); one without that move just skips it.
function monAnim(e, id, T) {
  const A = HART[artName(e)],
    a = e._art;
  if (!A || !A.anims[id]) return;
  e._art = { id, t: fxT(), T, prev: a && a.t <= now() ? { id: a.id, t: a.t, T: a.T } : a ? a.prev : null };
}
// What a shooter plays when it attacks from afar.
const shotAnim = B => (B.lob ? 'throw' : B.caster ? 'cast' : B.fire ? 'fire' : 'shoot');
// Bosses wind up longer than FXC.lunge before a pattern, a breath or a call. windup: when the action starts.
const BOSS_T = [140, 420, 640, 820],
  BOSS_UP = BOSS_T[0];
// Boss strips are drawn at full size, so MON's sc (for the old sprites) does not apply to them.
const figSc = (name, sc) => (HART[name] && MON[plainName(name)] && MON[plainName(name)].boss ? 1 : sc);
// How far the top of a resting figure stands above the top edge of its tile (tiles).
const figTop = (name, sc) => (HART[name] && HART[name].top ? HART[name].top * figSc(name, sc) - 0.9 : 0);
// Same placement rules as spr(), but the figure is size tiles tall with its feet 0.1 tile above
// the tile's bottom edge (as the art studio previews it).
// line: the colour of an outline, or nothing.
function artSpr(c, cls, k, px, py, flip, alpha, flash, scale, sq, rot, line) {
  const A = HART[cls],
    H = TS * A.size * (scale || 1),
    fw = A.fw;
  cx.save();
  cx.globalAlpha = alpha;
  cx.translate(px + TS / 2, py + TS * (0.9 - A.lift));
  if (rot) cx.rotate(rot);
  cx.scale((flip ? -1 : 1) * (1 + (sq || 0)), 1 - (sq || 0) * 0.8);
  if (line && A.cut) drawLine(c.img, A, cls, k, -H / 2, -H, H, line);
  putFrame(cx, c.img, A, k, -H / 2, -H, H);
  const rl = c.r ? rageLook() : '';
  if (rl) {
    cx.globalAlpha = alpha * 0.08 * +rl.slice(2);
    if (A.cut) cx.drawImage(inkFrame(c.img, A, k, '#ff2d1f'), -H / 2, -H, H, H);
    else cx.drawImage(c.r, k * fw, 0, fw, fw, -H / 2, -H, H, H);
    cx.globalAlpha = alpha;
  }
  if (flash > 0) {
    cx.globalAlpha = alpha * Math.min(1, flash);
    if (A.cut) cx.drawImage(inkFrame(c.img, A, k, '#fff'), -H / 2, -H, H, H);
    else cx.drawImage(artWhite(c), k * fw, 0, fw, fw, -H / 2, -H, H, H);
  }
  cx.restore();
}
function shadow(px, py, sc) {
  cx.fillStyle = 'rgba(0,0,0,.35)';
  cx.beginPath();
  cx.ellipse(px + TS / 2, py + TS * 0.88, TS * 0.3 * sc, TS * 0.09 * sc, 0, 0, 6.3);
  cx.fill();
}
function txt(s, x, y, col, size, alpha) {
  cx.save();
  cx.globalAlpha = alpha == null ? 1 : alpha;
  cx.font = `700 ${size}px Rubik,system-ui,sans-serif`;
  cx.textAlign = 'center';
  cx.textBaseline = 'middle';
  cx.lineWidth = 3;
  cx.lineJoin = 'round';
  cx.strokeStyle = 'rgba(10,6,14,.92)';
  cx.strokeText(s, x, y);
  cx.fillStyle = col;
  cx.fillText(s, x, y);
  cx.restore();
}
function ent(e, t) {
  const isP = e === P,
    B = isP ? null : MON[e.t],
    el = !isP && isElite(e),
    sc = B && B.boss ? B.sc : el ? 1.12 : 1;
  let px = OX + e._dx * TS,
    py = OY + e._dy * TS;
  if (isP) {
    px = snap(px + camFx);
    py = snap(py + camFy);
  }
  const bv = bumpVec(e, t);
  if (bv) {
    px += bv[0] * TS;
    py += bv[1] * TS;
  }
  const ho = hitOff(e, t),
    sp = stepPose(e, t),
    sq = (ho ? ho.sq : 0) + (sp ? sp.sq : 0);
  if (ho) {
    px += ho.x * TS;
    py += ho.y * TS;
  }
  // A leap (e._jump): the figure flies from where it was in an arc; its shadow stays on the floor.
  let jh = sp ? sp.h * TS : 0;
  if (e._jump) {
    const j = e._jump,
      q = (t - j.t) / j.dur;
    if (q >= 1) e._jump = null;
    else {
      const k = Math.max(0, q);
      px = OX + (j.x0 + (e.x - j.x0) * k) * TS;
      py = OY + (j.y0 + (e.y - j.y0) * k) * TS;
      jh = Math.sin(k * Math.PI) * TS * j.h;
      e._dx = e.x;
      e._dy = e.y;
    }
  }
  // Tearing in two: it faces the way it stretches. Downward it is drawn from the lower half.
  const tear = !isP && splitting(e) && t >= e._split.t ? e._split : null,
    act = isP && artOn(e, t),
    A3 = HART[artName(e)],
    flip =
      tear && tear.dx ? tear.dx < 0 : A3 && A3.dirs ? false : ((act && t >= act.t && act.face) || e.face) < 0;
  if (tear && tear.dy > 0) py += SPLIT_Y[splitK(e, t)] * TS;
  const fl = flashK(e._flash, t);
  const ghost = isP && hidP();
  if (!ghost) shadow(px, py, sc);
  const ring = c => {
    cx.strokeStyle = c;
    cx.lineWidth = Math.max(1.2, TS * 0.05);
    cx.beginPath();
    cx.ellipse(px + TS / 2, py + TS * 0.86, TS * 0.36, TS * 0.12, 0, 0, 6.3);
    cx.stroke();
  };
  const statue = !isP && !e.awake && e.st === 'statue';
  if (!isP && e.subdued) {
    const pz = 0.55 + 0.45 * Math.sin(t / 140);
    cx.setLineDash([4, 3]);
    ring(`rgba(126,224,106,${pz})`);
    cx.setLineDash([]);
  } else if (ghost) {
    cx.setLineDash([3, 3]);
    ring(`rgba(185,176,196,${reduced ? 0.7 : 0.5 + 0.25 * Math.sin(t / 220)})`);
    cx.setLineDash([]);
  } else if (isP) ring('rgba(255,217,168,.55)');
  else if (e.awake && !el && !B.boss) ring(e.ai === 'search' ? 'rgba(255,209,102,.6)' : 'rgba(229,65,79,.6)');
  if (B && B.boss) {
    const g = cx.createRadialGradient(px + TS / 2, py + TS / 2, 0, px + TS / 2, py + TS / 2, TS * 1.4);
    g.addColorStop(0, `rgba(${B.glow},.3)`);
    g.addColorStop(1, `rgba(${B.glow},0)`);
    cx.fillStyle = g;
    cx.fillRect(px - TS, py - TS, TS * 3, TS * 3);
  }
  if (el) {
    e.afx.forEach((k, j) => {
      cx.strokeStyle = AFX[k].c;
      cx.globalAlpha = 0.85;
      cx.lineWidth = Math.max(1.5, TS * 0.07);
      cx.beginPath();
      cx.ellipse(px + TS / 2, py + TS * 0.86, TS * (0.38 + j * 0.08), TS * (0.13 + j * 0.03), 0, 0, 6.3);
      cx.stroke();
    });
    cx.globalAlpha = 1;
  }
  if (isP && !ghost && gazer()) drawFacing(e, px, py);
  // Bone armour without its own figure: the undead you wear looms pale around you.
  if (isP && P.mail && !boned(e)) {
    const n = name3d(P.mail.src || 'thrall'),
      B = HART[n],
      cube = B && B.dirs;
    spr(
      n,
      px,
      py - TS * 0.12 - jh,
      !cube && e.face < 0,
      0.6,
      Math.max(0.55, fl),
      1.35,
      0,
      0,
      cube ? headView(B, e) : 0
    );
  }
  const fig = artName(e),
    art = HART[fig] && heroArt(fig);
  const pose = [
      px + (!isP && e.subdued && !reduced ? Math.sin(t / 45) * TS * 0.03 : 0),
      py - (sc > 1.2 && !art ? TS * 0.18 : 0) - jh,
      flip,
      ghost
        ? reduced
          ? 0.4
          : 0.34 + 0.1 * Math.sin(t / 260)
        : B && B.phase
          ? 0.8
          : !isP && e.subdued
            ? 0.75
            : 1,
      statue ? 0.62 : fl,
      figSc(fig, sc),
      sq,
      sp ? sp.rot : 0
    ],
    fk = art ? artFrame(e, t) : 0;
  // What it suffers from, behind and over it (status.js).
  const st = statusOf(e, t),
    [bx0, by0, fp, al, , fsc, , lean] = pose,
    body = st && stBody(fig, fk, bx0, by0, fp, al, fsc, sq, lean);
  if (body) statusBack(st, body, t);
  if (art) artSpr(art, fig, fk, ...pose, isP || statue ? '' : foeLine(e));
  else spr(isP ? P.cls + rageLook() + (P.hp <= P.mhp * 0.35 ? '~b' : '') : e.t, ...pose);
  if (body) statusFront(st, body, t);
  if (isP && P.hp <= P.mhp * 0.35 && !reduced && ((t / 90) | 0) % 9 === 0) {
    const d = ((t / 90) | 0) % 4;
    cx.fillStyle = '#9e1f2c';
    cx.fillRect(
      px + TS * (0.38 + 0.08 * d),
      py + TS * (0.72 + 0.04 * (((t / 30) | 0) % 3)),
      Math.max(2, TS * 0.06),
      Math.max(2, TS * 0.08)
    );
  }
  // The figure's middle and half its height, in tiles from the middle of its tile, for what is drawn round it.
  const up = figTop(fig, sc),
    midY = art ? (-0.1 - up) / 2 : sc > 1.2 ? -0.18 : 0,
    half = art ? (0.9 + up) / 2 : 0.5 * sc;
  // A miniboss's weak side (8.8, brighter in 9.0): a thick bar on that edge of its tile and light
  // spilling past it. Exposed, a gold ring all round instead.
  if (!isP && B.mini && e.awake && e.ws != null) {
    const pz = reduced ? 0.9 : 0.7 + 0.3 * Math.sin(t / 170);
    if (isExposed(e)) {
      cx.strokeStyle = `rgba(255,236,150,${pz})`;
      cx.lineWidth = Math.max(3, TS * 0.12);
      cx.beginPath();
      cx.arc(px + TS / 2, py + TS * (0.5 + midY), TS * (half + 0.12 * sc), 0, 6.3);
      cx.stroke();
    } else {
      const [wx, wy] = SIDES[e.ws],
        ex = px + TS / 2 + wx * TS * 0.68 * sc,
        ey = py + TS * (0.5 + midY + (wy < 0 ? -half - 0.36 : wy * (half + 0.18 * sc))),
        g2 = cx.createRadialGradient(ex, ey, 0, ex, ey, TS * 1.1);
      g2.addColorStop(0, `rgba(255,236,150,${0.7 * pz})`);
      g2.addColorStop(1, 'rgba(255,236,150,0)');
      cx.fillStyle = g2;
      cx.fillRect(ex - TS * 1.1, ey - TS * 1.1, TS * 2.2, TS * 2.2);
      const lw = Math.max(4, TS * 0.18),
        len = TS * 1.1 * sc;
      cx.fillStyle = 'rgba(60,40,10,.6)';
      if (wx) cx.fillRect(ex - lw / 2 - 1, ey - len / 2 - 1, lw + 2, len + 2);
      else cx.fillRect(ex - len / 2 - 1, ey - lw / 2 - 1, len + 2, lw + 2);
      cx.fillStyle = `rgba(255,246,200,${pz})`;
      if (wx) cx.fillRect(ex - lw / 2, ey - len / 2, lw, len);
      else cx.fillRect(ex - len / 2, ey - lw / 2, len, lw);
    }
  }
  if (isP) {
    if (ghost && !reduced && RC() < 0.12)
      FX.parts.push({
        x: P._dx + 0.2 + RC() * 0.6,
        y: P._dy + 0.55 + RC() * 0.35,
        vx: (RC() - 0.5) * 0.3,
        vy: -0.5,
        c: RC() < 0.5 ? '#b9b0c4' : '#7d7390',
        t: now(),
        life: 700,
        g: 0
      });
    if (P.burn) embers(P, half);
    if (hasR('aegis') && P.aegis) {
      cx.strokeStyle = 'rgba(90,160,255,.55)';
      cx.lineWidth = Math.max(1, TS * 0.05);
      cx.beginPath();
      cx.arc(px + TS / 2, py + TS / 2, TS * 0.55, 0, 6.3);
      cx.stroke();
    }
    return;
  }
  // The health bar drops when the blow lands, not when it is thrown (_hpT, set in damageMon).
  const hp = e._hpT > t ? e._hp0 : e.hp;
  if (hp < e.mhp) {
    const w = TS * 0.8 * Math.min(1.6, sc),
      h = Math.max(2, Math.round(TS * 0.09)),
      bx = px + TS / 2 - w / 2,
      by = py - (art ? Math.max(0, figTop(fig, sc)) * TS + h + 2 : sc > 1.2 ? TS * 0.55 : h + 2);
    cx.fillStyle = 'rgba(0,0,0,.75)';
    cx.fillRect(bx - 1, by - 1, w + 2, h + 2);
    cx.fillStyle = B.boss ? `rgb(${B.glow})` : el ? AFX[e.afx[0]].c : '#e5414f';
    cx.fillRect(bx, by, w * Math.max(0, hp / e.mhp), h);
  }
  if (e.burn) embers(e, half);
}
// Sparks rising from a burning figure. half: half its height, in tiles.
function embers(e, half) {
  if (reduced || RC() > 0.16) return;
  FX.parts.push({
    x: e._dx + 0.2 + RC() * 0.6,
    y: e._dy + 0.6 - RC() * half,
    vx: (RC() - 0.5) * 0.5,
    vy: -1.6,
    c: RC() < 0.5 ? '#ff9f5a' : '#f5d04a',
    t: now(),
    life: 550,
    g: 0,
    s: 0.06
  });
}
function entAlly(a, t) {
  const shr = a.x === P.x && a.y === P.y;
  let px = OX + a._dx * TS - (shr ? TS * 0.3 : 0),
    py = OY + a._dy * TS + (shr ? TS * 0.12 : 0);
  const bv = bumpVec(a, t);
  if (bv) {
    px += bv[0] * TS;
    py += bv[1] * TS;
  }
  const ho = hitOff(a, t),
    sp = stepPose(a, t);
  if (ho) {
    px += ho.x * TS;
    py += ho.y * TS;
  }
  if (sp) py -= sp.h * TS;
  const fl = flashK(a._flash, t);
  shadow(px, py, 1);
  cx.strokeStyle = 'rgba(126,224,106,.8)';
  cx.lineWidth = Math.max(1.5, TS * 0.06);
  cx.beginPath();
  cx.ellipse(px + TS / 2, py + TS * 0.86, TS * 0.36, TS * 0.12, 0, 0, 6.3);
  cx.stroke();
  const ssc = shr ? 0.72 : 1;
  const fig = artName(a),
    k = artFrame(a, t),
    f = !(HART[fig] && HART[fig].dirs) && a.face < 0,
    asc = (a.kind === 'troll' && !HART.troll ? 1.1 : 1) * ssc;
  if (a.src && !a.pet) spr(fig, px, py, f, 0.92, Math.max(0.38, fl * 0.85), ssc, 0, 0, k);
  else spr(fig, px, py, f, 1, fl * 0.85, asc, 0, 0, k);
  heldSpear(a, px, py);
  if (a.hp < a.mhp) {
    const w = TS * 0.8,
      h = Math.max(2, Math.round(TS * 0.09)),
      bx = px + TS * 0.1,
      by = py - Math.max(0, figTop(fig, ssc)) * TS - h - 2;
    cx.fillStyle = 'rgba(0,0,0,.75)';
    cx.fillRect(bx - 1, by - 1, w + 2, h + 2);
    cx.fillStyle = '#7ee06a';
    cx.fillRect(bx, by, w * Math.max(0, a.hp / a.mhp), h);
  }
}
let lastT = 0;
// Frames run on the presentation clock (now()), so a hit stop holds every picture still.
function frame() {
  const t = now(),
    dt = Math.min(0.05, Math.max(0, (t - lastT) / 1000));
  lastT = t;
  try {
    newsTick();
    // The start screen covers the dungeon.
    if (modal === 'camp') drawStart(performance.now());
    else if (modal === 'defeat') drawDefeat(performance.now());
    else if (RUN && P) {
      campDrop();
      draw(t, dt);
      liveWarm();
    }
  } catch (e) {
    console.error(e);
  }
  requestAnimationFrame(frame);
}
let camFx = 0,
  camFy = 0;
const snap = v => Math.round(v * DPR) / DPR;
// Where the map's corner sits when the view centres on tile (x, y), kept inside the map's edges.
function viewAt(x, y, W, H) {
  const mw = MW * TS,
    mh = MH * TS;
  return [
    mw <= W ? Math.floor((W - mw) / 2) : clamp(W / 2 - (x + 0.5) * TS, W - mw, 0),
    mh <= H ? Math.floor((H - mh) / 2) : clamp(H / 2 - (y + 0.5) * TS, H - mh, 0)
  ];
}
// Is the figure on the screen, with room for a big one? The Cartographer's map shows the whole floor.
const inView = e => {
  const x = OX + (e._dx + 0.5) * TS,
    y = OY + (e._dy + 0.5) * TS;
  return x > -3 * TS && y > -3 * TS && x < stage.clientWidth + 3 * TS && y < stage.clientHeight + 3 * TS;
};
// Foes you can see that the zoom has left outside the picture: an arrow at the edge, red once they are after you.
function drawOutside(ox, oy) {
  const W = stage.clientWidth,
    H = stage.clientHeight,
    r = 9,
    pad = r + 5;
  for (const m of RUN.mons) {
    if (m.dead || !vis[I(m.x, m.y)] || budding(m) || (m.st === 'statue' && !m.awake)) continue;
    const x = ox + (m._dx + 0.5) * TS,
      y = oy + (m._dy + 0.5) * TS,
      out = TS * 0.2;
    if (x > -out && y > -out && x < W + out && y < H + out) continue;
    const ex = clamp(x, pad, W - pad),
      ey = clamp(y, pad, H - pad);
    cx.save();
    cx.translate(ex, ey);
    cx.rotate(Math.atan2(y - ey, x - ex));
    cx.beginPath();
    cx.moveTo(r, 0);
    cx.lineTo(-r * 0.7, -r * 0.85);
    cx.lineTo(-r * 0.7, r * 0.85);
    cx.closePath();
    cx.lineWidth = 4;
    cx.lineJoin = 'round';
    cx.strokeStyle = 'rgba(10,6,14,.9)';
    cx.stroke();
    cx.fillStyle = m.awake ? '#ff5a4d' : '#cfc3dc';
    cx.fill();
    cx.restore();
  }
}
// The merchant's map is read once his window is closed.
function draw(t, dt) {
  if (P && P._reads && !modal) {
    P._reads = 0;
    useArt('map');
  }
  withFog(t, () => drawAll(t, dt));
}
function drawAll(t, dt) {
  const W = stage.clientWidth,
    H = stage.clientHeight,
    bi = bioNow(),
    pal = PALS[bi];
  // Figures glide to their tiles (moveFig, render/juice.js); the camera springs after the hero.
  // Foes killed by a blow that has yet to land still finish their move.
  for (const e of new Set([P, ...RUN.mons, ...(RUN.allies || []), ...FX.dead.map(d => d.e)])) {
    moveFig(e, t);
    turnHead(e, t);
  }
  camFollow(dt);
  // The floor moves in whole screen pixels. The hero is placed from the exact view instead, or they
  // would tremble by a pixel while the camera runs along.
  const [ex, ey] = viewAt(camX, camY, W, H);
  let ox = snap(ex),
    oy = snap(ey);
  camFx = ex - ox;
  camFy = ey - oy;
  const kv = juiceView(t);
  ox += kv[0];
  oy += kv[1];
  if (FX.shake > 0) {
    if (!reduced) {
      ox += Math.round((RC() - 0.5) * FX.shake);
      oy += Math.round((RC() - 0.5) * FX.shake);
    }
    FX.shake = Math.max(0, FX.shake - dt * 30);
  }
  OX = ox;
  OY = oy;
  cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  cx.imageSmoothingEnabled = false;
  cx.fillStyle = pal.bg;
  cx.fillRect(0, 0, W, H);
  const lr = visP() + 0.9 + (reduced ? 0 : Math.sin(t / 260) * 0.22 + Math.sin(t / 93) * 0.1);
  const x0 = Math.max(0, Math.floor(-ox / TS)),
    x1 = Math.min(MW - 1, Math.ceil((W - ox) / TS)),
    y0 = Math.max(0, Math.floor(-oy / TS)),
    y1 = Math.min(MH - 1, Math.ceil((H - oy) / TS));
  if (TILE_ART) withLava(t, () => drawTiles(t, ox, oy, x0, x1, y0, y1, bi, pal, lr));
  else
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const i = I(x, y);
        if (!seen[i]) continue;
        let L = 0;
        if (show[i]) L = clamp(1 - Math.hypot(x - P._dx, y - P._dy) / lr, 0.16, 1);
        tile(i, x, y, ox + x * TS, oy + y * TS, L, t, pal, bi);
      }
  drawTorchlight(t, ox, oy);
  for (const d of RUN.decor || []) {
    if (d.x < x0 - 1 || d.x > x1 + 1 || d.y < y0 - 1 || d.y > y1 + 1) continue;
    const i = I(d.x, d.y);
    if (!seen[i]) continue;
    const px = ox + d.x * TS,
      py = oy + d.y * TS;
    if (d.k === 'candle' && show[i]) {
      const g = cx.createRadialGradient(px + TS / 2, py + TS * 0.4, 0, px + TS / 2, py + TS * 0.4, TS * 1.1);
      g.addColorStop(0, `rgba(255,190,110,${0.22 + (reduced ? 0 : 0.05 * Math.sin(t / 120 + d.x))})`);
      g.addColorStop(1, 'rgba(255,190,110,0)');
      cx.fillStyle = g;
      cx.fillRect(px - TS * 0.6, py - TS * 0.7, TS * 2.2, TS * 2.2);
    }
    if (TILE_ART && decoProp(d, px, py, t, show[i])) continue;
    const ds = Math.max(9, Math.floor((TS * 0.62) / 9) * 9),
      h = (d.x * 73 + d.y * 37) % 7,
      ox2 = Math.round(((h % 3) - 1) * TS * 0.12),
      oy2 = Math.round((((h >> 1) % 3) - 1) * TS * 0.1),
      sp = decoSprite(d.k);
    cx.save();
    cx.globalAlpha = show[i] ? (d.k === 'candle' ? 1 : 0.85) : 0.35;
    cx.translate(Math.round(px + TS / 2 + ox2), Math.round(py + TS / 2 + oy2));
    if ((d.x * 7 + d.y) % 2 === 1) cx.scale(-1, 1);
    cx.drawImage(sp, -ds / 2, -ds / 2, ds, ds);
    cx.restore();
  }
  for (const sp of RUN.special || []) {
    if (sp.k === 'boulder' || sp.k === 'plates') {
      for (const pl of sp.plates || [sp.plate]) {
        const pi = I(pl.x, pl.y);
        if (!seen[pi]) continue;
        const it = itemAt(pl.x, pl.y),
          dn = sp.done || (it && (it.k === 'crate' || it.k === 'keg' || it.k === 'boulder'));
        const px = ox + pl.x * TS,
          py = oy + pl.y * TS,
          a = show[pi] ? 1 : 0.45;
        if (TILE_ART && prop(dn ? 'plateOn' : 'plate', px, py, t, false, a)) continue;
        cx.globalAlpha = a;
        cx.fillStyle = dn ? '#3a3440' : '#6b6474';
        cx.fillRect(px + TS * 0.12, py + TS * 0.12, TS * 0.76, TS * 0.76);
        cx.fillStyle = dn ? '#2a2530' : '#8c8496';
        cx.fillRect(px + TS * 0.18, py + TS * 0.18, TS * 0.64, TS * 0.64);
        cx.strokeStyle = dn ? '#ffd166' : '#1a1620';
        cx.lineWidth = Math.max(1, TS * 0.05);
        cx.strokeRect(px + TS * 0.18, py + TS * 0.18, TS * 0.64, TS * 0.64);
        cx.globalAlpha = 1;
      }
      const ri2 = I(sp.reset.x, sp.reset.y);
      if (seen[ri2] && !sp.done) {
        const px = ox + (sp.reset.x + 0.5) * TS,
          py = oy + (sp.reset.y + 0.5) * TS;
        cx.globalAlpha = show[ri2] ? 0.9 : 0.4;
        cx.strokeStyle = '#5aa0ff';
        cx.lineWidth = Math.max(2, TS * 0.07);
        cx.beginPath();
        cx.arc(px, py, TS * 0.24, 0.6, 5.6);
        cx.stroke();
        cx.fillStyle = '#5aa0ff';
        cx.beginPath();
        cx.moveTo(px + TS * 0.24 * Math.cos(0.6) + TS * 0.08, py + TS * 0.24 * Math.sin(0.6));
        cx.lineTo(px + TS * 0.24 * Math.cos(0.6) - TS * 0.1, py + TS * 0.24 * Math.sin(0.6) - TS * 0.02);
        cx.lineTo(px + TS * 0.24 * Math.cos(0.6), py + TS * 0.24 * Math.sin(0.6) + TS * 0.12);
        cx.fill();
        cx.globalAlpha = 1;
      }
    }
    if (sp.k === 'runes')
      for (const q of sp.runes) {
        const i = I(q.x, q.y);
        if (!seen[i]) continue;
        const px = ox + (q.x + 0.5) * TS,
          py = oy + (q.y + 0.5) * TS,
          lit = sp.done || sp.lit.indexOf(q.g) >= 0,
          c = lit ? '#ffd166' : '#9e8fb0';
        cx.globalAlpha = show[i] ? 1 : 0.4;
        if (lit) {
          const g3 = cx.createRadialGradient(px, py, 0, px, py, TS * 0.7);
          g3.addColorStop(0, 'rgba(255,209,102,.45)');
          g3.addColorStop(1, 'rgba(255,209,102,0)');
          cx.fillStyle = g3;
          cx.fillRect(px - TS * 0.7, py - TS * 0.7, TS * 1.4, TS * 1.4);
        }
        if (
          TILE_ART &&
          prop(
            'rune' + (q.g > 2 ? 3 : q.g) + (lit ? 'On' : ''),
            px - TS / 2,
            py - TS / 2,
            t,
            false,
            show[i] ? 1 : 0.4
          )
        ) {
          cx.globalAlpha = 1;
          continue;
        }
        cx.fillStyle = 'rgba(20,14,24,.55)';
        cx.beginPath();
        cx.arc(px, py, TS * 0.36, 0, 6.3);
        cx.fill();
        cx.strokeStyle = c;
        cx.fillStyle = c;
        cx.lineWidth = Math.max(1.5, TS * 0.05);
        cx.beginPath();
        cx.arc(px, py, TS * 0.36, 0, 6.3);
        cx.stroke();
        if (q.g === 0) {
          cx.beginPath();
          cx.arc(px, py, TS * 0.2, 0, 6.3);
          cx.fill();
          cx.fillStyle = 'rgba(20,14,24,1)';
          cx.beginPath();
          cx.arc(px + TS * 0.09, py - TS * 0.05, TS * 0.18, 0, 6.3);
          cx.fill();
        } else if (q.g === 1) {
          cx.beginPath();
          cx.arc(px, py, TS * 0.11, 0, 6.3);
          cx.fill();
          for (let k = 0; k < 8; k++) {
            const a = (k * Math.PI) / 4;
            cx.beginPath();
            cx.moveTo(px + Math.cos(a) * TS * 0.16, py + Math.sin(a) * TS * 0.16);
            cx.lineTo(px + Math.cos(a) * TS * 0.27, py + Math.sin(a) * TS * 0.27);
            cx.stroke();
          }
        } else if (q.g === 2) {
          cx.beginPath();
          for (let k = 0; k < 10; k++) {
            const a = -Math.PI / 2 + (k * Math.PI) / 5,
              rr = k % 2 ? TS * 0.1 : TS * 0.25;
            cx.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr);
          }
          cx.closePath();
          cx.fill();
        } else {
          cx.beginPath();
          cx.ellipse(px, py, TS * 0.24, TS * 0.13, 0, 0, 6.3);
          cx.stroke();
          cx.beginPath();
          cx.arc(px, py, TS * 0.07, 0, 6.3);
          cx.fill();
        }
        cx.globalAlpha = 1;
      }
    if (sp.k === 'lock' && sp.s === 0)
      for (const i of sp.doors) {
        if (!seen[i]) continue;
        const x = i % MW,
          y = (i - x) / MW,
          px = ox + x * TS,
          py = oy + y * TS,
          bw = Math.max(2, Math.round(TS * 0.08));
        cx.fillStyle = show[i] ? 'rgba(30,27,36,.9)' : 'rgba(30,27,36,.5)';
        for (let k = 1; k <= 3; k++)
          cx.fillRect(px + Math.round((TS * k) / 4 - bw / 2), py, bw, Math.round(TS * 0.22));
        cx.fillRect(px, py + Math.round(TS * 0.18), TS, bw);
      }
  }
  for (const tr of RUN.traps || []) {
    if (t < tr._at || !tr.seen || !seen[I(tr.x, tr.y)]) continue;
    if (
      TILE_ART &&
      prop(
        tr.own ? 'caltropsOut' : 'trap',
        ox + tr.x * TS,
        oy + tr.y * TS,
        t,
        false,
        show[I(tr.x, tr.y)] ? 1 : 0.45
      )
    )
      continue;
    spr('trap', ox + tr.x * TS, oy + tr.y * TS, false, show[I(tr.x, tr.y)] ? 1 : 0.45, 0, 0.82);
  }
  if (TILE_ART) drawCorpses(t, ox, oy, false);
  else if (P.cls === 'necro')
    for (const c of RUN.corpses || []) {
      if (!show[I(c.x, c.y)] || occupied(c.x, c.y)) continue;
      spr('bones', ox + c.x * TS, oy + c.y * TS + TS * 0.08, false, 0.85, 0, 0.72);
    }
  if (RUN.clouds && RUN.clouds.length) {
    for (const c of RUN.clouds)
      for (let dy = -(c.r || 1); dy <= (c.r || 1); dy++)
        for (let dx = -(c.r || 1); dx <= (c.r || 1); dx++) {
          const x = c.x + dx,
            y = c.y + dy;
          if (!inb(x, y) || !show[I(x, y)] || solid(I(x, y))) continue;
          const px = ox + x * TS,
            py = oy + y * TS;
          cx.fillStyle = `rgba(110,210,90,${reduced ? 0.22 : 0.16 + 0.07 * Math.sin(t / 260 + x + y)})`;
          cx.fillRect(px, py, TS, TS);
        }
  }
  danceTiles(t, ox, oy);
  if (RUN.warn.length) {
    for (const w of RUN.warn) {
      if (!show[I(w.x, w.y)]) continue;
      const rem = w.t - RUN.turn + 1,
        a = (rem <= 1 ? 0.36 : 0.2) + 0.14 * Math.sin(t / (rem <= 1 ? 70 : 140)),
        px = ox + w.x * TS,
        py = oy + w.y * TS;
      cx.fillStyle = w.poison ? `rgba(126,224,106,${a})` : `rgba(240,70,60,${a})`;
      cx.fillRect(px, py, TS, TS);
      cx.strokeStyle = w.poison ? 'rgba(170,255,150,.75)' : 'rgba(255,140,120,.8)';
      cx.lineWidth = 1;
      cx.strokeRect(px + 1.5, py + 1.5, TS - 3, TS - 3);
      if (
        TS >= 18 &&
        !w.bomb &&
        !monAt(w.x, w.y) &&
        !itemAt(w.x, w.y) &&
        tiles[I(w.x, w.y)] !== 2 &&
        !(w.x === P.x && w.y === P.y)
      )
        txt(
          String(rem),
          px + TS / 2,
          py + TS / 2,
          w.poison ? '#d6ffcc' : '#ffd0c4',
          Math.max(12, Math.round(TS * 0.42)),
          0.9
        );
    }
  }
  // Undead marked by Detonate: the tiles their burst will hit, red where it would hurt you.
  for (const a of thralls())
    if (a.fuse)
      for (let y = a.y - 1; y <= a.y + 1; y++)
        for (let x = a.x - 1; x <= a.x + 1; x++) {
          if (!inb(x, y) || !show[I(x, y)] || solid(I(x, y))) continue;
          const px = ox + x * TS,
            py = oy + y * TS,
            c = x === P.x && y === P.y && fuseHurts(x, y) ? '240,70,60' : '168,224,112';
          cx.fillStyle = `rgba(${c},${reduced ? 0.38 : 0.34 + 0.16 * Math.sin(t / 90)})`;
          cx.fillRect(px, py, TS, TS);
          cx.strokeStyle = `rgba(${c},.9)`;
          cx.lineWidth = 1;
          cx.strokeRect(px + 1.5, py + 1.5, TS - 3, TS - 3);
        }
  // The King's law in force: violet crosses on the tiles beside you that would break it.
  const law = lawNow();
  if (law)
    for (const [dx, dy] of [[0, 0], ...DIRS]) {
      const x = P.x + dx,
        y = P.y + dy;
      if (!inb(x, y) || solid(I(x, y)) || (monAt(x, y) && law.id !== 'kneel') || !lawForbids(law, x, y))
        continue;
      const px = ox + x * TS,
        py = oy + y * TS,
        q = TS * 0.27;
      cx.fillStyle = 'rgba(120,60,190,.42)';
      cx.fillRect(px, py, TS, TS);
      cx.strokeStyle = 'rgba(232,212,255,.95)';
      cx.lineWidth = Math.max(2, TS * 0.09);
      cx.strokeRect(px + 2, py + 2, TS - 4, TS - 4);
      if (!dx && !dy) continue;
      cx.beginPath();
      cx.moveTo(px + q, py + q);
      cx.lineTo(px + TS - q, py + TS - q);
      cx.moveTo(px + TS - q, py + q);
      cx.lineTo(px + q, py + TS - q);
      cx.stroke();
    }
  // 9.0 weak spots on the floor: the tile to strike from glows gold with an arrow at the boss, the
  // rest of that side gets a faint wash out to 5 tiles for ranged hits. Exposed: all four sides glow.
  for (const m of RUN.mons) {
    if (m.dead || !m.awake || m.ws == null || !MON[m.t] || !MON[m.t].mini || !show[I(m.x, m.y)]) continue;
    const ex = isExposed(m),
      pz = reduced ? 0.8 : 0.6 + 0.4 * Math.sin(t / 160);
    if (!ex)
      for (let y = m.y - 5; y <= m.y + 5; y++)
        for (let x = m.x - 5; x <= m.x + 5; x++) {
          if (
            !inb(x, y) ||
            !show[I(x, y)] ||
            solid(I(x, y)) ||
            cheb(m, { x, y }) <= 1 ||
            !onWeak(m, { x, y })
          )
            continue;
          cx.fillStyle = `rgba(255,226,120,${0.13 + 0.05 * pz})`;
          cx.fillRect(ox + x * TS, oy + y * TS, TS, TS);
        }
    const sides = ex ? [0, 1, 2, 3] : [m.ws | 0];
    for (const k of sides) {
      const [wx, wy] = SIDES[k],
        x = m.x + wx,
        y = m.y + wy;
      if (!inb(x, y) || solid(I(x, y))) continue;
      const px = ox + x * TS,
        py = oy + y * TS;
      cx.fillStyle = `rgba(255,214,90,${0.4 + 0.2 * pz})`;
      cx.fillRect(px, py, TS, TS);
      cx.strokeStyle = `rgba(255,246,200,${0.6 + 0.4 * pz})`;
      cx.lineWidth = Math.max(3, TS * 0.1);
      cx.strokeRect(px + 2, py + 2, TS - 4, TS - 4);
      // Arrow pointing at the boss.
      const cxp = px + TS / 2,
        cyp = py + TS / 2,
        a = TS * 0.26,
        bx = -wx,
        by = -wy;
      cx.fillStyle = 'rgba(90,60,10,.9)';
      cx.beginPath();
      cx.moveTo(cxp + bx * a * 1.3, cyp + by * a * 1.3);
      cx.lineTo(cxp - bx * a * 0.5 + by * a, cyp - by * a * 0.5 + bx * a);
      cx.lineTo(cxp - bx * a * 0.5 - by * a, cyp - by * a * 0.5 - bx * a);
      cx.closePath();
      cx.fill();
    }
  }
  // Loot first, so a crate or keg pushed onto it is drawn on top.
  for (const o of [...RUN.items.filter(q => !isBlock(q)), ...floorExtras(t), ...RUN.items.filter(isBlock)]) {
    const i = I(o.x, o.y);
    if (!seen[i]) continue;
    const v = show[i];
    if (o.k === 'cage') {
      // A caged hero: chain, dark back, the hero darkened, bars in front, a slow sway.
      const px = ox + o.x * TS,
        py = oy + o.y * TS,
        sw = reduced ? 0 : Math.sin(t / 900 + o.x) * TS * 0.05,
        qx = px + sw,
        lw = Math.max(1, Math.round(TS * 0.05));
      cx.strokeStyle = '#5a5f6b';
      cx.lineWidth = lw;
      cx.beginPath();
      cx.moveTo(px + TS / 2, py - TS * 0.5);
      cx.lineTo(qx + TS / 2, py + TS * 0.08);
      cx.stroke();
      const n3 = name3d(o.cls);
      if (n3 !== o.cls && cubeProp('cageBack', qx, py, t, false, v ? 1 : 0.45, 1.15, TS * 0.02)) {
        artSpr(heroArt(n3), n3, HART[n3].dirs[1], qx, py - TS * 0.13, false, v ? 0.9 : 0.4, 0, 0.7);
        cubeProp('cage', qx, py, t, false, v ? 1 : 0.45, 1.15, TS * 0.02);
        continue;
      }
      cx.fillStyle = 'rgba(16,10,22,.6)';
      cx.fillRect(qx + TS * 0.12, py + TS * 0.08, TS * 0.76, TS * 0.86);
      const ha = heroArt(o.cls);
      if (ha) artSpr(ha, o.cls, 0, qx, py - TS * 0.04, o.x > 24, v ? 0.75 : 0.3, 0, 0.72);
      else spr(o.cls, qx, py + TS * 0.06, o.x > 24, v ? 0.7 : 0.3, 0, 0.74);
      cx.fillStyle = v ? 'rgba(8,4,12,.28)' : 'rgba(8,4,12,.5)';
      cx.fillRect(qx + TS * 0.12, py + TS * 0.08, TS * 0.76, TS * 0.86);
      cx.fillStyle = v ? '#9aa0ad' : '#555a66';
      for (let b = 0; b < 5; b++) cx.fillRect(qx + TS * (0.13 + b * 0.18), py + TS * 0.08, lw, TS * 0.86);
      cx.fillRect(qx + TS * 0.1, py + TS * 0.05, TS * 0.8, lw * 1.5);
      cx.fillRect(qx + TS * 0.1, py + TS * 0.9, TS * 0.8, lw * 1.5);
      continue;
    }
    let name =
      o.k === 'fountain'
        ? o.dry
          ? 'fountainDry'
          : 'fountain'
        : o.k === 'relic'
          ? RL[o.id]
            ? RL[o.id].ic
            : 'relic'
          : ISPR[o.k];
    const sink = o._sink || 0,
      small = !isBlock(o) && !o.lit && !FLATP[o.k],
      bob = !reduced && v && small ? Math.sin(t / 320 + o.x * 1.7) * TS * 0.05 : 0,
      // Pushed: where the hands have got it to (render/hands.js).
      dx = o._dx === undefined ? o.x : o._dx,
      dy = o._dx === undefined ? o.y : o._dy,
      px = ox + dx * TS,
      py = oy + dy * TS;
    if (v && (o.k === 'relic' || o.k === 'lockchest' || ((o.k === 'altar' || o.k === 'shrine') && !o.used))) {
      const g = cx.createRadialGradient(px + TS / 2, py + TS / 2, 0, px + TS / 2, py + TS / 2, TS * 0.9);
      g.addColorStop(0, 'rgba(245,208,74,.35)');
      g.addColorStop(1, 'rgba(245,208,74,0)');
      cx.fillStyle = g;
      cx.fillRect(px - TS / 2, py - TS / 2, TS * 2, TS * 2);
    }
    if (v && o.k === 'keg' && o.lit) {
      const q = 0.5 + 0.5 * Math.sin(t / 60);
      cx.fillStyle = `rgba(255,90,40,${0.25 + 0.25 * q})`;
      cx.beginPath();
      cx.arc(px + TS / 2, py + TS / 2, TS * 0.55, 0, 6.3);
      cx.fill();
      if (!reduced && RC() < 0.5)
        FX.parts.push({
          x: dx + 0.5 + (RC() - 0.5) * 0.3,
          y: dy + 0.15,
          vx: (RC() - 0.5) * 1.5,
          vy: -1.5 - RC(),
          c: RC() < 0.5 ? '#ffd166' : '#ff8a3d',
          t: now(),
          life: 300,
          g: 0
        });
    }
    if (sink) {
      // Going under: cut off at the surface.
      cx.save();
      cx.beginPath();
      cx.rect(px - TS, py - TS * 2, TS * 3, TS * 2.8);
      cx.clip();
      prop(o.k, px, py, 0, false, 1, 1, -sink * sink * TS * 1.1);
      cx.restore();
      continue;
    }
    if (v && o.k === 'bomb' && o.lit) {
      // A lit bomb throbs, and stays until it blows.
      const q = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t / 55);
      cx.fillStyle = `rgba(255,110,40,${0.16 + 0.2 * q})`;
      cx.beginPath();
      cx.ellipse(px + TS / 2, py + TS * 0.78, TS * 0.42, TS * 0.2, 0, 0, 6.3);
      cx.fill();
      shadow(px, py, 0.7);
      if (!(TILE_ART && prop('bomb', px, py, 0, false, 1, 1 + 0.07 * q)))
        spr('bomb', px, py, false, 1, 0.4 * q, 0.82);
      fuse(o.x, o.y, 0.62);
      continue;
    }
    if (v && !FLATP[o.k]) shadow(px, py, small ? 0.7 : 1);
    if (
      TILE_ART &&
      prop(
        itemProp(o),
        px,
        py,
        v ? t + o.x * 70 : 0,
        o.k === 'merchant' || o.k === 'peddler' ? P.x < o.x : false,
        v ? 1 : 0.42,
        1,
        small && o.k !== 'chest' && o.k !== 'lockchest' ? TS * 0.06 - bob : 0
      )
    ) {
      if (o.k === 'altar') altarRelic(o, px, py, t, v);
      continue;
    }
    spr(
      name,
      px,
      py + bob,
      o.k === 'merchant' && P.x < o.x,
      v ? ((o.k === 'altar' || o.k === 'shrine') && o.used ? 0.5 : 1) : 0.42,
      0,
      o.k === 'relic' ? 22 / 32 : small ? 0.82 : 1 // relics: the same pixel size as the heroes
    );
  }
  if (TILE_ART) drawCorpses(t, ox, oy, true);
  for (const c of RUN.petCorpses || []) {
    const i = I(c.x, c.y);
    if (!seen[i]) continue;
    const px = ox + c.x * TS,
      py = oy + c.y * TS,
      v = show[i];
    if (v && (P.tameCh | 0) > 0) {
      const g = cx.createRadialGradient(px + TS / 2, py + TS / 2, 0, px + TS / 2, py + TS / 2, TS * 0.8);
      g.addColorStop(0, `rgba(126,224,106,${0.25 + 0.12 * Math.sin(t / 300)})`);
      g.addColorStop(1, 'rgba(126,224,106,0)');
      cx.fillStyle = g;
      cx.fillRect(px - TS / 2, py - TS / 2, TS * 2, TS * 2);
    }
    if (TILE_ART && prop('petbones', px, py, t, false, v ? 1 : 0.45)) continue;
    spr('petbones', px, py, false, v ? 1 : 0.45, 0, 0.9);
  }
  if (RUN.rally && P.cls === 'necro' && seen[I(RUN.rally.x, RUN.rally.y)]) {
    const rx = ox + (RUN.rally.x + 0.5) * TS,
      ry = oy + (RUN.rally.y + 0.5) * TS,
      q = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t / 300);
    cx.strokeStyle = `rgba(168,224,112,${0.5 + 0.4 * q})`;
    cx.lineWidth = Math.max(1.5, TS * 0.06);
    cx.setLineDash([4, 4]);
    cx.beginPath();
    cx.arc(rx, ry, TS * 0.42, 0, 6.3);
    cx.stroke();
    cx.setLineDash([]);
    cx.fillStyle = 'rgba(168,224,112,.9)';
    cx.fillRect(rx - TS * 0.03, ry - TS * 0.34, Math.max(2, TS * 0.06), TS * 0.5);
    cx.beginPath();
    cx.moveTo(rx + TS * 0.03, ry - TS * 0.34);
    cx.lineTo(rx + TS * 0.28, ry - TS * 0.24);
    cx.lineTo(rx + TS * 0.03, ry - TS * 0.14);
    cx.fill();
  }
  drawSpear(t, ox, oy);
  if (
    RUN.bait &&
    seen[I(RUN.bait.x, RUN.bait.y)] &&
    !(
      TILE_ART &&
      prop(
        'meat',
        ox + RUN.bait.x * TS,
        oy + RUN.bait.y * TS,
        t,
        false,
        show[I(RUN.bait.x, RUN.bait.y)] ? 1 : 0.45
      )
    )
  )
    spr(
      'meat',
      ox + RUN.bait.x * TS,
      oy + RUN.bait.y * TS,
      false,
      show[I(RUN.bait.x, RUN.bait.y)] ? 1 : 0.45,
      0,
      0.75
    );
  juiceUnder(t, ox, oy);
  castShadows(t, ox, oy);
  // Back to front: the new figures stand taller than a tile.
  for (const m of RUN.mons
    .filter(q => !q.dead && show[I(q.x, q.y)] && inView(q) && !budding(q))
    .sort((a, b) => a.y - b.y))
    ent(m, t);
  juiceDead(t, ox, oy);
  for (const a of RUN.allies || []) if (!a.dead && show[I(a.x, a.y)] && inView(a)) entAlly(a, t);
  ent(P, t);
  for (const m of RUN.mons) {
    if (!m.dead && show[I(m.x, m.y)] && inView(m) && !budding(m)) statusMarks(m, t);
    drawBackMark(m, t);
  }
  danceDraw(t, ox, oy);
  drawShouts(t, ox, oy);
  drawGaze(t);
  {
    const c0 = ox + (P._dx + 0.5) * TS,
      c1 = oy + (P._dy + 0.5) * TS;
    // Brace: a gold glow, stronger the more damage your next attack has stored.
    if (P.brp > 0) {
      const k = Math.min(1, 0.25 + (0.75 * bracePow()) / Math.max(1, 1.5 * atkP())),
        r = TS * (0.6 + 0.35 * k),
        g = cx.createRadialGradient(c0, c1, TS * 0.15, c0, c1, r);
      g.addColorStop(
        0,
        `rgba(255,209,102,${(0.2 + 0.45 * k) * (reduced ? 1 : 0.85 + 0.15 * Math.sin(t / 220))})`
      );
      g.addColorStop(1, 'rgba(255,209,102,0)');
      cx.fillStyle = g;
      cx.fillRect(c0 - r, c1 - r, 2 * r, 2 * r);
    }
    if (P.blust > 0) {
      cx.strokeStyle = 'rgba(229,65,79,.7)';
      cx.lineWidth = Math.max(1.5, TS * 0.05);
      cx.beginPath();
      cx.arc(c0, c1, TS * 0.62, 0, 6.3);
      cx.stroke();
    }
  }
  if (aim) {
    const A = ABIL[aim.id],
      pulse = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t / 160);
    // The spear flies the whole line you point at; its last tile hits hardest, if it gets that far.
    const line = aim.id === 'spear' ? spearPath(...spearDir(aim.cur)) : [];
    for (const i of aim.valid) {
      const x = i % MW,
        y = (i - x) / MW,
        px = ox + x * TS,
        py = oy + y * TS;
      cx.fillStyle = 'rgba(255,217,168,.1)';
      cx.fillRect(px, py, TS, TS);
      cx.strokeStyle = 'rgba(255,217,168,.35)';
      cx.lineWidth = 1;
      cx.strokeRect(px + 0.5, py + 0.5, TS - 1, TS - 1);
    }
    line.forEach((q, k) => {
      const px = ox + q.x * TS,
        py = oy + q.y * TS,
        last = spearEnd(k);
      cx.fillStyle = last ? `rgba(255,209,102,${0.3 + 0.2 * pulse})` : `rgba(255,120,60,${0.16 + 0.1 * pulse})`;
      cx.fillRect(px, py, TS, TS);
      if (!last) return;
      cx.strokeStyle = '#ffd166';
      cx.lineWidth = Math.max(2, TS * 0.07);
      cx.strokeRect(px + 1.5, py + 1.5, TS - 3, TS - 3);
    });
    if (aim.id === 'sweep') sweepDraw(ox, oy, pulse);
    const ax = aim.cur % MW,
      ay = (aim.cur - ax) / MW,
      okT = aim.valid.indexOf(aim.cur) >= 0;
    if (A.tg === 'area' || aim.id === 'deton') {
      const ar = aim.id === 'tox' ? toxR() : (A.ar ?? 1);
      for (let dy = -ar; dy <= ar; dy++)
        for (let dx = -ar; dx <= ar; dx++) {
          if (!inb(ax + dx, ay + dy) || solid(I(ax + dx, ay + dy))) continue;
          cx.fillStyle = `rgba(255,120,60,${0.2 + 0.14 * pulse})`;
          cx.fillRect(ox + (ax + dx) * TS, oy + (ay + dy) * TS, TS, TS);
        }
    }
    cx.setLineDash([5, 5]);
    cx.strokeStyle = 'rgba(255,217,168,.65)';
    cx.lineWidth = 1.5;
    cx.beginPath();
    cx.moveTo(ox + (P._dx + 0.5) * TS, oy + (P._dy + 0.5) * TS);
    cx.lineTo(ox + (ax + 0.5) * TS, oy + (ay + 0.5) * TS);
    cx.stroke();
    cx.setLineDash([]);
    cx.strokeStyle = okT ? `rgba(255,217,168,${0.7 + 0.3 * pulse})` : 'rgba(229,65,79,.85)';
    cx.lineWidth = Math.max(2, TS * 0.08);
    cx.strokeRect(ox + ax * TS + 1.5, oy + ay * TS + 1.5, TS - 3, TS - 3);
  }
  FX.slash = FX.slash.filter(f => {
    const q = (t - f.t) / (f.big ? 230 : 170);
    if (q >= 1) return false;
    if (q < 0) return true;
    const cxp = ox + (f.x + 0.5) * TS,
      cyp = oy + (f.y + 0.5) * TS,
      R0 = TS * (f.big ? 0.5 : 0.42),
      sweep = 2.1,
      st = f.a - sweep / 2 - 0.6,
      e = st + sweep * Math.min(1, q * 1.6);
    cx.save();
    cx.globalAlpha = 1 - q * q;
    cx.strokeStyle = f.c;
    cx.lineCap = 'round';
    cx.lineWidth = Math.max(2, TS * (f.big ? 0.13 : 0.09)) * (1 - q * 0.6);
    cx.beginPath();
    cx.arc(cxp - Math.cos(f.a) * TS * 0.18, cyp - Math.sin(f.a) * TS * 0.18, R0, st, e);
    cx.stroke();
    cx.globalAlpha = (1 - q) * 0.5;
    cx.lineWidth = Math.max(1, TS * 0.04);
    cx.strokeStyle = '#ffffff';
    cx.beginPath();
    cx.arc(cxp - Math.cos(f.a) * TS * 0.18, cyp - Math.sin(f.a) * TS * 0.18, R0 * 0.78, st + 0.25, e);
    cx.stroke();
    cx.restore();
    return true;
  });
  juiceOver(t, ox, oy);
  // Projectiles: a streak with a bright head. p.arc lobs it (bombs, vials, fireballs); big ones
  // shed a few embers of their colour as they fly.
  FX.proj = FX.proj.filter(p => {
    const q = (t - p.t) / p.dur;
    if (q >= 1) return false;
    if (q < 0) return true;
    const at = k => {
      const h =
        p.arc && !reduced
          ? Math.sin(k * Math.PI) * TS * Math.min(1.6, 0.5 + 0.12 * Math.hypot(p.x1 - p.x0, p.y1 - p.y0))
          : 0;
      return [ox + (p.x0 + (p.x1 - p.x0) * k + 0.5) * TS, oy + (p.y0 + (p.y1 - p.y0) * k + 0.5) * TS - h];
    };
    const [x, y] = at(q),
      [tx, ty] = at(Math.max(0, q - (p.arc ? 0.08 : 0.15)));
    if (p.pic) {
      thrown(p, x, y, q);
      if (p.pic === 'bomb') fuse((x - ox) / TS - 0.5, (y - oy) / TS - 0.72, 0.2);
      return true;
    }
    cx.strokeStyle = p.c;
    cx.lineWidth = Math.max(2, TS * (p.big ? 0.22 : 0.1));
    cx.lineCap = 'round';
    cx.beginPath();
    cx.moveTo(tx, ty);
    cx.lineTo(x, y);
    cx.stroke();
    if (p.big) {
      cx.fillStyle = '#ffffff';
      cx.beginPath();
      cx.arc(x, y, Math.max(1.5, TS * 0.07), 0, 6.3);
      cx.fill();
      if (!reduced && RC() < 0.7)
        FX.parts.push({
          x: (x - ox) / TS + (RC() - 0.5) * 0.15,
          y: (y - oy) / TS + (RC() - 0.5) * 0.15,
          vx: (RC() - 0.5) * 0.6,
          vy: (RC() - 0.5) * 0.6,
          c: p.c,
          t,
          life: 220 + RC() * 120,
          g: 0
        });
    }
    return true;
  });
  FX.parts = FX.parts.filter(p => {
    const a = (t - p.t) / p.life;
    if (a >= 1) return false;
    if (a < 0) return true;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.g !== 0) p.vy += 5 * dt;
    cx.globalAlpha = 1 - a;
    cx.fillStyle = p.c;
    const s = p.s ? Math.max(1.5, TS * p.s) : Math.max(2, TS * 0.12);
    cx.fillRect(ox + p.x * TS - s / 2, oy + p.y * TS - s / 2, s, s);
    cx.globalAlpha = 1;
    return true;
  });
  // Zoomed in, the map grows but the writing on it does not, or it would hide the figures.
  const fs = clamp(Math.round(TS * 0.5), 14, 20);
  if (FX.rise) {
    const q = (t - FX.rise.t) / 1400;
    if (q >= 1) FX.rise = null;
    else if (q >= 0) {
      const bx = ox + (FX.rise.x + 0.5) * TS,
        by = oy + (FX.rise.y + 0.5) * TS;
      for (let k = 0; k < 18; k++) {
        const a = k * 2.4 + q * 3,
          r = TS * (0.2 + (0.5 * ((k * 37) % 10)) / 10),
          yy = by - q * TS * 2.2 * ((k % 5) / 5 + 0.6);
        cx.globalAlpha = (1 - q) * 0.9;
        cx.fillStyle = k % 3 ? '#ffcf5a' : '#ff8a3d';
        const sz = Math.max(2, TS * 0.12 * (1 - q));
        cx.fillRect(bx + Math.cos(a) * r - sz / 2, yy - sz / 2, sz, sz);
      }
      cx.globalAlpha = 1;
      const g2 = cx.createRadialGradient(bx, by, 0, bx, by, TS * 2.4);
      g2.addColorStop(0, `rgba(255,207,90,${0.55 * (1 - q)})`);
      g2.addColorStop(1, 'rgba(255,207,90,0)');
      cx.fillStyle = g2;
      cx.fillRect(bx - TS * 2.5, by - TS * 2.5, TS * 5, TS * 5);
    }
  }
  if (FX.flash) {
    const q = (t - FX.flash.t) / 450;
    if (q >= 1) FX.flash = null;
    else if (q >= 0) {
      cx.globalAlpha = 0.14 * (1 - q);
      cx.fillStyle = FX.flash.c;
      cx.fillRect(0, 0, stage.clientWidth, stage.clientHeight);
      cx.globalAlpha = 1;
    }
  }
  if (RUN && RUN.active && P && !P.dead && P.hp <= P.mhp * 0.35) {
    const k = 1 - P.hp / (P.mhp * 0.35),
      pu = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t / (260 - k * 120)),
      W2 = stage.clientWidth,
      H2 = stage.clientHeight,
      g = cx.createRadialGradient(
        W2 / 2,
        H2 / 2,
        Math.min(W2, H2) * 0.36,
        W2 / 2,
        H2 / 2,
        Math.max(W2, H2) * 0.72
      );
    g.addColorStop(0, 'rgba(150,10,25,0)');
    g.addColorStop(1, `rgba(150,10,25,${(0.22 + 0.3 * k) * (0.6 + 0.4 * pu)})`);
    cx.fillStyle = g;
    cx.fillRect(0, 0, W2, H2);
  }
  FX.float = FX.float.filter(f => {
    const q = (t - f.t) / 950;
    if (q >= 1) return false;
    if (q < 0) return true;
    // 7.6: numbers pop in large, then rise quickly and hang. f.z sizes crits and big hits.
    const e = (t - f.t) / 130,
      pop = reduced || e >= 1 ? 1 : 1 + 0.4 * (1 - e) * (1 - e),
      rise = reduced ? q * 0.5 : 0.55 * (1 - (1 - q) * (1 - q)),
      word = !/^[-+]?\d+!?$/.test(f.s);
    txt(
      f.s,
      ox + (f.x + 0.5) * TS,
      oy + (f.y - 0.1 - rise) * TS,
      f.c,
      Math.round(fs * (word ? 0.8 : 1) * Math.min(1.35, f.z || 1) * pop),
      1 - q * q * q
    );
    return true;
  });
  drawOutside(ox, oy);
  if (hoverT && seen[I(hoverT.x, hoverT.y)]) {
    cx.strokeStyle = 'rgba(255,217,168,.55)';
    cx.lineWidth = 1;
    cx.strokeRect(ox + hoverT.x * TS + 0.5, oy + hoverT.y * TS + 0.5, TS - 1, TS - 1);
  }
}
