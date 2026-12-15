# Risk Assessment — SauceDemo

## 1. Document Information

| Item | Description |
|---|---|
| Document ID | RA-SAUCE-001 |
| Project | Senior QA Engineer Portfolio |
| Application Under Test | SauceDemo |
| Author | Tram Tran |
| Role | Quality Control Engineer |
| Version | 1.0 |
| Status | Initial Assessment |
| Assessment Method | Impact × Likelihood |

## 2. Purpose

This document identifies, evaluates, and prioritizes potential quality risks associated with the SauceDemo e-commerce application and its testing activities.

The assessment supports:

- Risk-based testing.
- Test case prioritization.
- Test coverage planning.
- Automation candidate selection.
- Defect prevention.
- Test execution prioritization.
- Quality reporting.
- Release readiness assessment.

## 3. Risk Assessment Methodology

Risks are evaluated using two dimensions:

- Impact: The potential business or testing consequence if the risk occurs.
- Likelihood: The estimated probability of the risk occurring.

Risk Score = Impact × Likelihood

Both dimensions are evaluated using a scale from 1 to 5.

Initial scores represent qualitative planning estimates rather than historical defect statistics or measured failure probabilities.

## 4. Impact Classification

| Score | Impact Level | Description |
|---:|---|---|
| 1 | Negligible | Minimal impact on application usage |
| 2 | Minor | Limited inconvenience with an available workaround |
| 3 | Moderate | Partial functionality is affected |
| 4 | Major | Important business functionality is significantly affected |
| 5 | Severe | Critical business workflow, access control, or data integrity is compromised |

## 5. Likelihood Classification

| Score | Likelihood Level | Description |
|---:|---|---|
| 1 | Rare | Unlikely under normal conditions |
| 2 | Unlikely | May occur under specific conditions |
| 3 | Possible | Could occur during normal or exceptional usage |
| 4 | Likely | Elevated likelihood based on identified complexity or dependencies |
| 5 | Almost Certain | Expected to occur frequently without effective controls |

## 6. Risk Classification

| Risk Score | Risk Level | Testing Response |
|---:|---|---|
| 20–25 | Critical | Immediate attention and mandatory testing |
| 12–19 | High | High-priority testing and mitigation |
| 6–11 | Medium | Targeted testing and monitoring |
| 1–5 | Low | Basic verification or documented acceptance |

A severe-impact risk may receive additional testing priority even when its calculated score is lower.

## 7. Risk Matrix

| Likelihood / Impact | 1 — Negligible | 2 — Minor | 3 — Moderate | 4 — Major | 5 — Severe |
|---|---:|---:|---:|---:|---:|
| 5 — Almost Certain | 5 | 10 | 15 | 20 | 25 |
| 4 — Likely | 4 | 8 | 12 | 16 | 20 |
| 3 — Possible | 3 | 6 | 9 | 12 | 15 |
| 2 — Unlikely | 2 | 4 | 6 | 8 | 10 |
| 1 — Rare | 1 | 2 | 3 | 4 | 5 |

## 8. Product Risk Register

| Risk ID | Module | Risk Description | Impact | Likelihood | Score | Level |
|---|---|---|---:|---:|---:|---|
| PR-001 | Authentication | Valid users cannot log in | 5 | 3 | 15 | High |
| PR-002 | Authentication | Invalid or locked-out users gain unauthorized access | 5 | 2 | 10 | Medium |
| PR-003 | Authentication | Mandatory field validation does not work | 3 | 3 | 9 | Medium |
| PR-004 | Inventory | Product information is incorrect or inconsistent | 4 | 3 | 12 | High |
| PR-005 | Inventory | Product sorting returns incorrect results | 3 | 3 | 9 | Medium |
| PR-006 | Shopping Cart | Users cannot add products to the cart | 5 | 3 | 15 | High |
| PR-007 | Shopping Cart | Cart contents do not match selected products | 5 | 4 | 20 | Critical |
| PR-008 | Shopping Cart | Cart badge displays an incorrect count | 2 | 3 | 6 | Medium |
| PR-009 | Shopping Cart | Cart contents are unexpectedly lost during navigation | 4 | 3 | 12 | High |
| PR-010 | Checkout | Required customer information is not validated | 4 | 3 | 12 | High |
| PR-011 | Checkout | Valid customer information cannot be submitted | 5 | 3 | 15 | High |
| PR-012 | Order Overview | Order items or prices differ from cart contents | 5 | 4 | 20 | Critical |
| PR-013 | Order Overview | Subtotal or total amount is calculated incorrectly | 5 | 4 | 20 | Critical |
| PR-014 | Order Completion | Users cannot complete an order | 5 | 4 | 20 | Critical |
| PR-015 | Order Confirmation | Successful order confirmation is missing or incorrect | 4 | 3 | 12 | High |
| PR-016 | Order Confirmation | Completed order products remain in the cart | 4 | 3 | 12 | High |
| PR-017 | Session Management | Protected pages remain accessible after logout | 5 | 3 | 15 | High |
| PR-018 | Compatibility | Critical workflows fail on a selected browser | 4 | 2 | 8 | Medium |
| PR-019 | Usability | Error messages are unclear or misleading | 2 | 3 | 6 | Medium |
| PR-020 | UI | Minor visual alignment issues affect presentation | 1 | 3 | 3 | Low |
| PR-021 | Performance | Application responsiveness disrupts user workflows | 3 | 3 | 9 | Medium |
| PR-022 | Accessibility | Keyboard navigation is incomplete | 3 | 2 | 6 | Medium |

## 9. Product Risk Mitigation and Traceability

| Risk ID | Requirement Reference | Mitigation / Testing Activity | Execution Method |
|---|---|---|---|
| PR-001 | FR-AUTH-001, FR-AUTH-002 | Verify successful login and inventory navigation | Manual + Automation |
| PR-002 | FR-AUTH-003, FR-AUTH-004, FR-AUTH-008 | Verify invalid login, locked users, and protected page access | Manual + Automation for selected login scenarios |
| PR-003 | FR-AUTH-005, FR-AUTH-006 | Verify empty username and password combinations | Manual + Automation for selected scenarios |
| PR-004 | FR-INV-002, FR-INV-004 | Compare product listing and detail information | Manual |
| PR-005 | FR-INV-006 to FR-INV-009 | Verify ascending and descending sorting | Manual + Automation for selected sorting options |
| PR-006 | FR-CART-001 to FR-CART-003 | Verify adding single and multiple products | Manual + Automation for selected scenarios |
| PR-007 | FR-CART-007 | Compare selected products against cart contents | Manual + Automation |
| PR-008 | FR-CART-006 | Verify cart badge after adding and removing products | Manual + Automation |
| PR-009 | FR-CART-008, FR-CART-009 | Verify cart state during navigation | Manual |
| PR-010 | FR-CHK-002 to FR-CHK-005 | Verify missing required checkout fields | Manual + Automation for selected fields |
| PR-011 | FR-CHK-006 | Verify successful submission of customer information | Manual + Automation |
| PR-012 | FR-ORD-001, FR-ORD-002 | Compare cart items with order overview | Manual + Automation for selected checks |
| PR-013 | FR-ORD-005 to FR-ORD-007 | Independently calculate subtotal and total | Manual; automation extension candidate |
| PR-014 | FR-ORD-009 | Execute complete purchase workflow | Manual + Automation |
| PR-015 | FR-CONF-001, FR-CONF-002 | Verify confirmation page and success message | Manual + Automation |
| PR-016 | FR-CONF-003 | Verify cart state after order completion | Manual |
| PR-017 | FR-SESSION-002 to FR-SESSION-005 | Verify logout, protected access, and re-authentication | Manual + Automation for logout |
| PR-018 | NFR-003 | Execute critical smoke scenarios on selected browsers | Manual + Automation, if feasible |
| PR-019 | NFR-001, NFR-002 | Review validation messages and navigation feedback | Manual |
| PR-020 | NFR-001 | Perform visual inspection | Manual |
| PR-021 | NFR-004 | Observe responsiveness and document delays | Exploratory |
| PR-022 | NFR-009 | Verify keyboard navigation and focus indicators | Manual |

Mitigation activities are planned. Their effectiveness will be evaluated using actual execution results.

## 10. Critical Product Risk Analysis

### PR-007 — Incorrect Shopping Cart Contents

**Risk Description**

Products displayed in the shopping cart may not match the products selected by the user.

**Potential Impact**

- Incorrect products are included in the order.
- Users lose confidence in the shopping process.
- Incorrect order amounts may be calculated.

**Testing Activities**

- Add a single product.
- Add multiple products.
- Remove a selected product.
- Compare product names, quantities, and prices.
- Verify cart contents after navigation.

**Mitigation Strategy**

Prioritize cart data consistency testing and automate stable cart verification scenarios.

### PR-012 — Incorrect Order Information

**Risk Description**

Order overview information may differ from the shopping cart contents.

**Potential Impact**

- Incorrect products are included in the final order.
- Product prices or quantities are inconsistent.
- Users may complete an incorrect order.

**Testing Activities**

- Compare cart and order overview product names.
- Compare product quantities.
- Compare product prices.
- Verify that all selected products are displayed.

**Mitigation Strategy**

Perform manual data consistency validation and include selected assertions in the automated checkout workflow.

### PR-013 — Incorrect Order Calculation

**Risk Description**

The application may display an incorrect item subtotal or total amount.

**Potential Impact**

- Incorrect order amount.
- Financial calculation inconsistency.
- Reduced user confidence.

**Testing Activities**

- Verify subtotal for a single product.
- Verify subtotal for multiple products.
- Independently calculate item amounts.
- Verify total equals subtotal plus displayed tax.
- Verify currency precision.

**Mitigation Strategy**

Execute independent manual calculations and consider automation after the basic regression suite is stable.

The exact tax rate remains an open business question and must not be assumed without verification.

### PR-014 — Order Completion Failure

**Risk Description**

Users may be unable to complete the checkout process after providing acceptable customer information.

**Potential Impact**

- Critical purchase workflow is blocked.
- Users cannot complete simulated orders.
- Core application functionality becomes unavailable.

**Testing Activities**

- Complete checkout using valid customer information.
- Verify order overview.
- Complete the order.
- Verify successful order confirmation.
- Verify completed order cart behavior.

**Mitigation Strategy**

Include the complete checkout workflow in mandatory smoke testing and Playwright regression automation.

## 11. Project and Testing Risk Register

| Risk ID | Risk Description | Impact | Likelihood | Score | Level |
|---|---|---:|---:|---:|---|
| TR-001 | Public test environment becomes unavailable | 5 | 3 | 15 | High |
| TR-002 | Requirements are incomplete or ambiguous | 4 | 4 | 16 | High |
| TR-003 | Application changes invalidate existing tests | 4 | 3 | 12 | High |
| TR-004 | Automation tests become unstable or flaky | 4 | 3 | 12 | High |
| TR-005 | Limited backend and database access reduces coverage | 3 | 5 | 15 | High |
| TR-006 | Limited automation experience increases implementation complexity | 3 | 3 | 9 | Medium |
| TR-007 | Browser or dependency versions cause CI failures | 3 | 3 | 9 | Medium |
| TR-008 | Test evidence or traceability is incomplete | 4 | 3 | 12 | High |
| TR-009 | No stakeholder is available to clarify requirements | 4 | 5 | 20 | Critical |
| TR-010 | Special demo account behavior is incorrectly classified as a defect | 3 | 3 | 9 | Medium |

## 12. Project and Testing Risk Mitigation

| Risk ID | Mitigation Strategy | Contingency Plan |
|---|---|---|
| TR-001 | Verify environment availability before execution | Suspend affected testing and document blockers |
| TR-002 | Maintain requirements, assumptions, and open questions | Mark uncertain expectations as unconfirmed |
| TR-003 | Review affected requirements and test cases | Update locators, data, and expected results after investigation |
| TR-004 | Use stable locators, independent tests, and web-first assertions | Analyze traces and isolate unstable scenarios |
| TR-005 | Define clear testing boundaries | Report backend coverage limitations and use separate practice exercises |
| TR-006 | Use basic POM and incremental automation | Prioritize critical scenarios and defer advanced framework features |
| TR-007 | Commit package-lock.json and use consistent runtime configuration | Review CI logs and reproduce failures locally |
| TR-008 | Maintain RTM and evidence references | Review missing coverage and update reports |
| TR-009 | Document inferred requirements and open questions | Provide a qualified quality recommendation without formal business approval |
| TR-010 | Compare behavior against standard_user and documented account purpose | Record observations separately until expected behavior is established |

## 13. Risk-Based Test Prioritization

| Testing Priority | Business Area | Primary Focus |
|---|---|---|
| P0 | Authentication | Successful login and protected access |
| P0 | Shopping Cart | Product selection and cart consistency |
| P0 | Checkout | Valid checkout workflow |
| P0 | Order Overview | Product consistency and calculation accuracy |
| P0 | Order Confirmation | Successful order completion |
| P0 | Session Management | Logout and protected access |
| P1 | Inventory | Product information and navigation |
| P1 | Checkout Validation | Required fields and negative scenarios |
| P2 | Product Sorting | Sorting accuracy |
| P2 | Compatibility | Selected browser coverage |
| P2 | Usability | Error messages and navigation |
| P3 | Cosmetic UI | Minor visual issues |

Testing priority is determined by risk score, business criticality, and requirement priority.

Risk classification and requirement priority are related but are not interchangeable.

## 14. Risk-Based Automation Selection

| Risk Area | Automation Candidate | Automation Priority | Decision |
|---|---|---|---|
| Authentication failure | Valid login | P0 | Automate |
| Unauthorized login | Invalid password and locked account | P1 | Automate |
| Required login fields | Empty credentials | P1 | Automate |
| Product listing failure | Product listing verification | P1 | Automate |
| Incorrect sorting | Name and price sorting | P2 | Automate |
| Shopping cart failure | Add and remove products | P0 | Automate |
| Incorrect cart contents | Cart information verification | P0 | Automate |
| Checkout validation failure | Missing required information | P1 | Automate |
| Order completion failure | Complete checkout workflow | P0 | Automate |
| Incorrect order calculation | Subtotal and total calculation | P0 | Manual first; automation extension candidate |
| Session failure | Logout | P0 | Automate |
| Protected access after logout | Direct protected page access | P0 | Manual first |
| Usability issues | User experience evaluation | P2 | Manual |
| Visual issues | Detailed visual inspection | P3 | Manual |

High business risk does not automatically require immediate automation. Manual validation remains mandatory when automation is not yet feasible.

## 15. Risk Ownership

| Risk Category | Assessment Owner | Mitigation Owner |
|---|---|---|
| Product Functional Risks | QA | QA for detection and coverage |
| Automation Risks | QA | QA |
| Test Environment Risks | QA | External provider for availability |
| Requirement Risks | QA | QA for documentation; business clarification unavailable |
| Application Defects | QA for reporting | External application owner |

The QA owner is responsible for risk identification, testing, monitoring, and reporting.

Application changes and defect resolution remain outside the portfolio tester's control.

## 16. Risk Monitoring and Review

Risks will be reviewed:

- After requirement analysis.
- During test case design.
- After smoke testing.
- When significant defects are identified.
- When test execution is blocked.
- After automation implementation.
- During final quality assessment.

Risk scores may be updated when new evidence becomes available.

Each update should document the reason for the change.

## 17. Residual Risk Assessment

Residual risk is the remaining risk after mitigation activities have been implemented and evaluated.

| Risk ID | Initial Score | Mitigation Status | Residual Score | Assessment Status |
|---|---:|---|---|---|
| PR-007 | 20 | Planned | TBD | Pending execution |
| PR-012 | 20 | Planned | TBD | Pending execution |
| PR-013 | 20 | Planned | TBD | Pending execution |
| PR-014 | 20 | Planned | TBD | Pending execution |
| TR-002 | 16 | Planned | TBD | Pending review |
| TR-004 | 12 | Planned | TBD | Pending automation execution |
| TR-009 | 20 | Planned | TBD | Pending quality assessment |

Residual risk scores must be supported by actual test results, observed behavior, and the effectiveness of mitigation activities.

Successful test execution reduces uncertainty but does not eliminate all product risk.

## 18. Risk Acceptance Criteria

### Go Recommendation

- Critical business workflows pass.
- No unresolved critical defects remain.
- High-risk scenarios have been adequately tested.
- Remaining risks are documented and considered acceptable for the exercise.
- Sufficient test evidence is available.

### Conditional Go Recommendation

- Critical business workflows pass.
- No unresolved critical defects remain.
- Some non-critical coverage gaps or known issues remain.
- Remaining risks and limitations are clearly documented.

### No-Go Recommendation

- A critical business workflow fails or remains blocked.
- An unresolved critical defect exists.
- Significant data integrity or access-control issues are identified.
- Critical testing evidence is insufficient.

These recommendations represent an independent portfolio quality assessment rather than formal production release approval.

## 19. Risk Assessment Summary

### Product Risks

| Risk Level | Total |
|---|---:|
| Critical | 4 |
| High | 8 |
| Medium | 9 |
| Low | 1 |
| **Total** | **22** |

### Project and Testing Risks

| Risk Level | Total |
|---|---:|
| Critical | 1 |
| High | 6 |
| Medium | 3 |
| Low | 0 |
| **Total** | **10** |

### Overall Risk Summary

| Risk Level | Total |
|---|---:|
| Critical | 5 |
| High | 14 |
| Medium | 12 |
| Low | 1 |
| **Total** | **32** |

All risks are initial planning assessments. They do not represent confirmed defects or measured failure rates.

## 20. References

- [Project Overview](../project-overview.md)
- [Requirements Specification](../requirements.md)
- [Test Strategy](../manual-testing/test-strategy.md)
- [Test Plan](../manual-testing/test-plan.md)

## 21. Revision History

| Version | Author | Description |
|---|---|---|
| 1.0 | Tram Tran | Initial product and testing risk assessment |

---

*This document is an independent QA portfolio risk assessment and is not an official SauceDemo product risk register.*
