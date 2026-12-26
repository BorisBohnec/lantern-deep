const disc = () => (1 - 0.05 * relN('idol')) * (hasR('ledger') ? 0.6 : 1);
const INC = {
  potion: 0.15,
  flame: 0.15,
  blink: 0.15,
  map: 0.15,
  bomb: 0.15,
  knives: 0.15,
  frost: 0.15,
  bark: 0.15,
  oil: 0.15,
  fmap: 0.3,
  akit: 0.3,
  token: 0.4
};
// Haggler's coin (8.8): merchant goods 5% less, restocks 25% less and the first one free.
const mdisc = () => disc() * (hasR('haggler') ? 0.95 : 1);
const price = (s, extra) =>
  Math.max(
    1,
    Math.round(
      (s.c + Math.max(0, RUN.floor - 2) * 5) *
        mdisc() *
        (1 + (INC[s.k] || 0.15) * (((RUN.buys || {})[s.k] || 0) + (extra || 0)))
    )
  );
// 8.8: flasks, 2 or 3 belt items , and now and then a floor map,
// an anvil repair kit or a reroll token. One relic, one copy: Restock rerolls it until you buy it.
function mkStock() {
  const st = { potion: 99 };
  for (const k of shuffle([
    'bomb',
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
  ]).slice(0, ri(2, 3)))
    st[k] = ri(2, 4);
  if (R() < 0.35 && RUN.mapF !== RUN.floor) st.fmap = 1;
  if (R() < 0.3) st.akit = 1;
  if (R() < 0.3) st.token = 1;
  return st;
}
function mkRelics() {
  const relics = offerRelics(1, null, { noPurse: 1 }),
    rstock = {};
  for (const id of relics) rstock[id] = 1;
  return { relics, rstock };
}
const relLeft = id => (shopObj && shopObj.rstock ? shopObj.rstock[id] | 0 : 1);
const restockCost = () =>
  shopObj && !shopObj.rr && hasR('haggler')
    ? 0
    : Math.round(
        (20 + 6 * RUN.floor) *
          (1 + 0.75 * ((shopObj && shopObj.rr) || 0)) *
          disc() *
          (hasR('haggler') ? 0.75 : 1)
      );
function restock() {
  if (!shopObj) return;
  const c = restockCost();
  if (P.gold < c) return snd('denied', null, null, { now: 1 });
  snd('buy', null, null, { now: 1 });
  P.gold -= c;
  tallyAdd('spend', c);
  shopObj.rr = (shopObj.rr || 0) + 1;
  shopObj.stock = mkStock();
  // The relic rerolls too, until you have bought it; once bought, nothing takes its place.
  if (!(shopObj.relics || []).some(id => shopObj.rstock && shopObj.rstock[id] === 0))
    Object.assign(shopObj, mkRelics());
  log(
    c
      ? `You pay ${c} gold and the merchant digs out fresh wares.`
      : 'The merchant digs out fresh wares, on the house.',
    'gold'
  );
  saveRun();
  renderShop();
  renderUI();
}
// Try your luck (8.8): some merchants offer one bet. You stake half your gold: win and the stake
// comes back doubled, lose and it is gone. 40% to win, better with luck, 75% at most.
const gambleStake = () => Math.max(10, Math.floor(P.gold / 2));
const gambleOdds = () => Math.max(0.2, Math.min(0.75, 0.4 + luckUp(LUCK_UP.bet)));
function gamble(roll) {
  if (!shopObj || shopObj.gamble !== 1 || P.gold < 10) return snd('denied', null, null, { now: 1 });
  const st = gambleStake();
  shopObj.gamble = 2;
  if ((roll ?? R()) < gambleOdds()) {
    P.gold += st;
    snd('relic', null, null, { now: 1 });
    log(`The merchant flips a coin... and you win! +${st} gold.`, 'gold');
  } else {
    P.gold -= st;
    tallyAdd('spend', st);
    snd('denied', null, null, { now: 1 });
    log(`The merchant flips a coin... and pockets your ${st} gold.`, 'bad');
  }
  saveRun();
  renderShop();
  renderUI();
}
function stockOf() {
  if (!shopObj) return {};
  if (!shopObj.stock) shopObj.stock = mkStock();
  return shopObj.stock;
}
const TIERCOST = { c: 0.7, r: 1.3, l: 2.6 };
const relicPrice = id => Math.round((140 + RUN.floor * 12) * (TIERCOST[(RL[id] || {}).tier] || 1) * mdisc());
// Paid training (11.4): a small upgrade for gold. Each one costs 150 more than the last, all run long.
const trainPrice = () => Math.round((TUNE('train') ?? 150) * (1 + (RUN.trained | 0)) * mdisc());
const canTrain = () => PERKS.some(p => p.sm && perkOk(p));
function buyTraining() {
  const c = trainPrice();
  if (!shopObj || RUN.paidUp || !canTrain() || P.gold < c) return snd('denied', null, null, { now: 1 });
  snd('buy', null, null, { now: 1 });
  P.gold -= c;
  tallyAdd('spend', c);
  RUN.trained = (RUN.trained | 0) + 1;
  RUN.paidUp = 1;
  RUN.perkOpts = null;
  log(`You pay ${c} gold for training.`, 'gold', SEEN);
  // The choices are rolled before the save, so a reload shows the same ones.
  openPerk();
  tutEv('shop');
  saveRun();
  renderUI();
}
// Locked case (12.1): one price for the case, and one relic out of it at random; then it stays shut.
// 350 gold on floor 5, 25 more on each floor below, 450 at most (12.2).
const casePrice = () => Math.round(Math.min(450, 225 + 25 * RUN.floor) * (TUNE('case') ?? 1) * mdisc());
const caseIds = () => (hasR('magpie') || !shopObj ? [] : (shopObj.cs || []).filter(id => RL[id] && canGain(id)));
// The chance of each relic in the case. Luck moves some of it from the common ones to the better ones, and
// the relics of one tier share that tier's chance. A tier that is not in the case leaves its part to the others.
const caseOdds = ids => {
  const l = (TUNE('caseL') ?? 0.04) + luckUp(LUCK_UP.leg),
    r = (TUNE('caseR') ?? 0.25) + luckUp(LUCK_UP.rare),
    W = { l, r, c: 1 - l - r },
    w = ids.map(id => W[RL[id].tier] / ids.filter(q => RL[q].tier === RL[id].tier).length),
    sum = w.reduce((a, b) => a + b, 0);
  return w.map(x => x / sum);
};
// While the light still runs over the case: { o: the merchant, at: the relic it is on }.
let caseSpin = null;
function buyCase() {
  const ids = caseIds(),
    c = casePrice();
  if (!ids.length || shopObj.csSold || P.gold < c) return snd('denied', null, null, { now: 1 });
  snd('buy', null, null, { now: 1 });
  P.gold -= c;
  tallyAdd('spend', c);
  const odds = caseOdds(ids);
  let x = R(),
    k = 0;
  while (k < ids.length - 1 && (x -= odds[k]) >= 0) k++;
  shopObj.cs = ids;
  shopObj.csSold = ids[k];
  // The relic is yours and saved at once. The light only shows which one it is, and the fanfare waits for it.
  gainRelic(ids[k], 1);
  tutEv('shop');
  saveRun();
  spinCase(ids, k);
}
function spinCase(ids, k) {
  const o = shopObj,
    run = RUN,
    last = ids.length * 2 + k;
  const sp = (caseSpin = { o, at: 0 });
  let n = 0;
  const step = () => {
    if (RUN !== run) return;
    if (reduced || n > last || shopObj !== o || modal !== 'shop') {
      if (caseSpin === sp) caseSpin = null;
      relicFanfare(ids[k]);
      if (modal === 'shop' && shopObj === o) renderShop();
      renderUI();
      return;
    }
    sp.at = n % ids.length;
    for (const [i, el] of card.querySelectorAll('.cr').entries()) el.classList.toggle('on', i === sp.at);
    n++;
    // Slower towards the end, with a breath on the last one.
    setTimeout(step, n > last ? 550 : 60 + 200 * (n / last) ** 3);
  };
  renderShop();
  step();
}
function caseHtml() {
  const sold = shopObj.csSold,
    spin = caseSpin && caseSpin.o === shopObj,
    ids = sold ? (shopObj.cs || []).filter(id => RL[id]) : caseIds();
  if (!ids.length) return '';
  const odds = caseOdds(ids),
    c = casePrice(),
    pc = p => (p < 0.1 ? (p * 100).toFixed(1) : Math.round(p * 100)) + '%';
  return `<div class="shcase"><div><b>Locked case</b> <span class="mute">${
    !sold
      ? 'Pay once and get one of these at random. Luck helps.'
      : spin
        ? 'Which one will it be?'
        : `You got the ${RL[sold].n}.`
  }</span></div>${sold ? '' : `<button type="button" data-case ${P.gold < c ? 'disabled' : ''}>${c} gold</button>`}</div><div class="crs">${ids
    .map((id, i) => {
      const r = RL[id];
      return `<div class="cr t-${r.tier}${!sold ? '' : spin ? (i === caseSpin.at ? ' on' : '') : id === sold ? ' on' : ' lost'}" title="${attr(fullD(r))}">${sold ? '' : relicCount(id)}<img src="${icon(r.ic)}" alt=""><b>${r.n}</b><span class="tier">${TIER[r.tier].n}${sold ? '' : ', ' + pc(odds[i])}</span><span class="mute">${r.d}</span></div>`;
    })
    .join('')}</div>`;
}
function openShop(o) {
  shopObj = o;
  // Merchants from before 8.8 may hold two relics; keep the first.
  if (o.relics && o.relics.length > 1) o.relics = o.relics.slice(0, 1);
  if (o.gamble == null) o.gamble = R() < 0.4 ? 1 : 0;
  openModal('shop', '');
  renderShop();
}
function shopExtras() {
  const c = trainPrice(),
    left = canTrain(),
    cs = caseHtml();
  return `<div class="srow"><img src="${icon(perkIcon('str'))}" alt=""><div><b>Training</b><div class="mute">Choose 1 of 3 small upgrades. Each one costs more than the last.</div></div><button type="button" data-train ${!left || P.gold < c ? 'disabled' : ''}>${left ? c + ' gold' : 'Nothing left'}</button></div>${cs && cs + '<p class="shwares"><b>Wares</b></p>'}`;
}
function renderShop() {
  const rl = ((shopObj && shopObj.relics) || []).filter(
    id => !hasR('magpie') && RL[id] && !RL[id].purse && canGain(id)
  );
  card.innerHTML = `<h2>Wandering merchant</h2><p class="mute">${shopObj.greet || (shopObj.greet = pick(['Coin for comfort, friend.', 'Fresh stock, mostly.', 'Everything must go. Slowly.']))} You carry <b class="px" style="color:var(--gold)">${P.gold} gold</b>.</p>${rl
    .map(id => {
      const r = RL[id],
        rp = relicPrice(id),
        left = relLeft(id);
      return `<div class="srow${left ? '' : ' sold'}" title="${attr(fullD(r))}"><img src="${icon(r.ic)}" alt="" class="ri t-${r.tier}"><div><b>Relic: ${r.n}</b> ${relicCount(id)}${relicTag(id)} <span class="mute">${left ? `${left} in stock` : 'sold out'}</span><div class="mute">${r.d}</div></div><button type="button" data-buyrelic="${id}" ${!left || P.gold < rp ? 'disabled' : ''}>${left ? rp + ' gold' : 'Sold out'}</button></div>`;
    })
    .join('')}${shopExtras()}${SHOP.map((s, i) => {
    const st = stockOf(),
      left = st[s.k] | 0;
    if (!(s.k in st) || (s.k === 'potion' && hasR('leech'))) return '';
    const c = price(s),
      m = canBuy(i);
    return `<div class="srow${left ? '' : ' sold'}" title="${attr(fullD(s))}"><img src="${icon(s.spr)}" alt=""><div><b>${s.n}</b> <span class="mute">${left >= 99 ? 'plenty' : left ? `${left} in stock` : 'sold out'}${s.k === 'potion' ? `, you carry ${RUN.pack.potion | 0} of ${potCap()}` : s.k === 'akit' && RUN.akit ? `, you carry ${RUN.akit}` : s.k === 'token' && RUN.rerolls ? `, you hold ${RUN.rerolls}` : BELT[s.k] ? (beltIdx(s.k) >= 0 ? `, on your belt: ${RUN.pack[s.k] | 0}` : beltRoom(s.k) ? '' : ', belt full') : ''}</span><div class="mute">${s.d}</div></div><div class="qty"><button type="button" data-buy="${i}" data-n="1" ${m < 1 ? 'disabled' : ''}>${!left ? 'Sold out' : PK[s.k] && beltRoom(s.k) < 1 ? (s.k === 'potion' ? 'Pack full' : 'Belt full') : `${c} gold`}</button><button type="button" class="ghost" data-buy="${i}" data-n="max" ${m < 2 ? 'disabled' : ''} title="Buy as many as you can afford">Max${m >= 2 ? ` (${m})` : ''}</button></div></div>`;
  }).join(
    ''
  )}<p class="mute small">Every merchant carries different wares, and prices climb a little each time you buy the same thing. Not what you need? <b>Restock</b> for new wares and a new relic (once you buy the relic, no other takes its place); it costs more each time with the same merchant. Belt items fill slots 2 to 4.${hasR('magpie') ? ' <b>Your magpie skull keeps her relics from you.</b>' : ''}${hasR('leech') ? ' <b>Your leech crown will not let you buy flasks.</b>' : ''}</p><div class="foot"><button type="button" class="restock" data-restock ${P.gold < restockCost() ? 'disabled' : ''}><img src="${icon('coin')}" alt=""> Restock wares: ${restockCost() ? restockCost() + ' gold' : 'free'}</button>${shopObj.gamble === 1 ? `<button type="button" class="restock" data-gamble ${P.gold < 10 ? 'disabled' : ''} title="Stake half your gold: win and it doubles, lose and it is gone. ${Math.round(gambleOdds() * 100)}% chance.">Try your luck? ${gambleStake()} gold</button>` : ''}<button type="button" class="go" data-close>Leave</button></div>`;
}
function canBuy(i) {
  const s = SHOP[i];
  if (!s) return 0;
  if (s.k === 'potion' && hasR('leech')) return 0;
  let cap = stockOf()[s.k] | 0;
  if (PK[s.k]) cap = Math.min(cap, Math.floor(beltRoom(s.k) / ((BELT[s.k] && BELT[s.k].pick) || 1)));
  let n = 0,
    g = P.gold;
  while (n < cap) {
    const c = price(s, n);
    if (g < c) break;
    g -= c;
    n++;
  }
  return n;
}
function buy(i, want) {
  const s = SHOP[i];
  if (!s) return;
  if (PK[s.k] && beltRoom(s.k) < 1) {
    log(s.k === 'potion' ? 'You cannot carry more flasks.' : 'Your belt has no room for that.', 'info');
    return;
  }
  const n = Math.min(canBuy(i), want === 'max' ? Infinity : want || 1);
  if (n < 1) return snd('denied', null, null, { now: 1 });
  snd('buy', null, null, { now: 1 });
  sfxLast.heal = performance.now();
  let c = 0;
  RUN.buys = RUN.buys || {};
  for (let k = 0; k < n; k++) {
    c += price(s);
    RUN.buys[s.k] = (RUN.buys[s.k] || 0) + 1;
  }
  P.gold -= c;
  tallyAdd('spend', c);
  stockOf()[s.k] = Math.max(0, (stockOf()[s.k] | 0) - n);
  c = Math.round(c / n);
  if (PK[s.k]) beltAdd(s.k, n * ((BELT[s.k] && BELT[s.k].pick) || 1));
  else if (s.k === 'fmap') floorMap();
  else if (s.k === 'akit') RUN.akit = (RUN.akit | 0) + n;
  else if (s.k === 'token') RUN.rerolls = (RUN.rerolls | 0) + n;
  log(
    n > 1 ? `You buy ${n} of: ${s.n.toLowerCase()}, for ${c * n} gold.` : `You buy a ${s.n.toLowerCase()}.`,
    'gold'
  );
  tutEv('shop');
  saveRun();
  renderShop();
  renderUI();
}
let pedObj = null;
const cursedPrice = () => Math.round((120 + 20 * RUN.floor) * disc());
const hpPrice = () => Math.max(3, Math.round(P.mhp * 0.15)),
  hpOk = () => P.mhp - hpPrice() >= 10;
function openPeddler(o) {
  pedObj = o;
  if (!o.relics) o.relics = shuffle(RELICS.filter(r => r.cursed && !hasR(r.id)).map(r => r.id)).slice(0, 3);
  const cp = cursedPrice(),
    rl = o.relics.filter(id => !hasR(id));
  openModal(
    'peddler',
    `<h2>Hooded peddler</h2><p class="mute">"Power, friend. It only costs a little of you." You carry <b class="px" style="color:var(--gold)">${P.gold} gold</b>.</p>${
      rl.length
        ? rl
            .map(id => {
              const r = RL[id];
              return `<div class="srow" title="${attr(fullD(r))}"><img src="${icon(r.ic)}" alt=""><div><b>${r.n}</b><div class="mute">${r.d.replace(/^Cursed\. /, '')}</div></div><div class="qty"><button type="button" data-curse="${id}" ${P.gold < cp ? 'disabled' : ''}>${cp} gold</button><button type="button" class="ghost" data-cursehp="${id}" ${hpOk() ? '' : 'disabled'} title="Pay with ${hpPrice()} of your max health, for good">${hpPrice()} max health</button></div></div>`;
            })
            .join('')
        : '<p>Nothing left to sell.</p>'
    }<p class="mute small">Cursed relics never come off. Paying in blood takes about 15% of your max health, for good (you need at least 10 left afterwards). Each cursed relic also <b>corrupts your soul</b>: the lords of Hell grow stronger for every one you carry${corrupt() ? ` (you carry ${corrupt()})` : ''}.</p><div class="foot"><button type="button" class="go" data-close>Leave</button></div>`
  );
}
function buyCursed(id, hp) {
  const cp = cursedPrice();
  if (!pedObj || !RL[id] || hasR(id)) return;
  if (hp) {
    if (!hpOk()) return;
    const l = loseMhp(hpPrice());
    addBurst(P.x, P.y, '#e5414f', 14);
    log(`The peddler takes ${l} of your max health as payment.`, 'bad');
  } else {
    if (P.gold < cp) return;
    P.gold -= cp;
  }
  gainRelic(id);
  log(`You take the ${RL[id].n}. It feels heavier than it should.`, 'bad');
  saveRun();
  openPeddler(pedObj);
  renderUI();
}
function buyRelic(id) {
  const rp = relicPrice(id);
  if (hasR('magpie') || !RL[id] || RL[id].purse || !canGain(id) || relLeft(id) < 1 || P.gold < rp)
    return snd('denied', null, null, { now: 1 });
  snd('buy', null, null, { now: 1 });
  P.gold -= rp;
  if (shopObj) {
    shopObj.rstock = shopObj.rstock || {};
    shopObj.rstock[id] = relLeft(id) - 1;
  }
  tallyAdd('spend', rp);
  gainRelic(id);
  tutEv('shop');
  saveRun();
  renderShop();
  renderUI();
}
const altarGold = () =>
  Math.round(
    (50 + RUN.floor * 8) *
      (altarObj && RL[altarObj.relic] && RL[altarObj.relic].tier === 'l' ? 2 : 1) *
      disc()
  );
function openAltar(o) {
  if (hasR('magpie')) return say('The magpie skull clacks its beak. Altars have no relics for you.');
  altarObj = o;
  if (!RL[o.relic] || RL[o.relic].purse || !canGain(o.relic)) {
    const id = offerRelics(1, o.kind === 'blood' ? BLOOD_NO : [], { noPurse: 1 })[0];
    if (!id) {
      o.used = 1;
      log('The altar is cold. It has nothing left to offer you.', 'info');
      return;
    }
    o.relic = id;
  }
  const r = RL[o.relic];
  const blood = o.kind === 'blood',
    loss = Math.round(P.mhp * 0.2),
    g = altarGold();
  openModal(
    'altar',
    `<h2>${blood ? 'Blood altar' : 'Golden altar'}</h2><p class="mute">${blood ? `It asks for ${loss} of your max health, for good.` : `It asks for ${g} gold.`} In return it offers:</p><div class="choices"><div class="choice static t-${r.tier}">${relicCount(o.relic)}<img src="${icon(r.ic)}" alt="" class="ri"><span class="t">${r.n}</span>${relicTag(o.relic)}<span>${r.d}</span></div></div><div class="foot"><button type="button" class="ghost" data-close>Leave it</button><button type="button" class="go" data-altar ${!blood && P.gold < g ? 'disabled' : ''}>${blood ? `Give ${loss} max health` : `Pay ${g} gold`}</button></div>`
  );
}
function acceptAltar() {
  const o = altarObj;
  if (!o || o.used || hasR('magpie')) return;
  const blood = o.kind === 'blood';
  if (blood) {
    loseMhp(Math.round(P.mhp * 0.2));
    addBurst(P.x, P.y, '#e5414f', 14);
  } else {
    const g = altarGold();
    if (P.gold < g) return;
    P.gold -= g;
  }
  o.used = 1;
  gainRelic(o.relic);
  saveRun();
  closeModal();
}
// Fortune altar (8.8): a quiet room with one altar by the wall. Each offering buys 1 luck; the price
// rises by half each time, 3 offerings per altar.
let shrineObj = null;
const SHRINE_MAX = 3;
// 9.0: dearer. (40 + 10 per floor), then +75% for each offering at the same altar.
const shrineCost = o =>
  Math.round(
    ((TUNE('shrineBase') ?? 40) + (TUNE('shrineFloor') ?? 10) * RUN.floor) *
      (1 + (TUNE('shrineStep') ?? 0.75) * ((o && o.n) | 0)) *
      disc()
  );
function openShrine(o) {
  shrineObj = o;
  const n = o.n | 0,
    c = shrineCost(o),
    done = n >= SHRINE_MAX;
  openModal(
    'shrine',
    `<h2>Altar of fortune</h2><p class="mute">Coins glitter in a shallow bowl of still water. Your luck: <b class="px" style="color:var(--gold)">${luckN()}</b>. You carry <b class="px" style="color:var(--gold)">${P.gold} gold</b>.</p><p>Your luck gives you ${luckD(luckN(), P.cls)}</p><div class="foot"><button type="button" class="ghost" data-close>Leave</button><button type="button" class="go" data-shrine ${done || P.gold < c ? 'disabled' : ''}>${done ? 'The bowl is full' : `Offer ${c} gold: +1 luck`}</button></div>`
  );
}
function offerShrine() {
  const o = shrineObj;
  if (!o || (o.n | 0) >= SHRINE_MAX) return;
  const c = shrineCost(o);
  if (P.gold < c) return snd('denied', null, null, { now: 1 });
  P.gold -= c;
  tallyAdd('spend', c);
  o.n = (o.n | 0) + 1;
  if (o.n >= SHRINE_MAX) o.used = 1;
  RUN.luck = (RUN.luck | 0) + 1;
  snd('relic', null, null, { now: 1 });
  addBurst(o.x, o.y, '#6cc04a', 14);
  log(`The coins sink without a sound. You feel luckier (luck ${luckN()}).`, 'gold');
  saveRun();
  openShrine(o);
  renderUI();
}
