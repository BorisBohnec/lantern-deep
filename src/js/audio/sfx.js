/* ---------- sound effects (7.7) ----------
   Every sound is made in code with Web Audio: no audio files. A recipe (SND) is a list of layers
   played together; sfx(name) plays one with a little random pitch and volume, so repeats never
   sound identical. A sound can't retrigger within its cd ms, and no more than SFXMAX voices play at
   once, so spamming stays clean. Everything goes through a short stone-room reverb and a limiter.

   Layer fields (times in seconds, frequencies in Hz):
     n    noise through a filter of this type ('lowpass', 'bandpass', 'highpass'); else an oscillator
     w    oscillator wave: sine, triangle, square, sawtooth (default sine)
     f    frequency (filter cutoff for noise); f1 sweeps to it over ft (default the whole sound)
     q    filter Q; lp: a lowpass after an oscillator
     a    attack, h hold, d decay (to silence), dt delay from the start, v volume
     fm   FM: modulator at f*fm with index mi (bells, metal)
     vib  [rate, depth as a share of f]: vibrato; am [rate, depth 0-1]: tremolo (growls, crackle)
     dist drive for a soft clip (grit)
   Recipe fields: L layers, k loudness class (u ui, l light, m medium, h heavy, x huge), pv pitch
   variation (share), rv reverb send, cd minimum ms between plays. SNDG holds the measured gain that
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
    rv: 0.3,
    L: [
      { f: 58, f1: 27, d: 0.55, v: 1 },
      { n: 'lowpass', f: 420, f1: 120, d: 0.3, v: 0.6 },
      { w: 'sawtooth', f: 55, f1: 40, lp: 260, d: 0.4, v: 0.3 },
      { f: 140, fm: 1.5, mi: 2.5, dt: 0.01, d: 0.55, v: 0.14 },
      { n: 'bandpass', f: 1200, q: 2, d: 0.04, v: 0.2 }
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
    k: 'l',
    pv: 0.03,
    rv: 0.15,
    L: [
      { w: 'square', f: 620, lp: 1800, d: 0.05, v: 0.15 },
      { w: 'square', f: 830, lp: 1800, dt: 0.07, d: 0.07, v: 0.15 },
      { f: 300, f1: 450, d: 0.28, v: 0.14 }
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
  boneMerge: {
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
    rv: 0.6,
    L: [
      { w: 'sawtooth', f: 190, f1: 88, lp: 900, vib: [5, 0.03], a: 0.12, h: 0.15, d: 0.7, v: 0.2 },
      { w: 'sawtooth', f: 192, f1: 89, lp: 700, vib: [4, 0.03], a: 0.14, h: 0.15, d: 0.7, v: 0.14 },
      { f: 72, f1: 34, d: 0.55, v: 1 },
      { n: 'lowpass', f: 520, f1: 120, d: 0.35, v: 0.6 },
      { f: 55, a: 0.2, d: 1.2, v: 0.35 }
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
      { f: 170, f1: 420, lp: 1200, d: 0.07, v: 0.45 },
      { n: 'lowpass', f: 700, d: 0.05, v: 0.25 },
      { f: 190, f1: 460, lp: 1200, dt: 0.1, d: 0.08, v: 0.4 },
      { n: 'lowpass', f: 600, dt: 0.1, d: 0.05, v: 0.2 }
    ]
  },
  heal: {
    k: 'l',
    pv: 0.03,
    rv: 0.15,
    cd: 250,
    L: [
      { f: 150, f1: 260, a: 0.02, d: 0.16, v: 0.6 },
      { n: 'lowpass', f: 500, f1: 1200, a: 0.03, d: 0.12, v: 0.25 },
      { f: 300, f1: 520, dt: 0.06, a: 0.02, d: 0.14, v: 0.18 }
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
  victory: {
    k: 'h',
    pv: 0,
    rv: 0.5,
    cd: 2000,
    L: [
      { w: 'square', f: 523.25, lp: 2500, d: 0.16, v: 0.1 },
      { w: 'square', f: 659.3, lp: 2500, dt: 0.12, d: 0.16, v: 0.1 },
      { w: 'square', f: 784, lp: 2500, dt: 0.24, d: 0.16, v: 0.1 },
      { w: 'square', f: 1046.5, lp: 2500, dt: 0.36, h: 0.3, d: 0.8, v: 0.11 },
      { w: 'triangle', f: 261.6, dt: 0.36, h: 0.3, d: 0.9, v: 0.14 },
      { w: 'triangle', f: 392, dt: 0.36, h: 0.3, d: 0.9, v: 0.1 },
      { f: 2093, fm: 2, mi: 1, dt: 0.36, d: 0.9, v: 0.04 }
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
let SNDG = {
  'hit': 0.361,
  'crit': 0.348,
  'kill': 0.362,
  'killElite': 0.252,
  'killBoss': 0.272,
  'hurt': 0.289,
  'hurtBig': 0.296,
  'miss': 2.403,
  'dodge': 1.451,
  'block': 0.724,
  'riposte': 0.386,
  'guardFull': 0.26,
  'stun': 2.069,
  'shoot': 0.57,
  'hex': 0.76,
  'explosion': 0.302,
  'fireBlast': 0.274,
  'lowHp': 0.354,
  'bash': 0.404,
  'execute': 0.219,
  'charge': 1.195,
  'stance': 0.227,
  'hook': 0.39,
  'mark': 0.842,
  'shadowstep': 1.586,
  'coin': 1.143,
  'tox': 1.385,
  'snare': 0.473,
  'fireball': 0.324,
  'missile': 1.233,
  'curse': 0.427,
  'manaShield': 0.977,
  'whirl': 1.108,
  'leap': 0.332,
  'battleCry': 0.347,
  'bloodlust': 0.287,
  'raise': 0.697,
  'boneMerge': 0.374,
  'detonate': 0.312,
  'deathMark': 0.406,
  'sic': 1.724,
  'tame': 0.949,
  'sacrifice': 0.261,
  'essence': 0.347,
  'gold': 1.208,
  'pickup': 1.039,
  'relic': 1.581,
  'legendary': 0.779,
  'flask': 0.919,
  'heal': 0.251,
  'chest': 0.927,
  'stairs': 0.829,
  'levelUp': 0.819,
  'unlock': 1.194,
  'boss': 0.375,
  'trap': 0.389,
  'secret': 0.308,
  'buy': 0.885,
  'freed': 0.492,
  'death': 0.485,
  'victory': 0.922,
  'footstep': 0.759,
  'click': 1.522,
  'open': 1.533,
  'close': 1.9,
  'select': 0.879,
  'denied': 0.533
};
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
  if (!(o && o.force) && ms - (sfxLast[name] || -1e9) < (r.cd == null ? 40 : r.cd)) return false;
  while (sfxEnds.length && sfxEnds[0] < ct) sfxEnds.shift();
  if (sfxEnds.length >= SFXMAX) return false;
  sfxLast[name] = ms;
  const end = sfxVoice(AC, AUD, name, ct + Math.max(0, (o && o.at) || 0) + 0.005, o);
  sfxEnds.push(end);
  sfxEnds.sort((a, b) => a - b);
  return true;
}
