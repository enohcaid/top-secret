// Mochila gráfica (2026-12-16). Antes era un diálogo con todo en texto; ahora:
// - objetos: tarjetas con su dibujo; al tocar una aparece su frase corta (una sola, no la lista entera);
// - colección: seis contadores con ícono y barra (figuritas, brillantes, leyendas, cartas, rivales, secretos);
//   los que tienen álbum lo abren.
import { estado } from './verano.js';
import { JUGADORES, OBJETOS } from './datos.js';
import { LEYENDAS, RIVALES } from './rivales.js';
import { TOTAL as TOTAL_SECRETOS } from './secretos.js';
import { cam } from './mundo.js';

// Dibujo de cada objeto (los de la playa vienen en OBJETOS; el resto, acá).
const IMG = {
  'pelota-firmada': 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-70128c0615/v-pelota-firmada.webp', 'camiseta-cywu': 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-70128c0615/objeto-camiseta.webp', 'guante-coco': 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-70128c0615/objeto-guante-coco.webp',
  cargador: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-70128c0615/objeto-cargador.webp', botin: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-70128c0615/objeto-botin.webp', 'pelota-10': 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-70128c0615/objeto-pelota-10.webp', yerba: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-70128c0615/objeto-yerba.webp',
};
const imgDe = o => OBJETOS.find(x => x.id === o.id)?.img || IMG[o.id] || '';
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONOS = {
  figuritas: svg('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17c1-2 2.3-3 4-3s3 1 4 3"/>'),
  brillos: svg('<path d="M12 3l2.2 5.6L20 9.5l-4.4 3.8L17 19l-5-3-5 3 1.4-5.7L4 9.5l5.8-.9z"/>'),
  leyendas: svg('<path d="M4 17l1.5-9 4.5 4 2-6 2 6 4.5-4L20 17z"/><path d="M4 20h16"/>'),
  cartas: svg('<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M4 7l8 6 8-6"/>'),
  rivales: svg('<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/>'),
  secretos: svg('<circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21M17 12v3M20 12v2"/>'),
};
const VACIA = svg('<path d="M9 7V5.5a3 3 0 0 1 6 0V7"/><rect x="4.5" y="7" width="15" height="14" rx="4"/><path d="M8.5 13.5h7v3.5h-7z"/>');

export function abrirMochila({ alAlbum } = {}) {
  const ms = estado.mision || {}, n = k => (ms[k] || []).length;
  const col = [
    ['figuritas', 'Figuritas', n('figuritas'), JUGADORES.length, true],
    ['brillos', 'Brillantes', n('brillos'), JUGADORES.length, true],
    ['leyendas', 'Leyendas', n('figusLeyenda'), Object.keys(LEYENDAS).length, true],
    ['cartas', 'Cartas', n('cartas'), Object.keys(LEYENDAS).length, true],
    ['rivales', 'Rivales', n('rivales'), RIVALES.length, true],
    ['secretos', 'Secretos', n('secretos'), TOTAL_SECRETOS, false],
  ];
  const esc = x => String(x).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const objs = estado.mochila;
  const p = document.createElement('div'); p.className = 'mochila'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Mochila');
  p.innerHTML = '<div class="mo-caja"><h2>Mochila</h2>'
    + (objs.length
      ? '<div class="mo-objetos">' + objs.map((o, i) => `<button type="button" class="mo-obj" data-i="${i}">${imgDe(o) ? `<img src="${imgDe(o)}" alt="">` : VACIA}<span>${esc(o.nombre)}</span></button>`).join('') + '</div><p class="mo-nota" aria-live="polite"></p>'
      : `<div class="mo-vacia">${VACIA}<p>Vacía por ahora. Las lomitas de arena que brillan esconden cosas.</p></div>`)
    + '<h3>Colección</h3><div class="mo-col">'
    + col.map(([k, nom, v, tot, alb]) => `<${alb ? 'button type="button"' : 'div'} class="mo-c${v >= tot ? ' completo' : ''}"${alb ? ' data-album' : ''} aria-label="${nom}: ${v} de ${tot}">${ICONOS[k]}<b>${v}<small>/${tot}</small></b><span>${nom}</span><i style="--p:${Math.round(v / Math.max(1, tot) * 100)}%"></i></${alb ? 'button' : 'div'}>`).join('')
    + '</div><div class="mo-pie"><button type="button" class="principal mo-album">Ver álbum</button><button type="button" class="mo-cerrar">Cerrar</button></div></div>';
  document.querySelector('#escena').appendChild(p);
  const pausaAntes = cam.pausa; cam.pausa = true;
  const nota = p.querySelector('.mo-nota');
  return new Promise(res => {
    const cerrar = (album = false) => { p.remove(); cam.pausa = pausaAntes; res(); if (album) alAlbum?.(); };
    p.addEventListener('click', e => {
      if (e.target === p) return cerrar();
      const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('mo-cerrar')) return cerrar();
      if (b.classList.contains('mo-album') || b.hasAttribute('data-album')) return cerrar(true);
      if (b.classList.contains('mo-obj')) {
        const o = objs[+b.dataset.i]; p.querySelectorAll('.mo-obj').forEach(x => x.classList.toggle('elegido', x === b));
        nota.textContent = o.texto;
      }
    });
    p.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
    (p.querySelector('.mo-obj') || p.querySelector('.mo-cerrar')).focus({ preventScroll: true });
  });
}
