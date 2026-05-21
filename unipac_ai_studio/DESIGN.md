---
name: Unipac AI Studio
colors:
  surface: '#f9f9fe'
  surface-dim: '#dad9de'
  surface-bright: '#f9f9fe'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f8'
  surface-container: '#eeedf2'
  surface-container-high: '#e8e8ed'
  surface-container-highest: '#e2e2e7'
  on-surface: '#1a1c1f'
  on-surface-variant: '#43474f'
  inverse-surface: '#2f3034'
  inverse-on-surface: '#f1f0f5'
  outline: '#737780'
  outline-variant: '#c3c6d1'
  surface-tint: '#3a5f94'
  primary: '#001e40'
  on-primary: '#ffffff'
  primary-container: '#003366'
  on-primary-container: '#799dd6'
  inverse-primary: '#a7c8ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#381300'
  on-tertiary: '#ffffff'
  tertiary-container: '#592300'
  on-tertiary-container: '#d8885c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d5e3ff'
  primary-fixed-dim: '#a7c8ff'
  on-primary-fixed: '#001b3c'
  on-primary-fixed-variant: '#1f477b'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdbca'
  tertiary-fixed-dim: '#ffb690'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#723610'
  background: '#f9f9fe'
  on-background: '#1a1c1f'
  surface-variant: '#e2e2e7'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  title-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-uppercase:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  code-block:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  gutter: 24px
  margin: 40px
---

## Brand & Style
O sistema de design foi concebido para transmitir autoridade técnica e confiança institucional. Destinado a desenvolvedores e engenheiros, o estilo "Enterprise Tech" prioriza a eficiência cognitiva e a clareza funcional. A estética é limpa e utilitária, evitando ornamentos desnecessários para focar no fluxo de trabalho técnico. A experiência visual deve evocar uma sensação de robustez e estabilidade, essencial para uma plataforma interna de IA de missão crítica.

A interface utiliza uma abordagem de design plano (flat) evoluída, onde a hierarquia é estabelecida através de tipografia precisa e o uso estratégico de espaços em branco. O objetivo é criar um ambiente de trabalho que minimize distrações, facilitando a interação com modelos de linguagem complexos e grandes volumes de dados.

## Colors
A paleta de cores é fundamentada no **Deep Corporate Blue (#003366)**, que serve como a âncora visual para ações primárias e elementos de marca, transmitindo seriedade e confiança.

- **Primária:** Utilizada para botões de ação principal, estados ativos e navegação de alto nível.
- **Texto & Neutros:** O corpo do texto utiliza **Slate Gray (#475569)** para garantir legibilidade sem o contraste agressivo do preto puro. Cinzas mais claros são aplicados em bordas e elementos secundários.
- **Background:** O fundo utiliza um cinza sutil (**#F8FAFC**) para separar visualmente as áreas de conteúdo das superfícies de cartões brancos.
- **Semântica:** As cores de acento seguem padrões industriais rigorosos: Verde para aprovações e sucesso, Amarelo para alertas preventivos e Vermelho para erros críticos e não-conformidade técnica.

## Typography
A tipografia utiliza a família **Inter**, escolhida por sua legibilidade excepcional em telas de alta densidade e sua natureza neutra e sistemática. 

Para blocos de código e editores técnicos, este sistema de design introduz a **JetBrains Mono**, garantindo que caracteres especiais e indentação sejam interpretados sem ambiguidade pelos desenvolvedores. A hierarquia é estritamente mantida: títulos grandes para nomes de projetos, pesos médios para metadados de sistema e um estilo de label em caixa alta para identificadores de status e categorias de documentação.

## Layout & Spacing
O sistema de design utiliza uma grade de 12 colunas para desktop com calhas (gutters) de 24px. A filosofia de layout é focada na densidade de informações, permitindo que o desenvolvedor visualize múltiplos fluxos de dados simultaneamente.

O ritmo vertical é baseado em uma unidade base de 8px. Margens laterais amplas (40px) são aplicadas em contêineres de documentação para melhorar o foco na leitura. Em interfaces de chat e editores de código, o layout expande-se para ocupar o máximo de área útil disponível, utilizando painéis laterais retráteis para ferramentas de suporte.

## Elevation & Depth
Este sistema de design adota uma abordagem de camadas tonais com sombras ambientes mínimas. A profundidade não é usada para realismo, mas para indicar interatividade e hierarquia de contexto.

- **Nível 0 (Fundo):** Superfície plana em Light Gray.
- **Nível 1 (Cartões e Painéis):** Brancos, com uma borda sutil de 1px (#E2E8F0) e sem sombra, ou uma sombra extremamente difusa (Y: 2px, B: 4px, Opacidade: 4%) para sugerir elevação sobre o fundo.
- **Nível 2 (Popovers e Tooltips):** Sombras ligeiramente mais profundas para indicar que o elemento está flutuando sobre a interface principal e requer atenção imediata.

## Shapes
A linguagem de formas é racional e geométrica. O raio de curvatura padrão é definido em **8px (0.5rem)** para quase todos os elementos da interface, incluindo botões, campos de entrada, cartões e diálogos.

Esta curvatura moderada suaviza a rigidez do ambiente técnico sem comprometer a seriedade "Enterprise". Badges de status e chips de categoria podem utilizar um raio de curvatura maior (pill-shaped) para se diferenciarem visualmente de elementos de ação.

## Components
Os componentes deste sistema de design são otimizados para produtividade técnica:

- **Botões:** O botão primário utiliza o Deep Corporate Blue com texto em branco. Botões secundários usam bordas finas. O estado "disabled" deve ser claramente distinguível para evitar frustração em processos de deploy ou execução.
- **Interface de Chat:** Bolhas de mensagens com fundo neutro para o sistema e um tom sutil de azul para o usuário. Deve suportar renderização de Markdown e blocos de código integrados.
- **Editor de Código:** Tema claro com realce de sintaxe (syntax highlighting) em tons pastéis que respeitam a paleta semântica. Números de linha e guias de indentação são obrigatórios.
- **Badges de Status:** Pequenos rótulos com fundos suaves (pastéis) e texto forte nas cores de acento (Sucesso, Alerta, Erro) para indicar o estado de modelos ou servidores.
- **Data Cards:** Estruturas de cartões brancos com cabeçalhos claros e metadados organizados em grid, facilitando a comparação rápida de métricas de performance de IA.
- **Documentação:** Blocos de texto estruturados com espaçamento generoso, utilizando a hierarquia tipográfica para separar conceitos, exemplos de requisição e tabelas de parâmetros.