/* ---------- two trial heroes, not part of the game yet: the Dancer and the Weaver ----------
   Data and borrowed looks only (the Rogue's and the Mage's figures in other colours). Rules: player/trial.js. */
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
    flex: ['swap', 'finale', 'tango'],
    pas: 'Rhythm: each step while an awake foe can see you gives 1 beat, up to 5. Each beat gives +15% damage and +2% dodge. A hit uses up 2 beats, and standing still loses them all.',
    pasx: 'Foes never lunge after you when you step away. With no awake foe in sight you lose 1 beat a turn.'
  },
  weaver: {
    n: 'Weaver',
    hp: 30,
    atk: 4,
    def: 2,
    crit: 0.03,
    dodge: 0.03,
    luck: 4,
    vis: 7,
    abs: ['thread', 'yank'],
    sig: 'thread',
    flex: ['yank', 'needle', 'cocoon'],
    pas: 'Red thread ties foes together: each tied foe takes half of the damage the others take. You can tie 3 foes, and your melee hits tie the foe you hit.',
    pasx: 'It counts for all damage they take: burning, traps and bombs too. Tying one more foe lets go of the one tied first.'
  }
});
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
  tango: {
    n: 'Tango',
    d: 'Grab a foe next to you for 3 turns. It cannot act, and each step you take drags it along and deals 0.5x damage to it.',
    x: 'It always ends up on the tile you just left. Bosses and rooted foes cannot be grabbed.',
    cd: 8,
    tg: 'foe',
    r: 1
  },
  thread: {
    n: 'Red thread',
    d: 'Tie a foe within 5 tiles and the 2 foes nearest to it. (does not take a turn)',
    x: 'The other two must be in sight and within 4 tiles of the first. They stay tied until they die.',
    cd: 6,
    tg: 'foe',
    r: 5,
    free: 1
  },
  yank: {
    n: 'Yank',
    d: 'Pick a spot within 6 tiles. All tied foes are dragged up to 4 tiles toward it. Crashing into a foe or a wall deals 0.8x damage, to both foes.',
    x: 'Lava on the way burns them badly, and traps go off. Bosses and rooted foes do not move, but others can crash into them.',
    cd: 6,
    tg: 'area',
    r: 6,
    ar: 0
  },
  needle: {
    n: 'Needle',
    d: 'Throw a needle 6 tiles in a line. It goes through every foe for 1.0x damage and ties them.',
    cd: 5,
    tg: 'line',
    r: 6
  },
  cocoon: {
    n: 'Cocoon',
    d: 'Wrap a foe within 5 tiles for 3 turns. It cannot act, and the other tied foes take all the damage it takes instead of half.',
    x: 'It is tied too. Bosses cannot be wrapped.',
    cd: 9,
    tg: 'foe',
    r: 5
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
  ],
  weaver: [
    {
      id: 'web',
      n: 'Web',
      tag: 'Crowds',
      d: 'You can tie 5 foes instead of 3, and Red thread ties up to 5 at once.'
    },
    {
      id: 'heart',
      n: 'Heartstring',
      tag: 'Single target',
      d: 'Red thread ties one foe to yourself. It takes double the damage that enemy blows deal to you.',
      x: 'Your melee hits still tie other foes to it.'
    }
  ]
});
Object.assign(SUBAB, {
  acrobat: {
    slip: {
      d: 'Slip through up to 3 foes in a row to the tile behind them, and hit each for 1.0x damage. Gives 2 beats. A kill readies it at once. (does not take a turn)',
      x: 'There has to be a free tile behind the last foe.'
    }
  },
  web: {
    thread: { d: 'Tie a foe within 5 tiles and the 4 foes nearest to it. (does not take a turn)' }
  },
  heart: {
    thread: {
      n: 'Heartstring',
      d: 'Tie a foe within 5 tiles to yourself until it dies. It takes double the damage that enemy blows deal to you. (does not take a turn)',
      x: 'Only one foe at a time. It counts as tied to the others too.'
    }
  }
});
Object.assign(SUBPERK, { acrobat: 'flow', star: 'spotlight', web: 'barbs', heart: 'scar' });
PERKS.push(
  { id: 'encore', cls: 'dancer', n: 'Encore', d: 'Each kill gives 2 beats.', max: 1 },
  { id: 'fullhouse', cls: 'dancer', n: 'Full house', d: 'While 3 or more foes watch you, each step gives 2 beats.', max: 1 },
  { id: 'grace', cls: 'dancer', n: 'Grace', d: 'Each beat gives 2% more dodge per rank.', max: 2 },
  { id: 'dizzy', cls: 'dancer', ab: 'slip', n: 'Dizzy', d: 'Foes you slip through are stunned for 1 turn.', max: 1 },
  { id: 'cutin', cls: 'dancer', ab: 'swap', n: 'Cut in', d: 'Change partners reaches 6 tiles and stuns the foe for 1 turn.', max: 1 },
  { id: 'bow', cls: 'dancer', ab: 'finale', n: 'Take a bow', d: 'Grand finale leaves you 2 beats.', max: 1 },
  { id: 'lead', cls: 'dancer', ab: 'tango', n: 'Lead', d: 'Tango lasts 5 turns instead of 3.', max: 1 },
  { id: 'flow', cls: 'dancer', sub: 'acrobat', ab: 'slip', n: 'Flow', d: 'Slip recharges 2 turns faster.', max: 1 },
  { id: 'spotlight', cls: 'dancer', sub: 'star', n: 'Spotlight', d: '+25% critical chance while you have 6 or more beats.', max: 1 },
  { id: 'tight', cls: 'weaver', n: 'Tight knots', d: 'Tied foes take 10% more of the damage the others take, per rank.', max: 2 },
  { id: 'grief', cls: 'weaver', n: 'Heartbreak', d: 'When a tied foe dies, the others are stunned for 1 turn.', max: 1 },
  { id: 'spindle', cls: 'weaver', n: 'Spindle', d: 'You deal 8% more damage for every tied foe.', max: 1 },
  { id: 'hardpull', cls: 'weaver', ab: 'yank', n: 'Hard pull', d: 'Yank drags foes up to 6 tiles, and crashes deal 1.2x damage.', max: 1 },
  { id: 'eye', cls: 'weaver', ab: 'needle', n: 'Sharp eye', d: 'Needle deals 1.5x damage.', max: 1 },
  { id: 'silk', cls: 'weaver', ab: 'cocoon', n: 'Thick silk', d: 'Cocoon lasts 4 turns and recharges 2 turns faster.', max: 1 },
  { id: 'barbs', cls: 'weaver', sub: 'web', ab: 'thread', n: 'Barbed web', d: 'Red thread hits every foe it ties for 0.5x damage.', max: 1 },
  { id: 'scar', cls: 'weaver', sub: 'heart', ab: 'thread', n: 'Shared scars', d: 'Your bound foe takes triple the damage dealt to you instead of double.', max: 1 }
);
// Which figure each one borrows, its new colours, and which of its moves stand for the abilities.
const TRIAL = {
  dancer: {
    of: 'rogue',
    pal: { t: '#d63a5e', c: '#8f1f45', a: '#5a2140', f: '#e59a6a', b: '#6b2a48', B: '#a8485f', E: '#7be0c8' },
    fx: { v: 'q', x: 'r', G: 'Q', w: 'w' },
    moves: { attack: 'attack', crit: 'crit', dodge: 'dodge', slip: 'step', swap: 'step', finale: 'crit', tango: 'mark' }
  },
  weaver: {
    of: 'pyro',
    pal: { r: '#59497d', q: '#7a68a8', R: '#392f55', O: '#a0243a', o: '#e5414f', y: '#d8cfe6', Y: '#efe9f7' },
    fx: { v: 'q', x: 'r', p: 'q', V: 'Q', G: 'Q', y: 'q', o: 'r', O: 'R' },
    moves: {
      attack: 'attack',
      crit: 'crit',
      dodge: 'dodge',
      thread: 'curse',
      yank: 'mshield',
      needle: 'missile',
      cocoon: 'curse'
    }
  }
};
for (const k in TRIAL) {
  const T = TRIAL[k],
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
function trialModels() {
  const M = window.CUBE_MODELS;
  if (!M || M.dancer) return;
  for (const k in TRIAL) {
    const T = TRIAL[k],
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
