@echo off
title Estacion TSFC - prueba
echo.
echo   Prueba de la estacion: arma el vivo con el overlay durante 10 minutos, SIN salir a ninguna red.
echo   Para verlo: abri "OBS" desde el icono junto al reloj (abajo a la derecha).
echo.
set FUENTE=
set /p FUENTE=  Canal de Twitch que este en vivo para usar de senal (Enter = enohcaid): 
if "%FUENTE%"=="" set FUENTE=enohcaid
cd /d "%~dp0app"
"%~dp0bin\node\node.exe" scripts\estacion\estacion.mjs --prueba --minutos 10 --fuente %FUENTE%
echo.
echo   Prueba terminada. Registro: %~dp0logs\estacion.log
pause
