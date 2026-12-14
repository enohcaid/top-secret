// Roles de la comunidad y preguntas de entrada (onboarding) del Discord TOP SECRET FC. Idempotente.
//   node scripts/discord/comunidad.mjs [--aplicar]      (sin flag muestra el plan)
// · Crea los roles Hincha, Aspirante y Avisos de partido (sin permisos; "Avisos de partido" se puede mencionar:
//   sync.mjs y en-vivo.mjs lo arroban el día del partido y cuando arranca el vivo).
// · Suma dos preguntas al onboarding ("¿Qué te trae…?" y "Avisos") SIN tocar la que ya existe (🧌 Bienvenido → PLEBE,
//   es del servidor compartido / Wolo Clan) y agrega a los canales por defecto los públicos de TOP SECRET FC.
// El rol Plantel NO se da desde acá: el que elige "Soy del plantel" va a /soy (aprobación o código).
import { loadEnv } from '../lib/env.mjs';
import { buscarCanal } from './nombres.mjs';
loadEnv();
const T = process.env.DISCORD_BOT_TOKEN, G = process.env.DISCORD_GUILD_ID;
const APLICAR = process.argv.includes('--aplicar');
const api = async (m, u, b) => {
  for (;;) {
    const r = await fetch('https://discord.com/api/v10' + u, { method: m, headers: { Authorization: 'Bot ' + T, 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined });
    if (r.status === 429) { const espera = ((await r.json()).retry_after || 1) * 1000 + 200; await new Promise(s => setTimeout(s, espera)); continue; }
    if (!r.ok) throw new Error(`${m} ${u} → ${r.status} ${await r.text()}`);
    return r.status === 204 ? null : r.json();
  }
};
const log = (...a) => console.log(APLICAR ? '  →' : '  [plan]', ...a);

// ── Roles ──
const ROLES = [
  { name: 'Hincha', color: 0xC9A84C, mentionable: false },
  { name: 'Aspirante', color: 0x8A8F98, mentionable: false },
  { name: 'Avisos de partido', color: 0, mentionable: true },
];
const roles = await api('GET', `/guilds/${G}/roles`);
const rid = {};
for (const r of ROLES) {
  const ya = roles.find(x => x.name === r.name);
  if (ya) { rid[r.name] = ya.id; continue; }
  log('rol nuevo', r.name);
  rid[r.name] = APLICAR ? (await api('POST', `/guilds/${G}/roles`, { ...r, permissions: '0', hoist: false })).id : `<${r.name}>`;
}

// ── Onboarding ──
const canales = await api('GET', `/guilds/${G}/channels`);
const ch = n => { const c = buscarCanal(canales, n); if (!c) throw new Error('falta el canal ' + n); return c.id; };
const ob = await api('GET', `/guilds/${G}/onboarding`);
let n = 0;
const idNuevo = () => String((BigInt(Date.now() - 1420070400000) << 22n) + BigInt(++n));
const opcion = (title, description, emoji, role_ids, channel_ids) => ({ id: idNuevo(), title, description, emoji_name: emoji, role_ids, channel_ids });
const NUEVAS = [
  { title: '¿Qué te trae a Top Secret FC?', single_select: true, required: false, in_onboarding: true, type: 0, options: [
    opcion('Soy del plantel', 'Después escribí /soy en #general y elegí tu gamertag', '⚽', [], [ch('general')]),
    opcion('Quiero probarme', 'Postulate en topsecret.ar/reclutamiento y el cuerpo técnico te contacta', '🎯', [rid.Aspirante], [ch('general')]),
    opcion('Soy hincha', 'Resultados, fixture y cada vivo del club', '🟡', [rid.Hincha], [ch('resultados'), ch('fixture'), ch('en-vivo')]),
  ] },
  { title: 'Avisos', single_select: false, required: false, in_onboarding: true, type: 0, options: [
    opcion('Avisame cuando juega Top Secret', 'Te mencionamos el día del partido y cuando arranca el vivo', '🔔', [rid['Avisos de partido']], [ch('fixture'), ch('en-vivo')]),
  ] },
];
const sinEmoji = o => ({ ...o, emoji_id: o.emoji?.id ?? null, emoji_name: o.emoji?.name ?? null, emoji_animated: !!o.emoji?.animated, emoji: undefined });
const prompts = ob.prompts.map(p => ({ ...p, options: p.options.map(sinEmoji) }));
for (const p of NUEVAS) {
  if (prompts.some(x => x.title === p.title)) continue;
  log('pregunta nueva', p.title, '→', p.options.map(o => o.title).join(' / '));
  prompts.push({ id: idNuevo(), ...p });
}
const PUBLICOS = ['bienvenida', 'anuncios', 'noticias', 'resultados', 'fixture', 'en-vivo', 'tribuna', 'watchparty', 'pruebas'];
const defaults = [...ob.default_channel_ids];
for (const nombre of PUBLICOS) { const id = ch(nombre); if (!defaults.includes(id)) { log('canal por defecto', nombre); defaults.push(id); } }

const cambio = prompts.length !== ob.prompts.length || defaults.length !== ob.default_channel_ids.length;
if (!cambio) console.log('Onboarding ya al día.');
else if (APLICAR) {
  await api('PUT', `/guilds/${G}/onboarding`, { prompts, default_channel_ids: defaults, enabled: ob.enabled, mode: ob.mode });
  console.log('Onboarding actualizado.');
}
if (!APLICAR) console.log('Plan mostrado. Para aplicarlo: --aplicar');
console.log('roles:', JSON.stringify(rid));
