/* =========================================================================
   HOME PAGE LOGIC (index.html)
   Depends on projects-data.js, i18n.js, and shared-ui.js
   ========================================================================= */

/* =========================================================================
   1. CV ROLES, ECOSYSTEM NODES & DEMO AUTOMATION DATA (EN / DE / IT)
   ========================================================================= */
const ROLES = [
  {
    id: "sg",
    track: "platform",
    title: {
      en: "Application Manager",
      de: "Application Manager",
      it: "Application Manager"
    },
    company: "Scientific Games",
    city: { en: "Vienna", de: "Wien", it: "Vienna" },
    period: { en: "August 2025 – Current", de: "August 2025 – Aktuell", it: "Agosto 2025 – Attuale" },
    impact: {
      en: "1,400 Jira & 1,600 Confluence users · ~$700k–$800k/yr licensing · Cloud Migration Co-Lead",
      de: "1.400 Jira- & 1.600 Confluence-Nutzer · ~$700k–$800k/Jahr Lizenzen · Cloud Migration Co-Lead",
      it: "1.400 utenti Jira & 1.600 Confluence · ~$700k–$800k/anno licenze · Co-Lead Migrazione Cloud"
    },
    startYear: 2025 + 7 / 12,
    endYear: 2026 + 11 / 12,
    bullets: {
      en: [
        "Enterprise Platform Ownership: Own day-to-day administration and governance for 1,400 Jira users and 1,600 Confluence Cloud users, maintaining high service availability and consistent workflows.",
        "Automation & System Integrations: Designed and maintained ScriptRunner, Backbone Sync, and mail integrations to eliminate repetitive administrative work, improve cross-system consistency, and reduce manual intervention.",
        "Cloud Migration Co-Lead: Co-led the enterprise Jira Data Center to Cloud migration across 1,400 users, driving technical due diligence, architectural reviews, and legal/regulatory compliance to de-risk cutover.",
        "Cost Avoidance & In-House Tooling: Managed an Atlassian licensing footprint of ~$700k–$800k/yr (before savings), avoiding recurring 1,400–1,600-user Marketplace add-on licenses and saving admin hours (~€80k/yr admin cost baseline) by developing targeted in-house apps.",
        "Sandbox-First Release Discipline: Built and maintained dedicated Jira and Confluence sandbox environments so schema changes, scripts, and upgrades are validated before touching production.",
        "Security & Incident Resolution: Directed architectural reviews and resolved complex platform defects to protect data integrity, security posture, and operational continuity.",
        "Stakeholder & Vendor Alignment: Partnered with internal business teams and external vendors to translate operational requirements into maintainable platform solutions."
      ],
      de: [
        "Enterprise-Plattform-Verantwortung: Betrieb und Governance für 1.400 Jira-Nutzer und 1.600 Confluence-Cloud-Nutzer zur Sicherstellung hoher Verfügbarkeit und einheitlicher Workflows.",
        "Automatisierung & Systemintegrationen: Konzeption und Betrieb von ScriptRunner-, Backbone-Sync- und Mail-Integrationen zur Reduzierung repetitiver Admin-Arbeit, höherer Konsistenz und weniger manuellen Eingriffen.",
        "Cloud Migration Co-Lead: Co-Leitung der Enterprise-Migration von Jira Data Center in die Cloud für 1.400 Nutzer inklusive technischer Due Diligence, Architektur-Reviews und Compliance.",
        "Lizenz- & Zeitersparnis durch Eigenentwicklungen: Verwaltung eines Atlassian-Lizenzvolumens von ~$700k–$800k/Jahr (vor Einsparungen); wiederkehrende Marketplace-Add-on-Lizenzen im 1.400–1.600-Nutzer-Tier vermieden und Admin-Stunden eingespart (~80.000 €/Jahr Admin-Kostenbasis) durch gezielte In-House-Apps.",
        "Sandbox-First-Releases: Aufbau und Pflege dedizierter Jira- und Confluence-Sandboxes, damit Schemaänderungen, Skripte und Upgrades vor Produktion abgesichert werden.",
        "Sicherheit & Störungsbehebung: Leitung von Architektur-Reviews und Behebung komplexer Störungen zum Schutz von Datenintegrität, Sicherheit und Betriebskontinuität.",
        "Stakeholder- & Vendor-Steuerung: Abstimmung mit Fachabteilungen und externen Partnern, um Geschäftsanforderungen in wartbare Plattformlösungen zu übersetzen."
      ],
      it: [
        "Ownership della Piattaforma Enterprise: Gestione e governance per 1.400 utenti Jira e 1.600 utenti Confluence Cloud, garantendo alta disponibilità e coerenza dei workflow.",
        "Automazione & Integrazioni di Sistema: Progettazione e manutenzione di integrazioni ScriptRunner, Backbone Sync ed email per eliminare attività amministrative ripetitive, aumentare la coerenza e ridurre gli interventi manuali.",
        "Co-Lead Migrazione Cloud: Co-guida della migrazione enterprise da Jira Data Center a Cloud per 1.400 utenti, curando due diligence tecnica, review architetturali e conformità normativa.",
        "Risparmio Licenze & Sviluppo In-House: Gestione di un portafoglio licenze Atlassian di ~$700k–$800k/anno (prima dei risparmi), evitando licenze Marketplace ricorrenti nella fascia 1.400–1.600 utenti e riducendo le ore amministrative (~80k €/anno di costo admin) tramite app sviluppate internamente.",
        "Disciplina Sandbox-First: Configurazione e manutenzione di sandbox dedicate Jira e Confluence per validare modifiche, script e aggiornamenti prima della produzione.",
        "Sicurezza & Risoluzione Incidenti: Guida di review architetturali e risoluzione di difetti complessi a tutela di sicurezza, integrità dei dati e continuità operativa.",
        "Allineamento Stakeholder & Fornitori: Collaborazione con team interni e vendor esterni per tradurre esigenze di business in soluzioni di piattaforma sostenibili."
      ]
    }
  },
  {
    id: "pivot-dir",
    track: "product",
    title: {
      en: "Director - Consulting Services (Contractor)",
      de: "Director - Consulting Services (Contractor)",
      it: "Director - Consulting Services (Contractor)"
    },
    company: "Pivot88",
    city: { en: "Vienna", de: "Wien", it: "Vienna" },
    period: { en: "March 2023 – August 2025", de: "März 2023 – August 2025", it: "Marzo 2023 – Agosto 2025" },
    impact: {
      en: "$1M budget · 16 staff · >97% CSAT · >95% retention · 50% YoY upsell",
      de: "$1M Budget · 16 Mitarbeitende · >97% CSAT · >95% Retention · 50% YoY-Upsell",
      it: "Budget $1M · 16 risorse · >97% CSAT · >95% retention · +50% upsell YoY"
    },
    startYear: 2023 + 2 / 12,
    endYear: 2025 + 7 / 12,
    bullets: {
      en: [
        "KPI & P&L Performance: Managed a $1M annual division budget across 16 staff members while consistently exceeding targets (>97% CSAT, >80% billability, >95% client retention, 50% YoY upsell).",
        "Division Leadership & Agile Transition: Led the Agile transformation of the Consulting Division, introducing standardized delivery frameworks and onboarding curricula to improve consistency across client engagements.",
        "Go-to-Market & Account Expansion: Directed pre- and post-sales strategies for enterprise accounts, accelerating platform adoption and driving 50% year-over-year upsell growth.",
        "Team Scaling & Capability Building: Led hiring, onboarding, and performance evaluations across the 16-person division to expand delivery capacity without sacrificing CSAT."
      ],
      de: [
        "KPI- & Budgetverantwortung: Steuerung eines $1M-Jahresbudgets für 16 Mitarbeitende bei konstanter Zielübererfüllung (>97 % CSAT, >80 % Auslastung, >95 % Kundenbindung, 50 % YoY-Upsell).",
        "Bereichsleitung & Agile Transformation: Leitung der agilen Transformation der Consulting-Division mit standardisierten Delivery-Frameworks und Onboarding-Curricula für konsistentere Kundenprojekte.",
        "Go-to-Market & Account-Wachstum: Steuerung von Pre- und Post-Sales-Strategien für Enterprise-Kunden zur Steigerung der Plattform-Adoption und 50 % jährlichem Upsell-Wachstum.",
        "Teamaufbau & Skalierung: Recruiting, Einarbeitung und Leistungsbewertung im 16-köpfigen Team zum Ausbau der Delivery-Kapazität bei gleichbleibend hohem CSAT."
      ],
      it: [
        "KPI & Performance Finanziaria: Gestione di un budget annuo di $1M su 16 risorse superando costantemente i target (>97% CSAT, >80% billability, >95% retention, +50% upsell YoY).",
        "Leadership & Trasformazione Agile: Guida della trasformazione Agile della divisione Consulting, introducendo framework operativi standard e percorsi di onboarding per migliorare la coerenza di delivery.",
        "Go-to-Market & Espansione Account: Direzione delle strategie pre e post-vendita su clienti enterprise, accelerando l'adozione della piattaforma e generando +50% di crescita upsell annua.",
        "Crescita del Team: Selezione, onboarding e valutazioni di performance su 16 risorse per scalare la capacità di delivery mantenendo alta la soddisfazione cliente."
      ]
    }
  },
  {
    id: "pivot-po",
    track: "product",
    title: {
      en: "Product Owner – Training Suite",
      de: "Product Owner – Training Suite",
      it: "Product Owner – Training Suite"
    },
    company: "Pivot88",
    city: { en: "Vienna", de: "Wien", it: "Vienna" },
    period: { en: "July 2022 – March 2023", de: "Juli 2022 – März 2023", it: "Luglio 2022 – Marzo 2023" },
    impact: {
      en: "Product roadmap & Jira backlog · Enterprise client UAT",
      de: "Produkt-Roadmap & Jira-Backlog · Enterprise-Kunden-UAT",
      it: "Roadmap prodotto & backlog Jira · UAT clienti enterprise"
    },
    startYear: 2022 + 6 / 12,
    endYear: 2023 + 2 / 12,
    bullets: {
      en: [
        "Product Strategy & Delivery: Owned the Training Suite roadmap and Jira backlog, coordinating cross-functional releases and client UAT to deliver validated features on schedule.",
        "Enterprise Requirements & Scoping: Led scoping workshops with enterprise clients as primary product SME, reducing rework by aligning acceptance criteria before engineering began.",
        "User Enablement & Adoption: Created structured multimedia onboarding and technical documentation to shorten ramp-up time for new platform users."
      ],
      de: [
        "Produktstrategie & Delivery: Verantwortung für Roadmap und Jira-Backlog der Training Suite inklusive bereichsübergreifender Releases und Kunden-UAT.",
        "Enterprise-Scoping: Leitung von Anforderungs-Workshops als zentraler Product SME, um Akzeptanzkriterien vor Entwicklungsstart abzusichern und Nacharbeit zu reduzieren.",
        "User-Enablement & Adoption: Erstellung multimedialer Onboarding-Formate und technischer Dokumentationen zur schnelleren Einarbeitung neuer Nutzer."
      ],
      it: [
        "Strategia di Prodotto & Delivery: Ownership della roadmap Training Suite e del backlog Jira, coordinando rilasci cross-funzionali e UAT clienti.",
        "Scoping & Requisiti Enterprise: Conduzione di workshop di scoping come Product SME principale per allineare criteri di accettazione prima dello sviluppo e ridurre le rilavorazioni.",
        "Abilitazione & Adozione Utenti: Creazione di percorsi di onboarding multimediali e documentazione tecnica per accelerare l'avviamento dei nuovi utenti."
      ]
    }
  },
  {
    id: "tricentis",
    track: "delivery",
    title: {
      en: "Lead Instructional Designer",
      de: "Lead Instructional Designer",
      it: "Lead Instructional Designer"
    },
    company: "Tricentis GmbH",
    city: { en: "Vienna", de: "Wien", it: "Vienna" },
    period: { en: "April 2018 – June 2022", de: "April 2018 – Juni 2022", it: "Aprile 2018 – Giugno 2022" },
    impact: {
      en: "3 global regions (EMEA/APAC/AMS) · 2 LMS platforms",
      de: "3 globale Regionen (EMEA/APAC/AMS) · 2 LMS-Plattformen",
      it: "3 regioni globali (EMEA/APAC/AMS) · 2 piattaforme LMS"
    },
    startYear: 2018 + 3 / 12,
    endYear: 2022 + 5 / 12,
    bullets: {
      en: [
        "Global Agile Delivery: Served as Scrum Master and Product Owner across distributed development teams in EMEA, APAC, and AMS, improving cross-regional delivery cadence.",
        "LMS Platform Ownership: Administered platform architecture for CSOD and Teachable and co-led global LMS vendor selection to consolidate enterprise learning operations.",
        "Organizational Enablement: Designed blended learning frameworks and enterprise curricula supporting company-wide Agile transitions."
      ],
      de: [
        "Globale Agile-Delivery: Scrum Master und Product Owner für verteilte Entwicklungsteams in EMEA, APAC und AMS zur Verbesserung der globalen Lieferkadenz.",
        "LMS-Plattform-Verantwortung: Architektur und Administration für CSOD und Teachable sowie Co-Leitung der globalen LMS-Auswahl zur Konsolidierung der Lernplattform.",
        "Organisations-Enablement: Entwicklung von Blended-Learning-Frameworks und Curricula zur Unterstützung unternehmensweiter Agile-Transformationen."
      ],
      it: [
        "Delivery Agile Globale: Scrum Master e Product Owner per team distribuiti in EMEA, APAC e AMS, migliorando il ritmo di consegna tra le regioni.",
        "Ownership Piattaforme LMS: Gestione architetturale e amministrativa per CSOD e Teachable e co-guida della selezione LMS globale per consolidare la formazione aziendale.",
        "Abilitazione Organizzativa: Progettazione di framework blended learning e percorsi formativi a supporto della transizione Agile aziendale."
      ]
    }
  },
  {
    id: "tcs",
    track: "delivery",
    title: {
      en: "Service Delivery Manager",
      de: "Service Delivery Manager",
      it: "Service Delivery Manager"
    },
    company: "Tata Consultancy Services",
    city: { en: "Budapest", de: "Budapest", it: "Budapest" },
    period: { en: "January 2016 – March 2018", de: "Januar 2016 – März 2018", it: "Gennaio 2016 – Marzo 2018" },
    impact: {
      en: "50-person multicultural org · 2 European delivery hubs",
      de: "50-köpfige Organisation · 2 europäische Standorte",
      it: "Organizzazione di 50 persone · 2 sedi europee"
    },
    startYear: 2016,
    endYear: 2018 + 2 / 12,
    bullets: {
      en: [
        "Multi-Site SLA & Quality Ownership: Oversaw training, quality standards, workforce scheduling, and SLA compliance across two European delivery locations.",
        "50-Person Org Leadership: Directed a 50-person multicultural organization, coaching team leads and restructuring workflows to improve regional productivity.",
        "Incident, Outage & Change Management: Led crisis, outage, and change management protocols to stabilize service continuity and reduce operational disruption."
      ],
      de: [
        "Standortübergreifende SLA- & Qualitätsverantwortung: Steuerung von Training, Qualitätsstandards, Einsatzplanung und SLA-Einhaltung an zwei europäischen Standorten.",
        "Führung einer 50-köpfigen Organisation: Leitung eines multikulturellen Teams, Coaching von Teamleads und Prozessoptimierung zur Steigerung der regionalen Produktivität.",
        "Incident-, Ausfall- & Change-Management: Leitung von Krisen-, Ausfall- und Change-Protokollen zur Sicherung der Betriebsstabilität und Reduzierung von Unterbrechungen."
      ],
      it: [
        "SLA & Qualità Multi-Sede: Supervisione di formazione, standard qualitativi, pianificazione turni e conformità SLA su due sedi europee.",
        "Leadership su 50 Persone: Direzione di un'organizzazione multiculturale di 50 risorse, coaching dei team lead e ottimizzazione dei flussi per aumentare la produttività regionale.",
        "Incident, Outage & Change Management: Guida dei protocolli di crisi, disservizio e change management per stabilizzare la continuità di servizio e ridurre i blocchi operativi."
      ]
    }
  }
];

const DEFAULT_NODES = [
  {
    id: "jira-cloud",
    label: "Jira Cloud",
    cat: "Atlassian",
    x: 245,
    y: 44,
    detail: {
      en: "Enterprise Jira Cloud administration, governance, security, Atlassian Forge extensions, and post-migration platform operations at Scientific Games (Vienna).",
      de: "Enterprise-Administration, Governance, Sicherheit, Atlassian-Forge-Erweiterungen und Post-Migration-Betrieb in Jira Cloud bei Scientific Games (Wien).",
      it: "Amministrazione enterprise di Jira Cloud, governance, sicurezza, estensioni Atlassian Forge e operatività post-migrazione in Scientific Games (Vienna)."
    }
  },
  {
    id: "jira-dc",
    label: "Jira Data Center",
    cat: "Atlassian",
    x: 112,
    y: 96,
    detail: {
      en: "Enterprise administration, core system interfaces, security, availability, and defect resolution at Scientific Games (Vienna).",
      de: "Enterprise-Administration, Kernschnittstellen, Sicherheit, Verfügbarkeit und Störungsbehebung bei Scientific Games (Wien).",
      it: "Amministrazione enterprise, interfacce core, sicurezza, disponibilità e risoluzione difetti in Scientific Games (Vienna)."
    }
  },
  {
    id: "conf-cloud",
    label: "Confluence Cloud",
    cat: "Atlassian",
    x: 382,
    y: 74,
    detail: {
      en: "Enterprise knowledge platform administration, governance, and dedicated sandbox testing alongside Jira Cloud & Data Center.",
      de: "Administration der Wissensplattform, Governance und dediziertes Sandbox-Testing parallel zu Jira Cloud & Data Center.",
      it: "Amministrazione della piattaforma documentale, governance e ambienti sandbox dedicati insieme a Jira Cloud & Data Center."
    }
  },
  {
    id: "cloud-mig",
    label: "Cloud Migration",
    cat: "Atlassian",
    x: 245,
    y: 145,
    detail: {
      en: "Cloud Migration Co-Lead overseeing technical due diligence, architectural reviews, and legal/regulatory compliance.",
      de: "Co-Lead für Cloud-Migration inklusive technischer Due Diligence, Architektur-Reviews und regulatorischer Compliance.",
      it: "Co-Lead della migrazione Cloud con focus su due diligence tecnica, review architetturali e conformità normativa."
    }
  },
  {
    id: "sandbox",
    label: "Sandbox & UAT",
    cat: "Atlassian",
    x: 92,
    y: 170,
    detail: {
      en: "Dedicated Jira and Confluence testing environments plus client UAT leadership from Pivot88.",
      de: "Dedizierte Jira- und Confluence-Testumgebungen sowie Leitung von Kunden-UATs bei Pivot88.",
      it: "Ambienti di test e sandbox dedicati per Jira e Confluence, oltre alla guida UAT clienti in Pivot88."
    }
  },
  {
    id: "addons",
    label: "Add-on & Forge",
    cat: "Atlassian",
    x: 415,
    y: 132,
    detail: {
      en: "Built 9 Jira, JSM & Confluence Forge apps and toolkits (JiraGuard, ScriptRunner-Lite, Issue Checklist, App Command Center, Direct Email with Attachments, Jira Cloud Migration Toolkit, JSM Portal JQL Search, Jira & Confluence Announcers).",
      de: "9 eigene Jira-, JSM- & Confluence-Forge-Apps und Toolkits entwickelt (JiraGuard, ScriptRunner-Lite, Issue Checklist, App Command Center, Direct Email with Attachments, Jira Cloud Migration Toolkit, JSM Portal JQL Search, Jira & Confluence Announcer).",
      it: "Sviluppate 9 app Forge e toolkit per Jira, JSM e Confluence (JiraGuard, ScriptRunner-Lite, Issue Checklist, App Command Center, Direct Email with Attachments, Jira Cloud Migration Toolkit, JSM Portal JQL Search, Jira & Confluence Announcer)."
    }
  },
  {
    id: "scriptrunner",
    label: "ScriptRunner",
    cat: "Integrations",
    x: 560,
    y: 78,
    detail: {
      en: "Custom automation and integration logic built and maintained for Jira Data Center, plus a native Forge replacement showcase.",
      de: "Eigene Automatisierungs- und Integrationslogik für Jira Data Center sowie eine native Forge-Ersatzlösung.",
      it: "Logica di automazione e integrazione sviluppata per Jira Data Center, oltre a una suite sostitutiva nativa su Forge."
    }
  },
  {
    id: "backbone",
    label: "Backbone Sync",
    cat: "Integrations",
    x: 660,
    y: 158,
    detail: {
      en: "Cross-instance issue synchronization and structured field mapping across partner teams.",
      de: "Instanzübergreifende Issue-Synchronisation und strukturiertes Feld-Mapping zwischen Partner-Teams.",
      it: "Sincronizzazione delle issue tra istanze diverse e mappatura strutturata dei campi tra team partner."
    }
  },
  {
    id: "rest-apis",
    label: "REST APIs",
    cat: "Integrations",
    x: 525,
    y: 185,
    detail: {
      en: "API-driven integrations connecting Atlassian tools, external services, and scheduled automation scripts.",
      de: "API-gestützte Integrationen zwischen Atlassian-Tools, externen Diensten und geplanten Automatisierungen.",
      it: "Integrazioni basate su API tra strumenti Atlassian, servizi esterni e script schedulati."
    }
  },
  {
    id: "mail-if",
    label: "Mail Interfaces",
    cat: "Integrations",
    x: 645,
    y: 248,
    detail: {
      en: "Inbound and outbound mail interface configuration for Jira Data Center workflows.",
      de: "Ein- und ausgehende Mail-Schnittstellen für Jira-Data-Center-Workflows.",
      it: "Configurazione di interfacce email in ingresso e uscita per i workflow di Jira Data Center."
    }
  },
  {
    id: "agile",
    label: "Agile / Scrum",
    cat: "Delivery",
    x: 140,
    y: 268,
    detail: {
      en: "CSM & CSPO certified; Scrum Master & PO across EMEA, APAC, and AMS (Tricentis) and Consulting Agile transformation (Pivot88).",
      de: "CSM- & CSPO-zertifiziert; Scrum Master & PO in EMEA, APAC und AMS (Tricentis) sowie Agile-Transformation bei Pivot88.",
      it: "Certificato CSM e CSPO; Scrum Master e PO tra EMEA, APAC e AMS (Tricentis) e trasformazione Agile in Pivot88."
    }
  },
  {
    id: "istqb",
    label: "ISTQB QA",
    cat: "Delivery",
    x: 265,
    y: 245,
    detail: {
      en: "ISTQB Foundations certified; structured UAT, defect triage, and SLA quality control.",
      de: "ISTQB-Foundations-zertifiziert; strukturiertes UAT, Defect-Triage und SLA-Qualitätssicherung.",
      it: "Certificato ISTQB Foundations; UAT strutturati, triage difetti e controllo qualità SLA."
    }
  },
  {
    id: "stakeholders",
    label: "Stakeholder Mgmt",
    cat: "Delivery",
    x: 205,
    y: 342,
    detail: {
      en: "Directed $1M budget / 16 staff at Pivot88 (>97% CSAT) and 50-person team at TCS Budapest.",
      de: "$1M-Budget / 16 Mitarbeitende bei Pivot88 (>97 % CSAT) und 50-köpfiges Team bei TCS Budapest geführt.",
      it: "Gestione budget da $1M / 16 persone in Pivot88 (>97% CSAT) e team di 50 persone in TCS Budapest."
    }
  },
  {
    id: "csod",
    label: "CSOD LMS",
    cat: "Delivery",
    x: 78,
    y: 342,
    detail: {
      en: "CSOD and Teachable LMS architecture and administration at Tricentis GmbH.",
      de: "Architektur und Administration von CSOD und Teachable LMS bei der Tricentis GmbH.",
      it: "Architettura e amministrazione delle piattaforme LMS CSOD e Teachable in Tricentis GmbH."
    }
  },
  {
    id: "job-bot",
    label: "Job Searcher",
    cat: "Branching Out",
    x: 415,
    y: 278,
    detail: {
      en: "Scheduled daily Hermes cron pipeline scraping LinkedIn, karriere.at, and Indeed into SQLite with scoring and HTML email digests.",
      de: "Tägliche Hermes-Cron-Pipeline für LinkedIn, karriere.at und Indeed mit SQLite-Scoring und HTML-E-Mail-Digests.",
      it: "Pipeline giornaliera Hermes cron su LinkedIn, karriere.at e Indeed con SQLite, scoring e digest HTML."
    }
  },
  {
    id: "re-bot",
    label: "Real Estate Scraper",
    cat: "Branching Out",
    x: 560,
    y: 336,
    detail: {
      en: "Multi-portal monitor across Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien, and Ohne-Makler with deduplication.",
      de: "Multi-Portal-Monitor für Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien und Ohne-Makler mit Deduplizierung.",
      it: "Monitor multi-portale per Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien e Ohne-Makler con deduplicazione."
    }
  },
  {
    id: "python-sql",
    label: "Python & SQLite",
    cat: "Branching Out",
    x: 380,
    y: 356,
    detail: {
      en: "Local-first automation pipelines, FastAPI runners, pytest suites, and zero-token-cost cron workflows.",
      de: "Lokale Automatisierungs-Pipelines, FastAPI-Runner, pytest-Suites und deterministische Cron-Workflows ohne Token-Kosten.",
      it: "Pipeline di automazione locali, runner FastAPI, suite pytest e workflow cron a costo zero di token."
    }
  }
];

const GRAPH_EDGES = [
  ["jira-cloud", "cloud-mig"],
  ["jira-cloud", "conf-cloud"],
  ["jira-cloud", "addons"],
  ["jira-dc", "cloud-mig"],
  ["conf-cloud", "cloud-mig"],
  ["jira-dc", "sandbox"],
  ["cloud-mig", "addons"],
  ["jira-dc", "scriptrunner"],
  ["scriptrunner", "rest-apis"],
  ["rest-apis", "backbone"],
  ["jira-dc", "mail-if"],
  ["cloud-mig", "istqb"],
  ["agile", "istqb"],
  ["agile", "stakeholders"],
  ["agile", "csod"],
  ["rest-apis", "job-bot"],
  ["rest-apis", "re-bot"],
  ["job-bot", "python-sql"],
  ["re-bot", "python-sql"]
];

const DEMO_JOBS = [
  { title: "Senior Application Manager (w/m/d)", city: "Vienna", mode: "Hybrid", score: 94, source: "karriere.at" },
  { title: "Atlassian Administrator (f/m/x)", city: "Vienna", mode: "Hybrid", score: 91, source: "Indeed" },
  { title: "Jira Cloud Migration & ScriptRunner Lead", city: "Vienna", mode: "Remote", score: 88, source: "LinkedIn" },
  { title: "Product Owner / Agile Delivery Lead", city: "Budapest", mode: "Hybrid", score: 84, source: "LinkedIn" },
  { title: "Scrum Master (IT Operations)", city: "Vienna", mode: "Hybrid", score: 78, source: "karriere.at" }
];

const DEMO_PROPERTIES = [
  {
    title: {
      en: "3-Room Apartment, 1210 Floridsdorf",
      de: "3-Zimmer-Wohnung, 1210 Floridsdorf",
      it: "Appartamento 3 Locali, 1210 Floridsdorf"
    },
    region: "Vienna",
    price: 395000,
    portal: "Willhaben",
    duplicate: false
  },
  {
    title: {
      en: "3-Room Apartment, 1210 Floridsdorf (repost)",
      de: "3-Zimmer-Wohnung, 1210 Floridsdorf (Repost)",
      it: "Appartamento 3 Locali, 1210 Floridsdorf (ripubblicato)"
    },
    region: "Vienna",
    price: 395000,
    portal: "ImmoScout24",
    duplicate: true
  },
  {
    title: {
      en: "2-Room Terrace Flat, 1020 Leopoldstadt",
      de: "2-Zimmer-Terrassenwohnung, 1020 Leopoldstadt",
      it: "Bilocale con Terrazza, 1020 Leopoldstadt"
    },
    region: "Vienna",
    price: 485000,
    portal: "Der Standard Immobilien",
    duplicate: false
  },
  {
    title: {
      en: "Row House with Garden, Klosterneuburg",
      de: "Reihenhaus mit Garten, Klosterneuburg",
      it: "Villetta a Schiera con Giardino, Klosterneuburg"
    },
    region: "Lower Austria",
    price: 525000,
    portal: "Ohne-Makler",
    duplicate: false
  },
  {
    title: {
      en: "2-Room Starter Flat, Korneuburg",
      de: "2-Zimmer-Einsteigerwohnung, Korneuburg",
      it: "Bilocale, Korneuburg"
    },
    region: "Lower Austria",
    price: 318000,
    portal: "Immowelt",
    duplicate: false
  }
];

const CAT_COLORS = {
  Atlassian: "#7e9cd8",
  Integrations: "#5fd38d",
  Delivery: "#a3a196",
  "Branching Out": "#e5a93c"
};

const CAT_KEY_MAP = {
  Atlassian: "ecosystem.catAtlassian",
  Integrations: "ecosystem.catIntegrations",
  Delivery: "ecosystem.catDelivery",
  "Branching Out": "ecosystem.catBranching"
};

const state = {
  range: "all",
  expandedRoleId: "",
  ecoCat: "All",
  selectedNodeId: "jira-cloud",
  nodes: DEFAULT_NODES.map((n) => ({ ...n })),
  assistantEntries: [{ key: "migration", customQ: null }]
};

/* =========================================================================
   2. FEATURED ATLASSIAN APPS (TOP 4 ON HOME)
   ========================================================================= */
function renderFeaturedAtlassianApps() {
  const container = document.getElementById("featured-atlassian-grid");
  if (!container || !window.PROJECTS_DATA || !window.SharedUI) return;
  const lang = window.SharedUI.getLang();
  const readPagerText = window.SharedUI.t("built.readPager", "Read 1-Pager →");
  const featured = window.PROJECTS_DATA.filter((p) => p.featuredOnHome);

  container.innerHTML = featured
    .map((raw) => {
      const p = window.SharedUI.localizeProject(raw, lang);
      return `
      <a href="app.html?slug=${encodeURIComponent(p.slug)}" class="surface-card project-card project-card-link">
        <div>
          <div class="card-thumb">
            <img src="${p.screenshot}" alt="${p.name}" width="1280" height="820" loading="lazy" decoding="async" />
          </div>
          <h4 class="project-title">${p.shortTitle}</h4>
          <p class="project-desc">${p.shortDesc}</p>
        </div>
        <div>
          <div class="chip-row" style="margin-bottom:0.85rem;">
            ${p.chips.map((c) => `<span class="chip">${c}</span>`).join("")}
          </div>
          <div class="card-footer-row">
            <span>${p.platform}</span>
            <span class="card-cta-arrow">${readPagerText}</span>
          </div>
        </div>
      </a>`;
    })
    .join("");
}

/* =========================================================================
   3. BKLIT-STYLE INTERACTIVE TELEMETRY CAREER CHART + ROLE DETAIL DRAWER
   ========================================================================= */
function formatRoleTenure(startYear, endYear, lang) {
  const totalMonths = Math.max(1, Math.round((endYear - startYear) * 12));
  const yrs = Math.floor(totalMonths / 12);
  const mos = totalMonths % 12;
  if (lang === "de") {
    return [yrs ? `${yrs} J.` : "", mos ? `${mos} Mon.` : ""].filter(Boolean).join(" ");
  }
  if (lang === "it") {
    return [yrs ? `${yrs} ${yrs === 1 ? "anno" : "anni"}` : "", mos ? `${mos} ${mos === 1 ? "mese" : "mesi"}` : ""].filter(Boolean).join(" ");
  }
  return [yrs ? `${yrs} ${yrs === 1 ? "yr" : "yrs"}` : "", mos ? `${mos} ${mos === 1 ? "mo" : "mos"}` : ""].filter(Boolean).join(" ");
}

function formatYearFraction(yrFrac, lang) {
  const y = Math.floor(yrFrac);
  const mIdx = Math.max(0, Math.min(11, Math.round((yrFrac - y) * 12)));
  const months = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    de: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
    it: ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"]
  };
  const list = months[lang] || months.en;
  return `${list[mIdx]} ${y}`;
}

function renderRoleDetailDrawer(animateSwap = false) {
  const drawerWrap = document.getElementById("bklit-drawer-wrap");
  const drawerContent = document.getElementById("bklit-drawer-content");
  const hintEl = document.getElementById("bklit-drawer-hint");
  if (!drawerWrap || !drawerContent || !window.SharedUI) return;

  const lang = window.SharedUI.getLang();
  const t = window.SharedUI.t;
  const role = ROLES.find((r) => r.id === state.expandedRoleId);

  document.querySelectorAll(".bklit-lane[data-role-toggle]").forEach((btn) => {
    const active = btn.dataset.roleToggle === state.expandedRoleId;
    btn.classList.toggle("is-selected", active);
    btn.setAttribute("aria-expanded", active ? "true" : "false");
  });

  if (!role) {
    drawerWrap.classList.remove("is-open");
    if (hintEl) hintEl.classList.remove("is-hidden");
    return;
  }

  const title = role.title[lang] || role.title.en;
  const city = role.city[lang] || role.city.en;
  const period = role.period[lang] || role.period.en;
  const impact = role.impact ? (role.impact[lang] || role.impact.en) : "";
  const bullets = role.bullets[lang] || role.bullets.en;
  const tenure = formatRoleTenure(role.startYear, role.endYear, lang);
  const trackLabelMap = {
    platform: t("trajectory.trackPlatform", "Platform & Cloud"),
    product: t("trajectory.trackProduct", "Consulting & Product"),
    delivery: t("trajectory.trackDelivery", "Agile & Delivery")
  };

  drawerContent.innerHTML = `
    <div class="bklit-drawer-card track-${role.track || "platform"}">
      <div class="bklit-drawer-head">
        <div>
          <div class="bklit-drawer-badges">
            <span class="bklit-track-pill track-${role.track || "platform"}">${trackLabelMap[role.track] || ""}</span>
            <span class="bklit-tenure-pill">${tenure}</span>
          </div>
          <h4 class="bklit-drawer-title">${title}</h4>
          <div class="bklit-drawer-meta">${role.company}, ${city} &middot; <span class="mono">${period}</span></div>
        </div>
        <button type="button" id="bklit-drawer-close" class="btn-ghost bklit-close-btn" aria-label="${t("drawer.close", "Close")}">&times;</button>
      </div>
      ${impact ? `<div class="bklit-drawer-impact">${impact}</div>` : ""}
      <ul class="bklit-drawer-bullets">
        ${bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
    </div>`;

  drawerWrap.classList.add("is-open");
  if (hintEl) hintEl.classList.add("is-hidden");

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (animateSwap && !reduceMotion && window.anime && typeof window.anime.animate === "function") {
    try {
      window.anime.animate("#bklit-drawer-content .bklit-drawer-card", {
        opacity: [0.45, 1],
        translateY: [6, 0],
        duration: 240,
        ease: "outCubic"
      });
    } catch (_) {}
  }
}

function renderTrajectory(animateBars = false) {
  const container = document.getElementById("trajectory-container");
  if (!container || !window.SharedUI) return;
  const lang = window.SharedUI.getLang();
  const t = window.SharedUI.t;

  const currentYear = 2026 + 11 / 12;
  const minYear =
    state.range === "3y"
      ? currentYear - 3
      : state.range === "5y"
      ? currentYear - 5
      : state.range === "8y"
      ? currentYear - 8
      : 2016;
  const span = Math.max(1, currentYear - minYear);

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.range === state.range);
  });

  const visibleRoles = ROLES.filter((r) => r.endYear >= minYear);
  if (state.expandedRoleId && !visibleRoles.some((r) => r.id === state.expandedRoleId)) {
    state.expandedRoleId = "";
  }

  /* Compute clean vertical year gridlines */
  const startInt = Math.ceil(minYear);
  const endInt = Math.floor(currentYear);
  const step = span > 7 ? 2 : 1;
  const ticks = [];
  for (let y = startInt; y <= endInt; y += step) {
    const pct = ((y - minYear) / span) * 100;
    if (pct >= 2 && pct <= 98) ticks.push({ year: y, pct });
  }
  if (!ticks.length || ticks[ticks.length - 1].year < 2026) {
    ticks.push({ year: 2026, pct: Math.min(99, ((2026 - minYear) / span) * 100) });
  }

  const gridLinesHtml = ticks
    .map(
      (tk) =>
        `<div class="bklit-gridline" style="left:${tk.pct.toFixed(2)}%;"></div>`
    )
    .join("");

  const axisLabelsHtml = ticks
    .map(
      (tk) =>
        `<span class="bklit-axis-tick mono" style="left:${tk.pct.toFixed(2)}%;">${tk.year}</span>`
    )
    .join("");

  const lanesHtml = visibleRoles
    .map((r) => {
      const clampedStart = Math.max(minYear, r.startYear);
      const clampedEnd = Math.min(currentYear, r.endYear);
      const leftPct = ((clampedStart - minYear) / span) * 100;
      const widthPct = Math.max(5.5, ((clampedEnd - clampedStart) / span) * 100);
      const isSelected = state.expandedRoleId === r.id;
      const title = r.title[lang] || r.title.en;
      const tenure = formatRoleTenure(r.startYear, r.endYear, lang);
      const track = r.track || "platform";

      return `
        <button type="button" class="bklit-lane track-${track}${isSelected ? " is-selected" : ""}" data-role-toggle="${r.id}" data-track="${track}" aria-expanded="${isSelected ? "true" : "false"}">
          <div class="bklit-lane-label">
            <div class="bklit-lane-role">${title}</div>
            <div class="bklit-lane-company">${r.company} <span class="bklit-lane-tenure mono">&middot; ${tenure}</span></div>
          </div>
          <div class="bklit-lane-plot" data-gantt-role="${r.id}">
            <div class="bklit-capsule track-${track}" style="left:${leftPct.toFixed(2)}%; width:${widthPct.toFixed(2)}%;">
              <span class="bklit-cap-dot is-start" aria-hidden="true"></span>
              <span class="bklit-cap-dot is-end" aria-hidden="true"></span>
            </div>
          </div>
        </button>`;
    })
    .join("");

  container.innerHTML = `
    <div class="bklit-chart-shell" data-min-year="${minYear}" data-max-year="${currentYear}">
      <div class="bklit-topbar">
        <div class="bklit-legend" role="group" aria-label="Career tracks">
          <button type="button" class="bklit-legend-btn" data-track-filter="platform"><span class="bklit-dot dot-platform"></span>${t("trajectory.trackPlatform", "Platform & Cloud")}</button>
          <button type="button" class="bklit-legend-btn" data-track-filter="product"><span class="bklit-dot dot-product"></span>${t("trajectory.trackProduct", "Consulting & Product")}</button>
          <button type="button" class="bklit-legend-btn" data-track-filter="delivery"><span class="bklit-dot dot-delivery"></span>${t("trajectory.trackDelivery", "Agile & Delivery")}</button>
        </div>
        <div class="mono bklit-range-meta">
          <span>${Math.floor(minYear)} &ndash; 2026</span>
          <span>&middot;</span>
          <span>${visibleRoles.length} ${t("trajectory.rolesShown", "role(s) shown")}</span>
        </div>
      </div>

      <div class="bklit-canvas">
        <div class="bklit-grid-overlay" aria-hidden="true">
          ${gridLinesHtml}
          <div class="bklit-crosshair" id="bklit-crosshair">
            <span class="bklit-crosshair-pill mono" id="bklit-crosshair-pill"></span>
          </div>
        </div>
        <div class="bklit-lanes">${lanesHtml}</div>
        <div class="bklit-axis-row" aria-hidden="true">
          <div class="bklit-axis-spacer"></div>
          <div class="bklit-axis-track">${axisLabelsHtml}</div>
        </div>
      </div>

      <div id="bklit-drawer-hint" class="bklit-drawer-hint mono${state.expandedRoleId ? " is-hidden" : ""}">
        ${t("trajectory.clickHint", "Click any timeline bar to inspect role details & business impact")}
      </div>
      <div id="bklit-drawer-wrap" class="bklit-drawer-wrap${state.expandedRoleId ? " is-open" : ""}">
        <div class="bklit-drawer-inner">
          <div id="bklit-drawer-content"></div>
        </div>
      </div>
    </div>`;

  renderRoleDetailDrawer(false);

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (animateBars && !reduceMotion && window.anime && typeof window.anime.animate === "function") {
    try {
      window.anime.animate("#trajectory-container .bklit-capsule", {
        scaleX: [0, 1],
        opacity: [0.35, 1],
        duration: 520,
        delay: window.anime.stagger(65),
        ease: "outCubic"
      });
    } catch (_) {}
  }
}

/* Bklit-style Interactive Crosshair, Track Highlight & Floating Role Tooltip */
(function setupBklitChartInteractions() {
  const container = document.getElementById("trajectory-container");
  if (!container) return;

  let activeTrack = null;

  container.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("#bklit-drawer-close");
    if (closeBtn) {
      state.expandedRoleId = "";
      renderRoleDetailDrawer(false);
      return;
    }

    const trackBtn = e.target.closest("[data-track-filter]");
    if (trackBtn) {
      const clicked = trackBtn.dataset.trackFilter;
      activeTrack = activeTrack === clicked ? null : clicked;
      const shell = container.querySelector(".bklit-chart-shell");
      if (shell) {
        shell.classList.toggle("has-track-filter", Boolean(activeTrack));
        shell.querySelectorAll("[data-track-filter]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.trackFilter === activeTrack);
        });
        shell.querySelectorAll(".bklit-lane[data-track]").forEach((lane) => {
          lane.classList.toggle("is-track-match", !activeTrack || lane.dataset.track === activeTrack);
        });
      }
      return;
    }
  });

  if (window.matchMedia && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  let tip = document.getElementById("gantt-tooltip");
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "gantt-tooltip";
    tip.className = "gantt-tooltip";
    tip.setAttribute("role", "tooltip");
    document.body.appendChild(tip);
  }

  function positionTip(clientX, clientY) {
    const pad = 14;
    const rect = tip.getBoundingClientRect();
    let x = clientX + 16;
    let y = clientY - rect.height - 14;
    if (x + rect.width > window.innerWidth - pad) {
      x = Math.max(pad, clientX - rect.width - 16);
    }
    if (y < pad) {
      y = clientY + 18;
    }
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  }

  let activeRoleId = null;

  container.addEventListener("pointermove", (e) => {
    const shell = container.querySelector(".bklit-chart-shell");
    const gridOverlay = container.querySelector(".bklit-grid-overlay");
    const crosshair = document.getElementById("bklit-crosshair");
    const pill = document.getElementById("bklit-crosshair-pill");
    const plot = e.target.closest(".bklit-lane-plot[data-gantt-role]");

    if (plot && shell && gridOverlay && crosshair && pill) {
      const rect = gridOverlay.getBoundingClientRect();
      const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const pct = rect.width > 0 ? relX / rect.width : 0;
      const minYr = Number(shell.dataset.minYear || 2016);
      const maxYr = Number(shell.dataset.maxYear || 2026.9);
      const yrVal = minYr + pct * (maxYr - minYr);
      const lang = window.SharedUI ? window.SharedUI.getLang() : "en";

      crosshair.style.left = `${(pct * 100).toFixed(2)}%`;
      pill.textContent = formatYearFraction(yrVal, lang);
      crosshair.classList.add("is-visible");

      const roleId = plot.dataset.ganttRole;
      if (roleId !== activeRoleId) {
        activeRoleId = roleId;
        const role = ROLES.find((r) => r.id === roleId);
        if (role && window.SharedUI) {
          const title = role.title[lang] || role.title.en;
          const city = role.city[lang] || role.city.en;
          const period = role.period[lang] || role.period.en;
          const impact = role.impact ? (role.impact[lang] || role.impact.en) : "";
          const tenure = formatRoleTenure(role.startYear, role.endYear, lang);

          tip.innerHTML = `
            <div class="gantt-tooltip-head">
              <div class="gantt-tooltip-title">${title}</div>
              <span class="gantt-tooltip-tenure">${tenure}</span>
            </div>
            <div class="gantt-tooltip-meta">${role.company}, ${city} &middot; ${period}</div>
            ${impact ? `<div class="gantt-tooltip-impact">${impact}</div>` : ""}`;
          tip.classList.add("is-visible");
        }
      }
      positionTip(e.clientX, e.clientY);
    } else {
      if (crosshair) crosshair.classList.remove("is-visible");
      if (activeRoleId) {
        activeRoleId = null;
        tip.classList.remove("is-visible");
      }
    }
  });

  container.addEventListener("pointerleave", () => {
    const crosshair = document.getElementById("bklit-crosshair");
    if (crosshair) crosshair.classList.remove("is-visible");
    activeRoleId = null;
    tip.classList.remove("is-visible");
  });
})();

/* =========================================================================
   4. DRAGGABLE / FILTERABLE ECOSYSTEM SVG GRAPH
   ========================================================================= */
function renderEcosystem(animateEdges = false) {
  const svg = document.getElementById("ecosystem-svg");
  const inspector = document.getElementById("ecosystem-inspector");
  if (!svg || !inspector || !window.SharedUI) return;
  const lang = window.SharedUI.getLang();
  const t = window.SharedUI.t;

  document.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.ecoCat === state.ecoCat);
  });

  const isDark = (document.documentElement.getAttribute("data-theme") || "dark") === "dark";
  const nodeBg = isDark ? "#272727" : "#ffffff";
  const nodeInk = isDark ? "#fffef2" : "#1a1a1a";
  const selInk = "#1a150b";

  const nodeMap = Object.fromEntries(state.nodes.map((n) => [n.id, n]));
  const isVisible = (n) => state.ecoCat === "All" || n.cat === state.ecoCat;

  const edgesHtml = GRAPH_EDGES.map(([aId, bId]) => {
    const a = nodeMap[aId];
    const b = nodeMap[bId];
    if (!a || !b) return "";
    const dim = !(isVisible(a) && isVisible(b));
    return `<line class="eco-edge" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${dim ? "rgba(163,161,150,0.16)" : "rgba(163,161,150,0.45)"}" stroke-width="1.5" />`;
  }).join("");

  const nodesHtml = state.nodes
    .map((n) => {
      const vis = isVisible(n);
      const selected = n.id === state.selectedNodeId;
      const color = CAT_COLORS[n.cat] || "#e5a93c";
      const pillW = Math.max(98, n.label.length * 6.8 + 22);
      return `
        <g class="ecosystem-node" data-node-id="${n.id}" transform="translate(${n.x}, ${n.y})" style="opacity:${vis ? 1 : 0.22};">
          <rect x="${-pillW / 2}" y="-16" width="${pillW}" height="32" rx="10" fill="${selected ? color : nodeBg}" stroke="${color}" stroke-width="${selected ? 2.2 : 1.4}" />
          <text x="0" y="4" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="${selected ? selInk : nodeInk}">${n.label}</text>
        </g>`;
    })
    .join("");

  svg.innerHTML = edgesHtml + nodesHtml;

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (animateEdges && !reduceMotion && window.anime && typeof window.anime.createDrawable === "function") {
    try {
      const drawables = window.anime.createDrawable("#ecosystem-svg .eco-edge");
      window.anime.animate(drawables, {
        draw: ["0 0", "0 1"],
        duration: 540,
        delay: window.anime.stagger(20),
        ease: "outCubic"
      });
    } catch (_) {}
  }

  const sel = nodeMap[state.selectedNodeId] || state.nodes[0];
  const catLabel = t(CAT_KEY_MAP[sel.cat] || "", sel.cat);
  const detailText = (sel.detail && (sel.detail[lang] || sel.detail.en)) || "";

  inspector.innerHTML = `
    <div>
      <span class="project-tag" style="background:${CAT_COLORS[sel.cat] || "#e5a93c"};color:#1a150b;">${catLabel}</span>
      <h4 style="margin:0.85rem 0 0;font-size:1.1rem;">${sel.label}</h4>
      <p style="margin:0.55rem 0 0;font-size:0.84rem;color:var(--ink-secondary);line-height:1.55;">${detailText}</p>
    </div>
    <div class="mono" style="margin-top:1.25rem;padding-top:0.85rem;border-top:1px solid var(--border-hairline);font-size:0.7rem;color:var(--ink-muted);">
      ${t("ecosystem.coords", "Coords")}: (${Math.round(sel.x)}, ${Math.round(sel.y)}) &middot; ${t("ecosystem.dragHint", "Drag node to reposition")}
    </div>`;
}
window.renderEcosystem = renderEcosystem;

(function setupGraphDrag() {
  const svg = document.getElementById("ecosystem-svg");
  if (!svg) return;
  let draggingId = null;

  function toSvgCoords(e) {
    const rect = svg.getBoundingClientRect();
    return {
      x: Math.max(62, Math.min(698, ((e.clientX - rect.left) / rect.width) * 760)),
      y: Math.max(24, Math.min(376, ((e.clientY - rect.top) / rect.height) * 400))
    };
  }

  svg.addEventListener("pointerdown", (e) => {
    const g = e.target.closest("[data-node-id]");
    if (!g) return;
    draggingId = g.dataset.nodeId;
    state.selectedNodeId = draggingId;
    try {
      svg.setPointerCapture(e.pointerId);
    } catch (_) {}
    renderEcosystem();
  });

  svg.addEventListener("pointermove", (e) => {
    if (!draggingId) return;
    const pt = toSvgCoords(e);
    const node = state.nodes.find((n) => n.id === draggingId);
    if (node) {
      node.x = pt.x;
      node.y = pt.y;
      renderEcosystem();
    }
  });

  const endDrag = () => {
    draggingId = null;
  };
  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);
  svg.addEventListener("lostpointercapture", endDrag);
})();

/* =========================================================================
   5. AUTOMATION LAB DEMO PREVIEWS
   ========================================================================= */
function renderJobPreview() {
  const t = window.SharedUI.t;
  const mode = document.getElementById("job-mode-filter").value;
  const city = document.getElementById("job-city-filter").value;
  const minScore = Number(document.getElementById("job-score-filter").value);
  document.getElementById("job-score-val").textContent = String(minScore);

  const rows = DEMO_JOBS.filter(
    (j) => (mode === "all" || j.mode === mode) && (city === "all" || j.city === city) && j.score >= minScore
  );

  const cityLabel = (c) => (c === "Vienna" ? t("auto.cityVienna", "Vienna") : c === "Budapest" ? t("auto.cityBudapest", "Budapest") : c);
  const modeLabel = (m) => (m === "Hybrid" ? t("auto.modeHybrid", "Hybrid") : m === "Remote" ? t("auto.modeRemote", "Remote") : m);

  document.getElementById("job-preview-rows").innerHTML = rows.length
    ? rows
        .map(
          (j) => `
        <div class="recessed-box preview-row">
          <div>
            <div style="font-size:0.8rem;font-weight:600;">${j.title}</div>
            <div class="mono" style="font-size:0.68rem;color:var(--ink-muted);">${cityLabel(j.city)} &middot; ${modeLabel(j.mode)} &middot; ${j.source}</div>
          </div>
          <span class="project-tag tag-automation">${j.score}%</span>
        </div>`
        )
        .join("")
    : `<div class="recessed-box" style="padding:0.75rem;font-size:0.78rem;color:var(--ink-muted);">${t("auto.noJobs", "No sample rows match the active filter.")}</div>`;
}

function renderPropertyPreview() {
  const lang = window.SharedUI.getLang();
  const t = window.SharedUI.t;
  const region = document.getElementById("re-region-filter").value;
  const cap = Number(document.getElementById("re-cap-filter").value);
  const dedupe = document.getElementById("re-dedupe-filter").checked;

  const rows = DEMO_PROPERTIES.filter(
    (p) => (region === "all" || p.region === region) && p.price <= cap && (!dedupe || !p.duplicate)
  );

  const regLabel = (r) => (r === "Vienna" ? t("auto.regionVienna", "Vienna") : r === "Lower Austria" ? t("auto.regionLowerAustria", "Lower Austria") : r);

  document.getElementById("re-preview-rows").innerHTML = rows.length
    ? rows
        .map(
          (p) => `
        <div class="recessed-box preview-row">
          <div>
            <div style="font-size:0.8rem;font-weight:600;">${p.title[lang] || p.title.en}</div>
            <div class="mono" style="font-size:0.68rem;color:var(--ink-muted);">${regLabel(p.region)} &middot; ${p.portal}${p.duplicate ? " · " + t("auto.duplicateTag", "duplicate") : ""}</div>
          </div>
          <span class="mono" style="font-size:0.78rem;font-weight:700;color:var(--status-live);">&euro;${p.price.toLocaleString("en-US")}</span>
        </div>`
        )
        .join("")
    : `<div class="recessed-box" style="padding:0.75rem;font-size:0.78rem;color:var(--ink-muted);">${t("auto.noProps", "No sample listings match the active filter.")}</div>`;
}

/* =========================================================================
   6. GROUNDED CV ASSISTANT (EN / DE / IT)
   ========================================================================= */
const CV_ANSWERS = {
  migration: {
    en: "At Scientific Games in Vienna (August 2025 – Current), Federico manages enterprise Jira (1,400 users) and Confluence Cloud (1,600 users) across a ~$700k–$800k/yr Atlassian licensing footprint after co-leading the Jira Data Center → Cloud migration (technical due diligence, architectural reviews, and compliance). He also built 9 Atlassian Forge apps & toolkits to avoid recurring Marketplace add-on spend and cut repetitive admin toil.",
    de: "Bei Scientific Games in Wien (August 2025 – Aktuell) betreut Federico Enterprise Jira (1.400 Nutzer) und Confluence Cloud (1.600 Nutzer) bei einem Atlassian-Lizenzvolumen von ~$700k–$800k/Jahr nach der Co-Leitung der Jira-DC-zu-Cloud-Migration. Zudem hat er 9 Atlassian-Forge-Apps & Toolkits entwickelt, um Marketplace-Lizenzkosten und manuellen Admin-Aufwand zu reduzieren.",
    it: "In Scientific Games a Vienna (Agosto 2025 – Attuale), Federico gestisce Jira (1.400 utenti) e Confluence Cloud (1.600 utenti) su un portafoglio licenze Atlassian di ~$700k–$800k/anno dopo aver co-guidato la migrazione da Jira Data Center a Cloud. Ha inoltre sviluppato 9 app e toolkit Forge per evitare costi di licenze Marketplace e ridurre il carico amministrativo."
  },
  pivot: {
    en: "As Director - Consulting Services (Contractor) at Pivot88 in Vienna (March 2023 – August 2025), Federico led the Agile transformation for the Consulting Division and managed a $1M annual budget across 16 staff with >97% CSAT, >80% billability, >95% retention, and 50% YoY upsell.",
    de: "Als Director - Consulting Services (Contractor) bei Pivot88 in Wien (März 2023 – August 2025) leitete Federico die agile Transformation der Consulting-Division und verantwortete ein Jahresbudget von $1M für 16 Mitarbeitende mit >97 % CSAT, >80 % Billability, >95 % Kundenbindung und 50 % YoY-Upsell.",
    it: "Come Director - Consulting Services (Contractor) in Pivot88 a Vienna (Marzo 2023 – Agosto 2025), Federico ha guidato la trasformazione Agile della divisione Consulting gestendo un budget annuo di $1M su 16 risorse con >97% CSAT, >80% billability, >95% retention e 50% YoY upsell."
  },
  scrapers: {
    en: "Federico built two local automation pipelines: (1) Automated Job Searcher (job-collector) — a daily 19:30 Europe/Vienna Hermes cron job scraping LinkedIn, karriere.at, and Indeed into SQLite, scoring against targeting rules, and emailing a consolidated HTML digest with zero LLM token cost; and (2) Austrian Real Estate Scraper (Immo Scraper Studio) — monitoring Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien, and Ohne-Makler with cross-portal deduplication and 14/14 passing pytest tests.",
    de: "Federico hat zwei lokale Automatisierungs-Pipelines entwickelt: (1) Automatisierte Jobsuche (job-collector) — ein täglicher 19:30-Uhr-Cron-Job für LinkedIn, karriere.at und Indeed mit SQLite-Deduplizierung, Regel-Scoring und HTML-E-Mail-Digest ohne LLM-Token-Kosten; sowie (2) Österreichischer Immobilien-Scraper (Immo Scraper Studio) — für Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien und Ohne-Makler mit portalübergreifender Deduplizierung und 14/14 bestandenen pytest-Tests.",
    it: "Federico ha realizzato due pipeline locali: (1) Ricerca Lavoro Automatizzata (job-collector) — cron giornaliero alle 19:30 (Vienna) che raccoglie annunci da LinkedIn, karriere.at e Indeed in SQLite con scoring a regole e digest HTML a costo zero di token; e (2) Scraper Immobiliare Austria (Immo Scraper Studio) — monitor multi-portale su Willhaben, ImmoScout24, Immowelt, Der Standard Immobilien e Ohne-Makler con deduplicazione cross-portale e 14/14 test pytest superati."
  },
  creds: {
    en: "Certifications: Certified Scrum Master (CSM), Certified Scrum Product Owner (CSPO), and ISTQB Foundations. Languages: Italian (native), English (bilingual), German (B1), Hungarian (A2). Education: Bachelor Degree Business Administration at MCI Innsbruck (August 2025 – September 2028, forecasted graduation) and High School Diploma at Gregorio Ricci Curbastro High, Lugo (September 2005 – July 2010).",
    de: "Zertifizierungen: Certified Scrum Master (CSM), Certified Scrum Product Owner (CSPO) und ISTQB Foundations. Sprachen: Italienisch (Muttersprache), Englisch (zweisprachig), Deutsch (B1), Ungarisch (A2). Ausbildung: Bachelorstudium Business Administration am MCI Innsbruck (August 2025 – September 2028, voraussichtlicher Abschluss) und Matura am Gregorio Ricci Curbastro High, Lugo (September 2005 – Juli 2010).",
    it: "Certificazioni: Certified Scrum Master (CSM), Certified Scrum Product Owner (CSPO) e ISTQB Foundations. Lingue: Italiano (madrelingua), Inglese (bilingue), Tedesco (B1), Ungherese (A2). Formazione: Laurea Triennale in Business Administration presso MCI Innsbruck (Agosto 2025 – Settembre 2028, laurea prevista) e Diploma al Liceo Gregorio Ricci Curbastro, Lugo (Settembre 2005 – Luglio 2010)."
  },
  tcs: {
    en: "Before Pivot88 and Scientific Games, Federico was Lead Instructional Designer at Tricentis GmbH in Vienna (April 2018 – June 2022; Scrum Master/PO across EMEA, APAC, AMS; CSOD & Teachable LMS) and Service Delivery Manager at Tata Consultancy Services in Budapest (January 2016 – March 2018; 50-person multicultural team across two European locations).",
    de: "Vor Pivot88 und Scientific Games war Federico Lead Instructional Designer bei der Tricentis GmbH in Wien (April 2018 – Juni 2022; Scrum Master/PO in EMEA, APAC, AMS; CSOD & Teachable LMS) sowie Service Delivery Manager bei Tata Consultancy Services in Budapest (Januar 2016 – März 2018; 50-köpfiges multikulturelles Team an zwei europäischen Standorten).",
    it: "Prima di Pivot88 e Scientific Games, Federico è stato Lead Instructional Designer in Tricentis GmbH a Vienna (Aprile 2018 – Giugno 2022; Scrum Master/PO tra EMEA, APAC e AMS; LMS CSOD e Teachable) e Service Delivery Manager in Tata Consultancy Services a Budapest (Gennaio 2016 – Marzo 2018; team multiculturale di 50 persone su due sedi europee)."
  },
  fallback: {
    en: "Grounded CV summary: Federico Tassinari is an Application Manager & Atlassian Administrator in Vienna (taxus91@gmail.com, +43 6609498486) specializing in Jira Data Center, Confluence Cloud, Cloud migrations, Atlassian Forge apps, ScriptRunner, Backbone Sync, REST APIs, and local Python automation pipelines.",
    de: "CV-Zusammenfassung: Federico Tassinari ist Application Manager & Atlassian Administrator in Wien (taxus91@gmail.com, +43 6609498486) mit Schwerpunkt auf Jira Data Center, Confluence Cloud, Cloud-Migrationen, Atlassian-Forge-Apps, ScriptRunner, Backbone Sync, REST-APIs und lokalen Python-Automatisierungen.",
    it: "Riepilogo CV: Federico Tassinari è Application Manager & Amministratore Atlassian a Vienna (taxus91@gmail.com, +43 6609498486), specializzato in Jira Data Center, Confluence Cloud, migrazioni Cloud, app Atlassian Forge, ScriptRunner, Backbone Sync, REST API e automazioni Python."
  }
};

function classifyQueryKey(q) {
  const s = q.toLowerCase();
  if (s.includes("migration") || s.includes("scientific") || s.includes("jira") || s.includes("confluence") || s.includes("migraz")) return "migration";
  if (s.includes("pivot") || s.includes("kpi") || s.includes("budget") || s.includes("csat")) return "pivot";
  if (s.includes("scraper") || s.includes("job") || s.includes("real estate") || s.includes("willhaben") || s.includes("immobil") || s.includes("automat")) return "scrapers";
  if (s.includes("language") || s.includes("sprache") || s.includes("lingue") || s.includes("cert") || s.includes("zertif") || s.includes("education") || s.includes("ausbildung") || s.includes("mci")) return "creds";
  if (s.includes("tcs") || s.includes("budapest") || s.includes("tricentis")) return "tcs";
  return "fallback";
}

const CV_SOURCES = {
  migration: [
    { label: "Scientific Games · Career", href: "#trajectory" },
    { label: "Enterprise Atlassian · Case Study", href: "case-study.html?slug=enterprise-atlassian-management" },
    { label: "JiraGuard · Case Study", href: "case-study.html?slug=jira-guard" }
  ],
  pivot: [
    { label: "Pivot88 · Career", href: "#trajectory" },
    { label: "Verified Impact · Overview", href: "#overview" }
  ],
  scrapers: [
    { label: "Job Searcher · 1-Pager", href: "app.html?slug=job-collector" },
    { label: "Real Estate Scraper · 1-Pager", href: "app.html?slug=immo-scraper" },
    { label: "All 14 Projects", href: "built.html" }
  ],
  creds: [
    { label: "Certifications & Education", href: "#assistant" },
    { label: "Career Timeline", href: "#trajectory" }
  ],
  tcs: [
    { label: "Tricentis & TCS · Career", href: "#trajectory" },
    { label: "Verified Impact · Overview", href: "#overview" }
  ],
  fallback: [
    { label: "What I've Built", href: "built.html" },
    { label: "Case Studies", href: "case-studies.html" },
    { label: "Career Timeline", href: "#trajectory" }
  ]
};

function renderAssistantLog() {
  const log = document.getElementById("assistant-log");
  if (!log || !window.SharedUI) return;
  const lang = window.SharedUI.getLang();
  const t = window.SharedUI.t;
  const chipKeys = {
    migration: "assistant.chipMigration",
    pivot: "assistant.chipPivot",
    scrapers: "assistant.chipScrapers",
    creds: "assistant.chipCreds"
  };

  log.innerHTML = state.assistantEntries
    .map((entry) => {
      const qText = entry.customQ || t(chipKeys[entry.key] || "assistant.chipMigration");
      const aText = (CV_ANSWERS[entry.key] || CV_ANSWERS.fallback)[lang] || CV_ANSWERS.fallback.en;
      const sources = CV_SOURCES[entry.key] || CV_SOURCES.fallback;
      const sourcesHtml = sources
        .map(
          (s) =>
            `<a href="${s.href}" class="assistant-source-chip"><span class="source-dot" aria-hidden="true"></span>${s.label}</a>`
        )
        .join("");
      return `<div style="padding-bottom:0.75rem;border-bottom:1px solid var(--border-hairline);"><div class="mono" style="font-size:0.72rem;font-weight:600;color:var(--accent-primary);">&gt; ${qText}</div><div style="margin-top:0.25rem;color:var(--ink-secondary);">${aText}</div><div class="assistant-sources">${sourcesHtml}</div></div>`;
    })
    .join("");
  log.scrollTop = log.scrollHeight;
}

function renderFullCvModal() {
  const lang = window.SharedUI.getLang();
  const t = window.SharedUI.t;
  document.getElementById("full-cv-body").innerHTML =
    ROLES.map((r) => {
      const title = r.title[lang] || r.title.en;
      const city = r.city[lang] || r.city.en;
      const period = r.period[lang] || r.period.en;
      const bullets = r.bullets[lang] || r.bullets.en;
      return `
      <div style="padding-bottom:0.9rem;border-bottom:1px solid var(--border-hairline);">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;">
          <strong style="font-size:0.92rem;">${title} — ${r.company}, ${city}</strong>
          <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">${period}</span>
        </div>
        <ul class="role-bullets">
          ${bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </div>`;
    }).join("") +
    `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.8rem;padding-top:0.25rem;">
      <div class="recessed-box" style="padding:0.85rem;">
        <div class="meta-label">${t("creds.certsLabel", "Certifications")}</div>
        <div style="margin-top:0.35rem;color:var(--ink-secondary);">CSM · CSPO · ISTQB Foundations</div>
      </div>
      <div class="recessed-box" style="padding:0.85rem;">
        <div class="meta-label">${t("creds.eduLabel", "Education")}</div>
        <div style="margin-top:0.35rem;color:var(--ink-secondary);">${t("creds.bbaTitle", "BBA")}, MCI Innsbruck (${t("creds.bbaDates", "Aug 2025 – Sep 2028")})</div>
      </div>
      <div class="recessed-box" style="padding:0.85rem;">
        <div class="meta-label">${t("creds.langsLabel", "Languages")}</div>
        <div style="margin-top:0.35rem;color:var(--ink-secondary);">IT ${t("creds.langItLvl", "(native)")} · EN ${t("creds.langEnLvl", "(bilingual)")} · DE (B1) · HU (A2)</div>
      </div>
    </div>`;
}

/* =========================================================================
   7. TELEMETRY KPI COUNTERS & PAGE EVENTS
   ========================================================================= */
function animateTelemetryCounters() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const counters = document.querySelectorAll("#telemetry-card .kpi-counter");
  counters.forEach((el) => {
    const end = Number(el.dataset.target || 0);
    const suffix = el.dataset.plus === "true" ? "+" : "";
    const duration = 860;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * end);
      el.textContent = `${val}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  if (window.anime && typeof window.anime.animate === "function") {
    try {
      window.anime.animate("#telemetry-card .seg.on", {
        scaleY: [0.3, 1],
        opacity: [0.2, 1],
        duration: 420,
        delay: window.anime.stagger(22),
        ease: "outQuad"
      });
      window.anime.animate(".impact-strip .impact-item", {
        translateY: [10, 0],
        opacity: [0, 1],
        duration: 480,
        delay: window.anime.stagger(75, { start: 120 }),
        ease: "outCubic"
      });
    } catch (_) {}
  }
}
window.animateTelemetryCounters = animateTelemetryCounters;

function setupTelemetryInteractions() {
  const card = document.getElementById("telemetry-card");
  if (!card) return;
  const kpiTargets = card.querySelectorAll("[data-kpi]");

  const setActiveKpi = (kpi) => {
    if (!kpi) {
      card.classList.remove("has-active-kpi");
      kpiTargets.forEach((el) => el.classList.remove("is-highlighted"));
      return;
    }
    card.classList.add("has-active-kpi");
    kpiTargets.forEach((el) => {
      el.classList.toggle("is-highlighted", el.dataset.kpi === kpi);
    });
  };

  kpiTargets.forEach((el) => {
    el.addEventListener("mouseenter", () => setActiveKpi(el.dataset.kpi));
    el.addEventListener("focus", () => setActiveKpi(el.dataset.kpi));
    el.addEventListener("blur", () => setActiveKpi(null));
  });

  card.addEventListener("mouseleave", () => setActiveKpi(null));
}

document.addEventListener("click", (e) => {
  const rangeBtn = e.target.closest("[data-range]");
  if (rangeBtn) {
    state.range = rangeBtn.dataset.range;
    renderTrajectory(true);
    return;
  }

  const roleBtn = e.target.closest("[data-role-toggle]");
  if (roleBtn) {
    const id = roleBtn.dataset.roleToggle;
    const wasOpen = Boolean(state.expandedRoleId);
    state.expandedRoleId = state.expandedRoleId === id ? "" : id;
    renderRoleDetailDrawer(wasOpen && Boolean(state.expandedRoleId));
    return;
  }

  const ecoBtn = e.target.closest("[data-eco-cat]");
  if (ecoBtn) {
    state.ecoCat = ecoBtn.dataset.ecoCat;
    renderEcosystem(true);
    return;
  }

  if (e.target.closest("#reset-graph-btn")) {
    state.nodes = DEFAULT_NODES.map((n) => ({ ...n }));
    renderEcosystem(true);
    window.SharedUI.showToast(window.SharedUI.t("toast.graphReset", "Graph layout reset"));
    return;
  }

  const promptBtn = e.target.closest("[data-prompt-key]");
  if (promptBtn) {
    state.assistantEntries.push({ key: promptBtn.dataset.promptKey, customQ: null });
    renderAssistantLog();
    return;
  }

  if (e.target.closest("#assistant-clear-btn")) {
    state.assistantEntries = [];
    renderAssistantLog();
    return;
  }

  if (e.target.closest("#open-cv-btn")) {
    renderFullCvModal();
    document.getElementById("cv-modal").classList.add("is-open");
    return;
  }

  if (e.target.closest("#print-cv-btn")) {
    window.print();
    return;
  }

  if (e.target.closest("#close-cv-btn") || e.target.id === "cv-modal") {
    document.getElementById("cv-modal").classList.remove("is-open");
    return;
  }
});

document.getElementById("assistant-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("assistant-input");
  const q = input.value.trim();
  if (!q) return;
  state.assistantEntries.push({ key: classifyQueryKey(q), customQ: q });
  renderAssistantLog();
  input.value = "";
});

["job-mode-filter", "job-city-filter", "job-score-filter"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("input", renderJobPreview);
});
["re-region-filter", "re-cap-filter", "re-dedupe-filter"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("input", renderPropertyPreview);
});

function setupHeaderScrollSpy() {
  const navItems = Array.from(document.querySelectorAll(".header-nav [data-section]"));
  const sections = navItems
    .map((el) => document.getElementById(el.dataset.section))
    .filter(Boolean);
  if (!navItems.length || !sections.length) return;

  let activeId = null;
  const setActive = (id) => {
    if (id === activeId) return;
    activeId = id;
    navItems.forEach((el) => {
      const match = Boolean(id) && el.dataset.section === id;
      el.classList.toggle("is-current", match);
      if (match) el.setAttribute("aria-current", "location");
      else el.removeAttribute("aria-current");
    });
    if (window.SharedUI && typeof window.SharedUI.updateNavIndicator === "function") {
      window.SharedUI.updateNavIndicator();
    }
  };

  let rafId = 0;
  const update = () => {
    rafId = 0;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const docHeight = document.documentElement.scrollHeight;
    if (window.scrollY + vh >= docHeight - 24) {
      setActive(sections[sections.length - 1].id);
      return;
    }
    const probeY = Math.min(vh * 0.34, 260);
    let current = "";
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= probeY) {
        current = sec.id;
      }
    }
    setActive(current);
  };

  const onScroll = () => {
    if (rafId) return;
    rafId = requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

function renderFeaturedCaseStudies() {
  const grid = document.getElementById("featured-case-studies-grid");
  if (!grid || !window.CASE_STUDIES_DATA) return;
  const t = window.SharedUI.t;
  const featured = window.CASE_STUDIES_DATA
    .filter((c) => c.featuredOnHome)
    .slice(0, 2)
    .map((raw) => window.SharedUI.localizeCaseStudy(raw));

  grid.innerHTML = featured
    .map(
      (cs) => `
      <a href="case-study.html?slug=${encodeURIComponent(cs.slug)}" class="surface-card project-card project-card-link cs-card">
        <div>
          <div class="card-thumb">
            <img src="${cs.screenshot}" alt="${cs.title}" width="1280" height="820" loading="lazy" decoding="async" />
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
            <span class="mono" style="font-size:0.68rem;color:var(--accent-primary);font-weight:600;">${cs.focusArea || cs.platform}</span>
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);">${cs.readingTime} &middot; ${cs.sections.length} ${t("cs.chapters", "Chapters")}</span>
          </div>
          <h3 class="project-title">${cs.title}</h3>
          <p class="project-desc">${cs.shortDesc}</p>
        </div>
        <div>
          <div class="chip-row">
            ${cs.chips.map((c) => `<span class="chip">${c}</span>`).join("")}
          </div>
          <div class="card-footer-cta">
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);">${cs.platform}</span>
            <span class="card-cta-arrow">${t("cs.readCaseStudy", "Read Case Study →")}</span>
          </div>
        </div>
      </a>`
    )
    .join("");
}

function refreshHomeDynamicSections() {
  document.title = window.SharedUI.t("title.home");
  renderFeaturedAtlassianApps();
  renderFeaturedCaseStudies();
  renderTrajectory();
  renderEcosystem();
  if (document.getElementById("job-preview-rows")) renderJobPreview();
  if (document.getElementById("re-preview-rows")) renderPropertyPreview();
  renderAssistantLog();
  if (document.getElementById("cv-modal").classList.contains("is-open")) {
    renderFullCvModal();
  }
  window.SharedUI.setupScrollAnimations();
}

window.addEventListener("ft:langchange", refreshHomeDynamicSections);

/* Initial boot */
window.SharedUI.initSharedUI();
setupHeaderScrollSpy();
setupTelemetryInteractions();

/* Animate Career Chart bars on first scroll into view */
(function setupTrajectoryReveal() {
  const el = document.getElementById("trajectory-container");
  if (!el || !("IntersectionObserver" in window)) return;
  let animated = false;
  const obs = new IntersectionObserver(
    (entries) => {
      if (!animated && entries.some((e) => e.isIntersecting)) {
        animated = true;
        renderTrajectory(true);
        obs.disconnect();
      }
    },
    { threshold: 0.2 }
  );
  obs.observe(el);
})();

/* Animate Capability Ecosystem SVG edges on first scroll into view */
(function setupEcosystemReveal() {
  const svg = document.getElementById("ecosystem-svg");
  if (!svg || !("IntersectionObserver" in window)) return;
  let drawn = false;
  const obs = new IntersectionObserver(
    (entries) => {
      if (!drawn && entries.some((e) => e.isIntersecting)) {
        drawn = true;
        renderEcosystem(true);
        obs.disconnect();
      }
    },
    { threshold: 0.2 }
  );
  obs.observe(svg);
})();
