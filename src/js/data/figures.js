/* ---------- the pictures of all figures ---------- */
// Every figure by sprite name: cube models as <name>3d (cube-art.js), and Hell's foes as drawn strips (mon-anim.js).
// A figure shows its 12x12 sprite (sprites.js) until its cubes are there.
const HART = Object.assign({}, MON_ANIM, CUBE_ART.figs);
// When each frame of a hero's six-frame move ends (ms), where it is not ART_T (render/draw.js). Effects wait for these
// (artWait), and moves with more frames are timed by them too.
const HERO_T = {
  knight: { bash: [70, 170, 235, 390, 620, 860] },
  rogue: { attack: [30, 60, 150, 270, 350, 430], coin: [60, 120, 190, 280, 370, 460] },
  pyro: { ball: [90, 300, 370, 500, 640, 740], mshield: [60, 170, 320, 430, 520, 600] },
  berserker: { cry: [70, 170, 290, 420, 530, 620], blust: [70, 190, 320, 440, 560, 660] },
  necro: { attack: [30, 60, 130, 270, 350, 430] },
  tamer: { sic: [40, 90, 220, 330, 400, 460] },
  dancer: {
    attack: [30, 60, 150, 270, 350, 430],
    slip: [30, 60, 200, 290, 360, 430],
    swap: [30, 70, 180, 270, 370, 470],
    finale: [40, 90, 250, 400, 520, 700],
    sweep: [30, 60, 200, 330, 410, 520]
  }
};
// Coin shot: where the flicked coin glints (tiles out from and above the hero) and when (ms).
const COIN_AT = [0.49, 0.93, 280];
