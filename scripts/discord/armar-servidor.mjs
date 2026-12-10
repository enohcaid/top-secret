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
// ── Categorías y canales. existe: id de un canal que ya estaba. ro: solo lectura para el público ──
const ESTRUCTURA = [
  { cat: '01 ━ ACCESO CLASIFICADO', ver: 'todos', ro: true, canales: [
    { name: 'bienvenida', topic: 'Bienvenido a Top Secret FC. Información clasificada.' },
    { existe: '1491059986132893817' },
    { name: 'anuncios', topic: 'Comunicados oficiales y cada publicación del club en redes.' },
    { name: 'noticias', topic: 'Las notas de topsecret.ar, apenas salen.' },
    { name: 'resultados', topic: 'Cada partido de VPN, VPUG y Espacio Gamer.' },
    { name: 'fixture', topic: 'Próximos partidos y aviso el día del partido.' },
  ] },
  { cat: '02 ━ LA TRIBUNA', ver: 'todos', canales: [
    { existe: '1491087164635611166' },
    { existe: '1461810967808839815' },
    { existe: '1461810967808839816' },
    { name: 'en-vivo', ro: true, topic: 'Aviso cuando arranca la transmisión.' },
    { name: 'Tribuna', voz: true },
  ] },
  { cat: '03 ━ SALA DE JUEGOS', ver: 'todos', canales: [
    { existe: '1462509565168980121', voz: true }, { existe: '1462511324796813494', voz: true }, { existe: '1491065612192055376', voz: true },
    { existe: '1491105738104508508', voz: true }, { existe: '1461810967808839820', voz: true },
  ] },
  { cat: '04 ━ VESTUARIO', ver: ['admin', 'presi', 'dire', 'ct', 'cap', 'plantel', 'prueba'], canales: [
    { name: 'convocatoria', topic: 'Convocatoria de cada partido: marcá si vas. Se sincroniza con topsecret.ar/convocatoria.' },
    { name: 'vestuario', topic: 'El chat del plantel.' },
    { name: 'plan-de-juego', topic: 'Plan de juego, análisis táctico e informes de rivales.' },
    { name: 'Juegos Random', voz: true }, { name: 'Partido oficial', voz: true }, { name: 'Entrenamiento', voz: true },
  ] },
  { cat: '05 ━ INTELIGENCIA', ver: ['admin', 'presi', 'dire', 'ct'], canales: [
    { name: 'scouting', topic: 'Jugadores para sumar y jugadores a prueba.' },
    { name: 'gestion-del-plantel', topic: 'Altas, bajas y renovaciones.' },
  ] },
  { cat: '06 ━ ALTO MANDO', ver: ['admin', 'presi', 'dire', 'ct'], canales: [
    { name: 'directiva' },
    { name: 'Reunión privada', voz: true },
  ] },
];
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
    const ya = ch.existe ? canales.find(x => x.id === ch.existe) : canales.find(x => x.name === ch.name && (x.parent_id === cat?.id));
    if (ch.existe && ya?.id === WOLO) throw new Error('Wolo Clan no se toca');
    const body = { parent_id: cat?.id, position: i++, permission_overwrites: perms(c.ver, ro) };
    if (ch.topic && !ch.voz) body.topic = ch.topic;
    if (ya) { if (ch.name && ya.name !== ch.name) body.name = ch.name; log('mover', ya.name, body.name ? '→ ' + body.name : '', '→', c.cat); if (APLICAR) await api('PATCH', `/channels/${ya.id}`, body); }
    else { log('canal nuevo', ch.voz ? '🔊' : '#', ch.name, 'en', c.cat); if (APLICAR) await api('POST', `/guilds/${G}/channels`, { ...body, name: ch.name, type: ch.voz ? 2 : 0 }); }
  }
}
if (APLICAR && ordenCats.length) await api('PATCH', `/guilds/${G}/channels`, ordenCats);

for (const [uid, ks] of Object.entries(ASIGNAR)) for (const k of ks) {
  log('rol', ROLES.find(r => r.key === k).name, 'a', uid);
  if (APLICAR) await api('PUT', `/guilds/${G}/members/${uid}/roles/${RID[k]}`);
}
console.log(APLICAR ? 'Listo.' : 'Plan mostrado. Para aplicarlo: --aplicar');
