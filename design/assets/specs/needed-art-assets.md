# Asset Specs — Inventory: itens com status Needed

> **Source**: design/assets/entity-inventory.md (linhas 7, 13 a 17 da tabela Entities)
> **Art direction**: design/game-brief.md (Look and references) — no art bible
> **Generated**: 2026-12-16
> **Review mode**: solo — art-director e technical-artist pulados; restrições técnicas não validadas
> **Status**: 6 assets specced / 0 approved / 0 in production / 0 done
>
> Ancorado na linha Look do brief: não há art bible, então cor, forma e padrões de arquivo abaixo
> são propostas, não restrições. Tamanhos copiados dos arquivos que já existem em
> `prototypes/bee-a-gardener/assets/`.

## Bloco de estilo (colar antes de cada prompt)

> cute rounded 3D mobile-game asset, soft glossy shading, warm light from the top-left, clean medium-thick dark-brown outline like a polished casual game icon, saturated cozy colours, subtle white rim highlight, ONE single object centred with a little margin, perfectly flat solid magenta #FF00FF background, no ground, no grass patch, no cast shadow, no text, no frame, square 1:1 image, 2048×2048.
> **Negative:** floating sparkles, loose particles, gradient background, magenta or hot-pink inside the object, ground tile, sign, text.

Fluxo: gerar em 2048×2048 com fundo magenta sólido; o fundo sai por um passo de PIL (chave por min(R-G, B-G) com despill), depois corte e redimensionamento. Nada no objeto pode ter rosa ou magenta.

Depois de entregue cada arquivo: entrada no `assets/provenance.yaml`, embutido em `assets/sprites.js` e, se for nome novo, na lista `IMG` do `index.html`.

---

## ASSET-001 — Camomila (troca)

| Field | Value |
|-------|-------|
| Category | Sprite / 2D Art |
| Dimensions | 148×150 px (as outras flores têm 150 px de altura) |
| Format | PNG com transparência |
| Naming | `assets/flower-chamomile.png` (substitui o atual) |
| Fonte | `references/` (guardar o novo como `camomila-2.jpeg`) |

**Visual Description:**
Um tufo de camomila: cerca de 7 florezinhas brancas de pétalas finas e arredondadas, com miolo amarelo em cúpula, em hastes verdes finas com folhas penadas verde-claras. As flores são visivelmente menores e mais numerosas que as da Margarida (4 a 5 flores grandes), para a Camomila ("muito pólen, recarga rápida") não parecer repetida. Tão alta quanto larga. A atual é um recorte de mimosa, amarela, que não combina com Margarida e Lavanda.

**Brief Anchor:** o 3D arredondado das flores existentes (Lavanda, Cosmos).

**Generation Prompt:**
`[ESTILO] a small bushy clump of chamomile: about seven small white daisy flowers with thin rounded petals and bright yellow domed centres, thin green stems, airy feathery light-green leaves, cheerful and fluffy, blooms clearly smaller and more numerous than a big daisy, as tall as wide, white petals shaded with soft blue-grey, colours: white, yellow #F5C518, leaf green.`

**Status:** Needed

---

## ASSET-002 — Ícone da pesquisa (troca)

| Field | Value |
|-------|-------|
| Category | UI |
| Dimensions | 128 px de altura (hoje 99×128) |
| Format | PNG com transparência |
| Naming | `assets/icon-research.png` (substitui o atual) |

**Visual Description:**
O frasco do Laboratório, mais rico: frasco redondo de vidro grosso com gargalo curto e rolha de madeira, poção verde-limão brilhando em dois terços, brilho de vidro mais forte e contorno marrom escuro, como o pote da Geleia Real. Sem bolhas flutuando (decisão da iteração 18).
Suposição: a lista de melhorias só diz "Melhorar ícone da pesquisa"; esta é uma leitura (mais detalhe, rolha, contorno). Confirmar com a pessoa.

**Brief Anchor:** ícones de recurso no mesmo 3D arredondado (`icon-jelly`).

**Generation Prompt:**
`[ESTILO] a round-bottomed laboratory flask with a short neck and a small wooden cork stopper, thick clear glass with a strong curved highlight, glowing lime-green potion filling two thirds, soft inner glow, no bubbles, no steam, colours: lime green #7BD93A, glass pale blue-white, cork warm brown.`

**Status:** Needed

---

## ASSET-003 — Ícone "Asas ligeiras"

| Field | Value |
|-------|-------|
| Category | UI |
| Dimensions | 128×128 px |
| Format | PNG com transparência |
| Naming | `assets/icon-wings.png` (liga em `RES` id `wings`, hoje `icon-bee`) |

**Visual Description:**
Um par de asinhas de abelha abertas em V, translúcidas, azul-claro e branco com nervuras finas, e três riscos curtos de velocidade atrás. Duas formas grandes e simples, para ler bem a 44 px.

**Brief Anchor:** 3D arredondado dos ícones de HUD.

**Generation Prompt:**
`[ESTILO] a pair of small translucent bee wings spread in a V shape, pale blue-white with fine visible veins and a soft glossy sheen, three short curved speed lines trailing behind, colours: pale blue #BFE3F5, white, dark-brown outline.`

**Status:** Needed

---

## ASSET-004 — Ícone "Cestinha maior"

| Field | Value |
|-------|-------|
| Category | UI |
| Dimensions | 128×128 px |
| Format | PNG com transparência |
| Naming | `assets/icon-basket.png` (liga em `RES` id `basket`, hoje `icon-plus`) |

**Visual Description:**
Cestinha de vime com alça redonda, cheia a ponto de transbordar de bolinhas douradas de pólen e duas pétalas amarelas. A fartura comunica "maior", sem usar o "+".

**Brief Anchor:** 3D arredondado dos ícones de HUD.

**Generation Prompt:**
`[ESTILO] a small woven wicker basket with a round handle, overflowing with golden round pollen balls and two yellow petals, plump and generous, colours: wicker tan #D9A55B, pollen gold #FFC93C, dark-brown outline. No pink.`

**Status:** Needed

---

## ASSET-005 — Ícone "Coleta ágil"

| Field | Value |
|-------|-------|
| Category | UI |
| Dimensions | 128×128 px |
| Format | PNG com transparência |
| Naming | `assets/icon-gather.png` (liga em `RES` id `gather`, hoje `icon-sparkle`) |

**Visual Description:**
Uma florzinha amarela de pétalas redondas, miolo laranja e três riscos horizontais de velocidade saindo da esquerda. Diferente do relógio (`icon-clock`), que já é "recarga".

**Brief Anchor:** 3D arredondado dos ícones de HUD.

**Generation Prompt:**
`[ESTILO] a small cheerful yellow flower with round petals and an orange centre, three horizontal speed swoosh lines trailing from the left, a sense of quick motion, colours: sunny yellow #FFD23F, orange centre, leaf green stem.`

**Status:** Needed

---

## ASSET-006 — Ícone da aba "Decorações"

| Field | Value |
|-------|-------|
| Category | UI |
| Dimensions | 400×308 px (mesma proporção do `icon-garden`, que fica ao lado na barra de abas) |
| Format | PNG com transparência |
| Naming | `assets/icon-deco.png` (liga em `TABS`, hoje `bush-c`) |

**Visual Description:**
Um pedacinho de ilha isométrica (losango de grama com borda de terra, como o ícone Jardim) com um arbusto redondo florido, uma pedra e um tufo de flores. É a única exceção à regra de "sem chão": o ícone precisa ser irmão do Jardim. Hoje a aba usa o sprite `bush-c`, que não tem contorno e destoa dos outros três ícones.

**Brief Anchor:** `icon-garden` (a aba ao lado).

**Generation Prompt:**
`[ESTILO, but a small isometric diamond tile of grass with a thin soil edge is allowed] a tiny isometric garden tile with a round flowering bush, a small grey rock and a clump of white flowers, matching a garden-tab icon, landscape 400×308 crop, colours: grass green, soil brown, white flowers.`

**Status:** Needed
