# Detailed Test Cases - Job Portal Application

The following table details 10 functional test cases representing core paths, edge cases, and validation rules in the Job Portal.

| TC ID | Description | Steps | Expected Result |
| :--- | :--- | :--- | :--- |
| **TC001** | Verify valid login | 1. Navigate to the login page.<br>2. Enter a valid registered email ("test@gmail.com").<br>3. Enter a valid password ("123456").<br>4. Click the "Login" button. | User should login successfully and be redirected to the dashboard. |
| **TC002** | Verify invalid password | 1. Navigate to the login page.<br>2. Enter a valid registered email ("test@gmail.com").<br>3. Enter an incorrect password ("wrongpassword").<br>4. Click the "Login" button. | Error message "Invalid email or password" is displayed. User remains on login page. |
| **TC003** | Verify blank email validation | 1. Navigate to the login page.<br>2. Leave the email field blank.<br>3. Enter a valid password ("123456").<br>4. Click the "Login" button. | Validation error "Email is required" is displayed. |
| **TC004** | Verify search by keyword | 1. Open the Job Search page.<br>2. Enter "Software Engineer" in the search box.<br>3. Click the "Search" button. | Search results page displays jobs containing "Software Engineer" in title or description. |
| **TC005** | Verify search by location | 1. Open the Job Search page.<br>2. Enter "New York" in the location box.<br>3. Click the "Search" button. | Search results page displays only jobs located in "New York". |
| **TC006** | Verify search handling of special characters | 1. Open the Job Search page.<br>2. Enter `@#$%^&*` in the search box.<br>3. Click the "Search" button. | Friendly validation message displayed: "No results found for your search. Please try another keyword." (System does not crash). |
| **TC007** | Verify successful job application | 1. Log in and navigate to a job details page.<br>2. Click the "Apply Now" button.<br>3. Upload a valid PDF resume (less than 5MB).<br>4. Click "Submit Application". | Message "Application submitted successfully" is displayed. Status updates in the dashboard. |
| **TC008** | Verify duplicate job application prevention | 1. Log in and navigate to a job for which the user has already applied.<br>2. Attempt to click the "Apply" button or submit the application form. | The "Apply" button is disabled and displays "Already Applied". System prevents double submission. |
| **TC009** | Verify job application without login | 1. Navigate to a job details page as an unauthenticated guest.<br>2. Click the "Apply Now" button. | User is redirected to the Login page with a banner: "Please log in to apply for this job." |
| **TC010** | Verify unsupported resume file format upload | 1. Log in and navigate to a job details page.<br>2. Click "Apply Now".<br>3. Try uploading a text file "resume.txt" or executable "resume.exe".<br>4. Click "Submit Application". | Error message displayed: "Invalid file format. Only PDF and DOCX files are allowed." Submission is blocked. |
