<#
  Spotify custom installer: ad blocking (SpotX) + your own themes (Spicetify engine).

  One-liner (default theme):
    iwr -useb https://raw.githubusercontent.com/devin23r/spotify-custom/main/install.ps1 | iex

  With options:
    iex "& { $(iwr -useb 'https://raw.githubusercontent.com/devin23r/spotify-custom/main/install.ps1') } -Theme Aero -Scheme Ember"
#>
param(
    [string]$Theme  = 'Aero',
    [string]$Scheme = 'Midnight',
    [switch]$NoAdBlock,
    [switch]$SkipSpicetifyInstall
)

# ---- Repo settings: set these to YOUR GitHub repo before publishing ----
$RepoOwner  = 'devin23r'
$RepoName   = 'spotify-custom'
$RepoBranch = 'main'
# -----------------------------------------------------------------------

$ErrorActionPreference = 'Stop'
$ProgressPreference    = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$SpotXUrl     = 'https://raw.githubusercontent.com/SpotX-Official/SpotX/refs/heads/main/run.ps1'
$SpicetifyUrl = 'https://raw.githubusercontent.com/spicetify/cli/main/install.ps1'
$RawBase      = "https://raw.githubusercontent.com/$RepoOwner/$RepoName/$RepoBranch"

function Write-Step([string]$Text) { Write-Host "==> $Text" -ForegroundColor Cyan }
function Stop-Install([string]$Text) { Write-Host "ERROR: $Text" -ForegroundColor Red; throw $Text }

if ($RepoOwner -like '<*' -or $RepoName -like '<*') {
    Stop-Install 'RepoOwner/RepoName are not set at the top of install.ps1.'
}

# ---- Spotify checks ----
Write-Step 'Checking Spotify'
$storeSpotify = Get-AppxPackage -Name 'SpotifyAB.SpotifyMusic' -ErrorAction SilentlyContinue
if ($storeSpotify) {
    Stop-Install 'Microsoft Store Spotify is installed. Uninstall it and install the desktop version from spotify.com/download first.'
}
$spotifyExe = Join-Path $env:APPDATA 'Spotify\Spotify.exe'
if (-not (Test-Path $spotifyExe)) {
    Stop-Install "Desktop Spotify not found at $spotifyExe. Install it, log in once, then rerun."
}
Get-Process -Name Spotify -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Milliseconds 800

# ---- 1. Ad blocking (SpotX patches the client; run before Spicetify) ----
if (-not $NoAdBlock) {
    Write-Step 'Applying ad blocking (SpotX)'
    $spotx = Invoke-WebRequest -UseBasicParsing -Uri $SpotXUrl
    $spotxBlock = [ScriptBlock]::Create($spotx.Content)
    & $spotxBlock -new_theme -confirm_spoti_recomended_over -block_update_on
    Get-Process -Name Spotify -ErrorAction SilentlyContinue | Stop-Process -Force
    Start-Sleep -Milliseconds 800
}

# ---- 2. Spicetify CLI ----
$spicetify = Get-Command spicetify -ErrorAction SilentlyContinue
if (-not $spicetify -and -not $SkipSpicetifyInstall) {
    Write-Step 'Installing Spicetify CLI'
    $sp = Invoke-WebRequest -UseBasicParsing -Uri $SpicetifyUrl
    & ([ScriptBlock]::Create($sp.Content))
    $env:PATH = [Environment]::GetEnvironmentVariable('PATH', 'User') + ';' + [Environment]::GetEnvironmentVariable('PATH', 'Machine')
    $spicetify = Get-Command spicetify -ErrorAction SilentlyContinue
}
if (-not $spicetify) {
    $fallback = Join-Path $env:LOCALAPPDATA 'spicetify\spicetify.exe'
    if (Test-Path $fallback) { $spicetify = Get-Command $fallback }
    else { Stop-Install 'spicetify was not found after install. Open a new PowerShell window and rerun.' }
}
$spx = $spicetify.Source

# ---- 3. Download theme from this repo ----
Write-Step "Downloading theme '$Theme'"
$userData = (& $spx path userdata 2>$null | Select-Object -First 1)
if (-not $userData -or -not (Test-Path $userData)) { $userData = Join-Path $env:APPDATA 'spicetify' }
$themeDir = Join-Path $userData "Themes\$Theme"
New-Item -ItemType Directory -Force -Path $themeDir | Out-Null

foreach ($file in @('color.ini', 'user.css', 'theme.js')) {
    $url  = "$RawBase/Themes/$Theme/$file"
    $dest = Join-Path $themeDir $file
    try {
        Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $dest
    } catch {
        if ($file -eq 'theme.js') { Remove-Item $dest -ErrorAction SilentlyContinue; continue }
        Stop-Install "Could not download $url"
    }
}

$schemes = Select-String -Path (Join-Path $themeDir 'color.ini') -Pattern '^\[(.+)\]\s*$' |
    ForEach-Object { $_.Matches[0].Groups[1].Value }
if ($schemes -notcontains $Scheme) {
    Stop-Install "Scheme '$Scheme' not in theme '$Theme'. Available: $($schemes -join ', ')"
}

# ---- 4. Apply ----
Write-Step "Applying $Theme / $Scheme"
$hasJs = Test-Path (Join-Path $themeDir 'theme.js')
& $spx config current_theme $Theme color_scheme $Scheme inject_css 1 replace_colors 1 overwrite_assets 1 inject_theme_js ([int]$hasJs)
& $spx backup apply
if ($LASTEXITCODE -ne 0) {
    Write-Step 'backup apply failed, retrying with restore'
    & $spx restore backup apply
    if ($LASTEXITCODE -ne 0) { Stop-Install "spicetify apply failed (exit $LASTEXITCODE)." }
}

Write-Host ''
Write-Host "Done. Theme: $Theme / $Scheme. Ad blocking: $(-not $NoAdBlock)" -ForegroundColor Green
Write-Host 'Switch scheme later:  spicetify config color_scheme <Name>; spicetify apply'
