const sleeveBtn = document.getElementById("sleeveBtn");
const toggleBtn = document.getElementById("toggleBtn");
const hint = document.getElementById("hint");

function toggleVinyl() {
  const isOpen = sleeveBtn.classList.toggle("is-open");
  sleeveBtn.setAttribute("aria-expanded", String(isOpen));
  toggleBtn.textContent = isOpen ? "Guardar disco" : "Sacar disco";
  hint.textContent = isOpen
    ? "Desliza hacia abajo para ver la invitación"
    : "Toca la portada para sacar el disco";
}

sleeveBtn.addEventListener("click", toggleVinyl);
toggleBtn.addEventListener("click", toggleVinyl);
