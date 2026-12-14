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

  const botoesCategoria = document.querySelectorAll('.pilula-categoria');
  const cartoesMentores = document.querySelectorAll('.grade-mentores > li');

  botoesCategoria.forEach(function (botao) {
    botao.addEventListener('click', function () {
      const categoria = botao.textContent.trim();

      botoesCategoria.forEach(function (item) {
        const selecionado = item === botao;
        item.classList.toggle('ativa', selecionado);
        item.setAttribute('aria-pressed', String(selecionado));
      });

      cartoesMentores.forEach(function (cartao) {
        const area = cartao.querySelector('.etiqueta-area').textContent.trim();
        cartao.hidden = categoria !== 'Todas as áreas' && area !== categoria;
      });
    });
  });
})();
