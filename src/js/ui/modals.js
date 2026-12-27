/* ---------- modals ---------- */
let armUntil = 0,
  armT = 0,
  armNext = false;
const ARMED = { perk: 1, relic: 1, victory: 1, sub: 1 };
function fixNums(root) {
  const sel = 'h1,h2,.choice .t,.cls .t,.go,.abil .n,.mab .n';
  root.querySelectorAll(sel).forEach(el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
      nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    for (const t of nodes) {
      if (
        !/\d/.test(t.nodeValue) ||
        (t.parentNode && t.parentNode.classList && t.parentNode.classList.contains('num'))
      )
        continue;
      const f = document.createDocumentFragment();
      t.nodeValue.split(/(\d+)/).forEach((part, k) => {
        if (!part) return;
        if (k % 2) {
          const sp = document.createElement('span');
          sp.className = 'num';
          sp.textContent = part;
          f.appendChild(sp);
        } else f.appendChild(document.createTextNode(part));
      });
      t.parentNode.replaceChild(f, t);
    }
  });
}
function openModal(kind, html) {
  if (!modal) snd('open', null, null, { now: 1 });
  modal = kind;
  $('#modal').dataset.k = kind;
  card.innerHTML = html;
  fixNums(card);
  $('#modal').hidden = false;
  card.scrollTop = 0;
  clearTimeout(armT);
  card.classList.remove('arming');
  const arm = ARMED[kind] || armNext;
  armNext = false;
  cancelWalk();
  if (arm && !reduced) {
    armUntil = performance.now() + (TESTMODE ? 0 : 850);
    void card.offsetWidth;
    card.classList.add('arming');
    armT = setTimeout(() => card.classList.remove('arming'), 850);
  } else if (arm) {
    armUntil = performance.now() + (TESTMODE ? 0 : 850);
  } else armUntil = 0;
  const b = card.querySelector('button:not(:disabled)');
  if (b) b.focus({ preventScroll: true });
}
const armed = () => performance.now() < armUntil;
// Leave camp for a run (camp itself cannot be closed while no run is under way).
function leaveCamp() {
  modal = null;
  $('#modal').hidden = true;
  abandonArm = false;
}
function closeModal() {
  if (modal === 'defeat') return leaveDefeat();
  // With no run under way, camp is home: it cannot be closed, only left by starting a run.
  if (modal === 'camp' && !(RUN && RUN.active)) return;
  if (modal === 'forge' && forgeObj && (forgeObj.n | 0) > 0 && !forgeObj.used && !forgeObj.broke) {
    forgeStop();
    return;
  }
  if (modal) snd('close', null, null, { now: 1 });
  const was = modal;
  modal = null;
  $('#modal').hidden = true;
  abandonArm = false;
  // Anything closed with no run under way goes back to camp.
  if (was && !(RUN && RUN.active)) {
    openCamp();
    return;
  }
  resumePending();
  renderUI();
  if (!modal) tutDraw();
}
// "1/3" in the corner of an upgrade on offer: how many you have, out of how many you can get (12.2).
const countTag = (n, max) => `<span class="cnt" title="You have ${n} of ${max}">${n}/${max}</span>`;
const relicCount = id => (RL[id].purse ? '' : countTag(relN(id), RL[id].max || 1));
// The tier of a relic on offer.
function relicTag(id) {
  const r = RL[id];
  if (!r || !r.tier) return '';
  return `<span class="tier t-${r.tier}">${r.purse ? 'Gold' : TIER[r.tier].n}</span>`;
}
const attrEsc = s => attr(s);
function relicCard(id, i, attr) {
  const r = RL[id];
  const d = r.purse ? `${r.d} ${purseGold(r.tier)} gold.` : r.d;
  return `<button type="button" class="choice t-${r.tier}" ${attr}="${i}" title="${attrEsc(fullD(r))}">${relicCount(id)}<img src="${icon(r.ic)}" alt="" class="ri"><span class="t">${r.n}</span>${relicTag(id)}<span>${d}</span></button>`;
}
function openRelicChoice() {
  const ids = (RUN.relicOpts || []).filter(id => canGain(id));
  if (!ids.length) {
    RUN.relicOpts = null;
    return;
  }
  openModal(
    'relic',
    `<h2>${RUN.turn === 0 && RUN.floor === 1 ? 'Choose your heirloom' : 'A relic for the victor'}</h2><p class="mute">${hasR('magpie') ? 'The magpie skull takes them all.' : 'Choose one to carry for the rest of the run.'} Keys 1 to ${ids.length} pick too.</p><div class="choices">${ids.map((id, i) => relicCard(id, i, 'data-relic')).join('')}</div>`
  );
}
function pickRelic(i) {
  const ids = (RUN.relicOpts || []).filter(id => canGain(id)),
    id = ids[i];
  if (!id) return;
  RUN.relicOpts = null;
  gainRelic(id);
  // Magpie skull: the others come along.
  if (hasR('magpie')) for (const q of ids) if (q !== id && canGain(q)) gainRelic(q);
  saveRun();
  closeModal();
}
// The Hollow King is dead: free one caged hero for good. META is saved at once.
function openFree() {
  const ids = (RUN.freeOpts || []).filter(k => CLASSES[k] && !META.unlocked[k]);
  if (!ids.length) {
    RUN.freeOpts = null;
    return;
  }
  openModal(
    'free',
    `<h2>Free a prisoner</h2><p class="mute">The King's cages hang open. Choose one hero to free; they wait for you at camp from now on.${ids.length > 1 ? ` Keys 1 to ${ids.length} pick too.` : ''}</p><div class="choices">${ids
      .map(
        (k, i) =>
          `<button type="button" class="choice" data-free="${i}"><img src="${icon(k)}" alt="" class="ri"><span class="t">${CLASSES[k].n}</span><span class="tier">${ROLE[k] || ''}</span><span>Signature: ${baseAb(CLASSES[k].sig).n}</span></button>`
      )
      .join('')}</div>`
  );
}
function pickFree(i) {
  const ids = (RUN.freeOpts || []).filter(k => CLASSES[k] && !META.unlocked[k]),
    k = ids[i];
  if (!k) return;
  RUN.freeOpts = null;
  RUN.freedNow = k;
  snd('freed', null, null, { now: 1 });
  grant('hero:' + k);
  saveMeta();
  const c = RUN.items.find(o => o.k === 'cage' && o.cls === k);
  if (c) {
    RUN.items.splice(RUN.items.indexOf(c), 1);
    addBurst(c.x, c.y, '#ffd166', 20);
  }
  log(`The cage swings open. The ${CLASSES[k].n} is free and will wait for you at camp.`, 'gold');
  saveRun();
  closeModal();
}
// Anvil (8.0): strike your weapon or armour. Odds of the next level before luck: +1 100%, +2 68%, +3 43%,
// +4 23%, +5 8%. After a success you may strike again or stop (the anvil goes cold, you keep it all). A failed
// strike cracks the anvil and puts the item back to the level it had when you arrived.
const FORGE_ODDS = [1, 0.68, 0.43, 0.23, 0.08];
const FORGE_MAX = 5;
let forgeObj = null;
const forgeLv = k => (k === 'weapon' ? P.weapon : P.armor) | 0;
const forgeOdds = k =>
  forgeLv(k) >= FORGE_MAX ? 0 : Math.max(0.05, Math.min(1, FORGE_ODDS[forgeLv(k)] + luckUp(LUCK_UP.anvil)));
function openForge(o) {
  forgeObj = o;
  const row = (k, name, stat) => {
    const lv = forgeLv(k),
      locked = o.item && o.item !== k,
      od = forgeOdds(k);
    return `<div class="srow"><img src="${icon(k === 'weapon' ? 'sword' : 'shield')}" alt=""><div><b>${name} +${lv}</b><div class="mute">${lv >= FORGE_MAX ? 'At its best: +5.' : `Strike for +${lv + 1} ${stat}: ${Math.round(od * 100)}% chance.`}${locked ? ' This anvil is already working your ' + (o.item === 'weapon' ? 'weapon' : 'armour') + '.' : ''}</div></div><button type="button" data-forge="${k}" ${locked || lv >= FORGE_MAX ? 'disabled' : ''}>${lv >= FORGE_MAX ? 'Maxed' : `Strike (${Math.round(od * 100)}%)`}</button></div>`;
  };
  const n = o.n | 0;
  openModal(
    'forge',
    `<h2>Anvil</h2><p class="mute">Each success adds +1 and you may strike again. A failed strike cracks the anvil and puts the item back to what it was when you got here${n ? ` (+${o.start})` : ''}.</p>${row('weapon', 'Weapon', 'attack')}${row('armor', 'Armour', 'defense')}<div class="foot">${n ? `<button type="button" class="go" data-forgestop>Stop and keep +${forgeLv(o.item)}</button>` : '<button type="button" class="ghost" data-close>Leave</button>'}</div>`
  );
}
function forgeStrike(k, roll) {
  const o = forgeObj;
  if (!o || o.broke || o.used || (o.item && o.item !== k) || forgeLv(k) >= FORGE_MAX) return;
  if (!o.item) {
    o.item = k;
    o.start = forgeLv(k);
  }
  const od = forgeOdds(k),
    name = k === 'weapon' ? 'weapon' : 'armour';
  if ((roll ?? R()) < od) {
    if (k === 'weapon') P.weapon = forgeLv(k) + 1;
    else P.armor = forgeLv(k) + 1;
    o.n = (o.n | 0) + 1;
    snd('stance', o.x, o.y, { now: 1, pitch: 1 + 0.08 * forgeLv(k) });
    addBurst(o.x, o.y, '#ffb347', 10);
    log(`Clang! Your ${name} is now +${forgeLv(k)}.`, 'good');
    if (forgeLv(k) >= FORGE_MAX) {
      o.used = 1;
      log(`Your ${name} can get no better. The anvil goes cold.`, 'gold');
      forgeObj = null;
      closeModal();
    } else openForge(o);
  } else {
    if (k === 'weapon') P.weapon = o.start | 0;
    else P.armor = o.start | 0;
    o.broke = 1;
    snd('trap', o.x, o.y, { now: 1 });
    shake(4);
    addBurst(o.x, o.y, '#9aa0aa', 16);
    log(`The strike goes wrong and the anvil cracks. Your ${name} is back to +${o.start | 0}.`, 'bad');
    forgeObj = null;
    closeModal();
  }
  saveRun();
  renderUI();
}
function forgeStop() {
  const o = forgeObj;
  if (o && (o.n | 0) > 0) {
    o.used = 1;
    log(
      `You set down the hammer. The anvil goes cold; your ${o.item === 'weapon' ? 'weapon' : 'armour'} stays +${forgeLv(o.item)}.`,
      'good'
    );
  }
  forgeObj = null;
  saveRun();
  closeModal();
}
function openKin() {
  const a = soulPet();
  if (!a || a.kin || !P.perks.kindred) {
    RUN.kinPend = 0;
    RUN.kinOpts = null;
    return;
  }
  if (!RUN.kinOpts || !RUN.kinOpts.length) RUN.kinOpts = kinOpts(a);
  openModal(
    'kin',
    `<h2>Kindred</h2><p class="mute">Choose a power for your ${petN(a)}. It keeps it for good. Keys 1 to ${RUN.kinOpts.length} pick too.</p><div class="choices">${RUN.kinOpts
      .map((q, i) => {
        const sp = SBTN[q.t].split(': ');
        return `<button type="button" class="choice" data-kin="${i}"><span class="k">${i + 1}${q.r && RL[q.r] ? `, from your ${RL[q.r].n}` : ''}</span><span class="t">${sp[0]}</span><span>${cap(sp[1])}.</span></button>`;
      })
      .join('')}</div>`
  );
}
function pickKin(i) {
  const q = RUN.kinOpts && RUN.kinOpts[i];
  if (!q) return;
  snd('select', null, null, { now: 1 });
  const a = soulPet();
  RUN.kinPend = 0;
  RUN.kinOpts = null;
  if (a) {
    a.kin = q.t;
    petRestat(a);
    if (!a.dead) addFloat(a.x, a.y, 'kindred', '#ffd166');
    log(`Your ${petN(a)} takes on your power: ${SBTN[q.t].split(':')[0].toLowerCase()}.`, 'good');
  }
  saveRun();
  closeModal();
}
// Pack gear: you choose two pieces of your kit for each beast you tame or revive, one at a time.
const gearPet = () => pets().find(a => a.gearN > 0);
function openGear() {
  const a = gearPet();
  if (!a) return;
  const left = gearList().filter(q => !(a.gear || []).some(o => o.k === q.k));
  if (left.length <= a.gearN) {
    a.gear = (a.gear || []).concat(left);
    a.gearN = 0;
    petRestat(a);
    return openGear();
  }
  RUN.gearOpts = left;
  openModal(
    'gear',
    `<h2>Pack gear</h2><p class="mute">Choose the ${a.gearN > 1 ? 'first' : 'second'} of two pieces for your ${petN(a)}. Keys 1 to ${left.length} pick too.</p><div class="choices">${left
      .map((q, i) => `<button type="button" class="choice" data-gear="${i}"><span class="k">${i + 1}</span><span class="t">${cap(q.n)}</span><span>${gearTxt(q)}</span></button>`)
      .join('')}</div>`
  );
}
function pickGear(i) {
  const a = gearPet(),
    q = RUN.gearOpts && RUN.gearOpts[i];
  if (!a || !q) return;
  snd('select', null, null, { now: 1 });
  a.gear = (a.gear || []).concat(q);
  a.gearN--;
  RUN.gearOpts = null;
  petRestat(a);
  log(`Your ${petN(a)} gets ${q.n}.`, 'good', SEEN);
  saveRun();
  closeModal();
}
// The level the next pick belongs to; picks owed from before 7.9 have none and count as big perks.
const pickLv = () => {
  const q = RUN.pendQ || [];
  return q.length >= RUN.pending && q.length ? q[0] : null;
};
const pickBig = () => {
  if (RUN.paidUp) return false;
  const l = pickLv();
  return l == null || bigLv(l);
};
const perkOk = p =>
  !p.off &&
  (!p.cls || p.cls === P.cls) &&
  (!p.ab || pAbs().indexOf(p.ab) >= 0) &&
  (!p.sub || p.sub === P.sub) &&
  // Leech crown: you never carry a flask, so a bigger flask belt would do nothing.
  !(p.id === 'slots' && hasR('leech')) &&
  (P.perks[p.id] || 0) < p.max;
const noteUp = id => id.startsWith('n_');
function openPerk() {
  const big = pickBig();
  if (!RUN.perkOpts) {
    RUN.pupOpts = null;
    // Big perks every 4th level, small upgrades otherwise; if one kind has run out, the other.
    let pool = shuffle(PERKS.filter(p => perkOk(p) && !p.sm === big));
    if (!pool.length) pool = shuffle(PERKS.filter(perkOk));
    const nOpt = 3;
    // 8.8: a big pick always offers at least one perk of your hero, while any are left.
    if (big && !pool.slice(0, nOpt).some(p => p.cls)) {
      const ci = pool.findIndex(p => p.cls);
      if (ci >= nOpt) pool.splice(ri(0, Math.min(nOpt, pool.length) - 1), 0, pool.splice(ci, 1)[0]);
    }
    // 12.8: and one of the Dancer's note upgrades.
    const ni = big ? pool.findIndex(p => noteUp(p.id)) : -1;
    if (ni >= nOpt) pool.splice(ri(0, nOpt - 1), 0, pool.splice(ni, 1)[0]);
    RUN.perkOpts = pool.slice(0, nOpt).map(p => p.id);
    if (!RUN.perkOpts.length) RUN.perkOpts = ['vigor'];
  }
  // Soulbond companion bonuses come with every other pick (odd levels), as often as before 7.9.
  const pl = pickLv();
  if (!RUN.paidUp && P.cls === 'tamer' && P.sub === 'soul' && (pl == null || pl % 2 === 1)) {
    if (!RUN.pupOpts || RUN.pupOpts.length !== RUN.perkOpts.length)
      RUN.pupOpts = RUN.perkOpts.map(() => rollPup());
  } else RUN.pupOpts = null;
  openModal(
    'perk',
    `<h2>${RUN.paidUp ? 'Paid training: small upgrade' : `Level ${pickLv() || P.lvl}: ${big ? 'big perk' : 'small upgrade'}`}</h2><p class="mute">${RUN.paidUp ? 'Choose an upgrade.' : big ? 'Choose a perk.' : `Choose an upgrade. Big perks come every 4th level (next at level ${Math.ceil(((pickLv() || P.lvl) + 1) / 4) * 4}).`} Keys 1 to ${RUN.perkOpts.length} pick too.</p><div class="choices">${RUN.perkOpts
      .map((id, i) => {
        const p = PERKS.find(q => q.id === id),
          r = P.perks[id] || 0;
        return `<button type="button" class="choice" data-perk="${i}" title="${attr(perkFull(p))}">${countTag(r, p.max)}<span class="k">${i + 1}${p.sub ? `, ${subInfo(p.sub).n} only` : p.cls ? `, ${CLASSES[p.cls].n} only` : ''}</span><img class="pi" src="${icon(perkIcon(id))}" alt=""><span class="t">${p.n}${p.max > 1 && r ? ' ' + ROMAN[r + 1] : ''}</span><span>${perkD(p)}</span>${RUN.pupOpts && RUN.pupOpts[i] ? `<span class="pup"><b>Companion</b> ${RUN.pupOpts[i].map(k => PUPN[k]).join(', ')}</span>` : ''}</button>`;
      })
      .join(
        ''
      )}</div>${RUN.rerolls > 0 ? `<div class="foot"><button type="button" data-reroll>Reroll the choices (${RUN.rerolls} left)</button></div>` : ''}`
  );
}
function rerollPerks() {
  if (!(RUN.rerolls > 0)) return;
  RUN.rerolls--;
  RUN.perkOpts = null;
  openPerk();
}
function pickPerk(i) {
  const id = RUN.perkOpts && RUN.perkOpts[i];
  if (!id) return;
  const p = PERKS.find(q => q.id === id),
    pu = RUN.pupOpts && RUN.pupOpts[i];
  snd('select', null, null, { now: 1 });
  P.perks[id] = (P.perks[id] || 0) + 1;
  if (p.ap) p.ap(P);
  const paid = RUN.paidUp;
  RUN.paidUp = 0;
  if (!paid) {
    if ((RUN.pendQ || []).length >= RUN.pending) RUN.pendQ.shift();
    RUN.pending = Math.max(0, RUN.pending - 1);
  }
  RUN.perkOpts = null;
  RUN.pupOpts = null;
  log(`Perk gained: ${p.n}.`, 'good', SEEN);
  if (pu) givePup(pu);
  computeFOV();
  saveRun();
  closeModal();
  // Bought from a merchant: back to her wares (after a reload she has to be walked into again).
  if (paid && shopObj && !modal) openShop(shopObj);
}
