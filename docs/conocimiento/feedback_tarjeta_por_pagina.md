---
name: feedback_tarjeta_por_pagina
description: Juan 2026-12-10 — toda página nueva del sitio sale con su tarjeta para compartir (og:image 1200x630); nunca el ícono genérico de WhatsApp
type: feedback
---

Toda página que se arme en topsecret.ar tiene que salir con **su propia tarjeta para compartir** (og:image). Sin ella, WhatsApp muestra el ícono chico del sitio, y a Juan eso le parece horrible.

**Why:** los links se comparten por WhatsApp con el plantel y con hinchas, y la tarjeta es lo primero que se ve. Juan lo pidió el 2026-12-10, cuando mandó el link de estacion.html y salió sin tarjeta: "cada vez que armes una página tiene q tener su tarjeta".

**How to apply:**
- Generador: `node scripts/og/tarjeta.mjs --nombre og-<pagina> --chip "…" [--vivo] --titulo "…" --oro "…" --bajada "…" --pie "…" --ruta <pagina> [--fondo <imagen>]`.
  - Estética expediente digital: escudo dorado con anillos de señal, `TSFC://<ruta>` y esquinas de visor.
  - Primero revisar `pruebas/og-<pagina>.jpg` y después correr lo mismo con `--subir` (va a R2 `logos/og/`).
- En la página: `og:image` (URL del Worker `/media/logos/og/og-<pagina>.jpg`), `og:image:width` 1200, `og:image:height` 630 y `twitter:card` summary_large_image, además de og:title, og:description y og:url.
- /media se cachea un año: si la tarjeta cambia, va con nombre nuevo (`-v2`). WhatsApp también guarda su propia copia.
- Fotos grupales de fondo: solo si muestran al plantel actual (las de la T4 ya no, por el éxodo de la T5).
- Páginas sin tarjeta al 2026-12-10: aprobar.html (interna), pizarra.html y music.html (no se publica, ver [[feedback_no_publicar_music]]).
