# UX Spec: Janelas no celular (sheets)

> **Status**: Implementado (iterações 174–182)
> **Author**: usuário + ux-designer
> **Last Updated**: 2026-12-20
> **Journey Phase(s)**: desconhecida — sem mapa de jornada
> **Platform Target**: Android (Capacitor) e navegador de celular, tela deitada; toque. PC/tablet: sem mudança.
> **Template**: UX Spec

---

## Purpose & Player Need

No celular deitado, o painel lateral (268×524 no layout) encolhe para caber embaixo da barra de cima e o texto cai para 7–9px. As telas onde o jogador **lê e decide** (Missões, Flores, a flor, Adega, Casa do Favo, Laboratório, Ninho, Encomendas, Colmeia todas as estruturas: Trono, Fonte, Apiário, Relógio de Sol; e Abelhas, Decorações, Jardim) passam a abrir numa janela larga sobre o jardim, com texto ~2× maior e alvos de toque de 40–60px.

## Player Context on Arrival

Toca num prédio, num canteiro ou numa aba para comprar, melhorar ou coletar; quer ver o preço, o que tem e apertar o botão. A janela cobre a barra de recursos, por isso cada janela mostra no topo os recursos que gasta.

## Navigation Position

Mesmo lugar do painel lateral: abre pela mesma aba/toque (`state.tab`). Só a forma de desenhar muda. Todas as telas do painel lateral abrem como janela no celular.

## Entry & Exit Points

| Entrada | Saída |
|---|---|
| Aba Missões, faixa Missões do HUD | X; toque fora da janela |
| Toque num canteiro vazio (Flores) / numa flor (a flor) | X; toque fora; plantar fecha e volta ao jardim |
| Toque na Adega / Casa do Favo | X; toque fora; Encomendas troca para o painel de Encomendas |
| Toque na Estufa / Ninho | X; toque fora |
| Abas Abelhas, Decorações, Jardim (barra de baixo) | X; toque fora; atalhos da dica (Abelhas), Ver (Jardim), colocar decoração, Mover, Pá e Construir cerca fecham e seguem para o jardim |
| Toque na Colmeia | X; toque fora |
| Toque no Trono, Fonte, Apiário ou Relógio de Sol | X; toque fora; "Mais um" (Apiário) entra no modo de construir |
| Encomendas (botão na Adega/Casa do Favo) | X; toque fora; Loja de Selos, Favo ou Adega trocam de tela |
| Loja de Selos (botão nas Encomendas) | X; toque fora; Ver flores → Flores Lendárias; Encomendas volta |
| Flores Lendárias (Loja de Selos ou cartão bloqueado nas Flores) | X; toque fora; Sua · plantar → Flores; Loja de Selos volta |
| Novo canteiro / Novo terreno (toque num canteiro trancado / na placa do terreno) | X; toque fora; comprar o terreno fecha a janela |

## Layout Specification

### ASCII Wireframe

Moldura comum (`drawSheet`):

```
┌ TÍTULO  subtítulo                   [recurso][recurso][X]┐
│                                                          │
│   corpo da tela (abaixo)                                 │
└──────────────────────────────────────────────────────────┘
  fundo do jardim escurecido; toque nele fecha
```

Adega / Casa do Favo (prédio à esquerda, trabalho à direita):

```
┌ ADEGA  Nível 3 de 5               [🍯 49K][favo 6][🍾 2][X]┐
│ ┌──────────┐  ▓▓▓▓▓▓ Barril 1 · fermentando · 3:17 [▶ −Xmin]│
│ │  (arte)  │  ░░░░░░ Barril 2 vazio                       │
│ │          │      Favos e mel viram Hidromel nos barris.   │
│ │ Nv 4: …  │  [ Fazer hidromel  favo 2  🍯 10K          ]  │
│ │[Nível 4 👑48]│ [ Brindar +50% ] [ Encomendas (3) ●3 ]    │
└─┴──────────┴──────────────────────────────────────────────┘
```

Laboratório / Ninho:

```
┌ LABORATÓRIO  Pesquisas de flores e adubos   [🍯][🌼][X]┐
│ [🧪 Adubo de néctar ▓▓░░ 2:56  ▶ Anúncio] [Estufa Nv1 👑2 ⏱2min]│
│ [Flores] [Adubos]                              ◀ 1/2 ▶ │
│ 4–6 pesquisas: grade 3×2 de cartões                     │
│ ≤3 pesquisas: uma linha larga cada, botão à direita     │
└─────────────────────────────────────────────────────────┘
```

Colmeia:

```
┌ COLMEIA  Melhorias que fazem mais mel             [🍯 50K][X]┐
│ [Colmeia Nv 1 · melhorias até Nv 10  👑3 ⏱1min]  Comprar: [+1][+10][MAX] │
│ ┌─ Velocidade ─┐ ┌─ Eficiência ─┐ ┌── Armazém ──┐              │
│ │ ícone, Nível │ │              │ │             │              │
│ │ agora        │ │              │ │             │              │
│ │ próximo      │ │              │ │             │              │
│ │ [+1 🍯 30]   │ │ [+1 🍯 45]   │ │ [+1 🍯 25]  │              │
└────────────────────────────────────────────────────────────────┘
```

Encomendas:

```
┌ ENCOMENDAS  Favos e Hidromel por …   [favo 4][🍾 1][selo 35][X]┐
│ ┌ favo favo favo ┐ ┌    favo      ┐ ┌ favo favo favo ┐          │
│ │3 Favos · você tem 4│ …                                       │
│ │ 👑+3   selo+15 │                                             │
│ │[Trocar][Entregar]│                                           │
│ Até 3 por dia · …     [Loja de Selos] [Favo] [Adega]           │
└────────────────────────────────────────────────────────────────┘
```

Trono / Fonte (estruturas com tanque) — mesma coluna do prédio à esquerda:

```
┌ TRONO DA RAINHA  Nível 2 de 10 · produção de tudo  [🌼][👑][X]┐
│ ┌──────────┐ [ Agora: +34% produção          ] (vermelho se desligada) │
│ │  (arte)  │ [🌼 Tanque: 6.75K / 6.75K ▓▓▓▓▓▓]                    │
│ │          │  Gasta 225 pólen por minuto                          │
│ │          │ [ Baixa ][ Média ][ Alta ]                           │
│ │ Nível 3: │  Baixa +17% · Alta +50%                              │
│ │[Nível 3 👑3]│ [Abastecer sozinho: sim] [🌼 Encher tanque]       │
└─┴──────────┴──────────────────────────────────────────────────────┘
```

Apiário: à direita, abelhas N / vagas em destaque, quanto cada apiário dá e a conta; à esquerda, "Mais um 👑custo". Relógio de Sol: à direita, "X% do ritmo por até Hh" em destaque e a comparação sem relógio.

Abelhas: à esquerda, a abelha grande e o botão de criar ("Colmeia lotada" sem vaga); à direita, N / vagas em destaque, quatro contadores (Voando, Na flor, Em casa, No Favo) e uma faixa com a dica do momento e um botão que leva até a solução (Ir ao Jardim / Abrir Colmeia / Ver flores).

Decorações: abas das 4 categorias; à direita, o progresso do bônus e o aviso de preço (`?` explica). Grade 4 colunas com todas as decorações da categoria (até 12, sem páginas); o cartão inteiro coloca a decoração. Embaixo: Construir cerca e a dica de mover/vender.

Jardim: grade 3×3 com os 9 itens (Canteiro, Estufa, Ninho, 6 estruturas), arte ajustada ao tamanho real da imagem (`structIcon`), nome, estado em 1–2 linhas (vermelho quando a estrutura está sem pólen) e o botão (Construir / Ver / preço / cadeado). Embaixo: Mover, Pá e a dica dos canteiros.

Novo canteiro e Novo terreno (`sheetExpand`): à esquerda o ícone grande, uma linha do que o botão faz e o botão (preço em mel, Construir, cadeado do nível, ou cinza quando acabou); à direita a contagem grande ("2 de 9"), uma fileira de marcas (verde = aberto/comprado) e três linhas do que dá.

Loja de Selos e Flores Lendárias: 3 cartões altos (`sheetTallCards`) — arte grande, nome, efeito, linha secundária e o botão de preço em selos embaixo (cinza sem selos). Selos: Vaga de abelha, Geleia Real, Flores Lendárias (Ver flores). Lendárias: as 3 flores; comprada vira "Sua · plantar". Barra de baixo: dica + atalho de volta (Encomendas / Loja de Selos).

Missões: 2 colunas × 5 linhas, todas as missões. Flores: 4 colunas × 5 linhas, todas as flores. A flor: arte grande à esquerda; néctar, pólen, recarga, +1/+10/MAX e Melhorar à direita.

### Layout Zones

- Cabeçalho (70 un.): título, subtítulo, recursos, X (alvo 52×52).
- Corpo: margem 18 un.; colunas por `sheetCols` (esquerda ≤ 36% da largura) ou grade por `sheetGrid`.
- A janela tem no máximo 1000×640 un. e fica centrada na área visível.

### Component Inventory

`drawSheet` (moldura), `sheetGrid`, `sheetCols`, `sheetBldStrip` (nível do prédio), `sheetLines` (linhas de texto espalhadas num vão), `structIcon` (arte de estrutura ajustada a uma caixa), `sheetBuyModes` (+1/+10/MAX), `sheetTipArea`, `sheetBuilding` (coluna do prédio), `sheetJobRow` (barril/vaga), `sheetOrdersBtn`, `missionAction`, `fitSize` (encolhe texto longo até caber).

### Information Hierarchy

1. O que posso fazer agora (botão grande, verde quando dá)
2. Quanto custa e quanto tenho (preço no botão, recursos no cabeçalho)
3. O que está rodando (barras de progresso com tempo)
4. Explicação (linha pequena; toque no cartão abre o balão `?`)

## States & Variants

- **Quando vira janela**: `viewScale × panelScale() < tune.panelSheetBelow` (0.8). PC 1280×720 e tablet 1024×768 ficam no painel lateral.
- Adega com anúncio pronto (app Android): o barril em andamento ganha o chip `▶ −Xmin`; a linha inteira é o botão.
- Pesquisa em andamento com anúncio pronto: botão verde "Anúncio" no topo e no cartão.
- Prédio no nível máximo: "Nível máximo" cinza.
- Sobra de espaço na Adega/Favo: a frase do que o prédio faz preenche o vão.

## Interaction Map

| Toque | Resultado |
|---|---|
| X, ou fundo fora da janela | fecha (`state.tab = null`) |
| Dentro da janela, fora dos botões | nada (o jardim não recebe toque nem arrasto) |
| Cartão de pesquisa ou de melhoria da Colmeia (fora do botão) | mostra o balão explicativo (`pinTip`) |
| Cartão de flor | planta (ou leva ao Laboratório/Loja de Selos se bloqueada) |
| Botões | os mesmos efeitos do painel lateral (mesmas funções) |

## Data Requirements

Somente leitura do `state` existente; nenhum dado novo. Um valor de config novo: `panelSheetBelow` em `prototypes/bee-a-gardener/config.js`.

## Events Fired

Nenhum novo; os botões chamam as funções já existentes (`claimMission`, `plant`, `buyFlowerUp`, `startMead`, `startComb`, `levelStruct`, `startResearch`, `upgradeBld`, `buyUp`, `deliverOrder`, `swapOrder`, `refuel`, `startBuildStruct`, `buyBee`, `startPlace`, `openFence`, `openShovel`, `openHouse`, `adResearch`, `adMead`).

## Transitions & Animations

Entra com fade e sobe 40 un. usando o mesmo `panelK` do painel lateral; os botões só respondem depois de 95% da entrada.

## Input Method Completeness Checklist

- [x] Toque: todos os alvos ≥ 40 un. de altura (~32 px CSS em 844×390)
- [x] Mouse: mesmo caminho de clique
- [ ] Teclado/gamepad: não suportado pelo jogo (fora do escopo)

## Accessibility

Texto principal 17–21 un. (~13–17 px CSS em 844×390), contra 13–15 un. a ~0.63 de escala antes (~8–9 px). Cor nunca é o único sinal: botões indisponíveis também mudam o texto ("Precisa Estufa Nv 2").

## Localization Considerations

Só pt-BR. Textos longos encolhem com `fitSize` até 11–14 un.; não quebram linha.

## Acceptance Criteria

- Em 844×390 e 667×375, as telas listadas em Purpose abrem como janela, sem texto cortado ou sobreposto (prints em `prototypes/bee-a-gardener/evidence/iteration-174..182-*`).
- Em 1280×720, as mesmas telas abrem no painel lateral como antes.
- X e toque fora fecham; toque dentro não mexe no jardim.
- Plantar, melhorar, pesquisar, fazer favo/hidromel, comprar melhorias da Colmeia, entregar/trocar encomendas, abrir a Loja de Selos, trocar Baixa/Média/Alta, abastecer, subir nível de estrutura construir mais um Apiário, criar abelha, trocar categoria e colocar decoração, Ver/Construir no Jardim, Mover e os atalhos da dica das Abelhas, comprar na Loja de Selos e comprar/plantar Flores Lendárias, abrir canteiro e comprar terreno funcionam pela janela.

## Open Questions

- Mapa de jornada do jogador não existe. Criar a partir do modelo em `.claude/docs/templates/player-journey.md`.
- Nas Flores do Laboratório os cartões têm espaço vazio (flor não tem linha "próximo"); vale mostrar o néctar/pólen esperado?
