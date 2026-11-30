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

Schemes in **Aero**: `Midnight`, `Ember`, `Mint`, `Paper`, `Void`, `Sternennacht`, `Nordlicht`, `Galaxie`, `Synthwave`, `Regennacht`, `Winternacht`, `Waldnacht`, `Tiefsee`, `Matrix`, `Sakura`, `Fluid`, `Warp`, `Bokeh`, `Weihnachtsdorf`, `Lichterkette`, `Christbaum`, `Schlittenfahrt`, `Advent`.

## Switching themes inside Spotify

Click the palette button (**Themes**) in Spotify's top bar. Each theme card shows a live preview; click one and Spotify reloads with it. A theme is an animated background plus a matching color scheme:

| Theme | Background |
|---|---|
| Sternennacht | Milky Way, twinkling stars, shooting stars over mountains |
| Nordlicht | Moving aurora curtains over a fir forest |
| Galaxie | Slowly turning nebula with bright stars |
| Winternacht | Snowfall in moonlight, snowy hills |
| Regennacht | Rain in front of a city at night, distant lightning |
| Glühwürmchen | Misty forest with blinking fireflies |
| Tiefsee | Light shafts, jellyfish, rising bubbles |
| Synthwave | Striped retro sun, neon mountains, moving grid |
| Sakura | Cherry branches at dusk, tumbling petals |
| Glut | Rising sparks over a glowing fire bed |
| Bokeh | Soft out-of-focus lights |
| Flüssig | Slowly flowing color clouds |
| Warp-Flug | Calm flight through a star field |
| Matrix | Falling glyph columns |
| Netzwerk | Dots joined by lines, follows the mouse |

Christmas themes (shown first from mid-November to 6 January):

| Theme | Background |
|---|---|
| Weihnachtsdorf | Snowy village, warm windows, chimney smoke, town tree with lights |
| Christbaum | Decorated tree with twinkling lights, glowing star, presents |
| Lichterkette | Swaying strings of colored bulbs; twinkle, chase and color patterns take turns |
| Schlittenfahrt | Moonlit hills; now and then a sleigh with reindeer flies past |
| Adventskranz | Advent wreath; one more candle burns each Advent Sunday (all four outside Advent) |

Under **Eigene Kombination** you can mix any color scheme with any background, including **Verlauf** (gradient), **Einfarbig** (plain) and **Eigenes Bild** (paste a direct `https://` image link, then click it).

**Bewegung → Standbild** freezes the background into a single picture, for slower PCs. Animations pause while Spotify is minimized.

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
