// Smooth scroll
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        const id = link.getAttribute("href");
        document.querySelector(id).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Contact form
document.getElementById("contactForm")
.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully!");
});