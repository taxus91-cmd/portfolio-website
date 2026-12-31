/* =========================================================================
   SHARED UI MODULE (index.html, built.html, app.html)
   Handles EN/DE/IT i18n engine, theme toggle, Command Search ('/' or Cmd+K),
   Contact Drawer, Toast notifications, clipboard copy, and HUD scroll-reveal.
   ========================================================================= */
(function () {
  let currentLang = "en";
  let searchIndexActive = 0;
  let revealCleanupFn = null;
  let telemetryCountersRan = false;
  let initialParticleLoadRan = false;

  /* =========================================================================
     ULTRA-DENSE PARTICLE-MERGE ENGINE (Direct ImageData Uint32Array Buffer)
     Renders 25,000–38,000 crisp 1px stardust grains per card at locked 60fps
     with a single putImageData() per frame. Zero wipe / zero idle CPU.
     ========================================================================= */
  const ParticleEngine = (function () {
    let canvas = null;
    let ctx = null;
    let imgData = null;
    let buf32 = null;
    let cw = 0;
    let ch = 0;
    let waves = [];
    let rafId = 0;
    const activeElMap = new WeakMap();

    function ensureCanvas() {
      if (canvas && ctx && imgData) return true;
      if (typeof document === "undefined") return false;
      canvas = document.createElement("canvas");
      canvas.id = "particle-reveal-canvas";
      canvas.className = "particle-reveal-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
      ctx = canvas.getContext("2d");
      resize();
      window.addEventListener("resize", resize, { passive: true });
      return Boolean(ctx && imgData);
    }

    function resize() {
      if (!canvas || !ctx) return;
      cw = Math.max(1, window.innerWidth);
      ch = Math.max(1, window.innerHeight);
      canvas.width = cw;
      canvas.height = ch;
      canvas.style.width = `${cw}px`;
      canvas.style.height = `${ch}px`;
      imgData = ctx.createImageData(cw, ch);
      buf32 = new Uint32Array(imgData.data.buffer);
    }

    /* Pure white stardust in dark mode; deep charcoal in light mode */
    function getPaletteRGB() {
      const isDark = (document.documentElement.getAttribute("data-theme") || "dark") === "dark";
      return isDark
        ? [[255, 255, 255]]
        : [
            [42, 42, 46],
            [72, 72, 78]
          ];
    }

    function cancelFor(el) {
      const existing = activeElMap.get(el);
      if (existing) {
        existing.cancelled = true;
        activeElMap.delete(el);
      }
      if (el) {
        el.style.opacity = "";
        el.style.transform = "";
        el.style.transition = "";
      }
    }

    function spawn(el, mode, dir, isInitial) {
      if (!el) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 24 || rect.height < 24) return;
      if (!ensureCanvas()) return;

      cancelFor(el);

      const isMobile = window.innerWidth < 700;
      const paletteRGB = getPaletteRGB();
      const now = performance.now();
      /* Slowed down another ~10% */
      const duration = mode === "dissolve" ? 515 : isInitial ? 1090 : 920;

      /* Another 10x particle density via direct Uint32Array pixel buffer */
      const areaRatio = Math.min(1.4, Math.max(0.55, (rect.width * rect.height) / 95000));
      const baseCount =
        mode === "dissolve"
          ? isMobile ? 2800 : 12000
          : isInitial
          ? isMobile ? 8500 : 34000
          : isMobile ? 6500 : 26000;
      const count = Math.round(baseCount * areaRatio);
      const yBias = dir === "up" ? -26 : 26;

      const uArr = new Float32Array(count);
      const vArr = new Float32Array(count);
      const oxArr = new Float32Array(count);
      const oyArr = new Float32Array(count);
      const swirlArr = new Float32Array(count);
      const delayArr = new Float32Array(count);
      const colorIdxArr = new Uint8Array(count);

      const numColors = paletteRGB.length;
      const baseDist = mode === "dissolve" ? 28 : isInitial ? 56 : 44;
      const extraDist = isInitial ? 68 : 48;

      for (let i = 0; i < count; i++) {
        let u, v;
        if (Math.random() < 0.46) {
          /* Crisp perimeter outline + dense interior stardust cloud */
          const side = (Math.random() * 4) | 0;
          const jitter = (Math.random() - 0.5) * 0.05;
          if (side === 0) { u = Math.random(); v = jitter < 0 ? 0 : jitter > 1 ? 1 : jitter; }
          else if (side === 1) { u = 1 + jitter; u = u < 0 ? 0 : u > 1 ? 1 : u; v = Math.random(); }
          else if (side === 2) { u = Math.random(); v = 1 + jitter; v = v < 0 ? 0 : v > 1 ? 1 : v; }
          else { u = jitter < 0 ? 0 : jitter > 1 ? 1 : jitter; v = Math.random(); }
        } else {
          u = Math.random();
          v = Math.random();
        }

        const angle = Math.random() * 6.2831853;
        const dist = baseDist + Math.random() * extraDist;

        uArr[i] = u;
        vArr[i] = v;
        oxArr[i] = Math.cos(angle) * dist;
        oyArr[i] = Math.sin(angle) * dist + (mode === "coalesce" ? yBias : -yBias);
        swirlArr[i] = (Math.random() - 0.5) * 1.15;
        delayArr[i] = Math.random() * 0.16;
        colorIdxArr[i] = (Math.random() * numColors) | 0;
      }

      if (mode === "coalesce") {
        el.style.transition = "none";
        el.style.opacity = "0";
        el.style.transform = "scale(0.988)";
      }

      const wave = {
        el,
        mode,
        start: now,
        duration,
        count,
        uArr,
        vArr,
        oxArr,
        oyArr,
        swirlArr,
        delayArr,
        colorIdxArr,
        paletteRGB,
        cancelled: false
      };

      activeElMap.set(el, wave);
      waves.push(wave);

      /* Bound concurrent waves to 4 so even 100k+ total pixels stay locked at 60fps */
      if (waves.length > 4) {
        const dropped = waves.shift();
        if (dropped && dropped.el) {
          dropped.cancelled = true;
          dropped.el.style.opacity = "";
          dropped.el.style.transform = "";
          dropped.el.style.transition = "";
        }
      }

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      if (!ctx || !canvas || !buf32 || !imgData) {
        rafId = 0;
        return;
      }

      buf32.fill(0);
      const wMax = cw;
      const hMax = ch;
      const alive = [];

      for (let wIdx = 0; wIdx < waves.length; wIdx++) {
        const w = waves[wIdx];
        if (w.cancelled) continue;

        const rawT = (now - w.start) / w.duration;
        if (rawT >= 1) {
          if (w.el) {
            w.el.style.opacity = "";
            w.el.style.transform = "";
            w.el.style.transition = "";
            activeElMap.delete(w.el);
          }
          continue;
        }

        const rect = w.el.getBoundingClientRect();
        const rLeft = rect.left;
        const rTop = rect.top;
        const rW = rect.width;
        const rH = rect.height;

        if (w.mode === "coalesce" && rawT >= 0.4) {
          const matT = Math.min(1, (rawT - 0.4) / 0.42);
          const matEase = 1 - Math.pow(1 - matT, 2.4);
          w.el.style.opacity = matEase.toFixed(3);
          const sc = 0.988 + 0.012 * matEase;
          w.el.style.transform = `scale(${sc.toFixed(4)})`;
        }

        const waveAlpha =
          w.mode === "coalesce"
            ? rawT < 0.18
              ? (rawT / 0.18) * 0.92
              : rawT < 0.56
              ? 0.92
              : (1 - (rawT - 0.56) / 0.44) * 0.92
            : (1 - rawT) * 0.85;

        const aByte = Math.max(0, Math.min(255, (waveAlpha * 255) | 0));
        if (aByte > 4) {
          /* Pre-pack 5 ABGR Uint32 colors once per wave */
          const packed = new Uint32Array(w.paletteRGB.length);
          for (let c = 0; c < w.paletteRGB.length; c++) {
            const rgb = w.paletteRGB[c];
            packed[c] = (aByte << 24) | (rgb[2] << 16) | (rgb[1] << 8) | rgb[0];
          }

          const n = w.count;
          const uArr = w.uArr;
          const vArr = w.vArr;
          const oxArr = w.oxArr;
          const oyArr = w.oyArr;
          const swirlArr = w.swirlArr;
          const delayArr = w.delayArr;
          const colorIdxArr = w.colorIdxArr;

          if (w.mode === "coalesce") {
            for (let i = 0; i < n; i++) {
              const d = delayArr[i];
              const localT = (rawT - d) / (1 - d);
              if (localT <= 0) continue;
              const moveT = localT >= 0.72 ? 1 : localT / 0.72;
              const inv = 1 - moveT;
              const remain = inv * inv * Math.sqrt(inv);

              const rot = swirlArr[i] * remain;
              /* Fast small-angle approx when nearly settled, exact trig otherwise */
              const cosR = 1 - 0.5 * rot * rot;
              const sinR = rot;
              const ox = oxArr[i];
              const oy = oyArr[i];
              const px = (rLeft + uArr[i] * rW + (ox * cosR - oy * sinR) * remain) | 0;
              const py = (rTop + vArr[i] * rH + (ox * sinR + oy * cosR) * remain) | 0;
              if (px >= 0 && px < wMax && py >= 0 && py < hMax) {
                buf32[py * wMax + px] = packed[colorIdxArr[i]];
              }
            }
          } else {
            for (let i = 0; i < n; i++) {
              const d = delayArr[i];
              const localT = (rawT - d) / (1 - d);
              if (localT <= 0) continue;
              const clamped = localT > 1 ? 1 : localT;
              const spread = clamped * 1.15;
              const px = (rLeft + uArr[i] * rW + oxArr[i] * spread) | 0;
              const py = (rTop + vArr[i] * rH + oyArr[i] * spread) | 0;
              if (px >= 0 && px < wMax && py >= 0 && py < hMax) {
                buf32[py * wMax + px] = packed[colorIdxArr[i]];
              }
            }
          }
        }

        alive.push(w);
      }

      ctx.putImageData(imgData, 0, 0);
      waves = alive;

      if (waves.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, cw, ch);
        rafId = 0;
      }
    }

    return { spawn, cancelFor };
  })();

  function getLang() {
    return currentLang;
  }

  function t(key, fallback) {
    const dict = window.I18N_DICT || {};
    const active = dict[currentLang] || {};
    const en = dict.en || {};
    if (key in active) return active[key];
    if (key in en) return en[key];
    return fallback !== undefined ? fallback : key;
  }

  function localizeProject(project, lang) {
    if (!project) return project;
    const targetLang = lang || currentLang;
    const loc = project.i18n && project.i18n[targetLang];
    if (!loc) return project;
    return {
      ...project,
      ...loc,
      businessCase: loc.businessCase ? { ...project.businessCase, ...loc.businessCase } : project.businessCase,
      telemetry: loc.telemetry || project.telemetry,
      howItWorks: loc.howItWorks || project.howItWorks,
      modules: loc.modules || project.modules
    };
  }

  function localizeCaseStudy(cs, lang) {
    if (!cs) return cs;
    const targetLang = lang || currentLang;
    const loc = cs.i18n && cs.i18n[targetLang];
    if (!loc) return cs;
    return {
      ...cs,
      ...loc,
      telemetry: loc.telemetry || cs.telemetry,
      sections: loc.sections || cs.sections
    };
  }

  function showToast(msg, variant = "default") {
    const el = document.getElementById("toast");
    if (!el) return;
    el.classList.remove("is-loading", "is-success", "is-error");
    clearTimeout(showToast._t);

    let iconHtml = "";
    if (variant === "loading") {
      el.classList.add("is-loading");
      iconHtml = `<span class="toast-icon" aria-hidden="true"><span class="toast-spinner"></span></span>`;
    } else if (variant === "success") {
      el.classList.add("is-success");
      iconHtml = `<span class="toast-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>`;
    } else if (variant === "error") {
      el.classList.add("is-error");
      iconHtml = `<span class="toast-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg></span>`;
    }

    el.innerHTML = `${iconHtml}<span>${escapeHtml(msg)}</span>`;
    el.classList.add("is-visible");

    if (variant !== "loading") {
      const duration = variant === "error" ? 3200 : variant === "success" ? 2600 : 2100;
      showToast._t = setTimeout(() => {
        el.classList.remove("is-visible");
      }, duration);
    }
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    } else {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (e) {}
    }
    showToast(`${t("toast.copied", "Copied")}: ${text}`);
  }

  function applyLanguage(lang, emitEvent = true) {
    const normalized = lang === "de" || lang === "it" ? lang : "en";
    currentLang = normalized;
    document.documentElement.lang = normalized;
    try {
      localStorage.setItem("ft_lang", normalized);
    } catch (e) {}

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val !== key) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key);
      if (val !== key) el.setAttribute("placeholder", val);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const val = t(key);
      if (val !== key) el.setAttribute("aria-label", val);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === normalized);
    });

    if (emitEvent) {
      window.dispatchEvent(new CustomEvent("ft:langchange", { detail: { lang: normalized } }));
    }
    requestAnimationFrame(updateNavIndicator);
  }

  function updateThemeIcon() {
    const icon = document.getElementById("theme-icon");
    const theme = document.documentElement.getAttribute("data-theme") || "dark";
    if (icon) {
      icon.textContent = theme === "dark" ? "☀" : "☾";
    }
    const meta = document.getElementById("theme-color-meta");
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#141518" : "#eae7e1");
    }
  }

  function updateNavIndicator() {
    const nav = document.querySelector(".header-nav");
    if (!nav) return;
    let bar = nav.querySelector(".nav-indicator");
    if (!bar) {
      bar = document.createElement("span");
      bar.className = "nav-indicator";
      bar.setAttribute("aria-hidden", "true");
      nav.appendChild(bar);
    }
    const active = nav.querySelector(".nav-link.is-current");
    if (!active || nav.offsetParent === null) {
      bar.style.opacity = "0";
      return;
    }
    bar.style.width = `${active.offsetWidth}px`;
    bar.style.transform = `translateX(${active.offsetLeft}px)`;
    bar.style.opacity = "1";
  }

  function closeMobileMenu() {
    const panel = document.getElementById("mobile-nav-panel");
    const btn = document.getElementById("mobile-menu-btn");
    if (panel) {
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
    }
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function getSearchItems() {
    const typeHome = t("search.typeHome", "Home");
    const typeCatalog = t("search.typeCatalog", "Catalog");
    const typePager = t("search.typePager", "1-Pager");
    const typeCaseStudy = t("search.typeCaseStudy", "Case Study");
    const typeRole = t("search.typeRole", "Role");

    const base = [
      { label: `${t("nav.overview")} & ${t("telemetry.heading")}`, type: typeHome, href: "index.html#overview" },
      { label: `${t("nav.built")} — ${t("catalog.title")}`, type: typeCatalog, href: "built.html" },
      { label: "Advanced Jira Automation Showcase — Release Readiness Gate Simulator", type: typeCatalog, href: "jira-automation.html" },
      { label: t("focus.heading"), type: typeHome, href: "index.html#focus" },
      { label: t("trajectory.heading"), type: typeHome, href: "index.html#trajectory" },
      { label: `${t("nav.caseStudies")} — ${t("csPage.title")}`, type: typeCatalog, href: "case-studies.html" },
      { label: t("ecosystem.heading"), type: typeHome, href: "index.html#ecosystem-svg" },
      { label: t("assistant.heading"), type: typeHome, href: "index.html#assistant" }
    ];

    const caseStudies = (window.CASE_STUDIES_DATA || []).map((raw) => {
      const c = localizeCaseStudy(raw);
      return {
        label: `${c.title} — ${c.platform}`,
        type: typeCaseStudy,
        href: `case-study.html?slug=${encodeURIComponent(c.slug)}`
      };
    });

    const projects = (window.PROJECTS_DATA || []).map((raw) => {
      const p = localizeProject(raw);
      return {
        label: `${p.name} — ${p.platform}`,
        type: typePager,
        href: `app.html?slug=${encodeURIComponent(p.slug)}`
      };
    });

    const roles = [
      { label: "Application Manager — Scientific Games, Vienna", type: typeRole, href: "index.html#trajectory" },
      { label: "Director - Consulting Services — Pivot88, Vienna", type: typeRole, href: "index.html#trajectory" },
      { label: "Product Owner - Training Suite — Pivot88, Vienna", type: typeRole, href: "index.html#trajectory" },
      { label: "Lead Instructional Designer — Tricentis GmbH, Vienna", type: typeRole, href: "index.html#trajectory" },
      { label: "Service Delivery Manager — TCS, Budapest", type: typeRole, href: "index.html#trajectory" }
    ];

    return [...caseStudies, ...projects, ...base, ...roles];
  }

  function getFilteredSearch(query) {
    const q = query.trim().toLowerCase();
    const items = getSearchItems();
    return q
      ? items.filter((i) => i.label.toLowerCase().includes(q) || i.type.toLowerCase().includes(q))
      : items;
  }

  function renderSearchResults(query) {
    const container = document.getElementById("search-results");
    if (!container) return;
    const matches = getFilteredSearch(query);
    if (searchIndexActive >= matches.length) searchIndexActive = 0;

    const listHtml = matches.length
      ? matches
          .map(
            (item, idx) => `
          <a href="${item.href}" data-search-href="${item.href}" data-search-idx="${idx}" class="search-item-row${
              idx === searchIndexActive ? " is-selected" : ""
            }">
            <span>${escapeHtml(item.label)}</span>
            <span class="search-item-badge">${escapeHtml(item.type)}</span>
          </a>`
          )
          .join("")
      : `<div style="padding:1rem;font-size:0.82rem;color:var(--ink-muted);">${t("search.empty", "No matching items found.")}</div>`;

    const footerHtml = `<div class="search-hints-footer"><span>${matches.length} ${t("search.resultsLabel", "results")}</span><span>&uarr;&darr; ${t("search.navHint", "Navigate")} &middot; &crarr; ${t("search.openHint", "Open")} &middot; Esc</span></div>`;
    container.innerHTML = listHtml + footerHtml;

    const activeRow = container.querySelector(".search-item-row.is-selected");
    if (activeRow && typeof activeRow.scrollIntoView === "function") {
      activeRow.scrollIntoView({ block: "nearest" });
    }
  }

  let lastFocusedBeforeOverlay = null;

  function getActiveOverlay() {
    const ids = ["search-modal", "cv-modal", "screenshot-lightbox", "contact-drawer"];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.classList.contains("is-open")) return el;
    }
    return null;
  }

  function restoreFocusAfterOverlay() {
    if (lastFocusedBeforeOverlay && typeof lastFocusedBeforeOverlay.focus === "function") {
      try {
        lastFocusedBeforeOverlay.focus();
      } catch (_) {}
    }
    lastFocusedBeforeOverlay = null;
  }

  function openSearchModal() {
    const modal = document.getElementById("search-modal");
    if (!modal) return;
    lastFocusedBeforeOverlay = document.activeElement;
    modal.classList.add("is-open");
    searchIndexActive = 0;
    const input = document.getElementById("search-input");
    if (input) {
      input.value = "";
      renderSearchResults("");
      setTimeout(() => input.focus(), 10);
    }
  }

  function closeSearchModal() {
    const modal = document.getElementById("search-modal");
    if (modal && modal.classList.contains("is-open")) {
      modal.classList.remove("is-open");
      restoreFocusAfterOverlay();
    }
  }

  function navigateToHref(href) {
    closeSearchModal();
    if (!href) return;
    if (href.startsWith("index.html#") && (location.pathname.endsWith("/index.html") || location.pathname.endsWith("/"))) {
      const hash = href.slice("index.html".length);
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.location.href = href;
  }

  function setupScrollAnimations() {
    if (typeof revealCleanupFn === "function") {
      revealCleanupFn();
      revealCleanupFn = null;
    }

    const headerSelector = "main > section > .section-header-row, main > section .subsection-label";
    const cardSelector =
      ".hero-card, .telemetry-card, .impact-strip, .project-card, .principle-item, .gantt-card, .graph-box, .inspector-card, .cred-assist-grid > .surface-card, #contact > .surface-card, #catalog-cta > .surface-card, .explainer-card, .step-card, .biz-card, .screenshot-stage, .pager-nav, .cs-section-card, .cs-card";

    const headers = Array.from(document.querySelectorAll(headerSelector));
    const cards = Array.from(document.querySelectorAll(cardSelector));
    const units = Array.from(new Set([...headers, ...cards]));

    headers.forEach((el) => {
      el.classList.add("reveal-unit");
      el.style.setProperty("--reveal-delay", "0ms");
    });

    cards.forEach((el, idx) => {
      el.classList.add("reveal-unit", "reveal-card");
      el.style.setProperty("--reveal-delay", `${(idx % 4) * 65}ms`);
    });

    const reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      units.forEach((el) => {
        el.classList.remove("is-above", "is-below");
        el.classList.add("is-revealed");
      });
      return;
    }

    const HEADER_OFFSET = 58;

    const triggerTelemetryOnce = (el) => {
      if (
        !telemetryCountersRan &&
        el.classList.contains("telemetry-card") &&
        typeof window.animateTelemetryCounters === "function"
      ) {
        telemetryCountersRan = true;
        window.animateTelemetryCounters();
      }
    };

    const setInitialStates = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const shouldBurstInitial = !initialParticleLoadRan;
      initialParticleLoadRan = true;

      units.forEach((el) => {
        const rect = el.getBoundingClientRect();
        el.classList.remove("is-revealed", "is-above", "is-below");
        if (rect.bottom < HEADER_OFFSET - 12) {
          el.classList.add("is-above");
        } else if (rect.top > vh + 12) {
          el.classList.add("is-below");
        } else {
          el.setAttribute("data-enter-dir", "down");
          if (shouldBurstInitial && el.classList.contains("reveal-card")) {
            el.classList.add("is-below");
            ParticleEngine.spawn(el, "coalesce", "down", true);
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                el.classList.remove("is-below");
                el.classList.add("is-revealed");
                triggerTelemetryOnce(el);
              });
            });
          } else {
            el.classList.add("is-revealed");
            triggerTelemetryOnce(el);
          }
        }
      });
    };

    const updateRevealStates = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      units.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const isCurrentlyRevealed = el.classList.contains("is-revealed");

        if (!isCurrentlyRevealed) {
          if (rect.bottom > HEADER_OFFSET + 24 && rect.top < vh - 28) {
            const dir = el.classList.contains("is-above") ? "up" : "down";
            el.setAttribute("data-enter-dir", dir);
            el.classList.remove("is-above", "is-below");
            el.classList.add("is-revealed");
            if (el.classList.contains("reveal-card")) {
              ParticleEngine.spawn(el, "coalesce", dir, false);
            }
            triggerTelemetryOnce(el);
          } else if (rect.bottom < HEADER_OFFSET - 12) {
            el.classList.remove("is-below");
            el.classList.add("is-above");
          } else if (rect.top > vh + 12) {
            el.classList.remove("is-above");
            el.classList.add("is-below");
          }
        } else {
          if (rect.bottom < HEADER_OFFSET - 12) {
            if (el.classList.contains("reveal-card")) {
              ParticleEngine.spawn(el, "dissolve", "up", false);
            }
            el.classList.remove("is-revealed", "is-below");
            el.classList.add("is-above");
          } else if (rect.top > vh + 12) {
            if (el.classList.contains("reveal-card")) {
              ParticleEngine.spawn(el, "dissolve", "down", false);
            }
            el.classList.remove("is-revealed", "is-above");
            el.classList.add("is-below");
          }
        }
      });
    };

    let rafId = 0;
    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateRevealStates();
      });
    };

    setInitialStates();

    let observer = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(scheduleUpdate, {
        threshold: [0, 0.05, 0.15]
      });
      units.forEach((el) => observer.observe(el));
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    revealCleanupFn = () => {
      if (observer) observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }

  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mdezlaqw";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function bindContactForm(form) {
    if (!form || form.dataset.formspreeBound === "1") return;
    form.dataset.formspreeBound = "1";

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusId = form.getAttribute("data-status-id") || "contact-confirmation";
      const box = document.getElementById(statusId);
      const submitBtn = form.querySelector('button[type="submit"]');

      const topicEl = form.querySelector('[name="topic"]');
      const nameEl = form.querySelector('[name="name"]');
      const emailEl = form.querySelector('[name="email"]');
      const msgEl = form.querySelector('[name="message"]');
      const gotchaEl = form.querySelector('[name="_gotcha"]');

      if (gotchaEl && gotchaEl.value) {
        return;
      }

      const topic = topicEl
        ? topicEl.options && topicEl.options[topicEl.selectedIndex]
          ? topicEl.options[topicEl.selectedIndex].textContent
          : topicEl.value
        : "General Inquiry";
      const name = nameEl ? nameEl.value.trim() : "";
      const email = emailEl ? emailEl.value.trim() : "";
      const msg = msgEl ? msgEl.value.trim() : "";

      const payload = new FormData();
      payload.append("topic", topic);
      payload.append("name", name);
      payload.append("email", email);
      payload.append("message", msg);
      payload.append("_subject", `[federicotassinari.dev] ${topic} — ${name}`);
      payload.append("_source", window.location.pathname || "/");

      const originalBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t("drawer.sending", "Sending...");
      }
      if (box) {
        box.style.display = "none";
        box.classList.remove("is-success", "is-error");
      }
      showToast(t("drawer.sending", "Sending..."), "loading");

      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: payload
        });

        if (res.ok) {
          form.reset();
          if (box) {
            box.classList.add("is-success");
            box.style.display = "block";
            box.innerHTML = `<strong>${escapeHtml(t("drawer.sentTitle", "Message sent!"))}</strong><div style="margin-top:0.25rem;color:var(--ink-secondary);">${escapeHtml(
              t("drawer.sentBody", "Thanks — your message was delivered directly to Federico. Expect a reply at")
            )} <strong>${escapeHtml(email)}</strong>.</div>`;
          }
          showToast(t("toast.messageSent", "Message sent successfully"), "success");
        } else {
          let errMsg = t("drawer.errorBody", "Something went wrong while sending. Please try again or email directly:");
          try {
            const data = await res.json();
            if (data && Array.isArray(data.errors) && data.errors.length) {
              errMsg = data.errors.map((er) => er.message).join(" ");
            }
          } catch (_) {}
          throw new Error(errMsg);
        }
      } catch (err) {
        const fallbackMailto = `mailto:taxus91@gmail.com?subject=${encodeURIComponent(
          "[" + topic + "] Inquiry from " + name
        )}&body=${encodeURIComponent(msg + (email ? "\n\nReply-to: " + email : ""))}`;
        if (box) {
          box.classList.add("is-error");
          box.style.display = "block";
          box.innerHTML = `<strong>${escapeHtml(t("drawer.errorTitle", "Could not send message"))}</strong><div style="margin-top:0.25rem;color:var(--ink-secondary);">${escapeHtml(
            err && err.message ? err.message : t("drawer.errorBody", "Please try again or email directly:")
          )}</div><a href="${fallbackMailto}" class="btn btn-secondary" style="margin-top:0.6rem;padding:0.38rem 0.85rem;font-size:0.74rem;">${escapeHtml(
            t("drawer.fallbackBtn", "Email taxus91@gmail.com directly")
          )}</a>`;
        }
        showToast(t("toast.messageError", "Could not send — please try again"), "error");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = t("drawer.submit", originalBtnText || "Send Message");
        }
      }
    });
  }

  function initSharedUI() {
    updateThemeIcon();

    let savedLang = "en";
    try {
      const l = localStorage.getItem("ft_lang");
      if (l === "en" || l === "de" || l === "it") savedLang = l;
    } catch (e) {}
    applyLanguage(savedLang, true);

    const searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchIndexActive = 0;
        renderSearchResults(e.target.value);
      });
    }

    document.querySelectorAll("form[data-contact-form], #contact-form").forEach(bindContactForm);
    window.addEventListener("resize", updateNavIndicator, { passive: true });
    requestAnimationFrame(updateNavIndicator);
  }

  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      applyLanguage(langBtn.dataset.lang, true);
      return;
    }

    if (e.target.closest("#open-search-btn")) {
      openSearchModal();
      return;
    }

    const searchLink = e.target.closest("[data-search-href]");
    if (searchLink) {
      e.preventDefault();
      navigateToHref(searchLink.getAttribute("data-search-href"));
      return;
    }

    if (e.target.id === "search-modal") {
      closeSearchModal();
      return;
    }

    const mobileBtn = e.target.closest("#mobile-menu-btn");
    if (mobileBtn) {
      const panel = document.getElementById("mobile-nav-panel");
      if (panel) {
        const opening = !panel.classList.contains("is-open");
        panel.classList.toggle("is-open", opening);
        panel.setAttribute("aria-hidden", opening ? "false" : "true");
        mobileBtn.setAttribute("aria-expanded", opening ? "true" : "false");
      }
      return;
    }

    if (e.target.closest("#mobile-nav-panel a, #mobile-nav-panel button")) {
      closeMobileMenu();
    }

    const openContactBtn = e.target.closest("[data-open-contact]");
    if (openContactBtn) {
      const d = document.getElementById("contact-drawer");
      if (d) {
        const preTopic = openContactBtn.getAttribute("data-contact-topic");
        const topicSel = document.getElementById("contact-topic");
        if (preTopic && topicSel) {
          for (const opt of topicSel.options) {
            if (opt.value === preTopic || opt.textContent === preTopic) {
              topicSel.value = opt.value;
              break;
            }
          }
        }
        lastFocusedBeforeOverlay = document.activeElement;
        d.classList.add("is-open");
        d.setAttribute("aria-hidden", "false");
        const focusable = d.querySelector("select, input, textarea, button");
        if (focusable) setTimeout(() => focusable.focus(), 30);
      }
      return;
    }

    if (e.target.closest("#close-contact-btn") || e.target.id === "contact-backdrop") {
      const d = document.getElementById("contact-drawer");
      if (d) {
        d.classList.remove("is-open");
        d.setAttribute("aria-hidden", "true");
        restoreFocusAfterOverlay();
      }
      return;
    }

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.dataset.copy);
      return;
    }

    if (e.target.closest("#theme-toggle-btn")) {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("ft_theme", next);
      } catch (err) {}
      updateThemeIcon();
      if (typeof window.renderEcosystem === "function") {
        window.renderEcosystem();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("search-modal");
    const isOpen = modal && modal.classList.contains("is-open");
    const tag = document.activeElement ? document.activeElement.tagName : "";
    const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchModal();
      return;
    }
    if (e.key === "/" && !typing && !isOpen) {
      e.preventDefault();
      openSearchModal();
      return;
    }
    if (e.key === "Tab") {
      const overlay = getActiveOverlay();
      if (overlay) {
        const focusables = Array.from(
          overlay.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }

    if (e.key === "Escape") {
      closeMobileMenu();
      const drawer = document.getElementById("contact-drawer");
      if (drawer && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        restoreFocusAfterOverlay();
      }
    }
    if (!isOpen) return;

    if (e.key === "Escape") {
      closeSearchModal();
      return;
    }
    const input = document.getElementById("search-input");
    const matches = getFilteredSearch(input ? input.value : "");
    if (e.key === "ArrowDown" && matches.length) {
      e.preventDefault();
      searchIndexActive = (searchIndexActive + 1) % matches.length;
      renderSearchResults(input.value);
    } else if (e.key === "ArrowUp" && matches.length) {
      e.preventDefault();
      searchIndexActive = (searchIndexActive - 1 + matches.length) % matches.length;
      renderSearchResults(input.value);
    } else if (e.key === "Enter" && matches[searchIndexActive]) {
      e.preventDefault();
      navigateToHref(matches[searchIndexActive].href);
    }
  });

  window.SharedUI = {
    getLang,
    t,
    localizeProject,
    localizeCaseStudy,
    showToast,
    copyText,
    applyLanguage,
    setupScrollAnimations,
    updateNavIndicator,
    initSharedUI
  };
})();
