document.addEventListener("DOMContentLoaded", function () {

const bookingForm = document.getElementById("bookingForm");

/* Booking Form */
if (bookingForm) {

bookingForm.addEventListener("submit", function (e) {
e.preventDefault();

alert("Appointment Booked Successfully ✅");

bookingForm.reset();
});

}

/* Navbar Change On Scroll */
window.addEventListener("scroll", function () {

const nav = document.querySelector(".navbar");

if (window.scrollY > 50) {
nav.classList.remove("bg-dark");
nav.classList.add("bg-primary","shadow");
} else {
nav.classList.remove("bg-primary","shadow");
nav.classList.add("bg-dark");
}

});

/* Smooth Scroll */
document.querySelectorAll(".nav-link").forEach(link => {

link.addEventListener("click", function(e){

let target = this.getAttribute("href");

if(target.startsWith("#")){

e.preventDefault();

document.querySelector(target).scrollIntoView({
behavior:"smooth"
});

}

});

});

});