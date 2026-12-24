// Travesaño (predio): la mira sube y baja por el arco; tocá cuando pase por el travesaño para pegarle justo ahí.
// Cada travesaño seguido suma y la mira va más rápido (y la franja buena se achica). El primero que errás termina la serie.
// Devuelve la cantidad de travesaños seguidos.
import { sonar, cartel, estado } from './verano.js';
import { dibujarPelota } from './pelota.js';
import { otraVez } from './reintento.js';

const FONDO = Object.assign(new Image(), { src: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/predio-noche.webp' });

export function travesano({ titulo = 'Travesaño', meta = 3, record = null } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito travesano';
    caja.innerHTML = `<div class="jueguito-tit"><b>${titulo}</b> · Tocá cuando la mira pase por el travesaño · seguidos <span class="t-ok">0</span></div><canvas></canvas>`;
    document.querySelector('#escena').appendChild(caja);
    const cv = caja.querySelector('canvas'), c = cv.getContext('2d'), ok = caja.querySelector('.t-ok');
    let W, H; const medir = () => { const d = Math.min(2, devicePixelRatio); W = caja.clientWidth; H = caja.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); };
    medir(); addEventListener('resize', medir);
    const yo = estado.jugador?.libre?.[0] ? Object.assign(new Image(), { src: estado.jugador.libre[0] }) : null;
    // Arco en fracciones de la pantalla; la mira se mueve en y entre el piso (0) y arriba del travesaño (1.25).
    const A = () => ({ x0: W * .32, x1: W * .68, y0: H * .3, y1: H * .62 });
    let seguidos = 0, fase = 'apuntar', u = .2, dir = 1, x = .5, tiro = null, vivo = true, antes = performance.now(), t = 0, aviso = 'Tocá en cualquier lado';
    const vel = () => .9 + seguidos * .16, banda = () => Math.max(.035, .09 - seguidos * .006); // en "alturas de arco"
    const nuevaX = () => { x = .12 + Math.random() * .76; };
    nuevaX();
    const patear = () => {
      if (!vivo || fase !== 'apuntar') return;
      const d = Math.abs(u - 1); fase = 'vuela'; aviso = '';
      tiro = { u, x, k: 0, bien: d <= banda(), arriba: u > 1 };
      sonar(300, .06, 200);
    };
    cv.addEventListener('pointerdown', patear);
    const kd = e => { if ([' ', 'enter'].includes(e.key.toLowerCase())) { e.preventDefault(); patear(); } };
    addEventListener('keydown', kd);
    if (location.search.includes('prueba')) window.__tr = { get u() { return u; }, get fase() { return fase; }, banda, patear };
    const terminar = () => {
      vivo = false; cartel(seguidos ? `${seguidos} travesaño${seguidos > 1 ? 's' : ''} seguido${seguidos > 1 ? 's' : ''}` : 'Ni uno', 1300, seguidos ? 'var(--oro)' : '');
      setTimeout(async () => { removeEventListener('resize', medir); removeEventListener('keydown', kd); const otra = await otraVez({ gano: seguidos >= meta, siempre: !isFinite(meta), titulo: `${seguidos} travesaño${seguidos === 1 ? '' : 's'} seguido${seguidos === 1 ? '' : 's'}`, detalle: isFinite(meta) ? `Hay que pegarle ${meta} seguidos.` : '', record, n: seguidos }); caja.remove(); res(otra ? travesano({ titulo, meta, record }) : seguidos); }, 1400);
    };
    const cuadro = ahora => {
      const dt = Math.min(.033, (ahora - antes) / 1000); antes = ahora; t += dt;
      const a = A(), alto = a.y1 - a.y0, py = uu => a.y1 - uu * alto, px = xx => a.x0 + xx * (a.x1 - a.x0);
      if (fase === 'apuntar') { u += dir * vel() * dt; if (u > 1.25) { u = 1.25; dir = -1; } if (u < .05) { u = .05; dir = 1; } }
      // Fondo del predio (cubre la pantalla).
      if (FONDO.naturalWidth) { const k = Math.max(W / FONDO.naturalWidth, H / FONDO.naturalHeight), fw = FONDO.naturalWidth * k, fh = FONDO.naturalHeight * k; c.drawImage(FONDO, (W - fw) / 2, (H - fh) / 2, fw, fh); }
      else { c.fillStyle = '#0d1a30'; c.fillRect(0, 0, W, H); }
      // Arco: palos, travesaño y la red.
      c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(a.x0, a.y0, a.x1 - a.x0, alto);
      c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 1;
      for (let gx = a.x0; gx < a.x1; gx += 14) { c.beginPath(); c.moveTo(gx, a.y0); c.lineTo(gx, a.y1); c.stroke(); }
      for (let gy = a.y0; gy < a.y1; gy += 14) { c.beginPath(); c.moveTo(a.x0, gy); c.lineTo(a.x1, gy); c.stroke(); }
      const temblor = tiro?.pego && tiro.k < 1.6 ? Math.sin(t * 80) * 3 * (1.6 - tiro.k) : 0;
      c.strokeStyle = '#fff8e0'; c.lineWidth = Math.max(6, W * .007); c.lineCap = 'round';
      c.beginPath(); c.moveTo(a.x0, a.y1); c.lineTo(a.x0, a.y0 + temblor); c.lineTo(a.x1, a.y0 + temblor); c.lineTo(a.x1, a.y1); c.stroke();
      // Franja buena sobre el travesaño.
      if (fase === 'apuntar') { const b = banda() * alto; c.fillStyle = 'rgba(255,207,83,.22)'; c.fillRect(a.x0 - 10, a.y0 - b, a.x1 - a.x0 + 20, b * 2); }
      // Mira.
      if (fase === 'apuntar') {
        const mx = px(x), my = py(u), r = Math.max(12, W * .016);
        c.strokeStyle = Math.abs(u - 1) <= banda() ? '#ffcf53' : '#ffffff'; c.lineWidth = 3;
        c.beginPath(); c.arc(mx, my, r, 0, 7); c.moveTo(mx - r * 1.6, my); c.lineTo(mx + r * 1.6, my); c.moveTo(mx, my - r * 1.6); c.lineTo(mx, my + r * 1.6); c.stroke();
      }
      // El que patea, abajo a la izquierda, y la pelota.
      if (yo?.naturalWidth) { const h = H * .42, w = h * yo.naturalWidth / yo.naturalHeight; c.drawImage(yo, W * .2 - w / 2, H * 1.02 - h, w, h); }
      const bx0 = W * .5, by0 = H * .92;
      if (tiro) {
        tiro.k += dt * 2.4;
        const destX = px(tiro.x), destY = py(tiro.bien ? 1 : tiro.u);
        let bx, by, r;
        if (tiro.k <= 1) { const k = tiro.k; bx = bx0 + (destX - bx0) * k; by = by0 + (destY - by0) * k - Math.sin(k * Math.PI) * H * .08; r = H * (.035 - .02 * k); }
        else if (tiro.bien) { // rebota en el travesaño y vuelve
          if (!tiro.pego) { tiro.pego = true; sonar(1320, .25, 660); seguidos++; ok.textContent = seguidos; cartel(['¡Travesaño!', '¡Clang!', '¡Otra vez!', '¡Justo!'][Math.min(3, seguidos - 1)], 700, 'var(--oro)'); }
          const k = Math.min(1, tiro.k - 1); bx = destX + (bx0 - destX) * k; by = destY + (by0 - destY) * k - Math.sin(k * Math.PI) * H * .12; r = H * (.015 + .02 * k);
          if (tiro.k >= 2) { tiro = null; fase = 'apuntar'; u = .1; dir = 1; nuevaX(); }
        } else { // no le pegó: por arriba o adentro
          if (!tiro.marco) { tiro.marco = true; sonar(150, .25, 90); cartel(tiro.arriba ? 'Por arriba' : 'Adentro… pero era al travesaño', 1000); setTimeout(terminar, 500); }
          bx = destX; by = destY; r = H * .015;
        }
        if (tiro) dibujarPelota(c, bx, by, Math.max(5, r), t * 12);
      } else if (vivo) dibujarPelota(c, bx0, by0, H * .035, 0);
      if (aviso) { c.fillStyle = '#ffcf53'; c.font = '800 18px system-ui'; c.textAlign = 'center'; c.shadowColor = '#000'; c.shadowBlur = 6; c.fillText(aviso, W / 2, H * .97); c.shadowBlur = 0; }
      if (caja.isConnected) requestAnimationFrame(cuadro);
    };
    requestAnimationFrame(cuadro);
  });
}
