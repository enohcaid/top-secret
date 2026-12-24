// Verano en Río — motor de escenas (piloto: Juan_Martinez4).
import { JUGADORES, OBJETOS } from './datos.js';
import { tiro } from './tiro.js';
import { dia as diaPlaya } from './playa.js';
import { predio } from './predio.js';
import { LEYENDAS, RIVALES, cartaSecreta } from './rivales.js';
import { mostrarBrillo } from './brillos.js';
import { TOTAL as TOTAL_SECRETOS } from './secretos.js';
import { abrirPistas } from './pistas.js';
import { audio, efectos, activar, preferencia, escena, volumen, ponerVolumen } from './sonido.js';
import { cargado } from './mundo.js';

const $ = s => document.querySelector(s);
const fondo = $('#fondo'), capa = $('#capa');
export const estado = { jugador: null, dia: 1, mochila: [], sonido: preferencia(), mision: null };
// Progreso en el navegador (si el navegador no deja guardar, se juega igual).
const CLAVE = 'verano-rio-v2';
// Los atajos de prueba (?playa, ?predio) no guardan: si no, pisaban la partida real con una vacía.
const PRUEBA = /[?&](playa|predio)\b/.test(location.search);
// Contador de jugadores (Worker /verano-jugadores, lo muestra el acceso en el inicio): una vez por navegador, nunca en
// pruebas ni en la copia local.
if (!PRUEBA && location.hostname === 'topsecret.ar') try {
  if (!localStorage.getItem('ts_verano_contado')) fetch('https://top-secret-proxy.juan-c-m-1985.workers.dev/verano-jugadores', { method: 'POST' })
    .then(r => { if (r.ok) localStorage.setItem('ts_verano_contado', '1'); }).catch(() => {});
} catch {}
export function guardar() { if (PRUEBA) return; try { localStorage.setItem(CLAVE, JSON.stringify({ gt: estado.jugador?.gt, dia: estado.dia, mochila: estado.mochila.map(o => o.id), mision: estado.mision })); } catch {} }
addEventListener('pagehide', () => { if (estado.jugador) guardar(); });
// La colección (figuritas, brillos, leyendas, cartas, rivales, secretos, récords) se conserva entre días y jugadores;
// lo del día (paso de la misión, lomitas cavadas, la noche en el predio) arranca de nuevo.
// Todo lo que pasa una sola vez queda (Juan, 2026-12-17: "cada misión se hace una vez y las cosas pasan una vez"): pozos
// cavados, lo que ya se sabe (colectivo, alfajores, Pantera, el guante de Iván), lo de la noche del predio y la mochila.
const COLECCION = ['hechos', 'libre', 'figuritas', 'brillos', 'figusLeyenda', 'cartas', 'leyendas', 'rivales', 'rivalesVistos', 'secretos', 'recordJueguito', 'recordFutvoley', 'ayudaVista',
  'cavados', 'toques', 'colectivo', 'alfajores', 'pantera', 'ivanGuante', 'recordDesborde', 'noche'];
function nuevoDia() {
  const m = estado.mision || {};
  estado.mision = { paso: 0, figuritas: [], cavados: [], colectivo: false, ...Object.fromEntries(COLECCION.filter(k => m[k] != null).map(k => [k, m[k]])) };
  // De la noche solo se renueva la tarea de la pizarra (cada noche es otra); lo demás ya pasó y no se repite.
  if (estado.mision.noche) estado.mision.noche = { ...estado.mision.noche, libres: false };
  // La mochila ya no se vacía: lo encontrado sigue con vos (los objetos de misión se entregan y salen solos).
}
// "Empezar de nuevo": pide confirmación y avisa qué se pierde. La skin animé del sitio, si ya se desbloqueó, queda.
async function empezarDeNuevo() {
  const r = await dialogo('¿Empezar de nuevo?', 'Se borra TODO el progreso guardado en este navegador: el jugador elegido, los días jugados, la mochila, las figuritas (también las brillantes), las leyendas, las cartas secretas, los rivales y los secretos encontrados, y los récords. No se puede deshacer.\n\n(Si ya desbloqueaste la skin animé del sitio, esa se queda.)',
    [['Sí, borrar todo', 'si'], ['Cancelar', 'no']]);
  if (r !== 'si') return false;
  try { localStorage.removeItem(CLAVE); } catch {}
  estado.jugador = null; estado.mision = null; estado.mochila = []; estado.dia = 1;
  location.replace(location.pathname);
  await new Promise(() => {});
}
// Etapa del viaje (2026-12-16, pedido de Juan: las misiones no se repiten): 0, 1 y 2 = día 1, 2 y 3 (cada uno con su misión
// en la playa y su tarea en el predio, una sola vez); 3 = viaje terminado, pase libre del 583 entre la playa y el predio.
// m.hechos guarda los días terminados; en partidas de antes (sin m.hechos) se deduce del día, sin dar nunca el 3 por hecho.
// ?libre (con ?playa o ?predio) = probar el pase libre.
export function etapa() {
  const m = estado.mision ||= { paso: 0, figuritas: [], cavados: [], colectivo: false };
  if (m.libre || /[?&]libre\b/.test(location.search)) return 3;
  m.hechos ||= ['d1', 'd2', 'd3'].slice(0, Math.min(Math.max(estado.dia - 1, 0), 2));
  return Math.min(m.hechos.length, 2);
}
function cargar() { try { return JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch { return null; } }
const espera = ms => new Promise(r => setTimeout(r, ms));

// El escenario es 16:9 "cover": fondo y capa ocupan el mismo rectángulo, las posiciones van en % de la imagen.
let corrido = 0; // desplazamiento horizontal en px (solo la cabina lo usa, para recorrerla con el dedo)
function encuadre() {
  const W = innerWidth, H = innerHeight, r = 16 / 9;
  const w = W / H > r ? W : H * r, h = w / r, m = (w - W) / 2;
  corrido = Math.max(-m, Math.min(m, corrido));
  for (const el of [fondo, capa]) Object.assign(el.style, { width: w + 'px', height: h + 'px', left: (W - w) / 2 + corrido + 'px', top: (H - h) / 2 + 'px', right: 'auto', bottom: 'auto' });
}
function panear(d) { corrido += d; encuadre(); }
panear.cero = () => { panear.id = null; corrido = 0; encuadre(); };
const margen = () => { const W = innerWidth, H = innerHeight, r = 16 / 9, w = W / H > r ? W : H * r; return (w - W) / 2; };
// Recorrido automático: a = posición de inicio y b = de llegada, en fracciones del margen (1 = borde izquierdo de la imagen, -1 = derecho).
panear.recorrer = (a, b, ms) => { const t0 = performance.now(), id = panear.id = {}; const paso = t => { if (panear.id !== id) return; const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; corrido = margen() * (a + (b - a) * e); encuadre(); if (k < 1) requestAnimationFrame(paso); }; requestAnimationFrame(paso); };
panear.parar = () => { panear.id = null; };
addEventListener('resize', encuadre); encuadre();
// Parte del escenario que se ve en pantalla, en % del escenario (en un celular parado se ve solo la franja del medio).
export function visible() {
  const W = innerWidth, H = innerHeight, r = 16 / 9, w = W / H > r ? W : H * r, h = w / r;
  return { x0: 50 - 50 * W / w, x1: 50 + 50 * W / w, y0: 50 - 50 * H / h, y1: 50 + 50 * H / h, ancho: 100 * W / w, alto: 100 * H / h };
}
export const vertical = () => innerWidth < innerHeight;

export function poner(el, x, y, extra = {}) { Object.assign(el.style, { left: x + '%', top: y + '%', ...extra }); capa.appendChild(el); return el; }
export function crear(tag, cls, html = '') { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; return e; }

// Sprite de 2-3 cuadros: alterna 1↔2 en reposo; .cuadro(n) fija uno.
export function sprite(frames, x, y, alto, { clic, etiqueta, ritmo = 1300 } = {}) {
  const el = crear('div', 'sprite' + (clic ? ' clic' : ''));
  const img = new Image(); img.src = frames[0]; img.alt = etiqueta || ''; img.draggable = false; el.appendChild(img);
  frames.forEach(f => { const p = new Image(); p.src = f; });
  poner(el, x, y, { height: alto + '%', transform: 'translate(-50%,-100%)' });
  let i = 0, fijo = null;
  const t = setInterval(() => { if (fijo == null && frames.length > 1) { i = 1 - i; img.src = frames[i]; } }, ritmo + Math.random() * 400);
  el.cuadro = n => { fijo = n; if (n != null) img.src = frames[n]; };
  el.parar = () => clearInterval(t);
  if (clic) { el.addEventListener('click', clic); el.setAttribute('role', 'button'); el.tabIndex = 0; el.addEventListener('keydown', e => e.key === 'Enter' && clic()); }
  if (etiqueta) { const tag = crear('div', 'etiqueta', etiqueta); poner(tag, x, y - alto - 1); el.etiqueta = tag; }
  return el;
}

// Si se abre un diálogo mientras otro se está escribiendo (p. ej. la ayuda automática de la primera vez), el anterior se
// corta: antes las dos máquinas de escribir mezclaban los textos en la misma caja.
let cortarDialogo = null;
export function dialogo(quien, texto, botones = [['Seguir', null]], cara = '', busto = null) {
  cortarDialogo?.();
  return new Promise(res => {
    const d = $('#dialogo'), p = $('#dialogo-texto'), bu = $('#busto');
    d.hidden = false; $('#dialogo-quien').textContent = quien; p.textContent = '';
    { const dc = $('#dialogo-cara'); dc.style.visibility = cara && !busto ? 'hidden' : ''; dc.onload = () => { dc.style.visibility = ''; }; dc.src = busto ? '' : cara; } const b = $('#dialogo-botones'); b.replaceChildren(); b.style.visibility = 'hidden';
    // Busto: alterna dos cuadros (boca) mientras escribe; queda en el primero al terminar.
    let k = 0, boca = null;
    bu.onerror = () => { bu.hidden = true; };
    // Sin busto propio (cuerpo entero): se agranda hasta la cintura, para que la cara quede cerca (ver #busto.cuerpo).
    const propio = busto?.length && /\/busto-/.test(busto[0]);
    bu.classList.remove('cuerpo', 'ancho');
    // La cara anterior no se ve nunca: el busto queda invisible hasta que baja el cuadro nuevo, y la boca alterna solo
    // entre cuadros ya cargados (antes quedaba la cara del personaje anterior o parpadeaba mientras bajaba).
    bu.style.visibility = 'hidden';
    const pre = (busto || []).map(s => Object.assign(new Image(), { src: s }));
    bu.onload = () => {
      if (!propio) { const r = bu.naturalWidth / bu.naturalHeight; bu.classList.toggle('cuerpo', r < .9); bu.classList.toggle('ancho', r >= .9); }
      if (bu.style.visibility) { bu.style.visibility = ''; bu.classList.remove('entra'); void bu.offsetWidth; bu.classList.add('entra'); }
    };
    if (busto?.length) { bu.hidden = false; bu.removeAttribute('src'); bu.src = busto[0]; bu.classList.add('habla'); if (busto.length > 1) boca = setInterval(() => { if (bu.style.visibility) return; const j = k ? 0 : 1 + Math.floor(Math.random() * (busto.length - 1)); if (!pre[j].naturalWidth) return; k = 1 - k; bu.src = busto[j]; }, 130); }
    else bu.hidden = true;
    let i = 0; const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const listo = () => { clearInterval(maq); clearInterval(boca); bu.classList.remove('habla'); if (busto?.length) bu.src = busto[0]; p.textContent = texto; b.style.visibility = ''; b.firstChild?.focus(); d.onclick = null; };
    cortarDialogo = () => { clearInterval(maq); clearInterval(boca); };
    const maq = setInterval(() => { i += 2; p.textContent = texto.slice(0, i); if (i % 6 === 0) sonar(380 + Math.random() * 120, .03); if (i >= texto.length) listo(); }, 22);
    if (reduce) listo(); else d.onclick = e => { if (!e.target.closest('button')) listo(); };
    botones.forEach(([txt, val], n) => { const x = crear('button', n ? '' : 'principal', txt); x.type = 'button'; x.onclick = () => { d.hidden = true; bu.hidden = true; sonar(520, .06); res(val ?? txt); }; b.appendChild(x); });
  });
}
// Pase libre (después del día 3): botón fijo en el HUD para viajar directo entre la playa y el predio, ida y vuelta.
// No hace nada si hay un diálogo abierto (que termine la charla primero).
export function botonViaje(texto, alTocar) {
  const b = $('#hud-viaje'); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="3" width="15" height="15" rx="3"/><path d="M4.5 11h15M8 18v3M16 18v3"/><circle cx="8.5" cy="14.5" r=".6"/><circle cx="15.5" cy="14.5" r=".6"/></svg><span></span>'; b.querySelector('span').textContent = texto; b.title = texto; b.setAttribute('aria-label', texto); b.hidden = false;
  b.onclick = () => { if (!$('#dialogo').hidden) return; b.hidden = true; sonar(180, .5, 120); alTocar(); };
}
export function hudMision(t) { const e = $('#hud-mision'); e.textContent = t; e.hidden = !t; }
// Barra de arriba con íconos (2026-12-16): la mochila muestra en un globito cuántos objetos hay; el detalle va en el título.
export function hudMochila() { const n = estado.mochila.length, f = estado.mision?.figuritas?.length || 0, t = 'Mochila: ' + n + (n === 1 ? ' objeto' : ' objetos') + (f ? ' · figuritas ' + f + '/' + JUGADORES.length : ''); $('#hud-mochila b').textContent = n || ''; $('#hud-mochila').title = t; $('#hud-mochila').setAttribute('aria-label', t); }
export function cartel(txt, ms = 1300, color = '') { const c = $('#cartel'); c.textContent = txt; c.style.color = color; c.classList.add('ver'); clearTimeout(c.t); c.t = setTimeout(() => c.classList.remove('ver'), ms); }
export async function corte(texto = '') {
  const c = $('#cortina'); c.textContent = ''; c.classList.add('cerrada'); await espera(750);
  if (texto) { Object.assign(c.style, { display: 'grid', placeContent: 'center', font: "italic 900 clamp(26px,6vh,60px) 'Arial Black',Arial", color: 'var(--oro)' }); c.textContent = texto; await espera(1500); c.textContent = ''; }
}
export function abrir() { $('#cortina').classList.remove('cerrada'); }
// Playa y predio: el mundo se arma después del corte; el telón se abre cuando ya bajó todo (máximo 8 s) y después se
// precargan los bustos para que las caras de los diálogos aparezcan al toque.
async function abrirCuandoCargue(ms = 8000) {
  const t0 = performance.now(); await espera(60);
  while (!cargado() && performance.now() - t0 < ms) await espera(80);
  abrir(); precargarBustos();
}
let bustosPedidos = false;
function precargarBustos() {
  if (bustosPedidos) return; bustosPedidos = true;
  const urls = JUGADORES.flatMap(j => j.busto || []);
  let i = 0; const sig = () => { if (i >= urls.length) return; const im = new Image(); im.onload = im.onerror = sig; im.src = urls[i++]; };
  for (let k = 0; k < 4; k++) sig();
}
export function limpiar(bg) { capa.replaceChildren(); if (bg) fondo.style.backgroundImage = `url(${bg})`; fondo.style.transform = ''; fondo.style.filter = ''; }
export function chispas(x, y, n = 18, colores = ['#fff', '#ffde4c', '#ff6631']) {
  for (let i = 0; i < n; i++) {
    const c = poner(crear('div', 'chispa'), x, y, { background: colores[i % colores.length] });
    const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 90;
    c.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 40}px)`, opacity: 0 }], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => c.remove();
  }
}
// Efectos cortos (todos por el mismo AudioContext de sonido.js, así respetan el botón Sonido).
export function sonar(hz, dur = .1, fin = hz, vol = .08) {
  if (!estado.sonido) return; const ac = audio();
  const o = ac.createOscillator(), g = ac.createGain(), z = ac.currentTime;
  o.frequency.setValueAtTime(hz, z); o.frequency.exponentialRampToValueAtTime(fin, z + dur);
  g.gain.setValueAtTime(vol, z); g.gain.exponentialRampToValueAtTime(.001, z + dur); o.connect(g).connect(efectos()); o.start(); o.stop(z + dur);
}
// El sonido arranca con el primer toque (los navegadores no dejan antes) si quedó encendido la última vez.
const pintarSonido = () => { const b = $('#hud-sonido'); b.setAttribute('aria-pressed', estado.sonido); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12.5 5.5v13l-5-4H4z"/>' + (estado.sonido ? '<path d="M16 9a4.5 4.5 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/>' : '<path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>') + '</svg>'; const t = estado.sonido ? 'Sonido: sí (tocá para apagar)' : 'Sonido: no (tocá para prender)'; b.title = t; b.setAttribute('aria-label', t); };
pintarSonido();
document.addEventListener('pointerdown', () => { if (estado.sonido) activar(true); }, { once: true, capture: true });
function hud(momento) {
  $('#hud-viaje').hidden = true; $('#hud-viaje').onclick = null;
  $('#hud').hidden = false; $('#hud-quien').textContent = estado.jugador.gt; $('#hud-momento').textContent = momento;
  hudMochila();
}
$('#hud-sonido').onclick = () => { estado.sonido = !estado.sonido; activar(estado.sonido); pintarSonido(); sonar(660, .12, 990); };
// Volumen (Juan 2026-12-24): panel con dos reguladores, música de Tacet Sin y sonidos. Mover uno prende el sonido si estaba apagado.
{
  const bv = $('#hud-volumen'), pv = $('#hud-vol-panel');
  const cerrar = () => { pv.hidden = true; bv.setAttribute('aria-expanded', 'false'); };
  pv.querySelectorAll('input[data-vol]').forEach(r => {
    r.value = Math.round(volumen(r.dataset.vol) * 100);
    r.addEventListener('input', () => { ponerVolumen(r.dataset.vol, r.value / 100); if (!estado.sonido && +r.value > 0) prenderSonido(); });
    if (r.dataset.vol === 'sonidos') r.addEventListener('change', () => sonar(660, .1, 880));   // tic de muestra al soltar
  });
  bv.onclick = e => { e.stopPropagation(); pv.hidden = !pv.hidden; bv.setAttribute('aria-expanded', !pv.hidden); };
  ['pointerdown', 'pointermove', 'pointerup', 'touchstart', 'touchmove', 'wheel', 'click'].forEach(ev => pv.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
  document.addEventListener('pointerdown', e => { if (!pv.hidden && !pv.contains(e.target) && e.target !== bv && !bv.contains(e.target)) cerrar(); });
}
// Prender el sonido desde el juego (p. ej. al tocar el parlante con el sonido apagado).
export function prenderSonido() { if (estado.sonido) return; estado.sonido = true; activar(true); pintarSonido(); cartel('Sonido activado', 1400); }
$('#hud-mochila').onclick = async () => { const { abrirMochila } = await import('./mochila.js'); await abrirMochila({ alAlbum: album }); };
// Pistas: qué falta conseguir y cómo (pistas.js); pausa la cámara mientras se lee.
$('#hud-pistas').onclick = async () => { const { cam } = await import('./mundo.js'); cam.pausa = true; await abrirPistas(); cam.pausa = false; };
$('#hud-ayuda').onclick = async () => { const r = await dialogo('Cómo se juega', 'Arrastrá a los costados (o usá las flechas) para mirar alrededor: la playa y el predio son de 360°.\nArrastrá hacia arriba para caminar hacia adelante y hacia abajo para volver (o W y S). También podés tocar la arena para ir hasta ahí.\nTocá a la gente y a las cosas: todo hace algo. Algunas, si insistís, esconden secretos.\nEl radar de arriba muestra a los jugadores; el punto dorado y la flecha marcan tu próximo objetivo.\nEn la arena hay lomitas que esconden cosas: las que brillan de vez en cuando valen la pena.\nEn la mochila: tus objetos, las figuritas del plantel, las leyendas que encontraste y los secretos.\nSi te trabás o no sabés cómo conseguir algo, tocá Pistas.\nEl progreso se guarda solo en este navegador.', [['¡A jugar!'], ['Empezar de nuevo', 'reset']]); if (r === 'reset') empezarDeNuevo(); };
function album() {
  const caja = crear('div', 'album'); caja.innerHTML = '<h2>Figuritas del verano</h2>';
  const g = crear('div', 'album-grilla');
  // Las del plantel con su desbloqueo escondido brillan (y se abren en grande).
  for (const j of JUGADORES) {
    const t = (estado.mision?.figuritas || []).includes(j.gt), b = (estado.mision?.brillos || []).includes(j.gt);
    const f = crear(b ? 'button' : 'div', 'ficha' + (t ? ' ok' : ' falta') + (b ? ' brilla' : ''), t ? `<img src="${j.busto[0]}" alt="">${b ? '<i class="holo"></i>' : ''}${j.num} · ${j.gt}` : `<div class="hueco">${j.num}</div>?`);
    if (b) { f.type = 'button'; f.onclick = () => mostrarBrillo(j.gt); }
    g.appendChild(f);
  }
  // Leyendas: ex jugadores escondidos en la playa.
  // Si ganaste su desafío, la ficha abre la carta secreta.
  for (const gt of Object.keys(LEYENDAS)) {
    const t = (estado.mision?.figusLeyenda || []).includes(gt), carta = (estado.mision?.cartas || []).includes(gt);
    const f = crear(carta ? 'button' : 'div', 'ficha leyenda' + (t ? ' ok' : ' falta') + (carta ? ' con-carta' : ''), t ? `<img src="https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/ex-${gt}-1.webp" alt="">${gt}${carta ? '<em>Ver carta</em>' : ''}` : '<div class="hueco">★</div>Leyenda');
    if (carta) { f.type = 'button'; f.onclick = () => cartaSecreta(gt); }
    g.appendChild(f);
  }
  const h = crear('h3', '', 'Rivales de Primera de VPN'), g2 = crear('div', 'album-grilla');
  for (const r of RIVALES) { const t = (estado.mision?.rivales || []).includes(r.id); g2.appendChild(crear('div', 'ficha rival' + (t ? ' ok' : ' falta'), t ? `<img src="https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/vpn-${r.id}-1.webp" alt="">${r.nombre}<small>${r.club}</small>` : `<div class="hueco"><img src="https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/esc-${r.eq}.webp" alt=""></div>?`)); }
  const x = crear('button', 'principal', 'Cerrar'); x.type = 'button'; x.onclick = () => caja.remove();
  caja.append(g, h, g2, x); $("#escena").appendChild(caja); x.focus({ preventScroll: true });
}

// ── 1. Intro y embarque ──
async function intro() {
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/cabina.webp'); fondo.style.filter = 'blur(6px) brightness(.45)';
  const i = crear('section', 'intro', `<small>Top Secret FC · Verano</small><h1>Verano en <em>Río</em></h1><p>El plantel se va a Brasil. Subí al avión, elegí con quién viajar y ayudalo a llegar a cada entrenamiento.</p>`);
  const b = crear('button', 'principal', 'Subir al avión'); b.type = 'button'; i.appendChild(b); $('#escena').appendChild(i);
  await new Promise(r => b.onclick = r); sonar(330, .4, 660);
  i.animate([{ opacity: 1 }, { opacity: 0 }], 500).onfinish = () => i.remove();
  fondo.style.filter = ''; fondo.animate([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 1600, easing: 'cubic-bezier(.3,.1,.2,1)' });
  await espera(900); return cabina();
}

// ── 2. Cabina = selección de jugador: una sola imagen con todo el plantel; cada uno se toca. Con el celular parado se desliza de costado. ──
// [gt, x0, y0, x1, y1] = zona tocable en % de la imagen; [cx, cabeza] = centro y borde de arriba de la cabeza (para el nombre).
const EN_CABINA = {
  'Juan_Martinez4': [3, 38, 23, 96, 14, 37], 'Ivan_Cabj_La12': [23, 38, 43, 96, 33, 38], 'RS32-DaniStone': [58, 39, 77, 96, 66, 38.5], 'rivarola90': [77, 40, 98, 96, 85, 39],
  'Cabers14': [10, 18, 24, 37, 17, 19], 'Huber236': [24, 18, 32.5, 37, 30, 18.5], 'fedeavv9': [39.5, 13, 45.5, 33, 42.3, 19.5], 'BlackPanther-CG': [46.5, 14, 58, 82, 50.7, 14.5],
  'Guiidow': [64.5, 17, 74, 39, 67, 18.5], 'Daniel Osvaldo9': [57.5, 14, 64.5, 30, 60.7, 16], 'menardi__14': [75, 17, 92, 39, 82.2, 18],
  'gualichoo': [20.5, 9, 30, 18, 25.5, 9.5], // de pie al fondo a la izquierda, saludando (cabina-plantel-t6)
  'Starkhei': [32.5, 15, 39.5, 30, 35.2, 16.5], // detrás de Huber236, riéndose de su alfajor (cabina-plantel-t7)
  'Nahuel-Perez-1': [45, 18.5, 48, 31, 46.8, 19], // de pie al fondo del pasillo, detrás de su amigo BlackPanther-CG (cabina-plantel-t8, rehecha sin anteojos)
  'TP-MADLIONSYT': [36, 31, 45.5, 46, 39.2, 32.4], // detrás de Ivan_Cabj_La12 con la mano en su hombro, riéndose (cabina-plantel-t9); va último: su zona queda encima de la de Iván
  'zPibu__': [71.5, 13, 77.5, 30, 74, 14], // de pie al fondo a la derecha con la planilla, entre Guiidow y menardi__14 (cabina-plantel-t10)
};
async function cabina() {
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/cabina-plantel.webp'); $('#hud').hidden = true; escena('avion');
  const nombres = [], ubicar = () => { const v = visible(); for (const t of nombres) t.style.top = Math.max(v.y0 + 5.5, Math.min(v.y1 - 1.5, t.base)) + '%'; };
  const elegido = await new Promise(res => {
    let ocupado = false;
    for (const j of JUGADORES) {
      const [x0, y0, x1, y1, cx, cab] = EN_CABINA[j.gt];
      const z = poner(crear('div', 'en-cabina clic'), x0, y0, { width: (x1 - x0) + '%', height: (y1 - y0) + '%' });
      z.setAttribute('role', 'button'); z.tabIndex = 0; z.setAttribute('aria-label', j.gt);
      const tag = poner(crear('div', 'etiqueta cab', j.gt), cx, 0); tag.base = y0 >= 38 ? y1 - 4 : cab - .6; nombres.push(tag); // los de adelante llevan el nombre abajo, para no pisar a los de atrás
      const elegir = async () => {
        if (ocupado || arrastre.movio) return; ocupado = true; z.classList.add('elegido'); sonar(700, .08, 900);
        const r = await dialogo(j.gt, j.saludo, [['Viajar con ' + j.gt, 'si'], ['Seguir mirando', 'no']], j.cara, j.busto);
        z.classList.remove('elegido'); ocupado = false; if (r === 'si') res(j);
      };
      z.onclick = elegir; z.onkeydown = e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), elegir());
      z.onpointerenter = () => tag.classList.add('ver'); z.onpointerleave = () => tag.classList.remove('ver');
    }
    // Arrastre horizontal (solo cuando la imagen es más ancha que la pantalla).
    const arrastre = { x: null, movio: false };
    const esc = $('#escena'); esc.style.touchAction = 'none';
    esc.onpointerdown = e => { panear.parar(); arrastre.x = e.clientX; arrastre.movio = false; };
    esc.onpointermove = e => { if (arrastre.x == null) return; const d = e.clientX - arrastre.x; if (Math.abs(d) > 6) arrastre.movio = true; if (arrastre.movio) { panear(d); arrastre.x = e.clientX; } };
    esc.onpointerup = esc.onpointercancel = () => { arrastre.x = null; setTimeout(() => arrastre.movio = false, 0); };
    ubicar(); addEventListener('resize', ubicar);
    cartel(vertical() ? 'Deslizá para ver a todos y tocá con quién viajar' : 'Elegí con quién viajar', 2600);
    if (vertical()) panear.recorrer(1, 0, 3200); // arranca mostrando la ventanilla izquierda y llega al centro
  });
  const esc = $('#escena'); esc.onpointerdown = esc.onpointermove = esc.onpointerup = esc.onpointercancel = null; esc.style.touchAction = ''; removeEventListener('resize', ubicar); panear.cero();
  estado.jugador = elegido; guardar(); return vuelo();
}

// ── 3. Vuelo y aterrizaje (clic en la persiana) ──
async function vuelo() {
  await corte(); limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/cabina.webp'); fondo.style.filter = 'blur(10px) brightness(.35)'; abrir();
  const vis = visible(), v = poner(crear('div', 'ventana clic'), 50, 50, { width: Math.min(30, vis.ancho * .82) + '%', height: Math.min(62, vis.alto * .7) + '%', transform: 'translate(-50%,-50%)', background: '#c9cfdb' });
  const cielo = crear('div'); Object.assign(cielo.style, { position: 'absolute', inset: 0, background: 'url(https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/panorama-costa.webp) 0 50%/auto 100%', transform: 'translateY(-100%)', transition: 'transform 1.2s cubic-bezier(.3,.1,.2,1)' });
  v.appendChild(cielo); cartel('Tocá la ventanilla', 2000);
  await new Promise(r => v.onclick = r); sonar(220, .6, 160);
  cielo.style.transform = 'translateY(0)';
  cielo.animate([{ backgroundPosition: '0% 50%', transform: 'translateY(0) scale(1)' }, { backgroundPosition: '60% 50%', transform: 'translateY(0) scale(1.35)' }], { duration: 5200, easing: 'ease-in-out', fill: 'forwards' });
  await espera(1300); await dialogo(estado.jugador.gt, 'Mirá eso. Río de Janeiro. Esta noche entrenamos en el predio.', [['Bajar del avión']], estado.jugador.cara, estado.jugador.busto);
  return dia();
}

// ── 4. Día en la playa 360 (playa.js) ──
async function dia() {
  const libre = etapa() === 3;
  await corte(libre ? 'Copacabana' : 'Día ' + estado.dia + ' · Copacabana'); limpiar(); fondo.style.backgroundImage = ''; hud(libre ? 'Copacabana · pase libre' : 'Día ' + estado.dia + ' · Playa'); escena('playa'); abrirCuandoCargue();
  const ir = await diaPlaya(estado.jugador);
  if (ir === 'cabina') return cabina();
  return noche();
}

// ── 5. Noche en el predio: tiros libres + desafío para descansar ──
async function noche() {
  const j = estado.jugador;
  // Con el pase libre: el predio sin tarea obligatoria; el 583 (portón) vuelve a la playa.
  if (etapa() === 3) {
    await corte('Predio de entrenamiento'); limpiar(); fondo.style.backgroundImage = ''; hud('Predio · pase libre'); escena('predio'); abrirCuandoCargue();
    const ir = await predio(j);
    if (ir === 'cabina') return cabina();
    return dia();
  }
  const et = etapa(), p = j.problemas[et % j.problemas.length];
  // El predio 360 (predio.js): tiros libres, cameos y tarjetas brillantes; termina cuando el jugador se va a descansar.
  await corte('Noche · Predio de entrenamiento'); limpiar(); fondo.style.backgroundImage = ''; hud(etapa() === 3 ? 'Predio · pase libre' : 'Noche ' + estado.dia + ' · Predio'); escena('predio'); abrirCuandoCargue();
  await predio(j);
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/predio-noche.webp');
  await dialogo(j.gt, p.noche, [['Ayudarlo']], j.cara);
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/predio-noche.webp'); fondo.style.filter = 'blur(4px) brightness(.45)';
  await fichas(!!p.alReves);
  await corte(j.gt + ' se va a dormir');
  await desbloqueoAnime(j);
  const m = estado.mision, hecho = ['d1', 'd2', 'd3'][et];
  if (!m.hechos.includes(hecho)) m.hechos.push(hecho);
  // Después del día 3 no hay día 4: queda el pase libre (el contador se queda en 3; Juan, 2026-12-17).
  if (m.hechos.length < 3) estado.dia++;
  if (m.hechos.length >= 3) { m.libre = true; nuevoDia(); guardar(); await paseLibre(j); return dia(); }
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/playa-dia.webp'); abrir();
  const r = await dialogo('Día ' + estado.dia, 'Mañana, otro día en Río: una misión nueva en la playa y otra tarea en el predio.', [['Jugar de nuevo', 'otra'], ['Elegir otro jugador', 'cabina']]);
  // Se juega otro día: la colección queda (antes se borraba todo acá).
  nuevoDia(); guardar();
  if (r === 'otra') return dia();
  return cabina();
}

// Después del día 3: el pase libre del 583. El colectivo que va de la parada de la playa al portón del predio (el que
// menardi__14 se toma siempre al revés) ahora se puede tomar cuando quieras, de día o de noche.
async function paseLibre(j) {
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/playa-dia.webp'); abrir(); chispas(50, 40, 50); sonar(523, .15, 784); setTimeout(() => sonar(784, .3, 1046), 180);
  await dialogo('Pase libre del 583', 'Terminaste los tres días en Río. El club te dio el pase libre del 583: ahora vas y venís cuando quieras entre la playa y el predio.\n\nEn la playa se toma en la parada; en el predio, en el portón. Las misiones ya están hechas: quedan los juegos, los récords, las figuritas y los secretos que te falten.',
    [['Ir a la playa']], j.cara, j.busto);
}

// Terminar el viaje (playa + predio + fichas) desbloquea, en este navegador, la skin animé de todo el sitio.
// topsecret.ar y /verano/ comparten origen: layout.js lee ts_anime y ofrece el tema 'anime'.
async function desbloqueoAnime(j) {
  if (localStorage.getItem('ts_anime') === '1') return;
  localStorage.setItem('ts_anime', '1');
  localStorage.setItem('ts_theme', 'anime');
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/playa-dia.webp'); abrir(); chispas(50, 40, 40); sonar(660, .12, 990);
  const r = await dialogo('Skin desbloqueada', 'Completaste el viaje. Ahora todo topsecret.ar se ve en formato animé, con el plantel dibujado como acá. Queda guardado en este navegador y lo cambiás cuando quieras con el botón de tema.',
    [['Ver el sitio en animé', 'sitio'], ['Seguir en Río', 'seguir']], j.cara, j.busto);
  if (r === 'sitio') { location.href = '../'; await new Promise(() => {}); }
}

// Ordenar las fichas del plantel por número antes de dormir.
async function fichas(alReves = false) {
  const lista = JUGADORES.slice().sort(() => Math.random() - .5), orden = JUGADORES.map(x => x.num).sort((a, b) => alReves ? b - a : a - b);
  let k = 0;
  const caja = crear('div', 'fichas'); $('#escena').appendChild(caja);
  cartel(alReves ? 'Ordenalas del número más grande al más chico' : 'Ordenalas del número más chico al más grande', 2600);
  await new Promise(res => lista.forEach(x => {
    const f = crear('button', 'ficha', `<img src="${x.ficha}" alt="" loading="lazy">${x.num} · ${x.gt}`); f.type = 'button'; caja.appendChild(f);
    f.onclick = () => {
      if (f.classList.contains('ok')) return;
      if (x.num === orden[k]) { f.classList.add('ok'); k++; sonar(440 + k * 40, .08); if (k === orden.length) { chispas(50, 50, 30); setTimeout(res, 700); } }
      else { f.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 240); sonar(140, .15); }
    };
  }));
  caja.remove();
}

// Si hay una partida guardada, se ofrece seguir.
const g = cargar();
// ?playa = entrar directo a la playa con Juan_Martinez4 (para probar).
// ?jugador=<gt> elige con quién (por defecto, el primero).
const Q = new URLSearchParams(location.search), conQuien = () => JUGADORES.find(j => j.gt === Q.get('jugador')) || JUGADORES[0];
// ?desbloquear = atajo para probar la skin animé sin jugar el viaje: la activa y vuelve al sitio.
if (Q.has('desbloquear')) { localStorage.setItem('ts_anime', '1'); localStorage.setItem('ts_theme', 'anime'); location.replace('../'); }
// ?dia=N (con ?playa o ?predio) = probar otro día (las misiones cambian según el día).
else if (Q.has('predio')) { estado.jugador = conQuien(); estado.mision = null; estado.dia = +Q.get('dia') || 1; noche(); }
else if (Q.has('playa')) { estado.jugador = conQuien(); estado.mision = null; estado.dia = +Q.get('dia') || 1; dia(); }
else if (g?.gt && JUGADORES.find(j => j.gt === g.gt)?.listo) {
  estado.jugador = JUGADORES.find(j => j.gt === g.gt); estado.dia = g.dia || 1; estado.mision = g.mision || null;
  if (estado.mision?.libre) estado.dia = Math.min(estado.dia, 3);   // partidas de antes que llegaron a "día 4"
  estado.mochila = (g.mochila || []).map(id => OBJETOS.find(o => o.id === id) || { id, nombre: id === 'cargador' ? 'Cargador portátil' : id, texto: '' });
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/playa-dia.webp'); fondo.style.filter = 'blur(6px) brightness(.5)';
  const f = g.mision?.figuritas?.length || 0;
  (async () => {
    for (;;) {
      const r = await dialogo('Verano en Río', `Tenés una partida guardada con ${g.gt} (${estado.mision?.libre ? 'pase libre' : 'día ' + estado.dia}${f ? ', ' + f + ' figurita' + (f > 1 ? 's' : '') : ''}).`, [['Seguir', 'seguir'], ['Empezar de nuevo', 'nueva']]);
      if (r === 'seguir') { fondo.style.filter = ''; return dia(); }
      if (await empezarDeNuevo()) return;     // si cancela, vuelve a preguntar
    }
  })();
} else intro();
