# Defect Log and Triage — SauceDemo

**Version:** 1.0 | **Activity:** Day 04 — Task 05 | **Cycle:** C01 | **Run date:** 16 December 2026

**References:** [Test Execution Results v1.2](test-execution-results.md) · [Evidence Management v1.0](evidence-management.md) · [Bug Reports v1.0](bug-reports.md)

## 1. Defect Summary

| Metric | Result |
|---|---:|
| Manual test cases reported Pass | 40/40 |
| Failed / Blocked cases | 0 / 0 |
| Confirmed functional defects | 0 |
| Unresolved confirmed defects | 0 |
| Closed / Reopened defects | 0 / 0 |
| Formal defect retests | 0 |
| Execution observations tracked separately | 3 |

All 73 execution records are accounted for (72 Pass, 1 conditional N/A). No functional defect was observed in the reported run. Zero observed defects does not establish a defect-free application or release approval.

## 2. Defect Register

**Current register: empty.** No BUG IDs, severity ratings, defect priorities, owners or resolution dates have been assigned.

| Defect ID | Title / Module | Case / Execution ID | Severity | Priority | Status | Owner | Report / Evidence | Last Updated |
|---|---|---|---|---|---|---|---|---|

The header is an empty register template, not an issue. Add a row only when a product mismatch is confirmed and a corresponding report is created using the bug report template. Link the exact execution attempt and verified evidence.

## 3. Defect Lifecycle

The following is the proposed workflow for future confirmed defects; no lifecycle transitions occurred for C01.

```text
New → Triaged → Assigned → In Progress → Ready for Retest → Retest
                                                          ├─ Pass → Fixed / Closed
                                                          └─ Fail → Reopened → In Progress
```

| State | Entry / exit rule |
|---|---|
| New / Triaged | Confirm a product mismatch; assign BUG ID, severity, priority and disposition |
| Assigned / In Progress | Assign actual owner and investigate or implement a resolution |
| Ready for Retest / Retest | A fix is reported; QA verifies the original steps and relevant regression scope |
| Fixed / Closed | Actual resolution and successful retest verified; retain evidence and record closure |
| Reopened | Mismatch persists or recurs; retain original BUG ID and record new attempt |
| Deferred | Confirmed unresolved defect; record rationale, mitigation, review date and residual risk |
| Duplicate / Rejected | Record disposition and rationale; link canonical report for duplicates; do not inflate unique confirmed-defect counts |

No development activity, acceptance, fix or closure is assumed for this independent portfolio.

## 4. Triage Guidelines

1. Validate expected versus actual behavior against the requirement and test case. Reproduce where feasible; capture intermittent behavior and actual attempts.
2. Identify whether the issue is a confirmed product defect, an execution observation, an environment/evidence gap, or an unresolved requirement question. Keep unconfirmed items outside the confirmed defect count.
3. Check duplicates and map the affected requirements, scenario, risk and execution ID using the traceability appendix in the execution results.
4. Assign severity (S1 Critical, S2 Major, S3 Moderate, S4 Minor) by impact; assign priority (P0 Immediate, P1 High, P2 Medium, P3 Low) by urgency, per Bug Reports v1.0. Test case priority does not determine defect priority.
5. Record triage rationale, owner, next action and target review date when actually agreed. Assess regression scope, affected exit criteria and any residual risk.
6. Preserve original attempts, link authentic evidence, and append retest outcomes. Recalculate unique defect and test metrics without counting duplicate issues, observations or retries as additional defects.

## 5. Execution Observation Tracking

OBS references below are local tracking labels assigned to existing documented observations, not defect IDs. No defect severity or priority applies.

| Observation ID | Category / Observation | Current Status | Impact | Next Action (proposed) | Evidence Reference |
|---|---|---|---|---|---|
| OBS-01 | Execution observation — initial login/checkout setup automation timeouts | Cleared on retry; root cause unconfirmed | Transient setup interruption; no confirmed product mismatch | Preserve run notes; investigate and capture timing, error and app state if recurrent | RUN-NOTES |
| OBS-02 | Environment deviation — ChatGPT in-app browser on macOS 13.7.8; one tab reused rather than independent desktop Chrome contexts | Documented; follow-up pending | Reduced isolation and representativeness; no confirmed product mismatch | QA: assess need for rerun in planned Chrome environment, with actual isolated contexts | RUN-NOTES |
| OBS-03 | Evidence/readiness gap — screenshots, browser version, app build, viewport and formal readiness sign-off not supplied | Open gap | Text observations available; visual verification and formal readiness remain unconfirmed | QA: capture authentic evidence and actual metadata on a later run; reconcile readiness checklist before acceptance | RUN-NOTES; Evidence Management §1, §4–5 |

The conditional N/A for TC-SESSION-003/R02 is not a defect or an extra observation: no protected page was restored; no separate refresh/action result was reported. Its case remains Pass as recorded.

**Task 05 assessment:** Defect log and triage workflow complete. Confirmed register remains empty; two documented follow-up areas (environment and evidence/readiness) remain pending. The setup timeout cleared on retry without a formal defect retest. Release assessment remains separate.
