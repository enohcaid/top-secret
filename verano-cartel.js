// ─── TOP SECRET FC · Cartel de Verano en Río (inicio) ──────────────────────────
// Cartel grande al entrar al inicio (una vez por sesión del navegador); al cerrarlo, y en las
// visitas siguientes, queda un pase de abordar fijo abajo a la derecha. Click → vuelo en avión entre nubes → verano/. Arte en R2: logos/verano/{cartel,avion,playa}.webp
// (scripts/anime-skin.mjs). Sin dependencias: Web Animations API.
(function () {
  const VISTO = 'ts_cartel_verano';
  const yaVisto = !!sessionStorage.getItem(VISTO);
  const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/logos/verano/';
  const DESTINO = 'verano/';
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const css = document.createElement('style');
  css.textContent = `
    .vc-capa{position:fixed;inset:0;z-index:500;display:flex;align-items:center;justify-content:center;padding:16px;
      background:color-mix(in srgb, var(--bg, #0B0A07) 62%, transparent);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);
      opacity:0;transition:opacity .35s ease;}
    .vc-capa.on{opacity:1;}
    .vc-cartel{position:relative;width:min(1060px,84vw);height:min(620px,76dvh);border-radius:28px;overflow:hidden;cursor:pointer;
      background:#1a1030 url(${MEDIA}cartel-v2.webp) 70% 35%/cover no-repeat;border:1px solid color-mix(in srgb, var(--gold, #C8A84B) 40%, transparent);
      box-shadow:0 30px 90px rgba(0,0,0,.6);transform:translateY(14px) scale(.98);transition:transform .5s cubic-bezier(.2,.8,.2,1);
      display:flex;flex-direction:column;justify-content:flex-end;text-align:left;color:var(--text, #F2EEE0);font:inherit;padding:0;}
    .vc-capa.on .vc-cartel{transform:none;}
    .vc-cartel::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg, rgba(10,6,20,.94) 0%, rgba(10,6,20,.78) 34%, rgba(10,6,20,0) 62%), linear-gradient(180deg, rgba(10,6,20,0) 60%, rgba(10,6,20,.6) 100%);}
    @media (max-aspect-ratio:1/1){ .vc-cartel::before{background:linear-gradient(180deg, rgba(10,6,20,0) 30%, rgba(10,6,20,.6) 55%, rgba(10,6,20,.95) 100%);} }
    .vc-cartel:focus-visible{outline:3px solid var(--gold, #C8A84B);outline-offset:4px;}
    .vc-texto{position:relative;padding:clamp(20px,4vw,56px);display:flex;flex-direction:column;gap:clamp(12px,2vw,22px);}
    .vc-eyebrow{font-family:'Barlow',sans-serif;font-size:.78rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--gold, #C8A84B);text-shadow:0 2px 10px rgba(0,0,0,.8);}
    .vc-titulo{margin:0;font-family:'Barlow',sans-serif;font-weight:900;font-size:clamp(1.9rem,min(4.4vw,7.5dvh),4.1rem);line-height:.92;letter-spacing:-.04em;text-wrap:balance;max-width:16ch;text-shadow:0 4px 30px rgba(0,0,0,.5);}
    .vc-titulo em{font-style:normal;color:var(--gold, #C8A84B);}
    .vc-cta{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border-radius:999px;background:var(--gold, #C8A84B);color:var(--bg, #0B0A07);
      font-family:'Barlow',sans-serif;font-size:.85rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;transition:transform .2s ease;}
    .vc-cartel:hover .vc-cta{transform:translateX(4px);}
    .vc-cta svg{width:18px;height:18px;}
    .vc-cerrar{position:absolute;top:clamp(12px,1.6vw,20px);right:clamp(12px,1.6vw,20px);z-index:2;display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;border:0;cursor:pointer;
      background:rgba(10,6,20,.6);color:var(--text, #F2EEE0);font-family:'Barlow',sans-serif;font-size:.72rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;transition:background-color .2s ease;}
    .vc-cerrar:hover{background:rgba(10,6,20,.85);}
    .vc-cerrar svg{width:14px;height:14px;}

    /* Vuelo */
    .vc-cielo{position:fixed;inset:0;z-index:510;overflow:hidden;pointer-events:none;
      background:linear-gradient(180deg,#3B6FD8 0%,#7FA9F0 38%,#F7B27A 78%,#FF8A5B 100%);}
    .vc-nube{position:absolute;border-radius:999px;background:linear-gradient(180deg,#fff 40%,#E4EAF8);filter:blur(1px);opacity:.92;}
    .vc-nube::before,.vc-nube::after{content:'';position:absolute;background:#fff;border-radius:50%;}
    .vc-nube::before{width:55%;height:180%;left:12%;bottom:20%;}
    .vc-nube::after{width:40%;height:140%;right:14%;bottom:25%;}
    .vc-avion{position:absolute;left:0;top:0;width:min(78vw,900px);height:auto;filter:drop-shadow(0 18px 26px rgba(20,10,40,.35));will-change:transform;z-index:2;}
    .vc-playa{position:absolute;inset:0;z-index:1;background:url(${MEDIA}playa.webp) 50% 50%/cover no-repeat;opacity:0;}
    .vc-llegada{position:absolute;left:0;right:0;bottom:16%;text-align:center;font-family:'Barlow',sans-serif;font-weight:900;font-size:clamp(2rem,7vw,5rem);letter-spacing:-.03em;color:#fff;text-shadow:0 4px 24px rgba(60,20,40,.55);opacity:0;z-index:3;}
    .vc-llegada small{display:block;font-size:.8rem;font-weight:700;letter-spacing:.32em;text-transform:uppercase;margin-bottom:8px;}

    /* Pase de abordar: queda a mano para subir al avión cuando quieras */
    .vc-mini{position:fixed;right:clamp(12px,2vw,24px);bottom:clamp(12px,2vw,24px);z-index:160;display:flex;align-items:center;gap:12px;padding:6px 16px 6px 6px;
      border-radius:18px;border:1px solid color-mix(in srgb, var(--gold, #C8A84B) 55%, transparent);background:color-mix(in srgb, var(--card, #16130B) 92%, transparent);
      -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 14px 40px rgba(0,0,0,.5);color:var(--text, #F2EEE0);cursor:pointer;font:inherit;text-align:left;
      animation:vc-entra .6s cubic-bezier(.2,.9,.3,1.2) both;transition:transform .2s ease,border-color .2s ease;}
    .vc-mini:hover{transform:translateY(-3px);border-color:var(--gold, #C8A84B);}
    .vc-mini:focus-visible{outline:3px solid var(--gold, #C8A84B);outline-offset:3px;}
    .vc-mini-img{width:84px;height:56px;border-radius:12px;background:#1a1030 url(${MEDIA}cartel-v2.webp) 50% 30%/cover no-repeat;flex-shrink:0;position:relative;overflow:hidden;}
    .vc-mini-img img{position:absolute;width:64px;left:-70px;top:16px;animation:vc-vuela 3.4s ease-in-out infinite;}
    .vc-mini-txt{display:flex;flex-direction:column;gap:3px;}
    .vc-mini-txt b{font-family:'Barlow',sans-serif;font-weight:900;font-size:1rem;letter-spacing:-.01em;line-height:1;}
    .vc-mini-txt span{display:flex;align-items:center;gap:6px;font-family:'Barlow',sans-serif;font-size:.66rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--gold, #C8A84B);}
    .vc-mini-txt svg{width:13px;height:13px;}
    /* Contador de jugadores (Worker /verano-jugadores) */
    .vc-cuenta{display:inline-flex;align-items:center;gap:8px;font-family:'Barlow',sans-serif;font-size:.9rem;font-weight:700;color:var(--text, #F2EEE0);text-shadow:0 2px 10px rgba(0,0,0,.8);}
    .vc-cuenta b{font-weight:900;font-size:1.15em;color:var(--gold, #C8A84B);font-variant-numeric:tabular-nums;}
    .vc-cuenta i{width:8px;height:8px;border-radius:50%;background:var(--gold, #C8A84B);box-shadow:0 0 0 0 var(--gold, #C8A84B);animation:vc-late 1.8s ease-out infinite;}
    .vc-cuenta[hidden]{display:none;}
    .vc-mini-txt .vc-cuenta{font-size:.68rem;font-weight:700;letter-spacing:.02em;text-transform:none;color:var(--text, #F2EEE0);text-shadow:none;gap:5px;}
    .vc-mini-txt .vc-cuenta i{width:6px;height:6px;}
    @keyframes vc-late{0%{box-shadow:0 0 0 0 color-mix(in srgb, var(--gold, #C8A84B) 70%, transparent);}100%{box-shadow:0 0 0 8px transparent;}}
    @media (prefers-reduced-motion: reduce){.vc-cuenta i{animation:none;}}
    @keyframes vc-entra{from{opacity:0;transform:translateX(40px) scale(.9);}to{opacity:1;transform:none;}}
    @keyframes vc-vuela{0%,35%{transform:translate(0,0) rotate(-8deg);}75%,100%{transform:translate(170px,-26px) rotate(-12deg);}}

    @media (max-width:600px){
      .vc-cartel{border-radius:20px;background-position:30% 50%;width:90vw;height:74dvh;}
      .vc-mini{padding:5px 12px 5px 5px;gap:9px;border-radius:15px;}
      .vc-mini-img{width:60px;height:44px;border-radius:10px;}
      .vc-mini-txt b{font-size:.88rem;}
      .vc-cerrar span{display:none;}
      .vc-cerrar{padding:10px;}
    }
  `;
  document.head.appendChild(css);

  const FLECHA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>';
  const CRUZ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';

  const capa = document.createElement('div');
  capa.className = 'vc-capa';
  capa.setAttribute('role', 'dialog');
  capa.setAttribute('aria-modal', 'true');
  capa.setAttribute('aria-label', 'Verano en Río');
  capa.innerHTML = `
    <div class="vc-cartel" role="link" tabindex="0" aria-label="Ir a Verano en Río">
      <div class="vc-texto">
        <span class="vc-eyebrow">Verano en Río · Temporada 5</span>
        <h2 class="vc-titulo">La nueva temporada se juega en el verano, <em>vivilo con el plantel acá</em></h2>
        <span class="vc-cuenta" hidden><i></i><span><b class="vc-num"></b> <span class="vc-que"></span></span></span>
        <span class="vc-cta">Subir al avión ${FLECHA}</span>
      </div>
      <button class="vc-cerrar" type="button" aria-label="Cerrar">${CRUZ}<span>Ahora no</span></button>
    </div>`;

  // Cuántos ya viajaron (una vez por navegador, lo cuenta el juego). Se pide una sola vez y se pinta en el cartel y en el pase.
  let cuenta = null;
  fetch('https://top-secret-proxy.juan-c-m-1985.workers.dev/verano-jugadores').then(r => r.ok ? r.json() : null).then(d => { cuenta = d; pintarCuenta(); }).catch(() => {});
  function pintarCuenta() {
    if (!cuenta?.total) return;
    const n = cuenta.total.toLocaleString('es-AR'), que = cuenta.total === 1 ? 'ya viajó a Río' : 'ya viajaron a Río';
    const extra = cuenta.hoy > 1 ? ` · ${cuenta.hoy} hoy` : '';
    new Set([...capa.querySelectorAll('.vc-cuenta'), ...document.querySelectorAll('.vc-cuenta')]).forEach(e => { e.querySelector('.vc-num').textContent = n; e.querySelector('.vc-que').textContent = que + extra; e.hidden = false; });
  }

  let saliendo = false;
  function cerrar() {
    if (saliendo) return;
    capa.classList.remove('on');
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', teclas);
    setTimeout(() => { capa.remove(); mini(); }, 380);
  }

  // Pase de abordar fijo: el cartel no desaparece del todo.
  let pase = null;
  function mini() {
    if (pase || saliendo) return;
    pase = document.createElement('button');
    pase.type = 'button';
    pase.className = 'vc-mini';
    pase.setAttribute('aria-label', 'Verano en Río: subir al avión');
    pase.innerHTML = `<span class="vc-mini-img"><img src="${MEDIA}avion.webp" alt=""></span><span class="vc-mini-txt"><b>Verano en Río</b><span>Subir al avión ${FLECHA}</span><span class="vc-cuenta" hidden><i></i><span><b class="vc-num"></b> <span class="vc-que"></span></span></span></span>`;
    pase.addEventListener('click', volar);
    pase.addEventListener('pointerenter', () => { new Image().src = MEDIA + 'playa.webp'; }, { once: true });
    document.body.appendChild(pase);
    pintarCuenta();
  }
  function teclas(e) {
    if (e.key === 'Escape') cerrar();
    else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === cartel) { e.preventDefault(); volar(); }
  }

  function nube(cielo, i) {
    const n = document.createElement('div');
    n.className = 'vc-nube';
    const ancho = 120 + Math.random() * 260, y = Math.random() * 90;
    Object.assign(n.style, { width: ancho + 'px', height: ancho * .28 + 'px', top: y + '%', left: '100%', opacity: (.55 + Math.random() * .4).toFixed(2) });
    cielo.appendChild(n);
    const lejos = Math.random();
    n.animate([{ transform: 'translateX(0) scale(' + (.6 + lejos * .8) + ')' }, { transform: `translateX(calc(-100vw - ${ancho * 2}px)) scale(${.6 + lejos * .8})` }],
      { duration: 1100 + (1 - lejos) * 1500, delay: i * 70, easing: 'linear', fill: 'both' });
  }

  function volar() {
    if (saliendo) return;
    saliendo = true;
    if (quieto) { location.href = DESTINO; return; }
    const cielo = document.createElement('div');
    cielo.className = 'vc-cielo';
    cielo.innerHTML = `<div class="vc-playa"></div><img class="vc-avion" src="${MEDIA}avion.webp" alt=""><div class="vc-llegada"><small>Llegando a</small>Río de Janeiro</div>`;
    document.body.appendChild(cielo);
    for (let i = 0; i < 22; i++) nube(cielo, i);

    // El cartel se encoge hacia la ventanilla mientras el cielo entra.
    if (pase) pase.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.8)' }], { duration: 300, fill: 'forwards' });
    if (cartel.isConnected) cartel.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.6) translateY(-6%)', opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    cielo.animate([{ clipPath: 'circle(0% at 50% 60%)' }, { clipPath: 'circle(150% at 50% 60%)' }], { duration: 700, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'both' });

    const avion = cielo.querySelector('.vc-avion');
    const W = innerWidth, H = innerHeight, aw = Math.min(W * .78, 900);
    avion.animate([
      { transform: `translate(${-aw * 1.1}px, ${H * .62}px) rotate(-9deg) scale(.55)` },
      { transform: `translate(${W * .5 - aw * .5}px, ${H * .42 - aw * .12}px) rotate(-5deg) scale(1)`, offset: .55 },
      { transform: `translate(${W * 1.15}px, ${H * .05}px) rotate(-12deg) scale(1.35)` },
    ], { duration: 2300, delay: 250, easing: 'cubic-bezier(.35,.1,.45,1)', fill: 'both' });

    cielo.querySelector('.vc-playa').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 1900, easing: 'ease-out', fill: 'both' });
    const llegada = cielo.querySelector('.vc-llegada');
    llegada.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: 2200, easing: 'ease-out', fill: 'both' })
      .finished.then(() => setTimeout(() => { location.href = DESTINO; }, 450));
  }

  const cartel = capa.querySelector('.vc-cartel');
  cartel.addEventListener('click', volar);
  capa.querySelector('.vc-cerrar').addEventListener('click', e => { e.stopPropagation(); cerrar(); });
  capa.addEventListener('click', e => { if (e.target === capa) cerrar(); });

  function mostrar() {
    sessionStorage.setItem(VISTO, '1');
    // Precarga el arte del vuelo para que el avión no aparezca a medio bajar.
    ['avion', 'playa'].forEach(k => { const i = new Image(); i.src = MEDIA + k + '.webp'; });
    document.body.appendChild(capa);
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', teclas);
    requestAnimationFrame(() => requestAnimationFrame(() => capa.classList.add('on')));
    setTimeout(() => cartel.focus({ preventScroll: true }), 400);
  }
  if (yaVisto) {
    if (document.body) mini(); else document.addEventListener('DOMContentLoaded', mini);
  } else {
    const fondo = new Image();
    fondo.onload = fondo.onerror = () => setTimeout(mostrar, 250);
    fondo.src = MEDIA + 'cartel-v2.webp';
  }
})();
