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
