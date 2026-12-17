/* =========================================================================
   CASE STUDIES REGISTRY (EN + DE + IT)
   Rendered on index.html (max 2 featured), case-studies.html (all),
   and case-study.html?slug=<slug> (10-part product & architecture deep dive).
   ========================================================================= */
window.CASE_STUDIES_DATA = [
  {
    slug: "app-command-center",
    featuredOnHome: true,
    category: "confluence",
    platform: "Confluence Cloud · Forge",
    badge: "CASE STUDY 01 · CONFLUENCE CLOUD · FINOPS",
    badgeClass: "tag-atlassian",
    title: "App Command Center for Confluence Cloud",
    shortDesc:
      "Designing and shipping a zero-egress Atlassian Forge FinOps workbench to track Marketplace app spend, Australia/Sydney renewal rollovers, 12-month tier-jump forecasts, and role-based executive visibility.",
    tagline:
      "From scattered renewal spreadsheets to a single, zero-egress FinOps command center natively inside Confluence Cloud.",
    readingTime: "8 min read",
    role: "Product Manager, Architect & Forge Developer",
    timeline: "Discovery → Production (forgeshowcase.atlassian.net)",
    relatedAppSlug: "confluence-command-center",
    screenshot: "assets/screenshots/confluence-command-center.png",
    screenshotCaption:
      "App Command Center Global Page showing FinOps KPI summary cards, 12-month spend forecast chart, category breakdown, and upcoming Marketplace renewals.",
    chips: ["Product Discovery", "Atlassian Forge", "FinOps & Licensing", "RBAC & Zero Egress"],
    telemetry: [
      { label: "Platform", value: "Confluence Cloud (Global Page & Macro)" },
      { label: "Role", value: "Product, UX & Full-Stack Forge Build" },
      { label: "Architecture", value: "Node.js 22 · React/TS · Forge KVS" },
      { label: "Security", value: "Zero External Egress · Server-Side RBAC" }
    ],
    sections: [
      {
        num: "01",
        id: "problem-discovery",
        title: "Problem Discovery",
        subtitle: "What operational problem motivated the application?",
        lead:
          "Organizations running 25–50+ Atlassian Marketplace apps routinely lose visibility over upcoming annual renewals, surprise seat-tier price jumps, overlapping tools, and Connect-to-Forge migration deadlines.",
        blocks: [
          {
            label: "Fragmented Ownership",
            body: "Billing CSVs live in Finance inboxes, license expiry dates sit in ad-hoc spreadsheets, and technical owners track Connect-to-Forge deprecation risk separately—leaving no single source of truth."
          },
          {
            label: "Renewal & Timezone Blind Spots",
            body: "Atlassian Marketplace licenses roll over at 00:00 Australia/Sydney time. European IT teams relying on local calendar reminders frequently discover renewals too late to renegotiate or cancel."
          },
          {
            label: "Hidden Tier-Jump Shocks",
            body: "As headcount approaches a Marketplace billing tier (e.g., 85 billable users approaching the 100-user tier), annual spend can jump 30–50% overnight without early warning in budget forecasts."
          },
          {
            label: "Noise vs. Sensitive Cost Data",
            body: "Free connectors clutter app lists alongside high-cost paid suites, while raw spend figures cannot simply be exposed on a public wiki page to every Confluence user."
          }
        ]
      },
      {
        num: "02",
        id: "product-vision",
        title: "Product Vision",
        subtitle: "What experience did we want to create?",
        lead:
          "Create a calm, executive-ready FinOps command center directly inside Confluence Cloud—where admins curate clean licensing data once, and leadership consumes live, trustworthy forecasts without ever leaving Atlassian.",
        highlights: [
          "Single Source of Truth inside Confluence: Replace static spreadsheets and email chains with a live Global Page and embeddable read-only Snapshot Macro.",
          "Zero-Egress by Design: Keep all billing data, cost centers, and access rules strictly inside Atlassian Forge KVS with no external servers or third-party data processors.",
          "Curated Signal Over Noise: Separate free connectors from paid FinOps spend via admin-curated visibility while keeping full inventory auditable.",
          "Zero-Friction Onboarding: Pre-populate a realistic 30-app IT company dataset on first install so stakeholders can evaluate the experience immediately before importing their own CSV."
        ]
      },
      {
        num: "03",
        id: "target-users",
        title: "Target Users",
        subtitle: "Who uses the product and what does each persona need?",
        lead:
          "The app serves four distinct enterprise personas with strict separation between administrative write control and read-only financial visibility.",
        personas: [
          {
            role: "Confluence & Jira Administrators",
            access: "Full Admin (Write)",
            need: "Import Marketplace CSVs without losing manual annotations, manage renewal alerts, configure table columns, and govern who can see spend data."
          },
          {
            role: "Application & Platform Managers",
            access: "Full Admin / Curated",
            need: "Track Connect-to-Forge migration readiness, spot overlapping tool categories (e.g., multiple diagramming apps), and assign app owners."
          },
          {
            role: "IT Ops, FinOps & Procurement",
            access: "Allowlisted Viewer (Read + Export)",
            need: "Inspect 12-month cash-flow projections, anticipate upcoming user-tier price jumps, and export clean CSV reports by cost center."
          },
          {
            role: "Executive & Budget Stakeholders",
            access: "Snapshot Macro (Read-Only)",
            need: "View a compact, always-current summary of total annual spend and upcoming 30/60/90-day renewals embedded directly on Confluence strategy pages."
          }
        ]
      },
      {
        num: "04",
        id: "requirements",
        title: "Requirements",
        subtitle: "Functional and non-functional requirements",
        lead:
          "Requirements were anchored on real enterprise governance reviews—balancing FinOps richness with strict Atlassian Cloud security expectations.",
        functional: [
          "Non-destructive CSV import/upsert that updates billing fields while preserving admin-curated visibility, owner, cost center, and notes.",
          "Automated daily renewal evaluation using 00:00 Australia/Sydney rollover logic with 90 / 60 / 30-day and expired thresholds.",
          "12-month forecasted spend model distinguishing monthly vs. annual renewals, annual-equivalent (10× monthly) hints, and seat-tier jump estimates.",
          "Curated visibility controls to hide free connectors from executive spend totals without deleting inventory records.",
          "Admin-configurable inventory table columns (Category, Platform, Billing Cycle, Billable Seats, Notes) persisted globally.",
          "Read-only Confluence Snapshot Macro for embedding live KPIs and upcoming renewals into existing wiki pages.",
          "Safe CSV export for Finance reconciliation and audit trails."
        ],
        nonFunctional: [
          "Data Residency & Zero Egress: 100% Atlassian Forge (Node.js 22) + Forge KVS (`storage:app`) with zero external outbound network calls.",
          "Server-Side Access Control: Every backend resolver enforces Confluence `administer` / admin-group checks or explicit user/group allowlists (`asUser`).",
          "Rename-Resilient Group Permissions: Group allowlists match by immutable Confluence group ID rather than display name.",
          "Data Safety on Reset & Re-Import: Invalid CSV dates keep stored dates with warnings; resetting app data preserves access rules and column layouts.",
          "Deterministic Math: Shared pure TypeScript forecast and rollover helpers tested independently of UI state."
        ]
      },
      {
        num: "05",
        id: "prioritisation",
        title: "Prioritisation",
        subtitle: "How MVP features were selected",
        lead:
          "Using an impact-vs-feasibility lens grounded in Atlassian platform realities, we focused the MVP on eliminating renewal misses and unlocking immediate stakeholder trust.",
        tiers: [
          {
            tier: "P0 · MVP Core (Shipped)",
            items: [
              "Non-destructive CSV upsert (chosen over waiting for a non-existent customer Marketplace Billing API).",
              "Sydney-timezone renewal countdowns & daily scheduled trigger (`daily-renewal-check`).",
              "12-month spend & tier-jump forecast dashboard with Recharts visualizations.",
              "Server-side RBAC (Confluence Admin + User/Group allowlist) — treated as P0 because Finance blocks tools that expose spend to all users.",
              "First-install 30-app seed dataset (`avi:forge:installed:app`) for zero-friction evaluation."
            ]
          },
          {
            tier: "P1 · High-Leverage UX (Shipped)",
            items: [
              "Read-only Confluence Snapshot Macro for leadership pages.",
              "Curated visibility toggle separating 7 free connectors from 23 paid apps.",
              "Admin-configurable inventory table columns persisted across data resets."
            ]
          },
          {
            tier: "P2 · Deliberately Deferred (Post-MVP)",
            items: [
              "Automated Slack / Email / Jira ticket renewal escalations (deferred until core forecast accuracy and RBAC were validated).",
              "Multi-currency FX conversion and live Atlassian Org API seat-utilization sync."
            ]
          }
        ]
      },
      {
        num: "06",
        id: "ux-decisions",
        title: "UX Decisions",
        subtitle: "Navigation, dashboards, and user workflows",
        lead:
          "Every screen was designed around progressive disclosure: high-level financial health at the top, actionable renewal timelines in the middle, and governed administrative workflows neatly isolated.",
        blocks: [
          {
            label: "Executive Overview First",
            body: "The Global Page opens with scannable KPI tiles (annualized spend, active paid apps, renewals due in 30/60/90 days, tier-jump exposure) paired with a 12-month Recharts spend forecast and category distribution."
          },
          {
            label: "Curated, Customizable Inventory",
            body: "The inventory table pins 'App Name & Vendor' first while letting admins toggle and reorder extra columns (Category, Platform, Billing Cycle, Billable Seats, Notes) to match their internal FinOps review cadence."
          },
          {
            label: "Protected Admin Workflows",
            body: "CSV Import, Access Control (user & group picker), Table Columns, and History/Reset live under a dedicated 'Import & Settings' area visible only to Confluence admins—keeping viewer screens clutter-free."
          },
          {
            label: "In-Context Consumption & Graceful Denial",
            body: "Stakeholders who never open the Apps menu still get live metrics via the compact Snapshot Macro. Users without access see a clear, polite 'no access' state rather than broken charts or leaked metadata."
          }
        ]
      },
      {
        num: "07",
        id: "technical-constraints",
        title: "Technical Constraints",
        subtitle: "Forge capabilities and Atlassian APIs",
        lead:
          "Building natively on Atlassian Forge eliminates infrastructure overhead and external data egress, while introducing concrete platform boundaries that directly shaped the architecture.",
        constraints: [
          {
            constraint: "No Customer Marketplace Billing API",
            impact: "Atlassian does not expose a direct Forge API for customer billing records.",
            mitigation: "Designed a strict CSV parser, validator, and non-destructive upsert engine so admins can refresh billing exports in seconds without losing owners, cost centers, or notes."
          },
          {
            constraint: "Global Page Menu Visibility",
            impact: "`confluence:globalPage` entries appear in the Apps menu for every Confluence user.",
            mitigation: "Enforced server-side authorization (`asUser`) in every Forge resolver via `read:confluence-user` and `read:confluence-groups`, rendering a clean zero-leak 'no access' screen for unauthorized users."
          },
          {
            constraint: "People Search Scope & Major Versions",
            impact: "User picker calls (`GET /wiki/rest/api/search/user`) require `read:content-details:confluence`, and adding scopes triggers a Forge major version upgrade.",
            mitigation: "Minimized scopes to four strictly necessary permissions (`storage:app`, `read:confluence-user`, `read:confluence-groups`, `read:content-details:confluence`) and documented `--approve MAJOR_VERSION_RULE` + `--upgrade` procedures."
          },
          {
            constraint: "First-Time OAuth Consent Pop-Up",
            impact: "Each user must complete Atlassian's one-time 'Allow access' consent pop-up, which can be blocked in embedded webviews.",
            mitigation: "Documented browser guidance for onboarding and kept resolver auth errors explicit and recoverable."
          }
        ]
      },
      {
        num: "08",
        id: "validation",
        title: "Validation",
        subtitle: "Testing, feedback, and iterations",
        lead:
          "Validation combined deterministic unit testing on financial/date edge cases with hands-on admin walkthroughs in a live production Confluence Cloud environment.",
        blocks: [
          {
            label: "Automated Verification Gate",
            body: "Built a Vitest unit test suite and `npm run verify` gate validating backend + frontend TypeScript compilation, Australia/Sydney rollover boundary math, CSV non-destructive upsert rules, and RBAC evaluation."
          },
          {
            label: "Realistic Production Sandbox",
            body: "Deployed to `forgeshowcase.atlassian.net` with a 30-app dataset modeled on a 50–100 person IT company (23 paid apps, 7 free connectors, 85 billable users nearing the 100-user tier) to test visual hierarchy and chart readability."
          },
          {
            label: "Key Iteration 1 — Group-ID Allowlists",
            body: "Early RBAC feedback highlighted that Confluence group renames could silently revoke Finance access. We refactored access rules to persist immutable group IDs in `settings:access`."
          },
          {
            label: "Key Iteration 2 — Resilient Re-Imports & Columns",
            body: "Added non-destructive CSV warnings (retaining valid stored dates when an export has malformed cells) and admin-customizable table columns that survive full dataset resets."
          }
        ]
      },
      {
        num: "09",
        id: "roadmap",
        title: "Roadmap",
        subtitle: "Future improvements",
        lead:
          "With core FinOps visibility, forecasting, and RBAC proven in production, the roadmap focuses on proactive notifications and deeper Atlassian Org telemetry.",
        phases: [
          {
            horizon: "Now / Near-Term",
            items: [
              "Proactive renewal notifications: automated email, Slack/Teams webhook, or Jira task creation at 90 / 60 / 30-day thresholds.",
              "Multi-currency support (EUR / USD / AUD) with configurable budget FX rates."
            ]
          },
          {
            horizon: "Next / Mid-Term",
            items: [
              "Atlassian Org & User-Tier sync to compare active app usage against licensed seat tiers and flag underutilized add-ons.",
              "Structured Connect-to-Forge migration checklist per app with vendor target dates and risk status."
            ]
          },
          {
            horizon: "Later / Long-Term",
            items: [
              "Cross-product (Jira + JSM + Confluence) overlap detection to identify redundant diagramming, reporting, or checklist tools.",
              "Lightweight renewal approval workflow logging Finance & IT sign-off directly in Forge KVS."
            ]
          }
        ]
      },
      {
        num: "10",
        id: "success-metrics",
        title: "Success Metrics",
        subtitle: "How product success is measured",
        lead:
          "Success is measured across operational reliability, financial impact, and sustained governance adoption—not just raw page views.",
        metrics: [
          {
            category: "Operational Reliability",
            metric: "0 Missed Renewal Windows",
            target: "100% of paid Marketplace renewals reviewed ≥ 30 days before Australia/Sydney cutoff."
          },
          {
            category: "Admin Efficiency",
            metric: "< 15 min Monthly Reconciliation",
            target: "Reduce monthly CSV + Finance reconciliation from 2–4 hours of spreadsheet wrangling to a single upsert."
          },
          {
            category: "Financial Impact",
            metric: "5–15% Spend Optimization",
            target: "Reclaim budget from redundant/unused add-ons and surface 100% of seat-tier jumps ≥ 60 days ahead."
          },
          {
            category: "Stakeholder Adoption",
            metric: "Weekly FinOps & Macro Usage",
            target: "Active Snapshot Macro embeds on IT/Finance strategy pages plus consistent monthly CSV refresh cadence."
          }
        ]
      }
    ],
    i18n: {
      de: {
        badge: "FALLSTUDIE 01 · CONFLUENCE CLOUD · FINOPS",
        title: "App Command Center für Confluence Cloud",
        shortDesc:
          "Konzeption und Entwicklung einer Zero-Egress Atlassian-Forge-FinOps-Workbench für Marketplace-App-Kosten, Australia/Sydney-Verlängerungsfristen, 12-Monats-Tier-Jump-Prognosen und rollenbasierte Transparenz.",
        tagline:
          "Von verstreuten Verlängerungs-Tabellen zu einer zentralen Zero-Egress-FinOps-Steuerzentrale nativ in Confluence Cloud.",
        readingTime: "8 Min. Lesezeit",
        role: "Product Manager, Architekt & Forge-Entwickler",
        timeline: "Discovery → Produktion (forgeshowcase.atlassian.net)",
        screenshotCaption:
          "App Command Center Global Page mit FinOps-KPI-Karten, 12-Monats-Kostenprognose, Kategorie-Verteilung und anstehenden Marketplace-Verlängerungen.",
        telemetry: [
          { label: "Plattform", value: "Confluence Cloud (Global Page & Makro)" },
          { label: "Rolle", value: "Produkt, UX & Full-Stack Forge-Entwicklung" },
          { label: "Architektur", value: "Node.js 22 · React/TS · Forge KVS" },
          { label: "Sicherheit", value: "Zero External Egress · Server-Side RBAC" }
        ],
        sections: [
          {
            num: "01",
            id: "problem-discovery",
            title: "Problem Discovery",
            subtitle: "Welches operative Problem hat die Anwendung motiviert?",
            lead:
              "Unternehmen mit 25–50+ Atlassian-Marketplace-Apps verlieren regelmäßig den Überblick über Jahresverlängerungen, plötzliche Preissprünge bei User-Tiers, doppelte Tools und Connect-zu-Forge-Migrationsfristen.",
            blocks: [
              {
                label: "Fragmentierte Zuständigkeiten",
                body: "Abrechnungs-CSVs liegen in Finance-Postfächern, Ablaufdaten in Ad-hoc-Tabellen und technische Owner verfolgen Connect-zu-Forge-Risiken separat – es fehlt eine zentrale Single Source of Truth."
              },
              {
                label: "Verlängerungs- & Zeitzonen-Lücken",
                body: "Atlassian-Marketplace-Lizenzen laufen um 00:00 Uhr Australia/Sydney ab. Europäische IT-Teams mit lokalen Kalendererinnerungen bemerken Fristen oft zu spät für Neuverhandlungen oder Kündigungen."
              },
              {
                label: "Versteckte Tier-Jump-Schocks",
                body: "Nähert sich die Nutzerzahl einer Lizenzstufe (z. B. 85 von 100 Nutzern), können Jahreskosten über Nacht um 30–50 % steigen – ohne Frühwarnung in der Budgetplanung."
              },
              {
                label: "Rauschen vs. sensible Kostendaten",
                body: "Kostenlose Connectoren überladen App-Listen neben teuren Suiten, während reale Ausgabendaten nicht einfach öffentlich für alle Confluence-Nutzer sichtbar sein dürfen."
              }
            ]
          },
          {
            num: "02",
            id: "product-vision",
            title: "Produktvision",
            subtitle: "Welches Nutzungserlebnis sollte entstehen?",
            lead:
              "Eine ruhige, managementtaugliche FinOps-Steuerzentrale direkt in Confluence Cloud – in der Admins Lizenzdaten einmalig kuratieren und Entscheider verlässliche Live-Prognosen direkt im Atlassian-Ökosystem abrufen.",
            highlights: [
              "Single Source of Truth in Confluence: Ersetzt statische Tabellen und E-Mail-Ketten durch eine Live-Global-Page und ein einbettbares Snapshot-Makro.",
              "Zero-Egress by Design: Alle Abrechnungsdaten, Kostenstellen und Zugriffsregeln verbleiben strikt in Atlassian Forge KVS ohne externe Server.",
              "Signal statt Rauschen: Trennt kostenlose Connectoren über kuratierte Sichtbarkeit von bezahlten FinOps-Ausgaben bei voller Prüfbarkeit.",
              "Reibungsloses Onboarding: Ein vorbefüllter 30-App-Datensatz bei Erstinstallation erlaubt sofortige Evaluierung vor dem ersten eigenen CSV-Import."
            ]
          },
          {
            num: "03",
            id: "target-users",
            title: "Zielgruppen",
            subtitle: "Wer nutzt das Produkt und welche Anforderungen hat jede Rolle?",
            lead:
              "Die Anwendung bedient vier Enterprise-Personas mit klarer Trennung zwischen administrativen Schreibrechten und geschützter Lese-Transparenz.",
            personas: [
              {
                role: "Confluence- & Jira-Administratoren",
                access: "Vollzugriff Admin (Schreiben)",
                need: "Marketplace-CSVs importieren ohne manuelle Notizen zu verlieren, Renewal-Alerts steuern, Spalten konfigurieren und Zugriffsrechte verwalten."
              },
              {
                role: "Application- & Plattform-Manager",
                access: "Admin / Kuratiert",
                need: "Connect-zu-Forge-Migrationsstatus verfolgen, redundante Tool-Kategorien erkennen und klare App-Owner zuweisen."
              },
              {
                role: "IT Ops, FinOps & Einkauf",
                access: "Allowlist-Viewer (Lesen + Export)",
                need: "12-Monats-Cashflow-Prognosen prüfen, bevorstehende Tier-Jumps frühzeitig erkennen und saubere CSV-Berichte pro Kostenstelle exportieren."
              },
              {
                role: "Management & Budgetverantwortliche",
                access: "Snapshot-Makro (Nur Lesen)",
                need: "Kompakte, stets aktuelle Zusammenfassung von Jahresausgaben und 30/60/90-Tage-Verlängerungen direkt auf Confluence-Strategieseiten."
              }
            ]
          },
          {
            num: "04",
            id: "requirements",
            title: "Anforderungen",
            subtitle: "Funktionale und nicht-funktionale Anforderungen",
            lead:
              "Alle Anforderungen orientieren sich an realen Enterprise-Governance-Reviews und verbinden FinOps-Tiefe mit strikten Atlassian-Cloud-Sicherheitsvorgaben.",
            functional: [
              "Nicht-destruktiver CSV-Import/-Upsert, der Abrechnungsfelder aktualisiert und kuratierte Sichtbarkeit, Owner, Kostenstelle und Notizen bewahrt.",
              "Tägliche automatische Laufzeitprüfung nach 00:00 Australia/Sydney mit 90-/60-/30-Tage- und Abgelaufen-Schwellenwerten.",
              "12-Monats-Ausgabenprognose für monatliche vs. jährliche Verlängerungen, 10×-Monats-Jahresäquivalent und Tier-Jump-Schätzungen.",
              "Kuratierte Sichtbarkeit, um kostenlose Connectoren aus Management-Summen auszublenden, ohne Inventardaten zu löschen.",
              "Admin-konfigurierbare Tabellenspalten (Kategorie, Plattform, Abrechnungszyklus, Sitze, Notizen) mit globaler Persistenz.",
              "Schreibgeschütztes Confluence-Snapshot-Makro für Live-KPIs auf bestehenden Wiki-Seiten.",
              "Sicherer CSV-Export für Finance-Abstimmung und Audit-Trails."
            ],
            nonFunctional: [
              "Datenresidenz & Zero Egress: 100 % Atlassian Forge (Node.js 22) + Forge KVS (`storage:app`) ohne externe Netzwerkaufrufe.",
              "Serverseitige Zugriffskontrolle: Jeder Backend-Resolver prüft Confluence-Admin-Rechte oder explizite Benutzer-/Gruppen-Allowlists (`asUser`).",
              "Umbenennungssichere Gruppenrechte: Gruppen-Allowlists referenzieren unveränderliche Confluence-Gruppen-IDs statt Anzeigenamen.",
              "Datensicherheit bei Reset & Re-Import: Fehlerhafte CSV-Daten behalten gespeicherte Werte mit Warnung; Daten-Resets bewahren Zugriffsregeln und Spaltenlayouts.",
              "Deterministische Logik: Reine TypeScript-Helfer für Prognosen und Sydney-Rollover, unabhängig vom UI getestet."
            ]
          },
          {
            num: "05",
            id: "prioritisation",
            title: "Priorisierung",
            subtitle: "Wie die MVP-Funktionen ausgewählt wurden",
            lead:
              "Mit Fokus auf Wirkung vs. Plattform-Machbarkeit konzentrierte sich das MVP darauf, verpasste Verlängerungen zu eliminieren und sofortiges Vertrauen bei IT und Finance zu schaffen.",
            tiers: [
              {
                tier: "P0 · MVP-Kern (Umgesetzt)",
                items: [
                  "Nicht-destruktiver CSV-Upsert (statt auf eine nicht existierende Marketplace-Billing-API zu warten).",
                  "Sydney-Zeitzonen-Countdowns & täglicher Scheduled Trigger (`daily-renewal-check`).",
                  "12-Monats-Ausgaben- & Tier-Jump-Dashboard mit Recharts-Visualisierungen.",
                  "Serverseitiges RBAC (Confluence-Admin + Benutzer-/Gruppen-Allowlist) – als P0 eingestuft, da Finance offene Kostendaten blockiert.",
                  "30-App-Startdatensatz (`avi:forge:installed:app`) für sofortige Evaluierung."
                ]
              },
              {
                tier: "P1 · Hoher UX-Hebel (Umgesetzt)",
                items: [
                  "Schreibgeschütztes Confluence-Snapshot-Makro für Management-Seiten.",
                  "Sichtbarkeits-Schalter zur Trennung von 7 kostenlosen Connectoren und 23 bezahlten Apps.",
                  "Konfigurierbare Inventar-Spalten, die auch nach einem Daten-Reset erhalten bleiben."
                ]
              },
              {
                tier: "P2 · Bewusst verschoben (Post-MVP)",
                items: [
                  "Automatisierte Slack-/E-Mail-/Jira-Ticket-Eskalationen bei anstehenden Verlängerungen.",
                  "Mehrwährungs-FX-Umrechnung und Live-Synchronisation der Atlassian-Org-API."
                ]
              }
            ]
          },
          {
            num: "06",
            id: "ux-decisions",
            title: "UX-Entscheidungen",
            subtitle: "Navigation, Dashboards und Workflows",
            lead:
              "Jede Ansicht folgt dem Prinzip Progressive Disclosure: finanzielle Kennzahlen oben, konkrete Verlängerungs-Timelines in der Mitte und geschützte Admin-Workflows klar getrennt.",
            blocks: [
              {
                label: "Management-Übersicht zuerst",
                body: "Die Global Page startet mit kompakten KPI-Karten (Jahresausgaben, aktive Apps, Verlängerungen in 30/60/90 Tagen, Tier-Jump-Risiko) samt 12-Monats-Prognose und Kategorie-Verteilung."
              },
              {
                label: "Kuratiertes, anpassbares Inventar",
                body: "Die Tabelle fixiert 'App Name & Vendor' links und erlaubt Admins das Ein-/Ausblenden sowie Umsortieren zusätzlicher Spalten passend zum internen FinOps-Prozess."
              },
              {
                label: "Geschützte Admin-Workflows",
                body: "CSV-Import, Zugriffskontrolle (Benutzer- & Gruppen-Picker), Tabellenspalten und Reset liegen gebündelt unter 'Import & Settings' – ausschließlich für Confluence-Admins sichtbar."
              },
              {
                label: "Kontextuelle Nutzung & saubere Sperre",
                body: "Stakeholder konsumieren Kennzahlen direkt über das Snapshot-Makro; Nutzer ohne Freigabe erhalten eine klare, datensichere Hinweis-Ansicht ohne Datenlecks."
              }
            ]
          },
          {
            num: "07",
            id: "technical-constraints",
            title: "Technische Rahmenbedingungen",
            subtitle: "Forge-Fähigkeiten und Atlassian-APIs",
            lead:
              "Die native Umsetzung auf Atlassian Forge eliminiert Serverbetrieb und externen Datenabfluss, bringt jedoch konkrete Plattformgrenzen mit sich, die das Design geprägt haben.",
            constraints: [
              {
                constraint: "Keine Kunden-Billing-API im Marketplace",
                impact: "Atlassian stellt keine direkte Forge-API für Kunden-Abrechnungsdaten bereit.",
                mitigation: "Aufbau eines validierten, nicht-destruktiven CSV-Upsert-Parsers, der Abrechnungsdaten in Sekunden aktualisiert und manuelle Pflege bewahrt."
              },
              {
                constraint: "Globale Sichtbarkeit im Apps-Menü",
                impact: "`confluence:globalPage`-Einträge erscheinen im Apps-Menü für alle Confluence-Nutzer.",
                mitigation: "Serverseitige Autorisierung (`asUser`) in jedem Resolver via `read:confluence-user` und `read:confluence-groups` mit sicherem 'Kein Zugriff'-Screen."
              },
              {
                constraint: "People-Search-Scope & Major Versions",
                impact: "Die Benutzersuche (`GET /wiki/rest/api/search/user`) erfordert `read:content-details:confluence`, und Scope-Änderungen lösen Major-Version-Upgrades aus.",
                mitigation: "Minimale Scopes auf vier notwendige Rechte begrenzt und `--approve MAJOR_VERSION_RULE` + `--upgrade` dokumentiert."
              },
              {
                constraint: "Einmaliger OAuth-Consent-Dialog",
                impact: "Jeder Nutzer muss einmalig Atlassians 'Zugriff erlauben'-Pop-up bestätigen, was in eingebetteten Webviews blockiert sein kann.",
                mitigation: "Browser-Hinweise im Onboarding ergänzt und klare, wiederherstellbare Auth-Fehlerzustände implementiert."
              }
            ]
          },
          {
            num: "08",
            id: "validation",
            title: "Validierung",
            subtitle: "Testing, Feedback und Iterationen",
            lead:
              "Die Validierung kombinierte deterministische Unit-Tests für Finanz- und Zeitzonen-Randfälle mit praxisnahen Admin-Walkthroughs auf einer produktiven Confluence-Cloud-Instanz.",
            blocks: [
              {
                label: "Automatisiertes Verify-Gate",
                body: "Vitest-Testsuite und `npm run verify` prüfen Backend-/Frontend-Typecheck, Australia/Sydney-Rollover-Grenzen, nicht-destruktiven CSV-Upsert und RBAC-Regeln."
              },
              {
                label: "Realistische Produktions-Sandbox",
                body: "Auf `forgeshowcase.atlassian.net` mit einem 30-App-Datensatz für ein 50–100-Personen-IT-Unternehmen (23 bezahlt, 7 kostenlos, 85 aktive Sitze vor der 100er-Stufe) verifiziert."
              },
              {
                label: "Iteration 1 — Gruppen-ID-Allowlists",
                body: "Admin-Feedback zeigte das Risiko umbenannter Confluence-Gruppen. Zugriffsregeln wurden auf unveränderliche Gruppen-IDs in `settings:access` umgestellt."
              },
              {
                label: "Iteration 2 — Robuste Re-Imports & Spalten",
                body: "Fehlertolerante Datumsprüfungen bei CSV-Re-Imports sowie persistente Admin-Spaltenlayouts über Daten-Resets hinweg ergänzt."
              }
            ]
          },
          {
            num: "09",
            id: "roadmap",
            title: "Roadmap",
            subtitle: "Zukünftige Erweiterungen",
            lead:
              "Aufbauend auf der produktiven FinOps-Basis fokussiert die Roadmap auf proaktive Benachrichtigungen und tiefere Atlassian-Org-Telemetrie.",
            phases: [
              {
                horizon: "Kurzfristig (Now)",
                items: [
                  "Proaktive Renewal-Benachrichtigungen per E-Mail, Slack/Teams oder automatischem Jira-Ticket bei 90/60/30 Tagen.",
                  "Mehrwährungs-Unterstützung (EUR / USD / AUD) mit konfigurierbaren Budget-Wechselkursen."
                ]
              },
              {
                horizon: "Mittelfristig (Next)",
                items: [
                  "Atlassian-Org- & Lizenzstufen-Abgleich zur Erkennung ungenutzter Lizenzen.",
                  "Strukturierte Connect-zu-Forge-Migrations-Checkliste pro App mit Hersteller-Terminen."
                ]
              },
              {
                horizon: "Langfristig (Later)",
                items: [
                  "Produktübergreifende (Jira + JSM + Confluence) Redundanz-Analyse für überschneidende Tools.",
                  "Leichtgewichtiger Freigabe-Workflow für Verlängerungen mit Audit-Protokoll in Forge KVS."
                ]
              }
            ]
          },
          {
            num: "10",
            id: "success-metrics",
            title: "Erfolgsmetriken",
            subtitle: "Wie Produkterfolg gemessen wird",
            lead:
              "Der Erfolg wird anhand operativer Zuverlässigkeit, finanzieller Wirkung und nachhaltiger Governance-Nutzung gemessen.",
            metrics: [
              {
                category: "Operative Zuverlässigkeit",
                metric: "0 verpasste Fristen",
                target: "100 % aller bezahlten Marketplace-Verlängerungen ≥ 30 Tage vor dem Sydney-Stichtag geprüft."
              },
              {
                category: "Admin-Effizienz",
                metric: "< 15 Min. Monatsabgleich",
                target: "Reduzierung der monatlichen CSV-/Finance-Abstimmung von 2–4 Stunden Tabellenarbeit auf einen Upsert."
              },
              {
                category: "Finanzielle Wirkung",
                metric: "5–15 % Kostenoptimierung",
                target: "Einsparungen durch Abbau redundanter Apps und 100 % Früherkennung von Tier-Jumps ≥ 60 Tage vorher."
              },
              {
                category: "Stakeholder-Adoption",
                metric: "Wöchentliche Nutzung & Makros",
                target: "Aktive Snapshot-Makros auf IT-/Finance-Seiten sowie regelmäßiger monatlicher CSV-Refresh."
              }
            ]
          }
        ]
      },
      it: {
        badge: "CASE STUDY 01 · CONFLUENCE CLOUD · FINOPS",
        title: "App Command Center per Confluence Cloud",
        shortDesc:
          "Progettazione e rilascio di una workbench FinOps zero-egress su Atlassian Forge per monitorare costi Marketplace, scadenze sul fuso Australia/Sydney, previsioni a 12 mesi con salti di fascia e visibilità controllata.",
        tagline:
          "Da fogli di calcolo sparsi a un unico centro di controllo FinOps zero-egress nativamente dentro Confluence Cloud.",
        readingTime: "8 min di lettura",
        role: "Product Manager, Architetto & Sviluppatore Forge",
        timeline: "Discovery → Produzione (forgeshowcase.atlassian.net)",
        screenshotCaption:
          "Global Page di App Command Center con KPI FinOps, grafico previsionale di spesa a 12 mesi, distribuzione per categoria e rinnovi Marketplace imminenti.",
        telemetry: [
          { label: "Piattaforma", value: "Confluence Cloud (Global Page & Macro)" },
          { label: "Ruolo", value: "Prodotto, UX & Sviluppo Full-Stack Forge" },
          { label: "Architettura", value: "Node.js 22 · React/TS · Forge KVS" },
          { label: "Sicurezza", value: "Zero Egress Esterno · RBAC Lato Server" }
        ],
        sections: [
          {
            num: "01",
            id: "problem-discovery",
            title: "Problem Discovery",
            subtitle: "Quale problema operativo ha motivato l'applicazione?",
            lead:
              "Le organizzazioni con 25–50+ app Atlassian Marketplace perdono facilmente visibilità su rinnovi annuali, salti improvvisi di fascia utenti, strumenti duplicati e scadenze di migrazione Connect-to-Forge.",
            blocks: [
              {
                label: "Ownership Frammentata",
                body: "I CSV di fatturazione restano nelle email di Finance, le date di rinnovo in fogli sparsi e i rischi tecnici Connect-to-Forge in ticket separati — senza un'unica fonte di verità."
              },
              {
                label: "Scadenze e Fuso Orario Sydney",
                body: "Le licenze Atlassian Marketplace scadono alle 00:00 ora di Australia/Sydney. I team europei con promemoria locali scoprono spesso i rinnovi troppo tardi per rinegoziare o disdire."
              },
              {
                label: "Shock da Salto di Fascia (Tier Jump)",
                body: "Quando il numero utenti si avvicina alla soglia successiva (es. 85 utenti verso la fascia 100), il costo annuo può crescere del 30–50% all'improvviso senza preavviso a budget."
              },
              {
                label: "Rumore vs. Dati Economici Sensibili",
                body: "I connettori gratuiti affollano le liste accanto alle app a pagamento, mentre i costi reali non possono essere esposti liberamente a tutti gli utenti Confluence."
              }
            ]
          },
          {
            num: "02",
            id: "product-vision",
            title: "Product Vision",
            subtitle: "Che esperienza volevamo creare?",
            lead:
              "Un centro di controllo FinOps chiaro e pronto per il management direttamente in Confluence Cloud — dove gli admin curano i dati una sola volta e gli stakeholder consultano previsioni affidabili senza uscire da Atlassian.",
            highlights: [
              "Unica Fonte di Verità in Confluence: Sostituisce fogli statici ed email con una Global Page live e una Snapshot Macro incorporabile in sola lettura.",
              "Zero-Egress by Design: Tutti i dati di spesa, centri di costo e regole di accesso restano in Atlassian Forge KVS senza server esterni.",
              "Segnale al Posto del Rumore: Separa i connettori gratuiti dalla spesa FinOps tramite visibilità curata dagli admin mantenendo l'inventario completo.",
              "Onboarding Immediato: Un dataset realistico da 30 app precaricato al primo avvio consente di valutare subito l'app prima di importare il proprio CSV."
            ]
          },
          {
            num: "03",
            id: "target-users",
            title: "Utenti Target",
            subtitle: "Chi utilizza il prodotto e di cosa ha bisogno ogni ruolo?",
            lead:
              "L'app serve quattro personas enterprise con netta separazione tra gestione amministrativa in scrittura e consultazione economica protetta.",
            personas: [
              {
                role: "Amministratori Confluence & Jira",
                access: "Admin Completo (Scrittura)",
                need: "Importare CSV Marketplace senza perdere note manuali, gestire gli avvisi di rinnovo, personalizzare le colonne e governare gli accessi."
              },
              {
                role: "Application & Platform Manager",
                access: "Admin / Curato",
                need: "Monitorare la migrazione Connect-to-Forge, individuare categorie duplicate (es. più tool di diagrammazione) e assegnare gli owner."
              },
              {
                role: "IT Ops, FinOps & Procurement",
                access: "Viewer Autorizzato (Lettura + Export)",
                need: "Analizzare le proiezioni di spesa a 12 mesi, anticipare i salti di fascia utenti ed esportare report CSV puliti per centro di costo."
              },
              {
                role: "Executive & Budget Stakeholder",
                access: "Snapshot Macro (Sola Lettura)",
                need: "Consultare un riepilogo compatto e aggiornato di spesa annua e rinnovi a 30/60/90 giorni direttamente sulle pagine strategiche Confluence."
              }
            ]
          },
          {
            num: "04",
            id: "requirements",
            title: "Requisiti",
            subtitle: "Requisiti funzionali e non funzionali",
            lead:
              "I requisiti riflettono le reali review di governance enterprise, bilanciando profondità FinOps e rigorosi criteri di sicurezza Atlassian Cloud.",
            functional: [
              "Import/upsert CSV non distruttivo che aggiorna i campi di fatturazione preservando visibilità, owner, centro di costo e note.",
              "Valutazione giornaliera automatica sul rollover 00:00 Australia/Sydney con soglie a 90 / 60 / 30 giorni e scadute.",
              "Modello previsionale a 12 mesi con distinzione mensile/annuale, stima annuale equivalente (10× mensile) e proiezione dei salti di fascia.",
              "Controlli di visibilità curata per escludere i connettori gratuiti dai totali executive senza cancellare l'inventario.",
              "Colonne tabella configurabili dagli admin (Categoria, Piattaforma, Ciclo, Posti, Note) salvate globalmente.",
              "Snapshot Macro in sola lettura per incorporare KPI live e rinnovi imminenti nelle pagine wiki esistenti.",
              "Esportazione CSV sicura per riconciliazione Finance e audit trail."
            ],
            nonFunctional: [
              "Residenza Dati & Zero Egress: 100% Atlassian Forge (Node.js 22) + Forge KVS (`storage:app`) senza chiamate esterne.",
              "Controllo Accessi Lato Server: Ogni resolver verifica permessi `administer` / gruppi admin o allowlist esplicite (`asUser`).",
              "Permessi Resilienti ai Rinominamenti: Le allowlist salvano l'ID immutabile del gruppo Confluence anziché il nome visualizzato.",
              "Sicurezza su Reset e Re-Import: Date CSV non valide mantengono il valore salvato con avviso; il reset dati preserva accessi e layout colonne.",
              "Logica Deterministica: Helper TypeScript puri per previsioni e rollover Sydney testati indipendentemente dalla UI."
            ]
          },
          {
            num: "05",
            id: "prioritisation",
            title: "Prioritizzazione",
            subtitle: "Come sono state selezionate le funzionalità MVP",
            lead:
              "Applicando un criterio impatto/fattibilità calato nei limiti della piattaforma Atlassian, l'MVP ha puntato a eliminare i rinnovi mancati e guadagnare subito la fiducia di IT e Finance.",
            tiers: [
              {
                tier: "P0 · Nucleo MVP (Rilasciato)",
                items: [
                  "Upsert CSV non distruttivo (scelto invece di attendere un'API di fatturazione Marketplace inesistente per i clienti).",
                  "Countdown sul fuso Sydney e trigger giornaliero schedulato (`daily-renewal-check`).",
                  "Dashboard previsionale a 12 mesi e tier-jump con grafici Recharts.",
                  "RBAC lato server (Admin Confluence + allowlist utenti/gruppi) — classificato P0 perché Finance blocca strumenti con costi visibili a tutti.",
                  "Dataset iniziale da 30 app (`avi:forge:installed:app`) per valutazione immediata."
                ]
              },
              {
                tier: "P1 · UX ad Alto Valore (Rilasciato)",
                items: [
                  "Confluence Snapshot Macro in sola lettura per pagine executive.",
                  "Toggle di visibilità per separare 7 connettori gratuiti da 23 app a pagamento.",
                  "Colonne inventario configurabili dagli admin e persistenti anche dopo reset dati."
                ]
              },
              {
                tier: "P2 · Rimandato Consapevolmente (Post-MVP)",
                items: [
                  "Notifiche automatiche di rinnovo via Slack / Email / ticket Jira.",
                  "Conversione multi-valuta FX e sincronizzazione live con Atlassian Org API."
                ]
              }
            ]
          },
          {
            num: "06",
            id: "ux-decisions",
            title: "Decisioni UX",
            subtitle: "Navigazione, dashboard e flussi utente",
            lead:
              "Ogni schermata segue il principio di progressive disclosure: salute finanziaria in alto, scadenze operative al centro e flussi amministrativi isolati con chiarezza.",
            blocks: [
              {
                label: "Panoramica Executive in Primo Piano",
                body: "La Global Page apre con KPI immediati (spesa annualizzata, app pagate attive, rinnovi a 30/60/90 giorni, esposizione tier-jump) affiancati dal grafico a 12 mesi e dalla ripartizione per categoria."
              },
              {
                label: "Inventario Curato e Personalizzabile",
                body: "La tabella blocca 'App Name & Vendor' in prima colonna e consente agli admin di attivare e riordinare le colonne extra in base ai processi FinOps aziendali."
              },
              {
                label: "Flussi Admin Protetti",
                body: "Import CSV, Controllo Accessi (picker utenti e gruppi), Colonne Tabella e Reset risiedono in 'Import & Settings', visibile solo agli admin Confluence per mantenere pulita la vista dei viewer."
              },
              {
                label: "Consultazione nel Contesto & Negazione Chiara",
                body: "Gli stakeholder leggono i dati dalla Snapshot Macro senza aprire il menu Apps; gli utenti non autorizzati ricevono uno stato 'nessun accesso' pulito e privo di leak."
              }
            ]
          },
          {
            num: "07",
            id: "technical-constraints",
            title: "Vincoli Tecnici",
            subtitle: "Capacità Forge e API Atlassian",
            lead:
              "Costruire nativamente su Atlassian Forge elimina server esterni ed egress dati, introducendo al contempo vincoli precisi che hanno guidato l'architettura.",
            constraints: [
              {
                constraint: "Assenza di API Billing Marketplace per Clienti",
                impact: "Atlassian non espone un'API Forge diretta per leggere i record di fatturazione lato cliente.",
                mitigation: "Realizzato un parser CSV con validazione e upsert non distruttivo per aggiornare i costi in pochi secondi senza perdere owner, centri di costo o note."
              },
              {
                constraint: "Visibilità Globale nel Menu Apps",
                impact: "Le voci `confluence:globalPage` compaiono nel menu Apps per tutti gli utenti Confluence.",
                mitigation: "Autorizzazione lato server (`asUser`) in ogni resolver tramite `read:confluence-user` e `read:confluence-groups`, con schermata 'no access' sicura."
              },
              {
                constraint: "Scope Ricerca Utenti & Major Version",
                impact: "La ricerca utenti (`GET /wiki/rest/api/search/user`) richiede `read:content-details:confluence` e ogni modifica agli scope genera una major version Forge.",
                mitigation: "Limitati gli scope ai 4 strettamente necessari e documentato il flusso `--approve MAJOR_VERSION_RULE` + `--upgrade`."
              },
              {
                constraint: "Pop-up di Consenso OAuth al Primo Accesso",
                impact: "Ogni utente deve confermare una volta il pop-up 'Allow access' di Atlassian, che può essere bloccato nei browser incorporati.",
                mitigation: "Documentate le istruzioni di onboarding e gestiti in modo chiaro e recuperabile gli stati di consenso."
              }
            ]
          },
          {
            num: "08",
            id: "validation",
            title: "Validazione",
            subtitle: "Test, feedback e iterazioni",
            lead:
              "La validazione ha combinato unit test deterministici sui casi limite finanziari/temporali con sessioni pratiche su un'istanza Confluence Cloud in produzione.",
            blocks: [
              {
                label: "Gate di Verifica Automatico",
                body: "Suite Vitest e comando `npm run verify` per validare typecheck backend/frontend, calcolo del rollover Australia/Sydney, regole di upsert CSV e autorizzazioni RBAC."
              },
              {
                label: "Sandbox di Produzione Realistica",
                body: "Distribuita su `forgeshowcase.atlassian.net` con dataset da 30 app (23 pagate, 7 gratuite, 85 utenti verso la fascia 100) per verificare gerarchia visiva e leggibilità dei grafici."
              },
              {
                label: "Iterazione 1 — Allowlist per Group ID",
                body: "Il feedback admin ha evidenziato il rischio di rinomina dei gruppi Confluence: le regole in `settings:access` sono state rifattorizzate su ID gruppo immutabili."
              },
              {
                label: "Iterazione 2 — Re-Import Resiliente & Colonne",
                body: "Introdotti warning non distruttivi sulle date CSV anomale e layout colonne persistenti anche in seguito a reset completo del dataset."
              }
            ]
          },
          {
            num: "09",
            id: "roadmap",
            title: "Roadmap",
            subtitle: "Miglioramenti futuri",
            lead:
              "Con visibilità FinOps, forecast e RBAC validati in produzione, la roadmap punta su notifiche proattive e telemetria Atlassian Org più profonda.",
            phases: [
              {
                horizon: "Breve Termine (Now)",
                items: [
                  "Notifiche proattive di rinnovo via email, Slack/Teams o creazione automatica di ticket Jira alle soglie 90/60/30 giorni.",
                  "Supporto multi-valuta (EUR / USD / AUD) con tassi FX configurabili per il budget."
                ]
              },
              {
                horizon: "Medio Termine (Next)",
                items: [
                  "Sincronizzazione Atlassian Org per confrontare utilizzo reale vs. fascia licenze e segnalare app sottoutilizzate.",
                  "Checklist strutturata di migrazione Connect-to-Forge per singola app con date target dei vendor."
                ]
              },
              {
                horizon: "Lungo Termine (Later)",
                items: [
                  "Analisi cross-prodotto (Jira + JSM + Confluence) per individuare sovrapposizioni tra app simili.",
                  "Flusso leggero di approvazione rinnovi con registro audit Finance & IT in Forge KVS."
                ]
              }
            ]
          },
          {
            num: "10",
            id: "success-metrics",
            title: "Metriche di Successo",
            subtitle: "Come misurare il successo del prodotto",
            lead:
              "Il successo viene misurato su affidabilità operativa, impatto economico e adozione continua della governance — non solo sulle visite pagina.",
            metrics: [
              {
                category: "Affidabilità Operativa",
                metric: "0 Scadenze Mancate",
                target: "100% dei rinnovi Marketplace a pagamento revisionati ≥ 30 giorni prima del cutoff Sydney."
              },
              {
                category: "Efficienza Admin",
                metric: "< 15 min Riconciliazione Mensile",
                target: "Ridurre il controllo mensile CSV + Finance da 2–4 ore di fogli manuali a un singolo upsert."
              },
              {
                category: "Impatto Economico",
                metric: "5–15% Ottimizzazione Spesa",
                target: "Recuperare budget da add-on ridondanti e intercettare il 100% dei salti di fascia ≥ 60 giorni prima."
              },
              {
                category: "Adozione Stakeholder",
                metric: "Uso Settimanale & Macro",
                target: "Snapshot Macro attive sulle pagine strategiche IT/Finance e refresh CSV mensile costante."
              }
            ]
          }
        ]
      }
    }
  }
];
