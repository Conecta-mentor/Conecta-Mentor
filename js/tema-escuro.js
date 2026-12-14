(function () {
  const chaveTema = "conecta-mentor-tema";
  let temaSalvo = null;

  try {
    temaSalvo = localStorage.getItem(chaveTema);
  } catch (_) {
    // Navegadores com armazenamento bloqueado ainda permitem alternar o tema.
  }

  const prefereEscuro = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const temaInicial = temaSalvo === "dark" || temaSalvo === "light"
    ? temaSalvo
    : (prefereEscuro ? "dark" : "light");

  function aplicarTema(escuro, salvar) {
    const tema = escuro ? "dark" : "light";
    document.documentElement.dataset.theme = tema;
    document.documentElement.style.colorScheme = tema;

    const controle = document.getElementById("alternar-tema");
    if (controle) {
      if (controle.matches('input[type="checkbox"]')) {
        controle.checked = escuro;
      } else {
        controle.setAttribute("aria-pressed", String(escuro));
        controle.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
        const icone = document.getElementById("icone-tema");
        if (icone) icone.className = escuro ? "fa-solid fa-sun" : "fa-solid fa-moon";
      }
    }

    if (salvar) {
      try { localStorage.setItem(chaveTema, tema); } catch (_) {}
    }
  }

  // Aplica a preferência imediatamente, mesmo com o script no <head>.
  aplicarTema(temaInicial === "dark", false);

  function configurarControle() {
    const controle = document.getElementById("alternar-tema");
    if (!controle) return;

    aplicarTema(document.documentElement.dataset.theme === "dark", false);

    if (controle.matches('input[type="checkbox"]')) {
      controle.addEventListener("change", function () {
        aplicarTema(controle.checked, true);
      });
    } else {
      controle.addEventListener("click", function () {
        aplicarTema(document.documentElement.dataset.theme !== "dark", true);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", configurarControle, { once: true });
  } else {
    configurarControle();
  }
})();
