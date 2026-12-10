// Busca canales por nombre "limpio": sin emojis, símbolos ni guiones, y con las letras "negrita" de Unicode normalizadas.
// Así "📢resultados", "resultados" y "📘𝗥𝗘𝗚𝗟𝗔𝗦" se encuentran como resultados / reglas.
export const limpio = s => String(s || '').normalize('NFKC').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '');
export const buscarCanal = (canales, nombre) => canales.find(c => c.type !== 4 && limpio(c.name) === limpio(nombre));
