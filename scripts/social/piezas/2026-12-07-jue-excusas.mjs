#!/usr/bin/env node
// "Las excusas de siempre después de perder" (idea jue-excusas del guion viral-guiones-2026-12-07): ranking del 5 al 1 que
// se escribe solo sobre jugadas reales del vivo, una por excusa, con los cortes al pulso del tema.
//
// Decisiones (producción sin supervisión):
//   - Todas las imágenes salen del vivo del 2/12 (fuentes/goles/vvivo-2026-12-03, la noche de YSH FC, InfinitX, SUB 21CF y
//     Parke Avellane): una noche de derrotas, sin decirlo. Ningún texto nombra rivales, resultados ni jugadores.
//   - Gancho: los últimos segundos del partido con SUB 21CF, cortados antes del cartel de FIN DEL PARTIDO (que trae el
//     resultado). 5 "el mando" = un ataque nuestro al área ante InfinitX; 4 "ese pase no lo toqué yo" = la escena del
//     árbitro con dos de los nuestros reclamando (recortada sin la tarjeta del jugador); 3 "eran once" = el área llena de
//     gente; 2 "el lag" = el remate de SUB 21CF a nuestro arco en el 89', congelado 1 s justo antes del remate (la música se
//     corta de verdad y vuelve donde quedó), después sigue la jugada; 1 "la revancha" = otro ataque nuestro, el de la ilusión.
//   - La franja recorta el HUD de FC27 (marcador con el resultado y nombres de los jugadores): nadie queda señalado.
//   - Sin voz: lo pide el guion (lista visual al pulso). Teclas sintetizadas mientras se escribe, golpe en cada corte.
//   - Redes: Reel, TikTok, Short y carrusel de Instagram (las del guion). Carrusel: portada → clave → 5 excusas → resumen →
//     acción (9 imágenes).
//   - Plantilla: excusas.html (copia de cosas.html con el número del ranking y el rótulo EXCUSA).
//
//   node scripts/social/piezas/2026-12-07-jue-excusas.mjs
//     --cuadros     hoja de cuadros clave en fuentes/redes/viral/jue-excusas/hoja.jpg, sin renderizar
//     --placas      solo el carrusel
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
import { controlarCarrusel } from '../../lib/reglas-redes.mjs';
import { video, carrusel, archivo } from '../lib/render.mjs';
import { portada, conPortada, subirPortada } from '../lib/portada.mjs';
import { agregarLote } from '../lib/aprobaciones.mjs';
import { revisarPieza } from '../../../revisar-textos.js';

const DIR = path.join(ROOT, 'fuentes/redes/viral/jue-excusas');
const VOD = path.join(ROOT, 'fuentes/goles/vvivo-2026-12-03/source.mp4');
const ID = 'viral-jue-excusas-2026-12-07';
const PLANTILLA = 'excusas.html';
const K = 1.5, FPS = 30;   // cuadros a 1920x1080 (1,5 veces el video de 720p)
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [excusas] ${m}`);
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
const { beat: B, inicio: musicaDesde } = pulsoDelTema(musica, 30);
const enB = s => Math.max(1, Math.round(s / B)) * B;

// ── Tiempos (s), al pulso; cada excusa dura lo que tarda en escribirse y leerse ──
const CPS = 34;   // letras por segundo del texto que se escribe solo
const T = { gancho: enB(3.8), lag: enB(1.6), traba: enB(1.0), tras: enB(2.0), cierre: enB(3.8), escribe: .25, g2: 1.0 };
const PUNTOS = [
  { num: 5, texto: '“El mando anda mal.”', dur: enB(3.0) },
  { num: 4, texto: '“Ese pase no lo toqué yo.”', dur: enB(3.0) },
  { num: 3, texto: '“Ellos eran once y nosotros jugábamos con el que entró a último momento.”', dur: enB(4.6) },
  { num: 2, texto: '“Lag. Siempre es el lag.”', lag: [T.lag, T.traba], dur: T.lag + T.traba + T.tras },
  { num: 1, texto: '“La revancha la ganamos seguro.”', dur: enB(3.4) },
];
const DURS = [T.gancho, ...PUNTOS.map(p => p.dur), T.cierre];
const INI = DURS.map((_, i) => DURS.slice(0, i).reduce((s, d) => s + d, 0));
const total = DURS.reduce((s, d) => s + d, 0);
T.nums = [0, 1, 2, 3, 4].map(i => .9 + i * B);

// ── Tramos del vivo del 2/12 (segundo de source.mp4, largo, centro de la franja en px de 1280x720) ──
const REMATE = 4237.8;   // un instante antes del remate de SUB 21CF a nuestro arco (89')
const TRAMOS = {
  gancho: { desde: 4286.2 - T.gancho, largo: T.gancho, cx: 640 },                  // últimos segundos ante SUB 21CF (antes del cartel final)
  p1: { desde: 2176.0, largo: PUNTOS[0].dur, cx: 850, cy: 345 },                    // 5 · ataque nuestro al área ante InfinitX
  p2: { desde: 4272.5, largo: 2.9, cx: 760 },                                       // 4 · los nuestros le reclaman al árbitro
  p3: { desde: 663.0, largo: PUNTOS[2].dur, cx: 500 },                              // 3 · el área llena de gente
  p4: { desde: REMATE - T.lag, largo: T.lag + T.tras, cx: 420, cy: 340 },          // 2 · el remate del 89', congelado
  p5: { desde: 2186.0, largo: PUNTOS[4].dur, cx: 880, cy: 345 },                    // 1 · otro ataque nuestro
};
function extraer(id) {
  const tr = TRAMOS[id], d = path.join(DIR, 'cuadros', id), marca = path.join(d, `listo-${tr.desde.toFixed(3)}-${tr.largo.toFixed(3)}`);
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

const datos = {
  K, fps: FPS, T, cps: CPS, tramos, puntos: PUNTOS,
  escudo: archivo(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png')),
  textos: {
    kicker: 'LAS EXCUSAS DE SIEMPRE',
    gancho: ['Perdiste en *Clubs Pro*', 'Antes de aceptarlo, pasás por estas cinco excusas.'],
    cierre: ['¿Cuál usaste *esta semana*?', 'Contestá con el número.'],
  },
};
// Carrusel: portada → clave → 5 excusas → resumen → acción (scripts/lib/reglas-redes.mjs)
const IDEAS = [
  { tipo: 'idea', n: 5, tramo: 'p1', s: 2.0, titulo: 'El mando *anda mal*', texto: 'Tira para cualquier lado justo cuando te toca definir. Mañana se compra otro.' },
  { tipo: 'idea', n: 4, tramo: 'p2', s: 1.6, titulo: 'Ese pase no lo *toqué yo*', texto: 'Salió para cualquier lado y vos estabas mirando. Que revisen la repetición.' },
  { tipo: 'idea', n: 3, tramo: 'p3', s: 2.6, titulo: 'El que entró a *último momento*', texto: 'Ellos eran once. Nosotros, con el que se conectó tarde.' },
  { tipo: 'idea', n: 2, tramo: 'p4', s: T.lag, titulo: 'Lag. Siempre es *el lag*', texto: 'La imagen se traba un segundo y cuando vuelve ya es tarde. No falla nunca.' },
  { tipo: 'idea', n: 1, tramo: 'p5', s: 2.0, titulo: 'La revancha la ganamos *seguro*', texto: 'La número uno. Se dice antes de que termine de cargar el próximo partido.' },
];
const PLACAS = [
  { tipo: 'portada', tramo: 'p2', s: 1.6, kicker: 'PERDISTE EN CLUBS PRO', titulo: 'Las excusas de *siempre*', texto: 'Del 5 al 1. Con jugadas de nuestro vivo.' },
  { tipo: 'clave', titulo: 'Perdiste en *Clubs Pro*', texto: 'Antes de aceptarlo, pasás por estas cinco excusas.' },
  ...IDEAS,
  { tipo: 'resumen', titulo: 'Las *cinco*', nums: [5, 4, 3, 2, 1], items: ['El mando anda mal', 'Ese pase no lo toqué yo', 'Jugamos con el que entró último', 'Lag. Siempre es el lag', 'La revancha la ganamos seguro'] },
  { tipo: 'cta', kicker: '¿CUÁL USASTE ESTA SEMANA?', titulo: 'Contestá con el *número*', texto: 'Y mandáselo al que siempre le echa la culpa al lag.' },
];
{
  const err = controlarCarrusel(PLACAS.slice(1).map(p => ({ ...p, titulo: p.titulo.replace(/\*/g, '') })));
  if (err.length) throw new Error('carrusel: ' + err.join(' · '));
}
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
  const M = [[0, .1], [0, .6], [0, 2.6], [1, .2], [1, 2.4], [2, .4], [2, 2.6], [3, .5], [3, 3.6], [4, .8], [4, T.lag + .3], [4, T.lag + T.traba + .8], [5, .5], [5, 3.0], [6, .3], [6, T.cierre - .1]];
  const cols = 8, cw = 270, ch = 480;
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

const slides = (await carrusel(PLANTILLA, { ...datos, placas: PLACAS }, DIR, 'placa')).map(s => {
  const dest = path.join(DIR, `jue-excusas-${path.basename(s)}`);
  fs.copyFileSync(s, dest); fs.rmSync(s);
  return dest;
});
if (flag('--placas')) { log('Listo (carrusel).'); process.exit(0); }

// ── Sonido: el tema con el corte real del lag (vuelve donde quedó) + efectos sintetizados ──
function sonido(entra, sale) {
  const SR = 48000;
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-ss', musicaDesde.toFixed(3), '-i', musica, '-t', String(total + 1), '-ac', '2', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 512 * 1024 * 1024 });
  if (r.status !== 0) throw new Error('ffmpeg (música): ' + String(r.stderr).slice(-300));
  const m = new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length));
  const n = Math.round(total * SR), o = new Float32Array(n * 2);
  const corta = INI[4] + T.lag, vuelve = corta + T.traba;
  for (let k = 0; k < n; k++) {
    const s = k / SR;
    if (s >= corta && s < vuelve) continue;
    const src = s < corta ? k : k - Math.round(T.traba * SR);
    if (src * 2 + 1 >= m.length) break;
    let g = .85 * Math.min(1, s / .3) * Math.min(1, (total - s) / 1.2);
    if (s >= vuelve) g *= Math.min(1, (s - vuelve) / .04);   // sin chasquido al volver
    if (s < corta) g *= Math.min(1, (corta - s) / .01);
    o[k * 2] = m[src * 2] * g; o[k * 2 + 1] = m[src * 2 + 1] * g;
  }
  let h = 24680; const azar = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 2147483648 - 1; };
  const fx = new Float32Array(n);
  const suma = (seg, dur, f) => { const i0 = Math.round(seg * SR); for (let k = 0; k < dur * SR && i0 + k < n; k++) if (i0 + k >= 0) fx[i0 + k] += f(k / SR); };
  const golpe = (seg, vol) => suma(seg, .6, u => vol * (Math.exp(-9 * u) * Math.sin(2 * Math.PI * (48 + 60 * Math.exp(-30 * u)) * u) + .25 * Math.exp(-60 * u) * azar()));
  const tecla = (seg, vol) => { let a = 0; suma(seg, .03, u => { const x = azar(); const y = x - a; a = x; return vol * Math.exp(-180 * u) * y; }); };
  const blip = (seg, vol, f = 1100) => suma(seg, .18, u => vol * Math.exp(-22 * u) * Math.sin(2 * Math.PI * f * u));
  const traba = (seg, vol) => suma(seg, .09, u => vol * Math.sign(Math.sin(2 * Math.PI * 180 * u)) * (.6 + .4 * azar()) * Math.min(1, (.09 - u) / .02));
  const escribe = (ini, texto, desde) => [...texto].forEach((c, i) => { if (c !== ' ') tecla(ini + desde + i / CPS, .07); });

  INI.forEach((t0, i) => golpe(t0, i ? .55 : .7));
  escribe(INI[0], datos.textos.gancho[1], T.g2);
  PUNTOS.forEach((p, i) => escribe(INI[i + 1], p.texto, T.escribe));
  traba(corta, .25);
  T.nums.forEach((t, i) => blip(INI[6] + t, .18, 880 + i * 110));
  for (let k = 0; k < n; k++) { o[k * 2] += fx[k]; o[k * 2 + 1] += fx[k]; }
  let pico = 0; for (const x of o) pico = Math.max(pico, Math.abs(x));
  if (pico > .97) { const f = .97 / pico; for (let i = 0; i < o.length; i++) o[i] *= f; }
  const crudo = path.join(DIR, 'sonido.f32'); fs.writeFileSync(crudo, Buffer.from(o.buffer));
  const e = spawnSync(ffmpeg, ['-hide_banner', '-y', '-i', entra, '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', crudo, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', sale], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  fs.rmSync(crudo, { force: true });
  if (e.status !== 0) throw new Error('ffmpeg (sonido): ' + (e.stderr || '').slice(-600));
}

const base = path.join(DIR, 'jue-excusas-base.mp4'), mezclado = path.join(DIR, 'jue-excusas-sonido.mp4'), mp4 = path.join(DIR, 'jue-excusas.mp4'), jpg = path.join(DIR, 'jue-excusas-portada.jpg'), foto = path.join(DIR, 'jue-excusas-foto-portada.jpg');
if (!flag('--sin-render') || !fs.existsSync(base)) {
  log(`Render (${Math.round(total * FPS)} cuadros)…`);
  await video(PLANTILLA, datos, base, { escenas: DURS.map((dur, n) => ({ n, dur })), fps: FPS, musica, musicaDesde });
}
sonido(base, mezclado);

// Portada: los nuestros reclamándole al árbitro (escena sin nombres del juego), sin textos
{
  const { b, p } = await abrir();
  await p.evaluate(t => mostrar(2, t, { sinTexto: true }), 1.6);
  await p.locator('#lienzo').screenshot({ path: foto, type: 'jpeg', quality: 95 });
  await b.close();
}
await portada({ imagen: foto, kicker: 'Después de perder en Clubs Pro', dato: '5', titulo: 'Las excusas de *siempre*', foco: '50% 55%' }, jpg);
conPortada(mezclado, jpg, mp4);
if (flag('--sin-lote')) { log('Listo (sin lote): ' + mp4); process.exit(0); }

// ── Lote ──
const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media', v = Date.now().toString(36);
const subir = async f => { const key = `social/viral/${path.basename(f)}`; await putFile(f, key); return `${MEDIA}/${key}?v=${v}`; };
const uVid = await subir(mp4), uSl = [];
for (const s of slides) uSl.push(await subir(s));
const uPortada = await subirPortada(jpg, 'social/viral/jue-excusas-portada.jpg');
const desc = `${Math.round(total)} s · ranking del 5 al 1 que se escribe solo sobre jugadas reales del vivo del 2/12 (sin HUD del juego, sin nombres ni resultados) · 5 un ataque nuestro, 4 los nuestros reclamándole al árbitro, 3 el área llena de gente, 2 el remate rival del 89' congelado 1 s con la música cortada de verdad, 1 otro ataque nuestro · gancho cortado antes del cartel de fin del partido · quedan las etiquetas chicas que el juego pone sobre cada jugador (como en "Cosas que solo entendés"); la portada es la escena del árbitro, sin nombres · sin voz (lo pide el guion: lista visual al pulso) · teclas y golpes sintetizados · música: ${tema.titulo}.`;
const P = o => ({ decision: 'pendiente', protagonistas: [], descripcion: desc, musica: tema.titulo, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: mp4 }, portada: { url: uPortada, local: jpg }, ...o });
const lote = {
  id: ID, tipo: 'viral', creado: new Date().toISOString(), idea: { lote: 'viral-guiones-2026-12-07', pieza: 'jue-excusas' },
  titulo: 'Las excusas de siempre después de perder', piezas: [
    P({ id: 'ig-reel', red: 'instagram', formato: 'Reel · Las excusas de siempre', metodo: 'ig-reel',
      texto: `Perdiste en Clubs Pro. Antes de aceptarlo, pasás por estas cinco excusas.\n\nLa número dos no falla nunca.\n\n¿Cuál usaste esta semana?\n\n#TopSecretFC #EAFC #ClubsPro` }),
    P({ id: 'tiktok', red: 'tiktok', formato: 'Video · Las excusas de siempre', metodo: 'tiktok',
      texto: `Las cinco excusas que todos usamos después de perder en Clubs Pro. Mandáselo al que siempre culpa al lag. ¿Cuál usaste esta semana? #TopSecretFC #ProClubs #EAFC #ClubsPro` }),
    P({ id: 'yt-short', red: 'youtube', formato: 'Short · Las excusas de siempre', metodo: 'youtube',
      titulo: 'Las 5 excusas de siempre después de perder en Pro Clubs | EA FC',
      texto: `Del mando que anda mal a la revancha que ganamos seguro. ¿Cuál usaste esta semana? #Shorts #ProClubs #EAFC` }),
    { id: 'ig-carrusel', red: 'instagram', formato: 'Carrusel · Las excusas de siempre', decision: 'pendiente', protagonistas: [], metodo: 'ig-carrusel',
      descripcion: 'Nueve placas con cuadros reales del vivo del 2/12: portada, clave ("Perdiste en Clubs Pro"), una placa por excusa (del 5 al 1), resumen con las cinco y la acción "Contestá con el número". Sin música ni voz.',
      media: uSl.map(url => ({ tipo: 'imagen', url })), local: { slides },
      texto: `Perdiste en Clubs Pro. Antes de aceptarlo, pasás por estas cinco excusas.\n\nDeslizá: del mando que anda mal a la revancha que ganamos seguro. Todas sobre jugadas de nuestro vivo.\n\n¿Cuál usaste esta semana? Contestá con el número.\n\n#TopSecretFC #EAFC #ClubsPro #ProClubs` },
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
