/* ---------- after the last fight: the King's death, Satan's offer and what you answer ----------
   Looks only. The pictures are drawn by live/engine.js (tools/live/finale.js), Satan is tools/live/satan.js. */
const FINALE = {
  king: [
    "I'm sorry.",
    'I held it as long as I could.',
    'I tried to tell you. All you ever heard was a monster.',
    'The dreams were his. Take one of mine.'
  ],
  laugh: 'Ha... ha ha ha.',
  thanks: 'Thank you, hero.',
  promise: 'I promised you something. I always keep my promises.',
  last: 'All of it is yours. Just let me walk out.',
  caught: 'Then come and see what he was holding back.',
  taken: 'I knew you would.',
  over: 'You got everything you wanted.'
};
// Each hero: what the dreams promised, then the ending if you take it: the gift, its price, what you try, Satan's last word.
const PROMISE = {
  knight: [
    'Your town will never be attacked again.',
    'No monster will ever attack this town again.',
    'There is no town left to attack.',
    'You shout for someone to save. Nobody answers.',
    'One left. Just like last time.'
  ],
  rogue: [
    'Enough gold that you never leave anyone behind again.',
    'All the gold in the world. Enough to buy anyone free.',
    'There is nobody left to buy free.',
    'You would give it all to hear his voice. There is nobody to take it.',
    'Count it again. You have time.'
  ],
  pyro: [
    'Power over every fire there is.',
    'The greatest mage alive. Every fire in the world is yours.',
    'It does not stop when you tell it to.',
    'You can burn anything. You cannot bring one of them back.',
    'You have done this before.'
  ],
  berserker: [
    'The one who burned your home.',
    'The one who burned your home. Right in front of you.',
    'You just shook his hand.',
    'You hit him again and again. He does not even bleed.',
    'Keep going. I have forever. So do you.'
  ],
  necro: [
    'Everyone you buried, back again.',
    'They are back. Every one you buried.',
    'You know every face. None of them knows yours.',
    'You tell them to rest. They do not listen.',
    'They will never leave you.'
  ],
  tamer: [
    'He was a good dog. I can give him back.',
    'He came back. He brought a whole pack.',
    'He does not know you any more.',
    'You run. You taught him never to lose a trail.',
    'Good boy.'
  ],
  dancer: [
    'That evening again, and the song never stops.',
    'The music plays again. They are all there, watching you.',
    'They cannot even blink.',
    'You want to stop. Your feet do not.',
    'You never got to finish. Now you never will.'
  ]
};
let finale = null,
  noFinale = false; // this browser could not draw it
// Is the scene due? Without a graphics card (and in tests) the window with the Key to Hell opens instead.
const finaleNow = () => !TESTMODE && !noFinale && !!camera && !!window.cubeFinale && lastFight();
// done(what) is called at the end of the scene: 'attack', 'accept', or 'none' if it cannot be drawn. taken() is called the
// moment you accept: from then on there is no way back, not even closing the game.
function finaleShow(done, taken) {
  if (finale) return;
  cancelWalk();
  const [offer, ...got] = PROMISE[P.cls] || PROMISE.knight,
    cls = P.cls,
    box = document.createElement('div');
  box.id = 'finale';
  box.innerHTML =
    '<canvas></canvas><b></b><i></i><i></i><p aria-live="polite"></p><div class="fi-pick" hidden><button type="button" data-do="accept"><kbd>1</kbd>Accept</button><button type="button" data-do="attack"><kbd>2</kbd>Attack him</button></div><small hidden><span>Click or press Space for the next line</span><button type="button" data-skip>Skip</button></small>';
  document.body.append(box);
  const q = s => box.querySelector(s),
    line = q('p'),
    pick = q('.fi-pick'),
    veil = q('b'),
    hint = q('small'),
    was = modal;
  modal = 'finale';
  let S,
    part = 'start',
    ms = 0,
    last = 0,
    slow = 0,
    k = 1,
    size = '',
    hear = [],
    skipped = false,
    marks = [];
  const T = () => S.t;
  // Sounds: [when, name, volume, pitch].
  const sounds = {
    start: () => {
      const t = T(),
        L = [[t.crack, 'b_seal', 0.8, 0.6], [t.fire, 'hellfire', 1, 0.7], [t.lie + 1500, 'slam', 0.45, 0.6], [t.burn, 'fireBlast', 0.6, 0.6], [t.crown + 340, 'block', 0.4, 1.5], [t.laugh, 'b_satan', 0.9, 0.7], [t.pit, 'explosion', 1, 0.6], [t.hands + 300, 'slam', 0.7, 0.6], [t.up, 'b_raise', 0.8, 0.6], [t.wings, 'b_satan', 1, 0.9]];
      for (let a = t.fire + 900; a < t.laugh; a += 1700) L.push([a, 'fireBlast', 0.18, 0.5]);
      for (let a = t.walk + 500; a < t.walk + 9500; a += 1000) L.push([a, 'slam', 0.28, 0.5]);
      return L;
    },
    attack: () => {
      const t = T(),
        L = [[t.hit, 'block', 1, 0.6], [t.lift, 'm_demon_atk', 0.9, 0.7], [t.open, 'explosion', 1, 0.6], [t.sink, 'hellfire', 1, 0.6]];
      for (let a = 60; a < t.hit - 250; a += 170) L.push([a, 'footstep', 1, 1]);
      return L;
    },
    accept: () => {
      const t = T(),
        L = [[t.white, 'hellfire', 0.6, 0.4], [t.reveal, 'b_dark', 0.7, 0.6], [t.dark, 'b_seal', 0.5, 0.5]],
        every = (a, b, step, ...h) => {
          for (; a < b; a += step) L.push([a, ...h]);
        };
      const turn = t.reveal + 900; // the haze is open far enough to see what it hid
      if (cls === 'knight' || cls === 'pyro') every(turn, turn + 1900, 260, 'fireBlast', 0.3, 0.6);
      if (cls === 'pyro') {
        L.push([t.town + 300, 'manaShield', 0.6, 0.6], [t.reveal + 1300, 'hellfire', 0.8, 0.6]);
        every(t.tries + 500, t.last, 1500, 'fireball', 0.5, 0.7);
      }
      if (cls === 'rogue') {
        every(t.town + 400, t.reveal - 200, 700, 'gold', 0.7, 1);
        L.push([t.reveal + 1600, 'fireBlast', 0.5, 0.5], [t.last + 900, 'coin', 0.35, 0.9]);
      }
      if (cls === 'berserker') every(t.tries + 700, t.last + 2200, 800, 'block', 0.6, 0.6);
      if (cls === 'necro') {
        L.push([t.reveal + 600, 'b_raise', 0.5, 0.7]);
        every(t.reveal + 2600, t.dark, 430, 'footstep', 1, 0.7);
      }
      if (cls === 'tamer') {
        L.push([t.town + 300, 'bark', 0.7, 1.1], [t.town + 700, 'bark', 0.6, 1.15], [t.reveal + 1300, 'm_beast_alert', 0.9, 0.9]);
        every(t.tries, t.dark, 200, 'footstep', 1, 1);
        every(t.tries + 900, t.dark, 1900, 'm_beast_atk', 0.5, 0.8);
        every(t.tries + 1700, t.dark, 1900, 'bark', 0.5, 0.75);
      }
      if (cls === 'dancer') {
        every(t.town + 300, t.dark, 420, 'footstep', 1, 1.2);
        every(t.reveal + 1000, t.reveal + 2400, 210, 'block', 0.25, 0.5);
      }
      return L;
    }
  };
  const begin = (what, at) => {
    const t = T();
    part = what;
    ms = at || 0;
    skipped = false;
    hear = sounds[what]().filter(h => h[0] >= ms);
    marks = S.says[what].map(l => l.t);
    marks.push(...(what === 'start' ? [t.lie + 1900, t.ash - 300, t.pit, t.walk, t.choice] : what === 'attack' ? [t.sink, t.end] : [t.town, t.reveal, t.tries, t.last, t.dark]));
    marks.sort((a, b) => a - b);
    pick.hidden = true;
    hint.hidden = false;
  };
  const jump = to => {
    hear = hear.filter(h => h[0] >= to);
    ms = to;
  };
  const choosing = () => part === 'start' && ms >= T().choice;
  const next = () => {
    if (!S || choosing()) return;
    const to = marks.find(m => m > ms + 60);
    if (to != null) jump(to);
  };
  const skip = () => {
    if (!S || choosing()) return;
    jump(part === 'start' ? T().choice : part === 'attack' ? T().end : T().dark);
  };
  const choose = what => {
    if (!choosing()) return;
    S.choose(what, ms);
    if (what === 'accept') taken();
    begin(what);
  };
  const key = e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Tab' || (e.key === 'Enter' && e.target.closest && e.target.closest('#finale button'))) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.repeat) return;
    if (S && choosing()) {
      if (e.key === '1') choose('accept');
      if (e.key === '2') choose('attack');
    } else if (e.key === 'Escape') skip();
    else next();
  };
  const end = what => {
    if (!finale) return;
    finale = null;
    removeEventListener('keydown', key, true);
    modal = was;
    box.classList.add('out');
    setTimeout(() => {
      box.remove();
      if (S) S.free();
    }, 500);
    done(what);
  };
  const fail = e => {
    console.warn(e.message);
    noFinale = true;
    end('none');
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return next();
    b.blur();
    if ('skip' in b.dataset) skip();
    else choose(b.dataset.do);
  });
  addEventListener('keydown', key, true);
  finale = { mood: 'hollow' };
  const fit = () => {
    const w = box.clientWidth,
      h = box.clientHeight,
      r = Math.min(DPR, Math.sqrt(2.3e6 / (w * h))) * k,
      s = `${w},${h},${r}`;
    if (s !== size) S.size(Math.max(2, Math.round(w * r)), Math.max(2, Math.round(h * r)));
    size = s;
  };
  const tick = now => {
    if (!finale) return;
    const dt = last ? now - last : 0;
    last = now;
    ms += Math.min(100, dt);
    // A slow graphics card gets a smaller picture.
    if (dt > 30 && ++slow > 12 && k > 0.4) {
      slow = 0;
      k *= 0.72;
    }
    const t = T();
    // The King's death is quiet, Satan's part is not. The golden moment sounds like the town in the opening.
    finale.mood =
      part === 'start' ? (ms < t.laugh ? 'hollow' : 'dread') : part === 'attack' || ms < t.white ? 'dread' : ms < t.reveal ? 'gift' : ms < t.dark ? 'hollow' : 'out';
    try {
      fit();
      S.draw(part, ms);
    } catch (e) {
      return fail(e);
    }
    veil.style.background = S.veil[0];
    veil.style.opacity = S.veil[1];
    hear = hear.filter(h => h[0] > ms || (sfx(h[1], { vol: h[2], pitch: h[3], force: 1 }), 0));
    const l = S.says[part].find(l => ms >= l.t && ms < l.end),
      say = l ? l.s.slice(0, Math.max(0, Math.floor((ms - l.t) / 32))) : '';
    if (line.textContent !== say) line.textContent = say;
    line.className = l ? l.who : '';
    if (choosing() && pick.hidden) {
      pick.hidden = false;
      hint.hidden = true;
    }
    if (part === 'attack' && ms >= t.end) return end('attack');
    if (part === 'accept' && ms >= t.over) return end('accept');
    requestAnimationFrame(tick);
  };
  // Leave the page a moment to turn black before the room is built.
  setTimeout(() => {
    if (!finale) return;
    try {
      S = window.cubeFinale(q('canvas'), { hero: P.cls, lines: { ...FINALE, satan: [FINALE.thanks, FINALE.promise, offer, FINALE.last], got } });
      S.calm = reduced;
      begin('start');
      // Everything once, behind the black, so that nothing stutters later.
      fit();
      for (const m of [T().burn, T().talk, T().walk, 0]) S.draw('start', m);
      S.warm();
    } catch (e) {
      return fail(e);
    }
    requestAnimationFrame(tick);
  }, 500);
}
