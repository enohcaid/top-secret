// Tarjeta para compartir (og:image, 1200x630) de una página del sitio. REGLA (Juan, 2026-12-10): toda página nueva
// sale con su tarjeta — nunca la del ícono genérico que arma WhatsApp cuando falta og:image.
//
//   node scripts/og/tarjeta.mjs --nombre og-estacion --chip "En vivo" --vivo \
//     --titulo "Estación" --oro "de transmisión." --bajada "Tu PC transmite los partidos del club sola." \
//     --pie "Twitch · YouTube · Kick" --ruta estacion [--fondo logos/grupales/x.webp] [--subir]
//
// Sin --subir deja la imagen en pruebas/<nombre>.jpg para revisarla. Con --subir la sube a R2 logos/og/<nombre>.jpg
// (se sirve en <Worker>/media/logos/og/<nombre>.jpg). /media se cachea un año: para cambiarla, nombre nuevo (-v2…).
// Después: og:image + og:image:width/height + twitter:card en la página (ver docs/conocimiento/feedback_tarjeta_por_pagina.md).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { putFile } from '../lib/r2.mjs';

const arg = (n, def = '') => { const i = process.argv.indexOf('--' + n); return i < 0 ? def : (process.argv[i + 1] ?? ''); };
const flag = n => process.argv.includes('--' + n);
const nombre = arg('nombre');
if (!nombre) { console.error('Falta --nombre (p. ej. og-estacion)'); process.exit(1); }
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const datos = async (f, ancho) => 'data:image/png;base64,' + (await sharp(f).resize({ width: ancho, withoutEnlargement: true }).png().toBuffer()).toString('base64');

const escudo = await datos('logos/rebrand/Clean logo Dorado.png', 560);
const fondo = arg('fondo') ? 'data:image/jpeg;base64,' + (await sharp(arg('fondo')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 85 }).toBuffer()).toString('base64') : '';

const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;800;900&family=JetBrains+Mono:wght@500;700&display=block" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#0b0a07;font-family:Barlow,sans-serif;color:#F2EEE0;position:relative}
.fondo{position:absolute;inset:0;background:url(${fondo}) center/cover;opacity:.38}
.luz{position:absolute;inset:0;background:radial-gradient(circle at 78% 50%,rgba(214,182,94,.16),transparent 46%),linear-gradient(90deg,#0b0a07 30%,rgba(11,10,7,.55) 70%,rgba(11,10,7,.2))}
.grilla{position:absolute;inset:0;background-image:linear-gradient(rgba(242,238,224,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(242,238,224,.035) 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:radial-gradient(circle at 78% 50%,#000 10%,transparent 62%)}
.marco{position:absolute;inset:22px;border:1px solid rgba(214,182,94,.28);border-radius:18px}
.esq{position:absolute;width:30px;height:30px;border-color:#D6B65E;border-style:solid;opacity:.85}
.e1{top:34px;left:34px;border-width:2px 0 0 2px}.e2{top:34px;right:34px;border-width:2px 2px 0 0}
.e3{bottom:34px;left:34px;border-width:0 0 2px 2px}.e4{bottom:34px;right:34px;border-width:0 2px 2px 0}
.ruta{position:absolute;top:52px;left:70px;font:500 19px 'JetBrains Mono',monospace;color:#cfc8b4;display:flex;align-items:center;gap:10px}
.ruta i{width:9px;height:9px;border-radius:50%;background:#3ddc84;box-shadow:0 0 10px #3ddc84}
.sello{position:absolute;bottom:52px;right:70px;font:700 15px 'JetBrains Mono',monospace;letter-spacing:.28em;color:#8f887a}
.senal{position:absolute;left:935px;top:315px}
.senal span{position:absolute;border-radius:50%;border:2px solid rgba(214,182,94,.5);transform:translate(-50%,-50%)}
.senal span:nth-child(1){width:330px;height:330px;border-color:rgba(214,182,94,.55)}
.senal span:nth-child(2){width:430px;height:430px;border-color:rgba(214,182,94,.3)}
.senal span:nth-child(3){width:530px;height:530px;border-color:rgba(214,182,94,.15)}
.senal span:nth-child(4){width:640px;height:640px;border-color:rgba(214,182,94,.07)}
.escudo{position:absolute;left:935px;top:315px;width:250px;transform:translate(-50%,-50%);filter:drop-shadow(0 18px 40px rgba(0,0,0,.6))}
.txt{position:absolute;left:70px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center}
.chip{align-self:flex-start;display:flex;align-items:center;gap:12px;padding:10px 22px;border-radius:999px;background:#D6B65E;color:#0b0a07;font:800 21px Barlow;letter-spacing:.24em;text-transform:uppercase;margin-bottom:26px}
.chip.vivo{background:#c8261f;color:#fff}
.chip.vivo i{width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:0 0 0 5px rgba(255,255,255,.25)}
h1{font-weight:900;font-size:${arg('tam', '92')}px;line-height:.95;letter-spacing:-.025em}
h1 b{display:block;color:#D6B65E;font-weight:900}
p{margin-top:24px;font-weight:600;font-size:29px;color:#d9d3c2;line-height:1.25}
.pie{margin-top:26px;font:700 19px 'JetBrains Mono',monospace;letter-spacing:.2em;text-transform:uppercase;color:#D6B65E}
</style></head><body>
${fondo ? '<div class="fondo"></div>' : ''}<div class="luz"></div><div class="grilla"></div>
<div class="marco"></div><div class="esq e1"></div><div class="esq e2"></div><div class="esq e3"></div><div class="esq e4"></div>
<div class="ruta"><i></i>TSFC://${esc(arg('ruta', nombre.replace(/^og-/, '')))}</div>
<div class="sello">${esc(arg('sello', 'TOPSECRET.AR'))}</div>
<div class="senal"><span></span><span></span><span></span><span></span></div>
<img class="escudo" src="${escudo}">
<div class="txt">
  ${arg('chip') ? `<div class="chip${flag('vivo') ? ' vivo' : ''}">${flag('vivo') ? '<i></i>' : ''}${esc(arg('chip'))}</div>` : ''}
  <h1>${esc(arg('titulo'))}${arg('oro') ? `<b>${esc(arg('oro'))}</b>` : ''}</h1>
  ${arg('bajada') ? `<p>${esc(arg('bajada'))}</p>` : ''}
  ${arg('pie') ? `<div class="pie">${esc(arg('pie'))}</div>` : ''}
</div></body></html>`;

const nav = await chromium.launch();
const pag = await nav.newPage({ viewport: { width: 1200, height: 630 } });
await pag.setContent(html, { waitUntil: 'networkidle' });
await pag.evaluate(() => document.fonts.ready);
const png = await pag.screenshot({ type: 'png' });
await nav.close();

fs.mkdirSync('pruebas', { recursive: true });
const salida = path.join('pruebas', nombre + '.jpg');
await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(salida);
console.log('tarjeta:', salida, Math.round(fs.statSync(salida).size / 1024) + ' KB');
if (flag('subir')) {
  await putFile(salida, `logos/og/${nombre}.jpg`, 'image/jpeg');
  console.log('subida: https://top-secret-proxy.juan-c-m-1985.workers.dev/media/logos/og/' + nombre + '.jpg');
}
