// Satia Labs Website JavaScript

// SATIA LABS SDN BHD
// Website JavaScript Functions

document.addEventListener("DOMContentLoaded", function () {

    // Mobile Navigation
    const navbar = document.querySelector(".nav-links");

    if (navbar) {
        const menuButton = document.createElement("button");
        menuButton.textContent = "☰";
        menuButton.className = "menu-toggle";
        menuButton.setAttribute("aria-label", "Toggle navigation");

        const header = document.querySelector(".navbar");

        if (header) {
            header.insertBefore(menuButton, navbar);

            menuButton.addEventListener("click", function () {
                navbar.classList.toggle("show-menu");
            });
        }
    }

    // Contact Form
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value;
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {
                alert("Please complete all fields.");
                return;
            }

            const response = document.getElementById("formResponse");

            response.textContent =
                "Thank you, " + name +
                "! Your message has been recorded in this demo form.";

            contactForm.reset();
        });
    }

    // Current Year in Footer
    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

});
