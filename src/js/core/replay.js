/* ---------- run recording ---------- */
// Every run has a seed and records what the player does, so an exported run can be played again move
// by move (tools/replay.js). How it works:
// - RUN.rp holds the seed, the random state (s), the profile the run began with (meta) and the moves
//   (o). It is saved with the run, so a run continued later still exports whole.
// - rpDeep is above 0 while a player action resolves, and only then does R() draw from the run's own
//   sequence. Anything that is only looks, or that runs outside an action, uses RC().
// - The functions listed at the bottom are the player's actions. The outermost call is written down;
//   calls they make to each other are not. A new action or window button that changes the run must be
//   a function in that list, or replays drift from the run.
const BUILDID = '@build';
const RP_CHK = 20;
function rpNew(seed) {
  const s = (seed == null ? RC() * 4294967296 : seed) >>> 0;
  return { v: 1, ver: GAMEVER, b: BUILDID, seed: s, s, n: 0, o: '', meta: JSON.parse(JSON.stringify(META)) };
}
const rpOn = () => !!(RUN && RUN.active && RUN.rp);
const RP_DIR = { '0,-1': 'U', '1,0': 'R', '0,1': 'D', '-1,0': 'L' };
// One move: U R D L to step or strike, '.' to wait, <name:arg,arg> for the rest.
function rpAdd(name, args) {
  const r = RUN.rp;
  // A checkpoint now and then, so a replay that drifts says where.
  if (r.n++ % RP_CHK === 0) r.o += `<chk:${RUN.turn},${P.hp},${r.s}>`;
  if (name === 'act') r.o += RP_DIR[args.join()] || '';
  else if (name === 'waitOrDescend') r.o += '.';
  else {
    if (aim && /^use/.test(name)) r.o += `<aim:${aim.cur}>`;
    r.o += `<${name}${args.length ? ':' + args.join() : ''}>`;
  }
}
// The game went back to the last save (page reloaded, or back from the tutorial).
const rpLoad = () => rpOn() && (RUN.rp.o += `<load:${BUILDID}>`);
function rpDeeply(f) {
  return function (...a) {
    rpDeep++;
    try {
      return f.apply(this, a);
    } finally {
      rpDeep--;
    }
  };
}
function rpAction(name, f) {
  const g = rpDeeply(f);
  return function (...a) {
    if (!rpDeep && rpOn()) rpAdd(name, a);
    return g.apply(this, a);
  };
}
function rpDoc(end) {
  const r = RUN.rp;
  return {
    game: 'lantern-deep-run',
    v: r.v,
    ver: r.ver,
    build: r.b,
    seed: r.seed,
    cls: P.cls,
    mode: RUN.mode,
    heat: RUN.heat,
    end: Object.assign(
      { floor: RUN.floor, wave: RUN.wave, turn: RUN.turn, hp: P.hp, lvl: P.lvl, kills: RUN.kills, s: r.s },
      end
    ),
    meta: r.meta,
    moves: r.o
  };
}
// The run to export: the one under way, else the last one that ended.
const rpGet = () => (rpOn() ? rpDoc({ kind: 'playing' }) : LS.get('ld_replay'));
function rpExport() {
  const d = rpGet();
  if (!d) return;
  const a = document.createElement('a'),
    url = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' }));
  a.href = url;
  a.download = `lantern-deep-${d.cls}-${d.mode === 'arena' ? 'wave' + d.end.wave : 'floor' + d.end.floor}-${d.seed}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

act = rpAction('act', act);
waitOrDescend = rpAction('waitOrDescend', waitOrDescend);
useSlot = rpAction('useSlot', useSlot);
usePack = rpAction('usePack', usePack);
moveBelt = rpAction('moveBelt', moveBelt);
useAbility = rpAction('useAbility', useAbility);
confirmAim = rpAction('confirmAim', confirmAim);
cancelAim = rpAction('cancelAim', cancelAim);
closeModal = rpAction('closeModal', closeModal);
pickRelic = rpAction('pickRelic', pickRelic);
pickFree = rpAction('pickFree', pickFree);
pickKin = rpAction('pickKin', pickKin);
pickGear = rpAction('pickGear', pickGear);
pickPerk = rpAction('pickPerk', pickPerk);
rerollPerks = rpAction('rerollPerks', rerollPerks);
pickSub = rpAction('pickSub', pickSub);
forgeStrike = rpAction('forgeStrike', forgeStrike);
forgeStop = rpAction('forgeStop', forgeStop);
buy = rpAction('buy', buy);
buyRelic = rpAction('buyRelic', buyRelic);
buyTraining = rpAction('buyTraining', buyTraining);
buyCase = rpAction('buyCase', buyCase);
buyCursed = rpAction('buyCursed', buyCursed);
restock = rpAction('restock', restock);
gamble = rpAction('gamble', gamble);
offerShrine = rpAction('offerShrine', offerShrine);
acceptAltar = rpAction('acceptAltar', acceptAltar);
openLiar = rpAction('openLiar', openLiar);
doSwap = rpAction('doSwap', doSwap);
claimWin = rpAction('claimWin', claimWin);
enterHell = rpAction('enterHell', enterHell);
dragDown = rpAction('dragDown', dragDown);
takeOffer = rpAction('takeOffer', takeOffer);
endRun = rpAction('endRun', endRun);
devUnlockAll = rpAction('devUnlockAll', devUnlockAll);
// What a reload goes back to depends on when the run was last saved.
saveRun = rpAction('saveRun', saveRun);
// Not moves of the run, but they roll its dice.
newRun = rpDeeply(newRun);
endTutorial = rpDeeply(endTutorial);
