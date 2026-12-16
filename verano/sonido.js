// Sonido inmersivo de Verano en Río (WebAudio, todo sintetizado salvo los temas de Tacet Sin).
// - Un solo AudioContext para todo el juego (los efectos de sonar() y simon.js también pasan por acá).
// - Ambiente por escena, con dirección y distancia: en la playa el mar (más fuerte mirando al agua y cerca de la orilla,
//   apagado de espaldas), viento y gaviotas; en el predio de noche grillos, el zumbido de las torres y la ciudad lejos.
// - Las olas suenan cuando rompen en el dibujo (mundo.js avisa con mar.alRomper): lo que se ve y lo que se oye van juntos.
// - Pasos en la arena o el pasto cuando la cámara camina.
// - Tacet Sin: el parlante de la playa y la consola del predio pasan temas de The Shorts (catálogo de R2), ubicados en
//   el lugar del parlante: se oyen más fuerte al acercarse, desde el lado donde está, y bajan el ambiente.
// El sonido arranca recién con un toque (regla de los navegadores) y la preferencia queda guardada.
import { cam, ORILLA, alCuadro, mar } from './mundo.js';

const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media';
const PREF = 'verano-sonido', RECIENTES = 'verano-temas';
export const YOUTUBE = 'https://www.youtube.com/@tacetsin/videos'; // su canal (nunca /music: no se publica)
let ac = null, master, ambBus, musBus, efxBus, ruido = null, activo = false, escenaAct = null, capas = [];
let tema = null, catalogo = null, alCambiarTema = null;

export function preferencia() { try { const v = localStorage.getItem(PREF); return v == null ? true : v === '1'; } catch { return true; } }
export function audio() {
  if (ac) return ac;
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
  ambBus = ac.createGain(); ambBus.connect(master);
  musBus = ac.createGain(); musBus.connect(master);
  efxBus = ac.createGain(); efxBus.gain.value = .9; efxBus.connect(master);
  // ruido rosado (4 s, en bucle) que alimenta mar, viento y pasos
  const n = ac.sampleRate * 4, b = ac.createBuffer(2, n, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch); let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      b0 = .99886 * b0 + w * .0555179; b1 = .99332 * b1 + w * .0750759; b2 = .969 * b2 + w * .153852; b3 = .8665 * b3 + w * .3104856;
      b4 = .55 * b4 + w * .5329522; b5 = -.7616 * b5 - w * .016898; d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * .5362) * .11; b6 = w * .115926;
    }
  }
  ruido = b;
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else if (activo) ac.resume(); });
  return ac;
}
export const efectos = () => (audio(), efxBus);

// Encender / apagar todo (botón Sonido). Se llama desde un toque, así el navegador deja arrancar el audio.
export function activar(on) {
  activo = on; try { localStorage.setItem(PREF, on ? '1' : '0'); } catch {}
  audio(); if (on) ac.resume();
  master.gain.cancelScheduledValues(ac.currentTime);
  master.gain.setTargetAtTime(on ? 1 : 0, ac.currentTime, .25);
  if (!on && tema) tema.el.pause(); else if (on && tema) tema.el.play().catch(() => {});
}
export const estaActivo = () => activo;

// ── Utilidades espaciales: forward = (sin yaw, cos yaw), derecha = (cos yaw, -sin yaw) (igual que proyectar()) ──
function rel(x, z) {
  const dx = x - cam.x, dz = z - cam.z, d = Math.hypot(dx, dz) || .001, s = Math.sin(cam.yaw), co = Math.cos(cam.yaw);
  return { d, pan: Math.max(-1, Math.min(1, (dx * co - dz * s) / d)), frente: (dx * s + dz * co) / d };
}
const fuente = (loop = true) => { const s = ac.createBufferSource(); s.buffer = ruido; s.loop = loop; s.loopStart = Math.random() * 2; return s; };
const suave = (p, v, k = .15) => p.setTargetAtTime(v, ac.currentTime, k);

// ── Escenas de ambiente ──
export function escena(tipo) {
  audio();
  if (tipo === escenaAct) return;
  for (const c of capas) { suave(c.g.gain, 0, .6); setTimeout(() => c.parar(), 2500); }
  capas = []; escenaAct = tipo; pararTema();
  if (tipo === 'playa') capas = [capaMar(), capaViento(.05), capaGaviotas()];
  if (tipo === 'predio') capas = [capaGrillos(), capaZumbido(), capaCiudad(), capaViento(.025)];
  if (tipo === 'avion') capas = [capaAvion()];
}
// Cabina del avión: rumor grave de las turbinas y el aire acondicionado.
function capaAvion() {
  const g = ac.createGain(); g.gain.value = 0; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320;
  const s = fuente(), o = ac.createOscillator(), go = ac.createGain(); o.type = 'sine'; o.frequency.value = 118; go.gain.value = .05;
  s.connect(lp).connect(g); o.connect(go).connect(g); g.connect(ambBus); s.start(); o.start(); suave(g.gain, .3, 1.5);
  return { g, parar: () => { s.stop(); o.stop(); } };
}
// Mar: rumor grave + espuma, más fuerte mirando al agua y cerca de la orilla; se "respira" con las olas.
function capaMar() {
  const g = ac.createGain(); g.gain.value = 0;
  const pan = ac.createStereoPanner(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
  const s1 = fuente(), s2 = fuente(), hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2400;
  const g2 = ac.createGain(); g2.gain.value = .09;
  s1.connect(lp); s2.connect(hp).connect(g2); lp.connect(g); g2.connect(g); g.connect(pan).connect(ambBus);
  s1.start(); s2.start();
  const upd = () => {
    const cerca = 1 / (1 + Math.max(0, ORILLA - cam.z) / 10), r = rel(cam.x, ORILLA + 6);
    const resp = .75 + .25 * Math.sin(mar.fase * Math.PI * 2);          // sube cuando la ola llega
    suave(g.gain, .13 * cerca * resp * (.55 + .45 * Math.max(0, r.frente)), .3);
    suave(lp.frequency, 380 + 900 * cerca * (.5 + .5 * Math.max(0, r.frente)), .3);
    suave(pan.pan, r.pan * .7, .2);
  };
  alCuadro.push(upd);
  const rompe = (fuerza = 1) => ola(fuerza);
  mar.alRomper.push(rompe);
  return { g, parar: () => { s1.stop(); s2.stop(); quitarDe(alCuadro, upd); quitarDe(mar.alRomper, rompe); } };
}
// Una ola que rompe: golpe grave + espuma que se va apagando.
function ola(fuerza) {
  if (!activo) return;
  const r = rel(cam.x, ORILLA + 1), cerca = 1 / (1 + Math.max(0, ORILLA - cam.z) / 8), z = ac.currentTime;
  const s = fuente(false), bp = ac.createBiquadFilter(), g = ac.createGain(), pan = ac.createStereoPanner();
  bp.type = 'lowpass'; bp.frequency.setValueAtTime(1800, z); bp.frequency.exponentialRampToValueAtTime(260, z + 2.6);
  const v = .17 * fuerza * cerca * (.5 + .5 * Math.max(0, r.frente));
  g.gain.setValueAtTime(.0001, z); g.gain.exponentialRampToValueAtTime(v, z + .22); g.gain.exponentialRampToValueAtTime(.0001, z + 3.2);
  pan.pan.value = r.pan * .6 + (Math.random() - .5) * .3;
  s.connect(bp).connect(g).connect(pan).connect(ambBus); s.start(z, Math.random() * 3); s.stop(z + 3.4);
}
function capaViento(vol) {
  const g = ac.createGain(); g.gain.value = 0; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = .6;
  const s = fuente(); s.connect(bp).connect(g).connect(ambBus); s.start();
  let k = 0; const upd = (t) => { if (++k % 6) return; const r = .5 + .5 * Math.sin(t * .23) * Math.sin(t * .71 + 1); suave(g.gain, vol * (.4 + .9 * r), .8); suave(bp.frequency, 380 + 420 * r, .8); };
  alCuadro.push(upd);
  return { g, parar: () => { s.stop(); quitarDe(alCuadro, upd); } };
}
// Gaviotas: cada tanto una, desde algún lugar sobre el mar.
function capaGaviotas() {
  const g = ac.createGain(); g.gain.value = 1; g.connect(ambBus);
  let vivo = true; const otra = () => { if (!vivo) return; gaviota(cam.x + (Math.random() - .5) * 50, ORILLA + 6 + Math.random() * 25, g); setTimeout(otra, 5000 + Math.random() * 11000); };
  setTimeout(otra, 2500);
  return { g, parar: () => { vivo = false; } };
}
export function gaviota(x, z, destino = null) {
  if (!activo) return; audio();
  const r = rel(x, z), vol = .09 / (1 + r.d / 25), n = 2 + (Math.random() * 3 | 0);
  for (let i = 0; i < n; i++) {
    const z0 = ac.currentTime + i * (.32 + Math.random() * .1), o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), pan = ac.createStereoPanner();
    o.type = 'sawtooth'; const base = 1500 + Math.random() * 300;
    o.frequency.setValueAtTime(base * .75, z0); o.frequency.linearRampToValueAtTime(base * 1.25, z0 + .06); o.frequency.exponentialRampToValueAtTime(base * .62, z0 + .26);
    f.type = 'bandpass'; f.frequency.value = 2300; f.Q.value = 3;
    g.gain.setValueAtTime(.0001, z0); g.gain.exponentialRampToValueAtTime(vol, z0 + .03); g.gain.exponentialRampToValueAtTime(.0001, z0 + .27);
    pan.pan.value = r.pan;
    o.connect(f).connect(g).connect(pan).connect(destino || efxBus); o.start(z0); o.stop(z0 + .3);
  }
}
// Predio de noche: grillos a los costados, zumbido de las torres de luz, la ciudad de fondo.
function capaGrillos() {
  const g = ac.createGain(); g.gain.value = 0; g.connect(ambBus); suave(g.gain, 1, 1);
  let vivo = true;
  const grillo = (lado) => {
    if (!vivo) return;
    if (activo) {
      const z0 = ac.currentTime, o = ac.createOscillator(), a = ac.createGain(), pan = ac.createStereoPanner(); o.frequency.value = 4300 + lado * 250 + Math.random() * 120;
      pan.pan.value = lado * .8; a.gain.value = 0;
      for (let i = 0; i < 3; i++) { const t = z0 + i * .055; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.022, t + .012); a.gain.linearRampToValueAtTime(0, t + .04); }
      o.connect(a).connect(pan).connect(g); o.start(z0); o.stop(z0 + .2);
    }
    setTimeout(() => grillo(lado), 650 + Math.random() * 900);
  };
  grillo(-1); setTimeout(() => grillo(1), 400);
  return { g, parar: () => { vivo = false; } };
}
function capaZumbido() {
  const g = ac.createGain(); g.gain.value = 0; const o = ac.createOscillator(), o2 = ac.createOscillator(), lp = ac.createBiquadFilter();
  o.type = 'sawtooth'; o.frequency.value = 100; o2.type = 'sine'; o2.frequency.value = 50; lp.type = 'lowpass'; lp.frequency.value = 420;
  o.connect(lp); o2.connect(lp); lp.connect(g).connect(ambBus); o.start(); o2.start(); suave(g.gain, .012, 1.5);
  return { g, parar: () => { o.stop(); o2.stop(); } };
}
function capaCiudad() {
  const g = ac.createGain(); g.gain.value = 0; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220;
  const s = fuente(); s.connect(lp).connect(g).connect(ambBus); s.start(); suave(g.gain, .16, 2);
  return { g, parar: () => s.stop() };
}

// ── Pasos ──
let ult = null, acum = 0;
alCuadro.push(() => {
  if (!ult) { ult = { x: cam.x, z: cam.z }; return; }
  const d = Math.hypot(cam.x - ult.x, cam.z - ult.z); ult = { x: cam.x, z: cam.z };
  if (d > 2) return;                       // saltos de cámara (cambio de escena)
  acum += d; if (acum < .78) return; acum = 0;
  paso(escenaAct === 'predio' ? 'pasto' : 'arena');
});
function paso(suelo) {
  if (!activo || !ac) return;
  const z = ac.currentTime, s = fuente(false), f = ac.createBiquadFilter(), g = ac.createGain();
  f.type = suelo === 'arena' ? 'bandpass' : 'highpass'; f.frequency.value = suelo === 'arena' ? 1300 + Math.random() * 500 : 2600; f.Q.value = .9;
  const v = suelo === 'arena' ? .07 : .045;
  g.gain.setValueAtTime(.0001, z); g.gain.exponentialRampToValueAtTime(v, z + .02); g.gain.exponentialRampToValueAtTime(.0001, z + (suelo === 'arena' ? .2 : .12));
  s.connect(f).connect(g).connect(efxBus); s.start(z, Math.random() * 3); s.stop(z + .25);
}

// ── Temas de Tacet Sin (The Shorts) ──
async function temas() {
  if (catalogo) return catalogo;
  const c = await (await fetch(`${MEDIA}/musica/catalogo.json`)).json();
  catalogo = { temas: c.temas.filter(t => t.album === 'the-shorts' && t.voz), albumes: c.albumes || [] };
  return catalogo;
}
function elegir(lista) {
  let rec = []; try { rec = JSON.parse(localStorage.getItem(RECIENTES) || '[]'); } catch {}
  const libres = lista.filter(t => !rec.includes(t.slug)), pool = libres.length ? libres : lista;
  const t = pool[Math.floor(Math.random() * pool.length)];
  try { localStorage.setItem(RECIENTES, JSON.stringify([...rec, t.slug].slice(-10))); } catch {}
  return t;
}
// Pone (o cambia) un tema en la posición del parlante. Devuelve { titulo } o null si no se pudo.
export async function ponerTema(pos, { alCambiar, slug } = {}) {
  audio(); if (alCambiar) alCambiarTema = alCambiar;
  const cat = await temas().catch(() => null); if (!cat?.temas.length) return null;
  const t = (slug && cat.temas.find(x => x.slug === slug)) || elegir(cat.temas);
  if (!tema) {
    const el = new Audio(); el.crossOrigin = 'anonymous'; el.preload = 'auto';
    const src = ac.createMediaElementSource(el), g = ac.createGain(), lp = ac.createBiquadFilter(), pan = ac.createStereoPanner();
    lp.type = 'lowpass'; g.gain.value = 0; src.connect(lp).connect(g).connect(pan).connect(musBus);
    el.addEventListener('ended', () => ponerTema(tema.pos));          // el DJ no para: sigue con otro
    tema = { el, g, lp, pan, pos };
    alCuadro.push(actualizarTema);
  }
  tema.pos = pos; tema.info = t;
  tema.portada = (cat.albumes.find(a => a.id === 'the-shorts' && a.volumen === t.volumen) || {}).portada || null;
  tema.el.src = t.voz; tema.el.currentTime = 0;
  if (activo) await tema.el.play().catch(() => {});
  mostrarTarjeta(t, tema.portada);
  alCambiarTema?.(t);
  return t;
}
export function pararTema() {
  if (!tema) return;
  tema.el.pause(); quitarDe(alCuadro, actualizarTema); tema.g.disconnect(); tema = null; ocultarTarjeta(); suave(ambBus.gain, 1, .8);
}
export const temaSonando = () => tema?.info || null;
function actualizarTema() {
  if (!tema) return;
  const r = rel(tema.pos.x, tema.pos.z), cerca = 1 / (1 + (r.d / 9) ** 2);
  suave(tema.g.gain, .1 + .8 * cerca, .2);
  suave(tema.lp.frequency, 1400 + 16000 * cerca * (.55 + .45 * Math.max(0, r.frente)), .2);
  suave(tema.pan.pan, r.pan * (1 - cerca * .5), .15);
  suave(ambBus.gain, 1 - .5 * cerca, .5);                                   // el ambiente se corre cuando suena el tema
  ubicarTarjeta();
  const e = document.querySelector('#tema-sonando .barra i'); if (e && tema.el.duration) e.style.width = (tema.el.currentTime / tema.el.duration * 100).toFixed(1) + '%';
}
// Tarjeta "Sonando ahora" (misma idea que la de los videos del club): portada, ecualizador, título y Tacet Sin.
function mostrarTarjeta(t, portada) {
  let c = document.querySelector('#tema-sonando');
  if (!c) {
    c = document.createElement('div'); c.id = 'tema-sonando';
    c.innerHTML = '<img alt=""><span class="eq"><i></i><i></i><i></i><i></i></span><span class="txt"><small>SONANDO AHORA</small><b></b><em>Tacet Sin</em></span>'
      + '<span class="acciones"><button type="button" class="pedir">Pedir otro</button><a class="yt" href="' + YOUTUBE + '" target="_blank" rel="noopener">YouTube</a></span><span class="barra"><i></i></span>';
    c.querySelector('.pedir').onclick = async () => { if (!tema) return; const pos = tema.pos, el = await pedirTema(); if (el) ponerTema(pos, { slug: el.slug }); };
    document.querySelector('#escena').appendChild(c);
  }
  c.querySelector('img').src = portada || ''; c.querySelector('img').hidden = !portada;
  c.querySelector('b').textContent = t.titulo; c.hidden = false; ultTop = -1; ubicarTarjeta(); c.classList.remove('entra'); void c.offsetWidth; c.classList.add('entra');
}
// La tarjeta va siempre debajo del HUD (que en pantallas angostas o con misiones largas ocupa dos renglones).
let ultTop = -1;
function ubicarTarjeta() {
  const c = document.querySelector('#tema-sonando'); if (!c || c.hidden) return;
  const h = document.querySelector('#hud'), b = h && !h.hidden && getComputedStyle(h).visibility !== 'hidden' ? h.getBoundingClientRect().bottom : 0;
  const top = Math.round(Math.max(b, 50) + 10); if (top !== ultTop) { ultTop = top; c.style.top = top + 'px'; }
}
function ocultarTarjeta() { const c = document.querySelector('#tema-sonando'); if (c) c.hidden = true; }

function quitarDe(arr, f) { const i = arr.indexOf(f); if (i >= 0) arr.splice(i, 1); }

// ── Cosas que vuelan y flotan (voladores.js): efectos ubicados en el lugar del objeto ──
export function sonidoEn(tipo, x, z) {
  if (!activo) return; audio();
  const r = rel(x, z), z0 = ac.currentTime, pan = ac.createStereoPanner(), sal = ac.createGain();
  pan.pan.value = r.pan; sal.gain.value = 1 / (1 + r.d / 22); sal.connect(pan).connect(efxBus);
  const env = (g, pico, ataque, fin) => { g.gain.setValueAtTime(.0001, z0); g.gain.exponentialRampToValueAtTime(pico, z0 + ataque); g.gain.exponentialRampToValueAtTime(.0001, z0 + fin); };
  const osc = (tipoO, hz, pico, ataque, fin, filtro) => {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = tipoO; o.frequency.value = hz; env(g, pico, ataque, fin);
    (filtro ? o.connect(filtro) : o).connect(g).connect(sal); o.start(z0); o.stop(z0 + fin + .05); return o;
  };
  const soplo = (desde, hasta, q, pico, ataque, fin, tipoF = 'bandpass') => {
    const s = fuente(false), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = tipoF; f.Q.value = q;
    f.frequency.setValueAtTime(desde, z0); f.frequency.exponentialRampToValueAtTime(hasta, z0 + fin); env(g, pico, ataque, fin);
    s.connect(f).connect(g).connect(sal); s.start(z0, Math.random() * 3); s.stop(z0 + fin + .05);
  };
  if (tipo === 'bocina') { // bocina de barco: dos notas graves, larga
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
    for (const hz of [98, 147, 196.5]) osc('sawtooth', hz, .09, .12, 1.7, lp);
  } else if (tipo === 'campana') { // campana de boya: parciales inarmónicos, dos golpes
    for (const [k, d] of [[0, 1], [.55, .7]]) for (const [m, v] of [[1, .12], [2.76, .05], [5.4, .025]]) {
      const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 620 * m; const t = z0 + k;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v * d, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + 2.4 / m ** .3);
      o.connect(g).connect(sal); o.start(t); o.stop(t + 2.6);
    }
  } else if (tipo === 'avioneta') { // motor a hélice que pasa
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    const o = osc('sawtooth', 88, .07, .4, 3.4, lp), lfo = ac.createOscillator(), lg = ac.createGain();
    lfo.frequency.value = 22; lg.gain.value = 9; lfo.connect(lg).connect(o.frequency); lfo.start(z0); lfo.stop(z0 + 3.5);
    o.frequency.setValueAtTime(96, z0); o.frequency.linearRampToValueAtTime(80, z0 + 3.4); // efecto Doppler
    soplo(800, 500, .7, .05, .4, 3.4);
  } else if (tipo === 'chapuzon') { // algo que cae al agua
    soplo(2600, 300, .8, .35, .01, .7, 'lowpass');
    const o = osc('sine', 520, .06, .005, .18); o.frequency.exponentialRampToValueAtTime(140, z0 + .18);
  } else if (tipo === 'aleteo') { // aleteo de gaviota que se espanta
    for (let i = 0; i < 5; i++) { const s = fuente(false), f = ac.createBiquadFilter(), g = ac.createGain(), t = z0 + i * .11;
      f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 1.2; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .09);
      s.connect(f).connect(g).connect(sal); s.start(t, Math.random() * 3); s.stop(t + .1); }
  } else if (tipo === 'barrilete') { // tela del barrilete con el viento
    soplo(300, 1400, 2, .14, .25, .9);
  } else if (tipo === 'vidrio') { // botella que choca
    for (const [k, hz] of [[0, 2350], [.09, 3100]]) { const o = ac.createOscillator(), g = ac.createGain(), t = z0 + k; o.frequency.value = hz;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.07, t + .003); g.gain.exponentialRampToValueAtTime(.0001, t + .5); o.connect(g).connect(sal); o.start(t); o.stop(t + .55); }
  }
}

// ── Pedirle un tema a Tacet Sin: lista con todos los temas (con scroll), "Sorpresa" y el link a su YouTube ──
// Devuelve el tema elegido ({ slug, titulo, … }), o null si se cerró. Mientras está abierta, el mundo no se mueve.
export async function pedirTema({ dice = 'Name a song. I play it loud.' } = {}) {
  const cat = await temas().catch(() => null); if (!cat?.temas.length) return null;
  const pausaAntes = cam.pausa; cam.pausa = true;
  const p = document.createElement('div'); p.id = 'pedir-tema'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Pedile un tema a Tacet Sin');
  const esc = x => String(x).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  p.innerHTML = '<div class="pt-caja"><div class="pt-cab"><small>PEDILE UN TEMA A</small><b>Tacet Sin</b><q>' + esc(dice) + '</q></div>'
    + '<div class="pt-lista"><button type="button" data-slug="" class="pt-sorpresa">Sorpresa<span>que elija él</span></button>'
    + cat.temas.map(t => '<button type="button" data-slug="' + esc(t.slug) + '">' + esc(t.titulo) + (t.original ? '<span>' + esc(t.original) + '</span>' : '') + '</button>').join('')
    + '</div><div class="pt-pie"><a href="' + YOUTUBE + '" target="_blank" rel="noopener">Todos sus temas en YouTube</a><button type="button" class="pt-cerrar">Cerrar</button></div></div>';
  document.querySelector('#escena').appendChild(p);
  const r = await new Promise(res => {
    p.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) { if (e.target === p) res(null); return; }
      if (b.classList.contains('pt-cerrar')) return res(null);
      const slug = b.dataset.slug; res(slug ? cat.temas.find(t => t.slug === slug) : elegir(cat.temas));
    });
    p.querySelector('.pt-lista button').focus();
  });
  p.remove(); cam.pausa = pausaAntes;
  return r;
}
