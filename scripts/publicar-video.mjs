#!/usr/bin/env node
// Publica un video vertical en YouTube (Short), X o TikTok desde el Chrome con CDP (scripts/abrir-chrome-chatgpt.ps1),
// que tiene las sesiones del club. Instagram y Facebook van por la API: scripts/meta.mjs (ig-reel / fb-video).
//
//   node scripts/publicar-video.mjs youtube <video.mp4> --titulo "…" --texto "…" [--miniatura portada.jpg]
//     (un video horizontal sale como video normal, no Short; --miniatura sube la miniatura propia si el canal lo permite)
//   node scripts/publicar-video.mjs x       <video.mp4> --texto "…"
//   node scripts/publicar-video.mjs tiktok  <video.mp4> --texto "…" [--hashtags "A,B,C"]
//
// Selectores y trampas: docs/conocimiento/reference_publicar_redes.md. La música va pegada al archivo (trap libre).
// Deja capturas en fuentes/redes/pub-<red>-*.png para revisar.
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';
import { asegurarVentana, enfocar, cargarArchivos } from './lib/ventana.mjs';
import { CAJA_X, ARCHIVO_X, botonListoX, tocarPostX } from './lib/x-editor.mjs';

const argv = process.argv.slice(2);
const opt = k => { const i = argv.indexOf(k); return i < 0 ? null : argv[i + 1]; };
const [red, archivo] = argv;
const MINIATURA = opt('--miniatura'), TITULO = opt('--titulo'), TEXTO = (opt('--texto') || '').replace(/\\n/g, '\n');
const HASHTAGS = (opt('--hashtags') || '').split(',').map(s => s.trim()).filter(Boolean);
const VIDEO = path.resolve(archivo || '');
if (!['youtube', 'x', 'tiktok'].includes(red) || !fs.existsSync(VIDEO)) {
  console.error('uso: node scripts/publicar-video.mjs youtube|x|tiktok <video.mp4> --texto "…" [--titulo "…"] [--hashtags "A,B"]');
  process.exit(1);
}
const SHOTS = path.resolve('fuentes/redes'); fs.mkdirSync(SHOTS, { recursive: true });
const YT_CANAL = 'UCEKzzKDMMPri12Q3E9S7IVw';   // TOP Secret FC (el perfil también tiene el canal personal de Juan)

const b = await chromium.connectOverCDP('http://localhost:9222', { timeout: 20000 });
const ctx = b.contexts()[0];
const p = await ctx.newPage();
await asegurarVentana(p);
const shot = n => p.screenshot({ path: path.join(SHOTS, `pub-${red}-${n}.png`) }).catch(() => {});
const espera = ms => p.waitForTimeout(ms);

try {
  if (red === 'youtube') {
    if (!TITULO) throw new Error('falta --titulo');
    await p.goto(`https://studio.youtube.com/channel/${YT_CANAL}/videos/upload?d=ud`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await espera(6000);
    await cargarArchivos(p.locator('input[type=file]').first(), VIDEO, { timeout: 5 * 60000 });   // videos de 60 fps pesan ~30 MB: por CDP tardan más de 30 s
    await espera(12000);
    const boxes = p.locator('#textbox');
    await boxes.nth(0).click(); await p.keyboard.press('Control+A'); await p.keyboard.press('Delete');
    await boxes.nth(0).type(TITULO, { delay: 5 });
    await boxes.nth(1).click(); await boxes.nth(1).type(TEXTO, { delay: 2 });
    await espera(1000);
    // Miniatura propia (videos horizontales): si el canal no tiene la función habilitada, sigue con la automática
    if (MINIATURA && fs.existsSync(MINIATURA)) {
      try { await p.locator('input#file-loader').first().setInputFiles(path.resolve(MINIATURA), { timeout: 15000 }); await espera(6000); }
      catch (e) { console.log('miniatura no subida:', e.message.split(String.fromCharCode(10))[0]); }
    }
    await p.locator('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]').click();
    await espera(800);
    for (let i = 0; i < 3; i++) { await p.locator('#next-button').click(); await espera(2500); }
    await p.locator('tp-yt-paper-radio-button[name="PUBLIC"]').click();
    await espera(1500);
    const link = await p.evaluate(() => [...document.querySelectorAll('a')].map(a => a.href).find(h => /youtube\.com\/shorts\/|youtu\.be\//.test(h)) || '');
    await shot('1');
    // Esperar a que termine la SUBIDA antes de publicar y cerrar la pestaña: el video de la quincena (109 MB, 01/11)
    // quedó trabado en "procesando" porque la pestaña se cerró a los 8 s, con la subida a la mitad
    // 2026-12-16: antes salía del bucle apenas el texto no tenía "%" (al principio dice "Subiendo…" o está vacío), así
    // que apretaba Listo y cerraba la pestaña con la subida a medias: el tráiler T5 quedó "Upload interrupted" y 6 Shorts
    // en "Processing abandoned", todos anotados como publicados. Ahora solo sigue cuando YouTube dice que la subida
    // terminó; si no termina en 17 min, falla (y la pieza queda con error, no como publicada).
    const t0 = Date.now(); let ultimo = '', termino = false;
    const progreso = () => p.evaluate(() => [...document.querySelectorAll('ytcp-video-upload-progress, ytcp-uploads-dialog .progress-label')].map(e => e.innerText || '').join(' ').replace(/\s+/g, ' ').trim()).catch(() => '');
    while (Date.now() - t0 < 17 * 60000) {
      const estado = await progreso();
      if (estado !== ultimo) { ultimo = estado; console.log('subida:', estado.slice(0, 100)); }
      if (/interrump|interrupt|error|fall[oó]|failed/i.test(estado)) throw new Error('YouTube: la subida falló (' + estado.slice(0, 80) + ')');
      // "Subiendo 45 %… quedan 2 min" = sigue. "Upload complete… Processing will begin shortly", "100 %", "Procesando
      // hasta SD/HD" o "Comprobaciones completas" = la subida ya terminó (YouTube procesa solo, con la pestaña cerrada).
      if (/complet|100\s*%|procesando|processing|comprobaci|checks|\bSD\b|\bHD\b/i.test(estado)) { termino = true; break; }
      await espera(5000);
    }
    if (!termino) throw new Error('YouTube: la subida no terminó en 17 min (último estado: ' + (ultimo || 'vacío') + ')');
    await p.locator('#done-button').click();
    // Confirmación: aparece el cartel "Video publicado" con el link. Recién ahí se cierra la pestaña.
    await p.locator('ytcp-video-share-dialog, ytcp-uploads-still-processing-dialog').first().waitFor({ timeout: 60000 }).catch(() => console.log('sin cartel de confirmación'));
    await espera(5000);
    await shot('2');
    console.log('publicado en YouTube:', link);
  }

  if (red === 'x') {
    await p.goto('https://x.com/home', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await espera(6000);
    await p.locator(CAJA_X).first().waitFor({ timeout: 45000 });
    await enfocar(p, CAJA_X);
    await p.keyboard.type(TEXTO, { delay: 5 });
    await cargarArchivos(p.locator(ARCHIVO_X).first(), VIDEO, { timeout: 5 * 60000 });   // videos de 60 fps pesan ~30 MB: por CDP tardan más de 30 s
    // Listo = el botón Postear se habilita (X lo deja deshabilitado mientras procesa el video)
    let listo = false;
    for (let i = 0; i < 100 && !listo; i++) {
      await espera(3000);
      listo = await botonListoX(p, { conVideo: true });
    }
    await espera(4000);
    await shot('1');
    if (!listo) throw new Error('X no terminó de subir el video');
    // El click normal falla: una capa del header intercepta el puntero
    await tocarPostX(p);
    await espera(12000);
    await p.goto('https://x.com/FCTOPSecret', { waitUntil: 'domcontentloaded' }); await espera(8000);
    const posts = await p.evaluate(() => [...document.querySelectorAll('article')].slice(0, 3).map(a => ({
      link: [...a.querySelectorAll('a[href*="/status/"]')].map(x => x.href).find(h => /\/status\/\d+$/.test(h)),
      txt: a.innerText.replace(/\n+/g, ' ').slice(0, 80) })));
    await shot('2');
    console.log('últimos posts de @FCTOPSecret (el primero suele ser el fijado):\n' + posts.map(x => `  ${x.link}  ${x.txt}`).join('\n'));
  }

  if (red === 'tiktok') {
    await p.goto('https://www.tiktok.com/tiktokstudio/upload?from=webapp', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await espera(8000);
    await cargarArchivos(p.locator('input[type=file]').first(), VIDEO, { timeout: 5 * 60000 });   // videos de 60 fps pesan ~30 MB: por CDP tardan más de 30 s
    // Esperar a que termine la subida ("Cargado" en el estado). Antes se esperaban 25 s fijos y después se tocaba
    // "Cancelar" para cerrar carteles: si la subida seguía en curso, ese "Cancelar" era el de la subida (2026-10-13).
    let subido = false;
    for (let i = 0; i < 100 && !subido; i++) {
      await espera(3000);
      subido = await p.evaluate(() => /Cargado|Uploaded|Sustituir|Replace/i.test(document.querySelector('[data-e2e="upload_status_container"]')?.innerText || ''));
    }
    if (!subido) { await shot('error'); throw new Error('TikTok no terminó de subir el video (5 min)'); }
    await espera(3000);
    // Carteles (comprobación de contenido, novedades): solo botones dentro de un diálogo, nunca el Cancelar de la subida
    for (const t of ['Cancelar', 'Entendido']) { try { await p.locator('[role=dialog]').getByRole('button', { name: t, exact: true }).first().click({ timeout: 4000 }); await espera(800); } catch {} }
    await p.evaluate(() => window.scrollTo(0, 0)); await espera(800);
    const ed = p.locator('.public-DraftEditor-content, [contenteditable="true"]').first();
    await ed.click(); await p.keyboard.press('Control+A'); await p.keyboard.press('Delete');
    await p.keyboard.type(TEXTO.replace(/\n+/g, ' ') + ' ', { delay: 8 });
    for (const h of HASHTAGS) { await p.keyboard.type('#' + h, { delay: 30 }); await espera(1500); await p.keyboard.press('Space'); }
    await espera(1500);
    await shot('1');
    const pub = p.locator('[data-e2e="post_video_button"]').or(p.locator('button', { hasText: /^Publicar$/ })).last();
    await pub.scrollIntoViewIfNeeded(); await pub.click();
    await espera(6000);
    for (const t of ['Publicar ahora', 'Publicar de todos modos', 'Entendido']) { try { await p.getByRole('button', { name: t }).first().click({ timeout: 3000 }); await espera(3000); } catch {} }
    await espera(8000);
    await shot('2');
    console.log('TikTok: enviado (queda "en revisión / Solo yo" unos minutos). URL actual:', p.url());
  }
} catch (e) {
  await shot('error');   // qué había en pantalla cuando falló (fuentes/redes/pub-<red>-error.png)
  throw e;
} finally {
  await p.close().catch(() => {});   // nunca browser.close(): es el Chrome persistente del pipeline
}
process.exit(0);
