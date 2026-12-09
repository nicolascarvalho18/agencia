import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from '@vue/server-renderer'

const outputFile = resolve('dist/index.html')
const vite = await createServer({
  mode: 'production',
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.vue')
  const rendered = await renderToString(createSSRApp(App))
  const html = await readFile(outputFile, 'utf8')
  const appShell = '<div id="app"></div>'

  if (!html.includes(appShell)) {
    throw new Error('Não foi possível localizar o contêiner #app no HTML final do Vite.')
  }

  await writeFile(outputFile, html.replace(appShell, `<div id="app">${rendered}</div>`))
  console.log(`Página inicial pré-renderizada: ${rendered.length.toLocaleString('pt-BR')} caracteres HTML.`)
} finally {
  await vite.close()
}

