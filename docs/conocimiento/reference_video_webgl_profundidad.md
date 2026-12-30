---
name: reference_video_webgl_profundidad
description: Video de cierre de año 2026 — fotos del club movidas en 3D con mapas de profundidad, transiciones por shader y mosaico al pulso, cuadro por cuadro sin GPU
---

Cierre de 2026 (47 s, 1080x1920, 30 fps, sin voz, "Coming Back"). Sirve de base para otra pieza con ese acabado.

- **Pasos** (de a uno, son pesados): `fin-de-anio-imagen.mjs` (imagen principal, ChatGPT) → `fin-de-anio-prep.mjs` (fotos y profundidad) → `fin-de-anio.mjs --cuadros` (revisar) → `--parte a b` por tramos → `--unir` → `--lote` (queda pendiente en aprobar).
- **Motor**: `plantillas/fin-de-anio.html`, three.js 0.170 con SwiftShader. Las escenas reciben tiempo local; el mosaico necesita el global.
- **Profundidad**: `lib/profundidad.py` con Depth Anything V2 small; el modelo va en `fuentes/ia/modelos/depth-anything-v2-small.onnx` (99 MB, fuera de git).
- **Peso**: el grano lleva el archivo a 188 MB; `--unir` recomprime con tope de 12 Mb/s (72 MB).
- **Cifras usadas**: 219 partidos oficiales, 96 victorias, 362 goles, del 2/3 al 8/12/2026, desde `seed_matches.js` y sin amistosos. El ascenso a Primera es de mayo de 2025: no entra en 2026.
- Los textos van dibujados después del brillo; antes del brillo el dorado se pierde.
