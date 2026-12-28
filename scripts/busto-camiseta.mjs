#!/usr/bin/env node
// Retratos de los diálogos de Verano con el uniforme oficial SIN generar nada (idea de Juan, 2026-12-28): la cara con sus 3 bocas sale de la
// hoja vieja y la camiseta, de un retrato oficial ya hecho (Nahuel-Perez-1). Salida: propuestas/verano/gen/oficial/busto-<gt>.png
//   node scripts/busto-camiseta.mjs <gt>…
import sharp from 'sharp';
const GEN = 'propuestas/verano/gen/', W = 1536, H = 1024, C = 512, CS = 640, WS = CS * 3, M = 64; // la salida lleva celdas más anchas: la camiseta no se corta
// cuello del jugador en su primer cuadro: izquierda, derecha e y donde el cuello entra en la camiseta (y = punto más alto de la camiseta)
const CUELLO = { 'Huber236': { x0: 199, x1: 372, y: 551 }, 'TP-MADLIONSYT': { x0: 203, x1: 354, y: 537 }, 'Guiidow': { x0: 200, x1: 372, y: 511 }, 'menardi__14': { x0: 200, x1: 362, y: 534 },
  'zPibu__': { x0: 188, x1: 337, y: 587 }, 'RS32-DaniStone': { x0: 185, x1: 365, y: 567 }, 'Daniel Osvaldo9': { x0: 193, x1: 325, y: 487 }, 'Starkhei': { x0: 196, x1: 352, y: 546 },
  'fedeavv9': { x0: 173, x1: 358, y: 518 }, 'BlackPanther-CG': { x0: 195, x1: 370, y: 526 }, 'gualichoo': { x0: 172, x1: 330, y: 580, pelo: [335, 600] },
  'sitio-Huber236': { x0: 194, x1: 350, y: 466, largo: 504 }, 'sitio-zPibu__': { x0: 175, x1: 342, y: 483 } }; // sitio-*: retrato de la skin animé del sitio, con otro look que el de Verano; // pelo: rulos que bajan de esa línea (desde x, hasta y)
const DON = { gt: 'Nahuel-Perez-1', x0: 189, x1: 353, y: 543, semilla: [270, 590] };
const leer = async f => (await sharp(f).removeAlpha().raw().toBuffer());
const esFondo = (r, g, b, verde) => verde ? g - Math.max(r, b) > 60 && g > 120 : Math.min(r, b) - g > 70 && r > 120 && b > 120;
// piel = lo conectado con la semilla que es cálido y claro; el contorno oscuro la frena
function piel(d, ox, semillas, yMin) {
  const m = new Uint8Array(C * H), pila = semillas.map(p => [...p]);
  while (pila.length) {
    const [x, y] = pila.pop(); if (x < 0 || y < yMin || x >= C || y >= H || m[y * C + x]) continue;
    const o = (y * W + x + ox) * 3, r = d[o], g = d[o + 1], b = d[o + 2];
    if (r < 45 || r - b < 28 || (g - b > 105 && b < 85)) continue; // oscuro, azul o dorado
    m[y * C + x] = 1; pila.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  return m;
}
const caja = (d, ox, verde) => { let x0 = C, x1 = 0, y1 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < C; x++) { const o = (y * W + x + ox) * 3; if (!esFondo(d[o], d[o + 1], d[o + 2], verde)) { if (y > y1) y1 = y; } }
  for (let y = y1 - 60; y < y1 - 5; y++) for (let x = 0; x < C; x++) { const o = (y * W + x + ox) * 3; if (!esFondo(d[o], d[o + 1], d[o + 2], verde)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); } } return { x0, x1, y1 }; };

// camiseta: del cuello para abajo, todo lo que no es fondo ni piel
const dd = await leer(GEN + `oficial/busto-${DON.gt}.png`), pd = piel(dd, 0, [DON.semilla], DON.y - 10);
const cam = Buffer.alloc(C * H * 4); let donY = 0;
for (let y = DON.y - 4; y < H; y++) for (let x = 0; x < C; x++) {
  const o = (y * W + x) * 3, q = (y * C + x) * 4, [r, g, b] = [dd[o], dd[o + 1], dd[o + 2]];
  if (esFondo(r, g, b) || pd[y * C + x]) continue;
  // restos sueltos dentro del cuello (sombras de la piel): tienen piel arriba y abajo
  let ar = 0, ab = 0; for (let k = 1; k < 60; k++) { if (pd[(y - k) * C + x]) ar = 1; if (y + k < H && pd[(y + k) * C + x]) ab = 1; } if (ar && ab) continue;
  if (y < DON.y + 40 && x > DON.x0 + 14 && x < DON.x1 - 14) continue;
  cam[q] = r; cam[q + 1] = g; cam[q + 2] = b; cam[q + 3] = 255; const mg = Math.min(r, b) - g; if (mg > 12) { cam[q] = cam[q + 1] = cam[q + 2] = g; } donY = Math.max(donY, y);
}
// un píxel menos de borde: sin dentado ni restos del fondo
{ const a = Uint8Array.from({ length: C * H }, (_, p) => cam[p * 4 + 3]); for (let y = 1; y < donY - 1; y++) for (let x = 1; x < C - 1; x++) { const p = y * C + x; if (a[p] && (!a[p - 1] || !a[p + 1] || !a[p - C] || !a[p + C])) cam[p * 4 + 3] = 0; } }
for (const gt of process.argv.slice(2)) {
  const c = CUELLO[gt], verde = gt.includes('RS32'), d = await leer(GEN + `busto-${gt}.png`), BG = verde ? [0, 255, 0] : [255, 0, 255];
  const e = (c.x1 - c.x0) / (DON.x1 - DON.x0), lw = Math.round(C * e), lh = Math.round(H * e);
  const ropa = await sharp(cam, { raw: { width: C, height: H, channels: 4 } }).resize(lw, lh, { fit: 'fill' }).raw().toBuffer();
  const out = Buffer.alloc(WS * H * 3); for (let p = 0; p < WS * H; p++) for (let k = 0; k < 3; k++) out[p * 3 + k] = BG[k];
  const b0 = caja(d, 0, verde);
  for (let i = 0; i < 3; i++) {
    const ox = i * C, b = caja(d, ox, verde), mx = Math.round(((b.x0 - b0.x0) + (b.x1 - b0.x1)) / 2), my = b.y1 - b0.y1;
    const cx = Math.round((c.x0 + c.x1) / 2) + mx, cy = c.y + my, pj = piel(d, ox, [-45, -25, 0, 25, 45].flatMap(k => [15, 40, 60].map(h => [cx + k, cy + h])), cy - 6);
    const dx = Math.round((c.x0 + c.x1) / 2 - (DON.x0 + DON.x1) / 2 * e) + mx, dy = Math.round(cy - DON.y * e), col = (x, y, v) => { if (x < -M || x >= C + M || y >= H) return; const o = (y * WS + x + i * CS + M) * 3; for (let k = 0; k < 3; k++) out[o + k] = v[k]; };
    const px = (x, y) => { const o = (y * W + x + ox) * 3; return [d[o], d[o + 1], d[o + 2]]; };
    // largo: pelo largo que cae por detrás de la camiseta, hasta esa línea (sin la tela azul vieja ni los reflejos azules)
    for (let y = 0; y < (c.largo ? c.largo + my : cy); y++) for (let x = 0; x < C; x++) { let v = px(x, y); if (esFondo(...v, verde)) continue; if (c.largo && v[2] > v[0] + 8) { if (y > c.largo + my - 26) continue; const k = Math.min(...v); v = [k + 6, k + 2, k]; } if (c.largo && y > c.largo + my - 26 && v[0] > 95 && (x < c.x0 - 6 || x > c.x1 + 6)) continue; col(x, y, v); }
    if (c.pelo) for (let y = cy; y < c.pelo[1] + my; y++) for (let x = c.pelo[0] + mx; x < C; x++) { const v = px(x, y); if (!esFondo(...v, verde) && v[0] > v[2] + 25) col(x, y, v); }
    // cuello: su piel, estirada hacia abajo hasta la punta de la V
    for (let x = c.x0 + mx - 14; x < c.x1 + mx + 14; x++) { let u = -1; for (let y = cy; y < cy + 140; y++) if (pj[y * C + x]) u = y; if (u < 0) continue;
      for (let y = cy; y < cy + 115; y++) { const s = y <= u - 5 ? y : Math.max(cy, u - 5 - ((y - u + 5) % 26)); col(x, y, px(x, s)); } }
    // hueco entre el cuello y la tela: es el interior de la camiseta, oscuro
    for (let y = 0; y < lh; y++) { let a = -1, z = -1; for (let x = 0; x < lw; x++) if (ropa[(y * lw + x) * 4 + 3] > 200) { if (a < 0) a = x; z = x; } if (a < 0) continue;
      for (let x = a; x <= z; x++) { const o = ((y + dy) * WS + x + dx + i * CS + M) * 3; if (y + dy < H && esFondo(out[o], out[o + 1], out[o + 2], verde)) col(x + dx, y + dy, [20, 20, 21]); } }
    for (let y = 0; y < lh; y++) for (let x = 0; x < lw; x++) { const q = (y * lw + x) * 4, a = ropa[q + 3] / 255; if (a < .03) continue; const X = x + dx, Y = y + dy; if (X < -M || X >= C + M || Y < 0 || Y >= H) continue; const o = (Y * WS + X + i * CS + M) * 3; for (let k = 0; k < 3; k++) out[o + k] = Math.round(out[o + k] * (1 - a) + ropa[q + k] * a); }
  }
  await sharp(out, { raw: { width: WS, height: H, channels: 3 } }).png().toFile(GEN + `oficial/busto-${gt}.png`); console.log('OK', gt, 'escala', e.toFixed(2));
}
