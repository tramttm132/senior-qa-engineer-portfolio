# Project Overview

## 1. Document Information

| Item | Description |
|---|---|
| Project Name | Senior QA Engineer Portfolio |
| Application Under Test | SauceDemo |
| Author | Tram Tran |
| Role | Quality Control Engineer |
| Document Version | 1.1 |
| Document Status | Draft |

## 2. Project Introduction

This project is an independent Quality Assurance portfolio designed to demonstrate a structured testing approach for an e-commerce web application.

The project combines manual testing expertise, risk-based testing, test design techniques, and practical automation using Playwright and TypeScript.

The primary focus is to demonstrate the ability to analyze requirements, identify quality risks, design effective test coverage, execute tests, manage defects, and automate critical business workflows.

## 3. Project Objectives

The objectives of this project are to:

- Demonstrate a structured Software Testing Life Cycle (STLC).
- Analyze functional and non-functional requirements.
- Identify business risks and prioritize testing activities.
- Apply appropriate test design techniques.
- Design and execute functional and regression test cases.
- Maintain requirement traceability and test coverage.
- Identify, document, and investigate defects.
- Automate high-value regression scenarios using Playwright.
- Implement a basic Page Object Model for maintainable automation.
- Integrate automated testing with GitHub Actions.
- Provide meaningful test reports and quality metrics.
- Demonstrate quality assessment and release readiness practices.

## 4. Application Under Test

| Item | Description |
|---|---|
| Application | SauceDemo |
| Application URL | https://www.saucedemo.com/ |
| Application Type | E-commerce Web Application |
| Environment | Public Demonstration Environment |
| Primary User | standard_user |
| Testing Approach | Risk-based Testing |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Version Control | Git and GitHub |
| CI/CD Tool | GitHub Actions |

SauceDemo provides a simulated online shopping experience, allowing users to authenticate, browse products, manage shopping carts, and complete a simulated checkout process.

The application also provides different test accounts for exploring functional anomalies, error handling, performance-related behavior, and visual behavior.

## 5. Business Features

### 5.1 Authentication and Login

- Login with valid credentials.
- Login with invalid credentials.
- Locked-out user validation.
- Mandatory field validation.
- Protected page access.

### 5.2 Product Inventory

- Product listing.
- Product information.
- Product detail navigation.
- Product sorting by name.
- Product sorting by price.

### 5.3 Shopping Cart

- Add products to the shopping cart.
- Remove products from the shopping cart.
- Manage multiple selected products.
- Shopping cart badge validation.
- Product information consistency.
- Cart persistence during navigation.

### 5.4 Checkout Information

- Enter customer information.
- Validate mandatory fields.
- Continue to order overview.
- Cancel checkout.

### 5.5 Order Overview

- Review selected products.
- Verify product prices and quantities.
- Verify item subtotal.
- Verify tax and total amount.
- Complete or cancel the order.

### 5.6 Order Confirmation

- Display successful order confirmation.
- Verify completed order cart behavior.
- Return to the product listing page.

### 5.7 Logout and Session Management

- Logout from the application.
- Session termination.
- Protected page access after logout.
- Re-authentication.

Detailed requirements are documented in [Software Requirements Specification](requirements.md).

## 6. Core Business Workflow

```mermaid
flowchart TD
    A[Login] --> B{Valid Credentials?}
    B -->|No| C[Display Error Message]
    C --> A
    B -->|Yes| D[Product Inventory]
    D --> E[Select Products]
    E --> F[Shopping Cart]
    F --> G[Checkout Information]
    G --> H{Required Information Valid?}
    H -->|No| I[Display Validation Error]
    I --> G
    H -->|Yes| J[Order Overview]
    J --> K[Complete Order]
    K --> L[Order Confirmation]
    L --> D
    D --> M[Logout]
    M --> A
```

## 7. Testing Scope

### 7.1 In Scope — SauceDemo

#### Manual Testing

- Functional Testing.
- Positive and Negative Testing.
- UI Testing.
- Smoke Testing.
- Regression Testing.
- Exploratory Testing.
- End-to-End Testing.
- Basic Usability Testing.
- Basic Browser Compatibility Testing.
- Data Consistency Validation.

#### Automation Testing

- Critical business workflow automation.
- Login validation.
- Product listing and sorting.
- Shopping cart operations.
- Checkout validation.
- Order confirmation.
- Logout and session validation.
- Basic Page Object Model.
- Test data management.
- Automated test reporting.
- Continuous Integration.

### 7.2 Supplementary Testing

The following activities are demonstrated independently of the SauceDemo application:

| Testing Area | Tool | Practice Environment |
|---|---|---|
| API Testing | Postman | JSONPlaceholder public practice API |
| Database Testing | SQL | Sample e-commerce database |

These activities demonstrate additional QA competencies without requiring access to SauceDemo backend services or databases.

### 7.3 Out of Scope

- User registration and password recovery.
- Real payment processing.
- Real shipping and delivery.
- Product and inventory administration.
- Direct SauceDemo backend API testing.
- Direct SauceDemo database testing.
- Production security penetration testing.
- Load and stress testing.
- Real customer data testing.
- Full accessibility compliance testing.
- Advanced automation framework development.

## 8. Test Environment

| Component | Configuration |
|---|---|
| Operating System | macOS / Windows for local testing |
| CI Environment | Ubuntu |
| Primary Manual Browser | Google Chrome |
| Primary Automation Browser | Chromium |
| Additional Browsers | Firefox / WebKit, if time permits |
| Viewport | Desktop |
| Application Environment | Public demo application |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Runtime | Node.js |
| API Testing Tool | Postman |
| Database Testing | SQL |
| Version Control | Git |
| Repository Hosting | GitHub |
| CI/CD | GitHub Actions |
| Automation Reporting | Playwright HTML Report |

Actual environment versions will be recorded during test execution.

## 9. Testing Approach

### 9.1 Risk-Based Testing

Testing activities are prioritized based on business impact and the likelihood of failure.

Critical business workflows receive higher testing priority to reduce the risk of major functional failures.

| Business Area | Initial Risk Level | Testing Priority |
|---|---|---|
| Authentication | High | P0 |
| Product Inventory | Medium | P1 |
| Shopping Cart | High | P0 |
| Checkout Information | High | P0 |
| Order Overview | Critical | P0 |
| Order Confirmation | Critical | P0 |
| Session Management | High | P0 |

The risk levels represent initial planning assessments and will be reviewed during testing.

### 9.2 Test Design Techniques

The following techniques will be applied where appropriate:

- Equivalence Partitioning.
- Boundary Value Analysis.
- Decision Table Testing.
- State Transition Testing.
- Error Guessing.
- Exploratory Testing.

Test design will be based on identified requirements, business rules, and quality risks.

### 9.3 Manual Testing Approach

Manual testing focuses on:

- Requirement validation.
- Business workflow verification.
- Positive and negative scenarios.
- Input validation.
- Data consistency.
- Exploratory testing.
- Defect investigation.
- Usability observations.

### 9.4 Automation Testing Approach

Automation focuses on stable, repeatable, and high-value regression scenarios.

Automation candidates are selected based on:

- Business criticality.
- Execution frequency.
- Regression value.
- Application stability.
- Implementation effort.
- Maintenance cost.

The automation framework will remain simple and maintainable, using Playwright, TypeScript, basic Page Object Model, and reusable test data.

Advanced framework patterns are outside the initial project scope.

### 9.5 Continuous Testing Approach

GitHub Actions will be used to execute automated tests when changes are pushed to the repository or pull requests are created.

Automation execution reports will be generated and retained as CI artifacts for review and failure analysis.

## 10. Software Testing Life Cycle

The project follows a structured testing lifecycle:

1. Requirement Analysis.
2. Test Planning.
3. Test Design.
4. Test Environment Setup.
5. Test Execution.
6. Defect Reporting and Investigation.
7. Regression Testing.
8. Test Reporting and Closure.

Automation activities will be introduced after the initial manual test design phase.

## 11. Expected Deliverables

### 11.1 Manual Testing Deliverables

| Deliverable | Description |
|---|---|
| Project Overview | Project objectives, scope, and approach |
| Requirements Specification | Functional and non-functional requirements |
| Test Strategy | Overall testing methodology |
| Test Plan | Testing activities, schedule, and resources |
| Test Cases | Detailed functional test scenarios |
| Defect Reports | Documented and reproducible defects, if identified |
| Requirement Traceability Matrix | Mapping between requirements and test cases |
| Test Summary Report | Execution results and quality assessment |

### 11.2 Automation Deliverables

| Deliverable | Description |
|---|---|
| Playwright Test Suite | Automated critical business scenarios |
| Page Objects | Reusable page interactions |
| Test Data | Centralized reusable test data |
| Playwright Configuration | Browser and execution settings |
| Automation README | Setup and execution instructions |
| GitHub Actions Workflow | Continuous test execution |
| HTML Test Reports | Automated execution results |

### 11.3 Senior QA Deliverables

| Deliverable | Description |
|---|---|
| Risk Assessment | Business risk identification and prioritization |
| Automation Strategy | Automation candidate selection |
| Quality Metrics | Test coverage and execution measurements |
| Defect Triage Process | Defect evaluation and prioritization |
| Release Readiness Assessment | Quality risks and release recommendation |

### 11.4 Supplementary Deliverables

- Postman API test collection.
- Sample database schema.
- SQL data validation queries.

## 12. Project Success Criteria

| Metric | Target |
|---|---|
| Manual Test Cases | 30–40 |
| Playwright Automated Tests | 10–15 |
| API Test Cases | 5 |
| SQL Validation Queries | 5 |
| Page Objects | 4 |
| CI/CD Workflow | 1 |
| Critical Business Flow Coverage | All identified critical workflows |
| Requirement Traceability | All in-scope functional requirements mapped or documented as coverage gaps |

These values represent planned targets rather than completed testing results.

The project is considered complete when:

- Core business requirements are documented.
- Critical functional scenarios are designed and executed.
- Actual test results are recorded.
- Identified defects and remaining risks are documented.
- Selected automation tests can be executed successfully or their failures are investigated.
- Automation code is understandable and maintainable.
- GitHub Actions executes the automation suite.
- Test reports and execution evidence are available.
- Repository documentation provides clear setup and execution instructions.

## 13. Assumptions and Limitations

### Assumptions

- The standard_user account represents expected standard application behavior.
- Requirements are inferred from application exploration and common e-commerce business rules.
- Public demo credentials are available for testing.
- The application remains accessible during the testing period.

### Limitations

- No official product requirement documentation is available.
- No Product Owner or development team is available for requirement clarification.
- Backend services and application databases are not directly accessible.
- Payment and shipping processes are simulated.
- The public demo environment may change without notice.
- Automation implementation focuses on foundational Playwright capabilities.

## 14. Quality Reporting

Quality assessment will be based on actual testing results, including:

- Requirement Coverage.
- Test Execution Progress.
- Test Pass Rate.
- Automation Coverage.
- Defect Severity Distribution.
- Critical Business Flow Results.
- Outstanding Quality Risks.

A simulated release readiness recommendation will be prepared based on test results and remaining risks.

This recommendation is a portfolio exercise and does not represent an actual production release approval.

## 15. Revision History

| Version | Author | Description |
|---|---|---|
| 1.0 | Tram Tran | Initial project overview |
| 1.1 | Tram Tran | Updated scope, testing approach, timeline, and success criteria |

---

*This project is an independent QA portfolio created for educational and professional demonstration purposes. It is not an official SauceDemo testing project.*
