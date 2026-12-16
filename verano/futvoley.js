// Futvóley 1 contra 1 (vista de costado, palo en el medio): elegís a rivarola90 o a Guiidow; el otro lo maneja la compu.
// Te movés de izquierda a derecha (mouse/dedo o A-D/flechas) y saltás con clic/toque (o W/espacio/flecha arriba). Gana el primero a 10.
import { sonar, cartel } from './verano.js';
import { dibujarPelota } from './pelota.js';
import { otraVez } from './reintento.js';

const JUG = {
  rivarola90: { suelo: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-12257ce93e/lugar-rivarola90-2.webp', salto: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-12257ce93e/futvoley-rivarola90-salto.webp', festejo: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-12257ce93e/lugar-rivarola90-3.webp' },
  Guiidow: { suelo: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-12257ce93e/lugar-Guiidow-2.webp', salto: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-12257ce93e/lugar-Guiidow-1.webp', festejo: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-12257ce93e/lugar-Guiidow-3.webp' },
};
const img = s => { const i = new Image(); i.src = s; return i; };
const espera = ms => new Promise(r => setTimeout(r, ms));

// Espacio lógico fijo (se escala a la pantalla).
const AW = 1000, AH = 560, PISO = 500, PALO = { x0: 493, x1: 507, top: 318 }, META = 10;
const G = 1250, GJ = 2600, SALTO = 980, VEL = 470, R = 17;
const VEL_YO = 980; // el tuyo responde rápido al mouse/dedo (la compu sigue con VEL)

// futvoley({ rival }) = jugar contra otro (p. ej. Román, desafío de rivales.js): elegís a rivarola90 o a Guiidow y el rival lo maneja la compu.
export function futvoley({ rival: contra = null, con = null } = {}) {
  return new Promise(async res => {
    const caja = document.createElement('div'); caja.className = 'jueguito futvoley';
    caja.innerHTML = `<div class="jueguito-tit"><b>Futvóley</b> · a ${META} puntos</div>
      <div class="fv-elegir"><h2>${contra ? '¿Con quién le jugás a ' + contra.gt + '?' : '¿Con quién jugás?'}</h2><div>
        <button type="button" data-gt="rivarola90"><img src="${JUG.rivarola90.suelo}" alt="">rivarola90</button>
        <button type="button" data-gt="Guiidow"><img src="${JUG.Guiidow.suelo}" alt="">Guiidow</button>
      </div>${contra ? `<p><b>Rival: ${contra.gt}</b></p>` : ''}<p>Movete con el mouse o el dedo (o A-D / flechas). Saltá con clic o toque (o espacio). La pelota no puede tocar la arena de tu lado.</p>
      <button type="button" class="fv-salir">Ahora no</button></div><canvas hidden></canvas>`;
    document.querySelector('#escena').appendChild(caja);
    const yo = con || await new Promise(r => { caja.querySelectorAll('[data-gt]').forEach(b => b.onclick = () => r(b.dataset.gt)); caja.querySelector('.fv-salir').onclick = () => r(null); caja.querySelector('[data-gt]').focus(); });
    if (!yo) { caja.remove(); return res(null); }
    caja.querySelector('.fv-elegir').remove();
    if (contra) JUG[contra.gt] = { suelo: contra.suelo, salto: contra.salto || contra.suelo, festejo: contra.festejo || contra.suelo };
    const rival = contra ? contra.gt : yo === 'rivarola90' ? 'Guiidow' : 'rivarola90';
    const cv = caja.querySelector('canvas'); cv.hidden = false; caja.style.cursor = cv.style.cursor = 'none'; /* sin flecha encima: con el mouse se juega mirando al jugador */ const c = cv.getContext('2d');
    const tit = caja.querySelector('.jueguito-tit');
    let esc = 1, ox = 0, oy = 0;
    const medir = () => { const d = Math.min(2, devicePixelRatio), W = caja.clientWidth, H = caja.clientHeight; cv.width = W * d; cv.height = H * d; esc = Math.min(W / AW, H / AH); ox = (W - AW * esc) / 2; oy = (H - AH * esc) / 2; c.setTransform(d * esc, 0, 0, d * esc, d * ox, d * oy); };
    medir(); addEventListener('resize', medir);

    const mk = (gt, lado) => ({ gt, lado, x: lado < 0 ? 250 : 750, y: PISO, vx: 0, vy: 0, alto: 150, f: Object.fromEntries(Object.entries(JUG[gt]).map(([k, v]) => [k, img(v)])), puntos: 0, festeja: 0 });
    const A = mk(yo, -1), B = mk(rival, 1); // A = vos (izquierda), B = la compu (derecha)
    const bola = { x: 250, y: 200, vx: 0, vy: 0, quieta: true };
    let saca = A, pausa = 0, fin = false, objetivoX = A.x;
    const centro = p => ({ x: p.x, y: p.y - p.alto * .72, r: p.alto * (p === A ? .34 : .3) }); // el tuyo le pega con un poco más de margen
    const sacar = p => { saca = p; Object.assign(bola, { x: p.x, y: 200, vx: 0, vy: 0, quieta: true }); pausa = .9; };
    sacar(A);
    if (location.search.includes('prueba')) window.__fv = { A, B, bola };
    const marcador = () => { tit.innerHTML = `<b>${A.gt}</b> <span>${A.puntos}</span> · <span>${B.puntos}</span> <b>${B.gt}</b> · a ${META}`; };
    marcador();

    // Controles.
    const teclas = {};
    const kd = e => { teclas[e.key.toLowerCase()] = true; if ([' ', 'arrowup', 'w'].includes(e.key.toLowerCase())) { e.preventDefault(); saltar(A); } };
    const ku = e => { teclas[e.key.toLowerCase()] = false; };
    addEventListener('keydown', kd); addEventListener('keyup', ku);
    const aLogico = e => { const r = cv.getBoundingClientRect(); return (e.clientX - r.left - ox) / esc; };
    let usaPuntero = false;
    cv.addEventListener('pointermove', e => { usaPuntero = true; objetivoX = aLogico(e); });
    cv.addEventListener('pointerdown', e => { usaPuntero = true; objetivoX = aLogico(e); saltar(A); });
    function saltar(p) { if (p.y >= PISO - .5 && !fin) { p.vy = -SALTO; sonar(260, .08, 380); } }

    // Compu: va a donde va a caer la pelota (un poco detrás, para pegarle hacia adelante) y salta cuando la tiene encima.
    let piensa = 0, metaIA = 750;
    function ia(p, dt) {
      piensa -= dt;
      if (piensa <= 0) {
        piensa = .1 + Math.random() * .08; // reacciona un poco más tarde (antes .07–.13 s)
        if (bola.x > 500 || bola.vx > 0) {
          // Simular la caída hasta la altura de la cabeza.
          let x = bola.x, y = bola.y, vx = bola.vx, vy = bola.vy;
          for (let i = 0; i < 160 && !(vy > 0 && y > PISO - p.alto * .8); i++) { vy += G * .016; x += vx * .016; y += vy * .016; if (x < R) { x = R; vx = -vx; } if (x > AW - R) { x = AW - R; vx = -vx; } }
          metaIA = Math.max(530, Math.min(AW - 30, x + 22 + (Math.random() - .5) * 44));
        } else metaIA = 760;
      }
      const d = metaIA - p.x; p.vx = Math.abs(d) < 6 ? 0 : Math.sign(d) * Math.min(VEL * .82, Math.abs(d) * 8);
      const ce = centro(p);
      if (bola.x > 505 && Math.abs(bola.x - p.x) < 70 && bola.y < ce.y && bola.y > ce.y - 210 && bola.vy > -100 && Math.random() < .19) saltar(p);
    }

    function fisicaJugador(p, dt, min, max) {
      p.vy += GJ * dt; p.y += p.vy * dt; if (p.y > PISO) { p.y = PISO; p.vy = 0; }
      p.x = Math.max(min, Math.min(max, p.x + p.vx * dt));
    }
    function choque(p) {
      const ce = centro(p), dx = bola.x - ce.x, dy = bola.y - ce.y, d = Math.hypot(dx, dy);
      if (d >= ce.r + R || d === 0) return;
      const nx = dx / d, ny = dy / d; bola.x = ce.x + nx * (ce.r + R); bola.y = ce.y + ny * (ce.r + R);
      // Rebote: sale en la dirección del choque, con la velocidad del jugador sumada; siempre con algo de altura.
      const v = Math.max(620, Math.min(1050, Math.hypot(bola.vx, bola.vy) * .7 + 420));
      bola.vx = nx * v + p.vx * .45; bola.vy = Math.min(ny * v + p.vy * .35, -600); // alcanza para pasar la red alta
      // Hacia el campo rival.
      // Si sale casi vertical, un empujoncito hacia el campo rival.
      if (Math.abs(bola.vx) < 140) bola.vx = -p.lado * 160;
      bola.quieta = false; sonar(420 + Math.random() * 80, .06, 300);
    }
    function punto(gana) {
      gana.puntos++; gana.festeja = 1.2; marcador(); sonar(gana === A ? 660 : 200, .25, gana === A ? 990 : 120);
      cartel(gana === A ? '¡Punto!' : 'Punto de ' + gana.gt, 900, gana === A ? 'var(--oro)' : '');
      if (gana.puntos >= META) { fin = true; setTimeout(cerrar, 1800); cartel(gana === A ? '¡Ganaste ' + A.puntos + ' a ' + B.puntos + '!' : 'Perdiste ' + A.puntos + ' a ' + B.puntos, 1800, gana === A ? 'var(--oro)' : ''); }
      else sacar(gana);
    }
    async function cerrar() { vivo = false; removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('resize', medir); const gane = A.puntos > B.puntos; const otra = await otraVez({ gano: gane, titulo: `${A.puntos} a ${B.puntos}`, detalle: '¿La revancha?' }); caja.remove(); res(otra ? futvoley({ rival: contra, con: yo }) : { gane, yo: A.puntos, rival: B.puntos, con: yo }); }

    let antes = performance.now(), vivo = true;
    const cuadro = ahora => {
      if (!vivo) return;
      let total = Math.min(.05, (ahora - antes) / 1000); antes = ahora;
      // Pasos chicos para que la pelota no atraviese a nadie.
      while (total > 0) {
        const dt = Math.min(.008, total); total -= dt;
        // Vos.
        if (teclas.a || teclas.arrowleft) { usaPuntero = false; A.vx = -VEL * 1.25; } else if (teclas.d || teclas.arrowright) { usaPuntero = false; A.vx = VEL * 1.25; }
        else if (usaPuntero) { const d = objetivoX - A.x; A.vx = Math.abs(d) < 4 ? 0 : Math.sign(d) * Math.min(VEL_YO, Math.abs(d) * 30); } else A.vx = 0;
        ia(B, dt);
        fisicaJugador(A, dt, 40, PALO.x0 - 30); fisicaJugador(B, dt, PALO.x1 + 30, AW - 40);
        A.festeja = Math.max(0, A.festeja - dt); B.festeja = Math.max(0, B.festeja - dt);
        if (pausa > 0) { pausa -= dt; bola.x = saca.x; continue; }
        if (fin) continue;
        if (!bola.quieta) bola.vy += G * dt;
        else bola.vy += G * .35 * dt; // el saque cae despacio
        bola.x += bola.vx * dt; bola.y += bola.vy * dt;
        if (bola.x < R) { bola.x = R; bola.vx = Math.abs(bola.vx) * .9; } if (bola.x > AW - R) { bola.x = AW - R; bola.vx = -Math.abs(bola.vx) * .9; }
        if (bola.y < R) { bola.y = R; bola.vy = Math.abs(bola.vy) * .5; }
        // Palo.
        if (bola.y + R > PALO.top && bola.x + R > PALO.x0 && bola.x - R < PALO.x1) {
          if (bola.y < PALO.top + 6 && bola.vy > 0) { bola.y = PALO.top - R; bola.vy = -Math.abs(bola.vy) * .7; }
          else if (bola.x < 500) { bola.x = PALO.x0 - R; bola.vx = -Math.abs(bola.vx) * .8; } else { bola.x = PALO.x1 + R; bola.vx = Math.abs(bola.vx) * .8; }
          sonar(180, .05);
        }
        choque(A); choque(B);
        if (bola.y > PISO - R) { bola.y = PISO - R; punto(bola.x < 500 ? B : A); }
      }
      dibujar(ahora / 1000);
      requestAnimationFrame(cuadro);
    };
    function dibujar(t) {
      c.clearRect(-ox / esc, -oy / esc, AW + 2 * ox / esc, AH + 2 * oy / esc);
      // Arena (franja de abajo) y línea de la cancha.
      c.fillStyle = 'rgba(236,184,116,.55)'; c.fillRect(-ox / esc, PISO, AW + 2 * ox / esc, AH);
      c.strokeStyle = '#fff8e2'; c.lineWidth = 3; c.beginPath(); c.moveTo(20, PISO + 4); c.lineTo(AW - 20, PISO + 4); c.stroke();
      // Palo con la red chica.
      c.fillStyle = '#28396e'; c.fillRect(PALO.x0, PALO.top, PALO.x1 - PALO.x0, PISO - PALO.top);
      c.fillStyle = '#ffcf53'; c.fillRect(PALO.x0 - 3, PALO.top - 6, PALO.x1 - PALO.x0 + 6, 8);
      // Sombras y jugadores.
      for (const p of [A, B]) {
        const k = Math.max(.4, 1 - (PISO - p.y) / 300); c.fillStyle = `rgba(80,40,30,${.3 * k})`; c.beginPath(); c.ellipse(p.x, PISO + 2, 46 * k, 9 * k, 0, 0, 7); c.fill();
        const im = p.festeja > 0 ? p.f.festejo : p.y < PISO - 4 ? p.f.salto : p.f.suelo;
        if (im.naturalWidth) { const h = p.alto * 1.08, w = h * im.naturalWidth / im.naturalHeight; c.drawImage(im, p.x - w / 2, p.y - h, w, h); }
        c.font = '800 15px system-ui'; c.textAlign = 'center'; c.fillStyle = p === A ? '#ffcf53' : '#f6f1e3'; c.fillText(p === A ? 'VOS' : contra ? contra.gt.toUpperCase() : 'COMPU', p.x, p.y - p.alto * 1.12 - 8);
      }
      // Pelota (y su sombra).
      c.fillStyle = 'rgba(80,40,30,.25)'; c.beginPath(); c.ellipse(bola.x, PISO + 2, 14, 4, 0, 0, 7); c.fill();
      dibujarPelota(c, bola.x, bola.y, R * 1.2, bola.x * .03, 'futvoley');
      if (pausa > 0 && !fin) { c.fillStyle = '#ffcf53'; c.font = '900 18px system-ui'; c.textAlign = 'center'; c.fillText(saca === A ? 'Sacás vos' : 'Saca ' + B.gt, saca.x, 150); }
    }
    requestAnimationFrame(cuadro);
  });
}
