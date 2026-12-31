#!/usr/bin/env node
// Producción automática de las ideas aprobadas (pedido de Juan, 2026-10-14): cuando Juan aprueba una idea en
// aprobar.html ("Ideas para la próxima semana"), esta PC la produce sola (imágenes, video con voz, carrusel, textos
// de cada red) y la deja en "Visto bueno final". La produce Claude Code sin supervisión con el encargo de
// scripts/social/producir-encargo.md; cada idea guarda su estado en `produccion` (se ve en aprobar.html).
//
//   node scripts/social/producir.mjs                   → lo llama watch-regen.ps1 cada minuto: si hay una idea por
//                                                        producir y nada en curso, lanza la producción en 2º plano
//   node scripts/social/producir.mjs --estado          → ideas aprobadas y su estado de producción
//   node scripts/social/producir.mjs --pausar|--reanudar
//   node scripts/social/producir.mjs --manual <lote> <idea>    → no producirla sola (se hace a mano)
//   node scripts/social/producir.mjs --reintentar <lote> <idea> → volver a ponerla en la cola
//   node scripts/social/producir.mjs --trabajar <lote> <idea>   → producirla ya, en primer plano
//
// No arranca lunes a jueves de 21:00 a 00:45 (vivo): lo aprobado en ese rato espera y empieza después.
//
// «Crear contenido» (Juan, 2026-12-31, sin freno): el botón de aprobar.html pide una pieza y «Seguir creando» las pide
// una atrás de otra hasta desmarcarlo. Si no hay ninguna idea aprobada esperando, el watcher lanza --idear: una sesión
// de Claude inventa UNA idea (scripts/social/idear-encargo.md) y la deja aprobada en el lote viral-boton-AAAA-MM; el
// watcher la produce después como cualquier idea aprobada. Orden y estado en KV (`crear_orden` lo escribe la página,
// `crear_estado` solo esta PC). El candado (.produccion.lock) es el mismo que usa Redes de Juan Martinez
// (PracticeMCS/scripts/redes/crear.mjs): de a una pieza por vez entre los dos proyectos, alternando si los dos piden.
// Estados: produciendo · esperando (ChatGPT sin cupo: reintenta a las 3 h) · lista (lote nuevo para aprobar) ·
// error (reintenta una vez a la hora; después queda para revisar) · manual.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawn, spawnSync } from 'child_process';
import { ROOT } from '../lib/env.mjs';
import { leer, actualizarPieza, abrirAprobaciones, leerKV, guardarKV, agregarLote } from './lib/aprobaciones.mjs';

const DIR = path.join(ROOT, 'fuentes/redes');
const LOCK = path.join(DIR, '.produccion.lock');
const PAUSA = path.join(DIR, '.produccion-pausada');
const LOG = path.join(ROOT, 'scripts/produccion-redes.log');
const CLAUDE = [path.join(os.homedir(), '.local/bin/claude.exe'), path.join(os.homedir(), 'AppData/Roaming/npm/claude.cmd')].find(fs.existsSync) || 'claude';
const HORA = 3600000;
const log = m => console.log(`${new Date().toLocaleString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' })} [producir] ${m}`);
fs.mkdirSync(DIR, { recursive: true });

const vivo = pid => { try { process.kill(pid, 0); return true; } catch { return false; } };
const enCurso = () => { try { const pid = Number(fs.readFileSync(LOCK, 'utf8')); return pid && vivo(pid) ? pid : 0; } catch { return 0; } };
// Toma el candado de forma atómica (lo comparten las dos producciones); uno de un proceso que ya no existe se libera.
function tomarLock() {
  for (let i = 0; i < 2; i++) {
    try { fs.writeFileSync(LOCK, String(process.pid), { flag: 'wx' }); return true; }
    catch { const pid = enCurso(); if (pid === process.pid) return true; if (pid) return false; fs.rmSync(LOCK, { force: true }); }
  }
  return false;
}
// Turnos entre Top Secret ('ts') y Juan Martinez ('jm') cuando los dos tienen el botón pidiendo: { ultimo, quiere: { ts, jm } }
const TURNO = path.join(DIR, '.produccion-turno.json');
const leerTurno = () => { try { return JSON.parse(fs.readFileSync(TURNO, 'utf8')); } catch { return {}; } };
const anotarTurno = cambios => { const t = leerTurno(); fs.writeFileSync(TURNO, JSON.stringify({ ...t, ...cambios, quiere: { ...t.quiere, ...cambios.quiere } })); };
const BOTON = /^viral-boton-/;
const finalIdea = p => ['lista', 'manual'].includes(p.produccion?.estado) || (p.produccion?.estado === 'error' && (p.produccion.reintentos || 0) >= 2);
// Estado para aprobar.html: se escribe al cambiar algo y, como latido, cada 10 minutos (el KV gratis tiene ~1000 escrituras por día).
async function estadoCrear(cambios = {}, { latido = false } = {}) {
  const e = await leerKV('crear_estado', {});
  const nuevo = { ...e, ...cambios };
  const igual = Object.keys(cambios).every(k => JSON.stringify(e[k]) === JSON.stringify(cambios[k]));
  if (igual && (!latido || Date.now() - Date.parse(e.visto || 0) < 10 * 60000)) return e;
  nuevo.visto = new Date().toISOString();
  await guardarKV('crear_estado', nuevo);
  return nuevo;
}
const fechaDe = l => (l.id.match(/\d{4}-\d{2}-\d{2}/) || [new Date().toISOString().slice(0, 10)])[0];
// No arrancar una producción (render y ChatGPT, pesados) cerca del vivo: lunes a jueves desde las 21:00 hasta las 00:45.
function cercaDelVivo(d = new Date()) {
  const min = d.getHours() * 60 + d.getMinutes(), dia = d.getDay();
  return (dia >= 1 && dia <= 4 && min >= 21 * 60) || (dia >= 2 && dia <= 5 && min < 45);
}

// ¿Esta idea está para producir ahora?
function toca(p, ahora) {
  if (p.decision !== 'aprobada') return false;
  const pr = p.produccion;
  if (!pr) return true;
  if (pr.estado === 'esperando') return ahora >= Date.parse(pr.reintentarDesde || 0);
  if (pr.estado === 'error') return (pr.reintentos || 0) < 2 && ahora >= Date.parse(pr.reintentarDesde || 0);
  if (pr.estado === 'produciendo') return !enCurso() && ahora - Date.parse(pr.desde || 0) > 10 * 60000;   // se cortó (reinicio de la PC)
  return false;
}
const ideas = data => data.lotes.filter(l => l.etapa === 'guion').sort((a, b) => a.creado.localeCompare(b.creado))
  .flatMap(l => l.piezas.map(p => ({ l, p })));

const [modo, loteId, ideaId] = process.argv.slice(2);

if (modo === '--estado') {
  const data = await leer();
  for (const { l, p } of ideas(data).filter(x => x.p.decision === 'aprobada')) {
    const pr = p.produccion || {};
    console.log(`${l.id} · ${p.id.padEnd(14)} ${(pr.estado || 'en cola').padEnd(12)} ${pr.lote || pr.motivo || ''}`);
  }
  console.log(fs.existsSync(PAUSA) ? 'Producción automática: PAUSADA' : 'Producción automática: activa', enCurso() ? `(produciendo, PID ${enCurso()})` : '');
} else if (modo === '--pausar') { fs.writeFileSync(PAUSA, new Date().toISOString()); log('Pausada.'); }
else if (modo === '--reanudar') { fs.rmSync(PAUSA, { force: true }); log('Reanudada.'); }
else if (modo === '--manual') { await actualizarPieza(loteId, ideaId, { produccion: { estado: 'manual', desde: new Date().toISOString() } }); log(`${loteId} · ${ideaId}: manual.`); }
else if (modo === '--reintentar') { await actualizarPieza(loteId, ideaId, { produccion: null }); log(`${loteId} · ${ideaId}: de nuevo en la cola.`); }
else if (modo === '--trabajar') await trabajar(loteId, ideaId);
else if (modo === '--idear') await idear();
else if (!fs.existsSync(PAUSA) && !enCurso() && !cercaDelVivo()) {
  // Modo watcher: barato (una lectura de KV) y sale enseguida; la producción corre aparte.
  const data = await leer();
  const sig = ideas(data).find(({ p }) => toca(p, Date.now()));
  if (sig) {
    log(`${sig.l.id} · ${sig.p.id}: arranca la producción.`);
    lanzar(['--trabajar', sig.l.id, sig.p.id]);
  } else await vigilarCrear(data);
} else if (!fs.existsSync(PAUSA)) {
  // produciendo (acá o en Redes de Juan Martinez) o en el vivo: solo el latido, para que la página sepa que la PC sigue
  const o = await leerKV('crear_orden', {}).catch(() => ({}));
  if (o.seguir || (o.pedidos || 0) > 0) await estadoCrear(enCurso() ? {} : { creando: false, motivo: 'en pausa durante el vivo (sigue a las 00:45)' }, { latido: true }).catch(() => {});
}

function lanzar(args) {
  const out = fs.openSync(LOG, 'a');
  spawn(process.execPath, [path.join(ROOT, 'scripts/social/producir.mjs'), ...args],
    { cwd: ROOT, detached: true, stdio: ['ignore', out, out], windowsHide: true }).unref();
}

// ¿Hay que inventar una idea nueva para «Crear contenido»?
async function vigilarCrear(data) {
  const orden = await leerKV('crear_orden', {}), est = await leerKV('crear_estado', {});
  const cola = (orden.pedidos || 0) - (est.atendidos || 0);
  if (!orden.seguir && cola <= 0) { if (est.creando || est.esperaHasta) await estadoCrear({ creando: false, esperaHasta: null, motivo: null }); return; }
  const boton = ideas(data).filter(x => BOTON.test(x.l.id));
  // la idea del botón que todavía no terminó (esperando cupo o un reintento): se espera a que la produzca el paso de arriba
  const abierta = boton.find(({ p }) => p.decision === 'aprobada' && !finalIdea(p));
  if (abierta) {
    const pr = abierta.p.produccion || {};
    return estadoCrear({ creando: false, titulo: abierta.p.formato, esperaHasta: ['esperando', 'error'].includes(pr.estado) ? pr.reintentarDesde || null : null, motivo: pr.motivo || null }, { latido: true });
  }
  // las dos últimas fallaron del todo: algo está roto, se espera 3 h para no gastar cupo toda la noche
  const ult = boton.slice(-2);
  if (ult.length === 2 && ult.every(({ p }) => p.produccion?.estado === 'error')) {
    const hasta = Date.parse(ult[1].p.produccion.hasta || 0) + 3 * HORA;
    if (Date.now() < hasta) return estadoCrear({ creando: false, esperaHasta: new Date(hasta).toISOString(), motivo: `fallaron las dos últimas (${String(ult[1].p.produccion.motivo || '').slice(0, 120)})` }, { latido: true });
  }
  if (est.esperaHasta && Date.now() < Date.parse(est.esperaHasta)) return estadoCrear({}, { latido: true });
  // una pieza tarda una hora o más: no arrancar una nueva si terminaría pegada al vivo
  if (cercaDelVivo(new Date(Date.now() + 2 * HORA))) return estadoCrear({ creando: false, esperaHasta: null, motivo: null }, { latido: true });
  // turnos con Redes de Juan Martinez
  const t = leerTurno(), jm = t.quiere?.jm && Date.now() - Date.parse(t.quiere.jm) < 20 * 60000;
  anotarTurno({ quiere: { ts: new Date().toISOString() } });
  if (jm && t.ultimo === 'ts') return estadoCrear({ creando: false, esperaHasta: null, motivo: 'le toca a Juan Martinez' }, { latido: true });
  log('Crear contenido: arranca una idea nueva.');
  lanzar(['--idear']);
}

async function conReintento(fn, veces = 3) {
  for (let i = 1; ; i++) {
    try { return await fn(); } catch (e) {
      if (i >= veces) throw e;
      await new Promise(r => setTimeout(r, 3000 * i));
    }
  }
}

async function trabajar(loteId, ideaId) {
  if (!tomarLock()) return log('Ya hay una producción en curso.');
  let deBoton = false;
  try {
    const data = await leer();
    const l = data.lotes.find(x => x.id === loteId), p = l?.piezas.find(x => x.id === ideaId);
    if (!p) throw new Error(`No existe la idea ${loteId} · ${ideaId}`);
    deBoton = BOTON.test(loteId);
    if (deBoton) await estadoCrear({ creando: true, titulo: p.formato, desde: new Date().toISOString(), esperaHasta: null, motivo: null }).catch(() => {});
    const previo = p.produccion || {};
    const loteFinal = previo.lote || `viral-${ideaId}-${fechaDe(l)}`;
    await actualizarPieza(loteId, ideaId, { produccion: { ...previo, estado: 'produciendo', desde: new Date().toISOString(), lote: loteFinal, motivo: null } });
    log(`${loteId} · ${ideaId}: produciendo → ${loteFinal}`);

    let encargo = fs.readFileSync(path.join(ROOT, 'scripts/social/producir-encargo.md'), 'utf8');
    const vars = { LOTE: loteId, IDEA: ideaId, GUION: JSON.stringify({ formato: p.formato, ...p.guion }, null, 2),
      COMENTARIOS: (p.texto || '').trim() || '(sin comentarios)', SCRIPT: `${fechaDe(l)}-${ideaId}`, CARPETA: `viral/${ideaId}`, LOTE_FINAL: loteFinal };
    for (const [k, v] of Object.entries(vars)) encargo = encargo.replaceAll(`{{${k}}}`, v);
    if (fs.existsSync(path.join(ROOT, `scripts/social/piezas/${vars.SCRIPT}.mjs`)))
      encargo += `\n\n## Ya hubo un intento anterior\nExisten scripts/social/piezas/${vars.SCRIPT}.mjs y fuentes/redes/${vars.CARPETA}/. Retomá desde ahí lo que esté bien, sin rehacerlo ni gastar imágenes de nuevo.\n`;

    // Modelo por nombre completo: el alias de este Claude Code puede apuntar a uno viejo (ver scripts/lib/ia.mjs).
    const correr = () => spawnSync(CLAUDE, ['-p', '--model', 'claude-opus-5-5', '--output-format', 'json', '--permission-mode', 'acceptEdits', '--allowedTools', 'Bash Read Write Edit Glob Grep'], {
      cwd: ROOT, input: encargo, encoding: 'utf8', timeout: 4 * HORA, maxBuffer: 64 * 1024 * 1024, shell: CLAUDE.endsWith('.cmd'), windowsHide: true,
    });
    let r = correr();
    // El claude.exe no se autoactualiza en modo -p (la noticia del 28/10 cayó por eso): se actualiza una vez y se reintenta.
    if (/does not support this model|or newer is required|claude update/i.test(`${r.stdout || ''}${r.stderr || ''}`.slice(0, 2000))) {
      log('Claude Code desactualizado: corriendo "claude update"…');
      spawnSync(CLAUDE, ['update'], { encoding: 'utf8', timeout: 5 * 60000, shell: CLAUDE.endsWith('.cmd'), windowsHide: true });
      r = correr();
    }
    let fin;
    try {
      const j = JSON.parse(r.stdout), res = j.result || '';
      // Sin cupo, Claude "responde" igual con el aviso como texto ("You've hit your 5-hour limit", 2026-11-06): se espera
      // como con ChatGPT, no gasta un reintento.
      if (j.api_error_status === 429 || (res.length < 400 && /usage limit|out of (extra )?usage|hit your .*limit|limit (will )?reset|rate limit/i.test(res))) fin = { estado: 'esperando-chatgpt', motivo: `Claude sin cupo: ${res.slice(0, 200)}` };
      else fin = JSON.parse(res.slice(res.lastIndexOf('{"estado"'), res.lastIndexOf('}') + 1));
    } catch {
      fin = { estado: 'error', motivo: r.error?.code === 'ETIMEDOUT' ? 'Pasaron las 4 horas sin terminar'
        : `Claude terminó sin respuesta válida (código ${r.status}${r.error ? ', ' + r.error.message : ''}): ${(r.stdout || r.stderr || '').slice(-300)}` };
    }

    // spawnSync bloquea horas y la conexión que quedó abierta vence: el primer fetch de después falla con "fetch failed"
    // y pisaba como error una pieza ya producida (2026-11-06, 5 ideas). Se reintenta, y lo que manda es que el lote exista.
    const ahora = Date.now(), base = { lote: loteFinal, hasta: new Date(ahora).toISOString() };
    if (fin.estado !== 'lista' && (await conReintento(leer)).lotes.some(x => x.id === loteFinal)) fin = { estado: 'lista', resumen: 'El lote quedó cargado aunque el proceso no terminó de responder.' };
    if (fin.estado === 'lista') {
      await conReintento(() => actualizarPieza(loteId, ideaId, { produccion: { ...base, estado: 'lista', resumen: fin.resumen || '' } }));
      log(`${ideaId}: lista → ${loteFinal}. ${fin.resumen || ''}`);
      abrirAprobaciones();   // solo con APROBAR_ABRIR=1 (Juan aprueba desde otra PC)
    } else if (fin.estado === 'esperando-chatgpt') {
      await conReintento(() => actualizarPieza(loteId, ideaId, { produccion: { ...base, estado: 'esperando', motivo: fin.motivo || 'ChatGPT sin cupo', reintentarDesde: new Date(ahora + 3 * HORA).toISOString() } }));
      log(`${ideaId}: ${fin.motivo || 'ChatGPT sin cupo'}. Reintenta en 3 h.`);
    } else {
      const reintentos = (previo.reintentos || 0) + 1;
      await conReintento(() => actualizarPieza(loteId, ideaId, { produccion: { ...base, estado: 'error', motivo: String(fin.motivo || 'error').slice(0, 500), reintentos, reintentarDesde: new Date(ahora + HORA).toISOString() } }));
      log(`${ideaId}: ERROR (${reintentos}/2) ${fin.motivo}`);
    }
  } catch (e) {
    log(`ERROR ${e.message}`);
    await actualizarPieza(loteId, ideaId, { produccion: { estado: 'error', motivo: e.message.slice(0, 500), reintentos: 2 } }).catch(() => {});
  } finally {
    if (deBoton) await estadoCrear({ creando: false }).catch(() => {});
    fs.rmSync(LOCK, { force: true });
  }
}

// Corre una sesión de Claude Code sin supervisión con un encargo. Devuelve el JSON final, o un estado de espera/error.
function correrClaude(encargo, herramientas, horas = 4) {
  const correr = () => spawnSync(CLAUDE, ['-p', '--model', 'claude-opus-5-5', '--output-format', 'json', '--permission-mode', 'acceptEdits', '--allowedTools', herramientas], {
    cwd: ROOT, input: encargo, encoding: 'utf8', timeout: horas * HORA, maxBuffer: 64 * 1024 * 1024, shell: CLAUDE.endsWith('.cmd'), windowsHide: true,
  });
  let r = correr();
  if (/does not support this model|or newer is required|claude update/i.test(`${r.stdout || ''}${r.stderr || ''}`.slice(0, 2000))) {
    spawnSync(CLAUDE, ['update'], { encoding: 'utf8', timeout: 5 * 60000, shell: CLAUDE.endsWith('.cmd'), windowsHide: true });
    r = correr();
  }
  try {
    const j = JSON.parse(r.stdout), res = j.result || '';
    if (j.api_error_status === 429 || (res.length < 400 && /usage limit|out of (extra )?usage|hit your .*limit|limit (will )?reset|rate limit/i.test(res))) return { estado: 'esperando-chatgpt', motivo: `Claude sin cupo: ${res.slice(0, 160)}` };
    return JSON.parse(res.slice(res.lastIndexOf('{"estado"'), res.lastIndexOf('}') + 1));
  } catch {
    return { estado: 'error', motivo: r.error?.code === 'ETIMEDOUT' ? `Pasaron las ${horas} horas sin terminar` : `Claude terminó sin respuesta válida (código ${r.status}): ${(r.stdout || r.stderr || '').slice(-300)}` };
  }
}

// «Crear contenido»: inventa UNA idea viral y la deja aprobada en viral-boton-AAAA-MM (la produce el watcher después).
async function idear() {
  if (!tomarLock()) return log('Ya hay una producción en curso.');
  const desde = new Date().toISOString();
  try {
    const orden = await leerKV('crear_orden', {}), est = await leerKV('crear_estado', {});
    const porPedido = (orden.pedidos || 0) > (est.atendidos || 0);
    if (!porPedido && !orden.seguir) return;
    anotarTurno({ ultimo: 'ts' });
    await estadoCrear({ creando: true, titulo: 'una idea nueva', desde, esperaHasta: null, motivo: null });
    // lo ya hecho, para no repetir: las ideas de los guiones (aprobadas, descartadas o pendientes) y lo producido
    let data = await leer();
    const hist = [];
    for (const l of data.lotes.filter(l => l.tipo === 'viral').sort((a, b) => String(a.creado).localeCompare(String(b.creado)))) {
      if (l.etapa === 'guion') for (const p of l.piezas) hist.push(`- ${String(l.creado).slice(0, 10)} · ${p.formato}${p.decision === 'descartada' ? ' (DESCARTADA por Juan)' : ''}: ${p.guion?.gancho || ''}`);
      else if (!l.idea) hist.push(`- ${String(l.creado).slice(0, 10)} · ${l.titulo}`);
    }
    const HIST = path.join(DIR, 'boton-historial.json');
    const previas = (() => { try { return JSON.parse(fs.readFileSync(HIST, 'utf8')); } catch { return []; } })();
    for (const h of previas) if (!hist.some(x => x.includes(h.formato))) hist.push(`- ${h.fecha} · ${h.formato}: ${h.gancho}`);
    const hoy = new Date().toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires', dateStyle: 'full', timeStyle: 'short' });
    const tipo = ['video', 'carrusel'].includes(orden.tipo) ? orden.tipo : 'cualquiera';
    const TIPO = { video: '**Juan pidió un VIDEO vertical** (Reel, TikTok, Short): la idea tiene que ser un video, con sus planos animados con Canva.', carrusel: '**Juan pidió un CARRUSEL** de Instagram (slides para deslizar): la idea tiene que ser un carrusel, y `redes` incluye "Carrusel IG".', cualquiera: 'Elegí vos el formato que mejor le sirva a la idea (video o carrusel).' }[tipo];
    const encargo = fs.readFileSync(path.join(ROOT, 'scripts/social/idear-encargo.md'), 'utf8')
      .replaceAll('{{TIPO}}', TIPO).replaceAll('{{FECHA}}', hoy).replaceAll('{{HISTORIAL}}', hist.slice(-60).join('\n') || '(nada todavía)');
    log('Crear contenido: inventando una idea…');
    const fin = correrClaude(encargo, 'Bash Read Glob Grep', 1);
    if (fin.estado === 'esperando-chatgpt') { log(`Crear contenido: ${fin.motivo}`); return void await estadoCrear({ creando: false, esperaHasta: new Date(Date.now() + 3 * HORA).toISOString(), motivo: fin.motivo }); }
    const idea = fin.idea, g = idea?.guion;
    if (fin.estado !== 'idea' || !idea?.formato || !g?.gancho || !Array.isArray(g.escenas) || !g.escenas.length || !g.texto || !g.crear || !Array.isArray(g.redes))
      throw new Error(fin.motivo || 'la idea vino incompleta');
    if (tipo === 'carrusel' && !g.redes.some(r => /carrusel/i.test(r))) throw new Error('pedí un carrusel y la idea no lo es');
    if (tipo === 'video' && !g.redes.some(r => /reel|tiktok|short/i.test(r))) throw new Error('pedí un video y la idea no lo es');
    const fecha = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' });
    const mesId = `viral-boton-${fecha.slice(0, 7)}`;
    data = await leer();
    const usados = new Set(data.lotes.flatMap(l => l.piezas.map(p => p.id)));
    let id = String(idea.id || 'idea').toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').slice(0, 30) || 'idea';
    while (usados.has(id)) id = id.replace(/-\d+$/, '') + '-' + Math.floor(Math.random() * 900 + 100);
    const pieza = { id, red: 'plan', formato: String(idea.formato).slice(0, 120), origen: 'boton', decision: 'aprobada', decididoEn: new Date().toISOString(), texto: '',
      guion: { cuando: 'Cuando esté lista', redes: g.redes.slice(0, 6), gancho: g.gancho, escenas: g.escenas.slice(0, 10), texto: /#TopSecretFC/.test(g.texto) ? g.texto : `${g.texto} #TopSecretFC`, porque: g.porque || '', crear: g.crear } };
    const l = data.lotes.find(x => x.id === mesId);
    if (l) { l.piezas.push(pieza); await guardarKV('aprobaciones', data); }
    else {
      const [a, m] = fecha.split('-').map(Number);
      await agregarLote({ id: mesId, tipo: 'viral', etapa: 'guion', creado: new Date().toISOString(), semanaHasta: new Date(Date.UTC(a, m, 7)).toISOString().slice(0, 10),
        titulo: 'Creadas con el botón', bajada: 'Ideas que inventó «Crear contenido»: se producen solas y vuelven a "Para aprobar" para el visto bueno final.', piezas: [pieza] });
    }
    fs.writeFileSync(HIST, JSON.stringify([...previas, { fecha, id, formato: pieza.formato, gancho: g.gancho }], null, 1));
    const e2 = await leerKV('crear_estado', {});
    await estadoCrear({ atendidos: (e2.atendidos || 0) + (porPedido ? 1 : 0), creando: false, titulo: pieza.formato, motivo: null });
    log(`Crear contenido: idea «${pieza.formato}» (${mesId} · ${id}); se produce en el próximo minuto.`);
  } catch (e) {
    log(`Crear contenido: ERROR ${e.message}`);
    await estadoCrear({ creando: false, esperaHasta: new Date(Date.now() + HORA).toISOString(), motivo: `no salió la idea: ${e.message.slice(0, 160)}` }).catch(() => {});
  } finally { fs.rmSync(LOCK, { force: true }); }
}
