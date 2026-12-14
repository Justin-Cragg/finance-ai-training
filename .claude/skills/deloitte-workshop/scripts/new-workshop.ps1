<#
.SYNOPSIS
  Create a new workshop deck from the template.

.DESCRIPTION
  Copies the template (engine, brand, fonts, logos and the starter "layout gallery" content)
  into a new folder and sets the title. Then replace content/*.js and config.js with the
  real workshop. The engine files (js/, css/, vendor/) should not need editing.

.EXAMPLE
  ./new-workshop.ps1 -Dest C:\work\data-strategy -Title "Data strategy for finance"
  ./new-workshop.ps1 -Dest .\workshops\esg -Title "ESG reporting" -Audience "Audit Committee Briefing"
#>
param(
  [Parameter(Mandatory = $true)][string]$Dest,
  [string]$Title = 'Workshop title',
  [string]$Audience = '',
  [string]$Subtitle = '',
  [switch]$Force
)
$ErrorActionPreference = 'Stop'
$Template = (Resolve-Path (Join-Path $PSScriptRoot '..\template')).Path

if (Test-Path $Dest) {
  if ((Get-ChildItem $Dest -Force | Measure-Object).Count -gt 0 -and -not $Force) { throw "$Dest already exists and isn't empty. Use -Force to copy into it anyway." }
} else { New-Item -ItemType Directory -Path $Dest | Out-Null }
$Dest = (Resolve-Path $Dest).Path

Copy-Item -Path (Join-Path $Template '*') -Destination $Dest -Recurse -Force

function Set-JsString([string]$file, [string]$field, [string]$value) {
  if (-not $value) { return }
  $esc = $value.Replace('\', '\\').Replace('"', '\"')
  $text = [System.IO.File]::ReadAllText($file)
  $text = [regex]::Replace($text, "(?m)^(\s*$field\s*:\s*)""[^""]*""", { param($m) $m.Groups[1].Value + '"' + $esc + '"' }, 'None')
  [System.IO.File]::WriteAllText($file, $text, (New-Object System.Text.UTF8Encoding $false))
}
$cfg = Join-Path $Dest 'config.js'
Set-JsString $cfg 'title' $Title
Set-JsString $cfg 'audience' $Audience
Set-JsString $cfg 'subtitle' $Subtitle

$index = Join-Path $Dest 'index.html'
$html = [System.IO.File]::ReadAllText($index)
$html = $html -replace '<title>[^<]*</title>', ('<title>' + [System.Net.WebUtility]::HtmlEncode($Title) + '</title>')
[System.IO.File]::WriteAllText($index, $html, (New-Object System.Text.UTF8Encoding $false))

Write-Host "Created workshop at $Dest"
Write-Host "Next: edit config.js and content/*.js, then run: $(Join-Path $PSScriptRoot 'launch.ps1') -Path `"$Dest`""
