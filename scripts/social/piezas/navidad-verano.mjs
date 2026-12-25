#!/usr/bin/env node
// Navidad + los dos juegos nuevos de Verano en Río (surf y jetski), 2026-12-25. Pedido de Juan: "armá un video para redes,
// ponelo en aprobar, que desee feliz navidad y promocione verano y los nuevos juegos internos (los 2 que están aplicados)".
// Tomas reales: Verano (fuentes/redes/verano-dia3/tomas) + surf y jetski (navidad-verano-tomas.mjs, horizontales, van en
// banda). Lo navideño va en títulos y voz (nada de imágenes hechas por código). Voz del club + un tema de The Shorts.
//
//   node scripts/social/piezas/navidad-verano.mjs --cuadros 1,5,9   → capturas de esos segundos (revisión)
//   node scripts/social/piezas/navidad-verano.mjs --sin-lote        → render completo, sin cargar el lote
//   node scripts/social/piezas/navidad-verano.mjs --solo-lote       → video ya revisado: solo subir y cargar el lote
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';
import { video, archivo } from '../lib/render.mjs';
import { narracion, agregarVoz } from '../lib/voz.mjs';
import { elegirMusica } from '../../lib/musica.mjs';

const DIR = path.join(ROOT, 'fuentes/redes/navidad-verano');
const TOMAS_V = path.join(ROOT, 'fuentes/redes/verano-dia3/tomas'), TOMAS_J = path.join(DIR, 'tomas');
const URL = 'topsecret.ar/verano';
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [navidad-verano] ${m}`);

const FRASES = [
  '¡Feliz Navidad de parte de Top Secret FC!',
  'Y de regalo, Verano en Río suma dos juegos nuevos.',
  'Surfeá la ola de Copacabana con tu jugador del plantel.',
  'O subite al jetski: saltos, mortales y tirabuzones contra reloj.',
  'Los dos tienen pizarra de récords. ¿Quién queda arriba?',
  'Buscá a la surfista en la playa. Gratis en topsecret punto ar, barra verano.',
];
const GAP = 0.3;
let t = 0.45;
const pistas = narracion(FRASES.map(texto => { const f = { en: t, texto }; t += 0.01; return f; }), path.join(DIR, 'voz'))
  .reduce((acc, p, i) => {
    const en = i ? acc[i - 1].en + acc[i - 1].dur + GAP : p.en;
    acc.push({ ...p, palabras: p.palabras.map(w => ({ ...w, t: w.t - p.en + en })), en }); return acc;
  }, []);
const inicio = i => i ? pistas[i].en - 0.12 : 0;
const finFrase = i => i + 1 < pistas.length ? inicio(i + 1) : pistas[i].en + pistas[i].dur;
const FIN = pistas.at(-1).en + pistas.at(-1).dur + 2.2;

const meta = {};
for (const [raiz, ids] of [[TOMAS_V, ['playa']], [TOMAS_J, ['surf', 'jetski-trucos', 'records']]]) for (const id of ids) {
  const d = path.join(raiz, id), n = fs.readdirSync(d).filter(f => f.endsWith('.jpg')).length;
  const m = await sharp(path.join(d, '0001.jpg')).metadata();
  meta[id] = { dir: archivo(d), n, ancho: m.width, alto: m.height };
}
const T = (id, o) => ({ id, ...meta[id], desde: 1, fx: .5, fy: .5, z0: 1, z1: 1.1, ...o });
const PLAN = [
  [T('playa', { desde: 60, z0: 1.05, z1: 1.15, fy: .5 })],
  [T('playa', { desde: 120, z0: 1.2, z1: 1.32, fy: .55 })],
  [T('surf', { banda: true, desde: 4, z0: 1, z1: 1.08 })],
  [T('jetski-trucos', { banda: true, desde: 4, z0: 1, z1: 1.06 })],
  [T('records', { desde: 1, fx: .5, fy: .45, z0: 1, z1: 1.06 })],
  [T('playa', { desde: 150, z0: 1.15, z1: 1.3, fy: .5 })],
];
const tomas = [];
PLAN.forEach((lista, i) => {
  const a = inicio(i), b = i === PLAN.length - 1 ? FIN : finFrase(i), total = lista.reduce((s, x) => s + (x.peso || 1), 0);
  let en = a;
  for (const x of lista) { const dur = (b - a) * (x.peso || 1) / total; tomas.push({ ...x, en, dur, vel: Math.min(1, (x.n - x.desde) / 30 / dur) }); en += dur; }
});
const titulos = [
  { i: 0, k: 'Top Secret FC', h: '¡Feliz Navidad!', sub: 'y te trajimos un <b>regalo</b>' },
  { i: 1, k: 'Verano en Río', h: '2 juegos nuevos', sub: 'en la playa de <b>Copacabana</b>', lugar: 'abajo' },
  { i: 2, k: 'Nuevo · Surf', h: 'Surfeá Copacabana', sub: 'con tu jugador del <b>plantel</b>' },
  { i: 3, k: 'Nuevo · Jetski', h: 'Saltos y mortales', sub: '<b>contra reloj</b> por la costa' },
].map(x => { const a = inicio(x.i), b = finFrase(x.i); return { ...x, en: a + 0.1, dur: (b - a) * (x.dur || 1) - 0.1 }; });
const datos = { tomas, titulos, cierre: { en: inicio(5) + 0.1, escudo: archivo(path.join(ROOT, 'logos/rebrand/Clean logo Dorado.png')), url: URL }, fin: FIN };
log(`dura ${FIN.toFixed(1)} s · ${tomas.length} tomas`);

const PLANT = path.join(ROOT, 'scripts/social/plantillas/navidad-verano.html');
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

const musica = await elegirMusica('navidad-verano-2026');
const mudo = path.join(DIR, 'sin-voz.mp4'), conVoz = path.join(DIR, 'con-voz.mp4'), final = path.join(DIR, 'navidad-verano.mp4');
const soloLote = process.argv.includes('--solo-lote') && fs.existsSync(final);

// Portada propia: la playa de Copacabana al atardecer, con el saludo y los juegos nuevos.
const { portada, conPortada, subirPortada } = await import('../lib/portada.mjs');
const jpgPortada = path.join(DIR, 'portada.jpg');
if (!soloLote) await portada({ imagen: path.join(TOMAS_V, 'playa', '0170.jpg'), kicker: 'TOP SECRET FC · VERANO EN RÍO', titulo: '¡Feliz Navidad!\n*Surf y jetski, nuevos.*', foco: '50% 40%' }, jpgPortada);

if (!soloLote) {
  log(`Render (${FIN.toFixed(1)} s)…`);
  await video('navidad-verano.html', datos, mudo, { escenas: [{ n: 0, dur: FIN }], musica, fps: 30, desenfoque: true });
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
const key = 'social/verano/navidad-verano-2026.mp4';
await putFile(final, key);
const uVid = `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/${key}?v=${Date.now().toString(36)}`;
const uPortada = await subirPortada(jpgPortada, 'social/verano/navidad-verano-2026-portada.jpg');
const link = `https://${URL}/`;
const desc = `${Math.round(FIN)} s · voz del club + ${tema} · saludo de Navidad y los dos juegos nuevos de Verano en Río, con tomas reales: el surf en Copacabana (Juan_Martinez4) y el jetski con saltos y mortales (zPibu__), la playa y la pizarra de récords. Cierra con el link.`;
const P = o => ({ decision: 'pendiente', protagonistas: [], descripcion: desc, musica: tema, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: final }, portada: { url: uPortada, local: jpgPortada }, ...o });
const lote = {
  id: 'navidad-verano-2026', tipo: 'viral', creado: new Date().toISOString(),
  titulo: 'Feliz Navidad + surf y jetski en Verano en Río', piezas: [
    P({ id: 'ig-reel', red: 'instagram', formato: 'Reel', metodo: 'ig-reel',
      texto: `¡Feliz Navidad! Y de regalo, Verano en Río suma dos juegos: surf en Copacabana con tu jugador del plantel y jetski con saltos y mortales contra reloj.\n\nBuscá a la surfista en la playa. Los dos tienen pizarra de récords.\n\nGratis en ${URL} (link en la bio).\n\n#TopSecretFC #ProClubs #VeranoEnRio` }),
    P({ id: 'fb-video', red: 'facebook', formato: 'Reel / video', metodo: 'fb-video',
      texto: `¡Feliz Navidad! Y de regalo, Verano en Río suma dos juegos: surf en Copacabana con tu jugador del plantel y jetski con saltos y mortales contra reloj.\n\nBuscá a la surfista en la playa. Los dos tienen pizarra de récords.\n\nJugalo gratis: ${link}` }),
    P({ id: 'tiktok', red: 'tiktok', formato: 'Video', metodo: 'tiktok',
      texto: `¡Feliz Navidad! Verano en Río suma surf y jetski, con pizarra de récords. Gratis en ${URL} #TopSecretFC #ProClubs #VeranoEnRio` }),
    P({ id: 'yt-short', red: 'youtube', formato: 'Short', metodo: 'youtube', titulo: '¡Feliz Navidad! Surf y jetski en Verano en Río | Top Secret FC Pro Clubs',
      texto: `Verano en Río suma dos juegos: surf en Copacabana con tu jugador del plantel y jetski con saltos y mortales contra reloj. Buscá a la surfista en la playa.\n\nJugalo gratis: ${link}\n\n#Shorts #TopSecretFC #VeranoEnRio` }),
    P({ id: 'x', red: 'x', formato: 'Post con video', metodo: 'x-video',
      texto: `¡Feliz Navidad! Verano en Río suma surf en Copacabana y jetski con saltos y mortales, los dos con pizarra de récords. Gratis: ${link} #TopSecretFC` }),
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
