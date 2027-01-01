/* ---------- the defeat screen ---------- */
// Shown when a run ends in death: on the left the room, whoever killed you and you on the floor (drawn on the start
// screen's canvas, in the look of the area you fell in), on the right how the run went.
let fell = null;
// The kind of monster behind a killing blow: src is a monster, or words such as "the orc's axe". Null for lava and the like.
function killerOf(src) {
  if (src && src.t && MON[src.t]) return src.t === 'slime' && src.gen ? slimeArt(src) : src.t;
  if (typeof src !== 'string') return null;
  const hit = Object.keys(MON).filter(k =>
    src.toLowerCase().includes(MON[k].n.toLowerCase().replace(/^the /, ''))
  );
  return hit.sort((a, b) => MON[b].n.length - MON[a].n.length)[0] || null;
}
// The floors of the way down: lit as far as you came, guardians and the King as bigger stones.
function fellTrack(S) {
  if (S.arena) return `<p class="df-best">Best in the Arena: wave ${S.best}</p>`;
  const n = 10,
    at = S.circle || S.floor,
    big = S.circle ? [10] : [3, 6, 9, 10],
    word = S.circle ? 'Circle' : 'Floor';
  return `<ol class="df-way" aria-label="${word} ${at} of ${n}">${Array.from({ length: n }, (_, i) => {
    const f = i + 1;
    return `<li class="${f < at ? 'done' : f === at ? 'here' : ''}${big.includes(f) ? ' big' : ''}"><span>${f}</span></li>`;
  }).join(
    ''
  )}</ol><p class="df-best">${S.record ? '<b>Deeper than ever before.</b>' : `Your deepest: ${S.circle ? `circle ${S.best}` : S.best > 10 ? `circle ${S.best - 10} of Hell` : `floor ${S.best}`}`}</p>`;
}
function openDefeat() {
  const S = fell,
    C = campSummary;
  if (!S || !C) return openCamp();
  const again = S.arena ? 'Fight again' : `Try again as ${CLASSES[S.cls].n}`;
  openModal(
    'defeat',
    `<div class="df"><div class="df-stage"></div><section class="df-side"><h2>Defeat</h2><p class="df-how"><b>${C.title}.</b> ${C.line}</p>${fellTrack(S)}<div class="df-sum">${C.items
      .slice(S.arena ? 0 : 1)
      .map(([k, v]) => `<span><b>${v}</b>${k}</span>`)
      .join(
        ''
      )}</div>${S.relics.length ? `<div class="df-relics" aria-label="Relics you carried">${S.relics.map(id => `<img src="${icon('relic:' + id)}" alt="${RL[id] ? RL[id].n : id}" title="${RL[id] ? RL[id].n : id}">`).join('')}</div>` : ''}${C.brokeOut ? `<div class="df-rogue"><img src="${icon('rogue')}" alt=""><p><b>The Rogue</b>“I got bored waiting for you to come save me down on the tenth floor, so I broke out on my own... skill issue.”</p></div>` : ''}${C.unl && C.unl.length ? `<p class="df-unl"><b>New unlocks:</b> ${C.unl.join(', ')}</p>` : ''}<div class="df-acts"><button type="button" class="go" data-again>${again}</button><button type="button" class="st-second" data-tocamp>Back to camp</button>${C.rp ? '<button type="button" class="ghost" data-export title="Save every move of this run as a file, so it can be played back">Export run</button>' : ''}</div></section></div>`
  );
  card.querySelector('.df-stage').prepend(campCv);
  drawDefeat(performance.now());
}
// Both ways out. The camp needs no second summary.
function leaveDefeat(again) {
  const S = fell;
  fellFree();
  fell = campSummary = null;
  campTab = 'heroes';
  if (!again) return openCamp();
  modal = null;
  $('#modal').hidden = true;
  if (S.arena) newRun(S.cls, 'arena');
  else startRun(S.cls);
}
// Figures at the size of this screen: { c, w, h, x, y }, x and y from the middle of the feet to the corner.
let fellPics = {};
function fellFree() {
  for (const k in fellPics) if (fellPics[k] && fellPics[k].sheet) fellPics[k].sheet.free();
  fellPics = {};
}
// name's frame k (standing, seen from the front), T pixels a tile. Without cubes its small picture serves.
function fellFig(name, T, k) {
  const n3 = name3d(name),
    A = n3 !== name && HART[n3],
    key = [n3, T, !!camera].join();
  let f = fellPics[key];
  if (!f) {
    if (A) {
      const u = (A.size * T) / A.full,
        [x, y, w, h] = A.cut;
      f = {
        A,
        u,
        w: Math.round(w * u),
        h: Math.round(h * u),
        x: (x - A.full / 2) * u,
        y: (y - A.full * 0.85) * u
      };
      if (camera) f.sheet = liveSheet(A, f.w, f.h);
    } else {
      f = { im: new Image(), w: 1.3 * T, h: 1.3 * T, x: -0.65 * T, y: -1.24 * T };
      f.im.src = icon(name);
    }
    fellPics[key] = f;
  }
  if (!A) return { ...f, c: f.im.complete && f.im.width ? f.im : null };
  const at = A.dirs[1] + A.idle[k % A.idle.length];
  if (f.sheet) return { ...f, c: f.sheet.cell(at) };
  const c = document.createElement('canvas');
  c.width = f.w;
  c.height = f.h;
  putFrame(c.getContext('2d'), heroArt(n3).img, A, at, -A.cut[0] * f.u, -A.cut[1] * f.u, A.full * f.u);
  return { ...f, c };
}
// You, on the floor: the model tipped over, or your picture laid on its side.
function fellHero(T) {
  const n = fell.mail && camera ? 'necro_mail' : fell.cls,
    A = HART[n + '3d'],
    key = ['down', n, T, !!camera].join();
  if (fellPics[key]) return fellPics[key];
  const S = Math.round(2.6 * T);
  if (camera && A) {
    const c = camera.shoot(A.id, 'idle', 0, 0.5, 260, 90, [0, 0, 260, 260], S, S, 1);
    return (fellPics[key] = { c, w: S, h: S, x: -S / 2, y: (-S * 170) / 260 });
  }
  const f = fellFig(fell.cls, T, 0);
  if (!f.c) return f;
  const c = document.createElement('canvas'),
    x = c.getContext('2d');
  c.width = f.h;
  c.height = f.w;
  x.imageSmoothingEnabled = false;
  x.rotate(-Math.PI / 2);
  x.drawImage(f.c, -f.w, 0, f.w, f.h);
  return (fellPics[key] = { c, w: f.h, h: f.w, x: -f.h / 2, y: -f.w * 0.75 });
}
function drawDefeat(t) {
  if (!campCv.isConnected || !fell) return;
  if (!fell.t0) fell.t0 = t;
  const d = devicePixelRatio || 1,
    W = Math.round(campCv.clientWidth * d),
    H = Math.round(campCv.clientHeight * d),
    since = reduced ? 1e4 : t - fell.t0;
  if (!W || !H) return;
  if (campCv.width !== W || campCv.height !== H) {
    campCv.width = W;
    campCv.height = H;
    fellFree();
  }
  campCv.style.transform = '';
  const g = campGeo(),
    bi = fell.bi,
    key = ['fell', W, H, bi, !!cubeImg(CUBE_ART.tiles[bi])].join();
  if (key !== campKey) {
    campKey = key;
    campPaint(g, bi);
  }
  const put = (f, x, y) => f.c && campX.drawImage(f.c, Math.round(x + f.x), Math.round(y + f.y), f.w, f.h),
    fl = reduced ? 1 : 1 + 0.03 * Math.sin(t / 170) + 0.025 * Math.sin(t / 71),
    at = [W * 0.5, H * 0.8];
  campX.globalCompositeOperation = 'source-over';
  campX.imageSmoothingEnabled = false;
  campX.drawImage(campBg, 0, 0);
  campX.imageSmoothingEnabled = true;
  // The one who did it steps out of the dark, as big as the room allows.
  const k = fell.by;
  if (k) {
    const A = HART[name3d(k)],
      tall = (A && A.dirs && A.top) || 1.2,
      T = Math.round(Math.min(H * 0.44, (H * 0.62) / tall)),
      y = g.wall + (H - g.wall) * 0.36,
      come = clamp((since - 250) / 900, 0, 1);
    campShadow(at[0], y, T * 0.95, g.u, 0.5 * come);
    campX.globalAlpha = come;
    put(fellFig(k, T, reduced ? 0 : (t / 150) | 0), at[0], y);
    campX.globalAlpha = 1;
  }
  // Red light from behind, dark from the sides, and what is left of your lantern.
  campX.globalCompositeOperation = 'multiply';
  campX.fillStyle = campGlow(W / 2, H * 0.72, Math.max(W, H) * 0.62, [
    [0, '#e8b9a0'],
    [0.35, '#a4585a'],
    [0.7, '#4a2740'],
    [1, '#1c1026']
  ]);
  campX.fillRect(0, 0, W, H);
  campX.globalCompositeOperation = 'source-over';
  const T = Math.round(H * 0.3);
  campShadow(at[0], at[1], T * 1.5, g.u, 0.45);
  put(fellHero(T), ...at);
  const cx = W * 0.5 + T * 1.25,
    cy = H * 0.86,
    r = T * 1.5 * fl;
  campProp('candle', cx, cy, t, g.u);
  campX.globalCompositeOperation = 'lighter';
  campX.fillStyle = campGlow(cx, cy - 9 * g.u, r, [
    [0, 'rgba(255,170,80,.34)'],
    [1, 'rgba(255,140,60,0)']
  ]);
  campX.fillRect(cx - r, cy - r - 9 * g.u, 2 * r, 2 * r);
  // Embers drift up.
  if (!reduced)
    for (let i = 0; i < 16; i++) {
      const q = (t / (5200 + i * 310) + i * 0.37) % 1,
        s = Math.max(2, Math.round(g.u * (i % 3 ? 0.6 : 0.9)));
      campX.fillStyle = `rgba(255,${110 + (i % 4) * 25},70,${0.75 * Math.sin(q * Math.PI)})`;
      campX.fillRect(
        Math.round(W * ((i * 0.618) % 1) + Math.sin(t / 900 + i * 2) * 9 * g.u),
        Math.round(H * (1 - q * 0.9)),
        s,
        s
      );
    }
  campX.globalCompositeOperation = 'source-over';
}
