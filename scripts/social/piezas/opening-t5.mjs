#!/usr/bin/env node
// Opening T5 "Los que se quedaron" (Too Far In, Tacet Sin), 2026-12-24. Video musical de presentación del plantel:
// lo arma propuestas/opening-t5/montar-opening.mjs (clips de Canva + planos por código + placas con nombre, gamertag y número).
// Es musical: va sin voz en off. 16:9 y 3:09, así que va a YouTube y Facebook (no es un Reel).
//   node scripts/social/piezas/opening-t5.mjs   → sube el video y carga el lote PENDIENTE en aprobar.html
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import ffmpeg from 'ffmpeg-static';
import { ROOT } from '../../lib/env.mjs';

const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [opening] ${m}`);
const VIDEO = path.join(ROOT, 'propuestas/opening-t5/opening-t5.mp4');
if (!fs.existsSync(VIDEO)) throw new Error('falta ' + VIDEO + ' (correr montar-opening.mjs sin --proxy)');

const { putFile } = await import('../../lib/r2.mjs');
const { agregarLote } = await import('../lib/aprobaciones.mjs');
const { revisarPieza } = await import('../../../revisar-textos.js');

// miniatura: el cuadro de TEMPORADA 5 (plano 73), ya diseñado con el título
const miniatura = path.join(ROOT, 'propuestas/opening-t5/miniatura-opening.jpg');
const r = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', '156.4', '-i', VIDEO, '-frames:v', '1', '-vf', 'scale=1280:720', '-q:v', '2', miniatura]);
if (r.status !== 0) throw new Error('no salió la miniatura');

const k = 'social/t5/opening-t5.mp4';
const url = `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/${k}?v=${Date.now().toString(36)}`;
const desc = 'Opening de la Temporada 5 (3:01, 16:9, con Too Far In de Tacet Sin): la noche de las bajas, los 7 que se quedaron, los 8 que llegaron, el kit oficial y el primer gol. Presenta a los 16 con nombre, gamertag y número. En el final alguien misterioso llega a la sede sin que se le vea la cara y con la última nota se revela que es zPibu__. Todas las imágenes son de ChatGPT animadas. Musical, sin voz en off.';
const base = { decision: 'pendiente', protagonistas: [], descripcion: desc, media: [{ tipo: 'video', url }], local: { video: VIDEO }, miniatura, portada: { local: miniatura } };
const texto = `Una noche de lluvia se fueron once. Se quedaron siete, llegaron ocho y uno volvió a último momento.\n\nEste es el opening de la Temporada 5 de Top Secret FC: el plantel completo, uno por uno, con Too Far In de Tacet Sin. Mirá hasta la última nota.`;
// YouTube va en colaboración con el canal de Tacet Sin (Juan, 2027-01-02), que es solo en inglés: título en inglés y
// descripción en los dos idiomas. `manual`: publicar.mjs no la toca; se sube en privado, se invita, se acepta y recién
// ahí se hace pública (docs/conocimiento/reference_youtube_colaboracion.md).
const textoYT = `Too Far In, the new song by Tacet Sin, is the Season 5 opening of Top Secret FC, an EA FC Pro Clubs team from Argentina. One rainy night eleven players left. Seven stayed, eight arrived and one came back at the last moment. Watch until the last note.\n\nEn español: el videoclip del nuevo tema de Tacet Sin es el opening de la Temporada 5 de Top Secret FC y la presentación del plantel, uno por uno. Mirá hasta la última nota.\n\nTop Secret FC: https://topsecret.ar/\n\n#TacetSin #TopSecretFC #ProClubs`;
const lote = {
  id: 'opening-t5', tipo: 'viral', creado: new Date().toISOString(), titulo: 'Opening Temporada 5: Los que se quedaron',
  piezas: [
    { ...base, id: 'youtube', red: 'youtube', formato: 'Video (16:9)', metodo: 'youtube', manual: 'colaboración con Tacet Sin',
      titulo: 'Tacet Sin - Too Far In (Official Video) | Top Secret FC Season 5 Opening', texto: textoYT },
    { ...base, id: 'fb-video', red: 'facebook', formato: 'Video (16:9)', metodo: 'fb-video', texto: texto + '\n\n#TopSecretFC #ProClubs' },
  ],
};
// El título de YouTube lo eligió Juan sin "Pro Clubs" (va en la descripción): ese aviso no frena.
let avisos = 0;
for (const p of lote.piezas) for (const a of revisarPieza(p, lote).filter(a => !(p.manual && /sin "Pro Clubs"/.test(a.msg)))) { avisos++; log(`  aviso ${p.id}: ${a.msg}`); }
if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
await putFile(VIDEO, k);
log('video subido a R2: ' + k);
await agregarLote(lote);
log('Lote cargado PENDIENTE de aprobación: ' + lote.id);
