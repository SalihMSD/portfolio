// TYPING EFFECT

var typed = new Typed(".typing", {

  strings: [
    "Software Developer",
    "AI Enthusiast",
    "Frontend Developer",
    "Problem Solver",
    "FullStack Developer"
  ],

  typeSpeed: 70,
  backSpeed: 40,
  loop: true

});


// ACTIVE NAVBAR

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop;

    if(pageYOffset >= sectionTop - 200){
      current = section.getAttribute("id");
    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if(link.getAttribute("href").includes(current)){
      link.classList.add("active");
    }

  });

});

const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("nav-links");

if(menuToggle && mobileNav){

    menuToggle.addEventListener("click", () => {
        mobileNav.classList.toggle("active");
    });

}

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  ".about-card, .skill-card, .project-card, .achievement-card, .education-card, .certification-card, .contact-card"
);

window.addEventListener("scroll", reveal);

function reveal(){

  revealElements.forEach(element => {

    const windowHeight = window.innerHeight;

    const revealTop = element.getBoundingClientRect().top;

    const revealPoint = 100;

    if(revealTop < windowHeight - revealPoint){

      element.classList.add("show");

    }

  });

}

reveal();