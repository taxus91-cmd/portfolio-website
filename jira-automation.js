/* =========================================================================
   JIRA AUTOMATION SHOWCASE — LOCAL RELEASE READINESS GATE SIMULATOR
   100% client-side, synthetic data only. No live Jira connection.
   ========================================================================= */
(function () {
  const SCENARIOS = {
    ready: {
      id: "ready",
      label: "1. Ready",
      shortHint: "All metadata, linked work, and approval present",
      badgeText: "PASS",
      badgeClass: "state-pass",
      issue: {
        key: "REL-204 (Fictional)",
        summary: "Core Billing API v4.8.0 Production Release",
        owner: "M. Weber (Release Lead)",
        approver: "E. Kovacs (CAB Approver)",
        status: "In Readiness Review"
      },
      trigger: {
        status: "PASS",
        statusClass: "state-pass",
        detail:
          "Issue Updated event received on fictional issue REL-204 (Release). Actor is a human user (m.weber), not svc-release-automation. Scope filter matched project = REL and issuetype = Release."
      },
      conditions: [
        {
          name: "Required release metadata (Rollback Plan, Deployment Window, Risk Tier)",
          status: "PASS",
          statusClass: "state-pass",
          detail: "All 3 required fields populated and non-empty."
        },
        {
          name: "Linked critical work & blockers (is blocked by / implements)",
          status: "PASS",
          statusClass: "state-pass",
          detail: "4 of 4 linked Critical/Blocker issues (ENG-910, ENG-914, SEC-412, QA-301) are in Done status."
        },
        {
          name: "CAB / Release approval state",
          status: "PASS",
          statusClass: "state-pass",
          detail: "Approval field = Approved by E. Kovacs at 2026-11-18 14:05 CET."
        },
        {
          name: "Exception override check",
          status: "SKIPPED",
          statusClass: "state-skipped",
          detail: "Not needed because all mandatory readiness checks passed."
        }
      ],
      branch: {
        status: "PASS",
        statusClass: "state-pass",
        name: "Branch A: All Checks Passed",
        detail:
          "Rule enters the Ready path. Previous readiness state was Pending, so write-guard allows updating the assessment fields without creating a duplicate write."
      },
      actions: [
        {
          name: "Set custom field 'Readiness Assessment' = Ready for review",
          status: "PERFORMED",
          statusClass: "state-pass",
          detail: "Updated field and recorded 'Last Readiness Check' = 2026-11-18 14:12 CET."
        },
        {
          name: "Post structured summary comment for release audit trail",
          status: "PERFORMED",
          statusClass: "state-pass",
          detail: "Posted concise pass summary listing verified linked issue keys."
        },
        {
          name: "Notify Release Lead of missing items",
          status: "SKIPPED",
          statusClass: "state-skipped",
          detail: "Skipped — no failed criteria to remediate."
        },
        {
          name: "Notify CAB Override Audit channel",
          status: "SKIPPED",
          statusClass: "state-skipped",
          detail: "Skipped — standard pass path, no override used."
        }
      ],
      outcome: {
        status: "PASS",
        statusClass: "state-pass",
        recommendation:
          "Automation recommends marking REL-204 as 'Ready for review'. No remediation needed.",
        enforcementBoundary:
          "Synchronous control distinction: This Automation rule only evaluates and stamps the readiness field asynchronously. When the release lead clicks 'Promote to Ready', a separate synchronous Workflow Validator (or Forge / ScriptRunner validator) verifies Readiness Assessment = Ready for review before allowing the transition."
      },
      auditLogs: [
        "[2026-11-18 14:12:03 CET] [INFO] Rule 'Release Readiness Gate' triggered by Issue Updated on REL-204 (actor: m.weber).",
        "[2026-11-18 14:12:03 CET] [INFO] Loop guard passed: actor != svc-release-automation; last check hash changed.",
        "[2026-11-18 14:12:04 CET] [PASS] Metadata check (3/3), linked blockers (0 open), CAB approval (Approved by E. Kovacs).",
        "[2026-11-18 14:12:04 CET] [ACTION] Set Readiness Assessment = 'Ready for review', Last Readiness Check = 2026-11-18T14:12:04+01:00."
      ]
    },

    missing_metadata: {
      id: "missing_metadata",
      label: "2. Blocked by missing metadata",
      shortHint: "Rollback plan and deployment window are empty",
      badgeText: "FAIL",
      badgeClass: "state-fail",
      issue: {
        key: "REL-205 (Fictional)",
        summary: "Identity Gateway v2.3.1 Patch Release",
        owner: "L. Rossi (Release Lead)",
        approver: "E. Kovacs (CAB Approver)",
        status: "In Readiness Review"
      },
      trigger: {
        status: "PASS",
        statusClass: "state-pass",
        detail:
          "Issue Updated event received on fictional issue REL-205 (Release). Actor is l.rossi. Scope filter matched project = REL and issuetype = Release."
      },
      conditions: [
        {
          name: "Required release metadata (Rollback Plan, Deployment Window, Risk Tier)",
          status: "FAIL",
          statusClass: "state-fail",
          detail: "Missing required fields: Rollback Plan is empty; Deployment Window is empty. Risk Tier = Medium."
        },
        {
          name: "Linked critical work & blockers (is blocked by / implements)",
          status: "PASS",
          statusClass: "state-pass",
          detail: "2 of 2 linked critical issues (ENG-922, QA-309) are in Done status."
        },
        {
          name: "CAB / Release approval state",
          status: "PASS",
          statusClass: "state-pass",
          detail: "Approval field = Approved by E. Kovacs at 2026-11-18 11:30 CET."
        },
        {
          name: "Exception override check",
          status: "FAIL",
          statusClass: "state-fail",
          detail: "No approved override record found (Override Approver and Override Reason are empty)."
        }
      ],
      branch: {
        status: "FAIL",
        statusClass: "state-fail",
        name: "Branch B: Readiness Failed (Remediation Required)",
        detail:
          "At least one mandatory readiness condition failed and no valid override is present. Rule routes to failure recording and owner notification."
      },
      actions: [
        {
          name: "Set custom field 'Readiness Assessment' = Not Ready",
          status: "PERFORMED",
          statusClass: "state-pass",
          detail: "Updated field and wrote failed reason list into 'Readiness Failure Summary'."
        },
        {
          name: "Post actionable failure comment & notify Release Lead",
          status: "PERFORMED",
          statusClass: "state-pass",
          detail: "Notified L. Rossi listing exact missing fields (Rollback Plan, Deployment Window)."
        },
        {
          name: "Stamp 'Ready for review' approval marker",
          status: "SKIPPED",
          statusClass: "state-skipped",
          detail: "Skipped — mandatory metadata gate failed."
        },
        {
          name: "Hard-block Jira workflow transition",
          status: "SKIPPED",
          statusClass: "state-skipped",
          detail: "Not performed by Automation — asynchronous rules cannot reliably prevent a transition."
        }
      ],
      outcome: {
        status: "FAIL",
        statusClass: "state-fail",
        recommendation:
          "Automation flags REL-205 as 'Not Ready' due to missing Rollback Plan and Deployment Window, and notifies the Release Lead.",
        enforcementBoundary:
          "Synchronous control distinction: Jira Automation did NOT block the workflow transition. To enforce a hard stop so REL-205 cannot move into 'Ready for Deployment' without Rollback Plan and Deployment Window, configure a native Jira Workflow Field-Required Validator (or Forge / ScriptRunner Workflow Validator) directly on that transition."
      },
      auditLogs: [
        "[2026-11-18 15:04:11 CET] [INFO] Rule 'Release Readiness Gate' triggered by Issue Updated on REL-205 (actor: l.rossi).",
        "[2026-11-18 15:04:11 CET] [FAIL] Metadata check failed: missing [Rollback Plan, Deployment Window].",
        "[2026-11-18 15:04:12 CET] [PASS] Linked blockers check (0 open); CAB approval present.",
        "[2026-11-18 15:04:12 CET] [ACTION] Set Readiness Assessment = 'Not Ready'; notified l.rossi with remediation checklist."
      ]
    },

    unresolved_work: {
      id: "unresolved_work",
      label: "3. Blocked by unresolved work",
      shortHint: "A linked critical security issue is still In Progress",
      badgeText: "FAIL",
      badgeClass: "state-fail",
      issue: {
        key: "REL-206 (Fictional)",
        summary: "Customer Portal SSO Refresh v3.2.0",
        owner: "M. Weber (Release Lead)",
        approver: "Pending",
        status: "In Readiness Review"
      },
      trigger: {
        status: "PASS",
        statusClass: "state-pass",
        detail:
          "Scheduled readiness review trigger (daily 08:30 CET) picked up fictional issue REL-206 via narrow JQL: project = REL AND issuetype = Release AND status = 'In Readiness Review'."
      },
      conditions: [
        {
          name: "Required release metadata (Rollback Plan, Deployment Window, Risk Tier)",
          status: "PASS",
          statusClass: "state-pass",
          detail: "All 3 metadata fields present (Risk Tier = High)."
        },
        {
          name: "Linked critical work & blockers (is blocked by / implements)",
          status: "FAIL",
          statusClass: "state-fail",
          detail: "Linked Critical issue SEC-418 ('Token rotation edge case') is still 'In Progress' (owner: D. Novak)."
        },
        {
          name: "CAB / Release approval state",
          status: "FAIL",
          statusClass: "state-fail",
          detail: "Approval field = Pending (not yet approved)."
        },
        {
          name: "Exception override check",
          status: "FAIL",
          statusClass: "state-fail",
          detail: "No override recorded. (Policy also disallows overriding open Critical security blockers without CISO sign-off.)"
        }
      ],
      branch: {
        status: "FAIL",
        statusClass: "state-fail",
        name: "Branch B: Readiness Failed (Open Blocker + Missing Approval)",
        detail:
          "Rule aggregates both failures into a single deduplicated summary rather than sending separate noisy alerts."
      },
      actions: [
        {
          name: "Set custom field 'Readiness Assessment' = Not Ready",
          status: "PERFORMED",
          statusClass: "state-pass",
          detail: "Recorded 'SEC-418 still In Progress; CAB approval pending' in Readiness Failure Summary."
        },
        {
          name: "Notify Release Lead & Blocker Owner (deduplicated)",
          status: "PERFORMED",
          statusClass: "state-pass",
          detail: "Sent one consolidated alert to M. Weber and D. Novak; stamped Last Alert Hash to prevent repeat pings on unchanged state."
        },
        {
          name: "Mark issue 'Ready for review'",
          status: "SKIPPED",
          statusClass: "state-skipped",
          detail: "Skipped — open critical blocker prevents readiness."
        },
        {
          name: "Hard-block Jira workflow transition",
          status: "SKIPPED",
          statusClass: "state-skipped",
          detail: "Not performed by Automation — requires a synchronous Workflow Validator checking linked issue statuses."
        }
      ],
      outcome: {
        status: "FAIL",
        statusClass: "state-fail",
        recommendation:
          "Automation marks REL-206 as 'Not Ready', surfaces SEC-418 as the blocking dependency, and suppresses duplicate alerts until the blocker status changes.",
        enforcementBoundary:
          "Synchronous control distinction: Because linked-issue lookups in Jira Automation run asynchronously, they cannot stop a user from clicking 'Promote to Ready' before the rule finishes. A synchronous Forge Workflow Validator or ScriptRunner Validator is required to reject the transition in real time when linked Critical issues are unresolved."
      },
      auditLogs: [
        "[2026-11-19 08:30:02 CET] [INFO] Scheduled Readiness Review picked up REL-206 (1 of 3 active releases).",
        "[2026-11-19 08:30:03 CET] [FAIL] Linked issue lookup found 1 unresolved Critical blocker: SEC-418 (status: In Progress).",
        "[2026-11-19 08:30:03 CET] [FAIL] CAB Approval state is 'Pending'.",
        "[2026-11-19 08:30:04 CET] [ACTION] Set Readiness Assessment = 'Not Ready'; updated alert dedupe key; notified m.weber & d.novak."
      ]
    },

    override_approved: {
      id: "override_approved",
      label: "4. Override approved",
      shortHint: "Check fails, but named approver records an override",
      badgeText: "WARNING",
      badgeClass: "state-warn",
      issue: {
        key: "REL-207 (Fictional)",
        summary: "Reporting Export Hotfix v4.8.1",
        owner: "L. Rossi (Release Lead)",
        approver: "E. Kovacs (VP Engineering · Override)",
        status: "In Readiness Review"
      },
      trigger: {
        status: "PASS",
        statusClass: "state-pass",
        detail:
          "Issue Updated event received on fictional issue REL-207 after Override Approver and Override Reason fields were populated by e.kovacs."
      },
      conditions: [
        {
          name: "Required release metadata (Rollback Plan, Deployment Window, Risk Tier)",
          status: "PASS",
          statusClass: "state-pass",
          detail: "All 3 metadata fields present (Risk Tier = Low)."
        },
        {
          name: "Linked critical work & blockers (is blocked by / implements)",
          status: "FAIL",
          statusClass: "state-fail",
          detail: "1 linked non-security issue (QA-315 'Regression doc update') is still 'In Review'."
        },
        {
          name: "CAB / Release approval state",
          status: "PASS",
          statusClass: "state-pass",
          detail: "Standard approval present."
        },
        {
          name: "Exception override check (Authorized Group + Reason >= 20 chars)",
          status: "WARN",
          statusClass: "state-warn",
          detail:
            "Override validated: E. Kovacs is in 'cab-override-approvers'; reason recorded ('Customer-impacting CSV export bug; QA-315 is documentation-only and tracked for post-release sign-off')."
        }
      ],
      branch: {
        status: "WARN",
        statusClass: "state-warn",
        name: "Branch C: Exception Path (Approved With Override)",
        detail:
          "Standard readiness check failed on QA-315, but an authorized override with a mandatory reason is present and no Critical security blocker is open."
      },
      actions: [
        {
          name: "Set custom field 'Readiness Assessment' = Approved with Exception",
          status: "PERFORMED",
          statusClass: "state-pass",
          detail: "Stamped override approver (E. Kovacs), timestamp, and failed check (QA-315) into audit fields."
        },
        {
          name: "Add label 'readiness-override' & notify Governance Audit channel",
          status: "PERFORMED",
          statusClass: "state-pass",
          detail: "Logged exception for weekly CAB review so overrides remain visible and measurable."
        },
        {
          name: "Set 'Readiness Assessment' = Not Ready",
          status: "SKIPPED",
          statusClass: "state-skipped",
          detail: "Skipped — authorized exception path took precedence."
        }
      ],
      outcome: {
        status: "WARNING",
        statusClass: "state-warn",
        recommendation:
          "Automation marks REL-207 as 'Approved with Exception', preserving full traceability of who approved the override, why, and which check was bypassed.",
        enforcementBoundary:
          "Synchronous control distinction: The companion Workflow Validator allows the transition if Readiness Assessment is either 'Ready for review' OR 'Approved with Exception' (with a non-empty Override Approver & Reason), keeping the hard gate aligned with the exception policy."
      },
      auditLogs: [
        "[2026-11-19 10:18:22 CET] [INFO] Rule 'Release Readiness Gate' triggered by Issue Updated on REL-207 (actor: e.kovacs).",
        "[2026-11-19 10:18:23 CET] [FAIL] Linked issue QA-315 is 'In Review' (non-security).",
        "[2026-11-19 10:18:23 CET] [WARN] Authorized override detected by E. Kovacs (group: cab-override-approvers).",
        "[2026-11-19 10:18:24 CET] [ACTION] Set Readiness Assessment = 'Approved with Exception'; added label 'readiness-override'; notified #cab-audit."
      ]
    }
  };

  let activeScenarioId = "ready";

  function renderScenario(scenarioId) {
    const sc = SCENARIOS[scenarioId] || SCENARIOS.ready;
    activeScenarioId = sc.id;

    document.querySelectorAll("[data-sim-scenario]").forEach((btn) => {
      const isSelected = btn.dataset.simScenario === sc.id;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });

    const container = document.getElementById("sim-output");
    if (!container) return;

    container.innerHTML = `
      <div class="sim-issue-strip" aria-label="Selected fictional sample issue">
        <div>
          <div class="meta-label">Sample Issue</div>
          <div class="meta-value mono">${sc.issue.key}</div>
        </div>
        <div>
          <div class="meta-label">Summary</div>
          <div class="meta-value">${sc.issue.summary}</div>
        </div>
        <div>
          <div class="meta-label">Release Lead</div>
          <div class="meta-value">${sc.issue.owner}</div>
        </div>
        <div>
          <div class="meta-label">Scenario Result</div>
          <div class="meta-value"><span class="state-badge ${sc.badgeClass}">${sc.badgeText}</span></div>
        </div>
      </div>

      <div class="sim-trace">
        <!-- 1. Trigger received -->
        <div class="sim-step">
          <div class="sim-step-head">
            <span class="sim-step-title">1. Trigger received</span>
            <span class="state-badge ${sc.trigger.statusClass}">${sc.trigger.status}</span>
          </div>
          <p style="margin:0;font-size:0.82rem;color:var(--ink-secondary);">${sc.trigger.detail}</p>
        </div>

        <!-- 2. Conditions evaluated -->
        <div class="sim-step">
          <div class="sim-step-head">
            <span class="sim-step-title">2. Conditions evaluated</span>
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);">${sc.conditions.length} checks</span>
          </div>
          <ul class="sim-check-list">
            ${sc.conditions
              .map(
                (c) => `
              <li class="sim-check-row">
                <div>
                  <strong style="color:var(--ink-primary);">${c.name}</strong>
                  <div style="font-size:0.76rem;color:var(--ink-muted);margin-top:0.15rem;">${c.detail}</div>
                </div>
                <span class="state-badge ${c.statusClass}">${c.status}</span>
              </li>`
              )
              .join("")}
          </ul>
        </div>

        <!-- 3. Branch or decision taken -->
        <div class="sim-step">
          <div class="sim-step-head">
            <span class="sim-step-title">3. Branch or decision taken — ${sc.branch.name}</span>
            <span class="state-badge ${sc.branch.statusClass}">${sc.branch.status}</span>
          </div>
          <p style="margin:0;font-size:0.82rem;color:var(--ink-secondary);">${sc.branch.detail}</p>
        </div>

        <!-- 4. Actions performed or skipped -->
        <div class="sim-step">
          <div class="sim-step-head">
            <span class="sim-step-title">4. Actions performed or skipped</span>
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);">Execution plan</span>
          </div>
          <ul class="sim-check-list">
            ${sc.actions
              .map(
                (a) => `
              <li class="sim-check-row">
                <div>
                  <strong style="color:var(--ink-primary);">${a.name}</strong>
                  <div style="font-size:0.76rem;color:var(--ink-muted);margin-top:0.15rem;">${a.detail}</div>
                </div>
                <span class="state-badge ${a.statusClass}">${a.status}</span>
              </li>`
              )
              .join("")}
          </ul>
        </div>

        <!-- 5. Final recommendation or outcome -->
        <div class="sim-step">
          <div class="sim-step-head">
            <span class="sim-step-title">5. Final recommendation or outcome</span>
            <span class="state-badge ${sc.outcome.statusClass}">${sc.outcome.status}</span>
          </div>
          <p style="margin:0;font-size:0.84rem;color:var(--ink-primary);font-weight:500;">${sc.outcome.recommendation}</p>
          <div class="boundary-callout" style="margin-top:0.75rem;">
            <p class="boundary-callout-title">Automation Advisory vs. Synchronous Workflow Validator</p>
            <p>${sc.outcome.enforcementBoundary}</p>
          </div>
        </div>

        <!-- 6. Example audit log entries -->
        <div class="sim-step">
          <div class="sim-step-head">
            <span class="sim-step-title">6. Example audit log entries (synthetic)</span>
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);">Local simulation trace</span>
          </div>
          <ul class="audit-log-list">
            ${sc.auditLogs.map((line) => `<li class="audit-log-entry">${line}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  function initSimulator() {
    const buttons = document.querySelectorAll("[data-sim-scenario]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        renderScenario(btn.dataset.simScenario);
      });
    });
    renderScenario(activeScenarioId);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.SharedUI) {
      window.SharedUI.initSharedUI();
    }
    initSimulator();
  });
})();
