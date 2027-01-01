#!/usr/bin/env node
// Música en aprobar.html (Juan, 2026-10-27: "una sección en aprobaciones para la música, así Gemma puede trabajar sobre
// el error y yo reviso qué genera y qué hay que mejorar"). Cada tema de Thrive entra como DEMO, no se publica solo:
// una tarjeta por parte (concepto, beat, letra, voces) con quién la hizo, el reproductor y un cuadro de comentarios.
//   · Todo "Está bien"         → se publica en topsecret.ar/music.
//   · "Descartar tema"         → no se rehace ni se publica: queda en aprobar.html, sección Discards, hasta que Juan dé la
//                                orden ("en el futuro, un disco de los descartes"; 2026-11-09).
//   · Alguna parte "A mejorar" → thrive.mjs --revisar rehace esa parte con el comentario (letra y voces: Gemma
//                                primero; beat: Claude Sonnet) y vuelve como versión siguiente.
// Cada decisión, con su comentario, queda en fuentes/ia/dataset/musica-feedback.jsonl para entrenar el modelo local.
//
//   node scripts/beats/musica-aprobacion.mjs              → procesa las decisiones (watch-regen.ps1, cada minuto)
//   node scripts/beats/musica-aprobacion.mjs --demo <slug> → manda un tema existente a aprobar como demo
import fs from 'fs';
import path from 'path';
import { spawn, spawnSync } from 'child_process';
import { ROOT } from '../lib/env.mjs';
import { getFile, putBuffer } from '../lib/r2.mjs';
import { leer, guardarKV, agregarLote } from '../social/lib/aprobaciones.mjs';
import { guardarEjemplo } from '../lib/ia.mjs';
import { armarCatalogo, MEDIA } from './catalogo.mjs';
import { PAUSADO } from './pausa.mjs';

const REG = path.join(ROOT, 'scripts', 'beats', 'thrive.json');
const log = m => console.log(`${new Date().toLocaleString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' })} [musica] ${m}`);
const leerReg = () => JSON.parse(fs.readFileSync(REG, 'utf8'));
const guardarReg = r => fs.writeFileSync(REG, JSON.stringify(r, null, 2) + '\n');
export const PARTES = [
  { id: 'concepto', formato: 'Concepto', desc: 'La idea y el rasgo psicológico' },
  { id: 'beat', formato: 'Beat', desc: 'La instrumental' },
  { id: 'letra', formato: 'Letra', desc: 'Lo que se canta y cómo rima' },
  { id: 'voces', formato: 'Voces', desc: 'El dúo y el pulido final' },
];

// Lote de aprobación de un tema (reemplaza al de la versión anterior: mismo id)
export async function mandarAAprobar(t, comentarios = {}) {   // comentarios: texto ya cargado por parte (lo que Juan dijo en el chat)
  const local = t.motor === 'local';   // tema hecho solo con la IA local (thrive.mjs --local)
  const quien = {
    concepto: t.conceptoPor === 'claude' ? 'Claude Opus' : local ? 'Gemma (modelo local)' : 'Claude Opus',   // conceptoPor: rehecho con Gemma sobre un concepto de Claude
    beat: t.instrumental === 'partitura' ? `Gemma, partitura (${t.vueltasBeat || 1} vuelta${t.vueltasBeat > 1 ? 's' : ''}) tocada por el intérprete`
      : t.instrumental === 'codigo' ? (local ? 'Gemma, compuesto por código' : 'Claude Sonnet, compuesto por código')
      : t.instrumental === 'ace' ? (local ? 'ACE-Step (respaldo: Gemma no logró componerlo)' : 'ACE-Step (respaldo)') : 'ACE-Step',
    letra: t.letraPor === 'local' ? 'Gemma (modelo local)' : 'Claude',
    voces: 'ACE-Step (cover sobre el beat)',
  };
  const detalle = {
    concepto: `${t.concepto}\n\nRasgo: ${t.rasgo}`,
    beat: `${t.beat || t.captionInstrumental}\n\n${t.bpm} BPM · ${t.tonalidad} · ${Math.floor(t.duracion / 60)}:${String(t.duracion % 60).padStart(2, '0')}`,
    letra: (t.historia ? `Historia: ${t.historia.quien} · 1) ${t.historia.verso1} · Estribillo "${t.historia.gancho}" · 2) ${t.historia.verso2} · Puente: ${t.historia.puente}\n\n` : '') + (t.letraFinal || t.letra),
    voces: `${t.voz}\n\n${t.captionVoces}`,
  };
  if (t.reemplaza) {   // concepto rehecho = tema nuevo: la demo anterior sale de la lista
    const data = await leer(); data.lotes = data.lotes.filter(l => l.id !== `musica-${t.reemplaza}`); await guardarKV('aprobaciones', data);
  }
  await agregarLote({
    id: `musica-${t.slug}`, etapa: 'musica', creado: new Date().toISOString(),
    titulo: `Thrive · ${t.titulo}`, bajada: `${local ? 'Demo con IA local' : 'Demo'}, versión ${t.version || 1}`,
    tema: { slug: t.slug, titulo: t.titulo, version: t.version || 1, audio: MEDIA + t.audio },
    piezas: PARTES.map(p => ({ id: p.id, red: 'musica', formato: p.formato, descripcion: `${p.desc} · ${quien[p.id]}`, detalle: detalle[p.id], texto: comentarios[p.id] || '' })),
  });
  log(`"${t.titulo}" (versión ${t.version || 1}) en aprobar.html`);
}

// Temas hechos en PCJUAN (Juan, 2027-01-01: "que la otra PC las publique"). La notebook sube el audio a
// musica/thrive/<slug>.mp3, su ficha a _fuentes/temas-pcjuan/<slug>/tema.json y el lote a aprobar.html, pero NO toca
// thrive.json (drygan lo commitea todas las noches y al aprobar: dos PCs editándolo se pisan). drygan incorpora acá el
// tema que falta en su registro, así la aprobación lo encuentra y lo publica.
const PCJUAN = '_fuentes/temas-pcjuan/';
async function importarDePCJUAN(slug) {
  const tmp = path.join(ROOT, 'fuentes', 'beats', 'thrive', `_pcjuan-${slug}.json`);
  try { fs.mkdirSync(path.dirname(tmp), { recursive: true }); await getFile(`${PCJUAN}${slug}/tema.json`, tmp); } catch { return null; }
  const f = JSON.parse(fs.readFileSync(tmp, 'utf8')); fs.rmSync(tmp, { force: true });
  if (f.slug !== slug || !f.audio || !f.letra) { log(`tema.json de "${slug}" (PCJUAN) incompleto: falta audio o letra`); return null; }
  const { conceptoEn, ...t } = f;
  const reg = leerReg();
  if (reg.temas.some(x => x.slug === slug)) return reg.temas.find(x => x.slug === slug);
  const hoy = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' });
  const tema = { fecha: hoy, ...t, origen: 'pcjuan', generado: t.generado || new Date().toISOString(), publicado: false };
  reg.temas.push(tema); guardarReg(reg);
  const archivos = ['scripts/beats/thrive.json'];
  if (conceptoEn) {
    const CEN = path.join(ROOT, 'scripts', 'beats', 'conceptos-en.json'), en = JSON.parse(fs.readFileSync(CEN, 'utf8'));
    if (!en[slug]) { en[slug] = conceptoEn; fs.writeFileSync(CEN, JSON.stringify(en, null, 2) + '\n'); archivos.push('scripts/beats/conceptos-en.json'); }
  }
  git('add', ...archivos); git('commit', '-m', `feat: Thrive — "${tema.titulo}" (hecho en PCJUAN) a aprobar\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`); git('push', '-q');
  log(`"${tema.titulo}" incorporado desde PCJUAN`);
  return tema;
}

// Decisiones tomadas en aprobar.html → publicar o rehacer
export async function procesar() {
  const data = await leer();
  let cambio = false;
  // temas de PCJUAN que drygan todavía no tiene (una lectura de R2 por tema faltante, solo la primera vez)
  const reg0 = leerReg();
  for (const l of data.lotes.filter(l => l.etapa === 'musica' && !l.estado && l.tema?.slug && !reg0.temas.some(t => t.slug === l.tema.slug))) {
    await importarDePCJUAN(l.tema.slug);
  }
  for (const l of data.lotes.filter(l => l.etapa === 'musica' && !l.estado)) {
    // "Descartar tema" (Juan, 2026-11-09): no se rehace ni va a /music; queda en aprobar, sección Discards
    if (l.descartar) {
      const reg = leerReg(), t = reg.temas.find(x => x.slug === l.tema.slug);
      if (!t) continue;
      Object.assign(t, { descartado: true, publicado: false }); delete t.revision; guardarReg(reg);
      guardarEjemplo('musica-feedback', JSON.stringify({ tema: t.slug, version: t.version || 1, parte: 'tema' }), JSON.stringify({ decision: 'descartado', comentario: l.piezas.map(p => p.texto).filter(Boolean).join(' · ') }));
      git('add', 'scripts/beats/thrive.json'); git('commit', '-m', `feat: Thrive — "${t.titulo}" descartado, pasa a Discards

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`); git('push', '-q');
      l.estado = 'descartado'; cambio = true; log(`"${t.titulo}" descartado: queda en Discards (aprobar.html)`);
      continue;
    }
    if (l.piezas.some(p => !p.decision || p.decision === 'pendiente')) continue;
    const reg = leerReg(), t = reg.temas.find(x => x.slug === l.tema.slug);
    if (!t) continue;
    if (PAUSADO && l.piezas.some(p => p.decision === 'descartada')) continue;   // en pausa no se rehace: queda como está
    for (const p of l.piezas) guardarEjemplo('musica-feedback', JSON.stringify({ tema: t.slug, version: t.version || 1, parte: p.id, detalle: p.detalle }),
      JSON.stringify({ decision: p.decision === 'aprobada' ? 'bien' : 'a mejorar', comentario: p.texto || '' }));
    const mejorar = l.piezas.filter(p => p.decision === 'descartada');
    if (!mejorar.length) {
      t.publicado = true; guardarReg(reg);
      await armarCatalogo({ log });
      git('add', 'scripts/beats/thrive.json'); git('commit', '-m', `feat: Thrive — "${t.titulo}" aprobado y publicado\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`); git('push', '-q');
      l.estado = 'publicado'; log(`"${t.titulo}" aprobado: publicado en topsecret.ar/music`);
    } else if (t.origen === 'pcjuan') {
      // lo hizo ACE entero en la notebook: thrive.mjs --revisar no sirve (es para beats por código). El pedido queda en
      // R2 para que la notebook lo rehaga y suba la versión siguiente con el mismo slug.
      const revision = Object.fromEntries(mejorar.map(p => [p.id, p.texto || '']));
      await putBuffer(Buffer.from(JSON.stringify({ slug: t.slug, version: t.version || 1, revision, fecha: new Date().toISOString() }, null, 1)), `${PCJUAN}${t.slug}/revision.json`, 'application/json');
      t.revision = revision; guardarReg(reg);
      git('add', 'scripts/beats/thrive.json'); git('commit', '-m', `fix: Thrive — "${t.titulo}" a mejorar en PCJUAN\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`); git('push', '-q');
      l.estado = 'revisando'; l.revisandoDesde = new Date().toISOString();
      log(`"${t.titulo}" (PCJUAN): a mejorar ${mejorar.map(p => p.id).join(', ')} → pedido en ${PCJUAN}${t.slug}/revision.json`);
    } else {
      t.revision = Object.fromEntries(mejorar.map(p => [p.id, p.texto || '']));
      guardarReg(reg);
      l.estado = 'revisando'; l.revisandoDesde = new Date().toISOString();
      spawn('cmd.exe', ['/c', `node scripts\\beats\\thrive.mjs --revisar ${t.slug} >> scripts\\thrive.log 2>&1`], { cwd: ROOT, detached: true, stdio: 'ignore', windowsHide: true }).unref();
      log(`"${t.titulo}": a mejorar ${mejorar.map(p => p.id).join(', ')} → revisión en marcha`);
    }
    cambio = true;
  }
  if (cambio) await guardarKV('aprobaciones', data);
}
const git = (...a) => spawnSync('git', a, { cwd: ROOT, encoding: 'utf8' });

if (process.argv[1] && import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  const i = process.argv.indexOf('--demo');
  if (i > 0) {
    const reg = leerReg(), t = reg.temas.find(x => x.slug === process.argv[i + 1]);
    if (!t?.audio) { console.error('No existe ese tema o no tiene audio.'); process.exit(1); }
    t.publicado = false; delete t.descartado; guardarReg(reg);
    await armarCatalogo({ log });
    await mandarAAprobar(t);
  } else await procesar();
}
