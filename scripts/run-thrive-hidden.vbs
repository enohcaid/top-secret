' Album Thrive (todos los dias 02:00, desde 2026-12-31): un tema nuevo por dia, trap x electronica (scripts/beats/thrive.mjs).
' Si falla, reintenta a las 05:00 (segundo disparador). Las voces las hace la estacion de PCJUAN (estacion-voces.mjs). Log: scripts/thrive.log
Set oShell = CreateObject("WScript.Shell")
oShell.CurrentDirectory = "D:\proyectos\top-secret"
oShell.Run "cmd /c node scripts\beats\thrive.mjs >> scripts\thrive.log 2>&1", 0, False
