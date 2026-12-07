export const PACOTES = [
  {
    nome: 'Presença',
    para: 'Para quem precisa aparecer com constância e passar confiança.',
    itens: [
      'Gestão de Instagram e Facebook',
      '12 posts por mês entre feed, carrosséis e stories',
      'Legendas e calendário editorial',
      'Otimização do Perfil da Empresa no Google',
      'Relatório mensal'
    ]
  },
  {
    nome: 'Crescimento',
    destaque: 'Recomendado para vender mais',
    para: 'Para quem quer transformar redes sociais em pedidos e mensagens.',
    itens: [
      'Tudo do Presença',
      'Tráfego pago no Meta Ads ou Google Ads',
      'Criativos para anúncios',
      'Campanhas para WhatsApp e geração de leads',
      'Pixel e conversões configurados',
      'Reunião mensal de resultados'
    ]
  },
  {
    nome: 'Escala',
    para: 'Para quem já vende e quer automatizar e crescer com previsibilidade.',
    itens: [
      'Tudo do Crescimento',
      'Landing page de vendas',
      'Chatbot com IA no WhatsApp',
      'CRM e funil de vendas',
      'Dashboard de resultados em tempo real'
    ]
  }
]

export const DORES = [
  'Uma marca que ainda não mostra o valor do que a empresa entrega',
  'Campanhas e conteúdo sem um caminho claro até o cliente',
  'Tarefas manuais que tomam tempo da equipe',
  'Sistemas e infraestrutura que limitam o próximo passo'
]

export const ETAPAS = [
  { nome: 'Entender', texto: 'O contexto da empresa, as pessoas envolvidas e o problema que precisa ser resolvido.' },
  { nome: 'Desenhar', texto: 'Uma direção clara para a marca, a experiência, o produto ou a operação.' },
  { nome: 'Construir', texto: 'As entregas acordadas com acompanhamento e conversa direta ao longo do trabalho.' }
]

export const PASSOS = [
  { nome: 'Contexto', texto: 'Uma conversa para entender a empresa, os objetivos e o que já existe.' },
  { nome: 'Escopo', texto: 'Uma proposta define entregas, responsabilidades, etapas e investimento antes do início.' },
  { nome: 'Execução', texto: 'A equipe realiza o trabalho combinado, com pontos de contato para decisões e aprovações.' },
  { nome: 'Acompanhamento', texto: 'As próximas etapas são alinhadas conforme o escopo e a evolução do projeto.' }
]

export const MOTIVOS = [
  { nome: 'Você fala com quem faz', texto: 'A mesma pessoa que planeja as suas campanhas é quem executa e responde as suas mensagens.' },
  { nome: 'Marketing com tecnologia', texto: 'Formação em marketing, inteligência artificial e engenharia de software. Dá para automatizar o que hoje toma o seu tempo.' },
  { nome: 'Relatório com o que importa', texto: 'Quantas pessoas chamaram no WhatsApp e quanto custou cada contato, todo mês.' }
]

export const PERGUNTAS = [
  { p: 'Como é definido o investimento?', r: 'O investimento depende das entregas, do escopo e do prazo. A proposta descreve o que está incluído antes do início do trabalho.' },
  { p: 'A verba de anúncios está incluída?', r: 'Quando o projeto envolve mídia paga, a verba é combinada separadamente e paga à plataforma de anúncios. A proposta esclarece os custos de gestão e de mídia.' },
  { p: 'Qual é o prazo de um projeto?', r: 'O prazo depende do escopo, das integrações e das aprovações necessárias. As etapas e datas são alinhadas na proposta.' },
  { p: 'Posso contratar só uma entrega?', r: 'Sim. Você pode conversar sobre um serviço específico ou combinar várias frentes, conforme a necessidade do projeto.' },
  { p: 'Vocês atendem empresas de outras cidades?', r: 'Sim. A Ímã está na Baixada Santista e pode atender projetos remotamente em outras regiões.' },
  { p: 'Como funciona a contratação?', r: 'Antes do início, a proposta define escopo, entregas, responsabilidades, investimento e condições do trabalho.' },
  { p: 'Vocês desenvolvem aplicativos e sistemas?', r: 'Sim. A Ímã pode desenvolver sites, aplicativos, sistemas e integrações sob proposta, conforme os requisitos e o escopo definido.' },
  { p: 'Como funciona a manutenção de um sistema?', r: 'A sustentação é definida conforme as necessidades do produto e descrita na proposta, incluindo as entregas e responsabilidades acordadas.' },
  { p: 'Quem fica com o código-fonte do projeto?', r: 'Os direitos, acessos e entregáveis são definidos no contrato e na proposta de cada projeto.' }
]

export const FAIXA = [
  'Marketing e crescimento', 'Branding e design', 'Desenvolvimento de software', 'Aplicativos e sistemas',
  'Inteligência artificial', 'Automação de processos', 'Dados e indicadores', 'Infraestrutura e segurança'
]

export const DIAGNOSTICO = {
  perguntas: [
    {
      campo: 'negocio',
      titulo: 'O que melhor descreve a sua empresa?',
      opcoes: [
        ['comercio', 'Comércio ou negócio local'],
        ['servicos', 'Empresa de serviços'],
        ['saude', 'Clínica ou negócio de saúde'],
        ['digital', 'Produto digital ou software'],
        ['operacao', 'Empresa com operação ou equipe interna']
      ]
    },
    {
      campo: 'momento',
      titulo: 'Em que momento está o projeto?',
      opcoes: [
        ['ideia', 'Ainda estou definindo a ideia'],
        ['inicio', 'Quero tirar do papel'],
        ['evolucao', 'Já existe e precisa evoluir'],
        ['escala', 'Precisa acompanhar o crescimento']
      ]
    },
    {
      campo: 'objetivo',
      titulo: 'Qual é a prioridade principal?',
      opcoes: [
        ['growth', 'Atrair clientes e crescer'],
        ['creative', 'Fortalecer a marca e a comunicação'],
        ['development', 'Criar um site, aplicativo ou sistema'],
        ['intelligence', 'Aplicar IA, automação ou dados'],
        ['technology', 'Cuidar de infraestrutura, segurança ou suporte']
      ]
    }
  ],
  areasPorObjetivo: {
    growth: ['Ímã Growth — Marketing e crescimento'],
    creative: ['Ímã Creative — Design e comunicação'],
    development: ['Ímã Development — Engenharia e produtos digitais'],
    intelligence: ['Ímã Intelligence — Inteligência artificial e dados'],
    technology: ['Ímã Technology — Infraestrutura, segurança e sustentação']
  },
  areaPorNegocio: {
    comercio: 'Ímã Growth — Marketing e crescimento',
    servicos: 'Ímã Growth — Marketing e crescimento',
    saude: 'Ímã Creative — Design e comunicação',
    digital: 'Ímã Development — Engenharia e produtos digitais',
    operacao: 'Ímã Technology — Infraestrutura, segurança e sustentação'
  }
}
