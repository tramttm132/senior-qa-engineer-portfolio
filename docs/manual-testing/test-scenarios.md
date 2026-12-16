# Test Scenarios — SauceDemo

## 1. Document Information

| Field | Value |
|---|---|
| Document ID | TS-SAUCE-001 |
| Project | Senior QA Engineer Portfolio |
| Application | [SauceDemo](https://www.saucedemo.com/) |
| Author | Tram Tran |
| Version | 1.1 |
| Status | Revised design — pending execution |
| Approach | Requirement-based and risk-based test design |

## 2. Purpose and Scope

Define high-level test scenarios for all 52 functional requirements across seven business modules. These scenarios establish the basis for detailed manual test cases, selected Playwright regression tests, and the Requirement Traceability Matrix (RTM). Supplementary non-functional and exploratory checks are listed separately. Direct SauceDemo API/database validation, real payments, real shipping, and formal performance or accessibility certification are excluded.

## 3. References

- [Requirements Specification](../requirements.md), v1.0
- [Test Strategy](test-strategy.md), v1.0
- [Test Plan](test-plan.md), v1.0
- [Risk Assessment](../senior-qa/risk-assessment.md), v1.0

## 4. Design Conventions

- Scenario IDs follow `TS-<MODULE>-<NNN>`; detailed test cases will use separate `TC` identifiers.
- Priority is the highest mapped requirement priority unless a documented risk-based override applies. P0 = Critical, P1 = High, P2 = Medium, P3 = Low.
- Risk IDs refer to the existing risk register. Direct risks are failure modes explicitly asserted by the scenario; related risks are supported indirectly by prerequisite or navigation checks and are explicitly labeled. A dash means no specific registered risk is assigned, not that the scenario is risk-free.
- Automation coverage labels: Full = all scenario assertions planned; Partial = selected assertions or workflow contribution only; Proposed Extension = outside the initial scope; Not Planned = manual-first. No label implies implementation. A dash indicates manual-first coverage. Extension entries are proposed and not part of the approved initial automation scope.
- Use `standard_user` for baseline testing, public demo credentials, fictional checkout data, and independent initial states. Special accounts are reserved for targeted exploration.
- Test scenarios describe what to verify. Detailed steps, test data, assertions, and execution results belong in the test cases.
- Unconfirmed rules are investigated as observations, not automatically classified as defects.

## 5. Functional Test Scenarios

### 5.1 Authentication and Login

| Scenario ID | Test Scenario | Requirement IDs | Risk IDs | Priority | Test Type | Automation Candidate / ID |
|---|---|---|---|---|---|---|
| TS-AUTH-001 | Verify successful login and inventory redirection | FR-AUTH-001, FR-AUTH-002 | PR-001 | P0 | Positive | Full — AUTO-001 |
| TS-AUTH-002 | Verify rejection of an invalid username or password | FR-AUTH-003 | PR-002 | P1 | Negative | Partial — AUTO-002 (password only) |
| TS-AUTH-003 | Verify rejection of a locked-out account | FR-AUTH-004 | PR-002 | P1 | Negative | Full — AUTO-003 |
| TS-AUTH-004 | Verify mandatory username and password validation, individually and together | FR-AUTH-005, FR-AUTH-006 | PR-003 | P1 | Negative | Full — AUTO-004 |
| TS-AUTH-005 | Verify password characters are masked | FR-AUTH-007 | — | P1 | UI / Security | Not Planned |
| TS-AUTH-006 | Verify guest access to protected pages is denied | FR-AUTH-008 | PR-002 | P0 | Negative / Security | Not Planned |

### 5.2 Product Inventory

| Scenario ID | Test Scenario | Requirement IDs | Risk IDs | Priority | Test Type | Automation Candidate / ID |
|---|---|---|---|---|---|---|
| TS-INV-001 | Verify available products are displayed after login | FR-INV-001 | — | P0 | Positive | Full — AUTO-005 |
| TS-INV-002 | Verify each product displays name, image, description and price | FR-INV-002 | PR-004 | P1 | UI / Data consistency | Partial — AUTO-005 (selected checks) |
| TS-INV-003 | Verify product detail navigation and consistency with listing | FR-INV-003, FR-INV-004 | PR-004 | P1 | Positive / Data consistency | Not Planned |
| TS-INV-004 | Verify return from product details to inventory | FR-INV-005 | — | P2 | Navigation | Not Planned |
| TS-INV-005 | Verify name sorting in both ascending and descending order | FR-INV-006, FR-INV-007 | PR-005 | P2 | Functional | Full — AUTO-006 |
| TS-INV-006 | Verify numeric price sorting in both ascending and descending order | FR-INV-008, FR-INV-009 | PR-005 | P2 | Functional | Full — AUTO-007 |

### 5.3 Shopping Cart

| Scenario ID | Test Scenario | Requirement IDs | Risk IDs | Priority | Test Type | Automation Candidate / ID |
|---|---|---|---|---|---|---|
| TS-CART-001 | Verify adding a product from inventory | FR-CART-001, FR-CART-006 | PR-006, PR-008 | P0 | State transition | Full — AUTO-008 |
| TS-CART-002 | Verify adding a product from its detail page | FR-CART-002, FR-CART-006 | PR-006, PR-008 | P1 | State transition | Not Planned |
| TS-CART-003 | Verify adding multiple distinct products without duplicate selection | FR-CART-003, FR-CART-006, FR-CART-007 | PR-006, PR-007, PR-008 | P0 | State transition / Data consistency | Partial — AUTO-010 (cart checks) |
| TS-CART-004 | Verify removal from inventory and product detail pages | FR-CART-004, FR-CART-006 | PR-007, PR-008 | P1 | State transition | Not Planned |
| TS-CART-005 | Verify removal from cart, including the last selected item | FR-CART-005, FR-CART-006 | PR-007, PR-008 | P1 | State transition | Full — AUTO-009 |
| TS-CART-006 | Verify cart names, descriptions, prices and quantities match selections | FR-CART-007 | PR-007 | P0 | Data consistency | Full — AUTO-010 |
| TS-CART-007 | Verify cart persistence during navigation and Continue Shopping | FR-CART-008, FR-CART-009 | PR-009 | P1 | State transition | Not Planned |
| TS-CART-008 | Verify checkout navigation from a non-empty cart | FR-CART-010 | PR-014 (related) | P0 | Positive | Partial — AUTO-013 |

### 5.4 Checkout Information

| Scenario ID | Test Scenario | Requirement IDs | Risk IDs | Priority | Test Type | Automation Candidate / ID |
|---|---|---|---|---|---|---|
| TS-CHK-001 | Verify checkout information fields are displayed | FR-CHK-001 | — | P0 | UI | Partial — AUTO-013 (field availability) |
| TS-CHK-002 | Verify missing first name prevents progression and shows feedback | FR-CHK-002, FR-CHK-005 | PR-010, PR-019 | P1 | Negative | Full — AUTO-011 |
| TS-CHK-003 | Verify missing last name prevents progression and shows feedback | FR-CHK-003, FR-CHK-005 | PR-010, PR-019 | P1 | Negative | Not Planned |
| TS-CHK-004 | Verify missing postal code prevents progression and shows feedback | FR-CHK-004, FR-CHK-005 | PR-010, PR-019 | P1 | Negative | Full — AUTO-012 |
| TS-CHK-005 | Verify acceptable customer information allows order review | FR-CHK-006 | PR-011 | P0 | Positive | Partial — AUTO-013 |
| TS-CHK-006 | Verify cancellation returns the user to the cart | FR-CHK-007 | — | P2 | State transition | Not Planned |

### 5.5 Order Overview

| Scenario ID | Test Scenario | Requirement IDs | Risk IDs | Priority | Test Type | Automation Candidate / ID |
|---|---|---|---|---|---|---|
| TS-ORD-001 | Verify order items match cart names, prices and quantities | FR-ORD-001, FR-ORD-002 | PR-012 | P0 | Data consistency | Partial — AUTO-013 (selected checks) |
| TS-ORD-002 | Verify simulated payment and shipping information are displayed | FR-ORD-003, FR-ORD-004 | — | P1 | UI | Not Planned |
| TS-ORD-003 | Verify subtotal, displayed tax and total for single and multiple products | FR-ORD-005, FR-ORD-006, FR-ORD-007 | PR-013 | P0 | Calculation | Proposed Extension — Extension: AUTO-013 |
| TS-ORD-004 | Verify cancellation from order overview returns to inventory | FR-ORD-008 | — | P2 | State transition | Not Planned |
| TS-ORD-005 | Verify Finish completes the simulated order | FR-ORD-009 | PR-014 | P0 | Positive / E2E | Partial — AUTO-013 |

### 5.6 Order Confirmation

| Scenario ID | Test Scenario | Requirement IDs | Risk IDs | Priority | Test Type | Automation Candidate / ID |
|---|---|---|---|---|---|---|
| TS-CONF-001 | Verify confirmation page and success message after checkout | FR-CONF-001, FR-CONF-002 | PR-015, PR-014 (related) | P0 | Positive / E2E | Partial — AUTO-013 |
| TS-CONF-002 | Verify completed order products are cleared from the cart | FR-CONF-003 | PR-016 | P1 | State transition | Not Planned |
| TS-CONF-003 | Verify Back Home returns to product listing | FR-CONF-004 | — | P2 | Navigation | Not Planned |

### 5.7 Logout and Session Management

| Scenario ID | Test Scenario | Requirement IDs | Risk IDs | Priority | Test Type | Automation Candidate / ID |
|---|---|---|---|---|---|---|
| TS-SESSION-001 | Verify logout option, session termination and login redirection | FR-SESSION-001, FR-SESSION-002, FR-SESSION-003 | PR-017 | P0 | State transition | Partial — AUTO-014 |
| TS-SESSION-002 | Verify protected access is denied after logout, including direct URL and browser back navigation | FR-SESSION-004 | PR-017 | P0 | Negative / Security | Proposed Extension — Extension: AUTO-014 |
| TS-SESSION-003 | Verify successful re-authentication after logout | FR-SESSION-005 | PR-017 | P1 | State transition | Not Planned |

## 6. End-to-End Coverage

| Flow ID | Business Flow | Related Scenarios | Risk IDs | Priority | Automation |
|---|---|---|---|---|---|
| E2E-001 | Login, select products, review cart, submit customer information, review order, verify calculations, finish, confirm and verify completed items cleared | TS-AUTH-001, TS-CART-001, TS-CART-006, TS-CART-008, TS-CHK-005, TS-ORD-001, TS-ORD-003, TS-ORD-005, TS-CONF-001, TS-CONF-002 | PR-001, PR-006, PR-007, PR-011, PR-012, PR-013, PR-014, PR-015, PR-016 | P0 | AUTO-013 (checkout workflow) |
| E2E-002 | Login, logout, attempt protected access and re-authenticate | TS-AUTH-001, TS-SESSION-001 to TS-SESSION-003 | PR-001, PR-017 | P0 | AUTO-014 (logout only; access checks proposed) |

These flows reuse functional scenarios and are not counted as additional functional scenarios. Include order calculation and post-order cart checks in detailed manual coverage.

## 7. Supplementary Non-Functional Scenarios

| Scenario ID | Verification | Requirement ID | Risk IDs | Priority | Method |
|---|---|---|---|---|---|
| TS-NFR-001 | Review navigation clarity and visual presentation | NFR-001 | PR-019, PR-020 | P1 | Manual |
| TS-NFR-002 | Review meaningful validation feedback | NFR-002 | PR-019 | P1 | Manual |
| TS-NFR-003 | Run critical flows on Chromium and additional browsers if feasible | NFR-003 | PR-018 | P1 | Manual / existing automation |
| TS-NFR-004 | Observe responsiveness without asserting an unconfirmed SLA | NFR-004 | PR-021 | P2 | Exploratory |
| TS-NFR-005 | Verify password masking | NFR-005 | — | P1 | Reuse TS-AUTH-005 |
| TS-NFR-006 | Verify authentication protection | NFR-006 | PR-002, PR-017 | P0 | Reuse TS-AUTH-006, TS-SESSION-002 |
| TS-NFR-007 | Repeat critical flows under equivalent conditions | NFR-007 | PR-014 (related) | P0 | Manual / existing regression |
| TS-NFR-008 | Verify data integrity across inventory, cart and order | NFR-008 | PR-004, PR-007, PR-012, PR-013 | P0 | Reuse functional scenarios |
| TS-NFR-009 | Verify keyboard navigation and visible focus | NFR-009 | PR-022 | P2 | Manual |
| TS-NFR-010 | Verify invalid input does not cause unexpected crashes | NFR-010 | PR-003, PR-010 (related) | P1 | Manual / exploratory |

Track each NFR in the execution report using Scenario ID, browser/OS, method, status, actual result, evidence, defect ID and limitations. Initialize all ten as Not Run; reused functional evidence must be linked, not assumed.

## 8. Exploratory Charters and Open Questions

| Charter ID | Investigation | Open Question | Priority | Automation |
|---|---|---|---|---|
| EXP-001 | Explore credential length and whitespace behavior | OQ-001 | P2 | No |
| EXP-002 | Observe session timeout behavior | OQ-002 | P2 | No |
| EXP-003 | Observe cart persistence after logout and re-login | OQ-003 | P1 | No |
| EXP-004 | Investigate checkout with an empty cart | OQ-004 | P1 | No |
| EXP-005 | Explore customer name characters, lengths and whitespace | OQ-005 | P1 | No |
| EXP-006 | Explore postal code formats and lengths | OQ-006 | P1 | No |
| EXP-007 | Observe tax behavior without assuming an official rate | OQ-007 | P1 | No |
| EXP-008 | Observe page responsiveness | OQ-008 | P2 | No |
| EXP-009 | Explore selected browser and viewport compatibility | OQ-009 | P2 | No |
| EXP-010 | Explore keyboard and focus behavior; document compliance limitations | OQ-010 | P2 | No |
| EXP-011 | Investigate special demo accounts separately from baseline regression | — | P2 | No |

Each charter requires session date, duration, environment, data, actions, observed behavior, evidence, unresolved questions and disposition (completed, blocked or follow-up). EXP-001 also investigates locked_out_user with wrong_password: assert rejection only; record error precedence as an observation.

Exploration cannot establish official business rules without stakeholder confirmation. Record observed behavior, evidence and remaining uncertainty. Use boundary value analysis only for established boundaries (e.g., zero versus one selected product); do not invent field length limits.

## 9. Coverage Summary and Test Case Planning

| Module | Functional Requirements | Functional Scenarios | Planned Manual Test Cases |
|---|---:|---:|---:|
| Authentication and Login | 8 | 6 | 8 |
| Product Inventory | 9 | 6 | 8 |
| Shopping Cart | 10 | 8 | 8 |
| Checkout Information | 7 | 6 | 6 |
| Order Overview | 9 | 5 | 4 |
| Order Confirmation | 4 | 3 | 2 |
| Logout and Session Management | 5 | 3 | 4 |
| **Total** | **52** | **37** | **40** |

- Functional requirement-to-scenario mapping: 52/52 (100% planned design mapping, not execution coverage).
- Initial automation IDs referenced: 14/14. Actual automated test count may differ when scenarios are parameterized.
- All four critical product risks (PR-007, PR-012, PR-013, PR-014) have planned functional coverage.
- All 22 product risks are referenced across functional and supplementary scenarios. Project/testing risks TR-001–TR-010 remain managed through the Test Plan and Risk Assessment rather than application test cases.
- The 40 manual test cases are an initial target, not a cap. Split or combine scenarios only when each requirement retains explicit assertions and independent execution is practical. In particular, cover all four sort options, all removal locations, all required fields and both single/multiple-product calculations.
- Planned smoke checks: successful login, inventory availability, add to cart, checkout completion and confirmation. Initial automated smoke IDs remain AUTO-001, AUTO-008 and AUTO-013; inventory availability can be checked during login without changing AUTO-005's regression classification.
- PR-013 calculation automation and post-logout protected access automation are proposed extensions to AUTO-013 and AUTO-014 respectively; manual coverage remains mandatory.

## 10. Functional Requirement Traceability Index

| Requirement ID | Scenario IDs |
|---|---|
| FR-AUTH-001 | TS-AUTH-001 |
| FR-AUTH-002 | TS-AUTH-001 |
| FR-AUTH-003 | TS-AUTH-002 |
| FR-AUTH-004 | TS-AUTH-003 |
| FR-AUTH-005 | TS-AUTH-004 |
| FR-AUTH-006 | TS-AUTH-004 |
| FR-AUTH-007 | TS-AUTH-005 |
| FR-AUTH-008 | TS-AUTH-006 |
| FR-INV-001 | TS-INV-001 |
| FR-INV-002 | TS-INV-002 |
| FR-INV-003 | TS-INV-003 |
| FR-INV-004 | TS-INV-003 |
| FR-INV-005 | TS-INV-004 |
| FR-INV-006 | TS-INV-005 |
| FR-INV-007 | TS-INV-005 |
| FR-INV-008 | TS-INV-006 |
| FR-INV-009 | TS-INV-006 |
| FR-CART-001 | TS-CART-001 |
| FR-CART-002 | TS-CART-002 |
| FR-CART-003 | TS-CART-003 |
| FR-CART-004 | TS-CART-004 |
| FR-CART-005 | TS-CART-005 |
| FR-CART-006 | TS-CART-001, TS-CART-002, TS-CART-003, TS-CART-004, TS-CART-005 |
| FR-CART-007 | TS-CART-003, TS-CART-006 |
| FR-CART-008 | TS-CART-007 |
| FR-CART-009 | TS-CART-007 |
| FR-CART-010 | TS-CART-008 |
| FR-CHK-001 | TS-CHK-001 |
| FR-CHK-002 | TS-CHK-002 |
| FR-CHK-003 | TS-CHK-003 |
| FR-CHK-004 | TS-CHK-004 |
| FR-CHK-005 | TS-CHK-002, TS-CHK-003, TS-CHK-004 |
| FR-CHK-006 | TS-CHK-005 |
| FR-CHK-007 | TS-CHK-006 |
| FR-ORD-001 | TS-ORD-001 |
| FR-ORD-002 | TS-ORD-001 |
| FR-ORD-003 | TS-ORD-002 |
| FR-ORD-004 | TS-ORD-002 |
| FR-ORD-005 | TS-ORD-003 |
| FR-ORD-006 | TS-ORD-003 |
| FR-ORD-007 | TS-ORD-003 |
| FR-ORD-008 | TS-ORD-004 |
| FR-ORD-009 | TS-ORD-005 |
| FR-CONF-001 | TS-CONF-001 |
| FR-CONF-002 | TS-CONF-001 |
| FR-CONF-003 | TS-CONF-002 |
| FR-CONF-004 | TS-CONF-003 |
| FR-SESSION-001 | TS-SESSION-001 |
| FR-SESSION-002 | TS-SESSION-001 |
| FR-SESSION-003 | TS-SESSION-001 |
| FR-SESSION-004 | TS-SESSION-002 |
| FR-SESSION-005 | TS-SESSION-003 |

## 11. Review and Acceptance Criteria

- [ ] All functional requirements have relevant scenario mappings.
- [ ] All critical product risks have planned mitigation scenarios.
- [ ] Scenario priorities and automation candidates are reviewed against the source documents.
- [ ] Open questions remain separate from confirmed pass/fail expectations.
- [ ] Detailed test cases and RTM are prepared and reviewed before execution.

## 12. Revision History

| Version | Author | Description |
|---|---|---|
| 1.0 | Tram Tran | Initial requirement-based and risk-based test scenario design |
| 1.1 | Tram Tran | Address Day 03 review findings; preserve baseline IDs and execution scope |

---

*Independent QA portfolio artifact. Requirements and risks are inferred planning inputs, not official SauceDemo specifications. No execution results are claimed.*
