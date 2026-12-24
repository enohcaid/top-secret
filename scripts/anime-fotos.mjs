// Sube a R2 las fotos del sitio redibujadas en animé (skin animé, ver anime.js → FOTOS).
//   node scripts/anime-fotos.mjs                     sube todas las de propuestas/verano/gen/sitio-<nombre>.png
//   node scripts/anime-fotos.mjs hero-t5=sitio-hero-t5-v2 escudo   elige versión (archivo de gen/ sin .png)
// Claves: logos/anime/<nombre>.webp (nuevas; no se pisa ninguna foto original).
// /media se cachea un año: si se resube una, subir ANIME_V en anime.js.
import path from 'path';
import fs from 'fs';
import sharp from 'sharp';
import { putFile } from './lib/r2.mjs';

const GEN = path.resolve('propuestas/verano/gen'), TMP = path.resolve('_tmp/anime-fotos');
const NOMBRES = ['hero-t5', 'duo-t5-k2', 'duo-t5-medio-ataque-v2', 'duo-t5-defensa-v2', 'duo-t5-arco-lateral-v2', 'duo-t5-k2-defensa', 'duo-t5-k2-defensa-v2', 'duo-t5-extremos', 'duo-t5-lateral-medio', 'duo-t5-medio-ataque-v3', 'duo-t5-arco-lateral-v3',
  'solo-reclutamiento', 'manada-t5-v3', 'manada-t5-v4', 'manada-t5-v5', 'duo-t5-amigos', 'manada-t5-v6', 'duo-t5-amigos-pantera', 'manada-t5-v7', 'duo-t5-reencuentro', 'duo-t5-coordinador', 'manada-t5-v8', 'vestuario-kits', 'detalle-k1', 'detalle-k2-v3', 'detalle-gk', 'escudo'];
fs.mkdirSync(TMP, { recursive: true });

const pedidos = process.argv.slice(2).length ? process.argv.slice(2) : NOMBRES;
for (const p of pedidos) {
  const [nombre, archivo = 'sitio-' + nombre] = p.split('=');
  const src = path.join(GEN, archivo + '.png');
  if (!fs.existsSync(src)) { console.log('falta', src); continue; }
  const out = path.join(TMP, nombre + '.webp');
  if (nombre === 'escudo') {
    // Fondo magenta → transparente (con borde suave), recortado y centrado en 900x900.
    const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i += 4) {
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      const d = Math.hypot(255 - r, g, 255 - b); // distancia al magenta puro
      if (d < 90) data[i + 3] = 0;
      else if (d < 150) { data[i + 3] = Math.round(255 * (d - 90) / 60); if (r > g + 60 && b > g + 60) { data[i] = data[i + 2] = Math.min(r, b, g + 60); } }
    }
    const recorte = await sharp(data, { raw: info }).png().toBuffer().then(b => sharp(b).trim().png().toBuffer());
    await sharp(recorte).resize(860, 860, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .extend({ top: 20, bottom: 20, left: 20, right: 20, background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 90 }).toFile(out);
  } else {
    const m = await sharp(src).metadata();
    const vertical = m.height > m.width;
    await sharp(src).resize(vertical ? 1024 : 1536, vertical ? 1536 : 1024, { fit: 'cover' }).webp({ quality: 84 }).toFile(out);
  }
  await putFile(out, `logos/anime/${nombre}.webp`, 'image/webp');
  console.log('ok', nombre, '←', archivo);
}
fs.rmSync(TMP, { recursive: true, force: true });
