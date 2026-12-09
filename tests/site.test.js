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
    assert.equal(canonical, `https://www.vemproima.com.br/${slug}/`)
    assert.equal(JSON.parse(jsonLd)['@type'], 'Service')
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

  assert.ok(robots.includes('Sitemap: https://www.vemproima.com.br/sitemap.xml'))
  assert.ok(sitemap.includes('<loc>https://www.vemproima.com.br/</loc>'))
  assert.ok(sitemap.includes('<loc>https://www.vemproima.com.br/servicos/</loc>'))
  for (const slug of slugs) assert.ok(sitemap.includes(`<loc>https://www.vemproima.com.br/${slug}/</loc>`))
})

test('o catálogo HTML indexável inclui os 274 serviços visíveis no catálogo interativo', async () => {
  const { readFile } = await import('node:fs/promises')
  const html = await readFile(new URL('../public/servicos/index.html', import.meta.url), 'utf8')
  const servicos = AREAS.flatMap((area) => area.itens)

  assert.equal(servicos.length, 274)
  assert.ok(html.includes('<h1>Catálogo de serviços de marketing, design e tecnologia</h1>'))
  for (const servico of servicos) assert.ok(html.includes(`<li>${servico}</li>`), `serviço ausente do catálogo HTML: ${servico}`)
})
