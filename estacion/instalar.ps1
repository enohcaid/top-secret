# Instalador de la Estación de transmisión de TOP SECRET FC (https://topsecret.ar/estacion.html).
# Deja la PC lista para hacer las retransmisiones del club sola, en los horarios de partido. Sin permisos de administrador:
# todo queda en %LOCALAPPDATA%\TSFC-Estacion y no toca nada del jugador (su OBS, sus programas).
#   - programas portátiles (Node, OBS, MediaMTX, streamlink, yt-dlp) con versión fija, desde el /media del club;
#   - el código de la retransmisión desde GitHub (se actualiza solo en cada arranque);
#   - detecta la placa de video y mide la subida para elegir la calidad;
#   - tarea programada "TSFC Estacion": al iniciar sesión y todos los días a las 18:00.
# Las claves de las redes NO se guardan en esta PC: se piden cada noche al Worker con el código de operador.
#
# Dos modos en un solo archivo (instalar.cmd baja solo este):
#   - sin -Motor: la ventana (WinForms). Valida el código y corre el motor oculto, leyendo su avance de un archivo.
#   - con -Motor: el instalador de consola de siempre. Con -Progreso <archivo> además deja ahí el avance para la ventana.
# Pruebas: -Destino <carpeta> -SinTarea -NombreTarea <otro> -Codigo <código> -AutoAvanzar -Captura <carpeta para PNGs>.
param(
  [string]$Destino = (Join-Path $env:LOCALAPPDATA 'TSFC-Estacion'),
  [string]$Codigo = '',
  [switch]$SinTarea,
  [switch]$SinPausa,         # pruebas automáticas: no espera Enter al final
  [string]$NombreTarea = 'TSFC Estacion',
  [switch]$Motor,            # instalador de consola (la ventana lo corre así, oculto)
  [string]$Progreso = '',    # archivo donde el motor deja el avance para la ventana
  [switch]$Desinstalar,      # con -Motor: quita la estación de esta PC
  [switch]$AutoAvanzar,      # pruebas de la ventana: instala sin clics y cierra al terminar
  [string]$Captura = ''      # pruebas de la ventana: guarda una imagen de cada pantalla en esta carpeta
)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$Destino = $Destino.TrimEnd('\')
$W = 'https://top-secret-proxy.juan-c-m-1985.workers.dev'
$BIN = "$W/media/estacion/bin"
$REPO_ZIP = 'https://codeload.github.com/enohcaid/top-secret/zip/refs/heads/main'
$VERSIONES = @{
  node      = 'node-v24.14.1-win-x64.zip'
  obs       = 'OBS-Studio-32.2.2-Windows-x64.zip'
  mediamtx  = 'mediamtx_v1.21.2_windows_amd64.zip'
  streamlink = 'streamlink-8.6.3-1-py315-x86_64.zip'
}

# ════════════════════════════════════════ VENTANA ════════════════════════════════════════
if (-not $Motor) {
  try { Add-Type -AssemblyName System.Windows.Forms, System.Drawing } catch {
    # Sin WinForms (muy raro): el instalador de consola de siempre, en una ventana visible
    Start-Process "$PSHOME\powershell.exe" -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`" -Motor -Destino `"$Destino`""
    exit
  }
  try { Add-Type -Namespace TSFC -Name Dpi -MemberDefinition '[System.Runtime.InteropServices.DllImport("user32.dll")] public static extern bool SetProcessDPIAware();'; [TSFC.Dpi]::SetProcessDPIAware() | Out-Null } catch {}
  # La consola de PowerShell se oculta desde acá (no con -WindowStyle Hidden: Windows le pasaría el "oculto" a la ventana)
  try {
    Add-Type -Namespace TSFC -Name Consola -MemberDefinition '[System.Runtime.InteropServices.DllImport("kernel32.dll")] public static extern System.IntPtr GetConsoleWindow(); [System.Runtime.InteropServices.DllImport("user32.dll")] public static extern bool ShowWindow(System.IntPtr h, int n);'
    if (-not $AutoAvanzar) { [TSFC.Consola]::ShowWindow([TSFC.Consola]::GetConsoleWindow(), 0) | Out-Null }
  } catch {}
  [Windows.Forms.Application]::EnableVisualStyles()

  $C = @{
    fondo = [Drawing.Color]::FromArgb(11, 10, 7);    carta = [Drawing.Color]::FromArgb(24, 22, 16)
    borde = [Drawing.Color]::FromArgb(58, 55, 46);   texto = [Drawing.Color]::FromArgb(242, 238, 224)
    texto2 = [Drawing.Color]::FromArgb(160, 156, 145); oro = [Drawing.Color]::FromArgb(176, 184, 196)
    verde = [Drawing.Color]::FromArgb(92, 190, 120); rojo = [Drawing.Color]::FromArgb(232, 104, 96)
  }
  function F($tam, $estilo = 'Regular', $familia = 'Segoe UI') { New-Object Drawing.Font($familia, [single]$tam, [Drawing.FontStyle]$estilo) }
  function Pt($x, $y) { New-Object Drawing.Point($x, $y) }
  function Tam($w, $h) { New-Object Drawing.Size($w, $h) }
  function Etiqueta($padre, $texto, $x, $y, $w, $h, $fuente, $color) {
    $l = New-Object Windows.Forms.Label
    $l.Text = $texto; $l.Location = Pt $x $y; $l.Size = Tam $w $h; $l.Font = $fuente; $l.ForeColor = $color
    $l.BackColor = [Drawing.Color]::Transparent; $l.UseMnemonic = $false
    $padre.Controls.Add($l); return $l
  }
  function Boton($padre, $texto, $x, $y, $w, $h, [bool]$principal) {
    $b = New-Object Windows.Forms.Button
    $b.Text = $texto; $b.Location = Pt $x $y; $b.Size = Tam $w $h; $b.FlatStyle = 'Flat'; $b.Cursor = [Windows.Forms.Cursors]::Hand
    $b.Font = F 11 'Bold'; $b.UseMnemonic = $false
    if ($principal) { $b.BackColor = $C.oro; $b.ForeColor = $C.fondo; $b.FlatAppearance.BorderSize = 0 }
    else { $b.BackColor = $C.carta; $b.ForeColor = $C.texto; $b.FlatAppearance.BorderColor = $C.borde; $b.FlatAppearance.BorderSize = 1 }
    $padre.Controls.Add($b); return $b
  }
  function Pantalla { $p = New-Object Windows.Forms.Panel; $p.Location = Pt 0 108; $p.Size = Tam 600 372; $p.BackColor = $C.fondo; $p.Visible = $false; $form.Controls.Add($p); return $p }

  # Estado compartido con los eventos (un hashtable se modifica en el lugar desde cualquier scope)
  $S = @{ modo = 'instalar'; proc = $null; prog = ''; leidas = 0; paso = 0; total = 9; titulo = ''; clave = ''; hechos = @()
          error = $null; detalle = @(); avisos = @(); info = @{}; listo = $false; formateando = $false; capturado = @{} }

  # Si ya está instalada: el código guardado y la opción de desinstalar
  $instalada = Test-Path "$Destino\app\.env"
  if (-not $Codigo -and $instalada) {
    $l = Get-Content "$Destino\app\.env" | Where-Object { $_ -match '^ESTACION_CODIGO=' } | Select-Object -First 1
    if ($l) { $Codigo = $l.Split('=', 2)[1].Trim() }
  }
  if (-not $Codigo) {
    try { $porta = [Windows.Forms.Clipboard]::GetText(); if ($porta -match '\b([A-Za-z0-9]{4})[\s-]?([A-Za-z0-9]{4})[\s-]?([A-Za-z0-9]{4})\b') { $Codigo = "$($Matches[1])$($Matches[2])$($Matches[3])" } } catch {}
  }

  $form = New-Object Windows.Forms.Form
  $form.SuspendLayout()
  $form.Text = 'Estación de transmisión · Top Secret FC'
  $form.ClientSize = Tam 600 480
  $form.FormBorderStyle = 'FixedSingle'; $form.MaximizeBox = $false; $form.StartPosition = 'CenterScreen'
  $form.BackColor = $C.fondo; $form.ForeColor = $C.texto; $form.Font = F 10

  # Encabezado: escudo + nombre
  $escudo = Join-Path $env:TEMP 'tsfc-escudo-180.png'
  if (-not (Test-Path $escudo)) { try { Invoke-WebRequest "$W/media/logos/rebrand/favicon-180.png" -OutFile $escudo -UseBasicParsing -TimeoutSec 8 } catch {} }
  if (Test-Path $escudo) {
    try {
      $img = [Drawing.Image]::FromStream((New-Object IO.MemoryStream(, [IO.File]::ReadAllBytes($escudo))))
      $pb = New-Object Windows.Forms.PictureBox; $pb.Image = $img; $pb.SizeMode = 'Zoom'; $pb.Location = Pt 32 28; $pb.Size = Tam 60 60
      $form.Controls.Add($pb)
      $form.Icon = [Drawing.Icon]::FromHandle((New-Object Drawing.Bitmap($img, 64, 64)).GetHicon())
    } catch {}
  }
  Etiqueta $form 'TOP SECRET FC' 108 32 400 22 (F 9 'Bold') $C.oro | Out-Null
  Etiqueta $form 'Estación de transmisión' 106 52 480 40 (F 19 'Bold') $C.texto | Out-Null

  # ── Pantalla 1: código ──
  $pInicio = Pantalla
  $txtIntro = if ($instalada) { 'Esta PC ya es la estación de transmisión del club. Tocá Actualizar para dejarla al día o repararla.' }
              else { 'Con esto tu PC transmite los partidos del club sola: en el horario de cada partido toma la señal, le pone el overlay de Top Secret y la manda a Twitch, YouTube y Kick. No hace falta que estés.' }
  Etiqueta $pInicio $txtIntro 32 0 536 68 (F 10.5) $C.texto2 | Out-Null
  Etiqueta $pInicio 'Código de la estación' 32 86 536 24 (F 10.5 'Bold') $C.texto | Out-Null
  $txt = New-Object Windows.Forms.TextBox
  $txt.Location = Pt 32 114; $txt.Size = Tam 300 40; $txt.Font = F 20 'Bold' 'Consolas'; $txt.MaxLength = 40
  $txt.BackColor = $C.carta; $txt.ForeColor = $C.texto; $txt.BorderStyle = 'FixedSingle'; $txt.TextAlign = 'Center'
  $pInicio.Controls.Add($txt)
  $lblCodMsg = Etiqueta $pInicio 'Te lo pasa Juan. Podés pegarlo como venga.' 32 166 536 44 (F 9.5) $C.texto2
  $btnInstalar = Boton $pInicio $(if ($instalada) { 'Actualizar' } else { 'Instalar' }) 32 226 200 50 $true
  $lnkQuitar = New-Object Windows.Forms.LinkLabel
  $lnkQuitar.Text = 'Desinstalar'; $lnkQuitar.Location = Pt 256 242; $lnkQuitar.Size = Tam 140 24; $lnkQuitar.Font = F 10
  $lnkQuitar.LinkColor = $C.texto2; $lnkQuitar.ActiveLinkColor = $C.texto; $lnkQuitar.Visible = $instalada; $lnkQuitar.BackColor = [Drawing.Color]::Transparent
  $pInicio.Controls.Add($lnkQuitar)
  Etiqueta $pInicio "No pide permisos de administrador y usa su propio OBS: no toca el tuyo ni tus programas. Necesita 4 GB libres en el disco." 32 300 536 48 (F 9) $C.texto2 | Out-Null

  # ── Pantalla 2: avance ──
  $pAvance = Pantalla
  $lblPaso = Etiqueta $pAvance 'Empezando…' 32 0 536 34 (F 15 'Bold') $C.texto
  $lblCuenta = Etiqueta $pAvance '' 32 36 536 24 (F 9.5) $C.texto2
  $pista = New-Object Windows.Forms.Panel; $pista.Location = Pt 32 68; $pista.Size = Tam 536 8; $pista.BackColor = $C.carta; $pAvance.Controls.Add($pista)
  $relleno = New-Object Windows.Forms.Panel; $relleno.Location = Pt 0 0; $relleno.Size = Tam 0 8; $relleno.BackColor = $C.oro; $pista.Controls.Add($relleno)
  $lblHechos = Etiqueta $pAvance '' 32 92 536 176 (F 10) $C.verde
  $lblTip = Etiqueta $pAvance 'Podés seguir usando la PC mientras tanto.' 32 276 400 48 (F 10) $C.texto2
  $btnCancelar = Boton $pAvance 'Cancelar' 448 284 120 40 $false
  $btnCancelar.Font = F 10

  # ── Pantalla 3: listo ──
  $pListo = Pantalla
  $lblListoT = Etiqueta $pListo 'Listo' 32 0 536 48 (F 24 'Bold') $C.verde
  $lblListo = Etiqueta $pListo '' 32 56 536 120 (F 10.5) $C.texto
  $lblDatos = Etiqueta $pListo '' 32 180 536 44 (F 9.5) $C.texto2
  $lblAviso = Etiqueta $pListo '' 32 224 536 48 (F 9.5 'Bold') $C.oro
  $btnCerrar = Boton $pListo 'Cerrar' 32 284 200 50 $true

  # ── Pantalla 4: error ──
  $pError = Pantalla
  Etiqueta $pError 'No se pudo terminar' 32 0 536 44 (F 20 'Bold') $C.rojo | Out-Null
  $lblError = Etiqueta $pError '' 32 52 536 88 (F 11) $C.texto
  Etiqueta $pError 'Probá de nuevo: lo que ya se bajó no se vuelve a bajar. Si vuelve a pasar, tocá Copiar detalle y pegáselo a Juan por WhatsApp.' 32 146 536 64 (F 9.5) $C.texto2 | Out-Null
  $btnReintentar = Boton $pError 'Reintentar' 32 230 170 48 $true
  $btnCopiar = Boton $pError 'Copiar detalle' 216 230 170 48 $false
  $btnCerrar2 = Boton $pError 'Cerrar' 400 230 120 48 $false
  $lblCopiado = Etiqueta $pError '' 216 284 352 24 (F 9) $C.verde

  $form.AutoScaleDimensions = New-Object Drawing.SizeF(96, 96)
  $form.AutoScaleMode = 'Dpi'
  $form.ResumeLayout()

  function Capturar($nombre) {
    if (-not $Captura -or -not $nombre -or $S.capturado[$nombre]) { return }
    $S.capturado[$nombre] = $true
    $form.Refresh()
    $b = New-Object Drawing.Bitmap($form.Width, $form.Height)
    $form.DrawToBitmap($b, (New-Object Drawing.Rectangle(0, 0, $form.Width, $form.Height)))
    $b.Save((Join-Path $Captura "$nombre.png"), [Drawing.Imaging.ImageFormat]::Png); $b.Dispose()
  }
  function Mostrar($panel, $nombre) {
    foreach ($p in $pInicio, $pAvance, $pListo, $pError) { $p.Visible = ($p -eq $panel) }
    if ($panel -eq $pInicio) { $form.AcceptButton = $btnInstalar } elseif ($panel -eq $pListo) { $form.AcceptButton = $btnCerrar } else { $form.AcceptButton = $null }
    Capturar $nombre
  }
  function Corriendo { return ($S.proc -and -not $S.proc.HasExited) }

  # Código: acepta minúsculas, espacios o sin guiones, y lo deja como XXXX-XXXX-XXXX
  $txt.Add_TextChanged({
    if ($S.formateando) { return }
    $limpio = $txt.Text.ToUpper() -replace '[^A-Z0-9]', ''
    if ($limpio.Length -gt 12) { $limpio = $limpio.Substring(0, 12) }
    $partes = @(for ($i = 0; $i -lt $limpio.Length; $i += 4) { $limpio.Substring($i, [Math]::Min(4, $limpio.Length - $i)) })
    $nuevo = $partes -join '-'
    if ($nuevo -ne $txt.Text) { $S.formateando = $true; $txt.Text = $nuevo; $txt.SelectionStart = $nuevo.Length; $S.formateando = $false }
    $lblCodMsg.ForeColor = $C.texto2; $lblCodMsg.Text = 'Te lo pasa Juan. Podés pegarlo como venga.'
    $btnInstalar.Enabled = ($limpio.Length -eq 12)
  })

  function Iniciar-Motor($extra) {
    $S.prog = Join-Path $env:TEMP ('tsfc-progreso-' + [guid]::NewGuid().ToString('N').Substring(0, 8) + '.txt')
    [IO.File]::WriteAllText($S.prog, '')
    $a = "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`" -Motor -SinPausa -Destino `"$Destino`" -NombreTarea `"$NombreTarea`" -Progreso `"$($S.prog)`" $extra"
    if ($SinTarea) { $a += ' -SinTarea' }
    $S.leidas = 0; $S.paso = 0; $S.total = 9; $S.titulo = ''; $S.clave = ''; $S.hechos = @()
    $S.error = $null; $S.detalle = @(); $S.avisos = @(); $S.info = @{}; $S.listo = $false
    $lblPaso.Text = 'Empezando…'; $lblCuenta.Text = ''; $lblHechos.Text = ''; $relleno.Width = 0
    $lblTip.ForeColor = $C.texto2; $lblTip.Text = 'Podés seguir usando la PC mientras tanto.'
    $btnCancelar.Visible = $true
    Mostrar $pAvance ''
    $S.proc = Start-Process "$PSHOME\powershell.exe" -ArgumentList $a -WindowStyle Hidden -PassThru -RedirectStandardOutput "$($S.prog).out" -RedirectStandardError "$($S.prog).err"
    $null = $S.proc.Handle   # para que ExitCode quede disponible
    $reloj.Start()
  }

  function Pintar-Avance {
    $lblPaso.Text = $S.titulo
    $lblCuenta.Text = "Paso $($S.paso) de $($S.total)"
    $relleno.Width = [int]($pista.ClientSize.Width * [Math]::Min([double]1, [double]($S.paso - 1) / [Math]::Max(1, $S.total)))
    $lblHechos.Text = ($S.hechos | ForEach-Object { [string][char]0x2713 + '   ' + $_ }) -join "`n"
    if ($S.clave -eq 'vc') { $lblTip.ForeColor = $C.oro; $lblTip.Text = 'Windows te va a pedir permiso para instalar un componente que necesita OBS: tocá Sí.' }
    elseif ($S.clave -eq 'obs') { $lblTip.ForeColor = $C.oro; $lblTip.Text = 'Si Windows pregunta por el firewall de OBS Studio, tocá Cancelar: la estación no lo necesita.' }
    elseif ($S.clave -eq 'programas') { $lblTip.ForeColor = $C.texto2; $lblTip.Text = 'Son unos 600 MB: puede tardar unos minutos. Podés seguir usando la PC.' }
    else { $lblTip.ForeColor = $C.texto2; $lblTip.Text = 'Podés seguir usando la PC mientras tanto.' }
    if ($S.paso -eq 3) { Capturar 'avance' }
  }

  function Leer-Avance {
    $todo = ''
    try { $todo = [IO.File]::ReadAllText($S.prog, [Text.Encoding]::UTF8) } catch { return }
    $lineas = $todo -split "`r?`n"
    $completas = $lineas.Count - 1
    for ($i = $S.leidas; $i -lt $completas; $i++) {
      $tipo, $valor = $lineas[$i] -split '\|', 2
      switch ($tipo) {
        'TOTAL'   { $S.total = [int]$valor }
        'PASO'    { $clave, $tit = $valor -split '\|', 2; if ($S.titulo) { $S.hechos += $S.titulo }; $S.paso++; $S.titulo = $tit; $S.clave = $clave; Pintar-Avance }
        'INFO'    { $k, $v = $valor -split '=', 2; $S.info[$k] = $v }
        'AVISO'   { $S.avisos += $valor }
        'ERROR'   { $S.error = $valor }
        'DETALLE' { $S.detalle += $valor }
        'LISTO'   { $S.listo = $true }
      }
    }
    if ($completas -gt $S.leidas) { $S.leidas = $completas }
  }

  function Terminar {
    $btnCancelar.Visible = $false
    if ($S.listo) {
      if ($S.modo -eq 'desinstalar') {
        $lblListoT.Text = 'Desinstalada'
        $lblListo.Text = 'La estación se quitó de esta PC: ya no va a transmitir los partidos del club. Si algún día querés volver a hacerlo, bajá el instalador de nuevo.'
        $lblDatos.Text = ''
      } else {
        $lblListoT.Text = 'Listo'
        $lblListo.Text = "Esta PC ya es la estación de transmisión de Top Secret. Arranca sola 20 minutos antes de cada partido y corta después del último.`n`nSolo hace falta que esas noches la PC esté prendida y con tu sesión iniciada. Podés usarla normalmente."
        $datos = @()
        if ($S.info.placa) { $datos += "Placa de video: $($S.info.placa)" }
        if ($S.info.subida) { $datos += "Internet: $($S.info.subida)" }
        $lblDatos.Text = $datos -join "`n"
      }
      $lblAviso.Text = $S.avisos -join "`n"
      Mostrar $pListo 'listo'
    } else {
      $lblError.Text = if ($S.error) { $S.error } else { 'La instalación se cortó sin avisar por qué.' }
      $lblCopiado.Text = ''
      Mostrar $pError 'error'
    }
    if ($AutoAvanzar) { $form.Close() }
  }

  $reloj = New-Object Windows.Forms.Timer
  $reloj.Interval = 300
  $reloj.Add_Tick({
    Leer-Avance
    if ($S.clave -eq 'programas' -and (Test-Path "$Destino\descargas")) {
      $mb = [int](((Get-ChildItem "$Destino\descargas" -File -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum) / 1MB)
      $lblCuenta.Text = "Paso $($S.paso) de $($S.total)  ·  $mb MB bajados"
    }
    if ($S.proc.HasExited) { $reloj.Stop(); Leer-Avance; Terminar }
  })

  function Detener-Motor {
    $reloj.Stop()
    if (-not $S.proc) { return }
    $procesos = @(Get-CimInstance Win32_Process)
    $ids = New-Object Collections.ArrayList; [void]$ids.Add($S.proc.Id)
    for ($i = 0; $i -lt $ids.Count; $i++) { foreach ($p in $procesos) { if ($p.ParentProcessId -eq $ids[$i]) { [void]$ids.Add([int]$p.ProcessId) } } }
    foreach ($id in $ids) { Stop-Process -Id $id -Force -ErrorAction SilentlyContinue }
    Get-Process -ErrorAction SilentlyContinue | Where-Object { $_.Path -and $_.Path -like "$Destino\*" } | Stop-Process -Force -ErrorAction SilentlyContinue
  }

  $btnInstalar.Add_Click({
    $cod = $txt.Text
    $btnInstalar.Enabled = $false; $lblCodMsg.ForeColor = $C.texto2; $lblCodMsg.Text = 'Verificando el código…'; $form.Cursor = 'WaitCursor'; $form.Refresh()
    $res = 'mal'
    try {
      $r = Invoke-RestMethod "$W/estacion/validar" -Method Post -ContentType 'application/json' -Body (@{ codigo = $cod } | ConvertTo-Json) -TimeoutSec 20
      if ($r.ok) { $res = 'ok' }
    } catch { if (-not $_.Exception.Response) { $res = 'red' } }
    $form.Cursor = 'Default'
    if ($res -eq 'ok') { $S.modo = 'instalar'; Iniciar-Motor "-Codigo $cod"; return }
    $btnInstalar.Enabled = $true; $lblCodMsg.ForeColor = $C.rojo
    $lblCodMsg.Text = if ($res -eq 'red') { 'No me pude conectar a internet. Revisá la conexión y tocá Instalar de nuevo.' } else { 'Ese código no es válido. Fijate que esté bien copiado o pedile uno nuevo a Juan.' }
    $txt.Focus() | Out-Null
  })
  $lnkQuitar.Add_LinkClicked({
    $r = [Windows.Forms.MessageBox]::Show($form, 'Esta PC deja de transmitir los partidos del club y se borra todo lo que instaló la estación. ¿Desinstalar?', 'Desinstalar la estación', 'YesNo', 'Question', 'Button2')
    if ($r -ne 'Yes') { return }
    $S.modo = 'desinstalar'; Iniciar-Motor '-Desinstalar'
  })
  $btnCancelar.Add_Click({ $form.Close() })
  $btnCerrar.Add_Click({ $form.Close() })
  $btnCerrar2.Add_Click({ $form.Close() })
  $btnReintentar.Add_Click({ if ($S.modo -eq 'desinstalar') { Iniciar-Motor '-Desinstalar' } else { Iniciar-Motor "-Codigo $($txt.Text)" } })
  $btnCopiar.Add_Click({
    $t = @("Estación TSFC - error al $(if ($S.modo -eq 'desinstalar') { 'desinstalar' } else { 'instalar' })", "Windows: $([Environment]::OSVersion.VersionString)", "Paso: $($S.titulo)", "Error: $($S.error)") + $S.detalle
    foreach ($ext in '.err', '.out') { $f = "$($S.prog)$ext"; if (Test-Path $f) { $t += ''; $t += (Get-Content $f -Tail 25 -ErrorAction SilentlyContinue) } }
    try { [Windows.Forms.Clipboard]::SetText(($t -join "`r`n")); $lblCopiado.Text = 'Copiado. Pegalo en el chat con Juan.' } catch { $lblCopiado.Text = 'No pude copiarlo.' }
  })
  $form.Add_FormClosing({
    param($s, $e)
    if (-not (Corriendo)) { return }
    if ($AutoAvanzar) { Detener-Motor; return }
    $r = [Windows.Forms.MessageBox]::Show($form, 'La instalación todavía no terminó. Si la cortás, la podés retomar después abriendo el instalador de nuevo. ¿Cortarla?', 'Cortar la instalación', 'YesNo', 'Warning', 'Button2')
    if ($r -eq 'Yes') { Detener-Motor } else { $e.Cancel = $true }
  })
  $form.Add_Shown({
    $form.TopMost = $true; $form.Activate(); $form.TopMost = $false   # al frente, aunque la consola que la abrió ya se cerró
    $txt.Text = $Codigo
    $btnInstalar.Enabled = ($txt.Text.Length -eq 14)
    Mostrar $pInicio 'inicio'
    $txt.Focus() | Out-Null; $txt.SelectionStart = $txt.Text.Length
    if ($AutoAvanzar -and $btnInstalar.Enabled) { $btnInstalar.PerformClick() }
  })
  [void]$form.ShowDialog()
  exit
}

# ════════════════════════════════════════ MOTOR ════════════════════════════════════════
$script:utf8 = New-Object Text.UTF8Encoding $false
function Reportar($tipo, $texto) { if ($Progreso) { try { [IO.File]::AppendAllText($Progreso, "$tipo|$texto`r`n", $script:utf8) } catch {} } }
function Paso($clave, $t) { Write-Host ''; Write-Host "  > $t" -ForegroundColor Yellow; Reportar 'PASO' "$clave|$t" }
function Ok($t) { Write-Host "    $t" -ForegroundColor Green; Reportar 'DETALLE' $t }
function Aviso($t) { Write-Host "    $t" -ForegroundColor Red; Reportar 'AVISO' $t }
function Info($k, $v) { Reportar 'INFO' "$k=$v" }
function Falla($t, $detalle = '') {
  Write-Host ''; Write-Host "  ERROR: $t" -ForegroundColor Red
  if ($detalle) { Write-Host "  ($detalle)" }
  Reportar 'ERROR' $t; if ($detalle) { Reportar 'DETALLE' $detalle }
  Write-Host '  Sacale una captura a esta ventana y mandásela a Juan.'
  if (-not $SinPausa) { Read-Host '  Enter para cerrar' | Out-Null }; exit 1
}
trap { Falla 'Pasó algo inesperado durante la instalación.' "$($_.Exception.Message) [$($_.InvocationInfo.ScriptLineNumber)]" }

function Bajar($url, $archivo) {
  $dest = Join-Path "$Destino\descargas" $archivo
  if (-not (Test-Path $dest)) {
    try { Invoke-WebRequest $url -OutFile "$dest.part" -UseBasicParsing } catch { Falla 'No se pudo bajar una parte de la estación. Revisá que haya internet y probá de nuevo.' "$archivo - $($_.Exception.Message)" }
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
    if ($LASTEXITCODE -ge 8) { Falla 'No se pudo descomprimir una parte de la estación. Puede ser el antivirus revisándola: probá de nuevo en un minuto.' (Split-Path $zip -Leaf) }
  }
  if (Test-Path $tmp) { try { Remove-Item $tmp -Recurse -Force -ErrorAction Stop } catch {} }
}

if (-not $Progreso) { Clear-Host }
Write-Host ''
Write-Host '  TOP SECRET FC  ·  Estación de transmisión' -ForegroundColor Yellow
Write-Host "  Carpeta: $Destino"

# ── Desinstalar ──
if ($Desinstalar) {
  Reportar 'TOTAL' 1
  Paso 'quitar' 'Quitando la estación de esta PC'
  # Cierra lo que esté corriendo de la estación: sus programas (por ruta) y el lanzador (por línea de comandos)
  Get-Process -ErrorAction SilentlyContinue | Where-Object { $_.Path -and $_.Path -like "$Destino\*" } | Stop-Process -Force -ErrorAction SilentlyContinue
  Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | Where-Object { $_.Name -in 'cmd.exe', 'wscript.exe', 'node.exe' -and $_.CommandLine -like "*$Destino*" } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  try { Unregister-ScheduledTask -TaskName $NombreTarea -Confirm:$false -ErrorAction Stop } catch {}
  $lnk = Join-Path ([Environment]::GetFolderPath('Startup')) "$NombreTarea.lnk"
  if (Test-Path $lnk) { Remove-Item $lnk -Force -ErrorAction SilentlyContinue }
  # Solo borra la carpeta si es de verdad una estación (nunca una carpeta cualquiera)
  if ((Test-Path "$Destino\estacion.vbs") -or (Test-Path "$Destino\bin\node") -or (Test-Path "$Destino\app\.env")) {
    for ($i = 0; $i -lt 5 -and (Test-Path $Destino); $i++) { Start-Sleep -Seconds 2; try { Remove-Item $Destino -Recurse -Force -ErrorAction Stop } catch {} }
    if (Test-Path $Destino) { Aviso "Quedaron algunos archivos en $Destino que no se pudieron borrar. Podés borrar esa carpeta a mano después de reiniciar." }
  }
  Ok 'Estación quitada.'
  Reportar 'LISTO' ''
  if (-not $SinPausa) { Read-Host '  Enter para cerrar' | Out-Null }
  exit 0
}

if (-not [Environment]::Is64BitOperatingSystem) { Falla 'Esta PC necesita Windows de 64 bits.' }
$unidad = (Split-Path $Destino -Qualifier).TrimEnd(':')
if ((Get-PSDrive $unidad).Free -lt 4GB) { Falla "Hace falta al menos 4 GB libres en el disco $unidad`:. Liberá espacio y probá de nuevo." }
$vc = Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\VisualStudio\14.0\VC\Runtimes\X64' -ErrorAction SilentlyContinue
$faltaVC = (-not $vc -or $vc.Installed -ne 1)
Reportar 'TOTAL' (8 + [int]$faltaVC + [int](-not $SinTarea))

# ── 1. Código de operador ──
Paso 'codigo' 'Verificando el código'
$valido = $false
while (-not $valido) {
  if (-not $Codigo) { $Codigo = Read-Host '    Escribí el código que te pasó Juan' }
  $Codigo = $Codigo.Trim().ToUpper()
  try { $r = Invoke-RestMethod "$W/estacion/validar" -Method Post -ContentType 'application/json' -Body (@{ codigo = $Codigo } | ConvertTo-Json); $valido = [bool]$r.ok } catch { $valido = $false }
  if (-not $valido) {
    if ($Progreso) { Falla 'El código no es válido.' }
    Write-Host '    Ese código no es válido. Probá de nuevo.' -ForegroundColor Red; $Codigo = ''
  }
}
Ok 'Código correcto.'

New-Item -ItemType Directory -Force "$Destino\bin", "$Destino\logs", "$Destino\descargas", "$Destino\deps" | Out-Null

# ── 2. Programas ──
Paso 'programas' 'Bajando los programas'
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
if (-not (Test-Path $ytdlp)) {
  try { Invoke-WebRequest 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe' -OutFile $ytdlp -UseBasicParsing }
  catch { Falla 'No se pudo bajar una parte de la estación. Revisá que haya internet y probá de nuevo.' "yt-dlp - $($_.Exception.Message)" }
}
Ok 'yt-dlp listo.'
$streamlinkExe = (Get-ChildItem "$Destino\bin\streamlink" -Recurse -Filter streamlink.exe | Select-Object -First 1).FullName
if (-not $streamlinkExe) { Falla 'Una descarga llegó incompleta. Probá de nuevo.' 'falta streamlink.exe' }
if (-not (Test-Path "$Destino\bin\obs\bin\64bit\obs64.exe")) { Falla 'Una descarga llegó incompleta. Probá de nuevo.' 'falta obs64.exe' }
$env:PATH = "$Destino\bin\node;$env:PATH"

# ── 3. Código de la retransmisión ──
Paso 'app' 'Bajando el programa de transmisión'
$zipApp = Join-Path "$Destino\descargas" 'app.zip'
try { Invoke-WebRequest $REPO_ZIP -OutFile $zipApp -UseBasicParsing } catch { Falla 'No se pudo bajar el programa de transmisión. Revisá que haya internet y probá de nuevo.' $_.Exception.Message }
$tmp = Join-Path "$Destino\descargas" 'app-nueva'
Extraer $zipApp $tmp
New-Item -ItemType Directory -Force "$Destino\app" | Out-Null
& robocopy.exe $tmp "$Destino\app" /MIR /XD node_modules fuentes /XF .env /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { Falla 'No se pudo copiar el programa de transmisión. Probá de nuevo.' "robocopy $LASTEXITCODE" }
Set-Content "$Destino\app\.version" (Get-FileHash $zipApp).Hash
try { Remove-Item $tmp -Recurse -Force } catch {}
foreach ($f in 'estacion.cmd', 'estacion.vbs', 'actualizar.ps1', 'probar.cmd') { Copy-Item "$Destino\app\estacion\$f" "$Destino\$f" -Force }
Ok 'Código listo.'

# ── 4. Dependencias de Node (en deps\, enlazadas a app\node_modules: las actualizaciones no las borran) ──
Paso 'deps' 'Preparando los componentes'
if (-not (Test-Path "$Destino\deps\package.json")) { Set-Content "$Destino\deps\package.json" '{ "private": true }' }
$env:PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD = '1'
Push-Location "$Destino\deps"
$salidaNpm = & "$Destino\bin\node\npm.cmd" install --no-audit --no-fund --loglevel=error ffmpeg-static@5 sharp@0.34 playwright@1.61 2>&1
$npmOk = $LASTEXITCODE -eq 0
Pop-Location
if (-not $npmOk) { Falla 'No se pudieron preparar los componentes. Revisá que haya internet y probá de nuevo.' (($salidaNpm | Select-Object -Last 5) -join ' / ') }
if (-not (Test-Path "$Destino\app\node_modules")) { & cmd.exe /c mklink /J "$Destino\app\node_modules" "$Destino\deps\node_modules" | Out-Null }
Ok 'Dependencias listas.'

# ── 5. Placa de video y subida ──
Paso 'placa' 'Probando la placa de video'
$ffmpeg = "$Destino\deps\node_modules\ffmpeg-static\ffmpeg.exe"
$enc = 'libx264'; $obsEnc = 'obs_x264'
foreach ($par in @(@('h264_nvenc', 'obs_nvenc_h264_tex'), @('h264_amf', 'h264_texture_amf'), @('h264_qsv', 'obs_qsv11_v2'))) {
  & $ffmpeg -hide_banner -loglevel error -f lavfi -i 'color=black:s=1280x720:r=30' -t 1 -c:v $par[0] -f null - 2>$null
  if ($LASTEXITCODE -eq 0) { $enc = $par[0]; $obsEnc = $par[1]; break }
}
$gpus = @(Get-CimInstance Win32_VideoController | Select-Object -ExpandProperty Name)
Ok "$($gpus -join ', ') -> $enc"
$placa = if ($enc -eq 'libx264') { 'sin aceleración (usa el procesador)' } else { $gpus | Where-Object { $_ -match $(switch ($enc) { 'h264_nvenc' { 'NVIDIA' } 'h264_amf' { 'AMD|Radeon' } default { 'Intel' } }) } | Select-Object -First 1 }
if (-not $placa) { $placa = $gpus | Select-Object -First 1 }
Info 'placa' $placa

Paso 'subida' 'Midiendo tu internet'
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
if ($kbpsSubida -gt 0) {
  Ok ("Subida: {0:N1} Mbps -> {1} kbps por red" -f ($kbpsSubida / 1000), $kbps)
  Info 'subida' ("{0:N0} Mbps de subida" -f ($kbpsSubida / 1000))
} else { Ok "No pude medirla: uso $kbps kbps por red."; Info 'subida' 'no se pudo medir (se usa una calidad media)' }
if ($kbpsSubida -gt 0 -and $kbpsSubida -lt 5000) { Aviso 'Tu subida de internet es baja para transmitir a tres redes a la vez: la calidad va a ser menor. Si podés, conectá la PC por cable y avisale a Juan.' }

# ── 6. Configuración ──
Paso 'config' 'Configurando'
$envApp = "$Destino\app\.env"
$previo = if (Test-Path $envApp) { Get-Content $envApp | Where-Object { $_ -match '^OBS_WS_PASSWORD=' } } else { @() }
$lineas = @(
  '# Estación de transmisión TSFC (lo escribe instalar.ps1; las claves de las redes NO van acá)',
  'TSFC_ESTACION=1', "ESTACION_CODIGO=$Codigo", "ESTACION_KBPS=$kbps",
  "TSFC_OBS_DIR=$Destino\bin\obs\bin\64bit", "TSFC_OBS_CONFIG=$Destino\bin\obs\config\obs-studio",
  "TSFC_MEDIAMTX=$Destino\bin\mediamtx\mediamtx.exe", "TSFC_STREAMLINK=$streamlinkExe", "TSFC_YTDLP=$ytdlp",
  "TSFC_FFMPEG_ENC=$enc", "TSFC_OBS_ENC=$obsEnc", 'TSFC_SIN_VERTICAL=1', 'OBS_WS_PORT=4466'
) + $previo
[IO.File]::WriteAllLines($envApp, $lineas, $script:utf8)
Push-Location "$Destino\app"
& "$Destino\bin\node\node.exe" scripts\stream\obs-config.mjs | Out-Null
Pop-Location
Ok 'OBS de la estación configurado (aparte del tuyo, si tenés).'

# OBS portátil necesita el runtime de Visual C++ 2015-2022 (el instalador oficial de OBS lo trae; el zip no)
if ($faltaVC) {
  Paso 'vc' 'Instalando un componente de Windows'
  Write-Host '    Windows va a pedir permiso: tocá Sí.'
  $vcExe = Join-Path "$Destino\descargas" 'vc_redist.x64.exe'
  if (-not (Test-Path $vcExe)) {
    try { Invoke-WebRequest 'https://aka.ms/vs/17/release/vc_redist.x64.exe' -OutFile $vcExe -UseBasicParsing }
    catch { Falla 'No se pudo bajar un componente de Windows. Revisá que haya internet y probá de nuevo.' $_.Exception.Message }
  }
  try { Start-Process $vcExe -ArgumentList '/install', '/passive', '/norestart' -Verb RunAs -Wait }
  catch { Falla 'Windows no dio el permiso para instalar el componente que necesita OBS. Tocá Reintentar y, cuando Windows pregunte, tocá Sí.' $_.Exception.Message }
  $vc = Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\VisualStudio\14.0\VC\Runtimes\X64' -ErrorAction SilentlyContinue
  if (-not $vc -or $vc.Installed -ne 1) { Falla 'No se pudo instalar el componente de Windows que necesita OBS. Tocá Reintentar y, cuando Windows pregunte, tocá Sí.' }
  Ok 'Runtime de Visual C++ instalado.'
}

# Prueba de arranque: que el OBS de la estación abra y responda (si falla, se sabe ahora y no la noche del partido)
Paso 'obs' 'Probando que todo arranque'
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
if (-not $responde) { Falla 'El OBS de la estación no arrancó. Probá de nuevo; si vuelve a pasar, avisale a Juan.' 'OBS no respondió en 60 s' }
Ok 'OBS arranca bien.'

# ── 7. Tarea programada ──
if (-not $SinTarea) {
  Paso 'tarea' 'Dejando programado el arranque automático'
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
Reportar 'LISTO' ''
if (-not $SinPausa) { Read-Host '  Enter para cerrar' | Out-Null }
