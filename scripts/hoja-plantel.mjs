// Hojas de referencia del plantel para fotos grupales con ChatGPT (que acepta pocos adjuntos por mensaje):
// grillas de 3x2 renders Frente4 con el gamertag y el número debajo de cada uno.
//   node scripts/hoja-plantel.mjs <salida-base> gt1 gt2 ...   → <salida-base>-1.png, -2.png … (6 por hoja)
import sharp from 'sharp';
import path from 'path';
import { ROSTER_T5 } from '../roster.js';

const [base, ...gts] = process.argv.slice(2);
const TW = 400, TH = 600, ROT = 56, COLS = 3, POR = 6;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
for (let h = 0; h * POR < gts.length; h++) {
  const grupo = gts.slice(h * POR, h * POR + POR), filas = Math.ceil(grupo.length / COLS);
  const capas = [];
  for (const [i, gt] of grupo.entries()) {
    const x = (i % COLS) * TW, y = Math.floor(i / COLS) * (TH + ROT);
    const img = await sharp(path.resolve('Renders', gt, 'Frente4.png')).resize({ width: TW, height: TH, fit: 'contain', background: '#202020' }).flatten({ background: '#202020' }).toBuffer();
    capas.push({ input: img, left: x, top: y });
    const num = ROSTER_T5.find(p => p.key === gt)?.num ?? '';
    const svg = `<svg width="${TW}" height="${ROT}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#000"/><text x="50%" y="38" font-family="Arial" font-size="28" font-weight="bold" fill="#fff" text-anchor="middle">${esc(gt)} · #${esc(String(num))}</text></svg>`;
    capas.push({ input: Buffer.from(svg), left: x, top: y + TH });
  }
  const out = `${base}-${h + 1}.png`;
  await sharp({ create: { width: TW * COLS, height: filas * (TH + ROT), channels: 3, background: '#000' } }).composite(capas).png().toFile(out);
  console.log(out, grupo.join(', '));
}
