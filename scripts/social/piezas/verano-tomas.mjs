#!/usr/bin/env node
// Tomas reales de Verano en Río para el video de anuncio (2026-12-16). Graba el juego en vertical (540x960 @2x = 1080x1920)
// con el screencast de Chrome (CDP) y deja cada toma como cuadros JPG a 30 fps en fuentes/redes/verano-dia3/tomas/<toma>/.
// Necesita el servidor local: python -m http.server 8137 en propuestas/verano/sitio (usa los ganchos ?prueba).
//   node scripts/social/piezas/verano-tomas.mjs [toma ...]   (sin argumentos: todas)
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';

const BASE = 'http://localhost:8137/index.html';
const DIR = path.join(ROOT, 'fuentes/redes/verano-dia3/tomas');
// el screencast entrega píxeles CSS (ignora deviceScaleFactor): para 1080x1920 reales la ventana es de 1080x1920 CSS
const ESC = +(process.env.ESC || 2);
const espera = ms => new Promise(r => setTimeout(r, ms));
const SIN_HUD = '#hud,#volver-sitio{visibility:hidden!important}';

async function abrir(b, url, { hud = false, horizontal = false } = {}) {
  const ctx = await b.newContext({ viewport: horizontal ? { width: 960 * ESC, height: 540 * ESC } : { width: 540 * ESC, height: 960 * ESC }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await ctx.addInitScript(() => { try { localStorage.setItem('ts_anime', '1'); localStorage.setItem('ts_theme', 'anime'); } catch {} });
  const p = await ctx.newPage();
  // récords reales para leer; nunca anotar nada desde la grabación
  await p.route(/verano-records/, r => r.request().method() === 'POST' ? r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"tabla":[]}' }) : r.continue());
  await p.goto(BASE + url); await espera(3000);
  // la ayuda de la primera vez (sale a los 2,6 s): terminar de escribirla y cerrarla
  try { await p.locator('#dialogo-quien', { hasText: 'Cómo se juega' }).waitFor({ state: 'visible', timeout: 7000 }); await p.click('#dialogo-texto'); await boton(p, '¡A jugar!'); await espera(400); } catch {}
  if (!hud) await p.addStyleTag({ content: SIN_HUD });
  return p;
}
const boton = async (p, txt) => { const x = p.locator('#dialogo-botones button', { hasText: txt }).first(); await x.waitFor({ state: 'visible', timeout: 8000 }); await x.click(); };
const suelto = pr => pr.catch(() => {});

// Graba `seg` segundos mientras corre `accion` y remuestrea a 30 fps.
async function grabar(p, nombre, seg, accion) {
  const out = path.join(DIR, nombre); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const cdp = await p.context().newCDPSession(p); const cuadros = [];
  cdp.on('Page.screencastFrame', async f => { cuadros.push({ t: f.metadata.timestamp, data: f.data }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 80, maxWidth: 1920, maxHeight: 1920, everyNthFrame: 1 });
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
  const fps = cuadros.length / Math.max(.1, cuadros[cuadros.length - 1].t - t0);
  console.log(`${nombre}: ${n} cuadros (llegaron ${cuadros.length}, ~${fps.toFixed(0)} fps)`);
}

// Paneo de cámara suave: yaw de a → b en `seg` segundos
const panear = (p, a, b, seg, x, z) => p.evaluate(([a, b, seg, x, z]) => new Promise(r => {
  const c = window.__prueba?.cam || window.__predio?.cam; const t0 = performance.now(); if (x != null) { c.x = x; c.z = z; } c.pausa = true;
  const f = () => { const k = Math.min(1, (performance.now() - t0) / (seg * 1000)); const e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; c.yaw = a + (b - a) * e; if (k < 1) requestAnimationFrame(f); else r(); }; f();
}), [a, b, seg, x, z]);

const TOMAS = {
  // la playa del día 3: la cámara busca a nicovillalba y a Cocoymona
  async 'playa'(b) {
    const p = await abrir(b, '?playa&dia=3&prueba');
    await grabar(p, 'playa', 6, async () => { await suelto(p.evaluate(() => window.__prueba.D2.intro())); });
    await p.close();
  },
  async 'nico'(b) {
    const p = await abrir(b, '?playa&dia=3&prueba');
    await p.evaluate(() => { window.__prueba.m.p3 = 1; }); suelto(p.evaluate(() => window.__prueba.D2.charlaNico()));
    await grabar(p, 'nico', 4.5, async () => { await espera(2600); await boton(p, 'Somos'); });
    await p.close();
  },
  async 'desborde'(b) {
    const p = await abrir(b, '?playa&dia=3&prueba', { horizontal: true });
    await p.evaluate(() => { window.__prueba.m.p3 = 1; }); suelto(p.evaluate(() => window.__prueba.D2.charlaNico()));
    await boton(p, 'Somos'); await boton(p, 'Jugar'); await espera(600);
    await p.evaluate(() => setInterval(() => {
      const d = window.__db; if (!d) return;
      if (d.fase === 'correr') {
        const cerca = c => d.rivales.some(r => !r.pasado && r.carril === c && r.x - d.X > -40 && r.x - d.X < 190);
        const yaCasi = d.rivales.find(r => !r.pasado && r.carril === d.yo.carril && r.x - d.X > 25 && r.x - d.X < 120);
        if (yaCasi) { const op = [d.yo.carril - 1, d.yo.carril + 1].filter(c => c >= 0 && c <= 2 && !cerca(c)); if (op.length) d.mover(op[0] - d.yo.carril); }
      } else if (d.fase === 'centro' && d.centro.listo && !d.centro.resultado && d.centro.aguja > d.centro.zona[0] + .03 && d.centro.aguja < d.centro.zona[1] - .03) d.tocarCentro();
    }, 30));
    await grabar(p, 'desborde', 7, async () => {});
    await p.close();
  },
  async 'coco'(b) {
    const p = await abrir(b, '?playa&dia=3&prueba');
    await p.evaluate(() => { window.__prueba.m.p3 = 2; }); suelto(p.evaluate(() => window.__prueba.D2.charlaCoco()));
    await grabar(p, 'coco', 4, async () => {});
    await p.close();
  },
  async 'penales'(b) {
    const p = await abrir(b, '?playa&dia=3&prueba');
    await p.evaluate(() => { window.__prueba.m.p3 = 2; }); suelto(p.evaluate(() => window.__prueba.D2.charlaCoco()));
    await boton(p, 'Patear'); await espera(1200);
    await grabar(p, 'penales', 7, async fin => {
      const blancos = [[125, 545], [415, 550], [150, 585]];
      for (let [x, y] of blancos) {
        if (Date.now() > fin - 1500) break;
        x *= ESC; y *= ESC; await p.mouse.move(270 * ESC, 600 * ESC); await p.mouse.move(x, y, { steps: 12 }); await espera(250); await p.mouse.click(x, y);
        await espera(400); await p.mouse.click(x, y); await espera(1700);
      }
    });
    await p.close();
  },
  // el predio de noche: paneo por los objetos nuevos
  async 'predio'(b) {
    const p = await abrir(b, '?predio&dia=3&prueba');
    await grabar(p, 'predio', 6, async () => { await panear(p, -0.9, 0.9, 6, 0, -14); });
    await p.close();
  },
  async 'visitas'(b) {
    const p = await abrir(b, '?predio&dia=3&prueba');
    await p.evaluate(() => { window.__predio.n.libres = true; window.__predio.diez.oculto = false; });
    suelto(p.evaluate(() => window.__predio.charlaDiez()));
    await grabar(p, 'visitas', 3.5, async () => {});
    await p.close();
  },
  async 'siete'(b) {
    const p = await abrir(b, '?predio&dia=3&prueba');
    suelto(p.evaluate(() => window.__predio.charlaSiete()));
    await grabar(p, 'siete', 3.5, async () => {});
    await p.close();
  },
  async 'travesano'(b) {
    const p = await abrir(b, '?predio&dia=3&prueba');
    suelto(p.evaluate(async () => { const { travesano } = await import('./travesano.js'); travesano({ titulo: 'Travesaño · por el récord' }); }));
    await espera(800);
    await p.evaluate(() => { let n = 0; setInterval(() => { const t = window.__tr; if (t && t.fase === 'apuntar' && Math.abs(t.u - 1) < t.banda() * .5 && n++ < 6) t.patear(); }, 8); });
    await grabar(p, 'travesano', 7, async () => {});
    await p.close();
  },
  async 'records'(b) {
    const p = await abrir(b, '?playa&dia=3&prueba');
    suelto(p.evaluate(async () => { const { abrirCompetencia } = await import('./competencia.js'); abrirCompetencia('jueguito'); }));
    await espera(1200);
    await grabar(p, 'records', 6, async () => {
      const tabs = p.locator('.rc-tabs button');
      for (const i of [1, 3]) { await espera(2600); await tabs.nth(i).tap().catch(() => {}); }
    });
    await p.close();
  },
  async 'pistas'(b) {
    const p = await abrir(b, '?playa&dia=3&prueba', { hud: true });
    await grabar(p, 'pistas', 4.5, async () => { await espera(400); await p.tap('#hud-pistas'); await espera(2200); await boton(p, 'Más clara'); });
    await p.close();
  },
};

const pedidas = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(TOMAS);
const b = await chromium.launch();
for (const t of pedidas) { try { await TOMAS[t](b); } catch (e) { console.log('FALLA', t, e.message.split('\n')[0]); } }
await b.close();
