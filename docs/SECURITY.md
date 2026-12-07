# Revisão de segurança

## Arquitetura e controles observados

- Site estático sem endpoints próprios, login, banco de dados ou segredos de runtime.
- Vue escapa os valores interpolados; não foi encontrado uso de `v-html`, `innerHTML`, `eval` ou `new Function` na aplicação.
- Entradas do formulário têm limites de tamanho; campos obrigatórios são verificados antes de montar mensagem com `encodeURIComponent` via `URLSearchParams` da plataforma WhatsApp.
- Links externos usam HTTPS e `rel="noopener"` quando abertos em nova aba.
- CSP, HSTS, nosniff, frame denial, Referrer-Policy, Permissions-Policy e COOP estão configurados para Vercel e `_headers` estáticos. CSP permite atributos de estilo inline por causa das propriedades CSS dinâmicas do Vue.
- HSTS não inclui `includeSubDomains` enquanto a estrutura do domínio e todos os subdomínios não forem confirmados.
- Source maps de produção desativados em `vite.config.js`.

## Resultado e limites

- Catálogo e links de contato cobertos por testes Node locais.
- `npm audit` não completou: o registro npm configurado não resolveu por indisponibilidade de rede. Advisories continuam pendentes.
- Cabeçalhos reais, TLS, DNS, WAF, rate limiting, logs e políticas de conta não podem ser confirmados sem acesso à hospedagem e ao domínio final.
- Não há validação server-side ou rate limiting no site estático; ele não recebe nem armazena dados. Proteção anti-spam só se torna aplicável se for adicionado backend.
- Não foi possível fazer varredura OWASP ZAP, Semgrep, Gitleaks ou CodeQL nesta sessão.

Não declare o sistema invulnerável nem considere esta revisão uma certificação.
