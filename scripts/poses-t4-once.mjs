/**
 * One-off: una pose única por jugador (Renders/<gamertag>/Unica4.png) para el perfil
 * de plantilla.html. Parte del Frente4 aprobado de cada uno (misma cara y kit).
 * Saltea las existentes. Env: ONLY=a,b
 */
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { generateImage, deleteChatById, currentChatId } from './generate-image-chatgpt.mjs';
import { generarConGeminiWeb, quitarMagenta, encuadrarRender, FONDO_MAGENTA } from './lib/gemini-web.mjs';
// MOTOR=gemini: por Gemini web cuando ChatGPT no tiene cupo (fondo magenta recortado a transparente).
const GEMINI = process.env.MOTOR === 'gemini';

const POSES = {
  'Ivan_Cabj_La12':   'agachado en posición de atajar, piernas flexionadas, guantes abiertos hacia adelante, mirada concentrada al frente',
  'adri_cai':         'de pie con la pelota bajo un brazo, señalando al frente con la otra mano abierta, dando indicaciones a la defensa',
  'rivarola90':       'con un pie apoyado sobre la pelota, brazos cruzados, mentón levantado, mirada desafiante',
  'Alexisraies23':    'ajustándose los anteojos con una mano, la otra mano en la cintura, mirada seria a cámara',
  'Cabers14':         'golpeándose el escudo del pecho con el puño cerrado, gesto de pertenencia',
  'Elianja20':        'festejando con los dos puños en alto y la boca abierta en un grito',
  'endiabladorojo66': 'con una rodilla apoyada en el suelo, antebrazo sobre la otra rodilla, mirada fija a cámara',
  'Huber236':         'en plena carrera, zancada larga de perfil tres cuartos, como proyectándose por la banda',
  'Guiidow':          'manos en la cintura, cabeza girada hacia un costado mirando a lo lejos',
  'nikileo527':       'haciendo jueguito con la pelota sobre el muslo, equilibrio sobre una pierna',
  'pepolemmo2710':    'saltando en el aire con un puño en alto, festejo explosivo',
  'Juan_Martinez4':   'con brazalete de capitán en el brazo, aplaudiendo con fuerza mientras arenga al equipo, boca abierta',
  'RS32-DaniStone':   'señalándose los ojos con dos dedos y luego a cámara, gesto de "te estoy mirando"',
  'CipriMancini':     'de frente, conduciendo la pelota con el pie derecho apenas adelantado sobre el balón, torso levemente inclinado, mirada al frente; ambas piernas anatómicamente correctas y rectas',
  'Lil_Dekuroko':     'con el dedo índice sobre la máscara a la altura de la boca, gesto de silencio "shh"',
  'Lautavester7':     'festejo de goleador: deslizándose de rodillas con los brazos abiertos y el pecho inflado',
  'Juanchyroman08':   'ajustándose el pañuelo de la cabeza con las dos manos, mirando hacia arriba',
  'kee_viin03':       'pateando la pelota de volea, suspendido en el aire, pierna extendida',
  'NicoBJ_96':        'con los brazos extendidos y las palmas hacia abajo pidiendo calma, festejo de goleador frío',
  // T5 (2026-12-10)
  'menardi__14':      'avanzando de frente con la pelota dominada al pie, torso erguido y un brazo abierto pidiendo espacio, mirada decidida a cámara; piernas anatómicamente correctas',
  'BlackPanther-CG':  'en pique a toda velocidad hacia cámara, tres cuartos de perfil, brazos en movimiento de carrera, cuerpo inclinado hacia adelante, mirada fija al frente; piernas anatómicamente correctas',
  'fedeavv9':         'festejo de goleador: corriendo hacia cámara con un dedo índice levantado al cielo y la otra mano sobre el escudo del pecho',
  // Alta T5 (2026-12-15): extremo derecho, #19, arquetipo TARGET.
  'gualichoo':        'encarando en velocidad con la pelota pegada al pie derecho, cuerpo inclinado hacia adelante, el afro rubio ENORME y voluminoso igual al del render (mismo tamaño), la misma cara madura del render, y la mirada clavada al frente; piernas anatómicamente correctas',
  // Alta T5 (2026-12-16): el 21, mediocampista, arquetipo MAESTRO.
  'Starkhei':         'terminando un pase largo: pie de apoyo firme, la pierna derecha extendida hacia adelante después de pegarle a la pelota, brazos abiertos para el equilibrio y la mirada siguiendo el pase a lo lejos; piernas anatómicamente correctas',
  'zPibu__':          'delantero de área aguantando la marca, girado en tres cuartos con la cara y el pecho hacia la cámara: el torso firme protegiendo una pelota imaginaria con el cuerpo, un brazo extendido hacia atrás marcando territorio, rodillas apenas flexionadas, el afro gris enorme bien visible, mirada seria y canchera de veterano por encima del hombro',
  'TP-MADLIONSYT':    'saltando a cabecear en defensa: en el aire, el cuerpo arqueado hacia atrás y el cuello tenso, los brazos abiertos para impulsarse, la melena de rulos sacudiéndose, mirada fija en la pelota, la cara descubierta',
  'Nahuel-Perez-1':   'cerrando como último hombre: barrida de costado limpia, la pierna izquierda estirada llegando a la pelota antes que el rival, el cuerpo bajo y apoyado sobre la cadera, una mano en el pasto para equilibrar, la cara descubierta SIN anteojos y la mirada fija en la pelota; piernas anatómicamente correctas',
  // Alta T5 (2026-12-15): el 10, mediocentro y extremo, arquetipo MAESTRO.
  'Daniel Osvaldo9':  'con la pelota dominada bajo la suela, cuerpo de tres cuartos, cabeza levantada y un brazo extendido señalando hacia adelante, como el 10 que ordena el juego; piernas anatómicamente correctas',
  'davidelapaternal':'pisando la pelota con la suela, cuerpo de tres cuartos, cabeza levantada buscando el pase y una mano abierta marcando hacia dónde tiene que ir la jugada',
};

const prompt = (pose) => `Te adjunto el render oficial aprobado de este jugador de Top Secret FC. Hacé EXACTAMENTE al mismo jugador (misma cara, pelo, barba, tono de piel, contextura, tatuajes y accesorios) con el MISMO kit idéntico del render (mismos colores, escudo, swoosh, dorsal, medias y botines), en esta pose única y dinámica: ${pose}.

Cuerpo entero de pies a cabeza con margen de aire arriba y abajo, formato vertical 1024x1536. Fondo PNG con canal alfa real, completamente transparente — cero viñeta, resplandor o sombra de color alrededor. Iluminación de estudio cinematográfica cálida. Nada de texto, marcos ni marcas de agua.

Generá la imagen ahora.`;

const only = process.env.ONLY?.split(',');
const browser = await chromium.connectOverCDP('http://localhost:9222', { timeout: 30000 });
const page = await browser.contexts()[0].newPage();
page.setDefaultTimeout(0);
const results = [];
for (const [key, pose] of Object.entries(POSES).filter(([k]) => !only || only.includes(k))) {
  const dest = path.resolve('Renders', key, 'Unica4.png');
  if (fs.existsSync(dest)) { results.push(`= ${key} (ya estaba)`); continue; }
  let ok = false;
  for (let attempt = 1; attempt <= 2 && !ok; attempt++) {
    console.log(`\n==== ${key} (intento ${attempt}) ====`);
    try {
      if (GEMINI) {
        const texto = prompt(pose).replace(/Fondo PNG con canal alfa real[^.]*\./, FONDO_MAGENTA).replace('formato vertical 1024x1536', 'formato VERTICAL 2:3');
        const buf = await generarConGeminiWeb(page, [path.resolve('Renders', key, 'Frente4.png')], texto);
        { const dc = path.resolve('fuentes/gemini-crudos', key); fs.mkdirSync(dc, { recursive: true }); fs.writeFileSync(path.join(dc, 'Unica4-gemini-crudo.png'), buf); }
        fs.writeFileSync(dest, await encuadrarRender(await quitarMagenta(buf)));
        ok = true; continue;
      }
      const { filename } = await generateImage(page, { date: `unica-${key}` }, 'unica', prompt(pose), { freshChat: true, excludeSrcs: [], attachments: [path.resolve('Renders', key, 'Frente4.png')] });
      fs.renameSync(path.join('Renders/Daily News', filename), dest);
      ok = true;
    } catch (e) { console.log('  Error:', e.message.split('\n')[0]); }
    if (!GEMINI) await deleteChatById(page, currentChatId(page)).catch(() => {});
  }
  results.push(`${ok ? 'OK' : 'FALTA'} ${key}`);
  console.log(results[results.length - 1]);
}
await page.close();
console.log('\n===== RESUMEN =====\n' + results.join('\n'));
process.exit(0);
