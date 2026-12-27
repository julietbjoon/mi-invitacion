document.addEventListener("DOMContentLoaded", () => {
  const sleeve = document.querySelector(".record-sleeve");
  const toggleBtn = document.querySelector(".toggle-btn");
  if (!sleeve) return;

  let openedByScroll = false;
  let lastScrollY = window.scrollY;

  const setOpen = (open) => {
    sleeve.classList.toggle("is-open", open);
    sleeve.setAttribute("aria-expanded", String(open));
    if (toggleBtn) {
      toggleBtn.textContent = open ? "Guardar disco" : "Sacar disco";
    }
  };

  // Mantener clic / botón por si alguien interactúa ahí
  sleeve.addEventListener("click", () => {
    const next = !sleeve.classList.contains("is-open");
    setOpen(next);
  });

  // Abrir automáticamente al hacer scroll hacia abajo
  const handleScrollOpen = () => {
    const currentY = window.scrollY;
    const scrollingDown = currentY > lastScrollY;
    lastScrollY = currentY;

    if (!openedByScroll && scrollingDown && currentY > 24) {
      openedByScroll = true;
      setOpen(true);
    }
  };

  window.addEventListener("scroll", handleScrollOpen, { passive: true });
});
