#!/usr/bin/env node
// Álbum "Thrive" de Tacet Sin: un tema nuevo POR DÍA a las 2:00 (Juan, 2026-12-31; del 27/10 al 25/11 fue uno por semana, y
// estuvo en pausa hasta el 31/12). Desde el 31/12 cada tema es trap fusionado con un estilo electrónico que el código elige
// rotando (generos.mjs: house, drum & bass, garage, future bass, darkwave, techno, dubstep, phonk…). Amor, pasión, entrega y sacrificio
// desde los rasgos psicológicos de querer algo que no siempre nos hace bien; nada deportivo; entre 2:00 y 2:30 (Juan, 2026-10-31; antes 2:30–3:30).
// Referencias del disco: duetos de The Weeknd con mujeres (Lust for Life, The Abyss, Love Me Harder, One of the Girls) →
// cada tema es un dúo masculino-femenino, alt-R&B / synth-pop oscuro y cinematográfico con ADN de trap.
//
// Proceso (Juan, 2026-10-26: "para la instrumental es mejor lo que generamos con código, pero cuando ACE-Step agrega voces
// y pule el beat queda perfecto; esa es la combinación que busco, la de The Shorts"):
//   1. Concepto y sonido (scripts/beats/thrive-concepto.md).
//   2. INSTRUMENTAL COMPUESTA POR CÓDIGO: Claude escribe el .py en UNA llamada (thrive-componer.md, con componer.py y un
//      tema de ejemplo); el código lo renderiza y controla (duración, secciones, dinámica, saturación) y le devuelve los
//      errores, hasta 3 vueltas. Si no sale, respaldo: instrumental de ACE-Step (text2music).
//   3. La letra se escribe para ESA instrumental (thrive-letra.md, con las secciones y compases que declara el propio
//      beat) y se controla la rima por pronunciación (scripts/beats/rimas.py, diccionario fonético CMU).
//   4. ACE-Step "cover" sobre la instrumental (fuerza 0,5, como cantar.mjs en The Shorts): canta el dúo y pule el beat.
//   5. Letra publicada = lo que realmente se canta (scripts/beats/letra-final.mjs: Whisper + Claude).
// Cada paso queda guardado en scripts/beats/thrive.json y en fuentes/beats/thrive/<slug>/: si algo falla, la corrida
// siguiente retoma desde ahí. La instrumental no se publica en la página: va a la música de los videos.
//
//   node scripts/beats/thrive.mjs [--fecha 2026-10-27] [--parte 2]
// Tarea "TopSecretFC-Thrive" (2:00, reintento 5:00, run-thrive-hidden.vbs). Log: scripts/thrive.log
import fs from 'fs';
import path from 'path';
import { spawn, spawnSync } from 'child_process';
import ffmpegPath from 'ffmpeg-static';
import { ROOT, loadEnv } from '../lib/env.mjs';
import { putFile, putBuffer, getFile, list, del } from '../lib/r2.mjs';
import { pedirJSON, pedirTexto, claude, liberar, guardarEjemplo, ultimoMotor } from '../lib/ia.mjs';
import { pedirPartitura, leer, criticar, reintentar, guardarPartitura, planCompases } from './partitura.mjs';
import { armarCatalogo } from './catalogo.mjs';
import { PAUSADO } from './pausa.mjs';
import { GENEROS, generoDelDia, textoGenero } from './generos.mjs';
import { letraFinal } from './letra-final.mjs';
import { mandarAAprobar } from './musica-aprobacion.mjs';
import { leer as leerAprobaciones, guardarKV } from '../social/lib/aprobaciones.mjs';

if (PAUSADO) { console.log('[thrive] Generación de canciones en pausa (scripts/beats/pausa.mjs).'); process.exit(0); }
loadEnv();
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i < 0 ? d : argv[i + 1]; };
const FECHA = opt('--fecha', new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' }));
// --parte N: otro tema el mismo día (Juan, 2026-10-27: "lanzá otra canción nueva"). Se identifica como <fecha>-<N>.
const PARTE = opt('--parte', null);
let ID = PARTE && PARTE !== '1' ? `${FECHA}-${PARTE}` : FECHA;
// --local: tema hecho solo con la IA local (Gemma escribe concepto, beat y letra; Juan, 2026-10-31: "a ver cuánto tarda y
// qué logra"). Entra a aprobar.html como cualquier demo, marcado `motor: 'local'`; sus revisiones también van con Gemma.
let LOCAL = argv.includes('--local');
if (LOCAL) ID += '-local';
// --album (Juan, 2026-11-03, "lo que mejor funcionó es armar un beat de trap con Claude y que ACE haga lo que pueda con
// voz + beat"): el esqueleto de The Shorts (beat por código de Claude + un cover de ACE) con lo aprendido en el carril
// local: ángulo/casting/energía del álbum, historia, letra "menos es más" con sus controles y el oído eligiendo el cover.
let ALBUMV = argv.includes('--album');
if (ALBUMV) ID += '-album';
const tiempos = {}, cron = (k, t0) => { tiempos[k] = (tiempos[k] || 0) + Math.round((Date.now() - t0) / 1000); };
// --revisar <slug>: rehace las partes que Juan marcó "a mejorar" en aprobar.html, con su comentario (musica-aprobacion.mjs)
const REVISAR = opt('--revisar', null);
// --seguir <slug>: retoma un tema que quedó a medias (desde la etapa que falló), sin rehacer lo que ya salió
let SEGUIR = opt('--seguir', null);
const ACE = path.join(ROOT, 'fuentes', 'beats', 'ACE-Step-1.5');
const DIR = path.join(ROOT, 'fuentes', 'beats', 'thrive');
const REG = path.join(ROOT, 'scripts', 'beats', 'thrive.json');
const PY = path.join(ROOT, 'fuentes/beats/whisper/.venv/Scripts/python.exe');
const log = m => console.log(`${new Date().toLocaleString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' })} [thrive] ${m}`);
const ff = (...a) => spawnSync(ffmpegPath, ['-hide_banner', ...a], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const dur = f => { const m = (ff('-i', f).stderr.match(/Duration: (\d+):(\d+):([\d.]+)/) || []); return m.length ? +m[1] * 3600 + +m[2] * 60 + +m[3] : 0; };
const lufs = (f, desde, hasta) => Number((((ff('-ss', String(desde), '-t', String(hasta - desde), '-i', f, '-af', 'ebur128', '-f', 'null', '-').stderr.match(/I:\s*-?[\d.]+ LUFS/g) || []).pop()) || 'I: -70').match(/-?[\d.]+/)[0]);
const toml = s => JSON.stringify(s);
const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

const reg = fs.existsSync(REG) ? JSON.parse(fs.readFileSync(REG, 'utf8')) : { temas: [] };
const guardar = () => fs.writeFileSync(REG, JSON.stringify(reg, null, 2) + '\n');
// Estación de voces (2026-12-31): el cover lo hace la notebook de Juan (RTX 5070) con estacion-voces.mjs desde su clon del
// repo; el trabajo y el cover viajan por R2 (_fuentes/thrive-voces/<slug>/). scripts/beats/estacion.json → {"voces": "estacion"}
// (o "local" para volver a la 1070 de drygan). Mientras espera, la carpeta del tema tiene voces-afuera.json (lo mira watch-regen).
const ESTACION = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/beats/estacion.json'), 'utf8')).voces === 'estacion'; } catch { return false; } })();
// --terminar: retoma el primer tema cuyo cover ya subió la estación (listo.json en R2); lo lanza watch-regen.ps1 cada 5 min
if (argv.includes('--terminar')) {
  let listo = null;
  for (const t of reg.temas.filter(t => t.vocesAfuera && !t.audio)) {
    const pref = `_fuentes/thrive-voces/${t.slug}/`;
    if ((await list(pref)).some(o => o.key === pref + 'listo.json')) { listo = t; break; }
  }
  if (!listo) { log('Nada para terminar.'); process.exit(0); }
  SEGUIR = listo.slug; log(`Las voces de "${listo.titulo}" llegaron de la estación: lo termino.`);
}
let tema = REVISAR || SEGUIR ? reg.temas.find(t => t.slug === (REVISAR || SEGUIR)) : reg.temas.find(t => (t.id || t.fecha) === ID);
// `fijo`: queda como salió, no se toca (Juan, 2026-10-26, sobre "Too Far In")
if (REVISAR) {
  if (!tema?.revision) { log(`Nada que revisar en ${REVISAR}.`); process.exit(0); }
  ID = tema.id || tema.fecha;
  if (tema.motor === 'local') LOCAL = true;
  if (tema.metodo === 'album') ALBUMV = true;
} else if (SEGUIR) {
  if (!tema) { log(`No existe ${SEGUIR}.`); process.exit(1); }
  ID = tema.id || tema.fecha; delete tema.revision;
  if (tema.motor === 'local') LOCAL = true;
  if (tema.metodo === 'album') ALBUMV = true;
} else if (tema?.fijo || tema?.letraFinal) { log(`El tema ${ID} ya está terminado: "${tema.titulo}".`); process.exit(0); }
if (LOCAL) process.env.IA_SOLO_LOCAL = '1';
const NUEVO = LOCAL || ALBUMV;   // lo aprendido del álbum (concepto, historia, letra v2) vale para los dos
const CLAUDE_PRIMERO = ALBUMV ? { orden: ['claude', 'local'], claudeModelo: 'sonnet' } : {};
fs.mkdirSync(DIR, { recursive: true });
// Una sola corrida a la vez (una prueba a mano y la tarea de las 2:00 se pisarían el mismo tema)
const LOCK = path.join(DIR, '.corriendo');
if (fs.existsSync(LOCK)) {
  const pid = Number(fs.readFileSync(LOCK, 'utf8'));
  let vivo = false; try { process.kill(pid, 0); vivo = true; } catch {}
  if (vivo) { log(`Ya hay una corrida en curso (pid ${pid}).`); process.exit(0); }
}
fs.writeFileSync(LOCK, String(process.pid));
process.on('exit', () => { try { if (fs.readFileSync(LOCK, 'utf8') === String(process.pid)) fs.rmSync(LOCK); } catch {} });

// Ollama (respaldo de la IA para concepto y letra): la app arranca con la sesión; si no, se lo levanta acá
async function asegurarOllama() {
  const vivo = () => fetch('http://127.0.0.1:11434/api/version', { signal: AbortSignal.timeout(3000) }).then(r => r.ok, () => false);
  if (await vivo()) return;
  const exe = path.join(process.env.LOCALAPPDATA || '', 'Programs/Ollama/ollama.exe');
  if (!fs.existsSync(exe)) return;
  spawn(exe, ['serve'], { detached: true, stdio: 'ignore', env: { ...process.env, OLLAMA_MODELS: process.env.OLLAMA_MODELS || 'D:\\ollama\\models' } }).unref();
  for (let i = 0; i < 20 && !(await vivo()); i++) await new Promise(r => setTimeout(r, 1000));
}
await asegurarOllama();

const DEPORTE = /\b(ball|goal|goals|pass(?:es|ed)?|team|club|match|game|field|pitch|stadium|crowd|jersey|coach|referee|whistle|score[ds]?|scoreboard|striker|keeper|kick(?:ed|s)?|penalty|trophy|league)\b/i;
const CASTELLANO = /[áéíóúñ¿¡]|\b(?:del|las|los|una|que|con|por|para|voz|corazón)\b/i;

// ── 0. Revisión: se borra lo que Juan marcó "a mejorar" (y lo que depende de eso) y se rehace con su comentario ──
const FEEDBACK = REVISAR ? tema.revision : null;
const fb = parte => FEEDBACK && parte in FEEDBACK
  ? `
## The artist's feedback on the previous version (${parte}) — fix exactly this, keep what worked
${FEEDBACK[parte] || '(marked "to improve" without a comment: make it clearly better and different)'}
` : '';
let reemplaza = null;
if (REVISAR) {
  const v = (tema.version || 1) + 1, vieja = path.join(DIR, tema.slug);
  log(`Revisión de "${tema.titulo}" → versión ${v}: ${Object.keys(FEEDBACK).join(', ')}`);
  const borrar = (...ks) => ks.forEach(k => delete tema[k]);
  if ('concepto' in FEEDBACK) {
    // concepto nuevo = tema nuevo (otro título y otro beat); el anterior queda como referencia de lo que no
    reemplaza = { slug: tema.slug, titulo: tema.titulo, concepto: tema.concepto, rasgo: tema.rasgo, version: v, genero: tema.genero };
    reg.temas.splice(reg.temas.indexOf(tema), 1); tema = null;
  } else {
    if ('beat' in FEEDBACK) { borrar('instrumental', 'secciones', 'beat'); for (const x of ['instrumental.mp3', 'instrumental.wav', 'instrumental-ace', 'instrumental-videos.mp3']) fs.rmSync(path.join(vieja, x), { recursive: true, force: true }); }
    if ('beat' in FEEDBACK || 'letra' in FEEDBACK) borrar('letra', 'letraPor', 'avisosRima');
    if ('letra' in FEEDBACK) borrar('historia');
    if ('voces' in FEEDBACK) {
      // la descripción de las voces se reescribe con el comentario (modelo local primero)
      const nueva = await pedirTexto(`Rewrite this vocal description for an AI music model so it fixes the artist's feedback. Keep it a male–female duet, English, comma-separated, max 30 words, no artist names. Answer only with the new description.

Current: ${tema.captionVoces}
${fb('voces')}`,
        { orden: ['local', 'claude'], claudeModelo: 'sonnet', validar: x => x.split(/s+/).length > 45 ? 'muy larga' : CASTELLANO.test(x) ? 'castellano' : null }).catch(() => null);
      if (nueva) tema.captionVoces = nueva.replace(/^["']|["']$/g, '').trim();
    }
    borrar('audio', 'letraFinal', 'generado');
    for (const c of ["cover", "cover-2", "cover-3", "voces"]) fs.rmSync(path.join(vieja, c), { recursive: true, force: true });
    tema.version = v;
  }
  guardar();
  // mientras se rehace, la demo anterior no se puede aprobar: aprobarla publicaba un tema ya sin audio ("Still Mine", 04/11)
  const apr = await leerAprobaciones(), lote = apr.lotes.find(l => l.id === `musica-${REVISAR}`);
  if (lote && !lote.estado) { lote.estado = 'revisando'; lote.revisandoDesde = new Date().toISOString(); await guardarKV('aprobaciones', apr); }
}

// ── 1. Concepto y sonido ─────────────────────────────────────────────────────
// carril local (Juan, 2026-11-01): un concepto de álbum y cada tema desde un ángulo distinto; ángulo, voces y tempo se
// eligen entre lo que no se usó en los temas recientes (thrive-album.mjs)
if (!tema && NUEVO) {
  const { ALBUM, ANGULOS, ENERGIAS, CASTING, opciones } = await import('./thrive-album.mjs');
  const op = opciones(reg.temas);
  const anteriores = reg.temas.slice(-12).map(t => `- "${t.titulo}" · ${t.angulo ? `angle ${t.angulo}, ` : ''}${t.rasgo} · ${t.bpm} BPM · voices: ${t.captionVoces} · beat: ${t.captionInstrumental}`).join('\n');
  const encargo = fs.readFileSync(path.join(ROOT, 'scripts/beats/thrive-concepto-v2.md'), 'utf8').replace('{{ALBUM}}', ALBUM)
    .replace('{{ANGULOS}}', op.angulos.map(a => `- ${a}: ${ANGULOS[a].idea} (energy: ${ANGULOS[a].energia})`).join('\n'))
    .replace('{{CASTING}}', op.casting.map(c => `- ${c}: ${CASTING[c].caption}`).join('\n'))
    .replace('{{ENERGIAS}}', Object.entries(ENERGIAS).map(([k, e]) => `- ${k}: ${e.bpm[0]}–${e.bpm[1]} BPM, ${e.beat}`).join('\n'))
    .replace('{{ANTERIORES}}', anteriores);
  const esq = { type: 'object', required: ['titulo', 'angulo', 'concepto', 'rasgo', 'casting', 'caption_instrumental', 'tonalidad', 'bpm', 'estructura'], properties: {
    titulo: { type: 'string' }, angulo: { type: 'string', enum: op.angulos }, concepto: { type: 'string' }, rasgo: { type: 'string' },
    casting: { type: 'string', enum: op.casting }, caption_instrumental: { type: 'string' },
    tonalidad: { type: 'string', pattern: '^[A-G][#b]? minor$' }, bpm: { type: 'integer', minimum: 128, maximum: 168 },
    estructura: { type: 'array', items: { type: 'string', enum: ['intro', 'verse', 'pre-chorus', 'chorus', 'bridge', 'outro'] }, minItems: 6, maxItems: 10 } } };
  log(`Concepto (álbum, ${ALBUMV ? 'Claude' : 'carril local'})…`);
  const t0 = Date.now();
  const j = await pedirJSON(encargo + (ALBUMV ? `\n\nAnswer ONLY with a JSON object with these keys: ${esq.required.join(', ')} (angulo one of: ${op.angulos.join(', ')}; casting one of: ${op.casting.join(', ')}; bpm an integer; estructura an array of section names).` : ''),
    { esquema: esq, temperatura: 0.95, claves: esq.required, ...CLAUDE_PRIMERO,
    validar: j => {
      const e = ENERGIAS[ANGULOS[j.angulo]?.energia];
      if (!e) return `ángulo "${j.angulo}"`;
      if (!op.casting.includes(j.casting)) return `casting "${j.casting}": one of ${op.casting.join(', ')}`;
      if (!/^[A-G][#b]? minor$/.test(String(j.tonalidad).trim())) return `tonalidad "${j.tonalidad}": a minor key like "F# minor"`;
      j.bpm = Math.round(Number(j.bpm));
      if (j.bpm < e.bpm[0] || j.bpm > e.bpm[1]) return `bpm ${j.bpm}: the angle "${j.angulo}" has energy ${ANGULOS[j.angulo].energia}, its tempo is ${e.bpm[0]}–${e.bpm[1]}`;
      if (!(j.estructura.filter(x => x === 'verse').length >= 2 && j.estructura.filter(x => x === 'chorus').length >= 2)) return 'the structure needs 2 verses and at least 2 choruses';
      if (!/trap/i.test(j.caption_instrumental)) return 'caption_instrumental must say trap';
      // "Still Mine" (03/11): "warm muted guitar loop, plucky bells, playful" → "no es trap y suena adentro de una caja"
      const blando = String(j.caption_instrumental).match(/\b(warm|muted|lo-?fi|vintage|dusty|acoustic|jazzy|soft|cozy|tender|playful|plucky)\b/i);
      if (blando) return `caption_instrumental: "${blando[0]}" makes ACE sound soft and boxy, not trap — describe hard trap sound (808, hi-hats, dark melody)`;
      const t = `${j.titulo}\n${j.caption_instrumental}`;
      if (DEPORTE.test(t)) return 'no sport words';
      if (reg.temas.some(x => x.titulo.toLowerCase() === String(j.titulo).toLowerCase())) return `title "${j.titulo}" already exists`;
      const norm = x => String(x).toLowerCase().normalize('NFD').replace(/[^a-z ]/g, '').trim();
      if (reg.temas.some(x => norm(x.rasgo) === norm(j.rasgo))) return `trait "${j.rasgo}" already used`;
    } });
  const slug = String(j.titulo).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `thrive-${ID}`;
  const C = CASTING[j.casting], en = ANGULOS[j.angulo].energia;
  tema = { ...(ID !== FECHA ? { id: ID } : {}), ...(LOCAL ? { motor: 'local' } : { metodo: 'album' }), fecha: FECHA, slug, titulo: j.titulo.trim(), angulo: j.angulo, energia: en, casting: j.casting,
    concepto: j.concepto.trim(), rasgo: j.rasgo.trim(), voz: C.voz, captionInstrumental: `${j.caption_instrumental.trim()}, ${ENERGIAS[en].beat}`, captionVoces: C.caption,
    bpm: j.bpm, tonalidad: j.tonalidad.trim(), duracion: 140, estructura: j.estructura };
  reg.temas.push(tema); guardar(); cron('concepto', t0);
  log(`"${tema.titulo}" — ángulo ${tema.angulo} (${en}), voces ${tema.casting}, ${tema.bpm} BPM, ${tema.tonalidad}`);
}
if (!tema) {
  const anteriores = reg.temas.slice(-30).map(t => `- "${t.titulo}" · trait: ${t.rasgo} · ${t.genero ? `genre: ${GENEROS[t.genero]?.nombre || t.genero} · ` : ''}${t.bpm} BPM, ${t.tonalidad} · sound: ${t.captionInstrumental || t.caption}`).join('\n') || '(none yet)';
  // género del día (2026-12-31): lo elige el código, rotando; una revisión de concepto conserva el del tema que reemplaza
  // --genero <clave>: elegirlo a mano (pruebas)
  const genero = GENEROS[opt('--genero', '')] ? opt('--genero') : (reemplaza?.genero && GENEROS[reemplaza.genero]) ? reemplaza.genero : generoDelDia(reg.temas, FECHA);
  const G = GENEROS[genero];
  log(`Género del día: ${G.nombre}`);
  const encargo = fs.readFileSync(path.join(ROOT, 'scripts/beats/thrive-concepto.md'), 'utf8').replace('{{FECHA}}', FECHA).replace('{{ANTERIORES}}', anteriores)
    .replace('{{GENERO}}', textoGenero(G)).replace('{{BPM_MIN}}', G.bpm[0]).replace('{{BPM_MAX}}', G.bpm[1])
    + (reemplaza ? `
## This replaces "${reemplaza.titulo}" (${reemplaza.rasgo}: ${reemplaza.concepto}), rejected by the artist
${fb('concepto')}` : '');
  log('Concepto y sonido…');
  const t0 = Date.now();
  const j = await pedirJSON(encargo, { orden: ['claude', 'local'], tarea: 'thrive-concepto', temperatura: 0.9,
    claves: ['titulo', 'concepto', 'rasgo', 'caption_instrumental', 'caption_voces', 'voz', 'tonalidad', 'estructura'],
    validar: j => {
      // tempo del género del día (generos.mjs). El viejo piso de 128 era para el medio tiempo del trap (el clap en el 3: 74 se
      // sentía a 37, "Crimson Tide" 08/11); en 4/4 y 2-step el BPM es el tempo que se siente
      if (!(j.bpm >= G.bpm[0] && j.bpm <= G.bpm[1])) return `bpm ${j.bpm}: tonight's genre (${G.nombre}) goes ${G.bpm[0]}–${G.bpm[1]}`;
      if (!(j.duracion >= 120 && j.duracion <= 150)) return `duración ${j.duracion} (va entre 120 y 150 s)`;
      if (!/^[A-G][#b]? (major|minor)$/.test(String(j.tonalidad).trim())) return `tonalidad "${j.tonalidad}"`;
      if (!Array.isArray(j.estructura) || !j.estructura.includes('chorus')) return 'estructura sin estribillo';
      const t = `${j.titulo}\n${j.caption_instrumental}\n${j.caption_voces}`;
      // en la descripción del SONIDO, "kick" es el bombo, "club"/"jersey club" son estilos y "pitched" es un efecto
      // (2026-12-31: con la electrónica, "four-on-the-floor kick" rechazaba todos los conceptos)
      const sonido = `${j.caption_instrumental}\n${j.caption_voces}`.replace(/\b(kicks?|club|jersey|pitch(?:ed)?|field)\b/gi, '');
      if (DEPORTE.test(j.titulo) || DEPORTE.test(sonido)) return `sport word (${(String(j.titulo).match(DEPORTE) || sonido.match(DEPORTE))[0]}): nothing about sport, ever`;
      if (CASTELLANO.test(t)) return 'castellano en título o sonido';
      if (/weeknd|lana|ariana|jennie|lily-rose|del rey|grande/i.test(t)) return 'nombra artistas reales en el sonido';
      // Juan, 2026-10-27 (aclarado 2026-11-01: "hablar de lo que siento sin explicar lo que pasó"): el amor y el desamor
      // entran como sentimiento, sin nombrar ni describir al otro ni contar la ruptura
      const persona = String(j.concepto).match(/(pareja|novi[oa]|amante|tu ex|su ex|lo dejó|la dejó|ruptura|separaci[oó]n)/i);
      if (persona) return `el concepto cuenta lo que pasó ("${persona[0]}"): en Thrive se dice lo que se siente, sin nombrar al otro ni explicar lo que pasó`;
      if (!/trap/i.test(j.caption_instrumental)) return 'caption_instrumental must say "trap": it is a fusion, the trap DNA stays';
      if (!G.palabra.test(j.caption_instrumental)) return `caption_instrumental must name tonight's electronic style (${G.nombre}) so the singing model hears it`;
      if (!/rap/i.test(j.caption_voces)) return 'las voces tienen que tener a un rapero liderando';
      if (reg.temas.some(x => x.titulo.toLowerCase() === String(j.titulo).toLowerCase())) return `título repetido "${j.titulo}"`;
      // nada repetido (Juan, 2026-10-27): ni el título ni el rasgo psicológico de un tema anterior
      const norm = x => String(x).toLowerCase().normalize('NFD').replace(/[^a-z ]/g, '').trim();
      if (reg.temas.some(x => norm(x.rasgo) === norm(j.rasgo))) return `rasgo repetido "${j.rasgo}": elegí otro`;
    } });
  const slug = String(j.titulo).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `thrive-${ID}`;
  tema = { ...(ID !== FECHA ? { id: ID } : {}), ...(LOCAL ? { motor: 'local' } : {}), ...(reemplaza ? { version: reemplaza.version, reemplaza: reemplaza.slug } : {}), fecha: FECHA, slug, titulo: j.titulo.trim(), concepto: j.concepto.trim(), rasgo: j.rasgo.trim(), voz: j.voz.trim(),
    captionInstrumental: j.caption_instrumental.trim(), captionVoces: j.caption_voces.trim(), bpm: Math.round(j.bpm),
    tonalidad: j.tonalidad.trim(), duracion: Math.round(j.duracion), estructura: j.estructura, genero };
  reg.temas.push(tema); guardar(); cron('concepto', t0);
  log(`"${tema.titulo}" — ${tema.rasgo} (${tema.bpm} BPM, ${tema.tonalidad}, ${tema.duracion} s)`);
}
const carpeta = path.join(DIR, tema.slug);
fs.mkdirSync(carpeta, { recursive: true });

// Placa de a un trabajo por vez (2026-12-31, caídas de la PC con la GPU: tareas pesadas nunca en paralelo). Antes de ACE o
// Whisper espera, hasta una hora, a que ningún otro programa esté usando la GPU (p. ej. la tarea de EA de las 5:45).
// Solo cuentan los procesos de Python (Ollama libera la placa con liberar() antes de ACE).
function esperarGPU() {
  const ocupada = () => (spawnSync('nvidia-smi', ['--query-compute-apps=pid,process_name', '--format=csv,noheader'], { encoding: 'utf8' }).stdout || '')
    // en Windows aparecen todas las apps con ventana (Chrome, explorer…): solo cuentan los Python (Whisper, ACE, modelos)
    .split('\n').map(l => l.trim()).filter(l => /python/i.test(l));
  for (let i = 0; i < 120; i++) {
    const otros = ocupada();
    if (!otros.length) return;
    if (i === 0) log(`  la placa está ocupada (${otros.join(' · ')}): espero…`);
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 30000);
  }
  log('  la placa sigue ocupada después de 1 hora: sigo igual');
}
// ACE-Step (GTX 1070: float32 —el float16 da NaN— y memoria sin fragmentar, ver generar.mjs)
function aceStep(nombre, lineas) {
  const salida = path.join(carpeta, nombre);
  const listo = () => fs.existsSync(salida) && fs.readdirSync(salida).find(f => f.endsWith('.mp3'));
  if (listo()) return path.join(salida, listo());
  esperarGPU();
  fs.rmSync(salida, { recursive: true, force: true }); fs.mkdirSync(salida, { recursive: true });
  const cfg = path.join(salida, '_config.toml');
  fs.writeFileSync(cfg, [...lineas, `batch_size = 1`, `audio_format = "mp3"`, `save_dir = ${toml(salida)}`].join('\n') + '\n');
  const t0 = Date.now();
  fs.rmSync(path.join(ACE, 'instruction.txt'), { force: true });
  spawnSync('python', ['-m', 'uv', 'run', 'python', 'cli.py', '--config', cfg, '--log-level', 'WARNING'], {
    cwd: ACE, stdio: ['pipe', 'ignore', 'inherit'], input: '\n'.repeat(3), timeout: 3 * 3600000,
    // ACESTEP_GENERATION_TIMEOUT: ACE corta a los 600 s por defecto y en la 1070 un tema de 2:20 tarda más (31/12)
    env: { ...process.env, ACESTEP_GENERATION_TIMEOUT: '5400', ACESTEP_DTYPE: 'float32', PYTORCH_CUDA_ALLOC_CONF: 'expandable_segments:True', ACESTEP_FREE_DIT_BEFORE_VAE: '1', PYTHONIOENCODING: 'utf-8', PATH: `${path.dirname(ffmpegPath)}${path.delimiter}${process.env.PATH}` },
  });
  fs.rmSync(path.join(ACE, 'instruction.txt'), { force: true });
  log(`  ACE-Step (${nombre}) terminó en ${Math.round((Date.now() - t0) / 60000)} min`);
  return listo() ? path.join(salida, listo()) : null;
}
const comunes = [`config_path = "acestep-v15-turbo"`, `lm_model_path = "acestep-5Hz-lm-0.6B"`, `backend = "pt"`, `offload_to_cpu = true`, `vocal_language = "en"`, `use_cot_caption = false`, `use_cot_metas = false`, `use_cot_lyrics = false`];

// ── 2. Instrumental compuesta por código ────────────────────────────────────
const PY_TEMA = path.join(ROOT, 'scripts/beats/temas', `thrive_${ID.replace(/-/g, '_')}.py`);
const WAV = path.join(carpeta, 'instrumental.wav'), INSTR = path.join(carpeta, 'instrumental.mp3');
function render(script = PY_TEMA, args = []) {
  const r = spawnSync('python', ['-m', 'uv', 'run', '--no-project', '--with', 'numpy', '--with', 'scipy', '--with', 'soundfile', script, ...args, WAV],
    // PYTHONPATH: el tema importa componer.py relativo a su carpeta; en la demo --local vive en pruebas/ y no lo encontraba
    { cwd: ROOT, encoding: 'utf8', timeout: 15 * 60000, env: { ...process.env, PYTHONIOENCODING: 'utf-8', PYTHONPATH: path.join(ROOT, 'scripts/beats') } });
  if (r.status !== 0 || !fs.existsSync(WAV)) return { error: `El script falló:\n${(r.stderr || r.error?.message || '').slice(-2500)}` };
  const m = (r.stdout || '').match(/SECCIONES=(\[.*\])/);
  let secciones; try { secciones = JSON.parse(m[1]); } catch { return { error: 'No imprimió la línea SECCIONES= con un JSON válido.' }; }
  return { secciones };
}
// Controles del beat: lo que antes se miraba a mano (duración, dinámica por sección, saturación, silencios)
function controlarBeat(secciones) {
  const err = [], d = dur(WAV);
  if (Math.abs(d - tema.duracion) > 12) err.push(`dura ${Math.round(d)} s y tiene que durar ${tema.duracion} s (±8)`);
  if (!secciones.length || !secciones.some(s => s.nombre === 'chorus')) err.push('SECCIONES no declara ningún chorus');
  // respetar la estructura (Juan, 2026-11-08): "Last Time Again" planeó 7 secciones y el beat agregó un outro
  const nombres = secciones.map(s => s.nombre).join(', '), plan = (tema.estructura || []).join(', ');
  if (plan && nombres !== plan) err.push(`SECCIONES declara [${nombres}] y la estructura planeada es [${plan}]: mismas secciones, mismo orden, sin agregar ni sacar`);
  // estribillos de 4 compases ("Crimson Tide", 08/11) pasan antes de asentarse
  for (const x of secciones) if (['chorus', 'verse'].includes(x.nombre) && x.compases < 8) err.push(`la sección ${x.nombre} de ${mmss(x.inicio)} tiene ${x.compases} compases: versos y estribillos van de 8 como mínimo`);
  const med = secciones.map(s => ({ ...s, l: lufs(WAV, s.inicio, Math.max(s.inicio + 1, s.fin)) }));
  const coro = Math.max(...med.filter(s => s.nombre === 'chorus').map(s => s.l));
  for (const s of med) {
    if (s.l < -40) err.push(`la sección ${s.nombre} (${mmss(s.inicio)}) está casi en silencio (${s.l} LUFS)`);
    if (['intro', 'outro'].includes(s.nombre) && coro - s.l < 3.5) err.push(`la ${s.nombre} está apenas ${(coro - s.l).toFixed(1)} dB debajo del estribillo (van 6–8 dB)`);
    if (s.nombre === 'verse' && coro - s.l < 0.8) err.push(`el verso de ${mmss(s.inicio)} suena igual o más fuerte que el estribillo (${(coro - s.l).toFixed(1)} dB)`);
  }
  const pico = Number(((ff('-i', WAV, '-af', 'astats=metadata=0', '-f', 'null', '-').stderr.match(/Peak level dB:\s*(-?[\d.]+)/g) || []).pop() || 'Peak level dB: -1').match(/-?[\d.]+/)[0]);
  if (pico > -0.05) err.push(`satura (pico ${pico} dBFS): normalizar como el ejemplo`);
  // medios cargados = "suena adentro de una caja" (Juan, 2026-11-03, sobre "Still Mine": 23% entre 150 y 1000 Hz;
  // "Asphalt Ghosts", que sí sonaba a trap, 4,6%). ACE los empuja todavía más.
  if (ALBUMV) {
    const e = JSON.parse((spawnSync('python', ['-m', 'uv', 'run', '--no-project', '--with', 'numpy', '--with', 'soundfile', path.join(ROOT, 'scripts/beats/espectro.py'), WAV], { cwd: ROOT, encoding: 'utf8' }).stdout.match(/ESPECTRO=(\{.*\})/) || [, 'null'])[1]);
    if (e && e.medios_bajos + e.medios > 12) err.push(`the mix is boxy: ${(e.medios_bajos + e.medios).toFixed(1)}% of the energy sits between 150 and 1000 Hz (max 12%; a trap beat that worked had 4.6%). The 808 and kick own the low end, the hats own the top; melody instruments high-passed above ~300 Hz and quieter, no warm mid-range loops, no pads filling the low mids`);
  }
  return err;
}
// Local (2026-10-31): Gemma no escribe código, escribe la PARTITURA (partitura.mjs) y partitura.py la toca. Escribir
// ~400 líneas de Python con un encargo de ~20K tokens la superaba: copiaba el ejemplo y tardaba ~65 min por vuelta.
async function beatPorPartitura() {
  const compases = Math.round(tema.duracion / (240 / tema.bpm)), plan = planCompases(tema.estructura, compases);
  const JSONP = path.join(carpeta, 'partitura.json');
  let correcciones = fb('beat');
  try {
    for (let i = 1; i <= 3; i++) {
      log(`  Gemma escribe la partitura (vuelta ${i})…`);
      let j;
      try { const r = await pedirPartitura(tema, { compases, plan, correcciones }); j = r.j; log(`    ${mmss(r.segundos)} · encargo ${r.tokensEncargo} tokens, respuesta ${r.tokens}`); }
      catch (e) { log(`    ${e.message.slice(0, 200)}`); continue; }
      fs.writeFileSync(path.join(carpeta, `partitura-gemma-${i}.json`), JSON.stringify(j, null, 2) + '\n');   // lo que escribió, tal cual
      const P = leer(j, { bpm: tema.bpm, tonalidad: tema.tonalidad, plan });
      // el código no corrige: le dice a Gemma qué parte falló y por qué, y Gemma la vuelve a escribir (hasta 4 rondas)
      let fallas = criticar(P, { slug: tema.slug });
      for (let r = 1; r <= 4 && fallas.length && !fallas.some(f => f.parte === 'todo'); r++) {
        log(`    ronda ${r}: Gemma reintenta ${[...new Set(fallas.map(f => f.parte))].join(', ')}`);
        const t1 = Date.now();
        await reintentar(P, fallas, tema, plan, log);
        log(`      (${mmss((Date.now() - t1) / 1000)})`);
        fallas = criticar(P, { slug: tema.slug });
      }
      let err = fallas.map(f => f.error);
      if (!err.length) {
        fs.writeFileSync(JSONP, JSON.stringify(P, null, 2) + '\n');
        fs.rmSync(WAV, { force: true });
        const r = render(path.join(ROOT, 'scripts/beats/partitura.py'), [JSONP]);
        err = r.error ? [r.error] : controlarBeat(r.secciones);
        if (!err.length) {
          Object.assign(tema, { secciones: r.secciones, beat: P.rasgo || tema.captionInstrumental, vueltasBeat: i });
          guardarPartitura(tema.slug, P);
          return true;
        }
      }
      log(`    a corregir: ${err.join(' · ')}`);
      // sin la partitura anterior: con ella delante, Gemma la volvía a escribir igual (31/10, 6 vueltas idénticas)
      correcciones = `${fb('beat')}\n## A previous attempt was rejected for these reasons — avoid them this time\n${err.map(e => `- ${e}`).join('\n')}\n`;
    }
    return false;
  } finally { await liberar(); }
}
if (!fs.existsSync(INSTR) && LOCAL) {
  log('Instrumental: partitura de Gemma…');
  const t0 = Date.now();
  if (!(await beatPorPartitura())) { log('ERROR: Gemma no logró una partitura que pase los controles. Se reintenta en la próxima corrida.'); process.exit(1); }
  ff('-loglevel', 'error', '-y', '-i', WAV, '-b:a', '256k', INSTR);
  tema.instrumental = 'partitura'; guardar(); cron('beat', t0);
  log(`  ✓ beat de la partitura (${mmss(dur(INSTR))}): scripts/beats/partituras/${tema.slug}.json`);
}
if (!fs.existsSync(INSTR)) {
  log('Instrumental compuesta por código…');
  const t0 = Date.now();
  const ejemplo = fs.readFileSync(path.join(ROOT, 'scripts/beats/temas/diario_2026_10_23_1.py'), 'utf8');
  const anteriores = reg.temas.filter(t => t !== tema && t.beat).slice(-10).map(t => `- "${t.titulo}": ${t.beat}`).join('\n') || '(none yet)';
  const { ENERGIAS, CASTING } = await import('./thrive-album.mjs');
  const base = fs.readFileSync(path.join(ROOT, `scripts/beats/${ALBUMV ? 'thrive-componer-v2.md' : 'thrive-componer.md'}`), 'utf8')
    .replace('{{VOCES}}', CASTING[tema.casting]?.caption || tema.captionVoces).replace('{{ENERGIA}}', tema.energia ? `${tema.energia}: ${ENERGIAS[tema.energia].beat}` : '')
    .replace('{{CONCEPTO}}', `"${tema.titulo}" — ${tema.concepto} (trait: ${tema.rasgo})`).replace('{{CAPTION}}', tema.captionInstrumental)
    .replace('{{ANTERIORES}}', anteriores).replace('{{REGLAS}}', fs.readFileSync(path.join(ROOT, 'docs/conocimiento/feedback_composicion_musical.md'), 'utf8').replace(/^---[\s\S]*?---\n/, ''))
    .replace('{{BPM}}', tema.bpm).replace('{{TONALIDAD}}', tema.tonalidad).replace('{{ESTRUCTURA}}', tema.estructura.join(', ')).replace('{{DURACION}}', tema.duracion)
    .replace('{{COMPONER}}', fs.readFileSync(path.join(ROOT, 'scripts/beats/componer.py'), 'utf8')).replace('{{EJEMPLO}}', ejemplo)
    .replace('{{GENERO}}', GENEROS[tema.genero] ? textoGenero(GENEROS[tema.genero]) : '**pure trap** (this song was planned before the fusions): half-time drums, clap on 3, hat rolls, gliding 808.');
  let correcciones = fb('beat'), ok = false;
  for (let i = 1; i <= 3 && !ok; i++) {
    let codigo;
    try {
      log(`  Claude compone (vuelta ${i})…`);
      // Sonnet y razonamiento acotado (Juan, 2026-10-27: "no podemos tardar tanto"): Opus pensaba ~18 min a ~11 tokens/s
      // y escribir el archivo le llevaba otros 10–15; Sonnet escribe varias veces más rápido y es muy bueno con código.
      const res = claude(base.replace('{{CORRECCIONES}}', correcciones), { modelo: 'sonnet', minutos: 15, pensar: 4000 });
      codigo = (res.match(/```(?:python|py)?[ \t]*\r?\n([\s\S]*?)```/i) || [])[1];
      if (!codigo || !/import |def /.test(codigo)) throw new Error(`la respuesta no trae el código del beat; empieza con: ${res.slice(0, 160).replace(/\s+/g, ' ')}`);
    } catch (e) { log(`  ${e.message.slice(0, 260)}`); if (/sin cupo/i.test(e.message)) break; continue; }
    fs.writeFileSync(PY_TEMA, codigo);
    fs.rmSync(WAV, { force: true });
    const r = render();
    const err = r.error ? [r.error] : controlarBeat(r.secciones);
    if (!err.length) { ok = true; if (i === 1) guardarEjemplo('thrive-beat', base.replace('{{CORRECCIONES}}', ''), codigo); tema.secciones = r.secciones; tema.beat = (codigo.match(/Rasgo distintivo:\s*([^\n]+)/i) || [, tema.captionInstrumental])[1].trim(); break; }
    log(`  a corregir: ${err.map(e => e.split('\n')[0]).join(' · ')}`);
    correcciones = `${fb('beat')}\n## Your previous version failed. Fix it and return the complete file again\n${err.map(e => `- ${e}`).join('\n')}\n\nPrevious file:\n\`\`\`python\n${codigo}\n\`\`\`\n`;
  }
  if (ok) {
    ff('-loglevel', 'error', '-y', '-i', WAV, '-b:a', '256k', INSTR);
    tema.instrumental = 'codigo'; guardar();
    log(`  ✓ beat compuesto (${mmss(dur(INSTR))}): ${path.relative(ROOT, PY_TEMA)}`);
  } else {
    // Sin respaldo de ACE-Step (Juan, 2026-10-31: "no podemos dejar que ACE haga los beats porque no respeta nuestro
    // estilo, hace pop"): la corrida termina y la retoma el reintento de las 5:00 (o la próxima revisión).
    log('ERROR: la composición por código no salió. Se reintenta en la próxima corrida.'); process.exit(1);
  }
  cron('beat', t0);
}

// ── 3. Letra para esa instrumental ──────────────────────────────────────────
// Secciones: las que declara el beat compuesto; con el respaldo de ACE-Step, medidas por energía (sonoridad por compás)
function medir(mp3) {
  const compas = 240 / tema.bpm;
  const m = [...ff('-nostats', '-i', mp3, '-af', 'ebur128=framelog=verbose', '-f', 'null', '-').stderr.matchAll(/t:\s*([\d.]+)\s+TARGET:[^M]*M:\s*(-?[\d.]+|-inf)/g)]
    .map(x => [Number(x[1]), x[2] === '-inf' ? -70 : Math.max(-70, Number(x[2]))]);
  const n = Math.floor(dur(mp3) / compas);
  const barras = Array.from({ length: n }, (_, i) => { const v = m.filter(([t]) => t >= i * compas && t < (i + 1) * compas).map(x => x[1]); return v.length ? v.reduce((a, b) => a + b) / v.length : -70; });
  const secs = [];
  for (let i = 0; i < n; i++) {
    const s = secs[secs.length - 1], media = s && s.e.reduce((a, b) => a + b) / s.e.length;
    if (!s || (s.e.length >= 4 && Math.abs(barras[i] - media) >= 3 && Math.abs((barras[i + 1] ?? barras[i]) - media) >= 3)) secs.push({ desde: i, e: [barras[i]] }); else s.e.push(barras[i]);
  }
  return secs.map(s => ({ nombre: '?', inicio: +(s.desde * compas).toFixed(1), fin: +((s.desde + s.e.length) * compas).toFixed(1), compases: s.e.length }));
}
// Juan, 2026-10-27: el rapero lidera; la voz femenina solo en partes concretas (como mucho un tercio de los versos),
// y el amor no es por una persona (nada de "baby", "girl", "my lover").
function controlarVoces(letra) {
  let actual = '', total = 0, ella = 0;
  for (const l of letra.split('\n')) {
    const tag = l.trim().match(/^\[(.+)\]$/);
    if (tag) { actual = tag[1].toLowerCase(); continue; }
    if (!l.trim()) continue;
    total++;
    if (/female/.test(actual) && !/\bmale\b|&|\band\b/.test(actual.replace('female', ''))) ella++;
  }
  if (total && ella / total > 0.38) return `la voz femenina canta ${ella} de ${total} versos: tiene que aparecer solo en partes concretas (hook, puente); el rapero lidera`;
  if (/\[verse[^\]]*female/i.test(letra) && !/\[verse[^\]]*\bmale/i.test(letra)) return 'los versos tienen que ser del rapero';
  const p = letra.match(/\b(baby|babe|girl|boy|my lover|lover|my ex|darling)\b/i);
  if (p) return `"${p[0]}": en Thrive se dice lo que se siente sin nombrar al otro (Juan: "hablar de lo que siento sin explicar lo que pasó")`;
}
// Carril local: cómo se marcan las voces según el casting del tema (thrive-album.mjs), y el control correspondiente,
// devuelto como corrección para Gemma (Juan, 2026-11-01: rechazar la letra entera sin decir por qué gastaba las vueltas)
async function tagsVoces() {
  if (!NUEVO) return '';
  const { CASTING } = await import('./thrive-album.mjs');
  return CASTING[tema.casting]?.tags || 'male rapper on every verse and the bridge, female ONLY in the chorus: [verse - male rap], [chorus - female sung], [bridge - male rap]';
}
async function vocesLocal(letra) {
  const { CASTING } = await import('./thrive-album.mjs');
  const C = CASTING[tema.casting || 'rapero_y_hook'], p = [];
  const tags = [...letra.matchAll(/^\s*\[([^\]]+)\]\s*$/gm)].map(m => m[1].toLowerCase());
  const conElla = tags.filter(t => /female|woman|girl/.test(t)), conEl = tags.filter(t => /\bmale\b/.test(t.replace(/female/g, '')));
  if (!C.ella && conElla.length) p.push(`there is NO female voice in this song: fix the tags ${conElla.map(t => `[${t}]`).join(', ')} (${C.tags})`);
  if (C.ella && !/male rapper/.test(C.tags) && conEl.length) p.push(`there is NO male voice in this song: fix the tags ${conEl.map(t => `[${t}]`).join(', ')} (${C.tags})`);
  if (tema.casting === 'rapero_y_hook' || !tema.casting) { const v = controlarVoces(letra); if (v && !/nombrar al otro/.test(v)) p.push(`${v} (${C.tags})`); }
  // las secciones de la letra tienen que ser las del beat, en el mismo orden ("Borrowed Time" traía un verso 3 que el beat no tiene)
  const seccion = t => /pre/.test(t) ? 'pre-chorus' : /chorus|hook/.test(t) ? 'chorus' : /verse/.test(t) ? 'verse' : /bridge/.test(t) ? 'bridge' : /intro/.test(t) ? 'intro' : /outro/.test(t) ? 'outro' : t;
  const tiene = tags.map(seccion), debe = tema.estructura;
  if (tiene.join() !== debe.join()) p.push(`the sections must be exactly the ones of the beat, in this order: ${debe.join(', ')} — yours are: ${tiene.join(', ')}`);
  const amor = letra.match(/\b(baby|babe|girl|boy|my lover|lover|my ex|darling)\b/i);
  if (amor) p.push(`"${amor[0]}": talk about what I FEEL, never explain what HAPPENED — say the feeling without naming or describing the other; rewrite that line`);
  const dep = letra.match(DEPORTE);
  if (dep) p.push(`"${dep[0]}": nothing about sport — rewrite that line`);
  return p;
}
// Cuántas líneas lleva cada sección (guía de ACE-Step: alinea las sílabas a los tiempos; un verso de 16 compases con
// 8 líneas cortas lo obligaba a estirar o amontonar).
// Una línea cada dos compases en todo (02/11: el oído midió que ACE pierde más de la mitad del rap de una línea por compás
// y canta bien lo melódico y corto: estribillos y puente daban 0,7–1,0)
const lineasPara = s => ['intro', 'outro'].includes(s.nombre) ? 0 : Math.max(2, Math.round(s.compases / 2));
const silabas = l => l.replace(/\(.*?\)/g, '').toLowerCase().split(/[^a-z']+/).filter(Boolean)
  .reduce((n, w) => n + Math.max(1, (w.replace(/e$/, '').match(/[aeiouy]+/g) || []).length), 0);
// Oficio de letra de trap (Juan, 2026-10-31: "hay que usar referencias de temas de trap real para aprender, a veces menos
// es más"; carril local, thrive-letra-v2.md): hook como mantra, versos que suenan a alguien hablando, nada de dicción
// poética. Las letras anteriores apilaban "…, a fragile grace, a hollow place". Devuelve problemas en inglés, para el modelo.
const CLICHES = /\b(fragile|hollow|fleeting|phantom|gilded|fractured|whisper\w*|echo\w*|ethereal|shimmer\w*|velvet|siren\w*|labyrinth|tapestry|desolate|embrac\w*|solace|ember\w*)\b/gi;
function oficio(letra) {
  const p = [], palabras = l => l.replace(/\(.*?\)/g, '').split(/\s+/).filter(Boolean).length;
  const norm = l => l.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z' ]/g, '').trim();
  const cl = [...new Set((letra.match(CLICHES) || []).map(w => w.toLowerCase()))];
  if (cl.length) p.push(`forbidden poetic words: ${cl.join(', ')} — say it the way a person would`);
  // los ejemplos del brief son solo ejemplos ("Cold Comfort" los copió tal cual)
  const copia = letra.split('\n').filter(l => /two cups in the sink|told my brother i'?d call|tv on all night|jaw locked tight|silent room, a fading glow/i.test(l));
  if (copia.length) p.push(`these lines copy the examples of the brief: ${copia.map(l => `"${l.trim()}"`).join(', ')} — write your own images`);
  // mostrar, no decir (Juan, 2026-11-01): los versos no nombran la emoción, muestran lo que la provoca
  const dice = letra.split('\n').filter(l => /\b(I feel|I'm (so )?(sad|lonely|alone|empty|broken|angry|hurt|lost|scared|afraid|happy)|my heart (is|was|feels)|heartbroken|feel(ing)? (so )?(empty|numb|sad|lonely))\b/i.test(l));
  if (dice.length > 1) p.push(`${dice.length} lines NAME the emotion instead of showing it (${dice.slice(0, 2).map(l => `"${l.trim()}"`).join(', ')}): show what carries it — an object, a sound, the body, a small action — like "two cups in the sink, I only used one"`);
  const lineas = letra.split('\n').map(l => l.trim()).filter(l => l && !/^\[/.test(l) && !/^\(.*\)$/.test(l));
  const apos = lineas.filter(l => /(^|,\s*)an?\s+[a-z']+\s+[a-z']+\s*[,.]?$/i.test(l.replace(/\(.*?\)/g, '').trim()));
  if (apos.length > 2) p.push(`${apos.length} lines pile up descriptions like "a cold dark place" (max 2 in the song): ${apos.slice(0, 3).map(l => `"${l}"`).join(', ')}`);
  const partes = letra.split(/^\s*\[([^\]]+)\]\s*$/m);
  const secs = tema.secciones || [];
  for (let i = 1, k = 0; i < partes.length; i += 2, k++) {
    const tag = partes[i].toLowerCase(), ls = partes[i + 1].split('\n').map(l => l.trim()).filter(l => l && !/^\(.*\)$/.test(l));
    const s = secs[k], meta = s ? lineasPara(s) : null, nombre = s ? `${s.nombre} (section ${k + 1})` : tag;
    // líneas según los compases (±25%): con menos, ACE estira o mete relleno; con más, amontona y corta
    if (meta === 0 && ls.length > 1) p.push(`${nombre} has no lyrics (instrumental): remove its ${ls.length} lines`);
    if (meta && (ls.length < Math.floor(meta * 0.75) || ls.length > Math.ceil(meta * 1.25))) p.push(`${nombre} has ${ls.length} lines; it is ${s.compases} bars long, so write ${meta} lines`);
    if (/chorus|hook/.test(tag) && !/pre/.test(tag)) {
      const distintas = new Set(ls.map(norm)).size;
      if (distintas > 3) p.push(`a chorus has ${distintas} different lines: the hook is a mantra, one short phrase repeated (max 3 different lines, the hook at least twice)`);
    }
    // sílabas parejas (guía de ACE: 6–10 por línea, sin saltos grandes entre una y otra)
    const fuera = ls.filter(l => silabas(l) < 5 || silabas(l) > 12);
    if (fuera.length > Math.max(1, ls.length / 4)) p.push(`${nombre}: ${fuera.length} lines out of 6–10 syllables (e.g. "${fuera[0]}" has ${silabas(fuera[0])}): keep every line 6–10 syllables, all about the same length`);
  }
  if ((letra.match(/\b(I|I'm|I've|I'll|I'd|me|my)\b/g) || []).length < 6) p.push('almost no first person: the verses must sound like someone talking ("I", "my")');
  return p;
}
function rimas(letra) {
  const f = path.join(carpeta, '_letra.txt'); fs.writeFileSync(f, letra);
  const r = spawnSync(PY, [path.join(ROOT, 'scripts/beats/rimas.py'), f], { encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
  try { return JSON.parse(r.stdout); } catch { return { ok: true, problemas: [], aviso: 'no se pudo controlar la rima' }; }
}
if (!tema.letra) {
  const secciones = tema.secciones || medir(INSTR), compas = 240 / tema.bpm;
  tema.duracion = Math.round(dur(INSTR)); guardar();
  // carril local: primero la historia y después la letra que la cuenta (Juan, 2026-10-31: "la letra no tiene sentido,
  // debe contarse algo"). Un modelo chico escribe mejor una letra con sentido si la trama ya está decidida.
  if (NUEVO && !tema.historia) {
    log('Historia de la letra…');
    const t0h = Date.now();
    // Juan, 2026-11-01: "letras que cuentan historias demasiado específicas y en contextos demasiado complejos, quien escuche
    // tiene que poder relacionarse": la historia es una situación en primera persona que cualquiera vivió, sin nombres,
    // ciudades, profesiones ni años (antes salían "un arquitecto en São Paulo", "un botánico llamado Elias")
    const { ALBUM, ANGULOS } = await import('./thrive-album.mjs');
    const ESPECIFICO = /\b(architect|botanist|photographer|engineer|doctor|lawyer|scientist|artist|developer|named|called|city of|São|Sao|Paulo|Buenos|Aires|Tokyo|London|Paris|New York|Neo-\w+|19\d\d|20\d\d|circa|futuristic|metropolis)\b/i;
    tema.historia = await pedirJSON(`You are planning what the lyrics of a trap song will say, before writing them.
Album: ${ALBUM}
This song: "${tema.titulo}" — ${tema.angulo ? ANGULOS[tema.angulo]?.idea + '. ' : ''}${tema.concepto} (trait: ${tema.rasgo}).
Rules:
- It is ME talking (first person), about a situation ANYONE has lived: a listener must think "that is me". Plain, everyday details (a phone, rent, my mother's voice, the bus at 6 a.m., the friend who stayed) — never a name, a city, a job title, a year or an unusual plot.
- FEEL IT, DON'T EXPLAIN IT (the artist: "talk about what I feel without explaining what happened"): each part is a feeling, not a plot. Love and heartbreak are welcome, but never name or describe the other and never tell what happened. Nothing about sport.
- SHOW, DON'T TELL (the artist: "you don't have to say what I feel: use metaphors, things we see that make us feel that"): for each part, pick the IMAGES that carry the feeling — an object, a sound, a sensation in the body, a small action, or one metaphor — instead of naming the emotion.
- It moves: verse 1 is the feeling now, verse 2 is how it turned (worse, sharper, colder), the bridge is what I decide.
Answer JSON, every value in English, plain words, 1–2 sentences each, in first person ("I"):
{"quien": "who I am in one line, as anyone could be", "verso1": "the feeling now, and 2 or 3 images that show it (objects, sounds, the body, an action)", "gancho": "the hook phrase, 2 to 5 words, easy to shout, that the chorus repeats", "estribillo": "what the hook means to me", "verso2": "how the feeling turned, and the images that show it now", "puente": "what I realize or decide"}
${fb('letra')}`, { claves: ['quien', 'verso1', 'gancho', 'estribillo', 'verso2', 'puente'], temperatura: 0.85, ...CLAUDE_PRIMERO,
      validar: h => { const t = Object.values(h).join(' '), m = t.match(ESPECIFICO); if (m) return `"${m[0]}" makes it too specific: no names, cities, jobs, years or unusual plots — an everyday situation anyone has lived`;
        if (!/\b(I|I'm|my|me)\b/.test(`${h.quien} ${h.verso1}`)) return 'write it in first person ("I")'; } });
    guardar(); cron('historia', t0h);
    log(`  gancho: "${tema.historia.gancho}" · ${tema.historia.quien}`);
  }
  const H = tema.historia;
  // carril local: encargo nuevo ("menos es más") a prueba antes de pasarlo al proceso semanal
  const base = fs.readFileSync(path.join(ROOT, `scripts/beats/${NUEVO ? 'thrive-letra-v2.md' : 'thrive-letra.md'}`), 'utf8')
    .replace('{{HISTORIA}}', H ? `- Narrator: ${H.quien}\n- Verse 1: ${H.verso1}\n- Chorus: ${H.estribillo} Hook phrase: "${H.gancho}"\n- Verse 2: ${H.verso2}\n- Bridge (the turn): ${H.puente}` : '')
    .replace('{{TITULO}}', tema.titulo).replace('{{CONCEPTO}}', tema.concepto).replace('{{RASGO}}', tema.rasgo).replace('{{CAPTION}}', tema.captionInstrumental)
    .replace('{{VOCES}}', tema.captionVoces).replace('{{TAGS}}', await tagsVoces()).replace('{{BPM}}', tema.bpm).replace('{{TONALIDAD}}', tema.tonalidad).replace('{{DURACION}}', tema.duracion)
    .replace('{{COMPAS}}', compas.toFixed(2)).replace('{{ESTRUCTURA}}', tema.estructura.join(', '))
    .replace('{{MAPA}}', secciones.map((s, i) => `${i + 1}. ${s.nombre !== '?' ? s.nombre + ' · ' : ''}${mmss(s.inicio)}–${mmss(s.fin)} · ${s.compases} bars${NUEVO ? ` → ${lineasPara(s) ? `exactly ${lineasPara(s)} lines` : 'no lyrics: tag it [Intro - instrumental] / [Outro - instrumental], at most one ad-lib line'}` : ''}`).join('\n'));
  let correcciones = fb('letra'), mejor = null;
  const t0 = Date.now();
  // Modelo local primero (Juan, 2026-10-27): 3 vueltas con Gemma corrigiendo rimas; si no rima, Claude Sonnet.
  for (let i = 1; i <= 5; i++) {
    log(`Letra (vuelta ${i})…`);
    let letra;
    try {
      letra = (await pedirTexto(base.replace('{{CORRECCIONES}}', correcciones), { orden: i <= 3 && !ALBUMV ? ['local', 'claude'] : ['claude', 'local'], claudeModelo: 'sonnet', temperatura: 0.8,   // letra con Sonnet (Juan, 2026-10-27: "solo importa que tenga rimas"; las controla rimas.py)
        validar: x => !/\[(verse|chorus)[^\]]*\]/i.test(x) ? 'sin etiquetas de sección' : CASTELLANO.test(x) ? 'castellano' : NUEVO ? null : DEPORTE.test(x) ? 'palabra deportiva' : controlarVoces(x) }))
        .replace(/^```\w*\n?|```$/g, '').trim();
    } catch (e) { log(`  ${e.message}`); continue; }   // solo local no tiene respaldo: otra vuelta
    const r = rimas(letra);
    const of = NUEVO ? [...oficio(letra), ...(await vocesLocal(letra))] : [];
    r.problemas = [...of, ...r.problemas]; r.ok = r.ok && !of.length;
    if (!mejor || r.problemas.length < mejor.r.problemas.length) mejor = { letra, r, motor: ultimoMotor };
    if (r.ok) break;
    log(`  a corregir: ${r.problemas.length}${of.length ? ` (oficio: ${of.map(x => x.split(':')[0]).join(' · ')})` : ''}`);
    correcciones = `${fb('letra')}\n## Your previous version\n${letra}\n\n## ${NUEVO ? 'Fix exactly this (keep everything else)' : 'Fix these lines (they do not rhyme BY SOUND; keep everything else)'}\n- ${r.problemas.join('\n- ')}\n`;
  }
  if (!mejor) { log('ERROR: no salió ninguna letra. Se reintenta en la próxima corrida.'); process.exit(1); }
  if (mejor.r.ok && mejor.motor === 'claude') guardarEjemplo('thrive-letra', base.replace('{{CORRECCIONES}}', ''), mejor.letra);
  tema.letra = mejor.letra; tema.letraPor = mejor.motor; if (!mejor.r.ok) tema.avisosRima = mejor.r.problemas; guardar(); cron('letra', t0);
  log(`Letra lista${mejor.r.ok ? ', rimas OK' : ` (quedan ${mejor.r.problemas.length} rimas flojas)`}`);
}

// ── 4. ACE-Step "cover" sobre la instrumental: canta el dúo y pule el beat (como The Shorts) ───────────────
if (!tema.audio) {
  log('Voces y pulido (cover sobre la instrumental)…');
  const t0 = Date.now();
  // la GTX 1070 a veces tira "CUDA error: illegal memory access" a mitad del cover (26/10): un segundo intento
  // carril local (Juan, 2026-11-01, "probemos con todo lo aprendido"): fuerza 0,65 (la guía de ACE: 0,5 = "reconocible
  // pero transformado", 0,7–0,9 = respeta la estructura del original; a 0,5 corría la letra y aplanaba los cambios de beat)
  const lineasCover = () => [...comunes, `task_type = "cover"`, `thinking = true`,
    `audio_cover_strength = ${LOCAL ? 0.65 : 0.5}`, `instrumental = false`,
    `caption = ${toml(`${tema.captionInstrumental}${GENEROS[tema.genero] ? `, ${GENEROS[tema.genero].ancla}` : ''}, ${tema.captionVoces}`)}`, `bpm = ${tema.bpm}`, `keyscale = ${toml(tema.tonalidad)}`,
    `lyrics = ${toml(tema.letra.replace(/[‘’]/g, "'").replace(/[“”]/g, '"'))}`, `duration = ${Math.round(dur(INSTR))}`];
  const cover = (nombre = 'cover') => aceStep(nombre, [...lineasCover(), `src_audio = ${toml(INSTR)}`]);
  let voces;
  if (LOCAL && tema.secciones?.length && fs.existsSync(WAV)) {
    // dos pasadas de ACE: el beat solo y después el tema entero cantado sobre ese beat pulido (voces-dos-pasadas.mjs)
    const { vocesDosPasadas } = await import('./voces-dos-pasadas.mjs');
    await liberar();   // Gemma fuera de la placa antes de ACE
    const semilla = [...tema.slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7);
    const r = vocesDosPasadas({ wav: WAV, secciones: tema.secciones, letra: tema.letra.replace(/[‘’]/g, "'").replace(/[“”]/g, '"'),
      caption: `${tema.captionInstrumental}, ${tema.captionVoces}`, captionBeat: tema.captionInstrumental, bpm: tema.bpm, tonalidad: tema.tonalidad, carpeta, semilla, log });
    voces = r?.salida;
    if (r?.o?.secciones) { tema.oido = r.o; guardar(); }
  } else if (ALBUMV && tema.secciones?.length && fs.existsSync(WAV)) {
    // una pasada de ACE sobre el beat de Claude, 2 semillas, queda la que el oído escucha mejor
    const { vocesUnaPasada } = await import('./voces-dos-pasadas.mjs');
    await liberar();
    const semilla = [...tema.slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7);
    const r = vocesUnaPasada({ wav: WAV, secciones: tema.secciones, letra: tema.letra.replace(/[‘’]/g, "'").replace(/[“”]/g, '"'),
      // ancla de sonido fija (03/11, "no es trap y suena adentro de una caja"): ACE completa con lo que lee en la descripción
      caption: `${tema.captionInstrumental}, hard-hitting trap drums, deep 808 sub bass, crisp bright hi-hats, wide stereo, clean modern trap mix, ${tema.captionVoces}`, bpm: tema.bpm, tonalidad: tema.tonalidad, carpeta, semilla, log });
    voces = r?.salida;
    if (r?.o?.secciones) { tema.oido = r.o; guardar(); }
  } else if (ESTACION) {
    // la notebook hace el cover: se le deja el trabajo y este proceso termina; vuelve con --terminar cuando está listo
    // el trabajo viaja por R2 (_fuentes/ es privado), nada de carpetas compartidas (Juan: "el drive Z se rompe")
    const PREF = `_fuentes/thrive-voces/${tema.slug}/`, COVER = path.join(carpeta, 'cover', 'cover-estacion.mp3');
    if (!fs.existsSync(COVER) && (await list(PREF)).some(o => o.key === PREF + 'listo.json')) {
      fs.mkdirSync(path.dirname(COVER), { recursive: true });
      await getFile(PREF + 'cover.mp3', COVER);
      log('  cover bajado de la estación');
    }
    if (fs.existsSync(COVER)) voces = COVER;
    else {
      await putFile(INSTR, PREF + 'instrumental.mp3', 'audio/mpeg');
      await putBuffer(Buffer.from(JSON.stringify({ slug: tema.slug, titulo: tema.titulo, lineas: lineasCover(), creado: new Date().toISOString() }, null, 1)), PREF + 'trabajo.json', 'application/json');
      tema.vocesAfuera = new Date().toISOString(); guardar();
      fs.writeFileSync(path.join(carpeta, 'voces-afuera.json'), JSON.stringify({ desde: tema.vocesAfuera }));
      log(`Voces: trabajo subido a R2, esperando a la estación (PCJUAN, estacion-voces.mjs). watch-regen lo retoma solo.`);
      process.exit(0);
    }
  } else voces = cover() || (log('  el cover falló, segundo intento…'), cover());
  if (!voces) { log('ERROR: no salió la versión con voz. Se reintenta en la próxima corrida.'); process.exit(1); }
  const final = path.join(DIR, `${tema.slug}.mp3`), d = dur(voces);
  ff('-loglevel', 'error', '-y', '-i', voces, '-af', `loudnorm=I=-14:TP=-1:LRA=11,afade=t=out:st=${Math.max(0, d - 3).toFixed(2)}:d=3`, '-ar', '44100', '-b:a', '192k', final);
  const df = dur(final);
  if (df < 115 || df > 160) log(`AVISO: duró ${Math.round(df)} s (fuera de 2:00–2:30)`);
  await putFile(final, `musica/thrive/${tema.slug}.mp3`);
  tema.audio = `musica/thrive/${tema.slug}.mp3?v=${Date.now().toString(36)}`; tema.duracion = Math.round(df); tema.generado = new Date().toISOString(); guardar();
  if (tema.vocesAfuera) {   // limpia el trabajo de R2 (el tema ya tiene audio: --terminar no lo vuelve a tomar)
    for (const o of await list(`_fuentes/thrive-voces/${tema.slug}/`)) await del(o.key).catch(() => {});
    fs.rmSync(path.join(carpeta, 'voces-afuera.json'), { force: true });
  }
  cron('voces', t0);
  log(`✓ "${tema.titulo}" (${mmss(df)}) con voz`);

  // La instrumental no se publica en la página: va a la música de los videos (privado, _fuentes/musica/propios)
  const pulida = path.join(carpeta, 'instrumental-videos.mp3'), di = dur(INSTR);
  ff('-loglevel', 'error', '-y', '-i', INSTR, '-af', `loudnorm=I=-14:TP=-1:LRA=11,afade=t=out:st=${Math.max(0, di - 3).toFixed(2)}:d=3`, '-ar', '44100', '-b:a', '192k', pulida);
  const biblio = `${ID} - ${tema.titulo}.mp3`;
  fs.mkdirSync(path.join(ROOT, 'fuentes/musica/propios'), { recursive: true });
  fs.copyFileSync(pulida, path.join(ROOT, 'fuentes/musica/propios', biblio));
  await putFile(pulida, `_fuentes/musica/propios/${biblio}`);
}

// ── 5. Letra final (lo que realmente se canta), catálogo, commit ─────────────
log('Letra final (Whisper)…');
const t0Final = Date.now();
// carril local: la letra escrita (la final de Gemma copiaba lo que Whisper oía mal: "a fractured musee", 31/10)
if (NUEVO) { tema.letraFinal = tema.letra; log('  se publica la letra escrita'); }
else try { esperarGPU(); tema.letraFinal = await letraFinal(tema, path.join(DIR, `${tema.slug}.mp3`)); }
catch (e) { log(`  no se pudo transcribir (${e.message}); se publica la letra escrita`); tema.letraFinal = tema.letra; tema.letraFinalFallo = true; }
cron('letraFinal', t0Final);
guardar();
if (LOCAL) {
  tema.tiempos = { ...tema.tiempos, ...tiempos };
  log(`Tiempos (IA local): ${Object.entries(tema.tiempos).map(([k, s]) => `${k} ${mmss(s)}`).join(' · ')} · total ${mmss(Object.values(tema.tiempos).reduce((a, b) => a + b, 0))}`);
}
delete tema.revision;
if (tema.publicado !== true) tema.publicado = false;   // se publica cuando Juan lo aprueba en aprobar.html
guardar();
await mandarAAprobar(tema);
await armarCatalogo({ log });
const git = (...a) => spawnSync('git', a, { cwd: ROOT, encoding: 'utf8' });
git('add', 'scripts/beats/thrive.json', ...(fs.existsSync(PY_TEMA) ? [PY_TEMA] : []), ...(fs.existsSync(path.join(ROOT, 'scripts/beats/partituras')) ? ['scripts/beats/partituras'] : []));
const c = git('commit', '-m', `feat: Thrive — "${tema.titulo}" (${tema.rasgo})\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`);
if (c.status === 0) { const ps = git('push', '-q'); log(ps.status === 0 ? 'Commit y push hechos.' : 'Push falló: ' + ps.stderr.slice(-200)); }
log(`✓ "${tema.titulo}" (versión ${tema.version || 1}) listo para revisar en aprobar.html`);
