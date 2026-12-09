#!/usr/bin/env node
/**
 * Integrantes de un grupo del WhatsApp PERSONAL de Juan y quién entró/salió, leído a través del puente
 * del consultorio (PracticeMCS/puente-wa: es la ÚNICA vinculación del número; no abrir otra sesión).
 *
 *   node scripts/wa-grupo.mjs "Top Secret" [--dias 60] [--textos]
 *
 * Imprime JSON: { grupo, integrantes:[{id, tel, nombre, admin}], eventos:[{fecha, tipo, autor, a:[…]}], textos? }
 * tipo de evento (gp2): leave = se fue, remove = lo sacaron, add/invite = entró.
 */
import fs from 'fs';
import path from 'path';
import { ROOT } from './lib/env.mjs';

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : null; };
const flag = n => { const i = args.indexOf(n); return i >= 0 ? (args.splice(i, 1), true) : false; };
const dias = +(opt('--dias') || 60);
const conTextos = flag('--textos');
const nombreGrupo = (args[0] || '').toLowerCase();
if (!nombreGrupo) { console.error('Uso: node scripts/wa-grupo.mjs "<nombre del grupo>" [--dias 60] [--textos]'); process.exit(1); }

const LOCAL = path.resolve(ROOT, '..', 'PracticeMCS', 'puente-wa', '.local.json');
if (!fs.existsSync(LOCAL)) { console.error('No encuentro el puente de WhatsApp (PracticeMCS/puente-wa/.local.json): ¿está prendido?'); process.exit(1); }
const { puerto, clave } = JSON.parse(fs.readFileSync(LOCAL, 'utf8'));
const evaluar = async (fn, ...a) => {
  const r = await fetch(`http://127.0.0.1:${puerto}/evaluar`, { method: 'POST', headers: { 'x-local': clave, 'content-type': 'application/json' }, body: JSON.stringify({ fn: fn.toString(), args: a }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error || `puente respondió ${r.status}`);
  return j.r;
};

const desde = Math.floor(Date.now() / 1000) - dias * 86400;
const res = await evaluar(async (nombre, desde, conTextos) => {
  const W = window.require('WAWebCollections');
  const grupos = W.Chat.getModelsArray().filter(c => c.id?.server === 'g.us' && (c.formattedTitle || c.name || '').toLowerCase().includes(nombre));
  if (!grupos.length) return { error: 'no encontré el grupo', grupos: W.Chat.getModelsArray().filter(c => c.id?.server === 'g.us').map(c => c.formattedTitle || c.name) };
  const ch = grupos.sort((a, b) => (b.t || 0) - (a.t || 0))[0];
  // Cargar mensajes hacia atrás hasta cubrir el lapso pedido (sin abrir el chat en pantalla).
  try {
    const Load = window.require('WAWebChatLoadMessages');
    for (let i = 0; i < 40; i++) {
      const arr = ch.msgs.getModelsArray();
      if (arr.length && arr[0].t < desde) break;
      const antes = arr.length;
      await Load.loadEarlierMsgs(ch);
      if (ch.msgs.getModelsArray().length === antes) break;
    }
  } catch {}
  const persona = id => {
    const s = id?._serialized || String(id || '');
    const c = W.Contact.get(s);
    const tel = c?.phoneNumber ? (c.phoneNumber.user || String(c.phoneNumber).split('@')[0]) : (s.endsWith('@c.us') ? s.split('@')[0] : '');
    return { id: s, tel, nombre: c?.name || c?.pushname || c?.verifiedName || c?.notifyName || '' };
  };
  const meta = ch.groupMetadata;
  const integrantes = (meta?.participants?.getModelsArray?.() || []).map(p => ({ ...persona(p.id), admin: !!(p.isAdmin || p.isSuperAdmin) }));
  const msgs = ch.msgs.getModelsArray().filter(m => m.t >= desde);
  const eventos = msgs.filter(m => m.type === 'gp2').map(m => ({
    fecha: new Date(m.t * 1000).toISOString(), tipo: m.subtype, autor: persona(m.author || m.from), a: (m.recipients || []).map(persona),
  }));
  const textos = conTextos ? msgs.filter(m => m.type === 'chat').map(m => ({ fecha: new Date(m.t * 1000).toISOString(), de: persona(m.author || m.from).nombre, texto: m.body })) : undefined;
  return { grupo: ch.formattedTitle || ch.name, primerMensaje: msgs[0] ? new Date(msgs[0].t * 1000).toISOString() : null, integrantes, eventos, textos };
}, nombreGrupo, desde, conTextos);
console.log(JSON.stringify(res, null, 1));
