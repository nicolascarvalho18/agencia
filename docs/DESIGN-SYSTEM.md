# Design system

Identidade definida no briefing: azul `#1C30C5`, vermelho `#F0392D`, azul profundo `#11163D`, off-white `#F3F4F8` e branco `#FFFFFF`. Os tokens principais estão em `src/assets/style.css`; o CSS de composição em `src/assets/redesign.css` reutiliza essa paleta. Tipografia Funnel Display e Funnel Sans é empacotada localmente. Símbolo da marca é SVG nos componentes.

Breakpoints são definidos junto aos componentes e folhas de estilo; não há pacote de tokens separado. Respeitar `prefers-reduced-motion`.
