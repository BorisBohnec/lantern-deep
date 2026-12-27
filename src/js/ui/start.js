/* ---------- start screen ---------- */
// The whole window while modal is 'camp': the heroes stand in the dungeon (one canvas, startScene and
// drawStart), beside them the chosen hero's abilities with the perks that improve each one. The other pages
// (Unlocks, Relics, Patch notes) come from ui/camp.js.
let cursesOpen = false;
// The ability a perk improves; a path's own perks always stand beside their path instead.
const campOn = p => (p.sub ? null : p.ab || PERK_AB[p.id]);
const heroPerks = k => PERKS.filter(p => p.cls === k && !p.off);
// A perk's picture; its name and text are the tooltip.
function perkPic(p) {
  const n = p.max > 1 ? ` Up to ${p.max} times.` : '';
  return `<span class="st-perk${p.sm ? '' : ' big'}" tabindex="0" ${tip(p.n, `${p.d}${p.x ? ' ' + p.x : ''}${n}`)}><img src="${icon(perkIcon(p.id))}" alt="${attr(p.n)}"></span>`;
}
const perkCell = L => `<div class="st-perks">${L.map(perkPic).join('')}</div>`;
// The Dancer's four note upgrades, in a square.
const tuneCell = () =>
  `<div class="st-perks four">${STEPK.map(k => `<span class="st-perk big" tabindex="0" ${tip(STEPS[k].up.n, `${STEPS[k].n}: ${STEPS[k].up.d} You pick one of 2 upgrades at levels ${TUNE_AT.slice(0, -1).join(', ')} and ${TUNE_AT[TUNE_AT.length - 1]}.`)}><img src="${icon('ab:n_' + k)}" alt="${STEPS[k].up.n}"></span>`).join('')}</div>`;
const abPic = (id, sub) => icon('ab:' + (ABIL_ART[`${id}_${sub}`] ? `${id}_${sub}` : id));
function heroTop(k) {
  const C = CLASSES[k],
    st = [
      ['heart', C.hp, 'Health'],
      ['ab:s_atk', C.atk, 'Attack'],
      ['ab:s_def', C.def, 'Defense']
    ];
  if (C.sp) st.push(['ab:s_spell', C.sp, 'Spell power']);
  // As in the hero panel, luck's share is already in them.
  st.push(['ab:s_crit', pct(C.crit + luckAt(LUCK_UP.crit, C.luck)), 'Critical chance', CRIT_D], ['ab:s_dodge', pct(C.dodge + luckAt(LUCK_UP.dodge, C.luck)), 'Dodge chance'], ['ab:s_luck', C.luck, 'Luck', luckD(C.luck, k)]);
  const won = META.wonWith[k] ? `Won${META.best[k] ? ` at heat ${META.best[k]}` : ''}` : '',
    wave = META.bestWave && META.bestWave[k] ? `Arena wave ${META.bestWave[k]}` : '';
  return `<div class="st-top"><h2>${C.n}</h2><span class="st-role">${ROLE[k] || ''}</span>${won ? `<span class="st-won${goldWon(k) ? ' gold' : ''}">${won}</span>` : ''}${goldWon(k) ? `<button type="button" class="st-gold" data-gold="${k}" aria-pressed="${isGold(k)}">Gold look: ${isGold(k) ? 'on' : 'off'}</button>` : ''}${wave ? `<span class="st-won">${wave}</span>` : ''}</div>
<div class="st-stats">${st.map(([ic, v, n, d]) => `<span ${tip(n, d)}><img src="${icon(ic)}" alt="${n}"><b>${v}</b></span>`).join('')}</div>`;
}
// Q, the hero's passive and the three choices for E, each with its own perks on the right.
function heroKit(k) {
  const C = CLASSES[k],
    L = heroPerks(k),
    cur = flexOf(k),
    of = id => perkCell(L.filter(p => campOn(p) === id)),
    txt = id => {
      const A = baseAb(id);
      return `<b>${A.n}</b><span class="d">${liveD(A, A.d)}</span>`;
    };
  // The card shows the short text; pointing at it gives only the details.
  const abTip = id => {
    const A = baseAb(id);
    return tip(A.n, moreD(A) + cdTxt(A.cd));
  };
  const paths = (SUBS[k] || [])
    .map(
      q =>
        `<div class="st-path"><span ${tip(q.n, `${q.tag}. ${q.d}${q.x ? ' ' + q.x : ''}`)} tabindex="0"><img src="${abPic(C.sig, q.id)}" alt=""><b>${q.n}</b></span>${perkCell(L.filter(p => p.sub === q.id))}</div>`
    )
    .join('');
  const flex = C.flex
    .map((id, i) => {
      const un = i === 0 || (META.abUn || []).indexOf(id) >= 0,
        sel = cur === id,
        f = featFor('ab:' + id);
      return `<div class="st-row pick${sel ? ' sel' : ''}${un ? '' : ' locked'}" data-show="${id}"><button type="button" class="st-ab" data-flex="${id}" aria-pressed="${sel}"${un ? '' : ' disabled'}><span class="pic"><img src="${icon('ab:' + id)}" alt="">${sel ? '<kbd>E</kbd>' : ''}</span><span class="tx" ${abTip(id)}>${txt(id)}${un ? '' : `<span class="lockby">To unlock: ${f ? f.d : 'locked'}${progTxt(f)}</span>`}</span></button>${of(id)}</div>`;
    })
    .join('');
  return `<section class="st-kit" aria-label="${C.n}">${heroTop(k)}
<div class="st-hd"><h3>Passive</h3><h3>Perks</h3></div>
<div class="st-row st-pas"><div class="st-ab"><span class="tx"><span class="d">${passHTML(C)}</span></span></div>${k === 'dancer' ? tuneCell() : perkCell(L.filter(p => !campOn(p) && !p.sub))}</div>
<div class="st-hd"><h3>Always yours</h3></div>
<div class="st-row" data-show="${C.sig}"><div class="st-ab"><span class="pic"><img src="${icon('ab:' + C.sig)}" alt=""><kbd>Q</kbd></span><span class="tx" ${abTip(C.sig)} tabindex="0">${txt(C.sig)}</span></div>${of(C.sig)}</div>
${paths ? `<div class="st-paths"><span class="mute">From floor 5</span>${paths}</div>` : ''}
<div class="st-hd"><h3>Pick one${RUN && RUN.active ? ' for your next run' : ''}</h3></div>${flex}</section>`;
}
function heroesHTML() {
  const S = campSummary,
    ks = Object.keys(CLASSES),
    free = ks.filter(k => META.unlocked[k]).length,
    arrive = S && S.gem && !S.gemDone ? S.gem : null;
  if (S && S.gem) S.gemDone = 1;
  // One spot per hero along the wall, with its gem: lit once the hero is free (8.0).
  const spots = ks
    .map((k, i) => {
      const on = !!META.unlocked[k],
        sel = META.cls === k,
        gem = `<span class="gem${on ? ' on' : ''}${arrive === k ? ' arrive' : ''}" style="--gc:${GEMC[k] || '#ccc'}"><img src="${gemImg(k, on)}" alt=""></span>`;
      return `<span class="st-spot" style="--i:${i}"${on ? '' : ` ${tip(`${CLASSES[k].n}, caged`, `Beat the Hollow King and free this hero from his throne room${k === 'rogue' ? `, or ${rogueHow()}` : ''}.`)}`}><button type="button" class="st-hero${sel ? ' sel' : ''}" data-cls="${k}" aria-pressed="${sel}"${on ? '' : ' disabled'}>${gem}<span class="n">${CLASSES[k].n}</span></button></span>`;
    })
    .join('');
  return `<section class="st-stage" aria-label="Heroes" style="--n:${ks.length}">${spots}<p class="st-goal">${free === ks.length ? 'Every hero is free. Beyond the Hollow King, Satan waits.' : allFree() ? `Beyond the Hollow King, Satan waits. Heroes free: ${free} of ${ks.length}.` : `Free every hero from the Hollow King to face Satan (${free} of ${ks.length}).`}</p></section>${heroKit(META.cls)}`;
}
// How the last run went, or an invitation to the tutorial.
function startNews() {
  const S = campSummary;
  if (S)
    return `<div class="st-news"><div class="tx"><h2>${S.title}</h2><p>${S.line}</p>${S.unl && S.unl.length ? `<p class="unl"><b>New unlocks:</b> ${S.unl.join(', ')}</p>` : ''}</div><div class="st-sum">${S.items.map(([k, v]) => `<span><b>${v}</b>${k}</span>`).join('')}</div>${S.rp ? '<button type="button" class="ghost" data-export title="Save every move of this run as a file, so it can be played back">Export run</button>' : ''}<button type="button" class="ghost x" data-sumx aria-label="Close the summary">&#10005;</button></div>`;
  if (!META.tutDone && !(RUN && RUN.active))
    return '<div class="st-news"><div class="tx"><p>New to Lantern Deep? A short practice floor shows every trick.</p></div><button type="button" class="st-second" data-tutmap>Play the tutorial</button></div>';
  return '';
}
function heatHTML() {
  const hm = META.heatMax || 0,
    hv = Math.min(META.heat || 0, hm);
  if (!hm) return '';
  const list = CURSES.map((c, i) => {
    const on = i < hv,
      lock = i >= hm;
    return `<li class="${on ? 'on' : ''}${lock ? ' locked' : ''}"><b>${i + 1}. ${c.n}</b><span>${c.d}</span></li>`;
  }).join('');
  return `<div class="st-heat"><button type="button" data-heat="-1" ${hv <= 0 ? 'disabled' : ''} aria-label="Lower heat">&minus;</button><button type="button" class="v" data-curses aria-expanded="${cursesOpen}">Heat ${hv}</button><button type="button" data-heat="1" ${hv >= hm ? 'disabled' : ''} aria-label="Raise heat">+</button>${cursesOpen ? `<div class="st-curses"><p>Each heat level adds one more curse. ${hm < 10 ? `Win at heat ${hm} to open heat ${hm + 1}.` : 'Every level is open.'}</p><ol>${list}</ol></div>` : ''}</div>`;
}
function campHTML() {
  const active = RUN && RUN.active,
    st = META.stats,
    tabs = [
      ['heroes', 'Heroes'],
      ['unlocks', 'Unlocks'],
      ['relics', 'Relics'],
      ['notes', 'Patch notes']
    ];
  const page =
    campTab === 'heroes'
      ? heroesHTML()
      : `<div class="st-page">${
          campTab === 'relics'
            ? relicsHTML()
            : campTab === 'notes'
              ? `<p class="mute small">Lantern Deep version ${GAMEVER}. Newest changes first.</p>${notesHTML(true)}`
              : unlocksHTML()
        }</div>`;
  const rec = `${st.runs} run${st.runs === 1 ? '' : 's'}, ${st.wins} win${st.wins === 1 ? '' : 's'}, deepest floor ${st.best}${META.bestCircle ? `, ${META.bestCircle >= 10 ? 'reached the Pit' : `circle ${META.bestCircle} of Hell`}` : ''}${st.hellWins ? `, Satan slain ${st.hellWins} time${st.hellWins > 1 ? 's' : ''}` : ''}`;
  const acts = active
    ? `<button type="button" class="ghost" data-abandon>${abandonArm ? 'Click again to abandon' : 'Abandon this run'}</button><button type="button" class="go" data-close>Back to the run</button>`
    : `${heatHTML()}${modeOpen('arena') ? '<button type="button" class="st-second" data-arena>Arena</button>' : `<span ${tip('The Arena', 'Beat the Hollow King to open it.')}><button type="button" class="st-second" disabled>Arena</button></span>`}<button type="button" class="go" data-go>Descend<span class="as"> as ${CLASSES[META.cls].n}</span></button>`;
  return `<header class="st-nav"><h1>Lantern Deep</h1><div class="st-tabs" role="tablist">${tabs.map(([k, n]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${campTab === k}">${n}</button>`).join('')}</div><div class="st-more"><button type="button" data-tutmap>Tutorial</button><button type="button" data-settings>Settings</button></div></header>
${startNews()}<div class="st-main ${campTab}">${page}</div>
<footer class="st-bar"><span class="st-rec">${rec}</span>${acts}</footer>`;
}

/* The scene: a wall, a floor and the six heroes. The chosen one walks to the front, into the lantern's light,
   and shows an ability while you point at it. Caged heroes hang in their cages. Everything is drawn with the
   game's own pictures (HART, PROPS, wallTex, floorTex), so new art shows up here by itself. */
const campCv = document.createElement('canvas'),
  campX = campCv.getContext('2d'),
  campBg = document.createElement('canvas'),
  campAct = {}; // per hero: at = 0 at the wall, 1 in front; t0 = when it set off; show = the move being shown
campCv.setAttribute('aria-hidden', 'true');
let campT = 0,
  campKey = '',
  campIn = 0;
const campOf = k =>
  campAct[k] || (campAct[k] = { at: META.cls === k && RUN && RUN.active ? 1 : 0, show: null });
// Puts the canvas into the page campHTML just made.
function startScene() {
  const box = card.querySelector('.st-stage');
  if (!box) return;
  box.prepend(campCv);
  drawStart(performance.now());
}
// The chosen hero does one of its moves.
function startShow(id) {
  const A = HART[META.cls],
    a = campOf(META.cls);
  if (reduced || a.at < 1 || !A || !A.anims[id] || (a.show && a.show.id === id)) return;
  a.show = { id, t: performance.now() };
}
card.addEventListener('pointerover', e => {
  const r = modal === 'camp' && e.target.closest('[data-show]');
  if (!r) campIn = 0;
  else if (campIn !== r.dataset.show) startShow((campIn = r.dataset.show));
});
// Sizes, in canvas pixels. u: one art pixel.
function campGeo() {
  const W = campCv.width,
    H = campCv.height,
    n = Object.keys(CLASSES).length,
    u = Math.max(1, Math.min(Math.round(W / 205), Math.floor(H / 125))),
    wall = Math.round((H * 0.44) / u) * u;
  return {
    W,
    H,
    u,
    wall,
    big: Math.max(u + 1, Math.round(u * 1.75)),
    slot: i => (W * (i + 0.5)) / n,
    back: wall + 9 * u,
    front: Math.round(wall + (H - wall) * 0.76)
  };
}
// Wall and floor of area bi, drawn once per size.
function campPaint(g, bi = 0) {
  campBg.width = g.W;
  campBg.height = g.H;
  const x = campBg.getContext('2d'),
    T = TX * g.u,
    fh = (TX - FACE) * g.u,
    x0 = Math.round((g.W / 2 - T * Math.ceil(g.W / T / 2 + 1)) / g.u) * g.u;
  x.imageSmoothingEnabled = false;
  const pick = (i, j) => ((i * 7 + j * 13 + i * j * 5) >>> 0) % 11;
  for (let i = 0; x0 + i * T < g.W; i++) {
    // Only the lowest course ends in the shade at the foot of a wall; the ones above are cut before it.
    for (let j = 0, y = g.wall - fh; y > -fh; j++, y -= fh - 6 * g.u) {
      const c = j ? 6 : 0;
      const w = wallTex(bi, pick(i, j) % 6, 4, false, true),
        q = w.width / TX;
      x.imageSmoothingEnabled = !!w.fine;
      x.drawImage(
        w,
        0,
        (FACE + c / 2) * q,
        TX * q,
        (TX - FACE - c) * q,
        x0 + i * T,
        y + (c / 2) * g.u,
        T,
        fh - c * g.u
      );
    }
    for (let j = 0; g.wall + j * T < g.H; j++) {
      const v = pick(i, j + 3);
      x.drawImage(
        floorTex(bi, v > 7 ? v - 4 : v % 4, 0, (i + j) & 1, 0, j ? 0 : 1, true),
        x0 + i * T,
        g.wall + j * T,
        T,
        T
      );
    }
  }
}
function campProp(name, x, y, t, u) {
  const C = cubeOn() && CUBE_ART.props.find(q => q.at[name]),
    p = C && C.at[name],
    im = p && propSheet(C);
  if (im || (p && camera && campThings[name])) {
    const k = p[0] + (p[1] > 1 && !reduced ? ((t / 130) | 0) % p[1] : 0),
      S = 2.02 * TX * u;
    campX.imageSmoothingEnabled = true;
    const c = camera && campThings[name],
      live = c && campLive(c, c.A, k - p[0], S / 192);
    if (live) campX.drawImage(live, x - S / 2, y - (S * 156) / 192, S, S);
    else
      campX.drawImage(
        im,
        (k % C.cols) * im.cw,
        ((k / C.cols) | 0) * im.ch,
        im.cw,
        im.ch,
        x - S / 2,
        y - (S * 156) / 192,
        S,
        S
      );
    campX.imageSmoothingEnabled = false;
    return;
  }
  const A = PROPS.at[name];
  if (!A || !propImg.ok) return;
  const k = A[0] + (A[1] > 1 && !reduced ? ((t / 150) | 0) % A[1] : 0);
  campX.drawImage(
    propImg.c,
    (k % PROPS.cols) * 48,
    ((k / PROPS.cols) | 0) * 48,
    48,
    48,
    Math.round(x - 22.5 * u),
    Math.round(y - 47 * u),
    48 * u,
    48 * u
  );
}
// The cube figures here are far bigger than in the dungeon, so the start screen keeps its own full-size frames: all of
// the view to the right, and standing, walking and leaping to the left. A run lets them go (frame in render/draw.js).
let campCubes = {};
function campCube(k) {
  const A = art3d && HART[k + '3d'];
  if (!A) return null;
  let c = campCubes[k];
  if (!c) {
    c = campCubes[k] = { A };
    const photo = {
      hot: META.cls === k ? 4 : 3,
      async make() {
        if (campCubes[k] !== c) return;
        const file = await cubeFile(A).catch(e => {
            c.failed = true;
            throw e;
          }),
          full = await createImageBitmap(file),
          [, , w, h] = A.cut,
          last = Math.max(...A.idle, ...A.walk, ...(k === 'berserker' ? A.anims.leap : k === 'dancer' ? A.anims.swap : [])),
          rows = (a, b) => createImageBitmap(full, 0, a * h, w * A.cols, (b - a) * h),
          r0 = (A.dirs[3] / A.cols) | 0;
        c.right = await rows(0, Math.ceil(A.dirs[1] / A.cols));
        c.left = await rows(r0, Math.ceil((A.dirs[3] + last + 1) / A.cols));
        c.from = A.dirs[3] - r0 * A.cols;
        c.last = last;
        full.close();
        if (goldFig(A)) [c.right, c.left] = [gilded(c.right), gilded(c.left)];
        c.ok = true;
        c.t = performance.now();
      }
    };
    liveReady.then(() => {
      if (!camera) return askSheet(photo);
      c.sheets = {};
      c.ok = true;
      c.t = performance.now();
    });
  }
  return c.ok ? c : null;
}
// How far figure k has come out of the dark: 0 while its cubes are on their way. Without a connection the drawn one shows.
function campThere(k, t) {
  const c = campCube(k) || campCubes[k];
  return !c || c.failed ? 1 : c.ok ? clamp((t - c.t) / 350, 0, 1) : 0;
}
// The art figure k is drawn with now.
const campHart = k => (campCube(k) ? HART[k + '3d'] : HART[k]);
// Frame k of A, drawn for the start screen. u: canvas pixels a full pixel spans. Two sizes are kept: at the wall, and in
// front, which also serves the way between.
function campLive(c, A, k, u) {
  const g = campGeo(),
    q = (A.size * TX) / A.full,
    at = u <= g.u * q * 1.01 ? g.u * q : g.big * q,
    key = Math.round(at * 1000);
  if (!c.sheets[key]) {
    if (Object.keys(c.sheets).length > 3) campFree(c);
    c.sheets[key] = liveSheet(A, Math.round(A.cut[2] * at), Math.round(A.cut[3] * at));
  }
  return c.sheets[key].cell(k);
}
function campFree(c) {
  for (const q in c.sheets) c.sheets[q].free();
  c.sheets = c.sheets && {};
}
function campDrop() {
  for (const k in campCubes) campFree(campCubes[k]);
  for (const k in campThings) campFree(campThings[k]);
  campCubes = {};
}
// The candles and bones on the floor.
const campThings = Object.fromEntries(
  [
    ['candle', 4],
    ['skull', 1],
    ['bones', 1]
  ].map(([id, n]) => [
    id,
    {
      sheets: {},
      A: {
        id,
        full: 192,
        size: 2.02,
        cut: [0, 0, 192, 192],
        dirs: [0, n],
        yaws: [1.25],
        idle: [...Array(n).keys()],
        anims: {}
      }
    }
  ])
);
function campCubeFig(c, f, x, y, s, left, dark) {
  const { A } = c,
    [a, b, w, h] = A.cut,
    S = A.size * TX * s,
    u = S / A.full,
    l = left && f <= c.last,
    k = l ? f + c.from : f,
    X = Math.round(x) - S / 2 + a * u,
    Y = Math.round(y) - S - A.lift * TX * s + b * u;
  if (c.sheets) {
    const im = campLive(c, A, left ? f + A.dirs[3] : f, u);
    if (!im) return;
    campX.imageSmoothingEnabled = true;
    campX.drawImage(
      dark ? c['dark' + left] || (c['dark' + left] = artTint(im, '#a78fbd')) : im,
      X,
      Y,
      w * u,
      h * u
    );
    campX.imageSmoothingEnabled = false;
    return;
  }
  let im = l ? c.left : c.right,
    sx = (k % A.cols) * w,
    sy = ((k / A.cols) | 0) * h;
  if (dark) {
    const n = 'dark' + l;
    if (!c[n]) {
      const o = document.createElement('canvas');
      o.width = w;
      o.height = h;
      o.getContext('2d').drawImage(im, sx, sy, w, h, 0, 0, w, h);
      c[n] = artTint(o, '#a78fbd');
    }
    im = c[n];
    sx = sy = 0;
  }
  campX.imageSmoothingEnabled = true;
  campX.imageSmoothingQuality = 'high';
  campX.drawImage(im, sx, sy, w, h, X, Y, w * u, h * u);
  campX.imageSmoothingEnabled = false;
}
// Hero k with its feet at (x, y), one art pixel s wide.
function campFig(k, f, x, y, s, flip, dark) {
  const cube = campCube(k);
  if (cube) return campCubeFig(cube, f, x, y, s, flip, dark);
  const A = HART[k],
    c = A && heroArt(k);
  campX.save();
  campX.translate(Math.round(x), Math.round(y));
  if (flip) campX.scale(-1, 1);
  if (c) {
    const w = (Math.round(((A.size * 32) / A.fw) * s * 4) / 4) * A.fw;
    campX.drawImage(
      dark ? c.dark || (c.dark = artTint(c.img, '#a78fbd')) : c.img,
      f * A.fw,
      0,
      A.fw,
      A.fw,
      -w / 2,
      -w,
      w,
      w
    );
  } else if (!A) campX.drawImage(sprite(k).c, -15 * s, -30 * s, 30 * s, 30 * s);
  campX.restore();
}
// Each hero comes to the front in its own way, playing its strip's enter frames (or walking, without them).
// ms: one round of them, in: the whole way. The Berserker's round is one big jump, on the ground in the first
// frame and the last; nobody can see the Rogue until she is there; the Mage floats; the Necromancer sits on a litter two undead carry; the Beast tamer rides; the Dancer dances.
const CAMP_WAY = {
    knight: { ms: 560, in: 1400 },
    rogue: { ms: 720, in: 1700 },
    pyro: { ms: 720, in: 1600 },
    berserker: { ms: 1400, in: 1400, hop: 52 },
    necro: { ms: 720, in: 2000 },
    tamer: { ms: 540, in: 1300 },
    dancer: { ms: 2640, in: 2640 }
  },
  CAMP_OUT = 520; // the plain walk back
const campWay = k => {
  const A = campHart(k);
  if (!A || !CAMP_WAY[k]) return null;
  // The cube figures have no frames of their own for it: the Berserker leaps (without the
  // blow), the Mage and the Necromancer stand.
  const f =
    A.enter ||
    A.anims.enter ||
    (A.dirs &&
      (k === 'berserker'
        ? [1, 3, 3, 3, 3, 3, 2, 9].map(i => A.anims.leap[i])
        : k === 'dancer'
          ? [...A.walk, ...A.walk, ...A.anims.swap, ...A.walk, ...A.anims.swap]
        : k === 'pyro' || k === 'necro'
          ? A.idle
          : 0)) ||
    A.walk;
  return f ? { f, ...CAMP_WAY[k] } : null;
};
// Moves hero k toward its place. Returns the frame to show while it is on its way, or -1.
function campMove(k, a, to, t, dt) {
  const w = to && campWay(k);
  if (a.at === to || reduced) {
    a.at = to;
    a.t0 = a.up = 0;
    return -1;
  }
  a.show = null;
  a.up = 0;
  if (!w) {
    a.t0 = 0;
    a.at = to ? Math.min(1, a.at + dt / 1000) : Math.max(0, a.at - dt / CAMP_OUT);
    const W = (campHart(k) || {}).walk;
    return W ? W[((t / (480 / W.length)) | 0) % W.length] : 0;
  }
  if (!a.t0) {
    a.t0 = t;
    a.from = a.at;
  }
  // Whole rounds, so a jump always ends on the ground.
  const n = Math.max(1, Math.round((w.in * (1 - a.from)) / w.ms)),
    q = (t - a.t0) / w.ms,
    i = q | 0,
    h = (q - i) * w.f.length,
    done = w.hop ? i + clamp((h - 1) / (w.f.length - 2), 0, 1) : q;
  a.at = q >= n ? 1 : Math.min(0.999, a.from + ((1 - a.from) * done) / n);
  const air = (h - 1) / (w.f.length - 2);
  if (w.hop && air > 0 && air < 1) a.up = 4 * air * (1 - air) * w.hop;
  if (w.hop && air >= 1 && a.land !== i) {
    a.land = i;
    a.dust = { t, at: a.at };
    a.shake = t;
  }
  if (a.at === 1) {
    a.t0 = 0;
    a.land = -1;
    a.up = 0;
  }
  return w.f[Math.min(w.f.length - 1, h | 0)];
}
// Where a hero at q (0 to 1) of its way stands, and how big.
const campAt = (g, i, q) => ({
  x: g.slot(i) + (g.W / 2 - g.slot(i)) * q,
  y: g.back + (g.front - g.back) * q,
  s: q === 1 ? g.big : g.u + (g.big - g.u) * q
});
function campDust(d, g, i, t) {
  const k = (t - d.t) / 520;
  if (k >= 1) return;
  const { x, y, s } = campAt(g, i, d.at);
  campX.fillStyle = `rgba(214,184,150,${0.55 * (1 - k)})`;
  for (const [vx, vy, z] of [
    [-1, 0.3, 4],
    [-0.8, 0.9, 3],
    [-1.3, 0.1, 3],
    [1, 0.3, 4],
    [0.8, 0.9, 3],
    [1.3, 0.1, 3],
    [-0.4, 0.5, 2],
    [0.45, 0.5, 2]
  ])
    campX.fillRect(
      Math.round(x + vx * (10 + 20 * (1 - (1 - k) * (1 - k))) * s),
      Math.round(y - vy * 14 * k * s),
      Math.round(z * s),
      Math.round(z * s)
    );
}
// How far hero o is off the ground (art pixels), and what is under it. SEAT: a rider's hips above its feet.
const SEAT = 12,
  LITTER = 23;
const campStrip = (n, id, t, ms) => {
  const f = (campHart(n) || {})[id];
  // ms is for four frames; the cube figures have more.
  return f && !reduced ? f[((t / ((ms * 4) / Math.max(4, f.length))) | 0) % f.length] : 0;
};
function campRide(o, g, t) {
  // Up in the first bit of the way, down in the last.
  const q = o.q,
    r = o.go ? clamp(Math.min(q / 0.1, (1 - q) / 0.12), 0, 1) : 0,
    cube = campCube(o.k);
  // Standing while getting on and off.
  if (!cube && o.go && r < 0.6 && (o.k === 'necro' || o.k === 'tamer'))
    o.f = HART[o.k].idle ? HART[o.k].idle[0] : 0;
  if (o.k === 'pyro') return r * (8 + 1.5 * Math.sin(t / 260));
  if (o.k === 'necro' && o.go) {
    // The undead rise from the floor with the litter, and sink back once he is there.
    campX.save();
    campX.beginPath();
    campX.rect(0, 0, g.W, o.y + 2 * o.s);
    campX.clip();
    for (const d of [-1, 1]) {
      const x = o.x + d * 25 * o.s;
      campShadow(x, o.y, 16 * o.s * r, Math.max(1, Math.round(o.s)), 0.35);
      campFig(
        'thrall',
        campStrip('thrall', 'walk', t + d * 90, 120),
        x,
        o.y + o.s + Math.round((1 - r) * 34 * o.s),
        o.s,
        o.flip
      );
    }
    campX.restore();
    o.lift = r;
    return r * (LITTER - (cube ? 0 : SEAT)) + (r === 1 && ((t / 240) | 0) % 2 ? 1 : 0);
  }
  if (o.k === 'tamer') {
    // The wolf runs under him, then stays at his side in front.
    const stay = !o.go && q === 1;
    if (o.go || stay) {
      const x = o.x - (stay || cube ? 27 : 27 * (1 - r) * (q > 0.5 ? 1 : 0)) * o.s;
      campX.globalAlpha = Math.min(1, q / 0.08);
      if (stay || cube || r < 1) campShadow(x, o.y - 2 * o.s, 34 * o.s, Math.max(1, Math.round(o.s)), 0.35);
      campFig(
        'wolf',
        campStrip('wolf', stay ? 'idle' : 'walk', t, stay ? 240 : 90),
        x,
        o.y - (stay ? o.s : 0),
        o.s,
        o.flip
      );
      campX.globalAlpha = 1;
    }
    return o.go && !cube ? r * (17 - SEAT) : 0;
  }
  return 0;
}
// The litter: two long bones on the undead's shoulders, behind his legs.
function campLitter(o, up) {
  const s = o.s,
    r = o.lift,
    y = Math.round(o.y - (up + (campCube(o.k) ? 0 : SEAT)) * s + (1 - r) * 34 * s),
    b = (x, dy, w, h, c) => {
      campX.fillStyle = c;
      campX.fillRect(Math.round(o.x + x * s), y + Math.round(dy * s), Math.round(w * s), Math.round(h * s));
    };
  if (r <= 0) return;
  campX.save();
  campX.beginPath();
  campX.rect(0, 0, campCv.width, o.y + 2 * s);
  campX.clip();
  b(-35, -1, 70, 4, '#1a1220');
  b(-34, 0, 68, 1, '#efe6cf');
  b(-34, 1, 68, 1, '#b8a98e');
  for (const x of [-36, 33]) {
    b(x - 1, -2, 5, 6, '#1a1220');
    b(x, -1, 3, 2, '#efe6cf');
    b(x, 1, 3, 2, '#b8a98e');
  }
  campX.restore();
}
function campFrame(k, a, t) {
  // Has the chosen hero's cube figure ready by the time the run begins.
  if (k === META.cls) name3d(k);
  const A = campHart(k);
  if (!A) return 0;
  if (a.show) {
    const f = A.anims[a.show.id],
      T = [A.T && A.T[a.show.id], ART_T[f.length], f.map((_, i) => 110 * (i + 1))].find(
        l => l && l.length === f.length
      ),
      i = T.findIndex(end => t - a.show.t < end * 1.7);
    if (i >= 0) return f[i];
    a.show = null;
  }
  return A.idle && !reduced ? A.idle[((t / (A.dirs ? 130 : 240)) | 0) % A.idle.length] : 0;
}
function campShadow(x, y, w, u, al) {
  campX.fillStyle = `rgba(6,3,9,${al})`;
  for (const [dy, q] of [
    [-2, 0.7],
    [-1, 0.92],
    [0, 1],
    [1, 0.92],
    [2, 0.7]
  ])
    campX.fillRect(Math.round(x - (w * q) / 2), Math.round(y + dy * u), Math.round(w * q), u);
}
function campCage(k, x, g, t, i) {
  const u = g.u,
    sw = reduced ? 0 : Math.round(Math.sin(t / 900 + i * 2) * 1.5) * u,
    w = 26 * u,
    h = 42 * u,
    l = Math.round(x - w / 2) + sw,
    y = g.wall - h + 2 * u;
  campX.fillStyle = '#4a4e5a';
  for (let q = y - 3 * u, n = 0; q > -4 * u; q -= 3 * u, n++)
    campX.fillRect(Math.round(x) + sw - (n & 1 ? u : 0), q, n & 1 ? 2 * u : u, 2 * u);
  campX.fillStyle = 'rgba(14,8,20,.6)';
  campX.fillRect(l, y, w, h);
  campX.save();
  campX.beginPath();
  campX.rect(l, y, w, h);
  campX.clip();
  if (campThere(k, t)) campFig(k, 0, x + sw, y + h - u, campCube(k) ? u * 0.86 : u, i > 2, true);
  campX.restore();
  for (let b = 0; b < 6; b++) {
    campX.fillStyle = '#7d8290';
    campX.fillRect(l + Math.round((b * (w - 2 * u)) / 5), y, u, h);
    campX.fillStyle = '#3b3e48';
    campX.fillRect(l + Math.round((b * (w - 2 * u)) / 5) + u, y, u, h);
  }
  for (const q of [y - u, y + h - u]) {
    campX.fillStyle = '#9aa0ad';
    campX.fillRect(l - u, q, w + 2 * u, u);
    campX.fillStyle = '#4a4e5a';
    campX.fillRect(l - u, q + u, w + 2 * u, 2 * u);
  }
}
const campGlow = (x, y, r, stops) => {
  const q = campX.createRadialGradient(x, y, 0, x, y, r);
  for (const [k, c] of stops) q.addColorStop(k, c);
  return q;
};
function drawStart(t) {
  if (!campCv.isConnected) return;
  const d = devicePixelRatio || 1,
    W = Math.round(campCv.clientWidth * d),
    H = Math.round(campCv.clientHeight * d),
    dt = Math.min(60, t - campT);
  campT = t;
  if (!W || !H) return;
  if (campCv.width !== W || campCv.height !== H) {
    campCv.width = W;
    campCv.height = H;
  }
  const g = campGeo(),
    u = g.u,
    key = [W, H, u, cubeOn() && !!cubeImg(CUBE_ART.tiles[0])].join();
  if (key !== campKey) {
    campKey = key;
    campPaint(g);
  }
  // Names and gems hang just above the heads.
  const top = `${Math.round((g.wall - 44 * u) / d)}px`;
  if (campCv.parentNode.style.getPropertyValue('--head') !== top)
    campCv.parentNode.style.setProperty('--head', top);
  campX.imageSmoothingEnabled = false;
  campX.globalCompositeOperation = 'source-over';
  // The floor shakes as the Berserker lands.
  const b = campAct.berserker,
    sh = b && b.shake ? 1 - (t - b.shake) / 260 : 0;
  campCv.style.transform = sh > 0 ? `translateY(${Math.round(Math.sin(t / 16) * 5 * sh)}px)` : '';
  campX.drawImage(campBg, 0, 0);
  for (const [n, fx, y] of [
    ['skull', 0.07, g.wall + 40 * u],
    ['bones', 0.93, g.wall + 36 * u]
  ])
    campProp(n, W * fx, y, 0, u);
  const ks = Object.keys(CLASSES),
    fig = [];
  ks.forEach((k, i) => {
    if (!META.unlocked[k]) return campCage(k, g.slot(i), g, t, i);
    const a = campOf(k),
      to = META.cls === k ? 1 : 0,
      f = campMove(k, a, to, t, dt),
      left = g.slot(i) > W / 2,
      coming = f >= 0;
    fig.push({
      q: a.at,
      ...campAt(g, i, a.at),
      f: f < 0 ? campFrame(k, a, t) : f,
      k,
      i,
      a,
      go: coming && to,
      flip: coming ? left === !!to : !to && left
    });
  });
  fig.sort((a, b) => a.y - b.y);
  const put = o => {
    // The Rogue: a glimmer on her way, there at once when she steps into the light.
    if (o.k === 'rogue' && o.go) o.a.seen = t;
    const al =
      campThere(o.k, t) * (o.k === 'rogue' && o.a.seen ? 0.2 + 0.8 * clamp((t - o.a.seen) / 380, 0, 1) : 1);
    if (!al) return;
    campShadow(o.x, o.y, 22 * o.s, Math.max(1, Math.round(o.s)), 0.42 * al * al);
    if (o.a.dust) campDust(o.a.dust, g, o.i, t);
    const up = campRide(o, g, t) || o.a.up || 0;
    if (o.k === 'necro' && o.go) campLitter(o, up);
    campX.globalAlpha = al;
    campFig(o.k, o.f, o.x, o.y + o.s - Math.round(up * o.s), o.s, o.flip);
    campX.globalAlpha = 1;
  };
  for (const o of fig) if (o.q < 0.5) put(o);
  // The dark, and the lantern's light around the hero in front.
  const fl = reduced ? 1 : 1 + 0.012 * Math.sin(t / 170) + 0.01 * Math.sin(t / 71),
    r = Math.max(W * 0.62, H * 0.72) * fl,
    ly = g.front - 14 * g.big;
  campX.globalCompositeOperation = 'multiply';
  campX.fillStyle = campGlow(W / 2, ly, r, [
    [0, '#fff4dc'],
    [0.3, '#f0c698'],
    [0.62, '#8f6a72'],
    [1, '#33253f']
  ]);
  campX.fillRect(0, 0, W, H);
  campX.globalCompositeOperation = 'source-over';
  campX.fillStyle = campGlow(W / 2, g.front - 4 * u, 30 * g.big * fl, [
    [0, 'rgba(255,190,110,.30)'],
    [1, 'rgba(255,170,90,0)']
  ]);
  campX.fillRect(0, 0, W, H);
  // The candles burn on their own.
  for (const fx of [0.13, 0.88]) {
    const x = W * fx,
      y = g.front - (fx < 0.5 ? 0 : 12 * u);
    campProp('candle', x, y, t + fx * 900, u);
    campX.fillStyle = campGlow(x, y - 8 * u, 26 * u, [
      [0, 'rgba(255,170,80,.26)'],
      [1, 'rgba(255,150,70,0)']
    ]);
    campX.fillRect(x - 26 * u, y - 34 * u, 52 * u, 52 * u);
  }
  for (const o of fig) if (o.q >= 0.5) put(o);
}
