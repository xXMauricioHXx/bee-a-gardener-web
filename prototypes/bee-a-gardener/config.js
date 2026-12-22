// PROTOTYPE - NOT FOR PRODUCTION
// Question: dá vontade de voltar ao jardim para comprar o próximo upgrade e ver mais abelhas voando?
// Date: 2026-12-14
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// The first flowers started from the Unity FlowerDefinition values. Iteration 15 rebalanced the
// flowers, the hive batch and lab flower research with a bot playing the real rules for 4 game
// hours: a new flower every 5-15 minutes in the first hour, the lab's flowers through hour 3.
// Iteration 166 made every research time and the Hidromel 4x longer, so a rewarded ad (Android app) is worth watching.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  musicVolume: { value: 0.5, min: 0, max: 1, step: 0.05 },       // background music, as a share of volume
  pickupVolume: { value: 0.6, min: 0, max: 1, step: 0.05 },      // the bee's pickup sound, as a share of volume
  pickupSeconds: { value: 1, min: 0.1, max: 1.1, step: 0.05 },   // how much of the start of audio/pickup-item.mp3 plays
  pickupGap: { value: 0.12, min: 0, max: 2, step: 0.01 },        // least time between two pickup sounds, so many bees don't pile up
  dropVolume: { value: 0.6, min: 0, max: 1, step: 0.05 },        // the sound of a bee putting its load in the hive
  dropGap: { value: 0.12, min: 0, max: 2, step: 0.01 },          // least time between two drop sounds

  // ---- Start of a garden ----
  startHoney: { value: 20, min: 0, max: 500, step: 1 },          // honey at the start (and after a swarm)
  startBees: { value: 1, min: 1, max: 10, step: 1 },             // worker bees at the start
  startOpenPlots: { value: 2, min: 1, max: 12, step: 1 },        // flower beds open at the start

  // ---- Worker bees ----
  beeSpeed: { value: 140, min: 40, max: 400, step: 5 },          // flight speed, px per second
  collectTime: { value: 1.6, min: 0.2, max: 6, step: 0.1 },      // seconds spent on a flower
  unloadTime: { value: 0.8, min: 0.1, max: 4, step: 0.1 },       // seconds spent unloading at the hive
  beeCostHoney: { value: 25, min: 1, max: 500, step: 1 },        // honey for the 2nd bee
  beeCostPollen: { value: 10, min: 0, max: 500, step: 1 },       // pollen for the 2nd bee
  beeCostGrowth: { value: 1.45, min: 1.05, max: 3, step: 0.05 }, // each bee costs this many times the last

  // ---- Flower beds ----
  plotCost: { value: 40, min: 1, max: 1000, step: 1 },           // honey for the first locked bed
  plotCostGrowth: { value: 1.25, min: 1.05, max: 3, step: 0.05 }, // each bed costs this many times the last; 1.25: a lot's 4 beds grow ~2.4x a lot, close to the lots' own 2x (was 1.6: beds past lot 8 cost 10^4-10^11 times their lot)
  removeRefund: { value: 0.5, min: 0, max: 1, step: 0.05 },      // share of the plant price back when a flower is removed

  // ---- Land: 6 lots around the island, sold in order; each brings 4 locked beds and stays after swarming ----
  lot1Level: { value: 8, min: 1, max: 60, step: 1 },             // player level that puts lot 1 on sale
  lot1Cost: { value: 3000, min: 1, max: 1e9, step: 100 },         // honey for lot 1
  lot2Level: { value: 12, min: 1, max: 60, step: 1 },
  lot2Cost: { value: 15000, min: 1, max: 1e9, step: 100 },
  lot3Level: { value: 16, min: 1, max: 60, step: 1 },
  lot3Cost: { value: 60000, min: 1, max: 1e9, step: 100 },
  lot4Level: { value: 20, min: 1, max: 60, step: 1 },
  lot4Cost: { value: 200000, min: 1, max: 1e9, step: 100 },
  lot5Level: { value: 24, min: 1, max: 60, step: 1 },
  lot5Cost: { value: 600000, min: 1, max: 1e9, step: 100 },
  lot6Level: { value: 28, min: 1, max: 60, step: 1 },
  lot6Cost: { value: 2000000, min: 1, max: 1e9, step: 100 },
  lot7Level: { value: 30, min: 1, max: 80, step: 1 },            // lots 7 and 8 close the ring's two corners; 9 to 12 start a second ring, right and front
  lot7Cost: { value: 5000000, min: 1, max: 1e12, step: 100 },
  lot8Level: { value: 32, min: 1, max: 80, step: 1 },
  lot8Cost: { value: 10000000, min: 1, max: 1e12, step: 100 },
  lot9Level: { value: 34, min: 1, max: 80, step: 1 },
  lot9Cost: { value: 20000000, min: 1, max: 1e12, step: 100 },
  lot10Level: { value: 36, min: 1, max: 80, step: 1 },
  lot10Cost: { value: 40000000, min: 1, max: 1e12, step: 100 },
  lot11Level: { value: 38, min: 1, max: 80, step: 1 },
  lot11Cost: { value: 80000000, min: 1, max: 1e12, step: 100 },
  lot12Level: { value: 40, min: 1, max: 80, step: 1 },
  lot12Cost: { value: 160000000, min: 1, max: 1e12, step: 100 },
  lot13Level: { value: 42, min: 1, max: 80, step: 1 },            // lots 13 to 15 close the second ring's corners (right, left, front)
  lot13Cost: { value: 320000000, min: 1, max: 1e12, step: 100 },
  lot14Level: { value: 44, min: 1, max: 80, step: 1 },
  lot14Cost: { value: 640000000, min: 1, max: 1e12, step: 100 },
  lot15Level: { value: 46, min: 1, max: 80, step: 1 },
  lot15Cost: { value: 1280000000, min: 1, max: 1e12, step: 100 },
  lot16Level: { value: 48, min: 1, max: 99, step: 1 },            // lots 16 to 24: a third ring, right and front (middles, outer ones, corner)
  lot16Cost: { value: 2560000000, min: 1, max: 1e13, step: 100 },
  lot17Level: { value: 50, min: 1, max: 99, step: 1 },
  lot17Cost: { value: 5120000000, min: 1, max: 1e13, step: 100 },
  lot18Level: { value: 52, min: 1, max: 99, step: 1 },
  lot18Cost: { value: 10240000000, min: 1, max: 1e13, step: 100 },
  lot19Level: { value: 54, min: 1, max: 99, step: 1 },
  lot19Cost: { value: 20480000000, min: 1, max: 1e13, step: 100 },
  lot20Level: { value: 56, min: 1, max: 99, step: 1 },
  lot20Cost: { value: 40960000000, min: 1, max: 1e13, step: 100 },
  lot21Level: { value: 58, min: 1, max: 99, step: 1 },
  lot21Cost: { value: 81920000000, min: 1, max: 1e13, step: 100 },
  lot22Level: { value: 60, min: 1, max: 99, step: 1 },
  lot22Cost: { value: 163840000000, min: 1, max: 1e13, step: 100 },
  lot23Level: { value: 62, min: 1, max: 99, step: 1 },
  lot23Cost: { value: 327680000000, min: 1, max: 1e13, step: 100 },
  lot24Level: { value: 64, min: 1, max: 99, step: 1 },
  lot24Cost: { value: 655360000000, min: 1, max: 1e13, step: 100 },

  // ---- Wind: trees, plants and flowers lean from their foot (top moves, base stays); rocks stay still ----
  swayTree: { value: 0.035, min: 0, max: 0.2, step: 0.005 },      // how far a tree leans (sideways shift per pixel of height)
  swayBush: { value: 0.045, min: 0, max: 0.2, step: 0.005 },      // ...a plant
  swayFlower: { value: 0.06, min: 0, max: 0.2, step: 0.005 },     // ...a flower
  swaySpeed: { value: 1.3, min: 0, max: 6, step: 0.1 },           // how fast the wind goes back and forth

  loadMinSeconds: { value: 0.8, min: 0, max: 5, step: 0.1 },      // the loading screen stays at least this long, so it never just flashes

  // ---- Shadows: each sprite's own shape, blurred once and kept (a frame only copies them) ----
  shadowAlpha: { value: 0.25, min: 0, max: 0.8, step: 0.01 },     // how dark the shadows are (0: no shadows)
  shadowBlur: { value: 5, min: 0, max: 20, step: 1 },              // how soft their edges are, in points
  shadowShear: { value: 0.7, min: -2, max: 2, step: 0.05 },         // how far they lean sideways as they fall toward the front (+ right, - left)
  shadowSquash: { value: 0.35, min: 0.1, max: 1, step: 0.01 },     // how flat they lie on the ground (1: as tall as the sprite)
  // sh<Kind>X/Y move one kind's shadows (world points, + right, + down); sh<Kind>W/H stretch them (1: as cast). Editar sombras in the tweak panel sets them
  shHiveX: { value: -26, min: -150, max: 150, step: 1 }, shHiveY: { value: -42, min: -150, max: 150, step: 1 }, shHiveW: { value: 1.03, min: 0.1, max: 3, step: 0.01 }, shHiveH: { value: 1.18, min: 0.1, max: 3, step: 0.01 },
  shLabX: { value: 45, min: -150, max: 150, step: 1 }, shLabY: { value: 20, min: -150, max: 150, step: 1 }, shLabW: { value: 1.43, min: 0.1, max: 3, step: 0.01 }, shLabH: { value: 1.72, min: 0.1, max: 3, step: 0.01 },
  shNestX: { value: 0, min: -150, max: 150, step: 1 }, shNestY: { value: 0, min: -150, max: 150, step: 1 }, shNestW: { value: 1, min: 0.1, max: 3, step: 0.01 }, shNestH: { value: 1, min: 0.1, max: 3, step: 0.01 },
  shCombX: { value: -14, min: -150, max: 150, step: 1 }, shCombY: { value: -15, min: -150, max: 150, step: 1 }, shCombW: { value: 1, min: 0.1, max: 3, step: 0.01 }, shCombH: { value: 1.24, min: 0.1, max: 3, step: 0.01 },
  shCellarX: { value: -3, min: -150, max: 150, step: 1 }, shCellarY: { value: -20, min: -150, max: 150, step: 1 }, shCellarW: { value: 1.02, min: 0.1, max: 3, step: 0.01 }, shCellarH: { value: 1.58, min: 0.1, max: 3, step: 0.01 },
  shFountainX: { value: 8, min: -150, max: 150, step: 1 }, shFountainY: { value: -18, min: -150, max: 150, step: 1 }, shFountainW: { value: 1.08, min: 0.1, max: 3, step: 0.01 }, shFountainH: { value: 1.76, min: 0.1, max: 3, step: 0.01 },
  shApiaryX: { value: -12, min: -150, max: 150, step: 1 }, shApiaryY: { value: -11, min: -150, max: 150, step: 1 }, shApiaryW: { value: 1.24, min: 0.1, max: 3, step: 0.01 }, shApiaryH: { value: 1, min: 0.1, max: 3, step: 0.01 },
  shThroneX: { value: -4, min: -150, max: 150, step: 1 }, shThroneY: { value: -5, min: -150, max: 150, step: 1 }, shThroneW: { value: 1.01, min: 0.1, max: 3, step: 0.01 }, shThroneH: { value: 0.91, min: 0.1, max: 3, step: 0.01 },
  shSundialX: { value: 0, min: -150, max: 150, step: 1 }, shSundialY: { value: 0, min: -150, max: 150, step: 1 }, shSundialW: { value: 1, min: 0.1, max: 3, step: 0.01 }, shSundialH: { value: 1, min: 0.1, max: 3, step: 0.01 },
  shTreeX: { value: 0, min: -150, max: 150, step: 1 }, shTreeY: { value: 0, min: -150, max: 150, step: 1 }, shTreeW: { value: 1, min: 0.1, max: 3, step: 0.01 }, shTreeH: { value: 1.6, min: 0.1, max: 3, step: 0.01 },
  shBushX: { value: 0, min: -150, max: 150, step: 1 }, shBushY: { value: 0, min: -150, max: 150, step: 1 }, shBushW: { value: 1, min: 0.1, max: 3, step: 0.01 }, shBushH: { value: 1, min: 0.1, max: 3, step: 0.01 },
  shFlowerX: { value: 0, min: -150, max: 150, step: 1 }, shFlowerY: { value: 0, min: -150, max: 150, step: 1 }, shFlowerW: { value: 1, min: 0.1, max: 3, step: 0.01 }, shFlowerH: { value: 1, min: 0.1, max: 3, step: 0.01 },
  shRockX: { value: 0, min: -150, max: 150, step: 1 }, shRockY: { value: -1, min: -150, max: 150, step: 1 }, shRockW: { value: 1, min: 0.1, max: 3, step: 0.01 }, shRockH: { value: 1.97, min: 0.1, max: 3, step: 0.01 },
  // ---- Life: the buildings breathe, honey drips, glass gleams, bees come and go; butterflies and petals in the garden ----
  breathAmp: { value: 0.012, min: 0, max: 0.05, step: 0.001 },    // how much a building swells as it breathes (share of its height; stone ones stay still)
  breathSpeed: { value: 1.6, min: 0, max: 6, step: 0.1 },          // how fast (radians a second: 1.6 is one breath in about 4 s)
  dripSeconds: { value: 3.5, min: 0, max: 12, step: 0.1 },         // a honey drop: how long it takes to swell and fall (0: none)
  dripFall: { value: 5, min: 0, max: 20, step: 0.5 },              // ...how far it falls, in drop sizes
  glintSeconds: { value: 7, min: 0, max: 30, step: 0.5 },          // the gleam across the greenhouse glass: once every this many seconds (0: none)
  glintAlpha: { value: 0.55, min: 0, max: 1, step: 0.05 },         // ...how bright
  doorBeeSeconds: { value: 2.6, min: 0, max: 10, step: 0.1 },      // bees in and out of the hive's door: one trip takes this long (0: none)
  butterflies: { value: 4, min: 0, max: 12, step: 1 },             // butterflies among the flowers (they come once something blooms)
  butterflySeconds: { value: 6, min: 1, max: 20, step: 0.5 },      // ...how long one rests on a flower and flies to the next
  petals: { value: 7, min: 0, max: 30, step: 1 },                  // petals on the wind over the land
  petalSeconds: { value: 7, min: 1, max: 20, step: 0.5 },          // ...how long one is in the air
  petalDrift: { value: 260, min: 0, max: 800, step: 10 },          // ...how far the wind carries it sideways, in px
  petalFall: { value: 90, min: 0, max: 400, step: 10 },            // ...how far it falls, in px
  treeFx: { value: 1, min: 0, max: 3, step: 0.5 },                 // petals and leaves falling from the trees: times each tree's own count (0: none)
  treeFxSeconds: { value: 4.5, min: 1, max: 15, step: 0.5 },       // ...how long one takes from the crown to the ground
  treeFxDrift: { value: 40, min: 0, max: 200, step: 5 },           // ...how far the wind carries it sideways, in px
  treeFxMax: { value: 40, min: 0, max: 200, step: 5 },             // ...the most in the air at once, across the whole garden
  treeFxSize: { value: 1.7, min: 0.5, max: 4, step: 0.1 },         // ...how big each petal or leaf is
  ants: { value: 7, min: 0, max: 20, step: 1 },                    // ants walking from each Formigueiro to the nearest bed and back (0: none)
  antSpeed: { value: 14, min: 2, max: 60, step: 1 },                // ...how fast, in world px a second
  antSize: { value: 1, min: 0.5, max: 3, step: 0.1 },               // ...how big (1: about 7 px long)
  antReach: { value: 4, min: 1, max: 12, step: 0.5 },               // ...the farthest bed they walk to, in tiles; past it they walk a short trail beside the mound
  antMax: { value: 60, min: 0, max: 300, step: 10 },                // ...the most drawn at once, across the whole garden
  poolAlpha: { value: 0.9, min: 0, max: 1, step: 0.05 },            // the Pedra com poça's moving water: how strong (0: still)
  poolRippleSeconds: { value: 2.4, min: 0.5, max: 8, step: 0.1 },   // ...how long one drop's rings take to spread and fade

  // ---- Camera: drag to move, pinch or mouse wheel to zoom ----
  camMaxZoom: { value: 1.8, min: 1, max: 4, step: 0.1 },          // the closest zoom
  camMinZoom: { value: 0.8, min: 0.3, max: 1, step: 0.05 },       // the farthest zoom, as a share of the zoom that shows all the land
  camHomeZoom: { value: 0.45, min: 0.2, max: 1, step: 0.05 },     // Centralizar shows all the land while it fits this close; a bigger garden centres on the hive at this zoom instead (pinch out to see it all)
  uiMinW: { value: 1040, min: 640, max: 1280, step: 20 },          // on a small screen the layout shows at least this many logical px across, never fewer: smaller means bigger buttons
  uiMinH: { value: 520, min: 360, max: 720, step: 20 },           // the same, top to bottom (the 1280x720 layout's edges are cut; the HUD stays pinned to the screen edges)
  panelSheetBelow: { value: 0.8, min: 0, max: 2, step: 0.05 }, // when the side panel would show at less than this scale (a phone), Missões, Flores, the flower, the Adega, the Casa do Favo, the Laboratório, the Ninho, Encomendas, the Colmeia, every structure, Abelhas, Decorações, Jardim, the Loja de Selos, the Flores Lendárias, Novo canteiro and Novo terreno open as a wide sheet over the garden instead
  camDragPx: { value: 10, min: 2, max: 40, step: 1 },             // a finger moves this far (screen px) before a tap becomes a drag
  camWheel: { value: 0.0015, min: 0.0002, max: 0.01, step: 0.0001 }, // zoom per wheel unit
  camGlide: { value: 5, min: 1, max: 20, step: 0.5 },             // how fast the camera glides to a lot or to the centre

  // ---- Decorations: bought with pollen in the Decorações tab, placed on free grass, kept after swarming ----
  decoTreeCost: { value: 40, min: 1, max: 100000, step: 1 },      // pollen for the first tree of a kind
  decoBushCost: { value: 20, min: 1, max: 100000, step: 1 },      // pollen for the first bush of a kind
  decoFlowerCost: { value: 8, min: 1, max: 100000, step: 1 },     // pollen for the first flower patch of a kind
  decoCostGrowth: { value: 1.25, min: 1, max: 3, step: 0.05 },    // each one of the same kind costs this many times the last
  decoTotalGrowth: { value: 1.1, min: 1, max: 1.5, step: 0.01 }, // ...and every decoration in the garden, of any kind, makes the next cost this many times more (a sink for spare pollen)
  decoRefund: { value: 0.5, min: 0, max: 1, step: 0.05 },         // share of the pollen back when one is sold
  decoBonusEvery: { value: 5, min: 1, max: 50, step: 1 },         // decorations for each step of the nectar bonus
  decoBonusStep: { value: 0.01, min: 0, max: 0.2, step: 0.01 },   // extra nectar per step
  decoBonusMax: { value: 0.2, min: 0, max: 2, step: 0.01 },       // the most extra nectar decorations give
  decoGap: { value: 0.45, min: 0.1, max: 2, step: 0.05 },         // the closest two decorations may stand, in tiles
  decoSceneryGap: { value: 0.8, min: 0.1, max: 3, step: 0.05 },   // the closest a decoration may stand to the hive, the lab and the fixed trees and bushes

  // ---- Fences: built on the lines between cells (Decorações → Construir cerca), drawn in code ----
  fenceCost: { value: 5, min: 0, max: 100000, step: 1 },          // pollen for each piece (one cell side); decoRefund of it comes back when taken away
  fenceHeight: { value: 30, min: 10, max: 80, step: 1 },          // how tall the fence stands, px
  fencePostW: { value: 11, min: 4, max: 40, step: 1 },            // a post's width, px
  fenceDecoGap: { value: 0.25, min: 0, max: 2, step: 0.05 },      // the closest a fence may pass a decoration or a fixed tree, in tiles

  // ---- Hive: nectar storage and honey making ----
  storeBase: { value: 200, min: 20, max: 5000, step: 10 },       // nectar the hive holds at level 1
  storeGrowth: { value: 1.45, min: 1.05, max: 3, step: 0.05 },   // capacity multiplier per storage level
  convertInterval: { value: 2.0, min: 0.2, max: 10, step: 0.1 }, // seconds between honey batches at level 1
  convertBatch: { value: 10, min: 1, max: 200, step: 1 },        // nectar taken per batch
  honeyPerNectar: { value: 0.5, min: 0.1, max: 5, step: 0.05 },  // honey made from one nectar at efficiency level 1
  speedFactor: { value: 0.94, min: 0.5, max: 0.99, step: 0.01 }, // interval multiplier per speed level
  minInterval: { value: 0.25, min: 0.05, max: 2, step: 0.05 },   // the fastest a batch can be, seconds
  effGrowth: { value: 1.05, min: 1.01, max: 1.5, step: 0.005 },  // honey-per-nectar multiplier per efficiency level, no ceiling
  batchGrowth: { value: 1.25, min: 1, max: 2, step: 0.01 },      // each speed level makes the batch this many times bigger, so the hive keeps up with nectar that grows by multiplying

  // ---- Upgrade prices (honey) ----
  speedUpCost: { value: 30, min: 1, max: 1000, step: 1 },
  speedUpGrowth: { value: 1.35, min: 1.05, max: 3, step: 0.05 },
  effUpCost: { value: 45, min: 1, max: 1000, step: 1 },
  effUpGrowth: { value: 1.4, min: 1.05, max: 3, step: 0.05 },
  storeUpCost: { value: 25, min: 1, max: 1000, step: 1 },
  storeUpGrowth: { value: 1.5, min: 1.05, max: 3, step: 0.05 },
  upgradeMaxLevel: { value: 100, min: 5, max: 500, step: 1 },    // the Unity tracks run 1 to 100

  // ---- Building levels: the Colmeia, the Estufa and the Ninho rise with Royal Jelly and a build time ----
  // The Colmeia caps Velocidade, Eficiência and Armazém; the Estufa caps the fertilizers, the flower levels
  // and which flowers can be researched; the Ninho caps the bee research. Working buildings go on working.
  hiveMaxLevel: { value: 10, min: 1, max: 30, step: 1 },
  hiveUpPerLevel: { value: 10, min: 1, max: 100, step: 1 },        // hive upgrades up to this x the Colmeia's level
  hiveLv2Jelly: { value: 3, min: 0, max: 500, step: 1 }, // Colmeia Nv 2: Royal Jelly
  hiveLv2Time: { value: 60, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  hiveLv3Jelly: { value: 5, min: 0, max: 500, step: 1 }, // Colmeia Nv 3: Royal Jelly
  hiveLv3Time: { value: 300, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  hiveLv4Jelly: { value: 8, min: 0, max: 500, step: 1 }, // Colmeia Nv 4: Royal Jelly
  hiveLv4Time: { value: 900, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  hiveLv5Jelly: { value: 12, min: 0, max: 500, step: 1 }, // Colmeia Nv 5: Royal Jelly
  hiveLv5Time: { value: 1800, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  hiveLv6Jelly: { value: 16, min: 0, max: 500, step: 1 }, // Colmeia Nv 6: Royal Jelly
  hiveLv6Time: { value: 3600, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  hiveLv7Jelly: { value: 20, min: 0, max: 500, step: 1 }, // Colmeia Nv 7: Royal Jelly
  hiveLv7Time: { value: 7200, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  hiveLv8Jelly: { value: 25, min: 0, max: 500, step: 1 }, // Colmeia Nv 8: Royal Jelly
  hiveLv8Time: { value: 14400, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  hiveLv9Jelly: { value: 30, min: 0, max: 500, step: 1 }, // Colmeia Nv 9: Royal Jelly
  hiveLv9Time: { value: 21600, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  hiveLv10Jelly: { value: 35, min: 0, max: 500, step: 1 }, // Colmeia Nv 10: Royal Jelly
  hiveLv10Time: { value: 28800, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  houseMaxLevel: { value: 5, min: 1, max: 20, step: 1 },          // the Estufa and the Ninho
  houseResPerLevel: { value: 2, min: 1, max: 50, step: 1 },        // research tracks up to this x the house's level
  flowerPerLabLevel: { value: 20, min: 1, max: 500, step: 1 },     // flower levels up to this x the Estufa's level
  houseLv2Jelly: { value: 2, min: 0, max: 500, step: 1 }, // Estufa or Ninho Nv 2: Royal Jelly
  houseLv2Time: { value: 120, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  houseLv3Jelly: { value: 4, min: 0, max: 500, step: 1 }, // Estufa or Ninho Nv 3: Royal Jelly
  houseLv3Time: { value: 600, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  houseLv4Jelly: { value: 6, min: 0, max: 500, step: 1 }, // Estufa or Ninho Nv 4: Royal Jelly
  houseLv4Time: { value: 1800, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  houseLv5Jelly: { value: 8, min: 0, max: 500, step: 1 }, // Estufa or Ninho Nv 5: Royal Jelly
  houseLv5Time: { value: 3600, min: 0, max: 172800, step: 30 }, // ...and its build time, seconds
  resCloverLab: { value: 2, min: 1, max: 20, step: 1 },            // the Estufa level a flower research needs (the others: 1)
  resLilyLab: { value: 3, min: 1, max: 20, step: 1 },
  resFoxgloveLab: { value: 4, min: 1, max: 20, step: 1 },
  resOrchidLab: { value: 5, min: 1, max: 20, step: 1 },

  // ---- Tapping ----
  tapNectar: { value: 3, min: 0, max: 50, step: 1 },             // nectar from tapping a flower in bloom
  tapPollen: { value: 1, min: 0, max: 50, step: 1 },             // pollen from tapping a flower in bloom
  tapHoney: { value: 1, min: 0, max: 50, step: 1 },              // honey from tapping the hive
  tapCooldown: { value: 0.25, min: 0, max: 3, step: 0.05 },      // seconds before the same thing pays again

  // ---- Player level (thin stand-in) ----
  xpPerHoney: { value: 1, min: 0, max: 10, step: 0.1 },          // xp for each honey made
  levelBase: { value: 40, min: 5, max: 1000, step: 5 },          // xp from level 1 to 2
  levelGrowth: { value: 1.55, min: 1.05, max: 3, step: 0.05 },   // each level needs this many times the last

  // ---- Flowers (yield per visit, recharge seconds, plant cost in honey, player level to unlock) ----
  // Each one is worth more per bed than the one before; balanced with a bot playing the real rules.
  daisyNectar: { value: 20, min: 1, max: 2000, step: 1 },   // the starter: cheap and steady
  daisyPollen: { value: 12, min: 0, max: 2000, step: 1 },
  daisyRecharge: { value: 8, min: 0.5, max: 60, step: 0.5 },
  daisyCost: { value: 12, min: 0, max: 5000, step: 1 },
  daisyLevel: { value: 1, min: 1, max: 40, step: 1 },
  bluebellNectar: { value: 10, min: 1, max: 2000, step: 1 },   // the pollen flower: little nectar, lots of pollen, quick refill
  bluebellPollen: { value: 20, min: 0, max: 2000, step: 1 },
  bluebellRecharge: { value: 5, min: 0.5, max: 60, step: 0.5 },
  bluebellCost: { value: 30, min: 0, max: 5000, step: 1 },
  bluebellLevel: { value: 1, min: 1, max: 40, step: 1 },
  lavenderNectar: { value: 25, min: 1, max: 2000, step: 1 },
  lavenderPollen: { value: 28, min: 0, max: 2000, step: 1 },
  lavenderRecharge: { value: 6.5, min: 0.5, max: 60, step: 0.5 },
  lavenderCost: { value: 90, min: 0, max: 5000, step: 1 },
  lavenderLevel: { value: 3, min: 1, max: 40, step: 1 },
  sunflowerNectar: { value: 45, min: 1, max: 2000, step: 1 },
  sunflowerPollen: { value: 25, min: 0, max: 2000, step: 1 },
  sunflowerRecharge: { value: 9, min: 0.5, max: 60, step: 0.5 },
  sunflowerCost: { value: 250, min: 0, max: 5000, step: 1 },
  sunflowerLevel: { value: 5, min: 1, max: 40, step: 1 },
  zinniaNectar: { value: 55, min: 1, max: 2000, step: 1 },
  zinniaPollen: { value: 40, min: 0, max: 2000, step: 1 },
  zinniaRecharge: { value: 7, min: 0.5, max: 60, step: 0.5 },
  zinniaCost: { value: 700, min: 0, max: 5000, step: 1 },
  zinniaLevel: { value: 7, min: 1, max: 40, step: 1 },
  poppyNectar: { value: 75, min: 1, max: 2000, step: 1 },
  poppyPollen: { value: 45, min: 0, max: 2000, step: 1 },
  poppyRecharge: { value: 8, min: 0.5, max: 60, step: 0.5 },
  poppyCost: { value: 1500, min: 0, max: 6000, step: 1 },
  poppyLevel: { value: 9, min: 1, max: 40, step: 1 },
  cosmosNectar: { value: 70, min: 1, max: 2000, step: 1 },   // pollen-heavy, quick refill
  cosmosPollen: { value: 85, min: 0, max: 2000, step: 1 },
  cosmosRecharge: { value: 6, min: 0.5, max: 60, step: 0.5 },
  cosmosCost: { value: 3000, min: 0, max: 12000, step: 1 },
  cosmosLevel: { value: 11, min: 1, max: 40, step: 1 },
  marigoldNectar: { value: 155, min: 1, max: 2000, step: 1 },   // 19.4 nectar/s: above the Tulipa (17.5, which costs less) and below the Rosa (21.1); was 140, identical to the Tulipa
  marigoldPollen: { value: 70, min: 0, max: 2000, step: 1 },
  marigoldRecharge: { value: 8, min: 0.5, max: 60, step: 0.5 },
  marigoldCost: { value: 6000, min: 0, max: 24000, step: 1 },
  marigoldLevel: { value: 13, min: 1, max: 40, step: 1 },
  roseNectar: { value: 190, min: 1, max: 2000, step: 1 },
  rosePollen: { value: 90, min: 0, max: 2000, step: 1 },
  roseRecharge: { value: 9, min: 0.5, max: 60, step: 0.5 },
  roseCost: { value: 10000, min: 0, max: 40000, step: 1 },
  roseLevel: { value: 15, min: 1, max: 40, step: 1 },
  dahliaNectar: { value: 200, min: 1, max: 2000, step: 1 },  // as much pollen as nectar
  dahliaPollen: { value: 200, min: 0, max: 2000, step: 1 },
  dahliaRecharge: { value: 8, min: 0.5, max: 60, step: 0.5 },
  dahliaCost: { value: 16000, min: 0, max: 64000, step: 1 },
  dahliaLevel: { value: 17, min: 1, max: 40, step: 1 },
  hibiscusNectar: { value: 330, min: 1, max: 2000, step: 1 },  // the best garden flower
  hibiscusPollen: { value: 140, min: 0, max: 2000, step: 1 },
  hibiscusRecharge: { value: 10, min: 0.5, max: 60, step: 0.5 },
  hibiscusCost: { value: 25000, min: 0, max: 100000, step: 1 },
  hibiscusLevel: { value: 19, min: 1, max: 40, step: 1 },
  // Flowers found in the Research Lab (Level 1: the research is their only gate)
  chamomileNectar: { value: 18, min: 1, max: 2000, step: 1 },   // small white daisies: lots of pollen, quick refill
  chamomilePollen: { value: 45, min: 0, max: 2000, step: 1 },
  chamomileRecharge: { value: 4, min: 0.5, max: 60, step: 0.5 },
  chamomileCost: { value: 400, min: 0, max: 5000, step: 1 },
  chamomileLevel: { value: 1, min: 1, max: 40, step: 1 },
  tulipNectar: { value: 140, min: 1, max: 2000, step: 1 },   // lots of nectar
  tulipPollen: { value: 70, min: 0, max: 2000, step: 1 },
  tulipRecharge: { value: 8, min: 0.5, max: 60, step: 0.5 },
  tulipCost: { value: 4000, min: 0, max: 16000, step: 1 },
  tulipLevel: { value: 1, min: 1, max: 40, step: 1 },
  cloverNectar: { value: 80, min: 1, max: 2000, step: 1 },   // pollen above all
  cloverPollen: { value: 240, min: 0, max: 2000, step: 1 },
  cloverRecharge: { value: 5, min: 0.5, max: 60, step: 0.5 },
  cloverCost: { value: 8000, min: 0, max: 32000, step: 1 },
  cloverLevel: { value: 1, min: 1, max: 40, step: 1 },
  lilyNectar: { value: 380, min: 1, max: 2000, step: 1 },
  lilyPollen: { value: 200, min: 0, max: 2000, step: 1 },
  lilyRecharge: { value: 9, min: 0.5, max: 60, step: 0.5 },
  lilyCost: { value: 30000, min: 0, max: 120000, step: 1 },
  lilyLevel: { value: 1, min: 1, max: 40, step: 1 },
  foxgloveNectar: { value: 650, min: 1, max: 2000, step: 1 },  // nectar above all
  foxglovePollen: { value: 160, min: 0, max: 2000, step: 1 },
  foxgloveRecharge: { value: 10, min: 0.5, max: 60, step: 0.5 },
  foxgloveCost: { value: 300000, min: 0, max: 2000000, step: 1000 },
  foxgloveLevel: { value: 1, min: 1, max: 40, step: 1 },
  orchidNectar: { value: 1000, min: 1, max: 2000, step: 1 },  // the rare one: the richest flower
  orchidPollen: { value: 450, min: 0, max: 2000, step: 1 },
  orchidRecharge: { value: 10, min: 0.5, max: 60, step: 0.5 },
  orchidCost: { value: 1000000, min: 0, max: 10000000, step: 1000 },
  orchidLevel: { value: 1, min: 1, max: 40, step: 1 },
  // Legendary flowers: bought once with Selos in the Loja de Selos (theirs for good), then planted with honey
  lotusNectar: { value: 1800, min: 1, max: 6000, step: 1 },     // Lótus Dourada: the most nectar of all
  lotusPollen: { value: 600, min: 0, max: 6000, step: 1 },
  lotusRecharge: { value: 10, min: 0.5, max: 60, step: 0.5 },
  lotusCost: { value: 3000000, min: 0, max: 30000000, step: 1000 },
  lotusLevel: { value: 1, min: 1, max: 40, step: 1 },
  lotusSeals: { value: 150, min: 1, max: 5000, step: 1 },        // Selos to unlock it for good
  crystalNectar: { value: 600, min: 1, max: 6000, step: 1 },    // Rosa-de-Cristal: refills very fast
  crystalPollen: { value: 400, min: 0, max: 6000, step: 1 },
  crystalRecharge: { value: 3, min: 0.5, max: 60, step: 0.5 },
  crystalCost: { value: 3000000, min: 0, max: 30000000, step: 1000 },
  crystalLevel: { value: 1, min: 1, max: 40, step: 1 },
  crystalSeals: { value: 300, min: 1, max: 5000, step: 1 },
  moonNectar: { value: 1200, min: 1, max: 6000, step: 1 },      // Flor-da-Lua: yields moonNight times more at night
  moonPollen: { value: 500, min: 0, max: 6000, step: 1 },
  moonRecharge: { value: 10, min: 0.5, max: 60, step: 0.5 },
  moonCost: { value: 3000000, min: 0, max: 30000000, step: 1000 },
  moonLevel: { value: 1, min: 1, max: 40, step: 1 },
  moonSeals: { value: 600, min: 1, max: 5000, step: 1 },
  moonNight: { value: 2, min: 1, max: 5, step: 0.1 },            // its yield multiplier by night (device clock)
  moonFrom: { value: 18, min: 0, max: 23, step: 1 },             // night starts at this hour...
  moonTo: { value: 6, min: 0, max: 23, step: 1 },                // ...and ends at this one
  royalNectar: { value: 900, min: 1, max: 6000, step: 1 },      // Orquídea-Real: the other flowers of its plot yield more
  royalPollen: { value: 500, min: 0, max: 6000, step: 1 },
  royalRecharge: { value: 10, min: 0.5, max: 60, step: 0.5 },
  royalCost: { value: 5000000, min: 0, max: 50000000, step: 1000 },
  royalLevel: { value: 1, min: 1, max: 40, step: 1 },
  royalSeals: { value: 900, min: 1, max: 10000, step: 1 },
  royalBoost: { value: 0.15, min: 0, max: 1, step: 0.01 },       // ...+this share of nectar for every other flower on the same plot (at its last stage)
  irisNectar: { value: 1000, min: 1, max: 6000, step: 1 },      // Íris-do-Orvalho: the bee that visits it flies faster for a while
  irisPollen: { value: 450, min: 0, max: 6000, step: 1 },
  irisRecharge: { value: 8, min: 0.5, max: 60, step: 0.5 },
  irisCost: { value: 8000000, min: 0, max: 80000000, step: 1000 },
  irisLevel: { value: 1, min: 1, max: 40, step: 1 },
  irisSeals: { value: 1200, min: 1, max: 10000, step: 1 },
  irisSpeed: { value: 0.5, min: 0, max: 3, step: 0.05 },         // ...+this share of flying speed (at its last stage)
  irisSeconds: { value: 20, min: 1, max: 120, step: 1 },         // ...for this many seconds after the visit
  amberNectar: { value: 1500, min: 1, max: 6000, step: 1 },     // Flor-de-Âmbar: a visit sometimes brings back a Royal Jelly
  amberPollen: { value: 700, min: 0, max: 6000, step: 1 },
  amberRecharge: { value: 12, min: 0.5, max: 60, step: 0.5 },
  amberCost: { value: 12000000, min: 0, max: 120000000, step: 1000 },
  amberLevel: { value: 1, min: 1, max: 40, step: 1 },
  amberSeals: { value: 1500, min: 1, max: 10000, step: 1 },
  amberJelly: { value: 0.02, min: 0, max: 0.5, step: 0.005 },    // ...chance of 1 Royal Jelly per visit (at its last stage)
  // Stages: a legendary flower is bought as a sprout (stage 1) and grows to stage 5, its full yield, with pollen and
  // time (real time, also while away). The stage is the kind's: every bed of it grows together. Legendaries from a save
  // made before stages come at stage 5. Stage n's yield is legendYield<n> of the full one; its special grows with it.
  legendYield1: { value: 0.2, min: 0.05, max: 1, step: 0.05 },
  legendYield2: { value: 0.35, min: 0.05, max: 1, step: 0.05 },
  legendYield3: { value: 0.55, min: 0.05, max: 1, step: 0.05 },
  legendYield4: { value: 0.75, min: 0.05, max: 1, step: 0.05 },
  legendGrowPollen2: { value: 20000000, min: 0, max: 1e11, step: 1000 },  // pollen to grow into stage 2, times the flower's <id>Grow (x10 the first draft: by the first legendary, day 3 or so, ~4 billion pollen sits idle)
  legendGrowPollen3: { value: 100000000, min: 0, max: 1e11, step: 1000 },
  legendGrowPollen4: { value: 500000000, min: 0, max: 1e11, step: 1000 },
  legendGrowPollen5: { value: 2500000000, min: 0, max: 1e12, step: 1000 },
  legendGrowTime2: { value: 1800, min: 0, max: 172800, step: 60 },        // seconds it takes to grow into stage 2
  legendGrowTime3: { value: 7200, min: 0, max: 172800, step: 60 },
  legendGrowTime4: { value: 21600, min: 0, max: 172800, step: 60 },
  legendGrowTime5: { value: 43200, min: 0, max: 172800, step: 60 },
  lotusGrow: { value: 1, min: 0.1, max: 20, step: 0.1 },        // each legendary's share of the pollen above
  crystalGrow: { value: 1.5, min: 0.1, max: 20, step: 0.1 },
  moonGrow: { value: 2, min: 0.1, max: 20, step: 0.1 },
  royalGrow: { value: 3, min: 0.1, max: 20, step: 0.1 },
  irisGrow: { value: 4, min: 0.1, max: 20, step: 0.1 },
  amberGrow: { value: 5, min: 0.1, max: 20, step: 0.1 },
  legendSprout: { value: 0.6, min: 0.2, max: 1, step: 0.05 },    // drawn size at stage 1 (stage 5 is full size, the ones between in step)
  legendGlow: { value: 0.75, min: 0, max: 1, step: 0.05 },       // the golden halo behind a legendary flower (0: none)
  lotusSparks: { value: 9, min: 0, max: 30, step: 1 },           // golden sparks rising from a Lótus Dourada (0: none)
  lotusSparkSeconds: { value: 2.6, min: 0.8, max: 6, step: 0.1 }, // how long one spark lives, rising and fading
  lotusSparkSize: { value: 1, min: 0.4, max: 2.5, step: 0.1 },    // how big the sparks are
  crystalShards: { value: 8, min: 0, max: 30, step: 1 },         // ice-blue crystal shards floating up from a Rosa-de-Cristal (0: none)
  crystalShardSeconds: { value: 3.4, min: 0.8, max: 8, step: 0.1 }, // how long one shard lives, rising and fading
  crystalShardSize: { value: 1, min: 0.4, max: 2.5, step: 0.1 },  // how big the shards are
  moonBits: { value: 6, min: 0, max: 30, step: 1 },              // little crescent moons floating up from a Flor-da-Lua, golden at night (0: none)
  moonBitSeconds: { value: 4, min: 0.8, max: 8, step: 0.1 },      // how long one moon lives, rising and fading
  moonBitSize: { value: 1.3, min: 0.4, max: 2.5, step: 0.1 },       // how big the moons are
  irisDew: { value: 7, min: 0, max: 10, step: 1 },                // dewdrops forming, sliding and dripping on an Íris-do-Orvalho (0: none)
  irisDewSeconds: { value: 4.5, min: 1, max: 12, step: 0.1 },     // how long one drop lives, from forming to dripping
  irisDewSize: { value: 0.8, min: 0.4, max: 2.5, step: 0.1 },        // how big the drops are

  // ---- Flower upgrades (per flower kind, for every bed of that kind) ----
  flowerPlantGrowth: { value: 1.15, min: 1, max: 1.5, step: 0.01 }, // planting a bed costs this many times more for every level the flower kind has (stays under flowerUpGrowth, so upgrade-then-remove never pays)
  flowerUpCostMult: { value: 3, min: 0.5, max: 20, step: 0.5 },     // first upgrade costs this many times the plant cost
  flowerUpGrowth: { value: 1.5, min: 1.05, max: 3, step: 0.05 },    // each level costs this many times the last
  flowerYieldPerLevel: { value: 0.25, min: 0.05, max: 2, step: 0.05 }, // share of base nectar and pollen added per level
  flowerMaxLevel: { value: 100, min: 5, max: 500, step: 1 },

  // ---- Research Lab: one research at a time, paid in honey + pollen, takes real time ----
  // Research is kept through a swarm. Each track: first price (honey, pollen), first time (s),
  // then price and time grow per level; flower research has one level.
  labLevel: { value: 4, min: 1, max: 30, step: 1 },              // player level from which the greenhouse can be bought (labCostHoney)
  nestLevel: { value: 5, min: 1, max: 30, step: 1 },             // player level that opens the Ninho de Operárias, where the bee research is
  labTapSeconds: { value: 1, min: 0, max: 30, step: 0.5 },        // tapping the lab takes this off the running research
  labMaxLevel: { value: 10, min: 1, max: 50, step: 1 },           // levels in each fertilizer and bee track
  labCostGrowth: { value: 1.8, min: 1.05, max: 4, step: 0.05 },   // each level's price is this many times the last
  labTimeGrowth: { value: 1.5, min: 1, max: 4, step: 0.05 },      // each level's time is this many times the last
  resChamomileHoney: { value: 60, min: 0, max: 100000, step: 10 },
  resChamomilePollen: { value: 40, min: 0, max: 100000, step: 10 },
  resChamomileTime: { value: 240, min: 1, max: 86400, step: 5 },
  resTulipHoney: { value: 800, min: 0, max: 100000, step: 10 },
  resTulipPollen: { value: 200, min: 0, max: 100000, step: 10 },
  resTulipTime: { value: 960, min: 1, max: 86400, step: 5 },
  resCloverHoney: { value: 1500, min: 0, max: 1000000, step: 10 },
  resCloverPollen: { value: 400, min: 0, max: 1000000, step: 10 },
  resCloverTime: { value: 1200, min: 1, max: 86400, step: 5 },
  resLilyHoney: { value: 5000, min: 0, max: 1000000, step: 10 },
  resLilyPollen: { value: 1200, min: 0, max: 1000000, step: 10 },
  resLilyTime: { value: 2400, min: 1, max: 86400, step: 5 },
  resFoxgloveHoney: { value: 15000, min: 0, max: 1000000, step: 10 },
  resFoxglovePollen: { value: 3000, min: 0, max: 1000000, step: 10 },
  resFoxgloveTime: { value: 3600, min: 1, max: 86400, step: 5 },
  resOrchidHoney: { value: 30000, min: 0, max: 1000000, step: 10 },
  resOrchidPollen: { value: 5000, min: 0, max: 1000000, step: 10 },
  resOrchidTime: { value: 4800, min: 1, max: 86400, step: 5 },
  // Fertilizers
  resNectarHoney: { value: 150, min: 0, max: 100000, step: 10 },
  resNectarPollen: { value: 60, min: 0, max: 100000, step: 10 },
  resNectarTime: { value: 180, min: 1, max: 86400, step: 5 },
  fertNectar: { value: 0.10, min: 0, max: 1, step: 0.01 },        // +nectar per visit, every flower, per level
  resRechargeHoney: { value: 200, min: 0, max: 100000, step: 10 },
  resRechargePollen: { value: 80, min: 0, max: 100000, step: 10 },
  resRechargeTime: { value: 240, min: 1, max: 86400, step: 5 },
  fertRecharge: { value: 0.06, min: 0, max: 0.2, step: 0.01 },    // recharge time multiplier is (1 - this) per level
  resPollenHoney: { value: 120, min: 0, max: 100000, step: 10 },
  resPollenPollen: { value: 40, min: 0, max: 100000, step: 10 },
  resPollenTime: { value: 180, min: 1, max: 86400, step: 5 },
  fertPollen: { value: 0.12, min: 0, max: 1, step: 0.01 },        // +pollen per visit, every flower, per level
  // Bee techniques
  resWingsHoney: { value: 180, min: 0, max: 100000, step: 10 },
  resWingsPollen: { value: 70, min: 0, max: 100000, step: 10 },
  resWingsTime: { value: 200, min: 1, max: 86400, step: 5 },
  techWings: { value: 0.08, min: 0, max: 1, step: 0.01 },         // +flight speed per level
  resBasketHoney: { value: 250, min: 0, max: 100000, step: 10 },
  resBasketPollen: { value: 100, min: 0, max: 100000, step: 10 },
  resBasketTime: { value: 280, min: 1, max: 86400, step: 5 },
  techBasket: { value: 0.10, min: 0, max: 1, step: 0.01 },        // +cargo (nectar and pollen) per level
  resGatherHoney: { value: 160, min: 0, max: 100000, step: 10 },
  resGatherPollen: { value: 60, min: 0, max: 100000, step: 10 },
  resGatherTime: { value: 200, min: 1, max: 86400, step: 5 },
  techGather: { value: 0.07, min: 0, max: 0.2, step: 0.01 },      // time on a flower multiplier is (1 - this) per level

  // ---- Missions: ten per chapter; closing a chapter needs them all claimed and resets nothing ----
  // k = chapters already closed. "add" goals: Goal + add x k (index.html); the others: Goal x growth^k.
  // Deliveries take the resource away, a little at a time. Rewards (honey or pollen) grow by missionGrowth^k.
  mission1Goal: { value: 5000, min: 1, max: 1e7, step: 100 },     // deliver honey (x missionHoneyGrowth^k)
  mission1Reward: { value: 150, min: 0, max: 100000, step: 10 },  // pollen
  mission2Goal: { value: 500, min: 1, max: 1e7, step: 10 },       // deliver pollen (x missionHoneyGrowth^k)
  mission2Reward: { value: 1000, min: 0, max: 100000, step: 10 }, // honey
  mission3Goal: { value: 10000, min: 1, max: 1e8, step: 100 },   // nectar the bees bring in this chapter (x missionNectarGrowth^k); 2 nectar make 1 honey at Eficiência 1
  mission3Reward: { value: 600, min: 0, max: 100000, step: 10 },  // honey
  mission4Goal: { value: 5, min: 1, max: 100, step: 1 },          // hive Speed level (+5 a chapter)
  mission4Reward: { value: 150, min: 0, max: 100000, step: 10 },  // pollen
  mission5Goal: { value: 4, min: 1, max: 100, step: 1 },          // hive Armazém level (+4 a chapter)
  mission5Reward: { value: 500, min: 0, max: 100000, step: 10 },  // honey
  mission6Goal: { value: 5, min: 1, max: 100, step: 1 },          // level of the best flower (+4 a chapter)
  mission6Reward: { value: 3000, min: 0, max: 100000, step: 10 }, // honey
  mission7Goal: { value: 5, min: 1, max: 100, step: 1 },          // bees (+5 a chapter), never past today's bee cap
  mission7Reward: { value: 300, min: 0, max: 100000, step: 10 },  // pollen
  mission8Goal: { value: 5, min: 1, max: 100, step: 1 },          // beds open (+4 a chapter), never past the beds your level can have
  mission8Reward: { value: 1500, min: 0, max: 100000, step: 10 }, // honey
  mission9Goal: { value: 20000, min: 1, max: 1e8, step: 100 },    // honey made in this chapter (x missionHoneyGrowth^k)
  mission9Reward: { value: 1000, min: 0, max: 100000, step: 10 }, // pollen
  mission10Goal: { value: 3, min: 1, max: 30, step: 1 },          // kinds of flower planted at once (+1 a chapter), never past the kinds you have
  mission10Reward: { value: 500, min: 0, max: 100000, step: 10 }, // pollen
  mission11Goal: { value: 3, min: 1, max: 30, step: 1 },          // decorations placed in this chapter (+1 a chapter); only in some chapters
  mission11Max: { value: 8, min: 1, max: 30, step: 1 },           // ...never asks for more than this many
  mission11Reward: { value: 400, min: 0, max: 100000, step: 10 }, // pollen
  decoMissionChance: { value: 0.5, min: 0, max: 1, step: 0.05 },  // chance a chapter has the decoration mission, in place of a base mission (it keeps ten)
  decoMissionFrom: { value: 2, min: 1, max: 20, step: 1 },        // the first chapter that can have it
  missionGrowth: { value: 2.5, min: 1, max: 10, step: 0.1 },       // rewards grow this much with every chapter
  missionHoneyGrowth: { value: 3, min: 1, max: 10, step: 0.1 },    // honey and pollen goals grow this much with every chapter
  missionNectarGrowth: { value: 3, min: 1, max: 10, step: 0.1 },  // the nectar to collect grows this much with every chapter (as honey made does)
  // ---- Build missions (iteration 132): each chapter also asks for the next buildings, in order (BUILD_PLAN in the game) ----
  buildMissionsMax: { value: 3, min: 0, max: 4, step: 1 },        // at most this many build missions in a chapter, each in place of a base mission
  buildMissionReward: { value: 400, min: 0, max: 100000, step: 10 }, // honey for a build mission (x missionGrowth^k)
  labCostHoney: { value: 150, min: 0, max: 1e6, step: 10 },        // honey to buy the Estufa (from labLevel; its mission is in the 1st chapter)
  labCostPollen: { value: 40, min: 0, max: 1e6, step: 5 },         // pollen to buy the Estufa
  nestCostHoney: { value: 1500, min: 0, max: 1e6, step: 10 },      // honey to buy the Ninho de Operárias (from nestLevel; its mission is in the 2nd chapter)
  nestCostPollen: { value: 300, min: 0, max: 1e6, step: 5 },       // pollen to buy the Ninho

  // ---- Chapters: closing one gives Royal Jelly and ten new missions; nothing is lost ----
  chapterJelly: { value: 6, min: 1, max: 100, step: 1 },          // royal jelly for closing the first chapter
  chapterJellyAdd: { value: 2, min: 0, max: 50, step: 1 },        // ...and this much more for every chapter after
  // ---- Structures: built and levelled with Royal Jelly in the Jardim tab, kept after swarming ----
  // Each burns pollen from its tank while on; empty, its passive is off. The effect at a level is
  // level x <id>Eff at Alta (a share of it at Baixa and Média); the burn is <id>Burn pollen/s at level 1 Baixa,
  // x structBurnGrowth each level, x structMidCost at Média and x structHighCost at Alta.
  structMaxLevel: { value: 10, min: 1, max: 30, step: 1 },
  structLowShare: { value: 0.34, min: 0.05, max: 1, step: 0.01 },  // share of the effect at Baixa
  structMidShare: { value: 0.67, min: 0.05, max: 1, step: 0.01 },  // share of the effect at Média (Alta is all of it)
  structMidCost: { value: 3, min: 1, max: 20, step: 0.5 },          // pollen burnt at Média, times Baixa's
  structHighCost: { value: 9, min: 1, max: 100, step: 0.5 },        // pollen burnt at Alta, times Baixa's
  structBurnGrowth: { value: 2.5, min: 1, max: 10, step: 0.1 },     // each level burns this many times the last
  structTankMinutes: { value: 10, min: 1, max: 240, step: 1 },      // the tank holds this many minutes of burning at Alta
  throneJelly: { value: 1, min: 1, max: 100, step: 1 },     // Trono da Rainha: jelly to build; level n to n+1 costs this x (n+1)
  throneEff: { value: 0.25, min: 0.01, max: 2, step: 0.01 },  // +production of everything per level
  throneBurn: { value: 0.5, min: 0.1, max: 1e6, step: 0.1 },
  fountainJelly: { value: 2, min: 1, max: 100, step: 1 },   // Fonte
  fountainEff: { value: 0.06, min: 0.01, max: 0.09, step: 0.005 }, // -flower refill time per level
  fountainBurn: { value: 0.5, min: 0.1, max: 1e6, step: 0.1 },
  // <id>Tilt: turns a structure's art about its ground point, in degrees (+ clockwise), to stand it up straight
  throneTilt: { value: 0, min: -15, max: 15, step: 0.5 },
  fountainTilt: { value: 0, min: -15, max: 15, step: 0.5 },
  apiaryTilt: { value: 0, min: -15, max: 15, step: 0.5 },
  nestTilt: { value: 0, min: -15, max: 15, step: 0.5 },
  fountainWidth: { value: 188, min: 60, max: 400, step: 1 },     // the fountain's art: drawn width
  fountainCells: { value: 2, min: 1, max: 3, step: 1 },        // ...the square of cells it takes on the ground (2: 2x2), so nothing is placed under it
  fountainGround: { value: 0.77, min: 0.5, max: 1, step: 0.01 },  // ...the height in its frame where it touches the ground (0 top, 1 bottom)
  fountainFill: { value: 1.2, min: 0.1, max: 6, step: 0.1 },      // ...seconds its water takes to rise when it turns on, and to drain when its tank runs dry
  fountainFlow: { value: 1, min: 0.2, max: 3, step: 0.05 },        // ...how fast its water moves (waves, falls, jet)
  fountainWaterAlpha: { value: 0.8, min: 0.2, max: 1, step: 0.05 }, // ...how much the pools hide the stones under them
  apiaryWidth: { value: 100, min: 50, max: 200, step: 1 },         // the apiary's art: drawn width
  apiaryGround: { value: 0.9, min: 0.5, max: 1, step: 0.01 },      // ...the height in its frame where it touches the ground (0 top, 1 bottom)
  apiaryJelly: { value: 2, min: 1, max: 100, step: 1 },     // Apiário: jelly for the first; each next one costs this much more
  apiaryBees: { value: 5, min: 1, max: 50, step: 1 },       // ...more bees the hive can have, for each one built (it burns no pollen)
  apiaryMax: { value: 9, min: 1, max: 30, step: 1 },        // ...the most that can be built
  beeBaseCap: { value: 5, min: 1, max: 100, step: 1 },      // the most bees with no Apiário
  sundialJelly: { value: 2, min: 1, max: 100, step: 1 },     // Relógio de Sol: jelly to build; level n to n+1 costs this x (n+1); burns no pollen
  sundialRate: { value: 0.04, min: 0, max: 0.2, step: 0.005 },  // ...+share of the rate earned while away, per level (offlineRate + this x level, at most 1)
  sundialHours: { value: 1, min: 0, max: 6, step: 0.5 },        // ...+hours that pay while away, per level
  sundialWidth: { value: 45, min: 40, max: 200, step: 1 },        // ...its art's drawn width
  sundialGround: { value: 0.92, min: 0.5, max: 1, step: 0.01 },   // ...the height in its frame where it touches the ground (0 top, 1 bottom)
  sundialShadowAlpha: { value: 0.55, min: 0, max: 1, step: 0.05 }, // ...how dark the gnomon's shadow on the dial is (it turns with the real hour)
  // ---- Casa do Favo: honey and bees, given time, make honeycombs (Favos) for the daily Encomendas ----
  // Its bees leave the flowers while they work. One built; levels with Royal Jelly (combJelly x (n+1)).
  combLevel: { value: 12, min: 1, max: 60, step: 1 },          // player level that lets you build it
  combJelly: { value: 8, min: 1, max: 100, step: 1 },          // Royal Jelly to build; level n to n+1 costs this x (n+1)
  combMaxLevel: { value: 5, min: 1, max: 10, step: 1 },        // its highest level
  combSlotsEvery: { value: 2, min: 1, max: 5, step: 1 },       // one more working slot every this many levels (Nv 1: 1, Nv 3: 2, Nv 5: 3)
  combMaxSlots: { value: 3, min: 1, max: 6, step: 1 },         // ...and never more than this
  combHoney: { value: 5000, min: 10, max: 1e7, step: 10 },     // honey for one Favo in chapter 1
  combHoneyGrowth: { value: 3, min: 1, max: 10, step: 0.1 },   // ...x this for every chapter closed (as the mission goals grow)
  combBees: { value: 2, min: 1, max: 20, step: 1 },            // bees that leave the flowers to make one Favo
  combTime: { value: 600, min: 5, max: 86400, step: 5 },       // seconds one Favo takes at Nv 1 (also while away)
  combTimeLevel: { value: 0.88, min: 0.3, max: 1, step: 0.01 }, // ...x this for every level past 1
  combWidth: { value: 210, min: 40, max: 400, step: 1 },        // its art's drawn width (assets/struct-comb.png)
  combCells: { value: 2, min: 1, max: 3, step: 1 },            // ...the square of cells it takes on the ground (2: 2x2), so nothing is placed under it
  combGround: { value: 0.88, min: 0.5, max: 1, step: 0.01 },      // ...the height in its frame where it touches the ground (0 top, 1 bottom)
  combAx: { value: 0.45, min: 0.2, max: 0.8, step: 0.01 },       // ...the point across its frame that stands on the cell's middle (the frame rack sticks out right)
  combTilt: { value: 0, min: -15, max: 15, step: 0.5 },
  // ---- Encomendas: orders that ask for Favos; a new set every orderHours, kept until delivered ----
  ordersPerDay: { value: 3, min: 1, max: 6, step: 1 },          // the board fills up to this many each period; unfinished ones stay (never more than this)
  orderHours: { value: 24, min: 0.05, max: 48, step: 0.05 },    // the period, in real hours (24: every local midnight)
  orderMaxItems: { value: 3, min: 1, max: 10, step: 1 },        // an order asks for 1 to this many Favos
  orderJellyPer: { value: 1, min: 0, max: 20, step: 1 },        // Royal Jelly paid for each Favo delivered
  orderSealsPer: { value: 10, min: 0, max: 100, step: 1 },      // Selos paid for each Favo delivered (was 5: ~50 Selos a day at best, months for the legendaries)
  sealBeeCost: { value: 20, min: 1, max: 1000, step: 1 },       // Loja de Selos: +1 bee slot, the first one
  sealBeeGrowth: { value: 1.5, min: 1, max: 5, step: 0.1 },     // ...each next one costs this many times the last
  sealBeeMax: { value: 10, min: 0, max: 50, step: 1 },          // ...the most that can be bought
  sealJellyCost: { value: 15, min: 1, max: 1000, step: 1 },     // ...1 Royal Jelly
  // ---- Adega: Favos and honey, given time, ferment into Hidromel. No bees: the barrels work alone ----
  // One built; levels with Royal Jelly (cellarJelly x (n+1)). Hidromel goes to the Encomendas or to a Brinde (a Festa).
  cellarLevel: { value: 16, min: 1, max: 60, step: 1 },        // player level that lets you build it
  cellarJelly: { value: 12, min: 1, max: 100, step: 1 },       // Royal Jelly to build; level n to n+1 costs this x (n+1)
  cellarMaxLevel: { value: 5, min: 1, max: 10, step: 1 },      // its highest level
  cellarSlotsEvery: { value: 2, min: 1, max: 5, step: 1 },     // one more barrel every this many levels (Nv 1: 1, Nv 3: 2, Nv 5: 3)
  cellarMaxSlots: { value: 3, min: 1, max: 6, step: 1 },       // ...and never more than this
  cellarCombs: { value: 2, min: 1, max: 20, step: 1 },         // Favos one Hidromel takes
  cellarHoney: { value: 10000, min: 10, max: 1e8, step: 10 },  // honey one Hidromel takes in chapter 1
  cellarHoneyGrowth: { value: 3, min: 1, max: 10, step: 0.1 }, // ...x this for every chapter closed (as the Favo's price grows)
  cellarTime: { value: 7200, min: 5, max: 86400, step: 5 },    // seconds one Hidromel ferments at Nv 1 (also while away)
  cellarTimeLevel: { value: 0.88, min: 0.3, max: 1, step: 0.01 }, // ...x this for every level past 1
  cellarWidth: { value: 200, min: 40, max: 400, step: 1 },     // its art's drawn width (assets/struct-cellar.png)
  cellarCells: { value: 2, min: 1, max: 3, step: 1 },          // ...the square of cells it takes on the ground (2: 2x2)
  cellarGround: { value: 0.89, min: 0.5, max: 1, step: 0.01 }, // ...the height in its frame where it touches the ground (0 top, 1 bottom)
  cellarAx: { value: 0.47, min: 0.2, max: 0.8, step: 0.01 },    // ...the point across its frame that stands on the cell's middle
  cellarTilt: { value: 0, min: -15, max: 15, step: 0.5 },
  cellarLanternX: { value: 0.033, min: 0, max: 1, step: 0.01 },  // ...the lantern's flame, as shares of the art's width and height (its glow flickers)
  cellarLanternY: { value: 0.6, min: 0, max: 1, step: 0.01 },
  cellarDoorX: { value: 0.18, min: 0, max: 1, step: 0.01 },    // ...the open door, where the light pulses during a Festa
  cellarDoorY: { value: 0.7, min: 0, max: 1, step: 0.01 },
  cellarBubbleX: { value: 0.644, min: 0, max: 1, step: 0.01 },  // ...where fermenting bubbles leave the barrel (the brick chimney on the roof)
  cellarBubbleY: { value: 0.024, min: 0, max: 1, step: 0.01 },
  cellarTapX: { value: 0.794, min: 0, max: 1, step: 0.001 },   // ...the brass tap's mouth: a stream of mead runs from it into the bucket
  cellarTapY: { value: 0.833, min: 0, max: 1, step: 0.001 },
  cellarBucketX: { value: 0.803, min: 0, max: 1, step: 0.001 }, // ...the middle of the mead in the bucket, where ripples open
  cellarBucketY: { value: 0.912, min: 0, max: 1, step: 0.001 },
  cellarBucketW: { value: 0.045, min: 0.01, max: 0.2, step: 0.005 }, // ...half the width of that surface, as a share of the art's width
  cellarPour: { value: 1.6, min: 0.2, max: 5, step: 0.1 },      // how fast the bright bits slide down the stream (runs per second)
  // Encomendas de Hidromel: once the Adega stands, some orders ask for Hidromel instead of Favos, and pay more
  orderMeadChance: { value: 0.35, min: 0, max: 1, step: 0.05 }, // share of new orders that ask for Hidromel
  orderMeadMax: { value: 2, min: 1, max: 10, step: 1 },         // ...1 to this many bottles
  orderMeadJellyPer: { value: 4, min: 0, max: 50, step: 1 },    // Royal Jelly paid for each Hidromel (a Favo pays orderJellyPer)
  orderMeadSealsPer: { value: 40, min: 0, max: 500, step: 1 },  // Selos paid for each Hidromel (a Favo pays orderSealsPer); was 20
  // Brinde: 1 Hidromel throws a Festa in the hive, more of everything for a while
  partyBoost: { value: 0.5, min: 0, max: 5, step: 0.05 },       // +this share of all production during the Festa (0.5: +50%)
  partySeconds: { value: 900, min: 10, max: 14400, step: 10 },  // seconds one Brinde adds to the Festa (also while away)
  partyMaxSeconds: { value: 3600, min: 10, max: 86400, step: 10 }, // ...the Festa never stacks past this

  // ---- Away earnings ----
  offlineRate: { value: 0.5, min: 0, max: 1, step: 0.05 },       // share of the recent rate earned while away
  offlineMaxHours: { value: 8, min: 0.5, max: 48, step: 0.5 },   // the most time that pays
  offlineMinSeconds: { value: 60, min: 0, max: 3600, step: 10 }, // shorter absences show nothing
  adAwayMult: { value: 2, min: 1, max: 5, step: 0.25 },          // watching an ad on the return screen multiplies that return's honey and pollen
  adAwayMinMinutes: { value: 10, min: 0, max: 240, step: 1 },    // ...the button shows only after an absence this long
  adFakeSeconds: { value: 3, min: 0.5, max: 30, step: 0.5 },     // ...the stand-in ad (localhost, ?ads=fake) lasts this long; real ads only play in the Android app
  // An ad speeds up a running research of the Estufa or the Ninho: it takes off adResearchMinutes, or adResearchShare
  // of the time left if that is more; then that house waits adResearchWaitSeconds (real time) before the next ad.
  adResearchMinutes: { value: 30, min: 1, max: 240, step: 1 },
  adResearchShare: { value: 0.5, min: 0, max: 1, step: 0.05 },
  adResearchWaitSeconds: { value: 300, min: 0, max: 3600, step: 30 },
  // The same for one barrel of Hidromel in the Adega (one barrel per ad; then the Adega waits adMeadWaitSeconds)
  adMeadMinutes: { value: 30, min: 1, max: 240, step: 1 },
  adMeadShare: { value: 0.5, min: 0, max: 1, step: 0.05 },
  adMeadWaitSeconds: { value: 300, min: 0, max: 3600, step: 30 },
  // The same for a legendary flower growing into its next stage (then that flower waits adGrowWaitSeconds)
  adGrowMinutes: { value: 30, min: 1, max: 240, step: 1 },
  adGrowShare: { value: 0.5, min: 0, max: 1, step: 0.05 },
  adGrowWaitSeconds: { value: 300, min: 0, max: 3600, step: 30 },
  adDailyMax: { value: 20, min: 1, max: 100, step: 1 },          // ads that pay a reward per day on one device (all places together), counted by the player's calendar day
  saveEvery: { value: 5, min: 1, max: 60, step: 1 },             // game seconds between autosaves
  cloudSyncSeconds: { value: 30, min: 5, max: 300, step: 5 },    // seconds between pushes of the save to the Google account (Firestore); also on closing

  // ---- Scenery layout: where each building and tree stands (tile i, tile j) and its drawn width
  // in px. Move them in the tweak panel (` key, or ?tune): "Mover objetos" drags them on the island.
  // hiveI/J and labI/J are where the hive and the greenhouse start: once the player moves one (Mover), the save keeps its place.
  hiveI: { value: 1.44, min: -1, max: 7, step: 0.01 },
  hiveJ: { value: 1.26, min: -1, max: 5.5, step: 0.01 },
  hiveWidth: { value: 230, min: 40, max: 400, step: 1 },
  hiveChimneyX: { value: 0.23, min: 0, max: 1, step: 0.005 },    // where the chimney's mouth is in the hive's sprite (share of its width, from the left)
  hiveChimneyY: { value: 0.07, min: 0, max: 1, step: 0.005 },    // ...and of its height, from the top
  smokePuffs: { value: 4, min: 0, max: 10, step: 1 },             // little clouds out of the chimney at once (0: none)
  smokeSeconds: { value: 3.2, min: 0.5, max: 10, step: 0.1 },     // how long one takes to rise and fade
  smokeRise: { value: 52, min: 0, max: 200, step: 1 },            // how high it rises, in px
  smokeDrift: { value: 18, min: -80, max: 80, step: 1 },          // how far the wind carries it to the right, in px
  smokeSize: { value: 11, min: 2, max: 30, step: 0.5 },            // its size, in px, when it leaves the chimney (it grows as it rises)
  smokeAlpha: { value: 0.8, min: 0, max: 1, step: 0.05 },
  labI: { value: 0.79, min: -1, max: 7, step: 0.01 },          // the Research Lab greenhouse
  labJ: { value: 4.31, min: -1, max: 7, step: 0.01 },
  labWidth: { value: 215, min: 40, max: 400, step: 1 },
  nestI: { value: 3.51, min: -1, max: 7, step: 0.01 },            // the Ninho de Operárias (bee research)
  nestJ: { value: 0.45, min: -1, max: 5.5, step: 0.01 },
  nestWidth: { value: 96, min: 40, max: 300, step: 1 },          // ...its art's drawn width
  nestGround: { value: 0.86, min: 0.5, max: 1, step: 0.01 },        // ...the height in its frame where it touches the ground (0 top, 1 bottom)
  hiveCells: { value: 2, min: 1, max: 4, step: 1 },              // the hive's square of whole cells on the grid, on a side
  labCells: { value: 2, min: 1, max: 4, step: 1 },               // ...the greenhouse's
  nestCells: { value: 1, min: 1, max: 4, step: 1 },              // ...the Ninho's
  // <k>ArtX/Y move a building's art on its cells without moving the cells (world points; + right, + down). Mover objetos: the arrows set them
  hiveArtX: { value: -5, min: -120, max: 120, step: 1 },
  hiveArtY: { value: 31, min: -120, max: 120, step: 1 },
  labArtX: { value: 0, min: -120, max: 120, step: 1 },
  labArtY: { value: -7, min: -120, max: 120, step: 1 },
  nestArtX: { value: 0, min: -120, max: 120, step: 1 },
  nestArtY: { value: 0, min: -120, max: 120, step: 1 },
  // the same for the structures: every one of a kind shares its values. Mover objetos: the arrows set them
  combArtX: { value: 15, min: -120, max: 120, step: 1 },
  combArtY: { value: 27, min: -120, max: 120, step: 1 },
  cellarArtX: { value: -4, min: -120, max: 120, step: 1 },
  cellarArtY: { value: 12, min: -120, max: 120, step: 1 },
  fountainArtX: { value: -1, min: -120, max: 120, step: 1 },
  fountainArtY: { value: 14, min: -120, max: 120, step: 1 },
  apiaryArtX: { value: 0, min: -120, max: 120, step: 1 },
  apiaryArtY: { value: 0, min: -120, max: 120, step: 1 },
  throneArtX: { value: 0, min: -120, max: 120, step: 1 },
  throneArtY: { value: 9, min: -120, max: 120, step: 1 },
  sundialArtX: { value: -1, min: -120, max: 120, step: 1 },
  sundialArtY: { value: 4, min: -120, max: 120, step: 1 },
  throneWidth: { value: 95, min: 40, max: 300, step: 1 },        // the Trono's art: drawn width
  buildingSceneryGap: { value: 0.6, min: 0.1, max: 3, step: 0.05 }, // ...and to the fixed trees and bushes (a bush stands 0.75 from the greenhouse where it starts)
  treeBI: { value: -0.05, min: -1, max: 7, step: 0.01 },          // the tree at the back left
  treeBJ: { value: 0.35, min: -1, max: 5.5, step: 0.01 },
  treeBWidth: { value: 118, min: 20, max: 400, step: 1 },
  treeAI: { value: 0.45, min: -1, max: 7, step: 0.01 },           // the tree at the front left
  treeAJ: { value: 4.11, min: -1, max: 5.5, step: 0.01 },
  treeAWidth: { value: 120, min: 20, max: 400, step: 1 },
  bushDI: { value: 5.84, min: -1, max: 7, step: 0.01 },           // the big bush on the right
  bushDJ: { value: 0.66, min: -1, max: 5.5, step: 0.01 },
  bushDWidth: { value: 96, min: 20, max: 400, step: 1 },
  bushBI: { value: 0.95, min: -1, max: 7, step: 0.01 },           // the bush beside the hive
  bushBJ: { value: 2.05, min: -1, max: 5.5, step: 0.01 },
  bushBWidth: { value: 70, min: 20, max: 400, step: 1 },
};
