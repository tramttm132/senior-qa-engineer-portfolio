# Manual Test Cases — SauceDemo

| Item | Value |
|---|---|
| Document ID | TC-SAUCE-001 |
| Version | 1.1 |
| Status | Revised design — Not Run |
| Application | https://www.saucedemo.com/ |
| Scope | 40 functional manual test cases |

## 1. References and execution conventions

- [Requirements](../requirements.md)
- [Test Strategy](test-strategy.md)
- [Test Plan](test-plan.md)
- [Test Scenarios](test-scenarios.md)
- [Test Design Techniques](test-design-techniques.md)
- [Risk Assessment](../senior-qa/risk-assessment.md)

Use Chrome desktop as the primary manual environment. Record actual browser, OS, date and evidence during execution. Start each case and each data variation in an independent context unless the case explicitly tests session continuity. Use only public demo credentials and fictional customer data. A shared or partial automation ID is planned coverage, not implemented coverage. Extensions are proposed only. A dash in Risk IDs means no explicit risk mapping in the design baseline.

Common cleanup: capture evidence, close the browser context after each case/variation, and never reuse its session unless continuity is explicitly under test. Automation labels distinguish Full, Partial, Proposed Extension and Not Planned; shared workflow steps are Partial unless explicitly asserted.

Pass only when all applicable expected results and required variations pass; Fail for a confirmed mismatch; Blocked for a dependency; Not Applicable only with documented justification. Record variation-level results separately. Unknown business rules remain exploratory observations.

## 2. Test data

| ID | Values |
|---|---|
| TD-AUTH-001 | standard_user / secret_sauce |
| TD-AUTH-002 | locked_out_user / secret_sauce |
| TD-AUTH-003 | invalid_user / secret_sauce |
| TD-AUTH-004 | standard_user / wrong_password |
| TD-AUTH-005 | empty username / secret_sauce |
| TD-AUTH-006 | standard_user / empty password |
| TD-AUTH-007 | both empty |
| TD-CHK-001 | Test / User / 700000 |
| TD-CHK-002 | empty / User / 700000 |
| TD-CHK-003 | Test / empty / 700000 |
| TD-CHK-004 | Test / User / empty |
| TD-CHK-005 | all empty |
| TD-PROD-001 | Sauce Labs Backpack |
| TD-PROD-002 | Sauce Labs Bike Light |
| TD-PROD-003 | Sauce Labs Bolt T-Shirt |

| TD-INV-001 | All available products, captured at execution |
| TD-SORT-001 | Name (A to Z) |
| TD-SORT-002 | Name (Z to A) |
| TD-SORT-003 | Price (low to high) |
| TD-SORT-004 | Price (high to low) |
| TD-URL-001 | Protected-page dataset below |
| TD-CART-001 | Empty cart |
| TD-CART-002 | All distinct available products |

Protected-page dataset (derived, verify routes during setup): `/inventory.html`, `/inventory-item.html?id=4`, `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`, `/checkout-complete.html`. Use the actual product detail URL captured during setup if different. Prices and inventory count are captured at execution, not hardcoded.

## 3. Detailed test cases

### Authentication

#### TC-AUTH-001 — Valid login

| Field | Value |
|---|---|
| Scenario IDs | TS-AUTH-001 |
| Requirement IDs | FR-AUTH-001, FR-AUTH-002 |
| Risk IDs | PR-001 |
| Priority | P0 |
| Test Design Technique | EP, DT, ST |
| Test Design Condition IDs | A1, EP-A01, ST-S01 |
| Test Data IDs / variations | TD-AUTH-001 |
| Preconditions | Fresh unauthenticated browser context; login page open unless navigating directly. |
| Automation Candidate | Yes — AUTO-001 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Enter valid username and password | Both fields accept input; password is masked. |
| 2 | Click Login | Inventory page opens and product listing is accessible. |

#### TC-AUTH-002 — Invalid username

| Field | Value |
|---|---|
| Scenario IDs | TS-AUTH-002 |
| Requirement IDs | FR-AUTH-003 |
| Risk IDs | PR-002 |
| Priority | P1 |
| Test Design Technique | EP, DT |
| Test Design Condition IDs | A2, EP-A02, ST-S02 |
| Test Data IDs / variations | TD-AUTH-003 |
| Preconditions | Fresh unauthenticated browser context; login page open unless navigating directly. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Enter invalid username and valid password | Credentials are entered. |
| 2 | Click Login | Login is rejected; meaningful invalid-credentials feedback appears and inventory is not accessible. |

#### TC-AUTH-003 — Invalid password

| Field | Value |
|---|---|
| Scenario IDs | TS-AUTH-002 |
| Requirement IDs | FR-AUTH-003 |
| Risk IDs | PR-002 |
| Priority | P1 |
| Test Design Technique | EP, DT |
| Test Design Condition IDs | A3, EP-A03, ST-S02 |
| Test Data IDs / variations | TD-AUTH-004 |
| Preconditions | Fresh unauthenticated browser context; login page open unless navigating directly. |
| Automation Candidate | Yes — AUTO-002 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Enter standard username and wrong password | Credentials are entered. |
| 2 | Click Login | Login is rejected with invalid-credentials feedback; login page remains. |

#### TC-AUTH-004 — Locked-out account

| Field | Value |
|---|---|
| Scenario IDs | TS-AUTH-003 |
| Requirement IDs | FR-AUTH-004 |
| Risk IDs | PR-002 |
| Priority | P1 |
| Test Design Technique | EP, DT |
| Test Design Condition IDs | A4, EP-A04 |
| Test Data IDs / variations | TD-AUTH-002 |
| Preconditions | Fresh unauthenticated browser context; login page open unless navigating directly. |
| Automation Candidate | Yes — AUTO-003 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Enter locked account credentials | Credentials are entered. |
| 2 | Click Login | Access is rejected with locked-account feedback; inventory is not opened. |

#### TC-AUTH-005 — Empty username and both empty variation

| Field | Value |
|---|---|
| Scenario IDs | TS-AUTH-004 |
| Requirement IDs | FR-AUTH-005, FR-AUTH-006 |
| Risk IDs | PR-003 |
| Priority | P1 |
| Test Design Technique | EP, DT |
| Test Design Condition IDs | A5, A7, EP-A05 |
| Test Data IDs / variations | TD-AUTH-005, TD-AUTH-007 |
| Preconditions | Fresh unauthenticated browser context; login page open unless navigating directly. |
| Automation Candidate | Yes — AUTO-004 (shared) |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Leave username empty and enter the valid password; submit | Username-required feedback appears; login is blocked. |
| 2 | Start a fresh browser context, repeat login-page setup and submit both fields empty | Required-field feedback appears; login is blocked. Record which message appears without assuming precedence. |

#### TC-AUTH-006 — Empty password

| Field | Value |
|---|---|
| Scenario IDs | TS-AUTH-004 |
| Requirement IDs | FR-AUTH-006 |
| Risk IDs | PR-003 |
| Priority | P1 |
| Test Design Technique | EP, DT |
| Test Design Condition IDs | A6, EP-A06 |
| Test Data IDs / variations | TD-AUTH-006 |
| Preconditions | Fresh unauthenticated browser context; login page open unless navigating directly. |
| Automation Candidate | Yes — AUTO-004 (shared) |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Enter standard username and leave password empty | Password field remains empty. |
| 2 | Click Login | Password-required feedback appears and login is blocked. |

#### TC-AUTH-007 — Password masking

| Field | Value |
|---|---|
| Scenario IDs | TS-AUTH-005 |
| Requirement IDs | FR-AUTH-007 |
| Risk IDs | — |
| Priority | P1 |
| Test Design Technique | UI |
| Test Design Condition IDs | N/A — supplementary requirement verification |
| Test Data IDs / variations | TD-AUTH-001 |
| Preconditions | Fresh unauthenticated browser context; login page open unless navigating directly. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Enter the demo password | Characters are visually masked. |
| 2 | Inspect the password input type using browser developer tools | Input is of password type; plaintext is not displayed in the field. |

#### TC-AUTH-008 — Guest protected access

| Field | Value |
|---|---|
| Scenario IDs | TS-AUTH-006 |
| Requirement IDs | FR-AUTH-008 |
| Risk IDs | PR-002 |
| Priority | P0 |
| Test Design Technique | ST, EG |
| Test Design Condition IDs | ST-S03 |
| Test Data IDs / variations | TD-AUTH-001 (not submitted); TD-URL-001 |
| Preconditions | Fresh unauthenticated browser context; login page open unless navigating directly. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Open each protected URL listed in the protected-page dataset in a fresh guest context | Each request denies access to protected functionality and presents login or access-denied feedback. |
| 2 | Inspect the resulting page | No protected product, cart or checkout content is usable. |

### Product Inventory

#### TC-INV-001 — Product listing

| Field | Value |
|---|---|
| Scenario IDs | TS-INV-001 |
| Requirement IDs | FR-INV-001 |
| Risk IDs | — |
| Priority | P0 |
| Test Design Technique | Functional |
| Test Design Condition IDs | N/A — supplementary requirement verification |
| Test Data IDs / variations | TD-AUTH-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Yes — AUTO-005 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Inspect the inventory page after login | A non-empty product listing is displayed. |
| 2 | Inspect product cards | Products are available for selection; no listing-blocking error is present. |

#### TC-INV-002 — Product information

| Field | Value |
|---|---|
| Scenario IDs | TS-INV-002 |
| Requirement IDs | FR-INV-002 |
| Risk IDs | PR-004 |
| Priority | P1 |
| Test Design Technique | UI |
| Test Design Condition IDs | N/A — supplementary requirement verification |
| Test Data IDs / variations | TD-PROD-001 to TD-PROD-003; TD-INV-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Yes — AUTO-005 (partial) |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Inspect each product card | Name, image, description and price are present; image loads and price is readable. |
| 2 | Record displayed product details | Each record is associated with the correct product card. |

#### TC-INV-003 — Product details and consistency

| Field | Value |
|---|---|
| Scenario IDs | TS-INV-003 |
| Requirement IDs | FR-INV-003, FR-INV-004 |
| Risk IDs | PR-004 |
| Priority | P1 |
| Test Design Technique | Functional |
| Test Design Condition IDs | N/A — supplementary requirement verification |
| Test Data IDs / variations | TD-PROD-001 to TD-PROD-003 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Record name, image, description and price for a selected product | Baseline is captured from its card. |
| 2 | Open its product detail page | Correct product detail page opens. |
| 3 | Compare details with baseline | Name, description, price and product image identity agree. Repeat independently for each data ID. |

#### TC-INV-004 — Return to inventory

| Field | Value |
|---|---|
| Scenario IDs | TS-INV-004 |
| Requirement IDs | FR-INV-005 |
| Risk IDs | — |
| Priority | P2 |
| Test Design Technique | Functional |
| Test Design Condition IDs | N/A — supplementary requirement verification |
| Test Data IDs / variations | TD-PROD-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Open product details | Selected product detail page opens. |
| 2 | Click Back to products | Inventory listing is displayed again. |

#### TC-INV-005 — Name A–Z

| Field | Value |
|---|---|
| Scenario IDs | TS-INV-005 |
| Requirement IDs | FR-INV-006 |
| Risk IDs | PR-005 |
| Priority | P2 |
| Test Design Technique | EP |
| Test Design Condition IDs | EG-003, EP-I01 |
| Test Data IDs / variations | TD-INV-001, TD-SORT-001, TD-SORT-002 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Yes — AUTO-006 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Record all product identities, names, descriptions, images and numeric prices; record current cart selection | Independent baseline and expected target order are available. |
| 2 | Select Name (Z to A) and verify its order differs from target | Opposite order is correct; if indistinguishable, document blocked transition. |
| 3 | Select Name (A to Z) | Correct alphabetical or numeric target order; equal-price tie order is unspecified. |
| 4 | Repeat opposite-to-target transition | Both orders remain correct; no missing or duplicated products, changed attributes or cart selections. |

#### TC-INV-006 — Name Z–A

| Field | Value |
|---|---|
| Scenario IDs | TS-INV-005 |
| Requirement IDs | FR-INV-007 |
| Risk IDs | PR-005 |
| Priority | P2 |
| Test Design Technique | EP |
| Test Design Condition IDs | EG-003, EP-I01 |
| Test Data IDs / variations | TD-INV-001, TD-SORT-002, TD-SORT-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Yes — AUTO-006 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Record all product identities, names, descriptions, images and numeric prices; record current cart selection | Independent baseline and expected target order are available. |
| 2 | Select Name (A to Z) and verify its order differs from target | Opposite order is correct; if indistinguishable, document blocked transition. |
| 3 | Select Name (Z to A) | Correct alphabetical or numeric target order; equal-price tie order is unspecified. |
| 4 | Repeat opposite-to-target transition | Both orders remain correct; no missing or duplicated products, changed attributes or cart selections. |

#### TC-INV-007 — Price low to high

| Field | Value |
|---|---|
| Scenario IDs | TS-INV-006 |
| Requirement IDs | FR-INV-008 |
| Risk IDs | PR-005 |
| Priority | P2 |
| Test Design Technique | EP |
| Test Design Condition IDs | EG-003, EP-I02 |
| Test Data IDs / variations | TD-INV-001, TD-SORT-003, TD-SORT-004 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Yes — AUTO-007 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Record all product identities, names, descriptions, images and numeric prices; record current cart selection | Independent baseline and expected target order are available. |
| 2 | Select Price (high to low) and verify its order differs from target | Opposite order is correct; if indistinguishable, document blocked transition. |
| 3 | Select Price (low to high) | Correct alphabetical or numeric target order; equal-price tie order is unspecified. |
| 4 | Repeat opposite-to-target transition | Both orders remain correct; no missing or duplicated products, changed attributes or cart selections. |

#### TC-INV-008 — Price high to low

| Field | Value |
|---|---|
| Scenario IDs | TS-INV-006 |
| Requirement IDs | FR-INV-009 |
| Risk IDs | PR-005 |
| Priority | P2 |
| Test Design Technique | EP |
| Test Design Condition IDs | EG-003, EP-I02 |
| Test Data IDs / variations | TD-INV-001, TD-SORT-004, TD-SORT-003 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Yes — AUTO-007 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Record all product identities, names, descriptions, images and numeric prices; record current cart selection | Independent baseline and expected target order are available. |
| 2 | Select Price (low to high) and verify its order differs from target | Opposite order is correct; if indistinguishable, document blocked transition. |
| 3 | Select Price (high to low) | Correct alphabetical or numeric target order; equal-price tie order is unspecified. |
| 4 | Repeat opposite-to-target transition | Both orders remain correct; no missing or duplicated products, changed attributes or cart selections. |

### Shopping Cart

#### TC-CART-001 — Add from inventory

| Field | Value |
|---|---|
| Scenario IDs | TS-CART-001 |
| Requirement IDs | FR-CART-001, FR-CART-006 |
| Risk IDs | PR-006, PR-008 |
| Priority | P0 |
| Test Design Technique | ST, BVA |
| Test Design Condition IDs | BVA-001, BVA-002, ST-C01 |
| Test Data IDs / variations | TD-PROD-001; TD-CART-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Yes — AUTO-008 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Open cart, verify no product lines and no positive badge, then return to inventory | Initial cart is empty. |
| 2 | Click Add to cart on Backpack | Control changes to Remove and badge represents one selected product. |
| 3 | Open cart | Exactly the selected product appears with quantity one. |

#### TC-CART-002 — Add from details

| Field | Value |
|---|---|
| Scenario IDs | TS-CART-002 |
| Requirement IDs | FR-CART-002, FR-CART-006 |
| Risk IDs | PR-006, PR-008 |
| Priority | P1 |
| Test Design Technique | ST |
| Test Design Condition IDs | ST-C02 |
| Test Data IDs / variations | TD-PROD-002 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Open Bike Light details and click Add to cart | Control changes to Remove; badge represents one item. |
| 2 | Open cart | Bike Light appears once with quantity one. |

#### TC-CART-003 — Multiple distinct products and upper boundary

| Field | Value |
|---|---|
| Scenario IDs | TS-CART-003 |
| Requirement IDs | FR-CART-003, FR-CART-006, FR-CART-007 |
| Risk IDs | PR-006, PR-007, PR-008 |
| Priority | P0 |
| Test Design Technique | ST, BVA, EG |
| Test Design Condition IDs | BVA-003, BVA-004, BVA-006, EG-005, ST-C03, ST-C08 |
| Test Data IDs / variations | TD-PROD-001, TD-PROD-002; TD-CART-001; TD-CART-002, TD-INV-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Yes — AUTO-010 (partial) |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Capture all N product names, descriptions and prices; inspect empty cart | Independent baseline; zero selected products. |
| 2 | Add first product, then a second distinct product | Counts are one then two; selections match. |
| 3 | Add remaining products, inspecting N-1 and N when reachable | Exact distinct counts and badge; record overlapping boundaries. |
| 4 | Revisit selected product | Remove replaces Add; no duplicate selection. |
| 5 | Inspect every cart line against baseline | All N names, descriptions, prices and quantities of one match; no extra lines. |
| 6 | Remove and re-add one product twice, checking cart after each action | Counts alternate N-1 and N; correct identities, attributes, quantities and badge throughout. |

#### TC-CART-004 — Remove from inventory and details

| Field | Value |
|---|---|
| Scenario IDs | TS-CART-004 |
| Requirement IDs | FR-CART-004, FR-CART-006 |
| Risk IDs | PR-007, PR-008 |
| Priority | P1 |
| Test Design Technique | ST |
| Test Design Condition IDs | ST-C04 |
| Test Data IDs / variations | TD-PROD-001, TD-PROD-002 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Add both products | Badge equals two. |
| 2 | Remove Backpack from inventory | Backpack control returns to Add; badge equals one. |
| 3 | Open Bike Light details and remove it | Control returns to Add; no selected items remain. |
| 4 | Open cart | Neither product is present; badge does not indicate a positive count. |

#### TC-CART-005 — Remove from cart including last item

| Field | Value |
|---|---|
| Scenario IDs | TS-CART-005 |
| Requirement IDs | FR-CART-005, FR-CART-006 |
| Risk IDs | PR-007, PR-008 |
| Priority | P1 |
| Test Design Technique | ST, BVA, EG |
| Test Design Condition IDs | BVA-005, EG-005, ST-C05, ST-C06 |
| Test Data IDs / variations | TD-PROD-001, TD-PROD-002 |
| Preconditions | Fresh authenticated context; add TD-PROD-001 and TD-PROD-002; open cart. |
| Automation Candidate | Yes — AUTO-009 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Remove Backpack on cart page | Only Bike Light remains; badge equals one. |
| 2 | Remove Bike Light | Cart contains no product lines; badge does not indicate a positive count. |
| 3 | Return to inventory | Both products offer Add to cart. |
| 4 | Add Backpack, open cart and remove it; repeat twice | Each cycle moves from zero to one to zero without duplicates or stale badge. |

#### TC-CART-006 — Cart product information

| Field | Value |
|---|---|
| Scenario IDs | TS-CART-006 |
| Requirement IDs | FR-CART-007 |
| Risk IDs | PR-007 |
| Priority | P0 |
| Test Design Technique | Functional |
| Test Design Condition IDs | N/A — supplementary requirement verification |
| Test Data IDs / variations | TD-PROD-001, TD-PROD-002 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Yes — AUTO-010 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Record names, descriptions and prices; add both products | Selected product baseline is recorded. |
| 2 | Open cart | Exactly the two selected products appear. |
| 3 | Compare each line with baseline | Names, descriptions and prices match; each quantity equals one; no extra lines exist. |

#### TC-CART-007 — Cart persistence and Continue Shopping

| Field | Value |
|---|---|
| Scenario IDs | TS-CART-007 |
| Requirement IDs | FR-CART-008, FR-CART-009 |
| Risk IDs | PR-009 |
| Priority | P1 |
| Test Design Technique | ST, EG |
| Test Design Condition IDs | EG-004, ST-C07 |
| Test Data IDs / variations | TD-PROD-001, TD-PROD-002 |
| Preconditions | Fresh authenticated context; add TD-PROD-001 and TD-PROD-002; open cart. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Record cart contents and click Continue Shopping | Inventory opens; badge remains two. |
| 2 | Open a product detail page and return to inventory | Selection state remains unchanged. |
| 3 | Change sorting and reopen cart | Same two products, prices and quantities remain; badge equals two. |

#### TC-CART-008 — Navigate to checkout

| Field | Value |
|---|---|
| Scenario IDs | TS-CART-008 |
| Requirement IDs | FR-CART-010 |
| Risk IDs | PR-014 (related) |
| Priority | P0 |
| Test Design Technique | ST |
| Test Design Condition IDs | ST-O01 |
| Test Data IDs / variations | TD-PROD-001 |
| Preconditions | Fresh authenticated context; add TD-PROD-001 and open cart. |
| Automation Candidate | Yes — AUTO-013 (partial) |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Click Checkout | Checkout Information page opens. |
| 2 | Inspect page | Customer information fields and Continue/Cancel controls are available. |

### Checkout Information

#### TC-CHK-001 — Checkout fields

| Field | Value |
|---|---|
| Scenario IDs | TS-CHK-001 |
| Requirement IDs | FR-CHK-001 |
| Risk IDs | — |
| Priority | P0 |
| Test Design Technique | UI |
| Test Design Condition IDs | N/A — supplementary requirement verification |
| Test Data IDs / variations | TD-CHK-001 (field reference) |
| Preconditions | Fresh authenticated context; add TD-PROD-001, open cart and click Checkout. |
| Automation Candidate | Yes — AUTO-013 (partial) |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Inspect checkout form | First Name, Last Name and Postal Code inputs are present and identifiable. |
| 2 | Inspect available actions | Continue and Cancel are available. |

#### TC-CHK-002 — Missing first name and all empty variation

| Field | Value |
|---|---|
| Scenario IDs | TS-CHK-002 |
| Requirement IDs | FR-CHK-002, FR-CHK-005 |
| Risk IDs | PR-010, PR-019 |
| Priority | P1 |
| Test Design Technique | EP, DT |
| Test Design Condition IDs | C2, C8, EP-C01, ST-O02 |
| Test Data IDs / variations | TD-CHK-002, TD-CHK-005 |
| Preconditions | Fresh authenticated context; add TD-PROD-001, open cart and click Checkout. |
| Automation Candidate | Yes — AUTO-011 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Enter last name and postal code only; click Continue | First-name validation feedback appears; overview is not reached. |
| 2 | Start a fresh browser context, repeat checkout setup and submit all fields empty | Required-field feedback appears; overview is not reached; record message precedence. |

#### TC-CHK-003 — Missing last name

| Field | Value |
|---|---|
| Scenario IDs | TS-CHK-003 |
| Requirement IDs | FR-CHK-003, FR-CHK-005 |
| Risk IDs | PR-010, PR-019 |
| Priority | P1 |
| Test Design Technique | EP, DT |
| Test Design Condition IDs | C3, EP-C02, ST-O02 |
| Test Data IDs / variations | TD-CHK-003 |
| Preconditions | Fresh authenticated context; add TD-PROD-001, open cart and click Checkout. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Enter first name and postal code; leave last name empty; click Continue | Last-name validation feedback appears; overview is not reached. |

#### TC-CHK-004 — Missing postal code

| Field | Value |
|---|---|
| Scenario IDs | TS-CHK-004 |
| Requirement IDs | FR-CHK-004, FR-CHK-005 |
| Risk IDs | PR-010, PR-019 |
| Priority | P1 |
| Test Design Technique | EP, DT |
| Test Design Condition IDs | C4, EP-C03, ST-O02 |
| Test Data IDs / variations | TD-CHK-004 |
| Preconditions | Fresh authenticated context; add TD-PROD-001, open cart and click Checkout. |
| Automation Candidate | Yes — AUTO-012 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Enter first and last names; leave postal code empty; click Continue | Postal-code validation feedback appears; overview is not reached. |

#### TC-CHK-005 — Valid customer information

| Field | Value |
|---|---|
| Scenario IDs | TS-CHK-005 |
| Requirement IDs | FR-CHK-006 |
| Risk IDs | PR-011 |
| Priority | P0 |
| Test Design Technique | EP, DT |
| Test Design Condition IDs | C1, EP-C04, ST-O03 |
| Test Data IDs / variations | TD-CHK-001 |
| Preconditions | Fresh authenticated context; add TD-PROD-001, open cart and click Checkout. |
| Automation Candidate | Yes — AUTO-013 (partial) |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Enter Test, User and 700000; click Continue | Order Overview opens without required-field errors. |
| 2 | Inspect overview | Selected order items are displayed. |

#### TC-CHK-006 — Cancel checkout information

| Field | Value |
|---|---|
| Scenario IDs | TS-CHK-006 |
| Requirement IDs | FR-CHK-007 |
| Risk IDs | — |
| Priority | P2 |
| Test Design Technique | ST |
| Test Design Condition IDs | EG-010, ST-O04 |
| Test Data IDs / variations | TD-PROD-001 |
| Preconditions | Fresh authenticated context; add TD-PROD-001, open cart and click Checkout. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Click Cancel | Shopping Cart page opens. |
| 2 | Inspect cart | Previously selected product remains present (navigation consistency check). |
| 3 | Restart checkout and submit TD-CHK-001 | Information page opens and valid data reaches overview. |

### Order Overview

#### TC-ORD-001 — Order items and payment/shipping display

| Field | Value |
|---|---|
| Scenario IDs | TS-ORD-001, TS-ORD-002 |
| Requirement IDs | FR-ORD-001, FR-ORD-002, FR-ORD-003, FR-ORD-004 |
| Risk IDs | PR-012 |
| Priority | P0 |
| Test Design Technique | Functional |
| Test Design Condition IDs | CAL-004 |
| Test Data IDs / variations | TD-PROD-001, TD-PROD-002; TD-CHK-001 |
| Preconditions | Fresh authenticated context; add TD-PROD-001 and TD-PROD-002; record cart names, descriptions, prices and quantities; checkout with TD-CHK-001. |
| Automation Candidate | Yes — AUTO-013 (item checks only) |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Compare overview product lines against recorded cart baseline | Exactly selected products appear with matching names, descriptions, quantities and prices. |
| 2 | Inspect payment and shipping sections | Payment and shipping information is displayed; no real transaction or delivery is asserted. |

#### TC-ORD-002 — Subtotal, tax display and total

| Field | Value |
|---|---|
| Scenario IDs | TS-ORD-003 |
| Requirement IDs | FR-ORD-005, FR-ORD-006, FR-ORD-007 |
| Risk IDs | PR-013 |
| Priority | P0 |
| Test Design Technique | CAL, EG |
| Test Design Condition IDs | CAL-001, CAL-002, CAL-003, EG-011 |
| Test Data IDs / variations | TD-PROD-001 (A); TD-PROD-001 + TD-PROD-002 (B); both then remove TD-PROD-002 (C); TD-CHK-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Proposed extension — Extension: AUTO-013 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | For each A/B/C variation start fresh, capture listing prices and record intended selections with quantity one; in C remove Bike Light before checkout | Independent ledger reflects intended remaining products. |
| 2 | Inspect cart against ledger, then submit valid checkout data | Exact identities, prices and quantities of one; overview opens. |
| 3 | Compare overview lines against ledger and calculate subtotal in integer cents from listing prices and expected quantities | No extra or missing lines; displayed subtotal matches independent subtotal. |
| 4 | Record numeric displayed tax and calculate expected total in cents | Displayed total equals independent subtotal plus displayed tax; tax rate remains unverified. |
| 5 | Close context and repeat for next variation | Each variation has independent evidence and result. |

#### TC-ORD-003 — Cancel order overview

| Field | Value |
|---|---|
| Scenario IDs | TS-ORD-004 |
| Requirement IDs | FR-ORD-008 |
| Risk IDs | — |
| Priority | P2 |
| Test Design Technique | ST |
| Test Design Condition IDs | EG-010, ST-O05 |
| Test Data IDs / variations | TD-PROD-001; TD-CHK-001 |
| Preconditions | Fresh authenticated context; add TD-PROD-001; checkout with TD-CHK-001 and open overview. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Click Cancel on overview | Inventory page opens; order is not completed. |
| 2 | Inspect resulting page | No successful order confirmation is presented. |
| 3 | Restart checkout; record retained selections, normalize to one intended product if needed, and submit valid data | Checkout can be restarted and overview opens; unconfirmed cancellation persistence is observational. |

#### TC-ORD-004 — Complete order

| Field | Value |
|---|---|
| Scenario IDs | TS-ORD-005 |
| Requirement IDs | FR-ORD-009 |
| Risk IDs | PR-014 |
| Priority | P0 |
| Test Design Technique | ST, Use Case |
| Test Design Condition IDs | ST-O06 |
| Test Data IDs / variations | TD-PROD-001; TD-CHK-001 |
| Preconditions | Fresh authenticated context; add TD-PROD-001; checkout with TD-CHK-001 and open overview. |
| Automation Candidate | Yes — AUTO-013 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Click Finish once | Order completion succeeds and confirmation page opens. |
| 2 | Inspect result | Successful completion feedback is displayed. |

### Order Confirmation

#### TC-CONF-001 — Confirmation message and page

| Field | Value |
|---|---|
| Scenario IDs | TS-CONF-001 |
| Requirement IDs | FR-CONF-001, FR-CONF-002 |
| Risk IDs | PR-015, PR-014 (related) |
| Priority | P0 |
| Test Design Technique | Functional, ST |
| Test Design Condition IDs | ST-O06 |
| Test Data IDs / variations | TD-PROD-001; TD-CHK-001 |
| Preconditions | Fresh authenticated context; add TD-PROD-001; checkout with TD-CHK-001; click Finish once. |
| Automation Candidate | Yes — AUTO-013 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Inspect confirmation page after Finish | Order confirmation page is displayed with a meaningful success message. |
| 2 | Inspect navigation control | Back Home is available. |

#### TC-CONF-002 — Back Home and cart reset

| Field | Value |
|---|---|
| Scenario IDs | TS-CONF-002, TS-CONF-003 |
| Requirement IDs | FR-CONF-003, FR-CONF-004 |
| Risk IDs | PR-016 |
| Priority | P1 |
| Test Design Technique | ST |
| Test Design Condition IDs | ST-O07, ST-O08 |
| Test Data IDs / variations | TD-PROD-001; TD-CHK-001 |
| Preconditions | Fresh authenticated context; add TD-PROD-001; checkout with TD-CHK-001; click Finish once. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Click Back Home | Inventory opens. |
| 2 | Open cart | Completed order product is absent; no completed-order items remain. |
| 3 | Inspect badge | Badge does not indicate a positive count. |

### Session Management

#### TC-SESSION-001 — Successful logout

| Field | Value |
|---|---|
| Scenario IDs | TS-SESSION-001 |
| Requirement IDs | FR-SESSION-001, FR-SESSION-002, FR-SESSION-003 |
| Risk IDs | PR-017 |
| Priority | P0 |
| Test Design Technique | ST |
| Test Design Condition IDs | ST-S04 |
| Test Data IDs / variations | TD-AUTH-001; TD-URL-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Yes — AUTO-014 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Open navigation menu | Logout option is available. |
| 2 | Click Logout | Login page opens and authenticated session is terminated from the observable UI perspective. |
| 3 | Open one representative protected URL (TD-URL-001); record as manual session check only | Protected functionality is denied without re-authentication. |

#### TC-SESSION-002 — Protected URL after logout

| Field | Value |
|---|---|
| Scenario IDs | TS-SESSION-002 |
| Requirement IDs | FR-SESSION-004 |
| Risk IDs | PR-017 |
| Priority | P0 |
| Test Design Technique | ST, EG |
| Test Design Condition IDs | EG-013, ST-S05 |
| Test Data IDs / variations | TD-AUTH-001; TD-URL-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | Proposed extension — Extension: AUTO-014 |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Logout using menu | Login page opens. |
| 2 | In the same browser context open each protected URL directly | Each denies access to protected functionality; login or access-denied feedback appears. |

#### TC-SESSION-003 — Browser Back after logout

| Field | Value |
|---|---|
| Scenario IDs | TS-SESSION-002 |
| Requirement IDs | FR-SESSION-004 |
| Risk IDs | PR-017 |
| Priority | P0 |
| Test Design Technique | ST, EG |
| Test Design Condition IDs | EG-013, ST-S06 |
| Test Data IDs / variations | TD-AUTH-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Navigate to cart and return to inventory; logout | Login page opens with prior protected pages in browser history. |
| 2 | Use browser Back to revisit protected history | Protected functionality cannot be used without re-authentication. |
| 3 | Refresh any restored protected page and attempt a normal protected action if visible | Access remains denied; record any cached content separately. |

#### TC-SESSION-004 — Re-authentication

| Field | Value |
|---|---|
| Scenario IDs | TS-SESSION-003 |
| Requirement IDs | FR-SESSION-005 |
| Risk IDs | PR-017 |
| Priority | P1 |
| Test Design Technique | ST |
| Test Design Condition IDs | ST-S07 |
| Test Data IDs / variations | TD-AUTH-001 |
| Preconditions | Fresh context; log in with TD-AUTH-001; inventory open and cart empty. |
| Automation Candidate | No — manual baseline |
| Status | Not Run |
| Actual Result | Pending execution |
| Evidence / Defect ID | Pending execution |

| Step | Test action | Expected result |
|---:|---|---|
| 1 | Logout | Login page opens. |
| 2 | Enter valid credentials and click Login | Inventory opens and authenticated functionality is accessible again. Cart persistence across sessions is not asserted. |

## 4. Coverage and execution summary

| Module | Planned | Not Run |
|---|---:|---:|
| Authentication | 8 | 8 |
| Product Inventory | 8 | 8 |
| Shopping Cart | 8 | 8 |
| Checkout Information | 6 | 6 |
| Order Overview | 4 | 4 |
| Order Confirmation | 2 | 2 |
| Session Management | 4 | 4 |
| Total | 40 | 40 |

Priority distribution: P0: 16, P1: 17, P2: 7.

Design mapping: 52 functional requirements, 37 functional scenarios and 14 planned automation IDs. This is mapping coverage only, not execution or implemented automation coverage. Non-functional and exploratory coverage is tracked separately.

## 5. Revision history

| Version | Description |
|---|---|
| 1.0 | Initial detailed manual test case baseline |
| 1.1 | Address Day 03 review findings; preserve baseline IDs and execution scope |
