// Memoria musical (desafío de cansitrGd22_ y de Agus): repetí la secuencia de notas; cada ronda suma una.
import { estado } from './verano.js';
import { audio } from './sonido.js';
import { otraVez } from './reintento.js';

const PADS = [['#ff6a4d', 392], ['#ffcf53', 523], ['#3ccf7a', 659], ['#3d6fd9', 784]];

function nota(hz, ms) {
  // Este juego necesita sonido: lo usa aunque el botón general esté apagado, bajito.
  try {
    const ctx = audio(); ctx.resume();
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = hz;
    g.gain.setValueAtTime(estado.sonido ? .12 : .06, ctx.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + ms / 1000);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + ms / 1000);
  } catch {}
}

export function simon({ titulo = 'Memoria musical', meta = 7, rival = '', record = null } = {}) {
  return new Promise(res => {
    const caja = document.createElement('div'); caja.className = 'jueguito simon';
    caja.innerHTML = `<div class="jueguito-tit"><b>${titulo}</b> · ronda <span class="s-ronda">1</span>${isFinite(meta) ? ' de ' + meta : ''}</div>
      <div class="s-pads">${PADS.map(([c], i) => `<button type="button" class="s-pad" data-i="${i}" style="--c:${c}" aria-label="Nota ${i + 1}"></button>`).join('')}</div>
      <p class="s-txt">Escuchá y mirá la secuencia${rival ? ' de ' + rival : ''}. Después repetila.</p>`;
    document.querySelector('#escena').appendChild(caja);
    const pads = [...caja.querySelectorAll('.s-pad')], txt = caja.querySelector('.s-txt'), espera = ms => new Promise(r => setTimeout(r, ms));
    const prender = async (i, ms) => { pads[i].classList.add('on'); nota(PADS[i][1], ms); await espera(ms); pads[i].classList.remove('on'); };
    const seq = []; let turno = false, pos = 0, terminar;
    const fin = new Promise(r => terminar = r);
    pads.forEach((p, i) => p.onclick = async () => {
      if (!turno) return;
      prender(i, 220);
      if (i !== seq[pos]) { turno = false; txt.textContent = 'Uh, esa no era.'; nota(150, 500); await espera(1100); return terminar(seq.length - 1); }
      if (++pos === seq.length) { turno = false; if (seq.length >= meta) { txt.textContent = '¡Perfecto!'; await espera(900); return terminar(seq.length); } txt.textContent = '¡Bien! Otra más.'; await espera(800); ronda(); }
    });
    async function ronda() {
      seq.push(Math.floor(Math.random() * 4)); caja.querySelector('.s-ronda').textContent = seq.length;
      txt.textContent = 'Mirá…'; await espera(500);
      const ms = Math.max(260, 520 - seq.length * 30);
      for (const i of seq) { await prender(i, ms); await espera(110); }
      pos = 0; turno = true; txt.textContent = 'Tu turno.';
    }
    ronda();
    fin.then(async n => { const otra = await otraVez({ gano: n >= meta, siempre: !isFinite(meta), titulo: `${n} nota${n === 1 ? '' : 's'} seguida${n === 1 ? '' : 's'}`, detalle: isFinite(meta) ? `Hay que llegar a ${meta}.` : '', record, n }); caja.remove(); res(otra ? simon({ titulo, meta, rival, record }) : n); });
  });
}
