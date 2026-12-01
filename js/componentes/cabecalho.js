/*
   Como usar em qualquer página:
     1. No <head>:  <link rel="stylesheet" href="css/componentes/cabecalho.css">
     2. No <body>:  <cabecalho-site pagina-ativa="encontrar-mentores"></cabecalho-site>
     3. Antes de </body>: <script src="js/componentes/cabecalho.js"></script>

*/
(function () {
    const raizProjeto = new URL('../../', document.currentScript.src);
    const caminho = (relativo) => new URL(relativo, raizProjeto).href;

    const destino = (relativo) => (relativo ? caminho(relativo) : '');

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
    // Colocar os links depois
    const linksNavegacao = [
        { id: 'encontrar-mentores', texto: 'Encontrar mentores', href: '' },
        { id: 'como-funciona', texto: 'Como funciona', href: 'index.html#como-comecar' },
        { id: 'planos', texto: 'Planos', href: '' },
        { id: 'seja-mentor', texto: 'Seja mentor', href: '' },
    ];

    const classesLink = {
        ativo: 'link-navegacao link-navegacao-ativo font-semibold text-white',
        inativo: 'link-navegacao font-medium text-white/60 hover:text-white',
    };

    const iconeSeta = `
        <svg class="seta-menu-conta size-3.5 transition-transform duration-200" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clip-rule="evenodd"/>
        </svg>`;

    class CabecalhoSite extends HTMLElement {
        connectedCallback() {
            garantirFolhaDeEstilo('css/componentes/cabecalho.css');
            const paginaAtiva = this.getAttribute('pagina-ativa');

            const itensMenu = linksNavegacao.map((link) => {
                const ativo = link.id === paginaAtiva;
                return `
                    <li>
                        <a href="${destino(link.href)}" class="${ativo ? classesLink.ativo : classesLink.inativo}"
                           ${ativo ? 'aria-current="page"' : ''}>${link.texto}</a>
                    </li>`;
            }).join('');

            this.innerHTML = `
                <header class="cabecalho-site fundo-degrade sticky top-0 z-50 text-white shadow-md">
                    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:px-8">

                        <a href="${caminho('index.html')}" class="logo-cabecalho flex shrink-0 items-center gap-2" aria-label="Conecta Mentor - página inicial">
                            <img src="${caminho('assets/imagens/logo-icone-branco.png')}" alt="" class="h-9 w-auto lg:h-11">
                            <span class="logo-texto font-texto text-[0.95rem] font-bold lg:text-lg">conecta<br>mentor</span>
                        </a>

                        <!-- Menu principal (desktop) -->
                        <nav aria-label="Navegação principal" class="hidden lg:block">
                            <ul class="flex items-center gap-8 text-sm">${itensMenu}</ul>
                        </nav>

                        <div class="flex items-center gap-3">
                            <div class="hidden items-center gap-3 sm:flex">
                                <a href=""
                                   class="rounded-md bg-white px-4 py-2 text-xs font-semibold text-azul-escuro transition hover:bg-fundo-alternativo lg:text-sm">
                                    Minhas mentorias
                                </a>

                                <!-- Menu suspenso "Minha conta" -->
                                <div class="menu-conta relative">
                                    <button type="button" data-botao-conta aria-expanded="false" aria-haspopup="true"
                                            class="flex items-center gap-1.5 rounded-md bg-white px-4 py-2 text-xs font-semibold text-azul-escuro transition hover:bg-fundo-alternativo lg:text-sm">
                                        Minha conta ${iconeSeta}
                                    </button>
                                    <ul data-lista-conta hidden
                                        class="absolute right-0 mt-2 w-44 overflow-hidden rounded-lg bg-white py-1 text-sm text-texto-principal shadow-lg ring-1 ring-black/5">
                                        <li><a href="" class="block px-4 py-2 hover:bg-fundo-alternativo">Meu perfil</a></li>
                                        <li><a href="" class="block px-4 py-2 hover:bg-fundo-alternativo">Minhas mentorias</a></li>
                                        <li><a href="" class="block px-4 py-2 text-vinho-principal hover:bg-fundo-alternativo">Sair</a></li>
                                    </ul>
                                </div>
                            </div>

                            <!-- Botão do menu em telas menores -->
                            <button type="button" data-botao-menu aria-expanded="false" aria-controls="menu-mobile" aria-label="Abrir menu"
                                    class="rounded-md p-2 text-white hover:bg-white/10 lg:hidden">
                                <svg class="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                                    <path d="M4 7h16M4 12h16M4 17h16"/>
                                </svg>
                            </button>
                        </div>
                    </div>

                    <!-- Menu mobile -->
                    <nav id="menu-mobile" aria-label="Navegação principal" class="menu-mobile">
                        <div class="menu-mobile-conteudo">
                        <ul class="flex flex-col gap-1 border-t border-white/15 px-4 py-4 text-sm sm:px-6">
                            ${itensMenu}
                            <li class="mt-3 flex flex-col gap-2 sm:hidden">
                                <a href="" class="rounded-md bg-white px-4 py-2 text-center font-semibold text-azul-escuro">Minhas mentorias</a>
                                <a href="" class="rounded-md border border-white/40 px-4 py-2 text-center font-semibold text-white">Minha conta</a>
                            </li>
                        </ul>
                        </div>
                    </nav>
                </header>`;

            this.configurarInteracoes();
        }

        configurarInteracoes() {
            const botaoMenu = this.querySelector('[data-botao-menu]');
            const menuMobile = this.querySelector('.menu-mobile');
            const botaoConta = this.querySelector('[data-botao-conta]');
            const listaConta = this.querySelector('[data-lista-conta]');

            botaoMenu.addEventListener('click', () => {
                const aberto = menuMobile.classList.toggle('menu-mobile-aberto');
                botaoMenu.setAttribute('aria-expanded', String(aberto));
            });

            const alternarConta = (abrir) => {
                listaConta.hidden = !abrir;
                botaoConta.setAttribute('aria-expanded', String(abrir));
            };

            botaoConta.addEventListener('click', (evento) => {
                evento.stopPropagation();
                alternarConta(listaConta.hidden);
            });

            // Fecha o menu "Minha conta" ao clicar fora ou pressionar Esc.
            document.addEventListener('click', (evento) => {
                if (!this.querySelector('.menu-conta').contains(evento.target)) alternarConta(false);
            });
            document.addEventListener('keydown', (evento) => {
                if (evento.key === 'Escape') alternarConta(false);
            });

            // Fecha o menu mobile ao navegar para uma âncora da própria página.
            menuMobile.querySelectorAll('a').forEach((link) => {
                link.addEventListener('click', () => {
                    menuMobile.classList.remove('menu-mobile-aberto');
                    botaoMenu.setAttribute('aria-expanded', 'false');
                });
            });
        }
    }

    customElements.define('cabecalho-site', CabecalhoSite);
})();
