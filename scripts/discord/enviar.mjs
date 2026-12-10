// Publica un mensaje del bot TSFC en un canal del Discord TOP SECRET FC.
//   node scripts/discord/enviar.mjs --canal anuncios --texto "..."           texto simple
//   node scripts/discord/enviar.mjs --canal anuncios --json '{"embeds":[...]}' cuerpo completo de la API
// Sale con código 0 si Discord confirmó el mensaje.
import { loadEnv } from '../lib/env.mjs';
import { buscarCanal } from './nombres.mjs';
loadEnv();
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const T = process.env.DISCORD_BOT_TOKEN, G = process.env.DISCORD_GUILD_ID;
if (!T || !G) { console.error('Faltan DISCORD_BOT_TOKEN / DISCORD_GUILD_ID en .env'); process.exit(1); }
const canal = arg('--canal'), texto = arg('--texto'), json = arg('--json');
if (!canal || (!texto && !json)) { console.error('Uso: --canal <nombre> (--texto "..." | --json \'{...}\')'); process.exit(1); }
const h = { Authorization: 'Bot ' + T, 'Content-Type': 'application/json' };
const chs = await (await fetch(`https://discord.com/api/v10/guilds/${G}/channels`, { headers: h })).json();
const ch = buscarCanal(chs, canal);
if (!ch) { console.error(`No existe el canal "${canal}"`); process.exit(1); }
const body = json ? JSON.parse(json) : { content: texto };
body.allowed_mentions = { parse: [] };
const r = await fetch(`https://discord.com/api/v10/channels/${ch.id}/messages`, { method: 'POST', headers: h, body: JSON.stringify(body) });
if (!r.ok) { console.error(`Discord ${r.status}: ${await r.text()}`); process.exit(1); }
console.log(`publicado en #${canal}`);
