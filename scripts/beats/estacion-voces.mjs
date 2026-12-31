#!/usr/bin/env node
// Estación de voces de Thrive (Juan, 2026-12-31: "¿tenemos forma de correrlo en otra PC con mejor placa?"). La GTX 1070 de
// drygan tarda 20–40 min por cover y a veces falla; la notebook de Juan (PCJUAN, RTX 5070 Laptop) lo hace en minutos.
//
// Reparto: drygan hace todo lo demás (concepto, beat por código, letra; después Whisper, aprobar.html y commit). Cuando un
// tema llega al paso de las voces, thrive.mjs deja `fuentes/beats/thrive/<slug>/voces-pendiente.json` y espera. Esta
// estación corre en PCJUAN, lee esa carpeta por la red (Z:\proyectos\top-secret = D:\proyectos\top-secret de drygan), hace el
// cover con su ACE-Step local y deja el mp3 en <slug>/cover/ + `voces-lista.json`. drygan lo nota en el minuto
// (watch-regen.ps1 → thrive.mjs --terminar) y termina el tema. Sin claves ni internet entre las PCs.
//
// Corre, procesa lo pendiente y se cierra: no queda nada prendido (preferencia de Juan).
//   node Z:\proyectos\top-secret\scripts\beats\estacion-voces.mjs [--ace <carpeta ACE-Step-1.5>] [--repo <carpeta del repo>]
// Instalación en PCJUAN: docs/conocimiento/estacion-voces-thrive.md
import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawnSync } from 'child_process';

const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(k); return i < 0 ? d : argv[i + 1]; };
const REPO = path.resolve(opt('--repo', path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', '..')));
const ACE = path.resolve(opt('--ace', process.env.ACE_DIR || path.join(process.env.LOCALAPPDATA || os.homedir(), 'TacetSin', 'ACE-Step-1.5')));
const DIR = path.join(REPO, 'fuentes', 'beats', 'thrive');
const TMP = path.join(os.tmpdir(), 'thrive-voces');
const log = m => console.log(`${new Date().toLocaleString('sv-SE')} [estación] ${m}`);
const toml = s => JSON.stringify(String(s));

if (!fs.existsSync(path.join(ACE, 'cli.py'))) { log(`No encuentro ACE-Step en ${ACE} (ver docs/conocimiento/estacion-voces-thrive.md).`); process.exit(1); }
if (!fs.existsSync(DIR)) { log(`No encuentro ${DIR}: ¿está conectada la unidad Z:?`); process.exit(1); }

// uv: el del PATH o el módulo de Python; ffmpeg (ACE exporta el mp3 con él): el del repo si no hay otro
const UV = spawnSync('uv', ['--version']).status === 0 ? ['uv'] : ['python', '-m', 'uv'];
const FFDIR = path.join(REPO, 'node_modules', 'ffmpeg-static');
const mp3De = d => fs.existsSync(d) ? fs.readdirSync(d).find(f => f.endsWith('.mp3')) : null;
const pendientes = fs.readdirSync(DIR, { withFileTypes: true }).filter(d => d.isDirectory())
  .map(d => path.join(DIR, d.name))
  .filter(c => fs.existsSync(path.join(c, 'voces-pendiente.json')) && !fs.existsSync(path.join(c, 'voces-lista.json')));
if (!pendientes.length) { log('No hay temas esperando voces.'); process.exit(0); }
log(`${pendientes.length} tema(s) esperando voces.`);

for (const carpeta of pendientes) {
  const trabajo = JSON.parse(fs.readFileSync(path.join(carpeta, 'voces-pendiente.json'), 'utf8'));
  const nombre = trabajo.salida || 'cover';
  if (mp3De(path.join(carpeta, nombre))) { fs.writeFileSync(path.join(carpeta, 'voces-lista.json'), JSON.stringify({ por: os.hostname(), ya: true })); continue; }
  log(`"${trabajo.titulo}" (${trabajo.slug})…`);
  // ACE trabaja en disco local (la red es lenta para su lectura/escritura); al final se copia el mp3 a Z:
  const local = path.join(TMP, trabajo.slug);
  fs.rmSync(local, { recursive: true, force: true }); fs.mkdirSync(local, { recursive: true });
  const src = path.join(local, path.basename(trabajo.instrumental));
  fs.copyFileSync(path.join(carpeta, trabajo.instrumental), src);
  const cfg = path.join(local, '_config.toml');
  fs.writeFileSync(cfg, [...trabajo.lineas, `src_audio = ${toml(src)}`, `batch_size = 1`, `audio_format = "mp3"`, `save_dir = ${toml(local)}`].join('\n') + '\n');
  const t0 = Date.now();
  for (let intento = 1; intento <= 2 && !mp3De(local); intento++) {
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
  const hecho = mp3De(local), min = Math.round((Date.now() - t0) / 60000);
  if (!hecho) { log(`  ERROR: no salió el cover de "${trabajo.titulo}" (${min} min). Queda pendiente para la próxima vez.`); continue; }
  const destino = path.join(carpeta, nombre);
  fs.mkdirSync(destino, { recursive: true });
  fs.copyFileSync(path.join(local, hecho), path.join(destino, hecho));
  fs.writeFileSync(path.join(carpeta, 'voces-lista.json'), JSON.stringify({ por: os.hostname(), minutos: min, fecha: new Date().toISOString() }));
  fs.rmSync(local, { recursive: true, force: true });
  log(`  ✓ listo en ${min} min: drygan lo termina solo (letra final, aprobar.html).`);
}
