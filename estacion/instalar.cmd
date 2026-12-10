@echo off
title Estacion de transmision TSFC
rem Baja el instalador de la estacion (topsecret.ar/estacion.html) y abre su ventana. No pide permisos de administrador.
echo.
echo   Abriendo el instalador de la Estacion de transmision de TOP SECRET FC...
powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol='Tls12'; $ProgressPreference='SilentlyContinue'; $p=Join-Path $env:TEMP 'tsfc-instalar.ps1'; try { Invoke-WebRequest 'https://topsecret.ar/estacion/instalar.ps1' -OutFile $p -UseBasicParsing } catch { Write-Host ''; Write-Host '  No me pude conectar. Revisa que haya internet y volve a abrir este archivo.' -ForegroundColor Red; Read-Host '  Enter para cerrar' | Out-Null; exit 1 }; Start-Process powershell -WindowStyle Hidden -ArgumentList ('-NoProfile -ExecutionPolicy Bypass -File \"' + $p + '\"')"
