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
     BKLIT-STYLE PARTICLE-COALESCE REVEAL ENGINE (Single Idle-Free 2D Canvas)
     ========================================================================= */
  const ParticleEngine = (function () {
    let canvas = null;
    let ctx = null;
    let particles = [];
    let rafId = 0;
    const MAX_PARTICLES = 320;

    function ensureCanvas() {
      if (canvas) return true;
      if (typeof document === "undefined") return false;
      canvas = document.createElement("canvas");
      canvas.id = "particle-reveal-canvas";
      canvas.className = "particle-reveal-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
      ctx = canvas.getContext("2d");
      resize();
      window.addEventListener("resize", resize, { passive: true });
      return Boolean(ctx);
    }

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getPalette() {
      const isDark = (document.documentElement.getAttribute("data-theme") || "dark") === "dark";
      return isDark
        ? ["#e5a93c", "#7e9cd8", "#5fd38d", "#fffef2"]
        : ["#b87614", "#4b6ba8", "#2f8f5b", "#383838"];
    }

    function sampleRectPoint(rect) {
      /* 70% along perimeter, 30% across interior for a crisp architectural outline */
      if (Math.random() < 0.7) {
        const side = Math.floor(Math.random() * 4);
        if (side === 0) return { x: rect.left + Math.random() * rect.width, y: rect.top };
        if (side === 1) return { x: rect.right, y: rect.top + Math.random() * rect.height };
        if (side === 2) return { x: rect.left + Math.random() * rect.width, y: rect.bottom };
        return { x: rect.left, y: rect.top + Math.random() * rect.height };
      }
      return {
        x: rect.left + Math.random() * rect.width,
        y: rect.top + Math.random() * rect.height
      };
    }

    function spawn(el, mode, dir, isInitial) {
      if (!el) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;
      if (!ensureCanvas()) return;

      const isMobile = window.innerWidth < 700;
      const areaFactor = Math.min(1.35, Math.max(0.65, (rect.width * rect.height) / 110000));
      const baseCount =
        mode === "dissolve"
          ? isMobile ? 8 : 14
          : isInitial
          ? isMobile ? 22 : 42
          : isMobile ? 16 : 30;
      const count = Math.round(baseCount * areaFactor);
      const palette = getPalette();
      const now = performance.now();
      const yBias = dir === "up" ? -18 : 18;

      for (let i = 0; i < count; i++) {
        const pt = sampleRectPoint(rect);
        const angle = Math.random() * Math.PI * 2;
        const spread =
          mode === "dissolve"
            ? 24 + Math.random() * 34
            : isInitial
            ? 44 + Math.random() * 58
            : 30 + Math.random() * 44;

        const ox = Math.cos(angle) * spread;
        const oy = Math.sin(angle) * spread + (mode === "coalesce" ? yBias : -yBias);

        particles.push({
          sx: mode === "coalesce" ? pt.x + ox : pt.x,
          sy: mode === "coalesce" ? pt.y + oy : pt.y,
          tx: mode === "coalesce" ? pt.x : pt.x + ox,
          ty: mode === "coalesce" ? pt.y : pt.y + oy,
          mode,
          start: now + Math.random() * (isInitial ? 120 : 65),
          duration: (mode === "dissolve" ? 340 : isInitial ? 580 : 480) + Math.random() * 140,
          size: 1.25 + Math.random() * 1.55,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }

      if (particles.length > MAX_PARTICLES) {
        particles.splice(0, particles.length - MAX_PARTICLES);
      }

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      if (!ctx || !canvas) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const alive = [];
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const elapsed = now - p.start;
        if (elapsed < 0) {
          alive.push(p);
          continue;
        }
        const t = elapsed / p.duration;
        if (t >= 1) continue;

        const eased = 1 - Math.pow(1 - t, 3);
        const x = p.sx + (p.tx - p.sx) * eased;
        const y = p.sy + (p.ty - p.sy) * eased;

        /* Fade in fast, peak mid-flight, dissolve smoothly into card border */
        const alpha =
          p.mode === "coalesce"
            ? t < 0.2
              ? (t / 0.2) * 0.9
              : (1 - (t - 0.2) / 0.8) * 0.9
            : (1 - t) * 0.65;

        const prevEased = Math.max(0, 1 - Math.pow(1 - Math.max(0, t - 0.06), 3));
        const px = p.sx + (p.tx - p.sx) * prevEased;
        const py = p.sy + (p.ty - p.sy) * prevEased;

        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size * 0.85;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();

        alive.push(p);
      }

      ctx.globalAlpha = 1;
      particles = alive;

      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        rafId = 0;
      }
    }

    return { spawn };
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
      meta.setAttribute("content", theme === "dark" ? "#2e2e2e" : "#eae7e1");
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

  function openSearchModal() {
    const modal = document.getElementById("search-modal");
    if (!modal) return;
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
    if (modal) modal.classList.remove("is-open");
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
        d.classList.add("is-open");
        d.setAttribute("aria-hidden", "false");
      }
      return;
    }

    if (e.target.closest("#close-contact-btn") || e.target.id === "contact-backdrop") {
      const d = document.getElementById("contact-drawer");
      if (d) {
        d.classList.remove("is-open");
        d.setAttribute("aria-hidden", "true");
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
    if (e.key === "Escape") {
      closeMobileMenu();
      const drawer = document.getElementById("contact-drawer");
      if (drawer && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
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
