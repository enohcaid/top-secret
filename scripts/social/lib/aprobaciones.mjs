// Lotes de aprobación (KV `aprobaciones` del Worker, el mismo que lee aprobar.html). La PC los escribe por la
// API de Cloudflare (credenciales del .env); la página solo cambia decisión y texto vía el Worker.
import { need } from '../../lib/env.mjs';
import { creditoTexto } from '../../lib/musica.mjs';

const KV = k => `https://api.cloudflare.com/client/v4/accounts/${need('CF_ACCOUNT_ID')}/storage/kv/namespaces/${need('KV_NAMESPACE_ID')}/values/${k}`;
const AUTH = () => ({ 'X-Auth-Email': need('CF_EMAIL'), 'X-Auth-Key': need('CF_API_KEY') });
export const PAGINA = 'https://topsecret.ar/aprobar.html';
// Juan aprueba desde otra PC (2026-11-20): esta PC ya no abre aprobar.html sola. Para volver a abrirla acá: APROBAR_ABRIR=1 en el .env.
export async function abrirAprobaciones() {
  if (process.env.APROBAR_ABRIR !== '1') return;
  const { spawn } = await import('child_process');
  spawn('cmd', ['/c', 'start', '', PAGINA], { detached: true, stdio: 'ignore' }).unref();
}

export async function leerKV(clave, porDefecto) {
  const r = await fetch(KV(clave), { headers: AUTH() });
  if (r.status === 404) return porDefecto;
  if (!r.ok) throw new Error(`KV ${clave}: ${r.status}`);
  return r.json();
}
export async function guardarKV(clave, valor) {
  const r = await fetch(KV(clave), { method: 'PUT', headers: { ...AUTH(), 'Content-Type': 'application/json' }, body: JSON.stringify(valor) });
  if (!r.ok) throw new Error(`KV PUT ${clave}: ${r.status} ${await r.text()}`);
}

export const leer = () => leerKV('aprobaciones', { lotes: [] });

// Agrega (o reemplaza, si ya existe con ese id) un lote. Se guardan como mucho los últimos 40 (con 15 se caían
// lotes programados todavía sin publicar cuando entraban varias piezas juntas, 2026-10-15).
// Cada publicación con música dice qué tema suena (Juan, 2026-10-28): `musica` = título del tema de The Shorts.
export async function agregarLote(lote) {
  for (const p of lote.piezas || []) {
    if (p.musica && typeof p.texto === 'string' && !p.texto.includes(p.musica)) p.texto = `${p.texto.trimEnd()}\n\n${creditoTexto(p.musica)}`;
  }
  const data = await leer();
  // los temas descartados (sección Discards) no se podan: quedan hasta que Juan dé la orden (2026-11-09)
  // ni lo que está vivo (2026-12-31, "Crear contenido" sin freno: entran lotes sin parar y la poda se llevaba lo
  // programado): del último mes, lo pendiente, lo aprobado sin publicar y las ideas aprobadas todavía en producción
  const mes = Date.now() - 30 * 86400e3;
  const vivo = l => Date.parse(l.creado) > mes && (l.piezas || []).some(p => p.decision === 'pendiente'
    || (l.etapa === 'guion' ? p.decision === 'aprobada' && !['lista', 'manual'].includes(p.produccion?.estado) && !(p.produccion?.estado === 'error' && (p.produccion.reintentos || 0) >= 2)
      : p.decision === 'aprobada' && p.estado !== 'publicado'));
  const guardar = l => (l.etapa === 'musica' && (l.estado === 'descartado' || l.descartar)) || vivo(l);
  const resto = [lote, ...data.lotes.filter(l => l.id !== lote.id)];
  const fijos = resto.filter(l => l !== lote && guardar(l));
  data.lotes = [...resto.filter(l => !fijos.includes(l)).slice(0, 40), ...fijos];
  await guardarKV('aprobaciones', data);
}

// Cambia campos de una pieza releyendo justo antes (Juan puede estar aprobando otras piezas al mismo tiempo).
export async function actualizarPieza(loteId, piezaId, cambios) {
  const data = await leer();
  const p = data.lotes.find(l => l.id === loteId)?.piezas.find(x => x.id === piezaId);
  if (!p) return null;
  Object.assign(p, cambios);
  await guardarKV('aprobaciones', data);
  return p;
}
