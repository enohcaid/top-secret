# «Crear contenido» (aprobar.html y Redes de Juan Martinez)

Juan, 2026-12-31: "un botón de crear contenido, que además lo pueda dejar marcado y empieza a crear contenido uno atrás de otro hasta que lo desmarque". Eligió **sin freno** (no hay tope de pendientes ni por día; solo espera cuando se acaba el cupo de Claude o de ChatGPT, o si fallan dos seguidas).

## Top Secret (aprobar.html, pestaña Para aprobar)
- Botón «Crear contenido» = una pieza; casilla «Seguir creando» = una atrás de otra. Desmarcar: la que está en curso termina.
- Selector de tipo (Juan, 2026-12-31): `orden.tipo` = cualquiera | video | carrusel → `{{TIPO}}` en idear-encargo.md, y producir.mjs rechaza la idea si no es del tipo pedido.
- KV: `crear_orden` (`{ seguir, pedidos }`, lo escribe solo el Worker desde la página, ruta `/aprobaciones/crear` con PIN) y `crear_estado` (`{ atendidos, creando, titulo, desde, esperaHasta, motivo, visto }`, lo escribe solo la PC). Latido cada 10 min (el KV gratis tiene ~1000 escrituras por día).
- `scripts/social/producir.mjs` (watcher cada minuto desde watch-regen.ps1): si no hay ideas aprobadas esperando y hay pedido, lanza `--idear`: una sesión de Claude con `scripts/social/idear-encargo.md` inventa UNA idea y la deja **aprobada** en el lote `viral-boton-AAAA-MM` (origen `boton`). Después el watcher la produce como cualquier idea (producir-encargo.md) y vuelve a "Visto bueno final". Historial para no repetir: `fuentes/redes/boton-historial.json` + los lotes.
- No arranca una nueva si terminaría pegada al vivo (lunes a jueves desde las 19:00). Dos ideas del botón falladas seguidas → 3 h de espera.
- `agregarLote` ya no poda lo vivo del último mes (pendiente, aprobado sin publicar, ideas en producción): con el botón entran lotes sin parar.

## Juan Martinez (consultorio PracticeMCS, Redes)
- Mismo botón y casilla, con selector: cualquiera | carrusel | reel | carrusel-cita | reel-cita (`PIEZA_TIPO` → pieza.mjs lo exige en --validar). Orden y estado en R2 del espacio (`redes/crear-orden.json`, `redes/crear-estado.json`), rutas `redes/crear` y `redes/crear-estado`.
- `PracticeMCS/scripts/redes/crear.mjs`, desde publicar.vbs (tarea PracticeMCS-Redes, cada 10 min). Sesión de Claude en `Juan Martinez Profesional` con `scripts/auto/encargo.md` (con las herramientas de Canva para los fondos de los reels) → `scripts/pieza.mjs` (fotos con ChatGPT, render, reglas en código, subida con la próxima fecha libre a las 18:00).
- Solo el libro (`fuentes/libro.txt`) y citas del banco verificado `fuentes/citas.json` (originales textuales guardados en `fuentes/citas-fuentes/`; la sesión no agrega citas). Nada de Juan ni de las sesiones.

## Entre los dos
- **Un solo candado**: `top-secret/fuentes/redes/.produccion.lock` (atómico, `wx`). De a una pieza por vez en la PC: comparten ChatGPT (Chrome 9222), Canva y una PC que se cae con carga.
- Turnos en `fuentes/redes/.produccion-turno.json` (`ultimo`, `quiere`): si los dos piden, alternan.
- La PC tiene que estar prendida; si el latido tiene más de 20–25 min, la página lo avisa.
