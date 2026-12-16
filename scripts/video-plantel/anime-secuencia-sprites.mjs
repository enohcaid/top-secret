#!/usr/bin/env node
// Hoja de cuadros (sprite) del video del equipo en modo animé a partir de los 4 dibujos de scripts/anime-secuencia.mjs
// (Renders/<gt>/AnimeSeq-1..4.png): animación limitada "en tres" (cada dibujo se sostiene varios cuadros), como el
// animé de TV, en vez de un clip de video. Mismo formato que web-assets.mjs (22 celdas de 480x854) y el mismo
// encuadre final que prep.mjs (la última celda es la ficha de la grilla).
//   VER=anime-v4 node scripts/video-plantel/anime-secuencia-sprites.mjs <gt> ...
// Si cambian los dibujos de alguien, subir VER (y ANIME_VER en video-equipo.js): /media se cachea un año.
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { putFile } from '../lib/r2.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '../..');
const VER = process.env.VER;
if (!VER) { console.log('falta VER (p. ej. VER=anime-v4)'); process.exit(1); }
const W = 1080, H = 1920, SP = { n: 22, cols: 6, fw: 480, fh: 854 };
// Qué dibujo va en cada celda: 1 relajado, 2 anticipación, 3 a mitad, 4 gesto completo (se sostiene hasta el final).
const DIBUJO = [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4];
// Cámara: arranca un poco más cerca y se abre hasta el encuadre final en la celda 10 (como el clip de antes).
const ZOOM = DIBUJO.map((_, i) => 1 + .22 * Math.max(0, 1 - i / 9) ** 2);

const fondo = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
<linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1250"/><stop offset=".38" stop-color="#5A2470"/><stop offset=".7" stop-color="#22143A"/><stop offset="1" stop-color="#140B26"/></linearGradient>
<radialGradient id="s" cx="50%" cy="36%" r="55%"><stop offset="0" stop-color="#FF8A5B" stop-opacity=".55"/><stop offset=".55" stop-color="#B83C7A" stop-opacity=".22"/><stop offset="1" stop-color="#B83C7A" stop-opacity="0"/></radialGradient>
<pattern id="p" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="2" fill="#FFB23F" fill-opacity=".08"/></pattern></defs>
<rect width="100%" height="100%" fill="url(#l)"/><rect width="100%" height="100%" fill="url(#s)"/><rect width="100%" height="100%" fill="url(#p)"/></svg>`);

// Un dibujo sobre el fondo, con el mismo encuadre que prep.mjs (alto 2700, hasta 65% si es ancho; arriba en y=230).
async function placa(png) {
  const m = await sharp(png).metadata();
  const scale = Math.max(Math.min(2700 / m.height, (W - 60) / m.width), .65 * 2700 / m.height);
  const big = await sharp(png).resize({ height: Math.round(m.height * scale) }).png().toBuffer();
  const bm = await sharp(big).metadata();
  const cw = Math.min(bm.width, W);
  const pl = await sharp(big).extract({ left: Math.round((bm.width - cw) / 2), top: 0, width: cw, height: Math.min(H - 230, bm.height) }).png().toBuffer();
  const pm = await sharp(pl).metadata();
  return sharp(fondo).composite([{ input: pl, left: Math.round((W - pm.width) / 2), top: 230 }]).png().toBuffer();
}

const OUT = path.join(ROOT, 'fuentes/video-plantel/web', VER);
fs.mkdirSync(OUT, { recursive: true });
const rows = Math.ceil(SP.n / SP.cols);
for (const gt of process.argv.slice(2)) {
  const src = [1, 2, 3, 4].map(i => path.join(ROOT, 'Renders', gt, `AnimeSeq-${i}.png`));
  if (!src.every(f => fs.existsSync(f))) { console.log('sin secuencia (correr anime-secuencia.mjs):', gt); continue; }
  const placas = await Promise.all(src.map(placa));
  const cells = await Promise.all(DIBUJO.map(async (d, i) => {
    const z = ZOOM[i], w = Math.round(W / z), h = Math.round(H / z);
    // el acercamiento apunta a la cara/pecho (tercio de arriba), como los clips
    const left = Math.round((W - w) / 2), top = Math.round((H - h) * .25);
    return sharp(placas[d - 1]).extract({ left, top, width: w, height: h }).resize(SP.fw, SP.fh).toBuffer();
  }));
  const out = path.join(OUT, gt + '.webp');
  await sharp({ create: { width: SP.cols * SP.fw, height: rows * SP.fh, channels: 3, background: '#140B26' } })
    .composite(cells.map((b, i) => ({ input: b, left: (i % SP.cols) * SP.fw, top: Math.floor(i / SP.cols) * SP.fh })))
    .webp({ quality: 72 }).toFile(out);
  if (process.env.SUBIR !== '0') await putFile(out, `video-equipo/${VER}/${gt}.webp`);
  console.log(`${gt}: ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
}
