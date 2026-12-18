# Bug Reports — SauceDemo

**Version:** 1.0 | **Activity:** Day 04 — Task 04 | **Cycle:** C01 | **Run date:** 16 December 2026

## 1. Defect Summary

Based on [Test Execution Results v1.2](test-execution-results.md) and [Evidence Management v1.0](evidence-management.md).

| Metric | Result |
|---|---:|
| Test cases passed | 40/40 |
| Failed test cases | 0 |
| Blocked test cases | 0 |
| Confirmed functional defects | 0 |
| Confirmed defect reports created | 0 |

**No functional defects were observed in the reported run.** The confirmed defect register is empty; no bug IDs have been assigned. This is not a claim that the application is defect-free or ready for release.

## 2. Execution Observations — Not Confirmed Defects

| Observation | Classification | Impact / status | Follow-up |
|---|---|---|---|
| Initial login and checkout setup automation timeouts | Execution observation | Cleared on retry; no confirmed functional failure | Preserve RUN-NOTES; if recurrent, investigate and capture timing, error and application state |
| ChatGPT in-app browser on macOS 13.7.8; one tab reused instead of planned independent desktop Chrome contexts | Environment deviation | Reduced isolation and environment representativeness; documented | Rerun in planned environment if required for acceptance |
| Screenshots, browser version, build and formal readiness sign-off not supplied | Evidence / readiness gap | Textual observations available; independent visual verification pending | Record missing metadata and collect authentic evidence on a later run |

Do not assign defect severity, priority or a BUG ID to an execution observation without a confirmed product mismatch. A timeout alone does not establish its root cause. The conditional N/A for TC-SESSION-003/R02 is also not a defect.

## 3. Bug Report Template

Use the following blank template only when an issue is supported by evidence of a difference from an agreed expected result. Record intermittent mismatches honestly; if evidence or the expected behavior is insufficient, keep the item as a candidate pending investigation.

| Field | Value |
|---|---|
| Defect ID / Title | [Assign a unique BUG-NNN on confirmation] — [concise symptom and context] |
| Module / Requirement / Scenario / Risk IDs | [Relevant baseline mappings, if applicable] |
| Test Case ID / Execution ID / Test Data ID | [Original IDs, including cycle, record and attempt] |
| Environment | [URL, build/version, browser/OS, viewport, actual execution timestamp/time zone] |
| Preconditions | [Account, cart/session state and setup] |
| Steps to reproduce | [Numbered, repeatable steps with exact test data] |
| Expected Result | [Agreed requirement or source test-case assertion] |
| Actual Result | [Observed behavior and exact error; no speculation] |
| Reproducibility | [Observed attempts / total attempts; intermittent or consistent] |
| Severity / Priority | [Proposed levels; record triage decision separately] |
| Business Impact / Workaround | [Affected workflow, users/data, alternatives if available] |
| Evidence | [Verified screenshot/log/run-note reference or existing repository path] |
| Reported By / Date | [Actual tester and timestamp] |
| Status / Owner | New / [Assign during triage] |
| Retest / Resolution | [Pending until an actual fix and retest are recorded] |

The template is not a defect report. Do not fill placeholders with simulated results.

## 4. Severity and Priority Guidelines

Severity measures **impact**; priority measures **urgency**. Assign both based on observed behavior, affected scope, business risk and available workarounds.

| Severity | Definition |
|---|---|
| S1 — Critical | Core system unavailable, severe data loss or confirmed critical security impact |
| S2 — Major | Essential workflow fails, incorrect critical business result, no acceptable workaround |
| S3 — Moderate | Partial functionality affected; limited impact or a workaround exists |
| S4 — Minor | Cosmetic or low-impact usability issue |

| Defect Priority | Definition |
|---|---|
| P0 — Immediate | Requires immediate action; unacceptable release risk |
| P1 — High | Resolve before release where required by business risk and exit criteria |
| P2 — Medium | Plan resolution in an upcoming development cycle |
| P3 — Low | Low-urgency improvement or backlog candidate |

Defect priority is independent of test case priority. These levels are proposed portfolio conventions, not ratings for the C01 observations. Final priority is determined through triage.

## 5. Reporting Rules

1. Reproduce where feasible; verify the source requirement, preconditions and actual result. Distinguish product behavior from tool, environment and test data issues.
2. Check for duplicate reports and document affected scope, impact and workaround. Escalate unresolved specification questions without inventing expected behavior.
3. Link only verified evidence; preserve the original execution and record the exact attempt. Follow the evidence-management naming conventions.
4. On confirmation, assign a BUG ID, update the execution result and defect log, and propose severity/priority. Do not declare Fixed or Closed until the actual resolution and retest are verified.

**Task 04 assessment:** Defect reporting framework complete. No confirmed functional defects were observed or created. Environment and evidence limitations remain relevant to later release assessment.
