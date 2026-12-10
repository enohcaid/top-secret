# Actualiza el código de la estación de transmisión desde GitHub (lo corre estacion.cmd antes de cada arranque).
# Si GitHub no responde, sigue con lo que ya hay: nunca deja la estación sin código.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$Destino = $PSScriptRoot
$zip = Join-Path "$Destino\descargas" 'app.zip'
$ahora = Get-Date -Format 'yyyy-MM-dd HH:mm'
try {
  Invoke-WebRequest 'https://codeload.github.com/enohcaid/top-secret/zip/refs/heads/main' -OutFile "$zip.part" -UseBasicParsing -TimeoutSec 120
  $nuevo = (Get-FileHash "$zip.part").Hash
  $marca = "$Destino\app\.version"
  if ((Test-Path $marca) -and (Get-Content $marca) -eq $nuevo) { Remove-Item "$zip.part" -Force; "[$ahora] sin cambios"; exit 0 }
  Move-Item "$zip.part" $zip -Force
  $tmp = Join-Path "$Destino\descargas" 'app-nueva'
  if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }
  New-Item -ItemType Directory -Force $tmp | Out-Null
  & tar.exe -xf $zip -C $tmp
  if ($LASTEXITCODE -ne 0) { Expand-Archive $zip $tmp -Force }
  $raiz = (Get-ChildItem $tmp -Directory | Select-Object -First 1).FullName
  & robocopy.exe $raiz "$Destino\app" /MIR /XD node_modules fuentes /XF .env .version /NFL /NDL /NJH /NJS /NP | Out-Null
  if ($LASTEXITCODE -ge 8) { throw "robocopy $LASTEXITCODE" }
  Set-Content $marca $nuevo
  # El antivirus a veces retiene un archivo recién descomprimido: si no se puede borrar ahora, queda para la próxima
  try { Remove-Item $tmp -Recurse -Force } catch {}
  foreach ($f in 'estacion.cmd', 'estacion.vbs', 'probar.cmd') { Copy-Item "$Destino\app\estacion\$f" "$Destino\$f" -Force }
  # El propio actualizar.ps1 se reemplaza al final (PowerShell ya lo tiene cargado)
  Copy-Item "$Destino\app\estacion\actualizar.ps1" "$Destino\actualizar.ps1" -Force
  "[$ahora] código actualizado"
} catch { "[$ahora] no pude actualizar: $($_.Exception.Message) (sigo con el código anterior)" }
# yt-dlp se queda viejo rápido (Twitch cambia): se actualiza solo, una vez por día como mucho
try {
  $y = "$Destino\bin\yt-dlp.exe"
  if ((Test-Path $y) -and ((Get-Date) - (Get-Item $y).LastWriteTime).TotalHours -gt 24) { & $y -U 2>&1 | Out-Null }
} catch {}
