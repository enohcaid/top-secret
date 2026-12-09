#!/usr/bin/env node
/**
 * Lo que Juan se mandó a sí mismo ("Mensaje a mí mismo") en las últimas horas, leído por el puente del
 * consultorio (PracticeMCS/puente-wa, la ÚNICA vinculación del número; no abrir otra sesión).
 * Imprime los textos y guarda imágenes/archivos.
 *
 *   node scripts/wa-yo-puente.mjs [--horas 3] [--dir fuentes/wa/recibidos]
 */
import fs from 'fs';
import path from 'path';
import { ROOT } from './lib/env.mjs';

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : null; };
const horas = +(opt('--horas') || 3);
const dir = path.resolve(ROOT, opt('--dir') || 'fuentes/wa/recibidos');
const { puerto, clave } = JSON.parse(fs.readFileSync(path.resolve(ROOT, '..', 'PracticeMCS', 'puente-wa', '.local.json'), 'utf8'));
const evaluar = async (fn, ...a) => {
  const r = await fetch(`http://127.0.0.1:${puerto}/evaluar`, { method: 'POST', headers: { 'x-local': clave, 'content-type': 'application/json' }, body: JSON.stringify({ fn: fn.toString(), args: a }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error || `puente respondió ${r.status}`);
  return j.r;
};

const desde = Math.floor(Date.now() / 1000) - horas * 3600;
// El chat consigo mismo: el que tiene como id el propio número (o su @lid).
const msgs = await evaluar(t => {
  const W = window.require('WAWebCollections');
  const yo = window.require('WAWebUserPrefsMeUser');
  const ids = new Set([yo.getMeUser?.()?._serialized, yo.getMaybeMeLidUser?.()?._serialized].filter(Boolean));
  const ch = W.Chat.getModelsArray().find(c => ids.has(c.id._serialized));
  if (!ch) return { error: 'no encontré el chat propio', ids: [...ids] };
  return { chat: ch.id._serialized, lista: ch.msgs.getModelsArray().map((m, i) => ({ i, t: m.t, type: m.type, body: m.type === 'chat' ? m.body : (m.caption || ''), filename: m.filename || '' })).filter(m => m.t >= t) };
}, desde);
if (msgs.error) { console.error(msgs); process.exit(1); }
fs.mkdirSync(dir, { recursive: true });
for (const m of msgs.lista) {
  const hora = new Date(m.t * 1000).toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' });
  if (m.type === 'chat') { console.log(`[${hora}] ${m.body}`); continue; }
  if (!['image', 'document', 'video'].includes(m.type)) { console.log(`[${hora}] (${m.type})`); continue; }
  // Mismo método que scripts/wa-bajar.mjs: bajar y leer el blob propio del mensaje.
  const media = await evaluar(async (chatId, i, t) => {
    const msg = window.require('WAWebCollections').Chat.get(chatId).msgs.getModelsArray()[i];
    if (!msg || msg.t !== t) return { error: 'el chat cambió' };
    await msg.downloadMedia({ downloadEvenIfExpensive: true, rmrReason: 1, isUserInitiated: true });
    const fh = msg.mediaObject?.filehash || msg.filehash;
    const blob = msg.mediaObject?.mediaBlob?.forceToBlob() || (fh && window.require('WAWebMediaInMemoryBlobCache').InMemoryMediaBlobCache.get(fh));
    if (!blob) return { error: 'sin blob' };
    const u8 = new Uint8Array(await blob.arrayBuffer()); let bin = '';
    for (let k = 0; k < u8.length; k += 0x8000) bin += String.fromCharCode(...u8.subarray(k, k + 0x8000));
    return { data: btoa(bin), mimetype: msg.mimetype, filename: msg.filename || '' };
  }, msgs.chat, m.i, m.t).catch(e => ({ error: e.message }));
  if (!media?.data) { console.log(`[${hora}] ${m.type} sin bajar: ${media?.error}`); continue; }
  const ext = (media.mimetype.split('/')[1] || 'bin').split(';')[0].replace('jpeg', 'jpg');
  const archivo = path.join(dir, `${new Date(m.t * 1000).toISOString().slice(0, 19).replace(/[:T]/g, '-')}-yo-${m.i}.${ext}`);
  fs.writeFileSync(archivo, Buffer.from(media.data, 'base64'));
  console.log(`[${hora}] ${m.type}${m.body ? ` "${m.body}"` : ''} → ${path.relative(ROOT, archivo)}`);
}
