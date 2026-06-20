# Jira-Style Bug Reports

This document contains detailed defect reports logged during testing of the Job Portal application.

---

## BUG001: Duplicate Job Application Allowed

| Field | Value |
| :--- | :--- |
| **Bug ID** | BUG001 |
| **Summary** | User is allowed to submit duplicate job applications for the same job listing |
| **Module** | Job Application |
| **Environment** | Staging (v1.4.2) |
| **Browser/OS** | Chrome 126.0 / Windows 11 |
| **Severity** | High |
| **Priority** | High |
| **Status** | Open |
| **Reporter** | QA Engineer |
| **Assignee** | Backend Developer Team |

### Steps to Reproduce
1. Log in to the application with valid credentials.
2. Navigate to the Job Search page.
3. Search for "QA Engineer" and click on the first job listing.
4. Click the **Apply** button, upload a resume, and click **Submit**.
5. Once the success notification is shown, navigate back to the same job details page.
6. Click the **Apply** button again, upload the resume, and submit.

### Expected Result
* User should not be allowed to apply multiple times.
* The **Apply** button should be disabled (or show "Already Applied") for already submitted jobs.
* A validation warning should prevent multiple entries in the database.

### Actual Result
* The **Apply** button remains active.
* The application is submitted multiple times, resulting in duplicate entries under the applicant's dashboard and the recruiter's panel.

---

## BUG002: Search Page Crashes with Special Characters

| Field | Value |
| :--- | :--- |
| **Bug ID** | BUG002 |
| **Summary** | Search page crashes (HTTP 500 / White Screen of Death) when queries contain special characters |
| **Module** | Job Search |
| **Environment** | Staging (v1.4.2) |
| **Browser/OS** | Firefox 127.0 / macOS Sonoma |
| **Severity** | Critical |
| **Priority** | High |
| **Status** | Open |
| **Reporter** | QA Engineer |
| **Assignee** | Frontend & API Developer Team |

### Steps to Reproduce
1. Open the Job Search page.
2. In the search input field, type: `@#$%^&*`
3. Click the **Search** button.

### Expected Result
* A friendly validation or search message should be displayed: *"No results found for your search. Please try another query."*
* The page should remain functional.

### Actual Result
* The application crashes completely, showing a white screen (or HTTP 500 error page).
* Console shows an unhandled JSON parsing / SQL query syntax exception.
