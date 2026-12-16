# Visual Entity & Screen Inventory

> Generated: 2026-12-16
> Sources: `design/game-brief.md` (Look and references, Features, Your systems, Out of scope),
> `prototypes/bee-a-gardener/index.html` (lista de sprites, `RES`, `TABS`, `AVATARS`, `DECOS`),
> `prototypes/bee-a-gardener/assets/provenance.yaml`, `production/coisas-para-melhorar.md`
> No art bible and no GDDs exist (`rigor: minimal`): specs are anchored to the brief's **Look** line.
> Families of identical kind are one row with a count; only items that still need art are listed one by one.
> Status: **Done** = o arquivo existe em `prototypes/bee-a-gardener/assets/` com entrada no `provenance.yaml`;
> **Needed** = lacuna concreta no código ou na lista de melhorias.

## Entities

| # | Name | Type | Description | Source | Status |
|---|------|------|-------------|--------|--------|
| 1 | Colmeia (`hive`) | Building | Colmeia amarela de palha sobre um deck de madeira | brief (Look) | Done |
| 2 | Estufa / Laboratório (`greenhouse`) | Building | Estufa de vidro em arco sobre um deck de madeira | brief (Look) | Done |
| 3 | Trono, Fonte, Apiário, Ninho de Operárias (`struct-*`) | Building | As 4 estruturas compradas com Geleia Real e pesquisa de abelhas | index.html (`STRUCTS`) | Done (4) |
| 4 | Canteiro aberto, canteiro trancado, grama (`plot`, `plot-locked`, `grass-tex`) | Environment | Terra em grade, madeira clara com cadeado, textura de grama sem emenda | brief (Look) | Done (3) |
| 5 | Árvores, arbustos, cercas, flores silvestres (`tree-*`, `bush-*`, `fence-*`, `wild-*`) | Environment | Enfeites das bordas da ilha | brief (Look) | Done (11) |
| 6 | 16 flores, da Margarida à Orquídea (`flower-*`) | Item | Uma por tipo de flor plantável | brief (Features) | Done (16) |
| 7 | Camomila (`flower-chamomile`) | Item | Imagem nova: a atual é um recorte de uma mimosa | production/coisas-para-melhorar.md | **Needed** |
| 8 | Decorações: 8 pedras, 6 tufos de grama, 8 canteiros de flor (`rock-*`, `deco-*`) | Item | Compradas com pólen, postas na grama livre | index.html (`DECOS`) | Done (22) |
| 9 | Abelha operária (`bee-strip`) | Character | Tira de animação de voo | brief (Look) | Done |
| 10 | Avatares do jogador (`avatar-03`, `avatar-04`) | Character | Rostos escolhidos ao tocar no selo de nível | index.html (`AVATARS`) | Done (2) |
| 11 | Ícones de recurso: néctar, mel, pólen, Geleia Real | Item | Os quatro recursos do jogo | index.html | Done (4) |
| 12 | Ícones de HUD: engrenagem, relógio, cadeado, mais, terreno, jardim, abelha, flor, missões, melhoria, brilho | Item | Ícones gerais da interface | index.html | Done (11) |
| 13 | Ícone da pesquisa (`icon-research`) | Item | Frasco do Laboratório: melhorar | production/coisas-para-melhorar.md | **Needed** |
| 14 | Ícone "Asas ligeiras" | Item | Hoje reaproveita `icon-bee` | index.html (`RES`) | **Needed** |
| 15 | Ícone "Cestinha maior" | Item | Hoje reaproveita `icon-plus` | index.html (`RES`) | **Needed** |
| 16 | Ícone "Coleta ágil" | Item | Hoje reaproveita `icon-sparkle` | index.html (`RES`) | **Needed** |
| 17 | Ícone da aba "Decorações" | Item | Hoje reaproveita o arbusto `bush-c` | index.html (`TABS`) | **Needed** |

## UI Screens

Todas desenhadas em código, sem arte própria.

| # | Screen Name | Description | Source | Status |
|---|-------------|-------------|--------|--------|
| 1 | Título | "Toque para começar" e controles | index.html (`scenes.title`) | Done |
| 2 | Pausa | Cartão "Pausado" | index.html (`scenes.paused`) | Done |
| 3 | Enxamear | Confirmação do prestígio com Geleia Real | index.html (`drawModal`) | Done |
| 4 | Missões completas | Aviso de que o Enxamear abriu | index.html (`drawModal`) | Done |
| 5 | Ajustes, Avatar, "Enquanto você estava fora" | Janelas do HUD | index.html (`drawModal`) | Done (3) |

## HUD Elements

| # | Element | Description | Source | Status |
|---|---------|-------------|--------|--------|
| 1 | Avatar, barra de XP e selo de nível | Canto superior esquerdo | index.html (`drawHUD`) | Done |
| 2 | Pílulas de néctar, mel e pólen | Topo | index.html (`drawHUD`) | Done |
| 3 | Faixa de Missões e Geleia Real | Presa embaixo da barra de XP | index.html | Done |
| 4 | Abas (Abelhas, Decorações, Jardim, Missões) e painel lateral | Base e borda direita | index.html (`drawTabs`, `drawPanel`) | Done |
| 5 | Botão de centralizar | Canto inferior esquerdo | index.html | Done |

## Audio

Só descrição; nenhum prompt de geração.

| # | Name | Type (SFX / Music / Ambient) | Description | Source | Status |
|---|------|------------------------------|-------------|--------|--------|
| 1 | `music.mp3` | Music | Música de fundo | assets/audio | Done |
| 2 | `pickup-item.mp3` | SFX | Abelha pega a carga na flor | assets/audio | Done |
| 3 | `drop-item.mp3` | SFX | Abelha descarrega na colmeia | assets/audio | Done |
| 4 | `sounds.js` | SFX | Toques, compra, subir de nível, erro (sintetizados em código) | assets/sounds.js | Done |

## Fora do inventário

Desenhado em código, sem arquivo de arte: água da fonte, fumaça da chaminé, texto flutuante, seta de plantio, placas "Nv N", silhuetas "???".
Itens "later" ou fora de escopo do brief (baú com timer, batalhas, castas) não entram.
