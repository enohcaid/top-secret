#!/usr/bin/env node
/**
 * Convierte una imagen en un video de 5 s con la herramienta "Imagen a video" de Canva,
 * manejando el Chrome con CDP (el mismo de ChatGPT: scripts/abrir-chrome-chatgpt.ps1,
 * con la sesión de Canva iniciada).
 *
 *   node scripts/canva-imagen-a-video.mjs <imagen> [--prompt "movimiento" | --inteligente] [--out salida.mp4] [--r2 clave/en/r2.mp4]
 *
 * - Sin --prompt usa PROMPT_SEGURO (modo "Personalizar"). Con --inteligente deja que Canva decida.
 * - Con --prompt propio: pedir SOLO movimiento de cámara y de luz (evitar la palabra humo),
 *   y decir que las personas posan "inmóviles como estatuas, con la boca cerrada".
 *   Probado 2026-09-30: si el prompt menciona humo (aunque sea del fondo) o "respirar", los
 *   jugadores terminan exhalando nubes de humo por la boca. PROMPT_SEGURO dio el mejor resultado.
 * - Sin --prompt (modo Inteligente) también generó humo saliendo de la boca en la portada de kits.
 * - El video sale con la proporción de la imagen (p. ej. 1536x1024 → 1152x768), 30 fps.
 * - Reusa siempre el mismo diseño de Canva (guardado en scripts/.canva-design.json) para no
 *   crear uno nuevo por video. Cada imagen queda además en "Subidos" de Canva.
 * - Cada generación consume créditos de IA de Canva. Con la asignación agotada Canva sigue
 *   generando pero con ~5 min de pausa entre videos: el script espera y reintenta solo
 *   (CANVA_ESPERA_MIN, CANVA_REINTENTOS). --uso muestra el % usado y lo que queda.
 */
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { putFile } from './lib/r2.mjs';
import { leerUso, registrar, promedio } from './lib/canva-uso.mjs';

export const PROMPT_SEGURO = 'Travelling de cámara muy lento hacia adelante, estilo publicidad deportiva de alta gama. La iluminación se mantiene estable. Las personas posan inmóviles como estatuas, con la boca cerrada.';

const argv = process.argv.slice(2);
const opt = k => { const i = argv.indexOf(k); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const PROMPT = opt('--prompt') ?? (argv.includes('--inteligente') ? null : PROMPT_SEGURO);
if (argv.includes('--inteligente')) argv.splice(argv.indexOf('--inteligente'), 1);
const R2KEY = opt('--r2');
const IMG = argv[0];
const OUT = opt('--out') || (IMG && IMG.replace(/\.[a-z]+$/i, '') + '.mp4');
// --uso: solo muestra el uso de IA de Canva y la estimación de videos restantes.
if (argv.includes('--uso')) {
  const b = await chromium.connectOverCDP('http://localhost:9222', { timeout: 30000 });
  const u = await leerUso(b.contexts()[0]);
  const pr = await promedio('imagen-a-video');
  if (!u) { console.log('No pude leer el indicador de uso de Canva.'); process.exit(1); }
  const costo = pr ? pr.media : null;
  console.log(`Uso de IA de Canva: ${u.usado}% usado, se restablece el ${u.reset}.`);
  console.log(costo ? `Cada video consume en promedio ${costo.toFixed(2)}% (medido en ${pr.n}). Quedan ~${Math.floor((100 - u.usado) / costo)} videos.` : 'Todavía no hay consumo medido por video.');
  if (u.usado >= 99) console.log('Asignación agotada: se puede seguir generando, pero Canva pone ~5 min de espera entre videos (el script espera solo).');
  process.exit(0);
}
if (!IMG || !fs.existsSync(IMG)) { console.error('Uso: node scripts/canva-imagen-a-video.mjs <imagen> [--prompt "..."] [--out x.mp4] [--r2 clave.mp4]'); process.exit(1); }

const DESIGN_FILE = path.resolve('scripts/.canva-design.json');
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

// Pestañas del diseño de trabajo que quedaron abiertas de una corrida cortada a la mitad: con varias acumuladas
// connectOverCDP se cuelga (2026-10-15, 4 pestañas = lote de clips parado). Se cierran por HTTP, antes de conectar.
try {
  const tabs = await (await fetch('http://localhost:9222/json/list')).json();
  for (const t of tabs.filter(t => t.type === 'page' && /canva\.com\/design\//.test(t.url))) {
    await fetch('http://localhost:9222/json/close/' + t.id).catch(() => {});
    log('cerré una pestaña de Canva que había quedado abierta');
  }
} catch {}

const browser = await chromium.connectOverCDP('http://localhost:9222', { timeout: 30000 });
const ctx = browser.contexts()[0];
const page = await ctx.newPage();
page.setDefaultTimeout(60000);

const usoAntes = await leerUso(ctx).catch(() => null);
if (usoAntes) log('uso de IA de Canva antes:', usoAntes.usado + '%');
// Con la asignación agotada Canva no corta: pone una pausa (~5 min) entre generaciones. El paso 5 reintenta solo.
if (usoAntes && usoAntes.usado >= 99) log('asignación de IA agotada: Canva va a pedir ~5 min de espera entre videos (se restablece el ' + usoAntes.reset + ').');

try {
  // 1. Diseño de trabajo (se crea una sola vez).
  let designUrl = fs.existsSync(DESIGN_FILE) ? JSON.parse(fs.readFileSync(DESIGN_FILE, 'utf8')).url : null;
  await page.goto(designUrl || 'https://www.canva.com/design?create=true&width=1920&height=1080&units=px', { waitUntil: 'domcontentloaded' });
  await page.waitForURL(/\/design\/.+\/edit/, { timeout: 90000 });
  if (/login/.test(page.url())) throw new Error('Canva no tiene la sesión iniciada en este Chrome.');
  if (!designUrl) { designUrl = page.url(); fs.writeFileSync(DESIGN_FILE, JSON.stringify({ url: designUrl }, null, 2)); log('diseño de trabajo creado', designUrl); }
  await page.waitForTimeout(6000);

  // 2. Vaciar la página (videos/imágenes de corridas anteriores).
  await page.mouse.click(1170, 500);
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Delete');
  await page.waitForTimeout(1000);

  // 3. Subir la imagen y agregarla (la subida nueva aparece primera en "Subidos").
  await page.getByText('Subidos', { exact: true }).first().click();
  await page.waitForTimeout(2500);
  const before = await page.evaluate(() => [...document.querySelectorAll('img')].map(i => i.src));
  await page.locator('input[type=file]').first().setInputFiles(path.resolve(IMG));
  log('subiendo', path.basename(IMG));
  let thumb = null;
  for (let i = 0; i < 60 && !thumb; i++) {
    await page.waitForTimeout(2000);
    thumb = await page.evaluate(prev => {
      const imgs = [...document.querySelectorAll('img')].filter(i => { const r = i.getBoundingClientRect(); return r.left < 430 && r.top > 250 && r.width > 50 && !prev.includes(i.src); });
      imgs.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      const r = imgs[0]?.getBoundingClientRect();
      return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
    }, before);
  }
  if (!thumb) throw new Error('No apareció la miniatura de la imagen subida.');
  await page.mouse.click(thumb.x, thumb.y);
  await page.waitForTimeout(4000);

  // 4. Seleccionada la imagen: Editar → Imagen a video.
  const editar = page.locator('button:visible', { hasText: /^Editar$/ });
  const n = await editar.count();
  let clicked = false;
  for (let i = 0; i < n && !clicked; i++) {
    const bb = await editar.nth(i).boundingBox();
    if (bb && bb.y > 60 && bb.y < 130 && bb.x > 450) { await editar.nth(i).click(); clicked = true; }
  }
  if (!clicked) throw new Error('No encontré el botón "Editar" de la imagen.');
  await page.waitForTimeout(3000);
  await page.getByText('Imagen a video', { exact: true }).first().click();
  await page.waitForTimeout(3000);

  // 5. Generar.
  const prevVideos = await page.evaluate(() => [...document.querySelectorAll('video')].map(v => v.currentSrc || v.src));
  if (PROMPT) {
    // Panel viejo: "Personalizar" → campo "Describí el efecto…". Panel 2026-12: el campo "Describí un movimiento (opcional)"
    // ya está a la vista (placeholder "P. ej.: …").
    const pers = page.getByText('Personalizar', { exact: true }).first();
    if (await pers.isVisible().catch(() => false)) { await pers.click(); await page.waitForTimeout(1500); }
    const viejo = page.getByPlaceholder('Describí el efecto de movimiento ideal');
    if (await viejo.isVisible().catch(() => false)) await viejo.fill(PROMPT);
    else {
      // El campo del panel lateral (x < 430): textarea, input o contenteditable
      const nuevo = page.locator('textarea:visible, input[type=text]:visible, [contenteditable="true"]:visible').filter({ has: page.locator(':scope') }).first();
      const enPanel = await page.evaluate(() => [...document.querySelectorAll('textarea, input[type=text], [contenteditable="true"]')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.left < 430 && r.top > 100; }).map(e => `${e.tagName} ph=${e.getAttribute('placeholder') || e.getAttribute('aria-label') || e.getAttribute('data-placeholder') || ''}`));
      log('campos en el panel:', JSON.stringify(enPanel));
      if (await nuevo.count()) await nuevo.fill(PROMPT);
      else { await page.screenshot({ path: 'scripts/debug-canva.png' }); throw new Error('No encontré el campo para describir el movimiento (captura en scripts/debug-canva.png)'); }
    }
    await page.waitForTimeout(800);
  }
  // Si Canva está en pausa por límite, no aparece el video: esperar 5 min y volver a tocar "Generar".
  const ESPERA_MIN = +(process.env.CANVA_ESPERA_MIN || 5), REINTENTOS = +(process.env.CANVA_REINTENTOS || 6);
  let src = null;
  for (let intento = 1; intento <= REINTENTOS && !src; intento++) {
    // En segundo plano la cuenta regresiva de Canva se congela y el botón nunca se habilita (2026-11-06)
    await page.bringToFront();
    const btn = page.locator('button:visible', { hasText: 'Generar video de 5 segundos' }).first();
    if (await btn.isEnabled().catch(() => false)) await btn.click();
    log('generando', PROMPT ? '(personalizado)' : '(inteligente)', intento > 1 ? `— intento ${intento}` : '');
    for (let i = 0; i < 30 && !src; i++) {        // hasta 2,5 min por intento
      await page.waitForTimeout(5000);
      src = await page.evaluate(prev => [...document.querySelectorAll('video')].map(v => v.currentSrc || v.src)
        .find(s => s && s.includes('ingredient-generation') && !prev.includes(s)), prevVideos);
    }
    if (!src && intento < REINTENTOS) {
      const aviso = await page.evaluate(() => (document.body.innerText.match(/[^\n]*(límite|espera|esperá|más tarde|minuto|asignación)[^\n]*/i) || [''])[0].slice(0, 140));
      log(`sin video (${aviso || 'sin aviso'}) — espero ${ESPERA_MIN} min y reintento`);
      await page.waitForTimeout(ESPERA_MIN * 60000);
    }
  }
  if (!src) throw new Error('Canva no devolvió el video después de ' + REINTENTOS + ' intentos.');

  // 6. Descargar (y subir a R2 si se pidió).
  const res = await fetch(src);
  if (!res.ok) throw new Error('Descarga falló: HTTP ' + res.status);
  fs.mkdirSync(path.dirname(path.resolve(OUT)), { recursive: true });
  fs.writeFileSync(OUT, Buffer.from(await res.arrayBuffer()));
  log('video guardado', OUT, (fs.statSync(OUT).size / 1048576).toFixed(1) + ' MB');
  if (R2KEY) { await putFile(OUT, R2KEY, 'video/mp4'); log('subido a R2', R2KEY); }
  await page.waitForTimeout(4000);   // el indicador de Canva tarda unos segundos en actualizarse
  const usoDespues = await leerUso(ctx).catch(() => null);
  const c = await registrar('imagen-a-video', OUT, usoAntes?.usado, usoDespues?.usado);
  if (usoDespues) log(`uso de IA: ${usoDespues.usado}% (este video: ${c === '' ? '?' : c + '%'})`);
} finally {
  await page.close().catch(() => {});
}
process.exit(0);
