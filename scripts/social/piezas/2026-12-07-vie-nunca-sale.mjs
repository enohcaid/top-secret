#!/usr/bin/env node
// "Las que intentás siempre y nunca salen" (idea vie-nunca-sale del guion viral-guiones-2026-12-07): intentos fallidos
// reales del vivo, cortos y seguidos al pulso con un contador que sube, y al final, en silencio y cámara lenta, la tijera
// de Lautavester7 en el 90+ ante SF Drysdale (3-3) que sí salió.
//
// Decisiones (producción sin supervisión):
//   - Regla del guion: "si no aparecen al menos cuatro intentos fallidos reales, se descarta". Aparecieron cuatro, todos
//     verificados cuadro a cuadro (fuentes/redes/viral/vie-nunca-sale/hallazgos.md): 1 remate de nikileo527 que tapa el
//     arquero en el palo (22/10, Los Picantes), 2 remate de NicoBJ_96 que ataja el arquero (16/11, COMUNICACIONES),
//     3 NicoBJ_96 encara, el arquero se tira y la pelota se va al lado del palo (22/10, Los Picantes), 4 remate de afuera de
//     Lautavester7 que pasa junto al palo (22/10, SF Drysdale, minutos antes de la tijera: el mismo partido).
//   - No hay rabona, taco ni remate de media cancha grabados: el video no los nombra; el resultado de cada intento dice
//     solo lo que pasó ("LA ATAJA", "AFUERA").
//   - Los que erraron no se nombran (la franja recorta el HUD); el único gamertag en pantalla es el de la tijera.
//   - El contador ("INTENTO 1, 2, 3…") es del que mira, no una estadística: después de los cuatro reales se dispara hasta 99
//     sobre un cuadro desenfocado, sin nombre al lado. "Cien veces" es retórico.
//   - La tijera: vivo del 22/10 a 60 cuadros por segundo; cámara lenta real a la mitad (cuadro por cuadro, sin interpolar)
//     hasta que la pelota entra, después velocidad real. La música se corta de verdad en la tijera y vuelve donde quedó con el gol.
//   - Sin voz: lo pide el guion (revelación visual al pulso). Golpes, tics y latido sintetizados.
//   - Redes: Reel, TikTok y Short (las del guion). Sin carrusel.
//
//   node scripts/social/piezas/2026-12-07-vie-nunca-sale.mjs
//     --cuadros     hoja de cuadros clave en fuentes/redes/viral/vie-nunca-sale/hoja.jpg, sin renderizar
//     --sin-lote    renderiza todo pero no sube ni carga el lote
//     --sin-render  reusa el video base: rehace sonido y portada, sube y carga el lote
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
import { portada, conPortada, subirPortada } from '../lib/portada.mjs';
import { agregarLote } from '../lib/aprobaciones.mjs';
import { revisarPieza } from '../../../revisar-textos.js';

const DIR = path.join(ROOT, 'fuentes/redes/viral/vie-nunca-sale');
const VOD = n => path.join(ROOT, `fuentes/goles/vvivo-${n}/source.mp4`);
const ID = 'viral-vie-nunca-sale-2026-12-07';
const PLANTILLA = 'nunca-sale.html';
const PROTA = 'Lautavester7';
const K = 1.5, FPS = 30;   // cuadros a 1920x1080 (1,5 veces el video de 720p)
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [nunca-sale] ${m}`);
const flag = f => process.argv.includes(f);
fs.mkdirSync(DIR, { recursive: true });

// ── Música: los cortes caen sobre el pulso del tema ──
function pulsoDelTema(mp3, largo) {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-i', mp3, '-ac', '1', '-ar', '11025', '-f', 's16le', '-'], { maxBuffer: 512 * 1024 * 1024 });
  const pcm = new Int16Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length >> 1);
  const M = 110, en = new Float32Array(Math.floor(pcm.length / M));
  for (let i = 0; i < en.length; i++) { let s = 0; for (let j = 0; j < M; j++) s += Math.abs(pcm[i * M + j]); en[i] = s / M; }
  const flujo = en.map((v, i) => i ? Math.max(0, v - en[i - 1]) : 0);
  const V = Math.round(largo * 100);
  let suma = 0, mejor = -1, desde = 0;
  for (let i = 0; i < en.length; i++) { suma += en[i]; if (i >= V) suma -= en[i - V]; if (i >= V && suma > mejor) { mejor = suma; desde = i - V + 1; } }
  const a = flujo.subarray(desde, desde + V);
  let lag = 60, top = -1;
  for (let l = 35; l <= 86; l++) { let c = 0; for (let i = l; i < a.length; i++) c += a[i] * a[i - l]; if (c > top) { top = c; lag = l; } }
  let fase = 0, fTop = -1;
  for (let f = 0; f < lag; f++) { let c = 0; for (let i = f; i < a.length; i += lag) c += a[i]; if (c > fTop) { fTop = c; fase = f; } }
  return { beat: lag / 100, inicio: (desde + fase) / 100 };
}
const musica = await elegirMusica(ID);
const tema = infoTema(musica);
const { beat: B, inicio: musicaDesde } = pulsoDelTema(musica, 24);
const enB = s => Math.max(1, Math.round(s / B)) * B;
const hastaB = s => Math.max(1, Math.ceil(s / B - .15)) * B;   // al pulso, sin cortar la jugada

// ── Los intentos (segundo de source.mp4 de cada noche; fin = cuándo se ve que no entró, en s desde el comienzo del tramo) ──
const INTENTOS = [
  { tramo: 'i1', noche: '2026-10-22', desde: 2908.7, largo: 1.9, fin: 1.3, res: 'LA TAPA', cx: 960, cy: 345 },          // nikileo527, la tapa el arquero en el palo
  { tramo: 'i2', noche: '2026-11-17', desde: 599.8, largo: 1.85, fin: 1.25, res: 'LA ATAJA', cx: 1000, cy: 345 },       // NicoBJ_96, ataja el arquero
  { tramo: 'i3', noche: '2026-10-22', desde: 2997.9, largo: 2.0, fin: 1.6, res: 'AFUERA', cx: 330, cy: 345, mueve: [0, 1.2, 240, 345] },   // NicoBJ_96, al lado del palo
  { tramo: 'i4', noche: '2026-10-22', desde: 2063.9, largo: 2.3, fin: 1.85, res: 'AFUERA', cx: 470, cy: 345, mueve: [.3, 1.6, 300, 345] }, // Lautavester7, de afuera, junto al palo
];
const T = { gancho: enB(2.6), g2: 1.25, rueda: enB(1.4), lento: .5, cierre: enB(3.4) };
// La tijera (verificada cuadro a cuadro): remate 2124,65, la red se infla a los 2125,05 (las piezas anteriores tomaban
// 2127,5, que es la pelota ya quieta adentro). Cámara lenta (x0,5) desde 2123,9 → el gol a los 2,3 s de la escena.
const SALE = { desde: 2123.9, remate: 2124.65, gol: 2125.05, despues: 1.7 };
T.gol = (SALE.gol - SALE.desde) / T.lento;
T.sale = T.gol + SALE.despues;
INTENTOS.forEach(p => { p.dur = hastaB(p.largo); });
const DURS = [T.gancho, ...INTENTOS.map(p => p.dur), T.rueda, T.sale, T.cierre];
const INI = DURS.map((_, i) => DURS.slice(0, i).reduce((s, d) => s + d, 0));
const total = DURS.reduce((s, d) => s + d, 0);
const N = INTENTOS.length, ESC_SALE = N + 2;

function extraer(id, noche, desde, largo, fps) {
  const d = path.join(DIR, 'cuadros', id), marca = path.join(d, `listo-${noche}-${desde.toFixed(3)}-${largo.toFixed(3)}-${fps}`);
  if (!fs.existsSync(marca)) {
    fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true });
    const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(desde), '-i', VOD(noche), '-t', String(largo), '-an',
      '-vf', `fps=${fps},scale=${1280 * K}:${720 * K}:flags=lanczos,unsharp=5:5:0.6:5:5:0`, '-q:v', '3', path.join(d, '%04d.jpg')], { encoding: 'utf8', maxBuffer: 1 << 26 });
    if (r.status !== 0) throw new Error('ffmpeg: ' + r.stderr);
    fs.writeFileSync(marca, '');
  }
  return { dir: archivo(d), fps, n: fs.readdirSync(d).filter(f => /^\d+\.jpg$/.test(f)).length };
}
const tramos = {};
for (const p of INTENTOS) tramos[p.tramo] = { ...extraer(p.tramo, p.noche, p.desde, Math.max(p.largo, p.dur) + .1, FPS), cx: p.cx, cy: p.cy, mueve: p.mueve, alto: 430 };   // un poco más cerca, sin el HUD
tramos.sale = { ...extraer('sale', '2026-10-22', SALE.desde, T.gol * T.lento + SALE.despues + .2, 60), cx: 330, cy: 330 };

const datos = {
  K, T, tramos,
  intentos: INTENTOS.map(({ tramo, fin, res }) => ({ tramo, fin, res })),
  escudo: archivo(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png')),
  textos: {
    kicker: 'EN CLUBS PRO',
    gancho: ['Hay jugadas que intentás *cien veces*', 'Nunca salen.'],
    tope: 99,
    hasta: 'Hasta que un día…',
    sale: '*Sale.*',
    tag: `${PROTA} · 90+ · de tijera`,
    sub: '3-3 ANTE SF DRYSDALE · ESPACIO GAMER',
    cierre: ['¿Cuál es *la tuya*?', 'La que nunca sale.'],
  },
};
log(`Tema: ${tema.titulo} · beat ${B.toFixed(2)} s · total ${total.toFixed(1)} s · cuadros ${Object.entries(tramos).map(([k, v]) => `${k} ${v.n}`).join(' ')}`);

async function abrir() {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => log('ERROR página: ' + e.message));
  await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas', PLANTILLA)));
  await p.evaluate(d => pintar(d, 'story'), datos);
  return { b, p };
}
if (flag('--cuadros')) {
  const { b, p } = await abrir(), comp = [];
  const M = [[0, .2], [0, 2.0]];
  INTENTOS.forEach((x, i) => M.push([i + 1, .1], [i + 1, x.fin - .4], [i + 1, x.fin + .3]));
  M.push([N + 1, T.rueda * .7], [ESC_SALE, .8], [ESC_SALE, T.gol - .3], [ESC_SALE, T.gol + .8], [ESC_SALE, T.sale - .1], [N + 3, T.cierre - .1]);
  const cols = 7, cw = 270, ch = 480;
  for (const [i, [n, t]] of M.entries()) {
    await p.evaluate(([n, t]) => mostrar(n, t), [n, t]);
    const buf = await p.locator('#lienzo').screenshot({ type: 'jpeg', quality: 82 });
    comp.push({ input: await sharp(buf).resize(cw, ch).toBuffer(), left: (i % cols) * cw, top: Math.floor(i / cols) * ch });
  }
  await b.close();
  await sharp({ create: { width: cols * cw, height: Math.ceil(M.length / cols) * ch, channels: 3, background: '#000' } }).composite(comp).jpeg({ quality: 88 }).toFile(path.join(DIR, 'hoja.jpg'));
  log('Hoja en ' + path.join(DIR, 'hoja.jpg'));
  process.exit(0);
}

// ── Sonido: el tema se corta de verdad en la tijera (silencio con latido) y vuelve donde quedó con el gol ──
function sonido(entra, sale) {
  const SR = 48000;
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-ss', musicaDesde.toFixed(3), '-i', musica, '-t', String(total + 1), '-ac', '2', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 512 * 1024 * 1024 });
  if (r.status !== 0) throw new Error('ffmpeg (música): ' + String(r.stderr).slice(-300));
  const m = new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length));
  const n = Math.round(total * SR), o = new Float32Array(n * 2);
  const corta = INI[ESC_SALE], vuelve = corta + T.gol, hueco = T.gol;
  for (let k = 0; k < n; k++) {
    const s = k / SR;
    if (s >= corta && s < vuelve) continue;
    const src = s < corta ? k : k - Math.round(hueco * SR);
    if (src * 2 + 1 >= m.length) break;
    let g = .85 * Math.min(1, s / .3) * Math.min(1, (total - s) / 1.2);
    if (s >= vuelve) g *= Math.min(1, (s - vuelve) / .03);
    if (s < corta) g *= Math.min(1, (corta - s) / .12);   // se apaga en un instante, no de golpe
    o[k * 2] = m[src * 2] * g; o[k * 2 + 1] = m[src * 2 + 1] * g;
  }
  let h = 13579; const azar = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 2147483648 - 1; };
  const fx = new Float32Array(n);
  const suma = (seg, dur, f) => { const i0 = Math.round(seg * SR); for (let k = 0; k < dur * SR && i0 + k < n; k++) if (i0 + k >= 0) fx[i0 + k] += f(k / SR); };
  const golpe = (seg, vol) => suma(seg, .6, u => vol * (Math.exp(-9 * u) * Math.sin(2 * Math.PI * (48 + 60 * Math.exp(-30 * u)) * u) + .25 * Math.exp(-60 * u) * azar()));
  const tic = (seg, vol, f = 1500) => suma(seg, .05, u => vol * Math.exp(-70 * u) * Math.sin(2 * Math.PI * f * u));
  const sordo = (seg, vol) => suma(seg, .35, u => vol * Math.exp(-14 * u) * Math.sin(2 * Math.PI * 70 * u));
  const latido = (seg, vol) => { sordo(seg, vol); sordo(seg + .16, vol * .7); };
  const boom = (seg, vol) => suma(seg, 1.6, u => vol * (Math.exp(-3 * u) * Math.sin(2 * Math.PI * (40 + 50 * Math.exp(-12 * u)) * u) + .35 * Math.exp(-14 * u) * azar()));

  golpe(0, .7); golpe(INI[0] + T.g2, .45);
  INTENTOS.forEach((p, i) => { golpe(INI[i + 1], .55); tic(INI[i + 1] + .02, .22); sordo(INI[i + 1] + p.fin, .35); });
  { const t0 = INI[N + 1]; let t = 0, paso = .16; while (t < T.rueda - .1) { tic(t0 + t, .16, 1300 + t * 600); t += paso; paso = Math.max(.045, paso * .82); } }
  for (let t = .35; t < T.gol - .2; t += .78) latido(corta + t, .32);
  boom(vuelve, .8);
  golpe(INI[N + 3], .5);
  for (let k = 0; k < n; k++) { o[k * 2] += fx[k]; o[k * 2 + 1] += fx[k]; }
  let pico = 0; for (const x of o) pico = Math.max(pico, Math.abs(x));
  if (pico > .97) { const f = .97 / pico; for (let i = 0; i < o.length; i++) o[i] *= f; }
  const crudo = path.join(DIR, 'sonido.f32'); fs.writeFileSync(crudo, Buffer.from(o.buffer));
  const e = spawnSync(ffmpeg, ['-hide_banner', '-y', '-i', entra, '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', crudo, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', sale], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  fs.rmSync(crudo, { force: true });
  if (e.status !== 0) throw new Error('ffmpeg (sonido): ' + (e.stderr || '').slice(-600));
}

const base = path.join(DIR, 'vie-nunca-sale-base.mp4'), mezclado = path.join(DIR, 'vie-nunca-sale-sonido.mp4'), mp4 = path.join(DIR, 'vie-nunca-sale.mp4'), jpg = path.join(DIR, 'vie-nunca-sale-portada.jpg'), foto = path.join(DIR, 'vie-nunca-sale-foto-portada.jpg');
if (!flag('--sin-render') || !fs.existsSync(base)) {
  log(`Render (${Math.round(total * FPS)} cuadros)…`);
  await video(PLANTILLA, datos, base, { escenas: DURS.map((dur, n) => ({ n, dur })), fps: FPS, musica, musicaDesde });
}
sonido(base, mezclado);

// Portada: el cuadro entero del vivo con Lautavester7 en el aire, en plena tijera (sin textos del juego en el recorte)
// (recorte sin el cartel del stream de arriba ni el minimapa de abajo, nítido arriba y de fondo el mismo cuadro desenfocado)
{
  const cuadroTijera = path.join(DIR, 'cuadros/sale', String(Math.round((SALE.remate - SALE.desde) * 60) + 1).padStart(4, '0') + '.jpg');
  const recorte = await sharp(cuadroTijera).extract({ left: 150, top: 140, width: 900, height: 740 }).toBuffer();
  const fondo = await sharp(recorte).resize(1080, 1920, { fit: 'cover' }).blur(30).modulate({ brightness: .45 }).toBuffer();
  const frente = await sharp(recorte).resize(1080).toBuffer();
  await sharp(fondo).composite([{ input: frente, left: 0, top: 120 }]).jpeg({ quality: 95 }).toFile(foto);
}
await portada({ imagen: foto, kicker: 'Clubs Pro', dato: "90+'", titulo: 'La que *nunca* sale', foco: '50% 0%' }, jpg);
conPortada(mezclado, jpg, mp4);
if (flag('--sin-lote')) { log('Listo (sin lote): ' + mp4); process.exit(0); }

// ── Lote ──
const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media', v = Date.now().toString(36);
const subir = async f => { const key = `social/viral/${path.basename(f)}`; await putFile(f, key); return `${MEDIA}/${key}?v=${v}`; };
const uVid = await subir(mp4);
const uPortada = await subirPortada(jpg, 'social/viral/vie-nunca-sale-portada.jpg');
const desc = `${Math.round(total)} s · cuatro intentos fallidos reales del vivo, cortos y al pulso, con un contador "INTENTO 1, 2, 3, 4" que después se dispara hasta 99 (es del que mira, no una estadística) · 1 remate de nikileo527 que tapa el arquero (22/10, Los Picantes) · 2 remate de NicoBJ_96 que ataja el arquero (16/11, COMUNICACIONES) · 3 NicoBJ_96 encara y se va al lado del palo (22/10, Los Picantes) · 4 remate de afuera de Lautavester7 que pasa junto al palo (22/10, SF Drysdale, el mismo partido de la tijera) · los que erran no se nombran (sin HUD); solo ${PROTA} en la tijera · silencio de verdad y cámara lenta real (vivo a 60 cuadros, a la mitad) en la tijera del 90+ para el 3-3 ante SF Drysdale; la música vuelve con el gol · el guion nombraba rabona, taco y remate de media cancha: no hay grabados, así que el video no los menciona · sin voz (lo pide el guion: revelación visual al pulso) · golpes, tics y latido sintetizados · música: ${tema.titulo}.`;
const P = o => ({ decision: 'pendiente', protagonistas: [PROTA], descripcion: desc, musica: tema.titulo, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: mp4 }, portada: { url: uPortada, local: jpg }, ...o });
const lote = {
  id: ID, tipo: 'viral', creado: new Date().toISOString(), idea: { lote: 'viral-guiones-2026-12-07', pieza: 'vie-nunca-sale' },
  titulo: 'Las que intentás siempre y nunca salen', piezas: [
    P({ id: 'ig-reel', red: 'instagram', formato: 'Reel · La que nunca sale', metodo: 'ig-reel',
      texto: `Hay jugadas que en Clubs Pro intentás cien veces. Nunca salen.\n\nHasta que un día sale: la tijera de ${PROTA} en el 90+ para el 3-3 ante SF Drysdale.\n\n¿Cuál es la tuya, la que nunca sale?\n\n#TopSecretFC #EAFC #ClubsPro` }),
    P({ id: 'tiktok', red: 'tiktok', formato: 'Video · La que nunca sale', metodo: 'tiktok',
      texto: `La atajan, se va afuera, la tapan… y un día llega el gol de tijera de ${PROTA} en el 90+. ¿Cuál es tu jugada que nunca sale? #TopSecretFC #ProClubs #EAFC #ClubsPro` }),
    P({ id: 'yt-short', red: 'youtube', formato: 'Short · La que nunca sale', metodo: 'youtube',
      titulo: 'La jugada que nunca sale… hasta el 90+ | Pro Clubs EA FC',
      texto: `Intentos reales de nuestro vivo que no entraron, y la tijera de ${PROTA} que sí. ¿Cuál es la tuya? #Shorts #ProClubs #EAFC` }),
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
