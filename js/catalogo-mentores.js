(function () {
  function alternarFavorito(botao) {
    const favorito = botao.getAttribute('aria-pressed') !== 'true';
    const nome = botao.getAttribute('aria-label').replace(/^(Favoritar|Remover)\s+/, '');

    botao.setAttribute('aria-pressed', String(favorito));
    botao.setAttribute('aria-label', `${favorito ? 'Remover' : 'Favoritar'} ${nome}`);
    botao.textContent = favorito ? '♥' : '♡';
  }

  document.querySelectorAll('.botao-favoritar').forEach(function (botao) {
    botao.setAttribute('aria-pressed', 'false');
    botao.addEventListener('click', function () {
      alternarFavorito(botao);
    });
  });
})();
