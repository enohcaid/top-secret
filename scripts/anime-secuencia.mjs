#!/usr/bin/env node
// Animación limitada estilo animé para el video del equipo (skin animé): en vez de un clip de video, 4 dibujos
// sucesivos del gesto de cada jugador, pedidos a ChatGPT en UNA sola imagen horizontal con los 4 en fila (en una misma imagen el personaje
// sale igual en los cuatro; en pedidos separados cambia). Se corta en cuadrantes, se saca el fondo magenta y los
// cuatro se recortan con el MISMO rectángulo (la unión de los cuatro), así no saltan entre dibujo y dibujo.
//   node scripts/anime-secuencia.mjs <gt> ...
// Entrada: Renders/<gt>/AnimeGesto.png (la pose final). Salida: Renders/<gt>/AnimeSeq-1..4.png (+ R2) y la hoja
// cruda en fuentes/anime-secuencia/<gt>-hoja.png. Después: scripts/video-plantel/anime-secuencia-sprites.mjs.
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { generateImage, deleteChatById, currentChatId } from './generate-image-chatgpt.mjs';
import { quitarMagenta } from './lib/gemini-web.mjs';
import { putFile } from './lib/r2.mjs';

// Mismos gestos que la pose animé de cada uno (propuestas/verano/generar.mjs GESTO_ANIME).
export const GESTOS = {
  Ivan_Cabj_La12: 'choca los dos puños con los guantes de arquero puestos frente al pecho',
  rivarola90: 'entrelaza las manos detrás de la nuca con los codos bien abiertos',
  Cabers14: 'hace el gesto de silencio con el índice sobre los labios y apoya la otra mano en la cintura',
  Huber236: 'pone las manos en la cintura (brazos en jarra) e infla el pecho',
  Guiidow: 'se toca la sien con el dedo índice (gesto de "cabeza") con media sonrisa',
  menardi__14: 'señala hacia el cielo con los dos dedos índices, brazos levantados',
  Juan_Martinez4: 'se acomoda con la mano izquierda la cinta de capitán amarilla en el brazo derecho',
  'RS32-DaniStone': 'se tapa la boca con la mano derecha y apoya la otra mano en la cintura',
  'Daniel Osvaldo9': 'hace el saludo militar llevándose la mano derecha recta a la frente',
  fedeavv9: 'abre los dos brazos en cruz y grita festejando un gol',
  'BlackPanther-CG': 'levanta los dos pulgares hacia arriba con los brazos al frente',
  gualichoo: 'se acomoda el afro rubio hacia atrás con las dos manos',
};

const prompt = gt => `Generá UNA imagen ya, sin hacer preguntas. FORMATO: HORIZONTAL 3:2 (1536x1024).
Es una HOJA DE ANIMACIÓN animé: CUATRO dibujos en UNA FILA, de izquierda a derecha, uno al lado del otro, del MISMO personaje de la imagen adjunta (misma cara, pelo, piel, uniforme, número en el short, botines, mismo estilo de dibujo animé 2D con contorno de tinta y cel-shading). Son cuatro momentos sucesivos de un mismo movimiento: ${GESTOS[gt]}.
- Primero, a la izquierda (1): de pie relajado, brazos sueltos al costado, mirando apenas hacia un costado.
- Segundo (2): anticipación — gira la cabeza hacia la cámara y empieza el movimiento.
- Tercero (3): el movimiento a mitad de camino, con un poco de exageración animé (ropa y pelo acompañan).
- Cuarto, a la derecha (4): el gesto completo, EXACTAMENTE como en la imagen adjunta.
MUY IMPORTANTE: en los cuatro el personaje tiene el MISMO tamaño, cuerpo ENTERO de la cabeza a los botines, de frente, ocupando casi TODO el alto de la imagen (la cabeza arriba, los botines abajo), centrado en su columna y con los pies a la MISMA altura; solo se mueven brazos, cabeza y torso. Sin bordes, sin líneas divisorias, sin números ni texto. FONDO: color MAGENTA puro liso (#FF00FF) en toda la imagen, sin degradé ni sombras; nada del personaje es magenta.`;

const pedidos = process.argv.slice(2);
if (!pedidos.length) { console.log('uso: node scripts/anime-secuencia.mjs <gt> ...'); process.exit(1); }
const CRUDO = path.resolve('fuentes/anime-secuencia');
fs.mkdirSync(CRUDO, { recursive: true });
const browser = await chromium.connectOverCDP('http://localhost:9222');
const page = await browser.contexts()[0].newPage();
page.setDefaultTimeout(0);
const res = [];
try {
  for (const gt of pedidos) {
    const ref = path.resolve('Renders', gt, 'AnimeGesto.png');
    if (!GESTOS[gt] || !fs.existsSync(ref)) { res.push(`FALTA ${gt} (sin gesto o sin AnimeGesto.png)`); continue; }
    const hoja = path.join(CRUDO, `${gt}-hoja.png`);
    if (!fs.existsSync(hoja) || process.env.FORCE === '1') {
      // ChatGPT con adjunto transparente: se aplana sobre magenta para que entienda el fondo
      const adj = path.join(CRUDO, `${gt}-ref.png`);
      await sharp(ref).flatten({ background: '#FF00FF' }).png().toFile(adj);
      let ok = false;
      for (let intento = 1; intento <= 2 && !ok; intento++) {
        console.log(`\n==== ${gt} (intento ${intento}) ====`);
        try {
          const { filename } = await generateImage(page, { date: `anime-seq-${gt}` }, 'seq', prompt(gt), { freshChat: true, excludeSrcs: [], attachments: [adj] });
          fs.renameSync(path.join('Renders/Daily News', filename), hoja);
          ok = true;
        } catch (e) { console.log('  Error:', e.message.split('\n')[0]); }
        await deleteChatById(page, currentChatId(page)).catch(() => {});
      }
      fs.rmSync(adj, { force: true });
      if (!ok) { res.push(`FALTA ${gt}`); continue; }
    }
    await cortar(gt, hoja);
    res.push(`OK ${gt}`);
  }
} finally { await page.close().catch(() => {}); }
console.log('\n===== RESUMEN =====\n' + res.join('\n'));
process.exit(0);

// Columnas → sin magenta → mismo recorte para los cuatro (unión de lo opaco) → AnimeSeq-1..4.png
async function cortar(gt, hoja) {
  // Cuatro columnas (en fila: cada dibujo queda con casi todo el alto de la imagen; en 2x2 quedaban chicos)
  const m = await sharp(hoja).metadata(), w = Math.floor(m.width / 4), h = m.height;
  const capas = [];
  for (const [i, [x, y]] of [[0, 0], [w, 0], [2 * w, 0], [3 * w, 0]].entries()) {
    const q = await sharp(hoja).extract({ left: x, top: y, width: w, height: h }).png().toBuffer();
    capas[i] = await quitarMagenta(q, { recortar: false });
  }
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (const b of capas) {
    const { data, info } = await sharp(b).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++)
      if (data[(y * info.width + x) * 4 + 3] > 60) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  const pad = 6, rect = { left: Math.max(0, x0 - pad), top: Math.max(0, y0 - pad) };
  rect.width = Math.min(w, x1 + pad + 1) - rect.left; rect.height = Math.min(h, y1 + pad + 1) - rect.top;
  for (const [i, b] of capas.entries()) {
    const dest = path.resolve('Renders', gt, `AnimeSeq-${i + 1}.png`);
    await sharp(b).extract(rect).png().toFile(dest);
    await putFile(dest, `Renders/${gt}/AnimeSeq-${i + 1}.png`);
  }
  console.log(`  ${gt}: 4 dibujos ${rect.width}x${rect.height}`);
}
