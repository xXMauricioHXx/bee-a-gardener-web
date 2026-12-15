// PROTOTYPE - NOT FOR PRODUCTION
// Question: dá vontade de voltar ao jardim para comprar o próximo upgrade e ver mais abelhas voando?
// Date: 2026-12-14
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// Flower yields and recharge times are the Unity FlowerDefinition assets' values; plant costs
// and unlock levels are new (the Unity costs were flat), provisional until played.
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
  plotCostGrowth: { value: 1.6, min: 1.05, max: 3, step: 0.05 }, // each bed costs this many times the last
  removeRefund: { value: 0.5, min: 0, max: 1, step: 0.05 },      // share of the plant price back when a flower is removed

  // ---- Hive: nectar storage and honey making ----
  storeBase: { value: 200, min: 20, max: 5000, step: 10 },       // nectar the hive holds at level 1
  storeGrowth: { value: 1.45, min: 1.05, max: 3, step: 0.05 },   // capacity multiplier per storage level
  convertInterval: { value: 2.0, min: 0.2, max: 10, step: 0.1 }, // seconds between honey batches at level 1
  convertBatch: { value: 10, min: 1, max: 200, step: 1 },        // nectar taken per batch
  nectarPerHoney: { value: 2, min: 0.5, max: 10, step: 0.1 },    // nectar for one honey at level 1
  speedFactor: { value: 0.94, min: 0.5, max: 0.99, step: 0.01 }, // interval multiplier per speed level
  minInterval: { value: 0.25, min: 0.05, max: 2, step: 0.05 },   // the fastest a batch can be, seconds
  effFactor: { value: 0.95, min: 0.5, max: 0.99, step: 0.01 },   // nectar-per-honey multiplier per efficiency level
  minRatio: { value: 0.6, min: 0.1, max: 2, step: 0.05 },        // the best nectar per honey
  batchPerSpeed: { value: 1, min: 0, max: 20, step: 1 },         // extra nectar per batch per speed level

  // ---- Upgrade prices (honey) ----
  speedUpCost: { value: 30, min: 1, max: 1000, step: 1 },
  speedUpGrowth: { value: 1.35, min: 1.05, max: 3, step: 0.05 },
  effUpCost: { value: 45, min: 1, max: 1000, step: 1 },
  effUpGrowth: { value: 1.4, min: 1.05, max: 3, step: 0.05 },
  storeUpCost: { value: 25, min: 1, max: 1000, step: 1 },
  storeUpGrowth: { value: 1.5, min: 1.05, max: 3, step: 0.05 },
  upgradeMaxLevel: { value: 100, min: 5, max: 500, step: 1 },    // the Unity tracks run 1 to 100

  // ---- Tapping ----
  tapNectar: { value: 3, min: 0, max: 50, step: 1 },             // nectar from tapping a flower in bloom
  tapPollen: { value: 1, min: 0, max: 50, step: 1 },             // pollen from tapping a flower in bloom
  tapHoney: { value: 1, min: 0, max: 50, step: 1 },              // honey from tapping the hive
  tapCooldown: { value: 0.25, min: 0, max: 3, step: 0.05 },      // seconds before the same thing pays again

  // ---- Player level (thin stand-in) ----
  xpPerHoney: { value: 1, min: 0, max: 10, step: 0.1 },          // xp for each honey made
  levelBase: { value: 40, min: 5, max: 1000, step: 5 },          // xp from level 1 to 2
  levelGrowth: { value: 1.55, min: 1.05, max: 3, step: 0.05 },   // each level needs this many times the last

  // ---- Flowers (yield per visit, recharge seconds, plant cost in honey, level to unlock) ----
  daisyNectar: { value: 20, min: 1, max: 500, step: 1 },
  daisyPollen: { value: 12, min: 0, max: 500, step: 1 },
  daisyRecharge: { value: 8, min: 0.5, max: 60, step: 0.5 },
  daisyCost: { value: 12, min: 0, max: 5000, step: 1 },
  daisyLevel: { value: 1, min: 1, max: 30, step: 1 },
  bluebellNectar: { value: 12, min: 1, max: 500, step: 1 },
  bluebellPollen: { value: 9, min: 0, max: 500, step: 1 },
  bluebellRecharge: { value: 5.5, min: 0.5, max: 60, step: 0.5 },
  bluebellCost: { value: 30, min: 0, max: 5000, step: 1 },
  bluebellLevel: { value: 1, min: 1, max: 30, step: 1 },
  lavenderNectar: { value: 25, min: 1, max: 500, step: 1 },
  lavenderPollen: { value: 28, min: 0, max: 500, step: 1 },
  lavenderRecharge: { value: 6.5, min: 0.5, max: 60, step: 0.5 },
  lavenderCost: { value: 90, min: 0, max: 5000, step: 1 },
  lavenderLevel: { value: 3, min: 1, max: 30, step: 1 },
  sunflowerNectar: { value: 36, min: 1, max: 500, step: 1 },
  sunflowerPollen: { value: 22, min: 0, max: 500, step: 1 },
  sunflowerRecharge: { value: 10, min: 0.5, max: 60, step: 0.5 },
  sunflowerCost: { value: 250, min: 0, max: 5000, step: 1 },
  sunflowerLevel: { value: 5, min: 1, max: 30, step: 1 },
  zinniaNectar: { value: 50, min: 1, max: 500, step: 1 },
  zinniaPollen: { value: 40, min: 0, max: 500, step: 1 },
  zinniaRecharge: { value: 7, min: 0.5, max: 60, step: 0.5 },
  zinniaCost: { value: 700, min: 0, max: 5000, step: 1 },
  zinniaLevel: { value: 7, min: 1, max: 30, step: 1 },
  // Flowers found in the Research Lab (Level 1: the research is their only gate)
  chamomileNectar: { value: 18, min: 1, max: 500, step: 1 },     // small white daisies: lots of pollen, quick refill
  chamomilePollen: { value: 45, min: 0, max: 500, step: 1 },
  chamomileRecharge: { value: 4, min: 0.5, max: 60, step: 0.5 },
  chamomileCost: { value: 400, min: 0, max: 5000, step: 1 },
  chamomileLevel: { value: 1, min: 1, max: 30, step: 1 },
  tulipNectar: { value: 80, min: 1, max: 500, step: 1 },         // the rare one: lots of nectar
  tulipPollen: { value: 55, min: 0, max: 500, step: 1 },
  tulipRecharge: { value: 9, min: 0.5, max: 60, step: 0.5 },
  tulipCost: { value: 2000, min: 0, max: 20000, step: 10 },
  tulipLevel: { value: 1, min: 1, max: 30, step: 1 },

  // ---- Flower upgrades (per flower kind, for every bed of that kind) ----
  flowerUpCostMult: { value: 3, min: 0.5, max: 20, step: 0.5 },     // first upgrade costs this many times the plant cost
  flowerUpGrowth: { value: 1.5, min: 1.05, max: 3, step: 0.05 },    // each level costs this many times the last
  flowerYieldPerLevel: { value: 0.25, min: 0.05, max: 2, step: 0.05 }, // share of base nectar and pollen added per level
  flowerMaxLevel: { value: 100, min: 5, max: 500, step: 1 },

  // ---- Research Lab: one research at a time, paid in honey + pollen, takes real time ----
  // Research is kept through a swarm. Each track: first price (honey, pollen), first time (s),
  // then price and time grow per level; flower research has one level.
  labLevel: { value: 4, min: 1, max: 30, step: 1 },              // player level that opens the greenhouse
  labTapSeconds: { value: 1, min: 0, max: 30, step: 0.5 },        // tapping the lab takes this off the running research
  labMaxLevel: { value: 10, min: 1, max: 50, step: 1 },           // levels in each fertilizer and bee track
  labCostGrowth: { value: 1.8, min: 1.05, max: 4, step: 0.05 },   // each level's price is this many times the last
  labTimeGrowth: { value: 1.5, min: 1, max: 4, step: 0.05 },      // each level's time is this many times the last
  resChamomileHoney: { value: 60, min: 0, max: 100000, step: 10 },
  resChamomilePollen: { value: 40, min: 0, max: 100000, step: 10 },
  resChamomileTime: { value: 60, min: 1, max: 86400, step: 5 },
  resTulipHoney: { value: 800, min: 0, max: 100000, step: 10 },
  resTulipPollen: { value: 300, min: 0, max: 100000, step: 10 },
  resTulipTime: { value: 300, min: 1, max: 86400, step: 5 },
  // Fertilizers
  resNectarHoney: { value: 150, min: 0, max: 100000, step: 10 },
  resNectarPollen: { value: 60, min: 0, max: 100000, step: 10 },
  resNectarTime: { value: 45, min: 1, max: 86400, step: 5 },
  fertNectar: { value: 0.10, min: 0, max: 1, step: 0.01 },        // +nectar per visit, every flower, per level
  resRechargeHoney: { value: 200, min: 0, max: 100000, step: 10 },
  resRechargePollen: { value: 80, min: 0, max: 100000, step: 10 },
  resRechargeTime: { value: 60, min: 1, max: 86400, step: 5 },
  fertRecharge: { value: 0.06, min: 0, max: 0.2, step: 0.01 },    // recharge time multiplier is (1 - this) per level
  resPollenHoney: { value: 120, min: 0, max: 100000, step: 10 },
  resPollenPollen: { value: 40, min: 0, max: 100000, step: 10 },
  resPollenTime: { value: 45, min: 1, max: 86400, step: 5 },
  fertPollen: { value: 0.12, min: 0, max: 1, step: 0.01 },        // +pollen per visit, every flower, per level
  // Bee techniques
  resWingsHoney: { value: 180, min: 0, max: 100000, step: 10 },
  resWingsPollen: { value: 70, min: 0, max: 100000, step: 10 },
  resWingsTime: { value: 50, min: 1, max: 86400, step: 5 },
  techWings: { value: 0.08, min: 0, max: 1, step: 0.01 },         // +flight speed per level
  resBasketHoney: { value: 250, min: 0, max: 100000, step: 10 },
  resBasketPollen: { value: 100, min: 0, max: 100000, step: 10 },
  resBasketTime: { value: 70, min: 1, max: 86400, step: 5 },
  techBasket: { value: 0.10, min: 0, max: 1, step: 0.01 },        // +cargo (nectar and pollen) per level
  resGatherHoney: { value: 160, min: 0, max: 100000, step: 10 },
  resGatherPollen: { value: 60, min: 0, max: 100000, step: 10 },
  resGatherTime: { value: 50, min: 1, max: 86400, step: 5 },
  techGather: { value: 0.07, min: 0, max: 0.2, step: 0.01 },      // time on a flower multiplier is (1 - this) per level

  // ---- Swarming (the reset) ----
  jellyDivisor: { value: 400, min: 10, max: 100000, step: 10 },  // royal jelly = floor(sqrt(honey made this garden / this))
  jellyBonus: { value: 0.10, min: 0.01, max: 1, step: 0.01 },    // production bonus per royal jelly, kept forever

  // ---- Away earnings ----
  offlineRate: { value: 0.5, min: 0, max: 1, step: 0.05 },       // share of the recent rate earned while away
  offlineMaxHours: { value: 8, min: 0.5, max: 48, step: 0.5 },   // the most time that pays
  offlineMinSeconds: { value: 60, min: 0, max: 3600, step: 10 }, // shorter absences show nothing
  saveEvery: { value: 5, min: 1, max: 60, step: 1 },             // game seconds between autosaves

  // ---- Scenery layout: where each building and tree stands (tile i, tile j) and its drawn width
  // in px. Move them in the tweak panel (` key, or ?tune): "Mover objetos" drags them on the island.
  hiveI: { value: 1.16, min: -1, max: 7, step: 0.01 },
  hiveJ: { value: 1.09, min: -1, max: 5.5, step: 0.01 },
  hiveWidth: { value: 196, min: 40, max: 400, step: 1 },
  labI: { value: 0.52, min: -1, max: 7, step: 0.01 },             // the Research Lab greenhouse
  labJ: { value: 2.66, min: -1, max: 5.5, step: 0.01 },
  labWidth: { value: 200, min: 40, max: 400, step: 1 },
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
