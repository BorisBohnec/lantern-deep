/* ---------- rules ---------- */
const MON = {
  rat: { n: 'Rat', hp: 4, atk: 2, def: 0, xp: 2, sp: 100, note: 'Weak, comes in numbers' },
  bat: { n: 'Cave bat', hp: 3, atk: 2, def: 0, xp: 2, sp: 150, erratic: 1, note: 'Fast and erratic' },
  goblin: { n: 'Goblin', hp: 7, atk: 3, def: 0, xp: 4, sp: 100, note: 'A plain brawler' },
  skel: { n: 'Skeleton', hp: 9, atk: 3, def: 1, xp: 5, sp: 100, note: 'Armoured bones' },
  archer: {
    n: 'Skeleton archer',
    hp: 6,
    atk: 3,
    def: 0,
    xp: 5,
    sp: 100,
    ranged: 6,
    note: 'Shoots from range'
  },
  lancer: {
    n: 'Bone lancer',
    hp: 9,
    atk: 4,
    def: 1,
    xp: 7,
    sp: 90,
    lob: 'line',
    lr: 5,
    lcd: 3,
    note: 'Hurls bone spears into the 3 tiles in front of you, toward it. They land after your next move. Sometimes your own tile too: step sideways to be safe'
  },
  puffcap: {
    n: 'Puffcap',
    hp: 12,
    atk: 4,
    def: 0,
    xp: 8,
    sp: 75,
    lob: 'wall',
    lr: 5,
    lcd: 3,
    note: 'Lobs a spore cloud onto the 3 tiles across your path toward it. It bursts after your next move and poisons. Sometimes it covers your tile too'
  },
  sapper: {
    n: 'Goblin sapper',
    hp: 12,
    atk: 6,
    def: 1,
    xp: 10,
    sp: 100,
    lob: 'pair',
    lr: 6,
    lcd: 3,
    note: 'Throws bombs onto the 2 tiles you would step into walking at it. They blow after your next move. Sometimes one lands on you too'
  },
  slime: { n: 'Slime', hp: 10, atk: 2, def: 0, xp: 4, sp: 75, split: 1, note: 'Splits when struck' },
  spider: { n: 'Cave spider', hp: 8, atk: 3, def: 1, xp: 6, sp: 100, poison: 3, note: 'Its bite poisons' },
  sporeling: {
    n: 'Sporeling',
    hp: 5,
    atk: 2,
    def: 0,
    xp: 4,
    sp: 100,
    spores: 1,
    note: 'Bursts into poison spores when slain'
  },
  troll: {
    n: 'Cave troll',
    hp: 22,
    atk: 6,
    def: 1,
    xp: 14,
    sp: 90,
    regen: 2,
    note: 'Regenerates unless burning'
  },
  orc: { n: 'Orc brute', hp: 18, atk: 6, def: 1, xp: 10, sp: 75, note: 'Slow but hits hard' },
  imp: {
    n: 'Fire imp',
    hp: 8,
    atk: 4,
    def: 0,
    xp: 8,
    sp: 125,
    ranged: 5,
    rest: 2,
    fire: 1,
    note: 'Fast, throws fire that sets you burning, then needs 2 turns before the next throw'
  },
  hound: { n: 'Hellhound', hp: 10, atk: 5, def: 0, xp: 7, sp: 130, note: 'Fast, hunts in packs' },
  golem: { n: 'Magma golem', hp: 28, atk: 8, def: 4, xp: 16, sp: 60, note: 'Very slow, heavily armoured' },
  cultist: {
    n: 'Cultist',
    hp: 10,
    atk: 4,
    def: 0,
    xp: 9,
    sp: 100,
    caster: 1,
    note: 'Casts a hex that half ignores armour'
  },
  wraith: {
    n: 'Wraith',
    hp: 12,
    atk: 5,
    def: 0,
    xp: 10,
    sp: 100,
    phase: 1,
    drain: 1,
    note: 'Drifts through walls and drains life'
  },
  warden: {
    n: 'The Bone Warden',
    hp: 70,
    atk: 6,
    def: 2,
    xp: 30,
    sp: 100,
    boss: 1,
    mini: 1,
    sc: 1.45,
    glow: '210,220,255',
    note: 'His spears stay as walls of bone, and he sinks away and comes up elsewhere behind a ring of them. Look away from his gaze. Half damage except from the side that glows'
  },
  spore: {
    n: 'The Mother Spore',
    hp: 120,
    atk: 7,
    def: 1,
    xp: 40,
    sp: 100,
    boss: 1,
    mini: 1,
    rooted: 1,
    sc: 1.45,
    glow: '120,230,140',
    note: 'Rooted. Her cap is shut and lets little through: cut one of her roots and it opens for some turns'
  },
  root: {
    n: 'Root of the Mother Spore',
    hp: 10,
    atk: 0,
    def: 0,
    xp: 0,
    sp: 100,
    rooted: 1,
    glow: '255,155,224',
    note: 'It feeds the Mother Spore. Cut them all, and her cap opens for some turns'
  },
  tyrant: {
    n: 'The Forge Tyrant',
    hp: 255,
    atk: 14,
    def: 4,
    xp: 50,
    sp: 100,
    boss: 1,
    mini: 1,
    sc: 1.5,
    glow: '255,140,60',
    note: 'Charges across the forge, leaps onto you and rains fire; at half health he burns hotter, quicker, and leaves fire behind. His armour lets little through until his charge runs into an anvil'
  },
  king: {
    n: 'The Undead King',
    hp: 435,
    atk: 18,
    def: 3,
    xp: 0,
    sp: 100,
    boss: 1,
    mini: 1,
    sc: 1.5,
    glow: '170,110,255',
    note: 'Decrees, shadow sweeps, grasping hands; at half health a crown of thorns and shadow rain. He speaks laws: break one and his shadow strikes you, keep it and his guard opens. Carries the Key to Hell'
  },
  damned: {
    n: 'Damned soul',
    hp: 12,
    atk: 5,
    def: 1,
    xp: 9,
    sp: 100,
    note: 'A lost soul that claws at the living'
  },
  shade: { n: 'Shade', hp: 9, atk: 5, def: 0, xp: 9, sp: 110, phase: 1, note: 'Drifts through walls' },
  glutton: {
    n: 'Glutton',
    hp: 26,
    atk: 6,
    def: 1,
    xp: 14,
    sp: 70,
    lob: 'wall',
    lr: 5,
    lcd: 4,
    note: 'Slow. Spews bile across your path, sometimes onto you too: it lands after your next move and poisons'
  },
  hoarder: {
    n: 'Hoarder',
    hp: 13,
    atk: 5,
    def: 2,
    xp: 11,
    sp: 115,
    thief: 1,
    note: 'Steals your gold and runs. Kill it to get the gold back'
  },
  fury: { n: 'Fury', hp: 12, atk: 7, def: 0, xp: 11, sp: 140, note: 'Very fast and vicious' },
  heretic: {
    n: 'Heretic',
    hp: 12,
    atk: 5,
    def: 1,
    xp: 12,
    sp: 100,
    caster: 1,
    pyre: 1,
    note: 'Casts hexes. Bursts into flame when slain: step off the marked tiles'
  },
  centaur: {
    n: 'Centaur archer',
    hp: 15,
    atk: 6,
    def: 1,
    xp: 13,
    sp: 110,
    ranged: 6,
    note: 'A fast archer with a long reach'
  },
  deceiver: {
    n: 'Deceiver',
    hp: 12,
    atk: 6,
    def: 0,
    xp: 12,
    sp: 100,
    blink: 1,
    note: 'Steps out of nowhere right beside you'
  },
  mimic: {
    n: 'Mimic',
    hp: 26,
    atk: 8,
    def: 2,
    xp: 16,
    sp: 90,
    mimic: 1,
    note: 'A chest with teeth. Drops the real treasure when slain'
  },
  ashcat: { n: 'Ash cat', hp: 11, atk: 6, def: 0, xp: 10, sp: 135, note: 'A quick grey hunter' },
  harpy: { n: 'Harpy', hp: 12, atk: 6, def: 0, xp: 11, sp: 125, note: 'Swoops in on the wind' },
  gorger: {
    n: 'Gorger',
    hp: 24,
    atk: 6,
    def: 1,
    xp: 13,
    sp: 80,
    drain: 1,
    note: 'A slow walking maw that heals as it bites'
  },
  boar: { n: 'Cinder boar', hp: 18, atk: 7, def: 2, xp: 12, sp: 100, note: 'Thick hide and a foul temper' },
  frostfang: {
    n: 'Frostfang',
    hp: 15,
    atk: 6,
    def: 1,
    xp: 12,
    sp: 120,
    note: 'A pale wolf of the ice, quick and sure-footed'
  },
  icewraith: {
    n: 'Frozen traitor',
    hp: 16,
    atk: 6,
    def: 2,
    xp: 13,
    sp: 90,
    phase: 1,
    drain: 1,
    note: 'Drifts through the ice and drains life'
  },
  cerberus: {
    n: 'Cerberus',
    hp: 300,
    atk: 15,
    def: 3,
    xp: 70,
    sp: 110,
    boss: 1,
    sc: 1.6,
    glow: '255,120,60',
    note: 'Its three heads breathe fire in a fan toward you, and it calls hellhounds'
  },
  minotaur: {
    n: 'The Minotaur',
    hp: 300,
    atk: 14,
    def: 4,
    xp: 80,
    sp: 100,
    boss: 1,
    sc: 1.6,
    glow: '220,90,70',
    note: 'Lowers its horns and charges down a marked line. Make it hit a wall to stun it'
  },
  satan: {
    n: 'Satan',
    hp: 520,
    atk: 15,
    def: 5,
    xp: 150,
    sp: 100,
    boss: 1,
    sc: 2,
    glow: '255,60,40',
    note: 'He wants out. Hold the gate against him: stand on the gold tiles when he charges, strike while he lies open, and in the end strike his back'
  }
};
const POOLS = [
  [
    ['rat', 3, 1],
    ['bat', 2, 1],
    ['goblin', 3, 1],
    ['skel', 2, 2],
    ['archer', 2, 2],
    ['slime', 2, 2],
    ['lancer', 2, 2]
  ],
  [
    ['spider', 3, 4],
    ['slime', 2, 4],
    ['sporeling', 3, 4],
    ['troll', 1, 4],
    ['orc', 2, 5],
    ['bat', 1, 4],
    ['archer', 1, 4],
    ['puffcap', 2, 4]
  ],
  [
    ['imp', 2, 7],
    ['hound', 2, 7],
    ['golem', 1, 7],
    ['cultist', 2, 7],
    ['wraith', 2, 8],
    ['orc', 1, 7],
    ['sapper', 2, 7]
  ]
];
const BOSSES = { 3: 'warden', 6: 'spore', 9: 'tyrant', 10: 'king' };
const HPOOL = [
  [],
  [
    ['damned', 3],
    ['shade', 3],
    ['wraith', 1],
    ['cultist', 1],
    ['ashcat', 2]
  ],
  [
    ['fury', 3],
    ['damned', 2],
    ['shade', 1],
    ['imp', 2],
    ['harpy', 2]
  ],
  [
    ['glutton', 3],
    ['damned', 2],
    ['slime', 1],
    ['sporeling', 1],
    ['gorger', 2]
  ],
  [
    ['hoarder', 3],
    ['damned', 2],
    ['golem', 1],
    ['sapper', 1],
    ['boar', 2]
  ],
  [
    ['fury', 2],
    ['damned', 3],
    ['orc', 2],
    ['hound', 1],
    ['boar', 1]
  ],
  [
    ['heretic', 3],
    ['cultist', 2],
    ['damned', 2],
    ['imp', 1],
    ['boar', 1],
    ['ashcat', 1]
  ],
  [
    ['centaur', 2],
    ['damned', 2],
    ['hound', 1],
    ['fury', 1],
    ['golem', 1],
    ['harpy', 2]
  ],
  [
    ['deceiver', 3],
    ['shade', 2],
    ['cultist', 1],
    ['imp', 1],
    ['ashcat', 2]
  ],
  [
    ['icewraith', 3],
    ['damned', 2],
    ['deceiver', 1],
    ['golem', 1],
    ['frostfang', 3]
  ]
];
const HBOSS = { 3: 'cerberus', 7: 'minotaur' };
const CIRCLES = [
  '',
  'Limbo',
  'Lust',
  'Gluttony',
  'Greed',
  'Wrath',
  'Heresy',
  'Violence',
  'Fraud',
  'Treachery',
  "Satan's Throne"
];
const CIRCLE_D = [
  '',
  'Grey fog shrinks your sight, and shades drift through the walls.',
  'Gales sweep the halls: wait (Space) to brace, or they throw you.',
  'Mud holds you for a move; Cerberus guards the stairs.',
  'Iron weights roll down marked lines, and hoarders steal your gold.',
  'Everything hits a third harder, you included, and the Styx burns.',
  'Burning tombs erupt on marked tiles, and heretics burst into flame.',
  'Boiling blood, raking thorns and centaur archers; the Minotaur guards the stairs.',
  'Not every stair here is real, and not every chest is a chest.',
  'The floors are ice: you slide until something stops you.',
  "Break Satan's three seals, dodge his hellfire, then face him."
];
const BIOMES = [
  'The Crypt',
  'Fungal Caverns',
  'The Ember Forge',
  'The Hollow Throne',
  'The Endless Deep',
  'The Arena',
  'Limbo',
  'Lust',
  'Gluttony',
  'Greed',
  'Wrath',
  'Heresy',
  'Violence',
  'Fraud',
  'Treachery',
  "Satan's Throne"
];
const THEMES = {
  shop: { n: "a merchant's stall. Different merchants carry different wares", fs: 1 },
  pillars: { n: 'a pillared hall' },
  den: { n: 'a monster den' },
  ossuary: { n: 'an ossuary', fs: 2 },
  library: { n: 'a ruined library', fs: 1 },
  garden: { n: 'a mushroom grove', fs: 3 },
  pool: { n: 'a flooded cave' },
  crystal: { n: 'a crystal grotto', fs: 3 },
  workshop: { n: 'an abandoned workshop', fs: 4 },
  shrine: { n: 'a quiet shrine', fs: 1 },
  traps: { n: '' }
};
const THEME_POOL = [
  ['pillars', 'den', 'ossuary', 'library', 'shrine', 'traps'],
  ['pillars', 'den', 'garden', 'pool', 'crystal', 'traps'],
  ['pillars', 'den', 'workshop', 'shrine', 'traps'],
  [],
  ['pillars', 'den', 'ossuary', 'crystal', 'workshop', 'pool', 'traps', 'library']
];
const biomeOf = f => (f <= 3 ? 0 : f <= 6 ? 1 : f <= 9 ? 2 : f === 10 ? 3 : 4);
const PALS = [
  {
    fl: [
      [40, 31, 45],
      [128, 99, 80]
    ],
    wa: [
      [64, 50, 70],
      [176, 142, 128]
    ],
    fa: [
      [34, 26, 38],
      [100, 76, 72]
    ],
    mf: [31, 26, 39],
    mw: [52, 43, 60],
    mfa: [33, 27, 41],
    bg: '#0b080e'
  },
  {
    fl: [
      [22, 36, 38],
      [76, 118, 98]
    ],
    wa: [
      [34, 52, 56],
      [112, 160, 138]
    ],
    fa: [
      [18, 30, 32],
      [60, 96, 84]
    ],
    mf: [21, 32, 35],
    mw: [33, 50, 52],
    mfa: [22, 34, 36],
    bg: '#050c0b'
  },
  {
    fl: [
      [27, 23, 25],
      [106, 92, 86]
    ],
    wa: [
      [44, 30, 28],
      [148, 108, 92]
    ],
    fa: [
      [24, 19, 20],
      [80, 66, 62]
    ],
    mf: [27, 23, 25],
    mw: [48, 35, 33],
    mfa: [30, 25, 27],
    bg: '#0a0707'
  },
  {
    fl: [
      [34, 26, 50],
      [112, 92, 132]
    ],
    wa: [
      [56, 44, 78],
      [160, 136, 190]
    ],
    fa: [
      [30, 22, 44],
      [92, 74, 118]
    ],
    mf: [28, 22, 40],
    mw: [46, 38, 66],
    mfa: [30, 24, 44],
    bg: '#08060e'
  },
  {
    fl: [
      [22, 22, 40],
      [92, 96, 150]
    ],
    wa: [
      [38, 36, 70],
      [130, 128, 200]
    ],
    fa: [
      [22, 20, 42],
      [78, 74, 130]
    ],
    mf: [20, 20, 36],
    mw: [36, 34, 62],
    mfa: [24, 22, 44],
    bg: '#04040b'
  },
  {
    fl: [
      [58, 44, 30],
      [190, 152, 102]
    ],
    wa: [
      [78, 58, 40],
      [214, 172, 122]
    ],
    fa: [
      [48, 36, 26],
      [142, 106, 72]
    ],
    mf: [46, 36, 27],
    mw: [70, 54, 38],
    mfa: [52, 40, 30],
    bg: '#0d0905'
  }
];
(function () {
  const H = [
    [[34, 34, 40], [112, 112, 124], [50, 50, 60], [150, 150, 166], '#08080b'],
    [[44, 22, 40], [150, 80, 130], [70, 32, 62], [200, 110, 172], '#0c050b'],
    [[36, 34, 18], [122, 112, 62], [56, 50, 26], [162, 148, 82], '#0a0904'],
    [[44, 36, 18], [162, 132, 62], [70, 56, 26], [212, 174, 92], '#0c0904'],
    [[40, 20, 22], [132, 62, 56], [64, 28, 28], [182, 82, 72], '#0b0505'],
    [[40, 22, 14], [152, 86, 42], [62, 32, 20], [202, 112, 62], '#0c0603'],
    [[50, 16, 18], [162, 52, 50], [76, 22, 26], [202, 72, 70], '#0e0404'],
    [[22, 30, 36], [82, 112, 122], [36, 44, 58], [122, 142, 172], '#05070a'],
    [[30, 40, 54], [142, 172, 204], [46, 60, 82], [182, 212, 238], '#05080c'],
    [[30, 12, 12], [122, 40, 36], [52, 16, 16], [172, 52, 46], '#0a0303']
  ];
  for (const [f0, f1, w0, w1, bg] of H) {
    const dk = (c, k) => c.map(v => Math.round(v * k));
    PALS.push({
      fl: [f0, f1],
      wa: [w0, w1],
      fa: [dk(w0, 0.8), dk(w1, 0.66)],
      mf: dk(f0, 0.9),
      mw: dk(w0, 0.85),
      mfa: dk(w0, 0.7),
      bg
    });
  }
})();
const AFX = {
  armored: {
    n: 'Armoured',
    d: '+3 defense',
    c: '#c8d0dc',
    ap: m => {
      m.def += 3;
    }
  },
  swift: {
    n: 'Swift',
    d: 'acts faster',
    c: '#71e3d6',
    ap: m => {
      m.sp = Math.round((m.sp || MON[m.t].sp) * 1.5);
    }
  },
  vampiric: { n: 'Vampiric', d: 'heals from its hits', c: '#ff4d5e' },
  volatile: { n: 'Volatile', d: 'explodes when slain', c: '#f0892c' },
  shielded: {
    n: 'Shielded',
    d: 'a shield blocks one hit, then recovers',
    c: '#5aa0ff',
    ap: m => {
      m.shield = 1;
    }
  },
  brutal: {
    n: 'Brutal',
    d: '+50% attack',
    c: '#ff7a3d',
    ap: m => {
      m.atk = Math.round(m.atk * 1.5);
    }
  },
  regen: { n: 'Regenerating', d: 'heals every turn unless burning', c: '#7ee06a' },
  thorned: { n: 'Thorned', d: 'hurts you when you hit it', c: '#c58cff' }
};
