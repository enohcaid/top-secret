// Día 2 en la playa: "La pelota firmada". Otra misión, con otra gente y otros juegos que el día 1
// (día 1 = la cinta del capitán: cavar y penales; día 2 = guardavidas y jueguito con la pelota pesada).
// Cadena: Guiidow → torre del guardavidas (rescatar bañistas) → Huber236 (inflador) → Daniel Osvaldo9 (la firma que falta)
//         → fedeavv9 (probarla: 12 toques con la pelota pesada) → nene del castillo → Guiidow → al predio.
// El avance va en m.p2 (m.paso queda en 8 = la cadena de la cinta terminada, así sus diálogos no se disparan).
import { poner, cam, mirarA, globo, reaccionar } from './mundo.js';
import { cartel, sonar, estado, guardar, hudMochila } from './verano.js';
import { jueguito } from './jueguito.js';
import { guardavidas } from './guardavidas.js';
import { sonidoEn } from './sonido.js';

const TAU = Math.PI * 2;
const PELOTA = { id: 'pelota-firmada', nombre: 'Pelota firmada', texto: 'Firmada por el plantel para el nene del castillo. Rescatada del mar.' };

export function armarDia2({ m, P, nene, PROP, hablar, meta, figurita, fin }) {
  m.p2 ||= 0;
  const torre = PROP.torre?.[0];
  const tengo = () => estado.mochila.some(o => o.id === PELOTA.id);
  const avanzar = p => { m.p2 = p; guardar(); mostrarPaso(); };

  // La pelota, flotando al lado de la boya hasta que la rescatan.
  const flotante = poner({
    x: 9.2, z: 26.4, alto: .6, ancho: 1, sobre: -.06, sinSombra: true, alcance: 200, brilla: true, oculto: m.p2 >= 2, nombre: 'Pelota firmada', verDesde: 40,
    mover(o, t) { o.sobre = -.06 + Math.sin(t * 1.5 + 2) * .1; },
    dibujo(c, p, t, w, h, y0) {
      const r = h / 2, cx = p.x, cy = y0 + r;
      c.save(); c.beginPath(); c.rect(cx - w * 2, -1e4, w * 4, 1e4 + p.y + 1); c.clip();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.fill();
      c.fillStyle = '#ffcf53'; c.beginPath(); c.arc(cx, cy, r, t * .4, t * .4 + 1.2); c.lineTo(cx, cy); c.fill();
      c.fillStyle = '#0d1a30'; c.beginPath(); c.arc(cx, cy, r, t * .4 + 2.6, t * .4 + 3.6); c.lineTo(cx, cy); c.fill();
      c.strokeStyle = '#1c2140'; c.lineWidth = Math.max(1, r * .08); c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke();
      c.restore();
      const f = (t * .6) % 1; c.strokeStyle = `rgba(255,255,255,${.6 * (1 - f)})`; c.lineWidth = 1.2; c.beginPath(); c.ellipse(cx, p.y, w * (.5 + f * .6), Math.max(1.5, w * .1), 0, 0, TAU); c.stroke();
    },
    clic(o) {
      sonidoEn('chapuzon', o.x, o.z);
      if (m.p2 < 1) return globo(o, 'Una pelota con un montón de firmas, flotando al lado de la boya. Muy adentro para ir nadando.', 2800);
      globo(o, 'Muy lejos para nadar. Eso es trabajo del guardavidas: la torre está a la izquierda.', 2600);
    },
  });

  const PASOS = {
    0: () => meta(P['Guiidow'], 'Guiidow te está buscando'),
    1: () => meta(torre, 'Pedile ayuda al guardavidas (la torre)'),
    2: () => meta(P['Huber236'], 'Huber236 tiene un inflador'),
    3: () => meta(P['Daniel Osvaldo9'], 'Falta una firma: la de Daniel Osvaldo9'),
    4: () => meta(P['fedeavv9'], 'Que fedeavv9 pruebe la pelota'),
    5: () => meta(nene, 'Llevale la pelota al nene del castillo'),
    6: () => meta(P['Guiidow'], 'Contale a Guiidow'),
  };
  function mostrarPaso() { (PASOS[m.p2] || (() => meta(null, 'Recorré la playa')))(); }

  async function intro() {
    if (m.p2 !== 0) return;
    cartel('Día ' + estado.dia + ' · Copacabana', 1800, 'var(--oro)');
    await new Promise(r => setTimeout(r, 400));
    await mirarA(flotante, 1100); globo(flotante, '¿Y eso que flota?', 2200);
    await new Promise(r => setTimeout(r, 1300));
    await mirarA(P['Guiidow'], 1000);
  }

  // Devuelve true si la charla le tocaba al día 2.
  async function charla(gt) {
    if (gt === 'Guiidow') {
      if (m.p2 === 0) {
        await hablar(gt, 'Ayer firmamos entre todos una pelota para el nene del castillo, por los penales. La dejé en la orilla para sacarle una foto… y se la llevó una ola.', [['¿Dónde está?']], gt);
        await hablar(gt, 'Ahí, flotando al lado de la boya. Yo nado como un ladrillo. El guardavidas de la torre seguro la alcanza.', [['Voy a la torre']], gt);
        avanzar(1); return true;
      }
      if (m.p2 === 6) {
        await hablar(gt, '¿Se la diste? ¡Grande! Después te paso la foto del nene con la pelota. Ahora sí: predio, que hoy hay táctica.', [['Ir al predio']], gt);
        await figurita(gt); fin(); return true;
      }
      // En el medio de la misión, Guiidow sigue ofreciendo su futvóley (lo maneja playa.js).
    }
    if (gt === 'Huber236' && m.p2 === 2 && tengo()) {
      await hablar(gt, '¿La pelota del nene? Está más chata que un alfajor pisado. Traje inflador: lo uso para la colchoneta. Dame.', [['Tomá']], gt);
      sonar(260, .5, 520); cartel('Psssss…', 900); await new Promise(r => setTimeout(r, 900));
      await hablar(gt, 'Lista. Che, contá las firmas: falta una. La del nuevo, Daniel Osvaldo9. Ayer se fue antes.', [['Lo busco']], gt);
      avanzar(3); return true;
    }
    if (gt === 'Daniel Osvaldo9' && m.p2 === 3) {
      await hablar(gt, '¿La firmaron todos y yo no? Imperdonable. Pasá la birome.', [['Tomá']], gt);
      sonar(880, .08, 1100); cartel('Firma: Daniel Osvaldo9 · 10', 1500, 'var(--oro)');
      await hablar(gt, 'Ojo: estuvo en el agua y la infló Huber. Antes de dársela al nene, que fedeavv9 la pruebe. Si él dice que anda, anda.', [['Voy']], gt);
      avanzar(4); return true;
    }
    if (gt === 'fedeavv9' && m.p2 === 4) {
      await hablar(gt, 'A ver… quedó pesada, como de cuero viejo. Si le hacés 12 toques sin que se caiga, la apruebo.', [['Jugar']], gt);
      cam.pausa = true; const n = await jueguito({ titulo: 'Probar la pelota firmada', meta: 12, gravedad: 1.2 }); cam.pausa = false;
      m.recordJueguito = Math.max(m.recordJueguito || 0, n); guardar();
      if (n >= 12) { await hablar(gt, `¡${n}! Aprobada. Pesa, pero pica derecho. Llevásela al nene.`, [['Vamos']], gt); avanzar(5); }
      else await hablar(gt, `${n} de 12. Pesa más de lo que parece: tocala más abajo. Cuando quieras, otra vez.`, [['Otra vez después']], gt);
      return true;
    }
    return false;
  }

  async function charlaNene() {
    cam.pausa = true; await mirarA(nene, 450);
    if (m.p2 === 5 && tengo()) {
      const i = estado.mochila.findIndex(o => o.id === PELOTA.id); estado.mochila.splice(i, 1); hudMochila();
      reaccionar(nene); sonar(660, .12, 990);
      await hablar('Nene del castillo', '¡¿Es para mí?! ¡Con todas las firmas! La voy a poner arriba del castillo, en la torre más alta.', [['Es tuya']]);
      await hablar('Nene del castillo', 'Decile al de la barba que la próxima la infle menos. ¡Gracias!', [['Jaja']]);
      avanzar(6); return true;
    }
    if (m.p2 < 5) { await hablar('Nene del castillo', m.p2 === 0 ? 'Hoy el castillo va a tener una torre más alta que la de ayer.' : '¿Es cierto que hay una pelota para mí? Guiidow me dijo que ya llegaba.', [['Ya llega']]); return true; }
    if (m.p2 >= 6) { await hablar('Nene del castillo', 'Mirá: la pelota firmada en la torre del castillo. Nadie la toca.', [['Quedó hermosa']]); return true; }
    return false;
  }

  async function charlaJuan() {
    await hablar('Juan_Martinez4', m.p2 === 0 ? 'Hoy no perdí nada, tranquilo. Pero Guiidow anda dando vueltas por la orilla con cara de culpa.' : m.p2 < 6 ? 'Lo de la pelota del nene me lo contó Guiidow. Eso es ser del club: una firma no se le niega a nadie.' : 'El nene ya tiene su pelota. Hoy a la noche, táctica en el predio.', [['Dale']], 'Juan_Martinez4');
  }

  async function enTorre(o) {
    if (m.p2 !== 1) return false;
    const r = await hablar('Guardavidas de Copacabana', 'A bola? Vi, sim. Vou buscar… mas antes me ajuda: tem gente pedindo socorro. Salva seis e eu trago a bola.', [['Rescatar', 'si'], ['Después', 'no']]);
    if (r !== 'si') return true;
    cam.pausa = true; const res = await guardavidas({ meta: 6, vidas: 3, titulo: 'Guardavidas de Copacabana' }); cam.pausa = false;
    if (!res?.gane) { await hablar('Guardavidas de Copacabana', 'Calma, calma. Tenta de novo quando quiser.', [['Ok']]); return true; }
    flotante.oculto = true; estado.mochila.push(PELOTA); hudMochila(); guardar(); sonidoEn('chapuzon', flotante.x, flotante.z);
    await hablar('Guardavidas de Copacabana', 'Valeu! Aqui está a bola. Está murcha, hein… precisa de ar.', [['Gracias']]);
    sonar(784, .3, 1046); cartel(PELOTA.nombre, 1400, 'var(--oro)');
    avanzar(2); return true;
  }

  // Partida guardada a mitad de camino: la pelota vuelve a la mochila (la mochila se guarda solo por id).
  if (m.p2 >= 2 && m.p2 < 6) { const i = estado.mochila.findIndex(o => o.id === PELOTA.id); if (i >= 0) estado.mochila.splice(i, 1); estado.mochila.push(PELOTA); hudMochila(); }

  return { mostrarPaso, intro, charla, charlaNene, charlaJuan, enTorre };
}
