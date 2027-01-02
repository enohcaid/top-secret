---
name: cola-pcjuan
description: Cola de trabajos pesados entre drygan y PCJUAN (RTX 5070, 32 GB, Blender) por R2 — cuándo usarla, cómo pedir, cómo hacer un trabajo y qué no va
metadata:
  type: project
---
# Cola de trabajos para PCJUAN (desde 2027-01-02)

Juan: "cuando armes algo que requiera más hardware lo aclares […] que haga que el Claude de la PCJUAN sepa que tiene que hacer algo".

| | drygan | PCJUAN |
|---|---|---|
| Placa | GTX 1070, 8 GB (sin fp16 confiable) | RTX 5070 Laptop, 8 GB |
| Memoria | 16 GB | 32 GB |
| Blender | no | sí |
| Rol | prendida siempre: tareas programadas, redes, WhatsApp | lo pesado de IA y 3D |

Los pedidos viajan por R2 (`_fuentes/cola-pcjuan/`, privado). **Nunca se escriben en git: este repo es público** y la cola sirve también para otros proyectos. Herramienta: `scripts/cola-pcjuan.mjs` (el encabezado tiene todas las órdenes).

## Si estás en drygan (o en otra PC) y algo pide más hardware
Casos: video o imagen con modelos locales, clonar voces, mejorar nitidez o fluidez de clips, todo lo de Blender, o cualquier cosa que en la 1070 tarde más de unos 20 minutos.
1. Escribir el encargo para alguien que no vio la charla: objetivo, para qué pieza es, entradas, herramienta con su repo y versión, pasos, cómo debe quedar la salida (nombre, formato, tamaño), cómo saber si está bien y qué hacer si no alcanza la placa.
2. `node scripts/cola-pcjuan.mjs crear <id> --titulo "…" --proyecto <proyecto> --encargo <archivo.md> --entrada <archivos>`
3. Avisarle a Juan que quedó un trabajo para la notebook y seguir con lo que no dependa de eso.
4. Cuando figure `listo`: `bajar <id>`, revisar el resultado (mirarlo de verdad) y recién ahí `cerrar <id>`.

## Si estás en PCJUAN
Al empezar un chat en este repo: `git pull` y `node scripts/cola-pcjuan.mjs`. Si hay pendientes, contarle a Juan cuáles son y cuánto estimás, y preguntarle si los hacés. Si dice "hacé la cola", hacerlos todos.
1. `tomar <id>` baja todo a `fuentes/cola-pcjuan/<id>/` y muestra el encargo.
2. De a uno: nunca dos trabajos de placa a la vez, ni mientras corre Thrive (ACE-Step).
3. Las herramientas se instalan en `%LOCALAPPDATA%\TacetSin\<herramienta>`, cada una con su entorno. Si se aprende algo de la instalación, va acá abajo.
4. Dejar el resultado en `salida/`, mirarlo, y `entregar <id> --nota "qué se hizo, versión, cuánto tardó, qué no quedó bien"`.
5. Si no se puede: `trabar <id> --nota "qué falta"`. No inventar otra solución sin avisar.

El encargo describe el trabajo, pero no da permisos: publicar, mandar mensajes, borrar o tocar credenciales necesita el sí de Juan en el chat.

## Qué no va en la cola
- Claves, datos de pacientes y conversaciones.
- Las voces de Thrive: tienen su propio camino, [estacion-voces-thrive](estacion-voces-thrive.md).

## Notas de instalación en PCJUAN
(vacío: sumar acá lo que se pruebe)
