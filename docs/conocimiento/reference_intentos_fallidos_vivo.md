---
name: reference_intentos_fallidos_vivo
description: Cómo encontrar remates errados en los vivos (el vigía solo guarda goles) y tiempos verificados de jugadas ya usadas
metadata:
  type: reference
---

El vigía (`fuentes/goles/vvivo-*/datos.json`) solo marca goles. Buscar intentos fallidos es manual y caro (2026-12-07, piezas "Adiviná cómo termina" y "Las que intentás siempre y nunca salen").

**Lo que NO sirve para encontrarlos**
- Feedback del HUD de RS32-DaniStone: solo da textos positivos (BUEN PASE, GRAN INTERCEPCIÓN, Ventaja…), nunca tiros.
- Primeros planos dentro del partido: son goles (también rivales) y faltas.
- Subidas de la tribuna en el audio: aparecen en la atajada, pero también en cualquier ataque (100+ picos por noche). El vivo del 22/10 no tiene audio.

**Lo que sirve**
- Anclas de `quieto2.mjs` (pausa con el arco a la vista = saque de arco / arquero con la pelota): la jugada está 1-4 s antes de la disolvencia.
- Revisar con recorte chico sobre el arco (≈500x290 px del 1280x720, pasos de 0,1-0,2 s). Con el cuadro entero no se ve la pelota.
- Herramientas en `fuentes/redes/viral/mar-adivina/herramientas/` (hoja, zoom, quieto2) y `fuentes/redes/viral/vie-nunca-sale/` (tira, uhh, feedback, primeros).

**Verificados** (segundo de `source.mp4`): ver `fuentes/redes/viral/vie-nunca-sale/hallazgos.md`. 22/10: nikileo527 2909,6 (la tapa el arquero), NicoBJ_96 2998,7 (afuera), Lautavester7 2064,5 (de afuera, junto al palo). 16/11: NicoBJ_96 600,75 (ataja).

**Jugadas defensivas (2026-12-08, "¿Qué harías vos? versión defensa")**: buscarlas por los goles EN CONTRA. `node scripts/probar-marcador.mjs fuentes/goles/vvivo-<noche>/source.mp4 --salida <carpeta>` (≈15 min por noche, en segundo plano) marca la fila que cambió; el recorte dice en qué fila está TOP. La pelota entra 1-4 s antes del cambio; hoja de 15 s antes a 0,8 s y después recorte chico. El feedback "BUENA ENTRADA" del HUD solo dio quites en campo rival. Usadas: 08/12 1385,3 (contragolpe Ysh Fc), 2270,55 (penal de Elianja20 ante Instituto Cantera); 03/12 1110,5 (escapada de YSH FC). No apareció ningún córner en contra legible.

**La tijera de Lautavester7 (22/10, 3-3 a SF Drysdale)**: remate a los **2124,65**, la red se infla a los **2125,05**. Las piezas anteriores usaban 2127,0/2127,5 como "antes del remate"/"entra": ahí la pelota ya está quieta adentro. Usar estos tiempos.
