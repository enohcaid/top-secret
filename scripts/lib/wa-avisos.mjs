// Avisos de la comunidad de WhatsApp "TOP SECRET" (pedido de Juan, 2026-12-09): cada vez que algo sale en las redes del
// club, un mensaje en el grupo de avisos con el link. UN mensaje por publicación (no uno por red), con UN solo link: el de Instagram (si no salió ahí, el de
// otra red). Se manda con scripts/wa-enviar.mjs (puente del consultorio, la única vinculación).
//
// - No se repite: lo mandado queda en scripts/.avisos-wa.json (clave = id del lote/pedido).
// - Si el puente no responde, queda pendiente y se reintenta en la próxima corrida (hasta 24 h).
// - Discord (2026-12-09): la misma publicación sale también en #anuncios del Discord TOP SECRET FC, con todos los
//   links (ahí no satura). Registro propio en la misma entrada (campo discord), así un fallo de uno no frena al otro.
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import { ROOT, loadEnv } from './env.mjs';
loadEnv();   // DISCORD_BOT_TOKEN para el aviso en Discord

export const AVISOS_WA = '120363431029431790@g.us';   // grupo de avisos (subgrupo por defecto) de la comunidad TOP SECRET
const REG = path.join(ROOT, 'scripts', '.avisos-wa.json');
const leerReg = () => { try { return JSON.parse(fs.readFileSync(REG, 'utf8')); } catch { return {}; } };
const guardarReg = r => {
  const limite = Date.now() - 60 * 86400000;
  for (const [k, v] of Object.entries(r)) if (Date.parse(v.en) < limite) delete r[k];
  fs.writeFileSync(REG, JSON.stringify(r, null, 1));
};

const ORDEN = ['Sitio', 'YouTube', 'Instagram', 'TikTok', 'Facebook', 'X'];
// Nombre de la red a partir del método de publicación (social/publicar.mjs) o de la red (publicar-noticia-redes.mjs).
export function nombreRed(m = '') {
  if (/historia/.test(m) || m === 'sitio-borrador') return null;   // historias: duran 24 h y no tienen link propio
  if (/^sitio/.test(m)) return 'Sitio';
  if (/^ig/.test(m)) return 'Instagram';
  if (/^fb/.test(m)) return 'Facebook';
  if (/^x/.test(m)) return 'X';
  if (/^tiktok/.test(m)) return 'TikTok';
  if (/^youtube/.test(m)) return 'YouTube';
  return null;
}

// Arma el texto: título en negrita, una línea de gancho opcional y un link por red.
export function textoAviso({ titulo, gancho, links }) {
  // Juan (2026-12-09): UN solo link, el de Instagram, para no saturar avisos. Si la pieza no salió en Instagram,
  // va el de la red que siga en ORDEN (sitio, YouTube, …).
  const validos = links.filter(l => l.red && l.url && /^https:\/\//.test(l.url));
  const uno = validos.find(l => l.red === 'Instagram') || validos.sort((a, b) => ORDEN.indexOf(a.red) - ORDEN.indexOf(b.red))[0];
  if (!uno) return null;
  const t = (titulo || '').trim(), g = (gancho || '').trim();
  return [t && `*${t}*`, g && g !== t ? g : '', uno.url].filter(Boolean).join('\n');
}

// Discord: título, gancho y un link por red. Si la pieza es una nota del sitio, va también a #noticias.
function discord({ titulo, gancho, links }) {
  const validos = links.filter(l => l.red && l.url && /^https:\/\//.test(l.url)).sort((a, b) => ORDEN.indexOf(a.red) - ORDEN.indexOf(b.red));
  if (!validos.length || !process.env.DISCORD_BOT_TOKEN) return { ok: false, salida: 'sin links o sin token' };
  const t = (titulo || '').trim(), g = (gancho || '').trim();
  const texto = [t && `**${t}**`, g && g !== t ? g : '', validos.map(l => `${l.red}: ${l.url}`).join('\n')].filter(Boolean).join('\n');
  const canales = ['anuncios', ...(validos.some(l => l.red === 'Sitio' && /\/noticia/.test(l.url)) ? ['noticias'] : [])];
  let ok = true, salida = '';
  for (const canal of canales) {
    const r = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'discord', 'enviar.mjs'), '--canal', canal, '--texto', texto], { cwd: ROOT, encoding: 'utf8', timeout: 60000 });
    ok = ok && r.status === 0; salida = `${r.stdout || ''}${r.stderr || ''}`.trim().split('\n').pop();
  }
  return { ok, salida };
}

function enviar(texto) {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'wa-enviar.mjs'), '--a', AVISOS_WA, '--texto', texto],
    { cwd: ROOT, encoding: 'utf8', timeout: 4 * 60000, env: { ...process.env, WA_TIMEOUT: '200000' } });
  return { ok: r.status === 0, salida: `${r.stdout || ''}${r.stderr || ''}`.trim().split('\n').pop() };
}

// Manda el aviso de una publicación (clave única) si todavía no salió. Devuelve 'enviado' | 'ya' | 'pendiente' | 'sin-links'.
export function avisarPublicacion(clave, datos, log = console.log) {
  const reg = leerReg();
  if (reg[clave] && reg[clave].discord !== 'enviado') {   // Discord va aparte: si falló o es nuevo, se intenta igual
    const d = discord(datos); reg[clave].discord = d.ok ? 'enviado' : 'pendiente'; guardarReg(reg); log(`aviso Discord ${clave}: ${reg[clave].discord}`);
  }
  if (reg[clave]?.estado === 'enviado') return 'ya';
  const texto = textoAviso(datos);
  if (!texto) return 'sin-links';
  const r = enviar(texto);
  const d = reg[clave]?.discord === 'enviado' ? { ok: true } : discord(datos);
  reg[clave] = { estado: r.ok ? 'enviado' : 'pendiente', en: reg[clave]?.en || new Date().toISOString(), texto, discord: d.ok ? 'enviado' : 'pendiente', ...(r.ok ? {} : { error: r.salida }) };
  log(`aviso Discord ${clave}: ${d.ok ? 'enviado' : 'pendiente (' + d.salida + ')'}`);
  guardarReg(reg);
  log(`aviso WhatsApp ${clave}: ${r.ok ? 'enviado' : 'pendiente (' + r.salida + ')'}`);
  return r.ok ? 'enviado' : 'pendiente';
}

// Reintenta los avisos que quedaron pendientes (puente caído) en las últimas 24 h.
export function reintentarAvisos(log = console.log) {
  const reg = leerReg();
  let cambio = false;
  for (const [k, v] of Object.entries(reg)) {
    if (v.estado !== 'pendiente') continue;
    if (Date.now() - Date.parse(v.en) > 86400000) { v.estado = 'vencido'; cambio = true; continue; }
    const r = enviar(v.texto);
    if (r.ok) { v.estado = 'enviado'; delete v.error; } else v.error = r.salida;
    cambio = true;
    log(`aviso WhatsApp ${k} (reintento): ${r.ok ? 'enviado' : 'sigue pendiente'}`);
    if (!r.ok) break;   // puente caído: no insistir con los demás en esta corrida
  }
  if (cambio) guardarReg(reg);
}

export const yaAvisado = clave => leerReg()[clave]?.estado === 'enviado' || leerReg()[clave]?.estado === 'pendiente';
