#!/usr/bin/env node
// Puts photographed cube models into cubes/, one script per figure, which the page loads before the game.
//
//   node tools/cube-import.js <figures.json>          every figure in it, with <id>.webp beside it
//   node tools/cube-import.js <id>.json [name]        one figure (a hero), with <id>.webp beside it
//   node tools/cube-import.js --sheet <props.json>    objects or an area's tiles (props*, tiles*)
//
// They are scripts and not plain pictures because a page opened from disk may not read the pixels of a picture file.
'use strict';
const fs = require('fs'), path = require('path');
const OUT = path.resolve(__dirname, '../cubes');
const json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const src = f => 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64');
const round = (v, n) => +v.toFixed(n);

// See src/js/data/cube-art.js for what the fields mean.
function entry(f) {
  const { fw, an, box: [x0, y0, x1, y1] } = f, { idle, walk, ...anims } = an;
  const size = round((fw * 2.02) / 192, 4), w = Math.min(fw, Math.max(x1 - x0, Math.min(y1 - y0, 70)) + 10);
  return {
    fw, full: fw, cols: f.cols, cut: f.cut || [0, 0, fw, fw], size, lift: f.lift ?? -0.327, top: f.top ?? round(((fw - 36 - y0) * size) / fw, 2),
    icon: f.icon || [Math.max(0, (x0 + x1 - w) >> 1), Math.max(0, y0 - 5), w], dirs: [0, 1, 2, 3].map(i => i * f.n), T: f.T, idle, walk, anims
  };
}
function save(name, art) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, name + '.js'), `(window.CUBES = window.CUBES || {})['${name}'] = ${JSON.stringify(art)};\n`);
  console.log(name);
}

const args = process.argv.slice(2), sheet = args[0] === '--sheet' && args.shift(), file = args[0];
const dir = path.dirname(file), id = path.basename(file, '.json'), f = json(file), pic = n => src(path.join(dir, n + '.webp'));
if (sheet) save(id, { ...f, src: pic(id) });
else if (f.an) save((args[1] || id) + '3d', { ...entry(f), src: pic(args[1] || id) });
else for (const k in f) save(k + '3d', { ...entry(f[k]), src: pic(k) });
