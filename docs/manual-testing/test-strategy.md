# Test Strategy — SauceDemo

## 1. Document Information

| Item | Description |
|---|---|
| Project | Senior QA Engineer Portfolio |
| Application Under Test | SauceDemo |
| Author | Tram Tran |
| Role | Quality Control Engineer |
| Version | 1.0 |
| Status | Draft |
| Testing Approach | Risk-based Testing |

## 2. Purpose

This document defines the overall testing strategy for the SauceDemo e-commerce web application.

The strategy establishes the testing objectives, scope, methodologies, test design techniques, automation approach, defect management process, and quality evaluation criteria.

It aims to ensure that testing activities are structured, traceable, risk-driven, and aligned with business requirements.

## 3. Testing Objectives

- Validate functional requirements and identified business rules.
- Ensure critical e-commerce workflows function as expected.
- Identify defects and potential quality risks.
- Verify data consistency throughout the shopping and checkout process.
- Validate positive, negative, and exception scenarios.
- Establish traceability between requirements and test cases.
- Automate stable and high-value regression scenarios.
- Provide reliable test evidence and quality reports.
- Support an informed release readiness recommendation.

## 4. Testing Scope

### 4.1 In Scope

| Business Module | Testing Focus |
|---|---|
| Authentication | Valid login, invalid credentials, locked users, mandatory fields |
| Product Inventory | Product listing, product details, sorting |
| Shopping Cart | Add, remove, cart badge, product information consistency |
| Checkout Information | Mandatory fields, validation, navigation |
| Order Overview | Order items, subtotal, tax, total amount |
| Order Confirmation | Successful order completion, cart behavior |
| Session Management | Logout, protected page access, re-authentication |

Detailed requirements are defined in [Requirements Specification](../requirements.md).

### 4.2 Supplementary Testing

| Testing Area | Tool | Environment |
|---|---|---|
| API Testing | Postman | JSONPlaceholder |
| Database Testing | SQL | Sample e-commerce database |

Supplementary testing activities are independent of SauceDemo and demonstrate additional QA competencies.

### 4.3 Out of Scope

- User registration and password recovery.
- Real payment processing.
- Real shipping and delivery.
- Product and inventory administration.
- Direct SauceDemo backend API testing.
- Direct SauceDemo database testing.
- Load and stress testing.
- Advanced security testing.
- Full accessibility compliance testing.
- Advanced automation framework development.

## 5. Testing Principles

The following principles guide testing activities:

- Testing is driven by business requirements and quality risks.
- Critical business workflows receive the highest priority.
- Testing begins with requirement analysis.
- Test coverage is maintained through requirement traceability.
- Manual and automated tests complement each other.
- Test results must be supported by actual execution evidence.
- Defects must be reproducible and clearly documented.
- Unconfirmed business rules must be recorded as assumptions or open questions.

## 6. Risk-Based Testing Strategy

Testing priorities are determined based on business impact and the likelihood of failure.

| Risk Level | Testing Strategy |
|---|---|
| Critical | Mandatory functional, negative, regression, and E2E testing where applicable |
| High | Comprehensive functional and negative testing with automation where appropriate |
| Medium | Targeted functional, regression, and exploratory testing |
| Low | Basic verification and exploratory testing when resources permit |

Critical areas include:

- Authentication and protected page access.
- Shopping cart data consistency.
- Checkout information validation.
- Order subtotal and total calculations.
- Successful order completion.
- Session termination.

Risk levels and mitigation activities are documented in the [Risk Assessment](../senior-qa/risk-assessment.md).

## 7. Test Levels

| Test Level | Scope | Responsibility |
|---|---|---|
| Unit Testing | Individual application components | Outside portfolio scope |
| Component Integration Testing | Internal service and component integration | Outside direct portfolio scope |
| System Testing | Complete SauceDemo application | QA |
| End-to-End Testing | Complete business workflows | QA |
| UAT-style Validation | Business workflow validation exercise | QA |

Formal User Acceptance Testing requires business stakeholder involvement and is outside the scope of this independent portfolio.

## 8. Test Types

| Test Type | Objective | Execution Method |
|---|---|---|
| Functional Testing | Verify functional requirements | Manual and Automated |
| Smoke Testing | Verify critical application functionality | Manual and Automated |
| Regression Testing | Detect unexpected behavior in existing functionality | Manual and Automated |
| Positive Testing | Verify expected behavior with valid inputs | Manual and Automated |
| Negative Testing | Verify behavior with invalid or missing inputs | Manual and Automated |
| End-to-End Testing | Validate complete business workflows | Manual and Automated |
| Exploratory Testing | Discover unexpected behavior and coverage gaps | Manual |
| UI Testing | Verify visual elements and interactions | Primarily Manual |
| Usability Testing | Evaluate basic navigation and feedback | Manual |
| Compatibility Testing | Verify behavior across selected browsers | Manual and Automated |
| Data Consistency Testing | Verify product and order information | Manual and Automated |
| Basic Security Validation | Verify password masking and protected page access | Manual and Automated |
| Basic Accessibility Checks | Verify keyboard navigation and visible focus | Manual |

Basic security validation does not constitute a formal security assessment.

## 9. Test Design Techniques

| Technique | Application |
|---|---|
| Equivalence Partitioning | Valid and invalid credentials, checkout inputs |
| Boundary Value Analysis | Confirmed input length or numeric boundaries |
| Decision Table Testing | Authentication and required-field combinations |
| State Transition Testing | Login, logout, cart state, checkout navigation |
| Error Guessing | Unexpected user actions, repeated clicks, missing inputs |
| Use Case Testing | Complete purchase workflow |
| Exploratory Testing | Unconfirmed requirements and abnormal behavior |

Boundary values will not be treated as confirmed requirements unless supported by documented or verified business rules.

## 10. Manual Testing Strategy

Manual testing will focus on requirement validation, functional coverage, business rules, usability, exploratory testing, and defect investigation.

### 10.1 Manual Test Case Design

Each test case should contain:

- Test Case ID.
- Requirement ID.
- Test Case Title.
- Module.
- Priority.
- Preconditions.
- Test Data.
- Test Steps.
- Expected Result.
- Actual Result.
- Execution Status.
- Automation Candidate.
- Evidence Reference, where applicable.

### 10.2 Test Execution

Manual execution will follow this priority:

1. Smoke testing.
2. Critical business workflow testing.
3. High-priority functional and negative testing.
4. Medium-priority regression testing.
5. Exploratory and low-priority testing.

### 10.3 Exploratory Testing

Exploratory testing will focus on:

- Unconfirmed business rules.
- Unexpected navigation behavior.
- Cart state consistency.
- Invalid input combinations.
- Checkout cancellation.
- Session behavior.
- Behavior associated with special demo accounts.

Exploratory findings will be documented with observations, reproduction steps, and supporting evidence.

## 11. Automation Testing Strategy

### 11.1 Automation Objectives

- Reduce repetitive regression testing effort.
- Improve consistency of test execution.
- Provide rapid feedback on critical business workflows.
- Support repeatable execution through Continuous Integration.
- Establish a simple and maintainable automation framework.

### 11.2 Automation Candidate Selection

A test case is considered suitable for automation when it:

- Covers an important business requirement.
- Is executed frequently.
- Has stable and repeatable behavior.
- Has clearly defined expected results.
- Can be executed independently.
- Provides sufficient value relative to implementation and maintenance effort.

### 11.3 Initial Automation Scope

| Automation ID | Scenario | Test Group |
|---|---|---|
| AUTO-001 | Valid login | Smoke |
| AUTO-002 | Invalid password | Regression |
| AUTO-003 | Locked-out user | Regression |
| AUTO-004 | Empty credentials | Regression |
| AUTO-005 | Product listing | Regression |
| AUTO-006 | Sort products by name | Regression |
| AUTO-007 | Sort products by price | Regression |
| AUTO-008 | Add product to cart | Smoke |
| AUTO-009 | Remove product from cart | Regression |
| AUTO-010 | Verify cart information | Regression |
| AUTO-011 | Checkout with missing first name | Regression |
| AUTO-012 | Checkout with missing postal code | Regression |
| AUTO-013 | Complete checkout and verify confirmation | Smoke |
| AUTO-014 | Logout successfully | Regression |

The initial automation target is 14 scenarios, subject to implementation feasibility and risk review.

The smoke suite is a subset of the full regression suite.

### 11.4 Scenarios Primarily Tested Manually

- Exploratory testing.
- Subjective usability evaluation.
- Detailed visual inspection.
- Unstable or unclear requirements.
- One-time validation scenarios.
- Low-value scenarios with high automation maintenance costs.

### 11.5 Automation Technology

| Component | Technology |
|---|---|
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Test Runner | Playwright Test |
| Design Pattern | Basic Page Object Model |
| Test Data | JSON or TypeScript objects |
| Primary Browser | Chromium |
| Reporting | Playwright HTML Report |
| Debugging | Playwright UI Mode and Trace Viewer |
| CI | GitHub Actions |
| Version Control | Git and GitHub |

### 11.6 Framework Design Principles

- Keep the framework simple and maintainable.
- Separate test logic from reusable page interactions.
- Use stable locators such as roles, placeholders, and test attributes.
- Use Playwright auto-waiting and web-first assertions.
- Avoid unnecessary fixed waiting periods.
- Ensure test cases are independent.
- Use meaningful test names and traceable identifiers.
- Capture screenshots and traces when failures occur.
- Do not hide genuine failures through excessive retries.
- Store only public demo credentials in source control.

### 11.7 Automation Execution Strategy

| Execution Type | Trigger | Scope |
|---|---|---|
| Local Development | During test implementation | Individual tests |
| Smoke Testing | Quick validation | Critical business scenarios |
| Full Regression | Before final quality review | Complete automation suite |
| CI Execution | Push or pull request targeting the main branch | Configured automation suite |

Automation failures will be investigated to determine whether they are caused by application behavior, test scripts, test data, or environmental issues.

## 12. Test Environment Strategy

| Component | Configuration |
|---|---|
| Application | SauceDemo |
| URL | https://www.saucedemo.com/ |
| Environment | Public demonstration environment |
| Primary Manual Browser | Google Chrome |
| Primary Automation Browser | Chromium |
| Additional Browsers | Firefox and WebKit, if feasible |
| Local OS | macOS / Windows |
| CI OS | Ubuntu |
| Viewport | Desktop |

Actual browser, operating system, Node.js, and Playwright versions will be recorded during execution.

## 13. Test Data Strategy

| Test Data | Purpose |
|---|---|
| standard_user | Standard functional and regression testing |
| locked_out_user | Account restriction testing |
| Invalid credentials | Negative authentication testing |
| Empty credentials | Mandatory field validation |
| Sample customer information | Checkout testing |
| Selected products | Cart and order calculation testing |
| Special demo accounts | Targeted exploratory testing |

Only public demo credentials and fictional customer information will be used.

Tests should establish their own required application state and must not depend on execution order.

## 14. Defect Management Strategy

### 14.1 Defect Lifecycle

```mermaid
flowchart TD
    A[New] --> B[Triage]
    B --> C{Decision}
    C -->|Accepted| D[Open]
    C -->|Duplicate or Not a Defect| E[Closed with Reason]
    C -->|Deferred| F[Deferred]
    D --> G[Fixed]
    G --> H[Retest]
    H -->|Pass| I[Closed]
    H -->|Fail| J[Reopened]
    J --> D
    F --> B
```

This lifecycle represents a proposed QA process. Actual development ownership and defect resolution are outside the portfolio tester's control.

### 14.2 Defect Severity

| Severity | Definition |
|---|---|
| S1 — Critical | Critical business workflow is unavailable or major data integrity failure occurs |
| S2 — Major | Important functionality fails with significant business impact |
| S3 — Minor | Limited functional impact or an acceptable workaround exists |
| S4 — Cosmetic | Visual or presentation issue with minimal functional impact |

### 14.3 Defect Priority

| Priority | Definition |
|---|---|
| P0 — Urgent | Requires immediate attention |
| P1 — High | Should be addressed before release unless explicitly accepted |
| P2 — Medium | Should be addressed in a planned development cycle |
| P3 — Low | Can be deferred based on business priorities |

Severity represents impact. Priority represents the urgency of resolution.

### 14.4 Defect Reporting Requirements

Each defect report should include:

- Defect ID and summary.
- Related requirement and test case.
- Environment and test account.
- Preconditions.
- Steps to reproduce.
- Expected and actual results.
- Severity and priority.
- Reproducibility.
- Supporting evidence.
- Current status.

Unexpected behavior without a confirmed expected result will be documented as an observation or requirement clarification item.

## 15. Entry and Exit Criteria

### 15.1 Entry Criteria

- Testing scope is defined.
- Requirements and assumptions are documented.
- Test environment is accessible.
- Required test data is available.
- Relevant test cases are prepared.
- Testing tools are available.

### 15.2 Exit Criteria

- All critical business workflows have been tested.
- All planned P0 and P1 test cases have been executed or explicitly documented as blocked.
- All failed and blocked critical tests have been investigated.
- No unresolved critical defect remains without an explicit no-go recommendation.
- Selected automation scenarios have been executed.
- Requirement coverage and coverage gaps are documented.
- Test evidence and reports are available.
- Remaining quality risks are communicated.

Failure to meet exit criteria must be reflected in the final quality assessment.

## 16. Quality Metrics

| Metric | Calculation |
|---|---|
| Requirement Coverage | Requirements mapped to test cases / In-scope requirements × 100 |
| Test Execution Rate | Passed + Failed + Blocked / Planned test cases × 100 |
| Test Pass Rate | Passed / (Passed + Failed) × 100 |
| Automation Coverage | Manual test cases covered by automation / Total manual test cases × 100 |
| Eligible Automation Coverage | Eligible test cases covered by automation / Automation-eligible test cases × 100 |
| Open Defects | Number of unresolved confirmed defects |
| Critical Defects | Number of unresolved S1 defects |

All metrics must be calculated from actual project data.

## 17. Test Deliverables

- Requirements Specification.
- Test Plan.
- Risk Assessment.
- Manual Test Cases.
- Requirement Traceability Matrix.
- Defect Reports and Exploratory Observations.
- Playwright Automation Suite.
- GitHub Actions Workflow.
- Test Execution Evidence.
- Test Summary Report.
- Quality Metrics.
- Release Readiness Assessment.

## 18. Assumptions and Limitations

- Requirements are inferred from application exploration and common e-commerce business rules.
- The public demo environment is outside the tester's control.
- Direct backend and database access are unavailable.
- Formal stakeholder approval is unavailable.
- Automation focuses on foundational Playwright capabilities.
- Release readiness assessment is a simulated quality recommendation.

## 19. References

- [Project Overview](../project-overview.md)
- [Requirements Specification](../requirements.md)
- [Test Plan](test-plan.md)
- [Risk Assessment](../senior-qa/risk-assessment.md)
- [Playwright Documentation](https://playwright.dev/docs/intro)

## 20. Revision History

| Version | Author | Description |
|---|---|---|
| 1.0 | Tram Tran | Initial test strategy |

---

*This document is an independent QA portfolio artifact and is not an official SauceDemo testing strategy.*

