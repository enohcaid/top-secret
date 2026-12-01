#!/usr/bin/env node
// Promo de la promoción de Espacio Gamer (Juan, 2026-12-01: "armá un video promocionando el partido de hoy, mostrando
// cómo fue nuestra temporada en Espacio Gamer y los problemas que tuvimos y que ahora vamos con todo").
//
// Datos (tabla y fixture de espaciogamer.cl, 01/12): 18° de 20, 4 ganados, 4 empates, 11 perdidos, 11-29 en goles.
// Arranque: 3-3 con SF Drysdale (tijera de Lautavester7 en el 90+), 1-0 a Sub 21, Los Picantes e InfinitX, 2-1 a Parke
// Avellane (4 triunfos en las primeras 6). Después 13 fechas sin ganar (3 empates, 10 derrotas; 4 de ellas por un gol).
// Desconexiones: EA registró roto el partido con SF Drysdale (seed_matches.js). Hoy: promoción con CSyD La Mochila,
// ida 23:00 y vuelta 23:30.
//
// Jugadas (segundo en que entra la pelota, de noche-2026-10-22.mjs y 2026-11-30-sab-tabla.mjs, leídos cuadro a cuadro):
// tijera 22/10 2126,5 · Los Picantes 22/10 2622,7 (NicoBJ_96) · InfinitX 22/10 4635,0 (Lautavester7) · ALL BOYS 12/11
// 1962,5 (NicoBJ_96). Voz de Elena sin nombres de ligas ni jugadores (los pronuncia mal): van en pantalla.
//
//   node scripts/social/piezas/eg-promocion-2026-12-01.mjs              → render + lote en aprobar (sale al aprobarse)
//   node scripts/social/piezas/eg-promocion-2026-12-01.mjs --sin-lote   → solo el video
//   node scripts/social/piezas/eg-promocion-2026-12-01.mjs --solo-lote  → sube el video ya hecho y carga el lote
//   node scripts/social/piezas/eg-promocion-2026-12-01.mjs --hoja       → hoja de cuadros del video
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import sharp from 'sharp';
import ffmpeg from 'ffmpeg-static';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';
import { putFile } from '../../lib/r2.mjs';
import { elegirMusica, infoTema, creditoTexto } from '../../lib/musica.mjs';
import { portada, conPortada, subirPortada } from '../lib/portada.mjs';
import { agregarLote } from '../lib/aprobaciones.mjs';
import { narrar, narracion, agregarVoz, duracion } from '../lib/voz.mjs';
import { revisarPieza } from '../../../revisar-textos.js';

const ID = 'eg-promocion-2026-12-01';
const DIR = path.join(ROOT, 'fuentes/redes/viral/eg-promocion');
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [promo] ${m}`);
const flag = f => process.argv.includes(f);
fs.mkdirSync(DIR, { recursive: true });
const run = (args, que) => { const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); if (r.status !== 0) throw new Error(`ffmpeg (${que}): ${(r.stderr || '').slice(-800)}`); };
const vod = n => path.join(ROOT, `fuentes/goles/vvivo-${n}/source.mp4`);

const final = path.join(DIR, 'eg-promocion.mp4');
if (flag('--hoja')) {
  const dur = duracion(final), comp = [], n = 32;
  for (let i = 0; i < n; i++) {
    const r = spawnSync(ffmpeg, ['-loglevel', 'error', '-ss', String((i + .5) * dur / n), '-i', final, '-frames:v', '1', '-vf', 'scale=240:426', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-'], { maxBuffer: 1e8 });
    comp.push({ input: r.stdout, left: (i % 8) * 240, top: Math.floor(i / 8) * 426 });
  }
  await sharp({ create: { width: 1920, height: 4 * 426, channels: 3, background: '#000' } }).composite(comp).jpeg({ quality: 85 }).toFile(path.join(DIR, 'hoja.jpg'));
  log('Hoja en ' + path.join(DIR, 'hoja.jpg'));
  process.exit(0);
}
const SOLO_LOTE = flag('--solo-lote') && fs.existsSync(final);

// ── Guion ──
const FPS = 30;
const RACHA = [['0-3', 'Al Hueso'], ['0-3', 'WAP eSports'], ['1-1', 'Fco Kannabiense'], ['0-1', 'Argentinos Jrs Esp'], ['0-2', 'Monotributistas'],
  ['0-0', 'Instituto Cantera'], ['0-2', 'Sarmiento eSports'], ['0-1', 'Comunicaciones eSports'], ['1-1', 'All Boys'], ['0-1', 'Cambaceres'],
  ['0-2', 'IACC Reserva'], ['1-2', 'Nuvo FC'], ['0-4', 'La Carreta FC']];
const ESCENAS = [
  { id: 'intro', tipo: 'placa', min: 2.6, voz: 'Así fue nuestra temporada.' },
  { id: 'tijera', tipo: 'jugada', noche: '2026-10-22', gol: 2126.5, lado: 'izq', normal: 4.2, lento: 1.2,
    voz: 'Arrancamos a lo grande: tres a tres, de tijera, en la última jugada.',
    kicker: 'ARRANQUE · 22 OCT', autor: 'Lautavester7', sub: "3-3 ANTE SF DRYSDALE · 90+'" },
  { id: 'picantes', tipo: 'jugada', noche: '2026-10-22', gol: 2622.7, lado: 'der', normal: 3.6, lento: .9,
    voz: 'Y cuatro triunfos en los primeros seis partidos.',
    kicker: 'ARRANQUE · 22 OCT', autor: 'NicoBJ_96', sub: '1-0 ANTE LOS PICANTES' },
  { id: 'infinitx', tipo: 'jugada', noche: '2026-10-22', gol: 4635.0, lado: 'der', normal: 3.6, lento: .9,
    kicker: 'ARRANQUE · 22 OCT', autor: 'Lautavester7', sub: '1-0 ANTE INFINITX' },
  { id: 'racha', tipo: 'racha', min: 7.5, fondo: ['2026-11-17', 4300],
    voz: 'Después vino lo difícil: desconexiones, derrotas por un gol y trece partidos sin ganar.' },
  { id: 'tabla', tipo: 'placa', min: 4.2, fondo: ['2026-11-12', 2600],
    voz: 'Terminamos en el puesto dieciocho, y nos toca la promoción.' },
  { id: 'allboys', tipo: 'jugada', noche: '2026-11-12', gol: 1962.5, lado: 'izq', normal: 4.0, lento: .9,
    voz: 'Pero este equipo no se entrega. Hoy vamos con todo.',
    kicker: 'AHORA', autor: 'VAMOS CON TODO', gold: true, sub: 'NicoBJ_96 · 1-0 ANTE ALL BOYS' },
  { id: 'cierre', tipo: 'placa', min: 5.0, voz: 'Hoy, promoción ante La Mochila. Ida a las once, vuelta a las once y media. En vivo.' },
];
// Duración de cada escena: las jugadas, lo que dura la jugada; las placas, lo que dure la voz (más aire).
for (const e of ESCENAS) {
  e.vozDur = e.voz ? narrar(e.voz, DIR).dur : 0;
  e.dur = e.tipo === 'jugada' ? e.normal + e.lento * 2 : Math.max(e.min, e.vozDur + .9);
}
let t0 = 0; for (const e of ESCENAS) { e.desde = t0; t0 += e.dur; }
const total = t0;
const musica = await elegirMusica(ID);
const tema = infoTema(musica);
log(`Tema: ${tema.titulo} · ${total.toFixed(1)} s · ${ESCENAS.map(e => `${e.id} ${e.dur.toFixed(1)}`).join(' · ')}`);

// ── Capas (HTML, fondo transparente) ──
const FUENTES = '<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;700;800&family=Bebas+Neue&display=swap" rel="stylesheet">';
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const ESCUDO = b64(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png'));
const CSS = `html,body{margin:0;width:1080px;height:1920px;background:transparent;color:#f4f1ea;font-family:'Barlow Condensed'}
.k{position:absolute;left:0;right:0;text-align:center;font-weight:700;font-size:34px;letter-spacing:14px;color:#E6CF85}
.n{position:absolute;left:0;right:0;text-align:center;font-family:'Bebas Neue';font-size:132px;letter-spacing:6px;line-height:1}
.g{position:absolute;left:0;right:0;text-align:center;font-weight:800;font-size:120px;letter-spacing:2px;line-height:1}
.s{position:absolute;left:0;right:0;text-align:center;font-weight:500;font-size:38px;letter-spacing:8px;color:rgba(244,241,234,.62)}
.l{position:absolute;left:50%;width:90px;margin-left:-45px;height:3px;background:#E6CF85}
.e{position:absolute;left:50%;transform:translateX(-50%)}
.chip{position:absolute;width:450px;height:92px;display:flex;align-items:center;gap:16px;padding:0 22px;box-sizing:border-box;
  background:rgba(10,9,8,.72);border-left:5px solid #b4453c}
.chip.d{border-left-color:#8a8478}
.chip b{font-family:'Bebas Neue';font-weight:400;font-size:58px;letter-spacing:2px;color:#f4f1ea;min-width:92px}
.chip span{font-weight:600;font-size:27px;letter-spacing:1px;color:rgba(244,241,234,.78);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;
async function capas(escudoRival) {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const foto = async (html, f) => { await p.setContent(`<!doctype html><html><head><meta charset="utf-8">${FUENTES}<style>${CSS}</style></head><body>${html}</body></html>`, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: f, omitBackground: true }); return f; };
  const L = {};
  try {
    L.intro = await foto(`<div style="position:absolute;inset:0;background:#070605"></div>
      <img class="e" src="${ESCUDO}" style="top:560px;width:230px">
      <div class="n" style="top:850px;font-size:170px;color:#E6CF85">ESPACIO GAMER</div>
      <div class="s" style="top:1040px;color:#f4f1ea;letter-spacing:16px">LA TEMPORADA</div>`, path.join(DIR, 'c-intro.png'));
    for (const e of ESCENAS.filter(x => x.tipo === 'jugada')) L[e.id] = await foto(`
      <div class="k" style="top:380px">${e.kicker}</div><div class="l" style="top:440px"></div>
      <div class="${e.gold ? 'n' : 'g'}" style="top:1440px;${e.gold ? 'color:#E6CF85;font-size:140px' : ''}">${e.autor}</div>
      <div class="s" style="top:1596px">${e.sub}</div>`, path.join(DIR, `c-${e.id}.png`));
    L.rachaBase = await foto(`
      <div class="k" style="top:300px">DESPUÉS</div><div class="l" style="top:360px"></div>
      <div class="n" style="top:400px;font-size:330px;color:#E6CF85">13</div>
      <div class="n" style="top:700px;font-size:76px;letter-spacing:10px">PARTIDOS SIN GANAR</div>`, path.join(DIR, 'c-racha.png'));
    L.chips = [];
    for (const [i, [r, rival]] of RACHA.entries()) {
      const col = i % 2, fila = Math.floor(i / 2);
      const left = i === 12 ? 315 : 75 + col * 480, top = 850 + fila * 112;
      L.chips.push(await foto(`<div class="chip ${r[0] === r[2] ? 'd' : ''}" style="left:${left}px;top:${top}px"><b>${r}</b><span>${rival}</span></div>`, path.join(DIR, `c-chip-${i}.png`)));
    }
    L.tabla = await foto(`
      <div class="k" style="top:560px">TERMINAMOS</div><div class="l" style="top:620px"></div>
      <div class="n" style="top:680px;font-size:420px;color:#E6CF85">18°</div>
      <div class="s" style="top:1110px;color:#f4f1ea">DE 20 EQUIPOS</div>
      <div class="n" style="top:1220px;font-size:120px;letter-spacing:12px">PROMOCIÓN</div>`, path.join(DIR, 'c-tabla.png'));
    L.cierre = await foto(`<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,#1b1710 0%,#070605 62%)"></div>
      <div class="k" style="top:400px">HOY · PROMOCIÓN</div><div class="l" style="top:460px"></div>
      <img src="${ESCUDO}" style="position:absolute;left:170px;top:600px;width:280px;height:280px;object-fit:contain">
      <div class="n" style="top:690px;font-size:90px;color:rgba(244,241,234,.5)">VS</div>
      <img src="${escudoRival}" style="position:absolute;right:170px;top:600px;width:280px;height:280px;object-fit:contain">
      <div class="g" style="top:950px;font-size:96px">CSyD LA MOCHILA</div>
      <div class="n" style="top:1115px;font-size:90px;color:#E6CF85">IDA 23:00 · VUELTA 23:30</div>
      <div class="s" style="top:1270px;color:#f4f1ea;letter-spacing:16px">EN VIVO</div>`, path.join(DIR, 'c-cierre.png'));
  } finally { await b.close(); }
  return L;
}

const fotoPortada = path.join(DIR, 'foto-portada.jpg'), jpg = path.join(DIR, 'eg-promocion-portada.jpg');
if (!SOLO_LOTE) {
  // Escudo de La Mochila (CopáFácil, el mismo de torneos-datos.js)
  const urlEsc = (fs.readFileSync(path.join(ROOT, 'torneos-datos.js'), 'utf8').match(/'CSyD La Mochila':\s*'([^']+)'/) || [])[1];
  const escRival = path.join(DIR, 'escudo-la-mochila.png');
  if (!fs.existsSync(escRival)) await sharp(Buffer.from(await (await fetch(urlEsc)).arrayBuffer())).png().toFile(escRival);
  const L = await capas(b64(escRival));

  const VENT = { y: 528, w: 1080, h: 864 }, CROP = { w: 696, h: 556, y: 92 };
  const fadeV = d => `fade=in:st=0:d=0.25,fade=out:st=${(d - .3).toFixed(2)}:d=0.3`;
  const fondoDesenfocado = (noche, seg, d, f) => run(['-ss', String(seg), '-t', String(d + .1), '-i', vod(noche), '-vf',
    `crop=405:720:437:0,scale=1080:1920,boxblur=40:2,eq=brightness=-0.36:saturation=0.25,fps=${FPS}`, '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-t', String(d), f], 'fondo');
  const tramos = [];
  for (const e of ESCENAS) {
    const f = path.join(DIR, `t-${e.id}.mp4`);
    if (e.tipo === 'jugada') {
      const desde = e.gol - e.lento / 2 - e.normal, cx = e.lado === 'der' ? 1280 - CROP.w : 0;
      const filtro = [
        `[0:v]split[a][b]`,
        `[a]crop=${CROP.w}:${CROP.h}:${cx}:${CROP.y},scale=${VENT.w}:${VENT.h}:flags=lanczos,unsharp=5:5:0.6,eq=contrast=1.06:saturation=0.92[fg]`,
        `[b]crop=405:720:${e.lado === 'der' ? 875 : 0}:0,scale=1080:1920,boxblur=40:2,eq=brightness=-0.32:saturation=0.45[bg]`,
        `[bg][fg]overlay=0:${VENT.y}[m]`,
        `[m][1:v]overlay=0:0,split[p1][p2]`,
        `[p1]trim=0:${e.normal},setpts=PTS-STARTPTS,fps=${FPS}[n]`,
        `[p2]trim=${e.normal}:${e.normal + e.lento},setpts=2*(PTS-STARTPTS),fps=${FPS}[s]`,
        `[n][s]concat=n=2:v=1:a=0,format=yuv420p,${fadeV(e.dur)}[v]`,
      ].join(';');
      const guion = path.join(DIR, `t-${e.id}.filtro`); fs.writeFileSync(guion, filtro);
      run(['-ss', desde.toFixed(3), '-t', String(e.normal + e.lento + .1), '-i', vod(e.noche), '-loop', '1', '-t', String(e.normal + e.lento + .1), '-i', L[e.id],
        '-filter_complex_script', guion, '-map', '[v]', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-r', String(FPS), '-t', e.dur.toFixed(3), f], e.id);
      fs.rmSync(guion);
    } else if (e.id === 'racha') {
      const bg = path.join(DIR, 'bg-racha.mp4'); fondoDesenfocado(...e.fondo, e.dur, bg);
      // Las 13 fechas aparecen de a una mientras habla la voz
      const ins = ['-i', bg, '-loop', '1', '-i', L.rachaBase, ...L.chips.flatMap(c => ['-loop', '1', '-i', c])];
      const paso = 3.6 / RACHA.length; let cad = '[0:v][1:v]overlay=0:0[r0]';
      L.chips.forEach((_, i) => { cad += `;[r${i}][${i + 2}:v]overlay=0:0:enable='gte(t,${(1.6 + i * paso).toFixed(2)})'[r${i + 1}]`; });
      cad += `;[r${L.chips.length}]format=yuv420p,${fadeV(e.dur)}[v]`;
      const guion = path.join(DIR, 't-racha.filtro'); fs.writeFileSync(guion, cad);
      run([...ins, '-filter_complex_script', guion, '-map', '[v]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-r', String(FPS), '-t', e.dur.toFixed(3), f], 'racha');
      fs.rmSync(guion); fs.rmSync(bg);
    } else if (e.id === 'tabla') {
      const bg = path.join(DIR, 'bg-tabla.mp4'); fondoDesenfocado(...e.fondo, e.dur, bg);
      run(['-i', bg, '-loop', '1', '-i', L.tabla, '-filter_complex', `[1:v]scale=1188:2112,zoompan=z='1.06-0.06*on/${Math.round(e.dur * FPS)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=${FPS}[t];[0:v][t]overlay=0:0,format=yuv420p,${fadeV(e.dur)}[v]`,
        '-map', '[v]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-r', String(FPS), '-t', e.dur.toFixed(3), f], 'tabla');
      fs.rmSync(bg);
    } else {
      const zoom = e.id === 'intro' ? `1+0.035*on/${Math.round(e.dur * FPS)}` : `1.05-0.04*on/${Math.round(e.dur * FPS)}`;
      run(['-loop', '1', '-framerate', String(FPS), '-t', e.dur.toFixed(3), '-i', L[e.id], '-vf',
        `scale=1188:2112,zoompan=z='${zoom}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=${FPS},format=yuv420p,${e.id === 'cierre' ? 'fade=in:st=0:d=0.3' : fadeV(e.dur)}`,
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-r', String(FPS), f], e.id);
    }
    tramos.push(f);
    log(`escena ${e.id} lista`);
  }

  // ── Unión: grano, viñeta, música; después la voz encima (baja la música mientras habla) ──
  const lista = path.join(DIR, 'tramos.txt');
  fs.writeFileSync(lista, tramos.map(t => `file '${t.replace(/\\/g, '/')}'`).join('\n'));
  const base = path.join(DIR, 'base.mp4');
  run(['-f', 'concat', '-safe', '0', '-i', lista, '-i', musica,
    '-filter_complex', `[0:v]noise=alls=7:allf=t,vignette=PI/5[v];[1:a]atrim=0:${total.toFixed(2)},afade=in:st=0:d=0.8,afade=out:st=${(total - 1.8).toFixed(2)}:d=1.8[a]`,
    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', total.toFixed(2), base], 'unión');
  for (const t of [...tramos, lista]) fs.rmSync(t, { force: true });
  const pistas = narracion(ESCENAS.filter(e => e.voz).map(e => ({ en: e.desde + .2, texto: e.voz })), DIR);
  const conVoz = path.join(DIR, 'con-voz.mp4');
  agregarVoz(base, pistas, conVoz);

  // Portada: la tijera de Lautavester7
  const tij = ESCENAS.find(e => e.id === 'tijera');
  run(['-ss', (tij.gol - .2).toFixed(2), '-i', vod(tij.noche), '-frames:v', '1', '-vf', `crop=${CROP.w}:${CROP.h}:0:${CROP.y},scale=1080:-2`, '-q:v', '2', fotoPortada], 'foto portada');
  await portada({ imagen: fotoPortada, kicker: 'HOY · PROMOCIÓN', titulo: 'Vamos *con todo*', foco: '50% 50%' }, jpg);
  const conTapa = path.join(DIR, 'con-tapa.mp4');
  conPortada(conVoz, jpg, conTapa);
  run(['-i', conTapa, '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', final], 'compresión');
  for (const f of [base, conVoz, conTapa]) fs.rmSync(f, { force: true });
  log('Video: ' + final);
}
if (flag('--sin-lote')) process.exit(0);

// ── Lote (pedido por Juan: sale apenas se aprueba) ──
const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media', v = Date.now().toString(36);
const key = `social/viral/${path.basename(final)}`; await putFile(final, key);
const uVid = `${MEDIA}/${key}?v=${v}`;
const uPortada = await subirPortada(jpg, 'social/viral/eg-promocion-portada.jpg');
const PROTAS = ['Lautavester7', 'NicoBJ_96'];
const desc = `${Math.round(total)} s · pedido de Juan (01/12): promo de la promoción de hoy con la temporada de Espacio Gamer · arranque (tijera de Lautavester7 al 90+ ante SF Drysdale, goles de NicoBJ_96 y Lautavester7), 13 partidos sin ganar con los 13 resultados, 18° de 20, "ahora vamos con todo" (gol de NicoBJ_96 a All Boys) y cierre: CSyD La Mochila, ida 23:00 y vuelta 23:30, en vivo · voz de Elena · música: ${tema.titulo}.`;
const P = o => ({ decision: 'pendiente', protagonistas: PROTAS, descripcion: desc, musica: tema.titulo, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: final }, portada: { url: uPortada, local: jpg }, ...o });
const lote = {
  id: ID, tipo: 'viral', creado: new Date().toISOString(), publicarA: new Date().toISOString(),
  titulo: 'Promoción hoy · la temporada en Espacio Gamer y vamos con todo', piezas: [
    P({ id: 'ig-reel', red: 'instagram', formato: 'Reel · promoción', metodo: 'ig-reel',
      texto: `Arrancamos con la tijera de Lautavester7 y los goles de NicoBJ_96. Después vinieron 13 partidos sin ganar. Hoy, promoción.\n\nTop Secret juega con CSyD La Mochila en Espacio Gamer: ida a las 23:00 y vuelta a las 23:30, en vivo. Vamos con todo.\n\n#TopSecretFC #ProClubs #EAFC` }),
    P({ id: 'tiktok', red: 'tiktok', formato: 'Video · promoción', metodo: 'tiktok',
      texto: `De la tijera de Lautavester7 a 13 partidos sin ganar. Hoy Top Secret juega la promoción con CSyD La Mochila: 23:00 y 23:30, en vivo. Con NicoBJ_96 adelante, vamos con todo. #TopSecretFC #ProClubs #EAFC` }),
    P({ id: 'yt-short', red: 'youtube', formato: 'Short · promoción', metodo: 'youtube',
      titulo: 'Pro Clubs: nuestra temporada en Espacio Gamer y la promoción de hoy | Top Secret FC',
      texto: `La tijera de Lautavester7, los goles de NicoBJ_96, 13 partidos sin ganar y hoy la promoción con CSyD La Mochila: ida 23:00, vuelta 23:30, en vivo. #Shorts #ProClubs #EAFC` }),
    P({ id: 'x-video', red: 'x', formato: 'Video · promoción', metodo: 'x-video',
      texto: `De la tijera de Lautavester7 y los goles de NicoBJ_96 a 13 partidos sin ganar. Hoy Top Secret juega la promoción con CSyD La Mochila en Espacio Gamer: 23:00 y 23:30, en vivo. #TopSecretFC` }),
  ],
};
let avisos = 0;
for (const p of lote.piezas) for (const r of revisarPieza({ ...p, texto: `${p.texto}\n\n${creditoTexto(p.musica)}` }, lote)) { avisos++; log(`  aviso ${p.id}: ${r.msg}`); }
if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
await agregarLote(lote);
log('Lote cargado: ' + uVid);
process.exit(0);
