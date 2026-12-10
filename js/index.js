const mentoresDestaque = [
    { id: 1, nome: 'XXXXX', cargo: 'CEO e Mentor', nota: 4.9, avaliacoes: 274, foto: './assets/imagens/avatar-mariana.jpg' },
    { id: 2, nome: 'XXXXX', cargo: 'CEO e Mentor', nota: 4.9, avaliacoes: 274, foto: './assets/imagens/avatar-mariana.jpg' },
    { id: 3, nome: 'XXXXX', cargo: 'CEO e Mentor', nota: 4.9, avaliacoes: 274, foto: './assets/imagens/avatar-mariana.jpg' },
];

const depoimentos = [
    { texto: 'A mentoria me ajudou a ter clareza sobre minha carreira e a conquistar meu primeiro estágio', nome: 'xxxxxxx', cargo: 'Estagiário no Itaú', foto: './assets/imagens/avatar-camila.jpg' },
    { texto: 'A mentoria me ajudou a ter clareza sobre minha carreira e a conquistar meu primeiro estágio', nome: 'xxxxxxx', cargo: 'Estagiário no Itaú', foto: './assets/imagens/avatar-camila.jpg' },
    { texto: 'A mentoria me ajudou a ter clareza sobre minha carreira e a conquistar meu primeiro estágio', nome: 'xxxxxxx', cargo: 'Estagiário no Itaú', foto: './assets/imagens/avatar-camila.jpg' },
];

function renderizarMentores() {
    const lista = document.getElementById('lista-mentores');
    if (!lista || !window.ConectaMentor?.criarCartaoMentor) return;

    mentoresDestaque.forEach((mentor) => {
        lista.appendChild(window.ConectaMentor.criarCartaoMentor(mentor));
    });
}

function criarCartaoDepoimento(depoimento) {
    const cartao = document.createElement('figure');
    cartao.className = 'cartao-depoimento flex flex-col justify-between gap-6 rounded-xl border border-borda-suave bg-white p-6';

    const foto = depoimento.foto
        ? `<img src="${depoimento.foto}" alt="" class="size-10 rounded-full object-cover">`
        : '<span class="size-10 shrink-0 rounded-full border border-borda-suave bg-white" aria-hidden="true"></span>';

    cartao.innerHTML = `
        <blockquote class="citacao-depoimento font-titulo text-sm leading-relaxed font-semibold text-texto-principal">
            <p>${depoimento.texto}</p>
        </blockquote>
        <figcaption class="flex items-center gap-3">
            ${foto}
            <div class="leading-tight">
                <p class="font-titulo text-sm font-bold text-texto-principal">${depoimento.nome}</p>
                <p class="text-xs text-texto-secundario">${depoimento.cargo}</p>
            </div>
        </figcaption>`;
    return cartao;
}

function renderizarDepoimentos() {
    const lista = document.getElementById('lista-depoimentos');
    if (!lista) return;

    depoimentos.forEach((depoimento) => {
        lista.appendChild(criarCartaoDepoimento(depoimento));
    });
}

renderizarMentores();
renderizarDepoimentos();
