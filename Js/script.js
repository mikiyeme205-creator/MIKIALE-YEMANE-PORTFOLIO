
/* =====================================================
   MIKIALE YEMANE PORTFOLIO
   Shared JavaScript for all portfolio pages
   ===================================================== */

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
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (
            navbarMenu &&
            navbarMenu.classList.contains("show") &&
            window.bootstrap
        ) {
            const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            menu.hide();
        }

    });

});


/* 5. DARK AND LIGHT MODE */

const navbarContainer = document.querySelector("#mainNavbar .container");

if (navbarContainer) {

    // Create the theme button
    const themeButton = document.createElement("button");

    themeButton.type = "button";
    themeButton.id = "themeToggle";
    themeButton.className = "theme-toggle btn";

    // Read the previously selected theme
    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("mikialePortfolioTheme") || "light";
    } catch (error) {
        savedTheme = "light";
    }

    // Apply the saved theme
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    // Update the button text and icon
    function updateThemeButton() {

        const darkModeIsOn =
            document.body.classList.contains("dark-mode");

        if (darkModeIsOn) {
            themeButton.innerHTML =
                '<i class="bi bi-sun-fill"></i> Light';

            themeButton.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

        } else {
            themeButton.innerHTML =
                '<i class="bi bi-moon-stars-fill"></i> Dark';

            themeButton.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );
        }
    }

    // Switch between dark and light themes
    themeButton.addEventListener("click", function() {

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
            // Theme still works if browser storage is unavailable
        }

        updateThemeButton();

    });

    // Place the button in the navigation bar
    const navbarToggler =
        navbarContainer.querySelector(".navbar-toggler");

    if (navbarToggler) {
        navbarToggler.insertAdjacentElement(
            "beforebegin",
            themeButton
        );
    } else {
        navbarContainer.appendChild(themeButton);
    }

    // Show the correct button label on page load
    updateThemeButton();
}
