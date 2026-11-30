// Aero theme runtime: top-bar theme picker, color schemes, backgrounds (gradient / plexus / image).
// Loaded by Spicetify with inject_theme_js=1.
(function Aero() {
  "use strict";

  const STORE = {
    scheme: "aero:scheme",
    background: "aero:background",
    imageUrl: "aero:imageUrl",
  };

  // Keep in sync with color.ini (color.ini is the fallback before this script runs).
  const SCHEMES = {
    Midnight: { text: "E8ECF4", subtext: "9AA3B5", main: "0D1117", sidebar: "0A0E14", player: "0A0E14", card: "161B26", shadow: "000000", "selected-row": "C9D1E0", button: "6C8CFF", "button-active": "8AA4FF", "button-disabled": "3A4254", "tab-active": "1C2333", notification: "6C8CFF", "notification-error": "FF5C7A", misc: "2A3142" },
    Ember:    { text: "F5EDE6", subtext: "B8A99C", main: "16110F", sidebar: "110D0B", player: "110D0B", card: "221A16", shadow: "000000", "selected-row": "E6D5C8", button: "FF7A3D", "button-active": "FF9661", "button-disabled": "4A3A32", "tab-active": "2E231E", notification: "FF7A3D", "notification-error": "FF4D4D", misc: "3A2D27" },
    Mint:     { text: "EAF6F1", subtext: "9BB8AD", main: "0E1614", sidebar: "0A1110", player: "0A1110", card: "15211E", shadow: "000000", "selected-row": "CDE7DC", button: "3DDC97", "button-active": "66E6AE", "button-disabled": "2F4740", "tab-active": "1B2B27", notification: "3DDC97", "notification-error": "FF6B6B", misc: "25362F" },
    Paper:    { text: "1D1F24", subtext: "5C6270", main: "F4F2EE", sidebar: "EAE7E1", player: "EAE7E1", card: "FFFFFF", shadow: "9A9A9A", "selected-row": "2B2F38", button: "3D5AFE", "button-active": "2F48D9", "button-disabled": "C4C6CC", "tab-active": "E0DDD6", notification: "3D5AFE", "notification-error": "D93636", misc: "D6D3CC" },
    Void:     { text: "EDEDED", subtext: "8A8A8A", main: "0A0A0A", sidebar: "0D0D0D", player: "0D0D0D", card: "161616", shadow: "000000", "selected-row": "D9D9D9", button: "F2F2F2", "button-active": "FFFFFF", "button-disabled": "3A3A3A", "tab-active": "1E1E1E", notification: "F2F2F2", "notification-error": "FF4D4D", misc: "2A2A2A" },
  };

  const BACKGROUNDS = {
    gradient: "Verlauf",
    plexus: "Netzwerk (animiert)",
    image: "Eigenes Bild",
    none: "Einfarbig",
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
      const u = new URL(url);
      return u.protocol === "https:";
    } catch {
      return false;
    }
  }

  // ---------------- Plexus background ----------------
  function startPlexus() {
    const canvas = document.createElement("canvas");
    canvas.id = "aero-plexus";
    document.body.prepend(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LINK_DIST = 150;
    const FRAME_MS = 1000 / 40;
    let points = [];
    let width = 0, height = 0, dpr = 1;
    const mouse = { x: -1e4, y: -1e4 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.max(40, Math.min(140, Math.round((width * height) / 14000)));
      while (points.length < target) points.push(spawn());
      points.length = target;
    }

    function spawn() {
      const speed = 0.08 + Math.random() * 0.22;
      const angle = Math.random() * Math.PI * 2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1 + Math.random() * 1.8,
      };
    }

    function color() {
      return getComputedStyle(document.documentElement).getPropertyValue("--spice-rgb-text").trim() || "235,235,235";
    }

    let rgb = color();
    let last = 0;
    let raf = 0;

    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (t - last < FRAME_MS) return;
      const dt = Math.min((t - last) / 16.67, 3);
      last = t;

      ctx.clearRect(0, 0, width, height);
      for (const p of points) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < -20) p.x = width + 20; else if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20; else if (p.y > height + 20) p.y = -20;
      }

      ctx.lineWidth = 1;
      const all = points.concat([{ x: mouse.x, y: mouse.y, r: 0 }]);
      for (let i = 0; i < all.length; i++) {
        const a = all[i];
        for (let j = i + 1; j < all.length; j++) {
          const b = all[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK_DIST * LINK_DIST) continue;
          const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.7;
          ctx.strokeStyle = `rgba(${rgb},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `rgb(${rgb})`;
      for (const p of points) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    document.addEventListener("mouseleave", () => { mouse.x = mouse.y = -1e4; });
    document.addEventListener("visibilitychange", () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = performance.now(); rgb = color(); raf = requestAnimationFrame(frame); }
    });

    resize();
    raf = requestAnimationFrame(frame);
  }

  function applyBackground(kind) {
    const html = document.documentElement;
    for (const k of Object.keys(BACKGROUNDS)) html.classList.remove(`aero-bg-${k}`);
    if (!BACKGROUNDS[kind]) kind = DEFAULTS.background;
    html.classList.add(`aero-bg-${kind}`);

    if (kind === "image") {
      const url = read(STORE.imageUrl, "");
      if (isSafeImageUrl(url)) html.style.setProperty("--aero-bg-image", `url("${url.replace(/"/g, "%22")}")`);
    }
    if (kind === "plexus") {
      if (document.body) startPlexus();
      else document.addEventListener("DOMContentLoaded", startPlexus, { once: true });
    }
  }

  // ---------------- Picker ----------------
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

  function buildPicker() {
    const currentScheme = read(STORE.scheme, DEFAULTS.scheme);
    const currentBg = read(STORE.background, DEFAULTS.background);

    const schemeGrid = el("div", { className: "aero-grid" });
    for (const [name, s] of Object.entries(SCHEMES)) {
      const swatch = el("span", { className: "aero-swatch" });
      swatch.style.background = `linear-gradient(135deg, #${s.main} 0 50%, #${s.button} 50% 100%)`;
      const btn = el("button", { className: "aero-option" + (name === currentScheme ? " is-active" : "") }, [swatch, name]);
      btn.addEventListener("click", () => restartWith({ [STORE.scheme]: name }));
      schemeGrid.append(btn);
    }

    const bgGrid = el("div", { className: "aero-grid" });
    for (const [kind, label] of Object.entries(BACKGROUNDS)) {
      const btn = el("button", { className: "aero-option" + (kind === currentBg ? " is-active" : "") }, [label]);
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

    const urlInput = el("input", {
      className: "aero-input",
      type: "url",
      placeholder: "https://… direkter Link zu .jpg / .png / .gif",
      value: read(STORE.imageUrl, ""),
    });
    const hint = el("div", { className: "aero-hint", textContent: "Für „Eigenes Bild“: Link eintragen, dann auf „Eigenes Bild“ klicken." });

    return el("div", { className: "aero-picker" }, [
      el("h3", { textContent: "Farbschema" }),
      schemeGrid,
      el("h3", { textContent: "Hintergrund" }),
      bgGrid,
      urlInput,
      hint,
    ]);
  }

  const PALETTE_ICON =
    '<svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a7 7 0 0 0 0 14c.9 0 1.5-.6 1.5-1.4 0-.4-.1-.7-.4-1-.2-.3-.4-.6-.4-1 0-.8.6-1.4 1.4-1.4H12a3 3 0 0 0 3-3C15 3.9 11.9 1 8 1Zm-4 7.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm2-3a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm2 3a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/></svg>';

  function addTopbarButton() {
    if (!window.Spicetify?.Topbar?.Button || !Spicetify.PopupModal) {
      setTimeout(addTopbarButton, 300);
      return;
    }
    new Spicetify.Topbar.Button("Themes", PALETTE_ICON, () => {
      Spicetify.PopupModal.display({ title: "Aero Themes", content: buildPicker() });
    });
  }

  // No stored choice yet: keep the scheme the installer set in color.ini.
  const storedScheme = read(STORE.scheme, null);
  if (storedScheme) applyScheme(storedScheme);
  applyBackground(read(STORE.background, DEFAULTS.background));
  addTopbarButton();
})();
