---
name: feedback_tarjeta_por_pagina
description: Juan 2026-12-10 — TODAS las páginas del sitio tienen su tarjeta para compartir (og:image 1200x630), las nuevas también; el commit lo controla
type: feedback
---

**Todas** las páginas de topsecret.ar tienen su propia tarjeta para compartir (og:image), y toda página nueva sale con la suya. Sin ella, WhatsApp muestra el ícono chico del sitio, y a Juan eso le parece horrible.

**Why:** Juan, 2026-12-10, al compartir estacion.html sin tarjeta: "cada vez que armes una página tiene q tener su tarjeta" y "todas las paginas tienen que tener tarjeta a partir de ahora".

**How to apply:**
- **Control automático:** `.githooks/pre-commit` frena el commit de cualquier `.html` del sitio (fuera de scripts/, docs/, pruebas/, fuentes) que no tenga `og:image`. Necesita `git config core.hooksPath .githooks`, que se hace una vez por PC.
- **Generador:** `node scripts/og/tarjeta.mjs --nombre og-<pagina> --chip "…" [--vivo] --titulo "…" --oro "…" --bajada "…" --pie "…" --ruta <pagina>`.
  - Opciones: `--fondo <imagen>`, `--foto <render o URL>` (jugador a la derecha en lugar del escudo), `--sin-escudo --sin-ruta` (lo que no es del club, p. ej. Tacet Sin, que va en inglés).
  - Primero revisar `pruebas/og-<pagina>.jpg` y después el mismo comando con `--subir` (va a R2 `logos/og/`).
  - Desde otro script: `import { abrir, tarjeta, metas } from './og/tarjeta.mjs'`.
- **En la página:** `og:image` (Worker `/media/logos/og/og-<pagina>.jpg`), `og:image:width` 1200, `og:image:height` 630 y `twitter:card` summary_large_image, además de og:title, og:description y og:url. `metas(url)` devuelve las 4 líneas.
- **Páginas generadas por scripts:** el script escribe la tarjeta. Las de descarga de fotos (`plantilla/<gt>/FotoVPN|FotoVPUG`) usan `node scripts/links-fotos.mjs --tarjetas`, que hace una tarjeta con la foto de cada jugador (`logos/og/fotos/<gt>-<link>-<v>.jpg`), incluidas las de los ex jugadores.
- **Caché:** /media se cachea un año, así que si una tarjeta cambia va con nombre nuevo (`-v2`). WhatsApp también guarda su propia copia: para refrescarla, compartir el link con `?v=2`.
- **Fotos grupales de fondo:** solo si muestran al plantel actual (las de la T4 ya no, por el éxodo de la T5).
- **Estado al 2026-12-10:** todas las páginas tienen tarjeta. Las que se agregaron ese día: estacion, pizarra, aprobar, music y las 42 de fotos de jugadores.
