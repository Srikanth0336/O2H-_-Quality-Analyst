# Test Scenarios - Job Portal Application

This document lists the test scenarios for the core modules of the Job Portal: **Login**, **Job Search**, and **Job Application**.

---

## 1. Login Module

| Scenario ID | Test Scenario Description | Target Feature |
| :--- | :--- | :--- |
| **TS_LOG_001** | Verify successful user login with valid registered email and password. | Authentication |
| **TS_LOG_002** | Verify authentication failure with valid registered email and incorrect password. | Error Handling |
| **TS_LOG_003** | Verify authentication failure with an unregistered email address. | Error Handling |
| **TS_LOG_004** | Verify validation message is displayed when the email field is left blank. | Input Validation |
| **TS_LOG_005** | Verify validation message is displayed when the password field is left blank. | Input Validation |
| **TS_LOG_006** | Verify the 'Forgot Password' link redirects to the reset password page and triggers a reset email. | Recovery Flow |
| **TS_LOG_007** | Verify password visibility toggle (eye icon) correctly shows/hides the password text. | UI/UX |
| **TS_LOG_008** | Verify user session auto-timeout after a defined period of inactivity (security check). | Session Management |

---

## 2. Job Search Module

| Scenario ID | Test Scenario Description | Target Feature |
| :--- | :--- | :--- |
| **TS_SEA_001** | Verify search results display matching jobs when searching by job title/keyword. | Search Engine |
| **TS_SEA_002** | Verify search results display matching jobs when searching by city/state/zip code. | Location Search |
| **TS_SEA_003** | Verify combined search using both keyword and location filters. | Filter Engine |
| **TS_SEA_004** | Verify search input handles special characters (e.g., `@#$%^&*`) without crashing or SQL errors. | Security & Robustness |
| **TS_SEA_005** | Verify default state/message when search input is empty (e.g., list all jobs or popular categories). | Empty State Handling |
| **TS_SEA_006** | Verify "No results found" screen and search suggestions when typing non-existent keywords. | User Experience |
| **TS_SEA_007** | Verify search auto-suggest/autocomplete list updates dynamically as the user types. | Performance & UI |
| **TS_SEA_008** | Verify search filters (Job Type, Experience Level, Salary Range, Date Posted) correctly refine results. | Filter Engine |

---

## 3. Job Application Module

| Scenario ID | Test Scenario Description | Target Feature |
| :--- | :--- | :--- |
| **TS_APP_001** | Verify successful job application submission for a logged-in user. | Application Flow |
| **TS_APP_002** | Verify system prevents duplicate applications for the same job listing by the same user. | Business Logic |
| **TS_APP_003** | Verify applying for a job as a guest/unauthenticated user redirects to login/registration. | Authentication Guard |
| **TS_APP_004** | Verify resume upload constraints (formats: PDF, DOCX; max size: 5MB; rejected: EXE, TXT). | File Management |
| **TS_APP_005** | Verify application status (e.g., "Applied", "Reviewed", "Shortlisted") updates in the user dashboard. | Dashboard Integration |
| **TS_APP_006** | Verify the user receives an email confirmation upon successful application submission. | Notification Service |
| **TS_APP_007** | Verify the user can successfully withdraw their submitted application. | User Control |
