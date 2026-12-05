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

Color schemes in **Aero** (the `-Scheme` value, with the name shown in the picker):

| `-Scheme` | Name | `-Scheme` | Name |
|---|---|---|---|
| `Midnight` | Midnight | `Weihnachtsdorf` | Christmas Village |
| `Ember` | Ember | `Lichterkette` | Fairy Lights |
| `Mint` | Mint | `Christbaum` | Christmas Tree |
| `Paper` | Paper | `Schlittenfahrt` | Sleigh Ride |
| `Void` | Void | `Feuerwerk` | Fireworks |
| `Sternennacht` | Starry Night | `Mondsee` | Moon Lake |
| `Nordlicht` | Northern Lights | `Herbst` | Autumn |
| `Galaxie` | Galaxy | `Gewitter` | Thunderstorm |
| `Synthwave` | Synthwave | `Cyberpunk` | Cyberpunk |
| `Regennacht` | Rainy Night | `Laternen` | Lanterns |
| `Winternacht` | Winter Night | `Orbit` | Orbit |
| `Waldnacht` | Forest Night | `Halloween` | Halloween |
| `Tiefsee` | Deep Sea | `Fruehling` | Spring |
| `Matrix` | Matrix | `Strand` | Beach |
| `Sakura` | Sakura | `Valentin` | Valentine |
| `Fluid` | Fluid | `Advent` | Advent |
| `Warp` | Warp | `Bokeh` | Bokeh |

## Switching themes inside Spotify

Click the palette button (**Themes**) in Spotify's top bar. Each theme card shows a live preview; click one and Spotify reloads with it. A theme is an animated background plus a matching color scheme.

| Theme | Background |
|---|---|
| Starry Night | Milky Way, twinkling stars, shooting stars over mountains |
| Northern Lights | Moving aurora curtains over a fir forest |
| Galaxy | Slowly turning nebula with bright stars |
| Moon Lake | Calm lake at night: moon glitter path, rippling reflection, mist |
| Orbit | Ringed gas giant turning slowly, moons on their orbits, comets |
| Lanterns | Sky lanterns rising from a lake at dusk, mirrored in the water |
| Thunderstorm | Rolling clouds, heavy rain, branching lightning that lights up the clouds |
| Cyberpunk | Neon city in the rain, flickering signs, flying cars, searchlights |
| Winter Night | Snowfall in moonlight, snowy hills |
| Rainy Night | Rain in front of a city at night, distant lightning |
| Autumn Forest | Golden-hour forest, light shafts, tumbling leaves, gusts of wind |
| Fireflies | Misty forest with blinking fireflies |
| Deep Sea | Light shafts, jellyfish, rising bubbles |
| Synthwave | Striped retro sun, neon mountains, moving grid |
| Sakura | Cherry branches at dusk, tumbling petals |
| Embers | Rising sparks over a glowing fire bed |
| Bokeh | Soft out-of-focus lights |
| Fluid | Slowly flowing color clouds |
| Warp Flight | Calm flight through a star field |
| Matrix | Falling glyph columns |
| Network | Dots joined by lines, follows the mouse |

Christmas & New Year (shown first from mid-November to 6 January):

| Theme | Background |
|---|---|
| Christmas Eve | Moonlit valley with a village and church, chimney smoke, snowy firs, a fir with lights, glittering snow |
| Fir Branches | Close-up fir branches framing the window, swaying glass baubles, warm lights, bokeh |
| Fairy Lights | Fairy lights draped along the top and hanging at the sides, light waves and sparkles |
| Sleigh Ride | Big moon, snowy forest, a cabin with smoke; a sleigh with reindeer flies by with a golden trail |
| Candlelight | Advent candles with layered flickering flames; one more burns each Advent Sunday (all four outside Advent) |
| Fireworks | New Year's fireworks over a city: peony, chrysanthemum, willow, ring and crackle bursts |

**My Images** (your own wallpapers, e.g. anime art you like): upload images from your PC or add direct https links in the picker. They are stored only inside your Spotify (IndexedDB), never in this repo. Every image is prepared automatically for your screen: cropped to the Spotify window's aspect ratio (the crop keeps the most detailed part, usually the character), resized in steps to the window's real pixel size (window × display scaling, plus 20 % so the slow zoom stays sharp), and lightly sharpened if it had to be enlarged. Each thumbnail shows the result (✓ size, or a warning when the source is small). The original is kept, so the image is redone automatically when the window or monitor changes. Options: an effect on top (Cherry blossoms, Rain, Snow, Lights, Sparkle), change the image on every song / every minute / every 5 minutes, slow camera zoom, random order, darken. Images crossfade when they change.

Seasons: **Spring** (dusk meadow, flowers, butterflies), **Summer Beach** (sunset sea, palms, waves washing ashore), **Halloween** (orange moon, bats, glowing pumpkins, fog), **Hearts** (hearts rising through pink lights).

**Extras** (in the picker):

- **Animated**: off = a still picture, for slower PCs (also the default when Windows is set to reduce motion).
- **Depth with the mouse**: the background shifts a little with the mouse; the Christmas scenes move their layers at different depths.
- **Sparks on the cursor**: a short sparkle trail behind the cursor in the accent color.
- **Accent color from album cover**: buttons, progress bar and accents take the main color of the current cover, new on every song.
- **Theme Mix**: off, a random theme at every start, or a new one every day; only themes that fit the season.
- **Reacts to music**: the scene slows down while music is paused, and every new song triggers something (shooting stars, the sleigh, a firework finale, a light wave, a gust of wind, a lightning strike, new lanterns …).

The play button pulses and the cover glows while music plays; pages fade in when opened; covers zoom slightly on hover.

## Lyrics

The same button has a second tab, **Lyrics**. It changes the lyrics preview card in the right panel and (optionally) the big lyrics page. Every change applies instantly, no reload; a sample card at the top shows the result.

- **Color of the current line**: Song color (Spotify's own), Accent (from the theme), White, Gold, Pink, Cyan, Mint or an animated Rainbow
- **Other lines**: brightness of the lines that are not being sung
- **Font**: Spotify, Clean, Serif, Mono, Narrow, Handwritten; **Size** 60–180 %, **Bold**, **UPPERCASE**
- **Alignment**: left, center, right
- **Glow**: glow around the text
- **Card**: Glass (blurred), Clear, Dark, Song color, Accent
- **How the current line appears**: Pop, Slide in, Blur in, Karaoke, Typewriter, Neon flicker, Drop, Zoom in
  - **Karaoke**: the color sweeps across the line while it is sung. Long lines fill row by row. The sweep stops while the music is paused.
  - Spotify does not show line times, so the speed is learned from the song: from the second line on, the sweep follows the singing pace.
  - **Typewriter** uses the same timing: it types the line letter by letter while it is sung, row by row on long lines, and pauses with the music.
- **Motion of all lines**: Float, Wave, Sway, Breathe, Drift, or Pulse to the music
- **Line spacing**: normal, airy, wide
- **Focus**: the line being sung grows a little and the other lines blur softly
- **Also on the big lyrics page and in full screen**: applies the look to the lyrics page and Spotify's full-screen lyrics
- **Background** (lyrics page and full screen): Song color (Spotify's), Theme (the animated scene shows through), Cover (the album cover, heavily blurred and slowly moving), Gradient (flowing gradient from the song color and theme accent), Dark; plus **Darken background** for readability
- **Reset everything**

Under **Custom combination** you can mix any color scheme with any background, including **Gradient**, **Solid color** and **Image link** (paste a direct `https://` image link, then click it).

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
