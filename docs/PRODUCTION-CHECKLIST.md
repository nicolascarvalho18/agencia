# Checklist de produção

- [x] Build Vite de arquivos estáticos configurado.
- [x] Workflow restrito a `contents: read`, sem publicação.
- [x] Regressão do catálogo: cinco verticais e 274 itens únicos.
- [x] Cabeçalhos definidos para Vercel e hosts com `_headers`.
- [x] Página 404 e robots básicos adicionados.
- [ ] Confirmar domínio, URL canônica, TLS e redirecionamento HTTPS.
- [ ] Conferir cabeçalhos efetivos e CSP no host final.
- [ ] Confirmar WAF/mitigação de abuso, logs, MFA de contas e procedimento de rollback no provedor.
- [ ] Reexecutar `npm audit` quando o registry estiver acessível; validar licenças de fontes.
- [ ] Fixar as Actions do workflow em SHAs verificados antes de ampliar o pipeline de produção.
- [ ] Auditoria em navegadores, axe/WCAG e aparelhos reais.
- [ ] Lighthouse/Core Web Vitals e regressão visual em todas as larguras do briefing.
- [ ] Revisão profissional das políticas de privacidade/termos antes de publicação.
- [ ] Confirmar contatos, permissões, MFA, monitoramento e recuperação na infraestrutura.
- [ ] Aprovação do proprietário antes de qualquer publicação.
