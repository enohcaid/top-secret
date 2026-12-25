// Playa 360 en 2.5D (canvas, sin librerías): panorama en cilindro que gira, arena y mar en perspectiva dibujados por código,
// personajes y objetos como figuras con posición en el mundo (x, z en metros), ordenadas por distancia, con sombra.
// Controles: arrastrar a los costados = mirar; arrastrar arriba/abajo = caminar adelante/atrás (como un joystick, para el
// celular); clic en la arena = caminar hasta ahí; clic en algo = interactuar (si está lejos, camina hasta ahí); WASD/flechas.
// Mundo: z+ = mar (la orilla está en ORILLA), z- = costanera. yaw 0 = mirando al mar.
const img = s => { const i = new Image(); i.decoding = 'async'; i.src = s; return i; };
let cv, c, W, H, F, F0, HOR, PANO = null, P = { linea: .62, vert: .9, giro: 0 }, corriendo = false, colorMar = '#3f8fb8';
export const ORILLA = 15;
// Estado del mar para el sonido: fase de la ola (0 = rompe) y quién escucha cuando rompe (sonido.js).
export const mar = { fase: 0, alRomper: [] };
const PER = 7.2; let faseAnt = 0;
export const cam = { x: 0, z: 0, yaw: 0, alto: 1.6, meta: null, pausa: false };
export const cosas = [];
export let objetivo = null;
export const setObjetivo = o => { objetivo = o; };
const OJO = () => F * cam.alto;

// Resolución del lienzo: en celulares 1.5x alcanza (la ilustración no gana nada más) y, si igual va lento, baja sola a 1x.
const tactil = matchMedia('(pointer:coarse)').matches;
let tope = tactil ? 1.5 : 2, lentos = 0, muestras = 0;
function medir() { const d = Math.min(tope, devicePixelRatio); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); F = Math.max(W, H * 1.3) * .62; HOR = H * .46;
  // 2026-12-17: en el celular parado F salía de la altura (H*1.3) y la vista quedaba con un zoom de ~3x: todo enorme.
  // Parado se usa el ancho (≈53° de vista horizontal) y el horizonte sube un poco para que entre más suelo.
  if (W < H) { F = Math.max(W * 1.1, H * .45); HOR = H * .46; }
  F0 = Math.max(W, H * 1.3) * .62; }

// suelo: 'arena' (playa con mar) o 'pasto' (cancha de noche). luces: torres de iluminación [{x, z, on}] que iluminan el pasto.
export function iniciar(canvas, { panorama, linea = .62, vert = .9, giro = 0, suelo = 'arena', luces = [] } = {}) {
  cv = canvas; c = cv.getContext('2d'); P = { linea, vert, giro, suelo, luces };
  // 2026-12-25 (bug de zPibu): el panorama viene del Worker (otro origen) y se lee con getImageData; sin crossOrigin el lienzo
  // quedaba contaminado, tonoCielo tiraba error y el cuadro moría a medias (cielo arriba, negro abajo) al volver de un minijuego.
  if (panorama) { PANO = Object.assign(new Image(), { crossOrigin: 'anonymous', decoding: 'async', src: panorama }); PANO.onload = () => { colorMar = muestra(PANO, linea); }; }
  medir(); addEventListener('resize', medir);
  if (!corriendo) { corriendo = true; antes = performance.now(); requestAnimationFrame(cuadro); }
  escuchar();
  cv.hidden = false;
}
export function detener() { corriendo = false; if (cv) cv.hidden = true; }

// Color del mar en el panorama justo arriba de la línea (para que el agua dibujada empalme con el fondo).
function muestra(im, linea) {
  try {
    const k = document.createElement('canvas'); k.width = 64; k.height = 8; const x = k.getContext('2d');
    x.drawImage(im, 0, im.naturalHeight * linea - 14, im.naturalWidth * .5, 8, 0, 0, 64, 8);
    const d = x.getImageData(0, 0, 64, 8).data; let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i + 2] > d[i]) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
    return n ? `rgb(${r / n | 0},${g / n | 0},${b / n | 0})` : colorMar;
  } catch { return colorMar; }
}

export function reaccionar(o) { o.rebote = performance.now(); }
const globos = [];
export function globo(o, texto, ms = 2800) { for (let i = globos.length - 1; i >= 0; i--) if (globos[i].o === o) globos.splice(i, 1); globos.push({ o, texto, ms, hasta: performance.now() + ms }); }
export function poner(o) { o.f = (o.frames || []).map(img); o.t0 = o.t0 ?? Math.random() * 9; cosas.push(o); return o; }
export function quitar(o) { const i = cosas.indexOf(o); if (i >= 0) cosas.splice(i, 1); }
// Listo para mostrarse: el panorama y todos los cuadros de lo visible ya bajaron (o fallaron). Lo usa verano.js para
// abrir el telón recién entonces (antes se veían siluetas de reemplazo y cosas que aparecían de golpe).
export function cargado() {
  if (PANO && !PANO.complete) return false;
  return cosas.length > 0 && cosas.every(o => o.oculto || (o.f || []).every(i => i.complete));
}
export function vaciar() { cosas.length = 0; objetivo = null; }
export const distancia = o => Math.hypot(o.x - cam.x, o.z - cam.z);

function proyectar(x, z) {
  const dx = x - cam.x, dz = z - cam.z, s = Math.sin(cam.yaw), co = Math.cos(cam.yaw);
  const lat = dx * co - dz * s, prof = dx * s + dz * co;
  if (prof < .35) return null;
  return { x: W / 2 + F * lat / prof, y: HOR + OJO() / prof, k: F / prof, prof };
}
function aArena(sx, sy) {
  if (sy <= HOR + 4) return null;
  const prof = OJO() / (sy - HOR), lat = (sx - W / 2) * prof / F, s = Math.sin(cam.yaw), co = Math.cos(cam.yaw);
  return { x: cam.x + lat * co + prof * s, z: cam.z - lat * s + prof * co };
}

// ── Dibujo ──
let tonoCache = null;
function tonoCielo() {
  if (tonoCache?.img === PANO) return tonoCache.k;
  try {
  const cc = document.createElement('canvas'); cc.width = 64; cc.height = 4; const x = cc.getContext('2d'); x.drawImage(PANO, 0, 0, PANO.naturalWidth, 8, 0, 0, 64, 4);
  const d = x.getImageData(0, 0, 64, 4).data; let r = 0, g = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; } const n = d.length / 4;
  tonoCache = { img: PANO, k: `${r / n | 0},${g / n | 0},${b / n | 0}` };
  } catch { tonoCache = { img: PANO, k: '111,134,214' }; }
  return tonoCache.k;
}
function cielo(t) {
  if (!PANO?.naturalWidth) { const g = c.createLinearGradient(0, 0, 0, HOR); g.addColorStop(0, '#6f86d6'); g.addColorStop(1, '#f6b47a'); c.fillStyle = g; c.fillRect(0, 0, W, HOR); return; }
  // El panorama cubre 360°: su ancho en pantalla = 2πF. Se usa desde arriba hasta la línea donde empieza la arena.
  const pw = 2 * Math.PI * F, recorte = PANO.naturalHeight * P.linea, ph = pw * recorte / PANO.naturalWidth * P.vert, top = HOR - ph;
  let x0 = W / 2 - ((cam.yaw + P.giro) / (2 * Math.PI)) * pw;
  x0 = ((x0 % pw) + pw) % pw - pw;
  for (let x = x0; x < W; x += pw) c.drawImage(PANO, 0, 0, PANO.naturalWidth, recorte, x, top, pw, ph);
  // Si el panorama no llega arriba (celular parado): el color promedio de su borde de arriba y un fundido sobre el panorama.
  if (top > 0) { const k = tonoCielo(); c.fillStyle = `rgb(${k})`; c.fillRect(0, 0, W, top + 1); const g = c.createLinearGradient(0, top, 0, top + 60); g.addColorStop(0, `rgba(${k},1)`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(0, top, W, 60); }
}
// Fila de pantalla → recta en el mundo: para cada fila, z(x) es lineal en x. Devuelve el x de pantalla donde z = valor.
function cruce(y, zValor) {
  const prof = OJO() / (y - HOR), s = Math.sin(cam.yaw), co = Math.cos(cam.yaw);
  // z = cam.z - lat*s + prof*co, lat = (x - W/2) * prof / F
  if (Math.abs(s) < 1e-4) return null;
  const lat = (cam.z + prof * co - zValor) / s; return W / 2 + lat * F / prof;
}
// Grano de arena: un mosaico de puntitos claros y oscuros que se repite.
let GRANO = null;
function grano() {
  const k = document.createElement('canvas'); k.width = k.height = 256; const x = k.getContext('2d');
  let a = 7; const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 2600; i++) { const r = rnd(); x.fillStyle = r < .5 ? `rgba(150,95,45,${.10 + rnd() * .18})` : r < .85 ? `rgba(255,240,205,${.12 + rnd() * .22})` : `rgba(120,80,50,${.2 + rnd() * .2})`; x.beginPath(); x.ellipse(rnd() * 256, rnd() * 256, .6 + rnd() * 1.6, .5 + rnd() * 1.1, rnd() * 3, 0, 7); x.fill(); }
  for (let i = 0; i < 40; i++) { x.strokeStyle = `rgba(170,110,55,${.06 + rnd() * .08})`; x.lineWidth = 1 + rnd() * 2; x.beginPath(); const y = rnd() * 256, x0 = rnd() * 256; x.moveTo(x0, y); x.quadraticCurveTo(x0 + 20, y - 4 + rnd() * 8, x0 + 40 + rnd() * 40, y); x.stroke(); }
  return c.createPattern(k, 'repeat');
}
const hash = (i, j) => { let h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
function arenita(t) {
  GRANO ||= grano();
  const fase = cam.x * Math.sin(cam.yaw) + cam.z * Math.cos(cam.yaw);
  // Franjas: más chico el grano cuanto más lejos (perspectiva), aplastado en vertical.
  const bandas = [[HOR + 2, .18], [HOR + (H - HOR) * .08, .3], [HOR + (H - HOR) * .2, .55], [HOR + (H - HOR) * .4, .9], [HOR + (H - HOR) * .65, 1.4], [H, 0]];
  for (let b = 0; b < bandas.length - 1; b++) {
    const [ya, k] = bandas[b], yb = bandas[b + 1][0];
    GRANO.setTransform(new DOMMatrix().translate(-cam.yaw * F % 256, (fase * 60 * k) % 256).scale(k, k * .55));
    c.fillStyle = GRANO; c.fillRect(0, ya, W, yb - ya);
  }
  // Manchas grandes y suaves (arena más húmeda o más removida), fijas en el mundo.
  const mi = Math.round(cam.x / 5), mj = Math.round(cam.z / 5);
  for (let i = mi - 9; i <= mi + 9; i++) for (let j = mj - 9; j <= mj + 9; j++) {
    const r = hash(i + 101, j - 77); if (r > .55) continue;
    const x = i * 5 + hash(j, i + 3) * 5, z = j * 5 + hash(i, j + 9) * 5; if (z > ORILLA - 2) continue;
    const p = proyectar(x, z); if (!p || p.y > H + 60) continue;
    const rx = p.k * (1.6 + r * 3.4), ry = rx * Math.min(.32, (p.y - HOR) / (H - HOR) * .6 + .04);
    c.fillStyle = r < .25 ? 'rgba(190,125,65,.08)' : 'rgba(255,232,190,.09)'; c.beginPath(); c.ellipse(p.x, p.y, rx, ry, 0, 0, 7); c.fill();
  }
  // Piedritas y caracoles fijos en el mundo (cuadrícula de 1,4 m alrededor tuyo).
  const ci = Math.round(cam.x / 1.4), cj = Math.round(cam.z / 1.4);
  for (let i = ci - 16; i <= ci + 16; i++) for (let j = cj - 16; j <= cj + 16; j++) {
    const r = hash(i, j); if (r > .32) continue;
    const x = i * 1.4 + hash(j, i) * 1.4, z = j * 1.4 + hash(i + 7, j) * 1.4; if (z > ORILLA - .5) continue;
    const p = proyectar(x, z); if (!p || p.y > H + 4 || p.x < -10 || p.x > W + 10) continue;
    const tam = p.k * (.025 + r * .09);
    if (r < .03) { c.fillStyle = '#fff3e6'; c.beginPath(); c.ellipse(p.x, p.y, tam * 1.3, tam * .8, 0, Math.PI, 0); c.fill(); c.strokeStyle = 'rgba(200,140,110,.6)'; c.lineWidth = Math.max(.5, tam * .15); c.stroke(); } // caracol
    else if (r < .07) { c.strokeStyle = 'rgba(120,85,50,.35)'; c.lineWidth = Math.max(.6, tam * .3); c.beginPath(); c.moveTo(p.x - tam * 2, p.y); c.quadraticCurveTo(p.x, p.y - tam, p.x + tam * 2, p.y + tam * .3); c.stroke(); } // ramita
    else { c.fillStyle = r < .2 ? 'rgba(160,110,60,.45)' : 'rgba(255,236,200,.55)'; c.beginPath(); c.ellipse(p.x, p.y, tam, tam * .45, 0, 0, 7); c.fill(); } // piedrita / grano claro
  }
}
function suelo(t) {
  const g = c.createLinearGradient(0, HOR, 0, H);
  g.addColorStop(0, '#d9a066'); g.addColorStop(.3, '#eab274'); g.addColorStop(1, '#f2c88a');
  c.fillStyle = g; c.fillRect(0, HOR, W, H - HOR);
  arenita(t);
  const co = Math.cos(cam.yaw), s = Math.sin(cam.yaw);
  // Mar vivo: series de olas. Cada PER segundos una ola rompe en la orilla (mar.fase = 0): la espuma sube por la arena,
  // se queda un instante y se retira dejando la lámina de agua; mientras tanto las crestas de las próximas avanzan desde
  // lo lejos. Una de cada tres es más grande. mar.alRomper avisa al sonido (sonido.js) en el momento exacto del dibujo.
  const n = Math.floor(t / PER), ph = (t % PER) / PER, fuerza = n % 3 === 2 ? 1.3 : n % 3 === 1 ? .8 : 1;
  if (ph < faseAnt) for (const fn of mar.alRomper) fn(fuerza);
  faseAnt = ph; mar.fase = ph;
  let sube; if (ph < .2) sube = 1 - (1 - ph / .2) ** 3; else if (ph < .78) { const k = (ph - .2) / .58; sube = 1 - k * k * (3 - 2 * k); } else sube = 0;
  const borde = ORILLA - 1.9 * fuerza * sube;
  // Por filas (cada 2px), del lado del mundo donde z supera cada límite.
  const capas = [
    [ORILLA - 2.6, 'rgba(176,120,70,.4)', 0],                                      // arena mojada
    [borde, `rgba(255,251,240,${.95 - .25 * (ph > .2 && ph < .78 ? (ph - .2) / .58 : 0)})`, .14], // borde de espuma (sube y baja)
    [borde + .28 + .35 * (1 - sube), 'rgba(120,205,210,.5)', .14],                 // lámina de agua que sube y se va
    [ORILLA + .55, null, .22],                                                      // agua: turquesa cerca, azul profundo lejos
  ];
  for (const [zl, col, ola] of capas) {
    c.fillStyle = col || '#000';
    for (let y = Math.ceil(HOR) + 1; y < H; y += 2) {
      const prof = OJO() / (y - HOR); if (prof > 400) continue;
      const zc = cam.z + prof * co; // z en el centro de la fila
      if (!col) {
        const k = Math.min(1, Math.max(0, (prof - 4) / 70)) ** .6, luz = 1 + .07 * Math.sin(zc * .8 + t * 1.7) * (1 - k);  // franjas de mar de fondo que vienen
        c.fillStyle = `rgb(${(71 - 45 * k) * luz | 0},${(193 - 95 * k) * luz | 0},${(201 - 50 * k) * luz | 0})`;
      }
      const z = zl + (ola ? Math.sin(t * 1.1 + prof * .07) * ola + Math.sin(t * .6 + prof * .19) * ola * .7 : 0);
      const xb = cruce(y, z);
      if (xb == null) { if (zc > z) c.fillRect(0, y, W, 2); continue; }
      // ¿De qué lado de xb el z es mayor? dz/dx = -s*prof/F
      if (s > 0) c.fillRect(0, y, Math.max(0, Math.min(W, xb)), 2); else c.fillRect(Math.max(0, xb), y, W, 2);
    }
  }
  // Crestas de las olas que vienen: líneas en el mundo, más blancas y gruesas al acercarse; justo antes de romper,
  // el lomo oscuro de la ola debajo de la cresta.
  for (let j = 0; j < 3; j++) {
    const d = (1 - ph + j) * 6.5, cerca = Math.max(0, 1 - d / 19.5), rompe = d < 2.2 ? 1 - d / 2.2 : 0;
    for (const [dz, col, grosor] of [[-.35, `rgba(18,92,112,${.38 * rompe})`, 2.6], [0, `rgba(255,253,245,${.18 + .6 * cerca})`, 1 + 1.6 * rompe]]) {
      if (dz && !rompe) continue;
      c.strokeStyle = col; c.beginPath(); let abierto = false, kk = 0, nn = 0;
      for (let x = cam.x - 52; x <= cam.x + 52; x += 2.5) {
        const p = proyectar(x, ORILLA + .7 + d + dz + .28 * Math.sin(x * .17 + j * 2.1 + t * .5)); if (!p || p.y < HOR) { abierto = false; continue; }
        if (abierto) c.lineTo(p.x, p.y); else { c.moveTo(p.x, p.y); abierto = true; } kk += p.k; nn++;
      }
      c.lineWidth = Math.max(1, (nn ? kk / nn : 10) * .045 * grosor); c.stroke();
    }
  }
  // Brillos del agua (se corren despacio con la corriente).
  c.fillStyle = '#fffbe9';
  for (let i = 0; i < 80; i++) {
    const wx = ((i * 37.7 + t * .35) % 80) - 40, wz = ORILLA + 1.5 + ((i * 13.3) % 60);
    const p = proyectar(wx, wz); if (!p || p.y < HOR || p.y > H) continue;
    c.globalAlpha = .7 * Math.max(0, Math.sin(t * 2.2 + i * 5)); c.fillRect(p.x, p.y, Math.max(2, p.k * .6), Math.max(1, p.k * .04));
  }
  c.globalAlpha = 1;
  // Ondulaciones de la arena: franjas a distancia fija en el mundo, se mueven al caminar.
  const fase = cam.x * s + cam.z * co;
  for (let i = 1; i < 26; i++) {
    const d = i * 1.3 - (fase % 1.3); if (d < .4) continue;
    const y = HOR + OJO() / d; if (y > H) continue;
    c.strokeStyle = `rgba(176,118,58,${Math.min(.2, .5 / d)})`; c.lineWidth = Math.max(.6, 3 / d);
    c.beginPath(); for (let x = -20; x <= W + 20; x += 24) c.lineTo(x, y + Math.sin(x * .013 + i * 1.7 + cam.yaw * 6) * 3 / d * 3); c.stroke();
  }
  const tr = c.createLinearGradient(0, HOR - 2, 0, HOR + 18); tr.addColorStop(0, 'rgba(255,240,220,.35)'); tr.addColorStop(1, 'rgba(255,240,220,0)'); c.fillStyle = tr; c.fillRect(0, HOR - 2, W, 20);
}

// ── Cancha de noche: césped con franjas de corte, cal, y luz de las torres ──
export const CANCHA = { ancho: 26, largo: 40 }; // x de -13 a 13, z de -20 a 20 (arcos en z = ±20)
let PASTITO = null;
function pastito() {
  const k = document.createElement('canvas'); k.width = k.height = 256; const x = k.getContext('2d');
  let a = 11; const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 3200; i++) { const px = rnd() * 256, py = rnd() * 256, h = 2 + rnd() * 4; x.strokeStyle = rnd() < .5 ? `rgba(10,40,15,${.15 + rnd() * .2})` : `rgba(150,220,120,${.08 + rnd() * .14})`; x.lineWidth = .8; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rnd() - .5) * 1.5, py - h); x.stroke(); }
  return c.createPattern(k, 'repeat');
}
function trazo(puntos) { // polilínea en el mundo, cortada donde queda detrás de la cámara
  let ant = null;
  for (let i = 0; i < puntos.length - 1; i++) {
    const [x0, z0] = puntos[i], [x1, z1] = puntos[i + 1], n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / .6));
    for (let k = 0; k <= n; k++) {
      const p = proyectar(x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n);
      if (p && ant && p.prof < 70) { c.lineWidth = Math.max(.6, (p.k + ant.k) * .03); c.beginPath(); c.moveTo(ant.x, ant.y); c.lineTo(p.x, p.y); c.stroke(); }
      ant = p;
    }
  }
}
const arco = (cx, cz, r, a0, a1) => Array.from({ length: 33 }, (_, i) => { const a = a0 + (a1 - a0) * i / 32; return [cx + Math.sin(a) * r, cz + Math.cos(a) * r]; });
function sueloPasto(t) {
  const g = c.createLinearGradient(0, HOR, 0, H); g.addColorStop(0, '#173d22'); g.addColorStop(.25, '#24622f'); g.addColorStop(1, '#2f7a38');
  c.fillStyle = g; c.fillRect(0, HOR, W, H - HOR);
  // Franjas de corte (bandas de 3 m a lo largo de z), fila por fila.
  const s = Math.sin(cam.yaw), co = Math.cos(cam.yaw);
  c.fillStyle = 'rgba(0,25,5,.16)';
  for (let y = Math.ceil(HOR) + 1; y < H; y += 2) {
    const prof = OJO() / (y - HOR); if (prof > 90) continue;
    const x0 = cam.x + (-W / 2) * prof / F * co + prof * s, B = prof / F * co;
    if (Math.abs(B) < 1e-5) { if (Math.floor(x0 / 3) % 2 === 0) c.fillRect(0, y, W, 2); continue; }
    const a = Math.min(x0, x0 + B * W), b = Math.max(x0, x0 + B * W);
    for (let k = Math.floor(a / 3); k <= Math.floor(b / 3); k++) { if (k % 2) continue; const u = (k * 3 - x0) / B, v = ((k + 1) * 3 - x0) / B; const l = Math.max(0, Math.min(u, v)), r = Math.min(W, Math.max(u, v)); if (r > l) c.fillRect(l, y, r - l, 2); }
  }
  // Textura de pasto por bandas de profundidad.
  PASTITO ||= pastito();
  const fase = cam.x * s + cam.z * co;
  for (const [ya, yb, k] of [[HOR + 2, HOR + (H - HOR) * .15, .25], [HOR + (H - HOR) * .15, HOR + (H - HOR) * .4, .5], [HOR + (H - HOR) * .4, H, 1]]) {
    PASTITO.setTransform(new DOMMatrix().translate(-cam.yaw * F % 256, (fase * 60 * k) % 256).scale(k, k * .6)); c.fillStyle = PASTITO; c.fillRect(0, ya, W, yb - ya);
  }
  // Luz de las torres: manchas claras en el pasto.
  c.globalCompositeOperation = 'lighter';
  for (const l of P.luces) {
    if (!l.on) continue; const p = proyectar(l.px ?? l.x * .55, l.pz ?? l.z * .55); if (!p) continue;
    const rx = p.k * 16, ry = rx * Math.min(.35, (p.y - HOR) / (H - HOR) * .7 + .05), gr = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, rx);
    gr.addColorStop(0, 'rgba(120,140,90,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.save(); c.translate(p.x, p.y); c.scale(1, ry / rx); c.translate(-p.x, -p.y); c.beginPath(); c.arc(p.x, p.y, rx, 0, 7); c.fill(); c.restore();
  }
  c.globalCompositeOperation = 'source-over';
  // Cal: perímetro, mitad, círculo central, áreas y punto penal.
  const { ancho: A, largo: L } = CANCHA, a2 = A / 2, l2 = L / 2;
  c.strokeStyle = "rgba(240,245,235,.62)";
  trazo([[-a2, -l2], [a2, -l2], [a2, l2], [-a2, l2], [-a2, -l2]]); trazo([[-a2, 0], [a2, 0]]); trazo(arco(0, 0, 4.5, 0, Math.PI * 2));
  for (const sg of [1, -1]) { const z = sg * l2; trazo([[-8, z], [-8, z - sg * 6.5], [8, z - sg * 6.5], [8, z]]); trazo([[-3.6, z], [-3.6, z - sg * 2.2], [3.6, z - sg * 2.2], [3.6, z]]); const lim = l2 - 6.5; trazo(arco(0, z - sg * 4.4, 3.6, sg > 0 ? 0 : -Math.PI, sg > 0 ? Math.PI * 2 : Math.PI).filter(([, zz]) => Math.abs(zz) < lim)); }
  // Bruma lejana y oscuridad hacia el horizonte.
  const br = c.createLinearGradient(0, HOR - 2, 0, HOR + (H - HOR) * .3); br.addColorStop(0, 'rgba(40,30,80,.45)'); br.addColorStop(1, 'rgba(40,30,80,0)'); c.fillStyle = br; c.fillRect(0, HOR - 2, W, (H - HOR) * .3 + 2);
}

function figuras(t, dt) {
  const vis = [];
  for (const o of cosas) {
    if (o.mover) o.mover(o, t, dt);
    if (o.oculto) continue;
    const p = proyectar(o.x, o.z); if (!p) { o.caja = null; continue; }
    const h = o.alto * p.k; if (p.x < -h * 2 || p.x > W + h * 2 || p.prof > 90) { o.caja = null; continue; }
    vis.push({ o, p, h });
  }
  vis.sort((a, b) => b.p.prof - a.p.prof);
  for (const { o, p, h } of vis) {
    const n = Math.min(o.cuadros || 2, o.f.length);
    const i = o.fijo != null ? o.fijo : n > 1 ? Math.floor((t + o.t0) / (o.ritmo || 1.3)) % n : 0;
    // Cuadro todavía bajando: se usa otro ya cargado; si no hay ninguno, no se dibuja nada (la silueta queda solo si la imagen falló).
    const fr = o.f[i]?.naturalWidth ? o.f[i] : o.f.find(x => x.naturalWidth), im = fr || null;
    if (!im && o.f.some(x => !x.complete)) { o.caja = null; continue; }
    let w = im ? h * im.naturalWidth / im.naturalHeight : h * (o.ancho || .4);
    let hh = h;
    if (o.rebote) { const k = (performance.now() - o.rebote) / 450; if (k >= 1) o.rebote = 0; else { const a = Math.sin(k * Math.PI * 3) * .09 * (1 - k); w *= 1 + a; hh = h * (1 - a); } }
    const sube = (o.sobre || 0) * p.k + (o.salto ? Math.abs(Math.sin((t + o.t0) * o.salto)) * h * .06 : 0);
    if (!o.sinSombra) { c.fillStyle = P.suelo === 'pasto' ? 'rgba(0,15,5,.4)' : 'rgba(80,40,30,.25)'; c.beginPath(); c.ellipse(p.x, p.y, w * .42, Math.max(2, h * .045), 0, 0, 7); c.fill(); }
    if (o === objetivo) { const a = .5 + .5 * Math.sin(t * 5); c.strokeStyle = `rgba(255,207,83,${.4 + a * .5})`; c.lineWidth = Math.max(2, p.k * .05); c.beginPath(); c.ellipse(p.x, p.y, w * .55 + a * 6, Math.max(4, h * .07) + a * 2, 0, 0, 7); c.stroke(); }
    c.globalAlpha = Math.max(.6, Math.min(1, 1.3 - p.prof / 70));
    const y0 = p.y - hh - sube;
    if (im) { if (o.espejo) { c.save(); c.translate(p.x, 0); c.scale(-1, 1); c.drawImage(im, -w / 2, y0, w, hh); c.restore(); } else c.drawImage(im, p.x - w / 2, y0, w, hh); }
    else if (o.dibujo) o.dibujo(c, p, t, w, hh, y0);
    c.globalAlpha = 1;
    // Reflectores encendidos (torres de luz): resplandor arriba.
    if (o.foco) { const r = Math.max(20, w * 1.4), fy = y0 + hh * .06, gr = c.createRadialGradient(p.x, fy, 0, p.x, fy, r); gr.addColorStop(0, 'rgba(255,255,240,.95)'); gr.addColorStop(.25, 'rgba(255,250,220,.5)'); gr.addColorStop(1, 'rgba(255,250,220,0)'); c.globalCompositeOperation = 'lighter'; c.fillStyle = gr; c.beginPath(); c.arc(p.x, fy, r, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; }
    // Destello de vez en cuando (algo enterrado, algo que llama).
    if (o.brilla && p.prof < 26) { const f = ((t + o.t0) % 3.4) / .5; if (f < 1) { const r = Math.max(3, p.k * .12) * Math.sin(f * Math.PI); c.fillStyle = '#fffbe0'; c.beginPath(); for (let a = 0; a < 8; a++) { const rr = a % 2 ? r * .3 : r; c.lineTo(p.x + w * .15 + Math.cos(a * Math.PI / 4) * rr, y0 + hh * .2 + Math.sin(a * Math.PI / 4) * rr); } c.fill(); } }
    o.caja = { x0: p.x - w / 2, x1: p.x + w / 2, y0, y1: p.y - sube + 4, prof: p.prof };
    if (o.nombre && p.prof < (o.verDesde || 16)) {
      c.font = '700 13px system-ui,sans-serif'; c.textAlign = 'center';
      const tw = c.measureText(o.nombre).width + 16, ly = y0 - 26;
      c.fillStyle = 'rgba(13,26,48,.85)'; c.beginPath(); c.roundRect(p.x - tw / 2, ly, tw, 21, 10); c.fill();
      c.fillStyle = o === objetivo ? '#ffcf53' : '#f6f1e3'; c.fillText(o.nombre, p.x, ly + 15);
      if (o.aviso) { c.fillStyle = '#ffcf53'; c.font = '900 20px system-ui,sans-serif'; c.fillText(o.aviso, p.x, ly - 6 + Math.sin(t * 4) * 3); }
    }
  }
}

// Globo de lo que dice un objeto o una persona (2026-12-16: más grande y siempre a la vista). Antes iba pegado arriba del
// objeto: en los grandes (torre de luz, palmera, arco) quedaba contra el borde de arriba, chiquito y lejos de lo tocado.
// Ahora va sobre el objeto si entra; si el objeto es más alto que la pantalla, baja hasta el tercio de arriba, encima de él.
function dibujarGlobos() {
  const ahora = performance.now();
  const fs = Math.round(Math.max(W < 520 ? 14 : 16, Math.min(22, Math.min(W, H * 1.6) / 52))), lh = Math.round(fs * 1.3), maxAncho = Math.min(W * .78, fs * 19);
  for (let i = globos.length - 1; i >= 0; i--) {
    const g = globos[i]; if (ahora > g.hasta || !g.o.caja) { if (ahora > g.hasta) globos.splice(i, 1); continue; }
    const vida = ahora - (g.hasta - (g.ms || 2800)), a = Math.min(1, (g.hasta - ahora) / 300), esc = Math.min(1, .75 + vida / 600);
    c.font = `800 ${fs}px system-ui,sans-serif`; c.textAlign = 'center';
    const lineas = []; let l = ''; for (const pal of g.texto.split(' ')) { if (c.measureText(l + ' ' + pal).width > maxAncho && l) { lineas.push(l); l = pal; } else l = l ? l + ' ' + pal : pal; } lineas.push(l);
    const ancho = Math.max(...lineas.map(x => c.measureText(x).width)) + fs * 1.6, alto = lineas.length * lh + fs * .9;
    const cx = (g.o.caja.x0 + g.o.caja.x1) / 2, x = Math.max(ancho / 2 + 8, Math.min(W - ancho / 2 - 8, cx));
    // nunca debajo del HUD (arriba ocupa hasta ~22% de la pantalla en el celular)
    const arriba = H * .25 + alto, y = Math.min(H * .66, Math.max(arriba, g.o.caja.y0 - 14));
    c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(esc, esc); c.translate(-x, -y);
    c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
    c.fillStyle = '#fff8e8'; c.beginPath(); c.roundRect(x - ancho / 2, y - alto, ancho, alto, fs * .7); c.fill();
    c.shadowColor = 'transparent';
    // la colita apunta al objeto (si quedó encima de él, apunta hacia abajo igual)
    const px = Math.max(x - ancho / 2 + 18, Math.min(x + ancho / 2 - 18, cx));
    c.beginPath(); c.moveTo(px - 10, y - 1); c.lineTo(px + 10, y - 1); c.lineTo(px, y + 13); c.fill();
    c.strokeStyle = '#e4c779'; c.lineWidth = 2; c.beginPath(); c.roundRect(x - ancho / 2, y - alto, ancho, alto, fs * .7); c.stroke();
    c.fillStyle = '#1c2140'; lineas.forEach((ln, k) => c.fillText(ln, x, y - alto + fs * .45 + fs + k * lh));
    c.restore();
  }
}
// Gaviotas y barriletes lejanos (giran con la vista): las mismas ilustraciones animé de voladores.js, chiquitas.
const LEJANOS = { gav: [1, 2, 3].map(n => Object.assign(new Image(), { src: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/v-gaviota-${n}.webp` })), bar: Object.assign(new Image(), { src: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/v-barrilete.webp' }) };
function cieloVivo(t) {
  for (let i = 0; i < 12; i++) {
    const a = i * .53 + t * .025 * (i % 2 ? 1 : -1), rel = ((a - cam.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    if (Math.abs(rel) > 1.2) continue;
    const x = W / 2 + F * Math.tan(rel), y = HOR * (.22 + .2 * Math.sin(i * 3 + t * .4)), tam = 16 + (i % 3) * 6;
    const k = Math.sin(t * .5 + i) > .45 ? 2 : Math.floor(t * 5 + i) % 2, im = LEJANOS.gav[k];
    if (!im.naturalWidth) continue;
    const esc = tam / 250, w = im.naturalWidth * esc, h = im.naturalHeight * esc;
    c.save(); c.translate(x, y); if (i % 2) c.scale(-1, 1); c.globalAlpha = .9; c.drawImage(im, -w / 2, -h / 2, w, h); c.restore();
  }
  const kites = [[2.6, 0], [3.4, 1], [-2.2, 2]];
  for (const [a0, n] of kites) {
    const rel = ((a0 + Math.sin(t * .3 + a0) * .05 - cam.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    if (Math.abs(rel) > 1.2 || !LEJANOS.bar.naturalWidth) continue;
    const x = W / 2 + F * Math.tan(rel), y = HOR * (.3 + .05 * Math.sin(t * 1.1 + a0)), h = 34 + n * 4, w = h * LEJANOS.bar.naturalWidth / LEJANOS.bar.naturalHeight;
    c.strokeStyle = 'rgba(30,30,50,.3)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y + h * .35); c.quadraticCurveTo(x + 30, (y + HOR + 40) / 2, x + 40, HOR + 40); c.stroke();
    c.save(); c.translate(x, y); c.rotate(Math.sin(t * 1.7 + a0) * .2); c.drawImage(LEJANOS.bar, -w / 2, -h * .25, w, h); c.restore();
  }
}

// Flecha al objetivo cuando está fuera de la vista + radar.
function guia(t) {
  if (objetivo && !objetivo.oculto) {
    const p = proyectar(objetivo.x, objetivo.z), fuera = !p || p.x < 30 || p.x > W - 30;
    if (fuera) {
      const ang = Math.atan2(objetivo.x - cam.x, objetivo.z - cam.z) - cam.yaw, rel = ((ang + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      const izq = rel < 0, x = izq ? 34 : W - 34, y = H * .55 + Math.sin(t * 4) * 6;
      c.fillStyle = 'rgba(13,26,48,.85)'; c.beginPath(); c.arc(x, y, 24, 0, 7); c.fill();
      c.fillStyle = '#ffcf53'; c.beginPath(); if (izq) { c.moveTo(x - 10, y); c.lineTo(x + 6, y - 10); c.lineTo(x + 6, y + 10); } else { c.moveTo(x + 10, y); c.lineTo(x - 6, y - 10); c.lineTo(x - 6, y + 10); } c.fill();
    }
  }
  // Radar (arriba a la derecha): el mar arriba si mirás al mar; gira con la vista.
  // En un celular parado el HUD ocupa todo el ancho: el radar va debajo.
  const hud = W < H && document.querySelector('#hud:not([hidden])')?.getBoundingClientRect().bottom;
  const R = Math.min(64, W * .09), cx = W - R - 14, cy = hud ? hud + R + 10 : R + 64, esc = R / 34;
  c.fillStyle = 'rgba(13,26,48,.8)'; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
  c.save(); c.beginPath(); c.arc(cx, cy, R - 2, 0, 7); c.clip();
  const pt = (x, z) => { const dx = x - cam.x, dz = z - cam.z, s = Math.sin(cam.yaw), co = Math.cos(cam.yaw); return [cx + (dx * co - dz * s) * esc, cy - (dx * s + dz * co) * esc]; };
  // Línea de la orilla.
  if (P.suelo === 'pasto') { c.strokeStyle = 'rgba(240,245,235,.5)'; c.lineWidth = 1.5; c.beginPath(); for (const [x, z] of [[-13, -20], [13, -20], [13, 20], [-13, 20], [-13, -20]]) c.lineTo(...pt(x, z)); c.stroke(); }
  else { c.strokeStyle = colorMar; c.lineWidth = 3; c.beginPath(); const a = pt(-60, ORILLA), b = pt(60, ORILLA); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
  for (const o of cosas) {
    if (!o.radar || o.oculto) continue; const [x, y] = pt(o.x, o.z);
    c.fillStyle = o === objetivo ? '#ffcf53' : o.radar; c.beginPath(); c.arc(x, y, o === objetivo ? 4 + Math.sin(t * 6) : 3, 0, 7); c.fill();
  }
  c.restore();
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(cx, cy - 7); c.lineTo(cx + 5, cy + 5); c.lineTo(cx - 5, cy + 5); c.fill();
}

// ── Movimiento ──
const teclas = {};
addEventListener('keydown', e => { if (!e.target.closest?.('input,textarea')) teclas[e.key.toLowerCase()] = true; });
addEventListener('keyup', e => { teclas[e.key.toLowerCase()] = false; });
addEventListener('blur', () => { for (const k in teclas) teclas[k] = false; });
let arrastre = null, movido = 0, escuchando = false;
// Se arma una sola vez, sobre el canvas #mundo (lo llama iniciar(): antes solo lo hacía la playa y el predio quedaba sin control).
export function escuchar() {
  if (escuchando) return; escuchando = true;
  cv.addEventListener('pointerdown', e => { if (cam.pausa || arrastre) return; arrastre = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw: cam.yaw, dy: 0, k: e.pointerType === 'touch' ? 2.6 : 1.2 }; movido = 0; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointercancel', e => { if (arrastre && arrastre.id === e.pointerId) arrastre = null; });
  cv.addEventListener('pointermove', e => {
    if (!arrastre) { const h = !cam.pausa && cosas.find(o => o.caja && o.clic && e.clientX > o.caja.x0 && e.clientX < o.caja.x1 && e.clientY > o.caja.y0 && e.clientY < o.caja.y1); cv.style.cursor = h ? `var(--cur-${h.cursor || 'lupa'})` : 'var(--cur-normal)'; return; }
    if (e.pointerId !== arrastre.id) return;
    const dx = e.clientX - arrastre.x, dy = e.clientY - arrastre.y; movido = Math.max(movido, Math.abs(dx), Math.abs(dy));
    cam.yaw = arrastre.yaw - dx / F0 * arrastre.k;   // en el celular gira más por centímetro (la pantalla es angosta)
    arrastre.dy = dy;                        // mover() lo usa para caminar mientras el dedo sigue apoyado
  });
  cv.addEventListener('pointerup', e => {
    if (arrastre && e.pointerId !== arrastre.id) return;
    const fue = arrastre; arrastre = null; if (!fue || movido > 10 || cam.pausa) return;
    const hit = cosas.filter(o => o.caja && o.clic && e.clientX > o.caja.x0 && e.clientX < o.caja.x1 && e.clientY > o.caja.y0 && e.clientY < o.caja.y1).sort((a, b) => a.caja.prof - b.caja.prof)[0];
    if (hit) { if (hit.caja.prof > (hit.alcance || 4)) cam.meta = { x: hit.x, z: hit.z, luego: hit, parar: (hit.alcance || 4) - .6 }; else hit.clic(hit); return; }
    const a = aArena(e.clientX, e.clientY); if (a) cam.meta = { ...a, parar: .2 };
  });
}
const LIM = 34;
function mover(dt) {
  if (cam.pausa) return;
  const v = 5 * dt, s = Math.sin(cam.yaw), co = Math.cos(cam.yaw);
  if (teclas['a'] || teclas['arrowleft']) cam.yaw -= 1.7 * dt;
  if (teclas['d'] || teclas['arrowright']) cam.yaw += 1.7 * dt;
  let av = 0; if (teclas['w'] || teclas['arrowup']) av = 1; if (teclas['s'] || teclas['arrowdown']) av = -1;
  // Arrastre vertical = joystick: hacia arriba camina hacia adelante, hacia abajo retrocede (zona muerta 14 px).
  if (!av && arrastre && Math.abs(arrastre.dy) > 14) av = Math.max(-1, Math.min(1, -(arrastre.dy - Math.sign(arrastre.dy) * 14) / (H * .18)));
  if (av) { cam.meta = null; cam.x += s * v * av; cam.z += co * v * av; }
  if (cam.meta) {
    const dx = cam.meta.x - cam.x, dz = cam.meta.z - cam.z, d = Math.hypot(dx, dz);
    const giro = Math.atan2(dx, dz), dif = ((giro - cam.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    cam.yaw += dif * Math.min(1, dt * 4);
    if (d <= cam.meta.parar) { const l = cam.meta.luego; cam.meta = null; l?.clic?.(l); }
    else { cam.x += dx / d * v * 1.3; cam.z += dz / d * v * 1.3; }
  }
  // Nadie atraviesa a la gente: si la cámara queda encima de algo sólido, se corre.
  for (const o of cosas) { if (!o.solido || o.oculto) continue; const dx = cam.x - o.x, dz = cam.z - o.z, d = Math.hypot(dx, dz); if (d < o.solido && d > 0) { cam.x = o.x + dx / d * o.solido; cam.z = o.z + dz / d * o.solido; } }
  cam.x = Math.max(-LIM, Math.min(LIM, cam.x)); cam.z = Math.max(-LIM * .7, Math.min(P.suelo === 'pasto' ? LIM * .7 : ORILLA + .8, cam.z));
}
let antes = performance.now();
export const alCuadro = [];
function cuadro(ahora) {
  if (!corriendo) return;
  const crudo = ahora - antes, dt = Math.min(.05, crudo / 1000), t = ahora / 1000; antes = ahora;
  // Calidad automática: si en una tanda de 90 cuadros la mayoría tarda más de 28 ms, se baja la resolución (una vez).
  if (tope > 1 && crudo > 0 && crudo < 500) { muestras++; if (crudo > 28) lentos++; if (muestras === 90) { if (lentos > 45) { tope = 1; medir(); } muestras = lentos = 0; } }
  // El próximo cuadro se pide primero: si algo falla en este, la playa sigue andando (antes un error la congelaba para siempre).
  requestAnimationFrame(cuadro);
  try {
    mover(dt); c.clearRect(0, 0, W, H); cielo(t);
    if (P.suelo === 'pasto') { sueloPasto(t); } else { cieloVivo(t); suelo(t); } figuras(t, dt); dibujarGlobos(); guia(t);
    for (const f of alCuadro) try { f(t, dt); } catch (e) { console.error(e); }
  } catch (e) { if (!cuadro.avisado) { cuadro.avisado = true; console.error(e); } }
}
// Para animar la cámara (paneos de presentación).
export function mirarA(o, ms = 900) {
  const a0 = cam.yaw, giro = Math.atan2(o.x - cam.x, o.z - cam.z), dif = ((giro - a0 + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI, t0 = performance.now();
  return new Promise(r => { const f = () => { const k = Math.min(1, (performance.now() - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; cam.yaw = a0 + dif * e; k < 1 ? requestAnimationFrame(f) : r(); }; f(); });
}
