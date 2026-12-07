const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

const alltButton = document.querySelector(".allt-button");
const kaffeButton = document.querySelector(".kaffe-button");
const bakatButton = document.querySelector(".bakat-button");
const lunchButton = document.querySelector(".lunch-button");

const kaffeSection = document.querySelector(".kaffe-section");
const bakatSection = document.querySelector(".bakat-section");
const lunchSection = document.querySelector(".lunch-section");

if (alltButton) {
  alltButton.classList.add("is-active");

  function removeIsActive() {
    kaffeButton.classList.remove("is-active");
    bakatButton.classList.remove("is-active");
    lunchButton.classList.remove("is-active");
  }

  function hideAll() {
    kaffeSection.classList.add("hidden");
    bakatSection.classList.add("hidden");
    lunchSection.classList.add("hidden");
  }
  function showAll() {
    kaffeSection.classList.remove("hidden");
    bakatSection.classList.remove("hidden");
    lunchSection.classList.remove("hidden");
  }

  alltButton.addEventListener("click", function () {

    alltButton.classList.add("is-active");
    removeIsActive();
    showAll();

  })

  kaffeButton.addEventListener("click", function () {
    removeIsActive();
    alltButton.classList.remove("is-active");
    kaffeButton.classList.add("is-active");

    hideAll();
    kaffeSection.classList.remove("hidden");

  })


  bakatButton.addEventListener("click", function () {
    removeIsActive();
    alltButton.classList.remove("is-active");
    bakatButton.classList.add("is-active");

    hideAll();
    bakatSection.classList.remove("hidden");
  })

  lunchButton.addEventListener("click", function () {

    removeIsActive();
    alltButton.classList.remove("is-active");
    lunchButton.classList.add("is-active");

    hideAll();
    lunchSection.classList.remove("hidden");
  })

}


