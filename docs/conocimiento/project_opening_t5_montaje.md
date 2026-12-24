# Opening T5 — montaje final (2026-12-24)

- Armado: `propuestas/opening-t5/montar-opening.mjs` (propuestas/ está en .gitignore). Edición en `montaje/edicion.mjs` (una fila por plano del guion), render cuadro a cuadro en `montaje/opening.html` (canvas + playwright, frames por pipe a ffmpeg).
- `--proxy` = 960x540 para revisar; sin flag = 1920x1080. Caché por sección (`montaje/segs`, hash de html + filas): cambiar un plano re-renderiza solo su sección. `--cuadro=48.1,60` saca cuadros sueltos.
- **Pulso real de Too Far In: 81 BPM (0,7406 s), no 82.** Grilla `B(k) = 12.525 + 0.7406·k`; golpe del estribillo 1 en k=48 (48,07 s). Secciones medidas con whisper: estrofa 2 en 62,9, estribillo 2 en 98,4, puente en 114,7, último estribillo en 137,0, "I always need one more" en 151,8, fin del tema en 181,5.
- Presentaciones: cada plano con `credito` congela el cuadro en el golpe y entra la placa con `nombre`, gamertag y `#num · posn` leídos de `ROSTER_T5`. El script falla si alguien del ROSTER_T5 queda sin presentar (zPibu__ va en el final secreto, después del escudo, en silencio).
- Cortes internos de los clips de Canva/H3 (ya salteados en la edición): g20, g24, g36, g45, g47 y g58 cambian de toma a los ~2,5 s.
- Pieza para aprobar: `scripts/social/piezas/opening-t5.mjs` (YouTube + Facebook, 16:9, sin voz por ser musical).
