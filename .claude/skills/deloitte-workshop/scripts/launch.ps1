<#
.SYNOPSIS
  Launch a Deloitte workshop deck in a browser.

.DESCRIPTION
  Starts a small local web server for the workshop folder (needed for YouTube embeds,
  which refuse to play from file://) and opens Edge or Chrome in an app-style window.
  Falls back to opening index.html directly if no server runtime exists.
  One server per workshop folder; re-running reuses it.

.EXAMPLE
  ./launch.ps1 -Path C:\work\my-workshop              # open at chapter 1
  ./launch.ps1 -Path C:\work\my-workshop -Chapter 3   # jump to chapter 3
  ./launch.ps1 -Path C:\work\my-workshop -Kiosk       # full-screen kiosk (Alt+F4 to exit)
  ./launch.ps1 -Path C:\work\my-workshop -Stop        # stop that workshop's server
  ./launch.ps1                                         # open the template's layout gallery
#>
param(
  [string]$Path = '',
  [int]$Chapter = 1,
  [int]$Slide = 1,
  [switch]$Kiosk,
  [int]$Port = 0,
  [switch]$NoBrowser,
  [switch]$Stop
)

$ErrorActionPreference = 'Stop'
if (-not $Path) { $Path = Join-Path $PSScriptRoot '..\template' }
$App = (Resolve-Path $Path).Path
if (-not (Test-Path (Join-Path $App 'index.html'))) { throw "No index.html in $App. Point -Path at a workshop folder." }

$key = [System.BitConverter]::ToString([System.Security.Cryptography.MD5]::Create().ComputeHash([System.Text.Encoding]::UTF8.GetBytes($App.ToLowerInvariant()))).Replace('-', '').Substring(0, 10)
$PidFile = Join-Path $env:TEMP "deloitte-workshop-$key.json"

function Stop-WorkshopServer {
  if (Test-Path $PidFile) {
    $info = Get-Content $PidFile -Raw | ConvertFrom-Json
    try { Stop-Process -Id $info.pid -Force -ErrorAction Stop; Write-Host "Stopped workshop server (pid $($info.pid), port $($info.port))." }
    catch { Write-Host "Server process $($info.pid) was not running." }
    Remove-Item $PidFile -Force
  } else { Write-Host 'No server recorded for this workshop.' }
}

if ($Stop) { Stop-WorkshopServer; return }

function Test-Url([string]$u) {
  try { $r = Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 2; return $r.StatusCode -eq 200 } catch { return $false }
}

# Reuse this workshop's server if it's still running
$url = $null
if (Test-Path $PidFile) {
  $info = Get-Content $PidFile -Raw | ConvertFrom-Json
  if ((Get-Process -Id $info.pid -ErrorAction SilentlyContinue) -and (Test-Url "http://127.0.0.1:$($info.port)/index.html")) {
    $url = "http://127.0.0.1:$($info.port)/index.html"
    Write-Host "Reusing workshop server on port $($info.port). If edits don't show, press Ctrl+F5."
  } else { Remove-Item $PidFile -Force }
}

if (-not $url) {
  if ($Port -eq 0) {
    $l = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0); $l.Start()
    $Port = ($l.LocalEndpoint).Port; $l.Stop()
  }
  $proc = $null
  $py = Get-Command python -ErrorAction SilentlyContinue
  if (-not $py) { $py = Get-Command py -ErrorAction SilentlyContinue }
  if ($py -and $py.Source -notlike '*WindowsApps*') {
    $proc = Start-Process -FilePath $py.Source -ArgumentList @('-m', 'http.server', "$Port", '--bind', '127.0.0.1', '--directory', "`"$App`"") -WindowStyle Hidden -PassThru
  } elseif (Get-Command npx -ErrorAction SilentlyContinue) {
    $npx = (Get-Command npx).Source
    $proc = Start-Process -FilePath 'cmd.exe' -ArgumentList @('/c', "`"$npx`" -y http-server `"$App`" -p $Port -a 127.0.0.1 -c-1 --silent") -WindowStyle Hidden -PassThru
  }

  if ($proc) {
    $candidate = "http://127.0.0.1:$Port/index.html"
    for ($i = 0; $i -lt 40 -and -not (Test-Url $candidate); $i++) { Start-Sleep -Milliseconds 250 }
    if (Test-Url $candidate) {
      $url = $candidate
      @{ pid = $proc.Id; port = $Port; path = $App } | ConvertTo-Json | Set-Content -Path $PidFile -Encoding utf8
      Write-Host "Workshop server running at http://127.0.0.1:$Port (pid $($proc.Id)). Stop it with: launch.ps1 -Path `"$App`" -Stop"
    } else {
      try { Stop-Process -Id $proc.Id -Force } catch {}
      Write-Warning 'Local server did not start; falling back to file:// (YouTube embeds will not play).'
    }
  } else {
    Write-Warning 'Neither Python nor Node found; opening from file:// (YouTube embeds will not play).'
  }
  if (-not $url) { $url = ([System.Uri](Join-Path $App 'index.html')).AbsoluteUri }
}

$url = "$url#/$Chapter/$Slide"
Write-Host "Workshop URL: $url"
if ($NoBrowser) { return }

$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$browser = if ($edge) { $edge } elseif ($chrome) { $chrome } else { $null }

if (-not $browser) { Start-Process $url; return }

# A dedicated profile makes window flags apply even if the browser is already open.
$profileDir = Join-Path $env:TEMP 'deloitte-workshop-browser'
$bargs = @("--user-data-dir=`"$profileDir`"", '--no-first-run', '--no-default-browser-check', '--autoplay-policy=no-user-gesture-required')
if ($Kiosk) {
  $bargs += @('--kiosk', "`"$url`"")
  if ($browser -eq $edge) { $bargs += '--edge-kiosk-type=fullscreen' }
} else {
  $bargs += @("--app=`"$url`"", '--start-maximized')
}
Start-Process -FilePath $browser -ArgumentList $bargs | Out-Null
Write-Host 'Browser opened. Press F for fullscreen, ? for presenter controls.'
