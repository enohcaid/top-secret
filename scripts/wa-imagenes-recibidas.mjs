// Solo lectura: lista (y baja) imágenes recientes del WhatsApp de Juan a través del puente del consultorio
// (acceso local de PracticeMCS/puente-wa, sin otra vinculación). No manda nada.
//   node scripts/wa-imagenes-recibidas.mjs [--horas 12]                 lista
//   node scripts/wa-imagenes-recibidas.mjs --bajar <msgId> <salida.jpg>  baja una
import fs from 'fs'; import path from 'path';
const PUENTE = path.resolve(import.meta.dirname, '../../PracticeMCS/puente-wa/.local.json');
const { puerto, clave } = JSON.parse(fs.readFileSync(PUENTE, 'utf8'));
const args = process.argv.slice(2), opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const evaluar = async (fn, ...a) => { const r = await fetch(`http://127.0.0.1:${puerto}/evaluar`, { method: 'POST', headers: { 'x-local': clave, 'content-type': 'application/json' }, body: JSON.stringify({ fn: fn.toString(), args: a }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error); return j.r; };
if (args[0] === '--bajar') {
  const [, id, out] = args;
  const b64 = await evaluar(async id => {
    const msg = window.require('WAWebCollections').Msg.get(id); if (!msg) return null;
    if (msg.mediaData?.mediaStage !== 'RESOLVED') await msg.downloadMedia({ downloadEvenIfExpensive: true, rmrReason: 1 });
    const buf = await (window.Store?.DownloadManager || window.require("WAWebDownloadManager").downloadManager).downloadAndMaybeDecrypt({ directPath: msg.directPath, encFilehash: msg.encFilehash, filehash: msg.filehash, mediaKey: msg.mediaKey, mediaKeyTimestamp: msg.mediaKeyTimestamp, type: msg.type, signal: (new AbortController()).signal });
    return window.WWebJS.arrayBufferToBase64Async(buf);
  }, id);
  if (!b64) throw new Error('no encontré el mensaje');
  fs.writeFileSync(out, Buffer.from(b64, 'base64')); console.log('OK', out, fs.statSync(out).size, 'bytes');
  process.exit(0);
}
const horas = +(opt('--horas') || 12);
const r = await evaluar(desde => window.require('WAWebCollections').Msg.getModelsArray()
  .filter(m => m.t >= desde && (m.type === 'image' || m.type === 'document' && /image/.test(m.mimetype || '')))
  .sort((a, b) => b.t - a.t)
  .filter(m => m.id.remote.user !== 'status').map(m => { const c = window.require('WAWebCollections').Chat.get(m.id.remote); return [m.id._serialized || m.id.toString(), new Date(m.t * 1000).toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' }), m.id.fromMe ? 'yo' : 'recibida', (c?.formattedTitle || c?.name || m.id.remote.user || ''), (m.caption || '').slice(0, 80)]; }),
  Math.floor(Date.now() / 1000) - horas * 3600);
for (const x of r) console.log(x.join(' | ')); if (!r.length) console.log('sin imágenes en las últimas', horas, 'h');
