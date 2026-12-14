// Truco 1 contra 1 a 10 puntos contra la compu (zPibu__). Mazo español de 40, envido / real envido, truco / retruco / vale cuatro, irse al mazo.
import { sonar, cartel } from './verano.js';

const PALOS = ['espada', 'basto', 'oro', 'copa'], NUMS = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12];
// Jerarquía del truco (más alto = mejor).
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
// Dibujo de los palos (SVG simple).
const ICONO = {
  espada: '<path d="M12 2l2.2 3.5-1 11h-2.4l-1-11z" fill="#3d6fd9"/><rect x="7" y="16" width="10" height="2.2" rx="1" fill="#c9a227"/><rect x="11" y="18" width="2" height="4" fill="#7a4a1d"/>',
  basto: '<path d="M10 22c-1-6 0-12 1-17 .3-1.6 3-2 3.4 0 .9 5 .8 11-.4 17z" fill="#3c8c3a"/><circle cx="12.5" cy="9" r="1" fill="#245a22"/><circle cx="12" cy="14" r="1" fill="#245a22"/>',
  oro: '<circle cx="12" cy="12" r="8" fill="#e7b928"/><circle cx="12" cy="12" r="5" fill="none" stroke="#a87b10" stroke-width="1.6"/>',
  copa: '<path d="M6 4h12c0 6-2.5 9-6 9s-6-3-6-9z" fill="#d23c3c"/><rect x="11" y="13" width="2" height="5" fill="#a52020"/><rect x="8" y="18" width="8" height="2.2" rx="1" fill="#a52020"/>',
};
const carta = (c, tapada = false) => tapada ? '<div class="naipe tapado"></div>'
  : `<div class="naipe ${c.p}"><b>${c.n}</b><svg viewBox="0 0 24 24">${ICONO[c.p]}</svg><b class="abajo">${c.n}</b></div>`;

export function truco({ rival = 'zPibu__', cara = '', meta = 10 } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito truco';
    caja.innerHTML = `<div class="jueguito-tit"><b>Truco</b> a ${meta} · <b>Vos</b> <span class="t-yo">0</span> · <span class="t-el">0</span> <b>${rival}</b></div>
      <div class="t-rival"><img src="${cara}" alt=""><div class="t-globo" hidden></div><div class="t-mano-el"></div></div>
      <div class="t-mesa"><div class="t-fila t-el-jugadas"></div><div class="t-fila t-yo-jugadas"></div></div>
      <div class="t-estado"></div>
      <div class="t-mano-yo"></div>
      <div class="t-botones"></div>`;
    document.querySelector('#escena').appendChild(caja);
    const $ = s => caja.querySelector(s), espera = ms => new Promise(r => setTimeout(r, ms));
    const pts = { yo: 0, el: 0 };
    let manoYo = true; // quién es mano (empieza)
    const decir = async (txt, ms = 1300) => { const g = $('.t-globo'); g.textContent = txt; g.hidden = false; sonar(300, .08, 420); await espera(ms); g.hidden = true; };
    const estadoTxt = t => { $('.t-estado').textContent = t; };
    const marcador = () => { $('.t-yo').textContent = pts.yo; $('.t-el').textContent = pts.el; };
    const sumar = (quien, n, porque) => { pts[quien] += n; marcador(); cartel(`${quien === 'yo' ? '+' + n + ' para vos' : '+' + n + ' para ' + rival} · ${porque}`, 1400, quien === 'yo' ? 'var(--oro)' : ''); };

    // Espera que toques un botón o una carta.
    let resolverAccion = null;
    const accion = () => new Promise(r => { resolverAccion = r; });
    const botones = lista => { const b = $('.t-botones'); b.replaceChildren(); for (const [t, v, cls] of lista) { const x = document.createElement('button'); x.type = 'button'; x.textContent = t; if (cls) x.className = cls; x.onclick = () => resolverAccion?.(v); b.appendChild(x); } };

    async function jugarMano() {
      const mazo = PALOS.flatMap(p => NUMS.map(n => ({ n, p }))).sort(() => Math.random() - .5);
      const yo = mazo.slice(0, 3), el = mazo.slice(3, 6);
      const envYo = envido(yo), envEl = envido(el);
      const bazas = []; // 'yo' | 'el' | 'parda'
      let truco = 1, ultimoCanto = null; // quién cantó el último truco (no puede volver a cantar)
      let envidoJugado = false, termino = null;
      const jugYo = [], jugEl = [];
      const pintar = () => {
        $('.t-mano-el').innerHTML = el.map(() => carta(null, true)).join('');
        $('.t-mano-yo').innerHTML = yo.map((c, i) => `<button type="button" class="t-carta" data-i="${i}">${carta(c)}</button>`).join('');
        $('.t-el-jugadas').innerHTML = jugEl.map(c => carta(c)).join(''); $('.t-yo-jugadas').innerHTML = jugYo.map(c => carta(c)).join('');
        caja.querySelectorAll('.t-carta').forEach(b => b.onclick = () => resolverAccion?.({ carta: +b.dataset.i }));
      };
      pintar(); estadoTxt(manoYo ? 'Sos mano: empezás vos.' : `Es mano ${rival}.`);
      const ganadorMano = () => {
        const g = bazas.filter(b => b !== 'parda');
        const yoG = bazas.filter(b => b === 'yo').length, elG = bazas.filter(b => b === 'el').length;
        if (yoG >= 2) return 'yo'; if (elG >= 2) return 'el';
        if (bazas.length >= 2) {
          if (bazas[0] === 'parda' && bazas[1] !== 'parda') return bazas[1];
          if (bazas[0] !== 'parda' && bazas[1] === 'parda') return bazas[0];
        }
        if (bazas.length === 3) { if (bazas[2] === 'parda') return bazas[0] !== 'parda' ? bazas[0] : (manoYo ? 'yo' : 'el'); return bazas[2]; }
        return g.length === 0 && bazas.length === 3 ? (manoYo ? 'yo' : 'el') : null;
      };
      // Envido: cantos y respuesta.
      async function cantoEnvido(quien, tipo) {
        envidoJugado = true; const val = tipo === 'real' ? 3 : 2, nombre = tipo === 'real' ? 'Real envido' : 'Envido';
        if (quien === 'yo') {
          await decir(nombre + '…', 500);
          const quiere = envEl >= 26 || (envEl >= 23 && Math.random() < .5);
          if (!quiere) { await decir('No quiero.'); sumar('yo', 1, 'envido no querido'); return; }
          await decir(`Quiero. Tengo ${envEl}.`, 1500);
          const gana = envYo > envEl || (envYo === envEl && manoYo);
          estadoTxt(`Tu envido: ${envYo}. El de ${rival}: ${envEl}.`); sumar(gana ? 'yo' : 'el', val, nombre);
        } else {
          await decir(nombre + '!', 1100); estadoTxt(`${rival} cantó ${nombre.toLowerCase()}. Tu envido: ${envYo}.`);
          botones([['Quiero', 'si', 'principal'], ['No quiero', 'no']]); const r = await accion();
          if (r === 'no') { sumar('el', 1, 'envido no querido'); return; }
          await decir(`Tengo ${envEl}.`, 1300);
          const gana = envYo > envEl || (envYo === envEl && manoYo);
          estadoTxt(`Tu envido: ${envYo}. El de ${rival}: ${envEl}.`); sumar(gana ? 'yo' : 'el', val, nombre);
        }
      }
      const fuerzaEl = () => el.reduce((s, c) => s + poder(c), 0);
      // Truco: el que canta sube; el otro quiere, no quiere o sube.
      const NOMBRE_T = { 2: 'Truco', 3: 'Retruco', 4: 'Vale cuatro' };
      async function cantoTruco(quien) {
        const nuevo = truco + 1; ultimoCanto = quien;
        if (quien === 'yo') {
          await decir(NOMBRE_T[nuevo] + '…', 500);
          const f = fuerzaEl() + (bazas.filter(b => b === 'el').length * 8) - (bazas.filter(b => b === 'yo').length * 8);
          const quiere = f > 14 + nuevo * 2 || Math.random() < .25;
          if (!quiere) { await decir('No quiero.'); termino = { gana: 'yo', pts: truco, por: NOMBRE_T[nuevo] + ' no querido' }; return; }
          if (nuevo < 4 && f > 24 && Math.random() < .5) { truco = nuevo; await decir('Quiero… ¡' + NOMBRE_T[nuevo + 1] + '!', 1300); return cantoTrucoResponder(nuevo + 1); }
          truco = nuevo; await decir('Quiero.');
        } else {
          await decir('¡' + NOMBRE_T[nuevo] + '!', 1000); return cantoTrucoResponder(nuevo);
        }
      }
      async function cantoTrucoResponder(nuevo) {
        ultimoCanto = 'el'; estadoTxt(`${rival} cantó ${NOMBRE_T[nuevo].toLowerCase()}.`);
        const ops = [['Quiero', 'si', 'principal'], ['No quiero', 'no']]; if (nuevo < 4) ops.push([NOMBRE_T[nuevo + 1], 'sube']);
        botones(ops); const r = await accion();
        if (r === 'no') { termino = { gana: 'el', pts: truco, por: NOMBRE_T[nuevo] + ' no querido' }; return; }
        truco = nuevo;
        if (r === 'sube') { ultimoCanto = 'yo'; await espera(200); const f = fuerzaEl(); if (f > 22 + nuevo * 2 || Math.random() < .2) { truco = nuevo + 1; await decir('Quiero.'); } else { await decir('No quiero.'); termino = { gana: 'yo', pts: nuevo, por: NOMBRE_T[nuevo + 1] + ' no querido' }; } }
      }
      // La compu elige qué hacer en su turno.
      async function turnoEl() {
        if (!envidoJugado && jugEl.length === 0 && bazas.length === 0) {
          if (envEl >= 30 && Math.random() < .7) { await cantoEnvido('el', 'real'); if (pts.el >= meta) return; }
          else if (envEl >= 26 && Math.random() < .6) { await cantoEnvido('el', 'envido'); if (pts.el >= meta) return; }
        }
        if (truco < 4 && ultimoCanto !== 'el' && fuerzaEl() > 26 && Math.random() < .35) { await cantoTruco('el'); if (termino) return; }
        // Elegir carta: si respondo a tu carta, la más baja que gane; si empiezo, la del medio.
        const orden = el.map((c, i) => [i, poder(c)]).sort((a, b) => a[1] - b[1]);
        let i;
        if (jugYo.length > jugEl.length) { const tuya = poder(jugYo[jugYo.length - 1]); const gana = orden.find(([, v]) => v > tuya); i = (gana || orden[0])[0]; }
        else i = orden[Math.floor(orden.length / 2)][0];
        const c = el.splice(i, 1)[0]; jugEl.push(c); sonar(220, .05); pintar(); await espera(500);
      }
      async function turnoYo() {
        const ops = [];
        if (!envidoJugado && bazas.length === 0 && jugYo.length === 0) ops.push(['Envido', 'envido'], ['Real envido', 'real']);
        if (truco < 4 && ultimoCanto !== 'yo') ops.push([NOMBRE_T[truco + 1], 'truco']);
        ops.push(['Me voy al mazo', 'mazo']);
        botones(ops); estadoTxt('Tocá una carta para jugarla.');
        const r = await accion();
        if (r === 'mazo') { termino = { gana: 'el', pts: truco === 1 && bazas.length === 0 && !envidoJugado ? 2 : truco, por: 'te fuiste al mazo' }; return; }
        if (r === 'envido' || r === 'real') { await cantoEnvido('yo', r); return 'otra'; }
        if (r === 'truco') { await cantoTruco('yo'); return termino ? undefined : 'otra'; }
        const c = yo.splice(r.carta, 1)[0]; jugYo.push(c); sonar(260, .05); pintar(); botones([]);
      }
      return { yo, el, jugYo, jugEl, bazas, envYo, envEl, get truco() { return truco; }, get termino() { return termino; }, set termino(v) { termino = v; }, turnoEl, turnoYo, ganadorMano, pintar, manoYo };
    }

    // Bucle principal: manos hasta que alguien llegue a la meta.
    (async () => {
      while (pts.yo < meta && pts.el < meta) {
        const M = await jugarMano();
        let empieza = M.manoYo ? 'yo' : 'el';
        for (let baza = 0; baza < 3 && !M.termino && pts.yo < meta && pts.el < meta; baza++) {
          // Cada baza: juega el que empieza, después el otro.
          for (const quien of [empieza, empieza === 'yo' ? 'el' : 'yo']) {
            if (M.termino || pts.yo >= meta || pts.el >= meta) break;
            if (quien === 'yo') { let r; do { r = await M.turnoYo(); } while (r === 'otra' && !M.termino && pts.yo < meta && pts.el < meta); }
            else await M.turnoEl();
          }
          if (M.termino || pts.yo >= meta || pts.el >= meta) break;
          const a = M.jugYo[baza], b = M.jugEl[baza];
          if (!a || !b) break;
          const ga = poder(a) > poder(b) ? 'yo' : poder(b) > poder(a) ? 'el' : 'parda';
          M.bazas.push(ga); estadoTxt(ga === 'parda' ? 'Parda.' : ga === 'yo' ? 'Ganaste la baza.' : `La baza es de ${rival}.`); await espera(900);
          if (ga !== 'parda') empieza = ga;
          const g = M.ganadorMano(); if (g) { M.termino = { gana: g, pts: M.truco, por: M.truco > 1 ? 'truco' : 'la mano' }; }
        }
        if (M.termino && pts.yo < meta && pts.el < meta) sumar(M.termino.gana, M.termino.pts, M.termino.por);
        await espera(1300);
        manoYo = !manoYo; $('.t-el-jugadas').innerHTML = ''; $('.t-yo-jugadas').innerHTML = '';
      }
      const gane = pts.yo >= meta;
      await decir(gane ? '¡Me ganaste! Tomá, te la ganaste.' : 'Te gané. Volvé cuando quieras.', 1800);
      caja.remove(); res({ gane, yo: pts.yo, el: pts.el });
    })();
  });
}
