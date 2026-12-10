/* ---------- HAMBURGARMENY ---------- */
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

/* ---------- FILTRERING MENY ---------- */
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
    alltButton.classList.remove("is-active");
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
    removeIsActive();
    alltButton.classList.add("is-active");
    showAll();
  });

  kaffeButton.addEventListener("click", function () {
    removeIsActive();
    kaffeButton.classList.add("is-active");

    hideAll();
    kaffeSection.classList.remove("hidden");
  });

  bakatButton.addEventListener("click", function () {
    removeIsActive();
    bakatButton.classList.add("is-active");

    hideAll();
    bakatSection.classList.remove("hidden");
  });

  lunchButton.addEventListener("click", function () {
    removeIsActive();
    lunchButton.classList.add("is-active");

    hideAll();
    lunchSection.classList.remove("hidden");
  });
}

/* ---------- FORMULÄRVALIDERING ---------- */
const form = document.querySelector("#booking-form");

if (form) {
  const nameInput = document.querySelector("#name");
  const nameError = document.querySelector("#name-error");

  const emailInput = document.querySelector("#email");
  const emailError = document.querySelector("#email-error");

  const dateInput = document.querySelector("#date");
  const dateError = document.querySelector("#date-error");

  const timeInput = document.querySelector("#time");
  const timeError = document.querySelector("#time-error");

  const numberInput = document.querySelector("#number");
  const numberError = document.querySelector("#number-error");

  const confirmationDiv = document.querySelector(".confirmation-div");
  const confirmation = document.querySelector("#confirmation");

  const bookingSection = document.querySelector(".booking");

  const infoSection = document.querySelector(".info-section");

  const footer = document.querySelector("footer");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let allOk = true;

    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
    }

    if (emailInput.value.includes("@")) {
      emailError.classList.add("hidden");
    } else {
      emailError.classList.remove("hidden");
      allOk = false;
    }
    if (dateInput.value.trim() === "") {
      dateError.classList.remove("hidden");
      allOk = false;
    } else {
      dateError.classList.add("hidden");
    }
    if (timeInput.value.trim() === "") {
      timeError.classList.remove("hidden");
      allOk = false;
    } else {
      timeError.classList.add("hidden");
    }

    const number = Number(numberInput.value);

    if (number >= 1 && number <= 8) {
      numberError.classList.add("hidden");
    } else {
      numberError.classList.remove("hidden");
      allOk = false;
    }

    if (allOk) {
      bookingSection.classList.add("hidden");
      infoSection.classList.add("hidden");
      footer.classList.add("down");

      confirmation.classList.remove("hidden");
      confirmationDiv.classList.remove("hidden");

      confirmation.textContent =
        "Tack " +
        nameInput.value.trim() +
        "! Vi har tagit emot din bokning för " +
        number +
        " personer den " +
        dateInput.value.trim() +
        " kl " +
        timeInput.value.trim() +
        "." +
        " Du får en bekräftelse på " +
        emailInput.value.trim() +
        ".";
    } else {
      confirmation.classList.add("hidden");
    }
  });
}
