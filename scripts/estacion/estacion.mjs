#!/usr/bin/env node
// Estación de transmisión TSFC: corre en la PC de otro jugador (instalada con topsecret.ar/estacion.html) y hace las
// retransmisiones del club en los horarios de partido, igual que drygan, que queda de respaldo.
// La lanza la tarea programada "TSFC Estacion" (al iniciar sesión y todos los días a las 18:00) a través de
// estacion.cmd, que antes actualiza el código desde GitHub. Una sola instancia por vez (lock).
//   1. baja los recursos del overlay que falten (clips del plantel, recursos.json) desde el /media público;
//   2. arma la ventana de esta noche con el fixture (primer partido − 20 min → último + 2 h 30); sin fixture cargado,
//      lunes a jueves 22:30–00:30 como drygan;
//   3. a la hora, pide las claves al Worker con el código de operador (quedan solo en memoria) y lanza
//      scripts/retransmitir.mjs, que coordina con drygan por el latido del Worker (nunca transmiten los dos).
// Opciones: --ahora (ignora el horario: ventana desde ya y por 3 h), --prueba (salida local, sin redes; implica --ahora),
//           --minutos N (con --ahora/--prueba: duración, default 180), --fuente <canal> (se pasa a retransmitir).
import fs from 'fs';
import path from 'path';
import { spawn, spawnSync } from 'child_process';
import { loadEnv, ROOT, WORKER_BASE } from '../lib/env.mjs';

const E = loadEnv();
const args = process.argv.slice(2);
const PRUEBA = args.includes('--prueba');
const AHORA = PRUEBA || args.includes('--ahora');
const fuentes = args.flatMap((a, i) => a === '--fuente' && args[i + 1] ? ['--fuente', args[i + 1]] : []);
const BASE = path.resolve(ROOT, '..');                              // %LOCALAPPDATA%\TSFC-Estacion
const LOG = path.join(BASE, 'logs', 'estacion.log');
fs.mkdirSync(path.dirname(LOG), { recursive: true });
const ahoraArt = () => new Date().toLocaleString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' });
const log = (...a) => { const l = `[${ahoraArt()}] ${a.join(' ')}`; console.log(l); try { fs.appendFileSync(LOG, l + '\n'); } catch {} };
const espera = ms => new Promise(r => setTimeout(r, ms));

if (E.TSFC_ESTACION !== '1' || !E.ESTACION_CODIGO) { log('Falta la configuración de la estación (.env): reinstalar desde topsecret.ar/estacion.html.'); process.exit(1); }

// ── Una sola instancia ──
const LOCK = path.join(BASE, 'estacion.lock');
try { const pid = +fs.readFileSync(LOCK, 'utf8'); process.kill(pid, 0); if (pid !== process.pid) { console.log('Ya hay una estación corriendo (pid ' + pid + ').'); process.exit(0); } } catch {}
fs.writeFileSync(LOCK, String(process.pid));
const soltar = () => { try { if (+fs.readFileSync(LOCK, 'utf8') === process.pid) fs.rmSync(LOCK); } catch {} };
process.on('exit', soltar);

// ── 1. Recursos del overlay (clips del plantel) ──
async function recursos() {
  let man; try { man = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/estacion/recursos.json'), 'utf8')); } catch { return; }
  const dir = path.join(ROOT, 'fuentes/stream/clips');
  let bajados = 0, fallas = 0;
  for (const [gt, info] of Object.entries(man.clips || {})) {
    for (const emo of info.emociones) {
      const dest = path.join(dir, gt, emo + '.webm');
      if (fs.existsSync(dest)) continue;
      try {
        const r = await fetch(`${WORKER_BASE}/media/${man.prefijo}/${encodeURIComponent(gt)}/${emo}.webm`, { signal: AbortSignal.timeout(120000) });
        if (!r.ok) throw new Error(r.status);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest + '.tmp', Buffer.from(await r.arrayBuffer())); fs.renameSync(dest + '.tmp', dest);
        bajados++;
      } catch { fallas++; }
    }
  }
  // El overlay elige jugadores de indice.json: solo los que están completos en esta PC
  const indice = Object.fromEntries(Object.entries(man.clips || {}).filter(([gt, i]) => i.emociones.every(e => fs.existsSync(path.join(dir, gt, e + '.webm'))))
    .map(([gt, i]) => [gt, { num: i.num || '', emociones: i.emociones }]));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'indice.json'), JSON.stringify(indice, null, 1));
  if (bajados || fallas) log(`Recursos del overlay: ${bajados} clips bajados${fallas ? `, ${fallas} fallaron (se reintenta la próxima vez)` : ''}.`);
}

// ── 2. Ventana de la noche ──
const diaArt = (desplazo = 0) => new Date(Date.now() + desplazo * 864e5).toLocaleDateString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' });
const instante = (fecha, hhmm, sumaMin = 0) => Date.parse(`${fecha}T${hhmm}:00-03:00`) + sumaMin * 60e3;
function partidosDe(fecha) {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'scripts/placa-envivo.mjs'), '--json', '--fecha', fecha], { cwd: ROOT, encoding: 'utf8', timeout: 120000, windowsHide: true });
  try { return JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch { return null; }
}
function ventanaDe(fecha) {
  const ps = (partidosDe(fecha) || []).filter(p => /^\d{1,2}:\d{2}$/.test(p.hora || ''));
  if (ps.length) {
    const horas = ps.map(p => p.hora.padStart(5, '0')).sort();
    const desde = instante(fecha, horas[0], -20), hasta = Math.min(instante(fecha, horas.at(-1), 150), instante(fecha, '03:00', 24 * 60));
    return { desde, hasta, por: `${ps.length} partido(s) desde las ${horas[0]}` };
  }
  const dow = new Date(`${fecha}T12:00:00-03:00`).getUTCDay();       // 1 = lunes … 4 = jueves
  if (dow >= 1 && dow <= 4) return { desde: instante(fecha, '22:30'), hasta: instante(fecha, '00:30', 24 * 60), por: 'horario de siempre (sin fixture cargado)' };
  return null;
}
const hhmm = ms => new Date(ms).toLocaleTimeString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' }).slice(0, 5);

// ── 3. Claves y retransmisión ──
async function claves() {
  const r = await fetch(`${WORKER_BASE}/estacion/claves`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(20000), body: JSON.stringify({ codigo: E.ESTACION_CODIGO }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok) throw new Error(j.error || `Worker ${r.status}`);
  const d = Object.fromEntries(Object.entries(j.destinos || {}).filter(([, v]) => v));
  if (!d.TWITCH_STREAM_KEY && !d.YT_STREAM_KEY && !d.KICK_STREAM_KEY) throw new Error('el Worker no tiene claves cargadas');
  return d;
}
async function noche(v) {
  log(`Ventana de esta noche: ${hhmm(v.desde)} a ${hhmm(v.hasta)} (${v.por}).`);
  if (Date.now() < v.desde) { log(`Espero hasta las ${hhmm(v.desde)}.`); while (Date.now() < v.desde) await espera(Math.min(60000, v.desde - Date.now())); }
  spawnSync(process.execPath, [path.join(ROOT, 'scripts/stream/obs-config.mjs')], { cwd: ROOT, stdio: 'ignore', windowsHide: true });
  while (Date.now() < v.hasta - 60000) {
    let env = { ...process.env };
    if (!PRUEBA) {
      try { env = { ...env, ...(await claves()) }; }
      catch (e) { log('No pude obtener las claves de transmisión:', e.message, '— reintento en 1 min.'); await espera(60000); continue; }
    }
    const a = [path.join(ROOT, 'scripts/retransmitir.mjs'), '--hasta', hhmm(v.hasta), ...(E.ESTACION_KBPS ? ['--kbps', E.ESTACION_KBPS] : []), ...fuentes, ...(PRUEBA ? ['--prueba'] : [])];
    log('Arranco la retransmisión.');
    const p = spawn(process.execPath, a, { cwd: ROOT, env, stdio: 'ignore', windowsHide: true });
    const code = await new Promise(ok => p.on('close', ok));
    if (Date.now() >= v.hasta - 60000) break;
    log(`La retransmisión terminó antes de hora (código ${code}): la vuelvo a lanzar en 30 s.`);
    await espera(30000);
  }
  log('Fin de la ventana de esta noche.');
}

log(`Estación iniciada en ${E.COMPUTERNAME || 'esta PC'}${PRUEBA ? ' (prueba, sin redes)' : ''}.`);
await recursos();
const MINUTOS = +(args[args.indexOf('--minutos') + 1] || 0) || 180;
if (AHORA) { await noche({ desde: Date.now(), hasta: Date.now() + MINUTOS * 60e3 + 60000, por: PRUEBA ? 'prueba' : 'a pedido' }); process.exit(0); }
// Una pasada por arranque: la tarea de las 18:00 (y la de inicio de sesión) la vuelve a lanzar cada día, ya actualizada.
// Una ventana que empezó ayer puede seguir abierta pasada la medianoche.
const v = [ventanaDe(diaArt(-1)), ventanaDe(diaArt(0))].find(x => x && x.hasta > Date.now());
if (v) await noche(v);
else log('Hoy no hay partidos ni horario de transmisión.');
process.exit(0);
