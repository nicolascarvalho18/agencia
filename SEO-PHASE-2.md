# SEO — Fase 2 da Ímã

**Data da revisão:** 9 de dezembro de 2026  
**Projeto:** Vue 3, Vite 6, publicação estática na Vercel  
**Host canônico definido no código:** `https://vemproima.com.br/`  
**Produção:** nenhuma publicação ou alteração externa foi executada.

## Resultado

A home agora é pré-renderizada no build com Vue SSR e hidratada no navegador com `createSSRApp`. O Google e outros agentes recebem o H1, a descrição, as frentes de serviço, o conteúdo regional, links internos e chamadas para contato no HTML inicial, sem depender de `<noscript>`. As páginas de serviços e o catálogo já eram HTML estático e continuam assim.

O build atual gera automaticamente o catálogo de **274 serviços**, a classificação estratégica desses serviços e o sitemap. Foi preparada uma regra 308 permanente para que `www.vemproima.com.br` aponte para o host canônico sem `www`. Essa regra só será aplicada ao domínio quando uma versão aprovada for publicada na Vercel.

## Diagnóstico de domínio, Vercel e rotas

| Checagem | Evidência e conclusão |
| --- | --- |
| Projeto Vercel | A API autenticada identificou o projeto `agencia`, framework Vite e domínios conectados. |
| Domínios | `vemproima.com.br` e `www.vemproima.com.br` aparecem como verificados e associados ao projeto. |
| Redirecionamento atual na Vercel | A API devolveu `redirect: null` para ambos. A configuração de domínios não tem redirecionamento próprio no registro consultado. |
| Redirecionamento preparado | `vercel.json` agora envia qualquer caminho do host `www` para `https://vemproima.com.br/:path*` com `permanent: true` (308). O domínio apex continua sendo o canônico, então não há regra circular no repositório. |
| DNS e HTTPS ao vivo | Não foi possível confirmar neste ambiente. As consultas DNS locais foram negadas pela rede e o navegador de pesquisa não acessou o domínio. Isso impede verificar registros A/AAAA/CNAME, certificado TLS, status HTTP, cadeias de redirect e conteúdo servido em produção. Domínio verificado na conta Vercel não é prova de que a resolução pública esteja saudável. |
| Fallback de SPA | `vercel.json` não define rewrite para `index.html`; o build mantém arquivos estáticos em diretórios. Rotas desconhecidas devem usar `public/404.html`. A resposta HTTP 404 real precisa ser conferida no domínio depois da publicação aprovada, pois DNS/prod não foi acessível agora. |
| Sitemap/robots | Os arquivos publicados usam o mesmo host canônico; o sitemap inclui somente HTML com canonical e sem `noindex`. |
| Página 404 | Mantém `noindex,follow`, título e conteúdo próprios. Um teste local confirma o arquivo, mas não substitui a confirmação do status HTTP da Vercel. |

**Ação necessária antes de publicar:** validar no painel/DNS que os dois hosts resolvem para Vercel e que o apex serve HTTPS. Depois do deploy aprovado, verificar se `https://www.vemproima.com.br/` responde em um 308 para o apex em um único salto e se o certificado cobre ambos os hosts.

## Pré-renderização e arquitetura

- `scripts/prerender-home.mjs` usa `vite.ssrLoadModule`, `createSSRApp` e o pacote `@vue/server-renderer` já instalado como dependência do Vue. Não houve dependência nova.
- O script renderiza o `App.vue` completo para `dist/index.html` depois de `vite build`.
- `src/main.js` usa `createSSRApp(App).mount('#app')`: Vue hidrata a árvore server-rendered e conecta os eventos existentes, em vez de substituir o conteúdo por uma segunda renderização.
- O texto de resumo que antes ficava apenas no `<noscript>` foi removido; a página indexável passa a conter o conteúdo real da aplicação.
- O HTML de produção pré-renderizado tem cerca de 106 mil caracteres. O JS principal tem 132,07 kB bruto / 49,49 kB gzip e o CSS 59,98 kB / 13,10 kB gzip.
- A arquitetura continua estática: as dez páginas comerciais e `/servicos/` são HTML prontos; a home usa SSR somente durante o build. Não foi adicionado servidor Node em produção.
- O pré-render do Vue não mede nem prova o comportamento de todos os crawlers. As validações automatizadas confirmam a presença do conteúdo no artefato; a inspeção de URL/renderização do Google deve ser feita após a publicação.

## Serviços, intenção de busca e decisões editoriais

A taxonomia existente foi preservada: cinco frentes somam 274 nomes únicos — Growth (84), Creative (42), Development (52), Intelligence (37) e Technology (59). O arquivo [SEO-SERVICE-MAP.csv](SEO-SERVICE-MAP.csv) classifica cada serviço com intenção estimada, prioridade comercial estimada, potencial de conversão, cluster de sobreposição, adequação regional e destino editorial.

Essas notas são uma triagem qualitativa a partir do serviço ofertado e das páginas do site. **Não são volume de busca, dificuldade ou taxa real de conversão**: o Search Console e ferramentas de pesquisa de palavras-chave não forneceram esses dados nesta execução.

Não foram geradas 274 URLs. As páginas individuais permanecem apenas onde há uma intenção comercial clara e um conteúdo específico existente. Não acrescentei páginas de São Vicente para sites, tráfego, social media e SEO, nem outra página de agência em Santos: as versões atuais seriam, neste momento, variações de município sem evidência/conteúdo próprio suficiente e poderiam competir com a home (São Vicente), com a landing da Baixada e com as páginas de Santos. Isso reduz risco de doorway pages e canibalização.

### Mapa de palavra-chave e landing principal

| Página canônica | Intenção principal e termos relacionados | Decisão |
| --- | --- | --- |
| `/` | agência de marketing digital em São Vicente; marketing, design e tecnologia para empresas da região | Landing institucional principal, com identidade da empresa e links para as soluções. |
| `/marketing-digital-baixada-santista/` | agência de marketing em São Vicente; marketing digital na Baixada Santista e em Santos | Página regional ampla, com cidades de atendimento declaradas e escopo de trabalho. |
| `/social-media-santos/` | social media em Santos; gestão de redes sociais e Instagram | Landing de serviço já existente; não duplicar por município sem conteúdo específico. |
| `/gestao-trafego-pago-santos/` | gestão de tráfego pago em Santos; Google Ads, Meta Ads e campanhas | Landing de serviço existente. |
| `/seo-local-santos/` | SEO local em Santos; otimização para busca local | Landing de serviço existente. Não promete posição. |
| `/criacao-de-sites-santos/` | criação de sites em Santos; site institucional, landing page e e-commerce | Landing de serviço existente. |
| `/automacao-whatsapp-empresas/` | automação de WhatsApp para empresas; atendimento e integração | Página de serviço não limitada a uma cidade; manter alcance regional/remoto informado no atendimento. |
| `/desenvolvimento-de-software-santos/` | desenvolvimento de software em Santos; sistemas e aplicativos | Landing de serviço existente. |
| `/inteligencia-artificial-sao-paulo/` | inteligência artificial para empresas em São Paulo; automação e dados | Landing de serviço existente, sem alegação de escritório na capital. |
| `/branding-e-design-santos/` | branding e identidade visual em Santos; marca e design | Landing de serviço existente. |
| `/suporte-tecnico-infraestrutura-baixada-santista/` | suporte de TI e infraestrutura na Baixada Santista | Landing de serviço existente; confirmar presencial/remoto por projeto. |
| `/servicos/` | catálogo dos 274 serviços por frente | Catálogo de navegação e cobertura temática, não substitui páginas de intenção comercial. |

### Adequação local

O site e suas páginas declaram atendimento em São Vicente, Santos e Baixada Santista; algumas ofertas também citam São Paulo. A landing da Baixada contém Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá, Itanhaém e Peruíbe. Esses locais são apresentados como área atendida, não como endereços/filiais.

Não inseri `LocalBusiness`, endereço, horário, avaliação, cliente ou projeto sem fonte verificável no repositório. Para ativar Perfil da Empresa no Google, o proprietário precisa confirmar elegibilidade, categoria, nome público, telefone, área atendida e endereço/ocultação; para empresas de área de serviço, não exibir endereço residencial indevidamente.

## Páginas comerciais e conversão

As landings existentes descrevem o serviço, casos de uso e processo de conversa/escopo, incluem contatos e chamadas ao WhatsApp, e ligam de volta ao catálogo ou ao site. O site mantém formulário que prepara a mensagem para WhatsApp e não envia dados antes da abertura da conversa. Os detalhes, prazos e valores continuam condicionados à proposta; não foram acrescentados preços, avaliações ou resultados não comprovados.

Nenhuma landing adicional foi criada nesta fase. A justificativa e o mapa dos 274 itens estão documentados acima e no CSV; novas cidades devem entrar somente quando houver diferença de intenção e material realmente próprio.

## Indexação e inventário público

O sitemap é recriado no build por `scripts/generate-sitemap.mjs`: lê os canonicals dos HTMLs do projeto, exclui páginas marcadas `noindex`, rejeita outro host e deduplica URLs. O catálogo também é reconstruído a partir da fonte de dados. `robots.txt` aponta para o sitemap canônico.

**Total atual: 12 URLs canônicas indexáveis:**

1. `/`
2. `/servicos/`
3. `/marketing-digital-baixada-santista/`
4. `/social-media-santos/`
5. `/gestao-trafego-pago-santos/`
6. `/seo-local-santos/`
7. `/criacao-de-sites-santos/`
8. `/automacao-whatsapp-empresas/`
9. `/desenvolvimento-de-software-santos/`
10. `/inteligencia-artificial-sao-paulo/`
11. `/branding-e-design-santos/`
12. `/suporte-tecnico-infraestrutura-baixada-santista/`

Todas as páginas do sitemap têm canonical diferente e título próprio nos testes. Os links das dez landings aparecem na home/rodapé e no catálogo, sem página órfã identificada pelo inventário interno.

## Compartilhamento social e performance

Foi criada `public/og-ima.png` em 1200 × 630 px; tags Open Graph/Twitter apontam para PNG, e o SVG original continua preservado como arte vetorial. O arquivo foi lido como PNG no build e suas dimensões foram testadas.

Não encontrei Lighthouse, Playwright ou Puppeteer instalado como dependência do projeto, e o domínio público não abriu. Portanto, **não há métricas medidas de Lighthouse, LCP, INP, CLS, TTFB ou Core Web Vitals de campo** nesta fase. O tamanho de bundle listado acima é dado medido do build local, não é uma pontuação de performance. No preview do navegador, conferi manualmente 375 px: sem overflow horizontal, busca do catálogo ativa e menu abre quando o cabeçalho está visível. Essa checagem não é um teste E2E automatizado.

## Arquivos alterados

- `src/main.js` — hidratação Vue com `createSSRApp`.
- `scripts/prerender-home.mjs` — SSR durante o build, sem servidor SSR em produção.
- `scripts/generate-sitemap.mjs` — sitemap derivado de canonical/indexação.
- `scripts/generate-seo-service-map.mjs` — classificação dos 274 serviços.
- `package.json` — cadeia de geração do catálogo, mapa, sitemap e pré-renderização.
- `vercel.json` — redirect host `www` → apex com 308 permanente.
- `index.html` — metadados da home e remoção do fallback editorial em `noscript`.
- `public/og-ima.png` — imagem social PNG 1200 × 630.
- `public/sitemap.xml` — atualizado automaticamente e contém 12 URLs.
- `public/*/index.html`, `public/servicos/index.html` e `public/404.html` — imagem social PNG e tipo de mídia correto; catálogo regenerado.
- `SEO-SERVICE-MAP.csv` — matriz de classificação serviço a serviço.
- `tests/site.test.js` — verificações de HTML inicial, rotas, canonical, metadados, dados estruturados, sitemap, 404, redirects, PNG, catálogo, CTA e WhatsApp.

## Validação executada

- `npm run build` — passou; gerou catálogo com 274 serviços, mapa com 274 linhas de dados, sitemap de 12 URLs, bundle e HTML da home pré-renderizado.
- `npm test` — 14 testes passaram após os ajustes da suíte.
- JSON-LD — parseado nos testes para páginas comerciais e catálogo; sem endereço local inventado.
- Canonical/sitemap — único host `https://vemproima.com.br`, sem duplicatas nos testes.
- 404/redirect real e certificados — pendentes de verificação HTTP pública porque o domínio não resolveu neste ambiente. A configuração de redirect foi testada como JSON, não observada ao vivo.
- `npm run lint` — indisponível: o `package.json` não configura script de lint.

## Checklist de publicação, validação e rollback

Antes de publicar:

- [ ] confirmar DNS dos dois hosts e certificados HTTPS na Vercel;
- [ ] revisar a mudança 308 `www` → apex na prévia e confirmar que ela não colide com redirect do domínio no painel;
- [ ] conferir conteúdo, menu, catálogo, animação e formulário no preview mobile/desktop;
- [ ] executar `npm run build` e `npm test` no commit a publicar.

Depois da aprovação/publicação:

- [ ] testar `https://vemproima.com.br/` (200) e `https://www.vemproima.com.br/` (308 direto para apex);
- [ ] testar as 12 URLs do sitemap (200), URL inválida (404 HTTP verdadeiro), `/robots.txt`, `/sitemap.xml`, `/og-ima.png` e recursos estáticos;
- [ ] verificar `rel=canonical`, HTML renderizado e console na home; confirmar menu, abas, busca de serviços e fluxo WhatsApp em mobile e desktop;
- [ ] no Search Console, reenviar `https://vemproima.com.br/sitemap.xml`, inspecionar home/catálogo/landings e revisar a canonical escolhida pelo Google;
- [ ] executar Lighthouse/PageSpeed em produção e guardar resultados antes de definir metas.

Rollback: na Vercel, promover o deployment de produção anterior pelo painel de deployments/rollback e repetir os testes de domínio, conteúdo e conversão. A imagem e o sitemap saem junto com o mesmo deployment; não requerem migração de dados.

## Google Search Console e acompanhamento das 17 consultas

O registro anterior da conversa relatou que a Ímã não apareceu entre os primeiros resultados orgânicos em 17 buscas manuais. Isso é apenas uma amostra daquela sessão; localização, idioma, personalização e mudanças do Google podem alterar resultados. O Search Console havia acusado processamento do sitemap, que não comprova indexação nem posição.

Depois de publicar e confirmar host:

1. Na propriedade de domínio `sc-domain:vemproima.com.br`, substituir qualquer sitemap antigo com `www` por `https://vemproima.com.br/sitemap.xml`.
2. Inspecionar `/`, `/servicos/` e as dez landings; comparar canonical declarada e selecionada pelo Google, status de rastreio/indexação e HTML renderizado.
3. No relatório de desempenho, filtrar cada consulta e comparar impressões, cliques, CTR, posição média e página associada. Usar janela de 28 dias, depois comparar com 28 dias anteriores; não tratar uma busca manual como posição fixa.
4. Acompanhar as consultas por três grupos: (a) as 7 regionais de marketing/social/SEO; (b) 5 serviços de site, tráfego, branding e automação; (c) 5 intenções de desenvolvimento/IA/tecnologia.
5. Revisar a tabela mensalmente. Melhorar conteúdo/links quando houver impressão e página incorreta; só criar novo URL quando intenção diferente, valor comercial e conteúdo próprio estiverem comprovados.

Consultas prioritárias para monitorar:

1. agência de marketing digital em São Vicente;
2. marketing digital em São Vicente;
3. agência de marketing em Santos;
4. marketing digital na Baixada Santista;
5. gestão de tráfego pago em Santos;
6. tráfego pago em São Vicente;
7. social media em Santos;
8. social media em São Vicente;
9. SEO local em Santos;
10. agência de SEO local em São Vicente;
11. criação de sites em Santos;
12. criação de sites em São Vicente;
13. desenvolvimento de software em Santos;
14. desenvolvimento de sistemas na Baixada Santista;
15. automação de WhatsApp para empresas em Santos;
16. inteligência artificial para empresas em Santos;
17. branding e identidade visual em Santos.

Resultados de busca orgânica, Google Maps/Perfil da Empresa e anúncios são superfícies diferentes. As alterações elevam a qualidade técnica e a clareza da cobertura, mas não garantem primeira posição, percentuais de ranking ou leads.

## Pendências externas

1. Resolver DNS e testar HTTPS/redirects por rede pública ou painel da registradora/Vercel.
2. Confirmar se a área de serviço em todas as cidades listadas é real e quais serviços podem ser presenciais ou remotos.
3. Confirmar os dados do Perfil da Empresa no Google; não foi criado schema local de endereço.
4. Após aprovação e publicação, acompanhar Search Console, indexação e consultas por pelo menos 28 dias.
5. Rodar Lighthouse/PageSpeed de uma rede pública; esta ferramenta não estava disponível localmente.

