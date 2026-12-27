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
    pas: '',
    pasx: 'A note past 5 replaces the oldest. Waiting loses the oldest note, and so does each turn with no awake foe within 4 tiles. At level 2 and every 4th level after it you upgrade one of your notes.'
  }
});
/* The kinds of note. v: what one gives while she holds it, say: that in words. up: its two upgrades (P.tuned holds how many
   she has). does: what a hit that plays it does, at rank r. */
const STEPS = {
  red: {
    n: 'Red note',
    v: 0.1,
    c: '#ff4d5e',
    ic: 's_atk',
    t: 'red',
    say: n => `+${10 * n}% damage`,
    does: r => `+${r > 1 ? 100 : 50}% damage${r ? ', and half of it to every other foe around you' : ''}`,
    up: [
      { n: 'Wide red', d: 'The hit also deals half its damage to every other foe around you.' },
      { n: 'Deep red', d: 'The hit deals +100% damage instead of +50%.' }
    ]
  },
  gold: {
    n: 'Gold note',
    v: 0.08,
    c: '#ffc83d',
    ic: 's_gold',
    t: 'gold',
    say: n => `+${8 * n}% critical chance`,
    does: r => `${r > 1 ? '+10% damage for each 50 gold you carry, and ' : ''}a kill gives extra gold${r ? ' and 2 random notes' : ''}`,
    up: [
      { n: 'Ovation', d: 'A kill with it also gives 2 random notes.' },
      { n: 'Golden touch', d: 'The hit deals +10% damage for each 50 gold you carry, up to +50%. It costs no gold.' }
    ]
  },
  green: {
    n: 'Green note',
    v: 0.04,
    c: '#3fd67c',
    ic: 't_poison',
    t: 'green',
    say: n => `+${4 * n}% dodge`,
    does: r => `${r ? '2 of poison, fire and curse' : 'poison, fire or a curse'} for 3 turns${r > 1 ? ', also on foes next to it' : ''}`,
    up: [
      { n: 'Double dose', d: 'The hit puts 2 different ailments on the foe instead of 1.' },
      { n: 'Outbreak', d: 'Foes next to the one you hit get the same ailments.' }
    ]
  },
  blue: {
    n: 'Blue note',
    v: 1,
    c: '#4c9dff',
    ic: 's_def',
    t: 'blue',
    say: n => `+${n} defense`,
    does: r => `blocks ${r > 1 ? 'all' : 'half'} of the next blow${r ? ' and stuns the attacker' : ''}`,
    up: [
      { n: 'Cold shoulder', d: 'The foe whose blow you block is stunned for 1 turn.' },
      { n: 'Closed door', d: 'It blocks the next blow completely.' }
    ]
  }
};
// She upgrades one note at level 2 and every 4th level after it, so all four can have both by level 30.
const TUNE1 = 2,
  TUNE_EVERY = 4;
// Being tried out: whether a note also gives a little while she holds it (the test copy has a switch).
let held = true;
function setHeld(on) {
  held = !!on;
  CLASSES.dancer.pas =
    'Rhythm: while a foe is near, the 4 tiles beside you light up. Step on one to get its note, up to 5. Each hit plays your oldest note: red deals +50% damage, gold gives extra gold for a kill, green poisons, burns or curses the foe, blue blocks half of the next blow.' +
    (held ? ' A note you hold also gives +10% damage, +8% critical chance, +4% dodge or +1 defense.' : '');
  LS.set('ld_held', held);
}
const STEPK = Object.keys(STEPS);
// How near a foe has to be.
const STEPR = 4;
Object.assign(ABIL, {
  slip: {
    n: 'Slip',
    d: 'Slip through a foe next to you to the tile behind it, and hit it for 1.0x damage. Gives 2 random notes. (does not take a turn)',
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
      d: 'Slip goes on through a foe next to where you land, up to 3 dashes: 1.0x, 1.5x, then 2.0x damage. With several foes you choose.'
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
      d: 'Slip through a foe next to you for 1.0x damage. Go on through a foe next to where you land for 1.5x, then one more for 2.0x. With several foes you choose. Gives 2 random notes. (does not take a turn)',
      x: 'Each foe only once, and there has to be a free tile behind it.'
    }
  },
  harmony: {
    slip: {
      d: 'Slip through a foe next to you to the tile behind it, and hit it for 1.0x damage. Gives 2 notes of the same colour. (does not take a turn)'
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
// The drawn look (without the cubes) has no pictures of her: she borrows the Rogue's there.
SPR.dancer = SPR.rogue;
if (HART.rogue) {
  const { anims, T } = HART.rogue;
  HART.dancer = {
    ...HART.rogue,
    anims: { ...anims, slip: anims.step, swap: anims.step, finale: anims.crit, sweep: anims.attack },
    T: { ...T, swap: [30, 70, 180, 270, 370, 470], finale: [40, 90, 250, 400, 520, 700], sweep: [30, 60, 200, 330, 410, 520] }
  };
}
