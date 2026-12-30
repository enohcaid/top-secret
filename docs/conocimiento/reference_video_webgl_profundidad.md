---
name: reference_video_webgl_profundidad
description: Video de cierre de año 2026 (versión solo gráfica) — imágenes nuevas animadas en Canva o movidas en 3D por profundidad, transiciones por shader, cuadro por cuadro sin GPU
---

Cierre de 2026 (33 s, 1080x1920, 30 fps, sin voz, "Coming Back"). Sirve de base para otra pieza con ese acabado.

- **Lo que Juan rechazó de la primera versión**: placas de texto y cifras, fotos ya usadas y demasiado Juan_Martinez4. Quiere que la imagen transmita sola; el único texto es "2027" / "FELIZ 2027" dentro de la imagen.
- **Idea**: una pelota encendida nace como brasa, pasa por el plantel, sube al cielo, estalla en 2027 con el golpe del tema (22,84 s) y termina siendo el 0.
- **Pasos** (de a uno, son pesados): `fin-de-anio-imagen.mjs [id]` (ChatGPT, o `--gemini id` con `GEMINI_WEB_OK=1`) → revisar cada imagen → animar en Canva (H3 Max, 5 s) y guardar en `clips/<id>.mp4` → `fin-de-anio-prep.mjs` → `fin-de-anio.mjs --cuadros` → `--parte a b` → `--unir` → `--lote` (queda pendiente en aprobar).
- **Motor**: `plantillas/fin-de-anio.html`, three.js 0.170 con SwiftShader. Si existe `fr2/<id>` usa el clip (cuadros nativos de 24 fps, a 1,25x); si no, la foto con su mapa de profundidad. `dentro()` evita que la cámara se salga de la imagen y estire los bordes.
- **Profundidad**: `lib/profundidad.py` con Depth Anything V2 small; el modelo va en `fuentes/ia/modelos/depth-anything-v2-small.onnx` (99 MB, fuera de git).
- **Canva**: tras cada generación pausa unos 6-7 min; mientras tanto `generate-image` devuelve un error de "jobId", no es un fallo del pedido.
- **Gemini web**: anda mejor en modo `/image`, con pedidos cortos y pocos adjuntos. Sirve muy bien para corregir una imagen existente (sacar jugadores de más, cambiar la pelota).
- **Contar siempre a las personas**: los generadores agregan gente. En los planos grupales contar y borrar los que sobran.
- **Peso**: el grano infla el archivo; `--unir` recomprime con tope de 12 Mb/s.
- **El cierre también va animado**: Juan lo sintió estático cuando los últimos planos eran fotos con cámara después de tantos clips. Clips de hasta 15 s. Las barridas y los cuerpos que se cruzan se deforman y Juan lo rechazó, igual que a los jugadores arrodillados: el plano final volvió a ser la imagen original con cámara, latido de luz y papelitos. Con la cámara muy cerca, profundidad baja (d0 .16): con .55 se estiraban las caras.
- **Nadie de espaldas en los clips**: el modelo inventa un apellido en la camiseta. Pedir que todos miren a cámara y que nadie tape el cartel.
- **Portada**: es la foto final sin animar; `--unir` no pisa `portada.jpg` si ya existe.
