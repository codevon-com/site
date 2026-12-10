export const projectsPt = {
  smartzap: {
    title: 'SmartZap',
    cardTitle: 'Assistente de IA no WhatsApp com SmartZap',
    description:
      'Assistente de WhatsApp com IA que traz o poder dos LLMs para conversas do dia a dia.',
    image: '/portfolio/smartzap.jpeg',
    detailImage: '/portfolio/smartzap.jpeg',
    tags: ['IA', 'Automação', 'WhatsApp Bot', 'SaaS'],
    about: [
      'O SmartZap transforma o WhatsApp em um assistente poderoso ao integrar modelos de linguagem de ponta em uma interface de conversa simples. Em vez de trocar de app, o usuário recebe ajuda no mensageiro que já usa diariamente.',
      'A plataforma usa a API Gemini do Google para oferecer recursos como geração de imagens, busca de dados e ajuda na escrita.'
    ],
    features: [
      'Assistente de IA direto no WhatsApp',
      'Geração de imagens, busca de dados e auxílio na escrita'
    ],
    technologies: ['Python', 'WhatsApp API', 'Gemini API', 'AWS RDS', 'PostgreSQL', 'Stripe', 'Hetzner'],
    results: [
      { value: '10k+', label: 'Mensagens processadas' },
      { value: '500+', label: 'Usuários' },
      { value: '99.9%', label: 'Disponibilidade' }
    ]
  },
  'fintz-bot': {
    title: 'Fintz Bot',
    cardTitle: 'Controle de Gastos no WhatsApp com o Fintz Bot',
    description:
      'Bot conversacional no WhatsApp que ajuda a registrar e entender despesas do dia a dia sem esforço.',
    image: '/portfolio/fintzbot.png',
    detailImage: '/portfolio/fintzbot.png',
    tags: ['Chatbot', 'Automação'],
    about: [
      'O Fintz Bot é um assistente no WhatsApp para simplificar o controle financeiro pessoal. Com linguagem natural, o usuário registra gastos em segundos, sem abrir app ou navegar em menus.',
      'Focado em acessibilidade e praticidade, o bot armazena lançamentos, organiza por data e categoria e permite pedir resumos por período. Deixa o controle financeiro mais intuitivo.'
    ],
    features: [
      'Registro de despesas em linguagem natural via WhatsApp',
      'Parsing automático de descrições de compras, valores e datas'
    ],
    technologies: ['Python', 'OpenAI API', 'WhatsApp API', 'PostgreSQL'],
    results: [
      { value: '95%', label: 'Precisão no parsing de mensagens' },
      { value: '3s', label: 'Tempo médio de resposta' }
    ]
  },
  'fintz-api': {
    title: 'Fintz - API de Dados do Mercado Financeiro',
    cardTitle: 'Construindo a API da Fintz para Plataformas Financeiras em Escala',
    description:
      'Um produto de API de dados do mercado financeiro cobrindo ações, FIIs, Tesouro, fundos e mais, criado para alimentar apps, plataformas, BI e fluxos operacionais.',
    image: '/portfolio/fintzbot.png',
    detailImage: '/portfolio/fintzbot.png',
    imageFit: 'contain',
    tags: ['Fintech', 'API', 'Market Data', 'SaaS'],
    about: [
      'Construímos a Fintz como um produto de API de dados financeiros para oferecer a empresas e desenvolvedores um ponto único de conexão com o mercado brasileiro.',
      'A plataforma cobria dados de Bolsa B3, fundos, Tesouro, índices, taxas, logos e utilitários relacionados, com histórico completo para casos de uso em apps, plataformas internas, backtests, Power BI e sistemas operacionais.',
      'O produto conseguiu fechar contratos com clientes relevantes no Brasil, incluindo empresas como Varos e DicaDeHoje, além de atingir mais de 500 assinantes pagantes da API.'
    ],
    features: [
      'APIs para ações, FIIs, ETFs, BDRs, Tesouro, índices, taxas e fundos',
      'Histórico de cotações fim de dia e séries ajustadas',
      'Eventos corporativos, dividendos, JCP, desdobramentos e bonificações',
      'Indicadores fundamentalistas e histórico de linhas dos balanços',
      'Dados de preços e taxas do Tesouro, atuais e históricos',
      'Logos e ícones de ativos para integração em produtos e dashboards',
      'Bases preparadas para backtest com controle de vieses'
    ],
    technologies: ['REST API', 'JSON', 'Dados da B3', 'Dados de Fundos', 'Dados de Tesouro', 'Infraestrutura para Backtest'],
    results: [
      { value: '500+', label: 'Clientes pagantes da API' },
      { value: 'Enterprise', label: 'Clientes como Varos e DicaDeHoje' },
      { value: '20k+', label: 'Fundos cobertos na plataforma' },
      { value: 'Único', label: 'Ponto de conexão para múltiplos datasets' }
    ]
  },
  cartera: {
    title: 'Cartera - Rede Social de Investimentos',
    cardTitle: 'Construindo uma Rede Social para Investidores com a Cartera',
    description:
      'Uma plataforma completa de investimento social onde usuários acompanham carteiras, discutem movimentações e descobrem oportunidades a partir da atividade de amigos e profissionais.',
    image: '/portfolio/cartera.jpeg',
    detailImage: '/portfolio/cartera.jpeg',
    imageFit: 'contain',
    tags: ['Fintech', 'App de consumo', 'Rede Social', 'Investimentos'],
    about: [
      'Construímos a Cartera como um produto de investimento social voltado a reunir descoberta de carteiras, interação entre usuários e visibilidade de mercado em uma única plataforma.',
      'Os usuários podiam seguir amigos e profissionais, acompanhar movimentações de compra e venda em ações e cripto, comentar operações e descobrir oportunidades a partir dos movimentos e da composição das carteiras de pessoas em quem confiam.',
      'O produto também combinava acompanhamento de carteiras com notícias de mercado, rankings de carteiras mais rentáveis e controles de privacidade pensados para investidores, permitindo compartilhar composição enquanto mantém o valor absoluto da carteira privado.'
    ],
    features: [
      'Feed social centrado em movimentações de carteira e atividade de investidores',
      'Acompanhamento de carteiras de amigos e profissionais',
      'Comentários, curtidas e discussões sobre decisões de compra e venda',
      'Descoberta de carteiras mais rentáveis e novidades relevantes do mercado',
      'Suporte a movimentações em ações e cripto',
      'Modelo de privacidade que oculta valores absolutos e exibe apenas percentuais'
    ],
    technologies: ['Plataforma Fintech', 'Feed Social', 'Acompanhamento de Carteiras', 'Agregação de Notícias'],
    results: [
      { value: 'Social', label: 'Descoberta e discussão de investimentos em um só produto' },
      { value: 'Melhor', label: 'Visibilidade sobre carteiras e movimentos relevantes' },
      { value: 'Privado', label: 'Proteção de valores sensíveis da carteira' },
      { value: 'Integrado', label: 'Carteiras, notícias e oportunidades na mesma experiência' }
    ]
  },
  'google-drive-migration': {
    title: 'Automação de Migração de Propriedade no Google Drive',
    cardTitle: 'Automatizando a Limpeza de Propriedade no Google Drive com Auditoria',
    description:
      'Uma solução resumível em Google Apps Script que recriou árvores de pastas de terceiros, substituiu arquivos externos por cópias próprias e registrou cada ação para auditoria.',
    image: '/portfolio/google_drive_logo.webp',
    detailImage: '/portfolio/google_drive_logo.webp',
    imageFit: 'contain',
    tags: ['Automação', 'Google Apps Script', 'Google Drive', 'Migração'],
    about: [
      'Construímos uma ferramenta de migração no Google Drive para um cliente que precisava resolver problemas de propriedade antes de mover uma estrutura grande de pastas para um Drive Compartilhado.',
      'O principal desafio era que o Google Drive permite copiar arquivos, mas não pastas. Sempre que uma subpasta pertencia a terceiros, o script precisava recriá-la manualmente, transplantar seu conteúdo para uma nova estrutura de posse do usuário e preservar a hierarquia de forma recursiva.',
      'Para tornar o processo utilizável em migrações reais, desenhamos a solução como um fluxo resumível, com prevenção de duplicidade, log detalhado em planilha, captura de erros e proteção explícita da própria planilha de auditoria.'
    ],
    features: [
      'Processamento recursivo de pastas, subpastas e arquivos',
      'Substituição automática de arquivos de terceiros por cópias de propriedade do usuário',
      'Reconstrução manual de árvores de pastas quando a cópia direta não era possível',
      'Planilha de auditoria com proprietário original, caminho, ID do item e status',
      'Execução resumível para migrações grandes sob limites de tempo do Google Apps Script',
      'Rastreamento de progresso para evitar retrabalho entre múltiplas execuções',
      'Tratamento seguro para arquivos nativos do Google e arquivos binários'
    ],
    technologies: ['Google Apps Script', 'Google Drive', 'Google Sheets', 'Lógica Recursiva de Migração'],
    results: [
      { value: 'Própria', label: 'Cópia controlada pelo usuário da estrutura de pastas' },
      { value: 'Auditável', label: 'Trilha completa de migração para revisão' },
      { value: 'Resumível', label: 'Execução em grandes pastas sem reiniciar do zero' },
      { value: 'Mais segura', label: 'Migração para Drive Compartilhado com menos bloqueios' }
    ]
  },
  'startup-monitoring-platform': {
    title: 'Plataforma de Monitoramento de Startups - Revisão e Melhorias',
    cardTitle: 'Revisando e Evoluindo uma Plataforma Feita em Lovable',
    description:
      'Uma consultoria com implementação focada em revisar, modernizar e expandir uma plataforma já existente de monitoramento de startups e seu fluxo de geração de relatórios com IA.',
    image: '/portfolio/lovable_logo.webp',
    detailImage: '/portfolio/lovable_logo.webp',
    imageFit: 'contain',
    tags: ['Consultoria', 'IA', 'Melhoria de Plataforma', 'Reporting'],
    about: [
      'Fomos chamados para melhorar uma plataforma de monitoramento de startups que havia sido construída anteriormente por outro time em Lovable. Nosso papel não foi criar o produto do zero, e sim revisar a implementação existente, entender seu funcionamento em produção e evoluí-la com segurança.',
      'Isso envolveu analisar o código responsável pela geração dos relatórios, investigar o ambiente no Firebase e seus gatilhos, revisar o relatório gerado pela versão antiga e estudar os materiais do project charter que orientavam a nova versão.',
      'A partir dessa análise, implementamos uma nova camada de relatórios que combinava os melhores pontos do documento anterior com a nova estrutura do project charter, ao mesmo tempo em que modernizava o visual e tornava o layout mais robusto para textos gerados por IA com tamanhos variáveis.',
      'Também entregamos melhorias pontuais na própria plataforma, incluindo a volta de um gráfico que havia sumido na nova versão do relatório, a adição de novos campos no Tally para considerações do gestor e arquivo de transcrição, e uma nova página para edição dos campos textuais do PDF com geração de uma nova versão do relatório após as alterações.'
    ],
    features: [
      'Revisão técnica de uma plataforma existente construída em Lovable e do código de geração de relatórios',
      'Análise do ambiente em produção no Firebase para entender gatilhos e fluxo de deploy',
      'Avaliação do relatório legado para preservar o que fazia sentido e melhorar o restante',
      'Implementação de um novo relatório combinando inputs do Tally com novas seções geradas por IA',
      'Restauração do gráfico que faltava para recuperar a completude visual do relatório',
      'Novos campos no Tally para observações obrigatórias do gestor e upload opcional de DOCX de transcrição',
      'Ampliação do contexto enviado à IA com notas do gestor e conteúdo da transcrição',
      'Nova página de edição textual do PDF com fluxo de regeneração do relatório',
      'Uso de structured outputs para tornar as respostas da IA mais previsíveis e fáceis de formatar',
      'Refinamento das chamadas de IA para resumo do diagnóstico, resultados esperados, escopo, cronograma, premissas e restrições',
      'Redesign visual do documento para acomodar melhor parágrafos e tabelas de tamanho variável'
    ],
    technologies: ['Lovable', 'Firebase', 'Tally', 'Structured Outputs de IA', 'Geração de Documentos'],
    results: [
      { value: 'Melhor', label: 'Estrutura e usabilidade do relatório' },
      { value: 'Mais confiável', label: 'Consistência do conteúdo gerado por IA' },
      { value: 'Editável', label: 'Campos textuais do PDF com nova geração de versão' },
      { value: 'Mais clara', label: 'Compreensão do fluxo em produção e deploy' },
      { value: 'Modernizado', label: 'Visual do documento e tratamento de conteúdo variável' }
    ]
  },
  'ltk-ai-consulting': {
    title: 'LTK - Consultoria de IA para Documentação Técnica',
    cardTitle: 'Destravando Fluxos de IA para Documentação Técnica',
    description:
      'Uma consultoria focada em manuais técnicos, IA aplicada a documentos, estratégia de RAG, OCR e na arquitetura correta para PDFs grandes e complexos.',
    image: '/portfolio/ltk.jpeg',
    detailImage: '/portfolio/ltk.jpeg',
    imageFit: 'contain',
    tags: ['Consultoria', 'IA', 'RAG', 'Document Intelligence'],
    about: [
      'Trabalhamos com um cliente que redige, revisa e traduz manuais altamente técnicos, incluindo PDFs grandes de equipamentos industriais e agrícolas com diagramas, ícones, tabelas e conteúdo técnico estruturado.',
      'O time já havia iniciado um pipeline de IA para esses documentos, mas havia um gargalo arquitetural logo na entrada: uma abordagem local baseada em IBM Granite e inferência self-hosted em uma máquina dedicada. Para esse caso de uso, essa escolha adicionava complexidade sem entregar a qualidade, a velocidade e a compreensão multimodal necessárias.',
      'Em uma consultoria curta, conseguimos destravar um time que estava há meses empacado ao reenquadrar o problema: em vez de insistir em um modelo local fraco para um fluxo exigente de documentos, recomendamos uma abordagem API-first com Gemini 2.5 Flash, muito mais adequada para PDFs com OCR, workflows de retrieval e confiabilidade em produção.',
      'A partir daí, a atuação se expandiu para a orientação técnica mais ampla sobre arquitetura de RAG, estratégia de chunking, configuração de overlap, uso corporativo mais seguro de IA, structured outputs e definição de onde a IA deve acelerar o trabalho dos revisores humanos sem substituir a validação técnica.'
    ],
    features: [
      'Diagnóstico rápido do gargalo central em um pipeline existente de IA para documentos técnicos',
      'Recomendação de troca da inferência self-hosted com IBM Granite por Gemini 2.5 Flash via API',
      'Orientação sobre por que hospedagem local não fazia sentido para o workload e a estrutura do cliente',
      'Direcionamento técnico para Q&A de manuais e acesso a conhecimento interno com RAG',
      'Recomendações sobre chunking, overlap, embeddings e qualidade de retrieval',
      'Orientação para OCR e leitura de PDFs complexos, especialmente diagramas, tabelas e páginas com layout misto',
      'Avaliação de quando fine-tuning era desnecessário e prompt mais structured outputs resolviam melhor',
      'Diretrizes para uso corporativo mais seguro de IA com provedores confiáveis e capacitação do time',
      'Recomendações para usar IA como assistente de revisão em fluxos de documentação técnica, e não como substituto cego da validação humana'
    ],
    technologies: ['Gemini 2.5 Flash', 'RAG', 'OCR', 'Structured Outputs', 'Consultoria em IA Corporativa'],
    results: [
      { value: '<1h', label: 'Tempo para identificar o gargalo arquitetural central' },
      { value: 'Destravado', label: 'Direcionamento do time após meses de impasse' },
      { value: 'Mais aderente', label: 'Estratégia de modelo e hospedagem para PDFs complexos' },
      { value: 'Mais seguro', label: 'Caminho para adoção corporativa e revisão assistida por IA' }
    ]
  },
  'ai-sdr-proposals': {
    title: 'Agente de IA para Propostas e Orçamentos',
    cardTitle: 'Geração Autônoma de Propostas para Times Comerciais',
    description:
      'Um agente no estilo AI SDR criado para acelerar, padronizar e personalizar propostas comerciais após reuniões com clientes.',
    image: '/portfolio/sdr_agent.jpeg',
    detailImage: '/portfolio/sdr_agent.jpeg',
    imageFit: 'contain',
    tags: ['Agente de IA', 'Automação Comercial', 'Ops Comercial', 'Geração de Propostas'],
    about: [
      'Construímos um agente autônomo de propostas e orçamentos para um cliente que precisava acelerar e padronizar a produção de propostas comerciais no pós-reunião.',
      'Antes do projeto, a criação das propostas era lenta, manual e muito dependente de quem executava, o que gerava inconsistência narrativa e retrabalho ao recomeçar do zero.',
      'O novo agente passou a transformar briefings e transcrições de reuniões em resumos estruturados, gerar rascunhos de proposta com escopo, cronograma e orçamento quando disponível, e adaptar a narrativa comercial de acordo com o tipo de lead e o contexto regional.'
    ],
    features: [
      'Transformação de briefings e transcrições em resumos estruturados da oportunidade',
      'Template padrão de proposta com variações por tipo de lead, como setor público, corporações, cooperativas e associações',
      'Ajuste de narrativa comercial por região e perfil de comprador',
      'Geração automática de rascunhos com escopo, cronograma e orçamento quando houver dados',
      'Organização por projeto com histórico e arquivos separados por proposta',
      'Treinamento e enablement do time comercial para uso consistente do agente'
    ],
    technologies: ['Agente de IA', 'Prompt Engineering', 'Processamento de Transcrições', 'Automação de Propostas'],
    results: [
      { value: 'Mais rápido', label: 'Turnaround de propostas após reuniões' },
      { value: 'Mais consistente', label: 'Narrativa e estrutura comercial' },
      { value: 'Reutilizável', label: 'Histórico de propostas e contexto organizado' },
      { value: 'Aderente', label: 'Fluxo comercial pronto para uso e iteração pelo time' }
    ]
  },
  'sicoob-commodities': {
    title: 'Sicoob - Integração de Commodities e Benchmarks',
    cardTitle: 'Integrando Dados de CBOT, CEPEA e B3 para o Sicoob',
    description:
      'Uma integração de market data cobrindo benchmarks agrícolas e futuros em CEPEA, CBOT e B3, com séries atuais e históricas.',
    image: '/portfolio/sicoob.jpg',
    detailImage: '/portfolio/sicoob.jpg',
    imageFit: 'contain',
    tags: ['Fintech', 'Market Data', 'Commodities', 'API'],
    about: [
      'Desenvolvemos um projeto de integração de dados de commodities para o Sicoob ampliar o acesso a benchmarks agrícolas e dados de mercado futuro.',
      'A solução reuniu séries da CEPEA, futuros da B3 e dados da CBOT, permitindo ao cliente trabalhar com cobertura diária e histórica para um conjunto amplo de ativos e referências ligados ao agronegócio.',
      'A cobertura incluiu datasets ligados a soja, milho, boi, café, etanol, açúcar, algodão, arroz, trigo e referências relacionadas ao dólar, oferecendo uma base mais rica para análises e monitoramento no contexto agro.'
    ],
    features: [
      'Integração de benchmarks CEPEA para dezenas de ativos agrícolas',
      'Integração com futuros da B3 para produtos como soja, milho, boi, café e etanol',
      'Integração com a CBOT para grãos e referências relacionadas',
      'Entrega de dados atuais e históricos',
      'Acesso via API e via arquivos recorrentes para consumo do cliente',
      'Base para analytics, monitoramento e benchmarking voltados ao agronegócio'
    ],
    technologies: ['Dados CEPEA', 'Dados CBOT', 'Futuros B3', 'REST API', 'Dados Históricos de Mercado'],
    results: [
      { value: 'Mais ampla', label: 'Cobertura de commodities e benchmarks' },
      { value: 'Histórica', label: 'Séries temporais para análise e monitoramento' },
      { value: 'Unificada', label: 'Camada de acesso a múltiplas fontes de dados' },
      { value: 'Pronta', label: 'Base de dados para uso em plataforma focada no agro' }
    ]
  },
  'take-pics': {
    title: 'TakePics.AI',
    description:
      'Plataforma que gera fotos hiper-realistas suas e de amigos usando modelos treinados sob medida.',
    image: '/portfolio/takepics.webp',
    detailImage: '/portfolio/takepics.webp',
    tags: ['IA', 'Geração de Imagem', 'App de consumo'],
    about: [
      'O TakePics.AI permite enviar fotos para criar um modelo virtual personalizado. Com esse modelo, gera imagens ultra-realistas em centenas de cenários, looks e estilos.',
      'Usa o modelo Flux na Replicate para resultados consistentes e realistas. Seja para novas fotos de perfil ou variações criativas, o fluxo é rápido e intuitivo.',
      'Pensado para performance e escala, armazena uploads e fotos geradas com segurança no Supabase. Também inclui analytics, pagamentos e uma UX enxuta pensada para um público global.'
    ],
    features: [
      'Envie fotos e crie seu próprio modelo de IA',
      'Gere imagens hiper-realistas em vários estilos',
      'Geração rápida com Flux na Replicate',
      'Armazenamento seguro e contas de usuário',
      'Analytics em tempo real',
      'Interface mobile-friendly focada em conversão'
    ],
    technologies: ['Nuxt', 'Supabase', 'Replicate API', 'Flux Model', 'Stripe', 'PostHog'],
    results: [
      { value: '1k+', label: 'Imagens geradas' },
      { value: '98%', label: 'Satisfação com acurácia do modelo' }
    ]
  },
  'rma-express': {
    title: 'Gerador Automático de Relatórios Operacionais',
    cardTitle: 'Automação de Relatórios Operacionais em Escala',
    description: 'Sistema que gera relatórios operacionais a partir do balancete da empresa.',
    image: '/portfolio/relatorio_express.webp',
    detailImage: '/portfolio/relatorio_express.webp',
    imageFit: 'contain',
    tags: ['Automação de Dados', 'Análise Financeira', 'LegalTech'],
    about: [
      'Transforma o balancete em um relatório operacional completo, usado em casos como due dilligence, análise de crédito, recuperação judicial, etc.',
      'Utiliza um pipeline robusto de processamento e validações automáticas para gerar apresentações padronizadas e consistentes, reduzindo esforço manual e minimizando erros.'
    ],
    features: [
      'Extração e processamento automáticos de dados do balancete',
      'Lógica determinística para interpretar dados financeiros e indicadores',
      'Relatórios em PowerPoint, Word e PDF gerados automaticamente',
      'Apoio à conformidade legal'
    ],
    technologies: ['Python', 'Pandas', 'NumPy'],
    results: [
      { value: '90%', label: 'Redução de tempo manual' },
      { value: '100%', label: 'Consistência nos relatórios' }
    ]
  },
  deepdive: {
    title: 'DeepDive',
    cardTitle: 'Extraindo Insights de PDFs Massivos com IA',
    description:
      'Aplicação de IA para extrair informações específicas de PDFs e gerar relatórios completos.',
    image: '/portfolio/pdf_insights_ai.jpeg',
    detailImage: '/portfolio/pdf_insights_ai.jpeg',
    tags: ['IA', 'Análise de Documentos', 'Processamento de PDF', 'Extração de Dados'],
    about: [
      'O DeepDive é uma aplicação de análise inteligente de documentos criada para lidar com PDFs enormes que seriam impraticáveis de revisar manualmente.',
      'Em vez de gastar horas procurando páginas específicas, o usuário consegue extrair informações, gerar resumos e obter análises úteis sob demanda.',
      'Construído com parsing robusto e modelos de linguagem de ponta, mantém contexto e precisão em documentos longos, gerando relatórios estruturados com o que é mais relevante para a tomada de decisão.'
    ],
    features: [
      'Processa PDFs com milhares de páginas',
      'Extração por consultas com IA',
      'Geração de relatórios e resumos',
      'Análise contextual em documentos longos',
      'Extração estruturada e exportável'
    ],
    technologies: ['Python', 'OpenRouter API', 'Bibliotecas de PDF', 'Parsing de Documentos'],
    results: [
      { value: '1000+', label: 'Páginas por documento' },
      { value: '95%', label: 'Acurácia de extração' },
      { value: '10x', label: 'Mais rápido que revisão manual' },
      { value: '50+', label: 'Documentos analisados' }
    ]
  },
  'meu-novo-cabelo': {
    title: 'Meu Novo Cabelo',
    cardTitle: 'Transformação de Visual em 30 Segundos com IA',
    description:
      'Plataforma com IA que transforma seu visual em 30 segundos, testando 50+ estilos e cores a partir de uma foto.',
    image: '/portfolio/meunovocabelo.gif',
    detailImage: '/portfolio/meunovocabelo.gif',
    tags: ['IA', 'Geração de Imagem', 'Beauty Tech', 'App de consumo'],
    about: [
      'O Meu Novo Cabelo permite enviar uma foto e testar 50+ cortes e cores em 30 segundos.',
      'Usa processamento de imagem avançado para aplicar estilos de forma realista, ajudando a decidir antes de ir ao salão.',
      'Experiência rápida, intuitiva e acessível, com IA generativa e visão computacional de ponta.'
    ],
    features: [
      'Envie uma foto e transforme o visual em 30 segundos',
      '50+ estilos e variações de cor',
      'Transformações realistas com IA',
      'Visualização instantânea antes de mudar',
      'Interface amigável e mobile'
    ],
    technologies: ['Replicate', 'Flux', 'Nuxt', 'Supabase', 'Hetzner'],
    results: [
      { value: '50+', label: 'Estilos disponíveis' },
      { value: '30s', label: 'Tempo médio de geração' }
    ]
  },
  eletrificado: {
    title: 'Eletrificado',
    cardTitle: 'Agregação de Notícias sobre Carros Elétricos com IA',
    description:
      'Plataforma de notícias sobre veículos elétricos que captura, melhora e traduz conteúdo via IA, entregando as últimas atualizações.',
    image: '/portfolio/eletrificado.png',
    detailImage: '/portfolio/eletrificado.png',
    tags: ['Plataforma de Notícias', 'Veículos Elétricos', 'IA', 'Agregação de Conteúdo'],
    about: [
      'Plataforma focada em veículos elétricos, capturando notícias de várias fontes e usando IA para melhorar, traduzir e adaptar ao público em português.',
      'Conteúdo aprimorado em legibilidade e consistência, mantendo fluxo contínuo de notícias sem retrabalho manual.',
      'Interface limpa e moderna para acompanhar o setor de elétricos.'
    ],
    features: [
      'Coleta de notícias com IA',
      'Melhoria e tradução automática do conteúdo',
      'Últimas notícias sobre veículos elétricos',
      'Interface moderna e limpa'
    ],
    technologies: ['Nuxt', 'OpenAI API', 'Web Scraping', 'Vercel', 'Stripe'],
    results: [
      { value: '100+', label: 'Matérias publicadas' },
      { value: '24/7', label: 'Atualizações' }
    ]
  },
  roomremake: {
    title: 'RoomRemake - Redesign de Interiores com IA',
    cardTitle: 'Redesign de Interiores com IA em Um Clique',
    description:
      'Plataforma SaaS que redesenha ambientes internos em segundos com transformação de estilo via IA.',
    image: '/portfolio/roomremake_image.webp',
    detailImage: '/portfolio/roomremake_image.webp',
    tags: ['PropTech', 'IA Generativa', 'SaaS'],
    about: [
      'RoomRemake permite enviar uma foto do ambiente, escolher um estilo e receber um redesign em segundos.',
      'A plataforma oferece estilos como Moderno, Minimalista, Rústico, Vintage, Tropical, Industrial, Escandinavo e Luxo, acelerando a exploração visual para clientes e arquitetos.',
      'O que antes exigia horas de tentativas manuais virou um fluxo simples para comparar direções visuais e decidir mais rápido.'
    ],
    features: [
      'Upload de fotos e geração de redesigns em menos de 30 segundos',
      'Múltiplos estilos de interiores no mesmo fluxo',
      'Sugestões de mobiliário e decoração com IA',
      'Download de imagens geradas em alta qualidade',
      'Planos flexíveis para uso pessoal e comercial'
    ],
    technologies: ['IA Generativa', 'Processamento de Imagens', 'Plataforma Web', 'Billing por Assinatura'],
    results: [
      { value: '<30s', label: 'Tempo típico de geração' },
      { value: '8+', label: 'Estilos disponíveis' },
      { value: '3', label: 'Planos (Basic, Decor, Architect)' },
      { value: '1 clique', label: 'Fluxo de redesign' }
    ]
  },
  credeal: {
    title: 'Credeal - Consultoria de Automação Operacional',
    cardTitle: 'Roadmap de Automação para uma Líder de Notebooks na América Latina',
    description:
      'Consultoria focada em oportunidades de automação em RH, comercial, financeiro e BI nas operações da Credeal.',
    image: '/portfolio/credeal.webp',
    detailImage: '/portfolio/credeal.webp',
    imageFit: 'contain',
    tags: ['Consultoria', 'Automação', 'Integração ERP', 'Operações'],
    about: [
      'Trabalhamos com a Credeal, uma das principais fabricantes de notebooks da América Latina, para mapear oportunidades de automação entre diferentes áreas e reduzir gargalos operacionais manuais.',
      'Uma frente com forte potencial de ganho foi o onboarding de RH. Identificamos uma forma de tornar mais eficiente a entrada de candidatos, centralizar os dados das candidaturas e reduzir lançamentos manuais entre sistemas internos e fluxos externos, como o eSocial.',
      'Para esse processo, propusemos um fluxo com apoio de IA para digitalizar candidaturas, extrair dados estruturados de documentos e preencher automaticamente formulários internos e externos, aumentando a eficiência e reduzindo custos operacionais.',
      'Um segundo subprojeto foi focado na verificação de cotações. Desenhamos uma nova camada de regras e verificações automáticas para tratar casos mais simples, reduzir análise manual e acelerar aprovações e negativas no fluxo comercial.',
      'Esse fluxo de cotações saiu de um prazo de dias para cerca de uma hora no caminho melhorado, o que também elevou a conversão ao tornar a resposta muito mais rápida.'
    ],
    features: [
      'Revisão cross-funcional de fluxos operacionais e sistemas',
      'Digitalização de fichas e extração de dados com IA',
      'Preenchimento automático de sistemas internos e formulários governamentais como eSocial',
      'Mapeamento de oportunidades de automação em RH, ERP, BI, suporte, financeiro e comercial',
      'Verificação de cotações com regras automáticas e triagem de casos simples',
      'Aprovações, negativas e escalonamento mais rápidos no fluxo comercial',
      'Avaliação das capacidades nativas dos fornecedores antes de recomendar desenvolvimento customizado',
      'Roadmap priorizado com quick wins e iniciativas de maior impacto',
      'Estratégia de integração envolvendo sistemas como CIGAM, Senior, Octadesk, Serasa e BI interno'
    ],
    technologies: ['Sistema ERP', 'Plataforma de RH', 'Integração WhatsApp', 'API de Crédito', 'Ferramentas de BI e Analytics'],
    results: [
      { value: '~1h', label: 'Prazo de verificação de cotações no fluxo melhorado' },
      { value: 'Maior', label: 'Conversão com resposta mais rápida' },
      { value: 'Muito mais rápido', label: 'Processo de triagem e preenchimento no RH' },
      { value: 'Multiárea', label: 'Roadmap operacional entregue' }
    ]
  },
  manfing: {
    title: 'Manfing - Infraestrutura de Dados para Modelos Preditivos',
    cardTitle: 'Alimentando Previsões da Manfing com Dados Futuros da B3',
    description:
      'Integrações de dados e consultoria de arquitetura para modelos de IA que ajudam empresas a prever demanda, otimizar estoques e melhorar planejamento produtivo.',
    image: '/portfolio/manfing_platform.jpeg',
    detailImage: '/portfolio/manfing_platform.jpeg',
    imageFit: 'contain',
    tags: ['IA', 'Infraestrutura de Dados', 'Market Data', 'Forecasting'],
    about: [
      'A Manfing usa IA para ajudar clientes a otimizar vendas, produção e logística com análises preditivas. Um dos casos práticos é o planejamento de demanda no varejo de moda, como decidir melhor níveis de estoque por tamanho, cor e mix de produto.',
      'Para um de seus modelos preditivos, a empresa precisava de dados históricos confiáveis de futuros agrícolas e câmbio. Entramos como parceiros para desenvolver uma série de integrações, principalmente com a B3, voltadas à ingestão de históricos de soja, milho e dólar futuro.',
      'Além das integrações em si, também orientamos sobre a melhor forma de armazenar e acessar esse volume maior de dados de séries temporais, garantindo uma base eficiente, confiável e pronta para escalar o pipeline de previsão.'
    ],
    features: [
      'Integrações históricas de market data com foco em contratos futuros',
      'Conectividade com a B3 para históricos de soja, milho e dólar futuro',
      'Fluxos de ingestão preparados para uso em modelos preditivos',
      'Consultoria sobre armazenamento e acesso de grandes volumes de dados históricos',
      'Base de suporte para previsões de vendas, estoque, produção e logística com IA'
    ],
    technologies: ['Integrações B3', 'Séries Temporais', 'Data Pipelines', 'Infraestrutura para IA Preditiva'],
    results: [
      { value: 'Mais rica', label: 'Base externa de dados para os modelos' },
      { value: 'Melhor', label: 'Suporte às previsões de demanda e estoque' },
      { value: 'Escalável', label: 'Arquitetura de armazenamento e acesso' },
      { value: 'Mais forte', label: 'Fundação para decisões operacionais com IA' }
    ]
  },
  'video-automation': {
    title: 'Pipeline de Automação para Vídeos com IA',
    cardTitle: 'Automação de Vídeos e Shorts no YouTube com n8n',
    description:
      'Um pipeline ponta a ponta em n8n para gerar, montar, publicar e acompanhar vídeos e Shorts no YouTube em múltiplos idiomas.',
    image: '/portfolio/n8n_logo.svg',
    detailImage: '/portfolio/n8n_logo.svg',
    imageFit: 'contain',
    tags: ['Automação', 'n8n', 'IA Generativa', 'Pipeline de Mídia'],
    about: [
      'Desenhamos e implementamos um pipeline totalmente automatizado para criar e publicar vídeos e Shorts no YouTube em torno de um tema definido.',
      'O fluxo orquestrava geração de ideias com ChatGPT, criação de imagens com o modelo Nano Banana do Google, voz com ElevenLabs, música com Suno e montagem final com ffmpeg, tudo coordenado pelo n8n.',
      'Também construímos a camada de persistência e rastreamento para registrar o que já havia sido gerado e publicado, evitar repetição e permitir uma camada de tradução capaz de produzir o mesmo conteúdo em outros idiomas.'
    ],
    features: [
      'Orquestração ponta a ponta em n8n para produção de vídeos e Shorts',
      'Geração de ideias e roteiros com ChatGPT em torno de um tema definido',
      'Workflow de imagens com Nano Banana guiado por style guide visual',
      'Geração de voz com curadoria de voz e cadência no ElevenLabs',
      'Geração de música com Suno seguindo restrições de estilo consistentes',
      'Montagem de mídia com ffmpeg para saída pronta para publicação',
      'Controle de publicação para evitar temas duplicados e manter histórico',
      'Camada de tradução para geração multilíngue de vídeos'
    ],
    technologies: ['n8n', 'ChatGPT', 'Nano Banana', 'ElevenLabs', 'Suno', 'ffmpeg'],
    results: [
      { value: 'Automatizado', label: 'Fluxo de ideação até publicação' },
      { value: 'Consistente', label: 'Estilo de thumbnails, voz e música' },
      { value: 'Maior', label: 'Potencial de CTR via títulos e thumbnails melhores' },
      { value: 'Menor', label: 'Churn da audiência com hooks e ritmo melhores' }
    ]
  },
  stark: {
    title: 'Stark - API Sinatra para Análise de Crédito',
    cardTitle: 'Construindo o Stark Sinatra sobre a API da Fintz',
    description:
      'Um produto e camada de API para ajudar analistas da Stark a avaliar empresas via busca por CNPJ, comparáveis da B3 e workflows persistidos de matching.',
    image: '/portfolio/stark_logo2.png',
    detailImage: '/portfolio/stark_logo2.png',
    imageFit: 'contain',
    tags: ['Fintech', 'API', 'Dados da B3', 'Análise de Crédito'],
    about: [
      'Desenvolvemos a base de API por trás do Stark Sinatra, um produto desenhado para ajudar analistas da Stark na avaliação de empresas em busca de crédito.',
      'O fluxo começava com uma busca por CNPJ, retornava os dados de identificação da empresa e, em seguida, apresentava uma lista de companhias abertas na B3 com classificação setorial comparável, além de métricas financeiras relevantes para apoiar o valuation.',
      'Também construímos a camada de persistência que permitia ao analista salvar os matches selecionados, incluir empresas comparáveis manualmente quando necessário, adicionar observações e recuperar essa análise depois, sempre com acesso autorizado da Stark.'
    ],
    features: [
      'API REST para busca por CNPJ retornando dados cadastrais e CNAE',
      'Descoberta de comparáveis com base em classificação setorial e empresas listadas na B3',
      'Entrega de métricas financeiras como EBITDA, market cap, dívida, receita e caixa para comparáveis públicos',
      'Salvamento e recuperação de matches, empresas adicionadas manualmente e observações do analista',
      'Suporte a workflows que combinam matching automático com julgamento do analista'
    ],
    technologies: ['REST API', 'JSON', 'Dados da B3', 'Mapeamento CNAE', 'Infraestrutura Fintz'],
    results: [
      { value: 'Mais rápido', label: 'Fluxo de busca e confirmação da empresa' },
      { value: 'Estruturado', label: 'Processo de comparáveis e apoio ao valuation' },
      { value: 'Persistente', label: 'Histórico salvo de matches por empresa cliente' },
      { value: 'Mais simples', label: 'Camada de integração para o produto Sinatra' }
    ]
  },
  rightticker: {
    title: 'Etiqueta Certa - Consultoria Técnica para Crescimento',
    cardTitle: 'Guiando a Etiqueta Certa na Próxima Etapa de Escala',
    description:
      'Consultoria técnica e de produto para uma plataforma SaaS em rápido crescimento que automatiza a criação de etiquetas em conformidade para mercados globais.',
    image: '/portfolio/etiquetacerta.png',
    detailImage: '/portfolio/etiquetacerta.png',
    imageFit: 'contain',
    tags: ['Consultoria', 'SaaS', 'Arquitetura', 'Liderança Técnica'],
    about: [
      'Trabalhamos com a Etiqueta Certa para avaliar produto, arquitetura, capacidade de entrega e prioridades de escala em uma empresa SaaS de alto crescimento focada em conformidade regulatória de etiquetas.',
      'A plataforma cria etiquetas automaticamente para diferentes tipos de produtos, em conformidade com regulamentações e normas como INMETRO, ABNT, padrões internacionais e manuais de etiquetagem de varejistas de moda, calçados e acessórios para casa.',
      'A empresa já havia conquistado tração comercial relevante e atendia marcas importantes, então a necessidade principal não era validar produto, mas fortalecer a base técnica para sustentar a próxima etapa de crescimento.',
      'Nosso trabalho analisou a plataforma atual, a transição do produto legado para a nova arquitetura, a maturidade operacional, as escolhas de infraestrutura e os riscos de execução de um roadmap ambicioso que incluía internacionalização, suporte com IA e novas camadas de inteligência de produto.'
    ],
    features: [
      'Diagnóstico técnico de arquitetura, infraestrutura e capacidade de entrega',
      'Revisão do escopo regulatório do produto para conformidade nacional e internacional',
      'Revisão da estratégia de transição entre versões legadas e a nova plataforma',
      'Direcionamento sobre maturidade operacional, observabilidade, analytics e suporte',
      'Recomendações para sequenciamento de roadmap, prontidão para internacionalização e estratégia de IA',
      'Apoio consultivo para fortalecer liderança técnica, governança e clareza de execução na fase de escala'
    ],
    technologies: ['C#/.NET', 'React', 'TypeScript', 'MySQL', 'AWS', 'Azure'],
    results: [
      { value: '200+', label: 'Fornecedores usando a plataforma em conformidade' },
      { value: '1.100+', label: 'Marcas vendendo com a etiqueta correta' },
      { value: '400k+', label: 'Modelos de etiquetas desenvolvidos na plataforma' },
      { value: 'Mais claro', label: 'Roadmap de escala e prioridades técnicas' }
    ]
  },
  sicredi: {
    title: 'Sicredi - Plataforma de Relatórios de Investimentos',
    cardTitle: 'Acelerando os Relatórios de Investimentos do Sicredi',
    description:
      'Plataforma web que gera relatórios de desempenho de investimentos para 130.000 cooperados com um clique.',
    image: '/portfolio/sicredi_image.webp',
    detailImage: '/portfolio/sicredi_image.webp',
    tags: ['Fintech', 'Automação de Dados', 'Reporting'],
    about: [
      'O Sicredi precisava entregar relatórios mensais de desempenho em escala, mas o processo manual era lento e inconsistente em formatação e qualidade.',
      'Integramos fontes internas e externas em uma plataforma robusta, capaz de gerar relatórios parametrizáveis com dados e gráficos em um clique.',
      'O novo processo elevou confiabilidade, padronização e apresentação visual, apoiando melhores decisões para equipes internas e clientes.'
    ],
    features: [
      'Geração de relatórios parametrizáveis com um clique',
      'Integração de fontes de dados internas e externas',
      'Templates padronizados com melhor apresentação',
      'Validação automática para maior confiabilidade',
      'Processamento escalável para base massiva de cooperados'
    ],
    technologies: ['Plataforma Web', 'Data Pipelines', 'Data Visualization', 'ETL Automation'],
    results: [
      { value: '15x', label: 'Mais rápido na geração de relatórios' },
      { value: '130k', label: 'Cooperados atendidos' },
      { value: 'Maior', label: 'Consistência e confiabilidade' },
      { value: 'Melhor', label: 'Suporte à decisão para times e clientes' }
    ]
  },
  catalunya: {
    title: 'Catalunya - Análise Jurídica com IA',
    cardTitle: 'Análise Jurídica de Processos Complexos com IA',
    description:
      'Pipeline com agentes de IA para analisar processos jurídicos massivos com mais velocidade, profundidade e consistência.',
    image: '/portfolio/catalunya_logo.webp',
    detailImage: '/portfolio/catalunya_logo.webp',
    tags: ['LegalTech', 'Agentes de IA', 'Automação de Processos'],
    about: [
      'A Catalunya lida com processos com mais de 5.000 páginas cada e múltiplos documentos correlatos. A análise manual era lenta, incompleta e sujeita a erros.',
      'Desenvolvemos um pipeline automatizado com agentes especializados para transcrever, analisar, revisar e resumir informações-chave em relatórios completos.',
      'A solução trouxe grande ganho de produtividade e qualidade, além de abrir uma nova fonte de receita relevante para o grupo.'
    ],
    features: [
      'Pipeline multiagente para fluxos jurídicos complexos',
      'Transcrição, curadoria, revisão e sumarização automáticas',
      'Saída estruturada com relatórios completos e consistentes',
      'Suporte a processos extensos e correlacionados',
      'Escalabilidade para expansão da operação'
    ],
    technologies: ['Agentes de IA', 'Orquestração de LLMs', 'Processamento de Documentos', 'Automação de Workflow'],
    results: [
      { value: '200x', label: 'Mais rápido na análise' },
      { value: 'Maior', label: 'Precisão e profundidade analítica' },
      { value: 'Mais', label: 'Assertividade na tomada de decisão' },
      { value: 'Nova', label: 'Fonte de receita relevante' }
    ]
  },
  'holder-plus': {
    title: 'Holder+ - Infraestrutura de Dados Financeiros',
    cardTitle: 'Powering Holder+ com Data Pipelines Financeiros',
    description:
      'Pipelines e integrações de dados que alimentam a Holder+ com dados de mercado e fundamentos para milhares de usuários.',
    image: '/portfolio/holderplus.webp',
    detailImage: '/portfolio/holderplus.webp',
    imageFit: 'contain',
    tags: ['Fintech', 'Data Pipelines', 'Integrações', 'WealthTech'],
    about: [
      'A Holder+ é uma plataforma de gestão e acompanhamento patrimonial com foco em planejamento financeiro e visão consolidada.',
      'Construímos a infraestrutura de dados da plataforma, integrando grandes provedores financeiros no Brasil para preços históricos de ações e fundos e dados fundamentalistas.',
      'Com isso, a plataforma ganha consistência, atualização e confiabilidade para operar em escala com milhares de usuários.'
    ],
    features: [
      'Pipelines robustos de ingestão, normalização e validação',
      'Integrações com grandes fontes de dados financeiros no Brasil',
      'Cobertura de histórico de preços de ações e fundos',
      'Processamento de fundamentos para análises mais ricas',
      'Camada confiável de entrega para suportar escala'
    ],
    technologies: ['Data Pipelines', 'ETL/ELT', 'Integrações de API', 'Monitoramento de Qualidade de Dados'],
    results: [
      { value: '1000s', label: 'Usuários suportados na plataforma' },
      { value: 'Principais', label: 'Fontes financeiras brasileiras integradas' },
      { value: 'Confiável', label: 'Entrega de dados de preços e fundamentos' },
      { value: 'Escalável', label: 'Infraestrutura para crescimento contínuo' }
    ]
  },
  aawz: {
    title: 'AAWZ - Infraestrutura de Dados para o AAWZ Hub',
    cardTitle: 'Powering AAWZ Hub para Assessores de Investimentos',
    description:
      'Pipelines de dados de títulos públicos em tempo real, EOD e histórico, com fonte oficial do governo, para alimentar o AAWZ Hub.',
    image: '/portfolio/aawz_logo.webp',
    detailImage: '/portfolio/aawz_logo.webp',
    tags: ['Fintech', 'Infraestrutura de Dados', 'Market Data', 'WealthTech'],
    about: [
      'A AAWZ opera um ecossistema B2B para wealths, consultorias e assessorias. O AAWZ Hub consolida carteiras de clientes em um único lugar.',
      'Construímos e mantemos os pipelines de dados de títulos públicos direto das fontes oficiais do governo, com preços em tempo real, EOD, histórico completo, taxas de juros e benchmarks.',
      'Com essa camada gerenciada, a AAWZ elimina preocupações com disponibilidade de fonte, manutenção de conectores e confiabilidade de ingestão. Somos parceiros da operação há mais de 4 anos.'
    ],
    features: [
      'Integração direta com fontes oficiais de dados de títulos públicos',
      'Cobertura de preços em tempo real, EOD e histórico',
      'Ingestão de taxas de juros e benchmarks',
      'Camada de normalização e confiabilidade para serviços downstream',
      'Operação gerenciada para reduzir esforço interno de manutenção'
    ],
    technologies: ['Data Pipelines', 'Integrações de API', 'ETL/ELT', 'Monitoramento de Qualidade de Dados'],
    results: [
      { value: '4+ anos', label: 'Parceria contínua' },
      { value: 'Real-time + EOD', label: 'Cobertura de preços' },
      { value: 'Histórico', label: 'Séries longas para análise' },
      { value: 'Menor', label: 'Carga operacional para o time interno' }
    ]
  },
  boratreinar: {
    title: 'BoraTreinar',
    cardTitle: 'BoraTreinar — Gestão de treinos para personal trainers',
    description:
      'Um aplicativo para personal trainers montarem rotinas, organizarem seus alunos e acompanharem os treinos concluídos.',
    image: '/portfolio/boratreinar.webp',
    detailImage: '/portfolio/boratreinar.webp',
    imageFit: 'contain',
    website: 'https://codevon.com/boratreinar/',
    tags: ['Aplicativo Mobile', 'Fitness', 'Gestão de Alunos'],
    about: [
      'No BoraTreinar, personal trainers montam rotinas com exercícios, séries, repetições e cargas, e distribuem os treinos aos alunos pelo aplicativo.',
      'Os alunos consultam suas rotinas e registram a conclusão de cada treino. O personal acompanha a atividade recente e identifica quem está sem rotina ou sem treinar.'
    ],
    features: [
      'Cadastro e acompanhamento de alunos em um painel',
      'Planejamento de rotinas com exercícios, séries, repetições e cargas',
      'Registro de treinos concluídos pelo aluno',
      'Indicadores de atividade recente para o personal'
    ],
    technologies: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    results: [
      { value: 'iOS e Android', label: 'Disponível na App Store e no Google Play' },
      { value: '2 perfis', label: 'Experiências para personal trainers e alunos' }
    ]
  },
  mercadle: {
    title: 'Mercadle',
    cardTitle: 'Mercadle — Desafio diário sobre empresas da B3',
    description:
      'Um jogo de dedução em que o jogador usa pistas sobre setores e indicadores financeiros para identificar uma empresa da bolsa brasileira.',
    image: '/portfolio/mercadle.webp',
    detailImage: '/portfolio/mercadle.webp',
    website: 'https://codevon-com.github.io/mercadle/',
    tags: ['Aplicativo Web', 'Jogos', 'Dados de Mercado'],
    about: [
      'A cada palpite, o Mercadle mostra como os indicadores da ação escolhida se comparam aos da empresa escondida. As pistas incluem valor de mercado, dividend yield e retorno sobre o patrimônio.',
      'O jogo oferece desafios diários nos modos clássico e difícil, além de um modo de treino livre. O histórico e as sequências de vitórias ficam salvos no navegador.'
    ],
    features: [
      'Busca de empresas por nome ou ticker',
      'Pistas visuais de proximidade para cada indicador',
      'Desafios renovados à meia-noite no horário de Brasília',
      'Compartilhamento do resultado sem revelar a resposta'
    ],
    technologies: ['Vue 3', 'Vue Router', 'Vite', 'GitHub Actions'],
    results: [
      { value: '3 modos', label: 'Clássico, difícil e treino livre' },
      { value: '8 palpites', label: 'Limite de tentativas por rodada' }
    ]
  },
  pixelforge: {
    title: 'PixelForge',
    cardTitle: 'PixelForge — Estúdio de pixel art para jogos',
    description:
      'Um estúdio no navegador para gerar, editar e exportar sprites e folhas de sprites, com controle de transparência, resolução e paleta.',
    image: '/portfolio/pixelforge.webp',
    detailImage: '/portfolio/pixelforge.webp',
    website: 'https://codevon-com.github.io/pixelforge/',
    tags: ['IA Generativa', 'Ferramentas para Jogos', 'Aplicativo Web'],
    about: [
      'O PixelForge reúne geração de arte e edição de pixels em um mesmo fluxo. A geração usa a chave OpenRouter do próprio usuário, e a biblioteca fica no navegador.',
      'É possível abrir a coleção de exemplos, ajustar cores, editar sprites e exportar a arte sem usar a geração por IA.'
    ],
    features: [
      'Geração com opções de resolução, paleta e transparência',
      'Editor de pixels com lápis, borracha, grade e desfazer',
      'Exportação de PNGs, folhas de sprites ou ZIP com atlas',
      'Biblioteca local com importação e exportação de coleções'
    ],
    technologies: ['JavaScript', 'Canvas', 'IndexedDB', 'OpenRouter'],
    results: [
      { value: '16–128 px', label: 'Resoluções nativas dos sprites' },
      { value: '16 sprites', label: 'Coleção de exemplo pronta para editar' }
    ]
  }
} as const;
