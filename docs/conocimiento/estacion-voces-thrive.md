---
name: estacion-voces-thrive
description: Las voces de Thrive (cover de ACE-Step) las hace la notebook de Juan (PCJUAN, RTX 5070) desde su clon del repo; trabajos y covers viajan por R2, sin Z:. Instalación y funcionamiento
metadata:
  type: project
---
# Estación de voces de Thrive (desde 2026-12-31)

Juan: "¿tenemos forma de correrlo en otra PC con mejor placa?". La GTX 1070 de drygan tarda entre 20 y 40 minutos por cover y a veces falla. La notebook de Juan (**PCJUAN**, RTX 5070 Laptop de 8 GB) hace el mismo cover en minutos.

**Sin Z:** (Juan: "usá el repo, el drive Z se rompe"). PCJUAN trabaja desde **su propio clon del repo de GitHub**, y los trabajos viajan por **R2** en `_fuentes/thrive-voces/<slug>/`. Esa ruta es privada: el Worker no expone `_fuentes/`.

## Cómo se reparte
1. **drygan**, a las 2:00 (`thrive.mjs`, tarea `TopSecretFC-Thrive`), hace el concepto, el beat por código y la letra.
   - Al llegar a las voces sube `instrumental.mp3` y `trabajo.json` (la config de ACE sin rutas locales) a R2, deja `voces-afuera.json` en la carpeta del tema y termina.
   - Esto pasa mientras `scripts/beats/estacion.json` diga `"voces": "estacion"`. Con `"local"` vuelve a usar la 1070.
2. **PCJUAN** corre `node scripts/beats/estacion-voces.mjs` desde su clon.
   - Lista R2, baja cada trabajo que no tiene `listo.json`, hace el cover con su ACE-Step local y sube `cover.mp3` + `listo.json`.
   - Procesa todo lo pendiente y se cierra: no queda nada prendido.
3. **drygan** lo retoma solo.
   - `watch-regen.ps1` (paso V) corre cada 5 minutos, solo si hay algún `voces-afuera.json`, y lanza `thrive.mjs --terminar`.
   - `--terminar` mira R2. Si el cover ya está, lo baja a `<slug>/cover/cover-estacion.mp3`, sube el tema, hace la letra final con Whisper, lo manda a aprobar.html y commitea.
   - Al final borra el trabajo de R2 y el `voces-afuera.json`.

Si la notebook no corre la estación, los temas quedan esperando voces; no se pierde nada.

## Instalación en PCJUAN (una vez)
1. Tener **git**, **Node** y **uv**. Si falta alguno: `winget install Git.Git`, `winget install OpenJS.NodeJS.LTS` o `winget install astral-sh.uv`.
2. Clonar el repo en disco local y preparar Node:
   ```
   git clone https://github.com/enohcaid/top-secret.git "%USERPROFILE%\top-secret"
   cd /d "%USERPROFILE%\top-secret"
   npm install
   copy .env.example .env
   ```
   En `.env` alcanzan `CF_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` y `R2_BUCKET`, con los mismos valores que el `.env` de drygan. **El `.env` nunca se commitea** (el repo es público; ya está en `.gitignore`).
   Para comprobar R2: `node -e "import('./scripts/lib/r2.mjs').then(async r=>console.log(await r.list('_fuentes/thrive-voces/')))"`. Tiene que listar los trabajos, o `[]` si no hay ninguno.
3. Bajar ACE-Step en disco local (su entorno de Python es por máquina):
   ```
   git clone https://github.com/ace-step/ACE-Step-1.5 "%LOCALAPPDATA%\TacetSin\ACE-Step-1.5"
   cd /d "%LOCALAPPDATA%\TacetSin\ACE-Step-1.5"
   git checkout ca1e85f
   uv sync
   ```
   - Es la misma versión que en drygan (`ca1e85f`).
   - `uv sync` instala PyTorch 2.7 con CUDA 12.8, que soporta la RTX 5070 (Blackwell).
   - Para comprobar que ve la placa: `uv run python -c "import torch; print(torch.cuda.is_available(), torch.cuda.get_device_name(0))"`. Tiene que decir `True` y la RTX 5070.
4. Los modelos (unos 10 GB) los baja ACE solo, de Hugging Face, en la primera corrida (`ensure_main_model` en `cli.py`). No se copia nada desde drygan.
5. Primera corrida, desde el clon: `git pull` y después `node scripts\beats\estacion-voces.mjs`.
6. Acceso directo en el escritorio, **"Thrive — voces"**: `cmd /k "cd /d %USERPROFILE%\top-secret && git pull -q && node scripts\beats\estacion-voces.mjs"`. Abre una ventana que actualiza el repo, corre la estación y queda abierta al final para ver el resultado.

## Detalles
- ACE trabaja en `%TEMP%\thrive-voces\<slug>`, que se borra al subir el cover.
- Usa `ACESTEP_GENERATION_TIMEOUT=3600`: por defecto ACE corta a los 600 s.
- Si el cover falla dos veces, el tema queda pendiente para la próxima corrida.
- Otra carpeta de ACE: `--ace <carpeta>` o la variable `ACE_DIR`.
- Para hacer las voces en drygan otra vez, poner `"voces": "local"` en `scripts/beats/estacion.json`.

## Temas enteros hechos en PCJUAN (desde 2027-01-01)
Opus, desde la notebook, también hace temas completos con ACE (text2music) y los manda a aprobar. Reglas:

**La notebook:**
- Sube el audio a `musica/thrive/<slug>.mp3` (con `?v=` en la ruta que guarda) y la ficha a `_fuentes/temas-pcjuan/<slug>/tema.json`.
  - La ficha lleva los mismos campos que un tema de `thrive.json`: slug, titulo, concepto, rasgo, voz, captionVoces, beat, bpm, tonalidad, duracion, genero, instrumental "ace", letra, version y audio.
  - Además lleva `conceptoEn`, el concepto en inglés que muestra /music.
- Crea el lote con `agregarLote` (o el `--demo`).
- **Nunca** edita, commitea ni pushea `thrive.json`, `conceptos-en.json` ni el catálogo. Los commitea drygan todas las noches y al aprobar, y dos PCs editándolos se pisan.

**drygan (`musica-aprobacion.mjs`, cada minuto):**
- Si hay un lote de música cuyo tema no está en su `thrive.json`, baja el `tema.json`, lo agrega con `origen: "pcjuan"` y commitea. Así la aprobación lo encuentra y lo publica.
- Si una parte sale "a mejorar", no lanza `thrive.mjs --revisar`, que es para beats por código. Deja el pedido en `_fuentes/temas-pcjuan/<slug>/revision.json` para que la notebook lo rehaga y suba la versión siguiente con el mismo slug.
