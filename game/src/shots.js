// Deterministic screenshot states (?shot=cover|reel|shop|book&seed=7).
// Each is the real game mid-play: same renderer, same HUD, seeded state.
import { SPECIES } from "./data.js";
import { WATER_Y } from "./art.js";
const byId = (id) => SPECIES.find((sp) => sp.id === id);
function entry(id, kg, value, quality, time, spot, isNew = false, sold = false) {
  return { sp: byId(id), kg, value, quality, time, spot, isNew, sold };
}
function seedLog(s) {
  s.log = [
    entry("phoenix", 3.84, 812, "PERFECT", "Dusk", "Deep Pool", true),
    entry("koi", 1.92, 118, "Great", "Dusk", "Dock"),
    entry("trout", 1.44, 47, "Great", "Noon", "Jetty"),
    entry("bass", 2.71, 104, "PERFECT", "Morning", "Breakwater"),
    entry("perch", 0.62, 14, "Great", "Morning", "Dock", false, true),
    entry("catfish", 2.18, 39, "Late", "Dusk", "Reeds", false, true),
    entry("dace", 0.51, 16, "Great", "Noon", "Jetty", false, true),
  ];
  s.collection = { phoenix: 1, koi: 3, trout: 5, bass: 2, perch: 9, catfish: 4, dace: 7, minnow: 12, goby: 3, bream: 2, pike: 2, eel: 1, goldcarp: 1, ghost: 1, salmon: 1, ray: 1 };
  s.catchCount = 7; s.totalCatches = 47; s.earnedToday = 1150; s.soldToday = 69;
  s.coins = 486; s.streak = 4; s.bestStreak = 5; s.perfects = 2; s.quota = 860;
  s.quests[0] = { id: "coins", label: "Earn 860 coins today", target: 860, progress: 1150, reward: 105, done: true };
  s.quests[1] = { id: "rare", label: "Catch 2 Rare or better", target: 2, progress: 2, reward: 90, done: true };
  s.quests[2] = { id: "streak", label: "Reach a ×5 streak", target: 5, progress: 4, reward: 75, done: false };
  s.unlockedSpots = [0, 1, 2, 3, 4];
  s.upgrades = { rod: 2, line: 2, reel: 1, lure: 2, bait: 1, lantern: 2, sinker: 1, charm: 1, cooler: 1, hook: 1, kite: 0, boat: 1 };
}
export function applyShot(s, name) {
  seedLog(s);
  if (name === "cover") {
    s.phase = "caught"; s.tab = "log"; s.day = 4; s.timeIdx = 3; s.weatherIdx = 4; s.spotIdx = 3;
    s.castsLeft = 5; s.castsMax = 14;
    s.card = s.log[0]; s.cardT = 3.0;
    s.hooked = { sp: byId("phoenix"), kg: 3.84, quality: "PERFECT", x: 548, y: WATER_Y - 96, len: 196, value: 812, isNew: true, leap: 1.4, stamina: 1, run: 1, runDir: 1 };
    s.lineTo = { x: 548 + 88, y: WATER_Y - 102 };
    s.message = "PERFECT hook! Phoenix Koi — streak ×4 pays +812 coins!";
    s.messageT = 99;
    for (let i = 0; i < 34; i++) s.particles.push({ x: 500 + s.rng() * 130, y: WATER_Y + 6 - s.rng() * 46, vx: (s.rng() - 0.5) * 90, vy: -40 - s.rng() * 90, r: 1.8 + s.rng() * 3.2, life: 0.95, col: i % 3 ? "#dff4ff" : "#ffd257" });
    s.floaters.push({ x: 322, y: WATER_Y - 150, text: "+812 coins", col: "#ffd257", life: 1.6 });
  } else if (name === "reel") {
    s.phase = "reeling"; s.tab = "log"; s.day = 4; s.timeIdx = 3; s.weatherIdx = 5; s.spotIdx = 4;
    s.castsLeft = 4; s.castsMax = 14; s.tension = 0.68; s.fishDist = 0.58; s.stamina = 0.62;
    s.log = s.log.slice(1); s.catchCount = 6; s.earnedToday = 338;
    s.quests[0] = { id: "coins", label: "Earn 860 coins today", target: 860, progress: 338, reward: 105, done: false };
    s.hooked = { sp: byId("marlin"), kg: 9.6, quality: "Great", x: 330 + 0.58 * 470, y: WATER_Y + 66, len: 215, stamina: 1.1, run: 1, runDir: 1, runT: 9 };
    s.lineTo = { x: s.hooked.x + 86, y: s.hooked.y - 6 };
    s.message = "Sailfin Marlin runs right — steer D, ease off in the red!";
    s.messageT = 99;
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
