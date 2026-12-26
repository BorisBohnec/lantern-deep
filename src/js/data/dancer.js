/* ---------- the Dancer: a trial hero, in no released version yet ----------
   Her figures, paths, abilities and perks. Rules: player/dancer.js. */
Object.assign(CLASSES, {
  dancer: {
    n: 'Dancer',
    hp: 28,
    atk: 4,
    def: 2,
    crit: 0.05,
    dodge: 0.05,
    luck: 5,
    vis: 7,
    abs: ['slip', 'swap'],
    sig: 'slip',
    flex: ['swap', 'finale', 'sweep'],
    pas: ' Each beat gives +15% damage and +2% dodge. A hit uses up 2 beats, and standing still loses them all.',
    pasx: 'Foes never lunge after you when you step away. With no awake foe in sight you lose 1 beat a turn.'
  }
});
/* How a step earns a beat, being tried out (the test copy has a switch): 'any' step, a 'turn' (a step in a new direction,
   not straight back), or a 'mark' that lights up beside her. */
const BEAT_BY = {
  any: 'Rhythm: each step while an awake foe can see you gives 1 beat, up to 5.',
  turn: 'Rhythm: each step in a new direction while an awake foe can see you gives 1 beat, up to 5. Going straight on or straight back gives none.',
  mark: 'Rhythm: while an awake foe can see you, a tile next to you lights up. Step on it for 2 beats, up to 5.'
};
const RHYTHM = CLASSES.dancer.pas;
let beatBy = 'turn';
function setBeatBy(k) {
  beatBy = BEAT_BY[k] ? k : 'turn';
  CLASSES.dancer.pas = BEAT_BY[beatBy] + RHYTHM;
  LS.set('ld_beatby', beatBy);
}
Object.assign(ABIL, {
  slip: {
    n: 'Slip',
    d: 'Slip through a foe next to you to the tile behind it, and hit it for 0.75x damage. Gives 2 beats. (does not take a turn)',
    x: 'There has to be a free tile behind the foe.',
    cd: 5,
    tg: 'foe',
    r: 1,
    free: 1
  },
  swap: {
    n: 'Change partners',
    d: 'Swap places with a foe within 4 tiles. The foes that stood on your 4 sides hit it instead of you.',
    x: 'Those foes lose their turn. Bosses and rooted foes cannot be swapped.',
    cd: 7,
    tg: 'foe',
    r: 4
  },
  finale: {
    n: 'Grand finale',
    d: 'Use up all your beats. Hit every foe around you for 0.4x damage per beat.',
    cd: 6,
    tg: 'none'
  },
  sweep: {
    n: 'Flourish',
    d: 'Dance up to 4 tiles in a straight line and cut every foe beside your path for 0.8x damage. Each one cut gives 1 beat.',
    x: 'The path must be free of foes. Traps on the way do not go off, only one you stop on.',
    cd: 6,
    tg: 'line',
    r: 4
  }
});
Object.assign(SUBS, {
  dancer: [
    {
      id: 'acrobat',
      n: 'Acrobat',
      tag: 'Mobile',
      d: 'Slip goes through up to 3 foes in a row and hits each for 1.0x damage. A kill readies it at once.'
    },
    {
      id: 'star',
      n: 'Star',
      tag: 'Gambler',
      d: 'You can hold 8 beats instead of 5, but each enemy blow that hurts you costs 1.'
    }
  ]
});
Object.assign(SUBAB, {
  acrobat: {
    slip: {
      d: 'Slip through up to 3 foes in a row to the tile behind them, and hit each for 1.0x damage. Gives 2 beats. A kill readies it at once. (does not take a turn)',
      x: 'There has to be a free tile behind the last foe.'
    }
  }
});
Object.assign(SUBPERK, { acrobat: 'flow', star: 'spotlight' });
PERKS.push(
  { id: 'encore', cls: 'dancer', n: 'Encore', d: 'Each kill gives 2 beats.', max: 1 },
  { id: 'fullhouse', cls: 'dancer', n: 'Full house', d: 'While 3 or more foes watch you, each step gives 2 beats.', max: 1 },
  { id: 'grace', cls: 'dancer', n: 'Grace', d: 'Each beat gives 2% more dodge per rank.', max: 2 },
  { id: 'dizzy', cls: 'dancer', ab: 'slip', n: 'Dizzy', d: 'Foes you slip through are stunned for 1 turn.', max: 1 },
  { id: 'cutin', cls: 'dancer', ab: 'swap', n: 'Cut in', d: 'Change partners reaches 6 tiles and stuns the foe for 1 turn.', max: 1 },
  { id: 'bow', cls: 'dancer', ab: 'finale', n: 'Take a bow', d: 'Grand finale leaves you 2 beats.', max: 1 },
  { id: 'wide', cls: 'dancer', ab: 'sweep', n: 'Whole stage', d: 'Flourish reaches 6 tiles and cuts for 1.1x damage.', max: 1 },
  { id: 'flow', cls: 'dancer', sub: 'acrobat', ab: 'slip', n: 'Flow', d: 'Slip recharges 2 turns faster.', max: 1 },
  { id: 'spotlight', cls: 'dancer', sub: 'star', n: 'Spotlight', d: '+25% critical chance while you have 6 or more beats.', max: 1 }
);
// Which figure each one borrows, its new colours, and which of its moves stand for the abilities.
const DANCE_LOOK = {
  dancer: {
    of: 'rogue',
    pal: { t: '#d63a5e', c: '#8f1f45', a: '#5a2140', f: '#e59a6a', b: '#6b2a48', B: '#a8485f', E: '#7be0c8' },
    fx: { v: 'q', x: 'r', G: 'Q', w: 'w' },
    moves: { attack: 'attack', crit: 'crit', dodge: 'dodge', slip: 'step', swap: 'step', finale: 'crit', sweep: 'attack' }
  }
};
for (const k in DANCE_LOOK) {
  const T = DANCE_LOOK[k],
    own = (A, id) => {
      const anims = { ...A.anims },
        S = { ...A.T };
      for (const m in T.moves)
        if (A.anims[T.moves[m]]) {
          anims[m] = A.anims[T.moves[m]];
          if (A.T && A.T[T.moves[m]]) S[m] = A.T[T.moves[m]];
        }
      return { ...A, id, anims, T: S, base: A };
    };
  SPR[k] = SPR[T.of];
  if (HART[T.of]) HART[k] = own(HART[T.of]);
  if (CUBE_ART.figs[T.of + '3d']) HART[k + '3d'] = CUBE_ART.figs[k + '3d'] = own(CUBE_ART.figs[T.of + '3d'], k);
}
// Their models, once the models are there (render/live.js).
function danceModels() {
  const M = window.CUBE_MODELS;
  if (!M || M.dancer) return;
  for (const k in DANCE_LOOK) {
    const T = DANCE_LOOK[k],
      O = M[T.of],
      moves = { ...O.moves },
      dye = c => (Array.isArray(c) ? c.map(q => T.fx[q] || q) : c && c.replace(/./g, q => T.fx[q] || q));
    for (const m in T.moves) {
      const q = O.moves[T.moves[m]];
      moves[m] = q.fx ? { ...q, fx: q.fx.map(f => (f.cols ? { ...f, cols: dye(f.cols) } : f)) } : q;
    }
    M[k] = { ...O, pal: { ...O.pal, ...T.pal }, moves };
  }
}
