// MOBILE MENU

function toggleMenu() {

    const menu = document.getElementById("navLinks");

    menu.classList.toggle("active");

}


// MENU BUTTON

const menuButton = document.getElementById("menuButton");

menuButton.addEventListener("click", toggleMenu);


// CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        document.getElementById("navLinks")
            .classList.remove("active");

    });

});