#!/usr/bin/env node
/**
 * Cola de trabajos entre las dos PCs (Juan, 2027-01-02): drygan pide, PCJUAN (RTX 5070, 32 GB, Blender) hace.
 * Los pedidos viajan por R2 en `_fuentes/cola-pcjuan/<id>/` (privado: el Worker no expone `_fuentes/`), nunca por git,
 * porque este repo es público. Sirve para cualquier proyecto. Cómo se usa: docs/conocimiento/cola-pcjuan.md
 *
 *   node scripts/cola-pcjuan.mjs                                      → qué hay en la cola
 *   node scripts/cola-pcjuan.mjs crear <id> --titulo "…" --proyecto <p> --encargo encargo.md [--entrada a.png b.mp4]
 *   node scripts/cola-pcjuan.mjs tomar <id>                           → baja encargo y entradas, lo marca en curso
 *   node scripts/cola-pcjuan.mjs entregar <id> --nota "…" [--archivos x.mp4 y.png]
 *   node scripts/cola-pcjuan.mjs trabar <id> --nota "qué falta"       → queda visible con el motivo
 *   node scripts/cola-pcjuan.mjs bajar <id>                           → trae los resultados a la PC que pidió
 *   node scripts/cola-pcjuan.mjs cerrar <id>                          → lo borra de R2 (solo si está listo y bajado)
 * Todo queda en fuentes/cola-pcjuan/<id>/ (fuera de git): encargo.md, entrada/, salida/.
 */
import fs from 'fs';
import os from 'os';
import path from 'path';
import { ROOT } from './lib/env.mjs';
import { putFile, putBuffer, getFile, list, del, r2, bucket } from './lib/r2.mjs';
import { GetObjectCommand } from '@aws-sdk/client-s3';

const BASE = '_fuentes/cola-pcjuan/';
const LOCAL = path.join(ROOT, 'fuentes', 'cola-pcjuan');
const [orden = 'listar', id, ...resto] = process.argv.slice(2);
// Cada --opción junta todo lo que sigue hasta la próxima.
const op = {}; let k = null;
for (const a of resto) { if (a.startsWith('--')) op[k = a.slice(2)] = []; else if (k) op[k].push(a); else throw new Error(`No entiendo "${a}"`); }
const uno = n => op[n]?.join(' ');
const ahora = () => new Date().toLocaleString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' }).slice(0, 16);
const carpeta = (...p) => path.join(LOCAL, id, ...p);
const clave = (...p) => BASE + [id, ...p].join('/');

async function leerPedido(i) {
  try { const r = await r2().send(new GetObjectCommand({ Bucket: bucket(), Key: `${BASE}${i}/pedido.json` })); return JSON.parse(await r.Body.transformToString()); }
  catch (e) { if (e.name === 'NoSuchKey') return null; throw e; }
}
const guardar = p => putBuffer(Buffer.from(JSON.stringify(p, null, 1)), `${BASE}${p.id}/pedido.json`, 'application/json');
async function exigir(...estados) {
  const p = await leerPedido(id);
  if (!p) throw new Error(`No existe el trabajo "${id}"`);
  if (estados.length && !estados.includes(p.estado)) throw new Error(`"${id}" está ${p.estado}; para ${orden} tiene que estar ${estados.join(' o ')}`);
  return p;
}
function revisarArchivos(fs_) {
  const nombres = fs_.map(f => path.basename(f));
  for (const f of fs_) if (!fs.existsSync(f) || !fs.statSync(f).isFile()) throw new Error(`No existe el archivo ${f}`);
  if (new Set(nombres).size !== nombres.length) throw new Error('Hay dos archivos con el mismo nombre');
  return nombres;
}
// De a 5 a la vez: uno por uno, 700 MB tardaban una eternidad.
async function deACinco(cosas, fn) {
  const cola = [...cosas];
  await Promise.all(Array.from({ length: 5 }, async () => { while (cola.length) await fn(cola.shift()); }));
}
async function traer(sub) {
  const out = [];
  await deACinco(await list(clave(sub) + '/'), async o => { const f = carpeta(sub, path.basename(o.key)); await getFile(o.key, f); out.push(f); });
  return out.sort();
}

const ORDENES = {
  async listar() {
    const ids = (await list(BASE)).filter(o => o.key.endsWith('/pedido.json')).map(o => o.key.slice(BASE.length).split('/')[0]);
    const ps = (await Promise.all(ids.map(leerPedido))).filter(Boolean).sort((a, b) => a.creado.localeCompare(b.creado));
    console.log(`Cola de PCJUAN (esta PC: ${os.hostname()}): ${ps.length ? '' : 'vacía'}`);
    for (const p of ps) console.log(`- [${p.estado}] ${p.id} · ${p.proyecto} · ${p.titulo} · pedido ${p.creado} desde ${p.desde}${p.tomado ? ` · tomado ${p.tomado} en ${p.en}` : ''}${p.nota ? `\n    nota: ${p.nota}` : ''}`);
  },
  async crear() {
    if (!/^[a-z0-9][a-z0-9-]{2,60}$/.test(id || '')) throw new Error('El id va en minúsculas, números y guiones');
    for (const n of ['titulo', 'proyecto', 'encargo']) if (!uno(n)) throw new Error(`Falta --${n}`);
    if (await leerPedido(id)) throw new Error(`Ya existe "${id}"`);
    const ent = op.entrada || [], nombres = revisarArchivos([...ent, uno('encargo')]).slice(0, ent.length);
    await putFile(uno('encargo'), clave('encargo.md'), 'text/plain; charset=utf-8');
    await deACinco(ent, f => putFile(f, clave('entrada', path.basename(f))));
    // pedido.json va último: recién ahí el trabajo aparece en la cola, ya completo.
    await guardar({ id, titulo: uno('titulo'), proyecto: uno('proyecto'), estado: 'pendiente', creado: ahora(), desde: os.hostname(), entrada: nombres });
    console.log(`En la cola: ${id}. En PCJUAN alcanza con abrir Claude en top-secret y decirle "hacé la cola".`);
  },
  async tomar() {
    const p = await exigir('pendiente', 'trabado', 'en curso');
    if (p.estado === 'en curso' && p.en !== os.hostname()) throw new Error(`Lo está haciendo ${p.en} desde ${p.tomado}`);
    await getFile(clave('encargo.md'), carpeta('encargo.md'));
    await traer('entrada'); fs.mkdirSync(carpeta('salida'), { recursive: true });
    await guardar({ ...p, estado: 'en curso', tomado: ahora(), en: os.hostname(), nota: '' });
    console.log(`${carpeta()}\n\n${fs.readFileSync(carpeta('encargo.md'), 'utf8')}`);
  },
  async entregar() {
    const p = await exigir('en curso');
    if (!uno('nota')) throw new Error('Falta --nota: qué se hizo, con qué versión y cuánto tardó');
    const fuentes = op.archivos || (fs.existsSync(carpeta('salida')) ? fs.readdirSync(carpeta('salida')).map(f => carpeta('salida', f)) : []);
    const salida = revisarArchivos(fuentes);
    await deACinco(fuentes, f => putFile(f, clave('salida', path.basename(f))));
    await guardar({ ...p, estado: 'listo', terminado: ahora(), nota: uno('nota'), salida });
    console.log(`Entregado ${id}: ${salida.length} archivo(s)`);
  },
  async trabar() {
    const p = await exigir('pendiente', 'en curso');
    if (!uno('nota')) throw new Error('Falta --nota: qué falta para seguir');
    await guardar({ ...p, estado: 'trabado', nota: uno('nota') });
    console.log(`${id} quedó trabado: ${uno('nota')}`);
  },
  async bajar() {
    const p = await exigir('listo');
    const a = await traer('salida');
    if (a.length !== p.salida.length) throw new Error(`Bajé ${a.length} de ${p.salida.length} archivos`);
    await guardar({ ...p, bajado: ahora() });
    console.log(`${p.nota}\n${a.join('\n')}`);
  },
  async cerrar() {
    const p = await exigir('listo');
    if (!p.bajado) throw new Error('Primero bajá los resultados (bajar)');
    for (const o of await list(clave() + '/')) await del(o.key);
    console.log(`${id} cerrado y borrado de R2. Queda la copia local en ${carpeta()}`);
  },
};
try {
  if (!ORDENES[orden]) throw new Error(`Orden desconocida: ${orden}. Hay: ${Object.keys(ORDENES).join(', ')}`);
  if (orden !== 'listar' && !/^[a-z0-9-]+$/.test(id || '')) throw new Error('Falta el id del trabajo');
  await ORDENES[orden]();
} catch (e) { console.error('ERROR:', e.message); process.exitCode = 1; }
