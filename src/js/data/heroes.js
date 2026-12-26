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
    pas: 'Backstab: your melee hits always crit on foes that are stunned, asleep or unaware of you. So does your first melee hit on a poisoned foe. You always spot traps next to you.',
    pasx: 'A crit deals 2x damage. The poison crit works once until that poison wears off, also on guardians and the King; stunning those two is no sure crit. Poisoned foes also take 1 + 0.15x your attack for every step they walk.'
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
    pasx: 'After 3 calm turns (no damage dealt or taken), rage drops 1 a turn. The health Whirlwind costs counts as being hurt, the health Bloodlust costs does not.'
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
    pasx: 'They go for the foe you hit last. +1 defense per thrall (up to 2); each slain thrall heals you 3. Charges refill at fountains, +1 every other level-up and per elite slain.'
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
    pas: 'Tame weakened beasts; companions grow as you level and go for the foe you hit. You deal 1.25x damage to foes next to your companion.',
    pasx: 'A companion can share your tile, but gives no bonus damage from there. If your own hit would slay a tameable beast next to you and you have a tame left, it cowers for a turn instead.'
  }
};
const ABIL = {
  bash: {
    n: 'Shield bash',
    d: 'Hit the foes next to you (not diagonally) for 1.5x damage and stun them 1 turn.',
    x: "It also opens a guardian's or the King's guard: until your next turn is over, hits from any side deal full damage. Those two are only stunned if you hit their glowing side.",
    cd: 7,
    tg: 'none'
  },
  charge: {
    n: 'Charge',
    d: 'Rush up to 5 tiles in a line and hit the first foe in the way for 1.5x damage, knocking it back 1 tile.',
    x: 'Works without a foe too, to get away. It does not stun. Lava, companions and objects block the way, and a trap stops you and goes off.',
    cd: 8,
    tg: 'line',
    r: 5
  },
  smoke: { n: 'Smoke bomb', d: 'Stun foes within 3 tiles for 2 turns.', cd: 8, tg: 'none' },
  step: {
    n: 'Shadowstep',
    d: 'Teleport to a tile you can see within 5. Your next melee hit always crits. (does not take a turn)',
    x: 'The crit waits until you use it; a thrown knife uses it too, abilities do not. You can only go where you could also walk. A trap you land on goes off.',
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
    d: 'A 5x5 blast within 7 that deals {dmg} damage (1.0x spell power) and burns foes for 3 turns. It hurts and burns you as well. 2 mana.',
    // The number shown for {dmg} in its text.
    dv: () =>
      Math.round(RUN && RUN.active && P ? spP() * (1 + 0.25 * (P.perks.pyromania | 0)) * grim() : CLASSES.pyro.sp),
    x: 'Ignores armour. Breaks crates and cracked walls and lights kegs. Every 3rd foe that dies within 8 turns of being hit by it gives 1 mana back; summoned foes do not count.',
    cd: 2,
    tg: 'area',
    r: 7,
    ch: 2,
    ar: 2
  },
  leap: {
    n: 'Leap',
    d: 'Leap next to a foe within 5: 1.0x to 2.0x damage, more as your health falls, and stun it 1 turn.',
    x: 'There must be a free tile next to the foe. You come down on the glowing side of a guardian or the King if that is free; only there are they stunned.',
    cd: 6,
    tg: 'foe',
    r: 5
  },
  whirl: {
    n: 'Whirlwind',
    d: 'Hit every foe around you (all 8 tiles) for 1.0x damage. Costs 3 health, which gives 1 rage.',
    x: 'The cost never kills you: with 3 health or less it is free. Needs a foe around you.',
    cd: 3,
    tg: 'none'
  },
  raise: {
    n: 'Raise dead',
    d: 'Raise a corpse within 5 as a thrall that fights for you. The stronger the foe was and the more spell power you have, the stronger the thrall. 1 charge.',
    x: 'Aim at an empty tile to send thralls to guard it, at yourself to call them back, or at a thrall to release it. Commands are free. At your limit, the oldest thrall falls apart for the new one. A thrall that falls is gone for good. Bosses leave no corpse.',
    cd: 1,
    tg: 'corpse',
    r: 5,
    ch: 1
  },
  // Bone armour (9.5): the numbers are in mailOf (world/companions.js).
  bonearm: {
    n: 'Bone armour',
    d: 'Wear one of your undead within 7. It is gone, but its bones block damage equal to half the health it had left, and you gain a third of its attack.',
    x: 'At most half your own max health and half your own attack. It lasts until it breaks; a new one replaces it. Poison, burning and lava go through.',
    cd: 8,
    tg: 'ally',
    r: 7
  },
  item_bomb: { n: 'Fire bomb', d: '', cd: 0, tg: 'area', r: 4, ar: 1 },
  item_knives: { n: 'Throwing knives', d: '', cd: 0, tg: 'foe', r: 5 },
  item_net: { n: 'Weighted net', d: '', cd: 0, tg: 'foe', r: 4 },
  sic: {
    n: "Sic 'em",
    d: 'Every companion dashes to a foe within 6 and bites it for 1.5x its own attack.',
    x: 'It reaches companions up to 10 tiles away from you. Bosses take only half damage from companions.',
    cd: 5,
    tg: 'foe',
    r: 6
  },
  tame: {
    n: 'Tame',
    d: 'Tame a beast next to you that is at 40% health or less. 3 tames per floor.',
    x: "Rats, bats, spiders, slimes, hellhounds, puffcaps, ash cats, harpies, gorgers, cinder boars and frostfangs, but no elites. A cowering beast can be tamed even while Tame recharges. Use it on your fallen companion's remains to revive it at half health, 20% weaker each time. A new companion replaces the old one.",
    cd: 4,
    tg: 'foe',
    r: 1
  },
  mark: {
    n: 'Mark',
    d: 'Mark a foe within 7 for 4 turns. Your next hit on it deals 1.5x damage. If it dies while marked, your other ability is ready again.',
    x: 'Any hit of yours uses up the bonus, melee, ability or knife. Poison hurts a marked foe 1.5x all the time and does not use it up. Only one foe can be marked. A summoned foe can be marked, but its death readies nothing.',
    cd: 8,
    tg: 'foe',
    r: 7
  },
  coin: {
    n: 'Coin shot',
    d: 'Throw gold at a foe within 5: your attack + 0.6x the base price as damage, ignoring armour.',
    x: 'The base price is 8 gold + 3 per floor. Each throw on the same floor costs 5% more, without more damage. With too little gold you throw all you have, for less damage. As a Bounty hunter, its kills pay no bounty gold.',
    cd: 4,
    tg: 'foe',
    r: 5
  },
  // Its rules are in player/spear.js.
  spear: {
    n: 'Spear throw',
    d: 'Throw your spear 5 tiles in a line: 3.0x damage on the last tile, but only 0.5x to foes on the way. Until you have it back, your melee hits deal a third less damage.',
    x: 'Walk over it to pick it up, or use this again: your companion stops fighting and brings it (does not take a turn). It only recharges once you have it back. It flies over lava and water. It sticks in crates and kegs: crates crack, or break on the last tile, and kegs catch fire. Walls and other objects stop it early. It comes along to the next floor.',
    cd: 5,
    tg: 'line',
    r: 5
  },
  missile: {
    n: 'Magic missile',
    d: 'A bolt at a foe within 6 for 0.85x spell power + 2, ignoring armour. 1 mana.',
    cd: 1,
    tg: 'foe',
    r: 6,
    ch: 1
  },
  curse: {
    n: 'Weakening curse',
    d: 'Curse every foe in sight within 4 for 5 turns: no armour, they deal less damage and take more. No mana.',
    x: 'They deal 15% less and take 10% more, +1% each per spell power (up to 50% and 60%). Fireball, burning and poison get nothing from it. If two of them die before it ends, you get 1 mana back. It wakes sleepers.',
    cd: 12,
    tg: 'none'
  },
  mshield: {
    n: 'Frost step',
    d: 'Blink to a visible tile within 3 and freeze every foe that was around you (all 8 tiles) for 1 turn. Costs no mana.',
    x: 'No damage. Gives 1 mana if it freezes at least one foe that was never frozen before. Guardians and the Hollow King cannot be frozen.',
    cd: 7,
    tg: 'tile',
    r: 3
  },
  stance: {
    n: 'Brace',
    d: 'Block 50% of all enemy damage until your next turn. Your next attack deals that much more.',
    x: 'Only blows and attacks of foes are blocked, not traps, lava, poison or burning. At least 1 damage always gets through; a hit for 1 still adds 1 to your next attack. The stored damage waits until your next hit, with melee or an ability. Bracing again replaces it.',
    cd: 6,
    tg: 'none'
  },
  hook: {
    n: 'Chain hook',
    d: 'Drag a foe within 4 next to you and hit it for 0.75x damage. (does not take a turn)',
    x: 'Works on a foe already next to you too. Elites stop one tile short of you. If it lands on a trap, the trap hurts it. Bosses and rooted foes cannot be hooked.',
    cd: 6,
    tg: 'foe',
    r: 4
  },
  cry: {
    n: 'Battle cry',
    d: 'Every foe within 5 rushes you. Each gives 2 rage and heals 3% of your max health. For 8 turns: +3 defense per foe around you.',
    x: 'It wakes sleepers. Archers and casters come too, and only shoot if their way is blocked. Each foe can heal you only once, summoned foes never. Rooted foes stay where they are.',
    cd: 9,
    tg: 'none'
  },
  blust: {
    n: 'Bloodlust',
    d: "Costs 2 health. For 8 turns, your next 6 hits heal you for a third of their damage. Until it ends you can't wait.",
    x: 'Melee and ability hits count, one for every foe struck. It ends when the hits or the turns run out. Space only takes the stairs until then. The cost never kills you and gives no rage.',
    cd: 11,
    tg: 'none'
  },
  deton: {
    n: 'Detonate',
    d: 'Mark one of your undead within 7: after your next move it bursts, and all 8 tiles around it take 0.8x its max health + spell power. (does not take a turn)',
    x: 'It stands still until then; walk into it to swap places. The blast ignores armour. It hits your other undead in full and you for half. Slain early, it bursts at once.',
    cd: 3,
    tg: 'ally',
    r: 7
  },
  dmark: {
    n: 'Death mark',
    d: 'Mark a foe within 6 for 6 turns: your undead rush it at double speed and deal 1.2x damage to it.',
    x: 'Only your undead deal more, you do not. They leave everything else for it.',
    cd: 8,
    tg: 'foe',
    r: 6
  },
  sac: {
    n: 'Sacrifice',
    d: 'Sacrifice a companion next to you for good and keep a trophy: +3 max health, +1 attack, its gift, and its essence ability in place of this one.',
    x: "Every beast has its own gift and essence. Trophies add up, one per kind of beast: you can't tame that kind again this run. Use Tame twice on a later companion to swap essences.",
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
    d: 'A 3x3 poison cloud within 5 for 4 turns. Your first melee hit on a poisoned foe always crits.',
    x: '2 vials per floor, +1 every sixth level. Each turn in the cloud costs a foe 2 + 0.3x your attack, plus the poison itself, which lasts 1 turn longer outside. Armour does not help. Poison hurts a marked foe 1.5x. Never hurts you.',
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
      x: 'It recharges 1 turn faster.'
    },
    {
      id: 'exec',
      n: 'Executioner',
      tag: 'Aggression',
      d: 'Shield bash becomes Execute: 2.5x damage, and it kills foes left at 30% health or less.',
      x: 'No stun. Not diagonally. A kill readies it once more, for 6 turns; the second use always goes on cooldown. Bosses cannot be executed.'
    }
  ],
  rogue: [
    {
      id: 'assassin',
      n: 'Assassin',
      tag: 'Single target',
      d: 'All your hits on the marked foe deal 2x damage, and killing it hides you.',
      x: 'Multiplies with crits. Hidden for 2 more turns: foes lose you and your melee hits always crit. A marked kill no longer readies your other ability. Hits on unmarked foes deal 15% less.'
    },
    {
      id: 'bounty',
      n: 'Bounty hunter',
      tag: 'Crowds',
      d: 'All your hits on the marked foe deal 1.3x damage; when it dies, the mark jumps on.',
      x: 'It jumps to the nearest foe within 4 for 4 more turns. A marked kill pays gold (not with Coin shot) and readies your other ability. Summoned foes give neither.'
    }
  ],
  pyro: [
    {
      id: 'spellblade',
      n: 'Spellblade',
      tag: 'Melee mage',
      d: 'Magic missile becomes Spellstrike: only 2 tiles of reach, but it powers your next 3 melee hits.',
      x: 'Each of them adds your spell power.'
    },
    {
      id: 'archmage',
      n: 'Archmage',
      tag: 'Caster',
      d: 'Magic missile becomes Arcane barrage: a bolt at every foe in sight within 7.',
      x: '2 mana. A lone foe takes half damage. Your mana pool grows by 2.'
    }
  ],
  berserker: [
    {
      id: 'deathsdoor',
      n: "Death's door",
      tag: 'Gambler',
      d: 'Whirlwind costs 5 health but hits 1.5x to 4x near death.',
      x: 'The cost can kill you. It still gives 1 rage.'
    },
    {
      id: 'rampage',
      n: 'Rampage',
      tag: 'Mobile',
      d: 'Whirlwind becomes a 3-turn spin with no health cost.',
      x: 'Hits now and at the end of each of the next 2 turns, wherever you go. You cannot wait while spinning. Recharges in 8 turns.'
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
      x: 'It has 30% less health and attack, and you get only 1 tame per floor. If it falls, Tame on its remains brings it back at half health, never weaker; leave the floor without it and it is gone. It learns a trait every few levels, every other level-up offers it a bonus, and it gets half of every flask you drink. Use Tame on it twice to release it forever.'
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
      d: 'Hit every foe around you (all 8 tiles) for 1.5x damage and stun them 2 turns.',
      x: "It also opens a guardian's or the King's guard: until your next turn is over, hits from any side deal full damage. Those two are only stunned if you hit their glowing side, for 1 turn.",
      cd: 6
    }
  },
  exec: {
    bash: {
      n: 'Execute',
      d: 'Hit the foes next to you (not diagonally) for 2.5x damage and kill those left at 30% health or less. A kill readies it once more. No stun.',
      x: "The second use must come within 6 turns and always goes on cooldown. Bosses can't be executed, but it opens a guardian's or the King's guard: until your next turn is over, hits from any side deal full damage."
    }
  },
  assassin: {
    mark: {
      d: 'Mark a foe within 7 for 4 turns: all your hits on it deal 2.0x damage. Killing it hides you for 2 turns.',
      x: 'Multiplies with crits. While hidden, foes lose you and your melee hits always crit. Hits on unmarked foes deal 15% less. Poison hurts your mark 1.5x. A marked kill does not ready your other ability.'
    }
  },
  bounty: {
    mark: {
      d: 'Mark a foe within 7 for 4 turns: all your hits on it deal 1.3x damage. When it dies, the mark jumps to the nearest foe within 4.',
      x: 'A marked kill pays gold (not with Coin shot) and readies your other ability. Summoned foes give neither. Poison hurts your mark 1.5x.'
    }
  },
  spellblade: {
    missile: {
      n: 'Spellstrike',
      d: 'A bolt at a foe within 2 for 0.85x spell power + 2, and your next 3 melee hits add your spell power. 1 mana.',
      x: 'The bolt ignores armour, the melee hits do not. The charge waits until you use it; casting again sets it back to 3, it does not add up.',
      r: 2,
      ch: 1
    }
  },
  archmage: {
    missile: {
      n: 'Arcane barrage',
      d: 'No aiming: a bolt at every foe in sight within 7, asleep or awake, for 0.8x spell power + 2 each. A lone foe takes only half. 2 mana.',
      x: 'Ignores armour. Wakes sleeping foes, who take 1.5x damage. No push. Never a critical hit.',
      tg: 'none',
      r: 7,
      ch: 2
    }
  },
  deathsdoor: {
    whirl: {
      d: 'Hit every foe around you (all 8 tiles) for 1.5x to 4.0x damage, more as your health falls. Costs 5 health.',
      x: 'The cost can kill you, so then it asks you to press again first. It gives 1 rage.'
    }
  },
  rampage: {
    whirl: {
      n: 'Rampage',
      d: 'Spin for 3 turns, hitting every foe around you (all 8 tiles) for 1.0x damage each turn. No health cost.',
      x: "It hits now and at the end of your next 2 turns, wherever you go. You can't wait while spinning.",
      cd: 8
    }
  },
  horde: {
    raise: {
      d: 'Raise a corpse within 5, and the closest other one too, as thralls at 0.75x strength. Command up to 8. 1 charge.',
      x: 'The second corpse must also be within 5 of you. Aim at an empty tile to send thralls to guard it, at yourself to call them back, or at a thrall to release it. Commands are free. At your limit, the oldest thrall falls apart. A thrall that falls is gone for good.'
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
      d: 'Tame a beast next to you that is at 40% health or less, up to 3 companions at once. 3 tames per floor.',
      x: 'Each has 0.8x strength with two, 0.7x with three. A fourth replaces the oldest. No elites. A cowering beast can be tamed even while Tame recharges. Use it on fallen remains to revive that companion at half health, 20% weaker each time.'
    }
  },
  soul: {
    tame: {
      d: 'Tame a beast next to you that is at 40% health or less. One companion at 0.7x strength that learns traits. 1 tame per floor.',
      x: 'The same tame brings a fallen companion back: use it on the remains for half health, never weaker. Use it on your living companion twice to release it forever. No elites. A cowering beast can be tamed even while Tame recharges.'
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
    d: 'Web a foe within 4: it loses 2 turns.',
    x: 'Guardians and the King are immune, the lords of Hell lose 1.',
    cd: 6,
    tg: 'foe',
    r: 4,
    gift: '+5% dodge',
    st: { dodge: 0.05 }
  },
  hound: {
    n: 'Fire breath',
    d: 'Breathe fire at a foe within 3: it and the foes around it take 1.2x damage and burn for 3 turns.',
    cd: 6,
    tg: 'foe',
    r: 3,
    gift: '+1 attack',
    st: { atk: 1 }
  },
  slime: {
    n: 'Acid touch',
    d: 'For 6 turns, each melee hit you land strips 1 armour. (does not take a turn)',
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
    x: 'Not guardians or the King.',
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
    d: 'Your melee hits splash a fourth of their damage onto the other foes next to you (not diagonally). Each rank adds a fourth.',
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
  { id: 'brawler', n: 'Brawler', d: '+2 attack and +2 defense per rank while two or more foes are next to you (not diagonally).', max: 2 },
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
    d: 'Your melee crits deal 2.5x damage instead of 2x.',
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
    max: 1
  },
  {
    id: 'lastb',
    cls: 'berserker',
    sub: 'deathsdoor',
    n: 'Last breath',
    d: 'Whirlwind cannot drop you below 1 health, and heals 10% of your max health when it hits 3 or more foes.',
    max: 1
  },
  {
    id: 'unend',
    cls: 'berserker',
    sub: 'rampage',
    n: 'Unending',
    d: 'Rampage spins 5 turns instead of 3, and its first hit stuns for 1 turn.',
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
    d: 'Your hits on the marked foe deal 3.0x damage instead of 2x, and killing it hides you for 3 turns instead of 2.',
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
    d: 'Weakening curse lasts 8 turns instead of 5, reaches 6 tiles instead of 4, and is 25% stronger.',
    max: 1
  },
  {
    id: 'award',
    cls: 'pyro',
    ab: 'mshield',
    n: 'Deep freeze',
    d: 'Frost step freezes for 2 turns, and also freezes every foe around where you land.',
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
    d: 'Bloodlust lasts 9 hits or 10 turns (was 6 or 8) and heals half the damage instead of a third.',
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
    d: 'Charge also hits every foe around the one you strike, for the same damage.',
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
    d: '+20% critical chance for your melee hits on the marked foe, per rank.',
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
    d: 'Shadowstep stuns the foes around the tile you left for 1 turn.',
    x: 'That also makes your melee hits on them crit. Guardians and the King resist it.',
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
    x: 'Also to guardians and the Hollow King, who cannot be frozen. With Deep freeze also around where you land.',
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
    d: 'When a death-marked foe dies, the mark jumps to the nearest foe in sight within 6 tiles, for 6 turns.',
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
