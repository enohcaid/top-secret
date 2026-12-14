// Datos de "Verano en Río". listo:true = tiene todas sus ilustraciones.
const MEDIA = gt => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/ficha-${gt}.webp`;
const S = (tipo, gt) => [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/${tipo}-${gt}-${n}.webp`);

// Filas de la cabina (4 asientos de frente por fila): [x % del centro del asiento, y % de la base, alto %].
export const ASIENTOS = [[15.5, 114, 74], [31.5, 114, 74], [70.5, 114, 74], [86.5, 114, 74]]; // el jugador va sin asiento, encima de los del fondo
const base = [
  ['Juan_Martinez4', 6], ['Ivan_Cabj_La12', 12], ['RS32-DaniStone', 13], ['rivarola90', 2],
  ['Cabers14', 5], ['Huber236', 8], ['Guiidow', 20], ['menardi__14', 4],
  ['fedeavv9', 9], ['BlackPanther-CG', 11],
];
export const JUGADORES = base.map(([gt, num], i) => ({ gt, num, fila: Math.floor(i / 4), asiento: ASIENTOS[i % 4], ficha: MEDIA(gt), listo: false }));

const juan = JUGADORES.find(j => j.gt === 'Juan_Martinez4');
Object.assign(juan, {
  listo: true,
  sentado: S('sentado', 'Juan_Martinez4'), penal: S('penal', 'Juan_Martinez4'), libre: S('libre', 'Juan_Martinez4'),
  cara: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/sentado-Juan_Martinez4-3.webp',
  saludo: '¡Capitán a bordo! Me traje la libreta: en Río también se entrena. ¿Venís conmigo?',
  problemas: [{
    tipo: 'buscar', objeto: 'cinta', quien: 'Un chico de la playa',
    dia: 'No encuentro la cinta de capitán. Me la saqué para meterme al mar y la dejé en la arena. Sin la cinta no voy al predio esta noche.',
    reto: '¿Esta cinta amarilla es tuya? Te la devuelvo si me metés tres penales de cinco.',
    resuelto: 'La cinta vuelve al brazo. Ahora sí: a la noche, predio.',
    noche: 'Antes de dormir quiero dejar lista la lista del partido. Ayudame a ordenar las fichas del plantel por número.',
  }],
});

// Objetos perdidos en la arena (hoja de objetos de ChatGPT).
export const OBJETOS = [
  { id: 'cinta', nombre: 'Cinta de capitán', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/objeto-cinta.webp', texto: 'La de Juan_Martinez4.' },
  { id: 'ojota', nombre: 'Ojota cortada', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/objeto-ojota.webp', texto: 'Es de Cabers14. La arena quema.' },
  { id: 'termo', nombre: 'Termo y mate', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/objeto-termo.webp', texto: 'BlackPanther-CG lo está buscando por toda la playa.' },
  { id: 'celular', nombre: 'Celular mojado', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/objeto-celular.webp', texto: 'El de RS32-DaniStone, con la alarma de la noche.' },
  { id: 'guante', nombre: 'Guante izquierdo', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/objeto-guante.webp', texto: 'De Ivan_Cabj_La12. Le falta el par.' },
  { id: 'vincha', nombre: 'Vincha negra', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3efa640ec2/objeto-vincha.webp', texto: 'rivarola90 dice que una gaviota se la llevó.' },
];
