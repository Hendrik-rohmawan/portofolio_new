/* ================================
MENU MOBILE
================================ */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {


navMenu.classList.toggle("show");


});

/* ================================
TUTUP MENU SETELAH KLIK
================================ */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {


link.addEventListener("click", () => {

    navMenu.classList.remove("show");

});


});

/* ================================
DARK / LIGHT MODE
================================ */

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {


document.body.classList.toggle("light");

if (document.body.classList.contains("light")) {

    themeToggle.textContent = "🌙";

    localStorage.setItem("theme", "light");

} else {

    themeToggle.textContent = "☀";

    localStorage.setItem("theme", "dark");

}


});

/* ================================
SIMPAN TEMA
================================ */

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {


document.body.classList.add("light");

themeToggle.textContent = "🌙";


}

/* ================================
ACTIVE NAVBAR
================================ */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {


let current = "";

sections.forEach(section => {

    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {

        current = section.getAttribute("id");

    }

});


navLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {

        link.classList.add("active");

    }

});


});

/* ================================
BACK TO TOP
================================ */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {


if (window.scrollY > 500) {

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

/* ================================
FORM CONTACT
================================ */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {


event.preventDefault();

const name = document.getElementById("name").value;

alert(
    "Terima kasih, " +
    name +
    "! Pesan kamu sudah diterima."
);

contactForm.reset();


});

/* ================================
TAHUN OTOMATIS
================================ */

document.getElementById("year").textContent =
new Date().getFullYear();
