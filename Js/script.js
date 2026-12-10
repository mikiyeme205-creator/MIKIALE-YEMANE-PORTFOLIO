
/* MIKIALE PORTFOLIO JAVASCRIPT */

/* 1. AUTOMATIC COPYRIGHT YEAR */
const currentYearElement = document.getElementById("currentYear");

if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

/* 2. TIME-BASED GREETING */
const heroContent = document.querySelector(".hero-content");

if (heroContent) {
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good morning!";
    } else if (hour < 18) {
        greeting = "Good afternoon!";
    } else {
        greeting = "Good evening!";
    }

    const greetingElement = document.createElement("p");
    greetingElement.className = "dynamic-greeting";
    greetingElement.textContent = greeting;

    const heroLabel = heroContent.querySelector(".hero-label");

    if (heroLabel) {
        heroContent.insertBefore(greetingElement, heroLabel);
    } else {
        heroContent.prepend(greetingElement);
    }
}

/* 3. CONTACT FORM VALIDATION */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const feedback = document.getElementById("formFeedback");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!fullName || !email || !message) {
            feedback.textContent = "Please complete all fields.";
            feedback.style.color = "#dc3545";
            return;
        }

        if (!emailPattern.test(email)) {
            feedback.textContent = "Please enter a valid email address.";
            feedback.style.color = "#dc3545";
            return;
        }

        feedback.textContent =
            "Your information passed the form checks. Please email me directly to send your message.";

        feedback.style.color = "#198754";
        contactForm.reset();
    });
}

/* 4. MOBILE NAVIGATION */
const navbarMenu = document.getElementById("navbarMenu");

document.querySelectorAll(".navbar-nav .nav-link").forEach(function(link) {
    link.addEventListener("click", function() {
        if (
            navbarMenu &&
            navbarMenu.classList.contains("show") &&
            window.bootstrap
        ) {
            bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
        }
    });
});

/* 5. DARK AND LIGHT MODE */
const themeToggle = document.getElementById("themeToggle");

/* Read the saved theme */
let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("mikialePortfolioTheme") || "light";
} catch (error) {
    savedTheme = "light";
}

/* Apply saved theme */
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

/* Update button text and icon */
function updateThemeButton() {
    if (!themeToggle) return;

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        themeToggle.innerHTML =
            '<i class="bi bi-sun-fill"></i> <span>Light</span>';

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );
    } else {
        themeToggle.innerHTML =
            '<i class="bi bi-moon-stars-fill"></i> <span>Dark</span>';

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
    }
}

/* Switch themes when button is clicked */
if (themeToggle) {
    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        const selectedTheme =
            document.body.classList.contains("dark-mode")
                ? "dark"
                : "light";

        try {
            localStorage.setItem(
                "mikialePortfolioTheme",
                selectedTheme
            );
        } catch (error) {
            // Theme switching still works without browser storage
        }

        updateThemeButton();
    });
}


/* Set correct button when page loads */
updateThemeButton();

/* TEMPORARY ANDROID DEBUG TEST */
const debugBox = document.createElement("pre");

debugBox.style.cssText = `
    position: fixed;
    bottom: 10px;
    left: 10px;
    right: 10px;
    z-index: 999999;
    background: black;
    color: lime;
    padding: 12px;
    font-size: 13px;
    white-space: pre-wrap;
`;

debugBox.textContent =
    "JavaScript: LOADED\n" +
    "Theme button: " +
    (document.getElementById("themeToggle") ? "FOUND" : "NOT FOUND") +
    "\nBody: " +
    (document.body ? "FOUND" : "NOT FOUND");

document.body.appendChild(debugBox);

