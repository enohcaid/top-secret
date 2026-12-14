// Penales (playa) y tiros libres con barrera (predio): 5 tiros.
// Primer toque: elegís dónde. Segundo toque: parás la barra de fuerza (dorado = perfecto, rojo = por arriba, abajo = flojo).
// El arquero recuerda hacia dónde pateaste y adivina más a medida que pasan los días.
const memoria = [];
import { limpiar, poner, crear, sprite, cartel, chispas, sonar } from './verano.js';
const espera = ms => new Promise(r => setTimeout(r, ms));

export const ultimaSerie = { goles: 0 }; // goles de la última serie (para los desbloqueos)
export async function tiro({ modo, jugador, fondo, arquero, barrera, meta = 3, dia = 1 }) {
  limpiar(fondo);
  const libre = modo === 'libre';
  // Arco en % del escenario (centro del fondo).
  const A = { x0: 33, x1: 67, y0: libre ? 36 : 40, y1: libre ? 62 : 66 };
  const arco = poner(crear('div'), A.x0, A.y0, { width: A.x1 - A.x0 + '%', height: A.y1 - A.y0 + '%', border: '.6vh solid #fff8e0', borderBottom: 'none', borderRadius: '4px 4px 0 0', boxShadow: '0 0 0 2px #1d1d2a55, inset 0 0 0 2000px #ffffff0d', backgroundImage: 'linear-gradient(#ffffff22 1px,transparent 1px),linear-gradient(90deg,#ffffff22 1px,transparent 1px)', backgroundSize: '2.2vh 2.2vh' });
  const arq = sprite([arquero + '-1.webp', arquero + '-2.webp', arquero + '-3.webp'], 50, A.y1 + 1, (A.y1 - A.y0) * .92, { ritmo: 99999 });
  arq.cuadro(0); arq.animate([{ transform: 'translate(-50%,-100%) translateX(-6%)' }, { transform: 'translate(-50%,-100%) translateX(6%)' }], { duration: 1400, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
  let bar = null; const B = { x0: 41, x1: 59, alto: 15 };
  if (libre) { bar = sprite([barrera + '-1.webp', barrera + '-2.webp', barrera + '-3.webp'], 50, A.y1 + 10, B.alto, { ritmo: 99999 }); bar.cuadro(0); }
  const yo = sprite(jugador[libre ? 'libre' : 'penal'], libre ? 24 : 25, 103, libre ? 44 : 46, { ritmo: 99999 }); yo.cuadro(0);
  const pelota = poner(crear('div', 'pelota'), libre ? 34 : 35, libre ? 92 : 93);
  const mira = poner(crear('div', 'mira'), -20, -20);
  const marcador = poner(crear('div', 'etiqueta'), 50, 12, { fontSize: '16px', transform: 'translate(-50%,0)' });
  let goles = 0, tiros = 0, ocupado = false; const marcas = []; ultimaSerie.goles = 0;
  const pintar = () => { marcador.textContent = `${libre ? 'Tiros libres' : 'Penales'} · ${goles} goles · ${marcas.join(' ')}${' ○'.repeat(5 - tiros)}`; };
  pintar(); cartel('Apuntá y después pará la barra', 2000);
  const barra = poner(crear('div', 'barra'), 88, 60); barra.hidden = true; const aguja = crear('i'); barra.appendChild(aguja);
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
      setTimeout(() => { arq.getAnimations().forEach(a => a.cancel()); arq.cuadro(lado < 0 ? 1 : 2); arq.animate([{ transform: 'translate(-50%,-100%)' }, { transform: `translate(${lado < 0 ? -105 : 5}%,-100%)` }], { duration: 380, fill: 'forwards', easing: 'cubic-bezier(.2,.8,.3,1)' }); }, 140);
      if (bar) { bar.cuadro(1); bar.animate([{ transform: 'translate(-50%,-100%)' }, { transform: 'translate(-50%,-112%)' }, { transform: 'translate(-50%,-100%)' }], 500); }
      // Vuelo de la pelota (curva + se achica).
      const x0 = parseFloat(pelota.style.left), y0 = parseFloat(pelota.style.top);
      const curva = libre ? (x < 50 ? -6 : 6) : 0;
      await pelota.animate([{ left: x0 + '%', top: y0 + '%', transform: 'translate(-50%,-50%) scale(1)' }, { left: (x0 + x) / 2 + curva + '%', top: Math.min(y0, y) - 8 + '%', transform: 'translate(-50%,-50%) scale(.75)', offset: .5 }, { left: x + '%', top: y + '%', transform: 'translate(-50%,-50%) scale(.5)' }], { duration: 620, easing: 'ease-out', fill: 'forwards' }).finished;
      const adentro = x > A.x0 + 1 && x < A.x1 - 1 && y > A.y0 + 1;
      const palo = !adentro && x > A.x0 - 1.5 && x < A.x1 + 1.5 && y > A.y0 - 1.5;
      const enBarrera = libre && x > B.x0 && x < B.x1 && y > A.y1 + 10 - B.alto - 6;
      // Si adivina el lado, ataja todo salvo el ángulo de arriba; si no, solo lo que va al medio.
      const angulo = Math.abs(x - 50) > 12 && y < A.y0 + 7;
      const alcanza = flojo ? 22 : perfecto ? 14 : 17, centro = flojo ? 9 : 4;
      const atajada = adentro && !(angulo && !flojo) && (Math.sign(x - 50) === lado ? Math.abs(x - 50) < alcanza : Math.abs(x - 50) < centro);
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
      if (tiros === 5) { barra.remove(); capa.removeEventListener('click', patear); capa.removeEventListener('pointermove', mover); const ok = goles >= meta; cartel(ok ? `${goles} de 5` : `${goles} de 5 · faltaron ${meta - goles}`, 1500, ok ? 'var(--oro)' : ''); await espera(1500); ultimaSerie.goles = goles; res(ok); }
    };
    capa.addEventListener('click', patear);
  });
}
