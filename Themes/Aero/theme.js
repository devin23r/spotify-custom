// Aero theme runtime: top-bar theme picker, color schemes and animated background scenes.
// Loaded by Spicetify with inject_theme_js=1.
(function Aero() {
  "use strict";

  const STORE = {
    scheme: "aero:scheme",
    background: "aero:background",
    imageUrl: "aero:imageUrl",
    motion: "aero:motion",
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
  function fillRidge(g, w, h, p, base, amp, fill, shape) {
    g.beginPath();
    g.moveTo(-2, h + 2);
    for (let i = 0; i < p.length; i++) {
      const u = i / (p.length - 1);
      g.lineTo(u * (w + 4) - 2, base - amp * p[i] * (shape ? shape(u) : 1));
    }
    g.lineTo(w + 2, h + 2);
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
          const { w, h, S } = env;
          ctx.drawImage(sky.c, 0, 0, w, h);
          drawStars(ctx, stars, t);

          if (t > nextMeteor) {
            nextMeteor = t + rnd(3.5, 9);
            const dir = Math.random() < 0.5 ? -1 : 1;
            const sp = rnd(9, 15) * Math.max(S, 0.6);
            const ang = rnd(0.35, 0.7);
            meteors.push({ x: rnd(w * 0.15, w * 0.85), y: rnd(0, h * 0.35), vx: Math.cos(ang) * sp * dir, vy: Math.sin(ang) * sp, life: 0, max: rnd(35, 60), len: rnd(110, 220) * Math.max(S, 0.6) });
          }
          ctx.globalCompositeOperation = "lighter";
          ctx.lineCap = "round";
          for (let i = meteors.length - 1; i >= 0; i--) {
            const m = meteors[i];
            m.life += dt;
            m.x += m.vx * dt;
            m.y += m.vy * dt;
            if (m.life > m.max) { meteors.splice(i, 1); continue; }
            const p = m.life / m.max;
            const a = Math.sin(p * Math.PI);
            const v = Math.hypot(m.vx, m.vy);
            const L = m.len * Math.min(1, m.life / 12);
            const tx = m.x - (m.vx / v) * L, ty = m.y - (m.vy / v) * L;
            const gr = ctx.createLinearGradient(m.x, m.y, tx, ty);
            gr.addColorStop(0, `rgba(255,255,255,${a})`);
            gr.addColorStop(0.3, `rgba(190,210,255,${a * 0.45})`);
            gr.addColorStop(1, "rgba(150,180,255,0)");
            ctx.strokeStyle = gr;
            ctx.lineWidth = 1.6 * Math.max(S, 0.7);
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(tx, ty);
            ctx.stroke();
            ctx.globalAlpha = a;
            const R = 7 * Math.max(S, 0.6);
            ctx.drawImage(STAR_GLOW, m.x - R, m.y - R, R * 2, R * 2);
            ctx.globalAlpha = 1;
          }
          ctx.globalCompositeOperation = "source-over";
          ctx.drawImage(land.c, 0, 0, w, h);
        },
      };
    },
  };

  // ---- Nordlicht: moving aurora curtains over a fir forest ----
  SCENES.aurora = {
    label: "Nordlicht",
    dim: 0.05,
    create(ctx, env) {
      let sky, land, low, stars, ribbons;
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
          for (const r of ribbons) {
            for (let x = -step; x < w + step; x += step) {
              const u = x / w;
              const y = r.y + Math.sin(u * r.f1 * TAU + t * r.s1 + r.p) * r.amp + Math.sin(u * r.f2 * TAU - t * r.s2) * r.amp * 0.45;
              const glow = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(u * r.f3 * TAU + t * r.s3 + r.p * 2), 2);
              const rays = 0.7 + 0.3 * Math.sin(x * 0.11 + t * 0.6 + r.p) * Math.sin(x * 0.037 - t * 0.4);
              const hh = r.len * (0.6 + 0.4 * Math.sin(u * r.f2 * 5 + t * r.s1 * 3));
              g.globalAlpha = clamp(glow * rays * r.a, 0, 1);
              g.drawImage(STRIPS[r.c], x, y - hh, step + 1, hh);
            }
          }
          g.globalAlpha = 1;
          ctx.globalCompositeOperation = "lighter";
          ctx.drawImage(low.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "source-over";
          ctx.drawImage(land.c, 0, 0, w, h);
        },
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
      let bg, layers, flashAt, nextFlash;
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
          const f = t - flashAt;
          if (f < 0.8) {
            const a = 0.11 * Math.exp(-f * 14) + (f > 0.17 ? 0.08 * Math.exp(-(f - 0.17) * 9) : 0);
            ctx.fillStyle = `rgba(200,215,255,${a})`;
            ctx.fillRect(0, 0, w, h);
          }
        },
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
      };
    },
  };

  // ---- Warp-Flug: calm flight through a star field ----
  SCENES.warp = {
    label: "Warp-Flug",
    dim: 0,
    create(ctx, env) {
      let stars, bg;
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
        draw(dt) {
          const { w, h, S } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
          const cx = w / 2, cy = h / 2, f = Math.max(w, h) * 0.5;
          const sp = 0.0022 * dt;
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
  //  Christmas scenes
  // =====================================================================
  const BULB_COLORS = ["255,70,70", "60,230,110", "255,200,70", "80,150,255", "255,120,200"];
  const BULB_GLOW = BULB_COLORS.map((c) => glowSprite(c, [[0, 1], [0.2, 0.6], [0.5, 0.2], [1, 0]]));
  const WARM_GLOW = glowSprite("255,180,90", [[0, 0.8], [0.3, 0.3], [1, 0]]);
  const GOLD_GLOW = glowSprite("255,205,100", [[0, 1], [0.12, 0.6], [0.4, 0.15], [1, 0]]);

  // ---- Weihnachtsdorf: snowy village, lit windows, chimney smoke, tree with lights ----
  SCENES.village = {
    label: "Weihnachtsdorf",
    dim: 0.05,
    create(ctx, env) {
      let bg, flakes, chimneys, puffs, lights, star;
      const SMOKE = glowSprite("190,200,220", [[0, 0.5], [0.5, 0.2], [1, 0]]);
      function house(g, x, base, bw, bh, k) {
        const roofH = bw * rnd(0.38, 0.55);
        const over = bw * 0.08;
        g.fillStyle = pick(["#1d1620", "#1a1a26", "#221820", "#1b1b22"]);
        g.fillRect(x, base - bh, bw, bh + 6 * k);
        g.fillStyle = "#110d15";
        g.beginPath();
        g.moveTo(x - over, base - bh);
        g.lineTo(x + bw / 2, base - bh - roofH);
        g.lineTo(x + bw + over, base - bh);
        g.closePath();
        g.fill();
        let chim = null;
        if (Math.random() < 0.75) {
          const cw = bw * 0.11;
          const cx = x + bw * rnd(0.6, 0.74);
          const top = base - bh - roofH * 0.9;
          g.fillStyle = "#16101a";
          g.fillRect(cx, top, cw, roofH * 0.7);
          g.fillStyle = "#dfe8f6";
          g.fillRect(cx - 1.5 * k, top - 2.5 * k, cw + 3 * k, 3.5 * k);
          chim = { x: cx + cw / 2, y: top - 3 * k, next: rnd(0, 20) };
        }
        // Snow on the roof edges.
        g.strokeStyle = "#e3ebf8";
        g.lineWidth = 5 * k;
        g.lineJoin = g.lineCap = "round";
        g.beginPath();
        g.moveTo(x - over, base - bh + 1);
        g.lineTo(x + bw / 2, base - bh - roofH);
        g.lineTo(x + bw + over, base - bh + 1);
        g.stroke();
        // Warm windows with a glow and a cross frame.
        const cols = Math.max(1, Math.floor(bw / (28 * k)));
        const rows = Math.max(1, Math.floor(bh / (32 * k)));
        const ww = 10 * k, wh = 12 * k;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (Math.random() > 0.72) continue;
            const wx = x + (c + 0.5) * (bw / cols) - ww / 2;
            const wy = base - bh + (r + 0.5) * (bh / rows) - wh / 2;
            g.globalCompositeOperation = "lighter";
            g.globalAlpha = 0.45;
            g.drawImage(WARM_GLOW, wx - ww * 2, wy - wh * 1.7, ww * 5, wh * 4.4);
            g.globalAlpha = 1;
            g.globalCompositeOperation = "source-over";
            g.fillStyle = pick(["#ffd27a", "#ffc45e", "#ffdf9e"]);
            g.fillRect(wx, wy, ww, wh);
            g.fillStyle = "rgba(60,30,10,0.65)";
            g.fillRect(wx + ww / 2 - 0.7 * k, wy, 1.4 * k, wh);
            g.fillRect(wx, wy + wh / 2 - 0.7 * k, ww, 1.4 * k);
          }
        }
        return chim;
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#050a18"], [0.55, "#0e1a35"], [1, "#1d2c4f"]]);
          g.fillRect(0, 0, w, h);
          for (const s of makeStars(env, Math.round((w * h) / 3500), h * 0.6)) {
            g.fillStyle = `rgba(225,232,255,${(s.b * 0.7).toFixed(2)})`;
            g.fillRect(s.x, s.y, s.r * 0.8, s.r * 0.8);
          }
          const mx = w * 0.14, my = h * 0.17, mr = Math.min(w, h) * 0.045;
          radial(g, mx, my, mr * 6, "200,220,255", 0.16);
          g.fillStyle = "#f2f5fc";
          g.beginPath();
          g.arc(mx, my, mr, 0, TAU);
          g.fill();
          const far = ridge(0.55);
          fillRidge(g, w, h, far, h * 0.76, h * 0.12, vgrad(g, h * 0.62, h * 0.8, [[0, "#2b3c60"], [1, "#172440"]]));
          g.fillStyle = "#0c1628";
          for (let x = -10; x < w + 10; x += rnd(8, 26) * k) fir(g, x, h * 0.76 - h * 0.12 * ridgeAt(far, x / w) + 3, h * rnd(0.03, 0.07));
          // Far village lights on the hill.
          for (let i = 0; i < (w * h) / 25000; i++) {
            const x = rnd(w);
            const y = h * 0.76 - h * 0.12 * ridgeAt(far, x / w) + rnd(4, 30) * k;
            g.fillStyle = `rgba(255,200,120,${rnd(0.3, 0.8).toFixed(2)})`;
            g.fillRect(x, y, 1.6 * k, 1.6 * k);
          }
          fillRidge(g, w, h, ridge(0.4), h * 0.86, h * 0.05, vgrad(g, h * 0.8, h, [[0, "#3c5079"], [1, "#1f2c48"]]));

          const base = h * 0.92;
          const tx = w * 0.5, th = h * 0.27;
          chimneys = [];
          let x = -30;
          while (x < w + 30) {
            const bw = rnd(60, 120) * k;
            if (x + bw > tx - 50 * k && x < tx + 50 * k) { x = tx + 55 * k; continue; }
            const c = house(g, x, base + rnd(-4, 4) * k, bw, rnd(40, 85) * k, k);
            if (c) chimneys.push(c);
            x += bw + rnd(14, 46) * k;
          }
          // Town tree in the middle.
          g.fillStyle = "#0a2617";
          fir(g, tx, base + 4 * k, th);
          g.fillStyle = vgrad(g, base, h, [[0, "#8396b8"], [0.1, "#4b5e84"], [1, "#1b2742"]]);
          g.beginPath();
          g.moveTo(-2, h + 2);
          for (let i = 0; i <= 64; i++) g.lineTo((i / 64) * (w + 4) - 2, base + Math.sin(i * 0.9) * 2.5 * k + Math.sin(i * 0.37) * 3 * k);
          g.lineTo(w + 2, h + 2);
          g.fill();

          lights = Array.from({ length: 46 }, (_, i) => {
            const v = 0.1 + 0.88 * (i / 46);
            return { x: tx + Math.sin(i * 2.4) * th * 0.19 * v, y: base - th + v * th * 0.88, c: i % 4, sp: rnd(1, 2.6), ph: rnd(TAU) };
          });
          star = { x: tx, y: base - th + 2 * k, r: 9 * k };
          puffs = [];
          flakes = makeSnow(env, 3800);
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ctx.drawImage(bg.c, 0, 0, w, h);
          for (const c of chimneys) {
            c.next -= dt;
            if (c.next <= 0) { c.next = rnd(14, 26); puffs.push({ x: c.x, y: c.y, life: 0, max: rnd(200, 300), vx: rnd(0.08, 0.22), ph: rnd(TAU) }); }
          }
          for (let i = puffs.length - 1; i >= 0; i--) {
            const p = puffs[i];
            p.life += dt;
            if (p.life > p.max) { puffs.splice(i, 1); continue; }
            p.y -= 0.22 * dt;
            p.x += (p.vx + Math.sin(t * 0.8 + p.ph) * 0.08) * dt;
            const q = p.life / p.max;
            const R = (5 + q * 26) * k;
            ctx.globalAlpha = 0.32 * Math.sin(Math.min(1, q * 4) * Math.PI / 2) * (1 - q);
            ctx.drawImage(SMOKE, p.x - R, p.y - R, R * 2, R * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "lighter";
          for (const L of lights) {
            const b = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * L.sp + L.ph), 2);
            const R = 8 * k;
            ctx.globalAlpha = b;
            ctx.drawImage(BULB_GLOW[L.c], L.x - R, L.y - R, R * 2, R * 2);
          }
          ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t * 1.3);
          ctx.drawImage(GOLD_GLOW, star.x - star.r * 4, star.y - star.r * 4, star.r * 8, star.r * 8);
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          starPath(ctx, star.x, star.y, star.r);
          ctx.fillStyle = "#ffd76a";
          ctx.fill();
          drawSnow(ctx, env, flakes, dt, t);
        },
      };
    },
  };

  // ---- Lichterkette: swaying strings of colored bulbs with changing light patterns ----
  SCENES.fairylights = {
    label: "Lichterkette",
    dim: 0.03,
    create(ctx, env) {
      let bg, strands, flakes;
      // 0: random twinkle, 1: chase, 2: colors breathe in turn
      const level = (mode, b, j, t) =>
        mode === 0 ? 0.55 + 0.45 * Math.sin(t * b.sp + b.ph)
        : mode === 1 ? 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(j * 0.8 - t * 4), 4)
        : 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 1.5 + (b.c * TAU) / BULB_COLORS.length));
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#09060a"], [1, "#150d12"]]);
          g.fillRect(0, 0, w, h);
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < (w * h) / 30000; i++) radial(g, rnd(w), rnd(h), rnd(20, 90) * k, pick(["255,170,80", "255,110,90", "255,210,140", "120,160,255"]), rnd(0.04, 0.12));
          g.globalCompositeOperation = "source-over";
          strands = [0, 1, 2, 3].map((i) => {
            const spacing = rnd(46, 60) * k;
            const n = Math.ceil((w + 40) / spacing) + 1;
            return {
              y0: h * (0.1 + i * 0.25 + rnd(-0.03, 0.03)),
              y1: h * (0.1 + i * 0.25 + rnd(-0.05, 0.05)),
              sag: h * rnd(0.05, 0.11),
              ph: rnd(TAU),
              bulbs: Array.from({ length: n }, (_, j) => ({ u: j / (n - 1), c: (j + i) % BULB_COLORS.length, sp: rnd(1, 3), ph: rnd(TAU) })),
            };
          });
          flakes = makeSnow(env, 14000);
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ctx.drawImage(bg.c, 0, 0, w, h);
          const m = t / 10;
          const cur = Math.floor(m) % 3, prev = (cur + 2) % 3;
          const f = clamp(((m - Math.floor(m)) * 10) / 1.5, 0, 1);
          for (const s of strands) {
            const sag = s.sag * (1 + 0.08 * Math.sin(t * 0.5 + s.ph));
            const at = (u) => [-20 + u * (w + 40), s.y0 + (s.y1 - s.y0) * u + sag * 4 * u * (1 - u)];
            ctx.strokeStyle = "#2c2119";
            ctx.lineWidth = 1.6 * k;
            ctx.beginPath();
            for (let i = 0; i <= 48; i++) { const [x, y] = at(i / 48); ctx.lineTo(x, y); }
            ctx.stroke();
            const levels = s.bulbs.map((b, j) => clamp(level(prev, b, j, t) * (1 - f) + level(cur, b, j, t) * f, 0, 1));
            ctx.globalCompositeOperation = "lighter";
            s.bulbs.forEach((b, j) => {
              const [x, y] = at(b.u);
              const R = 46 * k * (0.55 + 0.45 * levels[j]);
              ctx.globalAlpha = levels[j];
              ctx.drawImage(BULB_GLOW[b.c], x - R, y + 10 * k - R, R * 2, R * 2);
            });
            ctx.globalCompositeOperation = "source-over";
            s.bulbs.forEach((b, j) => {
              const [x, y] = at(b.u);
              ctx.globalAlpha = 1;
              ctx.fillStyle = "#1c1510";
              ctx.fillRect(x - 2.8 * k, y - 1 * k, 5.6 * k, 5.5 * k);
              ctx.globalAlpha = 0.3 + 0.7 * levels[j];
              ctx.fillStyle = `rgb(${BULB_COLORS[b.c]})`;
              ctx.beginPath();
              ctx.ellipse(x, y + 11 * k, 4.6 * k, 7 * k, 0, 0, TAU);
              ctx.fill();
              ctx.globalAlpha = 0.7 * levels[j];
              ctx.fillStyle = "#fff";
              ctx.beginPath();
              ctx.ellipse(x - 1.6 * k, y + 8.5 * k, 1 * k, 2.2 * k, 0, 0, TAU);
              ctx.fill();
            });
            ctx.globalAlpha = 1;
          }
          drawSnow(ctx, env, flakes, dt, t);
        },
      };
    },
  };

  // ---- Christbaum: decorated tree with twinkling lights, star, presents, floating gold dust ----
  SCENES.xmastree = {
    label: "Christbaum",
    dim: 0.05,
    create(ctx, env) {
      let bg, lights, dust, star;
      const WARM_LIGHT = glowSprite("255,215,140");
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          bg = env.layer();
          const g = bg.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#030a06"], [0.6, "#08180e"], [1, "#0c1f13"]]);
          g.fillRect(0, 0, w, h);
          radial(g, w * 0.08, h * 0.9, Math.max(w, h) * 0.45, "255,130,50", 0.12);
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < (w * h) / 45000; i++) radial(g, rnd(w), rnd(h * 0.8), rnd(25, 80) * k, pick(["255,180,90", "255,120,70", "255,215,150"]), rnd(0.03, 0.08));
          g.globalCompositeOperation = "source-over";
          g.fillStyle = vgrad(g, h * 0.9, h, [[0, "#1e130b"], [1, "#0b0704"]]);
          g.fillRect(0, h * 0.9, w, h * 0.1);

          const cx = w * 0.5, top = h * 0.1, base = h * 0.88, H = base - top, hw = H * 0.42;
          g.fillStyle = "#2a1a10";
          g.fillRect(cx - H * 0.035, base - H * 0.04, H * 0.07, H * 0.08);
          const tiers = 6;
          for (let i = tiers - 1; i >= 0; i--) {
            const yt = top + H * (i / tiers) * 0.86;
            const yb = top + H * ((i + 1) / tiers) * 0.86 + H * 0.06;
            const wt = i ? hw * (i / tiers) * 0.45 : 0;
            const wb = hw * (0.25 + (0.75 * (i + 1)) / tiers);
            const gr = g.createLinearGradient(cx - wb, 0, cx + wb, 0);
            gr.addColorStop(0, "#03130a");
            gr.addColorStop(0.45, "#0f3d22");
            gr.addColorStop(0.6, "#0c331c");
            gr.addColorStop(1, "#03120a");
            g.fillStyle = gr;
            g.beginPath();
            g.moveTo(cx - wt, yt);
            g.lineTo(cx + wt, yt);
            g.lineTo(cx + wb, yb);
            const n = 5 + i;
            for (let s = 0; s < n; s++) {
              const x0 = cx + wb - (s * 2 * wb) / n, x1 = cx + wb - ((s + 1) * 2 * wb) / n;
              g.quadraticCurveTo((x0 + x1) / 2, yb + H * 0.025, x1, yb);
            }
            g.closePath();
            g.fill();
          }
          const inTree = (rel) => hw * rel * 0.9;
          // Needle texture.
          for (const [col, n] of [["rgba(60,140,80,0.3)", 1600], ["rgba(0,18,8,0.45)", 1200]]) {
            g.strokeStyle = col;
            g.lineWidth = 1;
            g.beginPath();
            for (let i = 0; i < n; i++) {
              const rel = rnd(0.06, 1);
              const y = top + H * rel * 0.92;
              const x = cx + rnd(-1, 1) * inTree(rel);
              const dir = Math.sign(x - cx) || 1;
              g.moveTo(x, y);
              g.lineTo(x + dir * rnd(3, 8) * k, y + rnd(2, 6) * k);
            }
            g.stroke();
          }
          // Gold bead garlands.
          for (let gi = 0; gi < 4; gi++) {
            const r0 = 0.28 + gi * 0.17;
            const xl = cx - inTree(r0), xr = cx + inTree(r0 + 0.07);
            const yl = top + H * r0 * 0.92, yr = top + H * (r0 + 0.07) * 0.92;
            for (let i = 0; i <= 50; i++) {
              const u = i / 50;
              const x = xl + (xr - xl) * u, y = yl + (yr - yl) * u + Math.sin(u * Math.PI) * H * 0.035;
              g.fillStyle = i % 2 ? "#e9c46a" : "#fff1b8";
              g.beginPath();
              g.arc(x, y, 1.7 * k, 0, TAU);
              g.fill();
            }
          }
          // Baubles.
          const BAUBLES = [["#7a0f1d", "#ff6070"], ["#8a6a17", "#ffe08a"], ["#5c6677", "#f1f4fa"], ["#163a80", "#7fb0ff"]];
          for (let i = 0; i < 30; i++) {
            const rel = rnd(0.2, 0.95);
            const y = top + H * rel * 0.92;
            const x = cx + rnd(-0.85, 0.85) * inTree(rel);
            const r = rnd(5, 10) * k * (0.6 + rel * 0.5);
            const [dark, light] = pick(BAUBLES);
            const bgr = g.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
            bgr.addColorStop(0, light);
            bgr.addColorStop(1, dark);
            g.fillStyle = bgr;
            g.beginPath();
            g.arc(x, y, r, 0, TAU);
            g.fill();
            g.fillStyle = "#c9a227";
            g.fillRect(x - r * 0.25, y - r * 1.15, r * 0.5, r * 0.3);
            g.fillStyle = "rgba(255,255,255,0.75)";
            g.beginPath();
            g.arc(x - r * 0.35, y - r * 0.35, r * 0.18, 0, TAU);
            g.fill();
          }
          // Presents under the tree.
          const GIFTS = [["#a3162a", "#f4d06f"], ["#1d6b3a", "#ececec"], ["#c9a227", "#a3162a"], ["#2a4f9e", "#f4d06f"]];
          [-0.62, -0.28, 0.14, 0.48].forEach((o, i) => {
            const bw = rnd(55, 90) * k, bh = rnd(38, 62) * k;
            const x = cx + o * hw, y = h * 0.935 - bh;
            const [box, rib] = GIFTS[i];
            g.fillStyle = box;
            g.fillRect(x, y, bw, bh);
            g.fillStyle = "rgba(255,255,255,0.12)";
            g.fillRect(x, y, bw, bh * 0.18);
            g.fillStyle = "rgba(0,0,0,0.25)";
            g.fillRect(x + bw * 0.8, y, bw * 0.2, bh);
            g.fillStyle = rib;
            g.fillRect(x + bw * 0.45, y, bw * 0.1, bh);
            g.fillRect(x, y + bh * 0.4, bw, bh * 0.12);
            g.beginPath();
            g.ellipse(x + bw * 0.4, y - 4 * k, 7 * k, 4 * k, -0.4, 0, TAU);
            g.ellipse(x + bw * 0.6, y - 4 * k, 7 * k, 4 * k, 0.4, 0, TAU);
            g.fill();
          });

          lights = Array.from({ length: 80 }, (_, i) => {
            const rel = 0.08 + 0.9 * (i / 80);
            return { x: cx + Math.sin(i * 2.4) * inTree(rel) * 0.92, y: top + H * rel * 0.92, c: Math.random() < 0.7 ? -1 : (Math.random() * 4) | 0, sp: rnd(0.8, 2.4), ph: rnd(TAU) };
          });
          star = { x: cx, y: top - H * 0.01, r: H * 0.05 };
          dust = Array.from({ length: Math.round((w * h) / 30000) }, () => ({ x: rnd(w), y: rnd(h), vy: rnd(0.05, 0.2), r: rnd(2, 5) * k, ph: rnd(TAU), a: rnd(0.2, 0.6) }));
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ctx.drawImage(bg.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "lighter";
          for (const L of lights) {
            const b = 0.4 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(t * L.sp + L.ph), 2);
            const spr = L.c < 0 ? WARM_LIGHT : BULB_GLOW[L.c];
            const R = 10 * k;
            ctx.globalAlpha = b * 0.9;
            ctx.drawImage(spr, L.x - R, L.y - R, R * 2, R * 2);
            ctx.globalAlpha = Math.min(1, b * 1.2);
            ctx.drawImage(spr, L.x - R * 0.3, L.y - R * 0.3, R * 0.6, R * 0.6);
          }
          // Star: pulsing glow and slowly turning rays.
          ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t * 1.2);
          ctx.drawImage(GOLD_GLOW, star.x - star.r * 4, star.y - star.r * 4, star.r * 8, star.r * 8);
          ctx.save();
          ctx.translate(star.x, star.y);
          ctx.rotate(t * 0.15);
          ctx.strokeStyle = "rgba(255,220,140,0.3)";
          ctx.lineWidth = 1.2 * k;
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            const a = (i * TAU) / 8;
            ctx.moveTo(Math.cos(a) * star.r * 0.8, Math.sin(a) * star.r * 0.8);
            ctx.lineTo(Math.cos(a) * star.r * 3.2, Math.sin(a) * star.r * 3.2);
          }
          ctx.stroke();
          ctx.restore();
          for (const d of dust) {
            d.y -= d.vy * dt;
            d.x += Math.sin(t * 0.4 + d.ph) * 0.1 * dt;
            if (d.y < -10) { d.y = h + 10; d.x = rnd(w); }
            ctx.globalAlpha = d.a * (0.5 + 0.5 * Math.sin(t * 2 + d.ph));
            ctx.drawImage(GOLD_GLOW, d.x - d.r, d.y - d.r, d.r * 2, d.r * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          starPath(ctx, star.x, star.y, star.r);
          const sg = ctx.createRadialGradient(star.x, star.y - star.r * 0.3, 0, star.x, star.y, star.r);
          sg.addColorStop(0, "#fff6cc");
          sg.addColorStop(1, "#e8b13a");
          ctx.fillStyle = sg;
          ctx.fill();
        },
      };
    },
  };

  // ---- Schlittenfahrt: moonlit snowy hills; now and then a sleigh with reindeer flies past ----
  SCENES.sleigh = {
    label: "Schlittenfahrt",
    dim: 0.05,
    create(ctx, env) {
      let sky, land, stars, flakes, ride, nextRide, trail;
      const SPARK = glowSprite("255,220,140", [[0, 1], [0.2, 0.5], [1, 0]], 32);
      function deer(x, y, ph) {
        ctx.beginPath();
        ctx.ellipse(x, y, 0.42, 0.16, 0, 0, TAU);
        ctx.ellipse(x + 0.6, y - 0.37, 0.14, 0.07, 0.35, 0, TAU);
        ctx.fill();
        ctx.lineWidth = 0.12;
        ctx.beginPath();
        ctx.moveTo(x + 0.3, y - 0.04);
        ctx.lineTo(x + 0.5, y - 0.33);
        ctx.stroke();
        ctx.lineWidth = 0.035;
        ctx.beginPath();
        for (const dx of [0, -0.07]) {
          ctx.moveTo(x + 0.52 + dx, y - 0.42);
          ctx.lineTo(x + 0.44 + dx, y - 0.7);
          ctx.lineTo(x + 0.3 + dx, y - 0.8);
          ctx.moveTo(x + 0.47 + dx, y - 0.6);
          ctx.lineTo(x + 0.58 + dx, y - 0.72);
          ctx.moveTo(x + 0.44 + dx, y - 0.7);
          ctx.lineTo(x + 0.47 + dx, y - 0.86);
        }
        ctx.moveTo(x - 0.4, y - 0.05);
        ctx.lineTo(x - 0.5, y - 0.14);
        ctx.stroke();
        // Galloping legs: thigh + shin per leg.
        ctx.lineWidth = 0.055;
        ctx.beginPath();
        for (const [hx, off, bias] of [[0.26, 0, 0.35], [0.2, 0.5, 0.35], [-0.28, Math.PI, -0.25], [-0.34, Math.PI + 0.5, -0.25]]) {
          const a = Math.sin(ph + off) * 0.75 + bias;
          const kx = x + hx + Math.sin(a) * 0.2, ky = y + 0.08 + Math.cos(a) * 0.2;
          const b = a - 0.6 * Math.max(0, Math.sin(ph + off + 1));
          ctx.moveTo(x + hx, y + 0.08);
          ctx.lineTo(kx, ky);
          ctx.lineTo(kx + Math.sin(b) * 0.2, ky + Math.cos(b) * 0.2);
        }
        ctx.stroke();
      }
      function team(x, y, s, dir, t) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(dir * s, s);
        ctx.fillStyle = ctx.strokeStyle = "#01030a";
        ctx.lineCap = ctx.lineJoin = "round";
        // Sleigh body, runner and struts.
        ctx.beginPath();
        ctx.moveTo(-0.95, -0.38);
        ctx.lineTo(-0.85, 0.1);
        ctx.lineTo(0.25, 0.1);
        ctx.quadraticCurveTo(0.45, 0.05, 0.48, -0.28);
        ctx.lineTo(0.32, -0.22);
        ctx.lineTo(0.08, -0.06);
        ctx.lineTo(-0.72, -0.06);
        ctx.lineTo(-0.8, -0.38);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 0.05;
        ctx.beginPath();
        ctx.moveTo(-1.02, 0.28);
        ctx.lineTo(0.35, 0.28);
        ctx.quadraticCurveTo(0.62, 0.28, 0.56, 0.06);
        ctx.moveTo(-0.6, 0.1);
        ctx.lineTo(-0.6, 0.28);
        ctx.moveTo(0.05, 0.1);
        ctx.lineTo(0.05, 0.28);
        ctx.stroke();
        // Rider, hat, sack.
        ctx.beginPath();
        ctx.arc(-0.42, -0.24, 0.22, 0, TAU);
        ctx.arc(-0.36, -0.55, 0.12, 0, TAU);
        ctx.arc(-0.82, -0.42, 0.2, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-0.48, -0.62);
        ctx.lineTo(-0.24, -0.64);
        ctx.lineTo(-0.56, -0.86);
        ctx.closePath();
        ctx.arc(-0.58, -0.87, 0.05, 0, TAU);
        ctx.fill();
        // Reins and four reindeer.
        ctx.lineWidth = 0.02;
        ctx.beginPath();
        ctx.moveTo(-0.3, -0.32);
        ctx.lineTo(4.6, -0.1);
        ctx.stroke();
        for (let i = 0; i < 4; i++) deer(1.15 + i * 1.12, -0.04 + (i % 2) * 0.07, t * 9 + i * 0.9);
        ctx.restore();
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          sky = env.layer();
          let g = sky.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#030714"], [0.55, "#0a1630"], [1, "#18284a"]]);
          g.fillRect(0, 0, w, h);
          const mx = w * 0.62, my = h * 0.3, mr = Math.min(w, h) * 0.11;
          radial(g, mx, my, mr * 4, "200,220,255", 0.17);
          radial(g, mx, my, mr * 1.7, "225,235,255", 0.25);
          const mg = g.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, mr * 0.1, mx, my, mr);
          mg.addColorStop(0, "#fdfcf4");
          mg.addColorStop(1, "#d3d8e6");
          g.fillStyle = mg;
          g.beginPath();
          g.arc(mx, my, mr, 0, TAU);
          g.fill();
          for (let i = 0; i < 9; i++) {
            const a = rnd(TAU), d = rnd(0, mr * 0.7);
            g.fillStyle = "rgba(150,160,185,0.22)";
            g.beginPath();
            g.arc(mx + Math.cos(a) * d, my + Math.sin(a) * d, mr * rnd(0.06, 0.2), 0, TAU);
            g.fill();
          }
          land = env.layer();
          g = land.g;
          const far = ridge(0.55);
          fillRidge(g, w, h, far, h * 0.84, h * 0.12, vgrad(g, h * 0.7, h, [[0, "#3b5179"], [1, "#1a2744"]]));
          g.fillStyle = "#0b1426";
          for (let x = -10; x < w + 10; x += rnd(8, 30) * k) fir(g, x, h * 0.84 - h * 0.12 * ridgeAt(far, x / w) + 3, h * rnd(0.04, 0.09));
          const near = ridge(0.45);
          fillRidge(g, w, h, near, h * 0.96, h * 0.07, vgrad(g, h * 0.88, h, [[0, "#4a6190"], [1, "#1e2b48"]]));
          // Small cabin with a lit window on the near hill.
          const cx = w * 0.12, cy = h * 0.96 - h * 0.07 * ridgeAt(near, 0.12) + 4 * k, cw = 46 * k, ch = 30 * k;
          g.fillStyle = "#120e16";
          g.fillRect(cx, cy - ch, cw, ch);
          g.beginPath();
          g.moveTo(cx - 6 * k, cy - ch);
          g.lineTo(cx + cw / 2, cy - ch - 22 * k);
          g.lineTo(cx + cw + 6 * k, cy - ch);
          g.fill();
          g.strokeStyle = "#e3ebf8";
          g.lineWidth = 4 * k;
          g.lineCap = "round";
          g.beginPath();
          g.moveTo(cx - 6 * k, cy - ch);
          g.lineTo(cx + cw / 2, cy - ch - 22 * k);
          g.lineTo(cx + cw + 6 * k, cy - ch);
          g.stroke();
          g.globalCompositeOperation = "lighter";
          g.drawImage(WARM_GLOW, cx + cw * 0.3 - 30 * k, cy - ch * 0.55 - 30 * k, 60 * k, 60 * k);
          g.globalCompositeOperation = "source-over";
          g.fillStyle = "#ffcf75";
          g.fillRect(cx + cw * 0.22, cy - ch * 0.7, 10 * k, 10 * k);
          g.fillStyle = "#060c18";
          for (let x = -10; x < w + 10; x += rnd(90, 220) * k) if (Math.abs(x - cx - cw / 2) > 50 * k) fir(g, x, h * 0.96 - h * 0.07 * ridgeAt(near, x / w) + 4, h * rnd(0.09, 0.17));

          stars = makeStars(env, Math.round((w * h) / 1800), h * 0.8);
          flakes = makeSnow(env, 6000);
          ride = null;
          nextRide = 2;
          trail = [];
        },
        draw(dt, t) {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          ctx.drawImage(sky.c, 0, 0, w, h);
          drawStars(ctx, stars, t);
          if (!ride && t > nextRide) ride = { start: t, dir: Math.random() < 0.5 ? 1 : -1, dur: rnd(11, 15), y0: rnd(0.3, 0.42), arc: rnd(0.1, 0.18) };
          if (ride) {
            const u = (t - ride.start) / ride.dur;
            if (u > 1) { ride = null; nextRide = t + rnd(10, 22); }
            else {
              const xu = ride.dir > 0 ? u : 1 - u;
              const s = 30 * k;
              const x = w * (-0.3 + 1.6 * xu);
              const y = h * (ride.y0 - ride.arc * Math.sin(xu * Math.PI)) + Math.sin(t * 5) * 3 * k;
              trail.push({ x: x - ride.dir * s * 0.95, y: y + s * 0.2, life: 0 });
              team(x, y, s, ride.dir, t);
            }
          }
          ctx.globalCompositeOperation = "lighter";
          for (let i = trail.length - 1; i >= 0; i--) {
            const p = trail[i];
            p.life += dt;
            if (p.life > 90) { trail.splice(i, 1); continue; }
            p.y += 0.18 * dt;
            const q = 1 - p.life / 90;
            const R = (1.5 + 5 * q) * k;
            ctx.globalAlpha = q * (0.6 + 0.4 * Math.sin(p.life * 0.7 + i));
            ctx.drawImage(SPARK, p.x - R, p.y - R, R * 2, R * 2);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          ctx.drawImage(land.c, 0, 0, w, h);
          drawSnow(ctx, env, flakes, dt, t);
        },
      };
    },
  };

  // ---- Adventskerzen: Advent wreath; one more candle burns each Advent Sunday ----
  SCENES.advent = {
    label: "Adventskerzen",
    dim: 0.02,
    create(ctx, env) {
      let back, front, flames, motes;
      const FLAME_GLOW = glowSprite("255,150,60", [[0, 1], [0.15, 0.6], [0.45, 0.16], [1, 0]], 128);
      const FLAME_CORE = glowSprite("255,220,150", [[0, 1], [0.3, 0.45], [1, 0]], 64);
      function needles(g, cx, cy, rx, ry, k, half) {
        const cols = ["#0b2a16", "#12391f", "#1a4a29", "#0a2012", "#1f5530", "#28663a"];
        // Dark body of the wreath, then thousands of needles on top.
        g.strokeStyle = "#0b2413";
        g.lineWidth = ry * 0.95;
        g.beginPath();
        if (half === "back") g.ellipse(cx, cy - 6 * k, rx, ry, 0, Math.PI, TAU);
        else g.ellipse(cx, cy - 6 * k, rx, ry, 0, 0, Math.PI);
        g.stroke();
        g.lineWidth = 1.3 * k;
        g.lineCap = "round";
        for (let i = 0; i < 16000; i++) {
          const a = rnd(TAU);
          if ((Math.sin(a) < 0) !== (half === "back")) continue;
          const rr = 1 + gauss() * 0.15;
          const x = cx + Math.cos(a) * rx * rr, y = cy + Math.sin(a) * ry * rr - rnd(0, 10) * k;
          const d = rnd(TAU), l = rnd(3, 8) * k;
          g.strokeStyle = pick(cols);
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x + Math.cos(d) * l, y + Math.sin(d) * l * 0.6);
          g.stroke();
        }
        for (let i = 0; i < 40; i++) {
          const a = rnd(TAU);
          if ((Math.sin(a) < 0) !== (half === "back")) continue;
          const x = cx + Math.cos(a) * rx * rnd(0.92, 1.08), y = cy + Math.sin(a) * ry * rnd(0.85, 1.1) - rnd(2, 10) * k;
          const kind = Math.random();
          if (kind < 0.45) {
            for (let b = 0; b < 3; b++) {
              g.fillStyle = "#b3122a";
              g.beginPath();
              g.arc(x + rnd(-4, 4) * k, y + rnd(-3, 3) * k, 2.8 * k, 0, TAU);
              g.fill();
            }
          } else if (kind < 0.75) {
            const r = 5.5 * k;
            const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
            gr.addColorStop(0, "#fff1b0");
            gr.addColorStop(1, "#9a7414");
            g.fillStyle = gr;
            g.beginPath();
            g.arc(x, y, r, 0, TAU);
            g.fill();
          } else {
            g.fillStyle = "#3a2414";
            g.beginPath();
            g.ellipse(x, y, 7 * k, 4.5 * k, rnd(-0.5, 0.5), 0, TAU);
            g.fill();
          }
        }
      }
      function candle(g, x, base, cw, ch, lit) {
        const gr = g.createLinearGradient(x - cw / 2, 0, x + cw / 2, 0);
        gr.addColorStop(0, "#5e0b13");
        gr.addColorStop(0.35, "#c42634");
        gr.addColorStop(0.45, "#e2505b");
        gr.addColorStop(1, "#7a0f19");
        g.fillStyle = gr;
        g.fillRect(x - cw / 2, base - ch, cw, ch);
        g.fillStyle = lit ? "#e3606a" : "#cf3a47";
        g.beginPath();
        g.ellipse(x, base - ch, cw / 2, cw * 0.14, 0, 0, TAU);
        g.fill();
        if (lit) {
          g.fillStyle = "#d8404c";
          g.beginPath();
          g.ellipse(x - cw * 0.3, base - ch + cw * 0.25, cw * 0.07, cw * 0.28, 0, 0, TAU);
          g.fill();
        }
        g.strokeStyle = "#1a0d05";
        g.lineWidth = cw * 0.05;
        g.beginPath();
        g.moveTo(x, base - ch);
        g.lineTo(x + cw * 0.02, base - ch - cw * 0.18);
        g.stroke();
      }
      return {
        resize() {
          const { w, h, S } = env;
          const k = Math.max(S, 0.6);
          back = env.layer();
          let g = back.g;
          g.fillStyle = vgrad(g, 0, h, [[0, "#070403"], [0.7, "#120a06"], [1, "#1c1009"]]);
          g.fillRect(0, 0, w, h);
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < (w * h) / 40000; i++) radial(g, rnd(w), rnd(h * 0.7), rnd(20, 80) * k, pick(["255,170,80", "255,120,60", "255,210,140"]), rnd(0.03, 0.09));
          g.globalCompositeOperation = "source-over";
          g.fillStyle = vgrad(g, h * 0.78, h, [[0, "#22150c"], [1, "#0c0704"]]);
          g.fillRect(0, h * 0.78, w, h * 0.22);
          g.fillStyle = "rgba(255,190,120,0.08)";
          g.fillRect(0, h * 0.78, w, 1.5 * k);

          const cx = w * 0.5, cy = h * 0.8;
          const rx = Math.min(w * 0.22, h * 0.4), ry = rx * 0.24;
          const lit = adventCandlesLit();
          needles(g, cx, cy, rx, ry, k, "back");
          front = env.layer();
          // Candles in lighting order around the wreath; earlier candles have burned down more.
          const spots = [[0.75, false], [2.4, false], [-2.0, true], [-1.1, true]];
          flames = [];
          const draw = [];
          spots.forEach(([a, isBack], i) => {
            const sc = isBack ? 0.86 : 1;
            const x = cx + Math.cos(a) * rx * 0.92, base = cy + Math.sin(a) * ry * 0.92 - 6 * k;
            const cw = rx * 0.1 * sc;
            const isLit = i < lit;
            const ch = h * 0.16 * sc * (isLit ? 1 - 0.1 * (lit - 1 - i) : 1);
            draw.push({ g: isBack ? back.g : front.g, x, base, cw, ch, isLit, y: base });
            if (isLit) flames.push({ x: x + cw * 0.02, y: base - ch - cw * 0.12, cw, sc, ph: rnd(TAU) });
          });
          draw.filter((d) => d.g === back.g).sort((a, b) => a.y - b.y).forEach((d) => candle(d.g, d.x, d.base, d.cw, d.ch, d.isLit));
          g = front.g;
          needles(g, cx, cy, rx, ry, k, "front");
          draw.filter((d) => d.g === front.g).forEach((d) => candle(d.g, d.x, d.base, d.cw, d.ch, d.isLit));
          motes = Array.from({ length: 40 }, () => ({ x: rnd(w), y: rnd(h), vy: rnd(0.04, 0.15), r: rnd(1, 2.5) * k, ph: rnd(TAU) }));
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(back.c, 0, 0, w, h);
          ctx.drawImage(front.c, 0, 0, w, h);
          ctx.globalCompositeOperation = "lighter";
          for (const f of flames) {
            const flick = 0.85 + 0.1 * Math.sin(t * 9 + f.ph) + 0.05 * Math.sin(t * 23 + f.ph * 2);
            const R = h * 0.4 * f.sc;
            ctx.globalAlpha = 0.85 * flick;
            ctx.drawImage(FLAME_GLOW, f.x - R, f.y - R * 0.95, R * 2, R * 2);
            const r = f.cw * 2.4;
            ctx.globalAlpha = 0.8 * flick;
            ctx.drawImage(FLAME_CORE, f.x - r, f.y - f.cw * 1.2 - r, r * 2, r * 2);
          }
          for (const m of motes) {
            m.y -= m.vy * dt;
            m.x += Math.sin(t * 0.5 + m.ph) * 0.08 * dt;
            if (m.y < -5) { m.y = h + 5; m.x = rnd(w); }
            ctx.globalAlpha = 0.25 + 0.2 * Math.sin(t * 1.5 + m.ph);
            ctx.drawImage(GOLD_GLOW, m.x - m.r, m.y - m.r, m.r * 2, m.r * 2);
          }
          ctx.globalAlpha = 1;
          for (const f of flames) {
            const fh = f.cw * 2.6 * (1 + 0.07 * Math.sin(t * 11 + f.ph) + 0.05 * Math.sin(t * 17.3 + f.ph * 1.7));
            const fw = f.cw * 0.4;
            const sway = Math.sin(t * 2.1 + f.ph) * f.cw * 0.08 + Math.sin(t * 5.7 + f.ph) * f.cw * 0.04;
            const x = f.x, y = f.y;
            const tx = x + sway, ty = y - fh;
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.bezierCurveTo(x + fw * 1.1 + sway * 0.3, y - fh * 0.45, x + fw, y, x, y);
            ctx.bezierCurveTo(x - fw, y, x - fw * 1.1 + sway * 0.3, y - fh * 0.45, tx, ty);
            const gr = ctx.createRadialGradient(x, y - fh * 0.25, 0, x, y - fh * 0.3, fh * 0.75);
            gr.addColorStop(0, "rgba(255,255,235,1)");
            gr.addColorStop(0.3, "rgba(255,225,140,0.95)");
            gr.addColorStop(0.7, "rgba(255,150,50,0.75)");
            gr.addColorStop(1, "rgba(255,90,20,0)");
            ctx.fillStyle = gr;
            ctx.fill();
            ctx.fillStyle = "rgba(90,140,255,0.45)";
            ctx.beginPath();
            ctx.ellipse(x, y - fh * 0.08, fw * 0.45, fh * 0.08, 0, 0, TAU);
            ctx.fill();
          }
          ctx.globalCompositeOperation = "source-over";
        },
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
  // opts: { size: {w,h} fixed CSS size (else window size), virtualWidth, fps, still, mouse }
  function mountScene(canvas, id, opts = {}) {
    const def = SCENES[id];
    const ctx = def && canvas.getContext("2d");
    if (!ctx) return null;
    const env = {
      w: 0, h: 0, px: 1, S: 1, mouse: opts.mouse || null,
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
    const start = performance.now() - rnd(5000, 30000);
    let raf = 0, last = 0, seen = false, waited = 0, stopped = false, ready = false;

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
    }

    function resize() {
      const cssW = opts.size ? opts.size.w : window.innerWidth;
      const cssH = opts.size ? opts.size.h : window.innerHeight;
      ready = cssW > 1 && cssH > 1; // window can report 0x0 while Spotify starts hidden
      if (!ready) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
        for (let i = 0; i < n; i++) paint(4, 40 + i * 0.07);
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
      const dt = last ? Math.min((now - last) / 16.667, 4) : 1;
      last = now;
      paint(dt, (now - start) / 1000);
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
    return { stop };
  }

  // =====================================================================
  //  Themes = scene + matching color scheme
  // =====================================================================
  const THEMES = [
    { name: "Sternennacht", scheme: "Sternennacht", bg: "stars", hint: "Milchstraße, funkelnde Sterne, Sternschnuppen" },
    { name: "Nordlicht", scheme: "Nordlicht", bg: "aurora", hint: "Polarlicht über einem Tannenwald" },
    { name: "Galaxie", scheme: "Galaxie", bg: "nebula", hint: "Sich langsam drehender Nebel" },
    { name: "Winternacht", scheme: "Winternacht", bg: "snow", hint: "Schneefall im Mondlicht" },
    { name: "Regennacht", scheme: "Regennacht", bg: "rain", hint: "Regen vor einer Stadt bei Nacht, ferne Blitze" },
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
    { name: "Weihnachtsdorf", scheme: "Weihnachtsdorf", bg: "village", group: "xmas", hint: "Verschneites Dorf, warme Fenster, Rauch aus den Kaminen" },
    { name: "Christbaum", scheme: "Christbaum", bg: "xmastree", group: "xmas", hint: "Geschmückter Baum mit funkelnden Lichtern und Geschenken" },
    { name: "Lichterkette", scheme: "Lichterkette", bg: "fairylights", group: "xmas", hint: "Bunte Lichterketten mit wechselnden Mustern" },
    { name: "Schlittenfahrt", scheme: "Schlittenfahrt", bg: "sleigh", group: "xmas", hint: "Mondnacht, ab und zu fliegt ein Schlitten vorbei" },
    { name: "Adventskranz", scheme: "Advent", bg: "advent", group: "xmas", hint: "Jeden Adventssonntag brennt eine Kerze mehr" },
  ];
  // Christmas themes come first from mid-November until 6 January.
  const isXmasSeason = (d = new Date()) => (d.getMonth() === 10 && d.getDate() >= 15) || d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);

  const STATIC_BACKGROUNDS = { gradient: "Verlauf", none: "Einfarbig", image: "Eigenes Bild" };
  const backgroundLabel = (kind) => STATIC_BACKGROUNDS[kind] ?? SCENES[kind]?.label;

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
        mountScene(canvas, kind, { mouse, fps: 40, still: read(STORE.motion, "on") === "off" });
      };
      if (document.body) start();
      else document.addEventListener("DOMContentLoaded", start, { once: true });
    }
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

  function buildPicker() {
    const currentScheme = read(STORE.scheme, null);
    const currentBg = read(STORE.background, DEFAULTS.background);
    const motionOff = read(STORE.motion, "on") === "off";

    const themeGrid = el("div", { className: "aero-themes" });
    const xmasGrid = el("div", { className: "aero-themes" });
    const previews = [];
    for (const th of THEMES) {
      const grid = th.group === "xmas" ? xmasGrid : themeGrid;
      const canvas = el("canvas", { className: "aero-preview" });
      const active = th.scheme === currentScheme && th.bg === currentBg;
      const card = el("button", { className: "aero-theme" + (active ? " is-active" : ""), title: th.hint }, [
        canvas,
        el("span", { className: "aero-theme-name", textContent: th.name }),
      ]);
      card.addEventListener("click", () => restartWith({ [STORE.scheme]: th.scheme, [STORE.background]: th.bg }));
      grid.append(card);
      previews.push([canvas, th.bg]);
    }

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

    const motionGrid = el("div", { className: "aero-grid" });
    for (const [value, label] of [["on", "Animiert"], ["off", "Standbild (spart Leistung)"]]) {
      const active = (value === "off") === motionOff;
      const btn = el("button", { className: "aero-option" + (active ? " is-active" : "") }, [label]);
      btn.addEventListener("click", () => restartWith({ [STORE.motion]: value }));
      motionGrid.append(btn);
    }

    const root = el("div", { className: "aero-picker" }, [
      ...(isXmasSeason()
        ? [el("h3", { textContent: "Weihnachten" }), xmasGrid, el("h3", { textContent: "Themes" }), themeGrid]
        : [el("h3", { textContent: "Themes" }), themeGrid, el("h3", { textContent: "Weihnachten" }), xmasGrid]),
      el("details", { className: "aero-advanced" }, [
        el("summary", { textContent: "Eigene Kombination" }),
        el("h3", { textContent: "Farbschema" }),
        schemeGrid,
        el("h3", { textContent: "Hintergrund" }),
        bgGrid,
        urlInput,
        hint,
      ]),
      el("h3", { textContent: "Bewegung" }),
      motionGrid,
    ]);
    return { root, previews, motionOff };
  }

  function openPicker() {
    const { root, previews, motionOff } = buildPicker();
    Spicetify.PopupModal.display({ title: "Aero Themes", content: root, isLarge: true });
    // Previews start once the modal is in the page and stop when it closes.
    for (const [canvas, id] of previews) {
      mountScene(canvas, id, { size: PREVIEW, virtualWidth: PREVIEW.w * 2, fps: 30, still: motionOff });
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
  window.__aero = { SCENES, THEMES, SCHEMES, mountScene };

  // No stored choice yet: keep the scheme the installer set in color.ini.
  const storedScheme = read(STORE.scheme, null);
  if (storedScheme) applyScheme(storedScheme);
  applyBackground(read(STORE.background, DEFAULTS.background));
  addTopbarButton();
})();
