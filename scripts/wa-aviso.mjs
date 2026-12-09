#!/usr/bin/env node
// Aviso a mano en la comunidad de WhatsApp para algo publicado fuera de social/publicar.mjs y publicar-noticia-redes.mjs
// (que avisan solos). Un solo mensaje con todas las redes; no se repite con la misma --clave.
//
//   node scripts/wa-aviso.mjs --clave video-2026-12-10 --titulo "…" [--gancho "…"] YouTube=https://… X=https://…
import { avisarPublicacion } from './lib/wa-avisos.mjs';

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : null; };
const clave = opt('--clave'), titulo = opt('--titulo'), gancho = opt('--gancho');
const links = args.map(a => { const i = a.indexOf('='); return { red: a.slice(0, i), url: a.slice(i + 1) }; });
if (!clave || !links.length) { console.error('Uso: --clave <id> --titulo "…" [--gancho "…"] Red=url ...'); process.exit(1); }
const r = avisarPublicacion(`manual|${clave}`, { titulo, gancho, links });
if (r !== 'enviado' && r !== 'ya') process.exitCode = 1;
