
const currentYearElement = document.getElementById("currentYear");

if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear();
}

/* 2. Interactive DOM feature: time-based greeting.
   It appears only on the home page because only that page
   contains the .hero-content element. */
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

/* 3. Contact form validation.
   This is front-end validation only. It does not send or store messages. */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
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

    feedback.textContent = "Your information passed the form checks. Please email me directly to send your message.";
    feedback.style.color = "#198754";
    contactForm.reset();
  });
}

/* 4. Close the mobile Bootstrap navigation after a link is selected. */
const navbarMenu = document.getElementById("navbarMenu");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (navbarMenu && navbarMenu.classList.contains("show") && window.bootstrap) {
      const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
      menu.hide();
    }
  });
});
