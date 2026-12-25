// El día en la playa: mundo 360 con todo el plantel, misión principal encadenada y misiones de figuritas.
import { iniciar, detener, escuchar, poner, vaciar, cam, setObjetivo, objetivo, mirarA, distancia, ORILLA, reaccionar, globo, alCuadro } from './mundo.js';
import { dialogo, cartel, sonar, estado, guardar, hudMision, hudMochila, prenderSonido, etapa, botonViaje } from './verano.js';
import { ponerTema, pedirTema } from './sonido.js';
import { JUGADORES, OBJETOS } from './datos.js';
import { tiro, ultimaSerie } from './tiro.js';
import { brillo, mostrarFigurita } from './brillos.js';
import { jueguito } from './jueguito.js';
import { futvoley } from './futvoley.js';
import { desborde } from './desborde.js';
import { tabla as tablaRecords } from './records.js';
import { abrirCompetencia } from './competencia.js';
import { secreto as secretoComun } from './secretos.js';
import { armarRivales } from './rivales.js';
import { armarVoladores } from './voladores.js';
import { armarDia2 } from './dia2.js';
import { armarDia3 } from './dia3.js';
import { alejarseDe, hallazgo } from './hallazgo.js';

const L = (gt, n = 3) => Array.from({ length: n }, (_, i) => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/lugar-${gt}-${i + 1}.webp`);
const U = n => [`https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/u-${n}.webp`];
const J = gt => JUGADORES.find(j => j.gt === gt);
const JUAN = 'Juan_Martinez4', TIAO = 'Tião';
const espera = ms => new Promise(r => setTimeout(r, ms));
let armado = false;
// Juegos de la surfista de la orilla (opciones que pidió Juan, 2026-12-23).
const SURF = [
  ['¡Sí! Me encanta', 'surf/'], // nuestro surf (verano/surf/), con el jugador que estás usando
  ['Prefiero algo más rápido', 'jetski/'], // nuestro jetski (topsecret.ar/verano/jetski/, adaptación de Antalya Jet Ski Run con permiso del autor, 2026-12-24)
  // 2026-12-24: Juan pidió ocultar las otras dos hasta adaptarlas (permiso de los autores ya dado):
  // ['Odio la playa', 'https://claude.ai/artifact/RcbnU7bwzvEfy3DLerYxSz'],
  // ['Odio caminar', 'https://wingsuit-simulator.vercel.app/'],
];
let surfPregunta = null, surfVigia = false;
const PANO = { panorama: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/panorama-360.webp', linea: 1, vert: .85, giro: 1.6621 }; // ver armar-panorama.mjs

// Si todavía no está la ilustración: silueta con el número (para poder probar el mundo antes de tener todo).
const silueta = (num, color = '#0d1a30') => (c, p, t, w, h, y0) => {
  const x = p.x; c.fillStyle = color; c.beginPath(); c.ellipse(x, y0 + h * .1, h * .07, h * .09, 0, 0, 7); c.fill();
  c.beginPath(); c.roundRect(x - h * .11, y0 + h * .2, h * .22, h * .42, h * .05); c.fill();
  c.fillStyle = '#ffcf53'; c.fillRect(x - h * .1, y0 + h * .6, h * .2, h * .15);
  c.fillStyle = '#0d1a30'; c.fillRect(x - h * .08, y0 + h * .75, h * .06, h * .25); c.fillRect(x + h * .02, y0 + h * .75, h * .06, h * .25);
  if (num != null) { c.fillStyle = '#ffcf53'; c.font = `900 ${h * .12}px system-ui`; c.textAlign = 'center'; c.fillText(num, x, y0 + h * .48); }
};
const bulto = col => (c, p, t, w, h, y0) => { c.fillStyle = col; c.beginPath(); c.roundRect(p.x - w / 2, y0, w, h, 6); c.fill(); };

// ── Utilería (posiciones en metros; z+ = mar) ──
const UTILERIA = [
  ['sombrilla', -1, 7.2, 2.4], ['toalla', -2.6, 6.4, .75], ['heladerita', .4, 6.3, .5],
  ['arco', 10, 10.5, 2.1], ['red', -16, 4.5, 2.5], ['barraca', -8, -12, 3.4], ['carrito', 4, -9, 1.9],
  ['torre', -24, 11, 3.8], ['castillo', 20, 10, .9], ['parada', 12, -19.5, 2.7], ['cartel', 15, -3, 1.4],
  ['sombrilla-verde', 6.4, -5, 2.4], ['tabla', -11, 12, 2.1], ['cocos', -6.2, -10.6, .55], ['parlante', 17, .8, .75],
  ['mesa', -10.5, -9.5, .95], ['sombrilla', 24, 3, 2.4], ['sombrilla-verde', -26, 0, 2.4], ['toalla', 23, 4, .75], ['reposera', -27, .8, 1],
  ['sombrilla', 30, -8, 2.4], ['sombrilla-verde', -30, -10, 2.4], ['tabla', 26, 12.5, 2.1],
];
// Agregados después de las palmeras (sus índices quedan guardados en m.toques: no se corren).
const EXTRA = [['pizarra', 14.9, 2.7, 1.7]]; // la pizarra de récords de la competencia, al lado de fedeavv9 (2026-12-24)
const PALMERAS = [-32, -21, -9, 4, 18, 30].map(x => ['palmera', x, -24 + Math.sin(x) * 1.5, 7.5]);
const COLOR = { sombrilla: '#28396e', 'sombrilla-verde': '#2f8f5a', toalla: '#ff6a4d', heladerita: '#3d6fd9', arco: '#ffffff', red: '#e9e2cf', barraca: '#9a6a3c', carrito: '#d9d4c3', torre: '#e9e2cf', castillo: '#e7b36f', parada: '#6a7a94', cartel: '#9a6a3c', tabla: '#ffcf53', cocos: '#5d9a3c', parlante: '#1c2140', mesa: '#f2f2f2', reposera: '#28396e', palmera: '#3d7a3c' };

const SOLIDO = { barraca: 2.6, torre: 1.8, parada: 1.8, red: 1.2, carrito: 1.1, arco: 1.4, mesa: .9, castillo: .9 };
// Montículos para cavar: algunos esconden objetos.
const MONTICULOS = [[4.5, -2.5], [8.5, -6.5], [3, -7], [-4, 2], [12, 4], [-13, -3], [19, -6], [-20, 8], [7, 12], [-6, 10.5], [24, -12], [-15, -14]];

export async function dia(jugador) {
  const m = estado.mision ||= { paso: 0, figuritas: [], cavados: [], colectivo: false };
  m.secretos ||= []; m.leyendas ||= []; m.toques ||= {};
  // Cada día tiene su misión, en un ciclo de tres: la cinta del capitán (d1), la pelota firmada (d2, dia2.js) y los mejores
  // de verdad: nico99 y coco (d3, dia3.js). m.cadena marca cuál se está jugando; si no coincide (día nuevo), arranca
  // de cero. Partidas viejas sin m.cadena en d1 siguen donde estaban. (Hasta 2026-12-16 el ciclo era de dos días.)
  // Cada misión se juega una sola vez (etapa() en verano.js); después del día 3, 'libre': sin misión, con el pase del 583.
  const et = etapa(), libre = et === 3, cadena = libre ? 'libre' : ['d1', 'd2', 'd3'][et];
  if (m.cadena !== cadena) { if (m.cadena || cadena !== 'd1') { m.paso = cadena === 'd1' ? 0 : libre ? 99 : 8; m.p2 = 0; m.p3 = 0; } m.cadena = cadena; }
  let destino = null;
  const cv = document.querySelector('#mundo');
  iniciar(cv, PANO);
  if (!armado) { escuchar(); armado = true; }
  vaciar(); cam.x = 0; cam.z = 0; cam.yaw = 0; cam.pausa = false;

  const PROP = {};
  [...UTILERIA, ...PALMERAS, ...EXTRA].forEach(([n, x, z, alto], k) => { const o = poner({ x, z, alto, frames: U(n), dibujo: bulto(COLOR[n] || '#888'), ancho: n === 'palmera' ? .5 : 1, sinSombra: n === 'toalla', solido: SOLIDO[n] ?? (alto > 1.5 ? .8 : 0), alcance: n === 'palmera' ? 7 : 5, clic: o => tocar(n, o, k) }); (PROP[n] ||= []).push(o); });
  const yo = jugador;

  // Gente que pasa (NPC): caminan de punta a punta.
  const GENTE = [['vendedor', 2, 1.75, .9], ['surfista', 12.5, 1.8, 1.2], ['senora', -16, 1.6, .6], ['chica', 8, 1.7, 1.6], ['senor', -2, 1.75, .7]];
  GENTE.forEach(([g, z, alto, vel], i) => poner({
    x: -30 + i * 13, z, alto, frames: [`https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/g-${g}.webp`], dibujo: silueta(null, '#5a4a6a'), salto: 7, dir: i % 2 ? 1 : -1,
    mover: (o, t, dt) => { o.x += o.dir * vel * dt; if (Math.abs(o.x) > 32) o.dir *= -1; o.espejo = o.dir < 0; },
    clic: () => { RV.evento('hablo-' + g); return hablar(g === 'vendedor' ? 'Vendedor' : 'Bañista', CHARLA_GENTE[g]); },
  }));
  // Pedido de Juan (2026-12-23): al llegar al agua, una surfista pregunta si te gusta surfear; cada respuesta abre otro
  // juego en una pestaña nueva (juegos de terceros: solo se enlazan, no se copian). Una vez por visita a la playa; vuelve a
  // preguntar si te alejás de la orilla y volvés.
  surfPregunta = { armada: true };
  if (!surfVigia) { surfVigia = true; alCuadro.push(() => {
    const s = surfPregunta; if (!s) return;
    if (cam.z < ORILLA - 5) { s.armada = true; return; }
    if (!s.armada || cam.z < ORILLA - .8 || cam.pausa || !document.querySelector('#dialogo').hidden) return;
    s.armada = false;
    hablar('Surfista', '¿Te gusta surfear?', SURF.map(([t]) => [t]), null, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/g-surfista.webp']).then(r => {
      let url = SURF.find(([t]) => t === r)?.[1]; if (!url) return;
      if (url === 'surf/' || url === 'jetski/') url += '?jugador=' + encodeURIComponent(yo.gt);
      window.open(url, '_blank', 'noopener');
    });
  }); }

  // ── El plantel en su lugar ──
  const P = {};
  const jug = (gt, x, z, extra = {}) => P[gt] = poner({ x, z, alto: 1.8, frames: L(gt), dibujo: silueta(J(gt)?.num), nombre: gt, radar: '#9fb3d9', solido: .6, alcance: 4, clic: () => charla(gt), ...extra });
  jug('Ivan_Cabj_La12', 10, 9.6, { frames: ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/arquero-playa-1.webp'], cuadros: 1 });
  jug('RS32-DaniStone', -9, 13.6);
  jug('Guiidow', -17.8, 4.2); jug('rivarola90', -14.2, 4.2, { t0: .6, frames: ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/lugar-rivarola90-2.webp', 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/lugar-rivarola90-3.webp', 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/lugar-rivarola90-3.webp'] });
  jug('fedeavv9', 16, .2);
  jug('BlackPanther-CG', 6, -4.2, { alto: 1.45 });
  jug('Huber236', -6.4, -9.8);
  jug('Starkhei', -3.8, -10.8); // al lado de su amigo Huber236, con el paquete de alfajores vacío
  jug('Cabers14', -18, -7, { salto: 9, ritmo: .35 });
  jug('Nahuel-Perez-1', 8.2, -5.6); // al lado de la reposera de su amigo BlackPanther-CG (Pantera), cuidándosela
  jug('TP-MADLIONSYT', 6.6, 11.6); // cerca del arco de Ivan_Cabj_La12: jugaron juntos hace dos años
  jug('menardi__14', 12, -18.2);
  jug('Daniel Osvaldo9', .5, -15.5);
  jug('gualichoo', -24, -16, { cuadros: 2, ritmo: .35 }); // corre de perfil con la pelota (cuadros 1 y 2); el 3 es el festejo
  // zPibu__ volvió al plantel, pero en la playa sigue siendo la leyenda escondida de la mesa de truco; solo si se juega con él está a la vista.
  if (yo.gt === 'zPibu__') jug('zPibu__', -10.4, -7.4, { frames: [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/ex-zPibu__-${n}.webp`) });
  const nene = poner({ x: 19, z: 9, alto: 1.15, frames: ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/g-nene.webp'], dibujo: silueta(null, '#7a5a3a'), nombre: 'Nene del castillo', radar: '#9fb3d9', alcance: 4, clic: () => charlaNene() });
  jug(JUAN, -2.2, 5.6, { clic: () => charlaJuan() });
  // El elegido está en su lugar de siempre, marcado en dorado.
  Object.assign(P[yo.gt], { radar: '#ffcf53' });
  // Si se juega con Iván, en el arco de los penales ataja Tião, el arquero de la playa.
  const esIvan = yo.gt === 'Ivan_Cabj_La12';
  const tiao = esIvan ? poner({ x: 12.2, z: 9.2, alto: 1.8, frames: ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/arquero2-playa-1.webp'], cuadros: 1, dibujo: silueta(null, '#3a6a2a'), nombre: 'Tião · arquero de la playa', radar: '#9fb3d9', solido: .6, alcance: 4, clic: () => charla(TIAO) }) : null;
  const ARQ = esIvan ? TIAO : 'Ivan_Cabj_La12';
  P[TIAO] = tiao;

  // Montículos.
  const monts = MONTICULOS.map(([x, z], i) => poner({
    x, z, alto: .16, ancho: 3, sinSombra: true, radar: null, alcance: 3, brilla: false, cursor: 'pala',
    // Camuflado: apenas una lomita del color de la arena, con una sombrita de un lado; el pozo cavado sí se nota.
    dibujo: (c, p, t, w, h, y0) => {
      const cav = m.cavados.includes(i);
      if (cav) { c.fillStyle = 'rgba(120,75,35,.55)'; c.beginPath(); c.ellipse(p.x, y0 + h, w * .3, h * .5, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(230,175,105,.9)'; c.beginPath(); c.ellipse(p.x + w * .28, y0 + h * .85, w * .16, h * .45, 0, Math.PI, 0); c.fill(); return; }
      c.fillStyle = 'rgba(190,130,70,.22)'; c.beginPath(); c.ellipse(p.x + w * .06, y0 + h * .95, w * .5, h * .35, 0, 0, Math.PI); c.fill();
      c.fillStyle = 'rgba(246,206,150,.55)'; c.beginPath(); c.ellipse(p.x - w * .04, y0 + h * .9, w * .46, h * .7, 0, Math.PI, 0); c.fill();
    },
    clic: o => cavar(i, o),
  }));
  const CONTENIDO = { 5: 'ojota', 4: 'vincha', 7: 'guante', 9: 'celular' };
  // Brillan de vez en cuando los que esconden algo (y, mientras se busca el termo, los de las sombrillas).
  const brillos = () => monts.forEach((o, i) => { o.brilla = !m.cavados.includes(i) && (!!CONTENIDO[i] || (m.paso === 2 && Math.hypot(o.x - 6, o.z + 4.6) < 9)); });
  brillos();

  // ── Leyendas: ex jugadores de vacaciones, escondidos hasta que algo los hace aparecer ──
  const LEY = {};
  const leyenda = (gt, x, z, extra = {}) => LEY[gt] = poner({ x, z, alto: 1.8, frames: [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/ex-${gt}-${n}.webp`), dibujo: silueta(null, '#3a2a5a'), nombre: gt + ' · leyenda', radar: '#c58bff', solido: .6, alcance: 4, oculto: !m.leyendas.includes(gt), clic: () => charlaLeyenda(gt), ...extra });
  leyenda('Lautavester7', 24.6, 11.8);
  leyenda('cansitrGd22_', 18.6, 1.6, { salto: 6, ritmo: .5 });
  leyenda('zPibu__', -11.8, -8.6, m.pibuVolvio ? { oculto: true } : {}); // pedido de Juan (2026-12-24): una vez que lo ves en el predio, de la playa se va
  leyenda('Zurdo-_CABJ12', -24, 10.8, { sobre: 1.75, alto: 1.7 });
  // Figuras de otros clubes de Primera de VPN: aparecen cuando pasa algo en la playa (ver rivales.js).
  const RV = armarRivales({ m, penales });
  // Secretos: lista y total en secretos.js (los del predio cuentan en el mismo total).
  const secreto = id => secretoComun(id, x => RV.evento('sec-' + x));
  armarVoladores({ secreto }); // lo que vuela y flota, todo tocable
  async function aparecer(gt, texto) {
    const o = LEY[gt]; if (!o.oculto) return;
    if (texto) globo(o, texto, 2600);
    o.oculto = false; reaccionar(o); m.leyendas.push(gt); secreto('ley-' + gt);
    cam.pausa = true; await mirarA(o, 600); cam.pausa = false;
    cartel('¡Apareció ' + gt + '!', 1800, '#c58bff');
  }
  const cuenta = id => (m.toques[id] = (m.toques[id] || 0) + 1);
  const azar = l => l[Math.floor(Math.random() * l.length)];
  async function tocar(n, o, k) {
    reaccionar(o); sonar(320 + Math.random() * 200, .05);
    const c = cuenta(n + k);
    switch (n) {
      case 'sombrilla': return globo(o, azar(['Fresquito acá abajo.', 'Azul y dorada: alguien del club la eligió.', 'Si la girás, cae arena. No la gires.']));
      case 'sombrilla-verde': return globo(o, azar(['Esta no es nuestra. Igual da sombra.', 'Verde y blanca. De otro club, seguro.']));
      case 'reposera': return globo(o, 'Reposera libre. La de BlackPanther-CG está ocupada hace tres horas.');
      case 'toalla': if (secreto('toalla')) return globo(o, 'Una toalla con "J.M. 6" bordado en dorado. La del capitán.'); return globo(o, 'La toalla del capitán.');
      case 'heladerita': if (secreto('heladerita')) return globo(o, 'Adentro: agua, hielo y un alfajor de dulce de leche traído de Argentina. Contrabando.'); return globo(o, 'Agua fría. El alfajor ya no está.');
      case 'arco': return globo(o, 'El arco de Ivan_Cabj_La12. La red está remendada con cinta.');
      case 'red': return globo(o, 'Futvóley a 10 puntos. Hablá con Guiidow o rivarola90.');
      case 'barraca': return globo(o, azar(['Kiosquero: ¡Coco gelado! ¡Biscoito Globo!', 'Kiosquero: Ese de la barba (Huber236) ya va por el tercer coco.', 'Kiosquero: El uruguayo amigo del de los cocos me preguntó si vendo alfajores. No vendo.', 'Kiosquero: ¿Top Secret? Los vi en la tele. Bah, en Twitch.']));
      case 'carrito': if (c >= 2) RV.evento('carrito-2'); return globo(o, 'Mate gelado con limón. El vendedor anda por la orilla gritando.');
      case 'cocos': return globo(o, 'Cocos verdes. Pesan más de lo que parece.');
      case 'mesa':
        if (yo.gt === 'zPibu__') {   // jugando con Pibu no aparece él mismo: la mesa es la suya y el secreto cuenta igual
          if (c >= 2 && !m.leyendas.includes('zPibu__')) { m.leyendas.push('zPibu__'); secreto('ley-zPibu__'); }
          return globo(o, 'Tu mesa de truco. El mazo sigue ahí, esperando a alguien que se anime.');
        }
        if (m.pibuVolvio) return globo(o, 'La mesa de truco quedó vacía. zPibu__ volvió al plantel: ahora está en el predio.');
        if (c === 1) return globo(o, 'Una mesa con un mazo de truco a medio jugar. Falta un jugador.');
        return aparecer('zPibu__', '¡Ese truco es mío! No toques las cartas.');
      case 'torre':
        if (D2 && await D2.enTorre(o)) return;
        if (c === 1) return globo(o, 'Arriba de la torre se escucha a alguien roncando…');
        return aparecer('Zurdo-_CABJ12', '¡Eh! ¿Quién golpea? Estaba de guardavidas… bueno, durmiendo.');
      case 'tabla':
        if (k === UTILERIA.findIndex(u => u[0] === 'tabla' && u[1] === 26)) { if (c === 1) return globo(o, 'Tabla de surf mojada: alguien acaba de salir del agua.'); return aparecer('Lautavester7', '¡Esa tabla es mía! Esperá que me saco el agua de los oídos.'); }
        return globo(o, 'Una tabla de surf. Nadie del plantel sabe surfear. Todavía.');
      case 'parlante':
        // El parlante de Tacet Sin: le pedís un tema (o "Sorpresa") y suena desde acá. En la lista está el link a su YouTube.
        { prenderSonido(); const el = await pedirTema({ dice: 'My speaker, your call. Pick one.' }); if (!el) return;
          globo(o, '♪ ♫ ♪', 2000); ponerTema({ x: o.x, z: o.z }, { slug: el.slug }).then(t => t && globo(o, '♪ ' + t.titulo + ' · Tacet Sin', 3200)); }
        if (c >= 2) setTimeout(() => aparecer('cansitrGd22_', '¡Esa canción! No me puedo quedar quieto.'), 1200);
        return;
      case 'castillo':
        if (c >= 4 && secreto('castillo')) return globo(o, 'En la torre más alta del castillo hay una banderita negra y dorada. El nene es hincha.');
        return globo(o, azar(['Un castillo enorme. No lo pises.', 'Tiene foso y todo.', 'El nene te mira: no lo toques.']));
      case 'parada':
        m.colectivo = true; guardar();
        if (libre) {
          const r = await hablar('Parada del 583', 'Línea 583 — Predio de entrenamiento. Con el pase libre del club subís cuando quieras.', [['Ir al predio', 'si'], ['Después', 'no']]);
          if (r === 'si') { sonar(180, .5, 120); destino = 'predio'; fin(); }
          return;
        }
        if (secreto('parada')) return globo(o, 'Cartel de la parada: "Línea 583 — Predio de entrenamiento". El colectivo de menardi__14.');
        return globo(o, 'Línea 583 — Predio.');
      case 'pizarra': return abrirCompetencia('surf');
      case 'cartel':
        if (secreto('cartel')) return globo(o, '"Prohibido jugar a la pelota". Alguien tachó "Prohibido" y escribió "Obligatorio".');
        return globo(o, '"Obligatorio jugar a la pelota."');
      case 'palmera':
        if (c === 3) { o.coco = true; sonar(140, .3, 60); if (secreto('coco')) return globo(o, '¡Pum! Se cayó un coco al lado tuyo. Casi.'); }
        return globo(o, c < 3 ? azar(['Tiene cocos arriba. ¿Le pegás de nuevo?', 'Se mueve un poco…']) : 'Ya no le quedan cocos al alcance.');
    }
  }
  const HISTORIA = {
    'Lautavester7': ['¡Capitán! ¿Ustedes acá? Vine a surfear y a olvidarme del fútbol… mentira, no me olvido nunca.', '¿Te acordás de mayo de 2025? Salimos campeones y ascendimos a Primera de VPN. Y la temporada siguiente, ya en Primera, quedé en el Equipo de la Temporada con 41 goles.', 'Decile a los pibes que sigan así. Y que Iván no ataja nada.'],
    'cansitrGd22_': ['¡Qué casualidad! Yo de vacaciones y ustedes de pretemporada.', 'Yo jugué el torneo del ascenso, el que ganamos en mayo de 2025 para subir a Primera de VPN. Ese torneo metí 64 goles y 22 asistencias: Equipo de la Temporada, con Lauta y BlackPanther.', 'Si necesitan un 9 para el futvóley, ya saben dónde estoy: al lado del parlante.'],
    'zPibu__': ['Fui el coordinador: listas, horarios, quién podía jugar y quién no. Y volví: otra vez en el plantel, ahora con el 30. Hasta en la playa organizo el truco.', 'La noche que ascendimos a Primera de VPN, en mayo de 2025, el Discord explotaba. Campeones. No me lo olvido más.', 'Nos vemos en el próximo partido, que ahora juego. Y que alguien me devuelva el 4 de copas.'],
    'Zurdo-_CABJ12': ['De guardavidas no sirvo, vine a tomar sol a la torre. No le digas a nadie.', 'Pero el ascenso a Primera de VPN… campeones en mayo de 2025. Todavía lo grito cuando me acuerdo.', 'Aguante Top Secret. Ahora dejame dormir.'],
  };
  async function charlaLeyenda(gt) {
    const o = LEY[gt]; o.fijo = 2; cam.pausa = true; await mirarA(o, 450);
    const b = [`https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/ex-${gt}-3.webp`];
    // La historia del ascenso, la primera vez; después, directo al desafío por la carta secreta.
    if (!(m.figusLeyenda ||= []).includes(gt)) {
      for (const [k, t] of HISTORIA[gt].entries()) { cam.pausa = true; await dialogo(gt + ' · leyenda del club', t, [[k < HISTORIA[gt].length - 1 ? 'Seguí' : 'Un abrazo']], '', b); }
      m.figusLeyenda.push(gt); guardar(); hudMochila();
      await mostrarFigurita(gt, { tipo: 'leyenda', img: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/ex-${gt}-1.webp`, sub: 'Leyenda del club' });
    }
    cam.pausa = true; await RV.retoLeyenda(gt, '', b);
    cam.pausa = false; o.fijo = null;
  }
  if (!m.ayudaVista) {
    m.ayudaVista = true; guardar();
    // solo si no hay otro diálogo abierto (no corta una charla que ya empezó)
    const ayuda = () => document.querySelector('#dialogo').hidden ? document.querySelector('#hud-ayuda')?.click() : setTimeout(ayuda, 1500);
    setTimeout(ayuda, 2600);
  }

  // ── Diálogos y misión ──
  let fin; const terminado = new Promise(r => fin = r);
  if (libre) botonViaje('Ir al predio', () => { destino = 'predio'; fin(); });
  const cara = gt => J(gt)?.ficha || '';
  // Bustos que mueven la boca (lote B); mientras tanto, el cuadro 1 de su lugar, quieto.
  const busto = gt => J(gt)?.busto || (gt === 'Ivan_Cabj_La12' ? ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/arquero-playa-1.webp'] : gt === TIAO ? ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/arquero2-playa-1.webp'] : [(P[gt]?.frames || L(gt))[2]]);
  async function hablar(quien, texto, botones, gt, b) { cam.pausa = true; const r = await dialogo(quien, texto, botones, gt ? cara(gt) : '', gt ? busto(gt) : b || null); cam.pausa = false; return r; }
  const meta = (o, txt) => { setObjetivo(o); hudMision(txt); };
  const figurita = gt => { RV.evento('fig-' + gt); if (m.figuritas.includes(gt)) return; m.figuritas.push(gt); hudMochila(); guardar(); return mostrarFigurita(gt); };
  const tengo = id => estado.mochila.some(o => o.id === id);
  const dar = id => { const i = estado.mochila.findIndex(o => o.id === id); if (i >= 0) estado.mochila.splice(i, 1); hudMochila(); };
  // D2 = la misión del día que no es la de la cinta (día 2 o día 3); misma forma en los dos.
  const D2 = cadena === 'd2' ? armarDia2({ m, P, nene, PROP, hablar, meta, figurita, fin }) : cadena === 'd3' ? armarDia3({ m, P, hablar, meta, figurita, fin, penales }) : null;
  // Pase libre: los del día 3 se quedan en la playa (sin misión, con lo que dicen después de los desafíos).
  if (libre) armarDia3({ m, P, hablar, meta, figurita, fin, penales, hecho: true });

  async function cavar(i, o) {
    if (m.cavados.includes(i)) return cartel('Ya cavaste acá', 900);
    // Primero un paso atrás mirando la lomita (si no, la cámara queda encima del pozo y no se ve lo que sale).
    const pausa = cam.pausa; cam.pausa = true;
    try {
    await alejarseDe(o);
    m.cavados.push(i); sonar(180, .15, 90); reaccionar(o); setTimeout(brillos, 50); if (m.cavados.length >= 3) RV.evento('cavar-3');
    // El termo sale en el segundo montículo vacío que se cava cerca de las sombrillas de BlackPanther-CG (o en el último que quede).
    let termo = false;
    if (m.paso === 2 && !CONTENIDO[i] && Math.hypot(o.x - 6, o.z - 4.6 * -1) < 9) {
      m.pozosTermo = (m.pozosTermo || 0) + 1;
      const quedan = monts.filter((q, k) => !m.cavados.includes(k) && !CONTENIDO[k] && Math.hypot(q.x - 6, q.z + 4.6) < 9).length;
      termo = m.pozosTermo >= 2 || quedan === 0;
    }
    const id = termo ? 'termo' : CONTENIDO[i];
    if (!id) { globo(o, ['Arena y nada más.', 'Un caracol. Lindo, pero no.', 'Una tapita de gaseosa.'][i % 3], 1800); return; }
    const obj = OBJETOS.find(x => x.id === id); estado.mochila.push(obj); guardar();
    sonar(784, .3, 1046);
    const c = o.caja; await hallazgo(obj.img, obj.nombre, c ? { x: (c.x0 + c.x1) / 2, y: c.y1 - 6 } : null);
    hudMochila();
    if (termo) { m.paso = 3; meta(P['BlackPanther-CG'], 'Llevale el termo a BlackPanther-CG'); }
    } finally { cam.pausa = pausa; }
  }

  const PASOS = [
    () => meta(P[JUAN], yo.gt === JUAN ? `Hablá con ${JUAN}` : `El capitán busca algo: hablá con ${JUAN}`),
    () => meta(P['RS32-DaniStone'], 'Buscá a RS32-DaniStone en la orilla'),
    () => meta(P['BlackPanther-CG'], 'Pedile el cargador a BlackPanther-CG'),
    () => meta(null, 'Encontrá el termo: está enterrado cerca de las sombrillas'),
    () => meta(P['BlackPanther-CG'], 'Llevale el termo a BlackPanther-CG'),
    () => meta(P['RS32-DaniStone'], 'Llevale el cargador a RS32-DaniStone'),
    () => meta(nene, 'Andá al castillo de arena'),
    () => meta(P[ARQ], esIvan ? 'Meté 3 penales de 5 contra Tião, el arquero de la playa' : 'Meté 3 penales de 5 contra Ivan_Cabj_La12'),
    () => meta(P[JUAN], `Devolvele la cinta a ${JUAN}`),
  ];
  // paso 2 = buscando termo usa el índice 3 de PASOS (los pasos de la misión y los textos van desfasados uno).
  const mostrarPaso = () => libre ? (setObjetivo(null), hudMision('Pase libre · récords y secretos, sin misiones')) : D2 ? D2.mostrarPaso() : (PASOS[{ 0: 0, 1: 1, 1.5: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8 }[m.paso]] || (() => meta(null, 'Recorré la playa')))();

  async function charlaJuan() {
    const yo = { gt: JUAN }; const o = P[JUAN]; o.fijo = 2; sonar(600, .06, 760);
    cam.pausa = true; await mirarA(o, 450);
    try {
    if (libre) {
      const r = await hablar(yo.gt, azar(['Tres días en Río y no paramos. Ahora la playa y el predio son nuestros: el 583 sale de la parada, allá atrás.', 'Si querés romper algún récord, la pizarra de la competencia la tiene fedeavv9.', '¿Te falta alguna figurita? Tocá Pistas, que ahí está todo.']), [['Dale', 'no'], ['Cambiar de jugador', 'cabina']], yo.gt);
      if (r === 'cabina') { destino = 'cabina'; fin(); }
      return;
    }
    if (D2) return await D2.charlaJuan();
    if (m.paso === 0) {
      await hablar(yo.gt, 'No encuentro la cinta de capitán. Me la saqué para meterme al mar y la dejé en la arena. Sin cinta no voy al predio esta noche.', [['Te ayudo']], yo.gt);
      await hablar(yo.gt, 'RS32-DaniStone estuvo sacando fotos toda la tarde en la orilla. Capaz que salió en alguna.', [['Voy a ver']], yo.gt);
      m.paso = 1; guardar(); mostrarPaso();
    } else if (m.paso === 7) {
      dar('cinta'); await figurita(JUAN);
      await hablar(yo.gt, '¡La cinta! Sos un crack. Ahora sí: a la noche, predio. Tiros libres con barrera.', [['Ir al predio']], yo.gt);
      fin();
    } else if (!m.rivalesVistos.includes('guille')) {
      await hablar(yo.gt, 'Ah, me olvidaba: anda por acá Guille, un amigo mío de hace años. Juega en Comunicaciones. Saludalo de mi parte.', [['Lo busco']], yo.gt);
      RV.evento('hablo-juan');
    } else await hablar(yo.gt, ['Sin la cinta no me siento capitán.', 'Fijate lo que dice Dani, es el que más ve.', 'Si la encontrás, te debo un asado.'][Math.floor(Math.random() * 3)], [['Sigo buscando']], yo.gt);
    } finally { o.fijo = null; }
  }
  async function charla(gt) {
    const o = P[gt]; o.fijo = o.f.length > 2 ? 2 : null; sonar(600, .06, 760); cam.pausa = true; await mirarA(o, 450);
    try {
      if (D2 && await D2.charla(gt)) return;
      if (gt === yo.gt && m.paso === 0) return await hablar(gt, `Che, el capitán anda dando vueltas por la arena buscando algo. Vamos a ver qué le pasa a ${JUAN}.`, [['Vamos']], gt);
      if (gt === TIAO) {
        if (m.paso === 6) {
          await hablar('Tião', 'Olha só: o goleiro de vocês quer bater pênalti? Três de cinco e o menino te dá a fita.', [['Patear']]);
          const ok = await penales(); if (ok) { estado.mochila.push(OBJETOS.find(x => x.id === 'cinta')); hudMochila(); m.paso = 7; guardar(); await hablar('Nene del castillo', '¡Uh, qué golazos! Tomá la cinta. Decile al capitán que me firme una foto.', [['Trato hecho']]); await figurita('Ivan_Cabj_La12'); return mostrarPaso(); }
          return hablar('Tião', 'Defendi! Quando quiser, a revanche.', [['Ok']]);
        }
        const r = await hablar('Tião', 'Sou o Tião, goleiro desta praia há vinte anos. Pênaltis? Ninguém me faz cinco de cinco.', [['Patear', 'si'], ['Después', 'no']]); if (r === 'si') await penales();
        return;
      }
      if (gt === 'RS32-DaniStone') {
        if (m.paso === 1) { await hablar(gt, 'Tengo una foto donde se ve algo amarillo en la arena… pero la cámara se quedó sin batería. BlackPanther-CG siempre anda con un cargador portátil.', [['Se lo pido']], gt); m.paso = 1.5; guardar(); return mostrarPaso(); }
        if (m.paso === 4) { await hablar(gt, 'Ahí prende. Mirá: un nene levanta una cinta amarilla y se la lleva al castillo de arena, allá a la derecha.', [['Voy al castillo']], gt); await figurita(gt); m.paso = 5; guardar(); return mostrarPaso(); }
        if (tengo('celular')) { dar('celular'); await hablar(gt, '¡Mi celular! Tenía la alarma de la noche. Lo pongo al sol a secar. Tomá, te debo una.', [['De nada']], gt); return figurita(gt); }
        return hablar(gt, 'La luz de esta hora es la mejor. Quedate quieto que te saco una.', [['Sonreír']], gt);
      }
      if (gt === 'BlackPanther-CG') {
        if (m.paso === 1.5) { await hablar(gt, 'El cargador te lo presto, pero ayudame vos: enterré el termo para que no se caliente y no me acuerdo en qué montículo. Está cerca de las sombrillas.', [['Lo busco']], gt); m.paso = 2; guardar(); return mostrarPaso(); }
        if (m.paso === 3 && tengo('termo')) { dar('termo'); estado.mochila.push({ id: 'cargador', nombre: 'Cargador portátil', texto: 'De BlackPanther-CG, para la cámara de Dani.' }); hudMochila(); await hablar(gt, 'Mi termo, hermano. Tomá el cargador. Y un mate, que te lo ganaste.', [['Gracias']], gt); await figurita(gt); m.paso = 4; guardar(); return mostrarPaso(); }
        if (m.paso > 3 && LEY['Lautavester7'].oculto) return hablar(gt, 'Me pareció ver a Lauta salir del agua con una tabla, allá a la derecha, cerca del castillo. ¿Será?', [['Voy a ver']], gt);
        if (m.paso !== 2 && !m.figuritas.includes('Nahuel-Perez-1') && yo.gt !== 'Nahuel-Perez-1') { m.pantera = true; guardar(); return hablar(gt, '¿Viste a mi amigo, el nuevo, el 3? El serio, el de la cabeza rapada. Le pedí que me cuide la reposera. Si te pregunta, decile que acá me dicen Pantera.', [['Le digo']], gt); }
        return hablar(gt, m.paso === 2 ? 'Cerca de las sombrillas, te digo. Cavá en los montículos.' : '¿Un mate? Acá a la sombra se está bárbaro.', [['Dale']], gt);
      }
      if (gt === 'Ivan_Cabj_La12') {
        if (tengo('guante')) { dar('guante'); await hablar(gt, '¡Mi guante! Unos chicos me lo escondieron. Ahora sí tengo el par… preparate.', [['Uh']], gt); await figurita(gt); m.ivanGuante = true; }
        if (m.paso === 6 && esIvan) return hablar(gt, 'Yo atajo, no pateo… salvo hoy. Tião, el de la playa, es el que tiene que atajar. Andá a hablarle.', [['Voy']], gt);
        if (m.paso === 6) {
          await hablar(gt, 'Así que le prometiste penales al nene. Tres de cinco. Ojo que te leo la carrera.', [['Patear']], gt);
          const ok = await penales(); if (ok) { estado.mochila.push(OBJETOS.find(x => x.id === 'cinta')); hudMochila(); m.paso = 7; guardar(); await hablar('Nene del castillo', '¡Uh, qué golazos! Tomá la cinta. Decile al capitán que me firme una foto.', [['Trato hecho']]); await figurita('Ivan_Cabj_La12'); return mostrarPaso(); }
          return hablar(gt, 'Te faltó. Cuando quieras, la revancha.', [['Ok']], gt);
        }
        if (!m.figuritas.includes('TP-MADLIONSYT') && yo.gt !== 'TP-MADLIONSYT' && !m.reencuentro) { m.reencuentro = true; guardar(); return hablar(gt, '¿Viste al de rulos, el 16? TP-MADLIONSYT. Jugamos juntos hace dos años. Se cree que me olvidé, pero ese cabezazo que sacó en la línea en el último minuto no me lo olvido más. Si te pregunta, decile que me acuerdo.', [['Le digo']], gt); }
        if (esIvan) return hablar(gt, '¿Y si por una vez pateo yo? Tião ataja allá al lado del arco.', [['Dale']], gt);
        const r = await hablar(gt, '¿Unos penales de práctica? Te aviso: nadie me hizo nunca cinco de cinco.', [['Patear', 'si'], ['Después', 'no']], gt); if (r === 'si') await penales();
        return;
      }
      if (gt === 'Cabers14') {
        if (tengo('ojota')) { dar('ojota'); await hablar(gt, '¡Por fin! La ato con un nudo y listo. La arena está para hacer huevos fritos.', [['Jaja']], gt); return figurita(gt); }
        return hablar(gt, '¡Ay, ay, ay! Se me cortó la ojota y la arena quema. Si ves una ojota enterrada por ahí, es mía.', [['La busco']], gt);
      }
      if (gt === 'rivarola90') {
        if (tengo('vincha')) { dar('vincha'); await hablar(gt, 'Mi vincha. Sin ella no veo una pelota. Gracias, de verdad.', [['De nada']], gt); return figurita(gt); }
      }
      if (gt === 'fedeavv9') {
        RV.evento('hablo-fedeavv9');
        if (m.figuritas.includes(gt)) { const t = await tablaRecords(), top = t?.[0]; const r = await hablar(gt, `Tu mejor de hoy: ${m.recordJueguito || 0} toques.${top ? ` El récord de la pizarra es de ${top.nombre}: ${top.toques}.` : ''} El que llegue a 25 se lleva algo que brilla. Y en la pizarra de la competencia hay seis juegos: los 10 mejores de cada uno quedan para siempre.`, [['Revancha', 'si'], ['La competencia', 'pizarra'], ['Después', 'no']], gt); if (r === 'pizarra') return abrirCompetencia(); if (r === 'si') return jugarJueguito(gt); return; }
        const r = await hablar(gt, '¿Jueguito? Si llegás a 10 toques sin que se caiga, te doy mi figurita. Y si sos de competir, tengo la pizarra de récords.', [['Jugar', 'si'], ['La competencia', 'pizarra'], ['Después', 'no']], gt);
        if (r === 'pizarra') return abrirCompetencia();
        if (r === 'si') await jugarJueguito(gt);
        return;
      }
      if (gt === 'Daniel Osvaldo9') {
        if (m.figuritas.includes(gt)) return hablar(gt, 'Esta noche en el predio te muestro cómo armo una jugada. Son ocho pases y hay que acordarse de todos.', [['Ahí estaré']], gt);
        const r = await hablar(gt, 'Soy el nuevo. Juego de mediocentro y de extremo. A ver si prestaste atención: ¿con qué número juego?', [['La 8', '8'], ['La 10', '10'], ['La 14', '14'], ['La 7', '7']], gt);
        if (r === '10') { await hablar(gt, '¡La 10! La que se ganan los que piensan la jugada. Tomá mi figurita, la primera que firmo en el club.', [['Gracias']], gt); return figurita(gt); }
        return hablar(gt, 'No, esa no. Fijate bien en el short: el número va en la pierna izquierda.', [['Ah, cierto']], gt);
      }
      if (gt === 'Guiidow' || gt === 'rivarola90') {
        const otro = gt === 'Guiidow' ? 'rivarola90' : 'Guiidow';
        const r = await hablar(gt, gt === 'Guiidow'
          ? `Futvóley a 10 puntos, yo contra ${otro}. Elegí con quién jugás y al otro lo maneja la compu. Si ganás, te doy mi figurita. Y si ganás conmigo 10 a 4 o mejor, te guardo algo especial.`
          : (m.figuritas.includes('rivarola90') ? '¿Otro futvóley contra Guiidow?' : 'Una gaviota se llevó mi vincha negra y la soltó por la arena; si la ves, avisame. Mientras tanto: ¿un futvóley contra Guiidow? Conmigo de compañero nadie le ganó todavía.'), [['Jugar', 'si'], ['Después', 'no']], gt);
        if (r !== 'si') return;
        cam.pausa = true; const p = await futvoley(); cam.pausa = false;
        if (!p) return;
        m.recordFutvoley = Math.max(m.recordFutvoley || 0, p.yo); guardar();
        if (p.gane && p.con === 'rivarola90') await brillo('rivarola90');
        if (p.gane && p.con === 'Guiidow' && p.yo - p.rival >= 6) await brillo('Guiidow');
        if (p.gane) { await hablar('Guiidow', `¡${p.yo} a ${p.rival}! Con ${p.con} sos imparable.`, [['Gracias']], 'Guiidow'); return figurita('Guiidow'); }
        return hablar(gt, `${p.yo} a ${p.rival}. La revancha cuando quieras.`, [['Dale']], gt);
      }
      if (gt === 'gualichoo') {
        const ya = m.figuritas.includes(gt);
        const r = await hablar(gt, ya ? `¿Otra por la banda? Récord de hoy: ${m.recordDesborde || 0} gambeteados. Si llegás al fondo sin perder ninguna pelota, te guardo algo que brilla.` : 'Soy de la banda derecha: pelota al pie y a la raya. Gambeteá a ocho y tirale el centro a fedeavv9. Si hacemos el gol, te doy mi figurita.', [['Jugar', 'si'], ['Después', 'no']], gt);
        if (r !== 'si') return;
        cam.pausa = true; const p = await desborde({ meta: 8 }); cam.pausa = false;
        m.recordDesborde = Math.max(m.recordDesborde || 0, p.pasados); guardar();
        if (p.perfecto) await brillo(gt);
        if (p.gane) { await hablar(gt, p.perfecto ? '¡Sin perder una sola pelota! Eso es pura banda.' : '¡Golazo! Centro de la 19, cabezazo del 9.', [['Gracias']], gt); return figurita(gt); }
        return hablar(gt, `${p.pasados} gambeteados. La banda es larga: la próxima, más pegado a la raya.`, [['Revancha después']], gt);
      }
      if (gt === 'Huber236') {
        m.colectivo = true; guardar();
        if (m.figuritas.includes(gt) && !m.figuritas.includes('Starkhei')) { m.alfajores = true; guardar(); return hablar(gt, '¿Viste a Starkhei, mi amigo? El de la barba, el uruguayo. Si te pregunta por los alfajores: eran doce. Bueno, once. Bueno… no queda ninguno. No le digas que fui yo.', [['Jaja']], gt); }
        if (m.figuritas.includes(gt)) return hablar(gt, LEY['zPibu__'].oculto ? 'En la mesa de plástico hay un truco a medio jugar. Juraría que vi a zPibu__ por acá…' : 'Pibu me ganó dos manos de truco. No lo cuentes.', [['Jaja']], gt);
        return hablar(gt, 'El kiosquero me contó que el colectivo que va al predio es el 583. Y que el agua de coco no se toma con hielo. Lo segundo no se lo creo.', [['Jaja']], gt).then(() => !m.figuritas.includes(gt) && figurita(gt));
      }
      if (gt === 'Nahuel-Perez-1') {
        if (m.figuritas.includes(gt)) return hablar(gt, 'Reposera custodiada. Por acá no pasa nadie sin decir la contraseña.', [['Jaja']], gt);
        const r = await hablar(gt, 'Nahuel-Perez-1, el 3, recién llegado. Mi amigo me dejó cuidando su reposera y su mate, y un central no deja pasar a cualquiera. Si sos del club, sabés cómo le decimos. ¿Cómo le decimos?', [['Pantera', 'pantera'], ['Black', 'black'], ['Gato', 'gato'], ['No sé', 'no']], gt);
        if (r === 'pantera' && (m.pantera || yo.gt === 'BlackPanther-CG')) { await hablar(gt, '¡Pantera! Entonces lo conocés de verdad. Pasá, sentate a la sombra. Y tomá mi figurita.', [['Gracias']], gt); return figurita(gt); }
        if (r === 'pantera') return hablar(gt, 'Eso lo adivina cualquiera que lea el nombre. Andá a hablar con él primero, después vemos.', [['Voy']], gt);
        if (r === 'no') return hablar(gt, 'Preguntale a él, está acá al lado con el mate.', [['Le pregunto']], gt);
        return hablar(gt, 'Así no le dice nadie. Preguntale a él, está acá al lado con el mate.', [['Le pregunto']], gt);
      }
      if (gt === 'TP-MADLIONSYT') {
        if (m.figuritas.includes(gt)) return hablar(gt, 'Dos años después y sigue tirándose a todas. Ese Iván no cambia más.', [['Jaja']], gt);
        const r = await hablar(gt, 'TP-MADLIONSYT, el 16, defensa central. Con el arquero jugamos juntos hace dos años, en otro club. Seguro ni se acuerda de mí. ¿Te dijo algo?', [['Del cabezazo en la línea', 'cabezazo'], ['De un penal atajado', 'penal'], ['De nada', 'nada'], ['No hablé con él', 'no']], gt);
        if (r === 'cabezazo' && (m.reencuentro || yo.gt === 'Ivan_Cabj_La12')) { await hablar(gt, '¿Se acuerda? Último minuto, la sacamos en la línea. Bueno, la saqué yo: él estaba en el piso. Tomá mi figurita.', [['Gracias']], gt); return figurita(gt); }
        if (r === 'cabezazo') return hablar(gt, '¿Y vos cómo sabés eso? Andá a hablar con él primero, está en el arco acá al lado.', [['Voy']], gt);
        if (r === 'no') return hablar(gt, 'Está en el arco, acá al lado. Preguntale si se acuerda de mí.', [['Le pregunto']], gt);
        return hablar(gt, 'Eso no fue. Preguntale bien, está en el arco acá al lado.', [['Le pregunto']], gt);
      }
      if (gt === 'Starkhei') {
        if (m.figuritas.includes(gt)) return hablar(gt, 'Cero alfajores. Igual lo quiero, eh. A Huber236, no a los alfajores. Bueno, a los dos.', [['Jaja']], gt);
        const r = await hablar(gt, 'Starkhei, la 21, el amigo de Huber236. Me prometió alfajores para todo el viaje y no veo ninguno. ¿Sabés cuántos quedan?', [['Doce', '12'], ['Once', '11'], ['Ninguno', '0'], ['No sé', 'no']], gt);
        if (r === '0' && (m.alfajores || yo.gt === 'Huber236')) { await hablar(gt, '¡Ninguno! Lo sabía. Siempre lo mismo con él. Tomá mi figurita, que esa no se come.', [['Gracias']], gt); return figurita(gt); }
        if (r === '0') return hablar(gt, '¿Ninguno? ¿Y vos cómo sabés? Preguntale a Huber236, que está acá al lado con los cocos.', [['Voy']], gt);
        if (r === 'no') return hablar(gt, 'Huber236 sabe. Está acá al lado, por el tercer coco.', [['Le pregunto']], gt);
        return hablar(gt, 'Eso dice él. Preguntale bien a Huber236: a mí no me cierra.', [['Le pregunto']], gt);
      }
      if (gt === 'menardi__14') {
        if (m.figuritas.includes(gt)) return hablar(gt, 'Ya viene el 583. Nos vemos en el predio.', [['Dale']], gt);
        const r = await hablar(gt, 'Perdí el colectivo al predio y no sé cuál me lleva. ¿Vos sabés?', [['El 474', '474'], ['El 583', '583'], ['El 125', '125'], ['No sé', 'no']], gt);
        if (r === '583' && m.colectivo) { await hablar(gt, '¡Ese! Gracias. Si no fuera por vos, entreno en el colectivo.', [['De nada']], gt); return figurita(gt); }
        if (r === '583') return hablar(gt, '¿Seguro? ¿Quién te dijo? Preguntá en la barraca, ahí saben todo.', [['Voy']], gt);
        return hablar(gt, r === 'no' ? 'Capaz que en la barraca saben.' : 'Mmm, ese no es. Preguntá en la barraca.', [['Ok']], gt);
      }
    } finally { o.fijo = null; }
  }
  async function charlaNene() {
    if (D2 && await D2.charlaNene()) return;
    cam.pausa = true; await mirarA(nene, 450);
    if (m.paso === 5) { await hablar('Nene del castillo', `La cinta amarilla la encontré yo. Te la doy si le metés tres penales de cinco a ${esIvan ? 'Tião, el arquero de la playa' : 'ese arquero de allá'}.`, [['Trato hecho']]); m.paso = 6; guardar(); return mostrarPaso(); }
    return hablar('Nene del castillo', m.paso > 6 ? '¡Qué golazos!' : 'Estoy haciendo el castillo más grande de Copacabana.', [['Está tremendo']]);
  }
  async function jugarJueguito(gt) {
    cam.pausa = true; const n = await jueguito({ titulo: 'Jueguito', meta: 10 }); cam.pausa = false;
    m.recordJueguito = Math.max(m.recordJueguito || 0, n); guardar();
    if (n >= 25) await brillo('fedeavv9');
    if (n >= 10) { if (!m.figuritas.includes(gt)) { await hablar(gt, `¡${n} toques! Tomá, te la ganaste.`, [['Gracias']], gt); await figurita(gt); } else await hablar(gt, `${n}. Bien ahí.`, [['Dale']], gt); }
    else await hablar(gt, `${n} toques. Te faltan ${10 - n}.`, [['Después la revancha']], gt);
  }
  async function penales({ meta = 3, dia = 0, arquero = null } = {}) {
    cam.pausa = true; detener();
    const ok = await tiro({ modo: 'penal', jugador: yo, fondo: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/playa-dia.webp', arquero: arquero || (esIvan ? 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/arquero2-playa' : 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/arquero-playa'), meta, dia: estado.dia + dia + (m.ivanGuante ? 1 : 0) });
    document.querySelector('#capa').replaceChildren(); document.querySelector('#fondo').style.backgroundImage = '';
    iniciar(cv, PANO); cam.pausa = false;
    if (ultimaSerie.goles === 5 && !arquero) await brillo('Ivan_Cabj_La12');
    return ok;
  }

  if (new URLSearchParams(location.search).has('prueba')) window.__prueba = { m, P, nene, monts, charla, charlaJuan, charlaNene, cavar, cam, tocar, PROP, LEY, charlaLeyenda, RV, D2, penales };
  mostrarPaso();
  if (libre) { cartel('Copacabana', 1800, 'var(--oro)'); await espera(400); await mirarA(P[yo.gt], 1200); }
  else if (D2) await D2.intro();
  else if (m.paso === 0) { cartel('Copacabana', 1800, 'var(--oro)'); await espera(400); await mirarA(P[yo.gt], 1200); }
  await terminado;
  surfPregunta = null;
  setObjetivo(null); detener(); hudMision('');
  return destino;
}

const CHARLA_GENTE = {
  vendedor: '¡Mate geladoooo! ¡Biscoito Globo! ¿Uno para el calor?',
  surfista: 'Hoy hay buenas olas, pero el mejor tubo es el de la mañana.',
  senora: 'Vengo todos los días a caminar. Ustedes son los de fútbol, ¿no? Los vi patear penales.',
  chica: '¡Perdón, voy apurada! Corro hasta el fuerte y vuelvo.',
  senor: 'Si se les va la pelota al agua, yo no la busco, eh.',
};
