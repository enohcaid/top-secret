#!/usr/bin/env node
// Videoclip "Too Far In" de Tacet Sin = opening de la Temporada 5 = presentación del plantel, para Instagram y TikTok.
// Juan (2027-01-02): "que se pueda girar la pantalla y aparezca en pantalla completa". El archivo es vertical (1080x1920):
// arranca derecho con "Girá el celular" y a los 2,5 s la imagen gira 90° y llena la pantalla. Así funciona en las dos apps
// sin depender de sus botones. Hasta el 2027-01-02 era el 16:9 chico sobre fondo desenfocado (1080x608).
//   1) node propuestas/opening-t5/montar-opening.mjs --social   → opening-t5-social.mp4 (placas lejos del texto de las apps)
//   2) node scripts/social/piezas/opening-t5-vertical.mjs [--sin-lote | --solo-lote | --cuadros 0.5,2.9]
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import ffmpeg from 'ffmpeg-static';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';
import { portada, subirPortada } from '../lib/portada.mjs';

const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [opening-vertical] ${m}`);
const FPS = 30, CORTE = 110;            // cuadros de la entrada; el giro termina en 3,45 s
const DIR = path.join(ROOT, 'propuestas/opening-t5');
const args = process.argv.slice(2), cuadros = args.includes('--cuadros') ? args[args.indexOf('--cuadros') + 1].split(',').map(Number) : null;
const VIDEO = path.join(DIR, 'opening-t5-social.mp4');
const final = path.join(DIR, 'opening-t5-vertical.mp4'), jpgPortada = path.join(DIR, 'vertical-portada.jpg');
const fuente = cuadros && !fs.existsSync(VIDEO) ? path.join(DIR, 'opening-t5.mp4') : VIDEO;
const ff = a => { const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...a], { encoding: 'utf8' }); if (r.status !== 0) throw new Error('ffmpeg: ' + r.stderr.slice(-600)); };

if (!args.includes('--solo-lote')) {
  if (!fs.existsSync(fuente)) throw new Error('falta ' + fuente);
  const tmp = path.join(DIR, 'tmp-vertical'); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp);
  // 1) entrada: cuadros del opening + textos + giro
  ff(['-i', fuente, '-frames:v', String(CORTE), '-q:v', '1', path.join(tmp, 'o%04d.jpg')]);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--disable-gpu'] });
  try {
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    await p.goto('file:///' + path.join(ROOT, 'scripts/social/plantillas/opening-vertical.html').replace(/\\/g, '/'), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    for (const n of cuadros ? cuadros.map(t => Math.round(t * FPS)) : Array.from({ length: CORTE }, (_, i) => i)) {
      const id = String(n + 1).padStart(4, '0');
      await p.evaluate(([t, u]) => window.pinta(t, u), [n / FPS, 'file:///' + path.join(tmp, `o${id}.jpg`).replace(/\\/g, '/')]);
      await p.screenshot({ path: path.join(tmp, `v${id}.png`) });
    }
  } finally { await b.close(); }
  if (cuadros) { log('cuadros en ' + tmp); process.exit(0); }

  // 2) portada: el capitán con el plantel al atardecer (65,5 s: antes se le cortaba el pelo)
  const cuadro = path.join(DIR, 'vertical-cuadro.jpg');
  ff(['-ss', '65.5', '-i', fuente, '-frames:v', '1', '-q:v', '2', cuadro]);
  await portada({ imagen: cuadro, kicker: 'TACET SIN · VIDEOCLIP OFICIAL', titulo: 'Too Far In:\n*opening Temporada 5.*', foco: '42% 45%' }, jpgPortada);

  // 3) todo en UNA compresión: portada (2 cuadros) + entrada + resto girado. La canción sale del mp3 original.
  log('render (4 hilos, unos minutos)…');
  const { FIN_TEMA } = await import('file:///' + path.join(DIR, 'montaje/edicion.mjs').replace(/\\/g, '/'));
  const rgb = 'scale=1080:1920:in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd,setsar=1,format=yuv420p', pre = 2 / FPS;
  ff(['-loop', '1', '-framerate', String(FPS), '-t', String(pre), '-i', jpgPortada, '-framerate', String(FPS), '-i', path.join(tmp, 'v%04d.png'), '-i', fuente, '-i', path.join(DIR, 'too-far-in.mp3'),
    '-filter_complex', `[0:v]${rgb}[a];[1:v]${rgb}[b];[2:v]trim=start_frame=${CORTE},setpts=PTS-STARTPTS,transpose=1,setsar=1,format=yuv420p[c];[a][b][c]concat=n=3:v=1:a=0[v];`
      + `[3:a]atrim=0:${FIN_TEMA},afade=t=out:st=${(FIN_TEMA - .4).toFixed(2)}:d=0.4,adelay=${Math.round(pre * 1000)}:all=1[s]`,
    '-map', '[v]', '-map', '[s]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-maxrate', '11M', '-bufsize', '22M', '-threads', '4', '-r', String(FPS),
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', final]);
  const mb = fs.statSync(final).size / 1048576;
  if (mb > 290) throw new Error(`pesa ${mb.toFixed(0)} MB: Instagram acepta hasta 300`);
  fs.rmSync(tmp, { recursive: true, force: true });
  log(`Listo: ${final} (${mb.toFixed(0)} MB)`);
}
if (args.includes('--sin-lote')) process.exit(0);

// 4) lote PENDIENTE: Instagram (Reel) y TikTok; YouTube y Facebook llevan el 16:9 (lote opening-t5)
const { putFile } = await import('../../lib/r2.mjs');
const { agregarLote } = await import('../lib/aprobaciones.mjs');
const { revisarPieza } = await import('../../../revisar-textos.js');
const key = 'social/t5/opening-t5-vertical.mp4';
const desc = 'Videoclip oficial de Too Far In (Tacet Sin), opening de la Temporada 5 y presentación del plantel (3:01). Arranca derecho con el aviso "Girá el celular" y a los 2,5 segundos la imagen gira y llena toda la pantalla. Las placas de los jugadores están corridas para que no las tape el texto de la app.';
const P = (o, uVid, uPortada) => ({ decision: 'pendiente', protagonistas: [], descripcion: desc, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: final }, portada: { url: uPortada, local: jpgPortada }, ...o });
const TEXTOS = [
  { id: 'ig-reel', red: 'instagram', formato: 'Reel', metodo: 'ig-reel',
    texto: 'Girá el celular: Too Far In, el videoclip del nuevo tema de Tacet Sin, es el opening de la Temporada 5 de Top Secret FC.\n\nTambién es la presentación del plantel, uno por uno. Una noche de lluvia se fueron once. Se quedaron siete, llegaron ocho y uno volvió a último momento.\n\nMiralo hasta la última nota y contanos qué presentación te gustó más.\n\n#TopSecretFC #ProClubs #TacetSin' },
  { id: 'tiktok', red: 'tiktok', formato: 'Video', metodo: 'tiktok',
    texto: 'Girá el celular: Too Far In, el videoclip del nuevo tema de Tacet Sin, es el opening de la Temporada 5 y presenta a los 16 del plantel. Mirá hasta la última nota. #TopSecretFC #ProClubs #TacetSin' },
];
const armar = (v, j) => ({ id: 'opening-t5-vertical', tipo: 'viral', creado: new Date().toISOString(), titulo: 'Too Far In: videoclip y opening Temporada 5, para girar el celular (Reel y TikTok)', piezas: TEXTOS.map(t => P(t, v, j)) });
const prueba = armar('', '');
let avisos = 0;
for (const p of prueba.piezas) for (const a of revisarPieza(p, prueba)) { avisos++; log(`  aviso ${p.id}: ${a.msg}`); }
if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
await putFile(final, key);
await agregarLote(armar(`https://top-secret-proxy.juan-c-m-1985.workers.dev/media/${key}?v=${Date.now().toString(36)}`, await subirPortada(jpgPortada, 'social/t5/opening-t5-vertical-portada.jpg')));
log('Lote cargado PENDIENTE de aprobación: opening-t5-vertical');
