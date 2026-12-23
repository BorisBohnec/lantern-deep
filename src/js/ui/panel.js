/* ---------- hero panel ---------- */
// The hero's panel beside the map. Every part is redrawn only when its content changes (setH), so a
// tooltip stays put while turns pass. Hover (or long press) texts are data-t, with a data-n title.
const setH = (el, html) => {
  if (el._h === html) return;
  el._h = html;
  el.innerHTML = html;
};
const tip = (n, t) => `data-n="${attr(n)}" data-t="${attr(t || '')}"`;
const beltHTML = [0, 1, 2, 3]
  .map(
    i =>
      `<button type="button" class="slot" data-i="${i}"><span class="k">${i + 1}</span><img alt=""><span class="c">0</span></button>`
  )
  .join('');
$('#hudin').outerHTML = `
<div class="hu-hero">
<div class="hu-id"></div>
<div class="hu-bars"></div>
<div class="hu-fx"></div>
<div class="hu-st" id="stats"></div>
</div>
<div class="hu-act">
<div class="hu-ab"><button type="button" id="ab0"></button><button type="button" id="ab1"></button></div>
<div class="hu-belt" id="pack">${beltHTML}</div>
</div>
<div class="hu-rel"><div class="hu-rg" id="relics"></div><div class="hu-rg" id="perks"></div></div>`;
// The picture of the ability in a slot: a path's own version, an essence's beast, or the ability itself.
function abIcon(id) {
  if (id === 'sac' && P.ess && ESS[P.ess]) return icon(P.ess);
  const k = ABIL_ART[id + '_' + P.sub] ? id + '_' + P.sub : id;
  return icon(ABIL_ART[k] ? 'ab:' + k : 'tome');
}
const perkIcon = id => (ABIL_ART['p_' + id] ? 'ab:p_' + id : 'tome');
const bar = (k, ic, v, max, txt, n, t, cls) =>
  `<div class="hb ${k}${cls ? ' ' + cls : ''}" ${tip(n, t)}>${ic ? `<img src="${icon(ic)}" alt="">` : ''}<div class="tr"><i style="width:${clamp((100 * v) / max, 0, 100)}%"></i><b>${txt}</b></div></div>`;
// What is acting on the hero right now: picture, number, name, text, kind (bad, gold or none).
function heroFx() {
  const o = [],
    T = RUN.turn,
    add = (ic, v, n, t, k) => o.push([ic, v, n, t, k || '']);
  if (P.burn) add('ab:t_burn', P.burn, 'Burning', `Fire hurts you for ${P.burn} more turn${P.burn > 1 ? 's' : ''}. Shallow water puts it out.`, 'bad');
  if (P.poison) add('ab:t_poison', P.poison, 'Poisoned', `Poison hurts you for ${P.poison} more turn${P.poison > 1 ? 's' : ''}.`, 'bad');
  if (RUN.mud >= 0 && RUN.mud === I(P.x, P.y))
    add('ab:t_mud', '', 'Stuck in mud', 'Your next move only pulls your boots free.', 'bad');
  if (P.mail)
    add('ab:bonearm', P.mail.hp, 'Bone armour', `Blocks ${P.mail.hp} of ${P.mail.mhp} more damage, and +${P.mail.atk} attack.`, 'gold');
  if (P.brp > 0) add('ab:stance', '+' + bracePow(), 'Braced', `Your next attack deals +${bracePow()}.`, 'gold');
  if (hidP()) add('ab:t_hide', P.hide - T, 'Unseen', 'Foes cannot see you, and your hits are backstabs.', 'gold');
  if (P.sbl > 0) add('ab:missile_spellblade', P.sbl, 'Charged', 'Your next melee hits add your spell power.', 'gold');
  if (P.spin > 0) add('ab:whirl_rampage', P.spin, 'Spinning', 'You hit every foe around you each turn.', 'gold');
  if (P.cry > T) add('ab:cry', P.cry - T, 'Battle cry', `+${P.perks.warcry ? 4 : 3} defense for each foe next to you.`, 'gold');
  if (P.blust > 0) add('ab:blust', P.blust, 'Bloodlust', `${P.blust} more hits heal you, ${blustLeft()} turns left.`, 'gold');
  if (P.brute) add('troll', '', 'Brute force', 'Your next melee hit deals 2.5x damage and stuns.', 'gold');
  if (P.bbite) add('bat', '', 'Blood bite', 'Your next melee hit heals half its damage.', 'gold');
  if (P.acid > 0) add('slime', P.acid, 'Acid touch', 'Each hit you land strips 1 armour.', 'gold');
  if (P.howl > T) add('wolf', P.howl - T, 'Howl', '+3 attack.', 'gold');
  if (P.veng) add('relic:vengeance', '', 'Vengeance', `Your next hit deals ${50 * relN('vengeance')}% more damage.`, 'gold');
  if (P.reborn > T) add('relic:phoenix', P.reborn - T, 'Reborn', 'You take half damage and deal double.', 'gold');
  if (P.bark > 0) add('bark', P.bark, 'Ironbark', 'You take half damage.');
  if (P.horn > 0) add('horn', P.horn, 'War horn', 'You deal 40% more damage.');
  if (P.oil > 0) add('oil', P.oil, 'Fire oil', 'Your next hits set foes on fire.');
  if (P.cls === 'tamer') {
    for (const a of pets()) add(a.kind, `${a.hp}/${a.mhp}`, cap(petN(a)), `Your companion: ${a.hp} of ${a.mhp} health, attack ${a.atk}.`);
    for (const q of RUN.petDown || [])
      add('ab:t_down', Math.max(1, q.t - T), cap(BEAST[q.kind].n), 'Down. The number is the turns until it is back.', 'bad');
    for (const c of RUN.petCorpses || [])
      add('ab:t_down', '', cap(BEAST[c.kind].n), 'Fallen. Use Tame next to its remains to bring it back.', 'bad');
    for (const q of RUN.snares || []) add('ab:snare', q.t - T, 'Snare', 'Turns until your snare falls apart.');
  } else if (RUN.allies && RUN.allies.length)
    add('ab:t_thrall', RUN.allies.length, 'Thralls', `${RUN.allies.length} undead follow you.`);
  if (P.perks.last && !P.lastUsed) add('ab:t_ready', '', 'Last stand', 'Ready: a killing blow leaves you at 1 health, once.');
  if (P.perks.regen && P.regenLeft > 0) add('ab:t_regen', P.regenLeft, 'Regeneration', 'Health it can still give you on this floor.');
  if (P.keys) add('ab:t_key', P.keys > 1 ? P.keys : '', 'Iron key', 'Opens a locked chest.');
  if (RUN.curses.length)
    add('ab:t_curse', RUN.curses.length, 'Curses', RUN.curses.map(id => CURSES.find(c => c.id === id).n).join(', '));
  return o;
}
// Perks show where they work: on the ability they change (`ab`, or PERK_AB for path perks), as gold dots on the
// stat they raise (PERK_ST), and by name under the relics when they do neither.
const PERK_ST = {
    vigor: 'hp',
    str: 's_atk',
    tough: 's_def',
    keen: 's_crit',
    nimble: 's_dodge',
    kindling: 's_spell',
    grave: 's_spell',
    greed: 's_gold'
  },
  PERK_AB = {
    headsman: 'bash',
    wbast: 'bash',
    deadeye: 'mark',
    price: 'mark',
    lastb: 'whirl',
    unend: 'whirl',
    legion: 'raise',
    undying: 'raise',
    bonelord: 'raise',
    ossuary: 'raise'
  };
const ownPerks = () => PERKS.filter(p => P.perks[p.id]);
const perkOn = p => p.ab || PERK_AB[p.id];
const perkSt = k => ownPerks().filter(p => PERK_ST[p.id] === k);
const perkName = p => p.n + (P.perks[p.id] > 1 ? ' ' + ROMAN[P.perks[p.id]] : '');
const pips = k => {
  const n = perkSt(k).reduce((a, p) => a + P.perks[p.id], 0);
  return n ? `<u class="pips">${'<i></i>'.repeat(n)}</u>` : '';
};
const pipT = k => perkSt(k).map(p => ` ${perkName(p)}: ${perkFull(p)}`).join('');
const chip = (ic, n, name, t) => `<span class="pc" ${tip(n, t)}><img src="${icon(ic)}" alt="">${name}</span>`;
const perkChip = p => chip(perkIcon(p.id), perkName(p), perkName(p), perkFull(p));
const chips = l => (l.length ? `<span class="pcs">${l.join('')}</span>` : '');
function heroStats() {
  const st = [
    ['s_atk', atkP(), 'Attack', P.weapon ? `+${P.weapon} from anvils.` : ''],
    ['s_def', defP(), 'Defense', P.armor ? `+${P.armor} from anvils.` : '']
  ];
  if (P.sp) st.push(['s_spell', spP(), 'Spell power', '']);
  st.push(['s_crit', pct(critP()), 'Critical chance', ''], ['s_dodge', pct(dodgeP()), 'Dodge chance', '']);
  if (luckN()) st.push(['s_luck', luckN(), 'Luck', `Better anvil odds, bets and relics, and +1% critical${hasR('blackcat') ? '' : ' and dodge'} per point.`]);
  st.push(['s_gold', P.gold, 'Gold', '']);
  return st;
}
function relicTile(id) {
  const r = RL[id],
    n = relN(id);
  if (!r) return '';
  // Relics with a state of their own show it on their picture.
  const wait = id === 'aegis' && !P.aegis ? P.aegisT || 1 : 0,
    off = wait || (id === 'phoenix' && P.phoenixUsed),
    dark = id === 'candle' && !candleLeft(),
    cnt = id === 'candle' && !dark ? candleLeft() : id === 'famine' ? '+' + fastAtk() : '',
    note = dark
      ? ' It is out until the next floor.'
      : id === 'candle'
        ? ` ${cnt} turns of light left.`
        : id === 'famine'
          ? ` Now ${cnt}.`
          : '';
  return `<span class="hr t-${r.tier}${off || dark ? ' off' : ''}" tabindex="0" ${tip(r.n + (n > 1 ? ` x${n}` : ''), `${TIER[r.tier].n}. ${fullD(r)}${wait ? ` Back in ${wait}.` : off ? ' Used up.' : note}`)}><img src="${icon(r.ic)}" alt="${attr(r.n)}">${wait ? `<b class="w">${wait}</b>` : cnt ? `<b>${cnt}</b>` : n > 1 ? `<b>${n}</b>` : ''}</span>`;
}
// The perks that belong to no stat or ability in use: big ones and trophies with a picture, small ones as words.
function perkList() {
  const abs = pAbs(),
    rest = ownPerks().filter(p => !PERK_ST[p.id] && !abs.includes(perkOn(p))),
    small = rest.filter(p => p.sm),
    trophies = Object.keys(P.essB || {}).map(k => {
      const n = cap((BEAST[k] || { n: k }).n);
      return chip(k, `${n} trophy`, n, `${(ESS[k] || ESS.wolf).gift}.`);
    });
  return (
    chips([...rest.filter(p => !p.sm).map(perkChip), ...trophies]) +
    (small.length
      ? `<span class="pws">${small.map(p => `<span ${tip(perkName(p), perkFull(p))}>${p.n}${P.perks[p.id] > 1 ? ` <b>${P.perks[p.id]}</b>` : ''}</span>`).join('')}</span>`
      : '')
  );
}
// Relics use the largest pictures that fit without scrolling. Only a new relic or perk or another window size
// changes them; a status coming and going does not (its row counts as if it were always there).
const FITS = 7;
let fitKey = '';
function fitPanel() {
  const H = $('#hud'),
    k = [$('#relics').childElementCount, JSON.stringify(P.perks), P.cls, pAbs(), P.sub, H.clientWidth, H.clientHeight].join();
  if (k === fitKey || !H.clientHeight) return;
  fitKey = k;
  const spare = heroFx().length ? 0 : 34,
    end = parseFloat(getComputedStyle(H).paddingBottom);
  for (let i = 0; i < FITS; i++) {
    H.dataset.fit = i;
    const need = H.lastElementChild.getBoundingClientRect().bottom - H.getBoundingClientRect().top + H.scrollTop + end + spare;
    if (need <= H.clientHeight || getComputedStyle(H).overflowY === 'visible') break;
  }
}
addEventListener('resize', () => RUN && P && fitPanel());
// The number on an ability picture besides its cooldown: charges, a stored hit or turns left.
function abSmall(s, cd) {
  const t = s.short.replace(/, \d+$/, '').replace(/ (mana|charge)$/, '');
  return cd && /^\d+ turns?$/.test(t) ? '' : t;
}
function renderPanel() {
  const C = CLASSES[P.cls],
    H = $('#hud'),
    q = s => H.querySelector(s),
    low = P.hp <= P.mhp * 0.35;
  H.classList.toggle('low', low && !!RUN.active);
  setH(
    q('.hu-id'),
    `<button type="button" class="hu-port" data-hero ${tip(C.n, `${C.pas}${C.pasx ? ' ' + C.pasx : ''} Click for the full hero page.`)}><img src="${icon(P.cls)}" alt=""></button><div class="hu-nm"><div class="px">${C.n}</div><div class="hu-lv" ${tip(`Level ${P.lvl}`, `${P.xp} of ${need(P.lvl)} XP to the next level.`)}><b>Lv ${P.lvl}</b><div class="tr"><i style="width:${clamp((100 * P.xp) / need(P.lvl), 0, 100)}%"></i></div></div></div>`
  );
  const g = Math.floor(P.guard || 0),
    gc = guardCap(),
    rg = P.rage | 0,
    rc2 = rageCap();
  setH(
    q('.hu-bars'),
    bar('hp', '', P.hp, P.mhp, `${Math.max(0, P.hp)}<small> / ${P.mhp}${P.mail ? ` +${P.mail.hp}` : ''}</small>${pips('hp')}`, 'Health', `${Math.max(0, P.hp)} of ${P.mhp}.${pipT('hp')}`) +
      bar(
        'rip',
        'ab:s_def',
        g,
        gc,
        g >= gc ? `Riposte +${g + 5 * relN('gauntlet')}` : `${g} / ${gc}`,
        'Riposte',
        g >= gc
          ? `Ready: your next hit deals +${g + 5 * relN('gauntlet')} damage. A full meter never drains.`
          : `Half the damage you block or dodge fills it. When full, your next hit adds it as bonus damage. After ${guardIdle()} turns with no fight it drains 1 a turn.`,
        g >= gc ? 'full' : ''
      ) +
      (P.cls === 'berserker'
        ? bar('rage', 'ab:t_burn', rg, rc2, `+${rg} attack`, 'Rage', `${rg} of ${rc2}: +1 attack for each turn you are hurt. After 3 calm turns it drops 1 a turn.`, rg >= rc2 ? 'full' : '')
        : '')
  );
  setH(
    q('.hu-fx'),
    heroFx()
      .map(([ic, v, n, t, k]) => `<span class="fx ${k}" tabindex="0" ${tip(n, t)}><img src="${icon(ic)}" alt="${attr(n)}">${v === '' ? '' : `<b>${v}</b>`}</span>`)
      .join('')
  );
  setH($('#stats'), heroStats().map(([ic, v, n, t]) => `<span tabindex="0" ${tip(n, t + pipT(ic))}><img src="${icon('ab:' + ic)}" alt="${n}"><b>${v}${pips(ic)}</b></span>`).join(''));
  pAbs().forEach((id, slot) => {
    const A = ABIL[id],
      s = abState(slot),
      cd = (P.cds || [0, 0])[slot] || 0,
      b = $('#ab' + slot),
      small = s.blood ? `<i class="bl">-${s.blood} health</i>` : abSmall(s, cd);
    b.className = `hab${s.ready ? ' ready' : ''}${aim && aim.slot === slot ? ' aiming' : ''}`;
    b.dataset.n = A.n;
    b.dataset.t = `${fullD(A)} (${s.txt})`;
    b.setAttribute('aria-label', `${A.n}, ${s.txt}`);
    setH(
      b,
      `<span class="pic"><img src="${abIcon(id)}" alt=""><i style="height:${s.ready ? 0 : 100 - clamp(s.fill, 0, 100)}%"></i>${cd ? `<em>${cd}</em>` : ''}<kbd>${slot ? 'E' : 'Q'}</kbd></span><span class="n">${A.n}</span>${small ? `<span class="s">${small}</span>` : ''}<span class="d">${liveD(A, A.d)}</span>${chips(
        ownPerks()
          .filter(p => perkOn(p) === id)
          .map(perkChip)
      )}`
    );
  });
  paintSlots($('#pack'));
  $('#pack')
    .querySelectorAll('.slot')
    .forEach(b => {
      if (!b.title) return;
      const k = b.title.indexOf(': ');
      b.dataset.n = k > 0 ? b.title.slice(0, k) : 'Empty belt slot';
      b.dataset.t = k > 0 ? b.title.slice(k + 2) : 'Bombs, knives, vials, draughts and scrolls you find go here.';
      b.removeAttribute('title');
    });
  setH($('#relics'), RUN.relics.length ? relicIds().map(relicTile).join('') : '<span class="none">No relics yet</span>');
  setH($('#perks'), perkList());
  fitPanel();
}
$('#hud').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || modal) return;
  if ('hero' in b.dataset) openHero();
  else {
    flushStep();
    if (b.id === 'ab0') useAbility(0);
    else if (b.id === 'ab1') useAbility(1);
    else if (b.classList.contains('slot')) useSlot(+b.dataset.i);
  }
  // Space must wait a turn afterwards, not press the button again.
  b.blur();
});
// Tooltips: beside the thing under the mouse, never over the panel's own buttons. The start screen has them
// too, there also by keyboard and by tapping.
{
  const box = $('#ltip');
  let on = null;
  const hide = () => {
      if (on) box.hidden = true;
      on = null;
    },
    show = (el, beside) => {
      on = el;
      box.innerHTML = `<b>${attr(el.dataset.n)}</b>${el.dataset.t ? `<span>${attr(el.dataset.t)}</span>` : ''}`;
      box.hidden = false;
      const r = el.getBoundingClientRect(),
        w = box.offsetWidth,
        h = box.offsetHeight;
      box.style.left = clamp(beside ? $('#hud').getBoundingClientRect().left - w - 10 : r.left, 6, innerWidth - w - 6) + 'px';
      box.style.top = clamp(beside ? r.top : r.top - h - 10 > 6 ? r.top - h - 10 : r.bottom + 10, 6, innerHeight - h - 6) + 'px';
    };
  $('#hud').addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest('[data-n]');
    if (!el) return hide();
    show(el, $('#hud').getBoundingClientRect().left > 200);
  });
  $('#hud').addEventListener('pointerleave', hide);
  for (const ev of ['pointerover', 'focusin'])
    card.addEventListener(ev, e => {
      const el = e.target.closest('[data-n]');
      if (el) show(el);
      else if (ev === 'pointerover') hide();
    });
  card.addEventListener('pointerleave', e => e.pointerType === 'mouse' && hide());
  card.addEventListener('focusout', hide);
  card.addEventListener('scroll', hide, true);
  // The thing it was about is gone.
  card.addEventListener('click', () => on && !on.isConnected && hide());
  document.addEventListener('keydown', e => e.key !== 'Tab' && hide());
}
