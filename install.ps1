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
$spotifyDir = Split-Path $spotifyExe
$xpuiSpa    = Join-Path $spotifyDir 'Apps\xpui.spa'
$xpuiJs     = Join-Path $spotifyDir 'Apps\xpui\xpui.js'   # exists only while Spicetify is applied

function Stop-Spotify {
    Get-Process -Name Spotify -ErrorAction SilentlyContinue | Stop-Process -Force
    Start-Sleep -Milliseconds 800
}

function Find-Spicetify {
    $cmd = Get-Command spicetify -ErrorAction SilentlyContinue
    if ($cmd) { return $cmd.Source }
    $fallback = Join-Path $env:LOCALAPPDATA 'spicetify\spicetify.exe'
    if (Test-Path $fallback) { return $fallback }
    return $null
}

# Runs spicetify, shows its output, returns $true on exit code 0 with no "error"/"fatal" line.
function Invoke-Spicetify([string[]]$Arguments) {
    $ErrorActionPreference = 'Continue'   # native stderr must not become a terminating error
    $out = & $spx @Arguments 2>&1 | ForEach-Object { "$_" }
    $code = $LASTEXITCODE
    # Hide spinner frames and empty stderr records, keep real messages.
    $out | Where-Object { $_ -notmatch '^\s*[-\\|/] ' -and $_ -notmatch 'RemoteException' -and $_.Trim() } |
        ForEach-Object { Write-Host "    $_" }
    $plain = ($out -join "`n") -replace "\x1b\[[0-9;]*m", ''
    return ($code -eq 0) -and -not ($plain -match '(?mi)^\s*(error|fatal)\b')
}

# Runs a downloaded script in its own PowerShell process, so its 'exit' can't close this window.
function Invoke-ScriptFile([string]$Url, [string]$Name, [string[]]$Arguments) {
    $file = Join-Path $env:TEMP "spotify-custom-$Name.ps1"
    Invoke-WebRequest -UseBasicParsing -Uri $Url -OutFile $file
    $psArgs = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$file`"") + $Arguments
    $proc = Start-Process -FilePath 'powershell.exe' -ArgumentList $psArgs -NoNewWindow -Wait -PassThru
    Remove-Item $file -ErrorAction SilentlyContinue
    return $proc.ExitCode
}

Stop-Spotify

# ---- 1. Spicetify CLI ----
$spx = Find-Spicetify
if (-not $spx -and -not $SkipSpicetifyInstall) {
    Write-Step 'Installing Spicetify CLI'
    [void](Invoke-ScriptFile $SpicetifyUrl 'spicetify-install' @())
    $env:PATH = [Environment]::GetEnvironmentVariable('PATH', 'User') + ';' + [Environment]::GetEnvironmentVariable('PATH', 'Machine')
    $spx = Find-Spicetify
}
if (-not $spx) { Stop-Install 'spicetify was not found after install. Open a new PowerShell window and rerun.' }

# ---- 2. Ad blocking (SpotX refuses to run while Spicetify is applied, so restore first) ----
$ranSpotX = $false
if (-not $NoAdBlock) {
    if (Test-Path $xpuiJs) {
        Write-Step 'Spicetify is currently applied - restoring Spotify so SpotX can patch it'
        [void](Invoke-Spicetify @('-n', 'restore'))
        Stop-Spotify
        if ((Test-Path $xpuiJs) -or -not (Test-Path $xpuiSpa)) {
            Stop-Install 'spicetify restore did not bring back the original Spotify files (backup is probably from an older Spotify version). Reinstall Spotify from spotify.com/download, log in once, then rerun.'
        }
    }

    Write-Step 'Applying ad blocking (SpotX)'
    $spaBefore = if (Test-Path $xpuiSpa) { (Get-Item $xpuiSpa).LastWriteTimeUtc } else { [datetime]::MinValue }
    $code = Invoke-ScriptFile $SpotXUrl 'spotx' @('-new_theme', '-confirm_spoti_recomended_over', '-block_update_on', '-defender_exclusions_off', '-no_pause')
    Stop-Spotify
    # SpotX exits with 0 even on its own errors, so check that it actually patched xpui.spa.
    $patched = (Test-Path $xpuiSpa) -and -not (Test-Path $xpuiJs) -and
               (((Get-Item $xpuiSpa).LastWriteTimeUtc -gt $spaBefore) -or (Test-Path (Join-Path $spotifyDir 'Apps\xpui.bak')))
    if ($code -ne 0 -or -not $patched) {
        Stop-Install "SpotX did not patch Spotify (exit $code). Read its messages above."
    }
    $ranSpotX = $true
}

# ---- 3. Download theme from this repo ----
Write-Step "Downloading theme '$Theme'"
$userData = & { $ErrorActionPreference = 'Continue'; & $spx path userdata 2>$null | Select-Object -First 1 }
$userData = ("$userData" -replace "\x1b\[[0-9;]*m", '').Trim()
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
$cfg = @('config', 'spotify_path', $spotifyDir, 'current_theme', $Theme, 'color_scheme', $Scheme,
         'inject_css', '1', 'replace_colors', '1', 'overwrite_assets', '1', 'inject_theme_js', [string][int]$hasJs)
if (-not (Invoke-Spicetify $cfg)) { Stop-Install 'spicetify config failed.' }

if (Test-Path $xpuiJs) {
    # Already applied (theme-only run): just re-apply with the new config.
    $ok = Invoke-Spicetify @('apply')
} else {
    # Fresh or SpotX-patched files: the old backup is stale, take a new one.
    if ($ranSpotX) { [void](Invoke-Spicetify @('-n', 'clear')) }
    $ok = Invoke-Spicetify @('backup', 'apply')
    if (-not $ok) {
        Write-Step 'backup apply reported an error - clearing old backup and retrying'
        [void](Invoke-Spicetify @('-n', 'clear'))
        $ok = Invoke-Spicetify @('backup', 'apply')
    }
}
if (-not $ok -or -not (Test-Path $xpuiJs)) { Stop-Install 'spicetify apply failed. Read the messages above.' }

Write-Host ''
Write-Host "Done. Theme: $Theme / $Scheme. Ad blocking: $(-not $NoAdBlock)" -ForegroundColor Green
Write-Host 'Switch themes inside Spotify with the palette button (Themes) in the top bar.'
