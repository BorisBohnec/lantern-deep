# How Lantern Deep is built

Lantern Deep is one web page: plain JavaScript and a canvas, with no framework and no npm packages at
runtime. The source is split into files under `src/`, and `tools/build.js` joins them back into the
single page that GitHub Pages serves. These notes say where things live and the rules for adding to it.

## Build and release

```
node tools/build.js        # or: npm run build
```

This writes, at the repo root:

| File | What it is |
| --- | --- |
| `index.html` | The web build GitHub Pages serves (manifest, icons, service worker, fonts embedded) |
| `LanternDeep-portable.html` / `.zip` | One offline file to download and double-click |
| `CHANGELOG.md` | Made from the patch notes in `src/js/data/notes.js` |
| `sw.js` | Its cache `VERSION` is set to `ld-<GAMEVER>-<hash>`, so installed copies always update |

Never edit those files by hand; change `src/` and rebuild. The built files are committed because
Pages serves the repo root. The build checks the script's syntax and stops on an error. It also
stops if a file in `src/js` is missing from `src/build.json`.

A release:
1. Make the change in `src/`.
2. Bump `GAMEVER` in `src/js/core/save.js`.
3. Add a notes entry at the top of `NOTES` in `src/js/data/notes.js`.
4. Build.
5. Run the tests from the dev repo.
6. Commit and push.
7. Check that the `pages build and deployment` run under Actions finishes: only then is it live. A run that
   GitHub loses in its queue can't be cancelled or restarted; the next commit on `main` starts a new one.

## Layout

```
src/
  index.html        page markup, with markers the build fills: <!-- @fonts -->, /* @css */, /* @js */
  fonts.html        the two fonts as embedded data (Pixelify Sans, Rubik)
  build.json        which CSS and JS files go in, in order
  css/game.css      all styles but the panel's
  css/panel.css     the hero panel, and the same look on the touch bars
  js/
    core/util.js         tiny helpers: $, R (random), ri, pick, shuffle, I (tile index), man, cheb, clamp, cap; TESTMODE
    data/sprites.js      PAL palette, SPR 8x8 and 12x12 pixel sprites (what shows until a picture is there), rc() recolour
    data/prop-art.js     PROPS: generated picture strip of objects, decor, loot and merchants
    data/mon-anim.js     MON_ANIM: generated picture strips of Hell's foes, which have no cube model
    data/cube-art.js     CUBE_ART: generated measures of the pictures in cubes/ and the moves of every cube figure
    data/figures.js      HART: the pictures of all figures by sprite name; HERO_T: when the frames of a hero's move end
    data/relic-art.js    RELIC_ART: generated 22x22 picture per relic id ('relic:<id>' as a sprite name)
    data/abil-art.js     ABIL_ART: generated 22x22 pictures of abilities, stats and statuses ('ab:<name>' as a sprite name)
    data/monsters.js     MON stats, spawn pools, bosses, Hell circles, biomes and themes
    data/heroes.js       CLASSES, ABIL abilities, SUBS paths, ESS essences, PERKS, and helpers that read them
    data/relics.js       RELICS (cursed ones have cursed: 1), CURSES (heat), FEATS (with unlocks)
    data/items.js        SHOP stock, PACK/BELT items, belt helpers
    data/notes.js        NOTES patch notes, shown in game and turned into CHANGELOG.md
    core/state.js        global state (META, RUN, P, tiles, seen, vis, FX), lookups (monAt, itemAt, hasR),
                         derived player stats (atkP, defP, critP, dodgeP), TUNE()
    render/juice.js      game feel (7.6): the effect timeline (fxT, beat), hit stop, shake, kick, sparks,
                         rings, afterimages, pixel shatters, and the drawing for them
    render/hands.js      pushing (pushFx), item moves (useArt), lit bombs and thrown things, the map unrolling (11.7)
    audio/sfx.js         sound engine (7.7): every sound's recipe (SND), synthesis, reverb, limiter,
                         volumes (VOL); the sound test page in the dev repo plays this same file
    audio/game-audio.js  sound in the game: saved volumes (ld_vol), audio start on first input, snd()
                         timed to the effect timeline, ability and belt sound maps, footsteps
    audio/music.js       the music (13.4): which track fits the place, drums in a fight, loading
    core/save.js         GAMEVER, localStorage saves, fixMeta (profile migration), packRun/runDoc
    render/sprite-cache.js  sprite and icon caches
    world/mapgen.js      bfs/flow fields, addMon, makeElite, genFloor (all floor types, rooms, vaults, puzzles), secret rooms
    world/puzzles.js     the newer puzzle rooms (13.6): placePuzzle picks one for each room genFloor keeps free (theme 'pz',
                         floors 2 to 9), PZ_MAKE has a maker per kind, puzzleTurn runs each turn, drawPuzzle draws the floor part
    world/companions.js  tamer beasts, pets, soulbond traits, Kindred, thralls, Bone champion
    world/run.js         line of sight and FOV, newRun, loadRun, enterFloor, descend, path choice, Hell dressing
    world/satan.js       the old Satan (seals, braziers), for runs saved in the old Hell; satanDown for both
    world/chase.js       Hell since 13.6: the road, Satan walking it, the three stops
    combat/gate-fight.js the fight at Hell's gate, and how gates are drawn
    ui/guard.js          the last scene (pictures: tools/live/guard.js)
    world/run-end.js     feats, unlocks (grant, tallySet), rewards, endRun, victory, Arena waves
    world/turn.js        endTurn (the turn loop), resumePending, act (player input -> action), traps, stairs
    world/interact.js    items, relics gained, pickups, pushing crates, vault puzzles, interact()
    combat/allies.js     companion and thrall movement, targeting and attacks
    combat/damage.js     floating text, healing, damage to the player and to monsters, kills, XP and levels, melee
    combat/heat.js       the heat curses that change play: half the fountains, alarm, the King's second fight in his tomb, gold heroes
    combat/laws.js       the Hollow King's laws: when they count, what breaks them, the line under his health
    combat/monster-ai.js monster movement, sight, alertness, specials and boss attacks, monAct
    player/abilities.js  aiming, targets(), cast() for every ability, sacrifice and essences
    data/dancer.js       the Dancer (12.6): her class, notes (STEPS), abilities, paths and perks
    player/dancer.js     the Dancer's rules: lit tiles, notes and their upgrades, her four abilities, looks
    player/spear.js      the Beast tamer's Spear throw: RUN.spear while it is out, pickup, the companion that fetches it, looks
    player/belt.js       flasks and belt items; the belt has beltN() slots (3, +1 per Bandolier), moveBelt() swaps two
    player/walk.js       path finding, and walking by key, click, held mouse or pad at one pace
    ui/modals.js         modal open/close, relic, Kindred and perk choices
    ui/shop.js           merchant, peddler, altars
    ui/tutorial.js       the practice floor (TUT, one step per thing taught)
    ui/camp.js           Help, Settings, the Unlocks and Relics pages, camp's buttons
    ui/start.js          the start screen (camp): heroes in the dungeon, abilities with their perks
    ui/defeat.js         the defeat screen: the killer over the fallen hero, how the run went
    ui/panel.js          the hero panel beside the map (renderPanel, css/panel.css): statuses (heroFx), stats, relics, perks (perkList), ability ranks (abRank), tooltips
                         (data-n title, data-t text). A new status that acts on the hero needs a line in heroFx
    ui/news.js           messages on the map (news), and keepClear: boxes on the map move out of the way of figures
    ui/hud.js            message log (log(text, colour, SEEN or ONCE) says if a message also shows on the map), ability state, mobile HUD, hero screen
    render/tiles.js      painted walls, floors, lava and light (TEXS per area), prop() for objects
    render/draw.js       zoom and resize, tile and sprite drawing, frame() / draw() each animation frame
    ui/input.js          keyboard, mouse, touch and buttons
    core/replay.js       run seeds, recording every move, exporting a run (loaded last, before boot)
    boot.js              starts the game; the #ldtest test hook
tools/build.js      the build
tools/replay.js     plays an exported run back and reports it
docs/               these notes
```

## How the code runs

The build puts every JS file, in `build.json` order, inside one block `{ ... }` in one classic script.
That means:

- **One shared scope.** Any file can use anything from any other file *when a function runs*.
  Top-level code that runs straight away while the page loads may only use names from **earlier**
  files. Examples are data tables built from helpers, and snapshots like `ABIL0`. When moving code
  between files, keep that order.
- **No `import`/`export`, no modules, no bundler.** Don't add them; the build is just concatenation.
- **`function` declarations end up on `window`; `const`/`let` do not.** The tests rely on this to
  call game functions (`window.makePet(...)`). Keep game functions as `function` declarations.
- **The browser runs the page as one script**, so a typo anywhere stops the whole game. The build's
  syntax check catches parse errors; the tests catch the rest.

## State and saves

| Name | What it is | Saved as |
| --- | --- | --- |
| `META` | The player's profile: unlocked heroes (`unlocked`), E options (`abUn`), relics (`relicsUnlocked`), `modes` (arena), feats and their best progress (`feats`, `prog`), heat, stats | `ld_meta` in localStorage |
| `RUN` | The current run: floor, monsters, items, relics, turn, mode | `ld_run` (via `packRun`) |
| `P` | The hero in the current run (stats, perks, abilities, cooldowns) | inside the run save |
| `tiles`, `seen`, `fstyle` | The floor's map arrays (48x30) | inside the run save |
| `vis`, `show` | `vis`: tiles in the hero's line of sight, for every rule (targets, automatic hits). `show`: tiles drawn live, the whole floor with the Cartographer's map. Only drawing and hover text read `show` | rebuilt by `computeFOV` |

Rules for state:
- A new field must work on old saves. Read it with a default (`P.toxCh == null ? 2 : P.toxCh`,
  `RUN.seals | 0`), or set it in `fixMeta` for META. Never assume a field exists.
- Fields starting with `_` are temporary (animation offsets and the like) and are not saved.
- A save that can't be loaded starts a fresh run but keeps META. Don't break META compatibility.
- The desktop wrapper (Neutralino) also gets every save (`LS.set`). Boot waits for
  `window.__ldDeskReady` when it exists.

## The turn and time model

- Nothing moves until the player acts. `act()` in `world/turn.js` turns input into an action, then
  `endTurn()` runs the world: `RUN.turn++` first, then allies, monsters, hazards, regeneration,
  pending choices.
- Speed is energy. Each turn a monster gains `sp` energy and acts once per 100. So `sp: 80` acts
  4 turns in 5, and `sp: 150` acts 3 times in 2 turns. The player always acts once per turn.
- Telegraphed attacks (`RUN.warn`) go off when `w.t < RUN.turn`.
- Marked tiles and companions (12.0, `combat/allies.js`): `petsDodge()` moves them just before the marks land and
  `petsFloorHit()` hurts those still there. Give a new marked attack `by: warnBy(m)`, so its attacker is known: only
  other foes nearby keep a companion from dodging.
- Who a foe goes for (12.0, `combat/allies.js`): `petPrey(m, d)` is the companion nearer to it than you, `huntPet()`
  spends its action on it. Boss patterns still aim at you. A new foe that acts in its own way must ask `petPrey` before it
  walks or strikes.
- Stuns (7.3): `m.stun` is how many enemy turns a foe loses. It counts down at the start of the
  foe's turn in `endTurn()`, not in `monAct()`, and a stun applied since the last count (`m.stunN`)
  holds once, so the foe is still stunned during the player's next turn. Apply stuns with
  `stunMon()`, or set `m.stunN = 1` beside a direct `m.stun` write.
- Ability rules are checked one by one in the dev repo's `tests/m73.py`; run it after changing any.
- Brace (9.2, ability id `stance`): `P.brT` is the turn it covers; `hurtP` blocks there and stores the
  amount in `P.brp`, `damageMon` spends it. At least 1 damage always gets through; a blow of 1 is not blocked but still stores 1 (12.2). Frost step has the id `mshield`. Both ids are the old
  abilities', so unlocks and saves carry over.
- Guard / Riposte meter (7.8): `P.gIdle` counts turns with no fight (`P.fightT`, set by `hurtP` from a
  real foe, `addGuard` and `damageMon`) and no awake foe in sight; past `guardIdle()` (10, TUNE
  `guardIdle`) it drains 1 a turn (TUNE `guardDecay`). A full meter never drains. Kept across floors.
- Sleep levels (7.8): `RUN.noise` is the player's action this turn (`act()` sets 'move' or 'fight', a
  turn-taking ability or thrown item 'fight'; anything else is quiet), cleared after the monster loop.
  `sleepTick()` in `combat/monster-ai.js` adds `sleepNoise()` to `m.slp` (beyond 2 tiles only with
  line of sight) or takes 1 off on a quiet turn; at `SLEEP_WAKE` (3) the foe wakes. Bosses and the
  arena are left out. `calmAct()` no longer wakes sleepers itself.
- Levels (7.9): `need(l) = round(5 + 2.25 l)`, so new level 2L-1 needs the XP old level L did (old curve
  `8 + 9l`). Everything that grows with level reads `lvE()` = (level + 1) / 2 (mana cap, vials,
  companions, thralls, champions); level-up rewards are halved or come on odd levels only.
  Each level-up pushes its level onto `RUN.pendQ`; `openPerk()` offers big perks on `bigLv(l)` (every
  4th level) and small ones (`sm: 1` in PERKS) otherwise. Picks owed
  from before 7.9 have no level and count as big. Runs saved before 7.9 are migrated once (`RUN.m79`):
  level L becomes 2L-1 with its XP progress kept.
- Fireball (8.0) is instant: its warnings use `t: RUN.turn`, so `endTurn()` lands them in the
  casting turn, before foes act (burn 3 is set first, so a foe takes its first burn tick that turn).
- Death mark (8.6, no health cost since 8.7): `m.dmark` (turn it ends) and `m.foc`. Undead deal `dmarkMul(m)` (1.2x, Reaper 1.5x) in
  `allyBite` and `champShoot`; in `allyAct` a thrall heading for a marked focus foe takes a second step
  (no second attack). A marked foe no longer rises; bosses can be marked.
- Detonate (12.1) is free: it sets `a.fuse` on an undead. `fuseTurn` (combat/allies.js, after `allyTurn` in `endTurn`, before
  the foes act) bursts it; `fuseHurts(x, y)` says whether a tile would hurt you, for walking and drawing.
- Bone armour (9.5, id `bonearm`): `P.mail` = { hp, mhp, atk, src }, sized by `mailOf` in `world/companions.js`. `hurtP` takes
  hits from it first (not 'dot' damage), `atkP` adds its attack. It is not health: nothing may heal it, and wearing a
  thrall must not count as its death (`allyDies` heals 3).
- Minibosses (8.8, `combat/miniboss.js`): MON flag `mini` (warden, spore, tyrant). `miniAct` runs a
  cycle of patterns from `MINI_PAT` (`MINI_CYCLE` per boss); each pattern marks tiles with `mwarn`
  (delay 0 lands after your next move, 1 after two) and returns the rest before the next. Every
  pattern must leave a dodge for perfect play: `m88`'s solver checks every start tile within 6.
  `m.ws` is the glowing side (0 N, 1 E, 2 S, 3 W); `miniGuard` (called from `damageMon`) halves damage
  not from that side (source: `dmgFrom` for allies, `fxFrom` for blasts, else you; burn and poison
  always half); `miniShift` moves it after every 2 patterns; `draw.js` paints the bar. They step every
  other turn (`miniStep`) and keep to their arena (`m.ar`): patterns are clipped to it. The arena is a
  15x11 room (`carveArena` in `genFloor`: crypt with pillars, spore grove, forge with fire vents),
  holding the boss and the stairs, with no other monsters, traps or loot. A boss is exposed (`m.exp`)
  only through the player: a full stagger bar or a kept law; Shield bash fills the bar instead since 13.4, `miniBash` (the free opening after every second
  pattern went in 9.2). Only damage dealt to its glowing side fills the bar (11.5), also while it is exposed. `miniGuard` notes that in
  `m.lit`, and `stunMon` does nothing to a miniboss without it. A stun that comes without a blow must call `stunDry`,
  which never stuns a miniboss.
  A break fills half the Riposte bar (9.4, `WSK.stagRip`; it filled all of it), the Hollow King's too.
- The Forge Tyrant (11.7) plays `tyrant` (drop, charge, rain), then `tyrant2` below half health (`m.enraged`, as the
  King). Charge and leap move him: the pattern marks tiles with `go: 1` and sets `m.go` ({ k, t }), he holds still,
  and `goTurn` (start of `endTurn`, before the marks land) moves him, so he arrives with the blow. `goOff` calls it
  off when he is stunned or dies. A charge runs 2 tiles past you, turns his glowing side (`m.ws`) to his back and
  leaves him winded (`m.still`). `wayOff` swaps a lane you could not leave in two steps for the leap.
- Boss arenas (`combat/boss-arenas.js`): every boss has its own room (`LAIR`) and its own way to be opened; the
  numbers are in `BAK`. The lines above on the glowing side and the stagger bar hold for the Warden only (and for
  bosses in the Arena, on random floors and in old saves): a boss with `m.sty` is judged by `styGuard` instead.
  - Warden: spears leave bone walls (`boneWall`, items of kind `bonewall`, 2 hits, 14 turns). `grave` sinks him and he
    rises behind a ring of bone with its gap on the glowing side.
  - Mother Spore, `sty: 'cap'`: a quarter of the damage while shut. Killing the last `root` monster opens her (`rootCut`) and triples your
    blows; the roots grow back once she shuts (`sporeTurn`).
  - Tyrant, `sty: 'arm'`: a quarter of the damage until his charge (`bull`, `chargeLane`) meets a `ganvil`
    (`tyrantCrash`), which spills lava (`spill`). The third crash leaves him `bare` for good.
  - King, `sty: 'law'`, `m.act` 1 to 3: `m.gate` is the health he cannot fall below until `kingActs` moves him to the
    next act. 1 court (half damage, a kept law opens him), 2 he holds the gate with his back to you (`gateTurn`),
    3 the hall falls into lava from the edges (`hallFalls`) and he is spent after the decree and the sweep.
    In the tomb at heat 10 he starts in act 3 and nothing falls.
  - Bone walls and lava can take a way out, so patterns there go through `playPat`: it plays one, asks `fairNow`
    whether every mark can still be left, and takes it back if not. A new pattern must not do anything but mark tiles,
    log and make sounds before that check (those go through `later`).
- Miniboss rooms (9.2): floors 3, 6 and 9 are normal floors with `RUN.lair` = the boss's MON id. Their
  stairs call `enterLair()` (run.js), which sets `RUN.inLair` and runs `genFloor` again on the same floor
  number for the arena alone. It is still the same floor: no healing, recharges, interest or returning
  companions, and per-floor counters carry over. Saves from before 9.2 have no `RUN.lair`, so a run
  saved with the arena on the map finishes that floor the old way.
- The Hollow King (8.9) is a pattern boss too (`mini: 1`, arena = his hall `{8, 2, 32, 14}`): cycle
  `king` (decree, sweep, hands), then at half health `king2` (crown, shade, sweep, hands, decree) with
  full speed and one turn less rest. Guards: 2 skeletons at 75%, 2 hounds at half. The sweep is a wall
  of marks crossing the hall from the far end, 3 columns a turn, with a 2-row gap within 3 rows of you.
- The King's laws (10.2, `combat/laws.js`): from his second pattern on, any pattern but the decree comes
  with a law (`m.law`, two of `LAWS` per fight in `m.laws`), in force 2 turns later (`LAWK.notice`).
  Until it ends `miniAct` starts no pattern. `lawTurn` judges your move right after marks land,
  `lawSnap` stores where everyone stands at the end of each turn, `RUN.did` says whether you struck (1)
  or used an ability (2). Keep the 2 turns and the decree rule: a solver found that with less notice, or
  under the decree, obeying can cost the dodge. A new free move for the player must respect `lawForbids`.
- Execute (8.9): a kill's refund is held for 6 turns (`P.exHold`); unused, `endTurn` puts Execute on
  its normal cooldown.
- Bosses lose you (8.8): `bossSees` (miniboss.js) runs before `bossAct` for every boss but Satan
  (and none in the Arena): out of sight (range sight + 2, line of sight) or hidden, they search, then
  return to their post. The scroll of vanishing now works on them.
- Merchants (8.8): `mkStock` = flasks + 2-3 belt items (+1 Wider wares) and, by chance, `fmap`
  (floor map: `floorMap()` reveals the floor and sets `RUN.mapF`, so a cracked wall opens when you
  walk into it this floor; the card doesn't say so, Boris's call), `akit` (`RUN.akit`, mends a cracked
  or cold anvil you walk into) and `token` (+1 `RUN.rerolls`). One relic, one copy; Restock leaves it.
  `o.gamble` (40% of merchants): one "Try your luck?" bet of half your gold.
- Gold (11.4): `goldFor(v)` (state.js) scales every pile and chest by floor (`GOLDMUL`, 2.5x on floor 1
  down to 0.7x from floor 7; not in the Arena). Use it for any new gold. Merchants stand on floors 2, 5,
  8, 9, then 12, 15, 18. They sell training (`buyTraining`: a paid small upgrade through the perk window,
  `RUN.paidUp`, 150 x (1 + `RUN.trained`)) and, from floor 5, a locked case (`mkCase`, `o.cs`: five
  relics, `buyCase` sells one of them at random by `caseOdds`, one sale).
- Haggler's coin (8.9, rare relic `haggler`): first restock free, restocks x0.75, merchant goods and
  the merchant's relic x0.95 (`mdisc()`); not the peddler or altars. It replaced the Friendly haggler
  boon (the Arena wave-20 feat now unlocks nothing). Merchants carry at most 3 belt items (Wider
  wares: always 3); Restock rerolls the relic until it is bought.
- Luck (11.4): `luckN()` = the hero's own `CLASSES[k].luck` + `RUN.luck` from fortune altars (`k: 'shrine'`,
  `ui/shop.js` `openShrine`, 3 offerings per altar, `fixed: 1` so the blocking-item pass leaves it) + relics. No
  cap. Everything luck touches asks `luckUp(max)` = max * luck / (luck + 20) with its maximum from `LUCK_UP`:
  crit (`critP`), dodge (`dodgeP`, softened past 30% by `softDodge`), anvils (`forgeOdds`), the merchant's flip
  (`gambleOdds`), relic tiers (`rollTier`) and spotting traps (`trapSpot`). TUNE `luckBase`, `luckHalf`.
- Rune chambers (8.6): each rune's 8 neighbours are open floor in the room (no wall, water, bars,
  blocking object or trap; the tablet keeps off them too), and a rune already lit in this attempt
  (`sp.lit`) does nothing when crossed again.
- Berserker rage looks: `rageLook()` adds `+r1`/`+r2`/`+r3` to the hero sprite name at 5/10/15 rage
  (sprites recoloured with `rc` in `data/sprites.js`).
- Ability text: card text (`d`) carries the key numbers, multipliers always with one decimal
  (`1.5x`, `2.0x`); `x` only for edge cases. Boris keeps the master copy in the Sheet
  "Lantern Deep ability text".
- Randomness in the rules goes through `R()`, `ri(a, b)`, `pick(list)` and `shuffle(list)`. Looks only
  (particles, shake, drawing) use `RC()` (`Math.random`), above all where the effect depends on time or
  settings: a rule roll that only happens on some devices makes replays drift.

## Seeds and exported runs (9.3)

- Each run has a seed. `RUN.rp` (`core/replay.js`) holds it with the state of the run's own random
  sequence, the profile the run started with and every move; it is saved with the run. `R()` draws from
  that sequence only while a player action resolves (`rpDeep`), so the draw loop can't shift it.
- The player's actions are the functions wrapped at the bottom of `core/replay.js`. **A new button or
  key that changes the run must call a function in that list**, never change `RUN` or `P` inline.
- Camp's end-of-run screen and Settings export the run as a file (`rpExport`; the last finished run is
  kept as `ld_replay`). A run replays only on the build it was played on (`BUILDID`, set by the build).
- `node tools/replay.js run.json` plays a file back in headless Chromium (needs `playwright`), finds the
  right build in git, checks it against the checkpoints in the file and writes what happened turn by
  turn. `--shot 120,340` adds pictures of those turns.

## Adding content: where it goes

| To add | Data | Behaviour |
| --- | --- | --- |
| A monster | `MON` entry in `data/monsters.js` (n, hp, atk, def, xp, sp, flags, `note` for the bestiary), plus a spawn pool | Sprite in `SPR` (`data/sprites.js`); special moves in `combat/monster-ai.js` |
| A picture for an ability | `ABIL_ART` (drawn by art-studio/abilities-v1 in the project files); without one it shows a book | `abIcon` in `ui/panel.js` |
| A hero ability | `ABIL` entry in `data/heroes.js` (n, d, cd, r, and tg: none, foe, tile, line, area, ally, pet or corpse) | Targets in `targets()`, effect in `cast()` (`player/abilities.js`) |
| A perk | `PERKS` entry (id, cls, n, d, max; optional sub, ab, ap, dsub) and its picture `p_<id>` in the art studio's perks.py | Read it with `P.perks.id` where it matters |
| Taking a perk, relic or ability out | Delete its entry, code and picture | `loadRun` drops relics that are not in `RL` by itself; a perk or ability needs a line there |
| A path (subclass) | `SUBS`, `SUBAB`, `SUBPERK` in `data/heroes.js` | `applySub` rebuilds ABIL from the `ABIL0` snapshot |
| A relic | `RELICS` in `data/relics.js` (id, n, ic, d, tier c/r/l/x, max copies; cursed: 1; `cls: [...]` only for these heroes) and a drawing in `relic-art.js` | `hasR('id')` says you carry it, `relN('id')` how many copies; scale the effect by copies. `d` describes one copy |
| A belt item or shop ware | `data/items.js` | Use in `player/belt.js` |
| A floor feature or puzzle | — | `genFloor` in `world/mapgen.js`; interaction in `world/interact.js` |
| A beast for the tamer | `BEAST`, `SBT` traits in `world/companions.js`; `ESS` essence in `data/heroes.js` | `essCast` in `player/abilities.js` |
| Patch notes | Top of `NOTES` in `data/notes.js`, newest first | Shown once to every player after an update |

Every description players see (`d` fields, log lines, notes) states the effect in plain words with
the exact numbers. When a number changes, change the text in the same edit.

## Game feel (7.6)

Rules resolve at once; only the pictures play out over time. `render/juice.js` explains the model:

- **Presentation clock.** `now()` (in `core/util.js`) is the clock for every effect and for
  `draw()`. It follows real time, except during a hit stop (`hitStop(ms)`, queued in `vStops`), when
  it stands still. Turns, input, timers and modals never read it, so nothing waits on it.
- **One action, one timeline.** `fxStart()` (in `act()`, `cast()` and `useAimedItem()`) starts it;
  `fxT()` is "now" on it and `beat(ms)` moves it on. Stamp every effect with `fxT()`, never `now()`,
  so it shows at the right moment: `attackMon` beats `FXC.lunge` before the impact, projectiles beat
  their flight time before the damage, the foes' turn starts `FXC.reply` later, and each attacker
  `FXC.step` after the one before. The timeline never runs more than `FXC.ahead` (700 ms) ahead.
- **Impacts.** `damageMon` calls `impactFx` (spark, knockback `_hit`, hit stop by kind; crits shake
  and kick), `killMon` calls `shatter` (the foe holds its pose until the blow lands, flashes, then
  bursts into its pixels), `hurtP` reacts the hero and kicks the view away from the attacker.
  `fxFrom` sets where a blast comes from (knockback and shatter direction); reset it after.
- **Pulls, charges and pounces (9.7)** call `slideTo(e, x0, y0, t, dur)` after moving the figure: the picture
  leaves the old tile at `t` and arrives `dur` ms later. `beat(dur)` with it so the blow lands on arrival.
  `chainFx` ties Chain hook's chain to the dragged foe. A new player action hurries slides to an end.
  Knockbacks set `_hold` instead: stay put until the impact time, then glide.
- `aside(ms, f)` plays `f`'s effects `ms` later without holding up what follows (ally bites and shots).
- Foes killed by a blow that has not landed yet stay in `FX.dead` and keep moving until it does; health bars
  use `_hp0` until `_hpT` for the same reason.
- **Monster moves (9.7).** `HART` (`data/figures.js`) holds the pictures of heroes, monsters and allies by sprite name (`artName(e)`):
  cube figures as `<name>3d`, and drawn strips only for Hell's foes. The drawn strips of everyone else went in 13.3.
  `monAnim(e, id, T)` starts a move at `fxT()`: call it before the `beat` its blow waits for. `bump()` plays
  `attack`, shots play `shoot`, `fire`, `cast` or `throw` and leave after `FXC.lunge`, bosses use `BOSS_T` and
  `PAT_ANIM`. A figure without a picture falls back to its 12x12 sprite in `SPR`. `mon-anim.js` is generated.
  `blinkTo` moves a blinking figure when the timeline gets there.
- **Hero moves (10.0).** Every hero move has 6 frames: two of windup, the blow, follow-through, two back to rest.
  `ART_T` times them, `HERO_T` in `data/figures.js` has the exceptions. `artWait(id, k)` is when frame k ends: an ability whose
  shot or roar must wait for the windup calls `beat(artWait(id, k))`. A crit winds up `CRIT_UP` ms longer.
  `enter` (next to `idle` and `walk`) is how a hero comes up on the start screen; the Knight has none and walks.
- **The hero's dodge (9.9).** `dodgeAnim(m)` plays `dodge` as m's blow lands, turned to m (`_art.face`, looks only).
  Several can wait in one turn, chained by `prev`; `artOn(e, t)` finds the one playing now.
- **Splitting slimes (9.8).** `splitFx(m, c)` plays the tear after the rules have made the new slime `c`. `c` stays
  hidden (`budding`) until it comes loose; `slimeArt` picks the smaller `slime1` and `slime2` by `gen`.
- **Status effects (9.8, `render/status.js`).** `statusOf(e, t)` reads what a figure suffers from; `statusBack` and
  `statusFront` draw it behind and over the figure in the figure's own pixels, `statusMarks` adds Zs, brackets and
  icons over everyone. Each fades in when the blow lands (`_hpT`, `_stT`). A stun passes its kind to `stunMon(m, n, kind)`
  or `stunLook` (`ice`, `net`, `web`, `trap`, else stars); `m.stk` is for pictures and hover text only, never for rules.
- Draw order: `juiceUnder` (floor rings, afterimages) before the figures, `juiceDead` with them,
  `juiceOver` (rings, spins, chains, zaps, sparks) after slashes. `shake(n)` replaces writing
  `FX.shake` directly so shakes land on the timeline.
- **Movement (7.6.1, 9.6).** `draw()` calls `moveFig` for every figure: a one-tile step glides at an even
  speed for `stepGap + MOVE.over` ms, a little longer than the time to the next step, so a walking figure
  never stands still between tiles. Lone steps play the same way. One-tile steps hop, lean and squash
  (`stepPose`); the hero raises dust. Set `_dx/_dy` to the tile for an instant move (blinks, leaps). The
  camera (`camX/camY`) springs after `P._dx` (`camFollow`) and snaps on a new floor or a jump over 6 tiles.
- **Walking (9.6, `player/walk.js`).** Keys, clicks, the held mouse button and the touch pad all go
  through one walk (`go`) at one pace: `STEP_MS` (100) a tile on every device. Never use a keyboard's own
  repeat (`e.repeat`), the frame rate or a setting for it. `pressDir` / `releaseDir` / `tapDir` / `walkTo`
  start one, `cancelWalk()` ends any; what is held stays dead until pressed again. Steps you did not
  press for are careful (`stepOk`), and `watchOut()` stops the walk when something new happens. Every
  step still calls `act()` or `waitOrDescend()`, so runs replay as before.
- **Diagonals (9.7).** Two held directions at right angles alternate single steps at `DIAG_MS` (75); there
  is no diagonal move in the rules. `stepDiag` makes `moveFig` aim the hero at the middle between the last
  two tiles, and those points form a straight line. Two such steps are one stride (`h0`, `hopT`, `foot`).
  `zigzag()` does the same for clicked paths.
- **Spamming.** `fxStart()` drops pending stops and sets `vFast`: the clock runs 2.5x until it is
  back on real time (1.25x on its own once no stop is pending), so nothing jumps. An action within
  `FXC.quick` (260 ms) of the last has its hit stops halved. `startBump` blends a new lunge from
  the old one's offset instead of restarting the wind-up.
- **Reduced motion** turns off every moving effect (each helper returns early); keep it that way
  for new effects (walking, lunges and the camera are not effects). `fxClear()` empties everything on a new floor.
- New ability: give it a look in `cast()` with these helpers (`ring`, `ringIn`, `spinFx`, `ghost`,
  `trail`, `motes`, `chainFx`, `zapFx`, `spark`) and `beat()` before damage that travels.

## Sound (7.7)

Every sound effect is made in code with Web Audio; only the music comes from files.

- **Recipes.** `SND` in `audio/sfx.js`: a list of layers (noise or oscillator, envelope, pitch
  sweep, filter, FM, vibrato, tremolo, drive) plus a loudness class `k`, pitch variation `pv`,
  reverb send `rv` and a repeat limit `cd`. `SNDG` holds each sound's gain, measured by
  `sound/calibrate.py` in the dev repo so every class plays at one loudness. After changing a
  recipe, run the calibration, rebuild the sound test page (`node sound/build.js`) and republish it.
- **Playing.** Call `snd(name, x, y, o)` from game code, never `sfx()` directly: it plays at
  `fxT()` (the impact on the effect timeline, plus hit stops still ahead), pans toward (x, y) and
  stays silent for foes out of sight. `o.now` plays at once (casting, menus, pickups). A sound
  can't repeat within its `cd` ms (so several foes hit at once make one sound) unless `o.force`;
  at most `SFXMAX` (24) voices play.
- **Where sounds come from.** Hits: `impactFx` via `hitSnd`. Kills: `killMon`. Hero hurt, blocks
  and low health: `hurtP`. Abilities: `finishCast` via `abilitySnd` and the `ABSND` map (`castSnd`
  lets a cast play its own sounds, as the barrage does, or swap in another, as essence powers do).
  Belt items: `packSnd` / `PACKSND`. Refusals: `say()` plays "denied". New ability or item: add it
  to the map. Heals of 10%+ of max health play "heal" in `healP`; the flask plays "flask" and sets
  `healQuiet` around its own `healP` so the two never stack.
- **Monsters (7.7.1).** `MVOICE` in `audio/game-audio.js` gives every monster type a voice kind
  and pitch; a kind has `m_<kind>_alert` (in `noticeP`), `_atk` (in `hitP`, `shootP`, `lobAt`)
  and `_die` (in `killMon`), played with `monSnd(m, ev)`. Alerts share the group `malert`, so a
  room waking makes one sound. Bosses roar (`b_<type>`) through `bossRoar` the first time they act
  in sight, when they quicken and as they die; boss moves have their own sounds in `bossAct` and
  `satanAct`. Warnings carry an optional `snd` for how they sound when they land (bombs
  'explosion', spears 'slam', spores and bile 'sporeBurst'); otherwise fire is 'hellfire', poison
  'sporeBurst' and the rest 'slam'. A new monster type needs an `MVOICE` entry (`tests/m77.py`
  checks every type), a new boss a `b_<type>` roar.
- **Music (13.4).** One track per place in `music/`. An area has `<area>-calm.mp3`, which never stops, and
  `<area>-drums.mp3`, drums and bass that join it while something hunts you, with `hit.mp3` at the start of the
  fight (13.5). A boss has `-calm` and `-fight` for its two halves; win and defeat are one file each. `musTick`
  in `audio/music.js` asks twenty times a second which track fits (`musPlace`) and whether it is a fight
  (`musLayer`); the rules know nothing of it. The files of a place play together, so a change is only a fade.
  `tools/build.js` puts the file list with hashes into `window.MUSIC`. A new file must loop exactly and carry
  0.5 s of the loop on both sides; its length goes into `TRACKS`. The portable file has no music.
  The opening and the King's death share one piece in five moods (`scene-*.mp3`, `SCENE_MIX`; `memory` is the heroes' stories): the scene sets `mood`.
- **Settings.** `VOL` (master, sfx, music, mute, steps) is saved as `ld_vol`; Footsteps are on by
  default. Audio starts on the first pointer or key press (browsers require one). TESTMODE records
  every requested sound in `sfxLog` (`__LD.snd()`), which `tests/m77.py` reads.

## Unlocks (7.0)

There is no meta currency. The hero never gets stronger between runs; feats widen the options.

- `FEATS` entries carry `u` (what they unlock: `ab:id`, `relic:id`, `mode:id`) and, for
  counted goals, `p` (`{ k: tally key, n: target, cls: hero only, life: counts across runs }`).
- Counted goals go through `tallySet(k, v)` / `tallyAdd(k)` in `world/run-end.js`, the one place
  that checks them. Run counts live in `RUN.tally`; the best value per feat in `META.prog`.
- `feat(id)` marks it done and calls `grant(u)`, which writes to the META lists above, shows an
  "UNLOCKED" banner and records it in `RUN.newUnl` for the end-of-run screen.
- Heroes are only freed from the Hollow King's cages (`k: 'cage'` items in the throne room; the
  King's death sets `RUN.freeOpts`; `openFree`/`pickFree` in `ui/modals.js` save META at once).
  With all six free the King gives a boss relic choice instead.
- Satan gate (8.0): `allFree()` in `world/run-end.js`. `resumePending()` opens the victory choice
  (claim or the Key to Hell) only when every hero is free (`allFree()`; `META.satanOpen` keeps it open for saves that had all six before the Dancer, 12.6); otherwise the King's fall calls
  `endRun('win')` and the player goes home. `pickFree` sets `RUN.freedNow`; `endRun` puts it in
  `campSummary.gem` so camp flashes that gem and flies it to its slot (once: `gemDone`).
- The Endless Deep was removed in 8.0. `loadRun` turns an old Endless run into a normal one, or
  ends it past floor 9; `fixMeta` drops `bestEndless` and `modes.endless`.
- Developer code (8.0): Settings has a code box; `UNLOCKALL` runs `devUnlockAll()` in `ui/camp.js`
  (every hero, feat and its unlock, E option, relic, the Arena and heat 10).
- `fixMeta` re-grants every finished feat's unlock on load, so new unlocks reach old saves.

## Camp is home (8.0)

- `boot()` loads a run only if one is under way (`ld_run` active). Otherwise it makes a fresh floor
  with `RUN.active = 0` as the backdrop and opens camp (on the Patch notes tab after an update).
  A first-ever player still starts in the tutorial.
- `closeModal()` will not close camp while no run is under way, and closing any other window with
  no run under way goes back to camp. Leaving camp for a run goes through `data-go` / `data-arena`
  or `leaveCamp()` (tutorial).
- Camp is the start screen and fills the window (`#modal[data-k='camp']`, `css/start.css`).
  `campHTML()` in `ui/start.js` builds it: top bar, last run or tutorial strip, page, bottom bar.
- The heroes stand on one canvas (`campCv`), kept over redraws by `startScene()`; `frame()` calls
  `drawStart()` instead of `draw()` while camp is open. It uses HART, PROPS, `wallTex` and
  `floorTex`, so new art shows up by itself. Pointing at a `data-show` row plays that move.
- Entrances: `CAMP_WAY` in `ui/start.js` (speed, jump height) with the figure's `enter` frames (hero
  only). Heights, the Mage's float, the undead and litter, and the wolf are added by `campRide()`.
- Perks sit beside what they improve by their `ab` (ability), `sub` (path) or neither (passive).
- One gem per hero (`GEMC` colours, drawn once and cached), lit when `META.unlocked[k]`.

## Anvils (8.0)

- Weapon and armour no longer drop (floors, chests, vaults, the Arena pit). `P.weapon` /
  `P.armor` (0-5) only grow at anvils: items `k: 'forge'` (blocking; `SPR.forge`). Map gen places
  one on about every other floor up to 9 (`RUN.anvilF`: never two floors in a row, never three
  without), always in a room's interior. The Arena raises one every 4th wave.
- `openForge` / `forgeStrike(k, roll)` / `forgeStop` in `ui/modals.js`. `FORGE_ODDS` are the
  chances of reaching +1..+5. The first strike locks the anvil to that item and records `o.start`;
  a success (`o.n` counts them) may be followed by another strike; a fail sets `o.broke` and puts
  the item back to `o.start`; stopping, or closing the window after a strike, sets `o.used`.
  `roll` is for tests only.

## Settings and text fields (7.1, 7.2)

- Card text (`d`) is one short line; edge cases go in an optional `x` (`pasx` for a hero's
  passive). `fullD(o)` joins them for tooltips and the hero sheet. An ability may put `{dmg}` in
  its text and give `dv()` (8.0, Fireball): `liveD(o, s)` fills in the current number on the
  buttons, camp loadouts and tooltips. `applySub` keeps `dv` when it copies `ABIL`. A path's SUBAB entry never
  inherits the base ability's `x`.
- Settings use their own localStorage keys, not META or the run. `ld_pad` = `right` puts
  `pad-right` on `body`; an inline script at the top of `<body>` applies it before the first
  frame. `openSettings()` lives in `ui/camp.js`.
- There is no walk speed setting (removed in 9.6; an old `ld_walk` key is ignored). Reduced motion
  (`reduced`) turns off shake, flashes, particles and hit stops, never walking, lunges or the camera, and
  must never change game speed or timing.
- Fullscreen (9.6): `setFull()` in `ui/camp.js`, from the top bar's button and Settings. Hidden where the
  browser has none (`canFull()`). `lockEsc()` asks for the Esc key (Keyboard Lock, Chromium only).
- Esc and C close any window in `CLOSES` (`ui/input.js`); choices the player owes stay open. Add new
  windows that may be closed to that list.
- Touch: a long press on anything with a `title` shows it in `#ltip` instead of pressing it
  (`ui/input.js`).

## Design rules

- **Nothing that heals can be used for free.** Every heal needs a real cost or trigger: a cooldown
  plus a fight, a kill, a consumable, or a per-floor cap. Idle farming of health must be impossible.
  The same goes for other resources. For example, kills of summoned minions don't refund anything.
- **Balance is decided by playtesting.** The bot sims are a sanity check for stalls, crashes and
  wild outliers, not the final word.
- Cursed relics carry a real downside, and they're the ones in the cursed pool. Since 9.9 they change how a run is
  played rather than trading stats. State they keep: `RUN.fT` (turn you arrived, Last candle), `RUN.fast` (floors
  without a flask, Starving sigil), `m.bled` (First blood, Glass blade). Every flask gained
  must go through `leechFlask`. Anything that costs health for power (`inkCost`, Soul tether) takes at least 4, more
  than a slain thrall heals, so nothing can be farmed.
- **Relic tiers.** Common relics are small and stack (each copy adds the effect again, up to `max`);
  rare ones shape a build and stack up to 2; legendary ones are one copy and deliberately too strong.
  `offerRelics(n, ex, {boss, noL, noPurse})` rolls a tier per offer (TUNE `leg`/`legB` for the
  legendary odds); when that tier has nothing left the offer is a `purse` (gold). Merchants and altars
  pass `noPurse`.
- **Guard meter** (`P.guard`, `addGuard`, `riposte` in `combat/damage.js`): damage avoided from real
  enemy attacks fills it at half its amount (9.4, `guardFill()`) (`msOk(src)`, the Brace rule: hazards never count). Full at
  `guardCap()` (20), the next hit of a `MARKK` kind spends it as bonus damage. A full meter never drains;
  otherwise it holds 10 turns out of a fight, then drains 1 a turn; it carries over between floors.

## Testing hook

Opening the game with `#ldtest` at the end of the address sets `TESTMODE`. This turns off the
modal click delay, skips the service worker, and puts a test API on `window.__LD` (see `boot.js`).
The bot and the mechanics tests live in the private dev repo. If you rename a function listed in
the hook, rename it there too.

## Keeping it fast

It's a turn-based game on a 48x30 grid, so the browser has plenty of headroom. Keep it that way:
- `draw()` runs every animation frame. Don't allocate big arrays or rebuild sprites there; use
  the caches in `render/sprite-cache.js`.
- Per-turn work (`computeFOV`, `flow`, monster AI) runs once per player action, so it can afford
  more. Still, avoid a full-map pathfinding search per monster per turn. Reuse `flow()` fields.
- Cap visual effects: particles and floats live in `FX` and should stay in the hundreds. A kill
  adds about 30-40 pixel particles; bosses keep about half their pixels.
- If something stutters, profile first (browser dev tools, Performance tab), then fix that spot.

## Code style

- Prettier with the settings in `.prettierrc` (single quotes, 110 columns). Run
  `npx prettier --write src` after big edits, or format the files you touched.
- Keep a file to one topic. When a file grows past about 1,500 lines, split it by topic and add
  the new file to `build.json`.
- Next cleanup targets, best done when next touched:
  - `genFloor` (about 1,400 lines in `world/mapgen.js`) should become one function per floor
    type and feature.
  - `cast()` (about 900 lines in `player/abilities.js`) should become one handler per ability,
    in a table keyed by ability id.

## The cube look

- `cubes/*.js`: photographed cube models, one per figure, a sheet of tiles per area (`tiles*`) and sheets of objects (`props*`); the page itself only has their measures, and `cubeFile` (render/cubes.js) fetches a picture when it is first wanted, hero and objects first. Until it is there, or without a connection, painted tiles and objects and plain 12x12 sprites show. The addresses carry a hash, and `sw.js` keeps the files across versions, so an update fetches only what changed. Made by `tools/cube-import.js`, read by `src/js/data/cube-art.js`, drawn by `render/cubes.js`. A figure `<name>3d` is used by itself; without one the drawn strip or sprite shows.
- `live/engine.js`, `live/models.js` (11.1): the models themselves and a small three.js camera. `render/live.js` lets the player's graphics card draw each frame of a figure once, when it is first wanted, at exactly the size on the screen, and keeps the most recent 220 MB. The photographs of figures in `cubes/` are only fetched when there is no usable graphics card (a test picture takes over 40 ms, or the card was lost three times). Made from `tools/live`: `build.sh` for the engine, `node tools/live/models.js <art-studio folder>` for the models. New or changed figures need both: the models here and the photographs. Tiles and objects are still pictures. `window.LIVE3D = 1` before the game starts forces it in a browser without a graphics card.
- `combat/facing.js`: where everyone looks, the ambush on sleepers (1.5x, `ambushMul`) and the Bone Warden's gaze. Foes notice all round, as before the cubes; the sight cones, doubt and backstabs of 11.0 are gone since 11.1 (Boris). `render/sight.js` draws it, `render/heading.js` turns the figures, `render/light.js` does torches and cast shadows.
- `player/walk.js`: walking speeds up (`RAMP`).
- `tools/live/mail.js`: the bones of Bone armour. `models.js` makes `necro_mail` from the Necromancer plus these parts; `artName` in `render/draw.js` picks it while `P.mail` holds. It has no photographs, so without a graphics card the pale overlay is drawn instead.
- `tools/live/spear.js` (11.8): the Beast tamer's throw and `tamer_bare`, the tamer without his spear. `artName` picks it from the moment the spear leaves the hand (`RUN.spear._t`). Without a graphics card he plays `attack` and keeps the spear in hand.
- `tools/live/dancer.js` (12.7): how the Dancer comes to the front of the start screen (`enter`; `CAMP_WAY.dancer` in `ui/start.js` has the same length).
- `tools/live/use.js` (11.7): pushing and using items, one set of poses for all six heroes, plus the things they hold. A new belt item: add its part and a `use_<item>` move there, rebuild the models, give it a time in `USE_AT` (`render/hands.js`: when it takes effect) and start its effect with `fxStart(); beat(useArt(k))`. These moves have no photographs: without a graphics card there is no pose and the effect comes at once.
- `ui/defeat.js`: `endRun('dead', cause, src)` remembers the fall in `fell`; the screen paints on the start screen's canvas in the look of that area.
- `ui/start.js`: the start screen draws the figures at full size from sheets of its own (`campCube`), let go when a run begins.
- `ui/testbar.js`: buttons for trying things out. Only in the test copy, `node tools/build.js --play <folder>`, which also opens all heroes and has its own saves (`ldall_`).

**What costs drawing time.** A sheet unpacks to 10 to 100 MB, so `makeSheet` (render/cubes.js) keeps each only a little
larger than it is drawn and makes it again after a zoom. Never draw a full sheet in a frame, and keep clips, gradients
and shadows that do not change in a small canvas (`poolPic`).

Figures look and move in four directions; the left view is photographed, never mirrored. The version with eight
directions and the eight-sided Crypt is commit 2fc6876 of the branch `cubes`.

## The opening

`src/js/ui/intro.js` shows it once, before the tutorial of a new player (`boot.js`), and holds its lines and sounds. The
pictures are `tools/live/intro.js`: a town, a mountain and the shots (`cuts`), all worked out from the time alone, built
into `live/engine.js` by `tools/live/build.sh`. `music.js` asks `intro` what to play. Without a graphics card it is left out. `storyShow` there is the player, also for the heroes' stories.

## The heroes' stories

`src/js/ui/origin.js`: `startRun(cls)` starts a normal run; the first with each hero begins with that hero's story (`META.told`,
set when it ends or is skipped). Lines, sounds and music moods are there, the pictures in `tools/live/origin.js` (`STORY`: one
method per picture, `<hero>_<picture>`). Shared with the bad endings (`ending.js`): `story.js` (a place under any light, the
camera, pictures that melt into each other), `places.js` (the seven places, whole and burnt, melted into few meshes, and
`Fire`) and `cast.js` (the heroes as children, the old hero, guards, townspeople, the dog).

## The Undead King's scenes

Looks only, except for the two rules below. `ui/throne.js`: the throne scene when he first wakes in your sight, and the
glimpse of the man for one turn (`MAN_ODDS`). `ui/finale.js`: his death and Satan's offer. The pictures are
`tools/live/throne.js`, `finale.js`, `king.js` and `satan.js`; `Stage` in `throne.js` is the base of all scenes.
- `lastFight()`: every hero is free (and none was freed in this run). He is drawn as a man and his death is the finale.
  Attacking Satan calls `dragDown()`, a recorded move: floor 11 at once, the boss relic is picked there. Without a
  graphics card, and with `#ldtest`, `openVictory` opens instead (`finaleNow`).
- Accepting calls `takeOffer()`, also recorded: the run ends at that moment (`endRun('offer')`, the win counts), then the
  ending plays over it: `tools/live/ending.js`, one per hero in that hero's own place, lines in `PROMISE`. Camp opens after it (`offerOver`).
- The run that frees the last hero ends as a win; Hell opens in the run after it.

### Hell since 13.6: the chase and the gate

`dragDown()` sets `RUN.chase`: floor 11 is the chase, floor 12 the gate, `hellC()` stays 10 (the Pit's look and music).
Without `RUN.chase` a saved run is in the old Hell (circles, `genPit`, `satanAct`), which nothing leads to any more.

- Chase (`world/chase.js`): `CMAP` is the map, `CWAY` Satan's road. `walkAct` moves him `CK.pace()` steps a turn; he is
  `m.inv` with `m.sty 'walk'`. Stops set `RUN.stops.dog / chain / fire`; `RUN.late` counts the turns he waits at the gate.
- Gate (`combat/gate-fight.js`): `m.sty 'gate'`, acts as for the King (`m.act`, `m.gate`). `RUN.gf.open` from 0 to 100; at
  100 `gateLost()` ends the run. `gateWind` picks a way out and gives at least the turns you need to get there (`canHold`),
  `gateCharge` lands from `goTurn`. Souls have `m.pry`. All numbers are in `GK` and `CK`, with `TUNE` names.
- Ending: `satanDown` -> `gateOver()` -> `guardShow()` -> `endRun('win')`. A run closed in between is ended by `chaseTurn`.
- The test copy's Scenes button plays all three.
