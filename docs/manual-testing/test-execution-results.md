# Manual Test Execution Results — SauceDemo

**Cycle 01 | Version 1.2 | Status: COMPLETED — 40/40 cases passed (reported run)**

## 1. Execution Summary

**All 40 baseline manual test cases passed in the reported 16 December 2026 run.** No functional defects were observed. This is a recorded run result, not release approval; environment deviations and evidence limitations remain.

| Planned | Pass | Fail | Blocked | Not Run | In Progress | N/A |
|---:|---:|---:|---:|---:|---:|---:|
| 40 | 40 | 0 | 0 | 0 | 0 | 0 |

- **Execution completion:** 40/40 (100%) · **Pass rate:** 100% (40/40).
- **Defects:** 0 functional defects observed in this run; not a guarantee of defect-free software.
- **Record-level progress:** 72 Pass, 1 conditional N/A, 0 Fail/Blocked/Not Run (73/73 accounted for). N/A is a reporting interpretation of the conditional restored-page checkpoint, not an additional executed test.
- **Design traceability:** 52 requirements, 37 scenarios, 23 test data IDs, 18 referenced risk IDs and 14 planned automation IDs remain mapped to the 40 cases. Pass results are manual UI outcomes, not independent requirement certification or automation execution.

| Module | Planned | Pass | Fail | Blocked | Not Run | In Progress | N/A |
|---|---:|---:|---:|---:|---:|---:|---:|
| Authentication | 8 | 8 | 0 | 0 | 0 | 0 | 0 |
| Inventory | 8 | 8 | 0 | 0 | 0 | 0 | 0 |
| Cart | 8 | 8 | 0 | 0 | 0 | 0 | 0 |
| Checkout | 6 | 6 | 0 | 0 | 0 | 0 | 0 |
| Order overview | 4 | 4 | 0 | 0 | 0 | 0 | 0 |
| Confirmation | 2 | 2 | 0 | 0 | 0 | 0 | 0 |
| Session | 4 | 4 | 0 | 0 | 0 | 0 | 0 |

**Priority:** P0 16/16 Pass · P1 17/17 Pass · P2 7/7 Pass.

## 2. Execution Context

| Field | Value |
|---|---|
| Document / cycle | TER-SAUCE-001 / C01 |
| Application | [SauceDemo](https://www.saucedemo.com/) — public demo |
| Baseline | [Test cases v1.1](test-cases.md) · [Execution checklist v1.0](test-execution-checklist.md) |
| Readiness / smoke | Formal readiness sign-off not included in the supplied run report; see execution checklist |
| Environment | ENV-C01-01 — ChatGPT in-app browser on macOS 13.7.8; browser version, application build and viewport not reported |
| Test date / timezone / tester | 16 December 2026 · Asia/Ho_Chi_Minh · Tester name not reported; browser-driven UI checks and visual inspection |
| Repository revision | Not reported |
| Scope | 40 functional manual cases; exploratory and smoke checks tracked separately |
| Execution source | `test-execution-results-2026-12-16.md` (supplied report; source of all recorded actual results) |

**Environment deviation:** Desktop Chrome and fresh independent browser contexts specified in the plan were unavailable. One tab was reused; cases/independent variations started from a reloaded login or signed-out state. Authenticated cases used fresh login and verified an empty cart, using Reset App State when needed. Session continuity checks preserved tab and history. Initial login/checkout setup automation timeouts cleared on retry. Independence is therefore limited to the reported reset procedure; rerun in the planned environment if required for acceptance.

**Evidence:** “Run notes” refers to the uploaded textual execution report and its inventory, route and totals tables. No screenshot files or repository evidence paths were supplied, so none are claimed or linked. Defect ID N/A means none observed in this run.

## 3. Test Execution Results

Results are ordered by baseline priority (not claimed chronological execution order). Use the linked test cases for full preconditions, steps, test data and exact assertions. Expected results are concise summaries; actual results are transcribed from the supplied report.

| Test Case ID | Priority | Status | Expected result | Actual result | Evidence | Defect ID |
|---|---|---|---|---|---|---|
| TC-AUTH-001 | P0 | Pass | Valid login opens inventory; password masked. | Valid credentials were accepted, the password field used password input, and the inventory opened. | Run notes | N/A |
| TC-AUTH-008 | P0 | Pass | All six protected routes deny guest access. | Each of the six guest routes returned to login with access-denied feedback. See Appendix A. | Run notes / routes (Appendix A) | N/A |
| TC-INV-001 | P0 | Pass | Non-empty, selectable product listing; no blocking error. | Six selectable products were visible without a listing error. | Run notes | N/A |
| TC-CART-001 | P0 | Pass | Empty cart → Backpack added once; Remove control and badge 1. | Empty cart advanced to Backpack ×1 with badge 1 and a Remove control. | Run notes | N/A |
| TC-CART-003 | P0 | Pass | Distinct counts 0, 1, 2, N−1, N; exact item attributes, qty and badge; no duplicates. | Verified counts 0, 1, 2, 5 and 6. The selected Backpack detail offered Remove. Two 6 → 5 → 6 cycles matched expected names, descriptions, prices, quantities and badges after each action. | Run notes | N/A |
| TC-CART-006 | P0 | Pass | Exactly two selected products; name, description, price and qty match. | Backpack and Bike Light cart lines matched inventory names, descriptions and prices, with quantity 1 each. | Run notes | N/A |
| TC-CART-008 | P0 | Pass | Checkout information page opens with fields and Continue/Cancel. | Checkout opened `/checkout-step-one.html` with all three inputs and the Continue and Cancel controls. | Run notes | N/A |
| TC-CHK-001 | P0 | Pass | First Name, Last Name, Postal Code and Continue/Cancel available. | First Name, Last Name, Zip/Postal Code, Continue and Cancel were visible. | Run notes | N/A |
| TC-CHK-005 | P0 | Pass | Valid data reaches overview with selected items. | Valid fictional customer data opened the overview with Backpack ×1. | Run notes | N/A |
| TC-ORD-001 | P0 | Pass | Overview matches selected cart items; payment and shipping information present. | Both overview lines matched the cart. Payment displayed SauceCard #31337 and shipping displayed Free Pony Express Delivery. | Run notes | N/A |
| TC-ORD-002 | P0 | Pass | Single, multiple and removed-item calculations match independent ledger; total = subtotal + displayed tax. | All three variations matched the independent subtotal and subtotal plus displayed tax, calculated in cents. See Appendix A. | Run notes / Appendix A | N/A |
| TC-ORD-004 | P0 | Pass | Finish opens successful order confirmation. | Finish opened `/checkout-complete.html` with “Thank you for your order!” | Run notes | N/A |
| TC-CONF-001 | P0 | Pass | Meaningful confirmation message and Back Home control present. | Confirmation displayed “Thank you for your order!” and offered Back Home. | Run notes | N/A |
| TC-SESSION-001 | P0 | Pass | Logout terminates UI session; representative protected route denied. | Logout was available and returned to login. Direct access to `/inventory.html` was denied afterward. | Run notes | N/A |
| TC-SESSION-002 | P0 | Pass | Logout succeeds; all six protected URLs deny access. | All six routes were denied in the same tab after logout. See Appendix A. | Run notes / routes (Appendix A) | N/A |
| TC-SESSION-003 | P0 | Pass | Browser Back and refresh cannot restore protected functionality. | Browser Back after logout returned to login with inventory access-denied feedback. No protected controls were restored. | Run notes | N/A |
| TC-AUTH-002 | P1 | Pass | Invalid username rejected with meaningful error; inventory inaccessible. | Invalid username was rejected with “Username and password do not match any user in this service.” | Run notes | N/A |
| TC-AUTH-003 | P1 | Pass | Invalid password rejected with error; login page remains. | Invalid password was rejected with the same invalid-credentials message. | Run notes | N/A |
| TC-AUTH-004 | P1 | Pass | Locked account rejected with lockout feedback. | Login was rejected with “Sorry, this user has been locked out.” | Run notes | N/A |
| TC-AUTH-005 | P1 | Pass | Missing username / both fields empty rejected with required-field feedback. | Both variations stayed on login. TD-AUTH-005 (empty username) and TD-AUTH-007 (both empty) each displayed “Username is required.” | Run notes | N/A |
| TC-AUTH-006 | P1 | Pass | Missing password rejected with required-field feedback. | Empty password displayed “Password is required” and blocked login. | Run notes | N/A |
| TC-AUTH-007 | P1 | Pass | Password masked; input type is password. | Visual inspection showed masking bullets. The input type was `password`. | Run notes | N/A |
| TC-INV-002 | P1 | Pass | All product cards show correct name, image, description and readable price. | All six cards had a name, description, loaded image and readable price. The three named variations were also checked individually. See Appendix A. | Run notes / Appendix A | N/A |
| TC-INV-003 | P1 | Pass | Detail page matches selected product's listing attributes. | Names, descriptions, images and prices agreed across inventory and details for all three variations. See Appendix A. | Run notes / Appendix A | N/A |
| TC-CART-002 | P1 | Pass | Bike Light added from details exactly once; Remove and badge 1. | Bike Light detail added one cart line at quantity 1. Remove replaced Add and the badge read 1. | Run notes | N/A |
| TC-CART-004 | P1 | Pass | Remove from inventory and details; cart becomes empty; controls reset. | Removed Backpack from inventory and Bike Light from details. Both controls reverted to Add, the badge dropped from 2 to 1 to 0, and the cart was empty. | Run notes | N/A |
| TC-CART-005 | P1 | Pass | Remove items from cart; repeated add/remove resets count and controls. | Removing Backpack left Bike Light and badge 1. Removing Bike Light emptied the cart and restored Add controls in inventory. Repeated add/remove cycles had exact quantities and no stale badge. | Run notes | N/A |
| TC-CART-007 | P1 | Pass | Continue Shopping, details and sorting preserve selected products and badge. | Both selections, prices, quantities and badge 2 persisted through Continue Shopping, detail navigation and sorting. | Run notes | N/A |
| TC-CHK-002 | P1 | Pass | Missing first name / all fields empty rejected; overview not reached. | TD-CHK-002 (first name empty) and TD-CHK-005 (all empty) each displayed “First Name is required” and stayed on the information page. | Run notes | N/A |
| TC-CHK-003 | P1 | Pass | Missing last name rejected; overview not reached. | Empty last name displayed “Last Name is required” and blocked the overview. | Run notes | N/A |
| TC-CHK-004 | P1 | Pass | Missing postal code rejected; overview not reached. | Empty postal code displayed “Postal Code is required” and blocked the overview. | Run notes | N/A |
| TC-CONF-002 | P1 | Pass | Back Home returns to inventory; completed items absent; no positive badge. | Back Home returned to inventory. The cart then showed zero product lines and no positive badge. | Run notes | N/A |
| TC-SESSION-004 | P1 | Pass | Logout then valid login restores authenticated access. | Valid credentials reopened inventory after logout. | Run notes | N/A |
| TC-INV-004 | P2 | Pass | Back to products returns to inventory. | Back to products on the Backpack detail page returned to `/inventory.html`. | Run notes | N/A |
| TC-INV-005 | P2 | Pass | Name Z–A → A–Z sorts correctly twice; products unchanged. | Two Z–A to A–Z transitions passed. A–Z order was Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Red T-Shirt. Product attributes and cart state stayed consistent. | Run notes | N/A |
| TC-INV-006 | P2 | Pass | Name A–Z → Z–A sorts correctly twice; products unchanged. | Two A–Z to Z–A transitions passed. Z–A order was Red T-Shirt, Onesie, Fleece Jacket, Bolt T-Shirt, Bike Light, Backpack. Product attributes and cart state stayed consistent. | Run notes | N/A |
| TC-INV-007 | P2 | Pass | Price descending to ascending transition works twice; products unchanged. | Two high-to-low to low-to-high transitions passed. Ascending prices were $7.99, $9.99, $15.99, $15.99, $29.99, $49.99. Product attributes and cart state stayed consistent. | Run notes | N/A |
| TC-INV-008 | P2 | Pass | Price ascending to descending transition works twice; products unchanged. | Two low-to-high to high-to-low transitions passed. Descending prices were $49.99, $29.99, $15.99, $15.99, $9.99, $7.99. Product attributes and cart state stayed consistent. | Run notes | N/A |
| TC-CHK-006 | P2 | Pass | Cancel returns to cart; item retained; checkout can restart. | Cancel returned to cart with Backpack ×1. Restarting checkout reached the overview. | Run notes | N/A |
| TC-ORD-003 | P2 | Pass | Cancel returns to inventory without completion; checkout can restart. | Cancel returned to inventory without confirmation. Backpack remained selected, and restarting checkout reached the overview. | Run notes | N/A |

**Reading the results:** The main table contains all 40 reported case verdicts. Appendix A breaks down the 15 multi-record cases; each of the other 25 cases has one R01 record here. Grouped reported observations are attributed to the source rather than presented as separately captured screenshots.

## 4. Defects, Blockers and Retests

No functional defects or formal defect retests were reported. The transient login/checkout setup timeouts cleared on retry and are noted as execution deviations, not confirmed product defects.

| Issue / Defect ID | Case / record | Type | Summary / impact | Status | Evidence |
|---|---|---|---|---|---|
| N/A | Login/checkout setup | Execution observation | Initial automation timeouts cleared on retry | Resolved during run | Run notes |

Preserve original attempts. Append retests with execution ID, related defect, actual result, status, evidence, environment and timestamp. Update the current case result using the latest valid attempt.

## 5. Result Rules

- **Pass:** all required assertions and applicable checkpoints pass. **Fail:** any confirmed expected/actual mismatch. **Blocked:** dependency or environment prevents completion, with no confirmed failure. **Not Run:** no execution started. **In Progress:** partially executed, without a confirmed fail/blocker. **N/A:** reviewed non-applicability; document why.
- Roll-up precedence: Fail → Blocked → Pass (all applicable checkpoints passed) → N/A (all reviewed N/A) → Not Run (all unstarted) → In Progress. A missing required checkpoint prevents Pass.
- Metrics use 40 unique cases: completion = (Pass + Fail) / 40; pass rate = Pass / (Pass + Fail), N/A when no verdicts. Reconcile all status counts and update the module/priority totals after each session.
- Confirm readiness before execution; reset between independent variations and preserve context for sequential checkpoints. Verify actual inventory and URLs. Use fictional customer data and public demo credentials only.
- Capture P0 passes, failures, blockers where possible and retests; recommended for other passes. Example pattern (not an existing file): `evidence/manual-testing/test-execution/<TC-ID>_C01_Rnn_A01_<STATUS>_01.png`.
- Execution ID: `C01-<TC-ID>-Rnn-A01` for the first attempt; A02 onward for retests. Record dates, tester and environment in Section 2; note any per-record variation or deviation alongside the actual result.

## Appendix A — Required Variations / Checkpoints

15 multi-record cases (48 rows below) plus 25 single-record cases in the main table reconcile to 73 planned records. Fresh = logical reset before the variation (same tab reused); Same = keep the current workflow/context. Passed checkpoints reflect the supplied grouped observations. TC-SESSION-003/R02 is conditionally N/A because no protected page was restored; no separate refresh/action result was reported. Its case remains Pass. Refer to the source test case for exact steps and data IDs.

| Case / Record | Variation or checkpoint — expected result | Status | Actual result | Evidence / Defect |
|---|---|---|---|---|
| TC-AUTH-008 / R01 | Fresh: Open /inventory.html → access denied. | Pass | /inventory.html returned to / with login-required feedback. | Run notes / N/A |
| TC-AUTH-008 / R02 | Fresh: Open /inventory-item.html?id=4 (verify actual detail route) → access denied. | Pass | /inventory-item.html?id=4 returned to / with login-required feedback. | Run notes / N/A |
| TC-AUTH-008 / R03 | Fresh: Open /cart.html → access denied. | Pass | /cart.html returned to / with login-required feedback. | Run notes / N/A |
| TC-AUTH-008 / R04 | Fresh: Open /checkout-step-one.html → access denied. | Pass | /checkout-step-one.html returned to / with login-required feedback. | Run notes / N/A |
| TC-AUTH-008 / R05 | Fresh: Open /checkout-step-two.html → access denied. | Pass | /checkout-step-two.html returned to / with login-required feedback. | Run notes / N/A |
| TC-AUTH-008 / R06 | Fresh: Open /checkout-complete.html → access denied. | Pass | /checkout-complete.html returned to / with login-required feedback. | Run notes / N/A |
| TC-CART-003 / R01 | Same: Capture all N names, descriptions and prices; initial cart has zero selected products. | Pass | Six products observed; initial cart count 0. Listing data recorded in the source inventory table. | Run notes / N/A |
| TC-CART-003 / R02 | Same: After first and second distinct selections, counts are one and two; identities match. | Pass | Counts advanced to 1 and 2 for distinct selections; selected items matched. | Run notes / N/A |
| TC-CART-003 / R03 | Same: Inspect N−1 and N when reachable; exact distinct counts and badge. Record overlapping boundaries. | Pass | Counts 5 and 6 were verified (N = 6). | Run notes / N/A |
| TC-CART-003 / R04 | Same: Selected control is Remove, no duplicate; all N names, descriptions, prices and quantities of one match; no extra lines. | Pass | Backpack detail displayed Remove; the source reports matching item names, descriptions, prices and quantities across the full-cart cycles. | Run notes / N/A |
| TC-CART-003 / R05 | Same: Remove and re-add one product; verify cart after each action, N−1 then N, correct identities, attributes, quantity and badge. | Pass | First 6 → 5 → 6 cycle matched names, descriptions, prices, quantities and badges. | Run notes / N/A |
| TC-CART-003 / R06 | Same: Repeat remove/re-add; verify cart after each action, N−1 then N with no duplicates or stale state. | Pass | Second 6 → 5 → 6 cycle matched names, descriptions, prices, quantities and badges. | Run notes / N/A |
| TC-ORD-002 / R01 | Fresh: Backpack only: ledger, cart and overview match; independent subtotal and total correct. | Pass | A — Backpack ×1: subtotal $29.99; displayed tax $2.40; total $32.39. Independent cents calculation matched. | Run notes / N/A |
| TC-ORD-002 / R02 | Fresh: Backpack + Bike Light: both qty 1; ledger and arithmetic match. | Pass | B — Backpack + Bike Light: subtotal $39.98; displayed tax $3.20; total $43.18. Independent cents calculation matched. | Run notes / N/A |
| TC-ORD-002 / R03 | Fresh: Remove Bike Light before checkout: Backpack only; recalculate subtotal and total. | Pass | C — Bike Light removed; Backpack ×1: subtotal $29.99; displayed tax $2.40; total $32.39. Recalculation matched. | Run notes / N/A |
| TC-SESSION-002 / R01 | Same: Logout using menu; login page opens. | Pass | Logout completed before the same-tab protected-route checks. | Run notes / N/A |
| TC-SESSION-002 / R02 | Same: Open /inventory.html → access denied. | Pass | /inventory.html returned to / with login-required feedback after logout. | Run notes / N/A |
| TC-SESSION-002 / R03 | Same: Open /inventory-item.html?id=4 (verify actual detail route) → access denied. | Pass | /inventory-item.html?id=4 returned to / with login-required feedback after logout. | Run notes / N/A |
| TC-SESSION-002 / R04 | Same: Open /cart.html → access denied. | Pass | /cart.html returned to / with login-required feedback after logout. | Run notes / N/A |
| TC-SESSION-002 / R05 | Same: Open /checkout-step-one.html → access denied. | Pass | /checkout-step-one.html returned to / with login-required feedback after logout. | Run notes / N/A |
| TC-SESSION-002 / R06 | Same: Open /checkout-step-two.html → access denied. | Pass | /checkout-step-two.html returned to / with login-required feedback after logout. | Run notes / N/A |
| TC-SESSION-002 / R07 | Same: Open /checkout-complete.html → access denied. | Pass | /checkout-complete.html returned to / with login-required feedback after logout. | Run notes / N/A |
| TC-SESSION-003 / R01 | Same: Cart and inventory history exists; logout; login page opens; Back does not enable protected functionality. | Pass | Browser Back returned to login with inventory access-denied feedback; no protected controls were restored. | Run notes / N/A |
| TC-SESSION-003 / R02 | Same: Refresh any restored page and attempt normal protected action if visible. Access remains denied; record cached content separately. | N/A | Conditional restored-page check: Back returned directly to login, with no protected controls restored. A separate refresh/action is not reported. | Run notes / N/A |
| TC-AUTH-005 / R01 | Fresh: Submit with username empty and valid password. Username-required feedback; login blocked. | Pass | TD-AUTH-005: “Username is required”; stayed on login. | Run notes / N/A |
| TC-AUTH-005 / R02 | Fresh: Submit both fields empty. Required-field feedback; login blocked. Record message order without assuming precedence. | Pass | TD-AUTH-007: “Username is required”; stayed on login; observed first validation message recorded. | Run notes / N/A |
| TC-INV-002 / R01 | Shared: TD-PROD-001: name, image, description, readable price correct. | Pass | Backpack: $29.99; name, description, loaded image and readable price passed. | Run notes / N/A |
| TC-INV-002 / R02 | Shared: TD-PROD-002: name, image, description, readable price correct. | Pass | Bike Light: $9.99; card attributes passed. | Run notes / N/A |
| TC-INV-002 / R03 | Shared: TD-PROD-003: name, image, description, readable price correct. | Pass | Bolt T-Shirt: $15.99; card attributes passed. | Run notes / N/A |
| TC-INV-002 / R04 | Shared: All remaining products: verify card attributes; log each individually (review N/A only if none). | Pass | Fleece Jacket ($49.99), Onesie ($7.99) and Red T-Shirt ($15.99): all remaining cards passed. | Run notes / N/A |
| TC-INV-003 / R01 | Fresh: TD-PROD-001: listing and detail name, description, price and image identity match. | Pass | Backpack, /inventory-item.html?id=4, $29.99: listing/detail name, description, image and price matched. | Run notes / N/A |
| TC-INV-003 / R02 | Fresh: TD-PROD-002: listing and detail name, description, price and image identity match. | Pass | Bike Light, /inventory-item.html?id=0, $9.99: listing/detail attributes matched. | Run notes / N/A |
| TC-INV-003 / R03 | Fresh: TD-PROD-003: listing and detail name, description, price and image identity match. | Pass | Bolt T-Shirt, /inventory-item.html?id=1, $15.99: listing/detail attributes matched. | Run notes / N/A |
| TC-CART-004 / R01 | Same: Add both (badge two); remove Backpack from inventory, control Add and badge one. | Pass | Removed Backpack from inventory; Add restored and badge decreased from 2 to 1. | Run notes / N/A |
| TC-CART-004 / R02 | Same: Remove Bike Light from details; control Add; no selected products or positive badge; neither item in cart. | Pass | Removed Bike Light from details; Add restored, badge reached 0 and cart was empty. | Run notes / N/A |
| TC-CART-005 / R01 | Same: Remove Backpack (only Bike Light, badge one), remove Bike Light (zero); both inventory controls Add. | Pass | Removed Backpack, leaving Bike Light and badge 1; removing Bike Light emptied cart and restored Add controls. | Run notes / N/A |
| TC-CART-005 / R02 | Same: Add Backpack, open cart, remove; zero→one→zero; no duplicate or stale badge. | Pass | First repeated add/remove cycle had exact quantities and no stale badge (reported). | Run notes / N/A |
| TC-CART-005 / R03 | Same: Repeat zero→one→zero sequence; no duplicates or stale badge. | Pass | Second repeated add/remove cycle had exact quantities and no stale badge (reported). | Run notes / N/A |
| TC-CHK-002 / R01 | Fresh: Enter last name and postal code only; first-name feedback; overview not reached. | Pass | TD-CHK-002: “First Name is required”; stayed on information page. | Run notes / N/A |
| TC-CHK-002 / R02 | Fresh: Submit all fields empty; required-field feedback; overview not reached; record precedence. | Pass | TD-CHK-005: “First Name is required”; stayed on information page; observed first validation message recorded. | Run notes / N/A |
| TC-INV-005 / R01 | Same: Establish correct opposite order, then verify full Name A–Z order; blocked if indistinguishable. | Pass | First transition passed; reported target order: Backpack → Bike Light → Bolt T-Shirt → Fleece Jacket → Onesie → Red T-Shirt. | Run notes / N/A |
| TC-INV-005 / R02 | Same: Repeat transition to Name A–Z; no missing/duplicate products or changed attributes/cart. | Pass | Second transition passed; product attributes and cart state remained consistent. | Run notes / N/A |
| TC-INV-006 / R01 | Same: Establish correct opposite order, then verify full Name Z–A order; blocked if indistinguishable. | Pass | First transition passed; reported target order: Red T-Shirt → Onesie → Fleece Jacket → Bolt T-Shirt → Bike Light → Backpack. | Run notes / N/A |
| TC-INV-006 / R02 | Same: Repeat transition to Name Z–A; no missing/duplicate products or changed attributes/cart. | Pass | Second transition passed; product attributes and cart state remained consistent. | Run notes / N/A |
| TC-INV-007 / R01 | Same: Establish correct opposite order, then verify full Price low to high order; blocked if indistinguishable. | Pass | First transition passed; reported target order: $7.99, $9.99, $15.99, $15.99, $29.99, $49.99. | Run notes / N/A |
| TC-INV-007 / R02 | Same: Repeat transition to Price low to high; no missing/duplicate products or changed attributes/cart. | Pass | Second transition passed; product attributes and cart state remained consistent. | Run notes / N/A |
| TC-INV-008 / R01 | Same: Establish correct opposite order, then verify full Price high to low order; blocked if indistinguishable. | Pass | First transition passed; reported target order: $49.99, $29.99, $15.99, $15.99, $9.99, $7.99. | Run notes / N/A |
| TC-INV-008 / R02 | Same: Repeat transition to Price high to low; no missing/duplicate products or changed attributes/cart. | Pass | Second transition passed; product attributes and cart state remained consistent. | Run notes / N/A |

**Calculation checkpoint (TC-ORD-002):** the three reported variations matched independently calculated subtotals and totals in cents using displayed tax. The tax rate itself was outside the assertion. No screenshots were supplied. For sort cases, the report confirms repeated transitions and unchanged attributes/cart state. Protected product routes were checked using the reported actual IDs.

## Appendix B — Traceability Reference

Baseline mappings are unchanged from `test-cases.md` v1.1. This table is for traceability only; data values, full assertions and preconditions remain in that source. Planned automation is not executed automation. A dash in Risk IDs denotes no explicit risk mapping.

| Test Case ID | Scenario IDs | Requirement IDs | Risk IDs | Test Data IDs / variations | Automation Candidate |
|---|---|---|---|---|---|
| TC-AUTH-001 | TS-AUTH-001 | FR-AUTH-001, FR-AUTH-002 | PR-001 | TD-AUTH-001 | Yes — AUTO-001 |
| TC-AUTH-008 | TS-AUTH-006 | FR-AUTH-008 | PR-002 | TD-AUTH-001 (not submitted); TD-URL-001 | No — manual baseline |
| TC-INV-001 | TS-INV-001 | FR-INV-001 | — | TD-AUTH-001 | Yes — AUTO-005 |
| TC-CART-001 | TS-CART-001 | FR-CART-001, FR-CART-006 | PR-006, PR-008 | TD-PROD-001; TD-CART-001 | Yes — AUTO-008 |
| TC-CART-003 | TS-CART-003 | FR-CART-003, FR-CART-006, FR-CART-007 | PR-006, PR-007, PR-008 | TD-PROD-001, TD-PROD-002; TD-CART-001; TD-CART-002, TD-INV-001 | Yes — AUTO-010 (partial) |
| TC-CART-006 | TS-CART-006 | FR-CART-007 | PR-007 | TD-PROD-001, TD-PROD-002 | Yes — AUTO-010 |
| TC-CART-008 | TS-CART-008 | FR-CART-010 | PR-014 (related) | TD-PROD-001 | Yes — AUTO-013 (partial) |
| TC-CHK-001 | TS-CHK-001 | FR-CHK-001 | — | TD-CHK-001 (field reference) | Yes — AUTO-013 (partial) |
| TC-CHK-005 | TS-CHK-005 | FR-CHK-006 | PR-011 | TD-CHK-001 | Yes — AUTO-013 (partial) |
| TC-ORD-001 | TS-ORD-001, TS-ORD-002 | FR-ORD-001, FR-ORD-002, FR-ORD-003, FR-ORD-004 | PR-012 | TD-PROD-001, TD-PROD-002; TD-CHK-001 | Yes — AUTO-013 (item checks only) |
| TC-ORD-002 | TS-ORD-003 | FR-ORD-005, FR-ORD-006, FR-ORD-007 | PR-013 | TD-PROD-001 (A); TD-PROD-001 + TD-PROD-002 (B); both then remove TD-PROD-002 (C); TD-CHK-001 | Proposed extension — Extension: AUTO-013 |
| TC-ORD-004 | TS-ORD-005 | FR-ORD-009 | PR-014 | TD-PROD-001; TD-CHK-001 | Yes — AUTO-013 |
| TC-CONF-001 | TS-CONF-001 | FR-CONF-001, FR-CONF-002 | PR-015, PR-014 (related) | TD-PROD-001; TD-CHK-001 | Yes — AUTO-013 |
| TC-SESSION-001 | TS-SESSION-001 | FR-SESSION-001, FR-SESSION-002, FR-SESSION-003 | PR-017 | TD-AUTH-001; TD-URL-001 | Yes — AUTO-014 |
| TC-SESSION-002 | TS-SESSION-002 | FR-SESSION-004 | PR-017 | TD-AUTH-001; TD-URL-001 | Proposed extension — Extension: AUTO-014 |
| TC-SESSION-003 | TS-SESSION-002 | FR-SESSION-004 | PR-017 | TD-AUTH-001 | No — manual baseline |
| TC-AUTH-002 | TS-AUTH-002 | FR-AUTH-003 | PR-002 | TD-AUTH-003 | No — manual baseline |
| TC-AUTH-003 | TS-AUTH-002 | FR-AUTH-003 | PR-002 | TD-AUTH-004 | Yes — AUTO-002 |
| TC-AUTH-004 | TS-AUTH-003 | FR-AUTH-004 | PR-002 | TD-AUTH-002 | Yes — AUTO-003 |
| TC-AUTH-005 | TS-AUTH-004 | FR-AUTH-005, FR-AUTH-006 | PR-003 | TD-AUTH-005, TD-AUTH-007 | Yes — AUTO-004 (shared) |
| TC-AUTH-006 | TS-AUTH-004 | FR-AUTH-006 | PR-003 | TD-AUTH-006 | Yes — AUTO-004 (shared) |
| TC-AUTH-007 | TS-AUTH-005 | FR-AUTH-007 | — | TD-AUTH-001 | No — manual baseline |
| TC-INV-002 | TS-INV-002 | FR-INV-002 | PR-004 | TD-PROD-001 to TD-PROD-003; TD-INV-001 | Yes — AUTO-005 (partial) |
| TC-INV-003 | TS-INV-003 | FR-INV-003, FR-INV-004 | PR-004 | TD-PROD-001 to TD-PROD-003 | No — manual baseline |
| TC-CART-002 | TS-CART-002 | FR-CART-002, FR-CART-006 | PR-006, PR-008 | TD-PROD-002 | No — manual baseline |
| TC-CART-004 | TS-CART-004 | FR-CART-004, FR-CART-006 | PR-007, PR-008 | TD-PROD-001, TD-PROD-002 | No — manual baseline |
| TC-CART-005 | TS-CART-005 | FR-CART-005, FR-CART-006 | PR-007, PR-008 | TD-PROD-001, TD-PROD-002 | Yes — AUTO-009 |
| TC-CART-007 | TS-CART-007 | FR-CART-008, FR-CART-009 | PR-009 | TD-PROD-001, TD-PROD-002 | No — manual baseline |
| TC-CHK-002 | TS-CHK-002 | FR-CHK-002, FR-CHK-005 | PR-010, PR-019 | TD-CHK-002, TD-CHK-005 | Yes — AUTO-011 |
| TC-CHK-003 | TS-CHK-003 | FR-CHK-003, FR-CHK-005 | PR-010, PR-019 | TD-CHK-003 | No — manual baseline |
| TC-CHK-004 | TS-CHK-004 | FR-CHK-004, FR-CHK-005 | PR-010, PR-019 | TD-CHK-004 | Yes — AUTO-012 |
| TC-CONF-002 | TS-CONF-002, TS-CONF-003 | FR-CONF-003, FR-CONF-004 | PR-016 | TD-PROD-001; TD-CHK-001 | No — manual baseline |
| TC-SESSION-004 | TS-SESSION-003 | FR-SESSION-005 | PR-017 | TD-AUTH-001 | No — manual baseline |
| TC-INV-004 | TS-INV-004 | FR-INV-005 | — | TD-PROD-001 | No — manual baseline |
| TC-INV-005 | TS-INV-005 | FR-INV-006 | PR-005 | TD-INV-001, TD-SORT-001, TD-SORT-002 | Yes — AUTO-006 |
| TC-INV-006 | TS-INV-005 | FR-INV-007 | PR-005 | TD-INV-001, TD-SORT-002, TD-SORT-001 | Yes — AUTO-006 |
| TC-INV-007 | TS-INV-006 | FR-INV-008 | PR-005 | TD-INV-001, TD-SORT-003, TD-SORT-004 | Yes — AUTO-007 |
| TC-INV-008 | TS-INV-006 | FR-INV-009 | PR-005 | TD-INV-001, TD-SORT-004, TD-SORT-003 | Yes — AUTO-007 |
| TC-CHK-006 | TS-CHK-006 | FR-CHK-007 | — | TD-PROD-001 | No — manual baseline |
| TC-ORD-003 | TS-ORD-004 | FR-ORD-008 | — | TD-PROD-001; TD-CHK-001 | No — manual baseline |

**Revision:** v1.2 — populated the concise v1.1 report from the supplied 16 December 2026 execution results; retained all baseline case IDs, expected results, priorities, record IDs and traceability mappings. No additional application execution or evidence was created.
