const MOB = () => matchMedia('(max-width:860px) and (pointer:coarse),(max-width:600px)').matches;
const TUT = [
  {
    id: 'move',
    t: 'Moving',
    need: 3,
    d: 'Use the <b>arrow keys</b> or <b>WASD</b> to walk. You can also click a tile to walk there, or hold the mouse button to keep walking. The <b>mouse wheel</b> zooms.',
    m: 'Use the <b>arrow pad</b> to walk; hold an arrow to keep going. You can also tap a tile to walk there. <b>+</b> and <b>&minus;</b> in the top corner zoom.'
  },
  {
    id: 'wait',
    t: 'Space waits a turn',
    d: 'Press <b>Space</b> to pass one turn without moving. Nothing moves until you do, so waiting is how you let monsters come to you. <b>When a monster is two steps away, wait</b>: it steps next to you, and you get the first hit.',
    m: 'Tap <b>Wait</b> in the middle of the pad to pass one turn without moving. Nothing moves until you do, so waiting lets monsters come to you. <b>When a monster is two steps away, wait</b>: it steps next to you, and you get the first hit.'
  },
  {
    id: 'fight',
    t: 'Fighting',
    d: 'Walk into a monster to attack it. Use the trick: if it is two steps away, press <b>Space</b> first and let it walk into your reach. Hover a monster to see its health and what it does.',
    m: 'Walk into a monster to attack it. If it is two steps away, tap <b>Wait</b> first and let it walk into your reach. Tap a monster to see what it does.'
  },
  {
    id: 'danger',
    t: 'Red tiles',
    next: 1,
    d: 'Red or green tiles mark an attack about to land; the number is how many moves you have left. Step off them, or wait somewhere safe. When your health runs low your hero looks bloodied and the screen edge glows red.'
  },
  {
    id: 'abil',
    t: 'Abilities',
    d: "<b>Q</b> and <b>E</b> are your hero's two abilities. Aimed ones light up their targets: press the key again, click a lit tile or press Use. Arrows pick another target. Esc, right-click or a click elsewhere cancels. Try one on the next monster.",
    m: 'Your two ability buttons sit beside the pad. Aimed ones mark their targets: tap one. Try one on the next monster.'
  },
  {
    id: 'flask',
    t: 'Healing flask',
    next: 1,
    d: 'Press <b>1</b> to drink a healing flask when you are hurt. Keys <b>2</b> to <b>4</b> use the bombs, knives, vials, draughts and scrolls on your belt. Hover anything on the map to learn what it is.',
    m: 'Tap the flask in your items to heal; your belt of bombs, knives, vials and scrolls sits beside it. Tap anything on the map to learn what it is.'
  },
  {
    id: 'belt',
    t: 'Your belt',
    d: 'Keys <b>2</b> to <b>4</b> are your belt. Your <b>fire bomb</b> sits in slot 2: press <b>2</b>, pick a spot near the training dummies and press <b>2</b> again. It blows after your next move, so step back. Pick up the bomb on the floor too: bombs, knives, vials, draughts and scrolls all go on the belt.',
    m: 'The buttons <b>2</b> to <b>4</b> next to your flask are your belt. Tap your <b>fire bomb</b>, tap a spot near the training dummies, then tap Use. It blows after your next move, so step back.'
  },
  {
    id: 'push',
    t: 'Pushing things',
    d: 'Walk into a <b>crate</b> to push it. Crates make bridges over lava, jam traps and vents, and slam monsters; shove one into a wall twice and it breaks open. Walk into a <b>powder keg</b> and it rolls; if it cannot move, its fuse lights. Push the crate out of the corridor ahead.'
  },
  {
    id: 'sneak',
    ev: 'ambush',
    t: 'Sneak attacks',
    d: 'The goblins here are <b>asleep</b>. Your first hit on a sleeper deals <b>1.5x damage</b>; the Rogue always crits. Steps close by wake it: watch its <b>z</b> turn yellow, then orange. Press <b>Space</b> a time or two until it is calm again, then take the next step.',
    m: 'The goblins here are <b>asleep</b>. Your first hit on a sleeper deals <b>1.5x damage</b>; the Rogue always crits. Steps close by wake it: watch its <b>z</b> turn yellow, then orange. Tap <b>Wait</b> a time or two until it is calm again, then take the next step.'
  },
  {
    id: 'weak',
    ev: 'stagger',
    t: 'Guardians and weak spots',
    d: 'Guardians block every side but the one that <b>glows gold</b>. Stand on the gold tile and strike: anywhere else you deal half damage. Only hits on the glowing side fill the bar under its health. <b>Fill it to stagger the guardian</b>: it is stunned and open from every side.'
  },
  {
    id: 'gaze',
    ev: 'gazeok',
    t: 'Look away',
    d: 'You face the way you last stepped or struck. When the guardian\'s <b>eyes flare up</b>, step so that you face <b>away</b> from it before they strike. The line under its health tells you if you are safe.'
  },
  {
    id: 'ripo',
    ev: 'riposte',
    t: 'Riposte',
    d: 'Half the damage you <b>block or dodge</b> fills the blue Riposte bar, and staggering a guardian fills half of it. When it is full, your next hit deals <b>20 extra damage</b>. We filled it for you: strike the guardian.'
  },
  {
    id: 'shop',
    ev: 'shop',
    t: 'Merchants',
    d: 'Pick up the gold and walk into the <b>merchant</b>. She sells a <b>relic</b>, <b>training</b> (choose 1 of 3 small upgrades) and supplies. Buy something. From floor 5 she also has a <b>locked case</b>: it shows five relics, and you pay to get one of them at random.'
  },
  {
    id: 'stats',
    next: 1,
    t: 'Levels and luck',
    d: 'Kills give experience. Each level brings a small upgrade, <b>every fourth level a big perk</b>. Your stats are in the panel on the right; point at one to read it. <b>Luck</b> raises your critical and dodge chance and gets you rarer relics and better odds at anvils.',
    m: 'Kills give experience. Each level brings a small upgrade, <b>every fourth level a big perk</b>. Tap <b>Details</b> to see your stats. <b>Luck</b> raises your critical and dodge chance and gets you rarer relics and better odds at anvils.'
  },
  {
    id: 'stairs',
    t: 'Going deeper',
    d: 'Stand on the stairs and press <b>Space</b> to go down. Ten floors lead to the Hollow King, with a guardian below floors 3, 6 and 9. Anything new you meet on the way gets a short tip. Good luck.',
    m: 'Stand on the stairs and tap <b>Wait</b> to go down. Ten floors lead to the Hollow King, with a guardian below floors 3, 6 and 9. Anything new you meet on the way gets a short tip. Good luck.'
  }
];
let tutCount = 0;
const tutAt = id => tutOn() && TUT[META.tut].id === id;
function tutOn() {
  return META && META.tut >= 0 && META.tut < TUT.length && RUN && RUN.active && RUN.mode === 'tutorial';
}
function tutDraw(pop) {
  const el = $('#coach');
  if (!el) return;
  if (!tutOn()) {
    el.hidden = !tipNow;
    return;
  }
  const st = TUT[META.tut],
    mob = MOB(),
    n = META.tut;
  el.innerHTML = `<div class="ch"><b>${st.t}</b><span>Tutorial ${n + 1} of ${TUT.length}</span></div><p>${mob && st.m ? st.m : st.d}</p><div class="cb"><button type="button" class="ghost" data-tutskip>Leave tutorial</button><button type="button" class="ghost" data-tutback ${n ? '' : 'disabled'}>Back</button><button type="button" data-tutnext>${n === TUT.length - 1 ? 'Finish' : 'Next'}</button></div><div class="bar"><i style="width:${Math.round(((n + 1) / TUT.length) * 100)}%"></i></div>`;
  fixNums(el);
  el.hidden = false;
  if (pop) {
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
  }
}
function tutGo(n) {
  if (n >= TUT.length) {
    if (RUN && RUN.mode === 'tutorial') {
      META.tut = TUT.length - 1;
      tutDraw(true);
      toast('Walk onto the stairs and press Space to finish.');
    }
    return;
  }
  META.tut = Math.max(0, n);
  tutCount = 0;
  saveMeta();
  const st = TUT[META.tut];
  if (st && st.id === 'flask' && RUN && RUN.mode === 'tutorial' && P.hp >= P.mhp) {
    P.hp = Math.ceil(P.mhp * 0.55);
    addFloat(P.x, P.y, 'ouch', '#ff6b6b');
    renderUI();
  }
  if (st && st.id === 'ripo') {
    P.guard = guardCap();
    renderUI();
  }
  tutDraw(true);
}
function tutEv(ev, to) {
  if (!tutOn()) return;
  const st = TUT[META.tut];
  if (ev === 'floor') {
    META.tut = -1;
    saveMeta();
    $('#coach').hidden = true;
    log('Tutorial finished. You can replay it from Help.', 'info');
    return;
  }
  // Walking into a room goes on to what it teaches, never back.
  if (ev === 'room') {
    const n = TUT.findIndex(q => q.id === to);
    if (n > META.tut) tutGo(n);
    return;
  }
  if (st.ev) {
    if (st.ev === ev) tutGo(META.tut + 1);
    return;
  }
  if (st.id === 'move' && ev === 'move') {
    if (++tutCount >= st.need) tutGo(META.tut + 1);
  }
  else if (st.id === 'wait' && ev === 'wait')
    setTimeout(() => {
      if (tutOn() && TUT[META.tut].id === 'wait') tutGo(META.tut + 1);
    }, 700);
  else if (st.id === 'fight' && ev === 'hit') tutGo(META.tut + 1);
  else if (st.id === 'abil' && ev === 'abil') tutGo(META.tut + 1);
  else if (st.id === 'flask' && ev === 'flask') tutGo(META.tut + 1);
  else if (st.id === 'danger' && ev === 'warnok') tutGo(META.tut + 1);
  else if (st.id === 'belt' && ev === 'belt') tutGo(META.tut + 1);
  else if (st.id === 'push' && ev === 'push') tutGo(META.tut + 1);
}
function startTutorial() {
  if (modal === 'camp') leaveCamp();
  else closeModal();
  if (RUN && RUN.active && RUN.mode !== 'tutorial' && RUN.mode !== 'arena') {
    try {
      saveRun();
      LS.set('ld_stash', packRun());
    } catch (e) {}
  }
  tipNow = null;
  META.tut = 0;
  tutCount = 0;
  saveMeta();
  newRun(META.cls, 'tutorial');
  tutDraw(true);
}
function endTutorial(done) {
  if (!RUN || RUN.mode !== 'tutorial') return;
  RUN.active = 0;
  META.tut = -1;
  if (done) META.tutDone = META.tut115 = 1;
  saveMeta();
  $('#coach').hidden = true;
  const st = LS.get('ld_stash');
  LS.set('ld_stash', null);
  if (st && st.active) {
    try {
      loadRun(st);
      saveRun();
      renderUI();
      resumePending();
      banner(done ? 'Tutorial done' : 'Back to your run', done ? 'Back to your run' : '', '#ffd166');
      return;
    } catch (e) {}
  }
  saveRun();
  if (done) banner('Tutorial done', 'Choose a hero and descend', '#ffd166');
  openCamp();
}

/* ---------- tips ---------- */
// A short card the first time a run meets something the practice floor cannot show (11.5). Looks only:
// it never touches the run or its dice. tut: the tutorial teaches it too, so it is skipped for whoever
// finished that. now: it cannot wait for the tip on screen. Shown ones are kept in META.tips.
const inSight = k => RUN.items.find(o => o.k === k && vis[I(o.x, o.y)]);
const TIPS = [
  {
    id: 'law',
    now: 1,
    t: "The King's laws",
    when: () => lawKing(),
    d: 'The Hollow King calls out a law. <b>Two turns later it counts</b>: do what the violet line under his health says until it ends. Tiles with a violet cross would break it, and that costs a quarter of your max health. Staggering him ends the law.'
  },
  {
    id: 'gaze',
    tut: 1,
    now: 1,
    t: 'Look away',
    when: () => gazer(),
    d: 'You face the way you last stepped or struck. When the Bone Warden\'s <b>eyes flare up</b>, step so that you face <b>away</b> from him before they strike.'
  },
  {
    id: 'weak',
    tut: 1,
    now: 1,
    t: 'Weak spots',
    when: () => RUN.mons.some(m => !m.dead && m.awake && m.ws != null && isMini(m) && vis[I(m.x, m.y)]),
    d: 'Strike from the <b>gold tile</b>: from any other side you deal half damage. Only hits on the glowing side fill the bar under its health and can stun. Fill it to <b>stagger</b> your foe: it is stunned and open from every side.'
  },
  {
    id: 'sneak',
    tut: 1,
    t: 'Sneak attacks',
    when: () => RUN.mons.some(m => !m.dead && asleep(m) && vis[I(m.x, m.y)] && man(m, P) <= 7),
    d: 'This one is <b>asleep</b>. Your first hit on a sleeper deals <b>1.5x damage</b>; the Rogue always crits. Steps close by wake it, so wait a turn or two when its <b>z</b> turns yellow or orange.'
  },
  {
    id: 'ripo',
    tut: 1,
    t: 'Riposte',
    when: () => (P.guard || 0) >= guardCap(),
    d: 'Your blue <b>Riposte</b> bar is full: your next hit deals 20 extra damage. Half the damage you block or dodge fills it.'
  },
  {
    id: 'spear',
    t: 'Get your spear back',
    when: () => spearOut(),
    d: 'Your spear stays where it landed, and your hits are <b>a third weaker</b> until you have it. Only then does the throw recharge. Walk over it, or use the ability again to send your <b>companion</b>: it stops fighting until it has brought the spear to you.'
  },
  {
    id: 'level',
    tut: 1,
    t: 'Levels',
    when: () => P.lvl > 1,
    d: 'Each level brings a small upgrade, and <b>every fourth level a big perk</b>.'
  },
  {
    id: 'shop',
    tut: 1,
    t: 'Merchants',
    when: () => inSight('merchant'),
    d: 'Walk into the merchant to trade. Besides a <b>relic</b> and supplies she sells <b>training</b>: choose 1 of 3 small upgrades. Each one costs more than the last.'
  },
  {
    id: 'case',
    t: 'The locked case',
    when: () => ((inSight('merchant') || {}).cs || []).length,
    d: 'From floor 5 merchants have a <b>locked case</b> with five relics: two common, two rare, one legendary. You pay once and get <b>one of them at random</b>. The better it is, the smaller the chance, but luck helps.'
  },
  {
    id: 'luck',
    t: 'Altar of fortune',
    when: () => inSight('shrine'),
    d: 'Offer gold here for <b>luck</b>. Luck raises your critical and dodge chance, helps you spot traps, and gets you rarer relics and better odds at anvils. There is no limit, but each point helps a little less than the one before.'
  },
  {
    id: 'curse',
    t: 'Cursed relics',
    when: () => inSight('peddler'),
    d: 'The hooded peddler sells <b>cursed relics</b>: strong, with a real price, and they never come off. Pay in gold or in max health. Read both halves before you buy.'
  },
  {
    id: 'lair',
    t: 'A guardian below',
    when: () => RUN.lair,
    d: 'The stairs on this floor lead to a <b>guardian</b>, and there is no way back up. Explore and heal first. Beat it for a choice of three relics.'
  },
  {
    id: 'thrall',
    t: 'Your undead',
    when: () => P.cls === 'necro' && (RUN.allies || []).some(a => !a.dead && !a.pet),
    d: 'A thrall rises <b>only once</b>: when it falls it is gone for good. Corpses you can raise glow green.'
  }
];
let tipNow = null;
function tipHide() {
  tipNow = null;
  if (!tutOn()) $('#coach').hidden = true;
}
function tipsSet(v) {
  META.tipsOff = v === 'off' ? 1 : 0;
  if (v === 'on') {
    META.tips = {};
    // On by hand means all of them, those of the tutorial too.
    META.tut115 = 0;
  }
  saveMeta();
  tipHide();
}
// Called whenever the screen is drawn anew after a move (renderUI).
function tipCheck() {
  if (!RUN || !P || !META || tutOn()) return;
  const on = RUN.active && !P.dead && RUN.mode === 'normal';
  // The card goes by itself once you have clearly moved on.
  if (
    tipNow &&
    (!on || tipNow.run !== RUN || (RUN.turn - tipNow.turn > 25 && performance.now() - tipNow.at > 12000))
  )
    tipHide();
  if (!on || modal || aim || META.tipsOff) return;
  const q = TIPS.find(
    q => !META.tips[q.id] && !(q.tut && META.tut115) && (!tipNow || (q.now && !tipNow.now)) && q.when()
  );
  if (!q) return;
  META.tips[q.id] = 1;
  saveMeta();
  cancelWalk();
  tipNow = { run: RUN, turn: RUN.turn, at: performance.now(), now: q.now };
  const el = $('#coach');
  el.innerHTML = `<div class="ch"><b>${q.t}</b><span>Tip</span></div><p>${q.d}</p><div class="cb"><button type="button" class="ghost" data-tipsoff>No more tips</button><button type="button" data-tipok>Got it</button></div>`;
  fixNums(el);
  el.hidden = false;
  el.classList.remove('pop');
  void el.offsetWidth;
  el.classList.add('pop');
}
