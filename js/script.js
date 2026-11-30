const modal = document.querySelector(".modal");
const modalClose = document.querySelector(".modal-close");

const closeModal = () => {
  modal.classList.add("close");
};

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
