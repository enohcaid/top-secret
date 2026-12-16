// Desborde (el juego de gualichoo, extremo derecho): corrés por la banda con la pelota al pie y esquivás a los defensores
// cambiando de carril (tocá arriba o abajo del jugador, o W/S, flechas). Si esquivás justo al lado de uno, sale una gambeta.
// Después de pasar a `meta` defensores llegás al fondo: tocá en el momento justo para tirarle el centro a fedeavv9.
// Devuelve { gane, pasados, perdidas, perfecto }.
import { sonar, cartel } from './verano.js';
import { dibujarPelota } from './pelota.js';
import { otraVez } from './reintento.js';

const AW = 1000, AH = 560, CARRIL = [372, 440, 508], X = 250, VIDAS = 3;
const FRAMES = [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-9a0e7c6cf0/lugar-gualichoo-${n}.webp`);
const img = s => Object.assign(new Image(), { src: s });
const DEF = ['m-def-1', 'm-def-2', 'm-def-barrida'].map(n => img(`https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-9a0e7c6cf0/${n}.webp`));

export function desborde({ titulo = 'Desborde', meta = 8, record = null } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito desborde';
    caja.innerHTML = `<div class="jueguito-tit"><b>${titulo}</b> · gambeteados <span class="d-ok">0</span>${isFinite(meta) ? '/' + meta : ''} · pelotas perdidas <span class="d-mal">0</span>/${VIDAS}</div><canvas></canvas>`;
    document.querySelector('#escena').appendChild(caja);
    const cv = caja.querySelector('canvas'), c = cv.getContext('2d');
    const ok = caja.querySelector('.d-ok'), mal = caja.querySelector('.d-mal');
    let esc = 1, ox = 0, oy = 0;
    const medir = () => { const d = Math.min(2, devicePixelRatio), W = caja.clientWidth, H = caja.clientHeight; cv.width = W * d; cv.height = H * d; esc = Math.min(W / AW, H / AH); ox = (W - AW * esc) / 2; oy = (H - AH * esc) / 2; c.setTransform(d * esc, 0, 0, d * esc, d * ox, d * oy); };
    medir(); addEventListener('resize', medir);
    const F = FRAMES.map(img);

    const yo = { carril: 1, y: CARRIL[1], gambeta: 0, golpe: 0, inmune: 0 };
    const rivales = []; let prox = 1.2, pasados = 0, perdidas = 0, vel = 380, recorrido = 0, fase = 'correr', vivo = true;
    const centro = { aguja: 0, dir: 1, zona: [.62, .78], t: 0, listo: false, resultado: null };
    let t = 0;

    // ── Controles ──
    function mover(d) {
      if (fase !== 'correr') return;
      const n = Math.max(0, Math.min(2, yo.carril + d)); if (n === yo.carril) return;
      yo.carril = n; sonar(340 + n * 60, .04, 420);
      // ¿Esquivó justo? Un defensor en el carril que dejó, muy cerca: gambeta.
      const cerca = rivales.find(r => !r.pasado && r.carril === yo.carril - d && r.x - X > 20 && r.x - X < 150);
      if (cerca) { yo.gambeta = .4; cerca.gambeteado = true; cartel(['¡Bicicleta!', '¡Caño!', '¡Elástica!', '¡Sombrerito!'][Math.random() * 4 | 0], 600, 'var(--oro)'); sonar(660, .08, 990); }
    }
    function tocarCentro() {
      if (fase !== 'centro' || !centro.listo || centro.resultado) return;
      const bien = centro.aguja >= centro.zona[0] && centro.aguja <= centro.zona[1];
      centro.resultado = bien ? 'gol' : 'largo'; centro.t = 0; sonar(bien ? 520 : 200, .1, bien ? 780 : 140);
    }
    const aLogico = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left - ox) / esc, y: (e.clientY - r.top - oy) / esc }; };
    cv.addEventListener('pointerdown', e => {
      if (fase === 'centro') return tocarCentro();
      const p = aLogico(e); mover(p.y < yo.y - 50 ? -1 : 1);
    });
    const kd = e => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'w'].includes(k)) { e.preventDefault(); mover(-1); }
      else if (['arrowdown', 's'].includes(k)) { e.preventDefault(); mover(1); }
      else if ([' ', 'enter'].includes(k)) { e.preventDefault(); tocarCentro(); }
    };
    addEventListener('keydown', kd);
    if (location.search.includes('prueba')) window.__db = { yo, rivales, centro, X, get fase() { return fase; }, mover, tocarCentro };

    function terminar(gane) {
      if (!vivo) return; vivo = false;
      setTimeout(async () => { removeEventListener('resize', medir); removeEventListener('keydown', kd); const otra = await otraVez({ gano: gane, siempre: !isFinite(meta), titulo: `${pasados} gambeteado${pasados === 1 ? '' : 's'}`, detalle: isFinite(meta) ? (pasados >= meta ? 'Faltó meter el centro.' : `La meta es ${meta} y meter el centro.`) : '', record, n: pasados }); caja.remove(); res(otra ? desborde({ titulo, meta, record }) : { gane, pasados, perdidas, perfecto: gane && perdidas === 0 }); }, 1700);
    }

    // ── Lógica ──
    function paso(dt) {
      t += dt; yo.gambeta = Math.max(0, yo.gambeta - dt); yo.golpe = Math.max(0, yo.golpe - dt); yo.inmune = Math.max(0, yo.inmune - dt);
      yo.y += (CARRIL[yo.carril] - yo.y) * Math.min(1, dt * 14);
      if (fase === 'correr' || fase === 'llegando') {
        vel = Math.min(640, 380 + pasados * 26); recorrido += vel * dt;
        if (fase === 'correr' && pasados + rivales.filter(r => !r.pasado).length < meta) {
          prox -= dt;
          if (prox <= 0) {
            // A veces vienen de a dos (siempre queda un carril libre).
            const libres = [0, 1, 2].sort(() => Math.random() - .5), dos = pasados >= 3 && Math.random() < .35;
            for (const k of libres.slice(0, dos ? 2 : 1)) rivales.push({ x: AW + 60 + Math.random() * 40, carril: k, propia: 40 + Math.random() * 120, barrida: pasados >= 2 && Math.random() < .3, fase: Math.random() * 6 });
            prox = Math.max(.55, 1.35 - pasados * .07) + Math.random() * .4;
          }
        }
        for (const r of rivales) {
          r.x -= (vel + r.propia * (r.barrida ? 1.8 : 1)) * dt;
          if (!r.pasado && r.carril === yo.carril && Math.abs(r.x - X) < 42 && !yo.inmune) {
            r.pasado = true; r.robo = true; perdidas++; mal.textContent = perdidas; yo.golpe = .5; yo.inmune = 1.1;
            sonar(150, .25, 80); cartel('¡Te la sacaron!', 800);
            if (perdidas >= VIDAS) { fase = 'fin'; cartel(isFinite(meta) ? 'Te quedaste sin pelotas' : `${pasados} gambeteados`, 1500, isFinite(meta) ? '' : 'var(--oro)'); return terminar(false); }
          }
          if (!r.pasado && r.x < X - 50) { r.pasado = true; pasados++; ok.textContent = pasados; sonar(440 + pasados * 30, .05, 600); }
        }
        for (let i = rivales.length - 1; i >= 0; i--) if (rivales[i].x < -80) rivales.splice(i, 1);
        if (fase === 'correr' && pasados >= meta) { fase = 'llegando'; cartel('¡Llegaste al fondo! Tirá el centro', 1400, 'var(--oro)'); }
        if (fase === 'llegando' && !rivales.some(r => !r.pasado || r.x > X - 50)) { fase = 'centro'; centro.t = 0; }
      } else if (fase === 'centro') {
        centro.t += dt;
        if (!centro.resultado) { centro.listo = centro.t > .5; centro.aguja += centro.dir * dt * 1.05; if (centro.aguja > 1) { centro.aguja = 1; centro.dir = -1; } if (centro.aguja < 0) { centro.aguja = 0; centro.dir = 1; } }
        else if (centro.t > .9 && vivo) {
          const gol = centro.resultado === 'gol';
          cartel(gol ? '¡Gol de fedeavv9! Centro de gualichoo' : 'El centro se fue largo', 1600, gol ? 'var(--oro)' : '');
          if (gol) [784, 988, 1175].forEach((hz, i) => setTimeout(() => sonar(hz, .16, hz), i * 110));
          terminar(gol);
        }
      }
    }

    // ── Dibujo ──
    function cancha() {
      const x0 = -ox / esc, w = AW + 2 * ox / esc;
      // Arena con las líneas de la cancha de fútbol playa que pasan.
      const g = c.createLinearGradient(0, 300, 0, AH); g.addColorStop(0, 'rgba(236,190,120,.35)'); g.addColorStop(1, 'rgba(226,170,100,.75)');
      c.fillStyle = g; c.fillRect(x0, 300, w, AH);
      c.strokeStyle = 'rgba(255,248,226,.85)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, 540); c.lineTo(x0 + w, 540); c.stroke(); // la línea de banda
      c.lineWidth = 2; c.strokeStyle = 'rgba(255,248,226,.35)';
      for (let k = 0; k < 8; k++) { const x = ((k * 180 - recorrido * .6) % 1440 + 1440) % 1440 - 120; c.beginPath(); c.moveTo(x, 320); c.lineTo(x - 40, 540); c.stroke(); } // marcas de la arena
      // Banderines de la línea de fondo cuando llega.
      if (fase === 'centro') { const fx = 860; c.fillStyle = '#ffcf53'; c.fillRect(fx, 470, 4, 70); c.beginPath(); c.moveTo(fx + 4, 470); c.lineTo(fx + 30, 480); c.lineTo(fx + 4, 492); c.fill(); }
    }
    // Defensores de playa (ilustración): dos cuadros de carrera hacia la izquierda, o la barrida levantando arena.
    function defensor(r) {
      const s = .82 + r.carril * .09, y = CARRIL[r.carril], x = r.x;
      c.fillStyle = 'rgba(80,40,30,.28)'; c.beginPath(); c.ellipse(x, y + 2, (r.barrida ? 52 : 34) * s, 7 * s, 0, 0, 7); c.fill();
      const im = r.barrida ? DEF[2] : DEF[Math.floor(t * 9 + r.fase) % 2];
      if (!im.naturalWidth) return;
      const h = (r.barrida ? 78 : 140) * s, w = h * im.naturalWidth / im.naturalHeight;
      if (r.robo) c.filter = 'brightness(1.15) saturate(1.3)';
      c.drawImage(im, x - w * (r.barrida ? .4 : .5), y + 4 * s - h, w, h);
      c.filter = 'none';
    }
    function jugador() {
      const s = .82 + yo.carril * .09, y = yo.y, h = 168 * s;
      const fr = fase === 'centro' && centro.resultado === 'gol' && centro.t > .5 ? F[2] : yo.gambeta > 0 ? F[1] : F[0];
      const bote = fase === 'centro' ? 0 : Math.abs(Math.sin(t * 11)) * 6;
      c.fillStyle = 'rgba(80,40,30,.3)'; c.beginPath(); c.ellipse(X, y + 2, 44 * s, 9 * s, 0, 0, 7); c.fill();
      c.globalAlpha = yo.inmune > 0 && Math.floor(t * 12) % 2 ? .45 : 1;
      if (fr.naturalWidth) { const w = h * fr.naturalWidth / fr.naturalHeight; c.drawImage(fr, X - w / 2, y - h - bote, w, h); }
      else { c.fillStyle = '#0d1a30'; c.fillRect(X - 18, y - h, 36, h); }
      c.globalAlpha = 1;
      // La pelota, pegada al pie (si no se la sacaron).
      if (fase !== 'centro' && yo.golpe <= 0) dibujarPelota(c, X + 46 * s, y - 12 * s, 14 * s, t * 9);
    }
    function barraCentro() {
      const x0 = 300, w = 400, y0 = 150;
      // El 9 esperando en el área.
      c.fillStyle = 'rgba(13,26,48,.82)'; c.beginPath(); c.roundRect(x0 - 20, y0 - 70, w + 40, 130, 16); c.fill();
      c.fillStyle = '#ffcf53'; c.font = '900 20px system-ui'; c.textAlign = 'center';
      c.fillText(centro.resultado ? (centro.resultado === 'gol' ? '¡Cabezazo de fedeavv9!' : 'Se fue largo…') : 'Tocá cuando la aguja esté en la zona dorada', x0 + w / 2, y0 - 36);
      c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(x0, y0, w, 22);
      c.fillStyle = '#ffcf53'; c.fillRect(x0 + w * centro.zona[0], y0, w * (centro.zona[1] - centro.zona[0]), 22);
      c.fillStyle = '#fff'; c.fillRect(x0 + w * centro.aguja - 3, y0 - 8, 6, 38);
      if (centro.resultado) { // la pelota volando hacia el área
        const k = Math.min(1, centro.t / .8), bx = X + 50 + (centro.resultado === 'gol' ? 560 : 720) * k, by = yo.y - 20 - Math.sin(k * Math.PI) * 220;
        dibujarPelota(c, bx, by, 14, t * 12);
      }
    }

    let antes = performance.now();
    const cuadro = ahora => {
      if (!caja.isConnected) return;
      let total = Math.min(.05, (ahora - antes) / 1000); antes = ahora;
      while (total > 0) { const dt = Math.min(.01, total); total -= dt; paso(dt); }
      c.clearRect(-ox / esc, -oy / esc, AW + 2 * ox / esc, AH + 2 * oy / esc);
      cancha();
      // De atrás para adelante: el carril de arriba es el más lejano.
      const todos = [...rivales.map(r => ({ y: CARRIL[r.carril], f: () => defensor(r) })), { y: yo.y + .5, f: jugador }].sort((a, b) => a.y - b.y);
      for (const o of todos) o.f();
      if (fase === 'centro') barraCentro();
      if (t < 2.4 && fase === 'correr') { c.fillStyle = '#ffcf53'; c.font = '800 18px system-ui'; c.textAlign = 'center'; c.fillText('Tocá arriba o abajo del jugador para cambiar de carril', AW / 2, 120); }
      requestAnimationFrame(cuadro);
    };
    requestAnimationFrame(cuadro);
  });
}
