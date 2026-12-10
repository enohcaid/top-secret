// Código de operador de la estación de transmisión: con él, la PC del jugador pide cada noche las claves de las redes
// al Worker (/estacion/claves). Se guarda en KV estacion_codigo (/kv no deja leer claves estacion_*) y en el .env de
// drygan (ESTACION_CODIGO: la usa retransmitir.mjs para el latido que coordina quién transmite).
//   node scripts/estacion/codigo.mjs            → muestra el código vigente (o crea uno si no hay)
//   node scripts/estacion/codigo.mjs --nuevo    → genera otro: la estación instalada deja de poder transmitir hasta
//                                                 que se le cargue el nuevo (usar si el código se filtró)
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { need, loadEnv, ROOT } from '../lib/env.mjs';
loadEnv();

const URL_KV = `https://api.cloudflare.com/client/v4/accounts/${need('CF_ACCOUNT_ID')}/storage/kv/namespaces/${need('KV_NAMESPACE_ID')}/values/estacion_codigo`;
const AUTH = { 'X-Auth-Email': need('CF_EMAIL'), 'X-Auth-Key': need('CF_API_KEY') };

let codigo = null;
if (!process.argv.includes('--nuevo')) {
  const r = await fetch(URL_KV, { headers: AUTH });
  if (r.ok) codigo = (await r.text()).trim();
}
if (!codigo) {
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // sin 0/O ni 1/I/L
  const p = () => Array.from(crypto.randomBytes(4), b => ABC[b % ABC.length]).join('');
  codigo = `${p()}-${p()}-${p()}`;
  const w = await fetch(URL_KV, { method: 'PUT', headers: { ...AUTH, 'Content-Type': 'text/plain' }, body: codigo });
  if (!w.ok) throw new Error('KV: ' + w.status + ' ' + await w.text());
  console.log('Código nuevo guardado.');
}
// El .env de drygan siempre con el vigente
const envFile = path.join(ROOT, '.env');
let txt = fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf8') : '';
if (/^ESTACION_CODIGO=.*$/m.test(txt)) txt = txt.replace(/^ESTACION_CODIGO=.*$/m, `ESTACION_CODIGO=${codigo}`);
else txt = txt.replace(/\s*$/, '') + `\n# Estación de transmisión (scripts/estacion/codigo.mjs)\nESTACION_CODIGO=${codigo}\n`;
fs.writeFileSync(envFile, txt);
console.log('Código de la estación:', codigo);
console.log('Instalador: https://topsecret.ar/estacion.html');
