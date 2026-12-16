# Test Design Techniques — SauceDemo

## 1. Document Information

| Field | Value |
|---|---|
| Document ID | TDT-SAUCE-001 |
| Project | Senior QA Engineer Portfolio |
| Application | SauceDemo |
| Author | Tram Tran |
| Version | 1.1 |
| Status | Revised design — pending execution |
| Activity | Day 03 — Task 03 |

## 2. Purpose and References

Translate 37 functional scenarios covering 52 functional requirements into a risk-based design baseline of 40 manual test cases. This document defines test conditions, representative data, expected behavior and traceability; it is not an execution report.

- [Requirements Specification](../requirements.md)
- [Test Strategy](test-strategy.md)
- [Test Plan](test-plan.md)
- [Risk Assessment](../senior-qa/risk-assessment.md)
- [Test Scenarios](test-scenarios.md)

Use standard_user and secret_sauce for baseline tests, fictional customer data, and independent initial states. Capture actual inventory and prices at execution. Special demo accounts and unresolved business rules belong to exploratory testing. Direct backend testing is excluded.

## 3. Technique Selection

| Technique | Application | Rationale |
|---|---|---|
| Equivalence Partitioning (EP) | Login, checkout, sorting options | Select representatives from behaviorally distinct classes |
| Boundary Value Analysis (BVA) | Cart item count | Exercise reachable count limits and adjacent values |
| Decision Table (DT) | Login and checkout | Verify combinations of business conditions |
| State Transition (ST) | Cart, checkout, session | Verify actions, resulting states and state preservation |
| Error Guessing (EG) | All critical workflows | Investigate likely failure modes |
| Calculation Testing (CAL) | Order overview | Independently verify monetary arithmetic |
| Functional / UI / Use Case | Display, navigation and E2E | Verify observable requirements not suited to the above techniques |

EP, BVA, DT and ST are specification-based techniques; EG is experience-based. CAL, Functional, UI and Use Case are supplementary verification approaches.

## 4. Equivalence Partitioning

Hold other inputs valid when exercising one invalid class. Empty strings are distinct from whitespace-only values.

| Condition | Partition / representative | Expected behavior | Test case |
|---|---|---|---|
| EP-A01 | Permitted account: standard_user / secret_sauce | Login and inventory redirect | TC-AUTH-001 |
| EP-A02 | Unknown username: invalid_user | Reject login | TC-AUTH-002 |
| EP-A03 | Wrong password: wrong_password | Reject login | TC-AUTH-003 |
| EP-A04 | Restricted account: locked_out_user | Reject login with feedback | TC-AUTH-004 |
| EP-A05 | Empty username | Required-field feedback | TC-AUTH-005 |
| EP-A06 | Empty password | Required-field feedback | TC-AUTH-006 |
| EP-C01 | Empty first name | Remain on information page with feedback | TC-CHK-002 |
| EP-C02 | Empty last name | Remain on information page with feedback | TC-CHK-003 |
| EP-C03 | Empty postal code | Remain on information page with feedback | TC-CHK-004 |
| EP-C04 | Test / User / 700000 | Proceed to overview | TC-CHK-005 |
| EP-I01 | Name ascending / descending | Correct alphabetical order | TC-INV-005, TC-INV-006 |
| EP-I02 | Price ascending / descending | Correct numeric order | TC-INV-007, TC-INV-008 |

Sorting options are discrete functional classes; test every supported option rather than assuming one direction represents another. Name characters, whitespace, postal formats and credential lengths are exploratory classes (OQ-001, OQ-005, OQ-006), not confirmed invalid partitions.

## 5. Boundary Value Analysis

Let N be the number of distinct available products observed during execution. The normal UI selection model permits zero through N distinct selected products. Verify badge and cart contents together; exact empty badge presentation should be confirmed before asserting it.

| Condition | Count / action | Expected behavior | Test case |
|---|---|---|---|
| BVA-001 | 0, initial cart | No selected products | TC-CART-001 |
| BVA-002 | 0 to 1 | One selected product | TC-CART-001 |
| BVA-003 | N-1 | Exactly N-1 distinct selections | TC-CART-003 |
| BVA-004 | N | All available products selected once | TC-CART-003 |
| BVA-005 | 1 to 0 | No selected products remain | TC-CART-005 |
| BVA-006 | Attempt duplicate selection via normal UI | No duplicate product entry | TC-CART-003 |
| BVA-007 | -1 or N+1 | Unreachable count in normal UI; no separate execution claimed | Not applicable |

If N is too small to distinguish boundary values, record overlapping conditions. Example only: N=6 gives reachable boundaries 0, 1, 5, 6. Do not invent maximum input lengths or a postal code format. Empty-cart checkout is an open question (OQ-004), not a confirmed rejection rule.

## 6. Decision Table Testing

Y = yes; N = no; dash = irrelevant or not evaluated. Rules describe selected combinations, not every possible error precedence.

### 6.1 Authentication

| Rule | Username present | Password present | Known user | Correct password | Permitted | Expected action | Test case |
|---|---|---|---|---|---|---|---|
| A1 | Y | Y | Y | Y | Y | Login | TC-AUTH-001 |
| A2 | Y | Y | N | — | — | Reject credentials | TC-AUTH-002 |
| A3 | Y | Y | Y | N | Y | Reject credentials | TC-AUTH-003 |
| A4 | Y | Y | Y | Y | N | Reject restricted account | TC-AUTH-004 |
| A5 | N | Y | — | — | — | Username required | TC-AUTH-005 |
| A6 | Y | N | — | — | — | Password required | TC-AUTH-006 |
| A7 | N | N | — | — | — | Required-field feedback; no login | TC-AUTH-005 (variation) |

Combined locked-account and wrong-password precedence is not specified; investigate under EXP-001 using locked_out_user / wrong_password; assert rejection only and record message precedence. TD-AUTH-001 through TD-AUTH-007 provide the corresponding data.

### 6.2 Checkout information

| Rule | First name present | Last name present | Postal code present | Expected action | Test case / decision |
|---|---|---|---|---|---|
| C1 | Y | Y | Y | Proceed with acceptable data | TC-CHK-005 / TD-CHK-001 |
| C2 | N | Y | Y | Block and show feedback | TC-CHK-002 / TD-CHK-002 |
| C3 | Y | N | Y | Block and show feedback | TC-CHK-003 / TD-CHK-003 |
| C4 | Y | Y | N | Block and show feedback | TC-CHK-004 / TD-CHK-004 |
| C5 | N | N | Y | Block and show feedback | Optional variation |
| C6 | N | Y | N | Block and show feedback | Optional variation |
| C7 | Y | N | N | Block and show feedback | Optional variation |
| C8 | N | N | N | Block and show feedback | TC-CHK-002 / TD-CHK-005 variation |

Execute C1–C4 and C8 in the baseline. C5–C7 are explicitly deferred combinations (risk-based scope decision); planned rule coverage is 5/8 (62.5%), not execution coverage. Exact error precedence for multiple missing fields is unconfirmed.

## 7. State Transition Testing

### 7.1 Cart

| Transition | Initial state | Event | Expected state | Test case |
|---|---|---|---|---|
| ST-C01 | Empty | Add from inventory | Single item | TC-CART-001 |
| ST-C02 | Empty | Add from details | Single item | TC-CART-002 |
| ST-C03 | Single | Add distinct item | Multiple items | TC-CART-003 |
| ST-C04 | Selected | Remove from inventory or details | Target removed | TC-CART-004 (both locations) |
| ST-C05 | Multiple | Remove until one remains | Single item | TC-CART-005 |
| ST-C06 | Single | Remove last item | Empty | TC-CART-005 |
| ST-C07 | Selected | Navigate / Continue Shopping | Same selection | TC-CART-007 |
| ST-C08 | Selected | Revisit product | No duplicate selection | TC-CART-003 |

### 7.2 Checkout

| Transition | Initial state | Event | Expected state | Test case |
|---|---|---|---|---|
| ST-O01 | Non-empty cart | Checkout | Information page | TC-CART-008 |
| ST-O02 | Information | Submit missing field | Information with feedback | TC-CHK-002, TC-CHK-003, TC-CHK-004 |
| ST-O03 | Information | Submit acceptable data | Overview | TC-CHK-005 |
| ST-O04 | Information | Cancel | Cart | TC-CHK-006 |
| ST-O05 | Overview | Cancel | Inventory | TC-ORD-003 |
| ST-O06 | Overview | Finish | Confirmation | TC-ORD-004, TC-CONF-001 |
| ST-O07 | Confirmation | Back Home | Inventory | TC-CONF-002 |
| ST-O08 | Completed order | Inspect cart | Completed items cleared | TC-CONF-002 |

### 7.3 Session

| Transition | Initial state | Event | Expected state | Test case |
|---|---|---|---|---|
| ST-S01 | Guest | Valid login | Authenticated | TC-AUTH-001 |
| ST-S02 | Guest | Invalid login | Guest | TC-AUTH-002, TC-AUTH-003 |
| ST-S03 | Guest | Protected URL | Access denied | TC-AUTH-008 |
| ST-S04 | Authenticated | Logout | Guest / login page | TC-SESSION-001 |
| ST-S05 | Logged out | Protected URL | Access denied | TC-SESSION-002 |
| ST-S06 | Logged out | Browser Back | No usable protected access | TC-SESSION-003 |
| ST-S07 | Logged out | Valid login | Authenticated | TC-SESSION-004 |

Session timeout and cart persistence across logout remain exploratory (OQ-002, OQ-003).

## 8. Error Guessing

| Condition | Failure hypothesis | Expected behavior / investigation | Mapping |
|---|---|---|---|
| EG-001 | Repeated login submission | No unexpected crash or inconsistent session | Exploratory |
| EG-002 | Whitespace credentials | Observe validation | EXP-001 |
| EG-003 | Repeated sorting | Correct order and unchanged product set | TC-INV-005 to TC-INV-008 |
| EG-004 | Sort with selected products | Selection remains consistent | TC-CART-007 |
| EG-005 | Repeated add/remove | No duplicate or stale cart count | TC-CART-003, TC-CART-005 |
| EG-006 | Refresh with selected items | Observe persistence if not specified | Exploratory |
| EG-007 | Empty cart checkout | Record observed behavior | EXP-004 |
| EG-008 | Whitespace, numeric or Unicode names | Record accepted/rejected inputs | EXP-005 |
| EG-009 | Unusual postal code formats | Record accepted/rejected inputs | EXP-006 |
| EG-010 | Cancel and restart checkout | Verify navigation; observe unconfirmed persistence | TC-CHK-006, TC-ORD-003 |
| EG-011 | Change cart before order review | Totals reflect current selections | TC-ORD-002 |
| EG-012 | Repeated Finish or confirmation refresh | Investigate inconsistent completion | Exploratory |
| EG-013 | Back or direct URL after logout | No usable protected access | TC-SESSION-002, TC-SESSION-003 |
| EG-014 | Logout and re-login with selected items | Observe cart persistence | EXP-003 |

Exploratory observations are not automatically defects. Record environment, steps, actual behavior, evidence and unresolved expectations.

## 9. Calculation Testing

PR-013 is a critical product risk. Independently capture item prices and quantities from the cart, compare them with the order overview, and calculate expected values using integer cents or exact decimal arithmetic.

- Expected subtotal = sum of independently captured listing unit prices × expected quantity (one per distinct selection). Verify actual cart and overview quantities against that independent selection ledger before calculating.
- Expected total = independently calculated subtotal + displayed tax.
- Compare item identity, quantity, subtotal, tax display and total. Verify currency precision; do not infer the official tax rate (OQ-007).

| Condition | Illustrative inputs | Expected arithmetic | Test case |
|---|---|---|---|
| CAL-001 | 29.99 × 1; displayed tax 2.40 | Subtotal 29.99; total 32.39 | TC-ORD-002, variation A |
| CAL-002 | 29.99 + 9.99; displayed tax 3.20 | Subtotal 39.98; total 43.18 | TC-ORD-002, variation B |
| CAL-003 | Remove an item before checkout | Recalculate using remaining items | TC-ORD-002, variation C |
| CAL-004 | Cart versus overview | Same selected items, prices and quantities | TC-ORD-001 |

The numbers are illustrative, not captured execution evidence. A correct total does not establish tax-rate correctness. Proposed automation extension: AUTO-013.

EG-010 restart checks are required; persistence after cancellation remains observational where unspecified. EG-011 and CAL-003 use variation C with an actual removal before checkout. BVA-001 requires explicit empty-cart inspection.

## 10. Derived Manual Test Case Mapping

The following baseline preserves the 40 planned IDs. Requirements and risks are inherited from mapped scenarios; split scenarios are allocated to the relevant test case only. A shared AUTO ID denotes planned contribution, not a separate automated script. Extension denotes proposed scope. Detailed steps and assertions belong in test-cases.md.

| Test Case ID | Title | Scenario IDs | Requirement IDs | Risk IDs | Priority | Technique | Automation |
|---|---|---|---|---|---|---|---|
| TC-AUTH-001 | Valid login | TS-AUTH-001 | FR-AUTH-001, FR-AUTH-002 | PR-001 | P0 | EP, DT, ST | AUTO-001 |
| TC-AUTH-002 | Invalid username | TS-AUTH-002 | FR-AUTH-003 | PR-002 | P1 | EP, DT | — |
| TC-AUTH-003 | Invalid password | TS-AUTH-002 | FR-AUTH-003 | PR-002 | P1 | EP, DT | AUTO-002 |
| TC-AUTH-004 | Locked-out account | TS-AUTH-003 | FR-AUTH-004 | PR-002 | P1 | EP, DT | AUTO-003 |
| TC-AUTH-005 | Empty username and both empty variation | TS-AUTH-004 | FR-AUTH-005, FR-AUTH-006 | PR-003 | P1 | EP, DT | AUTO-004 (shared) |
| TC-AUTH-006 | Empty password | TS-AUTH-004 | FR-AUTH-006 | PR-003 | P1 | EP, DT | AUTO-004 (shared) |
| TC-AUTH-007 | Password masking | TS-AUTH-005 | FR-AUTH-007 | — | P1 | UI | — |
| TC-AUTH-008 | Guest protected access | TS-AUTH-006 | FR-AUTH-008 | PR-002 | P0 | ST, EG | — |
| TC-INV-001 | Product listing | TS-INV-001 | FR-INV-001 | — | P0 | Functional | AUTO-005 |
| TC-INV-002 | Product information | TS-INV-002 | FR-INV-002 | PR-004 | P1 | UI | AUTO-005 (partial) |
| TC-INV-003 | Product details and consistency | TS-INV-003 | FR-INV-003, FR-INV-004 | PR-004 | P1 | Functional | — |
| TC-INV-004 | Return to inventory | TS-INV-004 | FR-INV-005 | — | P2 | Functional | — |
| TC-INV-005 | Name A–Z | TS-INV-005 | FR-INV-006 | PR-005 | P2 | EP | AUTO-006 |
| TC-INV-006 | Name Z–A | TS-INV-005 | FR-INV-007 | PR-005 | P2 | EP | AUTO-006 |
| TC-INV-007 | Price low to high | TS-INV-006 | FR-INV-008 | PR-005 | P2 | EP | AUTO-007 |
| TC-INV-008 | Price high to low | TS-INV-006 | FR-INV-009 | PR-005 | P2 | EP | AUTO-007 |
| TC-CART-001 | Add from inventory | TS-CART-001 | FR-CART-001, FR-CART-006 | PR-006, PR-008 | P0 | ST, BVA | AUTO-008 |
| TC-CART-002 | Add from details | TS-CART-002 | FR-CART-002, FR-CART-006 | PR-006, PR-008 | P1 | ST | — |
| TC-CART-003 | Multiple distinct products and upper boundary | TS-CART-003 | FR-CART-003, FR-CART-006, FR-CART-007 | PR-006, PR-007, PR-008 | P0 | ST, BVA, EG | AUTO-010 (partial) |
| TC-CART-004 | Remove from inventory and details | TS-CART-004 | FR-CART-004, FR-CART-006 | PR-007, PR-008 | P1 | ST | — |
| TC-CART-005 | Remove from cart including last item | TS-CART-005 | FR-CART-005, FR-CART-006 | PR-007, PR-008 | P1 | ST, BVA, EG | AUTO-009 |
| TC-CART-006 | Cart product information | TS-CART-006 | FR-CART-007 | PR-007 | P0 | Functional | AUTO-010 |
| TC-CART-007 | Cart persistence and Continue Shopping | TS-CART-007 | FR-CART-008, FR-CART-009 | PR-009 | P1 | ST, EG | — |
| TC-CART-008 | Navigate to checkout | TS-CART-008 | FR-CART-010 | PR-014 (related) | P0 | ST | AUTO-013 (partial) |
| TC-CHK-001 | Checkout fields | TS-CHK-001 | FR-CHK-001 | — | P0 | UI | AUTO-013 (partial) |
| TC-CHK-002 | Missing first name and all empty variation | TS-CHK-002 | FR-CHK-002, FR-CHK-005 | PR-010, PR-019 | P1 | EP, DT | AUTO-011 |
| TC-CHK-003 | Missing last name | TS-CHK-003 | FR-CHK-003, FR-CHK-005 | PR-010, PR-019 | P1 | EP, DT | — |
| TC-CHK-004 | Missing postal code | TS-CHK-004 | FR-CHK-004, FR-CHK-005 | PR-010, PR-019 | P1 | EP, DT | AUTO-012 |
| TC-CHK-005 | Valid customer information | TS-CHK-005 | FR-CHK-006 | PR-011 | P0 | EP, DT | AUTO-013 (partial) |
| TC-CHK-006 | Cancel checkout information | TS-CHK-006 | FR-CHK-007 | — | P2 | ST | — |
| TC-ORD-001 | Order items and payment/shipping display | TS-ORD-001, TS-ORD-002 | FR-ORD-001, FR-ORD-002, FR-ORD-003, FR-ORD-004 | PR-012 | P0 | Functional | AUTO-013 (item checks only) |
| TC-ORD-002 | Subtotal, tax display and total | TS-ORD-003 | FR-ORD-005, FR-ORD-006, FR-ORD-007 | PR-013 | P0 | CAL, EG | Extension: AUTO-013 |
| TC-ORD-003 | Cancel order overview | TS-ORD-004 | FR-ORD-008 | — | P2 | ST | — |
| TC-ORD-004 | Complete order | TS-ORD-005 | FR-ORD-009 | PR-014 | P0 | ST, Use Case | AUTO-013 |
| TC-CONF-001 | Confirmation message and page | TS-CONF-001 | FR-CONF-001, FR-CONF-002 | PR-015, PR-014 (related) | P0 | Functional, ST | AUTO-013 |
| TC-CONF-002 | Back Home and cart reset | TS-CONF-002, TS-CONF-003 | FR-CONF-003, FR-CONF-004 | PR-016 | P1 | ST | — |
| TC-SESSION-001 | Successful logout | TS-SESSION-001 | FR-SESSION-001, FR-SESSION-002, FR-SESSION-003 | PR-017 | P0 | ST | AUTO-014 |
| TC-SESSION-002 | Protected URL after logout | TS-SESSION-002 | FR-SESSION-004 | PR-017 | P0 | ST, EG | Extension: AUTO-014 |
| TC-SESSION-003 | Browser Back after logout | TS-SESSION-002 | FR-SESSION-004 | PR-017 | P0 | ST, EG | — |
| TC-SESSION-004 | Re-authentication | TS-SESSION-003 | FR-SESSION-005 | PR-017 | P1 | ST | — |

## 11. Coverage and Execution Planning

| Module | Manual test cases |
|---|---:|
| Authentication | 8 |
| Product Inventory | 8 |
| Shopping Cart | 8 |
| Checkout Information | 6 |
| Order Overview | 4 |
| Order Confirmation | 2 |
| Session Management | 4 |
| Total | 40 |

Priority distribution: P0: 16, P1: 17, P2: 7, P3: 0.

All 37 functional scenario IDs, 52 functional requirement IDs and 14 planned automation IDs are referenced in the mapping. This is design traceability, not verified assertion coverage or execution coverage. Non-functional checks and exploratory charters remain supplementary; not all 22 product risks are directly addressed by the 40 functional cases. Use the scenario document for supplementary risk mapping.

Execute critical cart integrity (PR-007), order information (PR-012), calculations (PR-013) and completion (PR-014) first, after smoke testing. Data variations and multiple action locations require separate recorded outcomes even when grouped under one test case ID. Split cases if independent reporting or coverage requires it. The 40-case target is not a hard cap.

## 12. Review Checklist

- [x] Define EP, BVA, decision tables, state transitions, error guessing and calculation conditions.
- [x] Map 40 unique manual test case IDs to all 37 functional scenarios and 52 functional requirement IDs.
- [x] Reference all 14 planned automation IDs without treating extensions as implemented.
- [ ] Review requirement-level assertions and priority overrides against source requirements.
- [ ] Verify actual application behavior and record unresolved questions.
- [ ] Create detailed test cases and RTM; validate risk and requirement coverage.
- [ ] Complete QA self-review and commit.

## 13. Revision History

| Version | Author | Description |
|---|---|---|
| 1.0 | Tram Tran | Initial technique models and 40-case design mapping |
| 1.1 | Tram Tran | Address Day 03 review findings; preserve baseline IDs and execution scope |
