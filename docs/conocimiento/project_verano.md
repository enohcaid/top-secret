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
  - **HECHO 2026-12-21 (rival `rodri` en rivales.js, evento fig-Juan_Martinez4, penales 4/5; figura por Gemini web con la cuenta personal de Juan, a pedido explícito, GEMINI_WEB_OK=1). Racing (pedido de Juan, 2026-12-21):** el equipo de Racing Club va a ser lo que hoy es Hacha eSports. Sumarlo a Verano con su capitán, **"Rodri"** (gamertag `Rodriiakd22`, VPN 272971: 141 partidos en Hacha, T5–T11 en Primera, 22 figura, 25 vallas), como rival con figurita y desafío, igual que los rivales de `rivales.js`. Al hacerlo, preguntar si ya hay que cambiar el nombre de Hacha en el fixture y los escudos (`torneos-datos.js`): los nombres de rival tienen que coincidir exactos.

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
- **Predio 360 y tarjetas brillantes (2026-12-14)**:
  - **El predio.**
    - Es la noche: `sitio/predio.js` con el mismo motor, en modo `suelo: 'pasto'`. Ese modo dibuja césped con franjas de corte, la cal de la cancha (x ±13, z ±20) y la luz de las torres; una torre se puede apagar (`luces`).
    - Panorama `panorama-noche.webp`, que se arma con `armar-panorama.mjs noche`, en 4 paneles: edificio a z-, tribuna a x-, arco con el Cristo a z+, portón a x+.
    - Utilería `u-*` del lote E y el plantel en ropa de entrenamiento (`entrenar-<gt>`).
    - Misión: la pizarra (tiros libres 3 de 5) y después hablar con el jugador para ir a descansar.
    - Prueba directa: `?predio&prueba`, con `window.__predio`.
  - **Cameos.**
    - Tacet Sin: sin cara, capucha, auriculares dorados. Habla solo en inglés y nunca menciona IA.
    - Mantenimiento: gorra verde y taladro; arregla la torre apagada en 3 toques.
    - Huber236 en homenaje pop de los 80 (`cameo-huber-mj`): aparece cuando Tacet Sin pone música. En el pedido NO se nombra a Michael Jackson, porque ChatGPT lo rechaza.
  - **Tarjetas brillantes** (`sitio/brillos.js`): cada uno de los 10 tiene un desbloqueo escondido, y conseguirlo también da su figurita.
    - Juan: adivinarle a Guille que fue su maestro.
    - Iván: 5 de 5 penales.
    - rivarola90: ganar el futvóley jugando con él.
    - Guiidow: ganarlo con él por 10 a 4 o más.
    - fedeavv9: 25 toques.
    - Dani: la foto del ascenso, tocando 3 veces la cartelera.
    - BlackPanther: la yerba del vestuario.
    - Cabers: el botín que aparece en la torre de luz.
    - Huber: el moonwalk.
    - menardi: abrirle el portón.
- **Los 10 jugables y versión celular (2026-12-14)**:
  - **Avión:** los 10 viajan sentados sin asiento, como Juan (`sentado-<gt>`, lote F de `generar.mjs`: `loteF`). Cada uno tiene su saludo y su pedido de la noche en `TEXTOS` de `datos.js`. También tienen `penal-<gt>` y `libre-<gt>`.
  - **Historia:** la cinta perdida es siempre la de Juan_Martinez4, que queda como NPC en la playa (`charlaJuan`) y en el predio. El elegido está en su lugar de siempre, marcado en dorado en el radar. Su clic abre su propia charla, así que la cadena Dani → BlackPanther → Iván funciona aunque el elegido sea uno de ellos.
  - **Iván elegido:** en la playa ataja **Tião** (`arquero2-playa`, carioca, habla en portugués) y en el predio el **arquero suplente** (`arquero2-noche`). Iván patea.
  - **Huber elegido:** el baile de los 80 lo hace en su propio lugar (se le cambian los cuadros).
  - **menardi elegido:** ya está adentro; el portón lo cierra él y eso le da la brillante.
  - **Prueba:** `?playa&jugador=<gt>` o `?predio&jugador=<gt>` entran directo con ese jugador.
  - **Celular parado:** el escenario 16:9 tipo "cover" deja ver solo la franja del medio. `visible()` y `vertical()` de `verano.js` dicen qué parte se ve.
    - Cabina: ver "Cabina con los 10 juntos" más abajo.
    - Tiros (`tiro.js`): arco, pateador, pelota y barra adentro de esa franja. El HUD se oculta mientras se patea.
    - Intro y fichas: van sobre la pantalla, no sobre el escenario.
  - **HUD en celular:** compacto, con botones de 40 px. El radar va debajo del HUD cuando el celular está parado.
  - **Celular acostado** (`max-height:500px`): truco en dos columnas y diálogo a la derecha.
  - **Rendimiento** (`mundo.js`):
    - En pantallas táctiles el lienzo va a 1.5x.
    - Si en 90 cuadros la mayoría tarda más de 28 ms, baja solo a 1x.
    - El costo está en pintar píxeles, no en el JS (perfilado: menos de 30 ms de JS en 3 s).

- **Cabina con los 10 juntos (2026-12-15)**: a pedido de Juan, la elección ya no va por filas. Es una sola imagen de ChatGPT, `cabina-plantel` (lote G de `generar.mjs`). Adelante están sentados Juan, Iván, Dani y rivarola. Detrás, asomados por encima de los respaldos, Cabers, Huber, Guiidow y menardi. fedeavv9 se asoma al pasillo y BlackPanther está parado en el pasillo con el mate.
  - Referencia: `ref/plantel-sentados.png`, armada con `hoja-ref.mjs` a partir del cuadro 1 de cada `sentado-<gt>`, más `gen/cabina.png`. Salió reconocible en el primer intento.
  - `EN_CABINA` de `verano.js` guarda la zona tocable de cada uno en % de la imagen. Si se regenera la imagen, hay que volver a medirlas.
  - Los nombres de los de adelante van abajo, para no pisar a los de atrás.
  - Celular parado: se recorre deslizando de costado (`panear` mueve `#fondo` y `#capa` juntos). Al entrar hace un recorrido solo desde la ventanilla izquierda hasta el centro.
  - La cabina vacía (`cabina.webp`) sigue de fondo en la intro y el vuelo.
- **Bustos que hablan (2026-12-15)**: `busto-<gt>` es una hoja de 3 cuadros donde solo cambia la boca, con la remera de entrenamiento. En `datos.js` va como `busto` de cada jugador. `dialogo()` alterna el cuadro 1 (cerrada) con el 2 o el 3 (abierta o entreabierta) mientras escribe. Lo usan la playa, el predio, la cabina y el vuelo.
- **Tiros libres con número en el short**: Guiidow, menardi__14 y fedeavv9 se regeneraron (`-v2`) con una cláusula explícita; las hojas anteriores quedaron en `gen/`. El entrenamiento de menardi también se regeneró (`-v2`, misma cara en los 3 cuadros), así que ya usa los 3 cuadros normales.
- **Daniel Osvaldo9 y looks T5 (2026-12-15)**: el plantel del juego pasa a 11. Lote H de `generar.mjs`: todas las hojas de Daniel, más rivarola e Iván rehechos con el look T5 (las anteriores quedaron como `-look-t4`). La ficha de Daniel se recortó del Frente4.
  - Cabina: `gen/cabina-plantel-v3.png` es la v2 más tres zonas pegadas de `cabina-plantel-t5` con elipses: Iván, rivarola y Daniel saludando detrás de BlackPanther. Se agregó la zona de Daniel en `EN_CABINA` y se achicó la de Guiidow.
  - Los contadores salen de `JUGADORES.length`, ya no dicen 10 fijo.
  - Si una hoja sale con un error puntual (tres manos, número en la pierna equivocada), conviene un pedido de **edición** sobre esa hoja (`penal-Ivan-numero`) antes que regenerarla: regenerar repitió el error.
- **Pase al hueco (`pase.js`)**: juego de Daniel en el predio (5 pases, tarjeta brillante) y de Bruni (rival, 4). Desde ahora el Simon solo lo usan Cansitro y Agus (Juan: "se repetía muchas veces").
- **Truco en la mesa (`truco.js`)**: Juan pidió mejorar la estética, no la dificultad. Es una escena en capas: `mesa-truco.webp` (vista en primera persona con la silla vacía) → `truco-pibu-1..3` (Pibu sentado: canchero, pensando, festejando) → la misma imagen recortada desde `BORDE` (60%) como frente de la mesa. Las cartas caen sobre la mesa en tres bazas.
  - El mazo español está dibujado en SVG, con pintas y figuras. El tanteador va con fósforos.
  - Se sumaron envido envido, real, falta y "el envido está primero".
  - Shanniel usa su imagen de pie, tapada por la mesa (`de-pie`).
- **Figuritas en grande**: toda figurita nueva (del plantel, de leyenda o rival) aparece en pantalla con `mostrarFigurita()` de `brillos.js`. Las del plantel y las tarjetas brillantes usan el **busto anime** en lugar de la ficha.
- **Pelotas ilustradas** (`pelota.js`, `img/pelota-1` fútbol y `-2` futvóley, recortadas en círculo): las usan el jueguito, el futvóley, el pase y los tiros (girando).

## Cartel del inicio + skin animé (2026-12-15)
- **Cartel** (`verano-cartel.js`, solo en `index.html`): grande (no toda la pantalla, ~84vw × 76dvh) una vez por sesión; al cerrarlo, y en las visitas siguientes, queda un pase de abordar fijo abajo a la derecha (`.vc-mini`) que dispara el vuelo (`sessionStorage ts_cartel_verano`), texto pedido por Juan tal cual. Click → cielo con nubes + avión (`logos/verano/avion.webp`) → playa → `verano/`. Con `prefers-reduced-motion` navega directo. Esc / "Ahora no" lo cierra.
- **Volver al sitio**: botón fijo `#volver-sitio` arriba a la izquierda en todo Verano (solo flecha en celular). Atajo de prueba: `verano/?desbloquear` activa la skin sin jugar.
- **Desbloqueo**: al terminar el viaje (playa + predio + fichas, en `noche()` de `verano.js` → `desbloqueoAnime`) se guarda `localStorage ts_anime=1` y `ts_theme=anime` (mismo origen que el sitio). Es local, por navegador.
- **Skin**: `layout.js` suma el tema `anime` al ciclo del botón solo si existe `ts_anime`; `anime.js` se carga únicamente con ese tema (CSS manga: tinta, sombras duras, tramado, Bangers en títulos) y cambia por `MutationObserver` los renders de los 11 del plantel (`Frente/Unica/Pose/Brazos*` → `Renders/<gt>/AnimeCuerpo.webp`, `Frente4-cerca` → `Anime.webp`) y las fotos del hero (`logos/duos/*`, `logos/hero-*`) por `logos/verano/cartel.webp`. Al cambiar de tema restaura los `src` originales.
- Arte en R2 con claves fijas: `node scripts/anime-skin.mjs` (bustos, cuerpos recortados con trim, avión, cartel, playa). /media se cachea un año: si cambia el arte, subir `ANIME_V` en `anime.js`. Jugador nuevo con arte anime → sumarlo a `CUERPO` del script y a `CON_ANIME` de `anime.js`.
- Ex jugadores y fotos de noticias quedan reales (no hay arte anime de ellos).
- **Fotos propias de la skin (2026-12-15)**: cada foto colectiva y del club tiene su versión animé (mismos jugadores y composición) en `logos/anime/<nombre>.webp`: hero-t5, las 5 duplas T5, manada-t5-v3 (también reemplaza a manada-k1), solo-reclutamiento (Daniel Osvaldo9 en lugar del ex jugador), vestuario-kits, detalle-k1/k2-v3/gk y `escudo` (badge-metal animé, fondo transparente). Se generan con `node propuestas/verano/generar.mjs loteN` (pedidos `sitio-*`, refs en `propuestas/verano/ref/sitio/`) y se suben con `node scripts/anime-fotos.mjs [nombre=archivo]`. El mapeo foto original → animé está en `FOTOS` de `anime.js`; foto nueva en el sitio = sumarla ahí.
- Números de hero-t5 y manada: revisados el 15/12, están bien (de frente, la pierna izquierda del jugador queda a la DERECHA de la imagen). No hace falta corregirlos.

## Convocatoria en modo animé (2026-12-15)

- `anime.js` expone `window.tsAnime` (`activo()`, `url(src)`, `tiene(gt)`, `MEDIA`, `ANIME_V`) para lo que se dibuja en canvas y no pasa por el observador de `<img>`.
- **Compartir imagen** (`buildShareCanvas`/`buildMatchPanel` de convocatoria.html): con el modo activo, fichas con `AnimeCuerpo`, panel violeta con tramado, escudo animé (`logos/anime/escudo.webp`) y títulos Bangers.
- **Convocar** (placa "Partidos de hoy", `calendario-share.js` → `TSMatchdayCard`, también en calendario): con el modo activo, foto `logos/anime/manada-t5-v3`, escudo animé y paleta del atardecer.
- **Compartir video** (`video-equipo.js` + `scripts/video-plantel/escena.js`): `cfg.tema='anime'` (fondo atardecer con líneas de velocidad, títulos con tinta, escudo animé) y `sprite.baseDe(key)`: los que tienen arte animé usan `video-equipo/anime-vN/<gt>.webp`; el resto la hoja normal. En animé el arquero que juega de campo usa su único arte (el del buzo).
- Hojas animé: `Renders/<gt>/AnimeGesto.png` (transparente) → `POSE=AnimeGesto node scripts/video-plantel/prep.mjs` (fondo violeta; clip de Canva en `fuentes/video-plantel/AnimeGesto/<gt>.mp4` si existe, si no, acercamiento simulado) → `POSE=AnimeGesto VER=anime-vN node scripts/video-plantel/web-assets.mjs <gt>…`. Al cambiar las hojas, subir `anime-vN` también en `ANIME_VER` de video-equipo.js.
- anime-v1 = `AnimeCuerpo` con acercamiento simulado. **anime-v2 (2026-12-15)** = pose animé propia de cada jugador (`GESTO_ANIME` en generar.mjs: Juan se acomoda la cinta, Iván choca los guantes, Daniel Osvaldo9 saludo militar, fedeavv9 festejo con brazos abiertos, etc.), generadas con **Gemini web (Nano Banana 3)**: `node propuestas/verano/generar.mjs loteGestos --gemini-web` (Chrome CDP con sesión de Google; adjuntos por "Cargas y herramientas → Subir archivos"; la imagen es un blob y se saca por canvas, ~832×1248). Fondo magenta → `node scripts/anime-gestos.mjs` → `Renders/<gt>/AnimeGesto.png` + R2. Clips de Canva pendientes (cupo agotado hasta el 2/1: ~5 min de espera por video).
- Alternativas cuando ChatGPT no tiene cupo: Gemini web (sí funciona); la API de Gemini (`--gemini`) da 429 porque la clave es gratuita sin cupo de imágenes; Canva generate-image solo deja bajar una miniatura. Las poses animé propias por jugador están en `generar.mjs` (`gesto-<gt>`, `loteGestos`; `GESTO_ANIME`): cuando salgan, pasarlas a `AnimeGesto.png` (sacar el magenta), clip de Canva y subir como anime-v2.
- `generate-image-chatgpt.mjs`: el aviso "Has agotado tu cupo de imágenes… a las HH:MM" sale en una tarjeta sin author-role; ahora el error lo muestra (antes decía `respondió sin generar imagen: ""`).

## Controles del mundo en el celular (2026-12-15)

- `mundo.js`: `escuchar()` se arma desde `iniciar()` (antes solo desde la playa: entrando directo al predio no respondía nada). Arrastre a los costados = girar (en táctil 2,6× más por píxel); arrastre vertical = joystick (arriba avanza, abajo retrocede, zona muerta 14 px) mientras el dedo siga apoyado; toque sin mover = caminar hasta ahí / interactuar. Un solo dedo (se ignoran los demás) y `pointercancel` suelta el arrastre.
- Prueba: Playwright `devices['Pixel 7']` + CDP `Input.dispatchTouchEvent`, leyendo `cam` con `await import('./mundo.js')` en la página.

## Skin animé — gotchas de caché y encuadre (2026-12-15)
- Si cambia el arte animé se sube `ANIME_V` (en anime.js) **y además** la versión de `anime.js` (`node scripts/subir-version.mjs anime.js`): si no, el navegador sigue con el anime.js viejo, que pide las URLs viejas.
- Fichas de la cancha (`.tok-photo`, convocatoria): con `width:auto` la imagen toma su ancho propio y queda pegada a la izquierda; el arte animé es angosto y con el zoom al pecho (`--chest-scale` 2.9) se veía corrido. anime.js fuerza `width:calc(100% - var(--tok-name-w))`. La imagen exportada (`drawPhoto(..., contener)`) dibuja el animé con contain + abajo, igual que la pantalla.
- `scripts/anime-centrar.mjs` centra la cabeza en `AnimeCuerpo.webp`; con brazo levantado (Juan_Martinez4, menardi__14) el cálculo se corre ~10%.
- **Uniforme oficial en la skin animé (2026-12-28, Juan: "se nota mucho que son todos diferentes"):** `AnimeCuerpo.webp` = pose ÚNICA de cada uno con el kit negro oficial (`scripts/anime-unicas.mjs` → `AnimeUnica5.png` → `scripts/anime-unicas-web.mjs --subir`, que centra la cara) y `AnimeDePie.webp` = vista FRENTE de la hoja del opening (`scripts/anime-de-pie.mjs`; Huber236 con `--de-pie`, porque en la hoja tiene otro look). El perfil de plantilla.html ofrece las dos (`tsAnime.poses`). Los azules viejos quedaron en `Renders/<gt>/anime-v2/`. **La referencia del uniforme es SIEMPRE `propuestas/opening-t5/personajes/<gt>-kit.png`**, nunca la remera azul de los dibujos viejos. Alta nueva: hoja del opening → única → de pie.
- Video animé: los clips de Canva nuevos traen 124 cuadros; `prep.mjs` los estira a 150. Gemini (gratis, las dos cuentas) no hace video: pide plan de Google AI.

## Sonido inmersivo, mar vivo y lo que vuela/flota (2026-12-16)
- `sonido.js`: un solo AudioContext (buses ambiente/música/efectos). Ambiente por escena (`escena('playa'|'predio'|'avion')`): mar que "respira" con `mar.fase` y suena cuando rompe la ola dibujada (`mar.alRomper`), viento, gaviotas; en el predio grillos, zumbido de torres y ciudad. Pasos en arena/pasto. Todo ubicado según `cam.yaw` (paneo + distancia).
- Tacet Sin: el parlante de la playa y la consola del predio pasan temas reales de The Shorts (`ponerTema`, catálogo `MEDIA/musica/catalogo.json`, los que tienen `voz`), ubicados en el parlante, con tarjeta `#tema-sonando` (tocar = siguiente). Recientes en localStorage `verano-temas`; preferencia `verano-sonido`.
- `mundo.js` mar: ciclo de olas (`PER` 7,2 s, fuerzas 1/.8/1.3), espuma que sube por la arena, crestas que se acercan, brillos que derivan.
- `voladores.js` (playa): gaviotas (se espantan), barrilete negro y dorado (rulo), avioneta con cartel (secreto `avioneta`), velero (bocina), boya (campana), pelota inflable (salta), flotador, botella con mensaje (secreto `botella`). `alcance: 200` = se tocan desde donde estés, sin caminar al agua. Secretos totales: **12** (`SECRETOS_TOTAL` en playa.js y el texto de la mochila en verano.js).
- Efectos sintetizados de esos objetos: `sonidoEn(tipo, x, z)` en sonido.js.
- Futvóley: red más alta (`PALO.top` 318), el tuyo sigue al mouse/dedo a `VEL_YO` 980 con ganancia 30 (antes 470 y 12: se sentía lento), altura mínima de la pelota −600 para que pase la red. El salto de rivarola90 era el cuadro del puño en alto (parecía que la tocaba con la mano): ahora `img/futvoley-rivarola90-salto.webp` (= `lugar-rivarola90-1` sin la red dibujada; respaldo en `ref/respaldo/`).
- Tiro libre: la barrera mide 95% del alto del arco; el ancho de choque sale del tamaño real de la imagen dibujada.
- Prueba en Playwright de un objeto de tiro/futvóley sobre la playa: llamar antes `detener()` de mundo.js (el canvas del mundo tapa la capa del jueguito).

## Días distintos, pedir temas a Tacet Sin (2026-12-16)
- Pedido de Juan: "las actividades del día 2 no pueden ser las mismas que las del día 1". Días impares = cadena de la cinta (d1: cavar + penales); días pares = `dia2.js` "La pelota firmada" (Guiidow → torre del guardavidas, `guardavidas` meta 6 → Huber236 inflador → Daniel Osvaldo9 firma → fedeavv9 jueguito 12 con gravedad 1.2 → nene → Guiidow). Avance en `m.p2`; en d2 `m.paso` queda en 8 para que no se disparen los diálogos de la cinta. `m.cadena` ('d1'/'d2') reinicia la cadena al cambiar de día. Desde el 2026-12-16 hay día 3 (ver abajo): el ciclo es de 3 días.
- Noche: impares tiros libres; pares la pizarra pide pases al hueco (`pase` meta 5) y Daniel Osvaldo9 da su tarjeta brillante por esos pases. Las fichas de antes de dormir: impares de menor a mayor, pares al revés (`problemas[1].alReves` en datos.js, texto propio por jugador).
- `?playa&dia=2` / `?predio&dia=2` para probar otro día.
- Tacet Sin: `pedirTema()` (sonido.js) abre la lista de los temas con voz (scroll, "Sorpresa", link a YouTube); el parlante de la playa y la charla del predio la usan. La tarjeta "Sonando ahora" tiene "Pedir otro" + botón YouTube y se ubica debajo del HUD. Link: siempre `YOUTUBE` = `youtube.com/@tacetsin/videos` (nunca /music). En el predio promociona su canal una vez por noche (`n.youtube`). Tacet habla solo en inglés.
- Mar: el rumor bajó de .42 a .13 y el golpe de ola de .55 a .17 (Juan: "fuertísimo").
- Futvóley: sin cursor encima de la cancha (`cursor:none` después de elegir jugador). `futvoley({ rival })` = jugar contra otro: el desafío de Román (rivales.js) es ganarle a él (elegís a rivarola90 o Guiidow de compañero). Dificultad bajada un poco (2026-12-16): compu más lenta (VEL×.82), reacciona más tarde, apunta peor (±22), salta menos (.19) y tu cabeza le pega con 13% más de margen.

## 2026-12-16 — gualichoo, desborde, récords, cursores y todo animé
- **gualichoo** (#19, extremo derecho) está en cabina, playa y predio. Su juego es `desborde.js`: tres carriles en la banda, esquivar 8 defensores y tirar el centro con timing para el gol de fedeavv9. Si no pierde ninguna pelota, gana la brillante.
- **Pizarra de récords de jueguito** compartida: Worker `/verano-records` (KV `verano_jueguito`, top 10, se anota uno por minuto por IP). La semilla arranca con Juan_Martinez4 36 y el resto entre 10 y 20. `records.js` pide el nombre cuando entrás al top 10. fedeavv9 muestra la pizarra (en la playa y en el predio).
- **Cursores propios** (`--cur-*` de verano.css; el normal es el logo clean dorado con una punta, PNG 32/64 en base64 armado con sharp desde `logos/Clean logo.png`, punta = clic en 1 1; los demás son SVG): lupa, botín, salvavidas, nota, pala. Cada objeto puede tener `cursor:` en `poner()`.
- **Nada dibujado por código**: voladores (`v-*`), jugadorcitos del pase (`m-ts-*`, `m-rival-*`), defensores del desborde (`m-def-*`) y bañistas (`m-banista-*`) son planchas de ChatGPT (`generar.mjs loteJ`) cortadas con `recortar.mjs … 6 --sueltos=`. Fondos: `fondo-pase` y `fondo-mar`. Todo sprite nuevo mira a la derecha; se espeja en código. El cartel de la avioneta tiene la soga a la izquierda y va espejado.
- **Fichas**: los números salen de `base` en datos.js y tienen que coincidir con `ROSTER_T5` (Huber236 11, RS32-DaniStone 8, BlackPanther-CG 7). La imagen de cada ficha es la parte de arriba del `Frente4.png` a ancho completo (desde y=12, alto ancho·220/326), bajada a 326x220. Si se hace con un zoom distinto, desentona.
- **Barrera**: alto = 1,3 × arco, pie en A.y1+20. El borde de arriba queda a ~40% del arco.
- Ojo con los comentarios `//` agregados con sed en líneas de una sola línea: en jueguito.js se comieron el `return; }` y rompieron todos los juegos que importan verano.js. Usar `/* */`.

## 2026-12-16 (noche) — día 3, pistas, competencia, travesaño y cameos
- **Ciclo de 3 días**: playa `cadena = ['d1','d2','d3'][(dia-1)%3]`; predio `TAREA` por `(dia-1)%3` = tiros libres / pases / travesaño. Avance: `m.p2` (d2), `m.p3` (d3); en d2 y d3 `m.paso = 8`.
- **Día 3** (`dia3.js`): Juan presenta a nicovillalba y su equipo "Can You With Us" y a Cocoymona, arquero de Argendioses. nico → `desborde` meta 10 → camiseta firmada ("Nos vemos en la AGS"). Coco → `penales({arquero:'img/arquero-coco'})` meta 3 → guante. Después vuelve con Juan y cierra el día con figurita.
- **Cameos**: el equipo "Can You With Us" no aparece en la web, así que se usa el nombre tal cual lo escribió Juan, con kit genérico negro y violeta, sin escudo. Argendioses tampoco se encontró: su kit es inventado (celeste, blanco y dorado). Messi ("¿Messi?", x −18.4 z −7.6, aparece después de la tarea de la noche) da la pelota firmada por el 10 si le hacés 6 pases. Cristiano ("¿Cristiano?", x 6.6 z 17.4) pide 3 travesaños y te da el secreto `siete`. Messi y Cristiano son parecidos, no retratos, y no van en portadas.
- **Fotos de referencia privadas**: van en `propuestas/verano/ref/cameos/` (nico.jpg, cocoymona.jpg, que es la foto de perfil de WhatsApp). **Nunca en `sitio/img/`**, porque `publicar.mjs` sube todo `sitio/img` a R2.
- **Secretos**: están en `secretos.js` (12 de la playa más `diez`, `siete`, `ags` y `perro` del predio). El total se calcula de la lista. Cada uno tiene una pista vaga y otra clara.
- **Pistas** (`pistas.js`, botón `#hud-pistas`): muestra lo que falta (figuritas, brillantes, secretos, cartas de leyenda y rivales). Primero da la pista vaga, después "Más clara". `m.pistaSig` recuerda por dónde ibas.
- **Predio**: tiene utilería nueva (afiche AGS → secreto `ags`, sin fechas ni sede; camiseta enmarcada; bici; pesas; vitrina, que a los 3 toques da una figurita del plantel que te falte, una sola vez). También está el perro "Ascenso": acariciarlo 3 veces da el secreto `perro`.
- **Competencia**: `records.js` tiene `JUEGOS` (jueguito, travesaño, desborde, pase, guardavidas y simon) con pestañas. `competencia.js` alterna pizarra → juego sin fin (`meta: Infinity`; los carteles usan `isFinite(meta)`) → `anotarSiEntra`. El Worker valida el juego contra una lista y tiene un máximo por juego. El KV de jueguito sigue siendo `verano_jueguito`; los demás son `verano_<juego>`; el campo del puntaje sigue siendo `toques`.
- **`travesano.js`**: una mira sube y baja en una x al azar y hay que tocar cuando está en el travesaño. Con cada acierto la franja se achica y la mira va más rápido. Devuelve los aciertos seguidos.
- **`recortar.mjs --estricto`** conserva la ropa violeta (BORDE 118, r/b > 170). Las banderas van DESPUÉS de K.
- **Acceso desde el sitio**: "Verano en Río" está en el menú Nosotros (`layout.js`).

## 2026-12-16 — tráiler de lanzamiento T5 ("Temporada 5 · Verano en Río")
- **Piezas**: `scripts/social/piezas/t5-verano-voz.mjs` (voz) → `t5-verano-tomas.mjs <v|h>` (tomas reales del juego) → `t5-verano.mjs <yt|story>` (render) → `t5-verano.mjs lote` (aprobar, pendiente). Plantilla única `scripts/social/plantillas/t5-verano.html` para 16:9 y 9:16 (clase `.yt`).
- **Pedido de Juan para lanzamientos**: es de la sección entera, **sin nombrar ni mostrar easter eggs ni cameos**; **voz masculina** (Gemini TTS "Algenib", tono de tráiler; la voz de mujer Elena no quedó bien); **música propia de ACE-Step, no Tacet Sin** (`scripts/beats/estilos/verano-t5.toml`, samba/batucada cinematográfica 128 BPM). No pasar `musica` a `video()`, porque eso agrega la tarjeta "Sonando ahora" de Tacet: la mezcla va aparte (`mezclar`).
- **Montaje sobre la grilla de la canción**: el drop cae en 30,03 s, con un beat cada 0,469 s; el silencio va de 59,56 a 60,5 y ahí entra la tarjeta T5. La versión redes salta un tramo de la música (`SALTO`) y dura unos 56 s; YouTube dura unos 72 s.
- **Tomas**: Playwright con `?prueba` y hooks `__prueba.penales`, `__predio.libres`, `__db`, `__tr`, `__jg`, `__gv` (los bots juegan). El screencast de CDP entrega cuadros en **px CSS**, sin tener en cuenta deviceScaleFactor: grabar con viewport 810x1440 o 1440x810 a dpr 1 (~30–50 fps). A 1080x1920 salen 15–20 fps.
- **Gotchas**: los ids de las tomas no pueden chocar con otros elementos (`t5` era la toma 5 y también `#t5`, la tarjeta; ahora las tomas son `tm<i>`). Los títulos se arman palabra por palabra con `white-space:nowrap`, para que no se corten a mitad de palabra en 9:16, y llevan una sombra radial para leerse sobre la pizarra de récords.
- **Secuencia animé** (`scripts/anime-secuencia.mjs`): en la hoja de ChatGPT las 4 figuras NO están a distancias iguales. Con el corte en 4 columnas iguales entraban manos del dibujo vecino. Ahora `cortarPorFiguras` separa la hoja en manchas (las 4 más grandes son las figuras; si dos se tocan, las parte por la columna más fina), asigna los pedazos sueltos a la figura más cercana y alinea por el centro del torso. Para rehacer solo el recorte, sin ChatGPT: `SOLO_CORTE=1 node scripts/anime-secuencia.mjs <gts>`. Sprites de video-equipo: `anime-v5`.

## 2026-12-16 (tarde): misiones sin repetir, pase libre, globos y caras de cerca
- **Etapas** (`etapa()` en `verano.js`): 0, 1 y 2 = días 1, 2 y 3, cada uno **una sola vez** (misión de la playa y tarea del predio). `m.hechos` guarda los días terminados; `m.libre` se activa al terminar el 3. Las dos claves están en `COLECCION`, así que sobreviven a `nuevoDia()`. Una partida vieja sin `m.hechos` se deduce del día, pero nunca da por hecho el 3. Pedido de Juan: "las misiones no deben repetirse".
- **Pase libre del 583** (etapa 3): al terminar el día 3 aparece el diálogo `paseLibre()`. En la playa, la **parada** lleva al predio; en el predio, el **portón** (o hablar con tu jugador) vuelve a la playa. No hay misión. La pizarra deja elegir tiros libres, pases o travesaño. Juan, en la playa, ofrece "Cambiar de jugador". `diaPlaya()` y `predio()` devuelven un destino (`'predio'`, `'playa'` o `'cabina'`). Para probarlo: `?predio&libre&prueba` o `?playa&libre&prueba`.
- **Lo del día 3 en el predio, solo desde el día 3**: `UTILERIA_D3` (afiche AGS, camiseta, vitrina, bici, pesas), el perro y las dos visitas (oculto si `!d3`). `pistas.js` no pide esos 4 secretos antes de tiempo.
- **Globos** (`dibujarGlobos` en mundo.js): letra 16–22 px con borde dorado, nunca por encima del 25 % de la pantalla (debajo del HUD) y bajan sobre el objeto si es más alto que la pantalla. Antes, en la torre de luz o en las palmeras, quedaban arriba, chiquitos y tapados.
- **Caras de cerca**: si quien habla no tiene `busto-*` propio (visitas, gente de la playa, leyendas, mantenimiento), `#busto.cuerpo` agranda la imagen de cuerpo entero 2,3 veces y la corta por la cintura; las poses horizontales usan `.ancho`. Va con la variable `--bh`. En el predio, `hablar()` usa el busto propio de los del plantel antes que la imagen que se le pase (Iván).
- **Diálogos que se pisaban**: un `dialogo()` nuevo corta la máquina de escribir del anterior (`cortarDialogo`). La ayuda automática de la primera vez espera a que no haya otro diálogo abierto.

## Cargas sin muñecos ni caras viejas (2026-12-16)
- `mundo.js`: un objeto cuyo cuadro no bajó no se dibuja (usa otro cuadro ya cargado si hay); la silueta `dibujo` queda solo si la imagen falló. `cargado()` = panorama + todos los cuadros de lo visible completos.
- `verano.js`: playa y predio abren el telón con `abrirCuandoCargue()` (espera `cargado()`, máximo 8 s) y después precargan todos los bustos del plantel, de a 4.
- `dialogo()`: el busto (y la cara chica) quedan invisibles hasta que baja la imagen nueva; la boca alterna solo entre cuadros ya cargados.
- Minijuegos: `reintento.js` (`otraVez`) muestra "Reintentar / Salir" encima del juego al perder o en modo récord; con `record` anota en la pizarra cada intento.

## Contador de jugadores y viaje directo (2026-12-16)
- Worker `/verano-jugadores`: GET `{total, hoy}` (cache 60 s); POST suma 1 (el juego lo manda una vez por navegador, `ts_verano_contado`, solo en topsecret.ar y sin `?playa/?predio`; el Worker limita 1 por IP cada 12 h). Arrancó en 21 = IPs distintas de AR/UY que abrieron verano/ del 14 al 16/12 según Cloudflare (zona Free: `httpRequestsAdaptiveGroups` por `clientRequestPath` y `clientIP`). Lo muestran el cartel y el pase de abordar del inicio (`verano-cartel.js`).
- Pase libre: botón dorado fijo en el HUD (`botonViaje` en verano.js) "Ir al predio" / "Ir a la playa", ida y vuelta directo; la parada del 583 y el portón siguen funcionando.

## Compartir el récord (2026-12-16)
- Después de anotarse en una pizarra, `verPizarra(..., { compartir })` muestra "Compartir": `compartir.js` dibuja en canvas una imagen 1080x1920 (playa de fondo, escudo dorado de R2 con `crossOrigin`, número, puesto, nombre, @fctopsecret y el link). Celular: `navigator.share` con el archivo (va directo a la historia de Instagram, WhatsApp, etc.); compu: descarga el PNG y copia el texto.
- Las imágenes de `/media` tienen `Access-Control-Allow-Origin: *`, por eso el canvas no queda "tainted".

## 2026-12-16 — Starkhei (#21), el amigo de Huber236
- Alta en el juego con todas sus hojas (`generar.mjs loteS`: sentado, penal, libre, busto, lugar, entrenar, `cabina-plantel-t7`, `cameo-starkhei-baile`, `anime2-busto/cuerpo-Starkhei`). Uruguayo, mediocampista; Juan pidió una historia alrededor de Huber236 (son amigos) y que baile con él cuando suena Tacet Sin.
- **Playa (figurita):** Huber236, después de dar su figurita, confiesa que los alfajores "eran doce, bueno once… no queda ninguno" (`m.alfajores`). Starkhei pregunta cuántos quedan: "Ninguno" con la bandera (o jugando con Huber) da la figurita. El kiosquero tiene una línea del "uruguayo".
- **Predio (brillante):** `pase({ pasador: 21, receptor: 11 })` — cinco pases al hueco para Huber236. `pase.js` ganó la opción `receptor` (número del que pica; antes fijo 9).
- **Baile:** `baile` en predio.js (x −11.2, z 2.8) aparece con el moonwalk (`bailar()`); si jugás con Starkhei, baila en su lugar. `charlaMJ` sigue con `charlaBaile`.
- Cabina: zonas nuevas Huber236 x 24–32.5, Starkhei 32.5–39.5, fedeavv9 39.5–45.5. El entrenamiento salió con la camiseta negra del partido: se pide explícito "remera AZUL NOCHE, no negra".
- Skin animé: `Renders/Starkhei/Anime.webp` y `AnimeCuerpo.webp` (magenta sacado con `quitarMagenta`), `CON_ANIME` + `ANIME_V = '8'`. Sin `AnimeGesto` ni clip de video (Canva sin cupo de IA hasta el 2 de enero): en el video animé entra con la hoja normal.

- **Atajada en penales/tiros libres (2026-12-16)**: `tiro.js` decide "atajó" mirando si la pelota toca píxeles con cuerpo del cuadro del arquero que se ve (máscara alfa por canvas; las imágenes de /media tienen CORS `*`). La estirada llega hasta el palo y no más (antes en celular el arquero se salía del arco). No volver a una cuenta por distancias: daba al revés de lo que se veía.

- **Sonido de ambiente (2026-12-16, rehecho con medición)**: Juan: "en la cancha un zumbido altísimo, en la playa el agua muy alta". Antes: predio −34 dBFS parejo (ciudad pink lowpass 220 a −36 + tono fijo 50/100 Hz a −40), playa −43 en la orilla con un rugido grave que casi no variaba. Ahora (bus de ambiente): playa medio ≈ −54, orilla ≈ −47 con 10 dB entre olas (lecho + rompiente + espuma que se retira, envolventes programadas al romper); predio ≈ −54 (5 grillos ubicados que se callan si te acercás, ciudad media 140–700 Hz que sube y baja, un auto cada 16–42 s, zumbido de torre solo al lado de una encendida vía `torresDeLuz(LUCES)`). Bus de ambiente con pasa-altos 80 Hz y `atenuar()`: 0,6 con diálogo, 0,45 en jueguito. Ruido de 12 s (con 4 s se oía el bucle). Medir con `propuestas/verano/medir-sonido.mjs` (gancho `window.__sonido` con `?prueba`). Regla: nada constante ni tonal en el ambiente; siempre por debajo de efectos y Tacet Sin.

## 2026-12-17 — Nahuel-Perez-1 (#3), el amigo de Pantera
- Alta en el juego con todas sus hojas (`generar.mjs loteNahuel`: sentado, penal, libre, busto, lugar, entrenar, `cabina-plantel-t8`, `anime2-busto/cuerpo-Nahuel-Perez-1`). Defensa central argentino, cara descubierta sin anteojos (la primera tanda salió con los anteojos del avatar informal y se rehízo); amigo de BlackPanther-CG ("Pantera"), que lo trajo al club.
- **Playa (figurita):** cuida la reposera y el mate de Pantera (x 8.2, z −5.6) y pide contraseña: "¿Cómo le decimos?". Pantera, fuera del paso 2 del termo, cuenta que le dicen Pantera (`m.pantera`). "Pantera" con esa bandera (o jugando con BlackPanther-CG) da la figurita.
- **Predio (brillante):** jueguito nuevo `cruce.js` ("Cruce del 3"): el 10 rival viene de abajo, marca con una línea roja adónde va a pasar y el 3 corta en su línea (dedo/mouse o A-D). 8 cortes, 3 vidas. `window.__cruce` con `?prueba` (bot de prueba: ir a `x0 + (x1-x0)·k` cuando sale la pelota).
- Cabina: zona `[43.6, 15.5, 46.8, 50]`, de pie en el pasillo detrás de Pantera. Ficha `ficha-<gt>.webp` = recorte de arriba del Frente4 (326×220).
- Skin animé: `Anime.webp`/`AnimeCuerpo.webp` desde las hojas `anime2-*` con `quitarMagenta` (ojo: un accesorio fucsia sale oscuro, lo come el recorte del magenta).
- **Ojo:** `loteN` ya existía (fotos del sitio): los lotes nuevos con nombre propio (`loteNahuel`). Y en `replace(a, b)` de Node, si `b` trae `$'`/`$&` se interpreta: usar `replace(a, () => b)`.

## 2026-12-17 — Sonido: más bajo y con calma
- Juan: "el sonido sigue alto y un poco perturbador, agregale algo relajante y sutil". El ambiente bajó 5 dB (`AMB = .55` en el bus). Se suavizó lo que pinchaba: los grillos (de 4 kHz a 3,5 kHz y a la mitad del volumen), las gaviotas (más bajas, cada 20 a 45 s), la espuma (más grave y bajita), las olas, el viento, la ciudad, los autos, las torres y la cabina.
- **Capa de calma** (`capaCalma`, `CALMA` en `sonido.js`): un colchón de acordes abiertos con voces dobles que respiran lentísimo y se deslizan cada ~40 s hacia el otro acorde (playa Fmaj9 ↔ Cmaj9, predio Rem9 ↔ Lam9, avión). En playa y predio suma campanitas pentatónicas sueltas con un eco corto. Va por su propio bus (`calmaBus`), que los diálogos bajan y que se corre del todo cuando suena un tema de Tacet Sin. Nivel ≈ −58 dBFS, por debajo del resto del fondo.
- Prueba sin navegador: módulo con un AudioContext falso (cuenta fuentes vivas; no quedan colgadas al cambiar de escena).
- Mismo día, Juan: "un ruido de interferencia crujiente en la playa". Era el chisporroteo de la espuma (chasquidos al azar): ahora es un siseo de ruido filtrado. Además el ruido de fondo empalma sin corte: el último medio segundo se funde con el principio, y la variedad sale del punto de arranque y no de un `loopStart` al azar, que hacía un salto al volver.

## 2026-12-17 — Sin día 4: el día 3 termina en el pase libre
- Juan: "no debería haber día 4, cuando completás el 3 queda pase libre" y "los jugadores del día 3 desaparecieron; una vez que aparecen, deben quedar ahí".
- `estado.dia` ya no sube después del día 3, y las partidas viejas con `dia: 4` se recortan a 3 al cargar. El pase libre no muestra número: el HUD de la noche dice "Predio · pase libre" y la partida guardada dice "pase libre".
- En el pase libre se quedan nicovillalba y Cocoymona en la playa (`armarDia3({ …, hecho: true })`: una copia de la misión con p3 = 3, sin volver a disparar la cadena ni tocar la mochila). En el predio se quedan el 10 y menardi__14 (y el portón lleva directo al 583).
- Regla: un personaje que ya apareció no desaparece en los días siguientes ni en el pase libre.

- 2026-12-17: Juan pidió que en el juego se llamen **nico99** y **coco** (antes nicovillalba y Cocoymona). Los prompts de imágenes de `generar.mjs` conservan los nombres viejos (no se ven en el juego).

## 2026-12-17 — Todo pasa una sola vez
- Juan: "las cosas enterradas vuelven a aparecer una y otra vez; cada misión se hace una vez y las cosas pasan una vez".
- `nuevoDia()` ya no borra: los pozos cavados (`cavados`), los toques, lo que ya se sabe (`colectivo`, `alfajores`, `pantera`, `ivanGuante`), `recordDesborde`, la noche del predio (`noche`, salvo `libres`, que es la tarea de la pizarra de cada noche) ni la mochila.
- Los recuerdos y los objetos del predio entraron a `OBJETOS` (datos.js), para que una partida guardada los recupere con su nombre.

## 2026-12-18 — TP-MADLIONSYT (#16) y el cameo secreto de Eli_No-SKILL
- Alta en el juego con todas sus hojas (`generar.mjs loteTP`: sentado, penal, libre, busto, lugar, entrenar, `anime2-busto/cuerpo`, `cameo-eli`, `cabina-plantel-t9`). Defensa central argentino, rulos castaños en melena redonda, cara de la carta. Jugó con Ivan_Cabj_La12 hace dos años y es amigo de Eli_No-SKILL (ex 10 del club).
- **Cabina:** `cabina-plantel-t9` = t8 con TP detrás de Iván, la mano en su hombro (el resto quedó igual, las zonas viejas sirven). Zona `[36, 31, 45.5, 46]`; va último en `JUGADORES`, así su zona queda encima de la de Iván (las zonas se apilan en orden del DOM).
- **Playa (figurita):** está cerca del arco de Iván (x 6.6, z 11.6) y pregunta si Iván se acuerda de él. Iván (fuera del paso 6 de los penales) cuenta una sola vez lo del "cabezazo en la línea" (`m.reencuentro`). Responder "Del cabezazo en la línea" con esa bandera (o jugando con Iván) da la figurita.
- **Predio (brillante):** jueguito nuevo `cabezazo.js` ("Cabezazos del 16"): los extremos 7 y 11 tiran centros, la sombra con aro dorado marca dónde cae y hay que llegar antes que el 9 rival. 6 despejes, 3 vidas. `window.__cabezazo` con `?prueba`.
- **Eli_No-SKILL, leyenda del predio** (pedido de Juan el mismo día: carta de ex jugador y escondido en un poste): está detrás de la torre de luz (−16, 21) (índice 9 de UTILERIA, `TORRE_ELI`); el primer toque dice que se asoma algo celeste y el segundo lo hace aparecer (`m.leyendas`, secreto `ley-Eli_No-SKILL`). Charla: historia (3 frases, datos reales: la 10, 25 PJ, 6 G, 3 A, 7.06 con reporte; hoy en Moreno Al Ritmo, que perdió 0-2 con Top Secret el 2026-11-16 con Eli en cancha) → figurita de leyenda → desafío `pase` meta 5 (10 → 16) → carta secreta. Es la única leyenda con `lugar: 'predio'` en `LEYENDAS` (rivales.js); las pistas lo usan. Imágenes `ex-Eli_No-SKILL-1..3` (la hoja `cameo-eli`). TP-MADLIONSYT, con su brillante, avisa que a Eli le gusta esconderse atrás de los postes.
- Skin animé: `Anime.webp` (alto 680) y `AnimeCuerpo.webp` (alto 900) desde `anime2-*` con `quitarMagenta`; `CON_ANIME` + `ANIME_V` 13. Fotos animé del sitio: `manada-t5-v7` y `duo-t5-reencuentro`.
- 2026-12-24: `publicar.mjs` frena si dos personajes (jugadores, leyendas o rivales) quedan a menos de 1,2 m en la playa o el predio (Rodri estaba encima de Huber236; ahora en -6.6, -7.2).
- 2026-12-24: pizarra de récords con **Surf** (Worker `/verano-records?juego=surf`, max 50.000.000, arranca vacía). El surf dispara `ts-surf-fin` al terminar la ola (parche en `close()` de jeu.js, adaptar.mjs) y `parches/seleccion.js` ofrece anotarse con el nombre de Verano (`verano-nombre`). Pizarra tocable en la playa (14.9, 2.7) y en el predio (-3, -20.6), agregadas al FINAL de la utilería para no correr índices guardados en m.toques.
- 2026-12-24: **Jetski** en topsecret.ar/verano/jetski/ (Juan lo pidió ahí, no en la raíz): adaptación de "Antalya Jet Ski Run" (artifact WkNYt3WWWHmYmSW2bU8Y1j, permiso del autor; Wakefire NO es el jetski). `propuestas/verano/jetski-base/adaptar.mjs` lee `original/index.html` y escribe `verano/jetski/` (index.html + seleccion.js/.css de `parches/`, copia adaptada de la del surf). Jugadores y dibujos se toman de `verano/surf/index.html` (rehacer el surf antes si hay alta). Piel del jugador horneada en el shader WGSL (cambiar de jugador recarga). Agregados: salto (Espacio/SALTAR) y trucos en el aire (← → 360, ↑/↓ mortales, sola tirabuzón; caer a medias = te volás), cronómetro + bonus 50/s bajo 1:30, evento `ts-jetski-fin` → pizarra `jetski` (Worker, max 5.000.000). La surfista de la playa lo abre con "Prefiero algo más rápido" (`jetski/?jugador=`). Necesita WebGPU: headless no lo corre; probar en Chrome real con ventana chica y la pantalla desbloqueada (oculta = el juego se pausa). Pendientes de adaptar: Snowbody ("Odio la playa") y wingsuit ("Odio caminar").

**Ojo al publicar (2026-12-25):** `propuestas/verano/publicar.mjs` pisa `verano/*.js` con `propuestas/verano/sitio/` y `verano/surf/` con `surf-base/ts` (que sale de `surf-base/parches`). Todo cambio va en sitio/ o en parches/, nunca solo en `verano/`: el 25/12 se habían quedado afuera el jetski de la surfista y el regulador de volumen, y publicar los borraba (se sincronizaron). El script respeta `verano/surf` y `verano/jetski`.

## Imágenes del Worker y getImageData (2026-12-25)
Al publicar, `img/` pasa a la URL del Worker (otro origen). Toda imagen que se lea con `getImageData` necesita `crossOrigin = 'anonymous'` **antes** del `src` (el Worker manda `Access-Control-Allow-Origin: *`); si no, el lienzo queda contaminado y tira error. En local no se ve porque ahí es el mismo origen. Pasó con el panorama de `mundo.js`: al volver de cualquier minijuego (penales, futvóley) `tonoCielo` tiraba error y la playa quedaba congelada con el cielo arriba y negro abajo. Además, `cuadro()` ahora pide el próximo cuadro antes de dibujar, así un error no congela la escena.
- **Uniforme oficial en todo Verano (2026-12-28, Juan: "que no haya nada de uniformes inventados"; "es solo las que no tienen el uniforme oficial y que no tengamos")**: primero se reutiliza, después se genera.
  - Retratos (`busto-*`): `scripts/busto-camiseta.mjs <gt>` pone la camiseta oficial de un retrato ya hecho sobre la cara vieja con sus 3 bocas (idea de Juan). Alta nueva: medir el cuello en `CUELLO`.
  - Hojas con el corte bien y solo azules: `scripts/azul-a-negro.mjs`. El resto: `scripts/uniformes-verano.mjs` (edita la hoja vieja). Después `recortar.mjs` (bustos 700, resto 600, RS32 `--verde`) y `limpiar-borde.mjs`.
  - Selección de surf/jetski: `AnimeDePie` → `AnimeCuerpo` (los `AnimeSeq` ya tienen el oficial desde anime-v7).
  - `objeto-camiseta` es la camiseta de **Can You With Us** firmada por nico99: no es la nuestra, no tocarla. Imágenes anteriores en `propuestas/verano/img-antes-uniforme/`.
  - Números de T5 corregidos en `libre|penal|lugar-` de Huber236 (11), RS32-DaniStone (8) y BlackPanther-CG (7). Conjunto del avión en negro y dorado: `scripts/buzo-negro.mjs`. Bustos del sitio (`Anime.webp`): `scripts/anime-bustos-web.mjs`.
  - **Video del equipo animé = `anime-v7`** (los 16 con el uniforme oficial). Hojas nuevas: `uniformes-verano.mjs seq-<gt>` → copiar a `fuentes/anime-secuencia/<gt>-hoja.png` (las viejas en `uniforme-viejo/`) → `SOLO_CORTE=1 anime-secuencia.mjs` → `VER=anime-vN anime-secuencia-sprites.mjs` → `ANIME_VER`.
  - Si hay que cambiar algo de lado (la cinta de Juan), espejar cada cuadro ANTES de mandarlo: pedido con palabras, la cinta saltaba de brazo entre cuadros. Revisar además que guantes y muñequeras no aparezcan y desaparezcan.
  - Pelo magenta (RS32-DaniStone) sobre fondo magenta: usar `quitarMagentaPuro`; `quitarMagenta` lo deja violeta.
  - No pedir la URL de /media hasta que la hoja sea la definitiva: queda cacheada un año (la v6 se quemó así). Manos que se tocan entre dos figuras: borrar el contacto en la hoja, el corte automático deja restos de dedos.
