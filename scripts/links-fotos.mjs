// Links cortos de descarga, por cada jugador del plantel actual (ROSTER_T5):
//   https://topsecret.ar/plantilla/<gamertag>/FotoVPUG → Renders/<gamertag>/Frente4-cerca.png
//   https://topsecret.ar/plantilla/<gamertag>/FotoVPN  → Renders/<gamertag>/Frente4.png
// GitHub Pages es estático: escribe una página plantilla/<gamertag>/<link>/index.html que dispara la descarga
// (R2, vía Worker con ?dl=). Re-correr cuando cambie el plantel o se regeneren esas fotos (subir su v).
// Cada página lleva su tarjeta para compartir (regla de Juan 2026-12-10: todas las páginas con tarjeta), con la foto
// del jugador: R2 logos/og/fotos/<gamertag>-<link>-<v>.jpg.
//   node scripts/links-fotos.mjs              → reescribe las páginas del plantel actual
//   node scripts/links-fotos.mjs --tarjetas   → además genera y sube las tarjetas que falten (también las de ex jugadores,
//                                                cuyas páginas quedan y reciben la tarjeta si no la tenían)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { abrir, tarjeta, metas, MEDIA } from './og/tarjeta.mjs';

const FOTOS = [
  { link: 'FotoVPUG', archivo: 'Frente4-cerca.png', v: '2026-12-09', liga: 'VPUG' }, // se subió sin fondo el 2026-10-30
  { link: 'FotoVPN', archivo: 'Frente4.png', v: '2026-12-09', liga: 'VPN' },         // mismo valor que RENDER_V
];
const { ROSTER_T5 } = await import(pathToFileURL(path.resolve('roster.js')).href);
const tarjetaDe = (gt, link, v) => ({ nombre: `fotos/${gt}-${link}-${v}`, url: `${MEDIA}/logos/og/fotos/${encodeURIComponent(gt)}-${link}-${v}.jpg` });

// No se borra la carpeta: las páginas de ex jugadores quedan (pueden tener los links guardados); solo se reescriben las del plantel.
for (const p of ROSTER_T5) {
  const folder = p.folderOverride || p.key;
  for (const { link, archivo, v } of FOTOS) {
    const url = `${MEDIA}/Renders/${encodeURIComponent(folder)}/${archivo}?v=${v}&dl=${encodeURIComponent(`${p.key}-${link}.png`)}`;
    const dir = path.join('plantilla', p.key, link);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${link} — ${p.key}</title>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Top Secret FC">
<meta property="og:title" content="${link.replace('Foto', 'Foto ')} · ${p.key}">
<meta property="og:description" content="Descargá la foto oficial de ${p.key} en Top Secret FC.">
<meta property="og:url" content="https://topsecret.ar/plantilla/${p.key}/${link}">
${metas(tarjetaDe(p.key, link, v).url)}
<meta http-equiv="refresh" content="0;url=${url}">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0B0A07;color:#F2EEE0;font:600 16px Barlow,system-ui,sans-serif;text-align:center}a{color:#F5C518}</style>
</head><body><p>Descargando la foto de ${p.key}…<br><a href="${url}">Si no empieza, tocá acá</a></p>
<script>location.replace(${JSON.stringify(url)})</script></body></html>
`);
    console.log(`https://topsecret.ar/plantilla/${p.key}/${link}`);
  }
}

if (process.argv.includes('--tarjetas')) {
  const nav = await abrir();
  for (const gt of fs.readdirSync('plantilla')) {
    for (const { link, liga } of FOTOS) {
      const f = path.join('plantilla', gt, link, 'index.html');
      if (!fs.existsSync(f)) continue;
      let html = fs.readFileSync(f, 'utf8');
      const m = html.match(/url=(https:[^"]+\/Renders\/[^"?]+\?v=([^&"]+))/);
      if (!m) { console.log('sin foto:', f); continue; }
      const [, foto, v] = m;
      const t = tarjetaDe(gt, link, v);
      const hecha = await fetch(t.url, { method: 'GET' }).then(r => r.ok).catch(() => false);
      if (!hecha) {
        await tarjeta(nav, { nombre: t.nombre, chip: `Foto ${liga}`, titulo: gt, oro: 'Top Secret FC.', bajada: 'La foto oficial, lista para descargar.', ruta: `plantilla/${gt}`, foto, subir: true });
        console.log('tarjeta:', t.url);
      }
      // Páginas que no reescribe el loop de arriba (ex jugadores): se les agrega la tarjeta si no la tienen
      if (!html.includes('og:image')) {
        html = html.replace('<meta http-equiv="refresh"', `<meta property="og:type" content="website">\n<meta property="og:site_name" content="Top Secret FC">\n<meta property="og:title" content="Foto ${liga} · ${gt}">\n<meta property="og:url" content="https://topsecret.ar/plantilla/${gt}/${link}">\n${metas(t.url)}\n<meta http-equiv="refresh"`);
        fs.writeFileSync(f, html);
        console.log('meta agregada:', f);
      }
    }
  }
  await nav.close();
}
