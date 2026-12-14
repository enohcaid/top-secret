// Playa 360 en 2.5D (canvas, sin librerías): panorama en cilindro que gira, arena y mar en perspectiva dibujados por código,
// personajes y objetos como figuras con posición en el mundo (x, z en metros), ordenadas por distancia, con sombra.
// Controles: arrastrar = mirar; clic en la arena = caminar; clic en algo = interactuar (si está lejos, camina hasta ahí); WASD/flechas.
// Mundo: z+ = mar (la orilla está en ORILLA), z- = costanera. yaw 0 = mirando al mar.
const img = s => { const i = new Image(); i.decoding = 'async'; i.src = s; return i; };
let cv, c, W, H, F, HOR, PANO = null, P = { linea: .62, vert: .9, giro: 0 }, corriendo = false, colorMar = '#3f8fb8';
export const ORILLA = 15;
export const cam = { x: 0, z: 0, yaw: 0, alto: 1.6, meta: null, pausa: false };
export const cosas = [];
export let objetivo = null;
export const setObjetivo = o => { objetivo = o; };
const OJO = () => F * cam.alto;

function medir() { const d = Math.min(2, devicePixelRatio); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); F = Math.max(W, H * 1.3) * .62; HOR = H * .46; }

export function iniciar(canvas, { panorama, linea = .62, vert = .9, giro = 0 } = {}) {
  cv = canvas; c = cv.getContext('2d'); P = { linea, vert, giro };
  if (panorama) { PANO = img(panorama); PANO.onload = () => { colorMar = muestra(PANO, linea); }; }
  medir(); addEventListener('resize', medir);
  if (!corriendo) { corriendo = true; antes = performance.now(); requestAnimationFrame(cuadro); }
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

export function poner(o) { o.f = (o.frames || []).map(img); o.t0 = o.t0 ?? Math.random() * 9; cosas.push(o); return o; }
export function quitar(o) { const i = cosas.indexOf(o); if (i >= 0) cosas.splice(i, 1); }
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
function cielo(t) {
  if (!PANO?.naturalWidth) { const g = c.createLinearGradient(0, 0, 0, HOR); g.addColorStop(0, '#6f86d6'); g.addColorStop(1, '#f6b47a'); c.fillStyle = g; c.fillRect(0, 0, W, HOR); return; }
  // El panorama cubre 360°: su ancho en pantalla = 2πF. Se usa desde arriba hasta la línea donde empieza la arena.
  const pw = 2 * Math.PI * F, recorte = PANO.naturalHeight * P.linea, ph = pw * recorte / PANO.naturalWidth * P.vert, top = HOR - ph;
  let x0 = W / 2 - ((cam.yaw + P.giro) / (2 * Math.PI)) * pw;
  x0 = ((x0 % pw) + pw) % pw - pw;
  for (let x = x0; x < W; x += pw) c.drawImage(PANO, 0, 0, PANO.naturalWidth, recorte, x, top, pw, ph);
  if (top > 0) { const g = c.createLinearGradient(0, 0, 0, top + 1); g.addColorStop(0, '#4d63c4'); g.addColorStop(1, '#6f86d6'); c.fillStyle = g; c.fillRect(0, 0, W, top + 1); }
}
// Fila de pantalla → recta en el mundo: para cada fila, z(x) es lineal en x. Devuelve el x de pantalla donde z = valor.
function cruce(y, zValor) {
  const prof = OJO() / (y - HOR), s = Math.sin(cam.yaw), co = Math.cos(cam.yaw);
  // z = cam.z - lat*s + prof*co, lat = (x - W/2) * prof / F
  if (Math.abs(s) < 1e-4) return null;
  const lat = (cam.z + prof * co - zValor) / s; return W / 2 + lat * F / prof;
}
function suelo(t) {
  const g = c.createLinearGradient(0, HOR, 0, H);
  g.addColorStop(0, '#d9a066'); g.addColorStop(.3, '#eab274'); g.addColorStop(1, '#f2c88a');
  c.fillStyle = g; c.fillRect(0, HOR, W, H - HOR);
  const co = Math.cos(cam.yaw), s = Math.sin(cam.yaw);
  // Arena mojada, espuma y mar: por filas (cada 2px), del lado del mundo donde z supera cada límite.
  const capas = [
    [ORILLA - 2.2, 'rgba(176,120,70,.45)', 0], // arena mojada
    [ORILLA, '#fff6e4', .35], // espuma (ondula)
    [ORILLA + .45, null, .35], // agua: turquesa cerca, azul profundo lejos
  ];
  for (const [zl, col, ola] of capas) {
    c.fillStyle = col || '#000';
    for (let y = Math.ceil(HOR) + 1; y < H; y += 2) {
      const prof = OJO() / (y - HOR); if (prof > 400) continue;
      if (!col) { const k = Math.min(1, Math.max(0, (prof - 4) / 70)) ** .6; c.fillStyle = `rgb(${71 - 45 * k | 0},${193 - 95 * k | 0},${201 - 50 * k | 0})`; }
      const z = zl + (ola ? Math.sin(t * 1.3 + prof * .05) * ola + Math.sin(t * .7) * ola * .6 : 0);
      const zc = cam.z + prof * co; // z en el centro de la fila
      const xb = cruce(y, z);
      if (xb == null) { if (zc > z) c.fillRect(0, y, W, 2); continue; }
      // ¿De qué lado de xb el z es mayor? dz/dx = -s*prof/F
      if (s > 0) c.fillRect(0, y, Math.max(0, Math.min(W, xb)), 2); else c.fillRect(Math.max(0, xb), y, W, 2);
    }
  }
  // Brillos del agua.
  c.fillStyle = '#fffbe9';
  for (let i = 0; i < 70; i++) {
    const wx = ((i * 37.7) % 80) - 40, wz = ORILLA + 2 + ((i * 13.3) % 60);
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
    const fr = o.f[i], im = fr?.naturalWidth ? fr : null;
    const w = im ? h * im.naturalWidth / im.naturalHeight : h * (o.ancho || .4);
    const sube = (o.sobre || 0) * p.k + (o.salto ? Math.abs(Math.sin((t + o.t0) * o.salto)) * h * .06 : 0);
    if (!o.sinSombra) { c.fillStyle = 'rgba(80,40,30,.25)'; c.beginPath(); c.ellipse(p.x, p.y, w * .42, Math.max(2, h * .045), 0, 0, 7); c.fill(); }
    if (o === objetivo) { const a = .5 + .5 * Math.sin(t * 5); c.strokeStyle = `rgba(255,207,83,${.4 + a * .5})`; c.lineWidth = Math.max(2, p.k * .05); c.beginPath(); c.ellipse(p.x, p.y, w * .55 + a * 6, Math.max(4, h * .07) + a * 2, 0, 0, 7); c.stroke(); }
    c.globalAlpha = Math.max(.6, Math.min(1, 1.3 - p.prof / 70));
    const y0 = p.y - h - sube;
    if (im) { if (o.espejo) { c.save(); c.translate(p.x, 0); c.scale(-1, 1); c.drawImage(im, -w / 2, y0, w, h); c.restore(); } else c.drawImage(im, p.x - w / 2, y0, w, h); }
    else if (o.dibujo) o.dibujo(c, p, t, w, h, y0);
    c.globalAlpha = 1;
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

// Gaviotas y barriletes por código (giran con la vista).
function cieloVivo(t) {
  for (let i = 0; i < 12; i++) {
    const a = i * .53 + t * .025 * (i % 2 ? 1 : -1), rel = ((a - cam.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    if (Math.abs(rel) > 1.2) continue;
    const x = W / 2 + F * Math.tan(rel), y = HOR * (.22 + .2 * Math.sin(i * 3 + t * .4)), z = 6 + (i % 3) * 2, al = Math.sin(t * 8 + i) * 3;
    c.strokeStyle = '#1c2140'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x - z, y + al); c.quadraticCurveTo(x - z / 2, y - 4, x, y); c.quadraticCurveTo(x + z / 2, y - 4, x + z, y + al); c.stroke();
  }
  const kites = [[2.6, '#ffcf53'], [3.4, '#ff6a4d'], [-2.2, '#3ccf7a']];
  for (const [a0, col] of kites) {
    const rel = ((a0 + Math.sin(t * .3 + a0) * .05 - cam.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    if (Math.abs(rel) > 1.2) continue;
    const x = W / 2 + F * Math.tan(rel), y = HOR * (.3 + .05 * Math.sin(t * 1.1 + a0)), r = 12;
    c.save(); c.translate(x, y); c.rotate(Math.sin(t * 1.7 + a0) * .25);
    c.fillStyle = col; c.beginPath(); c.moveTo(0, -r); c.lineTo(r * .7, 0); c.lineTo(0, r * 1.3); c.lineTo(-r * .7, 0); c.fill();
    c.strokeStyle = '#1c2140'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, r * 1.3); for (let k = 1; k < 8; k++) c.lineTo(Math.sin(t * 3 + k) * 5, r * 1.3 + k * 7); c.stroke();
    c.restore();
    c.strokeStyle = 'rgba(30,30,50,.35)'; c.beginPath(); c.moveTo(x, y + r * 1.3); c.lineTo(x + 40, HOR + 40); c.stroke();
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
  const R = Math.min(64, W * .09), cx = W - R - 14, cy = R + 64, esc = R / 34;
  c.fillStyle = 'rgba(13,26,48,.8)'; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
  c.save(); c.beginPath(); c.arc(cx, cy, R - 2, 0, 7); c.clip();
  const pt = (x, z) => { const dx = x - cam.x, dz = z - cam.z, s = Math.sin(cam.yaw), co = Math.cos(cam.yaw); return [cx + (dx * co - dz * s) * esc, cy - (dx * s + dz * co) * esc]; };
  // Línea de la orilla.
  c.strokeStyle = colorMar; c.lineWidth = 3; c.beginPath(); const a = pt(-60, ORILLA), b = pt(60, ORILLA); c.moveTo(...a); c.lineTo(...b); c.stroke();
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
let arrastre = null, movido = 0;
export function escuchar() {
  cv.addEventListener('pointerdown', e => { if (cam.pausa) return; arrastre = { x: e.clientX, yaw: cam.yaw }; movido = 0; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => {
    if (!arrastre) { const h = !cam.pausa && cosas.some(o => o.caja && o.clic && e.clientX > o.caja.x0 && e.clientX < o.caja.x1 && e.clientY > o.caja.y0 && e.clientY < o.caja.y1); cv.style.cursor = h ? 'pointer' : 'grab'; return; }
    const dx = e.clientX - arrastre.x; movido = Math.max(movido, Math.abs(dx)); cam.yaw = arrastre.yaw - dx / F * 1.2;
  });
  cv.addEventListener('pointerup', e => {
    const fue = arrastre; arrastre = null; if (!fue || movido > 6 || cam.pausa) return;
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
  cam.x = Math.max(-LIM, Math.min(LIM, cam.x)); cam.z = Math.max(-LIM * .7, Math.min(ORILLA + .8, cam.z));
}
let antes = performance.now();
export const alCuadro = [];
function cuadro(ahora) {
  if (!corriendo) return;
  const dt = Math.min(.05, (ahora - antes) / 1000), t = ahora / 1000; antes = ahora;
  mover(dt); c.clearRect(0, 0, W, H); cielo(t); cieloVivo(t); suelo(t); figuras(t, dt); guia(t);
  for (const f of alCuadro) f(t, dt);
  requestAnimationFrame(cuadro);
}
// Para animar la cámara (paneos de presentación).
export function mirarA(o, ms = 900) {
  const a0 = cam.yaw, giro = Math.atan2(o.x - cam.x, o.z - cam.z), dif = ((giro - a0 + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI, t0 = performance.now();
  return new Promise(r => { const f = () => { const k = Math.min(1, (performance.now() - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; cam.yaw = a0 + dif * e; k < 1 ? requestAnimationFrame(f) : r(); }; f(); });
}
