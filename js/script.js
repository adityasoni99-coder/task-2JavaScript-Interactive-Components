const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});
// Dark Mode

const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
        themeToggle.textContent = "☀️";
    }else{
        localStorage.setItem("theme","light");
        themeToggle.textContent = "🌙";
    }

});
// Image Slider

const slider = document.getElementById("slider-image");

const images = [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
];

let index = 0;

function showImage(){
    slider.src = images[index];
}

document.querySelector(".next").onclick = function(){

    index++;

    if(index >= images.length){
        index = 0;
    }

    showImage();

}

document.querySelector(".prev").onclick = function(){

    index--;

    if(index < 0){
        index = images.length - 1;
    }

    showImage();

}

setInterval(function(){

    index++;

    if(index >= images.length){
        index = 0;
    }

    showImage();

},3000);

// Modal Popup

const modal = document.getElementById("myModal");
const openModal = document.getElementById("openModal");
const closeModal = document.querySelector(".close");
const closeBtn = document.getElementById("closeModal");

openModal.addEventListener("click", () => {
    modal.style.display = "block";
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {

    if(e.target === modal){

        modal.style.display = "none";

    }

});

/* ==========================
Contact Form Validation
========================== */

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const message = document.getElementById("message").value.trim();

    if(name.length < 3){
        alert("Name must be at least 3 characters.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address.");
        return;
    }

    const phonePattern = /^[0-9]{10}$/;

    if(!phonePattern.test(phone)){
        alert("Phone number must contain exactly 10 digits.");
        return;
    }

    if(message.length < 10){
        alert("Message should be at least 10 characters.");
        return;
    }

    alert("Form Submitted Successfully!");

    form.reset();

});

}
/* ==========================
Back To Top Button
========================== */

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

};

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
/* ==========================
Animated Counter
========================== */

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const target = Number(counter.getAttribute("data-target"));
    let count = 0;

    const updateCounter = () => {
        if (count < target) {
            count += Math.ceil(target / 50);

            if (count > target) {
                count = target;
            }

            counter.innerText = count;

            setTimeout(updateCounter, 50);
        }
    };

    updateCounter();
});