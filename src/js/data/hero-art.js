/* ---------- hand-drawn hero art (9.1) ---------- */
// Drawn in the Lantern Deep art studio. One PNG strip per hero: frame 0 is the default pose. anims
// lists the strip frames each animation plays after it: windup, action, recover, and a 4th if one was
// drawn. fw is the frame size in pixels, size the figure's height in tiles, lift how far its feet sit
// above the usual spot (tiles). A hero without art here keeps its old 12x12 sprite.
// Since 9.6 every hero uses the animated set.
// 'off' = the old 12x12 sprites, 'drawn' = the studio art below, 'anim' = the animated set in hero-anim.js.
const HERO_ART_SET = 'anim';
const HERO_ART = {
  knight: {
    fw: 32,
    size: 1.01,
    lift: 0,
    anims: {
      attack: [1, 2, 3],
      bash: [4, 5, 6],
      charge: [7, 8, 9],
      stance: [10, 11, 12],
      hook: [13, 14, 15]
    },
    src: 'data:image/png;base64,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'
  }
};
// Every figure with a strip, by sprite name: the heroes, and since 9.7 the monsters and allies (mon-anim.js).
const HART = Object.assign(
  {},
  HERO_ART_SET === 'anim' ? HERO_ANIM : HERO_ART_SET === 'drawn' ? HERO_ART : {},
  MON_ANIM,
  CUBE_ART.figs
);
