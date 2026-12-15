# Software Requirements Specification — SauceDemo

## 1. Document Information

| Field | Description |
|---|---|
| Project Name | Senior QA Engineer Portfolio |
| Application | SauceDemo |
| Application URL | https://www.saucedemo.com/ |
| Application Type | E-commerce Web Application |
| Author | Tram Tran |
| Role | Quality Control Engineer |
| Document Version | 1.0 |
| Document Status | Draft |
| Requirement Source | Application exploration and inferred business rules |

## 2. Purpose

This document defines the functional and non-functional requirements of the SauceDemo e-commerce application.

The requirements serve as the foundation for:

- Test strategy and test planning.
- Test scenario and test case design.
- Risk-based testing.
- Manual test execution.
- Playwright automation testing.
- Requirement traceability.
- Test coverage analysis.
- Release readiness assessment.

## 3. Application Overview

SauceDemo is a demonstration e-commerce web application that allows users to authenticate, browse products, manage shopping carts, and complete a simulated checkout process.

The application provides multiple test accounts to support different testing scenarios.

## 4. Business Objectives

- Provide a secure and reliable login experience.
- Allow users to browse and sort available products.
- Allow users to manage products in their shopping carts.
- Provide an accurate and consistent checkout process.
- Display order confirmation after successful checkout.
- Maintain appropriate session management throughout the user journey.

## 5. User Roles and Test Accounts

### 5.1 User Roles

| Actor | Description |
|---|---|
| Guest User | A user who has not authenticated |
| Authenticated User | A user who has successfully logged in |

### 5.2 Available Test Accounts

| Username | Testing Purpose |
|---|---|
| standard_user | Standard functional testing |
| locked_out_user | Account restriction testing |
| problem_user | Functional anomaly investigation |
| performance_glitch_user | Performance-related behavior investigation |
| error_user | Error-handling investigation |
| visual_user | Visual behavior investigation |

All accounts use the publicly provided demo password: `secret_sauce`.

The standard_user account is the primary account for functional and regression testing. Other accounts are used for targeted exploratory testing.

## 6. Business Flow

```mermaid
flowchart TD
    A[Login Page] --> B{Valid Credentials?}
    B -->|No| C[Display Error Message]
    C --> A
    B -->|Yes| D[Product Listing]
    D --> E[View or Select Product]
    E --> F[Add Product to Cart]
    F --> G[Shopping Cart]
    G --> H[Checkout Information]
    H --> I{Valid Information?}
    I -->|No| J[Display Validation Error]
    J --> H
    I -->|Yes| K[Order Overview]
    K --> L[Finish Order]
    L --> M[Order Confirmation]
    M --> D
    D --> N[Logout]
    N --> A
```

## 7. Requirement Priority

| Priority | Definition |
|---|---|
| P0 — Critical | Essential business functionality. Failure prevents completion of a critical user journey. |
| P1 — High | Important functionality that significantly affects the user experience. |
| P2 — Medium | Supporting functionality with moderate business impact. |
| P3 — Low | Minor functionality with limited business impact. |

## 8. Functional Requirements

### 8.1 Authentication and Login

**Module ID:** AUTH

**Objective:** Ensure that only authorized users can access protected application functionality.

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| FR-AUTH-001 | The system shall allow users to log in using valid credentials. | P0 |
| FR-AUTH-002 | The system shall redirect successfully authenticated users to the product listing page. | P0 |
| FR-AUTH-003 | The system shall reject invalid usernames or passwords and display an appropriate error message. | P1 |
| FR-AUTH-004 | The system shall prevent locked-out users from logging in and display an appropriate error message. | P1 |
| FR-AUTH-005 | The system shall validate that the username field is mandatory. | P1 |
| FR-AUTH-006 | The system shall validate that the password field is mandatory. | P1 |
| FR-AUTH-007 | The system shall mask characters entered in the password field. | P1 |
| FR-AUTH-008 | The system shall prevent unauthenticated users from accessing protected pages. | P0 |

**Business Rules**

- Both username and password are required.
- Only valid and permitted accounts can authenticate.
- Invalid authentication attempts must not grant access to protected pages.
- Locked-out accounts must not be allowed to log in.

### 8.2 Product Inventory

**Module ID:** INV

**Objective:** Ensure that users can browse, view, and sort available products.

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| FR-INV-001 | The system shall display the available product list after successful login. | P0 |
| FR-INV-002 | Each product shall display its name, image, description, and price. | P1 |
| FR-INV-003 | The system shall allow users to navigate to a product detail page. | P1 |
| FR-INV-004 | Product details shall be consistent between the product listing and product detail pages. | P1 |
| FR-INV-005 | The system shall allow users to return from the product detail page to the product listing page. | P2 |
| FR-INV-006 | The system shall allow users to sort products by name in ascending order (A–Z). | P2 |
| FR-INV-007 | The system shall allow users to sort products by name in descending order (Z–A). | P2 |
| FR-INV-008 | The system shall allow users to sort products by price from low to high. | P2 |
| FR-INV-009 | The system shall allow users to sort products by price from high to low. | P2 |

**Business Rules**

- Product information must remain consistent across relevant pages.
- Sorting must not modify product information or cart contents.
- Product prices must be displayed consistently in the application's currency format.

### 8.3 Shopping Cart

**Module ID:** CART

**Objective:** Ensure that users can manage selected products accurately before checkout.

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| FR-CART-001 | The system shall allow users to add a product to the shopping cart from the product listing page. | P0 |
| FR-CART-002 | The system shall allow users to add a product from its product detail page. | P1 |
| FR-CART-003 | The system shall allow users to add multiple distinct products to the shopping cart. | P0 |
| FR-CART-004 | The system shall allow users to remove products from the product listing or product detail page. | P1 |
| FR-CART-005 | The system shall allow users to remove products directly from the shopping cart page. | P1 |
| FR-CART-006 | The shopping cart badge shall reflect the current number of selected products. | P1 |
| FR-CART-007 | The shopping cart shall display the correct selected product names, descriptions, prices, and quantities. | P0 |
| FR-CART-008 | The system shall maintain cart contents when users navigate between product pages and the shopping cart within the same session. | P1 |
| FR-CART-009 | The system shall allow users to return to the product listing page using the Continue Shopping button. | P2 |
| FR-CART-010 | The system shall allow users to navigate from the shopping cart to the checkout information page. | P0 |

**Business Rules**

- The same product can be selected only once through the standard Add to Cart functionality.
- The Add to Cart button shall change to Remove after a product is added.
- Removing a product shall update the cart contents and cart badge.
- Product prices in the shopping cart must match the corresponding inventory prices.
- Quantity adjustment is outside the scope of the current application functionality.

### 8.4 Checkout Information

**Module ID:** CHK

**Objective:** Ensure that required customer information is collected and validated before order review.

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| FR-CHK-001 | The system shall display First Name, Last Name, and Zip/Postal Code fields on the checkout information page. | P0 |
| FR-CHK-002 | The system shall validate that First Name is mandatory. | P1 |
| FR-CHK-003 | The system shall validate that Last Name is mandatory. | P1 |
| FR-CHK-004 | The system shall validate that Zip/Postal Code is mandatory. | P1 |
| FR-CHK-005 | The system shall display an appropriate validation error when required information is missing. | P1 |
| FR-CHK-006 | The system shall allow users to proceed to the order overview page after entering acceptable required information. | P0 |
| FR-CHK-007 | The system shall allow users to cancel checkout and return to the shopping cart page. | P2 |

**Business Rules**

- First Name, Last Name, and Zip/Postal Code are mandatory.
- Users must not proceed to the order overview page when required information is missing.
- Validation errors must be visible and understandable.
- Additional input format and length restrictions require further clarification.

### 8.5 Order Overview

**Module ID:** ORD

**Objective:** Ensure that order information and price calculations are accurate before order completion.

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| FR-ORD-001 | The system shall display all selected products on the order overview page. | P0 |
| FR-ORD-002 | Product names, prices, and quantities shall match the shopping cart contents. | P0 |
| FR-ORD-003 | The system shall display payment information. | P1 |
| FR-ORD-004 | The system shall display shipping information. | P1 |
| FR-ORD-005 | The system shall display an item subtotal equal to the sum of product prices multiplied by their quantities. | P0 |
| FR-ORD-006 | The system shall display the applicable tax amount. | P1 |
| FR-ORD-007 | The system shall display a total amount equal to the item subtotal plus the displayed tax amount. | P0 |
| FR-ORD-008 | The system shall allow users to cancel the order review and return to the product listing page. | P2 |
| FR-ORD-009 | The system shall allow users to complete the order using the Finish button. | P0 |

**Business Rules**

- Order information must remain consistent with the shopping cart.
- Item subtotal must equal the sum of all item amounts.
- Total amount must equal item subtotal plus tax.
- Monetary calculations must be consistent with the displayed currency precision.
- Payment and shipping information are simulated by the application.

**Calculation Rules**

```text
Item Amount = Unit Price × Quantity

Item Subtotal = Sum of Item Amounts

Order Total = Item Subtotal + Tax
```

The exact tax calculation rule requires clarification and is not treated as a confirmed business requirement.

### 8.6 Order Confirmation

**Module ID:** CONF

**Objective:** Ensure that users receive clear confirmation after successful order completion.

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| FR-CONF-001 | The system shall display an order confirmation page after successful order completion. | P0 |
| FR-CONF-002 | The system shall display a successful order confirmation message. | P0 |
| FR-CONF-003 | The system shall clear the completed order's products from the shopping cart. | P1 |
| FR-CONF-004 | The system shall allow users to return to the product listing page using the Back Home button. | P2 |

**Business Rules**

- Order confirmation shall be displayed only after successful completion of the checkout flow.
- Products belonging to the completed order shall no longer remain in the shopping cart.
- Users shall be able to continue browsing products after completing an order.

### 8.7 Logout and Session Management

**Module ID:** SESSION

**Objective:** Ensure that users can securely terminate their authenticated sessions.

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| FR-SESSION-001 | The system shall provide a logout option to authenticated users. | P1 |
| FR-SESSION-002 | The system shall terminate the authenticated session when the user logs out. | P0 |
| FR-SESSION-003 | The system shall redirect users to the login page after logout. | P1 |
| FR-SESSION-004 | The system shall prevent users from accessing protected functionality after logout without re-authentication. | P0 |
| FR-SESSION-005 | The system shall allow users to log in again using valid credentials after logout. | P1 |

**Business Rules**

- Protected functionality requires an authenticated session.
- Logout must terminate the current authenticated session.
- Users must re-authenticate before accessing protected functionality again.

## 9. Non-Functional Requirements

The following requirements represent proposed quality expectations for the portfolio. They are not official service-level agreements or confirmed product specifications.

| Requirement ID | Category | Requirement Description | Priority |
|---|---|---|---|
| NFR-001 | Usability | Navigation elements, buttons, and input fields should be clear and understandable. | P1 |
| NFR-002 | Usability | Validation and error messages should provide meaningful feedback. | P1 |
| NFR-003 | Compatibility | Critical business flows should function consistently on supported desktop browsers. | P1 |
| NFR-004 | Performance | Critical pages should load within a reasonable response time under normal usage conditions. | P2 |
| NFR-005 | Security | Password input shall be masked during entry. | P1 |
| NFR-006 | Security | Protected application functionality shall require authentication. | P0 |
| NFR-007 | Reliability | Critical business flows should produce consistent results when repeated under equivalent conditions. | P0 |
| NFR-008 | Data Integrity | Product information and order calculations shall remain consistent throughout the checkout process. | P0 |
| NFR-009 | Accessibility | Interactive elements should support basic keyboard navigation and visible focus indicators. | P2 |
| NFR-010 | Error Handling | The application should handle invalid user input without unexpected crashes or unhandled errors. | P1 |

### Non-Functional Testing Approach

- Perform basic usability and keyboard navigation checks.
- Execute critical functional flows on Chromium.
- Perform additional browser compatibility checks if time permits.
- Observe page responsiveness during normal usage.
- Verify basic authentication and session behavior.
- Validate product and order data consistency.

Formal performance benchmarks, penetration testing, and full accessibility compliance assessments are outside the current portfolio scope.

## 10. Testing Scope

### 10.1 In Scope

- Authentication and login validation.
- Product listing and product details.
- Product sorting.
- Shopping cart management.
- Checkout information validation.
- Order overview and price calculation.
- Order confirmation.
- Logout and session management.
- Functional testing.
- Smoke testing.
- Regression testing.
- Exploratory testing.
- Basic Playwright UI automation.

### 10.2 Out of Scope

- User registration.
- Password recovery.
- Real payment processing.
- Real shipping and delivery.
- Order history.
- Product administration.
- Inventory administration.
- Direct backend API validation of SauceDemo.
- Direct database validation of SauceDemo.
- Load and stress testing.
- Advanced security testing.
- Full accessibility compliance testing.

API testing and database testing are demonstrated separately using public practice APIs and sample databases.

## 11. Test Environment

| Component | Description |
|---|---|
| Application | SauceDemo |
| Environment | Public demonstration environment |
| URL | https://www.saucedemo.com/ |
| Primary Browser | Chromium |
| Additional Browsers | Firefox and WebKit, if time permits |
| Manual Testing | Browser-based testing |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Version Control | Git and GitHub |
| CI/CD | GitHub Actions |
| Test Reporting | Playwright HTML Report |

## 12. Assumptions and Constraints

### 12.1 Assumptions

- The standard_user account represents the expected standard application behavior.
- Publicly provided demo credentials are available for testing.
- Product information remains sufficiently stable during test execution.
- Requirements are inferred from application exploration and common e-commerce business rules.
- Manual and automated tests use equivalent expected business behavior.

### 12.2 Constraints

- No official business requirement document is available.
- No Product Owner or development team is available for requirement clarification.
- The application is hosted in a public demonstration environment.
- Direct access to backend services and databases is unavailable.
- Application changes may occur outside the tester's control.
- The portfolio is developed within a two-week timeframe.
- Automation implementation is limited to basic Playwright and TypeScript capabilities.

## 13. Open Questions

| Question ID | Requirement Area | Question | Status |
|---|---|---|---|
| OQ-001 | Authentication | What are the supported username and password length restrictions? | Open |
| OQ-002 | Session | Is there a defined session timeout? | Open |
| OQ-003 | Shopping Cart | Should cart contents persist after logout and re-login? | Open |
| OQ-004 | Checkout | Should checkout be allowed when the shopping cart is empty? | Open |
| OQ-005 | Checkout | What characters and lengths are allowed in customer name fields? | Open |
| OQ-006 | Checkout | Are there specific postal code format restrictions? | Open |
| OQ-007 | Order | What is the official tax calculation rule? | Open |
| OQ-008 | Performance | What are the acceptable page response time thresholds? | Open |
| OQ-009 | Compatibility | What are the officially supported browsers and devices? | Open |
| OQ-010 | Accessibility | Is there a required accessibility compliance standard? | Open |

Unconfirmed requirements shall be investigated through exploratory testing and documented as assumptions or observations. They shall not automatically be classified as confirmed defects.

## 14. Requirement Summary

| Module | Module ID | Total Requirements |
|---|---|---:|
| Authentication and Login | AUTH | 8 |
| Product Inventory | INV | 9 |
| Shopping Cart | CART | 10 |
| Checkout Information | CHK | 7 |
| Order Overview | ORD | 9 |
| Order Confirmation | CONF | 4 |
| Logout and Session Management | SESSION | 5 |
| **Total Functional Requirements** | | **52** |
| Non-Functional Requirements | NFR | 10 |
| **Total Requirements** | | **62** |

## 15. Requirement Traceability

Each functional requirement shall be mapped to relevant manual test cases in the Requirement Traceability Matrix.

Selected high-value regression scenarios shall also be mapped to Playwright automation tests.

Example mapping:

| Requirement ID | Manual Test Case ID | Automation Test ID |
|---|---|---|
| FR-AUTH-001 | TC-LOGIN-001 | AUTO-001 |
| FR-AUTH-003 | TC-LOGIN-002, TC-LOGIN-003 | AUTO-002 |
| FR-AUTH-004 | TC-LOGIN-007 | AUTO-003 |
| FR-INV-001 | TC-INV-001 | AUTO-005 |
| FR-INV-006 | TC-INV-005 | AUTO-006 |
| FR-CART-001 | TC-CART-001 | AUTO-008 |
| FR-CHK-002 | TC-CHK-002 | AUTO-011 |
| FR-ORD-009 | TC-ORD-001 | AUTO-013 |
| FR-CONF-002 | TC-CONF-001 | AUTO-013 |
| FR-SESSION-002 | TC-LOGOUT-001 | AUTO-014 |

The mapping above represents planned test coverage. Actual coverage will be updated after test design and execution.

## 16. Requirement Acceptance Criteria

The requirement analysis phase is considered complete when:

- All identified core business modules are documented.
- Each requirement has a unique identifier.
- Requirements are clear, measurable where applicable, and testable.
- Business priorities are assigned.
- Business rules are documented.
- Testing scope and exclusions are defined.
- Assumptions and constraints are documented.
- Unclear requirements are recorded as open questions.
- Requirements can be traced to manual and automated test cases.

## 17. Related Documents

The following documents will be developed during subsequent portfolio milestones:

- Project Overview
- Test Strategy
- Test Plan
- Test Cases
- Requirement Traceability Matrix
- Risk Assessment
- Automation Strategy
- Test Summary Report
- Release Readiness Assessment

## 18. Revision History

| Version | Author | Description |
|---|---|---|
| 1.0 | Tram Tran | Initial functional and non-functional requirement specification |

---

*Disclaimer: This document is an independent QA portfolio artifact created for educational and demonstration purposes. It is not an official SauceDemo product specification.*

