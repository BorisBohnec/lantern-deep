const CLASSES = {
  knight: {
    n: 'Knight',
    hp: 32,
    atk: 4,
    def: 2,
    crit: 0.05,
    dodge: 0,
    vis: 6,
    abs: ['bash', 'charge'],
    sig: 'bash',
    flex: ['charge', 'stance', 'hook'],
    cost: 0,
    pas: 'Bulwark: +1 attack for every 2 points of defense.'
  },
  rogue: {
    n: 'Rogue',
    hp: 26,
    atk: 5,
    def: 1,
    crit: 0.2,
    dodge: 0.15,
    vis: 7,
    abs: ['mark', 'step'],
    sig: 'mark',
    flex: ['step', 'coin', 'tox'],
    cost: 80,
    pas: 'Backstab: hits on stunned foes, or foes that have not noticed you, are always critical. Keen eyes: you always spot traps next to you.'
  },
  pyro: {
    n: 'Mage',
    hp: 24,
    atk: 4,
    def: 1,
    crit: 0.05,
    dodge: 0.05,
    vis: 6,
    abs: ['missile', 'ball'],
    sig: 'missile',
    flex: ['ball', 'curse', 'mshield'],
    cost: 150,
    sp: 7,
    pas: 'Mana: 4 at level 1 and one more every third level. Magic missile costs 1, Fireball 2. When you run dry, mana trickles back: 1 every 10 turns. It refills on new floors and at fountains, and you gain one on level-up and for every elite slain. Spell power grows by 2 each level.'
  },
  berserker: {
    n: 'Berserker',
    hp: 30,
    atk: 5,
    def: 0,
    crit: 0.05,
    dodge: 0,
    vis: 6,
    abs: ['whirl', 'leap'],
    sig: 'whirl',
    flex: ['leap', 'cry', 'blust'],
    cost: 200,
    pas: 'Rage: every turn you take damage gives +1 attack, up to +10. After 3 turns without dealing or taking damage, rage fades by 1 each turn.'
  },
  necro: {
    n: 'Necromancer',
    hp: 27,
    atk: 3,
    def: 1,
    crit: 0.05,
    dodge: 0.05,
    vis: 6,
    abs: ['raise', 'merge'],
    sig: 'raise',
    flex: ['merge', 'deton', 'dmark'],
    cost: 250,
    sp: 6,
    pas: 'Raise dead uses bone charges: 4 a floor, refilled on new floors and at fountains, +1 on level-up and when you slay an elite. A risen thrall is as strong as the foe it was. Command four at most. Thralls chase whatever you hit until it dies, and you can send them to guard a spot. Blasts and traps hurt them. Each thrall gives you +1 defense (up to 2), and each slain thrall heals you for 3. Spell power grows by 1 each level.'
  },
  tamer: {
    n: 'Beast tamer',
    hp: 26,
    atk: 3,
    def: 1,
    crit: 0.05,
    dodge: 0.08,
    vis: 6,
    abs: ['tame', 'sic'],
    sig: 'tame',
    flex: ['sic', 'sac', 'snare'],
    cost: 300,
    pas: 'Starts alone: tame your first companion from a weakened beast. Your companion grows as you level and can share your tile to fight beside you in corridors. If it falls, Tame its remains to bring it back weaker. A blow that would kill a tameable beast next to you leaves it cowering for one turn so you can Tame it. Your hits deal 25% more to foes next to your companion.'
  }
};
const ABIL = {
  bash: {
    n: 'Shield bash',
    d: 'Hit every adjacent foe for 1.5x damage and stun it for 1 turn.',
    cd: 7,
    tg: 'none'
  },
  charge: {
    n: 'Charge',
    d: 'Aim along a straight line up to 5 tiles and rush there. A foe in the way takes 1.5x damage and is knocked back.',
    cd: 8,
    tg: 'line',
    r: 5
  },
  smoke: { n: 'Smoke bomb', d: 'Stun foes within 3 tiles for 2 turns.', cd: 8, tg: 'none' },
  step: {
    n: 'Shadowstep',
    d: 'Aim at a visible tile up to 5 away and reappear there. It takes no time: nothing else moves before you act again. Your next hit is critical.',
    cd: 11,
    tg: 'tile',
    r: 5
  },
  bolt: {
    n: 'Firebolt',
    d: 'No aiming: hurls fire at the nearest foe you can see within 8 tiles for 1.2x your spell power + 2, ignoring armour, and it burns. 1 charge.',
    cd: 1,
    tg: 'none',
    r: 8,
    ch: 1,
    charges: 4
  },
  ball: {
    n: 'Fireball',
    d: 'Aim at a tile within 7: a fireball lands there after your next move and blasts the 5 by 5 area for your full spell power, setting it burning. Every foe it kills, by blast or by burning, gives you 1 mana back. It hurts you and your allies too. 1 mana.',
    cd: 2,
    tg: 'area',
    r: 7,
    ch: 1,
    ar: 2
  },
  leap: {
    n: 'Leap',
    d: 'Aim at a foe up to 5 tiles away: land beside it, stun it for 1 turn and hit it for 1.5x damage, rising to 3x the lower your health is.',
    cd: 6,
    tg: 'foe',
    r: 5
  },
  whirl: {
    n: 'Whirlwind',
    d: 'Hit every foe around you, diagonals included. Costs 3 health, which feeds your rage.',
    cd: 3,
    tg: 'none'
  },
  raise: {
    n: 'Raise dead',
    d: 'Aim at a corpse within 5 tiles to raise it (1 charge): it rises as a skeleton as strong as the foe it was. Aim at an empty spot to send your thralls there to guard it, at yourself to call them back, or at a thrall to release it. Commands cost no charge.',
    cd: 1,
    tg: 'corpse',
    r: 5,
    ch: 1
  },
  merge: {
    n: 'Bone merge',
    d: 'Fuse every ordinary thrall into one bone giant: as strong as the best of them plus a share of the rest, fully healed. Foes next to a giant attack it first. Giants cannot merge again.',
    cd: 5,
    tg: 'none'
  },
  item_bomb: { n: 'Fire bomb', d: '', cd: 0, tg: 'area', r: 4, ar: 1 },
  item_knives: { n: 'Throwing knives', d: '', cd: 0, tg: 'foe', r: 5 },
  item_net: { n: 'Weighted net', d: '', cd: 0, tg: 'foe', r: 4 },
  sic: {
    n: "Sic 'em",
    d: 'Aim at a foe you can see within 6 tiles: every companion dashes to it from wherever it is and bites for 1.5x damage.',
    cd: 5,
    tg: 'foe',
    r: 6
  },
  tame: {
    n: 'Tame',
    d: "3 uses per floor. Aim at an adjacent beast below 40% health (rat, bat, spider, slime, troll, hellhound or a wild beast of Hell), or one cowering after a finishing blow (that works even while Tame recharges). It joins you at full health, replacing your old companion. Or aim at your fallen companion's remains to bring it back at half health, 20% weaker each time.",
    cd: 4,
    tg: 'foe',
    r: 1
  },
  mark: {
    n: 'Mark',
    d: 'Takes a turn. Mark a foe within 7 tiles for 4 turns: your next hit on it deals 50% more. The bonus is extra damage on top of everything else, criticals included. If it dies while marked, your other ability is ready again at once (not from summoned minions).',
    cd: 8,
    tg: 'foe',
    r: 7
  },
  coin: {
    n: 'Coin shot',
    d: 'Throw a fistful of gold at a foe within 5 tiles: your attack plus 3 damage for every 5 gold thrown, ignoring armour. You throw up to 8 gold plus 3 per floor, and half of it lands where the foe stood.',
    cd: 3,
    tg: 'foe',
    r: 5
  },
  snare: {
    n: 'Snare',
    d: 'Takes no time. Hide a snare on an open tile within 4. The first foe to step on it takes 2.5x your attack and is stunned for 3 turns. Three snares at most.',
    cd: 5,
    tg: 'tile',
    r: 4
  },
  missile: {
    n: 'Magic missile',
    d: 'Aim at a foe within 6 tiles: a bolt that never misses, for 85% of your spell power + 2, ignoring armour. 1 mana.',
    cd: 1,
    tg: 'foe',
    r: 6,
    ch: 1
  },
  curse: {
    n: 'Weakening curse',
    d: 'No mana needed. Every foe you can see within 4 tiles is cursed for 5 turns: it loses all its armour, deals 15% less damage and takes 10% more, plus 1% more of each per point of spell power (up to 50% and 60%). If two foes cursed by the same cast die, you get 1 mana back.',
    cd: 12,
    tg: 'none'
  },
  mshield: {
    n: 'Mana shield',
    d: 'Costs 10% of your max health, no mana. For 12 turns a ward blocks 75% of the next 4 enemy attacks or death blasts (not traps, lava or other hazards). Every 2 hits it blocks give back 1 mana.',
    cd: 16,
    tg: 'none'
  },
  stance: {
    n: 'Iron stance',
    d: 'Toggle, takes no time. You block 60% of every melee hit (at least 1) and the attacker takes what you blocked. While you hold it, foes get 2 turns for every step you take, and Shield bash (Execute) recharges twice as fast. Use it again to drop the stance.',
    cd: 1,
    tg: 'none'
  },
  hook: {
    n: 'Chain hook',
    d: 'Aim at a foe within 4 tiles: drag it next to you and hit it for half your attack. Elites come 1 tile less. Bosses are too heavy.',
    cd: 6,
    tg: 'foe',
    r: 4
  },
  cry: {
    n: 'Battle cry',
    d: 'Every foe within 5 tiles wakes and rushes at you, your rage jumps to full and you heal 10% of your max health. For 8 turns you gain +3 defense for every foe next to you.',
    cd: 9,
    tg: 'none'
  },
  blust: {
    n: 'Bloodlust',
    d: 'Your next 6 hits heal you for a third of the damage they deal. Until then you cannot wait: Space only takes the stairs.',
    cd: 11,
    tg: 'none'
  },
  deton: {
    n: 'Detonate',
    d: 'Aim at one of your undead within 7 tiles: it bursts for 80% of its max health plus your spell power, hitting everything next to it, you and your other undead included. Bone giants burst wider. It leaves no corpse.',
    cd: 3,
    tg: 'ally',
    r: 7
  },
  dmark: {
    n: 'Death mark',
    d: 'Costs 8% of your max health. Curse a foe within 6 tiles for 6 turns: your undead go for it and deal 30% more damage to it, and if it dies in that time it rises at once as your thrall, without a bone charge.',
    cd: 8,
    tg: 'foe',
    r: 6
  },
  sac: {
    n: 'Sacrifice',
    d: 'Aim at an adjacent companion to sacrifice it for good: you absorb a little of its strength (max health and attack, plus a lasting gift of its kind), and this slot becomes its essence ability. You can never tame that kind of beast again this run. Later, use Tame twice on a companion to take a new essence instead.',
    cd: 4,
    tg: 'pet',
    r: 1
  },
  bait: {
    n: 'Bait',
    d: 'Toss meat on an open tile within 5. Beasts that can see it go and eat it for 3 turns instead of fighting (other foes ignore it). A beast that has eaten can be tamed below 60% health instead of 40%.',
    cd: 8,
    tg: 'tile',
    r: 5
  },
  tox: {
    n: 'Toxic vial',
    d: '2 vials per floor, and a kill on a marked foe brews one back. Aim at a tile within 5: the vial shatters into a 3 by 3 poison cloud that lasts 4 turns. Every foe inside is poisoned each turn, on top of Venom blades. It never hurts you or your allies.',
    cd: 7,
    tg: 'area',
    r: 5,
    ar: 1
  },
  drain: {
    n: 'Life drain',
    d: 'Aim at a foe within 5 tiles: your spell power in damage, ignoring armour, and you heal for half of it.',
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
      d: 'Shield bash hits every foe around you, diagonals too, and stuns them for 2 turns. Slow and safe: stun them and wear them down.',
      pairs: 'Iron stance'
    },
    {
      id: 'exec',
      n: 'Executioner',
      tag: 'Aggression',
      d: 'Shield bash becomes Execute: it stops stunning and hits for 2.5x. A foe it leaves below 30% health is executed on the spot. If Execute kills anything, it is ready again at once, but only once: the next use always goes on cooldown. Bosses cannot be executed.',
      pairs: 'Chain hook: pull a wounded foe in, then execute it'
    }
  ],
  rogue: [
    {
      id: 'assassin',
      n: 'Assassin',
      tag: 'Single target',
      d: 'A marked foe takes double damage from every one of your hits, on top of criticals. Killing it hides you for 2 more turns: foes lose track of you, and your hits are backstabs. A marked kill no longer makes your other ability ready again, and your hits on foes that are not marked deal 15% less.',
      pairs: 'Venom blades and Coin shot'
    },
    {
      id: 'bounty',
      n: 'Bounty hunter',
      tag: 'Crowds',
      d: 'A marked foe takes 30% more from every hit. When it dies, the foes next to it take your attack in damage, it drops extra gold, your other ability is ready again, and the mark jumps to the nearest foe within 4 tiles.',
      pairs: 'Toxic vial, and Shadowstep with Ghost (Bounty hunter only)'
    }
  ],
  pyro: [
    {
      id: 'spellblade',
      n: 'Spellblade',
      tag: 'Melee mage',
      d: 'Magic missile becomes Spellstrike: only 2 tiles of reach, but it charges your weapon: your next 3 melee hits add your spell power.',
      pairs: 'Mana shield and Weakening curse'
    },
    {
      id: 'archmage',
      n: 'Archmage',
      tag: 'Caster',
      d: 'Magic missile becomes Arcane barrage: 2 mana for one bolt at every awake foe in sight that knocks close foes back a step, and your mana pool grows by 2. You clear rooms from range, but you can still run dry.',
      pairs: 'Fireball'
    }
  ],
  berserker: [
    {
      id: 'deathsdoor',
      n: "Death's door",
      tag: 'Gambler',
      d: 'Whirlwind costs 5 health, and that can kill you, but it hits far harder: 1.5x, rising to 4x near death.',
      pairs: 'Bloodlust and your Rage'
    },
    {
      id: 'rampage',
      n: 'Rampage',
      tag: 'Mobile',
      d: 'Whirlwind becomes a 3-turn spin with no health cost: it hits everything around you now and at the end of each of the next 2 turns, wherever you go. You cannot wait while spinning.',
      pairs: 'Leap and Battle cry'
    }
  ],
  necro: [
    {
      id: 'horde',
      n: 'Horde',
      tag: 'Swarm',
      d: 'Command up to 8 thralls, each 25% weaker, that crumble to dust after 150 turns. With no bone charges and no thralls left, Raise dead still raises one for free.',
      pairs: 'Detonate and Bone merge'
    },
    {
      id: 'champion',
      n: 'Bone champion',
      tag: 'One giant',
      d: "Command a single thrall that rises at 2.5 times the strength, grows as you level, draws foes onto itself and keeps the dead foe's way of fighting: a raised archer still shoots, a hellhound is still fast and burns. Raising a new one replaces it, and it alone gives you the full +2 defense of your thralls. Bone merge becomes Feed: corpses make your champion bigger for good.",
      pairs: 'Bone merge (as Feed)'
    }
  ],
  tamer: [
    {
      id: 'pack',
      n: 'Packmaster',
      tag: 'Pack',
      d: "Lead up to 3 companions. The bigger the pack, the weaker each one: 20% weaker with two, 30% with three. Taming adds to the pack instead of replacing, and Sic 'em sends every one of them.",
      pairs: "Sic 'em"
    },
    {
      id: 'soul',
      n: 'Soulbond',
      tag: 'One bond',
      d: 'A single companion, 10% weaker, that never dies for good: at 0 health it goes down for 15 turns (5 more each time on the same floor), then gets back up at 40% health. It learns a new trait every few levels, based on what kind of beast it is, and every level-up perk shows the bonus it gives your companion. It also gets half the healing of every flask you drink. Use Tame on it to release it forever.',
      pairs: 'Sacrifice'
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
      d: 'Hit every foe around you, diagonals included, for 1.5x damage and stun them for 2 turns.',
      cd: 6
    }
  },
  exec: {
    bash: {
      n: 'Execute',
      d: 'Hit every adjacent foe for 2.5x damage, no stun. A foe left below 30% health is executed on the spot (not bosses). If this kills anything, Execute is ready again at once, but only once: the next use always goes on cooldown.'
    }
  },
  assassin: {
    mark: {
      d: 'Takes a turn. Mark a foe within 7 tiles for 4 turns: it takes double damage from all your hits, on top of criticals (a critical on it deals 4x). Killing it while marked hides you for 2 more turns: foes lose track of you, and your hits are backstabs. A marked kill does not make your other ability ready again.'
    }
  },
  bounty: {
    mark: {
      d: 'Takes a turn. Mark a foe within 7 tiles for 4 turns: it takes 30% more from all your hits, on top of criticals. When a marked foe dies, the foes next to it take your attack in damage (ignoring armour), it drops extra gold, your other ability is ready again (not from summoned minions), and the mark jumps to the nearest foe within 4 tiles.'
    }
  },
  spellblade: {
    missile: {
      n: 'Spellstrike',
      d: 'Aim at a foe within 2 tiles: a bolt for 85% of your spell power + 2, ignoring armour, and it charges your weapon: your next 3 melee hits add your spell power. 1 mana.',
      r: 2,
      ch: 1
    }
  },
  archmage: {
    missile: {
      n: 'Arcane barrage',
      d: 'No aiming: one bolt at every awake foe in sight within 7 tiles (and any foe within 3), each for 80% of your spell power + 2, ignoring armour, and foes within 2 tiles are knocked back a step. Sleeping foes further off are left alone. 2 mana.',
      tg: 'none',
      r: 7,
      ch: 2
    }
  },
  deathsdoor: {
    whirl: {
      d: 'Hit every foe around you, diagonals included, for 1.5x your attack, rising to 4x the lower your health is. Costs 5 health, and that can kill you.'
    }
  },
  rampage: {
    whirl: {
      n: 'Rampage',
      d: 'A 3-turn spin with no health cost: you hit every foe around you, diagonals included, right away and at the end of each of the next 2 turns. You cannot wait while spinning.',
      cd: 8
    }
  },
  horde: {
    raise: {
      d: 'Aim at a corpse within 5 tiles to raise it (1 charge): it rises as a thrall, 25% weaker than usual, and crumbles after 150 turns. Command 8 at most. With no charges and no thralls, the raise is free. Aim at an empty spot to send your thralls there, at yourself to call them back, or at a thrall to release it.'
    }
  },
  champion: {
    raise: {
      n: 'Raise champion',
      d: 'Aim at a corpse within 5 tiles (1 charge): it rises as your champion at 2.5 times the strength, fights the way that foe did, and grows as you level. A new champion replaces the old one. Aim at an empty spot to send it there, at yourself to call it back.'
    },
    merge: {
      n: 'Feed',
      d: 'Your champion devours every corpse within 3 tiles of it: each one makes it 10% stronger and tougher for good (up to double), and heals it. With no corpse nearby it eats a bone charge instead, for 5%.',
      cd: 4
    }
  },
  pack: {
    tame: {
      d: "3 uses per floor. Aim at an adjacent beast below 40% health, or one cowering after a finishing blow (that works even while Tame recharges). It joins your pack, up to 3 companions; the bigger the pack, the weaker each one. Or aim at a fallen companion's remains to bring it back at half health, 20% weaker each time."
    }
  },
  soul: {
    tame: {
      d: '3 uses per floor. Aim at an adjacent beast below 40% health, or one cowering after a finishing blow. It becomes your soulbound companion, replacing the old one. Aim Tame at your own companion twice to release it forever: you can never tame that kind of beast again this run.'
    }
  }
};
const SUBPERK = {
  spellblade: 'wildfire',
  archmage: 'wildfire',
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
const ESS = {
  rat: {
    n: 'Scurry',
    d: 'Takes no time. Dart to an open tile within 2 that you can walk to.',
    cd: 5,
    tg: 'tile',
    r: 2,
    free: 1,
    gift: 'you spot traps right next to you',
    st: { hp: 2 }
  },
  bat: {
    n: 'Blood bite',
    d: 'Takes no time. Your next melee hit heals you for half the damage it deals.',
    cd: 6,
    tg: 'none',
    free: 1,
    gift: '+1 sight',
    st: { hp: 2 }
  },
  spider: {
    n: 'Web',
    d: 'Aim at a foe within 4: it is stuck in a web and cannot act for 2 turns (bosses for 1).',
    cd: 6,
    tg: 'foe',
    r: 4,
    gift: '+5% dodge',
    st: { dodge: 0.05 }
  },
  hound: {
    n: 'Fire breath',
    d: 'Aim at a foe within 3: it and every foe next to it take 1.2x your attack and catch fire.',
    cd: 6,
    tg: 'foe',
    r: 3,
    gift: '+1 attack',
    st: { atk: 1 }
  },
  slime: {
    n: 'Acid touch',
    d: 'For 6 turns, every hit you land strips 1 armour from the foe.',
    cd: 9,
    tg: 'none',
    free: 1,
    gift: '+1 defense',
    st: { def: 1 }
  },
  troll: {
    n: 'Brute force',
    d: 'Takes no time. Your next melee hit deals 2.5x damage and stuns for 1 turn.',
    cd: 7,
    tg: 'none',
    free: 1,
    gift: 'you can smash cracked walls with your fists',
    st: { hp: 4 }
  },
  ashcat: {
    n: 'Pounce',
    d: 'Aim at a foe within 3: leap next to it and strike for 1.5x your attack.',
    cd: 6,
    tg: 'foe',
    r: 3,
    gift: '+5% critical chance',
    st: { crit: 0.05 }
  },
  harpy: {
    n: 'Gust',
    d: 'Every foe next to you, diagonals too, is blown 2 tiles away.',
    cd: 7,
    tg: 'none',
    gift: 'gales never move you',
    st: {}
  },
  gorger: {
    n: 'Devour',
    d: 'Aim at an adjacent foe: bite it for 1.5x your attack and heal half the damage you deal.',
    cd: 8,
    tg: 'foe',
    r: 1,
    gift: '+6 max health',
    st: { hp: 6 }
  },
  boar: {
    n: 'Gore',
    d: 'Aim at a foe within 4: charge next to it, strike for 2x your attack and stun it for 1 turn.',
    cd: 8,
    tg: 'foe',
    r: 4,
    gift: '+1 defense',
    st: { def: 1 }
  },
  frostfang: {
    n: 'Frost nova',
    d: 'Every foe around you, diagonals too, is frozen for 2 turns.',
    cd: 9,
    tg: 'none',
    gift: 'ice never makes you slide',
    st: {}
  },
  cerbpup: {
    n: 'Three heads',
    d: 'Bite every foe around you, diagonals too, for 1.5x your attack and set them burning.',
    cd: 6,
    tg: 'none',
    gift: '+1 attack and +1 defense',
    st: { atk: 1, def: 1 }
  },
  wolf: {
    n: 'Howl',
    d: 'Takes no time. +3 attack for 6 turns.',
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
        d: `${e.d} Essence of the ${(BEAST[k] || { n: k }).n}. To take a new essence, use Tame twice on an adjacent companion.`,
        cd: e.cd,
        tg: e.tg,
        r: e.r || 1
      }
    : null;
};
const essB = k => !!(P && P.essB && P.essB[k]);
let ABIL0 = null;
function applySub(sub) {
  if (!ABIL0) ABIL0 = JSON.parse(JSON.stringify(ABIL));
  for (const k in ABIL0) ABIL[k] = Object.assign({}, ABIL0[k], (SUBAB[sub] || {})[k] || {});
  if (sub === 'spellblade' && TUNE('sbCost')) ABIL.missile.ch = TUNE('sbCost');
  if (P && P.ess && ESS[P.ess]) ABIL.sac = Object.assign({}, ABIL0.sac, essAb(P.ess));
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
const thrallCap = () => (P.sub === 'champion' ? 1 : P.sub === 'horde' ? (P.perks.legion ? 10 : 8) : 4);
const petCap = () => (P.sub === 'pack' ? 3 : 1);
const packMul = () => {
  const n = RUN && RUN.allies ? RUN.allies.filter(a => a.pet && !a.dead).length : 1,
    w = n >= 3 ? TUNE('packW') || 0.7 : n === 2 ? 0.8 : 1;
  return Math.min(1, w + (P.perks.packtac ? 0.1 : 0));
};
const rageCap = () => (P.perks.fury ? 15 : 10);
const noTameK = k => !!((RUN.noTame && RUN.noTame[k]) || (RUN.banned && RUN.banned[k]));
const PERKS = [
  {
    id: 'vigor',
    n: 'Vigor',
    d: '+8 max health and heal 8.',
    max: 9,
    ap: p => {
      const v = gainMhp(8);
      p.hp = Math.min(p.mhp, p.hp + v);
    }
  },
  {
    id: 'str',
    n: 'Strength',
    d: '+1 attack.',
    max: 9,
    ap: p => {
      p.atk++;
    }
  },
  {
    id: 'tough',
    n: 'Toughness',
    d: '+1 defense.',
    max: 3,
    ap: p => {
      p.def++;
    }
  },
  {
    id: 'keen',
    n: 'Keen edge',
    d: '+10% critical chance. Criticals deal double damage.',
    max: 4,
    ap: p => {
      p.crit += 0.1;
    }
  },
  {
    id: 'nimble',
    n: 'Nimble',
    d: '+8% chance to dodge attacks.',
    max: 4,
    ap: p => {
      p.dodge += 0.08;
    }
  },
  { id: 'blood', n: 'Bloodthirst', d: 'Heal 1 whenever you slay a foe. Each rank adds 1.', max: 3 },
  { id: 'thorns', n: 'Thorns', d: 'Foes that hit you in melee take 2 damage.', max: 3 },
  {
    id: 'regen',
    n: 'Regeneration',
    d: 'Heal 1 every 6 turns, up to 10 health per floor per rank.',
    max: 2,
    ap: p => {
      p.regenLeft = (p.regenLeft || 0) + 10;
    }
  },
  { id: 'cleave', n: 'Cleave', d: 'Your hits splash half damage onto other adjacent foes.', max: 1 },
  {
    id: 'sight',
    n: 'Far sight',
    d: '+2 lantern radius.',
    max: 1,
    ap: p => {
      p.vis += 2;
    }
  },
  { id: 'scav', n: 'Scavenger', d: 'Foes drop gold twice as often, and every crate holds gold.', max: 1 },
  { id: 'brawler', n: 'Brawler', d: '+2 attack while two or more foes are next to you.', max: 1 },
  { id: 'mend', n: 'Mending', d: 'Heal 15% of your health on every new floor.', max: 2 },
  {
    id: 'opport',
    n: 'Opportunist',
    d: 'Your melee hits deal 50% more damage to stunned or frozen foes.',
    max: 1
  },
  { id: 'sure', n: 'Sure-footed', d: 'Spike traps, thorns and lava hurt you half as much.', max: 1 },
  {
    id: 'alch',
    n: 'Alchemist',
    d: 'Healing flasks heal 10% more per rank. Gain a flask now.',
    max: 4,
    ap: () => {
      RUN.pack.potion = Math.min(potCap(), (RUN.pack.potion | 0) + 1);
    }
  },
  { id: 'greed', n: 'Greed', d: '+50% gold from every pile.', max: 1 },
  { id: 'exec', n: 'Finisher', d: 'Double damage against foes under 30% health.', max: 1 },
  {
    id: 'focus',
    n: 'Focus',
    d: 'Your abilities recharge 1 turn faster.',
    dp: 'You gain 1 more mana per floor.',
    max: 2,
    ap: p => {
      if (p.cls === 'pyro') p.charges++;
    }
  },
  { id: 'last', n: 'Last stand', d: 'Once this run, survive a killing blow with 1 health.', max: 1 },
  { id: 'ember', n: 'Ember heart', d: '+30% embers earned this run.', max: 1 },
  {
    id: 'wbast',
    cls: 'knight',
    sub: 'warden',
    n: 'Bastion',
    d: 'Foes you have stunned take 25% more damage from you.',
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
    d: 'When a foe hits you in melee, 30% chance to strike straight back.',
    max: 1
  },
  { id: 'venom', cls: 'rogue', n: 'Venom blades', d: 'Your hits poison foes for 3 turns.', max: 1 },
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
    max: 2,
    ap: p => {
      p.sp += 3;
    }
  },
  {
    id: 'wildfire',
    cls: 'pyro',
    ab: 'missile',
    n: 'Wildfire',
    d: 'Magic missile sets its target and the foes next to it burning.',
    dsub: {
      spellblade: 'Your charged melee hits set foes burning.',
      archmage: 'Arcane barrage bolts set every foe they hit burning.'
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
    d: 'Shadowstep recharges 3 turns faster.',
    max: 1
  },
  {
    id: 'lastb',
    cls: 'berserker',
    sub: 'deathsdoor',
    n: 'Last breath',
    d: 'Whirlwind can never drop you below 1 health, and hitting 3 or more foes with it heals you 10% of your max health.',
    max: 1
  },
  {
    id: 'unend',
    cls: 'berserker',
    sub: 'rampage',
    n: 'Unending',
    d: 'Rampage spins for 5 turns, and its first hit on each foe stuns it for 1 turn.',
    max: 1
  },
  {
    id: 'fury',
    cls: 'berserker',
    n: 'Fury',
    d: 'Rage builds up to +15 attack instead of +10, and fades half as fast.',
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
  { id: 'bloodrage', cls: 'berserker', n: 'Bloodrage', d: 'Heal 1 on every kill per rank.', max: 3 },
  {
    id: 'alpha',
    cls: 'tamer',
    n: 'Alpha',
    d: 'Your companion has 40% more health and attack.',
    max: 1,
    ap: () => petsGrow()
  },
  {
    id: 'feral',
    cls: 'tamer',
    ab: 'sic',
    n: 'Feral command',
    d: "Sic 'em recharges 1 turn faster and stuns its target for 1 turn.",
    max: 1
  },
  {
    id: 'packgear',
    cls: 'tamer',
    n: 'Pack gear',
    d: 'Every beast you tame or bring back gets two random pieces of your kit: part of your weapon or armour, a sturdy collar, or a copy of your burning, healing or venom effects.',
    max: 1
  },
  {
    id: 'packtac',
    cls: 'tamer',
    sub: 'pack',
    n: 'Pack tactics',
    d: 'A bigger pack costs your companions 10% less strength.',
    max: 1,
    ap: () => petsGrow()
  },
  {
    id: 'kindred',
    cls: 'tamer',
    sub: 'soul',
    n: 'Kindred',
    d: 'Choose one of five powers for your companion (your relics offer some of them). It learns its traits twice as often, and every level-up perk from now on gives it two bonuses instead of one.',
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
    d: 'Your healing flasks heal your companion as much as they heal you, instead of half.',
    max: 1
  },
  {
    id: 'whisper',
    cls: 'tamer',
    ab: 'tame',
    n: 'Beast whisperer',
    d: 'Tame works on beasts below 60% health, and you get 4 tames per floor instead of 3.',
    max: 1,
    ap: p => {
      p.tameCh = (p.tameCh | 0) + 1;
    }
  },
  {
    id: 'legion',
    cls: 'necro',
    sub: 'horde',
    n: 'Legion',
    d: 'Command up to 10 thralls, and they crumble after 250 turns instead of 150.',
    max: 1
  },
  {
    id: 'undying',
    cls: 'necro',
    sub: 'champion',
    n: 'Undying',
    d: 'Once per floor, your champion rises again at half health when it falls.',
    max: 1
  },
  {
    id: 'bonelord',
    cls: 'necro',
    n: 'Bone lord',
    d: 'Thralls you raise have 50% more health and attack.',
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
    id: 'colossus',
    cls: 'necro',
    ab: 'merge',
    n: 'Colossus',
    d: 'Bone giants have 30% more health and attack, and mend 3 health each time they slay a foe.',
    dsub: {
      champion:
        'Feeding your champion gives double growth, and it can grow to 2.5 times its size instead of 2.'
    },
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
    d: 'Iron stance blocks 80% of every melee hit instead of 60%, and throws all of it back.',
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
    d: 'Marked foes take triple damage instead of double, and a marked kill hides you for 3 more turns instead of 2.',
    max: 1
  },
  {
    id: 'price',
    cls: 'rogue',
    sub: 'bounty',
    n: 'Price on their head',
    d: 'The mark jumps up to 6 tiles instead of 4, and marked kills drop double gold.',
    max: 1
  },
  {
    id: 'virul',
    cls: 'rogue',
    ab: 'tox',
    n: 'Virulence',
    d: 'Toxic clouds last twice as long and poison twice as hard.',
    max: 1
  },
  {
    id: 'purse',
    cls: 'rogue',
    ab: 'coin',
    n: 'Heavy purse',
    d: 'All the gold from Coin shot lands where the foe stood, ready to pick back up.',
    max: 1
  },
  {
    id: 'barbs',
    cls: 'tamer',
    ab: 'snare',
    n: 'Barbed snares',
    d: 'Snares hit for 3.5x your attack and stun for 4 turns.',
    max: 1
  },
  {
    id: 'pyromania',
    cls: 'pyro',
    ab: 'ball',
    n: 'Pyromania',
    d: 'Fireball hits 25% harder and burns twice as long.',
    max: 1
  },
  {
    id: 'hexer',
    cls: 'pyro',
    ab: 'curse',
    n: 'Hex master',
    d: 'Weakening curse lasts 8 turns, reaches 6 tiles, and its effects are 25% stronger.',
    max: 1
  },
  {
    id: 'award',
    cls: 'pyro',
    ab: 'mshield',
    n: 'Arcane ward',
    d: 'Mana shield lasts for 6 hits, and every hit it blocks gives back 1 mana.',
    max: 1
  },
  {
    id: 'skyfall',
    cls: 'berserker',
    ab: 'leap',
    n: 'Skyfall',
    d: 'Leap stuns for 2 turns and recharges 2 turns faster.',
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
    d: 'Bloodlust lasts for 9 hits and heals for half the damage.',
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
    d: 'Death mark lasts 12 turns, and its thrall rises 30% stronger.',
    max: 1
  },
  {
    id: 'bond',
    cls: 'tamer',
    ab: 'sac',
    n: 'Blood bond',
    d: "Sacrifice absorbs twice as much of your companion's health and attack.",
    max: 1
  }
];
