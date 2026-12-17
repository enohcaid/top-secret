// Hallazgo (2026-12-16): cuando conseguís un objeto, su dibujo sale del lugar (el pozo, la mano de alguien), se queda un
// instante grande con su nombre y vuela a la mochila de la barra de arriba, que da un saltito.
// Antes solo aparecía un cartel con el nombre y, al cavar, la cámara quedaba parada encima del pozo: no se veía nada.
import { cam, mirarA } from './mundo.js';

const espera = ms => new Promise(r => setTimeout(r, ms));

// Si la cámara quedó encima (o muy cerca) de algo del suelo, retrocede un poco y lo mira, para que se vea lo que pasa ahí.
export async function alejarseDe(o, dist = 4) {
  let dx = cam.x - o.x, dz = cam.z - o.z, d = Math.hypot(dx, dz);
  if (d >= dist - .3) return mirarA(o, 300);
  if (d < .05) { dx = -Math.sin(cam.yaw); dz = -Math.cos(cam.yaw); d = 1; }   // justo encima: hacia atrás de donde mira
  const x0 = cam.x, z0 = cam.z, x1 = o.x + dx / d * dist, z1 = o.z + dz / d * dist, t0 = performance.now(), ms = 420;
  await new Promise(r => { const f = () => { const k = Math.min(1, (performance.now() - t0) / ms), e = 1 - (1 - k) ** 3; cam.x = x0 + (x1 - x0) * e; cam.z = z0 + (z1 - z0) * e; k < 1 ? requestAnimationFrame(f) : r(); }; f(); });
  await mirarA(o, 320);
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));   // que se recalcule dónde se dibuja
}

// desde: { x, y } en px de pantalla (p. ej. el pie de o.caja); sin dato, sale del centro.
export async function hallazgo(img, nombre, desde = null) {
  const esc = document.querySelector('#escena'), r = esc.getBoundingClientRect();
  const x = desde?.x ?? r.width / 2, y = desde?.y ?? r.height * .6;
  const h = document.createElement('div'); h.className = 'hallazgo';
  h.innerHTML = (img ? `<img src="${img}" alt="">` : '') + '<b></b>'; h.querySelector('b').textContent = nombre;
  Object.assign(h.style, { left: x + 'px', top: y + 'px' }); esc.appendChild(h);
  const im = h.querySelector('img'); if (im && !im.complete) await new Promise(ok => { im.onload = im.onerror = ok; setTimeout(ok, 800); });
  const sube = Math.min(150, y - 90);
  await h.animate([
    { transform: 'translate(-50%,-50%) translateY(0) scale(.25)', opacity: 0 },
    { transform: `translate(-50%,-50%) translateY(${-sube * .8}px) scale(1.15)`, opacity: 1, offset: .65 },
    { transform: `translate(-50%,-50%) translateY(${-sube}px) scale(1)`, opacity: 1 },
  ], { duration: 650, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' }).finished;
  await espera(900);
  const m = document.querySelector('#hud-mochila'), mr = m && !m.closest('[hidden]') ? m.getBoundingClientRect() : null;
  if (mr && mr.width) {
    const tx = mr.left + mr.width / 2 - r.left - x, ty = mr.top + mr.height / 2 - r.top - y;
    h.classList.add('vuela');
    await h.animate([
      { transform: `translate(-50%,-50%) translateY(${-sube}px) scale(1)`, opacity: 1 },
      { transform: `translate(-50%,-50%) translate(${tx}px,${ty}px) scale(.15)`, opacity: .4 },
    ], { duration: 520, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }).finished;
    m.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' });
  } else await h.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).finished;
  h.remove();
}
