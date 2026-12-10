const botaoTema = document.getElementById("alternar-tema");
const iconeTema = document.getElementById("icone-tema");

botaoTema.addEventListener("click", function () {
  const temaEscuro = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = temaEscuro ? "dark" : "light";
  botaoTema.setAttribute("aria-pressed", String(temaEscuro));
  botaoTema.setAttribute("aria-label", temaEscuro ? "Ativar tema claro" : "Ativar tema escuro");
  iconeTema.className = temaEscuro ? "fa-solid fa-sun" : "fa-solid fa-moon";
});
