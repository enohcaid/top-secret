// Al terminar un minijuego: si no llegaste a la meta (o jugás por el récord), la tarjeta "Reintentar / Salir" aparece
// encima del mismo juego, sin volver al mundo. Si ganaste una misión, se sigue de largo (reintentar no puede borrar lo ganado).
// Si el juego va a la pizarra de récords, primero se ofrece anotarse y después la tarjeta.
import { anotarSiEntra } from './records.js';

export async function otraVez({ gano = false, titulo = '', detalle = '', record = null, n = 0, siempre = false } = {}) {
  if (record && n > 0) await anotarSiEntra(record, n);
  if (gano && !siempre) return false;
  const p = document.createElement('div'); p.className = 'otra-vez'; p.setAttribute('role', 'dialog');
  p.innerHTML = `<div class="ov-caja"><b>${titulo || (gano ? '¡Bien!' : 'Casi')}</b>${detalle ? `<p>${detalle}</p>` : ''}`
    + '<div class="ov-pie"><button type="button" class="salir">Salir</button><button type="button" class="principal otra">Reintentar</button></div></div>';
  document.querySelector('#escena').appendChild(p);
  const b = p.querySelector('.otra'); b.focus();
  const r = await new Promise(ok => {
    b.onclick = () => ok(true); p.querySelector('.salir').onclick = () => ok(false);
    p.onkeydown = e => { if (e.key === 'Escape') ok(false); };
  });
  p.remove();
  return r;
}
