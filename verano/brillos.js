// Tarjetas brillantes del plantel: cada uno de los 10 tiene un desbloqueo escondido (en la playa o en el predio).
import { estado, guardar, hudMochila, sonar } from './verano.js';
import { JUGADORES } from './datos.js';

// Qué lo desbloquea (se muestra en la tarjeta una vez conseguida).
export const BRILLOS = {
  'Juan_Martinez4': 'Descubriste que fue el maestro de Guille.',
  'Ivan_Cabj_La12': 'Le hiciste 5 de 5 penales.',
  'RS32-DaniStone': 'Encontraste su foto del ascenso en la cartelera del predio.',
  'rivarola90': 'Ganaste el futvóley jugando con él.',
  'Guiidow': 'Ganaste el futvóley con él por 10 a 4 o más.',
  'fedeavv9': 'Hiciste 25 toques de jueguito.',
  'BlackPanther-CG': 'Le conseguiste la yerba en el vestuario.',
  'Cabers14': 'Le devolviste el botín que estaba en la torre de luz.',
  'Huber236': 'Lo viste hacer el moonwalk con Tacet Sin.',
  'menardi__14': 'Le abriste el portón cuando llegó tarde.',
};

// Desbloquea la tarjeta brillante (y la figurita común, si faltaba) y la muestra.
export function brillo(gt) {
  const m = estado.mision; if (!m) return;
  m.brillos ||= [];
  if (m.brillos.includes(gt)) return Promise.resolve(false);
  m.brillos.push(gt); if (!m.figuritas.includes(gt)) m.figuritas.push(gt);
  guardar(); hudMochila();
  return mostrarBrillo(gt, true);
}

export function mostrarBrillo(gt, nueva = false) {
  const j = JUGADORES.find(x => x.gt === gt);
  return new Promise(res => {
    const capa = document.createElement('div'); capa.className = 'carta-capa brillo-capa';
    capa.innerHTML = `<small>${nueva ? '¡Tarjeta brillante desbloqueada!' : 'Tarjeta brillante'}</small>
      <div class="tarjeta-brillo"><img src="${j.ficha}" alt=""><i class="holo"></i><div class="tb-pie"><b>${j.num}</b><span>${gt}</span></div></div>
      <p>${BRILLOS[gt]}</p>`;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'principal'; b.textContent = 'Guardar en el álbum';
    b.onclick = () => { capa.remove(); res(true); }; capa.appendChild(b);
    document.querySelector('#escena').appendChild(capa); b.focus({ preventScroll: true });
    if (nueva) [784, 988, 1175, 1568].forEach((hz, i) => setTimeout(() => sonar(hz, .18, hz), i * 110));
  });
}
