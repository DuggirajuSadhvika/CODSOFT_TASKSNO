
// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("active");

        menuBtn.textContent = navbar.classList.contains("active")
            ? "✕"
            : "☰";
    });

    // Close menu after clicking a navigation link
    document.querySelectorAll(".navbar a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
            menuBtn.textContent = "☰";
        });
    });
}

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".destination-card, .about-content, .about-quote, .feature-card"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});
