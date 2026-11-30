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
      const FLAKE = glowSprite("255,255,255", [[0, 1], [0.35, 0.8], [0.7, 0.2], [1, 0]], 32);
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

          flakes = Array.from({ length: Math.round((w * h) / 3500) }, () => {
            const d = Math.pow(Math.random(), 1.6);
            return { x: rnd(w), y: rnd(h), d, r: (0.8 + d * 2.6) * Math.max(S, 0.6), vy: 0.25 + d * 1.1, sw: rnd(0.2, 0.6) * (0.4 + d), sp: rnd(0.4, 1.2), ph: rnd(TAU), a: 0.35 + d * 0.6 };
          });
        },
        draw(dt, t) {
          const { w, h } = env;
          ctx.drawImage(bg.c, 0, 0, w, h);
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
  ];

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
    const previews = [];
    for (const th of THEMES) {
      const canvas = el("canvas", { className: "aero-preview" });
      const active = th.scheme === currentScheme && th.bg === currentBg;
      const card = el("button", { className: "aero-theme" + (active ? " is-active" : ""), title: th.hint }, [
        canvas,
        el("span", { className: "aero-theme-name", textContent: th.name }),
      ]);
      card.addEventListener("click", () => restartWith({ [STORE.scheme]: th.scheme, [STORE.background]: th.bg }));
      themeGrid.append(card);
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
      el("h3", { textContent: "Themes" }),
      themeGrid,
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
