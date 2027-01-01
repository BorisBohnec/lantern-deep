/* ---------- sound effects (7.7) ----------
   Every sound is made in code with Web Audio: no audio files. A recipe (SND) is a list of layers
   played together; sfx(name) plays one with a little random pitch and volume, so repeats never
   sound identical. A sound can't retrigger within its cd ms, and no more than SFXMAX voices play at
   once, so spamming stays clean. Everything goes through a short stone-room reverb and a limiter.

   Layer fields (times in seconds, frequencies in Hz):
     n    noise through a filter of this type ('lowpass', 'bandpass', 'highpass'); else an oscillator
     w    oscillator wave: sine, triangle, square, sawtooth (default sine)
     f    frequency (filter cutoff for noise); f1 sweeps to it over ft (default the whole sound)
     q    filter Q; lp: a lowpass after an oscillator; bp [freq, Q]: a bandpass after it (a formant,
          for throats and voices)
     a    attack, h hold, d decay (to silence), dt delay from the start, v volume
     fm   FM: modulator at f*fm with index mi (bells, metal)
     vib  [rate, depth as a share of f]: vibrato; am [rate, depth 0-1]: tremolo (growls, crackle)
     dist drive for a soft clip (grit)
   Recipe fields: L layers, k loudness class (u ui, l light, m medium, h heavy, x huge), pv pitch
   variation (share), rv reverb send, cd minimum ms between plays, grp a group that shares that
   limit (a room of monsters waking makes one sound, not ten). SNDG holds the measured gain that
   brings each recipe to its class's loudness (made by sound/calibrate.py). */
const SND = {
  // ---- combat
  hit: {
    k: 'm',
    pv: 0.08,
    rv: 0.06,
    L: [
      { n: 'bandpass', f: 1700, f1: 900, q: 0.9, d: 0.07, v: 0.55 },
      { f: 170, f1: 55, d: 0.13, v: 0.9 },
      { w: 'triangle', f: 420, f1: 200, d: 0.05, v: 0.18 }
    ]
  },
  crit: {
    k: 'h',
    pv: 0.06,
    rv: 0.14,
    L: [
      { n: 'bandpass', f: 2600, f1: 1200, q: 0.8, d: 0.09, v: 0.7 },
      { w: 'square', f: 240, f1: 60, lp: 1400, d: 0.16, v: 0.3, dist: 3 },
      { f: 130, f1: 38, d: 0.22, v: 1 },
      { w: 'triangle', f: 1900, f1: 1300, d: 0.07, v: 0.2 }
    ]
  },
  kill: {
    k: 'h',
    pv: 0.07,
    rv: 0.16,
    L: [
      { n: 'lowpass', f: 3500, f1: 300, d: 0.26, v: 0.65 },
      { f: 210, f1: 40, d: 0.26, v: 0.9 },
      { w: 'square', f: 700, f1: 140, lp: 2200, d: 0.09, v: 0.12 },
      { n: 'bandpass', f: 1400, q: 3, dt: 0.03, d: 0.05, v: 0.3 }
    ]
  },
  killElite: {
    k: 'h',
    pv: 0.05,
    rv: 0.3,
    cd: 120,
    L: [
      { f: 90, f1: 30, d: 0.55, v: 1 },
      { n: 'lowpass', f: 2500, f1: 150, d: 0.6, v: 0.7 },
      { w: 'sawtooth', f: 180, f1: 50, lp: 900, dist: 4, d: 0.35, v: 0.25 },
      { w: 'triangle', f: 1400, f1: 700, d: 0.12, v: 0.15 }
    ]
  },
  killBoss: {
    k: 'x',
    pv: 0.02,
    rv: 0.55,
    cd: 1500,
    L: [
      { f: 65, f1: 24, a: 0.005, d: 1.8, v: 1 },
      { n: 'lowpass', f: 1800, f1: 80, d: 1.7, v: 0.8 },
      { w: 'sawtooth', f: 110, f1: 35, lp: 700, dist: 5, d: 1.1, v: 0.3 },
      { n: 'bandpass', f: 600, q: 0.7, dt: 0.02, d: 0.5, v: 0.4 },
      { f: 196, fm: 1.4, mi: 4, dt: 0.05, d: 1.6, v: 0.12 }
    ]
  },
  hurt: {
    k: 'm',
    pv: 0.06,
    rv: 0.08,
    L: [
      { f: 120, f1: 48, d: 0.2, v: 0.95 },
      { n: 'lowpass', f: 1100, f1: 400, d: 0.13, v: 0.5 },
      { w: 'triangle', f: 310, f1: 170, d: 0.11, v: 0.16 }
    ]
  },
  hurtBig: {
    k: 'h',
    pv: 0.05,
    rv: 0.15,
    L: [
      { f: 100, f1: 35, d: 0.32, v: 1 },
      { n: 'lowpass', f: 1600, f1: 300, d: 0.22, v: 0.7 },
      { w: 'sawtooth', f: 160, f1: 60, lp: 800, dist: 3, d: 0.22, v: 0.22 }
    ]
  },
  miss: {
    k: 'l',
    pv: 0.1,
    rv: 0.05,
    L: [{ n: 'bandpass', f: 500, f1: 2600, q: 1.4, a: 0.03, d: 0.13, v: 0.4 }]
  },
  dodge: {
    k: 'l',
    pv: 0.08,
    rv: 0.08,
    L: [
      { n: 'bandpass', f: 2600, f1: 600, q: 1.6, a: 0.02, d: 0.15, v: 0.4 },
      { f: 1200, f1: 1800, a: 0.01, d: 0.08, v: 0.06 }
    ]
  },
  block: {
    k: 'm',
    pv: 0.05,
    rv: 0.2,
    L: [
      { f: 1250, fm: 2.76, mi: 2.5, d: 0.3, v: 0.25 },
      { n: 'highpass', f: 4000, d: 0.03, v: 0.25 },
      { f: 180, f1: 90, d: 0.06, v: 0.3 }
    ]
  },
  riposte: {
    k: 'h',
    pv: 0.03,
    rv: 0.35,
    L: [
      { f: 520, fm: 1.41, mi: 5, d: 0.9, v: 0.35 },
      { f: 780, fm: 2.01, mi: 2, d: 0.6, v: 0.15 },
      { n: 'bandpass', f: 3200, q: 1, d: 0.08, v: 0.45 },
      { f: 150, f1: 50, d: 0.18, v: 0.8 }
    ]
  },
  guardFull: {
    k: 'm',
    pv: 0,
    rv: 0.3,
    cd: 400,
    L: [
      { f: 82, f1: 46, d: 0.3, v: 0.9 },
      { f: 196, fm: 1.41, mi: 3, d: 0.7, v: 0.22 },
      { f: 293.7, fm: 2.01, mi: 1.5, dt: 0.01, d: 0.5, v: 0.1 },
      { n: 'bandpass', f: 1600, q: 2, d: 0.05, v: 0.35 },
      { n: 'lowpass', f: 600, d: 0.12, v: 0.35 }
    ]
  },
  stun: {
    k: 'l',
    pv: 0.05,
    rv: 0.15,
    cd: 120,
    L: [
      { w: 'triangle', f: 1500, f1: 1900, d: 0.07, v: 0.15 },
      { w: 'triangle', f: 1700, f1: 2200, dt: 0.09, d: 0.07, v: 0.13 },
      { w: 'triangle', f: 1500, f1: 1900, dt: 0.18, d: 0.07, v: 0.1 }
    ]
  },
  shoot: {
    k: 'l',
    pv: 0.08,
    rv: 0.1,
    L: [
      { w: 'triangle', f: 480, f1: 300, d: 0.16, v: 0.35 },
      { n: 'highpass', f: 3000, d: 0.035, v: 0.3 },
      { n: 'bandpass', f: 1200, f1: 3000, q: 1.5, dt: 0.02, a: 0.02, d: 0.1, v: 0.2 }
    ]
  },
  hex: {
    k: 'l',
    pv: 0.06,
    rv: 0.25,
    L: [
      { w: 'sawtooth', f: 330, f1: 180, lp: 1200, vib: [18, 0.05], d: 0.3, v: 0.2 },
      { f: 660, f1: 360, d: 0.25, v: 0.12 }
    ]
  },
  explosion: {
    k: 'x',
    pv: 0.06,
    rv: 0.45,
    cd: 90,
    L: [
      { f: 95, f1: 28, a: 0.003, d: 0.9, v: 1 },
      { n: 'lowpass', f: 3000, f1: 120, d: 1, v: 0.9 },
      { n: 'bandpass', f: 400, q: 0.8, d: 0.35, v: 0.6, dist: 3 },
      { w: 'sawtooth', f: 70, f1: 30, lp: 400, d: 0.6, v: 0.3 }
    ]
  },
  fireBlast: {
    k: 'x',
    pv: 0.04,
    rv: 0.6,
    cd: 90,
    L: [
      { f: 80, f1: 22, a: 0.003, d: 1.3, v: 1 },
      { n: 'lowpass', f: 3500, f1: 100, d: 1.4, v: 0.95 },
      { n: 'bandpass', f: 350, q: 0.7, d: 0.5, v: 0.7, dist: 4 },
      { w: 'sawtooth', f: 60, f1: 26, lp: 350, dist: 3, d: 0.9, v: 0.35 },
      { n: 'bandpass', f: 900, f1: 300, q: 0.6, dt: 0.05, a: 0.05, d: 0.9, v: 0.35, am: [18, 0.6] }
    ]
  },
  lowHp: {
    k: 'm',
    pv: 0,
    rv: 0.2,
    cd: 1500,
    L: [
      { f: 62, f1: 42, d: 0.13, v: 0.9 },
      { n: 'lowpass', f: 200, d: 0.06, v: 0.3 },
      { f: 58, f1: 40, dt: 0.17, d: 0.16, v: 0.7 }
    ]
  },

  // ---- abilities
  bash: {
    k: 'h',
    pv: 0.05,
    rv: 0.12,
    L: [
      { n: 'bandpass', f: 950, q: 2, d: 0.11, v: 0.6 },
      { f: 150, f1: 48, d: 0.2, v: 0.95 },
      { f: 310, fm: 1.73, mi: 2, d: 0.25, v: 0.14 },
      { n: 'highpass', f: 5000, d: 0.02, v: 0.2 }
    ]
  },
  execute: {
    k: 'h',
    pv: 0.04,
    rv: 0.3,
    L: [
      { n: 'bandpass', f: 2200, f1: 450, q: 1.2, a: 0.02, d: 0.09, v: 0.4 },
      { f: 120, f1: 26, dt: 0.06, d: 0.6, v: 1 },
      { n: 'lowpass', f: 1600, f1: 140, dt: 0.06, d: 0.4, v: 0.9, dist: 3 },
      { n: 'bandpass', f: 650, q: 1.4, dt: 0.06, d: 0.18, v: 0.6, dist: 4 },
      { w: 'sawtooth', f: 95, f1: 38, lp: 600, dist: 5, dt: 0.06, d: 0.4, v: 0.3 },
      { n: 'bandpass', f: 1500, q: 4, dt: 0.075, d: 0.04, v: 0.35 },
      { n: 'bandpass', f: 1100, q: 4, dt: 0.1, d: 0.04, v: 0.25 }
    ]
  },
  charge: {
    k: 'm',
    pv: 0.05,
    rv: 0.1,
    L: [
      { n: 'bandpass', f: 380, f1: 1700, q: 1, a: 0.06, d: 0.22, v: 0.45 },
      { f: 95, f1: 60, d: 0.05, v: 0.35 },
      { f: 95, f1: 60, dt: 0.06, d: 0.05, v: 0.35 },
      { f: 95, f1: 60, dt: 0.12, d: 0.05, v: 0.35 }
    ]
  },
  stance: {
    k: 'h',
    pv: 0.03,
    rv: 0.35,
    L: [
      { n: 'bandpass', f: 1800, q: 1, d: 0.05, v: 0.5 },
      { f: 220, fm: 2.76, mi: 5, d: 1.2, v: 0.22 },
      { f: 330, fm: 1.41, mi: 3, d: 0.9, v: 0.12 },
      { f: 147, fm: 2.4, mi: 4, d: 1.4, v: 0.12 },
      { f: 55, f1: 26, d: 0.7, v: 1 },
      { n: 'lowpass', f: 500, f1: 100, d: 0.35, v: 0.6 },
      { w: 'sawtooth', f: 50, lp: 250, d: 0.5, v: 0.3 },
      { n: 'highpass', f: 5000, am: [40, 1], dt: 0.02, d: 0.15, v: 0.1 }
    ]
  },
  hook: {
    k: 'm',
    pv: 0.04,
    rv: 0.15,
    L: [
      { f: 2300, fm: 1.41, mi: 2, d: 0.05, v: 0.14 },
      { f: 2700, fm: 1.41, mi: 2, dt: 0.035, d: 0.05, v: 0.13 },
      { f: 2150, fm: 1.41, mi: 2, dt: 0.065, d: 0.05, v: 0.12 },
      { f: 2550, fm: 1.41, mi: 2, dt: 0.095, d: 0.05, v: 0.11 },
      { f: 2250, fm: 1.41, mi: 2, dt: 0.125, d: 0.05, v: 0.1 },
      { n: 'bandpass', f: 600, f1: 1500, q: 1, a: 0.03, d: 0.15, v: 0.18 },
      { f: 380, fm: 2.3, mi: 4, dt: 0.19, d: 0.35, v: 0.25 },
      { f: 150, f1: 60, dt: 0.19, d: 0.15, v: 0.7 },
      { n: 'bandpass', f: 2400, q: 1, dt: 0.19, d: 0.04, v: 0.3 }
    ]
  },
  mark: {
    k: 'm',
    pv: 0.02,
    rv: 0.55,
    cd: 300,
    L: [
      { n: 'lowpass', f: 150, f1: 900, q: 2, a: 0.35, d: 0.05, v: 0.5 },
      { f: 65, f1: 40, dt: 0.35, d: 0.9, v: 0.9 },
      { w: 'triangle', f: 110, dt: 0.35, d: 1.2, v: 0.18 },
      { w: 'triangle', f: 155.6, dt: 0.35, d: 1.2, v: 0.15 },
      { w: 'sawtooth', f: 55, lp: 300, dt: 0.35, d: 1, v: 0.2 },
      { f: 220, fm: 1.41, mi: 3, dt: 0.35, d: 1.4, v: 0.12 }
    ]
  },
  // The Dancer: a heel on the floor with a note that climbs with each beat (addBeats), and her ring blades.
  beat: {
    k: 'l',
    pv: 0,
    rv: 0.18,
    cd: 30,
    L: [
      { n: 'bandpass', f: 2300, q: 1.4, d: 0.018, v: 0.5 },
      { f: 190, f1: 90, d: 0.05, v: 0.45 },
      { f: 587, fm: 3, mi: 1.2, d: 0.26, v: 0.2 },
      { w: 'triangle', f: 1174, d: 0.12, v: 0.06 }
    ]
  },
  beatFull: {
    k: 'l',
    pv: 0,
    rv: 0.35,
    L: [
      { f: 1174, fm: 3, mi: 1, d: 0.3, v: 0.16 },
      { f: 1480, fm: 3, mi: 1, dt: 0.05, d: 0.32, v: 0.14 },
      { f: 1760, fm: 3, mi: 1, dt: 0.1, d: 0.45, v: 0.14 }
    ]
  },
  beatLost: {
    k: 'l',
    pv: 0.02,
    rv: 0.2,
    L: [
      { w: 'triangle', f: 587, f1: 415, d: 0.2, v: 0.2 },
      { w: 'triangle', f: 440, f1: 277, dt: 0.1, d: 0.3, v: 0.2 },
      { n: 'lowpass', f: 700, f1: 200, d: 0.2, v: 0.12 }
    ]
  },
  ringCut: {
    k: 'l',
    pv: 0.05,
    rv: 0.2,
    L: [
      { n: 'bandpass', f: 5200, f1: 2600, q: 1.6, a: 0.01, d: 0.07, v: 0.4 },
      { f: 1960, fm: 1.41, mi: 2, dt: 0.02, d: 0.28, v: 0.12 },
      { f: 2940, fm: 1.41, mi: 1, dt: 0.02, d: 0.18, v: 0.07 }
    ]
  },
  danceSlip: {
    k: 'm',
    pv: 0.04,
    rv: 0.25,
    L: [
      { n: 'bandpass', f: 700, f1: 3400, q: 1.3, a: 0.05, d: 0.12, v: 0.4 },
      { f: 1568, fm: 1.41, mi: 2, dt: 0.09, d: 0.3, v: 0.12 },
      { n: 'bandpass', f: 2300, q: 1.4, dt: 0.19, d: 0.02, v: 0.4 },
      { f: 180, f1: 90, dt: 0.19, d: 0.06, v: 0.35 }
    ]
  },
  danceSwap: {
    k: 'm',
    pv: 0.03,
    rv: 0.35,
    L: [
      { n: 'bandpass', f: 600, f1: 2400, q: 1.1, a: 0.08, d: 0.12, v: 0.3 },
      { n: 'bandpass', f: 2400, f1: 600, q: 1.1, dt: 0.14, a: 0.04, d: 0.14, v: 0.3 },
      { f: 784, fm: 3, mi: 1, dt: 0.03, d: 0.25, v: 0.13 },
      { f: 988, fm: 3, mi: 1, dt: 0.1, d: 0.25, v: 0.13 },
      { f: 1175, fm: 3, mi: 1, dt: 0.17, d: 0.4, v: 0.13 }
    ]
  },
  danceFinale: {
    k: 'h',
    pv: 0.02,
    rv: 0.4,
    L: [
      { n: 'bandpass', f: 500, f1: 3000, q: 1, a: 0.12, d: 0.08, v: 0.35 },
      { n: 'bandpass', f: 3000, f1: 700, q: 1.2, dt: 0.16, a: 0.02, d: 0.14, v: 0.4 },
      { n: 'bandpass', f: 3400, f1: 800, q: 1.2, dt: 0.3, a: 0.02, d: 0.16, v: 0.34 },
      { f: 120, f1: 45, dt: 0.16, d: 0.3, v: 0.8 },
      { f: 587, fm: 1.41, mi: 2.5, dt: 0.16, d: 0.7, v: 0.14 },
      { f: 740, fm: 1.41, mi: 2, dt: 0.18, d: 0.7, v: 0.12 },
      { f: 880, fm: 1.41, mi: 2, dt: 0.2, d: 0.8, v: 0.12 }
    ]
  },
  danceSweep: {
    k: 'm',
    pv: 0.04,
    rv: 0.25,
    L: [
      { n: 'bandpass', f: 500, f1: 2800, q: 1, a: 0.08, h: 0.06, d: 0.18, v: 0.4 },
      { f: 1318, fm: 1.41, mi: 2, dt: 0.06, d: 0.35, v: 0.1 },
      { f: 1760, fm: 1.41, mi: 2, dt: 0.14, d: 0.4, v: 0.1 },
      { f: 160, f1: 70, dt: 0.3, d: 0.08, v: 0.35 }
    ]
  },
  shadowstep: {
    k: 'm',
    pv: 0.05,
    rv: 0.3,
    L: [
      { n: 'bandpass', f: 3200, f1: 500, q: 1.5, a: 0.07, d: 0.12, v: 0.4 },
      { f: 300, f1: 1400, a: 0.05, d: 0.12, v: 0.08 },
      { f: 1400, f1: 300, dt: 0.12, d: 0.12, v: 0.06 }
    ]
  },
  coin: {
    k: 'm',
    pv: 0.04,
    rv: 0.2,
    L: [
      { n: 'highpass', f: 6000, d: 0.02, v: 0.3 },
      { f: 2637, d: 0.35, v: 0.14 },
      { f: 3520, dt: 0.01, d: 0.28, v: 0.09 },
      { n: 'bandpass', f: 900, f1: 2600, q: 1.2, a: 0.02, d: 0.13, v: 0.18 }
    ]
  },
  tox: {
    k: 'm',
    pv: 0.05,
    rv: 0.2,
    L: [
      { n: 'bandpass', f: 600, f1: 1500, q: 1, a: 0.04, d: 0.14, v: 0.2 },
      { n: 'highpass', f: 4500, dt: 0.22, d: 0.05, v: 0.4 },
      { n: 'highpass', f: 6500, dt: 0.235, d: 0.04, v: 0.3 },
      { n: 'bandpass', f: 3000, q: 3, dt: 0.25, d: 0.06, v: 0.25 },
      { f: 300, f1: 700, dt: 0.27, d: 0.06, v: 0.18 },
      { f: 350, f1: 800, dt: 0.33, d: 0.06, v: 0.14 },
      { f: 280, f1: 650, dt: 0.4, d: 0.07, v: 0.1 }
    ]
  },
  snare: {
    k: 'm',
    pv: 0.04,
    rv: 0.15,
    L: [
      { n: 'highpass', f: 2500, d: 0.02, v: 0.5 },
      { f: 900, fm: 2.76, mi: 5, d: 0.35, v: 0.2 },
      { f: 1340, fm: 1.6, mi: 3, dt: 0.005, d: 0.25, v: 0.12 },
      { f: 160, f1: 70, d: 0.1, v: 0.6 },
      { w: 'triangle', f: 260, f1: 180, vib: [26, 0.05], dt: 0.02, d: 0.2, v: 0.12 }
    ]
  },
  fireball: {
    k: 'm',
    pv: 0.04,
    rv: 0.4,
    L: [
      { n: 'bandpass', f: 220, f1: 900, q: 0.7, a: 0.06, d: 0.38, v: 0.6 },
      { w: 'sawtooth', f: 90, f1: 60, lp: 500, dist: 2, a: 0.04, d: 0.4, v: 0.25 },
      { f: 70, f1: 45, a: 0.05, d: 0.35, v: 0.45 },
      { n: 'highpass', f: 4000, d: 0.3, v: 0.1, am: [24, 0.8] }
    ]
  },
  missile: {
    k: 'm',
    pv: 0.06,
    rv: 0.25,
    cd: 30,
    L: [
      { w: 'square', f: 1150, f1: 280, lp: 2300, d: 0.16, v: 0.16 },
      { f: 2300, f1: 800, d: 0.13, v: 0.09 },
      { f: 580, vib: [30, 0.04], d: 0.2, v: 0.08 }
    ]
  },
  curse: {
    k: 'm',
    pv: 0.04,
    rv: 0.45,
    L: [
      { w: 'sawtooth', f: 230, f1: 105, lp: 800, vib: [6, 0.04], a: 0.03, d: 0.65, v: 0.22 },
      { f: 115, f1: 52, a: 0.03, d: 0.7, v: 0.35 },
      { n: 'bandpass', f: 500, f1: 200, q: 2, a: 0.05, d: 0.5, v: 0.15 }
    ]
  },
  manaShield: {
    k: 'l',
    pv: 0.02,
    rv: 0.45,
    L: [
      { f: 659.3, d: 0.3, v: 0.12 },
      { f: 987.8, dt: 0.06, d: 0.35, v: 0.11 },
      { f: 1318.5, dt: 0.12, d: 0.45, v: 0.1 },
      { n: 'highpass', f: 6000, a: 0.15, d: 0.35, v: 0.06 }
    ]
  },
  whirl: {
    k: 'm',
    pv: 0.06,
    rv: 0.1,
    L: [
      { n: 'bandpass', f: 500, f1: 2600, q: 1.2, a: 0.03, d: 0.11, v: 0.42 },
      { n: 'bandpass', f: 2600, f1: 600, q: 1.2, dt: 0.12, a: 0.02, d: 0.12, v: 0.38 },
      { f: 140, f1: 70, dt: 0.1, d: 0.1, v: 0.3 }
    ]
  },
  leap: {
    k: 'h',
    pv: 0.04,
    rv: 0.2,
    L: [
      { n: 'bandpass', f: 450, f1: 2200, q: 1, a: 0.05, d: 0.16, v: 0.35 },
      { f: 105, f1: 32, dt: 0.22, d: 0.32, v: 1 },
      { n: 'lowpass', f: 900, f1: 150, dt: 0.22, d: 0.25, v: 0.6 },
      { n: 'bandpass', f: 2000, q: 1, dt: 0.22, d: 0.05, v: 0.25 }
    ]
  },
  battleCry: {
    k: 'h',
    pv: 0.03,
    rv: 0.4,
    L: [
      { w: 'sawtooth', f: 146, f1: 131, lp: 1300, dist: 2.5, a: 0.04, h: 0.15, d: 0.45, v: 0.28 },
      { w: 'sawtooth', f: 147.5, f1: 132, lp: 1300, a: 0.04, h: 0.15, d: 0.45, v: 0.2 },
      { w: 'sawtooth', f: 220, f1: 196, lp: 1100, a: 0.06, h: 0.12, d: 0.4, v: 0.12 },
      { n: 'bandpass', f: 700, q: 1, a: 0.05, d: 0.45, v: 0.15 },
      { f: 73, a: 0.02, d: 0.6, v: 0.5 }
    ]
  },
  bloodlust: {
    k: 'h',
    pv: 0.03,
    rv: 0.3,
    L: [
      { w: 'sawtooth', f: 70, f1: 150, lp: 900, dist: 3, a: 0.16, d: 0.2, v: 0.35, am: [16, 0.6] },
      { n: 'lowpass', f: 300, f1: 1400, a: 0.16, d: 0.18, v: 0.4 },
      { f: 95, f1: 30, dt: 0.17, d: 0.4, v: 1 },
      { n: 'bandpass', f: 500, q: 1, dt: 0.17, d: 0.25, v: 0.45, dist: 3 }
    ]
  },
  raise: {
    k: 'm',
    pv: 0.04,
    rv: 0.5,
    L: [
      { f: 220, f1: 440, vib: [7, 0.03], a: 0.15, d: 0.6, v: 0.2 },
      { w: 'triangle', f: 330, f1: 660, vib: [5, 0.02], a: 0.2, d: 0.55, v: 0.1 },
      { n: 'lowpass', f: 300, f1: 1400, a: 0.25, d: 0.4, v: 0.2 },
      { n: 'bandpass', f: 1500, q: 4, dt: 0.05, d: 0.03, v: 0.15 },
      { n: 'bandpass', f: 1800, q: 4, dt: 0.14, d: 0.03, v: 0.13 }
    ]
  },
  boneArmour: {
    k: 'h',
    pv: 0.04,
    rv: 0.3,
    L: [
      { n: 'bandpass', f: 1300, q: 3, d: 0.03, v: 0.4 },
      { n: 'bandpass', f: 1700, q: 3, dt: 0.05, d: 0.03, v: 0.35 },
      { n: 'bandpass', f: 1100, q: 3, dt: 0.09, d: 0.03, v: 0.35 },
      { n: 'bandpass', f: 1500, q: 3, dt: 0.14, d: 0.04, v: 0.3 },
      { f: 120, f1: 45, dt: 0.24, d: 0.3, v: 0.9 },
      { n: 'lowpass', f: 1200, f1: 200, dt: 0.24, d: 0.25, v: 0.5 }
    ]
  },
  detonate: {
    k: 'x',
    pv: 0.05,
    rv: 0.45,
    cd: 90,
    L: [
      { f: 90, f1: 28, d: 0.85, v: 1 },
      { n: 'lowpass', f: 2800, f1: 120, d: 0.9, v: 0.85 },
      { n: 'bandpass', f: 1500, q: 3, dt: 0.03, d: 0.03, v: 0.35 },
      { n: 'bandpass', f: 1900, q: 3, dt: 0.07, d: 0.03, v: 0.3 },
      { n: 'bandpass', f: 1200, q: 3, dt: 0.11, d: 0.03, v: 0.28 },
      { n: 'bandpass', f: 1700, q: 3, dt: 0.16, d: 0.03, v: 0.22 }
    ]
  },
  deathMark: {
    k: 'm',
    pv: 0.02,
    rv: 0.5,
    L: [
      { f: 196, fm: 1.4, mi: 4, d: 1.3, v: 0.28 },
      { f: 98, d: 1.1, v: 0.25 },
      { f: 392, fm: 2.8, mi: 1.5, d: 0.6, v: 0.06 }
    ]
  },
  sic: {
    k: 'm',
    pv: 0.08,
    rv: 0.1,
    L: [
      { n: 'bandpass', f: 320, q: 1.5, am: [32, 0.9], a: 0.03, d: 0.3, v: 0.5 },
      { w: 'sawtooth', f: 92, f1: 80, lp: 500, am: [32, 0.7], a: 0.03, d: 0.28, v: 0.22 },
      { n: 'bandpass', f: 600, f1: 1600, q: 1, dt: 0.1, a: 0.03, d: 0.12, v: 0.2 }
    ]
  },
  tame: {
    k: 'l',
    pv: 0.02,
    rv: 0.45,
    L: [
      { w: 'triangle', f: 523.25, d: 0.4, v: 0.14 },
      { w: 'triangle', f: 659.3, dt: 0.07, d: 0.4, v: 0.13 },
      { w: 'triangle', f: 784, dt: 0.14, d: 0.55, v: 0.13 },
      { f: 1568, dt: 0.14, d: 0.4, v: 0.04 }
    ]
  },
  sacrifice: {
    k: 'h',
    pv: 0.02,
    rv: 0.55,
    L: [
      { w: 'sawtooth', f: 620, f1: 300, bp: [1500, 4], vib: [7, 0.03], a: 0.04, h: 0.1, d: 0.55, v: 0.45 },
      { w: 'sawtooth', f: 620, f1: 300, bp: [2700, 6], a: 0.04, h: 0.1, d: 0.55, v: 0.18 },
      { w: 'sawtooth', f: 480, f1: 220, bp: [1300, 4], vib: [6, 0.04], dt: 0.55, a: 0.05, d: 0.6, v: 0.3 },
      { n: 'bandpass', f: 1100, f1: 350, q: 1.5, am: [3, 0.4], dt: 0.5, a: 0.08, d: 1, v: 0.35 },
      { f: 70, f1: 34, dt: 0.45, d: 0.7, v: 0.7 },
      { f: 55, a: 0.3, d: 1.6, v: 0.25 }
    ]
  },
  essence: {
    k: 'm',
    pv: 0.07,
    rv: 0.25,
    L: [
      { w: 'sawtooth', f: 150, f1: 92, lp: 1100, dist: 3, a: 0.03, h: 0.08, d: 0.32, v: 0.28, am: [28, 0.5] },
      { w: 'sawtooth', f: 152, f1: 94, lp: 900, a: 0.03, h: 0.08, d: 0.32, v: 0.15 },
      { n: 'bandpass', f: 700, f1: 400, q: 1.3, a: 0.03, d: 0.35, v: 0.3, am: [28, 0.7] },
      { f: 75, f1: 55, d: 0.3, v: 0.5 }
    ]
  },

  // ---- loot and the dungeon
  gold: {
    k: 'l',
    pv: 0.05,
    rv: 0.12,
    cd: 60,
    L: [
      { n: 'highpass', f: 7000, d: 0.02, v: 0.2 },
      { f: 2093, d: 0.09, v: 0.12 },
      { f: 2637, dt: 0.035, d: 0.12, v: 0.11 },
      { f: 3136, dt: 0.07, d: 0.18, v: 0.09 }
    ]
  },
  pickup: {
    k: 'l',
    pv: 0.05,
    rv: 0.1,
    L: [
      { f: 520, f1: 980, d: 0.09, v: 0.22 },
      { n: 'highpass', f: 5000, d: 0.015, v: 0.12 }
    ]
  },
  relic: {
    k: 'm',
    pv: 0,
    rv: 0.45,
    cd: 200,
    L: [
      { w: 'triangle', f: 784, d: 0.35, v: 0.13 },
      { w: 'triangle', f: 987.8, dt: 0.06, d: 0.35, v: 0.12 },
      { w: 'triangle', f: 1174.7, dt: 0.12, d: 0.4, v: 0.12 },
      { w: 'triangle', f: 1568, dt: 0.18, d: 0.6, v: 0.12 },
      { n: 'highpass', f: 7000, a: 0.1, d: 0.5, v: 0.05 },
      { f: 3136, dt: 0.18, d: 0.5, v: 0.03 }
    ]
  },
  legendary: {
    k: 'h',
    pv: 0,
    rv: 0.55,
    cd: 500,
    L: [
      { f: 196, a: 0.2, d: 1.2, v: 0.25 },
      { w: 'triangle', f: 784, d: 0.4, v: 0.12 },
      { w: 'triangle', f: 987.8, dt: 0.07, d: 0.4, v: 0.12 },
      { w: 'triangle', f: 1174.7, dt: 0.14, d: 0.4, v: 0.12 },
      { w: 'triangle', f: 1568, dt: 0.21, d: 0.5, v: 0.12 },
      { w: 'triangle', f: 1975.5, dt: 0.28, d: 0.9, v: 0.12 },
      { f: 1568, fm: 2, mi: 1.5, dt: 0.28, d: 1.1, v: 0.06 },
      { n: 'highpass', f: 7000, a: 0.3, d: 0.8, v: 0.06 }
    ]
  },
  flask: {
    k: 'm',
    pv: 0.04,
    rv: 0.08,
    cd: 200,
    L: [
      { f: 150, f1: 260, a: 0.02, d: 0.16, v: 0.6 },
      { n: 'lowpass', f: 500, f1: 1200, a: 0.03, d: 0.12, v: 0.25 },
      { f: 300, f1: 520, dt: 0.06, a: 0.02, d: 0.14, v: 0.18 }
    ]
  },
  heal: {
    k: 'l',
    pv: 0.03,
    rv: 0.15,
    cd: 250,
    L: [
      { f: 170, f1: 420, lp: 1200, d: 0.07, v: 0.45 },
      { n: 'lowpass', f: 700, d: 0.05, v: 0.25 },
      { f: 190, f1: 460, lp: 1200, dt: 0.1, d: 0.08, v: 0.4 },
      { n: 'lowpass', f: 600, dt: 0.1, d: 0.05, v: 0.2 }
    ]
  },
  chest: {
    k: 'm',
    pv: 0.03,
    rv: 0.2,
    L: [
      { w: 'sawtooth', f: 110, f1: 150, lp: 600, vib: [22, 0.06], a: 0.03, d: 0.3, v: 0.16 },
      { n: 'bandpass', f: 400, q: 2, a: 0.02, d: 0.25, v: 0.1 },
      { f: 150, f1: 80, dt: 0.28, d: 0.1, v: 0.4 },
      { f: 2093, dt: 0.34, d: 0.1, v: 0.1 },
      { f: 2637, dt: 0.38, d: 0.12, v: 0.1 },
      { f: 3136, dt: 0.42, d: 0.2, v: 0.09 },
      { n: 'highpass', f: 7000, dt: 0.34, d: 0.1, v: 0.12 }
    ]
  },
  stairs: {
    k: 'm',
    pv: 0.02,
    rv: 0.5,
    cd: 500,
    L: [
      { f: 120, f1: 70, d: 0.07, v: 0.5 },
      { n: 'lowpass', f: 900, d: 0.04, v: 0.2 },
      { f: 112, f1: 66, dt: 0.12, d: 0.07, v: 0.42 },
      { n: 'lowpass', f: 800, dt: 0.12, d: 0.04, v: 0.17 },
      { f: 104, f1: 62, dt: 0.24, d: 0.07, v: 0.34 },
      { n: 'lowpass', f: 700, dt: 0.24, d: 0.04, v: 0.14 },
      { f: 96, f1: 58, dt: 0.36, d: 0.07, v: 0.26 },
      { n: 'lowpass', f: 400, f1: 120, a: 0.3, dt: 0.2, d: 0.6, v: 0.3 }
    ]
  },
  levelUp: {
    k: 'm',
    pv: 0,
    rv: 0.4,
    cd: 400,
    L: [
      { w: 'square', f: 523.25, lp: 2200, d: 0.14, v: 0.1 },
      { w: 'square', f: 659.3, lp: 2200, dt: 0.08, d: 0.14, v: 0.1 },
      { w: 'square', f: 784, lp: 2200, dt: 0.16, d: 0.14, v: 0.1 },
      { w: 'square', f: 1046.5, lp: 2400, dt: 0.24, h: 0.12, d: 0.5, v: 0.11 },
      { w: 'triangle', f: 523.25, dt: 0.24, h: 0.1, d: 0.5, v: 0.1 },
      { n: 'highpass', f: 7000, dt: 0.24, a: 0.05, d: 0.4, v: 0.05 }
    ]
  },
  unlock: {
    k: 'm',
    pv: 0,
    rv: 0.45,
    cd: 400,
    L: [
      { w: 'triangle', f: 784, d: 0.16, v: 0.13 },
      { w: 'triangle', f: 1046.5, dt: 0.09, d: 0.16, v: 0.13 },
      { w: 'triangle', f: 1318.5, dt: 0.18, d: 0.16, v: 0.13 },
      { w: 'triangle', f: 1568, dt: 0.27, h: 0.1, d: 0.6, v: 0.13 },
      { f: 3136, fm: 2, mi: 1, dt: 0.27, d: 0.6, v: 0.04 }
    ]
  },
  boss: {
    k: 'x',
    pv: 0,
    rv: 0.6,
    cd: 3000,
    L: [
      { w: 'sawtooth', f: 55, lp: 420, a: 0.35, h: 0.6, d: 1.4, v: 0.3 },
      { w: 'sawtooth', f: 55.6, lp: 420, a: 0.35, h: 0.6, d: 1.4, v: 0.25 },
      { w: 'sawtooth', f: 82.4, lp: 500, a: 0.45, h: 0.5, d: 1.3, v: 0.15 },
      { f: 41, a: 0.3, h: 0.6, d: 1.5, v: 0.5 },
      { f: 70, f1: 30, d: 0.8, v: 0.9 },
      { n: 'lowpass', f: 1200, f1: 100, d: 0.9, v: 0.5 }
    ]
  },
  trap: {
    k: 'm',
    pv: 0.04,
    rv: 0.15,
    L: [
      { n: 'highpass', f: 2000, d: 0.025, v: 0.55 },
      { f: 720, fm: 2.76, mi: 6, d: 0.4, v: 0.22 },
      { f: 1100, fm: 1.53, mi: 4, d: 0.3, v: 0.14 },
      { f: 150, f1: 55, dt: 0.01, d: 0.14, v: 0.7 },
      { n: 'bandpass', f: 3000, q: 2, dt: 0.01, d: 0.05, v: 0.3 }
    ]
  },
  secret: {
    k: 'l',
    pv: 0,
    rv: 0.6,
    cd: 400,
    L: [
      { n: 'lowpass', f: 260, f1: 120, a: 0.05, d: 0.45, v: 0.35 },
      { f: 73.4, a: 0.25, d: 1.2, v: 0.3 },
      { w: 'triangle', f: 293.7, dt: 0.15, d: 0.5, v: 0.12 },
      { w: 'triangle', f: 349.2, dt: 0.3, d: 0.5, v: 0.12 },
      { w: 'triangle', f: 440, dt: 0.45, d: 0.6, v: 0.12 },
      { w: 'triangle', f: 554.4, dt: 0.6, d: 0.9, v: 0.11 }
    ]
  },
  buy: {
    k: 'l',
    pv: 0.03,
    rv: 0.15,
    L: [
      { n: 'highpass', f: 6000, d: 0.02, v: 0.2 },
      { f: 1568, d: 0.09, v: 0.12 },
      { f: 2093, dt: 0.05, d: 0.16, v: 0.11 },
      { f: 150, f1: 90, d: 0.05, v: 0.25 }
    ]
  },
  freed: {
    k: 'm',
    pv: 0,
    rv: 0.4,
    cd: 500,
    L: [
      { f: 420, fm: 1.9, mi: 3, d: 0.4, v: 0.2 },
      { n: 'highpass', f: 3000, d: 0.04, v: 0.3 },
      { f: 130, f1: 70, d: 0.15, v: 0.5 },
      { w: 'triangle', f: 784, dt: 0.2, d: 0.3, v: 0.11 },
      { w: 'triangle', f: 1174.7, dt: 0.28, d: 0.5, v: 0.11 }
    ]
  },
  death: {
    k: 'x',
    pv: 0,
    rv: 0.6,
    cd: 2000,
    L: [
      { w: 'sawtooth', f: 220, f1: 55, lp: 900, a: 0.02, d: 1.3, v: 0.22 },
      { f: 110, f1: 36, a: 0.02, d: 1.6, v: 0.6 },
      { n: 'lowpass', f: 600, f1: 80, a: 0.3, d: 1.3, v: 0.3 },
      { f: 440, f1: 110, dt: 0.05, d: 0.9, v: 0.08 }
    ]
  },
  footstep: {
    k: 'u',
    pv: 0.15,
    rv: 0.05,
    cd: 45,
    L: [
      { n: 'lowpass', f: 600, f1: 200, d: 0.05, v: 0.25 },
      { f: 90, f1: 60, d: 0.04, v: 0.2 }
    ]
  },

  // ---- only in the scenes: a dog, a whistle, wood that hits wood
  bark: {
    k: 'm',
    pv: 0.04,
    rv: 0.3,
    L: [
      { w: 'sawtooth', f: 330, f1: 190, ft: 0.11, bp: [900, 2], dist: 3, a: 0.008, d: 0.13, v: 0.6 },
      { w: 'sawtooth', f: 330, f1: 190, ft: 0.11, bp: [1900, 3], dist: 2, a: 0.008, d: 0.1, v: 0.35 },
      { n: 'bandpass', f: 1300, f1: 700, q: 1.2, a: 0.005, d: 0.09, v: 0.35 }
    ]
  },
  whistle: {
    k: 'l',
    pv: 0.01,
    rv: 0.5,
    L: [
      { f: 1500, f1: 2100, ft: 0.16, a: 0.04, h: 0.12, d: 0.14, v: 0.4 },
      { f: 1650, f1: 2500, ft: 0.3, a: 0.04, h: 0.26, d: 0.3, dt: 0.42, v: 0.45 },
      { n: 'bandpass', f: 2200, q: 2, a: 0.04, h: 0.1, d: 0.14, v: 0.04 },
      { n: 'bandpass', f: 2400, q: 2, a: 0.04, h: 0.26, d: 0.3, dt: 0.42, v: 0.04 }
    ]
  },
  thud: {
    k: 'm',
    pv: 0.06,
    rv: 0.25,
    L: [
      { f: 120, f1: 48, d: 0.2, v: 0.9 },
      { n: 'lowpass', f: 900, f1: 200, d: 0.12, v: 0.6 },
      { w: 'triangle', f: 310, f1: 240, d: 0.06, v: 0.2 }
    ]
  },

  // ---- monsters. Voices by kind: _alert when it spots you, _atk under its blow (the hit on you
  // has its own sound), _die under the kill. All alerts share one limit, so a room waking up makes
  // one sound; attacks and deaths share theirs too. Monster voices sit below your own sounds.
  m_rat_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.1,
    rv: 0.1,
    L: [
      { f: 2900, f1: 3700, a: 0.006, d: 0.05, v: 0.3 },
      { f: 3100, f1: 2500, a: 0.006, dt: 0.07, d: 0.07, v: 0.28 },
      { n: 'highpass', f: 6000, d: 0.02, v: 0.08 }
    ]
  },
  m_rat_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.1,
    rv: 0.05,
    L: [
      { f: 3300, f1: 2600, a: 0.006, d: 0.06, v: 0.3 },
      { n: 'bandpass', f: 2500, q: 3, d: 0.025, v: 0.3 }
    ]
  },
  m_rat_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.08,
    rv: 0.1,
    L: [
      { f: 3400, f1: 1300, vib: [40, 0.05], a: 0.006, d: 0.2, v: 0.3 },
      { n: 'lowpass', f: 800, d: 0.05, v: 0.2 }
    ]
  },
  m_bat_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.08,
    rv: 0.15,
    L: [
      { w: 'square', f: 3900, f1: 4700, lp: 6000, d: 0.04, v: 0.12 },
      { w: 'square', f: 4100, f1: 4900, lp: 6000, dt: 0.06, d: 0.04, v: 0.11 },
      { n: 'lowpass', f: 700, am: [18, 0.9], d: 0.25, v: 0.35 }
    ]
  },
  m_bat_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.08,
    rv: 0.08,
    L: [
      { w: 'square', f: 4200, f1: 3000, lp: 6000, d: 0.07, v: 0.12 },
      { n: 'lowpass', f: 800, am: [20, 0.9], d: 0.12, v: 0.3 }
    ]
  },
  m_bat_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.06,
    rv: 0.12,
    L: [
      { w: 'square', f: 4300, f1: 1600, lp: 5000, d: 0.22, v: 0.13 },
      { n: 'lowpass', f: 600, am: [12, 0.9], d: 0.3, v: 0.25 }
    ]
  },
  m_bug_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.08,
    rv: 0.08,
    L: [
      { n: 'highpass', f: 3200, am: [48, 1], d: 0.18, v: 0.4 },
      { n: 'bandpass', f: 5500, q: 4, am: [31, 1], dt: 0.05, d: 0.12, v: 0.2 }
    ]
  },
  m_bug_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.08,
    rv: 0.05,
    L: [
      { n: 'highpass', f: 3500, a: 0.01, d: 0.12, v: 0.35 },
      { n: 'bandpass', f: 2200, q: 5, dt: 0.1, d: 0.02, v: 0.4 }
    ]
  },
  m_bug_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.08,
    rv: 0.08,
    L: [
      { n: 'bandpass', f: 2600, f1: 800, q: 2, am: [40, 1], d: 0.22, v: 0.45 },
      { n: 'bandpass', f: 1600, q: 4, d: 0.03, v: 0.35 }
    ]
  },
  m_goblin_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.08,
    rv: 0.15,
    L: [
      { w: 'sawtooth', f: 420, f1: 360, bp: [1300, 4], am: [9, 0.95], a: 0.01, d: 0.38, v: 0.5 },
      { w: 'sawtooth', f: 420, f1: 360, bp: [2600, 6], am: [9, 0.95], a: 0.01, d: 0.38, v: 0.25 },
      { n: 'bandpass', f: 1500, q: 2, am: [9, 0.95], d: 0.38, v: 0.12 }
    ]
  },
  m_goblin_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.08,
    rv: 0.08,
    L: [
      { w: 'sawtooth', f: 320, f1: 230, bp: [1000, 4], d: 0.09, v: 0.5 },
      { w: 'sawtooth', f: 320, f1: 230, bp: [2200, 6], d: 0.09, v: 0.2 },
      { n: 'bandpass', f: 900, q: 1.5, d: 0.06, v: 0.2 }
    ]
  },
  m_goblin_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.07,
    rv: 0.12,
    L: [
      { w: 'sawtooth', f: 540, f1: 260, bp: [1500, 4], vib: [11, 0.04], a: 0.01, d: 0.3, v: 0.5 },
      { w: 'sawtooth', f: 540, f1: 260, bp: [2800, 6], a: 0.01, d: 0.3, v: 0.2 }
    ]
  },
  m_bones_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.06,
    rv: 0.2,
    L: [
      { n: 'bandpass', f: 2200, q: 6, d: 0.015, v: 0.4 },
      { n: 'bandpass', f: 1800, q: 6, dt: 0.025, d: 0.015, v: 0.38 },
      { n: 'bandpass', f: 2600, q: 6, dt: 0.045, d: 0.015, v: 0.36 },
      { n: 'bandpass', f: 2000, q: 6, dt: 0.07, d: 0.015, v: 0.34 },
      { n: 'bandpass', f: 2400, q: 6, dt: 0.09, d: 0.015, v: 0.32 },
      { n: 'bandpass', f: 1900, q: 6, dt: 0.12, d: 0.015, v: 0.3 },
      { f: 520, f1: 380, dt: 0.15, d: 0.04, v: 0.22 }
    ]
  },
  m_bones_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.06,
    rv: 0.1,
    L: [
      { n: 'bandpass', f: 2200, q: 6, d: 0.02, v: 0.4 },
      { n: 'bandpass', f: 1700, q: 6, dt: 0.04, d: 0.02, v: 0.35 },
      { n: 'bandpass', f: 600, f1: 1600, q: 1, a: 0.02, d: 0.08, v: 0.2 }
    ]
  },
  m_bones_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.05,
    rv: 0.2,
    L: [
      { n: 'bandpass', f: 2400, q: 6, d: 0.015, v: 0.4 },
      { n: 'bandpass', f: 2100, q: 6, dt: 0.03, d: 0.015, v: 0.38 },
      { n: 'bandpass', f: 2300, q: 6, dt: 0.07, d: 0.015, v: 0.36 },
      { n: 'bandpass', f: 1800, q: 6, dt: 0.11, d: 0.015, v: 0.34 },
      { n: 'bandpass', f: 1900, q: 6, dt: 0.16, d: 0.015, v: 0.3 },
      { n: 'bandpass', f: 1500, q: 6, dt: 0.22, d: 0.015, v: 0.26 },
      { n: 'bandpass', f: 1600, q: 6, dt: 0.27, d: 0.015, v: 0.22 },
      { n: 'bandpass', f: 1300, q: 6, dt: 0.32, d: 0.015, v: 0.18 },
      { f: 110, f1: 55, dt: 0.05, d: 0.15, v: 0.4 }
    ]
  },
  m_slime_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.08,
    rv: 0.12,
    L: [
      { n: 'lowpass', f: 300, f1: 1600, q: 9, a: 0.01, d: 0.14, v: 0.55 },
      { f: 150, f1: 420, lp: 900, d: 0.09, v: 0.45 },
      { f: 190, f1: 520, lp: 900, dt: 0.1, d: 0.08, v: 0.35 },
      { f: 240, f1: 600, lp: 900, dt: 0.17, d: 0.07, v: 0.25 },
      { n: 'lowpass', f: 600, am: [24, 0.8], d: 0.25, v: 0.25 }
    ]
  },
  m_slime_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.08,
    rv: 0.06,
    L: [
      { n: 'lowpass', f: 1400, f1: 250, q: 8, a: 0.005, d: 0.13, v: 0.6 },
      { f: 320, f1: 100, d: 0.12, v: 0.45 },
      { n: 'lowpass', f: 800, am: [30, 0.9], d: 0.12, v: 0.25 }
    ]
  },
  m_slime_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.07,
    rv: 0.12,
    L: [
      { n: 'lowpass', f: 1800, f1: 150, q: 7, d: 0.35, v: 0.6 },
      { f: 240, f1: 50, d: 0.3, v: 0.5 },
      { f: 260, f1: 640, lp: 1000, dt: 0.12, d: 0.06, v: 0.25 },
      { f: 320, f1: 760, lp: 1000, dt: 0.2, d: 0.06, v: 0.2 },
      { f: 220, f1: 560, lp: 1000, dt: 0.29, d: 0.07, v: 0.16 },
      { n: 'lowpass', f: 700, am: [18, 0.9], dt: 0.05, d: 0.4, v: 0.3 }
    ]
  },
  m_fungus_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.08,
    rv: 0.12,
    L: [
      { n: 'lowpass', f: 1800, f1: 600, a: 0.02, d: 0.18, v: 0.45 },
      { f: 240, f1: 360, d: 0.1, v: 0.15 }
    ]
  },
  m_fungus_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.08,
    rv: 0.08,
    L: [
      { n: 'bandpass', f: 1200, f1: 500, q: 1, a: 0.01, d: 0.12, v: 0.45 },
      { n: 'highpass', f: 4000, d: 0.08, v: 0.12 }
    ]
  },
  m_fungus_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.07,
    rv: 0.15,
    L: [
      { f: 300, f1: 120, d: 0.06, v: 0.4 },
      { n: 'lowpass', f: 2500, f1: 400, d: 0.3, v: 0.45 },
      { n: 'highpass', f: 4500, a: 0.03, d: 0.35, v: 0.12 }
    ]
  },
  m_brute_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.06,
    rv: 0.2,
    L: [
      {
        w: 'sawtooth',
        f: 115,
        f1: 92,
        bp: [650, 3],
        dist: 2,
        am: [24, 0.5],
        a: 0.03,
        h: 0.1,
        d: 0.35,
        v: 0.6
      },
      { w: 'sawtooth', f: 115, f1: 92, bp: [1100, 5], a: 0.03, h: 0.1, d: 0.35, v: 0.25 },
      { n: 'bandpass', f: 500, q: 1, a: 0.03, d: 0.4, v: 0.15 },
      { f: 58, a: 0.02, d: 0.35, v: 0.35 }
    ]
  },
  m_brute_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.06,
    rv: 0.08,
    L: [
      { w: 'sawtooth', f: 140, f1: 85, bp: [700, 3], a: 0.01, d: 0.14, v: 0.6 },
      { w: 'sawtooth', f: 140, f1: 85, bp: [1200, 5], a: 0.01, d: 0.14, v: 0.2 },
      { f: 90, f1: 50, d: 0.12, v: 0.4 }
    ]
  },
  m_brute_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.05,
    rv: 0.2,
    L: [
      { w: 'sawtooth', f: 125, f1: 55, bp: [600, 3], vib: [6, 0.03], a: 0.03, d: 0.65, v: 0.6 },
      { w: 'sawtooth', f: 125, f1: 55, bp: [1000, 5], a: 0.03, d: 0.6, v: 0.2 },
      { f: 70, f1: 35, dt: 0.35, d: 0.3, v: 0.5 }
    ]
  },
  m_beast_alert: {
    k: 'm',
    grp: 'malert',
    cd: 350,
    pv: 0.07,
    rv: 0.15,
    L: [
      { n: 'bandpass', f: 380, q: 1.3, am: [38, 0.95], dist: 3, a: 0.02, d: 0.35, v: 0.6 },
      { w: 'sawtooth', f: 120, f1: 95, lp: 1400, dist: 5, am: [38, 0.7], a: 0.02, h: 0.08, d: 0.32, v: 0.35 },
      { w: 'sawtooth', f: 240, f1: 190, bp: [800, 3], dist: 3, a: 0.02, h: 0.05, d: 0.3, v: 0.3 },
      { n: 'highpass', f: 2500, a: 0.02, d: 0.25, v: 0.15 },
      { w: 'sawtooth', f: 300, f1: 200, bp: [1000, 3], dist: 4, dt: 0.33, d: 0.16, v: 0.5 }
    ]
  },
  m_beast_atk: {
    k: 'm',
    grp: 'matk',
    cd: 90,
    pv: 0.07,
    rv: 0.06,
    L: [
      { n: 'bandpass', f: 2000, q: 1.5, d: 0.03, v: 0.6 },
      { n: 'bandpass', f: 420, q: 1.3, am: [40, 0.95], dist: 3, d: 0.2, v: 0.55 },
      { w: 'sawtooth', f: 140, f1: 105, lp: 1300, dist: 5, am: [40, 0.7], d: 0.2, v: 0.35 },
      { n: 'bandpass', f: 1500, q: 3, dt: 0.06, d: 0.03, v: 0.4 }
    ]
  },
  m_beast_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.06,
    rv: 0.12,
    L: [
      { w: 'sawtooth', f: 820, f1: 300, bp: [1400, 3], dist: 2, a: 0.01, d: 0.22, v: 0.5 },
      { w: 'sawtooth', f: 820, f1: 300, bp: [2600, 5], a: 0.01, d: 0.22, v: 0.2 },
      { n: 'bandpass', f: 400, q: 1.3, am: [30, 0.9], dt: 0.2, d: 0.35, v: 0.4 },
      { w: 'sawtooth', f: 110, f1: 60, lp: 900, dist: 4, am: [30, 0.6], dt: 0.2, d: 0.35, v: 0.25 }
    ]
  },
  m_fire_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.08,
    rv: 0.15,
    L: [
      { w: 'sawtooth', f: 620, f1: 540, bp: [1800, 4], am: [11, 0.95], a: 0.01, d: 0.3, v: 0.45 },
      { n: 'highpass', f: 4000, am: [53, 1], d: 0.3, v: 0.2 },
      { n: 'bandpass', f: 800, q: 1, d: 0.25, v: 0.15 }
    ]
  },
  m_fire_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.08,
    rv: 0.1,
    L: [
      { n: 'bandpass', f: 600, f1: 1800, q: 0.8, a: 0.02, d: 0.18, v: 0.5 },
      { n: 'highpass', f: 5000, am: [40, 1], d: 0.15, v: 0.15 }
    ]
  },
  m_fire_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.07,
    rv: 0.15,
    L: [
      { n: 'highpass', f: 3000, f1: 800, am: [45, 1], d: 0.35, v: 0.35 },
      { f: 900, f1: 180, d: 0.3, v: 0.2 },
      { n: 'lowpass', f: 800, d: 0.1, v: 0.3 }
    ]
  },
  m_stone_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.05,
    rv: 0.25,
    L: [
      { n: 'lowpass', f: 320, am: [12, 0.8], a: 0.1, d: 0.6, v: 0.6 },
      { f: 52, f1: 44, a: 0.1, d: 0.6, v: 0.5 },
      { n: 'bandpass', f: 900, q: 3, am: [17, 1], a: 0.1, d: 0.5, v: 0.12 }
    ]
  },
  m_stone_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.05,
    rv: 0.15,
    L: [
      { f: 72, f1: 34, d: 0.3, v: 0.9 },
      { n: 'lowpass', f: 700, f1: 200, d: 0.18, v: 0.6 },
      { n: 'bandpass', f: 1500, q: 2, d: 0.04, v: 0.3 }
    ]
  },
  m_stone_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.05,
    rv: 0.25,
    L: [
      { n: 'lowpass', f: 900, f1: 150, am: [16, 0.9], d: 0.7, v: 0.6 },
      { f: 60, f1: 26, d: 0.6, v: 0.8 },
      { n: 'bandpass', f: 1800, q: 3, dt: 0.05, d: 0.03, v: 0.3 },
      { n: 'bandpass', f: 1300, q: 3, dt: 0.15, d: 0.03, v: 0.25 },
      { n: 'bandpass', f: 1600, q: 3, dt: 0.27, d: 0.03, v: 0.2 }
    ]
  },
  m_caster_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.04,
    rv: 0.45,
    L: [
      { w: 'sawtooth', f: 196, bp: [700, 5], vib: [5, 0.015], a: 0.08, h: 0.2, d: 0.35, v: 0.5 },
      { w: 'sawtooth', f: 196, bp: [1150, 7], a: 0.08, h: 0.2, d: 0.35, v: 0.25 },
      { w: 'sawtooth', f: 147, bp: [600, 5], a: 0.1, h: 0.2, d: 0.35, v: 0.3 },
      { n: 'bandpass', f: 3000, q: 2, a: 0.05, d: 0.3, v: 0.06 }
    ]
  },
  m_caster_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.06,
    rv: 0.3,
    L: [
      { w: 'sawtooth', f: 220, f1: 180, bp: [800, 5], am: [13, 0.8], a: 0.02, d: 0.2, v: 0.5 },
      { n: 'bandpass', f: 2500, q: 2, am: [13, 0.8], d: 0.2, v: 0.1 }
    ]
  },
  m_caster_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.06,
    rv: 0.25,
    L: [
      { n: 'bandpass', f: 1500, f1: 600, q: 2, a: 0.02, d: 0.22, v: 0.4 },
      { w: 'sawtooth', f: 240, f1: 110, bp: [800, 4], a: 0.02, d: 0.3, v: 0.5 }
    ]
  },
  m_spirit_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.06,
    rv: 0.6,
    L: [
      { w: 'triangle', f: 330, f1: 280, vib: [5, 0.025], a: 0.15, d: 0.7, v: 0.4 },
      { w: 'triangle', f: 440, f1: 370, vib: [4, 0.02], a: 0.2, d: 0.6, v: 0.2 },
      { n: 'bandpass', f: 900, f1: 600, q: 3, a: 0.2, d: 0.6, v: 0.2 }
    ]
  },
  m_spirit_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.06,
    rv: 0.4,
    L: [
      { n: 'bandpass', f: 2400, f1: 700, q: 1.5, a: 0.04, d: 0.16, v: 0.45 },
      { w: 'triangle', f: 620, f1: 380, vib: [7, 0.03], d: 0.18, v: 0.2 }
    ]
  },
  m_spirit_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.05,
    rv: 0.7,
    L: [
      { w: 'triangle', f: 300, f1: 950, vib: [6, 0.03], a: 0.05, d: 0.6, v: 0.35 },
      { n: 'bandpass', f: 1200, f1: 3000, q: 3, a: 0.1, d: 0.5, v: 0.2 }
    ]
  },
  m_demon_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.06,
    rv: 0.3,
    L: [
      { w: 'sawtooth', f: 88, f1: 72, lp: 1300, dist: 4, am: [27, 0.6], a: 0.03, h: 0.1, d: 0.4, v: 0.4 },
      { n: 'highpass', f: 2600, a: 0.05, d: 0.35, v: 0.25 },
      { w: 'sawtooth', f: 176, f1: 140, bp: [900, 4], dist: 3, a: 0.03, h: 0.1, d: 0.4, v: 0.25 },
      { f: 44, a: 0.03, d: 0.4, v: 0.4 }
    ]
  },
  m_demon_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.06,
    rv: 0.12,
    L: [
      { w: 'sawtooth', f: 110, f1: 80, lp: 1200, dist: 4, am: [30, 0.6], d: 0.15, v: 0.45 },
      { n: 'highpass', f: 3000, d: 0.1, v: 0.25 }
    ]
  },
  m_demon_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.05,
    rv: 0.35,
    L: [
      { w: 'sawtooth', f: 620, f1: 150, bp: [1400, 3], dist: 3, a: 0.01, d: 0.45, v: 0.4 },
      { w: 'sawtooth', f: 90, f1: 40, lp: 700, dist: 3, d: 0.5, v: 0.3 },
      { n: 'highpass', f: 2500, f1: 900, d: 0.4, v: 0.2 }
    ]
  },
  m_maw_alert: {
    k: 'l',
    grp: 'malert',
    cd: 350,
    pv: 0.06,
    rv: 0.2,
    L: [
      { n: 'lowpass', f: 600, am: [14, 0.9], a: 0.05, d: 0.5, v: 0.55 },
      { f: 120, f1: 90, vib: [9, 0.06], a: 0.05, d: 0.5, v: 0.4 },
      { w: 'sawtooth', f: 80, bp: [400, 3], am: [14, 0.8], a: 0.05, d: 0.45, v: 0.3 }
    ]
  },
  m_maw_atk: {
    k: 'l',
    grp: 'matk',
    cd: 90,
    pv: 0.06,
    rv: 0.08,
    L: [
      { n: 'bandpass', f: 1300, q: 2, d: 0.035, v: 0.55 },
      { f: 150, f1: 50, d: 0.16, v: 0.7 },
      { n: 'lowpass', f: 900, dt: 0.03, d: 0.1, v: 0.35 }
    ]
  },
  m_maw_die: {
    k: 'l',
    grp: 'mdie',
    cd: 70,
    pv: 0.05,
    rv: 0.2,
    L: [
      { n: 'lowpass', f: 800, f1: 140, am: [10, 0.9], d: 0.7, v: 0.5 },
      { f: 110, f1: 38, d: 0.7, v: 0.5 },
      { w: 'sawtooth', f: 70, f1: 40, bp: [350, 3], d: 0.6, v: 0.3 }
    ]
  },
  // Boss roars: when it first turns on you, when it quickens, and (lower) as it dies.
  b_warden: {
    k: 'h',
    grp: 'broar',
    cd: 1200,
    pv: 0.02,
    rv: 0.55,
    L: [
      { f: 98, fm: 1.4, mi: 4, d: 1.4, v: 0.3 },
      { w: 'sawtooth', f: 65, f1: 52, lp: 600, dist: 3, a: 0.1, h: 0.3, d: 0.8, v: 0.35 },
      { n: 'bandpass', f: 2000, q: 6, d: 0.02, v: 0.3 },
      { n: 'bandpass', f: 2300, q: 6, dt: 0.04, d: 0.02, v: 0.3 },
      { n: 'bandpass', f: 1800, q: 6, dt: 0.08, d: 0.02, v: 0.28 },
      { n: 'bandpass', f: 2100, q: 6, dt: 0.13, d: 0.02, v: 0.26 },
      { n: 'bandpass', f: 1700, q: 6, dt: 0.18, d: 0.02, v: 0.24 },
      { f: 49, a: 0.1, d: 1.2, v: 0.5 }
    ]
  },
  b_spore: {
    k: 'h',
    grp: 'broar',
    cd: 1200,
    pv: 0.02,
    rv: 0.5,
    L: [
      { n: 'lowpass', f: 320, am: [7, 0.9], a: 0.2, h: 0.3, d: 1, v: 0.7 },
      { f: 55, f1: 48, vib: [3, 0.05], a: 0.2, h: 0.3, d: 1, v: 0.5 },
      { w: 'sawtooth', f: 70, bp: [300, 3], am: [7, 0.8], a: 0.2, h: 0.3, d: 0.9, v: 0.3 },
      { f: 180, f1: 420, lp: 900, dt: 0.3, d: 0.12, v: 0.2 },
      { f: 160, f1: 400, lp: 900, dt: 0.6, d: 0.12, v: 0.15 }
    ]
  },
  b_tyrant: {
    k: 'h',
    grp: 'broar',
    cd: 1200,
    pv: 0.02,
    rv: 0.5,
    L: [
      { w: 'sawtooth', f: 58, f1: 46, lp: 700, dist: 4, am: [18, 0.5], a: 0.08, h: 0.3, d: 0.9, v: 0.4 },
      { w: 'sawtooth', f: 58.6, f1: 46.5, lp: 700, a: 0.08, h: 0.3, d: 0.9, v: 0.3 },
      { f: 110, fm: 2.3, mi: 5, a: 0.05, d: 1.2, v: 0.15 },
      { n: 'bandpass', f: 500, f1: 250, q: 0.8, am: [24, 0.6], a: 0.1, d: 1, v: 0.35 },
      { f: 40, a: 0.1, h: 0.3, d: 0.9, v: 0.6 }
    ]
  },
  b_king: {
    k: 'h',
    grp: 'broar',
    cd: 1200,
    pv: 0.02,
    rv: 0.6,
    L: [
      { w: 'sawtooth', f: 65, f1: 55, bp: [500, 3], dist: 2, a: 0.15, h: 0.4, d: 1.1, v: 0.5 },
      { w: 'sawtooth', f: 65.5, f1: 55.4, bp: [900, 5], a: 0.15, h: 0.4, d: 1.1, v: 0.25 },
      { w: 'sawtooth', f: 130, f1: 110, bp: [1200, 6], vib: [5, 0.01], a: 0.25, h: 0.3, d: 1, v: 0.15 },
      { w: 'triangle', f: 196, vib: [5, 0.01], a: 0.3, h: 0.3, d: 1.1, v: 0.1 },
      { f: 41, a: 0.15, h: 0.4, d: 1.1, v: 0.55 }
    ]
  },
  b_cerberus: {
    k: 'h',
    grp: 'broar',
    cd: 1200,
    pv: 0.02,
    rv: 0.45,
    L: [
      { n: 'bandpass', f: 420, q: 1.5, am: [28, 0.9], a: 0.03, d: 0.45, v: 0.5 },
      { w: 'sawtooth', f: 130, f1: 105, lp: 1000, dist: 3, am: [28, 0.6], a: 0.03, d: 0.45, v: 0.3 },
      { n: 'bandpass', f: 520, q: 1.5, am: [33, 0.9], dt: 0.12, a: 0.03, d: 0.45, v: 0.45 },
      {
        w: 'sawtooth',
        f: 165,
        f1: 130,
        lp: 1000,
        dist: 3,
        am: [33, 0.6],
        dt: 0.12,
        a: 0.03,
        d: 0.45,
        v: 0.25
      },
      { n: 'bandpass', f: 360, q: 1.5, am: [24, 0.9], dt: 0.24, a: 0.03, d: 0.55, v: 0.5 },
      { w: 'sawtooth', f: 105, f1: 85, lp: 900, dist: 3, am: [24, 0.6], dt: 0.24, a: 0.03, d: 0.55, v: 0.3 }
    ]
  },
  b_minotaur: {
    k: 'h',
    grp: 'broar',
    cd: 1200,
    pv: 0.02,
    rv: 0.45,
    L: [
      { w: 'sawtooth', f: 95, f1: 78, bp: [500, 3], dist: 3, a: 0.1, h: 0.35, d: 0.6, v: 0.55 },
      { w: 'sawtooth', f: 95, f1: 78, bp: [850, 4], a: 0.1, h: 0.35, d: 0.6, v: 0.3 },
      { n: 'bandpass', f: 600, q: 1, a: 0.1, d: 0.8, v: 0.2 },
      { f: 48, a: 0.1, h: 0.3, d: 0.7, v: 0.5 }
    ]
  },
  b_satan: {
    k: 'x',
    grp: 'broar',
    cd: 1200,
    pv: 0.02,
    rv: 0.65,
    L: [
      { w: 'sawtooth', f: 41, f1: 33, lp: 500, dist: 5, am: [15, 0.5], a: 0.2, h: 0.6, d: 1.4, v: 0.45 },
      { w: 'sawtooth', f: 82, f1: 66, bp: [600, 3], dist: 4, a: 0.2, h: 0.6, d: 1.3, v: 0.35 },
      { w: 'sawtooth', f: 123, f1: 99, bp: [1100, 5], dist: 3, a: 0.25, h: 0.5, d: 1.2, v: 0.2 },
      { n: 'bandpass', f: 400, f1: 200, q: 0.8, am: [20, 0.6], a: 0.3, d: 1.6, v: 0.4 },
      { n: 'highpass', f: 3000, a: 0.4, d: 1.2, v: 0.12 },
      { f: 30, a: 0.2, h: 0.6, d: 1.4, v: 0.6 }
    ]
  },
  // Boss moves
  b_wardShield: {
    k: 'h',
    pv: 0.02,
    rv: 0.4,
    cd: 400,
    L: [
      { n: 'bandpass', f: 2200, q: 6, d: 0.02, v: 0.35 },
      { n: 'bandpass', f: 1800, q: 6, dt: 0.05, d: 0.02, v: 0.33 },
      { n: 'bandpass', f: 2500, q: 6, dt: 0.1, d: 0.02, v: 0.3 },
      { n: 'bandpass', f: 1600, q: 6, dt: 0.16, d: 0.02, v: 0.28 },
      { f: 200, f1: 400, fm: 1.4, mi: 2, a: 0.1, d: 0.6, v: 0.25 },
      { f: 98, d: 0.8, v: 0.3 }
    ]
  },
  b_sporeSwell: {
    k: 'm',
    pv: 0.03,
    rv: 0.35,
    cd: 400,
    L: [
      { n: 'lowpass', f: 200, f1: 1400, am: [9, 0.6], a: 0.5, d: 0.15, v: 0.6 },
      { f: 60, f1: 120, a: 0.5, d: 0.15, v: 0.4 },
      { f: 200, f1: 500, lp: 900, dt: 0.15, d: 0.08, v: 0.2 },
      { f: 220, f1: 540, lp: 900, dt: 0.32, d: 0.08, v: 0.2 }
    ]
  },
  b_raise: {
    k: 'h',
    pv: 0.03,
    rv: 0.4,
    cd: 400,
    L: [
      { w: 'sawtooth', f: 60, f1: 95, lp: 600, dist: 3, a: 0.4, d: 0.25, v: 0.4 },
      { f: 180, f1: 260, fm: 2.3, mi: 3, a: 0.4, d: 0.3, v: 0.15 },
      { n: 'lowpass', f: 300, f1: 900, a: 0.4, d: 0.2, v: 0.4 }
    ]
  },
  b_dark: {
    k: 'm',
    pv: 0.03,
    rv: 0.6,
    cd: 400,
    L: [
      { n: 'bandpass', f: 1500, f1: 200, q: 1.2, a: 0.3, d: 0.4, v: 0.45 },
      { f: 110, f1: 55, a: 0.3, d: 0.7, v: 0.4 },
      { w: 'sawtooth', f: 55, lp: 300, a: 0.3, d: 0.8, v: 0.25 },
      { w: 'triangle', f: 233, f1: 220, vib: [6, 0.02], a: 0.4, d: 0.6, v: 0.08 }
    ]
  },
  b_fireBreath: {
    k: 'x',
    pv: 0.03,
    rv: 0.45,
    cd: 400,
    L: [
      { n: 'bandpass', f: 300, f1: 1400, q: 0.6, a: 0.08, h: 0.25, d: 0.5, v: 0.7 },
      { n: 'highpass', f: 3500, am: [42, 1], a: 0.05, h: 0.25, d: 0.45, v: 0.2 },
      { w: 'sawtooth', f: 80, f1: 60, lp: 500, dist: 3, a: 0.08, h: 0.2, d: 0.5, v: 0.3 },
      { f: 50, a: 0.05, d: 0.7, v: 0.5 }
    ]
  },
  b_paw: {
    k: 'm',
    pv: 0.03,
    rv: 0.3,
    cd: 400,
    L: [
      { n: 'bandpass', f: 900, f1: 400, q: 1.2, a: 0.01, d: 0.18, v: 0.5 },
      { n: 'lowpass', f: 600, am: [22, 0.8], dt: 0.25, a: 0.03, d: 0.3, v: 0.5 },
      { n: 'bandpass', f: 1500, q: 2, am: [22, 0.8], dt: 0.25, d: 0.3, v: 0.2 },
      { n: 'lowpass', f: 600, am: [22, 0.8], dt: 0.65, a: 0.03, d: 0.3, v: 0.45 }
    ]
  },
  b_seal: {
    k: 'x',
    pv: 0.02,
    rv: 0.6,
    cd: 600,
    L: [
      { n: 'highpass', f: 4000, d: 0.06, v: 0.5 },
      { f: 1500, fm: 2.76, mi: 6, d: 0.9, v: 0.2 },
      { f: 2300, fm: 1.53, mi: 4, d: 0.7, v: 0.12 },
      { f: 70, f1: 25, d: 1, v: 0.9 },
      { n: 'lowpass', f: 2000, f1: 100, d: 0.9, v: 0.6 }
    ]
  },
  b_satanCast: {
    k: 'h',
    pv: 0.03,
    rv: 0.5,
    cd: 400,
    L: [
      { n: 'lowpass', f: 300, f1: 2000, am: [30, 0.7], a: 0.5, d: 0.2, v: 0.5 },
      { w: 'sawtooth', f: 45, f1: 90, lp: 500, dist: 4, a: 0.5, d: 0.25, v: 0.35 },
      { n: 'highpass', f: 4000, a: 0.4, d: 0.3, v: 0.12 }
    ]
  },
  // Things many monsters do
  summon: {
    k: 'm',
    pv: 0.04,
    rv: 0.5,
    cd: 400,
    L: [
      { n: 'lowpass', f: 200, f1: 1300, a: 0.25, d: 0.3, v: 0.5 },
      { f: 55, f1: 110, a: 0.25, d: 0.35, v: 0.45 },
      { n: 'bandpass', f: 1600, q: 5, dt: 0.3, d: 0.02, v: 0.3 },
      { n: 'bandpass', f: 1200, q: 5, dt: 0.38, d: 0.02, v: 0.25 },
      { f: 80, f1: 40, dt: 0.5, d: 0.25, v: 0.6 }
    ]
  },
  lob: {
    k: 'l',
    pv: 0.08,
    rv: 0.08,
    cd: 80,
    L: [
      { n: 'bandpass', f: 400, f1: 1300, q: 1, a: 0.03, d: 0.15, v: 0.45 },
      { f: 180, f1: 120, d: 0.08, v: 0.2 }
    ]
  },
  split: {
    k: 'l',
    pv: 0.08,
    rv: 0.1,
    L: [
      { f: 200, f1: 480, lp: 900, d: 0.09, v: 0.5 },
      { f: 260, f1: 600, lp: 900, dt: 0.08, d: 0.09, v: 0.45 },
      { n: 'lowpass', f: 900, d: 0.1, v: 0.3 }
    ]
  },
  slam: {
    k: 'h',
    pv: 0.05,
    rv: 0.35,
    cd: 120,
    L: [
      { f: 75, f1: 26, d: 0.7, v: 1 },
      { n: 'lowpass', f: 1600, f1: 100, d: 0.55, v: 0.8 },
      { n: 'bandpass', f: 800, q: 1, d: 0.2, v: 0.55, dist: 4 },
      { n: 'bandpass', f: 1800, q: 3, dt: 0.03, d: 0.03, v: 0.3 }
    ]
  },
  sporeBurst: {
    k: 'm',
    pv: 0.06,
    rv: 0.3,
    cd: 120,
    L: [
      { n: 'lowpass', f: 2600, f1: 280, a: 0.01, d: 0.6, v: 0.7 },
      { n: 'highpass', f: 4500, a: 0.05, d: 0.5, v: 0.15 },
      { f: 110, f1: 55, d: 0.25, v: 0.5 }
    ]
  },
  hellfire: {
    k: 'h',
    pv: 0.05,
    rv: 0.5,
    cd: 120,
    L: [
      { n: 'lowpass', f: 3200, f1: 200, d: 0.8, v: 0.85 },
      { n: 'bandpass', f: 700, f1: 300, q: 0.6, am: [20, 0.6], a: 0.02, d: 0.7, v: 0.45 },
      { n: 'highpass', f: 4500, am: [50, 1], d: 0.5, v: 0.15 },
      { f: 70, f1: 30, d: 0.6, v: 0.7 }
    ]
  },
  blink: {
    k: 'm',
    pv: 0.05,
    rv: 0.35,
    L: [
      { n: 'bandpass', f: 500, f1: 3000, q: 1.5, a: 0.06, d: 0.1, v: 0.4 },
      { f: 900, f1: 250, a: 0.04, d: 0.15, v: 0.1 },
      { w: 'sawtooth', f: 90, lp: 600, dist: 3, dt: 0.1, d: 0.15, v: 0.2 }
    ]
  },
  // ---- interface
  click: {
    k: 'u',
    pv: 0.03,
    rv: 0,
    cd: 30,
    L: [
      { w: 'square', f: 1900, lp: 4200, d: 0.022, v: 0.08 },
      { f: 950, d: 0.03, v: 0.07 }
    ]
  },
  open: {
    k: 'u',
    pv: 0.02,
    rv: 0.1,
    cd: 60,
    L: [
      { n: 'bandpass', f: 1500, f1: 2500, q: 0.8, a: 0.02, d: 0.1, v: 0.1 },
      { f: 440, f1: 660, d: 0.09, v: 0.06 }
    ]
  },
  close: {
    k: 'u',
    pv: 0.02,
    rv: 0.1,
    cd: 60,
    L: [
      { n: 'bandpass', f: 2200, f1: 1200, q: 0.8, a: 0.01, d: 0.08, v: 0.09 },
      { f: 660, f1: 440, d: 0.08, v: 0.05 }
    ]
  },
  select: {
    k: 'u',
    pv: 0,
    rv: 0.2,
    cd: 60,
    L: [
      { w: 'triangle', f: 880, d: 0.1, v: 0.12 },
      { w: 'triangle', f: 1318.5, dt: 0.05, d: 0.16, v: 0.12 }
    ]
  },
  denied: {
    k: 'u',
    pv: 0,
    rv: 0.05,
    cd: 150,
    L: [
      { w: 'square', f: 140, lp: 700, d: 0.09, v: 0.15 },
      { w: 'square', f: 110, lp: 600, dt: 0.1, d: 0.13, v: 0.15 }
    ]
  }
};
let SNDG = {"hit":0.365,"crit":0.333,"kill":0.355,"killElite":0.253,"killBoss":0.272,"hurt":0.284,"hurtBig":0.304,"miss":2.398,"dodge":1.442,"block":0.724,"riposte":0.375,"guardFull":0.258,"stun":2.07,"shoot":0.593,"hex":0.754,"explosion":0.301,"fireBlast":0.26,"lowHp":0.357,"bash":0.391,"execute":0.218,"charge":1.207,"stance":0.209,"hook":0.393,"mark":0.176,"shadowstep":1.556,"coin":1.111,"tox":1.389,"snare":0.479,"fireball":0.316,"missile":1.213,"curse":0.43,"manaShield":0.994,"whirl":1.091,"leap":0.337,"battleCry":0.348,"bloodlust":0.281,"raise":0.704,"boneArmour":0.364,"detonate":0.319,"deathMark":0.411,"sic":1.754,"tame":0.936,"sacrifice":0.335,"essence":0.352,"gold":1.212,"pickup":1.049,"relic":1.584,"legendary":0.766,"flask":0.395,"heal":0.57,"chest":0.935,"stairs":0.805,"levelUp":0.84,"unlock":1.178,"boss":0.379,"trap":0.389,"secret":0.299,"buy":0.931,"freed":0.497,"death":0.466,"footstep":0.729,"m_rat_alert":0.83,"m_rat_atk":0.828,"m_rat_die":0.539,"m_bat_alert":1.622,"m_bat_atk":1.492,"m_bat_die":0.86,"m_bug_alert":0.736,"m_bug_atk":0.64,"m_bug_die":2.113,"m_goblin_alert":1.335,"m_goblin_atk":2.326,"m_goblin_die":1.29,"m_bones_alert":1.49,"m_bones_atk":4.104,"m_bones_die":0.494,"m_slime_alert":0.462,"m_slime_atk":0.399,"m_slime_die":0.254,"m_fungus_alert":0.875,"m_fungus_atk":1.507,"m_fungus_die":0.528,"m_brute_alert":0.31,"m_brute_atk":0.504,"m_brute_die":0.286,"m_beast_alert":0.373,"m_beast_atk":0.733,"m_beast_die":0.552,"m_fire_alert":0.971,"m_fire_atk":1.18,"m_fire_die":0.488,"m_stone_alert":0.193,"m_stone_atk":0.158,"m_stone_die":0.142,"m_caster_alert":0.736,"m_caster_atk":2.059,"m_caster_die":1.253,"m_spirit_alert":0.251,"m_spirit_atk":0.811,"m_spirit_die":0.357,"m_demon_alert":0.177,"m_demon_atk":0.396,"m_demon_die":0.274,"m_maw_alert":0.256,"m_maw_atk":0.274,"m_maw_die":0.221,"b_warden":0.286,"b_spore":0.332,"b_tyrant":0.213,"b_king":0.316,"b_cerberus":1.026,"b_minotaur":0.324,"b_satan":0.267,"b_wardShield":0.722,"b_sporeSwell":0.334,"b_raise":0.411,"b_dark":0.314,"b_fireBreath":0.516,"b_paw":2.922,"b_seal":0.339,"b_satanCast":0.452,"summon":0.313,"lob":1.055,"split":0.454,"slam":0.237,"sporeBurst":0.393,"hellfire":0.321,"blink":1.277,"click":1.535,"open":1.495,"close":1.912,"select":0.885,"denied":0.535,"beat":0.481,"beatFull":0.81,"beatLost":0.849,"ringCut":0.929,"danceSlip":1.289,"danceSwap":1.376,"danceFinale":0.388,"danceSweep":1.202,"bark":0.95,"whistle":0.11,"thud":0.4};
// Loudness each class is balanced to (dB, the loudest 50 ms of the sound).
const SNDK = { u: -31, l: -25, m: -21, h: -18, x: -15 };
const SFXMAX = 24;

let AC = null,
  AUD = null;
const sfxLast = {},
  sfxEnds = [];
// Volumes 0-1, Mute and Footsteps (on by default). The game keeps them in localStorage (ld_vol,
// audio/game-audio.js); the test page has its own slider.
const VOL = { master: 0.8, sfx: 0.8, music: 0.6, mute: 0, steps: 1 };
function sfxGraph(ac, dest) {
  const comp = ac.createDynamicsCompressor();
  comp.threshold.value = -10;
  comp.knee.value = 8;
  comp.ratio.value = 4;
  comp.attack.value = 0.002;
  comp.release.value = 0.12;
  const master = ac.createGain(),
    sfx = ac.createGain(),
    music = ac.createGain(),
    verb = ac.createConvolver(),
    verbOut = ac.createGain();
  verb.buffer = roomIR(ac);
  verbOut.gain.value = 0.55;
  sfx.connect(master);
  music.connect(master);
  verb.connect(verbOut).connect(master);
  master.connect(comp).connect(dest || ac.destination);
  return { master, sfx, music, verb };
}
// A short, dark stone-room reverb: decaying noise, a little lowpassed, slightly different per ear.
function roomIR(ac) {
  const len = Math.round(ac.sampleRate * 1.4),
    b = ac.createBuffer(2, len, ac.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const k = i / len;
      lp += (Math.random() * 2 - 1 - lp) * (0.55 - 0.4 * k);
      d[i] = lp * Math.pow(1 - k, 3.2) * (i < ac.sampleRate * 0.008 ? i / (ac.sampleRate * 0.008) : 1);
    }
  }
  return b;
}
function noiseBuf(ac) {
  if (!ac._nb) {
    const n = ac.sampleRate * 2,
      b = ac.createBuffer(1, n, ac.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    ac._nb = b;
  }
  return ac._nb;
}
const distCurves = {};
function distCurve(k) {
  if (!distCurves[k]) {
    const c = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const x = (i / 1023) * 2 - 1;
      c[i] = Math.tanh(k * x) / Math.tanh(k);
    }
    distCurves[k] = c;
  }
  return distCurves[k];
}
// Start the audio on the first click or key (browsers allow sound only after one).
function audioOn() {
  if (!AC) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    try {
      AC = new C({ latencyHint: 'interactive' });
    } catch (e) {
      return null;
    }
    AUD = sfxGraph(AC);
    sfxVol();
  }
  if (AC.state === 'suspended') AC.resume().catch(() => {});
  return AC;
}
function sfxVol() {
  if (!AUD) return;
  const t = AC.currentTime;
  AUD.master.gain.setTargetAtTime(VOL.mute ? 0 : VOL.master * VOL.master, t, 0.02);
  AUD.sfx.gain.setTargetAtTime(VOL.sfx * VOL.sfx, t, 0.02);
  AUD.music.gain.setTargetAtTime(VOL.music * VOL.music, t, 0.02);
}
// One layer of a recipe, scheduled at t0 into out. pm scales its pitch.
function sfxLayer(ac, L, t0, pm, out) {
  const t = t0 + (L.dt || 0),
    a = L.a == null ? 0.002 : L.a,
    h = L.h || 0,
    end = t + a + h + (L.d || 0.1),
    v = L.v == null ? 0.5 : L.v,
    g = ac.createGain(),
    sweep = (p, f, f1) => {
      p.setValueAtTime(f * pm, t);
      if (f1) p.exponentialRampToValueAtTime(f1 * pm, t + (L.ft || end - t));
    };
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + a);
  if (h) g.gain.setValueAtTime(v, t + a + h);
  g.gain.exponentialRampToValueAtTime(0.0001, end);
  let src, node;
  const stops = [];
  if (L.n) {
    src = ac.createBufferSource();
    src.buffer = noiseBuf(ac);
    src.loop = true;
    const f = ac.createBiquadFilter();
    f.type = L.n;
    f.Q.value = L.q == null ? 1 : L.q;
    sweep(f.frequency, L.f, L.f1);
    node = src.connect(f);
  } else {
    src = ac.createOscillator();
    src.type = L.w || 'sine';
    sweep(src.frequency, L.f, L.f1);
    node = src;
    if (L.fm) {
      const m = ac.createOscillator(),
        mg = ac.createGain(),
        dev = L.f * pm * (L.mi || 1);
      m.frequency.setValueAtTime(L.f * pm * L.fm, t);
      mg.gain.setValueAtTime(dev, t);
      mg.gain.exponentialRampToValueAtTime(dev * 0.05 + 0.01, end);
      m.connect(mg).connect(src.frequency);
      stops.push(m);
    }
    if (L.vib) {
      const m = ac.createOscillator(),
        mg = ac.createGain();
      m.frequency.value = L.vib[0];
      mg.gain.value = L.f * pm * L.vib[1];
      m.connect(mg).connect(src.frequency);
      stops.push(m);
    }
    if (L.lp) {
      const f = ac.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = L.lp * pm;
      f.Q.value = 0.7;
      node = node.connect(f);
    }
    if (L.bp) {
      const f = ac.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = L.bp[0] * pm;
      f.Q.value = L.bp[1] || 4;
      node = node.connect(f);
    }
  }
  if (L.dist) {
    const ws = ac.createWaveShaper();
    ws.curve = distCurve(L.dist);
    node = node.connect(ws);
  }
  if (L.am) {
    const m = ac.createOscillator(),
      mg = ac.createGain(),
      tg = ac.createGain();
    m.frequency.value = L.am[0];
    mg.gain.value = L.am[1] / 2;
    tg.gain.value = 1 - L.am[1] / 2;
    m.connect(mg).connect(tg.gain);
    node = node.connect(tg);
    stops.push(m);
  }
  node.connect(g).connect(out);
  src.start(t, L.n ? Math.random() * 1.5 : 0);
  src.stop(end + 0.03);
  for (const s of stops) {
    s.start(t);
    s.stop(end + 0.03);
  }
  return end;
}
// Play recipe r into the graph G of context ac at time t0. o: vol, pitch, pan (-1 left to 1 right).
function sfxVoice(ac, G, name, t0, o) {
  const r = SND[name];
  if (!r) return 0;
  o = o || {};
  const pm = (o.pitch || 1) * (1 + (Math.random() * 2 - 1) * (r.pv || 0)),
    gv = (o.vol == null ? 1 : o.vol) * (SNDG[name] || 1) * (1 - Math.random() * 0.12),
    vg = ac.createGain();
  vg.gain.value = gv;
  let out = vg;
  if (o.pan && ac.createStereoPanner) {
    const p = ac.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, o.pan));
    vg.connect(p);
    out = p;
  }
  out.connect(G.sfx);
  if (r.rv) {
    const s = ac.createGain();
    s.gain.value = r.rv;
    out.connect(s).connect(G.verb);
  }
  let end = t0;
  for (const L of r.L) end = Math.max(end, sfxLayer(ac, L, t0, pm, vg));
  return end;
}
// Play a sound now, or o.at seconds from now. Returns false when it was skipped (no audio yet,
// muted, played within its cd ms unless o.force, or too many voices).
function sfx(name, o) {
  if (!AC || VOL.mute || !VOL.sfx || !VOL.master) return false;
  const r = SND[name];
  if (!r) return false;
  const ct = AC.currentTime,
    ms = performance.now();
  const key = r.grp || name;
  if (!(o && o.force) && ms - (sfxLast[key] || -1e9) < (r.cd == null ? 40 : r.cd)) return false;
  while (sfxEnds.length && sfxEnds[0] < ct) sfxEnds.shift();
  if (sfxEnds.length >= SFXMAX) return false;
  sfxLast[key] = ms;
  const end = sfxVoice(AC, AUD, name, ct + Math.max(0, (o && o.at) || 0) + 0.005, o);
  sfxEnds.push(end);
  sfxEnds.sort((a, b) => a - b);
  return true;
}
