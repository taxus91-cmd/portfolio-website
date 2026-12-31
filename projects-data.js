/* =========================================================================
   SHARED PROJECT CATALOG REGISTRY (EN + DE + IT)
   All 6 Atlassian Forge apps (4 featured on home, all 6 on built.html)
   + 2 branching-out local automation pipelines.
   ========================================================================= */
window.PROJECTS_DATA = [
  {
    slug: "jira-guard",
    name: "JiraGuard",
    shortTitle: "JiraGuard — Governance & Config Manager",
    tagline: "Continuous configuration auditing, custom field intelligence, permission risk analysis, and remediation tracking natively inside Jira Cloud.",
    platform: "Jira Cloud",
    category: "jira",
    badge: "JIRA CLOUD · FORGE · 7 MODULES",
    badgeClass: "tag-atlassian",
    featuredOnHome: true,
    shortDesc:
      "Replaces manual Jira configuration audits with automated daily scans across projects, permissions, workflows, and custom fields to catch drift and exposure early.",
    chips: ["Atlassian Forge", "React + TypeScript", "Recharts", "Forge KVS"],
    screenshot: "assets/screenshots/jira-guard.webp",
    screenshotCaption:
      "JiraGuard Overview dashboard showing overall instance health score, project health distribution, severity breakdown, and configuration insight metrics.",
    telemetry: [
      { label: "Platform", value: "Jira Cloud (Global & Admin Page)" },
      { label: "Runtime & UI", value: "Forge Node.js 22 · React + TS + Recharts" },
      { label: "Data Residency", value: "100% Forge KVS · Zero External Egress" },
      { label: "Capabilities", value: "Modules A–G · Scheduled Daily Scans" }
    ],
    businessCase: {
      headline: "Stop configuration drift before it breaks migrations, security, or reporting.",
      problem:
        "Growing Jira instances accumulate hundreds of duplicate custom fields, overly permissive default schemes, and divergent project workflows—slowing indexing, exposing sensitive projects, and stalling Cloud migrations.",
      solution:
        "JiraGuard runs deterministic scans across company-managed and team-managed projects, calculates a transparent governance score, clusters similar custom fields with evidence caveats, and turns findings into tracked exceptions or Jira remediation issues.",
      outcomes: [
        "Replaces ad-hoc spreadsheet audits with repeatable daily or manual governance scans.",
        "Pinpoints anonymous/broad permission grants and missing issue security coverage in seconds.",
        "Provides defensible remediation effort estimates and full audit trails per finding."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Collect Inventory via Jira REST API",
        detail: "Reads projects, workflow schemes, permission schemes, issue types, and custom field contexts using scoped Forge app permissions."
      },
      {
        step: "02",
        title: "Evaluate Governance Policies",
        detail: "Applies configurable rules (Modules A–G) across classic and next-gen projects to classify configuration drift, exposure, and lifecycle hygiene."
      },
      {
        step: "03",
        title: "Score & Cluster Custom Fields",
        detail: "Scores instance and project health while clustering duplicate/global custom fields without ever blindly recommending unsafe deletions."
      },
      {
        step: "04",
        title: "Track Exceptions & Remediation",
        detail: "Stores findings, comments, approved exceptions, and linked Jira remediation tickets inside Forge Key-Value Storage."
      }
    ],
    modules: [
      { key: "jiraguard-global-page", type: "jira:globalPage", role: "Full governance workbench for Jira admins & leads" },
      { key: "jiraguard-admin-page", type: "jira:adminPage", role: "Instance administration entry point" },
      { key: "scheduled-scan-fn", type: "scheduledTrigger", role: "Automated periodic configuration drift scans" },
      { key: "Forge KVS + Jira REST", type: "storage:app", role: "Stores scan snapshots, policies, exceptions & audit logs" }
    ],
    securityPosture:
      "Runs on Atlassian Forge (Node.js 22) with zero external backend servers. Uses scoped Jira read/write/config permissions and stores all audit overlays inside tenant-isolated Forge KVS.",
    contactTopic: "Atlassian Program / Application Manager Role",
    i18n: {
      de: {
        shortTitle: "JiraGuard — Governance & Config Manager",
        tagline: "Kontinuierliche Konfigurations-Audits, Custom-Field-Analyse, Berechtigungs-Risikoprüfung und Remediation-Tracking nativ in Jira Cloud.",
        badge: "JIRA CLOUD · FORGE · 7 MODULE",
        shortDesc: "Ersetzt manuelle Jira-Konfigurations-Audits durch tägliche automatische Scans über Projekte, Berechtigungen, Workflows und Custom Fields.",
        screenshotCaption: "JiraGuard-Übersicht mit Gesamt-Health-Score, Projektverteilung, Schweregrad-Aufschlüsselung und Konfigurations-Metriken.",
        telemetry: [
          { label: "Plattform", value: "Jira Cloud (Global & Admin Page)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React + TS + Recharts" },
          { label: "Datenresidenz", value: "100 % Forge KVS · Kein externer Egress" },
          { label: "Funktionen", value: "Module A–G · Tägliche geplante Scans" }
        ],
        businessCase: {
          headline: "Konfigurationsdrift stoppen, bevor Migrationen, Sicherheit oder Reports leiden.",
          problem: "Wachsende Jira-Instanzen sammeln hunderte doppelte Custom Fields, zu offene Standard-Berechtigungsschemata und abweichende Workflows an – was Indizierung bremst, sensible Projekte gefährdet und Cloud-Migrationen verzögert.",
          solution: "JiraGuard führt deterministische Scans über unternehmens- und teamverwaltete Projekte aus, berechnet einen nachvollziehbaren Governance-Score, gruppiert ähnliche Custom Fields mit Evidenzhinweisen und überführt Befunde in Ausnahmen oder Jira-Tickets.",
          outcomes: [
            "Ersetzt Ad-hoc-Tabellen-Audits durch reproduzierbare tägliche oder manuelle Governance-Scans.",
            "Erkennt anonyme/breite Berechtigungen sowie fehlende Issue-Security-Schemata in Sekunden.",
            "Liefert belastbare Aufwandsschätzungen und vollständige Audit-Trails pro Befund."
          ]
        },
        howItWorks: [
          { step: "01", title: "Inventar via Jira REST API erfassen", detail: "Liest Projekte, Workflow- und Berechtigungsschemata, Vorgangstypen sowie Custom-Field-Kontexte über granulare Forge-Berechtigungen." },
          { step: "02", title: "Governance-Richtlinien auswerten", detail: "Wendet konfigurierbare Regeln (Module A–G) auf Classic- und Next-Gen-Projekte an, um Drift, Risiken und Hygiene zu klassifizieren." },
          { step: "03", title: "Scores & Custom-Field-Cluster", detail: "Bewertet Instanz- und Projektzustand und erkennt doppelte/globale Felder, ohne jemals unsichere Löschungen blind zu empfehlen." },
          { step: "04", title: "Ausnahmen & Behebung verfolgen", detail: "Speichert Befunde, Kommentare, genehmigte Ausnahmen und verknüpfte Jira-Tickets direkt im Forge Key-Value Store." }
        ],
        modules: [
          { key: "jiraguard-global-page", type: "jira:globalPage", role: "Vollständige Governance-Workbench für Jira-Admins & Leads" },
          { key: "jiraguard-admin-page", type: "jira:adminPage", role: "Einstiegspunkt in der Instanz-Administration" },
          { key: "scheduled-scan-fn", type: "scheduledTrigger", role: "Automatisierte periodische Konfigurations-Scans" },
          { key: "Forge KVS + Jira REST", type: "storage:app", role: "Speichert Scan-Snapshots, Richtlinien, Ausnahmen & Audit-Logs" }
        ],
        securityPosture: "Läuft auf Atlassian Forge (Node.js 22) ohne externe Backend-Server. Nutzt granulare Jira-Berechtigungen und speichert alle Audit-Daten mandantenisoliert in Forge KVS."
      },
      it: {
        shortTitle: "JiraGuard — Governance & Config Manager",
        tagline: "Audit continui della configurazione, analisi dei Custom Field, verifica dei rischi sui permessi e tracciamento delle correzioni nativamente in Jira Cloud.",
        badge: "JIRA CLOUD · FORGE · 7 MODULI",
        shortDesc: "Sostituisce gli audit manuali di Jira con scansioni giornaliere automatiche su progetti, permessi, workflow e custom field per rilevare drift e rischi.",
        screenshotCaption: "Dashboard principale di JiraGuard con health score globale, distribuzione dei progetti, gravità dei rilievi e indicatori di configurazione.",
        telemetry: [
          { label: "Piattaforma", value: "Jira Cloud (Global & Admin Page)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React + TS + Recharts" },
          { label: "Residenza Dati", value: "100% Forge KVS · Zero Egress Esterno" },
          { label: "Funzionalità", value: "Moduli A–G · Scansioni Giornaliere" }
        ],
        businessCase: {
          headline: "Fermare la deriva di configurazione prima che comprometta migrazioni, sicurezza o report.",
          problem: "Le istanze Jira in crescita accumulano centinaia di campi personalizzati duplicati, schemi permessi troppo permissivi e workflow divergenti, rallentando l'indicizzazione ed esponendo progetti sensibili.",
          solution: "JiraGuard esegue scansioni deterministiche su progetti company-managed e team-managed, calcola un punteggio di governance trasparente, raggruppa i campi duplicati con evidenze chiare e trasforma i rilievi in eccezioni o ticket Jira.",
          outcomes: [
            "Sostituisce gli audit manuali su fogli di calcolo con scansioni ripetibili giornaliere o su richiesta.",
            "Individua permessi anonimi o troppo ampi e coperture di sicurezza mancanti in pochi secondi.",
            "Fornisce stime di effort difendibili e audit trail completi per ogni rilievo."
          ]
        },
        howItWorks: [
          { step: "01", title: "Raccolta Inventario via REST API", detail: "Legge progetti, schemi workflow, schemi permessi, tipi di issue e contesti dei campi personalizzati tramite permessi Forge granulari." },
          { step: "02", title: "Valutazione Policy di Governance", detail: "Applica regole configurabili (Moduli A–G) su progetti classic e next-gen per classificare deriva, esposizioni e igiene." },
          { step: "03", title: "Scoring & Clustering Campi", detail: "Calcola la salute dell'istanza e raggruppa campi duplicati/globali senza mai suggerire eliminazioni cieche e rischiose." },
          { step: "04", title: "Tracciamento Eccezioni & Fix", detail: "Salva rilievi, commenti, eccezioni approvate e ticket Jira collegati direttamente nello storage Forge KVS." }
        ],
        modules: [
          { key: "jiraguard-global-page", type: "jira:globalPage", role: "Workbench completa di governance per admin e lead Jira" },
          { key: "jiraguard-admin-page", type: "jira:adminPage", role: "Punto di accesso nell'amministrazione istanza" },
          { key: "scheduled-scan-fn", type: "scheduledTrigger", role: "Scansioni periodiche automatiche della configurazione" },
          { key: "Forge KVS + Jira REST", type: "storage:app", role: "Salva snapshot, policy, eccezioni e log di audit" }
        ],
        securityPosture: "Eseguita su Atlassian Forge (Node.js 22) senza server backend esterni. Utilizza permessi Jira granulari e salva tutti i dati in Forge KVS isolato per tenant."
      }
    }
  },
  {
    slug: "scriptrunner-lite",
    name: "ScriptRunner-Lite Showcase",
    shortTitle: "ScriptRunner-Lite — Zero-Egress Forge Replacement",
    tagline: "Reproducing 8 core ScriptRunner for Jira capabilities natively on Atlassian Forge with zero external egress.",
    platform: "Jira Cloud",
    category: "jira",
    badge: "JIRA CLOUD · FORGE · 8 CAPABILITIES",
    badgeClass: "tag-atlassian",
    featuredOnHome: true,
    shortDesc:
      "Replaces third-party scripting dependencies with native Forge automation across 8 core Jira patterns—reducing repetitive admin toil and external data-egress risk.",
    chips: ["Atlassian Forge", "UI Modifications", "Workflow Validators", "Encrypted KVS Vault"],
    screenshot: "assets/screenshots/scriptrunner-lite.webp",
    screenshotCaption:
      "ScriptRunner-Lite Admin Control & Status dashboard displaying UIM registration scope and the live 8-module Forge capability inventory.",
    telemetry: [
      { label: "Platform", value: "Jira Cloud (Admin, Issue Panel & UIM)" },
      { label: "Runtime & UI", value: "Forge Node.js 22 · UI Kit & Custom UIM" },
      { label: "Data Residency", value: "Zero External Backend · @forge/kvs Secrets" },
      { label: "Capabilities", value: "8 ScriptRunner Modules via showcase.meta" }
    ],
    businessCase: {
      headline: "Keep core Jira automation and dynamic field behaviours inside Atlassian's security boundary.",
      problem:
        "Teams migrating from Jira Data Center often rely heavily on ScriptRunner for dynamic field rules, workflow gates, JQL functions, and event listeners—creating licensing overhead and third-party data-egress reviews.",
      solution:
        "ScriptRunner-Lite demonstrates how all 8 core ScriptRunner patterns can be implemented cleanly on native Atlassian Forge primitives, unified through a shared Jira issue entity property and encrypted KVS secret vault.",
      outcomes: [
        "Zero external servers or third-party webhooks required—all automation executes inside Forge.",
        "Combines Jira Expressions (0ms cold start validators) with async triggers and UI Modifications.",
        "Idempotent event handling prevents duplicate escalation comments or infinite update loops."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Event Triggers & Idempotent Listeners",
        detail: "Captures issue created, updated, and commented events, checking properties/showcase.meta before escalating high-priority tickets."
      },
      {
        step: "02",
        title: "Dynamic Field Behaviours (UIM)",
        detail: "Uses jira:uiModifications across Create, Issue View, and Transition modals to enforce Root Cause fields dynamically for Bugs."
      },
      {
        step: "03",
        title: "Workflow Gates & JQL Functions",
        detail: "Enforces Jira Expression workflow validators, stamps closure timestamps via post-functions, and adds custom stale-issue JQL functions."
      },
      {
        step: "04",
        title: "Admin Console, Cron & Secret Vault",
        detail: "Runs daily stale-issue scheduled checks and provides an admin expression console paired with encrypted @forge/kvs secret storage."
      }
    ],
    modules: [
      { key: "high-priority-listener", type: "trigger", role: "Idempotent escalation listener on issue update/create/comment" },
      { key: "bug-field-behaviour", type: "jira:uiModifications", role: "Dynamic required-field rules on Bug screens" },
      { key: "require-resolution-note", type: "jira:workflowValidator", role: "0ms Jira Expression transition guardrail" },
      { key: "stale-issues-jql", type: "jira:jqlFunction", role: "Enhanced JQL queries over showcase.meta properties" }
    ],
    securityPosture:
      "100% native Atlassian Forge execution with zero external remote backends. API credentials and automation playbooks are stored using @forge/kvs encrypted secret storage.",
    contactTopic: "ScriptRunner, Backbone Sync & REST APIs",
    i18n: {
      de: {
        shortTitle: "ScriptRunner-Lite — Zero-Egress Forge-Alternative",
        tagline: "8 zentrale ScriptRunner-Funktionen nativ auf Atlassian Forge umgesetzt – komplett ohne externen Datenabfluss.",
        badge: "JIRA CLOUD · FORGE · 8 MODULE",
        shortDesc: "Ersetzt Drittanbieter-Skripting durch native Forge-Automatisierung für 8 Jira-Kernmuster – weniger manueller Admin-Aufwand und kein externer Datenabfluss.",
        screenshotCaption: "ScriptRunner-Lite Admin-Übersicht mit UIM-Registrierungsbereich und dem Live-Inventar aller 8 Forge-Module.",
        telemetry: [
          { label: "Plattform", value: "Jira Cloud (Admin, Issue Panel & UIM)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · UI Kit & Custom UIM" },
          { label: "Datenresidenz", value: "Kein externes Backend · @forge/kvs Secrets" },
          { label: "Funktionen", value: "8 ScriptRunner-Module über showcase.meta" }
        ],
        businessCase: {
          headline: "Zentrale Jira-Automatisierung und dynamische Feldregeln innerhalb von Atlassians Sicherheitsgrenze halten.",
          problem: "Teams bei der Migration von Jira Data Center hängen oft stark an ScriptRunner für Feldregeln, Workflow-Gates, JQL-Funktionen und Listener – was Lizenzkosten und Drittanbieter-Sicherheitsprüfungen auslöst.",
          solution: "ScriptRunner-Lite zeigt, wie sich alle 8 Kernmuster sauber auf nativen Atlassian-Forge-Bausteinen umsetzen lassen – verbunden über eine gemeinsame Issue-Entity-Property und einen verschlüsselten KVS-Secret-Vault.",
          outcomes: [
            "Keine externen Server oder Drittanbieter-Webhooks nötig – jede Automatisierung läuft in Forge.",
            "Kombiniert Jira Expressions (0 ms Kaltstart) mit asynchronen Triggern und UI Modifications.",
            "Idempotente Ereignisverarbeitung verhindert doppelte Eskalationskommentare oder Endlosschleifen."
          ]
        },
        howItWorks: [
          { step: "01", title: "Event-Trigger & Idempotente Listener", detail: "Erfasst Create-, Update- und Comment-Ereignisse und prüft properties/showcase.meta vor einer Eskalation." },
          { step: "02", title: "Dynamische Feld-Behaviours (UIM)", detail: "Nutzt jira:uiModifications in Create-, Issue- und Transition-Dialogen, um Root-Cause-Felder für Bugs dynamisch zu erzwingen." },
          { step: "03", title: "Workflow-Gates & JQL-Funktionen", detail: "Prüft Jira-Expression-Validatoren, setzt Abschluss-Zeitstempel per Post-Function und ergänzt eigene JQL-Abfragen." },
          { step: "04", title: "Admin-Konsole, Cron & Secret Vault", detail: "Führt tägliche Stale-Issue-Checks aus und bietet eine Admin-Konsole mit verschlüsseltem @forge/kvs Secret-Speicher." }
        ],
        modules: [
          { key: "high-priority-listener", type: "trigger", role: "Idempotenter Eskalations-Listener bei Issue-Änderungen" },
          { key: "bug-field-behaviour", type: "jira:uiModifications", role: "Dynamische Pflichtfeld-Regeln auf Bug-Masken" },
          { key: "require-resolution-note", type: "jira:workflowValidator", role: "0-ms-Jira-Expression-Prüfung vor Statusübergängen" },
          { key: "stale-issues-jql", type: "jira:jqlFunction", role: "Erweiterte JQL-Abfragen auf showcase.meta-Daten" }
        ],
        securityPosture: "100 % native Atlassian-Forge-Ausführung ohne externe Server. API-Zugangsdaten und Playbooks liegen verschlüsselt im @forge/kvs Secret-Speicher."
      },
      it: {
        shortTitle: "ScriptRunner-Lite — Alternativa Forge Zero-Egress",
        tagline: "8 funzionalità chiave di ScriptRunner per Jira riprodotte nativamente su Atlassian Forge con zero egress esterno.",
        badge: "JIRA CLOUD · FORGE · 8 MODULI",
        shortDesc: "Alternativa nativa Forge per 8 pattern chiave di ScriptRunner: Listener, Behaviour, Validator, JQL, Cron e KVS Vault.",
        screenshotCaption: "Pannello Admin di ScriptRunner-Lite con l'ambito UIM registrato e l'inventario live degli 8 moduli Forge.",
        telemetry: [
          { label: "Piattaforma", value: "Jira Cloud (Admin, Issue Panel & UIM)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · UI Kit & Custom UIM" },
          { label: "Residenza Dati", value: "Zero Backend Esterni · @forge/kvs Secrets" },
          { label: "Capacità", value: "8 Moduli ScriptRunner via showcase.meta" }
        ],
        businessCase: {
          headline: "Mantenere automazioni Jira e regole dinamiche sui campi dentro il perimetro di sicurezza Atlassian.",
          problem: "I team che migrano da Jira Data Center dipendono spesso da ScriptRunner per regole dinamiche sui campi, validatori workflow, funzioni JQL e listener, generando costi di licenza e complesse verifiche di egress.",
          solution: "ScriptRunner-Lite dimostra come implementare tutti gli 8 pattern principali su primitive native Atlassian Forge, collegati tramite una Issue Entity Property condivisa e un Vault KVS cifrato.",
          outcomes: [
            "Zero server esterni o webhook di terze parti: tutta l'automazione gira dentro Forge.",
            "Combina Jira Expressions (validatori a 0 ms) con trigger asincroni e UI Modifications.",
            "Gestione idempotente degli eventi per evitare commenti duplicati o loop infiniti."
          ]
        },
        howItWorks: [
          { step: "01", title: "Trigger Eventi & Listener Idempotenti", detail: "Intercetta creazione, aggiornamento e commenti verificando properties/showcase.meta prima di inviare escalation." },
          { step: "02", title: "Behaviour Dinamici sui Campi (UIM)", detail: "Usa jira:uiModifications nei modali di creazione, vista e transizione per rendere obbligatoria la Root Cause sui Bug." },
          { step: "03", title: "Workflow Gate & Funzioni JQL", detail: "Applica validatori Jira Expression, salva timestamp di chiusura via post-function e aggiunge funzioni JQL personalizzate." },
          { step: "04", title: "Console Admin, Cron & Secret Vault", detail: "Esegue controlli giornalieri sui ticket fermi e offre una console amministrativa con archivio cifrato @forge/kvs." }
        ],
        modules: [
          { key: "high-priority-listener", type: "trigger", role: "Listener idempotente di escalation su update/create/comment" },
          { key: "bug-field-behaviour", type: "jira:uiModifications", role: "Regole dinamiche sui campi obbligatori per i Bug" },
          { key: "require-resolution-note", type: "jira:workflowValidator", role: "Controllo di transizione a 0 ms con Jira Expression" },
          { key: "stale-issues-jql", type: "jira:jqlFunction", role: "Query JQL avanzate sulle proprietà showcase.meta" }
        ],
        securityPosture: "Esecuzione 100% nativa su Atlassian Forge senza backend remoti. Credenziali API e playbook sono salvati tramite storage cifrato @forge/kvs."
      }
    }
  },
  {
    slug: "jira-checklist",
    name: "Zero-Egress Issue Checklist",
    shortTitle: "Zero-Egress Issue Checklist (Forge)",
    tagline: "Live issue checklists, reusable project templates, workflow guardrails, and JQL-indexed dashboard gadgets—100% Runs on Atlassian.",
    platform: "Jira Cloud",
    category: "jira",
    badge: "RUNS ON ATLASSIAN · ZERO EGRESS",
    badgeClass: "tag-live",
    featuredOnHome: false,
    shortDesc:
      "Self-contained Jira Cloud checklist suite with live issue panels, project auto-apply templates, mandatory transition validators, and 3 executive dashboard gadgets.",
    chips: ["Runs on Atlassian", "Dashboard Gadgets", "JQL Entity Props", "AST Markdown"],
    screenshot: "assets/screenshots/jira-checklist.webp",
    screenshotCaption:
      "Global Hub dashboard aggregating tracked checklist issues, completion percentage, mandatory open items, status donut breakdown, and assigned items.",
    telemetry: [
      { label: "Platform", value: "Jira Cloud (Issue Panel, Hub & Gadgets)" },
      { label: "Runtime & UI", value: "Forge Node.js 24 · React + Vite Custom UI" },
      { label: "Data Residency", value: "Zero permissions.external · Forge KVS" },
      { label: "Modules", value: "Global Hub, 3 Gadgets, Validator & Templates" }
    ],
    businessCase: {
      headline: "Enforce Definition of Done and compliance checklists without sending issue data outside Atlassian.",
      problem:
        "Regulated engineering and IT operations teams need repeatable QA, onboarding, and release checklists on Jira issues—but strict security reviews often block third-party marketplace apps that transmit data externally.",
      solution:
        "Zero-Egress Issue Checklist omits external permissions completely, storing checklists in Forge KVS, syncing JQL-searchable Jira issue entity properties, and blocking workflow transitions until mandatory items are complete.",
      outcomes: [
        "Passes strict security and legal due diligence with zero external network egress.",
        "Auto-applies standardized checklists by project and issue type on ticket creation.",
        "Surfaces live completion metrics across teams via bounded JQL dashboard gadgets."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Template Auto-Apply on Issue Creation",
        detail: "Matches project and issue-type templates when an issue is created and populates structured checklist items with optional mandatory flags."
      },
      {
        step: "02",
        title: "Safe AST Markdown Issue Panel",
        detail: "Renders interactive items, @assignees, priorities, and due dates using a pure AST tokenizer without unsafe HTML injection."
      },
      {
        step: "03",
        title: "JQL Property Sync & Workflow Validator",
        detail: "Syncs summary counts to Jira Issue Entity Properties so native JQL and workflow validators can block incomplete transitions."
      },
      {
        step: "04",
        title: "Global Hub & Dashboard Gadgets",
        detail: "Powers Completion %, Status Pie Chart, and Assigned-to-Me gadgets using bounded JQL queries for fast portfolio visibility."
      }
    ],
    modules: [
      { key: "issue-checklist-panel", type: "jira:issuePanel", role: "Interactive checklist editor directly inside Jira issues" },
      { key: "checklist-global-hub", type: "jira:globalPage", role: "Cross-project checklist progress & template management hub" },
      { key: "checklist-completion-gadget", type: "jira:dashboardGadget", role: "Completion %, Pie Chart & Assigned-to-Me gadgets" },
      { key: "mandatory-checklist-validator", type: "jira:workflowValidator", role: "Prevents transitions while mandatory items remain open" }
    ],
    securityPosture:
      "Eligible for 'Runs on Atlassian': permissions.external is completely omitted from manifest.yml, all assets are bundled locally, and markdown is parsed via a strict React AST tokenizer.",
    contactTopic: "Jira Cloud Migration & Architecture",
    i18n: {
      de: {
        shortTitle: "Zero-Egress Issue Checklist (Forge)",
        tagline: "Live-Checklisten in Vorgängen, wiederverwendbare Projektvorlagen, Workflow-Validatoren und JQL-indizierte Dashboard-Gadgets – 100 % Runs on Atlassian.",
        badge: "RUNS ON ATLASSIAN · ZERO EGRESS",
        shortDesc: "Abgeschlossene Jira-Cloud-Checklisten-Suite mit Live-Issue-Panel, automatischen Projektvorlagen, Pflicht-Workflow-Validatoren und 3 Dashboard-Gadgets.",
        screenshotCaption: "Global-Hub-Dashboard mit verfolgten Checklisten-Issues, Abschlussquote, offenen Pflichtpunkten, Status-Donut und zugewiesenen Aufgaben.",
        telemetry: [
          { label: "Plattform", value: "Jira Cloud (Issue Panel, Hub & Gadgets)" },
          { label: "Runtime & UI", value: "Forge Node.js 24 · React + Vite Custom UI" },
          { label: "Datenresidenz", value: "Kein permissions.external · Forge KVS" },
          { label: "Module", value: "Global Hub, 3 Gadgets, Validator & Vorlagen" }
        ],
        businessCase: {
          headline: "Definition of Done und Compliance-Checklisten durchsetzen, ohne Issue-Daten aus Atlassian zu senden.",
          problem: "Regulierte Engineering- und IT-Teams brauchen standardisierte QA-, Onboarding- und Release-Checklisten in Jira – strenge Sicherheitsprüfungen blockieren jedoch oft Marketplace-Apps mit externem Datenabfluss.",
          solution: "Zero-Egress Issue Checklist verzichtet komplett auf externe Netzwerk-Berechtigungen, speichert Checklisten in Forge KVS, synchronisiert JQL-durchsuchbare Entity-Properties und blockiert Statusübergänge bei offenen Pflichtpunkten.",
          outcomes: [
            "Besteht strenge Security- und Legal-Due-Diligence ohne jeglichen externen Datenverkehr.",
            "Wendet standardisierte Vorlagen nach Projekt und Vorgangstyp automatisch bei Erstellung an.",
            "Zeigt Live-Fortschritt über schnelle, begrenzte JQL-Dashboard-Gadgets."
          ]
        },
        howItWorks: [
          { step: "01", title: "Vorlagen automatisch anwenden", detail: "Ordnet beim Erstellen eines Vorgangs passende Projekt- und Vorgangstyp-Vorlagen samt Pflicht-Flags zu." },
          { step: "02", title: "Sicheres AST-Markdown-Panel", detail: "Rendert interaktive Punkte, @Zuweisungen, Prioritäten und Fristen über einen reinen AST-Tokenizer ohne unsicheres HTML." },
          { step: "03", title: "JQL-Sync & Workflow-Validator", detail: "Synchronisiert Summen in Jira Entity Properties, damit JQL und Validatoren unvollständige Übergänge blockieren." },
          { step: "04", title: "Global Hub & Dashboard-Gadgets", detail: "Versorgt Fortschritts-, Kreisdiagramm- und Meine-Aufgaben-Gadgets mit performanten JQL-Abfragen." }
        ],
        modules: [
          { key: "issue-checklist-panel", type: "jira:issuePanel", role: "Interaktiver Checklisten-Editor direkt im Jira-Vorgang" },
          { key: "checklist-global-hub", type: "jira:globalPage", role: "Projektübergreifender Hub für Fortschritt & Vorlagen" },
          { key: "checklist-completion-gadget", type: "jira:dashboardGadget", role: "Fortschritts-, Donut- & Zugewiesen-Gadgets" },
          { key: "mandatory-checklist-validator", type: "jira:workflowValidator", role: "Blockiert Übergänge bei offenen Pflichtpunkten" }
        ],
        securityPosture: "Qualifiziert für 'Runs on Atlassian': permissions.external fehlt komplett in manifest.yml, alle Assets sind lokal gebündelt und Markdown wird per striktem React-AST geparst."
      },
      it: {
        shortTitle: "Zero-Egress Issue Checklist (Forge)",
        tagline: "Checklist live nelle issue, template di progetto riutilizzabili, validatori di workflow e gadget JQL — 100% Runs on Atlassian.",
        badge: "RUNS ON ATLASSIAN · ZERO EGRESS",
        shortDesc: "Suite completa per checklist su Jira Cloud con pannello issue live, applicazione automatica dei template, validatori obbligatori e 3 gadget dashboard.",
        screenshotCaption: "Dashboard Global Hub con issue monitorate, percentuale di completamento, voci obbligatorie aperte, grafico a ciambella e attività assegnate.",
        telemetry: [
          { label: "Piattaforma", value: "Jira Cloud (Issue Panel, Hub & Gadget)" },
          { label: "Runtime & UI", value: "Forge Node.js 24 · React + Vite Custom UI" },
          { label: "Residenza Dati", value: "Zero permissions.external · Forge KVS" },
          { label: "Moduli", value: "Global Hub, 3 Gadget, Validator & Template" }
        ],
        businessCase: {
          headline: "Garantire Definition of Done e checklist di conformità senza inviare dati fuori da Atlassian.",
          problem: "I team engineering e IT regolamentati necessitano di checklist QA, onboarding e rilascio su Jira, ma le verifiche di sicurezza bloccano spesso app terze con egress dati esterno.",
          solution: "Zero-Egress Issue Checklist omette del tutto i permessi di rete esterni, salva le checklist in Forge KVS, sincronizza proprietà JQL sulle issue e blocca le transizioni finché le voci obbligatorie non sono chiuse.",
          outcomes: [
            "Supera rigorose verifiche legali e di sicurezza con zero traffico dati verso l'esterno.",
            "Applica automaticamente template standardizzati per progetto e tipo di issue alla creazione.",
            "Espone metriche di avanzamento in tempo reale tramite gadget dashboard JQL."
          ]
        },
        howItWorks: [
          { step: "01", title: "Auto-Applicazione Template", detail: "Abbina i template per progetto e tipo issue alla creazione del ticket, popolando le voci e i flag obbligatori." },
          { step: "02", title: "Pannello Issue con Markdown AST", detail: "Mostra voci interattive, @assegnatari, priorità e scadenze tramite un tokenizer AST puro senza HTML non sicuro." },
          { step: "03", title: "Sync Proprietà JQL & Validatore", detail: "Sincronizza i conteggi sulle Issue Entity Properties così JQL e validatori bloccano transizioni incomplete." },
          { step: "04", title: "Global Hub & Gadget Dashboard", detail: "Alimenta i gadget Completamento %, Grafico a Torta e Assegnati a me con query JQL delimitate." }
        ],
        modules: [
          { key: "issue-checklist-panel", type: "jira:issuePanel", role: "Editor checklist interattivo direttamente dentro le issue Jira" },
          { key: "checklist-global-hub", type: "jira:globalPage", role: "Hub trasversale per stato avanzamento e gestione template" },
          { key: "checklist-completion-gadget", type: "jira:dashboardGadget", role: "Gadget Completamento %, Torta e Assegnati a me" },
          { key: "mandatory-checklist-validator", type: "jira:workflowValidator", role: "Impedisce le transizioni con voci obbligatorie ancora aperte" }
        ],
        securityPosture: "Idonea per 'Runs on Atlassian': permissions.external è assente da manifest.yml, tutti gli asset sono inclusi localmente e il markdown usa un parser AST React sicuro."
      }
    }
  },
  {
    slug: "confluence-command-center",
    name: "App Command Center",
    shortTitle: "App Command Center for Confluence",
    tagline: "Marketplace license tracking, Sydney-timezone renewal alerts, 12-month spend forecasting, and curated executive visibility inside Confluence Cloud.",
    platform: "Confluence Cloud",
    category: "confluence",
    badge: "CONFLUENCE CLOUD · FORGE · FINOPS",
    badgeClass: "tag-atlassian",
    featuredOnHome: false,
    shortDesc:
      "Tracks purchased Atlassian Marketplace apps, license expiry rollovers, 12-month spend forecasts, and Connect-to-Forge migration status with CSV import/export.",
    chips: ["Confluence Cloud", "12-Mo Spend Forecast", "Snapshot Macro", "Daily Cron Trigger"],
    screenshot: "assets/screenshots/confluence-command-center.webp",
    screenshotCaption:
      "App Command Center overview displaying KPI summaries, 12-month license spend forecast, category distribution, and upcoming Marketplace renewals.",
    telemetry: [
      { label: "Platform", value: "Confluence Cloud (Global Page & Macro)" },
      { label: "Runtime & UI", value: "Forge Node.js 22 · React + TS + Recharts" },
      { label: "Data Residency", value: "Forge KVS · Group & User Access Control" },
      { label: "Automation", value: "Daily Sydney-Rollover Renewal Check" }
    ],
    businessCase: {
      headline: "Give IT Ops, Finance, and Atlassian Admins one source of truth for Marketplace app spend and renewals.",
      problem:
        "Organizations running 25–50+ Marketplace apps lose track of upcoming annual renewals, surprise seat-tier price jumps, redundant diagramming tools, and Connect apps requiring Forge migration.",
      solution:
        "App Command Center ingests Marketplace billing CSVs via non-destructive upsert, evaluates expiry thresholds against Atlassian's Australia/Sydney billing rollover, forecasts 12-month spend, and embeds live read-only Snapshot Macros in Confluence pages.",
      outcomes: [
        "Eliminates missed renewal deadlines with automated 90/60/30-day alert thresholds.",
        "Models upcoming tier-step price jumps as headcount grows month over month.",
        "Protects sensitive cost data with server-side Confluence admin & allowlisted viewer checks."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "CSV Ingestion & Non-Destructive Upsert",
        detail: "Validates Marketplace CSV exports, adds new apps, updates billing fields, and preserves admin-curated cost centers, owners, and visibility."
      },
      {
        step: "02",
        title: "Daily Renewal Trigger (Sydney Rollover)",
        detail: "Scheduled daily trigger computes days-until-expiry using Australia/Sydney billing cutoffs and flags 90/60/30-day or expired apps."
      },
      {
        step: "03",
        title: "12-Month Spend & Tier-Jump Forecasting",
        detail: "Pure forecast helpers project monthly vs. annual renewals and highlight apps crossing billable seat tier thresholds."
      },
      {
        step: "04",
        title: "Curated Views & Confluence Snapshot Macro",
        detail: "Separates hidden free connectors from paid spend and lets leadership embed live read-only summaries on Confluence pages."
      }
    ],
    modules: [
      { key: "app-command-center-page", type: "confluence:globalPage", role: "Full FinOps inventory, forecasting & admin editing hub" },
      { key: "app-command-center-snapshot", type: "macro", role: "Read-only summary macro embeddable in Confluence pages" },
      { key: "daily-renewal-check", type: "scheduledTrigger", role: "Daily expiry & renewal threshold recalculation" },
      { key: "asUser Admin Guard", type: "auth + storage:app", role: "Enforces Confluence admin & allowlisted viewer access" }
    ],
    securityPosture:
      "All CSV parsing, forecasting, and access control stay inside Atlassian Forge. Viewers are authorized server-side via Confluence admin checks plus explicit admin-configured user and group allowlists.",
    contactTopic: "Jira Cloud Migration & Architecture",
    i18n: {
      de: {
        shortTitle: "App Command Center für Confluence",
        tagline: "Marketplace-Lizenztracking, Verlängerungswarnungen nach Sydney-Zeitzone, 12-Monats-Kostenprognose und kuratierte Transparenz in Confluence Cloud.",
        badge: "CONFLUENCE CLOUD · FORGE · FINOPS",
        shortDesc: "Verfolgt gekaufte Atlassian-Marketplace-Apps, Lizenzabläufe, 12-Monats-Ausgabenprognosen und den Connect-zu-Forge-Migrationsstatus inklusive CSV-Import/-Export.",
        screenshotCaption: "App Command Center Übersicht mit KPI-Karten, 12-Monats-Ausgabenprognose, Kategorie-Verteilung und anstehenden Marketplace-Verlängerungen.",
        telemetry: [
          { label: "Plattform", value: "Confluence Cloud (Global Page & Makro)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React + TS + Recharts" },
          { label: "Datenresidenz", value: "Forge KVS · Gruppen- & Benutzerzugriff" },
          { label: "Automatisierung", value: "Tägliche Prüfung (Sydney-Rollover)" }
        ],
        businessCase: {
          headline: "IT Ops, Finance und Atlassian-Admins eine zentrale Quelle für App-Kosten und Verlängerungen geben.",
          problem: "Unternehmen mit 25–50+ Marketplace-Apps verlieren leicht den Überblick über Jahresverlängerungen, plötzliche Preissprünge bei User-Tiers, redundante Tools und anstehende Connect-zu-Forge-Migrationen.",
          solution: "App Command Center importiert Abrechnungs-CSVs nicht-destruktiv, berechnet Fristen nach Atlassians Sydney-Rollover, prognostiziert 12-Monats-Kosten und bettet schreibgeschützte Snapshot-Makros direkt in Confluence-Seiten ein.",
          outcomes: [
            "Verhindert verpasste Kündigungs- oder Verlängerungsfristen durch 90/60/30-Tage-Schwellenwerte.",
            "Modelliert bevorstehende User-Tier-Preissprünge bei wachsendem Personalbestand.",
            "Schützt sensible Kostendaten durch serverseitige Admin- und Allowlist-Prüfungen."
          ]
        },
        howItWorks: [
          { step: "01", title: "CSV-Import & Nicht-Destruktiver Upsert", detail: "Validiert Marketplace-CSVs, ergänzt neue Apps und bewahrt gepflegte Kostenstellen, Owner und Sichtbarkeiten." },
          { step: "02", title: "Täglicher Renewal-Trigger (Sydney)", detail: "Berechnet täglich Restlaufzeiten gemäß Australia/Sydney-Abrechnungsgrenzen und markiert 90/60/30-Tage-Fälle." },
          { step: "03", title: "12-Monats- & Tier-Jump-Prognose", detail: "Projiziert monatliche vs. jährliche Verlängerungen und zeigt Apps an, die bald höhere Lizenzstufen erreichen." },
          { step: "04", title: "Kuratierte Ansicht & Snapshot-Makro", detail: "Trennt kostenlose Connectoren von bezahlten Ausgaben und bettet Live-Zusammenfassungen auf Confluence-Seiten ein." }
        ],
        modules: [
          { key: "app-command-center-page", type: "confluence:globalPage", role: "FinOps-Inventar, Kostenprognose & Admin-Bearbeitung" },
          { key: "app-command-center-snapshot", type: "macro", role: "Schreibgeschütztes Zusammenfassungs-Makro für Seiten" },
          { key: "daily-renewal-check", type: "scheduledTrigger", role: "Tägliche Neuberechnung der Lizenzabläufe" },
          { key: "asUser Admin Guard", type: "auth + storage:app", role: "Erzwingt Confluence-Admin- & Allowlist-Zugriffsrechte" }
        ],
        securityPosture: "CSV-Parsing, Prognosen und Zugriffskontrolle verbleiben komplett in Atlassian Forge. Betrachter werden serverseitig über Confluence-Admin-Rechte und explizite Allowlists autorisiert."
      },
      it: {
        shortTitle: "App Command Center per Confluence",
        tagline: "Monitoraggio licenze Marketplace, avvisi di rinnovo con fuso orario Sydney, previsione costi a 12 mesi e visibilità controllata in Confluence Cloud.",
        badge: "CONFLUENCE CLOUD · FORGE · FINOPS",
        shortDesc: "Traccia le app Atlassian Marketplace acquistate, le scadenze delle licenze, le previsioni di spesa a 12 mesi e lo stato di migrazione Connect-to-Forge con import/export CSV.",
        screenshotCaption: "Panoramica di App Command Center con KPI di spesa, grafico previsionale a 12 mesi, ripartizione per categoria e rinnovi imminenti.",
        telemetry: [
          { label: "Piattaforma", value: "Confluence Cloud (Global Page & Macro)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React + TS + Recharts" },
          { label: "Residenza Dati", value: "Forge KVS · Controllo Accessi Utenti/Gruppi" },
          { label: "Automazione", value: "Controllo Giornaliero (Rollover Sydney)" }
        ],
        businessCase: {
          headline: "Offrire a IT Ops, Finance e Admin Atlassian un'unica fonte di verità su spese e rinnovi Marketplace.",
          problem: "Le aziende con 25–50+ app Marketplace perdono facilmente visibilità su rinnovi annuali, salti di fascia utenti, strumenti duplicati e app Connect da migrare su Forge.",
          solution: "App Command Center importa i CSV Marketplace con upsert non distruttivo, valuta le scadenze sul rollover Australia/Sydney, stima la spesa a 12 mesi e integra macro Snapshot in sola lettura nelle pagine Confluence.",
          outcomes: [
            "Elimina le scadenze dimenticate con soglie automatiche a 90/60/30 giorni.",
            "Modella in anticipo i salti di fascia prezzo al crescere degli utenti fatturabili.",
            "Protegge i dati di costo con verifiche lato server per admin e allowlist approvate."
          ]
        },
        howItWorks: [
          { step: "01", title: "Import CSV & Upsert Non Distruttivo", detail: "Valida gli export CSV del Marketplace, aggiunge nuove app e preserva centri di costo, owner e visibilità già configurati." },
          { step: "02", title: "Trigger Giornaliero (Rollover Sydney)", detail: "Calcola ogni giorno i giorni alla scadenza rispetto al fuso Australia/Sydney segnalando soglie a 90/60/30 giorni." },
          { step: "03", title: "Previsione Spesa 12 Mesi & Tier Jump", detail: "Proietta rinnovi mensili e annuali evidenziando le app prossime al superamento della soglia di utenti." },
          { step: "04", title: "Viste Curate & Macro Snapshot", detail: "Separa i connettori gratuiti dalla spesa reale e consente di incorporare riepiloghi live nelle pagine Confluence." }
        ],
        modules: [
          { key: "app-command-center-page", type: "confluence:globalPage", role: "Hub completo per inventario FinOps, forecast e modifiche" },
          { key: "app-command-center-snapshot", type: "macro", role: "Macro di riepilogo in sola lettura per pagine Confluence" },
          { key: "daily-renewal-check", type: "scheduledTrigger", role: "Ricalcolo giornaliero di scadenze e soglie di rinnovo" },
          { key: "asUser Admin Guard", type: "auth + storage:app", role: "Applica controlli admin Confluence e allowlist di lettura" }
        ],
        securityPosture: "Parsing CSV, previsioni e controllo accessi restano interamente dentro Atlassian Forge. Gli utenti autorizzati sono verificati lato server tramite permessi admin e allowlist."
      }
    }
  },
  {
    slug: "jira-migration-toolkit",
    name: "Jira Cloud Migration Toolkit",
    shortTitle: "Jira Cloud Migration Toolkit",
    tagline: "Read-only Jira Data Center → Cloud readiness assessment, explainable risk register, 8-category estate inventory, and editable Wave 0–3 migration runbook.",
    platform: "Jira Data Center → Cloud",
    category: "jira",
    badge: "JIRA MIGRATION · FORGE & STANDALONE",
    badgeClass: "tag-atlassian",
    featuredOnHome: false,
    shortDesc:
      "Read-only assessment and planning workbench scoring Cloud migration readiness across 8 estate categories with explainable findings, Wave 0–3 runbooks, and executive PDF/CSV exports.",
    chips: ["DC → Cloud Assessment", "Readiness & Confidence", "Wave 0–3 Runbook", "Offline CSV/JSON Import"],
    screenshot: "assets/screenshots/jira-migration-toolkit.webp",
    screenshotCaption:
      "Overview dashboard displaying distinct Readiness Score (/100), Evidence Coverage (%), Assessment Confidence, severity breakdown, and clickable drill-downs into the 8-category estate inventory.",
    telemetry: [
      { label: "Platform", value: "Jira Cloud Forge App & Standalone Web App" },
      { label: "Runtime & UI", value: "React + TypeScript + Vite · Forge KVS" },
      { label: "Safety Posture", value: "Strictly Read-Only · Zero Source Writes" },
      { label: "Scope", value: "8 Estate Categories · Wave 0–3 Runbook" }
    ],
    businessCase: {
      headline: "Replace guesswork and scattered spreadsheets with an explainable, evidence-backed Jira Cloud migration plan.",
      problem:
        "Enterprise Jira Data Center to Cloud migrations stall when teams lack clear visibility into scripted workflows, Marketplace app gaps, custom field sprawl, and unassessed evidence—leading to risky cutover dates.",
      solution:
        "Jira Cloud Migration Toolkit separates deterministic Readiness Score, Evidence Coverage, and Confidence into transparent metrics, links every risk-register finding to affected inventory items, and organizes remediation into an editable Wave 0–3 runbook with Go/No-Go checklists.",
      outcomes: [
        "Inventories 8 source estate dimensions (Projects, Apps, Workflows, Custom Fields, Schemes, Integrations, Users/Orgs, Attachments).",
        "Recalculates readiness live as owners triage findings, assign waves, and resolve blockers.",
        "Exports printable executive readiness PDFs plus CSV/JSON snapshots and supports air-gapped offline imports."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Ingest Estate Snapshot (Demo or Offline CSV/JSON)",
        detail: "Loads the normalized Assessment schema from the built-in Northstar Jira DC synthetic dataset or air-gapped offline CSV/JSON exports without requiring live credentials."
      },
      {
        step: "02",
        title: "Deterministic Readiness & Confidence Engine",
        detail: "Evaluates weighted 5-dimension readiness separately from evidence coverage and confidence so missing data never masquerades as a green light."
      },
      {
        step: "03",
        title: "Explainable Risk Register & Drill-Downs",
        detail: "Every blocker/high/medium/low finding exposes its rule ID, rationale, evidence, and deep link to the exact project, app, workflow, or scheme."
      },
      {
        step: "04",
        title: "Wave 0–3 Runbook & Executive Exports",
        detail: "Assigns projects to migration waves, tracks pilot criteria and Go/No-Go checklists, and generates print-ready executive PDFs and CSV/JSON exports."
      }
    ],
    modules: [
      { key: "src/shared/readiness.ts", type: "Scoring Engine", role: "Deterministic 5-dimension readiness, coverage & confidence calculations" },
      { key: "src/shared/types.ts", type: "Domain Model", role: "Strongly typed 8-category estate inventory, findings & runbook schema" },
      { key: "src/shared/exportImport.ts", type: "Import / Export", role: "Offline CSV/JSON importer & executive CSV/JSON snapshot builders" },
      { key: "jira:globalPage + adminPage", type: "Atlassian Forge", role: "Packages as a Jira Cloud Forge app with @forge/kvs persistence" }
    ],
    securityPosture:
      "Strictly read-only assessment tool: never writes to a source Jira Data Center instance, stores zero API tokens or credentials in client code, and excludes issue descriptions, comments, and attachment binaries by default.",
    contactTopic: "Jira Cloud Migration & Architecture",
    i18n: {
      de: {
        shortTitle: "Jira Cloud Migration Toolkit",
        tagline: "Read-only Jira Data Center → Cloud Readiness-Bewertung, nachvollziehbares Risikoregister, 8-Kategorien-Inventar und editierbares Wave-0–3-Runbook.",
        platform: "Jira Data Center → Cloud",
        badge: "JIRA-MIGRATION · FORGE & STANDALONE",
        shortDesc: "Read-only Bewertungs- und Planungs-Workbench zur Messung der Cloud-Migrationsreife über 8 Kategorien mit erklärbaren Befunden, Wave-0–3-Runbooks und PDF-/CSV-Exporten.",
        screenshotCaption: "Übersichts-Dashboard mit getrenntem Readiness Score (/100), Evidence Coverage (%), Konfidenz, Schweregrad-Übersicht und Drill-downs in das 8-Kategorien-Inventar.",
        telemetry: [
          { label: "Plattform", value: "Jira Cloud Forge-App & Standalone-Web-App" },
          { label: "Runtime & UI", value: "React + TypeScript + Vite · Forge KVS" },
          { label: "Sicherheitsmodell", value: "Strikt Read-Only · Keine Schreibzugriffe" },
          { label: "Umfang", value: "8 Inventar-Kategorien · Wave 0–3 Runbook" }
        ],
        businessCase: {
          headline: "Bauchgefühl und verteilte Tabellen durch einen nachvollziehbaren, evidenzbasierten Jira-Cloud-Migrationsplan ersetzen.",
          problem: "Enterprise-Migrationen von Jira Data Center in die Cloud stocken, wenn Transparenz über geskriptete Workflows, App-Lücken, Custom-Field-Wildwuchs und fehlende Nachweise fehlt.",
          solution: "Das Jira Cloud Migration Toolkit trennt Readiness Score, Evidence Coverage und Konfidenz klar voneinander, verknüpft jeden Risikobefund mit den betroffenen Objekten und strukturiert die Umsetzung als Wave-0–3-Runbook mit Go/No-Go-Checkliste.",
          outcomes: [
            "Inventarisiert 8 Kategorien (Projekte, Apps, Workflows, Custom Fields, Schemata, Integrationen, Nutzer/Orgs, Anhänge).",
            "Berechnet die Migrationsreife live neu, sobald Befunde bearbeitet oder Wellen angepasst werden.",
            "Exportiert druckfertige Executive-PDFs sowie CSV-/JSON-Snapshots und unterstützt Offline-Importe."
          ]
        },
        howItWorks: [
          { step: "01", title: "Inventar-Snapshot laden (Demo oder Offline)", detail: "Lädt das normalisierte Assessment-Schema aus dem Northstar-Demo-Datensatz oder aus Air-Gapped-CSV-/JSON-Exporten ganz ohne Zugangsdaten." },
          { step: "02", title: "Deterministische Readiness- & Konfidenz-Engine", detail: "Berechnet gewichtete 5-Dimensionen-Reife getrennt von Nachweisabdeckung und Konfidenz, damit fehlende Daten nie als grünes Licht erscheinen." },
          { step: "03", title: "Erklärbares Risikoregister & Drill-Downs", detail: "Jeder Blocker-/High-/Medium-/Low-Befund zeigt Regel-ID, Begründung, Nachweis und Deep-Link zum betroffenen Objekt." },
          { step: "04", title: "Wave-0–3-Runbook & Executive-Exporte", detail: "Ordnet Projekte Migrationswellen zu, verfolgt Pilotkriterien sowie Go/No-Go-Checklisten und erstellt PDF-/CSV-/JSON-Berichte." }
        ],
        modules: [
          { key: "src/shared/readiness.ts", type: "Scoring-Engine", role: "Deterministische 5-Dimensionen-Reife-, Abdeckungs- & Konfidenzberechnung" },
          { key: "src/shared/types.ts", type: "Domänenmodell", role: "Typisiertes 8-Kategorien-Inventar-, Befund- und Runbook-Schema" },
          { key: "src/shared/exportImport.ts", type: "Import / Export", role: "Offline-CSV-/JSON-Importer & Executive-Snapshot-Exporter" },
          { key: "jira:globalPage + adminPage", type: "Atlassian Forge", role: "Paketiert als Jira-Cloud-Forge-App mit @forge/kvs Persistenz" }
        ],
        securityPosture: "Striktes Read-Only-Planungstool: schreibt niemals auf Jira Data Center, speichert keine API-Tokens im Frontend und schließt Issue-Texte, Kommentare und Anhänge standardmäßig aus."
      },
      it: {
        shortTitle: "Jira Cloud Migration Toolkit",
        tagline: "Assessment read-only Jira Data Center → Cloud, registro rischi spiegabile, inventario in 8 categorie e runbook di migrazione Wave 0–3 modificabile.",
        platform: "Jira Data Center → Cloud",
        badge: "MIGRAZIONE JIRA · FORGE & STANDALONE",
        shortDesc: "Workbench read-only di valutazione e pianificazione che misura la prontezza alla migrazione Cloud su 8 categorie con rilievi spiegabili, runbook Wave 0–3 ed export PDF/CSV.",
        screenshotCaption: "Dashboard Overview con Readiness Score (/100), Copertura Evidenze (%), Confidenza, gravità dei rilievi e drill-down cliccabili nell'inventario a 8 categorie.",
        telemetry: [
          { label: "Piattaforma", value: "App Forge Jira Cloud & Web App Standalone" },
          { label: "Runtime & UI", value: "React + TypeScript + Vite · Forge KVS" },
          { label: "Sicurezza", value: "Strettamente Read-Only · Zero Scritture" },
          { label: "Ambito", value: "8 Categorie Inventario · Runbook Wave 0–3" }
        ],
        businessCase: {
          headline: "Sostituire stime approssimative e fogli sparsi con un piano di migrazione Jira Cloud trasparente e basato su evidenze.",
          problem: "Le migrazioni enterprise da Jira Data Center a Cloud si bloccano quando manca visibilità chiara su workflow con script, gap delle app Marketplace, proliferazione dei campi personalizzati e aree non valutate.",
          solution: "Jira Cloud Migration Toolkit separa Readiness Score, Copertura Evidenze e Confidenza in metriche distinte, collega ogni rischio agli elementi impattati e organizza la remediation in un runbook Wave 0–3 con checklist Go/No-Go.",
          outcomes: [
            "Inventaria 8 dimensioni (Progetti, App, Workflow, Campi Personalizzati, Schemi, Integrazioni, Utenti/Org, Allegati).",
            "Ricalcola la prontezza in tempo reale man mano che gli owner gestiscono i rilievi e assegnano le wave.",
            "Esporta PDF esecutivi pronti per la stampa, snapshot CSV/JSON e supporta import offline per ambienti air-gapped."
          ]
        },
        howItWorks: [
          { step: "01", title: "Caricamento Snapshot (Demo o CSV/JSON Offline)", detail: "Carica lo schema Assessment normalizzato dal dataset sintetico Northstar o da export offline CSV/JSON senza credenziali live." },
          { step: "02", title: "Motore Deterministico Readiness & Confidenza", detail: "Calcola la prontezza pesata su 5 dimensioni separatamente da copertura e confidenza, così i dati mancanti non sembrano mai un semaforo verde." },
          { step: "03", title: "Registro Rischi Spiegabile & Drill-Down", detail: "Ogni rilievo (blocker/high/medium/low) mostra ID regola, motivazione, evidenza e link diretto all'elemento impattato." },
          { step: "04", title: "Runbook Wave 0–3 & Export Esecutivi", detail: "Assegna i progetti alle wave di migrazione, gestisce criteri pilota e checklist Go/No-Go e genera report PDF, CSV e JSON." }
        ],
        modules: [
          { key: "src/shared/readiness.ts", type: "Motore Scoring", role: "Calcolo deterministico di prontezza su 5 dimensioni, copertura e confidenza" },
          { key: "src/shared/types.ts", type: "Modello Dati", role: "Schema tipizzato per inventario a 8 categorie, rilievi e runbook" },
          { key: "src/shared/exportImport.ts", type: "Import / Export", role: "Import offline CSV/JSON ed export snapshot esecutivi" },
          { key: "jira:globalPage + adminPage", type: "Atlassian Forge", role: "Distribuibile come app Forge Jira Cloud con persistenza @forge/kvs" }
        ],
        securityPosture: "Strumento di pianificazione rigorosamente read-only: non modifica mai l'istanza Jira Data Center sorgente, non salva token nel frontend ed esclude di default descrizioni, commenti e allegati."
      }
    }
  },
  {
    slug: "jsm-portal-jql",
    name: "JSM Portal JQL Search",
    shortTitle: "JSM Portal JQL Search & Reporting",
    tagline: "Lets portal-only JSM customers run scoped JQL queries, save filters, and build multi-gadget reporting dashboards without needing a Jira license.",
    platform: "Jira Service Management",
    category: "jira",
    badge: "JSM PORTAL · FORGE · REPORTING",
    badgeClass: "tag-atlassian",
    featuredOnHome: false,
    shortDesc:
      "Enables unlicensed JSM portal customers to run JQL searches, save/share filters, and build chart dashboards—strictly scoped to their organization's issue security levels.",
    chips: ["JSM Customer Portal", "Scoped JQL Engine", "Custom Dashboards", "View-As & Publishing"],
    screenshot: "assets/screenshots/jsm-portal-jql.webp",
    screenshotCaption:
      "Fullscreen Reporting modal launched from the JSM portal user menu showing Quick Search JQL bar, saved filters, organization view-as selector, and Filter Results table.",
    telemetry: [
      { label: "Platform", value: "JSM Customer Portal & Jira Admin Page" },
      { label: "Runtime & UI", value: "Forge Node.js 22 · React Custom UI + UI Kit" },
      { label: "Access Control", value: "Org-Scoped JQL Wrapper & Double-Check" },
      { label: "Reporting", value: "Up to 12 Gadgets · Tables & 6 Chart Types" }
    ],
    businessCase: {
      headline: "Give enterprise JSM portal customers real JQL search and dashboard reporting without buying Jira agent licenses.",
      problem:
        "Portal-only customers in Jira Service Management cannot run JQL, build saved filters, or view multi-chart dashboards—forcing support teams to export spreadsheets manually for every client review.",
      solution:
        "JSM Portal JQL Search adds a fullscreen Reporting hub to the portal user menu where customers run JQL, save or share filters, and create up to 12-gadget dashboards, while the backend strictly enforces organization-to-security-level isolation.",
      outcomes: [
        "Eliminates manual CSV/Excel reporting requests from enterprise JSM portal customers.",
        "Enforces strict tenant isolation: JQL injection is blocked and every returned ticket is re-verified server-side.",
        "Supports Author organizations ('View as organization' + cross-org dashboard publishing) with full Forge audit logs."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Resolve Caller Organization Scope",
        detail: "Looks up the customer's JSM organization memberships (and optional dedicated-user permission mappings stored in Forge secret storage)."
      },
      {
        step: "02",
        title: "Wrap & Validate Customer JQL",
        detail: "Rejects unbalanced parentheses/quotes, wraps customer JQL inside project + matching security-level clauses, and re-checks every returned issue."
      },
      {
        step: "03",
        title: "Fullscreen Reporting & Saved Filters",
        detail: "Launches a fullscreen Custom UI modal from the portal user menu with Quick Search, server-sorted paginated tables, and personal/org/preset filters."
      },
      {
        step: "04",
        title: "Dashboards, Charts & Author View-As",
        detail: "Renders pie, donut, bar, stacked, and created-vs-resolved gadgets while letting authorized authors preview and publish dashboards per organization."
      }
    ],
    modules: [
      { key: "jql-portal-menu", type: "jiraServiceManagement:portalUserMenuAction", role: "Launches fullscreen Reporting Custom UI for portal customers" },
      { key: "jql-portal-admin", type: "jira:adminPage", role: "Configures searchable projects, org mappings, fields & presets" },
      { key: "src/lib/jql.js", type: "Security Wrapper", role: "Enforces org-to-security-level JQL scoping & result verification" },
      { key: "Forge KVS + Secret Store", type: "storage:app", role: "Stores filters, dashboards & encrypted mapping tokens (kvs.setSecret)" }
    ],
    securityPosture:
      "Every search, chart, and read-only ticket detail runs through server-side organization/security-level enforcement and fails closed on missing or revoked mapping tokens. View-as and publish actions write AUDIT entries to Forge logs.",
    contactTopic: "ScriptRunner, Backbone Sync & REST APIs",
    i18n: {
      de: {
        shortTitle: "JSM Portal JQL Search & Reporting",
        tagline: "Ermöglicht JSM-Portalkunden ohne Jira-Lizenz sichere JQL-Abfragen, gespeicherte Filter und Multi-Gadget-Dashboards direkt im Kundenportal.",
        platform: "Jira Service Management",
        badge: "JSM PORTAL · FORGE · REPORTING",
        shortDesc: "Ermöglicht unlizenzierten JSM-Portalkunden JQL-Suchen, geteilte Filter und Diagramm-Dashboards – strikt begrenzt auf die Issue-Security-Level ihrer Organisation.",
        screenshotCaption: "Vollbild-Reporting-Modal aus dem JSM-Portal-Benutzermenü mit Quick-Search-JQL-Leiste, gespeicherten Filtern, View-as-Auswahl und Ergebnistabelle.",
        telemetry: [
          { label: "Plattform", value: "JSM Kundenportal & Jira Admin Page" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React Custom UI + UI Kit" },
          { label: "Zugriffskontrolle", value: "Org-gescopte JQL-Kapselung & Doppelprüfung" },
          { label: "Reporting", value: "Bis 12 Gadgets · Tabellen & 6 Diagrammtypen" }
        ],
        businessCase: {
          headline: "Enterprise-JSM-Portalkunden echtes JQL-Reporting bieten – ganz ohne teure Jira-Agent-Lizenzen.",
          problem: "Reine Portalkunden in Jira Service Management können weder JQL ausführen noch eigene Filter oder Diagramm-Dashboards bauen – Support-Teams müssen daher ständig manuell Tabellen exportieren.",
          solution: "JSM Portal JQL Search ergänzt das Portal-Benutzermenü um ein Vollbild-Reporting-Hub für JQL, gespeicherte Filter und Dashboards (bis 12 Gadgets), während das Backend strikt nach Organisation und Security-Level filtert.",
          outcomes: [
            "Eliminiert manuelle CSV-/Excel-Report-Anfragen von Enterprise-Portalkunden.",
            "Erzwingt strikte Mandantentrennung: JQL-Ausbrüche werden blockiert und jedes Ticket serverseitig nachgeprüft.",
            "Unterstützt Author-Organisationen ('View as organization' & Publishing) mit vollständigen AUDIT-Logs."
          ]
        },
        howItWorks: [
          { step: "01", title: "Organisations-Scope auflösen", detail: "Ermittelt die JSM-Organisationsmitgliedschaften des Nutzers sowie optionale dedizierte Benutzer-Mappings aus dem Forge Secret Store." },
          { step: "02", title: "Kunden-JQL prüfen & kapseln", detail: "Blockiert unausgeglichene Klammern/Anführungszeichen, kapselt JQL in Projekt- und Security-Level-Regeln und prüft jedes Ergebnis erneut." },
          { step: "03", title: "Vollbild-Reporting & Filter", detail: "Öffnet ein Vollbild-Custom-UI-Modal mit Quick Search, serverseitig sortierten Tabellen sowie persönlichen, Org- und Admin-Filtern." },
          { step: "04", title: "Dashboards, Charts & View-As", detail: "Zeigt Pie-, Donut-, Balken-, Stacked- und Created-vs-Resolved-Charts und erlaubt berechtigten Autoren das Publizieren pro Organisation." }
        ],
        modules: [
          { key: "jql-portal-menu", type: "jiraServiceManagement:portalUserMenuAction", role: "Startet Vollbild-Reporting-UI für Portalkunden" },
          { key: "jql-portal-admin", type: "jira:adminPage", role: "Konfiguriert Projekte, Org-Mappings, Felder & Vorlagen" },
          { key: "src/lib/jql.js", type: "Security-Wrapper", role: "Erzwingt Org-zu-Security-Level-Scoping & Ergebnisprüfung" },
          { key: "Forge KVS + Secret Store", type: "storage:app", role: "Speichert Filter, Dashboards & verschlüsselte Mapping-Tokens" }
        ],
        securityPosture: "Jede Suche, jedes Diagramm und jede Ticket-Detailansicht läuft durch serverseitige Organisations- und Security-Level-Prüfungen (Fail-Closed bei ungültigen Tokens) inklusive AUDIT-Logging."
      },
      it: {
        shortTitle: "JSM Portal JQL Search & Reporting",
        tagline: "Permette ai clienti del portale JSM senza licenza Jira di eseguire query JQL, salvare filtri e creare dashboard di reportistica.",
        platform: "Jira Service Management",
        badge: "PORTALE JSM · FORGE · REPORTING",
        shortDesc: "Consente ai clienti JSM senza licenza di eseguire ricerche JQL, salvare/condividere filtri e costruire dashboard con grafici, isolati rigidamente per organizzazione.",
        screenshotCaption: "Modale Reporting a schermo intero aperto dal menu utente del portale JSM con barra JQL Quick Search, filtri salvati, selettore View-as e tabella risultati.",
        telemetry: [
          { label: "Piattaforma", value: "Portale Clienti JSM & Jira Admin Page" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React Custom UI + UI Kit" },
          { label: "Controllo Accessi", value: "Wrapper JQL per Org & Doppia Verifica" },
          { label: "Reportistica", value: "Fino a 12 Gadget · Tabelle & 6 Tipi Grafici" }
        ],
        businessCase: {
          headline: "Offrire ai clienti enterprise del portale JSM vere ricerche JQL e dashboard senza acquistare licenze Jira agent.",
          problem: "I clienti solo-portale in Jira Service Management non possono eseguire JQL, salvare filtri o creare dashboard grafiche, costringendo i team di supporto a esportare manualmente fogli di calcolo.",
          solution: "JSM Portal JQL Search aggiunge un hub Reporting a schermo intero nel menu utente del portale con JQL, filtri condivisibili e dashboard fino a 12 gadget, applicando lato server l'isolamento tra organizzazione e issue security level.",
          outcomes: [
            "Elimina le richieste manuali di export CSV/Excel da parte dei clienti enterprise del portale.",
            "Garantisce isolamento rigoroso: blocca tentativi di JQL injection e riverifica ogni ticket lato server.",
            "Supporta organizzazioni Author ('View as organization' e pubblicazione multi-org) con log AUDIT completi."
          ]
        },
        howItWorks: [
          { step: "01", title: "Risoluzione Scope Organizzazione", detail: "Recupera le organizzazioni JSM del chiamante e le eventuali mappature con utenti dedicati salvate nel Secret Store di Forge." },
          { step: "02", title: "Validazione & Wrapping JQL", detail: "Rifiuta parentesi o virgolette non bilanciate, incapsula la JQL nei vincoli di progetto/security level e ricontrolla ogni issue." },
          { step: "03", title: "Reporting Fullscreen & Filtri", detail: "Avvia un modale Custom UI a schermo intero con Quick Search, tabelle paginate/ordinate lato server e filtri personali o condivisi." },
          { step: "04", title: "Dashboard, Grafici & View-As", detail: "Mostra grafici torta, ciambella, barre, stacked e created-vs-resolved consentendo agli autori di pubblicare viste per organizzazione." }
        ],
        modules: [
          { key: "jql-portal-menu", type: "jiraServiceManagement:portalUserMenuAction", role: "Apre la Custom UI Reporting fullscreen per i clienti del portale" },
          { key: "jql-portal-admin", type: "jira:adminPage", role: "Configura progetti, mappature org, campi approvati e preset" },
          { key: "src/lib/jql.js", type: "Wrapper Sicurezza", role: "Applica scoping org/security-level e verifica ogni risultato" },
          { key: "Forge KVS + Secret Store", type: "storage:app", role: "Salva filtri, dashboard e token cifrati (kvs.setSecret)" }
        ],
        securityPosture: "Ogni ricerca, grafico e vista ticket passa attraverso controlli lato server di organizzazione e security level (fail-closed su token revocati) con tracciamento AUDIT nei log Forge."
      }
    }
  },
  {
    slug: "jira-announcer",
    name: "Jira Announcer",
    shortTitle: "Jira Announcer (Forge)",
    tagline: "Targeted in-app popup dialogs and flag notices for Jira Cloud users until acknowledged or snoozed.",
    platform: "Jira Cloud",
    category: "jira",
    badge: "JIRA CLOUD · FORGE · PRODUCTION",
    badgeClass: "tag-atlassian",
    featuredOnHome: false,
    shortDesc:
      "Displays targeted modal popups or bottom-left flags across Jira pages until confirmed, featuring a rich editor, CSV project import (up to 2,000 keys), and read reports.",
    chips: ["Global Background Script", "CSV 2,000 Projects", "Group/User Targeting", "Read Receipts"],
    screenshot: "assets/screenshots/jira-announcer.webp",
    screenshotCaption:
      "Jira Announcer admin console listing active, scheduled, and draft announcements with project/group audience targeting and confirmation counts.",
    telemetry: [
      { label: "Platform", value: "Jira Cloud (Admin, Global Page & Background)" },
      { label: "Runtime & UI", value: "Forge Node.js 22 · React Custom UI" },
      { label: "Targeting Scale", value: "Up to 2,000 Projects + Groups & Users" },
      { label: "Environment", value: "Deployed to Production · Runs on Atlassian" }
    ],
    businessCase: {
      headline: "Reach Jira users where they actually work during migrations, outages, and security rollouts.",
      problem:
        "Critical notices about Jira Cloud cutovers, SSO deadlines, or maintenance windows get buried in email and Slack—leading to support spikes and missed compliance steps.",
      solution:
        "Jira Announcer adapts Announcer for Jira Data Center onto Forge Cloud using a lightweight global background script that evaluates audience, schedule, and acknowledgement state to display popups or flags directly inside Jira.",
      outcomes: [
        "Targets specific Jira projects (imported via CSV and validated against Jira), groups, or named users.",
        "Tracks exact per-user confirmation receipts with a dedicated 'My announcements' history page.",
        "Supports optional snooze intervals and revision resets when an announcement changes."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Author & Target in Admin Console",
        detail: "Admins compose rich markdown/visual notices, pick Popup or Flag display, schedule Show-from/until windows, and import up to 2,000 project keys via CSV."
      },
      {
        step: "02",
        title: "Lightweight Background Evaluation",
        detail: "A jira:globalBackgroundScript evaluates live schedules, project context, group memberships, and user acknowledgement/snooze state."
      },
      {
        step: "03",
        title: "Display Modal or Flag Notice",
        detail: "Unconfirmed users see a styled dialog or flag with customizable button text and optional snooze cooldown."
      },
      {
        step: "04",
        title: "Audit Acknowledgements",
        detail: "Confirmations are persisted in Forge KVS read receipts so admins can inspect who confirmed and revisit notices in 'My announcements'."
      }
    ],
    modules: [
      { key: "jira-announcer-admin", type: "jira:adminPage", role: "Admin CRUD console, CSV project importer & reader reports" },
      { key: "jira-announcer-background", type: "jira:globalBackgroundScript", role: "Evaluates pending notices across every Jira page" },
      { key: "jira-announcer-mine", type: "jira:globalPage", role: "'My announcements' history of confirmed notices" },
      { key: "jira-announcer-installed", type: "trigger", role: "Seeds initial IT company announcements on install" }
    ],
    securityPosture:
      "Server-side Jira administrator verification (ADMINISTER permission via api.asUser()) guards all management resolvers; all state lives in Forge KVS with zero external egress.",
    contactTopic: "Atlassian Program / Application Manager Role",
    i18n: {
      de: {
        shortTitle: "Jira Announcer (Forge)",
        tagline: "Zielgerichtete In-App-Popups und Flag-Hinweise für Jira-Cloud-Nutzer bis zur Bestätigung oder Wiedervorlage.",
        badge: "JIRA CLOUD · FORGE · PRODUKTION",
        shortDesc: "Zeigt zielgerichtete Popups oder Flags auf Jira-Seiten bis zur Bestätigung an – mit Rich-Editor, CSV-Projektimport (bis 2.000 Keys) und Lesebestätigungen.",
        screenshotCaption: "Jira Announcer Admin-Konsole mit aktiven, geplanten und deaktivierten Ankündigungen samt Zielgruppen-Targeting und Bestätigungszahlen.",
        telemetry: [
          { label: "Plattform", value: "Jira Cloud (Admin, Global Page & Background)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React Custom UI" },
          { label: "Targeting-Umfang", value: "Bis zu 2.000 Projekte + Gruppen & Nutzer" },
          { label: "Umgebung", value: "In Produktion deployed · Runs on Atlassian" }
        ],
        businessCase: {
          headline: "Jira-Nutzer genau dort erreichen, wo sie arbeiten – bei Migrationen, Wartungen und Security-Rollouts.",
          problem: "Wichtige Hinweise zu Cloud-Cutovers, SSO-Fristen oder Wartungsfenstern gehen in E-Mails und Slack oft unter und führen zu Support-Anfragen.",
          solution: "Jira Announcer portiert das Data-Center-Konzept auf Forge Cloud: Ein leichtgewichtiges Background-Script prüft Zielgruppe, Zeitplan und Bestätigungsstatus und blendet Dialoge oder Flags direkt in Jira ein.",
          outcomes: [
            "Filtert präzise nach Jira-Projekten (per CSV validiert), Gruppen oder einzelnen Benutzern.",
            "Erfasst exakte Lesebestätigungen pro Nutzer inklusive persönlicher Übersicht 'My announcements'.",
            "Unterstützt optionale Snooze-Intervalle und Revisions-Resets bei Änderungen."
          ]
        },
        howItWorks: [
          { step: "01", title: "Erstellen & Zielgruppe festlegen", detail: "Admins verfassen Hinweise im Visual-/Code-Editor, wählen Popup oder Flag, planen Zeiträume und importieren bis zu 2.000 Projektkeys per CSV." },
          { step: "02", title: "Leichtgewichtige Hintergrund-Prüfung", detail: "Ein jira:globalBackgroundScript prüft Zeitplan, Projektkontext, Gruppenmitgliedschaft und Bestätigungsstatus." },
          { step: "03", title: "Dialog oder Flag anzeigen", detail: "Offene Nutzer sehen ein gestyltes Modal oder Flag mit eigenem Button-Text und optionalem Snooze." },
          { step: "04", title: "Bestätigungen auswerten", detail: "Bestätigungen werden in Forge KVS protokolliert und sind für Admins im Lesebericht sowie für Nutzer abrufbar." }
        ],
        modules: [
          { key: "jira-announcer-admin", type: "jira:adminPage", role: "Admin-Konsole, CSV-Projektimport & Leseberichte" },
          { key: "jira-announcer-background", type: "jira:globalBackgroundScript", role: "Prüft offene Ankündigungen auf jeder Jira-Seite" },
          { key: "jira-announcer-mine", type: "jira:globalPage", role: "'My announcements' Archiv bestätigter Hinweise" },
          { key: "jira-announcer-installed", type: "trigger", role: "Legt bei Installation initiale IT-Ankündigungen an" }
        ],
        securityPosture: "Serverseitige Jira-Admin-Prüfung (ADMINISTER via api.asUser()) schützt alle Verwaltungs-Resolver; sämtliche Daten liegen ohne externen Egress in Forge KVS."
      },
      it: {
        shortTitle: "Jira Announcer (Forge)",
        tagline: "Dialog popup e banner flag mirati dentro Jira Cloud finché l'utente non conferma o posticipa.",
        badge: "JIRA CLOUD · FORGE · PRODUZIONE",
        shortDesc: "Mostra popup modali o avvisi in-app nelle pagine Jira fino alla conferma, con editor visuale/codice, import CSV fino a 2.000 progetti e report di lettura.",
        screenshotCaption: "Console admin di Jira Announcer con annunci attivi, programmati e bozze, targeting per progetti/gruppi e conteggio delle conferme.",
        telemetry: [
          { label: "Piattaforma", value: "Jira Cloud (Admin, Global Page & Background)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React Custom UI" },
          { label: "Scala Targeting", value: "Fino a 2.000 Progetti + Gruppi e Utenti" },
          { label: "Ambiente", value: "In Produzione · Runs on Atlassian" }
        ],
        businessCase: {
          headline: "Raggiungere gli utenti Jira dove lavorano davvero durante migrazioni, manutenzioni e rollout di sicurezza.",
          problem: "Le comunicazioni critiche su cutover Jira Cloud, scadenze SSO o finestre di manutenzione si perdono facilmente tra email e Slack, generando ticket di supporto.",
          solution: "Jira Announcer porta su Forge Cloud la logica di Announcer for Jira Data Center tramite un background script leggero che valuta audience, pianificazione e conferme direttamente in Jira.",
          outcomes: [
            "Filtra con precisione per progetti Jira (importati via CSV e validati), gruppi o singoli utenti.",
            "Traccia le ricevute di conferma per utente con la pagina dedicata 'My announcements'.",
            "Supporta intervalli di snooze opzionali e reset automatico alla modifica dell'annuncio."
          ]
        },
        howItWorks: [
          { step: "01", title: "Creazione & Targeting in Console", detail: "Gli admin compongono avvisi con editor visuale/codice, scelgono Popup o Flag, pianificano le date e importano fino a 2.000 chiavi progetto via CSV." },
          { step: "02", title: "Valutazione Leggera in Background", detail: "Un jira:globalBackgroundScript verifica pianificazione, progetto corrente, gruppi e stato di conferma/snooze." },
          { step: "03", title: "Visualizzazione Popup o Flag", detail: "Gli utenti che non hanno ancora confermato vedono un modale o flag con testo del pulsante personalizzabile." },
          { step: "04", title: "Audit delle Conferme", detail: "Le conferme vengono salvate in Forge KVS per consultare i report di lettura e la cronologia in 'My announcements'." }
        ],
        modules: [
          { key: "jira-announcer-admin", type: "jira:adminPage", role: "Console admin CRUD, import CSV progetti e report lettori" },
          { key: "jira-announcer-background", type: "jira:globalBackgroundScript", role: "Valuta gli avvisi pendenti su ogni pagina Jira" },
          { key: "jira-announcer-mine", type: "jira:globalPage", role: "Cronologia 'My announcements' degli avvisi confermati" },
          { key: "jira-announcer-installed", type: "trigger", role: "Popola annunci IT iniziali all'installazione" }
        ],
        securityPosture: "La verifica lato server dei permessi ADMINISTER tramite api.asUser() protegge tutti i resolver di gestione; tutto lo stato resta in Forge KVS senza egress esterno."
      }
    }
  },
  {
    slug: "jira-email-attachments",
    name: "Jira Direct Email with Attachments",
    shortTitle: "Direct Email with Attachments (Forge)",
    tagline: "Send real file attachments directly from Jira Cloud issues and Automation rules via an authenticated SMTP relay—with full ADF audit comments.",
    platform: "Jira Cloud",
    category: "jira",
    badge: "JIRA CLOUD · FORGE · SMTP RELAY",
    badgeClass: "tag-atlassian",
    featuredOnHome: false,
    shortDesc:
      "Jira Cloud Forge app and hardened SMTP relay enabling direct outbound emails with real file attachments for client ticketing integrations, plus ADF audit comments.",
    chips: ["Atlassian Forge", "SMTP Relay", "Custom UI Modal", "Webtrigger & Post-Function"],
    screenshot: "assets/screenshots/jira-email-attachments.webp",
    screenshotCaption:
      "Send Email with Attachments Custom UI modal on INC-4821 displaying recipient fields, ADF audit comment toggle, 10 MB attachment budget meter, and existing Jira attachments selector.",
    telemetry: [
      { label: "Platform", value: "Jira Cloud (Issue Action, Webtrigger & Post-Function)" },
      { label: "Runtime & UI", value: "Forge Node.js 22 · React/Vite Custom UI + Express/Nodemailer" },
      { label: "Security", value: "SHA-256 Constant-Time Bearer Auth · STARTTLS · 10 MB Cap" },
      { label: "Audit Trail", value: "Automatic ADF Issue Comment + Step-by-Step Delivery Status" }
    ],
    businessCase: {
      headline: "Deliver real file attachments to external client ticketing systems without breaking Jira's audit trail.",
      problem:
        "Jira Cloud's native notifications only include authenticated links to attachments—causing automated client-side ticketing parsers to drop diagnostic logs, invoices, and compliance PDFs that require real MIME file attachments.",
      solution:
        "Combines a Jira Cloud Forge app (Custom UI Issue Action, Automation Webtrigger, and Workflow Post-Function) with a hardened Express/Nodemailer SMTP relay that streams Jira attachment binaries as real MIME attachments while logging an ADF audit comment on the issue.",
      outcomes: [
        "Enables automated client ticketing tools to ingest attachments natively without Jira credentials.",
        "Supports interactive sends, workflow self-transitions, and Jira Automation rules with latest-attachment targeting.",
        "Prevents duplicate uploads or comments via defensive 4-step status reporting and partial-retry recovery."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Compose or Trigger from Jira Cloud",
        detail: "Users open the Send Email with Attachments modal (jira:issueAction), or Jira Automation / workflow webhooks invoke the Forge webtrigger with issue and attachment IDs."
      },
      {
        step: "02",
        title: "Upload & Log ADF Audit Comment",
        detail: "New files upload via Jira REST API v3 (X-Atlassian-Token: no-check), and an Atlassian Document Format (ADF) audit comment records recipients, subject, and attached filenames."
      },
      {
        step: "03",
        title: "Fetch Binaries & Enforce 10 MB Guardrails",
        detail: "The Forge backend downloads attachment binaries (following 303 CDN redirects), sanitizes filenames, blocks executable extensions, and enforces the 10 MB total payload budget."
      },
      {
        step: "04",
        title: "Authenticated SMTP Relay Dispatch",
        detail: "Posts Base64 attachments over HTTPS with constant-time Bearer auth to the hardened Express/Nodemailer relay, which delivers real MIME attachments over STARTTLS."
      }
    ],
    modules: [
      { key: "send-email-attachments-action", type: "jira:issueAction", role: "Interactive React/Vite Custom UI modal with 10 MB budget meter" },
      { key: "email-attachments-webtrigger", type: "webtrigger", role: "Endpoint for Jira Automation rules and workflow self-transition webhooks" },
      { key: "email-attachments-post-function", type: "jira:workflowPostFunction", role: "Workflow post-function dispatching attachments on transition" },
      { key: "icloud-smtp-relay", type: "Express + Nodemailer", role: "Hardened HTTPS-to-STARTTLS relay (helmet, rate-limit, timingSafeEqual)" }
    ],
    securityPosture:
      "Constant-time SHA-256 Bearer authentication (`crypto.timingSafeEqual`), encrypted Forge environment variables (`RELAY_SECRET`), helmet headers, rate limiting, path-traversal sanitization, and executable file blocking.",
    contactTopic: "ScriptRunner, Backbone Sync & REST APIs",
    i18n: {
      de: {
        shortTitle: "Direct Email with Attachments (Forge)",
        tagline: "Echte Dateianhänge direkt aus Jira-Cloud-Vorgängen und Automation-Regeln über ein authentifiziertes SMTP-Relay versenden – inklusive ADF-Audit-Kommentar.",
        badge: "JIRA CLOUD · FORGE · SMTP-RELAY",
        shortDesc: "Jira-Cloud-Forge-App und gehärtetes SMTP-Relay für direkten E-Mail-Versand mit echten Dateianhängen an externe Client-Ticketing-Systeme samt ADF-Audit-Kommentar.",
        screenshotCaption: "Custom-UI-Modal 'Send Email with Attachments' auf INC-4821 mit Empfängern, ADF-Kommentar-Option, 10-MB-Budgetanzeige und Auswahl bestehender Jira-Anhänge.",
        telemetry: [
          { label: "Plattform", value: "Jira Cloud (Issue Action, Webtrigger & Post-Function)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React/Vite Custom UI + Express/Nodemailer" },
          { label: "Sicherheit", value: "SHA-256 Constant-Time Bearer Auth · STARTTLS · 10-MB-Limit" },
          { label: "Audit-Trail", value: "Automatischer ADF-Kommentar + 4-Stufen-Statusfeedback" }
        ],
        businessCase: {
          headline: "Echte Dateianhänge an automatisierte Client-Ticketing-Systeme liefern, ohne den Jira-Audit-Trail zu verlieren.",
          problem: "Native Jira-Cloud-Benachrichtigungen senden nur geschützte Links statt echter Dateien – automatisierte Ticketing-Systeme auf Kundenseite verwerfen dadurch Logs, Rechnungen und PDFs.",
          solution: "Verbindet eine Jira-Cloud-Forge-App (Custom UI Modal, Automation-Webtrigger und Workflow-Post-Function) mit einem gehärteten Express/Nodemailer-SMTP-Relay für echte MIME-Anhänge samt ADF-Audit-Kommentar.",
          outcomes: [
            "Ermöglicht externen Client-Ticketing-Tools die automatische Verarbeitung von Anhängen ohne Jira-Zugangsdaten.",
            "Unterstützt interaktiven Versand, Workflow-Self-Transitions und Jira Automation mit gezielter Anhangsauswahl.",
            "Verhindert doppelte Uploads oder Kommentare durch 4-Stufen-Statusfeedback und sichere Retry-Logik."
          ]
        },
        howItWorks: [
          { step: "01", title: "Aus Jira Cloud starten oder triggern", detail: "Nutzer öffnen das Modal (jira:issueAction) oder Jira Automation / Workflow-Webhooks rufen den Forge-Webtrigger mit Issue- und Anhangs-IDs auf." },
          { step: "02", title: "Upload & ADF-Audit-Kommentar", detail: "Neue Dateien werden über Jira REST API v3 hochgeladen und ein ADF-Kommentar protokolliert Empfänger, Betreff und Dateinamen." },
          { step: "03", title: "Binärdaten laden & 10-MB-Prüfung", detail: "Das Forge-Backend lädt Anhangs-Binärdaten (inkl. 303-CDN-Redirect), bereinigt Dateinamen, blockiert ausführbare Endungen und prüft das 10-MB-Limit." },
          { step: "04", title: "Authentifizierter SMTP-Relay-Versand", detail: "Sendet Base64-Anhänge per HTTPS und Constant-Time-Bearer-Auth an das Express/Nodemailer-Relay für echte MIME-Zustellung über STARTTLS." }
        ],
        modules: [
          { key: "send-email-attachments-action", type: "jira:issueAction", role: "Interaktives React/Vite-Modal mit 10-MB-Budgetanzeige" },
          { key: "email-attachments-webtrigger", type: "webtrigger", role: "Endpunkt für Jira-Automation-Regeln und Workflow-Webhooks" },
          { key: "email-attachments-post-function", type: "jira:workflowPostFunction", role: "Workflow-Post-Function zum Versand bei Statusübergängen" },
          { key: "icloud-smtp-relay", type: "Express + Nodemailer", role: "Gehärtetes HTTPS-zu-STARTTLS-Relay (helmet, rate-limit, timingSafeEqual)" }
        ],
        securityPosture: "Constant-Time SHA-256 Bearer-Authentifizierung (`crypto.timingSafeEqual`), verschlüsselte Forge-Umgebungsvariablen (`RELAY_SECRET`), Helmet-Header, Rate-Limiting und Blockierung ausführbarer Dateien."
      },
      it: {
        shortTitle: "Direct Email with Attachments (Forge)",
        tagline: "Invia allegati reali direttamente da Jira Cloud e Jira Automation tramite relay SMTP autenticato, con commento di audit ADF automatico.",
        badge: "JIRA CLOUD · FORGE · SMTP RELAY",
        shortDesc: "App Forge Jira Cloud e relay SMTP protetto per inviare email con veri allegati file verso sistemi di ticketing esterni, con commento di audit ADF.",
        screenshotCaption: "Modale Custom UI 'Send Email with Attachments' su INC-4821 con destinatari, opzione commento ADF, indicatore limite 10 MB e selezione allegati esistenti.",
        telemetry: [
          { label: "Piattaforma", value: "Jira Cloud (Issue Action, Webtrigger & Post-Function)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React/Vite Custom UI + Express/Nodemailer" },
          { label: "Sicurezza", value: "Auth Bearer Constant-Time SHA-256 · STARTTLS · Limite 10 MB" },
          { label: "Audit Trail", value: "Commento ADF Automatico + Stato Consegna in 4 Fasi" }
        ],
        businessCase: {
          headline: "Consegnare allegati reali ai sistemi di ticketing automatici dei clienti preservando l'audit trail su Jira.",
          problem: "Le notifiche native di Jira Cloud inviano solo link autenticati agli allegati: i sistemi di ticketing automatici lato cliente scartano così log diagnostici, fatture e PDF che richiedono file MIME reali.",
          solution: "Combina un'app Forge Jira Cloud (modale Custom UI, Webtrigger Automation e Post-Function) con un relay Express/Nodemailer protetto che trasmette i binari come veri allegati MIME registrando un commento ADF.",
          outcomes: [
            "Consente ai tool di ticketing client-side di acquisire gli allegati senza credenziali Jira.",
            "Supporta invii interattivi, self-transition di workflow e regole Jira Automation con selezione mirata degli allegati.",
            "Evita duplicazioni di file o commenti grazie al feedback in 4 fasi e al recupero sicuro in caso di retry."
          ]
        },
        howItWorks: [
          { step: "01", title: "Composizione o Trigger da Jira Cloud", detail: "Gli utenti aprono il modale (jira:issueAction) oppure Jira Automation / webhook di workflow richiamano il Webtrigger Forge." },
          { step: "02", title: "Upload & Commento Audit ADF", detail: "I nuovi file vengono caricati via Jira REST API v3 e un commento ADF registra destinatari, oggetto e nomi dei file inviati." },
          { step: "03", title: "Download Binari & Limite 10 MB", detail: "Il backend Forge scarica i binari (seguendo redirect 303 CDN), sanifica i nomi file, blocca estensioni eseguibili e applica il limite di 10 MB." },
          { step: "04", title: "Invio tramite Relay SMTP Autenticato", detail: "Trasmette gli allegati Base64 via HTTPS con auth Bearer constant-time al relay Express/Nodemailer per consegna MIME su STARTTLS." }
        ],
        modules: [
          { key: "send-email-attachments-action", type: "jira:issueAction", role: "Modale interattivo React/Vite con barra limite 10 MB" },
          { key: "email-attachments-webtrigger", type: "webtrigger", role: "Endpoint per regole Jira Automation e webhook di workflow" },
          { key: "email-attachments-post-function", type: "jira:workflowPostFunction", role: "Post-function di workflow per invio allegati su transizione" },
          { key: "icloud-smtp-relay", type: "Express + Nodemailer", role: "Relay HTTPS-to-STARTTLS protetto (helmet, rate-limit, timingSafeEqual)" }
        ],
        securityPosture: "Autenticazione Bearer SHA-256 constant-time (`crypto.timingSafeEqual`), variabili Forge cifrate (`RELAY_SECRET`), header helmet, rate limiting, sanificazione path e blocco file eseguibili."
      }
    }
  },
  {
    slug: "confluence-announcer",
    name: "Confluence Announcer",
    shortTitle: "SG Announcer for Confluence (Forge)",
    tagline: "Space- and audience-targeted popups and mandatory compliance notices across Confluence Cloud—including guest users.",
    platform: "Confluence Cloud",
    category: "confluence",
    badge: "CONFLUENCE CLOUD · FORGE · GUEST ACCESS",
    badgeClass: "tag-atlassian",
    featuredOnHome: false,
    shortDesc:
      "Confluence Cloud announcer supporting space/group/domain targeting, mandatory non-snoozable popups, CSV space import (up to 2,000 spaces), and guest access.",
    chips: ["Confluence Cloud", "CSV 2,000 Spaces", "Guest / Unlicensed Access", "Mandatory Mode"],
    screenshot: "assets/screenshots/confluence-announcer.webp",
    screenshotCaption:
      "Confluence Announcer admin dashboard managing mandatory ISO policy popups, space-targeted flags, exclusion groups, and acknowledgement tracking.",
    telemetry: [
      { label: "Platform", value: "Confluence Cloud (Global Settings & Page)" },
      { label: "Runtime & UI", value: "Forge Node.js 22 · React Custom UI" },
      { label: "Targeting Scale", value: "Up to 2,000 Spaces (incl. ~Personal) + Guests" },
      { label: "Features", value: "Mandatory Mode · Domain/Group Exclusions" }
    ],
    businessCase: {
      headline: "Deliver mandatory policy acknowledgements and space-specific notices inside Confluence Cloud.",
      problem:
        "Organizations migrating from Data Center need space-targeted Confluence announcements for compliance acknowledgements, archival schedules, and external guest portals without relying on third-party servers.",
      solution:
        "Confluence Announcer brings full announcement lifecycle management to Confluence Cloud—supporting CSV space validation (including personal spaces), group & claimed-domain exclusions, custom logos, and unlicensed guest support.",
      outcomes: [
        "Enforces mandatory non-snoozable popups for critical ISO/security acknowledgements.",
        "Supports guests (unlicensedAccess) while safely excluding anonymous visitors.",
        "Validates up to 2,000 space keys via CSV before applying targeting rules."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Configure Spaces, Exclusions & Media",
        detail: "Admins target spaces (validated against Confluence REST API), exclude groups or claimed email domains, and optionally attach a custom logo."
      },
      {
        step: "02",
        title: "Confluence Background Script",
        detail: "Evaluates space keys, group memberships, email domains, and mandatory priority order on every Confluence page load."
      },
      {
        step: "03",
        title: "Popup / Flag & Guest Support",
        detail: "Displays prioritized dialogs or flags to licensed users and guests, sorting mandatory compliance notices to the front."
      },
      {
        step: "04",
        title: "Receipts & Confirmation History",
        detail: "Records per-user revision receipts in Forge KVS and exposes confirmed announcements under 'My announcements'."
      }
    ],
    modules: [
      { key: "sg-announcer-admin", type: "confluence:globalSettings", role: "Confluence Settings admin console & CSV space importer" },
      { key: "sg-announcer-background", type: "confluence:backgroundScript", role: "Runs on pages & guest portals to trigger active notices" },
      { key: "sg-announcer-mine", type: "confluence:globalPage", role: "Confirmed announcements archive (with unlicensedAccess)" },
      { key: "Forge KVS Images + State", type: "storage:app", role: "Stores announcements, shrunk logos & read receipts" }
    ],
    securityPosture:
      "Enforces Confluence administrator checks server-side, bounds image payloads safely in Forge KVS, and omits external network egress.",
    contactTopic: "Jira Cloud Migration & Architecture",
    i18n: {
      de: {
        shortTitle: "SG Announcer für Confluence (Forge)",
        tagline: "Bereichs- und zielgruppengenaue Popups sowie verpflichtende Compliance-Hinweise in Confluence Cloud – inklusive Gastzugang.",
        badge: "CONFLUENCE CLOUD · FORGE · GASTZUGANG",
        shortDesc: "Confluence-Cloud-Announcer mit Space-/Gruppen-/Domain-Targeting, verpflichtenden Popups ohne Snooze, CSV-Space-Import (bis 2.000 Spaces) und Gast-Unterstützung.",
        screenshotCaption: "Confluence Announcer Admin-Dashboard zur Verwaltung verpflichtender ISO-Richtlinien-Popups, bereichsbezogener Flags und Lesebestätigungen.",
        telemetry: [
          { label: "Plattform", value: "Confluence Cloud (Global Settings & Page)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React Custom UI" },
          { label: "Targeting-Umfang", value: "Bis 2.000 Spaces (inkl. ~Personal) + Gäste" },
          { label: "Funktionen", value: "Pflicht-Modus · Domain-/Gruppen-Ausschlüsse" }
        ],
        businessCase: {
          headline: "Verpflichtende Richtlinien-Bestätigungen und bereichsspezifische Hinweise direkt in Confluence Cloud ausspielen.",
          problem: "Bei der Migration von Data Center brauchen Unternehmen bereichsbezogene Confluence-Hinweise für Compliance, Archivierungen und Gast-Portale – ohne externe Drittanbieter-Server.",
          solution: "Confluence Announcer bringt das komplette Lifecycle-Management nach Confluence Cloud: CSV-Validierung (inklusive persönlicher Spaces), Gruppen-/Domain-Ausschlüsse, eigene Logos und Support für unlizenzierte Gäste.",
          outcomes: [
            "Erzwingt verpflichtende Popups ohne Snooze-Option für kritische ISO-/Security-Hinweise.",
            "Unterstützt Gäste (unlicensedAccess) bei sicherem Ausschluss anonymer Besucher.",
            "Validiert bis zu 2.000 Space-Keys per CSV vor Übernahme der Zielgruppenregeln."
          ]
        },
        howItWorks: [
          { step: "01", title: "Spaces, Ausschlüsse & Logo konfigurieren", detail: "Admins wählen Spaces (per Confluence-REST-API geprüft), schließen Gruppen oder Domains aus und hinterlegen optional ein Logo." },
          { step: "02", title: "Confluence Background Script", detail: "Prüft Space-Keys, Gruppen, E-Mail-Domains und Pflicht-Prioritäten bei jedem Seitenaufruf in Confluence." },
          { step: "03", title: "Popup / Flag & Gast-Unterstützung", detail: "Zeigt priorisierte Dialoge oder Flags für lizenzierte Nutzer und Gäste und sortiert Pflichthinweise nach vorn." },
          { step: "04", title: "Belege & Bestätigungs-Historie", detail: "Speichert Revisions-Quittungen in Forge KVS und zeigt bestätigte Hinweise unter 'My announcements'." }
        ],
        modules: [
          { key: "sg-announcer-admin", type: "confluence:globalSettings", role: "Admin-Konsole in Confluence Settings & CSV-Space-Import" },
          { key: "sg-announcer-background", type: "confluence:backgroundScript", role: "Läuft auf Seiten & Gastportalen zum Auslösen von Hinweisen" },
          { key: "sg-announcer-mine", type: "confluence:globalPage", role: "Archiv bestätigter Hinweise (inkl. unlicensedAccess)" },
          { key: "Forge KVS Images + State", type: "storage:app", role: "Speichert Ankündigungen, skalierte Logos & Lesebelege" }
        ],
        securityPosture: "Erzwingt serverseitige Confluence-Admin-Prüfungen, begrenzt Bild-Payloads sicher in Forge KVS und verzichtet auf externen Netzwerkverkehr."
      },
      it: {
        shortTitle: "SG Announcer per Confluence (Forge)",
        tagline: "Popup mirati per spazio e audience e avvisi di conformità obbligatori in Confluence Cloud — inclusi gli utenti guest.",
        badge: "CONFLUENCE CLOUD · FORGE · ACCESSO GUEST",
        shortDesc: "Announcer per Confluence Cloud con targeting per spazio/gruppo/dominio, popup obbligatori non posticipabili, import CSV fino a 2.000 spazi e supporto guest.",
        screenshotCaption: "Dashboard admin di Confluence Announcer per gestire popup obbligatori su policy ISO, flag per spazio, gruppi esclusi e tracciamento conferme.",
        telemetry: [
          { label: "Piattaforma", value: "Confluence Cloud (Global Settings & Page)" },
          { label: "Runtime & UI", value: "Forge Node.js 22 · React Custom UI" },
          { label: "Scala Targeting", value: "Fino a 2.000 Spazi (incl. ~Personali) + Guest" },
          { label: "Funzionalità", value: "Modalità Obbligatoria · Esclusioni Dominio" }
        ],
        businessCase: {
          headline: "Consegnare conferme di policy obbligatorie e avvisi per spazio direttamente in Confluence Cloud.",
          problem: "Le aziende che migrano da Data Center necessitano di annunci mirati per spazio su policy, archiviazioni e portali guest esterni senza appoggiarsi a server di terze parti.",
          solution: "Confluence Announcer porta la gestione completa degli annunci su Confluence Cloud con validazione CSV degli spazi (inclusi personali), esclusioni per gruppi/domini, loghi personalizzati e supporto guest.",
          outcomes: [
            "Impone popup obbligatori non posticipabili per conferme critiche ISO e sicurezza.",
            "Supporta gli ospiti (unlicensedAccess) escludendo in sicurezza i visitatori anonimi.",
            "Valida fino a 2.000 chiavi spazio via CSV prima di applicare il targeting."
          ]
        },
        howItWorks: [
          { step: "01", title: "Configurazione Spazi, Esclusioni & Logo", detail: "Gli admin selezionano gli spazi (validati via REST API), escludono gruppi o domini aziendali e allegano un logo." },
          { step: "02", title: "Background Script Confluence", detail: "Valuta chiavi spazio, gruppi, dominio email e priorità degli avvisi obbligatori al caricamento di ogni pagina." },
          { step: "03", title: "Popup / Flag & Supporto Guest", detail: "Mostra dialoghi o flag ad utenti e guest, dando sempre precedenza agli avvisi obbligatori di compliance." },
          { step: "04", title: "Ricevute & Storico Conferme", detail: "Salva le conferme per revisione in Forge KVS e le rende consultabili in 'My announcements'." }
        ],
        modules: [
          { key: "sg-announcer-admin", type: "confluence:globalSettings", role: "Console admin nelle impostazioni Confluence & import CSV spazi" },
          { key: "sg-announcer-background", type: "confluence:backgroundScript", role: "Attiva gli avvisi su pagine Confluence e portali guest" },
          { key: "sg-announcer-mine", type: "confluence:globalPage", role: "Archivio annunci confermati (con unlicensedAccess)" },
          { key: "Forge KVS Images + State", type: "storage:app", role: "Salva annunci, loghi ridimensionati e ricevute di lettura" }
        ],
        securityPosture: "Applica controlli lato server per amministratori Confluence, limita le dimensioni delle immagini in Forge KVS ed esclude qualsiasi egress di rete."
      }
    }
  },
  {
    slug: "job-collector",
    name: "Automated Job Searcher (job-collector)",
    shortTitle: "Automated Job Searcher Pipeline",
    tagline: "Scheduled daily Hermes cron pipeline scraping LinkedIn, karriere.at, and Indeed into SQLite with deterministic scoring and HTML email digests.",
    platform: "Local Automation",
    category: "automation",
    badge: "LOCAL PYTHON · HERMES CRON · ZERO TOKEN COST",
    badgeClass: "tag-automation",
    featuredOnHome: false,
    shortDesc:
      "Daily 19:30 Vienna pipeline scraping LinkedIn, karriere.at, and Indeed, deduplicating into SQLite, scoring with targeting_rules.json, and emailing an HTML table digest.",
    chips: ["Python", "SQLite (jobs.db)", "Hermes Cron", "HTML Email Digest"],
    screenshot: "assets/screenshots/job-collector.webp",
    screenshotCaption:
      "Daily job-collector digest summary showing scraped volume, SQLite deduplicated baseline across three job boards, and rule-scored matches.",
    telemetry: [
      { label: "Schedule", value: "Daily 19:30 (Europe/Vienna) Hermes Cron" },
      { label: "Sources", value: "LinkedIn · karriere.at · Indeed" },
      { label: "Storage & Scoring", value: "SQLite (jobs.db) · targeting_rules.json" },
      { label: "Runtime AI Cost", value: "100% Deterministic · 0 LLM Tokens/Run" }
    ],
    businessCase: {
      headline: "Never miss a senior Atlassian, Product Owner, or Application Manager role—without manual job-board scrolling.",
      problem:
        "Checking multiple Austrian and international job boards daily is repetitive, noisy, and full of reposted listings.",
      solution:
        "job-collector runs on a deterministic daily schedule, collects new postings across three boards, deduplicates against a persistent SQLite baseline, scores fit via JSON rules, and emails one clean HTML summary table.",
      outcomes: [
        "Processes ~190+ listings per run down to only brand-new, high-fit matches.",
        "Runs 100% locally with zero ongoing LLM token costs.",
        "Persists every seen job and suggested flag in SQLite for full auditability."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Scheduled Multi-Board Scrape",
        detail: "Hermes cron triggers the Python collector daily at 19:30 Europe/Vienna across LinkedIn, karriere.at, and Indeed."
      },
      {
        step: "02",
        title: "SQLite Baseline Deduplication",
        detail: "Normalizes URLs and job keys against jobs.db so previously seen postings are skipped automatically."
      },
      {
        step: "03",
        title: "Rule-Based Fit Scoring",
        detail: "Evaluates titles, locations, and work modes against targeting_rules.json with zero LLM token consumption."
      },
      {
        step: "04",
        title: "Consolidated HTML Digest",
        detail: "Formats matching roles into a clean HTML table emailed via SMTP and archived locally in digest_latest.md."
      }
    ],
    modules: [
      { key: "collectors/*", type: "Python Scrapers", role: "Board adapters for LinkedIn, karriere.at & Indeed" },
      { key: "jobs.db", type: "SQLite Store", role: "Persistent deduplication & suggested job history" },
      { key: "targeting_rules.json", type: "Scoring Config", role: "Deterministic keyword, location & seniority rules" },
      { key: "Hermes Cron (19:30)", type: "Scheduler + SMTP", role: "Automated evening execution and HTML email delivery" }
    ],
    securityPosture:
      "Runs entirely on local infrastructure using environment-isolated SMTP credentials and deterministic Python scripts with zero cloud telemetry.",
    contactTopic: "Automation / Scraping Pipeline",
    i18n: {
      de: {
        shortTitle: "Automatisierte Jobsuche-Pipeline",
        tagline: "Täglich geplante Hermes-Cron-Pipeline für LinkedIn, karriere.at und Indeed mit SQLite-Deduplizierung, Regel-Scoring und HTML-E-Mail-Digest.",
        platform: "Lokale Automatisierung",
        badge: "LOKALES PYTHON · HERMES CRON · ZERO TOKENS",
        shortDesc: "Tägliche 19:30-Wien-Pipeline, die LinkedIn, karriere.at und Indeed ausliest, in SQLite dedupliziert, anhand von targeting_rules.json bewertet und einen HTML-Digest mailt.",
        screenshotCaption: "Tägliche job-collector-Auswertung mit Gesamtvolumen, SQLite-Baseline über drei Jobportale und regelbasierten Top-Treffern.",
        telemetry: [
          { label: "Zeitplan", value: "Täglich 19:30 (Europe/Vienna) Hermes Cron" },
          { label: "Quellen", value: "LinkedIn · karriere.at · Indeed" },
          { label: "Speicher & Scoring", value: "SQLite (jobs.db) · targeting_rules.json" },
          { label: "Laufzeit-KI-Kosten", value: "100 % Deterministisch · 0 Token/Lauf" }
        ],
        businessCase: {
          headline: "Keine Senior-Atlassian-, Product-Owner- oder Application-Manager-Stelle verpassen – ohne manuelles Suchen.",
          problem: "Tägliches Prüfen mehrerer österreichischer und internationaler Jobportale ist zeitraubend, unübersichtlich und voller wiederholter Anzeigen.",
          solution: "job-collector läuft deterministisch nach Zeitplan, sammelt neue Stellen auf drei Portalen, dedupliziert gegen eine SQLite-Datenbank, bewertet die Passung per JSON-Regeln und sendet eine übersichtliche HTML-Tabelle per E-Mail.",
          outcomes: [
            "Filtert ~190+ Anzeigen pro Lauf auf ausschließlich neue, hochrelevante Treffer herunter.",
            "Läuft 100 % lokal ohne laufende LLM-Token-Kosten.",
            "Speichert alle gesehenen und vorgeschlagenen Jobs revisionssicher in SQLite."
          ]
        },
        howItWorks: [
          { step: "01", title: "Geplanter Multi-Portal-Abruf", detail: "Hermes Cron startet den Python-Collector täglich um 19:30 Europe/Vienna für LinkedIn, karriere.at und Indeed." },
          { step: "02", title: "SQLite-Baseline-Deduplizierung", detail: "Normalisiert URLs und Job-IDs gegen jobs.db, sodass bekannte Stellen automatisch übersprungen werden." },
          { step: "03", title: "Regelbasiertes Fit-Scoring", detail: "Bewertet Titel, Standort und Arbeitsmodell anhand von targeting_rules.json ohne Token-Verbrauch." },
          { step: "04", title: "Kompakter HTML-Digest", detail: "Formatiert passende Rollen als HTML-Tabelle per SMTP und archiviert den Bericht lokal in digest_latest.md." }
        ],
        modules: [
          { key: "collectors/*", type: "Python-Scraper", role: "Portal-Adapter für LinkedIn, karriere.at & Indeed" },
          { key: "jobs.db", type: "SQLite-Datenbank", role: "Dauerhafte Deduplizierung & Verlaufsprotokoll" },
          { key: "targeting_rules.json", type: "Scoring-Regeln", role: "Deterministische Keyword-, Orts- & Senioritätsregeln" },
          { key: "Hermes Cron (19:30)", type: "Scheduler + SMTP", role: "Automatisierte Abend-Ausführung und E-Mail-Versand" }
        ],
        securityPosture: "Läuft vollständig auf lokaler Infrastruktur mit umgebungsisolierten SMTP-Zugangsdaten und deterministischem Python ohne Cloud-Telemetrie."
      },
      it: {
        shortTitle: "Pipeline Ricerca Lavoro Automatizzata",
        tagline: "Pipeline giornaliera Hermes cron su LinkedIn, karriere.at e Indeed con deduplicazione SQLite, scoring deterministico e digest HTML via email.",
        platform: "Automazione Locale",
        badge: "PYTHON LOCALE · HERMES CRON · ZERO TOKEN",
        shortDesc: "Pipeline giornaliera alle 19:30 (Vienna) che raccoglie annunci da LinkedIn, karriere.at e Indeed, deduplica in SQLite, assegna punteggi e invia una tabella HTML via email.",
        screenshotCaption: "Riepilogo giornaliero di job-collector con volumi raccolti, baseline SQLite su tre portali e offerte ad alta compatibilità.",
        telemetry: [
          { label: "Pianificazione", value: "Ogni giorno 19:30 (Europe/Vienna) Hermes Cron" },
          { label: "Fonti", value: "LinkedIn · karriere.at · Indeed" },
          { label: "Storage & Scoring", value: "SQLite (jobs.db) · targeting_rules.json" },
          { label: "Costo AI Runtime", value: "100% Deterministico · 0 Token/Esecuzione" }
        ],
        businessCase: {
          headline: "Non perdere ruoli senior Atlassian, Product Owner o Application Manager senza scorrere i portali a mano.",
          problem: "Controllare ogni giorno più portali lavoro austriaci e internazionali è ripetitivo, dispersivo e pieno di annunci ripubblicati.",
          solution: "job-collector gira su pianificazione fissa, raccoglie solo i nuovi annunci da tre portali, li deduplica su SQLite, calcola l'affinità tramite regole JSON e invia una tabella HTML pulita via email.",
          outcomes: [
            "Riduce ~190+ annunci per ciclo ai soli nuovi profili realmente rilevanti.",
            "Gira 100% in locale con zero costi ricorrenti di token LLM.",
            "Conserva ogni annuncio visto e suggerito in SQLite per piena tracciabilità."
          ]
        },
        howItWorks: [
          { step: "01", title: "Raccolta Multi-Portale Pianificata", detail: "Hermes cron avvia il collector Python alle 19:30 Europe/Vienna su LinkedIn, karriere.at e Indeed." },
          { step: "02", title: "Deduplicazione su Baseline SQLite", detail: "Normalizza URL e identificativi rispetto a jobs.db saltando automaticamente gli annunci già visti." },
          { step: "03", title: "Valutazione a Regole Deterministic", detail: "Analizza titoli, località e modalità di lavoro con targeting_rules.json senza consumare token LLM." },
          { step: "04", title: "Digest HTML Consolidato", detail: "Formatta le posizioni compatibili in una tabella HTML inviata via SMTP e salvata in digest_latest.md." }
        ],
        modules: [
          { key: "collectors/*", type: "Scraper Python", role: "Adattatori per LinkedIn, karriere.at & Indeed" },
          { key: "jobs.db", type: "Database SQLite", role: "Deduplicazione persistente e storico suggerimenti" },
          { key: "targeting_rules.json", type: "Config Scoring", role: "Regole deterministiche per parole chiave, città e seniority" },
          { key: "Hermes Cron (19:30)", type: "Scheduler + SMTP", role: "Esecuzione serale automatica e invio email HTML" }
        ],
        securityPosture: "Eseguita interamente su infrastruttura locale con credenziali SMTP isolate nell'ambiente e script Python deterministici senza telemetria cloud."
      }
    }
  },
  {
    slug: "real-estate-scraper",
    name: "Austrian Real Estate Scraper",
    shortTitle: "Hermes Immo Scraper Studio",
    tagline: "Multi-portal Austrian property monitor with cross-portal deduplication, SQLite price-change tracking, manual/cron UI, and SMTP digests.",
    platform: "Local Automation",
    category: "automation",
    badge: "FASTAPI · MULTI-PORTAL · 14/14 PYTEST",
    badgeClass: "tag-live",
    featuredOnHome: false,
    shortDesc:
      "Monitors Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien, and Ohne-Makler with cross-portal deduplication, FastAPI control studio, and verified tests.",
    chips: ["FastAPI / Python", "5 Austrian Portals", "Cross-Portal Dedupe", "pytest (14/14)"],
    screenshot: "assets/screenshots/real-estate-scraper.webp",
    screenshotCaption:
      "Immo Scraper Studio web interface showing live filter controls, portal runner status, and deduplicated Austrian property listings.",
    telemetry: [
      { label: "Portals Covered", value: "Willhaben, ImmoScout24, Immowelt, Standard, Ohne-Makler" },
      { label: "Stack", value: "Python 3.12 · FastAPI · SQLite" },
      { label: "Verification", value: "14/14 Automated pytest Tests Passing" },
      { label: "Scheduling", value: "Hermes Cron + Manual Studio Runner UI" }
    ],
    businessCase: {
      headline: "Spot genuine Austrian property opportunities first across five fragmented portals without duplicate noise.",
      problem:
        "Austrian property listings are duplicated across five portals by agencies and brokers, making price drops hard to track and manual filtering slow.",
      solution:
        "Immo Scraper Studio unifies all five portals into one local FastAPI studio and SQLite database, performing exact and cross-portal deduplication, tracking price updates, and dispatching digests on schedule or on demand.",
      outcomes: [
        "Eliminates duplicate agency reposts across Willhaben, ImmoScout24, Immowelt, Der Standard, and Ohne-Makler.",
        "Separates manual filter-tuning runs from automated scheduled SMTP email digests.",
        "Verified end-to-end with 14/14 passing pytest specs covering dedupe, cron validation, and API workflows."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Five-Portal Adapter Ingestion",
        detail: "Fetches listings across Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien, and Ohne-Makler."
      },
      {
        step: "02",
        title: "Exact & Cross-Portal Deduplication",
        detail: "Matches canonical IDs and cross-portal property signatures while updating historical price changes in SQLite."
      },
      {
        step: "03",
        title: "Studio Control & Filter UI",
        detail: "FastAPI web UI lets the user refine region/budget filters, run manual scans without inbox spam, and inspect runner logs."
      },
      {
        step: "04",
        title: "Cron Sync & Email Digest",
        detail: "Validates cron expressions safely for Europe/Vienna and sends ranked new-listing digests automatically on scheduled runs."
      }
    ],
    modules: [
      { key: "app/runner.py", type: "Orchestrator", role: "Coordinates manual & scheduled multi-portal runs" },
      { key: "app/database.py", type: "SQLite + Migrations", role: "Stores listings, price deltas, settings & auto-email flags" },
      { key: "tests/test_dedup.py", type: "pytest Suite", role: "Verifies exact/cross-portal deduplication & API flows" },
      { key: "Hermes Cron Sync", type: "Scheduler", role: "Safe subprocess sync with Europe/Vienna cron rules" }
    ],
    securityPosture:
      "Runs locally with validated cron expressions, safe subprocess invocation, and automated pytest regression coverage across API, cron, and deduplication logic.",
    contactTopic: "Automation / Scraping Pipeline",
    i18n: {
      de: {
        shortTitle: "Hermes Immo Scraper Studio",
        tagline: "Multi-Portal-Immobilienmonitor für Österreich mit portalübergreifender Deduplizierung, SQLite-Preishistorie, Studio-UI und SMTP-Digests.",
        platform: "Lokale Automatisierung",
        badge: "FASTAPI · MULTI-PORTAL · 14/14 PYTEST",
        shortDesc: "Überwacht Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien und Ohne-Makler mit portalübergreifender Deduplizierung, FastAPI-Studio und verifizierten Tests.",
        screenshotCaption: "Weboberfläche von Immo Scraper Studio mit Filterprofilen, Portal-Schaltern, Live-Runner-Status und E-Mail-Steuerung.",
        telemetry: [
          { label: "Abgedeckte Portale", value: "Willhaben, ImmoScout24, Immowelt, Standard, Ohne-Makler" },
          { label: "Stack", value: "Python 3.12 · FastAPI · SQLite" },
          { label: "Verifizierung", value: "14/14 automatisierte pytest-Tests bestanden" },
          { label: "Zeitplan", value: "Hermes Cron + Manuelle Studio-Oberfläche" }
        ],
        businessCase: {
          headline: "Echte Immobilienangebote in Österreich über fünf Portale hinweg zuerst entdecken – ohne Duplikat-Rauschen.",
          problem: "Österreichische Immobilieninserate werden von Maklern parallel auf fünf Portalen geschaltet, was Preisänderungen schwer erkennbar und manuelle Filterung mühsam macht.",
          solution: "Immo Scraper Studio bündelt alle fünf Portale in einer lokalen FastAPI-Oberfläche mit SQLite-Datenbank, exakter sowie portalübergreifender Deduplizierung, Preis-Tracking und geplanten E-Mail-Digests.",
          outcomes: [
            "Entfernt doppelte Makler-Inserate über Willhaben, ImmoScout24, Immowelt, Der Standard und Ohne-Makler.",
            "Trennt manuelle Filter-Testläufe sauber vom automatischen SMTP-Digest-Versand.",
            "End-to-End verifiziert durch 14/14 bestandene pytest-Tests für Deduplizierung, Cron und API."
          ]
        },
        howItWorks: [
          { step: "01", title: "5-Portal-Datenabruf", detail: "Liest Inserate über Adapter für Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien und Ohne-Makler ein." },
          { step: "02", title: "Exakte & Cross-Portal-Deduplizierung", detail: "Gleicht kanonische IDs sowie Objekt-Signaturen ab und aktualisiert Preisänderungen in SQLite." },
          { step: "03", title: "Studio-Filter & Runner-UI", detail: "FastAPI-Weboberfläche zum Anpassen von Region/Budget, Ausführen manueller Läufe ohne Postfach-Spam und Log-Ansicht." },
          { step: "04", title: "Cron-Sync & E-Mail-Digest", detail: "Validiert Cron-Ausdrücke sicher für Europe/Vienna und versendet bei geplanten Läufen automatisch gerankte Digests." }
        ],
        modules: [
          { key: "app/runner.py", type: "Orchestrator", role: "Steuert manuelle & geplante Multi-Portal-Läufe" },
          { key: "app/database.py", type: "SQLite + Migrationen", role: "Speichert Inserate, Preisdeltas, Einstellungen & Mail-Flags" },
          { key: "tests/test_dedup.py", type: "pytest-Suite", role: "Prüft exakte/Cross-Portal-Deduplizierung & API-Flows" },
          { key: "Hermes Cron Sync", type: "Scheduler", role: "Sichere Subprocess-Synchronisation mit Europe/Vienna-Cron" }
        ],
        securityPosture: "Läuft lokal mit validierten Cron-Ausdrücken, sicherer Subprocess-Ausführung und automatischer pytest-Abdeckung über API, Cron und Deduplizierung."
      },
      it: {
        shortTitle: "Hermes Immo Scraper Studio",
        tagline: "Monitor immobiliare multi-portale per l'Austria con deduplicazione cross-portale, storico prezzi SQLite, UI manuale/cron e digest SMTP.",
        platform: "Automazione Locale",
        badge: "FASTAPI · MULTI-PORTALE · 14/14 PYTEST",
        shortDesc: "Monitora Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien e Ohne-Makler con deduplicazione cross-portale, studio FastAPI e test verificati.",
        screenshotCaption: "Interfaccia web di Immo Scraper Studio con filtri di ricerca, toggle per i portali, terminale live e gestione digest email.",
        telemetry: [
          { label: "Portali Coperti", value: "Willhaben, ImmoScout24, Immowelt, Standard, Ohne-Makler" },
          { label: "Stack", value: "Python 3.12 · FastAPI · SQLite" },
          { label: "Verifica", value: "14/14 Test Automatici pytest Superati" },
          { label: "Pianificazione", value: "Hermes Cron + Interfaccia Studio Manuale" }
        ],
        businessCase: {
          headline: "Individuare per primi le reali opportunità immobiliari austriache su cinque portali senza duplicati.",
          problem: "Gli annunci immobiliari in Austria vengono replicati dalle agenzie su cinque portali diversi, rendendo difficile tracciare i cali di prezzo e lento il filtro manuale.",
          solution: "Immo Scraper Studio unifica tutti e cinque i portali in uno studio locale FastAPI + SQLite con deduplicazione esatta e cross-portale, tracking dei prezzi e digest email schedulati o manuali.",
          outcomes: [
            "Elimina gli annunci duplicati tra Willhaben, ImmoScout24, Immowelt, Der Standard e Ohne-Makler.",
            "Separa le prove manuali dei filtri dall'invio automatico dei digest SMTP pianificati.",
            "Verificato end-to-end con 14/14 test pytest su deduplicazione, validazione cron e workflow API."
          ]
        },
        howItWorks: [
          { step: "01", title: "Raccolta da Cinque Portali", detail: "Estrae gli annunci tramite adattatori per Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien e Ohne-Makler." },
          { step: "02", title: "Deduplicazione Esatta & Cross-Portale", detail: "Confronta ID canonici e firme degli immobili aggiornando lo storico prezzi in SQLite." },
          { step: "03", title: "Interfaccia Studio & Filtri", detail: "Web UI FastAPI per affinare filtri di zona/budget, lanciare scansioni manuali senza intasare la posta e leggere i log." },
          { step: "04", title: "Sync Cron & Digest Email", detail: "Valida in sicurezza le espressioni cron per Europe/Vienna e invia automaticamente digest ordinati." }
        ],
        modules: [
          { key: "app/runner.py", type: "Orchestrator", role: "Coordina esecuzioni manuali e schedulate multi-portale" },
          { key: "app/database.py", type: "SQLite + Migrazioni", role: "Salva annunci, variazioni prezzo, impostazioni e flag email" },
          { key: "tests/test_dedup.py", type: "Suite pytest", role: "Verifica deduplicazione esatta/cross-portale e flussi API" },
          { key: "Hermes Cron Sync", type: "Scheduler", role: "Sincronizzazione sicura dei job cron per Europe/Vienna" }
        ],
        securityPosture: "Eseguito in locale con espressioni cron validate, invocazione sicura dei sottoprocessi e copertura automatica pytest su API, cron e deduplicazione."
      }
    }
  },
  {
    slug: "mr-badger-website",
    name: "Mr. Badger — Italian Coffee Expert",
    shortTitle: "Mr. Badger — Brand & E-Commerce Website",
    tagline: "Conversion-focused landing page and online shop for Vienna's Italian coffee brand Mr. Badger, crafted strictly to official brand guidelines.",
    platform: "Web & Brand Design",
    category: "automation",
    badge: "BRAND WEBSITE · LIVE ON GITHUB PAGES",
    badgeClass: "tag-automation",
    featuredOnHome: false,
    liveUrl: "https://taxus91-cmd.github.io/mr-badger-website/",
    shortDesc:
      "Official brand storefront for Mr. Badger (Vienna) featuring the 4-color guideline palette, Gambarino & Be Vietnam Pro typography, EN/DE language switcher, Account login/register modal, and interactive bundles.",
    chips: ["Brand Guidelines UI", "EN/DE Switcher", "Account Modal & Cart", "GitHub Pages"],
    screenshot: "assets/screenshots/mr-badger-website.webp",
    screenshotCaption:
      "Mr. Badger hero and navigation bar featuring the EN/DE language switcher, Account modal trigger, Burgundy/Cream/Latte palette, arch-framed espresso photography, and batch availability bar.",
    telemetry: [
      { label: "Platform", value: "Static Web App · GitHub Pages (HTTPS)" },
      { label: "Brand System", value: "4-Color Palette · Gambarino & Be Vietnam Pro" },
      { label: "UX Components", value: "EN/DE i18n, Account Modal, Bundles, Cart & FAQ" },
      { label: "Live URL", value: "taxus91-cmd.github.io/mr-badger-website" }
    ],
    businessCase: {
      headline: "Translate a luxury Italian coffee brand booklet into a high-converting digital storefront.",
      problem:
        "Early draft templates clashed with Mr. Badger's official Brand Guideline Booklet—using off-brand colors, generic fonts, and inconsistent logo placements that diluted the artisanal Vienna-meets-Italy positioning.",
      solution:
        "Rebuilt the storefront from the ground up using the exact four-color brand palette (Burgundy Brown, Coffee Bean Brown, Cream, Latte), locally bundled Gambarino & Be Vietnam Pro fonts, official SVG logo variants for light/dark surfaces, and a conversion-oriented layout with value-anchored coffee bundles and loyalty Stempelkarte.",
      outcomes: [
        "100% alignment with the official Mr. Badger Brand Guideline Booklet across colors, typography, logos, and trademarked keyvisuals.",
        "Conversion-focused structure featuring a live roast-batch bar, bundle selector, interactive roasting journey, comparison table, and FAQ accordion.",
        "Zero-dependency static architecture deployed publicly on GitHub Pages with instant load times and responsive mobile layout."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "Brand Token & Typography System",
        detail: "Encodes Burgundy Brown (#78211C), Coffee Bean Brown (#370D05), Cream (#E2D3BA), and Latte (#FFF4E5) alongside locally hosted Gambarino and Be Vietnam Pro webfonts."
      },
      {
        step: "02",
        title: "Official SVG Logo & Keyvisual Rules",
        detail: "Applies primary, long, circle, and logomark SVG variants according to light/dark background rules and pairs them with web-optimized photography and badger illustrations."
      },
      {
        step: "03",
        title: "Conversion & Shop Interactions",
        detail: "Combines sticky roast-batch availability, arch-framed hero trust cards, Genuss-Vorrat & Probier-Set bundles, Stempelkarte loyalty showcase, comparison table, and interactive cart/FAQ controls."
      },
      {
        step: "04",
        title: "Static Delivery on GitHub Pages",
        detail: "Published as a fast, self-contained static repository with HTTPS enforced and zero third-party runtime dependencies."
      }
    ],
    modules: [
      { key: "index.html", type: "Storefront UI", role: "Responsive landing page, bundle shop, comparison table & FAQ accordion" },
      { key: "assets/fonts/", type: "Local Webfonts", role: "Bundled Gambarino serif & Be Vietnam Pro variable sans-serif" },
      { key: "assets/logos/", type: "SVG Brand Kit", role: "Primary, Long, Circle, Logomark & Favicon variants for light/dark surfaces" },
      { key: "assets/keyvisuals/", type: "Illustrations & Media", role: "Trademarked badger illustrations & web-optimized espresso photography" }
    ],
    securityPosture:
      "Pure static HTML/CSS/JS site with locally bundled fonts and assets, zero third-party tracking scripts, and HTTPS enforced via GitHub Pages.",
    contactTopic: "Automation / Scraping Pipeline",
    i18n: {
      de: {
        shortTitle: "Mr. Badger — Marken- & Shop-Website",
        tagline: "Konversionsstarke Landingpage und Online-Shop für die Wiener Kaffee-Marke Mr. Badger – exakt nach dem offiziellen Brand Guideline Booklet umgesetzt.",
        platform: "Web- & Markendesign",
        badge: "MARKEN-WEBSITE · LIVE AUF GITHUB PAGES",
        shortDesc: "Offizielle Marken-Storefront für Mr. Badger (Wien) mit 4-Farben-Palette, Gambarino- & Be-Vietnam-Pro-Typografie, EN/DE-Sprachumschalter, Account-Login/Registrierung und Genuss-Paketen.",
        screenshotCaption: "Mr. Badger Hero-Bereich mit EN/DE-Sprachumschalter, Account-Modal, offizieller Farbpalette, Bogen-Fotografie und Röstchargen-Leiste.",
        telemetry: [
          { label: "Plattform", value: "Statische Web-App · GitHub Pages (HTTPS)" },
          { label: "Markensystem", value: "4-Farben-Palette · Gambarino & Be Vietnam Pro" },
          { label: "UX-Komponenten", value: "EN/DE i18n, Account-Modal, Pakete, Warenkorb & FAQ" },
          { label: "Live-URL", value: "taxus91-cmd.github.io/mr-badger-website" }
        ],
        businessCase: {
          headline: "Ein hochwertiges italienisches Kaffee-Markenhandbuch in einen konversionsstarken digitalen Auftritt übersetzen.",
          problem: "Frühere Entwürfe wichen vom offiziellen Brand Guideline Booklet ab – mit falschen Farben, generischen Schriften und uneinheitlichen Logos, die die Markenidentität verwässerten.",
          solution: "Kompletter Neuaufbau auf Basis der exakten Vier-Farben-Palette (Burgundy Brown, Coffee Bean Brown, Cream, Latte), lokal eingebundener Gambarino- & Be-Vietnam-Pro-Schriften, offizieller SVG-Logos und konversionsorientierter Genuss-Pakete inklusive Stempelkarte.",
          outcomes: [
            "100 % treu zum offiziellen Mr. Badger Brand Guideline Booklet bei Farben, Typografie, Logos und Keyvisuals.",
            "Klare Verkaufsstruktur mit Röstchargen-Anzeige, Paketauswahl, 5-stufiger Röstungsreise, Vergleichstabelle und FAQ-Akkordeon.",
            "Abhängigkeitsfreie statische Architektur auf GitHub Pages mit schnellen Ladezeiten und responsivem Layout."
          ]
        },
        howItWorks: [
          { step: "01", title: "Farb-Tokens & Typografie-System", detail: "Implementiert Burgundy Brown (#78211C), Coffee Bean Brown (#370D05), Cream (#E2D3BA) und Latte (#FFF4E5) mit lokal gehosteten Webfonts." },
          { step: "02", title: "Offizielle SVG-Logos & Keyvisuals", detail: "Setzt Primary-, Long-, Circle- und Logomark-SVGs regelkonform auf hellen/dunklen Hintergründen neben optimierter Fotografie ein." },
          { step: "03", title: "Conversion- & Shop-Interaktionen", detail: "Verbindet Röstchargen-Leiste, Genuss-Vorrat & Probier-Set, Stempelkarte, Vergleichstabelle sowie Warenkorb- und FAQ-Elemente." },
          { step: "04", title: "Statisches Hosting auf GitHub Pages", detail: "Ausgeliefert als schnelles, eigenständiges statisches Repository mit erzwungenem HTTPS." }
        ],
        modules: [
          { key: "index.html", type: "Storefront-UI", role: "Responsive Landingpage, Paket-Shop, Vergleichstabelle & FAQ" },
          { key: "assets/fonts/", type: "Lokale Webfonts", role: "Eingebundene Gambarino-Serif & Be-Vietnam-Pro-Variable-Fonts" },
          { key: "assets/logos/", type: "SVG-Brand-Kit", role: "Primary-, Long-, Circle-, Logomark- & Favicon-Varianten" },
          { key: "assets/keyvisuals/", type: "Illustrationen & Medien", role: "Geschützte Dachs-Illustrationen & optimierte Espresso-Fotos" }
        ],
        securityPosture: "Reine statische HTML/CSS/JS-Website mit lokal gebündelten Schriften und Assets, ohne Drittanbieter-Tracker und mit erzwungenem HTTPS über GitHub Pages."
      },
      it: {
        shortTitle: "Mr. Badger — Sito Brand & E-Commerce",
        tagline: "Landing page e shop online orientati alla conversione per il brand di caffè italiano a Vienna Mr. Badger, fedele al 100% al Brand Guideline Booklet.",
        platform: "Web & Brand Design",
        badge: "SITO BRAND · LIVE SU GITHUB PAGES",
        shortDesc: "Vetrina e-commerce ufficiale per Mr. Badger (Vienna) con palette a 4 colori, font Gambarino & Be Vietnam Pro, selettore EN/DE, modale Account Login/Registrazione e bundle prodotto.",
        screenshotCaption: "Sezione hero di Mr. Badger con selettore EN/DE, accesso Account, palette ufficiale, fotografia espresso ad arco e barra disponibilità lotto.",
        telemetry: [
          { label: "Piattaforma", value: "Web App Statica · GitHub Pages (HTTPS)" },
          { label: "Identità Visiva", value: "Palette 4 Colori · Gambarino & Be Vietnam Pro" },
          { label: "Componenti UX", value: "EN/DE i18n, Modale Account, Bundle, Carrello & FAQ" },
          { label: "URL Live", value: "taxus91-cmd.github.io/mr-badger-website" }
        ],
        businessCase: {
          headline: "Tradurre un brand book di caffè italiano artigianale in una vetrina digitale ad alta conversione.",
          problem: "Le bozze iniziali si discostavano dal Brand Guideline Booklet ufficiale con colori non coerenti, font generici e loghi usati in modo disomogeneo.",
          solution: "Ricostruzione completa secondo la palette ufficiale a 4 colori (Burgundy Brown, Coffee Bean Brown, Cream, Latte), font locali Gambarino & Be Vietnam Pro, varianti SVG ufficiali e struttura e-commerce con bundle e Stempelkarte.",
          outcomes: [
            "Piena aderenza al Brand Guideline Booklet ufficiale per colori, tipografia, loghi e illustrazioni registrate.",
            "Struttura orientata alla conversione con barra lotto di tostatura, pacchetti Genuss-Vorrat, tabella comparativa e FAQ.",
            "Architettura statica senza dipendenze pubblicata su GitHub Pages con caricamento istantaneo e layout responsive."
          ]
        },
        howItWorks: [
          { step: "01", title: "Token Colore & Sistema Tipografico", detail: "Codifica Burgundy Brown (#78211C), Coffee Bean Brown (#370D05), Cream (#E2D3BA) e Latte (#FFF4E5) con webfont ospitati localmente." },
          { step: "02", title: "Regole Logo SVG & Keyvisual", detail: "Applica le varianti Primary, Long, Circle e Logomark secondo le regole di contrasto insieme a foto ottimizzate e illustrazioni." },
          { step: "03", title: "Esperienza Shop & Conversione", detail: "Integra barra lotto, bundle degustazione, Stempelkarte fedeltà, confronto prodotti, carrello interattivo e fisarmonica FAQ." },
          { step: "04", title: "Pubblicazione Statica su GitHub Pages", detail: "Distribuita come repository statico autonomo con HTTPS attivo e zero dipendenze esterne." }
        ],
        modules: [
          { key: "index.html", type: "UI Storefront", role: "Landing page responsive, shop bundle, tabella comparativa e FAQ" },
          { key: "assets/fonts/", type: "Webfont Locali", role: "Font Gambarino serif e Be Vietnam Pro variabile inclusi localmente" },
          { key: "assets/logos/", type: "Brand Kit SVG", role: "Varianti Primary, Long, Circle, Logomark e Favicon" },
          { key: "assets/keyvisuals/", type: "Illustrazioni & Foto", role: "Illustrazioni registrate del tasso e fotografie espresso ottimizzate" }
        ],
        securityPosture: "Sito statico HTML/CSS/JS puro con font e asset inclusi localmente, zero tracker di terze parti e HTTPS forzato tramite GitHub Pages."
      }
    }
  },
  {
    slug: "bill-optimizer",
    name: "Bill Optimizer — Local Bills & Insurance Analyzer",
    shortTitle: "Bill Optimizer (Bills & Insurance · Local AI)",
    tagline: "Privacy-first local utility, telecom, and insurance analyzer for Austria, Italy, and Hungary—with a 2-pillar Bills & Insurance UI, dynamic EN/DE/IT/HU switcher, WCAG AA Dark Mode, and native macOS .app launcher.",
    platform: "macOS App · React + FastAPI · Local AI",
    category: "automation",
    badge: "100% LOCAL AI · BILLS & INSURANCE",
    badgeClass: "tag-live",
    featuredOnHome: false,
    shortDesc:
      "Privacy-first macOS & web app parsing utility, telecom, and insurance bills (Car, Life, House) locally via Docling + Ollama, comparing AT/IT/HU markets with dynamic EN/DE/IT/HU localization and WCAG AA Dark Mode.",
    chips: ["React + FastAPI", "Bills & Insurance", "Docling + Ollama", "macOS .app"],
    screenshot: "assets/screenshots/bill-optimizer.webp",
    screenshotCaption:
      "Bill Optimizer 2-pillar Bills & Insurance interface in WCAG AA Dark Mode showing the 3-country toggle (Austria, Italy, Hungary), country-reactive language switcher (EN/DE/IT/HU), local Ollama extraction, and Car/Life/House insurance comparison.",
    telemetry: [
      { label: "Platform", value: "Native macOS .app · React/TS + FastAPI · WCAG AA Dark Mode" },
      { label: "Local AI Stack", value: "Docling + pdfplumber/pypdf Fallback + Ollama Auto-Select" },
      { label: "Coverage", value: "Utilities, Telecom & Insurance (Car, Life, House)" },
      { label: "Markets & i18n", value: "AT, IT & HU · Dynamic EN/DE, EN/IT, EN/HU Switcher" }
    ],
    businessCase: {
      headline: "Spot overpayments across energy, telecom, and insurance policies without ever uploading IBANs or policy documents to the cloud.",
      problem:
        "Household utility bills and Car/Life/House insurance policies contain highly sensitive personal data (IBANs, addresses, meter IDs, VINs), while commercial comparison portals push 'trap tariffs' with steep Year-2 hikes and vary wildly across Austria, Italy, and Hungary.",
      solution:
        "Bill Optimizer runs 100% locally on Apple Silicon via a one-click signed macOS app launcher (`Bill Optimizer.app`). It parses PDFs and photos using Docling (with `pdfplumber`/`pypdf` fallback) + auto-selected Ollama models under Pydantic v2 schemas, benchmarks Utilities/Telecom (E-Control API & scrapers) plus Car, Life, and House Insurance across AT/IT/HU, and flags Year-2 trap hikes or >€100/yr savings.",
      outcomes: [
        "Expanded into a unified 2-pillar Bills & Insurance workbench covering Electricity, Gas, Internet, Mobile, and Car/Life/House insurance across AT, IT, and HU.",
        "Zero cloud uploads—IBANs, addresses, meter IDs, and insurance policies stay 100% local via a one-click macOS desktop app launcher.",
        "Country-reactive 4-language UI (EN/DE, EN/IT, EN/HU) with WCAG AA Light/Dark theme, Year-1 vs. Year-2 trap detection, and automated expiry alerts."
      ]
    },
    howItWorks: [
      {
        step: "01",
        title: "One-Click Local Launch & PDF/Vision Extraction",
        detail: "The signed macOS `Bill Optimizer.app` auto-starts Ollama and the local FastAPI + React server. Documents parse via Docling (with `pdfplumber`/`pypdf` fallback) into strict Pydantic v2 JSON using auto-selected local Ollama models."
      },
      {
        step: "02",
        title: "Arithmetic Sanity Check & Editor",
        detail: "Validates extracted unit rates against printed invoice/policy totals, flagging >35% discrepancies before ranking, with an interactive editor for both utility bills and insurance policies."
      },
      {
        step: "03",
        title: "2-Pillar, 3-Country Benchmarking (AT / IT / HU)",
        detail: "Queries Austria's E-Control Tarifkalkulator REST API, Playwright telecom scrapers, and the dedicated Insurance client (`insurance_client.py`) across Car, Life, and House coverage with localized portals and VAT."
      },
      {
        step: "04",
        title: "Trap-Tariff Ranking, Charts & Expiry Alerts",
        detail: "Compares Year-1 (with switching bonus) vs. Year-2 post-bonus costs in grouped charts, flags trap tariffs, and fires alerts for >€100/yr savings or contracts/policies ending within 60 days."
      }
    ],
    modules: [
      { key: "api.py + frontend/", type: "React + FastAPI", role: "2-pillar Bills & Insurance UI with WCAG AA Dark Mode & dynamic EN/DE/IT/HU i18n" },
      { key: "src/extractor.py", type: "Docling + Ollama", role: "100% local PDF/image extraction with pdfplumber/pypdf fallback & Ollama auto-select" },
      { key: "src/tariffs/insurance_client.py", type: "Insurance & Tariffs", role: "Car, Life & House insurance benchmarks alongside E-Control & Playwright telecom scrapers" },
      { key: "Bill Optimizer.app", type: "macOS Launcher", role: "Compiled Mach-O desktop applet (osacompile) auto-starting Ollama + local server" }
    ],
    securityPosture:
      "100% local execution on Apple Silicon via Docling, pdfplumber/pypdf, and Ollama—launched locally via `Bill Optimizer.app`. Personal bills, insurance policies, IBANs, and meter IDs never leave the user's machine.",
    contactTopic: "Automation / Scraping Pipeline",
    i18n: {
      de: {
        shortTitle: "Bill Optimizer (Rechnungen & Versicherungen · Lokale KI)",
        tagline: "Datenschutzfreundlicher lokaler Energie-, Telekom- & Versicherungsprüfer für Österreich, Italien und Ungarn – mit 2-Säulen-UI, EN/DE/IT/HU-Umschalter, WCAG-AA-Dark-Mode und macOS-.app.",
        platform: "macOS App · React + FastAPI · Lokale KI",
        badge: "100 % LOKALE KI · RECHNUNGEN & VERSICHERUNGEN",
        shortDesc: "Lokale macOS- & Web-App für Energie-, Telekom- und Versicherungsrechnungen (KFZ, Leben, Haushalt) via Docling + Ollama mit AT/IT/HU-Vergleich, EN/DE/IT/HU und WCAG-AA-Dark-Mode.",
        screenshotCaption: "Bill Optimizer 2-Säulen-Oberfläche (Rechnungen & Versicherungen) im WCAG-AA-Dark-Mode mit 3-Länder-Umschalter (AT/IT/HU), dynamischer Sprachwahl und lokalem Ollama-Upload.",
        telemetry: [
          { label: "Plattform", value: "Native macOS .app · React/TS + FastAPI · WCAG AA Dark Mode" },
          { label: "Lokaler KI-Stack", value: "Docling + pdfplumber/pypdf-Fallback + Ollama Auto-Select" },
          { label: "Abdeckung", value: "Strom, Gas, Telekom & Versicherungen (KFZ, Leben, Haushalt)" },
          { label: "Märkte & i18n", value: "AT, IT & HU · Dynamisch EN/DE, EN/IT, EN/HU" }
        ],
        businessCase: {
          headline: "Überzahlte Energie-, Telekom- & Versicherungstarife erkennen, ohne IBANs oder Polizzen in die Cloud zu laden.",
          problem: "Haushaltsrechnungen und KFZ-/Lebens-/Haushaltsversicherungen enthalten hochsensible Daten, während Vergleichsportale Lockangebote mit steilen Jahr-2-Erhöhungen pushen.",
          solution: "Bill Optimizer läuft über den nativen macOS-Launcher (`Bill Optimizer.app`) zu 100 % lokal auf Apple Silicon, extrahiert PDFs/Fotos via Docling + `pdfplumber`/`pypdf`-Fallback + Ollama, vergleicht Tarife & Versicherungen in AT/IT/HU und warnt bei Lockangeboten oder >100 €/Jahr Ersparnis.",
          outcomes: [
            "Ausgebaut zur 2-Säulen-App für Energie, Telekom sowie KFZ-, Lebens- und Haushaltsversicherungen in Österreich, Italien und Ungarn.",
            "Kein Cloud-Upload – IBANs, Adressen, Zählernummern und Polizzen bleiben zu 100 % lokal per Ein-Klick-macOS-App.",
            "Länderabhängige 4-Sprachen-UI (EN/DE, EN/IT, EN/HU), WCAG-AA-Light/Dark-Mode, Jahr-1/Jahr-2-Vergleich und Ablauf-Alerts."
          ]
        },
        howItWorks: [
          { step: "01", title: "Ein-Klick-Start & Lokale Extraktion", detail: "Die signierte `Bill Optimizer.app` startet Ollama und FastAPI + React automatisch. PDFs und Fotos werden lokal per Docling (`pdfplumber`/`pypdf`-Fallback) und automatisch gewähltem Ollama-Modell extrahiert." },
          { step: "02", title: "Plausibilitätsprüfung & Editor", detail: "Prüft berechnete Kosten gegen Rechnungs- und Polizzensummen (>35 %-Abweichungswarnung) mit interaktivem Editor für Rechnungen und Versicherungen." },
          { step: "03", title: "2-Säulen-, 3-Länder-Benchmark (AT/IT/HU)", detail: "Nutzt die E-Control-API, Playwright-Telekom-Scraper und den neuen `insurance_client.py` für KFZ-, Lebens- und Haushaltsversicherungen." },
          { step: "04", title: "Lockangebot-Ranking & Alerts", detail: "Vergleicht Jahr-1- vs. Jahr-2-Kosten in gruppierten Charts und alarmiert bei >100 €/Jahr Ersparnis oder Vertragsende in <60 Tagen." }
        ],
        modules: [
          { key: "api.py + frontend/", type: "React + FastAPI", role: "2-Säulen-UI für Rechnungen & Versicherungen mit WCAG-AA-Dark-Mode & EN/DE/IT/HU" },
          { key: "src/extractor.py", type: "Docling + Ollama", role: "100 % lokale Extraktion mit pdfplumber/pypdf-Fallback & Ollama-Auto-Select" },
          { key: "src/tariffs/insurance_client.py", type: "Versicherungen & Tarife", role: "KFZ-, Lebens- & Haushaltsversicherungen neben E-Control & Telekom-Scrapern" },
          { key: "Bill Optimizer.app", type: "macOS Launcher", role: "Kompiliertes Mach-O-Applet (osacompile) für Ein-Klick-Start von Ollama & Server" }
        ],
        securityPosture: "100 % lokale Ausführung auf Apple Silicon via Docling, pdfplumber/pypdf und Ollama über `Bill Optimizer.app`. Rechnungen, Polizzen und IBANs verlassen niemals den eigenen Rechner."
      },
      it: {
        shortTitle: "Bill Optimizer (Bollette & Assicurazioni · AI Locale)",
        tagline: "Analizzatore locale privacy-first per bollette luce, gas, telecom e assicurazioni (Auto, Vita, Casa) in Austria, Italia e Ungheria — con UI a 2 pilastri, switcher EN/DE/IT/HU, Dark Mode WCAG AA e app macOS nativa.",
        platform: "App macOS · React + FastAPI · AI Locale",
        badge: "100% AI LOCALE · BOLLETTE & ASSICURAZIONI",
        shortDesc: "App macOS & web 100% locale che analizza bollette e polizze assicurative (Auto, Vita, Casa) via Docling + Ollama con confronto AT/IT/HU, lingue EN/DE/IT/HU e Dark Mode WCAG AA.",
        screenshotCaption: "Interfaccia a 2 pilastri (Bollette & Assicurazioni) di Bill Optimizer in Dark Mode WCAG AA con selettore 3 paesi (AT/IT/HU), lingua reattiva al paese e caricamento Ollama locale.",
        telemetry: [
          { label: "Piattaforma", value: "App macOS nativa · React/TS + FastAPI · Dark Mode WCAG AA" },
          { label: "Stack AI Locale", value: "Docling + Fallback pdfplumber/pypdf + Ollama Auto-Select" },
          { label: "Copertura", value: "Utenze, Telecom & Assicurazioni (Auto, Vita, Casa)" },
          { label: "Mercati & i18n", value: "AT, IT & HU · Switcher dinamico EN/DE, EN/IT, EN/HU" }
        ],
        businessCase: {
          headline: "Individuare rincari su utenze, telecom e polizze assicurative senza mai caricare IBAN o documenti nel cloud.",
          problem: "Bollette domestiche e polizze Auto/Vita/Casa contengono dati altamente sensibili, mentre i comparatori commerciali spingono tariffe civetta con forti rincari al secondo anno.",
          solution: "Bill Optimizer gira 100% in locale su Apple Silicon tramite launcher desktop macOS firmato (`Bill Optimizer.app`), estrae PDF e foto con Docling (più fallback `pdfplumber`/`pypdf`) + modelli Ollama selezionati automaticamente, confronta utenze e assicurazioni Auto/Vita/Casa in AT/IT/HU e segnala rincari o risparmi >100 €/anno.",
          outcomes: [
            "Evoluto in piattaforma a 2 pilastri per Utenze/Telecom e Assicurazioni (Auto, Vita, Casa) su Austria, Italia e Ungheria.",
            "Zero upload in cloud: IBAN, indirizzi, contatori e polizze restano 100% locali tramite app desktop macOS con avvio in un clic.",
            "Interfaccia in 4 lingue reattiva al paese (EN/DE, EN/IT, EN/HU), tema Chiaro/Scuro WCAG AA, rilevamento tariffe trappola e alert scadenze."
          ]
        },
        howItWorks: [
          { step: "01", title: "Avvio 1-Click & Estrazione Locale", detail: "L'app macOS firmata `Bill Optimizer.app` avvia Ollama e il server FastAPI + React. I documenti vengono estratti in JSON Pydantic v2 via Docling (con fallback `pdfplumber`/`pypdf`) e Ollama." },
          { step: "02", title: "Verifica Aritmetica & Editor", detail: "Confronta i costi calcolati con i totali di bolletta/polizza (>35% di scostamento) con editor interattivo sia per utenze sia per assicurazioni." },
          { step: "03", title: "Benchmark 2 Pilastri su 3 Paesi (AT/IT/HU)", detail: "Interroga E-Control Austria, scraper telecom Playwright e il nuovo client assicurativo (`insurance_client.py`) per Auto, Vita e Casa." },
          { step: "04", title: "Ranking Anti-Trappola & Alert", detail: "Confronta Anno 1 vs Anno 2 con grafici raggruppati e segnala risparmi >100 €/anno o scadenze entro 60 giorni." }
        ],
        modules: [
          { key: "api.py + frontend/", type: "React + FastAPI", role: "UI a 2 pilastri Bollette & Assicurazioni con Dark Mode WCAG AA e i18n EN/DE/IT/HU" },
          { key: "src/extractor.py", type: "Docling + Ollama", role: "Estrazione locale 100% con fallback pdfplumber/pypdf e selezione automatica Ollama" },
          { key: "src/tariffs/insurance_client.py", type: "Assicurazioni & Tariffe", role: "Benchmark polizze Auto, Vita e Casa insieme a E-Control e scraper telecom" },
          { key: "Bill Optimizer.app", type: "Launcher macOS", role: "Applet Mach-O compilata (osacompile) che avvia automaticamente Ollama e il server locale" }
        ],
        securityPosture: "Esecuzione 100% locale su Apple Silicon tramite Docling, pdfplumber/pypdf e Ollama via `Bill Optimizer.app`. Bollette, polizze e IBAN non lasciano mai il computer."
      }
    }
  }
];
