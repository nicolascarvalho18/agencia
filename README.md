# Ímã — site em Vue.js

Feito com **Vue 3** e **Vite**.

## Rodar no seu computador
Precisa ter o Node.js instalado (versão 18 ou mais nova).

```bash
npm install
npm run dev
```
Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Gerar a versão para publicar
```bash
npm test
npm run build
```
Os arquivos prontos ficam na pasta `dist`. O zip já vem com essa pasta gerada.

Os testes Node protegem o catálogo de 274 serviços e os destinos de contato. Consulte `docs/PRODUCTION-CHECKLIST.md` para validações que dependem do domínio e da hospedagem.

## Onde mudar as coisas
| O quê | Arquivo |
|---|---|
| Telefone, Instagram e e-mail | `src/dados/contato.js` |
| Os 274 serviços e as áreas | `src/dados/servicos.js` |
| Pacotes, perguntas frequentes, etapas, diagnóstico | `src/dados/conteudo.js` |
| Cores, fontes e espaçamentos | `src/assets/style.css` |
| Cada parte da página | `src/components/` |

## Componentes
- `TopoSite.vue` — menu do topo e menu do celular
- `HeroCampo.vue` — abertura com o campo magnético
- `FaixaServicos.vue` — faixa vermelha que desliza
- `DorMetodo.vue` — problemas do cliente e o método Atrair, Converter, Atender
- `PacotesSecao.vue` — pacotes Presença, Crescimento e Escala
- `DiagnosticoRapido.vue` — as 3 perguntas e o resultado
- `CatalogoServicos.vue` — áreas, busca e lista de serviços
- `OfertaAnalise.vue` — análise gratuita do perfil
- `ComoFunciona.vue`, `PorQue.vue`, `PerguntasFrequentes.vue`
- `ContatoSecao.vue` — formulário que abre o WhatsApp
- `RodapeSite.vue`, `WhatsFlutuante.vue`

## Publicar de graça
**Netlify:** arraste a pasta `dist` em app.netlify.com/drop.
Ou conecte o repositório no GitHub com:
- Comando de build: `npm run build`
- Pasta de publicação: `dist`

A Vercel funciona do mesmo jeito.

## Promessas que a página faz (cumpra ou ajuste)
- Análise gratuita do perfil: a pessoa manda o @ e espera receber 3 pontos que travam as vendas.
- Diagnóstico de 30 minutos sem custo.
- Relatório mensal nos pacotes.

## Segurança
- **Dependências:** versões fixadas no `package-lock.json`. A última tentativa de `npm audit` não conseguiu consultar o registro npm por indisponibilidade de rede; o estado das advisories permanece pendente de verificação.
- **Sem segredos no código:** o site não usa senha, chave de API nem banco de dados.
- **Sem XSS:** todo texto passa pelo Vue, que escapa o conteúdo. Não há `v-html` nem `innerHTML`.
- **Formulário:** não envia dados para servidor nenhum. Monta a mensagem e abre o WhatsApp. Campos com limite de tamanho.
- **Links externos** abrem em nova aba com `rel="noopener"`, sem acesso de volta à página.
- **Fontes no próprio site:** nada é carregado do Google, o que é melhor para a LGPD e para a velocidade.
- **Content-Security-Policy** no HTML gerado pelo build e cabeçalhos de segurança configurados para hospedagem estática. Verifique as respostas da hospedagem de produção antes de liberar.
- **Cabeçalhos de segurança** prontos para Netlify (`public/_headers`) e Vercel (`vercel.json`):
  CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, HSTS e COOP.
- **Sem source maps** no build, então o código-fonte não fica exposto no site publicado.

Telefone, Instagram e e-mail ficam visíveis no site e no repositório, de propósito, porque são os seus canais de contato.
