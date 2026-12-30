#!/usr/bin/env node
// Materiales de fin-de-anio.mjs: imágenes de fin-de-anio-imagen.mjs en JPG a 1440 px de ancho (con su mapa de profundidad) y cuadros de los clips.
// (los clips de Canva son de 24 cuadros: se usan todos, uno por cuadro de 30 → van 1,25× y sin saltos)
import fs from 'fs'; import sharp from 'sharp'; import { spawnSync } from 'child_process'; import ffmpeg from 'ffmpeg-static';
const D = 'fuentes/redes/fin-de-anio'; for (const d of ['st2', 'fr2', 'clips']) fs.mkdirSync(`${D}/${d}`, { recursive: true });
for (const f of fs.readdirSync(D + '/img')) { const o = `${D}/st2/${f.replace('.png', '.jpg')}`; if (fs.existsSync(o)) continue; await sharp(`${D}/img/${f}`).resize({ width: 1440, kernel: 'lanczos3' }).sharpen({ sigma: .8, m1: .6, m2: 1.4 }).jpeg({ quality: 94 }).toFile(o); console.log(o); }
for (const f of fs.readdirSync(D + '/clips').filter(f => /mp4$/.test(f))) { const o = `${D}/fr2/${f.replace('.mp4', '')}`; if (fs.existsSync(o)) continue; fs.mkdirSync(o);
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', `${D}/clips/${f}`, '-vf', 'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,unsharp=5:5:0.5', '-q:v', '2', `${o}/%03d.jpg`]); console.log(o, r.status ? String(r.stderr) : fs.readdirSync(o).length); }
const p = spawnSync('python', ['scripts/social/lib/profundidad.py', ...fs.readdirSync(D + '/st2').filter(f => /jpg$/.test(f)).map(f => `${D}/st2/${f}`)], { encoding: 'utf8' }); console.log(p.stdout, p.stderr.slice(-300));
