
/* LITTLE PAWS SANCTUARY */

/* SAFE LOCAL STORAGE */
function getApplications() {
    try {
        return JSON.parse(localStorage.getItem("applications")) || [];
    } catch {
        return [];
    }
}

function getAdoptionCart() {
    try {
        return JSON.parse(localStorage.getItem("adoptionCart")) || [];
    } catch {
        return [];
    }
}

/* CATEGORY FILTER */
const category = new URLSearchParams(location.search).get("category");

document.querySelectorAll(".pet-card").forEach(card => {
    if (category && card.dataset.category !== category) {
        card.style.display = "none";
    }
});

/* REGISTER SELECTED PET */
const petInput = document.getElementById("pet");

if (petInput) {
    const params = new URLSearchParams(location.search);
    const selectedPet = params.get("pet");

    if (selectedPet) {
        petInput.value = selectedPet;
    }
}

/* SUBMIT ADOPTION APPLICATION */
const adoptionForm = document.getElementById("adoptionForm");

if (adoptionForm) {
    adoptionForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const application = {
            applicationId: Date.now(),
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            pet: document.getElementById("pet").value.trim(),
            address: document.getElementById("address").value.trim(),
            reason: document.getElementById("reason").value.trim(),
            status: "Pending",
            date: new Date().toLocaleString()
        };

        if (!application.pet) {
            alert("Please select a pet!");
            return;
        }

        const applications = getApplications();

        applications.push(application);

        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );

        document.getElementById("successMessage").textContent =
            "❤️ Application submitted successfully!";

        adoptionForm.reset();

        alert("Your adoption application has been saved!");
    });
}

/* ADD PET TO ADOPTION CART */

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", function() {

        const petCard = button.closest(".pet-card");

        const petName = petCard.querySelector("h3").textContent.trim();

        let cart = JSON.parse(localStorage.getItem("adoptionCart")) || [];

        if (cart.includes(petName)) {
            alert(petName + " is already in your cart!");
            return;
        }

        cart.push(petName);

        localStorage.setItem("adoptionCart", JSON.stringify(cart));

        alert("❤️ " + petName + " added to your Adoption Cart!");

    });

});

/* DISPLAY APPLICATION HISTORY */
const historyContainer = document.getElementById("applicationHistory");

if (historyContainer) {
    const applications = getApplications();

    if (applications.length === 0) {
        historyContainer.innerHTML =
            "<p>No adoption applications submitted yet.</p>";
    } else {
        historyContainer.innerHTML = applications.map(app => `
            <div class="history-card">
                <h3>Application #${app.applicationId}</h3>
                <p><strong>Applicant:</strong> ${escapeHTML(app.name)}</p>
                <p><strong>Pet:</strong> ${escapeHTML(app.pet)}</p>
                <p><strong>Date:</strong> ${escapeHTML(app.date || "")}</p>
                <p><strong>Status:</strong> ${escapeHTML(app.status)}</p>
            </div>
        `).join("");
    }
}

/* DISPLAY ADOPTION CART */
const cartContainer = document.getElementById("cartItems");

if (cartContainer) {
    displayCart();
}

function displayCart() {
    const container = document.getElementById("cartItems");
    if (!container) return;

    const cart = getAdoptionCart();

    if (cart.length === 0) {
        container.innerHTML = "<p>Your adoption cart is empty 🐾</p>";
        return;
    }

    container.innerHTML = cart.map(pet => `
        <div class="history-card">
            <h3>${escapeHTML(pet)}</h3>
            <a href="register.html?pet=${encodeURIComponent(pet)}"
               class="btn">Apply to Adopt ❤️</a>
            <button class="remove-cart" data-pet="${escapeHTML(pet)}">
                Remove
            </button>
        </div>
    `).join("");

    container.querySelectorAll(".remove-cart").forEach(button => {
        button.addEventListener("click", function() {
            const pet = button.dataset.pet;

            const updatedCart = getAdoptionCart()
                .filter(item => item !== pet);

            localStorage.setItem(
                "adoptionCart",
                JSON.stringify(updatedCart)
            );

            displayCart();
        });
    });
}

/* SAFE TEXT DISPLAY */
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}
