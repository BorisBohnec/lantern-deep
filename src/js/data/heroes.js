// crit and dodge are without luck's share, which critP and dodgeP add (LUCK_UP in core/state.js).
const CLASSES = {
  knight: {
    n: 'Knight',
    hp: 32,
    atk: 4,
    def: 2,
    crit: 0.03,
    dodge: 0,
    luck: 3,
    vis: 6,
    abs: ['bash', 'charge'],
    sig: 'bash',
    flex: ['charge', 'stance', 'hook'],
    pas: 'Bulwark: +1 attack for every 2 defense.'
  },
  rogue: {
    n: 'Rogue',
    hp: 26,
    atk: 5,
    def: 1,
    crit: 0.16,
    dodge: 0.12,
    luck: 8,
    vis: 7,
    abs: ['mark', 'step'],
    sig: 'mark',
    flex: ['step', 'coin', 'tox'],
    pas: 'Backstab: your melee hits always crit on foes that are stunned, asleep, poisoned or unaware of you. You always spot traps next to you.',
    pasx: 'The poison crit works once until that poison wears off. Poisoned foes also take 1 + 0.15x your attack for every step they walk.'
  },
  pyro: {
    n: 'Mage',
    hp: 24,
    atk: 4,
    def: 1,
    crit: 0.025,
    dodge: 0.03,
    luck: 4,
    vis: 6,
    abs: ['missile', 'ball'],
    sig: 'missile',
    flex: ['ball', 'curse', 'mshield'],
    sp: 7,
    pas: 'Your spells cost mana. You start with 4, and gain 1 spell power per level.',
    pasx: 'Mana refills on new floors and at fountains, and each elite you slay gives 1 back. At 0 mana, 1 returns every 10 turns.'
  },
  berserker: {
    n: 'Berserker',
    hp: 30,
    atk: 5,
    def: 0,
    crit: 0.04,
    dodge: 0,
    luck: 2,
    vis: 6,
    abs: ['whirl', 'leap'],
    sig: 'whirl',
    flex: ['leap', 'cry', 'blust'],
    pas: 'Rage: every turn you get hurt gives +1 attack, up to +10.',
    pasx: 'Rage starts to fade after 3 turns without a fight.'
  },
  necro: {
    n: 'Necromancer',
    hp: 27,
    atk: 3,
    def: 1,
    crit: 0.04,
    dodge: 0.045,
    luck: 1,
    vis: 6,
    abs: ['raise', 'dmark'],
    sig: 'raise',
    flex: ['dmark', 'deton', 'bonearm'],
    sp: 6,
    pas: 'You raise the dead with bone charges, 4 per floor, and command up to 4 thralls.',
    pasx: 'Each thrall gives you +1 defense, up to +2. A slain thrall heals you for 3. You gain 1 spell power every 2 levels.'
  },
  tamer: {
    n: 'Beast tamer',
    hp: 26,
    atk: 3,
    def: 1,
    crit: 0.02,
    dodge: 0.055,
    luck: 5,
    vis: 6,
    abs: ['tame', 'sic'],
    sig: 'tame',
    flex: ['sic', 'sac', 'spear'],
    pas: 'Tame weakened beasts to fight for you. You deal 1.25x damage to foes next to your companion.',
    pasx: 'Companions attack the foe you hit last. While you have a tame left, a beast you would kill cowers instead, so you can tame it.'
  }
};
const ABIL = {
  bash: {
    n: 'Shield bash',
    d: 'Hit the foes on your 4 sides for 1.5x damage and stun them for 1 turn.',
    x: "It also opens a boss's guard: hits from any side deal full damage until the end of your next turn.",
    cd: 7,
    tg: 'none'
  },
  charge: {
    n: 'Charge',
    d: 'Rush up to 5 tiles in a line. The first foe in your way takes 1.5x damage and is knocked back 1 tile.',
    cd: 8,
    tg: 'line',
    r: 5
  },
  smoke: { n: 'Smoke bomb', d: 'Stun foes within 3 tiles for 2 turns.', cd: 8, tg: 'none' },
  step: {
    n: 'Shadowstep',
    d: 'Teleport to a tile you can see within 3. A melee hit in the same turn always crits. (does not take a turn)',
    x: 'Moving, waiting or anything else that takes a turn loses the crit. A thrown knife can use it too.',
    cd: 11,
    tg: 'tile',
    r: 3
  },
  bolt: {
    n: 'Firebolt',
    d: 'Fire at the nearest foe within 8: 1.2x spell power + 2, burns.',
    x: 'No aiming. Ignores armour. 1 charge.',
    cd: 1,
    tg: 'none',
    r: 8,
    ch: 1,
    charges: 4
  },
  ball: {
    n: 'Fireball',
    d: 'A 5x5 blast within 7 tiles. It deals {dmg} damage and burns foes for 3 turns. It hurts you too. 2 mana.',
    // The number shown for {dmg} in its text.
    dv: () =>
      Math.round(RUN && RUN.active && P ? spP() * (1 + 0.25 * (P.perks.pyromania | 0)) * grim() : CLASSES.pyro.sp),
    x: 'The damage is 1.0x your spell power and ignores armour. Every 3 foes killed by a single cast give 1 mana back. Foes that die to its burning count too.',
    cd: 2,
    tg: 'area',
    r: 7,
    ch: 2,
    ar: 2
  },
  leap: {
    n: 'Leap',
    d: 'Leap next to a foe within 5 tiles and stun it for 1 turn. Deals 1.0x to 2.0x damage, more the lower your health is.',
    x: "You land on a boss's glowing side if it is free. Only there is a boss stunned.",
    cd: 6,
    tg: 'foe',
    r: 5
  },
  whirl: {
    n: 'Whirlwind',
    d: 'Hit every foe around you for 1.0x damage. Costs 3 health and gives 1 rage.',
    x: 'At 3 health or less, it is free.',
    cd: 3,
    tg: 'none'
  },
  raise: {
    n: 'Raise dead',
    d: 'Raise a corpse within 5 tiles as a thrall that fights for you. Stronger foes make stronger thralls. 1 charge.',
    x: 'Aim at an empty tile to send your thralls there, at yourself to call them back, or at a thrall to release it. Over your limit, the oldest falls apart.',
    cd: 1,
    tg: 'corpse',
    r: 5,
    ch: 1
  },
  // Bone armour (9.5): the numbers are in mailOf (world/companions.js).
  bonearm: {
    n: 'Bone armour',
    d: 'Wear one of your undead within 7 tiles as armour. It blocks damage equal to half the health it has left, and gives you a third of its attack.',
    x: 'It lasts until it breaks. It cannot give more than half your own max health and attack. Poison, burning and lava go through it.',
    cd: 8,
    tg: 'ally',
    r: 7
  },
  item_bomb: { n: 'Fire bomb', d: '', cd: 0, tg: 'area', r: 4, ar: 1 },
  item_knives: { n: 'Throwing knives', d: '', cd: 0, tg: 'foe', r: 5 },
  item_net: { n: 'Weighted net', d: '', cd: 0, tg: 'foe', r: 4 },
  sic: {
    n: "Sic 'em",
    d: 'All your companions dash to a foe within 6 tiles and bite it for 1.5x their attack.',
    x: 'Bosses take only half damage from companions.',
    cd: 5,
    tg: 'foe',
    r: 6
  },
  tame: {
    n: 'Tame',
    d: 'Tame a beast next to you that is at 40% health or less. It fights for you. 3 tames per floor.',
    x: 'You can have one companion, and elites cannot be tamed. Use Tame on a fallen companion to revive it at half health, 20% weaker each time.',
    cd: 4,
    tg: 'foe',
    r: 1
  },
  mark: {
    n: 'Mark',
    d: 'Mark a foe within 7 tiles for 4 turns. Your next hit on it deals 1.5x damage. If it dies marked, your other ability is ready again.',
    x: 'Poison also hurts it 1.5x. Summoned foes do not ready your other ability.',
    cd: 8,
    tg: 'foe',
    r: 7
  },
  coin: {
    n: 'Coin shot',
    d: 'Throw gold at a foe within 5 tiles. It ignores armour. On deeper floors it hits harder and costs more.',
    x: 'Costs 8 gold + 3 per floor, and deals your attack + 0.6x that price. Each throw on the same floor costs 5% more. With too little gold, it hits for less.',
    cd: 4,
    tg: 'foe',
    r: 5
  },
  // Its rules are in player/spear.js.
  spear: {
    n: 'Spear throw',
    d: 'Throw your spear 5 tiles in a line. It deals 3.0x damage on the last tile and 0.5x on the way. Without it, your melee hits deal a third less.',
    x: 'Walk over the spear to pick it up, or use this again to send your companion for it. It only recharges once you have it back.',
    cd: 5,
    tg: 'line',
    r: 5
  },
  missile: {
    n: 'Magic missile',
    d: 'Hit a foe within 6 tiles for 0.85x spell power + 2. Ignores armour. 1 mana.',
    cd: 1,
    tg: 'foe',
    r: 6,
    ch: 1
  },
  curse: {
    n: 'Weakening curse',
    d: 'Curse every foe in sight within 4 tiles for 5 turns. They lose their armour, deal less damage and take more. No mana.',
    x: 'They deal 15% less and take 10% more, plus 1% for each spell power. If 2 of them die cursed, you get 1 mana.',
    cd: 12,
    tg: 'none'
  },
  mshield: {
    n: 'Frost step',
    d: 'Blink to a tile you can see within 3. The foes that were around you freeze for 1 turn. No mana.',
    x: 'You get 1 mana if it freezes a foe for the first time. Guardians and the King cannot be frozen.',
    cd: 7,
    tg: 'tile',
    r: 3
  },
  stance: {
    n: 'Brace',
    d: 'Block 50% of enemy damage until your next turn. What you block is added to your next attack.',
    x: 'Does not block traps, lava, poison or burning. At least 1 damage always gets through. Using Brace again cancels the stored damage.',
    cd: 6,
    tg: 'none'
  },
  hook: {
    n: 'Chain hook',
    d: 'Drag a foe within 4 tiles next to you and hit it for 0.75x damage. (does not take a turn)',
    x: 'Bosses and rooted foes cannot be hooked.',
    cd: 6,
    tg: 'foe',
    r: 4
  },
  cry: {
    n: 'Battle cry',
    d: 'Foes within 5 tiles rush you. Each gives 2 rage and heals 3% of your max health. For 8 turns, each foe around you gives +3 defense.',
    x: 'Archers, casters and sleeping foes come too. Each foe can heal you only once.',
    cd: 9,
    tg: 'none'
  },
  blust: {
    n: 'Bloodlust',
    d: 'Costs 2 health. For 8 turns, your next 6 hits heal you for a third of their damage.',
    x: 'Hitting several foes at once uses up one hit for each. You cannot wait until it ends.',
    cd: 11,
    tg: 'none'
  },
  deton: {
    n: 'Detonate',
    d: 'Pick one of your undead within 7 tiles. After your next turn it explodes and hurts everything around it. (does not take a turn)',
    x: 'Deals 0.8x its max health + your spell power and ignores armour. It hurts your other undead too, and you for half.',
    cd: 3,
    tg: 'ally',
    r: 7
  },
  dmark: {
    n: 'Death mark',
    d: 'Mark a foe within 6 tiles for 6 turns. Your undead rush it at double speed and deal 1.2x damage to it.',
    x: 'You do not deal more damage to it yourself.',
    cd: 8,
    tg: 'foe',
    r: 6
  },
  sac: {
    n: 'Sacrifice',
    d: 'Sacrifice a companion next to you for good. You get +3 max health, +1 attack, a gift, and its own ability in place of this one.',
    x: 'Each kind of beast has its own gift and ability, and you cannot tame that kind again this run. To swap abilities later, use Tame twice on a new companion.',
    cd: 4,
    tg: 'pet',
    r: 1
  },
  bait: {
    n: 'Bait',
    d: 'Toss meat within 5: beasts eat it for 3 turns instead of fighting.',
    x: 'Other foes ignore it. A beast that has eaten can be tamed under 60% health.',
    cd: 8,
    tg: 'tile',
    r: 5
  },
  tox: {
    n: 'Toxic vial',
    d: 'Throw a 3x3 poison cloud within 5 tiles. It lasts 4 turns. Your first melee hit on a poisoned foe always crits. 2 vials per floor.',
    x: 'Each turn inside costs a foe 2 + 0.3x your attack, plus poison. It ignores armour and never hurts you.',
    cd: 7,
    tg: 'area',
    r: 5,
    ar: 1
  },
  drain: {
    n: 'Life drain',
    d: 'Hit a foe within 5 for your spell power and heal half.',
    x: 'Ignores armour.',
    cd: 3,
    tg: 'foe',
    r: 5
  }
};
const SUBS = {
  knight: [
    {
      id: 'warden',
      n: 'Warden',
      tag: 'Control',
      d: 'Shield bash hits all 8 tiles around you and stuns for 2 turns.',
      x: 'It also recharges 1 turn faster.'
    },
    {
      id: 'exec',
      n: 'Executioner',
      tag: 'Aggression',
      d: 'Shield bash becomes Execute: 2.5x damage, and foes left at 30% health or less die. It no longer stuns. A kill resets it once.',
      x: 'Bosses cannot be executed.'
    }
  ],
  rogue: [
    {
      id: 'assassin',
      n: 'Assassin',
      tag: 'Single target',
      d: 'All your hits on the marked foe deal 2x damage. Killing it hides you for 2 turns.',
      x: 'Foes that are not marked take 15% less damage from you. A marked kill no longer readies your other ability.'
    },
    {
      id: 'bounty',
      n: 'Bounty hunter',
      tag: 'Crowds',
      d: 'All your hits on the marked foe deal 1.5x damage. When it dies, you earn gold and the mark jumps to another foe.',
      x: 'A marked kill still readies your other ability.'
    }
  ],
  pyro: [
    {
      id: 'spellblade',
      n: 'Spellblade',
      tag: 'Melee mage',
      d: 'Magic missile becomes Spellstrike. It only reaches 2 tiles, but your next 3 melee hits add your spell power.'
    },
    {
      id: 'archmage',
      n: 'Archmage',
      tag: 'Caster',
      d: 'Magic missile becomes Arcane barrage. It hits every foe in sight within 7 tiles.',
      x: 'It costs 2 mana, and a lone foe takes half damage. You also get 2 more max mana.'
    }
  ],
  berserker: [
    {
      id: 'deathsdoor',
      n: "Death's door",
      tag: 'Gambler',
      d: 'Whirlwind costs 5 health and deals 2x to 4x damage, more the lower your health is. It can kill you.'
    },
    {
      id: 'rampage',
      n: 'Rampage',
      tag: 'Mobile',
      d: 'Whirlwind becomes a 3-turn spin that costs 1 health and gives 1 rage each turn.',
      x: 'It recharges in 8 turns. You cannot wait or attack normally while spinning, but you can stop at any time.'
    }
  ],
  necro: [
    {
      id: 'horde',
      n: 'Horde',
      tag: 'Swarm',
      d: 'Command up to 8 thralls. Raise dead raises 2 corpses at once, but each is 25% weaker.',
      x: 'Thralls you already have keep their strength.'
    },
    {
      id: 'champion',
      n: 'Bone champion',
      tag: 'One leader',
      d: 'Your strongest thrall becomes a champion with 1.75x strength. You can have 2 other thralls beside it.',
      x: 'It grows as you level. When it falls, the next corpse you raise becomes your champion.'
    }
  ],
  tamer: [
    {
      id: 'pack',
      n: 'Packmaster',
      tag: 'Pack',
      d: 'Lead up to 3 companions at once. The more you have, the weaker each one is.',
      x: 'Two are 20% weaker, three are 30% weaker.'
    },
    {
      id: 'soul',
      n: 'Soulbond',
      tag: 'One bond',
      d: 'You keep one single companion. It learns traits and grows stronger as you level up.',
      x: 'It starts with 30% less health and attack, and you get 1 tame per floor. If it falls, revive it before you leave the floor.'
    }
  ]
};
const subInfo = id => {
  for (const k in SUBS) for (const q of SUBS[k]) if (q.id === id) return q;
  return null;
};
const SUBAB = {
  warden: {
    bash: {
      d: 'Hit every foe around you for 1.5x damage and stun them for 2 turns.',
      x: "It also opens a boss's guard: hits from any side deal full damage until the end of your next turn.",
      cd: 6
    }
  },
  exec: {
    bash: {
      n: 'Execute',
      d: 'Hit the foes on your 4 sides for 2.5x damage. Foes left at 30% health or less die. A kill resets it once.',
      x: 'You have 6 turns for the second use. Bosses cannot be executed, but it opens their guard until the end of your next turn.'
    }
  },
  assassin: {
    mark: {
      d: 'Mark a foe within 7 tiles for 4 turns. All your hits on it deal 2.0x damage. Killing it hides you for 2 turns.',
      x: 'While you are hidden, foes lose you and your melee hits always crit. Foes that are not marked take 15% less damage from you.'
    }
  },
  bounty: {
    mark: {
      d: 'Mark a foe within 7 tiles for 4 turns. Your hits on it deal 1.5x damage. When it dies, you earn gold and the mark jumps to a foe within 4 tiles.',
      x: 'A marked kill also readies your other ability. Summoned foes give no rewards, and Coin shot kills pay no gold.'
    }
  },
  spellblade: {
    missile: {
      n: 'Spellstrike',
      d: 'Hit a foe within 2 tiles for 0.85x spell power + 2. Your next 3 melee hits add your spell power. 1 mana.',
      x: 'The bolt ignores armour. Casting again only refills the 3 hits, they do not add up.',
      r: 2,
      ch: 1
    }
  },
  archmage: {
    missile: {
      n: 'Arcane barrage',
      d: 'Hit every foe in sight within 7 tiles for 0.8x spell power + 2. A lone foe takes only half. 2 mana.',
      x: 'Ignores armour. Also hits sleeping foes and wakes them.',
      tg: 'none',
      r: 7,
      ch: 2
    }
  },
  deathsdoor: {
    whirl: {
      d: 'Hit every foe around you for 2.0x to 4.0x damage, more the lower your health is. Costs 5 health.',
      x: 'The cost can kill you. If it would, the game asks first. It gives 1 rage, but not if you were already hurt this turn.'
    }
  },
  rampage: {
    whirl: {
      n: 'Rampage',
      d: 'Spin for 3 turns. Each turn costs 1 health, gives 1 rage and hits every foe around you for 1.0x damage. Press again to stop.',
      x: 'You can move, but not wait or attack normally. Walking into a foe uses up a turn of the spin. At 1 health you cannot start it, and a spin stops.',
      cd: 8
    }
  },
  horde: {
    raise: {
      d: 'Raise up to 2 corpses within 5 tiles as thralls, each 25% weaker. Command up to 8. 1 charge.',
      x: 'Aim at an empty tile to send your thralls there, at yourself to call them back, or at a thrall to release it. Over your limit, the oldest falls apart.'
    }
  },
  champion: {
    raise: {
      n: 'Raise champion',
      d: 'Raise a corpse within 5 tiles as a champion with 1.75x strength. While it stands, you can raise 2 normal thralls. 1 charge.',
      x: 'To replace your champion, aim at it to release it. Aim at an empty tile to send your undead there, or at yourself to call them back.'
    }
  },
  pack: {
    tame: {
      d: 'Tame a beast next to you that is at 40% health or less. Lead up to 3 at once. 3 tames per floor.',
      x: 'Two are 20% weaker, three are 30% weaker. Elites cannot be tamed. Use Tame on a fallen companion to revive it at half health, 20% weaker each time.'
    }
  },
  soul: {
    tame: {
      d: 'Tame a beast next to you that is at 40% health or less as your only companion. It learns traits, but is 30% weaker. 1 tame per floor.',
      x: 'Elites cannot be tamed. Use Tame on your fallen companion to revive it at half health, or twice on a living one to release it forever.'
    }
  }
};
const SUBPERK = {
  spellblade: 'runeblade',
  archmage: 'converge',
  warden: 'wbast',
  exec: 'headsman',
  assassin: 'deadeye',
  bounty: 'price',
  deathsdoor: 'lastb',
  rampage: 'unend',
  horde: 'legion',
  champion: 'undying',
  pack: 'packtac',
  soul: 'kindred'
};
// What every sacrificed beast gives, on top of its kind's gift (st).
// Blood bond adds BONDT to each one. 11.2: 4 and 1 before, and Blood bond doubled both.
const TROPHY = { hp: 3, atk: 1 };
const BONDT = { hp: 3, atk: 0 };
const ESS = {
  rat: {
    n: 'Scurry',
    d: 'Dart to an open tile within 2. (does not take a turn)',
    cd: 5,
    tg: 'tile',
    r: 2,
    free: 1,
    gift: 'you spot traps right next to you',
    st: { hp: 2 }
  },
  bat: {
    n: 'Blood bite',
    d: 'Your next melee hit heals you for half its damage. (does not take a turn)',
    cd: 6,
    tg: 'none',
    free: 1,
    gift: '+1 sight',
    st: { hp: 2 }
  },
  spider: {
    n: 'Web',
    d: 'Web a foe within 4 tiles. It loses 2 turns.',
    x: 'Guardians and the King are immune.',
    cd: 6,
    tg: 'foe',
    r: 4,
    gift: '+5% dodge',
    st: { dodge: 0.05 }
  },
  hound: {
    n: 'Fire breath',
    d: 'Breathe fire at a foe within 3 tiles. It and the foes around it take 1.2x damage and burn for 3 turns.',
    cd: 6,
    tg: 'foe',
    r: 3,
    gift: '+1 attack',
    st: { atk: 1 }
  },
  slime: {
    n: 'Acid touch',
    d: 'For 6 turns, each of your melee hits strips 1 armour. (does not take a turn)',
    cd: 9,
    tg: 'none',
    free: 1,
    gift: '+1 defense',
    st: { def: 1 }
  },
  troll: {
    n: 'Brute force',
    d: 'Your next melee hit deals 2.5x damage and stuns for 1 turn. (does not take a turn)',
    cd: 7,
    tg: 'none',
    free: 1,
    gift: 'you can smash cracked walls with your fists',
    st: { hp: 4 }
  },
  puffcap: {
    n: 'Spore cloud',
    d: 'Poison every foe within 2 tiles for 4 turns.',
    cd: 8,
    tg: 'none',
    gift: '+4 max health',
    st: { hp: 4 }
  },
  ashcat: {
    n: 'Pounce',
    d: 'Pounce on a foe within 3 tiles for 1.5x damage.',
    cd: 6,
    tg: 'foe',
    r: 3,
    gift: '+5% critical chance',
    st: { crit: 0.05 }
  },
  harpy: {
    n: 'Gust',
    d: 'Blow every foe around you 2 tiles away.',
    x: 'Bosses and rooted foes do not move.',
    cd: 7,
    tg: 'none',
    gift: 'gales never move you',
    st: {}
  },
  gorger: {
    n: 'Devour',
    d: 'Bite a foe next to you for 1.5x damage and heal for half of it.',
    cd: 8,
    tg: 'foe',
    r: 1,
    gift: '+6 max health',
    st: { hp: 6 }
  },
  boar: {
    n: 'Gore',
    d: 'Charge a foe within 4 tiles. It takes 2.0x damage and is stunned for 1 turn.',
    cd: 8,
    tg: 'foe',
    r: 4,
    gift: '+1 defense',
    st: { def: 1 }
  },
  frostfang: {
    n: 'Frost nova',
    d: 'Freeze every foe around you for 2 turns.',
    x: 'Guardians and the King cannot be frozen.',
    cd: 9,
    tg: 'none',
    gift: 'ice never makes you slide',
    st: {}
  },
  cerbpup: {
    n: 'Three heads',
    d: 'Bite every foe around you for 1.5x damage and set them burning for 3 turns.',
    cd: 6,
    tg: 'none',
    gift: '+1 attack and +1 defense',
    st: { atk: 1, def: 1 }
  },
  wolf: {
    n: 'Howl',
    d: '+3 attack for 6 turns. (does not take a turn)',
    cd: 10,
    tg: 'none',
    free: 1,
    gift: '+1 attack',
    st: { atk: 1 }
  }
};
const essAb = k => {
  const e = ESS[k];
  return e
    ? {
        n: e.n,
        d: e.d,
        x: `${e.x ? e.x + ' ' : ''}Essence of the ${(BEAST[k] || { n: k }).n}. To take a new essence, use Tame twice on an adjacent companion.`,
        cd: e.cd,
        tg: e.tg,
        r: e.r || 1
      }
    : null;
};
const essB = k => !!(P && P.essB && P.essB[k]);
let ABIL0 = null;
function applySub(sub) {
  if (!ABIL0) {
    ABIL0 = JSON.parse(JSON.stringify(ABIL));
    // Keep the live-number functions (dv) the copy drops.
    for (const k in ABIL)
      for (const f in ABIL[k]) if (typeof ABIL[k][f] === 'function') ABIL0[k][f] = ABIL[k][f];
  }
  // A path's own text replaces the base edge cases (x), so they never leak onto it.
  for (const k in ABIL0) {
    const sa = (SUBAB[sub] || {})[k];
    ABIL[k] = Object.assign({}, ABIL0[k], sa ? Object.assign({ x: '' }, sa) : {});
  }
  if (sub === 'spellblade' && TUNE('sbCost')) ABIL.missile.ch = TUNE('sbCost');
  if (P && P.ess && ESS[P.ess]) ABIL.sac = Object.assign({}, ABIL0.sac, { x: '' }, essAb(P.ess));
}
const baseAb = id => (ABIL0 || ABIL)[id];
const needSub = f =>
  !!(
    RUN &&
    P &&
    !P.dead &&
    !P.sub &&
    SUBS[P.cls] &&
    f >= 5 &&
    RUN.mode !== 'tutorial' &&
    RUN.mode !== 'custom' &&
    RUN.mode !== 'arena'
  );
const thrallCap = () => (P.sub === 'champion' ? 3 : P.sub === 'horde' ? (P.perks.legion ? 10 : 8) : 4);
const petCap = () => (P.sub === 'pack' ? 3 : 1);
const packMul = () => {
  const n = RUN && RUN.allies ? RUN.allies.filter(a => a.pet && !a.dead).length : 1,
    w = n >= 3 ? TUNE('packW') || 0.7 : n === 2 ? 0.8 : 1;
  return Math.min(1, w + (P.perks.packtac ? 0.1 : 0));
};
const rageCap = () => (P.perks.fury ? 15 : 10);
// The berserker's sprite turns redder at 5, 10 and 15 rage.
const rageLook = () =>
  P.cls !== 'berserker' ? '' : P.rage >= 15 ? '+r3' : P.rage >= 10 ? '+r2' : P.rage >= 5 ? '+r1' : '';
const noTameK = k => !!((RUN.noTame && RUN.noTame[k]) || (RUN.banned && RUN.banned[k]));
const PERKS = [
  {
    id: 'vigor',
    n: 'Vigor',
    d: '+4 max health and heal 4.',
    sm: 1,
    max: 8,
    ap: p => {
      const v = gainMhp(4);
      p.hp = Math.min(p.mhp, p.hp + v);
    }
  },
  {
    id: 'str',
    n: 'Strength',
    d: '+1 attack.',
    sm: 1,
    max: 8,
    ap: p => {
      p.atk++;
    }
  },
  {
    id: 'tough',
    n: 'Toughness',
    d: '+1 defense.',
    sm: 1,
    max: 3,
    ap: p => {
      p.def++;
    }
  },
  {
    id: 'keen',
    n: 'Keen edge',
    d: '+8% critical chance.',
    sm: 1,
    max: 4,
    ap: p => {
      p.crit += 0.08;
    }
  },
  {
    id: 'nimble',
    n: 'Nimble',
    d: '+4% chance to dodge attacks.',
    sm: 1,
    max: 4,
    ap: p => {
      p.dodge += 0.04;
    }
  },
  { id: 'blood', n: 'Bloodthirst', d: 'Heal 1 whenever you slay a foe. Each rank adds 1.', max: 2 },
  { id: 'thorns', n: 'Thorns', d: 'Foes that hit you in melee take 1 damage per rank.', sm: 1, max: 3 },
  {
    id: 'regen',
    n: 'Regeneration',
    d: 'Heal 1 every 6 turns, up to 5 per floor per rank.',
    sm: 1,
    max: 4,
    ap: p => {
      p.regenLeft = (p.regenLeft || 0) + 5;
    }
  },
  {
    id: 'cleave',
    n: 'Cleave',
    d: 'Your melee hits also deal a quarter of their damage per rank to the other foes on your 4 sides.',
    sm: 1,
    max: 2
  },
  {
    id: 'sight',
    n: 'Far sight',
    d: '+1 lantern radius.',
    sm: 1,
    max: 3,
    ap: p => {
      p.vis += 1;
    }
  },
  {
    id: 'scav',
    n: 'Scavenger',
    d: '+50% gold from every pile. Foes drop gold twice as often, and every crate holds a reward.',
    max: 1
  },
  { id: 'brawler', n: 'Brawler', d: '+2 attack and +2 defense per rank while 2 or more foes stand on your 4 sides.', max: 2 },
  { id: 'mend', n: 'Mending', d: 'Heal 12% of your health on every new floor.', sm: 1, max: 3 },
  {
    id: 'opport',
    n: 'Opportunist',
    d: 'Your melee hits deal 50% more damage to foes that are stunned, frozen, asleep, poisoned, burning, cursed or marked.',
    max: 1
  },
  { id: 'sure', n: 'Sure-footed', d: 'Spike traps, thorns and lava hurt you half as much.', sm: 1, max: 1 },
  {
    id: 'alch',
    n: 'Alchemist',
    d: 'Healing flasks heal 5% more per rank. Gain a flask now.',
    sm: 1,
    max: 5,
    ap: () => {
      if (!leechFlask(1)) RUN.pack.potion = Math.min(potCap(), (RUN.pack.potion | 0) + 1);
    }
  },
  // No longer offered (11.4): Scavenger gives the gold now. Runs that have it keep it.
  { id: 'greed', n: 'Greed', d: '+25% gold from every pile.', sm: 1, max: 3, off: 1 },
  // 8.8: flasks cap at 5; each rank holds one more (Boris's new perk).
  {
    id: 'slots',
    n: 'Flask belt',
    d: 'Carry 1 more healing flask. Gain a flask now.',
    sm: 1,
    max: 3,
    ap: () => {
      RUN.pack.potion = Math.min(potCap(), (RUN.pack.potion | 0) + 1);
    }
  },
  { id: 'exec', n: 'Finisher', d: 'Melee hits deal 1.5x damage to foes under half health.', max: 1 },
  {
    id: 'focus',
    n: 'Focus',
    d: 'Abilities recharge 1 turn faster, but never in less than 2.',
    dp: '+1 max mana. Weakening curse and Frost step also recharge 1 turn faster.',
    max: 2,
    ap: p => {
      if (p.cls === 'pyro') p.charges++;
    }
  },
  // No longer offered (7.9): it matched the Phoenix feather legendary. Runs that have it keep it.
  { id: 'last', n: 'Last stand', d: 'Once this run, survive a killing blow with 1 health.', max: 1, off: 1 },
  {
    id: 'wbast',
    cls: 'knight',
    sub: 'warden',
    n: 'Bastion',
    d: 'Your hits deal 50% more damage to stunned foes.',
    max: 1
  },
  {
    id: 'headsman',
    cls: 'knight',
    sub: 'exec',
    n: 'Headsman',
    d: 'Execute kills foes left at 40% health or less instead of 30%.',
    max: 1
  },
  { id: 'sblock', cls: 'knight', n: 'Shield block', d: '20% chance to fully block an enemy attack.', max: 1 },
  {
    id: 'riposte',
    cls: 'knight',
    n: 'Counter',
    d: 'When hit in melee, 30% chance to strike straight back with a full melee hit.',
    max: 1
  },
  { id: 'venom', cls: 'rogue', n: 'Venom blades', d: 'Your melee hits and knives poison foes for 3 turns. Your first melee hit on a poisoned foe always crits.', ab: 'tox', max: 1 },
  {
    id: 'cutthroat',
    cls: 'rogue',
    n: 'Cutthroat',
    d: 'Your critical hits deal 0.25x more damage per rank. Without it they deal 2x.',
    max: 2
  },
  {
    id: 'kindling',
    cls: 'pyro',
    n: 'Kindling',
    d: '+3 spell power.',
    max: 3,
    ap: p => {
      p.sp += 3;
    }
  },
  {
    id: 'wildfire',
    cls: 'pyro',
    ab: 'missile',
    n: 'Wildfire',
    d: 'Magic missile burns its target and the foes next to it for 2 turns.',
    dsub: {
      spellblade: 'Your charged melee hits set foes burning.',
      archmage: 'Barrage bolts set every foe they hit burning.'
    },
    max: 1
  },
  {
    id: 'bastion2',
    cls: 'knight',
    ab: 'charge',
    n: 'Juggernaut',
    d: 'Charge also stuns the foe it hits, and recharges 2 turns faster.',
    max: 1
  },
  {
    id: 'ghost',
    cls: 'rogue',
    sub: 'bounty',
    ab: 'step',
    n: 'Ghost',
    d: 'Shadowstep recharges 2 turns faster.',
    off: 1,
    max: 1
  },
  {
    id: 'lastb',
    cls: 'berserker',
    sub: 'deathsdoor',
    n: 'Last breath',
    d: 'Whirlwind can no longer kill you. When it hits 3 or more foes, you heal 10% of your max health.',
    max: 1
  },
  {
    id: 'unend',
    cls: 'berserker',
    sub: 'rampage',
    n: 'Unending',
    d: 'Rampage spins 5 turns instead of 3, and hits harder each turn: 1.0x, 1.25x, 1.5x, 1.75x, then 2.0x damage.',
    max: 1
  },
  {
    id: 'fury',
    cls: 'berserker',
    n: 'Fury',
    d: 'Rage caps at +15 and fades half as fast.',
    max: 1
  },
  {
    id: 'ewell',
    cls: 'pyro',
    n: 'Mana well',
    d: '+2 max mana.',
    max: 1,
    ap: p => {
      p.charges += 2;
    }
  },
  { id: 'unstop', cls: 'berserker', n: 'Unstoppable', d: '+3 defense while below half health.', max: 1 },
  {
    id: 'bloodrage',
    cls: 'berserker',
    n: 'Bloodrage',
    d: 'Kills within 2 turns of using an ability heal 1 per rank, elites twice that.',
    x: 'Kills by the ability itself count.',
    max: 3
  },
  {
    id: 'alpha',
    cls: 'tamer',
    n: 'Alpha',
    d: 'Your companion has 30% more health and attack.',
    max: 1,
    ap: () => petsGrow()
  },
  {
    id: 'feral',
    cls: 'tamer',
    ab: 'sic',
    n: 'Feral command',
    d: "Sic 'em recharges 1 turn faster and stuns the foe for 1 turn.",
    x: 'Guardians and the King are never stunned by it.',
    max: 1
  },
  {
    id: 'packgear',
    cls: 'tamer',
    n: 'Pack gear',
    d: 'Each beast you tame or revive gets two pieces of your kit (you pick).',
    x: 'Part of your weapon or armour, a sturdy collar, or a copy of your burning or venom effect.',
    max: 1
  },
  {
    id: 'packtac',
    cls: 'tamer',
    sub: 'pack',
    n: 'Pack tactics',
    d: 'Your pack is less weakened: 10% with two companions instead of 20%, and 20% with three instead of 30%.',
    max: 1,
    ap: () => petsGrow()
  },
  {
    id: 'kindred',
    cls: 'tamer',
    sub: 'soul',
    n: 'Kindred',
    d: 'Pick one of five powers for your companion, and it learns traits twice as often.',
    x: 'Your relics offer some of the powers.',
    max: 1,
    ap: () => {
      kinApply();
      petsGrow();
    }
  },
  {
    id: 'shared',
    cls: 'tamer',
    sub: 'soul',
    n: 'Shared draught',
    d: 'Flasks heal your companion as much as you, not half.',
    max: 1
  },
  {
    id: 'whisper',
    cls: 'tamer',
    ab: 'tame',
    n: 'Beast whisperer',
    d: 'You can tame sleeping beasts at any health. 4 tames per floor.',
    x: 'Soulbond keeps 1 tame per floor.',
    max: 1,
    ap: p => {
      if (p.sub !== 'soul') p.tameCh = (p.tameCh | 0) + 1;
    }
  },
  {
    id: 'legion',
    cls: 'necro',
    sub: 'horde',
    n: 'Legion',
    d: 'Command up to 10 thralls, and new ones are only 10% weaker.',
    max: 1
  },
  {
    id: 'undying',
    cls: 'necro',
    sub: 'champion',
    n: 'Undying',
    d: 'Once per floor, your champion rises again at half health.',
    max: 1
  },
  {
    id: 'bonelord',
    cls: 'necro',
    n: 'Bone lord',
    d: 'Thralls you raise have 40% more health and attack.',
    max: 1
  },
  {
    id: 'ossuary',
    cls: 'necro',
    n: 'Ossuary',
    d: '+2 bone charges per floor.',
    max: 1,
    ap: p => {
      p.charges += 2;
    }
  },
  {
    id: 'splinter',
    cls: 'necro',
    ab: 'bonearm',
    n: 'Splintering bones',
    d: 'Bone armour blocks 50% more. When it breaks, every foe around you takes your spell power as damage.',
    max: 1
  },
  {
    id: 'grave',
    cls: 'necro',
    n: 'Grave power',
    d: '+3 spell power.',
    max: 2,
    ap: p => {
      p.sp += 3;
    }
  },
  {
    id: 'ironwill',
    cls: 'knight',
    ab: 'stance',
    n: 'Iron will',
    d: 'Brace blocks 75% instead of 50%, and your next attack deals 1.5x what you blocked.',
    max: 1
  },
  {
    id: 'barbhook',
    cls: 'knight',
    ab: 'hook',
    n: 'Barbed hook',
    d: 'Chain hook hits for 1.25x damage (was 0.75x).',
    max: 1
  },
  {
    id: 'longchain',
    cls: 'knight',
    ab: 'hook',
    n: 'Long chain',
    d: 'Chain hook reaches 6 tiles and stuns the foe for 1 turn.',
    max: 1
  },
  {
    id: 'deadeye',
    cls: 'rogue',
    sub: 'assassin',
    n: 'Deadeye',
    d: 'Your hits on the marked foe deal 2.5x damage instead of 2x. Killing it hides you for 4 turns instead of 2, but hitting a foe ends the hiding.',
    max: 1
  },
  {
    id: 'price',
    cls: 'rogue',
    sub: 'bounty',
    n: 'Price on their head',
    d: 'The mark jumps up to 6 tiles instead of 4, and marked kills pay double gold.',
    max: 1
  },
  {
    id: 'virul',
    cls: 'rogue',
    ab: 'tox',
    n: 'Virulence',
    d: 'Toxic clouds last twice as long and poison twice as hard.',
    off: 1,
    max: 1
  },
  {
    id: 'miasma',
    cls: 'rogue',
    ab: 'tox',
    n: 'Miasma',
    d: 'Toxic vial clouds are 5x5.',
    max: 1
  },
  {
    id: 'purse',
    cls: 'rogue',
    ab: 'coin',
    n: 'Heavy purse',
    d: 'Coin shot drops 25% of its base price per rank where the foe stood.',
    max: 2
  },
  {
    id: 'skewer',
    cls: 'tamer',
    ab: 'spear',
    n: 'Skewer',
    d: 'The last 2 tiles of Spear throw both hit hard: 3.0x damage to the first foe there, 2.0x to a second one.',
    max: 1
  },
  {
    id: 'pyromania',
    cls: 'pyro',
    ab: 'ball',
    n: 'Pyromania',
    d: 'Fireball hits 25% harder and burns one turn longer, per rank.',
    max: 2
  },
  {
    id: 'kindle',
    cls: 'pyro',
    ab: 'ball',
    n: 'Afterglow',
    d: 'Fireball gives 1 mana back for every 2 foes killed by a single cast, instead of every 3.',
    max: 1
  },
  {
    id: 'hexer',
    cls: 'pyro',
    ab: 'curse',
    n: 'Hex master',
    d: 'Weakening curse lasts 8 turns instead of 5, reaches 6 tiles instead of 4, and is 25% stronger.',
    max: 1
  },
  {
    id: 'award',
    cls: 'pyro',
    ab: 'mshield',
    n: 'Deep freeze',
    d: 'Frost step freezes for 2 turns, and also freezes the foes around where you land.',
    x: 'A foe that was frozen before freezes for 1 turn only.',
    max: 1
  },
  {
    id: 'skyfall',
    cls: 'berserker',
    ab: 'leap',
    n: 'Skyfall',
    d: 'Leap recharges 2 turns faster.',
    max: 1
  },
  {
    id: 'warcry',
    cls: 'berserker',
    ab: 'cry',
    n: 'War cry',
    d: 'Battle cry gives +4 defense per foe around you instead of +3.',
    max: 1
  },
  {
    id: 'redthirst',
    cls: 'berserker',
    ab: 'blust',
    n: 'Red thirst',
    d: 'Bloodlust lasts for 9 hits or 10 turns, and heals half your damage instead of a third.',
    max: 1
  },
  {
    id: 'volatile',
    cls: 'necro',
    ab: 'deton',
    n: 'Volatile bones',
    d: 'Detonations deal 50% more and never hurt you.',
    max: 1
  },
  {
    id: 'reaper',
    cls: 'necro',
    ab: 'dmark',
    n: 'Reaper',
    d: 'Undead deal 1.5x damage to a death-marked foe instead of 1.2x.',
    max: 1
  },
  {
    id: 'bond',
    cls: 'tamer',
    ab: 'sac',
    n: 'Blood bond',
    d: 'Each trophy, old and new, gives +6 max health instead of +3.',
    max: 1,
    ap: p => {
      for (const k in p.essB || {}) {
        p.mhp += BONDT.hp;
        p.atk += BONDT.atk;
        if (typeof p.essB[k] === 'object') {
          p.essB[k].hp += BONDT.hp;
          p.essB[k].atk += BONDT.atk;
        }
      }
    }
  },
  {
    id: 'slam',
    cls: 'knight',
    ab: 'bash',
    n: 'Shield slam',
    d: 'Shield bash adds your defense to its damage.',
    dsub: { exec: 'Execute adds your defense to its damage.' },
    max: 1
  },
  {
    id: 'trample',
    cls: 'knight',
    ab: 'charge',
    n: 'Trample',
    d: 'Charge also hits every foe around your target for the same damage.',
    max: 1
  },
  {
    id: 'holdfast',
    cls: 'knight',
    ab: 'stance',
    n: 'Hold fast',
    d: 'Brace holds for 2 turns instead of 1.',
    max: 1
  },
  {
    id: 'judge',
    cls: 'knight',
    n: 'Judgement',
    d: 'Your Riposte (the full blue bar) deals 25% more damage per rank and stuns the foe for 1 turn.',
    max: 2
  },
  {
    id: 'weakpt',
    cls: 'rogue',
    ab: 'mark',
    n: 'Weak point',
    d: '+20% critical chance for all your hits on the marked foe, per rank. Abilities, knives and bombs can be critical too.',
    max: 2
  },
  {
    id: 'shadow',
    cls: 'rogue',
    ab: 'step',
    n: 'Shadow strike',
    d: 'A melee hit in the turn you Shadowstep deals 25% more damage.',
    max: 1
  },
  {
    id: 'strail',
    cls: 'rogue',
    ab: 'step',
    n: 'Smoke trail',
    d: 'Shadowstep stuns the foes around the tile you left for 1 turn.',
    x: 'Guardians and the King resist it.',
    off: 1,
    max: 1
  },
  {
    id: 'longstep',
    cls: 'rogue',
    ab: 'step',
    n: 'Long shadow',
    d: 'Shadowstep reaches 1 tile further.',
    max: 1
  },
  {
    id: 'ricochet',
    cls: 'rogue',
    ab: 'coin',
    n: 'Ricochet',
    d: 'Coin shot bounces to the nearest other foe in sight within 3 tiles for half the damage.',
    max: 1
  },
  {
    id: 'slip',
    cls: 'rogue',
    n: 'Counterstep',
    d: 'After you dodge, your next melee hit is a critical.',
    max: 1
  },
  {
    id: 'arcane',
    cls: 'pyro',
    ab: 'missile',
    n: 'Arcane force',
    d: 'Magic missile deals 20% more damage per rank.',
    dsub: {
      spellblade: 'Spellstrike deals 20% more damage per rank.',
      archmage: 'Arcane barrage deals 20% more damage per rank.'
    },
    max: 2
  },
  {
    id: 'runeblade',
    cls: 'pyro',
    sub: 'spellblade',
    ab: 'missile',
    n: 'Runed blade',
    d: 'Spellstrike charges your next 5 melee hits instead of 3.',
    max: 1
  },
  {
    id: 'converge',
    cls: 'pyro',
    sub: 'archmage',
    ab: 'missile',
    n: 'Convergence',
    d: 'Arcane barrage gives 1 mana back when it hits 3 or more foes.',
    max: 1
  },
  {
    id: 'fester',
    cls: 'pyro',
    ab: 'curse',
    n: 'Festering curse',
    d: 'Cursed foes lose 5% of your spell power in health every turn (at least 1).',
    max: 1
  },
  {
    id: 'iceshard',
    cls: 'pyro',
    ab: 'mshield',
    n: 'Ice shards',
    d: 'Frost step also deals 0.4x your spell power per rank to every foe it reaches.',
    x: 'Bosses take the damage too.',
    max: 2
  },
  {
    id: 'gale',
    cls: 'berserker',
    ab: 'whirl',
    n: 'Blood gale',
    d: 'Whirlwind gives 1 rage for every foe it hits.',
    dsub: { rampage: 'Rampage gives 1 rage for every foe it hits, each turn.' },
    max: 1
  },
  {
    id: 'crater',
    cls: 'berserker',
    ab: 'leap',
    n: 'Crater',
    d: 'Leap also hits the other foes around you for half the damage.',
    max: 1
  },
  {
    id: 'dread',
    cls: 'berserker',
    ab: 'cry',
    n: 'Dreadful roar',
    d: 'Battle cry also stuns the foes around you for 2 turns.',
    x: 'Guardians and the King resist it.',
    max: 1
  },
  {
    id: 'bfrenzy',
    cls: 'berserker',
    ab: 'blust',
    n: 'Blood frenzy',
    d: 'You deal 25% more damage while Bloodlust lasts.',
    max: 1
  },
  {
    id: 'grasp',
    cls: 'necro',
    ab: 'raise',
    n: 'Last grasp',
    d: 'A foe that slays one of your undead loses its next turn. Bosses do not.',
    max: 1
  },
  {
    id: 'jagged',
    cls: 'necro',
    ab: 'bonearm',
    n: 'Jagged mail',
    d: 'While you wear Bone armour, melee attackers take half your spell power.',
    max: 1
  },
  {
    id: 'harvest',
    cls: 'necro',
    ab: 'deton',
    n: 'Grave harvest',
    d: 'Every 2 foes killed by the same detonation give 1 bone charge.',
    max: 1
  },
  {
    id: 'knell',
    cls: 'necro',
    ab: 'dmark',
    n: 'Death knell',
    d: 'When a death-marked foe dies, the mark jumps to the nearest foe in sight within 6 tiles.',
    max: 1
  },
  {
    id: 'menagerie',
    cls: 'tamer',
    ab: 'tame',
    n: 'Menagerie',
    d: 'Companions gain 6% health and attack per kind of beast you tamed this run, up to 30%.',
    ap: () => petsGrow(),
    max: 1
  },
  {
    id: 'throat',
    cls: 'tamer',
    ab: 'sic',
    n: 'Go for the throat',
    d: "Sic 'em bites for 2x the companion's attack instead of 1.5x.",
    max: 1
  },
  {
    id: 'fetch',
    cls: 'tamer',
    ab: 'spear',
    n: 'Fetch!',
    d: 'Your companion fetches your spear at double speed. When it brings it back, you can throw again at once.',
    max: 1
  },
  {
    id: 'trophy',
    cls: 'tamer',
    ab: 'sac',
    n: 'Wild heart',
    d: 'The ability your trophy gives you recharges 2 turns faster.',
    max: 1
  },
  {
    id: 'flank',
    cls: 'tamer',
    n: 'Hunting pair',
    d: 'You deal 50% more damage to a foe your companion stands next to, instead of 25%.',
    max: 1
  }
];
