---
name: reference_herramientas_x_2027_01
description: Herramientas que Juan juntó en X (37 posts, 2027-01-02) y sirven para Top Secret — sonidos, clima y suelos web, poses, movimientos, nitidez, video local, animé; en qué PC corre cada una y cuáles se descartaron
metadata:
  type: reference
---
# Herramientas que Juan juntó en X (2027-01-02)

Evaluadas leyendo el post y la ficha del repo. **Ninguna está instalada ni probada**: al usar una, confirmar licencia (también la de los modelos) y anotar el resultado acá. PC: W = web o sin placa, P = PCJUAN ([cola-pcjuan](cola-pcjuan.md)).

## Para usar
| Herramienta | Uso en el club | PC | Licencia |
|---|---|---|---|
| [SFX Kit](https://github.com/wyzowl/sfx-kit): 320 efectos, con `GUIDE.md` y `sounds.json` (punto de sincronía y nivel bajo la voz) | Golpes, transiciones y títulos en videos; botones y festejos de Verano | W | CC0 |
| [AllWeatherJS](https://github.com/maxliebscher/AllWeatherJS) | Cielo, lluvia y tormenta en surf y jetski (Three.js, WebGPU y WebGL 2) | W | MIT |
| [GroundsJS](https://github.com/maxliebscher/GroundsJS) | Arena con huellas en Verano | W | Apache-2.0 |
| [Galería de poses](https://wavespeed.ai/free-tools/ai-pose-gallery): 491 poses, 3 ángulos, líneas y profundidad | Referencia para ChatGPT: una pose única por jugador | W | ver términos |
| [Reference Score](https://github.com/paseriINU/reference-score) | Medir por zonas cuánto se parece una imagen a su modelo (uniforme, escudo). Método: puntuar cada zona, forma y color aparte, y mirar siempre la superposición | W | MIT |
| [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) y [RIFE](https://github.com/hzwer/ECCV2022-RIFE) | Nitidez y fluidez de los clips de Canva (768p) | P | BSD-3 / MIT |
| [FramePack](https://github.com/lllyasviel/FramePack) | Imagen a video sin cupos de Canva. Pide RTX 30/40/50; comparar con Canva antes de adoptarlo | P | Apache-2.0 |
| [See-through](https://github.com/shitagaki-lab/see-through) | Separar un dibujo animé en capas para moverlo sin deformar | P | Apache-2.0 |
| [MMAudio](https://github.com/hkchengrex/MMAudio) | Sonido ambiente para clips mudos | P | código MIT; modelo sin verificar |
| [VoiceStudio](https://github.com/debpalash/VoiceStudio), [OmniVoice](https://github.com/k2-fsa/OmniVoice) | Clonar voces. La voz del club sigue siendo la de siempre | P | AGPL-3.0 / Apache-2.0; modelo sin verificar |

## Avatares 3D (con Blender, en PCJUAN)
- [Ajian Motion](https://github.com/Ajian-Motion/ajian-motion): unos 500 movimientos BVH/JSON, MIT (los modelos de personas incluidos no son comerciales). Hay carreras, frenadas y saltos; no se vieron remates ni atajadas.
- [Neko Animator](https://github.com/neko-legends/neko-animator) (MIT): animar por chat con los pies fijos.
- [Physika](https://github.com/voyager-so/physika): tela, pelo y cuerpos blandos (motor MIT/Apache, complemento de Blender GPL).
- [eye-blink](https://github.com/dark13b/eye-blink) (MIT): parpadeo natural.
- [Genny](https://github.com/xirtus/genny): personas por código. GPL-3.0: puede obligar a abrir lo que lo incluya.
- Criterios: video de 360° después de cada cambio, un defecto por vez, comparar contornos con el original, [malla extra en rodillas y codos](https://bida999.pixnet.net/blog/posts/1023951002).

## Referencia
- Agua: [foam](https://github.com/jeantimex/foam) (MIT, WebGPU) y [agua a media superficie](https://x.com/takuya_sea/status/2138926405471928429).
- Render: PBR para realista, NPR para dibujado, SSS para piel; color lineal + tonemapping, desenfoque radial para velocidad, bloom para neón, MSAA/TAA para bordes.
- [Video hecho con Three.js y Python](https://x.com/Web3Sadiia/status/2138885649336058243): solo la idea.
- Expresiones de cara: [Godot](https://x.com/QUBISTOR/status/2139152769940619360), [persona solo por código](https://x.com/LiuGuang710820/status/2138906254835896392). Ropa simulada: [agente](https://x.com/bachxth/status/2139145244860137520) (en RTX 5090), [motor sin NVIDIA](https://x.com/Tarkin_66/status/2138880902176608452).

## Rendimiento de los juegos (surf, jetski, Verano)
[Diez técnicas de TheMoneyBadger_](https://x.com/TheMoneyBadger_/status/2139265936347824456) para que no se traben en el celular. **Primero medir** (CPU, placa, memoria; antes y después, en un celular modesto), sin empezar por bajar la calidad. Después: reutilizar partículas y objetos en vez de crearlos, no dibujar lo que está fuera de cámara, menos detalle a distancia, agrupar e instanciar lo repetido, comprimir y unir texturas, cargar cada cosa cuando hace falta y dividir el espacio en zonas para las colisiones.

## Descartadas
- **CloakBrowser** (evitar que detecten bots): riesgo de perder cuentas, después del bloqueo de Instagram y el aviso de Google.
- **Kimi K3 en CPU**: 1,56 TB de disco y lentísimo. **Kaiju Chaos** y **ai-portrait-pose-skill**: sin licencia. **NatuPy**: no aplica. **Pack de animales de Patreon**: sin uso hoy.
- **Pixabay** para el club: Juan quiere imágenes propias.
