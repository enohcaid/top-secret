#!/usr/bin/env node
/**
 * Reconecta @fctopsecret y la página de Facebook cuando el token de Meta deja de servir (p. ej. cambio de contraseña).
 * Antes: developers.facebook.com/tools/explorer → app "Top Secret FC Publicador" → Token de usuario → Generate Access
 * Token → Copiar. El token se toma del portapapeles: nunca pasa por el chat.
 *   node scripts/meta-renovar.mjs
 * Lo cambia por uno largo, saca el token permanente de la página, verifica las cuentas y recién ahí actualiza .env.
 */
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { ROOT, loadEnv } from './lib/env.mjs';
const E = loadEnv(), G = 'https://graph.facebook.com/v21.0', ENV = path.join(ROOT, '.env');
const ps = c => execFileSync('powershell', ['-NoProfile', '-Command', c], { encoding: 'utf8' });
const get = async (ruta, p) => {
  const j = await (await fetch(`${G}${ruta}?${new URLSearchParams(p)}`, { signal: AbortSignal.timeout(30000) })).json();
  if (j.error) throw new Error(`${ruta}: ${j.error.message}`);
  return j;
};
try {
  const corto = ps('Get-Clipboard -Raw').trim();
  if (!/^EAA[A-Za-z0-9]{60,}$/.test(corto)) throw new Error('en el portapapeles no hay un token de Facebook (empieza con EAA)');
  const app = `${E.META_APP_ID}|${E.META_APP_SECRET}`;
  const d = (await get('/debug_token', { input_token: corto, access_token: app })).data;
  if (!d.is_valid || String(d.app_id) !== String(E.META_APP_ID)) throw new Error('el token no es válido o es de otra app: elegí "Top Secret FC Publicador"');
  const faltan = ['pages_show_list', 'pages_read_engagement', 'pages_manage_posts', 'instagram_basic', 'instagram_content_publish'].filter(s => !d.scopes.includes(s));
  if (faltan.length) throw new Error('faltan permisos: ' + faltan.join(', '));
  const usuario = (await get('/oauth/access_token', { grant_type: 'fb_exchange_token', client_id: E.META_APP_ID, client_secret: E.META_APP_SECRET, fb_exchange_token: corto })).access_token;
  const pagina = (await get(`/${E.META_PAGE_ID}`, { fields: 'name,access_token', access_token: usuario }));
  if (!pagina.access_token) throw new Error('no diste acceso a la página TOP Secret FC: volvé a generarlo y marcala');
  const ig = await get(`/${E.META_IG_ID}`, { fields: 'username', access_token: pagina.access_token });
  const dp = (await get('/debug_token', { input_token: pagina.access_token, access_token: app })).data;
  let s = fs.readFileSync(ENV, 'utf8');
  for (const [k, v] of [['META_USER_TOKEN', usuario], ['META_PAGE_TOKEN', pagina.access_token]]) {
    const re = new RegExp(`^${k}=[^\\r\\n]*`, 'm');
    if (!re.test(s)) throw new Error(`no encuentro ${k} en .env`);
    s = s.replace(re, () => `${k}=${v}`);
  }
  fs.writeFileSync(ENV, s);
  try { ps("Set-Clipboard -Value ' '"); } catch { console.log('OJO: no pude vaciar el portapapeles, copiá otra cosa encima.'); }
  console.log(`Reconectado: página ${pagina.name} + @${ig.username}. Token de página: ${dp.expires_at ? 'vence ' + new Date(dp.expires_at * 1000).toISOString().slice(0, 10) : 'permanente'}`);
} catch (e) { console.log('No se pudo:', e.message); process.exitCode = 1; }
