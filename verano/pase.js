// Pase al hueco (desafío de Daniel Osvaldo9 y de Bruni): el 9 corre por arriba, los defensores se cruzan por el medio.
// Tocá para soltar el pase: la pelota va adonde va a estar el 9. Si un defensor la corta, perdés una vida.
import { sonar, cartel } from './verano.js';
import { dibujarPelota } from './pelota.js';

export function pase({ titulo = 'Pase al hueco', meta = 5, vidas = 3, pasador = 10, rival = '' } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito pase';
    caja.innerHTML = `<div class="jueguito-tit"><b>${titulo}</b> · Tocá cuando haya hueco · <span class="p-ok">0</span> / ${meta} · vidas <span class="p-vidas">${vidas}</span></div><canvas></canvas>`;
    document.querySelector('#escena').appendChild(caja);
    const cv = caja.querySelector('canvas'), c = cv.getContext('2d');
    let W, H; const medir = () => { const d = Math.min(2, devicePixelRatio); W = caja.clientWidth; H = caja.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); };
    medir(); addEventListener('resize', medir);
    // Todo en coordenadas 0..1 del campo; se escala al dibujar.
    const ORIGEN = { x: .5, y: .86 }, LINEA9 = .16, LINEA_DEF = [.42, .58];
    let aciertos = 0, quedan = vidas, vivo = true, antes = performance.now(), t = 0, aviso = 'Tocá en cualquier lado para pasarla';
    const nueve = { x: .2, dir: 1, vel: .22 };
    // Dos líneas que se mueven en bloque (de un lado al otro), desfasadas: el hueco aparece y se cierra.
    let defs = [], lineas = [];
    const armarDefensa = () => {
      const dif = Math.min(4, aciertos);
      lineas = [
        { y: .56, n: 4, sep: .21 - dif * .01, amp: .1 + Math.random() * .05, vel: 1.1 + dif * .18, fase: Math.random() * 6 },
        { y: .38, n: 3, sep: .26 - dif * .012, amp: .14 + Math.random() * .05, vel: -(1.3 + dif * .2), fase: Math.random() * 6 },
      ];
      nueve.vel = .2 + aciertos * .03;
    };
    const ubicar = () => { defs = []; for (const L of lineas) for (let i = 0; i < L.n; i++) defs.push({ y: L.y, x: .5 + (i - (L.n - 1) / 2) * L.sep + Math.sin(t * L.vel + L.fase) * L.amp, r: .05 }); };
    armarDefensa(); ubicar();
    let bola = null; // { x0, y0, x1, y1, t, dur }
    // Dónde va a estar el 9 cuando llegue la pelota.
    const destino = dur => { let x = nueve.x, d = nueve.dir; for (let k = 0; k < 30; k++) { x += d * nueve.vel * dur / 30; if (x > .92 || x < .08) d *= -1; } return x; };
    const tocar = () => {
      if (!vivo || bola) return;
      const dur = .55; bola = { x0: ORIGEN.x, y0: ORIGEN.y, x1: destino(dur), y1: LINEA9 + .02, t: 0, dur };
      sonar(420, .06, 300); aviso = '';
    };
    cv.addEventListener('pointerdown', tocar);
    const fin = () => { vivo = false; const gane = aciertos >= meta; cartel(gane ? '¡Asistencia perfecta!' : 'Te cortaron el pase', 1200, gane ? 'var(--oro)' : ''); setTimeout(() => { caja.remove(); removeEventListener('resize', medir); res(aciertos); }, 1300); };
    const P = (x, y) => [x * W, y * H];
    const jugador = (x, y, col, num, borde = '#0d1a30') => {
      const [px, py] = P(x, y), r = Math.max(16, Math.min(W, H) * .035);
      c.fillStyle = '#0005'; c.beginPath(); c.ellipse(px, py + r * .9, r, r * .35, 0, 0, 7); c.fill();
      c.fillStyle = col; c.beginPath(); c.arc(px, py, r, 0, 7); c.fill(); c.lineWidth = 3; c.strokeStyle = borde; c.stroke();
      if (num !== '') { c.fillStyle = borde; c.font = `900 ${r * .95}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(num, px, py + 1); }
    };
    const cuadro = ahora => {
      const dt = Math.min(.033, (ahora - antes) / 1000); antes = ahora; t += dt;
      if (vivo) {
        nueve.x += nueve.dir * nueve.vel * dt; if (nueve.x > .92 || nueve.x < .08) { nueve.dir *= -1; nueve.x = Math.max(.08, Math.min(.92, nueve.x)); }
        ubicar();
      }
      if (bola) {
        bola.t += dt; const k = Math.min(1, bola.t / bola.dur), bx = bola.x0 + (bola.x1 - bola.x0) * k, by = bola.y0 + (bola.y1 - bola.y0) * k;
        bola.x = bx; bola.y = by;
        const corta = defs.find(d => Math.hypot((d.x - bx) * W, (d.y - by) * H) < (d.r + .018) * Math.min(W, H) * 1.25);
        if (corta) { bola = null; quedan--; caja.querySelector('.p-vidas').textContent = quedan; sonar(140, .25, 70); aviso = 'Cortado. Esperá el hueco.'; if (quedan <= 0) fin(); }
        else if (k >= 1) { bola = null; aciertos++; caja.querySelector('.p-ok').textContent = aciertos; sonar(660, .12, 990); aviso = aciertos >= meta ? '' : '¡Adentro! Otra.'; if (aciertos >= meta) fin(); else armarDefensa(); }
      }
      // Cancha vista de arriba.
      c.fillStyle = '#2f7d3f'; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 8; i++) if (i % 2) { c.fillStyle = '#ffffff0d'; c.fillRect(0, i * H / 8, W, H / 8); }
      c.strokeStyle = '#ffffff88'; c.lineWidth = 2; c.strokeRect(W * .04, H * .04, W * .92, H * 1.2);
      c.beginPath(); c.rect(W * .3, H * .04, W * .4, H * .14); c.stroke();
      c.beginPath(); c.arc(W / 2, H * 1.04, H * .2, Math.PI, 0); c.stroke();
      // Arco.
      c.fillStyle = '#ffffffcc'; c.fillRect(W * .42, H * .025, W * .16, 4);
      // Línea de pase prevista: adónde iría la pelota si tocás ahora.
      if (!bola && vivo) { const [ox, oy] = P(ORIGEN.x, ORIGEN.y), [nx, ny] = P(destino(.55), LINEA9); c.setLineDash([6, 8]); c.strokeStyle = '#ffcf5366'; c.beginPath(); c.moveTo(ox, oy); c.lineTo(nx, ny); c.stroke(); c.setLineDash([]); }
      for (const d of defs) jugador(d.x, d.y, '#d23c3c', '', '#3a0d0d');
      jugador(nueve.x, LINEA9, '#ffcf53', 9);
      jugador(ORIGEN.x, ORIGEN.y, '#ffcf53', pasador);
      if (bola) { const [bx, by] = P(bola.x, bola.y); dibujarPelota(c, bx, by, Math.max(9, Math.min(W, H) * .018), t * 14); }
      if (aviso) { c.fillStyle = '#ffcf53'; c.font = '800 18px system-ui'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(aviso, W / 2, H * .97); }
      if (caja.isConnected) requestAnimationFrame(cuadro);
    };
    requestAnimationFrame(cuadro);
    if (rival) cartel(rival + ' te marca la jugada', 1200);
  });
}
