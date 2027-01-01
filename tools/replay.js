#!/usr/bin/env node
// Plays an exported run (Camp or Settings, Export run) back move by move and reports what happened.
//
//   node tools/replay.js run.json [--html index.html] [--out report.txt] [--shot 120,340]
//
// The run is played on the build it was recorded on, found in git by the build id in the file (fetch
// first if it is missing); --html plays it on another page instead. Prints whether the replay matched
// the run, totals and a floor by floor summary; --out writes every turn; --shot saves a picture at
// those turns next to the report. Needs the playwright package.
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const argv = process.argv.slice(2), opt = {};
let file = null;
while (argv.length) {
  const a = argv.shift();
  if (a.startsWith('--')) opt[a.slice(2)] = argv.shift();
  else file = a;
}
if (!file) { console.error('usage: node tools/replay.js run.json [--html file] [--out file] [--shot turns]'); process.exit(2); }
const run = JSON.parse(fs.readFileSync(file, 'utf8'));
if (run.game !== 'lantern-deep-run' || run.v !== 1) throw new Error('not a Lantern Deep run file');

const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const pages = {};
function pageFor(build) {
  if (pages[build]) return pages[build];
  if (!/^[0-9a-f]{10}$/.test(build)) throw new Error('bad build id in the file');
  const mark = `const BUILDID = '${build}'`;
  let html = fs.readFileSync(opt.html || path.join(ROOT, 'index.html'), 'utf8');
  if (!opt.html && !html.includes(mark)) {
    // -S lists the commit that brought the build in and the one that replaced it; the first has it.
    const c = git('log', '--all', '--format=%H', `-S${mark}`, '--', 'index.html').trim().split('\n').pop();
    if (!c) throw new Error(`build ${build} is not in this clone's history; git fetch, or pass --html`);
    html = git('show', `${c}:index.html`);
  }
  // The game runs inside one block, so a way in has to be added to the page.
  const end = html.lastIndexOf('}\n</script>\n');
  if (end < 0) throw new Error('unexpected page layout');
  return (pages[build] = html.slice(0, end) + 'window.__ev = s => eval(s);\n' + html.slice(end));
}

// '<name:arg,arg>' or one character per step.
const ops = run.moves.match(/<[^>]*>|./g).map(t => {
  if (t[0] !== '<') return t === '.' ? ['waitOrDescend'] : ['act', ...{ U: [0, -1], R: [1, 0], D: [0, 1], L: [-1, 0], 7: [-1, -1], 9: [1, -1], 1: [-1, 1], 3: [1, 1] }[t]];
  const k = t.indexOf(':');
  if (k < 0) return [t.slice(1, -1)];
  const args = t.slice(k + 1, -1).split(',');
  // A build id can look like a number, so it stays text.
  return [t.slice(1, k), ...args.map(a => (t.startsWith('<load') ? a : a === '' ? undefined : /^-?\d+(\.\d+)?$/.test(a) ? +a : a))];
});

// Runs in the page, after each load: hooks that write down what happens, and the player of moves.
const inPage = `(() => {
  // Hiding or reloading this page must not save the run: only the recorded saves count.
  window.addEventListener('visibilitychange', e => e.stopImmediatePropagation(), true);
  const T = (window.__T = { ev: [], dealt: {}, taken: {}, healed: 0 });
  const add = (o, k, v) => { if (v > 0) o[k] = (o[k] || 0) + v; };
  const log0 = log, dm0 = damageMon, hp0 = hurtP, he0 = healP;
  log = function (t, c) { T.ev.push(String(t).replace(/<[^>]+>/g, '')); return log0(t, c); };
  damageMon = function (m, d, crit, kind) {
    const h = m.hp, was = m.dead, r = dm0.apply(this, arguments);
    const got = Math.max(0, h - Math.max(0, m.hp));
    if (!was && got) { add(T.dealt, kind || 'hit', got); T.ev.push('  ' + nm(m) + ' -' + got + ' ' + (kind || 'hit') + (crit ? ' crit' : '') + (m.dead ? ', dies' : ' (' + m.hp + '/' + m.mhp + ')')); }
    return r;
  };
  hurtP = function (d, src, kind) {
    const h = P.hp, r = hp0.apply(this, arguments), got = h - P.hp, by = typeof src === 'object' && src ? nm(src) : String(src);
    if (got > 0) { add(T.taken, by, got); T.ev.push('  you -' + got + ' from ' + by + ' (' + P.hp + '/' + P.mhp + ')'); }
    return r;
  };
  healP = function (n) { const g = he0.apply(this, arguments); if (g > 0) { T.healed += g; T.ev.push('  you +' + g + ' health'); } return g; };
  const fns = { act, waitOrDescend, useSlot, usePack, useAbility, confirmAim, cancelAim, closeModal, pickRelic, pickFree, pickKin, pickPerk, rerollPerks, pickSub, forgeStrike, forgeStop, buy, buyRelic, buyCursed, restock, gamble, offerShrine, acceptAltar, doSwap, claimWin, enterHell, endRun, devUnlockAll, saveRun };
  // Moves that older builds don't have.
  if (typeof pickTune === 'function') fns.pickTune = pickTune;
  if (typeof pickGear === 'function') fns.pickGear = pickGear;
  if (typeof openLiar === 'function') fns.openLiar = openLiar;
  if (typeof dragDown === 'function') fns.dragDown = dragDown;
  if (typeof takeOffer === 'function') fns.takeOffer = takeOffer;
  if (typeof moveBelt === 'function') fns.moveBelt = moveBelt;
  if (typeof buyTraining === 'function') Object.assign(fns, { buyTraining, buyCase });
  const st = () => ({ turn: RUN.turn, floor: RUN.floor, lair: !!RUN.inLair, wave: RUN.wave, hp: P.hp, mhp: P.mhp, lvl: P.lvl, gold: P.gold, x: P.x, y: P.y, kills: RUN.kills, s: RUN.rp.s, active: RUN.active });
  const label = (n, a) => {
    const xy = i => (i % MW) + ',' + Math.floor(i / MW);
    if (n === 'act') return 'move ' + { '0,-1': 'up', '1,0': 'right', '0,1': 'down', '-1,0': 'left', '-1,-1': 'up left', '1,-1': 'up right', '-1,1': 'down left', '1,1': 'down right' }[a.join()];
    if (n === 'waitOrDescend') return 'wait';
    if (n === 'useAbility') return 'ability ' + ABIL[pAbs()[a[0]]].n;
    if (n === 'useSlot') return 'use ' + (a[0] ? RUN.belt[a[0] - 1] || 'empty slot' : 'potion');
    if (n === 'usePack') return 'use ' + a[0];
    if (n === 'confirmAim') { const m = a[0] == null ? null : monAt(a[0] % MW, Math.floor(a[0] / MW)); return aim ? 'aim ' + (aim.item || ABIL[aim.id].n) + ' at ' + (m ? nm(m) : xy(a[0])) : 'aim'; }
    if (n === 'pickPerk') return 'perk ' + ((RUN.perkOpts || [])[a[0]] || '?') + ' of ' + (RUN.perkOpts || []).join('/');
    if (n === 'pickRelic') return 'relic ' + ((RUN.relicOpts || []).filter(canGain)[a[0]] || '?') + ' of ' + (RUN.relicOpts || []).join('/');
    if (n === 'pickSub') return 'path ' + ((SUBS[P.cls][a[0]] || {}).n || '?');
    if (n === 'buy') return 'buy ' + ((SHOP[a[0]] || {}).k || '?') + (a[1] === 'max' ? ' max' : '');
    return n + (a.length ? ' ' + a.join(' ') : '');
  };
  window.__start = () => { modal = null; $('#modal').hidden = true; newRun(${JSON.stringify(run.cls)}, ${JSON.stringify(run.mode)}, ${Number(run.seed) >>> 0}); return st(); };
  // Plays moves until a reload, a wanted turn or the end.
  window.__play = (ops, i, stop) => {
    const rows = [];
    for (; i < ops.length; i++) {
      const [n, ...a] = ops[i];
      if (n === 'load') return { i, why: 'load', rows };
      if (n === 'chk') {
        if (RUN.turn !== a[0] || P.hp !== a[1] || RUN.rp.s !== a[2]) return { i, why: 'drift', want: a, got: [RUN.turn, P.hp, RUN.rp.s], rows };
        continue;
      }
      if (n === 'aim') { if (aim) aim.cur = a[0]; continue; }
      if (stop != null && RUN.turn >= stop) return { i, why: 'shot', rows };
      if (!fns[n]) return { i, why: 'unknown move ' + n, rows };
      if (!RUN.active) return { i, why: 'the run was already over', rows };
      const b = st(), what = label(n, a);
      T.ev = [];
      fns[n](...a);
      rows.push({ b, what, n, ev: T.ev, a: st() });
    }
    return { i, why: 'end', rows };
  };
  window.__sum = () => ({ st: st(), dealt: T.dealt, taken: T.taken, healed: T.healed, relics: RUN.relics, perks: P.perks, sub: P.sub, abs: pAbs(), moves: RUN.rp.o });
})()`;

(async () => {
  const exe = '/opt/pw-browsers/chromium';
  const browser = await chromium.launch(fs.existsSync(exe) ? { executablePath: exe } : {});
  const page = await (await browser.newContext({ serviceWorkers: 'block', viewport: { width: 1280, height: 800 } })).newPage();
  let html = pageFor(run.build);
  // Nothing leaves the machine: the page is served from here and every other request is dropped.
  await page.route('**/*', r => (r.request().url() === 'http://replay.test/' ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort()));
  page.on('pageerror', e => { console.error('page error:', e.message); process.exitCode = 1; });
  await page.addInitScript(m => { for (const k of ['ld_meta', 'ldall_meta']) if (!localStorage[k]) localStorage[k] = m; }, JSON.stringify(run.meta));
  await page.goto('http://replay.test/');
  await page.evaluate(s => window.__ev(s), inPage);
  await page.evaluate(() => window.__start());

  const rows = [], tot = { dealt: {}, taken: {}, healed: 0 }, shots = (opt.shot || '').split(',').filter(Boolean).map(Number).sort((a, b) => a - b);
  const merge = s => { for (const k of ['dealt', 'taken']) for (const q in s[k]) tot[k][q] = (tot[k][q] || 0) + s[k][q]; tot.healed += s.healed; };
  const base = (opt.out || file).replace(/\.\w+$/, '');
  let i = 0, bad = null, sum;
  for (;;) {
    const r = await page.evaluate(([o, i, s]) => window.__play(o, i, s), [ops, i, shots.length ? shots[0] : null]);
    rows.push(...r.rows);
    i = r.i;
    if (r.why === 'shot') {
      await page.waitForTimeout(900);
      await page.screenshot({ path: `${base}-turn${shots[0]}.png` });
      console.log(`picture: ${base}-turn${shots.shift()}.png`);
      continue;
    }
    sum = await page.evaluate(() => window.__sum());
    merge(sum);
    if (r.why === 'load') {
      html = pageFor(ops[i][1]);
      await page.reload();
      await page.evaluate(s => window.__ev(s), inPage);
      i++;
      continue;
    }
    if (r.why !== 'end') bad = r.why === 'drift' ? `drifted before move ${i}: wanted turn,hp,random ${r.want}, got ${r.got}` : `move ${i}: ${r.why}`;
    break;
  }
  await browser.close();
  const E = run.end, S = sum.st;
  if (!bad) for (const k of ['floor', 'wave', 'turn', 'hp', 'lvl', 'kills', 's']) if (S[k] !== E[k]) bad = `ended with ${k} ${S[k]}, the run had ${E[k]}`;
  if (!bad && sum.moves !== run.moves) { let q = 0; while (sum.moves[q] === run.moves[q]) q++; bad = `the replay recorded different moves from character ${q}: ${run.moves.slice(q - 20, q + 30)} became ${sum.moves.slice(q - 20, q + 30)}`; };

  const top = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ') || 'none';
  const used = {}, floors = [];
  for (const r of rows) {
    if (/^(use |ability |aim )/.test(r.what) && r.a.turn + r.a.s !== r.b.turn + r.b.s) { const k = r.what.replace(/^(use|ability|aim) /, '').replace(/ at .*/, ''); used[k] = (used[k] || 0) + 1; }
    const key = run.mode === 'arena' ? `wave ${r.b.wave}` : `floor ${r.b.floor}${r.b.lair ? ' boss room' : ''}`;
    let f = floors[floors.length - 1];
    if (!f || f.key !== key) floors.push((f = { key, a: r.b, low: r.b.hp }));
    f.z = r.a.floor === r.b.floor && r.a.lair === r.b.lair ? r.a : r.b;
    f.low = Math.min(f.low, r.a.hp);
  }
  const out = [
    bad ? `DOES NOT MATCH: ${bad}` : `Replay matches the run exactly (${rows.length} moves).`,
    `${run.cls}, ${run.mode}, heat ${run.heat}, version ${run.ver}, build ${run.build}, seed ${run.seed}`,
    `End: ${E.kind}${E.cause ? ` (${E.cause})` : ''}, floor ${S.floor}${S.wave ? `, wave ${S.wave}` : ''}, turn ${S.turn}, level ${S.lvl}, health ${S.hp}/${S.mhp}, ${S.kills} kills`,
    `Abilities: ${sum.abs.join(', ')}${sum.sub ? `, path ${sum.sub}` : ''}`,
    `Perks: ${top(sum.perks)}`,
    `Relics: ${sum.relics.join(', ') || 'none'}`,
    `Used: ${top(used)}`,
    `Damage dealt: ${top(tot.dealt)}`,
    `Damage taken: ${top(tot.taken)}; healed ${tot.healed}`,
    ...floors.map(f => `${f.key}: turns ${f.a.turn}-${f.z.turn}, health ${f.a.hp} to ${f.z.hp}/${f.z.mhp} (lowest ${f.low}), level ${f.z.lvl}, ${f.z.kills - f.a.kills} kills`)
  ];
  console.log(out.join('\n'));
  if (opt.out) {
    fs.writeFileSync(opt.out, out.join('\n') + '\n\n' + rows.map(r => `t${r.b.turn} f${r.b.floor} (${r.b.x},${r.b.y}) hp ${r.b.hp}: ${r.what}${r.ev.length ? '\n    ' + r.ev.join('\n    ') : ''}`).join('\n') + '\n');
    console.log(`every turn: ${opt.out}`);
  }
  if (bad) process.exitCode = 1;
})().catch(e => { console.error(e.message); process.exit(1); });
