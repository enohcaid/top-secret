#!/usr/bin/env node
// Uniforme OFICIAL en los dibujos animé de Verano, el surf/jetski y el video del equipo (Juan, 2026-12-28: "que no haya nada de
// uniformes inventados en verano"). EDITA la hoja original (mismas poses, caras y encuadre) y cambia solo la ropa, copiándola de la hoja del opening.
//   node scripts/uniformes-verano.mjs [<id>…]      sin ids: todo lo que falte. Salida: propuestas/verano/gen/oficial/<id>.png (no pisa originales)
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { generarConGeminiWeb } from './lib/gemini-web.mjs';
import { PLAYER_TRAITS, generateImage, currentChatId, deleteChatById } from './generate-image-chatgpt.mjs';

const GEN = 'propuestas/verano/gen/', OUT = GEN + 'oficial/', KIT = gt => `propuestas/opening-t5/personajes/${gt}-kit.png`;
fs.mkdirSync(OUT, { recursive: true });
const G = ['Juan_Martinez4', 'Ivan_Cabj_La12', 'rivarola90', 'Cabers14', 'Nahuel-Perez-1', 'TP-MADLIONSYT', 'Huber236', 'Guiidow', 'menardi__14', 'zPibu__', 'RS32-DaniStone', 'Daniel Osvaldo9', 'Starkhei', 'fedeavv9', 'BlackPanther-CG', 'gualichoo'];
const N = gt => PLAYER_TRAITS[gt].dorsal;
const CAMPO = `camiseta NEGRA (nunca azul) con cuello en V y la GUARDA dorada con dibujo alrededor del cuello, la misma GUARDA dorada en el borde de las dos mangas cortas, un vivo dorado corto en diagonal en cada hombro, una línea dorada fina a cada costado del torso, swoosh dorado y escudo dorado del espía con sombrero en el pecho`;
const ARQ = `camiseta de ARQUERO naranja y amarilla con el estampado de ondas y cuello rojo, swoosh y escudo BLANCOS en el pecho`;
const editar = (que, cambios) => `Editá la PRIMERA imagen adjunta (${que}). Generá UNA imagen ya, sin hacer preguntas. Mismo formato, mismo encuadre y MISMO FONDO de color liso.
Tiene que quedar EXACTAMENTE igual: mismos cuadros en el mismo lugar y al mismo tamaño, mismas poses, caras, pelo, piel, tatuajes, objetos, trazo y estilo de dibujo.
ÚNICO CAMBIO: ${cambios}
El negro se tiene que leer NEGRO: grises neutros en las luces, sin tinte azul ni violeta. Sin texto ni elementos nuevos.`;
const REF = 'La SEGUNDA imagen adjunta es la hoja del UNIFORME OFICIAL (frente, 3/4, perfil y espalda): la ropa se copia EXACTAMENTE de ahí, solo la ropa.';
const cuerpo = gt => `la ropa pasa a ser el uniforme oficial. ${REF} ${gt === 'Ivan_Cabj_La12' ? ARQ : CAMPO}; short negro con el panel dorado angosto a los costados, escudo dorado en una pierna y el número ${N(gt)} en BLANCO con el swoosh dorado abajo en la pierna IZQUIERDA del jugador (que de frente queda del lado DERECHO de la imagen); medias negras con la guarda dorada. Mangas térmicas, guantes y muñequeras: los de la hoja oficial, sin tapar ni cambiar los objetos que tiene en la mano.`.replace(/short negro[^;]*;/, m => gt === 'Ivan_Cabj_La12' ? `short ROJO con escudo y número 12 blancos;` : m).replace('medias negras con la guarda dorada', gt === 'Ivan_Cabj_La12' ? 'medias rojas' : 'medias negras con la guarda dorada');
const sinGuantes = (gt, n) => cuerpo(gt).replace(/Mangas térmicas[^]*$/, `MANOS DESCUBIERTAS en los ${n} cuadros: NINGÚN guante, aunque la hoja oficial los tenga; la única prenda azul es la manga térmica del brazo izquierdo, que termina en la muñeca, igual que en la primera imagen.`);
const P = {};
for (const gt of G) {
  P['busto-' + gt] = { src: GEN + `busto-${gt}.png`, kit: gt, texto: editar('tres retratos de BUSTO del mismo jugador', `la camiseta azul pasa a ser la oficial. ${REF} ${gt === 'Ivan_Cabj_La12' ? ARQ : CAMPO}. Si se ven los brazos o la cinta de capitán, como en la hoja oficial.`) };
  if (gt !== 'Ivan_Cabj_La12') P['entrenar-' + gt] = { src: GEN + `entrenar-${gt}.png`, kit: gt, texto: editar('hoja de animación con tres cuadros del mismo jugador', gt === 'Daniel Osvaldo9' ? sinGuantes(gt, 'tres') : cuerpo(gt)) };
  P['seq-' + gt] = { src: `fuentes/anime-secuencia/${gt}-hoja.png`, kit: gt, texto: editar('hoja de animación con cuatro cuadros del mismo jugador', gt === 'Daniel Osvaldo9' ? sinGuantes(gt, 'cuatro') : cuerpo(gt)) };
}
// Juan: cada cuadro de la hoja original va ESPEJADO (la cinta de capitán pasa sola al brazo izquierdo); pedirlo con palabras hacía saltar la cinta de brazo.
P['seq-Juan_Martinez4'].src = 'propuestas/verano/gen/seq-juan-espejada.png';
P['seq-Juan_Martinez4'].texto += '\nLa primera imagen está espejada: el escudo del pecho, el swoosh, el número 6, el escudo del short y la letra C de la cinta se dibujan AL DERECHO y en el lugar de la hoja oficial (escudo del pecho y número 6 del lado DERECHO de la imagen). La CINTA DE CAPITÁN está en los CUATRO cuadros, siempre en el brazo del lado DERECHO de la imagen, donde ya está en la primera imagen, y la mano del otro brazo la acomoda. El brazo del lado izquierdo nunca lleva cinta, solo la guarda de la manga.';
P['seq-fedeavv9'].texto += '\nMuñequera blanca SOLO en la muñeca del lado IZQUIERDO de la imagen, en los cuatro cuadros; la otra muñeca queda sin nada.';
P['cameo-huber-mj'] = { src: GEN + 'cameo-huber-mj.png', kit: 'Huber236', texto: editar('tres cuadros de un jugador bailando, con sombrero', `la camiseta y el short pasan a ser los oficiales. ${REF} ${CAMPO}; short negro con panel dorado y el número 11 en blanco en la pierna izquierda del jugador. El sombrero, el guante, las medias blancas y los zapatos negros quedan como están.`) };
P['cameo-starkhei-baile'] = { src: GEN + 'cameo-starkhei-baile.png', kit: 'Starkhei', texto: editar('tres cuadros de un jugador bailando', cuerpo('Starkhei')) };
P['arquero2-noche'] = { src: GEN + 'arquero2-noche.png', kit: 'Ivan_Cabj_La12', texto: editar('tres cuadros de un arquero', `la ropa pasa a ser el uniforme de ARQUERO oficial del club. ${REF} ${ARQ}; short rojo con el escudo blanco, SIN número; medias rojas. La persona sigue siendo la de la primera imagen, NO la de la hoja.`) };
for (const [gt, de, a] of [['Huber236', 8, 11], ['RS32-DaniStone', 13, 8], ['BlackPanther-CG', 11, 7]]) for (const t of ['libre', 'penal', 'lugar'])
  P[`${t}-${gt}`] = { src: GEN + `${t}-${gt}.png`, texto: editar('hoja de animación con tres cuadros del mismo jugador', `el número ${de} pasa a ser el ${a} en TODOS los lugares donde aparece${t === 'libre' ? ' (espalda de la camiseta y short)' : ' (el short)'}, en los tres cuadros: mismo color, tamaño, tipografía y lugar.`) };
P['ivan-campo'] = { src: 'Renders/Ivan_Cabj_La12/AnimeCuerpo-campo.webp', kit: 'Cabers14', texto: editar('un jugador de cuerpo entero', `la ropa pasa a ser el uniforme oficial. ${REF} (la persona de la hoja es otro: de ahí SOLO la ropa). ${CAMPO}; el short queda negro con el 12 blanco; SIN mangas térmicas: los brazos quedan descubiertos.`) };
P['u-camiseta-cuadro'] = { src: 'propuestas/verano/sitio/img/u-camiseta-cuadro.webp', kit: 'Cabers14', texto: editar('una camiseta enmarcada en un cuadro de vidrio', `la camiseta del cuadro pasa a ser la oficial. ${REF} ${CAMPO}. Es una camiseta de manga corta colgada, sin persona y lisa, sin el estampado de rayas. El escudo es el del espía con sombrero, SIN círculo alrededor. El marco, los reflejos y el vidrio quedan igual.`) };
// objeto-camiseta NO va: es la camiseta de Can You With Us firmada por nico99, no la nuestra.

const GEM = process.env.GEMINI_WEB_OK === '1', args = process.argv.slice(2); // GEMINI_WEB_OK=1: por Gemini web, solo si Juan lo pide
const lista = args.length ? args : Object.keys(P);
if (lista.some(i => !P[i])) { console.error('No existe: ' + lista.filter(i => !P[i])); process.exit(1); }
const TMP = '_tmp/uniformes-verano'; fs.mkdirSync(TMP, { recursive: true });
const browser = await chromium.connectOverCDP('http://localhost:9222', { timeout: 30000 });
const page = await browser.contexts()[0].newPage(); page.setDefaultTimeout(120000);
let fallas = 0, hechas = 0;
for (const id of lista) {
  const dest = OUT + id + '.png'; if (fs.existsSync(dest)) continue;
  const { src, kit, texto } = P[id], t0 = Date.now();
  if (!fs.existsSync(src)) { console.log('FALTA la hoja', src); continue; }
  try {
    const verde = id.includes('RS32') ? '#00FF00' : '#FF00FF', meta = await sharp(src).metadata();
    const a0 = path.resolve(TMP, id + '-original.png'), adj = [a0];
    let im = sharp(src).flatten({ background: verde }); if (meta.height < 1000) im = im.resize({ height: 1000 });
    await im.png().toFile(a0);
    if (kit) { const a1 = path.resolve(TMP, id + '-uniforme.png'); await sharp(KIT(kit)).flatten({ background: '#fff' }).png().toFile(a1); adj.push(a1); }
    // El original y la salida pueden medir lo mismo (1536x1024): se achica un poco el adjunto para no confundirlos.
    const chico = path.resolve(TMP, id + '-orig.png'), m0 = await sharp(a0).metadata(); await sharp(a0).resize(Math.round(m0.width * .93)).toFile(chico); adj[0] = chico;
    if (GEM) { fs.writeFileSync(dest, await sharp(await generarConGeminiWeb(page, adj, texto)).png().toBuffer()); const m = await sharp(dest).metadata(); console.log(`OK ${id} ${m.width}x${m.height} · ${Math.round((Date.now() - t0) / 1000)} s`); fallas = 0; hechas++; await page.waitForTimeout(20000); continue; }
    const tam = await Promise.all(adj.map(async p => { const m = await sharp(p).metadata(); return [m.width, m.height]; }));
    const { filename } = await generateImage(page, { id: 'uniforme-' + id }, 'foto', texto, { freshChat: true, excludeSrcs: [], attachments: adj, excludeSizes: tam, verificarAdjuntos: true });
    fs.renameSync(path.resolve('Renders/Daily News', filename), dest);
    const m = await sharp(dest).metadata(); console.log(`OK ${id} ${m.width}x${m.height} · ${Math.round((Date.now() - t0) / 1000)} s`); fallas = 0; hechas++;
  } catch (e) { console.log('FALLÓ', id, e.message.split('\n')[0]); fallas++; }
  finally { const c = !GEM && currentChatId(page); if (c) await deleteChatById(page, c).catch(() => {}); for (const f of fs.readdirSync(TMP)) fs.rmSync(path.join(TMP, f), { force: true }); }
  if (fallas >= (GEM ? 1 : 3)) { console.log('Fallas seguidas: corto.'); break; }
}
console.log(`TERMINADO: ${hechas} hechas, faltan ${lista.filter(i => !fs.existsSync(OUT + i + '.png')).length}`);
await page.close(); process.exit(0);
