// Pistas para el que se traba: qué le falta (figuritas, brillantes, secretos, leyendas, rivales) y cómo conseguirlo.
// Primero la pista vaga; si pide "Más clara", la explícita. "Otra pista" pasa a la siguiente cosa pendiente.
import { dialogo, estado, guardar, etapa } from './verano.js';
import { JUGADORES } from './datos.js';
import { SECRETOS, TOTAL } from './secretos.js';
import { LEYENDAS, RIVALES } from './rivales.js';

// Figurita común de cada uno del plantel.
const FIGURITA = {
  'Juan_Martinez4': ['El capitán perdió algo importante en la arena.', 'Seguí la misión del día 1: devolvele la cinta de capitán a Juan_Martinez4.'],
  'RS32-DaniStone': ['Al fotógrafo del plantel se le mojó algo.', 'Cavá en las lomitas que brillan hasta encontrar un celular y llevaselo a RS32-DaniStone.'],
  'BlackPanther-CG': ['Sin su termo no hay mate.', 'En la misión del día 1, cavá cerca de las sombrillas hasta encontrar el termo y dáselo a BlackPanther-CG.'],
  'Ivan_Cabj_La12': ['Un arquero con un solo guante no ataja.', 'Cavá en las lomitas que brillan: hay un guante. Llevaselo a Ivan_Cabj_La12.'],
  'Cabers14': ['Alguien camina por la arena con un solo pie calzado.', 'Cavá en las lomitas que brillan hasta encontrar una ojota y dásela a Cabers14.'],
  'rivarola90': ['Una gaviota se llevó algo negro.', 'Cavá en las lomitas que brillan: está la vincha de rivarola90.'],
  'fedeavv9': ['El 9 te desafía con la pelota en el aire.', 'Hacé 10 toques de jueguito con fedeavv9 en la playa.'],
  'Daniel Osvaldo9': ['El nuevo quiere saber si conocés su número.', 'Hablá con Daniel Osvaldo9 en la playa y elegí "la 10".'],
  'Guiidow': ['En la red de la playa se juega por figuritas.', 'Ganale un futvóley a 10 puntos a Guiidow o con Guiidow.'],
  'gualichoo': ['El 19 vive pegado a la raya.', 'Jugá el desborde de gualichoo en la playa y llegá al centro.'],
  'Starkhei': ['El amigo de Huber236 quiere saber qué pasó con los alfajores.', 'Hablá con Huber236 en la playa (después de su figurita) y contale a Starkhei cuántos alfajores quedan.'],
  'Nahuel-Perez-1': ['El amigo de Pantera le cuida la reposera y pide contraseña.', 'Hablá con BlackPanther-CG en la playa (cuando no esté buscando el termo) y decile a Nahuel-Perez-1 cómo le dicen a su amigo.'],
  'TP-MADLIONSYT': ['El 16 quiere saber si su viejo compañero se acuerda de él.', 'Hablá con Ivan_Cabj_La12 en la playa y después contale a TP-MADLIONSYT de qué se acuerda: el cabezazo en la línea.'],
  'zPibu__': ['El 30 volvió y quiere demostrar que todavía la mete.', 'Meté 3 penales con zPibu__ en el predio, de noche, contra el arquero.'],
  'Huber236': ['El de los alfajores sabe todo lo que pasa en la playa.', 'Hablá con Huber236 en la playa: te cuenta lo del colectivo y te da su figurita.'],
  'menardi__14': ['Alguien siempre se toma el colectivo equivocado.', 'Leé el cartel de la parada y después decile a menardi__14 que el que va al predio es el 583.'],
};
// Brillante de cada uno (además de lo que dice BRILLOS, dónde buscar).
const BRILLA = {
  'Juan_Martinez4': ['Guille, el amigo de Juan, guarda una historia.', 'Ganale la trivia a Guille en la playa, hablale otra vez y respondé quién le enseñó a jugar: Juan_Martinez4.'],
  'Ivan_Cabj_La12': ['Al arquero hay que ganarle de verdad.', 'Meté 5 de 5 penales en la playa.'],
  'RS32-DaniStone': ['La mejor foto del fotógrafo está a la vista en el predio.', 'Tocá tres veces la cartelera del predio, al lado de la puerta del vestuario.'],
  'rivarola90': ['En el futvóley, el compañero importa.', 'Ganá el futvóley eligiendo a rivarola90 de compañero.'],
  'Guiidow': ['No alcanza con ganarle: hay que golearlo.', 'Ganá el futvóley con Guiidow de compañero por 10 a 4 o más.'],
  'fedeavv9': ['En el predio, fedeavv9 pide más toques que en la playa.', 'Hacé 25 toques de jueguito con fedeavv9 en el predio.'],
  'BlackPanther-CG': ['En el predio alguien tiene termo pero no yerba.', 'Hablá con BlackPanther-CG en el predio y buscá la yerba en la puerta del vestuario.'],
  'Cabers14': ['En el predio alguien entrena con un solo botín.', 'Ayudá al de mantenimiento a arreglar la torre de luz apagada (hablale tres veces) y devolvele el botín a Cabers14.'],
  'Huber236': ['Con la música justa, alguien se larga a bailar.', 'En el predio, pedile a Tacet Sin que ponga un tema y mirá a Huber236.'],
  'menardi__14': ['De noche alguien golpea el portón del predio.', 'Tocá dos veces el portón del predio para abrirle a menardi__14.'],
  'Daniel Osvaldo9': ['La 10 vive de los pases al hueco.', 'Meté 5 pases al hueco con Daniel Osvaldo9 en el predio (o en la táctica de la noche del día 2).'],
  'gualichoo': ['El desborde perfecto no pierde ninguna pelota.', 'Hacé el desborde de gualichoo sin perder ninguna pelota.'],
  'Starkhei': ['Starkhei no cree que su amigo corra en el predio.', 'Meté 5 pases al hueco para Huber236 con Starkhei en el predio.'],
  'Nahuel-Perez-1': ['El 3 dice que el 10 rival avisa adónde va a tirar.', 'Cortale 8 pases al 10 rival con Nahuel-Perez-1 en el predio: mirá la línea roja y llegá antes que la pelota.'],
  'TP-MADLIONSYT': ['En el predio los centros llegan altos.', 'Despejá 6 centros de cabeza con TP-MADLIONSYT en el predio: la sombra de la pelota marca dónde cae.'],
  'zPibu__': ['Al 30 le gusta definir de una.', 'Meté 3 penales con zPibu__ en el predio: elegí el palo antes de patear.'],
};
// Qué hace aparecer a cada figura rival (rivales.js: evento).
const EVENTO = {
  'hablo-juan': 'Hablá con Juan_Martinez4 en la playa.', 'hablo-fedeavv9': 'Hablá con fedeavv9 en la playa.', 'hablo-surfista': 'Hablá con el surfista de la orilla.',
  'hablo-senora': 'Hablá con la señora que camina por la playa.', 'cavar-3': 'Cavá tres lomitas.', 'carrito-2': 'Tocá dos veces el carrito del vendedor.',
};
const evento = e => Array.isArray(e) ? 'Charlá con la gente que pasa por la orilla, o volvé dos veces al carrito de comida.' : EVENTO[e] || (e.startsWith('fig-') ? `Conseguí la figurita de ${e.slice(4)}.` : e.startsWith('sec-') ? `Descubrí el secreto de la playa: ${SECRETOS.find(s => s.id === e.slice(4))?.clara || e.slice(4)}` : 'Recorré la playa.');

function pendientes() {
  const m = estado.mision || {}, fig = m.figuritas || [], bri = m.brillos || [], sec = m.secretos || [], ley = m.leyendas || [], car = m.cartas || [], riv = m.rivales || [], vis = m.rivalesVistos || [];
  const l = [];
  for (const j of JUGADORES) if (!fig.includes(j.gt) && FIGURITA[j.gt]) l.push({ que: `Figurita de ${j.gt}`, vaga: FIGURITA[j.gt][0], clara: FIGURITA[j.gt][1] });
  for (const j of JUGADORES) if (!bri.includes(j.gt) && BRILLA[j.gt]) l.push({ que: `Brillante de ${j.gt}`, vaga: BRILLA[j.gt][0], clara: BRILLA[j.gt][1] });
  // Los del predio que llegan el día 3 (las dos visitas, el afiche y el perro) no se piden antes.
  const d3 = etapa() >= 2;
  for (const s of SECRETOS) if (!sec.includes(s.id) && (d3 || !['diez', 'siete', 'ags', 'perro'].includes(s.id))) l.push({ que: `Un secreto (${s.lugar === 'playa' ? 'en la playa' : 'en el predio'})`, vaga: s.vaga, clara: s.clara });
  for (const gt of Object.keys(LEYENDAS)) {
    if (!ley.includes(gt)) continue; // las que no aparecieron ya están como secretos
    if (!car.includes(gt)) l.push({ que: `Carta secreta de ${gt}`, vaga: LEYENDAS[gt].lugar === 'predio' ? `${gt} se esconde en el predio y tiene una carta guardada.` : `${gt} está de vacaciones en la playa y tiene una carta guardada.`, clara: `Hablá con ${gt} ${LEYENDAS[gt].lugar === 'predio' ? 'en el predio' : 'en la playa'}, escuchá su historia y aceptale el desafío.` });
  }
  for (const r of RIVALES) if (!riv.includes(r.id)) l.push({ que: `Figurita de ${r.nombre} (${r.club})`, vaga: vis.includes(r.id) ? `${r.nombre} te espera en la playa con un desafío.` : 'Hay figuras de otros clubes que aparecen cuando pasa algo en la playa.', clara: vis.includes(r.id) ? `Buscá a ${r.nombre} en la playa (punto verde agua en el radar) y ganale el desafío.` : evento(r.evento) });
  return l;
}

export async function abrirPistas() {
  const m = estado.mision; if (!m) return dialogo('Pistas', 'Primero subí al avión y llegá a Río.', [['Ok']]);
  const l = pendientes();
  const fig = (m.figuritas || []).length, bri = (m.brillos || []).length, sec = (m.secretos || []).length;
  const resumen = `Figuritas ${fig} de ${JUGADORES.length} · brillantes ${bri} de ${JUGADORES.length} · secretos ${sec} de ${TOTAL}`;
  if (!l.length) return dialogo('Pistas', resumen + '\n\nNo te falta nada. Sos de Top Secret de verdad.', [['Listo']]);
  let i = (m.pistaSig || 0) % l.length, clara = false;
  for (;;) {
    const p = l[i];
    const r = await dialogo(`Pista · ${p.que}`, `${clara ? p.clara : p.vaga}\n\n${resumen} · te faltan ${l.length} cosas.`, [...(clara ? [] : [['Más clara', 'clara']]), ['Otra pista', 'otra'], ['Cerrar', 'no']]);
    if (r === 'clara') { clara = true; continue; }
    if (r === 'otra') { i = (i + 1) % l.length; clara = false; m.pistaSig = i; guardar(); continue; }
    m.pistaSig = (i + 1) % l.length; guardar(); return;
  }
}
