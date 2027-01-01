/* ---------- the Undead King's throne scene, and the glimpses of the man he is ----------
   Looks only: nothing here changes a rule, and all chance is RC(). The scene is drawn by live/engine.js
   (tools/live/throne.js), his looks are in tools/live/king.js. Without a graphics card both are left out. */
// How human he looks: one step for each hero who is free besides your first (0 bones, 6 a man).
const kingLook = () => clamp(Object.keys(CLASSES).filter(k => META.unlocked[k]).length - 1, 0, 6);
// What he says to you as he gets up, by look. At first you only hear a law.
const KING_SAYS = [
  'KNEEL.',
  'Stop.',
  'Go. Home.',
  'Who told you to come here?',
  'I do not kill heroes. I lock them up.',
  'You dreamed of me. So did they. Ask yourself who sends it.',
  'I am so tired. If you must do this, then finish what I could not.'
];
let throne = null;
// The last fight: every hero is free, so he fights as the man he is, and his death is the finale (ui/finale.js).
const lastFight = () =>
  !!RUN && RUN.mode === 'normal' && RUN.floor === 10 && !RUN.freedNow && Object.keys(CLASSES).every(k => META.unlocked[k]);
// The first time he is awake in your sight.
function throneTurn() {
  if (!RUN || !RUN.active || RUN.floor !== 10 || RUN.mode === 'arena' || RUN.inTomb || modal) return;
  const m = RUN.mons.find(m => m.t === 'king' && !m.dead);
  if (!m || P.dead) return;
  if (!RUN.throne && m.awake && vis[I(m.x, m.y)]) {
    RUN.throne = 1;
    if (!TESTMODE) throneShow();
  }
  manTurn(m);
}
function throneShow(done) {
  if (throne || !camera || !window.cubeThrone) return done && done();
  cancelWalk();
  const box = document.createElement('div'),
    c = document.createElement('canvas');
  box.id = 'throne';
  box.append(c);
  box.insertAdjacentHTML('beforeend', '<i></i><i></i><p aria-live="polite"></p><small>Press any key to skip</small>');
  document.body.append(box);
  const was = modal;
  modal = 'throne';
  const look = kingLook(),
    caged = Object.keys(CLASSES).filter(k => !META.unlocked[k]),
    line = box.querySelector('p');
  let S;
  const end = () => {
    if (!throne) return;
    throne = null;
    removeEventListener('keydown', key, true);
    box.classList.add('out');
    modal = was;
    setTimeout(() => {
      box.remove();
      if (S) S.free();
    }, 450);
    renderUI();
    if (done) done();
  };
  const key = e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!e.repeat && throne && throne.ms > 300) end();
  };
  throne = { ms: 0 };
  addEventListener('keydown', key, true);
  box.addEventListener('click', end);
  const fail = e => {
    console.warn(e.message);
    end();
  };
  // Leave the page a moment to turn black before the room is built.
  setTimeout(() => {
    if (!throne) return;
    try {
      S = window.cubeThrone(c, { look, hero: P.cls, caged: caged.slice(0, 6), cages: 6, talk: KING_SAYS[look].length * 32 + 200, hold: 1500 + KING_SAYS[look].length * 14 });
    } catch (e) {
      return fail(e);
    }
    let q = 1,
      last = 0,
      slow = 0,
      size = '';
    const B = S.beats,
      fit = () => {
        const w = box.clientWidth,
          h = box.clientHeight,
          k = Math.min(DPR, Math.sqrt(2.3e6 / (w * h))) * q,
          s = `${w},${h},${k}`;
        if (s !== size) S.size(Math.max(2, Math.round(w * k)), Math.max(2, Math.round(h * k)));
        size = s;
      },
      hear = [[250, 'b_seal', 0.35, 0.6], [B.back + 700, 'b_raise', 0.4, 0.8], [B.line, 'b_king', 0.8, 1], [B.rise + 150, 'stance', 0.6, 0.7]];
    for (let t = B.pan + 900; t < B.hero + 100; t += 290) hear.push([t, 'footstep', 1, 1]);
    const tick = t => {
      if (!throne) return;
      const dt = last ? t - last : 0;
      last = t;
      const ms = (throne.ms += Math.min(100, dt));
      // A slow graphics card gets a smaller picture.
      if (dt > 30 && ++slow > 12 && q > 0.4) {
        slow = 0;
        q *= 0.72;
      }
      try {
        fit();
        S.draw(ms);
      } catch (e) {
        return fail(e);
      }
      for (const h of hear)
        if (h[0] <= ms && !h.on) {
          h.on = 1;
          sfx(h[1], { vol: h[2], pitch: h[3] });
        }
      const say = KING_SAYS[look],
        n = Math.max(0, Math.floor((ms - B.line) / 32));
      if (line.textContent.length !== Math.min(n, say.length)) line.textContent = say.slice(0, n);
      if (ms >= B.end) return end();
      requestAnimationFrame(tick);
    };
    try {
      // Everything once, behind the black, so that nothing stutters later.
      fit();
      S.draw(B.line);
      S.draw(B.hero);
      S.draw(0);
    } catch (e) {
      return fail(e);
    }
    requestAnimationFrame(tick);
  }, 60);
}

// ---------- for one turn of the fight you see the man ----------
// The chance each turn, by look. More often the more heroes are free, never often: about one fight in four
// (of 30 turns) shows it with one hero free, about half of them with five. MAN_REST: turns before it can come again.
const MAN_ODDS = [0, 0.01, 0.013, 0.016, 0.02, 0.024],
  MAN_REST = 10,
  MAN_IN = 260;
function manTurn(m) {
  const n = kingLook();
  if (!n || !camera) return;
  manArt(n);
  // In the last fight you see the man all the time.
  if (lastFight()) return;
  if (m._man && m._man.turn < RUN.turn && !m._man.out) m._man.out = now();
  const rest = m._man ? RUN.turn - m._man.turn : MAN_REST;
  if (m.awake && vis[I(m.x, m.y)] && rest >= MAN_REST && RC() < MAN_ODDS[n]) manShow(m);
}
function manShow(m) {
  m._man = { turn: RUN.turn, t: now(), out: 0 };
  sfx('blink', { vol: 0.55, pitch: 0.5 });
}
const manName = n => `king_man${n}3d`;
// His human look is a figure of its own; made when it is first needed.
function manArt(n) {
  const k = manName(n);
  if (!HART[k]) HART[k] = { ...HART.king3d, id: 'king_man' + n };
  return heroArt(k);
}
// Is he seen as a man right now? It flickers as it comes and goes.
function isMan(e) {
  if (camera && lastFight()) return !!manArt(6);
  const M = e._man;
  if (!M || !camera) return false;
  const t = now() - (M.out || M.t);
  if (M.out) return t < 150 && !reduced && ((t / 50) | 0) % 2 === 1;
  return (reduced || t > MAN_IN || ((t / 52) | 0) % 2 === 0) && !!manArt(kingLook());
}
