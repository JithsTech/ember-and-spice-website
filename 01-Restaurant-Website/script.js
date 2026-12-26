// WhatsApp Reservation Integration

const reservationForm = document.getElementById("reservation-form");

// Replace this with the restaurant's WhatsApp number.
// Format: Country code + mobile number, without + or spaces.
const restaurantNumber = "919xxxxxxxxx";

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = reservationForm.querySelector(
        'input[type="text"]'
    ).value;

    const email = reservationForm.querySelector(
        'input[type="email"]'
    ).value;

    const date = reservationForm.querySelector(
        'input[type="date"]'
    ).value;

    const guests = reservationForm.querySelector(
        'select'
    ).value;

    const message = `
Hello Ember & Spice!

I would like to request a table reservation.

Name: ${name}
Email: ${email}
Date: ${date}
Guests: ${guests}

Please confirm availability.

Thank you!
    `;

    const whatsappURL =
        `https://wa.me/${restaurantNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});
// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    '.story-content, .story-image, .menu-heading, .menu-card, .review-card, .reservation-content'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('active');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});
// Mobile Navigation

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a link

document.querySelectorAll("#nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

    });

});
// Prevent past reservation dates
const reservationDate = document.getElementById("reservation-date");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

reservationDate.min = localToday;

// Back to Top Button
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
