// Sube el ?v=N de los archivos dados en todo el sitio, en cadena: si un .js cambia de contenido al subirle
// la versión a otro, también se sube la suya donde lo importen (p. ej. plantel-datos → roster → páginas).
// Uso: node scripts/subir-version.mjs plantel-datos.js [otro.js ...]
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const archivos = execSync('git ls-files "*.html" "*.js"', { cwd: raiz, encoding: 'utf8' })
  .split('\n').filter(f => f && !f.startsWith('scripts/') && !f.startsWith('node_modules/'));

const pendientes = process.argv.slice(2).map(f => path.basename(f));
if (!pendientes.length) { console.error('Uso: node scripts/subir-version.mjs <archivo.js> [...]'); process.exit(1); }
const hechos = new Set();
const tocados = new Set();

while (pendientes.length) {
  const nombre = pendientes.shift();
  if (hechos.has(nombre)) continue;
  hechos.add(nombre);
  const re = new RegExp(`(${nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\?v=)(\\d+)`, 'g');
  for (const f of archivos) {
    const ruta = path.join(raiz, f);
    const c = fs.readFileSync(ruta, 'utf8');
    if (!re.test(c)) continue;
    re.lastIndex = 0;
    const n = c.replace(re, (_, pre, v) => pre + (Number(v) + 1));
    fs.writeFileSync(ruta, n);
    tocados.add(f);
    console.log(`${nombre} en ${f}`);
    if (f.endsWith('.js')) pendientes.push(path.basename(f));
  }
}
console.log(`\n${tocados.size} archivos tocados.`);
