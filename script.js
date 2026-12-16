// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("show");

    if (navigation.classList.contains("show")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});


// CLOSE MENU WHEN LINK IS CLICKED
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navigation.classList.remove("show");
        menuToggle.textContent = "☰";

    });

});


// ACTIVE NAVIGATION WHEN SCROLLING
const sections = document.querySelectorAll(
    "#home, #menu, #about, #contact"
);

window.addEventListener("scroll", function() {

    let current = "home";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".card, .about-container, .contact-card, .section-heading"
);

revealElements.forEach(function(element) {

    element.classList.add("reveal");

});

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {

    observer.observe(element);

});


// UPDATE FOOTER YEAR
const copyright = document.querySelector(".copyright");

copyright.textContent =
    "© " + new Date().getFullYear() +
    " Sourbelt Gummies Candy. All Rights Reserved.";