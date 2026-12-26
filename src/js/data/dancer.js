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
    pas: 'Rhythm: while a foe is near, the 4 tiles beside you light up: red +10% damage, gold +8% critical chance, green +4% dodge, blue +1 defense. Step on one to get its buff. You hold up to 5, and a new one replaces the oldest.',
    pasx: 'The tiles change after every step. With no awake foe within 4 tiles you lose your oldest buff each turn. Foes never lunge after you.'
  }
});
// The kinds of buff: how much one gives, its colour, picture and words.
const STEPS = {
  dmg: { v: 0.1, c: '#ff4d5e', ic: 's_atk', t: 'damage', say: n => `+${10 * n}% damage` },
  crit: { v: 0.08, c: '#ffc83d', ic: 's_crit', t: 'critical', say: n => `+${8 * n}% critical chance` },
  dodge: { v: 0.04, c: '#3fd67c', ic: 's_dodge', t: 'dodge', say: n => `+${(4 + 2 * (P.perks.grace | 0)) * n}% dodge` },
  def: { v: 1, c: '#4c9dff', ic: 's_def', t: 'defense', say: n => `+${n} defense` }
};
const STEPK = Object.keys(STEPS);
// How near a foe has to be.
const STEPR = 4;
Object.assign(ABIL, {
  slip: {
    n: 'Slip',
    d: 'Slip through a foe next to you to the tile behind it, and hit it for 0.75x damage. Gives 2 random buffs. (does not take a turn)',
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
    d: 'Use up all your buffs. Hit every foe around you for 0.4x damage per buff.',
    cd: 6,
    tg: 'none'
  },
  sweep: {
    n: 'Flourish',
    d: 'Dance up to 4 tiles in a straight line and cut every foe beside your path for 0.8x damage. Each one cut gives 1 random buff.',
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
      d: 'You can hold 8 buffs instead of 5, but each enemy blow that hurts you takes the oldest.'
    }
  ]
});
Object.assign(SUBAB, {
  acrobat: {
    slip: {
      d: 'Slip through up to 3 foes in a row to the tile behind them, and hit each for 1.0x damage. Gives 2 random buffs. A kill readies it at once. (does not take a turn)',
      x: 'There has to be a free tile behind the last foe.'
    }
  }
});
Object.assign(SUBPERK, { acrobat: 'flow', star: 'spotlight' });
PERKS.push(
  { id: 'encore', cls: 'dancer', n: 'Encore', d: 'Each kill gives 2 random buffs.', max: 1 },
  { id: 'fullhouse', cls: 'dancer', n: 'Full house', d: 'While 3 or more foes are near, each lit tile gives its buff twice.', max: 1 },
  { id: 'grace', cls: 'dancer', n: 'Grace', d: 'Each dodge buff gives 2% more dodge per rank.', max: 2 },
  { id: 'dizzy', cls: 'dancer', ab: 'slip', n: 'Dizzy', d: 'Foes you slip through are stunned for 1 turn.', max: 1 },
  { id: 'cutin', cls: 'dancer', ab: 'swap', n: 'Cut in', d: 'Change partners reaches 6 tiles and stuns the foe for 1 turn.', max: 1 },
  { id: 'bow', cls: 'dancer', ab: 'finale', n: 'Take a bow', d: 'Grand finale leaves you your 2 newest buffs.', max: 1 },
  { id: 'wide', cls: 'dancer', ab: 'sweep', n: 'Whole stage', d: 'Flourish reaches 6 tiles and cuts for 1.1x damage.', max: 1 },
  { id: 'flow', cls: 'dancer', sub: 'acrobat', ab: 'slip', n: 'Flow', d: 'Slip recharges 2 turns faster.', max: 1 },
  { id: 'spotlight', cls: 'dancer', sub: 'star', n: 'Spotlight', d: '+25% critical chance while you have 6 or more buffs.', max: 1 }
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
