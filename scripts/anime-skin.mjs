// Sube a R2 el arte anime de Verano en Río para la skin animé del sitio (se desbloquea al terminar el viaje).
//   node scripts/anime-skin.mjs
// Claves fijas (no dependen del hash de publicación de verano/):
//   Renders/<gt>/Anime.webp        busto (cuadro 1 de busto-<gt>)     → retratos, caras, tarjetas
//   Renders/<gt>/AnimeCuerpo.webp  cuerpo entero (cuadro elegido)     → Frente4 / Unica4 / Pose4 / Brazos4
//   logos/verano/avion.webp        avión de la transición del inicio
// /media se cachea un año: si cambia una imagen, subir ANIME_V en layout.js.
import path from 'path';
import fs from 'fs';
import sharp from 'sharp';
import { putFile } from './lib/r2.mjs';

const IMG = path.resolve('propuestas/verano/sitio/img'), TMP = path.resolve('_tmp/anime-skin');
fs.mkdirSync(TMP, { recursive: true });
// Cuadro de cuerpo entero más de frente de cada uno (hoja entrenar del predio).
const CUERPO = {
  'Juan_Martinez4': 'entrenar-Juan_Martinez4-3', 'Ivan_Cabj_La12': 'arquero-noche-1', 'RS32-DaniStone': 'entrenar-RS32-DaniStone-2',
  'rivarola90': 'entrenar-rivarola90-2', 'Cabers14': 'entrenar-Cabers14-2', 'Huber236': 'entrenar-Huber236-3', 'Guiidow': 'entrenar-Guiidow-2',
  'menardi__14': 'entrenar-menardi__14-3', 'fedeavv9': 'entrenar-fedeavv9-3', 'BlackPanther-CG': 'entrenar-BlackPanther-CG-3', 'Daniel Osvaldo9': 'entrenar-Daniel Osvaldo9-3',
};
for (const [gt, cuerpo] of Object.entries(CUERPO)) {
  const b = path.join(TMP, `${gt}-busto.webp`), c = path.join(TMP, `${gt}-cuerpo.webp`);
  await sharp(path.join(IMG, `busto-${gt}-1.webp`)).webp({ quality: 88 }).toFile(b);
  await sharp(path.join(IMG, `${cuerpo}.webp`)).trim({ threshold: 1 }).webp({ quality: 88 }).toFile(c); // sin márgenes: el cuerpo llena el recuadro como los renders
  await putFile(b, `Renders/${gt}/Anime.webp`, 'image/webp');
  await putFile(c, `Renders/${gt}/AnimeCuerpo.webp`, 'image/webp');
  console.log('ok', gt);
}
const avion = path.join(TMP, 'avion.webp');
await sharp('propuestas/verano/sprites/avion-transicion-1.webp').resize({ width: 900 }).webp({ quality: 88 }).toFile(avion);
await putFile(avion, 'logos/verano/avion.webp', 'image/webp');
// Cartel del inicio (plantel en la cabina) y destino del vuelo (playa al atardecer).
for (const [src, key] of [['cabina-plantel', 'cartel-v2'], ['playa-dia', 'playa']]) {
  const f = path.join(TMP, `${key}.webp`);
  await sharp(path.join(IMG, `${src}.webp`)).resize({ width: 1440 }).webp({ quality: 80 }).toFile(f);
  await putFile(f, `logos/verano/${key}.webp`, 'image/webp');
}
fs.rmSync(TMP, { recursive: true, force: true });
console.log('Listo: Renders/<gt>/Anime*.webp y logos/verano/avion.webp');
