import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { AREAS } from '../src/dados/servicos.js'
import { CONTATO, WHATSAPP, linkWhats } from '../src/dados/contato.js'

test('o catálogo mantém cinco verticais e exatamente 274 serviços únicos', () => {
  const servicos = AREAS.flatMap((area) => area.itens)
  assert.equal(AREAS.length, 5)
  assert.equal(servicos.length, 274)
  assert.equal(new Set(servicos).size, 274)
  assert.ok(AREAS.every((area) => area.nome.startsWith('Ímã ')))
  const snapshot = JSON.stringify(AREAS.map(({ nome, itens }) => ({ nome, itens })))
  assert.equal(createHash('sha256').update(snapshot).digest('hex'), '66f952ca341f5afd5e5266191dbbd949b99c2f1cf209536d0f6e458f22c19626')
})

test('o formulário aponta para o número de WhatsApp oficial e codifica a mensagem', () => {
  assert.equal(WHATSAPP, '5513992031075')
  assert.match(CONTATO.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/)
  const url = new URL(linkWhats('Olá & projeto = Ímã'))
  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.pathname, '/5513992031075')
  assert.equal(url.searchParams.get('text'), 'Olá & projeto = Ímã')
})

test('a CSP de build não contém origens externas ou eval', async () => {
  const { readFile } = await import('node:fs/promises')
  const config = await readFile(new URL('../vite.config.js', import.meta.url), 'utf8')
  assert.match(config, /script-src 'self'/)
  assert.doesNotMatch(config, /unsafe-eval|https?:\/\/[^'\s]*/)
})

test('as dez páginas de serviço têm canonical, título próprio e dados estruturados válidos', async () => {
  const { readFile } = await import('node:fs/promises')
  const slugs = [
    'marketing-digital-baixada-santista',
    'social-media-santos',
    'gestao-trafego-pago-santos',
    'seo-local-santos',
    'criacao-de-sites-santos',
    'automacao-whatsapp-empresas',
    'desenvolvimento-de-software-santos',
    'inteligencia-artificial-sao-paulo',
    'branding-e-design-santos',
    'suporte-tecnico-infraestrutura-baixada-santista'
  ]
  const titles = []

  for (const slug of slugs) {
    const html = await readFile(new URL(`../public/${slug}/index.html`, import.meta.url), 'utf8')
    const title = html.match(/<title>(.*?)<\/title>/)?.[1]
    const canonical = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1]
    const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]

    assert.ok(title, `${slug}: título`)
    assert.ok(html.includes('<h1>'), `${slug}: heading principal`)
    assert.ok(html.includes('name="description"'), `${slug}: descrição`)
    assert.equal(canonical, `https://vemproima.com.br/${slug}/`)
    const graph = JSON.parse(jsonLd)['@graph']
    assert.ok(graph.some((node) => node['@type'] === 'Service'), `${slug}: schema de serviço`)
    assert.ok(graph.some((node) => node['@type'] === 'Organization'), `${slug}: schema da organização`)
    assert.ok(graph.some((node) => node['@type'] === 'BreadcrumbList'), `${slug}: breadcrumb estruturado`)
    assert.ok(html.includes('property="og:image"'), `${slug}: imagem Open Graph`)
    assert.ok(html.includes('name="twitter:card"'), `${slug}: card do Twitter`)
    assert.ok(html.includes('wa.me/5513992031075'), `${slug}: contato comercial`)
    titles.push(title)
  }

  assert.equal(new Set(titles).size, slugs.length)
})

test('robots e sitemap listam a página inicial e as dez páginas de serviço', async () => {
  const { readFile } = await import('node:fs/promises')
  const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
  const robots = await readFile(new URL('../public/robots.txt', import.meta.url), 'utf8')
  const slugs = [
    'marketing-digital-baixada-santista',
    'social-media-santos',
    'gestao-trafego-pago-santos',
    'seo-local-santos',
    'criacao-de-sites-santos',
    'automacao-whatsapp-empresas',
    'desenvolvimento-de-software-santos',
    'inteligencia-artificial-sao-paulo',
    'branding-e-design-santos',
    'suporte-tecnico-infraestrutura-baixada-santista'
  ]

  assert.ok(robots.includes('Sitemap: https://vemproima.com.br/sitemap.xml'))
  assert.ok(sitemap.includes('<loc>https://vemproima.com.br/</loc>'))
  assert.ok(sitemap.includes('<loc>https://vemproima.com.br/servicos/</loc>'))
  for (const slug of slugs) assert.ok(sitemap.includes(`<loc>https://vemproima.com.br/${slug}/</loc>`))
})

test('o catálogo HTML indexável inclui os 274 serviços visíveis no catálogo interativo', async () => {
  const { readFile } = await import('node:fs/promises')
  const html = await readFile(new URL('../public/servicos/index.html', import.meta.url), 'utf8')
  const servicos = AREAS.flatMap((area) => area.itens)

  assert.equal(servicos.length, 274)
  assert.ok(html.includes('<h1>Catálogo de serviços de marketing, design e tecnologia</h1>'))
  const jsonLd = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1])
  const catalog = jsonLd['@graph'].find((node) => node['@type'] === 'CollectionPage')
  assert.equal(catalog.mainEntity.numberOfItems, servicos.length)
  assert.equal(catalog.mainEntity.itemListElement.length, servicos.length)
  for (const servico of servicos) assert.ok(html.includes(`<li>${servico}</li>`), `serviço ausente do catálogo HTML: ${servico}`)
})

test('a página inicial-fonte mantém metadados alinhados para a pré-renderização', async () => {
  const { readFile } = await import('node:fs/promises')
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
  const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]
  const graph = JSON.parse(jsonLd)['@graph']

  assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], 'https://vemproima.com.br/')
  assert.ok(html.includes('<div id="app"></div>'))
  assert.ok(html.includes('property="og:image"'))
  assert.ok(graph.some((node) => node['@type'] === 'Organization'))
  assert.ok(graph.some((node) => node['@type'] === 'WebSite'))
  assert.ok(!graph.some((node) => node['@type'] === 'ProfessionalService' || node['@type'] === 'LocalBusiness'))
  assert.ok(graph.some((node) => node['@type'] === 'WebPage'))
})

test('todas as rotas do sitemap usam o host canônico e não se repetem', async () => {
  const { readFile } = await import('node:fs/promises')
  const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url)

  assert.equal(urls.length, 12)
  assert.equal(new Set(urls).size, urls.length)
  assert.ok(urls.every((url) => url.startsWith('https://vemproima.com.br/')))
  assert.ok(!urls.some((url) => url.includes('www.')))
})

test('o build inicial contém HTML pré-renderizado com conteúdo editorial e chamadas comerciais', async () => {
  const { readFile } = await import('node:fs/promises')
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')

  assert.ok(html.length > 80_000, 'a aplicação Vue deve estar renderizada no HTML entregue')
  assert.match(html, /<h1[^>]*aria-label="Criatividade que atrai\. Tecnologia que transforma\."/i)
  assert.match(html, /Marketing digital, design e engenharia de software para empresas em Santos, na Baixada Santista e em São Paulo/)
  assert.match(html, /<span class="contador">274<\/span> serviços/)
  assert.match(html, /href="\/servicos\/"/)
  assert.match(html, /href="https:\/\/wa\.me\/5513992031075/)
  assert.match(html, /<link rel="canonical" href="https:\/\/vemproima\.com\.br\/"/)
  assert.doesNotMatch(html, /<noscript>/)
})

test('o projeto Vercel redireciona www ao host canônico em um salto permanente', async () => {
  const { readFile } = await import('node:fs/promises')
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))

  assert.equal(config.redirects.length, 1)
  assert.equal(config.redirects[0].source, '/:path*')
  assert.equal(config.redirects[0].destination, 'https://vemproima.com.br/:path*')
  assert.equal(config.redirects[0].permanent, true)
  assert.deepEqual(config.redirects[0].has, [{ type: 'host', value: 'www.vemproima.com.br' }])
  assert.equal(config.rewrites, undefined, 'não deve haver fallback da SPA que transforme rotas desconhecidas em 200')
})

test('páginas indexáveis não têm título, canonical ou URL repetidos e a 404 é excluída', async () => {
  const { readFile } = await import('node:fs/promises')
  const sitemap = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8')
  const routePaths = [...sitemap.matchAll(/<loc>https:\/\/vemproima\.com\.br([^<]*)<\/loc>/g)].map(([, path]) => path)
  const htmlFiles = await Promise.all(routePaths.map((route) => readFile(new URL(`../dist${route}${route.endsWith('/') ? 'index.html' : ''}`, import.meta.url), 'utf8')))
  const titles = htmlFiles.map((html) => html.match(/<title>(.*?)<\/title>/)?.[1])
  const canonicals = htmlFiles.map((html) => html.match(/<link rel="canonical" href="([^"]+)"/)?.[1])
  const notFound = await readFile(new URL('../dist/404.html', import.meta.url), 'utf8')

  assert.ok(titles.every(Boolean))
  assert.equal(new Set(titles).size, htmlFiles.length)
  assert.equal(new Set(canonicals).size, htmlFiles.length)
  assert.ok(htmlFiles.every((html) => /name="description" content="[^"]+"/.test(html)))
  assert.ok(htmlFiles.every((html) => html.includes('https://vemproima.com.br/og-ima.png')))
  assert.match(notFound, /name="robots" content="noindex,follow"/)
  assert.match(notFound, /Esta página não foi encontrada/)
})

test('a home pré-renderizada mantém navegação por região, controles e contato acessíveis', async () => {
  const { readFile } = await import('node:fs/promises')
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const internalTargets = [
    '/marketing-digital-baixada-santista/', '/social-media-santos/',
    '/gestao-trafego-pago-santos/', '/seo-local-santos/',
    '/criacao-de-sites-santos/', '/automacao-whatsapp-empresas/',
    '/desenvolvimento-de-software-santos/', '/inteligencia-artificial-sao-paulo/',
    '/branding-e-design-santos/', '/suporte-tecnico-infraestrutura-baixada-santista/',
  ]

  for (const target of internalTargets) assert.ok(html.includes(`href="${target}"`), `link interno ausente: ${target}`)
  assert.ok(html.includes('id="busca-servico"'))
  assert.ok(html.includes('Enviar pedido pelo WhatsApp'))
  assert.ok(html.includes('type="application/ld+json"'))
  assert.ok(html.includes('name="viewport" content="width=device-width, initial-scale=1"'))
})

test('a imagem social tem dimensões Open Graph e PNG válido no artefato final', async () => {
  const { readFile } = await import('node:fs/promises')
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const png = await readFile(new URL('../dist/og-ima.png', import.meta.url))

  assert.ok(html.includes('property="og:image:type" content="image/png"'))
  assert.ok(html.includes('property="og:image:width" content="1200"'))
  assert.ok(html.includes('property="og:image:height" content="630"'))
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  assert.equal(png.readUInt32BE(16), 1200)
  assert.equal(png.readUInt32BE(20), 630)
})

test('o mapa SEO classifica os 274 serviços e aponta os itens para clusters existentes', async () => {
  const { readFile } = await import('node:fs/promises')
  const csv = await readFile(new URL('../SEO-SERVICE-MAP.csv', import.meta.url), 'utf8')
  const lines = csv.replace(/^\uFEFF/, '').trim().split(/\r?\n/)

  assert.equal(lines.length, 275)
  assert.match(lines[0], /"servico","frente","intencao_busca_estimada"/)
  for (const service of AREAS.flatMap((area) => area.itens)) assert.ok(csv.includes(`"${service.replaceAll('"', '""')}"`), `serviço não classificado: ${service}`)
})

