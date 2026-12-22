const MOB = () => matchMedia('(max-width:860px) and (pointer:coarse),(max-width:600px)').matches;
const TUT = [
  {
    id: 'move',
    t: 'Moving',
    need: 3,
    d: 'Use the <b>arrow keys</b> or <b>WASD</b> to walk. You can also click a tile to walk there, or hold the mouse button to keep walking.',
    m: 'Use the <b>arrow pad</b> to walk; hold an arrow to keep going. You can also tap a tile to walk there.'
  },
  {
    id: 'zoom',
    t: 'Zooming',
    d: 'Scroll the <b>mouse wheel</b>, or press <b>+</b> and <b>&minus;</b>, to zoom the map in and out. The buttons in the top corner do the same.',
    m: 'Use the <b>+</b> and <b>&minus;</b> buttons in the top corner of the map to zoom in and out.'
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
    id: 'stairs',
    t: 'Going deeper',
    d: 'Find the stairs, stand on them and press <b>Space</b> to go down. Ten floors lead to the Hollow King. Good luck.',
    m: 'Find the stairs, stand on them and tap <b>Wait</b> to go down. Ten floors lead to the Hollow King. Good luck.'
  }
];
let tutCount = 0;
function tutOn() {
  return META && META.tut >= 0 && META.tut < TUT.length && RUN && RUN.active && RUN.mode === 'tutorial';
}
function tutDraw(pop) {
  const el = $('#coach');
  if (!el) return;
  if (!tutOn()) {
    el.hidden = true;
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
  tutDraw(true);
}
function tutEv(ev) {
  if (!tutOn()) return;
  const st = TUT[META.tut];
  if (ev === 'floor') {
    META.tut = -1;
    saveMeta();
    $('#coach').hidden = true;
    log('Tutorial finished. You can replay it from Help.', 'info');
    return;
  }
  if (st.id === 'move' && ev === 'move') {
    if (++tutCount >= st.need) tutGo(META.tut + 1);
  } else if (st.id === 'zoom' && ev === 'zoom') tutGo(META.tut + 1);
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
  if (done) META.tutDone = 1;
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
