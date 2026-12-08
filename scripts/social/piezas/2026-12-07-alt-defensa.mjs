#!/usr/bin/env node
// "¿Qué harías vos? Versión defensa" (idea alt-defensa del guion viral-guiones-2026-12-07): el motor de "Decidí en 3 segundos"
// (2026-11-30-jue-decidi.mjs) del lado de la defensa. Tres jugadas defensivas reales del vivo que se congelan justo antes de la
// decisión del que defiende (desaturado + zoom lento + anillo), tres botones y una cuenta de 3 s; en cero se traban y la jugada
// sigue: lo que hizo (en dorado, sin juzgarlo) y cómo terminó. Cierre: "¿Cuántas habrías resuelto mejor?".
//
// Decisiones (producción sin supervisión):
//   - El vigía solo indexa goles; las jugadas defensivas se buscaron por los goles EN CONTRA (cambios del marcador en la fila
//     del rival, scripts/probar-marcador.mjs sobre 12-03 y 12-08; hojas en fuentes/redes/viral/alt-defensa/). El feedback del
//     HUD (BUENA ENTRADA) solo daba quites en campo rival: no es "el último defensor". Por eso las tres terminan en gol de
//     ellos, que es lo que hace funcionar el cierre "¿cuántas habrías resuelto mejor?".
//   - Jugada 1 = el "dos contra uno" del gancho: contragolpe de Ysh Fc (7/12, VPN, 0-3 en el 80'), RS32-DaniStone de frente
//     a su 9 adentro del área con otro que llega; va al cruce, lo pasa y es gol.
//   - Jugada 2 = no apareció ningún córner en contra legible (el guion lo pedía): va un penal. Instituto Cantera (7/12, VPN,
//     11'): se escapa uno al área y Elianja20 lo traba: penal y amarilla (la tarjeta del juego dice "ELI", camiseta 24; jugó
//     de DFC según seed_matches.js) y fue el 0-1.
//   - Jugada 3 = el contragolpe del guion: YSH FC (2/12, VPUG, 64', el único gol del partido 0-1), se va uno solo y
//     RS32-DaniStone lo corre de atrás con un compañero; lo acompaña y le pegan desde el borde del área. Ese día jugamos de azul.
//   - Ninguna se usó antes (jue-excusas usa otros tramos del 2/12; alt-humor, el 12/11). No se nombra a jugadores rivales.
//   - Sin voz (lo pide el guion: es un juego para contestar). Audio del vivo descartado; música + efectos sintetizados, y en
//     el gol de ellos un golpe seco con lamento en vez de hinchada.
//
//   node scripts/social/piezas/2026-12-07-alt-defensa.mjs
//     --cuadros       hoja de cuadros clave en fuentes/redes/viral/alt-defensa/hoja.jpg, sin renderizar
//     --cuadro=n,t    un cuadro suelto en fuentes/redes/viral/alt-defensa/cuadro.jpg
//     --sin-lote      renderiza todo pero no sube ni carga el lote
//     --sin-render    reusa el video base: rehace sonido y portada, sube y carga el lote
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

const DIR = path.join(ROOT, 'fuentes/redes/viral/alt-defensa');
const ID = 'viral-alt-defensa-2026-12-07';
const K = 1.5, FPS = 60;
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [defensa] ${m}`);
const flag = f => process.argv.includes(f);
fs.mkdirSync(DIR, { recursive: true });

// Jugadas (segundos de source.mp4). desde → congela: la previa; congela → fin: la revelación, con lento = tramo a la mitad;
// finEn = segundo en que se define (gol o falta); foco = el que defiende (px de 1280x720); cam = [segundo, centro x].
const JUGADAS = [
  { noche: '2026-12-08', desde: 1382.4, congela: 1385.3, fin: 1389.0, lento: [1385.5, 1386.7], finEn: 1388.2, malo: true,
    foco: [692, 362], zoom: 330, anilloDy: 0, cy: 360, ancho: 540, cam: [[1382.4, 690], [1385.3, 700], [1386.6, 800], [1388.2, 900]],
    kicker: 'JUGADA 1 · CONTRAGOLPE · 79\'', pregunta: '¿Achicás, esperás<br>o vas al cruce?',
    opciones: ['ACHICAR', 'ESPERAR', 'AL CRUCE'], correcta: 2, autor: 'RS32-DaniStone', hizo: 'FUE AL CRUCE',
    final: 'GOL DE ELLOS<small>0-3 en el 80\'</small>', contexto: 'VPN · ante Ysh Fc' },
  { noche: '2026-12-08', desde: 2268.0, congela: 2270.55, fin: 2272.6, lento: [2270.7, 2271.8], finEn: 2271.55, malo: true,
    foco: [752, 340], zoom: 330, anilloDy: 0, cy: 360, ancho: 540, cam: [[2268.0, 660], [2270.55, 700], [2272.0, 760]],
    kicker: 'JUGADA 2 · SE TE METE EN EL ÁREA', pregunta: '¿Lo trabás, lo acompañás<br>o le tapás el tiro?',
    opciones: ['TRABAR', 'ACOMPAÑAR', 'TAPAR'], correcta: 0, autor: 'Elianja20', hizo: 'LO TRABÓ',
    final: 'PENAL<small>y amarilla: fue el 0-1</small>', contexto: 'VPN · ante Instituto Cantera' },
  { noche: '2026-12-03', desde: 1108.0, congela: 1110.5, fin: 1112.9, lento: [1110.9, 1112.3], finEn: 1112.2, malo: true,
    foco: [640, 222], zoom: 330, anilloDy: 0, cy: 330, ancho: 540, cam: [[1108.0, 600], [1110.5, 700], [1111.4, 820], [1112.2, 940]],
    kicker: 'JUGADA 3 · SE VA SOLO', pregunta: '¿Lo bajás, lo corrés<br>o se lo dejás al arquero?',
    opciones: ['AL PISO', 'CORRERLO', 'AL ARQUERO'], correcta: 1, autor: 'RS32-DaniStone', hizo: 'LO CORRIÓ',
    final: 'GOL DE ELLOS<small>el único del partido</small>', contexto: 'VPUG · ante YSH FC' },
];
function extraer(J, i) {
  const d = path.join(DIR, 'cuadros', `j${i}`), marca = path.join(d, `listo-${J.noche}-${J.desde}-${J.fin}`);
  if (!fs.existsSync(marca)) {
    fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true });
    const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(J.desde), '-i', path.join(ROOT, `fuentes/goles/vvivo-${J.noche}/source.mp4`),
      '-t', String(J.fin - J.desde + .6), '-an', '-vf', `fps=${FPS},scale=${1280 * K}:${720 * K}:flags=lanczos,unsharp=5:5:0.6:5:5:0`, '-q:v', '3', path.join(d, '%04d.jpg')], { encoding: 'utf8', maxBuffer: 1 << 26 });
    if (r.status !== 0) throw new Error('ffmpeg: ' + r.stderr);
    fs.writeFileSync(marca, '');
  }
  return { ...J, dir: archivo(d), n: fs.readdirSync(d).filter(f => /^\d+\.jpg$/.test(f)).length };
}
const jugadas = JUGADAS.map(extraer);
const PROTAS = ['RS32-DaniStone', 'Elianja20'];

// ── Música ──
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
const { beat: B, inicio: musicaDesde } = pulsoDelTema(musica, 32);

// ── Escenas ──
const durRevela = J => (J.lento[0] - J.congela) + 2 * (J.lento[1] - J.lento[0]) + (J.fin - J.lento[1]);
const enRevela = (J, seg) => seg <= J.lento[0] ? seg - J.congela : seg <= J.lento[1] ? (J.lento[0] - J.congela) + 2 * (seg - J.lento[0]) : (J.lento[0] - J.congela) + 2 * (J.lento[1] - J.lento[0]) + (seg - J.lento[1]);
const CUENTA = 3, CIERRE = Math.max(1, Math.round(3.8 / B)) * B;
const escenas = [];
jugadas.forEach((J, j) => escenas.push({ n: 3 * j, dur: J.congela - J.desde }, { n: 3 * j + 1, dur: CUENTA }, { n: 3 * j + 2, dur: durRevela(J) + .5 }));
escenas.push({ n: 9, dur: CIERRE });
const INI = escenas.map((_, i) => escenas.slice(0, i).reduce((s, e) => s + e.dur, 0));
const total = escenas.reduce((s, e) => s + e.dur, 0);

const datos = {
  K, fps: FPS, jugadas,
  escudo: archivo(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png')),
  textos: {
    titulo: '¿Qué harías *vos*?',
    gancho: 'Sos el último defensor. Elegí antes de que siga',
    cierre: ['¿Cuántas habrías<br>resuelto<br>mejor?', 'Tres jugadas reales · contestá con el número'],
  },
};
log(`Tema: ${tema.titulo} · beat ${B.toFixed(2)} s · total ${total.toFixed(1)} s · cuadros ${jugadas.map(j => j.n).join(' ')}`);

async function abrir() {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => log('ERROR página: ' + e.message));
  await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas/defensa.html')));
  await p.evaluate(d => pintar(d), datos);
  return { b, p };
}
if (flag('--cuadros')) {
  const { b, p } = await abrir(), comp = [];
  const M = [];
  jugadas.forEach((J, j) => {
    const r = durRevela(J) + .5, g = enRevela(J, J.finEn);
    M.push([3 * j, .1], [3 * j, (J.congela - J.desde) - .1], [3 * j + 1, .3], [3 * j + 1, 1.5], [3 * j + 1, 2.95], [3 * j + 2, .3], [3 * j + 2, g - .4], [3 * j + 2, Math.min(r - .05, g + .4)]);
  });
  M.push([9, .3], [9, CIERRE - .1]);
  const cols = 9, cw = 240, ch = 427;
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

// ── Sonido: la música del render + efectos sintetizados ──
function sonido(entra, sale) {
  const SR = 48000;
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-i', entra, '-ac', '2', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 512 * 1024 * 1024 });
  if (r.status !== 0) throw new Error('ffmpeg (audio): ' + String(r.stderr).slice(-300));
  const o = new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length));
  const n = o.length >> 1;
  let h = 12345; const azar = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 2147483648 - 1; };
  const fx = new Float32Array(n);
  const suma = (seg, dur, f) => { const i0 = Math.round(seg * SR); for (let k = 0; k < dur * SR && i0 + k < n; k++) if (i0 + k >= 0) fx[i0 + k] += f(k / SR); };
  const tic = (seg, agudo, vol) => suma(seg, .09, u => vol * Math.exp(-70 * u) * Math.sin(2 * Math.PI * (agudo ? 1500 : 1050) * u));
  const golpe = (seg, vol) => suma(seg, .6, u => vol * (Math.exp(-9 * u) * Math.sin(2 * Math.PI * (48 + 60 * Math.exp(-30 * u)) * u) + .25 * Math.exp(-60 * u) * azar()));
  const barrido = (seg, dur, vol) => { let a = 0; suma(seg, dur, u => { a += .08 * (azar() - a); return vol * Math.pow(Math.sin(Math.PI * u / dur), 2) * a * 3; }); };
  const traba = (seg, vol) => suma(seg, .14, u => vol * Math.exp(-28 * u) * (Math.sin(2 * Math.PI * 220 * u) + .5 * Math.sign(Math.sin(2 * Math.PI * 110 * u))));
  // gol de ellos: tono que cae (lamento) + murmullo apagado, en vez de la hinchada
  const lamento = (seg, vol) => { let ph = 0, a = 0; suma(seg, 1.4, u => { ph += 2 * Math.PI * (220 * Math.pow(.5, u / 1.2)) / SR; a += .02 * (azar() - a); return vol * Math.min(1, u / .05) * Math.exp(-u * 1.6) * (Math.sin(ph) * .6 + .4 * Math.sin(ph * 1.5) + a * 3); }); };
  const silbato = (seg, vol) => suma(seg, .5, u => vol * Math.min(1, u / .02) * Math.min(1, (.5 - u) / .05) * Math.sin(2 * Math.PI * 2900 * u + 3 * Math.sin(2 * Math.PI * 32 * u)));
  const duck = new Float32Array(n).fill(1);
  const bajar = (a, b, g) => { for (let k = Math.round(a * SR); k < Math.min(n, b * SR); k++) duck[k] = Math.min(duck[k], g); };
  golpe(.03, .5);
  jugadas.forEach((J, j) => {
    const ini = INI[3 * j], ic = INI[3 * j + 1], ir = INI[3 * j + 2];
    if (j) { barrido(ini - .1, .35, .35); golpe(ini, .45); }
    golpe(ic, .7); barrido(ic - .08, .3, .3); bajar(ic, ir, .45);
    for (let s = 0; s < CUENTA; s++) tic(ic + s, s === CUENTA - 1, s === CUENTA - 1 ? .36 : .26);
    traba(ic + 2.85, .32);
    golpe(ir, .4);
    const g = ir + enRevela(J, J.finEn);
    if (j === 1) silbato(g, .16);
    golpe(g, .7); lamento(g + .05, .22); bajar(g, g + 1.2, .6);
  });
  golpe(INI[9] + .05, .5);
  const suave = 2400; let g = 1;
  for (let k = 0; k < n; k++) { g += (duck[k] - g) / suave; o[k * 2] = o[k * 2] * g * .8 + fx[k]; o[k * 2 + 1] = o[k * 2 + 1] * g * .8 + fx[k]; }
  let pico = 0; for (const x of o) pico = Math.max(pico, Math.abs(x));
  if (pico > .97) { const f = .97 / pico; for (let i = 0; i < o.length; i++) o[i] *= f; }
  const crudo = path.join(DIR, 'sonido.f32'); fs.writeFileSync(crudo, Buffer.from(o.buffer));
  const e = spawnSync(ffmpeg, ['-hide_banner', '-y', '-i', entra, '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', crudo, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', sale], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  fs.rmSync(crudo, { force: true });
  if (e.status !== 0) throw new Error('ffmpeg (sonido): ' + (e.stderr || '').slice(-600));
}

const base = path.join(DIR, 'defensa-base.mp4'), mezclado = path.join(DIR, 'defensa-sonido.mp4'), mp4 = path.join(DIR, 'defensa.mp4'), jpg = path.join(DIR, 'defensa-portada.jpg'), foto = path.join(DIR, 'defensa-foto-portada.jpg');
if (!flag('--sin-render') || !fs.existsSync(base)) {
  log(`Render (${Math.round(total * 30)} cuadros)…`);
  await video('defensa.html', datos, base, { escenas, fps: 30, musica, musicaDesde });
}
sonido(base, mezclado);

// Portada: RS32-DaniStone congelado frente al contragolpe de la jugada 1 (desaturado y con el anillo), sin textos
{
  const { b, p } = await abrir();
  await p.evaluate(async () => { await mostrar(1, 2.0); for (const s of ['#kicker', '#pregunta', '#reloj', '#botones', '#tiempo']) document.querySelector(s).style.display = 'none'; });
  await p.locator('#lienzo').screenshot({ path: foto, type: 'jpeg', quality: 95 });
  await b.close();
}
await portada({ imagen: foto, kicker: 'Jugadas reales · elegí vos', titulo: 'Sos el *último defensor*', dato: '2v1', foco: '50% 45%' }, jpg);
conPortada(mezclado, jpg, mp4);
if (flag('--sin-lote')) { log('Listo (sin lote): ' + mp4); process.exit(0); }

// ── Lote ──
const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media', v = Date.now().toString(36);
await putFile(mp4, 'social/viral/defensa.mp4');
const uVid = `${MEDIA}/social/viral/defensa.mp4?v=${v}`;
const uPortada = await subirPortada(jpg, 'social/viral/defensa-portada.jpg');
const desc = `${Math.round(total)} s · sin voz (es un juego para contestar, como pide el guion) · mismo motor que "Decidí en 3 segundos": tres jugadas defensivas reales del vivo que se congelan antes de la decisión del que defiende, tres botones y cuenta real de 3 s; en cero se traban y la jugada sigue con lo que hizo (marcado en dorado, sin juzgarlo) y cómo terminó · 1 contragolpe de Ysh Fc, RS32-DaniStone de frente a su 9 adentro del área con otro que llega, va al cruce y es el 0-3 del 80' (7/12, VPN) · 2 Elianja20 traba al que se le mete en el área: penal y amarilla, fue el 0-1 ante Instituto Cantera (7/12, VPN; el guion pedía un córner en contra pero no apareció ninguno legible en las grabaciones, así que va el penal) · 3 se va uno solo de YSH FC y RS32-DaniStone lo corre de atrás: le pegan desde el borde del área, el único gol del 0-1 (2/12, VPUG; ese día jugamos de azul) · las tres terminan en gol de ellos (el vigía solo indexa goles: se buscaron por los goles en contra), por eso el cierre "¿Cuántas habrías resuelto mejor?" · ninguna jugada repetida de piezas anteriores · audio del vivo descartado: música + efectos sintetizados (lamento en vez de hinchada en los goles de ellos) · música: ${tema.titulo}.`;
const pieza = o => ({ decision: 'pendiente', protagonistas: PROTAS, descripcion: desc, musica: tema.titulo, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: mp4 }, portada: { url: uPortada, local: jpg }, ...o });
const lote = {
  id: ID, tipo: 'viral', creado: new Date().toISOString(), idea: { lote: 'viral-guiones-2026-12-07', pieza: 'alt-defensa' },
  titulo: '¿Qué harías vos? Versión defensa', piezas: [
    pieza({ id: 'ig-reel', red: 'instagram', formato: 'Reel · ¿Qué harías vos? Versión defensa', metodo: 'ig-reel',
      texto: `Sos el último defensor y vienen dos contra uno. ¿Achicás, esperás o vas al cruce?

Tres jugadas reales de RS32-DaniStone y Elianja20, tres segundos para cada una.

¿Cuántas habrías resuelto mejor? Contestá con el número.

#TopSecretFC #ProClubs #EAFC` }),
    pieza({ id: 'tiktok', red: 'tiktok', formato: 'Video · ¿Qué harías vos? Versión defensa', metodo: 'tiktok',
      texto: `Último defensor, dos contra uno y tres segundos para decidir. RS32-DaniStone y Elianja20 ya eligieron. ¿Vos qué hacías? #TopSecretFC #ProClubs #EAFC` }),
    pieza({ id: 'yt-short', red: 'youtube', formato: 'Short · ¿Qué harías vos? Versión defensa', metodo: 'youtube',
      titulo: '¿Qué harías vos? Último defensor, dos contra uno | Pro Clubs',
      texto: `Tres jugadas defensivas reales de Top Secret que se congelan justo antes de la decisión. Elegí antes de que siga y mirá qué hicieron RS32-DaniStone y Elianja20. ¿Cuántas habrías resuelto mejor? #Shorts #ProClubs #EAFC` }),
    pieza({ id: 'x-video', red: 'x', formato: 'Video · ¿Qué harías vos? Versión defensa', metodo: 'x-video',
      texto: `Sos el último defensor y vienen dos contra uno. ¿Qué hacés? Tres jugadas reales, con RS32-DaniStone y Elianja20. ¿Cuántas habrías resuelto mejor? #TopSecretFC` }),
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
