// La competencia: la pizarra de récords con todos los juegos y "Jugar por el récord" (modo récord = sin final,
// hasta quedarte sin vidas). Al terminar, si entra en el top 10, te anotás. La abren fedeavv9 (playa y predio).
import { cam } from './mundo.js';
import { estado } from './verano.js';
import { verPizarra } from './records.js';
import { jueguito } from './jueguito.js';
import { travesano } from './travesano.js';
import { desborde } from './desborde.js';
import { pase } from './pase.js';
import { guardavidas } from './guardavidas.js';
import { simon } from './simon.js';

const SIN_FIN = Infinity;
// Cada juego anota en la pizarra después de cada intento y ofrece reintentar ahí mismo (reintento.js).
const JUGAR = {
  jueguito: () => jueguito({ titulo: 'Jueguito · por el récord', meta: SIN_FIN }),
  travesano: () => travesano({ titulo: 'Travesaño · por el récord', meta: SIN_FIN, record: 'travesano' }),
  desborde: () => desborde({ titulo: 'Desborde · por el récord', meta: SIN_FIN, record: 'desborde' }),
  pase: () => pase({ titulo: 'Pase al hueco · por el récord', meta: SIN_FIN, vidas: 3, record: 'pase' }),
  guardavidas: () => guardavidas({ titulo: 'Guardavidas · por el récord', meta: SIN_FIN, vidas: 3, record: 'guardavidas' }),
  simon: () => simon({ titulo: 'Memoria musical · por el récord', meta: SIN_FIN, record: 'simon' }),
  // el surf es otra página (verano/surf/): se abre en la misma pestaña (Juan, 2027-01-01) con el jugador que estás usando y anota solo
  surf: () => { location.href = 'surf/?jugador=' + encodeURIComponent(estado.jugador?.gt || ''); },
  // el jetski también (verano/jetski/, 2026-12-24)
  jetski: () => { location.href = 'jetski/?jugador=' + encodeURIComponent(estado.jugador?.gt || ''); },
};

export async function abrirCompetencia(juego = 'jueguito') {
  cam.pausa = true;
  try {
    for (;;) {
      const id = await verPizarra(null, null, { juego, jugar: true });
      if (!id) return;
      juego = id;
      await JUGAR[id]();
    }
  } finally { cam.pausa = false; }
}
