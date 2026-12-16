#!/usr/bin/env node
// Historia de Instagram "Verano en Río: jugá y compartí" (Juan, 2026-12-16): invita a jugar y a compartir los momentos
// del juego arrobando a @fctopsecret. Tomas REALES (cuadros verticales de t5-verano-tomas.mjs), música de The Shorts
// con su tarjeta, y cierre con el arroba y el link dibujados (la API de historias no deja stickers).
//
//   node scripts/social/piezas/2026-12-16-verano-historia.mjs [--cuadros] [--sin-lote]
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';
import { putFile } from '../../lib/r2.mjs';
import { elegirMusica, infoTema } from '../../lib/musica.mjs';
import { video, archivo } from '../lib/render.mjs';
import { agregarLote } from '../lib/aprobaciones.mjs';
import { revisarPieza } from '../../../revisar-textos.js';

const DIR = path.join(ROOT, 'fuentes/redes/verano-historia'); fs.mkdirSync(DIR, { recursive: true });
const TOMAS = path.join(ROOT, 'fuentes/redes/t5-verano/tomas-v');
const flag = f => process.argv.includes(f);
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [verano-historia] ${m}`);
const cuadros = (dir, desde, n) => fs.readdirSync(path.join(TOMAS, dir)).filter(f => /^\d+\.jpg$/.test(f)).sort().slice(desde, desde + n).map(f => archivo(path.join(TOMAS, dir, f)));

const T = 2.5, CTA = 4 * T, FIN = CTA + 4.2;
const datos = {
  tomas: [
    { cuadros: cuadros('penales', 40, 80), en: 0, dur: T, z0: 1.04, z1: 1.14 },
    { cuadros: cuadros('travesano', 30, 80), en: T, dur: T, z0: 1.12, z1: 1.02 },
    { cuadros: cuadros('futvoley', 40, 80), en: 2 * T, dur: T, z0: 1.05, z1: 1.15 },
    { cuadros: cuadros('guardavidas', 50, 80), en: 3 * T, dur: T, z0: 1.12, z1: 1.04 },
  ],
  titulos: [
    { en: .2, dur: T - .35, k: 'Verano en Río', h: 'Ya se juega', y: 1360 },
    { en: T + .15, dur: T - .3, k: 'Récords y secretos', h: 'Rompé un récord', y: 430 },
    { en: 2 * T + .15, dur: 2 * T - .3, k: '¿Te salió algo épico?', h: 'Sacale captura', y: 430 },
  ],
  cta: { en: CTA, escudo: archivo(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png')), k: 'Compartilo en tu historia',
    h: 'y arrobanos', cuenta: '@fctopsecret', texto: 'Las mejores las compartimos en nuestras historias.', url: 'topsecret.ar/verano · gratis' },
  fin: FIN,
};

if (flag('--cuadros')) {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas/verano-historia.html')));
  await p.evaluate(d => pintar(d), datos); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
  const fila = [];
  for (const t of [1.2, 3.8, 6.4, 8.8, 11, 13.6]) { await p.evaluate(s => mostrar(0, s), t); await p.waitForTimeout(120); fila.push(await sharp(await p.locator('#lienzo').screenshot({ type: 'jpeg', quality: 86 })).resize(360, 640).toBuffer()); }
  await b.close();
  await sharp({ create: { width: 1080, height: 1280, channels: 3, background: '#000' } }).composite(fila.map((input, k) => ({ input, left: (k % 3) * 360, top: Math.floor(k / 3) * 640 }))).jpeg({ quality: 88 }).toFile(path.join(DIR, 'hoja.jpg'));
  log('Hoja en ' + path.join(DIR, 'hoja.jpg'));
  process.exit(0);
}

const musica = await elegirMusica('verano-historia-2026-12-16'), info = infoTema(musica);
const salida = path.join(DIR, 'verano-historia.mp4');
// --solo-lote: el video ya está renderizado, solo subir y cargar el lote.
if (!flag('--solo-lote') || !fs.existsSync(salida)) {
  log(`Render (${info.titulo})…`);
  await video('verano-historia.html', datos, salida, { escenas: [{ n: 0, dur: FIN }], musica, fps: 60, desenfoque: true });
  log('Video: ' + salida);
}
if (flag('--sin-lote')) process.exit(0);

await putFile(salida, 'social/verano/verano-historia-2026-12-16.mp4');
const url = `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/social/verano/verano-historia-2026-12-16.mp4?v=${Date.now().toString(36)}`;
const desc = `Historia de ${Math.round(FIN)} s: tomas reales de Verano (penales, travesaño, futvóley, guardavidas), invita a jugar y a compartir capturas arrobando a @fctopsecret. Promete que el club comparte las mejores: si se aprueba, hay que repostear las que lleguen. Suena ${info.titulo}.`;
const lote = {
  id: 'verano-historia-compartir', tipo: 'viral', creado: new Date().toISOString(), titulo: 'Verano: jugá y compartí (historia)', piezas: [
    { id: 'ig-historia', red: 'instagram', formato: 'Historia', metodo: 'ig-historia', decision: 'pendiente', descripcion: desc, musica: info.titulo,
      media: [{ tipo: 'video', url, vertical: true }], local: { video: salida }, texto: '' },
  ],
};
let avisos = 0;
for (const p of lote.piezas) for (const r of revisarPieza(p, lote)) { avisos++; log(`  aviso ${p.id}: ${r.msg}`); }
if (avisos) throw new Error(`${avisos} avisos del revisor.`);
await agregarLote(lote);
log('Lote cargado PENDIENTE: ' + lote.id);
