// website functionality 

// Select the menu button
const menuBtn = document.getElementById("menu-btn");

// Select the navigation links
const navLinks = document.getElementById("nav-links");

// Open and close mobile menu
menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link
const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");

    });

});

// Automatically display current year
document.getElementById("year").textContent =
    new Date().getFullYear();
