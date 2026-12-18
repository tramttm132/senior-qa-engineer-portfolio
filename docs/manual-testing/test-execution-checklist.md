# Test Execution Checklist — SauceDemo

## 1. Document Information

| Field | Value |
|---|---|
| Document ID | TEC-SAUCE-001 |
| Project | Senior QA Engineer Portfolio |
| Application | SauceDemo |
| Author | Tram Tran |
| Version | 1.0 |
| Activity | Day 04 — Task 01 |
| Execution cycle | Cycle 01 |
| Readiness status | Pending verification |
| Execution owner | QA Engineer |

## 2. Purpose and References

Establish a repeatable readiness gate for risk-based manual functional execution. This checklist records preparation, not completed testing or release approval.

- [Requirements](../requirements.md)
- [Test Strategy](test-strategy.md)
- [Test Plan](test-plan.md)
- [Risk Assessment](../senior-qa/risk-assessment.md)
- [Test Scenarios](test-scenarios.md), v1.1
- [Test Design Techniques](test-design-techniques.md), v1.1
- [Manual Test Cases](test-cases.md), v1.1

The Day 03 revised design documents are the available preparation baseline. The original Day 02 Test Plan and Risk Assessment were not independently available during checklist authoring; reconcile their entry criteria, risk ratings and scope before approving execution. Where this checklist differs, the reviewed source baseline takes precedence.

## 3. Execution Scope

| Module | Test case range | Count |
|---|---|---:|
| Authentication | TC-AUTH-001–008 | 8 |
| Inventory | TC-INV-001–008 | 8 |
| Shopping Cart | TC-CART-001–008 | 8 |
| Checkout Information | TC-CHK-001–006 | 6 |
| Order Overview | TC-ORD-001–004 | 4 |
| Order Confirmation | TC-CONF-001–002 | 2 |
| Session Management | TC-SESSION-001–004 | 4 |
| **Total** | | **40** |

Baseline: 52 functional requirements, 37 functional scenarios, 40 manual test cases and 14 planned automation IDs. These are design counts, not verified execution coverage. Shared and partial automation mappings do not imply implementation. Supplementary exploratory and non-functional checks are tracked separately. Direct API/database testing, real payment and shipping, and formal performance/accessibility certification are excluded.

## 4. Pre-execution Review

All checkboxes remain open until verified. Record evidence or a review reference for each gate.

- [ ] REV-01 — Confirm repository revision and review the Day 02 Test Plan and Risk Assessment.
- [ ] REV-02 — Confirm all 52 requirement IDs and 37 scenario IDs map to relevant assertions in the 40 unique test cases; document gaps.
- [ ] REV-03 — Reconcile priorities, risk IDs and 14 planned automation IDs; preserve Full, Partial, Proposed Extension and Not Planned labels.
- [ ] REV-04 — Verify Day 03 review findings are resolved or explicitly accepted with rationale; do not infer closure from version 1.1 alone.
- [ ] REV-05 — Confirm E2E-001 calculation and cart-reset assertions wherever mapped in the baseline.
- [ ] REV-06 — Confirm sorting tests establish a different initial order where possible and verify the entire resulting sequence, not only the selected option.
- [ ] REV-07 — Confirm cart assertions verify item identity, quantity, count and price against an independent selection ledger.
- [ ] REV-08 — Confirm calculation variations cover single item, multiple items and actual removal before checkout; use exact decimal arithmetic or integer cents.
- [ ] REV-09 — Confirm empty-cart inspection, reachable count boundaries and all required negative-input variations.
- [ ] REV-10 — Verify session tests preserve context and browser history where required; verify protected URL dataset.
- [ ] REV-11 — Separate unresolved business rules from confirmed expected results; record exploratory observations independently.
- [ ] REV-12 — Prepare execution log, defect log, evidence folders and traceability updates; verify writable paths.

## 5. Test Environment

| Attribute | Planned configuration | Actual / evidence |
|---|---|---|
| URL | https://www.saucedemo.com/ | Pending |
| Environment | Public demo | Pending |
| Build/version | Record if exposed; otherwise Unknown | Pending |
| Browser | Google Chrome desktop | Version pending |
| Operating system | Tester workstation | Version pending |
| Viewport / zoom | Desktop, 100% zoom | Pending |
| Network | Stable internet connection | Pending |
| Browser profile | Isolated test profile or fresh private session | Pending |
| Extensions / autofill | Disable interfering extensions and autofill | Pending |
| Execution date/time zone | Record actual timestamp and offset | Pending |
| Repository baseline | Reviewed commit SHA | Pending |
| Tester | QA Engineer | Pending |

- [ ] ENV-01 — Application loads over HTTPS without blocking errors.
- [ ] ENV-02 — Browser, OS, viewport and timestamp recorded.
- [ ] ENV-03 — Public demo credentials available and verified through smoke checks.
- [ ] ENV-04 — Independent browser sessions and evidence capture are available.
- [ ] ENV-05 — Inventory count, product names, prices and actual protected routes captured.

If the public demo changes during execution, record the time and observed change, pause affected cases and reassess the baseline. Do not silently modify expected results to match actual behavior.

## 6. Test Data Readiness

Preserve the existing Day 03 data identifiers. Empty means a genuinely empty input, not whitespace or the literal word 'empty'.

| Data ID | Values / dataset | Readiness |
|---|---|---|
| TD-AUTH-001 | standard_user / secret_sauce | Pending |
| TD-AUTH-002 | locked_out_user / secret_sauce | Pending |
| TD-AUTH-003 | invalid_user / secret_sauce | Pending |
| TD-AUTH-004 | standard_user / wrong_password | Pending |
| TD-AUTH-005 | Empty username / secret_sauce | Pending |
| TD-AUTH-006 | standard_user / empty password | Pending |
| TD-AUTH-007 | Both empty | Pending |
| TD-CHK-001 | Test / User / 700000 | Pending |
| TD-CHK-002 | Empty / User / 700000 | Pending |
| TD-CHK-003 | Test / empty / 700000 | Pending |
| TD-CHK-004 | Test / User / empty | Pending |
| TD-CHK-005 | All empty | Pending |
| TD-PROD-001 | Sauce Labs Backpack | Pending |
| TD-PROD-002 | Sauce Labs Bike Light | Pending |
| TD-PROD-003 | Sauce Labs Bolt T-Shirt | Pending |
| TD-INV-001 | All available products, captured at execution | Pending |
| TD-SORT-001 | Name (A to Z) | Pending |
| TD-SORT-002 | Name (Z to A) | Pending |
| TD-SORT-003 | Price (low to high) | Pending |
| TD-SORT-004 | Price (high to low) | Pending |
| TD-URL-001 | Protected-page dataset below | Pending |
| TD-CART-001 | Empty cart | Pending |
| TD-CART-002 | All distinct available products | Pending |

Protected-page dataset to verify: `/inventory.html`, `/inventory-item.html?id=4`, `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`, `/checkout-complete.html`. Replace the example detail URL with the observed route if different and record the change.

- [ ] DATA-01 — Verify all 23 data IDs against test-cases.md.
- [ ] DATA-02 — Capture inventory count N and listing prices; verify selected products exist.
- [ ] DATA-03 — Prepare an independent selection ledger with product, unit price and expected quantity.
- [ ] DATA-04 — Verify valid and negative data variations are available; use fictional checkout details only.
- [ ] DATA-05 — Reserve problem_user, error_user, visual_user and performance_glitch_user for separately labeled exploratory sessions, not baseline execution.

Expected subtotal = sum of captured listing unit prices multiplied by expected quantities. Expected total = independently calculated subtotal + displayed tax. Verify tax display and precision without assuming an official tax rate. Do not hardcode inventory size or prices. Unconfirmed postal formats, input lengths, empty-cart checkout and persistence rules remain exploratory.

## 7. Entry Criteria

| Gate | Mandatory criterion | Verification | Status |
|---|---|---|---|
| EC-01 | Reviewed requirements, strategy, plan and risk baseline | Commit/review reference | Pending |
| EC-02 | Test cases and required variations executable; critical review findings resolved | REV checklist | Pending |
| EC-03 | Environment accessible and stable | ENV checklist | Pending |
| EC-04 | Required test data available | DATA checklist | Pending |
| EC-05 | Critical smoke checks pass | Smoke log | Pending |
| EC-06 | Independent reset verified | Reset trial | Pending |
| EC-07 | Execution and defect tracking ready | Templates and evidence paths | Pending |

These are proposed operational gates pending reconciliation with the Day 02 Test Plan. A mandatory gate cannot be silently waived. Document any approved scope restriction and its risk impact before proceeding.

## 8. Smoke Checklist

Run in a disposable session using TD-AUTH-001 and TD-CHK-001. These SMK IDs are preparation checks, not additional baseline test cases. Record actual results and evidence; all are initially Not Run.

| ID | Action | Expected result | Status | Evidence / actual |
|---|---|---|---|---|
| SMK-01 | Open application | Login page accessible | Not Run | Pending |
| SMK-02 | Login with standard_user | Inventory opens | Not Run | Pending |
| SMK-03 | Inspect inventory and open product details | Product information and navigation available | Not Run | Pending |
| SMK-04 | Return to inventory, add one item, open cart | Correct item and count shown | Not Run | Pending |
| SMK-05 | Start checkout and enter valid fictional details | Overview opens | Not Run | Pending |
| SMK-06 | Compare selected item and arithmetic | Item identity, subtotal and total consistent | Not Run | Pending |
| SMK-07 | Finish demo order | Confirmation appears | Not Run | Pending |
| SMK-08 | Return to inventory and inspect cart | No completed-order items remain | Not Run | Pending |
| SMK-09 | Logout and attempt protected navigation | Protected functionality denied | Not Run | Pending |
| SMK-10 | Close context, start fresh and log in | Independent clean state available | Not Run | Pending |

If a smoke check fails, capture evidence before reset, distinguish product mismatch from environment/setup failure, and mark dependent smoke checks Blocked. Pause full execution until the gate is reassessed. Unaffected diagnostic testing may proceed only with documented restricted scope. Smoke success does not automatically mark detailed cases Pass.

## 9. Risk-based Execution Priority

| Priority | Count | Execution order |
|---|---:|---|
| P0 — Critical | 16 | First, after smoke |
| P1 — High | 17 | Second |
| P2 — Medium | 7 | Third |
| P3 — Low | 0 | No baseline cases |
| Total | 40 | |

Use the priority field in test-cases.md as the authoritative per-case queue. Within P0, establish authentication and inventory prerequisites, then prioritize critical cart integrity (PR-007), order information (PR-012), calculations (PR-013) and completion (PR-014). Include protected access and session termination checks (PR-002, PR-017) without deferring them behind lower priorities. Reconcile these references with the Day 02 risk register. Run P1 negative validation and other high-priority cases next, then P2 navigation and sorting as mapped. Do not reuse state merely because cases are adjacent in the queue.

- [ ] PRI-01 — Verify 16/17/7 distribution against the current test case revision.
- [ ] PRI-02 — Confirm all 40 unique IDs appear once in the execution queue.
- [ ] PRI-03 — Record required variations under their original case IDs.
- [ ] PRI-04 — Document any priority override, dependency or blocked scope.

## 10. Reset and Isolation Strategy

### Before each case or independent variation

1. Close all windows belonging to the previous private session; opening another private tab alone is not isolation.
2. Open a fresh private session or clean dedicated browser profile. If necessary, clear only SauceDemo site data in the dedicated profile.
3. Open the application and verify the unauthenticated state.
4. For authenticated cases, log in with TD-AUTH-001 and inspect the cart for the required initial state. Use the application's Reset App State action if available, then verify the actual state; do not assume the action clears everything.
5. Establish only the preconditions specified by the test case. Capture the independent expected selection ledger where applicable.

### During execution

Preserve the same context for logout, browser Back, refresh, cancellation and other state-transition assertions. Do not reset until all continuity assertions and evidence are captured. For sorting, deliberately establish an alternative initial order when possible. For guest access, remain unauthenticated.

### After each case or variation

1. Record actual results, status, variation ID and evidence before cleanup.
2. Capture failures before retrying or changing state.
3. Close the test context and start a fresh one for the next independent case.
4. If isolation cannot be verified, block affected cases and record the cause.

- [ ] RST-01 — Verify clean unauthenticated start.
- [ ] RST-02 — Verify clean authenticated cart state.
- [ ] RST-03 — Verify reset after a completed demo order.
- [ ] RST-04 — Verify continuity cases can retain session and history without interference.

## 11. Execution Recording and Evidence Preparation

Prepare `test-execution-results.md`, `bug-reports.md`, `defect-log.md` and `test-execution-summary.md` in the subsequent Day 04 tasks. Prepare the RTM update without inventing mappings.

Record execution ID, cycle, case ID, variation, data ID, environment, expected and actual results, status, timestamp, tester, defect ID and evidence path. Preserve original results when retesting.

| Status | Rule |
|---|---|
| Pass | All applicable assertions and required variations pass |
| Fail | At least one confirmed expected/actual mismatch |
| Blocked | Dependency prevents completion and no confirmed failure already determines the case outcome |
| Not Run | Execution has not started |
| Not Applicable | Documented and reviewed justification; report separately |

For mixed variation outcomes, retain each result. A confirmed failure takes precedence over a blocked variation; otherwise an incomplete required variation prevents Pass. Do not count smoke checks or variations as extra baseline cases.

Suggested repository evidence paths:

- `evidence/manual-testing/test-execution/TC-AUTH-001_C01_PASS_01.png`
- `evidence/manual-testing/test-execution/SMK-01_C01_01.png`
- `evidence/manual-testing/defects/BUG-001_C01_01.png`

These are naming examples only. Capture P0 passes, failures, blockers where possible and retests; evidence for other passes is recommended. Use variation identifiers where needed. Link only files that actually exist. Avoid personal data in screenshots. Intended demo-account behavior and unresolved rules are observations until triaged against a confirmed expectation.

## 12. Execution Readiness Assessment

| Readiness area | Current status | Outstanding action |
|---|---|---|
| Design baseline | Available for review | Verify mappings and review closure |
| Day 02 alignment | Pending | Review original plan and risk register |
| Environment | Pending | Record actual configuration |
| Test data | Defined, not verified | Validate live data |
| Smoke testing | Not Run | Execute SMK-01–10 |
| Reset strategy | Defined, not verified | Perform reset trial |
| Execution tracking | Pending | Prepare logs and evidence paths |

**Current decision: PENDING VERIFICATION — full execution not yet authorized.**

| Decision | Rule |
|---|---|
| Ready | All mandatory entry criteria verified; no unresolved execution blockers |
| Conditionally Ready | Explicitly approved restricted scope; affected cases, risks and mitigation recorded; mandatory gates for permitted scope satisfied |
| Not Ready | Confirmed unmet mandatory gate or unacceptable blocker |
| Pending Verification | Insufficient evidence to decide |

### Readiness decision record

| Field | Value |
|---|---|
| Final decision | Pending Verification |
| Assessed by | TBD |
| Assessment timestamp | TBD |
| Baseline commit | TBD |
| Open blockers / restrictions | TBD after verification |
| Evidence references | TBD |
| Next action | Complete entry criteria and smoke checks before Task 02 |

## 13. Task 01 Completion Checklist

- [ ] Source documents reconciled and execution-impacting review findings addressed.
- [ ] Environment and test data verified.
- [ ] Smoke checks completed and results recorded.
- [ ] Reset strategy verified.
- [ ] Execution queue and evidence tracking prepared.
- [ ] Readiness decision recorded with rationale and evidence.

## 14. Revision History

| Version | Description |
|---|---|
| 1.0 | Initial execution preparation checklist based on revised Day 03 design baseline |

---

*Independent QA portfolio artifact. No live application execution, defect confirmation or release approval is claimed by this document.*
