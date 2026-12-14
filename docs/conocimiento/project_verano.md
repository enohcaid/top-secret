# Verano en Río (página /verano) — 2026-12-14

Pedido de Juan: experiencia interactiva de verano, página aparte (no reemplaza el inicio). Nació de "Último Sol", un prototipo que hizo ChatGPT (GPT-6.3 Astra, modo Work) la noche del 13/12. Sus fondos y retratos animé quedaron bien. Los jugadores dibujados por código y el "360°" falso no.

## Decisiones de Juan
- **Inicio de la página:** subís al avión. En la cabina cada jugador está sentado en su asiento, y esa cabina es la pantalla de selección.
- **Juego:** ayudar al jugador elegido.
  - De día tiene un problema que no lo deja ir a entrenar a la noche. Se resuelve con clics.
  - A la noche, en la cancha, hay otro puzzle para que pueda descansar.
  - Después vuelve el día con un problema nuevo, y así sigue el ciclo.
- **Dónde se patea qué:** en la playa se patean penales. En el predio de entrenamiento, tiros libres con barrera.
- **Movimiento:** 2 o 3 imágenes que alternan. Interacción en cada clic: cuantas más interacciones, mejor.
- **Reparto del trabajo:** "manejalo como te parezca, teniendo en cuenta los límites de ambos". Quedó así:
  - ChatGPT genera todas las ilustraciones, con el pipeline `generateImage` (chat nuevo, se borra después).
  - Claude programa la página y revisa cada imagen ampliada.
  - Work/Astra no escribe el código: no verifica lo que entrega.

## Dónde está
- `propuestas/verano/`, que no se sube al repo:
  - `GUION.md`: recorrido, problemas por jugador e imágenes.
  - `generar.mjs`: pedidos `cabina`, `sentado-<gt>`, `penal-<gt>` y `libre-<gt>`.
  - `ref/`: retratos y fondos rescatados de Último Sol, que se usan como ancla de estilo.
  - `gen/`: las imágenes generadas.
- **Cuadros de movimiento:**
  - Se piden como hoja de 3 cuadros en una sola imagen, para que salgan consistentes, sobre fondo magenta #FF00FF.
  - Después se recortan y se les saca el fondo con sharp.
- **Antes de generar:** chequear que no esté corriendo la generación diaria, porque usan el mismo Chrome en el puerto 9222. Evitar 06:00–06:45.
- **Ideas de Juan (2026-12-14):** escenas en capas (fondo → objetos interactivos → personajes sobre los objetos) y busto grande moviendo la boca al hablar (hoja de 3 cuadros por jugador).
- **Piloto:** primero un jugador completo (Juan_Martinez4). Se escala a los 10 recién cuando Juan lo apruebe.

## Estado (2026-12-14)
- **Piloto armado y probado entero:**
  - Recorrido completo: intro, cabina por filas, ventanilla, día en la playa, cavar y encontrar la cinta, penales contra Ivan_Cabj_La12, noche con tiros libres con barrera, ordenar las fichas y paso al día 2.
  - Código en `propuestas/verano/sitio/`: `verano.js` (escenas), `tiro.js` (penal y tiro libre), `datos.js`.
  - Pesa unos 2 MB.
- **Vista privada para Juan:** artifact `f1c42387-7b26-4f7f-add5-8299eac3ff71`. El artifact no carga imágenes remotas, por eso las fichas van locales en `img/ficha-*.webp`.
- **Gotchas:**
  - La cabina tiene que mostrar los asientos de frente, no los respaldos.
  - Los adjuntos van al 90% del tamaño: un resultado del mismo tamaño que un adjunto se descartaba.
  - De espaldas, el número va del lado izquierdo de la imagen.
  - El recortador separa las figuras por piezas conectadas; una sola columna no alcanza, porque un guante de un cuadro se metía en el espacio del otro.
- **Pendiente:**
  - Bustos que hablan.
  - Escena en capas, con objetos y compañeros.
  - Vista aérea de Río desde la ventanilla.
  - Los otros 9 jugadores.
  - Más problemas por jugador.
  - Pasar a `/verano` en el repo, con imágenes en R2 y su og:image.
