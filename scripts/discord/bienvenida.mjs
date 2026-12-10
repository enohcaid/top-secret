// Publica (o actualiza) el mensaje fijo de #bienvenida del Discord TOP SECRET FC.
//   node scripts/discord/bienvenida.mjs
// Si ya hay un mensaje del bot en el canal, lo edita en vez de duplicarlo.
import { loadEnv } from '../lib/env.mjs';
import { buscarCanal } from './nombres.mjs';
loadEnv();
const T = process.env.DISCORD_BOT_TOKEN, G = process.env.DISCORD_GUILD_ID;
const api = async (m, u, b) => { const r = await fetch('https://discord.com/api/v10' + u, { method: m, headers: { Authorization: 'Bot ' + T, 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined }); if (!r.ok) throw new Error(`${m} ${u} → ${r.status} ${await r.text()}`); return r.status === 204 ? null : r.json(); };

const ch = await api('GET', `/guilds/${G}/channels`);
const id = n => buscarCanal(ch, n)?.id;
const c = n => `<#${id(n)}>`;
const ORO = 0xE4C779;
const embeds = [{
  color: ORO,
  title: 'TOP SECRET FC · Información clasificada',
  url: 'https://topsecret.ar/',
  description: 'Club de EA SPORTS FC Clubs Pro. Competimos todas las semanas en **VPN**, **VPUG** y **Espacio Gamer**.\nAcá está todo lo del club: partidos, resultados, noticias, clips y los vivos.',
  thumbnail: { url: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/logos/rebrand/clean-dorado.webp' },
  fields: [
    { name: 'Para estar al tanto', value: `${c('anuncios')} comunicados y publicaciones del club\n${c('noticias')} las notas de topsecret.ar\n${c('resultados')} cada partido\n${c('fixture')} próximos partidos` },
    { name: 'Para charlar', value: `${c('general')} la charla de todos\n${c('clips')} goles y jugadas\n${c('en-vivo')} aviso cuando arranca la transmisión` },
    { name: '¿Sos del plantel?', value: `Escribí \`/soy\` en ${c('general')} y elegí tu gamertag. El cuerpo técnico lo aprueba y se te abren los canales del plantel.` },
    { name: 'Reglas', value: `Leé ${c('reglas')} antes de escribir. Respeto ante todo.` },
    { name: 'El club en la web y en redes', value: '[topsecret.ar](https://topsecret.ar/) · [Instagram](https://instagram.com/fctopsecret) · [YouTube](https://www.youtube.com/@TOPSecretFC) · [Twitch](https://www.twitch.tv/topsecretfc) · [TikTok](https://www.tiktok.com/@topsecretfc) · [X](https://x.com/fctopsecret) · [Facebook](https://facebook.com/topsecretfc)' },
  ],
  footer: { text: 'TOP SECRET FC · Acceso restringido' },
}];

const canal = id('bienvenida');
const yo = (await api('GET', '/users/@me')).id;
const previos = (await api('GET', `/channels/${canal}/messages?limit=20`)).filter(m => m.author.id === yo);
if (previos.length) { await api('PATCH', `/channels/${canal}/messages/${previos[previos.length - 1].id}`, { content: '', embeds }); console.log('bienvenida actualizada'); }
else { await api('POST', `/channels/${canal}/messages`, { embeds }); console.log('bienvenida publicada'); }
