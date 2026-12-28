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
import { quitarMagenta, quitarMagentaPuro } from './lib/gemini-web.mjs';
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
  // 2026-12-24: los 4 que faltaban (selección de jugador del surf)
  'zPibu__': 'se acomoda el afro gris hacia atrás con una mano y con la otra señala a la cámara con el índice',
  Starkhei: 'paso de baile disco: un brazo en diagonal hacia arriba señalando el cielo y el otro cruzado frente al pecho',
  'Nahuel-Perez-1': 'con la palma abierta hacia la cámara hace el gesto de "alto", la otra mano en la cintura',
  'TP-MADLIONSYT': 'se señala la sien con dos dedos y sonríe de costado, la otra mano relajada al costado',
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
// SOLO_CORTE=1: rehace el recorte de hojas ya generadas (sin ChatGPT)
if (process.env.SOLO_CORTE === '1') { for (const gt of pedidos) await cortar(gt, path.join(CRUDO, `${gt}-hoja.png`)); process.exit(0); }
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

// Cada columna de la hoja puede traer un pedazo del dibujo vecino (un brazo abierto que cruza el corte, el borde de
// la otra figura): se borran las manchas que tocan el borde izquierdo o derecho de la columna, salvo la figura principal
// (la mancha más grande). Las manchas sueltas de adentro (una pelota, un mechón) se quedan. (2026-12-16)
async function soloElDibujo(png) {
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, lab = new Int32Array(W * H), tam = [0], borde = [false];
  let n = 0; const pila = new Int32Array(W * H);
  for (let p = 0; p < W * H; p++) {
    if (lab[p] || data[p * 4 + 3] <= 40) continue;
    n++; let top = 0, c = 0, toca = false; pila[top++] = p; lab[p] = n;
    while (top) {
      const q = pila[--top], x = q % W, y = (q - x) / W; c++; if (x === 0 || x === W - 1) toca = true;
      for (const r of [x > 0 ? q - 1 : -1, x < W - 1 ? q + 1 : -1, y > 0 ? q - W : -1, y < H - 1 ? q + W : -1])
        if (r >= 0 && !lab[r] && data[r * 4 + 3] > 40) { lab[r] = n; pila[top++] = r; }
    }
    tam.push(c); borde.push(toca);
  }
  let mayor = 1; for (let k = 2; k <= n; k++) if (tam[k] > tam[mayor]) mayor = k;
  for (let p = 0; p < W * H; p++) { const k = lab[p]; if (k && k !== mayor && (borde[k] || tam[k] < 30)) data[p * 4 + 3] = 0; }
  return sharp(data, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
}

// Las cuatro figuras de la hoja NO están a distancias iguales: cortar en cuatro columnas iguales metía la mano del
// dibujo vecino (2026-12-16). Acá se separa la hoja entera en manchas, las 4 más grandes son las figuras, cada pedazo
// suelto va con la figura más cercana, y las cuatro se alinean por el centro del torso en un lienzo común.
// Devuelve false si no encuentra 4 figuras separadas (se tocan) → se usa el corte por columnas.
async function cortarPorFiguras(gt, hoja) {
  const cruda = await sharp(hoja).png().toBuffer();
  const png = gt === 'RS32-DaniStone' ? await quitarMagentaPuro(cruda) : await quitarMagenta(cruda, { recortar: false }); // el pelo de Dani es magenta
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, pila = new Int32Array(W * H);
  let lab, comp, grandes;
  // Si dos figuras se tocan (una mano contra la otra), la mancha más ancha se parte por la columna con menos
  // pixeles de su tramo central (el contacto es fino; un torso nunca), y se vuelve a etiquetar.
  for (let intento = 0; ; intento++) {
  lab = new Int32Array(W * H); comp = [null];
  for (let p = 0; p < W * H; p++) {
    if (lab[p] || data[p * 4 + 3] <= 40) continue;
    const k = comp.length, c = { k, n: 0, x0: W, x1: 0, y0: H, y1: 0 }; comp.push(c);
    let top = 0; pila[top++] = p; lab[p] = k;
    while (top) {
      const q = pila[--top], x = q % W, y = (q - x) / W; c.n++;
      if (x < c.x0) c.x0 = x; if (x > c.x1) c.x1 = x; if (y < c.y0) c.y0 = y; if (y > c.y1) c.y1 = y;
      for (const r of [x > 0 ? q - 1 : -1, x < W - 1 ? q + 1 : -1, y > 0 ? q - W : -1, y < H - 1 ? q + W : -1])
        if (r >= 0 && !lab[r] && data[r * 4 + 3] > 40) { lab[r] = k; pila[top++] = r; }
    }
  }
  const total = comp.slice(1).reduce((s, c) => s + c.n, 0);
  grandes = comp.slice(1).filter(c => c.n > total * 0.08).sort((a, b) => a.x0 - b.x0);
  if (grandes.length >= 4 || intento >= 3) break;
  const ancha = grandes.reduce((m, g) => (g.x1 - g.x0 > m.x1 - m.x0 ? g : m), grandes[0]);
  const ga = ancha.x1 - ancha.x0, desde = ancha.x0 + Math.round(ga * 0.3), hasta = ancha.x0 + Math.round(ga * 0.7);
  let col = desde, min = Infinity;
  for (let x = desde; x <= hasta; x++) { let n = 0; for (let y = 0; y < H; y++) if (lab[y * W + x] === ancha.k) n++; if (n < min) { min = n; col = x; } }
  for (let y = 0; y < H; y++) for (let x = col - 1; x <= col + 1; x++) if (lab[y * W + x] === ancha.k) data[(y * W + x) * 4 + 3] = 0;
  console.log(`  ${gt}: figuras pegadas, corte en x=${col} (${min} px)`);
  }
  if (grandes.length !== 4) { console.log(`  ${gt}: ${grandes.length} figuras separadas → corte por columnas`); return false; }
  const dueño = new Int32Array(comp.length).fill(-1);
  grandes.forEach((g, i) => { dueño[g.k] = i; });
  for (const c of comp.slice(1)) {
    if (dueño[c.k] >= 0 || c.n < 30) continue;
    let mejor = 0, dist = Infinity;
    grandes.forEach((g, i) => {
      const dx = Math.max(0, g.x0 - c.x1, c.x0 - g.x1), dy = Math.max(0, g.y0 - c.y1, c.y0 - g.y1), d = dx + dy;
      if (d < dist) { dist = d; mejor = i; }
    });
    dueño[c.k] = mejor;
  }
  // Centro del torso: x promedio de la figura en la franja 30–60 % de su alto (no lo mueven los brazos abiertos)
  const figs = grandes.map(g => ({ x0: W, x1: 0, y0: H, y1: 0, sx: 0, n: 0, ya: g.y0 + (g.y1 - g.y0) * 0.3, yb: g.y0 + (g.y1 - g.y0) * 0.6, k: g.k }));
  for (let p = 0; p < W * H; p++) {
    const k = lab[p]; if (!k || dueño[k] < 0 || data[p * 4 + 3] <= 60) continue;
    const f = figs[dueño[k]], x = p % W, y = (p - x) / W;
    if (x < f.x0) f.x0 = x; if (x > f.x1) f.x1 = x; if (y < f.y0) f.y0 = y; if (y > f.y1) f.y1 = y;
    if (k === f.k && y >= f.ya && y <= f.yb) { f.sx += x; f.n++; }
  }
  for (const f of figs) f.cx = Math.round(f.sx / f.n);
  const pad = 6, izq = Math.max(...figs.map(f => f.cx - f.x0)) + pad, der = Math.max(...figs.map(f => f.x1 - f.cx)) + pad;
  const y0 = Math.max(0, Math.min(...figs.map(f => f.y0)) - pad), y1 = Math.min(H - 1, Math.max(...figs.map(f => f.y1)) + pad);
  const AW = izq + der + 1, AH = y1 - y0 + 1;
  for (const [i, f] of figs.entries()) {
    const out = Buffer.alloc(AW * AH * 4);
    for (let y = y0; y <= y1; y++) for (let x = Math.max(0, f.cx - izq); x <= Math.min(W - 1, f.cx + der); x++) {
      const p = y * W + x, k = lab[p];
      if (!k || dueño[k] !== i) continue;
      const o = ((y - y0) * AW + (x - f.cx + izq)) * 4;
      data.copy(out, o, p * 4, p * 4 + 4);
    }
    const dest = path.resolve('Renders', gt, `AnimeSeq-${i + 1}.png`);
    await sharp(out, { raw: { width: AW, height: AH, channels: 4 } }).png().toFile(dest);
    await putFile(dest, `Renders/${gt}/AnimeSeq-${i + 1}.png`);
  }
  console.log(`  ${gt}: 4 figuras ${AW}x${AH}`);
  return true;
}

// Columnas → sin magenta → mismo recorte para los cuatro (unión de lo opaco) → AnimeSeq-1..4.png
async function cortar(gt, hoja) {
  if (await cortarPorFiguras(gt, hoja)) return;
  // Respaldo: cuatro columnas iguales (en fila: cada dibujo queda con casi todo el alto de la imagen; en 2x2 quedaban chicos)
  const m = await sharp(hoja).metadata(), w = Math.floor(m.width / 4), h = m.height;
  const capas = [];
  for (const [i, [x, y]] of [[0, 0], [w, 0], [2 * w, 0], [3 * w, 0]].entries()) {
    const q = await sharp(hoja).extract({ left: x, top: y, width: w, height: h }).png().toBuffer();
    capas[i] = await soloElDibujo(await quitarMagenta(q, { recortar: false }));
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
