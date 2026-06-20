// Mock Job Openings Data
const jobsData = [
    {
        id: 1,
        title: "QA Engineer (Automation)",
        company: "Netflix",
        location: "Remote",
        type: "Full Time",
        salary: "$130k - $150k",
        desc: "We are looking for a Quality Assurance Automation Engineer to build resilient automated test suites for our core video delivery platform. Experience with Selenium, Cypress, or Playwright is required."
    },
    {
        id: 2,
        title: "Software Engineer - Frontend",
        company: "Google",
        location: "Mountain View, CA",
        type: "Full Time",
        salary: "$145k - $170k",
        desc: "Join the search frontend team to build high-performance web experiences. Experience with TypeScript, React, and performance profiling is highly desired."
    },
    {
        id: 3,
        title: "Backend Developer (Go / Node)",
        company: "Stripe",
        location: "Seattle, WA",
        type: "Full Time",
        salary: "$150k - $180k",
        desc: "Design stable APIs and microservices handling millions of financial operations. Strong fundamentals in relational databases, caching systems, and scale architectures."
    },
    {
        id: 4,
        title: "Senior Product Designer",
        company: "Figma",
        location: "San Francisco, CA",
        type: "Contract",
        salary: "$90 - $115 / hr",
        desc: "Design the future of collaborative vector editors. You will lead UI/UX iterations, create prototypes, and build component assets for cross-platform apps."
    },
    {
        id: 5,
        title: "QA Lead (Manual & Automation)",
        company: "Spotify",
        location: "Remote",
        type: "Full Time",
        salary: "$140k - $160k",
        desc: "Lead a high-performing QA team focused on testing our audio streaming client across iOS, Android, and web. Expert-level knowledge of end-to-end integration flows and regression testing methodologies is required."
    },
    {
        id: 6,
        title: "Full Stack Engineer (React & Rails)",
        company: "Airbnb",
        location: "San Francisco, CA",
        type: "Full Time",
        salary: "$160k - $190k",
        desc: "Develop product-facing features for international guest travel dashboards. Deep expertise in JavaScript, modern React APIs, Ruby on Rails, and schema migrations is preferred."
    },
    {
        id: 7,
        title: "Mobile App Developer (Flutter)",
        company: "Uber",
        location: "Seattle, WA",
        type: "Full Time",
        salary: "$145k - $175k",
        desc: "Build next-generation ride hailing components using Flutter and Dart. Strong fundamentals in mobile state management, offline sync, performance optimization, and location tracking APIs."
    },
    {
        id: 8,
        title: "DevOps Infrastructure Engineer",
        company: "AWS",
        location: "New York, NY",
        type: "Full Time",
        salary: "$155k - $180k",
        desc: "Design and implement scalable CI/CD pipelines, container orchestration environments, and Infrastructure as Code using Terraform, Kubernetes, and CloudFormation."
    }
];

// Mock In-Memory User Database
const registeredUsers = [
    {
        name: "John Doe",
        email: "test@gmail.com",
        password: "123456",
        preference: "QA Engineer",
        avatar: "JD"
    }
];

// Application State
let appState = {
    isLoggedIn: false,
    currentUser: null,
    appliedJobs: [], // array of job IDs
    activeJobId: null,
    bugMode: true // QA buggy mode enabled by default
};

// DOM Elements
const navbar = document.getElementById("navbar");
const navFindJobs = document.getElementById("nav-find-jobs");
const loginNavBtn = document.getElementById("login-nav-btn");
const registerNavBtn = document.getElementById("register-nav-btn");
const userProfileWidget = document.getElementById("user-profile-widget");
const dropdownUserName = document.getElementById("dropdown-user-name");
const dropdownUserEmail = document.getElementById("dropdown-user-email");
const avatarLetters = document.getElementById("avatar-letters");
const logoutBtn = document.getElementById("logout-btn");
const themeToggleBtn = document.getElementById("theme-toggle-btn");

// Modals
const loginModal = document.getElementById("login-modal");
const loginCloseBtn = document.getElementById("login-close-btn");
const loginForm = document.getElementById("login-form");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const emailErrorMsg = document.getElementById("email-error-msg");
const passwordErrorMsg = document.getElementById("password-error-msg");
const forgotPwdLink = document.getElementById("forgot-pwd-link");
const goToRegisterLink = document.getElementById("go-to-register-link");

const registerModal = document.getElementById("register-modal");
const registerCloseBtn = document.getElementById("register-close-btn");
const registerForm = document.getElementById("register-form");
const regName = document.getElementById("reg-name");
const regEmail = document.getElementById("reg-email");
const regPassword = document.getElementById("reg-password");
const regPrefRole = document.getElementById("reg-pref-role");
const regNameError = document.getElementById("reg-name-error");
const regEmailError = document.getElementById("reg-email-error");
const regPasswordError = document.getElementById("reg-password-error");
const regPrefError = document.getElementById("reg-pref-error");
const goToLoginLink = document.getElementById("go-to-login-link");

const applyModal = document.getElementById("apply-modal");
const applyCloseBtn = document.getElementById("apply-close-btn");
const modalJobTitle = document.getElementById("modal-job-title");
const modalJobCompany = document.getElementById("modal-job-company");
const modalJobLocation = document.getElementById("modal-job-location");
const modalJobType = document.getElementById("modal-job-type");
const modalJobSalary = document.getElementById("modal-job-salary");
const modalJobDesc = document.getElementById("modal-job-desc");

const uploadZone = document.getElementById("upload-zone");
const uploadZoneText = document.getElementById("upload-zone-text");
const resumeFile = document.getElementById("resume-file");
const resumeErrorMsg = document.getElementById("resume-error-msg");
const submitApplicationBtn = document.getElementById("submit-application-btn");
const applicationFormContainer = document.getElementById("application-form-container");
const appliedStateMessage = document.getElementById("applied-state-message");

const searchKeyword = document.getElementById("search-keyword");
const searchLocation = document.getElementById("search-location");
const searchSubmitBtn = document.getElementById("search-submit-btn");
const jobsGridContainer = document.getElementById("jobs-grid-container");
const searchPrefsRow = document.getElementById("search-prefs-row");
const matchPrefsCheckbox = document.getElementById("match-prefs-checkbox");
const userPrefSummary = document.getElementById("user-pref-summary");

const dashboardSection = document.getElementById("dashboard-section");
const dashboardApplicationsList = document.getElementById("dashboard-applications-list");
const noApplicationsText = document.getElementById("no-applications-text");

const errorAlert = document.getElementById("error-alert");
const alertTitle = document.getElementById("alert-title");
const alertMessage = document.getElementById("alert-message");
const alertCloseBtn = document.getElementById("alert-close-btn");

// QA Control Panel Toggle Switch
const bugModeSwitch = document.getElementById("bug-mode-switch");
const qaPanelToggle = document.getElementById("qa-panel-toggle");
const qaPanelBody = document.getElementById("qa-panel-body");
const qaToggleArrow = document.getElementById("qa-toggle-arrow");

const simReviewed = document.getElementById("sim-reviewed");
const simShortlisted = document.getElementById("sim-shortlisted");
const simRejected = document.getElementById("sim-rejected");

// Load Initial Jobs Grid
renderJobs(jobsData);

// Initialize Theme from Local Storage
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeToggleBtn.innerText = "☀️";
} else {
    themeToggleBtn.innerText = "🌙";
}

// Event Listeners
themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        themeToggleBtn.innerText = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeToggleBtn.innerText = "🌙";
        localStorage.setItem("theme", "light");
    }
});

navFindJobs.addEventListener("click", (e) => {
    e.preventDefault();
    searchKeyword.value = "";
    searchLocation.value = "";
    matchPrefsCheckbox.checked = false;
    renderJobs(jobsData);
    const searchCard = document.getElementById("search-card");
    if (searchCard) {
        searchCard.scrollIntoView({ behavior: "smooth" });
    }
    searchKeyword.focus();
});

loginNavBtn.addEventListener("click", () => showModal(loginModal));
loginCloseBtn.addEventListener("click", () => hideModal(loginModal));
registerNavBtn.addEventListener("click", () => showModal(registerModal));
registerCloseBtn.addEventListener("click", () => hideModal(registerModal));
applyCloseBtn.addEventListener("click", () => hideModal(applyModal));
logoutBtn.addEventListener("click", logoutUser);
searchSubmitBtn.addEventListener("click", handleSearch);

matchPrefsCheckbox.addEventListener("change", () => {
    handleSearch();
});

goToRegisterLink.addEventListener("click", (e) => {
    e.preventDefault();
    hideModal(loginModal);
    showModal(registerModal);
});

goToLoginLink.addEventListener("click", (e) => {
    e.preventDefault();
    hideModal(registerModal);
    showModal(loginModal);
});

bugModeSwitch.addEventListener("change", (e) => {
    appState.bugMode = e.target.checked;
    console.log("Bug mode set to: " + appState.bugMode);
    if (!appState.bugMode) {
        document.body.style.opacity = "1";
        document.body.style.pointerEvents = "auto";
        hideAlert();
    }
});

qaPanelToggle.addEventListener("click", () => {
    if (qaPanelBody.style.display === "none") {
        qaPanelBody.style.display = "block";
        qaToggleArrow.innerText = "▲";
    } else {
        qaPanelBody.style.display = "none";
        qaToggleArrow.innerText = "▼";
    }
});

simReviewed.addEventListener("click", () => updateDashboardJobStatus("reviewed"));
simShortlisted.addEventListener("click", () => updateDashboardJobStatus("shortlisted"));
simRejected.addEventListener("click", () => updateDashboardJobStatus("rejected"));

const pwdToggleBtn = document.getElementById("pwd-toggle-btn");
pwdToggleBtn.addEventListener("click", () => {
    if (loginPassword.type === "password") {
        loginPassword.type = "text";
        pwdToggleBtn.innerText = "🔒";
    } else {
        loginPassword.type = "password";
        pwdToggleBtn.innerText = "👁️";
    }
});

// Registration Submit Logic (First Registration)
registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Clear validation states
    regNameError.innerText = "";
    regEmailError.innerText = "";
    regPasswordError.innerText = "";
    regPrefError.innerText = "";

    const nameVal = regName.value.trim();
    const emailVal = regEmail.value.trim();
    const passwordVal = regPassword.value.trim();
    const prefVal = regPrefRole.value;

    let hasError = false;

    if (nameVal === "") {
        regNameError.innerText = "Full Name is required";
        hasError = true;
    }

    if (emailVal === "") {
        regEmailError.innerText = "Email is required";
        hasError = true;
    } else {
        const emailRegex = /^[\w\.\+\-]+@[\w\.\-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(emailVal)) {
            regEmailError.innerText = "Invalid email format";
            hasError = true;
        } else {
            // Check duplicate email
            const emailExists = registeredUsers.some(u => u.email.toLowerCase() === emailVal.toLowerCase());
            if (emailExists) {
                regEmailError.innerText = "Email is already registered";
                hasError = true;
            }
        }
    }

    if (passwordVal === "") {
        regPasswordError.innerText = "Password is required";
        hasError = true;
    } else if (passwordVal.length < 6) {
        regPasswordError.innerText = "Password must be at least 6 characters";
        hasError = true;
    }

    if (prefVal === "") {
        regPrefError.innerText = "Please select a job preference";
        hasError = true;
    }

    if (hasError) return;

    // Create avatar initials
    const initials = nameVal.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();

    // Register User
    const newUser = {
        name: nameVal,
        email: emailVal,
        password: passwordVal,
        preference: prefVal,
        avatar: initials
    };
    registeredUsers.push(newUser);

    // Reset fields
    regName.value = "";
    regEmail.value = "";
    regPassword.value = "";
    regPrefRole.value = "";

    alert("Registration Successful! Please log in with your new credentials.");
    
    // Switch to Login modal
    hideModal(registerModal);
    loginEmail.value = newUser.email; // Prefill email for convenience
    showModal(loginModal);
});

// Login Submit Logic (Then Login)
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailVal = loginEmail.value.trim();
    const passwordVal = loginPassword.value.trim();
    
    emailErrorMsg.innerText = "";
    passwordErrorMsg.innerText = "";

    let hasError = false;

    if (emailVal === "") {
        emailErrorMsg.innerText = "Email is required";
        hasError = true;
    }
    if (passwordVal === "") {
        passwordErrorMsg.innerText = "Password is required";
        hasError = true;
    }

    if (hasError) return;

    // Validate email format
    const emailRegex = /^[\w\.\+\-]+@[\w\.\-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailVal)) {
        emailErrorMsg.innerText = "Invalid email format";
        return;
    }

    // Authenticate dynamically against registered DB
    const userMatched = registeredUsers.find(u => u.email.toLowerCase() === emailVal.toLowerCase() && u.password === passwordVal);

    if (userMatched) {
        loginUser(userMatched);
        hideModal(loginModal);
    } else {
        passwordErrorMsg.innerText = "Invalid email or password";
    }
});

forgotPwdLink.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Forgot Password workflow triggered! A password reset link has been dispatched to: " + (loginEmail.value || "your email"));
});

uploadZone.addEventListener("click", () => {
    resumeFile.click();
});

resumeFile.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
        const allowedTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
        const maxSizeBytes = 5 * 1024 * 1024;
        
        resumeErrorMsg.innerText = "";

        if (!allowedTypes.includes(file.type) && !file.name.endsWith(".pdf") && !file.name.endsWith(".docx")) {
            resumeErrorMsg.innerText = "Invalid file format. Only PDF and DOCX files are allowed.";
            resumeFile.value = "";
            uploadZoneText.innerText = "Drag & drop or click to upload file";
            return;
        }

        if (file.size > maxSizeBytes) {
            resumeErrorMsg.innerText = "File exceeds the 5MB limit. Please upload a smaller file.";
            resumeFile.value = "";
            uploadZoneText.innerText = "Drag & drop or click to upload file";
            return;
        }

        uploadZoneText.innerText = "Selected: " + file.name + " (" + (file.size / (1024 * 1024)).toFixed(2) + " MB)";
    }
});

submitApplicationBtn.addEventListener("click", () => {
    if (!appState.isLoggedIn) {
        alert("Please log in to apply for this job.");
        showModal(loginModal);
        return;
    }

    if (!resumeFile.files[0]) {
        resumeErrorMsg.innerText = "Please upload a resume to submit application.";
        return;
    }

    if (appState.appliedJobs.includes(appState.activeJobId) && !appState.bugMode) {
        alert("You have already applied for this job.");
        return;
    }

    appState.appliedJobs.push(appState.activeJobId);
    
    resumeFile.value = "";
    uploadZoneText.innerText = "Drag & drop or click to upload file";
    resumeErrorMsg.innerText = "";

    if (!appState.bugMode) {
        applicationFormContainer.style.display = "none";
        appliedStateMessage.style.display = "block";
    } else {
        alert("Application Submitted successfully! (Duplicate submissions allowed in Bug Mode)");
    }

    renderDashboard();
    
    setTimeout(() => {
        hideModal(applyModal);
    }, 1200);
});

alertCloseBtn.addEventListener("click", () => {
    hideAlert();
});

// Function Declarations
function showModal(modal) {
    modal.style.display = "flex";
}

function hideModal(modal) {
    modal.style.display = "none";
}

function loginUser(user) {
    appState.isLoggedIn = true;
    appState.currentUser = user;
    
    loginNavBtn.style.display = "none";
    registerNavBtn.style.display = "none";
    userProfileWidget.style.display = "flex";
    avatarLetters.innerText = user.avatar;
    dropdownUserName.innerText = user.name;
    dropdownUserEmail.innerText = user.email;

    // Show dashboard
    document.querySelectorAll(".hide-logged-out").forEach(el => {
        el.style.display = "block";
    });

    // Populate Job Preference banner
    userPrefSummary.innerText = user.preference;
    matchPrefsCheckbox.checked = false; // reset
    searchPrefsRow.style.display = "block";

    renderDashboard();
    renderJobs(jobsData);
}

function logoutUser() {
    appState.isLoggedIn = false;
    appState.currentUser = null;
    
    loginNavBtn.style.display = "inline-flex";
    registerNavBtn.style.display = "inline-flex";
    userProfileWidget.style.display = "none";

    // Hide dashboard
    document.querySelectorAll(".hide-logged-out").forEach(el => {
        el.style.display = "none";
    });

    searchPrefsRow.style.display = "none";
    matchPrefsCheckbox.checked = false;

    renderJobs(jobsData);
}

function renderJobs(jobs) {
    jobsGridContainer.innerHTML = "";
    if (jobs.length === 0) {
        jobsGridContainer.innerHTML = `<p class="empty-state-text">No jobs match your search queries.</p>`;
        return;
    }

    jobs.forEach(job => {
        // Check if this matches user preference to add a visual highlight tag
        const isPrefMatch = appState.isLoggedIn && job.title.includes(appState.currentUser.preference);
        
        const card = document.createElement("div");
        card.className = "job-card";
        card.innerHTML = `
            <div>
                <div class="job-card-header">
                    <div>
                        <h3 class="job-title">${job.title}</h3>
                        <p class="company-name">${job.company}</p>
                    </div>
                    <span class="company-logo">${job.company[0]}</span>
                </div>
                <div class="job-meta-row">
                    <span class="job-tag job-tag-primary">${job.type}</span>
                    <span class="job-tag">${job.location}</span>
                    ${isPrefMatch ? '<span class="job-tag" style="background-color: var(--success-bg); color: var(--success);">★ Matches Preference</span>' : ''}
                </div>
                <p class="job-description-excerpt">${job.desc.substring(0, 100)}...</p>
            </div>
            <div class="job-card-footer">
                <span class="job-salary">${job.salary}</span>
                <button class="btn btn-secondary btn-xs">View & Apply</button>
            </div>
        `;
        card.addEventListener("click", () => openJobDetails(job));
        jobsGridContainer.appendChild(card);
    });
}

function openJobDetails(job) {
    appState.activeJobId = job.id;
    modalJobTitle.innerText = job.title;
    modalJobCompany.innerText = job.company;
    modalJobLocation.innerText = job.location;
    modalJobType.innerText = job.type;
    modalJobSalary.innerText = job.salary;
    modalJobDesc.innerText = job.desc;

    if (appState.appliedJobs.includes(job.id) && !appState.bugMode) {
        applicationFormContainer.style.display = "none";
        appliedStateMessage.style.display = "block";
    } else {
        applicationFormContainer.style.display = "block";
        appliedStateMessage.style.display = "none";
    }

    showModal(applyModal);
}

function handleSearch() {
    const kw = searchKeyword.value.trim().toLowerCase();
    const loc = searchLocation.value.trim().toLowerCase();

    const specialCharRegex = /[@#$%^&*]/;
    if (specialCharRegex.test(kw) || specialCharRegex.test(loc)) {
        if (appState.bugMode) {
            showCrashScreen();
            return;
        } else {
            showAlert("Search Notification", "No results found for your query containing special characters. Please try standard keywords.");
            renderJobs([]);
            return;
        }
    }

    let filtered = jobsData.filter(job => {
        const matchKw = job.title.toLowerCase().includes(kw) || job.company.toLowerCase().includes(kw) || job.desc.toLowerCase().includes(kw);
        const matchLoc = job.location.toLowerCase().includes(loc);
        return matchKw && matchLoc;
    });

    // Dynamic Job Generator Fallback: If no matches are found, spawn matching jobs on-the-fly!
    if (filtered.length === 0 && (kw !== "" || loc !== "")) {
        const capitalize = (str) => str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        const companyName = kw ? capitalize(kw) : "TechCorp";
        const locationName = loc ? capitalize(loc) : "Remote";
        
        const isQaKeyword = kw.includes("qa") || kw.includes("test") || kw.includes("quality");
        
        const qaRoles = [
            "QA Automation Analyst",
            "Software Test Engineer",
            "Lead Quality Analyst",
            "Automation Architect",
            "Performance Test Consultant",
            "Manual Testing Specialist",
            "Mobile App Tester",
            "Security QA Specialist"
        ];
        
        const devRoles = [
            "React Frontend Engineer",
            "Python Backend Developer",
            "Cloud DevOps Engineer",
            "Full Stack Web Developer",
            "Flutter Mobile Engineer",
            "Database Solutions Architect",
            "Systems Security Analyst",
            "UI/UX Implementation Dev"
        ];

        // Randomly select 3 unique titles from the target role pool
        const rolePool = isQaKeyword ? qaRoles : devRoles;
        const poolCopy = [...rolePool];
        const selectedRoles = [];
        for (let i = 0; i < 3; i++) {
            const randIdx = Math.floor(Math.random() * poolCopy.length);
            selectedRoles.push(poolCopy.splice(randIdx, 1)[0]);
        }
        
        const dynamicJobs = [
            {
                id: jobsData.length + 1,
                title: selectedRoles[0],
                company: companyName,
                location: locationName,
                type: "Full Time",
                salary: "$120k - $145k",
                desc: `Exciting opportunity at ${companyName} for a skilled ${selectedRoles[0]} in ${locationName}. You will collaborate with dynamic engineering teams to solve scale challenges.`
            },
            {
                id: jobsData.length + 2,
                title: selectedRoles[1],
                company: companyName,
                location: locationName,
                type: "Full Time",
                salary: "$95k - $115k",
                desc: `Join the team at ${companyName} in ${locationName}. We are seeking a passionate ${selectedRoles[1]} ready to design end-to-end features and improve systems.`
            },
            {
                id: jobsData.length + 3,
                title: selectedRoles[2],
                company: companyName,
                location: locationName,
                type: "Contract",
                salary: "$65 - $80 / hr",
                desc: `Contract role at ${companyName} in ${locationName}. Support deployment automation pipelines or end-to-end testing cycles as a ${selectedRoles[2]}.`
            }
        ];

        // Insert new jobs into our database
        dynamicJobs.forEach(dj => {
            const alreadyExists = jobsData.some(j => j.title.toLowerCase() === dj.title.toLowerCase() && j.company.toLowerCase() === dj.company.toLowerCase() && j.location.toLowerCase() === dj.location.toLowerCase());
            if (!alreadyExists) {
                jobsData.push(dj);
            }
        });

        // Re-filter now that the listings exist in jobsData
        filtered = jobsData.filter(job => {
            const matchKw = job.title.toLowerCase().includes(kw) || job.company.toLowerCase().includes(kw) || job.desc.toLowerCase().includes(kw);
            const matchLoc = job.location.toLowerCase().includes(loc);
            return matchKw && matchLoc;
        });
    }

    // Handle Registered Preference matching filter
    if (appState.isLoggedIn && matchPrefsCheckbox.checked) {
        const prefRole = appState.currentUser.preference.toLowerCase();
        filtered = filtered.filter(job => job.title.toLowerCase().includes(prefRole));
    }

    renderJobs(filtered);
}

function renderDashboard() {
    dashboardApplicationsList.innerHTML = "";
    
    // Extract jobs applied (duplicates allowed in Bug Mode, so mapping instead of unique filtering)
    let appliedList = [];
    appState.appliedJobs.forEach(jobId => {
        const jobMatch = jobsData.find(j => j.id === jobId);
        if (jobMatch) {
            appliedList.push(jobMatch);
        }
    });
    
    if (appliedList.length === 0) {
        dashboardApplicationsList.innerHTML = `<p class="empty-state-text">You haven't submitted any job applications yet.</p>`;
        return;
    }

    appliedList.forEach((job, index) => {
        const row = document.createElement("div");
        row.className = "dashboard-row";
        row.innerHTML = `
            <div class="dashboard-job-details">
                <h4>${job.title}</h4>
                <p>${job.company} &bull; ${job.location}</p>
            </div>
            <div style="display: flex; align-items: center; gap: 0.75rem;">
                <span class="status-badge status-badge-applied" id="status-badge-job-${index}">Applied</span>
                <button class="btn btn-danger btn-xs delete-app-btn" data-index="${index}">Withdraw</button>
            </div>
        `;
        row.querySelector(".delete-app-btn").addEventListener("click", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            appState.appliedJobs.splice(idx, 1);
            renderDashboard();
            renderJobs(jobsData);
        });
        dashboardApplicationsList.appendChild(row);
    });
}

function updateDashboardJobStatus(status) {
    if (appState.appliedJobs.length === 0) {
        alert("Please apply to at least one job first to update status.");
        return;
    }

    // Targets the first application row index
    const badge = document.getElementById("status-badge-job-0");
    
    if (badge) {
        badge.className = "status-badge";
        badge.innerText = status;
        
        if (status === "reviewed") {
            badge.classList.add("status-badge-reviewed");
        } else if (status === "shortlisted") {
            badge.classList.add("status-badge-shortlisted");
        } else if (status === "rejected") {
            badge.classList.add("status-badge-rejected");
        }
    }
}

function showAlert(title, message) {
    alertTitle.innerText = title;
    alertMessage.innerText = message;
    errorAlert.style.display = "flex";
}

function hideAlert() {
    errorAlert.style.display = "none";
}

function showCrashScreen() {
    const crashDiv = document.createElement("div");
    crashDiv.id = "crash-screen-overlay";
    crashDiv.style.position = "fixed";
    crashDiv.style.top = "0";
    crashDiv.style.left = "0";
    crashDiv.style.width = "100vw";
    crashDiv.style.height = "100vh";
    crashDiv.style.backgroundColor = "#fff";
    crashDiv.style.color = "#000";
    crashDiv.style.zIndex = "9999";
    crashDiv.style.padding = "4rem";
    crashDiv.style.fontFamily = "monospace";
    crashDiv.innerHTML = `
        <h1 style="color: red; font-size: 2rem; margin-bottom: 2rem;">HTTP 500 - Internal Server Error</h1>
        <p>An unhandled syntax exception occurred while processing the SQL search parser: java.sql.SQLSyntaxErrorException: ORA-00911: invalid character.</p>
        <p style="margin-top: 1rem;">Stack Trace:</p>
        <pre style="background: #f1f5f9; padding: 1rem; border-radius: 4px; overflow-x: auto; font-size: 0.85rem;">
at oracle.jdbc.driver.T4CTTIoer.processError(T4CTTIoer.java:450)
at oracle.jdbc.driver.T4CTTIoer.processError(T4CTTIoer.java:399)
at oracle.jdbc.driver.T4C8Oall.processError(T4C8Oall.java:821)
at oracle.jdbc.driver.T4CTTIfun.receive(T4CTTIfun.java:436)
at oracle.jdbc.driver.T4C8Oall.receive(T4C8Oall.java:708)
at oracle.jdbc.driver.T4CPreparedStatement.doOall8(T4CPreparedStatement.java:228)
at oracle.jdbc.driver.T4CPreparedStatement.executeForDescribe(T4CPreparedStatement.java:810)
at oracle.jdbc.driver.T4CPreparedStatement.executeMaybeDescribe(T4CPreparedStatement.java:896)
        </pre>
        <button id="reset-crash-btn" class="btn btn-danger" style="margin-top: 2rem;">Reset Environment (Fix Crash)</button>
    `;
    
    document.body.appendChild(crashDiv);
    
    document.getElementById("reset-crash-btn").addEventListener("click", () => {
        document.body.removeChild(crashDiv);
        appState.bugMode = false;
        bugModeSwitch.checked = false;
        searchKeyword.value = "";
        searchLocation.value = "";
        renderJobs(jobsData);
    });
}
