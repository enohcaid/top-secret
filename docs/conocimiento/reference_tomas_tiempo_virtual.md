---
name: tomas-tiempo-virtual
description: Grabar juegos 3D (surf, jetski, Verano) sin GPU y fluidos: swiftshader + reloj virtual, un cuadro por paso
metadata:
  type: reference
---

`scripts/social/piezas/navidad-verano-tomas.mjs` (2026-12-25) graba tomas de juegos pesados en Chromium headless con swiftshader
(nunca la GPU) y **tiempo virtual**: un init script reemplaza `performance.now`, `Date.now` y `requestAnimationFrame`; mientras
carga avanza solo, y para la toma cada `__paso()` adelanta 1/30 s y se captura. Aunque el render tarde 2–6 s por cuadro, la toma
queda a 30 fps exactos.

- Capturar con `Page.captureScreenshot` por CDP: `page.screenshot`, `click` y `addStyleTag` de Playwright esperan un
  requestAnimationFrame propio y se cuelgan. Para 2x: `clip: { …, scale: 2 }` (CDP ignora el deviceScaleFactor).
- Surf `?leger&auto` y jetski `?gl` en 640x360 horizontal (≈6 s y ≈1,6 s por cuadro). Verano en 540x960 con scale 2 (rápido).
- La selección de jugador se saltea con localStorage `ts<juego>.jugador` + sessionStorage `ts<juego>.recien = '1'`.
- Verano en 1080 de ancho CSS toma el diseño de compu (pizarra chica): usar 540x960.
