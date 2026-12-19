// Secretos del viaje: lista única (playa + predio). El total sale de acá, no de un número escrito a mano.
// Cada uno tiene dos pistas: una vaga y una clara (la que da el sistema de pistas si ya pediste la vaga).
import { estado, guardar, hudMochila, sonar, cartel } from './verano.js';

export const SECRETOS = [
  // Playa: utilería
  { id: 'toalla', lugar: 'playa', vaga: 'El capitán siempre deja algo suyo bordado cerca de la sombrilla.', clara: 'Tocá la toalla de la playa.' },
  { id: 'heladerita', lugar: 'playa', vaga: 'Hay algo de contrabando que viajó desde Argentina.', clara: 'Abrí la heladerita de la playa.' },
  { id: 'castillo', lugar: 'playa', vaga: 'El nene del castillo es hincha de alguien. Mirá bien su obra.', clara: 'Tocá el castillo de arena varias veces (4).' },
  { id: 'parada', lugar: 'playa', vaga: '¿Cómo se llega al predio? Alguien de la playa lo sabe… o algún cartel.', clara: 'Tocá el cartel de la parada del colectivo.' },
  { id: 'cartel', lugar: 'playa', vaga: 'Hay un cartel que alguien corrigió con fibra.', clara: 'Leé el cartel de "Prohibido jugar a la pelota".' },
  { id: 'coco', lugar: 'playa', vaga: 'Algunas palmeras no aguantan que las molesten.', clara: 'Tocá la misma palmera tres veces.' },
  // Playa: leyendas (al aparecer cada ex jugador)
  { id: 'ley-zPibu__', lugar: 'playa', vaga: 'Hay un truco a medio jugar. Falta un jugador.', clara: 'Tocá dos veces la mesa con el mazo de truco.' },
  { id: 'ley-Zurdo-_CABJ12', lugar: 'playa', vaga: 'Alguien ronca muy fuerte en la playa.', clara: 'Tocá dos veces la torre del guardavidas.' },
  { id: 'ley-Lautavester7', lugar: 'playa', vaga: 'Una tabla de surf está mojada: alguien acaba de salir del agua.', clara: 'Tocá dos veces la tabla de surf mojada.' },
  { id: 'ley-cansitrGd22_', lugar: 'playa', vaga: 'Con buena música, alguien no se puede quedar quieto.', clara: 'Poné dos temas en el parlante de la playa.' },
  // Playa: lo que vuela y flota
  { id: 'avioneta', lugar: 'playa', vaga: 'Mirá al cielo: algo pasa con un mensaje.', clara: 'Tocá la avioneta del cartel.' },
  { id: 'botella', lugar: 'playa', vaga: 'El mar trae algo para leer.', clara: 'Tocá la botella que flota cerca de la orilla.' },
  // Predio
  { id: 'diez', lugar: 'predio', vaga: 'De noche, alguien con la 10 se metió a ver el entrenamiento.', clara: 'Terminá la tarea de la pizarra del predio: aparece el de la 10 en la tribuna. Hablale.' },
  { id: 'siete', lugar: 'predio', vaga: 'Alguien con la 7 está practicando tiros libres… y un festejo famoso.', clara: 'Ganale al de la 7 el desafío del travesaño (tres seguidos). Está al lado del arco de los tiros libres.' },
  { id: 'ags', lugar: 'predio', vaga: 'En la pared del vestuario hay un afiche que todos los gamers conocen.', clara: 'Tocá el afiche de la AGS al lado de la puerta del vestuario.' },
  { id: 'perro', lugar: 'predio', vaga: 'El predio tiene un guardián de cuatro patas. Hacete amigo.', clara: 'Acariciá al perro del predio tres veces.' },
  { id: 'eli', lugar: 'predio', vaga: 'Alguien con un pañuelo celeste mira entrenar al 16 sin que lo vean.', clara: 'Conseguí la brillante de TP-MADLIONSYT en el predio y buscá a su amigo escondido al costado del arco.' },
];
export const TOTAL = SECRETOS.length;

// Marca un secreto como descubierto (true la primera vez). alDescubrir: lo que hace cada lugar además (p. ej. eventos de rivales).
export function secreto(id, alDescubrir) {
  const m = estado.mision; if (!m) return false;
  m.secretos ||= [];
  if (m.secretos.includes(id)) return false;
  m.secretos.push(id); guardar(); hudMochila(); sonar(1046, .2, 1568); alDescubrir?.(id);
  setTimeout(() => cartel(`Secreto ${m.secretos.length} de ${TOTAL}`, 1500, 'var(--oro)'), 300);
  return true;
}
