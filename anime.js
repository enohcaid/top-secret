// ─── TOP SECRET FC · Skin animé ────────────────────────────────────────────────
// Se desbloquea en el navegador de cada uno al terminar el viaje de Verano en Río
// (localStorage ts_anime = '1'). layout.js carga este archivo solo con el tema
// 'anime' activo; si el usuario cambia de tema, las imágenes vuelven a las originales.
// Arte: Renders/<gt>/Anime.webp (busto) y AnimeCuerpo.webp (cuerpo entero), subidos
// con scripts/anime-skin.mjs. /media se cachea un año: si cambia el arte, subir ANIME_V.
(function () {
  if (window.__tsAnime) return;
  window.__tsAnime = true;

  const ANIME_V = '15';
  const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/';
  // Carpetas de Renders/ con arte anime (los del plantel que viajan a Río).
  const CON_ANIME = new Set(['Juan_Martinez4', 'Ivan_Cabj_La12', 'RS32-DaniStone', 'rivarola90', 'Cabers14', 'Huber236',
    'Guiidow', 'menardi__14', 'fedeavv9', 'BlackPanther-CG', 'Daniel Osvaldo9', 'gualichoo', 'Starkhei', 'Nahuel-Perez-1', 'TP-MADLIONSYT', 'zPibu__',
    'cocoymona']);   // cocoymona: arquero de prueba (convocatoria), no es del plantel
  // Convocatoria: todos con pose propia (Juan, 2026-12-28). Su AnimeCuerpo es de pie y neutro, o repite la pose de otro;
  // AnimePose.webp sale de AnimeGesto.png (recortado, 900 px de alto).
  const CON_POSE = new Set(['Nahuel-Perez-1', 'TP-MADLIONSYT', 'zPibu__', 'Starkhei', 'gualichoo', 'Daniel Osvaldo9', 'menardi__14']);
  const EN_CONVOCATORIA = /\/convocatoria(\.html)?$/i.test(location.pathname);
  const html = document.documentElement;
  const activo = () => html.classList.contains('anime-mode');

  // ── Fuente de títulos ──
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Bangers&display=swap';
  document.head.appendChild(font);

  // ── CSS: manga al atardecer (tinta, sombras duras, tramado, líneas de velocidad) ──
  const css = document.createElement('style');
  css.textContent = `
    html.anime-mode{
      --gold:#FFB23F; --gold2:#FFD27A; --gold-dim:rgba(255,178,63,.14);
      --verde:#3FD0C9; --verde-dim:rgba(63,208,201,.16);
      --black:#140B26; --gray:#22143A; --bg:#140B26; --card:#22143A; --card2:#2C1A4A;
      --border:rgba(255,178,63,.28); --border2:rgba(255,120,90,.4);
      --text:#FFF4E6; --text2:rgba(255,244,230,.68); --mid:rgba(255,244,230,.5); --mid2:rgba(255,244,230,.32);
      --muted:rgba(255,244,230,.5); --muted2:rgba(255,244,230,.32); --white:#FFF8EE;
      --anime-tinta:#07030F; --anime-sol:#FF6B4A; --anime-rosa:#FF5FA2;
    }
    html.anime-mode body{
      color:var(--text);
      background:
        radial-gradient(circle at 1px 1px, rgba(255,178,63,.09) 1px, transparent 1.6px) 0 0/9px 9px,
        linear-gradient(180deg, #2A1250 0, #140B26 520px, #140B26 100%);
      background-attachment:fixed;
    }
    /* Líneas de velocidad detrás de todo, muy suaves */
    html.anime-mode body::before{
      content:''; position:fixed; inset:-20%; z-index:-1; pointer-events:none; opacity:.07;
      background:repeating-conic-gradient(from 0deg at 50% 38%, var(--gold) 0deg .7deg, transparent .7deg 6deg);
      -webkit-mask:radial-gradient(circle at 50% 38%, transparent 22%, #000 70%);
      mask:radial-gradient(circle at 50% 38%, transparent 22%, #000 70%);
    }
    html.anime-mode ::selection{ background:var(--anime-rosa); color:var(--anime-tinta); }

    /* Títulos con trazo de tinta y sombra dura */
    html.anime-mode h1, html.anime-mode h2, html.anime-mode .page-title, html.anime-mode .ph-title, html.anime-mode .section-title{
      font-family:'Bangers','Bebas Neue',sans-serif !important; letter-spacing:.03em !important; font-weight:400 !important;
      color:var(--text) !important;
      -webkit-text-stroke:1.5px var(--anime-tinta);
      text-shadow:3px 3px 0 var(--anime-sol), 6px 6px 0 var(--anime-tinta);
    }
    html.anime-mode .ts-hero h1, html.anime-mode .ts-hero .page-title, html.anime-mode .ts-hero .ph-title{
      font-family:'Bangers',sans-serif !important; font-weight:400 !important; letter-spacing:.02em !important;
      -webkit-text-stroke:2px var(--anime-tinta); text-shadow:4px 4px 0 var(--anime-sol), 8px 8px 0 var(--anime-tinta) !important;
    }

    /* Sellos de sección como globo de diálogo */
    html.anime-mode .section-badge, html.anime-mode .ph-eyebrow, html.anime-mode .page-eyebrow{
      display:inline-block; padding:4px 12px !important; border-radius:999px !important;
      background:var(--gold) !important; color:var(--anime-tinta) !important; border:2px solid var(--anime-tinta) !important;
      box-shadow:3px 3px 0 var(--anime-tinta) !important; font-weight:800 !important; letter-spacing:.16em;
    }
    html.anime-mode .section-badge::before, html.anime-mode .ph-eyebrow::before, html.anime-mode .page-eyebrow::before{ display:none; }
    html.anime-mode .section-line{ height:3px !important; background:repeating-linear-gradient(90deg, var(--gold) 0 18px, transparent 18px 26px) !important; }

    /* Viñetas: tarjetas, cuadros y paneles con borde de tinta + sombra dura */
    html.anime-mode .card, html.anime-mode .stat-card, html.anime-mode .news-card, html.anime-mode .player-card,
    html.anime-mode .ts-hero-visual, html.anime-mode .tb-drop, html.anime-mode .result-box, html.anime-mode .sp-panel,
    html.anime-mode .modal, html.anime-mode .panel{
      border:2.5px solid var(--anime-tinta) !important;
      box-shadow:5px 5px 0 var(--anime-tinta), 5px 5px 0 2px var(--gold) !important;
    }
    html.anime-mode .ts-hero-visual{
      background:radial-gradient(circle at 50% 30%, #FF8A5B 0, #B83C7A 45%, #2A1250 100%) !important; border-radius:22px !important;
    }
    html.anime-mode img.ts-anime-img{ object-fit:contain !important; object-position:50% 100% !important; }
    /* Fichas de la cancha (convocatoria): con width:auto la imagen toma su ancho propio y queda pegada a la izquierda;
       el arte animé es angosto y con el zoom al pecho se veía corrido. Ocupa todo el ancho y queda centrada. */
    html.anime-mode img.tok-photo.ts-anime-img{ width:calc(100% - var(--tok-name-w)) !important; }

    /* Barra superior y botones */
    html.anime-mode .topbar.tb-scrolled{ background:color-mix(in srgb, #140B26 86%, transparent); border-bottom:2px solid var(--anime-tinta); box-shadow:0 3px 0 var(--gold); }
    html.anime-mode .tb-cta, html.anime-mode .btn, html.anime-mode button.primary{
      border:2px solid var(--anime-tinta) !important; background:var(--gold) !important; color:var(--anime-tinta) !important;
      box-shadow:3px 3px 0 var(--anime-tinta); transition:transform .12s ease, box-shadow .12s ease;
    }
    html.anime-mode .tb-cta:hover, html.anime-mode .btn:hover{ transform:translate(-1px,-1px); box-shadow:4px 4px 0 var(--anime-tinta); }
    html.anime-mode .tb-item.active>.tb-link{ color:var(--gold); text-shadow:2px 2px 0 var(--anime-tinta); }
    html.anime-mode .tb-theme-btn{ color:var(--gold); }

    /* Resultados con colores de cómic (mantienen el significado victoria/empate/derrota) */
    html.anime-mode .result-box.win{ background:rgba(34,197,94,.08) !important; }
    html.anime-mode .result-box.loss{ background:rgba(239,68,68,.08) !important; }
    html.anime-mode .result-box.draw{ background:rgba(245,197,24,.08) !important; }
    html.anime-mode .week-strip-wrap{ background:rgba(20,11,38,.97) !important; }
    html.anime-mode .sp-panel{ background:#22143A !important; }
    html.anime-mode .sp-score-box, html.anime-mode .sp-ts{ background:#140B26 !important; }
    html.anime-mode .pname{ color:#FFF4E6 !important; }
    html.anime-mode .always-badge{ color:var(--gold) !important; }

    /* Sello de la skin, abajo a la izquierda: solo la carita (no tapa fichas ni botones); el rótulo aparece al pasar */
    .ts-anime-sello{ position:fixed; left:14px; bottom:14px; z-index:150; display:none; align-items:center; gap:0;
      padding:4px; border-radius:999px; background:var(--gold); color:#07030F; border:2px solid #07030F; box-shadow:3px 3px 0 #07030F;
      font:400 .95rem/1 'Bangers',sans-serif; letter-spacing:.08em; text-decoration:none; }
    .ts-anime-sello img{ width:34px; height:34px; border-radius:50%; object-fit:cover; object-position:50% 10%; border:2px solid #07030F; background:#FF8A5B; }
    .ts-anime-sello span{ max-width:0; overflow:hidden; white-space:nowrap; transition:max-width .25s ease, padding .25s ease; }
    .ts-anime-sello:hover span, .ts-anime-sello:focus-visible span{ max-width:9em; padding:0 8px 0 8px; }
    html.anime-mode .ts-anime-sello{ display:flex; }
    @media (max-width:600px){ .ts-anime-sello{ left:10px; bottom:10px; } .ts-anime-sello img{ width:30px; height:30px; } }
  `;
  document.head.appendChild(css);

  // ── Imágenes: renders del plantel → arte anime ──
  // Frente4 / Unica4 / Pose4 / Brazos4 (y variantes -sm, -campo, versiones viejas) → cuerpo entero;
  // Frente4-cerca → busto.
  const RE = /\/media\/Renders\/([^/?#]+)\/(Frente|Unica|Pose|Brazos)\d*(-cerca|-campo|-sm)?\.(png|webp)/i;
  // Fotos colectivas y del club → su versión animé (logos/anime/<nombre>.webp, scripts/anime-fotos.mjs).
  // Cada foto tiene la suya: mismos jugadores, misma composición.
  const FOTOS = {
    'logos/hero-t5': 'hero-t5', 'logos/duos/duo-t5-k2': 'duo-t5-k2', 'logos/duos/duo-t5-medio-ataque-v2': 'duo-t5-medio-ataque-v2',
    'logos/duos/duo-t5-defensa-v2': 'duo-t5-defensa-v2', 'logos/duos/duo-t5-arco-lateral-v2': 'duo-t5-arco-lateral-v2',
    'logos/duos/duo-t5-k2-defensa': 'duo-t5-k2-defensa', 'logos/duos/duo-t5-k2-defensa-v2': 'duo-t5-k2-defensa-v2',
    'logos/duos/duo-t5-extremos': 'duo-t5-extremos', 'logos/duos/duo-t5-lateral-medio': 'duo-t5-lateral-medio',
    'logos/duos/duo-t5-medio-ataque-v3': 'duo-t5-medio-ataque-v3', 'logos/duos/duo-t5-arco-lateral-v3': 'duo-t5-arco-lateral-v3', 'logos/duos/solo-juanchyroman-k2-v3': 'solo-reclutamiento',
    'logos/nosotros/manada-t5-v3': 'manada-t5-v3', 'logos/nosotros/manada-t5-v4': 'manada-t5-v4', 'logos/nosotros/manada-t5-v5': 'manada-t5-v5', 'logos/duos/duo-t5-amigos': 'duo-t5-amigos', 'logos/nosotros/manada-t5-v6': 'manada-t5-v6', 'logos/duos/duo-t5-amigos-pantera': 'duo-t5-amigos-pantera', 'logos/nosotros/manada-t5-v7': 'manada-t5-v7', 'logos/nosotros/manada-t5-v8': 'manada-t5-v8', 'logos/duos/duo-t5-reencuentro': 'duo-t5-reencuentro', 'logos/duos/duo-t5-coordinador': 'duo-t5-coordinador', 'logos/nosotros/manada-k1': 'manada-t5-v3', 'logos/nosotros/vestuario-kits': 'vestuario-kits',
    'logos/nosotros/detalle-k1': 'detalle-k1', 'logos/nosotros/detalle-k2-v3': 'detalle-k2-v3', 'logos/nosotros/detalle-gk': 'detalle-gk',
    'logos/rebrand/badge-metal': 'escudo',
  };
  const RE_FOTO = /\/media\/(logos\/[^?#]+?)\.(png|webp|jpe?g)/i;
  const fotoDe = src => { const m = RE_FOTO.exec(src || ''); return m && FOTOS[m[1]]; };
  function animeDe(src) {
    let m;
    const foto = fotoDe(src);
    if (foto) return MEDIA + 'logos/anime/' + foto + '.webp?v=' + ANIME_V;
    try { m = RE.exec(decodeURIComponent(src || '')); } catch (e) { return null; }
    if (!m || !CON_ANIME.has(m[1])) return null;
    const suf = (m[3] || '').toLowerCase();
    // -campo: arquero con la camiseta de jugador (Iván en la cancha de la convocatoria cuando no ataja)
    const archivo = suf === '-cerca' ? 'Anime' : suf === '-campo' ? 'AnimeCuerpo-campo' : EN_CONVOCATORIA && CON_POSE.has(m[1]) ? 'AnimePose' : 'AnimeCuerpo';
    return MEDIA + 'Renders/' + encodeURIComponent(m[1]) + '/' + archivo + '.webp?v=' + ANIME_V;
  }
  function cambiar(img) {
    if (!activo() || img.dataset.tsOrig) return;
    const nuevo = animeDe(img.getAttribute('src'));
    if (!nuevo) return;
    img.dataset.tsOrig = img.getAttribute('src');
    if (img.hasAttribute('srcset')) { img.dataset.tsOrigSet = img.getAttribute('srcset'); img.removeAttribute('srcset'); }
    if (!fotoDe(img.dataset.tsOrig)) img.classList.add('ts-anime-img');
    img.setAttribute('src', nuevo);
  }
  function restaurar() {
    document.querySelectorAll('img[data-ts-orig]').forEach(img => {
      img.setAttribute('src', img.dataset.tsOrig);
      if (img.dataset.tsOrigSet) img.setAttribute('srcset', img.dataset.tsOrigSet);
      delete img.dataset.tsOrig; delete img.dataset.tsOrigSet;
      img.classList.remove('ts-anime-img');
    });
  }
  // Para la imagen y el video de la convocatoria (se dibujan en canvas, no pasan por el observador):
  // tsAnime.activo() y tsAnime.url(src) → la versión animé de un render o foto del sitio (o null).
  // tsAnime.poses(gt) → [[rótulo, url]] para el perfil de plantilla.html: primero la misma pose que en la convocatoria.
  const poses = gt => !CON_ANIME.has(gt) ? [] : (CON_POSE.has(gt) ? [['Pose', 'AnimePose'], ['De pie', 'AnimeCuerpo']] : [['Pose', 'AnimeCuerpo']])
    .map(([rotulo, archivo]) => [rotulo, MEDIA + 'Renders/' + encodeURIComponent(gt) + '/' + archivo + '.webp?v=' + ANIME_V]);
  window.tsAnime = { activo, poses, url: animeDe, tiene: gt => CON_ANIME.has(gt), MEDIA, ANIME_V };

  const recorrer = raiz => { if (raiz.tagName === 'IMG') cambiar(raiz); else if (raiz.querySelectorAll) raiz.querySelectorAll('img').forEach(cambiar); };

  new MutationObserver(lista => {
    if (!activo()) return;
    for (const r of lista) {
      if (r.type === 'attributes') { if (r.target.tagName === 'IMG' && r.target.getAttribute('src') !== animeDe(r.target.dataset.tsOrig)) { delete r.target.dataset.tsOrig; cambiar(r.target); } }
      else r.addedNodes.forEach(n => n.nodeType === 1 && recorrer(n));
    }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });

  // Tema activado / desactivado desde el botón de layout.js
  new MutationObserver(() => { if (activo()) recorrer(document.body); else restaurar(); })
    .observe(html, { attributes: true, attributeFilter: ['class'] });

  function iniciar() {
    recorrer(document.body);
    const sello = document.createElement('a');
    sello.className = 'ts-anime-sello';
    sello.href = 'verano/';
    sello.title = 'Skin desbloqueada en Verano en Río';
    sello.setAttribute('aria-label', 'Modo animé: volver a Verano en Río');
    sello.innerHTML = `<img src="${MEDIA}Renders/Juan_Martinez4/Anime.webp?v=${ANIME_V}" alt=""><span>Modo animé</span>`;
    document.body.appendChild(sello);
  }
  if (document.body) iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
})();
