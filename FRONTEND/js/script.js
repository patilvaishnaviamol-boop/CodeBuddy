// =========================
// CODEBUDDY SCRIPT
// =========================

console.log("🚀 CodeBuddy Loaded Successfully");

// -------------------------
// DARK / LIGHT MODE
// -------------------------

const themeBtn = document.getElementById("theme-btn");

if(themeBtn){

themeBtn.addEventListener("click", () => {

document.body.classList.toggle("light-mode");

if(document.body.classList.contains("light-mode")){

themeBtn.innerHTML = "☀️";

}else{

themeBtn.innerHTML = "🌙";

}

});

}

// -------------------------
// BUTTON CLICK EFFECT
// -------------------------

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

button.addEventListener("click", () => {

button.style.transform = "scale(0.95)";

setTimeout(() => {

button.style.transform = "scale(1)";

},150);

});

});

// -------------------------
// CARD HOVER ANIMATION
// -------------------------

const cards = document.querySelectorAll(
".language-card, .achievement-card, .stat-card"
);

cards.forEach(card => {

card.addEventListener("mouseenter", () => {

card.style.transition = "0.3s";

});

});

// -------------------------
// NEWSLETTER BUTTON
// -------------------------

const subscribeBtn = document.querySelector(".newsletter button");

if(subscribeBtn){

subscribeBtn.addEventListener("click", () => {

const emailInput =
document.querySelector(".newsletter input");

if(emailInput.value === ""){

alert("Please enter your email.");

}else{

alert(
"🎉 Thanks for subscribing to CodeBuddy!"
);

emailInput.value = "";

}

});

}

// -------------------------
// SCROLL REVEAL EFFECT
// -------------------------

window.addEventListener("scroll", () => {

const sections = document.querySelectorAll("section");

sections.forEach(section => {

const position = section.getBoundingClientRect().top;

const screenPosition = window.innerHeight / 1.2;

if(position < screenPosition){

section.style.opacity = "1";
section.style.transform = "translateY(0px)";

}

});

});

// Initial Style

const sections = document.querySelectorAll("section");

sections.forEach(section => {

section.style.opacity = "0";
section.style.transform = "translateY(50px)";
section.style.transition = "all 0.8s ease";

});

// -------------------------
// NAVBAR SHADOW ON SCROLL
// -------------------------

window.addEventListener("scroll", () => {

const navbar =
document.querySelector(".navbar");

if(window.scrollY > 50){

navbar.style.boxShadow =
"0 0 20px rgba(156,255,87,0.4)";

}else{

navbar.style.boxShadow = "none";

}

});

// -------------------------
// HERO TITLE ANIMATION
// -------------------------

const heroTitle =
document.querySelector(".hero-title");

if(heroTitle){

setInterval(() => {

heroTitle.style.transform =
"translateY(-5px)";

setTimeout(() => {

heroTitle.style.transform =
"translateY(0px)";

},500);

},1500);

}