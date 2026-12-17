// Dados do Radar Tech.
// Para atualizar a curadoria da semana, edite a lista "posts".
// Para adicionar lições ao banco do "Você sabia?", edite a lista "lessons".
// A lição do dia gira pela data, começando pela primeira lição da lista
// na data indicada em "lessonAnchorDate".
window.RADAR_TECH_DATA = {
  weekLabel: "Semana de 14 a 20 de dezembro de 2026",
  lessonAnchorDate: "2026-12-17",
  xNote: "Nesta semana não foi possível ler posts públicos do X: o site bloqueou o acesso sem login e a busca pública não retornou posts legíveis. Nenhum post do X foi inventado para preencher a lista.",
  posts: [
    {
      platform: "linkedin",
      title: "Agent Engineering: A New Discipline",
      author: "LangChain",
      topic: "IA e agentes",
      summary: "Define engenharia de agentes como o processo iterativo de refinar sistemas de LLM não determinísticos até experiências confiáveis em produção, em ciclos de construir, testar, lançar, observar e refinar. Também relaciona a disciplina a pensamento de produto e à escrita de prompts que orientam o comportamento do agente.",
      url: "https://www.linkedin.com/pulse/agent-engineering-new-discipline-langchain-27pzc"
    },
    {
      platform: "youtube",
      title: "Agentic Software Factories: The Next Frontier of AI-Native Software Engineering",
      author: null,
      topic: "IA e agentes",
      summary: "Explora fábricas de software onde agentes de IA colaboram para planejar, construir, testar, verificar e entregar software. Aborda planos de controle, orquestração multiagente, sandboxes isoladas, memória persistente, avaliações, observabilidade, segurança e governança.",
      url: "https://www.youtube.com/watch?v=P1yknQEbxtA"
    },
    {
      platform: "linkedin",
      title: "James Gosling, Father of Java, Retires: The Career Paths of Programming Language Creators",
      author: "JVM Weekly",
      topic: "Linguagens de programação",
      summary: "O trecho destaca Rich Hickey, criador do Clojure, linguagem funcional baseada em Lisp que roda na JVM. Também menciona a Cognitect, o banco de dados Datomic e a aquisição da empresa pela Nubank.",
      url: "https://www.linkedin.com/pulse/james-gosling-father-java-retires-career-paths-jvm-vol-skowro%C5%84ski-avkaf"
    },
    {
      platform: "youtube",
      title: "Where Did This div Come From? (Clojure/Conj 2026)",
      author: "Patrick de Kruif",
      topic: "Clojure",
      summary: "A palestra constrói um inspetor de código-fonte que conecta aplicação, navegador e editor em um único ciclo. Ao passar o cursor sobre um elemento, o editor salta para o Hiccup que o gerou, em uma demonstração ao vivo para aplicações renderizadas no servidor.",
      url: "https://www.youtube.com/watch?v=wavUhyHLBq8"
    },
    {
      platform: "linkedin",
      title: "How to Launch a Credit Card Product as a Fintech",
      author: null,
      topic: "Fintech",
      summary: "Guia prático para construir, lançar e escalar um programa moderno de cartão de crédito em uma fintech. Descreve o ecossistema envolvido, incluindo processadores emissores, ledgers, redes de pagamento, conformidade, fraude e atendimento ao cliente.",
      url: "https://www.linkedin.com/pulse/how-launch-credit-card-product-fintech-episode-six-unrfe"
    },
    {
      platform: "linkedin",
      title: "Building Distributed Systems Beyond Microservices",
      author: null,
      topic: "Sistemas distribuídos",
      summary: "Explica que empresas que dizem construir microsserviços estão, na prática, construindo sistemas distribuídos. Define esse tipo de sistema e discute limitações de um único servidor, como CPU, memória, armazenamento e ponto único de falha.",
      url: "https://www.linkedin.com/posts/tech-savvy-mani_distributedsystems-systemdesign-softwarearchitecture-activity-7470074861231550464-RhZw"
    },
    {
      platform: "youtube",
      title: "Distributed Systems Explained: Microservices, Kafka & Circuit Breaker",
      author: null,
      topic: "Sistemas distribuídos",
      summary: "Sessão prática sobre sistemas distribuídos e arquitetura backend, dos limites dos monolitos em escala a microsserviços e comunicação síncrona e assíncrona. Também aborda RabbitMQ, Kafka, circuit breakers, filas de mensagens mortas e o desenho de um sistema de entrega de comida.",
      url: "https://www.youtube.com/watch?v=xOv7ziTmjww"
    },
    {
      platform: "linkedin",
      title: "The linear software engineering career path is dead.",
      author: "Chikeziem Nwadinobi",
      topic: "Carreira",
      summary: "Argumenta que a trajetória linear e previsível da engenharia de software ficou ultrapassada na era da IA e do trabalho fracionado. Aponta maior demanda por engenheiros de produto e arquitetos de sistemas capazes de lidar com ambiguidade.",
      url: "https://www.linkedin.com/posts/chikeziem-nwadinobi-43b871151_softwareengineering-careergrowth-techleadership-activity-7422998340759420928-0OoK"
    },
    {
      platform: "youtube",
      title: "Software Engineer Roadmap 2026: Skills You MUST Learn to Get Hired!",
      author: null,
      topic: "Carreira",
      summary: "Roadmap visual de habilidades para engenharia de software, incluindo linguagens de programação, estruturas de dados e algoritmos, fundamentos de computação e bancos de dados. Também cobre design de software, Git e GitHub, Docker, CI/CD, AWS e Linux, com uma ordem recomendada de aprendizado.",
      url: "https://www.youtube.com/shorts/DYKfeebFhHw"
    },
    {
      platform: "linkedin",
      title: "Introducing Agentic Engineering: AI-Driven Software Development",
      author: null,
      topic: "IA e agentes",
      summary: "Apresenta a engenharia agêntica como uma abordagem em que agentes de IA assumem grande parte da implementação. Nesse fluxo, humanos definem a intenção e se concentram em orquestração, arquitetura, verificação e governança.",
      url: "https://www.linkedin.com/posts/wongbp_ai-agenticengineering-softwarearchitecture-activity-7457774179090595840-32r1"
    },
    {
      platform: "youtube",
      title: "AI Agents Explained in 5 Minutes: Loops, Patterns & Production Architecture",
      author: null,
      topic: "IA e agentes",
      summary: "Guia sobre arquitetura, padrões de design, engenharia de loops e proteções de segurança de agentes de IA. Aborda o ciclo pensar, agir e observar, componentes como LLM, ferramentas e memória, padrões agênticos e falhas comuns em produção.",
      url: "https://www.youtube.com/watch?v=thhuOi8oCxk"
    },
    {
      platform: "linkedin",
      title: "We're proud to welcome Nubank as a sponsor of Func Prog Conf 2026!",
      author: "Functional Software Stockholm AB",
      topic: "Clojure e Datomic",
      summary: "Anuncia o Nubank como patrocinador da Func Prog Conf 2026 e destaca que seus sistemas centrais são construídos com Clojure e Datomic. Também menciona a aquisição da Cognitect e o apoio do banco à linguagem, à comunidade e ao Datomic.",
      url: "https://www.linkedin.com/posts/functional-software-ab_were-proud-to-welcome-nubank-as-a-sponsor-activity-7513131111502503936-sLI_"
    },
    {
      platform: "google",
      title: "How autonomous agents are reshaping software engineering",
      author: "Blog do Google",
      topic: "IA e agentes",
      summary: "Varun Mohan, líder do Google Antigravity, conta como usa a ferramenta e como sua equipe coordena vários modelos de fronteira em uma mesma tarefa. A conversa também trata de recursos agênticos recentes e dos rumos do desenvolvimento de software.",
      url: "https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/"
    },
    {
      platform: "google",
      title: "Sky’s the limit: How businesses across every industry are taking advantage of Google Cloud",
      author: "Blog do Google",
      topic: "Computação em nuvem",
      summary: "Mostra empresas de vários setores usando o Google Cloud, com foco em serviços financeiros que buscam modernizar sistemas e modelos de negócio. Cita instituições financeiras que já usam a tecnologia de nuvem da empresa.",
      url: "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/skys-the-limit-how-businesses-across-every-industry-are-taking-advantage-of-google-cloud/"
    },
    {
      platform: "google",
      title: "Under the Hood: Universal Commerce Protocol (UCP)",
      author: "Amit Handa",
      topic: "Comércio agêntico",
      summary: "Apresenta o Universal Commerce Protocol, padrão de código aberto para comércio agêntico entre superfícies de consumo, empresas e provedores de pagamento. O protocolo busca interoperar com a infraestrutura de varejo existente e com o Agent Payments Protocol para pagamentos seguros.",
      url: "https://developers.googleblog.com/under-the-hood-universal-commerce-protocol-ucp"
    },
    {
      platform: "google",
      title: "Cloud Covered: What was new with Google Cloud in February",
      author: "Blog do Google",
      topic: "Computação em nuvem",
      summary: "Resume novidades do Google Cloud e explica o conceito de nuvem híbrida, com servidores parte no provedor e parte no data center da empresa. Menciona uma plataforma para construir e executar aplicações nos dois ambientes com experiência consistente.",
      url: "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/cloud-covered-what-was-new-with-google-cloud-in-february/"
    },
    {
      platform: "google",
      title: "Add backend logic to real-time data with Firebase and Google App Engine",
      author: "Google Developers Blog",
      topic: "Backend",
      summary: "Mostra como conectar uma aplicação do Google App Engine ao Firebase para executar lógica de backend sobre dados em tempo real. O tutorial usa um aplicativo Android de lista de tarefas como exemplo.",
      url: "https://developers.googleblog.com/en/add-backend-logic-to-real-time-data-with-firebase-and-google-app-engine/"
    },
    {
      platform: "google",
      title: "How 3 engineers found careers and community at Google",
      author: "Blog do Google",
      topic: "Carreira",
      summary: "Conta como três engenheiras do Google construíram suas carreiras e encontraram comunidade, em conversas ligadas à Grace Hopper Celebration. O trecho apresenta suas trajetórias até a engenharia e a importância da comunidade.",
      url: "https://blog.google/company-news/inside-google/googlers/how-3-engineers-found-careers-and-community-at-google/"
    }
  ],
  lessons: [
    {
      id: "teorema-cap",
      level: "avancado",
      category: "Sistemas distribuídos",
      title: "O último item e a escolha impossível",
      hook: "Você sabia que, numa falha de rede, um sistema distribuído precisa escolher entre responder com risco de divergência ou recusar para manter uma única verdade?",
      explanation: [
        "Imagine dois caixas de supermercado, cada um com uma cópia do estoque, e só resta um pacote de café. A rede entre eles cai: isso é uma partição, quando partes do sistema ficam vivas, mas não conseguem se comunicar. Se os dois caixas vendem o pacote, o estoque fica negativo. Se um deles espera o outro confirmar, o cliente fica parado na fila.",
        "O teorema CAP formaliza esse dilema. C é consistência forte, ou linearizabilidade: depois que uma escrita é confirmada, qualquer leitura enxerga esse valor ou um mais novo, como se existisse uma cópia única. A é disponibilidade: um nó que está funcionando, isto é, um servidor participante, responde às requisições sem erro. P é tolerância a partição: o sistema segue operando mesmo com mensagens perdidas ou muito atrasadas entre os nós.",
        "O ponto que muita gente perde: numa rede real, P não é opcional, porque falhas de comunicação acontecem. Sem partição, dá para buscar consistência e disponibilidade juntas, pagando com latência de coordenação. Durante a partição, porém, é preciso escolher: sistemas CP recusam ou bloqueiam parte das operações para não divergir, enquanto sistemas AP aceitam escritas dos dois lados e reconciliam depois, correndo o risco de conflito.",
        "Por isso a decisão costuma ser por operação, não pelo sistema inteiro. Saldo, assento numerado e estoque escasso pedem CP, porque vender duas vezes é caro de desfazer. Carrinho, curtidas e catálogo toleram AP com consistência eventual, quando as cópias convergem após a rede voltar, talvez com quórum, a exigência de confirmação de uma maioria, ou com regras de mesclagem. A pergunta de projeto é: custa mais recusar agora ou corrigir uma divergência depois?"
      ],
      example: "Numa sexta à noite, a bilheteria da rodoviária e o aplicativo de passagens perdem a sincronização bem quando resta uma poltrona para Campinas. Um passageiro compra no balcão e, no mesmo minuto, outra pessoa tenta comprar pelo celular. Se o aplicativo aceita a venda sem confirmar com a bilheteria, os dois chegam ao ônibus com o mesmo assento: foi a escolha AP, disponível, mas divergente. Se ele responde tente novamente em instantes, perde uma venda possível, mas protege a unicidade da poltrona: foi a escolha CP. Nenhuma resposta é gratuita, só muda quem paga o custo da falha.",
      observe: "Coloque o celular em modo avião por um minuto e tente três ações num aplicativo que você já usa: curtir algo, montar um carrinho e consultar um saldo ou uma reserva. Anote quais aceitam e prometem sincronizar depois e quais bloqueiam na hora. Você estará vendo, na ponta, a mesma tensão entre responder agora e garantir um único estado correto.",
      quiz: {
        question: "Dois centros de dados perdem a comunicação entre si. Para não vender o último ingresso duas vezes, um deles passa a recusar compras até a rede voltar. Qual é a troca feita?",
        options: [
          "Ele abre mão de disponibilidade naquele lado para preservar a consistência durante a partição.",
          "Ele abre mão de tolerância a partição, porque recusar compras faz a rede voltar a funcionar.",
          "Ele abre mão de consistência, porque recusar compras permite que cada lado tenha seu próprio estoque."
        ],
        answerIndex: 0,
        explanation: "Ao recusar, o lado isolado deixa de responder com sucesso, mas evita escritas divergentes sobre o mesmo ingresso. A partição continua existindo; a escolha é entre disponibilidade e consistência enquanto ela dura."
      },
      sourceTitle: "CAP Theorem & Tradeoffs, Dead Coder",
      sourceUrl: "https://www.thedeadcoder.com/cap-theorem/"
    },
    {
      id: "dns-agenda",
      level: "basico",
      category: "Internet",
      title: "A agenda telefônica da internet",
      hook: "Você sabia que o navegador não entende nomes como exemplo.com e precisa traduzir cada um para um número antes de abrir a página?",
      explanation: [
        "Computadores se encontram na rede por endereços IP, números como 142.250.79.78. Como ninguém decoraria isso para cada site, existe o DNS, um sistema que traduz nomes legíveis para esses números.",
        "Quando você digita um endereço, o aparelho pergunta a um servidor DNS qual é o número daquele nome. A resposta fica guardada por um tempo em cache, então visitas seguintes pulam a pergunta e abrem mais rápido.",
        "Se o DNS falha, o site pode estar perfeitamente no ar e mesmo assim parecer fora do ar para você. É como a loja estar aberta, mas a agenda com o endereço dela ter sumido."
      ],
      example: "Você quer ligar para uma pizzaria. Você sabe o nome, mas o telefone precisa do número. A agenda resolve o nome em número e só então a ligação acontece. O DNS faz esse papel para cada site, aplicativo e serviço que o seu celular acessa, dezenas de vezes por dia, sem você perceber.",
      observe: "Da próxima vez que um site não abrir, repare na mensagem do navegador. Se ela falar em não foi possível encontrar o endereço ou erro de DNS, o problema provavelmente é a tradução do nome, e não o site em si. Trocar de rede, do Wi-Fi para os dados móveis, costuma mudar o servidor DNS e resolver na hora.",
      quiz: {
        question: "Um site está no ar para todo mundo, mas no seu celular aparece erro de DNS. O que isso significa?",
        options: [
          "O servidor do site caiu e precisa ser reiniciado.",
          "Seu aparelho não conseguiu traduzir o nome do site para o endereço numérico dele.",
          "Sua senha do Wi-Fi expirou."
        ],
        answerIndex: 1,
        explanation: "Erro de DNS é falha na tradução do nome para o número. O site pode estar saudável; quem não encontrou o caminho foi o seu aparelho."
      },
      sourceTitle: "O que é DNS, Cloudflare",
      sourceUrl: "https://www.cloudflare.com/pt-br/learning/dns/what-is-dns/"
    },
    {
      id: "cache-geladeira",
      level: "basico",
      category: "Desempenho",
      title: "Por que o aplicativo lembra de você",
      hook: "Você sabia que boa parte da velocidade que você sente nos aplicativos vem de cópias guardadas pertinho de você?",
      explanation: [
        "Cache é uma cópia temporária de algo que seria caro buscar de novo. Em vez de ir até o servidor buscar a mesma foto, o mesmo logo ou a mesma lista, o aplicativo guarda uma cópia local e reutiliza.",
        "O ganho é tempo e dados móveis. O risco é a cópia envelhecer: se o original muda e a cópia não percebe, você vê informação velha. Por isso todo cache tem prazo de validade ou uma forma de conferir se ainda está fresco.",
        "Grande parte da engenharia de desempenho é decidir o que guardar, por quanto tempo e quando jogar fora."
      ],
      example: "Pense na geladeira de casa. Você não vai ao mercado a cada copo de leite; guarda uma cópia do estoque em casa. Funciona muito bem até o leite vencer. Cache é igual: rápido e prático, desde que alguém confira a validade.",
      observe: "Abra um aplicativo de notícias sem internet. Muita coisa ainda aparece: são as cópias guardadas. Depois reconecte e puxe para atualizar, repare no que muda. Essa diferença é o cache encontrando o mundo real de novo.",
      quiz: {
        question: "Você trocou a foto do perfil, mas um amigo continua vendo a foto antiga no aplicativo dele. Qual é a explicação mais provável?",
        options: [
          "O aplicativo dele guardou uma cópia antiga da foto em cache e ainda não atualizou.",
          "A foto nova foi apagada do servidor.",
          "O celular dele está sem espaço para fotos novas."
        ],
        answerIndex: 0,
        explanation: "Cópias em cache podem ficar velhas por um tempo. Quando o prazo vence ou o aplicativo confere de novo, a foto nova aparece."
      },
      sourceTitle: "Cache HTTP, MDN Web Docs",
      sourceUrl: "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Caching"
    },
    {
      id: "https-cadeado",
      level: "basico",
      category: "Segurança",
      title: "O cadeado não diz que o site é bom",
      hook: "Você sabia que o cadeado do navegador garante sigilo na conversa, mas não garante que o site do outro lado seja honesto?",
      explanation: [
        "O HTTPS cifra a comunicação entre o seu navegador e o site. Quem estiver no caminho, como uma rede Wi-Fi pública, vê apenas dados embaralhados e não consegue ler senhas ou alterar a página sem ser percebido.",
        "O certificado digital também confirma que você está falando com o dono daquele domínio. Repare no detalhe: ele confirma o domínio, não a intenção. Um site de golpe pode ter cadeado perfeitamente válido para o domínio dele.",
        "Por isso o cadeado é condição necessária para digitar senha e cartão, mas nunca é prova de que a loja é confiável. Confira sempre o endereço, letra por letra."
      ],
      example: "Enviar uma carta em envelope lacrado protege o conteúdo de quem transporta. Mas o envelope não diz se o destinatário é uma empresa séria ou um golpista com endereço parecido. HTTPS é o envelope lacrado; conferir o nome da rua continua sendo com você.",
      observe: "Na próxima compra online, olhe o endereço antes do cadeado. Domínios de golpe costumam trocar uma letra ou adicionar palavras como oficial, promo ou seguro. O cadeado estará lá, sorrindo, mesmo assim.",
      quiz: {
        question: "Um site com cadeado pede seu cartão. O que o cadeado realmente garante?",
        options: [
          "Que a loja é confiável e entrega o produto.",
          "Que a conversa entre você e aquele domínio está cifrada e não pode ser lida no caminho.",
          "Que o preço está garantido por lei."
        ],
        answerIndex: 1,
        explanation: "HTTPS protege o transporte e confirma o domínio. A honestidade de quem está do outro lado é outra história."
      },
      sourceTitle: "HTTPS, MDN Web Docs",
      sourceUrl: "https://developer.mozilla.org/pt-BR/docs/Glossary/HTTPS"
    },
    {
      id: "dois-fatores",
      level: "basico",
      category: "Segurança",
      title: "A segunda fechadura da sua conta",
      hook: "Você sabia que a maioria das invasões de conta usa senha vazada de outro site, e não força bruta?",
      explanation: [
        "Quando um site vaza senhas, criminosos testam as mesmas combinações de e-mail e senha em dezenas de outros serviços. Isso se chama credential stuffing e funciona porque muita gente repete a mesma senha.",
        "A verificação em duas etapas adiciona uma segunda prova: além de algo que você sabe, a senha, ela pede algo que você tem, como o celular com um aplicativo autenticador ou uma chave física.",
        "Com a segunda etapa ativa, mesmo quem descobre sua senha fica parado na porta. É a proteção com melhor custo e benefício para e-mail, banco e redes sociais."
      ],
      example: "Senha sozinha é como a chave da portaria do prédio: se alguém copia, entra. A segunda etapa é o porteiro pedindo um documento que só você carrega. A chave copiada, sozinha, não abre mais nada.",
      observe: "Confira hoje se o seu e-mail principal tem verificação em duas etapas ativa. O e-mail é a chave-mestra: quem entra nele redefine a senha de quase tudo o resto.",
      quiz: {
        question: "Sua senha vazou de um site antigo, mas sua conta de e-mail tem verificação em duas etapas. O que acontece quando o criminoso tenta entrar?",
        options: [
          "Ele entra normalmente, porque a senha está correta.",
          "Ele trava na segunda etapa, porque não tem o seu celular nem o código gerado nele.",
          "A conta é apagada automaticamente."
        ],
        answerIndex: 1,
        explanation: "A senha vazada resolve só a primeira fechadura. Sem o segundo fator, o acesso não se completa."
      },
      sourceTitle: "Verificação em duas etapas, Google",
      sourceUrl: "https://www.google.com/intl/pt-BR/landing/2step/"
    },
    {
      id: "filas-padaria",
      level: "intermediario",
      category: "Backend",
      title: "Filas: a senha da padaria dos sistemas",
      hook: "Você sabia que sistemas grandes raramente fazem tudo na hora, e que isso é uma decisão de projeto, não preguiça?",
      explanation: [
        "Numa fila de mensagens, quem pede um trabalho apenas deixa o pedido registrado e segue a vida. Outro processo, o consumidor, pega os pedidos um a um e executa no ritmo que consegue.",
        "Isso desacopla as pontas: se o serviço de e-mails cai por dez minutos, os pedidos de confirmação esperam na fila em vez de se perderem. E se a demanda dobra, basta colocar mais consumidores trabalhando em paralelo.",
        "O preço é a espera e a complexidade: o resultado não é imediato, pedidos podem ser entregues mais de uma vez e alguém precisa vigiar a fila para ela não crescer sem fim."
      ],
      example: "Na padaria em horário de pico, você pega uma senha e aguarda ser chamado. O balcão não para porque um pedido é demorado, e ninguém perde o lugar. Filas em software fazem o mesmo com tarefas como enviar e-mail, gerar boleto e processar foto.",
      observe: "Quando um aplicativo diz estamos processando e avisaremos quando ficar pronto, quase certamente há uma fila atrás. Repare em quais ações respondem na hora e quais viram promessa: as segundas foram para a fila.",
      quiz: {
        question: "O serviço que envia e-mails caiu por 15 minutos, mas nenhum e-mail de confirmação se perdeu. O que provavelmente protegeu o sistema?",
        options: [
          "Os pedidos ficaram guardados numa fila e foram processados quando o serviço voltou.",
          "Os usuários reenviaram os pedidos manualmente.",
          "O banco de dados enviou os e-mails sozinho."
        ],
        answerIndex: 0,
        explanation: "A fila absorve a falha: guarda os pedidos com segurança e entrega quando o consumidor volta a trabalhar."
      },
      sourceTitle: "Filas de mensagens, AWS",
      sourceUrl: "https://aws.amazon.com/pt/message-queue/"
    },
    {
      id: "indices-banco",
      level: "intermediario",
      category: "Banco de dados",
      title: "O índice remissivo do banco de dados",
      hook: "Você sabia que uma consulta pode ficar mil vezes mais rápida sem mudar uma única linha dos dados, só adicionando um índice?",
      explanation: [
        "Sem índice, para achar um cliente pelo e-mail o banco lê a tabela inteira, linha por linha. Com milhões de registros, isso vira uma eternidade. Esse passeio completo se chama varredura total.",
        "Um índice é uma estrutura auxiliar ordenada, parecida com o índice remissivo de um livro: em vez de folhear tudo, você consulta o índice, descobre a página exata e vai direto ao ponto.",
        "Nada é de graça: cada índice ocupa espaço e precisa ser atualizado a cada inserção e alteração. Tabelas com escrita intensa e índices demais ficam lentas para gravar. Projetar índices é equilibrar leitura rápida com escrita barata."
      ],
      example: "Procurar um verbete num dicionário sem ordem alfabética seria ler página por página. A ordem das palavras funciona como um índice natural. No banco de dados, criamos essa ordem sob medida para as perguntas mais frequentes, como buscar por e-mail, CPF ou data.",
      observe: "Pense nas buscas que você faz num aplicativo: por nome, por data, por status. Cada uma dessas perguntas provavelmente tem um índice esperando por ela. Quando uma tela de busca fica lenta de repente, um índice faltando é um suspeito clássico.",
      quiz: {
        question: "Uma tabela de pedidos tem 50 milhões de linhas e buscar por número do pedido demora 20 segundos. Qual é a primeira suspeita?",
        options: [
          "Falta um índice na coluna do número do pedido, e o banco está varrendo a tabela inteira.",
          "A internet do usuário está lenta.",
          "A tabela tem linhas demais e precisa ser apagada."
        ],
        answerIndex: 0,
        explanation: "Busca por um valor exato em tabela gigante sem índice vira varredura total. Um índice transforma isso em consulta direta."
      },
      sourceTitle: "Índices, PostgreSQL",
      sourceUrl: "https://www.postgresql.org/docs/current/indexes.html"
    },
    {
      id: "idempotencia",
      level: "intermediario",
      category: "APIs",
      title: "Apertar o botão duas vezes sem pagar duas vezes",
      hook: "Você sabia que existe uma palavra para o truque que impede a cobrança duplicada quando você clica de novo no botão de pagar?",
      explanation: [
        "Idempotência é a propriedade de uma operação que pode ser repetida sem mudar o resultado final. Apertar o botão do elevador dez vezes chama o elevador uma vez só: o efeito é o mesmo da primeira chamada.",
        "Em pagamentos, o cliente envia junto uma chave de idempotência, um identificador único daquela tentativa. Se a rede falhar e o pedido for reenviado com a mesma chave, o servidor reconhece a repetição e devolve a resposta original, sem cobrar de novo.",
        "Sem isso, qualquer falha de rede no meio de uma compra viraria uma loteria: o pedido chegou ou não chegou? Repetir seria arriscado e não repetir também."
      ],
      example: "Imagine enviar uma carta registrada com código de rastreio. Se você não sabe se ela chegou e manda outra com o mesmo código, os correios percebem que é a mesma carta. A chave de idempotência é esse código, aplicado a pagamentos, reservas e pedidos.",
      observe: "Da próxima vez que um aplicativo travar na tela de pagamento e você pensar em tentar de novo, saiba que por trás há esse cuidado. Sistemas bem feitos esperam o clique repetido e se protegem dele.",
      quiz: {
        question: "A rede caiu bem na hora de confirmar um pagamento e o aplicativo reenviou o pedido com a mesma chave de idempotência. O que o servidor faz?",
        options: [
          "Cobra de novo, porque recebeu dois pedidos.",
          "Reconhece a chave repetida e devolve o resultado do primeiro pedido, sem cobrar outra vez.",
          "Cancela a compra automaticamente."
        ],
        answerIndex: 1,
        explanation: "A chave identifica a tentativa. Pedido repetido com a mesma chave recebe a mesma resposta, com um único efeito."
      },
      sourceTitle: "Idempotência, MDN Web Docs",
      sourceUrl: "https://developer.mozilla.org/pt-BR/docs/Glossary/Idempotent"
    },
    {
      id: "cdn-filiais",
      level: "intermediario",
      category: "Infraestrutura",
      title: "Filiais do site espalhadas pelo mundo",
      hook: "Você sabia que a foto que você acabou de ver num site estrangeiro provavelmente veio de um servidor na sua própria cidade?",
      explanation: [
        "Uma CDN, rede de distribuição de conteúdo, mantém cópias dos arquivos de um site em servidores espalhados pelo planeta. Quando você acessa, a cópia mais perto de você responde.",
        "Distância física vira tempo: um pedido que cruza o oceano leva dezenas de milissegundos a mais, e uma página faz centenas de pedidos. Servir de perto corta essa espera e ainda alivia o servidor principal.",
        "CDNs também absorvem picos e ataques, porque a carga se espalha por muitas máquinas em vez de bater numa só."
      ],
      example: "Uma rede de lojas não manda cada cliente até a fábrica central; mantém estoque nas filiais da cidade. A CDN é a filial do conteúdo digital: fotos, vídeos e arquivos guardados perto de quem vai consumir.",
      observe: "Vídeos em alta qualidade que começam instantaneamente quase sempre vêm de uma CDN próxima. Se um dia o mesmo vídeo travar muito, pode ser a cópia local fria, sendo buscada de longe pela primeira vez.",
      quiz: {
        question: "Um site brasileiro fica lento para visitantes no Japão. Como uma CDN ajuda?",
        options: [
          "Ela traduz o site para japonês automaticamente.",
          "Ela guarda cópias dos arquivos em servidores perto do Japão, encurtando o caminho de cada pedido.",
          "Ela aumenta a velocidade da internet dos visitantes."
        ],
        answerIndex: 1,
        explanation: "Proximidade física reduz o tempo de ida e volta. A CDN aproxima o conteúdo de quem acessa."
      },
      sourceTitle: "O que é uma CDN, Cloudflare",
      sourceUrl: "https://www.cloudflare.com/pt-br/learning/cdn/what-is-a-cdn/"
    },
    {
      id: "consistencia-eventual",
      level: "avancado",
      category: "Sistemas distribuídos",
      title: "Todo mundo concorda, só que daqui a pouco",
      hook: "Você sabia que, em sistemas gigantes, duas pessoas podem ver valores diferentes do mesmo dado e os dois estarem certos dentro das regras?",
      explanation: [
        "Quando os dados vivem em várias cópias espalhadas pelo mundo, uma escrita leva um tempo para chegar a todas. Na consistência eventual, o sistema promete que, se ninguém escrever mais nada, todas as cópias convergem para o mesmo valor. Só não promete quando.",
        "Isso permite responder rápido e continuar no ar mesmo com falhas, porque nenhuma cópia precisa esperar as outras. O custo aparece na experiência: você posta uma foto, atualiza a página e ela some por alguns segundos, porque caiu numa cópia que ainda não recebeu a novidade.",
        "A técnica clássica para esconder esse efeito é ler da mesma cópia onde você escreveu, ou garantir que você sempre enxergue as próprias escritas. O restante do mundo pode demorar um pouquinho mais."
      ],
      example: "Pense num grupo de amigos combinando um jantar por mensagens que chegam fora de ordem. Por alguns minutos, cada um tem uma versão do plano. Se ninguém mandar mais nada, todos acabam com a mesma versão final. Consistência eventual é essa convergência sem horário marcado.",
      observe: "Curtidas e contadores são os exemplos perfeitos: o número que você vê pode diferir do que um amigo vê no mesmo instante, e ninguém se importa. Já saldo bancário não tolera essa folga, e por isso usa regras bem mais rígidas.",
      quiz: {
        question: "Você publicou um comentário e ele não aparece para um amigo em outro país por 30 segundos. O que isso ilustra?",
        options: [
          "Um bug grave de perda de dados.",
          "Consistência eventual: a cópia que atende seu amigo ainda não recebeu a escrita, mas vai convergir.",
          "O comentário foi censurado automaticamente."
        ],
        answerIndex: 1,
        explanation: "A escrita existe e está a caminho das outras cópias. A promessa é convergir, não convergir instantaneamente."
      },
      sourceTitle: "Consistência eventual, AWS",
      sourceUrl: "https://aws.amazon.com/pt/what-is/eventual-consistency/"
    },
    {
      id: "backpressure",
      level: "avancado",
      category: "Arquitetura",
      title: "Quando o sistema precisa dizer calma",
      hook: "Você sabia que um sistema saudável precisa de um jeito de frear quem produz mais rápido do que ele consegue consumir?",
      explanation: [
        "Backpressure é o mecanismo pelo qual a parte lenta de um sistema sinaliza para a parte rápida diminuir o ritmo. Sem esse freio, os pedidos se acumulam em filas de memória até o processo morrer por falta de espaço.",
        "As respostas possíveis são esperar, guardar em fila com limite, descartar o menos importante ou recusar com um erro educado pedindo para tentar depois. Cada escolha troca uma dor por outra, e o projeto precisa decidir qual dor prefere.",
        "O erro clássico é fila infinita disfarçada de solução: ela só adia o colapso e ainda entrega respostas velhas, de pedidos que já nem importam mais."
      ],
      example: "Numa linha de montagem, se a etapa de pintura é mais lenta que a de montagem, peças se empilham no meio. A solução não é um galpão infinito, é a montagem desacelerar no ritmo da pintura. Backpressure é esse sinal de desacelera percorrendo o sistema.",
      observe: "Mensagens como muitas requisições, tente novamente em alguns segundos são backpressure visível. O sistema está protegendo a si mesmo para continuar respondendo a todo mundo, em vez de cair para todo mundo.",
      quiz: {
        question: "Um serviço recebe 10 mil pedidos por segundo, mas só processa 2 mil. Qual é a resposta mais saudável?",
        options: [
          "Guardar tudo em memória até processar, sem limite.",
          "Aplicar backpressure: limitar a fila, recusar o excesso com erro claro e sinalizar para os clientes diminuírem o ritmo.",
          "Reiniciar o serviço a cada minuto."
        ],
        answerIndex: 1,
        explanation: "Frear de forma controlada mantém o sistema vivo e previsível. Acumular sem limite só troca lentidão por colapso."
      },
      sourceTitle: "Backpressure, Reactive Streams",
      sourceUrl: "https://www.reactive-streams.org/"
    },
    {
      id: "sharding",
      level: "avancado",
      category: "Banco de dados",
      title: "Dividir o banco para ele caber no mundo",
      hook: "Você sabia que, quando um banco de dados não cabe mais numa máquina só, a saída é fatiar os dados entre várias?",
      explanation: [
        "Sharding é dividir os dados em fatias, chamadas shards, cada uma guardada numa máquina diferente. Uma chave de partição decide para onde cada registro vai, por exemplo o identificador do usuário.",
        "Com isso, escrita e leitura se espalham: mil usuários num shard, outros mil em outro. O sistema cresce adicionando máquinas, em vez de comprar uma máquina cada vez maior e mais cara.",
        "O preço aparece nas perguntas que cruzam fatias. Contar todos os pedidos do país vira consultar cada shard e somar. E escolher mal a chave cria um shard quente, sobrecarregado enquanto os outros descansam."
      ],
      example: "Uma biblioteca gigante não guarda tudo numa sala só: separa por assunto em vários andares, com um catálogo indicando onde cada livro mora. Sharding é essa divisão, com a chave de partição fazendo o papel do catálogo.",
      observe: "Serviços globais com bilhões de contas só existem por causa de fatiamento. Quando um aplicativo mostra seus dados rápido, mas um relatório geral demora, você está vendo a diferença entre consultar uma fatia e consultar todas.",
      quiz: {
        question: "Todos os usuários novos caem no mesmo shard e ele fica sobrecarregado. Qual é o problema?",
        options: [
          "A chave de partição está distribuindo mal os dados, criando um shard quente.",
          "Faltam índices na tabela de usuários.",
          "O banco precisa de mais memória RAM em todas as máquinas."
        ],
        answerIndex: 0,
        explanation: "Sharding só escala se a chave espalhar a carga de forma equilibrada. Distribuição torta concentra o trabalho numa fatia só."
      },
      sourceTitle: "Sharding, MongoDB",
      sourceUrl: "https://www.mongodb.com/pt-br/docs/manual/sharding/"
    }
  ]
};
