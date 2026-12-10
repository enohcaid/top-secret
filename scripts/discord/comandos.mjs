// Registra los comandos del bot TSFC en el servidor TOP SECRET FC y apunta las interacciones al Worker (/discord).
//   node scripts/discord/comandos.mjs
// Correrlo de nuevo cuando cambia el plantel (las opciones de gamertag salen de ROSTER_T5 en plantel-datos.js).
// Discord valida la URL al guardarla (manda un PING firmado y uno con firma mala): si falla, la verificación del Worker
// no anda. Las respuestas las arma top-secret-worker.js (discordInteraccion) con los datos que sube sync.mjs.
import fs from 'fs';
import path from 'path';
import { loadEnv, ROOT, WORKER_BASE } from '../lib/env.mjs';
loadEnv();

const T = process.env.DISCORD_BOT_TOKEN, G = process.env.DISCORD_GUILD_ID, APP = process.env.DISCORD_APP_ID;
const g = {};
new Function('globalThis', fs.readFileSync(path.join(ROOT, 'plantel-datos.js'), 'utf8').replace(/^export /gm, ''))(g);
const gamertags = g.TSPlantel.ROSTER_T5.map(p => ({ name: p.key, value: p.key })).slice(0, 25);

const COMANDOS = [
  { name: 'proximo', description: 'Los próximos partidos de Top Secret FC' },
  { name: 'tabla', description: 'La tabla de posiciones de una liga', options: [
    { type: 3, name: 'liga', description: 'Liga', required: true, choices: ['VPN', 'VPUG', 'Espacio Gamer'].map(x => ({ name: x, value: x })) }] },
  { name: 'jugador', description: 'Ficha y números de un jugador del plantel', options: [
    { type: 3, name: 'gamertag', description: 'Jugador', required: true, choices: gamertags }] },
  { name: 'vincular', description: 'Vinculá tu cuenta con tu gamertag (solo plantel) para marcar la convocatoria', options: [
    { type: 3, name: 'gamertag', description: 'Elegí tu gamertag de la lista', required: true, autocomplete: true }] },
  { name: 'soy', description: '¿Sos del plantel? Elegí tu gamertag y entrás a los canales del plantel', options: [
    { type: 3, name: 'gamertag', description: 'Elegí tu gamertag de la lista', required: true, autocomplete: true },
    { type: 3, name: 'codigo', description: 'Código del plantel (si lo tenés, entrás directo)', required: false }] },
  { name: 'desvincular', description: 'Libera un gamertag vinculado por error (cuerpo técnico y directiva)', options: [
    { type: 3, name: 'gamertag', description: 'Jugador', required: true, choices: gamertags }] },
];

const api = async (m, ruta, body) => {
  const r = await fetch('https://discord.com/api/v10' + ruta, { method: m, headers: { Authorization: 'Bot ' + T, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok) throw new Error(`${m} ${ruta} → ${r.status} ${await r.text()}`);
  return r.json();
};
const hechos = await api('PUT', `/applications/${APP}/guilds/${G}/commands`, COMANDOS);
console.log('comandos:', hechos.map(c => '/' + c.name).join(' '));
const app = await api('PATCH', '/applications/@me', { interactions_endpoint_url: WORKER_BASE + '/discord' });
console.log('interacciones →', app.interactions_endpoint_url);
