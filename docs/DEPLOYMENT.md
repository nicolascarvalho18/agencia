# Deploy

Build estático: `npm ci`, `npm test`, `npm run build`; publicar `dist/` em Vercel ou host compatível. O workflow de CI valida build/testes, não faz deploy.

Antes de produção: definir domínio canônico, confirmar DNS e TLS, HTTP→HTTPS, conferir cabeçalhos HTTP reais (incluindo CSP e HSTS), configurar proteção de preview/produção e indexação, verificar 404/robots/sitemap e confirmar rollback do host. Nenhum deploy foi executado nesta revisão.
