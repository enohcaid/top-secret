#!/usr/bin/env node
// Retrato de la skin animé (Renders/<gt>/Anime.webp) = primer cuadro del retrato de Verano con el uniforme oficial. Huber236 y zPibu__ usan el
// suyo (sitio-*) porque en el sitio tienen otro look. El anterior queda en Renders/<gt>/anime-v2/.  Uso: --subir. Después: subir ANIME_V en anime.js.
import fs from 'fs'; import { putFile } from './lib/r2.mjs';
const P = 'propuestas/verano/sprites/busto-', SITIO = ['Huber236', 'zPibu__'], M = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/';
const G = ['Juan_Martinez4', 'Ivan_Cabj_La12', 'rivarola90', 'Cabers14', 'Nahuel-Perez-1', 'TP-MADLIONSYT', 'Huber236', 'Guiidow', 'menardi__14', 'zPibu__', 'RS32-DaniStone', 'Daniel Osvaldo9', 'Starkhei', 'fedeavv9', 'BlackPanther-CG', 'gualichoo'];
for (const gt of G) {
  const f = `Renders/${gt}/Anime.webp`, v = `Renders/${gt}/anime-v2/Anime.webp`;
  if (!fs.existsSync(v)) { fs.mkdirSync(`Renders/${gt}/anime-v2`, { recursive: true }); if (fs.existsSync(f)) fs.copyFileSync(f, v); else fs.writeFileSync(v, Buffer.from(await (await fetch(M + encodeURI(f) + '?v=prev')).arrayBuffer())); }
  fs.copyFileSync(`${P}${SITIO.includes(gt) ? 'sitio-' : ''}${gt}-1.webp`, f);
  if (process.argv.includes('--subir')) await putFile(f, f, 'image/webp');
}
console.log(G.length, 'listos');
