# Ímã — implementação do redesign
Atue como diretor de arte, UX/UI sênior e engenheiro front-end. Execute no repositório aberto, não apenas descreva. Leia README.md, DESIGN-SYSTEM.md, ASSETS.md e todas as imagens de referencias/. A referência principal é design-completo.webp. Preserve Vue 3/Vite, logo oficial, animação magnética e integrações existentes. Não use a imagem inteira como fundo: implemente HTML/CSS real, responsivo e acessível.

## Proteção obrigatória
Antes de editar, inspecione git status e identifique o componente do catálogo, dados e CSS associados. Preserve integralmente os 274 serviços e cinco verticais, pesquisa, contadores, layout, seleção e orçamento. Não edite esses arquivos nem permita que estilos globais alterem sua aparência. Compare o diff e screenshots antes/depois. Não sobrescreva alterações locais. Trabalhe em branch separada se possível; não publique sem autorização.

## Seções (ordem sugerida)
1. Header: logo oficial, Serviços, Projetos, Sobre, Processo, Insights, Contato, botão Pedir orçamento. Links funcionais, menu mobile e foco acessível.
2. Hero: fundo azul profundo, título condensado branco em quatro linhas: CRIATIVIDADE QUE ATRAI. TECNOLOGIA QUE TRANSFORMA. Última palavra em faixa vermelha inclinada. Texto: Estratégia, design e engenharia de software. Construímos marcas, produtos digitais e soluções para o seu negócio. Dois CTAs: Pedir orçamento e Conhecer nossas soluções. Ímã à direita com linhas de campo magnético. Reaproveite a animação existente. Mobile empilhado.
3. Segmentos: comércio, saúde, educação, indústria, serviços e tecnologia, com ícones lineares e divisórias discretas. Não insinuar clientes atendidos.
4. Soluções: composição editorial com título à esquerda e mosaico 2x2 + faixa larga à direita, cinco verticais Growth, Creative, Development, Intelligence, Technology. Cada item direciona ao catálogo existente, sem duplicar sua lista.
5. Catálogo: manter exatamente como está. Referência catalogo-preservar.webp.
6. Diferenciais: fundo azul profundo, composição dividida, símbolo da marca ou mockup conceitual à esquerda, título Resultado com estratégia, criatividade e tecnologia à direita. Exibir contagem real derivada do catálogo (274 atualmente) e cinco áreas; não usar métricas inventadas como 100% de resultados.
7. Projetos: grid editorial de capas reais, título Projetos em destaque. Cada projeto com nome, categoria, contexto e galeria. Estudos autorais identificados como conceituais; não inventar contratos, resultados ou clientes. Ocultar seção se não houver material autorizado.
8. Planos: manter entregas atuais dos planos Presença, Crescimento e Escala. Adicionar abas Desenvolvimento e Sustentação com contratação sob proposta, sem inventar preços, SLA ou capacidade. Preservar orçamento e informar que verba de mídia é separada.
9. Diagnóstico: manter fluxo funcional e ampliar opções para marketing, design, software, IA e suporte. Fundo azul, painel branco, progresso, voltar/avançar, resultado baseado em regras e envio voluntário ao WhatsApp. Não chamar de auditoria técnica.
10. Sobre: título Estratégia, criatividade e tecnologia no mesmo lugar. Texto institucional objetivo, princípios de transparência, qualidade e colaboração. Não apresentar fachada fictícia como escritório real.
11. Processo: seis etapas numeradas em lista editorial: Descoberta, Estratégia, Criação, Desenvolvimento, Entrega, Evolução. Explicar cada etapa e adaptar ao escopo contratado.
12. Insights: lista de artigos com miniaturas, título Conteúdo que ajuda o seu negócio a crescer. Só publicar artigos completos e revisados; ocultar links sem destino.
13. FAQ: accordion acessível, manter perguntas existentes e incluir manutenção, aplicativos, sistemas, propriedade do código conforme contrato, prazos e atendimento remoto. Respostas sem garantias não aprovadas.
14. CTA: faixa vermelha com título Seu próximo projeto começa aqui e botão Vamos conversar.
15. Contato: duas colunas, título Vamos conversar sobre o seu projeto?, canais oficiais existentes, nome, empresa, área, serviço, descrição, orçamento e prazo opcionais. Reutilizar dados do catálogo e integração WhatsApp. Validar campos e informar que a mensagem só é enviada pelo usuário no WhatsApp.
16. Rodapé: logo, navegação, cinco verticais, contatos oficiais, direitos autorais e links legais somente se existentes. Voltar ao topo.

## Engenharia e entrega
Use componentes Vue reutilizáveis, CSS Grid/Flexbox, SVG e CSS para animações. GSAP somente se necessário e compatível. Não introduza dependências sem justificativa. Respeite prefers-reduced-motion, contraste, teclado, labels e foco. Otimize imagens WebP/AVIF; lazy load abaixo da dobra. Atualize SEO, título, descrição e Open Graph com dados reais. Teste 360, 390, 768, 1280, 1440 e 1920 px. Execute npm run build e testes disponíveis. Verifique links, formulários, diagnóstico, abas e catálogo. Inicie npm run dev para revisão local. Informe arquivos alterados, testes efetivamente executados e limitações. Não faça deploy de produção.
