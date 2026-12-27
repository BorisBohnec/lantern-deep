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
    pasx: 'A note past 5 replaces the oldest. Waiting loses the oldest note, and so does each turn with no awake foe within 4 tiles.'
  }
});
// The kinds of note. v: what one gives while she holds it, say: that in words. hit: the word over a foe hit by n of
// them together. next: what it does to the next hit.
const STEPS = {
  dmg: { v: 0.1, c: '#ff4d5e', ic: 's_atk', t: 'damage', say: n => `+${10 * n}% damage`, hit: n => `+${50 * n}%`, next: '+50% damage' },
  crit: { v: 0.08, c: '#ffc83d', ic: 's_crit', t: 'critical', say: n => `+${8 * n}% critical chance`, hit: n => 'critical' + '!'.repeat(n - 1), next: 'a sure critical' },
  dodge: { v: 0.04, c: '#3fd67c', ic: 's_dodge', t: 'dodge', say: n => `+${4 * n}% dodge`, hit: n => 'light feet' + '!'.repeat(n - 1), next: 'you dodge the next attack' },
  def: { v: 1, c: '#4c9dff', ic: 's_def', t: 'defense', say: n => `+${n} defense`, hit: n => (n > 1 ? 'full guard' : 'guard'), next: 'it blocks half of the next blow' }
};
// Being tried out: whether a note also gives a little while she holds it (the test copy has a switch).
let held = true;
function setHeld(on) {
  held = !!on;
  CLASSES.dancer.pas =
    'Rhythm: while a foe is near, the 4 tiles beside you light up. Step on one to get its note, up to 5. Each hit plays your oldest note: red +50% damage, gold a sure critical, green dodges the next attack, blue blocks half of the next blow.' +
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
  { id: 'splash', cls: 'dancer', n: 'Wide red', d: 'A hit that plays a red note also deals half its damage to every other foe around you.', max: 1 },
  { id: 'ovation', cls: 'dancer', n: 'Ovation', d: 'A kill with a gold note gives 2 random notes.', max: 1 },
  { id: 'answer', cls: 'dancer', n: 'Answer', d: 'When a green note dodges a foe next to you, you hit it back for 1.0x damage.', max: 1 },
  { id: 'chill', cls: 'dancer', n: 'Cold shoulder', d: 'When a blue note blocks a blow, the attacker is stunned for 1 turn.', max: 1 },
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
