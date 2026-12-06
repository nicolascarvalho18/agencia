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
  'Seguidores que curtem, mas nunca chamam',
  'Anúncio impulsionado que só traz curiosos',
  'Mensagem que chega de madrugada e fica sem resposta',
  'Concorrente aparecendo no Google no seu lugar'
]

export const ETAPAS = [
  { nome: 'Atrair', texto: 'Anúncios, conteúdo e Google colocando o seu negócio na frente de quem tem interesse de verdade.' },
  { nome: 'Converter', texto: 'Criativos, textos e páginas que fazem a pessoa parar, entender o que você vende e clicar para chamar.' },
  { nome: 'Atender', texto: 'Resposta rápida com chatbot e IA, e um funil que não deixa nenhum contato esfriar.' }
]

export const PASSOS = [
  { nome: 'Diagnóstico', texto: 'Uma conversa de 30 minutos para entender o seu negócio e olhar o que você já tem hoje. Sem custo.' },
  { nome: 'Plano', texto: 'Você recebe uma proposta com os serviços certos para o seu momento, metas e valor fechado.' },
  { nome: 'Execução', texto: 'A Ímã coloca tudo no ar: conteúdo, anúncios, site ou chatbot, com você aprovando o que importa.' },
  { nome: 'Resultado', texto: 'Todo mês, um relatório com o que funcionou, o que mudou e o próximo ajuste.' }
]

export const MOTIVOS = [
  { nome: 'Você fala com quem faz', texto: 'A mesma pessoa que planeja as suas campanhas é quem executa e responde as suas mensagens.' },
  { nome: 'Marketing com tecnologia', texto: 'Formação em marketing, inteligência artificial e engenharia de software. Dá para automatizar o que hoje toma o seu tempo.' },
  { nome: 'Relatório com o que importa', texto: 'Quantas pessoas chamaram no WhatsApp e quanto custou cada contato, todo mês.' }
]

export const PERGUNTAS = [
  { p: 'Quanto custa?', r: 'Depende dos serviços e do tamanho do seu negócio. Depois do diagnóstico gratuito você recebe uma proposta com valor mensal fechado, sem surpresas.' },
  { p: 'O dinheiro dos anúncios está incluso?', r: 'Não. A verba dos anúncios é paga direto ao Meta, Google ou TikTok, no seu cartão. Assim você tem controle total do que é investido. A Ímã cobra pela gestão das campanhas.' },
  { p: 'Em quanto tempo vejo resultado?', r: 'Anúncios costumam trazer os primeiros contatos nas primeiras semanas. Redes sociais e SEO são construção: os resultados aparecem de forma consistente a partir do segundo ou terceiro mês.' },
  { p: 'Preciso ter site para começar?', r: 'Não. Dá para começar com Instagram, Google e WhatsApp. Se fizer sentido para o seu negócio, a página ou o site entram depois.' },
  { p: 'Vocês atendem empresas de outras cidades?', r: 'Sim. Todo o atendimento pode ser feito on-line, com reuniões por vídeo e conversa pelo WhatsApp.' },
  { p: 'Tenho que assinar contrato longo?', r: 'O trabalho é mensal, com contrato simples que explica o que está incluído. Os detalhes de prazo ficam combinados na proposta.' }
]

export const FAIXA = [
  'Mais mensagens no WhatsApp', 'Meta Ads', 'Google Ads', 'Reels que prendem', 'Landing pages',
  'Chatbot com IA', 'SEO local', 'Funis de venda', 'Remarketing', 'TikTok Ads'
]

export const DIAGNOSTICO = {
  perguntas: [
    {
      campo: 'negocio',
      titulo: 'Qual é o seu tipo de negócio?',
      opcoes: [
        ['loja', 'Comércio ou loja física'],
        ['clinica', 'Clínica ou consultório'],
        ['restaurante', 'Restaurante ou delivery'],
        ['servico', 'Prestador de serviço'],
        ['online', 'Loja online']
      ]
    },
    {
      campo: 'momento',
      titulo: 'Como está o seu marketing hoje?',
      opcoes: [
        ['zero', 'Começando do zero no digital'],
        ['parado', 'Tenho redes, mas posto sem constância'],
        ['naovende', 'Posto, mas não vira venda'],
        ['escalar', 'Já vendo e quero crescer mais']
      ]
    },
    {
      campo: 'objetivo',
      titulo: 'O que você mais quer agora?',
      opcoes: [
        ['google', 'Ser encontrado no Google'],
        ['whatsapp', 'Receber mais mensagens no WhatsApp'],
        ['marca', 'Ter uma marca mais profissional'],
        ['automatizar', 'Automatizar o atendimento']
      ]
    }
  ],
  areasPorObjetivo: {
    google: ['SEO e presença no Google', 'Sites e landing pages'],
    whatsapp: ['Tráfego pago', 'Automação e inteligência artificial'],
    marca: ['Marca e criativos', 'Redes sociais e influência'],
    automatizar: ['Automação e inteligência artificial', 'Funis e geração de leads']
  },
  areaPorNegocio: {
    loja: 'SEO e presença no Google',
    clinica: 'SEO e presença no Google',
    restaurante: 'Vídeo e conteúdo',
    servico: 'Redes sociais e influência',
    online: 'Sites e landing pages'
  },
  pacotePorMomento: {
    zero: ['Presença', 'Primeiro é preciso aparecer com constância e passar confiança. Com a base pronta, os anúncios rendem muito mais.'],
    parado: ['Presença', 'Você já tem o canal. Falta frequência e estratégia para o perfil trabalhar por você.'],
    naovende: ['Crescimento', 'O conteúdo existe, mas não chega em quem compra. Anúncios bem feitos levam as pessoas certas até o seu WhatsApp.'],
    escalar: ['Escala', 'Você já vende. Agora vale automatizar o atendimento e organizar o funil para crescer sem perder clientes no caminho.']
  }
}
