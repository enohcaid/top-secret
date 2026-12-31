---
name: estacion-voces-thrive
description: Las voces de Thrive (cover de ACE-Step) las hace la notebook de Juan (PCJUAN, RTX 5070) leyendo los trabajos por Z:; instalación y funcionamiento
metadata:
  type: project
---
# Estación de voces de Thrive (desde 2026-12-31)

Juan: "¿tenemos forma de correrlo en otra PC con mejor placa?". La GTX 1070 de drygan tarda entre 20 y 40 minutos por cover y a veces falla. La notebook de Juan (**PCJUAN**, RTX 5070 Laptop de 8 GB) hace el mismo cover en minutos.

## Cómo se reparte
1. **drygan**, a las 2:00 (`thrive.mjs`, tarea `TopSecretFC-Thrive`), hace el concepto, el beat por código y la letra. Al llegar a las voces deja `fuentes/beats/thrive/<slug>/voces-pendiente.json` y termina. Esto vale mientras `scripts/beats/estacion.json` diga `"voces": "estacion"`; con `"local"` vuelve a usar la 1070.
2. **PCJUAN** corre `scripts/beats/estacion-voces.mjs` desde `Z:\proyectos\top-secret`, que es la misma carpeta de drygan vista por la red. Hace cada cover pendiente con su ACE-Step local y deja el mp3 en `<slug>/cover/` junto con `voces-lista.json`. Procesa todo lo pendiente y se cierra: no queda nada prendido.
3. **drygan** lo nota en el minuto: `watch-regen.ps1` (paso V) ve el `voces-lista.json` y lanza `thrive.mjs --terminar`. Ese paso sube el tema, hace la letra final con Whisper, lo manda a aprobar.html y commitea. Al final escribe `voces-terminado.json`, para que no se relance.

No hay claves ni internet entre las PCs: todo pasa por la carpeta compartida. Si la notebook no corre la estación, los temas quedan esperando voces; no se pierde nada.

## Instalación en PCJUAN (una vez)
1. Comprobar que `Z:\proyectos\top-secret\scripts\beats\estacion-voces.mjs` existe. Si no, la unidad Z: (recurso `D_Remoto` de drygan) no está conectada.
2. Tener **git**, **Node** y **uv**. Si falta, `winget install Git.Git`, `winget install OpenJS.NodeJS.LTS` o `winget install astral-sh.uv`.
3. Bajar ACE-Step en disco local, **no** en Z: (su entorno de Python es por máquina):
   ```
   git clone https://github.com/ace-step/ACE-Step-1.5 "%LOCALAPPDATA%\TacetSin\ACE-Step-1.5"
   cd /d "%LOCALAPPDATA%\TacetSin\ACE-Step-1.5"
   git checkout ca1e85f
   uv sync
   ```
   Se usa la misma versión que en drygan (`ca1e85f`). El `uv sync` instala PyTorch 2.7 con CUDA 12.8, que soporta la RTX 5070 (Blackwell). Para comprobar que ve la placa: `uv run python -c "import torch; print(torch.cuda.is_available(), torch.cuda.get_device_name(0))"`. Tiene que decir `True` y la RTX 5070.
4. Copiar los modelos desde drygan (unos 11 GB, más rápido por la red que bajarlos de nuevo). Solo los que se usan:
   ```
   robocopy "Z:\proyectos\top-secret\fuentes\beats\ACE-Step-1.5\checkpoints" "%LOCALAPPDATA%\TacetSin\ACE-Step-1.5\checkpoints" /E /XD acestep-5Hz-lm-1.7B
   ```
5. Primera corrida (procesa lo pendiente): `node Z:\proyectos\top-secret\scripts\beats\estacion-voces.mjs`.
6. Acceso directo en el escritorio, **"Thrive — voces"**: abre una ventana que corre la estación y queda abierta al final para ver el resultado (`cmd /k node Z:\proyectos\top-secret\scripts\beats\estacion-voces.mjs`). Opcional: una tarea al iniciar sesión que haga lo mismo minimizada (corre y se cierra).

## Detalles
- ACE trabaja en disco local (`%TEMP%\thrive-voces\<slug>`) y al final copia el mp3 a Z:. Leer y escribir el modelo por la red sería lento.
- Usa `ACESTEP_GENERATION_TIMEOUT=3600`: por defecto ACE corta a los 600 s.
- Si el cover falla dos veces, el tema queda pendiente para la próxima corrida.
- Para hacer las voces en drygan otra vez, poner `"voces": "local"` en `scripts/beats/estacion.json`.
