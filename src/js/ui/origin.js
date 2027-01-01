/* ---------- where each hero comes from (13.7) ----------
   Twenty years ago monsters came to seven places, and the old hero could carry one child out of each. Before the
   first run with a hero that hero tells it, in pictures (tools/live/origin.js), once per save (META.told). The player
   is ui/intro.js. Every text of a picture is one of these lines; the pictures and their timing are STORY over there. */
const ORIGIN_DREAM = 'The Undead King killed the man who saved you.';
const ORIGIN = {
  knight: {
    a: 'My father guarded the town gate.',
    b: 'When they came, he said: someone has to hold it.',
    c: 'The hero carried me away from him.',
    d: 'In the morning he went up the mountain. Alone.',
    e: 'I have stood in that gate ever since.',
    go: 'Someone has to go down there.'
  },
  rogue: {
    a: 'The guards would let you out. One coin each.',
    b: 'I had one coin. And a little brother.',
    c: 'The hero lifted me over the wall.',
    d: 'Then he went back in for my brother.',
    e: 'He came back alone.',
    f: 'I still have the coin.',
    go: 'And I always pay what I owe.'
  },
  pyro: {
    a: 'There was one fire at school we could never touch.',
    b: 'When the monsters came, I used it.',
    c: 'It would not stop.',
    d: 'He walked in and pulled me out. Only me.',
    e: 'Now I always keep some ice in my other hand.',
    go: 'This time I know what I am burning.'
  },
  berserker: {
    a: 'I hid under the floor.',
    b: 'I heard all of it. I did not come out.',
    c: 'Then someone lifted the boards.',
    d: 'He said I was alive. I felt like a coward.',
    e: 'I have not hidden since.',
    go: 'Not even from a king.'
  },
  necro: {
    a: 'When he found my village, it was already quiet.',
    b: 'I was trying to wake them up.',
    c: 'He said they could not hear me any more.',
    d: 'I never stopped trying.',
    go: 'If the King has him, I will wake him up too.'
  },
  tamer: {
    a: 'It was only me and my dog.',
    b: 'When they came, he held the door.',
    c: 'The hero could only carry one of us.',
    d: 'He barked until we were too far away to hear.',
    e: 'I still whistle for him.',
    go: 'I have never lost a trail.'
  },
  dancer: {
    a: 'The whole square was watching me dance.',
    b: 'So nobody saw what was behind them.',
    c: 'He carried me off in the middle of the song.',
    d: 'I have not stood still since.',
    go: 'Let us see if a king can dance.'
  }
};
// What is heard in each picture: [ms into it, name, volume, pitch]. A number in front: footsteps, one every so many ms.
const ORIGIN_SND = {
  knight: {
    post: [[3600, 'm_beast_alert', 0.25, 0.7]],
    hold: [[300, 'm_beast_alert', 0.9, 0.8], [2300, 'm_beast_alert', 0.7, 0.95]],
    away: [1108],
    shut: [[150, 'm_beast_atk', 0.7, 0.9], [900, 'hit', 0.7, 0.9], [1000, 'm_beast_die', 0.5, 1], [1700, 'm_beast_atk', 0.6, 0.8], [1950, 'hit', 0.5, 0.9], [2200, 'thud', 1, 0.8]],
    climb: [1293]
  },
  rogue: {
    toll: [[1400, 'coin', 0.6, 1]],
    coin: [[700, 'coin', 0.35, 1.15]],
    wall: [[200, 'm_beast_alert', 0.5, 0.8], [3250, 'footstep', 1, 0.8]],
    back: [1012, [900, 'hellfire', 0.5, 0.6]],
    alone: [700],
    now: [[500, 'coin', 0.5, 1.1], [1430, 'footstep', 0.8, 1.6], [2000, 'coin', 0.5, 1.1], [2930, 'footstep', 0.8, 1.6]]
  },
  pyro: {
    one: [[200, 'manaShield', 0.5, 0.6], [2400, 'manaShield', 0.35, 0.5]],
    touch: [[300, 'm_beast_alert', 0.6, 0.8], [1400, 'hellfire', 1, 0.8], [1460, 'explosion', 0.7, 0.7], [1900, 'm_beast_die', 0.7, 0.9], [2300, 'm_fire_die', 0.6, 0.9]],
    spread: [[300, 'hellfire', 0.8, 0.6], [1900, 'fireBlast', 0.5, 0.5], [3000, 'hellfire', 0.6, 0.5]],
    out: [1012],
    now: [[600, 'manaShield', 0.4, 1.3]]
  },
  berserker: {
    under: [[300, 'thud', 0.35, 1.3], [900, 'thud', 0.3, 1.2], [1500, 'm_beast_alert', 0.35, 0.8], [2100, 'thud', 0.35, 1.3], [2700, 'thud', 0.3, 1.2]],
    hear: [[250, 'thud', 0.6, 0.9], [700, 'm_beast_atk', 0.5, 0.7], [1500, 'thud', 0.8, 0.8], [2300, 'm_demon_alert', 0.35, 0.8]],
    boards: [[420, 'thud', 0.5, 1.7], [560, 'thud', 0.45, 1.8], [700, 'thud', 0.4, 1.9]],
    field: [1164],
    now: [[1500, 'battleCry', 0.9, 1]]
  },
  necro: {
    quiet: [1454],
    wake: [1454],
    past: [1164],
    now: [[700, 'b_raise', 0.5, 1], [1900, 'm_bones_alert', 0.5, 0.9]]
  },
  tamer: {
    home: [[1100, 'bark', 0.4, 1.1]],
    door: [[200, 'm_beast_alert', 0.8, 0.8], [1100, 'bark', 0.9, 1], [1500, 'bark', 0.9, 0.96], [2500, 'm_beast_alert', 0.6, 0.7], [3100, 'bark', 0.9, 1]],
    one: [1108, [500, 'bark', 0.5, 1], [900, 'bark', 0.5, 0.97], [2300, 'bark', 0.38, 1], [2700, 'bark', 0.36, 0.97]],
    bark: [[300, 'bark', 0.9, 1], [720, 'bark', 0.85, 0.96], [1700, 'bark', 0.55, 1], [2100, 'bark', 0.45, 0.97], [3100, 'bark', 0.24, 1], [4200, 'bark', 0.1, 1]],
    now: [[1000, 'whistle', 0.8, 1], [3000, 'whistle', 0.6, 1]]
  },
  dancer: {
    dance: [[700, 'danceSlip', 0.35, 1], [2100, 'danceSweep', 0.3, 1], [3500, 'danceSlip', 0.35, 1.1]],
    behind: [[1700, 'm_beast_alert', 0.5, 0.75], [3000, 'm_fire_alert', 0.6, 0.8]],
    off: [1108, [100, 'hellfire', 0.8, 0.7], [700, 'm_beast_atk', 0.5, 0.9]],
    now: [[500, 'danceSweep', 0.6, 1], [1900, 'danceSlip', 0.6, 1], [3000, 'danceSweep', 0.5, 1.1]]
  }
};
function originSounds(hero, S) {
  const t = S.t,
    L = [[t.vision + 300, 'b_dark', 0.5, 0.8], [t.vision + 2300, 'b_raise', 0.35, 0.6], [t.gate + 2600, 'b_seal', 0.35, 0.5], [t.dark, 'b_dark', 0.7, 0.6]],
    steps = (a, b, d) => {
      for (let c = a; c < b; c += d) L.push([c, 'footstep', 1, 1]);
    };
  for (const [id, a, b, light] of S.cuts) {
    for (const h of (ORIGIN_SND[hero] || {})[id] || []) h > 0 ? steps(a + 200, b, h) : L.push([a + h[0], ...h.slice(1)]);
    // Something burns all through the attack.
    if (light === 'raid' || light === 'spell') for (let c = a + 500; c < b; c += 1300) L.push([c, 'fireBlast', 0.2, 0.5]);
  }
  steps(t.gate + 100, t.gate + 1500, 290);
  steps(t.dark - 900, t.dark + 700, 290);
  return L;
}
// The light of a picture says what the music does. The Dancer's song breaks off in the middle.
const ORIGIN_MOOD = { raid: 'raid', spell: 'raid', below: 'raid', grey: 'after', dawn: 'after', dream: 'dread' };
function originMood(hero, ms, S) {
  const [id, , , light] = S.cuts.findLast(c => ms >= c[1]) || S.cuts[0];
  return ms >= S.t.dark ? 'out' : id === 'empty' ? 'cut' : id === 'now' && light !== 'fest' ? 'after' : ORIGIN_MOOD[light] || 'memory';
}
function originShow(hero, done) {
  storyShow(
    {
      make: cv => window.cubeOrigin(cv, { hero, lines: { ...ORIGIN[hero], dream: ORIGIN_DREAM } }),
      sounds: S => originSounds(hero, S),
      mood: (ms, S) => originMood(hero, ms, S),
      first: 'memory',
      place: 'origin',
      files: ['scene-memory', 'scene-dread', 'scene-hollow']
    },
    done
  );
}
// Starts a normal run; the first one with a hero begins with that hero's story. Without a graphics card it waits.
function startRun(cls) {
  if (TESTMODE || !camera || !window.cubeOrigin || !ORIGIN[cls] || META.told[cls]) return newRun(cls);
  originShow(cls, seen => {
    if (seen) {
      META.told = { ...META.told, [cls]: 1 };
      saveMeta();
    }
    newRun(cls);
  });
}
