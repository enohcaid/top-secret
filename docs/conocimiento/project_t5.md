---
name: project-t5
description: Temporada 5 — éxodo del 2026-12-09 (se fueron 11 del plantel T4), plantel ROSTER_T5, cortes provisorios y qué falta
metadata:
  type: project
---

**Éxodo del 2026-12-09** (grupo de WhatsApp "Top Secret FC", leído con `node scripts/wa-grupo.mjs "top secret" --textos`, vía el puente del consultorio):
- Se fueron: nikileo527, Lil_Dekuroko, endiabladorojo66, pepolemmo2710, Elianja20, NicoBJ_96, davidelapaternal, Lautavester7 y adri_cai ("dejo mi lugar"). Juan sacó del grupo a Alexisraies23 y Ciprimancini32.
- Ivan_Cabj_La12 se fue y Juan lo volvió a agregar: sigue (único arquero).
- Quedan: Ivan_Cabj_La12, rivarola90, Cabers14, Huber236, Guiidow, Juan_Martinez4, RS32-DaniStone.
- Entraron: "Fede Avellaneda" = **fedeavv9** (vuelve; jugó T3 de DC, #9) y **menardi__14** (#4, lateral derecho, PC, arquetipo BOSS; Juan mandó su carta por WhatsApp a su propio chat, leída con `node scripts/wa-yo-puente.mjs`).
- 2026-12-10 vuelve **BlackPanther-CG** ("Pantera" en el grupo; jugó T3 de extremo): delantero, #11, PS, Uruguay, RUNNER nivel 57. Su entrada vieja en ROSTER_T3 hizo que un guard `includes("key:'BlackPanther-CG'")` salteara el alta en ROSTER_T5: al dar de alta, buscar la clave **dentro del array T5**, no en todo el archivo. Renders *4 nuevos desde la captura del perfil (cara/cuerpo recortados en `Fotos/T4/BlackPanther-CG - *.png`), tatuaje en antebrazo izquierdo y guantes azules de jugador de campo.

- 2026-12-15 entra **Daniel Osvaldo9** (gamertag CON espacio: así lo devuelve la API de EA en los partidos; verificar siempre ahí): mediocentro y extremo, #10, MAESTRO nivel 56, Mozambique (`nat:'mz'`), PS. Captura del perfil por WhatsApp (`wa-yo-puente.mjs`), recortes en `Fotos/T4/Daniel Osvaldo9 - carta|cuerpo|cara|avatar.png`. Renders Frente4/Brazos4/Pose4/Unica4 + webps + Frente4-cerca en R2; `RENDER_V = 2026-12-15`. El espacio funciona en R2 y en el Worker (decodifica la ruta), igual que "Foto de perfil.png".
  - `renders-t4-once.mjs` ahora pasa `excludeSizes` de los adjuntos (sin 1024x1536): sin eso tomó el recorte del cuerpo como si fuera la imagen generada.
- 2026-12-15: `PLAYER_TRAITS` corregido con los looks T5 de Cabers14, Ivan_Cabj_La12, rivarola90 y RS32-DaniStone (seguían con los viejos y así salieron en el juego del verano), y agregados menardi__14, fedeavv9, BlackPanther-CG y Daniel Osvaldo9.

**Sitio:**
- `ROSTER_T5` en `plantel-datos.js` es el plantel actual (convocatoria, home, nosotros, pizarra, scripts). `ROSTER_T4` queda como historial de la T4 (estadísticas y pestaña T4 de plantilla). Firestore `plantel/activo` quedó con `jugadores` y `numeros` vacíos.
- **Cortes PROVISORIOS** (al 2026-12-09 no hay fecha de arranque; Juan estima que será en 2027): `T5_CUTOFF = '2026-12-08'` (último partido de la T4: 7/12) en `estadisticas-datos.js`, `index-home.js`, `plantilla.html`, `calendario.html`; `T5_DESDE = '2026-12-09'` en `scripts/stream/datos-vivo.mjs`. Cuando se sepa el arranque real, cambiarlos todos (día anterior al primer partido).
- Mientras la T5 no tenga partidos, la home y estadísticas siguen mostrando la T4. Plantilla abre en la pestaña T5 (grilla del plantel actual); la foto grupal con expedientes queda en la pestaña T4. En el calendario (grilla por meses) la T5 arranca en enero: un partido T5 de diciembre se ve en el mes de la T4.
- Kit: se sigue con el de la T4 (negro y dorado) hasta que haya uno nuevo; los T5 usan sus renders `*4.png`. fedeavv9 tiene Frente4/Brazos4/Pose4 nuevos (con su Frente3 entero ChatGPT copiaba el kit AIA: se adjuntó solo la cara recortada + el Frente4 de Guiidow como referencia del kit).
- **Portada T5** (`scripts/duos-t5-once.mjs`): `logos/hero-t5.webp` (Juan_Martinez4 · Guiidow), `duo-t5-medio-ataque` (RS32-DaniStone · fedeavv9), `duo-t5-defensa` (Cabers14 · rivarola90), `duo-t5-arco-lateral` (Ivan_Cabj_La12 · Huber236) + `duo-rivarola-huber-k2-v3` que sigue vigente. También son los encabezados de estadísticas, posiciones y noticias (`PAGE_ART`).
- **Verde T5:** token `--verde` en `layout.js` (ver `docs/claude/assets.md`).

- **Fotos actualizadas (2026-12-09):** túnel `logos/nosotros/manada-t5-v2.webp` (los 9) en inicio ("El club"), nosotros y encabezado de estadísticas; `duo-t5-k2` (Juan_Martinez4 · Guiidow, kit 2) en nosotros.
- **Escudos VPN:** VPN movió los logos a `https://media.virtualpronetwork.com/teamlogos/<hash>_thumb.png`. `posiciones.html` ya apunta ahí; si un logo no existe muestra las iniciales (`.td-logo-abbr`).

- **Caché:** las importaciones de `roster.js` llevan `?v=` (desde 2026-12-09). Al cambiar `plantel-datos.js`, subir su `?v=` en `roster.js` y también el `?v=` de `roster.js` en todos los que lo importan (y en cadena: estadisticas-datos → estadisticas-* → estadisticas.html, index-home → index.html). Sin eso, el navegador seguía mostrando el plantel viejo.

- **Looks T5 (2026-12-09):** Cabers14, rivarola90, Ivan_Cabj_La12 y RS32-DaniStone cambiaron de look (capturas que Juan se mandó por WhatsApp; recortes en `Fotos/T4/<gamertag>-t5 - carta|cuerpo|cara.png`). Renders nuevos; los anteriores en `Renders/<gamertag>/T4/` (también en R2). Portada: `duo-t5-*-v2`, `duo-t5-k2-defensa` (reemplaza a `duo-rivarola-huber-k2-v3`) y `manada-t5-v3`. `RENDER_V = 2026-12-09`.

**Pendiente:**
- `PLAYER_TRAITS` en `scripts/generate-image-chatgpt.mjs` (noticia diaria) sigue con los que se fueron: ese archivo tenía cambios sin commitear de otra sesión.
- Giian2018 (FINISHER) y CrisMisterguay (HUNTER): Juan mandó sus cartas el 9/12; no se cargaron sin confirmar que son del plantel.

- **Poses únicas T5 (2026-12-10):**
  - Regeneradas a partir del Frente4 actual con `ONLY=… node scripts/poses-t4-once.mjs`: Ivan_Cabj_La12, rivarola90, Cabers14 y RS32-DaniStone (las de la T4 quedaron en `Renders/<gt>/T4/Unica4.png`).
  - Nuevas las de menardi__14 y fedeavv9.
  - `Unica4-sm.webp` (480 px de alto) para páginas livianas como plantel-discord.html.
  - `RENDER_V = '2026-12-10'`, con toda la cadena de `?v=` de roster.js y plantel-datos.js subida.

- **Alta gualichoo (2026-12-15):** extremo derecho, #19, PS, TARGET 68. Juan mandó las capturas de su perfil (y el look nuevo de Huber) a Zitrion: `node scripts/wa-imagenes-recibidas.mjs --horas 3` las lista como "yo | Zitrion". Recortes en `Fotos/T4/gualichoo - carta|cuerpo|cara.png` y `Huber236-anime - …` (look de Huber SOLO para el modo animé).
  - Dorsales T5 nuevos: Huber236 11, RS32-DaniStone 8, BlackPanther-CG 7 (y pasa a extremo izquierdo). Los renders normales de esos tres siguen con el número viejo (arreglo: `scripts/fix-dorsal.mjs`, usa ChatGPT).
  - (Gemini web DESACTIVADO 2026-12-18, ver feedback_no_gemini_web.md) Renders hechos con **Gemini web** porque ChatGPT no tenía cupo: `MOTOR=gemini` en `renders-t4-once.mjs` y `poses-t4-once.mjs` (lib `scripts/lib/gemini-web.mjs`: genera con fondo magenta, `quitarMagenta` lo recorta con flood fill desde el borde para no comerse los rosas del jugador, `encuadrarRender` lo deja en 1024×1536 como los de ChatGPT). Crudos en `fuentes/gemini-crudos/<gt>/`.
  - Con el render de un compañero como referencia del kit, ChatGPT copió la cara y el dorsal de Guiidow: para gualichoo va solo la lámina del kit.
- **Alta Starkhei (2026-12-16):** mediocampista, #21, PS, Uruguay, MAESTRO 63 (`conv:{n:10, pos:'MCD'}`; el rol exacto en el medio es supuesto). Juan mandó la captura de su perfil a Zitrion; recortes en `Fotos/T4/Starkhei - carta|cuerpo|cara.png`. Renders con ChatGPT y solo la lámina del kit (sin compañero de referencia). `conv.n` solo ordena la convocatoria (no se guarda en Firestore): se puede renumerar.
  - `wa-imagenes-recibidas.mjs --bajar` ahora usa `window.WWebJS.resolveMediaBlob(id)`: `downloadAndMaybeDecrypt` falla con "addAnnotations".
- **Alta Nahuel-Perez-1 (2026-12-17):** defensa central, #3, PS, Argentina, BOSS (`arq:'Jefe'`) nivel 37 (`conv:{n:4, pos:'DFC'}`; el resto corrió un lugar). Captura del perfil que Juan se mandó (`wa-yo-puente.mjs`), recortes en `Fotos/T4/Nahuel-Perez-1 - carta|cuerpo|cara|avatar.png`. Cara descubierta, **sin anteojos ni guantes**: la carta es la que cuenta; los anteojos de sol y los guantes son de su avatar informal (primera versión hecha con anteojos y rehecha el mismo día, ver `feedback_carta_fuente_de_la_cara.md`). `cara.png` recortada de la carta; la vieja quedó como `cara-informal.png`. **Es amigo de BlackPanther-CG ("Pantera")**: dupla del inicio `duo-t5-amigos-pantera`, en el túnel caminan juntos y en Verano le cuida la reposera (contraseña "Pantera").
- **2026-12-16, fotos y video con las altas:** inicio con `duo-t5-extremos` (BlackPanther-CG · gualichoo), `duo-t5-lateral-medio` (menardi__14 · Daniel Osvaldo9), `duo-t5-medio-ataque-v3`, `duo-t5-arco-lateral-v3` y `duo-t5-k2-defensa-v2` (dorsales nuevos), túnel `logos/nosotros/manada-t5-v4` con los 12; todas con versión animé (`logos/anime/`). Para fotos de más de ~8 jugadores ChatGPT recibe dos hojas de referencia (`scripts/hoja-plantel.mjs`) en vez de un render por jugador; pedir "EXACTAMENTE N personas, contalas" (la primera salió con 13). Ojo: con adjuntos, duos-t5-once a veces guarda el render adjunto como resultado (pasó con k2-defensa-v2): revisar cada foto. Poses de video `Gesto4` de fedeavv9, menardi__14, BlackPanther-CG, Daniel Osvaldo9 y gualichoo (`scripts/video-plantel/poses.mjs`, mismos gestos que su versión animé) y `AnimeGesto` de gualichoo: en el video entran con zoom provisorio hasta tener clip de Canva (cupo de IA agotado hasta el 2 de enero).
- **2026-12-16, Starkhei en las fotos:** túnel `logos/nosotros/manada-t5-v5` con los 13 (tres hojas de `hoja-plantel.mjs`; reemplaza a v4 en index, nosotros y estadísticas) y dupla `duo-t5-amigos` (Huber236 · Starkhei) en el carrusel del inicio. Las dos con versión animé (`generar.mjs sitio-manada-t5-v5 sitio-duo-t5-amigos` → `anime-fotos.mjs`, `ANIME_V = '9'`).
