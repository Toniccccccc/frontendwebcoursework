// Shared JavaScript for the portfolio website.
document.addEventListener("DOMContentLoaded", () => {
  // Keep the copyright year current on every page.
  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Mobile navigation: the same button works with mouse, touch and keyboard.
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });
  }

  // Project filter: hide cards that do not match the selected category.
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");
  const filterStatus = document.querySelector("#filter-status");
  const emptyState = document.querySelector("#empty-state");

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;
        let visibleCount = 0;

        filterButtons.forEach((filterButton) => {
          const isSelected = filterButton === button;
          filterButton.classList.toggle("is-active", isSelected);
          filterButton.setAttribute("aria-pressed", String(isSelected));
        });

        projectCards.forEach((card) => {
          const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
          card.hidden = !shouldShow;
          if (shouldShow) visibleCount += 1;
        });

        if (filterStatus) {
          filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}.`;
        }
        if (emptyState) emptyState.hidden = visibleCount !== 0;
      });
    });
  }

  // Contact form: validate in the browser only. No data is sent or stored.
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    const fields = [
      { id: "name", message: "Please enter your name (at least 2 characters)." },
      { id: "email", message: "Please enter a valid email address." },
      { id: "subject", message: "Please enter a subject." },
      { id: "message", message: "Please enter a message (at least 10 characters)." }
    ];
    const status = document.querySelector("#form-status");

    function validateField(field) {
      const input = document.getElementById(field.id);
      const error = document.getElementById(`${field.id}-error`);
      const isValid = input.checkValidity() && input.value.trim() !== "";
      input.setAttribute("aria-invalid", String(!isValid));
      error.textContent = isValid ? "" : field.message;
      return isValid;
    }

    fields.forEach((field) => {
      const input = document.getElementById(field.id);
      input.addEventListener("blur", () => validateField(field));
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") validateField(field);
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const results = fields.map(validateField);
      const allValid = results.every(Boolean);

      status.classList.toggle("success", allValid);
      status.textContent = allValid
        ? "The form is complete. This coursework demonstration does not send or store your details."
        : "Please correct the highlighted fields and try again.";

      if (!allValid) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
      }
    });
  }
});
