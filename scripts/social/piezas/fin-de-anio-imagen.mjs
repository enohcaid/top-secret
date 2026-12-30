#!/usr/bin/env node
// Imagen principal del video de fin de año 2026 → 2027 (scripts/social/piezas/fin-de-anio.mjs): el deseo de feliz año
// es un objeto real de la escena (letras doradas en la cancha), no un título pegado arriba.
import path from 'path';
import { ROOT } from '../../lib/env.mjs';
import { generarImagen, cerrar } from '../lib/imagen.mjs';
import { playerIdentityLine, renderForKit, KIT_COLORS, GK_KIT_DESC, CREST_PATH, brandFormatBlock } from '../../generate-image-chatgpt.mjs';
const J = ['Juan_Martinez4', 'Guiidow', 'Huber236', 'Cabers14', 'RS32-DaniStone', 'Ivan_Cabj_La12'];
const kit = KIT_COLORS[0];
const promptCompleto = `Creá una FOTOGRAFÍA CINEMATOGRÁFICA de campaña, nivel comercial de una marca deportiva mundial, para el saludo de Año Nuevo de Top Secret FC, club argentino de fútbol virtual.

═══ LA ESCENA (manda) ═══
Medianoche del 31 de diciembre, centro de la cancha de un estadio enorme lleno, visto desde el césped, cámara baja con lente angular. En el medio, clavadas en el pasto, unas LETRAS CORPÓREAS GIGANTES de metal dorado pulido, en dos renglones, que forman exactamente: "FELIZ" arriba y "2027" abajo (los números más grandes, de más de tres metros de alto). Reflejan los fuegos artificiales y las luces del estadio.
Alrededor y sobre las letras festejan seis de nuestros jugadores, a distintas alturas y profundidades, NUNCA en fila: uno sentado arriba de los números con los brazos abiertos, otro apoyado con el hombro contra el 7 riéndose, dos abrazados adelante a un costado, el arquero con un puño en alto del otro lado, otro saltando de alegría más atrás. Ninguno tapa las letras: "FELIZ 2027" se lee completo de un vistazo.
En el cielo negro, fuegos artificiales dorados y blancos enormes; papelitos dorados cayendo, algunos muy cerca de la cámara y desenfocados; humo dorado a contraluz; pasto mojado que brilla.

═══ FORMATO ═══
VERTICAL 9:16 (1080x1920), pantalla completa de celular. El tercio de ARRIBA es cielo con fuegos artificiales, sin personas ni letras. Letras y jugadores en el centro y abajo.
Calidad de cine: luz dirigida, contraluz dorado, profundidad de campo, textura real de piel y tela, grano fino. Nada de look de videojuego ni de póster de IA genérico. Sin barras negras, sin marco.

${brandFormatBlock()}

═══ IDENTIDAD (cada dorsal solo sobre el jugador cuyos rasgos coinciden; sus renders van adjuntos) ═══
${J.map(playerIdentityLine).join('\n')}
- Aparecen SOLO estos seis jugadores, más el público lejano y desenfocado. No inventes otros.
- Kit: ${kit.desc} Arquero: ${GK_KIT_DESC}
- Short sin bolsillos. El número del short va siempre en la pierna izquierda del jugador.
- El escudo del pecho es el espía dorado del adjunto "Clean logo Dorado.png", nunca otro.

ÚNICO TEXTO de la imagen: las letras corpóreas "FELIZ" y "2027". Ningún otro texto, cartel, marcador ni marca de agua.`;
try {
  console.log('LISTA', await generarImagen({ id: 'principal' + (process.argv[2] || ''), carpeta: path.join(ROOT, 'fuentes/redes/fin-de-anio'), promptCompleto,
    adjuntos: [CREST_PATH, ...J.map(j => renderForKit(j, kit)).filter(Boolean)] }));
} finally { await cerrar(); }
process.exit(0);
