const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});






// const alltButton = document.querySelector(".allt-button");
// const kaffeButton = document.querySelector(".kaffe-button");
// const bakatButton = document.querySelector(".bakat-button");
// const lunchButton = document.querySelector(".lunch-button");

// alltButton.addEventListener("click", function () {
//   console.log("Klick på alltButton");
  
// })

