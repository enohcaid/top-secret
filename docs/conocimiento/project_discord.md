# Discord TOP SECRET FC (2026-12-09)

Servidor "TOP SECRET FC" (guild `1461810959369764977`). **Dueño: Cabers14 (cab3rs)**; Juan tiene el rol 👑 ( ADMIN ), que NO tiene el permiso Administrador.
Bot propio **TSFC** (app `1580413332949573634`), creado por Juan en el portal de desarrolladores; credenciales en `.env` (`DISCORD_*`, ver `.env.example`).

## Reglas de Juan
- **La categoría "Wolo Clan" no se toca** (privada: el bot no la ve). Queda arriba de todo: nuestras categorías van con posición ≥ 50.
- **No tocar a los miembros**: los roles del club (Presidencia, Directiva, Cuerpo técnico, Capitán, Plantel, A prueba) se crean vacíos y los asigna Juan. El rol 🧌 ( PLEBE ) queda como está.
- Juan quiso: Guiidow y Cabers14 = Cuerpo técnico; Juan_Martinez4 = Presidencia + Capitán (los asigna él).

## Scripts (`scripts/discord/`)
- `armar-servidor.mjs [--aplicar]`: estructura idempotente (sin flag muestra el plan). Juan (2026-12-10): **todo en UNA categoría "TOP SECRET FC"** debajo de Wolo Clan, por bloques con ícono (📢 solo lectura, 💬 charla, 🔴 en vivo, 🔒 privados, voz al final); cada canal con sus permisos.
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
