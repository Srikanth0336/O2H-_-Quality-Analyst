# Quality Assurance (QA) Documentation Suite

Welcome to the QA Documentation Suite for the Job Portal Application. This workspace contains standard QA artifacts, defect logs, and methodologies designed to ensure a robust deployment.

---

## 📂 Document Directory

Click the links below to view the detailed QA artifacts created in the workspace:

1.  **[Test Scenarios](file:///c:/Users/pavul/OneDrive/Desktop/O2H%20_%20Quality%20Analyst/Test_Scenarios.md)**
    *   *Description:* Over 15 high-level test scenarios across the Login, Job Search, and Job Application modules.
2.  **[Detailed Test Cases](file:///c:/Users/pavul/OneDrive/Desktop/O2H%20_%20Quality%20Analyst/Test_Cases.md)**
    *   *Description:* 10 step-by-step test cases detailing pre-conditions, steps, and expected results.
3.  **[Jira-Style Bug Reports](file:///c:/Users/pavul/OneDrive/Desktop/O2H%20_%20Quality%20Analyst/Bug_Reports.md)**
    *   *Description:* High-quality bug reports (BUG001 & BUG002) with steps to reproduce, severity, priority, and actual vs. expected behavior.
4.  **[API Testing Specifications](file:///c:/Users/pavul/OneDrive/Desktop/O2H%20_%20Quality%20Analyst/API_Testing.md)**
    *   *Description:* Positive, negative, and boundary test cases (including security checks) for the `POST /api/login` endpoint.
5.  **[STLC Explanation](file:///c:/Users/pavul/OneDrive/Desktop/O2H%20_%20Quality%20Analyst/STLC_Explanation.md)**
    *   *Description:* Explanation of the Software Testing Life Cycle phases, key activities, and team deliverables.
6.  **[Test Summary Report](file:///c:/Users/pavul/OneDrive/Desktop/O2H%20_%20Quality%20Analyst/Test_Summary_Report.md)**
    *   *Description:* Test execution metrics dashboard and final release recommendations.
7.  **[Assumptions Document](file:///c:/Users/pavul/OneDrive/Desktop/O2H%20_%20Quality%20Analyst/Assumptions_Document.md)**
    *   *Description:* Core business rules, technical bounds, and environment assumptions used to guide testing.

---

## 🛠️ Testing Methodology & Summary
*   **Total Executed:** 25 Test Cases
*   **Pass Rate:** 84% (21 Passed, 4 Failed)
*   **Recommendation:** Release status is currently a **NO-GO** due to one critical crash in Search (`BUG002`) and one high-severity duplicate submission bug (`BUG001`). Targeted retesting is required once hotfixes are deployed.

---

## ⚡ Quick Start: One Command to Run Everything

We have included a batch launcher `run.bat` that automates compilation, runs the backend mock API server, opens the job portal frontend in your default browser, and runs the API automation test suite, all in one single command.

### How to Run:
1.  Open your terminal/command prompt.
2.  Navigate to your workspace directory:
    ```cmd
    cd "c:\Users\pavul\OneDrive\Desktop\O2H _ Quality Analyst"
    ```
3.  Execute the batch script:
    ```cmd
    run.bat
    ```

### What this script does automatically:
1.  Compiles the Java test suite files (`MockServer.java` and `RunApiTests.java`).
2.  Launches the **Mock API server** on port `8000` (runs in background, redirects logs to `mock_server.log`).
3.  Launches the interactive **Job Portal UI** (`index.html`) in your default web browser.
4.  Waits 2 seconds for server initialization and triggers the **API Automation Test Runner** to print execution results directly in the console.
5.  Keeps the server running until you press any key in the console window, then stops and cleans up the background server process.




