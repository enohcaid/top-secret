// Eventos de Discord (los de arriba del servidor, con "Me interesa" y recordatorio) para cada partido del fixture.
// Lo usa sync.mjs. Sin estado local: la clave va en la última línea de la descripción del evento.
// · Crea los partidos con hora de los próximos DIAS días; si el partido se cae del fixture, borra su evento.
import { LIGA_VISIBLE } from '../social/lib/datos.mjs';

const DIAS = 21, DURACION_MIN = 100;
const claveDe = e => e.description?.match(/\n(ev-[^\n]+)$/)?.[1];

export async function sincronizarEventos({ api, G, fixture, prueba = false, ahora = Date.now() }) {
  const hasta = ahora + DIAS * 86400e3;
  const quiero = new Map();
  for (const f of fixture) {
    if (!/^\d{1,2}:\d{2}$/.test(f.time || '')) continue;                       // sin hora no hay evento
    const inicio = Date.parse(`${f.date}T${f.time.padStart(5, '0')}:00-03:00`);
    if (!(inicio > ahora && inicio < hasta)) continue;
    const k = `ev-${f.date}-${f.time}-${f.league}-${f.rival}`;
    const lv = f.isHome === true ? 'Local' : f.isHome === false ? 'Visitante' : '';
    quiero.set(k, {
      name: `Top Secret vs ${f.rival}`.slice(0, 100),
      description: [`${LIGA_VISIBLE(f.league)}${f.instancia ? ' · ' + f.instancia : ''}${lv ? ' · ' + lv : ''}`,
        'En vivo por Twitch, YouTube y Kick. Para verlo juntos: canal de voz Watch Party.', '', k].join('\n'),
      scheduled_start_time: new Date(inicio).toISOString(),
      scheduled_end_time: new Date(inicio + DURACION_MIN * 60e3).toISOString(),
      privacy_level: 2, entity_type: 3,
      entity_metadata: { location: 'twitch.tv/topsecretfc' },
    });
  }
  const yo = (await api('GET', '/users/@me')).id;
  const existentes = (await api('GET', `/guilds/${G}/scheduled-events`)).filter(e => e.creator_id === yo && claveDe(e));
  const hechos = [];
  for (const e of existentes) {
    const k = claveDe(e);
    if (quiero.has(k)) { quiero.delete(k); continue; }
    if (e.status !== 1) continue;                                               // solo se borran los que no arrancaron
    hechos.push('evento borrado ' + k);
    if (!prueba) await api('DELETE', `/guilds/${G}/scheduled-events/${e.id}`);
  }
  for (const [k, ev] of quiero) {
    hechos.push('evento nuevo ' + k);
    if (!prueba) await api('POST', `/guilds/${G}/scheduled-events`, ev);
  }
  return hechos;
}
