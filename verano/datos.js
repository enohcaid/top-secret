// Datos de "Verano en Río". listo:true = tiene todas sus ilustraciones.
const MEDIA = gt => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-49913f0d16/ficha-${gt}.webp`;
const S = (tipo, gt) => [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-49913f0d16/${tipo}-${gt}-${n}.webp`);

// Filas de la cabina (4 asientos de frente por fila): [x % del centro del asiento, y % de la base, alto %].
export const ASIENTOS = [[15.5, 114, 74], [31.5, 114, 74], [70.5, 114, 74], [86.5, 114, 74]]; // el jugador va sin asiento, encima de los del fondo
const base = [
  ['Juan_Martinez4', 6], ['Ivan_Cabj_La12', 12], ['RS32-DaniStone', 13], ['rivarola90', 2],
  ['Cabers14', 5], ['Huber236', 8], ['Guiidow', 20], ['menardi__14', 4],
  ['fedeavv9', 9], ['BlackPanther-CG', 11], ['Daniel Osvaldo9', 10],
];
// Lo que dice cada uno al elegirlo en el avión, y el pedido de la noche antes de dormir.
const TEXTOS = {
  'Juan_Martinez4': ['¡Capitán a bordo! Me traje la libreta: en Río también se entrena. ¿Venís conmigo?', 'Antes de dormir quiero dejar lista la lista del partido. Ayudame a ordenar las fichas del plantel por número.'],
  'Ivan_Cabj_La12': ['Traje los guantes en la mochila de mano, por las dudas. ¿Viajás conmigo? Te aviso que en la playa también atajo.', 'Me gusta saber quién patea y con qué número. Ordename las fichas del plantel, que las estudio antes de dormir.'],
  'RS32-DaniStone': ['¡Mirá esas nubes! Ya saqué ochenta fotos y todavía no despegamos. ¿Te sentás conmigo?', 'Quiero armar el álbum del viaje con una foto de cada uno. Ayudame a ordenar las fichas por número.'],
  'rivarola90': ['Vincha puesta, música puesta. En Río se juega futvóley, ¿sabías? Vení conmigo.', 'Mañana armo las parejas de futvóley. Pasame las fichas ordenadas por número y las sorteamos.'],
  'Cabers14': ['¿Eh? ¿Ya llegamos? Ah, no… Bueno, sentate conmigo y me despertás cuando se vea el Cristo.', 'Si no ordeno las fichas, no me duermo. Y si no me duermo, mañana llego tarde. Dame una mano.'],
  'Huber236': ['¿Un alfajor? Traje doce. Bueno, once. Sentate conmigo que en Río la pasamos bárbaro.', 'Me prometí que esta noche no ceno de más. Para distraerme: ¿ordenamos las fichas del plantel por número?'],
  'Guiidow': ['Estoy jugando un partido en el celu y voy ganando. Sentate conmigo y mirá.', 'Quiero el mismo once del celu para mañana. Ordename las fichas del plantel por número.'],
  'menardi__14': ['¿Este avión va a Río, no? Ya me pasó de tomarme el colectivo equivocado. Viajá conmigo, por las dudas.', 'Esta vez no llego tarde a nada. Ayudame a ordenar las fichas por número y me voy a dormir temprano.'],
  'fedeavv9': ['La pelota viene conmigo hasta en el avión. ¿Me acompañás? En la playa te enseño jueguito.', 'Antes de dormir, último desafío: ordená las fichas del plantel por número más rápido que yo.'],
  'Daniel Osvaldo9': ['Recién llegado y ya con la 10. Traje los lentes de sol puestos desde Ezeiza. ¿Te sentás conmigo?', 'Quiero aprenderme el plantel antes del primer partido. Ordenemos las fichas por número, que la 10 ya sé dónde va.'],
  'BlackPanther-CG': ['¿Un mate? El termo pasó la seguridad del aeropuerto de milagro. Sentate conmigo.', 'Último mate de la noche y a dormir. Mientras se enfría, ordenamos las fichas del plantel por número.'],
};
export const JUGADORES = base.map(([gt, num], i) => ({
  gt, num, fila: Math.floor(i / 4), asiento: ASIENTOS[i % 4], ficha: MEDIA(gt), listo: true,
  sentado: S('sentado', gt), penal: S('penal', gt), libre: S('libre', gt), cara: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-49913f0d16/sentado-${gt}-3.webp`, busto: [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-49913f0d16/busto-${gt}-${n}.webp`),
  saludo: TEXTOS[gt][0], problemas: [{ noche: TEXTOS[gt][1] }],
}));
// Objetos perdidos en la arena (hoja de objetos de ChatGPT).
export const OBJETOS = [
  { id: 'cinta', nombre: 'Cinta de capitán', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-49913f0d16/objeto-cinta.webp', texto: 'La de Juan_Martinez4.' },
  { id: 'ojota', nombre: 'Ojota cortada', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-49913f0d16/objeto-ojota.webp', texto: 'Es de Cabers14. La arena quema.' },
  { id: 'termo', nombre: 'Termo y mate', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-49913f0d16/objeto-termo.webp', texto: 'BlackPanther-CG lo está buscando por toda la playa.' },
  { id: 'celular', nombre: 'Celular mojado', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-49913f0d16/objeto-celular.webp', texto: 'El de RS32-DaniStone, con la alarma de la noche.' },
  { id: 'guante', nombre: 'Guante izquierdo', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-49913f0d16/objeto-guante.webp', texto: 'De Ivan_Cabj_La12. Le falta el par.' },
  { id: 'vincha', nombre: 'Vincha negra', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-49913f0d16/objeto-vincha.webp', texto: 'rivarola90 dice que una gaviota se la llevó.' },
];
