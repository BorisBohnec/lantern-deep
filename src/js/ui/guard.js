/* ---------- the last scene of the story: you hold the gate, and another hero comes for you ----------
   Looks only. Drawn by live/engine.js (tools/live/guard.js). Without a graphics card the run ends without it. */
const GUARD = {
  hold: 'Someone has to hold it.',
  years: 'Years go by.',
  beg: 'Go home. Please.',
  // What the other one hears instead, as you did.
  law: 'KNEEL.',
  over: 'And the dreams go on.'
};
let guard = null,
  guardSeen = null; // the run whose ending is running or over
// Satan is beaten at the gate (satanDown, and again if the game was closed in between): the scene, then the run is won.
function gateOver() {
  if (guardSeen === RUN || !RUN.active) return;
  guardSeen = RUN;
  // No more picks for a run that is over.
  Object.assign(RUN, { pending: 0, pendQ: [], relicOpts: null, subPend: null });
  if (modal) closeModal();
  const won = () => RUN && RUN.active && endRun('win');
  if (TESTMODE) return setTimeout(won, 1600);
  setTimeout(() => guardShow(won), 2400);
}
function guardShow(done) {
  if (guard || finale || !camera || !window.cubeGuard) return done && done();
  cancelWalk();
  const box = document.createElement('div');
  box.id = 'throne';
  box.innerHTML = '<canvas></canvas><i></i><i></i><p aria-live="polite"></p><small>Press Escape to skip</small>';
  document.body.append(box);
  const line = box.querySelector('p'),
    c = box.querySelector('canvas'),
    was = modal,
    others = Object.keys(CLASSES).filter(k => k !== P.cls),
    next = others[(RC() * others.length) | 0];
  modal = 'throne';
  let S;
  const end = () => {
    if (!guard) return;
    guard = finale = null;
    removeEventListener('keydown', key, true);
    modal = was;
    box.classList.add('out');
    setTimeout(() => {
      box.remove();
      if (S) S.free();
    }, 450);
    if (done) done();
  };
  const key = e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.key === 'Escape' && !e.repeat) end();
  };
  const fail = e => {
    console.warn(e.message);
    end();
  };
  guard = { ms: 0 };
  // The music of the King's last scene, in its moods (audio/music.js).
  finale = { mood: 'soft' };
  addEventListener('keydown', key, true);
  box.querySelector('small').addEventListener('click', end);
  setTimeout(() => {
    if (!guard) return;
    try {
      S = window.cubeGuard(c, { hero: P.cls, next, calm: reduced });
    } catch (e) {
      return fail(e);
    }
    let q = 1,
      last = 0,
      slow = 0,
      size = '';
    const B = S.beats,
      says = [
        [B.line, B.dark, GUARD.hold],
        [B.dark + 1000, B.dawn - 300, GUARD.years],
        [B.beg, B.bones, GUARD.beg],
        [B.law, B.face, GUARD.law],
        [B.black + 900, B.end - 300, GUARD.over]
      ],
      fit = () => {
        const w = box.clientWidth,
          h = box.clientHeight,
          k = Math.min(DPR, Math.sqrt(2.3e6 / (w * h))) * q,
          s = `${w},${h},${k}`;
        if (s !== size) S.size(Math.max(2, Math.round(w * k)), Math.max(2, Math.round(h * k)));
        size = s;
      };
    let hear = [[B.bones, 'b_raise', 0.5, 0.7], [B.law, 'b_king', 0.9, 1], [B.strike, 'stance', 0.7, 0.8], [B.black, 'slam', 0.9, 0.6]];
    for (let t = B.dawn + 200; t < B.stop; t += 290) hear.push([t, 'footstep', 1, 1]);
    for (let t = B.strike; t < B.black; t += 170) hear.push([t, 'footstep', 1, 1.1]);
    const tick = t => {
      if (!guard) return;
      const dt = last ? t - last : 0;
      last = t;
      const ms = (guard.ms += Math.min(100, dt));
      // A slow graphics card gets a smaller picture.
      if (dt > 30 && ++slow > 12 && q > 0.4) {
        slow = 0;
        q *= 0.72;
      }
      finale.mood = ms < B.dark ? 'soft' : ms < B.bones ? 'hollow' : 'dread';
      try {
        fit();
        S.draw(ms);
      } catch (e) {
        return fail(e);
      }
      hear = hear.filter(h => h[0] > ms || (sfx(h[1], { vol: h[2], pitch: h[3], force: 1 }), 0));
      const l = says.find(l => ms >= l[0] && ms < l[1]),
        say = l ? l[2].slice(0, Math.floor((ms - l[0]) / 45)) : '';
      if (line.textContent !== say) line.textContent = say;
      if (ms >= B.end) return end();
      requestAnimationFrame(tick);
    };
    try {
      // Everything once, behind the black, so that nothing stutters later.
      fit();
      for (const m of [B.face, B.stop, 0]) S.draw(m);
    } catch (e) {
      return fail(e);
    }
    requestAnimationFrame(tick);
  }, 400);
}
