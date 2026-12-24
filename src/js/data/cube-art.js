/* ---------- the cube look: photographs of 3D models ---------- */
// figs: HART entries named <figure>3d. A sheet has cols cells a row; a cell holds only the part cut [x, y, w, h] of a
// frame full x full pixels. dirs: where the frames of each view begin [side, front, back, front quarter, back quarter].
// props and tiles: { src, cols, at } with 192 pixel pictures and S pixel tiles. Without art the game keeps its drawn look.
// The art is in cubes/, made by tools/cube-import.js.
const { props: CUBE_PROPS = null, tiles: CUBE_TILES = null, ...CUBE_FIGS } = window.CUBES || {};
const CUBE_ART = { figs: CUBE_FIGS, props: CUBE_PROPS, tiles: CUBE_TILES };
