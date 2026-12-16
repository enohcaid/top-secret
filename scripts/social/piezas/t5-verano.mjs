#!/usr/bin/env node
// Tráiler "Temporada 5 · Verano en Río" (2026-12-16). Pedido de Juan: el lanzamiento de la T5 es en Verano; un video de
// TODA la sección (no de las novedades), sin nombrar ni mostrar cameos o easter eggs, sin la voz de Elena (voz masculina
// de tráiler con Gemini: t5-verano-voz.mjs), sin un tema de Tacet Sin (música original de ACE-Step, estilo verano-t5) y
// en dos formatos: YouTube (1920x1080) y redes (1080x1920). Tomas reales del juego: t5-verano-tomas.mjs.
// La música manda: los cortes caen en su grilla (128 BPM, drop en 30,03 s, silencio en 59,56 s, golpe en 60,5 s).
// Redes = la misma película más corta: se saltea un tramo del drop (41,28 → 52,53 s de la música).
// Antes del cierre, el modo secreto (pedido de Juan): terminar el viaje desbloquea la skin animé de topsecret.ar; se ve
// la página del plantel normal y, con un destello, la misma en animé.
//
//   node scripts/social/piezas/t5-verano.mjs <yt|story> --cuadros 5,30,61   → capturas (revisión)
//   node scripts/social/piezas/t5-verano.mjs <yt|story>                    → render de ese formato
//   node scripts/social/piezas/t5-verano.mjs lote                          → los dos ya renderizados: subir y cargar el lote PENDIENTE
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import ffmpeg from 'ffmpeg-static';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';
import { video, archivo } from '../lib/render.mjs';

const DIR = path.join(ROOT, 'fuentes/redes/t5-verano');
const MUSICA = path.join(ROOT, 'fuentes/beats/salida/verano-t5/0f1f47eb-9e39-4d8e-43f0-558219da78fe.mp3');
const VOZ = JSON.parse(fs.readFileSync(path.join(DIR, 'voz/voz-Algenib.json'), 'utf8'));
const URL = 'topsecret.ar/verano';
const ESCUDO = archivo(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png'));
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [t5] ${m}`);
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const MODO = process.argv[2];

// Grilla de la música
const B = 0.46875, D0 = 30.03, beat = k => +(D0 + k * B).toFixed(3);
const SALTO = { desde: beat(24), hasta: beat(48) };             // tramo que no va en redes (41,28 → 52,53)

// Plantel T5 (plantel-datos.js ROSTER_T5): gamertag tal cual, número y puesto
const PLANTEL = [
  ['Ivan_Cabj_La12', '12', 'Arquero'], ['rivarola90', '2', 'Defensor'], ['Cabers14', '5', 'Defensor'], ['Huber236', '11', 'Lateral'],
  ['Guiidow', '20', 'Lateral'], ['menardi__14', '4', 'Lateral'], ['Juan_Martinez4', '6', 'Mediocampista'], ['RS32-DaniStone', '8', 'Mediocampista'],
  ['Daniel Osvaldo9', '10', 'Mediocampista'], ['fedeavv9', '9', 'Delantero'], ['BlackPanther-CG', '7', 'Extremo'], ['gualichoo', '19', 'Extremo'],
].map(([gt, num, pos]) => ({ gt, num, pos, imgs: [1, 2, 3, 4].map(k => archivo(path.join(ROOT, 'Renders', gt, `AnimeSeq-${k}.png`))) }));

async function plan(fmt) {
  const V = fmt === 'story', ORI = V ? 'v' : 'h', TD = path.join(DIR, 'tomas-' + ORI);
  const meta = {};
  for (const id of fs.readdirSync(TD)) {
    const m = await sharp(path.join(TD, id, '0001.jpg')).metadata();
    meta[id] = { dir: archivo(path.join(TD, id)), n: fs.readdirSync(path.join(TD, id)).length, ancho: m.width, alto: m.height };
  }
  // encuadres por formato: en vertical el juego (pensado en horizontal) se acerca a la acción
  const ENC = V ? {
    intro: { fy: .45, z0: 1, z1: 1.06 }, playa: { fy: .3, z0: 1.55, z1: 1.7 }, orilla: { fy: .33, z0: 1.4, z1: 1.55 }, predio: { fy: .38, z0: 1.25, z1: 1.38 },
    jueguito: { fy: .5, z0: 1.05, z1: 1.15 }, futvoley: { fy: .44, z0: 1.7, z1: 1.8 }, guardavidas: { fx: .45, fy: .3, z0: 1.15, z1: 1.25 },
    desborde: { fx: .4, fy: .45, z0: 2.2, z1: 2.3 }, penales: { fy: .55, z0: 1.05, z1: 1.15 }, libre: { fy: .6, z0: 1.02, z1: 1.1 },
    travesano: { fy: .5, z0: 1.05, z1: 1.15 }, records: { fy: .4, z0: 1.35, z1: 1.45 },
    web: { fy: .3, z0: 1, z1: 1.05 }, webanime: { fy: .3, z0: 1.05, z1: 1.16 }, webanime2: { fy: .4, z0: 1.12, z1: 1.02 },
  } : {
    intro: { z0: 1, z1: 1.06 }, playa: { fy: .45, z0: 1.05, z1: 1.15 }, orilla: { z0: 1.05, z1: 1.15 }, predio: { fy: .55, z0: 1.05, z1: 1.12 },
    jueguito: { z0: 1, z1: 1.08 }, futvoley: { fy: .55, z0: 1.1, z1: 1.18 }, guardavidas: { z0: 1, z1: 1.08 }, desborde: { fy: .6, z0: 1.15, z1: 1.22 },
    penales: { fy: .55, z0: 1.05, z1: 1.12 }, libre: { fy: .55, z0: 1.02, z1: 1.08 }, travesano: { fy: .5, z0: 1.05, z1: 1.12 }, records: { fy: .45, z0: 1.25, z1: 1.32 },
    web: { fy: .3, z0: 1, z1: 1.05 }, webanime: { fy: .3, z0: 1.05, z1: 1.16 }, webanime2: { fy: .4, z0: 1.12, z1: 1.02 },
  };
  const T = (id, en, fin, desde = 1, o = {}) => ({ id, ...meta[id], fx: .5, fy: .5, z0: 1, z1: 1.1, ...ENC[id], desde, en, dur: fin - en, ...o });
  // tiempo de la música → tiempo del video (en redes se saltea un tramo)
  const tv = t => !V || t <= SALTO.desde ? t : t - (SALTO.hasta - SALTO.desde);

  const tomas = [
    T('intro', 1.22, 8.44, 1, { suave: true }),
    T('orilla', 11.25, 13.82, 40), T('predio', 13.82, 16.22, 70),
    T('jueguito', 16.22, 18.6, 30), T('futvoley', 18.6, 20.6, 70),
    T('libre', 20.6, 23.72, 1), T('records', 23.72, 27.46, 1), T('guardavidas', 27.46, 29.56, 40),
  ];
  // drop: cortes cada 2 tiempos
  const drop1 = V
    ? [['desborde', 40], ['penales', 50], ['travesano', 30], ['futvoley', 90], ['guardavidas', 100], ['libre', 45]]
    : [['desborde', 40], ['penales', 50], ['travesano', 30], ['futvoley', 90], ['guardavidas', 100], ['jueguito', 90], ['libre', 45], ['playa', 60], ['desborde', 120], ['penales', 120], ['orilla', 100], ['predio', 150]];
  drop1.forEach(([id, d], i) => tomas.push(T(id, beat(2 * i), beat(2 * i + 2), d, i ? {} : { suave: true })));
  // después del plantel, hasta el silencio: el modo secreto (la web del club normal → destello → en animé)
  tomas.push(T('web', beat(48), beat(52), 1), T('webanime', beat(52), beat(57), 1, { destello: true }), T('webanime2', beat(57), 59.56, 1));

  const plantel = [
    { en: 8.44, dur: 6 * B, jugadores: PLANTEL.slice(0, 6) },
    V ? { en: beat(12), dur: 12 * B, jugadores: PLANTEL } : { en: beat(24), dur: 24 * B, jugadores: PLANTEL },
  ];
  // en el adelanto de la intro, otros 6 del medio y adelante: que no se repitan arriba
  plantel[0].jugadores = [PLANTEL[0], PLANTEL[6], PLANTEL[9], PLANTEL[2], PLANTEL[10], PLANTEL[4]];
  plantel[0].dur = 11.25 - 8.44;

  const voz = [['v1', 2.0], ['v2', 4.4], ['v3', 8.6], ['v4', 16.5], ['v5', 20.7], ['v6', 23.95], ['v10', 52.62], ['v11', 54.7, 1.1], ['v7', 60.75], ['v8', 63.9], ['v9', 66.5]]
    .map(([id, en, tempo]) => ({ ...VOZ[id], en: tv(en), tempo }));
  const titulos = [
    { en: 16.3, dur: 4.2, k: 'De día', h: 'La arena', franjas: true },
    { en: 20.6, dur: 3.0, k: 'De noche', h: 'El predio', franjas: true },
    { en: 23.85, dur: 2.6, k: 'Seis juegos', h: 'Récords para romper', franjas: true },
    { en: 26.5, dur: 2.9, k: 'Y en cada rincón', h: 'Secretos', franjas: true },
    { en: 56.85, dur: 2.6, k: 'Terminá el viaje', h: 'Modo secreto', franjas: true },
  ].map(x => ({ ...x, en: tv(x.en) }));
  const fin = tv(71.6);
  const datos = {
    tomas: tomas.map(x => ({ ...x, en: tv(x.en) })),
    titulos, plantel: plantel.map(p => ({ ...p, en: tv(p.en) })),
    negros: [{ en: 29.56, dur: 30.03 - 29.56 }, { en: tv(59.56), dur: 60.5 - 59.56 }],
    t5: { en: tv(60.5), dur: 66.2 - 60.5, titulo: tv(60.6), sub: tv(63.85), escudo: ESCUDO },
    cta: { en: tv(66.2), url: URL, escudo: ESCUDO },
    golpes: [1.22, 16.22, 23.72, 27.46, ...Array.from({ length: 30 }, (_, k) => beat(2 * k)).filter(t => t < 59.3 && (!V || t <= SALTO.desde || t >= SALTO.hasta)), 60.5, 68.94].map(tv),
    fin,
  };
  return { datos, voz, fin, V };
}

// Música del formato: entera (yt) o con el salto (story), con fundido final
function pistaMusica(V, fin, salida) {
  const f = V
    ? `[0:a]atrim=0:${SALTO.desde},asetpts=PTS-STARTPTS[a];[0:a]atrim=${SALTO.hasta},asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.04:c1=tri:c2=tri,atrim=0:${fin},afade=t=out:st=${(fin - 1.6).toFixed(2)}:d=1.6[m]`
    : `[0:a]atrim=0:${fin},afade=t=out:st=${(fin - 1.6).toFixed(2)}:d=1.6[m]`;
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-i', MUSICA, '-filter_complex', f, '-map', '[m]', '-ar', '48000', salida], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('música: ' + r.stderr);
  return salida;
}
// Mezcla: música fuerte (es un tráiler) que baja sola cuando habla la voz
function mezclar(mudo, musica, voz, salida) {
  const args = ['-hide_banner', '-loglevel', 'error', '-y', '-i', mudo, '-i', musica];
  voz.forEach(v => args.push('-i', v.archivo));
  const vs = voz.map((v, i) => `[${i + 2}:a]aresample=48000,${v.tempo ? `atempo=${v.tempo},` : ''}loudnorm=I=-14:TP=-1.5:LRA=7,adelay=${Math.round(v.en * 1000)}:all=1[v${i}]`);
  const f = [...vs, `${voz.map((_, i) => `[v${i}]`).join('')}amix=inputs=${voz.length}:normalize=0,apad,asplit=2[vz1][vz2]`,
    `[1:a]volume=0.62[mu]`, `[mu][vz1]sidechaincompress=threshold=0.025:ratio=6:attack=20:release=500[mud]`,
    `[mud][vz2]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]`];
  args.push('-filter_complex', f.join(';'), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', salida);
  const r = spawnSync(ffmpeg, args, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('mezcla: ' + r.stderr.slice(-600));
  return salida;
}

if (MODO === 'yt' || MODO === 'story') {
  const { datos, voz, fin, V } = await plan(MODO);
  log(`${MODO}: ${fin.toFixed(1)} s · ${datos.tomas.length} tomas`);
  const cuadros = arg('--cuadros');
  if (cuadros) {
    const b = await chromium.launch(); const p = await b.newPage({ viewport: V ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } });
    await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas/t5-verano.html'))); await p.evaluate(([d, f]) => pintar(d, f), [datos, MODO]); await p.waitForTimeout(600);
    for (const s of cuadros.split(',').map(Number)) {
      await p.evaluate(t => mostrar(0, t), s); await p.waitForTimeout(80);
      if (process.env.DBG) console.log(s, await p.evaluate(() => [...document.querySelectorAll('.toma')].filter(e => e.style.visibility === 'visible').map(e => e.id + ' ' + e.firstChild.style.transform + ' nat ' + e.firstChild.naturalWidth).join(' | ') + ' || t5:' + getComputedStyle(document.querySelector('#t5')).visibility + ' cta:' + getComputedStyle(document.querySelector('#cta')).visibility + ' plantel:' + getComputedStyle(document.querySelector('#plantel')).visibility + ' mundo:' + document.querySelector('#mundo').style.transform));
      await p.locator('#lienzo').screenshot({ path: path.join(DIR, `cuadro-${MODO}-${String(s).replace('.', '_')}.jpg`), type: 'jpeg', quality: 85 });
    }
    await b.close(); log('capturas en ' + DIR); process.exit(0);
  }
  const mudo = path.join(DIR, `${MODO}-mudo.mp4`), mus = path.join(DIR, `${MODO}-musica.wav`), final = path.join(DIR, `t5-verano-${MODO}.mp4`);
  await video('t5-verano.html', datos, mudo, { escenas: [{ n: 0, dur: fin }], fps: 60, desenfoque: true, formato: MODO });
  pistaMusica(V, fin, mus);
  mezclar(mudo, mus, voz, final);
  for (const f of [mudo, mus]) fs.rmSync(f, { force: true });
  log('Listo: ' + final);
  process.exit(0);
}

if (MODO === 'lote') {
  const { putFile } = await import('../../lib/r2.mjs');
  const { agregarLote } = await import('../lib/aprobaciones.mjs');
  const { revisarPieza } = await import('../../../revisar-textos.js');
  const { portada, conPortada, subirPortada } = await import('../lib/portada.mjs');
  const vV = path.join(DIR, 't5-verano-story.mp4'), vH = path.join(DIR, 't5-verano-yt.mp4');
  // Portada (redes): el plantel en el avión, rumbo a Río. Miniatura (YouTube): el título de la temporada.
  const fondo = path.join(DIR, 'fondo-portada.jpg');
  await sharp(path.join(DIR, 'tomas-v/intro/0150.jpg')).resize(1080, 1920, { fit: 'cover' }).jpeg({ quality: 92 }).toFile(fondo);
  const jpgPortada = await portada({ imagen: fondo, kicker: 'TOP SECRET FC · TEMPORADA 5', titulo: 'Nos vamos\n*a Río.*', foco: '50% 45%' }, path.join(DIR, 'portada.jpg'));
  const vVp = path.join(DIR, 't5-verano-story-portada.mp4'); conPortada(vV, jpgPortada, vVp);
  const miniatura = path.join(DIR, 'miniatura-yt.jpg');
  const { datos } = await plan('yt');
  {
    const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas/t5-verano.html'))); await p.evaluate(([d, f]) => pintar(d, f), [datos, 'yt']); await p.waitForTimeout(600);
    await p.evaluate(t => mostrar(0, t), 65.4); await p.waitForTimeout(100);
    await p.locator('#lienzo').screenshot({ path: miniatura, type: 'jpeg', quality: 92 }); await b.close();
  }
  const kV = 'social/t5/t5-verano-redes.mp4', kH = 'social/t5/t5-verano-youtube.mp4';
  await putFile(vVp, kV); await putFile(vH, kH);
  const v = Date.now().toString(36), M = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/';
  const uV = `${M}${kV}?v=${v}`, uH = `${M}${kH}?v=${v}`;
  const uPortada = await subirPortada(jpgPortada, 'social/t5/t5-verano-portada.jpg');
  const link = `https://${URL}/`;
  const desc = 'Tráiler del lanzamiento de la Temporada 5 en Verano en Río: tomas reales del juego, voz masculina de tráiler y música original (sin Tacet Sin). Cierra con el modo secreto de la web (skin animé al terminar el viaje). Redes 9:16 (~60 s) y YouTube 16:9 (~72 s).';
  const base = { decision: 'pendiente', protagonistas: [], descripcion: desc };
  const PV = o => ({ ...base, media: [{ tipo: 'video', url: uV, vertical: true }], local: { video: vVp }, portada: { url: uPortada, local: jpgPortada }, ...o });
  const lote = {
    id: 't5-verano-lanzamiento', tipo: 'viral', creado: new Date().toISOString(),
    titulo: 'Temporada 5: Verano en Río', piezas: [
      PV({ id: 'ig-reel', red: 'instagram', formato: 'Reel', metodo: 'ig-reel',
        texto: `Arranca la Temporada 5 y el plantel se va a Río.\n\nUn plantel nuevo, una playa entera y un predio que no duerme. De día se juega en la arena, de noche se entrena. Récords para romper, secretos por descubrir y, si llegás al final, un modo secreto para ver la web del club.\n\nJugalo gratis: ${URL} (link en la bio)\n\n#TopSecretFC #ProClubs #Temporada5` }),
      PV({ id: 'fb-video', red: 'facebook', formato: 'Reel / video', metodo: 'fb-video',
        texto: `Arranca la Temporada 5 y el plantel se va a Río.\n\nUn plantel nuevo, una playa entera y un predio que no duerme. De día se juega en la arena, de noche se entrena. Récords para romper, secretos por descubrir y, si llegás al final, un modo secreto para ver la web del club.\n\nJugalo gratis: ${link}` }),
      PV({ id: 'tiktok', red: 'tiktok', formato: 'Video', metodo: 'tiktok',
        texto: `Temporada 5: el plantel se va a Río. Playa, predio, seis juegos con récord y un modo secreto de la web si llegás al final. Gratis en ${URL} #TopSecretFC #ProClubs #Temporada5` }),
      PV({ id: 'x', red: 'x', formato: 'Post con video', metodo: 'x-video',
        texto: `Arranca la Temporada 5 y el plantel se va a Río. Playa, predio, récords y un modo secreto de la web si llegás al final. Jugalo gratis: ${link} #TopSecretFC` }),
      { ...base, id: 'youtube', red: 'youtube', formato: 'Video (16:9)', metodo: 'youtube', titulo: 'Temporada 5: Verano en Río | Tráiler oficial · Top Secret FC Pro Clubs',
        media: [{ tipo: 'video', url: uH }], local: { video: vH }, miniatura, portada: { local: miniatura },
        texto: `Arranca la Temporada 5 de Top Secret FC y el plantel se va a Río.\n\nUn plantel nuevo, una playa entera y un predio que no duerme. De día se juega en la arena, de noche se entrena: jueguito, futvóley, guardavidas, desborde, penales, tiros libres y travesaño, con pizarra de récords compartida. Y en cada rincón, secretos por descubrir. Si llegás al final del viaje, desbloqueás un modo secreto para ver la web del club.\n\nJugalo gratis, en el celu o en la compu: ${link}\n\n#TopSecretFC #ProClubs #EAFC` },
    ],
  };
  let avisos = 0;
  for (const p of lote.piezas) for (const r of revisarPieza(p, lote)) { avisos++; log(`  aviso ${p.id}: ${r.msg}`); }
  if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
  await agregarLote(lote);
  log('Lote cargado PENDIENTE de aprobación: ' + lote.id);
  process.exit(0);
}
console.log('Uso: t5-verano.mjs <yt|story|lote> [--cuadros 1,2,3]');
