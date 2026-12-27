const album = document.getElementById("album");
album.addEventListener("click", () => {
  const open = album.classList.toggle("is-open");
  album.setAttribute("aria-expanded", String(open));
});
