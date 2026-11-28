// Comportamentos das duas paginas.

// Amplia a imagem ao clicar.
const zoom = document.querySelector("#zoom");
document.querySelectorAll(".shot").forEach(button => button.addEventListener("click", () => {
  const source = button.querySelector("img"), target = zoom.querySelector("img");
  target.src = source.src;
  target.alt = source.alt;
  zoom.showModal();
}));
zoom.addEventListener("click", () => zoom.close());

// Links com data-open abrem a resposta de destino (ex.: restauracao de fabrica).
document.querySelectorAll("[data-open]").forEach(link => link.addEventListener("click", () => {
  document.getElementById(link.dataset.open).open = true;
}));
