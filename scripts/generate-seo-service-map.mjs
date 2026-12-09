import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { AREAS } from '../src/dados/servicos.js'

const slugPages = {
  Growth: '/marketing-digital-baixada-santista/',
  Creative: '/branding-e-design-santos/',
  Development: '/criacao-de-sites-santos/',
  Intelligence: '/inteligencia-artificial-sao-paulo/',
  Technology: '/suporte-tecnico-infraestrutura-baixada-santista/',
}

const areaKey = (name) => name.includes('Growth') ? 'Growth'
  : name.includes('Creative') ? 'Creative'
    : name.includes('Development') ? 'Development'
      : name.includes('Intelligence') ? 'Intelligence' : 'Technology'

const clusters = [
  ['mídia paga e aquisição', /tráfego|ads|anúncio|campanha|remarketing|mídia paga|geração de leads/i, '/gestao-trafego-pago-santos/'],
  ['redes sociais e conteúdo', /social media|redes sociais|instagram|facebook|tiktok|linkedin|posts|carross|stories|reels|legendas|community|influên|ugc|copywriting|conteúdo/i, '/social-media-santos/'],
  ['SEO e busca', /seo|palavras-chave|google business|google maps|avaliaç|reputação digital|artigos para blog|marketing local/i, '/seo-local-santos/'],
  ['sites e conversão', /site|landing|página de venda|e-commerce|loja virtual|catálogo digital|blog|ux\/ui|prototipa|cro|product design|design system/i, '/criacao-de-sites-santos/'],
  ['marca e design', /branding|rebranding|naming|marca|logotipo|identidade visual|brandbook|direção de arte|design gráfico|design editorial|embalagem|comunicação visual|papelaria|ilustração/i, '/branding-e-design-santos/'],
  ['automação e IA', /automação|chatbot|agente|inteligência artificial|\bia\b|assistente virtual|modelo de linguagem|\brag\b|visão computacional|processamento inteligente/i, '/automacao-whatsapp-empresas/'],
  ['software e sistemas', /desenvolvimento|aplicativo|sistema|software|api|saas|erp|crm|marketplace|flutter|react native|mvp|arquitetura|requisitos|quality assurance|testes automatizados|programação/i, '/desenvolvimento-de-software-santos/'],
  ['dados e mensuração', /analytics|tag manager|pixel|conversões|dashboard|relatório|roi|roas|business intelligence|\bpower bi\b|looker|engenharia de dados|indicadores|modelagem de dados/i, '/servicos/#frente-5'],
  ['estratégia e consultoria', /estratégia|planejamento|consultoria|pesquisa|análise|público-alvo|personas|jornada|growth|aquisição|retenção|prospecção|marketing b2b|marketing b2c/i, '/marketing-digital-baixada-santista/'],
  ['infraestrutura e segurança', /suporte|help desk|service desk|terceirização de ti|ativos|inventário|servidor|linux|windows|active directory|microsoft 365|google workspace|redes corporativas|cloud|aws|azure|google cloud|devops|docker|kubernetes|terraform|ci\/cd|observabilidade|monitoramento|banco de dados|hospedagem|domínios|ssl|backup|cibersegurança|segurança|vulnerabilidades|pentest|firewall|vpn|identidades|siem|wazuh|soc|endpoint|lgpd|manutenção|sustentação|bugs|refatoração|dependências/i, '/suporte-tecnico-infraestrutura-baixada-santista/'],
]

const directPriority = /marketing digital|tráfego pago|social media|gestão de redes sociais|seo local|seo para google|criação de sites|landing pages|branding|identidade visual|desenvolvimento de sistemas personalizados|desenvolvimento de software|automação de whatsapp|chatbots|agentes de inteligência artificial|consultoria em inteligência artificial|suporte técnico remoto|cibersegurança|consultoria de marketing digital/i
const researchIntent = /estratégia|planejamento|pesquisa|análise|definição|jornada|auditoria|consultoria|otimização|avaliação/i
const toolIntent = /\b(aws|azure|docker|kubernetes|terraform|flutter|react native|power bi|look(er)? studio|n8n|make|wazuh|siem|soc|microsoft 365|google workspace|linux|windows server)\b/i
const localHigh = /marketing digital|tráfego|social media|redes sociais|seo|google business|marketing local|geração de leads|branding/i

function classify(service, area) {
  const key = areaKey(area.nome)
  const cluster = clusters.find(([, pattern]) => pattern.test(service))
  const hasDistinctLanding = directPriority.test(service)
  const specializedTool = toolIntent.test(service)
  const intention = toolIntent.test(service)
    ? 'Pesquisa técnica e comparação de implementação'
    : researchIntent.test(service)
      ? 'Avaliação comercial e planejamento'
      : 'Comercial: contratação ou orçamento'
  const priority = hasDistinctLanding ? 'Alta' : specializedTool ? 'Nicho' : 'Média'
  const conversion = hasDistinctLanding ? 'Alta: serviço principal com CTA direto'
    : specializedTool ? 'Baixa a média: precisa de escopo e contexto'
      : 'Média: converter por pacote ou solução relacionada'
  const local = localHigh.test(service) ? 'Alta: intenção regional costuma agregar contexto'
    : key === 'Technology' ? 'Baixa: oferta tende a ser remota; regionalizar só se a operação for local'
      : key === 'Growth' ? 'Alta: proximidade e mercado local influenciam a oferta'
        : 'Média: atende região, mas a cidade não muda a intenção central'
  const destination = cluster?.[2] ?? slugPages[key]
  const pageDecision = hasDistinctLanding
    ? 'Manter na página comercial existente; não criar página individual adicional'
    : `Agrupar na página de cluster ${destination}; não criar URL individual`

  return [service, area.nome, intention, priority, conversion, cluster?.[0] ?? 'solução complementar', local, destination, pageDecision]
}

const csvCell = (value) => `"${String(value).replaceAll('"', '""')}"`
const headers = ['servico', 'frente', 'intencao_busca_estimada', 'prioridade_comercial_estimada', 'potencial_conversao_estimado', 'cluster_de_sobreposicao', 'adequacao_regional_estimada', 'pagina_de_destino', 'decisao_de_pagina']
const rows = AREAS.flatMap((area) => area.itens.map((service) => classify(service, area)))
const csv = [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n'

await writeFile(resolve('SEO-SERVICE-MAP.csv'), `\uFEFF${csv}`)
console.log(`Mapa de SEO gerado: ${rows.length} serviços classificados em ${AREAS.length} frentes.`)

