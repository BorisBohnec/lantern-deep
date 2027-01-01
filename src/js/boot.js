/* ---------- boot ---------- */
function boot() {
  META = fixMeta(LS.get('ld_meta'));
  const r = LS.get('ld_run');
  let oldRun = false;
  if (r && r.active) {
    if (r.v === 2 || r.v === 3) {
      try {
        loadRun(r);
      } catch (e) {
        RUN = null;
        P = null;
      }
    } else oldRun = true;
  }
  let inCamp = false,
    fresh = false;
  if (!RUN || !RUN.active) {
    if (META.tut === 0 && !META.stats.runs && !META.tutDone) {
      newRun(META.cls, 'tutorial');
      fresh = true;
    } else {
      // No run under way: start in camp, over a fresh floor that has not begun (RUN.active 0).
      newRun(META.cls);
      RUN.active = 0;
      saveRun();
      inCamp = true;
    }
  }
  if (oldRun) log('Your old run could not carry over, but your heroes and unlocks did.', 'gold');
  if (matchMedia('(max-width:860px) and (pointer:coarse),(max-width:600px)').matches)
    $('#tip').innerHTML =
      'Use the <b>pad</b> to move; hold an arrow to keep walking. Your two abilities sit beside it; aimed ones let you tap a target. Walk into a monster to attack it. Tap the map to walk there or to see what something is. <b>Details</b> shows your stats, relics and perks.';
  renderUI();
  if (RUN.active && RUN.pendingWin && lastFight() && !TESTMODE) {
    // Closed during the King's last scene: it starts again once the graphics card is ready.
    modal = 'finale';
    liveReady.then(() => {
      modal = null;
      resumePending();
    });
  } else resumePending();
  if (inCamp) {
    // A new version opens camp on its patch notes.
    campTab = META.seenVer !== GAMEVER ? 'notes' : 'heroes';
    META.seenVer = GAMEVER;
    saveMeta();
    openCamp();
  } else if (tutOn()) tutDraw(true);
  else if (META.seenVer !== GAMEVER && !modal) {
    META.seenVer = GAMEVER;
    saveMeta();
    openNotes(true);
  }
  // The very first start opens with the story.
  if (fresh && !TESTMODE) introShow();
  requestAnimationFrame(frame);
}
boot = rpDeeply(boot);

// Test hook, only with #ldtest in the address: the dev repo's bot and mechanics tests drive the game through this.
if (TESTMODE)
  window.__LD = {
    S: () => ({ RUN, P, META, modal, tiles, seen, vis, fstyle }),
    act,
    waitOrDescend,
    pathTo,
    useAbility,
    aim: () => aim,
    confirmAim,
    cancelAim,
    spawnWave,
    usePack,
    pickPerk,
    pickRelic,
    closeModal,
    newRun,
    enterFloor,
    endTurn,
    openCamp,
    gainRelic,
    openAltar,
    openShop,
    geo: () => ({ TS, OX, OY }),
    walkToT: walkTo,
    goT: () => go,
    gainXP,
    addFloatT: addFloat,
    specialTurnT: specialTurn,
    pushObjT: pushObj,
    buyT: buy,
    canBuyT: canBuy,
    priceT: price,
    SHOPT: () => SHOP,
    makePetT: makePet,
    damageMonT: damageMon,
    hidPT: () => hidP(),
    tallyAddT: tallyAdd,
    grantT: grant,
    offerRelicsT: offerRelics,
    RELICST: () => RELICS,
    abilsT: () => pAbs().map(id => ABIL[id]),
    walkMsT: () => [STEP_MS, STEP_MS],
    rageLookT: () => rageLook(),
    toxMaxT: () => toxMax(),
    reloadRunT: () => loadRun(LS.get('ld_run')),
    allFreeT: () => allFree(),
    forgeOddsT: () => FORGE_ODDS,
    miniPatT: () => MINI_PAT,
    restockCostT: () => restockCost(),
    cursedPriceT: () => cursedPrice(),
    relicPriceT: id => relicPrice(id),
    abilCdT: a => abilCd(a),
    forgeOddsK: k => forgeOdds(k),
    miniCycT: () => MINI_CYCLE,
    monT: () => MON,
    luckT: () => luckN(),
    potCapT: () => potCap(),
    bigLvT: l => bigLv(l),
    gambleOddsT: () => gambleOdds(),
    forgeObjT: () => forgeObj,
    campSumT: () => campSummary,
    fullDT: o => fullD(o),
    abT: id => ABIL[id],
    isBlockT: o => isBlock(o),
    FEATST: () => FEATS,
    relNT: relN,
    guardCapT: () => guardCap(),
    statT: () => ({
      atk: atkP(),
      def: defP(),
      crit: critP(),
      dodge: dodgeP(),
      vis: visP(),
      flask: flaskHeal(),
      mhp: P.mhp
    }),
    beltAddT: beltAdd,
    useSlotT: useSlot,
    doSwapT: doSwap,
    moveBeltT: moveBelt,
    hurtAllyT: hurtAlly,
    itemNameT: itemName,
    losT: los,
    flowT: flow,
    computeFOVT: computeFOV,
    specialTurn,
    makeElite,
    addMon,
    killMon,
    ABILT: () => ABIL,
    SUBST: () => SUBS,
    PERKST: () => PERKS,
    fx: fxClear,
    fxT: () => ({ FX, stops: vStops, cur: fxCur, now: now(), reduced, cam: [camX, camY], fast: vFast }),
    snd: () => ({
      log: sfxLog,
      last: sfxLast,
      vol: VOL,
      on: !!AC,
      state: AC && AC.state,
      sfx,
      names: Object.keys(SND),
      ends: sfxEnds,
      voice: MVOICE,
      mons: Object.keys(MON).map(k => [k, !!MON[k].boss])
    }),
    relic: id => gainRelic(id)
  };

// The desktop wrapper (Neutralino) loads its saved files before the game starts.
if (window.__ldDeskReady) window.__ldDeskReady.then(boot);
else boot();
