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
    pas: 'Hits on stunned (not guardians or the King) or unaware foes always crit, and so does your first melee hit on a poisoned foe. Keen eyes: you always spot traps next to you.',
    pasx: 'Poisoned foes take 1 + 0.15x your attack for every step they walk.'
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
    pas: 'Mana: 4, +1 every sixth level. +1 spell power per level.',
    pasx: 'Out of mana, 1 comes back every 10 turns. Refills on new floors and at fountains; +1 every other level-up and for each elite slain.'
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
    pas: 'Rage: +1 attack for each turn you are hurt, up to +10.',
    pasx: 'After 3 calm turns (no damage dealt or taken), rage drops 1 a turn.'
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
    pas: 'Bone charges: 4 per floor. Command up to 4 thralls. +1 spell power every other level.',
    pasx: '+1 defense per thrall (up to 2); each slain thrall heals you 3. Charges refill at fountains, +1 every other level-up and per elite slain.'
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
    pas: 'Tame weakened beasts; companions grow as you level. You deal 1.25x damage to foes next to your companion.',
    pasx: 'A companion can share your tile. A killing blow on a tameable beast next to you leaves it cowering for a turn.'
  }
};
const ABIL = {
  bash: {
    n: 'Shield bash',
    d: 'Hit adjacent foes for 1.5x damage and stun them 1 turn.',
    cd: 7,
    tg: 'none'
  },
  charge: {
    n: 'Charge',
    d: 'Rush up to 5 tiles in a line, knock back an enemy and deal 1.5x damage.',
    cd: 8,
    tg: 'line',
    r: 5
  },
  smoke: { n: 'Smoke bomb', d: 'Stun foes within 3 tiles for 2 turns.', cd: 8, tg: 'none' },
  step: {
    n: 'Shadowstep',
    d: 'Teleport to a visible tile within 5. Your next hit is critical. (does not take a turn)',
    cd: 11,
    tg: 'tile',
    r: 5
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
    d: 'A 5x5 blast within 7 that deals 1.0x your spell power ({dmg} damage) and sets enemies on fire for 3 turns. Hurts you as well. Instant. 2 mana.',
    // The number shown for {dmg} in its text.
    dv: () =>
      Math.round(RUN && RUN.active && P ? spP() * (1 + 0.25 * (P.perks.pyromania | 0)) * grim() : CLASSES.pyro.sp),
    x: 'Every 3rd kill by the blast or its fire gives 1 mana back.',
    cd: 2,
    tg: 'area',
    r: 7,
    ch: 2,
    ar: 2
  },
  leap: {
    n: 'Leap',
    d: 'Leap to a foe within 5: 1.0x to 2.0x damage, more as your health falls, and stun it 1 turn.',
    cd: 6,
    tg: 'foe',
    r: 5
  },
  whirl: {
    n: 'Whirlwind',
    d: 'Hit every foe around you for 1.0x damage. Costs 3 health, which feeds your rage.',
    cd: 3,
    tg: 'none'
  },
  raise: {
    n: 'Raise dead',
    d: 'Raise a corpse within 5 as a thrall. The stronger the foe was, the stronger the thrall. 1 charge.',
    x: 'Aim at an empty tile to send thralls to guard it, at yourself to call them back, or at a thrall to release it. Commands are free. A thrall that falls is gone for good.',
    cd: 1,
    tg: 'corpse',
    r: 5,
    ch: 1
  },
  // Bone armour (9.5): the numbers are in mailOf (world/companions.js).
  bonearm: {
    n: 'Bone armour',
    d: 'Wear one of your undead within 7: its bones block damage equal to half its health, and you gain a third of its attack.',
    x: 'Each up to half your own. It lasts until it breaks; a new one replaces it. Poison, burning and lava go through.',
    cd: 8,
    tg: 'ally',
    r: 7
  },
  item_bomb: { n: 'Fire bomb', d: '', cd: 0, tg: 'area', r: 4, ar: 1 },
  item_knives: { n: 'Throwing knives', d: '', cd: 0, tg: 'foe', r: 5 },
  item_net: { n: 'Weighted net', d: '', cd: 0, tg: 'foe', r: 4 },
  sic: {
    n: "Sic 'em",
    d: 'Every companion dashes to a foe within 6 and bites it for 1.5x damage.',
    cd: 5,
    tg: 'foe',
    r: 6
  },
  tame: {
    n: 'Tame',
    d: 'Tame an adjacent beast under 40% health. 3 uses per floor.',
    x: "A cowering beast can be tamed even while Tame recharges. Aim at your fallen companion's remains to revive it at half health, a little weaker each time. A new companion replaces the old one.",
    cd: 4,
    tg: 'foe',
    r: 1
  },
  mark: {
    n: 'Mark',
    d: 'Mark a foe within 7 tiles for 4 turns. Your next hit on it deals 1.5x damage, and poison hurts it 1.5x. If the target dies, your second ability resets.',
    x: 'Does not work on summoned minions.',
    cd: 8,
    tg: 'foe',
    r: 7
  },
  coin: {
    n: 'Coin shot',
    d: 'Throw gold at a foe within 5: your attack + 0.6x the base price, ignoring armour.',
    x: 'Base price: 8 gold, +3 per floor. Each throw on the same floor costs 5% more. With too little gold you throw all you have, for less damage. Its kills pay no bounty gold.',
    cd: 4,
    tg: 'foe',
    r: 5
  },
  // Its rules are in player/spear.js.
  spear: {
    n: 'Spear throw',
    d: 'Throw your spear 5 tiles in a line: 3.0x damage on the last tile, but only 0.5x to foes on the way. Until you have it back, your hits deal a third less damage.',
    x: 'Walk over it to pick it up, or use this again: your companion stops fighting and brings it (does not take a turn). It only recharges once you have it back. It flies over lava and water. It sticks in crates and kegs: crates crack, or break on the last tile, and kegs catch fire. Walls and other objects stop it early. It comes along to the next floor.',
    cd: 5,
    tg: 'line',
    r: 5
  },
  missile: {
    n: 'Magic missile',
    d: 'A bolt at a foe within 6 for 0.85x spell power + 2. Never misses, ignores armour. 1 mana.',
    cd: 1,
    tg: 'foe',
    r: 6,
    ch: 1
  },
  curse: {
    n: 'Weakening curse',
    d: 'Curse every foe within 4 for 5 turns: no armour, they deal less damage and take more. No mana.',
    x: 'They deal 15% less and take 10% more, +1% each per spell power (up to 50% and 60%). If two of them die before it ends, you get 1 mana back.',
    cd: 12,
    tg: 'none'
  },
  mshield: {
    n: 'Frost step',
    d: 'Blink to a visible tile within 3 and freeze every foe that was next to you for 2 turns. No mana.',
    x: 'Freezing a foe for the first time gives you 1 mana. A foe you have frozen before freezes for 1 turn only. Guardians and the Hollow King cannot be frozen.',
    cd: 7,
    tg: 'tile',
    r: 3
  },
  stance: {
    n: 'Brace',
    d: 'Block 50% of all enemy damage until your next turn. Your next attack deals that much more.',
    x: 'At least 1 damage always gets through. A hit for 1 damage still adds 1 to your next attack. Bracing again replaces the stored damage. Traps, lava and hazards are not blocked.',
    cd: 6,
    tg: 'none'
  },
  hook: {
    n: 'Chain hook',
    d: 'Drag a foe within 4 next to you and hit it for 0.75x damage. (does not take a turn)',
    x: 'Works on a foe already next to you too. Elites come 1 tile less. Bosses are too heavy.',
    cd: 6,
    tg: 'foe',
    r: 4
  },
  cry: {
    n: 'Battle cry',
    d: 'Foes within 5 rush you. Each gives 2 rage and heals 3%. +3 defense per adjacent foe for 8 turns.',
    x: 'Archers and casters come too, and only shoot if their way is blocked. Each foe can heal you only once. Summoned foes never do.',
    cd: 9,
    tg: 'none'
  },
  blust: {
    n: 'Bloodlust',
    d: "Costs 2 health. For 8 turns, your next 6 hits heal a third of their damage. Until it ends you can't wait.",
    x: 'It ends when the hits or the turns run out. Space only takes the stairs until then.',
    cd: 11,
    tg: 'none'
  },
  deton: {
    n: 'Detonate',
    d: 'Mark one of your undead within 7: after your next move it bursts, and all 8 tiles around it take 0.8x its max health + spell power. (does not take a turn)',
    x: 'It stands still until then; walk into it to swap places. Hurts you and your other undead too. Slain early, it bursts at once.',
    cd: 3,
    tg: 'ally',
    r: 7
  },
  dmark: {
    n: 'Death mark',
    d: 'Mark a foe within 6 for 6 turns: your undead rush it at double speed and deal 1.2x damage to it.',
    cd: 8,
    tg: 'foe',
    r: 6
  },
  sac: {
    n: 'Sacrifice',
    d: 'Sacrifice an adjacent companion for good and keep a trophy: +3 max health, +1 attack, its gift, and its essence ability.',
    x: "Trophies add up, one per kind of beast: you can't tame that kind again this run. Use Tame twice on a later companion to swap essences.",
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
    d: 'A 3x3 poison cloud within 5 for 4 turns. 2 vials per floor, +1 every sixth level.',
    x: 'Poison hurts a marked foe 1.5x. Never hurts you or your allies.',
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
      d: 'Shield bash hits all around you and stuns for 2 turns.'
    },
    {
      id: 'exec',
      n: 'Executioner',
      tag: 'Aggression',
      d: 'Shield bash becomes Execute: 2.5x damage, kills foes under 30%.',
      x: 'No stun. A kill readies it once more, for 6 turns; the refunded use always goes on cooldown. Bosses cannot be executed.'
    }
  ],
  rogue: [
    {
      id: 'assassin',
      n: 'Assassin',
      tag: 'Single target',
      d: 'Marked foes take double damage, and a marked kill hides you.',
      x: 'Stacks with criticals. Hidden for 2 more turns: foes lose you, your hits are backstabs. A marked kill does not ready your other ability. Hits on unmarked foes deal 15% less.'
    },
    {
      id: 'bounty',
      n: 'Bounty hunter',
      tag: 'Crowds',
      d: 'Marked foes take 1.3x damage; when one dies, the mark jumps on.',
      x: 'The mark jumps to the nearest foe within 4. A marked kill drops extra gold (not with Coin shot) and readies your other ability.'
    }
  ],
  pyro: [
    {
      id: 'spellblade',
      n: 'Spellblade',
      tag: 'Melee mage',
      d: 'Magic missile becomes Spellstrike: 2 tiles, powers your next 3 hits.',
      x: 'Each charged melee hit adds your spell power.'
    },
    {
      id: 'archmage',
      n: 'Archmage',
      tag: 'Caster',
      d: 'Magic missile becomes Arcane barrage: a bolt at every awake foe.',
      x: '2 mana. Knocks close foes back. Your mana pool grows by 2.'
    }
  ],
  berserker: [
    {
      id: 'deathsdoor',
      n: "Death's door",
      tag: 'Gambler',
      d: 'Whirlwind costs 5 health but hits 1.5x to 4x near death.',
      x: 'The cost can kill you.'
    },
    {
      id: 'rampage',
      n: 'Rampage',
      tag: 'Mobile',
      d: 'Whirlwind becomes a 3-turn spin with no health cost.',
      x: 'Hits now and at the end of each of the next 2 turns, wherever you go. You cannot wait while spinning.'
    }
  ],
  necro: [
    {
      id: 'horde',
      n: 'Horde',
      tag: 'Swarm',
      d: 'Command up to 8 thralls, and each Raise dead raises 2 corpses, 25% weaker.',
      x: 'You keep the thralls you have at full strength. The second corpse is the closest one within 5 of you, for the same charge.'
    },
    {
      id: 'champion',
      n: 'Bone champion',
      tag: 'One leader',
      d: 'Your strongest thrall becomes a champion at 1.75x strength, with 2 thralls beside it.',
      x: 'It draws foes, fights like the foe it was (a raised archer shoots) and alone gives the full +2 defense. It grows as you level. When it falls, the next corpse you raise becomes your champion.'
    }
  ],
  tamer: [
    {
      id: 'pack',
      n: 'Packmaster',
      tag: 'Pack',
      d: 'Lead up to 3 companions; the bigger the pack, the weaker each.',
      x: "20% weaker with two, 30% with three. Taming adds instead of replacing, and Sic 'em sends them all."
    },
    {
      id: 'soul',
      n: 'Soulbond',
      tag: 'One bond',
      d: 'One bond: a single companion that learns traits and grows with your level-ups.',
      x: '30% weaker, and only 1 tame per floor. If it falls, Tame on its remains brings it back at half health, never weaker. It learns a trait every few levels, every other level-up offers it a bonus, and it gets half of every flask you drink. Tame it to release it forever.'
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
      d: 'Hit every foe around you (corners too) for 1.5x damage and stun them 2 turns.',
      cd: 6
    }
  },
  exec: {
    bash: {
      n: 'Execute',
      d: 'No longer stuns. Instead: 2.5x damage, and foes left under 30% die. A kill resets it (once).',
      x: "Bosses can't be executed. The reset lasts 6 turns. A refunded Execute always goes on cooldown."
    }
  },
  assassin: {
    mark: {
      d: 'Marked kills no longer reset your second ability. Mark a foe within 7 tiles for 4 turns: 2.0x damage from all your hits; unmarked targets take 0.85x damage. Poison hurts your mark 1.5x. After killing it you go invisible for 2 turns.'
    }
  },
  bounty: {
    mark: {
      d: 'Mark a foe within 7 for 4 turns: 1.3x damage, 1.5x from poison. If it dies, the mark jumps to a nearby enemy within 4 tiles.'
    }
  },
  spellblade: {
    missile: {
      n: 'Spellstrike',
      d: 'Range drops to 2: a bolt for 0.85x spell power + 2, and your next 3 melee hits add your spell power. 1 mana.',
      r: 2,
      ch: 1
    }
  },
  archmage: {
    missile: {
      n: 'Arcane barrage',
      d: 'No aiming: a bolt at every awake foe in sight within 7 for 0.8x spell power + 2 each. Foes within 2 are knocked back. 2 mana.',
      x: 'Ignores armour. Sleeping foes are only hit within 3.',
      tg: 'none',
      r: 7,
      ch: 2
    }
  },
  deathsdoor: {
    whirl: {
      d: 'Costs 5 health instead: hit every foe around you for 1.5x to 4.0x damage, more as your health falls.',
      x: 'The health cost can kill you, so it asks you to press again first.'
    }
  },
  rampage: {
    whirl: {
      n: 'Rampage',
      d: 'No health cost: spin for 3 turns, hitting every foe around you for 1.0x damage each turn.',
      x: "You can't wait while spinning.",
      cd: 8
    }
  },
  horde: {
    raise: {
      d: 'Raise a corpse within 5, and the closest other one too, as thralls at 0.75x strength. Command up to 8. 1 charge.',
      x: 'Aim at an empty tile to send thralls to guard it, at yourself to call them back, or at a thrall to release it. Commands are free.'
    }
  },
  champion: {
    raise: {
      n: 'Raise champion',
      d: "Raise a champion at 1.75x the corpse's strength; it grows as you level. While it stands, raise up to 2 ordinary thralls. 1 charge.",
      x: 'To replace your champion, aim at it to release it, then raise another corpse. Aim at an empty tile to send your undead to guard it, or at yourself to call them back.'
    }
  },
  pack: {
    tame: {
      d: 'Keep up to 3 companions instead of 1; a bigger pack makes each weaker.',
      x: '0.8x strength with two, 0.7x with three.'
    }
  },
  soul: {
    tame: {
      d: 'One companion at 0.7x strength that learns traits. 1 tame per floor, for a new beast or to bring yours back.',
      x: 'Your fallen companion returns at half health, never weaker. Tame it twice to release it forever.'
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
    d: 'Your next melee hit heals half its damage. (does not take a turn)',
    cd: 6,
    tg: 'none',
    free: 1,
    gift: '+1 sight',
    st: { hp: 2 }
  },
  spider: {
    n: 'Web',
    d: 'Web a foe within 4: it loses 2 turns.',
    x: 'Bosses lose 1.',
    cd: 6,
    tg: 'foe',
    r: 4,
    gift: '+5% dodge',
    st: { dodge: 0.05 }
  },
  hound: {
    n: 'Fire breath',
    d: 'Breathe fire at a foe within 3: it and its neighbours take 1.2x damage and burn.',
    cd: 6,
    tg: 'foe',
    r: 3,
    gift: '+1 attack',
    st: { atk: 1 }
  },
  slime: {
    n: 'Acid touch',
    d: 'For 6 turns, each hit you land strips 1 armour. (does not take a turn)',
    cd: 9,
    tg: 'none',
    free: 1,
    gift: '+1 defense',
    st: { def: 1 }
  },
  troll: {
    n: 'Brute force',
    d: 'Your next melee hit deals 2.5x damage and stuns. (does not take a turn)',
    cd: 7,
    tg: 'none',
    free: 1,
    gift: 'you can smash cracked walls with your fists',
    st: { hp: 4 }
  },
  puffcap: {
    n: 'Spore cloud',
    d: 'Poison every foe within 2 for 4 turns.',
    cd: 8,
    tg: 'none',
    gift: '+4 max health',
    st: { hp: 4 }
  },
  ashcat: {
    n: 'Pounce',
    d: 'Pounce on a foe within 3 for 1.5x damage.',
    cd: 6,
    tg: 'foe',
    r: 3,
    gift: '+5% critical chance',
    st: { crit: 0.05 }
  },
  harpy: {
    n: 'Gust',
    d: 'Blow every foe next to you 2 tiles away.',
    x: 'Bosses and rooted foes stand firm.',
    cd: 7,
    tg: 'none',
    gift: 'gales never move you',
    st: {}
  },
  gorger: {
    n: 'Devour',
    d: 'Bite an adjacent foe for 1.5x damage and heal half of it.',
    cd: 8,
    tg: 'foe',
    r: 1,
    gift: '+6 max health',
    st: { hp: 6 }
  },
  boar: {
    n: 'Gore',
    d: 'Charge a foe within 4: 2.0x damage and a 1-turn stun.',
    cd: 8,
    tg: 'foe',
    r: 4,
    gift: '+1 defense',
    st: { def: 1 }
  },
  frostfang: {
    n: 'Frost nova',
    d: 'Freeze every foe around you for 2 turns.',
    cd: 9,
    tg: 'none',
    gift: 'ice never makes you slide',
    st: {}
  },
  cerbpup: {
    n: 'Three heads',
    d: 'Bite every foe around you for 1.5x damage and set them burning.',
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
    d: 'Your hits splash a fourth of their damage onto other adjacent foes. Each rank adds a fourth.',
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
  { id: 'brawler', n: 'Brawler', d: '+2 attack and +2 defense per rank while two or more foes are next to you.', max: 2 },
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
    d: 'Abilities recharge 1 turn faster.',
    dp: '+1 mana per floor.',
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
    d: 'Foes you have stunned take 50% more damage from you.',
    max: 1
  },
  {
    id: 'headsman',
    cls: 'knight',
    sub: 'exec',
    n: 'Headsman',
    d: 'Execute kills foes below 40% health instead of 30%.',
    max: 1
  },
  { id: 'sblock', cls: 'knight', n: 'Shield block', d: '20% chance to fully block an enemy attack.', max: 1 },
  {
    id: 'riposte',
    cls: 'knight',
    n: 'Counter',
    d: 'When hit in melee, 30% chance to strike straight back.',
    max: 1
  },
  { id: 'venom', cls: 'rogue', n: 'Venom blades', d: 'Your hits poison foes for 3 turns.', ab: 'tox', max: 1 },
  {
    id: 'cutthroat',
    cls: 'rogue',
    n: 'Cutthroat',
    d: 'Your criticals deal 2.5x damage instead of 2x.',
    max: 1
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
    d: 'Magic missile burns its target and the foes beside it.',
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
    max: 1
  },
  {
    id: 'lastb',
    cls: 'berserker',
    sub: 'deathsdoor',
    n: 'Last breath',
    d: 'Whirlwind cannot drop you below 1; hitting 3+ foes heals 10%.',
    max: 1
  },
  {
    id: 'unend',
    cls: 'berserker',
    sub: 'rampage',
    n: 'Unending',
    d: 'Rampage spins 5 turns; its first hit stuns enemies.',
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
    d: '+2 mana.',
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
    d: 'Kills within 2 turns of using an ability heal 1 per rank; elites heal 2.',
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
    d: "Sic 'em recharges 1 turn faster and stuns 1 turn.",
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
    d: 'Your pack is less weakened by its size: 0.9x strength with two companions, 0.8x with three.',
    x: 'Without it, two companions fight at 0.8x and three at 0.7x.',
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
    d: 'Tame works on sleeping beasts at any health, with 4 tames per floor.',
    x: 'Walk up to one before it wakes. Soulbond stays at 1 tame per floor.',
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
    d: 'Bone armour blocks 50% more. When it breaks, it deals your spell power to every foe around you.',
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
    d: 'Marked foes take 3.0x damage; a marked kill hides you 3 turns.',
    max: 1
  },
  {
    id: 'price',
    cls: 'rogue',
    sub: 'bounty',
    n: 'Price on their head',
    d: 'The mark jumps up to 6 tiles; marked kills drop double gold.',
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
    d: '25% of the base price of Coin shot lands where the foe stood, per rank. Nothing raises it.',
    max: 2
  },
  {
    id: 'skewer',
    cls: 'tamer',
    ab: 'spear',
    n: 'Skewer',
    d: 'The last 2 tiles of Spear throw both hit hard: 3.0x damage to the first foe there, 2.0x to a second one behind it.',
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
    d: 'Fireball gives 1 mana back for every 2 kills instead of 3.',
    max: 1
  },
  {
    id: 'hexer',
    cls: 'pyro',
    ab: 'curse',
    n: 'Hex master',
    d: 'Weakening curse lasts 8 turns, reaches 6 tiles, 25% stronger.',
    max: 1
  },
  {
    id: 'award',
    cls: 'pyro',
    ab: 'mshield',
    n: 'Deep freeze',
    d: 'Frost step freezes for 3 turns, and also freezes foes next to where you land.',
    x: 'A foe you have frozen before still freezes for 1 turn only.',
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
    d: 'Battle cry gives +4 defense for every foe next to you.',
    max: 1
  },
  {
    id: 'redthirst',
    cls: 'berserker',
    ab: 'blust',
    n: 'Red thirst',
    d: 'Bloodlust lasts for 9 hits or 10 turns and heals for half the damage.',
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
    d: 'Charge also hits every foe next to the one you strike.',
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
    d: 'Your Riposte deals 25% more damage per rank and stuns the foe.',
    max: 2
  },
  {
    id: 'weakpt',
    cls: 'rogue',
    ab: 'mark',
    n: 'Weak point',
    d: '+20% critical chance against marked foes, per rank.',
    max: 2
  },
  {
    id: 'shadow',
    cls: 'rogue',
    ab: 'step',
    n: 'Shadow strike',
    d: 'Your first melee hit after Shadowstep deals 25% more damage per rank.',
    max: 2
  },
  {
    id: 'strail',
    cls: 'rogue',
    ab: 'step',
    n: 'Smoke trail',
    d: 'Shadowstep stuns the foes next to where you stood for 1 turn.',
    max: 1
  },
  {
    id: 'ricochet',
    cls: 'rogue',
    ab: 'coin',
    n: 'Ricochet',
    d: 'Coin shot bounces to another foe within 3 tiles for half the damage.',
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
    d: 'Arcane barrage hits twice when only one foe is in its reach.',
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
    d: 'Frost step deals 0.4x your spell power per rank to the foes it freezes.',
    x: 'With Deep freeze also to those next to where you land.',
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
    d: 'Leap also hits every other foe around you where you land, for half the damage.',
    max: 1
  },
  {
    id: 'dread',
    cls: 'berserker',
    ab: 'cry',
    n: 'Dreadful roar',
    d: 'Battle cry stuns foes next to you for 2 turns.',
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
    d: 'When a foe slays one of your undead, the bones hold that foe: it loses its next turn. Not bosses.',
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
    d: 'When a death-marked foe dies, the mark jumps to the nearest foe.',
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
    d: "Sic 'em bites for 2x damage instead of 1.5x.",
    max: 1
  },
  {
    id: 'fetch',
    cls: 'tamer',
    ab: 'spear',
    n: 'Fetch!',
    d: 'Your companion fetches your spear at double speed, and when it brings it you can throw again at once.',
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
