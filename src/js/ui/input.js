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
    if (
      key === 'Escape' &&
      (modal === 'swap' ||
        modal === 'peddler' ||
        modal === 'shop' ||
        modal === 'help' ||
        modal === 'notes' ||
        modal === 'tablet' ||
        modal === 'altar' ||
        modal === 'shrine' ||
        modal === 'hero' ||
        modal === 'forge' ||
        (modal === 'camp' && RUN && RUN.active))
    ) {
      e.preventDefault();
      closeModal();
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
  if (KEYS[key]) {
    e.preventDefault();
    cancelWalk();
    if (e.repeat && monAt(P.x + KEYS[key][0], P.y + KEYS[key][1])) return;
    act(...KEYS[key]);
    return;
  }
  if (key === ' ' || key === 'Enter' || key === '.' || key === '>') {
    if (document.activeElement && document.activeElement.tagName === 'BUTTON' && key !== ' ' && key !== '.')
      return;
    e.preventDefault();
    cancelWalk();
    waitOrDescend();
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
  if (/^[1-4]$/.test(key)) {
    e.preventDefault();
    useSlot(+key - 1);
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
let holdT = 0,
  holding = false,
  holdUsed = false,
  holdTgt = null,
  holdSeen = 0;
function stopHold() {
  clearTimeout(holdT);
  holdT = 0;
  holding = false;
  holdTgt = null;
}
function holdStep() {
  holdT = 0;
  if (!holding) return;
  if (!RUN || !RUN.active || modal || P.dead || aim) {
    stopHold();
    return;
  }
  const t = hoverT || holdTgt;
  if (t) holdTgt = t;
  if (t && !(t.x === P.x && t.y === P.y)) {
    const tm = monAt(t.x, t.y);
    let dir = null;
    if (man(t, P) === 1) dir = [t.x - P.x, t.y - P.y];
    else if (seen[I(t.x, t.y)]) {
      const pth = pathTo(t.x, t.y);
      if (pth && pth.length) dir = pth[0];
    }
    if (dir) {
      const m = monAt(P.x + dir[0], P.y + dir[1]);
      if (m && m !== tm) {
        stopHold();
        return;
      }
      const vc = visibleCount();
      act(dir[0], dir[1]);
      if (!RUN.active || P.dead) {
        stopHold();
        return;
      }
      if (!tm && visibleCount() > Math.max(vc, holdSeen) && RUN.mons.some(q => q.awake && vis[I(q.x, q.y)])) {
        holdSeen = visibleCount();
        holdT = setTimeout(holdStep, 420);
        return;
      }
      holdSeen = visibleCount();
    }
  }
  holdT = setTimeout(holdStep, holdMs());
}
stage.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse' || e.button !== 0 || !RUN || !RUN.active || modal || P.dead || aim) return;
  const t = tileAt(e);
  if (!inb(t.x, t.y)) return;
  stopHold();
  holdUsed = false;
  holdTgt = t;
  holdT = setTimeout(() => {
    holding = true;
    holdUsed = true;
    cancelWalk();
    holdSeen = visibleCount();
    holdStep();
  }, 230);
});
['pointerup', 'pointercancel'].forEach(ev =>
  window.addEventListener(ev, e => {
    if (e.pointerType === 'mouse') stopHold();
  })
);
window.addEventListener('blur', stopHold);
stage.addEventListener('click', e => {
  if (holdUsed) {
    holdUsed = false;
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
  cancelWalk();
  if (x === P.x && y === P.y) {
    waitOrDescend();
    return;
  }
  if (Math.abs(x - P.x) + Math.abs(y - P.y) === 1) {
    act(x - P.x, y - P.y);
    return;
  }
  if (!seen[I(x, y)]) return;
  const path = pathTo(x, y);
  if (path && path.length) startWalk(path);
});
stage.addEventListener('mousemove', e => {
  const t = tileAt(e);
  hoverT = inb(t.x, t.y) ? t : null;
  if (aim && hoverT && aim.valid.indexOf(I(t.x, t.y)) >= 0 && aim.cur !== I(t.x, t.y)) {
    aim.cur = I(t.x, t.y);
    showAimBar();
  }
  showHover();
});
stage.addEventListener('contextmenu', e => {
  if (aim) {
    e.preventDefault();
    cancelAim();
  }
});
stage.addEventListener('mouseleave', () => {
  hoverT = null;
  showHover();
});
$('#pad').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  cancelWalk();
  if (b.dataset.d) {
    const [dx, dy] = b.dataset.d.split(',').map(Number);
    act(dx, dy);
  } else if ('wait' in b.dataset) waitOrDescend();
  else if ('ab' in b.dataset) useAbility(0);
});
$('#pack').addEventListener('click', e => {
  const b = e.target.closest('.slot');
  if (b) useSlot(+b.dataset.i);
});
$('#ab0').addEventListener('click', () => useAbility(0));
$('#ab1').addEventListener('click', () => useAbility(1));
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
let rep = 0;
const stopRep = () => {
  clearTimeout(rep);
  rep = 0;
};
const mctl = $('#mctl');
mctl.addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-md]');
  if (!b) return;
  e.preventDefault();
  cancelWalk();
  stopRep();
  const [dx, dy] = b.dataset.md.split(',').map(Number);
  const step = first => {
    if (!RUN || modal) {
      stopRep();
      return;
    }
    if (!first && monAt(P.x + dx, P.y + dy)) {
      stopRep();
      return;
    }
    const vc = visibleCount(),
      hp = P.hp;
    if (!act(dx, dy)) {
      stopRep();
      return;
    }
    if (!RUN.active || visibleCount() > vc || P.hp < hp) {
      stopRep();
      return;
    }
    rep = setTimeout(() => step(false), first ? 340 : 150);
  };
  step(true);
  try {
    b.setPointerCapture(e.pointerId);
  } catch (err) {}
});
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => mctl.addEventListener(ev, stopRep));
mctl.addEventListener('contextmenu', e => e.preventDefault());
mctl.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || b.dataset.md) return;
  cancelWalk();
  if ('mwait' in b.dataset) waitOrDescend();
  else if (b.id === 'mab0') useAbility(0);
  else if (b.id === 'mab1') useAbility(1);
  else if (b.classList.contains('slot')) useSlot(+b.dataset.i);
});
$('#mhud').addEventListener('click', e => {
  if (!modal && (e.target.closest('#mhero') || e.target.closest('[data-hero]'))) openHero();
});
window.addEventListener('blur', stopRep);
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
      const el = e.target.closest && e.target.closest('[title]');
      clearTimeout(lpT);
      if (!el || !el.title) return;
      lpT = setTimeout(() => {
        const r = el.getBoundingClientRect();
        box.textContent = el.title;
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
