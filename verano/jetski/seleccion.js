// Selección de jugador del JETSKI (copia adaptada de la del surf, verano/surf/seleccion.js; Juan 2026-12-24:
// "con todo lo que le pusimos a surf"). Estilo juego de pelea animé: el elegido en grande, su animación única al
// confirmar, música de Tacet Sin, reguladores de volumen y pizarra de récords de Verano (juego "jetski").
// El color de los brazos del piloto va horneado en el shader: si cambiás de jugador, la página se recarga.
// Datos: window.TS_JUGADORES (los arma jetski-base/adaptar.mjs con los dibujos del surf).
// ── Volumen (Juan 2026-12-24): dos reguladores, la música de Tacet Sin y los sonidos (los del motor del surf y los de
// esta selección). Todo AudioContext de la página sale por un nodo de volumen: se envuelve el constructor acá, antes de
// que cargue el motor (módulo diferido). La preferencia es la misma de Verano (localStorage ts-volumen).
window.TS_VOL = (() => {
  const CL = 'ts-volumen', v = { musica: 1, sonidos: 1 }, salidas = new Set(), oyentes = [];
  try { Object.assign(v, JSON.parse(localStorage.getItem(CL) || '{}')); } catch {}
  const curva = x => x * x;                       // el oído es logarítmico: con x² la mitad del regulador suena a la mitad
  const Base = window.AudioContext || window.webkitAudioContext;
  if (Base) {
    class Ctx extends Base {
      get destination() {
        if (!this._tsVol) { this._tsVol = this.createGain(); this._tsVol.gain.value = curva(v.sonidos); this._tsVol.connect(super.destination); salidas.add(this._tsVol); }
        return this._tsVol;
      }
    }
    window.AudioContext = Ctx; if (window.webkitAudioContext) window.webkitAudioContext = Ctx;
  }
  return {
    get musica() { return curva(v.musica); },
    valor: k => v[k],
    poner(k, x) {
      v[k] = Math.max(0, Math.min(1, +x)); try { localStorage.setItem(CL, JSON.stringify(v)); } catch {}
      if (k === 'sonidos') for (const g of salidas) g.gain.setTargetAtTime(curva(v.sonidos), g.context.currentTime, .05);
      oyentes.forEach(f => f());
    },
    alCambiar: f => oyentes.push(f),
  };
})();

(() => {
  const J = window.TS_JUGADORES || [];
  if (!J.length) return;
  const CLAVE = 'tsjetski.jugador', RECIEN = 'tsjetski.recien';
  let yo = J.find(j => j.gt === window.TS_LOOK?.gt) ?? J[0];
  const aplicarLook = () => false; // la piel va en el shader: siempre recarga
  let idx = J.indexOf(yo), abierta = false, confirmando = false;
  const pre = new Map();
  const cargar = j => { if (pre.has(j.gt)) return pre.get(j.gt); const p = Promise.all(j.cuadros.map(src => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(i); i.src = src; }))); pre.set(j.gt, p); return p; };
  // Carga (Juan 2026-12-25): todas las imágenes de la selección (caras y dibujos) antes de mostrarla, con un cargador chico
  let listas = false, todas = null;
  const fuentes = () => [...new Set(J.flatMap(j => [j.cara, ...j.cuadros]))];
  const precargar = () => todas ||= Promise.all(fuentes().map(src => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => { precargar.n = (precargar.n || 0) + 1; precargar.al?.(); r(); }; i.src = src; }))).then(() => { listas = true; });
  // ── Sonido (Juan 2026-12-24): efectos de la selección, sintetizados, y la música de Tacet Sin (The Shorts) ──
  let ac = null;
  const audio = () => { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  function tono(f1, f2, dur, { tipo = 'square', vol = .06, t0 = 0 } = {}) {
    const a = audio(), t = a.currentTime + t0, o = a.createOscillator(), g = a.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .02);
  }
  function soplo(dur, { vol = .12, desde = 400, hasta = 4000, t0 = 0 } = {}) {
    const a = audio(), t = a.currentTime + t0, n = Math.round(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    src.buffer = b; f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(desde, t); f.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * .6); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    src.connect(f).connect(g).connect(a.destination); src.start(t);
  }
  const SFX = {
    mover: () => { tono(1200, 1700, .05, { vol: .035 }); tono(600, 900, .04, { tipo: 'triangle', vol: .03 }); },
    abrir: () => { soplo(.35, { vol: .08, desde: 300, hasta: 2500 }); tono(440, 880, .18, { tipo: 'triangle', vol: .05, t0: .1 }); },
    elegir: () => { tono(523, 1046, .12, { tipo: 'triangle', vol: .07 }); soplo(.4, { vol: .14, desde: 500, hasta: 6000 }); },
    impacto: () => {
      tono(160, 38, .55, { tipo: 'sine', vol: .5 }); soplo(.25, { vol: .22, desde: 3000, hasta: 300 });
      [784, 988, 1175, 1568].forEach((f, k) => tono(f, f * 1.01, .9, { tipo: 'triangle', vol: .035, t0: .06 + k * .05 }));
    },
  };
  const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media', PREF_M = 'tsjetski.musica', SIGUE = 'tsjetski.tema';
  let musicaOn = true; try { musicaOn = localStorage.getItem(PREF_M) !== '0'; } catch {}
  const mus = window.TS_MUSICA = new Audio(); mus.preload = 'none'; mus.volume = .4 * window.TS_VOL.musica;
  let temas = null, nTema = -1, botonM = null;
  async function lista() {
    if (temas) return temas;
    const c = await (await fetch(MEDIA + '/musica/catalogo.json')).json();
    temas = c.temas.filter(t => t.album === 'the-shorts' && t.voz);
    for (let i = temas.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [temas[i], temas[k]] = [temas[k], temas[i]]; }
    return temas;
  }
  async function ponerTema(slug, desde = 0) {
    const t = await lista().catch(() => []); if (!t.length) return;
    nTema = slug ? Math.max(0, t.findIndex(x => x.slug === slug)) : (nTema + 1) % t.length;
    mus.src = t[nTema].voz; mus.currentTime = desde;
    pintarM();
    if (musicaOn) mus.play().catch(() => {});
  }
  mus.addEventListener('ended', () => ponerTema());
  function pintarM() {
    if (!botonM) return;
    const t = temas?.[nTema];
    botonM.classList.toggle('no', !musicaOn);
    botonM.querySelector('span').textContent = musicaOn ? (t ? 'Tacet Sin · ' + t.titulo : 'Tacet Sin') : 'Música apagada';
    botonM.setAttribute('aria-pressed', musicaOn);
    botonM.title = musicaOn ? 'Apagar la música' : 'Prender la música de Tacet Sin';
  }
  function alternarMusica() {
    musicaOn = !musicaOn; try { localStorage.setItem(PREF_M, musicaOn ? '1' : '0'); } catch {}
    if (musicaOn) { if (!mus.src) ponerTema(); else mus.play().catch(() => {}); } else mus.pause();
    pintarM();
  }
  // los navegadores dejan sonar recién después de un toque: arranca con el primero
  // El tema queda cargado de entrada (sin sonar): así el primer toque lo hace sonar en el acto. En iPhone, si el
  // play() llega después de esperar la descarga del catálogo, Safari lo bloquea.
  (async () => {
    let sig = null; try { sig = JSON.parse(sessionStorage.getItem(SIGUE) || 'null'); sessionStorage.removeItem(SIGUE); } catch {}
    const t = await lista().catch(() => []); if (!t.length) return;
    nTema = sig?.slug ? Math.max(0, t.findIndex(x => x.slug === sig.slug)) : 0;
    mus.preload = 'auto'; mus.src = t[nTema].voz;
    if (sig?.t) mus.addEventListener('loadedmetadata', () => { try { mus.currentTime = sig.t; } catch {} }, { once: true });
    pintarM();
  })();
  // Cuentan como permiso: pointerup/touchend/click/keydown (un pointerdown táctil NO cuenta y el play() se rechazaba).
  // Se reintenta en cada toque hasta que de verdad suene.
  const EV_TOQUE = ['pointerup', 'touchend', 'click', 'keydown'];
  const soltar = () => EV_TOQUE.forEach(ev => removeEventListener(ev, primerToque, true));
  const primerToque = () => {
    audio();
    if (!musicaOn || !mus.paused) return soltar();
    if (mus.src) mus.play().then(soltar, () => {}); else ponerTema();
  };
  EV_TOQUE.forEach(ev => addEventListener(ev, primerToque, true));
  // manejando, la música baja para que se oiga el motor y el mar
  const volMus = () => { mus.volume = (document.body.classList.contains('ride') && !abierta ? .22 : .4) * window.TS_VOL.musica; };
  setInterval(volMus, 500); window.TS_VOL.alCambiar(volMus);
  // ── Pizarra de récords de Verano: al terminar la vuelta, si el puntaje entra en el top 10 de la pizarra "Jetski"
  // (Worker /verano-records, la misma de la competencia de Verano), se anota con el nombre de Verano.
  const URL_R = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/verano-records', NOMBRE = 'verano-nombre';
  const fmt = n => Number(n).toLocaleString('es-AR');
  const escH = x => String(x).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  let pizAbierta = false;
  async function tablaSurf() { try { return (await (await fetch(URL_R + '?juego=jetski', { cache: 'no-store' })).json()).tabla || []; } catch { return null; } }
  function capaPiz(html) {
    const p = document.createElement('div'); p.id = 'ts-piz'; p.setAttribute('role', 'dialog'); p.innerHTML = '<div class="pz-caja">' + html + '</div>';
    p.addEventListener('click', e => e.stopPropagation()); p.addEventListener('pointerdown', e => e.stopPropagation());
    document.body.append(p); pizAbierta = true; return p;
  }
  const cerrarPiz = p => { p.remove(); pizAbierta = false; };
  const filasPiz = (t, yoF) => '<ol class="pz-lista">' + t.map((f, i) => `<li class="${yoF && f.nombre === yoF.nombre && f.toques === yoF.toques ? 'yo' : ''}"><span>${i + 1}</span><b>${escH(f.nombre)}</b><em>${fmt(f.toques)}</em></li>`).join('') + '</ol>';
  async function verPiz(t, yoF) {
    const p = capaPiz(`<small>PIZARRA DE RÉCORDS · VERANO</small><b class="pz-tit">Jetski</b>${t?.length ? filasPiz(t, yoF) : '<p>Todavía nadie se anotó. ¡Sé el primero!</p>'}<div class="pz-pie"><button type="button" class="pz-ok">Listo</button></div>`);
    await new Promise(r => { const b = p.querySelector('.pz-ok'); b.onclick = r; b.focus(); });
    cerrarPiz(p);
  }
  addEventListener('ts-jetski-fin', async e => {
    const { puntos } = e.detail || {};
    const n = Math.floor(puntos || 0); if (n < 1 || pizAbierta || abierta) return;
    const t = await tablaSurf(); if (!t || !(t.length < 10 || n > t[t.length - 1].toques)) return;
    await espera(3200); // primero se ve el resultado de la vuelta
    if (pizAbierta || abierta) return;
    const puesto = t.filter(f => f.toques >= n).length + 1;
    let previo = ''; try { previo = localStorage.getItem(NOMBRE) || ''; } catch {}
    window.TS_JET?.pausa(true);
    const p = capaPiz(`<small>¡ENTRASTE AL TOP 10 DE VERANO · JETSKI!</small><b class="pz-tit">${fmt(n)} puntos · puesto ${puesto}</b><p>Anotate en la pizarra de récords: la ven todos los que juegan Verano.</p>`
      + `<label class="pz-nombre">Tu nombre<input type="text" maxlength="20" autocomplete="nickname" value="${escH(previo)}" placeholder="Como quieras que figure"></label><p class="pz-error" hidden></p>`
      + '<div class="pz-pie"><button type="button" class="pz-no">No, gracias</button><button type="button" class="pz-si">Anotarme</button></div>');
    SFX.impacto();
    const inp = p.querySelector('input'), err = p.querySelector('.pz-error'); inp.focus(); inp.select();
    const res = await new Promise(r => {
      p.querySelector('.pz-no').onclick = () => r(null);
      const enviar = async () => {
        const nombre = inp.value.trim(); if (nombre.length < 2) { err.hidden = false; err.textContent = 'Poné un nombre de al menos 2 letras.'; return; }
        p.querySelector('.pz-si').disabled = true;
        try {
          const rr = await fetch(URL_R, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ juego: 'jetski', nombre, toques: n }) });
          const j = await rr.json();
          if (!rr.ok) { err.hidden = false; err.textContent = j.error === 'esperá un momento' ? 'Esperá un minuto y probá de nuevo.' : 'No se pudo anotar.'; p.querySelector('.pz-si').disabled = false; return; }
          try { localStorage.setItem(NOMBRE, nombre); } catch {}
          r({ tabla: j.tabla, yo: j.entra ? { nombre: nombre.replace(/[^\p{L}\p{N} _.\-]/gu, '').trim().slice(0, 20), toques: n } : null });
        } catch { err.hidden = false; err.textContent = 'Sin conexión: no se pudo anotar.'; p.querySelector('.pz-si').disabled = false; }
      };
      p.querySelector('.pz-si').onclick = enviar; inp.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') enviar(); };
    });
    cerrarPiz(p);
    if (res) await verPiz(res.tabla, res.yo);
    window.TS_JET?.pausa(false);
  });
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  function armar() {
    const raiz = el('section'); raiz.id = 'ts-sel'; raiz.setAttribute('aria-label', 'Elegí tu jugador');
    raiz.innerHTML = `<div class="sel-fondo"><i class="sel-rayos"></i><i class="sel-puntos"></i><i class="sel-tajo"></i></div>
      <header class="sel-top"><b>ELEGÍ TU JUGADOR</b><span>Jetski · Antalya</span><a class="sel-volver" href="../">← Volver a Verano</a></header>
      <div class="sel-escena"><span class="sel-num"></span><div class="sel-pj"><img alt=""></div>
        <div class="sel-ficha"><span class="sel-pos"></span><b class="sel-nombre"></b><span class="sel-gt"></span></div></div>
      <div class="sel-pie"><div class="sel-grilla" role="listbox" aria-label="Jugadores"></div>
        <button class="sel-ok" type="button">¡ELEGIR!</button></div>
      <div class="sel-grito" aria-hidden="true"><b></b><span>¡A FONDO!</span></div><i class="sel-flash"></i>`;
    const grilla = raiz.querySelector('.sel-grilla');
    J.forEach((j, i) => {
      const b = el('button', 'sel-cara'); b.type = 'button'; b.setAttribute('role', 'option'); b.title = j.gt;
      const im = new Image(); im.src = j.cara; im.alt = ''; im.loading = 'lazy';
      b.append(im, el('span', '', j.num));
      b.addEventListener('mouseenter', () => !confirmando && matchMedia('(hover:hover)').matches && mostrar(i));
      b.addEventListener('click', e => { e.stopPropagation(); if (confirmando) return; if (i === idx) confirmar(); else mostrar(i); });
      grilla.append(b);
    });
    raiz.querySelector('.sel-ok').addEventListener('click', e => { e.stopPropagation(); confirmar(); });
    raiz.addEventListener('click', e => e.stopPropagation());
    raiz.addEventListener('pointerdown', e => e.stopPropagation());
    document.body.append(raiz);
    return raiz;
  }
  let R;
  function mostrar(i, inicial = false) {
    idx = (i + J.length) % J.length; const j = J[idx];
    R.querySelectorAll('.sel-cara').forEach((b, k) => { b.classList.toggle('si', k === idx); b.setAttribute('aria-selected', k === idx); });
    R.querySelector('.sel-cara.si')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const pj = R.querySelector('.sel-pj'), img = pj.querySelector('img');
    img.src = j.cuadros[0];
    R.querySelector('.sel-num').textContent = j.num;
    R.querySelector('.sel-pos').textContent = `${j.posn} · ${j.num}`;
    R.querySelector('.sel-nombre').textContent = j.nombre;
    R.querySelector('.sel-gt').textContent = j.gt;
    R.querySelector('.sel-grito b').textContent = j.gt;
    if (!inicial) { SFX.mover(); R.classList.remove('entra'); void R.offsetWidth; R.classList.add('entra'); }
    cargar(j);
    cargar(J[(idx + 1) % J.length]); cargar(J[(idx - 1 + J.length) % J.length]);
  }
  const espera = ms => new Promise(r => setTimeout(r, ms));
  async function confirmar() {
    if (confirmando || R.hidden) return; confirmando = true;
    const j = J[idx], img = R.querySelector('.sel-pj img');
    await cargar(j);
    R.classList.add('elige'); SFX.elegir();
    // la animación única: sus 4 dibujos, "en tres" como el animé de TV, y el último se sostiene
    const tiempos = [0, 110, 230, 380];
    tiempos.forEach((t, k) => setTimeout(() => { img.src = j.cuadros[Math.min(k, j.cuadros.length - 1)]; if (k === tiempos.length - 1) { R.classList.add('impacto'); SFX.impacto(); } }, t));
    await espera(1900);
    try { localStorage.setItem(CLAVE, j.gt); sessionStorage.setItem(RECIEN, '1'); } catch {}
    // sin recargar (la recarga cortaba la música): se le cambia la piel y el pelo al surfista en el momento
    if (j.gt !== yo.gt && !aplicarLook(j)) {
      try { if (!mus.paused && temas?.[nTema]) sessionStorage.setItem(SIGUE, JSON.stringify({ slug: temas[nTema].slug, t: mus.currentTime })); } catch {}
      R.classList.add('sale'); await espera(350);
      const u = new URL(location.href); u.searchParams.delete('jugador'); location.replace(u); return;
    }
    yo = j; try { sessionStorage.removeItem(RECIEN); } catch {}
    const bc = document.querySelector('#ts-cambiar'); if (bc) { bc.querySelector('img').src = j.cara; bc.querySelector('span').textContent = j.gt; }
    cerrar(); confirmando = false; R.classList.remove('elige', 'impacto');
  }
  // mientras está abierta, las teclas son de la selección (no manejan el jetski)
  addEventListener('keydown', e => {
    if (pizAbierta) { if (e.key !== 'Tab') e.stopImmediatePropagation(); return; }
    if (!abierta) return;
    e.stopImmediatePropagation();
    if (confirmando) return e.preventDefault();
    const cols = Math.max(1, Math.round(R.querySelector('.sel-grilla').clientWidth / (R.querySelector('.sel-cara')?.offsetWidth || 1)));
    const mov = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
    if (mov) { e.preventDefault(); mostrar(idx + mov); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); confirmar(); }
  }, true);
  addEventListener('keyup', e => abierta && e.stopImmediatePropagation(), true);
  // con la selección abierta el jetski va solo (piloto automático, como de fondo)
  async function abrir() {
    abierta = true; window.TS_JET?.auto(); document.body.classList.add('ts-sel-abierta');
    if (!listas) {
      const c = el('div'); c.id = 'ts-carga'; c.innerHTML = '<span class="ts-carga-giro"></span><b>Cargando jugadores</b><i>0%</i>'; document.body.append(c);
      const tot = fuentes().length; precargar.al = () => { c.querySelector('i').textContent = Math.round(100 * (precargar.n || 0) / tot) + '%'; }; precargar.al();
      await precargar(); c.classList.add('fuera'); setTimeout(() => c.remove(), 400);
      if (!abierta) return;
    }
    R.hidden = false; mostrar(idx, true); requestAnimationFrame(() => R.classList.add('ve'));
  }
  function cerrar() { abierta = false; R.classList.remove('ve'); document.body.classList.remove('ts-sel-abierta'); setTimeout(() => { if (!abierta) R.hidden = true; }, 300); }
  addEventListener('DOMContentLoaded', () => {
    R = armar(); R.hidden = true; precargar();
    // arriba a la derecha: volver a Verano, cambiar de jugador (con su cara) y la pizarra
    const barra = el('nav'); barra.id = 'ts-barra'; barra.setAttribute('aria-label', 'Jetski Top Secret');
    const vv = el('a', '', '← Verano'); vv.id = 'ts-volver'; vv.href = '../';
    const b = el('button'); b.id = 'ts-cambiar'; b.type = 'button'; b.title = 'Cambiar de jugador';
    const im = new Image(); im.src = yo.cara; im.alt = '';
    b.append(im, el('span', '', yo.gt));
    b.addEventListener('click', e => { e.stopPropagation(); SFX.abrir(); abrir(); });
    const bp = el('button', '', 'Pizarra'); bp.id = 'ts-pizarra'; bp.type = 'button';
    bp.addEventListener('click', async e => { e.stopPropagation(); window.TS_JET?.pausa(true); await verPiz(await tablaSurf(), null); window.TS_JET?.pausa(false); });
    barra.append(vv, b, bp);
    [b, bp].forEach(x => x.addEventListener('pointerdown', e => e.stopPropagation()));
    document.body.append(barra);
    // después de tocar un botón se le saca el foco: si no, el Espacio del salto también lo "apretaría"
    document.addEventListener('click', e => { const x = e.target.closest?.('#ts-barra button, #ts-musica, #ts-volumen'); if (x) setTimeout(() => x.blur()); }, true);
    // botón de la música, siempre a mano (en la selección y en la ola)
    botonM = el('button'); botonM.id = 'ts-musica'; botonM.type = 'button';
    botonM.append(el('b', '', '♪'), el('span'));
    botonM.addEventListener('click', e => { e.stopPropagation(); alternarMusica(); });
    botonM.addEventListener('pointerdown', e => e.stopPropagation());
    // regulador de volumen al lado: abre un panel con Música y Sonidos
    const caja = el('div'); caja.id = 'ts-audio';
    const botonV = el('button'); botonV.id = 'ts-volumen'; botonV.type = 'button'; botonV.title = 'Volumen'; botonV.setAttribute('aria-label', 'Volumen'); botonV.setAttribute('aria-expanded', 'false');
    botonV.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12.5 5.5v13l-5-4H4z"/><path d="M16 9a4.5 4.5 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
    const panel = el('div'); panel.id = 'ts-vol-panel'; panel.hidden = true;
    for (const [k, txt] of [['musica', 'Música · Tacet Sin'], ['sonidos', 'Sonidos']]) {
      const lab = el('label'), r = el('input');
      r.type = 'range'; r.min = 0; r.max = 100; r.step = 1; r.value = Math.round(window.TS_VOL.valor(k) * 100);
      r.addEventListener('input', () => window.TS_VOL.poner(k, r.value / 100));
      if (k === 'sonidos') r.addEventListener('change', () => SFX.mover());   // un tic de muestra al soltar
      lab.append(el('span', '', txt), r); panel.append(lab);
    }
    botonV.addEventListener('click', e => { e.stopPropagation(); panel.hidden = !panel.hidden; botonV.setAttribute('aria-expanded', !panel.hidden); });
    [botonV, panel].forEach(x => { x.addEventListener('pointerdown', e => e.stopPropagation()); x.addEventListener('click', e => e.stopPropagation()); x.addEventListener('keydown', e => e.stopPropagation()); });
    addEventListener('pointerdown', e => { if (!caja.contains(e.target)) { panel.hidden = true; botonV.setAttribute('aria-expanded', 'false'); } });
    caja.append(panel, botonM, botonV);
    document.body.append(caja); pintarM();
    let recien = false; try { recien = sessionStorage.getItem(RECIEN) === '1'; sessionStorage.removeItem(RECIEN); } catch {}
    if (!recien) abrir();
  });
})();
