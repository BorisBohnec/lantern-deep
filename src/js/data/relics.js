// Relics. Normal relics come in three tiers: common (small, stack up to `max` copies), rare (build-shaping,
// up to 2 copies) and legendary (one copy, deliberately too strong). Every `d` describes ONE copy.
// Cursed relics sit outside the tiers: one copy each, sold by the peddler. `cls`: only these heroes find it.
// The numbers are in LUCK_UP (core/state.js).
const LUCK_TXT =
  'Luck raises critical and dodge chance, anvil and coin flip odds, relic rarity and spotting traps. Each point helps a little less than the one before.';
const RELICS = [
  {
    id: 'lucky',
    n: 'Lucky coin',
    d: '+5% critical chance and +5% dodge chance per copy.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'rabbit',
    n: "Rabbit's foot",
    d: '+5 luck.',
    x: LUCK_TXT,
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'hunter',
    n: "Hunter's mark",
    d: '+25% damage per copy against elites and bosses.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'spikes',
    n: 'Spiked pauldrons',
    d: 'Melee attackers take half your defense in damage, per copy.',
    tier: 'c',
    max: 2,
    start: 1
  },
  {
    id: 'shard',
    n: 'Frost shard',
    d: '15% chance per copy that a melee hit freezes the foe.',
    x: 'Frozen for 1 turn.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'ember',
    n: 'Ember ring',
    d: '25% chance per copy that a melee hit sets the foe burning.',
    tier: 'c',
    max: 4,
    start: 1
  },
  {
    id: 'tooth',
    n: 'Gold tooth',
    d: 'Every pile of gold you pick up heals you 1 per copy.',
    tier: 'c',
    max: 2,
    start: 1
  },
  // 8.8: the only free restock in the game now (the Friendly haggler boon is gone).
  {
    id: 'haggler',
    n: "Haggler's coin",
    d: 'Merchants: your first restock is free, restocks cost 25% less and their goods 5% less.',
    x: 'Only wandering merchants, not the hooded peddler.',
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'piggy',
    n: 'Piggy bank',
    d: 'Each new floor, gain 10% of your gold per copy as interest.',
    x: 'Up to 100 gold per copy.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'bloodgem',
    n: 'Blood gem',
    d: 'Criticals heal you 2 per copy.',
    tier: 'c',
    max: 2
  },
  {
    id: 'chalice',
    n: 'Blood chalice',
    d: '+2 max health per copy for every elite or boss you slay.',
    tier: 'c',
    max: 3
  },
  {
    id: 'grimoire',
    n: 'Grimoire',
    d: 'Your abilities deal 25% more damage per copy.',
    tier: 'c',
    max: 4
  },
  {
    id: 'scrollc',
    n: 'Scroll case',
    d: '30% chance per copy that a belt item you use is not used up.',
    x: 'Healing flasks do not count.',
    tier: 'c',
    max: 2
  },
  {
    id: 'fang',
    n: 'Vampire fang',
    d: 'Every 3rd hit on a foe heals you 1 per copy.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'irons',
    n: 'Cruel irons',
    d: '+15% damage per copy against stunned or frozen foes.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'duel',
    n: "Duelist's glove",
    d: '+15% damage per copy while only one foe is next to you.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'sandals',
    n: "Pilgrim's sandals",
    d: '+1 max health per copy on every new floor you reach.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'quiver',
    n: 'Quiver',
    d: 'Knives deal +25% per copy, and elites drop 2 knives.',
    x: 'The knives go straight onto your belt.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'bandolier',
    n: 'Bandolier',
    d: 'Your belt holds 1 more kind of item per copy.',
    x: 'Use the new slots with the keys 5 and 6.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'gambeson',
    n: 'Padded gambeson',
    d: 'Your Guard meter fills 25% faster per copy.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'gauntlet',
    n: 'Reprisal gauntlet',
    d: 'Your Riposte deals 5 more damage per copy.',
    tier: 'c',
    max: 3,
    start: 1
  },
  {
    id: 'mapr',
    n: "Cartographer's map",
    d: 'You see the whole floor and everyone on it, live, and can walk through cracked walls.',
    x: 'Monsters, items, stairs, traps and hidden rooms. Abilities still need a clear line to their target.',
    tier: 'l',
    max: 1
  },
  {
    id: 'smokev',
    n: 'Smoke vial',
    d: 'Once per floor, falling below 30% health stuns foes near you.',
    tier: 'c',
    max: 1
  },
  {
    id: 'twin',
    n: 'Twin daggers',
    d: '25% chance per copy to strike twice.',
    tier: 'r',
    max: 2
  },
  {
    id: 'storm',
    n: 'Storm charm',
    d: 'Every 6th hit calls lightning on all foes in sight (3rd with 2).',
    tier: 'r',
    max: 2
  },
  {
    id: 'aegis',
    n: 'Aegis',
    d: 'Block one hit completely; it recharges in 10 turns (7 with 2).',
    tier: 'r',
    max: 2
  },
  {
    id: 'axe',
    n: "Butcher's cleaver",
    d: 'Every kill takes 1 turn per copy off your ability cooldowns.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'echo',
    n: 'Echo stone',
    d: 'Your abilities have a 15% chance per copy to recharge at once.',
    tier: 'r',
    max: 2
  },
  {
    id: 'stone',
    n: 'Stoneskin charm',
    d: 'Take 1 less damage from every hit.',
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'banner',
    n: 'War banner',
    d: '+1 attack per copy for every foe next to you.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'bloodlust',
    n: 'Bloodlust totem',
    d: '+1 attack per kill on this floor, up to +5 per copy.',
    tier: 'r',
    max: 2
  },
  {
    id: 'torc',
    n: "Berserker's torc",
    d: '+1 attack per copy for every 15% health you are missing.',
    tier: 'r',
    max: 2
  },
  {
    id: 'bulwark',
    n: 'Bulwark sigil',
    d: '+1 attack per copy for every 3 points of defense.',
    tier: 'r',
    max: 2
  },
  {
    id: 'censer',
    n: 'Ember censer',
    d: 'Foes next to you take fire damage every turn.',
    x: 'More on deeper floors; double with 2 copies.',
    tier: 'r',
    max: 2
  },
  {
    id: 'kit',
    n: "Alchemist's kit",
    d: 'Flasks heal +25% per copy; 2 copies add a flask every floor.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'ward',
    n: 'Ward stone',
    d: 'Immune to poison and burning; flame vents hurt you half as much.',
    tier: 'r',
    max: 1
  },
  {
    id: 'medal',
    n: "Collector's medal",
    d: '+1 attack for every 5 relics you carry (copies count).',
    tier: 'r',
    max: 1
  },
  {
    id: 'hexward',
    n: 'Hexward amulet',
    d: 'Your defense fully blocks hexes (normally only half of it counts).',
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'vengeance',
    n: 'Vengeance idol',
    d: 'If you lose 15% health or more in a single hit, your next hit deals +50% per copy.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'miser',
    n: "Miser's ring",
    d: '+1 attack per 100 gold you carry, up to +5 per copy.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'emberheart',
    n: 'Ember heart',
    d: "A burning foe's death sets its neighbours on fire.",
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'bonedice',
    n: 'Bone dice',
    d: 'Every critical hit takes 1 turn off your ability cooldowns.',
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'oath',
    n: 'Oath ring',
    d: 'After a Riposte, your Guard meter starts 30% full per copy.',
    tier: 'r',
    max: 2,
    start: 1
  },
  {
    id: 'breaker',
    n: "Breaker's buckle",
    d: 'Your Riposte also hits every other foe next to you.',
    tier: 'r',
    max: 1,
    start: 1
  },
  {
    id: 'phoenix',
    n: 'Phoenix feather',
    d: 'Revive once at full health, then 5 turns of double damage, half taken.',
    tier: 'l',
    max: 1,
    start: 1
  },
  {
    id: 'hourglass',
    n: 'Hourglass',
    d: 'Abilities recharge twice as fast; charge spells hold 2 more.',
    tier: 'l',
    max: 1
  },
  {
    id: 'execoin',
    n: "Executioner's coin",
    d: 'Foes at 25% health or less die to any hit of yours.',
    x: 'Bosses take double damage instead.',
    tier: 'l',
    max: 1,
    start: 1
  },
  {
    id: 'dragon',
    n: 'Dragon heart',
    d: '+3 attack, +2 defense and +30 max health; burning, vents and lava never hurt you.',
    tier: 'l',
    max: 1,
    start: 1
  },
  {
    id: 'wyrm',
    n: "Wyrm's eye",
    d: "+20% critical chance; criticals also hit the target's neighbours.",
    x: 'For the same damage.',
    tier: 'l',
    max: 1,
    start: 1
  },
  {
    id: 'gchain',
    n: 'Gilded chains',
    d: 'Cursed. +75% gold from piles and chests; you take 25% more damage.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'blackcat',
    n: 'Black cat',
    d: 'Cursed. Bad luck for everyone: +20% dodge chance, but 15% of your hits miss.',
    x: 'Melee, abilities, spells and knives can miss. Burning, poison and allies never do.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'bpact',
    n: 'Blood pact',
    d: 'Cursed. +3 attack and +10% crit; 25% less max health.',
    x: 'Every later max health gain is 25% smaller.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'hunger',
    n: 'Hungering stone',
    d: 'Cursed. Kills heal 10%; -1 health every 4 turns.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'veil',
    n: 'Shadow veil',
    d: 'Cursed. Foes only notice you from 2 tiles away; you take 25% more damage.',
    x: 'A foe that has noticed you still warns others close to it. Hitting a foe always wakes it. Bosses are not fooled.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'wildfire',
    n: 'Wild ember',
    d: 'Cursed. Your hits set foes on fire; each hit hurts you for 1, whatever protects you.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'leech',
    n: 'Leech crown',
    d: "Cursed. Each flask you find gives +5 max health instead; you can't drink or buy flasks.",
    x: 'Flasks you already carry are turned into max health too. It never heals you.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'die',
    n: 'Loaded die',
    d: 'Cursed. +25% crit chance; hits that are not critical deal 35% less.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'famine',
    n: 'Starving sigil',
    d: 'Cursed. +2 attack per floor since your last flask, up to +8.',
    x: 'Drinking one sets it back to 0.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'horde',
    n: 'Horde banner',
    d: 'Cursed. Elites drop relics 3x as often; every foe hunts you from the start.',
    x: 'They always know where you are, unless you are unseen.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'glass',
    n: 'Glass blade',
    d: 'Cursed. Your first hit on each foe deals 60% more damage; 25% less max health.',
    x: 'Every later max health gain is 25% smaller.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'crown',
    n: 'Cursed crown',
    d: 'Cursed. +40% experience and gold, but every foe has +1 attack.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'thornc',
    n: 'Thorn crown',
    d: 'Cursed. Melee attackers take their own blow back; your melee hits deal 40% less.',
    x: 'Counts the blow before your defense.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'mask',
    n: 'Berserk mask',
    d: "Cursed. +40% damage next to 2+ foes; can't drink with a foe adjacent.",
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'ledger',
    n: "Usurer's ledger",
    d: 'Cursed. Everything costs 40% less; you lose 15% of your gold each floor.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'candle',
    n: 'Last candle',
    d: 'Cursed. +50% damage for 120 turns a floor; then 25% less and almost no light.',
    x: "A guardian's lair counts as a new floor.",
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'ink',
    n: 'Blood ink',
    d: 'Cursed. Use abilities on cooldown or without mana for 10% of your health.',
    x: '10% of your max health, at least 4, and never your last. Vials and tames still run out.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'gskin',
    n: 'Golden skin',
    d: 'Cursed. Hits cost 10 gold per damage, not health; with no gold you take 50% more.',
    x: 'Without gold left, hits cost 50% more health. Poison, burning, lava and thorns always cost health.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'bell',
    n: "Jester's bell",
    d: 'Cursed. +20% dodge, and dodges fill Riposte twice as fast; you can never wait a turn.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'fblood',
    n: 'First blood',
    d: 'Cursed. Your first hit on each foe deals 1.75x damage; every later one deals 30% less.',
    x: 'Melee, abilities, spells and knives. Burning, poison and allies do not count.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'tether',
    n: 'Soul tether',
    d: 'Cursed. Companions and undead deal 30% more; each one that falls costs you 10% health.',
    x: '10% of your max health, at least 4. It cannot kill you. Ones you use up yourself cost nothing.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'magpie',
    n: 'Magpie skull',
    d: "Cursed. Take all three of a boss's relics; none from merchants or altars.",
    x: 'The hooded peddler still trades with you, and the altar of fortune still works.',
    cursed: 1,
    tier: 'x',
    max: 1
  },
  {
    id: 'wind',
    n: 'Second wind',
    d: 'Once per floor, at a quarter of your health, heal 25%.',
    tier: 'r',
    max: 1
  },
  {
    id: 'kinship',
    n: 'Kinship charm',
    d: 'Your companions and thralls have 30% more health.',
    x: 'Only the Beast tamer and the Necromancer can find it.',
    cls: ['tamer', 'necro'],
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
    d: `No ${TIER[t].n.toLowerCase()} relics are left for you, so it holds gold instead.`,
    tier: t,
    max: 99,
    purse: 1
  };
// Every relic has its own picture (RELIC_ART).
for (const k in RL) RL[k].ic = 'relic:' + (RL[k].purse ? 'purse' : k);
// Boris's ladder (12.6): heat N turns on the first N.
const CURSES = [
  { id: 'dim', n: 'Dim lantern', d: 'Your lantern radius is 2 smaller.', h: 1 },
  { id: 'hard', n: 'Hardened', d: 'Monsters have 25% more health.', h: 1 },
  { id: 'swarm', n: 'Swarm', d: '30% more monsters on every floor.', h: 1 },
  { id: 'barren', n: 'Barren', d: 'Half as many healing fountains and healing flasks.', h: 1 },
  { id: 'champ', n: 'Champions', d: 'Twice as many elites.', h: 1 },
  {
    id: 'alarm',
    n: 'Alarm',
    d: 'An elite that spots you calls for help after 5 turns, and everything nearby comes running. Kill it or stun it first. Out of its sight, the count starts over. Other monsters rarely call.',
    h: 1
  },
  { id: 'affix', n: 'Twisted elites', d: 'Elites have an extra modifier 80% of the time.', h: 1 },
  {
    id: 'guard',
    n: 'Mighty guardians',
    d: 'The Bone Warden, the Mother Spore and the Forge Tyrant have 40% more health.',
    h: 1
  },
  {
    id: 'reach',
    n: "The King's reach",
    d: 'The Bone Warden, the Mother Spore and the Forge Tyrant speak the laws of the Undead King.',
    h: 1
  },
  {
    id: 'rise',
    n: 'The King rises',
    d: 'Slain, the Undead King gets up again in his tomb with full health and all four laws. Beat him and your hero wears gold.',
    h: 1
  }
];
// The curses that stood in the same places before 12.6, for runs saved with them.
const CURSE_WAS = { sharp: 'alarm', hunters: 'affix', frenzy: 'guard', volatile: 'reach', tyrant: 'rise' };
// Feats unlock things. u: what it unlocks ('ab:id', 'relic:id', 'mode:id'), or none.
// p: a counted goal { k: tally key, n: target, cls: only as this hero, life: counts across runs };
// progress is checked in one place (tallySet in world/run-end.js) and the best value is kept in META.prog.
const FEATS = [
  { id: 'first', n: 'Into the dark', d: 'Reach the Fungal Caverns.' },
  { id: 'warden', n: 'Grave robber', d: 'Defeat the Bone Warden.', u: 'relic:smokev' },
  { id: 'spore', n: 'Weed killer', d: 'Defeat the Mother Spore.', u: 'relic:ward' },
  { id: 'tyrant', n: 'Forge breaker', d: 'Defeat the Forge Tyrant.', u: 'relic:censer' },
  { id: 'win', n: 'Kingslayer', d: 'Defeat the Undead King.', u: 'mode:arena' },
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
  { id: 'tyr_necro', n: 'Ashes to ashes', d: 'Defeat the Forge Tyrant as the Necromancer.', u: 'ab:bonearm' },
  {
    id: 'tame3',
    n: 'Menagerie',
    d: 'Tame 3 different kinds of beast in one run.',
    u: 'ab:sac',
    p: { k: 'tame', n: 3, cls: 'tamer' }
  },
  { id: 'tyr_tamer', n: 'Taming fire', d: 'Defeat the Forge Tyrant as the Beast tamer.', u: 'ab:spear' },
  {
    id: 'notes60',
    n: 'Encore',
    d: 'Play 60 notes in one run as the Dancer.',
    u: 'ab:finale',
    p: { k: 'notes', n: 60, cls: 'dancer' }
  },
  { id: 'tyr_dancer', n: 'Dancing on embers', d: 'Defeat the Forge Tyrant as the Dancer.', u: 'ab:sweep' },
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
  { id: 'bigfriend', n: 'Mushroom friend', d: 'Tame a puffcap.', u: 'relic:kinship' },
  { id: 'circle9', n: 'First at the gate', d: 'Reach the gate of Hell before Satan does.', u: 'relic:hourglass' },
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
  { id: 'circle5', n: 'Into Hell', d: 'Follow Satan into Hell.', u: 'relic:storm' },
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
  { id: 'heat16', n: 'Warming up', d: 'Win at heat 3 or more.' },
  {
    id: 'arena10',
    n: 'Pit fighter',
    d: 'Reach wave 10 in the Arena.',
    p: { k: 'wave', n: 10 }
  },
  {
    id: 'spend400',
    n: 'Big spender',
    d: 'Spend 400 gold at merchants in one run.',
    p: { k: 'spend', n: 400 }
  },
  {
    id: 'arena20',
    n: 'Champion of the pit',
    d: 'Reach wave 20 in the Arena.',
    p: { k: 'wave', n: 20 }
  },
  { id: 'satan', n: 'Harrower of Hell', d: 'Hold the gate against Satan.' },
  { id: 'allwin', n: 'Every crown', d: 'Win with every hero.', p: { k: 'wins', n: 7, life: 1 } },
  { id: 'goodboy', n: "Who's a good boy", d: 'As the Beast tamer, tame Cerberus.', hid: 1 },
  { id: 'heat5', n: 'Playing with fire', d: 'Win at heat 5 or more.' },
  { id: 'heat10', n: 'Into the furnace', d: 'Win at heat 10, with every curse active.' }
];
