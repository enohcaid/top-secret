// Día 3 en la playa: "Los mejores de verdad". Están de vacaciones en Copacabana nicovillalba (jugador profesional de FIFA)
// con su equipo de Clubs Pro, Can You With Us, y Cocoymona, el arquero de Argendioses (el mejor equipo del momento).
// Cadena: Juan_Martinez4 → nicovillalba (desborde contra su defensa) → Cocoymona (penales) → Juan_Martinez4 → al predio.
// El avance va en m.p3 (m.paso queda en 8, como en el día 2, para que no se disparen los diálogos de la cinta).
import { poner, cam, mirarA, globo, reaccionar } from './mundo.js';
import { cartel, sonar, estado, guardar, hudMochila } from './verano.js';
import { desborde } from './desborde.js';

const CAMISETA = { id: 'camiseta-cywu', nombre: 'Camiseta de Can You With Us', texto: 'Firmada por nicovillalba: "Al que me gambeteó la defensa. Nos vemos en la AGS."' };
const GUANTE = { id: 'guante-coco', nombre: 'Guante de Cocoymona', texto: 'Del arquero de Argendioses. Dice que con el otro todavía ataja.' };

// hecho = pase libre: nicovillalba y Cocoymona siguen en la playa con sus charlas de después (una vez que aparecen, quedan).
// Se usa una copia de la misión con p3 = 3 (lo de m se lee igual; nada de la cadena se vuelve a disparar).
export function armarDia3({ m: m0, P, hablar, meta, figurita, fin, penales, hecho = false }) {
  const m = hecho ? Object.assign(Object.create(m0), { p3: 3 }) : m0;
  m.p3 ||= 0;
  const recibir = o => { if (!estado.mochila.some(x => x.id === o.id)) estado.mochila.push(o); hudMochila(); guardar(); sonar(784, .3, 1046); cartel(o.nombre, 1500, 'var(--oro)'); };
  const avanzar = p => { m.p3 = p; guardar(); mostrarPaso(); };

  const nico = poner({ x: -2.2, z: 7.4, alto: 1.78, frames: [1, 2, 3].map(k => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/cameo-nico-${k}.webp`), cuadros: 2, ritmo: 1.6, nombre: 'nicovillalba · Can You With Us', radar: '#b36bff', solido: .6, alcance: 4, clic: () => charlaNico() });
  const coco = poner({ x: 6.4, z: 13, alto: 1.8, frames: [1, 2, 3].map(k => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/cameo-coco-${k}.webp`), cuadros: 2, ritmo: 1.4, nombre: 'Cocoymona · Argendioses', radar: '#6fb6e8', solido: .6, alcance: 4, clic: () => charlaCoco() });

  const PASOS = {
    0: () => meta(P['Juan_Martinez4'], 'Juan_Martinez4 tiene una noticia'),
    1: () => meta(nico, 'nicovillalba te desafía'),
    2: () => meta(coco, 'Cocoymona te espera en el arco'),
    3: () => meta(P['Juan_Martinez4'], 'Contale a Juan_Martinez4'),
  };
  function mostrarPaso() { (PASOS[m.p3] || (() => meta(null, 'Recorré la playa')))(); }

  async function intro() {
    if (m.p3 !== 0) return;
    cartel('Día ' + estado.dia + ' · Copacabana', 1800, 'var(--oro)');
    await new Promise(r => setTimeout(r, 400));
    await mirarA(nico, 1100); globo(nico, '…', 1600);
    await new Promise(r => setTimeout(r, 900));
    await mirarA(coco, 900); globo(coco, '¿Y estos quiénes son?', 2200);
    await new Promise(r => setTimeout(r, 1300));
    await mirarA(P['Juan_Martinez4'], 1000);
  }

  async function charlaJuan() {
    const gt = 'Juan_Martinez4';
    if (m.p3 === 0) {
      await hablar(gt, 'No sabés quién está en la playa. nicovillalba, el de FIFA, el que le gana a todos, con su equipo de Clubs Pro: Can You With Us.', [['¿En serio?']], gt);
      await hablar(gt, 'Y eso no es todo: también vino Cocoymona, el arquero de Argendioses. El mejor equipo del momento, de vacaciones acá. Nos desafiaron. ¿Vas vos?', [['Voy']], gt);
      return avanzar(1);
    }
    if (m.p3 === 3) {
      await hablar(gt, '¿Le gambeteaste la defensa a Can You With Us y le hiciste goles a Cocoymona? Contalo despacio, que lo quiero grabar.', [['Jaja']], gt);
      await hablar(gt, 'Nos invitaron a un amistoso cuando volvamos. Y nico dice que nos vemos todos en la AGS. Ahora sí: predio.', [['Ir al predio']], gt);
      await figurita(gt); fin(); return;
    }
    return hablar(gt, m.p3 < 3 ? 'Dale, que nos están mirando. No nos hagas quedar mal con los mejores.' : 'Hoy fue un día histórico.', [['Dale']], gt);
  }

  async function charlaNico() {
    cam.pausa = true; await mirarA(nico, 450); nico.fijo = 0;
    const b = ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/cameo-nico-1.webp'];
    try {
      if (m.p3 < 1) return await hablar('nicovillalba', 'Vacaciones. Cero joystick por una semana. Bueno… casi.', [['Jaja']], null, b);
      if (m.p3 > 1) { nico.fijo = 1; return await hablar('nicovillalba', estado.mochila.some(x => x.id === CAMISETA.id) ? 'Esa camiseta cuidala. No regalo muchas. Nos vemos en la AGS: este año vamos todos.' : 'Nos vemos en la AGS.', [['Dale']], null, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/cameo-nico-2.webp']); }
      await hablar('nicovillalba', 'Me dicen Iceman. En el FIFA gané de todo; en Clubs Pro juego con Can You With Us. Ustedes son Top Secret, ¿no? Me hablaron bien.', [['Somos']], null, b);
      nico.fijo = 2;
      const r = await hablar('nicovillalba', 'Hagamos algo: pasá por la banda contra mi defensa. Diez gambeteados y el centro al 9. Si lo hacés, jugamos un amistoso.', [['Jugar', 'si'], ['Después', 'no']], null, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/cameo-nico-3.webp']);
      if (r !== 'si') return;
      cam.pausa = true; const res = await desborde({ titulo: 'Desborde contra Can You With Us', meta: 10 }); cam.pausa = false;
      m.recordDesborde = Math.max(m.recordDesborde || 0, res?.pasados || 0); guardar();
      if (!res?.gane) return await hablar('nicovillalba', `${res?.pasados || 0} de 10. Mi defensa no perdona. Cuando quieras, otra.`, [['Otra vez después']], null, b);
      reaccionar(nico); nico.fijo = 1;
      await hablar('nicovillalba', 'Bien ahí. Con frialdad, como me gusta. Tomá: la camiseta del equipo, firmada.', [['Gracias']], null, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/cameo-nico-2.webp']);
      recibir(CAMISETA);
      await hablar('nicovillalba', 'Ahora andá a ver si le hacés un gol a Cocoymona. Yo no pude nunca.', [['Voy']], null, b);
      avanzar(2);
    } finally { nico.fijo = null; cam.pausa = false; }
  }

  async function charlaCoco() {
    cam.pausa = true; await mirarA(coco, 450); coco.fijo = 0;
    const b = ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/cameo-coco-1.webp'];
    try {
      if (m.p3 < 2) return await hablar('Cocoymona', 'Soy Cocoymona, arquero de Argendioses. Estoy de vacaciones… pero los guantes siempre vienen conmigo.', [['Se nota']], null, b);
      if (m.p3 > 2) { coco.fijo = 1; return await hablar('Cocoymona', 'Me hiciste goles en mis vacaciones. No se lo cuentes a nadie de Argendioses.', [['Palabra']], null, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/cameo-coco-2.webp']); }
      coco.fijo = 2;
      const r = await hablar('Cocoymona', 'Dicen que Argendioses es el mejor equipo del momento. Y es verdad. Si me metés 3 penales de 5, te ganás algo mío.', [['Patear', 'si'], ['Después', 'no']], null, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/cameo-coco-3.webp']);
      if (r !== 'si') return;
      const ok = await penales({ meta: 3, dia: 2, arquero: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/arquero-coco' });
      if (!ok) return await hablar('Cocoymona', 'Atajé. Es lo que hago. Volvé cuando quieras.', [['Otra vez después']], null, b);
      reaccionar(coco); coco.fijo = 1;
      await hablar('Cocoymona', '¡Qué penales! Bueno, ganaste. Tomá un guante de recuerdo, que el otro lo necesito.', [['Gracias']], null, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c6891d9083/cameo-coco-2.webp']);
      recibir(GUANTE);
      avanzar(3);
    } finally { coco.fijo = null; cam.pausa = false; }
  }

  // Partida guardada a mitad de camino: los objetos vuelven a la mochila (la mochila se guarda solo por id).
  if (!hecho) for (const [o, desde] of [[CAMISETA, 2], [GUANTE, 3]]) if (m.p3 >= desde) { const i = estado.mochila.findIndex(x => x.id === o.id); if (i >= 0) estado.mochila.splice(i, 1); estado.mochila.push(o); }
  if (!hecho) hudMochila();

  return { mostrarPaso, intro, charla: async () => false, charlaNene: async () => false, charlaJuan, enTorre: async () => false, nico, coco, charlaNico, charlaCoco };
}
