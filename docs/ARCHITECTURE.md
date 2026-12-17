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

## Layout

```
src/
  index.html        page markup, with markers the build fills: <!-- @fonts -->, /* @css */, /* @js */
  fonts.html        the two fonts as embedded data (Pixelify Sans, Rubik)
  build.json        which CSS and JS files go in, in order
  css/game.css      all styles
  js/
    core/util.js         tiny helpers: $, R (random), ri, pick, shuffle, I (tile index), man, cheb, clamp, cap; TESTMODE
    data/sprites.js      PAL palette, SPR 8x8 pixel sprites, rc() recolour
    data/monsters.js     MON stats, spawn pools, bosses, Hell circles, biomes and themes
    data/heroes.js       CLASSES, ABIL abilities, SUBS paths, ESS essences, PERKS, and helpers that read them
    data/relics.js       RELICS (cursed ones have cursed: 1), CURSES (heat), BOONS, FEATS (with unlocks)
    data/items.js        SHOP stock, PACK/BELT items, belt helpers, item sprites (ISPR)
    data/notes.js        NOTES patch notes, shown in game and turned into CHANGELOG.md
    core/state.js        global state (META, RUN, P, tiles, seen, vis, FX), lookups (monAt, itemAt, hasR),
                         derived player stats (atkP, defP, critP, dodgeP), TUNE()
    render/juice.js      game feel (7.6): the effect timeline (fxT, beat), hit stop, shake, kick, sparks,
                         rings, afterimages, pixel shatters, and the drawing for them
    audio/sfx.js         sound engine (7.7): every sound's recipe (SND), synthesis, reverb, limiter,
                         volumes (VOL); the sound test page in the dev repo plays this same file
    audio/game-audio.js  sound in the game: saved volumes (ld_vol), audio start on first input, snd()
                         timed to the effect timeline, ability and belt sound maps, footsteps
    core/save.js         GAMEVER, localStorage saves, fixMeta (profile migration), packRun/runDoc
    render/art.js        image art (8.1): PNG strips packed from src/art, frames, looks, icons; hero attack plays
    render/sprite-cache.js  sprite and icon caches
    world/mapgen.js      bfs/flow fields, addMon, makeElite, genFloor (all floor types, rooms, vaults, puzzles), secret rooms
    world/companions.js  tamer beasts, pets, soulbond traits, Kindred, thralls, Bone champion
    world/run.js         line of sight and FOV, newRun, loadRun, enterFloor, descend, path choice, Hell dressing
    world/satan.js       Satan's arena, seals, braziers and attack patterns
    world/run-end.js     feats, unlocks (grant, tallySet), rewards, endRun, victory, Arena waves
    world/turn.js        endTurn (the turn loop), resumePending, act (player input -> action), traps, stairs
    world/interact.js    items, relics gained, pickups, pushing crates, vault puzzles, interact()
    combat/allies.js     companion and thrall movement, targeting and attacks
    combat/damage.js     floating text, healing, damage to the player and to monsters, kills, XP and levels, melee
    combat/monster-ai.js monster movement, sight, alertness, specials and boss attacks, monAct
    player/abilities.js  aiming, targets(), cast() for every ability, sacrifice and essences
    player/belt.js       flasks and belt items
    player/walk.js       click-to-walk pathing
    ui/modals.js         modal open/close, relic, Kindred and perk choices
    ui/shop.js           merchant, peddler, altars
    ui/tutorial.js       the practice floor
    ui/camp.js           Help, camp screen, loadouts, unlocks
    ui/hud.js            message log, side panel, ability buttons, mobile HUD, hero screen
    render/draw.js       zoom and resize, tile and sprite drawing, frame() / draw() each animation frame
    ui/input.js          keyboard, mouse, touch and buttons
    boot.js              starts the game; the #ldtest test hook
  art/
    art.json        the image art groups (folder, frame size, foot row, drawn size in tiles, frame names)
    heroes/         one PNG strip per hero id (knight, rogue, pyro, berserker, necro, tamer): 4 frames of 32x32
    monsters/       one PNG strip per monster id (rat, bat, goblin, skel, archer, ... damned, mimic, frostfang):
                    idle, windup, attack, recovery
    bosses/         the 7 bosses (warden, spore, tyrant, king, cerberus, minotaur, satan): 4 frames of 64x64
    icons/          item and relic icons under their sprite names (potion, gold, coin, heart2...): 64x64
    props/          chests, keg, brazier, altar, tomb and the decor candle, bones, mushroom, crystal: 96x96
    terrain/        floor textures (crypt_stone, fungal_earth, hell_ashstone, ice_snow...) and wall_stone: 32x32
    liquids/        lava and water: 28x28 (their dark frame cut off, so pools read as one surface)
tools/build.js      the build (it also packs src/art into the page)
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
| `META` | The player's profile: unlocked heroes (`unlocked`), E options (`abUn`), relics (`relicsUnlocked`), `boons`, `modes` (arena), feats and their best progress (`feats`, `prog`), heat, stats | `ld_meta` in localStorage |
| `RUN` | The current run: floor, monsters, items, relics, turn, mode | `ld_run` (via `packRun`) |
| `P` | The hero in the current run (stats, perks, abilities, cooldowns) | inside the run save |
| `tiles`, `seen`, `fstyle` | The floor's map arrays (48x30) | inside the run save |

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
- Stuns (7.3): `m.stun` is how many enemy turns a foe loses. It counts down at the start of the
  foe's turn in `endTurn()`, not in `monAct()`, and a stun applied since the last count (`m.stunN`)
  holds once, so the foe is still stunned during the player's next turn. Apply stuns with
  `stunMon()`, or set `m.stunN = 1` beside a direct `m.stun` write.
- Ability rules are checked one by one in the dev repo's `tests/m73.py`; run it after changing any.
- Iron stance (7.5): `endTurn()` runs `worldTurn()` twice while `P.stance` is on. The second run
  sets `RUN.extraT`; on it player cooldowns, stun countdowns and the Guard idle count hold, so all
  three still count in the player's own turns.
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
  3rd level) and small ones (`sm: 1` in PERKS) otherwise; `off: 1` perks are never offered. Picks owed
  from before 7.9 have no level and count as big. Runs saved before 7.9 are migrated once (`RUN.m79`):
  level L becomes 2L-1 with its XP progress kept.
- Fireball (8.0) is instant: its warnings use `t: RUN.turn`, so `worldTurn()` lands them in the
  casting turn, before foes act (burn 3 is set first, so a foe takes its first burn tick that turn).
- Berserker rage looks: `rageLook()` adds `+r1`/`+r2`/`+r3` to the hero sprite name at 5/10/15 rage
  (sprites recoloured with `rc` in `data/sprites.js`).
- Ability text: card text (`d`) carries the key numbers, multipliers always with one decimal
  (`1.5x`, `2.0x`); `x` only for edge cases. Boris keeps the master copy in the Sheet
  "Lantern Deep ability text".
- Randomness goes through `R()` (`Math.random`), `ri(a, b)`, `pick(list)` and `shuffle(list)`.

## Adding content: where it goes

| To add | Data | Behaviour |
| --- | --- | --- |
| A monster | `MON` entry in `data/monsters.js` (n, hp, atk, def, xp, sp, flags, `note` for the bestiary), plus a spawn pool | Sprite in `SPR` (`data/sprites.js`); special moves in `combat/monster-ai.js` |
| A hero ability | `ABIL` entry in `data/heroes.js` (n, d, cd, r, and tg: none, foe, tile, line, area, ally, pet or corpse) | Targets in `targets()`, effect in `cast()` (`player/abilities.js`) |
| A perk | `PERKS` entry (id, cls, n, d, max; optional sub, ab, ap, dsub) | Read it with `P.perks.id` where it matters |
| A path (subclass) | `SUBS`, `SUBAB`, `SUBPERK` in `data/heroes.js` | `applySub` rebuilds ABIL from the `ABIL0` snapshot |
| A relic | `RELICS` in `data/relics.js` (id, n, ic, d, tier c/r/l/x, max copies; cursed: 1) | `hasR('id')` says you carry it, `relN('id')` how many copies; scale the effect by copies. `d` describes one copy |
| A belt item or shop ware | `data/items.js` | Use in `player/belt.js` |
| A floor feature or puzzle | — | `genFloor` in `world/mapgen.js`; interaction in `world/interact.js` |
| A beast for the tamer | `BEAST`, `SBT` traits in `world/companions.js`; `ESS` essence in `data/heroes.js` | `essCast` in `player/abilities.js` |
| Patch notes | Top of `NOTES` in `data/notes.js`, newest first | Shown once to every player after an update |
| Image art (PNG) | A strip in a folder listed in `src/art/art.json`, named after the sprite (e.g. `heroes/knight.png`) | Used wherever that sprite name is drawn; see "Image art" below |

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
- **Pulls and pushes** set `_hold` on the moved figure so it stays put until the impact time.
- Draw order: `juiceUnder` (floor rings, afterimages) before the figures, `juiceDead` with them,
  `juiceOver` (rings, spins, chains, zaps, sparks) after slashes. `shake(n)` replaces writing
  `FX.shake` directly so shakes land on the timeline.
- **Movement (7.6.1).** `draw()` calls `moveFig` for every figure instead of an exponential slide:
  each move is a tween from the drawn position to the new tile, as long as the time since that
  figure's last move (`MOVE.min`-`MOVE.max`, 55-120 ms), linear when moves chain, never more than
  `MOVE.lag` (1.25) tiles behind. One-tile steps hop, lean and squash (`stepPose`); the hero raises
  dust. Set `_dx/_dy` to the tile for an instant move (blinks, leaps). The camera (`camX/camY`)
  springs after `P._dx` (`camFollow`) and snaps on a new floor or a jump over 6 tiles.
- **Spamming.** `fxStart()` drops pending stops and sets `vFast`: the clock runs 2.5x until it is
  back on real time (1.25x on its own once no stop is pending), so nothing jumps. An action within
  `FXC.quick` (260 ms) of the last has its hit stops halved. `startBump` blends a new lunge from
  the old one's offset instead of restarting the wind-up.
- **Reduced motion** turns off every moving effect (each helper returns early); keep it that way
  for new ones. `fxClear()` empties everything on a new floor.
- New ability: give it a look in `cast()` with these helpers (`ring`, `ringIn`, `spinFx`, `ghost`,
  `trail`, `motes`, `chainFx`, `zapFx`, `spark`) and `beat()` before damage that travels.

## Image art (8.1)

Sprites can be PNG art instead of 8x8 text rows. `src/art/art.json` lists groups: a folder of PNG
strips (frames side by side, all one size), the frame size, the foot row (last pixel row of the
feet), the drawn size in tiles and `lift` (tiles above the floor, for flyers); `each` overrides
foot, size and lift per sprite. Every PNG becomes the sprite named after its file, so
`heroes/knight.png` replaces `SPR.knight` and `monsters/orc.png` replaces `SPR.orc` everywhere:
the map, cages, pets and thralls, afterimages, kill shatters, the side panel and camp icons. Names
without art still use `SPR` (as of 8.5: the wolf and thralls, the chain and books decor, traps).

- **Build.** `tools/build.js` decodes each PNG (8-bit, no npm packages), keeps a palette (alpha cut
  at 128) and one byte a pixel (two past 255 colours, so quantize packs to 255 first: it halves the
  size), and writes them into `ART_DATA` in
  `render/art.js` (the `/* @art */ {}` marker). The game builds canvases at once, nothing loads
  later, so icons and tests never race an image.
- **Names.** `base+look~b@frame`: `berserker+r2~b@1` is the berserker strip with rage look 2
  (`ART_LOOK`, colour change per palette entry), bloodied speckles (`~b`, low health) and frame 1.
- **Drawing.** `spr()` hands art sprites to `artDraw`: the frame is drawn `size` tiles tall with
  the feet where 8x8 sprites put theirs, from a copy scaled up by whole pixels and smoothed down,
  so pixels stay even at any zoom. Hit flashes use a white copy. `artIcon` crops the first frame to
  the figure for 40 px icons.
- **Hero plays.** Hero strips have 4 frames: ready (standing), windup, action, recover.
  `heroAnim('hit')` in `attackMon` and `heroAnim(id, castAt.t)` in `finishCast` start a play from
  `ANIM` (`full` 1-2-3 or `chop` 1-3) chosen in `HERO_ANIM` per hero (an ability id can override,
  as `whirl` does). The windup lasts `FXC.lunge`, so the action frame lands on the impact; hit stops
  hold it, since plays run on the presentation clock. `heroFrame(t)` adds `@frame` to the hero's
  sprite name in `ent()`. The state is `P._anim` (never saved); reduced motion plays nothing.
- **Monster and ally plays (8.2).** `figAnim(e, name, play)` / `figFrame(e, t)` are the general
  form (the hero calls go through them); monsters and allies use `ANIM.full`. `hitP` starts it after
  the reply step, so the attack frame lands on the impact; `shootP` and `lobAt` give art monsters a
  `FXC.lunge` windup before the shot or throw leaves (monsters without art, or reduced motion, shoot
  at once as before); `hitAlly` keeps a running play; `allyBite` plays for pets and thralls. Kills of
  art monsters shatter into the art's pixels (`artShatter`).
- **Sizes.** Monster sizes came from their old 12x12 sprites (same area, 15% bigger, as the heroes),
  so a rat stays smaller than an orc; bosses got another 25% so they loom. Tune them in `art.json`
  `each`.
- **Uneven frames (8.4).** GPT sometimes draws the frames of one strip at different sizes. `each` can
  carry `fs` (a drawing scale per frame) and `ff` (a feet row per frame); `artDraw` uses them, so the
  figure keeps one size through its play. The dev repo's `prep_monsters.py --fix` works them out from
  each frame's pixel count against the strip's median.
- **Packing.** Strips with at most 255 colours (all of them; the prep scripts quantize) store runs of
  clear pixels as 0 and the run length (`rle`), which halves the page's art.
- **Bosses' moves (8.4).** `figAnim` also runs on boss specials: `summon` (any summoner), `fireFan`,
  `warnArea` with a source (Mother Spore, Forge Tyrant, Satan's burst), the Warden's shield, the
  Minotaur's paw and charge, the Hollow King's and Cerberus's rage and the King's darkness, and
  Satan's patterns and imps.
- **Icons and props (8.4).** Item and relic icons (64x64) and props (96x96) are single-frame strips;
  on the map they are drawn like any sprite (items at 0.82 scale), in the side panel, shops and camp
  through `icon()` (`artIcon` crops to the figure, `artBox`). Decor (`decoSprite`) uses art the same
  way, darkened unless it gives light.
- **Floor textures (8.4).** `FLOOR_ART` in `render/art.js` gives each biome (`bioNow()`) a weighted
  list of textures; `floorArt(bi, noise)` picks one per tile and `floorDraw` paints it, then multiplies
  it by the biome's floor colour for the light the tile gets (`PALS[bi].fl` from dark to lit, `mf`
  when only remembered) times `FLOOR_K`, so every biome and Hell circle keeps its tint and the lantern
  still lights the room. `FLOOR_DIM` darkens glowing or bright sets (ember, ice). Special floor styles
  (`fstyle`) still draw on top.
- **Walls, lava and water (8.5).** `texDraw(name, px, py, T, colour, k)` paints a texture on whole
  pixels and multiplies it by a colour; floors, walls and liquids all go through it. `wallDraw` uses
  `wall_stone` multiplied by the biome's wall colours (`PALS[bi].wa`, `mw`, `WALL_K`) and darkens the
  face above a floor; cracked walls still get their drawn crack. `lavaDraw` multiplies the lava by a
  warm colour that pulses with the old sine; `waterDraw` lights the water by the lantern and keeps
  the shimmer lines. Each falls back to the drawn tile when its art is missing.
- **Adding art.** Drop the PNG in a group's folder (or add a group to `art.json`), rebuild. A strip
  must be exactly `frame` px tall and a whole number of frames wide; the build stops otherwise.
  Boris's original packs (source sheets, previews, the scripts that cleaned them) are in the dev
  repo under `art/`.

## Sound (7.7)

Every sound is made in code with Web Audio; there are no audio files.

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
- **Settings.** `VOL` (master, sfx, music, mute, steps) is saved as `ld_vol`; Footsteps are on by
  default. Audio starts on the first pointer or key press (browsers require one). TESTMODE records
  every requested sound in `sfxLog` (`__LD.snd()`), which `tests/m77.py` reads.

## Unlocks (7.0)

There is no meta currency. The hero never gets stronger between runs; feats widen the options.

- `FEATS` entries carry `u` (what they unlock: `ab:id`, `relic:id`, `boon:id`, `mode:id`) and, for
  counted goals, `p` (`{ k: tally key, n: target, cls: hero only, life: counts across runs }`).
- Counted goals go through `tallySet(k, v)` / `tallyAdd(k)` in `world/run-end.js`, the one place
  that checks them. Run counts live in `RUN.tally`; the best value per feat in `META.prog`.
- `feat(id)` marks it done and calls `grant(u)`, which writes to the META lists above, shows an
  "UNLOCKED" banner and records it in `RUN.newUnl` for the end-of-run screen.
- Heroes are only freed from the Hollow King's cages (`k: 'cage'` items in the throne room; the
  King's death sets `RUN.freeOpts`; `openFree`/`pickFree` in `ui/modals.js` save META at once).
  With all six free the King gives a boss relic choice instead.
- Satan gate (8.0): `allFree()` in `world/run-end.js`. `resumePending()` opens the victory choice
  (claim or the Key to Hell) only when every hero is free; otherwise the King's fall calls
  `endRun('win')` and the player goes home. `pickFree` sets `RUN.freedNow`; `endRun` puts it in
  `campSummary.gem` so camp flashes that gem and flies it to its slot (once: `gemDone`).
- The Endless Deep was removed in 8.0. `loadRun` turns an old Endless run into a normal one, or
  ends it past floor 9; `fixMeta` drops `bestEndless` and `modes.endless`.
- Developer code (8.0): Settings has a code box; `UNLOCKALL` runs `devUnlockAll()` in `ui/camp.js`
  (every hero, feat and its unlock, E option, relic, boon, the Arena and heat 10).
- `fixMeta` re-grants every finished feat's unlock on load, so new unlocks reach old saves.

## Camp is home (8.0)

- `boot()` loads a run only if one is under way (`ld_run` active). Otherwise it makes a fresh floor
  with `RUN.active = 0` as the backdrop and opens camp (on the Patch notes tab after an update).
  A first-ever player still starts in the tutorial.
- `closeModal()` will not close camp while no run is under way, and closing any other window with
  no run under way goes back to camp. Leaving camp for a run goes through `data-go` / `data-arena`
  or `leaveCamp()` (tutorial).
- Camp's header (`gemsHTML()`): the title and one pixel gem per hero (`GEMC` colours, drawn once
  to a canvas and cached), lit when `META.unlocked[k]`.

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
- `ld_walk` = `slow` / `normal` / `fast` sets the walk speed (`WALK_MS` in `core/util.js`:
  ms per click-to-walk step and per held-move step). Reduced motion (`reduced`) only turns
  animation off and must never change game speed or timing.
- Touch: a long press on anything with a `title` shows it in `#ltip` instead of pressing it
  (`ui/input.js`).

## Design rules

- **Nothing that heals can be used for free.** Every heal needs a real cost or trigger: a cooldown
  plus a fight, a kill, a consumable, or a per-floor cap. Idle farming of health must be impossible.
  The same goes for other resources. For example, kills of summoned minions don't refund anything.
- **Balance is decided by playtesting.** The bot sims are a sanity check for stalls, crashes and
  wild outliers, not the final word.
- Cursed relics carry a real downside, and they're the ones in the cursed pool.
- **Relic tiers.** Common relics are small and stack (each copy adds the effect again, up to `max`);
  rare ones shape a build and stack up to 2; legendary ones are one copy and deliberately too strong.
  `offerRelics(n, ex, {boss, noL, noPurse})` rolls a tier per offer (TUNE `leg`/`legB` for the
  legendary odds); when that tier has nothing left the offer is a `purse` (gold). Merchants and altars
  pass `noPurse`.
- **Guard meter** (`P.guard`, `addGuard`, `riposte` in `combat/damage.js`): damage avoided from real
  enemy attacks fills it (`msOk(src)`, the Mana shield rule: hazards never count). Full at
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
