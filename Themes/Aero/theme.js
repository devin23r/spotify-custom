// Aero theme runtime: top-bar theme picker, color schemes and animated background scenes.
// Loaded by Spicetify with inject_theme_js=1.
(function Aero() {
  "use strict";

  const STORE = {
    scheme: "aero:scheme",
    background: "aero:background",
    imageUrl: "aero:imageUrl",
    motion: "aero:motion",
    photo: "aero:photo",
    cover: "aero:cover",
    shuffle: "aero:shuffle",
    shuffleDay: "aero:shuffleDay",
    lyrics: "aero:lyrics",
    tab: "aero:tab",
    parallax: "aero:parallax",
    trail: "aero:trail",
    react: "aero:react",
  };

  // Keep in sync with color.ini (color.ini is the fallback before this script runs).
  const SCHEMES = {
    Midnight:     { text: "E8ECF4", subtext: "9AA3B5", main: "0D1117", sidebar: "0A0E14", player: "0A0E14", card: "161B26", shadow: "000000", "selected-row": "C9D1E0", button: "6C8CFF", "button-active": "8AA4FF", "button-disabled": "3A4254", "tab-active": "1C2333", notification: "6C8CFF", "notification-error": "FF5C7A", misc: "2A3142" },
    Ember:        { text: "F5EDE6", subtext: "B8A99C", main: "16110F", sidebar: "110D0B", player: "110D0B", card: "221A16", shadow: "000000", "selected-row": "E6D5C8", button: "FF7A3D", "button-active": "FF9661", "button-disabled": "4A3A32", "tab-active": "2E231E", notification: "FF7A3D", "notification-error": "FF4D4D", misc: "3A2D27" },
    Mint:         { text: "EAF6F1", subtext: "9BB8AD", main: "0E1614", sidebar: "0A1110", player: "0A1110", card: "15211E", shadow: "000000", "selected-row": "CDE7DC", button: "3DDC97", "button-active": "66E6AE", "button-disabled": "2F4740", "tab-active": "1B2B27", notification: "3DDC97", "notification-error": "FF6B6B", misc: "25362F" },
    Paper:        { text: "1D1F24", subtext: "5C6270", main: "F4F2EE", sidebar: "EAE7E1", player: "EAE7E1", card: "FFFFFF", shadow: "9A9A9A", "selected-row": "2B2F38", button: "3D5AFE", "button-active": "2F48D9", "button-disabled": "C4C6CC", "tab-active": "E0DDD6", notification: "3D5AFE", "notification-error": "D93636", misc: "D6D3CC" },
    Void:         { text: "EDEDED", subtext: "8A8A8A", main: "0A0A0A", sidebar: "0D0D0D", player: "0D0D0D", card: "161616", shadow: "000000", "selected-row": "D9D9D9", button: "F2F2F2", "button-active": "FFFFFF", "button-disabled": "3A3A3A", "tab-active": "1E1E1E", notification: "F2F2F2", "notification-error": "FF4D4D", misc: "2A2A2A" },
    Sternennacht: { text: "E9EEFF", subtext: "9BA6C9", main: "070B1A", sidebar: "060914", player: "060914", card: "121A33", shadow: "000000", "selected-row": "CDD6F5", button: "F4C76B", "button-active": "FFD98A", "button-disabled": "3A4260", "tab-active": "18223F", notification: "F4C76B", "notification-error": "FF6B81", misc: "253056" },
    Nordlicht:    { text: "E6FFF6", subtext: "8FB8AD", main: "03100F", sidebar: "020B0B", player: "020B0B", card: "0B1F1D", shadow: "000000", "selected-row": "C9F2E4", button: "3DFFA8", "button-active": "7BFFC4", "button-disabled": "2A4640", "tab-active": "0F2A27", notification: "3DFFA8", "notification-error": "FF6B8B", misc: "1A3A35" },
    Galaxie:      { text: "F3E9FF", subtext: "AE9CCB", main: "0C0618", sidebar: "090412", player: "090412", card: "1B1030", shadow: "000000", "selected-row": "E2D2FF", button: "D16BFF", "button-active": "E39BFF", "button-disabled": "43355C", "tab-active": "22163A", notification: "D16BFF", "notification-error": "FF5C8A", misc: "33244F" },
    Synthwave:    { text: "FFE9F7", subtext: "C49BC0", main: "12041F", sidebar: "0D0318", player: "0D0318", card: "22093A", shadow: "000000", "selected-row": "FFD1F0", button: "FF2E97", "button-active": "FF66B3", "button-disabled": "4B2A55", "tab-active": "2A0D45", notification: "2DE2E6", "notification-error": "FF4D6D", misc: "3B1660" },
    Regennacht:   { text: "E4EAF5", subtext: "8E9AB0", main: "080C16", sidebar: "060912", player: "060912", card: "131B2C", shadow: "000000", "selected-row": "CED8EA", button: "5CC8FF", "button-active": "8AD9FF", "button-disabled": "334056", "tab-active": "182238", notification: "5CC8FF", "notification-error": "FF6370", misc: "243149" },
    Winternacht:  { text: "EEF5FF", subtext: "9FB2CC", main: "0B1526", sidebar: "09111F", player: "09111F", card: "16243B", shadow: "000000", "selected-row": "D8E6FA", button: "9FD4FF", "button-active": "C2E4FF", "button-disabled": "3A4A63", "tab-active": "1B2B45", notification: "9FD4FF", "notification-error": "FF7088", misc: "2A3B57" },
    Waldnacht:    { text: "EEF7E4", subtext: "9DB39A", main: "050D08", sidebar: "040A06", player: "040A06", card: "102017", shadow: "000000", "selected-row": "D6EBCB", button: "D8FF6A", "button-active": "E6FF9A", "button-disabled": "334433", "tab-active": "13261B", notification: "D8FF6A", "notification-error": "FF6B6B", misc: "1F3626" },
    Tiefsee:      { text: "E3F7FF", subtext: "8FB3C4", main: "021626", sidebar: "01111E", player: "01111E", card: "0A2436", shadow: "000000", "selected-row": "C6E9F7", button: "3FE0D0", "button-active": "7FEDE2", "button-disabled": "23445A", "tab-active": "0E2E44", notification: "3FE0D0", "notification-error": "FF6E7F", misc: "17394F" },
    Matrix:       { text: "D9FFD9", subtext: "6FB37A", main: "000500", sidebar: "000300", player: "000300", card: "071A0B", shadow: "000000", "selected-row": "B8F5C0", button: "39FF6A", "button-active": "7DFF9C", "button-disabled": "1E3A22", "tab-active": "0A220F", notification: "39FF6A", "notification-error": "FF4D4D", misc: "123018" },
    Sakura:       { text: "FFEFF5", subtext: "C9A3B5", main: "1A0F1E", sidebar: "150B18", player: "150B18", card: "2A1A2E", shadow: "000000", "selected-row": "F7D4E3", button: "FF8FB8", "button-active": "FFB3CF", "button-disabled": "4D3A50", "tab-active": "2E1C33", notification: "FF8FB8", "notification-error": "FF5C6C", misc: "3D2842" },
    Fluid:        { text: "F2EEFF", subtext: "A8A0C8", main: "0B0716", sidebar: "080511", player: "080511", card: "191232", shadow: "000000", "selected-row": "DCD3FF", button: "8F7BFF", "button-active": "B0A2FF", "button-disabled": "3C3560", "tab-active": "1E1640", notification: "00D4FF", "notification-error": "FF5C8A", misc: "2C2450" },
    Warp:         { text: "EAF0FF", subtext: "8C96AD", main: "03040A", sidebar: "020308", player: "020308", card: "0F1220", shadow: "000000", "selected-row": "D2DBF2", button: "8FB4FF", "button-active": "B5CDFF", "button-disabled": "30374A", "tab-active": "141A2E", notification: "8FB4FF", "notification-error": "FF5C7A", misc: "222A40" },
    Bokeh:        { text: "FFF3E6", subtext: "C2AE98", main: "0F0A0B", sidebar: "0B0708", player: "0B0708", card: "211719", shadow: "000000", "selected-row": "F2DFC8", button: "FFB45C", "button-active": "FFC985", "button-disabled": "4A3A33", "tab-active": "271B1D", notification: "FFB45C", "notification-error": "FF5C5C", misc: "382A2A" },
    Weihnachtsdorf: { text: "FFF4E8", subtext: "C2B3A6", main: "0C1220", sidebar: "0A0F1B", player: "0A0F1B", card: "18203A", shadow: "000000", "selected-row": "F2E2CC", button: "FFC861", "button-active": "FFD98C", "button-disabled": "3E4560", "tab-active": "1B2440", notification: "FFC861", "notification-error": "FF5C6C", misc: "2A3350" },
    Lichterkette:   { text: "FFF6E8", subtext: "BFAE9A", main: "0E0B10", sidebar: "0B090D", player: "0B090D", card: "1E1820", shadow: "000000", "selected-row": "F5E3C8", button: "FFB84D", "button-active": "FFCC7A", "button-disabled": "463B3A", "tab-active": "251D24", notification: "FFB84D", "notification-error": "FF5050", misc: "352A30" },
    Christbaum:     { text: "F2FFF3", subtext: "A6BFA9", main: "06120B", sidebar: "050E09", player: "050E09", card: "112619", shadow: "000000", "selected-row": "D8F0DB", button: "E8344E", "button-active": "FF5C72", "button-disabled": "2F4535", "tab-active": "14301F", notification: "F4C542", "notification-error": "FF5C5C", misc: "1F3A28" },
    Schlittenfahrt: { text: "EEF4FF", subtext: "9DAAC4", main: "08101F", sidebar: "060C18", player: "060C18", card: "141E35", shadow: "000000", "selected-row": "D6E0F5", button: "E84A5F", "button-active": "FF7084", "button-disabled": "384560", "tab-active": "18233D", notification: "E84A5F", "notification-error": "FF5C6C", misc: "26324F" },
    Feuerwerk:      { text: "F5F3FF", subtext: "A8A6C8", main: "05060F", sidebar: "04050C", player: "04050C", card: "12142A", shadow: "000000", "selected-row": "DEDCF5", button: "FFC94D", "button-active": "FFD97E", "button-disabled": "393B58", "tab-active": "171A35", notification: "FFC94D", "notification-error": "FF5C6C", misc: "25284A" },
    Mondsee:        { text: "E8EEFF", subtext: "98A4C2", main: "050A18", sidebar: "040814", player: "040814", card: "101A33", shadow: "000000", "selected-row": "D2DCF5", button: "9CC4FF", "button-active": "BFD8FF", "button-disabled": "333E5A", "tab-active": "15203D", notification: "9CC4FF", "notification-error": "FF6B7F", misc: "222E50" },
    Herbst:         { text: "FFF1E6", subtext: "C9AE98", main: "140A06", sidebar: "100805", player: "100805", card: "26160E", shadow: "000000", "selected-row": "F5DCC6", button: "FF8A3D", "button-active": "FFA866", "button-disabled": "4A3428", "tab-active": "2C1A10", notification: "FF8A3D", "notification-error": "FF5050", misc: "3D2618" },
    Gewitter:       { text: "E8EDF5", subtext: "97A2B5", main: "080B12", sidebar: "06090F", player: "06090F", card: "141A26", shadow: "000000", "selected-row": "D0D8E8", button: "8FB8FF", "button-active": "B3CEFF", "button-disabled": "323B4D", "tab-active": "182032", notification: "8FB8FF", "notification-error": "FF6370", misc: "252E40" },
    Cyberpunk:      { text: "F2EAFF", subtext: "A99BC9", main: "0A0414", sidebar: "08030F", player: "08030F", card: "1A0B2E", shadow: "000000", "selected-row": "E5D5FF", button: "00F0FF", "button-active": "66F6FF", "button-disabled": "3A2A55", "tab-active": "220E3C", notification: "FF2BD6", "notification-error": "FF4D6D", misc: "341A55" },
    Laternen:       { text: "FFF1E2", subtext: "C7AE9C", main: "120C1C", sidebar: "0E0916", player: "0E0916", card: "221830", shadow: "000000", "selected-row": "F5DEC8", button: "FFB04D", "button-active": "FFC67F", "button-disabled": "4A3A44", "tab-active": "281D36", notification: "FFB04D", "notification-error": "FF5C5C", misc: "3A2C44" },
    Orbit:          { text: "EDEBFF", subtext: "9C98C2", main: "06050F", sidebar: "05040C", player: "05040C", card: "13112A", shadow: "000000", "selected-row": "DAD6FF", button: "E0B07A", "button-active": "F0C896", "button-disabled": "33304F", "tab-active": "191634", notification: "E0B07A", "notification-error": "FF6B7F", misc: "262245" },
    Halloween:      { text: "FFF0E0", subtext: "C2A78F", main: "0E0710", sidebar: "0B050D", player: "0B050D", card: "1F1220", shadow: "000000", "selected-row": "F5DCC0", button: "FF8A1F", "button-active": "FFA552", "button-disabled": "47343C", "tab-active": "26162A", notification: "FF8A1F", "notification-error": "FF4D4D", misc: "38223A" },
    Fruehling:      { text: "FFF3F8", subtext: "C9AEC2", main: "17122A", sidebar: "130F23", player: "130F23", card: "251D3C", shadow: "000000", "selected-row": "F5DDEA", button: "FF9EC4", "button-active": "FFBFD8", "button-disabled": "4A3D5C", "tab-active": "2B2244", notification: "8FE3A0", "notification-error": "FF5C6C", misc: "3A2F55" },
    Strand:         { text: "FFF4EA", subtext: "D1B2A4", main: "1C1226", sidebar: "170F20", player: "170F20", card: "2C1E36", shadow: "000000", "selected-row": "F8E0CC", button: "FF9D5C", "button-active": "FFB884", "button-disabled": "4E3A48", "tab-active": "33233F", notification: "52D6D0", "notification-error": "FF5C5C", misc: "40304E" },
    Valentin:       { text: "FFEFF4", subtext: "D2A4B6", main: "16061A", sidebar: "120515", player: "120515", card: "2A0E2C", shadow: "000000", "selected-row": "FBD2E0", button: "FF4D7D", "button-active": "FF7A9C", "button-disabled": "4F2A42", "tab-active": "321236", notification: "FF4D7D", "notification-error": "FF3B3B", misc: "461A44" },
    AnimeNacht:     { text: "EEEBFF", subtext: "A6A1CC", main: "080A1F", sidebar: "06081A", player: "06081A", card: "15183A", shadow: "000000", "selected-row": "DCD8FF", button: "B89CFF", "button-active": "CFBCFF", "button-disabled": "34375C", "tab-active": "1B1E46", notification: "FF8CC8", "notification-error": "FF5C7A", misc: "282B55" },
    AnimeAbend:     { text: "FFF2EA", subtext: "D3B0A8", main: "1A1226", sidebar: "150F20", player: "150F20", card: "2A1D36", shadow: "000000", "selected-row": "F8DCCF", button: "FF9C7A", "button-active": "FFB89E", "button-disabled": "4D3A4A", "tab-active": "31223F", notification: "FFC46B", "notification-error": "FF5C5C", misc: "40304E" },
    AnimeRegen:     { text: "F5EDE6", subtext: "B8A99C", main: "130D10", sidebar: "0F0A0C", player: "0F0A0C", card: "221A1C", shadow: "000000", "selected-row": "EBDCCF", button: "FFB46B", "button-active": "FFC98F", "button-disabled": "463A36", "tab-active": "2A2022", notification: "FFB46B", "notification-error": "FF5C5C", misc: "382C2C" },
    Hanabi:         { text: "FFF0F6", subtext: "C8A8BC", main: "0A0612", sidebar: "08050F", player: "08050F", card: "1A1026", shadow: "000000", "selected-row": "F5D6E6", button: "FF8CC8", "button-active": "FFAED9", "button-disabled": "43304E", "tab-active": "22142E", notification: "FFC94D", "notification-error": "FF4D6D", misc: "33204A" },
    Advent:         { text: "FFF1E0", subtext: "C4A98A", main: "120B07", sidebar: "0E0805", player: "0E0805", card: "231710", shadow: "000000", "selected-row": "F5DEC2", button: "FFA94D", "button-active": "FFC27F", "button-disabled": "4A3A2C", "tab-active": "2A1B12", notification: "FFA94D", "notification-error": "FF5454", misc: "3A281C" },
  };

  const DEFAULTS = { scheme: "Midnight", background: "gradient" };

  const read = (key, fallback) => {
    try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, value); } catch { /* storage unavailable: choice just won't persist */ }
  };

  function hexToRgb(hex) {
    const n = parseInt(hex, 16);
    return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
  }

  function applyScheme(name) {
    const scheme = SCHEMES[name] ?? SCHEMES[DEFAULTS.scheme];
    const root = document.documentElement.style;
    for (const [key, hex] of Object.entries(scheme)) {
      root.setProperty(`--spice-${key}`, `#${hex}`);
      root.setProperty(`--spice-rgb-${key}`, hexToRgb(hex));
    }
  }

  function isSafeImageUrl(url) {
    try {
      return new URL(url).protocol === "https:";
    } catch {
      return false;
    }
  }

  // =====================================================================
  //  Drawing helpers
  // =====================================================================
  const TAU = Math.PI * 2;
  const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
  const pick = (list) => list[(Math.random() * list.length) | 0];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function gauss() {
    let u = 0, v = 0;
    while (!u) u = Math.random();
    while (!v) v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
  }

  function vgrad(g, y0, y1, stops) {
    const gr = g.createLinearGradient(0, y0, 0, y1);
    for (const [o, c] of stops) gr.addColorStop(o, c);
    return gr;
  }

  function radial(g, x, y, r, rgb, a) {
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${rgb},${a})`);
    gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Square sprite with a radial alpha falloff; drawn scaled, so 64px is plenty for soft glows.
  function glowSprite(rgb, stops = [[0, 1], [0.2, 0.55], [0.5, 0.15], [1, 0]], size = 64) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d");
    const r = size / 2;
    const gr = g.createRadialGradient(r, r, 0, r, r, r);
    for (const [o, a] of stops) gr.addColorStop(o, `rgba(${rgb},${a})`);
    g.fillStyle = gr;
    g.fillRect(0, 0, size, size);
    return c;
  }

  // Midpoint-displacement ridge: 257 values in about [-1, 1].
  function ridge(rough = 0.55) {
    const n = 256;
    const p = new Float32Array(n + 1);
    p[0] = rnd(-1, 1);
    p[n] = rnd(-1, 1);
    for (let size = n, a = 1; size > 1; size /= 2, a *= rough) {
      for (let i = size / 2; i < n; i += size) p[i] = (p[i - size / 2] + p[i + size / 2]) / 2 + rnd(-a, a);
    }
    let lo = Infinity, hi = -Infinity;
    for (const v of p) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    for (let i = 0; i <= n; i++) p[i] = (p[i] - lo) / (hi - lo || 1);
    return p; // normalized to 0..1
  }
  const ridgeAt = (p, u) => {
    const f = clamp(u, 0, 1) * (p.length - 1);
    const i = Math.floor(f);
    const k = f - i;
    return p[i] * (1 - k) + p[Math.min(i + 1, p.length - 1)] * k;
  };
  // Filled ridge from x0 to x1 (defaults: the visible width plus 2px).
  function fillRidge(g, w, h, p, base, amp, fill, shape, x0 = -2, x1 = w + 2) {
    g.beginPath();
    g.moveTo(x0, h + 60);
    for (let i = 0; i < p.length; i++) {
      const u = i / (p.length - 1);
      g.lineTo(x0 + u * (x1 - x0), base - amp * p[i] * (shape ? shape(u) : 1));
    }
    g.lineTo(x1, h + 60);
    g.closePath();
    g.fillStyle = fill;
    g.fill();
  }

  // Fir tree silhouette standing on (x, y), h tall.
  function fir(g, x, y, h) {
    const w = h * 0.42;
    const tiers = 7;
    const tierY = (i) => y - h + h * 0.9 * (i / tiers);
    const tierW = (i) => (w * (0.18 + 0.82 * (i / tiers))) / 2;
    g.beginPath();
    g.moveTo(x, y - h);
    for (let i = 1; i <= tiers; i++) {
      g.lineTo(x + tierW(i), tierY(i));
      if (i < tiers) g.lineTo(x + tierW(i) * 0.38, tierY(i) - h * 0.015);
    }
    g.lineTo(x + w * 0.05, tierY(tiers));
    g.lineTo(x + w * 0.05, y);
    g.lineTo(x - w * 0.05, y);
    g.lineTo(x - w * 0.05, tierY(tiers));
    for (let i = tiers; i >= 1; i--) {
      if (i < tiers) g.lineTo(x - tierW(i) * 0.38, tierY(i) - h * 0.015);
      g.lineTo(x - tierW(i), tierY(i));
    }
    g.closePath();
    g.fill();
  }

  // Twinkling star field shared by the night scenes.
  const STAR_COLORS = ["255,255,255", "200,215,255", "255,232,205", "175,195,255"];
  function makeStars(env, count, maxY = env.h) {
    const stars = [];
    for (let i = 0; i < count; i++) {
      const big = Math.pow(Math.random(), 5);
      stars.push({
        x: rnd(env.w),
        y: rnd(maxY),
        r: (0.55 + big * 2.1) * Math.max(env.S, 0.8),
        b: clamp(0.25 + big * 0.9 + rnd(0, 0.35), 0, 1),
        tw: rnd(0.15, 0.7),
        sp: rnd(0.6, 2.8),
        ph: rnd(TAU),
        c: Math.random() < 0.7 ? 0 : (1 + Math.random() * 3) | 0,
      });
    }
    return stars.sort((a, b) => a.c - b.c);
  }
  const STAR_GLOW = glowSprite("210,225,255", [[0, 0.9], [0.15, 0.4], [0.45, 0.08], [1, 0]]);
  function drawStars(ctx, stars, t, gain = 1) {
    let cur = -1;
    for (const s of stars) {
      if (s.c !== cur) { cur = s.c; ctx.fillStyle = `rgb(${STAR_COLORS[cur]})`; }
      const a = s.b * gain * (1 - s.tw * (0.5 + 0.5 * Math.sin(t * s.sp + s.ph)));
      ctx.globalAlpha = a;
      if (s.r > 1.5) {
        const R = s.r * 4;
        ctx.drawImage(STAR_GLOW, s.x - R, s.y - R, R * 2, R * 2);
      }
      ctx.fillRect(s.x - s.r / 2, s.y - s.r / 2, s.r, s.r);
    }
    ctx.globalAlpha = 1;
  }

  // Shooting stars: spawnMeteor adds one (optionally delayed by `delay` frames), drawMeteors moves and draws them.
  function spawnMeteor(env, list, delay = 0) {
    const { w, h, S } = env;
    const k = Math.max(S, 0.6);
    const dir = Math.random() < 0.5 ? -1 : 1;
    const sp = rnd(9, 15) * k;
    const ang = rnd(0.35, 0.7);
    list.push({ x: rnd(w * 0.15, w * 0.85), y: rnd(0, h * 0.35), vx: Math.cos(ang) * sp * dir, vy: Math.sin(ang) * sp, life: -delay, max: rnd(35, 60), len: rnd(110, 220) * k });
  }
  function drawMeteors(ctx, env, list, dt, ox = 0, oy = 0) {
    const k = Math.max(env.S, 0.6);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for (let i = list.length - 1; i >= 0; i--) {
      const m = list[i];
      m.life += dt;
      if (m.life < 0) continue;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.life > m.max) { list.splice(i, 1); continue; }
      const a = Math.sin((m.life / m.max) * Math.PI);
      const v = Math.hypot(m.vx, m.vy);
      const L = m.len * Math.min(1, m.life / 12);
      const x = m.x + ox, y = m.y + oy;
      const tx = x - (m.vx / v) * L, ty = y - (m.vy / v) * L;
      const gr = ctx.createLinearGradient(x, y, tx, ty);
      gr.addColorStop(0, `rgba(255,255,255,${a})`);
      gr.addColorStop(0.3, `rgba(190,210,255,${a * 0.45})`);
      gr.addColorStop(1, "rgba(150,180,255,0)");
      ctx.strokeStyle = gr;
      ctx.lineWidth = 1.6 * Math.max(k, 0.7);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.globalAlpha = a;
      const R = 7 * k;
      ctx.drawImage(STAR_GLOW, x - R, y - R, R * 2, R * 2);
      ctx.globalAlpha = 1;
    }
    ctx.globalCompositeOperation = "source-over";
  }

  // Snowfall shared by the winter scenes: three depths, sway, slowly changing wind.
  const FLAKE = glowSprite("255,255,255", [[0, 1], [0.35, 0.8], [0.7, 0.2], [1, 0]], 32);
  function makeSnow(env, div = 3500) {
    return Array.from({ length: Math.round((env.w * env.h) / div) }, () => {
      const d = Math.pow(Math.random(), 1.6);
      return { x: rnd(env.w), y: rnd(env.h), d, r: (0.8 + d * 2.6) * Math.max(env.S, 0.6), vy: 0.25 + d * 1.1, sw: rnd(0.2, 0.6) * (0.4 + d), sp: rnd(0.4, 1.2), ph: rnd(TAU), a: 0.35 + d * 0.6 };
    });
  }
  function drawSnow(ctx, env, flakes, dt, t) {
    const { w, h } = env;
    const wind = 0.25 + Math.sin(t * 0.13) * 0.25;
    for (const f of flakes) {
      f.y += f.vy * dt;
      f.x += (Math.sin(t * f.sp + f.ph) * f.sw + wind * (0.3 + f.d)) * dt;
      if (f.y > h + 6) { f.y = -6; f.x = rnd(w); }
      if (f.x > w + 6) f.x = -6; else if (f.x < -6) f.x = w + 6;
      ctx.globalAlpha = f.a;
      ctx.drawImage(FLAKE, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
    }
    ctx.globalAlpha = 1;
  }

  // Five-pointed star path centered on (x, y).
  function starPath(g, x, y, r, inner = 0.45, rot = -Math.PI / 2) {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = rot + (i * Math.PI) / 5;
      const rr = i % 2 ? r * inner : r;
      g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    g.closePath();
  }

  // Lit Advent candles for a date: one more each Advent Sunday; outside Advent all four burn.
  function adventCandlesLit(now = new Date()) {
    const y = now.getFullYear();
    const xmas = new Date(y, 11, 25);
    const fourth = new Date(y, 11, 25 - (xmas.getDay() || 7));
    const day = new Date(y, now.getMonth(), now.getDate());
    let lit = 0;
    for (let k = 1; k <= 4; k++) {
      const sunday = new Date(fourth);
      sunday.setDate(fourth.getDate() - (4 - k) * 7);
      if (day >= sunday) lit = k;
    }
    return lit || 4;
  }

  // =====================================================================
  //  Scenes. Each one: { label, dim?, resolution?, warm?, create(ctx, env) -> { resize(), draw(dt, t) } }
  //  env.w / env.h: size in scene units, env.S: size factor (1 ~ 1300x1300 px), env.layer(): offscreen canvas.
  //  dt: elapsed time in 60-fps frames, t: seconds since start.
  // =====================================================================
  const SCENES = {};

  // ---- Sternennacht: Milky Way, twinkling stars, shooting stars, mountains ----
  SCENES.stars = {
    label: "Sternennacht",
    dim: 0.06,
    create(ctx, env) {
      let sky, land, stars, meteors, nextMeteor;
      return {
        resize() {
          const { w, h, S } = env;
          sky = env.layer();
          const g = sky.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#02030b"], [0.45, "#060b20"], [0.8, "#0e1738"], [1, "#1a2350"]]);
          g.fillRect(0, 0, w, h);
          // Milky Way: a soft band across the sky with dense dust stars and dark lanes.
          const ax = -w * 0.05, ay = h * 0.92, bx = w * 1.05, by = h * 0.02;
          const len = Math.hypot(bx - ax, by - ay);
          const nx = -(by - ay) / len, ny = (bx - ax) / len;
          const along = (s, off) => [ax + (bx - ax) * s + nx * off, ay + (by - ay) * s + ny * off];
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < 90; i++) {
            const [x, y] = along(Math.random(), gauss() * len * 0.045);
            radial(g, x, y, len * rnd(0.03, 0.09), pick(["110,130,255", "170,130,255", "255,190,225", "140,190,255"]), rnd(0.04, 0.09));
          }
          const dust = (w * h) / 260;
          for (let i = 0; i < dust; i++) {
            const [x, y] = along(Math.random(), gauss() * len * 0.055);
            const r = rnd(0.4, 1.1);
            g.fillStyle = `rgba(235,235,255,${rnd(0.05, 0.4).toFixed(2)})`;
            g.fillRect(x, y, r, r);
          }
          g.globalCompositeOperation = "source-over";
          for (let i = 0; i < 30; i++) {
            const [x, y] = along(Math.random(), gauss() * len * 0.012);
            radial(g, x, y, len * rnd(0.012, 0.04), "3,4,14", rnd(0.15, 0.35));
          }
          // Horizon glow behind the mountains.
          const hg = g.createLinearGradient(0, h * 0.7, 0, h);
          hg.addColorStop(0, "rgba(60,80,170,0)");
          hg.addColorStop(1, "rgba(80,100,190,0.22)");
          g.fillStyle = hg;
          g.fillRect(0, h * 0.7, w, h * 0.3);

          land = env.layer();
          fillRidge(land.g, w, h, ridge(0.58), h * 0.9, h * 0.16, "#0a1030", (u) => 0.55 + 0.45 * Math.sin(u * Math.PI * 1.3 + 0.4));
          fillRidge(land.g, w, h, ridge(0.52), h * 0.97, h * 0.11, "#03050d");

          stars = makeStars(env, Math.round((w * h) / 1500), h * 0.92);
          meteors = [];
          nextMeteor = 2;
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(sky.c, 0, 0, w, h);
          drawStars(ctx, stars, t);
          if (t > nextMeteor) {
            nextMeteor = t + rnd(3.5, 9);
            spawnMeteor(env, meteors);
          }
          drawMeteors(ctx, env, meteors, dt);
          ctx.drawImage(land.c, 0, 0, w, h);
        },
        // New song: a small shower of shooting stars.
        event() {
          for (let i = 0; i < 4; i++) spawnMeteor(env, meteors, i * 9);
        },
      };
    },
  };

  // ---- Nordlicht: moving aurora curtains over a fir forest ----
  SCENES.aurora = {
    label: "Nordlicht",
    dim: 0.05,
    create(ctx, env) {
      let sky, land, low, stars, ribbons, flareAt = -100;
      const strip = (stops) => {
        const c = document.createElement("canvas");
        c.width = 2;
        c.height = 256;
        const g = c.getContext("2d");
        g.fillStyle = vgrad(g, 0, 256, stops);
        g.fillRect(0, 0, 2, 256);
        return c;
      };
      const STRIPS = [
        strip([[0, "rgba(160,80,255,0)"], [0.35, "rgba(150,90,255,0.14)"], [0.72, "rgba(60,255,170,0.42)"], [0.93, "rgba(140,255,205,0.95)"], [1, "rgba(140,255,205,0)"]]),
        strip([[0, "rgba(60,120,255,0)"], [0.4, "rgba(60,160,255,0.12)"], [0.75, "rgba(40,230,210,0.4)"], [0.94, "rgba(150,255,240,0.9)"], [1, "rgba(150,255,240,0)"]]),
        strip([[0, "rgba(255,80,180,0)"], [0.45, "rgba(255,90,170,0.12)"], [0.8, "rgba(120,255,160,0.35)"], [0.95, "rgba(190,255,200,0.8)"], [1, "rgba(190,255,200,0)"]]),
      ];
      return {
        resize() {
          const { w, h } = env;
          sky = env.layer();
          let g = sky.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#010309"], [0.5, "#021019"], [0.85, "#06222b"], [1, "#0b3236"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.5, h * 1.05, Math.max(w, h) * 0.6, "40,200,150", 0.12);

          land = env.layer();
          g = land.g;
          const far = ridge(0.5);
          fillRidge(g, w, h, far, h * 0.9, h * 0.06, "#03110f");
          g.fillStyle = "#03110f";
          for (let x = -10; x < w + 10; x += rnd(6, 16)) fir(g, x, h * 0.9 - h * 0.06 * ridgeAt(far, x / w) + 2, h * rnd(0.05, 0.1));
          g.fillStyle = "#010504";
          g.fillRect(0, h * 0.965, w, h);
          for (let x = -10; x < w + 10; x += rnd(14, 34)) fir(g, x, h * 0.975, h * rnd(0.08, 0.17));

          low = env.layer(w, h, env.px / 3);
          stars = makeStars(env, Math.round((w * h) / 2200), h * 0.9);
          ribbons = [0, 1, 2, 3].map((i) => ({
            y: h * rnd(0.22, 0.48),
            amp: h * rnd(0.04, 0.09),
            len: h * rnd(0.22, 0.4),
            f1: rnd(0.8, 2), f2: rnd(2.5, 4.5), f3: rnd(1.5, 3.5),
            s1: rnd(0.08, 0.2), s2: rnd(0.12, 0.3), s3: rnd(0.15, 0.35),
            p: rnd(TAU),
            a: rnd(0.45, 0.8),
            c: i % STRIPS.length,
          }));
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(sky.c, 0, 0, w, h);
          drawStars(ctx, stars, t, 0.8);

          const g = low.g;
          g.globalCompositeOperation = "source-over";
          g.clearRect(0, 0, w, h);
          g.globalCompositeOperation = "lighter";
          const step = Math.max(3, w / 320);
          const flare = 1 + 0.9 * Math.exp(-(t - flareAt) * 0.7);
          for (const r of ribbons) {
            for (let x = -step; x < w + step; x += step) {
              const u = x / w;
              const y = r.y + Math.sin(u * r.f1 * TAU + t * r.s1 + r.p) * r.amp + Math.sin(u * r.f2 * TAU - t * r.s2) * r.amp * 0.45;
              const glow = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(u * r.f3 * TAU + t * r.s3 + r.p * 2), 2);
              const rays = 0.7 + 0.3 * Math.sin(x * 0.11 + t * 0.6 + r.p) * Math.sin(x * 0.037 - t * 0.4);
              const hh = r.len * (0.6 + 0.4 * Math.sin(u * r.f2 * 5 + t * r.s1 * 3));
              g.globalAlpha = clamp(glow * rays * r.a * flare, 0, 1);
              g.drawImage(STRIPS[r.c], x, y - hh, step + 1, hh);
            }
          }
          g.globalAlpha = 1;
          ctx.globalCompositeOperation = "lighter";
          ctx.drawImage(low.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "source-over";
          ctx.drawImage(land.c, 0, 0, w, h);
        },
        event(name, t) { flareAt = t; },
      };
    },
  };

  // ---- Galaxie: slowly turning nebula clouds with bright stars ----
  SCENES.nebula = {
    label: "Galaxie",
    dim: 0.25,
    create(ctx, env) {
      let tex1, tex2, size, stars, bright;
      const SPIKE = (() => {
        const c = glowSprite("230,220,255", [[0, 1], [0.08, 0.6], [0.3, 0.1], [1, 0]], 128);
        const g = c.getContext("2d");
        g.globalCompositeOperation = "lighter";
        for (const [dx, dy] of [[1, 0], [0, 1]]) {
          const gr = g.createLinearGradient(64 - dx * 64, 64 - dy * 64, 64 + dx * 64, 64 + dy * 64);
          gr.addColorStop(0, "rgba(220,220,255,0)");
          gr.addColorStop(0.5, "rgba(240,240,255,0.9)");
          gr.addColorStop(1, "rgba(220,220,255,0)");
          g.fillStyle = gr;
          if (dx) g.fillRect(0, 63, 128, 2); else g.fillRect(63, 0, 2, 128);
        }
        return c;
      })();
      function nebula(palette, blobs, spread) {
        const l = env.layer(size, size, Math.max(env.px * 0.3, 360 / size));
        const g = l.g;
        const c = size / 2;
        g.globalCompositeOperation = "lighter";
        for (let arm = 0; arm < 3; arm++) {
          const a0 = rnd(TAU);
          for (let i = 0; i < blobs; i++) {
            const s = Math.random();
            const ang = a0 + s * 2.6;
            const rad = size * (0.04 + s * spread);
            const x = c + Math.cos(ang) * rad + gauss() * size * 0.035;
            const y = c + Math.sin(ang) * rad * 0.62 + gauss() * size * 0.035;
            radial(g, x, y, size * rnd(0.03, 0.12) * (1.2 - s * 0.5), pick(palette), rnd(0.05, 0.13));
          }
        }
        radial(g, c, c, size * 0.1, "255,200,235", 0.08);
        // Dark dust: many faint, wide patches so the clouds get structure without round holes.
        g.globalCompositeOperation = "source-over";
        for (let i = 0; i < blobs * 1.2; i++) {
          const ang = rnd(TAU);
          const rad = size * rnd(0.03, spread);
          radial(g, c + Math.cos(ang) * rad, c + Math.sin(ang) * rad * 0.62, size * rnd(0.03, 0.09), "5,2,13", rnd(0.08, 0.2));
        }
        return l;
      }
      return {
        resize() {
          const { w, h } = env;
          size = Math.hypot(w, h) * 1.05;
          tex1 = nebula(["255,70,170", "170,80,255", "90,120,255", "255,120,200", "60,200,230"], 70, 0.38);
          tex2 = nebula(["80,60,200", "140,60,220", "40,120,220"], 45, 0.5);
          stars = makeStars(env, Math.round((w * h) / 1400));
          bright = Array.from({ length: Math.max(3, Math.round((w * h) / 220000)) }, () => ({ x: rnd(w), y: rnd(h), r: rnd(8, 16) * Math.max(env.S, 0.6), ph: rnd(TAU) }));
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.fillStyle = "#05020d";
          ctx.fillRect(0, 0, w, h);
          ctx.save();
          ctx.translate(w * 0.58, h * 0.45);
          ctx.rotate(t * 0.004);
          ctx.globalAlpha = 0.8;
          ctx.drawImage(tex2.c, -size / 2, -size / 2, size, size);
          ctx.rotate(-t * 0.011);
          ctx.globalAlpha = 1;
          ctx.drawImage(tex1.c, -size / 2, -size / 2, size, size);
          ctx.restore();
          drawStars(ctx, stars, t);
          ctx.globalCompositeOperation = "lighter";
          for (const b of bright) {
            ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 0.9 + b.ph);
            ctx.drawImage(SPIKE, b.x - b.r * 2, b.y - b.r * 2, b.r * 4, b.r * 4);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        },
      };
    },
  };

  // ---- Synthwave: striped sunset sun, neon mountains, endless grid ----
  SCENES.synthwave = {
    label: "Synthwave",
    dim: 0.2,
    create(ctx, env) {
      let back, stars, horizon, vgradient;
      return {
        resize() {
          const { w, h } = env;
          horizon = h * 0.6;
          back = env.layer();
          const g = back.g;
          g.fillStyle = vgrad(g, 0, horizon, [[0, "#07011a"], [0.45, "#260a4b"], [0.8, "#7a1a6e"], [1, "#ff4f7b"]]);
          g.fillRect(0, 0, w, horizon);
          // Sun with horizontal cuts.
          const R = Math.min(w, h) * 0.2;
          const cx = w / 2, cy = horizon - R * 0.45;
          radial(g, cx, cy, R * 2.6, "255,60,150", 0.28);
          const sun = env.layer(R * 2, R * 2);
          const sg = sun.g;
          sg.fillStyle = vgrad(sg, 0, R * 2, [[0, "#ffe27a"], [0.5, "#ff9a4d"], [1, "#ff2e88"]]);
          sg.beginPath();
          sg.arc(R, R, R, 0, TAU);
          sg.fill();
          sg.globalCompositeOperation = "destination-out";
          // Cuts in the visible lower half, getting thicker towards the horizon.
          for (let i = 0; i < 8; i++) {
            const y = R * 0.62 + i * R * 0.115;
            sg.fillRect(0, y, R * 2, R * (0.015 + i * 0.011));
          }
          g.drawImage(sun.c, cx - R, cy - R, R * 2, R * 2);
          // Mountains: low in the middle so the sun stays free.
          const side = (u) => 0.2 + 0.8 * Math.pow(Math.abs(u * 2 - 1), 1.4);
          const m1 = ridge(0.5), m2 = ridge(0.55);
          fillRidge(g, w, horizon, m1, horizon, h * 0.2, "#2a0b4a", side);
          g.strokeStyle = "rgba(255,70,200,0.55)";
          g.lineWidth = 1.5;
          g.beginPath();
          for (let i = 0; i < m1.length; i++) { const u = i / (m1.length - 1); g.lineTo(u * w, horizon - h * 0.2 * m1[i] * side(u)); }
          g.stroke();
          fillRidge(g, w, horizon, m2, horizon, h * 0.1, "#150427", side);
          g.strokeStyle = "rgba(45,226,230,0.45)";
          g.beginPath();
          for (let i = 0; i < m2.length; i++) { const u = i / (m2.length - 1); g.lineTo(u * w, horizon - h * 0.1 * m2[i] * side(u)); }
          g.stroke();
          // Ground.
          g.fillStyle = vgrad(g, horizon, h, [[0, "#1d0533"], [1, "#05000d"]]);
          g.fillRect(0, horizon, w, h - horizon);
          const hl = g.createLinearGradient(0, horizon - 6, 0, horizon + 30);
          hl.addColorStop(0, "rgba(255,80,200,0)");
          hl.addColorStop(0.2, "rgba(255,80,200,0.55)");
          hl.addColorStop(1, "rgba(255,80,200,0)");
          g.fillStyle = hl;
          g.fillRect(0, horizon - 6, w, 36);

          stars = makeStars(env, Math.round((w * h) / 4000), horizon * 0.6);
          vgradient = ctx.createLinearGradient(0, horizon, 0, h);
          vgradient.addColorStop(0, "rgba(255,46,196,0)");
          vgradient.addColorStop(0.35, "rgba(255,46,196,0.45)");
          vgradient.addColorStop(1, "rgba(255,46,196,0.95)");
        },
        draw(dt, t) {
          const { w, h, S } = env;
          ctx.drawImage(back.c, 0, 0, w, h);
          drawStars(ctx, stars, t, 0.7);
          const K = h * 1.04 - horizon;
          const cx = w / 2;
          const off = (t * 0.55) % 1;
          ctx.globalCompositeOperation = "lighter";
          for (const pass of [[3.5, 0.16], [1.2, 0.75]]) {
            const lw = pass[0] * Math.max(S, 0.6);
            ctx.lineWidth = lw;
            // Lines running into the distance.
            ctx.strokeStyle = vgradient;
            ctx.globalAlpha = pass[1];
            ctx.beginPath();
            for (let i = -26; i <= 26; i++) {
              ctx.moveTo(cx + i * w * 0.004, horizon);
              ctx.lineTo(cx + i * w * 0.11, h * 1.04);
            }
            ctx.stroke();
            // Cross lines moving towards the viewer.
            for (let i = 0; i < 30; i++) {
              const z = i + 1 - off;
              if (z < 0.6) continue;
              const y = horizon + K / z;
              if (y > h + 4) continue;
              const fade = clamp((y - horizon) / (K * 0.25), 0, 1);
              ctx.globalAlpha = pass[1] * fade;
              ctx.strokeStyle = "rgba(255,46,196,0.95)";
              ctx.beginPath();
              ctx.moveTo(0, y);
              ctx.lineTo(w, y);
              ctx.stroke();
            }
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        },
      };
    },
  };

  // ---- Regennacht: rain in front of a blurred city at night, distant lightning ----
  SCENES.rain = {
    label: "Regennacht",
    dim: 0.04,
    create(ctx, env) {
      let bg, layers, flashAt, nextFlash, lastT = 0;
      return {
        resize() {
          const { w, h, S } = env;
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#04060c"], [0.55, "#0a1020"], [1, "#141d33"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.5, h * 0.95, w * 0.6, "255,150,90", 0.08);
          // Skyline with lit windows.
          let x = -10;
          while (x < w + 10) {
            const bw = rnd(30, 95) * Math.max(S, 0.6);
            const bh = h * rnd(0.1, 0.38);
            const top = h - bh;
            g.fillStyle = "#05070d";
            g.fillRect(x, top, bw - 2, bh);
            const ws = 5 * Math.max(S, 0.6);
            for (let wy = top + ws; wy < h - ws; wy += ws * 2.2) {
              for (let wx = x + ws * 0.8; wx < x + bw - ws * 1.5; wx += ws * 1.9) {
                if (Math.random() < 0.28) {
                  g.fillStyle = `rgba(${pick(["255,205,140", "255,225,170", "170,210,255"])},${rnd(0.12, 0.55).toFixed(2)})`;
                  g.fillRect(wx, wy, ws * 0.9, ws * 1.2);
                }
              }
            }
            x += bw;
          }
          // Mist over the city, then out-of-focus lights on the "glass".
          g.fillStyle = vgrad(g, h * 0.55, h, [[0, "rgba(20,30,55,0)"], [1, "rgba(25,35,60,0.45)"]]);
          g.fillRect(0, h * 0.55, w, h * 0.45);
          g.globalCompositeOperation = "lighter";
          const n = Math.round((w * h) / 14000);
          for (let i = 0; i < n; i++) {
            const r = rnd(4, 30) * Math.max(S, 0.6);
            radial(g, rnd(w), h * rnd(0.55, 1), r, pick(["255,190,110", "255,140,80", "120,200,255", "255,110,160", "255,230,170"]), rnd(0.08, 0.3));
          }
          g.globalCompositeOperation = "source-over";

          const k = Math.max(S, 0.6);
          const mk = (div, len, spd, lw, a) => ({
            lw: lw * k, a,
            drops: Array.from({ length: Math.round((w * h) / div) }, () => ({ x: rnd(-w * 0.2, w), y: rnd(-h, h), l: rnd(len[0], len[1]) * k, v: rnd(spd[0], spd[1]) * k })),
          });
          layers = [mk(6000, [8, 14], [8, 11], 0.7, 0.22), mk(10000, [14, 24], [13, 17], 1.0, 0.34), mk(26000, [24, 38], [19, 25], 1.4, 0.46)];
          flashAt = -10;
          nextFlash = rnd(8, 20);
        },
        draw(dt, t) {
          const { w, h } = env;
          const wind = 0.16;
          ctx.drawImage(bg.c, 0, 0, w, h);
          ctx.lineCap = "round";
          for (const L of layers) {
            ctx.strokeStyle = `rgba(175,195,235,${L.a})`;
            ctx.lineWidth = L.lw;
            ctx.beginPath();
            for (const d of L.drops) {
              d.y += d.v * dt;
              d.x += d.v * wind * dt;
              if (d.y - d.l > h) { d.y = -rnd(0, h * 0.3); d.x = rnd(-w * 0.2, w); }
              ctx.moveTo(d.x, d.y);
              ctx.lineTo(d.x - wind * d.l, d.y - d.l);
            }
            ctx.stroke();
          }
          if (t > nextFlash) { flashAt = t; nextFlash = t + rnd(18, 45); }
          lastT = t;
          const f = t - flashAt;
          if (f < 0.8) {
            const a = 0.11 * Math.exp(-f * 14) + (f > 0.17 ? 0.08 * Math.exp(-(f - 0.17) * 9) : 0);
            ctx.fillStyle = `rgba(200,215,255,${a})`;
            ctx.fillRect(0, 0, w, h);
          }
        },
        event() { nextFlash = lastT; },
      };
    },
  };

  // ---- Winternacht: snowfall, moon, snowy hills with firs ----
  SCENES.snow = {
    label: "Winternacht",
    dim: 0.06,
    create(ctx, env) {
      let bg, flakes;
      return {
        resize() {
          const { w, h, S } = env;
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#050b18"], [0.55, "#0c1a30"], [1, "#1a2e4d"]]);
          g.fillRect(0, 0, w, h);
          const mx = w * 0.8, my = h * 0.2, mr = Math.min(w, h) * 0.055;
          radial(g, mx, my, mr * 7, "190,215,255", 0.16);
          radial(g, mx, my, mr * 2.2, "220,235,255", 0.25);
          const mg = g.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, mr * 0.1, mx, my, mr);
          mg.addColorStop(0, "#f6f9ff");
          mg.addColorStop(1, "#c9d6ea");
          g.fillStyle = mg;
          g.beginPath();
          g.arc(mx, my, mr, 0, TAU);
          g.fill();
          for (let i = 0; i < 7; i++) {
            const a = rnd(TAU), d = rnd(0, mr * 0.65);
            g.fillStyle = "rgba(150,170,200,0.28)";
            g.beginPath();
            g.arc(mx + Math.cos(a) * d, my + Math.sin(a) * d, mr * rnd(0.08, 0.22), 0, TAU);
            g.fill();
          }
          for (const s of makeStars(env, Math.round((w * h) / 5000), h * 0.6)) {
            g.fillStyle = `rgba(220,230,255,${(s.b * 0.6).toFixed(2)})`;
            g.fillRect(s.x, s.y, s.r * 0.8, s.r * 0.8);
          }
          const far = ridge(0.55);
          fillRidge(g, w, h, far, h * 0.86, h * 0.1, vgrad(g, h * 0.76, h, [[0, "#1b2c48"], [1, "#0e1a2e"]]));
          g.fillStyle = "#0a1424";
          for (let x = -10; x < w + 10; x += rnd(10, 40)) fir(g, x, h * 0.86 - h * 0.1 * ridgeAt(far, x / w) + 3, h * rnd(0.04, 0.09));
          const near = ridge(0.45);
          fillRidge(g, w, h, near, h * 0.97, h * 0.08, vgrad(g, h * 0.89, h, [[0, "#2a3e5e"], [0.25, "#17263f"], [1, "#0b1424"]]));
          g.fillStyle = "#060c18";
          for (let x = -10; x < w + 10; x += rnd(60, 180) * Math.max(S, 0.5)) fir(g, x, h * 0.97 - h * 0.08 * ridgeAt(near, x / w) + 4, h * rnd(0.1, 0.2));

          flakes = makeSnow(env, 3500);
        },
        draw(dt, t) {
          ctx.drawImage(bg.c, 0, 0, env.w, env.h);
          drawSnow(ctx, env, flakes, dt, t);
        },
      };
    },
  };

  // ---- Glühwürmchen: misty fir forest at night with blinking fireflies ----
  SCENES.fireflies = {
    label: "Glühwürmchen",
    dim: 0.03,
    create(ctx, env) {
      let bg, flies;
      const HALO = glowSprite("200,255,110", [[0, 0.9], [0.12, 0.5], [0.4, 0.12], [1, 0]]);
      const CORE = glowSprite("255,255,210", [[0, 1], [0.3, 0.6], [1, 0]], 16);
      return {
        resize() {
          const { w, h } = env;
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#010403"], [0.5, "#04100b"], [1, "#0a1d14"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.22, h * 0.08, Math.max(w, h) * 0.45, "140,190,160", 0.07);
          for (const s of makeStars(env, Math.round((w * h) / 9000), h * 0.35)) {
            g.fillStyle = `rgba(210,230,220,${(s.b * 0.5).toFixed(2)})`;
            g.fillRect(s.x, s.y, s.r * 0.8, s.r * 0.8);
          }
          const rows = [
            { base: 0.62, hh: [0.22, 0.38], gap: [8, 18], col: "#0c2117" },
            { base: 0.74, hh: [0.28, 0.46], gap: [14, 30], col: "#07160f" },
            { base: 0.86, hh: [0.26, 0.44], gap: [24, 52], col: "#030b07" },
            { base: 1.01, hh: [0.3, 0.55], gap: [90, 200], col: "#010302" },
          ];
          for (const r of rows) {
            g.fillStyle = r.col;
            g.fillRect(0, h * r.base - 2, w, h);
            for (let x = -20; x < w + 20; x += rnd(r.gap[0], r.gap[1]) * Math.max(env.S, 0.5)) fir(g, x, h * r.base, h * rnd(r.hh[0], r.hh[1]));
            g.fillStyle = vgrad(g, h * (r.base - 0.08), h * (r.base + 0.02), [[0, "rgba(130,180,150,0)"], [0.7, "rgba(130,180,150,0.07)"], [1, "rgba(130,180,150,0)"]]);
            g.fillRect(0, h * (r.base - 0.08), w, h * 0.1);
          }
          const n = clamp(Math.round((w * h) / 20000), 18, 95);
          flies = Array.from({ length: n }, () => ({ x: rnd(w), y: rnd(h * 0.3, h * 0.98), a: rnd(TAU), v: rnd(0.15, 0.45), sp: rnd(0.5, 1.4), ph: rnd(TAU), s: rnd(0.6, 1.4) }));
        },
        draw(dt, t) {
          const { w, h, S } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "lighter";
          for (const f of flies) {
            f.a += rnd(-0.09, 0.09) * dt;
            if (f.y < h * 0.3) f.a += 0.05 * dt * Math.sign(Math.sin(f.a));
            if (f.y > h * 0.98) f.a -= 0.05 * dt * Math.sign(Math.sin(f.a));
            f.x += Math.cos(f.a) * f.v * dt;
            f.y += Math.sin(f.a) * f.v * 0.7 * dt;
            if (f.x < -20) f.x = w + 20; else if (f.x > w + 20) f.x = -20;
            const blink = 0.06 + 0.94 * Math.pow(Math.max(0, Math.sin(t * f.sp + f.ph)), 3);
            const R = 22 * f.s * Math.max(S, 0.6);
            ctx.globalAlpha = blink * 0.85;
            ctx.drawImage(HALO, f.x - R, f.y - R, R * 2, R * 2);
            const r = 2.2 * f.s * Math.max(S, 0.6);
            ctx.globalAlpha = Math.min(1, blink * 1.3);
            ctx.drawImage(CORE, f.x - r, f.y - r, r * 2, r * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        },
      };
    },
  };

  // ---- Tiefsee: light shafts, rising bubbles, drifting particles, jellyfish ----
  SCENES.deepsea = {
    label: "Tiefsee",
    dim: 0.08,
    create(ctx, env) {
      let bg, rays, snow, bubbles, jellies;
      const JELLY = {
        "255,130,210": glowSprite("255,130,210"),
        "120,220,255": glowSprite("120,220,255"),
        "180,150,255": glowSprite("180,150,255"),
      };
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#0a4469"], [0.3, "#062b4b"], [0.7, "#021427"], [1, "#01060e"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.45, -h * 0.1, Math.max(w, h) * 0.55, "120,210,255", 0.15);
          rays = Array.from({ length: 8 }, () => ({ x: rnd(-w * 0.1, w * 1.1), top: rnd(30, 90) * k, bot: rnd(140, 320) * k, len: h * rnd(0.6, 1.05), sw: rnd(0.04, 0.12), sp: rnd(0.08, 0.2), ph: rnd(TAU), a: rnd(0.035, 0.08) }));
          snow = Array.from({ length: Math.round((w * h) / 3500) }, () => ({ x: rnd(w), y: rnd(h), r: rnd(0.5, 1.6) * k, vy: rnd(0.04, 0.18), ph: rnd(TAU), a: rnd(0.08, 0.35) }));
          bubbles = Array.from({ length: clamp(Math.round((w * h) / 50000), 8, 40) }, () => ({ x: rnd(w), y: rnd(h), r: rnd(1.5, 5) * k, vy: rnd(0.4, 1.2), ph: rnd(TAU) }));
          jellies = Array.from({ length: 3 }, (_, i) => ({ x: w * (0.2 + i * 0.3 + rnd(-0.08, 0.08)), y: rnd(h * 0.3, h), s: rnd(24, 44) * k, c: Object.keys(JELLY)[i], ph: rnd(TAU), drift: rnd(-0.08, 0.08) }));
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "lighter";
          for (const r of rays) {
            const ang = Math.sin(t * r.sp + r.ph) * r.sw;
            const x2 = r.x + Math.sin(ang) * r.len;
            const gr = ctx.createLinearGradient(r.x, 0, x2, r.len);
            gr.addColorStop(0, `rgba(170,230,255,${r.a})`);
            gr.addColorStop(1, "rgba(170,230,255,0)");
            ctx.fillStyle = gr;
            ctx.beginPath();
            ctx.moveTo(r.x - r.top / 2, -5);
            ctx.lineTo(r.x + r.top / 2, -5);
            ctx.lineTo(x2 + r.bot / 2, r.len);
            ctx.lineTo(x2 - r.bot / 2, r.len);
            ctx.closePath();
            ctx.fill();
          }
          ctx.fillStyle = "rgb(200,235,255)";
          for (const p of snow) {
            p.y += p.vy * dt;
            p.x += Math.sin(t * 0.3 + p.ph) * 0.08 * dt;
            if (p.y > h + 2) { p.y = -2; p.x = rnd(w); }
            ctx.globalAlpha = p.a;
            ctx.fillRect(p.x, p.y, p.r, p.r);
          }
          ctx.globalAlpha = 1;
          // Jellyfish: the bell pulses and pushes it upwards.
          for (const j of jellies) {
            const pulse = Math.sin(t * 1.5 + j.ph);
            j.y -= (0.12 + 0.35 * Math.max(0, -pulse)) * dt;
            j.x += j.drift * dt;
            if (j.y < -j.s * 4) { j.y = h + j.s * 2; j.x = rnd(w * 0.1, w * 0.9); }
            const rx = j.s * (1 + 0.09 * pulse), ry = j.s * (0.72 - 0.1 * pulse);
            ctx.globalAlpha = 0.22;
            ctx.drawImage(JELLY[j.c], j.x - j.s * 3, j.y - j.s * 2.6, j.s * 6, j.s * 6);
            ctx.globalAlpha = 1;
            ctx.strokeStyle = `rgba(${j.c},0.22)`;
            ctx.lineWidth = 1;
            for (let k = 0; k < 7; k++) {
              let x = j.x - rx * 0.75 + (k * rx * 1.5) / 6, y = j.y;
              ctx.beginPath();
              ctx.moveTo(x, y);
              for (let s = 1; s <= 14; s++) {
                y += j.s * 0.13;
                x += Math.sin(t * 2.1 + k * 0.9 + s * 0.45) * j.s * 0.05;
                ctx.lineTo(x, y);
              }
              ctx.stroke();
            }
            const bg2 = ctx.createRadialGradient(j.x, j.y - ry * 0.5, 0, j.x, j.y, rx);
            bg2.addColorStop(0, `rgba(${j.c},0.5)`);
            bg2.addColorStop(1, `rgba(${j.c},0.08)`);
            ctx.fillStyle = bg2;
            ctx.beginPath();
            ctx.ellipse(j.x, j.y, rx, ry, 0, Math.PI, TAU);
            ctx.quadraticCurveTo(j.x, j.y + ry * 0.25, j.x - rx, j.y);
            ctx.fill();
            ctx.strokeStyle = `rgba(${j.c},0.55)`;
            ctx.stroke();
          }
          ctx.lineWidth = 0.9;
          for (const b of bubbles) {
            b.y -= b.vy * dt;
            const x = b.x + Math.sin(t * 2 + b.ph) * b.r * 0.6;
            if (b.y < -10) { b.y = h + 10; b.x = rnd(w); }
            ctx.strokeStyle = "rgba(190,235,255,0.35)";
            ctx.beginPath();
            ctx.arc(x, b.y, b.r, 0, TAU);
            ctx.stroke();
            ctx.fillStyle = "rgba(230,250,255,0.5)";
            ctx.fillRect(x - b.r * 0.45, b.y - b.r * 0.5, b.r * 0.35, b.r * 0.35);
          }
          ctx.globalCompositeOperation = "source-over";
        },
      };
    },
  };

  // ---- Matrix: falling glyph columns ----
  SCENES.matrix = {
    label: "Matrix",
    warm: 220,
    create(ctx, env) {
      const GLYPHS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜｦﾝ0123456789:.=*+-<>¦";
      let fs, cols, pos, speed, cell, prev, acc;
      const restart = (i, h) => { pos[i] = rnd(-h / fs, 0); speed[i] = rnd(0.45, 1); cell[i] = -1e9; prev[i] = ""; };
      return {
        resize() {
          const { w, h } = env;
          fs = clamp(Math.round(15 * Math.max(env.S, 0.7)), 10, 22);
          cols = Math.ceil(w / fs);
          pos = new Float32Array(cols);
          speed = new Float32Array(cols);
          cell = new Float64Array(cols);
          prev = new Array(cols);
          for (let i = 0; i < cols; i++) { restart(i, h); pos[i] = rnd(-h / fs, h / fs); }
          acc = 0;
          ctx.fillStyle = "#000300";
          ctx.fillRect(0, 0, w, h);
        },
        draw(dt) {
          const { w, h } = env;
          acc += dt * 16.67;
          if (acc < 50) return;
          acc = 0;
          // Fade everything a little each step: this leaves the trails.
          ctx.fillStyle = "rgba(0,4,1,0.05)";
          ctx.fillRect(0, 0, w, h);
          ctx.font = `${fs}px "MS Gothic", "Yu Gothic", monospace`;
          ctx.textBaseline = "top";
          for (let i = 0; i < cols; i++) {
            pos[i] += speed[i];
            const c = Math.floor(pos[i]);
            if (c === cell[i]) continue;
            const x = i * fs;
            // The old head turns green, a new bright glyph becomes the head.
            if (prev[i] && cell[i] >= 0) {
              ctx.fillStyle = "#000300";
              ctx.fillRect(x, cell[i] * fs, fs, fs);
              ctx.fillStyle = "rgba(45,225,100,0.75)";
              ctx.fillText(prev[i], x, cell[i] * fs);
            }
            cell[i] = c;
            const ch = GLYPHS[(Math.random() * GLYPHS.length) | 0];
            if (c >= 0) {
              ctx.fillStyle = "rgba(215,255,225,0.95)";
              ctx.fillText(ch, x, c * fs);
            }
            prev[i] = ch;
            if (c * fs > h && Math.random() > 0.96) restart(i, h);
          }
        },
      };
    },
  };

  // ---- Sakura: cherry branches at dusk, tumbling petals ----
  SCENES.sakura = {
    label: "Sakura",
    dim: 0.12,
    create(ctx, env) {
      let bg, petals;
      const PETAL = (() => {
        const c = document.createElement("canvas");
        c.width = 64;
        c.height = 40;
        const g = c.getContext("2d");
        const gr = g.createLinearGradient(0, 0, 64, 40);
        gr.addColorStop(0, "#ffe3ee");
        gr.addColorStop(1, "#ff8fb8");
        g.fillStyle = gr;
        g.beginPath();
        g.moveTo(3, 20);
        g.bezierCurveTo(14, 2, 46, 0, 61, 13);
        g.lineTo(54, 20);
        g.lineTo(61, 27);
        g.bezierCurveTo(46, 40, 14, 38, 3, 20);
        g.fill();
        g.strokeStyle = "rgba(255,120,170,0.35)";
        g.beginPath();
        g.moveTo(5, 20);
        g.lineTo(48, 20);
        g.stroke();
        return c;
      })();
      function branch(g, x, y, ang, len, lw, depth, k) {
        const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
        g.strokeStyle = "#160a14";
        g.lineWidth = lw;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(x, y);
        g.quadraticCurveTo((x + x2) / 2 + rnd(-len, len) * 0.12, (y + y2) / 2 + rnd(-len, len) * 0.12, x2, y2);
        g.stroke();
        if (depth <= 2 || Math.random() < 0.25) {
          for (let i = 0; i < 12; i++) {
            const bx = x2 + gauss() * 9 * k, by = y2 + gauss() * 7 * k, r = rnd(2, 4.6) * k;
            g.fillStyle = pick(["rgba(255,183,213,0.9)", "rgba(255,150,195,0.85)", "rgba(255,215,232,0.9)", "rgba(240,120,170,0.8)"]);
            g.beginPath();
            g.arc(bx, by, r, 0, TAU);
            g.fill();
          }
        }
        if (depth > 0) {
          const n = depth > 3 ? 2 : pick([1, 2, 2, 3]);
          for (let i = 0; i < n; i++) branch(g, x2, y2, ang + rnd(-0.65, 0.65), len * rnd(0.62, 0.8), lw * 0.68, depth - 1, k);
        }
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#120a1f"], [0.45, "#2a1534"], [0.8, "#4d2040"], [1, "#6a2944"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.7, h * 0.78, Math.max(w, h) * 0.5, "255,150,170", 0.14);
          const mx = w * 0.7, my = h * 0.3, mr = Math.min(w, h) * 0.07;
          radial(g, mx, my, mr * 4, "255,200,215", 0.14);
          g.fillStyle = "rgba(255,226,232,0.9)";
          g.beginPath();
          g.arc(mx, my, mr, 0, TAU);
          g.fill();
          fillRidge(g, w, h, ridge(0.5), h * 0.95, h * 0.14, "#2a1228");
          fillRidge(g, w, h, ridge(0.45), h * 1.0, h * 0.08, "#170a17");
          branch(g, -10, h * 0.1, 0.12, w * 0.15, 13 * k, 6, k);
          branch(g, w + 10, h * 0.03, Math.PI - 0.25, w * 0.12, 11 * k, 6, k);
          petals = Array.from({ length: clamp(Math.round((w * h) / 16000), 25, 120) }, () => {
            const d = rnd(0.5, 1);
            return { x: rnd(w), y: rnd(h), s: rnd(5, 9) * d * k, rot: rnd(TAU), vr: rnd(-0.03, 0.03), flip: rnd(TAU), vf: rnd(0.02, 0.06), vx: rnd(0.25, 0.8) * d, vy: rnd(0.45, 1.0) * d, ph: rnd(TAU), a: rnd(0.55, 0.95) };
          });
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          const px = env.px;
          for (const p of petals) {
            p.x += (p.vx + Math.sin(t * 0.7 + p.ph) * 0.35) * dt;
            p.y += p.vy * dt;
            p.rot += p.vr * dt;
            p.flip += p.vf * dt;
            if (p.y > h + 20 || p.x > w + 20) { p.x = rnd(-w * 0.3, w); p.y = -20; }
            const sy = Math.cos(p.flip);
            ctx.setTransform(px, 0, 0, px, p.x * px, p.y * px);
            ctx.rotate(p.rot);
            ctx.scale(1, Math.abs(sy) < 0.08 ? 0.08 : sy);
            ctx.globalAlpha = p.a;
            ctx.drawImage(PETAL, -p.s, -p.s * 0.62, p.s * 2, p.s * 1.25);
          }
          ctx.setTransform(px, 0, 0, px, 0, 0);
          ctx.globalAlpha = 1;
        },
      };
    },
  };

  // ---- Flüssig: big soft color blobs floating like a lava lamp (rendered tiny, scaled up) ----
  SCENES.fluid = {
    label: "Flüssig",
    dim: 0.18,
    resolution: 0.12,
    create(ctx, env) {
      let blobs;
      return {
        resize() {
          const cols = ["123,47,247", "241,7,163", "0,170,255", "255,106,61", "40,220,190", "90,60,255"];
          blobs = cols.map((c) => ({ c, r: rnd(0.35, 0.6), ax: rnd(0.03, 0.08), ay: rnd(0.03, 0.08), px: rnd(TAU), py: rnd(TAU) }));
        },
        draw(dt, t) {
          const { w, h } = env;
          const m = Math.max(w, h);
          ctx.fillStyle = "#0b0716";
          ctx.fillRect(0, 0, w, h);
          ctx.globalCompositeOperation = "screen";
          for (const b of blobs) {
            const x = w * (0.5 + 0.45 * Math.sin(t * b.ax + b.px));
            const y = h * (0.5 + 0.45 * Math.cos(t * b.ay + b.py));
            radial(ctx, x, y, b.r * m, b.c, 0.75);
          }
          ctx.globalCompositeOperation = "source-over";
        },
      };
    },
  };

  // ---- Glut: rising sparks over a glowing fire bed ----
  SCENES.embers = {
    label: "Glut",
    dim: 0.04,
    create(ctx, env) {
      let bg, sparks;
      const HOT = glowSprite("255,200,120", [[0, 1], [0.15, 0.6], [0.4, 0.15], [1, 0]]);
      const BED = glowSprite("255,100,30", [[0, 0.55], [0.5, 0.2], [1, 0]], 128);
      const spawn = (s, any) => {
        const { w, h } = env;
        s.x = rnd(w);
        s.y = any ? rnd(h) : h + rnd(0, 30);
        s.vy = -rnd(0.5, 1.9);
        s.vx = rnd(-0.25, 0.25);
        s.life = any ? rnd(0, 200) : 0;
        s.max = rnd(160, 380);
        s.r = rnd(0.7, 1.8) * Math.max(env.S, 0.6);
        s.ph = rnd(TAU);
        return s;
      };
      return {
        resize() {
          const { w, h } = env;
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#060203"], [0.6, "#110504"], [1, "#260b04"]]);
          g.fillRect(0, 0, w, h);
          sparks = Array.from({ length: clamp(Math.round((w * h) / 6500), 50, 320) }, () => spawn({}, true));
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.75 + 0.12 * Math.sin(t * 3.1) + 0.08 * Math.sin(t * 7.3) + 0.05 * Math.sin(t * 13.7);
          ctx.drawImage(BED, -w * 0.2, h * 0.55, w * 1.4, h * 0.95);
          for (const s of sparks) {
            s.life += dt;
            s.y += s.vy * dt;
            s.x += (s.vx + Math.sin(t * 1.7 + s.ph) * 0.35) * dt;
            if (s.life > s.max || s.y < -10) spawn(s, false);
            const heat = 1 - s.life / s.max;
            const flick = 0.75 + 0.25 * Math.sin(t * 9 + s.ph * 3);
            const R = s.r * (3 + heat * 4);
            ctx.globalAlpha = clamp(heat * flick, 0, 1);
            ctx.drawImage(HOT, s.x - R, s.y - R, R * 2, R * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        },
        event() {
          for (let i = 0; i < sparks.length; i += 4) { spawn(sparks[i], false); sparks[i].vy *= 2.2; }
        },
      };
    },
  };

  // ---- Warp-Flug: calm flight through a star field ----
  SCENES.warp = {
    label: "Warp-Flug",
    dim: 0,
    create(ctx, env) {
      let stars, bg, boostAt = -100, lastT = 0;
      const reset = (s, any) => {
        s.x = rnd(-1, 1);
        s.y = rnd(-1, 1);
        s.z = any ? rnd(0.05, 1) : 1;
        return s;
      };
      return {
        resize() {
          const { w, h } = env;
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = "#020308";
          g.fillRect(0, 0, w, h);
          radial(g, w / 2, h / 2, Math.max(w, h) * 0.45, "70,80,190", 0.12);
          radial(g, w / 2, h / 2, Math.max(w, h) * 0.15, "150,120,255", 0.1);
          stars = Array.from({ length: clamp(Math.round((w * h) / 2600), 120, 700) }, () => reset({}, true));
        },
        draw(dt, t) {
          const { w, h, S } = env;
          lastT = t;
          ctx.drawImage(bg.c, 0, 0, w, h);
          const cx = w / 2, cy = h / 2, f = Math.max(w, h) * 0.5;
          const sp = 0.0022 * dt * (1 + 5 * Math.exp(-Math.max(0, t - boostAt) * 1.2));
          const buckets = [[], [], [], [], []];
          for (const s of stars) {
            const z0 = s.z;
            s.z -= sp;
            if (s.z <= 0.03) { reset(s, false); continue; }
            const x1 = cx + (s.x / s.z) * f, y1 = cy + (s.y / s.z) * f;
            if (x1 < -20 || x1 > w + 20 || y1 < -20 || y1 > h + 20) { reset(s, false); continue; }
            const zt = Math.min(1, z0 + sp * 7);
            const x0 = cx + (s.x / zt) * f, y0 = cy + (s.y / zt) * f;
            buckets[Math.min(4, Math.floor((1 - s.z) * 5))].push(x0, y0, x1, y1);
          }
          ctx.lineCap = "round";
          buckets.forEach((b, i) => {
            ctx.strokeStyle = `rgba(205,220,255,${0.15 + i * 0.2})`;
            ctx.lineWidth = (0.5 + i * 0.45) * Math.max(S, 0.6);
            ctx.beginPath();
            for (let k = 0; k < b.length; k += 4) {
              ctx.moveTo(b[k], b[k + 1]);
              ctx.lineTo(b[k + 2], b[k + 3]);
            }
            ctx.stroke();
          });
        },
        event() { boostAt = lastT; },
      };
    },
  };

  // ---- Bokeh: soft out-of-focus city lights ----
  SCENES.bokeh = {
    label: "Bokeh",
    dim: 0.06,
    create(ctx, env) {
      let bg, lights;
      const disc = (rgb, soft) => glowSprite(rgb, soft ? [[0, 0.7], [0.5, 0.35], [1, 0]] : [[0, 0.55], [0.78, 0.7], [0.9, 0.95], [0.97, 0.3], [1, 0]], 128);
      const COLORS = ["255,180,90", "255,120,90", "255,210,140", "255,110,150", "120,210,220"];
      const SPR = COLORS.map((c) => [disc(c, false), disc(c, true)]);
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#0a0607"], [1, "#1a0f10"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.3, h * 0.8, Math.max(w, h) * 0.5, "255,140,60", 0.07);
          lights = Array.from({ length: clamp(Math.round((w * h) / 32000), 18, 70) }, () => ({
            x: rnd(w), y: rnd(h), r: rnd(16, 85) * k, c: (Math.random() * COLORS.length) | 0, soft: Math.random() < 0.35,
            a: rnd(0.07, 0.22), vx: rnd(-0.12, 0.12), vy: rnd(-0.16, -0.03), sp: rnd(0.3, 0.9), ph: rnd(TAU),
          }));
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "lighter";
          for (const l of lights) {
            l.x += l.vx * dt;
            l.y += l.vy * dt;
            if (l.y < -l.r) { l.y = h + l.r; l.x = rnd(w); }
            if (l.x < -l.r) l.x = w + l.r; else if (l.x > w + l.r) l.x = -l.r;
            ctx.globalAlpha = l.a * (0.7 + 0.3 * Math.sin(t * l.sp + l.ph));
            ctx.drawImage(SPR[l.c][l.soft ? 1 : 0], l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        },
      };
    },
  };

  // =====================================================================
  //  Christmas & New Year scenes (and helpers they share)
  // =====================================================================
  const WARM_GLOW = glowSprite("255,180,90", [[0, 0.8], [0.3, 0.3], [1, 0]]);
  const GOLD_GLOW = glowSprite("255,205,100", [[0, 1], [0.12, 0.6], [0.4, 0.15], [1, 0]]);

  // Offscreen layer with a margin so it can follow the mouse (parallax) without showing its edges.
  function parLayer(env, m) {
    const l = env.layer(env.w + 2 * m, env.h + 2 * m);
    l.g.translate(m, m);
    l.m = m;
    return l;
  }
  // Pixel offset of something at depth 0 (far, still) .. 1 (near, moves most).
  const parOff = (env, depth, m) => [-env.par.x * m * depth, -env.par.y * m * depth * 0.6];
  function drawPar(ctx, env, l, depth) {
    const [ox, oy] = parOff(env, depth, l.m);
    ctx.drawImage(l.c, -l.m + ox, -l.m + oy, env.w + 2 * l.m, env.h + 2 * l.m);
  }

  // Four-point light glint (lens star).
  function glintSprite(rgb, size = 64) {
    const c = glowSprite(rgb, [[0, 1], [0.08, 0.7], [0.25, 0.15], [1, 0]], size);
    const g = c.getContext("2d");
    const r = size / 2;
    g.globalCompositeOperation = "lighter";
    for (const horizontal of [true, false]) {
      const gr = horizontal ? g.createLinearGradient(0, r, size, r) : g.createLinearGradient(r, 0, r, size);
      gr.addColorStop(0, `rgba(${rgb},0)`);
      gr.addColorStop(0.5, `rgba(${rgb},0.95)`);
      gr.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = gr;
      if (horizontal) g.fillRect(0, r - size / 64, size, size / 32);
      else g.fillRect(r - size / 64, 0, size / 32, size);
    }
    return c;
  }

  // Out-of-focus light discs that drift and breathe.
  function bokehDisc(rgb, soft) {
    return glowSprite(rgb, soft ? [[0, 0.7], [0.5, 0.35], [1, 0]] : [[0, 0.5], [0.75, 0.62], [0.9, 0.9], [0.97, 0.3], [1, 0]], 128);
  }
  function makeBokehField(env, n, colors, r0, r1, area) {
    const k = Math.max(env.S, 0.6);
    const box = area || [0, 0, env.w, env.h];
    return {
      spr: colors.map((c) => [bokehDisc(c, false), bokehDisc(c, true)]),
      items: Array.from({ length: n }, () => ({
        x: rnd(box[0], box[2]), y: rnd(box[1], box[3]), r: rnd(r0, r1) * k, c: (Math.random() * colors.length) | 0,
        soft: Math.random() < 0.4, a: rnd(0.05, 0.18), vx: rnd(-0.1, 0.1), vy: rnd(-0.12, -0.02), sp: rnd(0.3, 0.9), ph: rnd(TAU),
      })),
    };
  }
  function drawBokehField(ctx, env, f, dt, t, ox = 0, oy = 0, gain = 1) {
    const { w, h } = env;
    ctx.globalCompositeOperation = "lighter";
    for (const l of f.items) {
      l.x += l.vx * dt;
      l.y += l.vy * dt;
      if (l.y < -l.r) { l.y = h + l.r; l.x = rnd(w); }
      if (l.x < -l.r) l.x = w + l.r; else if (l.x > w + l.r) l.x = -l.r;
      ctx.globalAlpha = clamp(l.a * gain * (0.7 + 0.3 * Math.sin(t * l.sp + l.ph)), 0, 1);
      ctx.drawImage(f.spr[l.c][l.soft ? 1 : 0], l.x - l.r + ox, l.y - l.r + oy, l.r * 2, l.r * 2);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  // Detailed moon: halo, 22° ring, maria, craters, darker edge.
  function drawMoon(g, mx, my, mr, halo = 1) {
    radial(g, mx, my, mr * 10, "120,150,230", 0.08 * halo);
    radial(g, mx, my, mr * 4, "190,210,255", 0.16 * halo);
    radial(g, mx, my, mr * 1.8, "230,238,255", 0.3 * halo);
    g.strokeStyle = `rgba(200,215,255,${0.045 * halo})`;
    g.lineWidth = mr * 0.5;
    g.beginPath();
    g.arc(mx, my, mr * 5.5, 0, TAU);
    g.stroke();
    const mg = g.createRadialGradient(mx - mr * 0.3, my - mr * 0.35, mr * 0.05, mx, my, mr);
    mg.addColorStop(0, "#fffef7");
    mg.addColorStop(0.7, "#eceef3");
    mg.addColorStop(1, "#c4cada");
    g.fillStyle = mg;
    g.beginPath();
    g.arc(mx, my, mr, 0, TAU);
    g.fill();
    g.save();
    g.beginPath();
    g.arc(mx, my, mr, 0, TAU);
    g.clip();
    for (let i = 0; i < 9; i++) radial(g, mx + rnd(-0.7, 0.5) * mr, my + rnd(-0.6, 0.6) * mr, mr * rnd(0.15, 0.4), "120,130,155", rnd(0.18, 0.32));
    // craters: soft dark bowls with a faint lit rim on the far side
    for (let i = 0; i < 16; i++) {
      const x = mx + rnd(-0.75, 0.75) * mr, y = my + rnd(-0.75, 0.75) * mr, r = mr * rnd(0.03, 0.1);
      if (Math.hypot(x - mx, y - my) + r > mr * 0.95) continue;
      radial(g, x, y, r * 1.3, "105,115,140", 0.28);
      radial(g, x + r * 0.35, y + r * 0.35, r * 0.7, "255,255,255", 0.12);
    }
    const ld = g.createRadialGradient(mx, my, mr * 0.6, mx, my, mr);
    ld.addColorStop(0, "rgba(40,50,80,0)");
    ld.addColorStop(1, "rgba(40,50,80,0.35)");
    g.fillStyle = ld;
    g.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
    g.restore();
  }

  // Fir with drooping branch tiers, needle texture and snow resting on each tier.
  // o: { dark, light, snow 0..1, lit 1 = moon from the right / -1 from the left, wide, lights: [] collects light spots }
  function snowyFir(g, x, y, h, o = {}) {
    const dark = o.dark || "#071a12", light = o.light || "#16402b";
    const snow = o.snow ?? 1, lit = o.lit || 1;
    const tiers = o.tiers || Math.max(5, Math.min(12, Math.round(h / 24)));
    const W = h * (o.wide || 0.46);
    g.fillStyle = "#1c130c";
    g.fillRect(x - h * 0.018, y - h * 0.1, h * 0.036, h * 0.1 + 2);
    for (let i = tiers - 1; i >= 0; i--) {
      const u0 = i / tiers, u1 = (i + 1) / tiers;
      const yt = y - h + h * u0 * 0.86;
      const yb = y - h + h * (u1 * 0.86 + 0.09);
      const wb = (W / 2) * (0.14 + 0.86 * u1) * rnd(0.88, 1.06);
      const dy = yb - yt;
      const gr = g.createLinearGradient(x - wb, 0, x + wb, 0);
      gr.addColorStop(0, lit > 0 ? dark : light);
      gr.addColorStop(0.5, dark);
      gr.addColorStop(1, lit > 0 ? light : dark);
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(x, yt);
      g.quadraticCurveTo(x + wb * 0.55, yt + dy * 0.3, x + wb, yb);
      const n = 6;
      const under = (f, s) => yb - dy * (0.06 + (s % 2) * 0.14) * (1 - f * 0.5);
      for (let s = 1; s <= n; s++) { const f = 1 - s / n; g.lineTo(x + wb * f, under(f, s)); }
      for (let s = n - 1; s >= 1; s--) { const f = 1 - s / n; g.lineTo(x - wb * f, under(f, s)); }
      g.lineTo(x - wb, yb);
      g.quadraticCurveTo(x - wb * 0.55, yt + dy * 0.3, x, yt);
      g.closePath();
      g.fill();
      // needle texture
      g.lineWidth = Math.max(0.6, h * 0.004);
      g.strokeStyle = "rgba(0,0,0,0.28)";
      g.beginPath();
      for (let q = 0; q < 16; q++) {
        const f = Math.random(), side = Math.random() < 0.5 ? -1 : 1;
        const px = x + side * wb * f * 0.85, py = yt + dy * (0.3 + f * 0.5);
        g.moveTo(px, py);
        g.lineTo(px + side * dy * 0.2, py + dy * 0.14);
      }
      g.stroke();
      // snow on the upper edge of the tier, thick near the trunk, thin at the tips
      if (snow > 0) {
        g.lineCap = "round";
        for (const side of [-1, 1]) {
          let prev = null;
          for (let s = 0; s <= 12; s++) {
            const q = s / 12, v = 1 - q;
            const bx = v * v * x + 2 * v * q * (x + side * wb * 0.55) + q * q * (x + side * wb);
            const by = v * v * yt + 2 * v * q * (yt + dy * 0.3) + q * q * yb;
            if (prev && q > 0.08 && Math.random() < 0.88 * snow) {
              const lw = h * 0.024 * (1 - q * 0.65) * snow;
              g.strokeStyle = "#8a9dbf";
              g.lineWidth = lw;
              g.beginPath();
              g.moveTo(prev[0], prev[1] + lw * 0.25);
              g.lineTo(bx, by + lw * 0.25);
              g.stroke();
              g.strokeStyle = side === lit ? "#f4f8ff" : "#cfdaee";
              g.lineWidth = lw * 0.72;
              g.beginPath();
              g.moveTo(prev[0], prev[1] - lw * 0.12);
              g.lineTo(bx, by - lw * 0.12);
              g.stroke();
            }
            prev = [bx, by];
          }
        }
      }
      if (o.lights) {
        for (let L = 0; L < 3; L++) {
          const f = rnd(0.1, 0.95), side = Math.random() < 0.5 ? -1 : 1;
          o.lights.push({ x: x + side * wb * f * 0.85, y: yt + dy * (0.4 + f * 0.45) });
        }
      }
    }
  }

  // Fir twig seen up close: stem plus thousands of needles; collects spots for lights and baubles.
  function needleBranch(g, x0, y0, ang, len, wid, depth, k, anchors, lightPts) {
    const bend = rnd(-0.3, 0.3);
    const steps = Math.max(6, Math.round(len / (3 * k)));
    const pts = [];
    let x = x0, y = y0, a = ang;
    for (let i = 0; i <= steps; i++) {
      pts.push([x, y, a, i / steps]);
      a += bend / steps;
      x += (Math.cos(a) * len) / steps;
      y += (Math.sin(a) * len) / steps;
    }
    g.strokeStyle = "#2b2216";
    g.lineCap = "round";
    for (let i = 1; i < pts.length; i++) {
      g.lineWidth = wid * (1 - pts[i][3] * 0.7);
      g.beginPath();
      g.moveTo(pts[i - 1][0], pts[i - 1][1]);
      g.lineTo(pts[i][0], pts[i][1]);
      g.stroke();
    }
    const DARK = ["#0b2416", "#0e2c1b", "#08190f", "#123222"];
    const LIT = ["#2f6b3f", "#3a7a49", "#24583a", "#4a8a55", "#5c9a63"];
    for (const pass of [0, 1]) {
      g.lineWidth = (pass ? 1.5 : 2.4) * k;
      for (const [px, py, pa, q] of pts) {
        const nl = (21 + 9 * Math.sin(q * Math.PI)) * k * (1 - q * 0.45) * (depth ? 0.82 : 1);
        for (const side of [-1, 1]) {
          for (let n = 0; n < 3; n++) {
            const na = pa + side * rnd(0.55, 1.05) + rnd(-0.1, 0.1);
            const l = nl * rnd(0.75, 1.1) * (pass ? 0.9 : 1);
            g.strokeStyle = pass ? pick(LIT) : pick(DARK);
            g.beginPath();
            g.moveTo(px, py);
            g.lineTo(px + Math.cos(na) * l, py + Math.sin(na) * l);
            g.stroke();
          }
        }
      }
    }
    if (depth < 2) {
      for (let i = 0; i < (depth ? 2 : 4); i++) {
        const p = pts[Math.floor(rnd(0.2, 0.85) * pts.length)];
        const side = i % 2 ? 1 : -1;
        needleBranch(g, p[0], p[1], p[2] + side * rnd(0.5, 0.9), len * rnd(0.35, 0.55), wid * 0.55, depth + 1, k, anchors, lightPts);
      }
    }
    if (lightPts) for (let i = 0; i < 3; i++) { const p = pts[Math.floor(rnd(0.15, 1) * (pts.length - 1))]; lightPts.push({ x: p[0] + rnd(-8, 8) * k, y: p[1] + rnd(-6, 6) * k }); }
    if (anchors && depth >= 1 && Math.random() < 0.6) { const p = pts[Math.floor(rnd(0.4, 0.9) * (pts.length - 1))]; anchors.push({ x: p[0], y: p[1] }); }
  }

  // Twinkling snow crystals on the ground.
  function drawGlitter(ctx, list, t, sprite, ox = 0, oy = 0) {
    ctx.globalCompositeOperation = "lighter";
    for (const p of list) {
      const a = Math.pow(Math.max(0, Math.sin(t * p.sp + p.ph)), 18);
      if (a < 0.02) continue;
      ctx.globalAlpha = a;
      ctx.drawImage(sprite, p.x + ox - p.s, p.y + oy - p.s, p.s * 2, p.s * 2);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  // ---- Heiligabend: moonlit valley village, snowy firs in front, chimney smoke, decorated fir ----
  SCENES.village = {
    label: "Heiligabend",
    dim: 0.03,
    parallax: "layers",
    create(ctx, env) {
      let sky, far, valley, mid, front, stars, meteors, nextMeteor, flakes, near, glitterMid, glitterFront, lights, chimneys, puffs;
      const SMOKE = glowSprite("170,180,205", [[0, 0.45], [0.5, 0.18], [1, 0]]);
      const GLINT = glintSprite("235,242,255", 32);
      const NEAR_FLAKE = glowSprite("235,242,255", [[0, 0.5], [0.6, 0.35], [0.85, 0.12], [1, 0]]);
      const BULB = [glowSprite("255,200,120"), glowSprite("255,90,90"), glowSprite("120,220,150"), glowSprite("130,170,255")];
      function roof(g, x, top, bw, roofH, k, col) {
        const over = bw * 0.1;
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(x - over, top);
        g.lineTo(x + bw / 2, top - roofH);
        g.lineTo(x + bw + over, top);
        g.closePath();
        g.fill();
        g.fillStyle = "#dfe7f5";
        g.beginPath();
        g.moveTo(x - over, top);
        g.lineTo(x + bw / 2, top - roofH);
        g.lineTo(x + bw + over, top);
        g.lineTo(x + bw + over - 1.4 * k, top + 1.6 * k);
        g.lineTo(x + bw / 2, top - roofH + 2.6 * k);
        g.lineTo(x - over + 1.4 * k, top + 1.6 * k);
        g.closePath();
        g.fill();
      }
      function windowLight(g, x, y, ww, wh, k) {
        g.globalCompositeOperation = "lighter";
        g.globalAlpha = 0.55;
        g.drawImage(WARM_GLOW, x - ww * 2.5, y - wh * 2, ww * 6, wh * 5);
        g.globalAlpha = 1;
        g.globalCompositeOperation = "source-over";
        g.fillStyle = pick(["#ffd27a", "#ffc45e", "#ffdf9e"]);
        g.fillRect(x, y, ww, wh);
      }
      function miniHouse(g, x, base, bw, bh, k) {
        g.fillStyle = pick(["#1a1622", "#1d1a28", "#211a24", "#191826"]);
        g.fillRect(x, base - bh, bw, bh);
        let chim = null;
        const roofH = bw * rnd(0.45, 0.62);
        if (Math.random() < 0.6) {
          const cx = x + bw * rnd(0.62, 0.78);
          g.fillStyle = "#14101c";
          g.fillRect(cx, base - bh - roofH * 0.85, bw * 0.12, roofH * 0.7);
          chim = { x: cx + bw * 0.06, y: base - bh - roofH * 0.88, next: rnd(0, 30) };
        }
        roof(g, x, base - bh, bw, roofH, k, "#100d17");
        const n = Math.max(1, Math.round(bw / (9 * k)));
        for (let i = 0; i < n; i++) if (Math.random() < 0.75) windowLight(g, x + (i + 0.5) * (bw / n) - 1.3 * k, base - bh * rnd(0.4, 0.7), 2.6 * k, 3 * k, k);
        return chim;
      }
      function church(g, x, base, k) {
        const bw = 36 * k, bh = 24 * k, tw = 13 * k, th = 60 * k;
        g.fillStyle = "#1b1726";
        g.fillRect(x, base - bh, bw, bh);
        roof(g, x, base - bh, bw, 16 * k, k, "#100d17");
        const tx = x - tw * 0.3;
        g.fillStyle = "#1d1828";
        g.fillRect(tx, base - th, tw, th);
        g.fillStyle = "#0f0c16";
        g.beginPath();
        g.moveTo(tx - 2 * k, base - th);
        g.lineTo(tx + tw / 2, base - th - 34 * k);
        g.lineTo(tx + tw + 2 * k, base - th);
        g.closePath();
        g.fill();
        g.strokeStyle = "#dfe7f5";
        g.lineWidth = 1.4 * k;
        g.beginPath();
        g.moveTo(tx - 2 * k, base - th);
        g.lineTo(tx + tw / 2, base - th - 34 * k);
        g.stroke();
        for (let i = 0; i < 3; i++) windowLight(g, x + (i + 0.6) * (bw / 3.3), base - bh * 0.75, 3 * k, 8 * k, k);
        windowLight(g, tx + tw / 2 - 2 * k, base - th * 0.72, 4 * k, 4 * k, k);
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          const m = Math.round(30 * k);
          const ru = (x) => (x + m) / (w + 2 * m);

          sky = parLayer(env, m);
          let g = sky.g;
          g.fillStyle = vgrad(g, -m, h, [[0, "#030714"], [0.45, "#0a1532"], [0.75, "#18284c"], [1, "#25365e"]]);
          g.fillRect(-m, -m, w + 2 * m, h + 2 * m);
          const mx = w * 0.8, my = h * 0.15, mr = Math.min(w, h) * 0.05;
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < 6; i++) {
            const a = Math.PI * rnd(0.55, 0.85), len = Math.hypot(w, h), sp = rnd(0.04, 0.08);
            const gr = g.createLinearGradient(mx, my, mx + Math.cos(a) * len * 0.7, my + Math.sin(a) * len * 0.7);
            gr.addColorStop(0, "rgba(190,210,255,0.022)");
            gr.addColorStop(1, "rgba(190,210,255,0)");
            g.fillStyle = gr;
            g.beginPath();
            g.moveTo(mx, my);
            g.lineTo(mx + Math.cos(a - sp) * len, my + Math.sin(a - sp) * len);
            g.lineTo(mx + Math.cos(a + sp) * len, my + Math.sin(a + sp) * len);
            g.closePath();
            g.fill();
          }
          g.globalCompositeOperation = "source-over";
          drawMoon(g, mx, my, mr);
          stars = makeStars(env, Math.round((w * h) / 2400), h * 0.55);
          meteors = [];
          nextMeteor = rnd(6, 14);

          far = parLayer(env, m);
          g = far.g;
          fillRidge(g, w, h, ridge(0.55), h * 0.66, h * 0.26, vgrad(g, h * 0.4, h * 0.7, [[0, "#7083ab"], [0.35, "#42557d"], [1, "#1c2744"]]), (u) => 0.5 + 0.5 * Math.sin(u * Math.PI * 1.6 + 0.3), -m, w + m);
          fillRidge(g, w, h, ridge(0.5), h * 0.71, h * 0.14, vgrad(g, h * 0.56, h * 0.72, [[0, "#34466c"], [1, "#18223c"]]), null, -m, w + m);
          g.fillStyle = vgrad(g, h * 0.6, h * 0.78, [[0, "rgba(160,180,220,0)"], [0.6, "rgba(160,180,220,0.11)"], [1, "rgba(160,180,220,0)"]]);
          g.fillRect(-m, h * 0.6, w + 2 * m, h * 0.18);

          valley = parLayer(env, m);
          g = valley.g;
          const vb = h * 0.8;
          const vr = ridge(0.4);
          fillRidge(g, w, h, vr, vb, h * 0.035, vgrad(g, vb - h * 0.04, h, [[0, "#5d719b"], [0.3, "#34466d"], [1, "#1a2540"]]), null, -m, w + m);
          g.fillStyle = "#101c33";
          for (let x = -m; x < w + m; x += rnd(6, 14) * k) if (Math.abs(x - w * 0.5) > w * 0.2) fir(g, x, vb - h * 0.035 * ridgeAt(vr, ru(x)) + 2, h * rnd(0.03, 0.06));
          g.globalCompositeOperation = "lighter";
          radial(g, w * 0.5, vb - h * 0.03, w * 0.22, "255,180,110", 0.09);
          g.globalCompositeOperation = "source-over";
          chimneys = [];
          const houses = [];
          for (let x = w * 0.3; x < w * 0.7;) { const bw = rnd(16, 34) * k; houses.push({ x, bw, bh: rnd(10, 22) * k, yo: rnd(-8, 10) * k }); x += bw + rnd(2, 10) * k; }
          houses.sort((a, b) => a.yo - b.yo);
          let churchDone = false;
          for (const hs of houses) {
            if (!churchDone && hs.yo > -2 * k) { church(g, w * 0.47, vb - h * 0.02 - 4 * k, k); churchDone = true; }
            const c = miniHouse(g, hs.x, vb - h * 0.02 + hs.yo, hs.bw, hs.bh, k);
            if (c) chimneys.push(c);
          }

          mid = parLayer(env, m);
          g = mid.g;
          const lh = (u) => clamp(Math.abs(u - 0.5) * 2.4 - 0.25, 0, 1);
          const mr2 = ridge(0.45);
          const mbase = h * 0.94, mamp = h * 0.2;
          const midY = (x) => mbase - mamp * ridgeAt(mr2, ru(x)) * (0.25 + 0.75 * lh(ru(x)));
          fillRidge(g, w, h, mr2, mbase, mamp, vgrad(g, h * 0.7, h, [[0, "#7d90b8"], [0.25, "#4d6088"], [1, "#212d4a"]]), (u) => 0.25 + 0.75 * lh(u), -m, w + m);
          const firsMid = [];
          for (let x = -m; x < w + m; x += rnd(16, 40) * k) if (lh(ru(x)) > 0.15 || Math.random() < 0.15) firsMid.push(x);
          firsMid.sort(() => Math.random() - 0.5);
          for (const x of firsMid) snowyFir(g, x, midY(x) + 6 * k, h * rnd(0.1, 0.2) * (0.6 + lh(ru(x)) * 0.6), { lit: 1, dark: "#06160f", light: "#143a27" });
          glitterMid = Array.from({ length: Math.round((w * h) / 9000) }, () => { const x = rnd(-m, w + m); return { x, y: midY(x) + rnd(4, h * 0.06), sp: rnd(0.4, 1.6), ph: rnd(TAU), s: rnd(4, 8) * k }; });

          front = parLayer(env, m);
          g = front.g;
          const fr = ridge(0.4);
          fillRidge(g, w, h, fr, h * 1.01, h * 0.07, vgrad(g, h * 0.92, h, [[0, "#8a9cc2"], [0.3, "#53668e"], [1, "#26324f"]]), null, -m, w + m);
          lights = [];
          const decorated = [];
          snowyFir(g, w * 0.025, h * 1.03, h * 0.95, { lit: 1, wide: 0.5, dark: "#04110b", light: "#0f2f1f" });
          snowyFir(g, w * 0.11, h * 1.05, h * 0.42, { lit: 1, dark: "#04110b", light: "#0f2f1f" });
          snowyFir(g, w * 0.985, h * 1.04, h * 1.02, { lit: 1, wide: 0.48, dark: "#04110b", light: "#0f2f1f", lights: decorated });
          snowyFir(g, w * 0.9, h * 1.06, h * 0.5, { lit: 1, dark: "#04110b", light: "#0f2f1f", lights: decorated });
          for (const p of decorated) lights.push({ ...p, c: Math.random() < 0.7 ? 0 : 1 + ((Math.random() * 3) | 0), sp: rnd(0.8, 2), ph: rnd(TAU) });
          glitterFront = Array.from({ length: Math.round((w * h) / 12000) }, () => ({ x: rnd(-m, w + m), y: h * rnd(0.955, 1), sp: rnd(0.4, 1.6), ph: rnd(TAU), s: rnd(5, 11) * k }));

          puffs = [];
          flakes = makeSnow(env, 4200);
          near = Array.from({ length: clamp(Math.round((w * h) / 90000), 6, 20) }, () => ({ x: rnd(w), y: rnd(h), r: rnd(8, 18) * k, vy: rnd(1.3, 2.3), ph: rnd(TAU), a: rnd(0.12, 0.25) }));
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          const m = sky.m;
          drawPar(ctx, env, sky, 0.06);
          const [sx, sy] = parOff(env, 0.06, m);
          ctx.save();
          ctx.translate(sx, sy);
          drawStars(ctx, stars, t);
          ctx.restore();
          if (t > nextMeteor) { nextMeteor = t + rnd(12, 26); spawnMeteor(env, meteors); }
          drawMeteors(ctx, env, meteors, dt, sx, sy);
          drawPar(ctx, env, far, 0.18);
          drawPar(ctx, env, valley, 0.35);
          const [vx, vy] = parOff(env, 0.35, m);
          for (const c of chimneys) {
            c.next -= dt;
            if (c.next <= 0) { c.next = rnd(16, 28); puffs.push({ x: c.x, y: c.y, life: 0, max: rnd(220, 320), vx: rnd(0.05, 0.18), ph: rnd(TAU) }); }
          }
          for (let i = puffs.length - 1; i >= 0; i--) {
            const p = puffs[i];
            p.life += dt;
            if (p.life > p.max) { puffs.splice(i, 1); continue; }
            p.y -= 0.16 * dt;
            p.x += (p.vx + Math.sin(t * 0.8 + p.ph) * 0.06) * dt;
            const q = p.life / p.max;
            const R = (3 + q * 18) * k;
            ctx.globalAlpha = 0.3 * Math.sin(Math.min(1, q * 4) * Math.PI / 2) * (1 - q);
            ctx.drawImage(SMOKE, p.x + vx - R, p.y + vy - R, R * 2, R * 2);
          }
          ctx.globalAlpha = 1;
          drawPar(ctx, env, mid, 0.65);
          const [mx, my] = parOff(env, 0.65, m);
          drawGlitter(ctx, glitterMid, t, GLINT, mx, my);
          drawPar(ctx, env, front, 1);
          const [fx, fy] = parOff(env, 1, m);
          ctx.globalCompositeOperation = "lighter";
          for (const L of lights) {
            const b = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * L.sp + L.ph), 2);
            const R = 11 * k;
            ctx.globalAlpha = b;
            ctx.drawImage(BULB[L.c], L.x + fx - R, L.y + fy - R, R * 2, R * 2);
            ctx.globalAlpha = Math.min(1, b * 1.3);
            ctx.drawImage(BULB[L.c], L.x + fx - R * 0.3, L.y + fy - R * 0.3, R * 0.6, R * 0.6);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          drawGlitter(ctx, glitterFront, t, GLINT, fx, fy);
          drawSnow(ctx, env, flakes, dt, t);
          for (const f of near) {
            f.y += f.vy * dt;
            f.x += Math.sin(t * 0.7 + f.ph) * 0.4 * dt + 0.3 * dt;
            if (f.y > h + f.r) { f.y = -f.r; f.x = rnd(w); }
            if (f.x > w + f.r) f.x = -f.r;
            ctx.globalAlpha = f.a;
            ctx.drawImage(NEAR_FLAKE, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
          }
          ctx.globalAlpha = 1;
        },
        event() { spawnMeteor(env, meteors); },
      };
    },
  };

  // ---- Tannenzweige: close-up fir branches framing the window, swaying glass baubles, warm bokeh ----
  SCENES.xmastree = {
    label: "Tannenzweige",
    dim: 0.02,
    parallax: "layers",
    create(ctx, env) {
      let bg, bokeh, branches, baubles, lights, dust, kickAt = -100;
      const WARM = glowSprite("255,205,130", [[0, 1], [0.15, 0.55], [0.45, 0.12], [1, 0]]);
      const GL = glintSprite("255,235,200", 64);
      const COLORS = [
        ["#c2182f", "#5e0712", "#2a0207", "#ff8a96"],
        ["#d9a531", "#7a5410", "#3a2606", "#fff0b5"],
        ["#2c55b8", "#0f2154", "#060d24", "#a9c4ff"],
        ["#1f8a4c", "#0a3d20", "#041a0e", "#9bf0bd"],
        ["#b8c0cc", "#5d6573", "#2a2f38", "#ffffff"],
        ["#8a3cc2", "#3b1258", "#1a0628", "#e2b8ff"],
      ];
      function bauble(b, t, ox, oy, k) {
        const amp = 0.05 + 0.28 * Math.exp(-Math.max(0, t - kickAt) * 1.1);
        const sw = Math.sin(t * b.sp + b.ph) * amp;
        const ax = b.x + ox, ay = b.y + oy;
        const bx = ax + Math.sin(sw) * b.len, by = ay + Math.cos(sw) * b.len;
        ctx.strokeStyle = "rgba(230,200,140,0.55)";
        ctx.lineWidth = 0.9 * k;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.save();
        ctx.translate(bx, by + b.r * 1.05);
        ctx.rotate(-sw);
        const [base, dark, rim, hi] = b.col;
        const r = b.r;
        const cap = ctx.createLinearGradient(-r * 0.25, 0, r * 0.25, 0);
        cap.addColorStop(0, "#7a5a1a");
        cap.addColorStop(0.5, "#f5dc8c");
        cap.addColorStop(1, "#6a4c12");
        ctx.fillStyle = cap;
        ctx.fillRect(-r * 0.22, -r * 1.14, r * 0.44, r * 0.24);
        const gr = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.05, 0, 0, r);
        gr.addColorStop(0, hi);
        gr.addColorStop(0.35, base);
        gr.addColorStop(0.85, dark);
        gr.addColorStop(1, rim);
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, TAU);
        ctx.fill();
        if (b.band) {
          ctx.strokeStyle = "rgba(255,232,170,0.6)";
          ctx.lineWidth = r * 0.1;
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 0.97, r * 0.3, 0, 0, Math.PI);
          ctx.stroke();
        }
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.beginPath();
        ctx.ellipse(-r * 0.38, -r * 0.42, r * 0.17, r * 0.1, -0.6, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "rgba(255,220,150,0.45)";
        ctx.beginPath();
        ctx.arc(r * 0.42, r * 0.35, r * 0.07, 0, TAU);
        ctx.arc(r * 0.22, r * 0.55, r * 0.04, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          const m = Math.round(28 * k);
          bg = env.layer();
          const g0 = bg.g;
          g0.fillStyle = vgrad(g0, 0, h, [[0, "#06080a"], [0.5, "#0b120e"], [1, "#130d0a"]]);
          g0.fillRect(0, 0, w, h);
          radial(g0, w * 0.5, h * 0.55, Math.max(w, h) * 0.55, "255,160,80", 0.07);
          bokeh = makeBokehField(env, clamp(Math.round((w * h) / 26000), 20, 70), ["255,200,120", "255,170,70", "255,90,80", "110,220,140", "255,240,220"], 25, 110);
          branches = parLayer(env, m);
          const g = branches.g;
          const anchors = [], lp = [];
          needleBranch(g, -20 * k, h * 0.02, 0.5, w * 0.3, 7 * k, 0, k, anchors, lp);
          needleBranch(g, w + 20 * k, -10 * k, Math.PI - 0.55, w * 0.28, 7 * k, 0, k, anchors, lp);
          needleBranch(g, -20 * k, h * 0.74, -0.2, w * 0.2, 6 * k, 0, k, anchors, lp);
          needleBranch(g, w + 20 * k, h * 0.82, Math.PI + 0.25, w * 0.22, 6 * k, 0, k, anchors, lp);
          needleBranch(g, w * 0.6, -20 * k, Math.PI / 2 + 0.35, h * 0.2, 5 * k, 1, k, anchors, lp);
          anchors.sort(() => Math.random() - 0.5);
          baubles = anchors.slice(0, 12).map((a, i) => ({ x: a.x, y: a.y, len: rnd(14, 46) * k, r: rnd(20, 34) * k, col: COLORS[i % COLORS.length], band: Math.random() < 0.35, sp: rnd(0.6, 1.1), ph: rnd(TAU) }));
          lights = lp.sort(() => Math.random() - 0.5).slice(0, 70).map((p) => ({ ...p, sp: rnd(0.7, 2.2), ph: rnd(TAU) }));
          dust = Array.from({ length: Math.round((w * h) / 26000) }, () => ({ x: rnd(w), y: rnd(h), vy: rnd(0.05, 0.2), r: rnd(2, 5) * k, ph: rnd(TAU), a: rnd(0.2, 0.6) }));
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          const m = branches.m;
          ctx.drawImage(bg.c, 0, 0, w, h);
          const [bx, by] = parOff(env, 0.3, m);
          drawBokehField(ctx, env, bokeh, dt, t, bx, by);
          for (const d of dust) {
            d.y -= d.vy * dt;
            d.x += Math.sin(t * 0.4 + d.ph) * 0.1 * dt;
            if (d.y < -10) { d.y = h + 10; d.x = rnd(w); }
            ctx.globalCompositeOperation = "lighter";
            ctx.globalAlpha = d.a * (0.5 + 0.5 * Math.sin(t * 2 + d.ph));
            ctx.drawImage(GOLD_GLOW, d.x + bx - d.r, d.y + by - d.r, d.r * 2, d.r * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          drawPar(ctx, env, branches, 1);
          const [ox, oy] = parOff(env, 1, m);
          for (const b of baubles) bauble(b, t, ox, oy, k);
          ctx.globalCompositeOperation = "lighter";
          const flash = Math.exp(-Math.max(0, t - kickAt) * 2);
          for (const L of lights) {
            const b = clamp(0.4 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(t * L.sp + L.ph), 2) + flash * 0.8, 0, 1.6);
            const R = 13 * k;
            ctx.globalAlpha = clamp(b * 0.85, 0, 1);
            ctx.drawImage(WARM, L.x + ox - R, L.y + oy - R, R * 2, R * 2);
            ctx.globalAlpha = clamp(b, 0, 1);
            ctx.drawImage(WARM, L.x + ox - R * 0.25, L.y + oy - R * 0.25, R * 0.5, R * 0.5);
            if (b > 0.97) {
              const G = 16 * k * (b - 0.6);
              ctx.globalAlpha = clamp((b - 0.97) * 4, 0, 0.8);
              ctx.drawImage(GL, L.x + ox - G, L.y + oy - G, G * 2, G * 2);
            }
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        },
        event(name, t) { kickAt = t; },
      };
    },
  };

  // ---- Lichterkette: draped warm-white fairy lights and light curtains at the sides, deep bokeh behind ----
  SCENES.fairylights = {
    label: "Lichterkette",
    dim: 0.02,
    parallax: "layers",
    create(ctx, env) {
      let bg, bokeh, strands, flakes, waveAt = -100;
      const BLOOM = glowSprite("255,200,120", [[0, 1], [0.12, 0.55], [0.4, 0.12], [1, 0]]);
      const CORE = glowSprite("255,245,220", [[0, 1], [0.4, 0.8], [1, 0]], 16);
      const GL = glintSprite("255,236,200", 64);
      const COLORED = ["255,90,90", "110,230,140", "120,170,255", "255,190,80"];
      const BLOOMC = COLORED.map((c) => glowSprite(c, [[0, 1], [0.12, 0.55], [0.4, 0.12], [1, 0]]));
      function pos(s, u, t, k) {
        if (s.kind === "drape") {
          const sag = s.sag * (1 + 0.05 * Math.sin(t * 0.7 + s.ph));
          const x = s.x0 + (s.x1 - s.x0) * u + Math.sin(t * 0.6 + s.ph) * 4 * k * Math.sin(u * Math.PI);
          return [x, s.y0 + sag * 4 * u * (1 - u)];
        }
        return [s.x + Math.sin(t * 0.5 + s.ph) * 6 * k * u * u, -4 + s.len * u];
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#050409"], [0.6, "#0b0810"], [1, "#130c10"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.5, h * 0.15, Math.max(w, h) * 0.6, "255,170,90", 0.06);
          bokeh = makeBokehField(env, clamp(Math.round((w * h) / 28000), 18, 64), ["255,205,140", "255,180,90", "255,225,190", "255,120,90", "140,200,255"], 20, 90);
          strands = [];
          for (const [n, s0, s1, y0] of [[5, 0.1, 0.16, -2], [4, 0.16, 0.24, -6]]) {
            const hooks = [];
            for (let i = 0; i <= n; i++) hooks.push(-0.04 * w + (i / n) * 1.08 * w + rnd(-0.03, 0.03) * w);
            for (let i = 0; i < n; i++) strands.push({ kind: "drape", x0: hooks[i], x1: hooks[i + 1], y0: y0 * k, sag: h * rnd(s0, s1), ph: rnd(TAU), bulbs: [] });
          }
          for (const side of [0, 1]) {
            for (let i = 0; i < 5; i++) {
              const x = side ? w * (0.945 + i * 0.012) : w * (0.006 + i * 0.012);
              strands.push({ kind: "hang", x, len: h * rnd(0.35, 0.8), ph: rnd(TAU), bulbs: [] });
            }
          }
          for (const s of strands) {
            const L = s.kind === "drape" ? Math.hypot(s.x1 - s.x0, s.sag * 1.3) : s.len;
            const n = Math.max(4, Math.round(L / (30 * k)));
            for (let j = 0; j <= n; j++) s.bulbs.push({ u: j / n, c: Math.random() < 0.82 ? -1 : (Math.random() * COLORED.length) | 0, ph: rnd(TAU), sp: rnd(0.8, 2.2), flare: 0 });
          }
          flakes = makeSnow(env, 16000);
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          const m = 30 * k;
          ctx.drawImage(bg.c, 0, 0, w, h);
          const [bx, by] = parOff(env, 0.3, m);
          drawBokehField(ctx, env, bokeh, dt, t, bx, by);
          const [ox, oy] = parOff(env, 1, m);
          ctx.save();
          ctx.translate(ox, oy);
          ctx.strokeStyle = "rgba(30,22,16,0.9)";
          ctx.lineWidth = 1.3 * k;
          for (const s of strands) {
            ctx.beginPath();
            for (let i = 0; i <= 30; i++) { const [x, y] = pos(s, i / 30, t, k); ctx.lineTo(x, y); }
            ctx.stroke();
          }
          ctx.globalCompositeOperation = "lighter";
          const wave = t - waveAt;
          for (const s of strands) {
            for (const b of s.bulbs) {
              const [x, y0] = pos(s, b.u, t, k);
              const y = y0 + 4 * k;
              const along = s.kind === "drape" ? x / w * 8 : b.u * 4;
              let lv = 0.55 + 0.3 * Math.sin(t * 1.1 - along) + 0.15 * Math.sin(t * b.sp + b.ph);
              if (b.flare > 0) b.flare -= dt / 20; else if (Math.random() < 0.0008 * dt) b.flare = 1;
              lv += Math.max(0, b.flare) * 0.6;
              if (wave < 4) lv += 1.2 * Math.exp(-Math.pow((wave * 0.6 - x / w) * 8, 2));
              lv = clamp(lv, 0, 1.6);
              const R = 27 * k * (0.7 + 0.3 * lv);
              ctx.globalAlpha = clamp(lv * 0.75, 0, 1);
              ctx.drawImage(b.c < 0 ? BLOOM : BLOOMC[b.c], x - R, y - R, R * 2, R * 2);
              ctx.globalAlpha = clamp(lv, 0, 1);
              const r = 3.4 * k;
              ctx.drawImage(CORE, x - r, y - r, r * 2, r * 2);
              if (lv > 1.05) {
                const G = 14 * k * (lv - 0.9);
                ctx.globalAlpha = clamp(lv - 1, 0, 0.8);
                ctx.drawImage(GL, x - G, y - G, G * 2, G * 2);
              }
            }
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          ctx.restore();
          drawSnow(ctx, env, flakes, dt, t);
        },
        event(name, t) { waveAt = t; },
      };
    },
  };

  // ---- Schlittenfahrt: big moon, snowy forest in layers; a sleigh with reindeer flies by with a golden trail ----
  SCENES.sleigh = {
    label: "Schlittenfahrt",
    dim: 0.03,
    parallax: "layers",
    create(ctx, env) {
      let sky, mount, forest, ground, stars, flakes, glitter, ride, nextRide, dust, ribbon, chimney, puffs;
      const DUST = glowSprite("255,215,130", [[0, 1], [0.2, 0.5], [1, 0]], 32);
      const GLINT = glintSprite("235,242,255", 32);
      const BELL = glintSprite("255,220,140", 32);
      const SMOKE = glowSprite("170,180,205", [[0, 0.45], [0.5, 0.18], [1, 0]]);
      function deer(x, y, ph) {
        ctx.beginPath();
        ctx.ellipse(x, y, 0.44, 0.17, -0.05, 0, TAU);
        ctx.ellipse(x + 0.64, y - 0.4, 0.15, 0.075, 0.4, 0, TAU);
        ctx.fill();
        ctx.lineWidth = 0.13;
        ctx.beginPath();
        ctx.moveTo(x + 0.3, y - 0.05);
        ctx.quadraticCurveTo(x + 0.45, y - 0.2, x + 0.55, y - 0.36);
        ctx.stroke();
        ctx.lineWidth = 0.035;
        ctx.beginPath();
        for (const dx of [0, -0.08]) {
          ctx.moveTo(x + 0.56 + dx, y - 0.46);
          ctx.quadraticCurveTo(x + 0.46 + dx, y - 0.66, x + 0.3 + dx, y - 0.8);
          ctx.moveTo(x + 0.5 + dx, y - 0.6);
          ctx.lineTo(x + 0.62 + dx, y - 0.74);
          ctx.moveTo(x + 0.4 + dx, y - 0.72);
          ctx.lineTo(x + 0.44 + dx, y - 0.88);
        }
        ctx.moveTo(x - 0.42, y - 0.06);
        ctx.lineTo(x - 0.52, y - 0.16);
        ctx.stroke();
        ctx.lineWidth = 0.055;
        ctx.beginPath();
        for (const [hx, off, bias] of [[0.28, 0, 0.45], [0.2, 0.55, 0.45], [-0.3, Math.PI, -0.35], [-0.36, Math.PI + 0.55, -0.35]]) {
          const a = Math.sin(ph + off) * 0.8 + bias;
          const kx = x + hx + Math.sin(a) * 0.21, ky = y + 0.1 + Math.cos(a) * 0.21;
          const b = a - 0.9 * Math.max(0, Math.sin(ph + off + 1.2));
          ctx.moveTo(x + hx, y + 0.08);
          ctx.lineTo(kx, ky);
          ctx.lineTo(kx + Math.sin(b) * 0.21, ky + Math.cos(b) * 0.21);
        }
        ctx.stroke();
      }
      // The team in local units (1 = one reindeer body); fill = silhouette color; glints only on the final pass.
      function team(t, fill, glints) {
        ctx.fillStyle = ctx.strokeStyle = fill;
        ctx.lineCap = ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(-1.0, -0.42);
        ctx.quadraticCurveTo(-1.05, 0.05, -0.85, 0.12);
        ctx.lineTo(0.22, 0.12);
        ctx.quadraticCurveTo(0.5, 0.06, 0.52, -0.32);
        ctx.quadraticCurveTo(0.56, -0.44, 0.44, -0.4);
        ctx.lineTo(0.3, -0.18);
        ctx.lineTo(0.06, -0.06);
        ctx.lineTo(-0.72, -0.06);
        ctx.lineTo(-0.82, -0.42);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 0.05;
        ctx.beginPath();
        ctx.moveTo(-1.08, 0.3);
        ctx.lineTo(0.38, 0.3);
        ctx.quadraticCurveTo(0.68, 0.3, 0.62, 0.04);
        ctx.moveTo(-0.62, 0.12);
        ctx.lineTo(-0.62, 0.3);
        ctx.moveTo(0.04, 0.12);
        ctx.lineTo(0.04, 0.3);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-0.44, -0.26, 0.22, 0, TAU);
        ctx.arc(-0.38, -0.57, 0.12, 0, TAU);
        ctx.arc(-0.86, -0.46, 0.22, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-0.5, -0.64);
        ctx.quadraticCurveTo(-0.38, -0.72, -0.25, -0.66);
        ctx.quadraticCurveTo(-0.45, -0.8, -0.62, -0.9);
        ctx.closePath();
        ctx.arc(-0.63, -0.9, 0.05, 0, TAU);
        ctx.fill();
        ctx.lineWidth = 0.022;
        ctx.beginPath();
        ctx.moveTo(-0.32, -0.34);
        ctx.quadraticCurveTo(2.2, -0.05, 4.7, -0.12);
        ctx.stroke();
        for (let i = 0; i < 4; i++) deer(1.2 + i * 1.15, -0.04 + (i % 2) * 0.08, t * 9 + i * 0.9);
        if (glints) {
          ctx.globalCompositeOperation = "lighter";
          for (let i = 0; i < 4; i++) {
            ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 14 + i * 1.7);
            const x = 1.2 + i * 1.15 + 0.32, y = -0.12 + (i % 2) * 0.08;
            ctx.drawImage(BELL, x - 0.14, y - 0.14, 0.28, 0.28);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        }
      }
      function rideAt(r, u) {
        const P = r.pts, v = 1 - u;
        const x = v * v * v * P[0][0] + 3 * v * v * u * P[1][0] + 3 * v * u * u * P[2][0] + u * u * u * P[3][0];
        const y = v * v * v * P[0][1] + 3 * v * v * u * P[1][1] + 3 * v * u * u * P[2][1] + u * u * u * P[3][1];
        const dx = 3 * v * v * (P[1][0] - P[0][0]) + 6 * v * u * (P[2][0] - P[1][0]) + 3 * u * u * (P[3][0] - P[2][0]);
        const dy = 3 * v * v * (P[1][1] - P[0][1]) + 6 * v * u * (P[2][1] - P[1][1]) + 3 * u * u * (P[3][1] - P[2][1]);
        return [x, y, dx, dy];
      }
      function startRide(t) {
        const { w, h } = env;
        const dir = Math.random() < 0.5 ? 1 : -1;
        const X = (f) => (dir > 0 ? f * w : (1 - f) * w);
        ride = { start: t, dur: rnd(9, 13), dir, pts: [[X(-0.22), h * rnd(0.42, 0.55)], [X(0.3), h * rnd(0.05, 0.25)], [X(0.7), h * rnd(0.1, 0.35)], [X(1.25), h * rnd(0.15, 0.35)]] };
        ribbon = [];
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          const m = Math.round(30 * k);
          const ru = (x) => (x + m) / (w + 2 * m);
          sky = parLayer(env, m);
          let g = sky.g;
          g.fillStyle = vgrad(g, -m, h, [[0, "#02050f"], [0.5, "#081232"], [0.8, "#16284f"], [1, "#22375e"]]);
          g.fillRect(-m, -m, w + 2 * m, h + 2 * m);
          drawMoon(g, w * 0.7, h * 0.27, Math.min(w, h) * 0.12);
          stars = makeStars(env, Math.round((w * h) / 1800), h * 0.75);

          mount = parLayer(env, m);
          g = mount.g;
          fillRidge(g, w, h, ridge(0.55), h * 0.72, h * 0.22, vgrad(g, h * 0.5, h * 0.75, [[0, "#8396bf"], [0.4, "#3b4c74"], [1, "#1a2542"]]), (u) => 0.6 + 0.4 * Math.sin(u * 5 + 1), -m, w + m);
          fillRidge(g, w, h, ridge(0.5), h * 0.76, h * 0.1, vgrad(g, h * 0.66, h * 0.78, [[0, "#2c3c61"], [1, "#151f38"]]), null, -m, w + m);
          g.fillStyle = vgrad(g, h * 0.66, h * 0.82, [[0, "rgba(170,190,230,0)"], [0.6, "rgba(170,190,230,0.1)"], [1, "rgba(170,190,230,0)"]]);
          g.fillRect(-m, h * 0.66, w + 2 * m, h * 0.16);

          forest = parLayer(env, m);
          g = forest.g;
          const fr = ridge(0.45);
          const fy = (x) => h * 0.86 - h * 0.05 * ridgeAt(fr, ru(x));
          fillRidge(g, w, h, fr, h * 0.86, h * 0.05, vgrad(g, h * 0.8, h, [[0, "#5d719b"], [1, "#1e2a46"]]), null, -m, w + m);
          const xs = [];
          for (let x = -m; x < w + m; x += rnd(10, 22) * k) xs.push(x);
          xs.sort(() => Math.random() - 0.5);
          for (const x of xs) snowyFir(g, x, fy(x) + 4 * k, h * rnd(0.06, 0.13), { lit: 1, dark: "#0a1a18", light: "#1b3a33", snow: 0.9 });

          ground = parLayer(env, m);
          g = ground.g;
          const gr = ridge(0.4);
          const gy = (x) => h * 1.0 - h * 0.2 * ridgeAt(gr, ru(x)) * (1 - ru(x) * 0.8);
          fillRidge(g, w, h, gr, h * 1.0, h * 0.2, vgrad(g, h * 0.78, h, [[0, "#9aabcf"], [0.2, "#5d719b"], [1, "#24314f"]]), (u) => 1 - u * 0.8, -m, w + m);
          // log cabin with a warm window and chimney
          const cx = w * 0.2, cy = gy(w * 0.2) + 6 * k, cw = 60 * k, ch = 36 * k;
          g.fillStyle = "#1e1410";
          g.fillRect(cx, cy - ch, cw, ch);
          g.strokeStyle = "rgba(0,0,0,0.35)";
          g.lineWidth = 1;
          for (let yy = cy - ch + 5 * k; yy < cy; yy += 5 * k) { g.beginPath(); g.moveTo(cx, yy); g.lineTo(cx + cw, yy); g.stroke(); }
          g.fillStyle = "#140c09";
          g.fillRect(cx + cw * 0.7, cy - ch - 26 * k, 8 * k, 20 * k);
          chimney = { x: cx + cw * 0.7 + 4 * k, y: cy - ch - 27 * k, next: 0 };
          g.fillStyle = "#120c0a";
          g.beginPath();
          g.moveTo(cx - 8 * k, cy - ch);
          g.lineTo(cx + cw / 2, cy - ch - 26 * k);
          g.lineTo(cx + cw + 8 * k, cy - ch);
          g.fill();
          g.strokeStyle = "#e6edf8";
          g.lineWidth = 5 * k;
          g.lineCap = "round";
          g.beginPath();
          g.moveTo(cx - 8 * k, cy - ch);
          g.lineTo(cx + cw / 2, cy - ch - 26 * k);
          g.lineTo(cx + cw + 8 * k, cy - ch);
          g.stroke();
          g.globalCompositeOperation = "lighter";
          g.drawImage(WARM_GLOW, cx + cw * 0.18 - 40 * k, cy - ch * 0.6 - 40 * k, 80 * k, 80 * k);
          g.drawImage(WARM_GLOW, cx + cw * 0.62 - 40 * k, cy - ch * 0.6 - 40 * k, 80 * k, 80 * k);
          g.globalCompositeOperation = "source-over";
          g.fillStyle = "#ffcf75";
          g.fillRect(cx + cw * 0.12, cy - ch * 0.72, 11 * k, 11 * k);
          g.fillRect(cx + cw * 0.56, cy - ch * 0.72, 11 * k, 11 * k);
          g.fillStyle = "rgba(80,40,10,0.7)";
          g.fillRect(cx + cw * 0.12 + 5 * k, cy - ch * 0.72, 1.2 * k, 11 * k);
          g.fillRect(cx + cw * 0.56 + 5 * k, cy - ch * 0.72, 1.2 * k, 11 * k);
          snowyFir(g, w * 0.04, gy(w * 0.04) + 10 * k, h * 0.62, { lit: 1, wide: 0.5, dark: "#04110b", light: "#0f2f1f" });
          snowyFir(g, w * 0.12, gy(w * 0.12) + 10 * k, h * 0.4, { lit: 1, dark: "#04110b", light: "#0f2f1f" });
          snowyFir(g, w * 0.33, gy(w * 0.33) + 8 * k, h * 0.26, { lit: 1, dark: "#04110b", light: "#0f2f1f" });
          glitter = Array.from({ length: Math.round((w * h) / 7000) }, () => { const x = rnd(-m, w + m); return { x, y: gy(x) + rnd(3, h * 0.12), sp: rnd(0.4, 1.6), ph: rnd(TAU), s: rnd(4, 10) * k }; });
          flakes = makeSnow(env, 5200);
          dust = [];
          ribbon = [];
          puffs = [];
          ride = null;
          nextRide = 1;
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          const m = sky.m;
          drawPar(ctx, env, sky, 0.05);
          const [sx, sy] = parOff(env, 0.05, m);
          ctx.save();
          ctx.translate(sx, sy);
          drawStars(ctx, stars, t);
          ctx.restore();
          drawPar(ctx, env, mount, 0.15);
          drawPar(ctx, env, forest, 0.4);

          if (!ride && t > nextRide) startRide(t);
          if (ride) {
            const u = (t - ride.start) / ride.dur;
            if (u > 1) { ride = null; nextRide = t + rnd(8, 16); }
            else {
              const [x, y, dx, dy] = rideAt(ride, u);
              const yy = y + Math.sin(t * 4) * 4 * k;
              const s = 46 * k;
              const tilt = Math.atan2(dy, Math.abs(dx)) * 0.7;
              const back = [x - Math.cos(tilt) * ride.dir * s * 1.05, yy - Math.sin(tilt) * s * 1.05 + s * 0.2];
              ribbon.push(back);
              if (ribbon.length > 70) ribbon.shift();
              for (let i = 0; i < 3; i++) dust.push({ x: back[0] + rnd(-4, 4) * k, y: back[1] + rnd(-4, 4) * k, vx: rnd(-0.4, 0.4), vy: rnd(-0.2, 0.4), life: 0, max: rnd(90, 170), ph: rnd(TAU) });
              ctx.save();
              ctx.translate(x, yy);
              ctx.scale(ride.dir, 1);
              ctx.rotate(tilt);
              ctx.scale(s, s);
              ctx.save();
              ctx.translate(-0.025, -0.035);
              team(t, "rgba(190,210,255,0.55)", false);
              ctx.restore();
              team(t, "#030612", true);
              ctx.restore();
            }
          }
          ctx.globalCompositeOperation = "lighter";
          for (let i = 1; i < ribbon.length; i++) {
            const q = i / ribbon.length;
            ctx.strokeStyle = `rgba(255,205,120,${(q * 0.35).toFixed(3)})`;
            ctx.lineWidth = q * 5 * k;
            ctx.beginPath();
            ctx.moveTo(ribbon[i - 1][0], ribbon[i - 1][1]);
            ctx.lineTo(ribbon[i][0], ribbon[i][1]);
            ctx.stroke();
          }
          if (!ride && ribbon.length) ribbon.shift();
          for (let i = dust.length - 1; i >= 0; i--) {
            const p = dust[i];
            p.life += dt;
            if (p.life > p.max) { dust.splice(i, 1); continue; }
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vy += 0.004 * dt;
            const q = 1 - p.life / p.max;
            const R = (1.5 + 4 * q) * k;
            ctx.globalAlpha = q * (0.55 + 0.45 * Math.sin(p.life * 0.5 + p.ph));
            ctx.drawImage(DUST, p.x - R, p.y - R, R * 2, R * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";

          drawPar(ctx, env, ground, 1);
          const [gx, gy] = parOff(env, 1, m);
          chimney.next -= dt;
          if (chimney.next <= 0) { chimney.next = rnd(14, 22); puffs.push({ x: chimney.x, y: chimney.y, life: 0, max: rnd(220, 320), ph: rnd(TAU) }); }
          for (let i = puffs.length - 1; i >= 0; i--) {
            const p = puffs[i];
            p.life += dt;
            if (p.life > p.max) { puffs.splice(i, 1); continue; }
            p.y -= 0.22 * dt;
            p.x += (0.12 + Math.sin(t * 0.8 + p.ph) * 0.08) * dt;
            const q = p.life / p.max;
            const R = (5 + q * 30) * k;
            ctx.globalAlpha = 0.3 * Math.sin(Math.min(1, q * 4) * Math.PI / 2) * (1 - q);
            ctx.drawImage(SMOKE, p.x + gx - R, p.y + gy - R, R * 2, R * 2);
          }
          ctx.globalAlpha = 1;
          drawGlitter(ctx, glitter, t, GLINT, gx, gy);
          drawSnow(ctx, env, flakes, dt, t);
        },
        event(name, t) { if (!ride) startRide(t); },
      };
    },
  };

  // ---- Kerzenschein: four Advent candles at the sides with layered, flickering flames; one more lit each Advent Sunday ----
  SCENES.advent = {
    label: "Kerzenschein",
    dim: 0,
    parallax: "layers",
    create(ctx, env) {
      let bg, bokeh, deco, candles, motes, gustAt = -100, nextGust = 6;
      const FLAME_GLOW = glowSprite("255,150,60", [[0, 1], [0.15, 0.55], [0.45, 0.15], [1, 0]], 128);
      const HALO = glowSprite("255,220,150", [[0, 1], [0.3, 0.45], [1, 0]], 64);
      function candleBody(g, c) {
        const { x, base, cw, ch, lit } = c;
        const top = base - ch;
        const gr = g.createLinearGradient(x - cw / 2, 0, x + cw / 2, 0);
        gr.addColorStop(0, "#3d050c");
        gr.addColorStop(0.25, "#8f1222");
        gr.addColorStop(0.42, "#c32a3c");
        gr.addColorStop(0.55, "#a91b2e");
        gr.addColorStop(1, "#4a0710");
        g.fillStyle = gr;
        g.fillRect(x - cw / 2, top, cw, ch + 40);
        if (lit) {
          g.save();
          g.beginPath();
          g.rect(x - cw / 2, top, cw, ch);
          g.clip();
          g.globalCompositeOperation = "lighter";
          const gl = g.createLinearGradient(0, top, 0, top + cw * 1.8);
          gl.addColorStop(0, "rgba(255,120,60,0.6)");
          gl.addColorStop(1, "rgba(255,120,60,0)");
          g.fillStyle = gl;
          g.fillRect(x - cw / 2, top, cw, cw * 1.8);
          g.restore();
        }
        g.fillStyle = lit ? "#6e0b17" : "#b52234";
        g.beginPath();
        g.ellipse(x, top, cw / 2, cw * 0.16, 0, 0, TAU);
        g.fill();
        if (lit) {
          g.strokeStyle = "rgba(255,170,130,0.7)";
          g.lineWidth = cw * 0.05;
          g.beginPath();
          g.ellipse(x, top, cw / 2 - cw * 0.03, cw * 0.14, 0, Math.PI * 0.05, Math.PI * 0.95);
          g.stroke();
          for (let d = 0; d < 3; d++) {
            const dx = x + rnd(-0.42, 0.42) * cw, len = rnd(0.25, 0.9) * cw, dw = cw * rnd(0.08, 0.13);
            g.fillStyle = "#c22a3c";
            g.beginPath();
            g.moveTo(dx - dw / 2, top);
            g.lineTo(dx - dw / 2, top + len);
            g.arc(dx, top + len, dw / 2, Math.PI, 0, true);
            g.lineTo(dx + dw / 2, top);
            g.fill();
            g.fillStyle = "rgba(255,180,160,0.35)";
            g.fillRect(dx - dw * 0.3, top, dw * 0.18, len);
          }
        }
        g.strokeStyle = "#140a06";
        g.lineWidth = cw * 0.05;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(x, top);
        g.quadraticCurveTo(x + cw * 0.02, top - cw * 0.12, x + (lit ? cw * 0.06 : 0.01), top - cw * 0.2);
        g.stroke();
      }
      function orangeSlice(g, x, y, r) {
        g.fillStyle = "#b4500f";
        g.beginPath();
        g.arc(x, y, r, 0, TAU);
        g.fill();
        g.fillStyle = "#e3801f";
        g.beginPath();
        g.arc(x, y, r * 0.86, 0, TAU);
        g.fill();
        g.strokeStyle = "rgba(255,210,140,0.8)";
        g.lineWidth = r * 0.06;
        g.beginPath();
        for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82); }
        g.stroke();
        g.fillStyle = "rgba(255,225,170,0.8)";
        g.beginPath();
        g.arc(x, y, r * 0.12, 0, TAU);
        g.fill();
      }
      function strawStar(g, x, y, r, rot) {
        starPath(g, x, y, r, 0.42, rot);
        const gr = g.createRadialGradient(x, y - r * 0.3, 0, x, y, r);
        gr.addColorStop(0, "#fff3c0");
        gr.addColorStop(1, "#c8942a");
        g.fillStyle = gr;
        g.fill();
        g.strokeStyle = "rgba(255,240,190,0.7)";
        g.lineWidth = r * 0.06;
        g.stroke();
      }
      function flame(c, t, gust, ox, oy) {
        const x = c.x + c.cw * 0.06 + ox, y = c.top - c.cw * 0.2 + oy;
        const n = Math.sin(t * 7.3 + c.ph) * 0.5 + Math.sin(t * 13.1 + c.ph * 2) * 0.3 + Math.sin(t * 23.7 + c.ph * 3) * 0.2;
        const fh = c.cw * (1.35 + 0.09 * n + 0.3 * gust);
        const fw = c.cw * 0.21 * (1 - 0.15 * gust);
        const sway = (Math.sin(t * 1.7 + c.ph) * 0.06 + n * 0.03 + gust * Math.sin(t * 9 + c.ph) * 0.14) * c.cw;
        const shape = (sc) => {
          const h2 = fh * sc, w2 = fw * sc, tx = x + sway * sc, ty = y - h2;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.bezierCurveTo(x + w2 * 1.15 + sway * 0.4, y - h2 * 0.45, x + w2, y + w2 * 0.3, x, y + w2 * 0.35);
          ctx.bezierCurveTo(x - w2, y + w2 * 0.3, x - w2 * 1.15 + sway * 0.4, y - h2 * 0.45, tx, ty);
        };
        ctx.globalCompositeOperation = "lighter";
        shape(1.2);
        let gr = ctx.createRadialGradient(x, y - fh * 0.35, 0, x, y - fh * 0.35, fh);
        gr.addColorStop(0, "rgba(255,170,60,0.55)");
        gr.addColorStop(0.6, "rgba(255,110,30,0.3)");
        gr.addColorStop(1, "rgba(255,80,20,0)");
        ctx.fillStyle = gr;
        ctx.fill();
        shape(0.8);
        gr = ctx.createRadialGradient(x, y - fh * 0.28, 0, x, y - fh * 0.3, fh * 0.7);
        gr.addColorStop(0, "rgba(255,255,240,1)");
        gr.addColorStop(0.5, "rgba(255,232,160,0.9)");
        gr.addColorStop(1, "rgba(255,170,60,0)");
        ctx.fillStyle = gr;
        ctx.fill();
        ctx.fillStyle = "rgba(80,120,255,0.35)";
        ctx.beginPath();
        ctx.ellipse(x, y + fw * 0.1, fw * 0.55, fw * 0.6, 0, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = 0.85;
        const r = c.cw * 1.1;
        ctx.drawImage(HALO, x - r, y - fh * 0.45 - r, r * 2, r * 2);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = "rgba(90,40,10,0.35)";
        ctx.beginPath();
        ctx.ellipse(x, y - fw * 0.25, fw * 0.25, fh * 0.12, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#ff8a3a";
        ctx.beginPath();
        ctx.arc(x, y, c.cw * 0.03, 0, TAU);
        ctx.fill();
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          const m = Math.round(26 * k);
          bg = env.layer();
          const g0 = bg.g;
          g0.fillStyle = vgrad(g0, 0, h, [[0, "#070403"], [0.6, "#120a06"], [1, "#1c1009"]]);
          g0.fillRect(0, 0, w, h);
          bokeh = makeBokehField(env, clamp(Math.round((w * h) / 30000), 16, 56), ["255,170,80", "255,130,60", "255,210,140", "255,190,110"], 18, 70, [0, h * 0.15, w, h * 0.85]);
          const lit = adventCandlesLit();
          const cw = clamp(w * 0.04, 34 * k, 70 * k);
          const spots = [[w * 0.075, h * 0.98, 0.44], [w * 0.165, h * 1.01, 0.4], [w * 0.835, h * 1.01, 0.4], [w * 0.925, h * 0.98, 0.44]];
          candles = spots.map(([x, base, hh], i) => {
            const isLit = i < lit;
            const ch = h * hh * (isLit ? 1 - 0.1 * (lit - 1 - i) : 1);
            return { x, base, cw: cw * (i === 1 || i === 2 ? 0.92 : 1), ch, top: base - ch, lit: isLit, ph: rnd(TAU) };
          });
          deco = parLayer(env, m);
          const g = deco.g;
          for (const c of candles) candleBody(g, c);
          // greenery, oranges, straw stars and berries around the candle feet
          for (const side of [0, 1]) {
            const x0 = side ? w * 1.02 : -w * 0.02;
            for (let i = 0; i < 9; i++) {
              const ang = side ? Math.PI + rnd(-0.45, 0.15) : rnd(-0.15, 0.45);
              needleBranch(g, x0, h * rnd(0.8, 0.97), ang, w * rnd(0.14, 0.24), 6 * k, i < 3 ? 0 : 1, k, null, null);
            }
            const cxs = side ? [w * 0.8, w * 0.88, w * 0.96] : [w * 0.04, w * 0.12, w * 0.2];
            for (const cx of cxs) orangeSlice(g, cx + rnd(-10, 10) * k, h * rnd(0.8, 0.86), rnd(19, 26) * k);
            for (let i = 0; i < 4; i++) strawStar(g, (side ? w * rnd(0.76, 0.98) : w * rnd(0.02, 0.24)), h * rnd(0.77, 0.86), rnd(14, 22) * k, rnd(TAU));
            for (let i = 0; i < 10; i++) {
              const bx = side ? w * rnd(0.76, 1) : w * rnd(0, 0.24), by = h * rnd(0.8, 0.89);
              g.fillStyle = "#a10f22";
              g.beginPath();
              g.arc(bx, by, 3.2 * k, 0, TAU);
              g.fill();
              g.fillStyle = "rgba(255,200,200,0.6)";
              g.beginPath();
              g.arc(bx - k, by - k, 0.9 * k, 0, TAU);
              g.fill();
            }
          }
          motes = Array.from({ length: 50 }, () => ({ x: rnd(w), y: rnd(h), vy: rnd(0.04, 0.15), r: rnd(1, 2.5) * k, ph: rnd(TAU) }));
        },
        draw(dt, t) {
          const { w, h } = env;
          const m = deco.m;
          if (t > nextGust) { gustAt = t; nextGust = t + rnd(7, 14); }
          const ga = t - gustAt;
          const gust = ga > 0 && ga < 1.6 ? Math.sin((ga / 1.6) * Math.PI) : 0;
          ctx.drawImage(bg.c, 0, 0, w, h);
          const [bx, by] = parOff(env, 0.25, m);
          drawBokehField(ctx, env, bokeh, dt, t, bx, by);
          const [ox, oy] = parOff(env, 1, m);
          // warm room light around each burning candle
          ctx.globalCompositeOperation = "lighter";
          for (const c of candles) {
            if (!c.lit) continue;
            const flick = 0.85 + 0.1 * Math.sin(t * 9 + c.ph) + 0.05 * Math.sin(t * 23 + c.ph * 2) - gust * 0.15;
            const R = h * 0.75;
            ctx.globalAlpha = 0.6 * flick;
            ctx.drawImage(FLAME_GLOW, c.x + ox - R, c.top + oy - R, R * 2, R * 2);
          }
          for (const p of motes) {
            p.y -= p.vy * dt;
            p.x += Math.sin(t * 0.5 + p.ph) * 0.08 * dt;
            if (p.y < -5) { p.y = h + 5; p.x = rnd(w); }
            ctx.globalAlpha = 0.25 + 0.2 * Math.sin(t * 1.5 + p.ph);
            ctx.drawImage(GOLD_GLOW, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          drawPar(ctx, env, deco, 1);
          for (const c of candles) if (c.lit) flame(c, t, gust, ox, oy);
        },
        event(name, t) { gustAt = t; },
      };
    },
  };

  // ---- Feuerwerk: rockets over a city at night; peony, chrysanthemum, willow, ring and crackle bursts ----
  SCENES.fireworks = {
    label: "Feuerwerk",
    dim: 0,
    parallax: "layers",
    create(ctx, env) {
      let sky, city, stars, rockets, sparks, crackles, flashes, smoke, next;
      const PALETTE = ["255,80,80", "255,190,70", "120,220,255", "170,120,255", "120,255,150", "255,120,220", "255,240,200"];
      const sprites = {};
      const spr = (rgb) => sprites[rgb] || (sprites[rgb] = glowSprite(rgb, [[0, 1], [0.2, 0.6], [0.5, 0.12], [1, 0]], 32));
      const FLASH = glowSprite("255,235,210", [[0, 0.5], [0.3, 0.2], [1, 0]], 128);
      const SMOKE = glowSprite("150,150,175", [[0, 0.35], [0.5, 0.15], [1, 0]]);
      const CRACK = glintSprite("255,250,235", 32);
      function launch(delay = 0) {
        const { w, h, S } = env;
        const k = Math.max(S, 0.6);
        const g = 0.06 * k;
        const y0 = h * 0.97, apex = h * rnd(0.1, 0.4);
        rockets.push({ x: w * rnd(0.12, 0.88), y: y0, vx: rnd(-0.6, 0.6) * k, vy: -Math.sqrt(2 * g * (y0 - apex)), g, wait: delay });
      }
      function explode(r) {
        const k = Math.max(env.S, 0.6);
        const roll = Math.random();
        const type = roll < 0.3 ? "peony" : roll < 0.55 ? "chrys" : roll < 0.7 ? "willow" : roll < 0.85 ? "ring" : "crackle";
        const colA = type === "willow" ? "255,200,110" : pick(PALETTE);
        const colB = Math.random() < 0.35 ? pick(PALETTE) : colA;
        const n = type === "ring" ? 70 : Math.round(rnd(90, 150));
        const v0 = rnd(4.5, 7) * k * (type === "willow" ? 0.8 : 1);
        const tilt = rnd(0.35, 1), rot = rnd(TAU);
        for (let i = 0; i < n && sparks.length < 2200; i++) {
          let vx, vy;
          if (type === "ring") {
            const a = (i / n) * TAU;
            const cx = Math.cos(a) * v0, cy = Math.sin(a) * v0 * tilt;
            vx = cx * Math.cos(rot) - cy * Math.sin(rot);
            vy = cx * Math.sin(rot) + cy * Math.cos(rot);
          } else {
            const a = rnd(TAU), s = v0 * Math.pow(Math.random(), 0.35);
            vx = Math.cos(a) * s;
            vy = Math.sin(a) * s;
          }
          sparks.push({
            x: r.x, y: r.y, vx, vy, life: 0,
            max: type === "willow" ? rnd(150, 220) : rnd(60, 110),
            col: i % 2 ? colA : colB,
            drag: type === "willow" ? 0.965 : 0.975,
            grav: (type === "willow" ? 0.03 : 0.045) * k,
            tl: type === "chrys" || type === "willow" ? 5 : 2,
            crackle: type === "crackle",
          });
        }
        flashes.push({ x: r.x, y: r.y, life: 0, col: colA });
        for (let i = 0; i < 5; i++) smoke.push({ x: r.x + rnd(-40, 40) * k, y: r.y + rnd(-30, 30) * k, r: rnd(30, 70) * k, life: 0, max: rnd(300, 500), vx: rnd(0.05, 0.2) });
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          const m = Math.round(24 * k);
          sky = parLayer(env, m);
          let g = sky.g;
          g.fillStyle = vgrad(g, -m, h, [[0, "#02030a"], [0.6, "#070b1c"], [1, "#141a36"]]);
          g.fillRect(-m, -m, w + 2 * m, h + 2 * m);
          stars = makeStars(env, Math.round((w * h) / 5000), h * 0.6);
          city = parLayer(env, m);
          g = city.g;
          let x = -m;
          while (x < w + m) {
            const bw = rnd(28, 90) * k, bh = h * rnd(0.06, 0.24);
            const top = h - bh;
            g.fillStyle = "#04050b";
            g.fillRect(x, top, bw - 1, bh + 2);
            if (Math.random() < 0.15) { g.fillRect(x + bw * 0.45, top - bh * 0.3, bw * 0.08, bh * 0.3); g.fillStyle = "rgba(255,60,60,0.9)"; g.fillRect(x + bw * 0.46, top - bh * 0.3 - 2 * k, 2 * k, 2 * k); }
            const ws = 4.5 * k;
            for (let wy = top + ws; wy < h - ws; wy += ws * 2.2) {
              for (let wx = x + ws; wx < x + bw - ws * 1.5; wx += ws * 1.9) {
                if (Math.random() < 0.25) { g.fillStyle = `rgba(${pick(["255,205,140", "255,225,170", "170,210,255"])},${rnd(0.15, 0.6).toFixed(2)})`; g.fillRect(wx, wy, ws * 0.9, ws * 1.2); }
              }
            }
            x += bw;
          }
          rockets = [];
          sparks = [];
          crackles = [];
          flashes = [];
          smoke = [];
          next = 0.5;
          // start with two bursts already in the sky
          for (let i = 0; i < 2; i++) explode({ x: w * rnd(0.25, 0.75), y: h * rnd(0.15, 0.35) });
          for (const p of sparks) { p.life = 12; p.x += p.vx * 10; p.y += p.vy * 10; }
          flashes.length = 0;
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          const m = sky.m;
          drawPar(ctx, env, sky, 0.05);
          const [sx, sy] = parOff(env, 0.05, m);
          ctx.save();
          ctx.translate(sx, sy);
          drawStars(ctx, stars, t, 0.6);
          ctx.restore();
          if (t > next) { next = t + rnd(0.6, 1.8); launch(); if (Math.random() < 0.25) launch(rnd(5, 20)); }
          ctx.globalCompositeOperation = "lighter";
          for (let i = flashes.length - 1; i >= 0; i--) {
            const f = flashes[i];
            f.life += dt;
            if (f.life > 30) { flashes.splice(i, 1); continue; }
            const R = h * 0.5;
            ctx.globalAlpha = 0.5 * (1 - f.life / 30);
            ctx.drawImage(FLASH, f.x - R, f.y - R, R * 2, R * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          for (let i = smoke.length - 1; i >= 0; i--) {
            const p = smoke[i];
            p.life += dt;
            if (p.life > p.max) { smoke.splice(i, 1); continue; }
            p.x += p.vx * dt;
            p.y -= 0.03 * dt;
            const q = p.life / p.max;
            ctx.globalAlpha = 0.25 * Math.sin(q * Math.PI);
            const R = p.r * (1 + q);
            ctx.drawImage(SMOKE, p.x - R, p.y - R, R * 2, R * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "lighter";
          ctx.lineCap = "round";
          for (let i = rockets.length - 1; i >= 0; i--) {
            const r = rockets[i];
            if (r.wait > 0) { r.wait -= dt; continue; }
            r.x += r.vx * dt;
            r.y += r.vy * dt;
            r.vy += r.g * dt;
            ctx.strokeStyle = "rgba(255,210,150,0.8)";
            ctx.lineWidth = 1.6 * k;
            ctx.beginPath();
            ctx.moveTo(r.x, r.y);
            ctx.lineTo(r.x - r.vx * 3, r.y - r.vy * 3);
            ctx.stroke();
            if (Math.random() < 0.6) sparks.push({ x: r.x, y: r.y, vx: rnd(-0.3, 0.3), vy: rnd(0, 0.6), life: 0, max: rnd(15, 30), col: "255,190,110", drag: 0.95, grav: 0.02 * k, tl: 1, crackle: false });
            if (r.vy > -0.4) { explode(r); rockets.splice(i, 1); }
          }
          // sparks, batched by color and brightness
          const paths = new Map();
          for (let i = sparks.length - 1; i >= 0; i--) {
            const p = sparks[i];
            p.life += dt;
            if (p.life > p.max) { sparks.splice(i, 1); continue; }
            const d = Math.pow(p.drag, dt);
            p.vx *= d;
            p.vy = p.vy * d + p.grav * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            const q = 1 - p.life / p.max;
            const bucket = Math.min(3, Math.floor(q * 4));
            const key = p.col + "|" + bucket;
            let path = paths.get(key);
            if (!path) { path = []; paths.set(key, path); }
            path.push(p.x, p.y, p.x - p.vx * p.tl, p.y - p.vy * p.tl);
            if (q > 0.55 && (i & 3) === 0) { const R = 9 * k * q; ctx.globalAlpha = q * 0.6; ctx.drawImage(spr(p.col), p.x - R, p.y - R, R * 2, R * 2); }
            if (p.crackle && p.life > p.max * 0.55 && Math.random() < 0.04 * dt) crackles.push({ x: p.x + rnd(-6, 6) * k, y: p.y + rnd(-6, 6) * k, life: 0 });
          }
          ctx.globalAlpha = 1;
          for (const [key, pts] of paths) {
            const [col, b] = key.split("|");
            ctx.strokeStyle = `rgba(${col},${(0.3 + b * 0.23).toFixed(2)})`;
            ctx.lineWidth = (1.5 + b * 0.5) * k;
            ctx.beginPath();
            for (let j = 0; j < pts.length; j += 4) { ctx.moveTo(pts[j], pts[j + 1]); ctx.lineTo(pts[j + 2], pts[j + 3]); }
            ctx.stroke();
          }
          for (let i = crackles.length - 1; i >= 0; i--) {
            const c = crackles[i];
            c.life += dt;
            if (c.life > 8) { crackles.splice(i, 1); continue; }
            const R = 7 * k;
            ctx.globalAlpha = 1 - c.life / 8;
            ctx.drawImage(CRACK, c.x - R, c.y - R, R * 2, R * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          drawPar(ctx, env, city, 0.6);
        },
        // New song: a finale of rockets.
        event() { for (let i = 0; i < 6; i++) launch(i * 9); },
      };
    },
  };

  // ---- Mondsee: calm lake at night; moon glitter path, rippling reflection, mist and rings on the water ----
  SCENES.moonlake = {
    label: "Mondsee",
    dim: 0.03,
    create(ctx, env) {
      let sky, refl, stars, hz, mx, mr, rows, ripples, nextRipple, mist;
      const MIST = glowSprite("170,190,230", [[0, 0.5], [0.5, 0.2], [1, 0]], 128);
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          hz = h * 0.6;
          mx = w * 0.64;
          mr = Math.min(w, h) * 0.065;
          sky = env.layer();
          let g = sky.g;
          g.fillStyle = vgrad(g, 0, hz, [[0, "#03060f"], [0.6, "#0a1430"], [1, "#1b2a50"]]);
          g.fillRect(0, 0, w, hz + 2);
          for (const s of makeStars(env, Math.round((w * h) / 3000), hz * 0.9)) {
            g.fillStyle = `rgba(225,232,255,${(s.b * 0.6).toFixed(2)})`;
            g.fillRect(s.x, s.y, s.r * 0.8, s.r * 0.8);
          }
          drawMoon(g, mx, h * 0.2, mr);
          fillRidge(g, w, hz, ridge(0.55), hz, h * 0.16, "#0d1730", (u) => 0.4 + 0.6 * Math.abs(Math.sin(u * 3 + 0.5)));
          fillRidge(g, w, hz, ridge(0.5), hz, h * 0.07, "#070c1b");
          g.fillStyle = "#050a16";
          for (let x = -10; x < w + 10; x += rnd(6, 16) * k) fir(g, x, hz + 1, h * rnd(0.015, 0.04));
          // mirror the sky into the water, darker further down
          refl = env.layer();
          g = refl.g;
          g.save();
          g.translate(0, hz * 2);
          g.scale(1, -1);
          g.drawImage(sky.c, 0, 0, w, h);
          g.restore();
          g.fillStyle = vgrad(g, hz, h, [[0, "rgba(2,6,16,0.35)"], [1, "rgba(2,5,12,0.85)"]]);
          g.fillRect(0, hz, w, h - hz);
          stars = makeStars(env, Math.round((w * h) / 3500), hz * 0.85);
          rows = [];
          for (let y = hz + 2; y < h; y += 2 + ((y - hz) / (h - hz)) * 5) rows.push(y);
          ripples = [];
          nextRipple = rnd(4, 10);
          mist = Array.from({ length: 5 }, () => ({ x: rnd(w), w: rnd(0.3, 0.6) * w, v: rnd(0.05, 0.15) * k, a: rnd(0.04, 0.08) }));
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ctx.drawImage(sky.c, 0, 0, w, h);
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, w, hz);
          ctx.clip();
          drawStars(ctx, stars, t, 0.6);
          ctx.restore();
          // reflection in wavy horizontal strips
          const px = env.px;
          for (let i = 0; i < rows.length; i++) {
            const y = rows[i], y2 = i + 1 < rows.length ? rows[i + 1] : h;
            const depth = (y - hz) / (h - hz);
            const dx = (Math.sin(y * 0.09 + t * 1.3) + 0.6 * Math.sin(y * 0.031 - t * 0.7)) * (1 + depth * 6) * k;
            ctx.drawImage(refl.c, 0, y * px, refl.c.width, Math.max(1, (y2 - y) * px), dx, y, w, y2 - y + 0.5);
          }
          // moon glitter path
          ctx.globalCompositeOperation = "lighter";
          for (let i = 0; i < rows.length; i++) {
            const y = rows[i];
            const depth = (y - hz) / (h - hz);
            const spread = mr * 0.7 + (y - hz) * 0.32;
            for (let j = 0; j < 4; j++) {
              const ph = i * 12.9898 + j * 78.233;
              const xo = Math.sin(ph + t * (0.5 + j * 0.2)) * spread;
              const wd = (4 + (y - hz) * 0.035) * k * (0.4 + 0.6 * Math.abs(Math.sin(ph * 3 + t * 2.1)));
              ctx.fillStyle = `rgba(230,236,255,${(0.5 * (0.35 + 0.65 * Math.abs(Math.sin(ph * 1.7 + t * 1.9))) * (1 - depth * 0.8)).toFixed(3)})`;
              ctx.fillRect(mx + xo - wd / 2, y, wd, Math.max(1, 1.1 * k));
            }
          }
          for (const f of mist) {
            f.x += f.v * dt;
            if (f.x - f.w > w) f.x = -f.w;
            ctx.globalAlpha = f.a;
            ctx.drawImage(MIST, f.x - f.w, hz - h * 0.05, f.w * 2, h * 0.12);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          if (t > nextRipple) { nextRipple = t + rnd(8, 18); ripples.push({ x: rnd(w * 0.1, w * 0.9), y: rnd(hz + (h - hz) * 0.15, h * 0.95), t0: t }); }
          for (let i = ripples.length - 1; i >= 0; i--) {
            const r = ripples[i];
            const age = t - r.t0;
            if (age > 5) { ripples.splice(i, 1); continue; }
            const persp = 0.25 + ((r.y - hz) / (h - hz)) * 0.15;
            for (let j = 0; j < 3; j++) {
              const rad = (age * 26 + j * 12) * k;
              ctx.strokeStyle = `rgba(200,215,255,${(0.25 * (1 - age / 5)).toFixed(3)})`;
              ctx.lineWidth = 1 * k;
              ctx.beginPath();
              ctx.ellipse(r.x, r.y, rad, rad * persp, 0, 0, TAU);
              ctx.stroke();
            }
          }
        },
        event(name, t) { ripples.push({ x: mx + rnd(-80, 80), y: hz + (env.h - hz) * rnd(0.2, 0.5), t0: t }); },
      };
    },
  };

  // ---- Herbstwald: golden-hour forest, light shafts, tumbling maple leaves, gusts of wind ----
  SCENES.autumn = {
    label: "Herbstwald",
    dim: 0.12,
    create(ctx, env) {
      let bg, leaves, rays, motes, gustAt = -100, nextGust = 5;
      const LEAF_COLORS = ["#e8671c", "#d4381c", "#f0a21a", "#b8401a", "#9c5a1e", "#f2c23a"];
      const LEAVES = LEAF_COLORS.flatMap((col) => [true, false].map((maple) => {
        const c = document.createElement("canvas");
        c.width = c.height = 64;
        const g = c.getContext("2d");
        g.translate(32, 34);
        g.beginPath();
        if (maple) {
          for (let i = 0; i <= 240; i++) {
            const a = (i / 240) * TAU;
            const lobe = Math.abs(Math.cos(a * 2.5));
            const r = 27 * (0.58 + 0.42 * Math.pow(lobe, 1.6)) * (0.78 + 0.22 * Math.cos(a)) * (1 - 0.06 * Math.abs(Math.sin(a * 22)));
            const ang = a - Math.PI / 2;
            g.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
          }
        } else {
          g.moveTo(0, -30);
          g.bezierCurveTo(21, -16, 17, 14, 0, 26);
          g.bezierCurveTo(-17, 14, -21, -16, 0, -30);
        }
        g.closePath();
        const gr = g.createRadialGradient(-6, -8, 2, 0, 0, 30);
        gr.addColorStop(0, "#fff1c0");
        gr.addColorStop(0.25, col);
        gr.addColorStop(1, "#3a1406");
        g.fillStyle = gr;
        g.fill();
        g.strokeStyle = "rgba(255,230,170,0.35)";
        g.lineWidth = 1.2;
        g.beginPath();
        for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU - Math.PI / 2; g.moveTo(0, 4); g.lineTo(Math.cos(a) * 22, Math.sin(a) * 22); }
        g.moveTo(0, 4);
        g.lineTo(0, 28);
        g.stroke();
        return c;
      }));
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#170a06"], [0.4, "#3a190b"], [0.66, "#7a3512"], [1, "#24100a"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.55, h * 0.62, Math.max(w, h) * 0.5, "255,170,80", 0.35);
          radial(g, w * 0.55, h * 0.62, Math.max(w, h) * 0.15, "255,220,150", 0.35);
          for (const [n, wmin, wmax, col, alpha] of [[40, 5, 12, "58,26,16", 0.55], [22, 12, 28, "31,14,8", 0.85], [6, 40, 90, "12,6,4", 1]]) {
            for (let i = 0; i < n; i++) {
              const x = col === "12,6,4" ? (Math.random() < 0.5 ? rnd(-0.05, 0.22) : rnd(0.78, 1.05)) * w : rnd(w);
              const tw = rnd(wmin, wmax) * k;
              g.fillStyle = `rgba(${col},${alpha})`;
              g.beginPath();
              g.moveTo(x - tw / 2, h + 5);
              g.lineTo(x - tw * 0.35, -5);
              g.lineTo(x + tw * 0.35, -5);
              g.lineTo(x + tw / 2, h + 5);
              g.fill();
              g.strokeStyle = `rgba(${col},${alpha})`;
              g.lineWidth = tw * 0.18;
              for (let b = 0; b < 3; b++) {
                const by = h * rnd(0.05, 0.5), dir = Math.random() < 0.5 ? -1 : 1;
                g.beginPath();
                g.moveTo(x, by);
                g.quadraticCurveTo(x + dir * tw * 2, by - tw, x + dir * tw * rnd(3, 6), by - tw * rnd(2, 4));
                g.stroke();
              }
            }
            g.fillStyle = "rgba(255,150,70,0.06)";
            g.fillRect(0, 0, w, h);
          }
          for (let i = 0; i < (w * h) / 2500; i++) {
            const s = rnd(5, 14) * k;
            g.globalAlpha = rnd(0.35, 0.8);
            g.drawImage(pick(LEAVES), rnd(-20, w), h * rnd(0.9, 1.02), s, s);
          }
          for (let i = 0; i < 260; i++) {
            const s = rnd(10, 26) * k;
            g.globalAlpha = rnd(0.25, 0.6);
            g.drawImage(pick(LEAVES), rnd(-20, w), h * rnd(-0.04, 0.12) * (Math.random() < 0.5 ? 1 : 1.5), s, s);
          }
          g.globalAlpha = 1;
          rays = Array.from({ length: 6 }, () => ({ x: w * rnd(0.3, 0.8), top: rnd(30, 80) * k, bot: rnd(160, 360) * k, sw: rnd(0.03, 0.08), sp: rnd(0.08, 0.18), ph: rnd(TAU), a: rnd(0.03, 0.07) }));
          leaves = Array.from({ length: clamp(Math.round((w * h) / 18000), 30, 100) }, () => ({
            x: rnd(w), y: rnd(h), s: rnd(18, 36) * k, rot: rnd(TAU), vr: rnd(-0.04, 0.04), flip: rnd(TAU), vf: rnd(0.02, 0.07),
            vx: rnd(0.1, 0.5), vy: rnd(0.5, 1.2), ph: rnd(TAU), spr: (Math.random() * LEAVES.length) | 0, a: rnd(0.7, 1),
          }));
          motes = Array.from({ length: 60 }, () => ({ x: rnd(w), y: rnd(h), vy: rnd(-0.08, 0.08), vx: rnd(0.02, 0.1), r: rnd(1, 2.4) * k, ph: rnd(TAU) }));
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          if (t > nextGust) { gustAt = t; nextGust = t + rnd(8, 16); }
          const ga = t - gustAt;
          const gust = ga > 0 && ga < 3 ? Math.sin((ga / 3) * Math.PI) : 0;
          ctx.globalCompositeOperation = "lighter";
          for (const r of rays) {
            const ang = 0.35 + Math.sin(t * r.sp + r.ph) * r.sw;
            const len = h * 1.1;
            const x2 = r.x - Math.sin(ang) * len;
            const gr = ctx.createLinearGradient(r.x, 0, x2, len);
            gr.addColorStop(0, `rgba(255,200,120,${r.a})`);
            gr.addColorStop(1, "rgba(255,200,120,0)");
            ctx.fillStyle = gr;
            ctx.beginPath();
            ctx.moveTo(r.x - r.top / 2, -5);
            ctx.lineTo(r.x + r.top / 2, -5);
            ctx.lineTo(x2 + r.bot / 2, len);
            ctx.lineTo(x2 - r.bot / 2, len);
            ctx.closePath();
            ctx.fill();
          }
          for (const p of motes) {
            p.x += (p.vx + gust * 0.6) * dt;
            p.y += (p.vy + Math.sin(t * 0.6 + p.ph) * 0.05) * dt;
            if (p.x > w + 5) p.x = -5;
            if (p.y < -5) p.y = h + 5; else if (p.y > h + 5) p.y = -5;
            ctx.globalAlpha = 0.25 + 0.25 * Math.sin(t * 1.3 + p.ph);
            ctx.drawImage(GOLD_GLOW, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          const px = env.px;
          for (const l of leaves) {
            l.x += (l.vx + Math.sin(t * 0.8 + l.ph) * 0.4 + gust * 3.2) * dt;
            l.y += (l.vy - gust * 0.3) * dt;
            l.rot += (l.vr + gust * 0.05) * dt;
            l.flip += l.vf * dt * (1 + gust * 2);
            if (l.y > h + 30 || l.x > w + 30) { l.x = rnd(-w * 0.3, w); l.y = -30; }
            const sx = Math.cos(l.flip);
            ctx.setTransform(px, 0, 0, px, l.x * px, l.y * px);
            ctx.rotate(l.rot);
            ctx.scale(Math.abs(sx) < 0.1 ? 0.1 : sx, 1);
            ctx.globalAlpha = l.a;
            ctx.drawImage(LEAVES[l.spr], -l.s / 2, -l.s / 2, l.s, l.s);
          }
          ctx.setTransform(px, 0, 0, px, 0, 0);
          ctx.globalAlpha = 1;
        },
        event(name, t) { gustAt = t; },
      };
    },
  };

  // ---- Gewitter: rolling clouds, heavy rain, branching lightning that lights up the clouds ----
  SCENES.storm = {
    label: "Gewitter",
    dim: 0.04,
    create(ctx, env) {
      let sky, clouds, clouds2, land, layers, bolts, nextBolt, flash, lastT = 0;
      function cloudLayer(lw, lh, n, rgb, k) {
        const l = env.layer(lw, lh);
        const g = l.g;
        for (let i = 0; i < n; i++) {
          const x = rnd(lw), y = Math.pow(Math.random(), 1.6) * lh * 0.85, r = rnd(60, 200) * k, a = rnd(0.2, 0.45);
          // draw each blob also shifted by the layer width so the strip tiles seamlessly
          for (const dx of [-lw, 0, lw]) radial(g, x + dx, y, r, rgb, a);
        }
        return l;
      }
      function makeBolt(x0, y0, y1, k) {
        const segs = [];
        const grow = (x, y, ang, len, wid, depth) => {
          const steps = Math.max(4, Math.round(len / (18 * k)));
          for (let i = 0; i < steps; i++) {
            const a = ang + gauss() * 0.45;
            const nx = x + Math.cos(a) * (len / steps), ny = y + Math.sin(a) * (len / steps);
            segs.push([x, y, nx, ny, wid]);
            if (depth < 2 && Math.random() < 0.18) grow(nx, ny, ang + (Math.random() < 0.5 ? -1 : 1) * rnd(0.4, 0.9), len * rnd(0.2, 0.4), wid * 0.5, depth + 1);
            x = nx;
            y = ny;
          }
        };
        grow(x0, y0, Math.PI / 2, y1 - y0, 2.6 * k, 0);
        return segs;
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          sky = env.layer();
          let g = sky.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#04060b"], [0.5, "#0d121b"], [1, "#171c26"]]);
          g.fillRect(0, 0, w, h);
          clouds = cloudLayer(w * 1.6, h * 0.6, 160, "60,68,86", k);
          clouds2 = cloudLayer(w * 1.6, h * 0.45, 110, "32,38,52", k);
          land = env.layer();
          g = land.g;
          const rr = ridge(0.5);
          fillRidge(g, w, h, rr, h * 0.95, h * 0.1, "#05070b");
          g.fillStyle = "#04060a";
          for (let x = -10; x < w + 10; x += rnd(18, 60) * k) fir(g, x, h * 0.95 - h * 0.1 * ridgeAt(rr, x / w) + 4, h * rnd(0.05, 0.14));
          const mk = (div, len, spd, lw, a) => ({
            lw: lw * k, a,
            drops: Array.from({ length: Math.round((w * h) / div) }, () => ({ x: rnd(-w * 0.3, w), y: rnd(-h, h), l: rnd(len[0], len[1]) * k, v: rnd(spd[0], spd[1]) * k })),
          });
          layers = [mk(4500, [10, 18], [10, 13], 0.7, 0.2), mk(8000, [18, 30], [15, 19], 1, 0.3), mk(20000, [30, 46], [21, 27], 1.4, 0.42)];
          bolts = [];
          nextBolt = rnd(2, 5);
          flash = 0;
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          lastT = t;
          ctx.drawImage(sky.c, 0, 0, w, h);
          const off2 = (t * 6 * k) % (w * 1.6), off1 = (t * 14 * k) % (w * 1.6);
          for (const [l, off, y] of [[clouds2, off2, -h * 0.05], [clouds, off1, -h * 0.08]]) {
            ctx.drawImage(l.c, -off, y, w * 1.6, l === clouds ? h * 0.6 : h * 0.45);
            ctx.drawImage(l.c, -off + w * 1.6, y, w * 1.6, l === clouds ? h * 0.6 : h * 0.45);
          }
          if (t > nextBolt) {
            nextBolt = t + rnd(3.5, 9);
            bolts.push({ segs: makeBolt(w * rnd(0.1, 0.9), h * rnd(0.05, 0.2), h * rnd(0.6, 0.95), k), t0: t });
          }
          flash = 0;
          ctx.globalCompositeOperation = "lighter";
          ctx.lineCap = "round";
          for (let i = bolts.length - 1; i >= 0; i--) {
            const b = bolts[i];
            const age = t - b.t0;
            if (age > 0.55) { bolts.splice(i, 1); continue; }
            const a = age < 0.07 ? 1 : age < 0.13 ? 0.15 : age < 0.22 ? 0.9 : Math.max(0, 1 - (age - 0.22) / 0.33);
            flash = Math.max(flash, a);
            for (const [mul, col] of [[7, "rgba(120,150,255,0.12)"], [2.6, "rgba(175,195,255,0.5)"], [1, "rgba(255,255,255,0.95)"]]) {
              ctx.strokeStyle = col;
              ctx.globalAlpha = a;
              for (const [x1, y1, x2, y2, wd] of b.segs) {
                ctx.lineWidth = wd * mul;
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
              }
            }
          }
          if (flash > 0) {
            ctx.globalAlpha = flash * 0.7;
            ctx.drawImage(clouds.c, -off1, -h * 0.08, w * 1.6, h * 0.6);
            ctx.drawImage(clouds.c, -off1 + w * 1.6, -h * 0.08, w * 1.6, h * 0.6);
            ctx.globalAlpha = flash * 0.12;
            ctx.fillStyle = "rgb(190,205,255)";
            ctx.fillRect(0, 0, w, h);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          ctx.drawImage(land.c, 0, 0, w, h);
          const wind = 0.3 + Math.sin(t * 0.2) * 0.12;
          for (const L of layers) {
            ctx.strokeStyle = `rgba(175,195,235,${L.a})`;
            ctx.lineWidth = L.lw;
            ctx.beginPath();
            for (const d of L.drops) {
              d.y += d.v * dt;
              d.x += d.v * wind * dt;
              if (d.y - d.l > h) { d.y = -rnd(0, h * 0.3); d.x = rnd(-w * 0.3, w); }
              ctx.moveTo(d.x, d.y);
              ctx.lineTo(d.x - wind * d.l, d.y - d.l);
            }
            ctx.stroke();
          }
        },
        event() { nextBolt = lastT; },
      };
    },
  };

  // ---- Cyberpunk: neon city in the rain, flickering signs, flying cars, sweeping searchlights ----
  SCENES.cyberpunk = {
    label: "Cyberpunk",
    dim: 0.06,
    create(ctx, env) {
      let bg, mid, signs, cars, beams, rain, burstAt = -100;
      const NEON = ["0,240,255", "255,43,214", "255,200,60", "120,255,140", "160,100,255"];
      const GLOW = NEON.map((c) => glowSprite(c, [[0, 0.8], [0.3, 0.3], [1, 0]]));
      const HEAD = glowSprite("255,250,235", [[0, 1], [0.3, 0.4], [1, 0]], 32);
      const TAIL = glowSprite("255,60,80", [[0, 1], [0.3, 0.4], [1, 0]], 32);
      function skyline(g, base, hMin, hMax, wMin, wMax, body, winCols, winP, k, collect) {
        let x = -20 * k;
        while (x < env.w + 20 * k) {
          const bw = rnd(wMin, wMax) * k, bh = env.h * rnd(hMin, hMax);
          const top = base - bh;
          g.fillStyle = body;
          g.fillRect(x, top, bw - 1.5 * k, bh + 4);
          if (Math.random() < 0.25) { g.fillRect(x + bw * 0.4, top - bh * 0.18, bw * 0.06, bh * 0.18); }
          const ws = 3.4 * k;
          // some towers are busy, most are quiet, so the windows cluster like a real skyline
          const busy = Math.random() < 0.35 ? 2.6 : 0.35;
          for (let wy = top + ws * 2; wy < base - ws; wy += ws * 2.4) {
            for (let wx = x + ws; wx < x + bw - ws * 2; wx += ws * 2) {
              if (Math.random() < winP * busy) { g.fillStyle = `rgba(${pick(winCols)},${rnd(0.2, 0.7).toFixed(2)})`; g.fillRect(wx, wy, ws, ws * 1.3); }
            }
          }
          if (collect && Math.random() < 0.55) {
            const vertical = Math.random() < 0.5;
            const sw = vertical ? rnd(16, 26) * k : rnd(60, Math.max(62, bw * 0.9 / k)) * k;
            const sh = vertical ? rnd(80, 170) * k : rnd(18, 30) * k;
            collect.push({ x: x + rnd(0.05, 0.4) * bw, y: top + rnd(0.08, 0.5) * bh, w: sw, h: sh, c: (Math.random() * NEON.length) | 0, ph: rnd(TAU), flick: Math.random() < 0.3, vertical });
          }
          x += bw;
        }
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          bg = env.layer();
          let g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#05020c"], [0.5, "#15062a"], [0.8, "#2b0a3d"], [1, "#3a0b3e"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.5, h * 0.95, w * 0.7, "255,43,214", 0.12);
          radial(g, w * 0.15, h * 0.85, w * 0.4, "0,240,255", 0.08);
          skyline(g, h * 1.0, 0.25, 0.6, 30, 70, "#10061f", ["120,90,200", "80,200,255"], 0.1, k, null);
          g.fillStyle = vgrad(g, h * 0.5, h, [[0, "rgba(60,10,80,0)"], [1, "rgba(80,10,90,0.35)"]]);
          g.fillRect(0, h * 0.5, w, h * 0.5);
          mid = env.layer();
          signs = [];
          skyline(mid.g, h * 1.02, 0.3, 0.75, 50, 120, "#07030f", ["255,200,120", "0,240,255", "255,43,214"], 0.08, k, signs);
          cars = Array.from({ length: clamp(Math.round((w * h) / 70000), 8, 26) }, () => ({ x: rnd(w), y: h * rnd(0.12, 0.6), v: rnd(1.2, 3.2) * k * (Math.random() < 0.5 ? -1 : 1), s: rnd(0.6, 1.3) }));
          beams = [0, 1, 2].map((i) => ({ x: w * (0.2 + i * 0.3), sp: rnd(0.15, 0.3), ph: rnd(TAU), c: i % 2 ? "255,43,214" : "0,240,255" }));
          rain = Array.from({ length: Math.round((w * h) / 9000) }, () => ({ x: rnd(w), y: rnd(h), l: rnd(10, 24) * k, v: rnd(12, 20) * k }));
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ctx.drawImage(bg.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "lighter";
          for (const b of beams) {
            const ang = -Math.PI / 2 + Math.sin(t * b.sp + b.ph) * 0.5;
            const len = h * 1.2, sp = 0.05;
            const gr = ctx.createLinearGradient(b.x, h, b.x + Math.cos(ang) * len, h + Math.sin(ang) * len);
            gr.addColorStop(0, `rgba(${b.c},0.12)`);
            gr.addColorStop(1, `rgba(${b.c},0)`);
            ctx.fillStyle = gr;
            ctx.beginPath();
            ctx.moveTo(b.x, h);
            ctx.lineTo(b.x + Math.cos(ang - sp) * len, h + Math.sin(ang - sp) * len);
            ctx.lineTo(b.x + Math.cos(ang + sp) * len, h + Math.sin(ang + sp) * len);
            ctx.closePath();
            ctx.fill();
          }
          for (const c of cars) {
            c.x += c.v * dt;
            if (c.x < -60) c.x = w + 60; else if (c.x > w + 60) c.x = -60;
            const dir = Math.sign(c.v);
            const R = 6 * k * c.s;
            const gr = ctx.createLinearGradient(c.x, c.y, c.x - dir * 60 * k * c.s, c.y);
            gr.addColorStop(0, "rgba(255,80,110,0.5)");
            gr.addColorStop(1, "rgba(255,80,110,0)");
            ctx.strokeStyle = gr;
            ctx.lineWidth = 2 * k * c.s;
            ctx.beginPath();
            ctx.moveTo(c.x, c.y);
            ctx.lineTo(c.x - dir * 60 * k * c.s, c.y);
            ctx.stroke();
            ctx.drawImage(HEAD, c.x + dir * 6 * k * c.s - R, c.y - R, R * 2, R * 2);
            ctx.drawImage(TAIL, c.x - dir * 6 * k * c.s - R * 0.7, c.y - R * 0.7, R * 1.4, R * 1.4);
          }
          ctx.globalCompositeOperation = "source-over";
          ctx.drawImage(mid.c, 0, 0, w, h);
          const burst = Math.exp(-Math.max(0, t - burstAt) * 1.5);
          for (const s of signs) {
            let on = 0.75 + 0.25 * Math.sin(t * 2 + s.ph);
            if (s.flick && Math.sin(t * 13 + s.ph * 7) > 0.92) on *= 0.15;
            if (burst > 0.05 && Math.sin(t * 40 + s.ph * 9) > 0.3) on = Math.min(1.4, on + burst);
            const col = NEON[s.c];
            ctx.globalCompositeOperation = "lighter";
            ctx.globalAlpha = clamp(on * 0.55, 0, 1);
            ctx.drawImage(GLOW[s.c], s.x - s.w * 0.6, s.y - s.h * 0.6, s.w * 2.2, s.h * 2.2);
            ctx.globalAlpha = clamp(on, 0, 1);
            ctx.globalCompositeOperation = "source-over";
            ctx.strokeStyle = `rgb(${col})`;
            ctx.lineWidth = 1.6 * k;
            ctx.strokeRect(s.x, s.y, s.w, s.h);
            ctx.fillStyle = `rgba(${col},0.85)`;
            if (s.vertical) for (let yy = s.y + 4 * k; yy < s.y + s.h - 6 * k; yy += 9 * k) ctx.fillRect(s.x + s.w * 0.25, yy, s.w * 0.5, 5 * k);
            else for (let xx = s.x + 4 * k; xx < s.x + s.w - 6 * k; xx += 8 * k) ctx.fillRect(xx, s.y + s.h * 0.3, 5 * k, s.h * 0.4);
          }
          ctx.globalAlpha = 1;
          ctx.strokeStyle = "rgba(150,200,255,0.22)";
          ctx.lineWidth = 0.8 * k;
          ctx.beginPath();
          for (const d of rain) {
            d.y += d.v * dt;
            d.x -= d.v * 0.08 * dt;
            if (d.y > h + d.l) { d.y = -d.l; d.x = rnd(w * 1.1); }
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d.x + d.l * 0.08, d.y - d.l);
          }
          ctx.stroke();
        },
        event(name, t) { burstAt = t; },
      };
    },
  };

  // ---- Laternen: sky lanterns rising from a lake at dusk, mirrored in the water ----
  SCENES.lanterns = {
    label: "Laternen",
    dim: 0.04,
    create(ctx, env) {
      let bg, hz, lanterns, spawnQueue = 0;
      const GLOW = glowSprite("255,170,70", [[0, 0.75], [0.25, 0.3], [0.6, 0.06], [1, 0]]);
      const newLantern = (any) => {
        const { w, h } = env;
        const d = Math.pow(Math.random(), 1.3);
        return {
          x: rnd(w), y: any ? rnd(-h * 0.1, hz) : hz + rnd(0, 20), s: (7 + d * 22) * Math.max(env.S, 0.6),
          vy: 0.18 + d * 0.5, sw: rnd(0.15, 0.45), ph: rnd(TAU), fl: rnd(TAU), d,
        };
      };
      function lantern(x, y, s, flick) {
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.5 * flick;
        ctx.drawImage(GLOW, x - s * 3.2, y - s * 3, s * 6.4, s * 6.4);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        const gr = ctx.createRadialGradient(x, y + s * 0.35, 0, x, y, s * 1.1);
        gr.addColorStop(0, "#fff3c4");
        gr.addColorStop(0.35, "#ffb347");
        gr.addColorStop(1, "#b8431b");
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.moveTo(x - s * 0.45, y - s * 0.6);
        ctx.quadraticCurveTo(x, y - s * 0.78, x + s * 0.45, y - s * 0.6);
        ctx.lineTo(x + s * 0.32, y + s * 0.6);
        ctx.quadraticCurveTo(x, y + s * 0.7, x - s * 0.32, y + s * 0.6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = `rgba(255,250,220,${0.7 + 0.3 * flick})`;
        ctx.beginPath();
        ctx.ellipse(x, y + s * 0.5, s * 0.1, s * 0.14, 0, 0, TAU);
        ctx.fill();
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          hz = h * 0.68;
          bg = env.layer();
          const g = bg.g;
          const skyStops = [[0, "#07071a"], [0.45, "#191335"], [0.8, "#3d1d3d"], [1, "#6a2f3a"]];
          g.fillStyle = vgrad(g, 0, hz, skyStops);
          g.fillRect(0, 0, w, hz);
          for (const s of makeStars(env, Math.round((w * h) / 4000), hz * 0.7)) {
            g.fillStyle = `rgba(230,230,255,${(s.b * 0.6).toFixed(2)})`;
            g.fillRect(s.x, s.y, s.r * 0.8, s.r * 0.8);
          }
          radial(g, w * 0.5, hz, w * 0.6, "255,140,80", 0.12);
          // water: darker mirrored sky
          g.fillStyle = vgrad(g, hz, h, [[0, "#4a2232"], [0.3, "#24132a"], [1, "#09060f"]]);
          g.fillRect(0, hz, w, h - hz);
          for (let y = hz + 2; y < h; y += rnd(3, 9) * k) {
            g.fillStyle = `rgba(255,190,140,${rnd(0.02, 0.06).toFixed(3)})`;
            g.fillRect(rnd(-w * 0.2, w * 0.6), y, rnd(w * 0.2, w * 0.7), 1);
          }
          fillRidge(g, w, hz + 2, ridge(0.5), hz + 2, h * 0.05, "#120a18");
          for (let i = 0; i < 30; i++) {
            g.fillStyle = `rgba(255,190,110,${rnd(0.4, 0.9).toFixed(2)})`;
            g.fillRect(rnd(w), hz - rnd(1, 6) * k, 1.6 * k, 1.6 * k);
          }
          lanterns = Array.from({ length: clamp(Math.round((w * h) / 26000), 22, 70) }, () => newLantern(true)).sort((a, b) => a.d - b.d);
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          if (spawnQueue > 0 && Math.random() < 0.1 * dt) { spawnQueue--; lanterns.push(newLantern(false)); lanterns.sort((a, b) => a.d - b.d); }
          for (let i = lanterns.length - 1; i >= 0; i--) {
            const L = lanterns[i];
            L.y -= L.vy * dt;
            L.x += Math.sin(t * L.sw + L.ph) * 0.15 * dt;
            if (L.y < -L.s * 3) { if (lanterns.length > 90) lanterns.splice(i, 1); else Object.assign(L, newLantern(false)); }
          }
          // reflections first (they sit under the lanterns that are low enough)
          ctx.globalCompositeOperation = "lighter";
          for (const L of lanterns) {
            const ry = hz + (hz - L.y) * 0.85;
            if (ry > h + 20 || L.y > hz) continue;
            const fl = 0.75 + 0.25 * Math.sin(t * 9 + L.fl);
            const fade = clamp(1 - (ry - hz) / (h - hz), 0, 1) * 0.35;
            ctx.globalAlpha = fade * fl;
            const wob = Math.sin(t * 2 + ry * 0.05) * 3;
            ctx.drawImage(GLOW, L.x + wob - L.s * 1.6, ry - L.s * 2.5, L.s * 3.2, L.s * 5);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          for (const L of lanterns) if (L.y < hz + 30) lantern(L.x, L.y, L.s, 0.75 + 0.25 * Math.sin(t * 9 + L.fl));
        },
        // New song: a few more lanterns are released.
        event() { spawnQueue += 8; },
      };
    },
  };

  // ---- Orbit: a ringed gas giant turning slowly, moons on their orbits, stars and comets ----
  SCENES.orbit = {
    label: "Orbit",
    dim: 0.05,
    create(ctx, env) {
      let bg, stars, P, bands, ringImg, moons, meteors, nextMeteor;
      const BAND_COLS = ["#d9b98c", "#c49a6c", "#e8d2ac", "#a87c55", "#f0dfc0", "#b98d62", "#8f6844", "#e2c497"];
      function makeBands() {
        const c = document.createElement("canvas");
        c.width = 1024;
        c.height = 512;
        const g = c.getContext("2d");
        let y = 0;
        while (y < 512) {
          const bh = rnd(6, 38);
          g.fillStyle = pick(BAND_COLS);
          g.fillRect(0, y, 1024, bh + 1);
          for (let i = 0; i < 40; i++) {
            g.fillStyle = `rgba(${Math.random() < 0.5 ? "255,240,210" : "90,60,35"},${rnd(0.04, 0.12).toFixed(2)})`;
            g.beginPath();
            g.ellipse(rnd(1024), y + rnd(bh), rnd(20, 90), rnd(1, 4), 0, 0, TAU);
            g.fill();
          }
          y += bh;
        }
        g.fillStyle = "rgba(170,80,50,0.7)";
        g.beginPath();
        g.ellipse(620, 330, 46, 20, 0, 0, TAU);
        g.fill();
        return c;
      }
      function makeRing(R) {
        const size = Math.ceil(R * 2.2);
        const c = document.createElement("canvas");
        c.width = size;
        c.height = size;
        const g = c.getContext("2d");
        const cx = size / 2;
        for (let r = R * 0.6; r < R; r += 1) {
          const u = (r - R * 0.6) / (R * 0.4);
          const gap = (u > 0.42 && u < 0.47) || (u > 0.8 && u < 0.82);
          const a = gap ? 0.03 : (0.25 + 0.35 * Math.abs(Math.sin(u * 23))) * (1 - Math.abs(u - 0.5) * 0.6);
          g.strokeStyle = `rgba(${u < 0.5 ? "225,205,170" : "200,180,150"},${a.toFixed(3)})`;
          g.lineWidth = 1.2;
          g.beginPath();
          g.arc(cx, cx, r, 0, TAU);
          g.stroke();
        }
        return c;
      }
      function sphere(x, y, r, col) {
        const gr = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r);
        gr.addColorStop(0, col);
        gr.addColorStop(1, "#14121c");
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      }
      return {
        resize() {
          const { w, h } = env;
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#03030a"], [1, "#0a0818"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.2, h * 0.3, Math.max(w, h) * 0.5, "90,60,180", 0.1);
          radial(g, w * 0.6, h * 0.1, Math.max(w, h) * 0.35, "40,120,200", 0.07);
          stars = makeStars(env, Math.round((w * h) / 1600));
          P = { x: w * 0.72, y: h * 0.74, r: Math.min(w, h) * 0.36, tilt: -0.28 };
          bands = makeBands();
          ringImg = makeRing(P.r * 2.15);
          moons = [{ R: P.r * 2.6, a: rnd(TAU), v: 0.05, r: P.r * 0.06, col: "#c9cdd8" }, { R: P.r * 3.3, a: rnd(TAU), v: 0.03, r: P.r * 0.04, col: "#d8b48a" }];
          meteors = [];
          nextMeteor = rnd(6, 14);
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          drawStars(ctx, stars, t);
          if (t > nextMeteor) { nextMeteor = t + rnd(10, 22); spawnMeteor(env, meteors); }
          drawMeteors(ctx, env, meteors, dt);
          const flat = 0.24;
          const ringSize = ringImg.width;
          const drawRing = (front) => {
            ctx.save();
            ctx.translate(P.x, P.y);
            ctx.rotate(P.tilt);
            ctx.beginPath();
            if (front) ctx.rect(-ringSize, 0, ringSize * 2, ringSize); else ctx.rect(-ringSize, -ringSize, ringSize * 2, ringSize);
            ctx.clip();
            ctx.scale(1, flat);
            ctx.drawImage(ringImg, -ringSize / 2, -ringSize / 2);
            ctx.restore();
          };
          const moonPos = (m) => {
            const lx = Math.cos(m.a) * m.R, ly = Math.sin(m.a) * m.R * flat;
            return [P.x + lx * Math.cos(P.tilt) - ly * Math.sin(P.tilt), P.y + lx * Math.sin(P.tilt) + ly * Math.cos(P.tilt), Math.sin(m.a) < 0];
          };
          for (const m of moons) m.a += m.v * dt * 0.02;
          for (const m of moons) { const [x, y, behind] = moonPos(m); if (behind) sphere(x, y, m.r, m.col); }
          drawRing(false);
          // planet with turning bands, day/night shading and a thin atmosphere
          ctx.save();
          ctx.beginPath();
          ctx.arc(P.x, P.y, P.r, 0, TAU);
          ctx.clip();
          ctx.translate(P.x, P.y);
          ctx.rotate(P.tilt);
          const texH = P.r * 2.2, texW = texH * 2;
          const off = (t * 6) % texW;
          ctx.drawImage(bands, -P.r * 1.1 - off, -texH / 2, texW, texH);
          ctx.drawImage(bands, -P.r * 1.1 - off + texW, -texH / 2, texW, texH);
          ctx.restore();
          const sh = ctx.createLinearGradient(P.x - P.r * 0.8, P.y - P.r * 0.8, P.x + P.r * 0.6, P.y + P.r * 0.6);
          sh.addColorStop(0, "rgba(0,0,0,0.05)");
          sh.addColorStop(0.45, "rgba(5,4,12,0.35)");
          sh.addColorStop(0.75, "rgba(5,4,12,0.82)");
          sh.addColorStop(1, "rgba(5,4,12,0.97)");
          ctx.fillStyle = sh;
          ctx.beginPath();
          ctx.arc(P.x, P.y, P.r, 0, TAU);
          ctx.fill();
          const atm = ctx.createRadialGradient(P.x, P.y, P.r * 0.94, P.x, P.y, P.r * 1.08);
          atm.addColorStop(0, "rgba(255,220,170,0.0)");
          atm.addColorStop(0.5, "rgba(255,220,170,0.18)");
          atm.addColorStop(1, "rgba(255,220,170,0)");
          ctx.fillStyle = atm;
          ctx.beginPath();
          ctx.arc(P.x, P.y, P.r * 1.08, 0, TAU);
          ctx.fill();
          drawRing(true);
          for (const m of moons) { const [x, y, behind] = moonPos(m); if (!behind) sphere(x, y, m.r, m.col); }
        },
        event() { spawnMeteor(env, meteors); spawnMeteor(env, meteors, 12); },
      };
    },
  };

  // =====================================================================
  //  Seasonal scenes
  // =====================================================================

  // ---- Halloween: orange moon, bare trees, flying bats, glowing pumpkins, drifting fog ----
  SCENES.halloween = {
    label: "Halloween",
    dim: 0.05,
    create(ctx, env) {
      let bg, fg, bats, fogs, pumpkins;
      const FOG = glowSprite("150,130,180", [[0, 0.4], [0.5, 0.16], [1, 0]], 128);
      const PGLOW = glowSprite("255,140,30", [[0, 0.9], [0.3, 0.35], [1, 0]]);
      function bareTree(g, x, y, len, ang, wid, depth) {
        const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
        g.strokeStyle = "#07050a";
        g.lineWidth = wid;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(x, y);
        g.quadraticCurveTo((x + x2) / 2 + rnd(-len, len) * 0.15, (y + y2) / 2 + rnd(-len, len) * 0.1, x2, y2);
        g.stroke();
        if (depth <= 0) return;
        const n = depth > 4 ? 2 : pick([2, 2, 3]);
        for (let i = 0; i < n; i++) bareTree(g, x2, y2, len * rnd(0.6, 0.78), ang + rnd(-0.75, 0.75), wid * 0.66, depth - 1);
      }
      const newBat = (any) => {
        const { w, h, S } = env;
        const k = Math.max(S, 0.6);
        const dir = Math.random() < 0.5 ? 1 : -1;
        return { x: any ? rnd(w) : dir > 0 ? -40 : w + 40, y: h * rnd(0.08, 0.55), vx: dir * rnd(1.2, 2.6) * k, ph: rnd(TAU), s: rnd(10, 24) * k, wob: rnd(0.5, 1.5) };
      };
      function bat(b, t) {
        const flap = Math.sin(t * 13 + b.ph) * b.s * 0.55;
        const { x, s } = b;
        const y = b.y + Math.sin(t * b.wob + b.ph) * s * 0.6;
        ctx.fillStyle = "#050308";
        ctx.beginPath();
        for (const side of [-1, 1]) {
          ctx.moveTo(x, y);
          ctx.lineTo(x + side * s * 0.45, y - s * 0.25 - flap * 0.4);
          ctx.lineTo(x + side * s * 1.15, y + flap);
          ctx.lineTo(x + side * s * 0.85, y + s * 0.12 + flap * 0.55);
          ctx.lineTo(x + side * s * 0.62, y + s * 0.3 + flap * 0.3);
          ctx.lineTo(x + side * s * 0.35, y + s * 0.15);
          ctx.closePath();
        }
        ctx.ellipse(x, y + s * 0.05, s * 0.18, s * 0.3, 0, 0, TAU);
        ctx.fill();
      }
      function pumpkin(p, t) {
        const flick = 0.75 + 0.15 * Math.sin(t * 9 + p.ph) + 0.1 * Math.sin(t * 21 + p.ph * 2);
        const { x, y, s } = p;
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.55 * flick;
        ctx.drawImage(PGLOW, x - s * 3, y - s * 2.6, s * 6, s * 5);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        const gr = ctx.createRadialGradient(x - s * 0.3, y - s * 0.3, s * 0.1, x, y, s * 1.1);
        gr.addColorStop(0, "#ff9a2e");
        gr.addColorStop(1, "#7a2e05");
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.ellipse(x, y, s * 1.1, s * 0.85, 0, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = "rgba(90,30,5,0.6)";
        ctx.lineWidth = s * 0.06;
        for (const dx of [-0.5, 0, 0.5]) {
          ctx.beginPath();
          ctx.ellipse(x + dx * s, y, s * 0.35, s * 0.83, 0, 0, TAU);
          ctx.stroke();
        }
        ctx.fillStyle = "#3b2a10";
        ctx.fillRect(x - s * 0.08, y - s * 1.05, s * 0.16, s * 0.3);
        ctx.fillStyle = `rgba(255,${Math.round(200 + 40 * flick)},90,${0.75 + 0.25 * flick})`;
        ctx.beginPath();
        for (const side of [-1, 1]) {
          ctx.moveTo(x + side * s * 0.25, y - s * 0.35);
          ctx.lineTo(x + side * s * 0.55, y - s * 0.05);
          ctx.lineTo(x + side * s * 0.1, y - s * 0.05);
          ctx.closePath();
        }
        ctx.moveTo(x - s * 0.6, y + s * 0.15);
        for (let i = 0; i <= 6; i++) ctx.lineTo(x - s * 0.6 + i * s * 0.2, y + s * (i % 2 ? 0.3 : 0.15));
        ctx.lineTo(x + s * 0.5, y + s * 0.45);
        ctx.lineTo(x - s * 0.5, y + s * 0.45);
        ctx.closePath();
        ctx.fill();
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          bg = env.layer();
          let g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#06030c"], [0.55, "#1a0d24"], [1, "#3b1a2a"]]);
          g.fillRect(0, 0, w, h);
          for (const s of makeStars(env, Math.round((w * h) / 6000), h * 0.6)) {
            g.fillStyle = `rgba(230,220,255,${(s.b * 0.6).toFixed(2)})`;
            g.fillRect(s.x, s.y, s.r * 0.8, s.r * 0.8);
          }
          const mx = w * 0.66, my = h * 0.3, mr = Math.min(w, h) * 0.14;
          radial(g, mx, my, mr * 5, "255,150,60", 0.14);
          radial(g, mx, my, mr * 1.8, "255,190,110", 0.25);
          const mg = g.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, mr * 0.1, mx, my, mr);
          mg.addColorStop(0, "#ffe6a8");
          mg.addColorStop(1, "#e8902e");
          g.fillStyle = mg;
          g.beginPath();
          g.arc(mx, my, mr, 0, TAU);
          g.fill();
          g.save();
          g.beginPath();
          g.arc(mx, my, mr, 0, TAU);
          g.clip();
          for (let i = 0; i < 9; i++) radial(g, mx + rnd(-0.7, 0.6) * mr, my + rnd(-0.6, 0.6) * mr, mr * rnd(0.12, 0.35), "170,80,20", rnd(0.2, 0.35));
          g.restore();
          fg = env.layer();
          g = fg.g;
          const r1 = ridge(0.5);
          fillRidge(g, w, h, r1, h * 0.88, h * 0.1, "#0c0812");
          fillRidge(g, w, h, ridge(0.45), h * 0.97, h * 0.07, "#050308");
          bareTree(g, w * 0.04, h * 1.0, h * 0.26, -Math.PI / 2 + 0.15, 22 * k, 7);
          bareTree(g, w * 0.95, h * 1.0, h * 0.24, -Math.PI / 2 - 0.2, 20 * k, 7);
          bareTree(g, w * 0.3, h * 0.92, h * 0.12, -Math.PI / 2 + 0.1, 9 * k, 5);
          g.fillStyle = "#050308";
          for (let i = 0; i < 9; i++) {
            const x = w * rnd(0.15, 0.85), y = h * rnd(0.9, 0.96), tw = rnd(16, 26) * k, th = rnd(22, 40) * k;
            g.save();
            g.translate(x, y);
            g.rotate(rnd(-0.12, 0.12));
            g.beginPath();
            g.moveTo(-tw / 2, 0);
            g.lineTo(-tw / 2, -th + tw / 2);
            g.arc(0, -th + tw / 2, tw / 2, Math.PI, 0);
            g.lineTo(tw / 2, 0);
            g.fill();
            g.restore();
          }
          pumpkins = [w * 0.12, w * 0.22, w * 0.78, w * 0.87].map((x) => ({ x: x + rnd(-20, 20) * k, y: h * rnd(0.93, 0.96), s: rnd(14, 22) * k, ph: rnd(TAU) }));
          bats = Array.from({ length: 12 }, () => newBat(true));
          fogs = Array.from({ length: 7 }, () => ({ x: rnd(w), y: h * rnd(0.78, 0.98), r: rnd(0.25, 0.45) * w, v: rnd(0.1, 0.3) * k, a: rnd(0.2, 0.35) }));
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          for (const b of bats) {
            b.x += b.vx * dt;
            if (b.x < -60 || b.x > w + 60) Object.assign(b, newBat(false));
            bat(b, t);
          }
          ctx.drawImage(fg.c, 0, 0, w, h);
          for (const p of pumpkins) pumpkin(p, t);
          for (const f of fogs) {
            f.x += f.v * dt;
            if (f.x - f.r > w) f.x = -f.r;
            ctx.globalAlpha = f.a;
            ctx.drawImage(FOG, f.x - f.r, f.y - f.r * 0.25, f.r * 2, f.r * 0.5);
          }
          ctx.globalAlpha = 1;
        },
        // New song: a swarm of bats.
        event() { for (let i = 0; i < 8; i++) bats.push(newBat(false)); if (bats.length > 40) bats.splice(0, bats.length - 40); },
      };
    },
  };

  // ---- Frühling: spring dusk, swaying meadow, flowers, butterflies, pollen ----
  SCENES.spring = {
    label: "Frühling",
    dim: 0.12,
    create(ctx, env) {
      let bg, blades, flowers, flies, motes, ground;
      const WINGS = [["#ff9a3c", "#ffd36e"], ["#5aa8ff", "#b8e0ff"], ["#ff7ab8", "#ffd0e6"], ["#c69bff", "#efe0ff"]];
      const newFly = () => ({ x: rnd(env.w), y: env.h * rnd(0.3, 0.75), a: rnd(TAU), v: rnd(0.5, 1.1), ph: rnd(TAU), s: rnd(9, 16) * Math.max(env.S, 0.6), c: (Math.random() * WINGS.length) | 0 });
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ground = h * 0.8;
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, ground, [[0, "#1b1638"], [0.45, "#4a2f5e"], [0.8, "#c06b8a"], [1, "#f2a98b"]]);
          g.fillRect(0, 0, w, ground + 2);
          radial(g, w * 0.4, ground, w * 0.5, "255,200,150", 0.25);
          fillRidge(g, w, ground + 2, ridge(0.5), ground + 2, h * 0.1, "#5a3a66");
          const near = ridge(0.45);
          fillRidge(g, w, ground + 2, near, ground + 2, h * 0.05, "#3b2a4d");
          for (let i = 0; i < 26; i++) {
            const x = rnd(w), y = ground - h * 0.05 * ridgeAt(near, x / w) - rnd(4, 18) * k;
            g.strokeStyle = "#2a1d36";
            g.lineWidth = 3 * k;
            g.beginPath();
            g.moveTo(x, y + 14 * k);
            g.lineTo(x, y);
            g.stroke();
            for (let j = 0; j < 7; j++) radial(g, x + gauss() * 10 * k, y - rnd(4, 14) * k, rnd(6, 12) * k, pick(["255,170,200", "255,200,225", "240,150,190"]), 0.7);
          }
          g.fillStyle = vgrad(g, ground, h, [[0, "#2a3b2a"], [0.4, "#1a2a1e"], [1, "#0d160f"]]);
          g.fillRect(0, ground, w, h - ground);
          blades = Array.from({ length: Math.round(w / (3.2 * k)) }, (_, i) => ({ x: (i / (w / (3.2 * k))) * w + rnd(-2, 2), base: ground + rnd(0, h - ground), hgt: rnd(18, 46) * k, c: Math.random() < 0.5 ? 0 : 1, ph: rnd(TAU) })).sort((a, b) => a.base - b.base);
          flowers = Array.from({ length: Math.round(w / 40) }, () => ({ x: rnd(w), base: ground + rnd(h * 0.02, h - ground), hgt: rnd(26, 54) * k, r: rnd(4, 7) * k, col: pick(["#ffd1e8", "#ffffff", "#ffe27a", "#d6b8ff", "#ff9ec4"]), ph: rnd(TAU) })).sort((a, b) => a.base - b.base);
          flies = Array.from({ length: 9 }, newFly);
          motes = Array.from({ length: 50 }, () => ({ x: rnd(w), y: rnd(h), vy: rnd(-0.12, -0.03), r: rnd(1, 2.4) * k, ph: rnd(TAU) }));
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ctx.drawImage(bg.c, 0, 0, w, h);
          const sway = (x, ph) => Math.sin(t * 1.4 + x * 0.012 + ph * 0.3) * 0.5 + Math.sin(t * 0.6 + x * 0.004) * 0.5;
          for (const col of [0, 1]) {
            ctx.strokeStyle = col ? "#3f6a3e" : "#24442a";
            ctx.lineWidth = 1.6 * k;
            ctx.beginPath();
            for (const b of blades) {
              if (b.c !== col) continue;
              const s = sway(b.x, b.ph) * b.hgt * 0.35;
              ctx.moveTo(b.x, b.base);
              ctx.quadraticCurveTo(b.x + s * 0.3, b.base - b.hgt * 0.6, b.x + s, b.base - b.hgt);
            }
            ctx.stroke();
          }
          for (const f of flowers) {
            const s = sway(f.x, f.ph) * f.hgt * 0.3;
            const tx = f.x + s, ty = f.base - f.hgt;
            ctx.strokeStyle = "#2f5a34";
            ctx.lineWidth = 1.6 * k;
            ctx.beginPath();
            ctx.moveTo(f.x, f.base);
            ctx.quadraticCurveTo(f.x + s * 0.3, f.base - f.hgt * 0.6, tx, ty);
            ctx.stroke();
            ctx.fillStyle = f.col;
            for (let i = 0; i < 5; i++) {
              const a = (i / 5) * TAU + t * 0.1;
              ctx.beginPath();
              ctx.arc(tx + Math.cos(a) * f.r, ty + Math.sin(a) * f.r, f.r * 0.75, 0, TAU);
              ctx.fill();
            }
            ctx.fillStyle = "#ffcf3a";
            ctx.beginPath();
            ctx.arc(tx, ty, f.r * 0.55, 0, TAU);
            ctx.fill();
          }
          const px = env.px;
          for (const b of flies) {
            b.a += rnd(-0.08, 0.08) * dt;
            if (b.y < h * 0.25) b.a = Math.PI / 2; else if (b.y > h * 0.85) b.a = -Math.PI / 2;
            b.x += Math.cos(b.a) * b.v * dt;
            b.y += Math.sin(b.a) * b.v * 0.6 * dt + Math.sin(t * 5 + b.ph) * 0.3;
            if (b.x < -30) b.x = w + 30; else if (b.x > w + 30) b.x = -30;
            const flap = Math.abs(Math.cos(t * 11 + b.ph));
            const [c1, c2] = WINGS[b.c];
            ctx.setTransform(px, 0, 0, px, b.x * px, b.y * px);
            ctx.rotate(Math.cos(b.a) > 0 ? 0.2 : -0.2);
            for (const side of [-1, 1]) {
              ctx.save();
              ctx.scale(side * (0.25 + 0.75 * flap), 1);
              const gr = ctx.createLinearGradient(0, -b.s, b.s, b.s * 0.6);
              gr.addColorStop(0, c2);
              gr.addColorStop(1, c1);
              ctx.fillStyle = gr;
              ctx.beginPath();
              ctx.ellipse(b.s * 0.55, -b.s * 0.3, b.s * 0.6, b.s * 0.45, -0.5, 0, TAU);
              ctx.ellipse(b.s * 0.4, b.s * 0.35, b.s * 0.38, b.s * 0.3, 0.4, 0, TAU);
              ctx.fill();
              ctx.restore();
            }
            ctx.fillStyle = "#1a1208";
            ctx.fillRect(-b.s * 0.06, -b.s * 0.5, b.s * 0.12, b.s);
          }
          ctx.setTransform(px, 0, 0, px, 0, 0);
          ctx.globalCompositeOperation = "lighter";
          for (const m of motes) {
            m.y += m.vy * dt;
            m.x += Math.sin(t * 0.7 + m.ph) * 0.15 * dt;
            if (m.y < -5) { m.y = h + 5; m.x = rnd(w); }
            ctx.globalAlpha = 0.25 + 0.25 * Math.sin(t * 1.7 + m.ph);
            ctx.drawImage(GOLD_GLOW, m.x - m.r * 2, m.y - m.r * 2, m.r * 4, m.r * 4);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        },
        event() { for (let i = 0; i < 4; i++) flies.push(newFly()); if (flies.length > 24) flies.splice(0, flies.length - 24); },
      };
    },
  };

  // ---- Sommerstrand: sunset over the sea, golden glitter, waves washing ashore, palms swaying ----
  SCENES.beach = {
    label: "Sommerstrand",
    dim: 0.14,
    create(ctx, env) {
      let bg, hz, shore, rows, palms, birds, surgeAt = -100;
      function frond(len, k) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(len * 0.5, -len * 0.25, len, len * 0.15);
        ctx.quadraticCurveTo(len * 0.5, -len * 0.05, 0, 0);
        ctx.fill();
        ctx.lineWidth = 1.2 * k;
        ctx.beginPath();
        for (let i = 1; i < 9; i++) {
          const u = i / 9;
          const x = len * u, y = -len * 0.25 * 4 * u * (1 - u) * 0.5 + len * 0.15 * u * u;
          ctx.moveTo(x, y);
          ctx.lineTo(x + len * 0.04, y + len * 0.14 * (1 - u * 0.5));
        }
        ctx.stroke();
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          hz = h * 0.58;
          shore = h * 0.84;
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, hz, [[0, "#2a1846"], [0.5, "#7a3a6a"], [0.85, "#e8735a"], [1, "#ffb36b"]]);
          g.fillRect(0, 0, w, hz + 1);
          const sr = Math.min(w, h) * 0.11, sx = w * 0.5, sy = hz - sr * 0.3;
          radial(g, sx, sy, sr * 5, "255,170,90", 0.25);
          const sg = g.createRadialGradient(sx, sy - sr * 0.3, 0, sx, sy, sr);
          sg.addColorStop(0, "#fff4c0");
          sg.addColorStop(1, "#ffa44a");
          g.save();
          g.beginPath();
          g.rect(0, 0, w, hz);
          g.clip();
          g.fillStyle = sg;
          g.beginPath();
          g.arc(sx, sy, sr, 0, TAU);
          g.fill();
          g.restore();
          for (let i = 0; i < 9; i++) {
            g.fillStyle = `rgba(255,${Math.round(rnd(150, 200))},${Math.round(rnd(150, 190))},${rnd(0.12, 0.28).toFixed(2)})`;
            g.beginPath();
            g.ellipse(rnd(w), h * rnd(0.12, 0.45), rnd(80, 260) * k, rnd(3, 8) * k, 0, 0, TAU);
            g.fill();
          }
          g.fillStyle = vgrad(g, hz, shore, [[0, "#7a4a78"], [0.4, "#4a2f5e"], [1, "#2a2048"]]);
          g.fillRect(0, hz, w, shore - hz);
          g.fillStyle = vgrad(g, shore, h, [[0, "#c98a6a"], [0.3, "#8a5a4e"], [1, "#3a2228"]]);
          g.fillRect(0, shore, w, h - shore);
          rows = [];
          for (let y = hz + 2; y < shore; y += 2 + ((y - hz) / (shore - hz)) * 6) rows.push(y);
          palms = [
            { x: w * 0.06, y: h * 1.02, hgt: h * 0.62, lean: 0.25, ph: 0 },
            { x: w * 0.96, y: h * 1.03, hgt: h * 0.55, lean: -0.3, ph: 1.7 },
          ];
          for (const p of palms) {
            const tx = p.x + p.lean * p.hgt, ty = p.y - p.hgt;
            p.fronds = Array.from({ length: 8 }, () => p.hgt * rnd(0.33, 0.4));
            p.tx = tx;
            p.ty = ty;
            g.strokeStyle = "#140a10";
            g.lineCap = "round";
            for (let i = 0; i < 24; i++) {
              const u0 = i / 24, u1 = (i + 1) / 24;
              const pt = (u) => [p.x + p.lean * p.hgt * u * u, p.y - p.hgt * u];
              const [x0, y0] = pt(u0), [x1, y1] = pt(u1);
              g.lineWidth = (26 - u0 * 14) * k;
              g.beginPath();
              g.moveTo(x0, y0);
              g.lineTo(x1, y1);
              g.stroke();
            }
          }
          birds = Array.from({ length: 6 }, () => ({ x: rnd(w), y: h * rnd(0.12, 0.35), v: rnd(0.4, 0.9) * k, s: rnd(6, 11) * k, ph: rnd(TAU) }));
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ctx.drawImage(bg.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "lighter";
          for (let i = 0; i < rows.length; i++) {
            const y = rows[i];
            const depth = (y - hz) / (shore - hz);
            const spread = 30 * k + (y - hz) * 0.5;
            for (let j = 0; j < 4; j++) {
              const ph = i * 12.9898 + j * 78.233;
              const xo = Math.sin(ph + t * (0.6 + j * 0.2)) * spread;
              const wd = (5 + (y - hz) * 0.05) * k * (0.4 + 0.6 * Math.abs(Math.sin(ph * 3 + t * 2.1)));
              ctx.fillStyle = `rgba(255,210,140,${(0.5 * (0.35 + 0.65 * Math.abs(Math.sin(ph * 1.7 + t * 1.9))) * (1 - depth * 0.6)).toFixed(3)})`;
              ctx.fillRect(w * 0.5 + xo - wd / 2, y, wd, Math.max(1, 1.2 * k));
            }
          }
          ctx.globalCompositeOperation = "source-over";
          ctx.strokeStyle = "rgba(255,220,200,0.18)";
          ctx.lineWidth = 1.2 * k;
          for (let i = 0; i < 14; i++) {
            const u = ((i / 14 + t * 0.02) % 1);
            const y = hz + Math.pow(u, 1.6) * (shore - hz);
            ctx.globalAlpha = Math.sin(u * Math.PI);
            ctx.beginPath();
            for (let x = 0; x <= w; x += 20 * k) ctx.lineTo(x, y + Math.sin(x * 0.01 + t + i) * 2 * k * (0.5 + u * 2));
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
          // waves washing up the sand
          const surge = Math.exp(-Math.max(0, t - surgeAt) * 0.6);
          const wash = shore + (Math.sin(t * 0.55) * 0.5 + 0.5) * h * (0.035 + 0.03 * surge);
          ctx.fillStyle = "rgba(120,100,150,0.35)";
          ctx.beginPath();
          ctx.moveTo(0, shore - 2);
          for (let x = 0; x <= w; x += 16 * k) ctx.lineTo(x, wash + Math.sin(x * 0.012 + t * 0.8) * 4 * k);
          ctx.lineTo(w, shore - 2);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "rgba(255,245,235,0.65)";
          ctx.lineWidth = 2 * k;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 12 * k) ctx.lineTo(x, wash + Math.sin(x * 0.012 + t * 0.8) * 4 * k + Math.sin(x * 0.07 + t * 3) * 1.2 * k);
          ctx.stroke();
          ctx.strokeStyle = "#1a0c14";
          ctx.lineWidth = 1.6 * k;
          for (const b of birds) {
            b.x += b.v * dt;
            if (b.x > w + 30) { b.x = -30; b.y = h * rnd(0.12, 0.35); }
            const f = Math.sin(t * 7 + b.ph) * b.s * 0.5;
            ctx.beginPath();
            ctx.moveTo(b.x - b.s, b.y - f);
            ctx.quadraticCurveTo(b.x - b.s * 0.4, b.y - b.s * 0.3, b.x, b.y);
            ctx.quadraticCurveTo(b.x + b.s * 0.4, b.y - b.s * 0.3, b.x + b.s, b.y - f);
            ctx.stroke();
          }
          ctx.fillStyle = ctx.strokeStyle = "#140a10";
          const px = env.px;
          for (const p of palms) {
            for (let i = 0; i < 8; i++) {
              const base = (i / 8) * TAU - Math.PI / 2;
              const ang = base + Math.sin(t * 0.8 + p.ph + i) * 0.05;
              const len = p.fronds[i];
              ctx.setTransform(px, 0, 0, px, p.tx * px, p.ty * px);
              ctx.rotate(ang);
              frond(len, k);
            }
          }
          ctx.setTransform(px, 0, 0, px, 0, 0);
        },
        event(name, t) { surgeAt = t; },
      };
    },
  };

  // ---- Herzen: hearts rising through pink bokeh, sparkles ----
  SCENES.hearts = {
    label: "Herzen",
    dim: 0.06,
    create(ctx, env) {
      let bg, bokeh, hearts, glints;
      const GL = glintSprite("255,230,240", 32);
      const COLS = [["#ff4d7d", "#ffb3c8"], ["#e0244f", "#ff8aa5"], ["#ff7ab6", "#ffd6e8"], ["#c2185b", "#f48fb1"]];
      const SPR = COLS.map(([a, b]) => {
        const c = document.createElement("canvas");
        c.width = c.height = 128;
        const g = c.getContext("2d");
        const s = 100, cx = 64, cy = 60;
        g.beginPath();
        g.moveTo(cx, cy + s * 0.38);
        g.bezierCurveTo(cx - s * 0.62, cy - s * 0.02, cx - s * 0.45, cy - s * 0.55, cx, cy - s * 0.22);
        g.bezierCurveTo(cx + s * 0.45, cy - s * 0.55, cx + s * 0.62, cy - s * 0.02, cx, cy + s * 0.38);
        const gr = g.createRadialGradient(cx - 18, cy - 22, 4, cx, cy, 60);
        gr.addColorStop(0, b);
        gr.addColorStop(1, a);
        g.fillStyle = gr;
        g.fill();
        g.fillStyle = "rgba(255,255,255,0.45)";
        g.beginPath();
        g.ellipse(cx - 18, cy - 22, 9, 5, -0.6, 0, TAU);
        g.fill();
        return c;
      });
      const newHeart = (any, x) => {
        const { w, h, S } = env;
        const d = Math.pow(Math.random(), 1.4);
        return { x: x ?? rnd(w), y: any ? rnd(h) : h + 40, s: (12 + d * 40) * Math.max(S, 0.6), vy: 0.3 + d * 0.9, ph: rnd(TAU), c: (Math.random() * COLS.length) | 0, d, a: 0.35 + d * 0.6 };
      };
      return {
        resize() {
          const { w, h } = env;
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#12051a"], [0.6, "#2e0b2e"], [1, "#4a1238"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.5, h * 1.1, w * 0.7, "255,80,140", 0.18);
          bokeh = makeBokehField(env, clamp(Math.round((w * h) / 30000), 16, 50), ["255,120,170", "255,80,120", "255,200,220", "255,170,120"], 20, 80);
          hearts = Array.from({ length: clamp(Math.round((w * h) / 26000), 18, 60) }, () => newHeart(true)).sort((a, b) => a.d - b.d);
          glints = Array.from({ length: 40 }, () => ({ x: rnd(w), y: rnd(h), sp: rnd(0.5, 1.5), ph: rnd(TAU), s: rnd(5, 10) }));
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          drawBokehField(ctx, env, bokeh, dt, t);
          const px = env.px;
          for (let i = hearts.length - 1; i >= 0; i--) {
            const H = hearts[i];
            H.y -= H.vy * dt;
            if (H.y < -H.s * 2) { if (hearts.length > 70) { hearts.splice(i, 1); continue; } Object.assign(H, newHeart(false)); }
            const beat = 1 + 0.07 * Math.max(0, Math.sin(t * 5 + H.ph)) ** 6;
            const x = H.x + Math.sin(t * 0.8 + H.ph) * H.s * 0.6;
            ctx.setTransform(px, 0, 0, px, x * px, H.y * px);
            ctx.rotate(Math.sin(t * 0.9 + H.ph) * 0.18);
            ctx.scale(beat, beat);
            ctx.globalAlpha = H.a;
            ctx.drawImage(SPR[H.c], -H.s, -H.s, H.s * 2, H.s * 2);
          }
          ctx.setTransform(px, 0, 0, px, 0, 0);
          ctx.globalAlpha = 1;
          drawGlitter(ctx, glints, t, GL);
        },
        // New song: a burst of hearts from the bottom.
        event() { for (let i = 0; i < 14; i++) hearts.push(newHeart(false, env.w * rnd(0.3, 0.7))); hearts.sort((a, b) => a.d - b.d); },
      };
    },
  };

  // =====================================================================
  //  Anime-style scenes: original characters seen from behind, rim-lit silhouettes
  // =====================================================================

  // Draws a person seen from behind. (x, y) = feet (standing) or seat (sitting), u = head height.
  // o: { girl, pose: "stand" | "sit", wind (-1..1), yukata, scarf, ponytail, headphones, bow }
  function animePerson(ctx, x, y, u, o, t) {
    const sit = o.pose === "sit";
    const P = (xu, yu) => [x + xu * u, y - yu * u];
    const L = (xu, yu) => ctx.lineTo(...P(xu, yu));
    const M = (xu, yu) => ctx.moveTo(...P(xu, yu));
    const Q = (cx, cy, xu, yu) => ctx.quadraticCurveTo(...P(cx, cy), ...P(xu, yu));
    const headY = sit ? 4.15 : 6.85, shoulderY = sit ? 3.0 : 5.75, neckY = sit ? 3.28 : 6.03;
    const sw = o.girl ? 0.68 : 0.82;
    const wind = o.wind || 0;
    const breathe = Math.sin(t * 1.6 + x) * 0.02;
    ctx.beginPath();
    // legs (standing only; sitting legs hang in front of the ledge, hidden from behind)
    // each body part is filled on its own: overlapping sub-paths with opposite winding would cancel out
    const part = () => { ctx.fill(); ctx.beginPath(); };
    if (!sit) {
      const lo = o.girl ? 0.42 : 0.55, li = o.girl ? 0.05 : 0.06;
      if (!o.yukata) {
        M(-lo, 3.4); L(-li, 3.4); L(-0.1, 0.15); L(-lo + 0.08, 0.15); ctx.closePath();
        part();
        M(li, 3.4); L(lo, 3.4); L(lo - 0.08, 0.15); L(0.1, 0.15); ctx.closePath();
        part();
      }
      ctx.ellipse(...P(-0.32, 0.08), 0.3 * u, 0.12 * u, 0, 0, TAU);
      part();
      ctx.ellipse(...P(0.32, 0.08), 0.3 * u, 0.12 * u, 0, 0, TAU);
      part();
    }
    // torso
    const hipY = sit ? 0 : 3.3, waistW = o.girl ? 0.44 : 0.6;
    M(-0.3, neckY);
    Q(-sw - 0.04, neckY - 0.02, -sw, shoulderY - 0.15);
    L(-waistW - (sit ? 0.15 : 0), hipY + (sit ? 0.3 : 0.6));
    L(-waistW - (sit ? 0.28 : 0), hipY);
    L(waistW + (sit ? 0.28 : 0), hipY);
    L(waistW + (sit ? 0.15 : 0), hipY + (sit ? 0.3 : 0.6));
    L(sw, shoulderY - 0.15);
    Q(sw + 0.04, neckY - 0.02, 0.3, neckY);
    ctx.closePath();
    part();
    // skirt / yukata hem flutter
    if (!sit && (o.girl || o.yukata)) {
      const top = o.yukata ? 3.9 : 3.95, hem = o.yukata ? 0.35 : 2.6, flare = o.yukata ? 0.55 : 0.9;
      M(-waistW, top);
      for (let i = 0; i <= 6; i++) {
        const f = i / 6;
        const flutter = Math.sin(t * 3 + i * 1.3) * 0.05 + wind * 0.12 * f;
        L(-flare + f * flare * 2 + flutter, hem + (i % 2 ? 0.06 : 0));
      }
      L(waistW, top);
      ctx.closePath();
      part();
    }
    // arms (yukata: wide hanging sleeves)
    for (const s of [-1, 1]) {
      if (sit) {
        M(s * (sw - 0.05), shoulderY - 0.1); L(s * (sw + 0.32), 1.2); L(s * 1.15, 0.08); L(s * 0.98, 0.0); L(s * (sw + 0.08), 1.25); L(s * (sw - 0.2), shoulderY - 0.5);
      } else if (o.yukata) {
        const sway = Math.sin(t * 2 + s) * 0.04 + wind * 0.06;
        M(s * (sw - 0.05), shoulderY - 0.05); L(s * (sw + 0.24), 4.7); L(s * (sw + 0.3 + sway), 3.55); L(s * (sw - 0.12 + sway), 3.5); L(s * (sw - 0.12), 4.5); L(s * (sw - 0.22), shoulderY - 0.6);
      } else {
        M(s * (sw - 0.04), shoulderY - 0.05); L(s * (sw + 0.18), 4.4); L(s * (sw + 0.1), 3.2); L(s * (sw - 0.1), 3.22); L(s * (sw - 0.08), 4.5); L(s * (sw - 0.2), shoulderY - 0.5);
      }
      ctx.closePath();
      part();
    }
    // neck + head
    ctx.rect(...P(-0.17, neckY + 0.38), 0.34 * u, 0.42 * u);
    part();
    const [hx, hy] = P(0, headY + breathe);
    ctx.moveTo(hx + 0.47 * u, hy);
    ctx.ellipse(hx, hy, 0.47 * u, 0.53 * u, 0, 0, TAU);
    ctx.fill();
    // hair
    ctx.beginPath();
    if (o.girl && !o.ponytail) {
      const len = sit ? 2.3 : 2.5;
      const sway = (j, side) => wind * 0.16 * j + Math.sin(t * 2.1 + j * 0.9 + side * 1.7) * 0.045 * j;
      M(-0.52, headY - 0.1);
      Q(-0.6, headY + 0.75, 0, headY + 0.62);
      Q(0.6, headY + 0.75, 0.52, headY - 0.1);
      for (let j = 1; j <= 5; j++) L(0.52 + 0.05 * j + sway(j, 1), headY - 0.1 - (len * j) / 5);
      for (let j = 5; j >= 0; j--) {
        const xx = -0.75 + (j / 5) * 1.5;
        L(xx * (1 + 0.05 * Math.sin(j)) + sway(5, j), headY - 0.1 - len - (j % 2 ? 0.12 : 0) + Math.sin(t * 2 + j) * 0.03);
      }
      for (let j = 5; j >= 1; j--) L(-0.52 - 0.05 * j + sway(j, -1), headY - 0.1 - (len * j) / 5);
      ctx.closePath();
    } else if (o.girl && o.ponytail) {
      ctx.moveTo(hx + 0.5 * u, hy);
      ctx.ellipse(hx, hy - 0.04 * u, 0.5 * u, 0.56 * u, 0, 0, TAU);
      const swing = Math.sin(t * 1.8) * 0.18 + wind * 0.2;
      M(-0.14, headY - 0.05);
      Q(-0.25 + swing, headY - 0.9, -0.05 + swing * 1.6, headY - 1.7);
      Q(0.25 + swing, headY - 0.9, 0.14, headY - 0.05);
      ctx.closePath();
    } else {
      ctx.moveTo(hx + 0.51 * u, hy);
      ctx.ellipse(hx, hy - 0.03 * u, 0.51 * u, 0.56 * u, 0, 0, TAU);
      // strands: [angle in degrees (0 = right, 90 = down), length, how far the tip sweeps sideways]
      for (const [deg, len, sweep] of [[192, 1.2, -0.25], [212, 1.34, -0.2], [236, 1.42, -0.1], [262, 1.46, 0.05], [288, 1.4, 0.15], [312, 1.32, 0.2], [334, 1.22, 0.25], [168, 1.16, -0.35], [12, 1.16, 0.35], [145, 1.12, -0.2], [35, 1.12, 0.2]]) {
        const a = (deg * Math.PI) / 180;
        const r1x = 0.5 * u, r1y = 0.55 * u;
        const wob = Math.sin(t * 2.2 + deg) * 0.035 + wind * 0.06;
        const ta = a + sweep * 0.5 + wob;
        ctx.moveTo(hx + Math.cos(a - 0.3) * r1x, hy + Math.sin(a - 0.3) * r1y);
        ctx.quadraticCurveTo(hx + Math.cos(a) * r1x * (len * 0.92), hy + Math.sin(a) * r1y * (len * 0.92), hx + Math.cos(ta) * r1x * len, hy + Math.sin(ta) * r1y * len);
        ctx.lineTo(hx + Math.cos(a + 0.3) * r1x, hy + Math.sin(a + 0.3) * r1y);
      }
    }
    ctx.fill();
    // extras
    if (o.bow) {
      ctx.beginPath();
      const [bx, by] = P(0, headY - 0.15);
      ctx.moveTo(bx, by);
      ctx.lineTo(bx - 0.35 * u, by - 0.18 * u);
      ctx.lineTo(bx - 0.35 * u, by + 0.18 * u);
      ctx.closePath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + 0.35 * u, by - 0.18 * u);
      ctx.lineTo(bx + 0.35 * u, by + 0.18 * u);
      ctx.closePath();
      ctx.fill();
    }
    if (o.yukata && o.girl) {
      // obi bow on the back
      ctx.beginPath();
      const [ox, oy] = P(0, 4.35);
      ctx.ellipse(ox - 0.32 * u, oy, 0.34 * u, 0.24 * u, -0.3, 0, TAU);
      ctx.ellipse(ox + 0.32 * u, oy, 0.34 * u, 0.24 * u, 0.3, 0, TAU);
      ctx.rect(ox - 0.1 * u, oy - 0.12 * u, 0.2 * u, 0.5 * u);
      ctx.fill();
    }
    if (o.scarf) {
      ctx.beginPath();
      M(-0.1, neckY + 0.1);
      for (let i = 1; i <= 8; i++) L(0.1 + i * 0.22 * (wind || 1), neckY + 0.05 - i * 0.05 + Math.sin(t * 5 + i * 0.8) * 0.06 * i);
      for (let i = 8; i >= 1; i--) L(0.1 + i * 0.22 * (wind || 1), neckY - 0.22 - i * 0.05 + Math.sin(t * 5 + i * 0.8) * 0.06 * i);
      L(-0.1, neckY - 0.15);
      ctx.closePath();
      ctx.fill();
    }
    if (o.headphones) {
      ctx.beginPath();
      ctx.lineWidth = 0.09 * u;
      ctx.strokeStyle = ctx.fillStyle;
      ctx.arc(hx, hy + 0.05 * u, 0.56 * u, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(hx - 0.52 * u, hy + 0.1 * u, 0.13 * u, 0.22 * u, 0, 0, TAU);
      ctx.ellipse(hx + 0.52 * u, hy + 0.1 * u, 0.13 * u, 0.22 * u, 0, 0, TAU);
      ctx.fill();
    }
  }
  // Silhouette with a thin bright edge on the side the light comes from.
  function rimPerson(ctx, x, y, u, o, t, body, rim, lx, ly) {
    ctx.fillStyle = rim;
    animePerson(ctx, x + lx * u * 0.07, y + ly * u * 0.07, u, o, t);
    ctx.fillStyle = body;
    animePerson(ctx, x, y, u, o, t);
  }

  // Big cumulus cloud lit from below by a low sun.
  function cumulus(g, x, y, s, top, bottom, k) {
    const blobs = [];
    for (let i = 0; i < 16; i++) {
      const a = rnd(Math.PI, TAU);
      const d = Math.pow(Math.random(), 0.6);
      blobs.push([x + Math.cos(a) * s * d * 1.1, y + Math.sin(a) * s * d * 0.55, s * rnd(0.25, 0.5)]);
    }
    blobs.push([x - s * 0.6, y, s * 0.35], [x, y + s * 0.05, s * 0.45], [x + s * 0.6, y, s * 0.35]);
    const gr = g.createLinearGradient(0, y - s * 0.9, 0, y + s * 0.3);
    gr.addColorStop(0, top);
    gr.addColorStop(1, bottom);
    g.fillStyle = gr;
    g.beginPath();
    for (const [bx, by, br] of blobs) { g.moveTo(bx + br, by); g.arc(bx, by, br, 0, TAU); }
    g.fill();
    g.save();
    g.globalCompositeOperation = "lighter";
    for (const [bx, by, br] of blobs) radial(g, bx, by + br * 0.6, br * 0.8, "255,190,130", 0.08);
    g.restore();
  }

  // ---- Dachterrasse: a girl and a boy sit on a rooftop ledge above the night city, shooting stars ----
  SCENES.anime_rooftop = {
    label: "Über der Stadt",
    dim: 0.05,
    create(ctx, env) {
      let sky, city, stars, meteors, nextMeteor, bokeh;
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          sky = env.layer();
          let g = sky.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#050a24"], [0.45, "#162259"], [0.75, "#4a2f7a"], [1, "#a0508a"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.62, h * 0.75, w * 0.6, "255,140,180", 0.15);
          drawMoon(g, w * 0.8, h * 0.2, Math.min(w, h) * 0.06, 0.8);
          stars = makeStars(env, Math.round((w * h) / 1500), h * 0.6);
          city = env.layer();
          g = city.g;
          for (const [base, hMin, hMax, col, lit] of [[h * 0.86, 0.1, 0.3, "#1a1840", 0.1], [h * 0.9, 0.06, 0.22, "#0e0c26", 0.2]]) {
            let x = w * 0.18;
            while (x < w + 20) {
              const bw = rnd(26, 70) * k, bh = h * rnd(hMin, hMax);
              g.fillStyle = col;
              g.fillRect(x, base - bh, bw - 1.5 * k, bh + 200);
              const ws = 3.2 * k;
              const busy = Math.random() < 0.4 ? 2.4 : 0.5;
              for (let wy = base - bh + ws * 2; wy < base; wy += ws * 2.4) {
                for (let wx = x + ws; wx < x + bw - ws * 2; wx += ws * 2) {
                  if (Math.random() < lit * busy) { g.fillStyle = `rgba(${pick(["255,210,150", "255,230,190", "170,200,255"])},${rnd(0.3, 0.8).toFixed(2)})`; g.fillRect(wx, wy, ws, ws * 1.2); }
                }
              }
              x += bw;
            }
          }
          // rooftop: ledge with railing and a water tank
          g.fillStyle = "#08061a";
          g.fillRect(-10, h * 0.84, w * 0.36, h);
          g.fillStyle = "#14112e";
          g.fillRect(-10, h * 0.84, w * 0.36, 3 * k);
          g.fillStyle = "#08061a";
          g.fillRect(w * 0.27, h * 0.7, w * 0.05, h * 0.14);
          g.beginPath();
          g.ellipse(w * 0.295, h * 0.7, w * 0.028, h * 0.02, 0, 0, TAU);
          g.fill();
          bokeh = makeBokehField(env, 26, ["255,200,140", "255,140,180", "150,180,255"], 10, 40, [w * 0.3, h * 0.6, w, h]);
          meteors = [];
          nextMeteor = rnd(3, 8);
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(sky.c, 0, 0, w, h);
          drawStars(ctx, stars, t);
          if (t > nextMeteor) { nextMeteor = t + rnd(6, 14); spawnMeteor(env, meteors); }
          drawMeteors(ctx, env, meteors, dt);
          ctx.drawImage(city.c, 0, 0, w, h);
          drawBokehField(ctx, env, bokeh, dt, t, 0, 0, 0.8);
          const u = h * 0.052, wind = 0.6 + Math.sin(t * 0.3) * 0.3;
          rimPerson(ctx, w * 0.105, h * 0.84, u, { girl: true, pose: "sit", wind, bow: true }, t, "#07051a", "rgba(200,170,255,0.8)", 1, -0.6);
          rimPerson(ctx, w * 0.19, h * 0.84, u * 1.06, { pose: "sit", wind, scarf: true }, t, "#07051a", "rgba(200,170,255,0.8)", 1, -0.6);
        },
        event() { for (let i = 0; i < 4; i++) spawnMeteor(env, meteors, i * 8); },
      };
    },
  };

  // ---- Bahnsteig: two on a station platform at sunset, big clouds, power lines, petals, a passing train ----
  SCENES.anime_station = {
    label: "Bahnsteig",
    dim: 0.14,
    create(ctx, env) {
      let sky, front, petals, train, nextTrain;
      const PETAL = (() => {
        const c = document.createElement("canvas");
        c.width = 32;
        c.height = 20;
        const g = c.getContext("2d");
        g.fillStyle = "#ffc6dc";
        g.beginPath();
        g.ellipse(16, 10, 14, 7, 0, 0, TAU);
        g.fill();
        return c;
      })();
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          sky = env.layer();
          let g = sky.g;
          g.fillStyle = vgrad(g, 0, h * 0.75, [[0, "#26285f"], [0.4, "#6c4a8e"], [0.7, "#e07a7a"], [1, "#ffcf9a"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.55, h * 0.72, w * 0.45, "255,220,160", 0.45);
          for (let i = 0; i < 7; i++) cumulus(g, w * rnd(0.05, 0.95), h * rnd(0.18, 0.5), Math.min(w, h) * rnd(0.12, 0.22), "rgba(140,110,170,0.95)", "rgba(255,170,140,0.95)", k);
          // sun rays
          g.save();
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < 9; i++) {
            const a = -Math.PI / 2 + rnd(-1.1, 1.1);
            const sx = w * 0.55, sy = h * 0.74, len = h;
            const gr = g.createLinearGradient(sx, sy, sx + Math.cos(a) * len, sy + Math.sin(a) * len);
            gr.addColorStop(0, "rgba(255,220,170,0.12)");
            gr.addColorStop(1, "rgba(255,220,170,0)");
            g.fillStyle = gr;
            g.beginPath();
            g.moveTo(sx, sy);
            g.lineTo(sx + Math.cos(a - 0.03) * len, sy + Math.sin(a - 0.03) * len);
            g.lineTo(sx + Math.cos(a + 0.03) * len, sy + Math.sin(a + 0.03) * len);
            g.fill();
          }
          g.restore();
          // distant town
          fillRidge(g, w, h, ridge(0.5), h * 0.78, h * 0.05, "#5a3a5e");
          g.fillStyle = "#4a3050";
          for (let x = 0; x < w; x += rnd(12, 40) * k) { const bh = h * rnd(0.01, 0.05); g.fillRect(x, h * 0.78 - bh, rnd(10, 30) * k, bh + 4); }
          front = env.layer();
          g = front.g;
          // power poles and wires
          g.strokeStyle = "#1a1224";
          g.fillStyle = "#1a1224";
          const poles = [w * 0.07, w * 0.5, w * 0.93];
          for (const px of poles) {
            g.fillRect(px - 4 * k, h * 0.08, 8 * k, h * 0.8);
            g.fillRect(px - 34 * k, h * 0.12, 68 * k, 5 * k);
            g.fillRect(px - 26 * k, h * 0.17, 52 * k, 4 * k);
          }
          g.lineWidth = 1.4 * k;
          for (const [yo, xo] of [[0.12, -30], [0.12, 30], [0.17, -22], [0.17, 22]]) {
            for (let i = 0; i < poles.length - 1; i++) {
              const x0 = poles[i] + xo * k, x1 = poles[i + 1] + xo * k, y0 = h * yo;
              g.beginPath();
              g.moveTo(x0, y0);
              g.quadraticCurveTo((x0 + x1) / 2, y0 + h * 0.06, x1, y0);
              g.stroke();
            }
          }
          // platform: canopy, pillars, floor with tactile strip
          g.fillStyle = "#140c1c";
          g.beginPath();
          g.moveTo(-10, h * 0.02);
          g.lineTo(w * 0.3, h * 0.06);
          g.lineTo(w * 0.3, h * 0.09);
          g.lineTo(-10, h * 0.07);
          g.fill();
          for (const px of [w * 0.04, w * 0.27]) g.fillRect(px, h * 0.08, 10 * k, h * 0.82);
          g.fillStyle = vgrad(g, h * 0.87, h, [[0, "#3a2236"], [1, "#120a14"]]);
          g.fillRect(0, h * 0.87, w, h * 0.13);
          g.fillStyle = "#e8b84a";
          g.fillRect(0, h * 0.872, w, 4 * k);
          g.fillStyle = "rgba(255,200,150,0.35)";
          g.fillRect(0, h * 0.868, w, 1.5 * k);
          petals = Array.from({ length: 40 }, () => ({ x: rnd(w), y: rnd(h), s: rnd(4, 8) * k, rot: rnd(TAU), vr: rnd(-0.04, 0.04), vx: rnd(0.4, 1.0), vy: rnd(0.4, 0.9), ph: rnd(TAU), flip: rnd(TAU) }));
          train = null;
          nextTrain = rnd(8, 16);
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ctx.drawImage(sky.c, 0, 0, w, h);
          if (!train && t > nextTrain) train = { x: -w * 1.6, v: 38 * k };
          if (train) {
            train.x += train.v * dt;
            const top = h * 0.62, bot = h * 0.865, len = w * 1.5;
            ctx.fillStyle = "#1c1426";
            ctx.fillRect(train.x, top, len, bot - top);
            ctx.fillStyle = "rgba(255,225,170,0.85)";
            for (let wx = train.x + 20 * k; wx < train.x + len - 40 * k; wx += 70 * k) ctx.fillRect(wx, top + (bot - top) * 0.2, 46 * k, (bot - top) * 0.3);
            ctx.fillStyle = "rgba(255,255,255,0.08)";
            ctx.fillRect(train.x - 200 * k, top, 200 * k, bot - top);
            if (train.x > w + 50) { train = null; nextTrain = t + rnd(25, 45); }
          }
          ctx.drawImage(front.c, 0, 0, w, h);
          const u = h * 0.043, wind = 0.5 + Math.sin(t * 0.4) * 0.3 + (train ? 0.6 : 0);
          rimPerson(ctx, w * 0.13, h * 0.94, u, { girl: true, pose: "stand", wind }, t, "#140a18", "rgba(255,190,140,0.9)", 0.8, -0.4);
          rimPerson(ctx, w * 0.2, h * 0.945, u * 1.07, { pose: "stand", wind }, t, "#140a18", "rgba(255,190,140,0.9)", 0.8, -0.4);
          const px = env.px;
          for (const p of petals) {
            p.x += (p.vx + Math.sin(t * 0.8 + p.ph) * 0.4 + (train ? 2 : 0)) * dt;
            p.y += p.vy * dt;
            p.rot += p.vr * dt;
            p.flip += 0.05 * dt;
            if (p.y > h + 10 || p.x > w + 10) { p.x = rnd(-w * 0.3, w); p.y = -10; }
            ctx.setTransform(px, 0, 0, px, p.x * px, p.y * px);
            ctx.rotate(p.rot);
            ctx.scale(1, Math.max(0.15, Math.abs(Math.cos(p.flip))));
            ctx.globalAlpha = 0.85;
            ctx.drawImage(PETAL, -p.s, -p.s * 0.6, p.s * 2, p.s * 1.2);
          }
          ctx.setTransform(px, 0, 0, px, 0, 0);
          ctx.globalAlpha = 1;
        },
        // New song: a train rushes through.
        event() { if (!train) train = { x: -env.w * 1.6, v: 38 * Math.max(env.S, 0.6) }; },
      };
    },
  };

  // ---- Regenfenster: a girl with headphones at her desk, rain on the window, warm lamp, a cat on the sill ----
  SCENES.anime_rain = {
    label: "Regenfenster",
    dim: 0.04,
    create(ctx, env) {
      let room, outside, win, drops, streaks, flashAt = -100, nextFlash;
      const LAMP = glowSprite("255,190,110", [[0, 0.8], [0.3, 0.35], [0.7, 0.08], [1, 0]], 128);
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          win = { x: w * 0.12, y: h * 0.1, w: w * 0.76, h: h * 0.56 };
          outside = env.layer();
          let g = outside.g;
          g.fillStyle = vgrad(g, win.y, win.y + win.h, [[0, "#0c1426"], [1, "#1c2742"]]);
          g.fillRect(win.x, win.y, win.w, win.h);
          g.save();
          g.beginPath();
          g.rect(win.x, win.y, win.w, win.h);
          g.clip();
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < 70; i++) radial(g, win.x + rnd(win.w), win.y + win.h * rnd(0.35, 1), rnd(8, 34) * k, pick(["255,190,110", "255,140,90", "120,190,255", "255,110,160", "255,230,170"]), rnd(0.1, 0.35));
          g.restore();
          room = env.layer();
          g = room.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#140d10"], [1, "#1e1416"]]);
          g.fillRect(0, 0, w, h);
          g.globalCompositeOperation = "destination-out";
          g.fillRect(win.x, win.y, win.w, win.h);
          g.globalCompositeOperation = "source-over";
          g.strokeStyle = "#0b0708";
          g.lineWidth = 14 * k;
          g.strokeRect(win.x, win.y, win.w, win.h);
          g.lineWidth = 8 * k;
          g.beginPath();
          g.moveTo(win.x + win.w / 2, win.y);
          g.lineTo(win.x + win.w / 2, win.y + win.h);
          g.moveTo(win.x, win.y + win.h * 0.45);
          g.lineTo(win.x + win.w, win.y + win.h * 0.45);
          g.stroke();
          // sill
          g.fillStyle = "#0b0708";
          g.fillRect(win.x - 20 * k, win.y + win.h, win.w + 40 * k, 14 * k);
          // desk
          g.fillStyle = vgrad(g, h * 0.78, h, [[0, "#2a1a14"], [1, "#120a08"]]);
          g.fillRect(0, h * 0.78, w, h * 0.22);
          g.fillStyle = "rgba(255,190,120,0.25)";
          g.fillRect(0, h * 0.78, w, 2 * k);
          // books and a mug on the desk
          g.fillStyle = "#0d0807";
          for (const [bx, bw, bh] of [[0.62, 0.05, 0.05], [0.67, 0.035, 0.07], [0.705, 0.03, 0.04]]) g.fillRect(w * bx, h * (0.78 - bh), w * bw, h * bh);
          g.fillRect(w * 0.36, h * 0.745, w * 0.022, h * 0.036);
          // lamp
          g.strokeStyle = "#0d0807";
          g.lineWidth = 5 * k;
          g.lineCap = "round";
          g.beginPath();
          g.moveTo(w * 0.4, h * 0.78);
          g.lineTo(w * 0.38, h * 0.62);
          g.lineTo(w * 0.34, h * 0.56);
          g.stroke();
          g.beginPath();
          g.moveTo(w * 0.3, h * 0.6);
          g.lineTo(w * 0.35, h * 0.52);
          g.lineTo(w * 0.38, h * 0.58);
          g.closePath();
          g.fill();
          drops = Array.from({ length: Math.round((win.w * win.h) / 2200) }, () => ({ x: win.x + rnd(win.w), y: win.y + rnd(win.h), r: rnd(1.2, 3.4) * k, v: 0, t0: rnd(0, 20) }));
          streaks = Array.from({ length: Math.round((win.w * win.h) / 6000) }, () => ({ x: win.x + rnd(win.w), y: win.y + rnd(win.h), l: rnd(10, 24) * k, v: rnd(10, 16) * k }));
          nextFlash = rnd(15, 30);
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ctx.drawImage(outside.c, 0, 0, w, h);
          ctx.save();
          ctx.beginPath();
          ctx.rect(win.x, win.y, win.w, win.h);
          ctx.clip();
          ctx.strokeStyle = "rgba(170,195,235,0.28)";
          ctx.lineWidth = 1 * k;
          ctx.beginPath();
          for (const s of streaks) {
            s.y += s.v * dt;
            s.x += s.v * 0.1 * dt;
            if (s.y > win.y + win.h) { s.y = win.y - s.l; s.x = win.x + rnd(win.w); }
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x - s.l * 0.1, s.y - s.l);
          }
          ctx.stroke();
          if (t > nextFlash) { flashAt = t; nextFlash = t + rnd(18, 40); }
          const f = t - flashAt;
          if (f < 0.6) { ctx.fillStyle = `rgba(200,215,255,${0.25 * Math.exp(-f * 10) + (f > 0.15 ? 0.15 * Math.exp(-(f - 0.15) * 8) : 0)})`; ctx.fillRect(win.x, win.y, win.w, win.h); }
          // drops on the glass: most sit still, now and then one runs down
          for (const d of drops) {
            if (d.v === 0 && Math.random() < 0.0015 * dt) d.v = rnd(1.5, 3.5) * k;
            if (d.v) { d.y += d.v * dt; if (d.y > win.y + win.h) { d.y = win.y + rnd(win.h * 0.3); d.v = 0; } }
            ctx.fillStyle = "rgba(200,220,255,0.25)";
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, TAU);
            ctx.fill();
            ctx.fillStyle = "rgba(255,255,255,0.5)";
            ctx.fillRect(d.x - d.r * 0.4, d.y - d.r * 0.5, d.r * 0.4, d.r * 0.4);
            if (d.v) { ctx.strokeStyle = "rgba(200,220,255,0.18)"; ctx.lineWidth = d.r * 0.8; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x, d.y - 30 * k); ctx.stroke(); }
          }
          ctx.restore();
          ctx.drawImage(room.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "lighter";
          const flick = 0.92 + 0.08 * Math.sin(t * 3);
          ctx.globalAlpha = 0.55 * flick;
          ctx.drawImage(LAMP, w * 0.33 - h * 0.45, h * 0.62 - h * 0.45, h * 0.9, h * 0.9);
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          // cat on the sill, tail swishing
          const cx = win.x + win.w * 0.12, cy = win.y + win.h;
          const cu = h * 0.03;
          ctx.fillStyle = "#0b0708";
          ctx.beginPath();
          ctx.ellipse(cx, cy - cu * 1.1, cu * 1.1, cu * 1.15, 0, 0, TAU);
          ctx.ellipse(cx + cu * 0.1, cy - cu * 2.5, cu * 0.62, cu * 0.55, 0, 0, TAU);
          ctx.moveTo(cx - cu * 0.45, cy - cu * 2.8); ctx.lineTo(cx - cu * 0.35, cy - cu * 3.4); ctx.lineTo(cx - cu * 0.05, cy - cu * 2.95);
          ctx.moveTo(cx + cu * 0.25, cy - cu * 2.95); ctx.lineTo(cx + cu * 0.55, cy - cu * 3.4); ctx.lineTo(cx + cu * 0.7, cy - cu * 2.8);
          ctx.fill();
          ctx.strokeStyle = "#0b0708";
          ctx.lineWidth = cu * 0.28;
          ctx.lineCap = "round";
          const sw = Math.sin(t * 1.3) * 0.8;
          ctx.beginPath();
          ctx.moveTo(cx + cu * 0.9, cy - cu * 0.3);
          ctx.quadraticCurveTo(cx + cu * (2.2 + sw), cy - cu * 0.2, cx + cu * (2.0 + sw * 1.4), cy - cu * (1.6 + sw * 0.3));
          ctx.stroke();
          // the girl at her desk, head bobbing to the music, chair back in front of her
          const u = h * 0.075, gx = w * 0.2;
          const bob = Math.sin(t * 4.2) * 0.04 * u;
          rimPerson(ctx, gx, h * 0.9 + bob, u, { girl: true, pose: "sit", ponytail: true, headphones: true, wind: 0 }, t, "#0a0606", "rgba(255,180,110,0.85)", 1, -0.3);
          ctx.fillStyle = "#0e0807";
          const chairW = u * 2.1;
          ctx.beginPath();
          ctx.roundRect?.(gx - chairW / 2, h * 0.9 - u * 1.9, chairW, u * 2.2, u * 0.25);
          ctx.fill();
          ctx.fillRect(gx - u * 0.12, h * 0.9, u * 0.24, h);
        },
        event(name, t) { flashAt = t; },
      };
    },
  };

  // ---- Hanabi: a girl and a boy in yukata on a hill watching fireworks over the city ----
  SCENES.anime_hanabi = {
    label: "Hanabi",
    dim: 0,
    parallax: "layers",
    create(ctx, env) {
      const fw = SCENES.fireworks.create(ctx, env);
      let hill;
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          fw.resize();
          hill = env.layer();
          const g = hill.g;
          // warm festival glow behind the hill so the two stand out against the sky
          radial(g, w * 0.17, h * 0.86, h * 0.45, "255,120,170", 0.22);
          radial(g, w * 0.17, h * 0.88, h * 0.2, "255,190,140", 0.18);
          const hillY = (x) => h * (0.9 + Math.pow(Math.min(1, x / (w * 0.6)), 1.6) * 0.14) + Math.sin(x * 0.01) * 3 * k;
          g.fillStyle = "#0a0712";
          g.beginPath();
          g.moveTo(-5, h + 5);
          for (let x = -5; x <= w * 0.65; x += 8) g.lineTo(x, hillY(x));
          g.lineTo(w * 0.65, h + 5);
          g.fill();
          g.strokeStyle = "rgba(255,150,190,0.35)";
          g.lineWidth = 1.2 * k;
          g.beginPath();
          for (let x = -5; x <= w * 0.6; x += 8) g.lineTo(x, hillY(x));
          g.stroke();
          g.strokeStyle = "#0a0712";
          g.lineWidth = 1.5 * k;
          for (let i = 0; i < 160; i++) {
            const x = rnd(0, w * 0.55), base = hillY(x);
            g.beginPath();
            g.moveTo(x, base + 6 * k);
            g.lineTo(x + rnd(-4, 4) * k, base - rnd(6, 18) * k);
            g.stroke();
          }
        },
        draw(dt, t) {
          const { w, h } = env;
          fw.draw(dt, t);
          ctx.drawImage(hill.c, 0, 0, w, h);
          const u = h * 0.04;
          rimPerson(ctx, w * 0.12, h * 0.9, u, { girl: true, pose: "stand", yukata: true, ponytail: true, wind: 0.2 }, t, "#07050c", "rgba(255,170,200,0.75)", 1, -0.5);
          rimPerson(ctx, w * 0.185, h * 0.905, u * 1.07, { pose: "stand", yukata: true, wind: 0.2 }, t, "#07050c", "rgba(255,170,200,0.75)", 1, -0.5);
        },
        event(name, t) { fw.event?.(name, t); },
      };
    },
  };

  // =====================================================================
  //  Eigene Bilder: your own wallpapers (stored only in this Spotify, IndexedDB), with motion on top
  // =====================================================================
  const PHOTO_DEFAULTS = { effect: "sakura", change: "song", kenburns: true, shuffle: false, dim: 0.25, urls: [] };
  function readPhoto() {
    try {
      const v = JSON.parse(read(STORE.photo, "{}"));
      return { ...PHOTO_DEFAULTS, ...(v && typeof v === "object" ? v : {}) };
    } catch {
      return { ...PHOTO_DEFAULTS };
    }
  }
  const photoDb = (() => {
    let dbp = null;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open("aero", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("images", { keyPath: "id" });
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    }));
    const run = async (mode, fn) => {
      const db = await open();
      return new Promise((res, rej) => {
        const t = db.transaction("images", mode);
        const req = fn(t.objectStore("images"));
        t.oncomplete = () => res(req?.result);
        t.onerror = () => rej(t.error);
      });
    };
    return {
      all: () => run("readonly", (st) => st.getAll()),
      add: (rec) => run("readwrite", (st) => st.put({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, added: Date.now(), ...rec })),
      put: (rec) => run("readwrite", (st) => st.put(rec)),
      del: (id) => run("readwrite", (st) => st.delete(id)),
    };
  })();

  // ---- Image preparation: every added image is fitted to this screen once ----
  // Target: the window's real pixel size (window × display scaling) plus 20 % for the slow zoom.
  const screenKey = () => `${window.innerWidth}x${window.innerHeight}@${Math.min(window.devicePixelRatio || 1, 2)}`;
  function targetSize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let tw = Math.round(window.innerWidth * dpr * 1.2), th = Math.round(window.innerHeight * dpr * 1.2);
    const cap = 4096 / Math.max(tw, th);
    if (cap < 1) { tw = Math.round(tw * cap); th = Math.round(th * cap); }
    return { tw, th, screenW: Math.round(window.innerWidth * dpr), screenH: Math.round(window.innerHeight * dpr) };
  }
  const makeCanvas = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };

  // Crop to the screen's aspect ratio, keeping the part with the most detail (usually the character),
  // with a slight preference for the middle.
  function smartCrop(img, ratio) {
    const iw = img.width, ih = img.height;
    let cw = iw, ch = Math.round(iw / ratio);
    if (ch > ih) { ch = ih; cw = Math.round(ih * ratio); }
    if (cw >= iw && ch >= ih) return { x: 0, y: 0, w: iw, h: ih };
    const sc = 160 / Math.max(iw, ih);
    const W = Math.max(2, Math.round(iw * sc)), H = Math.max(2, Math.round(ih * sc));
    const c = makeCanvas(W, H);
    const g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(img, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H).data;
    const lum = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) lum[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
    const horizontal = cw < iw;
    const n = horizontal ? W : H;
    const line = new Float32Array(n);
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const i = y * W + x;
        const e = Math.abs(lum[i + 1] - lum[i - 1]) + Math.abs(lum[i + W] - lum[i - W]);
        line[horizontal ? x : y] += e;
      }
    }
    const win = Math.max(1, Math.round((horizontal ? cw : ch) * sc));
    let best = 0, bestScore = -Infinity, sum = 0, total = 0;
    for (let i = 0; i < n; i++) total += line[i];
    for (let i = 0; i < win; i++) sum += line[i];
    for (let start = 0; start + win <= n; start++) {
      if (start > 0) sum += line[start + win - 1] - line[start - 1];
      const centre = Math.abs(start + win / 2 - n / 2) / (n / 2);
      const score = sum - centre * total * 0.12;
      if (score > bestScore) { bestScore = score; best = start; }
    }
    const off = Math.round(best / sc);
    return horizontal ? { x: Math.min(off, iw - cw), y: 0, w: cw, h: ch } : { x: 0, y: Math.min(off, ih - ch), w: cw, h: ch };
  }

  // Unsharp mask, used only when a small image had to be enlarged.
  function sharpen(canvas, amount) {
    const w = canvas.width, h = canvas.height;
    const g = canvas.getContext("2d", { willReadFrequently: true });
    const blur = makeCanvas(Math.round(w / 2), Math.round(h / 2));
    const bg = blur.getContext("2d");
    bg.imageSmoothingQuality = "high";
    bg.drawImage(canvas, 0, 0, blur.width, blur.height);
    const soft = makeCanvas(w, h);
    const sg = soft.getContext("2d", { willReadFrequently: true });
    sg.imageSmoothingQuality = "high";
    sg.drawImage(blur, 0, 0, w, h);
    const a = g.getImageData(0, 0, w, h), b = sg.getImageData(0, 0, w, h).data, px = a.data;
    for (let i = 0; i < px.length; i += 4) {
      for (let c = 0; c < 3; c++) {
        const v = px[i + c] + amount * (px[i + c] - b[i + c]);
        px[i + c] = v < 0 ? 0 : v > 255 ? 255 : v;
      }
    }
    g.putImageData(a, 0, 0);
  }

  async function prepareImage(blob) {
    const img = await createImageBitmap(blob);
    const { tw, th, screenW, screenH } = targetSize();
    const crop = smartCrop(img, tw / th);
    // shrink in halves so big images stay crisp instead of shimmering
    let src = img, sx = crop.x, sy = crop.y, sw = crop.w, sh = crop.h;
    while (sw / 2 >= tw && sh / 2 >= th) {
      const half = makeCanvas(Math.round(sw / 2), Math.round(sh / 2));
      const hg = half.getContext("2d");
      hg.imageSmoothingQuality = "high";
      hg.drawImage(src, sx, sy, sw, sh, 0, 0, half.width, half.height);
      src = half; sx = 0; sy = 0; sw = half.width; sh = half.height;
    }
    const out = makeCanvas(tw, th);
    const og = out.getContext("2d");
    og.imageSmoothingEnabled = true;
    og.imageSmoothingQuality = "high";
    og.drawImage(src, sx, sy, sw, sh, 0, 0, tw, th);
    const enlarge = tw / crop.w;
    if (enlarge > 1.15) sharpen(out, Math.min(0.7, (enlarge - 1) * 0.45));
    let outBlob = await new Promise((res) => out.toBlob(res, "image/webp", 0.95));
    if (!outBlob || outBlob.type !== "image/webp") outBlob = await new Promise((res) => out.toBlob(res, "image/png"));
    const tooSmall = crop.w < screenW * 0.9 || crop.h < screenH * 0.9;
    img.close?.();
    return { blob: outBlob, meta: { w: tw, h: th, srcW: crop.w, srcH: crop.h, tooSmall, for: screenKey() } };
  }

  SCENES.photo = {
    label: "Eigene Bilder",
    maxDpr: 2,
    create(ctx, env) {
      const opts = readPhoto();
      let imgs = [], idx = 0, shownAt = 0, prev = null, lastT = 0, loaded = false, moves = [];
      let rain, flakes, petals, bokeh, motes, glints;
      const PETAL = (() => {
        const c = document.createElement("canvas");
        c.width = 32;
        c.height = 20;
        const g = c.getContext("2d");
        const gr = g.createLinearGradient(0, 0, 32, 20);
        gr.addColorStop(0, "#ffe3ee");
        gr.addColorStop(1, "#ff9ec2");
        g.fillStyle = gr;
        g.beginPath();
        g.ellipse(16, 10, 14, 7, 0, 0, TAU);
        g.fill();
        return c;
      })();
      const GL = glintSprite("255,250,235", 32);
      (async () => {
        const sources = [];
        try { for (const rec of (await photoDb.all()) || []) sources.push({ src: URL.createObjectURL(rec.blob), rec }); } catch { /* no stored images */ }
        for (const u of opts.urls || []) if (isSafeImageUrl(u)) sources.push({ src: u });
        if (opts.shuffle) sources.sort(() => Math.random() - 0.5);
        for (const { src, rec } of sources) {
          const im = new Image();
          im.src = src;
          try { await im.decode(); } catch { continue; /* broken image or link: skip */ }
          const slot = imgs.length;
          imgs.push(im);
          moves.push({ x: rnd(-1, 1), y: rnd(-1, 1), z: Math.random() < 0.5 });
          // window or monitor changed since the image was prepared: redo it from the original in the background
          if (rec && rec.meta?.for !== screenKey()) {
            prepareImage(rec.orig || rec.blob).then(async ({ blob, meta }) => {
              await photoDb.put({ ...rec, blob, orig: rec.orig || rec.blob, meta });
              const fresh = new Image();
              fresh.src = URL.createObjectURL(blob);
              await fresh.decode();
              imgs[slot] = fresh;
            }).catch(() => {});
          }
        }
        loaded = true;
        shownAt = lastT;
      })();
      function next(t) {
        if (imgs.length < 2) return;
        prev = { i: idx, t0: shownAt, at: t };
        idx = (idx + 1) % imgs.length;
        shownAt = t;
      }
      // cover-fit with a slow zoom and pan (Ken Burns)
      function drawImage(i, t0, t, alpha) {
        const { w, h } = env;
        const im = imgs[i], mv = moves[i];
        const p = opts.kenburns ? Math.min(1, (t - t0) / 45) : 0;
        const ease = p * p * (3 - 2 * p);
        const zoom = opts.kenburns ? (mv.z ? 1.04 + 0.14 * ease : 1.18 - 0.14 * ease) : 1.0;
        const s = Math.max(w / im.naturalWidth, h / im.naturalHeight) * zoom;
        const dw = im.naturalWidth * s, dh = im.naturalHeight * s;
        const px = opts.kenburns ? mv.x * ((dw - w) / 2) * (mv.z ? ease : 1 - ease) : 0;
        const py = opts.kenburns ? mv.y * ((dh - h) / 2) * (mv.z ? ease : 1 - ease) : 0;
        ctx.globalAlpha = alpha;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(im, (w - dw) / 2 + px, (h - dh) / 2 + py, dw, dh);
        ctx.globalAlpha = 1;
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          rain = flakes = petals = bokeh = motes = glints = null;
          if (opts.effect === "rain") {
            rain = [[6000, [10, 18], [10, 13], 0.7, 0.2], [11000, [18, 30], [15, 19], 1, 0.3], [26000, [30, 44], [21, 26], 1.4, 0.4]].map(([div, len, spd, lw, a]) => ({
              lw: lw * k, a, drops: Array.from({ length: Math.round((w * h) / div) }, () => ({ x: rnd(-w * 0.2, w), y: rnd(-h, h), l: rnd(len[0], len[1]) * k, v: rnd(spd[0], spd[1]) * k })),
            }));
          } else if (opts.effect === "snow") {
            flakes = makeSnow(env, 4000);
          } else if (opts.effect === "sakura") {
            petals = Array.from({ length: clamp(Math.round((w * h) / 20000), 25, 90) }, () => ({ x: rnd(w), y: rnd(h), s: rnd(4, 9) * k, rot: rnd(TAU), vr: rnd(-0.04, 0.04), vx: rnd(0.3, 0.9), vy: rnd(0.4, 1.0), ph: rnd(TAU), flip: rnd(TAU) }));
          } else if (opts.effect === "lights") {
            bokeh = makeBokehField(env, clamp(Math.round((w * h) / 35000), 14, 45), ["255,200,140", "255,150,190", "160,200,255", "255,230,190"], 18, 70);
            motes = Array.from({ length: 50 }, () => ({ x: rnd(w), y: rnd(h), vy: rnd(-0.15, -0.04), r: rnd(1, 2.6) * k, ph: rnd(TAU) }));
          } else if (opts.effect === "sparkle") {
            glints = Array.from({ length: Math.round((w * h) / 9000) }, () => ({ x: rnd(w), y: rnd(h), sp: rnd(0.4, 1.4), ph: rnd(TAU), s: rnd(5, 11) * k }));
          }
        },
        draw(dt, t) {
          const { w, h, S } = env;
          lastT = t;
          ctx.fillStyle = "#08080c";
          ctx.fillRect(0, 0, w, h);
          if (!imgs.length) {
            ctx.fillStyle = "rgba(255,255,255,0.55)";
            ctx.font = `${Math.round(18 * Math.max(S, 0.7))}px sans-serif`;
            ctx.textAlign = "center";
            ctx.fillText(loaded ? "Noch keine eigenen Bilder: Themes-Knopf → Eigene Bilder" : "Bilder werden geladen …", w / 2, h * 0.5);
            ctx.textAlign = "left";
            return;
          }
          const mins = Number(opts.change);
          if (mins > 0 && t - shownAt > mins * 60) next(t);
          const fade = prev ? Math.min(1, (t - prev.at) / 2) : 1;
          if (prev && fade < 1) drawImage(prev.i, prev.t0, t, 1);
          drawImage(idx, shownAt, t, fade);
          if (fade >= 1) prev = null;
          ctx.fillStyle = `rgba(0,0,0,${clamp(Number(opts.dim) || 0, 0, 0.85)})`;
          ctx.fillRect(0, 0, w, h);
          const k = Math.max(S, 0.6);
          if (rain) {
            ctx.lineCap = "round";
            for (const L of rain) {
              ctx.strokeStyle = `rgba(190,210,240,${L.a})`;
              ctx.lineWidth = L.lw;
              ctx.beginPath();
              for (const d of L.drops) {
                d.y += d.v * dt;
                d.x += d.v * 0.15 * dt;
                if (d.y - d.l > h) { d.y = -rnd(0, h * 0.3); d.x = rnd(-w * 0.2, w); }
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(d.x - 0.15 * d.l, d.y - d.l);
              }
              ctx.stroke();
            }
          }
          if (flakes) drawSnow(ctx, env, flakes, dt, t);
          if (petals) {
            const px = env.px;
            for (const p of petals) {
              p.x += (p.vx + Math.sin(t * 0.8 + p.ph) * 0.4) * dt;
              p.y += p.vy * dt;
              p.rot += p.vr * dt;
              p.flip += 0.05 * dt;
              if (p.y > h + 10 || p.x > w + 10) { p.x = rnd(-w * 0.3, w); p.y = -10; }
              ctx.setTransform(px, 0, 0, px, p.x * px, p.y * px);
              ctx.rotate(p.rot);
              ctx.scale(1, Math.max(0.15, Math.abs(Math.cos(p.flip))));
              ctx.globalAlpha = 0.9;
              ctx.drawImage(PETAL, -p.s, -p.s * 0.6, p.s * 2, p.s * 1.2);
            }
            ctx.setTransform(px, 0, 0, px, 0, 0);
            ctx.globalAlpha = 1;
          }
          if (bokeh) {
            drawBokehField(ctx, env, bokeh, dt, t);
            ctx.globalCompositeOperation = "lighter";
            for (const m of motes) {
              m.y += m.vy * dt;
              m.x += Math.sin(t * 0.6 + m.ph) * 0.12 * dt;
              if (m.y < -5) { m.y = h + 5; m.x = rnd(w); }
              ctx.globalAlpha = 0.3 + 0.3 * Math.sin(t * 1.6 + m.ph);
              ctx.drawImage(GOLD_GLOW, m.x - m.r * 2, m.y - m.r * 2, m.r * 4, m.r * 4);
            }
            ctx.globalAlpha = 1;
            ctx.globalCompositeOperation = "source-over";
          }
          if (glints) drawGlitter(ctx, glints, t, GL);
        },
        event(name, t) { if (opts.change === "song") next(t); },
      };
    },
  };

  // ---- Netzwerk: drifting dots joined by lines, follows the mouse (transparent over the scheme color) ----
  SCENES.plexus = {
    label: "Netzwerk",
    transparent: true,
    create(ctx, env) {
      let points;
      const color = () => getComputedStyle(document.documentElement).getPropertyValue("--spice-rgb-text").trim() || "235,235,235";
      let rgb = color();
      return {
        resize() {
          const { w, h } = env;
          const target = clamp(Math.round((w * h) / 14000), 25, 140);
          points = Array.from({ length: target }, () => {
            const sp = 0.08 + Math.random() * 0.22, a = rnd(TAU);
            return { x: rnd(w), y: rnd(h), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 1 + Math.random() * 1.8 };
          });
          rgb = color();
        },
        draw(dt) {
          const { w, h } = env;
          const LINK = 150 * Math.min(1, Math.max(env.S, 0.45) * 1.1);
          ctx.clearRect(0, 0, w, h);
          for (const p of points) {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            if (p.x < -20) p.x = w + 20; else if (p.x > w + 20) p.x = -20;
            if (p.y < -20) p.y = h + 20; else if (p.y > h + 20) p.y = -20;
          }
          const all = env.mouse ? points.concat([{ x: env.mouse.x, y: env.mouse.y }]) : points;
          ctx.lineWidth = 1;
          for (let i = 0; i < all.length; i++) {
            const a = all[i];
            for (let j = i + 1; j < all.length; j++) {
              const b = all[j];
              const dx = a.x - b.x, dy = a.y - b.y;
              const d2 = dx * dx + dy * dy;
              if (d2 > LINK * LINK) continue;
              ctx.strokeStyle = `rgba(${rgb},${((1 - Math.sqrt(d2) / LINK) * 0.7).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
          ctx.fillStyle = `rgb(${rgb})`;
          for (const p of points) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, TAU);
            ctx.fill();
          }
        },
      };
    },
  };

  // =====================================================================
  //  Scene runner (used for the full-window background and the picker previews)
  // =====================================================================
  // opts: { size: {w,h} fixed CSS size (else window size), virtualWidth, fps, still, mouse, parallax, trail }
  const PAR_SCALE = 1.03;
  function mountScene(canvas, id, opts = {}) {
    const def = SCENES[id];
    const ctx = def && canvas.getContext("2d");
    if (!ctx) return null;
    const env = {
      w: 0, h: 0, px: 1, S: 1, mouse: opts.mouse || null, par: { x: 0, y: 0 },
      layer(w = env.w, h = env.h, px = env.px) {
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(w * px));
        c.height = Math.max(1, Math.round(h * px));
        const g = c.getContext("2d");
        g.setTransform(px, 0, 0, px, 0, 0);
        return { c, g };
      },
    };
    const scene = def.create(ctx, env);
    const fps = opts.fps || 40;
    // Scenes that move their own layers with the mouse do not need the whole canvas shifted.
    const cssPar = !!(opts.parallax && opts.mouse && def.parallax !== "layers" && !def.transparent);
    let vt = rnd(5, 30), speed = 1, speedTarget = 1, parTx = 0, parTy = 0;
    let raf = 0, last = 0, seen = false, waited = 0, stopped = false, ready = false;
    const trail = opts.trail && opts.mouse ? [] : null;
    let trailSprite = null, lastMouse = null;

    function drawTrail(dt) {
      if (!trailSprite) {
        const rgb = getComputedStyle(document.documentElement).getPropertyValue("--spice-rgb-button").trim() || "255,255,255";
        trailSprite = glowSprite(rgb, [[0, 1], [0.2, 0.55], [0.5, 0.12], [1, 0]], 32);
      }
      const m = env.mouse;
      if (m.x > -1000) {
        let x = m.x, y = m.y;
        if (cssPar) {
          const cx = env.w / 2, cy = env.h / 2;
          x = cx + (x - cx - parTx) / PAR_SCALE;
          y = cy + (y - cy - parTy) / PAR_SCALE;
        }
        if (lastMouse) {
          const d = Math.hypot(x - lastMouse[0], y - lastMouse[1]);
          const n = Math.min(6, Math.floor(d / 7));
          for (let i = 0; i < n; i++) {
            const f = i / n;
            trail.push({ x: lastMouse[0] + (x - lastMouse[0]) * f + rnd(-3, 3), y: lastMouse[1] + (y - lastMouse[1]) * f + rnd(-3, 3), vx: rnd(-0.3, 0.3), vy: rnd(-0.1, 0.5), life: 0, max: rnd(25, 55), r: rnd(1.5, 4) });
          }
        }
        lastMouse = [x, y];
      } else lastMouse = null;
      if (trail.length > 260) trail.splice(0, trail.length - 260);
      ctx.globalCompositeOperation = "lighter";
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.life += dt;
        if (p.life > p.max) { trail.splice(i, 1); continue; }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const q = 1 - p.life / p.max;
        const r = p.r * (0.5 + q) * 2;
        ctx.globalAlpha = q * 0.8;
        ctx.drawImage(trailSprite, p.x - r, p.y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    function paint(dt, t) {
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      scene.draw(dt, t);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      if (def.dim) {
        ctx.fillStyle = `rgba(0,0,0,${def.dim})`;
        ctx.fillRect(0, 0, env.w, env.h);
      }
      if (trail) drawTrail(dt);
    }

    function updateParallax(rdt) {
      if (!opts.parallax || !env.mouse) return;
      const m = env.mouse;
      const tx = m.x < -1000 ? 0 : clamp((m.x / window.innerWidth - 0.5) * 2, -1, 1);
      const ty = m.y < -1000 ? 0 : clamp((m.y / window.innerHeight - 0.5) * 2, -1, 1);
      const f = Math.min(1, 0.035 * rdt);
      env.par.x += (tx - env.par.x) * f;
      env.par.y += (ty - env.par.y) * f;
      if (cssPar) {
        parTx = -env.par.x * window.innerWidth * 0.012;
        parTy = -env.par.y * window.innerHeight * 0.01;
        canvas.style.transform = `translate3d(${parTx.toFixed(1)}px, ${parTy.toFixed(1)}px, 0) scale(${PAR_SCALE})`;
      }
    }

    function resize() {
      const cssW = opts.size ? opts.size.w : window.innerWidth;
      const cssH = opts.size ? opts.size.h : window.innerHeight;
      ready = cssW > 1 && cssH > 1; // window can report 0x0 while Spotify starts hidden
      if (!ready) return;
      const dpr = Math.min(window.devicePixelRatio || 1, def.maxDpr || 1.5);
      const virt = opts.virtualWidth ? opts.virtualWidth / cssW : 1;
      env.w = cssW * virt;
      env.h = cssH * virt;
      env.S = clamp(Math.sqrt(env.w * env.h) / 1300, 0.5, 2);
      const res = def.resolution || 1;
      canvas.width = Math.max(1, Math.round(cssW * dpr * res));
      canvas.height = Math.max(1, Math.round(cssH * dpr * res));
      env.px = canvas.width / env.w;
      ctx.setTransform(env.px, 0, 0, env.px, 0, 0);
      scene.resize();
      // Scenes that build up over time (Matrix) are pre-run so they start full.
      if (opts.still || def.warm) {
        const n = def.warm || 1;
        for (let i = 0; i < n; i++) paint(4, vt + i * 0.07);
      }
    }

    function frame(now) {
      if (stopped) return;
      raf = requestAnimationFrame(frame);
      if (!canvas.isConnected) {
        if (seen || ++waited > 300) stop();
        return;
      }
      seen = true;
      if (!ready) {
        resize();
        if (!ready) return;
        if (opts.still) { cancelAnimationFrame(raf); return; } // the still frame was painted by resize()
      }
      if (now - last < 1000 / fps - 2) return;
      const rdt = last ? Math.min((now - last) / 16.667, 4) : 1;
      last = now;
      // Ease towards the target speed (slower while the music is paused).
      speed += (speedTarget - speed) * Math.min(1, 0.03 * rdt);
      vt += (rdt / 60) * speed;
      updateParallax(rdt);
      paint(rdt * speed, vt);
    }

    function stop() {
      stopped = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    }
    let resizeTimer = 0;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }
    function onVisibility() {
      if (opts.still || stopped) return;
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = 0; raf = requestAnimationFrame(frame); }
    }

    resize();
    if (!opts.size) window.addEventListener("resize", onResize);
    if (!opts.still) document.addEventListener("visibilitychange", onVisibility);
    if (!opts.still || !ready) raf = requestAnimationFrame(frame);
    return {
      stop,
      setSpeed(s) { speedTarget = s; },
      event(name) { if (!opts.still) scene.event?.(name, vt); },
    };
  }

  // =====================================================================
  //  Themes = scene + matching color scheme
  // =====================================================================
  const THEMES = [
    { name: "Sternennacht", scheme: "Sternennacht", bg: "stars", hint: "Milchstraße, funkelnde Sterne, Sternschnuppen" },
    { name: "Nordlicht", scheme: "Nordlicht", bg: "aurora", hint: "Polarlicht über einem Tannenwald" },
    { name: "Galaxie", scheme: "Galaxie", bg: "nebula", hint: "Sich langsam drehender Nebel" },
    { name: "Mondsee", scheme: "Mondsee", bg: "moonlake", hint: "Mondlicht glitzert auf einem stillen See" },
    { name: "Orbit", scheme: "Orbit", bg: "orbit", hint: "Gasriese mit Ringen, Monde, Kometen" },
    { name: "Laternen", scheme: "Laternen", bg: "lanterns", hint: "Himmelslaternen steigen über einem See auf" },
    { name: "Winternacht", scheme: "Winternacht", bg: "snow", hint: "Schneefall im Mondlicht" },
    { name: "Gewitter", scheme: "Gewitter", bg: "storm", hint: "Ziehende Wolken, Starkregen, verästelte Blitze" },
    { name: "Cyberpunk", scheme: "Cyberpunk", bg: "cyberpunk", hint: "Neonstadt im Regen, flackernde Schilder, fliegende Autos" },
    { name: "Regennacht", scheme: "Regennacht", bg: "rain", hint: "Regen vor einer Stadt bei Nacht, ferne Blitze" },
    { name: "Herbstwald", scheme: "Herbst", bg: "autumn", hint: "Goldenes Licht, fallende Ahornblätter, Windböen" },
    { name: "Glühwürmchen", scheme: "Waldnacht", bg: "fireflies", hint: "Nebliger Wald mit blinkenden Glühwürmchen" },
    { name: "Tiefsee", scheme: "Tiefsee", bg: "deepsea", hint: "Lichtstrahlen, Quallen, Luftblasen" },
    { name: "Synthwave", scheme: "Synthwave", bg: "synthwave", hint: "Retro-Sonne und Neon-Gitter" },
    { name: "Sakura", scheme: "Sakura", bg: "sakura", hint: "Kirschblüten in der Dämmerung" },
    { name: "Glut", scheme: "Ember", bg: "embers", hint: "Aufsteigende Funken" },
    { name: "Bokeh", scheme: "Bokeh", bg: "bokeh", hint: "Weiche, unscharfe Lichter" },
    { name: "Flüssig", scheme: "Fluid", bg: "fluid", hint: "Fließende Farbwolken" },
    { name: "Warp-Flug", scheme: "Warp", bg: "warp", hint: "Ruhiger Flug durch die Sterne" },
    { name: "Matrix", scheme: "Matrix", bg: "matrix", hint: "Fallende Zeichen" },
    { name: "Netzwerk", scheme: "Void", bg: "plexus", hint: "Punkte und Linien, folgen der Maus" },
    { name: "Heiligabend", scheme: "Weihnachtsdorf", bg: "village", group: "xmas", hint: "Verschneites Tal mit Dorf und Kirche, Tannen mit Lichtern, Mondlicht" },
    { name: "Tannenzweige", scheme: "Christbaum", bg: "xmastree", group: "xmas", hint: "Tannenzweige mit schwingenden Glaskugeln und warmen Lichtern" },
    { name: "Lichterkette", scheme: "Lichterkette", bg: "fairylights", group: "xmas", hint: "Lichterketten oben und an den Seiten, Lichtwellen" },
    { name: "Schlittenfahrt", scheme: "Schlittenfahrt", bg: "sleigh", group: "xmas", hint: "Großer Mond, Hütte im Schnee, ein Schlitten mit Goldspur" },
    { name: "Kerzenschein", scheme: "Advent", bg: "advent", group: "xmas", hint: "Adventskerzen: jeden Adventssonntag brennt eine mehr" },
    { name: "Feuerwerk", scheme: "Feuerwerk", bg: "fireworks", group: "xmas", hint: "Silvester: Raketen, Goldregen, Knisterfeuer" },
    { name: "Über der Stadt", scheme: "AnimeNacht", bg: "anime_rooftop", group: "anime", hint: "Ein Mädchen und ein Junge auf dem Dach über der nächtlichen Stadt, Sternschnuppen" },
    { name: "Bahnsteig", scheme: "AnimeAbend", bg: "anime_station", group: "anime", hint: "Zwei am Bahnsteig im Abendrot, große Wolken, Kirschblüten, ein Zug rauscht vorbei" },
    { name: "Regenfenster", scheme: "AnimeRegen", bg: "anime_rain", group: "anime", hint: "Ein Mädchen mit Kopfhörern am Schreibtisch, Regen am Fenster, Katze auf der Fensterbank" },
    { name: "Hanabi", scheme: "Hanabi", bg: "anime_hanabi", group: "anime", hint: "Zwei im Yukata auf dem Hügel, Feuerwerk über der Stadt" },
    { name: "Frühling", scheme: "Fruehling", bg: "spring", group: "seasons", season: (d) => d.getMonth() >= 2 && d.getMonth() <= 4, hint: "Dämmerung über einer Wiese, Blumen, Schmetterlinge" },
    { name: "Sommerstrand", scheme: "Strand", bg: "beach", group: "seasons", season: (d) => d.getMonth() >= 5 && d.getMonth() <= 7, hint: "Sonnenuntergang, Glitzern auf dem Meer, Palmen, Wellen" },
    { name: "Halloween", scheme: "Halloween", bg: "halloween", group: "seasons", season: (d) => d.getMonth() === 9, hint: "Oranger Mond, Fledermäuse, leuchtende Kürbisse, Nebel" },
    { name: "Herzen", scheme: "Valentin", bg: "hearts", group: "seasons", season: (d) => d.getMonth() === 1 && d.getDate() <= 15, hint: "Aufsteigende Herzen, rosa Lichter" },
  ];
  // Themes that fit today (used by the theme shuffle).
  const themeFitsToday = (th, d = new Date()) => (th.group === "xmas" ? isXmasSeason(d) : th.season ? th.season(d) : true);
  // Christmas and New Year themes come first from mid-November until 6 January.
  const isXmasSeason = (d = new Date()) => (d.getMonth() === 10 && d.getDate() >= 15) || d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);

  const STATIC_BACKGROUNDS = { gradient: "Verlauf", none: "Einfarbig", image: "Eigenes Bild" };
  const backgroundLabel = (kind) => STATIC_BACKGROUNDS[kind] ?? SCENES[kind]?.label;
  const optionOn = (key) => read(key, "on") !== "off";
  const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  // Still picture when chosen, or when Windows asks for less motion and nothing was chosen yet.
  const motionOff = () => read(STORE.motion, reducedMotion() ? "off" : "on") === "off";

  let sceneCtl = null;

  function applyBackground(kind) {
    const html = document.documentElement;
    if (!backgroundLabel(kind)) kind = DEFAULTS.background;
    html.classList.add(`aero-bg-${kind}`);

    if (kind === "image") {
      const url = read(STORE.imageUrl, "");
      if (isSafeImageUrl(url)) html.style.setProperty("--aero-bg-image", `url("${url.replace(/"/g, "%22")}")`);
    }
    if (SCENES[kind]) {
      html.classList.add("aero-scene");
      if (!SCENES[kind].transparent) html.classList.add("aero-scene-opaque");
      const start = () => {
        const canvas = document.createElement("canvas");
        canvas.id = "aero-scene";
        document.body.prepend(canvas);
        const mouse = { x: -1e4, y: -1e4 };
        window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
        document.addEventListener("mouseleave", () => { mouse.x = mouse.y = -1e4; });
        sceneCtl = mountScene(canvas, kind, {
          mouse, fps: 40, still: motionOff(),
          parallax: optionOn(STORE.parallax), trail: optionOn(STORE.trail),
        });
      };
      if (document.body) start();
      else document.addEventListener("DOMContentLoaded", start, { once: true });
    }
  }

  // Playback state. Spicetify.Player.isPlaying() throws on this Spotify version (Player.data stays empty),
  // so read Spotify's own player state and fall back to Spicetify's data.
  function playState() {
    try {
      const st = window.Spicetify?.Platform?.PlayerAPI?._state;
      if (st && typeof st.isPaused === "boolean") return { playing: !st.isPaused, uri: st.item?.uri || null };
    } catch { /* not ready yet */ }
    try {
      const d = window.Spicetify?.Player?.data;
      if (d && typeof d.isPaused === "boolean") return { playing: !d.isPaused, uri: d.item?.uri || d.track?.uri || null };
    } catch { /* not ready yet */ }
    return null;
  }

  // Accent color from the album cover: Spicetify.colorExtractor returns nothing on this Spotify version,
  // so the cover in the player bar is sampled on a tiny canvas (i.scdn.co allows this).
  let coverReq = 0;
  function applyCoverColors() {
    const src = document.querySelector(".Root__now-playing-bar .cover-art-image")?.src;
    if (!src || !/^https:/.test(src)) return;
    const req = ++coverReq;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (req !== coverReq) return;
      try {
        const c = document.createElement("canvas");
        c.width = c.height = 24;
        const g = c.getContext("2d");
        g.drawImage(img, 0, 0, 24, 24);
        const d = g.getImageData(0, 0, 24, 24).data;
        // score hue buckets by saturation and brightness, take the strongest one
        const buckets = Array.from({ length: 12 }, () => ({ score: 0, r: 0, g: 0, b: 0, n: 0 }));
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], gg = d[i + 1], b = d[i + 2];
          const max = Math.max(r, gg, b), min = Math.min(r, gg, b);
          const sat = max ? (max - min) / max : 0, val = max / 255;
          if (sat < 0.25 || val < 0.2) continue;
          let hue;
          if (max === r) hue = ((gg - b) / (max - min)) % 6; else if (max === gg) hue = (b - r) / (max - min) + 2; else hue = (r - gg) / (max - min) + 4;
          const B = buckets[Math.floor(((hue * 60 + 360) % 360) / 30)];
          const wgt = sat * sat * val;
          B.score += wgt; B.r += r * wgt; B.g += gg * wgt; B.b += b * wgt; B.n += wgt;
        }
        const best = buckets.reduce((a, b) => (b.score > a.score ? b : a));
        if (!best.n) return;
        let rgb = [best.r / best.n, best.g / best.n, best.b / best.n];
        // keep it bright enough to work as a button color on dark themes
        const lum = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
        if (lum < 120) { const f = (120 - lum) / (255 - lum); rgb = rgb.map((v) => v + (255 - v) * f); }
        const hex = (v) => Math.round(v).toString(16).padStart(2, "0");
        const lighter = rgb.map((v) => v + (255 - v) * 0.25);
        const st = document.documentElement.style;
        st.setProperty("--spice-button", "#" + rgb.map(hex).join(""));
        st.setProperty("--spice-rgb-button", rgb.map(Math.round).join(","));
        st.setProperty("--spice-button-active", "#" + lighter.map(hex).join(""));
        st.setProperty("--spice-notification", "#" + rgb.map(hex).join(""));
        st.setProperty("--spice-rgb-notification", rgb.map(Math.round).join(","));
        coverColor = rgb.map(Math.round).join(",");
      } catch { /* cover could not be read: keep the scheme colors */ }
    };
    img.src = src;
  }
  let coverColor = null;

  // Theme shuffle: picks a random theme that fits the season, at every start or once a day.
  function shuffleTheme() {
    const mode = read(STORE.shuffle, "off");
    if (mode === "off") return;
    const today = new Date().toDateString();
    if (mode === "day" && read(STORE.shuffleDay, "") === today) return;
    const current = read(STORE.background, "");
    const pool = THEMES.filter((th) => themeFitsToday(th) && th.bg !== current);
    if (!pool.length) return;
    const th = pick(pool);
    write(STORE.scheme, th.scheme);
    write(STORE.background, th.bg);
    write(STORE.shuffleDay, today);
  }

  // Marks <html> while music plays (CSS pulse), slows the scene while paused, triggers a scene event on each new song.
  function hookPlayer() {
    const react = optionOn(STORE.react);
    let lastUri;
    const poll = () => {
      const s = playState();
      if (!s) return;
      document.documentElement.classList.toggle("aero-playing", s.playing);
      if (react) sceneCtl?.setSpeed(s.playing ? 1 : 0.45);
      if (s.uri && s.uri !== lastUri) {
        if (lastUri !== undefined && react) sceneCtl?.event("song");
        lastUri = s.uri;
        // the cover in the player bar updates a moment after the song changes
        if (read(STORE.cover, "off") === "on") { setTimeout(applyCoverColors, 600); setTimeout(applyCoverColors, 2000); }
      }
    };
    setInterval(poll, 700);
    poll();
    // Instant reaction where Spicetify's events work; the poll above covers the rest.
    const listen = () => {
      const P = window.Spicetify?.Player;
      if (!P?.addEventListener) { setTimeout(listen, 1000); return; }
      try {
        P.addEventListener("onplaypause", () => setTimeout(poll, 50));
        P.addEventListener("songchange", () => setTimeout(poll, 50));
      } catch { /* events unavailable: polling only */ }
    };
    listen();
  }

  // =====================================================================
  //  Picker
  // =====================================================================
  function restartWith(changes) {
    for (const [key, value] of Object.entries(changes)) write(key, value);
    Spicetify.PopupModal.hide();
    Spicetify.showNotification?.("Theme wird angewendet – Spotify lädt neu …");
    setTimeout(() => location.reload(), 600);
  }

  function el(tag, props = {}, children = []) {
    const node = Object.assign(document.createElement(tag), props);
    for (const c of children) node.append(c);
    return node;
  }

  const PREVIEW = { w: 176, h: 99 };

  // "Eigene Bilder" section: upload from the PC (kept in IndexedDB) or add links, pick an effect.
  function buildPhotoSection() {
    let o = readPhoto();
    const save = () => write(STORE.photo, JSON.stringify(o));
    const wrap = el("div", { className: "aero-photo" });
    const grid = el("div", { className: "aero-photo-grid" });
    const status = el("div", { className: "aero-hint", textContent: "" });
    const badge = (meta) => {
      if (!meta) return el("span", { className: "aero-photo-badge is-raw", textContent: "Link (nicht optimiert)" });
      return el("span", { className: "aero-photo-badge" + (meta.tooSmall ? " is-small" : ""), textContent: meta.tooSmall ? `Klein (${meta.srcW}×${meta.srcH}) – nachgeschärft` : `✓ ${meta.w}×${meta.h}` });
    };
    const thumb = (src, onDelete, meta) => {
      const del = el("button", { className: "aero-photo-del", title: "Entfernen", textContent: "×" });
      const card = el("div", { className: "aero-photo-thumb" }, [el("img", { src, loading: "lazy" }), badge(meta), del]);
      del.addEventListener("click", async () => { await onDelete(); card.remove(); refreshCount(); });
      return card;
    };
    const refreshCount = () => {
      const n = grid.children.length;
      status.textContent = n ? `${n} Bild${n === 1 ? "" : "er"} – Wechsel und Effekt unten, dann „Als Hintergrund verwenden“.` : "Noch keine Bilder. Lade welche vom PC hoch oder füge einen Bildlink ein.";
    };
    photoDb.all().then((list) => {
      for (const rec of list || []) {
        const url = URL.createObjectURL(rec.blob);
        grid.append(thumb(url, async () => { await photoDb.del(rec.id); URL.revokeObjectURL(url); }, rec.meta || { w: 0, h: 0 }));
      }
      for (const u of o.urls) grid.append(thumb(u, async () => { o.urls = o.urls.filter((x) => x !== u); save(); }));
      refreshCount();
    }).catch(() => refreshCount());

    const file = el("input", { type: "file", accept: "image/*", multiple: true, hidden: true });
    file.addEventListener("change", async () => {
      const files = [...file.files].filter((f) => f.type.startsWith("image/"));
      file.value = "";
      for (let i = 0; i < files.length; i++) {
        status.textContent = `Bild ${i + 1} von ${files.length} wird für deinen Bildschirm vorbereitet …`;
        try { await addPrepared(files[i]); } catch { status.textContent = `„${files[i].name}“ konnte nicht gelesen werden.`; }
      }
      refreshCount();
    });
    async function addPrepared(blob) {
      const { blob: ready, meta } = await prepareImage(blob);
      const id = await photoDb.add({ blob: ready, orig: blob, meta });
      const url = URL.createObjectURL(ready);
      grid.append(thumb(url, async () => { await photoDb.del(id); URL.revokeObjectURL(url); }, meta));
    }
    const upload = el("button", { className: "aero-option aero-wide-btn", textContent: "Bilder vom PC hinzufügen" });
    upload.addEventListener("click", () => file.click());
    const link = el("input", { className: "aero-input", type: "url", placeholder: "https://… direkter Bildlink (.jpg / .png / .webp / .gif)" });
    const addLink = el("button", { className: "aero-option", textContent: "Link hinzufügen" });
    addLink.addEventListener("click", async () => {
      const u = link.value.trim();
      if (!isSafeImageUrl(u)) { status.textContent = "Bitte einen https-Bildlink einfügen."; return; }
      link.value = "";
      status.textContent = "Bild wird geladen und für deinen Bildschirm vorbereitet …";
      try {
        // download once and prepare it like an upload
        const res = await fetch(u, { mode: "cors" });
        const blob = await res.blob();
        if (!res.ok || !blob.type.startsWith("image/")) throw new Error("no image");
        await addPrepared(blob);
      } catch {
        // the site does not allow that: keep the link and show it as it is
        if (!o.urls.includes(u)) { o.urls.push(u); save(); grid.append(thumb(u, async () => { o.urls = o.urls.filter((x) => x !== u); save(); }, null)); }
      }
      refreshCount();
    });

    const chips = (key, options) => {
      const g = el("div", { className: "aero-grid aero-grid-tight" });
      for (const [value, label] of options) {
        const b = el("button", { className: "aero-option" + (String(o[key]) === String(value) ? " is-active" : "") }, [label]);
        b.addEventListener("click", () => { o[key] = value; save(); for (const x of g.children) x.classList.toggle("is-active", x === b); });
        g.append(b);
      }
      return g;
    };
    const toggles = el("div", { className: "aero-grid aero-grid-wide" });
    for (const [key, label] of [["kenburns", "Langsamer Kamera-Zoom"], ["shuffle", "Zufällige Reihenfolge"]]) {
      const b = el("button", { className: "aero-option aero-toggle" + (o[key] ? " is-active" : "") }, [el("span", { className: "aero-dot" }), label]);
      b.addEventListener("click", () => { o[key] = !o[key]; save(); b.classList.toggle("is-active", !!o[key]); });
      toggles.append(b);
    }
    const dimOut = el("span", { className: "aero-range-value", textContent: `${Math.round(o.dim * 100)} %` });
    const dim = el("input", { className: "aero-range", type: "range", min: 0, max: 0.85, step: 0.05, value: o.dim });
    dim.addEventListener("input", () => { o.dim = Number(dim.value); dimOut.textContent = `${Math.round(o.dim * 100)} %`; save(); });
    const use = el("button", { className: "aero-option aero-wide-btn aero-primary", textContent: read(STORE.background, "") === "photo" ? "Änderungen übernehmen" : "Als Hintergrund verwenden" });
    use.addEventListener("click", () => restartWith({ [STORE.background]: "photo" }));

    wrap.append(
      el("div", { className: "aero-hint", textContent: "Deine eigenen Bilder, zum Beispiel Anime-Wallpaper. Jedes Bild wird automatisch passend zu deinem Spotify-Fenster zugeschnitten und in voller Schärfe gespeichert – nur bei dir, nicht im Internet." }),
      grid, status,
      el("div", { className: "aero-photo-add" }, [upload, file]),
      el("div", { className: "aero-photo-link" }, [link, addLink]),
      el("h4", { textContent: "Effekt darüber" }),
      chips("effect", [["none", "Keiner"], ["sakura", "Kirschblüten"], ["rain", "Regen"], ["snow", "Schnee"], ["lights", "Lichter"], ["sparkle", "Funkeln"]]),
      el("h4", { textContent: "Bild wechseln" }),
      chips("change", [["song", "Bei jedem Song"], ["1", "Jede Minute"], ["5", "Alle 5 Minuten"], ["off", "Nie"]]),
      toggles,
      el("h4", { textContent: "Abdunkeln" }),
      el("div", { className: "aero-range-row" }, [dim, dimOut]),
      use,
    );
    return wrap;
  }

  function buildPicker() {
    const currentScheme = read(STORE.scheme, null);
    const currentBg = read(STORE.background, DEFAULTS.background);
    const still = motionOff();

    const themeGrid = el("div", { className: "aero-themes" });
    const xmasGrid = el("div", { className: "aero-themes" });
    const seasonGrid = el("div", { className: "aero-themes" });
    const animeGrid = el("div", { className: "aero-themes" });
    const previews = [];
    THEMES.forEach((th, i) => {
      const grid = th.group === "xmas" ? xmasGrid : th.group === "seasons" ? seasonGrid : th.group === "anime" ? animeGrid : themeGrid;
      const canvas = el("canvas", { className: "aero-preview" });
      const active = th.scheme === currentScheme && th.bg === currentBg;
      const card = el("button", { className: "aero-theme" + (active ? " is-active" : ""), title: th.hint }, [
        canvas,
        el("span", { className: "aero-theme-name", textContent: th.name }),
      ]);
      card.style.setProperty("--i", String(grid.childElementCount));
      card.addEventListener("click", () => restartWith({ [STORE.scheme]: th.scheme, [STORE.background]: th.bg }));
      grid.append(card);
      previews.push([canvas, th.bg]);
    });

    const schemeGrid = el("div", { className: "aero-grid" });
    for (const [name, s] of Object.entries(SCHEMES)) {
      const swatch = el("span", { className: "aero-swatch" });
      swatch.style.background = `linear-gradient(135deg, #${s.main} 0 50%, #${s.button} 50% 100%)`;
      const btn = el("button", { className: "aero-option" + (name === currentScheme ? " is-active" : "") }, [swatch, name]);
      btn.addEventListener("click", () => restartWith({ [STORE.scheme]: name }));
      schemeGrid.append(btn);
    }

    const urlInput = el("input", {
      className: "aero-input",
      type: "url",
      placeholder: "https://… direkter Link zu .jpg / .png / .gif",
      value: read(STORE.imageUrl, ""),
    });
    const hint = el("div", { className: "aero-hint", textContent: "Für „Eigenes Bild“: Link eintragen, dann auf „Eigenes Bild“ klicken." });

    const bgGrid = el("div", { className: "aero-grid" });
    const kinds = [...Object.keys(STATIC_BACKGROUNDS), ...Object.keys(SCENES)];
    for (const kind of kinds) {
      const btn = el("button", { className: "aero-option" + (kind === currentBg ? " is-active" : "") }, [backgroundLabel(kind)]);
      btn.addEventListener("click", () => {
        if (kind === "image" && !isSafeImageUrl(urlInput.value.trim())) {
          urlInput.focus();
          hint.textContent = "Erst einen https-Bildlink eintragen.";
          return;
        }
        const changes = { [STORE.background]: kind };
        if (kind === "image") changes[STORE.imageUrl] = urlInput.value.trim();
        restartWith(changes);
      });
      bgGrid.append(btn);
    }

    const extras = el("div", { className: "aero-grid" });
    const toggle = (label, isOn, onClick) => {
      const btn = el("button", { className: "aero-option aero-toggle" + (isOn ? " is-active" : "") }, [el("span", { className: "aero-dot" }), label]);
      btn.addEventListener("click", onClick);
      extras.append(btn);
    };
    toggle("Animiert", !still, () => restartWith({ [STORE.motion]: still ? "on" : "off" }));
    toggle("Tiefe mit der Maus", optionOn(STORE.parallax), () => restartWith({ [STORE.parallax]: optionOn(STORE.parallax) ? "off" : "on" }));
    toggle("Funken am Mauszeiger", optionOn(STORE.trail), () => restartWith({ [STORE.trail]: optionOn(STORE.trail) ? "off" : "on" }));
    toggle("Reagiert auf Musik", optionOn(STORE.react), () => restartWith({ [STORE.react]: optionOn(STORE.react) ? "off" : "on" }));
    const coverOn = read(STORE.cover, "off") === "on";
    toggle("Akzentfarbe vom Album-Cover", coverOn, () => restartWith({ [STORE.cover]: coverOn ? "off" : "on" }));
    const shuffleGrid = el("div", { className: "aero-grid" });
    const shuffleNow = read(STORE.shuffle, "off");
    for (const [value, label] of [["off", "Aus"], ["start", "Bei jedem Start"], ["day", "Jeden Tag"]]) {
      const btn = el("button", { className: "aero-option" + (shuffleNow === value ? " is-active" : "") }, [label]);
      btn.addEventListener("click", () => { write(STORE.shuffle, value); for (const b of shuffleGrid.children) b.classList.toggle("is-active", b === btn); });
      shuffleGrid.append(btn);
    }

    const xmasSection = [el("h3", { textContent: "Weihnachten & Silvester" }), xmasGrid];
    const mainSection = [el("h3", { textContent: "Themes" }), themeGrid];
    const root = el("div", { className: "aero-pane" }, [
      ...(isXmasSeason() ? [...xmasSection, ...mainSection] : [...mainSection, ...xmasSection]),
      el("h3", { textContent: "Anime" }),
      animeGrid,
      el("h3", { textContent: "Eigene Bilder" }),
      buildPhotoSection(),
      el("h3", { textContent: "Jahreszeiten" }),
      seasonGrid,
      el("h3", { textContent: "Extras" }),
      extras,
      el("div", { className: "aero-hint", textContent: "„Reagiert auf Musik“: bei Pause wird die Szene langsamer, bei jedem neuen Song passiert etwas (Sternschnuppen, Schlitten, Feuerwerk …)." }),
      el("h3", { textContent: "Theme-Mix" }),
      shuffleGrid,
      el("div", { className: "aero-hint", textContent: "Theme-Mix wählt zufällig ein Theme, das zur Jahreszeit passt – ab dem nächsten Start." }),
      el("details", { className: "aero-advanced" }, [
        el("summary", { textContent: "Eigene Kombination" }),
        el("h3", { textContent: "Farbschema" }),
        schemeGrid,
        el("h3", { textContent: "Hintergrund" }),
        bgGrid,
        urlInput,
        hint,
      ]),
    ]);
    return { root, previews, still };
  }

  // =====================================================================
  //  Lyrics: look of the lyrics preview card (right panel) and the big lyrics page.
  //  Spotify colors lyrics through --lyrics-color-* variables on the container; user.css
  //  overrides them with the --aero-ly-* values set here. Changes apply live, no reload.
  // =====================================================================
  const LYRICS_DEFAULTS = { color: "song", dim: 0.5, font: "spotify", size: 1, bold: false, upper: false, align: "left", glow: "none", card: "glass", motion: "none", page: true, bg: "theme", bgDim: 0.3, focus: false, gap: "normal", entry: "none" };
  const LY_MOTIONS = ["float", "pulse", "wave", "sway", "breathe", "drift"];
  const LY_ENTRIES = ["pop", "slide", "blur", "sweep", "type", "neon", "drop", "zoom"];
  const LY_GAP = { normal: "0em", airy: "0.25em", wide: "0.6em" };
  let lyricsNow = { ...LYRICS_DEFAULTS };
  const LY_COLORS = { white: "255,255,255", gold: "255,210,120", pink: "255,140,200", cyan: "120,225,255", mint: "130,255,190" };
  const LY_FONTS = {
    clean: '"Segoe UI Variable Display", "Segoe UI", sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    mono: '"Cascadia Code", Consolas, monospace',
    narrow: 'Bahnschrift, "Arial Narrow", sans-serif',
    hand: '"Segoe Print", "Comic Sans MS", cursive',
  };
  const LY_GLOW = { none: "0px", soft: "8px", strong: "18px" };

  function readLyrics() {
    try {
      const saved = JSON.parse(read(STORE.lyrics, "{}"));
      return { ...LYRICS_DEFAULTS, ...(saved && typeof saved === "object" ? saved : {}) };
    } catch {
      return { ...LYRICS_DEFAULTS };
    }
  }

  function applyLyrics(o) {
    const html = document.documentElement;
    const st = html.style;
    const flag = (c, on) => html.classList.toggle(c, !!on);
    flag("aero-ly", true);
    flag("aero-ly-color", o.color !== "song");
    flag("aero-ly-rainbow", o.color === "rainbow");
    flag("aero-ly-font", o.font !== "spotify" && LY_FONTS[o.font]);
    flag("aero-ly-bold", o.bold);
    flag("aero-ly-page", o.page);
    flag("aero-ly-focus", o.focus);
    lyricsNow = o;
    for (const c of ["glass", "clear", "dark", "song", "accent"]) flag(`aero-ly-card-${c}`, o.card === c);
    for (const m of LY_MOTIONS) flag(`aero-ly-motion-${m}`, o.motion === m);
    for (const e of LY_ENTRIES) flag(`aero-ly-entry-${e}`, o.entry === e);
    const rgb = o.color === "accent" ? "var(--spice-rgb-button)" : LY_COLORS[o.color] || "255,255,255";
    st.setProperty("--aero-ly-active", `rgb(${rgb})`);
    st.setProperty("--aero-ly-passed", `rgba(${rgb}, 0.78)`);
    st.setProperty("--aero-ly-inactive", `rgba(var(--spice-rgb-text), ${clamp(Number(o.dim) || 0.5, 0.15, 0.95)})`);
    st.setProperty("--aero-ly-font", LY_FONTS[o.font] || "inherit");
    st.setProperty("--aero-ly-scale", String(clamp(Number(o.size) || 1, 0.6, 1.8)));
    st.setProperty("--aero-ly-align", ["left", "center", "right"].includes(o.align) ? o.align : "left");
    st.setProperty("--aero-ly-case", o.upper ? "uppercase" : "none");
    st.setProperty("--aero-ly-glow", LY_GLOW[o.glow] || "0px");
    st.setProperty("--aero-ly-gap", LY_GAP[o.gap] || "0em");
    st.setProperty("--aero-ly-origin", o.align === "center" ? "center" : o.align === "right" ? "right center" : "left center");
    lyricsLoop();
  }

  // ---- Lyrics page and full screen: own background layer + "current line" marker ----
  let lyBg = null;
  const colorParser = document.createElement("canvas").getContext("2d");
  const normColor = (c) => { colorParser.fillStyle = "#010203"; colorParser.fillStyle = c; return colorParser.fillStyle; };

  function lyricsHost() {
    const full = document.querySelector('.Root__cinema-view [style*="--lyrics-color-active"]');
    if (full) return { el: full, full: true };
    const page = document.querySelector('.Root__main-view [style*="--lyrics-color-active"]');
    return page ? { el: page, full: false } : null;
  }

  // Spotify has no stable class for the sung line, only its color: the current line is the last
  // line that is not in the "upcoming" color before the upcoming lines start.
  function markCurrent(container, viewEl) {
    const upcoming = normColor(getComputedStyle(container).getPropertyValue("--lyrics-color-inactive").trim());
    let current = null, seen = false;
    for (const t of container.querySelectorAll(".lyrics-lyricsContent-text")) {
      if (!t.textContent.trim()) continue;
      const isUpcoming = normColor(getComputedStyle(t.parentElement).color) === upcoming;
      if (!isUpcoming) { current = t.parentElement; seen = true; } else if (seen) break;
    }
    for (const w of container.querySelectorAll(".aero-ly-current")) if (w !== current) w.classList.remove("aero-ly-current");
    if (current) current.classList.add("aero-ly-current");
    // When you scroll away from the sung line (Spotify shows "Sync"), nothing gets blurred.
    let visible = false;
    if (current) {
      // the container's own box does not wrap its lines in full screen, so test against the visible view
      const r = current.getBoundingClientRect(), box = (viewEl || container).getBoundingClientRect();
      visible = r.bottom > Math.max(0, box.top) && r.top < Math.min(window.innerHeight, box.bottom);
    }
    container.classList.toggle("aero-ly-has-current", visible);
  }

  function lyricsLoop() {
    const o = lyricsNow;
    const html = document.documentElement;
    const host = o.page ? lyricsHost() : null;
    const on = !!host && o.bg !== "song";
    html.classList.toggle("aero-ly-bg-on", on);
    html.classList.toggle("aero-ly-fullscreen", !!host?.full);
    if (!on) {
      if (lyBg) lyBg.hidden = true;
    } else {
      if (!lyBg) {
        lyBg = el("div", { id: "aero-ly-bg" }, [
          el("div", { className: "aero-ly-cover a" }), el("div", { className: "aero-ly-cover b" }),
          el("div", { className: "aero-ly-grad" }), el("div", { className: "aero-ly-shade" }),
        ]);
        const canvas = document.getElementById("aero-scene");
        if (canvas) canvas.after(lyBg); else document.body.prepend(lyBg);
      }
      lyBg.hidden = false;
      lyBg.dataset.kind = o.bg;
      const box = document.querySelector(host.full ? ".Root__cinema-view" : ".Root__main-view")?.getBoundingClientRect();
      if (box) Object.assign(lyBg.style, { left: box.left + "px", top: box.top + "px", width: box.width + "px", height: box.height + "px" });
      lyBg.classList.toggle("is-full", !!host.full);
      lyBg.style.setProperty("--aero-ly-shade", String(clamp(Number(o.bgDim) || 0, 0, 0.85)));
      const song = host.el.style.getPropertyValue("--lyrics-color-background").trim();
      if (song) lyBg.style.setProperty("--aero-ly-song", song);
      if (o.bg === "cover") {
        const img = document.querySelector(".Root__now-playing-bar .cover-art-image");
        const src = img?.currentSrc || img?.src || "";
        if (/^https:/.test(src) && src !== lyBg.dataset.src) {
          lyBg.dataset.src = src;
          // ask Spotify's image CDN for the 640px version of the same cover
          const big = src.replace(/ab67616d0000[0-9a-f]{4}/, "ab67616d0000b273");
          lyBg.style.setProperty("--aero-ly-cover", `url("${big.replace(/"/g, "%22")}")`);
        }
      }
    }
    if (o.focus || (o.entry && o.entry !== "none")) {
      if (host) markCurrent(host.el, document.querySelector(host.full ? ".Root__cinema-view" : ".Root__main-view"));
      const card = document.querySelector('[data-testid="lyrics-npv-section"]');
      if (card) markCurrent(card, card);
    }
  }
  setInterval(lyricsLoop, 250);

  function buildLyricsPane() {
    let o = readLyrics();
    const pane = el("div", { className: "aero-pane" });
    const save = () => { write(STORE.lyrics, JSON.stringify(o)); applyLyrics(o); };

    // Sample card that uses the same classes and variables as Spotify's lyrics card.
    const mock = el("div", { className: "aero-ly-mock aero-ly-has-current" });
    mock.setAttribute("style", "--lyrics-color-active: #ffffff; --lyrics-color-inactive: rgba(255,190,235,0.9); --lyrics-color-passed: #ffffff; --lyrics-color-background: rgb(94,0,75);");
    mock.append(el("div", { className: "aero-ly-mock-title", textContent: "Lyrics-Vorschau" }));
    [["passed", "Das war die Zeile davor"], ["active", "Diese Zeile wird gerade gesungen"], ["", "Hier kommt die nächste Zeile"], ["", "und noch eine danach"]].forEach(([state, text]) => {
      mock.append(el("div", { className: "aero-ly-line " + state + (state === "active" ? " aero-ly-current" : "") }, [el("div", { className: "lyrics-lyricsContent-text", textContent: text })]));
    });

    // The sample "sings" through its lines so the entry animation and focus are visible.
    let step = 1, wasShown = false, idle = 0;
    const cycle = setInterval(() => {
      if (!mock.isConnected) { if (wasShown || ++idle > 20) clearInterval(cycle); return; }
      wasShown = true;
      const lines = [...mock.querySelectorAll(".aero-ly-line")];
      step = (step + 1) % lines.length;
      lines.forEach((l, i) => {
        l.classList.toggle("passed", i < step);
        l.classList.toggle("active", i === step);
        l.classList.toggle("aero-ly-current", i === step);
      });
    }, 2600);
    const section = (title, ...children) => [el("h3", { textContent: title }), ...children];
    const chips = (key, options) => {
      const grid = el("div", { className: "aero-grid aero-grid-tight" });
      for (const [value, label, swatch] of options) {
        const kids = [];
        if (swatch) { const s = el("span", { className: "aero-swatch" }); s.style.background = swatch; kids.push(s); }
        kids.push(label);
        const btn = el("button", { className: "aero-option" + (o[key] === value ? " is-active" : "") }, kids);
        btn.addEventListener("click", () => {
          o[key] = value;
          for (const b of grid.children) b.classList.toggle("is-active", b === btn);
          save();
        });
        grid.append(btn);
      }
      return grid;
    };
    const slider = (key, min, max, step, fmt) => {
      const out = el("span", { className: "aero-range-value", textContent: fmt(o[key]) });
      const input = el("input", { className: "aero-range", type: "range", min, max, step, value: o[key] });
      input.addEventListener("input", () => { o[key] = Number(input.value); out.textContent = fmt(o[key]); save(); });
      return el("div", { className: "aero-range-row" }, [input, out]);
    };
    const toggles = (items) => {
      const grid = el("div", { className: "aero-grid aero-grid-wide" });
      for (const [key, label] of items) {
        const btn = el("button", { className: "aero-option aero-toggle" + (o[key] ? " is-active" : "") }, [el("span", { className: "aero-dot" }), label]);
        btn.addEventListener("click", () => { o[key] = !o[key]; btn.classList.toggle("is-active", !!o[key]); save(); });
        grid.append(btn);
      }
      return grid;
    };

    const reset = el("button", { className: "aero-option aero-reset", textContent: "Alles zurücksetzen" });
    reset.addEventListener("click", () => {
      o = { ...LYRICS_DEFAULTS };
      save();
      pane.replaceWith(buildLyricsPane());
    });

    pane.append(
      mock,
      el("div", { className: "aero-hint", textContent: "Änderungen wirken sofort, auch auf die echte Lyrics-Karte rechts." }),
      ...section("Farbe der aktuellen Zeile", chips("color", [
        ["song", "Songfarbe", "linear-gradient(135deg, #ffb8e8, #5e004b)"],
        ["accent", "Akzent", "var(--spice-button)"],
        ["white", "Weiß", "#ffffff"],
        ["gold", "Gold", "#ffd278"],
        ["pink", "Rosa", "#ff8cc8"],
        ["cyan", "Cyan", "#78e1ff"],
        ["mint", "Mint", "#82ffbe"],
        ["rainbow", "Regenbogen", "conic-gradient(red, orange, yellow, lime, cyan, blue, magenta, red)"],
      ])),
      ...section("Andere Zeilen (Helligkeit)", slider("dim", 0.15, 0.95, 0.05, (v) => `${Math.round(v * 100)} %`)),
      ...section("Schrift", chips("font", [["spotify", "Spotify"], ["clean", "Klar"], ["serif", "Serif"], ["mono", "Mono"], ["narrow", "Schmal"], ["hand", "Handschrift"]])),
      ...section("Größe", slider("size", 0.6, 1.8, 0.05, (v) => `${Math.round(v * 100)} %`)),
      toggles([["bold", "Fett"], ["upper", "GROSSBUCHSTABEN"]]),
      ...section("Ausrichtung", chips("align", [["left", "Links"], ["center", "Mitte"], ["right", "Rechts"]])),
      ...section("Leuchten", chips("glow", [["none", "Aus"], ["soft", "Leicht"], ["strong", "Stark"]])),
      ...section("Karte", chips("card", [["glass", "Glas"], ["clear", "Durchsichtig"], ["dark", "Dunkel"], ["song", "Songfarbe"], ["accent", "Akzent"]])),
      ...section("Auftritt der aktuellen Zeile", chips("entry", [
        ["none", "Aus"], ["pop", "Pop"], ["slide", "Reinrutschen"], ["blur", "Aus der Unschärfe"], ["sweep", "Karaoke"],
        ["type", "Schreibmaschine"], ["neon", "Neon-Flackern"], ["drop", "Fallen"], ["zoom", "Heranzoomen"],
      ])),
      ...section("Bewegung aller Zeilen", chips("motion", [
        ["none", "Aus"], ["float", "Schweben"], ["wave", "Welle"], ["sway", "Wiegen"], ["breathe", "Atmen"], ["drift", "Treiben"], ["pulse", "Pulsieren zur Musik"],
      ])),
      ...section("Zeilenabstand", chips("gap", [["normal", "Normal"], ["airy", "Luftig"], ["wide", "Weit"]])),
      toggles([["focus", "Fokus: aktuelle Zeile groß, andere unscharf"]]),
      ...section("Wo", toggles([["page", "Auch auf der großen Lyrics-Seite und im Vollbild"]])),
      ...section("Hintergrund (Lyrics-Seite und Vollbild)", chips("bg", [
        ["song", "Songfarbe", "linear-gradient(135deg, #ffb8e8, #5e004b)"],
        ["theme", "Theme", "linear-gradient(135deg, #0a1532, #7083ab)"],
        ["cover", "Cover (unscharf)", "conic-gradient(#ff5e9a, #ffb84d, #4dd0ff, #a06bff, #ff5e9a)"],
        ["gradient", "Farbverlauf", "linear-gradient(135deg, #5e004b, var(--spice-button))"],
        ["dark", "Dunkel", "#060609"],
      ])),
      ...section("Hintergrund abdunkeln", slider("bgDim", 0, 0.85, 0.05, (v) => `${Math.round(v * 100)} %`)),
      reset,
    );
    return pane;
  }

  function openPicker() {
    const themes = buildPicker();
    const tabBar = el("div", { className: "aero-tabs" });
    // Both panes stay in the page and are only hidden, so the live previews keep running.
    const panes = { themes: themes.root, lyrics: el("div", {}, [buildLyricsPane()]) };
    const body = el("div", { className: "aero-tab-body" }, [panes.themes, panes.lyrics]);
    const show = (name) => {
      for (const [key, pane] of Object.entries(panes)) pane.hidden = key !== name;
      for (const b of tabBar.children) b.classList.toggle("is-active", b.dataset.tab === name);
      write(STORE.tab, name);
    };
    for (const [name, label] of [["themes", "Themes"], ["lyrics", "Lyrics"]]) {
      const b = el("button", { className: "aero-tab", textContent: label });
      b.dataset.tab = name;
      b.addEventListener("click", () => show(name));
      tabBar.append(b);
    }
    const root = el("div", { className: "aero-picker aero-picker-tabs" }, [tabBar, body]);
    show(read(STORE.tab, "themes") === "lyrics" ? "lyrics" : "themes");
    Spicetify.PopupModal.display({ title: "Aero", content: root, isLarge: true });
    // Previews start once the Themes tab is in the page and stop when the modal closes.
    for (const [canvas, id] of themes.previews) {
      mountScene(canvas, id, { size: PREVIEW, virtualWidth: PREVIEW.w * 2, fps: 30, still: themes.still });
    }
  }

  const PALETTE_ICON =
    '<svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a7 7 0 0 0 0 14c.9 0 1.5-.6 1.5-1.4 0-.4-.1-.7-.4-1-.2-.3-.4-.6-.4-1 0-.8.6-1.4 1.4-1.4H12a3 3 0 0 0 3-3C15 3.9 11.9 1 8 1Zm-4 7.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm2-3a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm2 3a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/></svg>';

  function addTopbarButton() {
    if (!window.Spicetify?.Topbar?.Button || !Spicetify.PopupModal) {
      setTimeout(addTopbarButton, 300);
      return;
    }
    new Spicetify.Topbar.Button("Themes", PALETTE_ICON, openPicker);
  }

  // Test hook for the local preview page (not used inside Spotify).
  window.__aero = { SCENES, THEMES, SCHEMES, mountScene, adventCandlesLit, prepareImage, photoDb, targetSize, scene: () => sceneCtl, cover: () => { applyCoverColors(); return coverColor; }, lyrics: (o) => { const v = { ...readLyrics(), ...o }; write(STORE.lyrics, JSON.stringify(v)); applyLyrics(v); return v; } };

  shuffleTheme();
  // No stored choice yet: keep the scheme the installer set in color.ini.
  const storedScheme = read(STORE.scheme, null);
  if (storedScheme) applyScheme(storedScheme);
  applyBackground(read(STORE.background, DEFAULTS.background));
  applyLyrics(readLyrics());
  addTopbarButton();
  hookPlayer();
})();
