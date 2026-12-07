# Arquitetura

- Aplicação de página única, Vue 3 e Vite, compilada para arquivos estáticos em `dist/`.
- Não há servidor de aplicação, endpoints, autenticação, banco de dados ou variáveis de ambiente no repositório.
- Conteúdo e catálogo ficam em `src/dados/`; interface em `src/components/`.
- O contato abre WhatsApp, telefone, e-mail ou Instagram por ação explícita da pessoa.
- Deploy é responsabilidade do provedor estático. Redirecionamento, domínio, TLS e cabeçalhos efetivos dependem da configuração da hospedagem.

## Fluxo local

`npm ci` → `npm test` → `npm run build` → `npm run preview`. O workflow em `.github/workflows/validate.yml` executa build e testes, sem publicar.
