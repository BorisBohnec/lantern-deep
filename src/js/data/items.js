const SHOP = [
  {
    k: 'potion',
    n: 'Healing flask',
    d: 'Heals about a quarter of your health and cures poison and burning.',
    c: 18,
    spr: 'potion'
  },
  {
    k: 'bomb',
    n: 'Fire bomb',
    d: 'Throw it within 4 tiles. It explodes after your next move.',
    c: 24,
    spr: 'bomb'
  },
  {
    k: 'knives',
    n: 'Throwing knives (3)',
    d: 'Throw at a foe within 5 tiles for 1.5x your attack.',
    c: 22,
    spr: 'knives'
  },
  { k: 'frost', n: 'Frost vial', d: 'Freezes every foe within 2 tiles for 2 turns.', c: 26, spr: 'frost' },
  { k: 'bark', n: 'Ironbark draught', d: 'Take half damage for 6 turns.', c: 30, spr: 'bark' },
  { k: 'oil', n: 'Fire oil', d: 'Your next 6 hits deal 3 more damage and burn.', c: 22, spr: 'oil' },
  {
    k: 'flame',
    n: 'Scroll of flames',
    d: 'Every foe in sight takes heavy fire damage and burns for 3 turns.',
    c: 28,
    spr: 'scrollF'
  },
  {
    k: 'blink',
    n: 'Scroll of vanishing',
    d: 'Escape: you vanish to a safe spot and every hunter loses track of you.',
    c: 22,
    spr: 'scrollB'
  },
  {
    k: 'map',
    n: 'Scroll of mapping',
    d: 'Reveals the floor, the stairs, every trap and every hidden room.',
    c: 20,
    spr: 'scrollM'
  },
  {
    k: 'caltrops',
    n: 'Caltrops',
    d: 'Scatter spikes around you. Foes that step on them get hurt and stagger.',
    c: 20,
    spr: 'caltrops'
  },
  { k: 'horn', n: 'War horn', d: 'You deal 40% more damage for 6 turns.', c: 30, spr: 'horn' },
  {
    k: 'ether',
    n: 'Ether flask',
    d: 'All your abilities recharge at once, plus 2 spell or bone charges.',
    c: 34,
    spr: 'ether'
  },
  {
    k: 'net',
    n: 'Weighted net',
    d: 'Throw at a foe within 4 tiles: it cannot act for 3 turns.',
    c: 24,
    spr: 'net'
  },
  { k: 'whet', n: 'Whetstone', d: '+1 attack for the rest of this run.', c: 45, spr: 'sword' },
  { k: 'plate', n: 'Plate rivets', d: '+1 defense for the rest of this run.', c: 45, spr: 'shield' },
  { k: 'feast', n: 'Hearty stew', d: '+6 max health and heal 6.', c: 40, spr: 'stew' },
  {
    k: 'heart',
    n: 'Heart crystal',
    d: '+10 max health for the rest of this run, and heal 10.',
    c: 100,
    spr: 'heart'
  }
];
const PACK = [
  {
    k: 'potion',
    n: 'Healing flask',
    d: 'Heals about a quarter of your health and cures poison and burning.',
    spr: 'potion'
  },
  {
    k: 'flame',
    n: 'Scroll of flames',
    d: 'Every foe in sight takes heavy fire damage and burns for 3 turns.',
    spr: 'scrollF'
  },
  {
    k: 'blink',
    n: 'Scroll of vanishing',
    d: 'Escape: you vanish to a safe spot away from danger, and every hunter loses track of you.',
    spr: 'scrollB'
  },
  {
    k: 'map',
    n: 'Scroll of mapping',
    d: 'Reveals the floor, the stairs, every trap and every hidden room.',
    spr: 'scrollM'
  }
];
const BELT = {
  flame: {
    n: 'Scroll of flames',
    d: 'Every foe in sight takes heavy fire damage and burns for 3 turns. It sets off powder kegs too.',
    spr: 'scrollF',
    max: 5
  },
  blink: {
    n: 'Scroll of vanishing',
    d: 'Escape: you vanish to a safe spot away from danger, and every hunter loses track of you.',
    spr: 'scrollB',
    max: 5
  },
  map: {
    n: 'Scroll of mapping',
    d: 'Reveals the floor, the stairs, every trap and every hidden room.',
    spr: 'scrollM',
    max: 5
  },
  bomb: {
    n: 'Fire bomb',
    d: 'Throw it at a spot within 4 tiles you can see. It explodes after your next move and hurts everything around it, you included.',
    spr: 'bomb',
    max: 5,
    aim: 'area',
    r: 4
  },
  knives: {
    n: 'Throwing knives',
    d: 'Throw one at a foe within 5 tiles you can see: 1.5x your attack and it never misses. They come in bundles of 3.',
    spr: 'knives',
    max: 9,
    aim: 'foe',
    r: 5,
    pick: 3
  },
  frost: {
    n: 'Frost vial',
    d: 'Shatter it at your feet: every foe within 2 tiles freezes solid for 2 turns (guardians for 1).',
    spr: 'frost',
    max: 5
  },
  bark: {
    n: 'Ironbark draught',
    d: 'For the next 6 turns you take half damage from everything.',
    spr: 'bark',
    max: 5
  },
  oil: {
    n: 'Fire oil',
    d: 'Coat your weapon: your next 6 melee hits deal 3 more damage and set foes on fire.',
    spr: 'oil',
    max: 5
  },
  caltrops: {
    n: 'Caltrops',
    d: 'Scatter spikes on the open tiles around you. A foe that steps on them gets hurt and staggers for a turn; each spike breaks after one use. Yours never hurt you.',
    spr: 'caltrops',
    max: 5
  },
  horn: { n: 'War horn', d: 'Blow it: you deal 40% more damage for the next 6 turns.', spr: 'horn', max: 5 },
  ether: {
    n: 'Ether flask',
    d: 'Drink it: all your abilities recharge at once, and you regain 2 spell or bone charges.',
    spr: 'ether',
    max: 5
  },
  net: {
    n: 'Weighted net',
    d: 'Throw it at a foe within 4 tiles you can see: it is tangled and cannot act for 3 turns (bosses for 1).',
    spr: 'net',
    max: 5,
    aim: 'foe',
    r: 4
  }
};
const PK = Object.assign({ potion: PACK[0] }, BELT);
const randBelt = () =>
  pick([
    'bomb',
    'bomb',
    'knives',
    'knives',
    'frost',
    'bark',
    'oil',
    'flame',
    'blink',
    'map',
    'caltrops',
    'horn',
    'ether',
    'net'
  ]);
function beltIdx(k) {
  return (RUN.belt || []).indexOf(k);
}
function beltClean() {
  RUN.belt = RUN.belt || [null, null, null];
  for (let i = 0; i < 3; i++) {
    const k = RUN.belt[i];
    if (k && !((RUN.pack[k] | 0) > 0)) RUN.belt[i] = null;
  }
}
function beltRoom(k) {
  if (k === 'potion') return Math.max(0, potCap() - (RUN.pack.potion | 0));
  beltClean();
  const i = beltIdx(k);
  if (i >= 0) return BELT[k].max - (RUN.pack[k] | 0);
  return RUN.belt.indexOf(null) >= 0 ? BELT[k].max : 0;
}
function beltAdd(k, n) {
  if (k === 'potion') {
    const a = Math.max(0, Math.min(n, potCap() - (RUN.pack.potion | 0)));
    RUN.pack.potion = (RUN.pack.potion | 0) + a;
    return a;
  }
  beltClean();
  let i = beltIdx(k);
  if (i < 0) {
    i = RUN.belt.indexOf(null);
    if (i < 0) return 0;
    RUN.belt[i] = k;
    RUN.pack[k] = 0;
  }
  const a = Math.min(n, BELT[k].max - (RUN.pack[k] | 0));
  RUN.pack[k] = (RUN.pack[k] | 0) + a;
  return a;
}
function giveItem(k, n, x, y) {
  const got = beltAdd(k, n || 1);
  if (got > 0) {
    log(`You get ${got > 1 ? got + ' ' : 'a '}${PK[k].n.toLowerCase()}.`, 'good');
    return;
  }
  RUN.items.push({ k, x, y, n: n || 1 });
  log(`Your belt is full: the ${PK[k].n.toLowerCase()} drops to the floor.`, 'info');
}
let swapItem = null;
function openSwap(o) {
  swapItem = o;
  cancelWalk();
  if (typeof stopHold === 'function') stopHold();
  const B = BELT[o.k];
  openModal(
    'swap',
    `<h2>Your belt is full</h2><p class="mute">You found ${o.n > 1 ? o.n + ' ' : 'a '}<b>${B.n.toLowerCase()}</b>: ${B.d}</p><p>Swap it for one of these? The one you drop stays here on the floor.</p><div class="swaps">${RUN.belt.map((k, i) => (k ? `<button type="button" data-swapi="${i}"><img src="${icon(BELT[k].spr)}" alt=""> Drop ${BELT[k].n.toLowerCase()} (${RUN.pack[k] | 0})</button>` : '')).join('')}</div><div class="foot"><button type="button" class="go" data-close>Leave it</button></div>`
  );
}
function doSwap(i) {
  const o = swapItem;
  swapItem = null;
  if (!o || RUN.items.indexOf(o) < 0) {
    closeModal();
    return;
  }
  const old = RUN.belt[i],
    n = RUN.pack[old] | 0;
  RUN.pack[old] = 0;
  RUN.belt[i] = null;
  removeItem(o);
  beltAdd(o.k, o.n || BELT[o.k].pick || 1);
  RUN.items.push({ k: old, x: P.x, y: P.y, n, left: RUN.turn });
  log(`You drop the ${BELT[old].n.toLowerCase()} and take the ${BELT[o.k].n.toLowerCase()}.`, 'info');
  saveRun();
  closeModal();
}
const ISPR = {
  caltrops: 'caltrops',
  horn: 'horn',
  ether: 'ether',
  net: 'net',
  tomb: 'tomb',
  brazier: 'brazier',
  peddler: 'peddler',
  bomb: 'bomb',
  knives: 'knives',
  frost: 'frost',
  bark: 'bark',
  oil: 'oil',
  crate: 'cratei',
  keg: 'keg',
  boulder: 'boulder',
  tablet: 'tablet',
  potion: 'potion',
  flame: 'scrollF',
  blink: 'scrollB',
  map: 'scrollM',
  gold: 'gold',
  chest: 'chest',
  lockchest: 'lockchest',
  key: 'key',
  altar: 'altar',
  weapon: 'sword',
  armor: 'shield',
  merchant: 'merchant'
};
const WN = ['', 'Short sword', 'Broadsword', 'War axe', 'Runed blade', 'Kingsbane'];
const AN = ['', 'Leather jerkin', 'Chain shirt', 'Scale coat', 'Plate harness', 'Hollow mail'];
const MARKK = { melee: 1, ability: 1, knife: 1, fire: 1, spell: 1 };
const BLOCKABLE = { melee: 1, ability: 1, fire: 1, blast: 1, spell: 1, ally: 1, knife: 1 };
