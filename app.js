const menuBtn = document.querySelector(".menu");
const navLinks = document.querySelector(".nav-links");
const nav = document.querySelector("nav");
const product = document.querySelector(".product");
const pricing = document.querySelector(".pricing");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// change nav when scroll

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("active");
  } else {
    nav.classList.remove("active");
  }

  if (window.scrollY > 543) {
    product.classList.add("active");
  } else {
    product.classList.remove("active");
  }

  if (window.scrollY > 608) {
    pricing.classList.add("active");
  } else {
    pricing.classList.remove("active");
  }
});

window.addEventListener("load", () => {
  document.querySelector(".hero").classList.add("active");
  document.querySelector(".features").classList.add("active");
});

product.addEventListener("scroll", () => {
  console.log(product.scrollTop); // pixels scrolled inside the div
});

const rect = pricing.getBoundingClientRect();
