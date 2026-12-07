# Design responsivo

O CSS usa Grid, Flexbox, `clamp()`, media queries e safe-area insets. O layout contempla celular estreito, tablets, desktop e telas largas; o hero reduz o custo do campo magnético em movimento reduzido e o canvas limita o pixel ratio a 2.

Em telas de até 600px, o atalho do WhatsApp aparece no fluxo ao final da página, em vez de sobrepor cards ou textos. O formulário e os canais de contato continuam disponíveis nas seções correspondentes.

## Validação

Uma emulação Chromium no localhost mediu 320, 360, 375, 390, 393, 414, 430, 480, 540, 640, 768, 820, 834, 1024, 1280, 1366, 1440, 1536, 1600, 1920, 2560, 3440 e 3840 px; `scrollWidth` do documento não excedeu a largura visível. A emulação aconteceu antes de remover regras CSS idênticas e adicionar o atalho móvel em fluxo; a captura visual final dessas mudanças ficou pendente porque o navegador bloqueou a navegação à prévia compilada. Isso não comprova teste em aparelhos físicos, outros motores de navegador ou ambas as orientações em cada dispositivo.
