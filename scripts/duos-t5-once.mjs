/**
 * One-off (2026-12-09): portada de la Temporada 5 — duplas del plantel que quedó tras el éxodo, mismo estilo
 * que scripts/duos-t4-once.mjs (campaña editorial, fondo negro). Kit: el de la T4 (negro y dorado).
 * Guarda en logos/duos/<slug>.png (fuente) — luego se pasan a .webp y se suben a R2 con nombre nuevo (-t5).
 * Saltea las que ya existen. Env: ONLY=slug1,slug2  FORCE=1
 */
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { generateImage, deleteChatById, currentChatId } from './generate-image-chatgpt.mjs';

const OUT = path.resolve('logos/duos');
const R = (k, kit2) => path.resolve(`Renders/${k}/Frente4${kit2 ? '-k2' : ''}.png`);
const KIT2 = 'el KIT SECUNDARIO de los renders adjuntos — camiseta AZUL FRANCIA con cuello polo, textura tono sobre tono, vivos amarillos finos en hombros y costados, swoosh de Nike AMARILLO y escudo dorado del club en el pecho; short azul francia con vivo amarillo; medias BLANCAS con banda azul. Nada de "CHELSEA" ni leones: el único escudo es el del club.';

const KIT1 = 'el kit de los renders adjuntos — camiseta NEGRA con ribetes dorados ornamentales en cuello y mangas, vivos dorados a los costados, swoosh de Nike dorado y escudo dorado del club (espía con sombrero) en el pecho, short negro con el escudo dorado en una pierna, medias negras con banda dorada.';
// Reglas del short (Juan, 2026-12-08): sin bolsillos, número en la pierna IZQUIERDA del jugador.
const SHORT = 'Los shorts de fútbol NO tienen bolsillos: nadie con las manos en los bolsillos ni metidas en el short. Si se ve el short, el número de cada jugador va SOLO en su pierna IZQUIERDA (de frente, a la derecha de la imagen), en blanco, y el escudo en la otra pierna — igual en todos.';

const DUOS = [
  { slug: 'hero-t5', players: ['Juan_Martinez4', 'Guiidow'],
    who: 'Juan_Martinez4 (#6, pelo castaño claro, barba) y Guiidow (#20, cresta/mohicano corto oscuro con los costados rapados, piel trigueña, perilla)',
    kit: `${KIT1}`,
    scene: 'Los dos de pie espalda con espalda, levemente girados, uno con la cabeza apenas levantada mirando hacia arriba y el otro mirando al costado, actitud segura y serena. Es la foto principal de la web.' },
  { slug: 'duo-t5-medio-ataque', players: ['RS32-DaniStone', 'fedeavv9'],
    who: 'RS32-DaniStone (#13, pelo violeta con rulos, sin barba) y fedeavv9 (#9, pelo corto rubio platinado, barba candado, cuello y los dos brazos tatuados, muñequera blanca en la muñeca derecha)',
    kit: `${KIT1}`,
    scene: 'Hombro con hombro, girados tres cuartos hacia cámara, uno con la pelota bajo el brazo y el otro con los brazos cruzados, mirada fija y seria a cámara.' },
  { slug: 'duo-t5-defensa', players: ['Cabers14', 'rivarola90'],
    who: 'Cabers14 (#5, piel oscura, pelo gris plateado en twists cortos y enrulados, sin barba) y rivarola90 (#2, piel oscura, pelo largo gris plateado hasta los hombros con vincha negra, barba corta)',
    kit: `${KIT1}`,
    scene: 'Espalda con espalda, brazos cruzados, uno mirando al frente y el otro al costado, actitud de muralla defensiva.' },
  { slug: 'duo-t5-arco-lateral', players: ['Ivan_Cabj_La12', 'Huber236'],
    who: 'Ivan_Cabj_La12 (#12, ARQUERO: piel oscura, trenzas largas azul oscuro recogidas, barba corta canosa, sin anteojos) y Huber236 (#8, pelo oscuro peinado hacia arriba, barba prolija, cejas marcadas)',
    kit: `Ivan_Cabj_La12 lleva el kit de ARQUERO de su render — camiseta naranja con ondas amarillas, short y medias rojas, swoosh de Nike blanco y escudo BLANCO del club en el pecho, guantes de arquero puestos. Huber236 lleva ${KIT1}`,
    scene: 'Ivan de pie sosteniendo una pelota con ambas manos a la altura del pecho; Huber a su lado, un paso adelante y girado tres cuartos, con los brazos cruzados. Los dos mirando a cámara.' },
  // Kit 2 con los modelos de frente azules (Renders/<gk>/Frente4-k2.png): reemplaza a la de los laterales que se fueron.
  { slug: 'duo-t5-k2', players: ['Juan_Martinez4', 'Guiidow'], kit2: true,
    who: 'Juan_Martinez4 (#6, pelo castaño claro, barba) y Guiidow (#20, cresta/mohicano corto oscuro con los costados rapados, piel trigueña, perilla)',
    kit: KIT2,
    scene: 'Uno sentado de costado sobre una pelota y el otro de pie apoyando la mano en su hombro, los dos mirando a cámara.' },
  // Foto de "El club" (home) y portada de nosotros.html: el plantel T5 saliendo del túnel. HORIZONTAL.
  { slug: 'manada-t5', players: ['Juan_Martinez4', 'Guiidow', 'RS32-DaniStone', 'fedeavv9', 'Cabers14', 'rivarola90', 'Huber236', 'Ivan_Cabj_La12'],
    who: 'en el orden de los renders adjuntos: 1) Juan_Martinez4 #6 (pelo castaño claro, barba), 2) Guiidow #20 (cresta corta oscura, costados rapados, perilla), 3) RS32-DaniStone #13 (pelo violeta con rulos), 4) fedeavv9 #9 (pelo rubio platinado corto, brazos y cuello tatuados), 5) Cabers14 #5 (rasgos del este asiático, pelo negro corto lacio), 6) rivarola90 #2 (piel oscura, pelo largo gris plateado con vincha negra), 7) Huber236 #8 (pelo oscuro peinado hacia arriba, barba prolija), 8) Ivan_Cabj_La12 #12 ARQUERO (piel oscura, trenzas largas azul oscuro, barba canosa)',
    kit: `los siete jugadores de campo llevan ${KIT1} Ivan_Cabj_La12 lleva el kit de ARQUERO de su render (naranja con ondas amarillas, short y medias rojas, escudo BLANCO, guantes).`,
    horizontal: true,
    scene: 'Los ocho caminan saliendo de un túnel de estadio oscuro hacia la cancha, con luces cálidas al fondo y un poco de humo en el piso. Formación SUELTA y natural, a distintas profundidades, NADA de fila ni de soldados: Juan_Martinez4 y Guiidow adelante, el resto escalonado detrás. Mirada al frente, paso firme. Cuerpo entero.' },
  // v2 (2026-12-09): con menardi__14. Nombre nuevo por el cache de /media/.
  { slug: 'manada-t5-v2', players: ['Juan_Martinez4', 'Guiidow', 'RS32-DaniStone', 'fedeavv9', 'Cabers14', 'rivarola90', 'Huber236', 'menardi__14', 'Ivan_Cabj_La12'],
    who: 'en el orden de los renders adjuntos: 1) Juan_Martinez4 #6 (pelo castaño claro, barba), 2) Guiidow #20 (cresta corta oscura, costados rapados, perilla), 3) RS32-DaniStone #13 (pelo violeta con rulos), 4) fedeavv9 #9 (pelo rubio platinado corto, brazos y cuello tatuados), 5) Cabers14 #5 (rasgos del este asiático, pelo negro corto lacio), 6) rivarola90 #2 (piel oscura, pelo largo gris plateado con vincha negra), 7) Huber236 #8 (pelo oscuro peinado hacia arriba, barba prolija), 8) menardi__14 #4 (pelo negro corto con costados rapados, barba negra tupida, piel trigueña), 9) Ivan_Cabj_La12 #12 ARQUERO (piel oscura, trenzas largas azul oscuro, barba canosa)',
    kit: `los ocho jugadores de campo llevan ${KIT1} Ivan_Cabj_La12 lleva el kit de ARQUERO de su render (naranja con ondas amarillas, short y medias rojas, escudo BLANCO, guantes).`,
    horizontal: true,
    scene: 'Los nueve caminan saliendo de un túnel de estadio oscuro hacia la cancha, con luces cálidas al fondo y un poco de humo en el piso. Formación SUELTA y natural, a distintas profundidades, NADA de fila ni de soldados: Juan_Martinez4 y Guiidow adelante, el resto escalonado detrás. Mirada al frente, paso firme. Cuerpo entero.' },
  // Looks T5 (2026-12-09): Cabers14, rivarola90, Ivan_Cabj_La12 y RS32-DaniStone cambiaron de look.
  { slug: 'duo-t5-medio-ataque-v2', players: ['RS32-DaniStone', 'fedeavv9'],
    who: 'RS32-DaniStone (#13, piel clara, pelo FUCSIA/magenta con rulos, sin barba, manga de tatuajes de colores en un brazo) y fedeavv9 (#9, pelo corto rubio platinado, barba candado, cuello y los dos brazos tatuados, muñequera blanca en la muñeca derecha)',
    kit: `${KIT1}`,
    scene: 'Hombro con hombro, girados tres cuartos hacia cámara, uno con la pelota bajo el brazo y el otro con los brazos cruzados, mirada fija y seria a cámara.' },
  { slug: 'duo-t5-defensa-v2', players: ['Cabers14', 'rivarola90'],
    who: 'Cabers14 (#5, piel negra, pelo GRIS plateado con rulos abultados, sin barba, contextura delgada) y rivarola90 (#2, piel trigueña, rastas largas castaño oscuro atadas hacia atrás, barba ANCHA y tupida BLANCA)',
    kit: `${KIT1}`,
    scene: 'Espalda con espalda, brazos cruzados, uno mirando al frente y el otro al costado, actitud de muralla defensiva.' },
  { slug: 'duo-t5-arco-lateral-v2', players: ['Ivan_Cabj_La12', 'Huber236'],
    who: 'Ivan_Cabj_La12 (#12, ARQUERO: piel oscura, pelo AZUL corto peinado hacia arriba en cresta, barba corta canosa, sin anteojos) y Huber236 (#8, pelo oscuro peinado hacia arriba, barba prolija, cejas marcadas)',
    kit: `Ivan_Cabj_La12 lleva el kit de ARQUERO de su render — camiseta naranja con ondas amarillas, short y medias rojas, swoosh de Nike blanco y escudo BLANCO del club en el pecho, guantes de arquero puestos. Huber236 lleva ${KIT1}`,
    scene: 'Ivan de pie sosteniendo una pelota con ambas manos a la altura del pecho; Huber a su lado, un paso adelante y girado tres cuartos, con los brazos cruzados. Los dos mirando a cámara.' },
  // Kit 2 con los modelos de frente azules (Renders/<gk>/Frente4-k2.png): reemplaza a la de los laterales que se fueron.
  { slug: 'manada-t5-v3', players: ['Juan_Martinez4', 'Guiidow', 'RS32-DaniStone', 'fedeavv9', 'Cabers14', 'rivarola90', 'Huber236', 'menardi__14', 'Ivan_Cabj_La12'],
    who: 'en el orden de los renders adjuntos: 1) Juan_Martinez4 #6 (pelo castaño claro, barba), 2) Guiidow #20 (cresta corta oscura, costados rapados, perilla), 3) RS32-DaniStone #13 (piel clara, pelo fucsia/magenta con rulos, manga de tatuajes de colores), 4) fedeavv9 #9 (pelo rubio platinado corto, brazos y cuello tatuados), 5) Cabers14 #5 (piel negra, pelo gris plateado con rulos abultados), 6) rivarola90 #2 (piel trigueña, rastas largas castañas, barba ancha blanca), 7) Huber236 #8 (pelo oscuro peinado hacia arriba, barba prolija), 8) menardi__14 #4 (pelo negro corto con costados rapados, barba negra tupida, piel trigueña), 9) Ivan_Cabj_La12 #12 ARQUERO (piel oscura, pelo azul corto en cresta, barba corta canosa)',
    kit: `los ocho jugadores de campo llevan ${KIT1} Ivan_Cabj_La12 lleva el kit de ARQUERO de su render (naranja con ondas amarillas, short y medias rojas, escudo BLANCO, guantes).`,
    horizontal: true,
    scene: 'Los nueve caminan saliendo de un túnel de estadio oscuro hacia la cancha, con luces cálidas al fondo y un poco de humo en el piso. Formación SUELTA y natural, a distintas profundidades, NADA de fila ni de soldados: Juan_Martinez4 y Guiidow adelante, el resto escalonado detrás. Mirada al frente, paso firme. Cuerpo entero.' },
  // Kit 2 de la defensa: los dos con su render de kit 1 (look T5) + el Frente4-k2 de Guiidow SOLO como referencia del kit azul.
  { slug: 'duo-t5-k2-defensa', players: ['rivarola90', 'Huber236'], kit2: true, refs: [R('rivarola90'), R('Huber236'), R('Guiidow', true)],
    who: 'rivarola90 (#2, piel trigueña, rastas largas castaño oscuro atadas hacia atrás, barba ANCHA y tupida BLANCA) y Huber236 (#8, pelo oscuro peinado hacia arriba, barba prolija, cejas marcadas). Los dos primeros renders adjuntos son ellos (con el kit negro: copiá solo caras y cuerpos); el TERCERO es de un compañero que NO aparece en la foto: de él copiá SOLO el kit azul',
    kit: KIT2,
    scene: 'Hombro con hombro, uno girado tres cuartos con la pelota bajo el brazo y el otro de frente con los brazos cruzados, los dos mirando a cámara.' },
  // 2026-12-16: altas (BlackPanther-CG, Daniel Osvaldo9, gualichoo, menardi__14) y dorsales nuevos
  // (Huber236 11, RS32-DaniStone 8, BlackPanther-CG 7). Nombres nuevos por el cache de /media/.
  { slug: 'duo-t5-extremos', players: ['BlackPanther-CG', 'gualichoo'],
    who: 'BlackPanther-CG (#7, extremo izquierdo: piel oscura, pelo rizado corto teñido de rubio dorado arriba y costados cortos, barba corta, tatuaje en el antebrazo izquierdo con una flor naranja) y gualichoo (#19, extremo derecho: piel negra, afro ENORME de rulos rubio platinado que le tapa parte de la frente, cara madura y seria, guantes de jugador de campo de colores)',
    kit: `${KIT1}`,
    scene: 'Los dos extremos espalda con espalda, cada uno mirando hacia su banda, girados tres cuartos; uno con la pelota apoyada en la cadera y el otro con los brazos cruzados, actitud filosa y segura.' },
  { slug: 'duo-t5-lateral-medio', players: ['menardi__14', 'Daniel Osvaldo9'],
    who: 'menardi__14 (#4, lateral derecho: piel trigueña clara, pelo negro corto con volumen arriba y costados rapados, barba negra recortada, cara delgada, MANGA LARGA) y Daniel Osvaldo9 (#10, mediocampista: piel negra muy oscura, cabeza rapada, sin barba, cara delgada, anteojos deportivos envolventes con lente espejada roja-naranja, manga de compresión azul en el brazo izquierdo)',
    kit: `${KIT1} menardi__14 con la camiseta de MANGA LARGA, el resto igual.`,
    scene: 'Hombro con hombro, uno un paso adelante girado tres cuartos con la mano en el hombro del compañero, el otro con la pelota bajo el brazo, los dos mirando a cámara con media sonrisa.' },
  { slug: 'duo-t5-medio-ataque-v3', players: ['RS32-DaniStone', 'fedeavv9'],
    who: 'RS32-DaniStone (#8, piel clara, pelo FUCSIA/magenta con rulos, sin barba, manga de tatuajes de colores en un brazo) y fedeavv9 (#9, pelo corto rubio platinado, barba candado, cuello y los dos brazos tatuados, muñequera blanca en la muñeca derecha)',
    kit: `${KIT1}`,
    scene: 'Hombro con hombro, girados tres cuartos hacia cámara, uno con la pelota bajo el brazo y el otro con los brazos cruzados, mirada fija y seria a cámara.' },
  { slug: 'duo-t5-arco-lateral-v3', players: ['Ivan_Cabj_La12', 'Huber236'],
    who: 'Ivan_Cabj_La12 (#12, ARQUERO: piel oscura, pelo AZUL corto peinado hacia arriba en cresta, barba corta canosa, sin anteojos) y Huber236 (#11, piel clara, pelo negro abundante peinado hacia arriba, barba negra completa y prolija, cejas marcadas)',
    kit: `Ivan_Cabj_La12 lleva el kit de ARQUERO de su render — camiseta naranja con ondas amarillas, short y medias rojas, swoosh de Nike blanco y escudo BLANCO del club en el pecho, guantes de arquero puestos. Huber236 lleva ${KIT1}`,
    scene: 'Ivan de pie sosteniendo una pelota con ambas manos a la altura del pecho; Huber a su lado, un paso adelante y girado tres cuartos, con los brazos cruzados. Los dos mirando a cámara.' },
  { slug: 'duo-t5-k2-defensa-v2', players: ['rivarola90', 'Huber236'], kit2: true, refs: [R('rivarola90'), R('Huber236'), R('Guiidow', true)],
    who: 'rivarola90 (#2, piel trigueña, rastas largas castaño oscuro atadas hacia atrás, barba ANCHA y tupida BLANCA) y Huber236 (#11, piel clara, pelo negro abundante peinado hacia arriba, barba negra completa y prolija). Los dos primeros renders adjuntos son ellos (con el kit negro: copiá solo caras y cuerpos); el TERCERO es de un compañero que NO aparece en la foto: de él copiá SOLO el kit azul',
    kit: KIT2,
    scene: 'Hombro con hombro, uno girado tres cuartos con la pelota bajo el brazo y el otro de frente con los brazos cruzados, los dos mirando a cámara.' },
  // 2026-12-16: el túnel con los 12 del plantel actual. Son muchos renders para un mensaje: van en dos hojas
  // de referencia (scripts/hoja-plantel.mjs) con el gamertag y el número debajo de cada uno.
  { slug: 'manada-t5-v4', players: ['Juan_Martinez4', 'Guiidow', 'gualichoo', 'BlackPanther-CG', 'Daniel Osvaldo9', 'RS32-DaniStone', 'fedeavv9', 'Huber236', 'Cabers14', 'rivarola90', 'menardi__14', 'Ivan_Cabj_La12'],
    hoja: true, refs: [path.resolve('_tmp/wa/hoja-plantel-1.png'), path.resolve('_tmp/wa/hoja-plantel-2.png')],
    who: 'los 12 de las dos hojas adjuntas: cada render tiene debajo su gamertag y su número. Copiá a cada uno tal cual (cara, pelo, barba, piel, tatuajes, guantes, mangas, anteojos) y con SU número: Juan_Martinez4 #6, Guiidow #20, gualichoo #19 (afro enorme rubio platinado), BlackPanther-CG #7, Daniel Osvaldo9 #10 (anteojos espejados rojos, manga azul), RS32-DaniStone #8 (pelo fucsia), fedeavv9 #9, Huber236 #11, Cabers14 #5, rivarola90 #2 (barba blanca, rastas), menardi__14 #4 (manga larga) e Ivan_Cabj_La12 #12 ARQUERO',
    kit: `los once jugadores de campo llevan ${KIT1} Ivan_Cabj_La12 lleva el kit de ARQUERO de su render (naranja con ondas amarillas, short y medias rojas, escudo BLANCO, guantes).`,
    horizontal: true,
    scene: 'Los doce caminan saliendo de un túnel de estadio oscuro hacia la cancha, con luces cálidas al fondo y un poco de humo en el piso. Formación SUELTA y natural, en grupitos a distintas profundidades, NADA de fila ni de soldados: Juan_Martinez4 (capitán, con la cinta) y Guiidow adelante, el resto escalonado detrás. Mirada al frente, paso firme. Cuerpo entero. Son EXACTAMENTE DOCE personas (once de negro y el arquero de naranja): contalas antes de terminar, nadie repetido, nadie de relleno al fondo.' },
  // 2026-12-16 (noche): alta de Starkhei (#21). Túnel con los 13 (tres hojas de referencia) y dupla con su amigo Huber236.
  { slug: 'manada-t5-v5', players: ['Juan_Martinez4', 'Guiidow', 'gualichoo', 'BlackPanther-CG', 'Daniel Osvaldo9', 'RS32-DaniStone', 'fedeavv9', 'Huber236', 'Starkhei', 'Cabers14', 'rivarola90', 'menardi__14', 'Ivan_Cabj_La12'],
    hoja: true, refs: [1, 2, 3].map(n => path.resolve(`_tmp/wa/hoja-plantel-${n}.png`)),
    who: 'los 13 de las tres hojas adjuntas: cada render tiene debajo su gamertag y su número. Copiá a cada uno tal cual (cara, pelo, barba, piel, tatuajes, guantes, mangas, anteojos, muñequeras) y con SU número: Juan_Martinez4 #6, Guiidow #20, gualichoo #19 (afro enorme rubio platinado), BlackPanther-CG #7, Daniel Osvaldo9 #10 (anteojos espejados rojos, manga azul), RS32-DaniStone #8 (pelo fucsia), fedeavv9 #9, Huber236 #11, Starkhei #21 (piel blanca, pelo castaño oscuro corto, barba oscura completa, muñequeras negras), Cabers14 #5, rivarola90 #2 (barba blanca, rastas), menardi__14 #4 (manga larga) e Ivan_Cabj_La12 #12 ARQUERO',
    kit: `los doce jugadores de campo llevan ${KIT1} Ivan_Cabj_La12 lleva el kit de ARQUERO de su render (naranja con ondas amarillas, short y medias rojas, escudo BLANCO, guantes).`,
    horizontal: true,
    scene: 'Los trece caminan saliendo de un túnel de estadio oscuro hacia la cancha, con luces cálidas al fondo y un poco de humo en el piso. Formación SUELTA y natural, en grupitos a distintas profundidades, NADA de fila ni de soldados: Juan_Martinez4 (capitán, con la cinta) y Guiidow adelante, el resto escalonado detrás; Huber236 y Starkhei caminan juntos, uno al lado del otro. Mirada al frente, paso firme. Cuerpo entero. Son EXACTAMENTE TRECE personas (doce de negro y el arquero de naranja): contalas antes de terminar, nadie repetido, nadie de relleno al fondo.' },
  { slug: 'duo-t5-amigos', players: ['Huber236', 'Starkhei'],
    who: 'Huber236 (#11, piel clara, pelo negro abundante peinado hacia arriba, barba negra completa y prolija, cejas marcadas) y Starkhei (#21, mediocampista: piel blanca, pelo castaño oscuro corto con los costados más cortos, barba oscura completa, cejas gruesas, muñequeras negras). Son amigos de toda la vida',
    kit: `${KIT1}`,
    scene: 'Los dos amigos hombro con hombro, Starkhei con el brazo apoyado sobre el hombro de Huber236 y Huber236 con la pelota bajo el brazo, los dos girados tres cuartos hacia cámara con una sonrisa cómplice y relajada.' },
  // 2026-12-17: alta de Nahuel-Perez-1 (#3, defensa central). Túnel con los 14 (tres hojas de referencia) y dupla con su amigo BlackPanther-CG (Pantera, que lo trajo).
  { slug: 'manada-t5-v6', players: ['Juan_Martinez4', 'Guiidow', 'gualichoo', 'BlackPanther-CG', 'Daniel Osvaldo9', 'RS32-DaniStone', 'fedeavv9', 'Huber236', 'Starkhei', 'Cabers14', 'Nahuel-Perez-1', 'rivarola90', 'menardi__14', 'Ivan_Cabj_La12'],
    hoja: true, refs: [1, 2, 3].map(n => path.resolve(`_tmp/wa/hoja-plantel-${n}.png`)),
    who: 'los 14 de las tres hojas adjuntas: cada render tiene debajo su gamertag y su número. Copiá a cada uno tal cual (cara, pelo, barba, piel, tatuajes, guantes, mangas, anteojos, muñequeras) y con SU número: Juan_Martinez4 #6, Guiidow #20, gualichoo #19 (afro enorme rubio platinado), BlackPanther-CG #7, Daniel Osvaldo9 #10 (anteojos espejados rojos, manga azul), RS32-DaniStone #8 (pelo fucsia), fedeavv9 #9, Huber236 #11, Starkhei #21 (piel blanca, pelo castaño oscuro corto, barba oscura completa, muñequeras negras), Cabers14 #5, Nahuel-Perez-1 #3 (pelo negro casi rapado, sin barba, cara descubierta SIN anteojos, manos SIN guantes), rivarola90 #2 (barba blanca, rastas), menardi__14 #4 (manga larga) e Ivan_Cabj_La12 #12 ARQUERO',
    kit: `los trece jugadores de campo llevan ${KIT1} Ivan_Cabj_La12 lleva el kit de ARQUERO de su render (naranja con ondas amarillas, short y medias rojas, escudo BLANCO, guantes).`,
    horizontal: true,
    scene: 'Los catorce caminan saliendo de un túnel de estadio oscuro hacia la cancha, con luces cálidas al fondo y un poco de humo en el piso. Formación SUELTA y natural, en grupitos a distintas profundidades, NADA de fila ni de soldados: Juan_Martinez4 (capitán, con la cinta) y Guiidow adelante, el resto escalonado detrás; Huber236 y Starkhei caminan juntos, uno al lado del otro; BlackPanther-CG y su amigo Nahuel-Perez-1 caminan juntos, uno al lado del otro. Mirada al frente, paso firme. Cuerpo entero. Son EXACTAMENTE CATORCE personas (trece de negro y el arquero de naranja): contalas antes de terminar, nadie repetido, nadie de relleno al fondo.' },
  { slug: 'duo-t5-amigos-pantera', players: ['BlackPanther-CG', 'Nahuel-Perez-1'],
    who: 'BlackPanther-CG, "Pantera" (#7, extremo izquierdo: piel oscura, pelo rizado corto teñido de rubio dorado arriba y costados cortos, barba corta, tatuaje grande de colores en el antebrazo izquierdo, guantes azules de jugador de campo) y Nahuel-Perez-1 (#3, defensa central: piel trigueña clara, pelo negro casi rapado, sin barba, mandíbula marcada, ojos marrones, cara descubierta SIN anteojos, manos SIN guantes). Son amigos: Pantera lo trajo al club. Copiá las caras EXACTAS de sus renders adjuntos',
    kit: `${KIT1}`,
    scene: 'Los dos amigos lado a lado, Pantera con el brazo sobre el hombro de Nahuel-Perez-1 y una sonrisa grande, Nahuel con los brazos cruzados, sin anteojos, apenas sonriendo de costado; girados tres cuartos hacia cámara. Cuerpo entero.' },
  // 2026-12-18: alta de TP-MADLIONSYT (#16, defensa central). Túnel con los 15 (tres hojas de referencia) y dupla con
  // Nahuel-Perez-1: los dos centrales que llegaron esa semana.
  { slug: 'manada-t5-v7', players: ['Juan_Martinez4', 'Guiidow', 'gualichoo', 'BlackPanther-CG', 'Daniel Osvaldo9', 'RS32-DaniStone', 'fedeavv9', 'Huber236', 'Starkhei', 'Cabers14', 'Nahuel-Perez-1', 'TP-MADLIONSYT', 'rivarola90', 'menardi__14', 'Ivan_Cabj_La12'],
    hoja: true, refs: [1, 2, 3].map(n => path.resolve(`_tmp/wa/hoja-plantel-${n}.png`)),
    who: 'los 15 de las tres hojas adjuntas: cada render tiene debajo su gamertag y su número. Copiá a cada uno tal cual (cara, pelo, barba, piel, tatuajes, guantes, mangas, anteojos, muñequeras) y con SU número: Juan_Martinez4 #6, Guiidow #20, gualichoo #19 (afro enorme rubio platinado), BlackPanther-CG #7, Daniel Osvaldo9 #10 (anteojos espejados rojos, manga azul), RS32-DaniStone #8 (pelo fucsia), fedeavv9 #9, Huber236 #11, Starkhei #21 (piel blanca, pelo castaño oscuro corto, barba oscura completa, muñequeras negras), Cabers14 #5, Nahuel-Perez-1 #3 (pelo negro casi rapado, sin barba, cara descubierta SIN anteojos, manos SIN guantes), TP-MADLIONSYT #16 (melena de rulos castaños muy enrulados, sin barba, cara joven), rivarola90 #2 (barba blanca, rastas), menardi__14 #4 (manga larga) e Ivan_Cabj_La12 #12 ARQUERO',
    kit: `los catorce jugadores de campo llevan ${KIT1} Ivan_Cabj_La12 lleva el kit de ARQUERO de su render (naranja con ondas amarillas, short y medias rojas, escudo BLANCO, guantes).`,
    horizontal: true,
    scene: 'Los quince caminan saliendo de un túnel de estadio oscuro hacia la cancha, con luces cálidas al fondo y un poco de humo en el piso. Formación SUELTA y natural, en grupitos a distintas profundidades, NADA de fila ni de soldados: Juan_Martinez4 (capitán, con la cinta) y Guiidow adelante, el resto escalonado detrás; Huber236 y Starkhei caminan juntos; BlackPanther-CG y su amigo Nahuel-Perez-1 caminan juntos, con TP-MADLIONSYT al lado de Nahuel. Mirada al frente, paso firme. Cuerpo entero. Son EXACTAMENTE QUINCE personas (catorce de negro y el arquero de naranja): contalas antes de terminar, nadie repetido, nadie de relleno al fondo. Cada número aparece UNA sola vez: 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 19, 20, 21. fedeavv9 lleva el 9 (no el 5). Solo Cabers14 lleva el 5.' },
  // 2026-12-24: vuelve zPibu__ (#30). Túnel con los 16 (tres hojas de referencia).
  { slug: 'manada-t5-v8', players: ['Juan_Martinez4', 'Guiidow', 'gualichoo', 'BlackPanther-CG', 'Daniel Osvaldo9', 'RS32-DaniStone', 'fedeavv9', 'Huber236', 'Starkhei', 'Cabers14', 'Nahuel-Perez-1', 'TP-MADLIONSYT', 'rivarola90', 'menardi__14', 'Ivan_Cabj_La12', 'zPibu__'],
    hoja: true, refs: [1, 2, 3].map(n => path.resolve(`_tmp/wa/hoja-plantel-${n}.png`)),
    who: 'los 16 de las tres hojas adjuntas: cada render tiene debajo su gamertag y su número. Copiá a cada uno tal cual (cara, pelo, barba, piel, tatuajes, guantes, mangas, anteojos, muñequeras) y con SU número: Juan_Martinez4 #6, Guiidow #20, gualichoo #19 (afro enorme rubio platinado), BlackPanther-CG #7, Daniel Osvaldo9 #10 (anteojos espejados rojos, manga azul), RS32-DaniStone #8 (pelo fucsia), fedeavv9 #9, Huber236 #11, Starkhei #21 (piel blanca, pelo castaño oscuro corto, barba oscura completa, muñequeras negras), Cabers14 #5, Nahuel-Perez-1 #3 (pelo negro casi rapado, sin barba, cara descubierta SIN anteojos, manos SIN guantes), TP-MADLIONSYT #16 (melena de rulos castaños muy enrulados, sin barba, cara joven), rivarola90 #2 (barba blanca, rastas), menardi__14 #4 (manga larga) , Ivan_Cabj_La12 #12 ARQUERO y zPibu__ #30 (afro ENORME gris plateado casi blanco, barba blanca tupida, manga larga)',
    kit: `los quince jugadores de campo llevan ${KIT1} Ivan_Cabj_La12 lleva el kit de ARQUERO de su render (naranja con ondas amarillas, short y medias rojas, escudo BLANCO, guantes).`,
    horizontal: true,
    scene: 'Los dieciséis caminan saliendo de un túnel de estadio oscuro hacia la cancha, con luces cálidas al fondo y un poco de humo en el piso. Formación SUELTA y natural, en grupitos a distintas profundidades, NADA de fila ni de soldados: Juan_Martinez4 (capitán, con la cinta) y Guiidow adelante, el resto escalonado detrás; Huber236 y Starkhei caminan juntos; BlackPanther-CG y su amigo Nahuel-Perez-1 caminan juntos, con TP-MADLIONSYT al lado de Nahuel; zPibu__ camina cerca del capitán, un paso atrás, con el afro gris bien visible. Mirada al frente, paso firme. Cuerpo entero. Son EXACTAMENTE DIECISÉIS personas (quince de negro y el arquero de naranja): contalas antes de terminar, nadie repetido, nadie de relleno al fondo. Cada número aparece UNA sola vez: 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 19, 20, 21, 30. fedeavv9 lleva el 9 (no el 5). Solo Cabers14 lleva el 5.' },
  // 2026-12-18: TP-MADLIONSYT jugó con Iván hace dos años; la dupla es el reencuentro (arquero + central).
  { slug: 'duo-t5-reencuentro', players: ['Ivan_Cabj_La12', 'TP-MADLIONSYT'],
    who: 'Ivan_Cabj_La12 (#12, ARQUERO: piel oscura, pelo AZUL corto peinado hacia arriba en cresta, barba corta canosa, sin anteojos) y TP-MADLIONSYT (#16, defensa central: piel trigueña clara, melena de rulos castaño oscuro muy enrulados, sin barba, cara joven, ojos marrones, sin anteojos ni guantes). Jugaron juntos hace dos años y se reencuentran en Top Secret. Copiá las caras EXACTAS de sus renders adjuntos',
    kit: `Ivan_Cabj_La12 lleva el kit de ARQUERO de su render — camiseta naranja con ondas amarillas, short y medias rojas, swoosh de Nike blanco y escudo BLANCO del club en el pecho, guantes de arquero puestos. TP-MADLIONSYT lleva ${KIT1}`,
    scene: 'El reencuentro: se dan un apretón de manos de compañeros que termina en medio abrazo, hombro con hombro, sonriendo de costado; Ivan con la otra mano sostiene una pelota contra la cadera. Girados tres cuartos hacia cámara, la cara de los dos bien visible, los rulos de TP-MADLIONSYT bien marcados. Cuerpo entero.' },
  // 2026-12-24: vuelve zPibu__, el que fue coordinador del plantel; la dupla es con el capitán.
  { slug: 'duo-t5-coordinador', players: ['Juan_Martinez4', 'zPibu__'],
    who: 'Juan_Martinez4 (#6, capitán con la cinta: copiá su cara, pelo y barba exactos de su render) y zPibu__ (#30, delantero: piel morena oscura, AFRO enorme y voluminoso de rulos apretados GRIS PLATEADO casi blanco, BARBA completa tupida BLANCA con bigote blanco, cara madura y seria, camiseta de manga LARGA). zPibu__ fue el coordinador del plantel y vuelve a jugar. Copiá las caras EXACTAS de sus renders adjuntos',
    kit: KIT1,
    scene: 'La vuelta: el capitán le da la bienvenida con un apretón de manos firme y la otra mano en el hombro; zPibu__, serio pero con media sonrisa de veterano, sostiene una pelota contra la cadera con la otra mano. Girados tres cuartos hacia cámara, la cara de los dos bien visible y el afro gris entero dentro del cuadro. Cuerpo entero.' },
];
function prompt(d) {
  return `Sos fotógrafo de campañas de moda deportiva. Necesito una foto de campaña de Top Secret FC (club argentino de EA Sports FC Clubs Pro) para la portada de la web de la Temporada 5.

JUGADORES (${d.players.length}): ${d.who}. ${d.hoja ? 'Te adjunto dos HOJAS de referencia con el render oficial de cada jugador (su gamertag y número debajo): son solo referencia, la foto NO es una grilla.' : 'Te adjunto el render oficial de cada jugador:'} copiá exactamente sus caras, pelo, barba, tatuajes, tono de piel, contextura y accesorios. Son exactamente ${d.players.length} personas, ni una más.

UNIFORME: ${d.kit} No cambies nada del kit. Sin sponsor en el pecho. ${SHORT}

${d.horizontal ? `ESCENA: ${d.scene} Sin texto, sin logos extra, sin marcas de agua.

FORMATO: HORIZONTAL 1536x1024, fotorrealista, cinematográfico, grano fino.` : `ESCENA: estilo editorial de campaña de moda. ${d.scene} Encuadre vertical de los muslos hacia arriba, cámara levemente contrapicada. Fondo de estudio liso NEGRO / gris muy oscuro (#0B0A07) con una luz lateral cálida suave que recorta las siluetas — el fondo tiene que fundirse con una web de fondo negro, sin objetos, sin texto, sin logos extra, sin marcas de agua.

FORMATO: vertical 1024x1536, fotorrealista, iluminación de estudio de alta gama, grano fino.`}

Generá la imagen ahora.`;
}

fs.mkdirSync(OUT, { recursive: true });
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const browser = await chromium.connectOverCDP('http://localhost:9222');
const page = await browser.contexts()[0].newPage();
page.setDefaultTimeout(0);
const results = [];
for (const d of DUOS.filter(x => !only || only.includes(x.slug))) {
  const dest = path.join(OUT, `${d.slug}.png`);
  if (fs.existsSync(dest) && process.env.FORCE !== '1') { results.push(`= ${d.slug} (ya estaba)`); continue; }
  const attachments = (d.refs || d.players.map(k => R(k, d.kit2))).filter(f => fs.existsSync(f));
  if (attachments.length !== (d.refs || d.players).length) { results.push(`FALTA ${d.slug}: sin render de ${d.players.filter(k => !fs.existsSync(R(k, d.kit2))).join(', ')}`); continue; }
  let ok = false;
  for (let attempt = 1; attempt <= 2 && !ok; attempt++) {
    console.log(`\n==== ${d.slug} (intento ${attempt}) ====`);
    try {
      const { filename } = await generateImage(page, { date: d.slug }, 'duo', prompt(d), { freshChat: true, excludeSrcs: [], attachments });
      fs.renameSync(path.join('Renders/Daily News', filename), dest);
      ok = true;
    } catch (e) { console.log('  Error:', e.message.split('\n')[0]); }
    await deleteChatById(page, currentChatId(page)).catch(() => {});
  }
  results.push(`${ok ? 'OK' : 'FALTA'} ${d.slug}`);
}
await page.close();
console.log('\n===== RESUMEN =====\n' + results.join('\n'));
process.exit(0);
