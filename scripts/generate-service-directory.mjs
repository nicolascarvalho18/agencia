import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { AREAS } from '../src/dados/servicos.js'

const outputDir = resolve('public/servicos')
const outputFile = resolve(outputDir, 'index.html')
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[char]))

const descriptions = [
  'Planejamento de marketing, conteúdo, mídia, busca orgânica e geração de oportunidades para apoiar a aquisição e o relacionamento com clientes.',
  'Estratégia de marca, design, conteúdo e produção audiovisual para comunicar ofertas com clareza em canais digitais e materiais da empresa.',
  'Sites, aplicativos, sistemas e integrações planejados com base em requisitos, usuários e necessidades reais da operação.',
  'Inteligência artificial, automação, análise e visualização de dados aplicadas a tarefas e decisões que podem ser definidas e avaliadas.',
  'Consultoria, suporte, infraestrutura, segurança e sustentação para ambientes e produtos digitais, conforme escopo acordado.',
]

const relatedLinks = [
  '<a href="/marketing-digital-baixada-santista/">Marketing digital na Baixada Santista</a> · <a href="/social-media-santos/">Social media em Santos</a> · <a href="/gestao-trafego-pago-santos/">Tráfego pago em Santos</a> · <a href="/seo-local-santos/">SEO local em Santos</a>',
  '<a href="/branding-e-design-santos/">Branding e design em Santos</a>',
  '<a href="/criacao-de-sites-santos/">Criação de sites em Santos</a> · <a href="/desenvolvimento-de-software-santos/">Desenvolvimento de software em Santos</a>',
  '<a href="/inteligencia-artificial-sao-paulo/">Inteligência artificial para empresas</a> · <a href="/automacao-whatsapp-empresas/">Automação de WhatsApp em Santos</a>',
  '<a href="/suporte-tecnico-infraestrutura-baixada-santista/">Suporte e infraestrutura na Baixada Santista</a>',
]

const sections = AREAS.map((area, index) => `
  <section class="panel" id="frente-${index + 1}">
    <p class="eyebrow">Frente ${String(index + 1).padStart(2, '0')} · ${area.itens.length} serviços</p>
    <h2>${escapeHtml(area.nome)}</h2>
    <p class="lead">${escapeHtml(descriptions[index])}</p>
    <p>${escapeHtml(area.resumo)}</p>
    <p class="related">Saiba mais: ${relatedLinks[index]}</p>
    <ul class="service-list">${area.itens.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
  </section>`).join('\n')

const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Catálogo de serviços de marketing, design e tecnologia | Ímã</title>
  <meta name="description" content="Explore os 274 serviços da Ímã em marketing e crescimento, design e comunicação, desenvolvimento, inteligência artificial, dados e tecnologia.">
  <link rel="canonical" href="https://vemproima.com.br/servicos/">
  <meta name="theme-color" content="#11163D"><meta property="og:type" content="website">
  <meta property="og:title" content="Catálogo de serviços de marketing, design e tecnologia | Ímã">
  <meta property="og:description" content="Conheça os serviços da Ímã agrupados em cinco frentes de marketing, design e tecnologia.">
  <meta property="og:url" content="https://vemproima.com.br/servicos/">
  <meta property="og:image" content="https://vemproima.com.br/og-ima.png"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Ímã — marketing, design e tecnologia para empresas de São Vicente, Santos, Baixada Santista e São Paulo">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Catálogo de serviços de marketing, design e tecnologia | Ímã"><meta name="twitter:description" content="Explore os 274 serviços da Ímã em cinco frentes de marketing, design e tecnologia."><meta name="twitter:image" content="https://vemproima.com.br/og-ima.png">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': 'https://vemproima.com.br/#organizacao', name: 'Ímã', url: 'https://vemproima.com.br/', email: 'vemproima@outlook.com', telephone: '+55-13-99203-1075', sameAs: ['https://www.instagram.com/vemproima/'] },
      { '@type': 'WebSite', '@id': 'https://vemproima.com.br/#website', url: 'https://vemproima.com.br/', name: 'Ímã | Marketing, design e tecnologia', inLanguage: 'pt-BR', publisher: { '@id': 'https://vemproima.com.br/#organizacao' } },
      { '@type': 'CollectionPage', '@id': 'https://vemproima.com.br/servicos/#pagina', name: 'Catálogo de serviços de marketing, design e tecnologia da Ímã', url: 'https://vemproima.com.br/servicos/', description: 'Explore os 274 serviços da Ímã em marketing, design, desenvolvimento, inteligência artificial, dados e tecnologia.', inLanguage: 'pt-BR', isPartOf: { '@id': 'https://vemproima.com.br/#website' }, publisher: { '@id': 'https://vemproima.com.br/#organizacao' }, breadcrumb: { '@id': 'https://vemproima.com.br/servicos/#breadcrumb' }, mainEntity: { '@type': 'ItemList', numberOfItems: AREAS.reduce((sum, area) => sum + area.itens.length, 0), itemListElement: AREAS.flatMap((area) => area.itens).map((name, index) => ({ '@type': 'ListItem', position: index + 1, name })) } },
      { '@type': 'BreadcrumbList', '@id': 'https://vemproima.com.br/servicos/#breadcrumb', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: 'https://vemproima.com.br/' }, { '@type': 'ListItem', position: 2, name: 'Serviços', item: 'https://vemproima.com.br/servicos/' }] },
    ],
  })}</script>
  <style>
    :root{color-scheme:light;--ink:#101638;--blue:#172cba;--red:#f5332d;--paper:#f3f5f9}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:18px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}a{color:inherit}header,main,footer{width:min(1080px,calc(100% - 40px));margin:auto}header{padding:24px 0;display:flex;justify-content:space-between;align-items:center;font-size:15px;font-weight:700}header a{text-decoration:none}.brand{font-size:24px}main{padding:56px 0 72px}.eyebrow{color:var(--blue);font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}h1,h2{line-height:1.08;letter-spacing:-.035em}h1{max-width:900px;font-size:clamp(42px,8vw,78px);margin:16px 0 24px}h2{font-size:clamp(28px,4vw,44px);margin:0 0 18px}.lead{font-size:clamp(19px,2.5vw,24px);max-width:850px}.intro{max-width:850px}.jump{display:flex;flex-wrap:wrap;gap:10px;margin:30px 0}.jump a{padding:10px 15px;border:1px solid #c9d0e3;border-radius:999px;background:#fff;text-decoration:none;font-size:14px;font-weight:700}.panel{margin-top:28px;padding:clamp(24px,5vw,44px);border:1px solid #dce1ed;border-radius:24px;background:#fff}.related{font-size:15px;font-weight:700}.related a{color:var(--blue)}.service-list{columns:2;column-gap:42px;padding-left:22px}.service-list li{break-inside:avoid;margin:5px 0;font-size:16px}footer{padding:26px 0 48px;border-top:1px solid #dce1ed;font-size:14px}@media(max-width:640px){header,main,footer{width:min(100% - 32px,1080px)}main{padding-top:30px}.service-list{columns:1}}
  </style>
</head>
<body><header><a class="brand" href="/" aria-label="Ímã — página inicial">Ímã.</a><a href="/#servicos">Voltar ao site</a></header>
<main><p class="eyebrow">Marketing · Design · Desenvolvimento · Inteligência · Tecnologia</p>
<h1>Catálogo de serviços de marketing, design e tecnologia</h1>
<div class="intro"><p class="lead">A Ímã reúne <strong>274 serviços em cinco frentes</strong> para empresas que precisam divulgar o negócio, construir uma marca, desenvolver produtos digitais ou cuidar da infraestrutura tecnológica.</p>
<p>Use os atalhos para explorar uma frente. A disponibilidade e o escopo de cada serviço são definidos conforme o projeto, as necessidades da equipe e as tecnologias envolvidas. O catálogo descreve áreas de atuação; não representa resultados, credenciais ou projetos que não tenham sido verificados.</p></div>
<nav class="jump" aria-label="Ir para uma frente de serviços">${AREAS.map((area, index) => `<a href="#frente-${index + 1}">${escapeHtml(area.nome)} · ${area.itens.length}</a>`).join('')}</nav>
${sections}
<section class="panel"><p class="eyebrow">Próximo passo</p><h2>Conte o que sua empresa precisa resolver</h2><p>Se ainda não souber qual serviço escolher, explique o desafio e o resultado esperado. A conversa inicial ajuda a identificar quais frentes podem fazer sentido, e uma proposta detalha entregas e condições.</p><a href="https://wa.me/5513992031075?text=Ol%C3%A1%2C%20vim%20pelo%20cat%C3%A1logo%20de%20servi%C3%A7os%20da%20%C3%8Dm%C3%A3%20e%20quero%20conversar%20sobre%20meu%20projeto." style="display:inline-block;margin:12px 0;padding:14px 22px;border-radius:999px;background:var(--red);color:#fff;text-decoration:none;font-size:15px;font-weight:800">Conversar sobre meu projeto ↗</a></section>
</main><footer><a href="/">Ímã — marketing, design e tecnologia</a> · (13) 99203-1075 · <a href="mailto:vemproima@outlook.com">vemproima@outlook.com</a></footer></body></html>`

await mkdir(outputDir, { recursive: true })
await writeFile(outputFile, html)
console.log(`Generated ${outputFile}: ${AREAS.reduce((sum, area) => sum + area.itens.length, 0)} services`)

