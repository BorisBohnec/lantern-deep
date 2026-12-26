/* ---------- the cube look: photographs of 3D models ---------- */
// figs: HART entries named <figure>3d. A sheet has cols cells a row; a cell holds only the part cut [x, y, w, h] of a
// frame full x full pixels. dirs: where the frames of each view begin [right, front, back, left].
// props: sheets { src, cols, at } of 192 pixel pictures. tiles: one sheet of S pixel tiles for each area, in the order of
// PALS; pools: lava, water, their banks and lava crust, for all of them. Without art the game keeps its drawn look.
// The art is in cubes/, made by tools/cube-import.js.
const CUBE_ART = { figs: {}, props: [], tiles: [], pools: null };
{
  const all = window.CUBES || {},
    area = ['tiles', 'tiles-caverns', 'tiles-forge', 'tiles-hall', '', 'tiles-arena'];
  CUBE_ART.tiles = area.map(k => all[k] || null);
  CUBE_ART.pools = all['tiles-pools'] || null;
  for (const k in all)
    if (k.startsWith('props')) CUBE_ART.props.push(all[k]);
    else if (!k.startsWith('tiles')) {
      CUBE_ART.figs[k] = all[k];
      all[k].id = k.slice(0, -2);
    }
  // The Necromancer wearing his bones: only the graphics card draws him (boned in render/draw.js). His horns need room.
  const N = CUBE_ART.figs.necro3d;
  if (N) CUBE_ART.figs.necro_mail3d = { ...N, id: 'necro_mail', cut: [0, 30, 240, 200], top: 1.3 };
  // The Beast tamer while his spear lies somewhere (unarmed in render/draw.js).
  const B = CUBE_ART.figs.tamer3d;
  if (B) CUBE_ART.figs.tamer_bare3d = { ...B, id: 'tamer_bare' };
}
