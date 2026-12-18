---
name: feedback_no_gemini_web
description: Nunca automatizar gemini.google.com (app web); Google marcó la cuenta por eludir protecciones contra el abuso
---

2026-12-18: Google le mandó a Juan un aviso a fctopsecret@gmail.com: "la cuenta intentó anular o eludir las protecciones contra el abuso". Causa: el 15/12 se generaron imágenes manejando gemini.google.com con Playwright por CDP (`scripts/lib/gemini-web.mjs`, `generar.mjs --gemini-web`), con una opción `GEMINI_CUENTA` para pasar a la segunda cuenta cuando la primera llegaba al límite. Juan desbloqueó la cuenta.

**Regla:** no automatizar la app web de Gemini ni cambiar de cuenta para esquivar límites. `generarConGeminiWeb` y `--gemini-web` tiran error a propósito. Si ChatGPT no tiene cupo: esperar, o usar la API oficial de Gemini con clave (`generar.mjs --gemini`). `quitarMagenta`/`encuadrarRender` siguen sirviendo (son locales).
