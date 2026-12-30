/* ---------- the throne scene's demo only (window.THRONEDEMO): straight to the King, with buttons ---------- */
if (window.THRONEDEMO) {
  const HEROES = Object.keys(CLASSES);
  let hero = 'knight',
    free = 6;
  const king = () => RUN.mons.find(m => m.t === 'king' && !m.dead);
  // In front of the King, about as strong as a hero is by then, with this many heroes free.
  const start = scene => {
    if (throne) return;
    if (modal) closeModal();
    const others = HEROES.filter(k => k !== hero);
    META.unlocked = Object.fromEntries([hero, ...others.slice(0, free)].map(k => [k, 1]));
    newRun(hero);
    modal = null;
    $('#modal').hidden = true;
    P.mhp += 56;
    P.hp = P.mhp;
    P.atk += 8;
    P.def += 4;
    RUN.pack.potion = 6;
    enterFloor(10);
    modal = null;
    $('#modal').hidden = true;
    const k = king();
    P.x = k.x;
    P.y = k.y + 6;
    P._dx = P._dy = P._mv = undefined;
    k.awake = 1;
    k.st = 'hunt';
    faceDir(k, 0, 1);
    RUN.throne = 1;
    computeFOV();
    flow();
    saveRun();
    renderUI();
    if (free && camera) manArt(kingLook());
    if (scene) throneShow();
  };
  const bar = document.createElement('div');
  bar.id = 'thronebar';
  bar.innerHTML = `<span>Heroes freed</span>${[0, 1, 2, 3, 4, 5, 6].map(n => `<button data-n="${n}">${n}</button>`).join('')}<button data-hero></button><button data-play>Play scene</button><button data-man>Show the glitch</button>`;
  const show = () => {
    for (const b of bar.querySelectorAll('[data-n]')) b.classList.toggle('on', +b.dataset.n === free);
    bar.querySelector('[data-hero]').textContent = 'Hero: ' + CLASSES[hero].n;
  };
  bar.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || throne) return;
    b.blur();
    if (b.dataset.n) {
      free = +b.dataset.n;
      start(1);
    } else if ('hero' in b.dataset) {
      hero = HEROES[(HEROES.indexOf(hero) + 1) % HEROES.length];
      start(0);
    } else if ('play' in b.dataset) king() && !modal ? throneShow() : start(1);
    else {
      if (!king()) start(0);
      if (!free) log('With no hero freed he is only bones, so there is nothing to see yet.', 'info');
      else manShow(king());
    }
    show();
  });
  show();
  document.body.append(bar);
  liveReady.then(() => setTimeout(() => start(1), 300));
}
