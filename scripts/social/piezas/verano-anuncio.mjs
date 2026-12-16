#!/usr/bin/env node
// Anuncio de Verano en Río, día 3 (2026-12-16, pedido de Juan: "armá un gran video de anuncio de todo esto para nuestras
// redes y dejalo en aprobar"). Tomas reales del juego (verano-tomas.mjs) + plantillas/verano-anuncio.html, voz del club,
// un tema de The Shorts y portada propia (sin Messi ni Cristiano). Se carga en aprobar.html PENDIENTE (Juan aprueba la
// pieza terminada antes de que salga).
//
//   node scripts/social/piezas/verano-anuncio.mjs --cuadros 1,5,9   → capturas de esos segundos (revisión)
//   node scripts/social/piezas/verano-anuncio.mjs --sin-lote        → render completo, sin cargar el lote
//   node scripts/social/piezas/verano-anuncio.mjs --solo-lote       → video ya revisado: solo subir y cargar el lote
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';
import { video, archivo } from '../lib/render.mjs';
import { narracion, agregarVoz } from '../lib/voz.mjs';
import { elegirMusica } from '../../lib/musica.mjs';

const DIR = path.join(ROOT, 'fuentes/redes/verano-dia3');
const TOMAS = path.join(DIR, 'tomas');
const URL = 'topsecret.ar/verano';
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [verano] ${m}`);

// Frases de la voz (Elena). nicovillalba se dice "Nico Villalba"; en pantalla va el gamertag tal cual.
const FRASES = [
  'Verano en Río tiene día tres.',
  'En Copacabana te esperan Nico Villalba y su equipo, Can You With Us.',
  'Y Cocoymona, el arquero de Argendioses.',
  'Gambeteale la defensa y metele penales al mejor arquero del momento.',
  'De noche, en el predio, aparecen visitas que no te esperás.',
  'Dieciséis secretos. Y si te trabás, ahora hay pistas.',
  'Seis juegos con pizarra de récords. ¿Quién queda arriba?',
  'Jugalo gratis en topsecret punto ar, barra verano.',
];
const GAP = 0.3;
let t = 0.45;
const pistas = narracion(FRASES.map(texto => { const f = { en: t, texto }; t += 0.01; return f; }), path.join(DIR, 'voz'))
  .reduce((acc, p, i) => {
    // cada frase arranca GAP después de la anterior
    const en = i ? acc[i - 1].en + acc[i - 1].dur + GAP : p.en;
    acc.push({ ...p, palabras: p.palabras.map(w => ({ ...w, t: w.t - p.en + en })), en }); return acc;
  }, []);
const inicio = i => i ? pistas[i].en - 0.12 : 0;
const finFrase = i => i + 1 < pistas.length ? inicio(i + 1) : pistas[i].en + pistas[i].dur;
const FIN = pistas.at(-1).en + pistas.at(-1).dur + 2.2;

// Tomas: cuántos cuadros hay y de qué tamaño
const info = id => { const d = path.join(TOMAS, id); const n = fs.readdirSync(d).filter(f => f.endsWith('.jpg')).length; return { dir: archivo(d), n }; };
const meta = {};
for (const id of fs.readdirSync(TOMAS)) { const m = await sharp(path.join(TOMAS, id, '0001.jpg')).metadata(); meta[id] = { ...info(id), ancho: m.width, alto: m.height }; }
const T = (id, o) => ({ id, ...meta[id], desde: 1, fx: .5, fy: .5, z0: 1, z1: 1.1, ...o });

// Reparto: frase → tomas (con su peso en el tiempo de la frase)
const PLAN = [
  [T('playa', { desde: 20, z0: 1, z1: 1.12, fy: .55 })],
  [T('nico', { desde: 30, fx: .3, fy: .72, z0: 1.3, z1: 1.42 })],
  [T('coco', { desde: 30, fx: .3, fy: .72, z0: 1.3, z1: 1.42 })],
  [T('desborde', { desde: 40, fx: .33, fy: .55, z0: 1, z1: 1.06, peso: 1.1 }), T('penales', { desde: 100, fy: .45, z0: 1.08, z1: 1.18 })],
  [T('predio', { desde: 1, z0: 1, z1: 1.08, peso: 1.4 }), T('visitas', { desde: 28, fx: .42, fy: .28, z0: 1.28, z1: 1.36 }), T('siete', { desde: 28, fx: .35, fy: .3, z0: 1.28, z1: 1.36 })],
  [T('pistas', { desde: 35, fx: .5, fy: .85, z0: 1.3, z1: 1.4 })],
  [T('travesano', { desde: 15, fy: .4, z0: 1.3, z1: 1.45 }), T('records', { desde: 1, fx: .5, fy: .42, z0: 1.55, z1: 1.65, peso: 1.2 })],
  [T('playa', { desde: 120, z0: 1.15, z1: 1.3, fy: .5 })],
];
const tomas = [];
PLAN.forEach((lista, i) => {
  const a = inicio(i), b = i === PLAN.length - 1 ? FIN : finFrase(i), total = lista.reduce((s, x) => s + (x.peso || 1), 0);
  let en = a;
  for (const x of lista) { const dur = (b - a) * (x.peso || 1) / total; tomas.push({ ...x, en, dur, vel: Math.min(1, (x.n - x.desde) / 30 / dur) >= 1 ? 1 : (x.n - x.desde) / 30 / dur }); en += dur; }
});
const titulos = [
  { i: 0, k: 'Top Secret FC · el juego', h: 'Verano en Río', sub: '<b>Día 3</b> · nuevo', lugar: 'abajo' },
  { i: 1, k: 'De visita', h: 'nicovillalba', sub: 'y su equipo, <b>Can You With Us</b>' },
  { i: 2, k: 'De visita', h: 'Cocoymona', sub: 'el arquero de <b>Argendioses</b>' },
  { i: 3, k: 'Día 3', h: 'Gambeteá y pateá', sub: 'Desborde contra <b>Can You With Us</b> · penales contra <b>Cocoymona</b>', dur: 0.55 },
  { i: 4, k: 'Noche 3 · el predio', h: 'Visitas inesperadas', dur: 0.42 },
  { i: 5, k: 'Mochila', h: '16 secretos', sub: 'y <b>Pistas</b> si te trabás', lugar: 'medio' },
  { i: 6, k: 'Competencia', h: '6 juegos con récord', sub: 'Jueguito · travesaño · desborde · pase · guardavidas · memoria', dur: 0.43 },
].map(x => { const a = inicio(x.i), b = finFrase(x.i); return { ...x, en: a + 0.1, dur: (b - a) * (x.dur || 1) - 0.1 }; });
const datos = { tomas, titulos, cierre: { en: inicio(7) + 0.1, escudo: archivo(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png')), url: URL }, fin: FIN };
log(`dura ${FIN.toFixed(1)} s · ${tomas.length} tomas`);

const PLANT = path.join(ROOT, 'scripts/social/plantillas/verano-anuncio.html');
const cuadros = arg('--cuadros');
if (cuadros) {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(archivo(PLANT)); await p.evaluate(d => pintar(d), datos); await p.waitForTimeout(500);
  for (const s of cuadros.split(',').map(Number)) {
    await p.evaluate(t => mostrar(0, t), s); await p.waitForTimeout(100);
    await p.locator('#lienzo').screenshot({ path: path.join(DIR, `cuadro-${String(s).replace('.', '_')}.jpg`), type: 'jpeg', quality: 85 });
  }
  await b.close(); log(`capturas en ${DIR}`); process.exit(0);
}

const musica = await elegirMusica('verano-anuncio-dia3');
const mudo = path.join(DIR, 'sin-voz.mp4'), conVoz = path.join(DIR, 'con-voz.mp4'), final = path.join(DIR, 'verano-anuncio.mp4');
const soloLote = process.argv.includes('--solo-lote') && fs.existsSync(final);

// Portada: la playa del día 3 con nicovillalba (sin el diálogo de abajo), título encima. Sin Messi ni Cristiano.
const { portada, conPortada, subirPortada } = await import('../lib/portada.mjs');
const fondo = path.join(DIR, 'fondo-portada.jpg');
if (!soloLote) await sharp(path.join(TOMAS, 'nico', '0110.jpg')).extract({ left: 0, top: 0, width: 1080, height: 1380 }).resize(1080, 1920, { fit: 'cover', position: 'left' }).jpeg({ quality: 92 }).toFile(fondo);
const jpgPortada = await portada({ imagen: fondo, kicker: 'TOP SECRET FC · EL JUEGO', titulo: 'Verano en Río:\n*llegó el día 3.*', foco: '30% 40%' }, path.join(DIR, 'portada.jpg'));

if (!soloLote) {
  log(`Render (${FIN.toFixed(1)} s)…`);
  await video('verano-anuncio.html', datos, mudo, { escenas: [{ n: 0, dur: FIN }], musica, fps: 60, desenfoque: true });
  agregarVoz(mudo, pistas, conVoz);
  conPortada(conVoz, jpgPortada, final);
  for (const f of [mudo, conVoz]) fs.rmSync(f, { force: true });
  log('Listo: ' + final);
}
if (process.argv.includes('--sin-lote')) process.exit(0);

// ── Lote PENDIENTE de aprobación: una publicación por red (regla 2026-10-23) ──
const { putFile } = await import('../../lib/r2.mjs');
const { agregarLote } = await import('../lib/aprobaciones.mjs');
const { infoTema, creditoTexto } = await import('../../lib/musica.mjs');
const { revisarPieza } = await import('../../../revisar-textos.js');
const tema = infoTema(musica).titulo;
const key = 'social/verano/verano-anuncio-dia3.mp4';
await putFile(final, key);
const uVid = `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/${key}?v=${Date.now().toString(36)}`;
const uPortada = await subirPortada(jpgPortada, 'social/verano/verano-anuncio-dia3-portada.jpg');
const link = `https://${URL}/`;
const desc = `${Math.round(FIN)} s · voz del club + ${tema} · tomas reales del juego: día 3 con nicovillalba y Cocoymona, desborde y penales, el predio de noche, secretos y pistas, pizarra de récords y el link.`;
const P = o => ({ decision: 'pendiente', protagonistas: [], descripcion: desc, musica: tema, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: final }, portada: { url: uPortada, local: jpgPortada }, ...o });
const lote = {
  id: 'verano-anuncio-dia3', tipo: 'viral', creado: new Date().toISOString(),
  titulo: 'Verano en Río: llegó el día 3', piezas: [
    P({ id: 'ig-reel', red: 'instagram', formato: 'Reel', metodo: 'ig-reel',
      texto: `Verano en Río tiene día 3. En Copacabana te esperan nicovillalba con Can You With Us y Cocoymona, el arquero de Argendioses.\n\nDe noche, en el predio, aparecen visitas. 16 secretos, pistas y seis juegos con récord.\n\nGratis en ${URL} (link en la bio).\n\n#TopSecretFC #ProClubs #VeranoEnRio` }),
    P({ id: 'fb-video', red: 'facebook', formato: 'Reel / video', metodo: 'fb-video',
      texto: `Verano en Río tiene día 3. En Copacabana te esperan nicovillalba con Can You With Us y Cocoymona, el arquero de Argendioses.\n\nDe noche, en el predio, aparecen visitas. Hay 16 secretos, pistas si te trabás y seis juegos con pizarra de récords.\n\nJugalo gratis: ${link}` }),
    P({ id: 'tiktok', red: 'tiktok', formato: 'Video', metodo: 'tiktok',
      texto: `Verano en Río tiene día 3: nicovillalba, Cocoymona, visitas en el predio y seis juegos con récord. Gratis en ${URL} #TopSecretFC #ProClubs #VeranoEnRio` }),
    P({ id: 'yt-short', red: 'youtube', formato: 'Short', metodo: 'youtube', titulo: 'Verano en Río: llegó el día 3 | Top Secret FC Pro Clubs',
      texto: `En Copacabana te esperan nicovillalba con Can You With Us y Cocoymona, el arquero de Argendioses. De noche, en el predio, aparecen visitas. 16 secretos, pistas y seis juegos con pizarra de récords.\n\nJugalo gratis: ${link}\n\n#Shorts #TopSecretFC #VeranoEnRio` }),
    P({ id: 'x', red: 'x', formato: 'Post con video', metodo: 'x-video',
      texto: `Verano en Río tiene día 3: nicovillalba, Cocoymona, visitas en el predio, 16 secretos y seis juegos con récord. Gratis: ${link} #TopSecretFC` }),
  ],
};
let avisos = 0;
for (const p of lote.piezas) {
  const conCredito = p.musica && p.texto ? { ...p, texto: `${p.texto}\n\n${creditoTexto(p.musica)}` } : p;
  for (const r of revisarPieza(conCredito, lote)) { avisos++; log(`  aviso ${p.id}: ${r.msg}`); }
}
if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
await agregarLote(lote);
log('Lote cargado PENDIENTE de aprobación: ' + lote.id + ' · ' + uVid);
process.exit(0);
