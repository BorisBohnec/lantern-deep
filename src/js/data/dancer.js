/* ---------- the Dancer (12.6) ----------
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
    pas: 'Rhythm: while a foe is near, the 4 tiles beside you light up. Step on one to get its note, up to 5. Each hit plays your oldest note: red deals +50% damage, gold gives extra gold for a kill, green poisons, burns or curses the foe, blue blocks half of the next blow. A note you hold also gives +10% damage, +8% critical chance, +4% dodge or +1 defense.',
    pasx: 'A note past 5 replaces the oldest. Waiting loses the oldest note, and so does each turn with no awake foe within 4 tiles. At levels 5, 9, 15 and 21 you upgrade one of 2 notes.'
  }
});
/* The kinds of note. v: what one gives while she holds it, say: that in words. up: its upgrade (P.tuned holds the kinds she
   has upgraded). does: what a hit that plays it does, r once it is upgraded. pow: how strong that is, before and after the
   upgrade: red the extra damage, gold how many times the gold, green the turns, blue the part of the blow it blocks. */
const STEPS = {
  red: {
    n: 'Red note',
    v: 0.1,
    c: '#ff4d5e',
    ic: 's_atk',
    t: 'red',
    say: n => `+${10 * n}% damage`,
    pow: [0.5, 0.75],
    does: r => `+${r ? 75 : 50}% damage${r ? ', and half of it to every other foe around you' : ''}`,
    up: { n: 'Wide red', d: '+75% damage instead of +50%, and half of the hit goes to every other foe around you.' }
  },
  gold: {
    n: 'Gold note',
    v: 0.08,
    c: '#ffc83d',
    ic: 's_gold',
    t: 'gold',
    say: n => `+${8 * n}% critical chance`,
    pow: [1, 2],
    does: r => `a kill gives ${r ? 'twice the ' : ''}extra gold${r ? ' and 2 random notes' : ''}`,
    up: { n: 'Ovation', d: 'A kill gives twice the extra gold, and 2 random notes.' }
  },
  green: {
    n: 'Green note',
    v: 0.04,
    c: '#3fd67c',
    ic: 't_poison',
    t: 'green',
    say: n => `+${4 * n}% dodge`,
    pow: [3, 5],
    does: r => (r ? '2 of poison, fire and curse for 5 turns' : 'poison, fire or a curse for 3 turns'),
    up: { n: 'Double dose', d: '2 different ailments instead of 1, for 5 turns instead of 3.' }
  },
  blue: {
    n: 'Blue note',
    v: 1,
    c: '#4c9dff',
    ic: 's_def',
    t: 'blue',
    say: n => `+${n} defense`,
    pow: [0.5, 0.75],
    does: r => `blocks ${r ? '75%' : 'half'} of the next blow${r ? ' and stuns the attacker' : ''}`,
    up: { n: 'Cold shoulder', d: 'Blocks 75% of the blow instead of 50%, and stuns the attacker for 1 turn.' }
  }
};
/* She upgrades one note at each of these levels, picked from 2. TUNE_LATE: slow runs get what they miss on these floors, [floor, how many], so
   that 2 are there for the boss of floor 6 and all four for the King. */
const TUNE_AT = [5, 9, 15, 21];
const TUNE_LATE = [
  [6, 2],
  [9, 4]
];
const STEPK = Object.keys(STEPS);
// How near a foe has to be.
const STEPR = 4;
Object.assign(ABIL, {
  slip: {
    n: 'Slip',
    d: 'Slip through a foe on any of your 8 sides to the tile behind it, and hit it for 1.0x damage. Gives 2 random notes. (does not take a turn)',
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
    d: 'Use up all your notes. Hit every foe around you for 0.5x damage per note.',
    cd: 6,
    tg: 'none'
  },
  sweep: {
    n: 'Flourish',
    d: 'Dance up to 4 tiles in a straight line and cut every foe beside your path for 1.0x damage. Each cut plays your oldest note.',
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
      d: 'Slip goes on through a foe around where you land, up to 3 dashes: 1.0x, 1.5x, then 2.0x damage. With several foes you choose.'
    },
    {
      id: 'harmony',
      n: 'Harmony',
      tag: 'Planner',
      d: 'If your 2 oldest notes have the same colour, a hit plays both for twice the effect. Slip gives 2 notes of the same colour.'
    }
  ]
});
Object.assign(SUBAB, {
  acrobat: {
    slip: {
      d: 'Slip through a foe on any of your 8 sides for 1.0x damage. Go on through a foe around where you land for 1.5x, then one more for 2.0x. With several foes you choose. Gives 2 random notes. (does not take a turn)',
      x: 'Each foe only once, and there has to be a free tile behind it.'
    }
  },
  harmony: {
    slip: {
      d: 'Slip through a foe on any of your 8 sides to the tile behind it, and hit it for 1.0x damage. Gives 2 notes of the same colour. (does not take a turn)'
    }
  }
});
Object.assign(SUBPERK, { acrobat: 'fourth', harmony: 'triad' });
PERKS.push(
  { id: 'leadin', cls: 'dancer', ab: 'slip', n: 'Lead in', d: 'After Slip, your next hit plays its note without using it up.', max: 1 },
  { id: 'request', cls: 'dancer', ab: 'swap', n: 'By request', d: 'Each foe that hits your partner gives you 1 random note.', max: 1 },
  { id: 'curtain', cls: 'dancer', ab: 'finale', n: 'Curtain call', d: 'Grand finale with 5 notes stuns every foe it hits for 1 turn.', max: 1 },
  { id: 'replay', cls: 'dancer', ab: 'sweep', n: 'Replay', d: 'Each foe Flourish kills gives you its note back.', max: 1 },
  { id: 'fourth', cls: 'dancer', sub: 'acrobat', ab: 'slip', n: 'Fourth leap', d: 'Slip can dash a 4th time, for 2.5x damage.', max: 1 },
  { id: 'triad', cls: 'dancer', sub: 'harmony', n: 'Triad', d: '3 notes of the same colour in a row play together for three times the effect.', max: 1 }
);
// Her drawn look (dancer-art.js), for while the cubes load and where they cannot be shown. Moves end when they do in cubes.
SPR.dancer = SPR.rogue;
HART.dancer = {
  ...DANCER_ART,
  T: {
    attack: [30, 60, 150, 270, 350, 430],
    slip: [30, 60, 200, 290, 360, 430],
    swap: [30, 70, 180, 270, 370, 470],
    finale: [40, 90, 250, 400, 520, 700],
    sweep: [30, 60, 200, 330, 410, 520]
  }
};
