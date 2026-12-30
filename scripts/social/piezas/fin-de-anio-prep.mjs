#!/usr/bin/env node
// Materiales de fin-de-anio.mjs: cuadros de los clips, fotos en JPG y atlas del mosaico (todo desde lo ya publicado en el año).
import fs from 'fs'; import path from 'path'; import sharp from 'sharp'; import { spawnSync } from 'child_process'; import ffmpeg from 'ffmpeg-static';
const D = 'fuentes/redes/fin-de-anio', RAW = 'fuentes/daily-news-raw/auto-2026-', G = 'fuentes/redes/edit-guiidow/vid/';
const CLIPS = { estadio: ['fuentes/relanzamiento/clip-estadio.mp4', 0, 3], rodillas: [G + 'festejo-rodillas.mp4', 0, 2.2], remate: [G + 'jugada-remate.mp4', 0, 2], gambeta: [G + 'jugada-gambeta.mp4', 0, 2], salto: [G + 'festejo-salto.mp4', 0, 2],
  sub21gol: ['fuentes/redes/gol-sub21/gol-sub21-jugada.mp4', 0, 2], sub21: ['fuentes/redes/gol-sub21/gol-sub21-festejo.mp4', 0, 2.2], abrazo: ['fuentes/redes/cabeza-fria/5-festejo.mp4', 0, 2.2],
  escudo: ['fuentes/redes/viral/jue-obelisco/2-escudo.mp4', 0, 2.2], obelisco: ['fuentes/redes/viral/jue-obelisco/1-obelisco.mp4', 0, 2.2], consigna: ['fuentes/redes/viral/jue-psico2/4-consigna.mp4', 0, 2.5], silencio: [G + 'festejo-silencio.mp4', 0, 2.5] };
for (const [id, [f, a, d]] of Object.entries(CLIPS)) { const o = `${D}/fr/${id}`; if (fs.existsSync(o)) continue; fs.mkdirSync(o);
  const r = spawnSync(ffmpeg, ['-v', 'error', '-ss', String(a), '-i', f, '-t', String(d), '-vf', "scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,unsharp=5:5:0.5", '-r', '30', '-q:v', '3', `${o}/%03d.jpg`]); if (r.status) console.log(id, String(r.stderr)); }
const FOTOS = { principal: D + '/principal.png', hoy: 'logos/nosotros/manada-t5-v8.webp', g1: 'logos/Facha 0.webp', g2: 'logos/Plantel T3 Uniforme.webp', g3: 'fuentes/grupales-ia/grupal-ia-estadio.png', kits: 'logos/nosotros/vestuario-kits.webp', gorra: 'fuentes/redes/merch-gorra/gorra-macro.mp4' };
for (const d of ['10-21', '10-23-2', '11-12', '11-27', '12-10', '12-11', '12-15', '12-21', '12-24', '12-27', '12-28', '12-29', '12-30']) FOTOS['n' + d] = RAW + d + '_story.png';
for (const [id, f] of Object.entries(FOTOS)) { const o = `${D}/st/${id}.jpg`; if (fs.existsSync(o)) continue; if (/mp4$/.test(f)) { spawnSync(ffmpeg, ['-v', 'error', '-ss', '2', '-i', f, '-frames:v', '1', '-q:v', '2', o]); continue; }
  if (!fs.existsSync(f)) { console.log('falta', f); continue; } await sharp(f).flatten({ background: '#000' }).jpeg({ quality: 95 }).toFile(o); }
for (const [id, f] of Object.entries({ k2: 'Frente2', k3: 'Frente3', k4: 'Frente4', k5: 'Frente4-k2' })) await sharp(`Renders/Juan_Martinez4/${f}.png`).trim().resize({ height: 1500 }).png().toFile(`${D}/st/${id}.png`);
const PAN = { p1: 'logos/noticias/web-portada.png', p2: 'logos/noticias/web-movil-portada.png', p3: 'logos/Lanzamiento Twitch.webp', p4: 'logos/Lanzamiento TikTok.webp', p5: 'Renders/Daily News/auto-2026-07-03-hito_story.webp', p6: 'logos/noticias/web-plantel.png', p7: 'fuentes/redes/verano-dia3/tomas/playa/0120.jpg', p8: 'fuentes/redes/anuncio-discord/portada.jpg', p9: 'fuentes/redes/navidad-verano/tomas/surf/0040.jpg', p10: 'fuentes/redes/verano-dia3/tomas/predio/0060.jpg' };
for (const [id, f] of Object.entries(PAN)) { let g = f; if (!fs.existsSync(g)) { g = fs.globSync('Renders/Daily News/*hito*_story.webp')[0]; console.log(id, '→', g); } await sharp(g).resize(720, 1280, { fit: 'inside' }).flatten({ background: '#000' }).jpeg({ quality: 92 }).toFile(`${D}/st/${id}.jpg`); }
// atlas del mosaico: 12 × 11 fotos verticales del año
const N = fs.globSync('Renders/Daily News/*_story.webp').filter(f => !/WC|07-1[45]|07-09/.test(f)).slice(0, 132), at = [];
for (let i = 0; i < 132; i++) at.push({ input: await sharp(N[i % N.length]).resize(160, 284, { fit: 'cover' }).modulate({ brightness: 1.25, saturation: 1.15 }).toBuffer(), left: i % 12 * 160, top: Math.floor(i / 12) * 284 });
await sharp({ create: { width: 1920, height: 3124, channels: 3, background: '#000' } }).composite(at).jpeg({ quality: 90 }).toFile(D + '/st/atlas.jpg');
await sharp('logos/rebrand/Clean logo Dorado.png').trim().resize({ width: 700 }).png().toFile(D + '/st/escudo.png');
console.log(N.length, 'fotos en el mosaico');
