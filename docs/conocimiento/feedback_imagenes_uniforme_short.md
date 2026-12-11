---
name: feedback_imagenes_uniforme_short
description: Imágenes generadas de jugadores — manos nunca en los bolsillos del short (no tiene) y el número del short siempre en la pierna izquierda, igual en todos
metadata:
  type: feedback
---

Juan, 2026-12-08 (fotos de la propuesta Banfield). Al generar imágenes de jugadores con uniforme:

1. **Los shorts de fútbol no tienen bolsillos.** Nadie con las manos en los bolsillos ni metidas en el short. Decirlo explícito en el prompt.
2. **El número del short va en la pierna IZQUIERDA del jugador**, que de frente queda a la derecha de la imagen. Va en esa pierna y en el mismo orden en todos los jugadores, sin repetirse en la otra pierna. En la otra pierna van el escudo y la marca, según el kit. Al revisar la imagen, controlar pierna por pierna; ChatGPT tiende a poner el número en cualquier pierna.
3. Si el short y las medias se ven, llevan lo que trae el kit real: número, marca, escudo e inscripción de las medias (las de Banfield dicen "CAB"). Hay que pedirlo y controlarlo: sin pedirlo, salían lisos.
4. **Jugadores que aparecen juntos, mismo uniforme** (2026-12-10, portada Banfield): mismo largo de manga, mismo corte de short, mismos detalles (guantes sí o no, número con o sin borde). Juan notó que los dos de la portada tenían shorts distintos. Pedirlo explícito.
5. **Banfield: la camiseta verde oscura lleva el escudo "una tinta, calada"** (blanco, `escudo-oficial-blanco`), en el pecho y en el short, como en el juego. La blanca lleva el escudo a color. En la portada va uno con cada camiseta (Juan_Martinez4 de blanco, Guiidow de verde). ChatGPT dibuja bien la forma y los bastones pero **invierte el círculo central** (aro blanco con el espía blanco sobre la tela, en vez de disco blanco con el espía calado). Se corrige pegando el disco del escudo real con `propuestas/banfield/escudo-fiel.mjs` (local): posición medida a mano sobre grilla, porque la detección automática agarra vivos y manos. Revisar cada escudo ampliado antes de subir.

**Why:** son errores que un futbolero ve en el acto y le quitan credibilidad a la pieza.
**How to apply:** en cualquier prompt de imagen con jugadores de cuerpo entero (fotos grupales, noticias diarias, propuestas) y en la revisión antes de usar la imagen. El script de referencia es `propuestas/banfield/fotos-chatgpt.mjs` (local, no está en el repo).
