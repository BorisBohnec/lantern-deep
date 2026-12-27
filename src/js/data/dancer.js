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
    pas: 'Rhythm: while a foe is near, the 4 tiles beside you light up. Step on one to get its note, up to 5. Each hit uses your oldest note.',
    pasx: 'Waiting loses a note, and so does a turn with no foe near.'
  }
});
/* The kinds of note. v: what one gives while she holds it, say: that in words. up: its upgrade (P.tuned holds the kinds she
   has upgraded). hit: what a hit that plays it does, in short, does: the same in words for the panel, r once it is upgraded,
   e how many times the effect (noteForce). pow: how strong that is, before and after the upgrade: red and gold the extra
   damage, green the turns, blue the part of the blow it blocks. Each has its moment (12.8): red counts twice on a foe above
   half health, gold only hurts more below 40%, green lasts 2 turns longer on a foe without an ailment, and a blue one
   that blocks a boss or an elite gives a note. */
const notePct = v => Math.round(100 * v) + '%';
const STEPS = {
  red: {
    n: 'Red note',
    hit: '+20% damage, +60% on a foe above half health',
    v: 0.07,
    c: '#ff4d5e',
    ic: 's_atk',
    t: 'red',
    say: n => `+${7 * n}% damage`,
    pow: [0.2, 0.3],
    does: (r, e) => `+${notePct(STEPS.red.pow[r] * e)} damage, or +${notePct(3 * STEPS.red.pow[r] * e)} on a foe above half health${r ? ', and half of the hit goes to every other foe around you' : ''}`,
    up: { n: 'Wide red', d: '+30% damage instead of +20%, or +90% on a foe above half health. Half of the hit goes to every other foe around you.' }
  },
  gold: {
    n: 'Gold note',
    hit: '+100% damage on a foe below 40% health, a kill gives gold',
    v: 0.08,
    c: '#ffc83d',
    ic: 's_gold',
    t: 'gold',
    say: n => `+${8 * n}% crit`,
    pow: [1, 1.5],
    does: (r, e) => `+${notePct(STEPS.gold.pow[r] * e)} damage on a foe below 40% health, and a kill gives extra gold${r ? ' and 2 random notes' : ''}`,
    up: { n: 'Ovation', d: '+150% damage instead of +100% on a foe below 40% health. A kill gives twice the extra gold, and 2 random notes.' }
  },
  green: {
    n: 'Green note',
    hit: 'Poison, fire or a curse, longer on a foe that has none',
    v: 0.04,
    c: '#3fd67c',
    ic: 't_poison',
    t: 'green',
    say: n => `+${4 * n}% dodge`,
    pow: [3, 5],
    does: (r, e) => {
      const n = ailN(r, e);
      return `${n > 2 ? 'poison, fire and a curse' : n > 1 ? '2 of poison, fire and curse' : 'poison, fire or a curse'} for ${ailT(r, e, 1)} turns, or ${ailT(r, e)} on a foe that has none of them`;
    },
    up: { n: 'Double dose', d: '2 different ailments instead of 1, for 5 turns instead of 3. 2 turns longer on a foe that has none.' }
  },
  blue: {
    n: 'Blue note',
    hit: 'Blocks half of the next blow, and a boss or elite gives you a note',
    v: 1,
    c: '#4c9dff',
    ic: 's_def',
    t: 'blue',
    say: n => `+${n} defense`,
    pow: [0.5, 0.75],
    does: (r, e) => `blocks ${notePct(Math.min(1, STEPS.blue.pow[r] * e))} of the next blow${r ? ' and stuns the attacker' : ''}. Blocking a boss or an elite gives a random note`,
    up: { n: 'Cold shoulder', d: 'Blocks 75% of the blow instead of 50%, and stuns the attacker for 1 turn.' }
  }
};
// A green note played with e times the effect: how many ailments, and for how many turns.
const ailN = (r, e) => (e > 1 ? 3 : e < 1 ? 1 : 1 + r);
const ailT = (r, e, had) => Math.max(1, Math.floor((STEPS.green.pow[r] + (had ? 0 : 2)) * (e > 3 ? 1.6 : e < 1 ? e : 1)));
// Her passive as the start screen and the hero page show it: a line with a coloured dot for each note.
const passHTML = C =>
  C !== CLASSES.dancer
    ? `${C.pas}${C.pasx ? ' ' + C.pasx : ''}`
    : `${C.pas}<span class="notes">${Object.values(STEPS)
        .map(S => `<span style="--c:${S.c}">${S.hit}. <em>Held: ${S.say(1)}</em></span>`)
        .join('')}</span>${C.pasx}`;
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
    d: "Swap places with a foe within 4 tiles. It can't move this turn, and the foes that stood on your 4 sides hit it instead of you.",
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
    d: 'Dance up to 4 tiles in a straight line, right through foes, and cut each one you pass through for 0.75x damage. Each of those cuts plays your oldest note.',
    x: 'You need a free tile to stop on. Traps on the way do not go off, only one you stop on.',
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
      d: 'Slip goes on through a foe around where you land, up to 3 dashes: 1.0x, 1.25x, then 1.5x damage. With several foes you choose.'
    },
    {
      id: 'harmony',
      n: 'Harmony',
      tag: 'Planner',
      d: 'You hold up to 6 notes. 2 of the same colour in a row play together for 3 times the effect. A note without a pair has only half its effect, and is lost first. Slip gives 2 notes of the same colour.'
    }
  ]
});
Object.assign(SUBAB, {
  acrobat: {
    slip: {
      d: 'Slip through a foe on any of your 8 sides for 1.0x damage. Go on through a foe around where you land for 1.25x, then one more for 1.5x. With several foes you choose. Gives 2 random notes. (does not take a turn)',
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
  { id: 'curtain', cls: 'dancer', ab: 'finale', n: 'Curtain call', d: 'Grand finale with 5 or more notes stuns every foe it hits for 1 turn.', max: 1 },
  { id: 'replay', cls: 'dancer', ab: 'sweep', n: 'Wide skirt', d: 'Flourish also cuts every foe beside your path.', max: 1 },
  { id: 'fourth', cls: 'dancer', sub: 'acrobat', ab: 'slip', n: 'Long leap', d: 'Your dashes reach foes up to 2 tiles away.', max: 1 },
  { id: 'triad', cls: 'dancer', sub: 'harmony', n: 'Triad', d: '3 notes of the same colour in a row play together for 5 times the effect.', max: 1 }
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
