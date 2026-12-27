const mainPage = document.getElementById("mainPage");
const cardsContainer = document.getElementById("mainCardContainer");
const modal = document.getElementById("modal");
const openBtn = document.getElementById("addGameButton");
const closeBtn = document.getElementById("closeBtn");
function openModal() {
  modal.classList.add("show");
}

function closeModal() {
  modal.classList.remove("show");
}
openBtn.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);

/* Close when clicking outside the modal box */
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    closeModal();
  }
});

/* Close when pressing Escape */
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});


