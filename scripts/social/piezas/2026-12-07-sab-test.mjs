#!/usr/bin/env node
// "Test: ¿cuánto sabés de Clubs Pro?" (idea sab-test del guion viral-guiones-2026-12-07): cinco preguntas con tres
// opciones sobre imágenes reales del vivo. Cada pregunta: la imagen esmerilada mientras Elena la lee, cuenta de 3 s con un
// tic por segundo y revelación: la imagen nítida con un recuadro dorado sobre lo que prueba la respuesta, la opción
// correcta en dorado y una casilla más en el marcador de avance de arriba. Cierre: "0 a 2: amistoso · 3 a 4: suplente · 5: titular".
//
// Decisiones (producción sin supervisión):
//   - Preguntas comprobables: cada respuesta la muestra el propio juego en el vivo del 1/12 (fuentes/goles/vvivo-2026-12-01),
//     y ese cuadro es la imagen de la revelación. Preguntas, pruebas y descartes en fuentes/redes/viral/sab-test/hallazgos.md.
//       1 once humanos (lobby "Disponibles: 8/11") · 2 los puestos vacíos los juega la IA (lobby, puestos sin gamertag)
//       3 un humano puede atajar (lobby, PO con Cabj_La12) · 4 goles esperados = qué tan claras fueron las chances (cartel
//       del juego) · 5 la difícil: la primera nota de la ficha final es la "Calificación de rol".
//   - Voz (Elena) solo para leer las preguntas, como pide el guion; las opciones y las respuestas no se dicen (es un juego).
//     El gancho dice "Cinco preguntas de Clubs Pro" (el título del test) para tener voz en los primeros 2 s. Cierre sin voz.
//   - Se evitan cuadros con resultados (el cartel FIN DEL PARTIDO de 2600-2606). El escudo del juego queda fuera de los
//     recortes del lobby.
//   - "Si sacás 5 de 5, entrás a la convocatoria" del gancho se dice como "5 de 5 es titular" (el texto del guion): no se
//     ofrece un lugar real en el club.
//   - Redes: Reel, TikTok, Short y carrusel de Instagram (las del guion). Carrusel: portada → clave → una placa por
//     pregunta (desde la 2.ª, arriba la respuesta de la anterior) → resumen con las cinco respuestas → la escala (8 + portada).
//
//   node scripts/social/piezas/2026-12-07-sab-test.mjs
//     --cuadros     hoja de cuadros clave en fuentes/redes/viral/sab-test/hoja.jpg, sin renderizar
//     --placas      solo el carrusel
//     --sin-lote    renderiza todo pero no sube ni carga el lote
//     --sin-render  reusa el video base: rehace sonido, voz y portada, sube y carga el lote
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import sharp from 'sharp';
import ffmpeg from 'ffmpeg-static';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';
import { putFile } from '../../lib/r2.mjs';
import { elegirMusica, infoTema, creditoTexto } from '../../lib/musica.mjs';
import { controlarCarrusel } from '../../lib/reglas-redes.mjs';
import { video, carrusel, archivo } from '../lib/render.mjs';
import { narracion, agregarVoz } from '../lib/voz.mjs';
import { portada, conPortada, subirPortada } from '../lib/portada.mjs';
import { agregarLote } from '../lib/aprobaciones.mjs';
import { revisarPieza } from '../../../revisar-textos.js';

const DIR = path.join(ROOT, 'fuentes/redes/viral/sab-test');
const VOD = path.join(ROOT, 'fuentes/goles/vvivo-2026-12-01/source.mp4');
const ID = 'viral-sab-test-2026-12-07';
const PLANTILLA = 'test-clubs.html';
const K = 1.5, FPS = 30;
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [test] ${m}`);
const flag = f => process.argv.includes(f);
fs.mkdirSync(DIR, { recursive: true });

// ── Tramos del vivo del 1/12 (segundo de source.mp4 y largo) ──
const TRAMOS = {
  gancho: { desde: 2637.6, largo: 4.6 },    // la previa: los nuestros con sus estilos de juego
  lobby: { desde: 1018.0, largo: 6.0 },     // lobby del club: 8/11, puestos libres, PO humano
  xg: { desde: 749.6, largo: 3.0 },         // cartel GOLES ESPERADOS
  ficha: { desde: 929.9, largo: 1.0 },      // ficha final de un jugador: CALIFICACIÓN DE ROL
  cierre: { desde: 2608.0, largo: 10.0 },   // festejo después del partido (antes no: 2600-2606 trae el resultado)
};
function extraer(id) {
  const tr = TRAMOS[id], d = path.join(DIR, 'cuadros', id), marca = path.join(d, `listo-${tr.desde}-${tr.largo}`);
  if (!fs.existsSync(marca)) {
    fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true });
    const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(tr.desde), '-i', VOD, '-t', String(tr.largo), '-an',
      '-vf', `fps=${FPS},scale=${1280 * K}:${720 * K}:flags=lanczos,unsharp=5:5:0.6:5:5:0`, '-q:v', '3', path.join(d, '%04d.jpg')], { encoding: 'utf8', maxBuffer: 1 << 26 });
    if (r.status !== 0) throw new Error('ffmpeg: ' + r.stderr);
    fs.writeFileSync(marca, '');
  }
  return { ...tr, dir: archivo(d), n: fs.readdirSync(d).filter(f => /^\d+\.jpg$/.test(f)).length };
}
const tramos = Object.fromEntries(Object.keys(TRAMOS).map(k => [k, extraer(k)]));

// ── Preguntas (win = recorte [cx, cy, ancho] en px de 1280x720; marcas = lo que prueba la respuesta) ──
const PREGUNTAS = [
  { kicker: 'PREGUNTA 1 DE 5', texto: '¿Cuántos jugadores *humanos* puede tener un equipo en cancha?',
    voz: 'Cinco preguntas de Clubs Pro. Primera: ¿cuántos jugadores humanos puede tener un equipo en cancha?',
    opciones: ['5', '10', '11'], correcta: 2, tramo: 'lobby', velo: .5, win: [770, 390, 1000],
    marcas: [[1070, 627, 172, 42]], explica: 'Once: diez de campo y el arquero. El lobby lo dice: *8/11*.', corta: '11' },
  { kicker: 'PREGUNTA 2 DE 5', texto: 'Si faltan jugadores, ¿quién juega los *puestos vacíos*?',
    voz: 'Si faltan jugadores, ¿quién juega los puestos vacíos?',
    opciones: ['Nadie: juegan con menos', 'La IA', 'Uno del rival'], correcta: 1, tramo: 'lobby', velo: .5, win: [570, 250, 620],
    marcas: [[366, 142, 90, 118], [476, 253, 90, 118], [726, 253, 90, 118]], explica: 'Los puestos sin gamertag los juega *la IA*.', corta: 'La IA' },
  { kicker: 'PREGUNTA 3 DE 5', texto: '¿Un jugador humano puede *atajar*?',
    voz: '¿Un jugador humano puede atajar?',
    opciones: ['Sí', 'No, siempre ataja la IA', 'Solo si faltan jugadores'], correcta: 0, tramo: 'lobby', velo: .5, win: [645, 470, 520],
    marcas: [[601, 490, 90, 88]], explica: 'Sí: en el lobby, el arquero también tiene *gamertag*.', corta: 'Sí' },
  { kicker: 'PREGUNTA 4 DE 5', texto: '¿Qué miden los *goles esperados*?',
    voz: '¿Qué miden los goles esperados?',
    opciones: ['Los goles que faltan para ganar', 'Qué tan claras fueron las chances', 'Los goles del torneo'], correcta: 1, tramo: 'xg', velo: .2, win: [560, 380, 720],
    marcas: [[410, 486, 296, 18]], explica: 'No son goles: miden *qué tan claras* fueron las chances.', corta: 'Qué tan claras fueron las chances' },
  { kicker: 'LA DIFÍCIL · 5 DE 5', texto: 'En la ficha del final, ¿qué nota aparece *primero*?',
    voz: 'La difícil. En la ficha de cada jugador al final del partido, ¿qué nota aparece primero?',
    opciones: ['Calificación de rol', 'Puntos de química', 'Nota del capitán'], correcta: 0, tramo: 'ficha', velo: .03, win: [700, 330, 700],
    marcas: [[406, 354, 266, 24]], explica: 'La primera línea de la ficha: *calificación de rol*.', corta: 'Calificación de rol' },
];
// Títulos de las placas del carrusel (de 3 a 7 palabras)
const CORTOS = ['¿Cuántos *humanos* juegan por equipo?', '¿Quién juega los *puestos vacíos*?', '¿Un humano puede ser *arquero*?', '¿Qué miden los *goles esperados*?', '¿Qué nota de la ficha sale *primero*?'];

// ── Voz y tiempos: cada pregunta dura lo que tarda Elena en leerla + lo que tardan en entrar las opciones ──
const VOZ_DIR = path.join(DIR, 'voz');
const frases = PREGUNTAS.map(P => narracion([{ en: 0, texto: P.voz }], VOZ_DIR)[0]);
const T = { gancho: 2.2, cuenta: 3, resp: 2.8, cierre: 5.2, opciones: 0 };
// La 1.ª arranca con el gancho: "Cinco preguntas de Clubs Pro" suena sobre el título y la pregunta sigue en su escena
T.preg = frases.map((f, q) => Math.max(2.4, (q ? f.dur : f.dur - T.gancho) + .5));
T.opciones = .5;
const escenas = [{ n: 0, dur: T.gancho }];
PREGUNTAS.forEach((_, q) => escenas.push({ n: 1 + 3 * q, dur: T.preg[q] }, { n: 2 + 3 * q, dur: T.cuenta }, { n: 3 + 3 * q, dur: T.resp }));
escenas.push({ n: 16, dur: T.cierre });
const INI = escenas.map((_, i) => escenas.slice(0, i).reduce((s, e) => s + e.dur, 0));
const total = escenas.reduce((s, e) => s + e.dur, 0);
const pistas = frases.map((f, q) => ({ ...f, en: q ? INI[1 + 3 * q] + .1 : .1 }));
for (const [q, p] of pistas.entries()) {
  const finEscena = INI[1 + 3 * q] + T.preg[q];
  if (p.en + p.dur > finEscena + .05) throw new Error(`La voz de la pregunta ${q + 1} se pisa con la cuenta (${(p.en + p.dur).toFixed(2)} > ${finEscena.toFixed(2)})`);
}

const musica = await elegirMusica(ID);
const tema = infoTema(musica);
const datos = {
  K, fps: FPS, T, tramos, preguntas: PREGUNTAS,
  escudo: archivo(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png')),
  textos: {
    kicker: 'TEST DE CLUBS PRO',
    titulo: '¿Cuánto sabés de *Clubs Pro*?',
    regla: 'Cinco preguntas.<br>*5 de 5* es titular.',
    cierre: ['¿Cuánto *sacaste*?', 'Contestá con tu *puntaje*'],
    escala: [['0 a 2', 'AMISTOSO'], ['3 a 4', 'SUPLENTE'], ['5', 'TITULAR']],
  },
};

// Carrusel: portada → clave → una placa por pregunta (con la respuesta de la anterior arriba) → resumen → la escala
const IDEAS = PREGUNTAS.map((P, q) => ({ tipo: 'idea', q, titulo: CORTOS[q], texto: P.opciones.join(' · '),
  ...(q ? { prev: { n: q, texto: PREGUNTAS[q - 1].corta } } : {}) }));
const PLACAS = [
  { tipo: 'portada', tramo: 'gancho', seg: 2639.2, win: [700, 240, 400], kicker: 'TEST DE CLUBS PRO', titulo: '¿Cuánto sabés de *Clubs Pro*?', texto: 'Cinco preguntas. 5 de 5 es titular.' },
  { tipo: 'clave', kicker: 'CÓMO SE JUEGA', titulo: 'Anotá tus *respuestas*', texto: 'Cinco preguntas con tres opciones. La respuesta de cada una está en la placa siguiente.' },
  ...IDEAS,
  { tipo: 'resumen', titulo: 'Las *cinco* respuestas', prev: { n: 5, texto: PREGUNTAS[4].corta }, items: PREGUNTAS.map(P => P.corta) },
  { tipo: 'cta', kicker: '¿CUÁNTO SACASTE?', titulo: 'Contestá con tu *puntaje*', items: [['0 a 2', 'Amistoso'], ['3 a 4', 'Suplente'], ['5', 'Titular']] },
];
{
  const err = controlarCarrusel(PLACAS.slice(1).map(p => ({ ...p, titulo: p.titulo.replace(/\*/g, '') })));
  if (err.length) throw new Error('carrusel: ' + err.join(' · '));
}
log(`Tema: ${tema.titulo} · total ${total.toFixed(1)} s · preguntas ${T.preg.map(x => x.toFixed(1)).join(' ')} · cuadros ${Object.entries(tramos).map(([k, v]) => `${k} ${v.n}`).join(' ')}`);

async function abrir(formato = 'story') {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: formato === 'post' ? 1350 : 1920 } });
  p.on('pageerror', e => log('ERROR página: ' + e.message));
  await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas', PLANTILLA)));
  await p.evaluate(([d, f]) => pintar(d, f), [{ ...datos, placas: PLACAS }, formato]);
  return { b, p };
}
if (flag('--cuadros')) {
  const { b, p } = await abrir(), comp = [];
  const M = [[0, .1], [0, 1.2], [0, T.gancho - .05]];
  PREGUNTAS.forEach((_, q) => M.push([1 + 3 * q, .3], [1 + 3 * q, T.preg[q] - .05], [2 + 3 * q, 1.5], [3 + 3 * q, .2], [3 + 3 * q, T.resp - .05]));
  M.push([16, 1.0], [16, T.cierre - .05]);
  const cols = 8, cw = 240, ch = 427;
  for (const [i, [n, t]] of M.entries()) {
    await p.evaluate(([n, t]) => mostrar(n, t), [n, t]);
    const buf = await p.locator('#lienzo').screenshot({ type: 'jpeg', quality: 80 });
    comp.push({ input: await sharp(buf).resize(cw, ch).toBuffer(), left: (i % cols) * cw, top: Math.floor(i / cols) * ch });
  }
  await b.close();
  await sharp({ create: { width: cols * cw, height: Math.ceil(M.length / cols) * ch, channels: 3, background: '#000' } }).composite(comp).jpeg({ quality: 86 }).toFile(path.join(DIR, 'hoja.jpg'));
  log('Hoja en ' + path.join(DIR, 'hoja.jpg'));
  process.exit(0);
}
const unCuadro = process.argv.find(a => a.startsWith('--cuadro='));
if (unCuadro) {
  const [n, t] = unCuadro.split('=')[1].split(',').map(Number);
  const { b, p } = await abrir();
  await p.evaluate(([n, t]) => mostrar(n, t), [n, t]);
  await p.locator('#lienzo').screenshot({ path: path.join(DIR, 'cuadro.jpg'), type: 'jpeg', quality: 90 });
  await b.close();
  process.exit(0);
}

const slides = (await carrusel(PLANTILLA, { ...datos, placas: PLACAS }, DIR, 'placa')).map(s => {
  const dest = path.join(DIR, `sab-test-${path.basename(s)}`);
  fs.copyFileSync(s, dest); fs.rmSync(s);
  return dest;
});
if (flag('--placas')) { log('Listo (carrusel).'); process.exit(0); }

// ── Sonido: el tema + un tic por segundo en la cuenta y un golpe con campana en cada revelación ──
function sonido(entra, sale) {
  const SR = 48000;
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-i', musica, '-t', String(total + 1), '-ac', '2', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 512 * 1024 * 1024 });
  if (r.status !== 0) throw new Error('ffmpeg (música): ' + String(r.stderr).slice(-300));
  const m = new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length));
  const n = Math.round(total * SR), o = new Float32Array(n * 2);
  for (let k = 0; k < n && k * 2 + 1 < m.length; k++) {
    const s = k / SR, g = .8 * Math.min(1, s / .3) * Math.min(1, (total - s) / 1.2);
    o[k * 2] = m[k * 2] * g; o[k * 2 + 1] = m[k * 2 + 1] * g;
  }
  let h = 13579; const azar = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 2147483648 - 1; };
  const fx = new Float32Array(n);
  const suma = (seg, dur, f) => { const i0 = Math.round(seg * SR); for (let k = 0; k < dur * SR && i0 + k < n; k++) if (i0 + k >= 0) fx[i0 + k] += f(k / SR); };
  const tic = (seg, agudo, vol) => suma(seg, .09, u => vol * Math.exp(-70 * u) * Math.sin(2 * Math.PI * (agudo ? 1500 : 1050) * u));
  const golpe = (seg, vol) => suma(seg, .6, u => vol * (Math.exp(-9 * u) * Math.sin(2 * Math.PI * (48 + 60 * Math.exp(-30 * u)) * u) + .25 * Math.exp(-60 * u) * azar()));
  const campana = (seg, vol) => suma(seg, 1.2, u => vol * Math.exp(-4 * u) * (Math.sin(2 * Math.PI * 1320 * u) + .5 * Math.sin(2 * Math.PI * 1980 * u) + .25 * Math.sin(2 * Math.PI * 2640 * u)) / 1.75);
  golpe(.03, .55);
  PREGUNTAS.forEach((_, q) => {
    golpe(INI[1 + 3 * q], .35);
    for (let s = 0; s < 3; s++) tic(INI[2 + 3 * q] + s + .02, s === 2, s === 2 ? .4 : .3);
    golpe(INI[3 + 3 * q], .6); campana(INI[3 + 3 * q] + .02, .3);
  });
  golpe(INI[16] + .05, .55);
  for (let k = 0; k < n; k++) { o[k * 2] += fx[k]; o[k * 2 + 1] += fx[k]; }
  let pico = 0; for (const x of o) pico = Math.max(pico, Math.abs(x));
  if (pico > .97) { const f = .97 / pico; for (let i = 0; i < o.length; i++) o[i] *= f; }
  const crudo = path.join(DIR, 'sonido.f32'); fs.writeFileSync(crudo, Buffer.from(o.buffer));
  const e = spawnSync(ffmpeg, ['-hide_banner', '-y', '-i', entra, '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', crudo, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', sale], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  fs.rmSync(crudo, { force: true });
  if (e.status !== 0) throw new Error('ffmpeg (sonido): ' + (e.stderr || '').slice(-600));
}

const base = path.join(DIR, 'sab-test-base.mp4'), mezclado = path.join(DIR, 'sab-test-sonido.mp4'), conVoz = path.join(DIR, 'sab-test-voz.mp4');
const mp4 = path.join(DIR, 'sab-test.mp4'), jpg = path.join(DIR, 'sab-test-portada.jpg'), foto = path.join(DIR, 'sab-test-foto-portada.jpg');
if (!flag('--sin-render') || !fs.existsSync(base)) {
  log(`Render (${Math.round(total * FPS)} cuadros)…`);
  await video(PLANTILLA, datos, base, { escenas, fps: FPS, musica });
}
sonido(base, mezclado);
agregarVoz(mezclado, pistas, conVoz, { volumenMusica: .35 });

// Portada: la previa con los nuestros (recorte de los tres de frente, sin los carteles de abajo; de fondo el mismo cuadro
// desenfocado), sin textos
{
  const cuadroP = path.join(DIR, 'cuadros/gancho', String(Math.round((2639.2 - TRAMOS.gancho.desde) * FPS)).padStart(4, '0') + '.jpg');
  const recorte = await sharp(fs.readFileSync(cuadroP)).extract({ left: Math.round(470 * K), top: Math.round(110 * K), width: Math.round(640 * K), height: Math.round(326 * K) }).toBuffer();
  const fondoP = await sharp(recorte).resize(1080, 1920, { fit: 'cover' }).blur(30).modulate({ brightness: .45 }).toBuffer();
  const frente = await sharp(recorte).resize(1080).toBuffer();
  await sharp(fondoP).composite([{ input: frente, left: 0, top: 220 }]).jpeg({ quality: 95 }).toFile(foto);
}
await portada({ imagen: foto, kicker: 'Test de Clubs Pro', dato: '5', titulo: '¿Cuánto *sabés*?', foco: '50% 0%' }, jpg);
conPortada(conVoz, jpg, mp4);
if (flag('--sin-lote')) { log('Listo (sin lote): ' + mp4); process.exit(0); }

// ── Lote ──
const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media', v = Date.now().toString(36);
const subir = async f => { const key = `social/viral/${path.basename(f)}`; await putFile(f, key); return `${MEDIA}/${key}?v=${v}`; };
const uVid = await subir(mp4), uSl = [];
for (const s of slides) uSl.push(await subir(s));
const uPortada = await subirPortada(jpg, 'social/viral/sab-test-portada.jpg');
const desc = `${Math.round(total)} s · con voz de Elena solo para leer las preguntas (como pide el guion; el gancho dice "Cinco preguntas de Clubs Pro" y las opciones y respuestas no se dicen) · cinco preguntas con tres opciones y cuenta de 3 s con tic; en la revelación la imagen real se ve nítida con un recuadro dorado sobre la prueba y avanza el marcador de preguntas de arriba (es avance, no puntaje: cada uno cuenta el suyo; en el cierre no aparece) · cada respuesta la muestra el juego en el vivo del 1/12: 1 once humanos (lobby "Disponibles 8/11") · 2 los puestos vacíos los juega la IA · 3 un humano puede atajar (el PO del lobby tiene gamertag) · 4 goles esperados = qué tan claras fueron las chances (cartel del juego) · 5 la difícil: la primera nota de la ficha final es la "Calificación de rol" · gancho sobre la previa de los nuestros, cierre con la escala 0 a 2 amistoso / 3 a 4 suplente / 5 titular sobre el festejo (sin el cartel con el resultado) · "entrás a la convocatoria" del gancho quedó como "5 de 5 es titular" (el texto del guion) para no ofrecer un lugar real · tics, golpes y campana sintetizados · música: ${tema.titulo}.`;
const P = o => ({ decision: 'pendiente', protagonistas: [], descripcion: desc, musica: tema.titulo, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: mp4 }, portada: { url: uPortada, local: jpg }, ...o });
const lote = {
  id: ID, tipo: 'viral', creado: new Date().toISOString(), idea: { lote: 'viral-guiones-2026-12-07', pieza: 'sab-test' },
  titulo: 'Test: ¿cuánto sabés de Clubs Pro?', piezas: [
    P({ id: 'ig-reel', red: 'instagram', formato: 'Reel · Test de Clubs Pro', metodo: 'ig-reel',
      texto: `Cinco preguntas de Clubs Pro. 5 de 5 es titular.\n\nLa quinta es la difícil.\n\n¿Cuánto sacaste?\n\n#TopSecretFC #ClubsPro #EAFC` }),
    P({ id: 'tiktok', red: 'tiktok', formato: 'Video · Test de Clubs Pro', metodo: 'tiktok',
      texto: `Test de Clubs Pro: cinco preguntas y 3 segundos para cada una. 0 a 2 amistoso, 5 de 5 titular. Comentá tu puntaje #TopSecretFC #ProClubs #EAFC #ClubsPro` }),
    P({ id: 'yt-short', red: 'youtube', formato: 'Short · Test de Clubs Pro', metodo: 'youtube',
      titulo: '¿Cuánto sabés de Pro Clubs? Test de 5 preguntas | EA FC',
      texto: `Cinco preguntas sobre el modo Clubs con imágenes reales de nuestro vivo. ¿Cuánto sacaste? #Shorts #ProClubs #EAFC` }),
    { id: 'ig-carrusel', red: 'instagram', formato: 'Carrusel · Test de Clubs Pro', decision: 'pendiente', protagonistas: [], metodo: 'ig-carrusel',
      descripcion: 'Nueve placas: portada (la previa de los nuestros), clave ("Anotá tus respuestas"), una placa por pregunta con sus tres opciones sobre la imagen real esmerilada (desde la segunda, arriba la respuesta de la anterior), resumen con la respuesta 5 y las cinco, y la escala "Contestá con tu puntaje". Sin música ni voz.',
      media: uSl.map(url => ({ tipo: 'imagen', url })), local: { slides },
      texto: `Cinco preguntas de Clubs Pro. Si sacás 5 de 5, sos titular.\n\nDeslizá: cada respuesta está en la placa siguiente. Anotá las tuyas antes de mirar.\n\n0 a 2: amistoso. 3 a 4: suplente. 5: titular. ¿Cuánto sacaste?\n\n#TopSecretFC #EAFC #ClubsPro #ProClubs` },
  ],
};
let avisos = 0;
for (const p of lote.piezas) {
  const final = p.musica ? { ...p, texto: `${p.texto}\n\n${creditoTexto(p.musica)}` } : p;
  for (const r of revisarPieza(final, lote)) { avisos++; log(`  aviso ${p.id}: ${r.msg}`); }
}
if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
await agregarLote(lote);
log('Listo: ' + uVid);
process.exit(0);
