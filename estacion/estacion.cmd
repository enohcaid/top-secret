@echo off
rem Estacion de transmision TSFC: actualiza el codigo desde GitHub y arranca. La lanza la tarea "TSFC Estacion"
rem (estacion.vbs, sin ventana). Argumentos extra se pasan a scripts\estacion\estacion.mjs.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0actualizar.ps1" >> "%~dp0logs\actualizar.log" 2>&1
cd /d "%~dp0app"
"%~dp0bin\node\node.exe" scripts\estacion\estacion.mjs %*
