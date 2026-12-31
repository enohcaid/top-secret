#!/usr/bin/env node
// "Pausá el video: tu 2027 en Clubs Pro" (idea pausa-tu-2027 del lote viral-boton-2026-12): gancho "PAUSÁ EL VIDEO YA"
// con las cartas pasando desenfocadas detrás, 16 cartas de predicción (una por jugador de ROSTER_T5) que pasan una por
// corte, demasiado rápido para leerlas sin pausar, y frenazo en el drop sobre la carta tapada: "¿Qué te tocó? Comentalo."
//
// Decisiones (producción sin supervisión):
//   - Las 16 cartas duran ~0,17 s (un cuarto de pulso del tema) y el tramo de 2 a 13 s es de 11 s: las cartas dan
//     unas cuatro vueltas. Cada vuelta en otro orden (mezcla fija con semilla), sin repetir carta, transición ni color
//     en dos cortes seguidos: no hay dos cuadros iguales.
//   - Los cortes se cuentan hacia atrás desde el drop (el frenazo cae justo ahí); el gancho absorbe lo que sobra.
//   - Renders existentes (Kit 1), uno distinto por jugador. Descartados: los Gesto4 de rivarola90 y Cabers14 (son del
//     look anterior, 2026-10-05), el Gesto4 de RS32-DaniStone (pelo de otro color) y el Unica4 de Nahuel-Perez-1 (barrida
//     en el piso). Ivan_Cabj_La12, de pie.
//   - Predicciones de 6 palabras o menos (las del guion que pasaban, acortadas) y sin doble sentido: "Metés el gol del
//     año en VPN" → "Gol del año en VPN"; "El DT te deja de titular" (se lee al revés) → "Arrancás de titular todo el año".
//     La del penal no va en la carta del arquero.
//   - Sin voz (pieza visual y musical, como pide el guion). Una sola imagen nueva: el fondo de las cartas.
//
//   node scripts/social/piezas/2026-12-31-pausa-tu-2027.mjs
//     --cuadros     hoja con las 16 cartas, el gancho y el final en fuentes/redes/viral/pausa-tu-2027/hoja.jpg
//     --sin-lote    renderiza todo pero no sube ni carga el lote
//     --sin-render  reusa el video base: rehace portada, sube y carga el lote
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import sharp from 'sharp';
import ffmpeg from 'ffmpeg-static';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';
import { putFile } from '../../lib/r2.mjs';
import { elegirMusica, infoTema, creditoTexto } from '../../lib/musica.mjs';
import { video, archivo } from '../lib/render.mjs';
import { pulso } from '../lib/espectro.mjs';
import { generarImagen, cerrar } from '../lib/imagen.mjs';
import { portada, conPortada, subirPortada } from '../lib/portada.mjs';
import { agregarLote } from '../lib/aprobaciones.mjs';
import { revisarPieza } from '../../../revisar-textos.js';

const DIR = path.join(ROOT, 'fuentes/redes/viral/pausa-tu-2027');
const ID = 'viral-pausa-tu-2027-2026-12-31';
const PLANTILLA = 'pausa.html';
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [pausa] ${m}`);
const flag = f => process.argv.includes(f);
fs.mkdirSync(DIR, { recursive: true });

// ── Las 16 cartas, en el orden de ROSTER_T5 (pose = render en Renders/<gamertag>/) ──
const CARTAS = [
  { gt: 'Ivan_Cabj_La12', num: 12, pose: 'Pose4', prediccion: 'Tu primer gol de cabeza' },
  { gt: 'rivarola90', num: 2, pose: 'Unica4', prediccion: 'Atajás un penal siendo central' },
  { gt: 'Cabers14', num: 5, pose: 'Brazos4', prediccion: 'Te convocan los cinco días' },
  { gt: 'Nahuel-Perez-1', num: 3, pose: 'Gesto4', prediccion: 'Remontás un 0-2 un lunes' },
  { gt: 'TP-MADLIONSYT', num: 16, pose: 'Gesto4', prediccion: 'Tu micrófono por fin anda' },
  { gt: 'Huber236', num: 11, pose: 'Gesto4', prediccion: 'Por fin te pasan la pelota' },
  { gt: 'Guiidow', num: 20, pose: 'Gesto4', prediccion: 'Cero lag en todo el año' },
  { gt: 'menardi__14', num: 4, pose: 'Gesto4', prediccion: 'Ganás por W.O. y festejás igual' },
  { gt: 'zPibu__', num: 30, pose: 'Gesto4', prediccion: 'Te piden la camiseta' },
  { gt: 'Juan_Martinez4', num: 6, pose: 'Unica4', prediccion: 'Ganás una final en el 90' },
  { gt: 'RS32-DaniStone', num: 8, pose: 'Pose4', prediccion: 'Asistencia de taco que nadie vio' },
  { gt: 'Daniel Osvaldo9', num: 10, pose: 'Unica4', prediccion: 'Arrancás de titular todo el año' },
  { gt: 'Starkhei', num: 21, pose: 'Unica4', prediccion: 'Sos el jugador de la semana' },
  { gt: 'fedeavv9', num: 9, pose: 'Gesto4', prediccion: 'Gol del año en VPN' },
  { gt: 'BlackPanther-CG', num: 7, pose: 'Gesto4', prediccion: 'Tu chilena entra en el compilado' },
  { gt: 'gualichoo', num: 19, pose: 'Unica4', prediccion: 'Tu lateral te tira el caño' },
];
// Ajustes a mano del recorte (cy: corrimiento vertical en fracciones del alto del cuerpo; cx: horizontal en px)
const AJUSTE = {};
for (const k of CARTAS) {
  const pal = k.prediccion.split(/\s+/).length;
  if (pal > 6) throw new Error(`"${k.prediccion}" tiene ${pal} palabras (máximo 6)`);
  if (/\b(la (pone|mete)|met[eé]s|se la)\b/i.test(k.prediccion)) throw new Error(`"${k.prediccion}": posible doble sentido`);
}
if (new Set(CARTAS.map(k => k.prediccion)).size !== CARTAS.length || new Set(CARTAS.map(k => k.gt)).size !== CARTAS.length) throw new Error('Cartas repetidas');

// Recorte de cada render, de la cabeza al pecho y centrado en la cara: la cara es el tramo más angosto de arriba del cuerpo
async function recorte(gt, pose) {
  const f = path.join(ROOT, 'Renders', gt, pose + '.png');
  if (!fs.existsSync(f)) throw new Error('Falta ' + f);
  const { data, info } = await sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info, filas = [];
  for (let y = 0; y < h; y++) {
    let a = -1, b = -1, s = 0, n = 0;
    for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 40) { if (a < 0) a = x; b = x; s += x; n++; }
    filas.push(n ? { a, b, c: s / n, n } : null);
  }
  const top = filas.findIndex(Boolean), bot = h - 1 - [...filas].reverse().findIndex(Boolean), alto = bot - top;
  // la cara: entre el 3 % y el 14 % del cuerpo, la fila con menos píxeles llenos que esté cerca del centro
  let cara = null;
  for (let y = top + Math.round(alto * .03); y < top + alto * .14; y++) { const r = filas[y]; if (r && (!cara || r.n < cara.n)) cara = { ...r, y }; }
  const aj = AJUSTE[gt] || {};
  const rh = Math.round(alto * .40), rw = Math.round(rh * 924 / 740);
  const cx = Math.round(cara.c + (aj.cx || 0)), ry = Math.round(cara.y - alto * (.12 - (aj.cy || 0)));
  return { archivo: f, recorte: [cx - rw / 2, ry, rw, rh] };
}

// ── Fondo de las cartas: una sola imagen nueva (vestuario de noche con los fuegos de Año Nuevo, sin gente) ──
const ESCENA = `El vestuario de Top Secret FC de noche, VACÍO, sin ninguna persona. Bancos de madera oscura y casilleros negros con detalles dorados a los costados; camisetas negras con ribetes dorados colgadas de espaldas en los casilleros (sin nombres ni números legibles). Al fondo, centrado, un ventanal grande por el que se ven fuegos artificiales de Año Nuevo dorados y blancos estallando sobre la ciudad de noche. Luz cálida y baja del vestuario, reflejos dorados de los fuegos en el piso. Encuadre frontal y simétrico, plano general, mucha profundidad. Nada de personas, siluetas ni reflejos de gente.`;
let fondo;
try { fondo = await generarImagen({ id: 'fondo', escena: ESCENA, jugadores: [], vertical: true, excluirAdjuntos: true, carpeta: DIR }); }
finally { await cerrar(); }

// ── Música: el drop del tema (el salto de energía más grande después del segundo 13) y su pulso ──
const musica = await elegirMusica('viral-pausa-tu-2027');
const tema = infoTema(musica);
function dropYPulso(mp3) {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-i', mp3, '-ac', '1', '-ar', '11025', '-f', 's16le', '-'], { maxBuffer: 512 << 20 });
  if (r.status !== 0) throw new Error('ffmpeg (música): ' + r.stderr);
  const pcm = new Int16Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length >> 1);
  const M = 110, en = new Float32Array(Math.floor(pcm.length / M));        // energía cada 10 ms
  for (let i = 0; i < en.length; i++) { let s = 0; for (let j = 0; j < M; j++) s += Math.abs(pcm[i * M + j]); en[i] = s / M; }
  const flujo = en.map((v, i) => i ? Math.max(0, v - en[i - 1]) : 0);
  const media = (a, b) => { let s = 0; for (let i = Math.max(0, a); i < Math.min(en.length, b); i++) s += en[i]; return s / Math.max(1, b - a); };
  // el drop: donde los 2 s que siguen suenan más fuerte que los 2 s de antes (dejando 13 s de tema antes y 3 después)
  let drop = 0, mejor = 0;
  for (let i = 1300; i < en.length - 300; i += 5) { const q = media(i, i + 200) / media(i - 200, i); if (q > mejor) { mejor = q; drop = i; } }
  // el golpe exacto: el mayor salto de energía en ±0,35 s
  let pico = -1; for (let i = drop - 35; i <= drop + 35; i++) if (flujo[i] > pico) { pico = flujo[i]; drop = i; }
  // …y su arranque: la energía pega el salto antes del mayor escalón (con el pico solo, el frenazo quedaba 0,1 s tarde)
  const piso = media(drop - 40, drop - 20), lleno = media(drop, drop + 10);
  while (drop > 0 && en[drop - 1] > piso + (lleno - piso) * .15) drop--;
  // el pulso del tema (pulso() de lib/espectro) afinado a lo que mejor calza con los golpes de los 13 s anteriores
  // (buscando en todo el rango salía 2/3 del pulso real)
  const base = pulso(mp3, 15).beat;
  let beat = base, top = -1;
  for (let P = base - .02; P <= base + .02; P += .0005) {
    let s = 0; for (let k = 1; k <= Math.floor(13 / P); k++) { const j = Math.round((drop / 100 - k * P) * 100); s += Math.max(flujo[j - 1] || 0, flujo[j] || 0, flujo[j + 1] || 0); }
    s /= Math.floor(13 / P); if (s > top) { top = s; beat = P; }
  }
  return { drop: drop / 100, beat, salto: mejor };
}
const { drop, beat: B, salto } = dropYPulso(musica);
const FRENAZO = 13;
// Calibración: decodificado con -ss (como lo hace video()) el golpe sale ~0,09 s antes que en el decodificado entero; se
// mide dónde cae de verdad y se corre el arranque del tema para que pegue justo en el frenazo
function golpeDesde(desde) {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-ss', desde.toFixed(3), '-t', String(FRENAZO + 1), '-i', musica, '-ac', '1', '-ar', '11025', '-f', 's16le', '-'], { maxBuffer: 256 << 20 });
  const pcm = new Int16Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length >> 1), M = 22, en = [];
  for (let i = 0; i + M <= pcm.length; i += M) { let q = 0; for (let j = 0; j < M; j++) q += Math.abs(pcm[i + j]); en.push(q / M); }
  // el mayor escalón (10 ms contra los 30 ms de antes) cerca del frenazo, y de ahí para atrás hasta el piso del silencio previo
  const a = Math.round((FRENAZO - .4) * 500), b = Math.round((FRENAZO + .4) * 500), m = (i, j) => { let q = 0; for (let k = i; k < j; k++) q += en[k] || 0; return q / (j - i); };
  let k = a, mejor = -1; for (let i = a; i < b; i++) { const d = m(i, i + 5) - m(i - 15, i); if (d > mejor) { mejor = d; k = i; } }
  const piso = Math.min(...en.slice(k - 50, k)), lleno = m(k, k + 5);
  while (k > a && en[k - 1] > piso + (lleno - piso) * .15) k--;
  return k / 500;
}
let musicaDesde = drop - FRENAZO;
musicaDesde += golpeDesde(musicaDesde) - FRENAZO;
log(`Golpe del tema en el video: ${golpeDesde(musicaDesde).toFixed(3)} s (frenazo ${FRENAZO} s)`);
// cada carta dura un cuarto de pulso si da entre 0,12 y 0,25 s; si no, medio pulso
const SUB = B / 4 >= .12 ? B / 4 : B / 2;
const CORTES = Math.floor((FRENAZO - 2) / SUB + 1e-6), GANCHO = FRENAZO - CORTES * SUB;
const FIN = FRENAZO + Math.max(1, Math.round(2 / B)) * B;
const PULSOS = []; for (let k = -Math.ceil(FRENAZO / B); k * B + FRENAZO < FIN + .01; k++) if (k * B + FRENAZO >= 0) PULSOS.push(+(FRENAZO + k * B).toFixed(4));
log(`Tema: ${tema.titulo} · drop ${drop.toFixed(2)} s (salto ×${salto.toFixed(2)}) · pulso ${B.toFixed(4)} s · carta ${SUB.toFixed(3)} s · ${CORTES} cortes · gancho ${GANCHO.toFixed(2)} s · total ${FIN.toFixed(2)} s · tema desde ${musicaDesde.toFixed(2)} s`);
if (musicaDesde < 0) throw new Error('El drop cae antes del segundo 13 del tema');

// Orden de las cartas: vueltas de 16 en otro orden cada una, sin repetir carta, transición ni color seguidos
function azar(s) { return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const r = azar(2027), orden = [], trans = [], color = [];
while (orden.length < CORTES) {
  let vuelta;
  // entre el final de una vuelta y el arranque de la otra no se repite ninguna de las últimas 6 cartas
  const ultimas = orden.slice(-6);
  do { vuelta = [...CARTAS.keys()].map(i => [r(), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i); } while (vuelta.slice(0, 6).some(i => ultimas.includes(i)));
  orden.push(...vuelta);
}
orden.length = CORTES;
for (let k = 0; k < CORTES; k++) {
  let t, c; do t = Math.floor(r() * 4); while (t === trans.at(-1)); do c = Math.floor(r() * 8); while (c === color.at(-1));
  trans.push(t); color.push(c);
}
for (const i of CARTAS.keys()) if (!orden.includes(i)) throw new Error(`La carta de ${CARTAS[i].gt} no aparece`);

const cartas = [];
for (const k of CARTAS) { const { archivo: f, recorte: rc } = await recorte(k.gt, k.pose); cartas.push({ ...k, pose: archivo(f), recorte: rc }); }
const datos = {
  cartas, fondo: archivo(fondo), escudo: archivo(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png')),
  T: { gancho: GANCHO, sub: SUB, cortes: CORTES, frenazo: FRENAZO, fin: FIN, pulsos: PULSOS }, orden, trans, color,
};

// ── Hoja de cuadros: las 16 cartas quietas, el gancho y el final ──
if (flag('--cuadros')) {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => log('ERROR página: ' + e.message));
  await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas', PLANTILLA)));
  await p.evaluate(d => pintar(d), datos);
  const M = [.05, .5, 1.2, GANCHO - .05];
  for (const i of CARTAS.keys()) { const k = orden.indexOf(i); M.push(GANCHO + k * SUB + SUB * .6); }
  M.push(FRENAZO + .02, FRENAZO + .6, FIN - .05);
  const cols = 8, cw = 270, ch = 480, comp = [];
  for (const [i, t] of M.entries()) {
    await p.evaluate(t => mostrar(0, t), t);
    const buf = await p.locator('#lienzo').screenshot({ type: 'jpeg', quality: 85 });
    comp.push({ input: await sharp(buf).resize(cw, ch).toBuffer(), left: (i % cols) * cw, top: Math.floor(i / cols) * ch });
  }
  await b.close();
  await sharp({ create: { width: cols * cw, height: Math.ceil(M.length / cols) * ch, channels: 3, background: '#000' } }).composite(comp).jpeg({ quality: 88 }).toFile(path.join(DIR, 'hoja.jpg'));
  log('Hoja en ' + path.join(DIR, 'hoja.jpg'));
  process.exit(0);
}
const unCuadro = process.argv.find(a => a.startsWith('--cuadro='));
if (unCuadro) {
  const t = Number(unCuadro.split('=')[1]);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas', PLANTILLA)));
  await p.evaluate(d => pintar(d), datos);
  await p.evaluate(t => mostrar(0, t), t);
  await p.locator('#lienzo').screenshot({ path: path.join(DIR, 'cuadro.jpg'), type: 'jpeg', quality: 90 });
  await b.close();
  process.exit(0);
}

// ── Video ──
const base = path.join(DIR, 'pausa-tu-2027-base.mp4'), mp4 = path.join(DIR, 'pausa-tu-2027.mp4'), jpg = path.join(DIR, 'pausa-tu-2027-portada.jpg');
if (!flag('--sin-render') || !fs.existsSync(base)) {
  log(`Render (${Math.round(FIN * 60)} cuadros a 60 fps)…`);
  await video(PLANTILLA, datos, base, { escenas: [{ n: 0, dur: FIN }], fps: 60, desenfoque: true, musica, musicaDesde });
}

// Portada: la parte de arriba de una carta de verdad (la de Juan_Martinez4) sobre negro, y abajo el título:
// negra y dorada como el arranque (los 2 cuadros de portada quedan en la costura del loop)
const fotoPortada = path.join(DIR, 'pausa-foto-portada.jpg');
{
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas', PLANTILLA)));
  await p.evaluate(d => pintar(d), datos);
  const k = orden.indexOf(CARTAS.findIndex(c => c.gt === 'Juan_Martinez4'));
  await p.evaluate(t => mostrar(0, t), GANCHO + k * SUB + SUB * .6);
  const carta = await p.locator('#lienzo').screenshot({ type: 'png' });
  await b.close();
  const arriba = await sharp(carta).extract({ left: 0, top: 150, width: 1080, height: 880 }).toBuffer();
  await sharp({ create: { width: 1080, height: 1920, channels: 3, background: '#050403' } }).composite([{ input: arriba, left: 0, top: 70 }]).jpeg({ quality: 94 }).toFile(fotoPortada);
}
await portada({ imagen: fotoPortada, kicker: 'Tu 2027 en Clubs Pro', titulo: '*Pausá* el video', dato: '16', foco: '50% 0%' }, jpg);
fs.rmSync(fotoPortada, { force: true });
conPortada(base, jpg, mp4);
if (flag('--sin-lote')) { log('Listo (sin lote): ' + mp4); process.exit(0); }

// ── Lote ──
const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media', v = Date.now().toString(36);
await putFile(mp4, 'social/viral/pausa-tu-2027.mp4');
const uVid = `${MEDIA}/social/viral/pausa-tu-2027.mp4?v=${v}`;
const uPortada = await subirPortada(jpg, 'social/viral/pausa-tu-2027-portada.jpg');
const desc = `${FIN.toFixed(0)} s · sin voz (pieza visual y musical, como pide el guion: el gancho va en pantalla) · gancho "PAUSÁ EL VIDEO YA" con las cartas desenfocadas detrás · 16 cartas, una por jugador del plantel actual con su render (Kit 1, una pose distinta cada uno) sobre el vestuario de noche con los fuegos de Año Nuevo (única imagen nueva, ChatGPT) · cada carta ${SUB.toFixed(2)} s, un cuarto de pulso del tema; dan unas cuatro vueltas en otro orden cada una, con transición (glitch, franja, zoom, estroboscopio) y destello de color distintos en cada corte · frenazo en el drop sobre la carta tapada con el "?", "¿Qué te tocó? Comentalo" y "Feliz 2027"; el final vuelve al negro del arranque para que se repita solo · predicciones de 6 palabras o menos: dos del guion se cambiaron ("Metés el gol del año" por doble sentido, "El DT te deja de titular" porque se lee al revés) y tres se acortaron · música: ${tema.titulo}.`;
const PROTAS = CARTAS.map(k => k.gt);
const P = o => ({ decision: 'pendiente', protagonistas: PROTAS, descripcion: desc, musica: tema.titulo, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: mp4 }, portada: { url: uPortada, local: jpg }, ...o });
const lote = {
  id: ID, tipo: 'viral', creado: new Date().toISOString(), idea: { lote: 'viral-boton-2026-12', pieza: 'pausa-tu-2027' },
  titulo: 'Pausá el video: tu 2027 en Clubs Pro', piezas: [
    P({ id: 'ig-reel', red: 'instagram', formato: 'Reel · Pausá el video', metodo: 'ig-reel',
      texto: `Pausá el video: lo que te toque es tu 2027 en Clubs Pro.\n\n16 predicciones, una por jugador del plantel, de Ivan_Cabj_La12 a gualichoo.\n\n¿Qué te salió? Etiquetá a tu dupla para que pruebe.\n\n#TopSecretFC #ClubsPro #EAFC` }),
    P({ id: 'tiktok', red: 'tiktok', formato: 'Video · Pausá el video', metodo: 'tiktok',
      texto: `Pausalo y fijate qué te toca en 2027. Una carta por jugador, con Starkhei, fedeavv9 y todo el plantel. Comentá la tuya y etiquetá a tu dupla #TopSecretFC #ProClubs #EAFC #ClubsPro` }),
    P({ id: 'yt-short', red: 'youtube', formato: 'Short · Pausá el video', metodo: 'youtube',
      titulo: 'Pausá el video: tu 2027 en Pro Clubs | EA FC',
      texto: `16 cartas, una por jugador de Top Secret, del arquero Ivan_Cabj_La12 al extremo gualichoo. Pausá y fijate cuál te tocó para 2027. #Shorts #ProClubs #EAFC` }),
    P({ id: 'x-video', red: 'x', formato: 'Video · Pausá el video', metodo: 'x-video',
      texto: `Pausá el video y fijate tu 2027 en Clubs Pro. Una carta por jugador, con Guiidow, BlackPanther-CG y todo el plantel. ¿Cuál te tocó? #TopSecretFC` }),
  ],
};
let avisos = 0;
for (const p of lote.piezas) {
  const final = { ...p, texto: `${p.texto}\n\n${creditoTexto(p.musica)}` };
  for (const x of revisarPieza(final, lote)) { avisos++; log(`  aviso ${p.id}: ${x.msg}`); }
}
if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
await agregarLote(lote);
log('Listo: ' + uVid);
process.exit(0);
