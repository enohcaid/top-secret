// Contenido fijo de cada canal del Discord TOP SECRET FC (Juan, 2026-12-10: "armá el contenido de cada sección").
// Un mensaje del bot por canal, fijado, con pie "contenido-<canal>": si ya existe se edita, así que se puede correr
// de nuevo después de cambiar un texto (o el plantel en plantel-datos.js).
//   node scripts/discord/contenido.mjs [--prueba] [--solo canal1,canal2]
// No toca #reglas (las puso Cabers), #bienvenida (bienvenida.mjs), #resultados/#fixture (sync.mjs) ni #dojo.
import fs from 'fs';
import path from 'path';
import { loadEnv, ROOT } from '../lib/env.mjs';
import { buscarCanal } from './nombres.mjs';
loadEnv();

const PRUEBA = process.argv.includes('--prueba');
const solo = (() => { const i = process.argv.indexOf('--solo'); return i > 0 ? process.argv[i + 1].split(',') : null; })();
const T = process.env.DISCORD_BOT_TOKEN, G = process.env.DISCORD_GUILD_ID;
const SITIO = 'https://topsecret.ar/';
const ORO = 0xC9A84C, DC = 0x5865F2;

// Plantel actual: ROSTER_T5 de plantel-datos.js (sin copiarlo: se evalúa el archivo)
const src = fs.readFileSync(path.join(ROOT, 'plantel-datos.js'), 'utf8');
const g = {};
new Function('globalThis', src.replace(/^export /gm, ''))(g);
const ROSTER = g.TSPlantel.ROSTER_T5;
const PLAT = { ps: 'PlayStation', xbox: 'Xbox', pc: 'PC' };
const plantel = ROSTER.map(p => `\`#${p.num.padStart(2, ' ')}\` **${p.key}** · ${p.posn} · ${PLAT[p.plataforma] || p.plataforma}`).join('\n');

const C = {
  general: { embeds: [{ color: ORO, title: 'La charla de todos',
    description: 'Este es el canal para hablar de Top Secret, de los partidos y de lo que pinte.\n\n'
      + '- Buena onda con todos: hinchas, jugadores y rivales.\n'
      + '- Nada de insultos, spam ni publicidad de otros servidores.\n'
      + '- Los goles y las jugadas van en <#clips>; los partidos en vivo se comentan acá.\n'
      + '- ¿Sos del plantel? Escribí `/soy` y elegí tu gamertag: el cuerpo técnico te da acceso a los canales del plantel.\n'
      + '- ¿Querés jugar con nosotros? Mirá <#scouting-publico> o entrá a ' + SITIO + 'reclutamiento.html' }] },
  clips: { embeds: [{ color: ORO, title: 'Clips',
    description: 'Subí acá tus goles, atajadas y jugadas de Top Secret: video o link de Twitch, YouTube o TikTok.\n\n'
      + 'Poné quién la hizo y contra quién fue. Los mejores pueden salir en las redes del club.' }] },
  noticias: { embeds: [{ color: ORO, title: 'Noticias del club',
    description: 'Cada nota que sale en ' + SITIO + 'noticias.html llega acá apenas se publica.\n\n'
      + 'La última: **El club, en Discord** · ' + SITIO + 'noticias.html?id=discord-top-secret-fc' }] },
  'en-vivo': { embeds: [{ color: 0xE5484D, title: 'Transmisiones en vivo',
    description: 'Los partidos oficiales se transmiten en vivo con el overlay del club. Cuando arranca, el bot avisa acá.\n\n'
      + '**Twitch** · https://www.twitch.tv/topsecretfc\n**YouTube** · https://www.youtube.com/@TOPSecretFC\n**Kick** · https://kick.com/topsecretfc\n\n'
      + 'Para mirarlo juntos, entrá al canal de voz **Tribuna**.' }] },
  convocatoria: { embeds: [{ color: ORO, title: 'Convocatoria',
    description: 'Antes de cada partido, cada jugador marca si va en ' + SITIO + 'convocatoria.html\n\n'
      + '- **Presente**: vas.\n- **Tarde**: llegás más tarde (poné la hora y el motivo).\n- **Ausente**: no podés hoy (con motivo).\n- **Baja**: no estás por unos días o por tiempo indefinido.\n\n'
      + 'Los estados del día se reinician solos cada mañana. Marcalo con tiempo: con eso el cuerpo técnico arma el equipo.\n\n'
      + '**Desde acá:** la primera vez escribí `/vincular` y elegí tu gamertag. Después marcás con los botones de abajo y se ve al instante en la página.' }],
    components: [{ type: 1, components: [
      { type: 2, style: 3, label: 'Presente', custom_id: 'conv:presente' },
      { type: 2, style: 1, label: 'Llego tarde', custom_id: 'conv:tarde' },
      { type: 2, style: 4, label: 'No puedo', custom_id: 'conv:ausente' },
      { type: 2, style: 5, label: 'Ver convocatoria', url: SITIO + 'convocatoria.html?vista' },
    ] }] },
  vestuario: { embeds: [{ color: ORO, title: 'Vestuario · Temporada 5',
    description: 'El chat del plantel. Lo que se habla acá queda acá.\n\n**Plantel actual**\n' + plantel
      + '\n\nPlan de juego en <#plan-de-juego> · Convocatoria en <#convocatoria>.' }] },
  'plan-de-juego': { embeds: [{ color: ORO, title: 'Plan de juego · 4-3-3 con tapón',
    description: 'Cuatro defensores, un 5 de contención, dos interiores que van y vuelven, dos extremos por dentro y un 9. Sin pelota, un 4-5-1.',
    fields: [
      { name: 'El tapón', value: 'Un 5 fijo que no se va. Baja entre los centrales para salir y sostiene cuando suben los laterales.' },
      { name: 'Laterales arriba', value: 'Los dos laterales suben. Los extremos se cierran y les dejan toda la banda.' },
      { name: 'Presión alta', value: 'Arranca con los delanteros. Contra línea de cuatro, los extremos van sobre los laterales rivales.' },
      { name: 'Terminar la jugada', value: 'Se ataca por todos lados y cada ataque termina en remate. Los interiores también pisan el área.' },
      { name: 'Pelota parada', value: 'Córner en contra: siempre zonal. Córner a favor: cada uno a su zona, como en el plan.' },
      { name: 'Completo', value: SITIO + 'plan-de-juego.html (la clave te la pasa el cuerpo técnico). Ahí está qué hace cada puesto y el plan contra cada dibujo rival.' },
    ] }] },
  scouting: { embeds: [{ color: DC, title: 'Scouting',
    description: 'Jugadores para sumar y jugadores a prueba. Las postulaciones entran por ' + SITIO + 'reclutamiento.html\n\n'
      + '**Para cada candidato:** gamertag, plataforma, posición, arquetipo y un clip o partido para verlo.\n\n'
      + '**A confirmar:** Giian2018 (FINISHER) y CrisMisterguay (HUNTER) mandaron su carta el 9/12.\n\n'
      + 'Los que entran a prueba reciben el rol **A prueba**.' }] },
  'gestion-del-plantel': { embeds: [{ color: DC, title: 'Gestión del plantel · Temporada 5',
    description: '**Plantel (' + ROSTER.length + ')**\n' + plantel
      + '\n\n**Se fueron después de la T4:** nikileo527, Lil_Dekuroko, endiabladorojo66, pepolemmo2710, Elianja20, NicoBJ_96, davidelapaternal, Lautavester7, adri_cai, Alexisraies23 y Ciprimancini32.'
      + '\n\n**Llegaron:** fedeavv9 (vuelve) y menardi__14.'
      + '\n\nAltas, bajas y renovaciones se anotan acá; después se actualiza el sitio.' }] },
  directiva: { embeds: [{ color: DC, title: 'Directiva · pendientes',
    description: '- Fecha de arranque de la Temporada 5 (los cortes del sitio son provisorios).\n'
      + '- Completar el plantel: con ' + ROSTER.length + ' jugadores hay un solo arquero.\n'
      + '- Kit de la T5 (por ahora sigue el negro y dorado de la T4).\n'
      + '- Roles del Discord: Presidencia, Capitán, Cuerpo técnico y Plantel para cada uno.' }] },
};
// "#scouting-publico" no existe: en #general se manda al reclutamiento directo
C.general.embeds[0].description = C.general.embeds[0].description.replace('Mirá <#scouting-publico> o entrá a', 'Entrá a');

const h = { Authorization: 'Bot ' + T, 'Content-Type': 'application/json' };
const api = async (m, ruta, body) => {
  for (let k = 0; k < 5; k++) {
    const r = await fetch('https://discord.com/api/v10' + ruta, { method: m, headers: h, body: body ? JSON.stringify(body) : undefined });
    if (r.status === 429) { const s = (await r.json()).retry_after || 1; await new Promise(ok => setTimeout(ok, 1000 * s)); continue; }
    if (!r.ok) throw new Error(`Discord ${r.status} ${m} ${ruta}: ${(await r.text()).slice(0, 200)}`);
    return r.status === 204 ? null : r.json();
  }
};
const canales = await api('GET', `/guilds/${G}/channels`);
const ref = s => s.replace(/<#([a-z-]+)>/g, (m, n) => { const c = buscarCanal(canales, n); return c ? `<#${c.id}>` : '#' + n; });
const yo = await api('GET', '/users/@me');

for (const [nombre, cuerpo] of Object.entries(C)) {
  if (solo && !solo.includes(nombre)) continue;
  const ch = buscarCanal(canales, nombre);
  if (!ch) { console.log(`- #${nombre}: no existe`); continue; }
  const clave = 'contenido-' + nombre;
  const e = cuerpo.embeds[0];
  e.description = ref(e.description);
  for (const f of e.fields || []) f.value = ref(f.value);
  e.footer = { text: clave };
  const body = { ...cuerpo, allowed_mentions: { parse: [] } };
  if (PRUEBA) { console.log(`## #${nombre}\n${e.title}\n${e.description}\n${(e.fields || []).map(f => f.name + ': ' + f.value).join('\n')}\n`); continue; }
  const previos = await api('GET', `/channels/${ch.id}/messages?limit=50`);
  const ya = previos.find(m => m.author?.id === yo.id && m.embeds?.some(x => x.footer?.text === clave));
  const msg = ya ? await api('PATCH', `/channels/${ch.id}/messages/${ya.id}`, body) : await api('POST', `/channels/${ch.id}/messages`, body);
  if (!msg.pinned) await api('PUT', `/channels/${ch.id}/pins/${msg.id}`).catch(err => console.log(`  (no se pudo fijar: ${err.message.slice(0, 80)})`));
  console.log(`- #${nombre}: ${ya ? 'editado' : 'publicado'}`);
}
