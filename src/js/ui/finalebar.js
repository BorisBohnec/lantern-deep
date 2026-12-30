/* ---------- the demo of the last fight only (window.FINALEDEMO): the King at the end of his strength, then the scene ---------- */
if (window.FINALEDEMO) {
  const HEROES = Object.keys(CLASSES),
    bar = document.createElement('div'),
    card = document.createElement('div');
  let hero = 'knight';
  const fight = scene => {
    if (finale) return;
    card.hidden = true;
    if (modal) closeModal();
    META.unlocked = Object.fromEntries(HEROES.map(k => [k, 1]));
    newRun(hero);
    P.mhp += 56;
    P.hp = P.mhp;
    P.atk += 8;
    P.def += 4;
    RUN.pack.potion = 6;
    enterFloor(10);
    modal = null;
    $('#modal').hidden = true;
    const k = RUN.mons.find(m => m.t === 'king');
    P.x = k.x;
    P.y = k.y + 4;
    P._dx = P._dy = P._mv = undefined;
    // So tired he can barely lift his weapon.
    k.hp = Math.round(k.mhp * 0.22);
    k.atk = Math.round(k.atk * 0.6);
    k.called = k.enraged = 1;
    k.awake = 1;
    k.st = 'hunt';
    faceDir(k, 0, 1);
    RUN.throne = 1;
    RUN.lastKing = 1;
    if (camera) manArt(6);
    computeFOV();
    flow();
    renderUI();
    if (scene) lastKingFalls();
  };
  window.lastKingFalls = () => finaleShow(over);
  const over = what => {
    card.innerHTML = `<div><h2>${what === 'attack' ? 'Hell' : 'No picture'}</h2><p>${what === 'attack' ? 'The demo ends here. In the game, your fight with Satan starts now.' : 'This browser could not draw the scene.'}</p><button type="button" data-again>See the scene again</button><button type="button" data-fight>Fight the King again</button></div>`;
    card.hidden = false;
  };
  card.id = 'finalecard';
  card.hidden = true;
  card.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) fight('again' in b.dataset);
  });
  // No key may reach the dungeon behind the card.
  addEventListener('keydown', e => { if (!card.hidden && !['Tab', 'Enter', ' '].includes(e.key)) e.stopImmediatePropagation(); }, true);
  bar.id = 'thronebar';
  const show = () => (bar.innerHTML = `<span>The last fight</span><button data-hero>Hero: ${CLASSES[hero].n}</button><button data-scene>Skip the fight</button><button data-fight>Restart</button>`);
  bar.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || finale) return;
    if ('hero' in b.dataset) hero = HEROES[(HEROES.indexOf(hero) + 1) % HEROES.length];
    fight('scene' in b.dataset);
    show();
  });
  show();
  document.body.append(bar, card);
  // If you fall, the fight simply starts over.
  setInterval(() => modal === 'defeat' && fight(), 500);
  liveReady.then(() => setTimeout(fight, 300));
}
