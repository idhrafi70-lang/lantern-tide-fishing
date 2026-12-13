// Deterministic screenshot states (?shot=cover|reel|shop|book&seed=7).
// Each is the real game mid-play: same renderer, same HUD, seeded state.
import { SPECIES, SPOTS } from "./data.js";
import { WATER_Y } from "./art.js";
const byId = (id) => SPECIES.find((sp) => sp.id === id);
function entry(id, kg, value, quality, time, spot, isNew = false, sold = false) {
  const spotIdx = SPOTS.findIndex((sp) => sp.short === spot);
  return { sp: byId(id), kg, value, quality, time, spot, spotIdx, isNew, sold };
}
function seedLog(s) {
  s.log = [
    entry("phoenix", 3.84, 812, "PERFECT", "Dusk", "Deep Pool", true),
    entry("koi", 1.92, 118, "Great", "Dusk", "Dock"),
    entry("archer", 1.08, 96, "Great", "Noon", "Mangrove"),
    entry("bass", 2.71, 104, "PERFECT", "Morning", "Breakwater"),
    entry("perch", 0.62, 14, "Great", "Morning", "Dock", false, true),
    entry("catfish", 2.18, 39, "Late", "Dusk", "Reeds", false, true),
    entry("dace", 0.51, 16, "Great", "Noon", "Jetty", false, true),
  ];
  s.collection = { phoenix: 1, koi: 3, archer: 2, bass: 2, perch: 9, catfish: 4, dace: 7, minnow: 12, goby: 3, bream: 2, pike: 2, eel: 1, goldcarp: 1, ghost: 1, salmon: 1, ray: 1, sprat: 6, loach: 3, snapper: 4, wrasse: 2, mullet: 5, trout: 5 };
  s.catchCount = 7; s.totalCatches = 61; s.earnedToday = 1199; s.soldToday = 69;
  s.coins = 486; s.streak = 4; s.bestStreak = 5; s.perfects = 2; s.quota = 860;
  s.quests[0] = { id: "coins", label: "Earn 860 coins today", target: 860, progress: 1199, reward: 105, done: true };
  s.quests[1] = { id: "rare", label: "Catch 2 Rare or better", target: 2, progress: 2, reward: 90, done: true };
  s.quests[2] = { id: "streak", label: "Reach a ×5 streak", target: 5, progress: 4, reward: 75, done: false };
  s.contracts = [
    { id: "koi-order", giver: "Mara the Lampkeeper", kind: "species", species: "koi", label: "2× Lantern Koi for the festival", target: 2, progress: 1, reward: 326, done: false },
    { id: "reef-order", giver: "Bell-keeper Ivo", kind: "spot", spot: 6, label: "3 catches at Sunken Bell Reef", target: 3, progress: 2, reward: 462, done: false },
    { id: "rare-order", giver: "The gilded inn", kind: "rarity", minRarity: 2, label: "3 Rare-or-better fish", target: 3, progress: 3, reward: 408, paid: 490, done: true },
  ];
  s.unlockedSpots = [0, 1, 2, 3, 4, 5, 6];
  s.upgrades = { rod: 2, line: 2, reel: 1, lure: 2, bait: 1, lantern: 2, sinker: 1, charm: 1, cooler: 1, hook: 1, kite: 0, boat: 1, chart: 1, drag: 1, circle: 0, market: 1 };
}
export function applyShot(s, name) {
  seedLog(s);
  if (name === "cover") {
    s.phase = "caught"; s.tab = "log"; s.day = 4; s.timeIdx = 3; s.weatherIdx = 4; s.spotIdx = 3;
    s.castsLeft = 5; s.castsMax = 14;
    s.card = s.log[0]; s.cardT = 3.0;
    s.hooked = { sp: byId("phoenix"), kg: 3.84, quality: "PERFECT", x: 512, y: WATER_Y - 84, len: 208, value: 812, isNew: true, leap: 1.4, stamina: 1, run: 1, runDir: 1 };
    // line runs from the rod tip to the leaping fish's mouth, clear below the catch card
    s.lineTo = { x: s.hooked.x + Math.cos(-0.38) * s.hooked.len * 0.52, y: s.hooked.y + Math.sin(-0.38) * s.hooked.len * 0.52 };
    s.message = "PERFECT hook! Phoenix Koi — streak ×4 pays +812 coins!";
    s.messageT = 99;
    for (let i = 0; i < 40; i++) s.particles.push({ x: 452 + s.rng() * 150, y: WATER_Y + 8 - s.rng() * 52, vx: (s.rng() - 0.5) * 90, vy: -40 - s.rng() * 90, r: 1.8 + s.rng() * 3.4, life: 0.95, col: i % 3 ? "#dff4ff" : "#ffd257" });
    s.floaters.push({ x: 300, y: WATER_Y - 168, text: "+812 coins", col: "#ffd257", life: 1.6 });
  } else if (name === "reel") {
    s.phase = "reeling"; s.tab = "log"; s.day = 4; s.timeIdx = 3; s.weatherIdx = 5; s.spotIdx = 4;
    s.castsLeft = 4; s.castsMax = 14; s.tension = 0.68; s.fishDist = 0.58; s.stamina = 0.62;
    s.log = s.log.slice(1); s.catchCount = 6; s.earnedToday = 387;
    s.quests[0] = { id: "coins", label: "Earn 860 coins today", target: 860, progress: 387, reward: 105, done: false };
    s.hooked = { sp: byId("marlin"), kg: 9.6, quality: "Great", x: 330 + 0.58 * 470, y: WATER_Y + 66, len: 215, stamina: 1.1, run: 1, runDir: 1, runT: 9 };
    s.lineTo = { x: s.hooked.x + s.hooked.len * 0.52, y: s.hooked.y - 6 };
    s.message = "Sailfin Marlin runs right — steer D, ease off in the red!";
    s.messageT = 99;
    for (let i = 0; i < 34; i++) s.particles.push({ x: 548 + s.rng() * 170, y: WATER_Y + 16 - s.rng() * 40, vx: (s.rng() - 0.5) * 110, vy: -50 - s.rng() * 90, r: 1.8 + s.rng() * 3.2, life: 0.95, col: i % 4 ? "#dff4ff" : "#ffe89a" });
  } else if (name === "shop") {
    s.phase = "waiting"; s.biteTimer = 99; s.tab = "shop"; s.day = 4; s.timeIdx = 1; s.weatherIdx = 2; s.spotIdx = 2;
    s.castsLeft = 9; s.castsMax = 14; s.coins = 1246; s.streak = 0;
    s.bobber = { x: 640, y: WATER_Y + 12 }; s.lineTo = { x: 640, y: WATER_Y + 12 };
    s.message = "Warm Rain: bites come fast. Spend the day's worth on gear!";
    s.messageT = 99;
  } else if (name === "book") {
    s.phase = "waiting"; s.tab = "book"; s.day = 4; s.timeIdx = 4; s.weatherIdx = 3; s.spotIdx = 3;
    s.castsLeft = 6; s.castsMax = 14; s.biteTimer = 99;
    s.bobber = { x: 668, y: WATER_Y + 12 }; s.lineTo = { x: 668, y: WATER_Y + 12 };
    s.message = "Low Fog at the Deep Lantern Pool — glow fish wander in…";
    s.messageT = 99;
  }
  return s;
}
