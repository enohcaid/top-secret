// Cruce (desafío de Nahuel-Perez-1, defensa central): el 10 rival tira pases a su 9 y vos sos el 3 que corta.
// Te movés por tu línea arrastrando el dedo o el mouse (o A-D / flechas). Antes de cada pase el 10 "mira" adónde la va a
// tirar (línea punteada corta): leé la jugada y llegá antes que la pelota. Si el 9 la recibe, perdés una vida.
import { sonar, cartel } from './verano.js';
import { dibujarPelota } from './pelota.js';
import { otraVez } from './reintento.js';
// Mismos dibujos que el pase al hueco (cancha nocturna de arriba, jugadorcitos chibi).
const IMG = {}; const img = n => IMG[n] ||= Object.assign(new Image(), { src: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3921bfda20/${n}.webp` });
['fondo-pase', 'm-ts-der', 'm-ts-izq', 'm-ts-pase', 'm-rival-marca', 'm-rival-der', 'm-rival-izq'].forEach(img);

export function cruce({ titulo = 'Cruce', meta = 8, vidas = 3, numero = 3, record = null } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito pase';
    caja.innerHTML = `<div class="jueguito-tit"><b>${titulo}</b> · Movete y cortá el pase · <span class="c-ok">0</span>${isFinite(meta) ? ' / ' + meta : ''} · vidas <span class="c-vidas">${vidas}</span></div><canvas></canvas>`;
    document.querySelector('#escena').appendChild(caja);
    const cv = caja.querySelector('canvas'), c = cv.getContext('2d');
    let W, H; const medir = () => { const d = Math.min(2, devicePixelRatio); W = caja.clientWidth; H = caja.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); };
    medir(); addEventListener('resize', medir);
    // Coordenadas 0..1 del campo. Nuestro arco arriba: el 10 rival viene de abajo, su 9 pica de lado a lado cerca del área
    // y vos, el 3, estás en el medio.
    const DIEZ = { x: .5, y: .88 }, LINEA9 = .2, LINEA3 = .5;
    let cortes = 0, quedan = vidas, vivo = true, antes = performance.now(), t = 0, aviso = 'Arrastrá para moverte';
    const yo = { x: .5, meta: .5, dir: 1 }, nueve = { x: .3, dir: 1, vel: .16 };
    let bola = null, mira = null, espera = 1.1; // mira = { x, t } (adónde va a tirar); espera = segundos hasta el próximo aviso
    const destino = dur => { let x = nueve.x, d = nueve.dir; for (let k = 0; k < 30; k++) { x += d * nueve.vel * dur / 30; if (x > .9 || x < .1) d *= -1; } return x; };
    const dificultad = () => Math.min(5, cortes);
    // Dedo / mouse: el 3 va hacia donde apuntás (con velocidad máxima, no se teletransporta).
    const apuntar = e => { const r = cv.getBoundingClientRect(); yo.meta = Math.max(.06, Math.min(.94, (e.clientX - r.left) / r.width)); aviso = ''; };
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); apuntar(e); });
    cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) apuntar(e); });
    const teclas = new Set();
    const tecla = e => { const k = e.key.toLowerCase(); if (['a', 'd', 'arrowleft', 'arrowright'].includes(k)) { e.type === 'keydown' ? teclas.add(k) : teclas.delete(k); e.preventDefault(); aviso = ''; } };
    addEventListener('keydown', tecla); addEventListener('keyup', tecla);
    const fin = () => {
      vivo = false; const gane = cortes >= meta;
      cartel(gane ? '¡Por acá no pasa nadie!' : isFinite(meta) ? 'Te ganaron la espalda' : `${cortes} cortes`, 1200, gane ? 'var(--oro)' : '');
      setTimeout(async () => {
        removeEventListener('resize', medir); removeEventListener('keydown', tecla); removeEventListener('keyup', tecla);
        const otra = await otraVez({ gano: gane, siempre: !isFinite(meta), titulo: `${cortes} corte${cortes === 1 ? '' : 's'}`, detalle: isFinite(meta) ? `La meta es ${meta}.` : '', record, n: cortes });
        caja.remove(); res(otra ? cruce({ titulo, meta, vidas, numero, record }) : cortes);
      }, 1300);
    };
    const P = (x, y) => [x * W, y * H];
    const jugador = (x, y, sprite, num = '') => {
      const [px, py] = P(x, y), r = Math.max(16, Math.min(W, H) * .035), im = img(sprite), h = r * 3.4, pie = py + r * .9;
      c.fillStyle = '#0006'; c.beginPath(); c.ellipse(px, pie, r * .95, r * .32, 0, 0, 7); c.fill();
      if (im.naturalWidth) { const w = h * im.naturalWidth / im.naturalHeight; c.drawImage(im, px - w / 2, pie - h, w, h); }
      if (num !== '') { const bx = px + r * .95, by = pie - h * .9; c.fillStyle = '#ffcf53'; c.beginPath(); c.arc(bx, by, r * .42, 0, 7); c.fill(); c.fillStyle = '#0d1a30'; c.font = `900 ${r * .5}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(num, bx, by + 1); }
    };
    const cuadro = ahora => {
      const dt = Math.min(.033, (ahora - antes) / 1000); antes = ahora; t += dt;
      if (vivo) {
        // El 3: hacia el dedo o con las teclas. Velocidad fija: hay que anticipar, no reaccionar.
        const vel = .62 * dt;
        if (teclas.has('a') || teclas.has('arrowleft')) yo.meta = Math.max(.06, yo.x - .2);
        else if (teclas.has('d') || teclas.has('arrowright')) yo.meta = Math.min(.94, yo.x + .2);
        const dx = yo.meta - yo.x; if (Math.abs(dx) > .004) { yo.x += Math.sign(dx) * Math.min(Math.abs(dx), vel); yo.dir = Math.sign(dx); }
        nueve.x += nueve.dir * nueve.vel * dt; if (nueve.x > .9 || nueve.x < .1) { nueve.dir *= -1; nueve.x = Math.max(.1, Math.min(.9, nueve.x)); }
        // Ciclo del 10: espera → mira (aviso) → patea.
        if (!bola && !mira) { espera -= dt; if (espera <= 0) { const dur = .95 - dificultad() * .07; mira = { t: .55 - dificultad() * .05, dur, x: destino(.55 + dur) }; } }
        else if (mira) { mira.t -= dt; if (mira.t <= 0) { bola = { x0: DIEZ.x, y0: DIEZ.y, x1: mira.x, y1: LINEA9, t: 0, dur: mira.dur, cruzo: false }; mira = null; sonar(380, .06, 280); } }
      }
      if (bola) {
        bola.t += dt; const k = Math.min(1, bola.t / bola.dur);
        bola.x = bola.x0 + (bola.x1 - bola.x0) * k; bola.y = bola.y0 + (bola.y1 - bola.y0) * k;
        // ¿La corta el 3 cuando pasa por su línea?
        if (!bola.cruzo && bola.y <= LINEA3 + .02) {
          bola.cruzo = true;
          if (Math.abs(bola.x - yo.x) * W < Math.max(30, Math.min(W, H) * .075)) {
            bola = null; cortes++; caja.querySelector('.c-ok').textContent = cortes; sonar(660, .12, 990);
            aviso = cortes >= meta ? '' : ['¡Cortada!', '¡Anticipo!', '¡Qué cruce!'][cortes % 3]; espera = .8;
            nueve.vel = .16 + dificultad() * .025;
            if (cortes >= meta) fin();
          }
        }
        if (bola && k >= 1) { bola = null; quedan--; caja.querySelector('.c-vidas').textContent = quedan; sonar(140, .25, 70); aviso = 'La recibió el 9. Mirá adónde mira el 10.'; espera = 1; if (quedan <= 0) fin(); }
      }
      // Cancha de arriba.
      const f = img('fondo-pase');
      if (f.naturalWidth) { const k = Math.max(W / f.naturalWidth, H / f.naturalHeight), fw = f.naturalWidth * k, fh = f.naturalHeight * k; c.drawImage(f, (W - fw) / 2, Math.min(0, H * .02 - fh * .14), fw, fh); }
      else { c.fillStyle = '#2f7d3f'; c.fillRect(0, 0, W, H); }
      // La línea del 3, apenas marcada.
      c.strokeStyle = '#ffcf5333'; c.lineWidth = 2; c.setLineDash([4, 10]); c.beginPath(); c.moveTo(0, LINEA3 * H); c.lineTo(W, LINEA3 * H); c.stroke(); c.setLineDash([]);
      // El 10 mira adónde la va a tirar: un trazo corto en esa dirección.
      if (mira) { const [ax, ay] = P(DIEZ.x, DIEZ.y), [bx, by] = P(mira.x, LINEA9), L = .32; c.strokeStyle = '#ff7a6acc'; c.lineWidth = 3; c.setLineDash([7, 7]); c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + (bx - ax) * L, ay + (by - ay) * L); c.stroke(); c.setLineDash([]); }
      jugador(DIEZ.x, DIEZ.y, 'm-rival-marca', 10);
      jugador(nueve.x, LINEA9, nueve.dir > 0 ? 'm-rival-der' : 'm-rival-izq', 9);
      jugador(yo.x, LINEA3, yo.dir > 0 ? 'm-ts-der' : 'm-ts-izq', numero);
      if (bola) { const [bx, by] = P(bola.x, bola.y); dibujarPelota(c, bx, by, Math.max(9, Math.min(W, H) * .018), t * 14); }
      if (aviso) { c.fillStyle = '#ffcf53'; c.font = '800 17px system-ui'; c.shadowColor = '#000'; c.shadowBlur = 6; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(aviso, W / 2, H * .97); c.shadowBlur = 0; }
      if (caja.isConnected) requestAnimationFrame(cuadro);
    };
    requestAnimationFrame(cuadro);
    if (new URLSearchParams(location.search).has('prueba')) window.__cruce = { yo, get bola() { return bola; }, DIEZ, LINEA3, LINEA9 };
  });
}
