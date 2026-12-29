/**
 * One-off: set de renders de plantel T4 (Frente4, Brazos4, Pose4) con el Kit 1
 * de T4 (negro con detalles dorados, escudo "Clean logo" dorado del rebrand),
 * para todo el plantel de convocatoria. Mismo metodo que renders-nuevos-once.mjs
 * (T3): Frente4 se arma desde referencias; Brazos4/Pose4 salen del Frente4 propio.
 *
 * Fuentes en Documents/TOP SECRET/Fotos/T4 (capturas in-game + lamina del kit).
 * Guarda en Renders/<gamertag>/<Pose>.png y copia Frente4 a Renders/T4-Frentes/.
 * Saltea lo que ya existe, asi que se puede relanzar para retomar.
 *
 * Env: PLAYER_ONLY=a,b  POSES_ONLY=Frente4,...  FORCE=1 (regenerar aunque exista)
 *      MOTOR=gemini: por Gemini web (Nano Banana) cuando ChatGPT no tiene cupo; fondo magenta recortado a transparente.
 */
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { generateImage, deleteChatById, currentChatId } from './generate-image-chatgpt.mjs';
import { FOTOS_DIR } from './lib/env.mjs';
import { generarConGeminiWeb, quitarMagenta, encuadrarRender, FONDO_MAGENTA } from './lib/gemini-web.mjs';

const GEMINI = process.env.MOTOR === 'gemini';

const SRC_DIR = path.join(FOTOS_DIR, 'T4');
// Caras tapadas: con la lámina original ChatGPT copiaba la cara del modelo del
// video en vez la del jugador (pasó con Lautavester7).
const KIT_SHEET = path.join(SRC_DIR, 'KIT1-T4-referencia-sin-cara.png');
const CREST_GOLD = path.resolve('logos/rebrand/Clean logo Dorado.png');
// Kit de arquero: único dato del juego es la carta de adri_cai. Una vez aprobado
// su Frente4, ese render pasa a ser la referencia del kit para el resto de los arqueros.
const CREST_WHITE = path.join(SRC_DIR, 'escudo-clean-blanco.png');
const GK_KIT_REF = [path.resolve('Renders/adri_cai/Frente4.png'), path.join(SRC_DIR, 'adri_cai - carta.png')];
const T4_FRENTES_DIR = path.resolve('Renders/T4-Frentes');

// idRefs: null = usar su Frente3 de T3 (misma cara/look, cambia solo el kit).
const t4 = (k, withBody) => [`${k} - carta.png`, ...(withBody ? [`${k} - cuerpo.png`] : [])].map(f => path.join(SRC_DIR, f));
const PLAYERS = [
  { key: 'adri_cai',         num: 99, gk: true, idRefs: t4('adri_cai', true) },
  { key: 'Juan_Martinez4',   num: 6  },
  // Vuelve en la T5 (2026-12-09). Con su Frente3 entero ChatGPT copiaba el kit viejo (AIA): se adjunta SOLO la cara
  // recortada de ese render y, como referencia del kit, el Frente4 aprobado de un compañero.
  { key: 'fedeavv9',         num: 9, idRefs: [path.join(SRC_DIR, 'fedeavv9 - cara.png')], kitExtra: [path.resolve('Renders/Guiidow/Frente4.png')],
    lookNote: 'La imagen es SOLO su cara (recorte de su render anterior): pelo corto rubio platinado, barba candado corta, piel trigueña, cuello tatuado. Además tiene los DOS brazos cubiertos de tatuajes y una muñequera blanca en la muñeca derecha. El segundo render adjunto es de un COMPAÑERO (otra persona): de él copiá SOLO el uniforme completo, nunca la cara.' },
  // Alta T5 (2026-12-09): lateral derecho, #4. Carta y cuerpo recortados de la captura que mandó Juan.
  { key: 'menardi__14',      num: 4, idRefs: [...t4('menardi__14', true), path.join(SRC_DIR, 'menardi__14 - cara.png')], kitExtra: [path.resolve('Renders/Guiidow/Frente4.png')],
    lookNote: 'Pelo negro corto con los costados rapados, barba negra tupida y prolija, piel trigueña, contextura atlética. En la carta lleva otro uniforme (negro de otro club): IGNORALO. El render de un COMPAÑERO adjunto (otra persona) es la referencia del uniforme: copiá SOLO el uniforme, nunca la cara.' },
  // Alta T5 (2026-12-10): delantero, #11, PS5, arquetipo RUNNER. Carta, cuerpo y cara recortados de la captura de su
  // perfil del juego que mandó Juan por WhatsApp.
  { key: 'BlackPanther-CG',  num: 7,  idRefs: [...t4('BlackPanther-CG', true), path.join(SRC_DIR, 'BlackPanther-CG - cara.png')], kitExtra: [path.resolve('Renders/Guiidow/Frente4.png')],
    lookNote: 'Piel morena, pelo corto rubio teñido con rulos apretados arriba y los costados más cortos, barba candado negra corta, contextura atlética. Tiene el ANTEBRAZO IZQUIERDO completo tatuado (tatuaje grande de colores) y usa guantes azules de jugador de campo (NO es arquero: lleva el uniforme de jugador, nunca el de arquero). En la carta y en el cuerpo lleva otros uniformes (rojo y blanco a rayas; blanco de otro club): IGNORALOS. El render de un COMPAÑERO adjunto (otra persona) es la referencia del uniforme: copiá SOLO el uniforme, nunca la cara.' },
  // Alta T5 (2026-12-17): defensa central, #3, PS, Argentina, arquetipo BOSS (Jefe) nivel 37. Carta, cuerpo y cara
  // recortados de la captura de su perfil que Juan se mandó por WhatsApp.
  { key: 'Nahuel-Perez-1',   num: 3,  idRefs: [...t4('Nahuel-Perez-1', true), path.join(SRC_DIR, 'Nahuel-Perez-1 - cara.png')],
    lookNote: 'Piel trigueña clara, pelo negro MUY corto (casi rapado, apenas más largo arriba), sin barba, mandíbula marcada, cara joven y seria, contextura atlética. Cara descubierta, SIN anteojos (los anteojos de sol y los guantes del avatar de cuerpo entero son de su versión informal: NO van), ojos marrones, leve sonrisa, como en la CARTA. Manos sin guantes. NO es arquero: lleva el uniforme de jugador. En la carta lleva otro uniforme (negro de otro club, Chelsea) y en el cuerpo ropa de entrenamiento (musculosa gris, short gris): IGNORALOS. La cara sale de la carta; el cuerpo, solo para el físico. Dorsal 3.' },
  // Alta T5 (2026-12-18): defensa central, #16, PS, Argentina, arquetipo BOSS (Jefe) nivel 53. Carta, cuerpo y cara
  // recortados de la captura de su perfil que Juan se mandó por WhatsApp. Gamertag en mayúsculas, así figura en EA.
  { key: 'TP-MADLIONSYT',    num: 16, idRefs: [...t4('TP-MADLIONSYT', true), path.join(SRC_DIR, 'TP-MADLIONSYT - cara.png')],
    lookNote: 'Piel trigueña clara, pelo CASTAÑO OSCURO muy ENRULADO, rulos apretados y voluminosos que forman una melena redonda hasta las orejas y la nuca, sin barba, cara joven, cejas finas, ojos marrones, expresión seria y tranquila, contextura atlética y alta. Cara descubierta, sin anteojos ni accesorios, como en la CARTA. Manos sin guantes. NO es arquero: lleva el uniforme de jugador. En la carta lleva otro uniforme (negro de otro club, Chelsea) y en el cuerpo ropa informal (remera gris, pantalón jogging gris): IGNORALOS. La cara sale de la carta; el cuerpo, solo para el físico. Dorsal 16.' },
  // Vuelve en la T5 (2026-12-24): delantero, #30 (el 19 lo tiene gualichoo), PS, Argentina, TARGET nivel 52. Carta,
  // cuerpo y cara recortados de la captura de su perfil que Juan se mandó por WhatsApp. Antes jugó T1–T3 (coordinador).
  { key: 'zPibu__',          num: 30, idRefs: [...t4('zPibu__', true), path.join(SRC_DIR, 'zPibu__ - cara.png')], kitExtra: [path.join(SRC_DIR, 'kit-campo-sin-cara.png')],
    lookNote: 'OJO: la imagen del kit sin cabeza es de OTRA persona (#20): de ella SOLO se copia la ropa (manga larga); el número de este jugador es el 30. Piel morena oscura, AFRO grande y voluminoso de rulos apretados GRIS PLATEADO casi blanco, BARBA completa tupida BLANCA/canosa con bigote blanco, cara madura y seria, contextura atlética, camiseta de manga LARGA. En la carta lleva otro uniforme (negro con "USDC" y el león del juego): IGNORALO, va el kit del club. El render de un COMPAÑERO adjunto (otra persona) es solo la referencia del kit.' },
  // Jugador de PRUEBA en el arco (2026-12-24): arquero, PS, Argentina, OCTOPUS nivel 70. No es del plantel: solo para
  // elegirlo como invitado en el arco de la convocatoria. Captura del perfil que Juan se mandó por WhatsApp.
  { key: 'cocoymona',        num: 1, gk: true, idRefs: [...t4('cocoymona', true), path.join(SRC_DIR, 'cocoymona - cara.png')], kitExtra: [path.join(SRC_DIR, 'kit-arquero-sin-cara.png')],
    lookNote: 'OJO: la imagen del kit sin cabeza es de OTRA persona (otro arquero, piel oscura, #12): de ella SOLO se copia la ropa; la piel, la cara y el número NO. El número de este jugador es el 1. Piel trigueña CLARA (no oscura), pelo AZUL corto con los costados más cortos y algo de volumen arriba, bigote y barba candado finos, cara joven. El ANTEBRAZO IZQUIERDO tatuado con tatuajes de colores. SIN anteojos (los anteojos rojos del avatar de cuerpo entero no los usa en la cancha). En la carta lleva otro kit de arquero (con "USDC" y el león del juego): ignorá sponsor y escudo. Contextura atlética.' },
  // Leyendas (ex jugadores que a veces vienen a jugar, 2026-12-29): se eligen para el invitado en la convocatoria. Con su número histórico.
  { key: 'cansitrGd22_',     num: 22, idRefs: ['cara', 'cuerpo'].map(x => path.join(SRC_DIR, `cansitrGd22_ - ${x}.png`)), kitExtra: [path.join(SRC_DIR, 'kit-campo-sin-cara.png')],
    lookNote: 'Piel clara, AFRO enorme y redondo color FUCSIA/bordó, barba candado del mismo fucsia, anteojos deportivos envolventes de marco oscuro y lente verde oliva, tatuaje negro de líneas curvas en el cuello. Muñequera violeta en la muñeca derecha y venda blanca en la mano izquierda. Lleva un uniforme viejo de otra marca: IGNORALO. El render sin cabeza es de OTRA persona (#20): de él SOLO se copia la ropa; el número, la piel y la cara NO. NO es arquero: lleva el uniforme de jugador. Dorsal 22.' },
  { key: 'Zurdo-_CABJ12',    num: 13, idRefs: ['cara', 'cuerpo'].map(x => path.join(SRC_DIR, `Zurdo-_CABJ12 - ${x}.png`)), kitExtra: [path.join(SRC_DIR, 'kit-campo-sin-cara.png')],
    lookNote: 'Piel MUY pálida y rosada, cabeza completamente RAPADA (calvo), sin barba, cejas claras casi invisibles, ojos entrecerrados, pómulos y mandíbula muy marcados, labios finos con las comisuras hacia abajo, gesto duro, tatuaje negro de líneas curvas en el cuello. El primer plano del juego deforma la cara: la nariz, la boca y las proporciones salen de la captura de CUERPO ENTERO (cara natural y creíble); el primer plano sirve para el color de piel y el tatuaje del cuello. Brazo izquierdo con tatuaje negro fino. Manos sin guantes. Lleva un uniforme viejo de otra marca: IGNORALO. El render sin cabeza es de OTRA persona (#20): de él SOLO se copia la ropa; el número, la piel y la cara NO. NO es arquero: lleva el uniforme de jugador. Dorsal 13.' },
  // Alta T5 (2026-12-16): mediocampista, #21, PS, Uruguay, arquetipo MAESTRO nivel 63. Carta, cuerpo y cara recortados de
  // la captura de su perfil que Juan se mandó por WhatsApp.
  { key: 'Starkhei',         num: 21, idRefs: [...t4('Starkhei', true), path.join(SRC_DIR, 'Starkhei - cara.png')],
    lookNote: 'Piel blanca, pelo castaño oscuro corto peinado hacia el costado con los lados más cortos, BARBA completa oscura y prolija (bigote y barba en candado tupida), cejas gruesas, contextura atlética. Usa una muñequera negra en la muñeca izquierda y una venda negra en la mano/muñeca derecha. NO es arquero: lleva el uniforme de jugador. En la carta lleva otro uniforme (negro de otro club con sponsor USDC) y en el cuerpo uno blanco de otro club (Nacional, sponsor antel): IGNORAR esos uniformes, solo sirven para la cara, el pelo, la barba y el físico.' },
  // Alta T5 (2026-12-15): extremo derecho, #19, PS5, arquetipo TARGET nivel 68. Carta, cuerpo y cara recortados de la
  // captura de su perfil del juego que mandó Juan por WhatsApp.
  { key: 'gualichoo',        num: 19, idRefs: [...t4('gualichoo', true), path.join(SRC_DIR, 'gualichoo - cara.png')],
    lookNote: 'Piel negra, AFRO ENORME y voluminoso de rulos RUBIO PLATINADO (casi blanco) que le cae sobre la frente, cara madura y seria, sin barba marcada, contextura atlética. Usa guantes de jugador de campo de colores (blancos con manchas rosa, azul y amarillo). NO es arquero: lleva el uniforme de jugador. En la carta lleva otro uniforme (negro de otro club con sponsor USDC) y en el cuerpo ropa de calle (buzo gris con brazalete verde): IGNORALOS. El uniforme sale SOLO de la lámina del kit. La cara, el pelo afro rubio y el color de piel salen SOLO de sus capturas: es una persona de piel negra con afro rubio enorme, nunca rapado ni con cresta. Dorsal 19 en el short.' },
  // Alta T5 (2026-12-15): mediocentro y extremo, #10, arquetipo MAESTRO nivel 56, Mozambique. Gamertag con espacio
  // (así lo devuelve la API de EA). Carta, cuerpo y cara recortados de la captura del perfil que mandó Juan por WhatsApp.
  { key: 'Daniel Osvaldo9',  num: 10, idRefs: [...t4('Daniel Osvaldo9', true), path.join(SRC_DIR, 'Daniel Osvaldo9 - cara.png'), path.join(SRC_DIR, 'Daniel Osvaldo9 - avatar.png')], kitExtra: [path.resolve('Renders/Guiidow/Frente4.png')],
    lookNote: 'Piel negra muy oscura, cabeza completamente RAPADA (calvo, sin pelo), sin barba, cara delgada y alargada, labios gruesos, contextura alta y delgada. Usa SIEMPRE unos anteojos deportivos envolventes con lente espejada roja-naranja-amarilla que le tapan los ojos (como visera). Tiene una manga de compresión AZUL en el brazo izquierdo y guantes de jugador de campo de colores (azul y rosa). NO es arquero: lleva el uniforme de jugador. En la carta y en el cuerpo lleva otra ropa (negra de otro club con sponsor; musculosa gris): IGNORALA. El render de un COMPAÑERO adjunto (otra persona) es la referencia del uniforme: copiá SOLO el uniforme, nunca la cara.' },
  // Look T5 (2026-12-09): reemplaza al v2. Su render anterior queda en Renders/Ivan_Cabj_La12/T4/.
  { key: 'Ivan_Cabj_La12',   num: 12, gk: true, idRefs: [...['carta','cuerpo','cara'].map(x => path.join(SRC_DIR, 'Ivan_Cabj_La12-t5 - ' + x + '.png'))], kitExtra: [path.resolve('Renders/Ivan_Cabj_La12/T4/Frente4.png')],
    lookNote: 'Look NUEVO (reemplaza por completo al anterior): piel oscura, pelo AZUL corto peinado hacia arriba en cresta (SIN trenzas ni rastas largas), barba corta canosa (blanca/gris), SIN anteojos. Las imágenes son su carta y su avatar del juego: en la carta lleva otro uniforme y en el cuerpo ropa de calle: IGNORALOS. El render de arquero adjunto es de él con el look VIEJO: copiá de ahí SOLO el kit de arquero, nunca la cara ni el pelo.' },
  // Look T5 (2026-12-09). Render anterior en Renders/rivarola90/T4/.
  { key: 'rivarola90',       num: 2, idRefs: [...['carta','cuerpo','cara'].map(x => path.join(SRC_DIR, 'rivarola90-t5 - ' + x + '.png'))], kitExtra: [path.resolve('Renders/Guiidow/Frente4.png')],
    lookNote: 'Look NUEVO (reemplaza por completo al anterior): piel morena/trigueña, rastas largas castaño oscuro atadas hacia atrás que caen por la espalda, barba ANCHA y tupida BLANCA/canosa, bigote blanco, SIN vincha, contextura atlética. Las imágenes son su carta y su avatar del juego con el LOOK NUEVO de la T5: en la carta lleva otro uniforme (negro de otro club) y en el cuerpo ropa de calle: IGNORALOS. El render de un COMPAÑERO adjunto (otra persona) es la referencia del uniforme: copiá SOLO el uniforme, nunca la cara.' },
  { key: 'Alexisraies23',    num: 3  },
  // Look T5 (2026-12-09): reemplaza al v2. Render anterior en Renders/Cabers14/T4/.
  { key: 'Cabers14',         num: 5, idRefs: [...['carta','cuerpo','cara'].map(x => path.join(SRC_DIR, 'Cabers14-t5 - ' + x + '.png'))], kitExtra: [path.resolve('Renders/Guiidow/Frente4.png')],
    lookNote: 'Look NUEVO (reemplaza por completo al anterior, ya NO tiene rasgos asiáticos): piel negra/oscura, pelo GRIS plateado con rulos abultados a media altura, SIN barba, rostro serio, contextura delgada. Las imágenes son su carta y su avatar del juego con el LOOK NUEVO de la T5: en la carta lleva otro uniforme (negro de otro club) y en el cuerpo ropa de calle: IGNORALOS. El render de un COMPAÑERO adjunto (otra persona) es la referencia del uniforme: copiá SOLO el uniforme, nunca la cara.' },
  { key: 'Huber236',         num: 11 },
  { key: 'Guiidow',          num: 20 },
  { key: 'Lil_Dekuroko',     num: 22 },
  { key: 'Juanchyroman08',   num: 18 },
  { key: 'kee_viin03',       num: 21 },
  // Look T5 (2026-12-09). Render anterior en Renders/RS32-DaniStone/T4/.
  { key: 'RS32-DaniStone',   num: 8,  idRefs: [...['carta','cuerpo','cara'].map(x => path.join(SRC_DIR, 'RS32-DaniStone-t5 - ' + x + '.png'))], kitExtra: [path.resolve('Renders/Guiidow/Frente4.png')],
    lookNote: 'Look NUEVO (reemplaza al anterior): piel clara, pelo FUCSIA/magenta con rulos, corto a media altura (ya NO violeta), sin barba, rostro joven, SIN anteojos (los anteojos del avatar no los usa en la cancha), tatuajes en la pierna izquierda. Las imágenes son su carta y su avatar del juego con el LOOK NUEVO de la T5: en la carta lleva otro uniforme (negro de otro club) y en el cuerpo ropa de calle: IGNORALOS. El render de un COMPAÑERO adjunto (otra persona) es la referencia del uniforme: copiá SOLO el uniforme, nunca la cara.' },
  { key: 'Lautavester7',     num: 7,  idRefs: t4('Lautavester7'), renewed: true,
    lookNote: 'Misma persona que en su Frente3 (piel oscura, barba tupida, pelo corto oscuro). Lo nuevo según la carta: anteojos deportivos envolventes ROJOS (ya no verdes).' },
  { key: 'CipriMancini',     num: 14, idRefs: t4('CipriMancini'), renewed: true,
    lookNote: 'Misma cara que en su Frente3, pero con el look nuevo de la carta: pelo castaño con rulos por encima de los hombros (ya NO el afro azul), anteojos deportivos ROJOS, manga térmica azul con estampado rojo en el brazo derecho y manga/guante azul en el izquierdo.' },
  { key: 'Elianja20',        num: 24, idRefs: t4('Elianja20', true) },
  { key: 'endiabladorojo66', num: 66, idRefs: t4('endiabladorojo66', true) },
  { key: 'nikileo527',       num: 10, idRefs: t4('nikileo527', true) },
  { key: 'pepolemmo2710',    num: 15, idRefs: t4('pepolemmo2710', true) },
  { key: 'NicoBJ_96',        num: 9,  idRefs: t4('NicoBJ_96', true) },
  { key: 'davidelapaternal', num: 34, idRefs: t4('davidelapaternal'),
    lookNote: 'Rasgos del este asiático, piel clara, pelo negro lacio con flequillo que le cae sobre la frente, sin barba, contextura atlética, SIN anteojos, SIN tatuajes y SIN mangas térmicas. En la carta lleva el kit de otro club (LAFC, con "BMO" y adidas): NO va nada de ese uniforme.' },
];

const POSES = {
  Frente4: 'De pie, mirando de frente a cámara, brazos totalmente extendidos hacia abajo pegados al cuerpo, postura relajada y erguida, expresión seria y profesional.',
  Brazos4: 'De pie, mirando de frente a cámara, brazos cruzados sobre el pecho, postura firme y segura, expresión seria.',
  Pose4:   'De pie, mirando de frente a cámara, brazos abiertos hacia los costados a la altura de los hombros con las palmas hacia arriba en gesto de bienvenida, postura relajada.',
};

const FORMAT_BLOCK = `Cuerpo entero de pies a cabeza, con margen de aire arriba y abajo, cámara frontal, encuadre de estudio tipo ficha de videojuego (tarjeta de jugador), formato vertical 1024x1536. Fondo PNG con canal alfa real, completamente transparente — cero viñeta, resplandor, aura de color o degradado. Iluminación de estudio limpia y uniforme. Nada de texto, títulos, marcos ni marcas de agua.`;

function gkKitBlock(player) {
  const fromRender = player.key !== 'adri_cai';
  return `KIT DE ARQUERO TEMPORADA 4 — ${fromRender
    ? 'copialo EXACTO del render aprobado de otro arquero del plantel ("Frente4.png" adjunto): mismo diseño, colores, escudo y ubicación de cada elemento. Ese render es solo referencia del kit: la cara NO es la de este jugador.'
    : 'copialo de la carta in-game adjunta (el jugador lleva puesto el kit de arquero nuevo).'}
   - Camiseta NARANJA con estampado de ondas/zigzag AMARILLO en todo el cuerpo y las mangas, cuello redondo rojo-anaranjado.
   - Swoosh de Nike BLANCO en el pecho (lado derecho del jugador).
   - ESCUDO: en el pecho (lado izquierdo del jugador) va el escudo del club "escudo-clean-blanco.png" adjunto (espía con sombrero, anteojos y cuello de gabardina) en BLANCO liso, NO el león del juego. Sin deformarlo.
   - SIN sponsor en el pecho ni parches de liga.
   - Short ROJO con el mismo escudo blanco chico en una pierna y dorsal número ${player.num} en BLANCO en la otra.
   - Medias ROJAS.
   - Guantes de arquero puestos (los del propio jugador en sus fotos), botines y accesorios del propio jugador.`;
}

function kitBlock(player) {
  if (player.gk) return gkKitBlock(player);
  const dorsal = player.num != null
    ? `Dorsal número ${player.num} en BLANCO en la parte delantera del short (pierna izquierda del jugador, arriba del swoosh), mismo estilo tipográfico que el "6" de la lámina.`
    : 'SIN número en el short.';
  return `KIT TEMPORADA 4 — copialo de la lámina "KIT1-T4-referencia.png" adjunta (capturas del juego):
   - Camiseta NEGRA con cuello en V y ribete dorado con patrón ornamental en el cuello, vivos dorados finos a los costados, franja dorada con patrón en la manga.
   - Swoosh de Nike DORADO en el pecho (lado derecho del jugador).
   - ESCUDO: en el pecho (lado izquierdo del jugador) y abajo en la pierna derecha del short va el escudo del club "Clean logo Dorado.png" adjunto (espía con sombrero, anteojos y cuello de gabardina, dorado metalizado), NO el león que se ve en la lámina — el león es del juego y hay que reemplazarlo. Sin deformar el escudo.
   - SIN sponsor en el pecho (nada de "AIA" ni ningún otro texto).
   - Short NEGRO con swoosh dorado y vivo dorado. ${dorsal}
   - Medias NEGRAS con banda dorada ornamental a media pierna y swoosh dorado.
   - Largo de mangas, mangas térmicas, guantes, cintas, botines y accesorios: los del propio jugador en sus fotos.`;
}

function buildFrentePrompt(player) {
  const idSource = player.renewed
    ? `Te adjunto su render de la temporada pasada ("Frente3.png", ignorá ese uniforme viejo con "AIA") y la carta in-game NUEVA con su look actual. ${player.lookNote} Copiá exactamente esa cara, tono de piel y contextura.`
    : player.idRefs
    ? 'Te adjunto capturas in-game del jugador (carta del club y, si está, su avatar de cuerpo entero con ropa casual). La CARTA es la fuente de verdad de su apariencia: copiá exactamente de la carta la cara, peinado/tocado, vello facial, tatuajes, accesorios (anteojos, máscaras, bandanas, mangas, guantes), tono de piel y contextura. El avatar de cuerpo entero es su versión INFORMAL: solo sirve para ver el cuerpo; su ropa y los accesorios que NO están en la carta (anteojos de sol, guantes, etc.) NO van.' + (player.lookNote ? ' ' + player.lookNote : '')
    : `Te adjunto el render oficial de la temporada pasada de este jugador ("Frente3.png"). Es la fuente de verdad de su apariencia: copiá exactamente cara, peinado, vello facial, tatuajes, accesorios, tono de piel y contextura. IGNORÁ su uniforme (el negro con "AIA" blanco): ese kit ya no se usa.`;
  return `Sos el diseñador de renders oficiales de Top Secret FC, club argentino de fútbol virtual (EA Sports FC Clubs Pro). Necesito el render de plantel de la Temporada 4 del jugador ${player.key}: un cutout de cuerpo entero para su ficha.

═══ JUGADOR ═══
${idSource}

${player.gk ? '' : 'IMPORTANTE: la lámina del kit muestra a un modelo genérico del juego con la cara tapada — NO es el jugador. La cara sale SOLO de las fotos del jugador.\n'}
═══ UNIFORME ═══
${kitBlock(player)}

═══ POSE ═══
${POSES.Frente4}

═══ FORMATO ═══
${FORMAT_BLOCK}

Generá la imagen ahora.`;
}

function buildFollowupPrompt(poseName) {
  return `Te adjunto el render aprobado de este jugador. Hacé exactamente al mismo jugador, con el mismo kit idéntico (mismo escudo, swoosh, dorsal, medias y accesorios), en esta pose: ${POSES[poseName]}

${FORMAT_BLOCK}

Generá la imagen ahora.`;
}

async function main() {
  const browser = await chromium.connectOverCDP('http://localhost:9222');
  const context = browser.contexts()[0];
  const page = await context.newPage();
  page.setDefaultTimeout(0);
  fs.mkdirSync(T4_FRENTES_DIR, { recursive: true });

  const only = process.env.PLAYER_ONLY?.split(',');
  const poses = process.env.POSES_ONLY ? process.env.POSES_ONLY.split(',') : Object.keys(POSES);
  const results = [];

  try {
    for (const player of PLAYERS.filter(p => !only || only.includes(p.key))) {
      const destDir = path.resolve('Renders', player.key);
      fs.mkdirSync(destDir, { recursive: true });
      const ownFrente = path.join(destDir, 'Frente4.png');

      for (const poseName of poses) {
        const shotId = `${player.key}_${poseName}`;
        const dest = path.join(destDir, `${poseName}.png`);
        if (fs.existsSync(dest) && process.env.FORCE !== '1') {
          console.log(`= ${shotId} ya existe, se saltea.`);
          results.push({ id: shotId, file: dest, skipped: true });
          continue;
        }
        console.log(`\n========== ${shotId} ==========`);

        let attachments, prompt;
        if (poseName === 'Frente4') {
          const prev = path.join(destDir, 'Frente3.png');
          const idRefs = player.renewed ? [prev, ...player.idRefs] : (player.idRefs || [prev]);
          const kitRefs = !player.gk ? [KIT_SHEET, CREST_GOLD]
            : player.key === 'adri_cai' ? [CREST_WHITE]
            : [GK_KIT_REF[0], CREST_WHITE];
          attachments = [...kitRefs, ...(player.kitExtra || []), ...idRefs].filter(f => fs.existsSync(f));
          prompt = buildFrentePrompt(player);
        } else {
          if (!fs.existsSync(ownFrente)) {
            console.log('  Sin Frente4 — se saltea.');
            results.push({ id: shotId, file: null });
            continue;
          }
          attachments = [ownFrente];
          prompt = buildFollowupPrompt(poseName);
        }

        if (GEMINI) prompt = prompt.replace(/Fondo PNG con canal alfa real[^.]*\./, FONDO_MAGENTA).replace(/formato vertical 1024x1536/, 'formato VERTICAL 2:3');
        let done = false;
        for (let attempt = 1; attempt <= 2 && !done; attempt++) {
          try {
            if (GEMINI) {
              const buf = await generarConGeminiWeb(page, attachments, prompt);
              { const dc = path.resolve('fuentes/gemini-crudos', player.key); fs.mkdirSync(dc, { recursive: true }); fs.writeFileSync(path.join(dc, poseName + '-gemini-crudo.png'), buf); }
              fs.writeFileSync(dest, await encuadrarRender(await quitarMagenta(buf)));
              if (poseName === 'Frente4') fs.copyFileSync(dest, path.join(T4_FRENTES_DIR, `${player.key}.png`));
              console.log(`  OK (Gemini) -> ${dest}`);
              results.push({ id: shotId, file: dest });
              done = true;
              continue;
            }
            const { filename } = await generateImage(
              page, { date: `t4-${shotId}` }, poseName.toLowerCase(), prompt,
              // excludeSizes: que no tome un adjunto como si fuera la imagen generada (pasó con el cuerpo de Daniel Osvaldo9).
              // Sin el 1024x1536: es el tamaño del render que se pide (y el de los Frente4 de referencia).
              { freshChat: true, excludeSrcs: [], attachments, excludeSizes: (await Promise.all(attachments.map(async a => { const m = await sharp(a).metadata(); return [m.width, m.height]; }))).filter(([w, h]) => !(w === 1024 && h === 1536)) }
            );
            fs.renameSync(path.join('Renders/Daily News', filename), dest);
            if (poseName === 'Frente4') fs.copyFileSync(dest, path.join(T4_FRENTES_DIR, `${player.key}.png`));
            console.log(`  OK -> ${dest}`);
            results.push({ id: shotId, file: dest });
            done = true;
          } catch (e) {
            console.log(`  Error (intento ${attempt}/2): ${e.message.split('\n')[0]}`);
          }
          if (!GEMINI) await deleteChatById(page, currentChatId(page)).catch(() => {});
        }
        if (!done) results.push({ id: shotId, file: null });
      }
    }
  } finally {
    // Nunca browser.close(): es el Chrome persistente del pipeline.
    await page.close().catch(() => {});
  }

  console.log('\n===== RESUMEN =====');
  results.forEach(r => console.log(`${r.file ? 'OK' : 'FALTA'} ${r.id}${r.skipped ? ' (ya estaba)' : ''}`));
}

main().then(() => process.exit(0)).catch(e => { console.error('Error fatal:', e.message); process.exit(1); });
