document.addEventListener("DOMContentLoaded", () => {
  const faqBtn = document.getElementById("faq-btn");
  const modal = document.getElementById("faq-modal");
  const closeBtn = document.getElementById("modal-close");

  if (faqBtn && modal && closeBtn) {
    // Open Modal
    faqBtn.addEventListener("click", () => {
      modal.classList.add("open");
    });

    // Close on 'X' Button Click
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("open");
    });

    // Close when clicking background backdrop
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("open");
      }
    });

    // Close on Escape Key Press
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        modal.classList.remove("open");
      }
    });
  }
});
