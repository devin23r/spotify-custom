# spotify-custom

Ad-free Spotify with your own themes and backgrounds. Uses [SpotX](https://github.com/SpotX-Official/SpotX) for ad blocking and [Spicetify](https://spicetify.app) as the theming engine.

Requires the desktop Spotify from spotify.com (not the Microsoft Store version). Log in once before installing.

## Install

```powershell
iwr -useb https://raw.githubusercontent.com/devin23r/spotify-custom/main/install.ps1 | iex
```

Pick a theme and color scheme:

```powershell
iex "& { $(iwr -useb 'https://raw.githubusercontent.com/devin23r/spotify-custom/main/install.ps1') } -Theme Aero -Scheme Ember"
```

Options: `-Theme <folder>`, `-Scheme <section in color.ini>`, `-NoAdBlock` (themes only), `-SkipSpicetifyInstall`.

Schemes in **Aero**: `Midnight`, `Ember`, `Mint`, `Paper`, `Void`.

## Switching themes inside Spotify

Click the palette button (**Themes**) in Spotify's top bar. Pick a color scheme or a background; Spotify reloads with your choice. Backgrounds:

- **Verlauf**: soft gradient in the scheme's accent color
- **Netzwerk (animiert)**: moving dots connected by lines (best with `Void`)
- **Eigenes Bild**: paste a direct `https://` image link, then click it
- **Einfarbig**: plain scheme color

The choice is saved and survives restarts.

## Uninstall

```powershell
iwr -useb https://raw.githubusercontent.com/devin23r/spotify-custom/main/uninstall.ps1 | iex
```

This restores the normal UI. Ad blocking stays until Spotify is reinstalled.

## After a Spotify update

```powershell
spicetify backup apply
```

## Adding your own theme

1. Copy `Themes/Aero` to `Themes/<YourName>`.
2. Edit `color.ini` (each `[Section]` is a scheme) and `user.css`.
3. For a background, put an image in `Backgrounds/`, push it, and set in `user.css`:
   `--aero-bg-image: url("https://raw.githubusercontent.com/devin23r/spotify-custom/main/Backgrounds/your.jpg");`
4. Install with `-Theme <YourName> -Scheme <Section>`.
