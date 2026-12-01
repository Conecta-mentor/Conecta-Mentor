/*
   Como usar em qualquer página:
     1. No <head>:  <link rel="stylesheet" href="css/componentes/rodape.css">
     2. No <body>:  <rodape-site></rodape-site>
     3. Antes de </body>: <script src="js/componentes/rodape.js"></script>
*/
(function () {
    const raizProjeto = new URL('../../', document.currentScript.src);
    const caminho = (relativo) => new URL(relativo, raizProjeto).href;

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
    const linksRodape = [
        { texto: 'Sobre a plataforma', href: '' },
        { texto: 'Central de ajuda', href: '' },
        { texto: 'Termos e privacidade', href: '' },
    ];

    class RodapeSite extends HTMLElement {
        connectedCallback() {
            garantirFolhaDeEstilo('css/componentes/rodape.css');

            const itensLinks = linksRodape.map((link) => `
                <li><a href="${link.href ? caminho(link.href) : ''}" class="link-rodape text-white/85 hover:text-white">${link.texto}</a></li>
            `).join('');

            this.innerHTML = `
                <footer class="rodape-site fundo-degrade text-white">
<div class="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-6 sm:flex-row sm:justify-between sm:px-6 lg:px-8 lg:py-6">                        <a href="${caminho('index.html')}" class="flex items-center gap-2" aria-label="Conecta Mentor - página inicial">
                            <img src="${caminho('assets/imagens/logo-icone-branco.png')}" alt="" class="h-9 w-auto">
                            <span class="logo-texto-rodape font-texto text-[0.95rem] font-bold">conecta<br>mentor</span>
                        </a>

                        <nav aria-label="Links institucionais">
                            <ul class="flex flex-col items-center gap-3 text-xs sm:flex-row sm:gap-8 lg:text-sm">${itensLinks}</ul>
                        </nav>
                    </div>

<p class="border-t border-white/10 py-2 text-center text-[0.7rem] text-white/60">                        © ${new Date().getFullYear()} Conecta Mentor · Conectando experiência e futuro
                    </p>
                </footer>`;
        }
    }

    customElements.define('rodape-site', RodapeSite);
})();
