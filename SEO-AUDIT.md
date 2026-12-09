# Auditoria e plano de SEO — Ímã

**Data:** 9 de dezembro de 2026  
**Projeto:** Vue 3 + Vite 6, publicado no Vercel  
**Domínio canônico adotado no código:** `https://vemproima.com.br/` (sem `www`)

> Esta auditoria registra a fase técnica inicial. As mudanças posteriores de pré-renderização, inventário dos serviços, redirect e verificações externas estão em [SEO-PHASE-2.md](SEO-PHASE-2.md), que contém o estado mais recente.

## Resumo

O repositório já tinha `robots.txt`, sitemap público com 12 URLs, catálogo HTML dos 274 serviços, dez páginas estáticas por família de serviço, metadados básicos e dados estruturados. Não encontrei bloqueios `noindex`/`nofollow`, rotas de serviço órfãs ou imagens de conteúdo sem texto alternativo. O ponto de SEO técnico mais relevante foi a divergência entre o host `www` nos canonicals/sitemap e a tela do Vercel compartilhada anteriormente, que mostrava `www` redirecionando com 308 para o domínio sem `www`.

As alterações da fase inicial corrigiram os sinais de canonicalização, completaram o compartilhamento social e os dados estruturados, corrigiram a contagem do catálogo e adicionaram inicialmente um fallback textual sem JavaScript para a página inicial. A fase 2 substituiu esse fallback pela pré-renderização Vue no build. Não foi feito deploy. A consulta ao domínio público não pôde ser confirmada; veja o relatório da fase 2 para o resultado mais recente da checagem de Vercel e DNS.

## Arquitetura e escopo auditado

- Página principal: Vue 3 pré-renderizada no build e hidratada no navegador; a implementação da fase 2 está descrita em `SEO-PHASE-2.md`.
- Páginas estáticas públicas: `/servicos/` e dez rotas por família de serviço, além do favicon, `404.html`, robots e sitemap.
- Os 274 serviços vêm de `src/dados/servicos.js`; o catálogo HTML é gerado por `scripts/generate-service-directory.mjs`.
- Contato conferido no código: `(13) 99203-1075`, `vemproima@outlook.com` e `@vemproima`.
- Endereço físico, horários e URL de Perfil da Empresa no Google não foram encontrados como dados verificados; nenhum foi inventado.
- Nenhuma imagem `<img>` é usada nas páginas auditadas. A arte SVG criada é usada para Open Graph/Twitter, não como conteúdo editorial.

## Problemas encontrados e gravidade

### Alto — Host canônico divergente

O código usava `www.vemproima.com.br`, enquanto a tela de domínios do Vercel fornecida na conversa mostrava `www` com redirecionamento 308 para `vemproima.com.br`. O sitemap e todos os canonicals apontavam ao host que, segundo aquela evidência, redireciona. Ajustei canonical, Open Graph, JSON-LD, sitemap e robots para o destino sem `www`, preservando o mesmo domínio da empresa.

**Causa confirmada:** conflito entre as configurações do repositório e a captura do Vercel.  
**Limite:** o redirecionamento ao vivo não foi verificado nesta sessão; a resolução DNS do ambiente falhou com `ENOTFOUND`. Se o Vercel agora redirecionar em outra direção, alinhe todos os sinais ao destino final real antes de publicar.

### Alto — Página inicial dependia de JavaScript (corrigido na fase 2)

No estado anterior, o HTML inicial tinha metadados, mas não tinha conteúdo editorial ou H1 até o Vue montar. Na fase inicial foi adicionado um `noscript`; na fase 2, a home passou a receber no build o HTML real de `App.vue`, que Vue hidrata no navegador. O catálogo e as páginas comerciais seguem como HTML estático.

### Médio — Metadados sociais incompletos

As páginas estáticas não tinham imagem social nem cards de Twitter. Criei `public/og-ima.svg` e adicionei `og:image`, texto alternativo, dimensões declaradas e metadados Twitter únicos a partir dos títulos e descrições existentes.

### Médio — Dados estruturados incompletos e contagem incorreta

As páginas temáticas tinham apenas um objeto `Service`; o catálogo declarava 274 itens no `ItemList`, mas listava só as cinco frentes. Agora as páginas temáticas relacionam `Organization`, `Service`, `WebPage` e `BreadcrumbList`. O gerador do catálogo lista os 274 nomes, e a página inicial relaciona `Organization`, `WebSite` e `WebPage`.

Não publiquei `LocalBusiness`/`ProfessionalService` com endereço fictício. A documentação do Google exige `address` para elegibilidade de rich results de Local Business; a empresa precisa fornecer/confirmar um endereço comercial elegível antes dessa marcação. As páginas de serviço mantêm `areaServed` como área de atendimento, sem alegar filial física.

### Médio — Sinais de ranking e indexação ainda sem comprovação

O resultado registrado anteriormente nesta conversa foi 0/17 consultas prioritárias na primeira página orgânica e ausência no mapa nas três consultas em que ele foi verificado. É uma amostra localizada no momento da pesquisa, não uma medição universal. O sitemap processado no Search Console indica descoberta das URLs, não indexação ou posicionamento.

**Causa ainda não comprovada:** sem relatório de indexação, rastreamento e desempenho atual do Search Console, não dá para afirmar se a causa principal é ausência de indexação, relevância, autoridade, concorrência ou perfil local. O ambiente desta auditoria não conseguiu consultar o site público.

### Baixo — Sitemap com sinais sem valor operacional

Removi `changefreq` e `priority` do sitemap: o Google não os usa como garantia de rastreio. Mantive as 12 URLs públicas indexáveis e únicas.

## Auditorias técnicas

| Verificação | Resultado |
| --- | --- |
| `robots.txt` | Permite rastreamento e aponta para o sitemap canônico. |
| `noindex`/`nofollow` | Nenhuma diretiva indevida encontrada nas páginas auditadas. |
| Canonicals | Um por página; 12 URLs no host escolhido, sem `www`. |
| Sitemap | 12 URLs, sem duplicatas: inicial, catálogo e dez páginas temáticas. |
| Títulos/descrições | Títulos únicos; descriptions próprias em todas as páginas HTML indexáveis. |
| Idioma e hierarquia | `pt-BR`; cada página tem H1 e subseções H2/H3. O H1 e o conteúdo da home agora estão no HTML produzido no build. |
| Links internos | Páginas do sitemap ligadas no rodapé/catálogo; sem páginas temáticas órfãs identificadas. |
| Imagens e alt | Não há elementos `<img>` nas páginas auditadas; não havia alt faltando. |
| URLs/erros/redirects | As 12 rotas abriram no preview local. Status HTTP do domínio público, 404/500 e redirects externos não puderam ser confirmados por DNS nesta sessão. |
| Duplicidade | Cada página temática tem título, descrição, H1 e conteúdo do serviço próprios. Evitar clonar páginas trocando apenas cidade. |
| Mobile | Conferido visualmente e por largura de documento em 375 px e 768 px; sem overflow horizontal. |
| Performance local | Build da fase 2: JS 132,07 kB (49,49 kB gzip), CSS 59,98 kB (13,10 kB gzip), fontes variáveis locais. Não foram medidos LCP/INP/CLS de campo ou Lighthouse de produção. |

## Arquivos modificados

- `index.html` — host canônico, compartilhamento social, grafo JSON-LD e fallback sem JavaScript.
- `public/og-ima.svg` e `public/og-ima.png` — cartões sociais vetorial e raster.
- `public/robots.txt`, `public/sitemap.xml` — host canônico e sitemap simplificado.
- `public/*/index.html` — host, cards sociais e grafo `Organization`/`Service`/`WebPage`/`BreadcrumbList`.
- `scripts/generate-service-directory.mjs` — cartões sociais e schema coerente que enumera os 274 serviços.
- `public/servicos/index.html` — regenerado a partir dos dados existentes.
- `tests/site.test.js` — valida host, conteúdo fallback, schema, cards e unicidade das URLs.
- `SEO-AUDIT.md` — este relatório.

## SEO local e palavras-chave

As prioridades abaixo vêm das frentes já descritas no catálogo e nas páginas existentes; não foram criadas páginas vazias por município.

| Página | Tema primário | Complementos coerentes |
| --- | --- | --- |
| `/marketing-digital-baixada-santista/` | agência de marketing digital em São Vicente e Baixada Santista | estratégia, conteúdo, SEO, geração de contatos |
| `/social-media-santos/` | social media em Santos | redes sociais, Instagram, planejamento de conteúdo |
| `/gestao-trafego-pago-santos/` | tráfego pago em Santos | Google Ads, Meta Ads, geração de leads |
| `/seo-local-santos/` | SEO local em Santos | auditoria SEO, presença no Google, busca local |
| `/criacao-de-sites-santos/` | criação de sites em Santos | landing pages, sites institucionais, e-commerce |
| `/automacao-whatsapp-empresas/` | automação de WhatsApp para empresas | chatbot, atendimento, integração de sistemas |
| `/desenvolvimento-de-software-santos/` | desenvolvimento de software em Santos | sistemas, aplicativos, aplicações web |
| `/inteligencia-artificial-sao-paulo/` | inteligência artificial para empresas em São Paulo | automação, chatbots, dados |
| `/branding-e-design-santos/` | branding e design em Santos | identidade visual, direção de arte, design digital |
| `/suporte-tecnico-infraestrutura-baixada-santista/` | suporte e tecnologia na Baixada Santista | infraestrutura, segurança, sustentação |

Use páginas locais adicionais para Santos, São Vicente, Praia Grande, Guarujá, Cubatão ou outras cidades só quando houver oferta real, conteúdo útil próprio, evidência de atendimento e intenção de busca distinta. A capital aparece como atendimento remoto na página de IA; não afirmar endereço ou presença física nela.

## Ações externas necessárias

1. A API da Vercel confirmou os dois hosts como verificados, mas devolveu `redirect: null` nos dois. `vercel.json` agora prepara um 308 do `www` para o apex. Após publicar com aprovação, confirmar DNS, HTTPS e que o redirect ocorre em um único salto.
2. Não publicar antes da aprovação do proprietário. Depois, confirmar HTTP 200/redirects e carregar `/robots.txt`, `/sitemap.xml`, `/og-ima.svg` e as 12 rotas em produção.
3. No Google Search Console, manter a propriedade de domínio `sc-domain:vemproima.com.br`, reenviar `https://vemproima.com.br/sitemap.xml`, inspecionar `/`, `/servicos/` e as dez páginas e solicitar rastreamento quando apropriado. O sitemap antigo registrado era `www`; remover/substituir esse envio depois de confirmar o host canônico.
4. No relatório de indexação, conferir status como “Rastreada, mas não indexada”, canonical selecionado pelo Google, bloqueios e recursos renderizados. Corrigir por evidência, não por suposição.
5. Revisar elegibilidade e consistência do Perfil da Empresa no Google, categoria primária, telefone, área atendida e endereço oculto quando elegível. Não criar endereço inexistente nem avaliações fabricadas.
6. Construir autoridade com projetos reais autorizados, casos com contexto/entregas, menções locais legítimas, parceiros e avaliações espontâneas de clientes reais.
7. Medir consultas, cliques, conversas e leads por página/região no Search Console e na análise de conversão usada pela empresa.

### URLs canônicas para inspecionar e reenviar

- `https://vemproima.com.br/`
- `https://vemproima.com.br/servicos/`
- `https://vemproima.com.br/marketing-digital-baixada-santista/`
- `https://vemproima.com.br/social-media-santos/`
- `https://vemproima.com.br/gestao-trafego-pago-santos/`
- `https://vemproima.com.br/seo-local-santos/`
- `https://vemproima.com.br/criacao-de-sites-santos/`
- `https://vemproima.com.br/automacao-whatsapp-empresas/`
- `https://vemproima.com.br/desenvolvimento-de-software-santos/`
- `https://vemproima.com.br/inteligencia-artificial-sao-paulo/`
- `https://vemproima.com.br/branding-e-design-santos/`
- `https://vemproima.com.br/suporte-tecnico-infraestrutura-baixada-santista/`

## Checklist pós-publicação

- [ ] Domínio apex e `www` resolvem e redirecionam ao host canônico por HTTPS; a fase 2 não conseguiu verificar DNS/HTTP ao vivo.
- [ ] Canonicals e `og:url` coincidem com o destino final.
- [ ] Todas as 12 URLs retornam 200 sem cadeia de redirects; URLs inválidas retornam 404.
- [ ] Robots, sitemap e arte social respondem com content-type correto.
- [ ] Search Console processa sitemap e inspeções mostram a canonical esperada.
- [ ] Teste de resultados avançados não aponta JSON-LD inválido; não incluir endereço sem confirmação.
- [ ] Verificar apresentação social no depurador de compartilhamento usado pela equipe.
- [ ] Executar PageSpeed Insights/Lighthouse e acompanhar CrUX/Search Console para Core Web Vitals.
- [ ] Conferir mobile, formulário para WhatsApp, navegação, acessibilidade e console de produção.

## Monitoramento de 30, 60 e 90 dias

**30 dias:** verificar rastreio/indexação semanal, erros e canônicas no Search Console; guardar impressões, cliques, CTR e posição por consulta/página; corrigir exclusões técnicas comprovadas.

**60 dias:** comparar os agrupamentos de busca da tabela, encontrar páginas com impressão e baixo CTR, melhorar títulos/snippets e reforçar links internos; registrar leads reais por serviço e região.

**90 dias:** comparar tendência por página e região, atualizar conteúdo com perguntas e casos reais, revisar o Perfil da Empresa e backlinks legítimos; decidir se uma nova página local merece existir com base em procura e conteúdo disponível.

Posição não é garantida: SEO não oferece controle sobre o ranking do Google nem promete primeiro lugar ou uma porcentagem fixa de buscas.

## Referências oficiais

- [Requisitos técnicos da Pesquisa Google](https://developers.google.com/search/docs/essentials/technical)
- [SEO para JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Visão geral de sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Dados estruturados de Local Business](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Perguntas frequentes sobre rastreamento e indexação](https://developers.google.com/search/help/crawling-index-faq)

