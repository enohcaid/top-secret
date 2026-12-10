// Copia las claves de transmisión de .env a los secretos del Worker (las entrega /estacion/claves a la estación con el
// código de operador). Correr de nuevo si cambia alguna clave:  node scripts/estacion/secretos-worker.mjs
import { loadEnv } from '../lib/env.mjs';
const E = loadEnv();
const NOMBRES = ['TWITCH_STREAM_KEY', 'TWITCH_RTMP_URL', 'KICK_RTMP_URL', 'KICK_STREAM_KEY', 'YT_RTMP_URL', 'YT_STREAM_KEY'];
const h = { 'X-Auth-Email': E.CF_EMAIL, 'X-Auth-Key': E.CF_API_KEY, 'Content-Type': 'application/json' };
for (const n of NOMBRES) {
  if (!E[n]) { console.log(n, '(no está en .env, se omite)'); continue; }
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${E.CF_ACCOUNT_ID}/workers/scripts/top-secret-proxy/secrets`, { method: 'PUT', headers: h, body: JSON.stringify({ name: n, text: E[n], type: 'secret_text' }) });
  console.log(n, r.ok ? 'ok' : `${r.status} ${(await r.text()).slice(0, 150)}`);
}
