# Discord TOP SECRET FC (2026-12-09)

Servidor "TOP SECRET FC" (guild `1461810959369764977`). **Dueño: Cabers14 (cab3rs)**; Juan tiene el rol 👑 ( ADMIN ), que NO tiene el permiso Administrador.
Bot propio **TSFC** (app `1580413332949573634`), creado por Juan en el portal de desarrolladores; credenciales en `.env` (`DISCORD_*`, ver `.env.example`).

## Reglas de Juan
- **La categoría "Wolo Clan" no se toca** (privada: el bot no la ve). Queda arriba de todo: nuestras categorías van con posición ≥ 50.
- **No tocar a los miembros**: los roles del club (Presidencia, Directiva, Cuerpo técnico, Capitán, Plantel, A prueba) se crean vacíos y los asigna Juan. El rol 🧌 ( PLEBE ) queda como está.
- Juan quiso: Guiidow y Cabers14 = Cuerpo técnico; Juan_Martinez4 = Presidencia + Capitán (los asigna él).

## Scripts (`scripts/discord/`)
- `armar-servidor.mjs [--aplicar]`: estructura idempotente (sin flag muestra el plan). Juan (2026-12-10): **todo en UNA categoría "TOP SECRET FC"** debajo de Wolo Clan, por bloques con ícono (📢 solo lectura, 💬 charla, 🔴 en vivo, 🔊 🧪 Pruebas (canal de VOZ) abierto a todos —2026-12-14—, 🔒 privados, voz al final); cada canal con sus permisos.
- `nombres.mjs`: buscar canales por nombre limpio (sin emojis): `buscarCanal(canales, 'resultados')`.
- `sync.mjs [--prueba]`: #resultados (partidos de los últimos 3 días), mensaje fijo de #fixture y aviso "hoy juega". Sin estado local (lee lo que ya publicó el bot). Corre en GitHub Actions (`discord-sync.yml`: al subir seed_matches/torneos-datos y 12:00/18:00 ART) con los secretos DISCORD_BOT_TOKEN/DISCORD_GUILD_ID.
- Invitación permanente: https://discord.gg/bkAmdQTyeC (entra por bienvenida); está en las redes del sitio (layout.js SOCIAL).
- `bienvenida.mjs`: mensaje fijo de #bienvenida (edita si ya existe).
- `enviar.mjs --canal <nombre> --texto|--json`: publica como el bot.
- Avisos: `scripts/lib/wa-avisos.mjs` manda cada publicación en redes a #anuncios (todos los links) y, si es nota del sitio, a #noticias. Registro en `scripts/.avisos-wa.json` (campo `discord`).

## Gotchas
- Sin Administrador, el bot no ve lo que se le niega a @everyone: en zonas privadas y canales de solo lectura lleva un permiso propio (type 1 = miembro). Un overwrite no puede dar "Gestionar permisos" sin Administrador.
- El primer intento dejó una categoría "04 ━ VESTUARIO" **invisible para todos salvo el dueño**: la tiene que borrar Cabers (la vacía).
- El servidor usa onboarding ("Channels & Roles"): un canal nuevo público hay que sumarlo a `default_channel_ids` (PUT /guilds/{id}/onboarding conservando los prompts) o los miembros no lo ven.
- El rol TSFC quedó último: para que el bot ordene roles, Juan tiene que arrastrarlo arriba de los roles del club.

## Ecosistema sitio ↔ Discord (2026-12-10)

- **Worker** (`top-secret-worker.js`, sección DISCORD):
  - `POST /discord` atiende las interacciones, con firma Ed25519 y la clave pública de la app en el código.
  - `POST /discord-datos` recibe los datos del bot que manda `sync.mjs` (auth `Bot <token>`) y los guarda en KV `discord_datos`.
  - `GET /discord-info` da miembros y en línea, pedidos como bot y con caché de 10 min en KV `discord_info`. Los pedidos anónimos a la API de Discord desde Cloudflare dan 429.
  - `/notify-reclu` también postea cada postulación en #scouting.
  - El secreto del Worker es `DISCORD_BOT_TOKEN`.
  - `/kv` rechaza leer y escribir las claves `discord_*`.
- `/desvincular <gamertag>` (Presidencia, Directiva, Cuerpo técnico o ADMIN) libera un vínculo hecho por error.
- **Comandos:** `/proximo`, `/tabla`, `/jugador` y `/vincular`, registrados con `node scripts/discord/comandos.mjs`. Hay que correrlo de nuevo si cambia el plantel, porque las opciones de gamertag salen de `ROSTER_T5`.
- **Convocatoria:**
  - Los botones están en el mensaje fijado de #convocatoria (`contenido.mjs`): Presente, Llego tarde (pide hora y motivo) y No puedo (pide motivo).
  - Cada jugador se vincula una vez con `/vincular`. Hace falta un rol del plantel (Presidencia, Directiva, Cuerpo técnico, Capitán, Plantel, A prueba o ADMIN) y cada uno marca solo su gamertag. Los vínculos se guardan en KV `discord_vinculos`.
  - La escritura es igual a la de convocatoria.html: si el jugador es fijo, en `dailyOverrides`; si no, en `availability`. También se actualiza `statusEdits`. El `updateMask` lleva solo las claves de ese jugador.
- **Sitio:** recuadro "El club, en Discord" en el inicio (entre noticias y miembros) y contador en vivo en /enlaces.
- El widget del servidor está apagado. El bot no lo puede activar, y no hace falta.
- **Altas automáticas (2026-12-10).** Juan autorizó que el bot dé el rol Plantel.
  - El jugador escribe `/soy <gamertag>` en #general.
  - Llega el pedido a #gestion-del-plantel con los botones Aprobar y Rechazar (solo Presidencia, Directiva, Cuerpo técnico o ADMIN).
  - Al aprobar, el bot le da el rol Plantel (`rolPlantel` en `discord_datos`) y lo vincula para la convocatoria.
  - El rol TSFC está arriba de los roles del club y tiene Gestionar roles.
  - Los roles Cuerpo técnico, Capitán, Presidencia y A prueba se siguen asignando a mano.
- **Link privado y código del plantel (2026-12-10):**
  - `node scripts/discord/codigo.mjs` muestra el código y el link `topsecret.ar/plantel-discord.html?c=<código>`. Con `--nuevo` lo cambia, y el anterior deja de servir.
  - En la página el jugador elige su gamertag y entra con Discord (OAuth implícito: identify + guilds.join; la dirección de retorno está registrada en el portal, app TSFC → OAuth2 → Redirects).
  - `/discord-alta` lo suma al servidor con el rol Plantel, lo vincula y avisa en #gestion-del-plantel.
  - Alternativa: `/soy gamertag:<…> codigo:<…>` en Discord.
  - `/soy` y `/vincular` usan autocompletar: solo ofrecen los gamertags del plantel que todavía no tienen cuenta vinculada.

## Comunidad: entrada, eventos, bienvenida y Watch Party (2026-12-10)

Ideas tomadas de mirar otros servidores (Hacha eSports y servidores de esports grandes).
- **`comunidad.mjs [--aplicar]`**:
  - Crea los roles Hincha, Aspirante y "Avisos de partido". El último se puede mencionar.
  - Suma dos preguntas al onboarding: "¿Qué te trae a Top Secret FC?" (Soy del plantel → /soy; Quiero probarme → Aspirante; Soy hincha → Hincha) y "Avisos" (→ Avisos de partido).
  - **La pregunta "🧌 Bienvenido" (rol PLEBE) es del servidor compartido: no se toca.**
  - "Soy del plantel" no da rol: el rol Plantel sigue saliendo solo de /soy o del link.
- **Eventos de Discord** (`eventos.mjs`, los llama `sync.mjs`): uno por partido con hora de los próximos 21 días ("Me interesa" + recordatorio). Si el partido se cae del fixture, se borra su evento. La clave va en la última línea de la descripción.
- **Ver juntos (Watch Together):** `en-vivo.mjs` crea una invitación de 6 h al canal Watch Party que abre la actividad Watch Together (YouTube sincronizado, app `880218394199220334`) y la pone como botón "Ver juntos en Discord" en el aviso, con el link del video del vivo (sacado de la página /live del canal; si YouTube no lo publicó a los ~3 min, el texto dice que lo busquen). Probar sin molestar: `--canal gestion-del-plantel --fecha 2099-01-01` y borrar el mensaje.
- **Menciones:** el aviso "Hoy juega" de #fixture y el de `en-vivo.mjs` mencionan al rol "Avisos de partido". Los dos mandan al canal de voz **📺 Watch Party** (público, en `armar-servidor.mjs`).
- **#resultados:** ahora también lleva asistencias y las notas de todos los jugadores.
- **Tarjeta de bienvenida** (Worker, `discordBienvenidas`, cron cada 5 min):
  - Publica en #general "Agente #N incorporado" con el avatar, /soy, el reclutamiento y los canales públicos. Imagen: R2 `logos/discord/bienvenida-tarjeta.jpg`.
  - Si entró por el link del plantel (vinculado o con rol Plantel), la tarjeta es "Agente #N · se suma al plantel", con su gamertag y los canales del plantel (sin /soy).
  - Marca en KV `discord_ultimo_ingreso`: la primera corrida solo la guarda. Usa la lista de miembros (intent Server Members prendido).
