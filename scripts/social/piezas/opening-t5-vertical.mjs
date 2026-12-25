#!/usr/bin/env node
// Opening T5 en vertical para Instagram (Reel) y TikTok, sin rehacer el video (pedido de Juan, 2026-12-25):
// el 16:9 entero (las placas de nombre van pegadas al borde izquierdo, así que no se recorta) sobre el mismo video
// desenfocado, con título arriba y escudo + canción abajo. Portada propia con un cuadro del opening.
//   node scripts/social/piezas/opening-t5-vertical.mjs [--sin-lote | --solo-lote]   → render + lote PENDIENTE en aprobar.html
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import ffmpeg from 'ffmpeg-static';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';

const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [opening-vertical] ${m}`);
const DIR = path.join(ROOT, 'propuestas/opening-t5');
const VIDEO = path.join(DIR, 'opening-t5.mp4');
const MARCO_HTML = path.join(ROOT, 'scripts/social/plantillas/opening-vertical.html');
const marco = path.join(DIR, 'vertical-marco.png'), mudo = path.join(DIR, 'opening-t5-vertical-sin-portada.mp4');
const final = path.join(DIR, 'opening-t5-vertical.mp4');
if (!fs.existsSync(VIDEO)) throw new Error('falta ' + VIDEO);
const soloLote = process.argv.includes('--solo-lote');
const { portada, conPortada, subirPortada } = await import('../lib/portada.mjs');
const jpgPortada = path.join(DIR, 'vertical-portada.jpg');
if (soloLote && !fs.existsSync(final)) throw new Error('--solo-lote: falta ' + final);
if (!soloLote) {

// 1) marco transparente (título, escudo, canción)
{
  const b = await chromium.launch({ headless: true, args: ['--disable-gpu'] });
  try {
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    await p.goto('file:///' + MARCO_HTML.replace(/\\/g, '/'), { waitUntil: 'networkidle' });
    await p.evaluate(src => { document.getElementById('escudo').src = src; }, 'file:///' + path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png').replace(/\\/g, '/'));
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
    await p.waitForTimeout(300);
    await p.screenshot({ path: marco, omitBackground: true });
  } finally { await b.close(); }
}

// 2) video vertical: fondo = el mismo video desenfocado y oscurecido; adelante el 16:9 a lo ancho (1080x608)
log('render vertical (4 hilos, puede tardar unos minutos)…');
const fc = '[0:v]split[a][b];[a]scale=-2:1920,crop=1080:1920,scale=270:480,boxblur=8:2,scale=1080:1920,eq=brightness=-0.22:saturation=0.85[bg];'
  + '[b]scale=1080:608[fg];[bg][fg]overlay=0:656[v];[v][1:v]overlay=0:0,format=yuv420p[vo]';
let r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-i', VIDEO, '-i', marco, '-filter_complex', fc, '-map', '[vo]', '-map', '0:a',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-threads', '4', '-r', '30', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', mudo], { encoding: 'utf8' });
if (r.status !== 0) throw new Error('ffmpeg: ' + r.stderr.slice(-400));

// 3) portada propia: el capitán con el plantel al atardecer (cuadro del opening, 1:02)
const cuadro = path.join(DIR, 'vertical-cuadro.jpg');
r = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', '62', '-i', VIDEO, '-frames:v', '1', '-q:v', '2', cuadro]);
if (r.status !== 0) throw new Error('no salió el cuadro de la portada');
await portada({ imagen: cuadro, kicker: 'TOP SECRET FC · OPENING', titulo: 'Temporada 5:\n*los que se quedaron.*', foco: '42% 45%' }, path.join(DIR, 'vertical-portada.jpg'));
conPortada(mudo, jpgPortada, final);
fs.rmSync(mudo, { force: true });
log('Listo: ' + final);
}
if (process.argv.includes('--sin-lote')) process.exit(0);

// 4) lote PENDIENTE: Instagram (Reel) y TikTok; YouTube y Facebook ya tienen el 16:9 en el lote opening-t5
const { putFile } = await import('../../lib/r2.mjs');
const { agregarLote } = await import('../lib/aprobaciones.mjs');
const { revisarPieza } = await import('../../../revisar-textos.js');
const key = 'social/t5/opening-t5-vertical.mp4';
await putFile(final, key);
const uVid = `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/${key}?v=${Date.now().toString(36)}`;
const uPortada = await subirPortada(jpgPortada, 'social/t5/opening-t5-vertical-portada.jpg');
const desc = 'Opening de la Temporada 5 en vertical (3:01, 9:16) para Reel y TikTok: el mismo video 16:9 entero, sobre su versión desenfocada, con el título arriba y el escudo y la canción (Too Far In, Tacet Sin) abajo. No se rehízo nada. Portada propia: el capitán con el plantel al atardecer.';
const P = o => ({ decision: 'pendiente', protagonistas: [], descripcion: desc, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: final }, portada: { url: uPortada, local: jpgPortada }, ...o });
const lote = {
  id: 'opening-t5-vertical', tipo: 'viral', creado: new Date().toISOString(), titulo: 'Opening Temporada 5 en vertical (Reel y TikTok)',
  piezas: [
    P({ id: 'ig-reel', red: 'instagram', formato: 'Reel', metodo: 'ig-reel',
      texto: 'Una noche de lluvia se fueron once. Se quedaron siete, llegaron ocho y uno volvió a último momento.\n\nEl opening de la Temporada 5 de Top Secret FC: el plantel completo, uno por uno, con Too Far In de Tacet Sin. Mirá hasta la última nota.\n\n#TopSecretFC #ProClubs #Temporada5' }),
    P({ id: 'tiktok', red: 'tiktok', formato: 'Video', metodo: 'tiktok',
      texto: 'Se fueron once, se quedaron siete, llegaron ocho y uno volvió a último momento. Opening de la Temporada 5, mirá hasta la última nota. #TopSecretFC #ProClubs #Temporada5' }),
  ],
};
let avisos = 0;
for (const p of lote.piezas) for (const a of revisarPieza(p, lote)) { avisos++; log(`  aviso ${p.id}: ${a.msg}`); }
if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
await agregarLote(lote);
log('Lote cargado PENDIENTE de aprobación: ' + lote.id);
