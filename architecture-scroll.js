/* =========================================================================
   SCROLL-SCRUBBED EXPLODED SOFTWARE ARCHITECTURE SHOWCASE
   Inspired by animejs.com: starts exploded -> reassembles on scroll ->
   isolates and explains each software layer one by one.
   Scoped to App Command Center (case-study.html?slug=app-command-center).
   ========================================================================= */
(function () {
  const ARCH_DATA = {
    "app-command-center": {
      en: {
        scrollHint: "Scroll to assemble & inspect",
        overview: {
          tag: "00 · EXPLODED VIEW",
          title: "App Command Center Architecture",
          body: "Five isolated layers inside Atlassian Forge. Scroll down to watch the stack assemble, then inspect each part one by one.",
          specs: ["Zero external servers", "Confluence Cloud native", "5 modular layers"]
        },
        assembled: {
          tag: "ASSEMBLED · UNIFIED APP",
          title: "Locked Inside Atlassian's Boundary",
          body: "All five layers run inside one tenant-isolated Forge app. Billing CSVs, renewal alerts, and admin controls never leave Atlassian.",
          specs: ["Runs on Atlassian", "Zero data egress", "Keep scrolling to inspect"]
        },
        layers: [
          {
            num: "01",
            short: "UI",
            color: "amber",
            status: "Implemented",
            title: "Confluence Global UI",
            subtitle: "React + Custom UI Dashboard",
            body: "A single Confluence Global Page replacing scattered spreadsheets. Admins view portfolio spend, upcoming renewals, tier-jump warnings, and Connect-to-Forge readiness in one place.",
            specs: ["Portfolio overview", "Renewal calendar", "Spend & readiness tabs"]
          },
          {
            num: "02",
            short: "RBAC",
            color: "coral",
            status: "Implemented",
            title: "RBAC & Access Gate",
            subtitle: "Server-Side Permission Enforcement",
            body: "Every resolver checks Confluence Admin privileges and an explicit user allowlist on the server before returning billing data. Unauthorized users are blocked fail-closed.",
            specs: ["Admin permission check", "Explicit allowlist", "Fail-closed resolvers"]
          },
          {
            num: "03",
            short: "ENGINE",
            color: "blue",
            status: "Implemented",
            title: "Billing & Forecast Engine",
            subtitle: "CSV Parser & 12-Month Cost Model",
            body: "Ingests Atlassian billing CSV exports, normalizes monthly and annual cycles, detects upcoming user-tier jumps, and projects 12-month Marketplace spend.",
            specs: ["CSV billing parser", "Tier-jump detection", "12-month forecast"]
          },
          {
            num: "04",
            short: "FORGE",
            color: "violet",
            status: "Implemented",
            title: "Atlassian Forge Runtime",
            subtitle: "Node.js 22 Serverless Execution",
            body: "All parsing, forecasting, and access checks execute inside Atlassian's managed Forge runtime with no external backend, no third-party APIs, and no egress permissions in manifest.yml.",
            specs: ["Node.js 22 runtime", "Zero external egress", "Atlassian-hosted"]
          },
          {
            num: "05",
            short: "KVS",
            color: "emerald",
            status: "Implemented",
            title: "Tenant-Isolated Forge KVS",
            subtitle: "Persistent App Storage & Audit Trail",
            body: "Stores normalized app inventories, renewal schedules, alert thresholds, and admin change history directly inside encrypted, tenant-isolated Forge Key-Value Storage.",
            specs: ["Tenant-isolated KVS", "Inventory snapshots", "Audit history"]
          }
        ]
      },
      de: {
        scrollHint: "Scrollen zum Zusammensetzen & Prüfen",
        overview: {
          tag: "00 · EXPLOSIONSANSICHT",
          title: "App Command Center Architektur",
          body: "Fünf isolierte Ebenen in Atlassian Forge. Scrollen Sie nach unten, um den Stack zusammenzusetzen und jede Ebene einzeln zu prüfen.",
          specs: ["Keine externen Server", "Nativ in Confluence Cloud", "5 modulare Ebenen"]
        },
        assembled: {
          tag: "ZUSAMMENGESETZT · EINHEIT",
          title: "Innerhalb der Atlassian-Sicherheitsgrenze",
          body: "Alle fünf Ebenen laufen mandantenisoliert in einer Forge-App. CSV-Daten, Verlängerungen und Admin-Regeln verlassen Atlassian nie.",
          specs: ["Runs on Atlassian", "Kein Datenabfluss", "Weiter scrollen für Details"]
        },
        layers: [
          {
            num: "01",
            short: "UI",
            color: "amber",
            status: "Implementiert",
            title: "Confluence Global UI",
            subtitle: "React + Custom UI Dashboard",
            body: "Eine zentrale Confluence-Seite statt verteilter Tabellen. Admins sehen Ausgaben, Verlängerungen, Tier-Sprünge und Forge-Readiness an einem Ort.",
            specs: ["Portfolio-Übersicht", "Verlängerungs-Kalender", "Kosten & Readiness"]
          },
          {
            num: "02",
            short: "RBAC",
            color: "coral",
            status: "Implementiert",
            title: "RBAC & Zugriffsprüfung",
            subtitle: "Serverseitige Rechteprüfung",
            body: "Jeder Resolver prüft serverseitig Confluence-Admin-Rechte und eine explizite Allowlist, bevor Abrechnungsdaten geladen werden.",
            specs: ["Admin-Prüfung", "Explizite Allowlist", "Fail-Closed"]
          },
          {
            num: "03",
            short: "ENGINE",
            color: "blue",
            status: "Implementiert",
            title: "Billing- & Prognose-Engine",
            subtitle: "CSV-Parser & 12-Monats-Modell",
            body: "Liest Atlassian-Billing-CSVs ein, vereinheitlicht Abrechnungszyklen, erkennt kommende Nutzer-Tier-Sprünge und berechnet 12-Monats-Prognosen.",
            specs: ["CSV-Parser", "Tier-Sprung-Warnung", "12-Monats-Prognose"]
          },
          {
            num: "04",
            short: "FORGE",
            color: "violet",
            status: "Implementiert",
            title: "Atlassian Forge Runtime",
            subtitle: "Node.js 22 Serverless",
            body: "Parsing, Prognosen und Zugriffskontrollen laufen vollständig in Atlassians Forge-Runtime ohne externes Backend und ohne Egress-Berechtigungen.",
            specs: ["Node.js 22 Runtime", "Kein externer Egress", "Atlassian-hosted"]
          },
          {
            num: "05",
            short: "KVS",
            color: "emerald",
            status: "Implementiert",
            title: "Mandantenisolierter Forge KVS",
            subtitle: "App-Speicher & Audit-Verlauf",
            body: "Speichert App-Inventare, Verlängerungstermine, Schwellenwerte und Änderungsverläufe direkt im verschlüsselten Forge Key-Value Store.",
            specs: ["Mandantenisoliert", "Inventar-Snapshots", "Audit-Verlauf"]
          }
        ]
      },
      it: {
        scrollHint: "Scorri per assemblare e ispezionare",
        overview: {
          tag: "00 · VISTA ESPLOSA",
          title: "Architettura App Command Center",
          body: "Cinque livelli isolati dentro Atlassian Forge. Scorri verso il basso per assemblare lo stack e poi esaminare ogni singolo livello.",
          specs: ["Zero server esterni", "Nativo Confluence Cloud", "5 livelli modulari"]
        },
        assembled: {
          tag: "ASSEMBLATO · APP UNICA",
          title: "Dentro il perimetro Atlassian",
          body: "Tutti e cinque i livelli girano in un'unica app Forge isolata per tenant. CSV, rinnovi e controlli admin non lasciano mai Atlassian.",
          specs: ["Runs on Atlassian", "Zero egress esterno", "Scorri per i dettagli"]
        },
        layers: [
          {
            num: "01",
            short: "UI",
            color: "amber",
            status: "Implementato",
            title: "Confluence Global UI",
            subtitle: "Dashboard React + Custom UI",
            body: "Un'unica pagina Confluence al posto di fogli sparsi. Gli admin vedono spesa, rinnovi, salti di fascia e stato Connect-to-Forge in un solo punto.",
            specs: ["Vista portfolio", "Calendario rinnovi", "Spesa e readiness"]
          },
          {
            num: "02",
            short: "RBAC",
            color: "coral",
            status: "Implementato",
            title: "RBAC & Controllo Accessi",
            subtitle: "Verifica permessi lato server",
            body: "Ogni resolver verifica lato server i permessi admin Confluence e una allowlist esplicita prima di esporre i dati di fatturazione.",
            specs: ["Check admin", "Allowlist esplicita", "Fail-closed"]
          },
          {
            num: "03",
            short: "ENGINE",
            color: "blue",
            status: "Implementato",
            title: "Motore Billing & Previsioni",
            subtitle: "Parser CSV & Modello 12 Mesi",
            body: "Importa i CSV di fatturazione Atlassian, normalizza i cicli mensili e annuali, segnala i salti di fascia utenti e stima la spesa a 12 mesi.",
            specs: ["Parser CSV", "Avvisi salto fascia", "Previsione 12 mesi"]
          },
          {
            num: "04",
            short: "FORGE",
            color: "violet",
            status: "Implementato",
            title: "Runtime Atlassian Forge",
            subtitle: "Esecuzione Serverless Node.js 22",
            body: "Parsing, calcoli e permessi girano interamente nel runtime Forge gestito da Atlassian, senza backend esterni né permessi di egress.",
            specs: ["Runtime Node.js 22", "Zero egress esterno", "Ospitato su Atlassian"]
          },
          {
            num: "05",
            short: "KVS",
            color: "emerald",
            status: "Implementato",
            title: "Forge KVS Isolato per Tenant",
            subtitle: "Storage Persistente & Audit Log",
            body: "Salva inventari app, scadenze di rinnovo, soglie di alert e storico modifiche direttamente nel Key-Value Storage cifrato di Forge.",
            specs: ["KVS isolato", "Snapshot inventario", "Storico audit"]
          }
        ]
      }
    }
  };

  /* Unique internal schematic for each software layer */
  const LAYER_SCHEMATICS = [
    /* 01: UI Dashboard */
    `<div class="plate-ui-row"><span class="p-bar w60"></span><span class="p-pill"></span></div>
     <div class="plate-ui-grid"><div class="p-tile"></div><div class="p-tile"></div><div class="p-tile"></div></div>
     <div class="plate-ui-chart"><span style="height:42%"></span><span style="height:68%"></span><span style="height:55%"></span><span style="height:88%"></span><span style="height:74%"></span></div>`,
    /* 02: RBAC Gate */
    `<div class="plate-gate-row"><span class="p-lock">RBAC</span><span class="p-bar w50"></span><span class="p-ok">ALLOW</span></div>
     <div class="plate-gate-row"><span class="p-lock">ADMIN</span><span class="p-bar w40"></span><span class="p-ok">VERIFIED</span></div>
     <div class="plate-gate-row dim"><span class="p-lock">ANON</span><span class="p-bar w30"></span><span class="p-deny">DENY</span></div>`,
    /* 03: Forecast Engine */
    `<div class="plate-flow"><span>CSV</span><i></i><span>PARSE</span><i></i><span>TIER</span><i></i><span>12M</span></div>
     <div class="plate-ui-chart blue"><span style="height:32%"></span><span style="height:48%"></span><span style="height:62%"></span><span style="height:92%"></span><span style="height:96%"></span></div>`,
    /* 04: Forge Runtime */
    `<div class="plate-runtime-box"><span>FORGE · NODE 22</span><span class="p-badge">0 EGRESS</span></div>
     <div class="plate-ui-row"><span class="p-bar w40"></span><span class="p-bar w30"></span></div>
     <div class="plate-ui-row"><span class="p-bar w60"></span></div>`,
    /* 05: Forge KVS */
    `<div class="plate-kvs-row"><span>kvs:apps/snapshot</span><span class="p-bar w30"></span></div>
     <div class="plate-kvs-row"><span>kvs:renewals/90d</span><span class="p-bar w40"></span></div>
     <div class="plate-kvs-row"><span>kvs:audit/log</span><span class="p-bar w50"></span></div>`
  ];

  let activeCleanup = null;

  function renderArchitectureShowcase(slug) {
    const raw = ARCH_DATA[slug];
    if (!raw) return "";
    const lang = window.SharedUI ? window.SharedUI.getLang() : "en";
    const data = raw[lang] || raw.en;

    const platesHtml = data.layers
      .map(
        (layer, idx) => `
        <div class="arch-plate color-${layer.color}" data-plate-idx="${idx}">
          <div class="arch-plate-head">
            <span class="mono arch-plate-num">${layer.num}</span>
            <span class="arch-plate-name">${layer.title}</span>
            <span class="mono arch-plate-code">${layer.short}</span>
          </div>
          <div class="arch-plate-body">
            ${LAYER_SCHEMATICS[idx] || ""}
          </div>
        </div>`
      )
      .join("");

    const navSteps = [
      { key: "overview", label: "00", targetP: 0.02 },
      { key: "assembled", label: "FIT", targetP: 0.30 },
      ...data.layers.map((l, i) => ({
        key: `layer-${i}`,
        label: l.num,
        targetP: 0.42 + i * 0.125
      }))
    ];

    const railHtml = navSteps
      .map(
        (s, i) =>
          `<button type="button" class="arch-rail-dot mono${i === 0 ? " is-active" : ""}" data-arch-jump="${s.targetP.toFixed(3)}" data-arch-step="${i}" aria-label="Jump to stage ${s.label}">${s.label}</button>`
      )
      .join("");

    return `
      <section id="cs-arch-scroll" class="arch-scroll-section" aria-label="Interactive Software Architecture Breakdown">
        <div class="arch-sticky-stage">
          <div class="arch-stage-card surface-card">
            <div class="arch-stage-top">
              <div class="mono arch-stage-label">INTERACTIVE ARCHITECTURE &middot; APP COMMAND CENTER</div>
              <div class="mono arch-scroll-hint" id="arch-scroll-hint">${data.scrollHint} &darr;</div>
            </div>

            <div class="arch-stage-grid">
              <!-- Left/Center: 3D Isometric Exploded Software Stack -->
              <div class="arch-viewport">
                <div class="arch-beam" id="arch-beam" aria-hidden="true"></div>
                <div class="arch-lock-ring" id="arch-lock-ring" aria-hidden="true"></div>
                <div class="arch-stack" id="arch-stack">
                  ${platesHtml}
                </div>
              </div>

              <!-- Right: Synchronized Narrative & Step Rail -->
              <div class="arch-inspector">
                <div class="arch-rail" role="tablist" aria-label="Architecture stages">
                  <div class="arch-rail-track"><div class="arch-rail-fill" id="arch-rail-fill"></div></div>
                  <div class="arch-rail-dots">${railHtml}</div>
                </div>

                <div class="arch-narrative" id="arch-narrative">
                  <div class="mono arch-narr-tag" id="arch-narr-tag">${data.overview.tag}</div>
                  <h3 class="arch-narr-title" id="arch-narr-title">${data.overview.title}</h3>
                  <div class="arch-narr-sub" id="arch-narr-sub"></div>
                  <p class="arch-narr-body" id="arch-narr-body">${data.overview.body}</p>
                  <div class="chip-row arch-narr-specs" id="arch-narr-specs">
                    ${data.overview.specs.map((sp) => `<span class="chip">${sp}</span>`).join("")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>`;
  }

  function mountArchitectureShowcase(slug) {
    if (typeof activeCleanup === "function") {
      activeCleanup();
      activeCleanup = null;
    }

    const raw = ARCH_DATA[slug];
    const section = document.getElementById("cs-arch-scroll");
    if (!raw || !section) return;

    const lang = window.SharedUI ? window.SharedUI.getLang() : "en";
    const data = raw[lang] || raw.en;
    const plates = Array.from(section.querySelectorAll(".arch-plate"));
    const stack = document.getElementById("arch-stack");
    const beam = document.getElementById("arch-beam");
    const lockRing = document.getElementById("arch-lock-ring");
    const railFill = document.getElementById("arch-rail-fill");
    const railDots = Array.from(section.querySelectorAll(".arch-rail-dot"));
    const tagEl = document.getElementById("arch-narr-tag");
    const titleEl = document.getElementById("arch-narr-title");
    const subEl = document.getElementById("arch-narr-sub");
    const bodyEl = document.getElementById("arch-narr-body");
    const specsEl = document.getElementById("arch-narr-specs");
    const narrativeBox = document.getElementById("arch-narrative");

    const reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let currentStepIdx = -1;

    function updateNarrative(stepIdx) {
      if (stepIdx === currentStepIdx) return;
      currentStepIdx = stepIdx;

      railDots.forEach((btn, i) => btn.classList.toggle("is-active", i === stepIdx));

      let item;
      let accentClass = "accent-amber";
      if (stepIdx === 0) {
        item = data.overview;
      } else if (stepIdx === 1) {
        item = data.assembled;
        accentClass = "accent-emerald";
      } else {
        const layer = data.layers[Math.min(data.layers.length - 1, stepIdx - 2)];
        item = {
          tag: `${layer.num} / 05 · ${layer.status.toUpperCase()}`,
          title: layer.title,
          subtitle: layer.subtitle,
          body: layer.body,
          specs: layer.specs
        };
        accentClass = `accent-${layer.color}`;
      }

      tagEl.className = `mono arch-narr-tag ${accentClass}`;
      tagEl.textContent = item.tag;
      titleEl.textContent = item.title;
      subEl.textContent = item.subtitle || "";
      subEl.style.display = item.subtitle ? "block" : "none";
      bodyEl.textContent = item.body;
      specsEl.innerHTML = item.specs.map((sp) => `<span class="chip">${sp}</span>`).join("");

      if (!reduceMotion && window.anime && typeof window.anime.animate === "function") {
        try {
          window.anime.animate(narrativeBox, {
            opacity: [0.35, 1],
            translateY: [8, 0],
            duration: 240,
            ease: "outCubic"
          });
        } catch (_) {}
      }
    }

    function smoothstep(edge0, edge1, x) {
      const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
      return t * t * (3 - 2 * t);
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function bellCurve(center, halfWidth, x) {
      const d = Math.abs(x - center);
      if (d >= halfWidth) return 0;
      const u = 1 - d / halfWidth;
      /* Smooth cosine-like peak (C1 continuous at center and edges) */
      return u * u * (3 - 2 * u);
    }

    function applyProgress(p) {
      const clamped = Math.max(0, Math.min(1, p));
      if (railFill) railFill.style.width = `${(clamped * 100).toFixed(2)}%`;

      const isMobile = window.innerWidth <= 860;
      const explodedGap = isMobile ? 42 : 66;
      const assembledGap = isMobile ? 10 : 14;

      /* Layer focus centers across [0.30..0.98] */
      const centers = [0.42, 0.545, 0.67, 0.795, 0.92];
      const halfSpan = 0.115;

      /* Continuous narrative step index (matches nearest peak) */
      let stepIdx = 0;
      if (clamped < 0.18) {
        stepIdx = 0;
      } else if (clamped < 0.34) {
        stepIdx = 1;
      } else {
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < centers.length; i++) {
          const d = Math.abs(clamped - centers[i]);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        }
        stepIdx = 2 + best;
      }
      updateNarrative(stepIdx);

      /* Phase weights (100% continuous, zero cliff edges) */
      const assembleT = smoothstep(0.06, 0.28, clamped);      /* 0 = exploded, 1 = assembled */
      const inspectT = smoothstep(0.30, 0.40, clamped);       /* 0 = assembled stack, 1 = layer inspection mode */

      /* Camera glides smoothly from wide exploded isometric -> tighter assembled -> open inspection angle */
      const rotX = lerp(lerp(56, 50, assembleT), 45, inspectT);
      const rotZ = lerp(lerp(-34, -30, assembleT), -25, inspectT);
      stack.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;

      if (beam) {
        const beamOp = lerp(lerp(0.95, 0.18, assembleT), 0.14, inspectT);
        beam.style.opacity = beamOp.toFixed(3);
      }

      /* Soft lock pulse centered right around assembly completion (p = 0.28) */
      if (lockRing) {
        const pulse = bellCurve(0.28, 0.055, clamped);
        lockRing.style.opacity = (pulse * 0.85).toFixed(3);
        lockRing.style.transform = `translate(-50%, -50%) scale(${lerp(0.84, 1.18, pulse).toFixed(3)})`;
      }

      /* Compute continuous active layer center index for smooth parting */
      const continuousIdx = Math.max(0, Math.min(4, (clamped - centers[0]) / (centers[1] - centers[0])));

      plates.forEach((plate, i) => {
        /* 1. Base exploded -> assembled pose */
        const stackOffset = 2 - i; /* 0 (top) = +2, 4 (bottom) = -2 */
        const baseGap = lerp(explodedGap, assembledGap, assembleT);
        const baseX = (1 - assembleT) * (i - 2) * (isMobile ? 4 : 8);
        const baseZ = stackOffset * baseGap;

        /* 2. Continuous inspection pose */
        const focus = inspectT * bellCurve(centers[i], halfSpan, clamped);
        /* For the last layer, hold it elevated through p = 1.0 so it doesn't drop right before exiting */
        const holdLast = i === 4 ? inspectT * smoothstep(centers[4] - 0.05, centers[4], clamped) : 0;
        const w = Math.max(focus, holdLast);

        const delta = i - continuousIdx;
        /* Part non-focused plates smoothly above/below the sweeping focus plane */
        const partSign = Math.tanh(delta * 2.2);
        const dimZ = partSign * -(isMobile ? 54 : 84) - delta * (isMobile ? 10 : 14);
        const dimX = isMobile ? -8 : -16;

        const targetFocusX = isMobile ? 16 : 38;
        const targetFocusZ = isMobile ? 32 : 52;

        const inspectX = lerp(dimX, targetFocusX, w);
        const inspectZ = lerp(dimZ, targetFocusZ, w);
        const inspectScale = lerp(0.94, 1.065, w);
        const inspectOp = lerp(0.18, 1.0, w);

        /* Blend smoothly between base assembled stack and inspection mode */
        const x = lerp(baseX, inspectX, inspectT);
        const z = lerp(baseZ, inspectZ, inspectT);
        const sc = lerp(1.0, inspectScale, inspectT);
        const op = lerp(1.0, inspectOp, inspectT);

        plate.style.transform = `translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) scale(${sc.toFixed(4)})`;
        plate.style.opacity = op.toFixed(3);
        plate.style.zIndex = String(Math.round(10 + w * 20 - Math.abs(delta)));

        const focusedNow = w > 0.55;
        plate.classList.toggle("is-focused", focusedNow);
        plate.classList.toggle("is-dimmed", inspectT > 0.5 && w < 0.25);
      });
    }

    if (reduceMotion) {
      section.classList.add("is-reduced-motion");
      applyProgress(0.02);
      const onClick = (e) => {
        const btn = e.target.closest("[data-arch-jump]");
        if (!btn) return;
        applyProgress(Number(btn.dataset.archJump || 0));
      };
      section.addEventListener("click", onClick);
      activeCleanup = () => section.removeEventListener("click", onClick);
      return;
    }

    /* Frame-rate-independent exponential smoothing (silky on 60Hz & 120Hz displays) */
    let targetP = 0;
    let smoothP = 0;
    let rafId = 0;
    let lastTime = 0;

    function computeScrollProgress() {
      const rect = section.getBoundingClientRect();
      const scrollRange = Math.max(1, section.offsetHeight - window.innerHeight);
      const scrolled = -rect.top;
      return Math.max(0, Math.min(1, scrolled / scrollRange));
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

      /* Exponential damping k = 8.5 gives weighted, cinema-smooth glide */
      const alpha = 1 - Math.exp(-8.5 * dt);
      smoothP += diff * alpha;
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

    function onClick(e) {
      const btn = e.target.closest("[data-arch-jump]");
      if (!btn) return;
      const p = Number(btn.dataset.archJump || 0);
      const top = section.getBoundingClientRect().top + window.scrollY;
      const scrollRange = Math.max(1, section.offsetHeight - window.innerHeight);
      window.scrollTo({ top: top + p * scrollRange, behavior: "smooth" });
    }

    targetP = computeScrollProgress();
    smoothP = targetP;
    applyProgress(smoothP);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    section.addEventListener("click", onClick);

    activeCleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      section.removeEventListener("click", onClick);
    };
  }

  window.ArchitectureScroll = {
    hasData: (slug) => Boolean(ARCH_DATA[slug]),
    render: renderArchitectureShowcase,
    mount: mountArchitectureShowcase
  };
})();
