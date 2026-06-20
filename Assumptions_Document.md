# QA Assumptions Document

This document outlines the core business rules, operational dependencies, and technical assumptions that guided the test planning and test case design for the Job Portal Application.

---

## 1. User & Authentication Assumptions

*   **User Registration Pre-requisite:**
    *   It is assumed that a user must create an account and complete registration before they can successfully log in. Testing of the login module assumes credentials are pre-seeded in the test database.
*   **Unique Email Constraint:**
    *   Email addresses are treated as unique identifiers. The system does not allow multiple active accounts to be registered under the same email address.
*   **Authentication Guard for Job Applications:**
    *   A user must be logged in to apply for a job. Guest users attempting to apply are redirected to the login flow and must successfully authenticate before their application is submitted.

---

## 2. Data & Content Assumptions

*   **Pre-existing Job Data:**
    *   It is assumed that valid active job postings exist in the database prior to conducting Job Search testing. Search queries assume that matching and non-matching states can be validated using the test dataset.
*   **Admin/Recruiter Status Updates:**
    *   Job application statuses (e.g., *Reviewed*, *Shortlisted*, *Rejected*) are assumed to be updated via a separate admin panel or recruiter interface. Testers assume these database states can be triggered to verify candidates see updates on their dashboard.

---

## 3. Infrastructure & Environmental Assumptions

*   **Network Availability:**
    *   All functional test cases assume a stable internet connection is available to both the client browser/device and the application backend servers.
*   **Sanitized Test Environment:**
    *   The staging environment is assumed to have isolation from production databases, preventing notifications (e.g., confirmation emails) from reaching actual external users.
*   **Third-Party Integrations:**
    *   Any third-party resume parser or email dispatching API is assumed to be stubbed or active in sandbox mode during execution.
