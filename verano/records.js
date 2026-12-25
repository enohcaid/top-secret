// Pizarras de récords compartidas por todos los que juegan (Worker /verano-records?juego=…, top 10 por juego en KV).
// Al terminar un juego en modo récord, si el puntaje entra en el top 10, se ofrece anotarse con un nombre; después se muestra la pizarra.
import { compartirRecord } from './compartir.js';
const URL_R = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/verano-records';
const NOMBRE = 'verano-nombre';
const esc = x => String(x).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

// Juegos con pizarra: nombre, unidad (singular/plural) y cómo se juega el modo récord.
export const JUEGOS = {
  jueguito: { nombre: 'Jueguito', uno: 'toque', varios: 'toques', como: 'Toques sin que la pelota toque la arena.' },
  travesano: { nombre: 'Travesaño', uno: 'travesaño', varios: 'travesaños', como: 'Travesaños seguidos. El primero que errás termina la serie.' },
  desborde: { nombre: 'Desborde', uno: 'gambeteado', varios: 'gambeteados', como: 'Defensores gambeteados por la banda hasta perder tres pelotas.' },
  pase: { nombre: 'Pase al hueco', uno: 'asistencia', varios: 'asistencias', como: 'Pases al hueco hasta que te corten tres.' },
  guardavidas: { nombre: 'Guardavidas', uno: 'rescate', varios: 'rescates', como: 'Bañistas rescatados hasta que se te escapen tres.' },
  simon: { nombre: 'Memoria musical', uno: 'nota', varios: 'notas', como: 'La secuencia más larga que repetiste sin errar.' },
  surf: { nombre: 'Surf', uno: 'punto', varios: 'puntos', como: 'Puntaje de una ola de dos minutos en Copacabana (sin cámara lenta).' },
  jetski: { nombre: 'Jetski', uno: 'punto', varios: 'puntos', como: 'Puntaje de una vuelta por la costa de Antalya: trucos, pasadas cerca de las rocas y bonus por tiempo.' },
};
const unidad = (j, n) => n === 1 ? JUEGOS[j].uno : JUEGOS[j].varios;

export async function tabla(juego = 'jueguito') {
  try { const r = await fetch(`${URL_R}?juego=${juego}`, { cache: 'no-store' }); return (await r.json()).tabla || []; } catch { return null; }
}
const entra = (t, n) => n > 0 && (t.length < 10 || n > t[t.length - 1].toques);

function capa(html) {
  const p = document.createElement('div'); p.id = 'records'; p.setAttribute('role', 'dialog'); p.innerHTML = `<div class="rc-caja">${html}</div>`;
  document.querySelector('#escena').appendChild(p); return p;
}
const filas = (t, resaltar) => '<ol class="rc-lista">' + t.map((f, i) => `<li class="${resaltar && f.nombre === resaltar.nombre && f.toques === resaltar.toques ? 'yo' : ''}"><span class="rc-pos">${i + 1}</span><b>${esc(f.nombre)}</b><em>${Number(f.toques).toLocaleString('es-AR')}</em></li>`).join('') + '</ol>';

// Muestra la pizarra. Con solapas (todos los juegos) salvo que se pida uno solo.
// jugar: si es true, cada pizarra tiene "Jugar por el récord"; devuelve el id del juego elegido (o null si cierra).
// compartir: { n, puesto, nombre } → botón "Compartir" (después de anotarse): imagen del récord para la historia.
export async function verPizarra(resaltar = null, t = null, { juego = 'jueguito', jugar = false, solo = false, compartir = null } = {}) {
  const ids = solo ? [juego] : Object.keys(JUEGOS);
  const p = capa(`<div class="rc-cab"><small>PIZARRA DE RÉCORDS</small><b class="rc-tit"></b><q class="rc-como"></q></div>`
    + (ids.length > 1 ? `<div class="rc-tabs" role="tablist">${ids.map(id => `<button type="button" role="tab" data-j="${id}">${JUEGOS[id].nombre}</button>`).join('')}</div>` : '')
    + '<div class="rc-cuerpo"></div>'
    + `<div class="rc-pie">${compartir ? '<button type="button" class="compartir">Compartir</button>' : ''}${jugar ? '<button type="button" class="jugar">Jugar por el récord</button>' : ''}<button type="button" class="principal listo">Listo</button></div>`);
  let actual = juego;
  const mostrar = async (id, tt) => {
    actual = id;
    p.querySelector('.rc-tit').textContent = JUEGOS[id].nombre;
    p.querySelector('.rc-como').textContent = JUEGOS[id].como + ' Los 10 mejores de todos los que jugaron.';
    p.querySelectorAll('.rc-tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.j === id));
    const cuerpo = p.querySelector('.rc-cuerpo'); cuerpo.innerHTML = '<p class="rc-cargando">Cargando…</p>';
    const tab = tt || await tabla(id);
    if (actual !== id) return;
    cuerpo.innerHTML = tab ? filas(tab, id === juego ? resaltar : null) : '<p class="rc-error">No se pudo cargar la pizarra. Probá en un rato.</p>';
  };
  p.querySelectorAll('.rc-tabs button').forEach(b => b.onclick = () => mostrar(b.dataset.j));
  mostrar(juego, t);
  const r = await new Promise(res => {
    p.querySelector('.listo').onclick = () => res(null);
    const j = p.querySelector('.jugar'); if (j) j.onclick = () => res(actual);
    const c = p.querySelector('.compartir'); if (c) c.onclick = () => compartirRecord({ juego: JUEGOS[juego].nombre, n: compartir.n, unidad: unidad(juego, compartir.n), puesto: compartir.puesto, nombre: compartir.nombre });
    p.querySelector('.listo').focus();
  });
  p.remove();
  return r;
}

// Después de un juego: si entra en el top 10, deja anotarse.
export async function anotarSiEntra(juego, n) {
  const t = await tabla(juego); if (!t || !entra(t, n)) return false;
  const puesto = t.filter(f => f.toques >= n).length + 1;
  let previo = ''; try { previo = localStorage.getItem(NOMBRE) || ''; } catch {}
  const p = capa(`<div class="rc-cab"><small>¡ENTRASTE AL TOP 10 · ${esc(JUEGOS[juego].nombre.toUpperCase())}!</small><b>${n} ${unidad(juego, n)} · puesto ${puesto}</b><q>Anotate en la pizarra de récords: la ven todos los que juegan.</q></div>`
    + `<label class="rc-nombre">Tu nombre<input type="text" maxlength="20" autocomplete="nickname" value="${esc(previo)}" placeholder="Como quieras que figure"></label>`
    + '<p class="rc-error" hidden></p><div class="rc-pie"><button type="button" class="no">No, gracias</button><button type="button" class="principal si">Anotarme</button></div>');
  const inp = p.querySelector('input'), err = p.querySelector('.rc-error'); inp.focus(); inp.select();
  const res = await new Promise(r => {
    p.querySelector('.no').onclick = () => r(null);
    const enviar = async () => {
      const nombre = inp.value.trim(); if (nombre.length < 2) { err.hidden = false; err.textContent = 'Poné un nombre de al menos 2 letras.'; return; }
      p.querySelector('.si').disabled = true;
      try {
        const rr = await fetch(URL_R, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ juego, nombre, toques: n }) });
        const j = await rr.json();
        if (!rr.ok) { err.hidden = false; err.textContent = j.error === 'esperá un momento' ? 'Esperá un minuto y probá de nuevo.' : 'No se pudo anotar.'; p.querySelector('.si').disabled = false; return; }
        try { localStorage.setItem(NOMBRE, nombre); } catch {}
        r({ tabla: j.tabla, puesto: j.puesto, yo: j.entra ? { nombre: nombre.replace(/[^\p{L}\p{N} _.\-]/gu, '').trim().slice(0, 20), toques: n } : null });
      } catch { err.hidden = false; err.textContent = 'Sin conexión: no se pudo anotar.'; p.querySelector('.si').disabled = false; }
    };
    p.querySelector('.si').onclick = enviar; inp.onkeydown = e => { if (e.key === 'Enter') enviar(); };
  });
  p.remove();
  if (res) await verPizarra(res.yo, res.tabla, { juego, solo: true, compartir: res.yo ? { n, puesto: res.puesto || (res.tabla.findIndex(f => f.nombre === res.yo.nombre && f.toques === n) + 1), nombre: res.yo.nombre } : null });
  return !!res;
}
