/* ---------- the opening: shown once, before the tutorial of a new player ----------
   Looks only. The pictures are drawn by live/engine.js (tools/live/intro.js). */
const INTRO = {
  old: 'Long ago, one hero kept this town safe.',
  gone: 'One day he went into the mountain. He never came back.',
  burn: 'Every night you dream of the day it burns.',
  turn: 'Then one night, the dream is different.',
  see: 'You see where they come from, and how each one falls.',
  come: 'The next night, they come.',
  // The voice from the dream.
  left: 'Left.',
  behind: 'Behind you.',
  now: 'Now.',
  won: 'It goes exactly as you dreamed.',
  tracks: 'The tracks lead to the mountain.',
  only: 'Only you can save them.'
};
// What is heard while a story runs (audio/music.js asks): { mood, place }. null when none runs.
let intro = null;
// Plays a story from live/engine.js. o: { make(canvas): the scene, sounds(scene): [[when, name, volume, pitch]],
// mood(ms, scene): what the music does, place: whose files, files: what to fetch ahead }.
// done(seen) is called when it is over; seen is false if it could not be drawn.
function storyShow(o, done) {
  if (intro) return;
  cancelWalk();
  const box = document.createElement('div'),
    was = modal;
  box.id = 'intro';
  box.innerHTML =
    '<canvas></canvas><b></b><i></i><i></i><p aria-live="polite"></p><small hidden><span>Click or press Space for the next line</span><button type="button" data-skip>Skip</button></small>';
  document.body.append(box);
  const q = s => box.querySelector(s),
    line = q('p'),
    veil = q('b'),
    hint = q('small');
  modal = 'intro';
  intro = { mood: o.first, place: o.place };
  let S,
    on = false,
    ms = 0,
    last = 0,
    slow = 0,
    k = 1,
    size = '',
    hear = [],
    marks = [];
  const jump = to => {
    hear = hear.filter(h => h[0] >= to);
    ms = to;
  };
  const next = () => {
    if (!on) return;
    const to = marks.find(m => m > ms + 60);
    if (to != null) jump(to);
  };
  const end = seen => {
    if (!intro) return;
    intro = null;
    removeEventListener('keydown', key, true);
    modal = was;
    box.classList.add('out');
    setTimeout(() => {
      box.remove();
      if (S) S.free();
    }, 750);
    if (done) done(!!seen);
  };
  const fail = e => {
    console.warn(e.message);
    end();
  };
  const fit = () => {
    const w = box.clientWidth,
      h = box.clientHeight,
      r = Math.min(DPR, Math.sqrt(2.3e6 / (w * h))) * k,
      s = `${w},${h},${r}`;
    if (s !== size) S.size(Math.max(2, Math.round(w * r)), Math.max(2, Math.round(h * r)));
    size = s;
  };
  const tick = now => {
    if (!intro) return;
    const dt = last ? now - last : 0,
      t = S.t;
    last = now;
    ms += Math.min(100, dt);
    // A slow graphics card gets a smaller picture.
    if (dt > 30 && ++slow > 12 && k > 0.4) {
      slow = 0;
      k *= 0.72;
    }
    if (ms >= t.end) return end(true);
    intro.mood = o.mood(ms, S);
    try {
      fit();
      S.draw(ms);
    } catch (e) {
      return fail(e);
    }
    veil.style.background = S.veil[0];
    veil.style.opacity = S.veil[1];
    hear = hear.filter(h => h[0] > ms || (sfx(h[1], { vol: h[2], pitch: h[3], force: 1 }), 0));
    const l = S.says.find(l => ms >= l.t && ms < l.end),
      say = l ? l.s.slice(0, Math.max(0, Math.floor((ms - l.t) / (l.s.length < 13 ? 14 : 28)))) : '';
    if (line.textContent !== say) line.textContent = say;
    line.className = l ? l.who : '';
    requestAnimationFrame(tick);
  };
  const begin = () => {
    if (!S || on) return;
    on = true;
    line.textContent = line.className = '';
    hint.hidden = false;
    requestAnimationFrame(tick);
  };
  const key = e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Tab' || (e.key === 'Enter' && e.target.closest && e.target.closest('#intro button'))) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.repeat) return;
    if (!on) begin();
    else if (e.key === 'Escape') end(true);
    else next();
  };
  addEventListener('keydown', key, true);
  box.addEventListener('click', e => {
    if (e.target.closest('[data-skip]')) end(true);
    else if (!on) begin();
    else next();
  });
  // Fetched ahead, so each piece is there when its picture comes.
  if (window.MUSIC) for (const f of o.files) if (window.MUSIC[f]) fetch(window.MUSIC[f]).catch(() => {});
  liveReady.then(() => {
    if (!intro) return;
    // Without a graphics card there is no scene.
    if (!camera || !window.cubeIntro) return end();
    setTimeout(() => {
      if (!intro) return;
      try {
        S = o.make(q('canvas'));
        S.calm = reduced;
        const t = S.t;
        hear = o.sounds(S).sort((a, b) => a[0] - b[0]);
        marks = [...S.cuts.map(c => c[1]), ...S.says.filter(l => l.end - l.t > 1500).map(l => l.t), t.end].sort((a, b) => a - b);
        // Everything once, behind the black, so that nothing stutters later.
        fit();
        for (const c of S.cuts) S.draw(c[1] + 1000);
      } catch (e) {
        return fail(e);
      }
      // Browsers play no sound before the first key or click.
      if (AC && AC.state === 'running') return begin();
      line.className = 'wait';
      line.textContent = MOB() ? 'Tap to begin' : 'Press any key to begin';
    }, 60);
  });
}
// The opening.
function introSounds(S) {
  const t = S.t;
  const L = [[t.burn, 'hellfire', 0.9, 0.6], [t.burn + 1500, 'm_beast_alert', 0.5, 0.7], [t.wake, 'b_dark', 0.4, 0.8], [t.dream, 'b_raise', 0.35, 1.2], [t.come + 250, 'm_beast_alert', 0.9, 0.8], [t.come + 1500, 'm_demon_alert', 0.6, 0.9], [t.cheer + 800, 'freed', 0.8, 1], [t.gate + 2600, 'b_seal', 0.45, 0.5], [t.dark, 'b_dark', 0.7, 0.6]];
  for (let a = t.burn + 700; a < t.wake - 400; a += 1300) L.push([a, 'fireBlast', 0.22, 0.5]);
  // The same fight twice: far away in the dream, then for real.
  for (const [a, v] of [[t.fight1, 0.3], [t.fight2, 1]]) {
    const [h0, h1, h2] = S.hits.map(h => a + h);
    L.push([h0 - 320, 'm_beast_atk', 0.8 * v, 0.9], [h0, 'crit', v, 1], [h0 + 60, 'm_beast_die', 0.8 * v, 1], [h1, 'bash', v, 1], [h1 + 60, 'm_demon_die', 0.8 * v, 1], [h2 - 900, 'm_spirit_alert', 0.7 * v, 0.9], [h2 - 100, 'charge', v, 1], [h2 + 40, 'execute', v, 1], [h2 + 120, 'm_spirit_die', 0.9 * v, 0.9]);
  }
  for (const [a, b] of [[t.road + 200, t.gate], [t.gate + 100, t.gate + 1100], [t.dark - 800, t.dark + 700]]) for (let c = a; c < b; c += 290) L.push([c, 'footstep', 1, 1]);
  return L;
}
// The town, the nightmare, the fight (only the real one has the drums), the town again, the voice at the gate.
const introMood = (ms, { t }) =>
  ms < t.burn - 300 ? 'soft' : ms < t.come ? 'dread' : ms < t.cheer - 300 ? 'fight' : ms < t.gate ? 'soft' : ms < t.dark ? 'dread' : 'out';
function introShow(done) {
  storyShow(
    {
      make: cv => window.cubeIntro(cv, { lines: INTRO }),
      sounds: introSounds,
      mood: introMood,
      first: 'soft',
      place: 'intro',
      files: ['scene-soft', 'scene-dread', 'scene-fight', 'hit', 'crypt-calm', 'crypt-drums']
    },
    done
  );
}
