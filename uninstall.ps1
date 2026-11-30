<#
  Removes the theme (restores vanilla Spotify UI).
  Ad blocking from SpotX stays until you reinstall Spotify or run SpotX's Uninstall.bat.
#>
$ErrorActionPreference = 'Stop'

$spicetify = Get-Command spicetify -ErrorAction SilentlyContinue
if (-not $spicetify) {
    $fallback = Join-Path $env:LOCALAPPDATA 'spicetify\spicetify.exe'
    if (Test-Path $fallback) { $spicetify = Get-Command $fallback }
}
if (-not $spicetify) { Write-Host 'Spicetify is not installed; nothing to restore.'; return }

Get-Process -Name Spotify -ErrorAction SilentlyContinue | Stop-Process -Force
& $spicetify.Source restore
if ($LASTEXITCODE -ne 0) { throw "spicetify restore failed (exit $LASTEXITCODE)" }
Write-Host 'Spotify UI restored. To remove ad blocking too, reinstall Spotify.' -ForegroundColor Green
