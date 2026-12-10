// Sube a R2 los clips del palco del overlay (fuentes/stream/clips/<gt>/<emoción>.webm) del plantel actual y escribe
// scripts/estacion/recursos.json, que la estación de transmisión lee para bajarlos por el /media público.
//   node scripts/estacion/recursos.mjs        (correr cuando cambia el plantel o se rehacen los clips; después commit)
// /media se cachea un año: cada corrida sube a un prefijo nuevo (estacion/clips/<fecha>) para no servir clips viejos.
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { ROOT } from '../lib/env.mjs';
import { putFile } from '../lib/r2.mjs';

await import(pathToFileURL(path.join(ROOT, 'plantel-datos.js')).href);
const plantel = globalThis.TSPlantel.ROSTER_T5;
const DIR = path.join(ROOT, 'fuentes/stream/clips');
const indice = JSON.parse(fs.readFileSync(path.join(DIR, 'indice.json'), 'utf8'));
const prefijo = `estacion/clips/${new Date().toISOString().slice(0, 10)}`;
const clips = {};
for (const p of plantel) {
  const gt = p.key || p.gt;
  const i = indice[gt];
  if (!i) { console.log(`${gt}: sin clips en el índice (no aparece en el palco)`); continue; }
  const emociones = i.emociones.filter(e => fs.existsSync(path.join(DIR, gt, e + '.webm')));
  for (const e of emociones) await putFile(path.join(DIR, gt, e + '.webm'), `${prefijo}/${gt}/${e}.webm`);
  clips[gt] = { num: i.num || '', emociones };
  console.log(`${gt}: ${emociones.length} clips`);
}
fs.writeFileSync(path.join(ROOT, 'scripts/estacion/recursos.json'), JSON.stringify({ prefijo, clips }, null, 1) + '\n');
console.log('recursos.json listo:', prefijo);
