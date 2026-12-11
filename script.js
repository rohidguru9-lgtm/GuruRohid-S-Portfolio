
// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    menuBtn.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";

});


// Close Mobile Menu

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

    });

});


// Automatic Copyright Year

document.getElementById("year").textContent =
    new Date().getFullYear();


// Animated Statistics Counter

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            let current = 0;

            const increment = Math.max(1, Math.ceil(target / 50));

            const timer = setInterval(function() {

                current += increment;

                if (current >= target) {

                    current = target;

                    clearInterval(timer);

                }

                counter.textContent = current + "+";

            }, 40);

            counterObserver.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});


counters.forEach(function(counter) {

    counterObserver.observe(counter);

});


// Scroll Reveal Animation

const sections = document.querySelectorAll(".section");

const sectionObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            sectionObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


sections.forEach(function(section) {

    section.classList.add("reveal");

    sectionObserver.observe(section);

});


// Console Welcome Message

console.log("Welcome to Guru Rohid Portfolio!");
