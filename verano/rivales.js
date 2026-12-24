// Leyendas (cartas secretas + desafíos) y figuras de otros clubes de Primera de VPN escondidas en la playa.
import { poner, cam, mirarA, reaccionar, globo } from './mundo.js';
import { dialogo, cartel, sonar, guardar, hudMochila, estado } from './verano.js';
import { truco } from './truco.js';
import { simon } from './simon.js';
import { pase } from './pase.js';
import { guardavidas } from './guardavidas.js';
import { jueguito } from './jueguito.js';
import { futvoley } from './futvoley.js';
import { brillo, mostrarFigurita } from './brillos.js';

// Números reales del club (partidos con reporte, desde 2026) y su logro.
export const LEYENDAS = {
  'Lautavester7': { pj: 153, g: 106, a: 36, prom: '7.09', logro: 'Campeón y ascenso a Primera de VPN · Equipo de la Temporada', reto: { tipo: 'penales', meta: 4, dia: 3 },
    desafio: 'Te propongo algo: Iván ya te conoce los penales. Si le metés 4 de 5, te doy mi carta secreta. La tengo guardada en la mochila desde el ascenso.' },
  'cansitrGd22_': { pj: 52, g: 68, a: 22, prom: '7.69', logro: 'Equipo de la Temporada: 64 goles y 22 asistencias', reto: { tipo: 'simon', meta: 7 },
    desafio: 'El ritmo es todo, en la pista y en el área. Repetime siete notas seguidas sin errarle y la carta secreta es tuya.' },
  'zPibu__': { pj: 98, g: 2, a: 13, prom: '7.32', logro: 'Coordinador del plantel · campeón y ascenso a Primera de VPN · volvió en la T5 con el 30', reto: { tipo: 'truco', meta: 10 },
    desafio: 'Sentate. Un truco mano a mano, a 10. Si me ganás, te doy la carta secreta. Si perdés, me devolvés el 4 de copas.' },
  'Zurdo-_CABJ12': { pj: 55, g: 1, a: 8, prom: '7.68', logro: 'Campeón y ascenso a Primera de VPN', reto: { tipo: 'guardavidas', meta: 12 },
    desafio: 'Hagamos así: cubrime el turno. Rescatá a 12 bañistas sin que se te escapen 3 y te doy mi carta secreta. Yo sigo durmiendo.' },
  // La única leyenda del predio (no de la playa): se esconde detrás de una torre de luz a ver entrenar a su amigo TP-MADLIONSYT.
  'Eli_No-SKILL': { pj: 25, g: 6, a: 3, prom: '7.06', logro: 'La 10 del club en VPN, VPUG y 11x11', lugar: 'predio', reto: { tipo: 'pase', meta: 5 },
    desafio: 'La 10 se gana con pases. Meteme cinco pases al hueco sin que te los corten y te doy mi carta secreta.' },
};

// Preguntas que se responden jugando (todo lo dicen los personajes de la playa).
const TS = [
  ['¿Cuándo salió campeón Top Secret y subió a Primera de VPN?', ['Mayo de 2025', 'Diciembre de 2024', 'Agosto de 2025']],
  ['¿Qué colectivo lleva al predio?', ['El 583', 'El 474', 'El 125']],
  ['¿Cuántos goles metió cansitrGd22_ la temporada que fue Equipo de la Temporada?', ['64', '41', '21']],
  ['¿Quién era el coordinador del plantel?', ['zPibu__', 'Zurdo-_CABJ12', 'Huber236']],
  ['¿Quién enterró el termo en la arena?', ['BlackPanther-CG', 'Cabers14', 'fedeavv9']],
  ['¿A cuántos puntos se juega el futvóley?', ['10', '15', '21']],
];
const JUAN = [
  ['¿Qué número usa Juan_Martinez4?', ['El 6', 'El 10', 'El 9']],
  ['¿Qué perdió Juan en la playa?', ['La cinta de capitán', 'Las ojotas', 'El celular']],
  ['¿Quién estuvo sacando fotos en la orilla toda la tarde?', ['RS32-DaniStone', 'Guiidow', 'menardi__14']],
];

// Figuras de Primera de VPN (récords reales de sus clubes; caras inventadas). evento = qué las hace aparecer.
export const RIVALES = [
  { id: 'santi', nombre: 'Santi', club: 'Independiente', eq: 27722, x: 6.6, z: 6.4, evento: 'fig-Ivan_Cabj_La12', dato: '18 asistencias en una temporada y 4 goles en un solo partido', reto: { tipo: 'penales', meta: 4, dia: 2 }, pide: 'Vi los penales. Mirá, a mí no me alcanza con tres: si le metés 4 de 5 a Iván, te firmo la figurita.' },
  { id: 'leo', nombre: 'Leo', club: 'Belgrano', eq: 26653, x: 21, z: -4, evento: 'hablo-fedeavv9', dato: '161 goles, 60 asistencias y 53 veces figura del partido', reto: { tipo: 'jueguito', meta: 15 }, pide: '¿Diez toques? Eso es para la tribuna. Hacé 15 y hablamos.' },
  { id: 'roman', nombre: 'Román', club: 'All Boys', eq: 26578, x: -21, z: 2.6, evento: 'fig-Guiidow', dato: '35 asistencias y 21 veces figura', reto: { tipo: 'futvoley', contra: { gt: 'Román', suelo: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/vpn-roman-2.webp', salto: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/vpn-roman-2.webp', festejo: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/vpn-roman-3.webp' } }, pide: 'Te vi jugar al futvóley. Ahora contra mí: elegí compañero y ganame un partido a 10. Si me ganás, te doy mi figurita.' },
  { id: 'agus', nombre: 'Agus', club: 'Argentino de Merlo', eq: 28950, x: .6, z: -3.6, evento: 'cavar-3', dato: '73 goles, 26 en una sola temporada', reto: { tipo: 'simon', meta: 5 }, pide: 'Cavás más que un perro. ¿Y memoria tenés? Repetime cinco notas.' },
  { id: 'ale', nombre: 'Ale', club: 'Talleres', eq: 26355, x: 13.6, z: 12.6, evento: 'hablo-surfista', dato: '74 goles y 20 veces figura', reto: { tipo: 'guardavidas', meta: 8 }, pide: 'El guardavidas está dormido arriba de la torre. Ayudame: rescatemos a 8 bañistas.' },
  { id: 'brian', nombre: 'Brian', club: 'Chacarita', eq: 26365, x: 6.8, z: -11, evento: 'carrito-2', dato: '62 goles', reto: { tipo: 'penales', meta: 3, dia: 4 }, pide: 'Iván ya está caliente y te tiene leído. Meteme 3 de 5 igual.' },
  { id: 'emita', nombre: 'Emita', club: 'Deportivo Madryn', eq: 19138, x: -12.4, z: 12.6, evento: 'fig-RS32-DaniStone', dato: '43 goles, 25 asistencias y 24 goles en una temporada', reto: { tipo: 'trivia', preguntas: TS }, pide: 'A ver cuánto sabés de tu propio club. Tres preguntas, tres respuestas buenas.' },
  { id: 'isla', nombre: 'Isla', club: 'Instituto', eq: 26363, x: 16.6, z: -6.6, evento: 'sec-cartel', dato: '48 vallas invictas y 37 veces figura: arquero', reto: { tipo: 'jueguito', meta: 12, gravedad: 1.25 }, pide: 'Los arqueros también tenemos pie. Doce toques con la pelota pesada, como la mía.' },
  { id: 'shanniel', nombre: 'Shanniel', club: 'Estudiantes', eq: 27413, x: 16.8, z: 7.2, evento: 'sec-castillo', dato: '28 goles en una temporada y 33 veces figura', reto: { tipo: 'truco', meta: 6 }, pide: 'Me enteré de que Pibu anda con el mazo. Yo también juego: truco a 6, ¿va?' },
  { id: 'bruni', nombre: 'Bruni', club: 'Argentinos Juniors', eq: 27562, x: -22, z: -4.2, evento: 'hablo-senora', dato: '28 asistencias y 16 veces figura', reto: { tipo: 'pase', meta: 4 }, pide: 'La señora me preguntó cómo se da una asistencia. Mostrale vos: cuatro pases al hueco sin que te los corten.' },
  { id: 'rama', nombre: 'Rama', club: 'Riestra', eq: 27742, x: 8.6, z: -16.4, evento: 'fig-menardi__14', dato: '55 asistencias y 27 veces figura', reto: { tipo: 'trivia', preguntas: TS }, pide: 'Si sabés tanto de colectivos, a ver de Top Secret. Tres de tres.' },
  { id: 'copernico', nombre: 'Copérnico', club: 'Comunicaciones', eq: 26218, x: 3.6, z: 3, evento: 'sec-heladerita', dato: '22 asistencias', reto: { tipo: 'guardavidas', meta: 10 }, pide: 'El del alfajor fuiste vos, ¿no? Pagámelo rescatando a 10 bañistas.' },
  // Racing = lo que hoy es Hacha eSports (sin oficializar, 2026-12-21): escudo real de Racing Club. Rodri = Rodriiakd22 (VPN 272971).
  { id: 'rodri', nombre: 'Rodri', club: 'Racing', eq: 'racing', x: -6.4, z: -9.6, evento: ['carrito-2', 'hablo-senora', 'hablo-vendedor', 'hablo-chica', 'hablo-senor'], dato: '141 partidos con el mismo club, 7 temporadas seguidas en Primera y 22 veces figura', intro: 'Soy Rodri, el capitán de Racing. Llevo 141 partidos con la misma camiseta y siete temporadas seguidas en Primera. Así que ustedes son Top Secret…', reto: { tipo: 'penales', meta: 4, dia: 3 }, pide: 'Yo también llevo la cinta, como Juan. Meteme 4 de 5 penales y te doy mi figurita.' },
  { id: 'guille', nombre: 'Guille', club: 'Comunicaciones', eq: 26218, x: -4.8, z: 3.6, evento: 'hablo-juan', dato: 'amigo de Juan_Martinez4 desde hace años', reto: { tipo: 'trivia', preguntas: JUAN }, pide: '¿Vos sos el que ayuda a Juan? A ver si lo conocés: tres preguntas sobre él.' },
];

const esc = eq => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/esc-${eq}.webp`;
const mezclar = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
const hayAlgoAbierto = () => !document.querySelector('#dialogo')?.hidden || document.querySelector('.jueguito, .album, .carta-capa');
const libre = async () => { while (hayAlgoAbierto()) await new Promise(r => setTimeout(r, 300)); };

// Carta secreta: estilo carta de juego, con la imagen de la leyenda y sus números.
export function cartaSecreta(gt) {
  const L = LEYENDAS[gt];
  return new Promise(res => {
    const capa = document.createElement('div'); capa.className = 'carta-capa';
    capa.innerHTML = `<small>Carta secreta</small>
      <div class="carta-secreta"><img src="https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/ex-${gt}-1.webp" alt=""><div class="cs-top">Leyenda</div>
      <div class="cs-pie"><div class="cs-nombre">${gt}</div><div class="cs-stats"><span><b>${L.pj}</b>partidos</span><span><b>${L.g}</b>goles</span><span><b>${L.a}</b>asist.</span><span><b>${L.prom}</b>promedio</span></div><div class="cs-logro">${L.logro}</div></div></div>
      <p>Promedio y números con reporte desde 2026.</p>`;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'principal'; b.textContent = 'Guardar en el álbum';
    b.onclick = () => { capa.remove(); res(); }; capa.appendChild(b);
    document.querySelector('#escena').appendChild(capa); b.focus(); sonar(660, .3, 1320);
  });
}

// Corre un desafío y devuelve si se ganó.
async function jugar(reto, { penales, nombre, cara }) {
  cam.pausa = true;
  try {
    switch (reto.tipo) {
      case 'penales': return await penales({ meta: reto.meta, dia: reto.dia });
      case 'jueguito': return (await jueguito({ titulo: 'Desafío de ' + nombre, meta: reto.meta, gravedad: reto.gravedad || 1 })) >= reto.meta;
      case 'truco': return (await truco({ rival: nombre, cara, meta: reto.meta })).gane;
      case 'pase': return (await pase({ meta: reto.meta, pasador: '', rival: nombre })) >= reto.meta;
      case 'simon': return (await simon({ meta: reto.meta, rival: nombre })) >= reto.meta;
      case 'guardavidas': return (await guardavidas({ meta: reto.meta })).gane;
      case 'futvoley': return !!(await futvoley({ rival: reto.contra }))?.gane;
      case 'trivia': {
        for (const [q, ops] of mezclar(reto.preguntas).slice(0, 3)) {
          const r = await dialogo(nombre, q, mezclar(ops.map((o, i) => [o, i === 0 ? 'ok' : 'mal'])), cara);
          if (r !== 'ok') { await dialogo(nombre, `No. Era: ${ops[0]}. Volvé cuando quieras.`, [['Ok']], cara); return false; }
          sonar(880, .1, 1100);
        }
        return true;
      }
    }
  } finally { cam.pausa = false; }
}

export function armarRivales({ m, penales }) {
  m.rivales ||= []; m.rivalesVistos ||= []; m.cartas ||= [];
  const R = {};
  for (const r of RIVALES) R[r.id] = poner({
    x: r.x, z: r.z, alto: r.id === 'isla' ? 1.9 : 1.8, frames: [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/vpn-${r.id}-${n}.webp`), nombre: `${r.nombre} · ${r.club}`, radar: '#7fe0c0', solido: .6, alcance: 4,
    dibujo: (c, p, t, w, h, y0) => { c.fillStyle = '#2a4a5a'; c.beginPath(); c.ellipse(p.x, y0 + h * .1, h * .07, h * .09, 0, 0, 7); c.fill(); c.beginPath(); c.roundRect(p.x - h * .11, y0 + h * .2, h * .22, h * .8, h * .05); c.fill(); },
    oculto: !m.rivalesVistos.includes(r.id), clic: () => charlaRival(r),
  });
  async function aparecer(r) {
    const o = R[r.id]; if (!o.oculto) return;
    m.rivalesVistos.push(r.id); guardar();
    await libre(); await new Promise(res => setTimeout(res, 500)); await libre();
    o.oculto = false; reaccionar(o); globo(o, '¡Eh, Top Secret! Vení un toque.', 2800); sonar(523, .15, 784);
    cam.pausa = true; await mirarA(o, 600); cam.pausa = false;
    cartel(`${r.nombre} · ${r.club}`, 1800, '#7fe0c0');
  }
  // Algo pasó en la playa: si destapa a alguien, aparece.
  // De a uno por vez (2026-12-21): si un evento destapa a varios, sale el primero que falta; los de lista de eventos (Rodri) van primero.
  function evento(nombre) {
    const toca = r => (Array.isArray(r.evento) ? r.evento.includes(nombre) : r.evento === nombre) && !m.rivalesVistos.includes(r.id);
    const r = RIVALES.find(r => Array.isArray(r.evento) && toca(r)) || RIVALES.find(toca);
    if (r) aparecer(r);
  }

  async function charlaRival(r) {
    const o = R[r.id]; o.fijo = 2; cam.pausa = true; await mirarA(o, 450);
    const cara = esc(r.eq), busto = [`https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/vpn-${r.id}-3.webp`], quien = `${r.nombre} · ${r.club}`;
    // Con busto, dialogo esconde la cara chica: acá la usamos para el escudo del club.
    const decir = (t, b) => { const p = dialogo(quien, t, b, cara, busto); document.querySelector('#dialogo-cara').src = cara; return p; };
    try {
      if (r.id === 'guille' && m.rivales.includes('guille') && !(m.brillos || []).includes('Juan_Martinez4')) return await acertijoGuille(decir);
      if (m.rivales.includes(r.id)) return await decir(r.id === 'guille' ? 'Decile a Juan que el alumno ya juega mejor que el maestro. Mentira.' : `Nos vemos en Primera de VPN. Ahí no va a ser tan fácil.`, [['Ahí nos vemos']]);
      if (!m['charlo-' + r.id]) {
        m['charlo-' + r.id] = true; guardar();
        await decir(r.intro ? r.intro : r.id === 'guille' ? `¡Hola! Soy Guille, juego en ${r.club}. Con Juan nos conocemos hace años: vine a verlo y me lo encuentro en la playa.` : `Soy ${r.nombre}, de ${r.club}. En el club tengo ${r.dato}. Así que ustedes son Top Secret…`, [['Somos']]);
      }
      const q = await decir(r.pide, [['Acepto', 'si'], ['Después', 'no']]);
      if (q !== 'si') return;
      const gane = await jugar(r.reto, { penales, nombre: r.nombre, cara: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/vpn-${r.id}-1.webp` });
      if (!gane) return await decir('Casi. La revancha cuando quieras: acá estoy.', [['Dale']]);
      m.rivales.push(r.id); guardar(); hudMochila(); sonar(880, .2, 1320);
      await decir(r.id === 'guille' ? 'Lo conocés bien. Tomá mi figurita, y decile a Juan que me debe un asado.' : `Bien jugado. Tomá mi figurita de ${r.club}.`, [['Gracias']]);
      await mostrarFigurita(r.nombre, { tipo: 'rival', img: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/vpn-${r.id}-1.webp`, pie: `<span>${r.nombre}</span>`, sub: r.club });
    } finally { o.fijo = null; cam.pausa = false; }
  }

  // Guille: todo lo que sabe se lo enseñó alguien del plantel. Adivinarlo da la tarjeta brillante de Juan.
  async function acertijoGuille(decir) {
    const q = await decir('¿Sabés quién me enseñó a jugar? Alguien de este plantel. Si adivinás, te cuento la historia.', mezclar([['Juan_Martinez4', 'si'], ['BlackPanther-CG', 'no'], ['Huber236', 'no'], ['Ivan_Cabj_La12', 'no']]));
    if (q !== 'si') return decir('No, no. Pista: es el que usa el 6 y anda con una libreta para todos lados.', [['Mmm']]);
    await decir('¡Juan! Fue mi maestro. Me enseñó a pararme, a pedirla y a no discutir con el árbitro. Lo último no me salió.', [['Jaja']]);
    await brillo('Juan_Martinez4');
  }

  // Desafío de una leyenda (después de su historia).
  const retoLeyenda = (gt, cara, busto) => retoDeLeyenda({ m, penales }, gt, cara, busto);
  return { evento, R, retoLeyenda };
}

// El desafío por la carta secreta de una leyenda. Exportado para el predio (zPibu__ cuando vuelve al plantel).
export async function retoDeLeyenda({ m, penales }, gt, cara, busto) {
  m.cartas ||= [];
  const L = LEYENDAS[gt];
  if (m.cartas.includes(gt)) { const r = await dialogo(gt + ' · leyenda del club', 'Esa carta la tenés que cuidar, eh.', [['Ver la carta', 'ver'], ['Chau']], cara, busto); if (r === 'ver') await cartaSecreta(gt); return; }
  const q = await dialogo(gt + ' · leyenda del club', estado.jugador?.gt === 'Ivan_Cabj_La12' ? L.desafio.replace('Iván ya te conoce los penales. Si le metés', 'Hoy el arquero es Tião, el de la playa. Si le metés') : L.desafio, [['Acepto', 'si'], ['Después', 'no']], cara, busto);
  if (q !== 'si') return;
  const gane = await jugar(L.reto, { penales, nombre: gt, cara: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/ex-${gt}-1.webp` });
  if (!gane) return dialogo(gt + ' · leyenda del club', 'No alcanzó. Acá voy a estar, de vacaciones. Probá de nuevo.', [['Dale']], cara, busto);
  m.cartas.push(gt); guardar(); hudMochila();
  await cartaSecreta(gt);
}
