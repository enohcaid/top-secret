---
name: feedback_edits_sin_juego
description: Edits de jugadores — usar sus jugadas reales de los vivos pero transformadas para que no parezcan del juego (cuadros clave ChatGPT + Canva); comparación con video a video (Runway pago, Wan VACE en Colab)
metadata:
  type: feedback
---

Juan, 2026-12-08 (edit de Guiidow): "no quiero que parezca un juego en ningún momento". **No significa sacar las jugadas reales**: significa usar las jugadas reales del vivo, editadas para que no se note que son del juego. (La primera lectura, reemplazarlas por jugadas inventadas, fue un error.)

**Cómo se hace (lo que funcionó):** `fuentes/redes/edit-guiidow/claves.mjs` (local).
1. De cada jugada real, 2 o 3 cuadros clave con el encuadre acercado a la acción.
2. ChatGPT rehace cada cuadro como fotograma de transmisión de TV real con la MISMA composición (posiciones, líneas, arco), sin triángulos ni nombres. Sale muy creíble. Revisar que no invente arcos o jugadores (pasó: hubo que aclarar "el arco no se ve").
3. Canva anima cada imagen; **solo el primer ~1,5 s es fiel** a la jugada (después mueve la cámara e inventa). En el edit se usan esos tramos encadenados con cortes rápidos.

**Alternativas probadas:**
- **Runway** (Aleph 2.0 / FLUX Video Edit, video a video exacto): el plan gratis no genera video; Standard US$15/mes alcanza ~22 s de Aleph por mes.
- **Wan2.1 VACE 1.3B en Colab gratis** (T4; cuaderno en `fuentes/redes/edit-guiidow/comparacion/`): respeta el movimiento real cuadro por cuadro pero sale a 480p, borroso y saturado, y conserva los triangulitos del juego. En T4 hay que usar float16 (bf16 emulado pide 15 GB), `vae.enable_tiling()`, `enable_model_cpu_offload()` y `expandable_segments`; tarda ~25 min por clip de 2,6 s. La GTX 1070 local no alcanza.

- **Nada repetido** (Juan, 2026-12-08): ningún cuadro puede aparecer dos veces en el edit. Cada tramo de cada clip se usa una sola vez (sin solaparse), todo a velocidad >= 1 (la cámara lenta duplica cuadros) y sin congelar el final del clip. `montar.mjs` lo chequea antes de renderizar.
**Why:** el edit tiene que mostrar al jugador como futbolista real, con sus jugadas de verdad.
**How to apply:** en edits de jugadores, jugadas reales transformadas con el método de cuadros clave; nunca un plano crudo del juego. Reglas del uniforme en las imágenes: [[feedback_imagenes_uniforme_short]].
