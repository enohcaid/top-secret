// Código del plantel para el Discord (2026-12-10). Con él, un jugador entra directo a los canales del plantel:
//   - link privado: https://topsecret.ar/plantel-discord.html?c=<CÓDIGO>  (elige su gamertag y entra con Discord)
//   - o en Discord:  /soy  gamertag:<el suyo>  codigo:<CÓDIGO>
// Se guarda en KV discord_codigo (solo lo lee el Worker; /kv no deja leer claves discord_*).
//   node scripts/discord/codigo.mjs            → muestra el código vigente (o crea uno si no hay)
//   node scripts/discord/codigo.mjs --nuevo    → genera otro (el anterior deja de servir: usar si el link se filtró)
import crypto from 'crypto';
import { need, loadEnv } from '../lib/env.mjs';
loadEnv();

const URL_KV = `https://api.cloudflare.com/client/v4/accounts/${need('CF_ACCOUNT_ID')}/storage/kv/namespaces/${need('KV_NAMESPACE_ID')}/values/discord_codigo`;
const AUTH = { 'X-Auth-Email': need('CF_EMAIL'), 'X-Auth-Key': need('CF_API_KEY') };

let codigo = null;
if (!process.argv.includes('--nuevo')) {
  const r = await fetch(URL_KV, { headers: AUTH });
  if (r.ok) codigo = (await r.text()).trim();
}
if (!codigo) {
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // sin 0/O ni 1/I/L para que no se confundan
  codigo = Array.from(crypto.randomBytes(8), b => ABC[b % ABC.length]).join('');
  const w = await fetch(URL_KV, { method: 'PUT', headers: { ...AUTH, 'Content-Type': 'text/plain' }, body: codigo });
  if (!w.ok) throw new Error('KV: ' + w.status + ' ' + await w.text());
  console.log('Código nuevo guardado.');
}
console.log('Código del plantel:', codigo);
console.log('Link privado:      https://topsecret.ar/plantel-discord.html?c=' + codigo);
