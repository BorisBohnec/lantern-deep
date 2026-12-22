/* ---------- interface ---------- */
function log(t, c) {
  if (!RUN) return;
  RUN.log.push({ t, c: c || '' });
  if (RUN.log.length > 30) RUN.log.shift();
  renderLog();
}
// The whole recent log (the last 30 messages), opened by clicking or tapping the log.
function openLog() {
  if (!RUN || modal) return;
  openModal(
    'log',
    `<h2>Log</h2><ol class="fulllog">${RUN.log
      .slice()
      .reverse()
      .map(m => `<li class="${m.c || ''}">${attr(m.t)}</li>`)
      .join('')}</ol><div class="foot"><button type="button" class="go" data-close>Close</button></div>`
  );
}
function renderLog() {
  const L = RUN ? RUN.log.slice(-3) : [];
  logEl.textContent = '';
  L.forEach((m, i) => {
    const li = document.createElement('li');
    li.textContent = m.t;
    if (m.c) li.className = m.c;
    li.style.opacity = String(i === L.length - 1 ? 1 : i === L.length - 2 ? 0.7 : 0.45);
    logEl.appendChild(li);
  });
  const ml = $('#mlog');
  ml.textContent = '';
  L.slice(-2).forEach((m, i, a) => {
    const li = document.createElement('li');
    li.textContent = m.t;
    if (m.c) li.className = m.c;
    li.style.opacity = i === a.length - 1 ? '1' : '.6';
    ml.appendChild(li);
  });
}
function hideTip() {
  $('#tip').hidden = true;
}
function showHover() {
  const el = $('#hover');
  if (!hoverT || !RUN || !P) {
    el.hidden = true;
    return;
  }
  const { x, y } = hoverT,
    i = I(x, y);
  let s = '';
  if (vis[i]) {
    const m = monAt(x, y);
    if (m) {
      const B = MON[m.t],
        el2 = isElite(m);
      s = `${el2 ? m.afx.map(k => AFX[k].n).join(' ') + ' ' : ''}${B.n}${el2 ? ' (elite)' : ''}: ${Math.max(0, m.hp)}/${m.mhp} health, attack ${m.atk}${m.def ? `, defense ${m.def}` : ''}. ${B.note}.${P.cls === 'tamer' && TAMEABLE[m.t] && !el2 ? ' A beast: you can tame it.' : ''}${el2 ? ' ' + cap(m.afx.map(k => AFX[k].d).join(', ')) + '.' : ''}${m.dummy ? ' A training dummy: it never fights back.' : ''}${m.subdued ? ' Cowering at 1 health: Tame it now, or it dies.' : ''}${m.shield ? ` Shield up (${m.shield}).` : ''}${m.st === 'statue' && !m.awake ? ` It stands as still as stone. Its eyes seem to follow the relic.` : ''}${m.awake ? (m.ai === 'search' ? ' Lost sight of you and is searching.' : RUN.turn <= (m.kited || 0) && !B.ranged && !B.boss && !hasR('boots') ? ' You just hit it: it lunges if you back away.' : '') : B.boss || (m.st || 'sleep') === 'sleep' ? (m.slp ? ` Asleep but stirring (${m.slp}/3): wait a turn or two and it settles.` : ' Asleep. Moving close or fighting nearby wakes it; waiting lets it settle.') : m.ai === 'return' ? ' Gave up and is heading back.' : m.st === 'wander' ? ' Wandering. It has not noticed you.' : ' On guard. It has not noticed you.'}${m.stun ? ' Stunned.' : m.sres > 0 ? ' Resisting stuns for now.' : ''}${m.burn ? ' Burning.' : ''}${m.poison ? ' Poisoned.' : ''}`;
    }
  }
  if (!s && seen[i] && !itemAt(x, y) && !(x === P.x && y === P.y)) {
    const d = (RUN.decor || []).find(q => q.x === x && q.y === y);
    if (d)
      s =
        {
          bones: 'Old bones. Just scenery.',
          skull: 'A cracked skull. Just scenery.',
          candle: 'A guttering candle.',
          mushroom: 'Pale cave mushrooms.',
          crystal: 'A cluster of glowing crystals.',
          crate: 'A broken crate. Nothing inside.',
          barrel: 'An empty barrel.',
          anvil: 'A cold anvil.',
          chain: 'A rusted chain.',
          books: 'Mouldering books on a fallen shelf.'
        }[d.k] || '';
  }
  if (!s) {
    const w = RUN.warn.find(q => q.x === x && q.y === y);
    if (w) {
      const rem = w.t - RUN.turn + 1;
      s = `Marked ground: an attack lands here after ${rem === 1 ? 'your next move' : rem + ' more moves'}. Step off it.`;
    }
  }
  if (!s && seen[i]) {
    const pc = (RUN.petCorpses || []).find(c => c.x === x && c.y === y);
    if (pc)
      s = `Your ${BEAST[pc.kind].n}'s remains. Stand next to them and use Tame to bring it back, 20% weaker. ${P.tameCh | 0} of ${tameMax()} tames left this floor.`;
  }
  if (!s && vis[i]) {
    const a = allyAt(x, y);
    if (a)
      s = a.pet
        ? `Your ${petN(a)}: ${a.hp}/${a.mhp} health, attack ${a.atk}. ${BEAST[a.kind].tr}${a.weak ? ` Brought back ${a.weak} time${a.weak > 1 ? 's' : ''}: ${Math.min(60, 20 * a.weak)}% weaker.` : ''}${a.gear ? ` Carries ${a.gear.map(q => q.n).join(' and ')}.` : ''}`
        : `${a.big ? 'Your bone giant' : a.src ? `Your risen ${MON[a.src].n.toLowerCase()}` : 'Your thrall'}: ${a.hp}/${a.mhp} health, attack ${a.atk}${a.def ? `, defense ${a.def}` : ''}.${a.big ? ' Giants cannot merge again.' : ''}`;
  }
  if (!s && x === P.x && y === P.y)
    s = `You, the ${CLASSES[P.cls].n.toLowerCase()}.${tiles[i] === 2 && canDescend() ? (RUN.bossAlive ? ' The stairs are sealed.' : ' Press Space to descend.') : ''}`;
  if (!s && seen[i]) {
    const o = itemAt(x, y);
    if (o) s = itemName(o);
    else if (tiles[i] === 2)
      s = RUN.bossAlive
        ? 'Stairs down, sealed until the guardian falls.'
        : 'Stairs down. Stand on them and press Space.';
    else if (tiles[i] === 4) s = 'Shallow water. It puts out flames.';
    else if (tiles[i] === 6) s = 'Iron bars. They lift once the chamber is clear.';
    else if ((RUN.special || []).some(sp => sp.k === 'lock' && sp.s === 0 && sp.doors.indexOf(i) >= 0))
      s = 'A raised portcullis hangs over this doorway. Step into the chamber and it drops.';
    else if (fstyle[i] === 6) s = 'A pressure plate. Something heavy on it opens the barred corner.';
    else if (fstyle[i] === 7)
      s = "A blue rune. Step on it to put this room's boulder or crates back where they started.";
    else if (fstyle[i] === 8) s = 'Cooled lava crust, safe to walk on. A crate made this bridge.';
    else if (fstyle[i] === 9)
      s =
        'Sucking mud. Step into it and your boots get stuck: your next move only pulls them free (waiting works too).';
    else if (fstyle[i] === 10)
      s =
        'Slick ice. Step onto it and you slide until something stops you: a wall, a foe, or anything lying on the ice.';
    else if (fstyle[i] === 11) s = 'Thorns. Walking through them cuts you.';
    else if (fstyle[i] === 5) s = 'A flame vent. It flares every third turn: watch for the marked tiles.';
    else if (tiles[i] === 5 && vis[i])
      s =
        P && P.cls === 'pyro' && pAbs().indexOf('ball') >= 0
          ? 'This wall is cracked. Blast it open with a fireball, a fire bomb or a keg.'
          : 'This wall is cracked. Blast it open with a fire bomb or a keg.';
    else if (trapAt(x, y) && trapAt(x, y).own)
      s = 'Your caltrops. A foe that steps here gets hurt and staggers. They never hurt you.';
    else if (trapAt(x, y) && trapAt(x, y).seen)
      s =
        'A spike trap. Stepping on it hurts at once; walk around it. Monsters that walk over it get skewered too, and a crate pushed onto it crushes it.';
    else if (P.cls === 'necro' && (RUN.corpses || []).some(c => c.x === x && c.y === y)) {
      const c = RUN.corpses.find(q => q.x === x && q.y === y),
        st = thrallStats(c);
      s = `${c.t ? `A dead ${MON[c.t].n.toLowerCase()}${c.el ? ' (elite)' : ''}` : 'A corpse'}. Raised, it would have ${st.hp} health and attack ${st.atk}.`;
    } else if (tiles[i] === 3) s = 'Lava. Walking through it burns.';
  }
  el.hidden = !s;
  el.textContent = s;
}
$('#mpack').innerHTML = [0, 1, 2, 3]
  .map(
    i =>
      `<button type="button" class="slot" data-i="${i}"><span class="k">${i + 1}</span><img alt=""><span class="c">0</span></button>`
  )
  .join('');
$('#pack').innerHTML = [0, 1, 2, 3]
  .map(
    i =>
      `<button type="button" class="slot" data-i="${i}"><span class="k">${i + 1}</span><img alt=""><span class="c">0</span></button>`
  )
  .join('');
function paintSlots(root) {
  if (!RUN) return;
  beltClean();
  root.querySelectorAll('.slot').forEach(b => {
    const i = +b.dataset.i,
      k = i === 0 ? 'potion' : RUN.belt[i - 1],
      it = k ? PK[k] : null,
      n = k ? RUN.pack[k] | 0 : 0,
      img = b.querySelector('img'),
      src = it ? icon(it.spr) : '';
    if (img.dataset.s !== src) {
      img.dataset.s = src;
      if (src) img.src = src;
      else img.removeAttribute('src');
    }
    img.style.visibility = it ? 'visible' : 'hidden';
    b.querySelector('.c').textContent = it ? n : '';
    b.classList.toggle('empty', !n);
    b.title = it
      ? `${it.n}: ${it.d}`
      : 'Empty belt slot. Bombs, knives, vials, draughts and scrolls you find go here.';
    b.setAttribute('aria-label', it ? `${it.n}, ${n}` : 'Empty belt slot');
    b.classList.toggle('aimed', !!(aim && aim.item && aim.item === k));
  });
}
function abState(slot) {
  const id = pAbs()[slot],
    A = ABIL[id],
    cd = (P.cds || [0, 0])[slot] || 0,
    T = RUN.turn;
  if (id === 'stance' && P.stance)
    return {
      txt: 'Active. Use it again to drop it (no time taken).',
      short: 'Active',
      fill: 100,
      ready: true
    };
  if (id === 'bash' && P.sub === 'exec' && P.exHold && !cd && P.exHold >= T)
    return {
      txt: `Ready again for ${P.exHold - T + 1} more turn${P.exHold - T ? 's' : ''}, then it goes on cooldown`,
      short: `${P.exHold - T + 1} left`,
      fill: 100,
      ready: true
    };
  if (id === 'mshield' && P.ms > 0 && T <= (P.msT || 0))
    return {
      txt: `Active: soaks ${P.ms} more hit${P.ms > 1 ? 's' : ''}`,
      short: `${P.ms} hits`,
      fill: 100,
      ready: false
    };
  if (id === 'blust' && P.blust > 0)
    return {
      txt: `Active: ${P.blust} more hit${P.blust > 1 ? 's' : ''} heal you, ${blustLeft()} turn${blustLeft() > 1 ? 's' : ''} left`,
      short: `${blustLeft()} turn${blustLeft() > 1 ? 's' : ''}`,
      fill: 100,
      ready: false
    };
  if (id === 'cry' && P.cry > T)
    return {
      txt: `Active for ${P.cry - T} turns, ready in ${cd}`,
      short: `${P.cry - T} turns`,
      fill: 100,
      ready: false
    };
  if (id === 'sac' && P.sacT > T && cd)
    return {
      txt: `Boosted this floor, ready in ${cd}`,
      short: `Boosted`,
      fill: 100 * (1 - cd / (abilCd(id) + 1)),
      ready: false
    };
  if (aim && aim.slot === slot)
    return { txt: 'Aiming: pick a target', short: 'Aiming', fill: 100, ready: true };
  if (id === 'tox') {
    const ch = toxLeft(),
      mx = toxMax();
    return {
      txt: `${ch} of ${mx} vials left this floor${cd ? `, ready in ${cd}` : ''}`,
      short: `${ch}/${mx}${cd ? `, ${cd}` : ''}`,
      fill: cd ? 100 * (1 - cd / (abilCd(id) + 1)) : (100 * ch) / mx,
      ready: ch > 0 && !cd
    };
  }
  if (id === 'tame' && P.cls === 'tamer') {
    const ch = P.tameCh | 0,
      mx = tameMax();
    return {
      txt: `${ch} of ${mx} tames left this floor${cd ? `, ready in ${cd}` : ''}`,
      short: `${ch}/${mx}${cd ? `, ${cd}` : ''}`,
      fill: cd ? 100 * (1 - cd / (abilCd(id) + 1)) : (100 * ch) / mx,
      ready: ch > 0 && !cd
    };
  }
  if (A.ch) {
    const ch = P.charges || 0,
      mc = maxCh(),
      cost = costOf(id),
      u = P.cls === 'pyro' ? 'mana' : 'charge';
    return {
      txt: `${cost} ${u}${cost > 1 && u === 'charge' ? 's' : ''}. ${ch} of ${mc} left${cd ? `, ready in ${cd}` : ''}`,
      short: `${ch}/${mc} ${u}${cd ? `, ${cd}` : ''}`,
      fill: (100 * ch) / mc,
      ready: ch >= A.ch && !cd
    };
  }
  const mx = abilCd(id) + 1;
  return {
    txt: cd ? `Recharging: ${cd} turn${cd > 1 ? 's' : ''}` : 'Ready',
    short: cd ? `${cd} turn${cd > 1 ? 's' : ''}` : '',
    fill: 100 * (1 - cd / mx),
    ready: !cd
  };
}
function where() {
  return RUN.mode === 'tutorial'
    ? 'Tutorial'
    : RUN.mode === 'custom'
      ? 'Custom level'
      : RUN.mode === 'arena'
        ? `Arena, wave ${RUN.wave}`
        : hellC()
          ? hellC() >= 10
            ? 'The Pit'
            : `Circle ${hellC()} of 9`
          : `Floor ${RUN.floor} of 10`;
}
function renderUI() {
  if (!RUN || !P) return;
  const C = CLASSES[P.cls],
    bi = bioNow();
  $('#floorChip').innerHTML =
    RUN.mode === 'arena' || RUN.mode === 'tutorial'
      ? where()
      : `${where()}<span class="bn">: ${BIOMES[bi]}</span>`;
  const hc = $('#heatChip');
  hc.hidden = !RUN.heat;
  hc.textContent = `Heat ${RUN.heat || 0}`;
  stage.style.background = PALS[bi].bg;
  const pi = $('#portrait'),
    src = icon(P.cls);
  if (pi.getAttribute('src') !== src) pi.src = src;
  $('#heroName').textContent = C.n;
  $('#heroLvl').textContent = `Level ${P.lvl}${RUN.active ? '' : ', run over'}`;
  $('#hpFill').style.width = clamp((100 * P.hp) / P.mhp, 0, 100) + '%';
  $('#hpTxt').textContent = `${Math.max(0, P.hp)} / ${P.mhp} health`;
  $('#xpFill').style.width = clamp((100 * P.xp) / need(P.lvl), 0, 100) + '%';
  $('#xpTxt').textContent = `${P.xp} / ${need(P.lvl)} XP`;
  {
    const g = Math.floor(P.guard || 0),
      cap = guardCap(),
      gb = $('#guardBar');
    $('#guardFill').style.width = clamp((100 * g) / cap, 0, 100) + '%';
    $('#guardTxt').textContent =
      g >= cap ? `Riposte ready: next hit +${g + 5 * relN('gauntlet')}` : `Riposte ${g} / ${cap}`;
    gb.title =
      g >= cap
        ? `Riposte ready: your next hit deals +${g + 5 * relN('gauntlet')} damage. A full meter never drains.`
        : `Riposte meter ${g} / ${cap}. Damage you block or dodge from enemy attacks fills it; when full, your next hit adds it as bonus damage. With no fight and no enemy in sight it holds ${guardIdle()} turns, then drains 1 a turn.`;
    gb.classList.toggle('full', g >= cap);
    // Berserker: rage as its own bar.
    const rb = $('#rageBar'),
      bz = P.cls === 'berserker',
      rg = P.rage | 0,
      rcap = rageCap();
    rb.hidden = !bz;
    if (bz) {
      $('#rageFill').style.width = clamp((100 * rg) / rcap, 0, 100) + '%';
      $('#rageTxt').textContent = `Rage +${rg} attack${rg >= rcap ? ' (max)' : ''}`;
      rb.title = `Rage ${rg} / ${rcap}: +1 attack for each turn you are hurt. After 3 calm turns it drops 1 a turn. You turn redder at 5, 10 and 15.`;
      rb.classList.toggle('max', rg >= rcap);
    }
  }
  // Stats as an icon grid; the name is in the tooltip.
  const stats = [
    ['Attack', atkP(), 'sword'],
    ['Defense', defP(), 'shield'],
    ['Critical chance', pct(critP()), 'crit'],
    ['Dodge chance', pct(dodgeP()), 'feather']
  ];
  if (P.sp) stats.push(['Spell power', spP(), 'tome']);
  stats.push(['Gold', P.gold, 'coin']);
  if (luckN())
    stats.push([
      'Luck: anvil odds, bets, relic rarity and +1% critical and dodge per point',
      luckN(),
      'shrine'
    ]);
  $('#stats').innerHTML = stats
    .map(([k, v, ic]) => `<div title="${k}"><dt><img src="${icon(ic)}" alt="${k}"></dt><dd>${v}</dd></div>`)
    .join('');
  pAbs().forEach((id, slot) => {
    const A = ABIL[id],
      st = abState(slot),
      b = $('#ab' + slot);
    b.title = `${A.n}: ${fullD(A)} (${st.txt})`;
    // Name, key and cooldown, then the one-line card text; the shade drains as the ability recharges.
    const cdt = st.short;
    b.innerHTML = `<span class="k">${slot ? 'E' : 'Q'}</span><span class="n">${A.n}</span><span class="cd">${cdt}</span><span class="d">${liveD(A, A.d)}</span><i class="ov" style="height:${st.ready ? 0 : 100 - clamp(st.fill, 0, 100)}%"></i>`;
    b.setAttribute('aria-label', `${A.n}, ${st.txt}`);
    b.classList.toggle('ready', st.ready);
    b.classList.toggle('aiming', !!aim && aim.slot === slot);
  });
  $('#abP').title = C.pas + (C.pasx ? ' ' + C.pasx : '');
  $('#abP').setAttribute('aria-label', 'Passive: ' + C.pas);
  paintSlots($('#pack'));
  $('#relics').innerHTML = RUN.relics.length
    ? relicIds()
        .map(id => {
          const r = RL[id],
            n = relN(id);
          return r
            ? `<span class="rel t-${r.tier}" tabindex="0" title="${attr(r.n)} (${TIER[r.tier].n}${n > 1 ? `, ${n} copies` : ''}): ${attr(fullD(r))}"><img src="${icon(r.ic)}" alt="${attr(r.n)}">${n > 1 ? `<b class="cnt">${n}</b>` : ''}</span>`
            : '';
        })
        .join('')
    : '<span class="none">None yet.</span>';
  const pk = Object.entries(P.perks);
  $('#perks').innerHTML = pk.length
    ? pk
        .map(([id, r]) => {
          const p = PERKS.find(q => q.id === id);
          return p
            ? `<span class="tag" title="${attr(perkFull(p))}">${p.n}${r > 1 ? ' ' + ROMAN[r] : ''}</span>`
            : '';
        })
        .join('')
    : '<span class="none">None yet. Each level-up offers a choice.</span>';
  {
    const ek = Object.keys(P.essB || {}),
      el = $('#essList');
    $('#essL').hidden = el.hidden = !ek.length;
    el.innerHTML = ek
      .map(k => {
        const e = ESS[k] || ESS.wolf,
          g = P.essB[k];
        return `<div class="${P.ess === k ? 'on' : ''}"><b>${cap((BEAST[k] || { n: k }).n)}</b>: ${e.gift}${P.ess === k ? `. Ability: ${e.n}` : ''}${g && typeof g === 'object' ? `<i>${gainTxt(g)}</i>` : ''}</div>`;
      })
      .join('');
  }
  const st = [];
  if (P.weapon)
    st.push(`<span class="tag" title="+${P.weapon} attack, from anvils">Weapon +${P.weapon}</span>`);
  if (P.armor)
    st.push(`<span class="tag" title="+${P.armor} defense, from anvils">Armour +${P.armor}</span>`);
  if (P.keys) st.push(`<span class="tag em-tag">Iron key${P.keys > 1 ? ' x' + P.keys : ''}</span>`);
  if (P.bark > 0) st.push(`<span class="tag">Ironbark ${P.bark}</span>`);
  if (P.horn > 0) st.push(`<span class="tag">War horn ${P.horn}</span>`);
  if (hidP())
    st.push(
      `<span class="tag" title="Foes cannot see you, and your hits are backstabs">Unseen ${P.hide - RUN.turn}</span>`
    );
  if (P.sbl > 0) st.push(`<span class="tag">Charged ${P.sbl}</span>`);
  if (P.spin > 0) st.push(`<span class="tag warn">Spinning ${P.spin}</span>`);
  if (P.stance)
    st.push(
      `<span class="tag" title="Foes get 2 turns for every turn you take">Iron stance: foes act twice</span>`
    );
  if (P.acid > 0) st.push(`<span class="tag">Acid ${P.acid}</span>`);
  if (P.brute) st.push(`<span class="tag">Brute force</span>`);
  if (P.bbite) st.push(`<span class="tag">Blood bite</span>`);
  if (P.howl > RUN.turn) st.push(`<span class="tag">Howl ${P.howl - RUN.turn}</span>`);
  if (RUN.mud >= 0 && RUN.mud === I(P.x, P.y)) st.push(`<span class="tag warn">Stuck in mud</span>`);
  if (P.oil > 0) st.push(`<span class="tag">Fire oil ${P.oil}</span>`);
  if (P.poison) st.push(`<span class="tag warn">Poisoned, ${P.poison} turn${P.poison > 1 ? 's' : ''}</span>`);
  if (P.burn) st.push(`<span class="tag warn">Burning, ${P.burn} turn${P.burn > 1 ? 's' : ''}</span>`);
  if (hasR('aegis'))
    st.push(
      `<span class="tag${P.aegis ? '' : ' warn'}">Aegis ${P.aegis ? 'ready' : `in ${P.aegisT}`}</span>`
    );
  if (hasR('phoenix') && !P.phoenixUsed) st.push('<span class="tag">Phoenix ready</span>');
  if (P.reborn > RUN.turn) st.push(`<span class="tag">Reborn ${P.reborn - RUN.turn}</span>`);
  if ((P.guard || 0) >= guardCap()) st.push(`<span class="tag gold">Riposte ready</span>`);
  if (P.veng) st.push('<span class="tag">Vengeance</span>');
  if (P.perks.last && !P.lastUsed) st.push('<span class="tag">Last stand ready</span>');
  if (P.cls === 'tamer') {
    for (const q of RUN.snares || []) st.push(`<span class="tag">Snare ${q.t - RUN.turn}</span>`);
    for (const a of pets()) st.push(`<span class="tag">${cap(petN(a))} ${a.hp}/${a.mhp}</span>`);
    for (const q of RUN.petDown || [])
      st.push(`<span class="tag warn">${cap(BEAST[q.kind].n)} back in ${Math.max(1, q.t - RUN.turn)}</span>`);
    for (const c of RUN.petCorpses || [])
      st.push(`<span class="tag warn">${cap(BEAST[c.kind].n)} fallen</span>`);
  } else if (RUN.allies && RUN.allies.length) {
    const g = RUN.allies.filter(a => a.big).length,
      n = RUN.allies.length - g;
    for (const a of RUN.allies)
      if (a.champ && a.fury > RUN.turn) st.push(`<span class="tag">Bone fury ${a.fury - RUN.turn}</span>`);
    if (n) st.push(`<span class="tag">${n} thrall${n > 1 ? 's' : ''}</span>`);
    if (g) st.push(`<span class="tag">${g} bone giant${g > 1 ? 's' : ''}</span>`);
  }
  if (P.perks.regen)
    st.push(
      `<span class="tag${P.regenLeft > 0 ? '' : ' warn'}">Regeneration: ${P.regenLeft || 0} left this floor</span>`
    );
  if (RUN.curses.length)
    st.push(
      `<span class="tag em-tag" title="${RUN.curses.map(id => CURSES.find(c => c.id === id).n).join(', ')}">${RUN.curses.length} curse${RUN.curses.length > 1 ? 's' : ''} active</span>`
    );
  $('#status').innerHTML = st.join('');
  {
    const bm = RUN.active
        ? RUN.mons.find(
            m =>
              !m.dead &&
              MON[m.t] &&
              (m.t === 'satan' ||
                ((m.t === 'king' || (MON[m.t].mini && m.awake)) &&
                  (m.bseen || (m.bseen = vis[I(m.x, m.y)] ? 1 : 0))))
          )
        : null,
      bb = $('#bossbar');
    bb.hidden = !bm;
    if (bm) {
      $('#bbN').textContent = MON[bm.t].n;
      $('#bbF').style.width = clamp((100 * bm.hp) / bm.mhp, 0, 100) + '%';
      $('#bbT').textContent = bm.inv
        ? `sealed, ${3 - (RUN.seals | 0)} left`
        : `${Math.max(0, bm.hp)} / ${bm.mhp}`;
      // 9.0: the stagger bar under a miniboss's or the King's health.
      const st = $('#bbSt'),
        mini = bm.ws != null && MON[bm.t].mini;
      st.hidden = !mini;
      if (mini) {
        const open = bm.stun > 0 || isExposed(bm);
        st.classList.toggle('open', open);
        $('#bbSF').style.width =
          (open && bm.stun > 0 ? 100 : clamp((100 * (bm.stag || 0)) / stagMax(bm), 0, 100)) + '%';
        $('#bbX').textContent = bm.stun > 0 ? 'staggered!' : isExposed(bm) ? 'exposed!' : '';
      }
    }
  }
  renderLog();
  renderMobile();
  showHover();
}
function renderMobile() {
  const C = CLASSES[P.cls];
  const mp = $('#mport'),
    src = icon(P.cls);
  if (mp.getAttribute('src') !== src) mp.src = src;
  $('#mhpF').style.width = clamp((100 * P.hp) / P.mhp, 0, 100) + '%';
  $('#mhpT').textContent = `${Math.max(0, P.hp)} / ${P.mhp}`;
  $('#mxpF').style.width = clamp((100 * P.xp) / need(P.lvl), 0, 100) + '%';
  $('#mgdF').style.width = clamp((100 * (P.guard || 0)) / guardCap(), 0, 100) + '%';
  $('#mgd').classList.toggle('full', (P.guard || 0) >= guardCap());
  $('#mrage').hidden = P.cls !== 'berserker';
  if (P.cls === 'berserker') $('#mrageF').style.width = clamp((100 * (P.rage | 0)) / rageCap(), 0, 100) + '%';
  const l = [
    `<span>Level <b>${P.lvl}</b></span>`,
    `<span>Attack <b>${atkP()}</b></span>`,
    `<span>Defense <b>${defP()}</b></span>`
  ];
  if (P.sp) l.push(`<span>Spell <b>${spP()}</b></span>`);
  if (P.cls === 'tamer') {
    for (const a of pets()) l.push(`<span>${cap(petN(a))} <b>${a.hp}/${a.mhp}</b></span>`);
    for (const q of RUN.petDown || [])
      l.push(`<span>${cap(BEAST[q.kind].n)} back in <b>${Math.max(1, q.t - RUN.turn)}</b></span>`);
    for (const c of RUN.petCorpses || []) l.push(`<span>${cap(BEAST[c.kind].n)} <b>fallen</b></span>`);
  } else if (RUN.allies && RUN.allies.length) l.push(`<span>Thralls <b>${RUN.allies.length}</b></span>`);
  l.push(`<span>Gold <b>${P.gold}</b></span>`);
  if (P.poison) l.push(`<span class="bad">Poisoned ${P.poison}</span>`);
  if (P.burn) l.push(`<span class="bad">Burning ${P.burn}</span>`);
  if (P.keys) l.push('<span>Key <b>' + P.keys + '</b></span>');
  l.push('<button type="button" class="link" data-hero>Details</button>');
  $('#mline').innerHTML = l.join('');
  pAbs().forEach((id, slot) => {
    const A = ABIL[id],
      st = abState(slot),
      b = $('#mab' + slot);
    b.title = `${A.n}: ${fullD(A)}`;
    b.innerHTML = `<span class="n">${A.n}</span><span class="cd">${st.short}</span><i class="fill" style="width:${st.fill}%"></i>`;
    b.classList.toggle('ready', st.ready);
    b.classList.toggle('aiming', !!aim && aim.slot === slot);
    b.setAttribute('aria-label', `${A.n}, ${st.short}`);
  });
  paintSlots($('#mpack'));
  const down = RUN.active && tiles[I(P.x, P.y)] === 2 && canDescend() && !RUN.bossAlive,
    w = $('#mwait');
  w.textContent = down ? 'Stairs' : 'Wait';
  w.classList.toggle('down', down);
  w.setAttribute('aria-label', down ? 'Go down the stairs' : 'Wait a turn');
}
function openHero() {
  if (!RUN || !P) return;
  const C = CLASSES[P.cls],
    bi = bioNow();
  const rel =
    relicIds()
      .map(id => {
        const r = RL[id],
          n = relN(id);
        return r
          ? `<div class="hrow"><img src="${icon(r.ic)}" alt="" class="t-${r.tier}"><div><b>${r.n}${n > 1 ? ` x${n}` : ''}</b> <span class="tier t-${r.tier}">${TIER[r.tier].n}</span><div class="mute">${fullD(r)}</div></div></div>`
          : '';
      })
      .join('') ||
    '<p class="mute small">None yet. Guardians, elites, altars and locked chests hold them.</p>';
  const pk =
    Object.entries(P.perks)
      .map(([id, r]) => {
        const p = PERKS.find(q => q.id === id);
        return p
          ? `<div class="hrow" style="grid-template-columns:minmax(0,1fr)"><div><b>${p.n}${r > 1 ? ' ' + ROMAN[r] : ''}</b><div class="mute">${perkFull(p)}</div></div></div>`
          : '';
      })
      .join('') || '<p class="mute small">None yet. Each level-up offers a choice.</p>';
  const stt = $('#status').innerHTML;
  openModal(
    'hero',
    `<h2>${C.n}, level ${P.lvl}</h2><p class="mute">${Math.max(0, P.hp)} of ${P.mhp} health, ${P.xp} of ${need(P.lvl)} XP. ${where()}, ${BIOMES[bi]}${RUN.heat ? `, heat ${RUN.heat}` : ''}.${(P.hpMul || 1) < 0.999 ? ` Max health gains are ${Math.round((1 - (P.hpMul || 1)) * 100)}% smaller for the rest of the run.` : ''}${corrupt() ? ` <b style="color:#c08cff">Corruption ${corrupt()}</b>: the lords of Hell have ${12 * corrupt()}% more health and ${corrupt()} more attack.` : ''}</p><dl class="stats" style="margin-top:12px">${$('#stats').innerHTML}</dl><h3>Abilities${P.sub ? `: ${subInfo(P.sub).n}` : ''}</h3>${pAbs()
      .map((id, k) => `<p><b>${k ? 'E' : 'Q'}: ${ABIL[id].n}.</b> ${fullD(ABIL[id])}</p>`)
      .join('')}${
      P.essB && Object.keys(P.essB).length
        ? `<h3>Essences</h3>${Object.keys(P.essB)
            .map(k => {
              const g = P.essB[k];
              return `<p class="small"><b>${cap((BEAST[k] || { n: k }).n)}</b>: ${(ESS[k] || ESS.wolf).gift}${P.ess === k ? `; ability ${ESS[k].n}` : ''}${g && typeof g === 'object' ? ` (${gainTxt(g)})` : ''}.</p>`;
            })
            .join('')}`
        : ''
    }${!P.sub && SUBS[P.cls] ? `<p class="small mute">On the stairs down to floor 5 you choose a path: ${SUBS[P.cls].map(q => q.n).join(' or ')}.</p>` : ''}<p class="small" style="color:#d9c7ff">${C.pas}${C.pasx ? ' ' + C.pasx : ''}</p>${P.sub && SUBS[P.cls] ? (q => (q ? `<p class="small"><b>${q.n}</b> (${q.tag.toLowerCase()}): ${fullD(q)}</p>` : ''))(SUBS[P.cls].find(q => q.id === P.sub)) : ''}<h3>Relics</h3>${rel}<h3>Perks</h3>${pk}${stt ? `<h3>Gear and status</h3><div class="tags">${stt}</div>` : ''}<div class="foot"><button type="button" class="go" data-close>Back to the dungeon</button></div>`
  );
}
