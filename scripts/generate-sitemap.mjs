import { readdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const origin = 'https://vemproima.com.br'
const htmlFiles = [resolve('index.html')]

async function collectIndexFiles(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = resolve(directory, entry.name)
    if (entry.isDirectory()) await collectIndexFiles(fullPath)
    else if (entry.isFile() && entry.name === 'index.html') htmlFiles.push(fullPath)
  }
}

await collectIndexFiles(resolve('public'))

const urls = []
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8')
  if (/name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) continue
  const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i)?.[1]
  if (!canonical) continue
  if (!canonical.startsWith(`${origin}/`)) throw new Error(`Canonical fora do domínio principal: ${canonical}`)
  if (!urls.includes(canonical)) urls.push(canonical)
}

urls.sort((a, b) => a === `${origin}/` ? -1 : b === `${origin}/` ? 1 : a.localeCompare(b))
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`
await writeFile(resolve('public/sitemap.xml'), xml)
console.log(`Sitemap atualizado com ${urls.length} URL(s) canônica(s), pública(s) e indexável(is).`)

