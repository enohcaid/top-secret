#!/usr/bin/env node
// "Adiviná cómo termina" (idea mar-adivina del guion viral-guiones-2026-12-07): tres jugadas reales del vivo que corren a
// velocidad normal y se cortan en negro un instante antes del final. En negro, tres opciones grandes (GOL / ATAJADA / LA SACA
// UN DEFENSOR) y una cuenta de 3 s con un tic por segundo; vuelve la imagen con el final real en cámara lenta y, cuando se
// resuelve, la opción correcta se pinta de dorado y las otras se apagan. Cierre: "¿Cuántas acertaste? Contestá 0, 1, 2 o 3".
//
// Decisiones (producción sin supervisión):
//   - Las tres jugadas son del mismo partido: VPUG ante COMUNICACIONES, 16/11 (vvivo-2026-11-17; seed_matches.js, 2-4).
//     Búsqueda y descartes en fuentes/redes/viral/mar-adivina/hallazgos.md.
//       1 ATAJADA: NicoBJ_96 remata en el área (600,75) y la ataja el arquero rival (601,1).
//       2 LA SACA UN DEFENSOR: pepolemmo2710 (#15, lo marca el HUD como PEPO) entra al área y juega la pelota (728,1); un
//         defensor la corta y la despeja hacia la línea de fondo (728,5). El guion acepta rechazo o bloqueo de un defensor.
//       3 GOL: NicoBJ_96 de media distancia (1221,45), entra a los 1222,1.
//     Orden: atajada, defensor, gol (el gol al final paga la espera y no deja adivinar por descarte).
//   - Las opciones son siempre las mismas tres y en el mismo orden (así se contesta rápido); la correcta cambia en cada jugada.
//   - Sin voz: lo pide el guion (corte en negro con tic, sin voz) y es un juego para contestar. Audio del vivo descartado
//     (puede traer voces de la transmisión): música propia que se corta de verdad en cada negro y vuelve donde quedó, tics,
//     golpes y la hinchada del gol sintetizados.
//   - El texto de la pieza no le dice "remate" a la jugada de pepolemmo2710 (no se lee si fue remate o pase): solo dice cómo terminó.
//   - Redes: Reel, TikTok, Short y X (las del guion).
//
//   node scripts/social/piezas/2026-12-07-mar-adivina.mjs
//     --cuadros     hoja de cuadros clave en fuentes/redes/viral/mar-adivina/hoja.jpg, sin renderizar
//     --cuadro=n,t  un cuadro suelto en fuentes/redes/viral/mar-adivina/cuadro.jpg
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

const DIR = path.join(ROOT, 'fuentes/redes/viral/mar-adivina');
const VOD = path.join(ROOT, 'fuentes/goles/vvivo-2026-11-17/source.mp4');
const ID = 'viral-mar-adivina-2026-12-07';
const PLANTILLA = 'adivina.html';
const K = 1.5, FPS = 60;   // cuadros a 1920x1080 (1,5 veces el video de 720p), a los 60 fps de la grabación
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [adivina] ${m}`);
const flag = f => process.argv.includes(f);
fs.mkdirSync(DIR, { recursive: true });

// Jugadas (segundos de source.mp4). desde → corta: la previa a velocidad normal; corta → lento: el final a la mitad de
// velocidad; lento → fin: velocidad real; evento = segundo en que se resuelve (se pinta la opción); cam = [segundo, centro x].
const CONTEXTO = 'VPUG · ANTE COMUNICACIONES · 16/11';
const JUGADAS = [
  { desde: 597.6, corta: 600.65, lento: 601.3, evento: 601.12, fin: 601.85, cy: 335, ancho: 540,
    cam: [[597.6, 800], [599.6, 880], [600.7, 900], [601.85, 880]],
    kicker: 'JUGADA 1 DE 3', correcta: 1, quien: 'REMATE DE NicoBJ_96', resuelve: '¡<em>ATAJADA</em>!' },
  { desde: 725.0, corta: 727.98, lento: 728.75, evento: 728.5, fin: 729.25, cy: 335, ancho: 540,
    cam: [[725.0, 700], [726.8, 840], [727.9, 900], [729.25, 960]],
    kicker: 'JUGADA 2 DE 3', correcta: 2, quien: 'pepolemmo2710 ENTRA AL ÁREA', resuelve: '<em>LA SACA</em> UN DEFENSOR' },
  { desde: 1218.4, corta: 1221.35, lento: 1222.3, evento: 1222.1, fin: 1223.0, cy: 335, ancho: 540,
    cam: [[1218.4, 560], [1220.6, 380], [1221.2, 315], [1222.3, 320]],
    kicker: 'JUGADA 3 DE 3', correcta: 0, quien: 'REMATE DE NicoBJ_96', resuelve: '¡<em>GOL</em>!' },
];
const PROTAS = ['NicoBJ_96', 'pepolemmo2710'];

function extraer(J, i) {
  const d = path.join(DIR, 'cuadros', `j${i}`), marca = path.join(d, `listo-${J.desde}-${J.fin}`);
  if (!fs.existsSync(marca)) {
    fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true });
    const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(J.desde), '-i', VOD,
      '-t', String(J.fin - J.desde + .3), '-an', '-vf', `fps=${FPS},scale=${1280 * K}:${720 * K}:flags=lanczos,unsharp=5:5:0.6:5:5:0`, '-q:v', '3', path.join(d, '%04d.jpg')], { encoding: 'utf8', maxBuffer: 1 << 26 });
    if (r.status !== 0) throw new Error('ffmpeg: ' + r.stderr);
    fs.writeFileSync(marca, '');
  }
  return { ...J, contexto: CONTEXTO, dir: archivo(d), n: fs.readdirSync(d).filter(f => /^\d+\.jpg$/.test(f)).length };
}
const jugadas = JUGADAS.map(extraer);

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

// ── Escenas ──
const NEGRO = 3, QUIETO = .4;
const durFinal = J => 2 * (J.lento - J.corta) + (J.fin - J.lento) + QUIETO;
const evFinal = J => J.evento < J.lento ? 2 * (J.evento - J.corta) : 2 * (J.lento - J.corta) + (J.evento - J.lento);
const CIERRE = Math.max(1, Math.round(3.8 / B)) * B;
const escenas = [];
jugadas.forEach((J, j) => escenas.push({ n: 3 * j, dur: J.corta - J.desde }, { n: 3 * j + 1, dur: NEGRO }, { n: 3 * j + 2, dur: durFinal(J) }));
escenas.push({ n: 9, dur: CIERRE });
const INI = escenas.map((_, i) => escenas.slice(0, i).reduce((s, e) => s + e.dur, 0));
const total = escenas.reduce((s, e) => s + e.dur, 0);

const datos = {
  K, fps: FPS, jugadas,
  opciones: ['GOL', 'ATAJADA', 'LA SACA UN DEFENSOR'],
  escudo: archivo(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png')),
  textos: {
    titulo: 'Adiviná *cómo termina*',
    pregunta: '¿Cómo *termina*?',
    gancho: 'Se corta justo antes del final.<br>Tenés hasta que vuelva.',
    mira: 'Mirá bien: se corta antes del final.',
    elegi: 'ELEGÍ ANTES DE QUE VUELVA',
    cierre: ['¿Cuántas<br>acertaste?', 'Contestá con un número'],
  },
};
log(`Tema: ${tema.titulo} · beat ${B.toFixed(2)} s · total ${total.toFixed(1)} s · cuadros ${jugadas.map(j => j.n).join(' ')}`);

async function abrir() {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => log('ERROR página: ' + e.message));
  await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas', PLANTILLA)));
  await p.evaluate(d => pintar(d), datos);
  return { b, p };
}
if (flag('--cuadros')) {
  const { b, p } = await abrir(), comp = [];
  const M = [];
  jugadas.forEach((J, j) => {
    const e = evFinal(J);
    M.push([3 * j, .2], [3 * j, (J.corta - J.desde) - .05], [3 * j + 1, .6], [3 * j + 1, 2.5], [3 * j + 2, .1], [3 * j + 2, e - .15], [3 * j + 2, e + .35], [3 * j + 2, durFinal(J) - .05]);
  });
  M.push([9, .5], [9, CIERRE - .1]);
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

// ── Sonido: el tema se corta de verdad en cada negro (solo el tic) y vuelve donde quedó ──
function sonido(entra, sale) {
  const SR = 48000;
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-ss', musicaDesde.toFixed(3), '-i', musica, '-t', String(total + 1), '-ac', '2', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 512 * 1024 * 1024 });
  if (r.status !== 0) throw new Error('ffmpeg (música): ' + String(r.stderr).slice(-300));
  const m = new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length));
  const n = Math.round(total * SR), o = new Float32Array(n * 2);
  const negros = jugadas.map((_, j) => [INI[3 * j + 1], INI[3 * j + 2]]);
  for (let k = 0; k < n; k++) {
    const s = k / SR;
    let hueco = 0, adentro = false;
    for (const [a, b] of negros) { if (s >= b) hueco += b - a; else if (s >= a) adentro = true; }
    if (adentro) continue;
    const src = k - Math.round(hueco * SR);
    if (src * 2 + 1 >= m.length) break;
    let g = .85 * Math.min(1, s / .3) * Math.min(1, (total - s) / 1.2);
    for (const [a, b] of negros) { if (s < a) g *= Math.min(1, (a - s) / .06); if (s >= b) g *= Math.min(1, (s - b) / .04); }
    o[k * 2] = m[src * 2] * g; o[k * 2 + 1] = m[src * 2 + 1] * g;
  }
  let h = 24680; const azar = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 2147483648 - 1; };
  const fx = new Float32Array(n);
  const suma = (seg, dur, f) => { const i0 = Math.round(seg * SR); for (let k = 0; k < dur * SR && i0 + k < n; k++) if (i0 + k >= 0) fx[i0 + k] += f(k / SR); };
  const tic = (seg, agudo, vol) => suma(seg, .09, u => vol * Math.exp(-70 * u) * Math.sin(2 * Math.PI * (agudo ? 1500 : 1050) * u));
  const golpe = (seg, vol) => suma(seg, .6, u => vol * (Math.exp(-9 * u) * Math.sin(2 * Math.PI * (48 + 60 * Math.exp(-30 * u)) * u) + .25 * Math.exp(-60 * u) * azar()));
  const barrido = (seg, dur, vol) => { let a = 0; suma(seg, dur, u => { a += .08 * (azar() - a); return vol * Math.pow(Math.sin(Math.PI * u / dur), 2) * a * 3; }); };
  const hinchada = (seg, dur, vol) => { let a = 0, b = 0; suma(seg, dur, u => { a += .05 * (azar() - a); b += .004 * (azar() - b); return vol * Math.min(1, u / .2) * Math.exp(-u * 1.1) * (a * 2.4 + b * 6) * (1 + .15 * Math.sin(u * 19)); }); };
  const sordo = (seg, vol) => suma(seg, .35, u => vol * Math.exp(-14 * u) * Math.sin(2 * Math.PI * 70 * u));
  golpe(.03, .5);
  jugadas.forEach((J, j) => {
    const ini = INI[3 * j], ineg = INI[3 * j + 1], ifin = INI[3 * j + 2];
    if (j) { barrido(ini - .1, .3, .3); golpe(ini, .45); }
    sordo(ineg, .5);                                                       // el corte
    for (let s = 0; s < NEGRO; s++) tic(ineg + s + .02, s === NEGRO - 1, s === NEGRO - 1 ? .36 : .26);
    golpe(ifin, .55); barrido(ifin - .12, .3, .3);                          // vuelve la imagen
    const ev = ifin + evFinal(J);
    golpe(ev, J.correcta === 0 ? .8 : .55);
    if (J.correcta === 0) hinchada(ev, 3, .3);
  });
  golpe(INI[9] + .05, .5);
  for (let k = 0; k < n; k++) { o[k * 2] += fx[k]; o[k * 2 + 1] += fx[k]; }
  let pico = 0; for (const x of o) pico = Math.max(pico, Math.abs(x));
  if (pico > .97) { const f = .97 / pico; for (let i = 0; i < o.length; i++) o[i] *= f; }
  const crudo = path.join(DIR, 'sonido.f32'); fs.writeFileSync(crudo, Buffer.from(o.buffer));
  const e = spawnSync(ffmpeg, ['-hide_banner', '-y', '-i', entra, '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', crudo, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', sale], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  fs.rmSync(crudo, { force: true });
  if (e.status !== 0) throw new Error('ffmpeg (sonido): ' + (e.stderr || '').slice(-600));
}

const base = path.join(DIR, 'adivina-base.mp4'), mezclado = path.join(DIR, 'adivina-sonido.mp4'), mp4 = path.join(DIR, 'adivina.mp4'), jpg = path.join(DIR, 'adivina-portada.jpg'), foto = path.join(DIR, 'adivina-foto-portada.jpg');
if (!flag('--sin-render') || !fs.existsSync(base)) {
  log(`Render (${Math.round(total * 30)} cuadros)…`);
  await video(PLANTILLA, datos, base, { escenas, fps: 30, musica, musicaDesde });
}
sonido(base, mezclado);

// Portada: NicoBJ_96 a punto de rematar en la jugada del gol (el último cuadro antes del corte), sin textos
// (recorte del cuadro entero: arco, arquero y NicoBJ_96, sin el cartel de arriba ni el minimapa; de fondo el mismo cuadro desenfocado)
{
  const J = jugadas[2], k = Math.round((J.corta - J.desde) * FPS);
  const cuadroCorte = path.join(DIR, 'cuadros/j2', String(k).padStart(4, '0') + '.jpg');
  const recorte = await sharp(fs.readFileSync(cuadroCorte)).extract({ left: 45, top: 180, width: 855, height: 680 }).toBuffer();
  const fondoP = await sharp(recorte).resize(1080, 1920, { fit: 'cover' }).blur(30).modulate({ brightness: .45 }).toBuffer();
  const frente = await sharp(recorte).resize(1080).toBuffer();
  await sharp(fondoP).composite([{ input: frente, left: 0, top: 140 }]).jpeg({ quality: 95 }).toFile(foto);
}
await portada({ imagen: foto, kicker: '3 jugadas reales', titulo: 'Adiviná *cómo termina*', foco: '50% 0%' }, jpg);
conPortada(mezclado, jpg, mp4);
if (flag('--sin-lote')) { log('Listo (sin lote): ' + mp4); process.exit(0); }

// ── Lote ──
const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media', v = Date.now().toString(36);
await putFile(mp4, 'social/viral/adivina.mp4');
const uVid = `${MEDIA}/social/viral/adivina.mp4?v=${v}`;
const uPortada = await subirPortada(jpg, 'social/viral/adivina-portada.jpg');
const desc = `${Math.round(total)} s · sin voz (lo pide el guion: corte en negro con tic; es un juego para contestar) · tres jugadas reales del vivo, todas de VPUG ante COMUNICACIONES (16/11): corren normal, se cortan en negro un instante antes del final con las tres opciones (GOL / ATAJADA / LA SACA UN DEFENSOR) y una cuenta de 3 s con un tic por segundo; vuelve la imagen en cámara lenta y la opción correcta se pinta de dorado · 1 remate de NicoBJ_96 que ataja el arquero · 2 pepolemmo2710 entra al área y un defensor la despeja (no se lee si fue remate o pase: el video solo dice cómo terminó) · 3 gol de NicoBJ_96 de media distancia · la música se corta de verdad en cada negro y vuelve donde quedó; tics, golpes y hinchada sintetizados; audio del vivo descartado · cierre "¿Cuántas acertaste?" con 0, 1, 2 y 3 · música: ${tema.titulo}.`;
const pieza = o => ({ decision: 'pendiente', protagonistas: PROTAS, descripcion: desc, musica: tema.titulo, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: mp4 }, portada: { url: uPortada, local: jpg }, ...o });
const lote = {
  id: ID, tipo: 'viral', creado: new Date().toISOString(), idea: { lote: 'viral-guiones-2026-12-07', pieza: 'mar-adivina' },
  titulo: 'Adiviná cómo termina', piezas: [
    pieza({ id: 'ig-reel', red: 'instagram', formato: 'Reel · Adiviná cómo termina', metodo: 'ig-reel',
      texto: `Se corta justo antes del final: ¿gol, atajada o la saca un defensor?

Tres jugadas reales ante COMUNICACIONES, con NicoBJ_96 y pepolemmo2710.

¿Cuántas acertaste? Contestá 0, 1, 2 o 3.

#TopSecretFC #ProClubs #EAFC` }),
    pieza({ id: 'tiktok', red: 'tiktok', formato: 'Video · Adiviná cómo termina', metodo: 'tiktok',
      texto: `Se corta en negro y tenés 3 segundos: ¿gol, atajada o la saca un defensor? Tres jugadas de NicoBJ_96 y pepolemmo2710. Comentá cuántas acertaste #TopSecretFC #ProClubs #EAFC #ClubsPro` }),
    pieza({ id: 'yt-short', red: 'youtube', formato: 'Short · Adiviná cómo termina', metodo: 'youtube',
      titulo: 'Adiviná cómo termina: ¿gol, atajada o despeje? | Pro Clubs EA FC',
      texto: `Tres jugadas reales de Top Secret que se cortan antes del final, con NicoBJ_96 y pepolemmo2710. ¿Cuántas acertaste? #Shorts #ProClubs #EAFC` }),
    pieza({ id: 'x-video', red: 'x', formato: 'Video · Adiviná cómo termina', metodo: 'x-video',
      texto: `Gol, atajada o la saca un defensor. Tres jugadas reales de NicoBJ_96 y pepolemmo2710 que se cortan antes del final. ¿Cuántas acertaste: 0, 1, 2 o 3? #TopSecretFC` }),
  ],
};
let avisos = 0;
for (const p of lote.piezas) {
  const final = { ...p, texto: `${p.texto}\n\n${creditoTexto(p.musica)}` };
  for (const r of revisarPieza(final, lote)) { avisos++; log(`  aviso ${p.id}: ${r.msg}`); }
}
if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
await agregarLote(lote);
log('Listo: ' + uVid);
process.exit(0);
