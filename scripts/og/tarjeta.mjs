// Tarjeta para compartir (og:image, 1200x630) de una página del sitio. REGLA (Juan, 2026-12-10): TODAS las páginas
// tienen su tarjeta — nunca la del ícono genérico que arma WhatsApp cuando falta og:image.
//
//   node scripts/og/tarjeta.mjs --nombre og-estacion --chip "En vivo" --vivo \
//     --titulo "Estación" --oro "de transmisión." --bajada "Tu PC transmite los partidos del club sola." \
//     --pie "Twitch · YouTube · Kick" --ruta estacion [--fondo <imagen>] [--foto <png/url>] [--sin-escudo] [--subir]
//
// --foto: un render de jugador (archivo o URL) a la derecha, en lugar del escudo. --fondo: imagen de fondo oscurecida.
// --sin-escudo / --sin-ruta: para lo que no es del club (Tacet Sin). --tam: tamaño del título (si no, se ajusta al largo).
// Sin --subir deja la imagen en pruebas/<nombre>.jpg para revisarla. Con --subir la sube a R2 logos/og/<nombre>.jpg
// (se sirve en <Worker>/media/logos/og/<nombre>.jpg). /media se cachea un año: para cambiarla, nombre nuevo (-v2…).
// Después: og:image + og:image:width/height + twitter:card en la página (ver docs/conocimiento/feedback_tarjeta_por_pagina.md).
// Uso desde otro script: import { abrir, tarjeta } from './og/tarjeta.mjs' (un solo navegador para muchas tarjetas).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { putFile } from '../lib/r2.mjs';

export const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media';
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const leer = async f => /^https?:/.test(f) ? Buffer.from(await (await fetch(f)).arrayBuffer()) : fs.readFileSync(f);
const png64 = async (f, ancho, alto) => 'data:image/png;base64,' + (await sharp(await leer(f)).resize({ width: ancho, height: alto, fit: 'inside', withoutEnlargement: true }).png().toBuffer()).toString('base64');
let escudoCache;

export const abrir = () => chromium.launch();

// o: { nombre, chip, vivo, titulo, oro, bajada, pie, ruta, sello, tam, fondo, foto, sinEscudo, sinRuta, subir }
export async function tarjeta(nav, o) {
  escudoCache ??= await png64('logos/rebrand/Clean logo Dorado.png', 560);
  const fondo = o.fondo ? 'data:image/jpeg;base64,' + (await sharp(await leer(o.fondo)).resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 85 }).toBuffer()).toString('base64') : '';
  const foto = o.foto ? await png64(o.foto, 700, 600) : '';
  const tam = o.tam || 92;   // tope: si no entra a lo ancho, se achica en la página (ver ajuste más abajo)
  const ruta = o.ruta ?? o.nombre.replace(/^og-/, '');
  const derecha = foto ? `<div class="senal"><span></span><span></span><span></span><span></span></div><img class="foto" src="${foto}">`
    : o.sinEscudo ? '' : `<div class="senal"><span></span><span></span><span></span><span></span></div><img class="escudo" src="${escudoCache}">`;

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;800;900&family=JetBrains+Mono:wght@500;700&display=block" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#0b0a07;font-family:Barlow,sans-serif;color:#F2EEE0;position:relative}
.fondo{position:absolute;inset:0;background:url(${fondo}) center/cover;opacity:${o.sinEscudo ? '.62' : '.38'}}
.luz{position:absolute;inset:0;background:radial-gradient(circle at 78% 50%,rgba(214,182,94,.16),transparent 46%),linear-gradient(90deg,#0b0a07 30%,rgba(11,10,7,.55) 70%,rgba(11,10,7,.2))}
.grilla{position:absolute;inset:0;background-image:linear-gradient(rgba(242,238,224,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(242,238,224,.035) 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:radial-gradient(circle at 78% 50%,#000 10%,transparent 62%)}
.marco{position:absolute;inset:22px;border:1px solid rgba(214,182,94,.28);border-radius:18px}
.esq{position:absolute;width:30px;height:30px;border-color:#D6B65E;border-style:solid;opacity:.85}
.e1{top:34px;left:34px;border-width:2px 0 0 2px}.e2{top:34px;right:34px;border-width:2px 2px 0 0}
.e3{bottom:34px;left:34px;border-width:0 0 2px 2px}.e4{bottom:34px;right:34px;border-width:0 2px 2px 0}
.ruta{position:absolute;top:52px;left:70px;font:500 19px 'JetBrains Mono',monospace;color:#cfc8b4;display:flex;align-items:center;gap:10px}
.ruta i{width:9px;height:9px;border-radius:50%;background:#3ddc84;box-shadow:0 0 10px #3ddc84}
.sello{position:absolute;bottom:52px;${foto ? 'left:70px' : 'right:70px'};font:700 15px 'JetBrains Mono',monospace;letter-spacing:.28em;color:#8f887a}
.senal{position:absolute;left:935px;top:315px}
.senal span{position:absolute;border-radius:50%;border:2px solid rgba(214,182,94,.5);transform:translate(-50%,-50%)}
.senal span:nth-child(1){width:330px;height:330px;border-color:rgba(214,182,94,.55)}
.senal span:nth-child(2){width:430px;height:430px;border-color:rgba(214,182,94,.3)}
.senal span:nth-child(3){width:530px;height:530px;border-color:rgba(214,182,94,.15)}
.senal span:nth-child(4){width:640px;height:640px;border-color:rgba(214,182,94,.07)}
.escudo{position:absolute;left:935px;top:315px;width:250px;transform:translate(-50%,-50%);filter:drop-shadow(0 18px 40px rgba(0,0,0,.6))}
.foto{position:absolute;left:935px;bottom:23px;max-height:585px;max-width:560px;transform:translateX(-50%);filter:drop-shadow(0 18px 40px rgba(0,0,0,.65))}
.txt{position:absolute;left:70px;top:0;bottom:0;width:${derecha ? 640 : 900}px;display:flex;flex-direction:column;justify-content:center}
.chip{align-self:flex-start;display:flex;align-items:center;gap:12px;padding:10px 22px;border-radius:999px;background:#D6B65E;color:#0b0a07;font:800 21px Barlow;letter-spacing:.24em;text-transform:uppercase;margin-bottom:26px}
.chip.vivo{background:#c8261f;color:#fff}
.chip.vivo i{width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:0 0 0 5px rgba(255,255,255,.25)}
h1{font-weight:900;font-size:${tam}px;line-height:.95;letter-spacing:-.025em;white-space:nowrap}
h1 b{display:block;color:#D6B65E;font-weight:900}
p{margin-top:24px;font-weight:600;font-size:29px;color:#d9d3c2;line-height:1.25}
.pie{margin-top:26px;font:700 19px 'JetBrains Mono',monospace;letter-spacing:.2em;text-transform:uppercase;color:#D6B65E}
</style></head><body>
${fondo ? '<div class="fondo"></div>' : ''}<div class="luz"></div><div class="grilla"></div>
<div class="marco"></div><div class="esq e1"></div><div class="esq e2"></div><div class="esq e3"></div><div class="esq e4"></div>
${o.sinRuta ? '' : `<div class="ruta"><i></i>TSFC://${esc(ruta)}</div>`}
<div class="sello">${esc(o.sello ?? 'TOPSECRET.AR')}</div>
${derecha}
<div class="txt">
  ${o.chip ? `<div class="chip${o.vivo ? ' vivo' : ''}">${o.vivo ? '<i></i>' : ''}${esc(o.chip)}</div>` : ''}
  <h1>${esc(o.titulo)}${o.oro ? `<b>${esc(o.oro)}</b>` : ''}</h1>
  ${o.bajada ? `<p>${esc(o.bajada)}</p>` : ''}
  ${o.pie ? `<div class="pie">${esc(o.pie)}</div>` : ''}
</div></body></html>`;

  const pag = await nav.newPage({ viewport: { width: 1200, height: 630 } });
  await pag.setContent(html, { waitUntil: 'networkidle' });
  await pag.evaluate(async () => {
    await document.fonts.ready;
    const h1 = document.querySelector('h1'), caja = document.querySelector('.txt');
    for (let t = parseFloat(getComputedStyle(h1).fontSize); h1.scrollWidth > caja.clientWidth && t > 40; t -= 2) h1.style.fontSize = t - 2 + 'px';
  });
  const png = await pag.screenshot({ type: 'png' });
  await pag.close();

  const salida = path.join('pruebas', o.nombre + '.jpg');
  fs.mkdirSync(path.dirname(salida), { recursive: true });
  await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(salida);
  if (o.subir) await putFile(salida, `logos/og/${o.nombre}.jpg`, 'image/jpeg');
  return { archivo: salida, url: `${MEDIA}/logos/og/${o.nombre}.jpg` };
}

// Las 4 líneas que van en el <head> de la página
export const metas = url => `<meta property="og:image" content="${url}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">`;

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = (n, def) => { const i = process.argv.indexOf('--' + n); return i < 0 ? def : (process.argv[i + 1] ?? ''); };
  const flag = n => process.argv.includes('--' + n);
  const nombre = arg('nombre');
  if (!nombre) { console.error('Falta --nombre (p. ej. og-estacion)'); process.exit(1); }
  const nav = await abrir();
  const r = await tarjeta(nav, {
    nombre, chip: arg('chip'), vivo: flag('vivo'), titulo: arg('titulo', ''), oro: arg('oro'), bajada: arg('bajada'), pie: arg('pie'),
    ruta: arg('ruta'), sello: arg('sello'), tam: arg('tam') ? Number(arg('tam')) : 0, fondo: arg('fondo'), foto: arg('foto'),
    sinEscudo: flag('sin-escudo'), sinRuta: flag('sin-ruta'), subir: flag('subir'),
  });
  await nav.close();
  console.log('tarjeta:', r.archivo, Math.round(fs.statSync(r.archivo).size / 1024) + ' KB');
  if (flag('subir')) console.log('subida:', r.url);
}
