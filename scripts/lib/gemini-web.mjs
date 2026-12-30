// Generación de imágenes por gemini.google.com (Nano Banana) en el Chrome con CDP (sesión de Google de Juan).
// Alternativa cuando ChatGPT se queda sin cupo de imágenes (2026-12-15). Gemini no da fondo transparente:
// se pide fondo magenta liso y se recorta con quitarMagenta().
import sharp from 'sharp';

export const FONDO_MAGENTA = 'FONDO: color MAGENTA puro liso (#FF00FF) en toda la imagen, sin degradé, sin sombras en el piso, sin piso ni escenario. Ningún elemento del jugador puede ser magenta ni rosa fuerte.';

// Un pedido en un chat nuevo de Gemini; devuelve el Buffer de la imagen generada (~832x1248).
// DESACTIVADO 2026-12-18: Google marcó la cuenta fctopsecret@gmail.com por "eludir las protecciones contra el abuso"
// (uso automatizado de la app web + cambio de cuenta al llegar al límite). No reactivar: si hace falta Gemini, usar la
// API oficial con clave. quitarMagenta/encuadrarRender siguen sirviendo (son locales).
// Excepción: solo cuando Juan lo pide en el momento (2026-12-28, hojas de Verano), con GEMINI_WEB_OK=1, de a una, con la cuenta abierta y SIN cambiar de cuenta al llegar al límite.
export async function generarConGeminiWeb(...a) {
  if (process.env.GEMINI_WEB_OK === '1') return _generarConGeminiWebViejo(...a);
  throw new Error('Gemini web automatizado está desactivado (cuenta marcada por Google 2026-12-18). Usar ChatGPT o la API oficial de Gemini.');
}

async function _generarConGeminiWebViejo(page, adjuntos, texto, { log = console.log, url = 'https://gemini.google.com/app?hl=es-419' } = {}) {
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  const ed = page.locator('div.ql-editor[contenteditable="true"]').first();
  await ed.waitFor({ timeout: 60000 });
  if (adjuntos.length) {
    await page.click('button[aria-label="Cargas y herramientas"]');
    await page.waitForTimeout(800);
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }),
      page.locator('gem-menu-item', { hasText: 'Subir archivos' }).first().click()]);
    await fc.setFiles(adjuntos);
    await page.keyboard.press('Escape').catch(() => {});
    await page.waitForFunction(n => document.querySelectorAll('img[src^="blob:"], uploader-file-preview img, .file-preview img').length >= n, adjuntos.length, { timeout: 60000 })
      .catch(() => log('  (no confirmé las miniaturas de los adjuntos)'));
    await page.waitForTimeout(2500);
  }
  await ed.click();
  await page.evaluate(t => { const e = document.querySelector('div.ql-editor[contenteditable="true"]'); e.focus(); document.execCommand('insertText', false, t); }, 'Creá una imagen. ' + texto);
  await page.waitForTimeout(800);
  const antes = await page.evaluate(() => [...document.querySelectorAll('img')].map(i => i.src));
  await page.keyboard.press('Enter');
  let src = null; const t0 = Date.now();
  while (!src && Date.now() - t0 < 6 * 60 * 1000) {
    await page.waitForTimeout(3000);
    src = await page.evaluate(antes => {
      const c = [...document.querySelectorAll('model-response img, .model-response img, generated-image img, single-image img')]
        .filter(i => !antes.includes(i.src) && i.complete && i.naturalWidth >= 400);
      return c.length ? c[c.length - 1].src : null;
    }, antes);
    if (!src) {
      const txt = await page.evaluate(() => { const r = [...document.querySelectorAll('model-response')].pop(); return r ? r.innerText.trim() : ''; });
      const listo = await page.evaluate(() => !document.querySelector('button[aria-label*="Detener"], button[aria-label*="Stop"]'));
      if (txt && listo && Date.now() - t0 > 40000 && !(await page.evaluate(() => document.querySelectorAll('model-response img').length)))
        throw new Error('Gemini respondió sin imagen: ' + txt.slice(0, 200).replace(/\s+/g, ' '));
    }
  }
  if (!src) throw new Error('no apareció la imagen en 6 min');
  // La imagen es un blob: se dibuja en un canvas de la misma página (el fetch del blob falla).
  let b64 = await page.evaluate(s => { const i = [...document.querySelectorAll('model-response img')].filter(x => x.src === s).pop(); if (!i) return null; const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); try { return c.toDataURL('image/png').split(',')[1]; } catch { return null; } }, src).catch(() => null);
  if (b64) return Buffer.from(b64, 'base64');
  if (!src.startsWith('blob:')) { const r = await page.context().request.get(src).catch(() => null); if (r?.ok()) return r.body(); }
  return page.locator(`img[src="${src}"]`).last().screenshot();
}

// Para personajes con pelo o ropa magenta (RS32-DaniStone): es fondo SOLO el #FF00FF casi exacto; el pelo no se toca.
export async function quitarMagentaPuro(entrada) {
  const { data, info } = await sharp(entrada).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, N = W * H, M = [255, 0, 255], out = Buffer.alloc(N * 4), d = new Float32Array(N);
  for (let k = 0; k < N; k++) d[k] = Math.hypot(data[k * 3] - 255, data[k * 3 + 1], data[k * 3 + 2] - 255);
  const cerca = k => { const x = k % W, y = (k - x) / W; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (x + i >= 0 && x + i < W && y + j >= 0 && y + j < H && d[k + j * W + i] < 50) return true; return false; };
  for (let k = 0; k < N; k++) {
    const a = d[k] < 50 ? 0 : d[k] < 200 && cerca(k) ? (d[k] - 50) / 150 : 1;
    for (let c = 0; c < 3; c++) out[k * 4 + c] = a ? Math.max(0, Math.min(255, Math.round((data[k * 3 + c] - (1 - a) * M[c]) / a))) : 0;
    out[k * 4 + 3] = Math.round(a * 255);
  }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
}

// Fondo magenta → transparente, con el borde sin tinte y recortado al contenido.
// Solo es fondo el magenta CONECTADO al borde de la imagen (flood fill) o el magenta casi puro: así no se borran ni
// se apagan los colores rosas propios del jugador (p. ej. los guantes de gualichoo).
export async function quitarMagenta(entrada, { recortar = true } = {}) {
  const { data, info } = await sharp(entrada).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, N = W * H;
  const mag = new Int16Array(N);
  for (let k = 0; k < N; k++) mag[k] = Math.min(data[k * 3], data[k * 3 + 2]) - data[k * 3 + 1];  // cuánto más altos son R y B que G
  const fondo = new Uint8Array(N), pila = [];
  const sembrar = k => { if (!fondo[k] && mag[k] > 15) { fondo[k] = 1; pila.push(k); } };
  for (let x = 0; x < W; x++) { sembrar(x); sembrar((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { sembrar(y * W); sembrar(y * W + W - 1); }
  for (let k = 0; k < N; k++) if (mag[k] > 150) sembrar(k);  // huecos encerrados (entre brazo y cuerpo): semilla en el magenta puro
  while (pila.length) { const k = pila.pop(), x = k % W; if (x > 0) sembrar(k - 1); if (x < W - 1) sembrar(k + 1); if (k >= W) sembrar(k - W); if (k < N - W) sembrar(k + W); }
  // distancia (hasta 4 px) al fondo, para limpiar el tinte del borde
  const dist = new Uint8Array(N).fill(255);
  for (let k = 0; k < N; k++) if (fondo[k]) dist[k] = 0;
  for (let p = 1; p <= 4; p++) for (let k = 0; k < N; k++) {
    if (dist[k] !== 255) continue; const x = k % W;
    if ((x > 0 && dist[k - 1] === p - 1) || (x < W - 1 && dist[k + 1] === p - 1) || (k >= W && dist[k - W] === p - 1) || (k < N - W && dist[k + W] === p - 1)) dist[k] = p;
  }
  const out = Buffer.alloc(N * 4);
  for (let k = 0; k < N; k++) {
    const r = data[k * 3], g = data[k * 3 + 1], b = data[k * 3 + 2], m = mag[k], d = dist[k], j = k * 4;
    let rr = r, bb = b, a = 255;
    if (d <= 4 && m <= 0 && r - g > 30 && Math.abs(b - g) < 18) { rr = Math.round(g + (r - g) * .35); bb = Math.round(g * .9); }  // rosado apagado del borde con B apenas bajo G
    if (d <= 4 && m > 0) {
      rr = r - m; bb = b - m;  // despill: el menor de R y B baja hasta G
      if (rr > g && rr - g < 60) { rr = Math.round(g + (rr - g) * .35); bb = Math.round(g * .9); }  // sin resto rosado
    }
    if (d === 0) a = m > 110 ? 0 : m < 25 ? 255 : Math.round(255 * (110 - m) / 85);
    else if (d === 1 && m > 0) a = 150;
    out[j] = rr; out[j + 1] = g; out[j + 2] = bb; out[j + 3] = a;
  }
  const img = sharp(out, { raw: { width: W, height: H, channels: 4 } });
  return (recortar ? img.trim({ threshold: 1 }) : img).png().toBuffer();
}

// Encuadre igual al de los renders de ChatGPT: lienzo 1024x1536 transparente, figura de ~1460 px de alto centrada.
export async function encuadrarRender(png, { W = 1024, H = 1536, alto = 1460 } = {}) {
  const fig = await sharp(png).resize({ height: alto, kernel: 'lanczos3' }).toBuffer({ resolveWithObject: true });
  const ancho = Math.min(fig.info.width, W);
  const img = fig.info.width > W ? await sharp(fig.data).resize({ width: W }).toBuffer() : fig.data;
  return sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: img, left: Math.round((W - ancho) / 2), top: Math.round((H - alto) / 2) }]).png().toBuffer();
}
