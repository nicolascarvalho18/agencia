# Testes

`npm test` usa o runner embutido do Node e verifica cinco verticais, 274 serviços únicos, número/email de contato, encoding do WhatsApp e políticas CSP de build. `npm run build` valida compilação; ambos passaram nesta revisão.

Não havia suíte Playwright, axe-core ou snapshots visuais instalada. A emulação Chromium permitiu testar a busca e seleção do catálogo e checar 23 larguras; a validação visual posterior à limpeza de CSS não foi concluída. A auditoria de dependências foi tentada, mas a consulta ao registro configurado falhou por rede. Firefox, WebKit, aparelhos físicos, axe-core, ZAP e Lighthouse continuam pendentes e não são afirmados como validados.
