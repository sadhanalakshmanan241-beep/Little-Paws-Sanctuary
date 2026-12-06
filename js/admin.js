
const loginForm = document.getElementById("ownerLogin");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("ownerEmail").value;
        const password = document.getElementById("ownerPassword").value;

        if (email === "owner@littlepaws.com" &&
            password === "admin123") {

            sessionStorage.setItem("ownerLoggedIn", "true");
            window.location.href = "dashboard.html";

        } else {
            document.getElementById("loginMessage").textContent =
                "Invalid email or password!";
        }
    });
}

// OWNER DASHBOARD

const adminApplications = document.getElementById("adminApplications");

if (adminApplications) {

    if (sessionStorage.getItem("ownerLoggedIn") !== "true") {
        window.location.href = "login.html";
    }

    displayApplications();
}

function displayApplications() {

    const applications =
        JSON.parse(localStorage.getItem("applications")) || [];

    document.getElementById("totalApplications").textContent =
        applications.length;

    document.getElementById("pendingApplications").textContent =
        applications.filter(a => a.status === "Pending").length;

    document.getElementById("approvedApplications").textContent =
        applications.filter(a => a.status === "Approved").length;

    document.getElementById("rejectedApplications").textContent =
        applications.filter(a => a.status === "Rejected").length;

    if (applications.length === 0) {
        adminApplications.innerHTML =
            "<p>No applications received yet.</p>";
        return;
    }

    adminApplications.innerHTML = applications.map((app, index) => `
        <div class="history-card">
            <h3>${app.pet}</h3>
            <p><strong>Applicant:</strong> ${app.name}</p>
            <p><strong>Email:</strong> ${app.email}</p>
            <p><strong>Phone:</strong> ${app.phone}</p>
            <p><strong>Address:</strong> ${app.address}</p>
            <p><strong>Reason:</strong> ${app.reason}</p>
            <p><strong>Status:</strong> ${app.status}</p>

            <button class="btn" onclick="updateStatus(${index}, 'Approved')">
                Approve ❤️
            </button>

            <button class="btn" onclick="updateStatus(${index}, 'Rejected')">
                Reject
            </button>
        </div>
    `).join("");
}

function updateStatus(index, status) {

    const applications =
        JSON.parse(localStorage.getItem("applications")) || [];

    applications[index].status = status;

    localStorage.setItem("applications",
        JSON.stringify(applications));

    displayApplications();
}

// LOGOUT

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
    logoutButton.addEventListener("click", function() {
        sessionStorage.removeItem("ownerLoggedIn");
        window.location.href = "login.html";
    });
}

