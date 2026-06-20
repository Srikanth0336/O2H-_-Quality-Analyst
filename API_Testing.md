# API Testing Specification - Login API

This document details the API test cases for the login endpoint:
`POST /api/login`

**Request Headers:**
*   `Content-Type: application/json`

---

## 1. Positive Cases

### API_TC_POS_001: Valid Email and Password
*   **Description:** Verify successful login with correct credentials of a registered user.
*   **Request Payload:**
    ```json
    {
      "email": "test@gmail.com",
      "password": "123456"
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `200 OK`
    *   **Response Body:**
        ```json
        {
          "status": "success",
          "message": "Login successful",
          "data": {
            "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
            "user": {
              "id": 101,
              "name": "John Doe",
              "email": "test@gmail.com",
              "role": "candidate"
            }
          }
        }
        ```

---

## 2. Negative Cases

### API_TC_NEG_001: Invalid Email Format
*   **Description:** Verify login fails when email format is invalid.
*   **Request Payload:**
    ```json
    {
      "email": "test_gmail.com",
      "password": "123456"
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `400 Bad Request`
    *   **Response Body:**
        ```json
        {
          "status": "fail",
          "message": "Validation failed",
          "errors": {
            "email": "Invalid email format"
          }
        }
        ```

### API_TC_NEG_002: Incorrect Password
*   **Description:** Verify login fails when a correct email is paired with an incorrect password.
*   **Request Payload:**
    ```json
    {
      "email": "test@gmail.com",
      "password": "wrongpassword"
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `401 Unauthorized`
    *   **Response Body:**
        ```json
        {
          "status": "fail",
          "message": "Invalid email or password"
        }
        ```

### API_TC_NEG_003: Empty Email Field
*   **Description:** Verify login fails when the email field value is empty.
*   **Request Payload:**
    ```json
    {
      "email": "",
      "password": "123456"
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `400 Bad Request`
    *   **Response Body:**
        ```json
        {
          "status": "fail",
          "message": "Email is required"
        }
        ```

### API_TC_NEG_004: Empty Password Field
*   **Description:** Verify login fails when the password field value is empty.
*   **Request Payload:**
    ```json
    {
      "email": "test@gmail.com",
      "password": ""
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `400 Bad Request`
    *   **Response Body:**
        ```json
        {
          "status": "fail",
          "message": "Password is required"
        }
        ```

### API_TC_NEG_005: Missing Email Parameter
*   **Description:** Verify login fails when the email field is completely omitted from the JSON request.
*   **Request Payload:**
    ```json
    {
      "password": "123456"
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `400 Bad Request`
    *   **Response Body:**
        ```json
        {
          "status": "fail",
          "message": "Missing required field: email"
        }
        ```

### API_TC_NEG_006: Missing Password Parameter
*   **Description:** Verify login fails when the password field is completely omitted from the JSON request.
*   **Request Payload:**
    ```json
    {
      "email": "test@gmail.com"
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `400 Bad Request`
    *   **Response Body:**
        ```json
        {
          "status": "fail",
          "message": "Missing required field: password"
        }
        ```

---

## 3. Boundary Cases

### API_TC_BND_001: Email Length - 255 Characters
*   **Description:** Verify login works or fails appropriately at the max RFC-supported email character limit (254/255 characters).
*   **Request Payload:**
    ```json
    {
      "email": "a".repeat(243) + "@example.com",
      "password": "123456"
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `400 Bad Request` or `401 Unauthorized` (depending on whether the email is registered or rejected by length validation; must not crash the API / return `500 Internal Server Error`).

### API_TC_BND_002: Password Length - 1 Character (Minimum Boundary)
*   **Description:** Verify login validation handles passwords that are below the password complexity limit (e.g., minimum 6 characters).
*   **Request Payload:**
    ```json
    {
      "email": "test@gmail.com",
      "password": "1"
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `400 Bad Request` (or `412 Precondition Failed` depending on system requirements).
    *   **Response Body:**
        ```json
        {
          "status": "fail",
          "message": "Password must be at least 6 characters"
        }
        ```

### API_TC_BND_003: Password Length - 100 Characters (Maximum Boundary)
*   **Description:** Verify login handles extremely long passwords without buffer overflow or database crashes.
*   **Request Payload:**
    ```json
    {
      "email": "test@gmail.com",
      "password": "p".repeat(100)
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `401 Unauthorized` (since password won't match) or `200 OK` (if that long password was registered). Must not cause a server crash.

### API_TC_BND_004: Special Characters in Email (RFC Valid Aliases)
*   **Description:** Verify email address containing valid special characters (e.g., `+` or `.`) is accepted.
*   **Request Payload:**
    ```json
    {
      "email": "test+alias.qa@gmail.com",
      "password": "123456"
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `200 OK` (if registered) or `401 Unauthorized` (if not registered). Must pass frontend/backend validation format regex.

### API_TC_BND_005: SQL Injection Attempt
*   **Description:** Verify system sanitizes inputs and blocks SQL Injection payloads.
*   **Request Payload:**
    ```json
    {
      "email": "test@gmail.com' OR '1'='1",
      "password": "123456' OR '1'='1"
    }
    ```
*   **Expected Response:**
    *   **Status Code:** `400 Bad Request` or `401 Unauthorized`. The application must not authenticate the request or leak system information.
