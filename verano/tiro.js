// Penales (playa) y tiros libres con barrera (predio): 5 tiros.
// Primer toque: elegís dónde. Segundo toque: parás la barra de fuerza (dorado = perfecto, rojo = por arriba, abajo = flojo).
// El arquero recuerda hacia dónde pateaste y adivina más a medida que pasan los días.
const memoria = [];
import { limpiar, poner, crear, sprite, cartel, chispas, sonar, visible, vertical } from './verano.js';
const espera = ms => new Promise(r => setTimeout(r, ms));
import { otraVez } from './reintento.js';

// 2026-12-16: "atajó" sale del dibujo del arquero, no de una cuenta aparte. Antes se decidía por la distancia al centro
// y daba al revés de lo que se veía (pelota en los guantes = gol; por debajo del cuerpo estirado = atajada), peor en el
// celular, donde el arco es más angosto. Ahora se mira si la pelota toca píxeles con cuerpo del cuadro que se ve.
const mascaras = {};
function mascara(src) {
  if (mascaras[src]) return mascaras[src];
  const m = mascaras[src] = { listo: false }, im = new Image();
  im.crossOrigin = 'anonymous';
  im.onload = () => {
    try {
      const c = document.createElement('canvas'), w = c.width = 160, h = c.height = Math.max(1, Math.round(160 * im.naturalHeight / im.naturalWidth));
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, w, h);
      Object.assign(m, { w, h, a: g.getImageData(0, 0, w, h).data, listo: true });
    } catch { /* sin máscara: se usa la caja */ }
  };
  im.src = src; return m;
}
function toca(el, src, cx, cy, radio) {
  const r = el.querySelector('img').getBoundingClientRect(), m = mascaras[src];
  if (!r.width) return false;
  if (!m?.listo) return cx > r.left + r.width * .2 && cx < r.right - r.width * .2 && cy > r.top + r.height * .1 && cy < r.bottom - r.height * .1;
  for (let dy = -1; dy <= 1; dy += .25) for (let dx = -1; dx <= 1; dx += .25) {
    if (dx * dx + dy * dy > 1) continue;
    const px = Math.floor((cx + dx * radio - r.left) / r.width * m.w), py = Math.floor((cy + dy * radio - r.top) / r.height * m.h);
    if (px >= 0 && py >= 0 && px < m.w && py < m.h && m.a[(py * m.w + px) * 4 + 3] > 120) return true;
  }
  return false;
}

export const ultimaSerie = { goles: 0 }; // goles de la última serie (para los desbloqueos)
export async function tiro({ modo, jugador, fondo, arquero, barrera, meta = 3, dia = 1 }) {
  limpiar(fondo);
  const hud = document.querySelector('#hud'); hud.style.visibility = 'hidden'; // la pantalla entera para patear
  const libre = modo === 'libre';
  // Arco en % del escenario (centro del fondo). En un celular parado se ve solo la franja del medio: todo se acomoda adentro.
  const v = visible(), par = vertical(), media = par ? v.ancho * .42 : 17;
  const A = { x0: 50 - media, x1: 50 + media, y0: libre ? 36 : 40, y1: libre ? 62 : 66 };
  const abajo = Math.min(103, v.y1 + 3), k = par ? .62 : 1; // pie de la pantalla y escala del pateador
  const P = par ? { x: 50 - v.ancho * .3, bx: 50 - v.ancho * .1, barra: 50 + v.ancho * .4 } : { x: libre ? 24 : 25, bx: libre ? 34 : 35, barra: 88 };
  const arco = poner(crear('div'), A.x0, A.y0, { width: A.x1 - A.x0 + '%', height: A.y1 - A.y0 + '%', border: '.6vh solid #fff8e0', borderBottom: 'none', borderRadius: '4px 4px 0 0', boxShadow: '0 0 0 2px #1d1d2a55, inset 0 0 0 2000px #ffffff0d', backgroundImage: 'linear-gradient(#ffffff22 1px,transparent 1px),linear-gradient(90deg,#ffffff22 1px,transparent 1px)', backgroundSize: '2.2vh 2.2vh' });
  const arq = sprite([arquero + '-1.webp', arquero + '-2.webp', arquero + '-3.webp'], 50, A.y1 + 1, (A.y1 - A.y0) * .92, { ritmo: 99999 });
  const cuadrosArq = [arquero + '-1.webp', arquero + '-2.webp', arquero + '-3.webp']; cuadrosArq.forEach(mascara);
  arq.cuadro(0); arq.animate([{ transform: 'translate(-50%,-100%) translateX(-6%)' }, { transform: 'translate(-50%,-100%) translateX(6%)' }], { duration: 1400, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
  // Barrera: está más cerca del que patea que el arco, así que se ve casi tan alta como el arco (antes era 15% de la
  // pantalla y parecía de juguete). El ancho de choque sale del tamaño real de la imagen ya dibujada.
  // 2026-12-16: más grande todavía (1,3 veces el arco) y apoyada más abajo, más cerca del que patea; el borde de arriba queda
  // a ~40% de la altura del arco, así que se puede pasar por arriba igual que antes.
  let bar = null; const B = { x0: 50 - 12, x1: 50 + 12, alto: (A.y1 - A.y0) * 1.3, pie: A.y1 + 20 };
  if (libre) {
    bar = sprite([barrera + '-1.webp', barrera + '-2.webp', barrera + '-3.webp'], 50, B.pie, B.alto, { ritmo: 99999 }); bar.cuadro(0);
    const medir = () => { const r = bar.getBoundingClientRect(), c = bar.parentElement.getBoundingClientRect(); if (!r.width) return; const m = r.width / c.width * 100 * .42; B.x0 = 50 - m; B.x1 = 50 + m; };
    const im = bar.querySelector('img'); if (im.complete) medir(); else im.addEventListener('load', medir, { once: true });
  }
  const yo = sprite(jugador[libre ? 'libre' : 'penal'], P.x, abajo, (libre ? 44 : 46) * k, { ritmo: 99999 }); yo.cuadro(0);
  const pelota = poner(crear('div', 'pelota'), P.bx, abajo - (libre ? 11 : 10) * k);
  const mira = poner(crear('div', 'mira'), -20, -20);
  const marcador = poner(crear('div', 'etiqueta'), 50, Math.max(12, v.y0 + (par ? 14 : 4)), { fontSize: '16px', transform: 'translate(-50%,0)' });
  let goles = 0, tiros = 0, ocupado = false; const marcas = []; ultimaSerie.goles = 0;
  const pintar = () => { marcador.textContent = `${libre ? 'Tiros libres' : 'Penales'} · ${goles} goles · ${marcas.join(' ')}${' ○'.repeat(5 - tiros)}`; };
  pintar(); cartel('Apuntá y después pará la barra', 2000);
  const barra = poner(crear('div', 'barra'), P.barra, 60); barra.hidden = true; const aguja = crear('i'); barra.appendChild(aguja);
  let apunto = null, fuerza = 0, t0 = 0, raf = 0;
  const vel = 1.25 + dia * .15; // la barra se acelera con los días
  const mover_barra = ahora => { fuerza = (Math.sin((ahora - t0) / 1000 * vel * Math.PI - Math.PI / 2) + 1) / 2; aguja.style.bottom = fuerza * 100 + '%'; raf = requestAnimationFrame(mover_barra); };
  const capa = document.querySelector('#capa');
  const pos = e => { const r = capa.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
  const mover = e => { if (apunto) return; const [x, y] = pos(e); Object.assign(mira.style, { left: x + '%', top: y + '%' }); };
  capa.addEventListener('pointermove', mover);

  return new Promise(res => {
    const patear = async e => {
      if (ocupado || tiros >= 5) return;
      if (!apunto) { const [ax, ay] = pos(e); if (ay > A.y1 + 4 || ay < A.y0 - 10) return; apunto = [ax, ay]; Object.assign(mira.style, { left: ax + '%', top: ay + '%', borderColor: 'var(--oro)' }); barra.hidden = false; t0 = performance.now(); raf = requestAnimationFrame(mover_barra); sonar(500, .05); return; }
      cancelAnimationFrame(raf); const f = fuerza; let [x, y] = apunto; apunto = null; mira.style.borderColor = '';
      setTimeout(() => { barra.hidden = true; }, 500);
      ocupado = true; tiros++;
      const perfecto = f >= .68 && f <= .82, flojo = f < .5, alto = f > .9;
      // Carrera y remate (cuadros 2 y 3).
      yo.cuadro(1); sonar(160, .08); await espera(260); yo.cuadro(2); sonar(120, .12, 60);
      // Error según la fuerza: perfecto casi no se desvía; cerca del palo, más riesgo; muy fuerte, se va por arriba.
      const error = perfecto ? .4 : flojo ? 1.2 : alto ? 2.2 : 1;
      x += (Math.random() - .5) * (2 + Math.max(0, Math.abs(x - 50) - 12) * .4) * error;
      y += (Math.random() - .5) * 2 * error - (alto ? (f - .9) * 140 : 0);
      // El arquero: adivina más si repetís el lado y con los días.
      const ladoTiro = Math.sign(x - 50) || 1, mismos = memoria.slice(-3).filter(l => l === ladoTiro).length;
      const pAdivina = Math.min(.85, .3 + dia * .07 + mismos * .12); memoria.push(ladoTiro);
      const lado = Math.random() < pAdivina ? ladoTiro : -ladoTiro;
      // La estirada llega hasta el palo y no más: en el celular el arco es angosto y antes el arquero se salía entero del arco.
      setTimeout(() => {
        arq.getAnimations().forEach(a => a.cancel()); arq.cuadro(lado < 0 ? 1 : 2);
        const m = mascaras[cuadrosArq[lado < 0 ? 1 : 2]], ra = arq.getBoundingClientRect();
        const w = m?.listo ? ra.height * m.w / m.h : ra.width, d = Math.min(w * 1.05, arco.getBoundingClientRect().width / 2 + w * .05);
        arq.animate([{ transform: 'translate(-50%,-100%)' }, { transform: `translate(${lado < 0 ? -d : d - w}px,-100%)` }], { duration: 380, fill: 'forwards', easing: 'cubic-bezier(.2,.8,.3,1)' });
      }, 140);
      if (bar) { bar.cuadro(1); bar.animate([{ transform: 'translate(-50%,-100%)' }, { transform: 'translate(-50%,-112%)' }, { transform: 'translate(-50%,-100%)' }], 500); }
      // Vuelo de la pelota (curva + se achica).
      const x0 = parseFloat(pelota.style.left), y0 = parseFloat(pelota.style.top);
      const curva = libre ? (x < 50 ? -6 : 6) : 0;
      await pelota.animate([{ left: x0 + '%', top: y0 + '%', transform: 'translate(-50%,-50%) scale(1) rotate(0deg)' }, { left: (x0 + x) / 2 + curva + '%', top: Math.min(y0, y) - 8 + '%', transform: 'translate(-50%,-50%) scale(.75) rotate(400deg)', offset: .5 }, { left: x + '%', top: y + '%', transform: 'translate(-50%,-50%) scale(.5) rotate(760deg)' }], { duration: 620, easing: 'ease-out', fill: 'forwards' }).finished;
      const adentro = x > A.x0 + 1 && x < A.x1 - 1 && y > A.y0 + 1;
      const palo = !adentro && x > A.x0 - 1.5 && x < A.x1 + 1.5 && y > A.y0 - 1.5;
      const enBarrera = libre && x > B.x0 && x < B.x1 && y > B.pie - B.alto - 4;
      // Atajada = la pelota toca al arquero tal como está dibujado al final de la estirada. Flojo: llega más (radio mayor);
      // perfecto: más difícil de tocar.
      const rp = pelota.getBoundingClientRect(), radio = rp.width / 2 * (flojo ? 1.8 : perfecto ? .6 : 1);
      const atajada = adentro && toca(arq, cuadrosArq[lado < 0 ? 1 : 2], rp.left + rp.width / 2, rp.top + rp.height / 2, radio);
      let txt, gol = false;
      if (enBarrera) { txt = '¡Pegó en la barrera!'; bar.cuadro(2); }
      else if (atajada) txt = flojo ? '¡Atajó! Muy flojo' : '¡Atajó!';
      else if (alto && !adentro && y < A.y0) txt = '¡Por arriba!';
      else if (palo) txt = '¡Al palo!';
      else if (adentro) { txt = '¡GOOOL!'; gol = true; goles++; chispas(x, y, 26); sonar(392, .5, 784, .1); }
      else txt = '¡Afuera!';
      if (!gol) sonar(150, .25, 70);
      marcas.push(gol ? '●' : '×'); pintar(); cartel(txt, 1100, gol ? 'var(--oro)' : '');
      await espera(1200);
      // Reacomodar.
      pelota.getAnimations().forEach(a => a.cancel()); arq.getAnimations().forEach(a => a.cancel()); arq.cuadro(0); yo.cuadro(0); if (bar) bar.cuadro(0);
      arq.animate([{ transform: 'translate(-50%,-100%) translateX(-6%)' }, { transform: 'translate(-50%,-100%) translateX(6%)' }], { duration: 1400, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      ocupado = false;
      if (tiros === 5) { barra.remove(); capa.removeEventListener('click', patear); capa.removeEventListener('pointermove', mover); const ok = goles >= meta; cartel(ok ? `${goles} de 5` : `${goles} de 5 · faltaron ${meta - goles}`, 1500, ok ? 'var(--oro)' : ''); await espera(1500); ultimaSerie.goles = goles; if (await otraVez({ gano: ok, titulo: `${goles} de 5`, detalle: `Necesitás ${meta}.` })) return res(await tiro({ modo, jugador, fondo, arquero, barrera, meta, dia })); hud.style.visibility = ''; res(ok); }
    };
    capa.addEventListener('click', patear);
  });
}
