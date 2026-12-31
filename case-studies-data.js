/* =========================================================================
   CASE STUDIES REGISTRY (EN + DE + IT)
   3 Flagship Case Studies (Product Management, Enterprise Architecture,
   Operational Management) + 2 Technical Deep Dives.
   Explicitly separates Implemented vs. Prototype/Sandbox vs. Planned.
   ========================================================================= */
window.CASE_STUDIES_DATA = [
  /* =======================================================================
     FLAGSHIP 1: APP COMMAND CENTER (DEEP PRODUCT MANAGEMENT CASE STUDY)
     ======================================================================= */
  {
    slug: "app-command-center",
    flagship: true,
    featuredOnHome: true,
    category: "confluence",
    platform: "Confluence Cloud · Forge",
    focusArea: "Product Management · Discovery · UX · Architecture",
    badge: "FLAGSHIP 01 · PRODUCT MANAGEMENT & UX",
    badgeClass: "tag-atlassian",
    title: "App Command Center for Confluence Cloud",
    shortDesc:
      "Owning a FinOps product end-to-end—from renewal blind spots and persona pain points to MVP prioritisation, zero-egress Forge architecture, and honest validation.",
    tagline:
      "Turning fragmented Marketplace billing spreadsheets into a governed, zero-egress FinOps workbench natively inside Confluence Cloud.",
    readingTime: "9 min read",
    role: "Product Owner, UX & Forge Developer",
    timeline: "Discovery → Sandbox Production (forgeshowcase.atlassian.net)",
    relatedAppSlug: "confluence-command-center",
    screenshot: "assets/screenshots/confluence-command-center.webp",
    screenshotCaption:
      "App Command Center Global Page showing FinOps KPI summary cards, 12-month spend forecast, category distribution, and upcoming Marketplace renewals (populated with a 30-app IT company sample dataset).",
    chips: ["Product Discovery", "MVP Prioritisation", "UX & RBAC", "Atlassian Forge"],
    telemetry: [
      { label: "Focus", value: "Product Management · Discovery · UX · Architecture" },
      { label: "Platform", value: "Confluence Cloud (Global Page & Snapshot Macro)" },
      { label: "Architecture", value: "Forge Node.js 22 · React/TS · Forge KVS" },
      { label: "Maturity", value: "Implemented Showcase · Zero External Egress" }
    ],
    statusMatrix: {
      implemented: [
        "Confluence Global Page, read-only Snapshot Macro, and daily Sydney-rollover scheduled trigger.",
        "Non-destructive CSV import/upsert engine preserving admin-curated owners, cost centers, notes, and visibility.",
        "12-month spend & tier-jump forecast helpers, customizable inventory table columns, and server-side RBAC (group-ID allowlists).",
        "Vitest unit test suite + npm run verify typecheck gate."
      ],
      prototype: [
        "Deployed on forgeshowcase.atlassian.net using a 30-app synthetic dataset modeled on a 50–100 person IT company (23 paid, 7 free, 85 seats).",
        "Tier-jump cost projection uses a 40% annual fallback estimate when a vendor tier-jump column is absent from the CSV."
      ],
      planned: [
        "Automated renewal notifications (email, Slack/Teams webhook, or Jira ticket creation at 90/60/30-day thresholds).",
        "Multi-currency FX normalization (EUR/USD/AUD) and Atlassian Org API active-seat utilization sync.",
        "Cross-product (Jira + JSM + Confluence) overlap analyzer and lightweight renewal sign-off workflow."
      ]
    },
    sections: [
      {
        num: "01",
        id: "original-problem",
        title: "The Original Problem",
        subtitle: "Why Marketplace app governance breaks down at 25–50+ apps",
        lead:
          "As organizations scale on Atlassian Cloud, Marketplace apps multiply across teams. Finance holds invoices, IT admins manage renewals in ad-hoc spreadsheets, and technical owners track Connect-to-Forge deprecations separately—creating costly blind spots.",
        blocks: [
          {
            label: "Fragmented Source of Truth",
            body: "No single view connects annual license spend, renewal dates, business owners, cost centers, and technical migration risk inside the Atlassian workspace where teams already collaborate."
          },
          {
            label: "Timezone Rollover Traps",
            body: "Atlassian Marketplace licenses roll over at 00:00 Australia/Sydney time. European teams tracking renewals on local calendars routinely miss cancellation or renegotiation cutoffs by a day."
          },
          {
            label: "Unforecasted Seat-Tier Shocks",
            body: "Marketplace pricing jumps in discrete user tiers (e.g., 50 → 100 → 250 seats). When headcount crosses a tier boundary mid-year, annual add-on spend can jump 30–50% without warning."
          },
          {
            label: "Visibility vs. Confidentiality Tension",
            body: "Publishing raw licensing costs on an open Confluence page violates Finance confidentiality, yet locking spreadsheets in email threads leaves platform managers flying blind."
          }
        ]
      },
      {
        num: "02",
        id: "target-users",
        title: "The Target Users",
        subtitle: "Four enterprise personas with distinct access boundaries",
        lead:
          "Discovery revealed that 'Atlassian app tracking' is not a single-user admin tool—it sits at the intersection of four personas who need different slices of the same data under strict read/write separation.",
        personas: [
          {
            role: "Confluence & Jira Administrators",
            access: "Full Admin (Write)",
            need: "Refresh Marketplace CSV exports cleanly without overwriting manual annotations, curate visible apps, configure columns, and govern viewer access."
          },
          {
            role: "Application & Platform Managers",
            access: "Full Admin / Curated",
            need: "Track Connect-to-Forge migration readiness, spot overlapping tool categories (e.g., redundant diagramming suites), and assign accountable app owners."
          },
          {
            role: "IT Ops, FinOps & Procurement",
            access: "Allowlisted Viewer (Read + Export)",
            need: "Inspect 12-month cash-flow projections, anticipate upcoming seat-tier price jumps, and export clean CSV reports by cost center."
          },
          {
            role: "Executive & Budget Stakeholders",
            access: "Snapshot Macro (Read-Only)",
            need: "Consume a compact, always-current summary of annualized spend and 30/60/90-day renewals embedded directly on Confluence strategy pages."
          }
        ]
      },
      {
        num: "03",
        id: "user-pain-points",
        title: "User Pain Points",
        subtitle: "Concrete friction points observed in real Atlassian operations",
        lead:
          "Before writing code, we mapped the exact recurring frustrations that caused previous spreadsheet-based governance attempts to be abandoned within a quarter.",
        blocks: [
          {
            label: "Re-Import Destruction",
            body: "Admins stopped updating spreadsheets because every fresh Marketplace billing CSV wiped out manually curated cost centers, internal owners, and renewal notes."
          },
          {
            label: "Free-Connector Clutter",
            body: "Dozens of free integrations and connectors drowned out the 20–30 paid apps driving 100% of budget risk, making executive reviews noisy and hard to scan."
          },
          {
            label: "Brittle Group Permissions",
            body: "Access rules tied to Confluence group names silently broke whenever IT renamed a Finance or Procurement group."
          },
          {
            label: "Cold-Start Evaluation Friction",
            body: "Stakeholders struggled to evaluate empty governance tools before investing time in exporting and cleaning production billing CSVs."
          }
        ]
      },
      {
        num: "04",
        id: "product-requirements",
        title: "Product Requirements",
        subtitle: "Functional scope and non-functional security guardrails",
        lead:
          "Requirements balanced immediate FinOps clarity with enterprise InfoSec expectations so the app could pass internal Atlassian Cloud due diligence.",
        functional: [
          "Non-destructive CSV import/upsert that updates billing fields while preserving admin-curated visibility, owner, cost center, and notes.",
          "Automated daily renewal evaluation using 00:00 Australia/Sydney rollover math with 90 / 60 / 30-day and expired thresholds.",
          "12-month spend forecast separating monthly vs. annual renewals, 10× monthly annual-equivalent hints, and seat-tier jump projections.",
          "Curated visibility toggle hiding free connectors from executive totals without deleting inventory records.",
          "Admin-configurable inventory table columns (Category, Platform, Billing Cycle, Billable Seats, Notes) persisted across data resets.",
          "Read-only Confluence Snapshot Macro for embedding live KPIs into leadership pages, plus safe CSV export."
        ],
        nonFunctional: [
          "Zero External Egress: 100% Atlassian Forge (Node.js 22) + Forge KVS (`storage:app`) with no external backend servers.",
          "Server-Side RBAC in Every Resolver: Enforces Confluence `administer` / admin-group checks or explicit user/group allowlists (`asUser`).",
          "Rename-Resilient Access Rules: Group allowlists store immutable Confluence group IDs in `settings:access` (preserved even across data resets).",
          "Deterministic Financial Math: Pure TypeScript forecast and Sydney-rollover helpers unit-tested independently of the React UI."
        ]
      },
      {
        num: "05",
        id: "feature-prioritisation",
        title: "Feature Prioritisation",
        subtitle: "Trade-offs made to ship a credible, high-trust MVP",
        lead:
          "Because Atlassian does not expose a customer Marketplace billing API, prioritisation centered on what delivers immediate operational trust today vs. what belongs on a post-MVP roadmap.",
        tiers: [
          {
            tier: "P0 · MVP Core (Implemented)",
            items: [
              "Non-destructive CSV upsert — chosen over waiting for a non-existent customer Marketplace billing API.",
              "Australia/Sydney rollover countdowns + daily `scheduledTrigger` (`daily-renewal-check`).",
              "12-month spend & tier-jump forecast dashboard with Recharts visualizations.",
              "Server-side RBAC (Confluence Admin + User/Group ID allowlist) — treated as P0 because Finance blocks open cost tools.",
              "First-install 30-app sample dataset (`avi:forge:installed:app`) for zero-friction evaluation."
            ]
          },
          {
            tier: "P1 · High-Leverage UX (Implemented)",
            items: [
              "Read-only Confluence Snapshot Macro for leadership pages.",
              "Curated visibility toggle separating 7 free connectors from 23 paid apps.",
              "Admin-customizable table columns persisted globally across resets."
            ]
          },
          {
            tier: "P2 · Deliberately Deferred (Planned)",
            items: [
              "Automated Slack / Email / Jira ticket renewal escalations (deferred until forecast accuracy and RBAC were proven).",
              "Multi-currency FX conversion and Atlassian Org API active-seat utilization sync."
            ]
          }
        ]
      },
      {
        num: "06",
        id: "ux-decisions",
        title: "UX & Interface Decisions",
        subtitle: "Progressive disclosure, calm hierarchy, and safe access states",
        lead:
          "Financial tools fail when they look like cluttered admin tables. The interface uses progressive disclosure: executive health at the top, actionable renewals in the middle, and admin-only workflows cleanly isolated.",
        blocks: [
          {
            label: "Executive Health Above the Fold",
            body: "The Global Page opens with scannable KPI tiles (annualized spend, paid apps, 30/60/90-day renewals, tier-jump exposure) paired with a 12-month spend bar chart and category split."
          },
          {
            label: "Pinned Identity + Configurable Columns",
            body: "'App Name & Vendor' stays pinned first while admins toggle and reorder extra columns under Import & Settings so every org sees only the FinOps dimensions it uses."
          },
          {
            label: "Isolated Admin Control Surface",
            body: "CSV Import, Access Control (user & group picker), Table Columns, and History/Reset live under an admin-only tab—keeping viewer screens calm and read-focused."
          },
          {
            label: "In-Context Consumption & Zero-Leak Denial",
            body: "Executives consume live KPIs via the compact Snapshot Macro without hunting in the Apps menu. Unauthorized users see a polite 'no access' state with zero leaked metadata."
          }
        ]
      },
      {
        num: "07",
        id: "technical-architecture",
        title: "Technical Architecture",
        subtitle: "Forge modules, API constraints, and deliberate mitigations",
        lead:
          "Running natively on Atlassian Forge eliminates infrastructure overhead and external data egress, while requiring clear architectural mitigations for four platform constraints.",
        constraints: [
          {
            constraint: "No Customer Marketplace Billing API",
            impact: "Atlassian does not provide a direct Forge API for customer billing records.",
            mitigation: "Built a strict CSV parser, validator, and non-destructive upsert engine (`src/backend/csvImport.ts`) that preserves valid stored dates on malformed rows and retains all manual metadata."
          },
          {
            constraint: "Global Page Visible in Apps Menu for Everyone",
            impact: "`confluence:globalPage` entries appear in the Apps menu for all Confluence users.",
            mitigation: "Every Forge resolver enforces server-side authorization (`asUser` via `src/backend/auth.ts` + `access.ts`), returning a clean zero-leak 'no access' screen for unauthorized users."
          },
          {
            constraint: "Minimal Scopes & Major Version Rules",
            impact: "People search (`GET /wiki/rest/api/search/user`) requires `read:content-details:confluence`, and scope edits trigger Forge major version upgrades.",
            mitigation: "Restricted manifest to 4 minimal scopes (`storage:app`, `read:confluence-user`, `read:confluence-groups`, `read:content-details:confluence`) with zero `permissions.external`."
          },
          {
            constraint: "Timezone & Forecast Determinism",
            impact: "Client browser timezones distort renewal countdowns relative to Atlassian's Sydney billing cutoff.",
            mitigation: "Centralized Australia/Sydney rollover math and 12-month forecasting inside shared pure TypeScript helpers (`src/shared/forecast.ts`) consumed by both backend trigger and UI."
          }
        ]
      },
      {
        num: "08",
        id: "roadmap",
        title: "Roadmap & Future Iterations",
        subtitle: "Planned post-MVP evolution (not yet implemented)",
        lead:
          "With core inventory, forecasting, and RBAC implemented and verified in sandbox, future iterations target proactive alerting and active-usage telemetry.",
        phases: [
          {
            horizon: "Now / Near-Term (Planned)",
            items: [
              "Proactive renewal alerts: automated email, Slack/Teams webhook, or Jira task creation at 90 / 60 / 30-day thresholds.",
              "Multi-currency support (EUR / USD / AUD) with configurable annual budget FX rates."
            ]
          },
          {
            horizon: "Next / Mid-Term (Planned)",
            items: [
              "Atlassian Org & seat-utilization sync to surface unused licenses before tier jumps hit.",
              "Dedicated Connect-to-Forge migration checklist per app with vendor EOL dates."
            ]
          },
          {
            horizon: "Later / Long-Term (Planned)",
            items: [
              "Cross-product (Jira + JSM + Confluence) overlap detection for redundant tools.",
              "Lightweight renewal approval workflow storing Finance & IT sign-off inside Forge KVS."
            ]
          }
        ]
      },
      {
        num: "09",
        id: "validation-outcomes",
        title: "Validation & Measurable Outcomes",
        subtitle: "What is verified today vs. how production success will be measured",
        lead:
          "Credibility requires separating what has already been verified in tests and sandbox deployment from target KPIs designed for enterprise rollout.",
        verifiedOutcomes: [
          "Automated Vitest unit test suite + `npm run verify` gate passing across backend/frontend TypeScript, Sydney-rollover edge cases, CSV non-destructive upsert, and RBAC rules.",
          "Deployed and verified live on `forgeshowcase.atlassian.net` with a realistic 30-app dataset (23 paid, 7 free connectors, 85 billable users approaching the 100-user tier).",
          "Two concrete design iterations shipped from review: refactored group allowlists to immutable group IDs (surviving group renames) and persisted custom table column layouts across data resets."
        ],
        metrics: [
          {
            category: "Operational Reliability",
            metric: "0 Missed Renewal Windows",
            target: "100% of paid Marketplace renewals reviewed ≥ 30 days before the Australia/Sydney cutoff."
          },
          {
            category: "Admin Efficiency",
            metric: "< 15 min Monthly Reconciliation",
            target: "Reduce monthly CSV + Finance reconciliation from hours of spreadsheet wrangling to one upsert."
          },
          {
            category: "Financial Impact",
            metric: "5–15% Spend Optimization",
            target: "Identify redundant add-ons and flag 100% of upcoming seat-tier jumps ≥ 60 days in advance."
          },
          {
            category: "Stakeholder Adoption",
            metric: "Active Macro Embeds & Refresh Cadence",
            target: "Sustained monthly CSV refresh cadence and Snapshot Macro usage on IT/Finance strategy pages."
          }
        ]
      }
    ],
    i18n: {
      de: {
        focusArea: "Produktmanagement · Discovery · UX · Architektur",
        badge: "FLAGSHIP 01 · PRODUKTMANAGEMENT & UX",
        title: "App Command Center für Confluence Cloud",
        shortDesc:
          "End-to-End-Produktverantwortung für eine FinOps-App – von Problem Discovery und Nutzer-Pain-Points bis MVP-Priorisierung, Zero-Egress-Architektur und ehrlicher Validierung.",
        tagline:
          "Verstreute Marketplace-Tabellen in eine rollenbasierte Zero-Egress-FinOps-Steuerzentrale nativ in Confluence Cloud verwandeln.",
        readingTime: "9 Min. Lesezeit",
        role: "Product Owner, UX & Forge-Entwickler",
        timeline: "Discovery → Sandbox-Produktion (forgeshowcase.atlassian.net)",
        screenshotCaption:
          "App Command Center Global Page mit FinOps-KPIs, 12-Monats-Prognose, Kategorie-Verteilung und anstehenden Verlängerungen (30-App-Beispieldatensatz).",
        telemetry: [
          { label: "Fokus", value: "Produktmanagement · Discovery · UX · Architektur" },
          { label: "Plattform", value: "Confluence Cloud (Global Page & Snapshot-Makro)" },
          { label: "Architektur", value: "Forge Node.js 22 · React/TS · Forge KVS" },
          { label: "Reifegrad", value: "Umgesetzter Showcase · Zero External Egress" }
        ],
        statusMatrix: {
          implemented: [
            "Confluence Global Page, schreibgeschütztes Snapshot-Makro und täglicher Sydney-Rollover-Trigger.",
            "Nicht-destruktiver CSV-Import/-Upsert, der Owner, Kostenstellen, Notizen und Sichtbarkeit bewahrt.",
            "12-Monats- & Tier-Jump-Prognose, konfigurierbare Tabellenspalten und serverseitiges RBAC (Gruppen-IDs).",
            "Vitest-Unit-Tests + npm run verify Typecheck-Gate."
          ],
          prototype: [
            "Auf forgeshowcase.atlassian.net mit realistischem 30-App-Beispieldatensatz (23 bezahlt, 7 kostenlos, 85 Sitze) deployed.",
            "Tier-Jump-Schätzung nutzt 40 % Jahreskosten-Fallback, falls keine Tier-Jump-Spalte im CSV vorliegt."
          ],
          planned: [
            "Automatische Renewal-Benachrichtigungen (E-Mail, Slack/Teams oder Jira-Ticket bei 90/60/30 Tagen).",
            "Mehrwährungs-FX-Umrechnung (EUR/USD/AUD) und Atlassian-Org-API-Nutzungsabgleich.",
            "Produktübergreifende (Jira + JSM + Confluence) Redundanz-Analyse und Freigabe-Workflow."
          ]
        }
      },
      it: {
        focusArea: "Product Management · Discovery · UX · Architettura",
        badge: "FLAGSHIP 01 · PRODUCT MANAGEMENT & UX",
        title: "App Command Center per Confluence Cloud",
        shortDesc:
          "Ownership end-to-end di un prodotto FinOps — da problem discovery e pain point utenti a prioritizzazione MVP, architettura Forge zero-egress e validazione trasparente.",
        tagline:
          "Trasformare fogli di calcolo sparsi in un centro di controllo FinOps zero-egress nativamente dentro Confluence Cloud.",
        readingTime: "9 min di lettura",
        role: "Product Owner, UX & Sviluppatore Forge",
        timeline: "Discovery → Sandbox Produzione (forgeshowcase.atlassian.net)",
        screenshotCaption:
          "Global Page di App Command Center con KPI FinOps, previsione a 12 mesi, ripartizione categorie e rinnovi imminenti (dataset di esempio da 30 app).",
        telemetry: [
          { label: "Focus", value: "Product Management · Discovery · UX · Architettura" },
          { label: "Piattaforma", value: "Confluence Cloud (Global Page & Snapshot Macro)" },
          { label: "Architettura", value: "Forge Node.js 22 · React/TS · Forge KVS" },
          { label: "Maturità", value: "Showcase Implementato · Zero External Egress" }
        ],
        statusMatrix: {
          implemented: [
            "Confluence Global Page, Snapshot Macro in sola lettura e trigger giornaliero sul rollover Sydney.",
            "Import/upsert CSV non distruttivo che preserva owner, centri di costo, note e visibilità.",
            "Previsioni a 12 mesi e tier-jump, colonne tabella configurabili e RBAC lato server (ID gruppo).",
            "Suite di unit test Vitest + gate typecheck npm run verify."
          ],
          prototype: [
            "Installata su forgeshowcase.atlassian.net con dataset sintetico da 30 app (23 pagate, 7 gratuite, 85 utenti).",
            "La proiezione tier-jump applica una stima del 40% annuo quando la colonna dedicata manca nel CSV."
          ],
          planned: [
            "Notifiche automatiche di rinnovo (email, Slack/Teams o ticket Jira a 90/60/30 giorni).",
            "Normalizzazione multi-valuta FX (EUR/USD/AUD) e sincronizzazione utilizzo licenze Atlassian Org API.",
            "Analisi sovrapposizioni cross-prodotto (Jira + JSM + Confluence) e flusso approvazione rinnovi."
          ]
        }
      }
    }
  },

  /* =======================================================================
     FLAGSHIP 2: JIRA GOVERNANCE & CONFIGURATION MANAGER (JIRAGUARD)
     ======================================================================= */
  {
    slug: "jira-guard",
    flagship: true,
    featuredOnHome: true,
    category: "jira",
    platform: "Jira Cloud · Forge",
    focusArea: "Enterprise Architecture · Governance · Platform Ownership",
    badge: "FLAGSHIP 02 · ENTERPRISE ARCHITECTURE & GOVERNANCE",
    badgeClass: "tag-atlassian",
    title: "Jira Governance & Configuration Manager (JiraGuard)",
    shortDesc:
      "Designing a 7-module Jira Cloud governance platform that turns silent configuration drift, custom field sprawl, and permission risks into scored, auditable remediation.",
    tagline:
      "Know your configuration. Own your governance—natively inside Jira Cloud with zero external data egress.",
    readingTime: "8 min read",
    role: "Platform Architect, Product Owner & Forge Developer",
    timeline: "Governance Architecture → 7-Module Forge Showcase",
    relatedAppSlug: "jira-guard",
    screenshot: "assets/screenshots/jira-guard.webp",
    screenshotCaption:
      "JiraGuard Overview dashboard showing overall instance health score, project health distribution, severity breakdown, and configuration insight metrics.",
    chips: ["Enterprise Governance", "Custom Field Intelligence", "Permission Audits", "Atlassian Forge"],
    telemetry: [
      { label: "Focus", value: "Enterprise Architecture · Governance · Platform Ownership" },
      { label: "Platform", value: "Jira Cloud (Global & Admin Page · Modules A–G)" },
      { label: "Architecture", value: "Forge Node.js 22 · React/TS + Recharts · Forge KVS" },
      { label: "Maturity", value: "Implemented 7-Module Showcase · Zero Egress" }
    ],
    statusMatrix: {
      implemented: [
        "Modules A–G: Governance Overview, Project Config Audit (classic & next-gen), Custom Field Intelligence, Permission & Security Audit, Policies & Exceptions, Remediation Centre, and 7 Reports (CSV/PDF).",
        "Daily scheduled governance scan (`scheduledTrigger`) and tenant-isolated Forge KVS persistence.",
        "Explicit evidence caveats on custom fields and separation of potential risks vs. confirmed exposure."
      ],
      prototype: [
        "Verified on `forgeshowcase.atlassian.net` sandbox instance with `npm run verify` typecheck and test suite.",
        "Effort estimation model uses configurable baseline rules rather than historical enterprise ticket velocity."
      ],
      planned: [
        "Multi-site Jira Cloud portfolio rollup for organizations running separate production/R&D instances.",
        "Automated Slack/Teams webhook alerts when a high-severity permission drift finding appears."
      ]
    },
    sections: [
      {
        num: "01",
        id: "original-problem",
        title: "The Original Problem",
        subtitle: "Why enterprise Jira instances degrade over time",
        lead:
          "Without continuous governance, enterprise Jira instances accumulate hundreds of duplicate custom fields, overly broad default permission schemes, and fragmented workflows—degrading search performance, creating security exposure, and stalling Cloud migrations.",
        blocks: [
          {
            label: "Silent Configuration Drift",
            body: "Project admins and legacy migrations introduce one-off schemes and global custom fields faster than manual annual spreadsheets can audit."
          },
          {
            label: "Unsafe Cleanup Recommendations",
            body: "Naive cleanup scripts flag fields as 'unused' without checking JQL filters, automations, or third-party integrations—making admins rightfully afraid to act."
          },
          {
            label: "Security Blind Spots",
            body: "Anonymous grants, broad application-role permissions, and missing issue security schemes often go unnoticed until an internal audit."
          },
          {
            label: "Audit Findings Without Closure",
            body: "Static PDF audits end up in folders because findings aren't linked to Jira remediation tickets, owners, due dates, or documented business exceptions."
          }
        ]
      },
      {
        num: "02",
        id: "target-users",
        title: "The Target Users",
        subtitle: "Platform owners, admins, and security reviewers",
        lead:
          "JiraGuard was designed around the governance loop between Jira administrators, platform owners, and InfoSec teams.",
        personas: [
          {
            role: "Atlassian Platform Owners & Application Managers",
            access: "Global Page & Reports",
            need: "Track instance health trends over time, justify cleanup effort to leadership, and enforce standard configuration policies across teams."
          },
          {
            role: "Jira Administrators",
            access: "Admin Page & Remediation Centre",
            need: "Drill into classic vs. next-gen projects, cluster duplicate custom fields with evidence caveats, create linked remediation tickets, and re-verify fixes."
          },
          {
            role: "InfoSec & Compliance Auditors",
            access: "Permission Audit & Exceptions Register",
            need: "Distinguish confirmed exposure from potential risk and inspect documented business justifications and review dates for approved exceptions."
          }
        ]
      },
      {
        num: "03",
        id: "governance-architecture",
        title: "Modular Governance Architecture (A–G)",
        subtitle: "Seven cohesive modules built on deterministic Forge scans",
        lead:
          "Instead of one monolithic dashboard, JiraGuard separates discovery, policy definition, remediation, and executive reporting into 7 focused modules.",
        blocks: [
          {
            label: "Modules A & B — Scoring & Project Audit",
            body: "Normalised instance governance score, project health distribution, and 6-tab drill-down across both company-managed (`classic`) and team-managed (`next-gen`) projects."
          },
          {
            label: "Module C — Custom Field Intelligence",
            body: "Screen counts, context scope analysis, duplicate/similar-name clustering, and explicit evidence caveats—never claiming deletion is safe without human validation."
          },
          {
            label: "Modules D & E — Security Audit, Policies & Exceptions",
            body: "Audits anonymous access, broad role grants, and empty Admin roles while separating potential risk from confirmed exposure; supports an Approved Exceptions register with review dates."
          },
          {
            label: "Modules F & G — Remediation Centre & Reports",
            body: "Assigns findings to Jira users, creates linked Jira remediation issues, re-runs checks to verify fixes, and exports 7 interactive/CSV/PDF executive and technical reports."
          }
        ]
      },
      {
        num: "04",
        id: "prioritisation",
        title: "Prioritisation & Trust Decisions",
        subtitle: "Why evidence caveats and exceptions came before auto-remediation",
        lead:
          "Enterprise platform owners refuse tools that auto-modify production Jira schemas. We deliberately prioritized explainability, exception tracking, and human-in-the-loop remediation.",
        tiers: [
          {
            tier: "P0 · Explainable Audit Core (Implemented)",
            items: [
              "Read-only deterministic scanning across classic and next-gen projects.",
              "Evidence caveats on custom field clusters and potential vs. confirmed security risk labels.",
              "100% Forge KVS storage with zero external data egress."
            ]
          },
          {
            tier: "P1 · Operational Closure (Implemented)",
            items: [
              "Approved Exceptions register with justification and expiry review dates.",
              "Remediation Centre with linked Jira issue creation, audit trail, and re-scan verification.",
              "7 governance reports with CSV and print-ready PDF exports."
            ]
          },
          {
            tier: "P2 · Deliberately Excluded / Planned",
            items: [
              "One-click destructive field/scheme deletion (excluded intentionally to prevent production data loss).",
              "Multi-site Jira Cloud rollup and automated Slack/Teams drift alerts (Planned)."
            ]
          }
        ]
      },
      {
        num: "05",
        id: "technical-constraints",
        title: "Technical Constraints",
        subtitle: "Forge runtime boundaries and Jira REST API realities",
        lead:
          "Designing an enterprise scanner natively on Atlassian Forge required careful scoping and API discipline.",
        constraints: [
          {
            constraint: "Company-Managed vs. Team-Managed Schema Divergence",
            impact: "Classic and next-gen Jira projects expose different scheme and workflow structures via REST API.",
            mitigation: "Built project-style-aware audit rules in Module B so team-managed projects are never falsely penalized for lacking classic shared schemes."
          },
          {
            constraint: "Zero External Backend Requirement",
            impact: "Enterprise security teams frequently block third-party governance SaaS apps that export instance metadata.",
            mitigation: "Executed all scanning, scoring, policy storage, and exception logs inside Forge Node.js 22 + tenant-isolated Forge KVS (`storage:app`)."
          }
        ]
      },
      {
        num: "06",
        id: "validation-outcomes",
        title: "Validation & Measurable Outcomes",
        subtitle: "Verified today vs. enterprise rollout KPIs",
        lead:
          "JiraGuard's architecture is documented with ADRs, governance rules reference, and verified in sandbox—paired with clear metrics for enterprise adoption.",
        verifiedOutcomes: [
          "All 7 modules (A–G), daily `scheduledTrigger`, and Forge KVS repository built and verified via `npm run verify` on `forgeshowcase.atlassian.net`.",
          "Full documentation shipped alongside code: Architecture & ADRs, Governance Rules Reference, Installation Guide, and Administrator User Guide."
        ],
        metrics: [
          {
            category: "Audit Velocity",
            metric: "Daily Automated vs. Quarterly Manual",
            target: "Replace multi-day spreadsheet audits with repeatable daily scans and instant project drill-downs."
          },
          {
            category: "Security Hygiene",
            metric: "100% Exposure Triage",
            target: "Surface anonymous/broad permission grants within 24 hours and track every exception with a review date."
          },
          {
            category: "Configuration Debt",
            metric: "Measurable Field Sprawl Reduction",
            target: "Track quarter-over-quarter reduction in global/duplicate custom fields via linked remediation tickets."
          },
          {
            category: "Auditability",
            metric: "100% Documented Exceptions",
            target: "Zero undocumented policy overrides—every approved exception carries owner, rationale, and review date."
          }
        ]
      }
    ],
    i18n: {
      de: {
        focusArea: "Enterprise-Architektur · Governance · Platform Ownership",
        badge: "FLAGSHIP 02 · ENTERPRISE-ARCHITEKTUR & GOVERNANCE",
        title: "Jira Governance & Configuration Manager (JiraGuard)",
        shortDesc:
          "Konzeption einer 7-Modul-Jira-Cloud-Governance-Plattform, die Konfigurationsdrift, Custom-Field-Wildwuchs und Berechtigungsrisiken in bewertete, prüfbare Behebung überführt.",
        tagline:
          "Konfiguration verstehen. Governance steuern – nativ in Jira Cloud ohne externen Datenabfluss.",
        readingTime: "8 Min. Lesezeit",
        role: "Platform Architect, Product Owner & Forge-Entwickler",
        timeline: "Governance-Architektur → 7-Modul-Forge-Showcase",
        telemetry: [
          { label: "Fokus", value: "Enterprise-Architektur · Governance · Platform Ownership" },
          { label: "Plattform", value: "Jira Cloud (Global & Admin Page · Module A–G)" },
          { label: "Architektur", value: "Forge Node.js 22 · React/TS + Recharts · Forge KVS" },
          { label: "Reifegrad", value: "Umgesetzter 7-Modul-Showcase · Zero Egress" }
        ],
        statusMatrix: {
          implemented: [
            "Module A–G: Governance-Übersicht, Projekt-Audit (Classic & Next-Gen), Custom-Field-Analyse, Security-Audit, Policies & Ausnahmen, Remediation Centre und 7 Reports.",
            "Täglicher geplanter Governance-Scan (`scheduledTrigger`) und mandantenisolierter Forge KVS.",
            "Explizite Evidenz-Hinweise bei Custom Fields sowie Trennung zwischen potenziellem Risiko und bestätigter Exposition."
          ],
          prototype: [
            "Verifiziert auf der Sandbox-Instanz `forgeshowcase.atlassian.net` inklusive `npm run verify`.",
            "Aufwandsschätzung basiert auf konfigurierbaren Basisregeln statt historischer Ticket-Velocity."
          ],
          planned: [
            "Multi-Site-Jira-Cloud-Rollup für Unternehmen mit getrennten Produktions- und R&D-Instanzen.",
            "Automatisierte Slack-/Teams-Alerts bei neuen kritischen Berechtigungsabweichungen."
          ]
        }
      },
      it: {
        focusArea: "Enterprise Architecture · Governance · Platform Ownership",
        badge: "FLAGSHIP 02 · ENTERPRISE ARCHITECTURE & GOVERNANCE",
        title: "Jira Governance & Configuration Manager (JiraGuard)",
        shortDesc:
          "Progettazione di una piattaforma di governance Jira Cloud in 7 moduli che trasforma deriva di configurazione, custom field duplicati e rischi permessi in rimediazione tracciabile.",
        tagline:
          "Conosci la tua configurazione. Governa la piattaforma — nativamente in Jira Cloud a zero egress.",
        readingTime: "8 min di lettura",
        role: "Platform Architect, Product Owner & Sviluppatore Forge",
        timeline: "Architettura Governance → Showcase Forge in 7 Moduli",
        telemetry: [
          { label: "Focus", value: "Enterprise Architecture · Governance · Platform Ownership" },
          { label: "Piattaforma", value: "Jira Cloud (Global & Admin Page · Moduli A–G)" },
          { label: "Architettura", value: "Forge Node.js 22 · React/TS + Recharts · Forge KVS" },
          { label: "Maturità", value: "Showcase Implementato (7 Moduli) · Zero Egress" }
        ],
        statusMatrix: {
          implemented: [
            "Moduli A–G: Overview Governance, Audit Progetti (Classic & Next-Gen), Custom Field Intelligence, Audit Permessi, Policy & Eccezioni, Remediation Centre e 7 Report.",
            "Scansione giornaliera schedulata (`scheduledTrigger`) e storage Forge KVS isolato per tenant.",
            "Evidenze esplicite sui campi personalizzati e distinzione tra rischio potenziale ed esposizione confermata."
          ],
          prototype: [
            "Verificata su istanza sandbox `forgeshowcase.atlassian.net` con suite `npm run verify`.",
            "Il modello di stima effort usa regole base configurabili anziché la velocity storica dei ticket."
          ],
          planned: [
            "Rollup multi-sito Jira Cloud per organizzazioni con istanze produzione/R&D separate.",
            "Avvisi automatici Slack/Teams alla comparsa di derive permessi ad alta severità."
          ]
        }
      }
    }
  },

  /* =======================================================================
     FLAGSHIP 3: ENTERPRISE JIRA / CONFLUENCE MANAGEMENT (REAL OPERATIONS)
     ======================================================================= */
  {
    slug: "enterprise-atlassian-management",
    flagship: true,
    featuredOnHome: false,
    category: "jira",
    platform: "Enterprise Atlassian Operations",
    focusArea: "Operational Management · Stakeholder Coordination · Delivery",
    badge: "FLAGSHIP 03 · OPERATIONAL MANAGEMENT & DELIVERY",
    badgeClass: "tag-live",
    title: "Enterprise Jira & Confluence Platform Management",
    shortDesc:
      "Operating enterprise Jira Cloud, Jira Data Center, and Confluence Cloud at Scientific Games—co-leading the DC-to-Cloud migration, sandbox releases, and cross-functional stakeholder alignment.",
    tagline:
      "Balancing platform stability, legal/regulatory compliance, and business velocity across enterprise Atlassian operations in Vienna.",
    readingTime: "7 min read",
    role: "Application Manager & Cloud Migration Co-Lead",
    timeline: "August 2025 – Present (Scientific Games, Vienna)",
    relatedAppSlug: "jira-migration-toolkit",
    screenshot: "",
    screenshotCaption: "",
    chips: ["Cloud Migration Co-Lead", "Stakeholder Alignment", "Sandbox Governance", "Add-on Due Diligence"],
    telemetry: [
      { label: "Focus", value: "Operational Management · Stakeholder Coordination · Delivery" },
      { label: "User Scale", value: "1,400 Jira Users · 1,600 Confluence Cloud Users" },
      { label: "Licensing Footprint", value: "~$700k–$800k/yr (Before In-House App Savings)" },
      { label: "Status", value: "Live Enterprise Operations (Vienna)" }
    ],
    statusMatrix: {
      implemented: [
        "Day-to-day enterprise administration, availability, and defect resolution across Jira Cloud and Confluence Cloud.",
        "Co-led the enterprise Jira Data Center → Jira Cloud migration (technical due diligence, architecture reviews, legal/regulatory compliance).",
        "Dedicated Jira & Confluence sandbox environments and formal add-on/integration evaluation lifecycle.",
        "Maintained core system interfaces including ScriptRunner, Backbone Sync, and mail integrations."
      ],
      prototype: [
        "Built standalone Forge & web prototypes (Migration Toolkit, JiraGuard, App Command Center) in personal sandbox to codify recurring operational checklists into repeatable software."
      ],
      planned: [
        "Ongoing post-migration Cloud optimization: retiring legacy custom scripts in favor of native Cloud workflows and lightweight Forge extensions.",
        "Standardizing self-service project templates and quarterly add-on renewal governance reviews."
      ]
    },
    sections: [
      {
        num: "01",
        id: "operational-context",
        title: "Operational Context & Challenge",
        subtitle: "Running mission-critical Atlassian platforms in a regulated enterprise",
        lead:
          "Managing Jira and Confluence at enterprise scale is a product-ownership discipline as much as a technical one: engineering teams want fast customizations, legal/InfoSec demand strict compliance, and leadership expects uninterrupted delivery during a major Data Center → Cloud transition.",
        blocks: [
          {
            label: "Dual-Platform Reality During Migration",
            body: "Maintaining high availability and integrations (ScriptRunner, Backbone Sync, mail interfaces) on Jira Data Center while simultaneously preparing and executing the move to Jira Cloud alongside Confluence Cloud."
          },
          {
            label: "Technical, Legal & Regulatory Due Diligence",
            body: "Every Cloud change, marketplace add-on, and external integration requires structured architectural review and legal/regulatory sign-off—not ad-hoc installation."
          },
          {
            label: "Competing Stakeholder Priorities",
            body: "Internal engineering teams, business units, InfoSec, legal counsel, and external Atlassian vendors all speak different languages and operate on different timelines."
          },
          {
            label: "Change Risk on Live Workflows",
            body: "Untested schema changes, add-on upgrades, or sync rules can disrupt hundreds of active delivery users in seconds."
          }
        ]
      },
      {
        num: "02",
        id: "stakeholders",
        title: "Stakeholder Ecosystem",
        subtitle: "Aligning technical constraints with business goals",
        lead:
          "Effective platform ownership depends on translating business requests into maintainable platform capabilities—and saying 'not this way' with clear alternatives.",
        personas: [
          {
            role: "Engineering & Delivery Teams",
            access: "Daily Platform Users",
            need: "Reliable Jira workflows, cross-instance Backbone Sync reliability, clean Confluence spaces, and fast resolution of complex technical defects."
          },
          {
            role: "Legal, Compliance & InfoSec",
            access: "Governance & Sign-Off",
            need: "Clear data-residency answers, structured vendor due diligence for every new add-on, and documented Cloud migration compliance."
          },
          {
            role: "External Vendors & Solution Partners",
            access: "Integration & Escalation",
            need: "Reproducible defect reports, clear architectural scope, and coordinated upgrade windows."
          },
          {
            role: "IT Leadership",
            access: "Roadmap & Availability",
            need: "Predictable Cloud migration milestones, controlled add-on sprawl, and high platform security and availability."
          }
        ]
      },
      {
        num: "03",
        id: "operating-model",
        title: "Operating Model & Governance Decisions",
        subtitle: "How platform decisions are made and delivered safely",
        lead:
          "Rather than reacting ticket-by-ticket, operations are anchored on four repeatable delivery principles.",
        highlights: [
          "Governance Before Customization: Exhaust native Jira & Confluence workflows, permissions, and automation before introducing custom scripts or paid Marketplace add-ons.",
          "Sandbox-First Release Discipline: Configure, tailor, and maintain dedicated Jira and Confluence sandbox environments so every schema change, ScriptRunner rule, and add-on upgrade is validated before touching production.",
          "Structured Add-On & Integration Lifecycle: Scope, evaluate, security-review, and test every requested add-on or custom extension against long-term maintainability and Cloud compatibility.",
          "Transparent Architecture Reviews: Direct formal architectural reviews for complex integrations and defects so decisions are documented and shared across teams."
        ]
      },
      {
        num: "04",
        id: "migration-delivery",
        title: "Co-Leading the Jira Cloud Migration",
        subtitle: "Bridging technical due diligence, compliance, and cutover readiness",
        lead:
          "Moving an enterprise Jira Data Center estate to Jira Cloud is a multi-disciplinary program where technical gaps, add-on parity, and regulatory checks must converge cleanly.",
        blocks: [
          {
            label: "Technical Due Diligence",
            body: "Audited existing Data Center workflows, custom scripts, Backbone Sync integrations, and Marketplace add-ons to identify Cloud parity gaps and redesign requirements early."
          },
          {
            label: "Architectural & Compliance Reviews",
            body: "Coordinated across internal security, legal, and vendor stakeholders to satisfy regulatory requirements and validate Cloud data residency and access controls."
          },
          {
            label: "Sandbox Dry Runs & Defect Resolution",
            body: "Used dedicated sandbox environments to validate migration behavior, test integrations end-to-end, and resolve complex defects ahead of production transition."
          },
          {
            label: "Post-Migration Cloud Operations",
            body: "Transitioned seamlessly into ongoing enterprise Jira Cloud and Confluence Cloud management—stabilizing day-two operations and retiring legacy DC workarounds."
          }
        ]
      },
      {
        num: "05",
        id: "codifying-operations",
        title: "From Operations to Product Thinking",
        subtitle: "How daily platform pain inspired the portfolio prototypes",
        lead:
          "Operating an enterprise Atlassian estate firsthand exposed recurring manual bottlenecks—which directly shaped the product vision behind the personal Forge prototypes in this portfolio.",
        blocks: [
          {
            label: "Marketplace Renewals → App Command Center",
            body: "Tracking renewals, tier jumps, and Connect-to-Forge status across dozens of apps inspired a zero-egress Confluence FinOps workbench."
          },
          {
            label: "Schema & Permission Drift → JiraGuard",
            body: "Preventing custom field sprawl and broad permission schemes inspired a 7-module governance scanner with explicit evidence caveats."
          },
          {
            label: "DC Script Dependency → ScriptRunner-Lite",
            body: "Evaluating how much legacy DC Groovy logic truly needs third-party egress inspired a native 8-module Forge replacement showcase."
          },
          {
            label: "Migration Assessment → Migration Toolkit",
            body: "Organizing readiness checks, risk registers, and Wave 0–3 runbooks inspired a read-only DC-to-Cloud planning workbench."
          }
        ]
      },
      {
        num: "06",
        id: "outcomes-lessons",
        title: "Verified Outcomes & Leadership Lessons",
        subtitle: "Grounded operational results without fabricated vanity numbers",
        lead:
          "In enterprise platform management, credibility comes from sustained reliability, clean governance, and trust earned across engineering, legal, and leadership.",
        verifiedOutcomes: [
          "Operate enterprise Jira (1,400 users) and Confluence Cloud (1,600 users) across a ~$700k–$800k/yr Atlassian licensing footprint (before savings) at Scientific Games Vienna after co-leading the Jira Data Center → Cloud migration.",
          "Avoided recurring Marketplace add-on licensing at the 1,400–1,600 user tier by developing targeted in-house apps instead of purchasing paid third-party add-ons.",
          "Reduced repetitive administrative hours across platform operations (~€80k/yr admin cost baseline) through sandbox-validated automation and custom tooling.",
          "Built on 10+ years of prior tech delivery and leadership—including scaling a $1M consulting division at Pivot88 (>97% CSAT, >95% retention, 50% YoY upsell) and leading a 50-person multicultural service delivery org at TCS Budapest."
        ],
        metrics: [
          {
            category: "Platform Stability",
            metric: "Sandbox-Validated Releases",
            target: "Every schema change, add-on upgrade, and integration update validated in sandbox prior to production."
          },
          {
            category: "Compliance Posture",
            metric: "100% Reviewed Add-Ons",
            target: "Every new Marketplace app and integration passes technical, architectural, and legal due diligence."
          },
          {
            category: "Stakeholder Alignment",
            metric: "Cross-Functional Delivery",
            target: "Shared roadmap clarity across engineering, InfoSec, legal counsel, and external Atlassian vendors."
          },
          {
            category: "Continuous Improvement",
            metric: "Native-First Simplification",
            target: "Systematically replace brittle legacy scripts with native Cloud capabilities and zero-egress Forge apps."
          }
        ]
      }
    ],
    i18n: {
      de: {
        focusArea: "Operatives Management · Stakeholder-Koordination · Delivery",
        badge: "FLAGSHIP 03 · OPERATIVES MANAGEMENT & DELIVERY",
        title: "Enterprise Jira- & Confluence-Plattformmanagement",
        shortDesc:
          "Betrieb von Enterprise Jira Cloud, Jira Data Center und Confluence Cloud bei Scientific Games – Co-Leitung der DC-zu-Cloud-Migration, Sandbox-Releases und Stakeholder-Steuerung.",
        tagline:
          "Plattformstabilität, Compliance und Delivery-Geschwindigkeit im Enterprise-Atlassian-Betrieb in Wien im Gleichgewicht halten.",
        readingTime: "7 Min. Lesezeit",
        role: "Application Manager & Cloud Migration Co-Lead",
        timeline: "August 2025 – Aktuell (Scientific Games, Wien)",
        telemetry: [
          { label: "Fokus", value: "Operatives Management · Stakeholder · Delivery" },
          { label: "Nutzerzahl", value: "1.400 Jira-Nutzer · 1.600 Confluence-Cloud-Nutzer" },
          { label: "Lizenzvolumen", value: "~$700k–$800k/Jahr (vor Einsparungen durch Eigenentwicklungen)" },
          { label: "Status", value: "Aktiver Enterprise-Betrieb (Wien)" }
        ],
        statusMatrix: {
          implemented: [
            "Laufende Enterprise-Administration, Verfügbarkeit und Störungsbehebung für Jira Cloud und Confluence Cloud.",
            "Co-Leitung der Jira Data Center → Jira Cloud Migration (technische Due Diligence, Architektur-Reviews, Compliance).",
            "Dedizierte Jira- & Confluence-Sandboxes sowie strukturierter Add-on- und Integrations-Lifecycle.",
            "Betrieb zentraler Schnittstellen inklusive ScriptRunner, Backbone Sync und Mail-Integrationen."
          ],
          prototype: [
            "Aufbau eigener Forge- & Web-Prototypen (Migration Toolkit, JiraGuard, App Command Center) zur Produktisierung wiederkehrender Betriebsprozesse."
          ],
          planned: [
            "Laufende Post-Migration-Cloud-Optimierung: Ablösung alter Skripte durch native Cloud-Workflows und schlanke Forge-Apps.",
            "Standardisierung von Self-Service-Projektvorlagen und quartalsweisen Add-on-Reviews."
          ]
        }
      },
      it: {
        focusArea: "Gestione Operativa · Coordinamento Stakeholder · Delivery",
        badge: "FLAGSHIP 03 · GESTIONE OPERATIVA & DELIVERY",
        title: "Gestione Enterprise Jira & Confluence",
        shortDesc:
          "Gestione di Jira Cloud, Jira Data Center e Confluence Cloud in Scientific Games — co-guida della migrazione DC→Cloud, rilasci sandbox-first e allineamento stakeholder.",
        tagline:
          "Bilanciare stabilità di piattaforma, conformità normativa e velocità di delivery nelle operazioni Atlassian enterprise a Vienna.",
        readingTime: "7 min di lettura",
        role: "Application Manager & Cloud Migration Co-Lead",
        timeline: "Agosto 2025 – Attuale (Scientific Games, Vienna)",
        telemetry: [
          { label: "Focus", value: "Gestione Operativa · Stakeholder · Delivery" },
          { label: "Ambito", value: "Enterprise Jira Cloud, Jira DC & Confluence Cloud" },
          { label: "Integrazioni", value: "ScriptRunner, Backbone Sync & Interfacce Mail" },
          { label: "Stato", value: "Operatività Enterprise Attiva (Vienna)" }
        ],
        statusMatrix: {
          implemented: [
            "Amministrazione enterprise quotidiana, disponibilità e risoluzione difetti su Jira Cloud e Confluence Cloud.",
            "Co-guida della migrazione Jira Data Center → Jira Cloud (due diligence tecnica, review architetturali, conformità legale).",
            "Ambienti sandbox dedicati per Jira e Confluence e processo strutturato di valutazione add-on e integrazioni.",
            "Gestione delle interfacce core inclusi ScriptRunner, Backbone Sync e integrazioni email."
          ],
          prototype: [
            "Sviluppo di prototipi Forge e web (Migration Toolkit, JiraGuard, App Command Center) per trasformare checklist operative ricorrenti in strumenti replicabili."
          ],
          planned: [
            "Ottimizzazione Cloud post-migrazione: sostituzione di script legacy con workflow nativi Cloud ed estensioni Forge leggere.",
            "Standardizzazione di template di progetto self-service e revisioni trimestrali degli add-on."
          ]
        }
      }
    }
  },

  /* =======================================================================
     TECHNICAL DEEP DIVE 1: SCRIPTRUNNER-LITE
     ======================================================================= */
  {
    slug: "scriptrunner-lite",
    flagship: false,
    featuredOnHome: false,
    category: "jira",
    platform: "Jira Cloud · Forge",
    focusArea: "Technical Deep Dive · Zero-Egress Forge",
    badge: "TECHNICAL DEEP DIVE · JIRA CLOUD FORGE",
    badgeClass: "tag-atlassian",
    title: "ScriptRunner-Lite for Jira Cloud",
    shortDesc:
      "Reproducing 8 core ScriptRunner patterns natively on Atlassian Forge with zero external egress.",
    tagline:
      "Keeping mission-critical Jira automation, dynamic field behaviours, and workflow guardrails inside Atlassian's security boundary.",
    readingTime: "8 min read",
    role: "Solution Architect & Forge Developer",
    timeline: "Migration Discovery → Sandbox Showcase (forgeshowcase.atlassian.net)",
    relatedAppSlug: "scriptrunner-lite",
    screenshot: "assets/screenshots/scriptrunner-lite.webp",
    screenshotCaption:
      "ScriptRunner-Lite Admin Control & Status dashboard displaying live UIM registration scope, 8-module Forge capability inventory, and manual stale-check controls.",
    chips: ["DC → Cloud Migration", "Atlassian Forge", "Jira Expressions & UIM", "Encrypted KVS Vault"],
    telemetry: [
      { label: "Platform", value: "Jira Cloud (Admin, Global, Issue Panel & UIM)" },
      { label: "Role", value: "Solution Architecture & Full-Stack Forge Build" },
      { label: "Architecture", value: "Node.js 22 · UI Kit Native + Custom UIM" },
      { label: "Maturity", value: "Implemented Showcase · 13 Unit Tests" }
    ],
    statusMatrix: {
      implemented: [
        "8 ScriptRunner modules natively on Forge: Listeners, Behaviours (UIM), 0ms Jira Expression Validators/Conditions, Async Post-Function, Daily Stale Job, 4 JQL Functions, Script Console + Playbook DSL, and Encrypted KVS Vault.",
        "13 mocked unit tests (`tests/handlers.test.js`), `forge lint`, and standalone ADS preview harness."
      ],
      prototype: [
        "Deployed as a portfolio showcase on `forgeshowcase.atlassian.net` demonstrating DC-to-Cloud native Forge feasibility."
      ],
      planned: [
        "JSON export/import of KVS rules and UIM definitions for Sandbox → Production promotion.",
        "Bulk multi-project UIM context manager and Groovy-to-Forge snippet migration helper."
      ]
    },
    sections: [
      {
        num: "01",
        id: "problem-discovery",
        title: "Problem Discovery",
        subtitle: "Why DC Groovy scripts stall Jira Cloud migrations",
        lead:
          "Organizations migrating from Jira Data Center often discover that legacy ScriptRunner Groovy scripts trigger major rewrite costs and lengthy third-party data-egress security reviews.",
        blocks: [
          {
            label: "DC-to-Cloud Rewrite Friction",
            body: "Server/DC Groovy scripts calling internal Java APIs cannot port 1:1 to Jira Cloud."
          },
          {
            label: "Third-Party Egress Reviews",
            body: "Processing Jira payloads on external vendor servers slows InfoSec and GDPR approvals."
          }
        ]
      },
      {
        num: "02",
        id: "architecture-decisions",
        title: "Architecture & Prioritisation",
        subtitle: "Unified showcase.meta contract and 8 native Forge primitives",
        lead:
          "Every module shares a single Jira issue entity property (`properties/showcase.meta`) plus encrypted `@forge/kvs` storage—delivering 0ms Jira Expression validators, idempotent listeners, UI Modifications, 4 JQL functions, and a dry-run Playbook DSL.",
        constraints: [
          {
            constraint: "At-Least-Once Async Triggers & Non-Blocking Post-Functions",
            impact: "Forge triggers can fire more than once and post-functions cannot roll back transitions.",
            mitigation: "Guarded listeners with `showcase.meta.escalatedAt` idempotency checks and kept all transition-blocking logic inside 0ms declarative Jira Expression validators."
          },
          {
            constraint: "UIM Concurrency & JQL Caps",
            impact: "Max 5 `jira:uiModifications` apps per context; 55s timeout and ID caps on `jira:jqlFunction`.",
            mitigation: "Kept UIM mutations targeted/idempotent, clamped JQL day ranges (`1..90`), and bounded resolved IDs to 200."
          }
        ]
      },
      {
        num: "03",
        id: "validation-outcomes",
        title: "Validation & Outcomes",
        subtitle: "Verified today vs. enterprise adoption targets",
        lead:
          "Validated via unit tests, manifest linting, standalone ADS preview harness, and live Jira Cloud sandbox installation.",
        verifiedOutcomes: [
          "13 mocked unit tests passing (`tests/handlers.test.js`) + `forge lint` clean.",
          "All 5 UI surfaces verified in the standalone ADS preview harness (`1440×900`, zero console errors) and deployed to `forgeshowcase.atlassian.net`."
        ],
        metrics: [
          {
            category: "Security Posture",
            metric: "0 External Egress Calls",
            target: "100% native Forge execution with write-only encrypted `@forge/kvs` secrets."
          },
          {
            category: "Migration Coverage",
            metric: "8 Core Patterns Covered",
            target: "Cover 70–85% of typical enterprise DC ScriptRunner use cases without external backends."
          }
        ]
      }
    ]
  },

  /* =======================================================================
     TECHNICAL DEEP DIVE 2: JIRA DIRECT EMAIL WITH ATTACHMENTS
     ======================================================================= */
  {
    slug: "jira-email-attachments",
    flagship: false,
    featuredOnHome: false,
    category: "jira",
    platform: "Jira Cloud · Forge & SMTP Relay",
    focusArea: "Technical Deep Dive · Client Ticketing Integration",
    badge: "TECHNICAL DEEP DIVE · CLIENT EMAIL INTEGRATION",
    badgeClass: "tag-atlassian",
    title: "Jira Direct Email with Real Attachments",
    shortDesc:
      "Solving a client-side automated ticketing integration where Jira's attachment links failed—by building a Forge app and hardened SMTP relay for real MIME attachments.",
    tagline:
      "Bridging Jira Cloud with an automated client ticketing tool by sending real MIME file attachments instead of authenticated Jira links.",
    readingTime: "7 min read",
    role: "Integration Architect & Forge Developer",
    timeline: "Client Integration Discovery → Production Showcase",
    relatedAppSlug: "jira-email-attachments",
    screenshot: "assets/screenshots/jira-email-attachments.webp",
    screenshotCaption:
      "Send Email with Attachments Custom UI modal on INC-4821 showing recipient fields, ADF audit comment toggle, 10 MB attachment budget meter, and existing Jira attachments selector.",
    chips: ["Client Ticketing Sync", "Atlassian Forge", "MIME Attachments", "SMTP Relay"],
    telemetry: [
      { label: "Platform", value: "Jira Cloud (Issue Action, Webtrigger & Post-Function)" },
      { label: "Architecture", value: "Forge Node.js 22 + Express/Nodemailer STARTTLS Relay" },
      { label: "Security", value: "SHA-256 Constant-Time Bearer Auth · 10 MB Cap" },
      { label: "Maturity", value: "Implemented Showcase · Unit Tested" }
    ],
    statusMatrix: {
      implemented: [
        "React/Vite Custom UI Issue Action modal with 10 MB budget meter, existing + new attachment selector, and 4-step partial-retry recovery.",
        "Forge Webtrigger & Workflow Post-Function supporting Jira Automation and global self-transition webhooks (`changelog.items` / `latestAttachmentOnly`).",
        "Hardened Dockerized Express/Nodemailer STARTTLS relay with `crypto.timingSafeEqual` auth, `helmet`, rate limiting, and executable blocking."
      ],
      prototype: [
        "Configured with an iCloud Mail alias + App-Specific Password and Cloudflare Quick Tunnel for live Jira Cloud showcase testing (`SMTP_DRY_RUN=true` supported locally)."
      ],
      planned: [
        "Enterprise Microsoft Graph API / Amazon SES / SendGrid transport adapter in `mailer.js`.",
        "Inbound client reply-to-comment threading and dead-letter retry queue."
      ]
    },
    sections: [
      {
        num: "01",
        id: "problem-discovery",
        title: "Problem Discovery",
        subtitle: "Why Jira's native attachment links break automated client ticketing",
        lead:
          "An external client's automated email-to-ticket parser ingested MIME attachments natively—but had no Jira Cloud login, making Jira's authenticated attachment URLs completely unusable and forcing manual Outlook workarounds.",
        blocks: [
          {
            label: "Headless Client Mail Parsers",
            body: "Automated client ticketing tools require actual MIME file attachments; authenticated Jira links are silently dropped."
          },
          {
            label: "Broken Audit Trail",
            body: "Sending files from a desktop mail client broke Jira's issue timeline and slowed incident response."
          }
        ]
      },
      {
        num: "02",
        id: "architecture-constraints",
        title: "Decoupled Architecture & Forge Constraints",
        subtitle: "Working cleanly within Forge's HTTP-only sandbox",
        lead:
          "Because Forge blocks raw TCP/SMTP sockets and forbids Custom UI inside native Workflow Transition screens, the solution splits cleanly into a Forge app and a hardened HTTPS-to-STARTTLS relay.",
        constraints: [
          {
            constraint: "No Raw TCP / SMTP Sockets in Forge",
            impact: "Forge permits outbound HTTPS fetch only.",
            mitigation: "Built a Dockerized Express/Nodemailer relay authenticated via SHA-256 constant-time Bearer tokens (`crypto.timingSafeEqual`) and encrypted `RELAY_SECRET`."
          },
          {
            constraint: "No Custom UI in Native Workflow Transition Screens",
            impact: "Jira Cloud does not allow embedding Custom UI inside transition dialogs.",
            mitigation: "Wired a global self-transition + native Transition Screen via Workflow Webhook to the Forge Webtrigger, targeting only newly attached files via `changelog.items`."
          }
        ]
      },
      {
        num: "03",
        id: "validation-outcomes",
        title: "Validation & Measurable Outcomes",
        subtitle: "Verified today vs. production integration targets",
        lead:
          "Both Forge validators and relay security controls were unit-tested independently and verified end-to-end with dry-run and live tunnel dispatches.",
        verifiedOutcomes: [
          "Unit tests passing for Forge validators (`test/validators.test.js`) and relay auth/sanitization (`test/relay.test.js`).",
          "Verified partial-failure recovery: if Jira upload/comment succeeds and the relay times out, retrying never double-uploads or double-comments."
        ],
        metrics: [
          {
            category: "Client Ingestion",
            metric: "100% MIME Attachment Delivery",
            target: "Diagnostic logs, PDFs, and screenshots attach automatically inside the client's ticketing tool."
          },
          {
            category: "Audit Completeness",
            metric: "100% ADF Audit Comments",
            target: "Every outbound email, recipient list, and attachment filename is logged directly on the Jira issue."
          }
        ]
      }
    ]
  }
];
