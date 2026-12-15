#!/usr/bin/env node
// Poses animé del video del equipo (skin animé): propuestas/verano/gen/gesto-<gt>.png (fondo magenta) →
// Renders/<gt>/AnimeGesto.png (fondo transparente, recortado) + R2. Después: POSE=AnimeGesto prep.mjs y web-assets.mjs.
//   node scripts/anime-gestos.mjs [gt ...]
import fs from 'fs';
import sharp from 'sharp';
import { putFile } from './lib/r2.mjs';
const G = process.argv.slice(2).length ? process.argv.slice(2) : ['Juan_Martinez4', 'Ivan_Cabj_La12', 'rivarola90', 'Cabers14', 'Huber236', 'Guiidow', 'menardi__14', 'RS32-DaniStone', 'Daniel Osvaldo9', 'fedeavv9', 'BlackPanther-CG'];
for (const gt of G) {
  const src = `propuestas/verano/gen/gesto-${gt}.png`;
  if (!fs.existsSync(src)) { console.log('falta', src); continue; }
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    // "magentidad": cuánto más altos son R y B que G (el fondo es #FF00FF con un leve degradé)
    const m = Math.min(r, b) - g;
    let a = m > 120 ? 0 : m < 60 ? 255 : Math.round(255 * (120 - m) / 60);
    let rr = r, bb = b;
    if (m > 20) { const tope = Math.max(g, Math.min(r, b) - m * .9); rr = Math.min(r, tope + (r - Math.min(r, b))); bb = Math.min(b, tope + (b - Math.min(r, b))); }  // saca el tinte magenta del borde
    out[j] = rr; out[j + 1] = g; out[j + 2] = bb; out[j + 3] = a;
  }
  const dest = `Renders/${gt}/AnimeGesto.png`;
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).trim({ threshold: 1 }).png().toFile(dest);
  await putFile(dest, dest);
  const m = await sharp(dest).metadata(); console.log(`${gt}: ${m.width}x${m.height}`);
}
