/* ---------- music (13.4) ----------
   One track per place, in music/<place>-<calm|fight>.mp3 (tools/build.js lists them, with a hash, in window.MUSIC).
   An area has a calm and a fight version, a boss a first and a second half: the same length, played together,
   so changing between them is only a fade and the tune never starts over. win and defeat play once.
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
  win: 15,
  defeat: 24
};
// How an area's music changes when a fight starts. Being tried out in the test copy (its Music button):
// now = fades to the fight version; drums = the calm tune never stops, drums and bass come in on top of it;
// cut = the fight version starts from its beginning; one = nothing changes, only bosses do.
const MUS_MODES = ['now', 'drums', 'cut', 'one'];
let musMode = window.LDTEST ? 'drums' : 'now';
const MUS_PAD = 0.5;
const mus = {
  on: null, // what plays: { id, g, vers: { calm: gain, fight: gain }, srcs, end }
  want: null,
  busy: null, // the place being fetched
  fail: {}, // place -> when fetching it went wrong
  once: null, // the ending already played
  cue: null, // how the last run ended ('win' or 'defeat'), until its music is over: set by endRun
  fightAt: -1e9, // when a foe that is after you was last in sight (real time)
  layer: 'calm',
  hunted: 0, // a foe has seen you and is after you
  hit: null
};
const musFile = (id, v) => (window.MUSIC || {})[v ? `${id}-${v}` : id];
const musBoss = () => (RUN.mons || []).find(m => !m.dead && MON[m.t] && MON[m.t].boss);
// Which place's music fits what is on screen.
function musPlace() {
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
// The fight version while a foe that has noticed you is in sight, or just after a blow; a boss's second half
// below half health.
function musLayer() {
  if (!RUN || !P || !RUN.active) {
    mus.hunted = 0;
    return 'calm';
  }
  const b = musBoss();
  if (b) return b.enraged || b.hp < b.mhp / 2 ? 'fight' : 'calm';
  const t = performance.now();
  if (
    RUN.mons.some(m => !m.dead && m.awake && !m.subdued && !m.dummy && m.st !== 'statue' && vis[I(m.x, m.y)])
  )
    [mus.fightAt, mus.hunted] = [t, 1];
  if (musMode === 'now') return t - mus.fightAt < 5000 ? 'fight' : 'calm';
  if (musMode === 'one') return 'calm';
  // Until every foe that hunts you is dead or has lost your trail.
  if (mus.hunted && RUN.mons.some(m => !m.dead && m.awake && !m.subdued && !m.dummy && m.st !== 'statue')) mus.fightAt = t;
  else mus.hunted = 0;
  return t - mus.fightAt < 2500 ? 'fight' : 'calm';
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
function musGain(o, v) {
  const fight = mus.layer === 'fight';
  if (musMode === 'drums' && o.bufs.drums) return v === 'calm' || (v === 'drums' && fight) ? 1 : 0;
  return v === mus.layer ? 1 : 0;
}
// A single blow on the drum, over the start of a fight.
function musHit() {
  if (!mus.hit) return;
  const s = AC.createBufferSource();
  s.buffer = mus.hit;
  s.connect(AUD.music);
  s.start(0, MUS_PAD);
}
function musSwitch(o, sec) {
  const area = !!o.bufs.drums,
    now = AC.currentTime,
    fight = mus.layer === 'fight';
  if (area && fight && (musMode === 'drums' || musMode === 'cut')) {
    musHit();
    if (musMode === 'cut') {
      // From the top: a fresh start of the fight version in place of the one that ran along silently.
      const s = AC.createBufferSource();
      s.buffer = o.bufs.fight;
      s.loop = true;
      s.loopStart = MUS_PAD;
      s.loopEnd = MUS_PAD + TRACKS[o.id];
      const k = Object.keys(o.vers).indexOf('fight');
      o.srcs[k].stop();
      s.connect(o.vers.fight);
      s.start(0, MUS_PAD);
      o.srcs[k] = s;
    }
  }
  const quick = area && musMode !== 'now';
  for (const v in o.vers)
    o.vers[v].gain.setTargetAtTime(musGain(o, v), now, sec || (fight ? (quick ? 0.015 : 0.15) : quick ? 1.1 : 0.8));
}
function musStart(id, bufs) {
  const g = AC.createGain(),
    o = { id, g, vers: {}, srcs: [], bufs, end: 0 },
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
    vg.gain.value = !bufs.fight ? 1 : musGain(o, v);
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
  const vers = musFile(id) ? { calm: musFile(id) } : { calm: musFile(id, 'calm'), fight: musFile(id, 'fight') };
  if (!vers.fight) delete vers.fight;
  if (window.LDTEST && musFile(id, 'drums')) vers.drums = musFile(id, 'drums');
  const get = u =>
    fetch(u).then(r => {
      if (!r.ok) throw new Error(u);
      return r.arrayBuffer().then(b => AC.decodeAudioData(b));
    });
  if (vers.drums && !mus.hit) get(musFile('hit')).then(b => (mus.hit = b), () => {});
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
// Looks four times a second at what should play; the rules know nothing of it.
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
    if (o && o.vers.fight)
      musSwitch(o);
  }
  if (o && o.id === id) return;
  if (once && mus.once === id) return; // played already: silence until you move on
  if (mus.busy || performance.now() - (mus.fail[id] || -1e9) < 20000) return;
  if (!musFile(id) && !musFile(id, 'calm')) return;
  if (once) {
    mus.once = id;
    musStop(0.8);
  }
  musLoad(id);
}
setInterval(musTick, window.LDTEST ? 50 : 250);
document.addEventListener('visibilitychange', musTick);
