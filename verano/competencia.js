// La competencia: la pizarra de récords con todos los juegos y "Jugar por el récord" (modo récord = sin final,
// hasta quedarte sin vidas). Al terminar, si entra en el top 10, te anotás. La abren fedeavv9 (playa y predio).
import { cam } from './mundo.js';
import { verPizarra, anotarSiEntra } from './records.js';
import { jueguito } from './jueguito.js';
import { travesano } from './travesano.js';
import { desborde } from './desborde.js';
import { pase } from './pase.js';
import { guardavidas } from './guardavidas.js';
import { simon } from './simon.js';

const SIN_FIN = Infinity;
const JUGAR = {
  jueguito: async () => { await jueguito({ titulo: 'Jueguito · por el récord', meta: SIN_FIN }); return null; }, // jueguito ya se anota solo
  travesano: () => travesano({ titulo: 'Travesaño · por el récord' }),
  desborde: async () => (await desborde({ titulo: 'Desborde · por el récord', meta: SIN_FIN }))?.pasados || 0,
  pase: () => pase({ titulo: 'Pase al hueco · por el récord', meta: SIN_FIN, vidas: 3 }),
  guardavidas: async () => (await guardavidas({ titulo: 'Guardavidas · por el récord', meta: SIN_FIN, vidas: 3 }))?.ok || 0,
  simon: () => simon({ titulo: 'Memoria musical · por el récord', meta: SIN_FIN }),
};

export async function abrirCompetencia(juego = 'jueguito') {
  cam.pausa = true;
  try {
    for (;;) {
      const id = await verPizarra(null, null, { juego, jugar: true });
      if (!id) return;
      juego = id;
      const n = await JUGAR[id]();
      if (n != null && !(await anotarSiEntra(id, n))) await new Promise(r => setTimeout(r, 200));
    }
  } finally { cam.pausa = false; }
}
