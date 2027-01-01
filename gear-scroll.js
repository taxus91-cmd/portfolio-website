/* =========================================================================
   SCROLL-SCRUBBED INTERLOCKING GEAR MECHANISM (JIRAGUARD)
   Six mathematically meshed SVG gears representing sections 1 to 6 of the
   JiraGuard case study. Starts as a rotating gear train; scrolling glides
   each gear forward smoothly and displays its full section details.
   ========================================================================= */
(function () {
  const UI_COPY = {
    en: {
      heading: "How the six pieces interlock",
      hint: "Scroll through each gear, or click one to jump",
      overviewTitle: "JiraGuard as one system",
      overviewLead:
        "Governance fails when audits, policies, permissions, and tickets live in separate tools. Scroll down to watch each part come forward.",
      showText: "Read all sections as plain text",
      hideText: "Hide plain text view",
      overviewChip: "Overview"
    },
    de: {
      heading: "Wie die sechs Teile ineinandergreifen",
      hint: "Scrollen oder ein Zahnrad anklicken",
      overviewTitle: "JiraGuard als Gesamtsystem",
      overviewLead:
        "Governance scheitert, wenn Audits, Richtlinien, Rechte und Tickets getrennt liegen. Scrollen Sie nach unten, um jeden Teil einzeln zu sehen.",
      showText: "Alle Abschnitte als Text anzeigen",
      hideText: "Textansicht ausblenden",
      overviewChip: "Überblick"
    },
    it: {
      heading: "Come si incastrano le sei parti",
      hint: "Scorri o clicca su un ingranaggio",
      overviewTitle: "JiraGuard come sistema unico",
      overviewLead:
        "La governance fallisce quando audit, policy, permessi e ticket vivono separati. Scorri per portare avanti ogni singolo ingranaggio.",
      showText: "Leggi tutte le sezioni come testo",
      hideText: "Nascondi vista testuale",
      overviewChip: "Panoramica"
    }
  };

  /* Real meshing gear train (module m = 5.4, zero collisions verified) */
  const MODULE = 5.4;
  const deg = (d) => (d * Math.PI) / 180;

  function buildGearLayout() {
    const g3 = { id: 3, T: 22, x: 340, y: 235, R: (MODULE * 22) / 2, dir: 1, phase: 0 };
    const place = (id, T, parent, angleDeg) => {
      const R = (MODULE * T) / 2;
      const dist = parent.R + R;
      const alpha = deg(angleDeg);
      const x = parent.x + Math.cos(alpha) * dist;
      const y = parent.y + Math.sin(alpha) * dist;
      const dir = -parent.dir;
      const phase = alpha + Math.PI - Math.PI / T + (parent.T / T) * (alpha - parent.phase);
      return { id, T, R, x, y, dir, phase };
    };
    const g2 = place(2, 14, g3, 178);
    const g1 = place(1, 16, g2, -98);
    const g4 = place(4, 16, g3, -38);
    const g5 = place(5, 14, g3, 34);
    const g6 = place(6, 16, g3, 114);
    return [g1, g2, g3, g4, g5, g6];
  }

  const GEARS = buildGearLayout();
  const VIEWBOX = { x: 148, y: 78, w: 356, h: 332 };
  const CENTER_X = VIEWBOX.x + VIEWBOX.w / 2;
  const CENTER_Y = VIEWBOX.y + VIEWBOX.h / 2;

  /* Precision flat-topped gear SVG path */
  function createGearPath(T, R, m) {
    const rTip = R + 0.85 * m;
    const rRoot = R - 1.08 * m;
    const pitchAngle = (Math.PI * 2) / T;
    const pts = [];

    for (let i = 0; i < T; i++) {
      const a = i * pitchAngle;
      const a0 = a - pitchAngle * 0.34;
      const a1 = a - pitchAngle * 0.19;
      const a2 = a + pitchAngle * 0.19;
      const a3 = a + pitchAngle * 0.34;
      pts.push([Math.cos(a0) * rRoot, Math.sin(a0) * rRoot]);
      pts.push([Math.cos(a1) * rTip, Math.sin(a1) * rTip]);
      pts.push([Math.cos(a2) * rTip, Math.sin(a2) * rTip]);
      pts.push([Math.cos(a3) * rRoot, Math.sin(a3) * rRoot]);
    }
    return (
      "M " +
      pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(" L ") +
      " Z"
    );
  }

  /* Precision spoke cutout ring for watchmaker-style depth */
  function createGearSpokes(R, T) {
    const rOuter = R - 1.08 * MODULE - 6.5;
    const rInner = Math.max(12, R * 0.38);
    if (rOuter - rInner < 7) return "";
    const count = T >= 20 ? 5 : 4;
    const segAngle = (Math.PI * 2) / count;
    const pad = 0.24;
    const paths = [];
    for (let i = 0; i < count; i++) {
      const aStart = i * segAngle + pad;
      const aEnd = (i + 1) * segAngle - pad;
      const x1 = Math.cos(aStart) * rOuter;
      const y1 = Math.sin(aStart) * rOuter;
      const x2 = Math.cos(aEnd) * rOuter;
      const y2 = Math.sin(aEnd) * rOuter;
      const x3 = Math.cos(aEnd) * rInner;
      const y3 = Math.sin(aEnd) * rInner;
      const x4 = Math.cos(aStart) * rInner;
      const y4 = Math.sin(aStart) * rInner;
      const large = aEnd - aStart > Math.PI ? 1 : 0;
      paths.push(
        `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOuter.toFixed(1)} ${rOuter.toFixed(1)} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rInner.toFixed(1)} ${rInner.toFixed(1)} 0 ${large} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`
      );
    }
    return paths.map((d) => `<path class="gear-cutout" d="${d}" />`).join("");
  }

  function createGearBolts(R, T) {
    const rBolt = R - 1.08 * MODULE - 3.2;
    const count = T >= 20 ? 5 : 4;
    let out = "";
    for (let i = 0; i < count; i++) {
      const a = ((i + 0.5) * Math.PI * 2) / count;
      out += `<circle class="gear-bolt" cx="${(Math.cos(a) * rBolt).toFixed(1)}" cy="${(Math.sin(a) * rBolt).toFixed(1)}" r="1.4" />`;
    }
    return out;
  }

  function formatInlineCode(str) {
    return String(str || "").replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function renderPanelHtml(stepIdx, sections, copy, renderSectionBody, t) {
    if (stepIdx === 0) {
      const itemsHtml = sections
        .map(
          (sec, i) => `
          <button type="button" class="gear-overview-item" data-gear-jump="${(i + 1).toString()}">
            <span class="mono gear-ov-num">${i + 1}</span>
            <span class="gear-ov-title">${formatInlineCode(sec.title)}</span>
          </button>`
        )
        .join("");
      return `
        <h3 class="gear-panel-title">${copy.overviewTitle}</h3>
        <p class="gear-panel-lead">${copy.overviewLead}</p>
        <div class="gear-overview-grid">${itemsHtml}</div>`;
    }
    const sec = sections[Math.min(sections.length - 1, stepIdx - 1)];
    const bodyHtml = renderSectionBody ? renderSectionBody(sec, t) : "";
    return `
      <div class="gear-panel-head">
        <span class="mono gear-panel-num">${stepIdx}</span>
        <div>
          <h3 class="gear-panel-title">${formatInlineCode(sec.title)}</h3>
          <p class="gear-panel-sub">${formatInlineCode(sec.subtitle)}</p>
        </div>
      </div>
      <p class="gear-panel-lead">${formatInlineCode(sec.lead)}</p>
      <div class="gear-panel-body">${formatInlineCode(bodyHtml)}</div>`;
  }

  let activeCleanup = null;
  let stopPositions = [0.02, 0.22, 0.36, 0.50, 0.64, 0.78, 0.92];

  function renderGearShowcase(cs) {
    const lang = window.SharedUI ? window.SharedUI.getLang() : "en";
    const copy = UI_COPY[lang] || UI_COPY.en;
    const sections = cs.sections || [];

    const gearsSvg = GEARS.map((g, i) => {
      const path = createGearPath(g.T, g.R, MODULE);
      const spokes = createGearSpokes(g.R, g.T);
      const bolts = createGearBolts(g.R, g.T);
      const sec = sections[i];
      const title = sec ? sec.title : `Section ${g.id}`;
      return `
        <g class="gear-node" data-gear-idx="${i}" data-gear-jump="${i + 1}" role="button" tabindex="0" aria-label="${g.id}: ${title}">
          <g class="gear-rotor" data-gear-rotor="${i}">
            <path class="gear-teeth" d="${path}" />
            <circle class="gear-rim" cx="0" cy="0" r="${(g.R - 1.08 * MODULE).toFixed(1)}" />
            ${spokes}
            ${bolts}
            <circle class="gear-hub" cx="0" cy="0" r="${Math.max(11, g.R * 0.28).toFixed(1)}" />
          </g>
          <text class="gear-label mono" x="0" y="5" text-anchor="middle">${g.id}</text>
        </g>`;
    }).join("");

    const navHtml = [
      `<button type="button" class="gear-step-btn is-active" data-gear-jump="0">${copy.overviewChip}</button>`,
      ...sections.map(
        (sec, i) =>
          `<button type="button" class="gear-step-btn mono" data-gear-jump="${i + 1}" title="${sec.title}">${i + 1}</button>`
      )
    ].join("");

    return `
      <section id="cs-gear-scroll" class="gear-scroll-section" aria-label="JiraGuard governance mechanism">
        <div class="gear-sticky-stage">
          <div class="surface-card gear-stage-card">
            <div class="gear-stage-top">
              <strong class="gear-stage-heading">${copy.heading}</strong>
              <span class="gear-stage-hint">${copy.hint}</span>
            </div>

            <div class="gear-stage-grid">
              <div class="gear-viewport">
                <svg id="gear-svg" class="gear-svg" viewBox="${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.w} ${VIEWBOX.h}" role="img" aria-label="Interlocking 6-gear mechanism for JiraGuard">
                  ${gearsSvg}
                </svg>
                <div class="gear-progress-track" aria-hidden="true">
                  <div class="gear-progress-fill" id="gear-progress-fill"></div>
                </div>
                <div class="gear-step-nav" role="tablist" aria-label="Sections">
                  ${navHtml}
                </div>
              </div>

              <div class="gear-panel" id="gear-panel" aria-live="polite"></div>
            </div>
          </div>
        </div>
      </section>

      <div class="gear-fallback-toggle-wrap">
        <button type="button" id="gear-plain-toggle" class="btn btn-ghost" style="font-size:0.78rem;padding:0.42rem 0.9rem;" aria-expanded="false">
          ${copy.showText}
        </button>
      </div>`;
  }

  function mountGearShowcase(cs, renderSectionBody) {
    if (typeof activeCleanup === "function") {
      activeCleanup();
      activeCleanup = null;
    }

    const section = document.getElementById("cs-gear-scroll");
    if (!section) return;

    const lang = window.SharedUI ? window.SharedUI.getLang() : "en";
    const t = window.SharedUI ? window.SharedUI.t : (_, f) => f;
    const copy = UI_COPY[lang] || UI_COPY.en;
    const sections = cs.sections || [];

    const nodes = Array.from(section.querySelectorAll(".gear-node"));
    const rotors = Array.from(section.querySelectorAll(".gear-rotor"));
    const stepBtns = Array.from(section.querySelectorAll(".gear-step-btn"));
    const panel = document.getElementById("gear-panel");
    const progressFill = document.getElementById("gear-progress-fill");
    const plainWrap = document.getElementById("cs-plain-sections");
    const plainToggle = document.getElementById("gear-plain-toggle");

    const reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let currentStep = -1;

    function smoothstep(edge0, edge1, x) {
      const u = Math.max(0, Math.min(1, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
      return u * u * (3 - 2 * u);
    }

    function lerp(a, b, u) {
      return a + (b - a) * u;
    }

    function bellCurve(center, halfWidth, x) {
      const d = Math.abs(x - center);
      if (d >= halfWidth) return 0;
      const u = 1 - d / halfWidth;
      return u * u * (3 - 2 * u);
    }

    function setStep(stepIdx) {
      if (stepIdx === currentStep) return;
      currentStep = stepIdx;
      stepBtns.forEach((btn, i) => btn.classList.toggle("is-active", i === stepIdx));
      if (panel) {
        panel.innerHTML = renderPanelHtml(stepIdx, sections, copy, renderSectionBody, t);
        panel.scrollTop = 0;
        if (!reduceMotion && window.anime && typeof window.anime.animate === "function") {
          try {
            window.anime.animate(panel, {
              opacity: [0.42, 1],
              translateY: [6, 0],
              duration: 210,
              ease: "outCubic"
            });
          } catch (_) {}
        }
      }
    }

    const gearCenters = [0.22, 0.36, 0.50, 0.64, 0.78, 0.92];
    const halfSpan = 0.135;

    function applyProgress(p) {
      const clamped = Math.max(0, Math.min(1, p));
      if (progressFill) progressFill.style.width = `${(clamped * 100).toFixed(2)}%`;

      /* Smooth gear drive angle (1 full turn of main reference across the runway) */
      const baseOmega = clamped * Math.PI * 2 * 14;

      /* Nearest narrative step */
      let stepIdx = 0;
      if (clamped >= 0.13) {
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < gearCenters.length; i++) {
          const d = Math.abs(clamped - gearCenters[i]);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        }
        stepIdx = best + 1;
      }
      setStep(stepIdx);

      /* Overall blend from full rotating gear train (0) -> focus mode (1) */
      const focusMode = smoothstep(0.11, 0.21, clamped);

      /* Compute focus weights so we can render the active gear on top cleanly */
      const weights = GEARS.map((g, i) => {
        const bell = bellCurve(gearCenters[i], halfSpan, clamped);
        const holdLast = i === 5 ? smoothstep(gearCenters[5] - 0.04, gearCenters[5], clamped) : 0;
        return focusMode * Math.max(bell, holdLast);
      });

      const svg = document.getElementById("gear-svg");

      GEARS.forEach((g, i) => {
        const node = nodes[i];
        const rotor = rotors[i];
        if (!node || !rotor) return;

        const w = weights[i];
        /* Pull active gear smoothly toward center and scale it forward */
        const tx = lerp(g.x, CENTER_X, w * 0.56);
        const ty = lerp(g.y, CENTER_Y, w * 0.56);
        const sc = lerp(lerp(1.0, 0.88, focusMode), 1.38, w);
        const op = lerp(lerp(1.0, 0.2, focusMode), 1.0, w);

        node.setAttribute(
          "transform",
          `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${sc.toFixed(4)})`
        );
        node.style.opacity = op.toFixed(3);
        node.classList.toggle("is-active", w > 0.55);

        /* Accurate counter-rotation using tooth ratio */
        const angleRad = g.dir * (baseOmega / g.T) + g.phase;
        const angleDeg = (angleRad * 180) / Math.PI;
        rotor.setAttribute("transform", `rotate(${angleDeg.toFixed(2)})`);
      });

      /* Keep the highest-weight gear painted on top without flickering */
      if (svg) {
        let topIdx = 2; /* Center gear defaults on top in overview */
        let topW = 0.01;
        for (let i = 0; i < weights.length; i++) {
          if (weights[i] > topW) {
            topW = weights[i];
            topIdx = i;
          }
        }
        const topNode = nodes[topIdx];
        if (topNode && topNode.parentNode === svg && svg.lastElementChild !== topNode) {
          svg.appendChild(topNode);
        }
      }
    }

    function jumpToStep(stepIdx) {
      const idx = Math.max(0, Math.min(stopPositions.length - 1, stepIdx));
      if (reduceMotion) {
        applyProgress(stopPositions[idx]);
        return;
      }
      const top = section.getBoundingClientRect().top + window.scrollY;
      const scrollRange = Math.max(1, section.offsetHeight - window.innerHeight);
      window.scrollTo({ top: top + stopPositions[idx] * scrollRange, behavior: "smooth" });
    }

    const onClick = (e) => {
      const jumpEl = e.target.closest("[data-gear-jump]");
      if (jumpEl) {
        jumpToStep(Number(jumpEl.getAttribute("data-gear-jump") || 0));
      }
    };

    const onKeyDown = (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const jumpEl = e.target.closest("g[data-gear-jump]");
      if (jumpEl) {
        e.preventDefault();
        jumpToStep(Number(jumpEl.getAttribute("data-gear-jump") || 0));
      }
    };

    const onTogglePlain = () => {
      if (!plainWrap || !plainToggle) return;
      const open = plainWrap.classList.toggle("is-expanded");
      plainToggle.setAttribute("aria-expanded", open ? "true" : "false");
      plainToggle.textContent = open ? copy.hideText : copy.showText;
      if (open && window.SharedUI) {
        window.SharedUI.setupScrollAnimations();
      }
    };

    if (plainToggle) plainToggle.addEventListener("click", onTogglePlain);
    section.addEventListener("click", onClick);
    section.addEventListener("keydown", onKeyDown);

    /* Intercept jump links in the top TOC so they smoothly land on the matching gear */
    const sectionIdToStep = {};
    sections.forEach((sec, i) => {
      sectionIdToStep[`#${sec.id}`] = i + 1;
    });
    const onTocClick = (e) => {
      const link = e.target.closest(".cs-toc-pill[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (href && href in sectionIdToStep) {
        e.preventDefault();
        jumpToStep(sectionIdToStep[href]);
      }
    };
    document.addEventListener("click", onTocClick);

    if (reduceMotion) {
      section.classList.add("is-reduced-motion");
      if (plainWrap) plainWrap.classList.add("is-expanded");
      applyProgress(0.02);
      activeCleanup = () => {
        section.removeEventListener("click", onClick);
        section.removeEventListener("keydown", onKeyDown);
        document.removeEventListener("click", onTocClick);
        if (plainToggle) plainToggle.removeEventListener("click", onTogglePlain);
      };
      return;
    }

    /* Frame-rate-independent exponential damping (cinema-smooth 60Hz/120Hz) */
    let targetP = 0;
    let smoothP = 0;
    let rafId = 0;
    let lastTime = 0;

    function computeScrollProgress() {
      const rect = section.getBoundingClientRect();
      const scrollRange = Math.max(1, section.offsetHeight - window.innerHeight);
      return Math.max(0, Math.min(1, -rect.top / scrollRange));
    }

    function loop(now) {
      if (!lastTime) lastTime = now;
      const dt = Math.max(0.001, Math.min(0.05, (now - lastTime) / 1000));
      lastTime = now;

      const diff = targetP - smoothP;
      if (Math.abs(diff) < 0.0003) {
        smoothP = targetP;
        applyProgress(smoothP);
        rafId = 0;
        lastTime = 0;
        return;
      }

      smoothP += diff * (1 - Math.exp(-8.5 * dt));
      applyProgress(smoothP);
      rafId = requestAnimationFrame(loop);
    }

    function onScroll() {
      targetP = computeScrollProgress();
      if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(loop);
      }
    }

    targetP = computeScrollProgress();
    smoothP = targetP;
    applyProgress(smoothP);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    activeCleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      section.removeEventListener("click", onClick);
      section.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onTocClick);
      if (plainToggle) plainToggle.removeEventListener("click", onTogglePlain);
    };
  }

  window.GearScroll = {
    isEnabled: (slug) => slug === "jira-guard",
    render: renderGearShowcase,
    mount: mountGearShowcase
  };
})();
