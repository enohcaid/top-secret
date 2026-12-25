#!/usr/bin/env node
// Tomas del surf y del jetski de Verano para el video de Navidad (2026-12-25). Chromium headless con swiftshader
// (nunca la GPU) y TIEMPO VIRTUAL: performance.now, Date.now y requestAnimationFrame avanzan 1/30 s por cuadro, así que
// aunque el render por software sea lento la toma queda fluida a 30 fps. Un juego a la vez, el navegador se cierra entre tomas.
// Necesita el sitio servido en http://localhost:8000 (python -m http.server 8000 en la raíz del repo).
//   node scripts/social/piezas/navidad-verano-tomas.mjs <toma> [segundos]    tomas: surf, jetski-costa, jetski-trucos, records
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';
import { ROOT } from '../../lib/env.mjs';

const [toma, segs = '4'] = process.argv.slice(2);
const DIR = path.join(ROOT, 'fuentes/redes/navidad-verano/tomas', toma || '');
const espera = ms => new Promise(r => setTimeout(r, ms));
const log = m => console.log(`${new Date().toLocaleTimeString('es-AR')} [tomas] ${m}`);

const TOMAS = {
  surf: { url: '/verano/surf/?leger&auto', claves: ['tssurf.jugador', 'tssurf.recien'], gt: 'Juan_Martinez4', previa: 9 },
  'jetski-costa': { url: '/verano/jetski/?gl', claves: ['tsjetski.jugador', 'tsjetski.recien'], gt: 'zPibu__', previa: 40 },
  'jetski-trucos': { url: '/verano/jetski/?gl', claves: ['tsjetski.jugador', 'tsjetski.recien'], gt: 'zPibu__', previa: 40, manejar: true },
  // la pizarra real de Verano, pestaña Surf y después Jetski (vertical, como las tomas de verano-tomas.mjs)
  records: { url: '/verano/index.html?playa&dia=3&prueba', claves: ['ts-x', 'ts-y'], gt: '', previa: 20, vertical: true,
    acciones: { 2: async () => { const { abrirCompetencia } = await import('/verano/competencia.js'); abrirCompetencia('surf'); },
      70: () => { const b = [...document.querySelectorAll('.rc-tabs button')].find(x => /jetski/i.test(x.textContent)); b?.click(); } } },
};
const T = TOMAS[toma];
if (!T) { console.error('Uso: <toma> [segundos] · tomas: ' + Object.keys(TOMAS).join(', ')); process.exit(1); }

// Reloj virtual: en modo libre avanza solo (para que cargue el juego); en modo toma, solo con __paso().
const RELOJ = () => {
  let ahora = performance.now(), cbs = [];
  const p0 = performance.now.bind(performance), d0 = Date.now(), base = p0();
  performance.now = () => ahora; Date.now = () => d0 + (ahora - base);
  window.requestAnimationFrame = cb => { cbs.push(cb); return cbs.length; };
  window.cancelAnimationFrame = () => {};
  window.__paso = () => { ahora += 1000 / 30; const l = cbs; cbs = []; for (const cb of l) { try { cb(ahora); } catch (e) { console.error(e); } } };
  window.__libre = true;
  setInterval(() => { if (window.__libre) window.__paso(); }, 33);
};

fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR, { recursive: true });
const b = await chromium.launch({ headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio'] });
try {
  const ctx = await b.newContext(T.vertical ? { viewport: { width: 540, height: 960 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 640, height: 360 }, deviceScaleFactor: 1 });
  if (T.vertical) await ctx.addInitScript(() => { try { localStorage.setItem('ts_anime', '1'); localStorage.setItem('ts_theme', 'anime'); } catch {} });
  await ctx.addInitScript(RELOJ);
  await ctx.addInitScript(([c, r, gt]) => { try { localStorage.setItem(c, gt); sessionStorage.setItem(r, '1'); } catch {} }, T.claves.concat(T.gt));
  const p = await ctx.newPage();
  p.on('pageerror', e => log('ERR ' + e.message));
  await p.route(/verano-records/, r => r.request().method() === 'POST' ? r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"tabla":[]}' }) : r.continue());
  await p.goto('http://localhost:8000' + T.url, { waitUntil: 'load' });
  log(`cargando ${toma} (${T.previa} s)…`);
  await espera(T.previa * 1000);
  if (toma === 'surf') { await p.evaluate(() => document.querySelector('#start')?.click()); log('start'); await espera(6000); }
  // fuera la interfaz del sitio: queda el juego y sus avisos de puntaje
  await p.evaluate(css => { const st = document.createElement('style'); st.textContent = css; document.head.append(st); }, '#ts-barra,#ts-audio,#ts-musica,#ts-saltar,#ts-ayuda,#ts-cambiar,#snd,#tools{display:none!important}');
  log('interfaz oculta');
  if (toma === 'surf') await p.evaluate(() => document.body.classList.add('bare'));
  if (T.vertical) { // la ayuda de la primera vez: cerrarla; y fuera el HUD de Verano
    await p.evaluate(() => { document.querySelector('#dialogo-texto')?.click(); const b = [...document.querySelectorAll('#dialogo-botones button')].find(x => /jugar/i.test(x.textContent)); b?.click();
      const st = document.createElement('style'); st.textContent = '#hud,#volver-sitio{visibility:hidden!important}'; document.head.append(st); });
    await espera(1500);
  }
  await p.evaluate(() => { window.__libre = false; });
  const n = Math.round(+segs * 30);
  const plan = {}; // cuadro → acción (jetski-trucos: acelerar derecho y saltar con trucos)
  if (T.manejar) Object.assign(plan, { 1: ['down', 'ArrowUp'], 20: ['press', 'Space'], 24: ['down', 'ArrowLeft'], 50: ['up', 'ArrowLeft'], 75: ['press', 'Space'], 79: ['down', 'ArrowDown'], 105: ['up', 'ArrowDown'] });
  // captura directa por CDP: page.screenshot espera un requestAnimationFrame propio, que con el reloj virtual no llega
  const cdp = await ctx.newCDPSession(p);
  log('capturando');
  const t0 = Date.now();
  for (let i = 1; i <= n; i++) {
    const a = plan[i]; if (a) await p.keyboard[a[0]](a[1]);
    if (T.acciones?.[i]) { await p.evaluate(T.acciones[i]); for (let k = 0; k < 8; k++) await espera(60); }
    await p.evaluate(() => window.__paso());
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 88, ...(T.vertical ? { clip: { x: 0, y: 0, width: 540, height: 960, scale: 2 } } : {}) });
    fs.writeFileSync(path.join(DIR, String(i).padStart(4, '0') + '.jpg'), Buffer.from(data, 'base64'));
    if (i % 30 === 0) log(`${i}/${n} cuadros (${((Date.now() - t0) / i).toFixed(0)} ms por cuadro)`);
  }
  if (T.manejar) await p.keyboard.up('ArrowUp');
  log('listo: ' + DIR);
} finally { await b.close(); }
