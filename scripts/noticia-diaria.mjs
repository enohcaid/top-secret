#!/usr/bin/env node
// Noticia diaria del sitio, en la PC del club (Juan, 2026-10-26: "pasá la noticia diaria al esquema liviano y asegurate
// que corra todos los días sí o sí"). Reemplaza a la rutina en la nube trig_01Kz9ev31E5WfSN2mkVrHq7a (Opus 5.5 en modo
// agente, prompt de 45K caracteres), desactivada el mismo día.
//
//   node scripts/noticia-diaria.mjs              → la nota de hoy, si todavía no hay
//   node scripts/noticia-diaria.mjs --forzar     → la reescribe aunque ya exista (botón "regenerar" del sitio)
//   node scripts/noticia-diaria.mjs --prueba     → escribe la nota en pruebas/noticia-diaria.json, no toca Firestore
//
// 1. Junta los datos con código (nada que el modelo tenga que buscar ni calcular): seed_matches.js, el calendario
//    de Firestore (fixture, resultados), la tabla de Espacio Gamer (/eg-table), ausencias, reclutas, el historial de la
//    sección (ángulos, protagonistas, tomas, jugador de la semana), titulares de la Selección y feriados.
// 2. Claude escribe la nota en UNA llamada liviana (scripts/lib/ia.mjs, encargo scripts/noticia-diaria-encargo.md).
// 3. El código controla lo que antes se le pedía al agente (largo, gamertags, ligas, días de semana, doble sentido,
//    formato, imageBrief) y, si algo falla, se lo devuelve para que lo corrija. Si Claude no está disponible, escribe
//    el modelo local. Si después de todo quedan avisos, la nota se guarda igual con `avisos` (Juan la revisa antes de
//    publicar): sin nota no queda ningún día.
// 4. Guarda news/draft y actualiza recent_topics, featured_players_history, injury_cover_stories y
//    player_of_week_history.
// Dónde corre (desde 2026-11-11): en la nube, .github/workflows/noticia-diaria.yml, disparado por el Worker a las 06:00,
// 06:30, 07:30, 09:00 y 12:00 ART y al pedir "Rehacer". Ahí no hay modelo local: si Claude falla, reintenta el próximo
// horario. En la PC se puede seguir corriendo a mano (log: scripts/noticia-diaria.log).
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { ROOT, loadEnv } from './lib/env.mjs';
import { claude, ollama, guardarEjemplo } from './lib/ia.mjs';
import { styleFromBrief } from './generate-image-chatgpt.mjs';
import { buscarEquipo, norm } from './lib/equipos-match.mjs';
import { controlarTextos, controlarCarrusel } from './lib/reglas-redes.mjs';

loadEnv();
const argv = process.argv.slice(2);
const FORZAR = argv.includes('--forzar'), PRUEBA = argv.includes('--prueba');
const MOTIVO = (argv.includes('--motivo') ? String(argv[argv.indexOf('--motivo') + 1] || '') : process.env.NOTICIA_MOTIVO || '').trim();
// "Pedir corrección" en aprobar.html (2026-11-13): misma nota con los cambios pedidos. 'mantener' = misma foto (la PC
// rearma el lote con el texto nuevo), 'nueva' = la PC rehace la foto. Vacío = "Rehacer" (otra nota).
//   node scripts/noticia-diaria.mjs --forzar --corregir mantener|nueva --motivo "…"
const FOTO = (argv.includes('--corregir') ? String(argv[argv.indexOf('--corregir') + 1] || '') : process.env.NOTICIA_CORREGIR || '').trim();
const CORREGIR = FOTO === 'mantener' || FOTO === 'nueva';
const FS = 'https://firestore.googleapis.com/v1/projects/top-secret-fc/databases/(default)/documents/';
const WORKER = 'https://top-secret-proxy.juan-c-m-1985.workers.dev';
const MEDIA = `${WORKER}/media/`;
const TZ = 'America/Argentina/Buenos_Aires';
const log = m => console.log(`${new Date().toLocaleString('sv-SE', { timeZone: TZ })} [noticia] ${m}`);

const HOY = argv.includes('--fecha') ? argv[argv.indexOf('--fecha') + 1] : new Date().toLocaleDateString('sv-SE', { timeZone: TZ });
const sumar = (f, d) => new Date(Date.parse(f + 'T12:00:00Z') + d * 86400000).toISOString().slice(0, 10);
const dia = f => new Date(f + 'T12:00:00-03:00').toLocaleDateString('es-AR', { weekday: 'long', timeZone: TZ });
const AYER = sumar(HOY, -1);
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const dateLabel = f => { const [y, m, d] = f.split('-').map(Number); return `${d} de ${MESES[m - 1]} de ${y}`; };

// ── Firestore (REST, sin auth: las colecciones news/calendario/reclutamiento tienen lectura abierta) ──────────
const val = v => v == null ? null : 'stringValue' in v ? v.stringValue : 'integerValue' in v ? Number(v.integerValue)
  : 'doubleValue' in v ? v.doubleValue : 'booleanValue' in v ? v.booleanValue : 'nullValue' in v ? null
  : 'arrayValue' in v ? (v.arrayValue.values || []).map(val)
  : 'mapValue' in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, val(x)])) : null;
const aFS = x => x == null ? { nullValue: null } : typeof x === 'string' ? { stringValue: x } : typeof x === 'boolean' ? { booleanValue: x }
  : typeof x === 'number' ? (Number.isInteger(x) ? { integerValue: String(x) } : { doubleValue: x })
  : Array.isArray(x) ? { arrayValue: { values: x.map(aFS) } } : { mapValue: { fields: Object.fromEntries(Object.entries(x).map(([k, v]) => [k, aFS(v)])) } };
async function leerDoc(ruta) {
  const r = await fetch(FS + ruta, { signal: AbortSignal.timeout(20000) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Firestore ${ruta}: ${r.status}`);
  return Object.fromEntries(Object.entries((await r.json()).fields || {}).map(([k, v]) => [k, val(v)]));
}
async function escribirDoc(ruta, campos) {
  const r = await fetch(FS + ruta, { method: 'PATCH', headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ fields: Object.fromEntries(Object.entries(campos).map(([k, v]) => [k, aFS(v)])) }), signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`Firestore PATCH ${ruta}: ${r.status} ${(await r.text()).slice(0, 200)}`);
}
const intentar = async (fn, def = null) => { try { return await fn(); } catch (e) { log(`  (dato no disponible: ${e.message})`); return def; } };

// ── 0. ¿Ya hay nota hoy? ─────────────────────────────────────────────────────
const draftDoc = await intentar(() => leerDoc('news/draft'));
const draftHoy = draftDoc?.data ? JSON.parse(draftDoc.data) : null;
const topicos = (await intentar(() => leerDoc('news/recent_topics')))?.entries || [];
// la nota de hoy que se está rehaciendo (al pedir "Rehacer", el Worker ya borró el borrador: queda en recent_topics)
const draftPrevio = draftHoy?.date === HOY ? draftHoy : topicos[0]?.date === HOY ? topicos[0] : null;
if (!FORZAR && !PRUEBA) {
  // un borrador sin título (el 28/10 se guardó uno vacío del modelo local) no cuenta: se reescribe
  if (draftHoy?.date === HOY && draftHoy.title) { log(`Ya hay borrador de hoy: "${draftHoy.title}".`); process.exit(0); }
  if (topicos[0]?.date === HOY && topicos[0].title) { log(`La nota de hoy ya se escribió ("${topicos[0].title}").`); process.exit(0); }
}

// ── 1. Datos ─────────────────────────────────────────────────────────────────
log(`Juntando datos para ${HOY} (${dia(HOY)})…`);
const { SEED_MATCHES } = await import(pathToFileURL(path.join(ROOT, 'seed_matches.js')).href + `?t=${Date.now()}`);
const { ROSTER_T5 } = await import(pathToFileURL(path.join(ROOT, 'roster.js')).href);
const PLANTEL = ROSTER_T5.map(r => r.key);
const LIGA = l => l === '11x11' ? 'Espacio Gamer' : l;
const oficial = l => ['VPN', 'VPUG', '11x11'].includes(l);
// Las notas del seed mezclan datos del partido ("Cuartos de Final · Ida") con notas internas de carga (EA, vigía, web de
// la liga, estadísticas descartadas…). Lo interno no va a la noticia: el 12/11 salió "EA registró mal el partido… el
// vigía del vivo lo vio completo" en el texto publicado. Se parte en frases (" · ", "; ", ". " fuera de paréntesis y sin
// cortar iniciales como "A. Ribeiro") y se descarta entera cada frase que hable de eso.
const INTERNO = /cargado autom|cargado desde EA|falta completar|\bEA\b|vig[ií]a|web de (la liga|VPN|VPUG)|descartad|reporte del video|^\d{1,2}:\d{2} hs$|^reporte\b/i;
function limpiarNotas(s) {
  const t = String(s || ''), partes = []; let cur = '', depth = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c === '(') depth++; else if (c === ')') depth = Math.max(0, depth - 1);
    const inicial = c === '.' && /(^|\s)[A-ZÁÉÍÓÚÑ]$/.test(cur);
    const fin = (c === ';' || (c === '.' && !inicial)) && t[i + 1] === ' ';
    const sep = depth === 0 && (t.startsWith(' · ', i) ? 3 : fin ? 2 : 0);
    if (sep) { partes.push(cur); cur = ''; i += sep - 1; continue; }
    cur += c;
  }
  partes.push(cur);
  return partes.map(x => x.trim()).filter(x => x && !INTERNO.test(x)).join(' · ').slice(0, 400) || null;
}

const partidos = SEED_MATCHES.filter(m => m.date >= '2026-09-29').slice(-14).map(m => {
  const [gf, gc] = String(m.match_result).split('-').map(Number);
  return { fecha: m.date, dia: dia(m.date), liga: LIGA(m.league), torneo: m.torneo || null, rival: m.rival, local: m.isHome ?? null,
    resultado: `${gf}-${gc}`, res: gf > gc ? 'victoria' : gf < gc ? 'derrota' : 'empate', notas: limpiarNotas(m.notes),
    jugadores: (m.players || []).filter(p => p.matched || PLANTEL.includes(p.name)).map(p => ({ gt: p.matched || p.name, pos: p.played_pos || null,
      goles: p.goals || 0, asist: p.assists || 0, nota: p.rating ?? null })) };
});

const cal = await intentar(() => leerDoc('calendario/estado'), {});
const custom = (cal.custom || []).map((c, i) => {
  const k = `c${i}`, e = cal.edits?.[k] || {}, s = cal.suspended?.[k];
  return { ...c, ...e, date: s?.newDate || e.date || c.date, resultado: cal.results?.[k] || null };
}).filter(c => (c.tipo || 'partido') === 'partido');
// Fixture fijo de torneos-datos.js (RAW: VPUG Primera y otros torneos que no están en Firestore). Índice = clave de
// cal.suspended. Antes no se leía y el 1-2 con Hacha (VPUG, 19/11) no existió para la nota del 20/11.
const RAW_CAL = (() => {
  const s = fs.readFileSync(path.join(ROOT, 'torneos-datos.js'), 'utf8'), i = s.indexOf('const RAW = ['), b = s.slice(i, s.indexOf('\n];', i));
  return [...b.matchAll(/\{\s*date:'(\d{4}-\d\d-\d\d)'[^\n]*/g)].map((m, k) => {
    const t = m[0].match(/time:'(\d\d:\d\d)'/)?.[1], rd = m[0].match(/round:(\d+)/)?.[1];
    const x = m[0].match(/league:'(\w+)'.*?rival:'((?:[^'\\]|\\.)*)'.*?isHome:(true|false)/);
    return x && { k, date: m[1], league: x[1], rival: x[2].replace(/\\'/g, "'"), isHome: x[3] === 'true', time: t || '', instancia: rd ? `Fecha ${rd}` : null };
  }).filter(Boolean);
})();
const rawVigente = RAW_CAL.map(r => ({ ...r, ...(cal.edits?.[r.k] || {}), date: cal.suspended?.[r.k]?.newDate || cal.edits?.[r.k]?.date || r.date }));
// Hasta el 2026-11-24 el fixture salía solo de Firestore y la nota no se enteraba de los partidos de VPUG Primera.
const fixture = [...custom, ...rawVigente].filter(c => c.date >= HOY && oficial(c.league)).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 8)
  .map(c => ({ fecha: c.date, dia: dia(c.date), hora: c.time, liga: LIGA(c.league), instancia: c.instancia || null, rival: c.rival, local: c.isHome ?? null }));
const partidosHoy = fixture.filter(f => f.fecha === HOY);

// Resultado obligatorio: partidos oficiales de ayer (o de hoy, si ya se jugaron de madrugada) en seed_matches o el calendario
const jugadosRecientes = partidos.filter(p => p.fecha >= AYER && oficial(SEED_MATCHES.find(m => m.date === p.fecha && m.rival === p.rival)?.league));
const mismoRival = (a, b) => a === b || (buscarEquipo(a, [{ nombre: b }])?.score || 0) >= 0.8;
const delCalendario = [...custom.filter(c => c.date === AYER && oficial(c.league)),
  ...rawVigente.filter(r => r.date === AYER && oficial(r.league))];
for (const c of delCalendario) {
  if (jugadosRecientes.some(p => p.fecha === AYER && mismoRival(p.rival, c.rival))) continue;
  const s = SEED_MATCHES.find(m => m.date === AYER && mismoRival(m.rival, c.rival));
  jugadosRecientes.push({ fecha: AYER, dia: dia(AYER), liga: LIGA(c.league), rival: c.rival, local: c.isHome ?? null,
    resultado: s ? String(s.match_result) : c.resultado ? `${c.resultado[0]}-${c.resultado[1]}` : 'sin resultado cargado', jugadores: [], notas: 'Solo figura en el calendario: sin goleadores cargados.' });
}
// Sin resultados no hay nota (Juan, 2026-11-20: salían notas "los resultados todavía no están cargados"). Si ayer hubo
// partidos oficiales y alguno no tiene resultado, no se escribe: el próximo horario del cron del Worker vuelve a mirar.
const sinResultado = jugadosRecientes.filter(p => p.resultado === 'sin resultado cargado');
// Pero si la pide una persona (botón Generar / Rehacer de aprobar.html → --forzar), no se frena en silencio (2026-12-04:
// el WO con AtleticoMoneiro no estaba cargado y el botón "no hacía nada"): el resultado que falta lo puede dar el pedido
// ("resultado de ayer wo por vpug"); si el pedido no lo da, ese partido no se nombra, como con --sin-resultados.
if (sinResultado.length && FORZAR && MOTIVO) {
  for (const p of sinResultado) { p.resultado = 'no cargado en el sitio: usá SOLO lo que diga el pedido del editor (al final); si no lo dice, no nombres este partido'; p.notas = 'Resultado no cargado.'; }
  log(`Falta el resultado de ${sinResultado.map(p => `${p.liga} vs ${p.rival}`).join(', ')}: lo pidió una persona, se escribe con lo que diga el pedido.`);
  sinResultado.length = 0;
} else if (sinResultado.length && FORZAR) argv.push('--sin-resultados');
if (sinResultado.length && !argv.includes('--sin-resultados')) {
  log(`Ayer hubo partido(s) sin resultado cargado (${sinResultado.map(p => `${p.liga} vs ${p.rival}`).join(', ')}): no hay nota todavía, se vuelve a mirar en el próximo horario.`);
  process.exit(0);
}

// Con --sin-resultados, lo que no tiene resultado no existe para la nota: ni como jugado ni como "sin cargar".
for (const p of sinResultado) jugadosRecientes.splice(jugadosRecientes.indexOf(p), 1);

const tablaEG = await intentar(async () => (await (await fetch(`${WORKER}/eg-table`, { signal: AbortSignal.timeout(30000) })).json())
  .map((t, i) => ({ pos: i + 1, equipo: t.name, pj: t.gp, g: t.w, e: t.d, p: t.l, gf: t.gf, gc: t.gc, pts: t.pts })));

// Rivales: lo que la nota tiene que contar de cada uno (Juan, 2026-10-29: las notas salían todas "doble fecha en…" sin hablar de los
// rivales ni usar lo que hay en las páginas). Fila de su tabla, cómo viene y todo lo que Top Secret jugó contra él.
const tablaVPN = await intentar(async () => (await (await fetch(`${WORKER}/vpn-table`, { signal: AbortSignal.timeout(30000) })).json())
  .map((t, i) => ({ nombre: (t.team?.name || '').trim(), pos: i + 1, pj: t.gp, g: t.gw, e: t.gt, p: t.gl, gf: t.gf, gc: t.gc, pts: t.pts,
    ultimos: (t.matches || []).filter(m => m.gteam1 != null && m.gteam2 != null).slice(-5).map(m => (m.team1 === t.tid ? m.gteam1 - m.gteam2 : m.gteam2 - m.gteam1))
      .map(d => d > 0 ? 'G' : d < 0 ? 'P' : 'E').join('') })), []);
// VPUG: Primera División (vpug-liga) desde 2026-11-10; onrender puede tardar en despertar
const tablaVPUG = await intentar(async () => ((await (await fetch(`${WORKER}/vpug-table-primera`, { signal: AbortSignal.timeout(60000) })).json()).teams || [])
  .map(t => ({ pos: t.pos, nombre: t.name, grupo: t.group || null, pj: t.gp, g: t.w, e: t.d, p: t.l, gf: t.gf, gc: t.gc, pts: t.pts })), []);
const TABLAS = { 'Espacio Gamer': (tablaEG || []).map(t => ({ ...t, nombre: t.equipo })), VPN: tablaVPN, VPUG: tablaVPUG };

// Ligas terminadas (Juan, 2026-12-10: la nota del día analizaba la tabla de Espacio Gamer —terminada el 1/12— como si
// siguiera: "con dos triunfos alcanzaría…"). Terminada = todos jugaron todas las fechas (ida, todos contra todos) y no le
// quedan partidos en el fixture. De esas ligas la nota recibe el cierre completo y solo puede contarlas como balance.
const TEMPORADA_DESDE = '2026-09-28';   // T4_CUTOFF; con la T5 en marcha, sus tablas nuevas no cuentan como terminadas
const CODIGO_LIGA = { 'Espacio Gamer': '11x11', VPN: 'VPN', VPUG: 'VPUG' };
const esTS = n => /top\s*secret/i.test(n || '');
const ligasTerminadas = Object.entries(TABLAS).flatMap(([liga, tabla]) => {
  if (!tabla?.length || tabla.some(t => t.pj !== tabla[0].pj) || tabla[0].pj < tabla.length - 1) return [];
  if ([...custom, ...rawVigente].some(c => c.date >= HOY && LIGA(c.league) === liga)) return [];
  const jugados = SEED_MATCHES.filter(m => m.league === CODIGO_LIGA[liga] && m.date >= TEMPORADA_DESDE);
  const fila = tabla.find(t => esTS(t.nombre));
  const sumar = campo => Object.entries(jugados.flatMap(m => m.players || []).reduce((a, p) => {
    const gt = p.matched || p.name; if (PLANTEL.includes(gt)) a[gt] = (a[gt] || 0) + (p[campo] || 0); return a;
  }, {})).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([gt, n]) => ({ gt, [campo === 'goals' ? 'goles' : 'asistencias']: n }));
  return [{ liga, terminada: true, ultimo_partido_de_top_secret: jugados.at(-1)?.date || null,
    posicion_final: fila ? `${tabla.indexOf(fila) + 1}.º de ${tabla.length}` : null,
    campaña: fila ? { pj: fila.pj, g: fila.g, e: fila.e, p: fila.p, gf: fila.gf, gc: fila.gc, pts: fila.pts } : null,
    tabla_final: tabla.map((t, i) => `${i + 1}. ${t.nombre} ${t.pts} pts (${t.g}-${t.e}-${t.p}, ${t.gf}:${t.gc})`),
    resultados_de_top_secret: jugados.map(m => `${m.date} ${m.isHome ? 'vs' : 'en cancha de'} ${m.rival}: ${m.match_result}`),
    goleadores: sumar('goals'), asistidores: sumar('assists'),
    nota: 'Goleadores y asistidores: solo los del plantel actual (a los que se fueron no se los nombra) y solo lo registrado; puede haber partidos sin goleadores cargados.' }];
});
function fichaRival(liga, rival) {
  const eq = TABLAS[liga] || [];
  const hit = eq.length ? buscarEquipo(rival, eq.map(t => ({ nombre: t.nombre }))) : null;
  const fila = hit && !hit.dudoso && hit.score >= 0.8 ? eq.find(t => t.nombre === hit.nombre) : null;
  const historial = SEED_MATCHES.filter(m => buscarEquipo(m.rival, [{ nombre: rival }])?.score >= 0.8)
    .map(m => ({ fecha: m.date, liga: LIGA(m.league), resultado: String(m.match_result), notas: limpiarNotas(m.notes) }));
  return { rival, liga, en_la_tabla: fila ? { pos: fila.pos ?? eq.indexOf(fila) + 1, pj: fila.pj, g: fila.g, e: fila.e, p: fila.p, gf: fila.gf, gc: fila.gc, pts: fila.pts, ...(fila.grupo ? { grupo: fila.grupo } : {}), ...(fila.ultimos ? { ultimos_5: fila.ultimos } : {}) } : null,
    historial_contra_top_secret: historial.length ? historial : 'nunca se enfrentaron' };
}
const vistos = new Set();
const rivales = [...partidosHoy, ...jugadosRecientes, ...fixture.slice(0, 6)].filter(m => m.rival && !vistos.has(m.liga + m.rival) && vistos.add(m.liga + m.rival)).map(m => fichaRival(m.liga, m.rival));

const conv = await intentar(() => leerDoc('convocatoria/state'), {});
const coberturas = (await intentar(() => leerDoc('news/injury_cover_stories')))?.players || {};
const bajas = Object.entries(conv.availability || {}).filter(([gt, a]) => PLANTEL.includes(gt) && ['black', 'red'].includes(a?.status)).map(([gt, a]) => {
  const realKey = `${a.note || ''}|${a.returnDate || ''}`;
  return { gt, estado: a.status === 'black' ? 'baja' : 'ausente hoy', regreso: a.returnDate === '9999-12-31' ? 'indefinido' : a.returnDate || null,
    lesion: a.status === 'black' && coberturas[gt]?.realKey === realKey ? coberturas[gt].fakeInjury : null, realKey };
});

const reclutas = await intentar(async () => {
  const r = await (await fetch(FS + 'reclutamiento?pageSize=50', { signal: AbortSignal.timeout(20000) })).json();
  const docs = (r.documents || []).map(d => Object.fromEntries(Object.entries(d.fields || {}).map(([k, v]) => [k, val(v)])));
  return { en_evaluacion: docs.filter(d => ['pendiente', 'en_revision'].includes(d.estado)).map(d => d.posicion || d.puesto || null), aprobados_recientes: docs.filter(d => d.estado === 'aprobado').length };
}, null);

const destacados = (await intentar(() => leerDoc('news/featured_players_history')))?.entries || [];
const estilos = (await intentar(() => leerDoc('news/image_style_history')))?.entries || [];
const premios = (await intentar(() => leerDoc('news/player_of_week_history')))?.winners || [];
const eventos = ((await intentar(() => leerDoc('news/events_log')))?.events || []).filter(e => (e.date || '') >= sumar(HOY, -7));

// Selección / fútbol internacional: titulares de las últimas 36 h (Google News RSS)
const futbolExterno = await intentar(async () => {
  const q = encodeURIComponent('"Selección Argentina" OR "final" Champions OR Libertadores when:1d');
  const xml = await (await fetch(`https://news.google.com/rss/search?q=${q}&hl=es-419&gl=AR&ceid=AR:es-419`, { signal: AbortSignal.timeout(20000) })).text();
  return [...xml.matchAll(/<item>[\s\S]*?<title>([\s\S]*?)<\/title>[\s\S]*?<pubDate>([\s\S]*?)<\/pubDate>/g)].slice(0, 8)
    .map(m => `${new Date(m[2]).toLocaleDateString('sv-SE', { timeZone: TZ })} · ${m[1].replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"')}`);
}, []);

function feriado(f) {
  const [y, m, d] = f.split('-').map(Number);
  const nLunes = (mes, n) => { const p = new Date(Date.UTC(y, mes - 1, 1)).getUTCDay(); return 1 + ((8 - p) % 7) + (n - 1) * 7; };
  const fijos = { '1-1': 'Año Nuevo', '3-24': 'Día de la Memoria', '4-2': 'Malvinas', '5-1': 'Día del Trabajador', '5-25': 'Revolución de Mayo',
    '6-20': 'Día de la Bandera', '7-9': 'Día de la Independencia', '12-8': 'Inmaculada Concepción', '12-25': 'Navidad' };
  if (fijos[`${m}-${d}`]) return fijos[`${m}-${d}`];
  if (m === 8 && d === nLunes(8, 3)) return 'Paso a la Inmortalidad de San Martín';
  if (m === 10 && d === nLunes(10, 2)) return 'Día de la Diversidad Cultural';
  if (m === 11 && d === nLunes(11, 4)) return 'Día de la Soberanía Nacional';
  return null;
}

const LUGAR = { TUNEL: 'túnel', VESTUARIO: 'vestuario', ESTADIO_NOCHE: 'estadio / cancha de noche', ACCION_PARTIDO: 'acción en la cancha', CAMPANA_ESTUDIO: 'estudio', RETRATO_EDITORIAL: 'retrato',
  BANCO: 'banco de suplentes', ENTRENAMIENTO: 'entrenamiento de día', LLUVIA: 'cancha bajo la lluvia', ATARDECER: 'cancha al atardecer', PRECALENTAMIENTO: 'precalentamiento', TRIBUNA_VACIA: 'estadio vacío' };
const diaHoy = new Date(HOY + 'T12:00:00-03:00').getUTCDay();   // 0 domingo … 6 sábado
// Lo que el club ya publicó en redes la última semana (Juan, 2026-11-02: la nota fue un balance justo después de dos
// resúmenes quincenales): títulos de los lotes de aprobar.html con algo publicado en los últimos 7 días
const { leerKV } = await import('./social/lib/aprobaciones.mjs');
const publicadoEnRedes = ((await intentar(() => leerKV('aprobaciones', { lotes: [] })))?.lotes || [])
  .filter(l => l.etapa !== 'musica' && Date.parse(l.publicarA || l.creado || 0) > Date.parse(sumar(HOY, -7)) && l.piezas?.some(p => p.estado === 'publicado'))
  .map(l => `${(l.publicarA || l.creado || '').slice(0, 10)}: ${l.titulo}`);
const DATOS = {
  publicado_en_redes_ultimos_7_dias: publicadoEnRedes,
  hoy: HOY, dia: dia(HOY),
  prioridad: { resultado_obligatorio: jugadosRecientes, partidos_hoy: partidosHoy, feriado: feriado(HOY), es_domingo: diaHoy === 0 },
  partidos_de_la_temporada: partidos, proximos_partidos: fixture,
  rivales,   // ficha de cada rival de hoy / de ayer / de lo que viene: USARLA, la nota es sobre ellos
  // Una liga terminada viene solo en ligas_terminadas (cierre): su tabla ya no es "la tabla" de una competencia en curso
  tabla_espacio_gamer: ligasTerminadas.some(l => l.liga === 'Espacio Gamer') ? 'terminada: ver ligas_terminadas' : tablaEG,
  ligas_terminadas: ligasTerminadas,
  plantel: ROSTER_T5.map(r => ({ gt: r.key, dorsal: r.num, puesto: r.posn })),
  bajas: bajas.map(({ realKey, ...b }) => b), reclutas, eventos_ultimos_7_dias: eventos,
  notas_recientes: topicos.slice(0, 5),
  protagonistas_recientes: [...new Set(destacados.filter(e => e.date >= sumar(HOY, -7)).map(e => e.player))],
  tomas_recientes: estilos.filter(e => e.toma).slice(0, 3).map(e => e.toma),
  // Juan, 2026-10-27: "si noto algo repetido ya no sirve" (el 26 y el 27 salió el equipo en el túnel). Lugar de la foto
  // de cada día reciente + la escena que se pidió: la de hoy tiene que ser otra cosa.
  escenas_recientes: estilos.filter(e => e.date >= sumar(HOY, -7) && e.date < HOY).map(e => `${e.date}: ${LUGAR[e.style] || e.style}${e.n ? `, ${e.n} jugador${e.n === 1 ? '' : 'es'}` : ''}${e.plano ? `, cámara ${e.plano}` : ''}`),
  imagenes_recientes: topicos.filter(t => t.escena && t.date < HOY).slice(0, 5).map(t => `${t.date}: ${t.escena}`),
  premio_ultimos_30_dias: premios.filter(w => w.date >= sumar(HOY, -30)).map(w => w.player),
  futbol_externo: futbolExterno,
};

// Sábado sin partido ayer ni hoy: no hay nota (el resumen semanal lo publica otro proceso, decisión del 2026-10-09)
if (diaHoy === 6 && !jugadosRecientes.length && !partidosHoy.length && !FORZAR) { log('Sábado sin partidos: no hay nota (sale el resumen semanal).'); process.exit(0); }

// ── 2. Escritura ─────────────────────────────────────────────────────────────
// la nota que se corrige (el Worker no borra el borrador al pedir una corrección); sin ella, se rehace como siempre
// --nota <archivo.json> (con --prueba y --fecha): corrige una nota guardada que ya no está en news/draft (2026-11-20:
// quedaron pendientes las notas del 19 y del 20 y el borrador solo guarda una). El resultado queda en pruebas/.
const notaArchivo = argv.includes('--nota') ? JSON.parse(fs.readFileSync(argv[argv.indexOf('--nota') + 1], 'utf8')) : null;
const notaActual = !CORREGIR ? null : notaArchivo?.date === HOY && Array.isArray(notaArchivo.body) ? notaArchivo
  : draftHoy?.date === HOY && Array.isArray(draftHoy.body) ? draftHoy : null;
const pedidoCorreccion = !notaActual ? '' : `\n\n## El editor pide correcciones a la nota de hoy\n${MOTIVO || '(sin detalle: revisá la nota contra los datos de arriba y corregí lo que no coincida)'}\n\nNota actual:\n`
  + JSON.stringify({ angulo: topicos.find(t => t.date === HOY)?.angle || null, category: notaActual.category, title: notaActual.title, excerpt: notaActual.excerpt,
    body: notaActual.body, shareCaption: notaActual.shareCaption, shareCaptions: notaActual.shareCaptions, tituloImagen: notaActual.tituloImagen, carrusel: notaActual.carrusel, imageBrief: notaActual.imageBrief, toma: notaActual.toma })
  + `\n\nDevolvé esta misma nota corregida, en el formato de siempre: mismo ángulo y estructura; cambiá lo que pide el editor y lo que los datos de arriba contradigan (también en el copete y los textos para redes), y dejá el resto como está. `
  + (FOTO === 'mantener' ? 'La foto no cambia: devolvé "imageBrief" y "toma" iguales.\n' : 'La foto se rehace: actualizá "imageBrief" y "toma" si el pedido lo necesita.\n');
const reglasExtra = fs.readFileSync(path.join(ROOT, 'docs/conocimiento/reglas-noticia-diaria.md'), 'utf8').replace(/^# .*\n+/, '').replace(/^La noticia diaria la escribe[^\n]*\n+/m, '');
const encargo = fs.readFileSync(path.join(ROOT, 'scripts/noticia-diaria-encargo.md'), 'utf8')
  .replace('{{HOY}}', HOY).replace('{{DIA}}', dia(HOY)).replace('{{REGLAS_EXTRA}}', reglasExtra).replace('{{SABADO}}', '')
  .replace('{{DATOS}}', JSON.stringify(DATOS, null, 1))
  // --motivo: lo que Juan pidió al tocar "Rehacer" en aprobar.html (watch-regen.ps1 lo pasa)
  + (pedidoCorreccion || MOTIVO ? pedidoCorreccion || `\n\n## El editor rechazó la nota anterior de hoy y pide otra\n${MOTIVO}\nLa nota rechazada fue: "${draftPrevio?.title || ''}". Escribí una nota distinta: otro ángulo, otro título.\n` : '');

// Controles: lo que antes el agente tenía que verificar a mano
const exJugadores = [...new Set(SEED_MATCHES.flatMap(m => (m.players || []).map(p => p.matched)).filter(g => g && !PLANTEL.includes(g)))]
  .filter(g => g.length > 4 && !PLANTEL.some(p => p.toLowerCase() === g.toLowerCase()));
const TOMAS = ['FESTEJO_GOL', 'ACCION_GOL', 'PITAZO_FINAL', 'SALUDO_HINCHADA', 'TUNEL_VUELTA', 'VESTUARIO_FESTEJO', 'FIGURA_RETRATO'];
const plano = s => String(s).replace(/<[^>]+>/g, '');
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
function controlar(n) {
  const err = [];
  for (const k of ['angulo', 'category', 'title', 'excerpt', 'body', 'shareCaption', 'shareCaptions', 'imageBrief']) if (!n[k]) err.push(`falta "${k}"`);
  if (err.length) return err;
  if (!Array.isArray(n.body)) return ['"body" tiene que ser una lista'];
  const parrafos = n.body.filter(b => typeof b === 'string');
  if (parrafos.length < 3 || parrafos.length > 6) err.push(`el cuerpo tiene ${parrafos.length} párrafos (van de 3 a 6)`);
  if (!n.body[1]?.specs) err.push('el segundo elemento del cuerpo tiene que ser {"specs": …}');
  if (n.body.filter(b => b?.quote).length > 1) err.push('más de una cita');
  for (const b of n.body.filter(b => b && typeof b === 'object')) {
    const extra = Object.keys(b).filter(k => !['specs', 'h', 'quote', 'by', 'pair', 'caption'].includes(k));
    if (extra.length) err.push(`bloque no permitido: ${extra.join(', ')}`);
    for (const u of b.pair || []) { const g = (u.match(/plantel-t4\/(.+)\.webp$/) || [])[1]; if (!u.startsWith(MEDIA + 'logos/noticias/plantel-t4/') || !PLANTEL.includes(g)) err.push(`foto inválida en pair: ${u}`); }
  }
  const textos = [n.title, ...n.body.map(b => typeof b === 'string' ? b : [b.h, b.quote, ...(b.specs || []).map(s => s[1])].filter(Boolean).join(' '))].map(plano);
  const largo = textos.join('').length;
  if (largo > 2100) err.push(`la nota tiene ${largo} caracteres (máximo 2100): recortá`);
  const todo = [n.title, n.excerpt, ...textos, n.shareCaption, ...Object.values(n.shareCaptions || {})].map(plano).join('\n');
  for (const g of exJugadores) if (new RegExp(`\\b${g.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(todo)) err.push(`"${g}" no está en el plantel actual`);
  for (const p of n.protagonistas || []) if (!PLANTEL.includes(p)) err.push(`protagonista "${p}" no es un gamertag del plantel`);
  const liga = todo.match(/\b(?:la|el|del|al)\s+(?:VPN|VPUG|11x11|Espacio Gamer)\b|\b(?:VPN|VPUG|Espacio Gamer)\s+T\d\b|\b11x11\b|\bT[1-4]\b|\b(?:VPN|VPUG|Espacio Gamer)\s+(?:gan|perd|empat|cay)/i);
  if (liga) err.push(`ligas: "${liga[0]}" (sin artículo, sin sufijo de temporada, la de esta temporada es Espacio Gamer, el sujeto es el club)`);
  const ds = todo.match(/\b(?:la|se la)\s+(?:pone|puso|mete|metió|mandó adentro|dio|empujó|clavó)\b/i);
  if (ds) err.push(`posible doble sentido: "${ds[0]}"`);
  for (const m of todo.matchAll(/\b(lunes|martes|miércoles|jueves|viernes|sábado|domingo)\s+(\d{1,2})\/(\d{1,2})\b/gi)) {
    const f = `${HOY.slice(0, 4)}-${m[3].padStart(2, '0')}-${m[2].padStart(2, '0')}`;
    if (DIAS[new Date(f + 'T12:00:00-03:00').getUTCDay()] !== m[1].toLowerCase()) err.push(`"${m[0]}": el ${m[2]}/${m[3]} es ${dia(f)}`);
  }
  if (/\p{Extended_Pictographic}/u.test(textos.join(''))) err.push('emojis en el cuerpo');
  if (plano(n.imageBrief).length > 300) err.push(`imageBrief de ${plano(n.imageBrief).length} caracteres (máximo 300)`);
  if (!/cancha de noche|estadio|t[úu]nel|vestuario|estudio|banco|entrenamiento|lluvia|atardecer|precalentamiento/i.test(n.imageBrief)) err.push('el imageBrief no nombra el lugar (cancha de noche, estadio, túnel, vestuario, estudio, banco de suplentes, entrenamiento, lluvia, atardecer, precalentamiento o estadio vacío)');
  if (n.toma && !TOMAS.includes(n.toma)) err.push(`toma "${n.toma}" no existe`);
  const estiloHoy = styleFromBrief({ imageBrief: n.imageBrief })?.id;
  const usados = estilos.filter(e => e.date >= sumar(HOY, -3) && e.date < HOY).map(e => e.style);
  if (estiloHoy && usados.includes(estiloHoy)) err.push(`la foto vuelve a ser en ${LUGAR[estiloHoy] || estiloHoy}, que ya se usó en los últimos 3 días (${[...new Set(usados.map(u => LUGAR[u] || u))].join(', ')}): elegí otro lugar y otra composición`);
  if (n.toma && DATOS.tomas_recientes.includes(n.toma) && !(notaActual && FOTO === 'mantener')) err.push(`toma "${n.toma}" repetida (recientes: ${DATOS.tomas_recientes.join(', ')})`);
  const ini = t => plano(t).toUpperCase().replace(/[^A-ZÁÉÍÓÚÑ0-9 ]/g, '').split(/\s+/).slice(0, 3).join(' ');
  const parecido = topicos.slice(0, 5).find(t => t.date < HOY && ini(t.title) === ini(n.title));
  if (parecido) err.push(`el título empieza igual que el de ${parecido.date} ("${parecido.title}"): buscá otro enganche, con el rival y el dato que importa, sin "DOBLE FECHA"`);
  if (/^doble fecha/i.test(plano(n.title))) err.push('el título no puede arrancar con "DOBLE FECHA": ya se usó demasiado');
  // 2026-11-02: un balance justo después de los resúmenes quincenales es "demasiado similar"
  const resumen = publicadoEnRedes.find(t => /resumen|quincen|15 d[ií]as|balance|n[uú]meros|semana/i.test(t));
  if (resumen && (n.angulo === 'BALANCE' || /balance|resumen|tras \w+ fechas/i.test(n.title))) err.push(`esta semana ya salió un resumen ("${resumen}"): hoy no va un balance ni un repaso de resultados; elegí otro ángulo`);
  if (['PREVIA', 'RESULTADO'].includes(n.angulo)) {
    const objetivo = (n.angulo === 'PREVIA' ? partidosHoy : jugadosRecientes.filter(m => !String(m.resultado).startsWith('no cargado'))).map(m => m.rival);
    const sinRival = objetivo.filter(r => { const w = norm(r).split(' ').filter(x => x.length > 2 && !['esports', 'esp'].includes(x)); return !w.some(x => norm(todo).includes(x)); });
    if (sinRival.length) err.push(`la nota no habla de: ${sinRival.join(', ')}. Cada rival lleva su dato (puesto, puntos, cómo viene, historial contra Top Secret) de DATOS.rivales`);
  }
  if (String(n.shareCaption).length > 280) err.push('shareCaption de más de 280 caracteres');
  // Redes (2026-11-26, scripts/lib/reglas-redes.mjs): gancho en los 125 caracteres del feed, 3 hashtags, sin rayas ni
  // muletillas, tituloImagen corto y el carrusel clave → ideas → resumen → acción.
  if (!n.tituloImagen) err.push('sin "tituloImagen" (título de la foto, 6 palabras o menos)');   // no "falta …": eso descarta la nota
  err.push(...controlarTextos(n), ...controlarCarrusel(n.carrusel));
  const textoCarrusel = JSON.stringify(n.carrusel || []);
  for (const g of exJugadores) if (new RegExp(`\\b${g.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(textoCarrusel)) err.push(`carrusel: "${g}" no está en el plantel actual`);
  // X lleva además el link de la nota (cuenta 23): el texto, hasta 257 para no pasar de 280 (2026-11-18: antes no se
  // controlaba). TikTok usa shareCaption (más de 300 se corta en la app).
  const largoX = [...String(n.shareCaptions?.x || '')].length;
  if (largoX > 257) err.push(`shareCaptions.x tiene ${largoX} caracteres: máximo 257 (X suma el link de la nota, que cuenta 23)`);
  if (jugadosRecientes.length && n.angulo !== 'RESULTADO') err.push('ayer hubo partidos oficiales: la nota tiene que ser RESULTADO');
  if (!jugadosRecientes.length && partidosHoy.length && n.angulo !== 'PREVIA') err.push('hoy hay partido: la nota tiene que ser PREVIA');
  if (n.angulo === 'PREMIO_INTERNO' && diaHoy !== 0) err.push('PREMIO_INTERNO es solo los domingos');
  return err;
}

const sacar = t => JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
let mejor = null;
const motores = [['claude', 3], ['local', 2]];
escribir: for (const [motor, vueltas] of motores) {
  let pedido = encargo;
  for (let i = 1; i <= vueltas; i++) {
    try {
      log(`Escribiendo (${motor === 'claude' ? 'Claude' : 'modelo local'}, vuelta ${i})…`);
      const texto = motor === 'claude' ? claude(pedido) : (await ollama(pedido, { json: true, temperatura: 0.7 })).texto;
      const n = sacar(texto);
      if (n.sin_nota) { log('El modelo dice que hoy no corresponde nota.'); process.exit(0); }
      const err = controlar(n);
      if (!mejor || err.length < mejor.err.length) mejor = { n, err, motor };
      if (!err.length) { if (motor === 'claude' && i === 1) guardarEjemplo('noticia-diaria', encargo, JSON.stringify(n)); break escribir; }
      log(`  a corregir: ${err.join(' · ')}${err.some(e => e.startsWith('falta "')) ? ` (claves recibidas: ${Object.keys(n).join(', ') || 'ninguna'})` : ''}`);
      pedido = `${encargo}\n\n## Tu respuesta anterior\n${JSON.stringify(n)}\n\n## Corregí esto y devolvé el JSON completo de nuevo\n- ${err.join('\n- ')}`;
    } catch (e) {
      log(`  ${motor}: ${e.message.slice(0, 300)}`);
      if (/out of extra usage|usage limit|fetch failed|ECONNREFUSED|ENOENT/i.test(e.message)) break;
    }
  }
}
// Con avisos de estilo la nota se guarda (Juan la revisa); sin título/cuerpo no: es un borrador vacío que encima
// frenaba los reintentos del día (28/10, "undefined").
const incompleta = mejor?.err.some(e => /^falta "|^"body" tiene/.test(e));
if (!mejor || incompleta) { log(`ERROR: ningún motor pudo escribir la nota${incompleta ? ` (la mejor vino incompleta: ${mejor.err.join(' · ')})` : ''}. Se reintenta en el próximo horario de la tarea.`); process.exit(1); }
const { n, err, motor } = mejor;

// ── 3. Guardado ──────────────────────────────────────────────────────────────
const draft = { id: `auto-${HOY}`, generatedAt: new Date().toISOString(), category: n.category, title: n.title, date: HOY, dateLabel: dateLabel(HOY),
  excerpt: n.excerpt, body: n.body, shareCaption: n.shareCaption, shareCaptions: n.shareCaptions, tituloImagen: n.tituloImagen || null, carrusel: n.carrusel || null, imageBrief: n.imageBrief, toma: n.toma || null,
  imagePost: null, imageStory: null, image: null, canvaDesignId: null, canvaStoryDesignId: null, status: 'draft',
  escritoPor: motor === 'claude' ? 'claude-opus' : 'local', ...(err.length ? { avisos: err } : {}) };
// Corrección con la misma foto: se copian las imágenes de la nota anterior y rearmarLote le avisa a la PC
// (watch-regen.ps1) que rehaga el lote de aprobar.html con el texto nuevo. Con foto nueva quedan en null y la PC la genera.
if (notaActual) {
  draft.correccion = { motivo: MOTIVO, foto: FOTO, at: draft.generatedAt };
  if (FOTO === 'mantener' && notaActual.imagePost) {
    for (const k of ['imagePost', 'imageStory', 'image', 'canvaDesignId', 'canvaStoryDesignId', 'imageBrief', 'toma', 'imagenesExtra', 'pieRedes'])
      if (notaActual[k] !== undefined) draft[k] = notaActual[k];
    draft.rearmarLote = true;
  }
}
if (PRUEBA) {
  fs.mkdirSync(path.join(ROOT, 'pruebas'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'pruebas/noticia-diaria.json'), JSON.stringify({ angulo: n.angulo, protagonistas: n.protagonistas, ...draft }, null, 2));
  log(`PRUEBA: "${n.title}" (${n.angulo}, ${motor}) → pruebas/noticia-diaria.json${err.length ? ' · avisos: ' + err.join(' · ') : ''}`);
  process.exit(0);
}
await escribirDoc('news/draft', { data: JSON.stringify(draft) });
const conHoy = (lista, nuevos, max) => [...nuevos, ...lista.filter(e => e.date !== HOY)].slice(0, max);
await escribirDoc('news/recent_topics', { entries: conHoy(topicos, [{ date: HOY, angle: n.angulo, title: n.title, escena: n.imageBrief }], 5) });
if (n.protagonistas?.length) await escribirDoc('news/featured_players_history', { entries: conHoy(destacados, n.protagonistas.filter(p => PLANTEL.includes(p)).map(player => ({ player, date: HOY })), 40) });
const cobertura = {};
for (const b of bajas.filter(b => b.estado === 'baja')) {
  const lesion = b.lesion || n.lesiones?.[b.gt];
  if (lesion) cobertura[b.gt] = { fakeInjury: lesion, realKey: b.realKey };
}
await escribirDoc('news/injury_cover_stories', { players: cobertura });
if (n.angulo === 'PREMIO_INTERNO' && PLANTEL.includes(n.premio)) await escribirDoc('news/player_of_week_history', { winners: [{ player: n.premio, date: HOY }, ...premios.filter(w => w.date >= sumar(HOY, -35))] });
log(`✓ Borrador de hoy: "${n.title}" (${n.angulo}, ${motor === 'claude' ? 'Claude' : 'modelo local'})${err.length ? ' · AVISOS: ' + err.join(' · ') : ''}`);

// Imágenes: la tarea de las 06:10 espera el borrador hasta las 06:55. Si la nota salió después (un reintento), se lanzan
// acá. Con --forzar no: el botón "regenerar" (watch-regen.ps1) genera las imágenes él mismo.
// En la nube (GitHub Actions, desde 2026-11-11) tampoco: la PC ve el borrador sin imágenes y las genera (watch-regen.ps1).
const ahora = new Date().toLocaleTimeString('sv-SE', { timeZone: TZ, hour12: false }).slice(0, 5);
if (!FORZAR && ahora > '06:55' && process.env.GITHUB_ACTIONS !== 'true') {
  const { spawn } = await import('child_process');
  spawn('wscript.exe', [path.join(ROOT, 'scripts', 'run-daily-images-hidden.vbs')], { detached: true, stdio: 'ignore' }).unref();
  log('Imágenes lanzadas (run-daily-images).');
}
