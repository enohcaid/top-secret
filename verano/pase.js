// Pase al hueco (desafío de Daniel Osvaldo9 y de Bruni): el 9 corre por arriba, los defensores se cruzan por el medio.
// Tocá para soltar el pase: la pelota va adonde va a estar el 9. Si un defensor la corta, perdés una vida.
import { sonar, cartel } from './verano.js';
import { dibujarPelota } from './pelota.js';
import { otraVez } from './reintento.js';
// Cancha nocturna y jugadorcitos animé (vista de arriba, chibi).
const IMG = {}; const img = n => IMG[n] ||= Object.assign(new Image(), { src: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-c60313f999/${n}.webp` });
['fondo-pase', 'm-ts-der', 'm-ts-izq', 'm-ts-pase', 'm-rival-marca', 'm-rival-der', 'm-rival-izq'].forEach(img);

export function pase({ titulo = 'Pase al hueco', meta = 5, vidas = 3, pasador = 10, receptor = 9, rival = '', record = null } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito pase';
    caja.innerHTML = `<div class="jueguito-tit"><b>${titulo}</b> · Tocá cuando haya hueco · <span class="p-ok">0</span>${isFinite(meta) ? ' / ' + meta : ''} · vidas <span class="p-vidas">${vidas}</span></div><canvas></canvas>`;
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
    const fin = () => { vivo = false; const gane = aciertos >= meta; cartel(gane ? '¡Asistencia perfecta!' : isFinite(meta) ? 'Te cortaron el pase' : `${aciertos} asistencias`, 1200, gane ? 'var(--oro)' : ''); setTimeout(async () => { removeEventListener('resize', medir); const otra = await otraVez({ gano: gane, siempre: !isFinite(meta), titulo: `${aciertos} asistencia${aciertos === 1 ? '' : 's'}`, detalle: isFinite(meta) ? `La meta es ${meta}.` : '', record, n: aciertos }); caja.remove(); res(otra ? pase({ titulo, meta, vidas, pasador, receptor, rival, record }) : aciertos); }, 1300); };
    const P = (x, y) => [x * W, y * H];
    // Jugadorcito: sprite parado con los pies un poco abajo de (x, y), con sombra y el número en un circulito.
    const jugador = (x, y, sprite, num = '') => {
      const [px, py] = P(x, y), r = Math.max(16, Math.min(W, H) * .035), im = img(sprite), h = r * 3.4, pie = py + r * .9;
      c.fillStyle = '#0006'; c.beginPath(); c.ellipse(px, pie, r * .95, r * .32, 0, 0, 7); c.fill();
      if (im.naturalWidth) { const w = h * im.naturalWidth / im.naturalHeight; c.drawImage(im, px - w / 2, pie - h, w, h); }
      if (num !== '') { const bx = px + r * .95, by = pie - h * .9; c.fillStyle = '#ffcf53'; c.beginPath(); c.arc(bx, by, r * .42, 0, 7); c.fill(); c.fillStyle = '#0d1a30'; c.font = `900 ${r * .5}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(num, bx, by + 1); }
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
      const f = img('fondo-pase');
      if (f.naturalWidth) { const k = Math.max(W / f.naturalWidth, H / f.naturalHeight), fw = f.naturalWidth * k, fh = f.naturalHeight * k; c.drawImage(f, (W - fw) / 2, Math.min(0, H * .02 - fh * .14), fw, fh); }
      else { c.fillStyle = '#2f7d3f'; c.fillRect(0, 0, W, H); }
      // Línea de pase prevista: adónde iría la pelota si tocás ahora.
      if (!bola && vivo) { const [ox, oy] = P(ORIGEN.x, ORIGEN.y), [nx, ny] = P(destino(.55), LINEA9); c.setLineDash([6, 8]); c.strokeStyle = '#ffcf5366'; c.beginPath(); c.moveTo(ox, oy); c.lineTo(nx, ny); c.stroke(); c.setLineDash([]); }
      [...defs].sort((a, b) => a.y - b.y).forEach((d, i) => jugador(d.x, d.y, (i + Math.floor(t * 1.5)) % 3 ? 'm-rival-marca' : (Math.cos(t) > 0 ? 'm-rival-der' : 'm-rival-izq')));
      jugador(nueve.x, LINEA9, nueve.dir > 0 ? 'm-ts-der' : 'm-ts-izq', receptor);
      jugador(ORIGEN.x, ORIGEN.y, 'm-ts-pase', pasador);
      if (bola) { const [bx, by] = P(bola.x, bola.y); dibujarPelota(c, bx, by, Math.max(9, Math.min(W, H) * .018), t * 14); }
      if (aviso) { c.fillStyle = '#ffcf53'; c.font = '800 18px system-ui'; c.shadowColor = '#000'; c.shadowBlur = 6; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(aviso, W / 2, H * .97); c.shadowBlur = 0; }
      if (caja.isConnected) requestAnimationFrame(cuadro);
    };
    requestAnimationFrame(cuadro);
    if (rival) cartel(rival + ' te marca la jugada', 1200);
  });
}
