#!/usr/bin/env node
// Cierre del año 2026 y saludo de feliz 2027 (pedido de Juan, 2026-12-30): lo bueno del año y cómo creció el club, contado con imágenes.
// Tema: "Coming Back" (Tacet Sin), desde 41,57 s; todo va a tempo (134 bpm) y 2026 pasa a 2027 en el golpe del segundo 64,4 del tema.
//   node scripts/social/piezas/fin-de-anio-imagen.mjs · fin-de-anio-prep.mjs · python scripts/social/lib/profundidad.py …   (materiales)
//   node scripts/social/piezas/fin-de-anio.mjs --cuadros 1,5,9     → capturas
//   node scripts/social/piezas/fin-de-anio.mjs --parte 0 15.7      → tramo mudo (se cachea) · --unir → música, efectos, tarjeta y portada
//   node scripts/social/piezas/fin-de-anio.mjs --lote              → sube y carga el lote PENDIENTE
import fs from 'fs'; import path from 'path'; import { spawn, spawnSync } from 'child_process'; import { chromium } from 'playwright'; import ffmpeg from 'ffmpeg-static';
import { ROOT } from '../../lib/env.mjs';
const DIR = path.join(ROOT, 'fuentes/redes/fin-de-anio'), DUR = 47, args = process.argv.slice(2);
const MIME = { html: 'text/html', js: 'text/javascript', jpg: 'image/jpeg', png: 'image/png' };
async function abrir() {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERROR', e.message)); p.on('console', m => /error|warn/i.test(m.type()) && console.log(m.text().slice(0, 600)));
  await p.route('http://local.test/**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: MIME[f.split('.').pop()] || 'application/octet-stream' }) : r.fulfill({ status: 404 }); });
  const nc = Object.fromEntries(fs.readdirSync(DIR + '/fr').map(d => [d, fs.readdirSync(`${DIR}/fr/${d}`).length])); await p.addInitScript(n => { window.NC = n; }, nc);
  await p.goto('http://local.test/scripts/social/plantillas/fin-de-anio.html'); await p.waitForFunction(() => window.listo); await p.evaluate(() => listo); return { b, p };
}
const foto = (p, t) => p.evaluate(async t => { await cuadro(t); return jpg(); }, t).then(s => Buffer.from(s, 'base64'));
if (args[0] === '--cuadros') { const { b, p } = await abrir(); const S = args[1].split(',').map(Number); fs.mkdirSync(DIR + '/ver', { recursive: true }); const t0 = Date.now(); for (const s of S) fs.writeFileSync(`${DIR}/ver/${s.toFixed(2).padStart(5, '0')}.jpg`, await foto(p, s)); console.log(((Date.now() - t0) / S.length).toFixed(0), 'ms/cuadro'); await b.close(); process.exit(0); }
if (args[0] === '--parte') { const [a, z] = args.slice(1, 3).map(Number), o = `${DIR}/parte-${a}-${z}.mp4`; const { b, p } = await abrir();
  const ff = spawn(ffmpeg, ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '60', '-i', '-', '-vf', "tmix=frames=2:weights=1 1,select='mod(n,2)',setpts=N/30/TB", '-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p', o], { stdio: ['pipe', 'ignore', 'inherit'] });
  const w = x => new Promise(r => ff.stdin.write(x) ? r() : ff.stdin.once('drain', r)); const n0 = Math.round(a * 30), n1 = Math.round(z * 30), t0 = Date.now();
  for (let n = n0; n < n1; n++) { const t = n / 30, x = await foto(p, t); await w(x); await w(await p.evaluate(t => rapido(t), t) ? await foto(p, t + 1 / 60) : x); if ((n - n0) % 60 === 59) console.log(`${n - n0 + 1}/${n1 - n0} · ${((Date.now() - t0) / 1000).toFixed(0)} s`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('LISTO', o); process.exit(0); }
const { elegirMusica, rotuloEntrada, infoTema, creditoTexto } = await import('../../lib/musica.mjs');
const { conPortada, subirPortada } = await import('../lib/portada.mjs');
const final = DIR + '/fin-de-anio-2026.mp4', jpgPortada = DIR + '/portada.jpg', musica = await elegirMusica('fin-de-anio-2026', { preferida: 'Coming Back' });
const correr = (c, a) => { const r = spawnSync(c, a, { encoding: 'utf8', cwd: ROOT, maxBuffer: 1e8 }); if (r.status) throw new Error((r.stderr || '').slice(-600)); return r; };
if (args[0] === '--unir') {
  const partes = fs.readdirSync(DIR).filter(f => /^parte-.*mp4$/.test(f)).sort((a, b) => a.split('-')[1] - b.split('-')[1]); console.log(partes.join(' '));
  fs.writeFileSync(DIR + '/partes.txt', partes.map(f => `file '${f}'`).join('\n')); correr('python', ['scripts/social/lib/efectos-fin.py', DIR + '/efectos.wav']);
  const { b, p } = await abrir(); fs.writeFileSync(jpgPortada, await foto(p, 42.6)); await b.close();
  const rot = await rotuloEntrada(musica, 1080, 1920, DUR), tmp = DIR + '/sin-portada.mp4';
  correr(ffmpeg, ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', DIR + '/partes.txt', '-ss', '41.57', '-t', String(DUR), '-i', musica, ...rot, '-i', DIR + '/efectos.wav',
    '-filter_complex', `[0:v][2:v]overlay=0:0:eof_action=pass,format=yuv420p[v];[1:a]aresample=44100,afade=t=in:d=0.03,afade=t=out:st=${DUR - 1}:d=1[m];[m][3:a]amix=inputs=2:normalize=0,alimiter=limit=0.94[a]`,
    '-map', '[v]', '-map', '[a]', '-t', String(DUR), '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', tmp]);
  const grande = DIR + "/grande.mp4"; conPortada(tmp, jpgPortada, grande); fs.rmSync(tmp);
  // el grano lo llevaba a 188 MB: tope de 12 Mb/s para las redes
  correr(ffmpeg, ["-v", "error", "-y", "-i", grande, "-c:v", "libx264", "-preset", "slow", "-crf", "19", "-maxrate", "12M", "-bufsize", "24M", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:a", "copy", "-movflags", "+faststart", final]); fs.rmSync(grande); console.log('LISTO', final, (fs.statSync(final).size / 1e6).toFixed(1) + ' MB'); process.exit(0);
}
if (args[0] !== '--lote') { console.log('Falta el paso: --cuadros, --parte, --unir o --lote'); process.exit(1); }
const { putFile } = await import('../../lib/r2.mjs'), { agregarLote } = await import('../lib/aprobaciones.mjs'), { revisarPieza } = await import('../../../revisar-textos.js');
const tema = infoTema(musica).titulo, key = 'social/fin-de-anio/fin-de-anio-2026.mp4'; await putFile(final, key);
const uVid = `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/${key}?v=${Date.now().toString(36)}`, uPortada = await subirPortada(jpgPortada, 'social/fin-de-anio/fin-de-anio-2026-portada.jpg');
const cuerpo = 'En 2026 jugamos 219 partidos oficiales, ganamos 96 y metimos 362 goles. Estrenamos escudo, camisetas, web y transmisiones propias.\n\nGracias a los que jugaron, a los que miraron y a los que bancaron.';
const P = o => ({ decision: 'pendiente', protagonistas: [], descripcion: `47 s · ${tema} (sin voz: todo con imágenes) · cierre de 2026 y saludo de Año Nuevo: 219 partidos oficiales, 96 victorias y 362 goles, del 2/3 al 8/12. La imagen principal es "FELIZ 2027" con Juan_Martinez4, Guiidow, Huber236, Cabers14, RS32-DaniStone e Ivan_Cabj_La12`, musica: tema, media: [{ tipo: 'video', url: uVid, vertical: true }], local: { video: final }, portada: { url: uPortada, local: jpgPortada }, ...o });
const lote = { id: 'fin-de-anio-2026', tipo: 'viral', creado: new Date().toISOString(), titulo: 'Cierre de 2026 y feliz 2027', piezas: [
  P({ id: 'ig-reel', red: 'instagram', formato: 'Reel', metodo: 'ig-reel', texto: `¡Feliz 2027! Este fue nuestro año, y en el que viene vamos por más.\n\n${cuerpo}\n\n#TopSecretFC #ProClubs #FelizAñoNuevo` }),
  P({ id: 'fb-video', red: 'facebook', formato: 'Reel / video', metodo: 'fb-video', texto: `¡Feliz 2027! Este fue nuestro año, y en el que viene vamos por más.\n\n${cuerpo}\n\nhttps://topsecret.ar/\n\n#TopSecretFC #ProClubs` }),
  P({ id: 'tiktok', red: 'tiktok', formato: 'Video', metodo: 'tiktok', texto: '¡Feliz 2027! 219 partidos, 96 victorias y 362 goles en 2026. En el que viene vamos por más. #TopSecretFC #ProClubs #FelizAñoNuevo' }),
  P({ id: 'yt-short', red: 'youtube', formato: 'Short', metodo: 'youtube', titulo: '¡Feliz 2027! El 2026 de Top Secret FC en 47 segundos | Pro Clubs', texto: `${cuerpo}\n\nhttps://topsecret.ar/\n\n#Shorts #TopSecretFC #ProClubs` }),
  P({ id: 'x', red: 'x', formato: 'Post con video', metodo: 'x-video', texto: '¡Feliz 2027! En 2026 jugamos 219 partidos oficiales, ganamos 96 y metimos 362 goles. En el que viene vamos por más. https://topsecret.ar/ #TopSecretFC' }) ] };
let avisos = 0; for (const p of lote.piezas) for (const r of revisarPieza({ ...p, texto: `${p.texto}\n\n${creditoTexto(tema)}` }, lote)) { avisos++; console.log(`aviso ${p.id}: ${r.msg}`); }
if (avisos && !args.includes('--igual')) process.exit(1);
await agregarLote(lote); console.log('Lote PENDIENTE cargado:', lote.id, uVid); process.exit(0);
