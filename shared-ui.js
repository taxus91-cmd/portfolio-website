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

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2100);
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
  }

  function updateThemeIcon() {
    const icon = document.getElementById("theme-icon");
    if (!icon) return;
    const theme = document.documentElement.getAttribute("data-theme") || "dark";
    icon.textContent = theme === "dark" ? "☀" : "☾";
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
    container.innerHTML = matches.length
      ? matches
          .map(
            (item, idx) => `
          <a href="${item.href}" data-search-href="${item.href}" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:0.7rem 1rem;border-bottom:1px solid var(--border-hairline);text-align:left;font-size:0.82rem;background:${
              idx === searchIndexActive ? "var(--accent-primary-soft)" : "transparent"
            };color:${idx === searchIndexActive ? "var(--accent-primary)" : "var(--ink-primary)"};">
            <span>${item.label}</span>
            <span class="mono" style="font-size:0.68rem;color:var(--ink-muted);">${item.type}</span>
          </a>`
          )
          .join("")
      : `<div style="padding:1rem;font-size:0.82rem;color:var(--ink-muted);">${t("search.empty", "No matching items found.")}</div>`;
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
      ".hero-card, .telemetry-card, .project-card, .principle-item, .gantt-card, .graph-box, .inspector-card, .cred-assist-grid > .surface-card, #contact > .surface-card, #catalog-cta > .surface-card, .explainer-card, .step-card, .biz-card, .screenshot-stage, .pager-nav, .cs-section-card, .cs-card";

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
      units.forEach((el) => {
        const rect = el.getBoundingClientRect();
        el.classList.remove("is-revealed", "is-above", "is-below");
        if (rect.bottom < HEADER_OFFSET - 12) {
          el.classList.add("is-above");
        } else if (rect.top > vh + 12) {
          el.classList.add("is-below");
        } else {
          el.setAttribute("data-enter-dir", "down");
          el.classList.add("is-revealed");
          triggerTelemetryOnce(el);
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
            el.classList.remove("is-revealed", "is-below");
            el.classList.add("is-above");
          } else if (rect.top > vh + 12) {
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

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const sel = document.getElementById("contact-topic");
        const topic = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].textContent : sel.value;
        const name = document.getElementById("contact-name").value.trim();
        const msg = document.getElementById("contact-msg").value.trim();
        const mailtoUrl = `mailto:taxus91@gmail.com?subject=${encodeURIComponent(
          "[" + topic + "] Inquiry from " + name
        )}&body=${encodeURIComponent(msg)}`;

        const box = document.getElementById("contact-confirmation");
        if (box) {
          box.style.display = "block";
          box.innerHTML = `<strong>${t("drawer.confirmReady", "Ready to send to taxus91@gmail.com")}</strong><br/>${t("drawer.confirmTopic", "Topic")}: ${topic}<br/>${t("drawer.confirmFrom", "From")}: ${name}<br/><a href="${mailtoUrl}" class="btn btn-primary" style="margin-top:0.65rem;padding:0.4rem 0.9rem;font-size:0.75rem;">${t("drawer.confirmBtn", "Open in Mail App")}</a>`;
        }
        showToast(t("toast.inquiryReady", "Inquiry summary ready"));
      });
    }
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
    initSharedUI
  };
})();
