// Cabezazos (desafío de TP-MADLIONSYT, defensa central): los extremos rivales tiran centros al área y vos sos el 16 que
// la despeja de cabeza. La pelota viaja alta (se ve más grande en el medio del vuelo) y su SOMBRA marca dónde cae:
// llegá ahí antes que el 9 rival. Te movés por la línea del área arrastrando el dedo o el mouse (o A-D / flechas).
import { sonar, cartel } from './verano.js';
import { dibujarPelota } from './pelota.js';
import { otraVez } from './reintento.js';
// Mismos dibujos que el pase al hueco y el cruce (cancha nocturna de arriba, jugadorcitos chibi).
const IMG = {}; const img = n => IMG[n] ||= Object.assign(new Image(), { src: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-968fc069c7/${n}.webp` });
['fondo-pase', 'm-ts-der', 'm-ts-izq', 'm-rival-marca', 'm-rival-der', 'm-rival-izq'].forEach(img);

export function cabezazo({ titulo = 'Cabezazos', meta = 6, vidas = 3, numero = 16, record = null } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito pase';
    caja.innerHTML = `<div class="jueguito-tit"><b>${titulo}</b> · Llegá a la sombra y despejá · <span class="c-ok">0</span>${isFinite(meta) ? ' / ' + meta : ''} · vidas <span class="c-vidas">${vidas}</span></div><canvas></canvas>`;
    document.querySelector('#escena').appendChild(caja);
    const cv = caja.querySelector('canvas'), c = cv.getContext('2d');
    let W, H; const medir = () => { const d = Math.min(2, devicePixelRatio); W = caja.clientWidth; H = caja.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); };
    medir(); addEventListener('resize', medir);
    // Coordenadas 0..1 del campo. Nuestro arco arriba; los centros salen de los costados, abajo, y caen en la línea del área.
    const LINEA = .3, EXTREMOS = [{ x: .06, y: .72 }, { x: .94, y: .72 }];
    let despejes = 0, quedan = vidas, vivo = true, antes = performance.now(), t = 0, aviso = 'Arrastrá para moverte';
    const yo = { x: .5, meta: .5, dir: 1, salto: 0 }, nueve = { x: .5, dir: 1 };
    let bola = null, espera = 1.2, lado = 0, vuela = null; // vuela = pelota despejada saliendo hacia abajo
    const dificultad = () => Math.min(5, despejes);
    const apuntar = e => { const r = cv.getBoundingClientRect(); yo.meta = Math.max(.06, Math.min(.94, (e.clientX - r.left) / r.width)); aviso = ''; };
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); apuntar(e); });
    cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) apuntar(e); });
    const teclas = new Set();
    const tecla = e => { const k = e.key.toLowerCase(); if (['a', 'd', 'arrowleft', 'arrowright'].includes(k)) { e.type === 'keydown' ? teclas.add(k) : teclas.delete(k); e.preventDefault(); aviso = ''; } };
    addEventListener('keydown', tecla); addEventListener('keyup', tecla);
    const fin = () => {
      vivo = false; const gane = despejes >= meta;
      cartel(gane ? '¡Todas afuera!' : isFinite(meta) ? 'Te ganaron arriba' : `${despejes} despejes`, 1200, gane ? 'var(--oro)' : '');
      setTimeout(async () => {
        removeEventListener('resize', medir); removeEventListener('keydown', tecla); removeEventListener('keyup', tecla);
        const otra = await otraVez({ gano: gane, siempre: !isFinite(meta), titulo: `${despejes} despeje${despejes === 1 ? '' : 's'}`, detalle: isFinite(meta) ? `La meta es ${meta}.` : '', record, n: despejes });
        caja.remove(); res(otra ? cabezazo({ titulo, meta, vidas, numero, record }) : despejes);
      }, 1300);
    };
    const P = (x, y) => [x * W, y * H];
    const jugador = (x, y, sprite, num = '', alto = 0) => {
      const [px, py] = P(x, y), r = Math.max(16, Math.min(W, H) * .035), im = img(sprite), h = r * 3.4, pie = py + r * .9;
      c.fillStyle = '#0006'; c.beginPath(); c.ellipse(px, pie, r * .95, r * .32, 0, 0, 7); c.fill();
      const sube = alto * r * 1.4; // el salto: el cuerpo sube, la sombra queda en el piso
      if (im.naturalWidth) { const w = h * im.naturalWidth / im.naturalHeight; c.drawImage(im, px - w / 2, pie - h - sube, w, h); }
      if (num !== '') { const bx = px + r * .95, by = pie - h * .9 - sube; c.fillStyle = '#ffcf53'; c.beginPath(); c.arc(bx, by, r * .42, 0, 7); c.fill(); c.fillStyle = '#0d1a30'; c.font = `900 ${r * .5}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(num, bx, by + 1); }
    };
    const cuadro = ahora => {
      const dt = Math.min(.033, (ahora - antes) / 1000); antes = ahora; t += dt;
      if (vivo) {
        // El 16: hacia el dedo o con las teclas, velocidad fija.
        const vel = .6 * dt;
        if (teclas.has('a') || teclas.has('arrowleft')) yo.meta = Math.max(.06, yo.x - .2);
        else if (teclas.has('d') || teclas.has('arrowright')) yo.meta = Math.min(.94, yo.x + .2);
        const dx = yo.meta - yo.x; if (Math.abs(dx) > .004) { yo.x += Math.sign(dx) * Math.min(Math.abs(dx), vel); yo.dir = Math.sign(dx); }
        // Un centro por vez, alternando costados (a veces repite para sorprender).
        if (!bola) {
          espera -= dt;
          if (espera <= 0) {
            lado = Math.random() < .7 ? 1 - lado : lado;
            const e = EXTREMOS[lado], x1 = .14 + Math.random() * .72;
            bola = { x0: e.x, y0: e.y, x1, y1: LINEA, t: 0, dur: 1.5 - dificultad() * .12 };
            sonar(380, .06, 280);
          }
        }
        // El 9 rival también va a buscarla, pero más lento: si llegás vos primero, es tuya.
        const obj = bola ? bola.x1 : .5, v9 = (.2 + dificultad() * .03) * dt, d9 = obj - nueve.x;
        if (Math.abs(d9) > .004) { nueve.x += Math.sign(d9) * Math.min(Math.abs(d9), v9); nueve.dir = Math.sign(d9); }
      }
      yo.salto = Math.max(0, yo.salto - dt * 2.4);
      if (bola) {
        bola.t += dt; const k = Math.min(1, bola.t / bola.dur);
        bola.x = bola.x0 + (bola.x1 - bola.x0) * k; bola.y = bola.y0 + (bola.y1 - bola.y0) * k; bola.h = Math.sin(Math.PI * k); // altura del vuelo
        if (k >= 1) {
          const radio = Math.max(30, Math.min(W, H) * .07) / W;
          const mio = Math.abs(bola.x1 - yo.x), suyo = Math.abs(bola.x1 - nueve.x);
          if (mio < radio && mio <= suyo + radio * .5) {
            yo.salto = 1; vuela = { x: bola.x1, y: LINEA, vx: (bola.x1 < .5 ? -1 : 1) * .5, vy: .9, t: 0 };
            despejes++; caja.querySelector('.c-ok').textContent = despejes; sonar(660, .12, 990);
            aviso = despejes >= meta ? '' : ['¡Afuera!', '¡De cabeza!', '¡Qué salto!'][despejes % 3];
            if (despejes >= meta) { bola = null; fin(); }
          } else {
            quedan--; caja.querySelector('.c-vidas').textContent = quedan; sonar(140, .25, 70);
            aviso = 'Cabeceó el 9. Mirá la sombra: ahí cae.'; if (quedan <= 0) { bola = null; fin(); }
          }
          bola = null; espera = .9;
        }
      }
      if (vuela) { vuela.t += dt; vuela.x += vuela.vx * dt; vuela.y += vuela.vy * dt; if (vuela.t > .8) vuela = null; }
      // Cancha de arriba.
      const f = img('fondo-pase');
      if (f.naturalWidth) { const k = Math.max(W / f.naturalWidth, H / f.naturalHeight), fw = f.naturalWidth * k, fh = f.naturalHeight * k; c.drawImage(f, (W - fw) / 2, Math.min(0, H * .02 - fh * .14), fw, fh); }
      else { c.fillStyle = '#2f7d3f'; c.fillRect(0, 0, W, H); }
      c.strokeStyle = '#ffcf5333'; c.lineWidth = 2; c.setLineDash([4, 10]); c.beginPath(); c.moveTo(0, LINEA * H); c.lineTo(W, LINEA * H); c.stroke(); c.setLineDash([]);
      // Los dos extremos rivales; el que tira el centro, de frente.
      EXTREMOS.forEach((e, i) => jugador(e.x, e.y, bola && i === lado ? 'm-rival-marca' : i ? 'm-rival-izq' : 'm-rival-der', i ? 11 : 7));
      jugador(nueve.x, LINEA - .04, nueve.dir > 0 ? 'm-rival-der' : 'm-rival-izq', 9);
      jugador(yo.x, LINEA, yo.dir > 0 ? 'm-ts-der' : 'm-ts-izq', numero, Math.sin(Math.PI * yo.salto));
      const r0 = Math.max(9, Math.min(W, H) * .018);
      if (bola) {
        // La sombra en el piso marca dónde cae; la pelota va por arriba y se agranda en el medio del vuelo.
        const [sx, sy] = P(bola.x1, LINEA), cerca = Math.min(1, bola.t / bola.dur);
        c.fillStyle = `rgba(0,0,0,${.35 + cerca * .3})`; c.beginPath(); c.ellipse(sx, sy + r0, r0 * (1.8 - cerca * .6), r0 * .6, 0, 0, 7); c.fill();
        // Aro dorado que se cierra a medida que baja: se ve aunque la pelota pase por arriba de alguien.
        c.strokeStyle = `rgba(255,207,83,${.5 + cerca * .4})`; c.lineWidth = 2.5; c.setLineDash([6, 5]); c.beginPath(); c.ellipse(sx, sy + r0, r0 * (4 - cerca * 2), r0 * (1.5 - cerca * .7), 0, 0, 7); c.stroke(); c.setLineDash([]);
        const [bx, by] = P(bola.x, bola.y); dibujarPelota(c, bx, by - bola.h * H * .12, r0 * (1 + bola.h * .7), t * 14);
      }
      if (vuela) { const [bx, by] = P(vuela.x, vuela.y); dibujarPelota(c, bx, by, r0, t * 20); }
      if (aviso) { c.fillStyle = '#ffcf53'; c.font = '800 17px system-ui'; c.shadowColor = '#000'; c.shadowBlur = 6; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(aviso, W / 2, H * .97); c.shadowBlur = 0; }
      if (caja.isConnected) requestAnimationFrame(cuadro);
    };
    requestAnimationFrame(cuadro);
    if (new URLSearchParams(location.search).has('prueba')) window.__cabezazo = { yo, nueve, get bola() { return bola; }, LINEA };
  });
}
