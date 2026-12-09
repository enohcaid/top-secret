// Edit de Guiidow (2026-12-08, pedido de Juan): 30 s vertical al ritmo de "Iron Sharpens Iron" con sus jugadas
// reales rehechas como transmisión de TV (cuadros clave ChatGPT + Canva) y festejos, sin ningún cuadro repetido. El video se arma en fuentes/redes/edit-guiidow/
// (generar.mjs + montar.mjs, local); acá solo portada + lote para aprobar.html.
//   node scripts/social/piezas/2026-12-08-edit-guiidow.mjs [--sin-lote]
import fs from 'fs';
import path from 'path';
import { ROOT } from '../../lib/env.mjs';
import { putFile } from '../../lib/r2.mjs';
import { creditoTexto } from '../../lib/musica.mjs';
import { portada, conPortada, subirPortada } from '../lib/portada.mjs';
import { agregarLote } from '../lib/aprobaciones.mjs';
import { revisarPieza } from '../../../revisar-textos.js';

const log = m => console.log(`[edit-guiidow] ${m}`);
const DIR = path.join(ROOT, 'fuentes/redes/edit-guiidow');
const crudo = path.join(DIR, 'salida/edit-guiidow.mp4');
if (!fs.existsSync(crudo)) throw new Error('falta el video: correr fuentes/redes/edit-guiidow/montar.mjs');
const jpg = path.join(DIR, 'salida/portada.jpg'), mp4 = path.join(DIR, 'salida/edit-guiidow-portada.mp4');
const TEMA = 'Iron Sharpens Iron';

await portada({ imagen: path.join(DIR, 'img/festejo-silencio.png'), kicker: 'Edit · Top Secret FC', titulo: '*Guiidow*', dato: '20', foco: '50% 25%' }, jpg);
conPortada(crudo, jpg, mp4);
if (process.argv.includes('--sin-lote')) { log('Listo (sin lote): ' + mp4); process.exit(0); }

const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media', v = Date.now().toString(36);
await putFile(mp4, 'social/viral/edit-guiidow.mp4');
const uVid = `${MEDIA}/social/viral/edit-guiidow.mp4?v=${v}`;
const uPortada = await subirPortada(jpg, 'social/viral/edit-guiidow-portada.jpg');
const desc = `30 s · formato edit, sin voz (va al ritmo del tema) · arranca en el corte silencioso de "${TEMA}" y los cortes explotan con el tema (beat a beat, 136 BPM) · sus jugadas REALES de los vivos rehechas como transmisión de TV, sin que se note el juego (cuadros clave con ChatGPT animados con Canva): la gambeta del 1-1 y el remate del 2-2 ante San Miguel eSports, 12/11, VPUG; el gol en la boca del arco ante Division Palermo, 11/11, VPN; y 6 festejos (ChatGPT + Canva, no rotulados como IA) · ningún cuadro repetido ni cámara lenta (pedido de Juan) · cierre con el logo dorado, GUIIDOW y "20 · TOP SECRET FC" · música: ${TEMA}.`;
const pieza = o => ({ decision: 'pendiente', protagonistas: ['Guiidow'], descripcion: desc, musica: TEMA, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: mp4 }, portada: { url: uPortada, local: jpg }, ...o });
const lote = {
  id: 'video-edit-guiidow-2026-12-08', tipo: 'viral', creado: new Date().toISOString(),
  titulo: 'Edit de Guiidow (reel, todas las redes)', piezas: [
    pieza({ id: 'ig-reel', red: 'instagram', formato: 'Reel · Edit de Guiidow', metodo: 'ig-reel',
      texto: `Guiidow, el 20 de Top Secret.

Sus goles ante San Miguel eSports por VPUG y ante Division Palermo por VPN, la gambeta del 1-1 y los festejos que vienen con eso.

¿Cuál te quedás?

#TopSecretFC #ProClubs #EAFC` }),
    pieza({ id: 'tiktok', red: 'tiktok', formato: 'Video · Edit de Guiidow', metodo: 'tiktok',
      texto: `Guiidow, el 20 de Top Secret: goles, gambeta y festejos al ritmo del tema. #TopSecretFC #ProClubs #EAFC` }),
    pieza({ id: 'yt-short', red: 'youtube', formato: 'Short · Edit de Guiidow', metodo: 'youtube',
      titulo: 'Guiidow, el 20 de Top Secret | Edit Pro Clubs',
      texto: `Edit de Guiidow: sus goles ante San Miguel eSports (VPUG) y Division Palermo (VPN), la gambeta del 1-1 y sus festejos. #Shorts #ProClubs #EAFC` }),
    pieza({ id: 'x-video', red: 'x', formato: 'Video · Edit de Guiidow', metodo: 'x-video',
      texto: `Guiidow, el 20. Goles en VPUG y VPN, la gambeta del 1-1 y los festejos. #TopSecretFC` }),
  ],
};
let avisos = 0;
for (const p of lote.piezas) {
  const final = { ...p, texto: `${p.texto}\n\n${creditoTexto(p.musica)}` };
  for (const r of revisarPieza(final, lote)) { avisos++; log(`  aviso ${p.id}: ${r.msg}`); }
}
if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
await agregarLote(lote);
log('Lote en aprobar.html: ' + lote.id + ' · ' + uVid);
process.exit(0);
