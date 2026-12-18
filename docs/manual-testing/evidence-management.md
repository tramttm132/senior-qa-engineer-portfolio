# Test Evidence Management — SauceDemo

**Version:** 1.0 | **Activity:** Day 04 — Task 03 | **Cycle:** C01 | **Run date:** 16 December 2026

**Purpose:** Preserve traceable, authentic evidence for the 40 manual test cases and identify gaps before quality assessment.

## 1. Evidence Status

Based on [Test Execution Results v1.2](test-execution-results.md) and the supplied source report `test-execution-results-2026-12-16.md` (retained as the original run notes):

| Metric | Status |
|---|---|
| Reported case results | 40/40 Pass; 0 Fail or Blocked |
| Execution records | 73 accounted for: 72 Pass, 1 conditional N/A |
| Textual observations | Available for all 40 cases |
| Screenshot / video files | None supplied or verified |
| Defects observed | 0 in this run |

The run used the ChatGPT in-app browser on macOS 13.7.8 and reused one tab instead of independent Chrome desktop contexts. Browser version, app build, screenshots and formal readiness sign-off were not supplied. Textual run notes support the reported verdicts; they are not independent visual evidence or release approval.

## 2. Existing Evidence Register

Each row identifies a section of the **same original text report**, not a separate attachment. The execution results document summarizes this source; preserve both without altering the original.

| Evidence reference | Report section | Related cases / record scope | Status |
|---|---|---|---|
| RUN-NOTES | Case results; Environment and deviations | All 40 cases, including recorded setup retry | Available (text) |
| RUN-NOTES-INV | Variation evidence — Inventory | TC-INV-002, TC-INV-003; six product cards and three detail comparisons | Available (text/table) |
| RUN-NOTES-URL | Variation evidence — Protected routes | TC-AUTH-008/R01–R06; TC-SESSION-002/R02–R07 | Available (text/table) |
| RUN-NOTES-TOTAL | Variation evidence — Order totals | TC-ORD-002/R01–R03: $32.39, $43.18, $32.39 | Available (text/table) |

TC-SESSION-003/R02 is conditional N/A because no protected page was restored; the report does not provide a separate refresh/action result. Do not fabricate a capture for this conditional N/A.

## 3. Repository Structure and Naming

Proposed repository layout (not confirmation that these folders or files exist):

```text
docs/manual-testing/
  evidence-management.md
  test-execution-results.md
evidence/manual-testing/
  test-execution/
    test-execution-results-2026-12-16.md
  defects/
```

Copy the original run report unchanged into the proposed evidence directory when committing the portfolio. For future captures, use the existing execution naming convention:

- Test execution: `<TC-ID>_C01_Rnn_A01_<STATUS>_01.png`
- Defect evidence: `<BUG-ID>_C01_Rnn_01.png`
- Retest: increment attempt (A02, A03, ...) within the same execution cycle; a new cycle uses C02, C03, etc.

These are naming patterns only. Link a repository-relative path in the Evidence column only after the corresponding file exists and has been checked. Do not link a proposed filename as if already captured.

## 4. Capture Requirements

| Outcome | Evidence requirement |
|---|---|
| P0 Pass | Required: capture relevant observable result(s) |
| P1/P2 Pass | Recommended, prioritizing validation and calculation assertions |
| Fail / Blocked | Required where possible: record mismatch or blocker and supporting screenshot/log |
| Retest | Required: capture actual outcome and link original attempt/defect |
| N/A / Not Run | Document reason or status; no fabricated capture |

### Priority capture list — future run

| Case IDs | Capture target |
|---|---|
| TC-AUTH-001, TC-AUTH-008 | Successful inventory redirect; denied access for each protected route |
| TC-INV-001 | Product list and visible selectable items |
| TC-CART-001, TC-CART-003, TC-CART-006, TC-CART-008 | Cart badge, count boundaries, item attributes and checkout entry |
| TC-CHK-001, TC-CHK-005 | Required inputs and successful transition to overview |
| TC-ORD-001, TC-ORD-002, TC-ORD-004 | Selected order items, independent subtotal/total calculations for A/B/C, successful completion |
| TC-CONF-001 | Confirmation message and Back Home control |
| TC-SESSION-001, TC-SESSION-002, TC-SESSION-003 | Logout, denied routes, Back navigation and any applicable restored-page check |

All 16 P0 case IDs are listed. Visual evidence is currently pending, not captured. If required, rerun in the planned environment and record new captures under the actual new cycle/attempt; do not backdate them to C01 or silently replace earlier observations.

## 5. Evidence Checklist and Traceability

- [ ] Capture only the real application state at the assertion or failure, including relevant page, visible message, value or control.
- [ ] For state changes or repeated actions, capture before/after as needed; record steps, observed values and variation/record IDs. A screenshot alone may not establish session or calculation correctness.
- [ ] Record cycle, attempt, actual capture timestamp/time zone, browser/OS/build if known, and tester; use fictional data and redact sensitive information before sharing.
- [ ] Save an unaltered source artifact; do not fabricate, stage, backdate or relabel captures. Keep prior-attempt evidence.
- [ ] Confirm every linked file opens, matches the case/record and expected assertion, and has a unique path.
- [ ] Update Evidence / Defect ID in the execution results and link confirmed defects to their actual bug report; reconcile coverage before final QA assessment.

Traceability: `Test Case ID → Execution ID (C01-<TC-ID>-Rnn-A01) → Evidence reference / path → Defect ID (if applicable)`. Use Appendix B of the execution results for Requirement, Scenario, Risk, Test Data and Automation mappings.

**Task 03 assessment:** Documentation and textual evidence inventory complete. Visual evidence collection and verification remain pending. No additional screenshot, defect or execution result was created.
