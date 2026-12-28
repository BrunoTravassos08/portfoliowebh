/* Conteúdo do site.
   Para adicionar um projeto: coloque as imagens em img/ e copie um bloco de "projects".
   photo é a foto do especialista no card da página Projetos (a capa aparece ao passar o mouse).
   added: 'AAAA-MM-DD' é a data de publicação. O projeto com a data mais recente abre os destaques da
   página inicial com o selo "Novo projeto"; os outros 2 destaques são sorteados entre todos os projetos.
   home: [...] (opcional) define o carrossel da página inicial; sem ele, usa slides (3+) ou capa + telas do app.
   Para contatos: preencha os campos vazios; os que ficarem vazios aparecem como "em breve". */
window.SITE = {
  contact: {
    whatsapp: '5581997067970',   // só números com DDI e DDD
    instagram: 'brunotravassosdesign',
    linkedin: 'https://www.linkedin.com/in/bruno-travassos-ab3640220',
    email: 'brunotravassos3@gmail.com',
    behance: 'https://www.behance.net/brunotravassosdesign'
  },
  categories: ['Social media', 'Identidade visual', 'Webdesign', 'Apps e sistemas'],
  // carrosséis extras mostrados dentro de páginas de case (não aparecem em Projetos)
  carousels: {
    'blocko-quadro': {
      name: 'Blocko · Quadro', role: 'Lançamento do kanban da Blocko', category: 'Social media',
      slides: ['blocko/quadro-1', 'blocko/quadro-2', 'blocko/quadro-3', 'blocko/quadro-4', 'blocko/quadro-5', 'blocko/quadro-6', 'blocko/quadro-video.mp4']
    },
    'blocko-stockly': {
      name: 'Blocko · Stockly', role: 'Lançamento do sistema de estoque e vendas', category: 'Social media',
      slides: ['blocko/stockly-1', 'blocko/stockly-2', 'blocko/stockly-3', 'blocko/stockly-4', 'blocko/stockly-5', 'blocko/stockly-6', 'blocko/stockly-7.mp4', 'blocko/stockly-8', 'blocko/stockly-9']
    },
    'blocko-barberflow': {
      name: 'Blocko · BarberFlow', role: 'Lançamento do sistema para barbearias', category: 'Social media',
      slides: ['blocko/barberflow-1', 'blocko/barberflow-2', 'blocko/barberflow-3', 'blocko/barberflow-4', 'blocko/barberflow-5', 'blocko/barberflow-6', 'blocko/barberflow-7', 'blocko/barberflow-8', 'blocko/barberflow-9', 'blocko/barberflow-10', 'blocko/barberflow-video.mp4']
    },
    'blocko-menugo': {
      name: 'Blocko · MenuGo', role: 'Lançamento do cardápio digital', category: 'Social media',
      slides: ['blocko/post-main', 'blocko/post-s2', 'blocko/post-s3', 'blocko/post-s4', 'blocko/post-s5', 'blocko/post-s6', 'blocko/post-s7', 'blocko/post-s8']
    },
    'blocko-petid': {
      name: 'Blocko · Pet ID', role: 'Lançamento do app para tutores de pets', category: 'Social media',
      slides: ['blocko/petid-1', 'blocko/petid-2', 'blocko/petid-3', 'blocko/petid-4', 'blocko/petid-5', 'blocko/petid-6', 'blocko/petid-7', 'blocko/petid-video.mp4']
    }
  },

  // apps e sistemas da Blocko: cada um abre app.html?a=<id>, com as telas em img/apps/<id>/
  // m-*.webp = telas do celular, d-*.webp = telas do sistema web; carousel = posts de lançamento
  apps: {
    georgia: {
      name: 'Georgia G Beauty', eyebrow: 'Case · Site e painel', category: 'Webdesign', webFirst: true,
      who: 'Realçando a beleza que existe em você.',
      lede: 'Site-catálogo para a <strong>Georgia G Beauty</strong>, revendedora de perfumes Natura e O Boticário e lingerie Avon em Recife. Meu trabalho foi o <strong>webdesign e o desenvolvimento do site</strong>, com um <strong>painel para ela mesma cuidar dos produtos</strong>.<br><br>O tom é de perfumaria: rosa-pó, dourado do logo, um vinho profundo nos botões e uma serifa clássica nos títulos. No topo, os três perfumes em destaque aparecem em <strong>arcos que acompanham o mouse</strong>, com o do meio marcado como Top 1. A cliente filtra o catálogo por marca e categoria, busca e ordena por preço, abre a <strong>ficha de cada produto</strong> com fotos, tamanhos e quantidade e monta uma <strong>sacola</strong> com vários produtos. No fim, um toque em <strong>Enviar pedido pelo WhatsApp</strong> manda a mensagem pronta, com itens, quantidades e total, sem cadastro. O estoque aparece em cada produto, e quando algo esgota o botão vira <strong>Avise-me quando chegar</strong>. Tem ainda uma página de <strong>Revistas</strong> do ciclo para ver ou baixar em PDF, e o Instagram dela no rodapé.<br><br>No <strong>painel da administradora</strong>, a Georgia cadastra e edita produtos, preços, tamanhos, estoque e fotos, escolhe os destaques do topo, sobe as revistas e troca a faixa de campanha, tudo sem mexer em código. Na aba <strong>Pedidos</strong>, protegida por senha, ela cola a mensagem do WhatsApp e o pedido se preenche sozinho, dá baixa no estoque e acompanha o mês: quanto vendeu, quanto falta receber, o que falta entregar e os mais vendidos.<br><br><em>O logo da G Beauty não é de minha autoria. Meu crédito neste projeto é o site e o painel.</em>',
      facts: [['Cliente', 'Georgia G Beauty · Recife/PE'], ['Meu papel', 'Webdesign e desenvolvimento do site e do painel'], ['Identidade visual', 'Logo da própria marca, não feito por mim'], ['Entregas', 'Página inicial com destaques, catálogo com filtros e busca, ficha do produto com estoque e avise-me, sacola com pedido pelo WhatsApp, página de revistas, painel para cadastrar produtos, controle de pedidos com senha, versão para celular'], ['Ano', '2026']],
      bg: '#2E1426', accent: '#B48A44', status: '#ffffff',
      webLabel: 'Site', webTitle: 'O site no <em>computador.</em>', phoneTitle: 'O site no <em>celular.</em>',
      web: [
        ['inicio', 'Início', 'Logo, chamada e os três perfumes em destaque, com o Top 1 no meio.'],
        ['catalogo', 'Catálogo', 'Filtros por marca e categoria, busca, ordem por preço e os produtos em arcos.'],
        ['produto', 'Produto', 'Fotos, tamanho, estoque, quantidade e os botões de adicionar à sacola ou pedir só este.'],
        ['sacola', 'Sacola', 'Os produtos escolhidos, as quantidades, o total e o pedido pronto para o WhatsApp.'],
        ['admin', 'Painel da Georgia', 'Lista de produtos com estoque e o botão de ativo direto na linha.'],
        ['pedidos', 'Pedidos', 'Vendas do mês, o que falta receber e entregar, os mais vendidos e a situação de cada pedido.']
      ],
      phone: [
        ['inicio', 'Início', 'Destaques que deslizam para o lado e a barra de navegação embaixo.'],
        ['catalogo', 'Catálogo', 'Busca, filtros em linha e grade em duas colunas.'],
        ['produto', 'Produto', 'A ficha sobe da base da tela, com Adicionar e Pedir sempre à mão.'],
        ['sacola', 'Sacola', 'A sacola abre de lado, com o total e o botão verde do WhatsApp.'],
        ['admin', 'Painel da Georgia', 'Cadastro de produtos pensado para o celular.'],
        ['pedidos', 'Pedidos', 'O resumo do mês em cartões e os pedidos logo abaixo.']
      ]
    },
    reborn: {
      name: 'Reborn Tank', eyebrow: 'Case · Site', category: 'Webdesign', webFirst: true,
      who: 'O clássico da artilharia está de volta.',
      lede: 'Site de download do <strong>Reborn Tank</strong>, servidor de DDTank que traz de volta o jogo de artilharia por turnos: mirar, calcular o ângulo e a força do vento e disparar. Meu trabalho foi o <strong>webdesign e o desenvolvimento da página</strong>, feita para levar o jogador do anúncio ao jogo instalado no menor número de cliques, e o <strong>design do launcher</strong> para computador.<br><br>O visual puxa o clima do próprio jogo: fundo marrom de madeira queimada, botões amarelos com volume que afundam no clique, títulos arredondados e os personagens <strong>flutuando</strong> em volta do logo. São três caminhos de download, <strong>Android (APK), Windows e macOS</strong>, cada um com o seu launcher, e um <strong>passo a passo de instalação</strong> para cada sistema, incluindo os avisos que o Windows e o Android mostram. No celular, a página reconhece o aparelho e coloca o <strong>Android em destaque</strong>, com um botão de baixar fixo no rodapé e o passo a passo em sanfona.<br><br>Depois de instalado, quem abre o jogo no computador cai no <strong>launcher</strong>: a arte do evento da vez de um lado e, do outro, as abas <strong>Entrar, Criar conta e Contas salvas</strong> penduradas numa faixa de grama, com status do servidor, verificar atualização e limpar cache no rodapé.<br><br><em>Os personagens são do jogo original.</em>',
      facts: [['Cliente', 'Reborn Tank · servidor de DDTank'], ['Meu papel', 'Webdesign e desenvolvimento do site, design do launcher'], ['Entregas', 'Página de download com Android, Windows e macOS, passo a passo de instalação por sistema, destaque automático do aparelho no celular, versão para celular, launcher para PC com login, cadastro e contas salvas'], ['Ano', '2026']],
      bg: '#1A0D07', accent: '#FFC21A', status: '#ffffff',
      webLabel: 'Site e launcher', webTitle: 'O site e o launcher no <em>computador.</em>', phoneTitle: 'O site no <em>celular.</em>',
      web: [
        ['inicio', 'Início', 'Logo com os personagens flutuando, a chamada do jogo e os três downloads lado a lado.'],
        ['instalar', 'Como instalar', 'Passo a passo para Android, Windows e macOS, com os avisos de cada sistema.'],
        ['launcher-entrar', 'Launcher · Entrar', 'O launcher do PC: arte do evento em destaque à esquerda e o login com abas penduradas na grama.'],
        ['launcher-criar', 'Launcher · Criar conta', 'Cadastro em uma tela só, sem sair do launcher.'],
        ['launcher-contas', 'Launcher · Contas salvas', 'Quem joga com mais de uma conta escolhe e entra direto. No rodapé, status do servidor, atualização e limpar cache.']
      ],
      phone: [
        ['inicio', 'Início', 'Logo, personagens e o Android já em destaque como o seu aparelho.'],
        ['plataformas', 'Downloads', 'Os três sistemas em cartões, com o botão principal no Android.'],
        ['instalar', 'Como instalar', 'Passo a passo em sanfona e o botão de baixar fixo no rodapé.']
      ]
    },
    pedali: {
      name: 'Pedali Açaí', eyebrow: 'Case · Site', category: 'Webdesign', webFirst: true,
      who: 'Pedala que o açaí tá no ponto.',
      lede: 'Site para a <strong>Pedali Açaí</strong>, açaiteria no Jiquiá, em Recife, com mais de 11 mil seguidores no Instagram. Meu trabalho foi o <strong>webdesign e o desenvolvimento do site</strong>, numa página só, feita para dar vontade e virar pedido.<br><br>O roxo do açaí com o verde-limão da marca dá o tom, com títulos grossos, letra cursiva nos detalhes e faixas de acompanhamentos correndo pela tela. Logo na abertura, uma <strong>tigela em 3D gira</strong> com o mouse (ou com o dedo, no celular). Em <strong>Camada por camada</strong>, o copo vai enchendo conforme a página rola, do açaí no fundo até o morango no topo. No <strong>Monte seu açaí</strong>, o cliente escolhe tamanho, acompanhamentos e forma de receber, vê a tigela ganhando forma e manda o <strong>pedido pronto para o WhatsApp</strong> da loja. Fecham a página os queridinhos da casa, com fotos do Instagram, e o endereço com horário e rota.',
      facts: [['Cliente', 'Pedali Açaí · Jiquiá, Recife/PE'], ['Meu papel', 'Webdesign e desenvolvimento do site'], ['Entregas', 'Página única com tigela 3D interativa, copo que enche com a rolagem, montador de açaí com pedido pelo WhatsApp, cardápio de destaques, versão para celular'], ['Ano', '2026']],
      bg: '#1C0724', accent: '#C3E02F', status: '#ffffff',
      webLabel: 'Site', webTitle: 'O site no <em>computador.</em>', phoneTitle: 'O site no <em>celular.</em>',
      web: [
        ['inicio', 'Início', 'Chamada principal, horário, endereço e a tigela 3D que gira com o mouse.'],
        ['camadas', 'Camada por camada', 'O copo enche conforme a página rola, e os números da casa logo abaixo.'],
        ['monte', 'Monte seu açaí', 'Tamanho, acompanhamentos e forma de receber, com a tigela mudando a cada escolha.'],
        ['pedido', 'Seu pedido', 'O resumo vira uma mensagem pronta para o WhatsApp da loja.'],
        ['cardapio', 'Os queridinhos', 'Os açaís mais pedidos, com fotos tiradas do Instagram da casa.'],
        ['visite', 'Visite', 'Horário, endereço, delivery e os atalhos para rota e Instagram.'],
        ['rodape', 'Chamada final', 'Último convite para montar o açaí e o rodapé com horário e endereço.']
      ],
      phone: [
        ['inicio', 'Início', 'A tigela gira com o dedo e os botões ficam ao alcance do polegar.'],
        ['camadas', 'Camada por camada', 'O copo enchendo na rolagem, em tela cheia.'],
        ['monte', 'Monte seu açaí', 'A tigela no topo e as escolhas logo abaixo.'],
        ['pedido', 'Seu pedido', 'Barra fixa com o resumo e o botão Pedir sempre à mão.'],
        ['cardapio', 'Os queridinhos', 'Cards que deslizam para o lado.'],
        ['visite', 'Visite', 'Endereço, horário e botões grandes para rota e Instagram.'],
        ['rodape', 'Chamada final', 'Convite para pedir e o rodapé enxuto.']
      ]
    },
    brovier: {
      name: 'Brovier', eyebrow: 'Case · Site', category: 'Webdesign', webFirst: true,
      who: 'Tempo é luxo.',
      lede: 'Site para a <strong>Brovier</strong>, relojoaria de Recife que trabalha com relógios premium de grandes casas como Rolex e Patek Philippe. Meu trabalho aqui foi o <strong>webdesign e o desenvolvimento do site</strong>, a partir da identidade visual que a marca já tinha.<br><br>A ideia foi montar uma <strong>vitrine de boutique</strong>: cabeçalho azul-marinho, banners escuros de borda a borda que deixam o relógio brilhar, fotos em blocos claros e uma serifa elegante nos títulos. O cliente navega pela <strong>coleção com filtros</strong> por coleção e marca, busca por modelo, cor ou código, abre a <strong>ficha de cada peça</strong> e monta a sua <strong>seleção</strong>, que vai direto para o <strong>WhatsApp</strong> da loja com os modelos e códigos já escritos. Sem preço na tela: tudo é sob consulta, como pede o segmento.<br><br><em>A identidade visual da Brovier (logo, cores e tipografia da marca) não é de minha autoria. Meu crédito neste projeto é só o site.</em>',
      facts: [['Cliente', 'Brovier Relógios · Recife/PE'], ['Meu papel', 'Webdesign e desenvolvimento do site'], ['Identidade visual', 'Da própria marca, não feita por mim'], ['Entregas', 'Página inicial, coleção com filtros e busca, página de produto com ficha técnica, seleção enviada pelo WhatsApp, versão para celular'], ['Ano', '2026']],
      bg: '#18243F', accent: '#C9A27A', status: '#ffffff',
      actions: [['Ver o site no ar', 'sites/brovier/index.html', 'external']],
      webLabel: 'Site', webTitle: 'O site no <em>computador.</em>', phoneTitle: 'O site no <em>celular.</em>',
      web: [
        ['inicio', 'Início', 'Banner com as peças da semana, destaques, coleções em blocos coloridos e a chamada para o Instagram.'],
        ['colecao', 'Coleção', 'Filtros por coleção e por marca, busca por modelo, cor ou código e a contagem de peças.'],
        ['produto', 'Produto', 'Foto grande, ficha técnica, botão para adicionar à seleção e contato direto pelo WhatsApp.'],
        ['selecao', 'Minha seleção', 'As peças escolhidas viram uma mensagem pronta para o WhatsApp da loja.']
      ],
      phone: [
        ['inicio', 'Início', 'Menu recolhido e banners que ocupam a tela toda.'],
        ['colecao', 'Coleção', 'Filtros em linha que deslizam para o lado e grade em duas colunas.'],
        ['produto', 'Produto', 'Foto, ficha e botões ao alcance do polegar.'],
        ['selecao', 'Minha seleção', 'Resumo da seleção e envio para o WhatsApp.']
      ]
    },
    petid: {
      name: 'Pet ID', eyebrow: 'Case · App e painel web',
      who: 'Tudo do seu pet, num só lugar.',
      lede: 'App para tutores organizarem a vida dos pets: <strong>carteira de vacinação digital</strong>, passeios com GPS que viram story, lembretes da rotina, saúde e agenda. No painel web, o histórico vira gráficos e os documentos do pet saem <strong>prontos para imprimir</strong>, com QR Code de verificação.',
      facts: [['Cliente', 'Blocko · produto próprio'], ['Plataformas', 'App Android e iOS, painel web'], ['Entregas', 'Logo, UI do app com modo escuro, painel web, documentos do pet, story do passeio, posts de lançamento'], ['Ano', '2026']],
      bg: '#21503C', accent: '#2E6A4F', status: '#F6F1E9', addr: 'painel.petid.app',
      phone: [
        ['entrar', 'Entrar', 'Login com e-mail ou Google.'],
        ['inicio', 'Início', 'Próxima vacina em destaque, ações rápidas e os pets da família.'],
        ['ficha', 'Ficha do pet', 'Peso, vacinas, agenda e lembretes de cada pet numa ficha só.'],
        ['carteira', 'Carteira de vacinação', 'Doses aplicadas, atrasadas e previstas com comprovante.'],
        ['saude', 'Saúde', 'Alertas, próxima vacina, vermífugo, consultas e antipulgas.'],
        ['passeios', 'Passeios', 'GPS ligado e o percurso desenhado em tempo real.'],
        ['resumo-passeio', 'Resumo do passeio', 'Distância, tempo e ritmo ao fim de cada volta.'],
        ['lembretes', 'Lembretes', 'A rotina de cada pet filtrada por nome.'],
        ['notificacoes', 'Notificações', 'O que está atrasado e o que vem nos próximos dias.'],
        ['agendar', 'Agendar', 'Consulta, vacina, banho e tosa ou exame em poucos toques.'],
        ['s-story', 'Story do passeio', 'O passeio vira um story 9:16 para postar.', 'story']
      ],
      web: [
        ['entrar', 'Entrar no painel', 'O mesmo login do app, numa tela que apresenta o painel.'],
        ['visao', 'Visão geral', 'Peso, vacinas, passeios e agenda do pet num painel só.'],
        ['saude', 'Saúde', 'Condições, alergias, medicamentos, cirurgias e pesagens.'],
        ['vacinas', 'Vacinas', 'Linha do tempo de cada vacina e o registro de doses.'],
        ['atividade', 'Atividade', 'Distância por semana e o histórico de passeios.'],
        ['agenda', 'Agenda', 'Calendário do mês com os próximos compromissos.'],
        ['documentos', 'Documentos', 'Carteira de vacinação, identidade e certidão para emitir.'],
        ['identidade', 'Carteira de identidade', 'Frente e verso do RG do pet, com QR Code.'],
        ['certidao', 'Certidão de nascimento', 'Um documento de verdade para imprimir e emoldurar.'],
        ['verificar', 'Verificar documento', 'Página pública que confere se um documento é válido.']
      ],
      carousel: 'blocko-petid'
    },
    menugo: {
      name: 'MenuGo', eyebrow: 'Case · Cardápio digital e painel',
      who: 'Do cardápio ao pedido, num toque.',
      lede: 'Cardápio digital para restaurantes e lanchonetes. O cliente abre pelo <strong>QR Code da mesa</strong> ou pelo link, monta o pedido e ele chega pronto no <strong>WhatsApp</strong> e no painel do restaurante, que separa delivery, retirada e salão. Marca própria em vermelho pimenta, mostarda e tostado.',
      facts: [['Cliente', 'Blocko · produto próprio'], ['Plataformas', 'Web app do cliente, painel web e celular'], ['Entregas', 'Identidade visual, cardápio do cliente, painel do restaurante, landing page de venda, posts de lançamento'], ['Ano', '2026']],
      bg: '#1C1410', accent: '#D63B21', status: '#FBF6EE', addr: 'painel.menugo.app',
      brand: 'd-marca',
      phone: [
        ['cardapio', 'Cardápio', 'O cliente abre pelo QR Code e navega por categorias.'],
        ['produto', 'Produto', 'Tamanhos, adicionais e observações antes de pôr no pedido.'],
        ['pedido', 'Seu pedido', 'Entrega, retirada ou mesa, e o pedido segue para o WhatsApp.'],
        ['painel', 'Painel · pedidos', 'O restaurante aceita ou recusa cada pedido pelo celular.'],
        ['painel-cardapio', 'Painel · cardápio', 'Produtos ativos e esgotados com um toque.'],
        ['painel-qr', 'Painel · QR Code', 'O QR Code e o link do cardápio para imprimir na mesa.']
      ],
      web: [
        ['pedidos', 'Pedidos', 'Colunas por tipo de pedido, do novo ao entregue.'],
        ['cardapio', 'Cardápio', 'Categorias, preços, opções e disponibilidade.'],
        ['mesas', 'Mesas do salão', 'Mesas livres, ocupadas e reservadas, com a conta de cada uma.'],
        ['loja', 'Loja, horários e QR', 'Horário de funcionamento, entrega e o QR Code da loja.'],
        ['integracoes', 'Integrações', 'Pedidos do iFood e do 99Food no mesmo painel.'],
        ['landing', 'Landing page', 'A página de venda do MenuGo para restaurantes.']
      ],
      carousel: 'blocko-menugo'
    },
    kanban: {
      name: 'Kanban Blocko', eyebrow: 'Case · Sistema web',
      who: 'Todo projeto, montado bloco a bloco.',
      lede: 'O quadro de projetos da Blocko, feito para tocar <strong>vários projetos e várias empresas</strong> no mesmo lugar. Cada projeto tem as suas colunas, etiquetas e pessoas; os cartões têm checklist, comentários, prazos e imagens; e a administração separa cada empresa com as suas contas. Com <strong>modo escuro</strong>.',
      facts: [['Cliente', 'Blocko · ferramenta interna'], ['Plataformas', 'Sistema web'], ['Entregas', 'UI do quadro, cartões, projetos, configurações, administração multiempresa, modo escuro, posts de lançamento'], ['Ano', '2026']],
      bg: '#0E1424', accent: '#1F5BFF', status: '#F6F8FC', addr: 'kanban.blocko.com.br',
      web: [
        ['entrar', 'Entrar', 'Login com a apresentação do quadro ao lado.'],
        ['projetos', 'Projetos', 'Todos os projetos com progresso, cartões e pessoas.'],
        ['novo-projeto', 'Novo projeto', 'Nome, cor, imagem, colunas e etiquetas do quadro.'],
        ['quadro', 'Quadro', 'Colunas, prioridades, prazos e anotações do projeto.'],
        ['cartao', 'Cartão aberto', 'Descrição com checklist, responsável, prazo e comentários.'],
        ['quadro-escuro', 'Modo escuro', 'O mesmo quadro no tema escuro.'],
        ['config', 'Configurações do projeto', 'Quem participa, colunas, etiquetas e arquivamento.'],
        ['admin-tenants', 'Administração · empresas', 'Cada empresa num espaço isolado, com as suas contas.'],
        ['admin-contas', 'Administração · contas', 'Papéis, senhas e acessos de cada pessoa.']
      ],
      carousel: 'blocko-quadro'
    },
    barberflow: {
      name: 'BarberFlow', eyebrow: 'Case · Sistema web e app do cliente',
      who: 'A barbearia inteira num só painel.',
      lede: 'Sistema para barbearias com dois lados: o <strong>painel do dono</strong>, com agenda por barbeiro, atendimentos, clientes, financeiro, estoque e relatórios, e o <strong>app do cliente</strong> para agendar horário, acompanhar os próximos cortes, juntar selos de fidelidade e assinar planos.',
      facts: [['Cliente', 'Blocko · produto próprio'], ['Plataformas', 'Painel web, celular e app do cliente'], ['Entregas', 'Identidade visual, painel completo com tutorial, app do cliente, telas de login, posts de lançamento'], ['Ano', '2026']],
      bg: '#1B365D', accent: '#DA544B', status: '#F7F8FA', addr: 'app.barberflow.com.br',
      phone: [
        ['login', 'Entrar', 'O cliente entra com o celular e a senha.'],
        ['cliente-inicio', 'Início do cliente', 'A barbearia, o cartão fidelidade e os planos.'],
        ['cliente-agendar', 'Agendar', 'Escolha o barbeiro ou o serviço e o próximo horário livre.'],
        ['cliente-horarios', 'Meus horários', 'Próximos cortes e o histórico.'],
        ['cliente-fidelidade', 'Fidelidade', 'A cada 10 atendimentos, um corte grátis.'],
        ['cliente-planos', 'Planos', 'Assinaturas de corte e barba ilimitados.'],
        ['painel', 'Painel no celular', 'O dashboard do dono também cabe no bolso.']
      ],
      web: [
        ['login', 'Entrar', 'Login do painel da barbearia.'],
        ['dashboard', 'Dashboard', 'Resumo do dia, agenda, vendas e alertas numa rolagem só.'],
        ['agenda', 'Agenda', 'A grade do dia por barbeiro.'],
        ['atendimentos', 'Atendimentos', 'Fila do dia, de quem chegou a quem já saiu.'],
        ['clientes', 'Clientes', 'Cadastro, última visita e histórico de cada cliente.'],
        ['financeiro', 'Financeiro', 'Receitas, despesas, comissões e resultado do mês.'],
        ['relatorios', 'Relatórios', 'Faturamento por período, serviço e barbeiro.'],
        ['estoque', 'Estoque', 'Produtos, estoque mínimo e movimentações.'],
        ['fidelidade', 'Fidelidade', 'Selos de cada cliente e prêmios resgatados.'],
        ['planos', 'Planos', 'Planos de assinatura e quem assina cada um.']
      ],
      carousel: 'blocko-barberflow'
    },
    atlas: {
      name: 'Atlas', eyebrow: 'Case · App mobile com IA',
      who: 'Uma central de inteligência que fala com você.',
      lede: 'O Atlas é um <strong>assistente de IA por voz</strong> com cara de painel de filme: um núcleo animado que escuta, pensa e responde em voz alta, enquanto o painel ao lado mostra a resposta em <strong>cartões animados</strong>. Na configuração a pessoa escolhe o nome do agente, a IA que vai usar (<strong>ChatGPT, Gemini ou Claude</strong>, com a própria chave), os assuntos que quer acompanhar e a rotina do dia.<br><br>Todo dia ele abre com um <strong>briefing</strong>: clima, compromissos e as notícias dos assuntos escolhidos, lidos cartão por cartão. Pelo comando de voz (dá para chamar só dizendo "Atlas") ele anota na agenda, mostra placar de jogo com as cores dos times, monta gráficos, traduz, faz pesquisa aprofundada, cria plano de estudo, edita PDF (girar, excluir, reordenar e padronizar páginas), confere o Instagram e controla a música do celular. Também mostra <strong>quanto já foi gasto com a IA</strong> no mês, para não ter surpresa. Feito para Android, funciona deitado, em pé e no tablet.',
      facts: [['Cliente', 'Projeto próprio'], ['Plataformas', 'App Android, Windows (PC) e tablet'], ['Entregas', 'Conceito e interface HUD, núcleo animado, configuração inicial em 4 passos, conexão com ChatGPT, Gemini ou Claude, comando de voz com palavra de ativação, briefing diário, cartões animados (placar, gráfico, clima, agenda, tradução), ferramentas de PDF, controle de gasto com a IA'], ['Ano', '2026']],
      actions: [['Baixar para Android (APK)', 'https://github.com/BrunoTravassos08/atlas-assistente/releases/latest/download/Atlas.apk', 'download'], ['Baixar para Windows (PC)', 'https://github.com/BrunoTravassos08/atlas-assistente/releases/latest/download/Atlas-Setup.exe', 'download']],
      actionsNote: 'Sempre a versão mais recente. No Android, permita "instalar apps desconhecidos" ao abrir o APK. No Windows 10 ou 11, se aparecer "O Windows protegeu o computador", clique em Mais informações › Executar assim mesmo. O app pede a sua chave do ChatGPT, Gemini ou Claude.',
      stack: [['ChatGPT', 'var(--t-chatgpt)'], ['Gemini', 'var(--t-gemini)'], ['Claude', 'var(--t-claude)'], ['Google', 'var(--t-google)'], ['Spotify', 'var(--t-spotify)'], ['YouTube Music', 'var(--t-youtube-music)'], ['Instagram', 'var(--t-instagram)'], ['Android', 'var(--t-android)'], ['PDF', 'var(--t-pdf)']],
      bg: '#040914', accent: '#43d9ff', status: '#040914', addr: 'Atlas · tela larga',
      webLabel: 'Tela larga', webTitle: 'No tablet e na <em>tela larga.</em>',
      phone: [
        ['inicio', 'Você e a IA', 'O nome da pessoa, o nome do agente e a IA que ele vai usar: ChatGPT, Gemini ou Claude.'],
        ['interesses', 'Interesses', 'Os assuntos que o Atlas pesquisa todo dia, a cidade e o time.'],
        ['ativar', 'Ativar', 'Agente criado: um toque e o briefing do dia começa.'],
        ['agenda', 'Agenda', 'O núcleo fala e o painel mostra os compromissos do dia.'],
        ['placar', 'Placar', 'Resultado do jogo com escudos nas cores dos times, gols e estatísticas.'],
        ['grafico', 'Gráfico', 'Três ou mais números viram gráfico animado de barras, linha ou pizza.'],
        ['apresentacao', 'Apresentação', 'Respostas longas passam em cartões, como num telejornal.'],
        ['traducao', 'Tradução', 'A tradução aparece no painel e é lida em voz alta no outro idioma.']
      ],
      web: [
        ['agenda', 'Agenda', 'Na tela larga o núcleo fica à esquerda e o painel à direita.'],
        ['placar', 'Placar', 'O placar entra animado ao lado do núcleo.'],
        ['grafico', 'Gráfico', 'A temperatura da semana em gráfico de linha.'],
        ['apresentacao', 'Apresentação', 'O resumo do dia, cartão por cartão.'],
        ['traducao', 'Tradução', 'Português para inglês, com nota de tom.'],
        ['inicio', 'Você e a IA', 'Configuração inicial sobre o núcleo apagado.'],
        ['interesses', 'Interesses', 'Assuntos, cidade e pessoas para acompanhar.']
      ]
    },
    toca: {
      name: 'Toca do Respiro', eyebrow: 'Case · App mobile',
      who: 'Respire com o coelhinho.',
      lede: 'O Toca do Respiro nasceu dentro de casa. Criei o app para a minha namorada, que convive com o <strong>TAG (Transtorno de Ansiedade Generalizada)</strong>, para ter um lugar calmo nas horas em que a ansiedade aperta. No caminho percebi que ele podia ajudar muita gente que passa pelo mesmo, e transformei o projeto num <strong>app gratuito, sem anúncios e sem nenhuma monetização</strong>.<br><br>A ideia é simples: um <strong>coelhinho que respira junto</strong> com você. A barriga cresce na inspiração, o ar sai em nuvenzinhas na expiração e frases curtas acolhem a cada ciclo, lembrando que está tudo bem ir no seu tempo. Não tem cadastro, metas nem cobrança: só respirar.<br><br>Dá para trocar o dia pela <strong>noite</strong> (o coelhinho vai para a toca), ligar uma <strong>chuvinha com som</strong>, ajustar de 3 a 15 segundos por fase e escolher sessões de 1 ou 3 minutos. O <strong>modo tranquilo</strong> tira os textos da tela durante o exercício, e dois tons suaves (um que sobe para inspirar e outro que desce para expirar) permitem respirar <strong>de olhos fechados</strong>. Cores suaves, letras arredondadas e sons gerados no próprio app foram escolhidos para acalmar, não para prender a atenção. Feito para o celular Android, também funciona com a tela deitada.',
      facts: [['Cliente', 'Projeto pessoal · app gratuito'], ['Para quem', 'Pessoas que convivem com ansiedade'], ['Plataformas', 'App mobile (Android) e web'], ['Entregas', 'Marca e mascote, cena animada de dia e de noite, exercício guiado com contagem, sessões de 1 ou 3 minutos, modo tranquilo, sons para respirar de olhos fechados, chuva com som gerado no app, versão deitada'], ['Ano', '2026']],
      bg: '#4c2e30', accent: '#984836', status: '#fff6ef', brand: 'marca',
      actions: [['Baixar o app', 'downloads/toca-do-respiro.html', 'download'], ['Usar online', 'downloads/toca-do-respiro.html', 'external']],
      actionsNote: 'Gratuito e sem anúncios. O arquivo abre em qualquer navegador, no celular ou no computador, e funciona sem internet.',
      phone: [
        ['inicio', 'Boas-vindas', 'Na primeira visita o coelhinho cumprimenta e convida para respirar. Os botões ficam embaixo, ao alcance do polegar.'],
        ['contagem', 'Contagem', 'Três segundos para se acomodar antes de começar.'],
        ['respire', 'Respire', 'O coelhinho enche a barriga e o contador marca cada segundo.'],
        ['expire', 'Expire', 'O ar sai pela boca em nuvenzinhas, com uma frase de apoio.'],
        ['fim', 'Fim do exercício', 'Ao parar, uma mensagem gentil e o convite para respirar de novo.'],
        ['chuva', 'Chuvinha', 'O céu fecha, a chuva cai na cena e o som de chuva começa devagar.'],
        ['noite', 'Modo noite', 'A lua sobe e o coelhinho vai para a toca.'],
        ['noite-respire', 'Respirar à noite', 'O mesmo exercício com as cores da noite.'],
        ['tranquilo', 'Modo tranquilo', 'Durante o exercício fica só o coelhinho e uma palavra: inspire ou expire.'],
        ['terminamos', 'Fim da sessão', 'Ao fim de 1 ou 3 minutos, um acorde suave avisa que a sessão terminou.'],
        ['configuracoes', 'Configurações', 'Sons de inspirar e expirar, tic por segundo, tempo por fase, duração da sessão e volume da chuva.']
      ]
    },
    precisa: {
      name: 'Precisa', eyebrow: 'Case · Sistema web e app',
      who: 'Preço certo, antes do orçamento.',
      lede: 'Simulador de preço e margem para quem vende serviço: soma os <strong>custos do trabalho</strong>, os custos fixos rateados por hora, impostos, taxas e comissão, e mostra o preço sugerido com o lucro líquido e o markup. Três <strong>cenários lado a lado</strong> (enxuto, equilibrado e premium) viram orçamento com um clique. A marca é uma etiqueta de preço feita de faixas: custo embaixo, taxas no meio e o lucro em verde em cima.',
      facts: [['Cliente', 'Projeto próprio'], ['Plataformas', 'Sistema web e celular'], ['Entregas', 'Marca, login, simulador com cenários, orçamentos, cenários salvos, custos fixos, taxas e impostos, app no celular'], ['Ano', '2026']],
      bg: '#0e1a33', accent: '#77e112', status: '#f3f6fb', addr: 'app.precisa.com.br', brand: 'marca',
      phone: [
        ['entrar', 'Entrar', 'As três barras dos cenários já na tela de entrada.'],
        ['simulador', 'Simulador', 'Preço sugerido, lucro, markup e para onde vai cada real.'],
        ['orcamentos', 'Orçamentos', 'Cada orçamento com status, valor e margem.'],
        ['cenarios', 'Cenários', 'Enxuto, equilibrado e premium para escolher no toque.']
      ],
      web: [
        ['entrar', 'Entrar', 'Login com a comparação dos três cenários ao lado.'],
        ['simulador', 'Simulador', 'Custos, taxas e margem viram o preço sugerido, comparado em três cenários.'],
        ['orcamentos', 'Orçamentos', 'Do rascunho ao aprovado, com taxa de aprovação e margem média.'],
        ['cenarios', 'Cenários salvos', 'Modelos de margem e taxas para reaproveitar.'],
        ['custos-fixos', 'Custos fixos', 'O que se paga todo mês, dividido pelas horas de trabalho.'],
        ['taxas', 'Taxas e impostos', 'Regime tributário, meios de pagamento e comissão padrão.']
      ]
    },
    meucorre: {
      name: 'Meu Corre', eyebrow: 'Case · App mobile',
      who: 'Seu corre, suas contas.',
      lede: 'App para motoristas e entregadores de aplicativo verem <strong>quanto sobra de verdade</strong> depois da gasolina e da taxa de cada app. O motoboy registra o turno, os ganhos por aplicativo (Uber, 99, InDrive e particular) e os gastos do dia, e o app calcula o <strong>lucro líquido</strong>, o ganho por km e por hora e a meta diária para cobrir as contas do mês. A marca é uma estrada com faixa tracejada que termina num pino amarelo.',
      facts: [['Cliente', 'Projeto próprio'], ['Plataformas', 'App mobile'], ['Entregas', 'Marca, login animado, cadastro, dashboard, meta diária, ganhos, gastos, painel de desempenho, histórico, perfil e avisos'], ['Ano', '2026']],
      bg: '#1A1E26', accent: '#FFC629', status: '#1A1E26',
      phone: [
        ['entrar', 'Entrar', 'A rota sobe, o pino acende e o login desliza para o lugar.'],
        ['senha', 'Senha', 'Quem já tem conta confirma a senha e entra.'],
        ['criar-conta', 'Criar conta', 'Cadastro em 5 passos, começando pelos dados de acesso.'],
        ['inicio', 'Início', 'Lucro líquido do dia, meta, ganho por km e por hora.'],
        ['meta-diaria', 'Meta diária', 'Quanto quer ganhar limpo no mês e as despesas fixas viram uma meta por dia.'],
        ['ganhos-do-dia', 'Ganhos do dia', 'Corridas e taxas por aplicativo, turno e quilometragem.'],
        ['gastos', 'Gastos', 'Combustível, manutenção e alimentação, com o lucro do dia na hora.'],
        ['desempenho', 'Desempenho', 'Faturamento e lucro estimado por dia, semana e mês.'],
        ['dias-anteriores', 'Dias anteriores', 'Cada dia de trabalho com o que entrou, saiu e se bateu a meta.'],
        ['perfil', 'Perfil', 'Dados, cidade e o veículo do corre: moto ou carro.'],
        ['notificacoes', 'Avisos', 'Falta pouco para a meta, conta que vence e turno aberto.']
      ]
    },
    cofrim: {
      name: 'Cofrim', eyebrow: 'Case · App mobile e marca',
      who: 'Pergunta pro Cofrim antes de gastar.',
      lede: 'App de finanças pessoais que olha <strong>antes</strong> do gasto, não depois: separa o salário entre as contas do mês e o cofrinho e mostra <strong>quanto ainda dá pra gastar</strong> por dia até o próximo pagamento. O "Posso gastar?" responde se a compra cabe, o fechamento do mês manda a sobra para o cofrinho e um score de 0 a 1000 premia quem se organiza. A marca nasceu entre quatro propostas de naming e virou um mascote: o próprio cofrinho, que muda de expressão quando dá ou quando vai faltar.',
      facts: [['Cliente', 'Projeto próprio'], ['Plataformas', 'App mobile'], ['Entregas', 'Naming com 4 propostas, marca e mascote, app completo em 3 direções visuais (claro, noturno e editorial), onboarding, score'], ['Ano', '2026']],
      bg: '#0A2540', accent: '#F5C451', status: '#F6F8FB', brand: 'marca',
      phone: [
        ['entrar', 'Entrar', 'Login com PIN de 4 números ou digital.'],
        ['criar-conta', 'Criar conta', 'Nome, e-mail e PIN numa tela só.'],
        ['renda', 'Renda', 'Quanto entra por mês, com opção para renda que varia.'],
        ['contas-do-mes', 'Contas do mês', 'As contas fixas que o Cofrim já separa do salário.'],
        ['inicio', 'Início', 'Quanto está livre até o pagamento e por dia, e o que já tem dono.'],
        ['posso-gastar', 'Posso gastar?', 'Digite o valor e o Cofrim diz se cabe sem apertar as contas.'],
        ['novo-gasto', 'Novo gasto', 'Registrar um gasto com teclado próprio e categoria.'],
        ['historico', 'Gastos do mês', 'O histórico por dia, com busca e filtros.'],
        ['importar', 'Importar extrato', 'O extrato do banco já categorizado; você só revisa o resto.'],
        ['fechamento', 'Fechamento do mês', 'Quanto sobrou, para onde foi e o botão de guardar no cofrinho.'],
        ['avisos', 'Avisos', 'O lembrete chega um dia antes de cada conta vencer.'],
        ['score', 'Seu score', 'De 0 a 1000: sobe quando você consulta antes e paga em dia.'],
        ['temas', 'Aparência', 'Claro, noturno ou acessibilidade com alto contraste.'],
        ['inicio-noturno', 'Início · noturno', 'A mesma tela no tema noturno, marinho e dourado.'],
        ['posso-gastar-noturno', 'Posso gastar? · noturno', 'A resposta do Cofrim no tema escuro.'],
        ['inicio-editorial', 'Início · editorial', 'A direção editorial: caixa alta, bordas pretas e azul elétrico.']
      ]
    },
    hubia: {
      name: 'HUB de IA', eyebrow: 'Case · App desktop',
      who: 'Os agentes da equipe num escritório 8 bits.',
      lede: 'App desktop que reúne os agentes de IA de cada pessoa num <strong>escritório compartilhado</strong>: cada pessoa tem a sua sala por setor e dá para ver quem está trabalhando, pensando ou esperando aprovação. Os agentes rodam com <strong>modelos locais ou planos premium</strong> (Claude, GPT, Gemini), com limites de uso ao vivo, conversas sincronizadas na VPS, base de documentos e um modo que apaga as luzes no fim do expediente.',
      facts: [['Cliente', 'Blocko · ferramenta interna'], ['Plataformas', 'App desktop (Windows)'], ['Entregas', 'Conceito 8 bits, login, configuração inicial, escritório por setor, chat com aprovação, agentes, documentos, motores e limites, widget da área de trabalho'], ['Ano', '2026']],
      bg: '#0F1220', accent: '#5BE37D', status: '#171B2E', addr: 'HUB de IA · app desktop',
      webLabel: 'App desktop', webTitle: 'O app <em>desktop.</em>',
      web: [
        ['entrar', 'Entrar', 'Login com o boneco 8 bits e o "Press start".'],
        ['configuracao', 'Configuração inicial', 'O HUB detecta o computador e escolhe os modelos que rodam nele.'],
        ['sincronizacao', 'Sincronização', 'As conversas do PC sobem para a VPS, com consentimento explícito.'],
        ['escritorio', 'Escritório', 'Uma sala por pessoa, separada por setor, com o estado de cada agente.'],
        ['sala', 'Sala', 'Dentro da sala: cada agente na sua mesa, com tarefa e motor.'],
        ['escritorio-geral', 'Escritório geral', 'Todos os agentes da organização num lugar só.'],
        ['chat', 'Chat', 'O agente pede aprovação antes de enviar uma mensagem pelo WhatsApp.'],
        ['conversas', 'Conversas', 'Todas as conversas da organização, com filtro por pessoa.'],
        ['conversa', 'Conversa', 'A conversa de um colega, só para leitura.'],
        ['agentes', 'Agentes', 'Os seus agentes, com motor, ferramentas e atalhos.'],
        ['copiar', 'Copiar agente', 'Copie o agente de um colega com instruções, motor e documentos.'],
        ['editar', 'Editar agente', 'Persona, motor, permissões e a aparência do boneco 8 bits.'],
        ['documentos', 'Documentos', 'A base da organização que os agentes consultam.'],
        ['motores', 'Motores de IA', 'Limites de uso ao vivo, o computador e os modelos locais e premium.'],
        ['area-de-trabalho', 'Área de trabalho', 'O widget que mostra os agentes num canto da tela.'],
        ['expediente', 'Fim do expediente', 'As luzes da sala apagam e os agentes dormem, sem gastar tokens.']
      ]
    },
    stockly: {
      name: 'Stockly', eyebrow: 'Case · Sistema web e app',
      who: 'Vendeu, baixou. Acabou, avisou.',
      lede: 'Sistema de estoque e vendas para lojas: <strong>caixa com Pix, débito, crédito e dinheiro</strong> que dá baixa no estoque sozinho, alerta de estoque mínimo, pedido de reposição pronto para o fornecedor e a <strong>margem real</strong> de cada produto. No celular, o dono vende, confere o estoque e recebe os alertas de onde estiver.',
      facts: [['Cliente', 'Blocko · produto próprio'], ['Plataformas', 'Sistema web e celular'], ['Entregas', 'Identidade visual, sistema web completo, app no celular, página do produto, posts de lançamento'], ['Ano', '2026']],
      bg: '#1E1B4B', accent: '#4F46E5', status: '#F5F6FB', addr: 'app.stockly.com.br', brand: 'marca',
      phone: [
        ['inicio', 'Início', 'Vendas do dia, itens abaixo do mínimo e o que precisa repor.'],
        ['vender', 'Vender', 'O caixa no celular: busca o produto, monta a venda e recebe.'],
        ['produtos', 'Produtos', 'Saldo, mínimo e preço de cada produto na palma da mão.'],
        ['alertas', 'Notificações', 'Cada produto que acabou ou passou do mínimo, avisado na hora.'],
        ['ajustes', 'Ajustes', 'Loja, categorias, fornecedores, caixa e o que cada perfil pode fazer.']
      ],
      web: [
        ['painel', 'Painel', 'O que repor, quanto está na prateleira e o que mexeu hoje.'],
        ['caixa', 'Caixa', 'Venda rápida com Pix, débito, crédito ou dinheiro, com baixa automática.'],
        ['fechamento', 'Fechamento de caixa', 'Vendas por forma de pagamento, sangria e o dinheiro conferido na gaveta.'],
        ['vendas', 'Vendas', 'O histórico do dia com o detalhe de cada venda e a margem real.'],
        ['produtos', 'Produtos', 'Catálogo com custo, preço, margem e estoque mínimo.'],
        ['movimentacao', 'Movimentações', 'Toda entrada, saída e ajuste registrada com motivo.'],
        ['fornecedores', 'Fornecedores', 'Prazo de entrega de cada fornecedor e o pedido sugerido pronto para copiar.'],
        ['configuracoes', 'Configurações', 'Dados da loja, categorias, estoque e alertas, caixa e equipe.'],
        ['vitrine', 'Página do produto', 'A landing que apresenta o Stockly para novas lojas.']
      ],
      carousel: 'blocko-stockly'
    }
  },
  // abertura do projeto: centro e tamanho da logo no card (gerado por abertura-projetos.py)
  open: {"alhures": [0.672, 0.262, 0.32, 0.356], "jc-consultoria": [0.496, 0.5, 0.568, 0.468], "reborn": [0.498, 0.498, 0.71, 0.372], "gabriel-ramalho": [0.5, 0.5, 1, 1, 1], "georgia": [0.501, 0.497, 0.662, 0.374], "pedali": [0.505, 0.508, 0.525, 0.268], "atlas": [0.499, 0.505, 0.402, 0.334], "brovier": [0.499, 0.499, 0.448, 0.35], "toca": [0.499, 0.499, 0.388, 0.31], "precisa": [0.499, 0.499, 0.402, 0.322], "meucorre": [0.499, 0.499, 0.402, 0.322], "cofrim": [0.499, 0.499, 0.402, 0.322], "hubia": [0.499, 0.499, 0.402, 0.322], "petid": [0.499, 0.499, 0.492, 0.394], "menugo": [0.5, 0.499, 0.495, 0.394], "kanban": [0.499, 0.499, 0.492, 0.394], "barberflow": [0.499, 0.499, 0.492, 0.394], "stockly": [0.499, 0.499, 0.492, 0.394], "visio-fusion": [0.5, 0.5, 1, 1, 1], "deluccky": [0.472, 0.486, 0.715, 0.608], "blocko": [0.5, 0.5, 1, 1, 2], "mariane-lima": [0.499, 0.52, 0.498, 0.34], "aline-foletto": [0.51, 0.52, 0.36, 0.368], "bico-pitanga": [0.499, 0.499, 0.712, 0.338], "gustavo-baptista": [0.5, 0.5, 1, 1, 1], "thiago-guerra": [0.5, 0.5, 1, 1, 1], "natalia-pasin": [0.5, 0.5, 1, 1, 1], "b-tailor": [0.5, 0.5, 1, 1, 1]},
  projects: [
    {
      id: 'alhures', added: '2026-12-27',
      photo: 'foto-alhures',         // símbolo no card; a capa aparece ao passar o mouse
      photoLogo: true,
      name: 'Alhures',
      role: 'Identidade visual · Agência de viagens',
      category: 'Identidade visual',
      featured: false,
      summary: 'Nome e identidade visual para uma agência de viagens sob medida. Alhures quer dizer em outro lugar, então o h saiu do lugar: a letra viaja pela marca e aparece em um ponto diferente de cada peça. O sistema parte dos dicionários antigos, com preto, branco, um toque de vermelho e gravuras em linha, e inclui três versões da logo, tipografia, tom de voz e estudos de aplicação em cartaz, cartão, roteiro, postais e site.',
      tags: ['Identidade visual', 'Naming', 'Logo'],
      slides: ['alh1', 'alh2', 'alh3', 'alh4', 'alh5', 'alh6', 'alh7', 'alh8', 'alh9'],
      // apresentação completa (16:9): na ficha, entra no lugar dos slides verticais
      deck: ['alhures/id01', 'alhures/id02', 'alhures/id03', 'alhures/id04', 'alhures/id05', 'alhures/id06', 'alhures/id07', 'alhures/id08', 'alhures/id09', 'alhures/id10', 'alhures/id11', 'alhures/id12', 'alhures/id13', 'alhures/id14', 'alhures/id15', 'alhures/id16', 'alhures/id17', 'alhures/id18', 'alhures/id19', 'alhures/id20', 'alhures/id21', 'alhures/id22', 'alhures/id23'],
      deckPdf: 'docs/alhures-identidade-visual.pdf',
      // logos animadas (16:9, com som): a primeira fica em destaque e roda sozinha, muda; as outras tocam ao passar o mouse ou clicar
      films: [
        { src: 'videos/alhures-volta-ao-mundo', name: 'Volta ao mundo', note: 'O h passa por sete países, vira o nome e pula para o lugar.', time: '0:08' },
        { src: 'alhures/logo-mundo-troca', name: 'O mundo troca', note: 'O h fica parado e o cenário muda em volta.', time: '0:06' },
        { src: 'alhures/logo-passeio', name: 'O passeio', note: 'O h anda sobre as letras e volta para casa.', time: '0:07' },
        { src: 'alhures/logo-dicionario', name: 'O dicionário', note: 'As páginas viram até chegar no verbete.', time: '0:05' }
      ]
    },
    {
      id: 'jc-consultoria', added: '2026-12-25',
      photo: 'foto-jc',              // símbolo no card; a capa aparece ao passar o mouse
      photoLogo: true,
      name: 'JC Consultoria',
      role: 'Rebranding · Consultoria automotiva',
      category: 'Identidade visual',
      featured: false,
      summary: 'Rebranding para uma consultoria automotiva de Pernambuco que encontra, vistoria e aprova o carro antes da compra. Três logos com engrenagem deram lugar a um símbolo só: o J é um visto, e o C fecha em blocos, como uma análise chegando a 100%. O sistema inclui paleta, tipografia, versões da logo e estudos de aplicação em uniforme, laudo, cartão e carro.',
      tags: ['Identidade visual', 'Rebranding', 'Logo'],
      slides: ['jc1', 'jc2', 'jc3', 'jc4', 'jc5', 'jc6', 'jc7', 'jc8', 'jc9', 'jc10'],
      // apresentação completa (16:9): na ficha, entra no lugar dos slides verticais
      deck: ['jc/id01', 'jc/id02', 'jc/id03', 'jc/id04', 'jc/id05', 'jc/id06', 'jc/id07', 'jc/id08', 'jc/id09', 'jc/id10', 'jc/id11', 'jc/id12', 'jc/id13', 'jc/id14', 'jc/id15', 'jc/id16'],
      deckPdf: 'docs/jc-consultoria-identidade-visual.pdf'
    },
    {
      id: 'reborn', added: '2026-12-22', photo: 'apps/reborn/icon', photoLogo: true, page: 'app.html?a=reborn',
      name: 'Reborn Tank', role: 'Site de download e launcher de jogo', category: 'Webdesign', featured: false,
      summary: 'Webdesign e desenvolvimento do site do Reborn Tank, servidor de DDTank: downloads para Android, Windows e macOS, passo a passo de instalação por sistema e, no celular, o aparelho do jogador já em destaque. Inclui o design do launcher para PC.',
      tags: ['Webdesign', 'Front-end', 'Site'], slides: ['apps/reborn/cover']
    },
    {
      id: 'gabriel-ramalho', added: '2026-12-15',
      photo: 'foto-gabriel',            // foto do card; a capa aparece ao passar o mouse
      name: 'Gabriel Ramalho',
      role: 'Especialista em Cibersegurança',
      category: 'Social media',
      featured: false,
      summary: 'Perfil institucional para um especialista em segurança da informação. Tipografia monoespaçada, verde de terminal e vermelho de alerta, computadores retrô e referências da cultura hacker em carrosséis que explicam ataques reais de um jeito que qualquer pessoa entende.',
      tags: ['Social media', 'Perfil institucional', 'Carrosséis'],
      home: ['gr1', 'gr2', 'gr3', 'gr4', 'gr5', 'gr6'],
      // título de cada post na ficha do case (slides grNN-1..8 = um post)
      posts: {
        gr94: 'O ataque que quase parou o Natal',
        gr93: 'O que aprender com Arkangel',
        gr92: 'Security+ (V8) vale a pena?',
        gr91: 'IA e a engenharia reversa automática',
        gr90: 'Por que outubro virou o Outubro Negro'
      },
      slides: ['gr1', 'gr2', 'gr3', 'gr4', 'gr5', 'gr94-1', 'gr94-2', 'gr94-3', 'gr94-4', 'gr94-5', 'gr94-6', 'gr94-7', 'gr94-8', 'gr93-1', 'gr93-2', 'gr93-3', 'gr93-4', 'gr93-5', 'gr93-6', 'gr93-7', 'gr93-8', 'gr92-1', 'gr92-2', 'gr92-3', 'gr92-4', 'gr92-5', 'gr92-6', 'gr92-7', 'gr92-8', 'gr91-1', 'gr91-2', 'gr91-3', 'gr91-4', 'gr91-5', 'gr91-6', 'gr91-7', 'gr91-8', 'gr90-1', 'gr90-2', 'gr90-3', 'gr90-4', 'gr90-5', 'gr90-6', 'gr90-7', 'gr90-8', 'gr6']
    },
    {
      id: 'georgia', added: '2026-11-30', photo: 'apps/georgia/icon', photoLogo: true, page: 'app.html?a=georgia',
      name: 'Georgia G Beauty', role: 'Site-catálogo de perfumaria', category: 'Webdesign', featured: false,
      summary: 'Webdesign e desenvolvimento do site da Georgia G Beauty, revendedora Natura, O Boticário e Avon em Recife: catálogo com filtros, sacola com pedido pronto pelo WhatsApp, avise-me nos esgotados, revistas do ciclo e um painel para ela cadastrar produtos e controlar os pedidos. O logo é da própria marca, não meu.',
      tags: ['Webdesign', 'Front-end', 'Site'], slides: ['apps/georgia/cover']
    },
    {
      id: 'pedali', added: '2026-11-29', photo: 'apps/pedali/icon', photoLogo: true, page: 'app.html?a=pedali',
      name: 'Pedali Açaí', role: 'Site de açaiteria', category: 'Webdesign', featured: false,
      summary: 'Webdesign e desenvolvimento do site da Pedali Açaí, em Recife: tigela 3D que gira com o mouse, copo que enche com a rolagem e um montador de açaí que manda o pedido pronto para o WhatsApp.',
      tags: ['Webdesign', 'Front-end', 'Site'], slides: ['apps/pedali/cover']
    },
    {
      id: 'atlas', added: '2026-11-25', photo: 'apps/atlas/icon', photoLogo: true, page: 'app.html?a=atlas',
      name: 'Atlas', role: 'Assistente de IA por voz', category: 'Apps e sistemas', featured: false,
      summary: 'App Android de assistente de IA com interface HUD: fala e escuta, faz o briefing do dia e responde em cartões animados com agenda, placares, gráficos e traduções. Funciona com ChatGPT, Gemini ou Claude.',
      tags: ['App mobile', 'UI design', 'IA'], slides: ['apps/atlas/cover']
    },
    {
      id: 'brovier', added: '2026-11-12', photo: 'apps/brovier/icon', photoLogo: true, page: 'app.html?a=brovier',
      name: 'Brovier', role: 'Site de relojoaria premium', category: 'Webdesign', featured: false,
      summary: 'Webdesign e desenvolvimento do site da Brovier, relojoaria premium de Recife: vitrine de boutique, coleção com filtros, página de cada peça e seleção enviada pelo WhatsApp. A identidade visual é da própria marca, não minha.',
      tags: ['Webdesign', 'Front-end', 'Site'], slides: ['apps/brovier/cover']
    },
    {
      id: 'toca', added: '2026-11-10', photo: 'apps/toca/icon', photoLogo: true, page: 'app.html?a=toca',
      name: 'Toca do Respiro', role: 'App de respiração guiada', category: 'Apps e sistemas', featured: false,
      summary: 'App gratuito, feito para quem convive com ansiedade: marca, mascote e respiração guiada em que um coelhinho inspira e expira junto com você, com modo noite, chuvinha com som e ritmo ajustável.',
      tags: ['App mobile', 'UI design', 'Identidade visual'], slides: ['apps/toca/cover']
    },
    {
      id: 'precisa', added: '2026-11-05', photo: 'apps/precisa/icon', photoLogo: true, page: 'app.html?a=precisa',
      name: 'Precisa', role: 'Simulador de preço e margem', category: 'Apps e sistemas', featured: false,
      summary: 'Marca, sistema web e app para precificar serviços: custos, taxas e margem em cenários lado a lado, até virar orçamento.',
      tags: ['Sistema web', 'App mobile', 'Identidade visual'], slides: ['apps/precisa/cover']
    },
    {
      id: 'meucorre', added: '2026-11-05', photo: 'apps/meucorre/icon', photoLogo: true, page: 'app.html?a=meucorre',
      name: 'Meu Corre', role: 'App para motoristas e entregadores', category: 'Apps e sistemas', featured: false,
      summary: 'Marca e app para quem roda por aplicativo ver o lucro de verdade: ganhos por app, gastos do dia, meta diária e desempenho da semana.',
      tags: ['App mobile', 'Identidade visual', 'UI design'], slides: ['apps/meucorre/cover']
    },
    {
      id: 'cofrim', added: '2026-11-05', photo: 'apps/cofrim/icon', photoLogo: true, page: 'app.html?a=cofrim',
      name: 'Cofrim', role: 'App de finanças pessoais', category: 'Apps e sistemas', featured: false,
      summary: 'Naming, marca com mascote e app de finanças que mostra quanto ainda dá pra gastar até o próximo pagamento, com "Posso gastar?", fechamento do mês e score.',
      tags: ['App mobile', 'Identidade visual', 'UI design'], slides: ['apps/cofrim/cover']
    },
    {
      id: 'hubia', added: '2026-11-05', photo: 'apps/hubia/icon', photoLogo: true, page: 'app.html?a=hubia',
      name: 'HUB de IA', role: 'Escritório de agentes de IA · Blocko', category: 'Apps e sistemas', featured: false,
      summary: 'App desktop com um escritório 8 bits onde a equipe acompanha os seus agentes de IA: salas por setor, chat com aprovação, modelos locais e premium, limites de uso ao vivo e base de documentos.',
      tags: ['App desktop', 'UI design', 'IA'], slides: ['apps/hubia/cover']
    },
    {
      id: 'petid', added: '2026-10-26', photo: 'apps/petid/icon', photoLogo: true, page: 'app.html?a=petid',
      name: 'Pet ID', role: 'App para tutores · Blocko', category: 'Apps e sistemas', featured: false,
      summary: 'App e painel web para tutores de pets: carteira de vacinação, passeios com GPS, lembretes, saúde e documentos do pet prontos para imprimir.',
      tags: ['App mobile', 'Sistema web', 'UI design'], slides: ['apps/petid/cover']
    },
    {
      id: 'menugo', added: '2026-10-26', photo: 'apps/menugo/icon', photoLogo: true, page: 'app.html?a=menugo',
      name: 'MenuGo', role: 'Cardápio digital · Blocko', category: 'Apps e sistemas', featured: false,
      summary: 'Cardápio digital com pedido no WhatsApp, painel do restaurante e landing page de venda.',
      tags: ['App mobile', 'Sistema web', 'Identidade visual'], slides: ['apps/menugo/cover']
    },
    {
      id: 'kanban', added: '2026-10-26', photo: 'apps/kanban/icon', photoLogo: true, page: 'app.html?a=kanban',
      name: 'Kanban Blocko', role: 'Quadro de projetos · Blocko', category: 'Apps e sistemas', featured: false,
      summary: 'Quadro de projetos multiempresa com cartões, comentários, configurações e modo escuro.',
      tags: ['Sistema web', 'UI design'], slides: ['apps/kanban/cover']
    },
    {
      id: 'barberflow', added: '2026-10-26', photo: 'apps/barberflow/icon', photoLogo: true, page: 'app.html?a=barberflow',
      name: 'BarberFlow', role: 'Sistema para barbearias · Blocko', category: 'Apps e sistemas', featured: false,
      summary: 'Painel completo para barbearias e o app do cliente para agendar, juntar selos e assinar planos.',
      tags: ['Sistema web', 'App mobile', 'UI design'], slides: ['apps/barberflow/cover']
    },
    {
      id: 'stockly', added: '2026-10-28', photo: 'apps/stockly/icon', photoLogo: true, page: 'app.html?a=stockly',
      name: 'Stockly', role: 'Estoque e vendas · Blocko', category: 'Apps e sistemas', featured: true, homeOrder: 1,
      summary: 'Sistema de estoque e vendas com caixa, alerta de estoque mínimo, fornecedores e margem real, no computador e no celular.',
      tags: ['Sistema web', 'App mobile', 'Identidade visual'],
      // a capa abre o card em Projetos; na página inicial o carrossel segue com o lançamento
      slides: ['apps/stockly/cover', 'blocko/stockly-1', 'blocko/stockly-2', 'blocko/stockly-3', 'blocko/stockly-4', 'blocko/stockly-5', 'blocko/stockly-6', 'blocko/stockly-7.mp4', 'blocko/stockly-8', 'blocko/stockly-9']
    },
    {
      id: 'visio-fusion', added: '2026-10-26',
      photo: 'foto-visio',           // monograma no card; a capa aparece ao passar o mouse
      photoLogo: true,
      name: 'Visio Fusion',
      role: 'Agência · 10 marcas',
      category: 'Social media',
      featured: false,
      summary: 'Posts e stories criados para a agência Visio Fusion, dez marcas e nenhum nicho: o catálogo da Universo Embalagens, as ofertas da KN Piscinas, a luz natural da arquiteta Cida Ribeiro, a natação infantil da Limonta\'s, a importação da China da In&Out, a campanha de Natal e as aulas de iPhone da RS Digital, além da Rauzer construtora, da Loters car service, da Arco-Íris móveis e da Houlzie.',
      tags: ['Social media', 'Agência', 'Carrosséis'],
      slides: ['vf1', 'vf2', 'vf3', 'vf4', 'vf5', 'vf6', 'vf7', 'vf8', 'vf9', 'vf10', 'vf11']
    },
    {
      id: 'deluccky', added: '2026-10-26',
      photo: 'foto-deluccky',
      photoLogo: true,
      page: 'deluccky.html',         // card abre a página do case em vez dos slides
      name: 'DeLuccky',
      role: 'Streamer de CS2',
      category: 'Identidade visual',
      featured: false,
      summary: 'Identidade visual, edits e link na bio para um streamer de Counter-Strike 2. Um trevo de quatro folhas em estilo sticker, roxo noite e verde trevo, que veste as edits do YouTube, o overlay da live, as telas de pausa e a página com todos os canais e o setup.',
      tags: ['Identidade visual', 'Edição de vídeo', 'Link na bio'],
      slides: ['deluccky/cover'],
      // carrossel da página inicial (a capa sozinha abre o card em Projetos)
      home: ['deluccky/cover', 'deluccky/id-01', 'deluccky/id-03', 'deluccky/id-11', 'deluccky/id-13', 'deluccky/id-15', 'deluccky/bio-1', 'deluccky/bio-2']
    },
    {
      id: 'blocko', added: '2026-10-24',
      photo: 'foto-blocko', photoY: .06,
      photoLogo: true,
      page: 'blocko.html',           // card abre a página do case em vez dos slides
      name: 'Blocko',
      role: 'Software sob medida · Apps e SaaS',
      category: 'Identidade visual',
      featured: true,
      summary: 'Identidade visual, site e social media para uma empresa que cria apps e SaaS sob medida. Um B feito de dois blocos empilhados, azul elétrico sobre grafite, e a mesma ideia de peças que se encaixam no site de seis páginas e nos carrosséis de lançamento do Quadro, do Stockly, do BarberFlow, do Pet ID e do MenuGo.',
      tags: ['Identidade visual', 'Webdesign', 'Social media'],
      slides: ['blocko/post-main', 'blocko/post-s2', 'blocko/post-s3', 'blocko/post-s4', 'blocko/post-s5', 'blocko/post-s6', 'blocko/post-s7', 'blocko/post-s8']
    },
    {
      id: 'mariane-lima', added: '2026-10-26',
      photo: 'foto-mari',            // foto do card; a capa aparece ao passar o mouse
      photoLogo: true,                // monograma colorido no card, sem filtro preto e branco
      name: 'Dra. Mariane Lima',
      role: 'Medicina Integrativa',
      category: 'Social media',
      featured: false,
      summary: 'Feed para uma médica de Medicina Integrativa que fala de emagrecimento, saúde e mentalidade. Vinho e rosa sobre fotos reais, títulos serifados com itálicos sublinhados, elipses finas e caixas de destaque em capas que fazem parar o scroll e levam para a legenda.',
      tags: ['Social media', 'Saúde', 'Carrosséis'],
      slides: ['mm1', 'mm2', 'mm3', 'mm4', 'mm5']
    },
    {
      id: 'aline-foletto', added: '2026-10-26',
      photo: 'foto-aline',            // foto do card; a capa aparece ao passar o mouse
      photoLogo: true,                // monograma colorido no card, sem filtro preto e branco
      name: 'Aline Foletto',
      role: 'Emagrecimento',
      category: 'Social media',
      featured: false,
      summary: 'Feed para a Clínica Aline Foletto, com 15 anos de experiência em emagrecimento. Oliva, terra e areia, títulos serifados condensados com itálicos e elipses na palavra-chave, e muita luz natural em reflexões, ofertas e bastidores que acolhem antes de vender.',
      tags: ['Social media', 'Saúde', 'Carrosséis'],
      slides: ['af1', 'af2', 'af3', 'af4', 'af5']
    },
    {
      id: 'bico-pitanga', added: '2026-10-24',
      photo: 'foto-bico',            // foto do card; a capa aparece ao passar o mouse
      photoLogo: true,                // logo colorido no card, sem filtro preto e branco
      name: 'Bico Pitanga',
      role: 'Confeitaria',
      category: 'Social media',
      featured: false,
      summary: 'Feed para uma confeitaria artesanal com 32 anos de história. Rosa e vermelho da marca, títulos serifados com itálicos delicados e fotos reais da fundadora e dos bolos em carrosséis que contam a trajetória da casa e agradecem a cada cliente.',
      tags: ['Social media', 'Confeitaria', 'Carrosséis'],
      slides: ['bp1', 'bp2', 'bp3', 'bp5', 'bp6', 'bp4']
    },
    {
      id: 'gustavo-baptista', added: '2026-10-24',
      photo: 'foto-gustavo',            // foto do card; a capa aparece ao passar o mouse
      name: 'Dr. Gustavo Baptista',
      role: 'Médico Nutrólogo',
      category: 'Social media',
      featured: false,
      summary: 'Feed para um médico nutrólogo focado em emagrecimento, saúde e performance. Azul institucional com toques de branco, retratos sóbrios e carrosséis didáticos sobre massa muscular, treino e rotina, com a assinatura da marca em cada peça.',
      tags: ['Social media', 'Saúde', 'Carrosséis'],
      slides: ['gb1', 'gb2', 'gb3', 'gb4']
    },
    {
      id: 'thiago-guerra', added: '2026-10-24',
      photo: 'foto-thiago', photoY: .62,            // foto do card; a capa aparece ao passar o mouse
      name: 'Thiago Guerra',
      role: 'Advogado · Governança e Compliance',
      category: 'Social media',
      featured: false,
      summary: 'Feed para um advogado com mais de 20 anos de experiência em direito empresarial, governança e compliance. Fotografia corporativa em tons frios, destaques em verde-água e títulos diretos que falam com empresários e advogados sobre gestão, liderança e proteção do negócio.',
      tags: ['Social media', 'Direito empresarial', 'Carrosséis'],
      slides: ['tg1', 'tg2', 'tg3', 'tg4']
    },
    {
      id: 'natalia-pasin', added: '2026-10-23',
      photo: 'foto-natalia',            // foto do card; a capa aparece ao passar o mouse
      name: 'Dra. Natália Pasin',
      role: 'Médica Dermatologista',
      category: 'Social media',
      featured: true,
      summary: 'Feed editorial em preto e branco para uma médica que une tecnologia, ciência e beleza natural. Retratos de alto contraste, títulos manuscritos e serifados, e carrosséis que educam sem perder a elegância.',
      tags: ['Social media', 'Carrosséis', 'Direção de arte'],
      slides: ['44', '46', '47', '48']
    },
    {
      id: 'b-tailor', added: '2026-10-23',
      photo: 'foto-btailor',            // foto do card; a capa aparece ao passar o mouse
      name: 'B&Tailor',
      role: 'Alfaiataria',
      category: 'Social media',
      featured: false,
      summary: 'Vitrine digital para uma alfaiataria sob medida. Fotografia escura em tons de grafite, tecidos em close e textos serifados que traduzem o cuidado de cada detalhe, do primeiro botão à prova final.',
      tags: ['Social media', 'Feed', 'Moda masculina'],
      slides: ['39', '40', '41', '42']
    }
  ]
};
