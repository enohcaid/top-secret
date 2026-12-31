---
name: reference_pulso_drop_the_shorts
description: Cortes al pulso y frenazo en el drop con los temas de The Shorts (dropDelTema da null); y renders Gesto4 con el look viejo
type: reference
---

Aprendido produciendo "Pausá el video" (2026-12-31, `scripts/social/piezas/2026-12-31-pausa-tu-2027.mjs`):

- **`dropDelTema()` devuelve null para The Shorts** (solo lee `scripts/beats/temas-diarios.json`). Lo que funcionó:
  `pulso(mp3, 15).beat` de `lib/espectro.mjs` como base y afinarlo ±0,02 s contra los golpes previos al drop. Buscar en todo el rango (0,35–0,86 s) se engancha a 2/3 del pulso real.
- **Drop** = mayor cociente energía 2 s después / 2 s antes; el golpe exacto es el arranque del salto, no el pico.
- **Calibración:** el tema decodificado con `-ss` (como hace `video()` con `musicaDesde`) no cae donde dice el decodificado entero (hasta ~0,1 s). Medir el golpe en el audio decodificado con el mismo `-ss` y corregir `musicaDesde` (`golpeDesde()` en esa pieza). Verificar siempre en el mp4 final.
- **Pausar como prueba:** con `fps: 60, desenfoque: true` una carta de 0,167 s son ~5 cuadros de 30 fps; con la transición solo en los primeros 2 cuadros de 60, 3–4 quedan limpios. Revisar tirando cuadros consecutivos del mp4 (ffmpeg `tile`), no con capturas de `mostrar`.
- **Gesto4 con el look viejo:** `Renders/rivarola90/Gesto4.png` y `Renders/Cabers14/Gesto4.png` son del 2026-10-05 (cara anterior); su Frente4/Pose4/Unica4 son del 2026-12-09. El de `RS32-DaniStone` tiene el pelo de otro color. Los videos de plantel que usan Gesto4 los muestran con la cara vieja hasta regenerarlos. `Starkhei` no tiene Gesto4.
