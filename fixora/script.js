// let menuIcon = document.getElementById("menuIcon");
// let navLinks = document.getElementById("navLinks");

// menuIcon.addEventListener("click", () => {
//   navLinks.classList.toggle("active");
// });

// hamburger icon aur menu ko pakdo
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");
const navclose = document.getElementById("navclose");



// hamburger click → open / close
menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// menu ke andar kahin bhi click ho → close
navclose.addEventListener("click", () => {
  navLinks.classList.remove("active");
});



