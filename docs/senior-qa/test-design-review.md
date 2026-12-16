# Test Design Review — SauceDemo

## 1. Document information

| Field | Value |
|---|---|
| Document ID | TDR-SAUCE-001 |
| Version | 1.0 |
| Project | Senior QA Engineer Portfolio |
| Author / QA owner | Tram Tran |
| Activity | Day 03 — Task 05 |
| Review date | 2026-12-16 |
| Review type | Static, risk-based cross-document review |
| Baseline | Revised test design v1.1 |
| Decision | Accepted for design baseline commit, with documented follow-up |

## 2. Purpose and scope

Assess completeness, consistency, testability and risk coverage of the test design before manual execution and Playwright implementation. This is an independent portfolio review, not stakeholder approval or a production release decision.

### Reviewed artifacts

| Artifact | Version | Role |
|---|---|---|
| [Requirements](../requirements.md) | 1.0 | Requirement baseline |
| [Test Strategy](../manual-testing/test-strategy.md) | 1.0 | Methodology and automation scope |
| [Test Plan](../manual-testing/test-plan.md) | 1.0 | Test targets and original data catalog |
| [Risk Assessment](risk-assessment.md) | 1.0 | Product and testing risks |
| [Test Scenarios](../manual-testing/test-scenarios.md) | 1.1 | Scenario and supplementary coverage |
| [Test Design Techniques](../manual-testing/test-design-techniques.md) | 1.1 | Conditions and derived case mapping |
| [Manual Test Cases](../manual-testing/test-cases.md) | 1.1 | Detailed execution instructions |

The original findings and v1.0 counts are taken from the preceding Day 03 review record. The three local v1.1 Markdown artifacts were inspected again for this report. Earlier planning documents are referenced from the previously reviewed baseline; their current repository versions were not fetched again. No application execution or Git commit was performed.

## 3. Review methodology

1. Compare functional requirement, scenario and automation identifier sets across the three revised artifacts.
2. Extract the 40 derived mapping rows and detailed case sections; compare scenario, requirement, risk, priority, technique and automation ID metadata for each case.
3. Check case uniqueness, initial execution status, data references and existence of referenced design condition IDs.
4. Inspect revised design conventions and representative high-risk test steps against the original findings.
5. Separate structural mapping coverage from behavioral assertion coverage, actual execution and residual risk.

Finding priority refers to document remediation urgency, not application defect severity. Addressed means the requested document change or explicit disposition is recorded; it does not mean runtime verification or independent stakeholder sign-off.

## 4. Coverage audit

| Module | Functional requirements | Functional scenarios | Manual cases |
|---|---:|---:|---:|
| Authentication | 8 | 6 | 8 |
| Product Inventory | 9 | 6 | 8 |
| Shopping Cart | 10 | 8 | 8 |
| Checkout Information | 7 | 6 | 6 |
| Order Overview | 9 | 5 | 4 |
| Order Confirmation | 4 | 3 | 2 |
| Session Management | 5 | 3 | 4 |
| **Total** | **52** | **37** | **40** |

| Metric | Result | Interpretation |
|---|---|---|
| Functional requirement ID mapping | 52/52 (100%) | Design traceability only |
| Functional scenario ID mapping | 37/37 (100%) | All scenario IDs represented in case metadata |
| Planned case IDs | 40/40 | Unique detailed case sections |
| Planned automation IDs | 14/14 | Not implemented coverage |
| Product risks in scenarios | 22/22 | Includes supplementary scenarios |
| Product risks in functional cases | 18/22 (81.8%) | Direct ID presence, including related risks |
| Critical product risks | 4/4 | Mapped, mitigation effectiveness pending |
| Test data catalog | 23 IDs | No undefined TD references detected |
| Execution | 0/40 | All Not Run; pass rate not applicable |

Priority distribution: P0 = 16 (40%); P1 = 17 (42.5%); P2 = 7 (17.5%); P3 = 0. P0/P1 cases account for 82.5% of the baseline.

### Critical risk traceability

| Risk | Score | Principal cases | Revised control |
|---|---:|---|---|
| PR-007 | 20 | TC-CART-003, 004, 005, 006 | Compare identities, attributes and expected quantities; repeated transitions |
| PR-012 | 20 | TC-ORD-001 | Compare order lines against cart |
| PR-013 | 20 | TC-ORD-002 | Independent selection ledger and integer-cent calculation |
| PR-014 | 20 | TC-ORD-004, TC-CONF-001, TC-CART-008 | Finish and confirmation; navigation is a related risk control |

PR-018, PR-020, PR-021 and PR-022 are tracked through TS-NFR-003, TS-NFR-001, TS-NFR-004 and TS-NFR-009 respectively. The ten project/testing risks remain process-managed. No risk score is reduced on the basis of static review alone.

## 5. Original findings and resolution register

The original review identified 18 findings: five High, ten Medium and three Low. No Critical document finding was recorded. The following register documents the v1.1 remediation and evidence locations.

| ID | Priority | Original finding | Resolution / evidence in v1.1 | Disposition |
|---|---|---|---|---|
| TS-RF-001 | High | E2E calculation and cart reset missing from mapping | E2E-001 includes TS-ORD-003, TS-CONF-002, PR-013 and PR-016 | Addressed |
| TS-RF-002 | Medium | NFR execution tracking absent | Scenarios section 7 defines status, environment, evidence and limitations | Addressed; execution pending |
| TS-RF-003 | Medium | Exploratory completion criteria unclear | Section 8 requires session notes, duration, evidence, unresolved questions and disposition | Addressed |
| TS-RF-004 | Medium | Automation coverage ambiguity | Design conventions define Full, Partial, Proposed Extension and Not Planned | Addressed; see follow-up F-01 |
| TS-RF-005 | Low | Direct and related risks not distinguished | Scenario conventions define both and mark related risks | Addressed |
| TDT-RF-001 | High | Error guessing conditions not reflected in steps | EG-003, EG-005, EG-010 and EG-011 linked to repeated sorting, cart cycles, checkout restart and changed-cart calculation | Addressed |
| TDT-RF-002 | Medium | Combined invalid login rule omitted | EXP-001 includes locked account plus wrong password; rejection only, precedence observational | Addressed as exploration |
| TDT-RF-003 | Medium | Deferred checkout rules not quantified | C5–C7 explicitly deferred; five of eight rules selected | Addressed by documented deferral |
| TDT-RF-004 | Medium | Initial empty cart not explicitly verified | BVA-001 and TC-CART-001 require empty-cart inspection | Addressed |
| TDT-RF-005 | Medium | Missing condition-level traceability | All 40 cases include Test Design Condition IDs or justified N/A | Addressed; referenced IDs checked |
| TDT-RF-006 | Low | Technique terminology mixed | Formal techniques distinguished from supplementary verification approaches | Addressed |
| TC-RF-001 | High | Sorting can pass without a real transition | TC-INV-005–008 establish opposite order, repeat transitions and compare product baseline | Addressed |
| TC-RF-002 | High | Incomplete upper-boundary cart assertions | TC-CART-003 compares all N lines, attributes, quantities and repeated removal/re-addition | Addressed |
| TC-RF-003 | High | Expected subtotal depends on actual cart quantities | TC-ORD-002 derives quantity one from intended selections and uses independent listing prices; adds variation C | Addressed |
| TC-RF-004 | Medium | Inconsistent variation reset | Common conventions require fresh contexts; variations repeat setup | Addressed |
| TC-RF-005 | Medium | Overlapping logout assertions | TC-SESSION-001 uses a representative manual check; TC-SESSION-002 checks all protected URLs | Addressed |
| TC-RF-006 | Medium | Dynamic test data not standardized | Eight new reusable IDs defined in the case catalog | Addressed |
| TC-RF-007 | Low | Cleanup not defined | Common cleanup requires evidence capture and context closure | Addressed |

All 18 original findings have a documented remediation or disposition. Closure is at design level; the follow-up observations below remain visible rather than implying complete behavioral verification.

## 6. Before/after comparison

| Measure | v1.0 (previous review record) | v1.1 |
|---|---|---|
| Functional requirements / scenarios / cases | 52 / 37 / 40 | 52 / 37 / 40 |
| Automation IDs | 14 | 14 |
| Product risks / functional risk IDs | 22 / 18 | 22 / 18 |
| Test data IDs | 15 | 23 |
| P0 / P1 / P2 cases | 16 / 17 / 7 | 16 / 17 / 7 |
| Sorting | Potential default-state false positive | Opposite-to-target transition and repeated checks |
| Cart upper boundary | Partial attributes | All N lines and repeated state changes |
| Calculation oracle | Actual cart quantity dependency | Intended selection ledger; independent expected quantities |
| Condition traceability | Technique labels primarily | Explicit condition IDs or justified N/A |
| Execution rate | 0% | 0% |

The eight new data IDs are TD-INV-001, TD-SORT-001 through TD-SORT-004, TD-URL-001, TD-CART-001 and TD-CART-002. The original Test Plan remains v1.0; the revised case catalog is the source for these additions.

## 7. Cross-document validation results

| Check | Result | Evidence / scope |
|---|---|---|
| FR, functional TS and AUTO ID sets | Pass | Identical sets across three local files: 52, 37 and 14 |
| Detailed case sections versus derived mapping | Pass | 40 unique IDs; identical sets |
| Per-case scenario, requirement, risk, priority and technique metadata | Pass | Exact text comparison of all 40 rows |
| Per-case automation identifiers | Pass | Matching AUTO ID sets; label semantics reviewed separately |
| Referenced design conditions | Pass | All non-N/A references found in technique document; not proof of semantic completeness |
| Test data reference integrity | Pass | No undefined TD IDs in case file |
| Priority and execution status | Pass | 16 P0, 17 P1, 7 P2; 40 Not Run |
| Version | Pass | All three artifacts marked 1.1 |
| Runtime assertions and automation implementation | Not assessed | No application execution or script inspection |

### Additional follow-up observations

| ID | Priority | Observation | Recommended action |
|---|---|---|---|
| F-01 | Medium | Scenario automation labels are explicit, but some detailed cases still use generic `Yes — AUTO-*` labels. Identifier consistency passes; assertion-level automation coverage is not established. | Normalize case labels or maintain an assertion-level automation matrix before implementation. |
| F-02 | Medium | E2E-001 is now a composite scenario. TC-ORD-004 alone verifies Finish and confirmation, not the complete calculation and cart-reset sequence. | Execute linked cases or an explicitly composed E2E run with separate evidence; do not count TC-ORD-004 alone as full E2E coverage. |
| F-03 | Low | Some case steps reference shared setup data outside the case-specific data field (e.g., TC-CHK-006 uses TD-CHK-001 in its restart step). | Include all setup and action data in the case metadata or explicitly inherit common setup data. |

These observations do not invalidate the ID audit. They should be tracked before claiming full assertion-level or automated coverage. No source artifact was modified during this report creation.

## 8. Remaining coverage limitations

| Area | Disposition / next action |
|---|---|
| Authentication decision rules | Seven selected rules mapped; combined-invalid precedence exploratory |
| Checkout decision rules | Five of eight selected (62.5%); C5–C7 deferred, not executed |
| Empty cart checkout | OQ-004 / EXP-004; observe without assuming defect |
| Input length and format | OQ-001, OQ-005, OQ-006; no invented limits |
| Tax-rate correctness | OQ-007; verify arithmetic using displayed tax, not official rate |
| Session timeout and cross-session cart persistence | OQ-002, OQ-003; exploratory |
| Performance, compatibility and accessibility | Supplementary NFR checks; no formal SLA or compliance claim |
| Special demo accounts | Separate exploratory observations |
| AUTO-013 calculation and AUTO-014 protected access | Proposed extensions; not initial implemented coverage |
| Backend, database and real payment/shipping | Outside SauceDemo scope |

## 9. Acceptance decision and action plan

**Decision: Accepted for design baseline commit, with documented follow-up.** The revised artifacts preserve the planned scope and pass the structural consistency checks performed. The five original High findings have documented design remediation. This is not a release Go decision or a declaration that the application passes testing.

| Action | Owner | Timing / exit evidence |
|---|---|---|
| Review this report and accept remaining limitations | QA owner | Before baseline commit |
| Commit the three v1.1 artifacts and this review | QA owner | Git diff reviewed; commit recorded |
| Build RTM and normalize automation/data semantics | QA owner | Before relevant execution or automation implementation |
| Execute manual cases and supplementary checks | QA owner | Variation-level results and evidence |
| Reassess critical risks and remaining gaps | QA owner | After execution; residual risk supported by evidence |

Execution entry requires an accessible environment, valid demo accounts, verified routes and test data. Critical failures or blockers must be investigated; a release recommendation requires actual evidence and remains separate from this review.

## 10. Revision history

| Version | Date | Description |
|---|---|---|
| 1.0 | 2026-12-16 | Consolidated Day 03 review findings, v1.1 resolutions, repeated structural audit and acceptance decision |

*Independent QA portfolio artifact. Not an official SauceDemo audit or production approval.*
