---
name: feedback_carta_fuente_de_la_cara
description: "Alta de jugador — la cara y los accesorios salen de la CARTA; el avatar de cuerpo entero es la versión informal (anteojos de sol, guantes…)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 1414b95b-1341-4ecc-9dc3-7aa6dc899124
  modified: 2026-12-17T12:36:21.895Z
---

En la captura del perfil que manda Juan, la cara que cuenta es la de la **carta**. El avatar de cuerpo entero (a la izquierda) es la **versión informal** del jugador: a veces lleva anteojos de sol, guantes y detalles así que NO forman parte de su look. Del avatar se usa solo el físico.

**Why:** 2026-12-17, con Nahuel-Perez-1 tomé los anteojos deportivos y los guantes del avatar informal y salieron en todo (renders, dupla, túnel, animé, Verano, gesto del video). Hubo que rehacerlo todo.

**How to apply:** el recorte `<gt> - cara.png` se saca de la carta, nunca del avatar. Un accesorio entra en `lookNote`/`PLAYER_TRAITS` solo si se ve en la carta. Si en la carta no se ven las manos, va sin guantes. Ver [[feedback_alta_jugador_completa]].
