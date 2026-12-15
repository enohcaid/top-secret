// Guardavidas (desafío de Zurdo-_CABJ12): tocá a los bañistas que piden ayuda antes de que se les acabe el aire.
import { sonar } from './verano.js';
const DPR = () => Math.min(2, devicePixelRatio); // en celulares de pantalla densa, más no se nota y cuesta batería

export function guardavidas({ meta = 12, vidas = 3, titulo = 'Guardavidas' } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito guardavidas';
    caja.innerHTML = `<div class="jueguito-tit"><b>${titulo}</b> · rescatados <span class="g-ok">0</span>/${meta} · se te escaparon <span class="g-mal">0</span>/${vidas}</div><canvas></canvas>`;
    document.querySelector('#escena').appendChild(caja);
    const cv = caja.querySelector('canvas'), c = cv.getContext('2d');
    let W, H; const medir = () => { W = cv.width = cv.clientWidth * DPR(); H = cv.height = cv.clientHeight * DPR(); }; medir(); addEventListener('resize', medir);
    const nadadores = []; let ok = 0, mal = 0, prox = 600, t0 = performance.now(), ult = t0, vivo = true;
    const horizonte = () => H * .34, orilla = () => H * .84;
    const torre = new Image(); torre.src = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-b13ff6bc13/u-torre.webp';
    function nuevo() {
      const y = horizonte() + 50 * DPR() + Math.random() * (orilla() - horizonte() - 110 * DPR());
      const esc = .7 + .9 * (y - horizonte()) / (orilla() - horizonte()); // más cerca, más grande
      const aire = Math.max(1800, 3600 - ok * 150); // cada vez aguantan menos
      nadadores.push({ x: W * (.33 + Math.random() * .62), y, esc, aire, t: 0, gorro: ['#ff6a4d', '#ffcf53', '#3ccf7a', '#ffffff'][Math.floor(Math.random() * 4)] });
    }
    cv.addEventListener('pointerdown', e => {
      const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * DPR(), y = (e.clientY - r.top) * DPR();
      for (let i = nadadores.length - 1; i >= 0; i--) { const n = nadadores[i], R = 46 * n.esc * DPR(); if (Math.hypot(x - n.x, y - n.y) < R) { nadadores.splice(i, 1); ok++; sonar(880, .12, 1320); actualizar(); return; } }
    });
    const actualizar = () => { caja.querySelector('.g-ok').textContent = ok; caja.querySelector('.g-mal').textContent = mal; if (ok >= meta || mal >= vidas) terminar(); };
    function terminar() { if (!vivo) return; vivo = false; setTimeout(() => { removeEventListener('resize', medir); caja.remove(); res({ gane: ok >= meta, ok, mal }); }, 900); }
    function cuadro(now) {
      if (!vivo && !nadadores.length) return; const dt = Math.min(50, now - ult); ult = now;
      // Mar con olas.
      const hz = horizonte(), or = orilla(), d = DPR();
      // Cielo de tarde, sol, nubes y el morro a lo lejos.
      const cielo = c.createLinearGradient(0, 0, 0, hz); cielo.addColorStop(0, '#6aa8dc'); cielo.addColorStop(1, '#ffd2a1'); c.fillStyle = cielo; c.fillRect(0, 0, W, hz);
      c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(W * .78, hz * .55, 34 * d, 0, 7); c.fill();
      c.fillStyle = '#ffffffcc'; for (let k = 0; k < 4; k++) { const x = ((k * W / 3.3 + now * .012 * d) % (W + 300 * d)) - 150 * d, y = hz * (.2 + k % 2 * .2); for (const [dx, r] of [[0, 26], [30, 34], [64, 24]]) { c.beginPath(); c.arc(x + dx * d, y, r * d, 0, 7); c.fill(); } }
      c.fillStyle = '#4d6b5a'; c.beginPath(); c.moveTo(W * .05, hz); c.quadraticCurveTo(W * .12, hz - 90 * d, W * .17, hz - 120 * d); c.quadraticCurveTo(W * .2, hz - 60 * d, W * .3, hz); c.fill();
      // Mar.
      const g = c.createLinearGradient(0, hz, 0, or); g.addColorStop(0, '#1d6f9e'); g.addColorStop(1, '#3fb6c8'); c.fillStyle = g; c.fillRect(0, hz, W, or - hz);
      c.strokeStyle = '#ffffff38'; c.lineWidth = 2 * d;
      for (let k = 0; k < 9; k++) { const y = hz + (k + 1) * (or - hz) / 10; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + Math.sin(x / 60 + now / 500 + k) * (2 + k) * d); c.stroke(); }
      // Espuma y arena; la torre del guardavidas a la izquierda.
      c.fillStyle = '#f1dcb4'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, or); for (let x = 0; x <= W; x += 20) c.lineTo(x, or + Math.sin(x / 90 + now / 700) * 6 * d); c.lineTo(W, H); c.fill();
      c.strokeStyle = '#ffffffcc'; c.lineWidth = 5 * d; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, or + Math.sin(x / 90 + now / 700) * 6 * d); c.stroke();
      if (torre.complete && torre.naturalWidth) { const asp = torre.naturalWidth / torre.naturalHeight, th = Math.min(H * .62, W * .3 / asp), tw = th * asp; c.drawImage(torre, W * .01, H * .98 - th, tw, th); }
      if (vivo) { prox -= dt; if (prox <= 0) { nuevo(); prox = Math.max(500, 1300 - ok * 60) * (.7 + Math.random() * .6); } }
      for (let i = nadadores.length - 1; i >= 0; i--) {
        const n = nadadores[i]; n.t += dt; const s = n.esc * DPR(), k = n.t / n.aire;
        if (k >= 1) { nadadores.splice(i, 1); if (vivo) { mal++; sonar(140, .25, 90); actualizar(); } continue; }
        const y = n.y + Math.sin(n.t / 180) * 5 * s;
        // Cabeza, gorro y un brazo que saluda pidiendo ayuda.
        c.fillStyle = '#e0a878'; c.beginPath(); c.arc(n.x, y, 16 * s, 0, 7); c.fill();
        c.fillStyle = n.gorro; c.beginPath(); c.arc(n.x, y - 3 * s, 16 * s, Math.PI, 0); c.fill();
        c.strokeStyle = '#e0a878'; c.lineWidth = 7 * s; c.lineCap = 'round'; const a = Math.sin(n.t / 120) * .5;
        c.beginPath(); c.moveTo(n.x + 12 * s, y + 6 * s); c.lineTo(n.x + 26 * s + Math.sin(a) * 10 * s, y - 30 * s); c.stroke();
        c.strokeStyle = '#ffffff70'; c.lineWidth = 3 * s; c.beginPath(); c.ellipse(n.x, y + 14 * s, 26 * s, 7 * s, 0, 0, 7); c.stroke();
        // Aire que le queda.
        c.strokeStyle = k > .7 ? '#ff6a4d' : '#ffcf53'; c.lineWidth = 5 * s; c.beginPath(); c.arc(n.x, y, 30 * s, -Math.PI / 2, -Math.PI / 2 + (1 - k) * Math.PI * 2); c.stroke();
      }
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);
  });
}
