function openHelp() {
  openModal(
    'help',
    `<h2>How to play</h2><p class="mute">Lantern Deep is turn-based: nothing moves until you do, so you can walk away mid-fight. Your run saves itself.</p>
<div class="keys">
<span><kbd>Arrows</kbd> <kbd>WASD</kbd></span><span>Move. Walk into a monster to attack it, or into a chest, altar, fountain or merchant to use it.</span>
<span><kbd>Click</kbd></span><span>Walk to a tile you have seen. Hover anything to learn what it is.</span>
<span><kbd>Hold</kbd></span><span>Hold the mouse button to keep walking toward the cursor. Hold it on a monster to keep attacking it. Walking never attacks a monster that steps into your way.</span>
<span><kbd>Space</kbd></span><span>Wait a turn, or go down the stairs while standing on them. Waiting is your best tool: when a monster is two steps away, wait, and it walks into your reach so you strike first.</span>
<span><kbd>Q</kbd> <kbd>E</kbd></span><span>Q is your hero's signature ability, E the one you picked at camp (Heroes tab). Aimed ones light up their targets: press the key again, click or tap a lit tile, or press Use. Arrows jump between targets. Esc, right-click, Cancel or a click anywhere else backs out.</span>
<span><kbd>1</kbd> to <kbd>4</kbd></span><span>1 drinks a healing flask. 2 to 4 use your belt: fire bombs and throwing knives are aimed like abilities (press the key again to throw), frost vials, ironbark draughts, fire oil and scrolls work at once. With a full belt, picking up something new lets you swap.</span>
<span><kbd>C</kbd></span><span>Camp: heroes, upgrades, relics, curses and feats.</span>
<span><kbd>+</kbd> <kbd>&minus;</kbd> <kbd>Wheel</kbd></span><span>Zoom the map.</span>
</div>
<p>Every hero carries a <b>signature ability</b> (Q) and one more you pick at camp (E). On the stairs down to floor 5 you choose one of two <b>paths</b> for your signature ability, such as Warden or Executioner for the Knight. The path lasts the rest of the run, changes how the ability works, and some perks only show up on one path.</p>
<p>Ten floors in three regions lead down to the Hollow King. A guardian waits at the end of each region and keeps the stairs sealed: beat it to choose a relic. Red or green tiles mark an attack about to land; the number is how many moves you have left to step off.</p>
<p>Elite monsters glow and carry affixes such as Shielded or Volatile. They are tough, but often drop relics. Altars and locked chests hold relics too.</p><p><b>Relics</b> come in three tiers. Common ones are small and stack: every copy adds its effect again, up to a cap. Rare ones shape a build and stack up to twice. Legendary ones are one of a kind and rarely found. When a tier has nothing left for you, you get gold instead.</p><p><b>Guard</b>: every point of damage you avoid from an enemy attack fills the blue bar under your XP: a dodge counts the whole hit, defense counts what it blocks, and Aegis, Mana shield and stances count what they soak. Hazards and traps do not count. At 20 your next hit adds it all as a <b>Riposte</b>. The bar drains when no foe is in sight.</p>
<p>Monsters sleep, wander or stand guard. Awake ones spot you when they have a clear line to you within 7 tiles. Break line of sight and a hunter goes to where it last saw you, searches for a few turns (a ? over its head), then gives up and goes home. Wait around a corner to ambush whatever follows.</p>
<p>Special rooms: a sealed chamber drops bars over its doors when you enter and lets you out after two waves, with a reward. A vent-scarred hall flares every third turn: the marked tiles burn after your next move. A guarded vault holds a relic, and its statues come alive when you take it. Exploding monsters mark the ground around them first, so you have one move to step clear.</p>
<p>Puzzle rooms: in a boulder vault, push the boulder onto the pressure plate to open the barred corner; if it gets stuck, the blue rune rolls it back. A weighing room needs a crate on each plate. In a rune chamber, read the stone tablet and step on the three runes in that order. On an ember island, push a crate into the lava to make a bridge.</p>
<p>Crates and powder kegs can be pushed by walking into them. A crate pushed into lava cools into a bridge, jams a spike trap or flame vent, and slams any monster in its way; a stuck crate breaks after two hits. A keg that cannot move (wall or monster behind it) has its fuse lit and explodes after your next move, hurting everything around it. Fire and blasts set kegs off too.</p>
<p>Bone lancers, Puffcaps and Goblin sappers lob blasts onto the tiles between you and them. The blasts land after your next move, so walking straight at them gets you hit: wait a turn or come at an angle.</p>
<p>Rooms vary: pillared halls, dens full of sleeping monsters, flooded caves, shrines, trapped halls. A cracked wall hides a secret room: blast it open with a fire bomb or a keg (a Mage's fireball works too). Spike traps stay hidden until you spot them or step on them, and they hurt at once. Walking past one gives you a chance to spot it: the Rogue always does, other heroes more often the brighter their lantern. Monsters set them off too.</p>
<p>Beat the Hollow King and he drops the <b>Key to Hell</b>. Claim your win, go on into the Endless Deep, or use the key: nine circles of Hell, each with its own rule (fog, gales, mud, rolling weights, wrath, burning tombs, thorns, false stairs, ice) and its own wild beasts, and then Satan. He sits behind a moat of fire and cannot be hurt until you break his three seals: walk the runes in order, push crates onto the plates, and blast the brazier. Then he comes down to fight. The Arena at camp is a quick mode: waves of monsters until you fall.</p>
<p>Merchants carry healing flasks and three other kinds of goods (more with the Wider wares upgrade). <b>Restock</b> pays for fresh wares and relics, and costs more each time. A hooded <b>peddler</b> sometimes sells cursed relics: strong, with a real drawback, and they never come off.</p>
<p>Running away is allowed: a monster chasing you tires and falls a step behind every few turns, so you can gain ground and break line of sight. Fast monsters still keep up. But hit a monster, in melee or from range, and then back away within 3 turns, and it lunges: a free step to close in and a swing at you. Hit-and-run costs you a hit; plain running does not. Stunned foes resist another stun for a few turns. Lava burns.</p>
<p>Your hero never grows stronger between runs. Feats unlock new abilities, relics, camp boons and modes (see the Unlocks tab at camp). New heroes are caged in the Hollow King's throne room: each time you defeat him, free one. After your first win, heat adds curses for a harder run.</p>
<div class="foot"><button type="button" class="ghost" data-tutreplay>Open the tutorial</button><button type="button" class="ghost" data-notes>Patch notes</button><button type="button" class="go" data-close>Back to the dungeon</button></div>`
  );
}
function openCamp() {
  abandonArm = false;
  openModal('camp', campHTML());
}
function renderCamp() {
  const st = card.scrollTop;
  card.innerHTML = campHTML();
  fixNums(card);
  card.scrollTop = st;
}
function campHTML() {
  const S = campSummary,
    active = RUN && RUN.active,
    st = META.stats;
  const head = S
    ? `<h2>${S.title}</h2><p class="mute">${S.line}</p>${S.unl && S.unl.length ? `<div class="newunl"><b>New unlocks:</b> ${S.unl.join(', ')}</div>` : ''}<div class="sum">${S.items.map(([k, v]) => `<div><span class="mute">${k}</span><b class="px">${v}</b></div>`).join('')}</div>`
    : `<h2>Camp</h2><p class="mute">${active ? 'Your run is waiting. Changes here apply from your next run.' : 'Choose a hero and descend.'}</p>${META.tutDone ? '' : '<div class="tutcall"><span>New to Lantern Deep? A short practice floor shows every trick.</span><button type="button" class="go" data-tutmap>Play the tutorial</button></div>'}`;
  const tabs = [
    ['heroes', 'Heroes'],
    ['unlocks', 'Unlocks'],
    ['relics', 'Relics'],
    ['notes', 'Patch notes']
  ];
  let body = '';
  if (campTab === 'heroes') {
    const cls = Object.entries(CLASSES)
      .map(([k, c]) => {
        const un = !!META.unlocked[k],
          sel = META.cls === k,
          s = [`${c.hp} health`, `${c.atk} attack`];
        if (c.def) s.push(`${c.def} defense`);
        if (c.sp) s.push(`${c.sp} spell power`);
        if (c.crit >= 0.1) s.push(`${Math.round(c.crit * 100)}% critical`);
        if (c.dodge >= 0.1) s.push(`${Math.round(c.dodge * 100)}% dodge`);
        const best =
          (META.wonWith[k]
            ? `<span class="tag">Won${META.best[k] ? ` at heat ${META.best[k]}` : ''}</span>`
            : '') +
          (META.bestWave && META.bestWave[k]
            ? `<span class="tag">Arena wave ${META.bestWave[k]}</span>`
            : '');
        if (!un)
          return `<button type="button" class="cls locked caged" data-cls="${k}" disabled><img src="${icon(k)}" alt=""><span class="t">${c.n}</span><span class="s mute">Caged in the Hollow King's throne room.</span></button>`;
        return `<button type="button" class="cls${sel ? ' sel' : ''}" data-cls="${k}" aria-pressed="${sel}"><img src="${icon(k)}" alt=""><span class="t">${c.n}</span><span class="s mute">${s.join(', ')}</span><span class="s"><b>Q ${ABIL[c.sig].n}:</b> ${ABIL[c.sig].d}</span><span class="s"><b>E, pick one:</b> ${c.flex.map(id => ABIL[id].n).join(', ')}</span><span class="pas">${c.pas}</span>${sel ? '<span class="tag">Chosen</span>' : ''}${best}</button>`;
      })
      .join('');
    const hm = META.heatMax || 0,
      hv = Math.min(META.heat || 0, hm);
    const cur = hm
      ? `<h3>Heat</h3><div class="heatline"><button type="button" class="hb" data-heat="-1" ${hv <= 0 ? 'disabled' : ''} aria-label="Lower heat">-</button><b>Heat ${hv}</b><button type="button" class="hb" data-heat="1" ${hv >= hm ? 'disabled' : ''} aria-label="Raise heat">+</button><span class="mute">${hv ? `${hv} curse${hv > 1 ? 's' : ''} active.` : 'No curses.'} ${hm < 10 ? `Win at heat ${hm} to open heat ${hm + 1}.` : 'Every heat level is open.'}</span></div><div class="curses">${CURSES.map(
          (c, i) => {
            const on = i < hv,
              lock = i >= hm;
            return `<div class="cur${on ? ' on' : ''}${lock ? ' locked' : ''}"><b>${i + 1}. ${c.n}</b><span class="mute">${c.d}</span><span class="h">${lock ? 'Locked' : on ? 'Active' : 'Off at this heat'}</span></div>`;
          }
        ).join('')}</div>`
      : `<h3>Heat</h3><p class="mute small">Win a run to open heat 1. Each heat level adds one more curse on top of the ones before it.</p>`;
    body = `<div class="classes">${cls}</div>${loadoutHTML()}${cur}`;
  } else if (campTab === 'relics') {
    const open = RELICS.filter(r => !r.cursed && (r.start || META.relicsUnlocked.indexOf(r.id) >= 0)).length,
      nrm = RELICS.filter(r => !r.cursed).length;
    const tierList = t =>
      RELICS.filter(r => r.tier === t)
        .map(r => {
          const un = r.start || META.relicsUnlocked.indexOf(r.id) >= 0,
            f = featFor('relic:' + r.id);
          return `<div class="rc t-${t}${un ? '' : ' locked'}"><img src="${icon(r.ic)}" alt=""><b>${r.n}</b><span class="tier">${(r.max || 1) > 1 ? `Up to ${r.max} copies` : 'One copy'}</span><span class="mute">${r.d}</span>${un ? '' : `<span class="tag lockby">Unlock: ${f ? f.d : 'locked'}</span>`}</div>`;
        })
        .join('');
    body = `<p class="mute small">${open} of ${nrm} relics can appear in your runs. Feats unlock the rest. Most drops are common; rare ones shape a build; legendary ones are rare finds, often once a run if you are lucky. Commons and rares stack: each copy adds its effect again, up to the cap. When a tier has nothing left for you, you get gold instead.</p><h3 class="t-l" style="color:var(--tc)">Legendary</h3><div class="codex">${tierList('l')}</div><h3 class="t-r" style="color:var(--tc);margin-top:16px">Rare</h3><div class="codex">${tierList('r')}</div><h3 style="margin-top:16px">Common</h3><div class="codex">${tierList('c')}</div><h3 style="margin-top:16px">Cursed relics</h3><p class="mute small">Sold only by the hooded peddler. Strong, with a real drawback, and each one you carry makes the lords of Hell stronger.</p><div class="codex">${RELICS.filter(
      r => r.cursed
    )
      .map(
        r =>
          `<div class="rc"><img src="${icon(r.ic)}" alt=""><b>${r.n}</b><span class="mute">${r.d.replace(/^Cursed\. /, '')}</span></div>`
      )
      .join('')}</div>`;
  } else if (campTab === 'notes') {
    body = `<p class="mute small">Lantern Deep version ${GAMEVER}. Newest changes first.</p>${notesHTML(true)}`;
  } else {
    body = unlocksHTML();
  }
  const foot = active
    ? `<button type="button" class="ghost" data-tutmap>Tutorial</button><button type="button" class="ghost" data-abandon>${abandonArm ? 'Click again to abandon' : 'Abandon this run'}</button><button type="button" class="go" data-close>Back to the run</button>`
    : `<button type="button" class="ghost" data-tutmap>Tutorial</button>${modeOpen('arena') ? '<button type="button" class="ghost" data-arena>Arena</button>' : '<button type="button" class="ghost" disabled title="Defeat the Hollow King to unlock">Arena: defeat the Hollow King</button>'}${modeOpen('endless') ? '<button type="button" class="ghost" data-endless>Endless Deep</button>' : '<button type="button" class="ghost" disabled title="Free every hero to unlock">Endless Deep: free every hero</button>'}<button type="button" class="go" data-go>Descend as ${CLASSES[META.cls].n}${META.heat ? `, heat ${META.heat}` : ''}</button>`;
  return `${head}<div class="bank"><span class="mute">${st.runs} run${st.runs === 1 ? '' : 's'}, ${st.wins} win${st.wins === 1 ? '' : 's'}, deepest floor ${META.bestEndless > 10 ? `${META.bestEndless}, in the Endless Deep` : st.best}${META.bestCircle ? `, ${META.bestCircle >= 10 ? 'reached the Pit' : `deepest circle of Hell ${META.bestCircle}`}` : ''}${st.hellWins ? `, Satan slain ${st.hellWins} time${st.hellWins > 1 ? 's' : ''}` : ''}.</span></div><div class="tabs" role="tablist">${tabs.map(([k, n]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${campTab === k}">${n}</button>`).join('')}</div>${body}<div class="foot">${foot}</div>`;
}
function loadoutHTML() {
  const k = META.cls,
    C = CLASSES[k];
  if (!C || !META.unlocked[k]) return '';
  const cur = flexOf(k);
  return `<h3>${C.n}: abilities</h3><p class="mute small">Your signature ability is always yours. Pick one more before you descend; it stays with you for the whole run${RUN && RUN.active ? ' (changes apply from your next run)' : ''}. Perks only offer upgrades for the abilities you carry.</p><div class="loadout"><div class="lo sig"><span class="lk">Q, signature</span><b>${baseAb(C.sig).n}</b><span class="mute">${baseAb(C.sig).d}</span>${SUBS[k] ? `<span class="small" style="color:#ffd166">On the stairs to floor 5 it becomes one of two paths: ${SUBS[k].map(q => `${q.n} (${q.tag.toLowerCase()})`).join(' or ')}.</span>` : ''}</div>${C.flex
    .map((id, q) => {
      const un = q === 0 || (META.abUn || []).indexOf(id) >= 0,
        sel = cur === id,
        f = featFor('ab:' + id);
      return `<button type="button" class="lo${sel ? ' sel' : ''}${un ? '' : ' locked'}" data-flex="${id}" aria-pressed="${sel}" ${un ? '' : 'disabled'}><span class="lk">E${sel ? ', equipped' : ''}</span><b>${baseAb(id).n}</b><span class="mute">${baseAb(id).d}</span>${un ? '' : `<span class="tag lockby">Unlock: ${f ? f.d : 'locked'}${progTxt(f)}</span>`}</button>`;
    })
    .join('')}</div>`;
}
function chooseFlex(id) {
  const k = META.cls,
    C = CLASSES[k];
  if (!C) return;
  const q = C.flex.indexOf(id);
  if (q < 0) return;
  if (q > 0 && (META.abUn || []).indexOf(id) < 0) return;
  META.load = META.load || {};
  META.load[k] = id;
  saveMeta();
  renderCamp();
}
function chooseClass(k) {
  const c = CLASSES[k];
  if (!c) return;
  if (!META.unlocked[k]) return;
  META.cls = k;
  saveMeta();
  renderCamp();
}
// Progress on a counted feat, " (7/12)", from the best run so far.
function progTxt(f) {
  if (!f || !f.p || META.feats[f.id]) return '';
  const v = f.p.life
    ? f.p.k === 'secrets'
      ? META.stats.secrets | 0
      : Object.keys(META.wonWith || {}).length
    : META.prog && META.prog[f.id];
  return v ? ` (${Math.min(v, f.p.n)}/${f.p.n})` : '';
}
// Camp tab: every feat with what it unlocks, plus the heroes still caged.
function unlocksHTML() {
  const FV = FEATS.filter(f => !f.hid || META.feats[f.id]),
    done = FV.filter(f => META.feats[f.id]).length,
    caged = Object.keys(CLASSES).filter(k => !META.unlocked[k]);
  const row = f => {
    const d = !!META.feats[f.id];
    return `<div class="feat${d ? ' done' : ''}"><div><b>${f.n}</b><div class="mute">${f.d}${progTxt(f)}</div></div><span class="r">${f.u ? unlockName(f.u) : 'Bragging rights'}${d ? '<br><span class="ok">Unlocked</span>' : ''}</span></div>`;
  };
  const grp = [
    ['Abilities', f => f.u && f.u.startsWith('ab:')],
    ['Relics', f => f.u && f.u.startsWith('relic:')],
    ['Camp boons', f => f.u && f.u.startsWith('boon:')],
    ['Modes', f => f.u && f.u.startsWith('mode:')],
    ['Bragging rights', f => !f.u]
  ];
  return `<p class="mute small">${done} of ${FV.length} feats done. Feats unlock new abilities, relics, boons and modes; your hero never gets stronger between runs, only your options widen.</p><h3>Heroes</h3><p class="mute small">${caged.length ? `${caged.length} hero${caged.length > 1 ? 'es' : ''} still caged in the Hollow King's throne room: ${caged.map(k => CLASSES[k].n).join(', ')}. Each time you defeat the King, free one.` : 'Every hero is free.'}</p>${grp
    .map(([n, t]) => {
      const L = FV.filter(t);
      return L.length ? `<h3>${n}</h3><div class="feats">${L.map(row).join('')}</div>` : '';
    })
    .join('')}<p class="mute small">The Endless Deep opens once every hero is free.</p>`;
}
card.addEventListener('click', e => {
  if (armed()) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const ds = b.dataset;
  if ('close' in ds) closeModal();
  else if ('tutreplay' in ds || 'tutmap' in ds) startTutorial();
  else if ('swapi' in ds) doSwap(+ds.swapi);
  else if ('notes' in ds) openNotes(false);
  else if ('allnotes' in ds) openNotes(false);
  else if ('perk' in ds) pickPerk(+ds.perk);
  else if ('kin' in ds) pickKin(+ds.kin);
  else if ('sub' in ds) pickSub(+ds.sub);
  else if ('relic' in ds) pickRelic(+ds.relic);
  else if ('free' in ds) pickFree(+ds.free);
  else if ('reroll' in ds) {
    if (RUN.rerolls > 0) {
      RUN.rerolls--;
      RUN.perkOpts = null;
      openPerk();
    }
  } else if ('buy' in ds) buy(+ds.buy, ds.n === 'max' ? 'max' : +(ds.n || 1));
  else if ('buyrelic' in ds) buyRelic(ds.buyrelic);
  else if ('restock' in ds) restock();
  else if ('curse' in ds) buyCursed(ds.curse);
  else if ('cursehp' in ds) buyCursed(ds.cursehp, 1);
  else if ('altar' in ds) acceptAltar();
  else if ('tab' in ds) {
    campTab = ds.tab;
    card.innerHTML = campHTML();
    fixNums(card);
    card.scrollTop = 0;
  } else if ('cls' in ds) chooseClass(ds.cls);
  else if ('flex' in ds) chooseFlex(ds.flex);
  else if ('heat' in ds) {
    META.heat = clamp((META.heat || 0) + +ds.heat, 0, META.heatMax || 0);
    saveMeta();
    renderCamp();
  } else if ('go' in ds) {
    modal = null;
    $('#modal').hidden = true;
    newRun(META.cls);
  } else if ('arena' in ds) {
    if (!modeOpen('arena')) return;
    modal = null;
    $('#modal').hidden = true;
    newRun(META.cls, 'arena');
  } else if ('claim' in ds) {
    RUN.pendingWin = 0;
    modal = null;
    $('#modal').hidden = true;
    endRun('win');
  } else if ('endless' in ds) {
    if (!modeOpen('endless') || (RUN && RUN.active)) return;
    modal = null;
    $('#modal').hidden = true;
    newRun(META.cls, 'endless');
  } else if ('hell' in ds) {
    RUN.pendingWin = 0;
    RUN.route = 'hell';
    closeModal();
    FX.shake = 10;
    banner('THE GATE OPENS', 'The Key to Hell turns. Nine circles wait below.', '#ff6a3a');
    log('You turn the Key to Hell in the throne. The stair below glows red. Abandon all hope.', 'gold');
    saveRun();
  } else if ('abandon' in ds) {
    if (abandonArm) {
      abandonArm = false;
      endRun('abandon');
    } else {
      abandonArm = true;
      renderCamp();
    }
  }
});
