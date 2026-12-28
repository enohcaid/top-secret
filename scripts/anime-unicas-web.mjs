#!/usr/bin/env node
// Pasa Renders/<gt>/AnimeUnica5.png (scripts/anime-unicas.mjs) a la skin: AnimeCuerpo.webp, 900 px de alto y con la CABEZA
// centrada (las fichas de la cancha muestran la parte de arriba, centrada). CARA = x del centro de la cara en la imagen de 1024.
// La versión anterior queda en Renders/<gt>/anime-v2/.   node scripts/anime-unicas-web.mjs [--subir]   Después: subir ANIME_V en anime.js.
import fs from 'fs';
import sharp from 'sharp';
import { putFile } from './lib/r2.mjs';
sharp.cache(false);
const CARA = { 'Juan_Martinez4': 478, 'rivarola90': 521, 'Cabers14': 490, 'Huber236': 512, 'Guiidow': 482, 'RS32-DaniStone': 508, 'fedeavv9': 516, 'BlackPanther-CG': 521,
  'Nahuel-Perez-1': 501, 'TP-MADLIONSYT': 542, 'zPibu__': 549, 'Starkhei': 531, 'gualichoo': 512, 'Daniel Osvaldo9': 529, 'menardi__14': 501 };
const nada = { r: 0, g: 0, b: 0, alpha: 0 }, SUBIR = process.argv.includes('--subir');
for (const [gt, cara] of Object.entries(CARA)) {
  const d = `Renders/${gt}/`, f = d + 'AnimeCuerpo.webp', v = d + 'anime-v2/';
  if (!fs.existsSync(v + 'AnimeCuerpo.webp')) { fs.mkdirSync(v, { recursive: true }); fs.copyFileSync(f, v + 'AnimeCuerpo.webp'); }
  const { data, info } = await sharp(d + 'AnimeUnica5.png').trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true });
  const cx = cara + info.trimOffsetLeft, izq = cx, der = info.width - cx, pad = Math.round(Math.abs(izq - der));
  const lado = await sharp(data).extend({ left: izq < der ? pad : 0, right: izq < der ? 0 : pad, background: nada }).png().toBuffer();
  fs.writeFileSync(f, await sharp(lado).resize({ height: 900 }).webp({ quality: 90 }).toBuffer());
  if (gt === 'Huber236') fs.writeFileSync(d + 'AnimeDePie.webp', await sharp(await sharp(d + 'AnimeDePie5.png').trim({ threshold: 1 }).toBuffer()).resize({ height: 900 }).webp({ quality: 90 }).toBuffer());
  console.log(gt, info.width, 'pad', izq < der ? 'izq' : 'der', pad);
  if (SUBIR) await putFile(f, f, 'image/webp');
}
if (SUBIR) for (const gt of [...Object.keys(CARA), 'Ivan_Cabj_La12']) await putFile(`Renders/${gt}/AnimeDePie.webp`, `Renders/${gt}/AnimeDePie.webp`, 'image/webp');
