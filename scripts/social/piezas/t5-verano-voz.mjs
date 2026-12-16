#!/usr/bin/env node
// Voz del tráiler "Temporada 5 · Verano en Río" (2026-12-16). Juan: "la voz de la mujer no queda bien" → voz masculina de
// tráiler con Gemini TTS (rioplatense pedido por texto). Una frase por archivo para ubicarlas sobre la música.
//   node scripts/social/piezas/t5-verano-voz.mjs [--voz Algenib]   → fuentes/redes/t5-verano/voz/<n>.wav (+ voz.json con duraciones)
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { spawnSync } from 'child_process';
import ffmpeg from 'ffmpeg-static';
import { ROOT } from '../../lib/env.mjs';
import { sintetizar } from '../../tts/gemini-voz.mjs';
import { duracion } from '../lib/voz.mjs';

const args = process.argv.slice(2);
const VOZ = args.includes('--voz') ? args[args.indexOf('--voz') + 1] : 'Algenib';
const DIR = path.join(ROOT, 'fuentes/redes/t5-verano/voz');
fs.mkdirSync(DIR, { recursive: true });

const ESTILO = 'Sos la voz de un tráiler de cine. Hablá en español rioplatense de Buenos Aires (voseo, acento argentino), con voz grave, cálida y profunda, ' +
  'ritmo pausado y mucho peso en cada palabra, como el anuncio de una película épica de verano. Sin exagerar, sin gritar. ';
export const FRASES = [
  { id: 'v1', t: 'Este verano...', e: 'Casi en un susurro, misterioso, dejando la frase en el aire.' },
  { id: 'v2', t: 'Top Secret se va a Río.', e: 'Firme y con una sonrisa contenida.' },
  { id: 'v3', t: 'Un plantel nuevo. Una playa entera. Un predio que no duerme.', e: 'Rítmico, con una pausa marcada entre cada parte.' },
  { id: 'v4', t: 'De día, se juega en la arena.', e: 'Luminoso, con energía que empieza a subir.' },
  { id: 'v5', t: 'De noche, se entrena.', e: 'Más grave y serio, con determinación.' },
  { id: 'v6', t: 'Récords para romper. Secretos por descubrir.', e: 'Desafiante, con intriga en la segunda parte.' },
  { id: 'v10', t: 'Y si llegás hasta el final...', e: 'Bajando la voz, misterioso, como quien cuenta un secreto.' },
  { id: 'v11', t: 'desbloqueás un modo secreto para ver la web del club.', e: 'Con intriga y una sonrisa, revelando algo que pocos saben.' },
  { id: 'v7', t: 'Temporada cinco.', e: 'Épico, lento, cada palabra pesada, como el título de la película.' },
  { id: 'v8', t: 'Verano en Río.', e: 'Épico y luminoso, cerrando el título con orgullo.' },
  { id: 'v9', t: 'Jugalo ya, en topsecret punto ar.', e: 'Cercano y directo, invitando.' },
];

const info = {};
for (const f of FRASES) {
  const h = crypto.createHash('sha1').update(JSON.stringify([VOZ, ESTILO, f.t, f.e])).digest('hex').slice(0, 8);
  const wav = path.join(DIR, `${f.id}-${VOZ}-${h}.wav`);
  if (!fs.existsSync(wav)) {
    const pcm = await sintetizar(f.t, f.e, VOZ, undefined, 0, `${ESTILO}${f.e} Decí exactamente esto, sin agregar nada: ${f.t}`);
    const raw = wav.replace(/\.wav$/, '.pcm'); fs.writeFileSync(raw, pcm);
    // recorta silencios de punta y cola
    spawnSync(ffmpeg, ['-y', '-v', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', raw, '-af',
      'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', wav]);
    fs.rmSync(raw);
  }
  info[f.id] = { archivo: wav, dur: duracion(wav), texto: f.t };
  console.log(`${f.id} ${info[f.id].dur.toFixed(2)} s · ${f.t}`);
}
fs.writeFileSync(path.join(DIR, `voz-${VOZ}.json`), JSON.stringify(info, null, 1));
