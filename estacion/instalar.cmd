@echo off
title Estacion de transmision TSFC - instalacion
rem Baja y corre el instalador de la estacion (topsecret.ar/estacion.html). No pide permisos de administrador.
powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol='Tls12'; $p=Join-Path $env:TEMP 'tsfc-instalar.ps1'; Invoke-WebRequest 'https://topsecret.ar/estacion/instalar.ps1' -OutFile $p -UseBasicParsing; & $p"
