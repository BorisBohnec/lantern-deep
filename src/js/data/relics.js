// Relics. Normal relics come in three tiers: common (small, stack up to `max` copies), rare (build-shaping,
// up to 2 copies) and legendary (one copy, deliberately too strong). Every `d` describes ONE copy.
// Cursed relics sit outside the tiers: one copy each, sold by the peddler.
const RELICS = [
  {
    id: 'whet',
    n: 'Whetted edge',
    ic: 'sword',
    d: '+1 attack per copy.',
    tier: 'c',
    max: 5,
    start: 1
  },
  {
    id: 'troll',
    n: 'Troll heart',
    ic: 'heart',
    d: '+10 max health per copy.',
    tier: 'c',
    max: 5,
    start: 1
  },
  {
    id: 'tower',
    n: 'Tower shield',
    ic: 'shield',
    d: '+1 defense per copy.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'lucky',
    n: 'Lucky coin',
    ic: 'coin',
    d: '+5% critical chance and +5% dodge chance per copy.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'cat',
    n: "Cat's eye",
    ic: 'eye',
    d: '+1 lantern radius per copy. With 3 copies you see the stairs as you arrive on a floor.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'cloak',
    n: "Wanderer's cloak",
    ic: 'cloak',
    d: '+6% dodge chance per copy while you are above half health.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'owl',
    n: 'Owl feather',
    ic: 'owlf',
    d: 'Your hits deal 25% more per copy to foes that have not noticed you.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'hunter',
    n: "Hunter's mark",
    ic: 'amulet',
    d: '+20% damage per copy against elites and bosses.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'spikes',
    n: 'Spiked pauldrons',
    ic: 'spikes',
    d: 'Foes that hit you in melee take damage equal to half your defense, per copy.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'shard',
    n: 'Frost shard',
    ic: 'shard',
    d: 'Your melee hits have an 8% chance per copy to freeze the foe for a turn.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'ember',
    n: 'Ember ring',
    ic: 'ring',
    d: 'Your melee hits have a 25% chance per copy to set the foe burning.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'tooth',
    n: 'Gold tooth',
    ic: 'tooth',
    d: 'Every pile of gold you pick up heals you 1 per copy.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'idol',
    n: 'Golden idol',
    ic: 'idol',
    d: '+25% gold per copy, and merchants charge 5% less per copy.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'piggy',
    n: 'Piggy bank',
    ic: 'piggy',
    d: 'On every new floor, gain 5% of your gold as interest per copy (up to 100 per copy).',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'bloodgem',
    n: 'Blood gem',
    ic: 'gem2',
    d: 'Criticals heal you 2 per copy.',
    tier: 'c',
    max: 3
  },
  {
    id: 'chalice',
    n: 'Blood chalice',
    ic: 'vial2',
    d: '+2 max health per copy for every elite or boss you slay.',
    tier: 'c',
    max: 3
  },
  {
    id: 'grimoire',
    n: 'Grimoire',
    ic: 'tome',
    d: 'Your abilities deal 25% more damage per copy.',
    tier: 'c',
    max: 4
  },
  {
    id: 'scrollc',
    n: 'Scroll case',
    ic: 'tome2',
    d: 'An extra belt item waits on every other floor. With 2 copies, on every floor.',
    tier: 'c',
    max: 2
  },
  {
    id: 'heart2',
    n: 'Second heart',
    ic: 'heart2',
    d: 'Heal 12% of your health per copy on every new floor.',
    tier: 'c',
    max: 3
  },
  {
    id: 'fang',
    n: 'Vampire fang',
    ic: 'fang',
    d: 'Every 3rd hit you land on a foe heals you 1 per copy.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'irons',
    n: 'Cruel irons',
    ic: 'irons',
    d: '+10% damage per copy against stunned or frozen foes.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'duel',
    n: "Duelist's glove",
    ic: 'glove',
    d: '+10% damage per copy while only one foe is next to you.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'sandals',
    n: "Pilgrim's sandals",
    ic: 'sandals',
    d: '+1 max health per copy on every new floor you reach.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'quiver',
    n: 'Quiver',
    ic: 'knives',
    d: 'Throwing knives deal 25% more per copy, and every elite you slay drops 2 knives onto your belt.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'gambeson',
    n: 'Padded gambeson',
    ic: 'gambeson',
    d: 'Your Guard meter fills 25% faster per copy.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'gauntlet',
    n: 'Reprisal gauntlet',
    ic: 'gauntlet',
    d: 'Your Riposte deals 5 more damage per copy.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'boots',
    n: 'Fleet boots',
    ic: 'boots',
    d: 'Foes never lunge after you.',
    tier: 'c',
    max: 1,
    start: 1
  },
  {
    id: 'mapr',
    n: "Cartographer's map",
    ic: 'scrollM',
    d: 'Every floor starts fully mapped.',
    tier: 'c',
    max: 1
  },
  {
    id: 'smokev',
    n: 'Smoke vial',
    ic: 'vial3',
    d: 'Once per floor, falling below 30% health stuns foes near you.',
    tier: 'c',
    max: 1
  },
  {
    id: 'twin',
    n: 'Twin daggers',
    ic: 'sword',
    d: '20% chance per copy to strike twice.',
    tier: 'r',
    max: 2
  },
  {
    id: 'storm',
    n: 'Storm charm',
    ic: 'ring2',
    d: 'Every 7th hit calls lightning down on every foe in sight. With 2 copies, every 4th hit.',
    tier: 'r',
    max: 2
  },
  {
    id: 'aegis',
    n: 'Aegis',
    ic: 'shield2',
    d: 'Blocks one hit completely, then recharges over 10 turns. With 2 copies, over 7 turns.',
    tier: 'r',
    max: 2
  },
  {
    id: 'axe',
    n: "Butcher's cleaver",
    ic: 'axe',
    d: 'Every kill takes 1 turn per copy off your ability cooldowns.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'echo',
    n: 'Echo stone',
    ic: 'echo',
    d: 'Your abilities have a 15% chance per copy to recharge at once.',
    tier: 'r',
    max: 2
  },
  {
    id: 'stone',
    n: 'Stoneskin charm',
    ic: 'amulet2',
    d: 'Take 1 less damage from every hit.',
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'banner',
    n: 'War banner',
    ic: 'banner',
    d: '+1 attack per copy for every foe next to you.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'bloodlust',
    n: 'Bloodlust totem',
    ic: 'idol2',
    d: '+1 attack for each kill on the current floor, up to +4 per copy.',
    tier: 'r',
    max: 2
  },
  {
    id: 'torc',
    n: "Berserker's torc",
    ic: 'ring3',
    d: '+1 attack per copy for every 15% health you are missing.',
    tier: 'r',
    max: 2
  },
  {
    id: 'bulwark',
    n: 'Bulwark sigil',
    ic: 'amulet3',
    d: '+1 attack per copy for every 3 points of defense.',
    tier: 'r',
    max: 2
  },
  {
    id: 'censer',
    n: 'Ember censer',
    ic: 'censer',
    d: 'Every turn, foes next to you take fire damage (more on deeper floors). With 2 copies, double.',
    tier: 'r',
    max: 2
  },
  {
    id: 'kit',
    n: "Alchemist's kit",
    ic: 'vial',
    d: 'Healing flasks heal 20% more per copy. With 2 copies, one extra flask waits on every floor.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'ward',
    n: 'Ward stone',
    ic: 'gem',
    d: 'Immune to poison and burning.',
    tier: 'r',
    max: 1
  },
  {
    id: 'medal',
    n: "Collector's medal",
    ic: 'medal',
    d: '+1 attack for every 5 relics you carry (copies count).',
    tier: 'r',
    max: 1
  },
  {
    id: 'hexward',
    n: 'Hexward amulet',
    ic: 'hexward',
    d: 'Your defense fully blocks hexes (normally only half of it counts).',
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'vengeance',
    n: 'Vengeance idol',
    ic: 'idol3',
    d: 'After a single hit costs you 15% of your max health or more, your next hit deals 50% more per copy.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'miser',
    n: "Miser's ring",
    ic: 'ring4',
    d: '+1 attack for every 100 gold you carry, up to +3 per copy.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'emberheart',
    n: 'Ember heart',
    ic: 'heart3',
    d: 'When a burning foe dies, the fire spreads to every foe next to it.',
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'bonedice',
    n: 'Bone dice',
    ic: 'dice',
    d: 'Every critical hit takes 1 turn off your ability cooldowns.',
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'oath',
    n: 'Oath ring',
    ic: 'ring5',
    d: 'After a Riposte, your Guard meter starts 30% full per copy instead of empty.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'breaker',
    n: "Breaker's buckle",
    ic: 'buckle',
    d: 'Your Riposte also hits every other foe next to you.',
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'phoenix',
    n: 'Phoenix feather',
    ic: 'feather',
    d: 'The first time you would die, rise with full health. For 5 turns after, you deal double damage and take half.',
    tier: 'l',
    max: 1,
    start: 1
  },
  {
    id: 'hourglass',
    n: 'Hourglass',
    ic: 'hourglass',
    d: 'Your abilities recharge twice as fast. Spells that use charges hold 2 more.',
    tier: 'l',
    max: 1
  },
  {
    id: 'execoin',
    n: "Executioner's coin",
    ic: 'coin2',
    d: 'Foes at 25% health or less die to any hit of yours (bosses take double damage instead).',
    tier: 'l',
    max: 1,
    start: 1
  },
  {
    id: 'dragon',
    n: 'Dragon heart',
    ic: 'heart4',
    d: '+5 attack, +4 defense and +50 max health, and you cannot catch fire.',
    tier: 'l',
    max: 1,
    start: 1
  },
  {
    id: 'wyrm',
    n: "Wyrm's eye",
    ic: 'eye2',
    d: '+20% critical chance, and every critical also hits every foe next to your target for the same damage.',
    tier: 'l',
    max: 1,
    start: 1
  },
  {
    id: 'gchain',
    n: 'Gilded chains',
    ic: 'coin',
    d: 'Cursed. +75% gold from piles and chests, but you take 25% more damage.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'bpact',
    n: 'Blood pact',
    ic: 'fang',
    d: 'Cursed. +3 attack and +10% critical chance, but 25% less max health, and every later max health gain is 25% smaller.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'hunger',
    n: 'Hungering stone',
    ic: 'gem2',
    d: 'Cursed. Every kill heals 10% of your max health and gives +1 attack for the rest of the floor (up to +6). You lose 1 health every 4 turns.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'veil',
    n: 'Shadow veil',
    ic: 'feather',
    d: 'Cursed. +20% dodge, but your lantern radius is 2 smaller.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'wildfire',
    n: 'Wild ember',
    ic: 'vial3',
    d: 'Cursed. Your hits set foes on fire, but every hit singes you for 1.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'leech',
    n: 'Leech crown',
    ic: 'crown2',
    d: 'Cursed. +20 max health, but healing flasks heal half as much.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'die',
    n: 'Loaded die',
    ic: 'ring3',
    d: 'Cursed. +25% critical chance, but hits that are not critical deal 20% less.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'famine',
    n: 'Starving sigil',
    ic: 'sigil',
    d: 'Cursed. +2 attack and +2 defense, but you can carry only 3 healing flasks.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'horde',
    n: 'Horde banner',
    ic: 'hbanner',
    d: 'Cursed. +30% experience, but foes have 15% more health.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'glass',
    n: 'Glass blade',
    ic: 'blade2',
    d: 'Cursed. +60% damage, but 25% less max health, and every later max health gain is 25% smaller.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'crown',
    n: 'Cursed crown',
    ic: 'crown',
    d: 'Cursed. +40% experience and gold, but every foe has +1 attack.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'thornc',
    n: 'Thorn crown',
    ic: 'crown2',
    d: 'Cursed. Foes that hit you in melee take 6 damage, but you have 2 less defense.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'mask',
    n: 'Berserk mask',
    ic: 'mask',
    d: 'Cursed. +40% damage while 2 or more foes are next to you, but you cannot drink flasks while any foe is next to you.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'ledger',
    n: "Usurer's ledger",
    ic: 'tome3',
    d: 'Cursed. Merchants charge 40% less, but you lose 15% of your gold on every new floor.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'wind',
    n: 'Second wind',
    ic: 'heart2',
    d: 'Once per run, dropping to a quarter of your health heals you 25%.',
    tier: 'r',
    max: 1
  },
  {
    id: 'kinship',
    n: 'Kinship charm',
    ic: 'amulet2',
    d: 'Your companions and thralls have 30% more health.',
    tier: 'r',
    max: 1
  }
];
// Tier display data and the gold a 'purse' gives when a tier has nothing left to offer you.
const TIER = {
  c: { n: 'Common', col: '#c9bcc4' },
  r: { n: 'Rare', col: '#5aa0ff' },
  l: { n: 'Legendary', col: '#ffb02e' },
  x: { n: 'Cursed', col: '#b04ae0' }
};
const PURSE = { c: 'purseC', r: 'purseR', l: 'purseL' };
const purseGold = t =>
  Math.round(({ c: 20, r: 45, l: 120 }[t] || 20) + RUN.floor * ({ c: 4, r: 8, l: 15 }[t] || 4));
const RL = Object.fromEntries(RELICS.map(r => [r.id, r]));
for (const t of ['c', 'r', 'l'])
  RL[PURSE[t]] = {
    id: PURSE[t],
    n: 'Purse of gold',
    ic: 'coin',
    d: `No ${TIER[t].n.toLowerCase()} relics are left for you, so it holds gold instead.`,
    tier: t,
    max: 99,
    purse: 1
  };
const CURSES = [
  { id: 'dim', n: 'Dim lantern', d: 'Your lantern radius is 2 smaller.', h: 1 },
  { id: 'hard', n: 'Hardened', d: 'Monsters have 40% more health.', h: 1 },
  { id: 'swarm', n: 'Swarm', d: '40% more monsters on every floor.', h: 1 },
  { id: 'barren', n: 'Barren', d: 'No fountains and half as many healing flasks.', h: 1 },
  { id: 'champ', n: 'Champions', d: 'Twice as many elites, each with an extra affix.', h: 1 },
  { id: 'sharp', n: 'Sharpened', d: 'Monsters have +3 attack.', h: 1 },
  {
    id: 'hunters',
    n: 'Hunters',
    d: 'Monsters never sleep, spot you from further away, search twice as long, and lunge whenever you run from them.',
    h: 1
  },
  { id: 'frenzy', n: 'Frenzy', d: 'Monsters act 25% faster.', h: 1 },
  { id: 'volatile', n: 'Unstable', d: 'Every monster explodes when slain.', h: 1 },
  { id: 'tyrant', n: 'Tyrants', d: 'Bosses have 50% more health and act faster.', h: 1 }
];
// Camp boons: permanent once their feat is done, always on.
const BOONS = [
  { id: 'insight', n: 'Insight', d: 'Level-ups offer 4 perks instead of 3.' },
  { id: 'reroll', n: 'Second thoughts', d: 'One perk reroll per run.' },
  { id: 'wares', n: 'Wider wares', d: 'Merchants carry one more kind of goods.' },
  { id: 'haggle', n: 'Friendly haggler', d: 'The first restock at every merchant is free.' },
  { id: 'lore', n: 'Lorekeeper', d: 'Bosses offer 4 relics instead of 3.' }
];
// Feats unlock things. u: what it unlocks ('ab:id', 'relic:id', 'boon:id', 'mode:id'), or none.
// p: a counted goal { k: tally key, n: target, cls: only as this hero, life: counts across runs };
// progress is checked in one place (tallySet in world/run-end.js) and the best value is kept in META.prog.
const FEATS = [
  { id: 'first', n: 'Into the dark', d: 'Reach the Fungal Caverns.', u: 'relic:heart2' },
  { id: 'warden', n: 'Grave robber', d: 'Defeat the Bone Warden.', u: 'relic:smokev' },
  { id: 'spore', n: 'Weed killer', d: 'Defeat the Mother Spore.', u: 'relic:ward' },
  { id: 'tyrant', n: 'Forge breaker', d: 'Defeat the Forge Tyrant.', u: 'relic:censer' },
  { id: 'win', n: 'Kingslayer', d: 'Defeat the Hollow King.', u: 'mode:arena' },
  {
    id: 'stun30',
    n: 'Bell ringer',
    d: 'Stun 30 foes in one run as the Knight.',
    u: 'ab:stance',
    p: { k: 'stun', n: 30, cls: 'knight' }
  },
  { id: 'tyr_knight', n: 'Hammer and anvil', d: 'Defeat the Forge Tyrant as the Knight.', u: 'ab:hook' },
  {
    id: 'mark20',
    n: 'Bounty board',
    d: 'Kill 20 marked foes in one run as the Rogue.',
    u: 'ab:coin',
    p: { k: 'mark', n: 20, cls: 'rogue' }
  },
  { id: 'tyr_rogue', n: 'Cold forge', d: 'Defeat the Forge Tyrant as the Rogue.', u: 'ab:tox' },
  {
    id: 'ball3',
    n: 'Chain reaction',
    d: 'Kill 3 foes with one Fireball.',
    u: 'ab:curse',
    p: { k: 'ball', n: 3, cls: 'pyro' }
  },
  { id: 'tyr_pyro', n: 'Fire with fire', d: 'Defeat the Forge Tyrant as the Mage.', u: 'ab:mshield' },
  {
    id: 'whirl4',
    n: 'Eye of the storm',
    d: 'Kill 4 foes with one Whirlwind.',
    u: 'ab:cry',
    p: { k: 'whirl', n: 4, cls: 'berserker' }
  },
  { id: 'tyr_berserker', n: 'Molten fury', d: 'Defeat the Forge Tyrant as the Berserker.', u: 'ab:blust' },
  {
    id: 'undead6',
    n: 'Grave legion',
    d: 'Have 6 undead at once.',
    u: 'ab:deton',
    p: { k: 'undead', n: 6, cls: 'necro' }
  },
  { id: 'tyr_necro', n: 'Ashes to ashes', d: 'Defeat the Forge Tyrant as the Necromancer.', u: 'ab:dmark' },
  {
    id: 'tame3',
    n: 'Menagerie',
    d: 'Tame 3 different kinds of beast in one run.',
    u: 'ab:sac',
    p: { k: 'tame', n: 3, cls: 'tamer' }
  },
  { id: 'tyr_tamer', n: 'Taming fire', d: 'Defeat the Forge Tyrant as the Beast tamer.', u: 'ab:snare' },
  {
    id: 'elites',
    n: 'Champion hunter',
    d: 'Slay 12 elites in one run.',
    u: 'relic:chalice',
    p: { k: 'elites', n: 12 }
  },
  { id: 'relics6', n: 'Hoarder', d: 'Hold 6 relics in one run.', u: 'relic:echo', p: { k: 'relics', n: 6 } },
  {
    id: 'secrets',
    n: 'Treasure hunter',
    d: 'Find 10 hidden rooms.',
    u: 'relic:mapr',
    p: { k: 'secrets', n: 10, life: 1 }
  },
  { id: 'nopot', n: 'Teetotaller', d: 'Win without drinking a healing flask.', u: 'relic:aegis' },
  { id: 'speed', n: 'Swift descent', d: 'Win in under 1500 turns.', u: 'relic:twin' },
  { id: 'bigfriend', n: 'Big friend', d: 'Tame a troll.', u: 'relic:kinship' },
  { id: 'circle9', n: 'Down to the ice', d: 'Reach the ninth circle of Hell.', u: 'relic:hourglass' },
  {
    id: 'crit25',
    n: 'Sharp eye',
    d: 'Land 25 critical hits in one run.',
    u: 'relic:bloodgem',
    p: { k: 'crit', n: 25 }
  },
  {
    id: 'scroll5',
    n: 'Bookworm',
    d: 'Read 5 scrolls in one run.',
    u: 'relic:scrollc',
    p: { k: 'scroll', n: 5 }
  },
  {
    id: 'abil40',
    n: 'Spellsword',
    d: 'Kill 40 foes with abilities in one run.',
    u: 'relic:grimoire',
    p: { k: 'abilK', n: 40 }
  },
  {
    id: 'floor15',
    n: 'Bloodbath',
    d: 'Kill 15 foes on one floor.',
    u: 'relic:bloodlust',
    p: { k: 'floorK', n: 15 }
  },
  { id: 'lowboss', n: 'By a thread', d: 'Kill a boss while below 15% health.', u: 'relic:torc' },
  {
    id: 'def10',
    n: 'Iron wall',
    d: 'Reach 10 defense in one run.',
    u: 'relic:bulwark',
    p: { k: 'def', n: 10 }
  },
  { id: 'circle5', n: 'Into the wrath', d: 'Reach the fifth circle of Hell (Wrath).', u: 'relic:storm' },
  {
    id: 'relics10',
    n: 'Collector',
    d: 'Hold 10 relics in one run.',
    u: 'relic:medal',
    p: { k: 'relics', n: 10 }
  },
  {
    id: 'win3',
    n: 'Three crowns',
    d: 'Win with 3 different heroes.',
    u: 'relic:wind',
    p: { k: 'wins', n: 3, life: 1 }
  },
  { id: 'heat16', n: 'Warming up', d: 'Win at heat 3 or more.', u: 'boon:insight' },
  {
    id: 'arena10',
    n: 'Pit fighter',
    d: 'Reach wave 10 in the Arena.',
    u: 'boon:reroll',
    p: { k: 'wave', n: 10 }
  },
  {
    id: 'spend400',
    n: 'Big spender',
    d: 'Spend 400 gold at merchants in one run.',
    u: 'boon:wares',
    p: { k: 'spend', n: 400 }
  },
  {
    id: 'arena20',
    n: 'Champion of the pit',
    d: 'Reach wave 20 in the Arena.',
    u: 'boon:haggle',
    p: { k: 'wave', n: 20 }
  },
  { id: 'satan', n: 'Harrower of Hell', d: 'Defeat Satan.', u: 'boon:lore' },
  { id: 'allwin', n: 'Every crown', d: 'Win with every hero.', p: { k: 'wins', n: 6, life: 1 } },
  { id: 'goodboy', n: "Who's a good boy", d: 'As the Beast tamer, tame Cerberus.', hid: 1 },
  { id: 'deep15', n: 'Abyss walker', d: 'Reach floor 15 in the Endless Deep.', p: { k: 'deep', n: 15 } },
  { id: 'deep20', n: 'Bottomless', d: 'Reach floor 20 in the Endless Deep.', p: { k: 'deep', n: 20 } },
  { id: 'heat5', n: 'Playing with fire', d: 'Win at heat 5 or more.' },
  { id: 'heat10', n: 'Into the furnace', d: 'Win at heat 10, with every curse active.' }
];
