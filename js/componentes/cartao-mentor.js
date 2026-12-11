(function () {
    const raizProjeto = new URL('../../', document.currentScript.src);
    const caminho = (relativo) => new URL(relativo, raizProjeto).href;

    // Carrega a folha de estilo do componente caso a página tenha esquecido de incluí-la.
    function garantirFolhaDeEstilo(arquivo) {
        const href = caminho(arquivo);
        const jaCarregada = [...document.querySelectorAll('link[rel="stylesheet"]')]
            .some((link) => link.href === href);
        if (!jaCarregada) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            document.head.appendChild(link);
        }
    }

    const avatarGenerico = `
        <svg class="size-full text-white" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
            <circle cx="32" cy="24" r="12"/>
            <path d="M8 60c2-13 12-20 24-20s22 7 24 20z"/>
        </svg>`;

    const iconeEstrela = `
        <svg class="size-4 text-estrela" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z"/>
        </svg>`;

    function criarCartaoMentor(mentor) {
        garantirFolhaDeEstilo('css/componentes/cartao-mentor.css');

        const detalheNota = mentor.sessoes != null
            ? `${mentor.sessoes} sessões`
            : `${mentor.avaliacoes ?? 0} avaliações`;
        const destinoPerfil = mentor.perfil ? caminho(mentor.perfil) : caminho('catalogo-de-mentores.html');


        const cartao = document.createElement('article');
    const foto = mentor.foto
    ? `<img src="${mentor.foto}" alt="Foto de ${mentor.nome}" class="size-full object-cover">`
    : avatarGenerico;
        cartao.className = 'cartao-mentor flex flex-col gap-4 rounded-xl border border-borda-suave bg-white p-5 shadow-md';
        cartao.innerHTML = `
            <div class="flex items-center gap-4">
                <div class="avatar-mentor flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-400 lg:size-[4.5rem]">
                    ${foto}
                </div>
                <div class="min-w-0">
                    <h3 class="truncate font-titulo text-base font-bold text-texto-principal lg:text-lg">${mentor.nome}</h3>
                    <p class="text-xs font-medium text-vinho-principal">${mentor.cargo}</p>
                    <p class="mt-1 flex items-center gap-1 text-xs">
                        ${iconeEstrela}
                        <span class="font-semibold text-texto-principal">${mentor.nota.toFixed(1).replace('.', ',')}</span>
                        <span class="ml-3 text-texto-secundario">(${detalheNota})</span>
                    </p>
                </div>
            </div>
            <a href="${destinoPerfil}" data-id-mentor="${mentor.id}"
               class="botao-ver-perfil block rounded-lg border-2 border-vinho-principal py-2 text-center font-titulo text-sm text-vinho-principal transition hover:bg-vinho-principal hover:text-white">
                Ver perfil
            </a>`;
        return cartao;
    }
    window.ConectaMentor = window.ConectaMentor || {};
    window.ConectaMentor.criarCartaoMentor = criarCartaoMentor;
})();
