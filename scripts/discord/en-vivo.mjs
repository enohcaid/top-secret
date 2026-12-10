// Aviso "EN VIVO" en el canal #en-vivo del Discord TOP SECRET FC, una vez por noche. Lo llama scripts/retransmitir.mjs
// al detectar el vivo (en paralelo a la historia de Instagram). También a mano:
//   node scripts/discord/en-vivo.mjs [--fecha YYYY-MM-DD] [--titulo "…"] [--prueba]   (--prueba: muestra y no publica)
// Una vez por noche sin archivo de marca: mira los mensajes recientes del bot en el canal (pie "vivo-<fecha>").
import { loadEnv } from '../lib/env.mjs';
import { buscarCanal } from './nombres.mjs';
import { tituloDeNoche, partidosDe } from '../stream/titulos-vivo.mjs';
loadEnv();

const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const PRUEBA = process.argv.includes('--prueba');
const T = process.env.DISCORD_BOT_TOKEN, G = process.env.DISCORD_GUILD_ID;
if (!T || !G) { console.error('Faltan DISCORD_BOT_TOKEN / DISCORD_GUILD_ID en .env'); process.exit(1); }
const NOCHE = arg('--fecha') || new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' });
const CLAVE = `vivo-${NOCHE}`;

let titulo = arg('--titulo');
if (!titulo) {
  try { titulo = tituloDeNoche(await partidosDe(NOCHE)); } catch { titulo = 'Top Secret FC en vivo'; }
}

const body = {
  content: '',
  embeds: [{
    color: 0xC9A84C,
    title: /^Top Secret FC en vivo$/i.test(titulo) ? 'Top Secret FC está en vivo' : 'EN VIVO · ' + titulo.replace(/\s*\|\s*EN VIVO\s*$/i, ''),
    description: 'Arrancó la transmisión del club. Elegí dónde verla:\n\n'
      + '**Twitch** · https://www.twitch.tv/topsecretfc\n'
      + '**YouTube** · https://www.youtube.com/@TOPSecretFC/live\n'
      + '**Kick** · https://kick.com/topsecretfc\n\n'
      + 'Comentá el partido en #general o miralo juntos en el canal de voz Watch Party.',
    footer: { text: CLAVE },
    timestamp: new Date().toISOString(),
  }],
  allowed_mentions: { parse: [] },
};
if (PRUEBA) { console.log(JSON.stringify(body, null, 2)); process.exit(0); }

const h = { Authorization: 'Bot ' + T, 'Content-Type': 'application/json' };
const api = async (ruta, op = {}) => {
  const r = await fetch('https://discord.com/api/v10' + ruta, { headers: h, ...op });
  if (!r.ok) throw new Error(`Discord ${r.status} ${ruta}: ${(await r.text()).slice(0, 200)}`);
  return r.json();
};
const canales = await api(`/guilds/${G}/channels`);
const ch = buscarCanal(canales, 'en-vivo');
const gen = buscarCanal(canales, 'general');
if (gen) body.embeds[0].description = body.embeds[0].description.replace('#general', `<#${gen.id}>`);
if (!ch) throw new Error('No existe el canal #en-vivo');
const rolAvisos = (await api(`/guilds/${G}/roles`)).find(r => r.name === 'Avisos de partido');   // se elige en la entrada (comunidad.mjs)
if (rolAvisos) { body.content = `<@&${rolAvisos.id}>`; body.allowed_mentions = { parse: [], roles: [rolAvisos.id] }; }
const wp = canales.find(c => c.type === 2 && /watchparty/.test(String(c.name).toLowerCase().replace(/[^a-z]/g, '')));
if (wp) body.embeds[0].description = body.embeds[0].description.replace('Watch Party', `<#${wp.id}>`);
const yo = await api('/users/@me');
const previos = await api(`/channels/${ch.id}/messages?limit=20`);
if (previos.some(m => m.author?.id === yo.id && m.embeds?.some(e => e.footer?.text === CLAVE))) {
  console.log(`ya avisado (${CLAVE})`); process.exit(0);
}
await api(`/channels/${ch.id}/messages`, { method: 'POST', body: JSON.stringify(body) });
console.log(`aviso EN VIVO publicado en #en-vivo (${CLAVE})`);
