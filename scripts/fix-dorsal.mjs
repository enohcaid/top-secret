#!/usr/bin/env node
/**
 * Cambia el dorsal de un jugador en imágenes ya aprobadas (edición puntual con ChatGPT vía CDP).
 * Guarda cada resultado al lado como <archivo>.nuevo.png para revisarlo antes de reemplazar.
 *
 *   node scripts/fix-dorsal.mjs --quien "el arquero pelado con barba (adri_cai)" --de 99 --a 32 \
 *        Renders/adri_cai/Frente4.png Renders/adri_cai/Unica4.png logos/duos/duo-arqueros.png
 *
 * Los archivos dentro de Renders/<jugador>/ se tratan como PNG transparentes.
 * Después: revisar, reemplazar, webp + subir a R2, subir RENDER_V (plantilla, convocatoria, index-home)
 * y, si cambió Unica4, regenerar la foto grupal con `node scripts/plantel-foto-t4.mjs`.
 */
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { generateImage, deleteChatById, currentChatId } from './generate-image-chatgpt.mjs';
import { generarConGeminiWeb, quitarMagenta, FONDO_MAGENTA } from './lib/gemini-web.mjs';
// MOTOR=gemini: por Gemini web cuando ChatGPT no tiene cupo. Los PNG transparentes van sobre fondo magenta y el
// resultado vuelve al tamaño original, sin recortar (mismo encuadre que la original).
const GEMINI = process.env.MOTOR === 'gemini';

const argv = process.argv.slice(2);
const opt = k => { const i = argv.indexOf(k); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const WHO = opt('--quien'), FROM = opt('--de'), TO = opt('--a');
const FILES = argv;
if (!WHO || !FROM || !TO || !FILES.length) {
  console.error('Uso: node scripts/fix-dorsal.mjs --quien "<descripción (gamertag)>" --de <n> --a <n> <archivos...>');
  process.exit(1);
}

const prompt = f => {
  const transparent = /(^|[\\/])Renders[\\/]/.test(f);
  return `Editá la imagen adjunta con un cambio mínimo: en el short de ${WHO}, el número "${FROM}" tiene que pasar a ser "${TO}", en color BLANCO (igual que el número original, NUNCA dorado ni amarillo), con el mismo estilo tipográfico, tamaño y posición. Si ese número aparece también en otro lugar de SU uniforme, cambialo igual. No toques a ningún otro jugador ni ningún otro detalle: misma cara, pose, encuadre, colores, iluminación y fondo.${transparent ? ' El fondo tiene que seguir siendo PNG transparente (canal alfa real), sin agregar fondo de color.' : ''} Mismo tamaño y proporción que la original.

Generá la imagen ahora.`;
};

// Pega sobre la original solo los píxeles alrededor de los números blancos (el viejo de la original y el nuevo de
// Gemini) en la franja del short. Devuelve PNG.
async function parcheNumero(original, nuevo) {
  const a = await sharp(original).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = a.info.width, H = a.info.height, N = W * H;
  const b = await sharp(nuevo).resize(W, H, { fit: 'fill' }).ensureAlpha().raw().toBuffer();
  let top = H, bot = 0; for (let k = 0; k < N; k++) if (a.data[k * 4 + 3] > 128) { const y = (k / W) | 0; if (y < top) top = y; if (y > bot) bot = y; }
  const y0 = Math.round(top + (bot - top) * .42), y1 = Math.round(top + (bot - top) * .7);
  const blanco = (d, k) => d[k * 4] > 185 && d[k * 4 + 1] > 185 && d[k * 4 + 2] > 185 && d[k * 4 + 3] > 200;
  const m = new Uint8Array(N);
  for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const k = y * W + x; if (blanco(a.data, k) || blanco(b, k)) m[k] = 1; }
  // los botines/medias blancos quedan fuera de la franja; se descartan manchas sueltas chicas
  const R = 7, dil = new Float32Array(N);
  for (let y = y0 - R; y < y1 + R; y++) for (let x = 0; x < W; x++) {
    if (y < 0 || y >= H) continue; let v = 0;
    for (let dy = -R; dy <= R && !v; dy += 1) for (let dx = -R; dx <= R; dx += 1) { const yy = y + dy, xx = x + dx; if (yy >= 0 && yy < H && xx >= 0 && xx < W && m[yy * W + xx] && dx * dx + dy * dy <= R * R) { v = 1; break; } }
    dil[y * W + x] = v;
  }
  const out = Buffer.from(a.data);
  for (let k = 0; k < N; k++) { const t = dil[k]; if (!t) continue; for (let c = 0; c < 4; c++) out[k * 4 + c] = Math.round(a.data[k * 4 + c] * (1 - t) + b[k * 4 + c] * t); }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
}

const browser = await chromium.connectOverCDP('http://localhost:9222', { timeout: 30000 });
const page = await browser.contexts()[0].newPage();
page.setDefaultTimeout(0);
const out = [];
for (const file of FILES) {
  const dest = file.replace(/\.png$/i, '.nuevo.png');
  if (fs.existsSync(dest)) { out.push('= ' + dest); continue; }
  let ok = false;
  for (let a = 1; a <= 2 && !ok; a++) {
    console.log(`\n==== ${file} (intento ${a}) ====`);
    try {
      if (GEMINI) {
        const transp = /(^|[\\/])Renders[\\/]/.test(file);
        const meta = await sharp(file).metadata();
        const tmp = path.resolve('fuentes', 'gemini-crudos', 'dorsal-entrada.png'); fs.mkdirSync(path.dirname(tmp), { recursive: true });
        if (transp) await sharp(file).flatten({ background: '#FF00FF' }).png().toFile(tmp); else fs.copyFileSync(file, tmp);
        const texto = prompt(file).replace(/ El fondo tiene que seguir siendo PNG transparente[^.]*\./, ' ' + FONDO_MAGENTA + ' (el fondo magenta de la imagen se mantiene igual).').replace('Generá la imagen ahora.', '');
        const buf = await sharp(await generarConGeminiWeb(page, [tmp], texto)).resize(meta.width, meta.height, { fit: 'fill' }).png().toBuffer();
        fs.writeFileSync(dest.replace(/\.nuevo\.png$/, '.gemini.png'), transp ? await quitarMagenta(buf, { recortar: false }) : buf);
        // Solo se toma de Gemini la zona del número (el resto queda idéntico a la original: cara, kit, luz).
        fs.writeFileSync(dest, await parcheNumero(file, transp ? await quitarMagenta(buf, { recortar: false }) : buf));
        ok = true; continue;
      }
      const { filename } = await generateImage(page, { date: 'dorsal-' + path.basename(path.dirname(file)) + '-' + path.basename(file, '.png') }, 'fix', prompt(file), { freshChat: true, excludeSrcs: [], attachments: [path.resolve(file)] });
      const gen = path.join('Renders/Daily News', filename);
      // igual que con Gemini: de la imagen nueva solo se toma la zona del número
      if (/(^|[\\/])Renders[\\/]/.test(file)) { fs.writeFileSync(dest, await parcheNumero(file, fs.readFileSync(gen))); fs.unlinkSync(gen); } else fs.renameSync(gen, dest);
      ok = true;
    } catch (e) { console.log('  Error:', e.message.split('\n')[0]); }
    if (!GEMINI) await deleteChatById(page, currentChatId(page)).catch(() => {});
  }
  out.push(`${ok ? 'OK' : 'FALTA'} ${file}`);
}
await page.close();
console.log('\n===== RESUMEN =====\n' + out.join('\n'));
process.exit(0);
