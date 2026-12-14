// Jueguito / futvóley: la pelota cae; tocala para levantarla. Cuenta toques hasta que se cae.
import { sonar, cartel } from './verano.js';

export function jueguito({ titulo = 'Jueguito', meta = 10, gravedad = 1 } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito';
    caja.innerHTML = `<div class="jueguito-tit"><b>${titulo}</b> · Tocá la pelota antes de que caiga · <span>0</span> / ${meta}</div><canvas></canvas>`;
    document.querySelector('#escena').appendChild(caja);
    const cv = caja.querySelector('canvas'), c = cv.getContext('2d'), cont = caja.querySelector('span');
    let W, H; const medir = () => { const d = Math.min(2, devicePixelRatio); W = caja.clientWidth; H = caja.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); };
    medir(); addEventListener('resize', medir);
    const R = () => Math.max(26, Math.min(W, H) * .055);
    const b = { x: W / 2, y: H * .3, vx: 0, vy: 0, giro: 0 };
    let toques = 0, vivo = true, antes = performance.now(), empezo = false;
    const g = () => H * 1.5 * gravedad * (1 + toques * .035);
    const tocar = e => {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (!vivo || Math.hypot(x - b.x, y - b.y) > R() * 1.7) return;
      empezo = true; toques++; cont.textContent = toques; sonar(300 + toques * 25, .07, 500);
      b.vy = -Math.sqrt(2 * g() * H * (.45 + Math.random() * .15)); b.vx = (b.x - x) * 6 + (Math.random() - .5) * W * .15; b.giro = (b.x - x) * .02;
      if (toques === meta) cartel('¡' + meta + '!', 900, 'var(--oro)');
    };
    cv.addEventListener('pointerdown', tocar);
    const cuadro = ahora => {
      const dt = Math.min(.033, (ahora - antes) / 1000); antes = ahora;
      if (empezo) { b.vy += g() * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.giro += b.vx * dt * .01; }
      else b.y = H * .3 + Math.sin(ahora / 300) * 6;
      const r = R();
      if (b.x < r) { b.x = r; b.vx = Math.abs(b.vx) * .8; } if (b.x > W - r) { b.x = W - r; b.vx = -Math.abs(b.vx) * .8; }
      c.clearRect(0, 0, W, H);
      // Sombra en la arena.
      const k = Math.max(.2, 1 - (H * .92 - b.y) / H); c.fillStyle = `rgba(80,40,30,${.3 * k})`; c.beginPath(); c.ellipse(b.x, H * .92, r * 1.2 * k, r * .3 * k, 0, 0, 7); c.fill();
      // Pelota.
      c.save(); c.translate(b.x, b.y); c.rotate(b.giro);
      const gr = c.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#c9c9c9');
      c.fillStyle = gr; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#1d1d2a'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#1d1d2a'; for (let i = 0; i < 5; i++) { const a = i * 1.2566; c.beginPath(); c.arc(Math.cos(a) * r * .72, Math.sin(a) * r * .72, r * .13, 0, 7); c.fill(); } c.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.5708; c.lineTo(Math.cos(a) * r * .22, Math.sin(a) * r * .22); } c.fill();
      c.restore();
      if (!empezo) { c.fillStyle = '#ffcf53'; c.font = '800 18px system-ui'; c.textAlign = 'center'; c.fillText('Tocá la pelota', b.x, b.y - r - 14); }
      if (b.y > H * .92 && vivo) { vivo = false; sonar(140, .3, 60); cartel(toques >= meta ? `${toques} toques` : 'Se cayó', 1000, toques >= meta ? 'var(--oro)' : ''); setTimeout(() => { caja.remove(); removeEventListener('resize', medir); res(toques); }, 1000); return; }
      requestAnimationFrame(cuadro);
    };
    requestAnimationFrame(cuadro);
  });
}
