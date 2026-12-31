#!/usr/bin/env node
// Estación de voces de Thrive (Juan, 2026-12-31: "¿tenemos forma de correrlo en otra PC con mejor placa?"; "usá el repo,
// el drive Z se rompe"). La GTX 1070 de drygan tarda 20–40 min por cover y a veces falla; la notebook de Juan (PCJUAN,
// RTX 5070 Laptop) lo hace en minutos.
//
// Reparto (sin carpetas compartidas): drygan hace concepto, beat por código y letra; al llegar a las voces sube el trabajo
// a R2 (`_fuentes/thrive-voces/<slug>/trabajo.json` + `instrumental.mp3`, privado: el Worker no expone `_fuentes/`).
// Esta estación corre en PCJUAN desde SU clon del repo (con su .env), baja cada trabajo pendiente, hace el cover con su
// ACE-Step local y sube `cover.mp3` + `listo.json`. drygan lo nota (watch-regen.ps1 → thrive.mjs --terminar), lo baja y
// termina el tema (letra final, aprobar.html, commit).
//
// Corre, procesa lo pendiente y se cierra: no queda nada prendido (preferencia de Juan).
//   node scripts/beats/estacion-voces.mjs [--ace <carpeta ACE-Step-1.5>]
// Instalación en PCJUAN: docs/conocimiento/estacion-voces-thrive.md
import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawnSync } from 'child_process';
import { ROOT } from '../lib/env.mjs';
import { list, getFile, putFile, putBuffer } from '../lib/r2.mjs';

const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(k); return i < 0 ? d : argv[i + 1]; };
const ACE = path.resolve(opt('--ace', process.env.ACE_DIR || path.join(process.env.LOCALAPPDATA || os.homedir(), 'TacetSin', 'ACE-Step-1.5')));
export const PREFIJO = '_fuentes/thrive-voces/';
const TMP = path.join(os.tmpdir(), 'thrive-voces');
const log = m => console.log(`${new Date().toLocaleString('sv-SE')} [estación] ${m}`);
const toml = s => JSON.stringify(String(s));
// uv: el del PATH o el módulo de Python; ffmpeg (ACE exporta el mp3 con él): el de ffmpeg-static del repo
const UV = spawnSync('uv', ['--version']).status === 0 ? ['uv'] : ['python', '-m', 'uv'];
const FFDIR = path.join(ROOT, 'node_modules', 'ffmpeg-static');
const mp3De = d => fs.existsSync(d) ? fs.readdirSync(d).find(f => f.endsWith('.mp3')) : null;

if (!fs.existsSync(path.join(ACE, 'cli.py'))) { log(`No encuentro ACE-Step en ${ACE} (ver docs/conocimiento/estacion-voces-thrive.md).`); process.exit(1); }

const claves = (await list(PREFIJO)).map(o => o.key);
const slugs = [...new Set(claves.filter(k => k.endsWith('/trabajo.json')).map(k => k.slice(PREFIJO.length).split('/')[0]))]
  .filter(s => !claves.includes(`${PREFIJO}${s}/listo.json`));
if (!slugs.length) { log('No hay temas esperando voces.'); process.exit(0); }
log(`${slugs.length} tema(s) esperando voces.`);

for (const slug of slugs) {
  const local = path.join(TMP, slug);
  fs.rmSync(local, { recursive: true, force: true }); fs.mkdirSync(local, { recursive: true });
  await getFile(`${PREFIJO}${slug}/trabajo.json`, path.join(local, 'trabajo.json'));
  const trabajo = JSON.parse(fs.readFileSync(path.join(local, 'trabajo.json'), 'utf8'));
  log(`"${trabajo.titulo}" (${slug})…`);
  const src = path.join(local, 'instrumental.mp3');
  await getFile(`${PREFIJO}${slug}/instrumental.mp3`, src);
  const salida = path.join(local, 'salida'); fs.mkdirSync(salida);
  const cfg = path.join(local, '_config.toml');
  fs.writeFileSync(cfg, [...trabajo.lineas, `src_audio = ${toml(src)}`, `batch_size = 1`, `audio_format = "mp3"`, `save_dir = ${toml(salida)}`].join('\n') + '\n');
  const t0 = Date.now();
  for (let intento = 1; intento <= 2 && !mp3De(salida); intento++) {
    if (intento > 1) log('  falló, segundo intento…');
    fs.rmSync(path.join(ACE, 'instruction.txt'), { force: true });
    // thinking=true deja un borrador en instruction.txt y espera Enter: se le mandan por stdin (como en drygan)
    spawnSync(UV[0], [...UV.slice(1), 'run', 'python', 'cli.py', '--config', cfg, '--log-level', 'WARNING'], {
      cwd: ACE, stdio: ['pipe', 'inherit', 'inherit'], input: '\n'.repeat(3), timeout: 2 * 3600000,
      env: { ...process.env, ACESTEP_GENERATION_TIMEOUT: '3600', PYTORCH_CUDA_ALLOC_CONF: 'expandable_segments:True', PYTHONIOENCODING: 'utf-8',
        PATH: fs.existsSync(path.join(FFDIR, 'ffmpeg.exe')) ? `${FFDIR}${path.delimiter}${process.env.PATH}` : process.env.PATH },
    });
    fs.rmSync(path.join(ACE, 'instruction.txt'), { force: true });
  }
  const hecho = mp3De(salida), min = Math.round((Date.now() - t0) / 60000);
  if (!hecho) { log(`  ERROR: no salió el cover de "${trabajo.titulo}" (${min} min). Queda pendiente para la próxima vez.`); continue; }
  await putFile(path.join(salida, hecho), `${PREFIJO}${slug}/cover.mp3`);
  await putBuffer(Buffer.from(JSON.stringify({ por: os.hostname(), minutos: min, fecha: new Date().toISOString() })), `${PREFIJO}${slug}/listo.json`);
  fs.rmSync(local, { recursive: true, force: true });
  log(`  ✓ listo en ${min} min: drygan lo termina solo (letra final, aprobar.html).`);
}
