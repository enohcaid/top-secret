// Guardavidas (desafío de Zurdo-_CABJ12): tocá a los bañistas que piden ayuda antes de que se les acabe el aire.
import { sonar } from './verano.js';
import { otraVez } from './reintento.js';
const DPR = () => Math.min(2, devicePixelRatio); // en celulares de pantalla densa, más no se nota y cuesta batería

export function guardavidas({ meta = 12, vidas = 3, titulo = 'Guardavidas', record = null } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito guardavidas';
    caja.innerHTML = `<div class="jueguito-tit"><b>${titulo}</b> · rescatados <span class="g-ok">0</span>${isFinite(meta) ? '/' + meta : ''} · se te escaparon <span class="g-mal">0</span>/${vidas}</div><canvas></canvas>`;
    document.querySelector('#escena').appendChild(caja);
    const cv = caja.querySelector('canvas'), c = cv.getContext('2d');
    let W, H; const medir = () => { W = cv.width = cv.clientWidth * DPR(); H = cv.height = cv.clientHeight * DPR(); }; medir(); addEventListener('resize', medir);
    const nadadores = []; let ok = 0, mal = 0, prox = 600, t0 = performance.now(), ult = t0, vivo = true;
    const horizonte = () => H * .34, orilla = () => H * .84;
    const cargar = n => Object.assign(new Image(), { src: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3921bfda20/${n}.webp` });
    const torre = cargar('u-torre'), fondo = cargar('fondo-mar'), BAN = [cargar('m-banista-1'), cargar('m-banista-2')], SALVO = cargar('m-banista-rescatado');
    const salvados = []; // los rescatados se quedan un ratito en el salvavidas, sonriendo
    function nuevo() {
      const y = horizonte() + 50 * DPR() + Math.random() * (orilla() - horizonte() - 110 * DPR());
      const esc = .7 + .9 * (y - horizonte()) / (orilla() - horizonte()); // más cerca, más grande
      const aire = Math.max(1800, 3600 - ok * 150); // cada vez aguantan menos
      nadadores.push({ x: W * (.33 + Math.random() * .62), y, esc, aire, t: 0, im: BAN[Math.random() * 2 | 0], lado: Math.random() < .5 ? 1 : -1 });
    }
    cv.addEventListener('pointerdown', e => {
      const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * DPR(), y = (e.clientY - r.top) * DPR();
      for (let i = nadadores.length - 1; i >= 0; i--) { const n = nadadores[i], R = 46 * n.esc * DPR(); if (Math.hypot(x - n.x, y - n.y) < R) { nadadores.splice(i, 1); salvados.push({ x: n.x, y: n.y, esc: n.esc, t: 0 }); ok++; sonar(880, .12, 1320); actualizar(); return; } }
    });
    if (location.search.includes('prueba')) window.__gv = { nadadores, cv, DPR };
    const actualizar = () => { caja.querySelector('.g-ok').textContent = ok; caja.querySelector('.g-mal').textContent = mal; if (ok >= meta || mal >= vidas) terminar(); };
    function terminar() { if (!vivo) return; vivo = false; setTimeout(async () => { removeEventListener('resize', medir); const gane = ok >= meta; const otra = await otraVez({ gano: gane, siempre: !isFinite(meta), titulo: `${ok} rescatado${ok === 1 ? '' : 's'}`, detalle: isFinite(meta) ? `La meta es ${meta}.` : '', record, n: ok }); caja.remove(); res(otra ? guardavidas({ meta, vidas, titulo, record }) : { gane, ok, mal }); }, 900); }
    function cuadro(now) {
      if (!vivo && !nadadores.length && !salvados.length) return; const dt = Math.min(50, now - ult); ult = now;
      // Mar con olas.
      const hz = horizonte(), or = orilla(), d = DPR();
      // Atardecer en Copacabana (ilustración): el horizonte del dibujo queda a la altura del juego.
      if (fondo.naturalWidth) {
        const k = Math.max(W / fondo.naturalWidth, H / fondo.naturalHeight), fw = fondo.naturalWidth * k, fh = fondo.naturalHeight * k;
        c.drawImage(fondo, (W - fw) / 2, Math.max(H - fh, Math.min(0, hz - fh * .38)), fw, fh);
      } else { c.fillStyle = '#1d6f9e'; c.fillRect(0, 0, W, H); }
      // Brillo que corre sobre el agua.
      c.strokeStyle = '#ffffff22'; c.lineWidth = 2 * d;
      for (let k = 0; k < 6; k++) { const y = hz + (k + 1) * (or - hz) / 7; c.beginPath(); for (let x = 0; x <= W; x += 24) c.lineTo(x, y + Math.sin(x / 70 + now / 600 + k) * (2 + k) * d); c.stroke(); }
      if (torre.complete && torre.naturalWidth) { const asp = torre.naturalWidth / torre.naturalHeight, th = Math.min(H * .62, W * .3 / asp), tw = th * asp; c.drawImage(torre, W * .01, H * .98 - th, tw, th); }
      if (vivo) { prox -= dt; if (prox <= 0) { nuevo(); prox = Math.max(500, 1300 - ok * 60) * (.7 + Math.random() * .6); } }
      for (let i = nadadores.length - 1; i >= 0; i--) {
        const n = nadadores[i]; n.t += dt; const s = n.esc * DPR(), k = n.t / n.aire;
        if (k >= 1) { nadadores.splice(i, 1); if (vivo) { mal++; sonar(140, .25, 90); actualizar(); } continue; }
        const y = n.y + Math.sin(n.t / 180) * 5 * s;
        // Bañista pidiendo ayuda (ilustración, cortada a la altura del agua) y la onda alrededor.
        if (n.im.naturalWidth) { const h = 84 * s, w = h * n.im.naturalWidth / n.im.naturalHeight; c.save(); c.translate(n.x, y + 16 * s); c.scale(n.lado, 1); c.drawImage(n.im, -w / 2, -h, w, h); c.restore(); }
        c.strokeStyle = '#ffffff90'; c.lineWidth = 3 * s; c.beginPath(); c.ellipse(n.x, y + 16 * s, 30 * s, 7 * s, 0, 0, 7); c.stroke();
        // Aire que le queda.
        c.strokeStyle = k > .7 ? '#ff6a4d' : '#ffcf53'; c.lineWidth = 5 * s; c.beginPath(); c.arc(n.x, y - 20 * s, 48 * s, -Math.PI / 2, -Math.PI / 2 + (1 - k) * Math.PI * 2); c.stroke();
      }
      for (let i = salvados.length - 1; i >= 0; i--) {
        const v = salvados[i]; v.t += dt; if (v.t > 900) { salvados.splice(i, 1); continue; }
        const s = v.esc * DPR(), h = 70 * s, w = SALVO.naturalWidth ? h * SALVO.naturalWidth / SALVO.naturalHeight : 0;
        c.globalAlpha = Math.min(1, (900 - v.t) / 300); if (w) c.drawImage(SALVO, v.x - w / 2, v.y + 16 * s - h - v.t * .02 * s, w, h); c.globalAlpha = 1;
      }
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);
  });
}
