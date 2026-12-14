// Verano en Río — motor de escenas (piloto: Juan_Martinez4).
import { JUGADORES, OBJETOS } from './datos.js';
import { tiro } from './tiro.js';
import { dia as diaPlaya } from './playa.js';
import { predio } from './predio.js';
import { LEYENDAS, RIVALES, cartaSecreta } from './rivales.js';
import { mostrarBrillo } from './brillos.js';

const $ = s => document.querySelector(s);
const fondo = $('#fondo'), capa = $('#capa');
export const estado = { jugador: null, dia: 1, mochila: [], sonido: false, mision: null };
// Progreso en el navegador (si el navegador no deja guardar, se juega igual).
const CLAVE = 'verano-rio-v2';
export function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify({ gt: estado.jugador?.gt, dia: estado.dia, mochila: estado.mochila.map(o => o.id), mision: estado.mision })); } catch {} }
function cargar() { try { return JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch { return null; } }
const espera = ms => new Promise(r => setTimeout(r, ms));

// El escenario es 16:9 "cover": fondo y capa ocupan el mismo rectángulo, las posiciones van en % de la imagen.
function encuadre() {
  const W = innerWidth, H = innerHeight, r = 16 / 9;
  const w = W / H > r ? W : H * r, h = w / r;
  for (const el of [fondo, capa]) Object.assign(el.style, { width: w + 'px', height: h + 'px', left: (W - w) / 2 + 'px', top: (H - h) / 2 + 'px', right: 'auto', bottom: 'auto' });
}
addEventListener('resize', encuadre); encuadre();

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

export function dialogo(quien, texto, botones = [['Seguir', null]], cara = '', busto = null) {
  return new Promise(res => {
    const d = $('#dialogo'), p = $('#dialogo-texto'), bu = $('#busto');
    d.hidden = false; $('#dialogo-quien').textContent = quien; p.textContent = '';
    $('#dialogo-cara').src = busto ? '' : cara; const b = $('#dialogo-botones'); b.replaceChildren(); b.style.visibility = 'hidden';
    // Busto: alterna dos cuadros (boca) mientras escribe; queda en el primero al terminar.
    let k = 0, boca = null;
    bu.onerror = () => { bu.hidden = true; };
    if (busto?.length) { bu.hidden = false; bu.src = busto[0]; bu.classList.remove('entra'); void bu.offsetWidth; bu.classList.add('entra'); bu.classList.add('habla'); if (busto.length > 1) boca = setInterval(() => { k = 1 - k; bu.src = busto[k % busto.length]; }, 130); }
    else bu.hidden = true;
    let i = 0; const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const listo = () => { clearInterval(maq); clearInterval(boca); bu.classList.remove('habla'); if (busto?.length) bu.src = busto[0]; p.textContent = texto; b.style.visibility = ''; b.firstChild?.focus(); d.onclick = null; };
    const maq = setInterval(() => { i += 2; p.textContent = texto.slice(0, i); if (i % 6 === 0) sonar(380 + Math.random() * 120, .03); if (i >= texto.length) listo(); }, 22);
    if (reduce) listo(); else d.onclick = e => { if (!e.target.closest('button')) listo(); };
    botones.forEach(([txt, val], n) => { const x = crear('button', n ? '' : 'principal', txt); x.type = 'button'; x.onclick = () => { d.hidden = true; bu.hidden = true; sonar(520, .06); res(val ?? txt); }; b.appendChild(x); });
  });
}
export function hudMision(t) { const e = $('#hud-mision'); e.textContent = t; e.hidden = !t; }
export function hudMochila() { $('#hud-mochila b').textContent = estado.mochila.length + (estado.mision?.figuritas?.length ? ' · ' + estado.mision.figuritas.length + '/10' : ''); }
export function cartel(txt, ms = 1300, color = '') { const c = $('#cartel'); c.textContent = txt; c.style.color = color; c.classList.add('ver'); clearTimeout(c.t); c.t = setTimeout(() => c.classList.remove('ver'), ms); }
export async function corte(texto = '') {
  const c = $('#cortina'); c.textContent = ''; c.classList.add('cerrada'); await espera(750);
  if (texto) { Object.assign(c.style, { display: 'grid', placeContent: 'center', font: "italic 900 clamp(26px,6vh,60px) 'Arial Black',Arial", color: 'var(--oro)' }); c.textContent = texto; await espera(1500); c.textContent = ''; }
}
export function abrir() { $('#cortina').classList.remove('cerrada'); }
export function limpiar(bg) { capa.replaceChildren(); if (bg) fondo.style.backgroundImage = `url(${bg})`; fondo.style.transform = ''; fondo.style.filter = ''; }
export function chispas(x, y, n = 18, colores = ['#fff', '#ffde4c', '#ff6631']) {
  for (let i = 0; i < n; i++) {
    const c = poner(crear('div', 'chispa'), x, y, { background: colores[i % colores.length] });
    const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 90;
    c.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 40}px)`, opacity: 0 }], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => c.remove();
  }
}
let ac;
export function sonar(hz, dur = .1, fin = hz, vol = .08) {
  if (!estado.sonido) return; ac ||= new AudioContext();
  const o = ac.createOscillator(), g = ac.createGain(), z = ac.currentTime;
  o.frequency.setValueAtTime(hz, z); o.frequency.exponentialRampToValueAtTime(fin, z + dur);
  g.gain.setValueAtTime(vol, z); g.gain.exponentialRampToValueAtTime(.001, z + dur); o.connect(g).connect(ac.destination); o.start(); o.stop(z + dur);
}
function hud(momento) {
  $('#hud').hidden = false; $('#hud-quien').textContent = estado.jugador.gt; $('#hud-momento').textContent = momento;
  hudMochila();
}
$('#hud-sonido').onclick = e => { estado.sonido = !estado.sonido; e.currentTarget.setAttribute('aria-pressed', estado.sonido); e.currentTarget.textContent = estado.sonido ? 'Sonido: sí' : 'Sonido'; sonar(660, .12, 990); };
$('#hud-mochila').onclick = async () => {
  const f = estado.mision?.figuritas || [];
  const ms = estado.mision || {};
  const txt = (estado.mochila.length ? estado.mochila.map(o => '· ' + o.nombre + ' — ' + o.texto).join('\n') : 'Ningún objeto todavía. En la arena hay lomitas que esconden cosas: fijate cuáles brillan.') + '\n\nFiguritas: ' + f.length + ' de 10' + (f.length ? ' — ' + f.join(', ') : ' (ayudá a cada jugador del plantel)') + ' · Brillantes: ' + (ms.brillos?.length || 0) + ' de 10' + '\nLeyendas: ' + (ms.figusLeyenda?.length || 0) + ' de 4 · Cartas secretas: ' + (ms.cartas?.length || 0) + ' de 4\nRivales de Primera: ' + (ms.rivales?.length || 0) + ' de ' + RIVALES.length + ' · Secretos: ' + (ms.secretos?.length || 0) + ' de 10';
  const r = await dialogo('Mochila', txt, [['Cerrar'], ['Ver figuritas', 'album']]);
  if (r === 'album') album();
};
$('#hud-ayuda').onclick = () => dialogo('Cómo se juega', 'Arrastrá la pantalla (o usá las flechas) para mirar alrededor: la playa y el predio son de 360°.\nTocá la arena para caminar hasta ahí (o W y S).\nTocá a la gente y a las cosas: todo hace algo. Algunas, si insistís, esconden secretos.\nEl radar de arriba muestra a los jugadores; el punto dorado y la flecha marcan tu próximo objetivo.\nEn la arena hay lomitas que esconden cosas: las que brillan de vez en cuando valen la pena.\nEn la mochila: tus objetos, las figuritas del plantel, las leyendas que encontraste y los secretos.', [['¡A jugar!']]);
function album() {
  const caja = crear('div', 'album'); caja.innerHTML = '<h2>Figuritas del verano</h2>';
  const g = crear('div', 'album-grilla');
  // Las del plantel con su desbloqueo escondido brillan (y se abren en grande).
  for (const j of JUGADORES) {
    const t = (estado.mision?.figuritas || []).includes(j.gt), b = (estado.mision?.brillos || []).includes(j.gt);
    const f = crear(b ? 'button' : 'div', 'ficha' + (t ? ' ok' : ' falta') + (b ? ' brilla' : ''), t ? `<img src="${j.ficha}" alt="">${b ? '<i class="holo"></i>' : ''}${j.num} · ${j.gt}` : `<div class="hueco">${j.num}</div>?`);
    if (b) { f.type = 'button'; f.onclick = () => mostrarBrillo(j.gt); }
    g.appendChild(f);
  }
  // Leyendas: ex jugadores escondidos en la playa.
  // Si ganaste su desafío, la ficha abre la carta secreta.
  for (const gt of Object.keys(LEYENDAS)) {
    const t = (estado.mision?.figusLeyenda || []).includes(gt), carta = (estado.mision?.cartas || []).includes(gt);
    const f = crear(carta ? 'button' : 'div', 'ficha leyenda' + (t ? ' ok' : ' falta') + (carta ? ' con-carta' : ''), t ? `<img src="https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/ex-${gt}-1.webp" alt="">${gt}${carta ? '<em>Ver carta</em>' : ''}` : '<div class="hueco">★</div>Leyenda');
    if (carta) { f.type = 'button'; f.onclick = () => cartaSecreta(gt); }
    g.appendChild(f);
  }
  const h = crear('h3', '', 'Rivales de Primera de VPN'), g2 = crear('div', 'album-grilla');
  for (const r of RIVALES) { const t = (estado.mision?.rivales || []).includes(r.id); g2.appendChild(crear('div', 'ficha rival' + (t ? ' ok' : ' falta'), t ? `<img src="https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/vpn-${r.id}-1.webp" alt="">${r.nombre}<small>${r.club}</small>` : `<div class="hueco"><img src="https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/esc-${r.eq}.webp" alt=""></div>?`)); }
  const x = crear('button', 'principal', 'Cerrar'); x.type = 'button'; x.onclick = () => caja.remove();
  caja.append(g, h, g2, x); $("#escena").appendChild(caja); x.focus({ preventScroll: true });
}

// ── 1. Intro y embarque ──
async function intro() {
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/cabina.webp'); fondo.style.filter = 'blur(6px) brightness(.45)';
  const i = crear('section', 'intro', `<small>Top Secret FC · Verano</small><h1>Verano en <em>Río</em></h1><p>El plantel se va a Brasil. Subí al avión, elegí con quién viajar y ayudalo a llegar a cada entrenamiento.</p>`);
  const b = crear('button', 'principal', 'Subir al avión'); b.type = 'button'; i.appendChild(b); capa.appendChild(i);
  Object.assign(i.style, { inset: 0 });
  await new Promise(r => b.onclick = r); sonar(330, .4, 660);
  i.animate([{ opacity: 1 }, { opacity: 0 }], 500).onfinish = () => i.remove();
  fondo.style.filter = ''; fondo.animate([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 1600, easing: 'cubic-bezier(.3,.1,.2,1)' });
  await espera(900); return cabina();
}

// ── 2. Cabina = selección de jugador: filas de 4 asientos; "Fila siguiente" avanza por el pasillo ──
async function cabina() {
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/cabina.webp'); $('#hud').hidden = true;
  const filas = Math.max(...JUGADORES.map(j => j.fila)) + 1;
  let fila = 0, sprites = [];
  const elegido = await new Promise(res => {
    const pintar = () => {
      sprites.forEach(s => { s.parar?.(); s.etiqueta?.remove(); s.remove(); }); sprites = [];
      for (const j of JUGADORES.filter(j => j.fila === fila)) {
        const [x, y, alto] = j.asiento;
        if (!j.listo) { const p = crear('div', 'etiqueta', j.gt + ' · subiendo'); poner(p, x, y - 34, { opacity: .8 }); sprites.push(p); continue; }
        const s = sprite(j.sentado, x, y, alto, {
          etiqueta: j.gt,
          clic: async () => {
            s.cuadro(2); sonar(700, .08, 900);
            const r = await dialogo(j.gt, j.saludo, [['Viajar con ' + j.gt, 'si'], ['Seguir mirando', 'no']], j.cara);
            s.cuadro(null); if (r === 'si') res(j);
          },
        });
        sprites.push(s);
      }
      const nav = poner(crear('div'), 50, 6, { transform: 'translateX(-50%)', display: 'flex', gap: '8px' });
      const atras = crear('button', '', '← Fila anterior'), adelante = crear('button', 'principal', 'Fila siguiente →');
      atras.disabled = fila === 0; adelante.disabled = fila === filas - 1;
      atras.onclick = () => mover(-1); adelante.onclick = () => mover(1);
      nav.append(atras, crear('span', 'etiqueta', 'Fila ' + (fila + 1) + ' de ' + filas), adelante); sprites.push(nav);
      nav.lastChild.previousSibling.style.transform = 'none';
    };
    const mover = async d => {
      fila += d; sonar(260, .2, 200);
      fondo.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)', filter: 'blur(3px)' }, { transform: 'scale(1)' }], { duration: 700, easing: 'ease-in-out' });
      capa.animate([{ opacity: 1 }, { opacity: 0, offset: .45 }, { opacity: 0, offset: .55 }, { opacity: 1 }], 700);
      await espera(330); pintar();
    };
    pintar(); cartel('Elegí con quién viajar', 2200);
  });
  estado.jugador = elegido; return vuelo();
}

// ── 3. Vuelo y aterrizaje (clic en la persiana) ──
async function vuelo() {
  await corte(); limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/cabina.webp'); fondo.style.filter = 'blur(10px) brightness(.35)'; abrir();
  const v = poner(crear('div', 'ventana clic'), 50, 50, { width: '30%', height: '62%', transform: 'translate(-50%,-50%)', background: '#c9cfdb' });
  const cielo = crear('div'); Object.assign(cielo.style, { position: 'absolute', inset: 0, background: 'url(https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/panorama-costa.webp) 0 50%/auto 100%', transform: 'translateY(-100%)', transition: 'transform 1.2s cubic-bezier(.3,.1,.2,1)' });
  v.appendChild(cielo); cartel('Tocá la ventanilla', 2000);
  await new Promise(r => v.onclick = r); sonar(220, .6, 160);
  cielo.style.transform = 'translateY(0)';
  cielo.animate([{ backgroundPosition: '0% 50%', transform: 'translateY(0) scale(1)' }, { backgroundPosition: '60% 50%', transform: 'translateY(0) scale(1.35)' }], { duration: 5200, easing: 'ease-in-out', fill: 'forwards' });
  await espera(1300); await dialogo(estado.jugador.gt, 'Mirá eso. Río de Janeiro. Esta noche entrenamos en el predio.', [['Bajar del avión']], estado.jugador.cara);
  return dia();
}

// ── 4. Día en la playa 360 (playa.js) ──
async function dia() {
  await corte('Día ' + estado.dia + ' · Copacabana'); limpiar(); fondo.style.backgroundImage = ''; hud('Día ' + estado.dia + ' · Playa'); abrir();
  await diaPlaya(estado.jugador);
  return noche();
}

// Buscar en la arena: montículos que se cavan con un clic; el objeto buscado aparece después del tercero.
async function buscar(p) {
  const lugares = [[30, 80], [44, 88], [58, 79], [70, 90], [83, 81], [52, 70]];
  const extras = OBJETOS.filter(o => o.id !== p.objeto && !estado.mochila.includes(o)).sort(() => Math.random() - .5);
  let cavados = 0;
  await new Promise(res => lugares.forEach(([x, y]) => {
    const m = poner(crear('div', 'monticulo clic'), x, y);
    m.setAttribute('role', 'button'); m.title = 'Cavar';
    m.onclick = async () => {
      if (m.classList.contains('cavado')) return; m.classList.add('cavado'); cavados++; chispas(x, y, 14, ['#f3c27a', '#c9853f', '#fff1c9']); sonar(180, .15, 90);
      const toca = cavados >= 3 && Math.random() < .5 || cavados === lugares.length - 1;
      const o = toca ? OBJETOS.find(o => o.id === p.objeto) : extras.pop();
      if (!o) return;
      const img = poner(crear('img', 'objeto'), x, y - 2); img.src = o.img; img.alt = o.nombre;
      if (toca) { sonar(784, .3, 1046); cartel('¡La encontraste!', 1400, 'var(--oro)'); await espera(900); lugares.length = 0; res(); return; }
      estado.mochila.push(o); hudMochila();
      cartel(o.nombre, 1000); setTimeout(() => img.animate([{ opacity: 1 }, { opacity: 0, transform: 'translate(-50%,-160%)' }], 700).onfinish = () => img.remove(), 700);
    };
  }));
}

// ── 5. Noche en el predio: tiros libres + desafío para descansar ──
async function noche() {
  const j = estado.jugador, p = j.problemas[(estado.dia - 1) % j.problemas.length];
  // El predio 360 (predio.js): tiros libres, cameos y tarjetas brillantes; termina cuando el jugador se va a descansar.
  await corte('Noche · Predio de entrenamiento'); limpiar(); fondo.style.backgroundImage = ''; hud('Noche ' + estado.dia + ' · Predio'); abrir();
  await predio(j);
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/predio-noche.webp');
  await dialogo(j.gt, p.noche, [['Ayudarlo']], j.cara);
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/predio-noche.webp'); fondo.style.filter = 'blur(4px) brightness(.45)';
  await fichas();
  await corte(j.gt + ' se va a dormir');
  estado.dia++;
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/playa-dia.webp'); abrir();
  const r = await dialogo('Día ' + estado.dia, 'Mañana ' + j.gt + ' va a tener otro problema. (Piloto: los días siguientes se suman cuando se apruebe.)', [['Jugar de nuevo', 'otra'], ['Elegir otro jugador', 'cabina']]);
  if (r === 'otra') { estado.dia = 1; estado.mision = null; estado.mochila = []; guardar(); return dia(); }
  estado.dia = 1; estado.mision = null; estado.mochila = []; guardar(); return cabina();
}

// Ordenar las fichas del plantel por número antes de dormir.
async function fichas() {
  const lista = JUGADORES.slice().sort(() => Math.random() - .5), orden = JUGADORES.map(x => x.num).sort((a, b) => a - b);
  let k = 0;
  const caja = poner(crear('div'), 50, 55, { transform: 'translate(-50%,-50%)', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', width: '86%' });
  cartel('Ordenalas del número más chico al más grande', 2600);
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
if (new URLSearchParams(location.search).has('predio')) { estado.jugador = JUGADORES.find(j => j.listo); estado.mision = null; noche(); }
else if (new URLSearchParams(location.search).has('playa')) { estado.jugador = JUGADORES.find(j => j.listo); estado.mision = null; dia(); }
else if (g?.gt && g.mision && JUGADORES.find(j => j.gt === g.gt)?.listo) {
  estado.jugador = JUGADORES.find(j => j.gt === g.gt); estado.dia = g.dia || 1; estado.mision = g.mision;
  estado.mochila = (g.mochila || []).map(id => OBJETOS.find(o => o.id === id) || { id, nombre: id === 'cargador' ? 'Cargador portátil' : id, texto: '' });
  limpiar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/playa-dia.webp'); fondo.style.filter = 'blur(6px) brightness(.5)';
  dialogo('Verano en Río', 'Tenés una partida empezada con ' + g.gt + '.', [['Seguir', 'seguir'], ['Empezar de nuevo', 'nueva']]).then(r => {
    fondo.style.filter = '';
    if (r === 'seguir') return dia();
    estado.mision = null; estado.mochila = []; estado.dia = 1; guardar(); intro();
  });
} else intro();
