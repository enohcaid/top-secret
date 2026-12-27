// Arma la estructura del Discord TOP SECRET FC (idempotente: busca por id o nombre y crea solo lo que falta).
//   node scripts/discord/armar-servidor.mjs            muestra el plan (no cambia nada)
//   node scripts/discord/armar-servidor.mjs --aplicar  lo aplica
// Reglas: el canal "Wolo Clan" (hub, id WOLO) no se toca nunca: ni nombre, ni permisos, ni posición.
// Los canales que ya existían se mueven/renombran, no se borran (conservan sus mensajes).
import { loadEnv } from '../lib/env.mjs';
loadEnv();
const T = process.env.DISCORD_BOT_TOKEN, G = process.env.DISCORD_GUILD_ID;
const APLICAR = process.argv.includes('--aplicar');
const WOLO = '1569235139454832688';
const api = async (metodo, u, body) => {
  for (;;) {
    const r = await fetch('https://discord.com/api/v10' + u, { method: metodo, headers: { Authorization: 'Bot ' + T, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    if (r.status === 429) { const j = await r.json(); await new Promise(s => setTimeout(s, (j.retry_after || 1) * 1000 + 200)); continue; }
    if (!r.ok) throw new Error(`${metodo} ${u} → ${r.status} ${await r.text()}`);
    return r.status === 204 ? null : r.json();
  }
};
const P = { VIEW: 1n << 10n, SEND: 1n << 11n, CONNECT: 1n << 20n, SPEAK: 1n << 21n, THREADS: (1n << 35n) | (1n << 36n) | (1n << 38n), REACT: 1n << 6n };
const VER = P.VIEW | P.CONNECT | P.SPEAK;
const BOT_EXTRA = (1n << 14n) | (1n << 15n) | (1n << 16n); // insertar links, adjuntar archivos, leer historial

// ── Roles (de arriba hacia abajo). renombra: id de un rol existente que pasa a llamarse así ──
const ROLES = [
  { key: 'presi', name: 'Presidencia', color: 0xE4C779, hoist: true },
  { key: 'dire', name: 'Directiva', color: 0xBD9B52, hoist: true },
  { key: 'ct', name: 'Cuerpo técnico', color: 0x2E9E5B, hoist: true },
  { key: 'cap', name: 'Capitán', color: 0xF2EEE0, hoist: false },
  { key: 'plantel', name: 'Plantel', color: 0x047732, hoist: true },
  { key: 'prueba', name: 'A prueba', color: 0x7A8C80, hoist: true },
];
// ── Juan (2026-12-10): todo englobado en UNA categoría "TOP SECRET FC" (como Wolo Clan), ordenado por bloques con
// un ícono adelante. Discord no anida categorías: cada canal lleva sus propios permisos.
// busca: nombre (normalizado, sin emojis) con el que se lo encuentra si ya existe; existe: id de un canal anterior.
// ver: 'todos' | lista de roles. ro: solo lectura para el público.
const PLANTEL = ['admin', 'presi', 'dire', 'ct', 'cap', 'plantel', 'prueba'];
const MANDO = ['admin', 'presi', 'dire', 'ct'];
const VIEJAS = ['01 ━ ACCESO CLASIFICADO', '02 ━ LA TRIBUNA', '03 ━ SALA DE JUEGOS', '04 ━ VESTUARIO', '05 ━ INTELIGENCIA', '06 ━ ALTO MANDO'];
const ESTRUCTURA = [
  { cat: 'TOP SECRET FC', ver: 'todos', canales: [
    { name: '📢bienvenida', busca: 'bienvenida', ver: 'todos', ro: true, topic: 'Bienvenido a Top Secret FC. Información clasificada.' },
    { name: '📢anuncios', busca: 'anuncios', ver: 'todos', ro: true, topic: 'Comunicados oficiales y cada publicación del club en redes.' },
    { name: '📢noticias', busca: 'noticias', ver: 'todos', ro: true, topic: 'Las notas de topsecret.ar, apenas salen.' },
    { name: '📢resultados', busca: 'resultados', ver: 'todos', ro: true, topic: 'Cada partido de VPN, VPUG y Espacio Gamer.' },
    { name: '📢fixture', busca: 'fixture', ver: 'todos', ro: true, topic: 'Próximos partidos y aviso el día del partido.' },
    { name: '🔴en-vivo', busca: 'en-vivo', ver: 'todos', ro: true, topic: 'Aviso cuando arranca la transmisión.' },
    // Juan (2026-12-14): canal de VOZ de pruebas abierto a todos (al principio se creó por error como texto).
    { name: '🧪 Pruebas', busca: 'pruebas', ver: 'todos', voz: true },
    { name: '🔒convocatoria', busca: 'convocatoria', ver: PLANTEL, topic: 'Convocatoria de cada partido: marcá si vas. Se sincroniza con topsecret.ar/convocatoria.' },
    { name: '🔒vestuario', busca: 'vestuario', ver: PLANTEL, topic: 'El chat del plantel.' },
    { name: '🔒plan-de-juego', busca: 'plan-de-juego', ver: PLANTEL, topic: 'Plan de juego, análisis táctico e informes de rivales.' },
    { name: '🔒scouting', busca: 'scouting', ver: MANDO, topic: 'Jugadores para sumar y jugadores a prueba.' },
    { name: '🔒gestion-del-plantel', busca: 'gestion-del-plantel', ver: MANDO, topic: 'Altas, bajas y renovaciones.' },
    { name: '🔒directiva', busca: 'directiva', ver: MANDO },
    { name: 'Tribuna', busca: 'tribuna', ver: 'todos', voz: true },
    { name: '📺 Watch Party', busca: 'watchparty', ver: 'todos', voz: true },
    { name: 'Peloteo', busca: 'peloteo', ver: 'todos', voz: true }, // Juan (2026-12-27)
    { name: '🔒 Juegos Random', busca: 'juegosrandom', ver: PLANTEL, voz: true },
    { name: '🔒 Peloteo Top Secret', busca: 'peloteotopsecret', ver: PLANTEL.filter(r => r !== 'prueba'), voz: true }, // solo plantel, sin los A prueba
    { name: '🔒 Partido oficial', busca: 'partidooficial', ver: PLANTEL, voz: true },
    { name: '🔒 Entrenamiento', busca: 'entrenamiento', ver: PLANTEL, voz: true },
    { name: '🔒 Reunión privada', busca: 'reunionprivada', ver: MANDO, voz: true },
  ] },
];
// Nombre comparable: sin emojis ni símbolos (los nombres en letras "negrita" de Unicode se normalizan con NFKC).
export const norm = s => String(s || '').normalize('NFKC').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9-]/g, '').replace(/^-+/, '');
const normSinGuion = s => norm(s).replace(/-/g, '');
// Quién recibe qué rol (id de usuario de Discord).
// Juan (2026-12-09): no tocar a los miembros. Los roles se crean vacíos; asignarlos lo hace él.
const ASIGNAR = {};

const log = (...a) => console.log(APLICAR ? '  ' : '  [plan]', ...a);
const roles = await api('GET', `/guilds/${G}/roles`);
// admin: el rol 👑 ( ADMIN ) existente ve también las zonas privadas (si no, solo las vería el dueño del servidor).
const RID = { everyone: G, admin: '1491066848513626112' };
for (const r of ROLES) {
  const ya = roles.find(x => x.id === r.renombra) || roles.find(x => x.name === r.name);
  const body = { name: r.name, color: r.color, hoist: r.hoist, mentionable: true };
  if (ya) { RID[r.key] = ya.id; if (ya.name !== r.name || ya.color !== r.color || ya.hoist !== r.hoist) { log('rol', ya.name, '→', r.name); if (APLICAR) await api('PATCH', `/guilds/${G}/roles/${ya.id}`, body); } }
  else { log('rol nuevo', r.name); if (APLICAR) RID[r.key] = (await api('POST', `/guilds/${G}/roles`, body)).id; else RID[r.key] = 'nuevo-' + r.key; }
}
// El orden de los roles no se toca: el rol del bot (TSFC) queda abajo y no puede mover roles por encima suyo.

const perms = (ver, roSala) => {
  const ow = [];
  if (ver === 'todos') {
    ow.push({ id: G, type: 0, allow: String(VER), deny: String(roSala ? P.SEND | P.THREADS : 0n) });
    if (roSala) ow.push({ id: process.env.DISCORD_APP_ID, type: 1, allow: String(VER | P.SEND | BOT_EXTRA), deny: '0' });
    if (roSala) ow.push({ id: RID.admin, type: 0, allow: String(VER | P.SEND), deny: '0' }); // 👑 ADMIN publica comunicados
  } else {
    ow.push({ id: G, type: 0, allow: '0', deny: String(VER) });
    for (const k of ver) ow.push({ id: RID[k], type: 0, allow: String(VER | P.SEND), deny: '0' });
    // El bot necesita ver las zonas privadas para poder crear canales y publicar ahí (Ver + Enviar; gestionar permisos en un overwrite exige Administrador).
    ow.push({ id: process.env.DISCORD_APP_ID, type: 1, allow: String(VER | P.SEND | BOT_EXTRA), deny: '0' });
  }
  return ow;
};

const canales = await api('GET', `/guilds/${G}/channels`);
// Desde 50: la categoría privada "Wolo Clan" (que el bot no ve) tiene que quedar arriba de todas las nuestras.
let pos = 50;
const ordenCats = [];
for (const c of ESTRUCTURA) {
  let cat = canales.find(x => x.type === 4 && x.name === c.cat);
  const ow = perms(c.ver, false);
  if (!cat) { log('categoría nueva', c.cat); if (APLICAR) cat = await api('POST', `/guilds/${G}/channels`, { name: c.cat, type: 4, permission_overwrites: ow }); }
  else if (APLICAR) await api('PATCH', `/channels/${cat.id}`, { permission_overwrites: ow });
  if (cat) ordenCats.push({ id: cat.id, position: pos++ });
  let i = 0;
  for (const ch of c.canales) {
    const ro = ch.ro ?? c.ro;
    const ya = ch.existe ? canales.find(x => x.id === ch.existe)
      : canales.find(x => x.type !== 4 && (ch.voz ? x.type === 2 : x.type === 0) && normSinGuion(x.name) === normSinGuion(ch.busca || ch.name));
    if (ch.existe && ya?.id === WOLO) throw new Error('Wolo Clan no se toca');
    const body = { parent_id: cat?.id, position: i++, permission_overwrites: perms(ch.ver ?? c.ver, ro) };
    if (ch.topic && !ch.voz) body.topic = ch.topic;
    if (ya) { if (ch.name && ya.name !== ch.name) body.name = ch.name; log('mover', ya.name, body.name ? '→ ' + body.name : '', '→', c.cat); if (APLICAR) await api('PATCH', `/channels/${ya.id}`, body); }
    else { log('canal nuevo', ch.voz ? '🔊' : '#', ch.name, 'en', c.cat); if (APLICAR) await api('POST', `/guilds/${G}/channels`, { ...body, name: ch.name, type: ch.voz ? 2 : 0 }); }
  }
}
if (APLICAR && ordenCats.length) await api('PATCH', `/guilds/${G}/channels`, ordenCats);

// Canales que no son del club (Juan, 2026-12-10: voces de juegos, #dojo, #reglas, #general y #clips: ya estaban en el servidor): sueltas, fuera de la categoría TOP SECRET FC.
// Age of Empire IV ya estaba suelto. No se borran ni se les cambian los permisos.
const SUELTOS = ['1491059986132893817', '1461810967808839815', '1461810967808839816', '1491087164635611166', '1462509565168980121', '1462511324796813494', '1491065612192055376', '1491105738104508508', '1461810967808839820', '1461810967808839819'];
for (const id of SUELTOS) {
  const ch = canales.find(x => x.id === id);
  if (!ch || id === WOLO) continue;
  if (ch.parent_id) { log('sacar de la categoría', ch.name); if (APLICAR) await api('PATCH', `/channels/${id}`, { parent_id: null }); }
}

// Las categorías del primer armado (2026-12-09) se borran solo si quedaron vacías.
const despues = APLICAR ? await api('GET', `/guilds/${G}/channels`) : canales;
for (const n of VIEJAS) {
  const v = despues.find(x => x.type === 4 && x.name === n);
  if (!v) continue;
  const hijos = despues.filter(x => x.parent_id === v.id).length;
  if (APLICAR && hijos) { log('NO se borra (tiene canales)', n); continue; }
  log('borrar categoría vacía', n);
  if (APLICAR) await api('DELETE', `/channels/${v.id}`);
}

for (const [uid, ks] of Object.entries(ASIGNAR)) for (const k of ks) {
  log('rol', ROLES.find(r => r.key === k).name, 'a', uid);
  if (APLICAR) await api('PUT', `/guilds/${G}/members/${uid}/roles/${RID[k]}`);
}
console.log(APLICAR ? 'Listo.' : 'Plan mostrado. Para aplicarlo: --aplicar');
