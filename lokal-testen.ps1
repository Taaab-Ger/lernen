# ---------------------------------------------------------------
#  Kleiner Webserver, um das Lernprogramm auf diesem PC zu testen.
#
#  Start:  Rechtsklick auf diese Datei -> "Mit PowerShell ausfuehren"
#          oder in PowerShell:  .\lokal-testen.ps1
#
#  Danach im Browser oeffnen:  http://localhost:8099/
#  Beenden:  dieses Fenster schliessen oder Strg+C
#
#  Hinweis: Ueber "localhost" funktioniert auch der Offline-Modus
#  (Service Worker). Im WLAN ueber die IP-Adresse laeuft die App
#  zwar, der Offline-Modus aber nicht - dafuer braucht es HTTPS.
# ---------------------------------------------------------------

param([int]$Port = 8099)

$Wurzel = Split-Path -Parent $MyInvocation.MyCommand.Path

$typen = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "text/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".webmanifest" = "application/manifest+json; charset=utf-8"
  ".png"  = "image/png"
  ".pdf"  = "application/pdf"
}

$hoerer = New-Object System.Net.HttpListener
$hoerer.Prefixes.Add("http://localhost:$Port/")
try {
  $hoerer.Start()
} catch {
  Write-Host "Port $Port ist belegt. Starte neu mit:  .\lokal-testen.ps1 -Port 8100" -ForegroundColor Red
  Read-Host "Mit Eingabetaste schliessen"
  exit 1
}

Write-Host ""
Write-Host "  Lernprogramm laeuft auf  http://localhost:$Port/" -ForegroundColor Green
Write-Host "  Beenden mit Strg+C oder Fenster schliessen."
Write-Host ""

while ($hoerer.IsListening) {
  try { $ctx = $hoerer.GetContext() } catch { break }

  $pfad = [System.Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
  if ($pfad -eq "/") { $pfad = "/index.html" }
  $datei = Join-Path $Wurzel ($pfad.TrimStart("/").Replace("/", "\"))

  if ((Test-Path -LiteralPath $datei -PathType Leaf) -and $datei.StartsWith($Wurzel)) {
    $ext = [IO.Path]::GetExtension($datei).ToLower()
    $ctx.Response.ContentType = if ($typen.ContainsKey($ext)) { $typen[$ext] } else { "application/octet-stream" }
    $bytes = [IO.File]::ReadAllBytes($datei)
    $ctx.Response.ContentLength64 = $bytes.Length
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    Write-Host ("  200  " + $pfad)
  } else {
    $ctx.Response.StatusCode = 404
    $b = [Text.Encoding]::UTF8.GetBytes("nicht gefunden: $pfad")
    $ctx.Response.OutputStream.Write($b, 0, $b.Length)
    Write-Host ("  404  " + $pfad) -ForegroundColor DarkYellow
  }
  $ctx.Response.Close()
}

$hoerer.Stop()
$hoerer.Close()
