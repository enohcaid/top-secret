/**
 * Fotos de los invitados de la convocatoria (leyendas y pruebas) con la camiseta de SU club actual.
 * Parte de su Frente4 (uniforme de Top Secret) para no cambiarle la cara: solo cambia la ropa.
 * Guarda Renders/<gt>/Frente4-club.png + .webp y las sube a R2. Saltea las que ya existen (FORCE=1 rehace).
 *   node scripts/invitados-club.mjs [gamertag ...]      SOLO_SUBIR=1: no genera, solo hace el webp y sube
 */
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { generateImage, deleteChatById, currentChatId } from './generate-image-chatgpt.mjs';
import { putFile } from './lib/r2.mjs';

const ESC = eq => path.resolve('propuestas/verano/sitio/img', `esc-${eq}.webp`);
const CLUBES = {
  'cansitrGd22_': { club: 'Deportivo Madryn', escudo: ESC(19138), num: 22,
    kit: 'camiseta a BASTONES VERTICALES anchos AMARILLOS y NEGROS, cuello redondo negro, mangas a bastones con puño negro; short NEGRO; medias NEGRAS con vivos amarillos' },
  'Zurdo-_CABJ12': { club: 'Instituto', escudo: ESC(26363), num: 13,
    kit: 'camiseta a BASTONES VERTICALES ROJOS y BLANCOS, cuello redondo rojo, puños rojos; short BLANCO; medias ROJAS' },
  'cocoymona': { club: 'Argendioses', num: 1,
    kit: 'camiseta CELESTE cielo lisa como la titular del Manchester City (cuello y puños con detalle blanco, manga corta); short BLANCO; medias CELESTES. Es arquero: conserva sus guantes de arquero' },
};

const pedido = (gt, c) => `Editá el render adjunto ("Frente4.png"): es el jugador ${gt}. Tiene que quedar EXACTAMENTE la misma persona (cara, pelo, vello facial, anteojos, tatuajes, tono de piel, contextura, accesorios de manos y botines), en la misma pose y con el mismo encuadre. Cambiá ÚNICAMENTE el uniforme por el de su club, ${c.club}:
- ${c.kit}.
- ${c.escudo ? 'Escudo: el del archivo de escudo adjunto, en el pecho del lado izquierdo del jugador (a la derecha de la imagen), copiado sin deformarlo ni cambiarle el texto.' : 'SIN escudo.'}
- SIN sponsor, SIN marcas de ropa y SIN ningún texto en la camiseta. Que NO quede nada del uniforme anterior (ni el espía con sombrero, ni el logo de Nike, ni detalles dorados ornamentales).
- Número ${c.num} chico en la parte de adelante del short, sobre la pierna IZQUIERDA del jugador (a la derecha de la imagen), en un color que contraste. Short sin bolsillos.

Render realista de videojuego, cuerpo entero de pies a cabeza con aire arriba y abajo, cámara frontal, formato vertical 1024x1536. Fondo PNG con canal alfa real, completamente transparente, sin resplandor ni sombra. Luz de estudio pareja. Generá la imagen ahora.`;

const pedidos = process.argv.slice(2);
const lista = Object.keys(CLUBES).filter(g => !pedidos.length || pedidos.includes(g));
if (process.env.SOLO_SUBIR !== '1') {
  const page = await (await chromium.connectOverCDP('http://localhost:9222')).contexts()[0].newPage();
  page.setDefaultTimeout(0);
  try {
    for (const gt of lista) {
      const c = CLUBES[gt], dest = path.resolve('Renders', gt, 'Frente4-club.png');
      if (fs.existsSync(dest) && process.env.FORCE !== '1') { console.log('=', gt, 'ya existe'); continue; }
      const adj = [path.resolve('Renders', gt, 'Frente4.png')];
      if (c.escudo) { const e = path.resolve('_tmp', `escudo-${gt}.png`); await sharp(c.escudo).resize(640).png().toFile(e); adj.push(e); }
      try {
        const { filename } = await generateImage(page, { date: `club-${gt}` }, 'frente4', pedido(gt, c), { freshChat: true, excludeSrcs: [], attachments: adj, excludeSizes: [[640, 640]] });
        fs.renameSync(path.join('Renders/Daily News', filename), dest);
        console.log('OK ->', dest);
      } catch (e) { console.log('ERROR', gt, e.message.split('\n')[0]); }
      await deleteChatById(page, currentChatId(page)).catch(() => {});
      if (adj[1]) fs.rmSync(adj[1], { force: true });
    }
  } finally { await page.close().catch(() => {}); }   // nunca browser.close(): es el Chrome compartido
} else for (const gt of lista) {
  const d = `Renders/${gt}/Frente4-club`;
  await sharp(d + '.png').resize(560, 840).webp({ quality: 82 }).toFile(d + '.webp');
  for (const x of ['.png', '.webp']) await putFile(d + x, d + x);
  console.log('subido', gt);
}
process.exit(0);
