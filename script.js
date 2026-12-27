document.addEventListener("DOMContentLoaded", () => {
  const sleeve = document.querySelector(".record-sleeve");
  const toggleBtn = document.querySelector(".toggle-btn");
  if (!sleeve) return;

  const setOpen = (open) => {
    sleeve.classList.toggle("is-open", open);
    sleeve.setAttribute("aria-expanded", String(open));
    if (toggleBtn) {
      toggleBtn.textContent = open ? "Guardar disco" : "Sacar disco";
    }
  };

  // Mantener clic / botón por si alguien quiere guardarlo o volver a sacarlo
  sleeve.addEventListener("click", () => {
    const next = !sleeve.classList.contains("is-open");
    setOpen(next);
  });

  // Apertura automática con animación al entrar (móvil y escritorio)
  requestAnimationFrame(() => {
    setTimeout(() => {
      setOpen(true);
    }, 450);
  });
});
