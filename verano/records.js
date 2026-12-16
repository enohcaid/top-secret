// Pizarra de récords de jueguito, compartida por todos los que juegan (Worker /verano-records, top 10 en KV).
// Al terminar un jueguito, si el puntaje entra en el top 10, se ofrece anotarse con un nombre; después se muestra la pizarra.
const URL_R = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/verano-records';
const NOMBRE = 'verano-nombre';
const esc = x => String(x).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

export async function tabla() {
  try { const r = await fetch(URL_R, { cache: 'no-store' }); return (await r.json()).tabla || []; } catch { return null; }
}
const entra = (t, n) => n > 0 && (t.length < 10 || n > t[t.length - 1].toques);

function capa(html) {
  const p = document.createElement('div'); p.id = 'records'; p.setAttribute('role', 'dialog'); p.innerHTML = `<div class="rc-caja">${html}</div>`;
  document.querySelector('#escena').appendChild(p); return p;
}
const filas = (t, resaltar) => '<ol class="rc-lista">' + t.map((f, i) => `<li class="${f === resaltar || (resaltar && f.nombre === resaltar.nombre && f.toques === resaltar.toques) ? 'yo' : ''}"><span class="rc-pos">${i + 1}</span><b>${esc(f.nombre)}</b><em>${f.toques}</em></li>`).join('') + '</ol>';

// Muestra la pizarra (y resalta una fila, si se pasa).
export async function verPizarra(resaltar = null, t = null) {
  t ||= await tabla();
  const p = capa(`<div class="rc-cab"><small>PIZARRA DE RÉCORDS</small><b>Jueguito</b><q>Los 10 mejores de todos los que jugaron.</q></div>`
    + (t ? filas(t, resaltar) : '<p class="rc-error">No se pudo cargar la pizarra. Probá en un rato.</p>')
    + '<div class="rc-pie"><button type="button" class="principal">Listo</button></div>');
  await new Promise(r => { const b = p.querySelector('button'); b.onclick = r; b.focus(); });
  p.remove();
}

// Después de un jueguito: si entra en el top 10, deja anotarse.
export async function anotarSiEntra(toques) {
  const t = await tabla(); if (!t || !entra(t, toques)) return false;
  const puesto = t.filter(f => f.toques >= toques).length + 1;
  let previo = ''; try { previo = localStorage.getItem(NOMBRE) || ''; } catch {}
  const p = capa(`<div class="rc-cab"><small>¡ENTRASTE AL TOP 10!</small><b>${toques} toques · puesto ${puesto}</b><q>Anotate en la pizarra de récords: la ven todos los que juegan.</q></div>`
    + `<label class="rc-nombre">Tu nombre<input type="text" maxlength="20" autocomplete="nickname" value="${esc(previo)}" placeholder="Como quieras que figure"></label>`
    + '<p class="rc-error" hidden></p><div class="rc-pie"><button type="button" class="no">No, gracias</button><button type="button" class="principal si">Anotarme</button></div>');
  const inp = p.querySelector('input'), err = p.querySelector('.rc-error'); inp.focus(); inp.select();
  const res = await new Promise(r => {
    p.querySelector('.no').onclick = () => r(null);
    const enviar = async () => {
      const nombre = inp.value.trim(); if (nombre.length < 2) { err.hidden = false; err.textContent = 'Poné un nombre de al menos 2 letras.'; return; }
      p.querySelector('.si').disabled = true;
      try {
        const rr = await fetch(URL_R, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre, toques }) });
        const j = await rr.json();
        if (!rr.ok) { err.hidden = false; err.textContent = j.error === 'esperá un momento' ? 'Esperá un minuto y probá de nuevo.' : 'No se pudo anotar.'; p.querySelector('.si').disabled = false; return; }
        try { localStorage.setItem(NOMBRE, nombre); } catch {}
        r({ tabla: j.tabla, yo: j.entra ? { nombre: nombre.replace(/[^\p{L}\p{N} _.\-]/gu, '').trim().slice(0, 20), toques } : null });
      } catch { err.hidden = false; err.textContent = 'Sin conexión: no se pudo anotar.'; p.querySelector('.si').disabled = false; }
    };
    p.querySelector('.si').onclick = enviar; inp.onkeydown = e => { if (e.key === 'Enter') enviar(); };
  });
  p.remove();
  if (res) await verPizarra(res.yo, res.tabla);
  return !!res;
}
