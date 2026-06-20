# Software Testing Life Cycle (STLC)

The **Software Testing Life Cycle (STLC)** is a systematic sequence of activities conducted by the Quality Assurance (QA) team to ensure the software meets quality standards. Unlike the Software Development Life Cycle (SDLC) which focuses on code creation, the STLC focuses exclusively on testing processes, defect identification, and validation.

Below is a detailed breakdown of the seven key phases of the STLC.

---

## 1. Requirement Analysis
In this initial phase, the QA team reviews and analyzes the Software Requirement Specifications (SRS), product backlogs, or user stories to identify testable features.

*   **Activities:**
    *   Review requirements with developers, product managers, and business analysts.
    *   Identify the types of tests to perform (functional, performance, security).
    *   Create the **Requirement Traceability Matrix (RTM)** to map requirements to test cases.
*   **Deliverables:**
    *   Requirement Traceability Matrix (RTM)
    *   Automation Feasibility Report (if applicable)

---

## 2. Test Planning
Test Planning is the most critical phase where testing strategy, scope, objectives, resource allocation, and schedules are defined.

*   **Activities:**
    *   Estimate effort and budget for the testing cycle.
    *   Determine testing tool suites and infrastructure requirements.
    *   Define roles and responsibilities.
    *   Document the **Test Plan** (including risks, mitigation strategies, and entry/exit criteria).
*   **Deliverables:**
    *   Test Plan Document
    *   Effort Estimation & Resource Plan

---

## 3. Test Case Design
During this phase, test cases and test scripts are created, reviewed, and updated based on the finalized requirements and test plan.

*   **Activities:**
    *   Write detailed, step-by-step test cases (including test inputs, steps, and expected results).
    *   Identify and prepare test data required for execution.
    *   Review test cases internally to ensure coverage.
*   **Deliverables:**
    *   Test Cases / Test Suites
    *   Test Data

---

## 4. Environment Setup
This phase defines the hardware and software conditions under which the product is tested. It can run in parallel with the Test Case Design phase.

*   **Activities:**
    *   Configure test servers, databases, and network settings.
    *   Install target software builds on test environments.
    *   Perform **Smoke Testing** on the environment to ensure it is stable enough for formal testing.
*   **Deliverables:**
    *   Fully functional test environment
    *   Smoke Test Results

---

## 5. Test Execution
In this phase, the testers execute the test cases against the build created in the environment setup phase.

*   **Activities:**
    *   Execute test cases according to the plan.
    *   Compare actual results with expected results.
    *   Mark test cases as *Passed*, *Failed*, *Blocked*, or *Not Run*.
*   **Deliverables:**
    *   Test Execution Log / Results
    *   Traceability Matrix updates

---

## 6. Defect Reporting
When a test case fails, the deviation from the expected behavior is reported as a bug.

*   **Activities:**
    *   Log defects in a tracking system (e.g., Jira) with detailed steps, severity, priority, and logs.
    *   Communicate bugs to developers.
    *   Re-test bugs once developers mark them as *Fixed*.
    *   Perform regression testing to ensure other modules are not broken.
*   **Deliverables:**
    *   Defect Reports (Bug Logs)
    *   Bug Status Dashboard

---

## 7. Test Closure
Test Closure is the final phase of the STLC. It involves analyzing test results and summarizing the testing cycle.

*   **Activities:**
    *   Assess test completion criteria (e.g., test coverage, critical bug count).
    *   Document lessons learned to prevent future bottlenecks.
    *   Prepare the **Test Summary Report**.
    *   Archive test artifacts (test cases, plans, automation scripts).
*   **Deliverables:**
    *   Test Summary Report
    *   Test Closure Memo
