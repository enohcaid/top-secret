// Plan de juego: caja fuerte con combinación + diagramas tácticos dibujados en SVG.
(function () {
  const CODE = '3557';
  const KEY = 'ts_plan_open';
  const $ = id => document.getElementById(id);

  /* ══════════ CAJA FUERTE ══════════ */
  const vault = $('vault'), dial = $('vDial'), stage = $('vStage'), msg = $('vMsg');
  const lights = [...$('vLights').children];
  let entered = '', angle = 0, busy = false;

  // Números y marcas del dial
  (function drawTicks() {
    const svg = $('vTicks'); let h = '';
    for (let i = 0; i < 50; i++) {
      const a = i * 7.2 * Math.PI / 180, long = i % 5 === 0;
      const r1 = 46, r2 = long ? 41 : 43.5;
      h += `<line x1="${50 + r1 * Math.sin(a)}" y1="${50 - r1 * Math.cos(a)}" x2="${50 + r2 * Math.sin(a)}" y2="${50 - r2 * Math.cos(a)}" stroke="#C8A84B" stroke-width="${long ? .9 : .5}" stroke-linecap="round"/>`;
    }
    for (let d = 0; d < 10; d++) {
      const a = d * 36 * Math.PI / 180;
      h += `<text x="${50 + 35 * Math.sin(a)}" y="${50 - 35 * Math.cos(a)}" transform="rotate(${d * 36} ${50 + 35 * Math.sin(a)} ${50 - 35 * Math.cos(a)})">${d}</text>`;
    }
    svg.innerHTML = h;
  })();

  function turnTo(digit, extraTurns) {
    // Gira alternando el sentido, como una combinación real, y deja el dígito bajo la marca
    const dir = entered.length % 2 ? -1 : 1;
    const target = -digit * 36;
    let next = Math.round(angle / 360) * 360 + target;
    if (dir > 0 && next <= angle) next += 360;
    if (dir < 0 && next >= angle) next -= 360;
    angle = next + dir * 360 * (extraTurns || 0);
    dial.style.transform = `rotate(${angle}deg)`;
  }

  function setLights(n, cls) {
    lights.forEach((l, i) => { l.className = 'v-light' + (cls ? ' ' + cls : i < n ? ' on' : ''); });
  }

  function press(d) {
    if (busy || entered.length >= 4) return;
    turnTo(+d);
    entered += d;
    setLights(entered.length);
    msg.className = 'v-msg'; msg.textContent = entered.length < 4 ? `Dígito ${entered.length} de 4` : 'Verificando…';
    if (entered.length === 4) { busy = true; setTimeout(check, 650); }
  }
  function back() {
    if (busy || !entered.length) return;
    entered = entered.slice(0, -1);
    setLights(entered.length);
    msg.textContent = entered.length ? `Dígito ${entered.length} de 4` : 'Cuatro dígitos';
  }

  function check() {
    if (entered === CODE) {
      setLights(4, 'good');
      msg.textContent = 'Acceso concedido';
      angle += 720; dial.style.transition = 'transform 1s cubic-bezier(.5,0,.2,1)'; dial.style.transform = `rotate(${angle}deg)`;
      setTimeout(open, 700);
    } else {
      setLights(4, 'bad');
      msg.className = 'v-msg bad'; msg.textContent = 'Combinación incorrecta';
      stage.classList.remove('v-shake'); void stage.offsetWidth; stage.classList.add('v-shake');
      angle = Math.round(angle / 360) * 360; dial.style.transform = `rotate(${angle}deg)`;
      setTimeout(() => { entered = ''; setLights(0); busy = false; msg.className = 'v-msg'; msg.textContent = 'Cuatro dígitos'; }, 1100);
    }
  }

  function open(instant) {
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    if (instant) { vault.style.transition = 'none'; vault.querySelector('.v-door').style.transition = 'none'; }
    vault.classList.add('open');
    document.body.classList.remove('locked');
    const plan = $('plan');
    plan.setAttribute('aria-hidden', 'false');
    if (instant) plan.style.transition = 'none';
    requestAnimationFrame(() => plan.classList.add('show'));
  }

  window.lockVault = function () {
    try { sessionStorage.removeItem(KEY); } catch (e) {}
    window.scrollTo({ top: 0 });
    entered = ''; busy = false; angle = 0;
    dial.style.transition = ''; dial.style.transform = 'rotate(0deg)';
    vault.style.transition = ''; vault.querySelector('.v-door').style.transition = '';
    setLights(0); msg.className = 'v-msg'; msg.textContent = 'Cuatro dígitos';
    $('plan').classList.remove('show'); $('plan').setAttribute('aria-hidden', 'true');
    vault.classList.remove('open');
    document.body.classList.add('locked');
  };

  const pad = $('vPad');
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓'].forEach(k => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'v-key' + (/\d/.test(k) ? '' : ' fn'); b.textContent = k;
    b.setAttribute('aria-label', k === '⌫' ? 'Borrar' : k === '✓' ? 'Confirmar' : k);
    b.addEventListener('click', () => k === '⌫' ? back() : k === '✓' ? null : press(k));
    if (k === '✓') b.style.visibility = 'hidden';
    pad.appendChild(b);
  });
  document.addEventListener('keydown', e => {
    if (vault.classList.contains('open')) return;
    if (/^\d$/.test(e.key)) press(e.key);
    else if (e.key === 'Backspace') back();
  });
  try { if (sessionStorage.getItem(KEY) === '1') open(true); } catch (e) {}

  /* ══════════ DIAGRAMAS ══════════
     Cancha vertical 100×140, nuestro arco abajo. Tokens: [x, y, etiqueta]. */
  const NS = 'http://www.w3.org/2000/svg';
  const R = 3.1;
  function pitchSVG() {
    let s = `<rect class="grass" x="0" y="0" width="100" height="140" rx="2"/>`;
    for (let i = 0; i < 7; i++) if (i % 2) s += `<rect class="stripe" x="0" y="${i * 20}" width="100" height="20"/>`;
    s += `<rect class="line" x="3" y="3" width="94" height="134"/>
      <line class="line" x1="3" y1="70" x2="97" y2="70"/><circle class="line" cx="50" cy="70" r="9"/>
      <rect class="line" x="22" y="3" width="56" height="22"/><rect class="line" x="37" y="3" width="26" height="8"/>
      <rect class="line" x="22" y="115" width="56" height="22"/><rect class="line" x="37" y="129" width="26" height="8"/>
      <path class="line" d="M41 25 A9 9 0 0 0 59 25"/><path class="line" d="M41 115 A9 9 0 0 1 59 115"/>`;
    return s;
  }
  function tok(x, y, label, cls) {
    return `<g class="tok ${cls}"><circle cx="${x}" cy="${y}" r="${R}"/><text x="${x}" y="${y + .1}">${label}</text></g>`;
  }
  function arrow(a, b, cls) {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    const ux = dx / d, uy = dy / d, pad = R + .8;
    const x1 = a[0] + ux * pad, y1 = a[1] + uy * pad, x2 = b[0] - ux * pad, y2 = b[1] - uy * pad;
    const mx = (x1 + x2) / 2 - uy * d * .08, my = (y1 + y2) / 2 + ux * d * .08; // leve curva
    const marker = cls === 'mark' ? 'url(#hdR)' : 'url(#hd)';
    return `<path class="arrow draw ${cls || ''}" d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" marker-end="${marker}"/>`;
  }
  function zone(x, y, w, h, label, red) {
    return `<rect class="zone${red ? ' red' : ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>` + (label ? `<text class="zlabel" x="${x + 1.2}" y="${y + 3}">${label}</text>` : '');
  }
  const DEFS = `<defs>
    <marker id="hd" viewBox="0 0 6 6" refX="4.5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L6 3L0 6z" fill="#E0C979"/></marker>
    <marker id="hdR" viewBox="0 0 6 6" refX="4.5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L6 3L0 6z" fill="#f0918a"/></marker></defs>`;

  // Nuestro 4-3-3: un 5 tapón (MCD), dos interiores (MC), extremos que se cierran
  const US = { POR: [50, 132], DFCD: [62, 115], DFCI: [38, 115], LD: [86, 104], LI: [14, 104], MCD: [50, 98], INTD: [66, 80], INTI: [34, 80], EXD: [78, 52], EXI: [22, 52], DC: [50, 42] };
  const LBL = { POR: 'POR', DFCD: 'DFC', DFCI: 'DFC', LD: 'LAT', LI: 'LAT', MCD: '5', INTD: 'MC', INTI: 'MC', EXD: 'EXT', EXI: 'EXT', DC: 'DC' };
  const usTokens = (pos, hi) => Object.entries(pos).map(([k, p]) => tok(p[0], p[1], LBL[k], 'us' + (hi && hi.includes(k) ? ' hi' : ''))).join('');
  const themTokens = arr => arr.map(([x, y, l]) => tok(x, y, l, 'them')).join('');

  const DIAGRAMS = {
    base: () => usTokens(US),
    salida: () => {
      const p = { POR: [50, 133], DFCD: [76, 111], DFCI: [24, 111], MCD: [50, 114], LD: [91, 66], LI: [9, 66], INTD: [64, 90], INTI: [36, 90], EXD: [68, 50], EXI: [32, 50], DC: [50, 36] };
      return zone(4, 56, 14, 22, '') + zone(82, 56, 14, 22, '') + themTokens([[38, 104, 'DC'], [62, 104, 'DC']]) +
        arrow(p.POR, p.MCD) + arrow(p.MCD, p.DFCD) + arrow(p.DFCD, p.LD) + arrow(p.DFCD, p.INTD) + arrow(p.LD, [91, 40], 'run') + arrow(p.LI, [9, 40], 'run') +
        usTokens(p, ['MCD', 'LD', 'LI']);
    },
    presion: () => {
      const r = [[50, 8, 'POR'], [36, 22, 'DFC'], [64, 22, 'DFC'], [12, 28, 'LAT'], [88, 28, 'LAT'], [50, 36, '5'], [34, 48, 'MC'], [66, 48, 'MC'], [14, 62, 'EXT'], [86, 62, 'EXT'], [50, 66, 'DC']];
      const p = { POR: [50, 132], DFCD: [60, 84], DFCI: [40, 84], LD: [82, 76], LI: [18, 76], MCD: [50, 56], INTD: [62, 56], INTI: [38, 56], EXD: [80, 38], EXI: [20, 38], DC: [48, 30] };
      return zone(4, 4, 92, 30, 'ZONA DE PRESIÓN', true) + themTokens(r) +
        arrow(p.DC, [36, 22]) + arrow(p.EXI, [12, 28]) + arrow(p.EXD, [88, 28]) + arrow(p.INTI, [34, 48]) + arrow(p.INTD, [66, 48]) + arrow(p.MCD, [50, 36]) +
        usTokens(p, ['DC', 'EXI', 'EXD']);
    },
    ataque: () => {
      const p = { POR: [50, 132], DFCD: [62, 88], DFCI: [38, 88], MCD: [50, 70], LD: [90, 32], LI: [10, 38], EXD: [66, 26], EXI: [34, 28], DC: [50, 20], INTD: [60, 46], INTI: [40, 50] };
      return zone(22, 3, 56, 22, 'ÁREA RIVAL', true) +
        arrow(p.LD, [88, 12], 'run') + arrow([88, 12], [52, 11]) + arrow(p.INTI, [42, 13], 'run') + arrow(p.INTD, [60, 17], 'run') + arrow(p.EXI, [38, 9], 'run') + arrow(p.LI, [12, 20], 'run') +
        usTokens(p, ['LD', 'LI', 'INTD', 'INTI']);
    },
    bloque: () => {
      const p = { POR: [50, 132], DFCD: [60, 114], DFCI: [40, 114], LD: [84, 112], LI: [16, 112], EXD: [86, 95], INTD: [68, 96], MCD: [50, 99], INTI: [32, 96], EXI: [14, 95], DC: [50, 68] };
      return zone(5, 82, 90, 38, 'BLOQUE 4-5-1') + arrow([84, 56], p.EXD, 'run') + arrow([16, 56], p.EXI, 'run') + arrow([90, 64], p.LD, 'run') + arrow([10, 64], p.LI, 'run') +
        usTokens(p, ['EXD', 'EXI', 'LD', 'LI']);
    },
    cornerDef: () => {
      const p = { POR: [50, 135.5], DFCD: [61, 131], MCD: [50, 130], DFCI: [39, 131], INTD: [56, 119], INTI: [43, 119], LI: [31, 120], LD: [80, 108], EXD: [58, 106], EXI: [40, 80], DC: [60, 80] };
      return zone(29, 126, 42, 11, 'Z1') + zone(24, 115, 42, 10, 'Z2') + zone(48, 100, 42, 12, 'Z3') + zone(30, 73, 40, 13, 'Z4') +
        themTokens([[45, 125, ''], [66, 125, ''], [70, 116, ''], [34, 111, ''], [96, 136, '⚑']]) + usTokens(p);
    },
    cornerOf: () => {
      const p = { POR: [50, 132], DFCD: [60, 8], DFCI: [40, 10], DC: [56, 20], INTI: [46, 22], INTD: [36, 22], EXI: [60, 30], EXD: [84, 14], MCD: [50, 52], LI: [26, 56], LD: [74, 56] };
      return zone(22, 3, 56, 22, '') + tok(97, 3, '⚽', 'them') +
        arrow(p.DC, [54, 9], 'run') + arrow(p.INTI, [46, 8], 'run') + arrow(p.INTD, [38, 7], 'run') + arrow([97, 3], [52, 12]) + usTokens(p, ['DFCD', 'DFCI']);
    },
  };

  /* ══════════ MARCAS POR RIVAL ══════════ */
  const RIVALS = [
    { id: '433', name: '4-3-3 con tapón',
      them: [[50, 8, 'POR'], [36, 24, 'DFC'], [64, 24, 'DFC'], [12, 30, 'LAT'], [88, 30, 'LAT'], [50, 42, '5'], [34, 52, 'MC'], [66, 52, 'MC'], [14, 76, 'EI'], [86, 76, 'ED'], [50, 84, 'DC']],
      us: { POR: [50, 132], DC: [46, 32], EXI: [16, 40], EXD: [84, 40], MCD: [50, 54], INTI: [36, 62], INTD: [64, 62], LI: [16, 86], LD: [84, 86], DFCI: [44, 94], DFCD: [58, 98] },
      marks: [['DC', 1], ['EXI', 3], ['EXD', 4], ['MCD', 5], ['INTI', 6], ['INTD', 7], ['LI', 8], ['LD', 9], ['DFCI', 10]],
      text: [['DC → DFC', 'El 9 sale al central que recibe y tapa el pase al otro central. Ahí arranca la presión.'],
             ['EXT → LAT', 'Contra línea de cuatro, cada extremo toma a su lateral. Si el lateral recibe, el extremo ya está encima.'],
             ['5 → 5 · MC → MC', 'El tapón se adelanta sobre el 5 rival y los interiores toman a sus pares. Sin pase por el medio.'],
             ['LAT → extremos', 'Nuestros laterales toman a los extremos rivales. La línea de cuatro sube para achicar.'],
             ['DFC → DC', 'Un central toma al 9 y el otro cubre su espalda.']] },
    { id: '433e', name: '4-3-3 con enganche',
      them: [[50, 8, 'POR'], [36, 24, 'DFC'], [64, 24, 'DFC'], [12, 30, 'LAT'], [88, 30, 'LAT'], [34, 44, 'MC'], [66, 44, 'MC'], [50, 60, '10'], [14, 76, 'EI'], [86, 76, 'ED'], [50, 84, 'DC']],
      us: { POR: [50, 132], DC: [46, 32], EXI: [16, 40], EXD: [84, 40], INTI: [36, 54], INTD: [64, 54], MCD: [50, 70], LI: [16, 86], LD: [84, 86], DFCI: [44, 94], DFCD: [58, 98] },
      marks: [['DC', 1], ['EXI', 3], ['EXD', 4], ['INTI', 5], ['INTD', 6], ['MCD', 7], ['LI', 8], ['LD', 9], ['DFCI', 10]],
      text: [['DC → DFC', 'Igual que siempre: el 9 presiona al central que recibe.'],
             ['EXT → LAT', 'Línea de cuatro rival: los extremos sobre los laterales.'],
             ['MC → los dos MC', 'Los interiores salen a los dos medios rivales.'],
             ['5 → enganche (10)', 'El tapón se pega al 10 y no lo deja girar. Es la marca más importante del partido.'],
             ['LAT → extremos · DFC → DC', 'Atrás, cada uno con el suyo y un central cubriendo.']] },
    { id: '352', name: '3-5-2',
      them: [[50, 8, 'POR'], [30, 22, 'DFC'], [50, 18, 'LÍB'], [70, 22, 'DFC'], [10, 44, 'CAR'], [90, 44, 'CAR'], [50, 36, '5'], [36, 50, 'MC'], [64, 50, 'MC'], [40, 80, 'DC'], [60, 80, 'DC']],
      us: { POR: [50, 132], DC: [50, 26], EXI: [28, 32], EXD: [72, 32], MCD: [50, 46], INTI: [38, 60], INTD: [62, 60], LI: [14, 56], LD: [86, 56], DFCI: [40, 90], DFCD: [60, 90] },
      marks: [['DC', 2], ['EXI', 1], ['EXD', 3], ['MCD', 6], ['INTI', 7], ['INTD', 8], ['LI', 4], ['LD', 5], ['DFCI', 9], ['DFCD', 10]],
      text: [['DC → líbero', 'Contra línea de tres, el 9 presiona al central del medio.'],
             ['EXT → centrales abiertos', 'Como los extremos ya juegan cerrados, salen directo a los centrales de los costados.'],
             ['5 → 5 · MC → MC', 'El tapón sobre el pivote rival y los interiores sobre sus pares.'],
             ['LAT → carrileros', 'Los laterales saltan a los carrileros rivales. Es el duelo que decide el partido.'],
             ['DFC → DC', 'Dos contra dos atrás: cada central con su delantero, sin dejarlos girar.']] },
    { id: '442', name: '4-4-2',
      them: [[50, 8, 'POR'], [38, 22, 'DFC'], [62, 22, 'DFC'], [12, 28, 'LAT'], [88, 28, 'LAT'], [38, 46, 'MC'], [62, 46, 'MC'], [12, 54, 'MI'], [88, 54, 'MD'], [40, 80, 'DC'], [60, 80, 'DC']],
      us: { POR: [50, 132], DC: [46, 30], EXI: [16, 36], EXD: [84, 36], INTI: [38, 56], INTD: [62, 56], MCD: [50, 72], LI: [14, 64], LD: [86, 64], DFCI: [40, 90], DFCD: [60, 90] },
      marks: [['DC', 1], ['EXI', 3], ['EXD', 4], ['INTI', 5], ['INTD', 6], ['LI', 7], ['LD', 8], ['DFCI', 9], ['DFCD', 10]],
      text: [['DC → DFC', 'El 9 presiona al central con pelota y con su cuerpo tapa el pase al otro.'],
             ['EXT → LAT', 'Línea de cuatro: los extremos sobre los laterales rivales.'],
             ['MC → MC', 'Los interiores toman a los dos medios centrales.'],
             ['LAT → volantes externos', 'Nuestros laterales salen a los volantes por fuera.'],
             ['DFC → DC · 5 libre', 'Dos centrales contra dos delanteros. El tapón sobra: cubre delante de ellos y corta.']] },
    { id: '41212', name: '4-1-2-1-2',
      them: [[50, 8, 'POR'], [38, 22, 'DFC'], [62, 22, 'DFC'], [12, 30, 'LAT'], [88, 30, 'LAT'], [50, 36, '5'], [34, 50, 'MC'], [66, 50, 'MC'], [50, 64, '10'], [40, 82, 'DC'], [60, 82, 'DC']],
      us: { POR: [50, 132], DC: [46, 28], EXI: [16, 38], EXD: [84, 38], INTI: [36, 58], INTD: [64, 58], MCD: [50, 74], LI: [22, 92], LD: [78, 92], DFCI: [40, 94], DFCD: [60, 94] },
      marks: [['DC', 1], ['EXI', 3], ['EXD', 4], ['INTI', 6], ['INTD', 7], ['MCD', 8], ['DFCI', 9], ['DFCD', 10]],
      text: [['DC → DFC', 'El 9 presiona al central y tapa con su sombra el pase al 5 rival.'],
             ['EXT → LAT', 'El rombo no tiene ancho: la única salida son los laterales, y ahí están nuestros extremos.'],
             ['MC → MC', 'Cada interior con su par del rombo.'],
             ['5 → enganche (10)', 'El tapón se pega al 10. No lo deja recibir de cara.'],
             ['DFC → DC · LAT cierran', 'Dos centrales sobre los dos delanteros; sin extremos rivales, los laterales se cierran a ayudar.']] },
  ];

  function rivalSVG(rv) {
    let s = themTokens(rv.them);
    rv.marks.forEach(([k, i]) => { s += arrow(rv.us[k], rv.them[i], 'mark'); });
    return s + usTokens(rv.us);
  }

  function mount(el, inner) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', el.dataset.view || '0 0 100 140');
    svg.setAttribute('role', 'img');
    svg.innerHTML = DEFS + pitchSVG() + inner;
    el.innerHTML = ''; el.appendChild(svg);
    svg.querySelectorAll('.draw').forEach(p => p.style.setProperty('--len', Math.ceil(p.getTotalLength() + 2)));
  }

  document.querySelectorAll('[data-diagram]').forEach(el => mount(el, DIAGRAMS[el.dataset.diagram]()));

  const tabs = $('rivals'), panels = $('rivalPanels');
  RIVALS.forEach((rv, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'rv' + (i ? '' : ' on'); b.textContent = 'vs ' + rv.name;
    b.addEventListener('click', () => {
      tabs.querySelectorAll('.rv').forEach(x => x.classList.toggle('on', x === b));
      panels.querySelectorAll('.rv-panel').forEach(p => p.classList.toggle('on', p.dataset.id === rv.id));
      const pan = panels.querySelector(`[data-id="${rv.id}"]`);
      pan.classList.remove('in'); void pan.offsetWidth; pan.classList.add('in');
    });
    tabs.appendChild(b);
    const pan = document.createElement('div');
    pan.className = 'rv-panel split reveal' + (i ? '' : ' on');
    pan.dataset.id = rv.id;
    pan.innerHTML = `<div><div class="pitch"></div><div class="legend"><span class="l-us">Top Secret</span><span class="l-them">Rival ${rv.name}</span></div></div>
      <div class="points">${rv.text.map(([t, d], j) => `<div class="point"><b><i>0${j + 1}</i>${t}</b><p>${d}</p></div>`).join('')}</div>`;
    panels.appendChild(pan);
    mount(pan.querySelector('.pitch'), rivalSVG(rv));
  });

  /* ══════════ APARICIÓN AL BAJAR ══════════ */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
