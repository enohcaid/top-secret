---
name: project_estacion_transmision
description: Estación de transmisión instalable (2026-12-10) — la PC de otro jugador hace los vivos sola en horario de partido; drygan queda de respaldo
metadata:
  type: project
---

Juan (2026-12-10): que una PC con mejor hardware y conexión que drygan haga las retransmisiones, con solo instalar algo, y que se activen solas en los horarios de partido. Prefirió esto a un servidor en la nube.

## Para el jugador
- Página: https://topsecret.ar/estacion.html (noindex). Botón → `estacion/instalar.cmd`, que baja y corre `estacion/instalar.ps1`.
- El instalador **no pide administrador** y deja todo en `%LOCALAPPDATA%\TSFC-Estacion`.
  - Programas portátiles con versión fija, bajados de R2 `estacion/bin/`: Node 24.14.1, OBS 32.2.2, MediaMTX 1.21.2 y streamlink 8.6.3-1. yt-dlp sale de GitHub.
  - `app\` es el repo. Las dependencias van en `deps\`, enlazadas como `app\node_modules`.
  - Detecta la placa probando ffmpeg en este orden: nvenc → amf → qsv → x264.
  - Mide la subida y calcula los kbps por red así: 60 % de la subida, dividido por 3, menos 160, con un mínimo de 1000 y un máximo de 3500.
  - Configura un **OBS propio** (portátil, websocket 4466). No toca el OBS del jugador.
  - Crea la tarea "TSFC Estacion": al iniciar sesión y todos los días a las 18:00.
- Pide un **código de operador**: `node scripts/estacion/codigo.mjs` (`--nuevo` lo cambia). Queda en KV `estacion_codigo` y en `ESTACION_CODIGO` del .env de drygan.
- Probar sin salir al aire: `probar.cmd` (10 min, salida local; se ve abriendo el OBS desde la bandeja).

## Cómo corre
- Cada arranque: `estacion.cmd` → `actualizar.ps1` (zip de main por codeload, **sin la API de GitHub**, que limita por IP) → `scripts/estacion/estacion.mjs`.
- `estacion.mjs` baja los clips del palco que falten. Salen de `scripts/estacion/recursos.json`; el índice se regenera con `node scripts/estacion/recursos.mjs` cuando cambia el plantel, y después hay que hacer commit.
- **Ventana de la noche:** del primer partido − 20 min al último + 2 h 30 (como mucho hasta las 03:00). Sin fixture cargado, lunes a jueves 22:30–00:30.
- Llegada la hora, pide las claves a `/estacion/claves` (solo en memoria) y lanza `retransmitir.mjs` con `TSFC_ESTACION=1`. En ese modo:
  - lienzo 1920×1080, sin vertical ni Instagram;
  - sin historia, Discord, títulos ni carga de EA;
  - vigía con `--sin-grabar`;
  - solo cierra el OBS de su carpeta (por la ruta del proceso) y no cierra Ollama.

## Coordinación con drygan (nunca los dos a las mismas claves)
- **Latidos** a `/estacion/latido` (KV `estacion_latido_<quien>`, cada 90 s):
  - la estación manda 'esperando' toda la ventana y 'al-aire' mientras transmite;
  - drygan manda 'al-aire' mientras transmite y 'libre' al terminar.
- El estado se consulta en `GET /estacion/estado`.
- **Antes de cada sesión:**
  - Si la estación latió hace menos de 4 min, drygan le cede la cadena y hace solo los extras: historia EN VIVO, aviso de Discord, vigía para los reportes y la carga de EA al final.
  - Si topsecretfc ya está en vivo, nadie arranca: la que está al aire la conserva.
  - Si la estación deja de latir, drygan vuelve a tomar la cadena sola.
- Las noches que transmite la estación **no hay vivo de Instagram** (necesita la sesión de @fctopsecret en el Chrome de drygan).

## Instalador con ventana (2026-12-10, pedido de Juan: "interfaz gráfica, extremadamente user friendly")
- `estacion/instalar.ps1` tiene dos modos. Sin `-Motor` abre una ventana WinForms con los colores del club, que pasa por 4 pantallas: código → avance → listo / error. Esa ventana corre el mismo archivo oculto con `-Motor -Progreso <archivo>`; el motor escribe `TOTAL|PASO|INFO|AVISO|ERROR|DETALLE|LISTO` en ese archivo y la ventana lo lee cada 300 ms.
- El código se acepta como venga: minúsculas, con espacios o sin guiones. Se toma del portapapeles o del `.env` si ya está instalada. Los errores salen en palabras simples, con los botones Reintentar y "Copiar detalle" (copia el detalle técnico para mandárselo a Juan).
- Si ya está instalada, la ventana muestra Actualizar y Desinstalar (`-Motor -Desinstalar`). Desinstalar cierra los procesos, quita la tarea y el acceso directo, y solo borra la carpeta si de verdad es una estación.
- `instalar.cmd` baja el `.ps1` y abre la ventana oculta: la consola solo se ve un instante.
- Pruebas: `-AutoAvanzar -Captura <carpeta>`. Siempre con `-Destino` de prueba, `-SinTarea` y un `-NombreTarea` de prueba.
- Gotchas:
  - En PowerShell, `[Math]::Min(1, 0.25)` da 0 (elige la versión entera): hay que forzar `[double]`.
  - Si `powershell -WindowStyle Hidden` abre la ventana, Windows le pasa el "oculto" y la ventana nunca se ve (el proceso queda vivo e invisible). Por eso `instalar.cmd` abre PowerShell normal y el script oculta su propia consola (GetConsoleWindow + ShowWindow 0).
  - El primer arranque de OBS hace saltar el aviso del firewall, porque el websocket escucha en todas las interfaces. Cancelar no afecta la estación (usa 127.0.0.1); la ventana lo avisa en ese paso. MediaMTX ya escucha solo en 127.0.0.1.

## Claves y avisos
- **Claves en el Worker:** cargadas el 2026-12-10 con autorización de Juan (`node scripts/estacion/secretos-worker.mjs`, copia TWITCH/KICK/YT de .env a secretos del Worker). Volver a correrlo si cambia alguna clave. `TWITCH_RTMP_URL` no está en .env: se usa la de Twitch por defecto. Si el código se filtra: `node scripts/estacion/codigo.mjs --nuevo`.
- **SmartScreen:** el instalador no está firmado; el jugador tiene que tocar "Más información → Ejecutar de todas formas".

## Probado (2026-12-10, en drygan, carpeta de prueba)
- La instalación completa anduvo.
- `estacion.cmd --prueba --minutos 5 --fuente xqc`:
  - bajó 126 clips y levantó el OBS portátil con NVENC;
  - el overlay salió con la placa y el palco;
  - 0 % de frames perdidos;
  - cerró todo sin dejar procesos colgados.
- `retransmitir.mjs --prueba` de drygan sigue igual después de los cambios.
- Segunda instalación desde el instalador publicado en una carpeta con espacio en el nombre: anduvo, y la prueba de arranque de OBS también.
  - El actualizador anduvo: primero "código actualizado", después "sin cambios", y `node_modules` sigue andando.
  - Prueba forzando el codificador sin placa (x264): 0 % de frames perdidos.
- **Sin probar:** AMF/QSV (drygan es NVIDIA) y la creación de la tarea programada (bloqueada por permisos en drygan; en drygan no tiene que quedar ninguna tarea "TSFC Estacion").
- Gotchas:
  - OBS en zip necesita el runtime VC++ 2015-2022; el instalador lo detecta y lo instala, y eso pide un permiso de Windows.
  - El antivirus traba renombres de lo recién descomprimido, así que Extraer reintenta y, si sigue trabado, copia.
  - `taskkill /T` no cerró el OBS: se cierra con `Stop-Process`, buscando por la ruta.
