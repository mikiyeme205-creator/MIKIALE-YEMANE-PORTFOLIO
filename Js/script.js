
/* MIKIALE PORTFOLIO JAVASCRIPT */

/* 1. Copyright year */
const currentYearElement = document.getElementById("currentYear");

if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

/* 2. Time-based greeting */
const heroContent = document.querySelector(".hero-content");

if (heroContent) {
    const hour = new Date().getHours();

    let greeting = "Good evening!";

    if (hour < 12) {
        greeting = "Good morning!";
    } else if (hour < 18) {
        greeting = "Good afternoon!";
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

/* 3. Contact form validation */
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

/* 4. Mobile navigation */
const navbarMenu = document.getElementById("navbarMenu");

document.querySelectorAll(".navbar-nav .nav-link").forEach(function(link) {
    link.addEventListener("click", function() {
        if (navbarMenu &&
            navbarMenu.classList.contains("show") &&
            window.bootstrap) {

            bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
        }
    });
});

/* 5. Dark and light mode */
const themeToggle = document.getElementById("themeToggle");

function updateThemeButton() {
    if (!themeToggle) return;

    const darkMode = document.body.classList.contains("dark-mode");

    themeToggle.innerHTML = darkMode
        ? '<i class="bi bi-sun-fill"></i><span>Light</span>'
        : '<i class="bi bi-moon-stars-fill"></i><span>Dark</span>';

    themeToggle.setAttribute(
        "aria-label",
        darkMode ? "Switch to light mode" : "Switch to dark mode"
    );
}

/* Load previously selected theme */
let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("mikialePortfolioTheme") || "light";
} catch (error) {
    savedTheme = "light";
}

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeButton();

/* Switch theme when clicked */
if (themeToggle) {
    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        const selectedTheme =
            document.body.classList.contains("dark-mode")
                ? "dark"
                : "light";

        try {
            localStorage.setItem("mikialePortfolioTheme", selectedTheme);
        } catch (error) {
            // Theme switching still works without browser storage
        }

        updateThemeButton();
    });
}
