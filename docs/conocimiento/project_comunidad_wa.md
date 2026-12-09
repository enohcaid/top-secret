---
name: comunidad-wa
description: Comunidad de WhatsApp "TOP SECRET" (2026-12-09) — ids, avisos automáticos de cada publicación en redes, logos
metadata:
  type: project
---

**Comunidad creada por Juan el 2026-12-09.** Se maneja por el puente del consultorio (`PracticeMCS/puente-wa`, `/evaluar`), nunca con otra sesión.
- Comunidad (padre): `120363414364040074@g.us`. Imagen: escudo New Dorado sobre negro, 640×640.
- **Avisos** (subgrupo por defecto, solo admins escriben): `120363431029431790@g.us` (`AVISOS_WA` en `scripts/lib/wa-avisos.mjs`). Primer mensaje: presentación de la comunidad con los links de todas las redes.
- **Pruebas Jugadores**: `120363427423885388@g.us`. Imagen: espía Clean Azul sobre fondo negro (antes era sobre blanco).
- Cambiar la imagen de un grupo: `window.WWebJS.setPicture(id, { mimetype: 'image/jpeg', data })` por `/evaluar`; se verifica con el `tag` de `ProfilePicThumb.find`.

**Regla de Juan (2026-12-09): cada vez que se publica algo en las redes, va un link por avisos.**
- `scripts/lib/wa-avisos.mjs`: UN mensaje por publicación: título en negrita, una línea de gancho y UN solo link, el de Instagram (Juan, 2026-12-09: "no quiero saturar el avisos"; si no salió en Instagram, el del sitio o la red que siga). Sin historias (no tienen link propio). No se repite: registro en `scripts/.avisos-wa.json` (gitignored). Si el puente no responde queda pendiente y se reintenta en la corrida siguiente (hasta 24 h).
- `social/publicar.mjs` avisa cada lote cuando terminaron todas sus piezas aprobadas (o a las 6 h de la primera). Solo lotes publicados desde el 2026-12-09 23:00 UTC.
- `publicar-noticia-redes.mjs` avisa cada noticia del sitio llevada a redes (link de la nota + redes).
- Lo publicado a mano (`publicar-video.mjs`, `meta.mjs` sueltos): `node scripts/wa-aviso.mjs --clave <id> --titulo "…" YouTube=https://… X=https://…`.
- Pendiente: los vivos (`retransmitir.mjs`) todavía no avisan.
