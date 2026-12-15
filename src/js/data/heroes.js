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
    pas: 'Bulwark: +1 attack for every 2 defense.'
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
    pas: 'Backstab: hits on stunned or unaware foes always crit.',
    pasx: 'Keen eyes: you always spot traps next to you.'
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
    sp: 7,
    pas: 'Mana: 4, +1 every third level. +2 spell power per level.',
    pasx: 'Magic missile costs 1, Fireball 2. When you run dry, 1 mana returns every 10 turns. Refills on new floors and at fountains; +1 on level-up and per elite slain.'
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
    pas: 'Rage: +1 attack for each turn you are hurt, up to +10.',
    pasx: 'After 3 turns without dealing or taking damage, rage fades by 1 each turn.'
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
    sp: 6,
    pas: 'Raise dead uses bone charges: 4 a floor. Command 4 thralls.',
    pasx: 'Charges refill on new floors and at fountains, +1 on level-up and per elite. Thralls are as strong as the foe was, chase whatever you hit and can guard a spot. Blasts and traps hurt them. +1 defense per thrall (up to 2); each slain thrall heals you 3. +1 spell power per level.'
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
    pas: 'Tame weakened beasts; companions grow with you. +25% near them.',
    pasx: 'You start alone. A companion can share your tile. Tame its remains to bring it back weaker. A killing blow on a tameable beast next to you leaves it cowering for a turn. Your hits deal 25% more to foes next to your companion.'
  }
};
const ABIL = {
  bash: {
    n: 'Shield bash',
    d: 'Hit adjacent foes for 1.5x and stun them 1 turn.',
    cd: 7,
    tg: 'none'
  },
  charge: {
    n: 'Charge',
    d: 'Rush up to 5 tiles in a line; a foe in the way takes 1.5x.',
    x: 'The foe is knocked back.',
    cd: 8,
    tg: 'line',
    r: 5
  },
  smoke: { n: 'Smoke bomb', d: 'Stun foes within 3 tiles for 2 turns.', cd: 8, tg: 'none' },
  step: {
    n: 'Shadowstep',
    d: 'Teleport to a visible tile within 5. Your next hit is critical.',
    x: 'Takes no time: nothing moves before you act again.',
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
    d: 'A 5x5 blast within 7 for your spell power, after your next move. 2 mana.',
    x: 'Sets the area burning. Every 3rd kill, by blast or burn, gives 1 mana back. It hurts you and your allies too.',
    cd: 2,
    tg: 'area',
    r: 7,
    ch: 2,
    ar: 2
  },
  leap: {
    n: 'Leap',
    d: 'Leap to a foe within 5: stun it 1 turn and hit for 1.5x to 3x.',
    x: 'Damage rises as your health falls.',
    cd: 6,
    tg: 'foe',
    r: 5
  },
  whirl: {
    n: 'Whirlwind',
    d: 'Hit every foe around you. Costs 3 health.',
    x: 'Diagonals count. The health cost feeds your rage.',
    cd: 3,
    tg: 'none'
  },
  raise: {
    n: 'Raise dead',
    d: 'Raise a corpse within 5 as a thrall. 1 charge.',
    x: 'It is as strong as the foe it was. Aim at an empty spot to send your thralls to guard it, at yourself to call them back, at a thrall to release it. Commands are free.',
    cd: 1,
    tg: 'corpse',
    r: 5,
    ch: 1
  },
  merge: {
    n: 'Bone merge',
    d: 'Fuse your thralls into one bone giant, fully healed.',
    x: 'As strong as the best of them plus a share of the rest. Foes next to a giant attack it first. Giants cannot merge again.',
    cd: 5,
    tg: 'none'
  },
  item_bomb: { n: 'Fire bomb', d: '', cd: 0, tg: 'area', r: 4, ar: 1 },
  item_knives: { n: 'Throwing knives', d: '', cd: 0, tg: 'foe', r: 5 },
  item_net: { n: 'Weighted net', d: '', cd: 0, tg: 'foe', r: 4 },
  sic: {
    n: "Sic 'em",
    d: 'Every companion dashes to a foe within 6 and bites for 1.5x.',
    cd: 5,
    tg: 'foe',
    r: 6
  },
  tame: {
    n: 'Tame',
    d: 'Tame an adjacent beast under 40% health. 3 uses per floor.',
    x: "Rats, bats, spiders, slimes, trolls, hellhounds and beasts of Hell. A cowering beast can be tamed even while Tame recharges. Aim at your fallen companion's remains to revive it at half health, 20% weaker each time. A new companion replaces the old one.",
    cd: 4,
    tg: 'foe',
    r: 1
  },
  mark: {
    n: 'Mark',
    d: 'Mark a foe within 7 tiles for 4 turns. Your next hit on it deals +50%.',
    x: 'Takes a turn. Stacks with criticals. A marked kill readies your other ability (not summoned minions).',
    cd: 8,
    tg: 'foe',
    r: 7
  },
  coin: {
    n: 'Coin shot',
    d: 'Throw gold at a foe within 5: attack +3 per 5 gold, no armour.',
    x: 'Throws up to 8 gold plus 3 per floor; half of it lands where the foe stood.',
    cd: 3,
    tg: 'foe',
    r: 5
  },
  snare: {
    n: 'Snare',
    d: 'Hide a snare within 4: the first foe takes 2.5x, stunned 3 turns.',
    x: 'Takes no time. Three snares at most.',
    cd: 5,
    tg: 'tile',
    r: 4
  },
  missile: {
    n: 'Magic missile',
    d: 'A bolt at a foe within 6: 85% spell power + 2. 1 mana.',
    x: 'Never misses. Ignores armour.',
    cd: 1,
    tg: 'foe',
    r: 6,
    ch: 1
  },
  curse: {
    n: 'Weakening curse',
    d: 'Curse foes within 4 for 5 turns: no armour, weaker, more damage taken.',
    x: 'No mana. They deal 15% less and take 10% more, plus 1% of each per spell power (up to 50% and 60%). Two kills from one cast give 1 mana back.',
    cd: 12,
    tg: 'none'
  },
  mshield: {
    n: 'Mana shield',
    d: 'For 12 turns, block 75% of the next 4 enemy attacks.',
    x: 'Costs 10% of your max health, no mana. Death blasts count; traps, lava and hazards do not. Every 2 blocks give 1 mana back.',
    cd: 16,
    tg: 'none'
  },
  stance: {
    n: 'Iron stance',
    d: 'Toggle: block 60% of melee hits and throw it back. Foes act twice.',
    x: 'Takes no time. Blocks at least 1. Foes get 2 turns for each step you take. Shield bash (Execute) recharges twice as fast. Use it again to drop the stance.',
    cd: 1,
    tg: 'none'
  },
  hook: {
    n: 'Chain hook',
    d: 'Drag a foe within 4 next to you and hit it for half attack.',
    x: 'Elites come 1 tile less. Bosses are too heavy.',
    cd: 6,
    tg: 'foe',
    r: 4
  },
  cry: {
    n: 'Battle cry',
    d: 'Foes within 5 rush you. Full rage, heal 5%, +3 defense per adjacent foe.',
    x: 'The defense bonus lasts 8 turns.',
    cd: 9,
    tg: 'none'
  },
  blust: {
    n: 'Bloodlust',
    d: 'Your next 6 hits heal a third of their damage.',
    x: 'Until then you cannot wait: Space only takes the stairs.',
    cd: 11,
    tg: 'none'
  },
  deton: {
    n: 'Detonate',
    d: 'Burst one of your undead within 7: 80% of its health + spell power.',
    x: 'Hits everything next to it, you and your undead included. Bone giants burst wider. Leaves no corpse.',
    cd: 3,
    tg: 'ally',
    r: 7
  },
  dmark: {
    n: 'Death mark',
    d: 'Curse a foe within 6 for 6 turns: undead hit it +30%; it rises if it dies.',
    x: 'Costs 8% of your max health. Your undead go for it. It rises as your thrall without a bone charge.',
    cd: 8,
    tg: 'foe',
    r: 6
  },
  sac: {
    n: 'Sacrifice',
    d: 'Sacrifice an adjacent companion: gain its strength and its essence ability.',
    x: 'For good: a little max health and attack plus a lasting gift of its kind. You cannot tame that kind again this run. Later, use Tame twice on a companion to take a new essence.',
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
    d: 'A 3x3 poison cloud within 5 for 4 turns. 2 vials per floor.',
    x: 'A marked kill brews one back. Stacks with Venom blades. Never hurts you or your allies.',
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
      d: 'Shield bash hits all around you and stuns for 2 turns.',
      pairs: 'Iron stance'
    },
    {
      id: 'exec',
      n: 'Executioner',
      tag: 'Aggression',
      d: 'Shield bash becomes Execute: 2.5x damage, kills foes under 30%.',
      x: 'No stun. A kill readies it once more; the refunded use always goes on cooldown. Bosses cannot be executed.',
      pairs: 'Chain hook: pull a wounded foe in, then execute it'
    }
  ],
  rogue: [
    {
      id: 'assassin',
      n: 'Assassin',
      tag: 'Single target',
      d: 'Marked foes take double damage, and a marked kill hides you.',
      x: 'Stacks with criticals. Hidden for 2 more turns: foes lose you, your hits are backstabs. A marked kill does not ready your other ability. Hits on unmarked foes deal 15% less.',
      pairs: 'Venom blades and Coin shot'
    },
    {
      id: 'bounty',
      n: 'Bounty hunter',
      tag: 'Crowds',
      d: 'Marked foes take +30%; their death hits neighbours and the mark jumps.',
      x: 'Adjacent foes take your attack. It drops extra gold and readies your other ability. The mark jumps to the nearest foe within 4.',
      pairs: 'Toxic vial, and Shadowstep with Ghost (Bounty hunter only)'
    }
  ],
  pyro: [
    {
      id: 'spellblade',
      n: 'Spellblade',
      tag: 'Melee mage',
      d: 'Magic missile becomes Spellstrike: 2 tiles, powers your next 3 hits.',
      x: 'Each charged melee hit adds your spell power.',
      pairs: 'Mana shield and Weakening curse'
    },
    {
      id: 'archmage',
      n: 'Archmage',
      tag: 'Caster',
      d: 'Magic missile becomes Arcane barrage: a bolt at every awake foe.',
      x: '2 mana. Knocks close foes back. Your mana pool grows by 2.',
      pairs: 'Fireball'
    }
  ],
  berserker: [
    {
      id: 'deathsdoor',
      n: "Death's door",
      tag: 'Gambler',
      d: 'Whirlwind costs 5 health but hits 1.5x to 4x near death.',
      x: 'The cost can kill you.',
      pairs: 'Bloodlust and your Rage'
    },
    {
      id: 'rampage',
      n: 'Rampage',
      tag: 'Mobile',
      d: 'Whirlwind becomes a 3-turn spin with no health cost.',
      x: 'Hits now and at the end of each of the next 2 turns, wherever you go. You cannot wait while spinning.',
      pairs: 'Leap and Battle cry'
    }
  ],
  necro: [
    {
      id: 'horde',
      n: 'Horde',
      tag: 'Swarm',
      d: 'Command up to 8 weaker thralls that crumble after 150 turns.',
      x: 'Each 25% weaker. With no charges and no thralls, Raise dead is free.',
      pairs: 'Detonate and Bone merge'
    },
    {
      id: 'champion',
      n: 'Bone champion',
      tag: 'One giant',
      d: 'A single champion thrall at 2.5x strength that grows with you.',
      x: 'It draws foes, fights like the foe it was (a raised archer shoots) and alone gives the full +2 defense. A new one replaces it. Bone merge becomes Feed: corpses make it bigger for good.',
      pairs: 'Bone merge (as Feed)'
    }
  ],
  tamer: [
    {
      id: 'pack',
      n: 'Packmaster',
      tag: 'Pack',
      d: 'Lead up to 3 companions; the bigger the pack, the weaker each.',
      x: "20% weaker with two, 30% with three. Taming adds instead of replacing, and Sic 'em sends them all.",
      pairs: "Sic 'em"
    },
    {
      id: 'soul',
      n: 'Soulbond',
      tag: 'One bond',
      d: 'One bond: a single companion that gets back up when it falls.',
      x: '10% weaker. Down for 15 turns (5 more each time on the same floor), then back at 40% health. Learns a trait every few levels, every perk shows its bonus, and it gets half of every flask you drink. Tame it to release it forever.',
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
      d: 'Hit every foe around you for 1.5x and stun them 2 turns.',
      x: 'Diagonals count.',
      cd: 6
    }
  },
  exec: {
    bash: {
      n: 'Execute',
      d: '2.5x damage; foes left under 30% die. A kill readies it once more.',
      x: "Hits every adjacent foe, no stun. Bosses can't be executed. A refunded Execute always goes on cooldown."
    }
  },
  assassin: {
    mark: {
      d: 'Mark a foe within 7 for 4 turns: double damage from all your hits.',
      x: 'Takes a turn. Stacks with criticals (a critical on it deals 4x). Killing it hides you for 2 more turns: foes lose you and your hits are backstabs. A marked kill does not ready your other ability.'
    }
  },
  bounty: {
    mark: {
      d: 'Mark a foe within 7 for 4 turns: +30% damage; its death spreads.',
      x: 'Takes a turn. Stacks with criticals. When it dies, adjacent foes take your attack (ignoring armour), it drops extra gold, your other ability is ready again (not summoned minions) and the mark jumps to the nearest foe within 4.'
    }
  },
  spellblade: {
    missile: {
      n: 'Spellstrike',
      d: 'A bolt at a foe within 2; your next 3 melee hits add spell power.',
      x: '85% spell power + 2, ignores armour. 1 mana.',
      r: 2,
      ch: 1
    }
  },
  archmage: {
    missile: {
      n: 'Arcane barrage',
      d: 'A bolt at every awake foe in sight within 7. 2 mana.',
      x: '80% spell power + 2 each, ignoring armour. Also hits any foe within 3; sleeping foes further off are left alone. Foes within 2 are knocked back.',
      tg: 'none',
      r: 7,
      ch: 2
    }
  },
  deathsdoor: {
    whirl: {
      d: 'Hit every foe around you for 1.5x to 4x. Costs 5 health.',
      x: 'Damage rises as your health falls. The cost can kill you.'
    }
  },
  rampage: {
    whirl: {
      n: 'Rampage',
      d: 'Spin for 3 turns, hitting every foe around you each turn.',
      x: 'No health cost. Hits now and at the end of each of the next 2 turns. You cannot wait while spinning.',
      cd: 8
    }
  },
  horde: {
    raise: {
      d: 'Raise a corpse within 5 as a weaker thrall. 1 charge.',
      x: 'Thralls are 25% weaker and crumble after 150 turns. Command 8 at most. Free with no charges and no thralls. Aim at an empty spot to send thralls, at yourself to recall them, at a thrall to release it.'
    }
  },
  champion: {
    raise: {
      n: 'Raise champion',
      d: 'Raise a corpse within 5 as your champion, 2.5x as strong. 1 charge.',
      x: 'It fights like that foe did and grows as you level. A new champion replaces the old one. Aim at an empty spot to send it, at yourself to recall it.'
    },
    merge: {
      n: 'Feed',
      d: 'Your champion eats corpses within 3: +10% strength each, and heals.',
      x: 'For good, up to double. With no corpse nearby it eats a bone charge instead, for 5%.',
      cd: 4
    }
  },
  pack: {
    tame: {
      d: 'Tame an adjacent beast under 40% health into your pack of 3.',
      x: 'A bigger pack makes each weaker. 3 uses per floor. A cowering beast can be tamed while Tame recharges. Aim at fallen remains to revive at half health, 20% weaker each time.'
    }
  },
  soul: {
    tame: {
      d: 'Tame an adjacent beast under 40% health as your soulbound companion.',
      x: 'Replaces the old one. 3 uses per floor; a cowering beast works too. Tame your own companion twice to release it forever: you cannot tame that kind again this run.'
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
    d: 'Takes no time. Dart to an open tile within 2.',
    cd: 5,
    tg: 'tile',
    r: 2,
    free: 1,
    gift: 'you spot traps right next to you',
    st: { hp: 2 }
  },
  bat: {
    n: 'Blood bite',
    d: 'Takes no time. Your next melee hit heals half its damage.',
    cd: 6,
    tg: 'none',
    free: 1,
    gift: '+1 sight',
    st: { hp: 2 }
  },
  spider: {
    n: 'Web',
    d: 'Web a foe within 4: it cannot act for 2 turns.',
    x: 'Bosses for 1 turn.',
    cd: 6,
    tg: 'foe',
    r: 4,
    gift: '+5% dodge',
    st: { dodge: 0.05 }
  },
  hound: {
    n: 'Fire breath',
    d: 'Breathe fire at a foe within 3: it and its neighbours take 1.2x and burn.',
    cd: 6,
    tg: 'foe',
    r: 3,
    gift: '+1 attack',
    st: { atk: 1 }
  },
  slime: {
    n: 'Acid touch',
    d: 'For 6 turns, each hit you land strips 1 armour.',
    cd: 9,
    tg: 'none',
    free: 1,
    gift: '+1 defense',
    st: { def: 1 }
  },
  troll: {
    n: 'Brute force',
    d: 'Takes no time. Your next melee hit deals 2.5x and stuns.',
    cd: 7,
    tg: 'none',
    free: 1,
    gift: 'you can smash cracked walls with your fists',
    st: { hp: 4 }
  },
  ashcat: {
    n: 'Pounce',
    d: 'Pounce on a foe within 3 for 1.5x your attack.',
    cd: 6,
    tg: 'foe',
    r: 3,
    gift: '+5% critical chance',
    st: { crit: 0.05 }
  },
  harpy: {
    n: 'Gust',
    d: 'Blow every foe next to you 2 tiles away.',
    cd: 7,
    tg: 'none',
    gift: 'gales never move you',
    st: {}
  },
  gorger: {
    n: 'Devour',
    d: 'Bite an adjacent foe for 1.5x and heal half the damage.',
    cd: 8,
    tg: 'foe',
    r: 1,
    gift: '+6 max health',
    st: { hp: 6 }
  },
  boar: {
    n: 'Gore',
    d: 'Charge a foe within 4: 2x damage and a 1-turn stun.',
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
    d: 'Bite every foe around you for 1.5x and set them burning.',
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
  if (!ABIL0) ABIL0 = JSON.parse(JSON.stringify(ABIL));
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
    d: 'Heal 1 every 6 turns, up to 10 per floor per rank.',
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
    d: 'Abilities recharge 1 turn faster.',
    dp: '+1 mana per floor.',
    max: 2,
    ap: p => {
      if (p.cls === 'pyro') p.charges++;
    }
  },
  { id: 'last', n: 'Last stand', d: 'Once this run, survive a killing blow with 1 health.', max: 1 },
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
    d: 'When hit in melee, 30% chance to strike straight back.',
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
    d: 'Shadowstep recharges 3 turns faster.',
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
    d: 'Rampage spins 5 turns; its first hit on each foe stuns.',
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
    d: "Sic 'em recharges 1 turn faster and stuns 1 turn.",
    max: 1
  },
  {
    id: 'packgear',
    cls: 'tamer',
    n: 'Pack gear',
    d: 'Each beast you tame or revive gets two pieces of your kit.',
    x: 'Part of your weapon or armour, a sturdy collar, or a copy of your burning, healing or venom effects.',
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
    d: 'Pick one of five powers for your companion; perks give two bonuses.',
    x: 'Your relics offer some of the powers. It learns traits twice as often.',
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
    d: 'Tame works under 60% health, with 4 tames per floor.',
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
    d: 'Command up to 10 thralls; they last 250 turns.',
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
    d: 'Bone giants get +30% health and attack and mend 3 per kill.',
    dsub: {
      champion: 'Feeding gives double growth, up to 2.5x size.'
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
    d: 'Iron stance blocks 80% and throws all of it back.',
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
    d: 'Marked foes take triple damage; a marked kill hides you 3 turns.',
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
    max: 1
  },
  {
    id: 'purse',
    cls: 'rogue',
    ab: 'coin',
    n: 'Heavy purse',
    d: 'All Coin shot gold lands where the foe stood.',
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
    id: 'kindle',
    cls: 'pyro',
    ab: 'ball',
    n: 'Kindling',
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
    n: 'Arcane ward',
    d: 'Mana shield lasts 6 hits; every block gives back 1 mana.',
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
