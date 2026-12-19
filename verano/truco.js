// Truco 1 contra 1 contra la compu (zPibu__, Shanniel), sentados a una mesa de playa.
// Escena en capas: fondo (mesa y silla) → el rival sentado → el frente de la mesa (la misma imagen recortada) → las bazas sobre la mesa.
// Mazo español de 40 dibujado en SVG, envido / envido envido / real / falta, "el envido está primero", truco / retruco / vale cuatro,
// irse al mazo y tanteador con fósforos.
import { sonar, cartel } from './verano.js';
import { otraVez } from './reintento.js';

const MESA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3921bfda20/mesa-truco.webp', BORDE = 60; // % de alto donde está el borde de atrás de la mesa
const SENTADOS = { 'zPibu__': [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-3921bfda20/truco-pibu-${n}.webp`) };
const PALOS = ['espada', 'basto', 'oro', 'copa'], NUMS = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12];
const COLOR = { espada: '#2f5fc4', basto: '#2f7a2e', oro: '#c99a12', copa: '#c62f2f' };
const PINTAS = { oro: 0, copa: 1, espada: 2, basto: 3 }; // cortes del marco, como en la baraja española
function poder({ n, p }) {
  if (n === 1 && p === 'espada') return 14; if (n === 1 && p === 'basto') return 13;
  if (n === 7 && p === 'espada') return 12; if (n === 7 && p === 'oro') return 11;
  return { 3: 10, 2: 9, 1: 8, 12: 7, 11: 6, 10: 5, 7: 4, 6: 3, 5: 2, 4: 1 }[n];
}
const valorEnvido = n => (n >= 10 ? 0 : n);
function envido(mano) {
  let mejor = Math.max(...mano.map(c => valorEnvido(c.n)));
  for (const p of PALOS) { const v = mano.filter(c => c.p === p).map(c => valorEnvido(c.n)).sort((a, b) => b - a); if (v.length >= 2) mejor = Math.max(mejor, 20 + v[0] + v[1]); }
  return mejor;
}

// ── Naipes en SVG (60x90) ──
const ICONO = {
  espada: '<path d="M12 1l2.4 4-1.1 12.5h-2.6L9.6 5z" fill="#5b8cf0" stroke="#1d3f8f" stroke-width=".8"/><rect x="6.5" y="17" width="11" height="2.4" rx="1.2" fill="#d9aa2a"/><rect x="10.8" y="19.4" width="2.4" height="4" rx=".8" fill="#7a4a1d"/>',
  basto: '<path d="M9.6 23c-1.4-6.5-.6-13.5.9-19.5.5-2 3.6-2.4 4.1-.1 1.2 6 .9 13-.7 19.6z" fill="#4c9b3a" stroke="#1f5a1b" stroke-width=".8"/><circle cx="12.6" cy="8" r="1.1" fill="#1f5a1b"/><circle cx="11.6" cy="13" r="1.1" fill="#1f5a1b"/><circle cx="12.4" cy="18" r="1.1" fill="#1f5a1b"/>',
  oro: '<circle cx="12" cy="12" r="9" fill="#f0c43a" stroke="#9a6d08" stroke-width="1"/><circle cx="12" cy="12" r="5.6" fill="none" stroke="#b07f0c" stroke-width="1.4"/><circle cx="12" cy="12" r="1.8" fill="#b07f0c"/>',
  copa: '<path d="M5 3h14c0 6.8-2.8 10-7 10S5 9.8 5 3z" fill="#e0453f" stroke="#8a1a1a" stroke-width=".8"/><rect x="10.8" y="13" width="2.4" height="5" fill="#a52020"/><rect x="7.5" y="18" width="9" height="2.6" rx="1.3" fill="#a52020"/>',
};
const PIPS = {
  2: [[30, 25], [30, 65]], 3: [[30, 21], [30, 45], [30, 69]], 4: [[19, 25], [41, 25], [19, 65], [41, 65]],
  5: [[19, 23], [41, 23], [30, 45], [19, 67], [41, 67]], 6: [[19, 21], [41, 21], [19, 45], [41, 45], [19, 69], [41, 69]],
  7: [[19, 20], [41, 20], [30, 32.5], [19, 45], [41, 45], [19, 70], [41, 70]],
};
const icono = (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-12 -12)">${ICONO[p]}</g>`;
function figura(n, p) { // sota (10), caballo (11) y rey (12)
  const c = COLOR[p], piel = '#f2c9a0';
  const cuerpo = `<path d="M18 78 L22 47 Q30 41 38 47 L42 78 Z" fill="${c}"/><path d="M22 47 Q30 53 38 47" fill="none" stroke="#0003" stroke-width="1.5"/><circle cx="30" cy="35" r="7" fill="${piel}" stroke="#5a3a1a" stroke-width=".8"/>`;
  const extra = n === 12 ? '<path d="M22 29 l2-8 3 4 3-6 3 6 3-4 2 8z" fill="#f0c43a" stroke="#9a6d08" stroke-width=".8"/>'
    : n === 11 ? `<path d="M23 29 q7-9 14 0z" fill="${c}"/><path d="M44 72 q8-14 2-26 q-6-6-10 2 l3 6 q4 4 2 12z" fill="#8a5a2b" stroke="#4a2a10" stroke-width=".8"/>`
    : '<path d="M23 30 q7-7 14 0 l-1-3 q-6-5-12 0z" fill="#3a2a1a"/>';
  return `<rect x="11" y="13" width="38" height="64" rx="3" fill="${c}18"/>${cuerpo}${extra}${icono(p, 30, 60, .62)}`;
}
function naipeSVG(c) {
  if (!c) return `<svg viewBox="0 0 60 90"><rect x="1" y="1" width="58" height="88" rx="6" fill="#1f3a8a" stroke="#e7c35a" stroke-width="2"/><rect x="6" y="6" width="48" height="78" rx="3" fill="none" stroke="#e7c35a" stroke-width="1"/><path d="M6 6 L54 84 M54 6 L6 84" stroke="#2f55b8" stroke-width="6"/><circle cx="30" cy="45" r="10" fill="#1f3a8a" stroke="#e7c35a" stroke-width="1.4"/><text x="30" y="49.5" font-size="11" font-weight="900" fill="#e7c35a" text-anchor="middle" font-family="system-ui">TS</text></svg>`;
  const col = COLOR[c.p]; let marco = `<rect x="4.5" y="4.5" width="51" height="81" rx="3" fill="none" stroke="${col}" stroke-width="1.6"/>`;
  for (let i = 0; i < PINTAS[c.p]; i++) { const x = 22 + i * 6; marco += `<rect x="${x}" y="3" width="3" height="3.2" fill="#fbf6e9"/><rect x="${x}" y="83.8" width="3" height="3.2" fill="#fbf6e9"/>`; }
  const centro = c.n === 1 ? icono(c.p, 30, 45, 1.75) : c.n <= 7 ? PIPS[c.n].map(([x, y]) => icono(c.p, x, y, .6)).join('') : figura(c.n, c.p);
  const num = `<text x="9" y="15.5" font-size="11.5" font-weight="900" fill="${col}" font-family="system-ui">${c.n}</text>`;
  return `<svg viewBox="0 0 60 90"><rect x="1" y="1" width="58" height="88" rx="6" fill="#fbf6e9" stroke="#cbbf9e" stroke-width="1.2"/>${marco}${centro}${num}<g transform="rotate(180 30 45)">${num}</g></svg>`;
}
const nombreCarta = c => `${c.n} de ${c.p}`;
function fosforos(n) { // grupos de cinco: cuadrado y diagonal
  let s = ''; for (let g = 0; g < Math.ceil(n / 5); g++) {
    const k = Math.min(5, n - g * 5), l = [[2, 2, 2, 18], [2, 2, 18, 2], [18, 2, 18, 18], [2, 18, 18, 18], [3, 17, 17, 3]].slice(0, k);
    s += `<svg viewBox="0 0 20 20" class="fosforo">${l.map(([a, b, c2, d]) => `<line x1="${a}" y1="${b}" x2="${c2}" y2="${d}"/>`).join('')}</svg>`;
  } return s;
}
const FRASES = { quiero: ['Quiero.', 'Dale, quiero.', 'Vamos.'], noquiero: ['No quiero.', 'Esta no.', 'Pasá.'], gano: ['Esa es mía.', 'Mía.', '¿Viste?'], pierdo: ['Bien jugada.', 'Uh.', 'Tenías esa…'] };
const azar = l => l[Math.floor(Math.random() * l.length)];

export function truco({ rival = 'zPibu__', cara = '', meta = 10 } = {}) {
  return new Promise(res => {
    const sentado = SENTADOS[rival];
    const caja = document.createElement('div'); caja.className = 'jueguito truco';
    caja.innerHTML = `<div class="t-escena" style="--borde:${BORDE}%">
        <img class="t-fondo" src="${MESA}" alt="">
        <img class="t-rival ${sentado ? 'sentado' : 'de-pie'}" src="${sentado ? sentado[0] : cara}" alt="${rival}">
        <img class="t-frente" src="${MESA}" alt="">
        <div class="t-globo" hidden></div>
        <div class="t-mesa">${[0, 1, 2].map(i => `<div class="t-baza" data-i="${i}"><div class="t-lugar el"></div><div class="t-lugar yo"></div></div>`).join('')}</div>
      </div>
      <div class="t-tanteador"><div class="t-fila-pts"><b>Vos</b><span class="t-pal t-pal-yo"></span><i class="t-yo">0</i></div><div class="t-fila-pts"><b>${rival}</b><span class="t-pal t-pal-el"></span><i class="t-el">0</i></div><small>Truco a ${meta}</small></div>
      <div class="t-info"><span class="t-turno"></span><span class="t-estado"></span><span class="t-envido" hidden></span></div>
      <div class="t-mano-yo"></div>
      <div class="t-botones"></div>`;
    document.querySelector('#escena').appendChild(caja);
    const $ = s => caja.querySelector(s), espera = ms => new Promise(r => setTimeout(r, ms));
    const pts = { yo: 0, el: 0 }, otro = q => (q === 'yo' ? 'el' : 'yo');
    let manoYo = Math.random() < .5;
    // Gestos del rival sentado: 0 canchero, 1 pensando, 2 festejando.
    const gesto = k => { if (sentado) $('.t-rival').src = sentado[k]; };
    const decir = async (txt, ms = 1200, k) => { const g = $('.t-globo'); if (k != null) gesto(k); g.textContent = txt; g.hidden = false; g.classList.remove('pop'); void g.offsetWidth; g.classList.add('pop'); sonar(300, .08, 420); await espera(ms); g.hidden = true; if (k != null) gesto(0); };
    const estadoTxt = t => { $('.t-estado').textContent = t; };
    const turno = q => { const t = $('.t-turno'); t.textContent = q === 'yo' ? 'Te toca' : q === 'el' ? 'Piensa ' + rival : ''; t.className = 't-turno ' + (q || ''); gesto(q === 'el' ? 1 : 0); };
    const marcador = () => { $('.t-yo').textContent = pts.yo; $('.t-el').textContent = pts.el; $('.t-pal-yo').innerHTML = fosforos(pts.yo); $('.t-pal-el').innerHTML = fosforos(pts.el); };
    const termino = () => pts.yo >= meta || pts.el >= meta;
    const sumar = (quien, n, porque) => { pts[quien] = Math.min(meta, pts[quien] + n); marcador(); cartel(`${quien === 'yo' ? '+' + n + ' para vos' : '+' + n + ' para ' + rival} · ${porque}`, 1500, quien === 'yo' ? 'var(--oro)' : ''); sonar(quien === 'yo' ? 660 : 220, .12, quien === 'yo' ? 990 : 160); if (quien === 'el') { gesto(2); setTimeout(() => gesto(0), 1400); } };
    marcador();

    let resolverAccion = null;
    const accion = () => new Promise(r => { resolverAccion = r; });
    const responder = v => { const r = resolverAccion; resolverAccion = null; r?.(v); };
    const botones = lista => { const b = $('.t-botones'); b.replaceChildren(); for (const [t, v, cls] of lista) { const x = document.createElement('button'); x.type = 'button'; x.textContent = t; if (cls) x.className = cls; x.onclick = () => responder(v); b.appendChild(x); } };

    async function jugarMano() {
      const mazo = PALOS.flatMap(p => NUMS.map(n => ({ n, p }))).sort(() => Math.random() - .5);
      const yo = mazo.slice(0, 3), el = mazo.slice(3, 6);
      const envYo = envido(yo), envEl = envido(el);
      const bazas = [{}, {}, {}], ganadas = [];
      let nivel = 1, llave = null, envJugado = false, fin = null, baza = 0;
      const mano = manoYo ? 'yo' : 'el';
      caja.querySelectorAll('.t-lugar').forEach(l => l.replaceChildren()); caja.querySelectorAll('.t-baza').forEach(b => b.className = 't-baza');
      // Tirar una carta a la mesa: cae girada al azar, con animación desde su lado.
      const tirar = (q, c) => {
        bazas[baza][q] = c; const l = caja.querySelector(`.t-baza[data-i="${baza}"] .t-lugar.${q}`);
        const d = document.createElement('div'); d.className = 'naipe cae-' + q; d.style.setProperty('--giro', (Math.random() * 16 - 8).toFixed(1) + 'deg'); d.innerHTML = naipeSVG(c); d.setAttribute('aria-label', nombreCarta(c));
        l.replaceChildren(d); sonar(q === 'yo' ? 260 : 220, .05, 120);
      };
      const pintarMano = () => {
        $('.t-mano-yo').innerHTML = yo.map((c, i) => `<button type="button" class="t-carta" data-i="${i}" style="--k:${i - (yo.length - 1) / 2}" aria-label="Jugar ${nombreCarta(c)}"><div class="naipe">${naipeSVG(c)}</div></button>`).join('');
        caja.querySelectorAll('.t-carta').forEach(b => b.onclick = () => responder({ carta: +b.dataset.i }));
      };
      const envDisponible = q => !envJugado && nivel === 1 && baza === 0 && !bazas[0][q];
      const mostrarEnvido = () => { const e = $('.t-envido'); e.hidden = !envDisponible('yo'); e.textContent = 'Tu envido: ' + envYo; };
      pintarMano(); estadoTxt(manoYo ? 'Sos mano.' : `Es mano ${rival}.`); mostrarEnvido();

      const chance = () => { // qué tan probable ve la compu ganar la mano
        const g = ganadas.filter(x => x === 'el').length, p = ganadas.filter(x => x === 'yo').length;
        const r = el.map(poder).sort((a, b) => b - a), top = r[0] || 0, seg = r[1] || 0;
        let h = .5 + (g - p) * .22 + (top - 9) * .05 + (seg - 6) * .02;
        const tuya = bazas[baza]?.yo; if (tuya) h += el.some(c => poder(c) > poder(tuya)) ? .15 : -.2;
        return Math.max(0, Math.min(1, h));
      };

      // ── Envido ──
      const NOMBRE_E = { envido: 'Envido', real: 'Real envido', falta: 'Falta envido' };
      const valorCadena = c => c.includes('falta') ? meta - Math.max(pts.yo, pts.el) : c.reduce((s, x) => s + (x === 'real' ? 3 : 2), 0);
      const subidas = c => { const o = []; if (c.includes('falta')) return o; if (c.filter(x => x === 'envido').length < 2 && !c.includes('real')) o.push('envido'); if (!c.includes('real')) o.push('real'); o.push('falta'); return o; };
      async function cantarEnvido(quien, tipo) {
        envJugado = true; mostrarEnvido();
        const cadena = [tipo]; let canta = quien;
        while (true) {
          const nom = cadena.length > 1 && cadena.at(-1) === 'envido' ? 'Envido envido' : NOMBRE_E[cadena.at(-1)];
          let r;
          if (canta === 'yo') {
            gesto(1); await espera(600);
            const v = valorCadena(cadena), umbral = cadena.at(-1) === 'falta' ? 30 : 24 + Math.min(5, v - 2), sube = subidas(cadena);
            if (envEl >= 31 && sube.length && Math.random() < .55) r = sube.includes('real') ? 'real' : sube.at(-1);
            else r = envEl >= umbral || (envEl >= umbral - 3 && Math.random() < .3) ? 'si' : 'no';
            await decir(r === 'si' ? azar(FRASES.quiero) : r === 'no' ? azar(FRASES.noquiero) : NOMBRE_E[r] + '!', 1000, r === 'no' ? 0 : 2);
          } else {
            await decir(nom + '!', 1100, 2); estadoTxt(`${rival} cantó ${nom.toLowerCase()}. Tu envido: ${envYo}.`); turno('yo');
            botones([['Quiero', 'si', 'principal'], ['No quiero', 'no'], ...subidas(cadena).map(s => [NOMBRE_E[s], s])]);
            r = await accion(); botones([]);
          }
          if (r === 'no') { sumar(canta, cadena.length === 1 ? 1 : valorCadena(cadena.slice(0, -1)), nom + ' no querido'); return; }
          if (r === 'si') break;
          cadena.push(r); canta = otro(canta);
        }
        const v = valorCadena(cadena), gana = envYo > envEl ? 'yo' : envEl > envYo ? 'el' : mano;
        if (mano === 'el') { await decir(`Tengo ${envEl}.`, 1100); await decir(gana === 'yo' ? `¿${envYo}? Son buenas.` : 'Son mejores.', 1000); }
        else { estadoTxt(`Cantaste ${envYo}.`); await espera(600); await decir(gana === 'el' ? `${envEl} son mejores.` : 'Son buenas.', 1200, gana === 'el' ? 2 : 0); }
        estadoTxt(`Envido: vos ${envYo}, ${rival} ${envEl}.`);
        sumar(gana, v, cadena.includes('falta') ? 'falta envido' : 'envido');
      }

      // ── Truco ──
      const NOMBRE_T = { 2: 'Truco', 3: 'Retruco', 4: 'Vale cuatro' };
      async function cantarTruco(quien) {
        let canta = quien, nuevo = nivel + 1;
        while (true) {
          let r;
          if (canta === 'yo') {
            gesto(1); await espera(600);
            if (envDisponible('el') && envEl >= 27) { await decir('¡El envido está primero!', 1100, 2); await cantarEnvido('el', envEl >= 31 ? 'real' : 'envido'); if (termino()) return; }
            const h = chance();
            r = h > .78 && nuevo < 4 && Math.random() < .6 ? 'sube' : (h > .3 + nuevo * .06 || Math.random() < .12 ? 'si' : 'no');
            await decir(r === 'si' ? azar(FRASES.quiero) : r === 'no' ? azar(FRASES.noquiero) : 'Quiero… ¡' + NOMBRE_T[nuevo + 1] + '!', 1100, r === 'no' ? 0 : 2);
          } else {
            await decir('¡' + NOMBRE_T[nuevo] + '!', 1000, 2); turno('yo');
            while (true) {
              estadoTxt(`${rival} cantó ${NOMBRE_T[nuevo].toLowerCase()}.`);
              const ops = [['Quiero', 'si', 'principal'], ['No quiero', 'no']];
              if (nuevo < 4) ops.push([NOMBRE_T[nuevo + 1], 'sube']);
              if (envDisponible('yo')) ops.push(['El envido está primero', 'env']);
              botones(ops); r = await accion(); botones([]);
              if (r !== 'env') break;
              botones([['Envido', 'envido'], ['Real envido', 'real'], ['Falta envido', 'falta']]); const t = await accion(); botones([]);
              await cantarEnvido('yo', t); if (termino()) return;
            }
          }
          if (r === 'no') { fin = { gana: canta, pts: nivel, por: NOMBRE_T[nuevo] + ' no querido' }; return; }
          nivel = nuevo; llave = otro(canta);
          if (r === 'si') { estadoTxt(`${NOMBRE_T[nivel]} querido: la mano vale ${nivel}.`); mostrarEnvido(); return; }
          canta = otro(canta); nuevo = nivel + 1;
        }
      }

      // ── Turnos ──
      async function turnoEl() {
        turno('el'); await espera(700);
        if (envDisponible('el')) {
          const f = Math.random();
          if (envEl >= 31 && f < .75) { await cantarEnvido('el', pts.yo >= meta - 4 || f < .2 ? 'falta' : 'real'); if (termino()) return; }
          else if ((envEl >= 27 && f < .7) || (envEl <= 20 && f < .06)) { await cantarEnvido('el', 'envido'); if (termino()) return; }
        }
        if (nivel < 4 && llave !== 'yo') { const h = chance(); if (h > .66 || (h > .4 && Math.random() < .12)) { await cantarTruco('el'); if (fin || termino()) return; } }
        const orden = el.map((c, i) => [i, poder(c)]).sort((a, b) => a[1] - b[1]), tuya = bazas[baza].yo;
        let i;
        if (tuya) { const gana = orden.find(([, v]) => v > poder(tuya)), empata = orden.find(([, v]) => v === poder(tuya)); i = (gana || (ganadas[0] === 'el' && empata) || orden[0])[0]; }
        else if (baza === 0) i = (orden.filter(([, v]) => v >= 9).length >= 2 ? orden[0] : orden[Math.floor(orden.length / 2)])[0];
        else i = orden.at(-1)[0];
        gesto(0); tirar('el', el.splice(i, 1)[0]);
      }
      async function turnoYo() {
        turno('yo'); mostrarEnvido();
        while (true) {
          const ops = [];
          if (envDisponible('yo')) ops.push(['Envido', 'envido'], ['Real envido', 'real'], ['Falta envido', 'falta']);
          if (nivel < 4 && llave !== 'el') ops.push([NOMBRE_T[nivel + 1], 'truco']);
          ops.push(['Me voy al mazo', 'mazo']);
          botones(ops); estadoTxt(bazas[baza].el ? 'Tirá una carta para responder.' : 'Tirá una carta.');
          caja.classList.add('mi-turno'); const r = await accion(); caja.classList.remove('mi-turno'); botones([]);
          if (r === 'mazo') { fin = { gana: 'el', pts: nivel + (envDisponible('yo') ? 1 : 0), por: 'te fuiste al mazo' }; return; }
          if (['envido', 'real', 'falta'].includes(r)) { await cantarEnvido('yo', r); if (termino()) return; continue; }
          if (r === 'truco') { await cantarTruco('yo'); if (fin || termino()) return; continue; }
          tirar('yo', yo.splice(r.carta, 1)[0]); pintarMano(); mostrarEnvido(); return;
        }
      }
      const ganadorMano = () => {
        const [a, b, c] = ganadas, n = q => ganadas.filter(x => x === q).length;
        if (n('yo') >= 2) return 'yo'; if (n('el') >= 2) return 'el';
        if (ganadas.length >= 2) { if (a === 'parda' && b !== 'parda') return b; if (a !== 'parda' && b === 'parda') return a; }
        if (ganadas.length === 3) return c === 'parda' ? (a !== 'parda' ? a : mano) : c;
        return null;
      };

      let empieza = mano;
      for (baza = 0; baza < 3 && !fin && !termino(); baza++) {
        for (const q of [empieza, otro(empieza)]) { if (fin || termino()) break; await (q === 'yo' ? turnoYo() : turnoEl()); await espera(450); }
        if (fin || termino()) break;
        const a = poder(bazas[baza].yo), b = poder(bazas[baza].el), g = a > b ? 'yo' : b > a ? 'el' : 'parda';
        ganadas.push(g); turno('');
        caja.querySelector(`.t-baza[data-i="${baza}"]`).classList.add('g-' + g);
        estadoTxt(g === 'parda' ? 'Parda.' : g === 'yo' ? 'Ganaste la baza.' : `La baza es de ${rival}.`);
        if (g !== 'parda') { decir(azar(g === 'el' ? FRASES.gano : FRASES.pierdo), 900, g === 'el' ? 2 : 1); empieza = g; }
        await espera(1100);
        const w = ganadorMano(); if (w) fin = { gana: w, pts: nivel, por: nivel > 1 ? NOMBRE_T[nivel].toLowerCase() : 'la mano' };
      }
      turno('');
      if (fin && !termino()) { sumar(fin.gana, fin.pts, fin.por); if (el.length) estadoTxt(`${rival} tenía ${el.map(nombreCarta).join(' y ')}.`); }
      await espera(1800);
    }

    (async () => {
      while (!termino()) { await jugarMano(); manoYo = !manoYo; }
      const gane = pts.yo >= meta;
      await decir(gane ? '¡Me ganaste! Tomá, te la ganaste.' : 'Te gané. Volvé cuando quieras.', 1900, gane ? 1 : 2);
      const otra = await otraVez({ gano: gane, titulo: `${pts.yo} a ${pts.el}`, detalle: `Se juega a ${meta}. ¿La revancha?` }); caja.remove(); res(otra ? truco({ rival, cara, meta }) : { gane, yo: pts.yo, el: pts.el });
    })();
  });
}
