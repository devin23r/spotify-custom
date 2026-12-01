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

Schemes in **Aero**: `Midnight`, `Ember`, `Mint`, `Paper`, `Void`, `Sternennacht`, `Nordlicht`, `Galaxie`, `Synthwave`, `Regennacht`, `Winternacht`, `Waldnacht`, `Tiefsee`, `Matrix`, `Sakura`, `Fluid`, `Warp`, `Bokeh`, `Weihnachtsdorf`, `Lichterkette`, `Christbaum`, `Schlittenfahrt`, `Feuerwerk`, `Mondsee`, `Herbst`, `Advent`.

## Switching themes inside Spotify

Click the palette button (**Themes**) in Spotify's top bar. Each theme card shows a live preview; click one and Spotify reloads with it. A theme is an animated background plus a matching color scheme.

| Theme | Background |
|---|---|
| Sternennacht | Milky Way, twinkling stars, shooting stars over mountains |
| Nordlicht | Moving aurora curtains over a fir forest |
| Galaxie | Slowly turning nebula with bright stars |
| Mondsee | Calm lake at night: moon glitter path, rippling reflection, mist |
| Orbit | Ringed gas giant turning slowly, moons on their orbits, comets |
| Laternen | Sky lanterns rising from a lake at dusk, mirrored in the water |
| Gewitter | Rolling clouds, heavy rain, branching lightning that lights up the clouds |
| Cyberpunk | Neon city in the rain, flickering signs, flying cars, searchlights |
| Winternacht | Snowfall in moonlight, snowy hills |
| Regennacht | Rain in front of a city at night, distant lightning |
| Herbstwald | Golden-hour forest, light shafts, tumbling leaves, gusts of wind |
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

Christmas & New Year (shown first from mid-November to 6 January):

| Theme | Background |
|---|---|
| Heiligabend | Moonlit valley with a village and church, chimney smoke, snowy firs, a fir with lights, glittering snow |
| Tannenzweige | Close-up fir branches framing the window, swaying glass baubles, warm lights, bokeh |
| Lichterkette | Fairy lights draped along the top and hanging at the sides, light waves and sparkles |
| Schlittenfahrt | Big moon, snowy forest, a cabin with smoke; a sleigh with reindeer flies by with a golden trail |
| Kerzenschein | Advent candles with layered flickering flames; one more burns each Advent Sunday (all four outside Advent) |
| Feuerwerk | New Year's fireworks over a city: peony, chrysanthemum, willow, ring and crackle bursts |

Anime (original anime-style scenes, characters seen from behind with rim light and hair moving in the wind): **Über der Stadt** (a girl and a boy on a rooftop above the night city, shooting stars), **Bahnsteig** (two on a station platform at sunset, big clouds, power lines, petals, a train rushes by on new songs), **Regenfenster** (a girl with headphones at her desk, rain on the window, a cat on the sill), **Hanabi** (two in yukata on a hill watching fireworks).

**Eigene Bilder** (your own wallpapers, e.g. anime art you like): upload images from your PC or add direct https links in the picker. They are stored only inside your Spotify (IndexedDB), never in this repo. Every image is prepared automatically for your screen: cropped to the Spotify window's aspect ratio (the crop keeps the most detailed part, usually the character), resized in steps to the window's real pixel size (window × display scaling, plus 20 % so the slow zoom stays sharp), and lightly sharpened if it had to be enlarged. Each thumbnail shows the result (✓ size, or a warning when the source is small). The original is kept, so the image is redone automatically when the window or monitor changes. Options: an effect on top (Kirschblüten, Regen, Schnee, Lichter, Funkeln), change the image on every song / every minute / every 5 minutes, slow camera zoom (Ken Burns), shuffle, darken. Images crossfade when they change.

Seasons (Jahreszeiten): **Frühling** (dusk meadow, flowers, butterflies), **Sommerstrand** (sunset sea, palms, waves washing ashore), **Halloween** (orange moon, bats, glowing pumpkins, fog), **Herzen** (hearts rising through pink lights).

**Extras** (in the picker):

- **Animiert**: off = a still picture, for slower PCs (also the default when Windows is set to reduce motion).
- **Tiefe mit der Maus**: the background shifts a little with the mouse; the Christmas scenes move their layers at different depths.
- **Funken am Mauszeiger**: a short sparkle trail behind the cursor in the accent color.
- **Akzentfarbe vom Album-Cover**: buttons, progress bar and accents take the main color of the current cover, new on every song.
- **Theme-Mix**: off, a random theme at every start, or a new one every day; only themes that fit the season.
- **Reagiert auf Musik**: the scene slows down while music is paused, and every new song triggers something (shooting stars, the sleigh, a firework finale, a light wave, a gust of wind, a lightning strike, new lanterns …).

The play button pulses and the cover glows while music plays; pages fade in when opened; covers zoom slightly on hover.

## Lyrics

The same button has a second tab, **Lyrics**. It changes the lyrics preview card in the right panel and (optionally) the big lyrics page. Every change applies instantly, no reload; a sample card at the top shows the result.

- **Farbe der aktuellen Zeile**: Songfarbe (Spotify's own), Akzent (from the theme), Weiß, Gold, Rosa, Cyan, Mint or an animated Regenbogen
- **Andere Zeilen**: brightness of the lines that are not being sung
- **Schrift**: Spotify, Klar, Serif, Mono, Schmal, Handschrift; **Größe** 60–180 %, **Fett**, **GROSSBUCHSTABEN**
- **Ausrichtung**: left, center, right
- **Leuchten**: glow around the text
- **Karte**: Glas (blurred), Durchsichtig, Dunkel, Songfarbe, Akzent
- **Auftritt der aktuellen Zeile** (how the sung line appears): Pop, Reinrutschen (slide in), Aus der Unschärfe (blur in), Karaoke (color sweeps across), Schreibmaschine (typewriter), Neon-Flackern, Fallen (drop), Heranzoomen (zoom)
- **Bewegung aller Zeilen**: Schweben (float), Welle (wave), Wiegen (sway), Atmen (breathe), Treiben (drift), or Pulsieren zur Musik (pulse while playing)
- **Zeilenabstand**: normal, airy, wide
- **Fokus**: the line being sung grows a little and the other lines blur softly
- **Auch auf der großen Lyrics-Seite und im Vollbild**: applies the look to the lyrics page and Spotify's full-screen lyrics
- **Hintergrund** (lyrics page and full screen): Songfarbe (Spotify's), Theme (the animated scene shows through), Cover (the album cover, heavily blurred and slowly moving), Farbverlauf (flowing gradient from the song color and theme accent), Dunkel; plus **abdunkeln** for readability
- **Alles zurücksetzen**

Under **Eigene Kombination** you can mix any color scheme with any background, including **Verlauf** (gradient), **Einfarbig** (plain) and **Eigenes Bild** (paste a direct `https://` image link, then click it).

Animations pause while Spotify is minimized. All choices are saved and survive restarts.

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
