/* ---------- input ---------- */
const KEYS = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  w: [0, -1],
  s: [0, 1],
  a: [-1, 0],
  d: [1, 0],
  k: [0, -1],
  j: [0, 1],
  h: [-1, 0],
  l: [1, 0]
};
const WAIT = [0, 0];
// The direction each key that is down stands for, by physical key.
const keyDown = {};
window.addEventListener('keyup', e => {
  const d = keyDown[e.code];
  delete keyDown[e.code];
  // Another key for the same direction may still be down.
  if (d && !Object.values(keyDown).includes(d)) releaseDir(d);
});
window.addEventListener('blur', () => {
  for (const k in keyDown) delete keyDown[k];
  cancelWalk();
});
// A step still waiting for the one before it goes first when another key is pressed.
function flushStep() {
  if (!go || !go.fresh) return;
  paceAt = 0;
  shy = null;
  go.held = [];
  goSoon();
}
const CLOSES = 'swap peddler shop help notes tablet altar shrine hero forge settings log camp'.split(' ');
const canClose = () => CLOSES.includes(modal) && (modal !== 'camp' || !!(RUN && RUN.active));
window.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (aim && !modal) {
    if (key === 'Escape' || key === 'Backspace') {
      e.preventDefault();
      cancelAim();
      toast('Cancelled.');
      return;
    }
    if (KEYS[key]) {
      e.preventDefault();
      aimMove(KEYS[key][0], KEYS[key][1]);
      return;
    }
    if (key === 'Tab') {
      e.preventDefault();
      const fo = aim.valid.filter(i => monAt(i % MW, (i - (i % MW)) / MW)),
        list = fo.length ? fo : aim.valid,
        k = list.indexOf(aim.cur);
      aim.cur = list[(k + 1) % list.length];
      showAimBar();
      return;
    }
    if (key >= '1' && key <= '4') {
      e.preventDefault();
      if (aim.item && key === aim.key) {
        confirmAim(aim.cur);
        return;
      }
      cancelAim();
      useSlot(+key - 1);
      return;
    }
    if (key === 'Enter' || key === ' ') {
      e.preventDefault();
      confirmAim(aim.cur);
      return;
    }
    if (key === 'q' || key === 'f') {
      e.preventDefault();
      useAbility(0);
      return;
    }
    if (key === 'e' || key === 'r') {
      e.preventDefault();
      useAbility(1);
      return;
    }
    return;
  }
  if (modal) {
    if (armed()) {
      if (key !== 'Tab') e.preventDefault();
      return;
    }
    const typing = document.activeElement && document.activeElement.tagName === 'INPUT';
    // Esc or C closes any window that is not a choice you owe; ? also closes Help. Holding the key that
    // opened a window must not close it again.
    if (
      key === 'Escape' ||
      (!typing && (key === 'c' || (modal === 'help' && (key === '?' || key === '/'))))
    ) {
      e.preventDefault();
      if (e.repeat) return;
      if (canClose()) shutModal();
      else if (key === 'Escape' && modal === 'camp') setFull(false);
    } else if (
      modal === 'settings' &&
      key === 'Enter' &&
      document.activeElement &&
      document.activeElement.id === 'devCode'
    ) {
      e.preventDefault();
      applyDevCode();
    } else if (modal === 'perk' && /^[1-4]$/.test(key)) {
      e.preventDefault();
      pickPerk(+key - 1);
    } else if (modal === 'kin' && /^[1-5]$/.test(key)) {
      e.preventDefault();
      pickKin(+key - 1);
    } else if (modal === 'relic' && /^[1-4]$/.test(key)) {
      e.preventDefault();
      pickRelic(+key - 1);
    } else if (modal === 'free' && /^[1-5]$/.test(key)) {
      e.preventDefault();
      pickFree(+key - 1);
    } else if (modal === 'sub' && /^[1-2]$/.test(key)) {
      e.preventDefault();
      pickSub(+key - 1);
    }
    return;
  }
  // Held keys walk at the game's own pace (player/walk.js), never at the keyboard's repeat rate.
  if (KEYS[key]) {
    e.preventDefault();
    if (e.repeat) return;
    keyDown[e.code] = KEYS[key];
    pressDir(KEYS[key]);
    return;
  }
  if (key === ' ' || key === 'Enter' || key === '.' || key === '>') {
    if (document.activeElement && document.activeElement.tagName === 'BUTTON' && key !== ' ' && key !== '.')
      return;
    e.preventDefault();
    if (e.repeat) return;
    keyDown[e.code] = WAIT;
    pressDir(WAIT);
    return;
  }
  if (e.repeat && !/^[-+=_]$/.test(key)) return;
  flushStep();
  if (key === 'q' || key === 'f') {
    e.preventDefault();
    useAbility(0);
    return;
  }
  if (key === 'e' || key === 'r') {
    e.preventDefault();
    useAbility(1);
    return;
  }
  if (/^[1-4]$/.test(key)) {
    e.preventDefault();
    useSlot(+key - 1);
    return;
  }
  // In fullscreen the game gets Esc where the browser allows it (setFull): with nothing open, it leaves.
  if (key === 'Escape' && isFull()) {
    e.preventDefault();
    setFull(false);
    return;
  }
  if (key === '?' || key === '/') {
    e.preventDefault();
    openHelp();
    return;
  }
  if (key === 'c') {
    e.preventDefault();
    cancelWalk();
    openCamp();
    return;
  }
  if (key === '+' || key === '=') {
    e.preventDefault();
    setZoom(zoom + 1);
    return;
  }
  if (key === '-' || key === '_') {
    e.preventDefault();
    setZoom(zoom - 1);
  }
});
function tileAt(e) {
  const r = stage.getBoundingClientRect();
  return { x: Math.floor((e.clientX - r.left - OX) / TS), y: Math.floor((e.clientY - r.top - OY) / TS) };
}
let tapT = 0;
const coarse = matchMedia('(pointer:coarse)');
// The tile under the mouse once the view has settled on the hero, so walking on does not shift it.
function mouseTile() {
  const r = stage.getBoundingClientRect(),
    [ox, oy] = viewAt(P.x, P.y, stage.clientWidth, stage.clientHeight);
  return {
    x: Math.floor((mouse.x - r.left - ox) / TS),
    y: Math.floor((mouse.y - r.top - oy) / TS)
  };
}
// The mouse walks on the press, like a key. Let go soon and it walks all the way there; keep holding
// and it follows the cursor until you let go.
const HOLD_MS = 260;
let clickDone = false;
stage.addEventListener('pointerdown', e => {
  clickDone = false;
  if (e.pointerType !== 'mouse' || e.button !== 0 || !canWalk()) return;
  if (e.target.closest('#zoom')) return;
  const t = tileAt(e);
  if (!inb(t.x, t.y) || (t.x === P.x && t.y === P.y)) return;
  clickDone = true;
  const c = cuts;
  walkTo(t.x, t.y);
  if (cuts !== c || !canWalk()) return;
  const h = (mouse = { x: e.clientX, y: e.clientY, moved: 0 });
  setTimeout(() => {
    if (mouse !== h || !canWalk()) return;
    const foe = monAt(t.x, t.y);
    if (!go) {
      newGo({ t, foe: foe && vis[I(t.x, t.y)] ? foe : null });
      mouse = h;
    }
    go.follow = 1;
    h.on = 1;
    goSoon();
  }, HOLD_MS);
});
['pointerup', 'pointercancel'].forEach(ev =>
  window.addEventListener(ev, e => {
    if (e.pointerType !== 'mouse' || !mouse) return;
    if (mouse.on) cancelWalk();
    else mouse = null;
  })
);
stage.addEventListener('click', e => {
  if (clickDone) {
    clickDone = false;
    return;
  }
  if (!RUN || !RUN.active || modal || P.dead) return;
  const { x, y } = tileAt(e);
  if (!inb(x, y)) return;
  if (aim) {
    confirmAim(I(x, y));
    return;
  }
  if (coarse.matches) {
    hoverT = { x, y };
    showHover();
    clearTimeout(tapT);
    tapT = setTimeout(() => {
      hoverT = null;
      showHover();
    }, 2600);
  }
  if (x === P.x && y === P.y) tapDir(WAIT);
  else walkTo(x, y);
});
// Standing still, the hero looks to the mouse as you move it; walking and striking turn them as always. now: a
// right click, which turns at once.
let lookX = 0,
  lookY = 0;
function lookToMouse(e, now) {
  if (e.pointerType === 'touch' || coarse.matches || !canWalk() || mouse) return;
  const r = stage.getBoundingClientRect(),
    dx = (e.clientX - r.left - OX) / TS - P._dx - 0.5,
    dy = (e.clientY - r.top - OY) / TS - P._dy - 0.5;
  if (!now) {
    // Not while walking, not for a nudge of the mouse, and not with it on the hero.
    if (go || performance.now() < paceAt + 120) {
      lookX = e.clientX;
      lookY = e.clientY;
      return;
    }
    if (Math.hypot(e.clientX - lookX, e.clientY - lookY) < 8 || Math.hypot(dx, dy) < 0.8) return;
  }
  lookX = e.clientX;
  lookY = e.clientY;
  const k = sideOf(dx, dy),
    big = Math.max(Math.abs(dx), Math.abs(dy)),
    small = Math.min(Math.abs(dx), Math.abs(dy));
  // Near a diagonal the side stays as it is, so the hero does not flicker between two.
  if (k !== fdOf(P) && (now || big > small * 1.15 || ahead(P, { x: P.x + dx, y: P.y + dy })[0] <= 0)) turnTo(...SIDES[k]);
  // The picture follows in eight steps.
  if (Math.abs(((FD_RING[fdOf(P)] - ring8(dx, dy) + 12) & 7) - 4) <= 1) P._look = ring8(dx, dy);
}
stage.addEventListener('mousemove', e => {
  lookToMouse(e);
  if (mouse && (mouse.x !== e.clientX || mouse.y !== e.clientY)) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.moved = 1;
  }
  const t = tileAt(e);
  hoverT = inb(t.x, t.y) ? t : null;
  if (aim && hoverT && aim.valid.indexOf(I(t.x, t.y)) >= 0 && aim.cur !== I(t.x, t.y)) {
    aim.cur = I(t.x, t.y);
    showAimBar();
  }
  showHover();
});
stage.addEventListener('contextmenu', e => {
  e.preventDefault();
  if (aim) {
    cancelAim();
    return;
  }
  if (canWalk()) {
    cancelWalk();
    lookToMouse(e, true);
  }
});
stage.addEventListener('mouseleave', () => {
  hoverT = null;
  showHover();
});
$('#pad').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.d) tapDir(b.dataset.d.split(',').map(Number));
  else if ('wait' in b.dataset) tapDir(WAIT);
  else if ('ab' in b.dataset) useAbility(0);
});
$('#aimbar').addEventListener('click', e => {
  e.stopPropagation();
  if (e.target.closest('#aimx')) {
    cancelAim();
    toast('Cancelled.');
  } else if (e.target.closest('#aimgo') && aim) confirmAim(aim.cur);
});
['pointerdown', 'mousedown', 'touchstart'].forEach(ev =>
  $('#aimbar').addEventListener(ev, e => e.stopPropagation(), { passive: true })
);
const mctl = $('#mctl');
let padDir = null;
const padUp = () => {
  if (padDir) releaseDir(padDir);
  padDir = null;
};
mctl.addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-md]');
  if (!b) return;
  e.preventDefault();
  padUp();
  padDir = b.dataset.md.split(',').map(Number);
  pressDir(padDir);
  try {
    b.setPointerCapture(e.pointerId);
  } catch (err) {}
});
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => mctl.addEventListener(ev, padUp));
mctl.addEventListener('contextmenu', e => e.preventDefault());
mctl.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || b.dataset.md) return;
  if ('mwait' in b.dataset) {
    tapDir(WAIT);
    return;
  }
  flushStep();
  if (b.id === 'mab0') useAbility(0);
  else if (b.id === 'mab1') useAbility(1);
  else if (b.classList.contains('slot')) useSlot(+b.dataset.i);
});
$('#mhud').addEventListener('click', e => {
  if (!modal && (e.target.closest('#mhero') || e.target.closest('[data-hero]'))) openHero();
});
$('#coach').addEventListener('click', e => {
  e.stopPropagation();
  const b = e.target.closest('button');
  if (!b) return;
  if ('tutskip' in b.dataset) {
    endTutorial(false);
  } else if ('tutback' in b.dataset) {
    if (META.tut > 0) tutGo(META.tut - 1);
  } else if ('tutnext' in b.dataset) tutGo(META.tut + 1);
  b.blur();
});
['pointerdown', 'mousedown', 'touchstart', 'wheel'].forEach(ev =>
  $('#coach').addEventListener(ev, e => e.stopPropagation(), { passive: true })
);
$('#zoom').addEventListener('click', e => {
  e.stopPropagation();
  const b = e.target.closest('button');
  if (b) setZoom(zoom + +b.dataset.z);
});
stage.addEventListener(
  'wheel',
  e => {
    if (modal) return;
    e.preventDefault();
    setZoom(zoom + (e.deltaY < 0 ? 1 : -1));
  },
  { passive: false }
);
$('#campBtn').addEventListener('click', () => {
  if (!modal) {
    cancelWalk();
    openCamp();
  }
});
$('#helpBtn').addEventListener('click', () => {
  if (!modal) openHelp();
});
$('#fullBtn').addEventListener('click', e => {
  setFull(!isFull());
  e.currentTarget.blur();
});
$('#setBtn').addEventListener('click', () => {
  if (!modal) openSettings();
});
$('#logbox').addEventListener('click', () => openLog());
$('#mlog').addEventListener('click', () => openLog());
// Touch: a long press on anything with a tooltip shows it, instead of pressing it.
{
  let lpT = 0,
    lpOn = false;
  const box = $('#ltip');
  const hide = () => {
    box.hidden = true;
  };
  document.addEventListener(
    'touchstart',
    e => {
      const el = e.target.closest && e.target.closest('[title],[data-n]');
      clearTimeout(lpT);
      if (!el || !(el.title || el.dataset.n)) return;
      lpT = setTimeout(() => {
        const r = el.getBoundingClientRect();
        box.textContent = el.dataset.n ? `${el.dataset.n}: ${el.dataset.t}` : el.title;
        box.hidden = false;
        const bw = box.offsetWidth,
          bh = box.offsetHeight;
        box.style.left = Math.max(6, Math.min(innerWidth - bw - 6, r.left + r.width / 2 - bw / 2)) + 'px';
        box.style.top = (r.top - bh - 8 > 6 ? r.top - bh - 8 : r.bottom + 8) + 'px';
        lpOn = true;
      }, 450);
    },
    { passive: true }
  );
  document.addEventListener('touchmove', () => clearTimeout(lpT), { passive: true });
  document.addEventListener(
    'touchend',
    e => {
      clearTimeout(lpT);
      if (lpOn) {
        lpOn = false;
        e.preventDefault();
        setTimeout(hide, 1800);
      }
    },
    { passive: false }
  );
  document.addEventListener('touchstart', e => !box.hidden && !lpOn && e.target !== box && hide(), {
    passive: true
  });
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && RUN && RUN.active && (RUN.turn > 0 || RUN.floor > 1)) {
    saveRun();
  }
});
