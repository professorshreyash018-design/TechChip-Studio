
// =================================
// TECHCHIP STUDIO - MAIN JAVASCRIPT
// =================================

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const links = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // CLOSE MENU AFTER CLICKING A LINK
    document.querySelectorAll("#navLinks a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });



    // Make the homepage product cards open the full products page.
    document.querySelectorAll(".homepage-product-card").forEach(card => {
        const openProducts = () => {
            window.location.href = "products.html";
        };

        card.addEventListener("click", event => {
            if (event.target.closest("a, button")) return;
            openProducts();
        });

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProducts();
            }
        });
    });

    // AUTOMATIC COPYRIGHT YEAR
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ACTIVE NAVIGATION HIGHLIGHT
    const sections = document.querySelectorAll("main section[id]");

    function updateActiveLink() {

        let currentSection = "home";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 130;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }

        });

        links.forEach(link => {

            const isActive =
                link.getAttribute("href") === "#" + currentSection;

            link.classList.toggle("active", isActive);

        });

    }

    window.addEventListener("scroll", updateActiveLink, {
        passive: true
    });

    updateActiveLink();

});
