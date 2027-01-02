# Conocimiento del proyecto

Notas acumuladas trabajando con Claude Code (antes vivían solo en la memoria local de una PC). Cualquier sesión, en cualquier PC, debería leer este índice antes de trabajar y abrir las notas que apliquen a la tarea.

Formato: cada nota tiene *frontmatter* (`name`, `description`, `type`) y los links `[[nombre]]` apuntan a otras notas de esta carpeta. Al aprender algo nuevo y duradero sobre el proyecto, sumarlo acá (y al índice) en vez de solo a la memoria local.

**Actualización 2026-11-24:** el fixture y los escudos fijos viven solo en `torneos-datos.js` y el plantel en `plantel-datos.js` (ver `docs/claude/datos.md`). Ya no existen los arrays `*_SCHEDULE`, los mapas `*_BADGES` ni la lista `PLAYERS` escrita a mano en las páginas, ni `RAW` en calendario.html. Sigue valiendo: Espacio Gamer y lo cargado en el sitio está en Firestore `calendario/estado.custom`. Las notas anteriores que los nombran valen como historia.

## Reglas y preferencias (cómo trabajar)

- [feedback_tarjeta_por_pagina](feedback_tarjeta_por_pagina.md) — Juan 2026-12-10: TODAS las páginas con su tarjeta para compartir (og:image 1200x630, `scripts/og/tarjeta.mjs`); el pre-commit frena las que no la tengan
- [project_ea_por_chrome](project_ea_por_chrome.md) — EA bloquea al Worker (403): partidos por el Chrome de la PC 00:45 y 05:45; "EA no guardó" = mirar sync.errores
- [feedback_tokens_todos_los_permisos](feedback_tokens_todos_los_permisos.md) — Juan 2026-11-18: al generar un token para una cuenta, pedir de entrada todos los permisos (métricas incluidas) y verificarlos con debug_token; al de Meta le faltan los de insights y Juan no va a re-autorizar
- [feedback_no_repetir](feedback_no_repetir.md) — Juan 2026-10-27: no repetir conceptos, lugares ni composiciones en poco tiempo (dos noticias seguidas con el equipo en el túnel); cada proceso recibe lo reciente y lo controla con código
- [feedback_contenido_visual_motion](feedback_contenido_visual_motion.md) — Regla de Juan: el contenido de redes se tiene que ver de otro nivel; videos con motion design sincronizado a la música (60 fps, desenfoque); el club se comunica por audio, no por chat
- [feedback_no_publicar_music](feedback_no_publicar_music.md) — 2026-11-07: nunca poner topsecret.ar/music en nada publicado; para mandar a escuchar, el canal youtube.com/@tacetsin
- [feedback_musica_the_shorts](feedback_musica_the_shorts.md) — Desde 2026-10-28 toda la música (videos, video del equipo, pausa del vivo) son los temas cantados de The Shorts de Tacet Sin; rotan sin repetir los últimos 8; rótulo en pantalla + crédito en el texto; nada de Anno Domini
- [feedback_11x11_two_schedule_sources](feedback_11x11_two_schedule_sources.md) — 11x11 (and other) fixture dates in top-secret live in TWO separate places that must both be edited to actually change what the site shows
- [feedback_always_push](feedback_always_push.md) — User wants every git commit in top-secret pushed to main immediately, no confirmation needed
- [feedback_alwayspresent_lo_pone_el_jugador](feedback_alwayspresent_lo_pone_el_jugador.md) — alwaysPresent ("fijo") en convocatoria nunca se marca automáticamente al promover/agregar un jugador — lo tiene que activar el jugador mismo
- [feedback_arranque_temporada_vpn](feedback_arranque_temporada_vpn.md) — Checklist repetible para cuando arranca una temporada nueva de VPN o 11x11 (fixture, Worker, calendario, convocatoria, posiciones)
- [feedback_auto_noticias_cutoff](feedback_auto_noticias_cutoff.md) — auto-noticias.js ya no genera noticias de resultados para T3 en adelante (AUTO_NEWS_CUTOFF) — evita duplicar los artículos reales del pipeline diario
- [feedback_baja_jugador_limpiar_firestore](feedback_baja_jugador_limpiar_firestore.md) — Al dar de baja un jugador de convocatoria.html/roster.js hay que limpiar también 3 lugares en Firestore o el nombre reaparece con carga demorada
- [feedback_carta_fuente_de_la_cara](feedback_carta_fuente_de_la_cara.md) — Alta de jugador: la cara y los accesorios salen de la CARTA; el avatar de cuerpo entero es la versión informal (anteojos de sol, guantes)
- [feedback_no_gemini_web](feedback_no_gemini_web.md) — Nunca automatizar gemini.google.com ni rotar cuentas por límite: Google marcó fctopsecret (2026-12-18); solo API oficial
- [feedback_chatgpt_stuck_send_button](feedback_chatgpt_stuck_send_button.md) — generate-image-chatgpt.mjs a veces "envía" un mensaje de corrección que en realidad queda escrito sin enviar en el composer de ChatGPT, y el script espera igual los 25 min completos sin que nada pase
- [feedback_chatgpt_ventana_minimizada](feedback_chatgpt_ventana_minimizada.md) — imágenes diarias sin generar: Chrome minimizado = pestaña de ChatGPT en 0x0 y el script se colgaba para siempre; ahora restaura la ventana, timeouts de 2 min y watchdog de 70 min; y si el Ctrl+V no pega el pedido, lo escribe directo (2026-12-11)
- [feedback_chatgpt_pestana_colgada_cdp](feedback_chatgpt_pestana_colgada_cdp.md) — "Chrome no está disponible" con Chrome abierto: una pestaña colgada (Kick) bloquea connectOverCDP; el script ahora cierra las pestañas que no responden
- [feedback_composicion_musical](feedback_composicion_musical.md) — Reglas de Juan para componer la música propia: concepto humano profundo (frustración, amor, pasión, desamor, lucha) y no lo obvio de Top Secret; esencia por tema; insinuar; variación; oficio aprendido
- [feedback_commit_changes](feedback_commit_changes.md) — Siempre commitear cambios de código automáticamente al hacerlos, sin esperar que el usuario lo pida
- [feedback_crespo_is_juan_martinez](feedback_crespo_is_juan_martinez.md) — "Crespo" en reportes es un bug del juego, NO corresponde a Juan_Martinez4
- [feedback_diseno_sitio_limpio](feedback_diseno_sitio_limpio.md) — Dirección de diseño del sitio Top Secret FC desde el rediseño 2026-09-28 — oscuro limpio estilo editorial, nav superior agrupada, sin barras laterales ni burbujas
- [feedback_ficha_agente_posicion_inventada](feedback_ficha_agente_posicion_inventada.md) — el estilo EXPEDIENTE_FICHA (ficha de agente) de generate-image-chatgpt.mjs inventa el campo POSICION si el brief no lo especifica explicitamente
- [feedback_filename_collision_2_noticias_mismo_dia](feedback_filename_collision_2_noticias_mismo_dia.md) — generateImage() nombraba las imagenes solo por fecha — 2 noticias el mismo dia pisaban las imagenes entre si
- [feedback_gamertags_noticias](feedback_gamertags_noticias.md) — En noticias y artículos siempre usar el gamertag exacto, nunca abreviaciones ni nombres reales
- [feedback_gamertags_verbatim](feedback_gamertags_verbatim.md) — Gamertags de jugadores deben usarse verbatim — no cambiar mayúsculas ni formato aunque el usuario los escriba en minúsculas o de forma casual
- [feedback_grillas_referencia_simetricas](feedback_grillas_referencia_simetricas.md) — Al armar planillas/grillas HTML de referencia para que ChatGPT genere una placa, organizarlas simétricamente
- [feedback_imagenes_noticias_diarias](feedback_imagenes_noticias_diarias.md) — Criterios de calidad para las imágenes diarias de noticias de Top Secret FC (post + story)
- [feedback_img_proxy_whitelist](feedback_img_proxy_whitelist.md) — El endpoint /img-proxy del Worker tiene whitelist de dominios — si un escudo no carga al compartir, sospechar esto primero
- [feedback_instagram_post_size](feedback_instagram_post_size.md) — The "Instagram post" size for Top Secret FC graphics is 4:5 portrait (~1086x1448), not 1:1 square
- [feedback_kit_sponsor_aia_nike](feedback_kit_sponsor_aia_nike.md) — El sponsor AIA y el swoosh de Nike SI forman parte del kit real del club — nunca instruir al generador de imagenes que los quite
- [feedback_league_naming_news](feedback_league_naming_news.md) — News writing style: leagues get short names only (VPN/VPUG/11x11, no season suffixes), and the club is always the grammatical subject
- [feedback_nombres_en_reportes](feedback_nombres_en_reportes.md) — Tabla de alias — nombres que muestran los reportes de partido (EA FC) que no coinciden con el gamertag real del jugador
- [feedback_no_achicar_fuente_para_encajar](feedback_no_achicar_fuente_para_encajar.md) — Cuando un texto nuevo (rival largo, etc.) no entra en el tamaño de fuente original de un elemento (Canva u otros editores), NUNCA achicar el font_size para que entre — escribir el texto al tamaño original y centrar/ajustar el recuadro (box) en su lugar
- [feedback_no_copiar_brief_textual](feedback_no_copiar_brief_textual.md) — When the user dictates a detailed brief/explanation for content, treat it as raw material to transform — not text to trim and paste as final copy
- [feedback_noticias_expediente_digital](feedback_noticias_expediente_digital.md) — Desde 2026-09-29 las noticias de Top Secret abandonan la estética de fichero/expediente de papel; noticias.html es un "expediente de computadora" limpio y gráfico
- [feedback_noticias_og_map](feedback_noticias_og_map.md) — Every new article must also be added to NOTICIAS_OG in the Worker and redeployed
- [feedback_plataforma_jugadores_fuente](feedback_plataforma_jugadores_fuente.md) — Para plataforma (PS/PC/Xbox) y nacionalidad de jugadores, la Lista de Buena Fe de VPN es más confiable que las capturas del lobby del juego
- [feedback_push_images](feedback_push_images.md) — Siempre pushear imágenes al repo cuando el usuario las sube o cuando el JS las referencia
- [feedback_render_review](feedback_render_review.md) — Antes de commitear renders nuevos, revisar cada imagen visualmente y convertir JPEG a PNG
- [feedback_report_workflow](feedback_report_workflow.md) — How the user delivers new match reports and how to process them (images historically, video from T3 onward)
- [feedback_publicaciones_con_musica](feedback_publicaciones_con_musica.md) — Regla: toda publicación en redes va con música; IG/FB con música solo manual desde la app
- [feedback_reskin_equipos_11x11](feedback_reskin_equipos_11x11.md) — Equipos de 11x11/VPUG a veces cambian de nombre/escudo (reskin) a mitad de temporada sin que el codigo del sitio se entere; el usuario es la fuente de verdad final sobre el nombre actual del rival, no calendario.html/convocatoria.html
- [feedback_rosters_hardcodeados_desactualizados](feedback_rosters_hardcodeados_desactualizados.md) — El sitio tiene varias listas de gamertags hardcodeadas e independientes que se desactualizan cuando cambia el plantel — revisar todas al arrancar temporada o agregar/dar de baja jugadores
- [feedback_sin_verificacion_calidad_imagenes](feedback_sin_verificacion_calidad_imagenes.md) — generate-image-chatgpt.mjs ya no evalúa con ChatGPT Vision ni reintenta por formato en el flujo default — un solo intento por imagen, revisión humana en el preview de publicación
- [feedback_triage_antes_de_debug_profundo](feedback_triage_antes_de_debug_profundo.md) — Antes de multiplicar hipótesis debugueando un fallo que puede ser externo (no de este lado), hacer 2-3 chequeos mínimos de triage primero
- [feedback_video_formacion_fixture_block](feedback_video_formacion_fixture_block.md) — Los videos 'Formación Titular' llevan el partido de VPUG del día en el bloque de fixture — pero la copia grande y la copia chica del bloque NO tienen por qué mostrar las mismas filas: eso es el formato real, no un bug
- [feedback_solo_automatizable](feedback_solo_automatizable.md) — Redes: no proponer nada que Juan tenga que hacer a mano desde la app (ej. destacadas de IG, que la API no permite); solo lo automatizable
- [feedback_reglas_contenido_redes](feedback_reglas_contenido_redes.md) — Desde 2026-11-26: gancho en 125 caracteres, 3 hashtags, sin rayas ni muletillas de IA, carrusel clave→ideas→resumen→acción (scripts/lib/reglas-redes.mjs + carrusel.mjs); de instagram-agent-skill, sin instalarlo
- [feedback_kv_viejo_publicaciones_repetidas](feedback_kv_viejo_publicaciones_repetidas.md) — 2026-11-26 publicaciones repetidas: el KV devolvía el estado viejo; publicar.mjs manda según scripts/.publicadas.json

## Estado y decisiones del proyecto

- [project_avatares_3d](project_avatares_3d.md) — Avatares 3D animados del plantel: repo privado enohcaid/avatares-3d (Codex modela en PCJUAN, Claude revisa); arranca con Juan_Martinez4
- [project_espacio_gamer](project_espacio_gamer.md) — Desde la T4 la liga 11x11 se llama "Espacio Gamer" (espaciogamer.cl); tabla vía Worker /eg-table; la clave interna sigue siendo 11x11/e11

- [reference_goleadores_ligas](reference_goleadores_ligas.md) — Goleadores/asistentes cuando EA falla: web de VPN y Espacio Gamer + ficha del gol en la grabación del vigía (completar-goleadores.mjs, fin de noche)
- [project_ronda_redes](project_ronda_redes.md) — Ronda de redes de las 14:00 (día después de jornada + sábados): carrusel/Reel/Short/TikTok/X/Facebook con datos reales; Juan aprueba en aprobar.html, la página única de aprobación
- [project_voz_textos_produccion](project_voz_textos_produccion.md) — Voz en off en los videos (edge-tts, lib/voz.mjs), revisor de descripciones (revisar-textos.js) y producción automática de ideas aprobadas (producir.mjs, pendiente de autorizar)
- [project_baja_cat_fel_ltemp_prep_t4](project_baja_cat_fel_ltemp_prep_t4.md) — CAT_FEL y lTemp30148 dejaron el club (2026-09-08); prep de Temporada 4 en plantilla.html/roster.js queda pendiente, el usuario pidió posponerla
- [project_bot_amistosos](project_bot_amistosos.md) — Bot de amistosos sobre el WhatsApp personal de Juan (grupo Amistosos VPN), semi-automático, carga los confirmados en el calendario
- [project_chequeo_nocturno_reportes](project_chequeo_nocturno_reportes.md) — Runbook manual para cargar reportes de partido (YouTube) en seed_matches.js — la rutina cloud automática quedó DESHABILITADA, hacerlo a mano cuando el usuario lo pida
- [project_convocatoria_resets_2026_08_12](project_convocatoria_resets_2026_08_12.md) — convocatoria.html — incidente "se resetean los estados todo el tiempo" (2026-08-12), causas encontradas y fixeadas, qué revisar si vuelve a pasar. Incluye recurrencia 2026-08-19: alwaysPresent/captain/lineup vaciados en producción
- [project_t4_renders_kit](project_t4_renders_kit.md) — Renders de plantel Temporada 4 (Frente4/Brazos4/Pose4) con Kit 1 negro/dorado y escudo Clean logo Dorado — decisiones del usuario y pendientes
- [project_t5](project_t5.md) — Temporada 5: éxodo del 2026-12-09 (11 bajas), ROSTER_T5 = plantel actual, cortes T5 provisorios (8/12) y pendientes
- [project_topsecret_receso_pausa_tareas](project_topsecret_receso_pausa_tareas.md) — Top Secret FC daily automation paused 2026-09-15 for off-season recess — resume when the user says so
- [project_topsecret_tarea_duplicada_09_30](project_topsecret_tarea_duplicada_09_30.md) — Tarea de Task Scheduler duplicada (09:30) causaba fallas silenciosas del pipeline de imágenes diarias; deshabilitada el 2026-08-10
- [project_topsecret_tareas_imagenes](project_topsecret_tareas_imagenes.md) — Las tareas diarias de imágenes (09:30/09:35) solo corren con sesión iniciada; regen-once.ps1 es la recuperación manual; ChatGPT muy lento de noche
- [project_twitch_clips_extraccion](project_twitch_clips_extraccion.md) — Pipeline de extraccion de clips destacados desde VODs de Twitch (cabers1414/cacc_esport/topsecretfc) y tarea programada asociada
- [project_ideas_transiciones_dynexo](project_ideas_transiciones_dynexo.md) — Ideas de transiciones con scroll (estilo dynexo.io) a preparar para el arranque oficial de la T4 (elegida "del escudo al jugador"), sin implementar
- [project_video_plantel](project_video_plantel.md) — Videos de plantel y equipo de hoy: poses Gesto4 distintas, grilla de brazos cruzados con transición, clips de Canva
- [project_vpug_t4_pretemporada](project_vpug_t4_pretemporada.md) — Liga Pretemporada VPUG (FC-27), Grupo D, arrancó 2026-10-05 — lunes y miércoles 23:00 y 23:30
- [project_vpug_t6_temporada_regular](project_vpug_t6_temporada_regular.md) — Estado del fixture de la temporada regular VPUG T6 (Primera División) cargado en el sitio — fechas proyectadas, no confirmadas partido a partido
- [project_youtube_canal_oficial_tsfc](project_youtube_canal_oficial_tsfc.md) — Top Secret FC lanzó su canal oficial de YouTube (@TOPSecretFC) el 2026-08-09 — contenido de video del club, reportes de partido incluidos
- [project_merch_gorra](project_merch_gorra.md) — Primer merch (gorra, 2026-11-10): teaser con la modelo oculta (tramos revisados + gradación "solo dorado"), réplicas de producto con ChatGPT/Canva, sin datos comerciales todavía

## Referencias técnicas

- [reference_beats_propios](reference_beats_propios.md) — Beats compuestos por código (historia: el tema del día pasó a Thrive el 2026-10-26) + herramientas de composición
- [reference_ia_local](reference_ia_local.md) — IA de texto de las tareas automáticas (scripts/lib/ia.mjs): Claude en una llamada liviana (~1K tokens de contexto en vez de ~47K) + Ollama local de respaldo; comparación de modelos 2026-10-26 y por qué lo público sigue en Claude
- [project_thrive](project_thrive.md) — Álbum Thrive: un tema con voz por noche a las 2:00 (scripts/beats/thrive.mjs), amor que no siempre hace bien, 2:30–3:30; The Shorts = los 23 temas anteriores en 2 volúmenes; /music por álbumes
- [plan-album-thrive](plan-album-thrive.md) — 2026-11-01: plan para el álbum tras el feedback de Juan (todo igual, la chica siempre, BPM bajos, letras demasiado específicas): concepto de álbum + ángulos, casting de voces y energía rotativos por código, cambio de beat/silencio/verso 2 distinto, letras con las que el oyente se identifique; investigación de referentes; desde 2026-12-31 un tema por día, trap × electrónica (generos.mjs)
- [estacion-voces-thrive](estacion-voces-thrive.md) — 2026-12-31: las voces de Thrive (cover de ACE) las hace la notebook de Juan (RTX 5070) desde su clon del repo; trabajo y cover viajan por R2 (_fuentes/thrive-voces/), sin Z:; drygan termina solo con --terminar; instalación en PCJUAN
- [cola-pcjuan](cola-pcjuan.md) — 2027-01-02: trabajos pesados (IA local, Blender) de cualquier proyecto para la notebook de Juan; `node scripts/cola-pcjuan.mjs`, viajan por R2
- [reference_youtube_colaboracion](reference_youtube_colaboracion.md) — YouTube en colaboración con el canal de Tacet Sin: pasos a mano, en privado primero, y `manual` en la pieza para que no salga sola
- [reference_herramientas_x_2027_01](reference_herramientas_x_2027_01.md) — herramientas que Juan juntó en X: sonidos, clima y suelos web, poses, nitidez, video local, animé, 3D; en qué PC corre cada una y cuáles se descartaron
- [reference_calendario_dead_code](reference_calendario_dead_code.md) — calendario.html tiene funciones de renderizado muertas (nunca invocadas) que pueden confundir — dónde está el widget "HOY" real
- [reference_canva_imagen_a_video](reference_canva_imagen_a_video.md) — Automatización de "Imagen a video" de Canva (videos de 5 s desde una imagen) con scripts/canva-imagen-a-video.mjs vía el Chrome CDP
- [reference_canva_resumen_semanal](reference_canva_resumen_semanal.md) — Proceso completo y limitaciones reales para armar el video 'Resumen Semanal' (goles de la semana) en Canva, distinto del proceso de 'Formación Titular'
- [reference_canva_video_formacion_titular](reference_canva_video_formacion_titular.md) — Proceso y limitaciones reales para editar los videos 'Formación Titular' VPN y 11x11 (Canva) con partidos del día y cambios de jugador, incluye checklist end-to-end y export correcto
- [reference_fotos_grupales_chatgpt](reference_fotos_grupales_chatgpt.md) — Fotos grupales del plantel con ChatGPT (scripts/grupales-chatgpt.mjs): letras en las planillas, caras + cuerpo entero, ubicación por letra, dorsal solo en el short
- [project_banfield_tono](project_banfield_tono.md) — Página y PDF Banfield = "una idea" para compartir: sin plan, condiciones, firmas ni reuniones
- [feedback_imagenes_uniforme_short](feedback_imagenes_uniforme_short.md) — Imágenes de jugadores: shorts sin bolsillos (nunca manos en los bolsillos); número del short siempre en la pierna izquierda, igual en todos; short y medias con lo que trae el kit real
- [feedback_edits_sin_juego](feedback_edits_sin_juego.md) — Edits de jugadores: jugadas reales del vivo transformadas para que no parezcan del juego (cuadros clave ChatGPT + Canva); Runway pago y Wan VACE en Colab como alternativas
- [reference_cloudflare_y_r2](reference_cloudflare_y_r2.md) — Cómo desplegar el Worker y manejar el bucket R2 sin wrangler — credenciales en .env, scripts deploy-worker.mjs y r2.mjs
- [reference_ea_proclubs_api](reference_ea_proclubs_api.md) — API de Pro Clubs de EA: club FC 27 = 404340 (common-gen5), endpoints de partidos/miembros, acceso solo vía Worker o Chrome CDP, EA guarda solo 5 partidos por tipo
- [reference_copafacil_api](reference_copafacil_api.md) — Cómo extraer datos de torneos de CopáFácil (Flutter SPA) vía Firebase RTDB — patrón usado en el Worker de Top Secret
- [reference_kit_crop_generate_image](reference_kit_crop_generate_image.md) — generate-image-chatgpt.mjs recorta un solo kit de T3 Kits.png en vez de mandar el poster completo con los 3 — el script elige el color, no ChatGPT
- [reference_retransmitir_twitch](reference_retransmitir_twitch.md) — Retransmitir el vivo de Twitch (PS5) a Kick y YouTube desde la PC con streamlink + ffmpeg; claves en .env
- [project_estacion_transmision](project_estacion_transmision.md) — Estación de transmisión instalable en la PC de otro jugador (topsecret.ar/estacion.html), coordinada con drygan por latidos; claves en secretos del Worker
- [reference_vigia_vivo_twitch](reference_vigia_vivo_twitch.md) — Vigía del vivo: goles por cambio del marcador FC27 + capturas de las pantallas del reporte (OCR Windows), arranca solo vía watch-regen; scripts/vigia-vivo.mjs
- [reference_noticias_en_redes](reference_noticias_en_redes.md) — Publicar una noticia en las redes desde el sitio: paso de revisión por red, piezas con título (noticia-redes.js), publicación desde la PC (publicar-noticia-redes.mjs)
- [reference_publicar_redes](reference_publicar_redes.md) — Cómo se publica en YouTube/X/TikTok desde el Chrome CDP; Instagram/Facebook pendientes
- [reference_pizarra](reference_pizarra.md) — Pizarra en vivo (topsecret.ar/pizarra): estado en plantel/pizarra*, sin login, límites de escritura y qué hacer cuando cambia el plantel
- [reference_camara_celular](reference_camara_celular.md) — Anuncios gigantes imposibles "filmados con el celular": qué pedirle a ChatGPT y a Canva, y qué poner por código encima (mano, foco, lente, ruido, sonido de ciudad)
- [reference_borrar_pelota](reference_borrar_pelota.md) — Quitar la pelota de un cuadro real del vivo sin IA: qué más la delata (sombra, etiqueta, marca amarilla), de dónde sale el pasto y cómo tapar el HUD sin barras
- [reference_marcas_sobre_video](reference_marcas_sobre_video.md) — Dibujos que siguen a los jugadores sobre video real, estilo análisis de TV: seguimiento de cámara y jugadores sin opencv (lib/seguir.py) y cómo verificarlo
- [reference_capas_personajes](reference_capas_personajes.md) — Separar una foto de ChatGPT en capas sin Canva (rembg + fondo reconstruido + texto entre capas), personajes inventados y cuánto dura la voz
- [reference_tele_en_escena](reference_tele_en_escena.md) — Video dentro del video: una jugada en la tele de una foto de ChatGPT, fallas de imagen por código y trampas de Canva
- [reference_renders_folder](reference_renders_folder.md) — Estructura y propósito de las carpetas en Renders/ — qué borrar y qué conservar
- [reference_topsecret_daily_news_routine](reference_topsecret_daily_news_routine.md) — How to find and edit the cloud routine that writes Top Secret FC's daily news draft
- [reglas-noticia-diaria](reglas-noticia-diaria.md) — Reglas extra que la rutina de la noticia diaria lee en cada corrida (posiciones DI/DD = delanteros, sin laterales; protagonista con partidos recientes). Correcciones nuevas de Juan van acá
- [feedback_sin_doble_sentido](feedback_sin_doble_sentido.md) — Nada de "la pone / la mete / se la dio" (doble sentido) en textos ni voz; el vivo = Twitch, Kick, YouTube e Instagram
- [feedback_portadas](feedback_portadas.md) — Toda pieza de video con portada diseñada (lo que se ve antes de reproducir), aprobada en aprobar.html; qué permite cada red
- [project_cambio_gamertag](project_cambio_gamertag.md) — Jugador que cambia de gamertag (CipriMancini → Ciprimancini32): una identidad, qué archivos, R2 (copiar, no mover) y Firestore actualizar
- [reference_wa_enviar_reporte_angel](reference_wa_enviar_reporte_angel.md) — Mandar fotos desde el WhatsApp personal (scripts/wa-enviar.mjs); reporte de VPUG a Angel; MessageMedia roto y el input de sticker
- [project_overlay_vivo](project_overlay_vivo.md) — Vivo con overlay en las 3 transmisiones: PS5 → Enohcaid → OBS (overlay + clips de jugadores) → MediaMTX → topsecretfc/Kick/YouTube; tanda automática de clips; subida ~10 Mbps
- [feedback_una_publicacion_por_red](feedback_una_publicacion_por_red.md) — noticia + video del mismo hecho = una publicación por red
- [project_resumen_quincenal_eg](project_resumen_quincenal_eg.md) — Resumen quincenal de Espacio Gamer (31/10 placas, 1/11 video YouTube + vertical): scripts quincena-eg*, datos del fixture de EG, sync de EA con 403, detector de ChatGPT que tomaba el adjunto
- [Lyric videos de Tacet Sin](project_videos_youtube_tacet_sin.md) — The Shorts para YouTube y /music: loop de Canva, letra solo de lo cantado, comandos de scripts/beats/videos-youtube.mjs
- [project_reportes_ligas](project_reportes_ligas.md) — reportes de partido en las webs de VPUG (/panel-dt) y VPN (/my-vpn): en empates los carga el equipo; plan para automatizarlo (pendiente ver el formulario real)
- [project_vpug_primera_t4](project_vpug_primera_t4.md) — VPUG T4 = Primera División en la web propia de la liga (vpug-liga, dejó CopáFácil): API pública/con token, ids (temp 7, club 107, div 1), Worker /vpug-table-primera
- [reference_intentos_fallidos_vivo](reference_intentos_fallidos_vivo.md) — remates errados en los vivos: qué señales no sirven, cómo buscarlos a mano, jugadas verificadas y el tiempo real de la tijera de Lautavester7 (remate 2124,65, entra 2125,05)
- [project_comunidad_wa](project_comunidad_wa.md) — comunidad de WhatsApp TOP SECRET: ids de avisos y pruebas, avisos automáticos de cada publicación (lib/wa-avisos.mjs, wa-aviso.mjs), imágenes de grupo
- [Verano en Río (/verano)](project_verano.md) — experiencia interactiva: avión = selección de jugador, día/noche con problemas, penales en la playa y tiros libres en el predio; ChatGPT ilustra, Claude programa
- [Discord TOP SECRET FC](project_discord.md) — bot TSFC, estructura, Wolo Clan intocable, no tocar miembros
- [Opening T5 — montaje](project_opening_t5_montaje.md) — montar-opening.mjs + edicion.mjs + opening.html: pulso real 81 BPM (B(k)=12.525+0.7406k), placas desde ROSTER_T5, caché por sección, cortes internos de clips
- [reference_tomas_tiempo_virtual](reference_tomas_tiempo_virtual.md) — grabar surf/jetski/Verano sin GPU y fluidos: swiftshader + reloj virtual + captura CDP
- [Video WebGL con profundidad (cierre de año)](reference_video_webgl_profundidad.md) — fin-de-anio*.mjs: imágenes nuevas + clips de Canva, transiciones por shader, sin textos; qué rechazó Juan
- [Control de caras](reference_control_de_caras.md) — controlar-caras.py: cuenta gente, avisa caras inventadas y jugadores repetidos en imágenes generadas
- [reference_pulso_drop_the_shorts](reference_pulso_drop_the_shorts.md) — cortes al pulso y frenazo en el drop con The Shorts (dropDelTema = null, calibrar -ss); Gesto4 de rivarola90/Cabers14 con la cara vieja
- [Crear contenido](project_crear_contenido.md) — botón + «Seguir creando» en aprobar.html y en Redes de JM: --idear, viral-boton-AAAA-MM, candado compartido .produccion.lock, turnos
