// Sincroniza el Discord TOP SECRET FC con los datos del sitio (seed_matches.js + fixture de torneos-datos.js/Firestore).
//   node scripts/discord/sync.mjs [--prueba]
// · #resultados: un mensaje por partido nuevo (últimos DIAS_RESULTADOS días). Clave en el pie del mensaje → no repite.
// · #fixture: UN mensaje fijo con los próximos partidos (se edita cada corrida) + aviso "hoy juega" el día del partido.
// Sin estado local: lo ya publicado se lee de los mensajes del bot en cada canal, así corre igual desde cualquier PC
// o desde GitHub Actions (.github/workflows/discord-sync.yml).
// --prueba: muestra lo que publicaría, sin publicar.
import { loadEnv } from '../lib/env.mjs';
import { buscarCanal } from './nombres.mjs';
import { cargar, resumen, hoyART, diaSemana, fechaCorta, LIGA_VISIBLE } from '../social/lib/datos.mjs';
import { WORKER_BASE } from '../lib/env.mjs';
import { sincronizarEventos } from './eventos.mjs';
loadEnv();
const T = process.env.DISCORD_BOT_TOKEN, G = process.env.DISCORD_GUILD_ID;
const PRUEBA = process.argv.includes('--prueba');
const DIAS_RESULTADOS = 3;
const COLOR = { V: 0x2E9E5B, E: 0xC9A227, D: 0xC0392B, oro: 0xE4C779 };
const api = async (m, u, b) => {
  for (;;) {
    const r = await fetch('https://discord.com/api/v10' + u, { method: m, headers: { Authorization: 'Bot ' + T, 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined });
    if (r.status === 429) { const espera = ((await r.json()).retry_after || 1) * 1000 + 200; await new Promise(s => setTimeout(s, espera)); continue; }
    if (!r.ok) throw new Error(`${m} ${u} → ${r.status} ${await r.text()}`);
    return r.status === 204 ? null : r.json();
  }
};
const canales = await api('GET', `/guilds/${G}/channels`);
const canal = n => buscarCanal(canales, n).id;
const yo = (await api('GET', '/users/@me')).id;
const mios = async id => (await api('GET', `/channels/${id}/messages?limit=100`)).filter(m => m.author.id === yo);
const claveDe = m => m.embeds?.[0]?.footer?.text?.match(/· ([^·]+)$/)?.[1]?.trim();
const publicar = async (id, body, que, roles = []) => { console.log(PRUEBA ? '[prueba]' : '→', que); if (!PRUEBA) await api('POST', `/channels/${id}/messages`, { ...body, allowed_mentions: { parse: [], roles } }); };

const { partidos, fixture, roster } = await cargar();
const hoy = hoyART();
const desde = new Date(Date.parse(hoy + 'T12:00:00-03:00') - DIAS_RESULTADOS * 86400000).toISOString().slice(0, 10);

// ── Resultados ──
const chRes = canal('resultados');
const yaRes = new Set((await mios(chRes)).map(claveDe).filter(Boolean));
for (const m of partidos.filter(p => p.date >= desde && p.date <= hoy).sort((a, b) => a.date.localeCompare(b.date))) {
  const k = `res-${m.date}-${m.league}-${m.rival}`;
  if (yaRes.has(k)) continue;
  const que = m.res === 'V' ? 'Victoria' : m.res === 'E' ? 'Empate' : 'Derrota';
  const goles = (m.players || []).filter(p => p.goals > 0).map(p => `${p.matched || p.name}${p.goals > 1 ? ' x' + p.goals : ''}`);
  const mvp = (m.players || []).find(p => p.mom);
  const asis = (m.players || []).filter(p => p.assists > 0).map(p => `${p.matched || p.name}${p.assists > 1 ? ' x' + p.assists : ''}`);
  const notas = (m.players || []).filter(p => p.rating).sort((a, b) => b.rating - a.rating).map(p => `${p.matched || p.name} ${Number(p.rating).toFixed(1)}`);
  await publicar(chRes, { embeds: [{
    color: COLOR[m.res],
    title: `${que} ${m.gf}-${m.gc} vs ${m.rival}`,
    description: `${LIGA_VISIBLE(m.league)} · ${diaSemana(m.date)} ${fechaCorta(m.date)}${m.isHome === true ? ' · Local' : m.isHome === false ? ' · Visitante' : ''}`,
    fields: [
      ...(goles.length ? [{ name: 'Goles', value: goles.join(', ') }] : []),
      ...(asis.length ? [{ name: 'Asistencias', value: asis.join(', ') }] : []),
      ...(mvp ? [{ name: 'Figura', value: mvp.matched || mvp.name }] : []),
      ...(notas.length ? [{ name: 'Notas', value: notas.join(' · ').slice(0, 1024) }] : []),
    ],
    ...(m.escudo ? { thumbnail: { url: m.escudo } } : {}),
    url: 'https://topsecret.ar/calendario.html',
    footer: { text: `TOP SECRET FC · ${k}` },
  }] }, `resultado ${k}`);
}

// ── Fixture: mensaje fijo con lo que viene ──
const chFix = canal('fixture');
const proximos = fixture.filter(f => f.date >= hoy).slice(0, 10);
const linea = f => `**${diaSemana(f.date)} ${fechaCorta(f.date)}${f.time ? ' · ' + f.time : ''}** — ${LIGA_VISIBLE(f.league)} vs ${f.rival}${f.isHome === true ? ' (L)' : f.isHome === false ? ' (V)' : ''}`;
const embedFix = { color: COLOR.oro, title: 'Próximos partidos',
  description: proximos.length ? proximos.map(linea).join('\n') : 'No hay partidos cargados todavía. Apenas se confirme el fixture, aparece acá.',
  url: 'https://topsecret.ar/calendario.html', footer: { text: 'Hora argentina · se actualiza solo · fixture-fijo' } };
const misFix = await mios(chFix);
const fijo = misFix.find(m => claveDe(m) === 'fixture-fijo');
if (fijo) { if (JSON.stringify(fijo.embeds[0].description) !== JSON.stringify(embedFix.description)) { console.log(PRUEBA ? '[prueba]' : '→', 'fixture actualizado'); if (!PRUEBA) await api('PATCH', `/channels/${chFix}/messages/${fijo.id}`, { embeds: [embedFix] }); } }
else await publicar(chFix, { embeds: [embedFix] }, 'fixture fijo (nuevo)');

// ── Eventos de Discord para cada partido (eventos.mjs) ──
for (const h of await sincronizarEventos({ api, G, fixture, prueba: PRUEBA })) console.log(PRUEBA ? '[prueba]' : '→', h);

// ── Aviso el día del partido (menciona al rol "Avisos de partido", que se elige en la entrada: comunidad.mjs) ──
const rolAvisos = (await api('GET', `/guilds/${G}/roles`)).find(r => r.name === 'Avisos de partido')?.id;
const yaHoy = new Set(misFix.map(claveDe).filter(Boolean));
for (const f of fixture.filter(x => x.date === hoy)) {
  const k = `hoy-${f.date}-${f.league}-${f.rival}`;
  if (yaHoy.has(k)) continue;
  await publicar(chFix, { ...(rolAvisos ? { content: `<@&${rolAvisos}>` } : {}), embeds: [{ color: COLOR.oro, title: `Hoy juega Top Secret`, description: `${LIGA_VISIBLE(f.league)} vs **${f.rival}**${f.time ? ` · ${f.time} hs` : ''}${f.isHome === true ? ' · Local' : f.isHome === false ? ' · Visitante' : ''}\nSeguilo en vivo: https://www.twitch.tv/topsecretfc · para verlo juntos, canal de voz Watch Party`,
    ...(f.escudo ? { thumbnail: { url: f.escudo } } : {}), footer: { text: `TOP SECRET FC · ${k}` } }] }, `aviso ${k}`, rolAvisos ? [rolAvisos] : []);
}
// ── Datos para los comandos del bot (/proximo, /tabla, /jugador, /vincular): el Worker responde desde acá ──
const traer = async (ruta) => { try { const r = await fetch(WORKER_BASE + ruta); return r.ok ? await r.json() : null; } catch { return null; } };
const esTS = n => /top\s*secret/i.test(n || '');
const tablas = {};
const vpn = await traer('/vpn-table');
if (Array.isArray(vpn)) tablas.VPN = { filas: vpn.map(x => ({ n: x.team?.name, pts: x.pts, pj: x.gp, dg: x.gd, ts: esTS(x.team?.name) })) };
const vpug = await traer('/vpug-table-primera');
if (vpug?.teams) tablas.VPUG = { titulo: vpug.division || '', filas: vpug.teams.map(x => ({ n: x.name, pts: x.pts, pj: x.gp, dg: x.gd, ts: esTS(x.name) })) };
const eg = await traer('/eg-table');
if (Array.isArray(eg)) tablas['Espacio Gamer'] = { filas: eg.map(x => ({ n: x.name, pts: x.pts, pj: x.gp, dg: x.gd, ts: esTS(x.name) })) };
// Estadísticas del plantel: la T5 si ya tiene partidos; si no, la temporada anterior
const T5 = '2026-12-09';
const deT5 = partidos.filter(m => m.date >= T5);
const tramo = deT5.length ? deT5 : partidos.filter(m => m.date < T5);
const res = resumen(tramo);
const PLAT = { ps: 'PlayStation', xbox: 'Xbox', pc: 'PC' };
const roles = await api('GET', `/guilds/${G}/roles`);
const NOMBRES_PLANTEL = ['Presidencia', 'Directiva', 'Cuerpo técnico', 'Capitán', 'Plantel', 'A prueba'];
const ADMIN = '1491066848513626112';
const snapshot = {
  actualizado: new Date().toISOString(),
  proximos: proximos.map(f => ({ cuando: `${diaSemana(f.date)} ${fechaCorta(f.date)}${f.time ? ' · ' + f.time : ''}`, liga: LIGA_VISIBLE(f.league), rival: f.rival, lv: f.isHome === true ? 'L' : f.isHome === false ? 'V' : '' })),
  tablas,
  tramoStats: deT5.length ? 'Temporada 5' : 'Temporada 4',
  plantel: (roster || []).map(p => {
    const j = res.jugadores[p.key];
    const prom = j?.ratings?.length ? j.ratings.reduce((a, b) => a + b, 0) / j.ratings.length : 0;
    return { gt: p.key, num: p.num, posn: p.posn, plataforma: PLAT[p.plataforma] || p.plataforma || '', foto: `${WORKER_BASE}/media/Renders/${encodeURIComponent(p.key)}/Frente4.png`,
      stats: j ? { pj: j.pj, goles: j.goles, asist: j.asist, prom } : null };
  }),
  rolesPlantel: [ADMIN, ...roles.filter(r => NOMBRES_PLANTEL.includes(r.name)).map(r => r.id)],
  rolPlantel: roles.find(r => r.name === 'Plantel')?.id,
  rolesMando: [ADMIN, ...roles.filter(r => ['Presidencia', 'Directiva', 'Cuerpo técnico'].includes(r.name)).map(r => r.id)],
};
if (PRUEBA) console.log('[prueba] datos del bot:', JSON.stringify(snapshot).slice(0, 600));
else {
  const r = await fetch(WORKER_BASE + '/discord-datos', { method: 'POST', headers: { Authorization: 'Bot ' + T, 'Content-Type': 'application/json' }, body: JSON.stringify(snapshot) });
  console.log('→ datos del bot', r.status);
}
console.log('sync listo');
