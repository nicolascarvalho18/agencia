const AREAS_ORIGINAIS = [
  {
    "nome": "Tráfego pago",
    "resumo": "Anúncios que colocam o seu negócio na frente de quem está pronto para comprar.",
    "itens": [
      "Tráfego Pago",
      "Gestão de Meta Ads",
      "Gestão de Google Ads",
      "Gestão de TikTok Ads",
      "Gestão de LinkedIn Ads",
      "Gestão de YouTube Ads",
      "Campanhas para WhatsApp",
      "Campanhas de Geração de Leads",
      "Remarketing",
      "Estratégia de Remarketing",
      "Planejamento de Mídia",
      "Otimização de Campanhas",
      "Testes A/B",
      "Criação de Criativos para Anúncios"
    ]
  },
  {
    "nome": "Redes sociais e influência",
    "resumo": "Perfil ativo, conteúdo que prende e seguidores que viram clientes.",
    "itens": [
      "Gestão de Redes Sociais",
      "Social Media",
      "Gestão de Instagram",
      "Gestão de Facebook",
      "Gestão de TikTok",
      "Gestão de LinkedIn",
      "Planejamento de Conteúdo",
      "Calendário Editorial",
      "Criação de Posts",
      "Criação de Carrosséis",
      "Criação de Stories",
      "Criação de Reels",
      "Copywriting",
      "Criação de Legendas",
      "Community Management",
      "Gestão de Comentários e Mensagens",
      "Estratégia de Crescimento Orgânico",
      "Marketing de Influência",
      "Campanhas com Influenciadores",
      "Conteúdo UGC"
    ]
  },
  {
    "nome": "Funis e geração de leads",
    "resumo": "Do primeiro clique até a venda, sem deixar contato esfriar.",
    "itens": [
      "Funis de Marketing",
      "Funis de Vendas",
      "Geração de Leads",
      "Inbound Marketing",
      "E-mail Marketing",
      "Criação de Newsletter",
      "Automação de E-mails",
      "CRM",
      "Implantação de CRM",
      "Lançamentos Digitais",
      "Criação de VSL",
      "Gestão de Campanhas Promocionais"
    ]
  },
  {
    "nome": "Sites e landing pages",
    "resumo": "Páginas rápidas, feitas para transformar visita em mensagem e venda.",
    "itens": [
      "Landing Pages",
      "Criação de Páginas de Vendas",
      "Criação de Sites",
      "Sites Institucionais",
      "Lojas Virtuais",
      "E-commerce",
      "Catálogos Digitais",
      "Blogs",
      "UX/UI Design",
      "Prototipação no Figma",
      "CRO — Otimização de Conversão",
      "Manutenção de Sites"
    ]
  },
  {
    "nome": "Automação e inteligência artificial",
    "resumo": "Atendimento que responde na hora, até de madrugada, sem perder cliente.",
    "itens": [
      "Chatbots",
      "Atendimento Automatizado",
      "Agentes de Inteligência Artificial",
      "Automação de WhatsApp",
      "Integração de IA com WhatsApp",
      "Automação de Marketing",
      "Automação Comercial",
      "Automação com n8n",
      "Integração entre Sistemas"
    ]
  },
  {
    "nome": "SEO e presença no Google",
    "resumo": "Seu negócio aparecendo quando alguém procura pelo que você vende.",
    "itens": [
      "SEO",
      "SEO para Google",
      "SEO Local",
      "SEO para E-commerce",
      "SEO para YouTube",
      "Pesquisa de Palavras-chave",
      "Auditoria SEO",
      "Marketing de Conteúdo",
      "Artigos para Blog",
      "Marketing Local",
      "Otimização do Google Business Profile",
      "Gestão do Google Maps",
      "Gestão de Avaliações",
      "Gestão de Reputação Digital"
    ]
  },
  {
    "nome": "Marca e criativos",
    "resumo": "Uma marca que se destaca no feed e é lembrada.",
    "itens": [
      "Branding",
      "Rebranding",
      "Naming",
      "Posicionamento de Marca",
      "Criação de Logotipo",
      "Identidade Visual",
      "Manual da Marca",
      "Brandbook",
      "Direção de Arte",
      "Design Gráfico",
      "Design para Redes Sociais",
      "Banners",
      "E-books",
      "Infográficos"
    ]
  },
  {
    "nome": "Vídeo e conteúdo",
    "resumo": "Vídeos curtos e imagens que param o dedo de quem está rolando a tela.",
    "itens": [
      "Produção de Reels, Shorts e TikToks",
      "Roteiros para Vídeos",
      "Edição de Vídeos",
      "Produção de Vídeos",
      "Vídeos Publicitários",
      "Motion Graphics",
      "Animações",
      "Produção de Conteúdo",
      "Fotografia de Produtos"
    ]
  },
  {
    "nome": "Estratégia e consultoria",
    "resumo": "Um plano claro do que fazer, para quem e em que ordem.",
    "itens": [
      "Estratégia de Marketing",
      "Planejamento de Marketing",
      "Consultoria de Marketing Digital",
      "Pesquisa de Mercado",
      "Análise de Concorrentes",
      "Definição de Público-alvo",
      "Criação de Personas",
      "Jornada do Cliente",
      "Estratégia de Growth",
      "Estratégias de Aquisição de Clientes",
      "Estratégias de Retenção e Fidelização",
      "Prospecção Digital",
      "Marketing B2B",
      "Marketing B2C"
    ]
  },
  {
    "nome": "Dados e resultados",
    "resumo": "Números confiáveis para saber exatamente o que dá retorno.",
    "itens": [
      "Google Analytics",
      "Google Tag Manager",
      "Meta Pixel",
      "Configuração de Conversões",
      "Dashboards de Marketing",
      "Relatórios de Performance",
      "Análise de ROI e ROAS"
    ]
  }
]

const AGRUPAR = (...indices) => indices.flatMap((i) => AREAS_ORIGINAIS[i].itens)

function unicos(itens) {
  const chaves = new Set()
  return itens.filter((item) => {
    const chave = item.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').replace(/[^a-z0-9]+/g, ' ').trim()
    if (chaves.has(chave)) return false
    chaves.add(chave)
    return true
  })
}

export const AREAS = [
  {
    nome: 'Ímã Growth — Marketing e crescimento',
    resumo: 'Estratégia, mídia, conteúdo e aquisição para atrair clientes e apoiar o crescimento do negócio.',
    termos: ['marketing', 'crescimento', 'anúncios', 'mídia', 'social media', 'vendas', 'leads', 'google'],
    itens: unicos([
      ...AGRUPAR(0, 1, 2, 5, 8),
      'Marketing Digital', 'Tráfego Pago', 'Gestão de Redes Sociais', 'Social Media', 'Marketing de Influência',
      'Inbound Marketing', 'Outbound Marketing', 'Growth Marketing', 'Funis de Vendas', 'Geração de Leads',
      'SEO Local', 'Google Business Profile', 'Copywriting', 'Marketing B2B e B2C', 'Planejamento Estratégico',
      'Gestão de Campanhas', 'Análise de Mercado', 'Inteligência Competitiva', 'Marketing de Conteúdo',
      'Gestão de Reputação Digital', 'Estratégia de Marca', 'Pesquisa de Palavras-chave',
    ]),
  },
  {
    nome: 'Ímã Creative — Design e comunicação',
    resumo: 'Marcas, interfaces e conteúdo visual com intenção, consistência e clareza.',
    termos: ['design', 'branding', 'marca', 'identidade visual', 'criativos', 'vídeo', 'conteúdo', 'ux', 'ui'],
    itens: unicos([
      ...AGRUPAR(6, 7),
      'Branding', 'Rebranding', 'Naming', 'Identidade Visual', 'Criação de Logotipos', 'Brandbook',
      'Direção de Arte', 'Direção Criativa', 'Design Gráfico', 'Design Editorial', 'Design de Embalagens',
      'Comunicação Visual', 'Design Publicitário', 'Design para Redes Sociais', 'Apresentações Corporativas',
      'Papelaria Empresarial', 'Produção Audiovisual', 'Motion Design', 'UX/UI Design', 'Product Design',
      'UX Research', 'Prototipação', 'Prototipação no Figma', 'Design System', 'Design de Interfaces', 'Acessibilidade Digital',
      'Edição de Vídeos', 'Fotografia de Produtos', 'Ilustração',
    ]),
  },
  {
    nome: 'Ímã Development — Engenharia e produtos digitais',
    resumo: 'Sites, aplicativos, sistemas e integrações construídos para resolver necessidades reais.',
    termos: ['software', 'desenvolvimento', 'programação', 'site', 'aplicativo', 'sistema', 'saas', 'produto digital'],
    itens: unicos([
      ...AGRUPAR(3).filter((item) => !['UX/UI Design', 'Prototipação no Figma'].includes(item)),
      'Desenvolvimento de Sites Institucionais', 'Landing Pages', 'Portais Corporativos', 'Aplicações Web',
      'Desenvolvimento Front-end', 'Desenvolvimento Back-end', 'Desenvolvimento Full Stack',
      'Desenvolvimento de Aplicativos Android', 'Desenvolvimento de Aplicativos iOS', 'Aplicativos Multiplataforma',
      'Desenvolvimento Flutter', 'Desenvolvimento React Native', 'Publicação na Google Play',
      'Publicação na App Store', 'Desenvolvimento de Sistemas Personalizados', 'Plataformas SaaS', 'Sistemas ERP',
      'Sistemas CRM', 'Sistemas Financeiros', 'Sistemas de Gestão Empresarial', 'Sistemas de Estoque',
      'Sistemas Educacionais', 'Sistemas de Atendimento', 'Sistemas de Chamados', 'Sistemas de Agendamento',
      'Sistemas de Logística', 'Sistemas para Condomínios', 'Sistemas para Clínicas', 'Desenvolvimento de Marketplaces',
      'Desenvolvimento de E-commerce', 'Integração com Meios de Pagamento', 'Integração PIX', 'Desenvolvimento de APIs REST',
      'Desenvolvimento de APIs GraphQL', 'Arquitetura de Software',
      'Modernização de Sistemas Legados', 'Desenvolvimento de MVP', 'Engenharia de Requisitos',
      'Documentação Técnica', 'Quality Assurance', 'Testes Automatizados', 'Testes de Integração', 'Testes End-to-end',
    ]),
  },
  {
    nome: 'Ímã Intelligence — Inteligência artificial e dados',
    resumo: 'Automação, IA e dados aplicados a tarefas e decisões do dia a dia.',
    termos: ['inteligência artificial', 'ia', 'chatbot', 'automação', 'dados', 'analytics', 'bi', 'dashboard'],
    itens: unicos([
      ...AGRUPAR(4, 9),
      'Desenvolvimento de Agentes de IA', 'Assistentes Virtuais', 'Chatbots Inteligentes', 'Automação de WhatsApp',
      'Automação com Make', 'Automação de Processos Empresariais', 'Automação Financeira',
      'Integração de Inteligência Artificial', 'Integração com Modelos de Linguagem', 'Sistemas RAG',
      'Processamento Inteligente de Documentos', 'Visão Computacional', 'Classificação Automática de Informações',
      'Business Intelligence', 'Power BI', 'Looker Studio', 'Engenharia de Dados', 'Dashboards Corporativos',
      'Modelagem de Dados', 'Relatórios Automatizados', 'Análise de Indicadores', 'Consultoria em Inteligência Artificial',
    ]),
  },
  {
    nome: 'Ímã Technology — Infraestrutura, segurança e sustentação',
    resumo: 'Infraestrutura e suporte para manter sistemas, ambientes e equipes funcionando.',
    termos: ['tecnologia', 'ti', 'infraestrutura', 'segurança', 'cibersegurança', 'suporte', 'cloud', 'nuvem', 'manutenção'],
    itens: unicos([
      'Consultoria de TI', 'Suporte Técnico Remoto', 'Help Desk', 'Service Desk', 'Suporte N1 e N2',
      'Terceirização de TI', 'Gestão de Ativos', 'Inventário Tecnológico', 'Administração de Servidores',
      'Administração Linux', 'Administração Windows Server', 'Active Directory', 'Microsoft 365', 'Google Workspace',
      'Redes Corporativas', 'Cloud Computing', 'AWS', 'Microsoft Azure', 'Google Cloud', 'DevOps', 'DevSecOps',
      'Docker', 'Kubernetes', 'Terraform', 'Pipelines CI/CD', 'Observabilidade', 'Monitoramento de Infraestrutura',
      'Gestão de Bancos de Dados', 'Hospedagem de Aplicações', 'Gestão de Domínios', 'Certificados SSL/TLS',
      'Backup e Recuperação', 'Cibersegurança', 'Segurança de Aplicações', 'Segurança de APIs', 'Segurança em Nuvem',
      'Gestão de Vulnerabilidades', 'Pentest Autorizado', 'Configuração de Firewall', 'Configuração de VPN',
      'Gestão de Identidades e Acessos', 'Implantação de SIEM', 'Implantação de Wazuh', 'Consultoria SOC',
      'Segurança de Endpoints', 'Apoio Técnico à LGPD', 'Manutenção de Aplicativos Android e iOS',
      'Manutenção de Sistemas', 'Manutenção de Plataformas SaaS', 'Correção de Bugs', 'Refatoração de Código',
      'Atualização de Dependências', 'Atualizações de Segurança', 'Manutenção Preventiva', 'Manutenção Corretiva',
      'Manutenção Evolutiva', 'Sustentação de Software', 'Suporte Pós-publicação', 'Planos Mensais de Manutenção',
    ]),
  },
]
