# Instalador de la Estación de transmisión de TOP SECRET FC (https://topsecret.ar/estacion.html).
# Deja la PC lista para hacer las retransmisiones del club sola, en los horarios de partido. Sin permisos de administrador:
# todo queda en %LOCALAPPDATA%\TSFC-Estacion y no toca nada del jugador (su OBS, sus programas).
#   - programas portátiles (Node, OBS, MediaMTX, streamlink, yt-dlp) con versión fija, desde el /media del club;
#   - el código de la retransmisión desde GitHub (se actualiza solo en cada arranque);
#   - detecta la placa de video y mide la subida para elegir la calidad;
#   - tarea programada "TSFC Estacion": al iniciar sesión y todos los días a las 18:00.
# Las claves de las redes NO se guardan en esta PC: se piden cada noche al Worker con el código de operador.
param(
  [string]$Destino = (Join-Path $env:LOCALAPPDATA 'TSFC-Estacion'),
  [string]$Codigo = '',
  [switch]$SinTarea,
  [switch]$SinPausa,         # pruebas automáticas: no espera Enter al final
  [string]$NombreTarea = 'TSFC Estacion'
)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$W = 'https://top-secret-proxy.juan-c-m-1985.workers.dev'
$BIN = "$W/media/estacion/bin"
$REPO_ZIP = 'https://codeload.github.com/enohcaid/top-secret/zip/refs/heads/main'
$VERSIONES = @{
  node      = 'node-v24.14.1-win-x64.zip'
  obs       = 'OBS-Studio-32.2.2-Windows-x64.zip'
  mediamtx  = 'mediamtx_v1.21.2_windows_amd64.zip'
  streamlink = 'streamlink-8.6.3-1-py315-x86_64.zip'
}

function Paso($t) { Write-Host ''; Write-Host "  > $t" -ForegroundColor Yellow }
function Ok($t) { Write-Host "    $t" -ForegroundColor Green }
function Falla($t) {
  Write-Host ''; Write-Host "  ERROR: $t" -ForegroundColor Red
  Write-Host '  Sacale una captura a esta ventana y mandásela a Juan.'
  if (-not $SinPausa) { Read-Host '  Enter para cerrar' | Out-Null }; exit 1
}
function Bajar($url, $archivo) {
  $dest = Join-Path "$Destino\descargas" $archivo
  if (-not (Test-Path $dest)) {
    try { Invoke-WebRequest $url -OutFile "$dest.part" -UseBasicParsing } catch { Falla "no pude bajar $archivo ($($_.Exception.Message))" }
    Move-Item "$dest.part" $dest -Force
  }
  return $dest
}
# tar.exe (Windows 10 1803+) descomprime zip mucho más rápido que Expand-Archive
function Extraer($zip, $carpeta) {
  if (Test-Path $carpeta) { Remove-Item $carpeta -Recurse -Force }
  $tmp = "$carpeta.tmp"
  if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }
  New-Item -ItemType Directory -Force $tmp | Out-Null
  & tar.exe -xf $zip -C $tmp 2>$null
  if ($LASTEXITCODE -ne 0) { Expand-Archive $zip $tmp -Force }
  # Si quedó todo dentro de una sola carpeta, esa pasa a ser la carpeta final
  $hijos = @(Get-ChildItem $tmp -Force)
  $raiz = if ($hijos.Count -eq 1 -and $hijos[0].PSIsContainer) { $hijos[0].FullName } else { $tmp }
  # El antivirus revisa lo recién descomprimido y a veces traba el renombre: reintenta y, si no, copia
  for ($i = 0; $i -lt 6 -and -not (Test-Path $carpeta); $i++) { try { Move-Item $raiz $carpeta -ErrorAction Stop } catch { Start-Sleep -Seconds 3 } }
  if (-not (Test-Path $carpeta)) {
    & robocopy.exe $raiz $carpeta /E /NFL /NDL /NJH /NJS /NP | Out-Null
    if ($LASTEXITCODE -ge 8) { Falla "no pude descomprimir $(Split-Path $zip -Leaf)." }
  }
  if (Test-Path $tmp) { try { Remove-Item $tmp -Recurse -Force -ErrorAction Stop } catch {} }
}

Clear-Host
Write-Host ''
Write-Host '  TOP SECRET FC  ·  Estación de transmisión' -ForegroundColor Yellow
Write-Host '  Deja esta PC lista para transmitir los partidos del club sola.'
Write-Host "  Carpeta: $Destino"

if (-not [Environment]::Is64BitOperatingSystem) { Falla 'hace falta Windows de 64 bits.' }
$unidad = (Split-Path $Destino -Qualifier).TrimEnd(':')
if ((Get-PSDrive $unidad).Free -lt 4GB) { Falla "hace falta al menos 4 GB libres en el disco $unidad`:." }

# ── 1. Código de operador ──
Paso 'Código de la estación'
$valido = $false
while (-not $valido) {
  if (-not $Codigo) { $Codigo = Read-Host '    Escribí el código que te pasó Juan' }
  $Codigo = $Codigo.Trim().ToUpper()
  try { $r = Invoke-RestMethod "$W/estacion/validar" -Method Post -ContentType 'application/json' -Body (@{ codigo = $Codigo } | ConvertTo-Json); $valido = [bool]$r.ok } catch { $valido = $false }
  if (-not $valido) { Write-Host '    Ese código no es válido. Probá de nuevo.' -ForegroundColor Red; $Codigo = '' }
}
Ok 'Código correcto.'

New-Item -ItemType Directory -Force "$Destino\bin", "$Destino\logs", "$Destino\descargas", "$Destino\deps" | Out-Null

# ── 2. Programas ──
Paso 'Bajando los programas (la primera vez tarda unos minutos: son ~600 MB)'
foreach ($k in 'node', 'obs', 'mediamtx', 'streamlink') {
  $zip = Bajar "$BIN/$($VERSIONES[$k])" $VERSIONES[$k]
  $marca = "$Destino\bin\$k.version"
  if (-not (Test-Path $marca) -or (Get-Content $marca) -ne $VERSIONES[$k]) {
    Extraer $zip "$Destino\bin\$k"
    Set-Content $marca $VERSIONES[$k]
  }
  Ok "$k listo."
}
Set-Content "$Destino\bin\obs\portable_mode.txt" ''        # OBS portátil: su configuración queda en bin\obs\config
$ytdlp = "$Destino\bin\yt-dlp.exe"
if (-not (Test-Path $ytdlp)) { Invoke-WebRequest 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe' -OutFile $ytdlp -UseBasicParsing }
Ok 'yt-dlp listo.'
$streamlinkExe = (Get-ChildItem "$Destino\bin\streamlink" -Recurse -Filter streamlink.exe | Select-Object -First 1).FullName
if (-not $streamlinkExe) { Falla 'no encontré streamlink.exe dentro del paquete.' }
if (-not (Test-Path "$Destino\bin\obs\bin\64bit\obs64.exe")) { Falla 'el paquete de OBS no tiene bin\64bit\obs64.exe.' }
$env:PATH = "$Destino\bin\node;$env:PATH"

# ── 3. Código de la retransmisión ──
Paso 'Bajando el código de la retransmisión'
$zipApp = Join-Path "$Destino\descargas" 'app.zip'
Invoke-WebRequest $REPO_ZIP -OutFile $zipApp -UseBasicParsing
$tmp = Join-Path "$Destino\descargas" 'app-nueva'
Extraer $zipApp $tmp
New-Item -ItemType Directory -Force "$Destino\app" | Out-Null
& robocopy.exe $tmp "$Destino\app" /MIR /XD node_modules fuentes /XF .env /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { Falla 'no pude copiar el código de la retransmisión.' }
Set-Content "$Destino\app\.version" (Get-FileHash $zipApp).Hash
try { Remove-Item $tmp -Recurse -Force } catch {}
foreach ($f in 'estacion.cmd', 'estacion.vbs', 'actualizar.ps1', 'probar.cmd') { Copy-Item "$Destino\app\estacion\$f" "$Destino\$f" -Force }
Ok 'Código listo.'

# ── 4. Dependencias de Node (en deps\, enlazadas a app\node_modules: las actualizaciones no las borran) ──
Paso 'Instalando dependencias'
if (-not (Test-Path "$Destino\deps\package.json")) { Set-Content "$Destino\deps\package.json" '{ "private": true }' }
$env:PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD = '1'
Push-Location "$Destino\deps"
& "$Destino\bin\node\npm.cmd" install --no-audit --no-fund --loglevel=error ffmpeg-static@5 sharp@0.34 playwright@1.61 2>&1 | Out-Null
$npmOk = $LASTEXITCODE -eq 0
Pop-Location
if (-not $npmOk) { Falla 'npm no pudo instalar las dependencias.' }
if (-not (Test-Path "$Destino\app\node_modules")) { & cmd.exe /c mklink /J "$Destino\app\node_modules" "$Destino\deps\node_modules" | Out-Null }
Ok 'Dependencias listas.'

# ── 5. Placa de video y subida ──
Paso 'Probando la placa de video'
$ffmpeg = "$Destino\deps\node_modules\ffmpeg-static\ffmpeg.exe"
$enc = 'libx264'; $obsEnc = 'obs_x264'
foreach ($par in @(@('h264_nvenc', 'obs_nvenc_h264_tex'), @('h264_amf', 'h264_texture_amf'), @('h264_qsv', 'obs_qsv11_v2'))) {
  & $ffmpeg -hide_banner -loglevel error -f lavfi -i 'color=black:s=1280x720:r=30' -t 1 -c:v $par[0] -f null - 2>$null
  if ($LASTEXITCODE -eq 0) { $enc = $par[0]; $obsEnc = $par[1]; break }
}
$gpu = (Get-CimInstance Win32_VideoController | Select-Object -ExpandProperty Name) -join ', '
Ok "$gpu -> $enc"

Paso 'Midiendo la subida de internet'
$kbpsSubida = 0
try {
  $datos = New-Object byte[] (8MB); (New-Object Random).NextBytes($datos)
  $t = [Diagnostics.Stopwatch]::StartNew()
  Invoke-WebRequest 'https://speed.cloudflare.com/__up' -Method Post -Body $datos -UseBasicParsing | Out-Null
  $kbpsSubida = [int](8MB * 8 / 1000 / $t.Elapsed.TotalSeconds)
} catch {}
# Tres redes (Twitch, YouTube, Kick) a la vez, con margen: el 60 % de la subida repartido en 3, entre 1000 y 3500 kbps
$kbps = 1500
if ($kbpsSubida -gt 0) { $kbps = [Math]::Max(1000, [Math]::Min(3500, [int]($kbpsSubida * 0.6 / 3) - 160)) }
if ($kbpsSubida -gt 0) { Ok ("Subida: {0:N1} Mbps -> {1} kbps por red" -f ($kbpsSubida / 1000), $kbps) } else { Ok "No pude medirla: uso $kbps kbps por red." }
if ($kbpsSubida -gt 0 -and $kbpsSubida -lt 5000) { Write-Host '    Ojo: la subida es baja para tres redes a la vez. Avisale a Juan.' -ForegroundColor Red }

# ── 6. Configuración ──
Paso 'Configurando'
$envApp = "$Destino\app\.env"
$previo = if (Test-Path $envApp) { Get-Content $envApp | Where-Object { $_ -match '^OBS_WS_PASSWORD=' } } else { @() }
$lineas = @(
  '# Estación de transmisión TSFC (lo escribe instalar.ps1; las claves de las redes NO van acá)',
  'TSFC_ESTACION=1', "ESTACION_CODIGO=$Codigo", "ESTACION_KBPS=$kbps",
  "TSFC_OBS_DIR=$Destino\bin\obs\bin\64bit", "TSFC_OBS_CONFIG=$Destino\bin\obs\config\obs-studio",
  "TSFC_MEDIAMTX=$Destino\bin\mediamtx\mediamtx.exe", "TSFC_STREAMLINK=$streamlinkExe", "TSFC_YTDLP=$ytdlp",
  "TSFC_FFMPEG_ENC=$enc", "TSFC_OBS_ENC=$obsEnc", 'TSFC_SIN_VERTICAL=1', 'OBS_WS_PORT=4466'
) + $previo
[IO.File]::WriteAllLines($envApp, $lineas, (New-Object Text.UTF8Encoding $false))
Push-Location "$Destino\app"
& "$Destino\bin\node\node.exe" scripts\stream\obs-config.mjs | Out-Null
Pop-Location
Ok 'OBS de la estación configurado (aparte del tuyo, si tenés).'

# OBS portátil necesita el runtime de Visual C++ 2015-2022 (el instalador oficial de OBS lo trae; el zip no)
$vc = Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\VisualStudio\14.0\VC\Runtimes\X64' -ErrorAction SilentlyContinue
if (-not $vc -or $vc.Installed -ne 1) {
  Paso 'Instalando el runtime de Visual C++ (Windows va a pedir permiso una vez)'
  $vcExe = Join-Path "$Destino\descargas" 'vc_redist.x64.exe'
  Invoke-WebRequest 'https://aka.ms/vs/17/release/vc_redist.x64.exe' -OutFile $vcExe -UseBasicParsing
  Start-Process $vcExe -ArgumentList '/install', '/passive', '/norestart' -Verb RunAs -Wait
  $vc = Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\VisualStudio\14.0\VC\Runtimes\X64' -ErrorAction SilentlyContinue
  if (-not $vc -or $vc.Installed -ne 1) { Falla 'no se instaló el runtime de Visual C++ (hace falta para OBS).' }
  Ok 'Runtime de Visual C++ instalado.'
}

# Prueba de arranque: que el OBS de la estación abra y responda (si falla, se sabe ahora y no la noche del partido)
Paso 'Probando que el OBS de la estación arranque'
$obsExe = "$Destino\bin\obs\bin\64bit\obs64.exe"
$proc = Start-Process $obsExe -ArgumentList '--profile', 'TopSecret', '--collection', 'TopSecret', '--multi', '--minimize-to-tray', '--disable-shutdown-check', '--disable-updater' -WorkingDirectory (Split-Path $obsExe) -PassThru
$responde = $false
for ($i = 0; $i -lt 60 -and -not $responde; $i++) {
  Start-Sleep -Seconds 1
  try { $c = New-Object Net.Sockets.TcpClient; $c.Connect('127.0.0.1', 4466); $responde = $c.Connected; $c.Close() } catch {}
}
# Se cierra solo el OBS de la estación (por su ruta), con sus procesos del navegador
$raizObs = "$Destino\bin\obs\"
Get-Process obs64, obs-browser-page -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "$raizObs*" } | Stop-Process -Force -ErrorAction SilentlyContinue
if (-not $responde) { Falla 'el OBS de la estación no arrancó (no respondió en 60 s).' }
Ok 'OBS arranca bien.'

# ── 7. Tarea programada ──
if (-not $SinTarea) {
  Paso 'Programando el arranque automático'
  $accion = New-ScheduledTaskAction -Execute 'wscript.exe' -Argument "`"$Destino\estacion.vbs`""
  $disparos = @((New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME"), (New-ScheduledTaskTrigger -Daily -At 18:00))
  $ajustes = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 14) -MultipleInstances IgnoreNew
  $quien = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited
  try {
    Register-ScheduledTask -TaskName $NombreTarea -Action $accion -Trigger $disparos -Settings $ajustes -Principal $quien -Force | Out-Null
    Ok "Tarea '$NombreTarea': al iniciar sesión y todos los días a las 18:00."
  } catch {
    # Sin permiso para tareas con inicio de sesión: acceso directo en Inicio + tarea diaria
    $ws = New-Object -ComObject WScript.Shell
    $lnk = $ws.CreateShortcut((Join-Path ([Environment]::GetFolderPath('Startup')) "$NombreTarea.lnk"))
    $lnk.TargetPath = 'wscript.exe'; $lnk.Arguments = "`"$Destino\estacion.vbs`""; $lnk.Save()
    try { Register-ScheduledTask -TaskName $NombreTarea -Action $accion -Trigger (New-ScheduledTaskTrigger -Daily -At 18:00) -Settings $ajustes -Force | Out-Null } catch {}
    Ok 'Arranque automático: acceso directo en Inicio + tarea diaria a las 18:00.'
  }
}

Write-Host ''
Write-Host '  LISTO. La estación transmite sola en los horarios de partido.' -ForegroundColor Green
Write-Host '  Solo hace falta que la PC esté prendida y con la sesión iniciada esas noches.'
Write-Host "  Para probar sin salir al aire: $Destino\probar.cmd"
Write-Host "  Registro: $Destino\logs\estacion.log"
if (-not $SinTarea) { try { Start-ScheduledTask -TaskName $NombreTarea } catch {} }
if (-not $SinPausa) { Read-Host '  Enter para cerrar' | Out-Null }
