#!/usr/bin/env node
// Centra la CABEZA en Renders/<gt>/AnimeCuerpo.webp (skin animé). Los cuerpos animé están recortados al contorno, y
// con un brazo levantado o un objeto a un costado la cabeza quedaba corrida en las fichas de la cancha de
// convocatoria (que muestran la parte de arriba, centrada). Agrega margen transparente del lado que haga falta.
// Después: subir ANIME_V en anime.js.
//   node scripts/anime-centrar.mjs [gt ...]   (sin argumentos: todo CON_ANIME)
import fs from 'fs';
import sharp from 'sharp';
import { putFile } from './lib/r2.mjs';
sharp.cache(false);  // en Windows, sharp deja el archivo abierto y no se puede reescribir
const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/';
const anime = fs.readFileSync('anime.js', 'utf8');
const TODOS = [...anime.match(/CON_ANIME = new Set\(\[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
const G = process.argv.slice(2).length ? process.argv.slice(2) : TODOS;
for (const gt of G) {
  const f = `Renders/${gt}/AnimeCuerpo.webp`;
  if (!fs.existsSync(f)) { const r = await fetch(MEDIA + encodeURI(f) + '?v=' + Date.now()); if (!r.ok) { console.log('falta', f); continue; } fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); }
  const back0 = `Renders/${gt}/anime-v1/AnimeCuerpo-sin-centrar.webp`;
  const orig = fs.existsSync(back0) ? fs.readFileSync(back0) : fs.readFileSync(f);
  const { data, info } = await sharp(orig).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  let top = H; for (let k = 0; k < W * H; k++) if (data[k * 4 + 3] > 128) { top = Math.floor(k / W); break; }
  // centro de la cabeza: promedio de las columnas opacas en la franja de la cabeza (del tope al 9% del alto)
  // por fila, el tramo opaco más largo (la cabeza; una mano levantada al costado es un tramo aparte y más corto)
  let sx = 0, n = 0;
  for (let y = top; y < Math.min(H, top + H * .09); y++) {
    let best = [0, 0], ini = -1;
    for (let x = 0; x <= W; x++) { const op = x < W && data[(y * W + x) * 4 + 3] > 128; if (op && ini < 0) ini = x; if (!op && ini >= 0) { if (x - ini > best[1] - best[0]) best = [ini, x]; ini = -1; } }
    if (best[1] > best[0]) { sx += (best[0] + best[1]) / 2; n++; }
  }
  const cx = sx / n, izq = cx, der = W - cx, pad = Math.round(Math.abs(izq - der));
  if (pad < W * .02) { console.log(gt, 'ya centrado'); continue; }
  const back = `Renders/${gt}/anime-v1/AnimeCuerpo-sin-centrar.webp`;
  fs.mkdirSync(`Renders/${gt}/anime-v1`, { recursive: true }); if (!fs.existsSync(back)) fs.writeFileSync(back, orig);
  const out = await sharp(orig).extend({ left: izq < der ? pad : 0, right: izq < der ? 0 : pad, background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 88 }).toBuffer();
  fs.writeFileSync(f, out); await putFile(f, f, 'image/webp');
  console.log(`${gt}: cabeza en ${Math.round(cx)}/${W} → +${pad}px ${izq < der ? 'izquierda' : 'derecha'}`);
}
