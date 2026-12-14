(function () {
  const mentores = {
    'ana-costa': {
      nome: 'Ana Costa', cargo: 'Product Manager Sênior', area: 'Produto', nota: '4,9', sessoes: 42, preco: 80,
      foto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=560&q=85',
      resumo: 'Ajudo profissionais de produto a estruturarem roadmaps claros, priorizarem melhor e avançarem para posições mais seniores.',
      sobre: 'Sou Product Manager há mais de oito anos e já atuei em produtos digitais B2B e B2C. Nas mentorias, ajudo você a transformar desafios em planos de ação práticos, da definição de prioridades à preparação para processos seletivos.',
      tags: ['Roadmaps', 'Estratégia de produto', 'Carreira em produto', 'Entrevistas'],
      destaques: ['+8 anos|em produto digital', 'SaaS B2B e B2C|times ágeis', 'Roadmaps|e discovery'],
      ajuda: ['Organizar seu roadmap|Estruture prioridades, objetivos e próximos passos com clareza.', 'Avançar na carreira|Prepare seu portfólio, currículo e narrativa para oportunidades em produto.', 'Tomar decisões|Use métricas e pesquisa para decidir o que construir e como medir resultado.']
    },
    'rafael-lima': {
      nome: 'Rafael Lima', cargo: 'Tech Lead & Arquitetura', area: 'Tecnologia', nota: '5,0', sessoes: 68, preco: 100,
      foto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=560&q=85',
      resumo: 'Especialista em arquitetura distribuída, preparação para entrevistas técnicas e evolução de carreira dev.',
      sobre: 'Atuo há mais de dez anos com engenharia de software e liderança técnica. Nas mentorias, ajudo desenvolvedores a crescerem com consistência, melhorarem decisões arquiteturais e se prepararem para processos seletivos.',
      tags: ['Arquitetura', 'Tech Lead', 'Backend', 'Entrevistas'],
      destaques: ['+10 anos|em engenharia', 'Sistemas distribuídos|e cloud', 'Tech Leads|em formação'],
      ajuda: ['Evoluir tecnicamente|Planeje a próxima etapa da sua carreira em tecnologia.', 'Preparar entrevistas|Pratique desafios e comunique melhor suas decisões técnicas.', 'Liderar times|Desenvolva uma liderança técnica clara e colaborativa.']
    },
    'camila-martins': {
      nome: 'Camila Martins', cargo: 'Estratégia de Negócios', area: 'Negócios', nota: '4,9', sessoes: 31, preco: 120,
      foto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=560&q=85',
      resumo: 'Foco em validação de modelos de negócio, métricas de crescimento e estruturação de operações B2B.',
      sobre: 'Sou estrategista de negócios e trabalho com empresas em diferentes momentos de crescimento. Minha mentoria é para quem quer validar ideias, organizar prioridades e criar uma operação sustentável.',
      tags: ['Modelos de negócio', 'B2B', 'Métricas', 'Crescimento'],
      destaques: ['+7 anos|em estratégia', 'Negócios B2B|e operações', 'Validação|de ideias'],
      ajuda: ['Validar sua ideia|Transforme uma hipótese em testes práticos.', 'Definir métricas|Acompanhe o que realmente importa para o negócio.', 'Estruturar operações|Crie processos que sustentem seu crescimento.']
    },
    'pedro-oliveira': {
      nome: 'Pedro Oliveira', cargo: 'Growth & Aquisição', area: 'Marketing', nota: '4,8', sessoes: 54, preco: 90,
      foto: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=560&q=85',
      resumo: 'Construção de funis de aquisição, posicionamento de marca e otimização de conversão em produtos digitais.',
      sobre: 'Trabalho com growth e marketing digital para transformar atenção em resultados. Nas mentorias, conectamos posicionamento, canais de aquisição e métricas para criar experimentos que façam sentido.',
      tags: ['Growth', 'Aquisição', 'Funis', 'Conversão'],
      destaques: ['+8 anos|em growth', 'Aquisição paga|e orgânica', 'Funis|de conversão'],
      ajuda: ['Criar seu funil|Entenda a jornada e os pontos de conversão.', 'Atrair clientes|Escolha canais adequados ao seu momento.', 'Testar hipóteses|Planeje experimentos com métricas claras.']
    },
    'juliana-santos': {
      nome: 'Juliana Santos', cargo: 'People & Liderança', area: 'Carreira', nota: '5,0', sessoes: 79, preco: 85,
      foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=560&q=85',
      resumo: 'Planejamento de transição profissional, posicionamento no LinkedIn e preparação para primeira liderança.',
      sobre: 'Atuo com desenvolvimento de pessoas e carreira. Meu foco é ajudar profissionais a atravessarem transições com mais segurança, clareza de posicionamento e preparo para novos desafios.',
      tags: ['Transição', 'Liderança', 'LinkedIn', 'Carreira'],
      destaques: ['+9 anos|em pessoas', 'Primeira liderança|na prática', 'Transições|de carreira'],
      ajuda: ['Planejar a transição|Defina seu próximo passo com clareza.', 'Construir presença|Ajuste LinkedIn, currículo e narrativa.', 'Liderar pessoas|Prepare-se para assumir uma primeira gestão.']
    },
    'bruno-carvalho': {
      nome: 'Bruno Carvalho', cargo: 'Planejamento Financeiro', area: 'Finanças', nota: '4,9', sessoes: 46, preco: 100,
      foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=560&q=85',
      resumo: 'Organização financeira para profissionais autônomos, precificação de serviços e controle de fluxo.',
      sobre: 'Sou consultor financeiro e ajudo profissionais e pequenos negócios a criarem uma relação mais estratégica com o dinheiro. A mentoria transforma números em decisões simples para o dia a dia.',
      tags: ['Finanças', 'Precificação', 'Fluxo de caixa', 'Autônomos'],
      destaques: ['+8 anos|em finanças', 'Precificação|de serviços', 'Controle|financeiro'],
      ajuda: ['Organizar finanças|Crie uma visão clara das entradas e saídas.', 'Precificar serviços|Defina valores alinhados ao seu trabalho.', 'Planejar metas|Transforme objetivos em um plano financeiro.']
    },
    'larissa-almeida': {
      nome: 'Larissa Almeida', cargo: 'Product Designer Sênior', area: 'Design', nota: '4,9', sessoes: 61, preco: 110,
      foto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=560&q=85',
      resumo: 'Revisão de estudos de caso, Design Systems escaláveis e desenvolvimento de pensamento crítico em UX/UI.',
      sobre: 'Sou Product Designer e acredito que bons produtos começam com boas perguntas. Nas mentorias, revisamos portfólios, estudos de caso e decisões de design com uma visão prática de mercado.',
      tags: ['UX/UI', 'Portfólio', 'Design Systems', 'Cases'],
      destaques: ['+9 anos|em produto', 'Design Systems|escaláveis', 'Portfólios|mais claros'],
      ajuda: ['Revisar portfólio|Conte melhor sua história por meio de cases.', 'Evoluir no design|Desenvolva repertório e pensamento crítico.', 'Criar sistemas|Organize componentes para produtos consistentes.']
    },
    'marcos-silva': {
      nome: 'Marcos Silva', cargo: 'Diretor de Engenharia', area: 'Tecnologia', nota: '5,0', sessoes: 92, preco: 130,
      foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=560&q=85',
      resumo: 'Apoio a Tech Leads e Engineering Managers na gestão de times de alta performance e cultura técnica.',
      sobre: 'Lidero times de engenharia e desenvolvo gestores técnicos há mais de doze anos. Minha mentoria é um espaço para discutir pessoas, processos e escolhas que fortalecem a cultura de engenharia.',
      tags: ['Engineering Manager', 'Tech Lead', 'Cultura', 'Times'],
      destaques: ['+12 anos|em engenharia', 'Times de alta|performance', 'Gestão técnica|e cultura'],
      ajuda: ['Liderar melhor|Construa rituais e conversas de gestão.', 'Desenvolver times|Equilibre entrega, qualidade e aprendizado.', 'Criar cultura|Fortaleça decisões técnicas saudáveis.']
    }
  };

  const mentor = mentores[document.body.dataset.mentor];
  if (!mentor) return;

  const estrelas = '<i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>';
  const cardsAjuda = mentor.ajuda.map(function (item, indice) {
    const partes = item.split('|');
    const estilos = [['#f9c9e0', '#f49bc6', 'fa-compass'], ['#b3cbf8', '#85a9f0', 'fa-briefcase'], ['#e2c0f4', '#c485ea', 'fa-chart-line']][indice];
    return `<article class="flex flex-col items-center rounded-2xl p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md" style="background:${estilos[0]}"><div class="flex size-14 items-center justify-center rounded-xl text-2xl text-vinho-principal" style="background:${estilos[1]}"><i class="fa-solid ${estilos[2]}"></i></div><h3 class="mt-4 font-titulo text-lg font-bold text-black">${partes[0]}</h3><p class="mt-2 text-sm leading-relaxed text-gray-800">${partes[1]}</p></article>`;
  }).join('');
  const destaques = mentor.destaques.map(function (item, indice) {
    const partes = item.split('|');
    const icones = ['fa-briefcase', 'fa-graduation-cap', 'fa-award'];
    return `<li class="flex flex-col items-center bg-pink-50 px-4 py-6 text-center"><span class="flex size-12 items-center justify-center rounded-xl bg-[#f9c9e0] text-xl text-vinho-principal"><i class="fa-solid ${icones[indice]}"></i></span><strong class="mt-3 text-lg font-bold text-black">${partes[0]}</strong><span class="text-sm text-gray-700 md:text-base">${partes[1]}</span></li>`;
  }).join('');
  const tags = mentor.tags.map(function (tag) { return `<li class="rounded-full border border-gray-400 px-4 py-1 font-titulo text-xs text-gray-800">${tag}</li>`; }).join('');
  const avaliacoes = [
    ['Mariana Alves', 'A mentoria foi muito objetiva e me trouxe clareza sobre os próximos passos. Recomendo bastante!', '5'],
    ['Felipe Rocha', 'Saí da conversa com sugestões práticas e uma visão bem mais estruturada para seguir evoluindo.', '5'],
    ['Beatriz Lima', 'Gostei da escuta e da forma como os pontos foram explicados. Foi uma conversa muito útil.', '4']
  ].map(function (avaliacao, indice) {
    return `<article data-nota="${avaliacao[2]}" class="avaliacao ${indice < 2 ? 'border-b border-vinho-principal/60' : ''} px-1 py-6 md:px-4"><div class="flex items-center gap-4"><div class="flex size-14 shrink-0 items-center justify-center rounded-full border-4 border-vinho-principal bg-gray-300 text-2xl text-gray-500"><i class="fa-solid fa-user"></i></div><div><h3 class="font-titulo text-base font-bold text-black">${avaliacao[0]}</h3><div class="flex gap-0.5 text-sm text-yellow-400">${estrelas}</div><time class="text-xs text-gray-400">${18 - indice * 4}/11/2026</time></div></div><p class="mt-4 text-sm leading-relaxed text-gray-700 md:text-base">${avaliacao[1]}</p></article>`;
  }).join('');

  document.body.className = 'flex min-h-screen flex-col bg-white font-texto text-texto-principal';
  document.body.innerHTML = `<input type="checkbox" id="alternar-tema" class="controle-tema-oculto" aria-label="Alternar entre tema claro e tema escuro"><header class="cabecalho-principal"><nav class="barra-navegacao" aria-label="Navegação principal"><a href="../index.html" class="marca-logo" aria-label="Página inicial"><img src="../assets/imagens/Logo branca.png" alt="Conecta Mentor"></a><ul class="lista-links-navegacao"><li><a href="../catalogo-de-mentores.html">Encontrar mentores</a></li><li><a href="../index.html#como-comecar">Como funciona</a></li><li><a href="../index.html#planos">Planos</a></li><li><a href="../Cadastro.html?perfil=mentor">Seja mentor</a></li></ul><div class="acoes-cabecalho"><label for="alternar-tema" class="botao-tema"><i class="fa-solid fa-sun icone-sol"></i><i class="fa-solid fa-moon icone-lua"></i><span class="rotulo-tema">Tema</span></label><a href="../perfil-aluno.html#mentorias-agendadas" class="botao-cabecalho-secundario">Minhas mentorias</a><a href="../login.html" class="botao-cabecalho-primario">Login</a></div></nav></header><main class="flex-1 overflow-x-hidden"><div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"><section class="grid grid-cols-1 items-center gap-6 py-8 md:py-10 lg:grid-cols-[16rem_minmax(0,1fr)_18rem] lg:gap-8 xl:grid-cols-[18rem_minmax(0,1fr)_20rem]"><div class="flex justify-center lg:justify-start"><img src="${mentor.foto}" alt="${mentor.nome}" class="aspect-square w-48 rounded-full border-8 border-vinho-principal object-cover shadow-lg sm:w-56 lg:w-full lg:max-w-72"></div><div class="text-center lg:text-left"><h1 class="font-titulo text-2xl font-bold text-black md:text-3xl">${mentor.nome}</h1><p class="mt-1 font-titulo text-base text-vinho-principal md:text-lg">${mentor.cargo}</p><p class="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-700 lg:mx-0 md:text-base">${mentor.resumo}</p><div class="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start"><span class="inline-flex items-center gap-2 rounded-full bg-[#f9c9e0] px-4 py-2 font-titulo text-xs font-bold text-vinho-principal sm:text-sm"><i class="fa-regular fa-clock"></i>Sessão de 30 min</span><span class="inline-flex items-center gap-2 rounded-full bg-[#b9cdf8] px-3 py-1.5 font-titulo text-sm font-medium text-azul-principal"><i class="fa-solid fa-video"></i>Online</span></div><ul class="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">${tags}</ul></div><aside class="flex flex-col gap-3 border-t border-gray-300 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6"><a href="#" class="inline-flex w-full items-center justify-center gap-3 rounded-full bg-azul-principal px-5 py-2.5 font-titulo text-sm font-bold text-white shadow-md"> <i class="fa-regular fa-calendar"></i>Agendar mentoria</a><a href="#" class="inline-flex w-full items-center justify-center gap-3 rounded-full border border-gray-500 bg-white px-6 py-2.5 font-titulo text-sm text-gray-800"><i class="fa-regular fa-comment"></i>Enviar mensagem</a><div class="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm"><div class="flex size-11 items-center justify-center rounded-lg bg-yellow-200 text-lg text-yellow-500"><i class="fa-regular fa-star"></i></div><div><p class="font-titulo text-xs font-bold text-black">Avaliações</p><div class="flex flex-wrap items-center gap-x-2"><span class="font-titulo text-base font-bold text-black">${mentor.nota}</span><span class="flex gap-0.5 text-xs text-yellow-400">${estrelas}</span><span class="text-[11px] text-gray-400">(${mentor.sessoes} sessões)</span></div></div></div></aside></section><nav aria-label="Navegação do perfil" class="sticky top-0 z-10 -mx-4 bg-white/95 px-4 backdrop-blur sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"><ul class="flex gap-2 border-b border-gray-200 sm:gap-4"><li><a href="#sobre" class="perfil-nav-link">Sobre</a></li><li><a href="#experiencia" class="perfil-nav-link">Experiência</a></li><li><a href="#avaliacoes" class="perfil-nav-link">Avaliações</a></li></ul></nav><section id="sobre" class="scroll-mt-20 pt-12 md:pt-16"><h2 class="border-l-4 border-vinho-principal pl-3 font-titulo text-2xl font-bold text-black md:text-3xl">Sobre o Profissional</h2><p class="mt-6 max-w-4xl text-base leading-relaxed text-gray-700 md:text-lg">${mentor.sobre}</p><h2 class="mt-14 border-l-4 border-vinho-principal pl-3 font-titulo text-2xl font-bold text-black md:mt-20 md:text-3xl">Como posso ajudar</h2><div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">${cardsAjuda}</div></section><section id="experiencia" class="scroll-mt-20 pt-14 md:pt-20"><h2 class="border-l-4 border-vinho-principal pl-3 font-titulo text-2xl font-bold text-black md:text-3xl">Experiência e destaques</h2><ul class="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border-2 border-vinho-principal bg-vinho-principal/20 shadow-sm sm:grid-cols-3">${destaques}</ul></section><section id="avaliacoes" class="scroll-mt-20 pb-16 pt-14 md:pb-24 md:pt-20"><h2 class="border-l-4 border-vinho-principal pl-3 font-titulo text-2xl font-bold text-black md:text-3xl">Avaliações</h2><div class="mt-8 grid grid-cols-1 items-center gap-6 rounded-2xl border-2 border-vinho-principal bg-[#f9c9e0] p-5 shadow-sm md:p-8 lg:grid-cols-[16rem_minmax(0,1fr)]"><div class="flex flex-col items-center"><p class="border-b border-vinho-principal px-4 pb-1 font-titulo text-vinho-principal"><span class="text-4xl font-bold md:text-5xl">${mentor.nota}</span><span class="text-xl font-bold"> de 5</span></p><div class="mt-3 flex gap-1 text-2xl text-yellow-400">${estrelas}</div></div><div id="filtros-avaliacoes" class="flex flex-wrap justify-center gap-3 lg:justify-start"><button type="button" data-filtro="todas" class="filtro-btn rounded-md bg-vinho-principal px-4 py-2 font-titulo text-sm font-bold text-white">Todas (${mentor.sessoes})</button><button type="button" data-filtro="5" class="filtro-btn rounded-md bg-white px-4 py-2 font-titulo text-sm font-bold text-black">5 estrelas</button><button type="button" data-filtro="4" class="filtro-btn rounded-md bg-white px-4 py-2 font-titulo text-sm font-bold text-black">4 estrelas</button></div></div><div id="lista-avaliacoes" class="mt-4">${avaliacoes}</div></section></div></main><footer class="rodape-principal"><section class="conteudo-rodape" aria-label="Informações institucionais"><a href="../index.html" class="marca-logo" aria-label="Página inicial"><img src="../assets/imagens/Logo branca.png" alt="Conecta Mentor"></a><ul class="links-rodape"><li><a href="#termos">Termos de uso</a></li><li><a href="#privacidade">Privacidade</a></li><li><a href="#ajuda">Central de ajuda</a></li></ul><p class="direitos-autorais">© 2026 Conecta Mentor. Todos os direitos reservados.</p></section></footer>`;

  const scriptTema = document.createElement("script");
  scriptTema.src = new URL("tema-escuro.js", document.currentScript.src).href;
  document.body.appendChild(scriptTema);
  document.querySelectorAll('.filtro-btn').forEach(function (botao) {
    botao.addEventListener('click', function () {
      const filtro = botao.dataset.filtro;
      document.querySelectorAll('.filtro-btn').forEach(function (item) {
        item.classList.toggle('bg-vinho-principal', item === botao);
        item.classList.toggle('text-white', item === botao);
        item.classList.toggle('bg-white', item !== botao);
        item.classList.toggle('text-black', item !== botao);
      });
      document.querySelectorAll('.avaliacao').forEach(function (avaliacao) {
        avaliacao.hidden = filtro !== 'todas' && avaliacao.dataset.nota !== filtro;
      });
    });
  });
})();
