const album = document.getElementById("album");
const toggleBtn = document.getElementById("toggleBtn");
const hint = document.getElementById("hint");
const rsvpBtn = document.querySelector(".rsvp-btn");

function setAlbumState(isOpen) {
  album.classList.toggle("is-open", isOpen);
  album.setAttribute("aria-expanded", String(isOpen));
  toggleBtn.textContent = isOpen ? "Cerrar álbum" : "Abrir álbum";
  hint.style.opacity = isOpen ? "0" : "1";
}

function toggleAlbum() {
  const willOpen = !album.classList.contains("is-open");
  setAlbumState(willOpen);
}

album.addEventListener("click", toggleAlbum);
toggleBtn.addEventListener("click", toggleAlbum);

// Evita que al pulsar el botón de RSVP se cierre el álbum
rsvpBtn.addEventListener("click", (event) => {
  event.stopPropagation();
});
