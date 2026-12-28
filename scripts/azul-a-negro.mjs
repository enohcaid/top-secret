#!/usr/bin/env node
// Hojas de Verano que ya tienen el corte oficial y solo fallan en el color: el azul pasa a negro neutro, sin generar nada.
//   node scripts/azul-a-negro.mjs <id>…   gen/<id>.png → gen/oficial/<id>.png
import sharp from 'sharp';
for (const id of process.argv.slice(2)) {
  const { data: d, info } = await sharp(`propuestas/verano/gen/${id}.png`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let o = 0; o < d.length; o += 3) {
    const [r, g, b] = [d[o], d[o + 1], d[o + 2]];
    if (Math.min(r, b) - g > 45 || b < r + 6 || b < g + 6 || r > 120) continue; // fondo magenta, piel, dorado o claros
    const k = Math.round((.35 * r + .45 * g + .2 * b) * .95); d[o] = k + 1; d[o + 1] = k; d[o + 2] = k;
  }
  await sharp(d, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toFile(`propuestas/verano/gen/oficial/${id}.png`); console.log('OK', id);
}
