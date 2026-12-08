
/* 1. DYNAMIC COPYRIGHT YEAR */

// Get the current year automatically
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* 2. TIME-BASED GREETING */

// Find the hero section
const heroContent = document.querySelector(".hero-content");

// Get the current hour
const currentHour = new Date().getHours();

// Choose a greeting based on the time
let greeting;

if (currentHour < 12) {
    greeting = "Good morning!";
} else if (currentHour < 18) {
    greeting = "Good afternoon!";
} else {
    greeting = "Good evening!";
}

// Create and display the greeting
if (heroContent) {
    const greetingElement = document.createElement("p");

    greetingElement.textContent = greeting;
    greetingElement.className = "dynamic-greeting";

    const heroLabel = heroContent.querySelector(".hero-label");

    if (heroLabel) {
        heroContent.insertBefore(greetingElement, heroLabel);
    }
}


/* 3. CONTACT FORM VALIDATION */

// Get the contact form and its elements
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get user input
        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Get the feedback paragraph
        const feedback = document.getElementById("formFeedback");

        // Email format validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        // Check whether any field is empty
        if (fullName === "" || email === "" || message === "") {

            feedback.textContent = "Please fill in all fields.";
            feedback.style.color = "#dc3545";

            return;
        }


        // Check whether the email is valid
        if (!emailPattern.test(email)) {

            feedback.textContent = "Please enter a valid email address.";
            feedback.style.color = "#dc3545";

            return;
        }


        // Display successful validation
        feedback.textContent =
            "Your information is valid! This demo form does not send messages yet. Please contact me by email.";

        feedback.style.color = "#198754";

        // Clear the form fields
        contactForm.reset();

    });

}


/* 4. MOBILE NAVIGATION */

// Get all navigation links
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

// Get the collapsible navigation menu
const navbarMenu = document.getElementById("navbarMenu");

// Close the mobile menu after selecting a link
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

