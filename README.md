# Lantern Deep: the cube version

**This is a side version, on the branch `cubes`.** The main game is on [`main`](https://github.com/BorisBohnec/lantern-deep/tree/main) and does not change with it. Here the heroes and monsters are cube models, and there are new rules: everyone moves and strikes in eight directions, ambushes, monsters that look where they face, the Bone Warden's gaze, walking that speeds up. It keeps its own saves.

**To play it:** [download this branch](https://github.com/BorisBohnec/lantern-deep/archive/refs/heads/cubes.zip), unzip it and open `index.html`. Keep the `cubes` folder beside it. The links under Play below are for the main game.

**The art** is in `cubes/`, put there by `tools/cube-import.js`. To bring in changes from the main game, merge it and run `node tools/build.js`.

# The main game

A turn-based roguelite dungeon crawler. Pick one of six heroes, descend through a crypt, fungal caverns and an ember forge to the Hollow King, and spend embers at camp to unlock upgrades, heroes and relics. After the King you can take the Endless Deep, or use the Key to Hell he drops: nine circles of Hell, each with its own rules, and Satan waiting at the bottom. The Arena is a quick wave-survival mode. Each of the six heroes has a signature ability and three flex abilities to choose from at camp. Heat levels 1 to 10 add curses for harder runs.

## Play

**In the browser:** https://borisbohnec.github.io/lantern-deep/

**Install it as an app:** open the link above in Edge or Chrome and click the **Install** icon in the address bar (or menu → *Apps* → *Install Lantern Deep*). You get its own window and a Start-menu icon, and it works offline.

**Portable single file:** download [`LanternDeep-portable.zip`](https://github.com/BorisBohnec/lantern-deep/raw/main/LanternDeep-portable.zip), extract it anywhere (desktop, USB stick) and double-click `LanternDeep-portable.html`. It opens in your browser, needs no install or internet, and your browser keeps the saves.

## Controls

- Arrow keys or WASD to move, hold to keep walking, hold two for a diagonal; walk into a monster to attack
- **Space** waits a turn (or takes the stairs). Nothing moves until you do, so let monsters walk into your reach and strike first
- Mouse wheel or + / − to zoom
- Click a tile to walk there, or hold the mouse button to keep walking toward the cursor. Any walk stops by itself when a new monster appears or you are hit
- The button in the top bar turns on fullscreen
- Q for your hero's signature ability and E for the flex ability you picked at camp. On the stairs down to floor 5 you pick one of two paths for your signature ability (Warden or Executioner, Assassin or Bounty hunter, and so on) for the rest of the run; 1 drinks a healing flask, 2–4 use your belt (bombs, knives, nets, caltrops, vials, draughts, horns, scrolls)
- New players start on a practice floor that shows every trick; open it again from the **Tutorial** button at camp or in **Help**
- Press **Help** in game for everything else

## Building from source

The game lives in `src/`, split by topic. Run `node tools/build.js` (or `npm run build`) to rebuild `index.html`, the portable file and `CHANGELOG.md`. No packages need installing. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for where everything lives and how to add to it.

## Patch notes

See [CHANGELOG.md](CHANGELOG.md), or the **Patch notes** tab at camp in the game.
