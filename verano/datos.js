// Datos de "Verano en Río". listo:true = tiene todas sus ilustraciones.
const MEDIA = gt => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/ficha-${gt}.webp`;
const S = (tipo, gt) => [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/${tipo}-${gt}-${n}.webp`);

// Filas de la cabina (4 asientos de frente por fila): [x % del centro del asiento, y % de la base, alto %].
export const ASIENTOS = [[15.5, 114, 74], [31.5, 114, 74], [70.5, 114, 74], [86.5, 114, 74]]; // el jugador va sin asiento, encima de los del fondo
const base = [
  ['Juan_Martinez4', 6], ['Ivan_Cabj_La12', 12], ['RS32-DaniStone', 8], ['rivarola90', 2],
  ['Cabers14', 5], ['Huber236', 11], ['Guiidow', 20], ['menardi__14', 4],
  ['fedeavv9', 9], ['BlackPanther-CG', 7], ['Daniel Osvaldo9', 10], ['gualichoo', 19], ['Starkhei', 21], ['Nahuel-Perez-1', 3], ['TP-MADLIONSYT', 16], ['zPibu__', 30],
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
  'gualichoo': ['Extremo derecho, la 19. Traje el peine para el afro y nada más: lo demás lo compro allá. ¿Te sentás conmigo?', 'Mañana quiero arrancar pegado a la raya, como siempre. Antes de dormir, ordenamos las fichas del plantel por número.'],
  'Starkhei': ['Starkhei, la 21, desde Uruguay. Vine porque Huber236 me prometió alfajores para todo el viaje. Todavía no vi ninguno. ¿Te sentás conmigo?', 'En el medio se juega con la cabeza levantada. Antes de dormir, ordenamos las fichas del plantel por número, que yo cierro la lista con la 21.'],
  'Nahuel-Perez-1': ['Nahuel-Perez-1, el 3, defensa central. Me trajo Pantera. Al lado mío no se sienta cualquiera… pero vos sí. ¿Te sentás conmigo?', 'Un central ordena todo lo que tiene adelante. Antes de dormir, ordenamos las fichas del plantel por número.'],
  'TP-MADLIONSYT': ['TP-MADLIONSYT, el 16, defensa central. Con el arquero jugamos juntos hace dos años: ahora lo cuido de nuevo. ¿Te sentás conmigo?', 'Antes de dormir repaso la línea de atrás. Ordenamos las fichas del plantel por número, que el 16 ya sé dónde va.'],
  'zPibu__': ['zPibu__, el 30. Fui el coordinador del plantel y volví para jugar: el truco viene en la mochila. ¿Te sentás conmigo?', 'Las listas eran lo mío: horarios, quién jugaba y quién no. Antes de dormir, ordenamos las fichas del plantel por número, como en los viejos tiempos.'],
  'BlackPanther-CG': ['¿Un mate? El termo pasó la seguridad del aeropuerto de milagro. Sentate conmigo.', 'Último mate de la noche y a dormir. Mientras se enfría, ordenamos las fichas del plantel por número.'],
};
// El pedido de la segunda noche (y las pares): las fichas al revés, del número más grande al más chico.
const NOCHE2 = {
  'Juan_Martinez4': 'El técnico canta la lista del más grande al más chico, no me preguntes por qué. Ordenámelas así y me voy a dormir.',
  'Ivan_Cabj_La12': 'Hoy estudio al revés: del número más alto al más bajo. El último que miro antes de dormir es el que más me preocupa.',
  'RS32-DaniStone': 'Para la contratapa del álbum quiero las fichas al revés: del número más grande al más chico.',
  'rivarola90': 'Hoy sorteo las parejas al revés, para que no digan que siempre arranco yo. Del número más grande al más chico.',
  'Cabers14': 'Anoche las ordené y me dormí igual. Probemos al revés, del más grande al más chico. Capaz que funciona.',
  'Huber236': 'Plan anti-heladera: ordenar las fichas del número más grande al más chico, despacito. Si termino, no ceno.',
  'Guiidow': 'En el celu armé el once al revés y gané igual. Pasámelas del número más grande al más chico.',
  'menardi__14': 'Mañana el colectivo sale a las 8 y yo a las 7. Por las dudas, ordenemos al revés: del más grande al más chico.',
  'fedeavv9': 'Revancha de anoche: ahora al revés, del número más grande al más chico. Y más rápido.',
  'Daniel Osvaldo9': 'La 10 ya sé dónde va. Ahora al revés: del número más grande al más chico, así me los aprendo de verdad.',
  'gualichoo': 'La banda se corre de atrás para adelante. Las fichas también: del número más grande al más chico, y la 19 bien arriba.',
  'Starkhei': 'Hoy arranco yo: del número más grande al más chico, y la 21 primera. Huber236 dice que es trampa. Huber236 se comió los alfajores.',
  'Nahuel-Perez-1': 'Hoy al revés: del número más grande al más chico. Mi 3 va casi al final, cerrando atrás, como en la cancha.',
  'TP-MADLIONSYT': 'Hoy al revés: del número más grande al más chico. Mi 16 va arriba, como en los córners: el primero en saltar.',
  'zPibu__': 'Cuando era coordinador la lista la cantaba al revés, para despertar a los del fondo. Del número más grande al más chico: mi 30 primero.',
  'BlackPanther-CG': 'Último mate. Esta vez las fichas al revés: del número más grande al más chico, mientras se enfría.',
};
export const JUGADORES = base.map(([gt, num], i) => ({
  gt, num, fila: Math.floor(i / 4), asiento: ASIENTOS[i % 4], ficha: MEDIA(gt), listo: true,
  sentado: S('sentado', gt), penal: S('penal', gt), libre: S('libre', gt), cara: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/sentado-${gt}-3.webp`, busto: [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/busto-${gt}-${n}.webp`),
  saludo: TEXTOS[gt][0], problemas: [{ noche: TEXTOS[gt][1] }, { noche: NOCHE2[gt], alReves: true }],
}));
// Objetos perdidos en la arena (hoja de objetos de ChatGPT).
export const OBJETOS = [
  { id: 'cinta', nombre: 'Cinta de capitán', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-cinta.webp', texto: 'La de Juan_Martinez4.' },
  { id: 'ojota', nombre: 'Ojota cortada', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-ojota.webp', texto: 'Es de Cabers14. La arena quema.' },
  { id: 'termo', nombre: 'Termo y mate', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-termo.webp', texto: 'BlackPanther-CG lo está buscando por toda la playa.' },
  { id: 'celular', nombre: 'Celular mojado', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-celular.webp', texto: 'El de RS32-DaniStone, con la alarma de la noche.' },
  { id: 'guante', nombre: 'Guante izquierdo', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-guante.webp', texto: 'De Ivan_Cabj_La12. Le falta el par.' },
  { id: 'vincha', nombre: 'Vincha negra', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-vincha.webp', texto: 'rivarola90 dice que una gaviota se la llevó.' },
  // Recuerdos y objetos de otros lugares: acá para que una partida guardada los recupere con su nombre (la mochila se guarda por id).
  { id: 'cargador', nombre: 'Cargador portátil', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-cargador.webp', texto: 'De BlackPanther-CG, para la cámara de Dani.' },
  { id: 'pelota-firmada', nombre: 'Pelota firmada', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/v-pelota-firmada.webp', texto: 'Firmada por el plantel para el nene del castillo. Rescatada del mar.' },
  { id: 'camiseta-cywu', nombre: 'Camiseta de Can You With Us', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-camiseta.webp', texto: 'Firmada por nico99: "Al que me gambeteó la defensa. Nos vemos en la AGS."' },
  { id: 'guante-coco', nombre: 'Guante de coco', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-guante-coco.webp', texto: 'Del arquero de Argendioses. Dice que con el otro todavía ataja.' },
  { id: 'pelota-10', nombre: 'Pelota firmada por el 10', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-pelota-10.webp', texto: 'Te la firmó en el predio, de noche, sin que nadie lo vea. Nadie te lo va a creer.' },
  { id: 'botin', nombre: 'Botín izquierdo', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-botin.webp', texto: 'Estaba adentro de la torre de luz. ¿De Cabers14?' },
  { id: 'yerba', nombre: 'Paquete de yerba', img: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/objeto-yerba.webp', texto: 'Del vestuario, para BlackPanther-CG.' },
];
