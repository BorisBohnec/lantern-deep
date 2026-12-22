function openHelp() {
  openModal(
    'help',
    `<h2>How to play</h2><p class="mute">Turn-based: nothing moves until you do. Your run saves itself.</p>
<h3>Keys</h3>
<div class="keys">
<span><kbd>Arrows</kbd> <kbd>WASD</kbd></span><span>Move. Hold to keep walking, two at once for a diagonal; you stop by yourself when a new foe appears, one reaches you or you are hit. Walk into a foe to attack, into a chest, altar or merchant to use it.</span>
<span><kbd>Click</kbd></span><span>Walk there, even toward the dark. Hold to keep walking toward the cursor, or to keep hitting the foe you pressed. Hover anything to learn what it is.</span>
<span><kbd>Space</kbd></span><span>Wait, or take the stairs. Wait for a foe two steps away and strike first.</span>
<span><kbd>Q</kbd> <kbd>E</kbd></span><span>Your two abilities. Aimed ones light their targets: press again, or click a lit tile. Esc cancels.</span>
<span><kbd>1</kbd> to <kbd>4</kbd></span><span>1 drinks a flask; 2 to 4 use your belt.</span>
<span><kbd>C</kbd></span><span>Camp: heroes, unlocks, relics. Again, or <kbd>Esc</kbd>, closes any window.</span>
<span><kbd>+</kbd> <kbd>&minus;</kbd> <kbd>Wheel</kbd></span><span>Zoom.</span>
</div>
<h3>The descent</h3>
<p>Ten floors to the Hollow King. On floors 3, 6 and 9 the stairs lead to a guardian's room: beat it for a relic and the way down. On the way to floor 5 your signature ability (Q) takes one of two paths for the run.</p>
<p>Marked tiles are attacks about to land; the number is how many moves you have. Lobbers aim between you and them, and sometimes at you: come at an angle.</p>
<h3>Monsters</h3>
<p>They sleep, wander or guard, and spot you within 7 tiles in line of sight. Sleepers stir when you move close or fight nearby (the z turns yellow, then orange, with a pip per level) and wake at 3; wait a turn or two and they settle, so you can sneak up and strike one asleep. Break line of sight and a hunter searches (?), then gives up. Running is fine, but back away within 3 turns of hitting one and it lunges. Elites glow and often drop relics. Stunned foes resist another stun for a while.</p>
<h3>Relics and Guard</h3>
<p>Common relics stack up to a cap, rare ones up to twice, legendary ones are one of a kind. An empty tier pays gold. Half the damage you block or dodge from enemy attacks fills the blue Riposte bar; at 20 your next hit adds it as bonus damage. A full bar never drains; otherwise, with no fight and no enemy in sight, it holds 10 turns, then drains 1 a turn.</p>
<h3>Rooms and puzzles</h3>
<p>Push crates and kegs by walking into them. A crate in lava makes a bridge; a stuck keg lights and blows. Cracked walls hide secret rooms: blast them. Spike traps hide until spotted. Vaults wake their statues when you take the relic; sealed chambers release you after two waves; tablets tell the rune order.</p>
<h3>After the King</h3>
<p>Claim the win, or use the Key to Hell: nine circles, each with its own rule, then Satan behind three seals.</p>
<h3>Unlocks</h3>
<p>Your hero never grows stronger between runs; feats unlock abilities, relics and modes. New heroes are caged in the King's throne room: free one each time you beat him. The Arena opens with your first King kill. Once every hero is free, Satan waits beyond the King. After a win, heat adds curses.</p>
<div class="foot"><button type="button" class="ghost" data-tutreplay>Open the tutorial</button><button type="button" class="ghost" data-notes>Patch notes</button><button type="button" class="go" data-close>Back to the dungeon</button></div>`
  );
}
// Settings live in their own localStorage keys (applied before the first frame), not in the run.
let setFrom = null;
const padSide = () => (document.body.classList.contains('pad-right') ? 'right' : 'left');
function exportRow() {
  const d = rpGet();
  if (!d) return '';
  const at = d.mode === 'arena' ? `wave ${d.end.wave}` : `floor ${d.end.floor}`;
  return `<div class="setrow"><div><b>Export run</b><div class="mute small">Every move, as a file. ${rpOn() ? 'This run' : 'Last run'}: ${CLASSES[d.cls].n}, ${at}, seed ${d.seed}.</div></div><button type="button" data-export>Export</button></div>`;
}
function openSettings(from) {
  setFrom = from || null;
  const p = padSide(),
    seg = (k, cur, opts, label) =>
      `<div class="seg" role="group" aria-label="${label}">${opts.map(([v, n]) => `<button type="button" data-${k}="${v}" aria-pressed="${cur === v}">${n}</button>`).join('')}</div>`;
  const vol = (k, label) =>
    `<input type="range" min="0" max="100" step="5" value="${Math.round(VOL[k] * 100)}" data-vol="${k}" aria-label="${label}">`;
  openModal(
    'settings',
    `<h2>Settings</h2><div class="setrow"><div><b>Sound</b><div class="mute small">Turn every sound on or off.</div></div>${seg(
      'snd',
      VOL.mute ? 'off' : 'on',
      [
        ['on', 'On'],
        ['off', 'Off']
      ],
      'Sound'
    )}</div><div class="setrow"><div><b>Volume</b><div class="mute small">Everything together.</div></div>${vol(
      'master',
      'Volume'
    )}</div><div class="setrow"><div><b>Effects</b><div class="mute small">Hits, abilities, loot and menus.</div></div>${vol(
      'sfx',
      'Effects volume'
    )}</div><div class="setrow"><div><b>Footsteps</b><div class="mute small">A soft step each time you move.</div></div>${seg(
      'steps',
      VOL.steps ? 'on' : 'off',
      [
        ['on', 'On'],
        ['off', 'Off']
      ],
      'Footsteps'
    )}</div><div class="setrow"><div><b>Move pad</b><div class="mute small">Which side the touch controls' arrows sit on.</div></div>${seg(
      'pad',
      p,
      [
        ['left', 'Left'],
        ['right', 'Right']
      ],
      'Move pad side'
    )}</div>${
      canFull()
        ? `<div class="setrow"><div><b>Fullscreen</b><div class="mute small">Esc or C closes a window. Esc with nothing open leaves fullscreen.</div></div>${seg(
            'full',
            isFull() ? 'on' : 'off',
            [
              ['on', 'On'],
              ['off', 'Off']
            ],
            'Fullscreen'
          )}</div>`
        : ''
    }<div class="setrow"><div><b>Code</b><div class="mute small" id="devMsg">Developer and test codes.</div></div><div class="devcode"><input type="text" id="devCode" autocomplete="off" spellcheck="false" aria-label="Code"><button type="button" data-devcode>Apply</button></div></div>${exportRow()}<div class="foot"><button type="button" class="go" data-setback>${setFrom === 'camp' ? 'Back to camp' : 'Done'}</button></div>`
  );
}
// Sound settings (7.7): saved as ld_vol by saveVol() in audio/game-audio.js.
function setSnd(k, v) {
  if (k === 'snd') VOL.mute = v === 'off' ? 1 : 0;
  else if (k === 'steps') VOL.steps = v === 'on' ? 1 : 0;
  saveVol();
  openSettings(setFrom);
  if (k === 'snd' && !VOL.mute) snd('select', null, null, { now: 1 });
  if (k === 'steps' && VOL.steps) snd('footstep', null, null, { now: 1 });
}
card.addEventListener('input', e => {
  const k = e.target.dataset && e.target.dataset.vol;
  if (!k || !(k in VOL)) return;
  VOL[k] = clamp(+e.target.value / 100, 0, 1);
  saveVol();
});
card.addEventListener('change', e => {
  if (e.target.dataset && e.target.dataset.vol) snd('hit', null, null, { now: 1 });
});
function setPad(side) {
  document.body.classList.toggle('pad-right', side === 'right');
  try {
    localStorage.setItem('ld_pad', side);
  } catch (e) {}
  openSettings(setFrom);
}
/* Fullscreen: the button in the top bar and the switch in Settings. Browsers that do not allow it
   (iPhones) show neither. */
// Close the open window by key or button: Settings opened from camp goes back there.
function shutModal() {
  if (modal === 'settings' && setFrom === 'camp') openCamp();
  else closeModal();
}
const canFull = () => !!document.fullscreenEnabled;
const isFull = () => !!document.fullscreenElement;
// Browsers take Esc for themselves in fullscreen. Chrome, Edge and other Chromium browsers hand it to
// the game when asked, so it can close a window instead; holding Esc still leaves. Firefox and Safari
// never do: there C closes windows.
function lockEsc() {
  const k = navigator.keyboard;
  if (k && k.lock) k.lock(['Escape']).catch(() => {});
}
function setFull(on) {
  if (!canFull() || on === isFull()) return;
  const p = on ? document.documentElement.requestFullscreen() : document.exitFullscreen();
  if (!p) return;
  p.then(() => on && lockEsc()).catch(() => toast('Your browser did not allow fullscreen.'));
}
document.addEventListener('fullscreenchange', () => {
  const b = $('#fullBtn'),
    n = isFull() ? 'Leave fullscreen' : 'Fullscreen';
  b.title = n;
  b.setAttribute('aria-label', n);
  if (modal === 'settings') openSettings(setFrom);
});
if (canFull()) $('#fullBtn').hidden = false;
// Developer code UNLOCKALL: every hero, feat and unlock, all heat levels (for testing).
function devUnlockAll() {
  for (const k of Object.keys(CLASSES)) META.unlocked[k] = 1;
  for (const F of FEATS) {
    META.feats[F.id] = 1;
    if (F.u) grant(F.u, true);
  }
  META.abUn = [...new Set((META.abUn || []).concat(...Object.values(CLASSES).map(c => c.flex.slice(1))))];
  META.relicsUnlocked = [
    ...new Set((META.relicsUnlocked || []).concat(RELICS.filter(r => !r.cursed).map(r => r.id)))
  ];
  META.modes = Object.assign({}, META.modes, { arena: 1 });
  META.heatMax = 10;
  saveMeta();
}
function applyDevCode() {
  const v = (($('#devCode') || {}).value || '').trim().toUpperCase();
  let msg = 'Unknown code.';
  if (v === 'UNLOCKALL') {
    devUnlockAll();
    msg = 'Everything is unlocked.';
  }
  openSettings(setFrom);
  $('#devMsg').textContent = msg;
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
// A gem per hero, in its colour, lit once the hero is free (8.0).
const GEMC = {
  knight: '#4f8cff',
  rogue: '#2fd3a8',
  pyro: '#ff4b3a',
  berserker: '#ff9a2e',
  necro: '#a46bff',
  tamer: '#86d94f'
};
const gemCache = {};
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16),
    c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)));
  return `rgb(${c.join(',')})`;
};
function gemImg(k, lit) {
  const key = k + (lit ? 1 : 0);
  if (gemCache[key]) return gemCache[key];
  const rows = ['..hhhhh..', '.hllmmmd.', 'hllmmmmdd', '.llmmmdd.', '..lmmmd..', '...lmd...', '....d....'],
    base = lit ? GEMC[k] || '#cccccc' : '#3a3140',
    col = {
      h: shade(base, lit ? 0.6 : 0.15),
      l: shade(base, lit ? 0.25 : 0.05),
      m: shade(base, 0),
      d: shade(base, -0.45)
    },
    S = 4,
    cv = document.createElement('canvas');
  cv.width = (rows[0].length + 2) * S;
  cv.height = (rows.length + 2) * S;
  const g = cv.getContext('2d');
  g.fillStyle = '#0a0610';
  rows.forEach((r, y) =>
    [...r].forEach((ch, x) => {
      if (ch === '.') return;
      for (const [ox, oy] of [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1]
      ])
        g.fillRect((x + 1 + ox) * S, (y + 1 + oy) * S, S, S);
    })
  );
  rows.forEach((r, y) =>
    [...r].forEach((ch, x) => {
      if (ch === '.') return;
      g.fillStyle = col[ch];
      g.fillRect((x + 1) * S, (y + 1) * S, S, S);
    })
  );
  return (gemCache[key] = cv.toDataURL());
}
function gemsHTML() {
  const S = campSummary,
    ks = Object.keys(CLASSES),
    free = ks.filter(k => META.unlocked[k]).length,
    arrive = S && S.gem && !S.gemDone ? S.gem : null;
  if (S && S.gem) S.gemDone = 1;
  return `<div class="brand"><h1 class="ldtitle">Lantern Deep</h1><div class="gems" role="list" aria-label="Heroes freed">${ks
    .map(k => {
      const on = !!META.unlocked[k];
      return `<span class="gem${on ? ' on' : ''}${arrive === k ? ' arrive' : ''}" role="listitem" title="${CLASSES[k].n}: ${on ? 'free' : "caged in the Hollow King's throne room"}" style="--gc:${GEMC[k] || '#ccc'}"><img src="${gemImg(k, on)}" alt="${CLASSES[k].n}${on ? '' : ', caged'}"></span>`;
    })
    .join(
      ''
    )}</div><p class="gemline mute small">${free === ks.length ? 'Every hero is free. Beyond the Hollow King, Satan waits.' : `Free every hero from the Hollow King's cages to face Satan (${free} of ${ks.length}).`}</p></div>`;
}
function campHTML() {
  const S = campSummary,
    active = RUN && RUN.active,
    st = META.stats;
  const head =
    gemsHTML() +
    (S
      ? `<h2>${S.title}</h2><p class="mute">${S.line}</p>${S.unl && S.unl.length ? `<div class="newunl"><b>New unlocks:</b> ${S.unl.join(', ')}</div>` : ''}<div class="sum">${S.items.map(([k, v]) => `<div><span class="mute">${k}</span><b class="px">${v}</b></div>`).join('')}</div>${S.rp ? '<div class="foot"><button type="button" class="ghost" data-export title="Save every move of this run as a file, so it can be played back">Export run</button></div>' : ''}`
      : `<h2>Camp</h2><p class="mute">${active ? 'Your run is waiting. Changes here apply from your next run.' : 'Choose a hero and descend.'}</p>${META.tutDone ? '' : '<div class="tutcall"><span>New to Lantern Deep? A short practice floor shows every trick.</span><button type="button" class="go" data-tutmap>Play the tutorial</button></div>'}`);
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
        return `<button type="button" class="cls${sel ? ' sel' : ''}" data-cls="${k}" aria-pressed="${sel}"><img src="${icon(k)}" alt=""><span class="t">${c.n}</span><span class="tier">${ROLE[k] || ''}</span><span class="s mute">${s.join(' · ')}</span><span class="s">${baseAb(c.sig).n} + ${c.flex.map(id => baseAb(id).n).join(' / ')}</span>${best}</button>`;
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
          return `<div class="rc t-${t}${un ? '' : ' locked'}" title="${attr(fullD(r))}"><img src="${icon(r.ic)}" alt=""><b>${r.n}</b><span class="tier">${(r.max || 1) > 1 ? `Up to ${r.max} copies` : 'One copy'}</span><span class="mute">${r.d}</span>${un ? '' : `<span class="tag lockby">Unlock: ${f ? f.d : 'locked'}</span>`}</div>`;
        })
        .join('');
    body = `<p class="mute small">${open} of ${nrm} relics can drop; feats unlock the rest. Commons stack to a cap, rares to 2, legendaries are one of a kind. An empty tier pays gold.</p><h3 class="t-l" style="color:var(--tc)">Legendary</h3><div class="codex">${tierList('l')}</div><h3 class="t-r" style="color:var(--tc);margin-top:16px">Rare</h3><div class="codex">${tierList('r')}</div><h3 style="margin-top:16px">Common</h3><div class="codex">${tierList('c')}</div><h3 style="margin-top:16px">Cursed relics</h3><p class="mute small">Sold by the hooded peddler. Strong, with a drawback; each one makes Hell's lords stronger.</p><div class="codex">${RELICS.filter(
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
    ? `<button type="button" class="ghost" data-settings>Settings</button><button type="button" class="ghost" data-tutmap>Tutorial</button><button type="button" class="ghost" data-abandon>${abandonArm ? 'Click again to abandon' : 'Abandon this run'}</button><button type="button" class="go" data-close>Back to the run</button>`
    : `<button type="button" class="ghost" data-settings>Settings</button><button type="button" class="ghost" data-tutmap>Tutorial</button>${modeOpen('arena') ? '<button type="button" class="ghost" data-arena>Arena</button>' : '<button type="button" class="ghost" disabled title="Defeat the Hollow King to unlock">Arena: defeat the Hollow King</button>'}<button type="button" class="go" data-go>Descend as ${CLASSES[META.cls].n}${META.heat ? `, heat ${META.heat}` : ''}</button>`;
  return `${head}<div class="bank"><span class="mute">${st.runs} run${st.runs === 1 ? '' : 's'}, ${st.wins} win${st.wins === 1 ? '' : 's'}, deepest floor ${st.best}${META.bestCircle ? `, ${META.bestCircle >= 10 ? 'reached the Pit' : `deepest circle of Hell ${META.bestCircle}`}` : ''}${st.hellWins ? `, Satan slain ${st.hellWins} time${st.hellWins > 1 ? 's' : ''}` : ''}.</span></div><div class="tabs" role="tablist">${tabs.map(([k, n]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${campTab === k}">${n}</button>`).join('')}</div>${body}<div class="foot">${foot}</div>`;
}
function loadoutHTML() {
  const k = META.cls,
    C = CLASSES[k];
  if (!C || !META.unlocked[k]) return '';
  const cur = flexOf(k);
  return `<div class="herodet"><h3>${C.n}</h3><p class="psvline" title="${attr(C.pasx || '')}">${C.pas}</p><p class="mute small">Q is always yours. Pick your E before you descend${RUN && RUN.active ? ' (from your next run)' : ''}.</p><div class="loadout"><div class="lo sig" title="${attr(fullD(baseAb(C.sig)))}"><span class="lk">Q, signature</span><b>${baseAb(C.sig).n}</b><span class="mute">${liveD(baseAb(C.sig), baseAb(C.sig).d)}</span>${SUBS[k] ? `<span class="small" style="color:#ffd166">On the stairs to floor 5 it becomes one of two paths: ${SUBS[k].map(q => `${q.n} (${q.tag.toLowerCase()})`).join(' or ')}.</span>` : ''}</div>${C.flex
    .map((id, q) => {
      const un = q === 0 || (META.abUn || []).indexOf(id) >= 0,
        sel = cur === id,
        f = featFor('ab:' + id);
      return `<button type="button" class="lo${sel ? ' sel' : ''}${un ? '' : ' locked'}" data-flex="${id}" title="${attr(fullD(baseAb(id)))}" aria-pressed="${sel}" ${un ? '' : 'disabled'}><span class="lk">E${sel ? ', equipped' : ''}</span><b>${baseAb(id).n}</b><span class="mute">${liveD(baseAb(id), baseAb(id).d)}</span>${un ? '' : `<span class="tag lockby">Unlock: ${f ? f.d : 'locked'}${progTxt(f)}</span>`}</button>`;
    })
    .join('')}</div></div>`;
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
// Progress on a counted feat, from the best run so far (or across runs for life goals).
function progVal(f) {
  if (!f || !f.p || META.feats[f.id]) return 0;
  return (
    (f.p.life
      ? f.p.k === 'secrets'
        ? META.stats.secrets | 0
        : Object.keys(META.wonWith || {}).length
      : META.prog && META.prog[f.id]) || 0
  );
}
// " (7/12)", used where a short line of text is wanted.
function progTxt(f) {
  const v = progVal(f);
  return v ? ` (${Math.min(v, f.p.n)}/${f.p.n})` : '';
}
// The picture and short name for what a feat unlocks (9.0 Unlocks tab).
function unlockArt(u) {
  const [k, id] = String(u || '').split(':');
  if (k === 'ab') {
    const c = Object.keys(CLASSES).find(c => CLASSES[c].flex.indexOf(id) >= 0);
    return { img: c && icon(c), n: baseAb(id).n, s: c ? CLASSES[c].n : 'Ability' };
  }
  if (k === 'relic' && RL[id]) return { img: icon(RL[id].ic), n: RL[id].n, s: 'Relic' };
  if (k === 'mode') return { g: '⚔', n: 'The Arena', s: 'Mode' };
  return { g: '★', n: 'Bragging rights', s: '' };
}
// Camp tab: every feat as a card with what it unlocks, plus the heroes still caged.
function unlocksHTML() {
  const FV = FEATS.filter(f => !f.hid || META.feats[f.id]),
    done = FV.filter(f => META.feats[f.id]).length,
    caged = Object.keys(CLASSES).filter(k => !META.unlocked[k]);
  const card = f => {
    const d = !!META.feats[f.id],
      A = unlockArt(f.u),
      v = progVal(f),
      pr =
        !d && f.p
          ? `<span class="fbar"><i style="width:${Math.round((100 * Math.min(v, f.p.n)) / f.p.n)}%"></i></span><span class="fnum">${Math.min(v, f.p.n)} / ${f.p.n}</span>`
          : '';
    return `<div class="feat${d ? ' done' : ''}"><span class="fic">${A.img ? `<img src="${A.img}" alt="">` : `<span class="fg">${A.g}</span>`}${d ? '<span class="fck">✓</span>' : ''}</span><div class="fb"><b>${A.n}</b>${A.s ? `<span class="fs">${A.s}</span>` : ''}<div class="fd"><span class="fn">${f.n}:</span> ${f.d}</div>${pr}</div></div>`;
  };
  const grp = [
    ['Abilities', f => f.u && f.u.startsWith('ab:')],
    ['Relics', f => f.u && f.u.startsWith('relic:')],
    ['Modes', f => f.u && f.u.startsWith('mode:')],
    ['Bragging rights', f => !f.u]
  ];
  const heroes = Object.keys(CLASSES)
    .map(
      k =>
        `<span class="hchip${META.unlocked[k] ? '' : ' caged'}" title="${CLASSES[k].n}${META.unlocked[k] ? '' : ': caged'}"><img src="${icon(k)}" alt="">${CLASSES[k].n}</span>`
    )
    .join('');
  return `<div class="fsum"><span>${done} of ${FV.length} feats done</span><span class="fbar big"><i style="width:${Math.round((100 * done) / (FV.length || 1))}%"></i></span></div><p class="mute small">Your hero never grows stronger between runs; feats widen your options.</p><h3>Heroes</h3><div class="hchips">${heroes}</div><p class="mute small">${caged.length ? 'Defeat the Hollow King to free a caged hero. Free them all to face Satan.' : 'Every hero is free. Satan waits beyond the Hollow King.'}</p>${grp
    .map(([n, t]) => {
      const L = FV.filter(t),
        dn = L.filter(f => META.feats[f.id]).length;
      return L.length
        ? `<h3>${n} <span class="mute small">${dn} / ${L.length}</span></h3><div class="feats">${L.map(card).join('')}</div>`
        : '';
    })
    .join('')}`;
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
  else if ('pad' in ds) setPad(ds.pad);
  else if ('snd' in ds) setSnd('snd', ds.snd);
  else if ('steps' in ds) setSnd('steps', ds.steps);
  else if ('full' in ds) setFull(ds.full === 'on');
  else if ('devcode' in ds) applyDevCode();
  else if ('forge' in ds) forgeStrike(ds.forge);
  else if ('forgestop' in ds) forgeStop();
  else if ('settings' in ds) openSettings('camp');
  else if ('setback' in ds) shutModal();
  else if ('reroll' in ds) rerollPerks();
  else if ('export' in ds) rpExport();
  else if ('buy' in ds) buy(+ds.buy, ds.n === 'max' ? 'max' : +(ds.n || 1));
  else if ('buyrelic' in ds) buyRelic(ds.buyrelic);
  else if ('restock' in ds) restock();
  else if ('gamble' in ds) gamble();
  else if ('shrine' in ds) offerShrine();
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
  } else if ('claim' in ds) claimWin();
  else if ('hell' in ds) enterHell();
  else if ('abandon' in ds) {
    if (abandonArm) {
      abandonArm = false;
      endRun('abandon');
    } else {
      abandonArm = true;
      renderCamp();
    }
  }
});
