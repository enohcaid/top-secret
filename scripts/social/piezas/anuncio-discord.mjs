#!/usr/bin/env node
// Anuncio del Discord del club (2026-12-10; Juan aprobó el texto y publicarlo en todas las redes). Video vertical con
// motion design (plantillas/anuncio-discord.html), voz del club, un tema de The Shorts y portada propia. Se carga en
// aprobar.html PENDIENTE: Juan aprueba la pieza terminada (video, portada, textos) antes de que salga, aunque ya haya
// aprobado el texto en el chat (2026-12-10).
//
//   node scripts/social/piezas/anuncio-discord.mjs --cuadros 1,5,9   → capturas de esos segundos (revisión)
//   node scripts/social/piezas/anuncio-discord.mjs --sin-lote        → render completo, sin cargar el lote
//   node scripts/social/piezas/anuncio-discord.mjs --solo-lote       → video ya revisado: solo subir y cargar el lote
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';
import { video, archivo } from '../lib/render.mjs';
import { narracion, agregarVoz } from '../lib/voz.mjs';
import { elegirMusica } from '../../lib/musica.mjs';

const DIR = path.join(ROOT, 'fuentes/redes/anuncio-discord');
const INVITE = 'bkAmdQTyeC';
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [discord] ${m}`);
fs.mkdirSync(DIR, { recursive: true });

const F2 = 'Resultados al toque, el fixture siempre a mano, los avisos del vivo y un lugar para hablar de Top Secret con el plantel.';
const pistas = narracion([
  { en: 0.35, texto: 'Top Secret ahora tiene Discord.' },
  { en: 2.9, texto: F2 },
  { en: 99, texto: 'Entrá con el link de la descripción. Te esperamos.' },
], path.join(DIR, 'voz'));
// la 3.ª frase va 0,6 s después de la 2.ª (narracion la corre al primer hueco libre: se ubica acá)
pistas[2].palabras = pistas[2].palabras.map(w => ({ ...w, t: w.t - pistas[2].en }));
pistas[2].en = pistas[1].en + pistas[1].dur + 0.6;
pistas[2].palabras = pistas[2].palabras.map(w => ({ ...w, t: w.t + pistas[2].en }));

// cada ítem entra con su palabra clave
const p2 = pistas[1];
const en = clave => (p2.palabras.find(w => w.w.toLowerCase().startsWith(clave)) || { t: p2.en }).t;
const items = [
  { t: en('resultados'), titulo: 'Resultados al toque', sub: 'Cada partido, apenas termina' },
  { t: en('fixture'), titulo: 'El fixture a mano', sub: 'VPN, VPUG y Espacio Gamer' },
  { t: en('avisos'), titulo: 'Avisos del vivo', sub: 'Cuando salimos a jugar' },
  { t: en('lugar'), titulo: 'Charla con el plantel', sub: 'Clips, juegos y tribuna' },
];
const FIN = pistas[2].en + pistas[2].dur + 2.4;
const datos = {
  escudo: archivo(path.join(ROOT, 'logos/rebrand/Top Secret Logo New.png')), invite: INVITE, items,
  tCruce: 1.2, tLista: p2.en, tCta: pistas[2].en, fin: FIN,
  voz: pistas.map(p => ({ en: p.en, dur: p.dur, palabras: p.palabras.map(w => ({ t: w.t - p.en, d: w.d, w: w.w })) })),
};

const cuadros = arg('--cuadros');
if (cuadros) {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas/anuncio-discord.html')));
  await p.evaluate(d => pintar(d), datos); await p.waitForTimeout(500);
  for (const s of cuadros.split(',').map(Number)) {
    await p.evaluate(t => mostrar(0, t), s); await p.waitForTimeout(150);
    await p.locator('#lienzo').screenshot({ path: path.join(DIR, `cuadro-${String(s).replace('.', '_')}.jpg`), type: 'jpeg', quality: 85 });
  }
  await b.close(); log(`capturas en ${DIR} (dura ${FIN.toFixed(1)} s)`); process.exit(0);
}

const musica = await elegirMusica('anuncio-discord');
const mudo = path.join(DIR, 'sin-voz.mp4'), conVoz = path.join(DIR, 'con-voz.mp4'), final = path.join(DIR, 'anuncio-discord.mp4');
const soloLote = process.argv.includes('--solo-lote') && fs.existsSync(final);

// Portada (regla 2026-10-21): un cuadro del propio video (escudo × Discord) con el título encima
const { portada, conPortada, subirPortada } = await import('../lib/portada.mjs');
const fondo = path.join(DIR, 'fondo-portada.jpg');
if (!soloLote) {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(archivo(path.join(ROOT, 'scripts/social/plantillas/anuncio-discord.html')));
  await p.evaluate(d => pintar(d), datos); await p.waitForTimeout(500);
  await p.evaluate(() => { mostrar(0, 0.9); document.querySelector('#tit').style.display = 'none'; document.querySelector('#sub').style.display = 'none'; document.querySelector('#par').style.top = '420px'; });
  await p.waitForTimeout(150);
  await p.locator('#lienzo').screenshot({ path: fondo, type: 'jpeg', quality: 92 });
  await b.close();
}
const jpgPortada = await portada({ imagen: fondo, kicker: 'TOP SECRET FC', titulo: 'El club,\n*en Discord.*', foco: '50% 50%' }, path.join(DIR, 'portada.jpg'));

if (!soloLote) {
  log(`Render (${FIN.toFixed(1)} s)…`);
  await video('anuncio-discord.html', datos, mudo, { escenas: [{ n: 0, dur: FIN }], musica, fps: 60, desenfoque: true });
  agregarVoz(mudo, pistas, conVoz);
  conPortada(conVoz, jpgPortada, final);
  for (const f of [mudo, conVoz]) fs.rmSync(f, { force: true });
  log('Listo: ' + final);
}
if (process.argv.includes('--sin-lote')) process.exit(0);

// ── Lote ya aprobado, a publicar ahora: una publicación por red (regla 2026-10-23) ──
const { putFile } = await import('../../lib/r2.mjs');
const { agregarLote } = await import('../lib/aprobaciones.mjs');
const { infoTema, creditoTexto } = await import('../../lib/musica.mjs');
const { revisarPieza } = await import('../../../revisar-textos.js');
const tema = infoTema(musica).titulo;
const key = 'social/discord/anuncio-discord.mp4';
await putFile(final, key);
const uVid = `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/${key}?v=${Date.now().toString(36)}`;
const uPortada = await subirPortada(jpgPortada, 'social/discord/anuncio-discord-portada.jpg');
const link = `discord.gg/${INVITE}`;
const desc = `${Math.round(FIN)} s · voz del club + ${tema} · escudo × Discord, lo que hay adentro (resultados, fixture, vivo, charla) y el link.`;
const P = o => ({ decision: 'pendiente', protagonistas: [], descripcion: desc, musica: tema, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: final }, portada: { url: uPortada, local: jpgPortada }, ...o });
const lote = {
  id: 'anuncio-discord', tipo: 'viral', creado: new Date().toISOString(),
  titulo: 'Top Secret FC ahora tiene Discord', piezas: [
    P({ id: 'ig-reel', red: 'instagram', formato: 'Reel', metodo: 'ig-reel',
      texto: `El club ahora tiene Discord. Entrá: ${link}\n\nResultados al toque, el fixture, avisos del vivo y el lugar para hablar de Top Secret con el plantel.\n\nEl link también está en topsecret.ar.\n\n#TopSecretFC #ProClubs #Discord` }),
    P({ id: 'fb-video', red: 'facebook', formato: 'Reel / video', metodo: 'fb-video',
      texto: `El club ahora tiene Discord.\n\nResultados al toque, el fixture, avisos del vivo y el lugar para hablar de Top Secret con el plantel.\n\nEntrá: https://${link}` }),
    P({ id: 'tiktok', red: 'tiktok', formato: 'Video', metodo: 'tiktok',
      texto: `El club ahora tiene Discord. Resultados, fixture, avisos del vivo y charla con el plantel. Entrá: ${link} #TopSecretFC #ProClubs #Discord` }),
    P({ id: 'yt-short', red: 'youtube', formato: 'Short', metodo: 'youtube', titulo: 'Top Secret FC ahora tiene Discord | Pro Clubs EA FC',
      texto: `Resultados al toque, el fixture, avisos del vivo y el lugar para hablar de Top Secret con el plantel.\n\nEntrá: https://${link}\n\n#Shorts #TopSecretFC #Discord` }),
    P({ id: 'x', red: 'x', formato: 'Post con video', metodo: 'x-video',
      texto: `Top Secret FC ahora tiene Discord. Resultados, fixture, avisos del vivo y charla con el plantel. Entrá: https://${link} #TopSecretFC` }),
  ],
};
let avisos = 0;
for (const p of lote.piezas) {
  const conCredito = p.musica && p.texto ? { ...p, texto: `${p.texto}\n\n${creditoTexto(p.musica)}` } : p;
  for (const r of revisarPieza(conCredito, lote)) { avisos++; log(`  aviso ${p.id}: ${r.msg}`); }
}
if (avisos) throw new Error(`${avisos} avisos del revisor: corregir antes de cargar el lote.`);
await agregarLote(lote);
log('Lote cargado y aprobado: ' + lote.id + ' · ' + uVid);
process.exit(0);
