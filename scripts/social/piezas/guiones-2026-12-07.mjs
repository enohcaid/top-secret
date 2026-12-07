#!/usr/bin/env node
// Guion de la semana del lunes 7/12 al domingo 13/12 (Juan, 2026-12-07: "hagamos el contenido viral para esta semana").
// El turno del lunes 7 (14:00) ya pasó: quedan martes 8, jueves 10, viernes 11 y sábado 12 a las 14:00.
//
// Criterio: VISTAS de los reels (pestaña Reels del perfil, leídas el 7/12; mediana ≈ 230):
//   arriba: "Decidí en 3 segundos" 1421 (la segunda vez que una decisión de juego pasa las mil: "¿Salís o te quedás?"
//           1779) · "Un día en la vida: noche de triple fecha" 614 · "Tres ligas a la vez: lo que aprendimos" 338
//   abajo:  promo de la promoción 97 · goles de VPN en cámara lenta 136 · "la semana en datos" 174/157/139 ·
//           "Cosas que solo entendés si jugás Clubs Pro" 184
//   → sigue ganando lo que hace jugar al que mira (decidir, adivinar, contestar) con jugadas reales; lo que muestra
//     solo lo nuestro (goles, resultados, promo) queda abajo de la mediana. Se usa el mecanismo con espacio y en
//     formatos nuevos (feedback_no_repetir), no la misma pieza otra vez. Nada de arquero (Juan, 30/11: "basta de
//     contenido de se cae el arquero").
//
// Contexto real: semana dura (7 derrotas seguidas del 1 al 2/12, promoción perdida, WO ganado el 3/12). Jornada real
// de 22:30 a 00:30.
//
//   node scripts/social/piezas/guiones-2026-12-07.mjs              → carga el lote en aprobar.html
//   node scripts/social/piezas/guiones-2026-12-07.mjs --revisar    → solo pasa los textos por el revisor
//   node scripts/social/piezas/guiones-2026-12-07.mjs --actualizar → reemplaza solo las ideas pendientes (respeta las decididas)
import { agregarLote, PAGINA } from '../lib/aprobaciones.mjs';
import { revisarPieza } from '../../../revisar-textos.js';

const idea = (id, formato, guion) => ({ id, red: 'plan', formato, guion: { ...guion, texto: `${guion.texto} #TopSecretFC` }, decision: 'pendiente', texto: '' });

const lote = {
  id: 'viral-guiones-2026-12-07', tipo: 'viral', etapa: 'guion', creado: new Date().toISOString(),
  semanaHasta: '2026-12-13',
  titulo: 'Guion de la semana · lunes 7 al domingo 13 de diciembre',
  bajada: '4 turnos (martes, jueves, viernes y sábado 14:00) + 1 alternativa. Vistas al 7/12: "Decidí en 3 segundos" 1421 y "Un día en la vida" 614; abajo la promo 97 y los goles de VPN 136. Rinde hacer jugar al que mira con jugadas reales',
  piezas: [
    idea('mar-adivina', 'Adiviná cómo termina', {
      cuando: 'Martes 8 · 14:00',
      redes: ['Reel', 'TikTok', 'Short', 'X'],
      gancho: 'La jugada se corta justo antes del final. ¿Gol, atajada o afuera? Tenés hasta que vuelva.',
      escenas: [
        'Jugada real del vivo que corre normal y se corta en negro un instante antes del remate. Tres opciones grandes: GOL, ATAJADA, AFUERA.',
        'Vuelve la imagen con el final real. La opción correcta se pinta de dorado; las otras se apagan.',
        'Segunda y tercera jugada, cada una con un final distinto (que no sean las tres goles).',
        'Cierre: "¿Cuántas acertaste? Contestá 0, 1, 2 o 3."',
      ],
      texto: 'Adiviná cómo termina: gol, atajada o afuera. Tres jugadas reales. ¿Cuántas acertaste?',
      porque: 'Usa el mecanismo de los dos mejores reels ("Decidí en 3 segundos" 1421, "¿Salís o te quedás?" 1779): el que mira participa antes de ver el final. Acá no decide como jugador, predice como espectador, y la respuesta es un número fácil de comentar.',
      crear: 'Grabaciones del vivo de noviembre y diciembre (fuentes/goles/vvivo-*): tres remates con finales distintos, elegidos por código desde los segundos de gol ya marcados y revisados a mano. Corte en negro con un "tic" de 3 segundos, sin voz. Si no hay tres finales distintos, se descarta (no se inventa).',
    }),
    idea('jue-excusas', 'Las excusas de siempre después de perder', {
      cuando: 'Jueves 10 · 14:00',
      redes: ['Reel', 'TikTok', 'Short', 'Carrusel IG'],
      gancho: 'Perdiste en Clubs Pro. Antes de aceptarlo, pasás por estas cinco excusas.',
      escenas: [
        'Ranking del 5 al 1, cada excusa en texto grande sobre una imagen real del juego: "5. El mando anda mal."',
        '"4. Ese pase no lo toqué yo." "3. Ellos eran once y nosotros jugábamos con el que entró a último momento."',
        '"2. Lag. Siempre es el lag." La imagen se traba un segundo, de verdad.',
        '"1. La revancha la ganamos seguro." Cierre: "¿Cuál usaste esta semana?"',
      ],
      texto: 'Las cinco excusas que todos usamos después de perder en Clubs Pro. ¿Cuál usaste esta semana?',
      porque: 'Es el mecanismo de "Todos tenemos uno de estos" (928): algo que le pasó a cualquiera que juega y que se manda por privado. Además le pone humor a una semana con siete derrotas seguidas, sin hablar de nuestros resultados (lo autorreferencial da menos de 150).',
      crear: 'Lista con texto que entra golpe a golpe con la música sobre jugadas reales del vivo (una por excusa); el lag es un congelado real de 1 s con el sonido cortado. Sin nombres de jugadores en ninguna excusa (nadie queda señalado). Carrusel: clave → 5 excusas → resumen → acción. Sin voz.',
    }),
    idea('vie-nunca-sale', 'Las que intentás siempre y nunca salen', {
      cuando: 'Viernes 11 · 14:00',
      redes: ['Reel', 'TikTok', 'Short'],
      gancho: 'Hay jugadas que en Clubs Pro intentás cien veces. Nunca salen. Hasta que un día sale.',
      escenas: [
        'Intentos fallidos reales, cortos y seguidos: el remate de media cancha que va a la tribuna, la rabona que sale al lateral, el taco que nadie esperaba.',
        'Un contador arriba: "intento 1, 2, 3…" que sube rápido.',
        'Silencio y cámara lenta: la tijera de Lautavester7 en el 90+ ante SF Drysdale (3-3), la que sí salió.',
        'Cierre: "¿Cuál es la tuya, la que nunca sale?"',
      ],
      texto: 'Las jugadas que intentás cien veces y nunca salen. Hasta que un día sale. ¿Cuál es la tuya?',
      porque: 'Reconocerse (todos tienen su jugada imposible) más una recompensa al final. Pide una respuesta personal en los comentarios. La tijera ya se mostró en otras piezas, pero acá es el remate de una historia nueva y no el centro del video.',
      crear: 'Intentos fallidos buscados en las grabaciones del vivo (remates desde lejos, tacos) con cortes rápidos al ritmo; la tijera en cámara lenta de fuentes/goles/vvivo-2026-10-22 (2126.5 s). Si no aparecen al menos cuatro intentos fallidos reales, se descarta. Sin voz.',
    }),
    idea('sab-test', 'Test de 5 preguntas: ¿cuánto sabés de Clubs Pro?', {
      cuando: 'Sábado 12 · 14:00',
      redes: ['Reel', 'TikTok', 'Short', 'Carrusel IG'],
      gancho: 'Cinco preguntas de Clubs Pro. Si sacás 5 de 5, entrás a la convocatoria.',
      escenas: [
        'Pregunta 1 en pantalla con tres opciones y una cuenta de 3 segundos (por ejemplo: "¿Cuántos jugadores humanos puede tener un equipo en cancha?").',
        'Se marca la respuesta correcta y suma un punto en un marcador arriba. Preguntas 2 a 4 iguales, cada una con una imagen real del juego.',
        'Pregunta 5, la difícil.',
        'Cierre: "0 a 2: amistoso. 3 a 4: suplente. 5: titular. Contestá con tu puntaje."',
      ],
      texto: 'Cinco preguntas de Clubs Pro. 5 de 5 es titular. ¿Cuánto sacaste?',
      porque: 'Otro formato para hacer jugar al que mira, sin jugadas para predecir: preguntas sobre el juego que cualquiera que juega puede contestar. El puntaje final da un número para comentar y se comparte para competir con amigos.',
      crear: 'Preguntas sobre reglas y mecánicas del modo Clubs que se puedan comprobar (nada de cifras dudosas): se escriben, se revisan y recién después se anima. Marcador animado por código y fondos con imágenes reales del vivo. Carrusel: una placa por pregunta, la respuesta en la siguiente. Voz de Elena solo para leer las preguntas.',
    }),
    idea('alt-defensa', '¿Qué harías vos? Versión defensa', {
      cuando: 'Alternativa (reemplaza a cualquiera de las cuatro)',
      redes: ['Reel', 'TikTok', 'Short', 'X'],
      gancho: 'Sos el último defensor y vienen dos contra uno. ¿Achicás, esperás o vas al cruce?',
      escenas: [
        'Jugada defensiva real del vivo congelada con el defensor en el centro y las tres opciones en pantalla.',
        'Sigue la jugada: lo que hizo de verdad y cómo terminó.',
        'Dos situaciones más: un córner en contra y un contragolpe.',
        'Cierre: "¿Cuántas habrías resuelto mejor?"',
      ],
      texto: 'Sos el último defensor y vienen dos contra uno. ¿Qué hacés? Tres jugadas reales.',
      porque: 'Es "Decidí en 3 segundos" del lado de la defensa. Como el mecanismo es casi el mismo, queda como alternativa y no como primera opción (feedback de no repetir): conviene si alguna de las otras se descarta.',
      crear: 'Mismo motor que "Decidí en 3 segundos" (piezas/2026-11-30-jue-decidi.mjs) con jugadas defensivas nuevas, ninguna repetida. Sin voz.',
    }),
  ],
};

if (process.argv.includes('--actualizar')) {
  const { leer, guardarKV } = await import('../lib/aprobaciones.mjs');
  const data = await leer();
  const l = data.lotes.find(x => x.id === lote.id);
  if (!l) throw new Error(`No existe ${lote.id} en aprobar`);
  const decidida = p => p && p.decision && p.decision !== 'pendiente';
  const nuevas = lote.piezas.map(p => { const vieja = l.piezas.find(x => x.id === p.id); return decidida(vieja) ? vieja : p; });
  l.piezas = [...nuevas, ...l.piezas.filter(p => !lote.piezas.some(x => x.id === p.id) && decidida(p))];
  l.bajada = lote.bajada; l.titulo = lote.titulo;
  await guardarKV('aprobaciones', data);
  console.log(`Lote ${lote.id} actualizado. ${PAGINA}`);
} else if (process.argv.includes('--revisar')) {
  for (const p of lote.piezas) {
    const avisos = revisarPieza({ red: 'instagram', metodo: 'ig-reel', formato: 'Reel', protagonistas: [], texto: p.guion.texto }, lote);
    console.log(`${p.id}: ${avisos.length ? JSON.stringify(avisos) : 'ok'}`);
  }
} else {
  await agregarLote(lote);
  console.log(`Lote ${lote.id} cargado (${lote.piezas.length} ideas). ${PAGINA}`);
}
