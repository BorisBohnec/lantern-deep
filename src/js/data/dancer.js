/* ---------- the Dancer (12.6) ----------
   Her figures, paths, abilities and perks. Rules: player/dancer.js. */
Object.assign(CLASSES, {
  dancer: {
    n: 'Dancer',
    hp: 32,
    atk: 4,
    def: 3,
    crit: 0.05,
    dodge: 0.05,
    luck: 5,
    vis: 7,
    abs: ['slip', 'swap'],
    sig: 'slip',
    flex: ['swap', 'finale', 'sweep'],
    pas: 'Rhythm: while a foe is near, the 4 tiles beside you light up. Step on one to get its note, up to 5. Each hit uses your oldest note.',
    pasx: 'You can wait 1 turn for free, but each more in a row loses a note. So does a turn with no foe near.'
  }
});
/* The kinds of note. up: its upgrade, a perk (n_red and so on, below). hit: what a hit that plays it does, in short, does: the same in words for the panel, r once it is upgraded,
   e how many times the effect (noteForce). pow: how strong that is, before and after the upgrade: red and gold the extra
   damage, green the turns, blue the part of the blow it blocks. Each has its moment (12.9): red counts twice on a foe above
   half health, gold only hurts more below 40%, green lasts 2 turns longer on a foe without an ailment, and a blue one
   that blocks a boss or an elite gives a note. */
const notePct = v => Math.round(100 * v) + '%';
const STEPS = {
  red: {
    n: 'Red note',
    hit: '+30% damage, +90% on a foe above half health',
    c: '#ff4d5e',
    ic: 's_atk',
    t: 'red',
    pow: [0.3, 0.45],
    does: (r, e) => `+${notePct(STEPS.red.pow[r] * e)} damage, or +${notePct(3 * STEPS.red.pow[r] * e)} on a foe above half health${r ? ', and half of the hit goes to every other foe around you' : ''}`,
    up: { n: 'Wide red', d: '+45% damage instead of +30%, or +135% on a foe above half health. Half of the hit goes to every other foe around you.' }
  },
  gold: {
    n: 'Gold note',
    hit: '+150% damage on a foe below 40% health, a kill gives gold',
    c: '#ffc83d',
    ic: 's_gold',
    t: 'gold',
    pow: [1.5, 2],
    does: (r, e) => `+${notePct(STEPS.gold.pow[r] * e)} damage on a foe below 40% health, and a kill gives extra gold${r ? ' and 2 random notes' : ''}`,
    up: { n: 'Ovation', d: '+200% damage instead of +150% on a foe below 40% health. A kill gives twice the extra gold, and 2 random notes.' }
  },
  green: {
    n: 'Green note',
    hit: 'Poison, fire or a curse, longer on a foe that has none',
    c: '#3fd67c',
    ic: 't_poison',
    t: 'green',
    pow: [4, 6],
    does: (r, e) => {
      const n = ailN(r, e);
      return `${n > 2 ? 'poison, fire and a curse' : n > 1 ? '2 of poison, fire and curse' : 'poison, fire or a curse'} for ${ailT(r, e, 1)} turns, or ${ailT(r, e)} on a foe that has none of them`;
    },
    up: { n: 'Double dose', d: '2 different ailments instead of 1, for 6 turns instead of 4. 2 turns longer on a foe that has none.' }
  },
  blue: {
    n: 'Blue note',
    hit: 'Blocks 75% of the next blow, and a boss or elite gives you a note',
    c: '#4c9dff',
    ic: 's_def',
    t: 'blue',
    pow: [0.75, 1],
    does: (r, e) => `blocks ${notePct(Math.min(1, STEPS.blue.pow[r] * e))} of the next blow${r ? ' and stuns the attacker' : ''}. Blocking a boss or an elite gives a random note`,
    up: { n: 'Cold shoulder', d: 'Blocks all of the blow instead of 75%, and stuns the attacker for 1 turn.' }
  }
};
// A green note played with e times the effect: how many ailments, and for how many turns.
const ailN = (r, e) => (e > 1 ? 3 : e < 1 ? 1 : 1 + r);
const ailT = (r, e, had) => Math.max(1, Math.floor((STEPS.green.pow[r] + (had ? 0 : 2)) * (e < 1 ? e : 1)));
// Her passive as the start screen and the hero page show it: a line with a coloured dot for each note.
const passHTML = C =>
  C !== CLASSES.dancer
    ? `${C.pas}${C.pasx ? ' ' + C.pasx : ''}`
    : `${C.pas}<span class="notes">${Object.values(STEPS)
        .map(S => `<span style="--c:${S.c}">${S.hit}.</span>`)
        .join('')}</span>${C.pasx}`;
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
      d: 'Slip goes on through a foe around where you land, up to 3 dashes: 1.0x, 1.5x, then 2.0x damage. With several foes you choose.'
    },
    {
      id: 'harmony',
      n: 'Harmony',
      tag: 'Planner',
      d: 'You hold up to 6 notes. A hit plays 2 of the same colour together for twice the effect, wherever they are. With no pair it plays 1 note for half the effect. Slip gives 2 notes of the same colour.'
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
  { id: 'curtain', cls: 'dancer', ab: 'finale', n: 'Curtain call', d: 'Grand finale with 5 or more notes stuns every foe it hits for 1 turn.', max: 1 },
  { id: 'replay', cls: 'dancer', ab: 'sweep', n: 'Wide skirt', d: 'Flourish also cuts every foe beside your path.', max: 1 },
  { id: 'fourth', cls: 'dancer', sub: 'acrobat', ab: 'slip', n: 'Long leap', d: 'Your dashes reach foes 2 tiles away. From there you land next to the foe, from right beside it you land 2 tiles behind.', max: 1 },
  { id: 'triad', cls: 'dancer', sub: 'harmony', n: 'Refrain', d: 'Playing a pair gives you 1 random note.', max: 1 }
);
// The upgrades of her notes are big perks like any other. A big pick always has one, while any are left (openPerk).
PERKS.push(...STEPK.map(k => ({ id: 'n_' + k, cls: 'dancer', n: STEPS[k].up.n, d: `${STEPS[k].n}: ${STEPS[k].up.d}`, max: 1 })));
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
