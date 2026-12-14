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

## Versión 2: la playa como mundo 360 (2026-12-14)
Feedback de Juan sobre el piloto: "me gusta, pero está demasiado pequeño, poco desafiante… necesito una playa 360, llena de vida, objetos, que estén todos los jugadores interactuando… sé ambicioso".
- **Motor** `sitio/mundo.js` (canvas 2.5D, sin librerías):
  - El panorama va en un cilindro que gira; la arena, el mar, la espuma y la arena mojada se dibujan por código.
  - Personajes y objetos son figuras con posición en metros, ordenadas por distancia y con sombra.
  - Barriletes y gaviotas se dibujan por código.
  - Hay radar, flecha al objetivo y colisiones.
  - Controles: arrastrar, tocar la arena, WASD.
- **Panorama** (`armar-panorama.mjs`):
  - 4 paneles de ChatGPT pedidos en cadena (cada uno con el anterior adjunto).
  - Los paneles de mar se cortan en el horizonte, porque el agua de abajo la pone el motor; los de tierra, donde empieza la arena.
  - Se llevan a la misma altura y se funden en franjas de 160 px.
  - El panel del morro va espejado, para que sus edificios empalmen con la costanera.
  - El `giro` del motor pone el centro del mar en yaw 0.
- **Juego** `sitio/playa.js`:
  - Misión encadenada: Juan → Dani (fotos) → BlackPanther (cargador a cambio del termo enterrado) → cavar → Dani → nene del castillo → penales con Iván → Juan.
  - Figuritas de los 10 jugadores por misiones secundarias: ojota, vincha, guante y celular enterrados; jueguito con fedeavv9; futvóley con Guiidow; colectivo de menardi (la respuesta la da Huber).
  - Progreso guardado en `localStorage`.
  - `?playa` entra directo a la playa (para probar).
- **Penales** (`tiro.js`):
  - Primer toque apunta; el segundo para la barra de fuerza (dorado = perfecto, rojo = por arriba).
  - El arquero recuerda hacia qué lado pateaste y adivina más con los días.
- **Imágenes:**
  - Las hojas de objetos sueltos se recortan con `recortar.mjs <hoja> 500 6 --sueltos=nombres`.
  - Los pedidos del lote A se lanzan con `node propuestas/verano/generar.mjs loteA --resto`.
- **Publicado en `topsecret.ar/verano/`** (2026-12-14, con el OK de Juan; todavía sin enlace desde el inicio):
  - Se trabaja en `propuestas/verano/sitio/` y se publica con `node propuestas/verano/publicar.mjs`.
  - Ese script sube las imágenes a R2 en `verano/img-<huella>/` (carpeta nueva si cambia alguna, porque /media se cachea un año).
  - También copia HTML/JS/CSS a `verano/` con las rutas a R2 y agrega la og:image (`logos/og/og-verano.jpg`).
  - Después: commit + push.
  - Rehechos: Juan sin cinta de capitán (lugar y penal), porque la perdió. Dani sobre verde, porque su pelo magenta se borraba con el recorte magenta (`recortar.mjs … --verde`).
- **Futvóley** (`futvoley.js`, idea de Juan 2026-12-14): vista de costado con un palo en el medio. Elegís jugar como rivarola90 o Guiidow y al otro lo maneja la compu. Te movés de izquierda a derecha (mouse, dedo o A-D) y saltás con clic. Gana el primero a 10 y la figurita de Guiidow sale si ganás. Reemplaza al "jueguito de cabezazos", que era igual al de fedeavv9. Probado: un jugador atento gana 10-6; uno al azar pierde 0-10.
- **Ronda de observaciones de Juan (2026-12-14):**
  - Arena con textura: grano en patrón por franjas de profundidad, manchas grandes y piedritas/caracoles fijos en el mundo.
  - Montículos camuflados como lomitas del color de la arena; los que esconden algo brillan cada tanto.
  - Instrucciones: botón "?" en el HUD, que se abre solo la primera vez.
  - Todo lo de la playa responde al tocarlo (rebote + globo de texto).
  - 10 secretos: toalla, heladerita, castillo (4 toques), parada (da el 583), cartel, palmera (3 toques) y las 4 leyendas.
  - **Leyendas** (ex jugadores de vacaciones, sin ropa del club, `ex-<gt>` sobre fondo verde), escondidas hasta que algo las hace aparecer:
    - Lautavester7: tocar dos veces la tabla de la derecha.
    - cansitrGd22_: poner música dos veces en el parlante.
    - zPibu__: tocar dos veces la mesa del truco.
    - Zurdo-_CABJ12: tocar dos veces la torre; aparece arriba de la torre.
  - Las leyendas cuentan el ascenso a Primera de VPN (campeones, mayo de 2025) y el Equipo de la Temporada (datos de `noticias-data.js`).
  - Avión: el jugador va sentado SIN asiento (`sentado-sin-asiento-<gt>`), encima de los asientos del fondo (`ASIENTOS` en `datos.js`).
  - Iván: se veía la silueta de reemplazo porque el código fijaba el cuadro 3 y él tiene uno solo.
- **Cartas secretas y rivales (2026-12-14)** — todo en `sitio/rivales.js`:
  - Cada leyenda, después de contar su historia, propone un desafío; si lo ganás te da su **carta secreta** (imagen `ex-<gt>` + partidos, goles, asistencias y promedio con reporte desde 2026). Desde el álbum se vuelve a abrir. La posición NO se muestra (no está cargada para ellos; no inventarla).
    - zPibu__: truco a 10 (`truco.js`: envido, real envido, truco/retruco/vale cuatro, mazo).
    - Lautavester7: 4 penales de 5 contra Iván, más difícil.
    - cansitrGd22_: memoria musical de 7 notas (`simon.js`).
    - Zurdo-_CABJ12: guardavidas, rescatar 12 sin perder 3 (`guardavidas.js`).
  - **13 rivales de Primera de VPN**, escondidos hasta que pasa algo en la playa (campo `evento` en `RIVALES`):
    - Salen del cruce entre los récords de cada club en la página de VPN y el plantel activo (`vpn-figuras.mjs` → `vpn/elegidos.json`).
    - Se muestra solo el nombre corto (Santi, Leo…), con la camiseta del club y el escudo, sin sponsors y descalzos.
    - Las caras son inventadas: no se copian de fotos reales.
    - Cada uno cita su récord real y propone un desafío: penales, jueguito, futvóley, memoria, guardavidas, truco a 6 o preguntas que se contestan jugando.
    - Ganarle da su figurita en la sección "Rivales de Primera de VPN" del álbum.
  - **Guille** (Guillermo Lencina, de Comunicaciones, amigo de Juan_Martinez4): a pedido de Juan, la figura se hizo a partir de su foto de perfil de WhatsApp.
    - La foto se sacó con `propuestas/verano/wa-foto.mjs`, que solo lee, a través del puente de PracticeMCS.
    - Aparece cuando Juan habla de él (desde el paso 1 de la misión).
    - Su desafío son preguntas sobre Juan.
  - Los eventos se disparan desde `playa.js` con `RV.evento(...)`: `fig-<gt>` al ganar una figurita, `sec-<id>` al encontrar un secreto, `hablo-<npc>`, `cavar-3`, `carrito-2`.
