---
name: feedback_edits_sin_juego
description: Edits de jugadores (formato edit de fútbol) — que no parezca un juego en ningún momento; jugadas recreadas fotorrealistas, nunca planos del juego
metadata:
  type: feedback
---

Juan, 2026-12-08 (edit de Guiidow): "no quiero que parezca un juego en ningún momento". La primera versión mezclaba las jugadas reales del vivo (ampliadas y con calidad mejorada) con recreaciones fotorrealistas; se sacaron todos los planos del juego.

**Why:** el formato edit busca que el jugador se vea como un futbolista de verdad; un plano del juego, aunque sea corto, rompe esa ilusión.
**How to apply:** en edits y piezas de ese estilo, ningún cuadro de EA FC (ni cámara de transmisión, ni HUD, ni name tags). Las jugadas reales se usan solo como referencia: se recrean con ChatGPT (imagen) + Canva (imagen a video). Pipeline de referencia: `fuentes/redes/edit-guiidow/` (generar.mjs + montar.mjs, local) y el lote en `scripts/social/piezas/2026-12-08-edit-guiidow.mjs`. Reglas del uniforme en las imágenes: [[feedback_imagenes_uniforme_short]].
