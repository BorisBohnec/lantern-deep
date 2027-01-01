/* ---------- music (13.4) ----------
   One track per place, in music/ (tools/build.js lists the files, with a hash, in window.MUSIC).
   An area has <area>-calm.mp3, which never stops, and <area>-drums.mp3: drums and bass that come in on top of it
   while something hunts you, with a blow on the drum (hit.mp3) when the fight starts. A boss has <boss>-calm.mp3
   for its first half and <boss>-fight.mp3 for its second. Both files of a place are the same length and run
   together, so a change is only a fade and the tune never starts over. win and defeat play once.
   The scenes (ui/intro.js, ui/origin.js, ui/finale.js) have one piece of their own, the main tune at half the Crypt's speed, in five
   moods: scene-<mood>.mp3. Same key, chords and beat, all running together, so a new mood is a fade as well.
   Files are fetched when a place first needs them. The portable file has none and stays silent. */
// Length of one round in seconds: bars * beats * 60 / speed. Each file carries half a second more on both sides
// (the end before the start, the start after the end), so the silence an mp3 adds at its edges is never heard.
const TRACKS = {
  camp: (18 * 4 * 60) / 68,
  crypt: (24 * 4 * 60) / 116,
  caverns: (20 * 5 * 60) / 96,
  forge: (24 * 4 * 60) / 112,
  boss: (32 * 4 * 60) / 150,
  king: (32 * 3 * 60) / 112,
  hell: (20 * 4 * 60) / 66,
  satan: (40 * 4 * 60) / 138,
  intro: (16 * 4 * 60) / 58,
  finale: (16 * 4 * 60) / 58,
  origin: (16 * 4 * 60) / 58,
  win: 15,
  defeat: 24
};
const MUS_PAD = 0.5;
// The moods each scene uses, and how loud each of them is in every part of the scenes.
const SCENE_FILES = { intro: ['soft', 'dread', 'fight'], finale: ['soft', 'dread', 'hollow'], origin: ['memory', 'dread', 'hollow'] };
const SCENE_MIX = {
  soft: { soft: 1 },
  dread: { dread: 1 },
  fight: { fight: 1 },
  hollow: { hollow: 1 },
  gift: { soft: 1, dread: 0.3 }, // something is wrong with it
  // A hero remembers: a music box. The attack grows over it, and what is left is low and slow.
  memory: { memory: 1 },
  raid: { dread: 1, memory: 0.3 },
  after: { hollow: 0.75, memory: 0.6 },
  cut: {}, // breaks off at once
  out: {}
};
const mus = {
  on: null, // what plays: { id, g, vers: { calm: gain, drums or fight: gain }, srcs, end }
  want: null,
  busy: null, // the place being fetched
  fail: {}, // place -> when fetching it went wrong
  once: null, // the ending already played
  cue: null, // how the last run ended ('win' or 'defeat'), until its music is over: set by endRun
  fightAt: -1e9, // when something last hunted you (real time)
  layer: 'calm',
  hunted: 0, // a foe has seen you and is after you
  hit: null // the blow on the drum
};
const musFile = (id, v) => (window.MUSIC || {})[v ? `${id}-${v}` : id];
const musBoss = () => (RUN.mons || []).find(m => !m.dead && MON[m.t] && MON[m.t].boss);
// Which place's music fits what is on screen.
function musPlace() {
  if (intro) return intro.place;
  if (finale) return 'finale';
  if (!RUN || !P) return 'camp';
  if (!RUN.active) {
    if (mus.cue === 'defeat' && modal !== 'camp') return 'defeat';
    // The music of a win is heard to its end, also at camp.
    if (mus.cue === 'win' && (mus.once !== 'win' || mus.busy || (mus.on && AC.currentTime < mus.on.end)))
      return 'win';
    mus.cue = null;
    return 'camp';
  }
  if (RUN.pendingWin) return 'win';
  if (RUN.mode === 'arena') return 'boss';
  const b = musBoss(),
    bi = bioNow();
  // A guardian out on the floor (Hell) only counts once it has seen you or you see it.
  if (b && (RUN.inLair || b.awake || vis[I(b.x, b.y)])) return b.t === 'king' || b.t === 'satan' ? b.t : 'boss';
  if (RUN.satanDead) return 'win';
  return bi >= 15 ? 'satan' : bi >= 6 ? 'hell' : ['crypt', 'caverns', 'forge', 'king'][bi] || 'crypt';
}
// Calm or fight, or the mood of a scene. For a boss, fight is its second half, below half health.
function musLayer() {
  const scene = intro || finale;
  if (scene || !RUN || !P || !RUN.active) {
    mus.hunted = 0;
    return scene ? scene.mood : 'calm';
  }
  const b = musBoss();
  if (b) return b.enraged || b.hp < b.mhp / 2 ? 'fight' : 'calm';
  // From the moment a foe that is after you is in sight, until every one of them is dead or has lost your trail.
  const after = RUN.mons.filter(m => !m.dead && m.awake && !m.subdued && !m.dummy && m.st !== 'statue');
  if (!after.length) mus.hunted = 0;
  else if (after.some(m => vis[I(m.x, m.y)])) mus.hunted = 1;
  if (mus.hunted) mus.fightAt = performance.now();
  return performance.now() - mus.fightAt < 2500 ? 'fight' : 'calm';
}
function musStop(sec) {
  const o = mus.on;
  if (!o) return;
  mus.on = null;
  o.g.gain.cancelScheduledValues(AC.currentTime);
  o.g.gain.setTargetAtTime(0, AC.currentTime, sec / 3);
  for (const s of o.srcs) s.stop(AC.currentTime + sec * 1.7);
  setTimeout(() => o.g.disconnect(), sec * 1700 + 200);
}
// How loud a version plays right now (0 or 1).
const musGain = (v, files) =>
  files.calm
    ? +(v === 'calm' ? !(files.fight && mus.layer === 'fight') : mus.layer === 'fight')
    : (SCENE_MIX[mus.layer] || {})[v] || 0;
function musSwitch(o) {
  const fight = mus.layer === 'fight',
    drums = !!o.vers.drums || !o.vers.calm;
  if (drums && fight && mus.hit) {
    const s = AC.createBufferSource();
    s.buffer = mus.hit;
    s.connect(AUD.music);
    s.start(0, MUS_PAD);
  }
  for (const v in o.vers)
    o.vers[v].gain.setTargetAtTime(musGain(v, o.vers), AC.currentTime, mus.layer === 'cut' ? 0.03 : fight ? (drums ? 0.015 : 0.15) : drums ? 1.1 : 0.8);
}
function musStart(id, bufs) {
  const g = AC.createGain(),
    o = { id, g, vers: {}, srcs: [], end: 0 },
    t = AC.currentTime + 0.05,
    once = id === 'win' || id === 'defeat';
  g.gain.value = 1;
  g.connect(AUD.music);
  for (const v in bufs) {
    const s = AC.createBufferSource(),
      vg = AC.createGain();
    s.buffer = bufs[v];
    if (!once) {
      s.loop = true;
      s.loopStart = MUS_PAD;
      s.loopEnd = MUS_PAD + TRACKS[id];
    }
    vg.gain.value = musGain(v, bufs);
    s.connect(vg).connect(g);
    s.start(t, MUS_PAD);
    o.vers[v] = vg;
    o.srcs.push(s);
  }
  if (once) {
    o.end = t + TRACKS[id];
    for (const s of o.srcs) s.stop(o.end);
  }
  mus.on = o;
}
function musLoad(id) {
  mus.busy = id;
  const scene = SCENE_FILES[id];
  const vers = scene
    ? Object.fromEntries(scene.map(v => [v, musFile('scene', v)]))
    : { calm: musFile(id) || musFile(id, 'calm') };
  if (!scene) for (const v of ['drums', 'fight']) if (musFile(id, v)) vers[v] = musFile(id, v);
  const get = u =>
    fetch(u).then(r => {
      if (!r.ok) throw new Error(u);
      return r.arrayBuffer().then(b => AC.decodeAudioData(b));
    });
  if ((vers.drums || vers.fight) && !mus.hit) get(musFile('hit')).then(b => (mus.hit = b), () => {});
  Promise.all(Object.values(vers).map(get)).then(
    l => {
      mus.busy = null;
      if (mus.want !== id || !musAudible()) return; // left in the meantime: the next tick asks for the right one
      musStop(1.2);
      musStart(id, Object.fromEntries(Object.keys(vers).map((v, i) => [v, l[i]])));
    },
    () => {
      mus.busy = null;
      mus.fail[id] = performance.now();
      if (mus.cue === id) mus.cue = null;
    }
  );
}
const musAudible = () => !!(AC && AUD && window.MUSIC && VOL.music > 0 && VOL.master > 0 && !VOL.mute && !document.hidden);
// Looks twenty times a second at what should play, so the drums are there at once; the rules know nothing of it.
function musTick() {
  if (!AC || !AUD) return;
  if (!musAudible()) {
    mus.want = null;
    if (mus.on) musStop(0.4);
    return;
  }
  const id = musPlace();
  const o = mus.on,
    once = id === 'win' || id === 'defeat';
  if (!once) mus.once = null;
  mus.want = id;
  const layer = musLayer();
  if (layer !== mus.layer) {
    mus.layer = layer;
    if (o && o.id === id && (!o.vers.calm || o.vers.drums || o.vers.fight)) musSwitch(o);
  }
  if (o && o.id === id) return;
  if (once && mus.once === id) return; // played already: silence until you move on
  if (mus.busy || performance.now() - (mus.fail[id] || -1e9) < 20000) return;
  if (!musFile(id) && !musFile(SCENE_FILES[id] ? 'scene' : id, SCENE_FILES[id] ? 'soft' : 'calm')) return;
  if (once) {
    mus.once = id;
    musStop(0.8);
  }
  // What played before a scene is over when its picture turns black.
  if (SCENE_FILES[id]) musStop(1.2);
  musLoad(id);
}
setInterval(musTick, 50);
document.addEventListener('visibilitychange', musTick);
