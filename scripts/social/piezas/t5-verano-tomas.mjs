#!/usr/bin/env node
// Tomas del tráiler "Temporada 5 · Verano en Río" (2026-12-16): el juego entero (no las novedades), sin cameos ni easter
// eggs a la vista. Graba con el screencast de Chrome (CDP) y deja cada toma en cuadros JPG a 30 fps:
//   fuentes/redes/t5-verano/tomas-<v|h>/<toma>/0001.jpg   (v = vertical 810x1440, h = horizontal 1440x810)
// Necesita el servidor local: python -m http.server 8137 en propuestas/verano/sitio (usa los ganchos ?prueba).
//   node scripts/social/piezas/t5-verano-tomas.mjs <v|h> [toma ...]
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';

const ORI = process.argv[2] === 'h' ? 'h' : 'v';
const VW = ORI === 'h' ? 1440 : 810, VH = ORI === 'h' ? 810 : 1440;   // el screencast entrega píxeles CSS
const BASE = 'http://localhost:8137/index.html';
const DIR = path.join(ROOT, 'fuentes/redes/t5-verano', 'tomas-' + ORI);
const espera = ms => new Promise(r => setTimeout(r, ms));
const SIN_HUD = '#hud,#volver-sitio{visibility:hidden!important}';

async function abrir(b, url, { hud = false } = {}) {
  const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1, isMobile: ORI === 'v', hasTouch: true });
  await ctx.addInitScript(() => { try { localStorage.setItem('ts_anime', '1'); localStorage.setItem('ts_theme', 'anime'); } catch {} });
  const p = await ctx.newPage();
  await p.route(/verano-records/, r => r.request().method() === 'POST' ? r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"tabla":[]}' }) : r.continue());
  await p.goto(BASE + url); await espera(2500);
  if (url.includes('playa')) {   // la ayuda de la primera vez: terminar de escribirla y cerrarla
    try { await p.locator('#dialogo-quien', { hasText: 'Cómo se juega' }).waitFor({ state: 'visible', timeout: 7000 }); await p.click('#dialogo-texto'); await boton(p, '¡A jugar!'); await espera(400); } catch {}
  }
  // sin cameos a la vista en el predio
  await p.evaluate(() => { const q = window.__predio; if (q) { q.siete.oculto = true; q.diez.oculto = true; } }).catch(() => {});
  if (!hud) await p.addStyleTag({ content: SIN_HUD });
  return p;
}
const boton = async (p, txt) => { const x = p.locator('#dialogo-botones button', { hasText: txt }).first(); await x.waitFor({ state: 'visible', timeout: 8000 }); await x.click(); };
const suelto = pr => pr.catch(() => {});
const juego = (p, codigo) => suelto(p.evaluate(codigo));

async function grabar(p, nombre, seg, accion = async () => {}) {
  const out = path.join(DIR, nombre); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const cdp = await p.context().newCDPSession(p); const cuadros = [];
  cdp.on('Page.screencastFrame', async f => { cuadros.push({ t: f.metadata.timestamp, data: f.data }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 82, maxWidth: 1920, maxHeight: 1920, everyNthFrame: 1 });
  const fin = Date.now() + seg * 1000;
  await Promise.race([accion(fin), espera(seg * 1000 + 15000)]);
  while (Date.now() < fin) await espera(50);
  await cdp.send('Page.stopScreencast');
  if (!cuadros.length) throw new Error('sin cuadros: ' + nombre);
  const t0 = cuadros[0].t, n = Math.round(seg * 30); let j = 0;
  for (let i = 0; i < n; i++) {
    const t = t0 + i / 30; while (j + 1 < cuadros.length && cuadros[j + 1].t <= t) j++;
    fs.writeFileSync(path.join(out, String(i + 1).padStart(4, '0') + '.jpg'), Buffer.from(cuadros[j].data, 'base64'));
  }
  console.log(`${ORI}/${nombre}: ${n} cuadros (~${(cuadros.length / Math.max(.1, cuadros.at(-1).t - t0)).toFixed(0)} fps)`);
}

// Cámara: de (x0,z0,yaw0) a (x1,z1,yaw1) en seg segundos, con aceleración suave
const camara = (p, a, b, seg) => p.evaluate(([a, b, seg]) => new Promise(r => {
  const c = (window.__prueba || window.__predio).cam; c.pausa = true; const t0 = performance.now();
  const f = () => { const k = Math.min(1, (performance.now() - t0) / (seg * 1000)), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
    c.x = a[0] + (b[0] - a[0]) * e; c.z = a[1] + (b[1] - a[1]) * e; c.yaw = a[2] + (b[2] - a[2]) * e; if (k < 1) requestAnimationFrame(f); else r(); }; f();
}), [a, b, seg]);

// Tiros (penal / libre): apuntar a un blanco (fracción del arco) y parar la barra en el dorado
async function patear(p, fin, blancos, demora) {
  for (const [fx, fy] of blancos) {
    if (Date.now() > fin - 1600) break;
    const x = fx * VW, y = fy * VH;
    await p.mouse.move(VW / 2, VH * .7); await p.mouse.move(x, y, { steps: 12 }); await espera(200); await p.mouse.click(x, y);
    await espera(demora); await p.mouse.click(x, y); await espera(1750);
  }
}

// La web real (topsecret.ar) normal o con la skin animé que desbloquea terminar el viaje. Mismo recorrido en las dos para
// que el corte de una a otra se vea como una transformación.
async function web(b, nombre, pagina, anime, seg, y) {
  const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1, isMobile: ORI === 'v', hasTouch: ORI === 'v' });
  await ctx.addInitScript(a => { try { if (a) { localStorage.setItem('ts_anime', '1'); localStorage.setItem('ts_theme', 'anime'); } else { localStorage.removeItem('ts_anime'); localStorage.setItem('ts_theme', 'dark'); } } catch {} }, anime);
  const p = await ctx.newPage();
  await p.goto('https://topsecret.ar/' + pagina, { waitUntil: 'networkidle' }).catch(() => {}); await espera(3000);
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });   // que carguen las imágenes diferidas
  // quieta (el screencast de una página que se desplaza sale a 8-11 fps): el movimiento lo pone la cámara del tráiler
  await p.evaluate(y => scrollTo(0, y), y); await espera(1500);
  await grabar(p, nombre, seg);
  await ctx.close();
}

const TOMAS = {
  web: b => web(b, 'web', 'plantilla.html', false, 4, ORI === 'v' ? 230 : 120),
  webanime: b => web(b, 'webanime', 'plantilla.html', true, 4, ORI === 'v' ? 230 : 120),
  webanime2: b => web(b, 'webanime2', 'plantilla.html', true, 4, ORI === 'v' ? 1250 : 560),
  async intro(b) {
    const ctx = await b.newContext({ viewport: { width: VW, height: VH }, isMobile: ORI === 'v', hasTouch: true });
    const p = await ctx.newPage(); await p.goto(BASE); await espera(2500);
    // el cartel de ayuda de la cabina en vertical es largo y queda cortado por el encuadre del tráiler
    await p.addStyleTag({ content: SIN_HUD + (ORI === 'v' ? '#cartel{visibility:hidden!important}' : '') });
    await grabar(p, 'intro', 12, async () => {
      await espera(2000); await p.locator('.intro button').first().click().catch(() => {});
      await espera(5200);   // después del cartel, recorrer la cabina arrastrando
      await p.mouse.move(VW * .8, VH * .55); await p.mouse.down(); await p.mouse.move(VW * .15, VH * .55, { steps: 90 }); await p.mouse.up();
    });
    await ctx.close();
  },
  async playa(b) {
    const p = await abrir(b, '?playa&dia=1&prueba');
    await grabar(p, 'playa', 7, () => camara(p, [0, 0, -1.4], [0, 0, 0.6], 7));
    await p.context().close();
  },
  async orilla(b) {
    const p = await abrir(b, '?playa&dia=1&prueba');
    await grabar(p, 'orilla', 6, () => camara(p, [-3, -4, 0.35], [2, 6, -0.25], 6));
    await p.context().close();
  },
  async predio(b) {
    const p = await abrir(b, '?predio&dia=1&prueba');
    await grabar(p, 'predio', 7, () => camara(p, [0, -16, -1.1], [0, -12, 1.0], 7));
    await p.context().close();
  },
  async jueguito(b) {
    const p = await abrir(b, '?playa&dia=1&prueba&jugador=gualichoo');
    juego(p, async () => { const { jueguito } = await import('./jueguito.js'); jueguito({ titulo: 'Jueguito', meta: Infinity }); });
    await espera(700);
    await p.evaluate(() => setInterval(() => {
      const j = window.__jg; if (!j || !j.vivo) return; const r = j.cv.getBoundingClientRect();
      if ((j.b.vy >= 0 && j.b.y > j.H * .62) || j.b.vy === 0) j.cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + j.b.x + (Math.random() - .5) * 10, clientY: r.top + j.b.y + 8, bubbles: true }));
    }, 40));
    await grabar(p, 'jueguito', 6);
    await p.context().close();
  },
  async futvoley(b) {
    const p = await abrir(b, '?playa&dia=1&prueba');
    juego(p, async () => { const { futvoley } = await import('./futvoley.js'); futvoley(); });
    await espera(900);
    // elegir compañero si lo pide
    const bt = p.locator('#dialogo-botones button').first(); if (await bt.isVisible().catch(() => false)) await bt.click();
    await grabar(p, 'futvoley', 6, async fin => { while (Date.now() < fin) { await p.keyboard.press(['ArrowLeft', 'ArrowRight', 'ArrowUp', ' '][Math.random() * 4 | 0]); await espera(180); } });
    await p.context().close();
  },
  async guardavidas(b) {
    const p = await abrir(b, '?playa&dia=1&prueba');
    juego(p, async () => { const { guardavidas } = await import('./guardavidas.js'); guardavidas({ meta: Infinity }); });
    await espera(700);
    await p.evaluate(() => setInterval(() => {
      const g = window.__gv; if (!g) return; const r = g.cv.getBoundingClientRect(), d = g.DPR();
      const n = g.nadadores.find(n => n.t > n.aire * .3); if (n) g.cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + n.x / d, clientY: r.top + n.y / d, bubbles: true }));
    }, 120));
    await grabar(p, 'guardavidas', 6);
    await p.context().close();
  },
  async desborde(b) {
    const p = await abrir(b, '?playa&dia=1&prueba&jugador=BlackPanther-CG');
    juego(p, async () => { const { desborde } = await import('./desborde.js'); desborde({ titulo: 'Desborde', meta: Infinity }); });
    await espera(700);
    await p.evaluate(() => setInterval(() => {
      const d = window.__db; if (!d) return;
      if (d.fase === 'correr') {
        const cerca = c => d.rivales.some(r => !r.pasado && r.carril === c && r.x - d.X > -40 && r.x - d.X < 190);
        const ya = d.rivales.find(r => !r.pasado && r.carril === d.yo.carril && r.x - d.X > 25 && r.x - d.X < 120);
        if (ya) { const op = [d.yo.carril - 1, d.yo.carril + 1].filter(c => c >= 0 && c <= 2 && !cerca(c)); if (op.length) d.mover(op[0] - d.yo.carril); }
      } else if (d.fase === 'centro' && d.centro.listo && !d.centro.resultado && d.centro.aguja > d.centro.zona[0] + .03 && d.centro.aguja < d.centro.zona[1] - .03) d.tocarCentro();
    }, 30));
    await grabar(p, 'desborde', 7);
    await p.context().close();
  },
  async penales(b) {
    const p = await abrir(b, '?playa&dia=1&prueba&jugador=fedeavv9');
    juego(p, () => window.__prueba.penales({ meta: 3 }));
    await espera(2300);
    await grabar(p, 'penales', 7, fin => patear(p, fin, ORI === 'v' ? [[.24, .57], [.76, .58], [.3, .6]] : [[.36, .55], [.64, .56], [.4, .6]], 470));
    await p.context().close();
  },
  async libre(b) {
    const p = await abrir(b, '?predio&dia=1&prueba&jugador=Daniel%20Osvaldo9');
    juego(p, () => window.__predio.libres());
    await espera(2300);
    await grabar(p, 'libre', 7, fin => patear(p, fin, ORI === 'v' ? [[.27, .42], [.72, .41]] : [[.39, .4], [.61, .4]], 470));
    await p.context().close();
  },
  async travesano(b) {
    const p = await abrir(b, '?predio&dia=1&prueba&jugador=rivarola90');
    juego(p, async () => { const { travesano } = await import('./travesano.js'); travesano({ titulo: 'Travesaño' }); });
    await espera(800);
    await p.evaluate(() => { let n = 0; setInterval(() => { const t = window.__tr; if (t && t.fase === 'apuntar' && Math.abs(t.u - 1) < t.banda() * .5 && n++ < 6) t.patear(); }, 8); });
    await grabar(p, 'travesano', 6);
    await p.context().close();
  },
  async records(b) {
    const p = await abrir(b, '?playa&dia=1&prueba');
    juego(p, async () => { const { abrirCompetencia } = await import('./competencia.js'); abrirCompetencia('jueguito'); });
    await espera(1500);
    await grabar(p, 'records', 6, async () => { const tabs = p.locator('.rc-tabs button'); for (const i of [3, 1]) { await espera(2600); await tabs.nth(i).click().catch(() => {}); } });
    await p.context().close();
  },
  async cavar(b) {
    const p = await abrir(b, '?playa&dia=1&prueba');
    await p.evaluate(async () => { const { mirarA } = await import('./mundo.js'); const q = window.__prueba; const o = q.monts[0]; q.cam.x = o.x - 2.2; q.cam.z = o.z - 2.2; await mirarA(o, 10); });
    await grabar(p, 'cavar', 5, async () => { await espera(900); await p.evaluate(() => { const q = window.__prueba; q.cavar(0, q.monts[0]); }).catch(() => {}); });
    await p.context().close();
  },
};

const pedidas = process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(TOMAS);
const b = await chromium.launch();
for (const t of pedidas) { try { await TOMAS[t](b); } catch (e) { console.log('FALLA', t, e.message.split('\n')[0]); } }
await b.close();
