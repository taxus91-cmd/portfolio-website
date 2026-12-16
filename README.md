# Federico Tassinari — Portfolio & Freelance Website

Personal portfolio, CV, and freelance consulting website focused on Atlassian Platform Administration, Jira Cloud migrations, Atlassian Forge apps, REST APIs, and local Python automation pipelines.

## Structure
- `index.html` & `app.js` — Home page with Profile Telemetry, Featured Top 4 Atlassian Forge apps, Branching Out automation previews, Principles & Services, Career Trajectory Gantt, Interactive Capability Ecosystem Graph, Credentials, Grounded CV Assistant, and Contact Drawer.
- `built.html` — Full filterable catalog of all 8 Jira, JSM & Confluence Forge apps and toolkits, the dedicated Jira Automation showcase section, plus 3 web/automation builds (including Mr. Badger).
- `jira-automation.html` & `jira-automation.js` — Conceptual Advanced Jira Automation Showcase with 3 enterprise case studies (Release Readiness Gate, Stale Issue Escalation, Cross-Project Dependency Sync), an interactive local Release Readiness simulator (synthetic data only), a 10-point Rule Quality Checklist, and a Measurement Plan.
- `app.html` — Dedicated 1-pager explainer template (`app.html?slug=<slug>`) with Business Case, 4-step architecture breakdown, security posture, and zoomable UI screenshots.
- `projects-data.js` & `i18n.js` — Complete project registry and EN / DE / IT localization dictionary.
- `shared-ui.js` & `styles.css` — Shared theme switcher (dark charcoal / light stone), language persistence, command search palette (`/` or `⌘K`), contact drawer, and bidirectional futuristic scroll animations.
- `assets/screenshots/` — UI screenshots for all showcased apps.

## Local Preview
```bash
python3 -m http.server 8789 --bind 127.0.0.1
```
Open `http://127.0.0.1:8789/`.
