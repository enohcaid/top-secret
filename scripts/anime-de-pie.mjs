#!/usr/bin/env node
// "De pie" de la skin animé: recorta la vista FRENTE de las hojas del opening (propuestas/opening-t5/personajes/<gt>-kit.png),
// saca el fondo blanco desde los bordes y deja Renders/<gt>/AnimeDePie.webp (900 px de alto). No sube nada.
//   node scripts/anime-de-pie.mjs [gt…]
import fs from 'fs';
import sharp from 'sharp';
const DIR = 'propuestas/opening-t5/personajes/';
const G = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(DIR).filter(f => f.endsWith('-kit.png')).map(f => f.slice(0, -8));
const HUECO = 700;
for (const gt of G) {
  const { data, info } = await sharp(DIR + gt + '-kit.png').flatten({ background: '#fff' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, N = W * H;
  const min = k => Math.min(data[k * 3], data[k * 3 + 1], data[k * 3 + 2]);
  // fondo: blanco conectado al borde; los blancos encerrados por el contorno (guantes, botines) no se tocan
  // línea fina de piso (hoja de Starkhei): filas grises que cruzan casi toda la hoja, fuera de los botines
  for (let y = Math.round(H * .85); y < H - 2; y++) { let n = 0; for (let x = 0; x < W; x++) if (min(y * W + x) < 245) n++; if (n > W * .6) { console.log('  línea de piso', gt, y);
    for (let x = 0; x < W; x++) { const k = y * W + x; if (min(k - 2 * W) > 238 || min(k + 2 * W) > 238) data[k * 3] = data[k * 3 + 1] = data[k * 3 + 2] = 255; } } }
  const fondo = new Uint8Array(N), pila = []; const sem = k => { if (!fondo[k] && min(k) > 238) { fondo[k] = 1; pila.push(k); } };
  for (let x = 0; x < W; x++) { sem(x); sem((H - 1) * W + x); } for (let y = 0; y < H; y++) { sem(y * W); sem(y * W + W - 1); }
  while (pila.length) { const k = pila.pop(), x = k % W; if (x) sem(k - 1); if (x < W - 1) sem(k + 1); if (k >= W) sem(k - W); if (k < N - W) sem(k + W); }
  // huecos encerrados (entre brazo y cuerpo): blanco puro y grande; los blancos de guantes, medias y botines son más chicos
  const visto = new Uint8Array(N);
  for (let s = 0; s < N; s++) if (!fondo[s] && !visto[s] && min(s) > 250) { const p = [s], z = []; visto[s] = 1;
    while (p.length) { const k = p.pop(); z.push(k); for (const v of [k - 1, k + 1, k - W, k + W]) if (v >= 0 && v < N && !fondo[v] && !visto[v] && min(v) > 250) { visto[v] = 1; p.push(v); } }
    if (z.length > HUECO) { for (const k of z) { fondo[k] = 1; pila.push(k); } while (pila.length) { const k = pila.pop(); for (const v of [k - 1, k + 1, k - W, k + W]) if (v >= 0 && v < N) sem(v); } console.log('  hueco', gt, z.length, s % W, (s / W) | 0); } }
  // la figura de FRENTE es el componente conectado más grande de la mitad izquierda (el rótulo y la línea del piso quedan afuera)
  const comp = new Int32Array(N); let id = 0; const info2 = [];
  for (let s = 0; s < N; s++) if (!fondo[s] && !comp[s]) { id++; const p = [s]; comp[s] = id; let n = 0, x0 = W, x1 = 0, y0 = H, y1 = 0;
    while (p.length) { const k = p.pop(), x = k % W, y = (k / W) | 0; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (const v of [x ? k - 1 : -1, x < W - 1 ? k + 1 : -1, k - W, k + W]) if (v >= 0 && v < N && !fondo[v] && !comp[v]) { comp[v] = id; p.push(v); } }
    info2.push({ id, n, x0, x1, y0, y1 }); }
  const f = info2.filter(c => c.n > 20000).sort((a, b) => a.x0 - b.x0)[0];
  // restos de blanco entre la mano y el short: chicos, a la altura de las manos y pegados al costado del short
  // (los números quedan más adentro y los swoosh de los guantes, más afuera)
  const ya = new Uint8Array(N);
  for (let y = Math.round(f.y0 + (f.y1 - f.y0) * .48); y < f.y0 + (f.y1 - f.y0) * .68; y++) for (let x = f.x0; x <= f.x1; x++) { const s = y * W + x; if (ya[s] || fondo[s] || min(s) < 246) continue;
    const p = [s], z = []; ya[s] = 1; let sx = 0; while (p.length) { const k = p.pop(); z.push(k); sx += k % W; for (const v of [k - 1, k + 1, k - W, k + W]) if (!ya[v] && !fondo[v] && min(v) >= 246) { ya[v] = 1; p.push(v); } }
    const c = (sx / z.length - f.x0) / (f.x1 - f.x0); if (z.length < 25 || !((c > .09 && c < .24) || (c > .81 && c < .915))) continue;
    for (const k of z) { fondo[k] = 1; comp[k] = 0; } console.log('  resto', gt, z.length, c.toFixed(2)); }
  const w = f.x1 - f.x0 + 1, h = f.y1 - f.y0 + 1, out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = (y + f.y0) * W + x + f.x0, o = (y * w + x) * 4; if (comp[k] !== f.id) continue;
    // borde: el antialias contra el blanco se convierte en transparencia de un contorno oscuro
    let borde = false; for (const v of [k - 1, k + 1, k - W, k + W]) if (fondo[v]) borde = true;
    const m = min(k); if (borde && m > 60) { const a = Math.max(0, Math.min(1, (255 - m) / 215)); for (let c = 0; c < 3; c++) out[o + c] = Math.max(0, Math.min(255, (data[k * 3 + c] - 255 * (1 - a)) / Math.max(a, .05))); out[o + 3] = Math.round(a * 255); }
    else { out[o] = data[k * 3]; out[o + 1] = data[k * 3 + 1]; out[o + 2] = data[k * 3 + 2]; out[o + 3] = 255; } }
  await sharp(out, { raw: { width: w, height: h, channels: 4 } }).resize({ height: 900 }).webp({ quality: 90 }).toFile(`Renders/${gt}/AnimeDePie.webp`);
  console.log(gt, `${w}x${h}`, f.x0);
}
