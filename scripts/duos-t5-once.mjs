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
const R = k => path.resolve(`Renders/${k}/Frente4.png`);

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
    who: 'Cabers14 (#5, rasgos del este asiático, piel clara, pelo negro corto y lacio, sin barba) y rivarola90 (#2, piel oscura, pelo largo gris plateado hasta los hombros con vincha negra, barba corta)',
    kit: `${KIT1}`,
    scene: 'Espalda con espalda, brazos cruzados, uno mirando al frente y el otro al costado, actitud de muralla defensiva.' },
  { slug: 'duo-t5-arco-lateral', players: ['Ivan_Cabj_La12', 'Huber236'],
    who: 'Ivan_Cabj_La12 (#12, ARQUERO: piel oscura, trenzas largas azul oscuro recogidas, barba corta canosa, sin anteojos) y Huber236 (#8, pelo oscuro peinado hacia arriba, barba prolija, cejas marcadas)',
    kit: `Ivan_Cabj_La12 lleva el kit de ARQUERO de su render — camiseta naranja con ondas amarillas, short y medias rojas, swoosh de Nike blanco y escudo BLANCO del club en el pecho, guantes de arquero puestos. Huber236 lleva ${KIT1}`,
    scene: 'Ivan de pie sosteniendo una pelota con ambas manos a la altura del pecho; Huber a su lado, un paso adelante y girado tres cuartos, con los brazos cruzados. Los dos mirando a cámara.' },
];

function prompt(d) {
  return `Sos fotógrafo de campañas de moda deportiva. Necesito una foto de campaña de Top Secret FC (club argentino de EA Sports FC Clubs Pro) para la portada de la web de la Temporada 5.

JUGADORES: ${d.who}. Te adjunto el render oficial de cada jugador: copiá exactamente sus caras, pelo, barba, tatuajes, tono de piel, contextura y accesorios. Son exactamente ${d.players.length} personas, ni una más.

UNIFORME: ${d.kit} No cambies nada del kit. Sin sponsor en el pecho. ${SHORT}

ESCENA: estilo editorial de campaña de moda. ${d.scene} Encuadre vertical de los muslos hacia arriba, cámara levemente contrapicada. Fondo de estudio liso NEGRO / gris muy oscuro (#0B0A07) con una luz lateral cálida suave que recorta las siluetas — el fondo tiene que fundirse con una web de fondo negro, sin objetos, sin texto, sin logos extra, sin marcas de agua.

FORMATO: vertical 1024x1536, fotorrealista, iluminación de estudio de alta gama, grano fino.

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
  const attachments = d.players.map(R).filter(f => fs.existsSync(f));
  if (attachments.length !== d.players.length) { results.push(`FALTA ${d.slug}: sin Frente4 de ${d.players.filter(k => !fs.existsSync(R(k))).join(', ')}`); continue; }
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
