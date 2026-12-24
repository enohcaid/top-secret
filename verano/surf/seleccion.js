// Selección de jugador del surf, estilo juego de pelea animé (pedido de Juan, 2026-12-24).
// - El jugador elegido aparece en grande y respira (dibujo 1 de su secuencia animé).
// - Al confirmar hace SU animación única: los 4 dibujos de su gesto (Renders/<gt>/AnimeSeq-1..4), con destello,
//   temblor, líneas de velocidad y su nombre que entra de golpe. Después se guarda y la página se recarga con su
//   piel y pelo (el surfista los toma al cargar).
// Datos: window.TS_JUGADORES (los arma adaptar.mjs). Se abre sola al entrar; "Cambiar jugador" la vuelve a abrir.
(() => {
  const J = window.TS_JUGADORES || [];
  if (!J.length) return;
  const CLAVE = 'tssurf.jugador', RECIEN = 'tssurf.recien';
  const yo = J.find(j => j.gt === window.TS_LOOK?.gt) ?? J[0];
  let idx = J.indexOf(yo), abierta = false, confirmando = false;
  const pre = new Map();
  const cargar = j => { if (pre.has(j.gt)) return pre.get(j.gt); const p = Promise.all(j.cuadros.map(src => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(i); i.src = src; }))); pre.set(j.gt, p); return p; };
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  function armar() {
    const raiz = el('section'); raiz.id = 'ts-sel'; raiz.setAttribute('aria-label', 'Elegí tu jugador');
    raiz.innerHTML = `<div class="sel-fondo"><i class="sel-rayos"></i><i class="sel-puntos"></i><i class="sel-tajo"></i></div>
      <header class="sel-top"><b>ELEGÍ TU JUGADOR</b><span>Surf · Copacabana</span><a class="sel-volver" href="../">← Volver a Verano</a></header>
      <div class="sel-escena"><span class="sel-num"></span><div class="sel-pj"><img alt=""></div>
        <div class="sel-ficha"><span class="sel-pos"></span><b class="sel-nombre"></b><span class="sel-gt"></span></div></div>
      <div class="sel-pie"><div class="sel-grilla" role="listbox" aria-label="Jugadores"></div>
        <button class="sel-ok" type="button">¡ELEGIR!</button></div>
      <div class="sel-grito" aria-hidden="true"><b></b><span>¡A LA OLA!</span></div><i class="sel-flash"></i>`;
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
    if (!inicial) { R.classList.remove('entra'); void R.offsetWidth; R.classList.add('entra'); }
    cargar(j);
    cargar(J[(idx + 1) % J.length]); cargar(J[(idx - 1 + J.length) % J.length]);
  }
  const espera = ms => new Promise(r => setTimeout(r, ms));
  async function confirmar() {
    if (confirmando) return; confirmando = true;
    const j = J[idx], img = R.querySelector('.sel-pj img');
    await cargar(j);
    R.classList.add('elige');
    // la animación única: sus 4 dibujos, "en tres" como el animé de TV, y el último se sostiene
    const tiempos = [0, 110, 230, 380];
    tiempos.forEach((t, k) => setTimeout(() => { img.src = j.cuadros[Math.min(k, j.cuadros.length - 1)]; if (k === tiempos.length - 1) R.classList.add('impacto'); }, t));
    await espera(1900);
    try { localStorage.setItem(CLAVE, j.gt); sessionStorage.setItem(RECIEN, '1'); } catch {}
    if (j.gt === yo.gt) { cerrar(); confirmando = false; R.classList.remove('elige', 'impacto'); return; }
    R.classList.add('sale');
    await espera(350);
    const u = new URL(location.href); u.searchParams.delete('jugador'); location.replace(u);
  }
  // mientras está abierta, las teclas son de la selección (no cambian de spot ni arrancan el juego)
  addEventListener('keydown', e => {
    if (!abierta) return;
    e.stopImmediatePropagation();
    if (confirmando) return e.preventDefault();
    const cols = Math.max(1, Math.round(R.querySelector('.sel-grilla').clientWidth / (R.querySelector('.sel-cara')?.offsetWidth || 1)));
    const mov = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
    if (mov) { e.preventDefault(); mostrar(idx + mov); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); confirmar(); }
  }, true);
  addEventListener('keyup', e => abierta && e.stopImmediatePropagation(), true);
  function abrir() { abierta = true; R.hidden = false; document.body.classList.add('ts-sel-abierta'); mostrar(idx, true); requestAnimationFrame(() => R.classList.add('ve')); }
  function cerrar() { abierta = false; R.classList.remove('ve'); document.body.classList.remove('ts-sel-abierta'); setTimeout(() => { if (!abierta) R.hidden = true; }, 300); }
  addEventListener('DOMContentLoaded', () => {
    R = armar(); R.hidden = true;
    // botón en la pantalla de inicio para volver a elegir, con la cara del elegido
    const go = document.querySelector('#title .go');
    if (go) {
      const b = el('button', 'plain'); b.id = 'ts-cambiar'; b.type = 'button';
      const im = new Image(); im.src = yo.cara; im.alt = '';
      b.append(im, el('span', '', yo.gt));
      b.addEventListener('click', e => { e.stopPropagation(); abrir(); });
      go.append(' ', b);
    }
    let recien = false; try { recien = sessionStorage.getItem(RECIEN) === '1'; sessionStorage.removeItem(RECIEN); } catch {}
    if (!recien) abrir();
  });
})();
