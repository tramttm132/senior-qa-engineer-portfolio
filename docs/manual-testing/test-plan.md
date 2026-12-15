# Test Plan — SauceDemo

## 1. Document Information

| Item | Description |
|---|---|
| Test Plan ID | TP-SAUCE-001 |
| Project | Senior QA Engineer Portfolio |
| Application Under Test | SauceDemo |
| Author | Tram Tran |
| Role | Quality Control Engineer |
| Version | 1.0 |
| Status | Draft |

## 2. Purpose

This test plan defines the testing activities, scope, resources, environment, test data, execution approach, deliverables, and acceptance criteria for the SauceDemo application.

The plan is based on the project requirements, test strategy, and identified quality risks.

## 3. Reference Documents

| Document | Purpose |
|---|---|
| [Project Overview](../project-overview.md) | Project objectives and scope |
| [Requirements Specification](../requirements.md) | Functional and non-functional requirements |
| [Test Strategy](test-strategy.md) | Overall testing methodology |
| [Risk Assessment](../senior-qa/risk-assessment.md) | Risk identification and prioritization |

## 4. Test Objectives

- Verify that the application satisfies identified functional requirements.
- Validate critical e-commerce business workflows.
- Verify positive and negative user scenarios.
- Identify functional defects and potential quality risks.
- Validate product, cart, and order data consistency.
- Establish requirement traceability.
- Implement automated regression tests for selected scenarios.
- Evaluate application quality based on actual test results.
- Provide a simulated release readiness recommendation.

## 5. Test Items

| Module | Requirement Reference | Testing Priority |
|---|---|---|
| Authentication | FR-AUTH-001 to FR-AUTH-008 | P0 |
| Product Inventory | FR-INV-001 to FR-INV-009 | P1 |
| Shopping Cart | FR-CART-001 to FR-CART-010 | P0 |
| Checkout Information | FR-CHK-001 to FR-CHK-007 | P0 |
| Order Overview | FR-ORD-001 to FR-ORD-009 | P0 |
| Order Confirmation | FR-CONF-001 to FR-CONF-004 | P0 |
| Session Management | FR-SESSION-001 to FR-SESSION-005 | P0 |
| Non-Functional Requirements | NFR-001 to NFR-010 | Risk-based |

Module-level priorities indicate overall execution priority. Individual requirement priorities remain defined in the Requirements Specification.

## 6. Features to Be Tested

### 6.1 Authentication

- Login with valid credentials.
- Login with invalid username or password.
- Login with locked-out account.
- Empty username and password validation.
- Password masking.
- Unauthorized access to protected pages.

### 6.2 Product Inventory

- Product listing.
- Product information.
- Product detail navigation.
- Sorting by name in ascending and descending order.
- Sorting by price in ascending and descending order.

### 6.3 Shopping Cart

- Add a single product.
- Add multiple products.
- Remove products.
- Shopping cart badge.
- Product information consistency.
- Cart persistence during navigation.
- Continue shopping.
- Proceed to checkout.

### 6.4 Checkout Information

- Required customer information.
- Missing first name.
- Missing last name.
- Missing postal code.
- Valid customer information.
- Checkout cancellation.

### 6.5 Order Overview

- Selected product information.
- Product quantities and prices.
- Item subtotal.
- Displayed tax amount.
- Total amount calculation.
- Order cancellation.
- Order completion.

### 6.6 Order Confirmation

- Successful order confirmation message.
- Completed order cart behavior.
- Return to the product listing page.

### 6.7 Session Management

- Successful logout.
- Protected page access after logout.
- Browser navigation after logout.
- Re-authentication.

### 6.8 Non-Functional Validation

- Basic usability.
- Basic keyboard navigation.
- Password masking.
- Protected page access.
- Browser compatibility.
- Data integrity.
- Basic error handling.
- Application responsiveness observations.

Formal performance thresholds and accessibility compliance criteria require further clarification.

## 7. Features Not to Be Tested

- User registration.
- Password recovery.
- Real payment transactions.
- Real shipping and delivery.
- Order history.
- Product administration.
- Inventory administration.
- Direct SauceDemo backend API testing.
- Direct SauceDemo database testing.
- Load and stress testing.
- Penetration testing.
- Full accessibility compliance testing.

## 8. Supplementary Testing

API and database testing are independent exercises within the portfolio.

| Testing Area | Scope | Tool |
|---|---|---|
| API Testing | HTTP status codes, response data, positive and negative requests | Postman |
| Database Testing | Data retrieval, relationships, invalid data, order calculations | SQL |

API testing will use JSONPlaceholder.

Database testing will use a sample e-commerce database.

Results from these exercises will be reported separately and will not be counted as SauceDemo requirement coverage.

## 9. Test Approach

Testing will follow the risk-based methodology defined in the Test Strategy.

### 9.1 Smoke Testing

Smoke testing will validate the availability of essential business functionality.

The initial smoke scope includes:

- Successful login.
- Product listing availability.
- Add product to cart.
- Checkout completion.
- Order confirmation.

Smoke testing will be executed before detailed functional testing.

### 9.2 Functional Testing

Functional testing will verify identified requirements through positive, negative, and business workflow scenarios.

### 9.3 Regression Testing

Regression testing will verify that previously validated functionality continues to operate as expected.

High-risk and frequently executed regression scenarios will be prioritized for automation.

### 9.4 Exploratory Testing

Exploratory testing will investigate:

- Unconfirmed business rules.
- Unexpected user behavior.
- Navigation and session behavior.
- Special demo account behavior.
- Potential functional coverage gaps.

### 9.5 Automation Testing

Selected regression scenarios will be automated using Playwright and TypeScript.

The automation suite will use a basic Page Object Model and independent test execution.

## 10. Test Case Planning

### 10.1 Manual Test Case Distribution

| Module | Planned Test Cases |
|---|---:|
| Authentication | 8 |
| Product Inventory | 8 |
| Shopping Cart | 8 |
| Checkout Information | 6 |
| Order Overview | 4 |
| Order Confirmation | 2 |
| Session Management | 4 |
| **Total** | **40** |

The distribution represents an initial planning estimate.

Additional test cases may be introduced when requirement coverage gaps or new risks are identified.

A single test case may validate multiple related requirements.

Non-functional checks will be recorded through relevant functional test cases and supplementary exploratory checklists.

### 10.2 Automation Test Case Distribution

| Module | Planned Automated Tests |
|---|---:|
| Authentication | 4 |
| Product Inventory | 3 |
| Shopping Cart | 3 |
| Checkout Information | 2 |
| Order Overview and Confirmation | 1 |
| Session Management | 1 |
| **Total** | **14** |

Automation candidates will be selected from the manual regression suite based on business risk, repeatability, and implementation feasibility.

### 10.3 Supplementary Test Targets

| Testing Area | Planned Target |
|---|---:|
| API Test Cases | 5 |
| SQL Validation Queries | 5 |

All planned quantities are targets and do not represent completed test execution.

## 11. Test Environment

### 11.1 Application Environment

| Component | Configuration |
|---|---|
| Application | SauceDemo |
| Application URL | https://www.saucedemo.com/ |
| Environment | Public demonstration environment |
| Environment Ownership | External provider |
| Test Data | Public demo accounts and fictional customer information |

### 11.2 Local Test Environment

| Component | Configuration |
|---|---|
| Operating System | macOS / Windows |
| Manual Browser | Google Chrome |
| Automation Browser | Chromium |
| Additional Browsers | Firefox / WebKit, if feasible |
| Viewport | Desktop |
| Runtime | Node.js |
| Automation Tool | Playwright |
| Language | TypeScript |
| IDE | Visual Studio Code |

### 11.3 CI Environment

| Component | Configuration |
|---|---|
| Platform | GitHub Actions |
| Operating System | Ubuntu |
| Browser | Chromium |
| Dependency Installation | npm ci |
| Test Runner | Playwright Test |
| Reporting | Playwright HTML Report |
| Execution Trigger | Push or pull request targeting main |

Actual environment and software versions will be recorded in execution reports.

## 12. Test Data

### 12.1 Authentication Test Data

| Data ID | Username | Password | Expected Behavior |
|---|---|---|---|
| TD-AUTH-001 | standard_user | secret_sauce | Successful login |
| TD-AUTH-002 | locked_out_user | secret_sauce | Login rejected |
| TD-AUTH-003 | invalid_user | secret_sauce | Login rejected |
| TD-AUTH-004 | standard_user | wrong_password | Login rejected |
| TD-AUTH-005 | Empty | secret_sauce | Username validation |
| TD-AUTH-006 | standard_user | Empty | Password validation |
| TD-AUTH-007 | Empty | Empty | Required-field validation |

### 12.2 Checkout Test Data

| Data ID | First Name | Last Name | Postal Code | Expected Behavior |
|---|---|---|---|---|
| TD-CHK-001 | Test | User | 700000 | Continue to order overview |
| TD-CHK-002 | Empty | User | 700000 | First name validation |
| TD-CHK-003 | Test | Empty | 700000 | Last name validation |
| TD-CHK-004 | Test | User | Empty | Postal code validation |
| TD-CHK-005 | Empty | Empty | Empty | Required-field validation |

### 12.3 Product Test Data

| Data ID | Product |
|---|---|
| TD-PROD-001 | Sauce Labs Backpack |
| TD-PROD-002 | Sauce Labs Bike Light |
| TD-PROD-003 | Sauce Labs Bolt T-Shirt |

Product prices will be obtained from the application during test execution.

### 12.4 Exploratory Test Accounts

| Account | Testing Purpose |
|---|---|
| problem_user | Functional anomaly investigation |
| performance_glitch_user | Responsiveness observations |
| error_user | Error-handling investigation |
| visual_user | Visual behavior investigation |

Special demo account findings will be reported separately from standard-user regression results.

## 13. Roles and Responsibilities

| Role | Responsibility | Assignment |
|---|---|---|
| QA Lead | Test strategy, planning, risk assessment, quality review | Tram Tran |
| Manual QA Engineer | Test design, execution, defect reporting | Tram Tran |
| Automation QA Engineer | Playwright implementation, maintenance, execution | Tram Tran |
| CI Maintainer | GitHub Actions configuration and monitoring | Tram Tran |
| Product Owner | Requirement clarification and business acceptance | Not available |
| Developer | Application defect investigation and resolution | Outside project scope |

This is an individual portfolio project. QA responsibilities are demonstrated by a single contributor rather than a production project team.

## 14. Test Execution Phases

| Phase | Activities | Expected Output |
|---|---|---|
| Requirement Analysis | Review requirements and identify open questions | Requirements and coverage scope |
| Test Planning | Define strategy, plan, and risks | Approved-for-use QA drafts |
| Test Design | Create test cases and traceability mapping | Test cases and RTM |
| Environment Setup | Prepare browsers, tools, and test data | Test-ready environment |
| Smoke Execution | Verify essential application functionality | Smoke test results |
| Functional Execution | Execute positive and negative scenarios | Manual execution results |
| Exploratory Testing | Investigate unexpected behavior | Exploratory observations |
| Automation Implementation | Implement and validate selected tests | Playwright suite |
| Regression Execution | Execute manual and automated regression tests | Regression results |
| Test Closure | Review coverage, defects, and remaining risks | Test Summary Report |

Phases are dependency-based rather than tied to fixed calendar dates.

Testing may return to earlier phases when new risks, defects, or requirement changes are identified.

## 15. Entry Criteria

### 15.1 Manual Testing Entry Criteria

- Requirements and assumptions are documented.
- Testing scope is defined.
- Application is accessible.
- Required test accounts are available.
- Relevant test cases are prepared.
- Test environment is ready.

### 15.2 Automation Testing Entry Criteria

- Automation candidates are identified.
- Expected behavior is sufficiently stable and understood.
- Playwright and Node.js are installed.
- Required browsers are available.
- Test data is prepared.
- Relevant manual scenarios have been reviewed.

## 16. Exit Criteria

| Criterion | Expected Target |
|---|---|
| Critical business workflow execution | 100% |
| P0 and P1 test execution | 100% or documented blockers |
| Critical workflow pass rate | 100% for a go recommendation |
| Unresolved critical defects | 0 for a go recommendation |
| Planned automation execution | 100% or documented blockers |
| Requirement traceability | All in-scope requirements mapped or documented as gaps |
| Failed test investigation | All critical failures investigated |
| Test reporting | Completed |
| Remaining risks | Documented |

Blocked critical scenarios, unresolved critical defects, or failed critical workflows prevent an unconditional go recommendation.

Test closure may still occur with a documented no-go or conditional recommendation.

## 17. Suspension and Resumption Criteria

### 17.1 Suspension Criteria

Testing may be suspended when:

- The application is unavailable.
- Required demo accounts cannot be accessed.
- A critical issue prevents further testing.
- Browser or automation environment failures block execution.
- Test data is unavailable.
- Unexpected application changes invalidate existing test cases.

### 17.2 Resumption Criteria

Testing may resume when:

- Application availability is restored.
- Required accounts and test data are available.
- Blocking issues are resolved or an acceptable workaround exists.
- The test environment is operational.
- Affected requirements and test cases are reviewed.
- Relevant smoke tests are re-executed.

## 18. Test Execution Status

| Status | Definition |
|---|---|
| Not Run | Test case has not been executed |
| Pass | Actual result matches expected result |
| Fail | Actual result differs from expected result |
| Blocked | Test case cannot be completed due to a dependency or blocker |
| Not Applicable | Test case is no longer applicable, with a documented reason |

Not Applicable test cases are excluded from the applicable execution baseline and reported separately.

## 19. Defect Management

Defects will be documented in the defect report using unique identifiers.

Each confirmed defect must include:

- Related requirement.
- Related test case.
- Test environment.
- Reproduction steps.
- Expected result.
- Actual result.
- Severity.
- Priority.
- Reproducibility.
- Supporting evidence.
- Current status.

Defects will be prioritized according to the severity and priority definitions in the Test Strategy.

Unconfirmed business expectations will be recorded as observations or open questions.

## 20. Test Evidence

Test evidence may include:

- Screenshots.
- Screen recordings.
- Playwright HTML reports.
- Playwright traces.
- CI execution logs.
- Postman execution results.
- SQL query results.

Evidence should be linked to relevant test cases, defects, or execution reports.

Only actual execution evidence will be published.

## 21. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Public environment unavailable | Verify availability and document blocked tests |
| Incomplete requirements | Maintain assumptions and open questions |
| Critical checkout failure | Prioritize end-to-end testing |
| Incorrect order calculations | Independently verify subtotal and total |
| Unstable automation tests | Use stable locators, independent tests, and failure analysis |
| Application changes | Review affected requirements and update tests |
| Limited backend access | Restrict SauceDemo validation to observable behavior |

Detailed risk evaluation is maintained in the Risk Assessment document.

## 22. Test Deliverables

| Deliverable | Expected Output |
|---|---|
| Test Strategy | test-strategy.md |
| Test Plan | test-plan.md |
| Risk Assessment | risk-assessment.md |
| Manual Test Cases | test-cases.md |
| Requirement Traceability Matrix | rtm.md |
| Defect Reports | bug-reports.md |
| Exploratory Observations | exploratory-testing.md |
| Automation Suite | Playwright test files |
| CI Workflow | playwright.yml |
| Test Evidence | Screenshots, traces, and reports |
| Test Summary Report | test-summary-report.md |
| Quality Metrics | quality-metrics.md |
| Release Readiness | release-readiness.md |

## 23. Test Reporting

The final Test Summary Report will include:

- Testing scope.
- Test environment.
- Planned and executed test cases.
- Passed, failed, blocked, and not-run results.
- Requirement coverage.
- Automation execution results.
- Confirmed defects.
- Exploratory observations.
- Outstanding risks.
- Coverage limitations.
- Release readiness recommendation.

Manual, automated, and supplementary testing results will be reported separately.

## 24. Test Closure

Testing will be considered closed when:

- Planned execution activities are completed or outstanding activities are documented.
- Test results and evidence are consolidated.
- Requirement coverage is reviewed.
- Failed and blocked critical scenarios are investigated.
- Remaining defects and risks are documented.
- The final quality recommendation is prepared.

## 25. Review and Approval

| Role | Reviewer | Status |
|---|---|---|
| QA Author | Tram Tran | Pending self-review |
| Product Owner | Not available | Not applicable |
| Development Lead | Not available | Not applicable |

Formal production approval is outside the scope of this independent portfolio.

## 26. Revision History

| Version | Author | Description |
|---|---|---|
| 1.0 | Tram Tran | Initial test plan |

---

*This test plan is an independent QA portfolio artifact created for professional demonstration purposes.*

