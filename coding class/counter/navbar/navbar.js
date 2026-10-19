const navToggle = document.querySelector(".logo");
const links = document.querySelector(".links");


navToggle.addEventListener("click", function () {
  links.classList.toggle("show-links");
});