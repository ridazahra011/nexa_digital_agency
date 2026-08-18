/* =================================
   NEXA DIGITAL SOLUTIONS
   Main JavaScript Logic
================================= */

document.addEventListener("DOMContentLoaded", () => {
    
    /* ---------- MOBILE MENU TOGGLE ---------- */
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.querySelector(".nav-links");
    const navItemLinks = document.querySelectorAll(".nav-links a");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            
            // Toggle hamburger / close icon
            const icon = menuBtn.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }
        });

        navItemLinks.forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                const icon = menuBtn.querySelector("i");
                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-xmark");
                }
            });
        });
    }

    /* ---------- NAVBAR SCROLL EFFECT ---------- */
    const navbar = document.querySelector(".navbar");

    if (navbar) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        });
    }

    /* ---------- SCROLL REVEAL ANIMATIONS ---------- */
    const revealElements = document.querySelectorAll(
        ".about-image, .about-content, .service-card, .project-card, .contact-info, .contact-form"
    );

    if (revealElements.length > 0 && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    }

    /* ---------- CONTACT FORM HANDLER ---------- */
    const contactForm = document.getElementById("contactForm");
    const feedbackEl = document.getElementById("formFeedback");

    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                showFeedback("Please fill out all required fields.", "red");
                return;
            }

            // Simple Email Regex check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFeedback("Please enter a valid email address.", "red");
                return;
            }

            showFeedback(`Thank you, ${name}! Your inquiry has been sent successfully.`, "#4ade80");
            contactForm.reset();
        });
    }

    function showFeedback(text, color) {
        if (feedbackEl) {
            feedbackEl.style.color = color;
            feedbackEl.style.marginTop = "15px";
            feedbackEl.style.fontSize = "0.85rem";
            feedbackEl.textContent = text;
        }
    }
});