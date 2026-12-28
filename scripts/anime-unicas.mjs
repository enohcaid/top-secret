#!/usr/bin/env node
// Poses únicas de la skin animé con el uniforme OFICIAL (Juan, 2026-12-28: "se nota mucho que son todos diferentes").
// Adjuntos: 1) el dibujo animé actual (persona, pose y estilo) y 2) la hoja del opening <gt>-kit.png (uniforme exacto).
// Salida: Renders/<gt>/AnimeUnica5.png (fondo transparente). Saltea lo que ya existe. Una por vez, Chrome CDP 9222.
//   node scripts/anime-unicas.mjs --de-pie <gt>   la de pie con la cara de la skin, desde su única (Huber236: en la hoja tiene otro look)
//   node scripts/anime-unicas.mjs <gt> [<gt>…] | --todas      Para rehacer una: mover la vieja a Renders/<gt>/descartes/
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { PLAYER_TRAITS, generateImage, currentChatId, deleteChatById } from './generate-image-chatgpt.mjs';

const POSE = {
  'Juan_Martinez4': 'saluda con la mano IZQUIERDA abierta en alto (la del lado derecho de la imagen), el otro brazo relajado, sonrisa',
  'rivarola90': 'trotando hacia la cámara, un brazo flexionado adelante y el otro atrás, las rastas al viento',
  'Cabers14': 'cabeza apenas inclinada hacia abajo mirando a cámara desde abajo del flequillo, los dos brazos abiertos y bajos con las palmas hacia adelante; la cara se tiene que ver. SIN el objeto que está en el piso',
  'Huber236': 'manos en la cintura, pecho inflado, mirada firme a cámara',
  'Guiidow': 'agazapado listo para marcar: piernas abiertas y flexionadas, torso inclinado hacia adelante, brazos abiertos, mirada fija',
  'RS32-DaniStone': 'de pie mirando la pantalla de la cámara de fotos negra que sostiene con las dos manos frente al pecho, con la correa colgando; que no tape el escudo ni el swoosh',
  'fedeavv9': 'brazos cruzados sobre la panza (sin tapar escudo ni swoosh), una rodilla levantada con el pie en el aire, mentón en alto',
  'BlackPanther-CG': 'sentado en un banco de madera, convidando un mate hacia la cámara con una mano y la otra apoyada en el muslo sin tapar el número del short, sonrisa',
  'Nahuel-Perez-1': 'palma abierta hacia la cámara haciendo "alto, por acá no", la otra mano en la cintura, serio',
  'TP-MADLIONSYT': 'se señala la sien con dos dedos y sonríe de costado, la otra mano relajada',
  'zPibu__': 'con una mano se acomoda el afro y con la otra señala a la cámara con el índice, media sonrisa',
  'Starkhei': 'paso de baile: un brazo estirado en diagonal hacia arriba señalando el cielo y el otro cruzado frente al pecho sin tapar el escudo, cadera de costado, sonrisa grande',
  'gualichoo': 'las dos manos agarrándose el afro a los costados de la cabeza, codos abiertos, mirada a cámara',
  'Daniel Osvaldo9': 'saludo militar con la mano derecha recta a la frente, el otro brazo firme al costado, media sonrisa',
  'menardi__14': 'señala al cielo con los dos dedos índices, brazos levantados, sonrisa amplia',
};
const CON_POSE = new Set(['Nahuel-Perez-1', 'TP-MADLIONSYT', 'zPibu__', 'Starkhei', 'gualichoo', 'Daniel Osvaldo9', 'menardi__14']); // = anime.js
// Accesorios que cambian respecto de la hoja del opening.
const EXTRA = {
  'fedeavv9': 'SHORT, muy importante: el escudo dorado va en la pierna LEVANTADA (la DERECHA del jugador, lado IZQUIERDO de la imagen), sobre el muslo; en la pierna de APOYO (lado DERECHO de la imagen) van SOLO el número 9 y el swoosh, sin escudo.',
  'Huber236': 'OJO: la hoja del uniforme lo muestra con otro peinado y con barba: NO los uses. Su cara, su pelo negro lacio y largo, su piel blanquísima y sus guantes blancos son los de la PRIMERA imagen.',
  'Juan_Martinez4': 'Lleva la cinta de capitán en el brazo IZQUIERDO, como en la hoja.',
};
const prompt = gt => `Generá UNA imagen ya, sin hacer preguntas. FORMATO: VERTICAL 2:3 (1024x1536).
PRIMERA imagen adjunta: ilustración animé de ${gt}. De ahí salen la PERSONA (cara, pelo, barba, piel, tatuajes, físico), la POSE y el ESTILO de dibujo. Su uniforme está MAL y hay que reemplazarlo entero.
SEGUNDA imagen adjunta: hoja de personaje con el UNIFORME OFICIAL visto de frente, 3/4, perfil y espalda. El uniforme se copia EXACTAMENTE de ahí.

UNIFORME (igual en los 16 jugadores del equipo, no inventes ni simplifiques nada):
- Camiseta NEGRA (nunca azul), cuello en V con la GUARDA dorada con dibujo alrededor del cuello, la misma GUARDA dorada en el borde de las dos mangas cortas, un vivo dorado corto en diagonal en cada hombro y una línea dorada fina a cada costado del torso.
- Swoosh de Nike dorado del lado IZQUIERDO de la imagen y escudo dorado del espía con sombrero del lado DERECHO de la imagen, los dos a la altura del pecho.
- Short NEGRO sin bolsillos, con el panel dorado angosto en los costados que termina en punta abajo; escudo dorado chico en una pierna y, en la pierna IZQUIERDA del jugador (lado DERECHO de la imagen), el número ${PLAYER_TRAITS[gt].dorsal} en BLANCO con el swoosh dorado abajo.
- Medias NEGRAS con la guarda dorada ancha entre dos líneas doradas debajo de la rodilla y un swoosh dorado en la canilla.
- Mangas térmicas, guantes, muñequeras y botines: los mismos que tiene en la hoja.
${EXTRA[gt] ? EXTRA[gt] + '\n' : ''}
POSE: ${POSE[gt]}. Cuerpo ENTERO de la cabeza a los botines, con margen a los cuatro lados. Una sola figura.
ESTILO: el de la primera imagen: animé 2D de estudio, contorno de tinta limpio, cel-shading. Luz cálida suave, pero el negro se tiene que leer NEGRO (grises neutros en las luces, sin tinte azul ni violeta). NO foto, NO 3D. Manos con cinco dedos bien dibujados.
Fondo PNG con canal alfa real, completamente transparente: sin piso, sombra, resplandor ni texto.`;

const DE_PIE = process.argv.includes('--de-pie');
const args = process.argv.slice(2).filter(a => a !== '--de-pie');
const lista = args.includes('--todas') ? Object.keys(POSE) : args;
if (!lista.length || lista.some(g => !POSE[g])) { console.error('Uso: anime-unicas.mjs <gt>… | --todas'); process.exit(1); }
const TMP = '_tmp/anime-unicas'; fs.mkdirSync(TMP, { recursive: true });
const browser = await chromium.connectOverCDP('http://localhost:9222', { timeout: 30000 });
const page = await browser.contexts()[0].newPage(); page.setDefaultTimeout(120000);
let fallas = 0;
for (const gt of lista) {
  const dest = path.join('Renders', gt, DE_PIE ? 'AnimeDePie5.png' : 'AnimeUnica5.png');
  if (fs.existsSync(dest)) { console.log('= ya está', gt); continue; }
  const t0 = Date.now();
  try {
    const adj = [path.resolve(TMP, gt + '-persona.png'), path.resolve(TMP, gt + '-uniforme.png')];
    await sharp(path.join('Renders', gt, DE_PIE ? 'AnimeUnica5.png' : CON_POSE.has(gt) ? 'AnimePose.webp' : 'AnimeCuerpo.webp')).resize({ height: 1200 }).png().toFile(adj[0]); // 1200: si mide como la salida (1536), se descarta la generada
    await sharp(`propuestas/opening-t5/personajes/${gt}-kit.png`).flatten({ background: '#fff' }).png().toFile(adj[1]);
    const tam = await Promise.all(adj.map(async p => { const m = await sharp(p).metadata(); return [m.width, m.height]; }));
    const texto = DE_PIE ? prompt(gt).replace(/POSE: [^\n]*?\. Cuerpo ENTERO/, 'POSE: de pie, de frente, postura neutra, piernas apenas separadas y los dos brazos relajados al costado sin tapar el short (como la figura FRENTE de la hoja). Cuerpo ENTERO')
      .replace('la POSE y el ESTILO', 'y el ESTILO').replace('Su uniforme está MAL y hay que reemplazarlo entero.', 'Su uniforme ya está bien.') : prompt(gt);
    const { filename } = await generateImage(page, { id: 'anime-unica-' + gt }, 'foto', texto, { freshChat: true, excludeSrcs: [], attachments: adj, excludeSizes: tam, verificarAdjuntos: true });
    fs.renameSync(path.resolve('Renders/Daily News', filename), dest);
    const m = await sharp(dest).metadata(), s = await sharp(dest).ensureAlpha().extractChannel(3).stats();
    console.log(`OK ${gt} ${m.width}x${m.height} alfa mín ${s.channels[0].min} · ${Math.round((Date.now() - t0) / 1000)} s`); fallas = 0;
  } catch (e) { console.log('FALLÓ', gt, e.message.split('\n')[0]); fallas++; }
  finally { const c = currentChatId(page); if (c) await deleteChatById(page, c).catch(() => {}); }
  if (fallas >= 2) { console.log('Dos fallas seguidas: corto.'); break; }
}
await page.close(); process.exit(0);
