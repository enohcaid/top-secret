// Portada: noticias, plantel, competencias y redes. Módulo cargado por index.html.
import { SEED_MATCHES } from './seed_matches.js';
import { generateMatchNews } from './auto-noticias.js';
import './plantel-datos.js?v=22';
import { ROSTER_T4, ROSTER_T5 } from './roster.js?v=21';

const WORKER     = 'https://top-secret-proxy.juan-c-m-1985.workers.dev';
const MEDIA_BASE = WORKER + '/media';
// RENDER_V: subir cuando se regeneren renders de jugadores o fotos editoriales
// (duplas, nosotros, hero) — R2 las cachea un año en el navegador.
const { RENDER_V } = globalThis.TSPlantel;
const mediaUrl = p => MEDIA_BASE + '/' + p.split('/').map(encodeURIComponent).join('/') + (/^(Renders\/|logos\/duos\/|logos\/nosotros\/|logos\/hero-)/.test(p) ? '?v=' + RENDER_V : '');

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  gsap.to(e.target, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' });
  io.unobserve(e.target);
}), { threshold: .12 });
function revealIn(els) {
  if (reduced || typeof gsap === 'undefined') return;
  [...els].forEach(el => { gsap.set(el, { opacity: 0, y: 24 }); io.observe(el); });
}

/* ── RENDERS ── */
const FOLDER_OVERRIDE = { 'Buraa07': 'Buraa7' };
const ROSTER_POSN = {
  // ex-jugadores que todavía aparecen en rankings de temporadas cerradas
  'Woolfyboyzx2':'Portero','Zurdo-_CABJ12':'Defensa','Agubostero7':'Defensa','Buraa07':'Mediocampista',
  'zPibu__':'Lateral','BlackPanther-CG':'Delantero','cansitrGd22_':'Delantero','Lucasmati_akd':'Delantero',
  'pauloco10':'Portero','fedeavv9':'Delantero','Eli_No-SKILL':'Mediocampista',
  ...Object.fromEntries([...ROSTER_T4, ...ROSTER_T5].map(p => [p.key, p.posn])),
};

function renderChain(key, kind) {
  const f = FOLDER_OVERRIDE[key] || key;
  // T4 tiene un .webp liviano (~40 KB contra ~900 KB del PNG); las temporadas viejas, solo PNG.
  return [mediaUrl(`Renders/${f}/${kind}4.webp`), ...['4', '3', '2', ''].map(s => mediaUrl(`Renders/${f}/${kind}${s}.png`))];
}
function tryImages(paths, idx, onSuccess, onFail) {
  if (idx >= paths.length) { onFail(); return; }
  const img = new Image();
  img.onload = () => onSuccess(paths[idx]);
  img.onerror = () => tryImages(paths, idx + 1, onSuccess, onFail);
  img.src = paths[idx];
}
const SILUETA = mediaUrl('Renders/silueta-prueba.png');
// Prueba la cadena sobre el mismo <img> (no con new Image()) para que loading="lazy" siga valiendo.
function fillRender(imgEl, key, kind) {
  const chain = renderChain(key, kind); let i = 0;
  imgEl.onerror = () => {
    if (++i < chain.length) { imgEl.src = chain[i]; return; }
    imgEl.onerror = null; imgEl.src = SILUETA; imgEl.style.opacity = '.4';
  };
  imgEl.src = chain[0];
}
document.querySelectorAll('img[data-render]').forEach(img => fillRender(img, img.dataset.render, 'Brazos'));

/* ── TEMPORADA MOSTRADA ── */
// Hasta el primer partido de la T5 el dashboard sigue mostrando la T4 (última temporada con datos).
const T4_CUTOFF = '2026-09-28';
const T5_CUTOFF = '2026-12-08'; // PROVISORIO: último partido de la T4 el 7/12; cambiar por el día anterior al arranque real
const T5_MATCHES = SEED_MATCHES.filter(m => m.date > T5_CUTOFF);
const SHOW_T5    = T5_MATCHES.length > 0;
const SEASON_N   = SHOW_T5 ? 5 : 4;
const SEASON_TAG = 'T' + SEASON_N;
const SEASON_LBL = SEASON_TAG + ' 2026';
const SEASON_MATCHES = SHOW_T5 ? T5_MATCHES : SEED_MATCHES.filter(m => m.date > T4_CUTOFF && m.date <= T5_CUTOFF);
const $ = id => document.getElementById(id);
$('season-title').textContent = `Temporada ${SEASON_N} · 2026`;
$('season-badge').textContent = SHOW_T5 ? 'En curso' : 'Finalizada';
$('sq-pj-sub').textContent    = SEASON_TAG;
$('tops-badge').textContent   = SEASON_LBL;

/* ── STATS ── */
const parseScore = s => { const p = String(s || '').split('-').map(Number); return [p[0] || 0, p[1] || 0]; };
const outcome = s => { const [gf, gc] = parseScore(s); return gf > gc ? 'win' : gf === gc ? 'draw' : 'loss'; };

let totalGoals = 0, totalWins = 0;
const allRatings = [];
const playerStats = {};
SEASON_MATCHES.forEach(m => {
  if (!m.match_result) return;
  if (outcome(m.match_result) === 'win') totalWins++;
  totalGoals += parseScore(m.match_result)[0];
  (m.players || []).forEach(p => {
    const k = p.matched || p.name;
    const s = playerStats[k] ||= { pj: 0, g: 0, a: 0, ratings: [] };
    s.pj++; s.g += p.goals || 0; s.a += p.assists || 0;
    if (p.rating != null) { s.ratings.push(p.rating); allRatings.push(p.rating); }
  });
});
Object.values(playerStats).forEach(p => {
  p.avgRating = p.ratings.length ? +(p.ratings.reduce((a, b) => a + b, 0) / p.ratings.length).toFixed(2) : 0;
});
const totalGames = SEASON_MATCHES.length;
$('sq-pj').textContent    = totalGames;
$('sq-wins').textContent  = totalWins;
$('sq-goals').textContent = totalGoals;
$('sq-rat').textContent   = allRatings.length ? (allRatings.reduce((a, b) => a + b, 0) / allRatings.length).toFixed(2) : '—';
$('sq-eff').textContent   = (totalGames ? Math.round(totalWins / totalGames * 100) : 0) + '% efectividad';
$('sq-gpg').textContent   = (totalGames ? (totalGoals / totalGames).toFixed(1) : '—') + ' por partido';

/* ── TOP JUGADORES ── */
const keys = Object.keys(playerStats);
const topBy = (fn, filter) => keys.filter(filter).sort((a, b) => fn(b) - fn(a)).slice(0, 3);
const ratQualified = keys.filter(k => playerStats[k].pj >= 3);
const TOPS = [
  ['Goleadores',   topBy(k => playerStats[k].g, k => playerStats[k].g > 0), k => playerStats[k].g, ''],
  ['Asistencias',  topBy(k => playerStats[k].a, k => playerStats[k].a > 0), k => playerStats[k].a, ''],
  ['Calificación', topBy(k => playerStats[k].avgRating, k => (ratQualified.length ? ratQualified.includes(k) : playerStats[k].ratings.length > 0)), k => playerStats[k].avgRating.toFixed(2), '★'],
];
$('tops-grid').innerHTML = TOPS.map(([title, list, val, suf]) => `
  <div class="top-card"><div class="top-card-head">${title}</div>
    ${list.map((k, i) => `<div class="top-entry">
      <span class="top-rank${i === 0 ? ' gold' : ''}">${i + 1}</span>
      <div class="top-av" data-key="${k}" onclick="showPlayerModal('${k}')"><div class="top-av-init">${k.charAt(0).toUpperCase()}</div></div>
      <div class="top-info"><div class="top-name">${k}</div><div class="top-sub">${ROSTER_POSN[k] || ''} · ${playerStats[k].pj} PJ</div></div>
      <div class="top-val">${val(k)}${suf}</div>
    </div>`).join('')}
  </div>`).join('');
document.querySelectorAll('.top-av[data-key]').forEach(av => {
  tryImages(renderChain(av.dataset.key, 'Frente'), 0, src => {
    const el = document.createElement('img'); el.src = src; el.alt = av.dataset.key;
    av.prepend(el); av.querySelector('.top-av-init').style.display = 'none';
  }, () => {});
});

/* ── ÚLTIMOS RESULTADOS ── */
const M_NAMES = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
const LG_CLASS = { VPN: 'vpn', VPUG: 'vpug', '11x11': 'e11' };
const PILL = { win: ['pill-w', 'V'], draw: ['pill-d', 'E'], loss: ['pill-l', 'D'] };
$('results-list').innerHTML = [...SEASON_MATCHES].filter(m => m.match_result)
  .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
  .map(m => {
    const dt = new Date(m.date + 'T12:00:00');
    const [cls, lbl] = PILL[outcome(m.match_result)];
    const [gf, gc] = parseScore(m.match_result);
    return `<div class="result-row">
      <span class="result-pill ${cls}">${lbl}</span>
      <span class="result-league ${LG_CLASS[m.league] || ''}">${m.league === '11x11' && m.date > T4_CUTOFF ? 'Espacio Gamer' : (m.league || '')}</span>
      <span class="result-rival">${m.rival || '—'}</span>
      <span class="result-score">${gf} – ${gc}</span>
      <span class="result-date">${dt.getDate()} ${M_NAMES[dt.getMonth()]}</span>
    </div>`;
  }).join('');

/* ── NOTICIAS (imágenes grandes) ── */
const autoNews   = generateMatchNews(SEED_MATCHES);
const manualNews = typeof NOTICIAS !== 'undefined' ? NOTICIAS : [];
const PLAY_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';

// Las imágenes de R2 tienen un .webp liviano al lado del PNG; si falta, cae al original.
// Acepta ?v=… al final (las del pipeline diario lo traen siempre).
const webp = url => /\/media\/.+\.(png|jpe?g)(\?.*)?$/i.test(url || '') ? url.replace(/\.(png|jpe?g)(\?|$)/i, '.webp$2') : url;

function newsMedia(n) {
  if (n.image) return `<img src="${webp(n.image)}" alt="" loading="lazy" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${n.image}'}else if(this.dataset.f==='1'){this.dataset.f=2;this.src='${mediaUrl('logos/rebrand/clean-white.webp')}';this.style.objectFit='contain';this.style.padding='18%';this.style.opacity='.35'}">`;
  if (n.videoId && n.videoProvider !== 'tiktok') return `<img src="https://i.ytimg.com/vi/${n.videoId}/hqdefault.jpg" alt="" loading="lazy">`;
  return `<div class="news-fallback"><img src="${mediaUrl('logos/rebrand/clean-white.webp')}" alt=""></div>`;
}

let newsShown = false;
function renderNews(list) {
  const shown = list.filter(n => !n.noStrip).slice(0, 5);
  const again = newsShown; newsShown = true;
  $('news-grid').innerHTML = shown.map((n, i) => `
    <a class="news-card${i === 0 ? ' big' : ''}" href="noticias.html?id=${encodeURIComponent(n.id)}">
      ${newsMedia(n)}
      ${n.videoId ? `<span class="news-play">${PLAY_SVG}</span>` : ''}
      <div class="news-body">
        <span class="news-cat">${n.category || 'Noticia'}</span>
        <div class="news-title">${n.title}</div>
        <div class="news-excerpt">${n.excerpt || ''}</div>
        <div class="news-date">${n.dateLabel || n.date || ''}</div>
      </div>
    </a>`).join('');
  // Si se vuelve a dibujar (llegaron las publicadas tarde), no se esconden de nuevo.
  if (!again) revealIn($('news-grid').children);
}

// Se espera a las noticias publicadas antes de dibujar: dibujar primero las locales hacía que la
// grilla se rearmara al segundo y las imágenes desaparecieran mientras bajaban las nuevas.
const byDate = (a, b) => (b.date || '').localeCompare(a.date || '');
const localNews = () => renderNews([...autoNews, ...manualNews].sort(byDate));
const newsTimeout = setTimeout(localNews, 2500);
(async () => {
  try {
    const r = await fetch(WORKER + '/published-noticias');
    if (!r.ok) throw 0;
    const { articles } = await r.json();
    if (!articles || !articles.length) throw 0;
    clearTimeout(newsTimeout);
    renderNews([...articles, ...manualNews, ...autoNews].sort(byDate));
  } catch (e) { clearTimeout(newsTimeout); if (!newsShown) localNews(); }
})();

/* ── MIEMBROS ── */
$('squad-count').textContent = ROSTER_T5.length;
$('squad-rail').innerHTML = ROSTER_T5.map(p => `
  <a class="sq-card" href="plantilla.html?player=${encodeURIComponent(p.key)}">
    <div class="sq-img"><img data-sq="${p.key}" alt="${p.key}" loading="lazy"><span class="sq-num">${p.num}</span></div>
    <div class="sq-info"><div class="sq-name">${p.key}</div><div class="sq-pos">${p.posn}</div></div>
  </a>`).join('');
document.querySelectorAll('img[data-sq]').forEach(img => fillRender(img, img.dataset.sq, 'Brazos'));

/* ── REDES ── */
$('social-grid').innerHTML = (window.TS_SOCIAL || []).map(s => `
  <a class="social-tile" href="${s.url}" target="_blank" rel="noopener" style="--brand:${s.color}">
    <svg viewBox="0 0 24 24" fill="currentColor">${s.svg}</svg>
    <div><div class="social-name">${s.label}</div><div class="social-handle">${s.handle}</div></div>
  </a>`).join('');

/* ── LIGAS (posición en vivo) ── */
(async function () {
  const isUs = n => /top.?secret/i.test(n || '');
  function applyCard(prefix, rows) {
    const idx = rows.findIndex(r => isUs(r.name));
    if (idx < 0) return;
    const t = rows[idx];
    const gd = t.gd != null ? t.gd : (t.gf != null ? t.gf - t.gc : null);
    $(`lc-${prefix}-pos`).textContent = idx + 1;
    $(`lc-${prefix}-pts`).textContent = `${t.w}V ${t.d}E ${t.l}D · ${t.pts} pts · ${t.gp} PJ${gd != null ? ` · DG ${gd > 0 ? '+' + gd : gd}` : ''}`;
    $(`lc-${prefix}-badge`).textContent = `${SEASON_TAG} · Fecha ${t.gp}`;
  }
  async function load(prefix, url, map) {
    try {
      const raw = await (await fetch(url)).json();
      const rows = map(raw);
      if (!rows.length) throw new Error('empty');
      applyCard(prefix, rows);
    } catch (_) { $(`lc-${prefix}-pts`).textContent = 'Sin datos'; }
  }
  load('vpn', WORKER + '/vpn-table', raw => (Array.isArray(raw) ? raw : []).map(e => ({
    name: e.team?.name || '', gp: e.gp || 0, w: e.gw || 0, d: e.gt || 0, l: e.gl || 0,
    gf: e.gf ?? null, gc: e.gc ?? null, gd: e.gd ?? null, pts: e.pts || 0 })));
  // VPUG: Primera División (web propia de la liga, vpug-liga) desde 2026-11-10
  load('vpug', WORKER + '/vpug-table-primera', raw => (Array.isArray(raw?.teams) ? raw.teams : []).map(e => ({
    name: e.name || '', gp: e.gp || 0, w: e.w || 0, d: e.d || 0, l: e.l || 0,
    gf: e.gf ?? null, gc: e.gc ?? null, gd: e.gd ?? null, pts: e.pts || 0 })));
  // Espacio Gamer (ex 11x11 desde la T4): CHALLENGERS (2°) | ESPACIO GAMER ARGENTINA
  load('e11', WORKER + '/eg-table', raw => (Array.isArray(raw) ? raw : []).map(e => ({
    name: e.name || '', gp: e.gp || 0, w: e.w || 0, d: e.d || 0, l: e.l || 0,
    gf: e.gf ?? null, gc: e.gc ?? null, gd: e.gd ?? null, pts: e.pts || 0 })));
})();

/* ── MODAL DE JUGADOR ── */
function showPlayerModal(key) {
  const st = playerStats[key];
  if (!st) return;
  $('playerModalBox').innerHTML = `
    <div class="pmob-img"><img id="pmob-photo-img" alt="${key}"><button class="pmob-close" onclick="closePlayerModal()">×</button></div>
    <div class="pmob-body">
      <div class="pmob-name">${key}</div>
      <div class="pmob-pos">${ROSTER_POSN[key] || ''} · ${SEASON_LBL}</div>
      <div class="pmob-stats">
        <div class="pmob-stat"><div class="pmob-stat-val" style="color:var(--gold)">${st.pj}</div><div class="pmob-stat-lbl">PJ</div></div>
        <div class="pmob-stat"><div class="pmob-stat-val" style="color:var(--win)">${st.g}</div><div class="pmob-stat-lbl">Goles</div></div>
        <div class="pmob-stat"><div class="pmob-stat-val" style="color:var(--gold)">${st.avgRating.toFixed(2)}</div><div class="pmob-stat-lbl">Rating</div></div>
      </div>
      <div class="pmob-btns">
        <a class="pmob-btn" href="estadisticas.html?player=${encodeURIComponent(key)}">Stats</a>
        <a class="pmob-btn primary" href="plantilla.html?player=${encodeURIComponent(key)}">Ficha</a>
      </div>
    </div>`;
  $('playerModalOverlay').classList.add('open');
  fillRender($('pmob-photo-img'), key, 'Frente');
}
function closePlayerModal() { $('playerModalOverlay').classList.remove('open'); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePlayerModal(); });
window.showPlayerModal  = showPlayerModal;
window.closePlayerModal = closePlayerModal;

/* ── ANIMACIONES ── */
if (!reduced && typeof gsap !== 'undefined') {
  gsap.from('.hero-copy > *', { opacity: 0, y: 26, duration: .8, stagger: .12, ease: 'power3.out', delay: .05 });
  revealIn(document.querySelectorAll('.block-head, .stat-card, .league-card, .top-card, .result-row, .tile, .social-tile'));
}

/* ── HERO ROTATIVO (duplas del plantel, kit principal y secundario) ── */
(function () {
  const SLIDES = [
    // Temporada 5 (2026-12-09; 2026-12-16 altas y dorsales nuevos): solo el plantel actual (scripts/duos-t5-once.mjs).
    ['logos/hero-t5.webp',                     'Juan_Martinez4 · Guiidow'],
    ['logos/duos/duo-t5-extremos.webp',           'BlackPanther-CG · gualichoo'],
    ['logos/duos/duo-t5-medio-ataque-v3.webp',    'RS32-DaniStone · fedeavv9'],
    ['logos/duos/duo-t5-defensa-v2.webp',         'Cabers14 · rivarola90'],
    ['logos/duos/duo-t5-lateral-medio.webp',      'menardi__14 · Daniel Osvaldo9'],
    ['logos/duos/duo-t5-arco-lateral-v3.webp',    'Ivan_Cabj_La12 · Huber236'],
    ['logos/duos/duo-t5-amigos.webp',             'Huber236 · Starkhei'],
    ['logos/duos/duo-t5-amigos-pantera.webp',     'BlackPanther-CG · Nahuel-Perez-1'],
    ['logos/duos/duo-t5-reencuentro.webp',       'Ivan_Cabj_La12 · TP-MADLIONSYT'],
    ['logos/duos/duo-t5-coordinador.webp',       'Juan_Martinez4 · zPibu__'],
    ['logos/duos/duo-t5-k2-defensa-v2.webp','rivarola90 · Huber236 · Kit 2'],
  ].map(([p, cap]) => ({ src: mediaUrl(p), cap }));
  const imgs = [$('hero-a'), $('hero-b')], cap = $('hero-cap');
  let cur = 0, front = 0, timer = null, busy = false;
  const slides = SLIDES.slice();

  // Transición: la foto nueva entra con una cortina lateral (hacia el lado de la flecha) y un
  // zoom leve; mientras se muestra hace un acercamiento lento (Ken Burns); la anterior se oscurece
  // y se aleja. Con "reducir movimiento" queda el fundido simple del CSS.
  const EASE = 'cubic-bezier(.77,0,.18,1)';
  function kenBurns(img) {
    if (reduced || !img.animate) return;
    img.getAnimations().forEach(a => a.cancel());
    img.animate([{ transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 7000, easing: 'linear', fill: 'forwards' });
  }
  function show(idx, dir = 1) {
    if (busy || !slides.length) return;
    idx = (idx + slides.length) % slides.length;
    if (idx === cur) return;
    busy = true;
    const next = imgs[1 - front], prev = imgs[front], s = slides[idx];
    next.onload = () => {
      front = 1 - front; cur = idx; cap.textContent = s.cap;
      if (reduced || !next.animate) {
        next.style.opacity = '1'; prev.style.opacity = '0'; busy = false; return;
      }
      next.getAnimations().forEach(a => a.cancel());
      next.style.transition = 'none'; next.style.opacity = '1'; next.style.zIndex = '1'; prev.style.zIndex = '0';
      const from = dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
      const wipe = next.animate([
        { clipPath: from, transform: 'scale(1.14)' },
        { clipPath: 'inset(0 0 0 0)', transform: 'scale(1.06)' },
      ], { duration: 1300, easing: EASE });
      prev.animate([
        { transform: getComputedStyle(prev).transform === 'none' ? 'scale(1)' : getComputedStyle(prev).transform, filter: 'brightness(1)' },
        { transform: 'scale(.96)', filter: 'brightness(.35)' },
      ], { duration: 1300, easing: EASE, fill: 'forwards' });
      cap.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 500, easing: 'ease-out', fill: 'backwards' });
      wipe.onfinish = () => {
        prev.getAnimations().forEach(a => a.cancel());
        prev.style.transition = 'none'; prev.style.opacity = '0';
        kenBurns(next);
        busy = false;
      };
    };
    // Si una dupla todavía no está subida, se saltea sin cortar la rotación.
    next.onerror = () => { slides.splice(idx, 1); if (idx < cur) cur--; busy = false; show(idx); };
    next.alt = s.cap;
    next.src = s.src;
  }
  // Las duplas se precargan de a una en el orden de la rotación; el cambio automático solo pasa
  // a una foto ya descargada (si la siguiente no llegó, espera esa sola), así nunca se ve el
  // hueco de una foto que todavía baja.
  const preload = s => s.p ||= new Promise(res => {
    const im = new Image();
    im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => { s.ok = true; res(); });
    im.onerror = () => { s.bad = true; res(); };
    im.src = s.src;
  });
  (async () => { for (const s of SLIDES.slice(1)) await preload(s); })();
  function advance() {
    const idx = (cur + 1) % slides.length, s = slides[idx];
    if (s.ok || idx === 0) return show(idx);
    clearInterval(timer);
    preload(s).then(() => {
      if (s.bad) { const i = slides.indexOf(s); if (i > 0) slides.splice(i, 1); }
      else show(slides.indexOf(s));
      start();
    });
  }
  const start = () => { clearInterval(timer); if (!reduced) timer = setInterval(advance, 6000); };
  $('hero-prev').addEventListener('click', () => { show(cur - 1, -1); start(); });
  $('hero-next').addEventListener('click', () => { show(cur + 1); start(); });
  const visual = document.querySelector('.hero-visual');
  visual.addEventListener('mouseenter', () => clearInterval(timer));
  visual.addEventListener('mouseleave', start);
  const first = imgs[0];
  if (first.complete) kenBurns(first); else first.addEventListener('load', () => kenBurns(first), { once: true });
  start();
})();

/* ── TWITCH EN VIVO (sobre la imagen del hero) ── */
(function () {
  const CHANNEL = 'topsecretfc';
  const liveWrap = $('hero-live-wrap'), liveFrame = $('hero-live-frame');
  let isLive = false;
  function setLive(live) {
    if (live === isLive) return;
    isLive = live;
    liveFrame.src = live ? `https://player.twitch.tv/?channel=${CHANNEL}&parent=${location.hostname || 'localhost'}&muted=true&autoplay=true` : '';
    liveWrap.classList.toggle('on', live);
    liveWrap.closest('.hero-card').classList.toggle('is-live', live);
  }
  // Los vivos solo pasan entre 22:30 y 00:30 ART — fuera de esa franja (con
  // margen) ni siquiera se pregunta al Worker, para no gastar cuota de KV.
  function isLiveWindow() {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Argentina/Buenos_Aires', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const mins = +parts.find(p => p.type === 'hour').value * 60 + +parts.find(p => p.type === 'minute').value;
    return mins >= 21 * 60 + 45 || mins <= 45;
  }
  async function checkLive() {
    if (!isLiveWindow()) { setLive(false); return; }
    try { setLive(!!(await (await fetch(WORKER + '/twitch-live')).json()).live); } catch (e) { /* deja el estado actual */ }
  }
  checkLive();
  setInterval(checkLive, 45000);
})();
