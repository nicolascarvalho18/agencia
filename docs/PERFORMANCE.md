# Performance

O build Vite minifica e tree-shake o bundle; fontes Funnel são servidas localmente e source maps são desativados. O canvas do hero limita DPR a 2, para a animação fora de viewport e desliga a animação com `prefers-reduced-motion`.

LCP, INP e CLS dependem de medições no domínio e aparelhos reais; não foram medidos nesta revisão. Não há compressão/cache no repositório, pois dependem do host. Executar Lighthouse em ambiente publicado antes de atribuir metas Core Web Vitals.
