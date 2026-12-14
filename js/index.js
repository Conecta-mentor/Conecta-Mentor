const mentoresDestaque = [
    { id: 'marcos-silva', nome: 'Marcos Silva', cargo: 'Diretor de Engenharia', nota: 5.0, sessoes: 92, foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80', perfil: 'perfis-mentores/marcos-silva.html' },
    { id: 'juliana-santos', nome: 'Juliana Santos', cargo: 'People & Liderança', nota: 5.0, sessoes: 79, foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80', perfil: 'perfis-mentores/juliana-santos.html' },
    { id: 'rafael-lima', nome: 'Rafael Lima', cargo: 'Tech Lead & Arquitetura', nota: 5.0, sessoes: 68, foto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80', perfil: 'perfis-mentores/rafael-lima.html' },
];

// Exemplos fictícios para apresentação do projeto; não representam avaliações reais.
const depoimentos = [
    { texto: 'Eu precisava de direção para montar meu portfólio. A conversa me ajudou a organizar o que mostrar e por onde começar.', nome: 'Marina Alves', cargo: 'Estudante de tecnologia', nota: 5 },
    { texto: 'Gostei de poder tirar dúvidas sobre uma mudança de carreira com alguém que já passou por esse processo.', nome: 'Renato Ferreira', cargo: 'Em transição de carreira', nota: 5 },
    { texto: 'Conversar com um profissional da área me ajudou a enxergar caminhos que eu ainda não tinha considerado.', nome: 'Carolina Ribeiro', cargo: 'Estudante de administração', nota: 5 },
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

    const avatar = `<div class="flex size-14 shrink-0 items-center justify-center rounded-full border-4 border-vinho-principal bg-gray-300 text-2xl text-gray-500" aria-hidden="true"><i class="fa-solid fa-user"></i></div>`;
    const estrelas = '★'.repeat(depoimento.nota) + '☆'.repeat(5 - depoimento.nota);

    cartao.innerHTML = `
        <p class="text-estrela text-sm" aria-label="Avaliação ilustrativa: ${depoimento.nota} de 5 estrelas">${estrelas}</p>
        <blockquote class="citacao-depoimento font-titulo text-sm leading-relaxed font-semibold text-texto-principal">
            <p>${depoimento.texto}</p>
        </blockquote>
        <figcaption class="flex items-center gap-3">
            ${avatar}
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
