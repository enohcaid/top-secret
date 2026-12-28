#!/usr/bin/env node
// Conjunto de viaje de Verano (avión): el azul inventado pasa a negro con dorado (Juan, 2026-12-28: "cambialo todo"). Lee de img-antes-uniforme/ y escribe en sitio/img/.
import sharp from 'sharp'; import fs from 'fs';
sharp.cache(false);
const V = 'propuestas/verano/', I = V + 'sitio/img/', B = V + 'img-antes-uniforme/';
// zonas que NO se tocan, en fracción del ancho/alto [x0, y0, x1, y1]: pelo azul de Iván, manga azul de Daniel Osvaldo9
const NO = { 'cabina-plantel': [[.298, .355, .372, .47]], 'Ivan_Cabj_La12': [[0, 0, 1, .16]] };
const fs1 = fs.readdirSync(I).filter(f => /^sentado-.*\.webp$/.test(f) || f === 'cabina-plantel.webp');
for (const f of fs1) {
  if (!fs.existsSync(B + f)) fs.copyFileSync(I + f, B + f);
  const id = f.replace(/^sentado-|-[123]\.webp$|\.webp$/g, ''), no = NO[id] || [], cab = f.startsWith('cabina');
  const { data: d, info: { width: W, height: H, channels: C } } = await sharp(B + f).raw().toBuffer({ resolveWithObject: true });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (no.some(([a, b, c, e]) => x >= a * W && x < c * W && y >= b * H && y < e * H)) continue;
    const o = (y * W + x) * C, [r, g, b] = [d[o], d[o + 1], d[o + 2]], s = b - Math.max(r, g);
    if (b > 165 || (b > 130 && s > 75) || r > 125) continue;          // cielo, blancos, manga azul fuerte, piel
    const t = Math.max(0, Math.min(1, (s + (cab ? 2 : 6)) / 12)); if (!t) continue; // 0..1: cuánto azul/violeta tiene
    const k = (.35 * r + .45 * g + .2 * b) * .92, m = [k + 1, k, k];
    for (let c = 0; c < 3; c++) d[o + c] = Math.round(d[o + c] * (1 - t) + m[c] * t);
  }
  await sharp(d, { raw: { width: W, height: H, channels: C } }).webp({ quality: 88, alphaQuality: 92 }).toFile(I + f + '.tmp'); fs.renameSync(I + f + '.tmp', I + f);
}
console.log(fs1.length, 'imágenes');
