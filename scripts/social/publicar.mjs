#!/usr/bin/env node
// Publica las piezas APROBADAS en aprobar.html cuando llega la hora de su lote (lo llama watch-regen.ps1 cada
// minuto; sale enseguida si no hay nada). Anota en el mismo KV el estado y el link de cada pieza, y registra la
// ronda en `social_historial` (de ahí salen las métricas y la regla de "más de 2 días sin ronda").
//
//   node scripts/social/publicar.mjs            → publica lo que corresponda ahora
//   node scripts/social/publicar.mjs --estado   → muestra los lotes y el estado de cada pieza
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import { chromium } from 'playwright';
import { ROOT } from '../lib/env.mjs';
import { asegurarVentana, enfocar } from '../lib/ventana.mjs';
import { CAJA_X, ARCHIVO_X, botonListoX, tocarPostX } from '../lib/x-editor.mjs';
import { leer, actualizarPieza, leerKV, guardarKV } from './lib/aprobaciones.mjs';
import { asegurarChrome } from './lib/chrome.mjs';
import { revisarPieza } from '../../revisar-textos.js';
import { avisarPublicacion, reintentarAvisos, yaAvisado, nombreRed } from '../lib/wa-avisos.mjs';

const espera = ms => new Promise(r => setTimeout(r, ms));
const log = m => console.log(`${new Date().toLocaleString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' })} [publicar] ${m}`);

// Sin process.exit(): en Windows, salir así con conexiones de fetch abiertas tira
// "Assertion failed: !(handle->flags & UV_HANDLE_CLOSING)" (código 9). Se deja terminar solo.
const ESTADO = process.argv.includes('--estado');
// Candado (2026-10-21): una corrida a mano coincidió con la de watch-regen y el video del gol vs Sub 21 salió dos
// veces en Facebook y en YouTube. Si hay otra corrida viva, esta no hace nada (el PID del candado tiene que existir).
const LOCK = path.join(ROOT, 'scripts', '.publicar.lock');
let conCandado = false;
if (!ESTADO) {
  try { process.kill(+fs.readFileSync(LOCK, 'utf8'), 0); log('Otra publicación en curso: salgo.'); } catch { conCandado = true; }
  if (conCandado) {
    fs.writeFileSync(LOCK, String(process.pid));
    process.on('exit', () => { try { if (fs.readFileSync(LOCK, 'utf8') === String(process.pid)) fs.rmSync(LOCK); } catch {} });
  }
}
const data = conCandado || ESTADO ? await leer() : { lotes: [] };
if (ESTADO) {
  for (const l of data.lotes) { console.log(`${l.id} (${l.publicarA})`); for (const p of l.piezas) console.log(`  ${p.id.padEnd(12)} ${(p.decision || '').padEnd(10)} ${p.estado || ''} ${p.url || p.error || ''}`); }
}
// ── Agenda automática del contenido viral (pedido de Juan, 2026-10-10) ──────────────────────────────────────────
// Un lote viral ya producido (no guion, no simulacro) sin hora, con todas sus piezas decididas y alguna aprobada,
// va al próximo TURNO libre: lunes, martes, jueves, viernes y sábado a las 14:00 (ART), uno por turno y con al menos
// 3 h de margen. Eran 3 por semana; desde 2026-11-28 son 5 (las vistas por reel no bajaron cuando en agosto salía
// casi uno por día: más turnos = más alcance total). Calidad > cantidad: si no hay piezas, el turno queda vacío.
const TURNOS = { dias: [1, 2, 4, 5, 6], hora: '14:00' };
function proximoTurno(ocupados, desde) {
  for (let k = 0; k < 60; k++) {
    const f = new Date(desde + k * 86400000).toLocaleDateString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' });
    const iso = `${f}T${TURNOS.hora}:00-03:00`;
    if (TURNOS.dias.includes(new Date(f + 'T12:00:00-03:00').getUTCDay()) && Date.parse(iso) > desde + 3 * 3600000 && !ocupados.has(iso)) return iso;
  }
  return null;
}
if (!ESTADO) {
  const ocupados = new Set(data.lotes.filter(l => l.tipo === 'viral' && l.publicarA).map(l => l.publicarA));
  const sinHora = data.lotes.filter(l => l.tipo === 'viral' && l.etapa !== 'guion' && !l.simulacro && !l.publicarA
    && l.piezas.length && l.piezas.every(p => p.decision && p.decision !== 'pendiente') && l.piezas.some(p => p.decision === 'aprobada'))
    .sort((a, b) => a.creado.localeCompare(b.creado));
  let cambio = false;
  for (const l of sinHora) {
    const t = proximoTurno(ocupados, Date.now());
    if (!t) break;
    l.publicarA = t; ocupados.add(t); cambio = true;
    log(`${l.id}: agendado para ${t}`);
  }
  if (cambio) await guardarKV('aprobaciones', data);
}

const ahora = Date.now();
// Una pieza con error se reintenta sola hasta que salga (Juan, 2026-10-27: la historia de Instagram de la nota del
// 26/10 falló una vez y quedó así). Espera 10 min, después 20, 40 y de ahí cada hora, dentro de la ventana de 36 h del lote.
// Solo Instagram y Facebook (API de Meta: si da error, no se publicó). X, TikTok y YouTube van por Chrome y pueden fallar
// después de haber publicado: reintentarlos duplicaría la publicación, así que quedan en error para revisar a mano.
const conReintento = p => /^(ig|fb)-/.test(p.metodo);
const esperaReintento = n => Math.min(10 * 2 ** Math.max(0, n - 1), 60) * 60000;
const reintentable = p => p.estado === 'error' && conReintento(p) && ahora >= Date.parse(p.reintentarDesde || 0);
// "Volver a publicar" en aprobar.html (2026-11-18): el Worker deja la pieza sin estado y con `republicarEn`; entra
// aunque el lote ya haya pasado su ventana de 36 h (pero el pedido mismo vence a las 36 h).
const republicada = p => p.republicarEn && ahora - Date.parse(p.republicarEn) < 36 * 3600000;
const enVentana = (l, p) => ahora - Date.parse(l.publicarA) < 36 * 3600000 || republicada(p);
const trabada = p => p.estado === 'publicando' && ahora - Date.parse(p.desde || 0) > 15 * 60000;
// `manual` (2027-01-02): piezas aprobadas que se publican a mano, paso a paso (p. ej. YouTube en colaboración).
const cola = ESTADO ? [] : data.lotes.filter(l => l.publicarA && Date.parse(l.publicarA) <= ahora)
  .flatMap(l => l.piezas.filter(p => p.decision === 'aprobada' && !p.manual && enVentana(l, p) && (!p.estado || reintentable(p) || trabada(p))).map(p => ({ l, p })));

function correr(script, args) {
  const r = spawnSync(process.execPath, [path.join(ROOT, script), ...args], { cwd: ROOT, encoding: 'utf8', timeout: 20 * 60000 });
  const out = `${r.stdout || ''}${r.stderr || ''}`.trim();
  // El motivo real (no la última línea de Node, "Node.js v24…"): la primera línea con Error/Timeout.
  // Primero una línea "Error: …": el 2026-10-26 quedó guardada la línea de código del throw en vez del mensaje de Meta.
  const lineas = out.split('\n').map(s => s.trim());
  const motivo = lineas.find(s => /^(\w*Error|Timeout\w*):/.test(s))
    || lineas.find(s => /error|timeout|exceeded|no encontr/i.test(s) && !/^at /.test(s) && !/^Node\.js/.test(s) && !/\bthrow\b|[{};]$/.test(s));
  if (r.status !== 0) throw new Error(motivo || out.split('\n').filter(Boolean).pop() || `${script} salió con ${r.status}`);
  return out;
}
const link = s => (s.match(/https:\/\/\S+/g) || []).pop() || null;
const urls = p => p.media.map(m => m.url);

async function xConImagenes(texto, archivos) {
  const b = await chromium.connectOverCDP('http://localhost:9222', { timeout: 30000 });
  const page = await b.contexts()[0].newPage();
  try {
    await asegurarVentana(page);
    await page.goto('https://x.com/home', { waitUntil: 'domcontentloaded', timeout: 60000 });
    // X a veces tarda más de 15 s en armar el editor de la portada (el 2026-11-03 la noticia del día no salió en X por
    // eso): esperarlo y, si no aparece, recargar una vez.
    const caja = page.locator(CAJA_X).first();
    try { await caja.waitFor({ timeout: 45000 }); }
    catch { await page.reload({ waitUntil: 'domcontentloaded', timeout: 60000 }); await caja.waitFor({ timeout: 45000 }); }
    await espera(2000);
    await enfocar(page, CAJA_X);
    await page.keyboard.type(texto, { delay: 5 });
    if (archivos.length) await page.locator(ARCHIVO_X).first().setInputFiles(archivos);
    else await espera(6000);   // solo texto + link: que X arme la tarjeta del link
    // Que terminen de subir las imágenes: el botón se habilita recién ahí.
    for (let i = 0; i < 30; i++) {
      await espera(2000);
      if (await botonListoX(page)) break;
      if (i === 29) throw new Error('X no habilitó el botón de publicar');
    }
    await tocarPostX(page);
    await espera(12000);
    await page.goto('https://x.com/FCTOPSecret', { waitUntil: 'domcontentloaded' });
    await espera(8000);
    const inicio = texto.split('\n')[0].slice(0, 40);
    return await page.evaluate(inicio => {
      for (const a of document.querySelectorAll('article')) {
        if (!a.innerText.includes(inicio)) continue;
        const h = [...a.querySelectorAll('a[href*="/status/"]')].map(x => x.href).find(h => /\/status\/\d+$/.test(h));
        if (h) return h;
      }
      return 'https://x.com/FCTOPSecret';
    }, inicio);
  } catch (e) {
    await page.screenshot({ path: path.join(ROOT, 'scripts', 'debug-x.png') }).catch(() => {});
    throw new Error(`${e.message.split('\n')[0]} (captura en scripts/debug-x.png)`);
  } finally { await page.close().catch(() => {}); await b.close().catch(() => {}); }
}

// Noticia del sitio (resumen semanal): los 4 párrafos editables de aprobar.html vuelven a su lugar en el cuerpo
// (apertura, goles, lo que viene, cierre) y la nota entra a published_noticias, igual que las del pipeline diario.
async function noticiaSitio(p) {
  const n = structuredClone(p.noticia);
  const parr = p.texto.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
  const huecos = n.body.map((b, i) => typeof b === 'string' ? i : -1).filter(i => i >= 0);
  if (parr.length !== huecos.length) throw new Error(`La noticia tiene que tener ${huecos.length} párrafos separados por una línea en blanco (tiene ${parr.length}).`);
  huecos.forEach((i, k) => { n.body[i] = k === huecos.length - 1 && !/<a /.test(parr[k]) ? `${parr[k]} <a href='calendario.html'>Calendario</a>` : parr[k]; });
  n.title = p.titulo || n.title;
  n.publishedAt = new Date().toISOString();
  const lista = await leerKV('published_noticias', []);
  await guardarKV('published_noticias', [n, ...lista.filter(a => a.id !== n.id)]);
  return `https://topsecret.ar/noticias.html?id=${n.id}`;
}

// Noticia del día (lote "noticia", aprobar.html): toma el borrador de Firestore, le aplica el título y el cuerpo
// corregidos (un párrafo o bloque JSON por línea), la publica en published_noticias y borra el borrador — lo mismo
// que hacía /publish-noticia desde el botón oculto de noticias.html.
const FS_DRAFT = 'https://firestore.googleapis.com/v1/projects/top-secret-fc/databases/(default)/documents/news/draft';
async function noticiaBorrador(p) {
  const doc = await (await fetch(FS_DRAFT)).json();
  const enFirestore = JSON.parse(doc.fields?.data?.stringValue || 'null');
  // Si el borrador de Firestore ya es la nota de otro día (quedaron dos lotes de noticia pendientes, 2026-11-20), se
  // publica la copia que guarda el lote y el borrador de Firestore no se toca.
  const esElBorrador = enFirestore?.id === p.noticia?.id;
  const draft = esElBorrador ? enFirestore : p.noticia;
  if (!draft) throw new Error('El lote no tiene la noticia y el borrador de Firestore es otra.');
  const body = p.texto.split('\n').map(l => l.trim()).filter(Boolean).map(l => { if (l.startsWith('{')) { try { return JSON.parse(l); } catch {} } return l; });
  const n = { ...draft, title: p.titulo || draft.title, body, status: 'published', publishedAt: new Date().toISOString() };
  const lista = await leerKV('published_noticias', []);
  if (lista.some(a => a.id === n.id)) throw new Error(`La noticia ${n.id} ya estaba publicada.`);
  await guardarKV('published_noticias', [n, ...lista]);
  if (esElBorrador) await fetch(FS_DRAFT, { method: 'DELETE' });
  return `https://topsecret.ar/noticias.html?id=${n.id}`;
}

async function publicar(p) {
  const video = p.local?.video && fs.existsSync(p.local.video) ? p.local.video : null;
  const necesitaLocal = ['x-imagenes', 'tiktok-fotos', 'tiktok', 'youtube', 'x-video'].includes(p.metodo);
  if (necesitaLocal && !video && !(p.local?.slides || []).every(f => fs.existsSync(f))) throw new Error('No están los archivos locales de la pieza (fuentes/redes/ronda).');
  switch (p.metodo) {
    case 'sitio-noticia': return noticiaSitio(p);
    case 'sitio-borrador': return noticiaBorrador(p);
    case 'ig-imagen':   return link(correr('scripts/meta.mjs', ['ig-imagen', urls(p)[0], p.texto]));
    case 'ig-historia': correr('scripts/meta.mjs', ['ig-historia', urls(p)[0]]); return 'https://www.instagram.com/stories/fctopsecret/';
    case 'fb-link':     return link(correr('scripts/meta.mjs', ['fb-link', p.link, p.texto]));
    case 'fb-historia': correr('scripts/meta.mjs', ['fb-historia', urls(p)[0]]); return null;
    // el link de la nota (tarjeta con la foto) aunque se haya borrado al editar el texto en aprobar (2026-11-18)
    case 'x-texto':     return xConImagenes(p.link && !p.texto.includes(p.link) ? `${p.texto.trimEnd()}\n${p.link}` : p.texto, []);
    case 'ig-carrusel': return link(correr('scripts/meta.mjs', ['ig-carrusel', p.texto, ...urls(p)]));
    // portada (regla de Juan 2026-10-21): p.portada = { url, local }; IG la usa como portada del reel y FB como miniatura.
    // TikTok, YouTube y X toman un cuadro del video: por eso el video de la pieza ya trae la portada como primeros cuadros.
    case 'ig-reel':     return link(correr('scripts/meta.mjs', ['ig-reel', urls(p)[0], p.texto, ...(p.portada?.url ? ['--portada', p.portada.url] : [])]));
    case 'fb-album':    return link(correr('scripts/meta.mjs', ['fb-album', p.texto, ...urls(p)]));
    case 'fb-video':    return link(correr('scripts/meta.mjs', ['fb-video', urls(p)[0], p.texto, ...(p.portada?.url ? ['--portada', p.portada.url] : [])]));
    case 'x-imagenes':  return xConImagenes(p.texto, p.local.slides.slice(0, 4));
    case 'x-video':     return link(correr('scripts/publicar-video.mjs', ['x', video, '--texto', p.texto]));
    case 'tiktok':      return link(correr('scripts/publicar-video.mjs', ['tiktok', video, '--texto', p.texto])) || 'https://www.tiktok.com/@topsecretfc';
    case 'tiktok-fotos': return link(correr('scripts/publicar-tiktok-fotos.mjs', [...p.local.slides, '--titulo', p.titulo || '', '--texto', p.texto])) || 'https://www.tiktok.com/@topsecretfc';
    // Se anota cómo avanzó la subida: el tráiler T5 figuraba publicado y estaba cortado (2026-12-16).
    case 'youtube':     { const out = correr('scripts/publicar-video.mjs', ['youtube', video, '--titulo', p.titulo, '--texto', p.texto, ...(p.miniatura && fs.existsSync(p.miniatura) ? ['--miniatura', p.miniatura] : [])]); out.split('\n').filter(l => /^subida:|sin cartel/.test(l)).forEach(l => log(`  ${l}`)); return link(out); }
    default: throw new Error('Método desconocido: ' + p.metodo);
  }
}

// X, TikTok y YouTube van por el Chrome con CDP: si está cerrado, se abre antes de empezar.
if (cola.some(({ p }) => ['x-imagenes', 'x-video', 'x-texto', 'tiktok', 'tiktok-fotos', 'youtube'].includes(p.metodo))) await asegurarChrome().catch(e => log(e.message));

// Registro LOCAL de lo publicado (2026-11-26): el KV de Cloudflare puede devolver el estado viejo hasta ~60 s después
// de escribirlo, y watch-regen corre esto cada minuto. Así, la corrida siguiente veía la pieza "pendiente" y la volvía a
// publicar: la nota de FC 27 salió 5 veces en Instagram y la del día 4. Todo se publica desde esta PC, así que el
// archivo es la fuente que manda: si dice publicado (o tomado hace menos de 15 min), no se publica, diga lo que diga el KV.
// La clave incluye `republicarEn`, así "Volver a publicar" de aprobar.html sigue funcionando.
const REGISTRO = path.join(ROOT, 'scripts', '.publicadas.json');
const registro = (() => { try { return JSON.parse(fs.readFileSync(REGISTRO, 'utf8')); } catch { return {}; } })();
const anotar = (k, v) => {
  if (v) registro[k] = v; else delete registro[k];
  const limite = Date.now() - 30 * 86400000;   // se guarda un mes
  for (const [c, x] of Object.entries(registro)) if (Date.parse(x.en) < limite) delete registro[c];
  fs.writeFileSync(REGISTRO, JSON.stringify(registro, null, 1));
};
for (const { l, p } of cola) {
  // Releer justo antes: si otra corrida ya la tomó o la publicó (o Juan la sacó), no se repite.
  const fresca = (await leer()).lotes.find(x => x.id === l.id)?.piezas.find(x => x.id === p.id);
  if (!fresca || fresca.decision !== 'aprobada' || fresca.estado === 'publicado' || (fresca.estado === 'publicando' && Date.now() - Date.parse(fresca.desde || 0) < 15 * 60000)) {
    log(`${l.id} · ${p.id}: ya la tomó otra corrida (${fresca?.estado || 'sin pieza'}), sigo.`); continue;
  }
  const clave = `${l.id}|${p.id}|${fresca.republicarEn || ''}`, local = registro[clave];
  if (local && (local.estado === 'publicado' || Date.now() - Date.parse(local.en) < 15 * 60000)) {
    log(`${l.id} · ${p.id}: según el registro local ya está ${local.estado} (el KV todavía no lo refleja), no se repite.`);
    if (local.estado === 'publicado' && fresca.estado !== 'publicado') await actualizarPieza(l.id, p.id, { estado: 'publicado', url: local.url || null, publicadoEn: local.en }).catch(() => {});
    continue;
  }
  log(`${l.id} · ${p.id}: publicando…`);
  for (const r of revisarPieza(p, l)) log(`${l.id} · ${p.id}: [${r.nivel}] ${r.msg}`);   // no frena: queda en el log
  anotar(clave, { estado: 'publicando', en: new Date().toISOString() });
  await actualizarPieza(l.id, p.id, { estado: 'publicando', desde: new Date().toISOString(), error: null });
  try {
    const url = await publicar(p);
    anotar(clave, { estado: 'publicado', url: url || null, en: new Date().toISOString() });
    await actualizarPieza(l.id, p.id, { estado: 'publicado', url, publicadoEn: new Date().toISOString() });
    log(`${l.id} · ${p.id}: publicado ${url || ''}`);
    const h = await leerKV('social_historial', { rondas: [], piezas: [] });
    h.piezas = [{ lote: l.id, fecha: l.publicarA.slice(0, 10), pieza: p.id, red: p.red, formato: p.formato, url, publicadoEn: new Date().toISOString() }, ...(h.piezas || [])].slice(0, 500);
    if (!h.rondas.some(r => r.id === l.id)) h.rondas = [{ id: l.id, fecha: l.publicarA.slice(0, 10) }, ...h.rondas].slice(0, 200);
    await guardarKV('social_historial', h);
  } catch (e) {
    const msg = String(e.message || e).slice(0, 300);
    // Instagram/Facebook con error = no salió: se libera para el reintento. X/TikTok/YouTube pueden haber salido igual:
    // queda tomada en el registro y no se repite sola.
    if (conReintento(p)) anotar(clave, null); else anotar(clave, { estado: 'publicado', url: null, en: new Date().toISOString(), error: msg });
    if (!conReintento(p)) {
      await actualizarPieza(l.id, p.id, { estado: 'error', error: `${msg} (no se reintenta sola: revisar si salió)` });
      log(`${l.id} · ${p.id}: ERROR ${msg} — sin reintento (puede haber salido)`);
      continue;
    }
    const intentos = (fresca.intentos || 0) + 1, desde = new Date(Date.now() + esperaReintento(intentos));
    const hora = desde.toLocaleTimeString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires', hour: '2-digit', minute: '2-digit' });
    await actualizarPieza(l.id, p.id, { estado: 'error', error: `${msg} (intento ${intentos}, reintenta ${hora})`, intentos, reintentarDesde: desde.toISOString() });
    log(`${l.id} · ${p.id}: ERROR ${msg} — intento ${intentos}, reintenta ${hora}`);
  }
}

// Aviso en la comunidad de WhatsApp (Juan, 2026-12-09): un mensaje por lote con el link de cada red. Sale cuando todas
// sus piezas aprobadas terminaron (publicadas o con error), o a las 6 h de la primera aunque alguna siga reintentando.
// Solo lotes publicados desde que existe la comunidad (AVISOS_DESDE), para no anunciar lo viejo.
if (conCandado) {
  const AVISOS_DESDE = Date.parse('2026-12-09T23:00:00Z');
  try {
  reintentarAvisos(log);
  for (const l of (await leer()).lotes) {
    const aprob = l.piezas.filter(p => p.decision === 'aprobada');
    const pub = aprob.filter(p => p.estado === 'publicado' && p.url);
    if (!pub.length || yaAvisado(`lote|${l.id}`)) continue;
    const primera = Math.min(...pub.map(p => Date.parse(p.publicadoEn || 0)));
    if (primera < AVISOS_DESDE || Date.now() - primera > 2 * 86400000) continue;
    // Las historias no llevan link y no frenan el aviso; y vale el registro local (el KV puede quedar trabado en
    // "publicando" aunque la pieza ya salió: pasó con la historia del 2026-12-09).
    const listo = p => /historia/.test(p.metodo) || ['publicado', 'error'].includes(p.estado) || registro[`${l.id}|${p.id}|${p.republicarEn || ''}`]?.estado === 'publicado';
    const terminado = aprob.every(listo);
    if (!terminado && Date.now() - primera < 6 * 3600000) continue;
    const sitio = pub.find(p => /^sitio/.test(p.metodo)), yt = pub.find(p => p.metodo === 'youtube');
    const primeraLinea = s => (s || '').split('\n').map(x => x.trim()).find(Boolean) || '';
    avisarPublicacion(`lote|${l.id}`, {
      titulo: sitio?.titulo || sitio?.noticia?.title || l.titulo || yt?.titulo || l.tema || primeraLinea(pub[0].texto),
      gancho: sitio?.noticia?.excerpt || primeraLinea((pub.find(p => /^ig/.test(p.metodo)) || pub.find(p => p.texto))?.texto),
      links: pub.map(p => ({ red: nombreRed(p.metodo), url: p.url })),
    }, log);
  }
  } catch (e) { log(`aviso WhatsApp: ERROR ${e.message}`); }
}

// La nota del sitio con su video de TikTok embebido (Juan, 2026-10-23: "las noticias en el sitio no tienen videos").
// Cuando en un lote ya salieron la nota y el video de TikTok, se busca ese video en el perfil (yt-dlp; TikTok tarda unos
// minutos en mostrarlo mientras lo revisa) y se embebe en la nota: reemplaza el video propio ({video}) si lo tenía o
// entra después de la ficha. Se reintenta en cada corrida hasta 6 h después; el lote queda marcado (tiktokEnNota).
if (conCandado) {
  const ahoraTT = Date.now();
  const pend = (await leer()).lotes.filter(l => !l.tiktokEnNota
    && l.piezas.some(p => /^sitio/.test(p.metodo) && p.estado === 'publicado')
    && l.piezas.some(p => p.metodo === 'tiktok' && p.estado === 'publicado' && ahoraTT - Date.parse(p.publicadoEn || 0) < 6 * 3600000));
  if (pend.length) {
    const r = spawnSync(path.join(ROOT, 'node_modules/yt-dlp-exec/bin/yt-dlp.exe'), ['--no-update', '--flat-playlist', '--print', '%(id)s\t%(title)s', '--playlist-end', '8', 'https://www.tiktok.com/@topsecretfc'], { encoding: 'utf8', timeout: 90000 });
    const videos = (r.stdout || '').trim().split('\n').filter(Boolean).map(x => { const [id, ...t] = x.split('\t'); return { id, titulo: t.join('\t') }; });
    const norm = s => (s || '').normalize('NFD').replace(/[^a-z0-9]/gi, '').toLowerCase().slice(0, 30);
    for (const l of pend) {
      const tt = l.piezas.find(p => p.metodo === 'tiktok'), sitio = l.piezas.find(p => /^sitio/.test(p.metodo));
      const v = videos.find(x => norm(x.titulo) && norm(x.titulo) === norm(tt.texto));
      const idNota = sitio.noticia?.id;
      if (!v || !idNota) continue;
      const lista = await leerKV('published_noticias', []);
      const n = lista.find(a => a.id === idNota); if (!n) continue;
      if (n.body.some(b => b && typeof b === 'object' && b.tiktok)) { const d0 = await leer(); const l0 = d0.lotes.find(x => x.id === l.id); if (l0) { l0.tiktokEnNota = v.id; await guardarKV('aprobaciones', d0); } continue; }   // ya lo tiene
      const bloque = { tiktok: v.id, caption: (l.piezas.find(p => p.local?.video)?.formato ? 'El video en TikTok.' : '') };
      const iv = n.body.findIndex(b => b && typeof b === 'object' && b.video && b.vertical);
      if (iv >= 0) { bloque.caption = n.body[iv].caption || bloque.caption; n.body[iv] = bloque; }
      else { const is = n.body.findIndex(b => b && typeof b === 'object' && b.specs); n.body.splice(is >= 0 ? is + 1 : 1, 0, bloque); }
      await guardarKV('published_noticias', lista);
      const d = await leer(); const lo = d.lotes.find(x => x.id === l.id); if (lo) { lo.tiktokEnNota = v.id; await guardarKV('aprobaciones', d); }
      log(`${l.id}: TikTok ${v.id} embebido en la nota ${idNota}`);
    }
  }
}
