// Lantern Tide data: 24 species, 12 upgrades, 5 spots, 6 weathers, daily quests.
// Every number the title and HUD claim comes from these tables.
export const RARITY = [
  { name: "Common", color: "#b8c7c9", stars: 1 },
  { name: "Uncommon", color: "#7ee08a", stars: 2 },
  { name: "Rare", color: "#57b8ff", stars: 3 },
  { name: "Epic", color: "#c792ff", stars: 4 },
  { name: "Legendary", color: "#ffd257", stars: 5 },
];
// spot: 0 dock 1 reeds 2 jetty 3 deep pool 4 breakwater ; time: 0 dawn 1 morning 2 noon 3 dusk 4 night
// shape: body length/height ratio, pattern: stripe|spots|bands|glow|plain|fin
export const SPECIES = [
  { id: "minnow", name: "Puddle Minnow", rarity: 0, value: 6, kg: [0.05, 0.3], fight: 0.25, body: "#9fb6ad", belly: "#e8f0e4", fin: "#6f8f83", pattern: "stripe", spot: [0, 1], time: [0, 1, 2], blurb: "Brave for its size." },
  { id: "perch", name: "Amber Perch", rarity: 0, value: 11, kg: [0.2, 0.9], fight: 0.35, body: "#d9a441", belly: "#f6dfae", fin: "#a96f24", pattern: "bands", spot: [0, 1, 2], time: [1, 2, 3], blurb: "Stripes like dock planks." },
  { id: "goby", name: "Mudskip Goby", rarity: 0, value: 9, kg: [0.1, 0.5], fight: 0.3, body: "#8a7a5c", belly: "#d8c9a3", fin: "#5f5340", pattern: "spots", spot: [1], time: [0, 1], blurb: "Watches you back." },
  { id: "dace", name: "Silver Dace", rarity: 0, value: 13, kg: [0.2, 0.8], fight: 0.45, body: "#c9d6dd", belly: "#ffffff", fin: "#7e97a5", pattern: "stripe", spot: [0, 2], time: [1, 2], blurb: "A flash, then gone." },
  { id: "catfish", name: "Whisker Catfish", rarity: 1, value: 28, kg: [0.8, 3.2], fight: 0.6, body: "#5d6f7e", belly: "#c3cfd4", fin: "#3d4c59", pattern: "plain", spot: [1, 3], time: [3, 4], blurb: "Old soul of the reeds." },
  { id: "trout", name: "Ember Trout", rarity: 1, value: 34, kg: [0.5, 2.0], fight: 0.7, body: "#c96f4a", belly: "#f3d9b8", fin: "#8f4526", pattern: "spots", spot: [2, 3], time: [0, 3], blurb: "Fights like a spark." },
  { id: "bream", name: "Moon Bream", rarity: 1, value: 26, kg: [0.4, 1.6], fight: 0.5, body: "#a8bdd0", belly: "#eef4f8", fin: "#6d87a0", pattern: "bands", spot: [0, 2, 4], time: [3, 4], blurb: "Round as a rising moon." },
  { id: "pike", name: "Reed Pike", rarity: 1, value: 40, kg: [0.9, 3.8], fight: 0.85, body: "#5f7d4f", belly: "#d9e4b8", fin: "#3c5531", pattern: "spots", spot: [1], time: [1, 2], blurb: "Teeth first, questions later." },
  { id: "koi", name: "Lantern Koi", rarity: 2, value: 85, kg: [0.7, 2.6], fight: 0.65, body: "#f2f0e6", belly: "#ffffff", fin: "#e4572e", pattern: "spots", spot: [0, 3], time: [3], blurb: "Carries dusk on its back." },
  { id: "eel", name: "Glass Eel", rarity: 2, value: 78, kg: [0.3, 1.4], fight: 0.9, body: "#9fd8d2", belly: "#e6fffa", fin: "#4f9a94", pattern: "glow", spot: [3], time: [4], blurb: "You see through its secret." },
  { id: "bass", name: "Breakwater Bass", rarity: 2, value: 92, kg: [1.2, 4.5], fight: 1.0, body: "#4e7a6a", belly: "#d7e8d2", fin: "#2e4f42", pattern: "stripe", spot: [4, 2], time: [0, 1, 3], blurb: "Hits like a wave." },
  { id: "sturgeon", name: "Stone Sturgeon", rarity: 2, value: 120, kg: [2.5, 8.0], fight: 1.1, body: "#7a7f72", belly: "#cfd2c2", fin: "#4c5045", pattern: "bands", spot: [3, 4], time: [2, 4], blurb: "Older than the jetty." },
  { id: "ray", name: "Dusk Ray", rarity: 2, value: 105, kg: [1.0, 4.0], fight: 0.95, body: "#6a5a8c", belly: "#d9d2ee", fin: "#463a63", pattern: "spots", spot: [4], time: [3, 4], blurb: "A kite under water." },
  { id: "salmon", name: "Copper Salmon", rarity: 3, value: 210, kg: [1.8, 6.5], fight: 1.3, body: "#b87355", belly: "#f0d7c4", fin: "#7d4a33", pattern: "stripe", spot: [2, 4], time: [0, 1], blurb: "Runs against every current." },
  { id: "angler", name: "Lantern Angler", rarity: 3, value: 260, kg: [0.8, 3.0], fight: 1.15, body: "#3b3f63", belly: "#8b90b8", fin: "#23263f", pattern: "glow", spot: [3], time: [4], blurb: "It fishes for fishers." },
  { id: "marlin", name: "Sailfin Marlin", rarity: 3, value: 320, kg: [4, 14], fight: 1.55, body: "#2e6f9e", belly: "#cfe9f5", fin: "#173f5c", pattern: "fin", spot: [4], time: [2], blurb: "A sail with a temper." },
  { id: "goldcarp", name: "Golden Carp", rarity: 3, value: 300, kg: [1, 4.2], fight: 1.05, body: "#e8b93c", belly: "#fff0b8", fin: "#b8860b", pattern: "bands", spot: [0, 3], time: [0, 3], blurb: "Luck, scaled and shining." },
  { id: "ghost", name: "Ghost Herring", rarity: 3, value: 240, kg: [0.4, 1.2], fight: 1.2, body: "#dfe9ec", belly: "#ffffff", fin: "#a9bfc7", pattern: "glow", spot: [3, 4], time: [4], blurb: "Only the lantern sees it." },
  { id: "levi", name: "Tide Leviathan", rarity: 4, value: 900, kg: [12, 38], fight: 1.9, body: "#1f5f6e", belly: "#bfe6dd", fin: "#0f3542", pattern: "fin", spot: [4, 3], time: [3, 4], blurb: "The deep pool exhales." },
  { id: "phoenix", name: "Phoenix Koi", rarity: 4, value: 750, kg: [1.5, 5], fight: 1.5, body: "#e4572e", belly: "#ffd9a0", fin: "#ffb703", pattern: "glow", spot: [3], time: [0, 3], blurb: "Burns without burning." },
  { id: "moonfish", name: "Moonfall Opah", rarity: 4, value: 680, kg: [3, 11], fight: 1.6, body: "#8c6bb8", belly: "#e6d9f5", fin: "#5a3f7d", pattern: "spots", spot: [4], time: [4], blurb: "Fell from a quiet sky." },
  { id: "crystal", name: "Crystal Trout", rarity: 4, value: 620, kg: [0.9, 3.4], fight: 1.45, body: "#bfeef5", belly: "#ffffff", fin: "#57b8c9", pattern: "glow", spot: [3, 2], time: [0], blurb: "Cold light, warm fight." },
  { id: "boot", name: "Old Boot", rarity: 0, value: 2, kg: [0.6, 0.9], fight: 0.15, body: "#6b4a2f", belly: "#8a6544", fin: "#4a3220", pattern: "plain", spot: [0, 1, 2, 3, 4], time: [0, 1, 2, 3, 4], blurb: "Size 9. Still counts." },
  { id: "chest", name: "Sunken Coffer", rarity: 3, value: 420, kg: [2, 5], fight: 0.8, body: "#8a6544", belly: "#c9a227", fin: "#5c4028", pattern: "bands", spot: [3, 4], time: [4, 2], blurb: "Someone's savings, your payday." },
];
export const SPOTS = [
  { name: "Willow Dock", short: "Dock", depth: "Shallow", unlock: 0, rarityBoost: 0, bite: 1.0, hue: "#2e7d8c", note: "Koi at dusk, minnows all day" },
  { name: "Reed Shallows", short: "Reeds", depth: "Weedy", unlock: 0, rarityBoost: 0.04, bite: 1.15, hue: "#3d8c5f", note: "Pike hide, catfish wake late" },
  { name: "Stone Jetty", short: "Jetty", depth: "Mid-water", unlock: 120, rarityBoost: 0.09, bite: 0.95, hue: "#4a6fa5", note: "Trout and salmon run here" },
  { name: "Deep Lantern Pool", short: "Deep Pool", depth: "Deep", unlock: 350, rarityBoost: 0.16, bite: 0.8, hue: "#2b3a67", note: "Glow fish after dark" },
  { name: "Storm Breakwater", short: "Breakwater", depth: "Open sea", unlock: 800, rarityBoost: 0.24, bite: 0.7, hue: "#5a3f7d", note: "Marlin, rays, leviathans" },
];
export const WEATHERS = [
  { name: "Clear Sky", icon: "☀", bite: 1.0, rarity: 0, tension: 1.0, note: "Honest fishing" },
  { name: "Soft Breeze", icon: "≋", bite: 1.15, rarity: 0.02, tension: 1.05, note: "Bobber drifts, bites rise" },
  { name: "Warm Rain", icon: "☂", bite: 1.35, rarity: 0.05, tension: 1.0, note: "Fish rise to the rings" },
  { name: "Low Fog", icon: "≡", bite: 0.85, rarity: 0.1, tension: 0.95, note: "Rare things wander in" },
  { name: "Golden Hour", icon: "✦", bite: 1.2, rarity: 0.08, tension: 1.0, note: "Koi and carp glow" },
  { name: "Storm Edge", icon: "ϟ", bite: 0.75, rarity: 0.15, tension: 1.25, note: "Big fish, wild line" },
];
export const TIMES = ["Dawn", "Morning", "Noon", "Dusk", "Night"];
// 12 upgrades, each 3 levels. effect keys read by fishing.js
export const UPGRADES = [
  { id: "rod", name: "Carbon Rod", icon: "╱", cost: 90, max: 3, desc: "+cast distance, +hook window" },
  { id: "line", name: "Braided Line", icon: "∿", cost: 80, max: 3, desc: "+tension limit before snap" },
  { id: "reel", name: "Smooth Reel", icon: "◎", cost: 85, max: 3, desc: "+reel speed, less stamina drain" },
  { id: "lure", name: "Glow Lure", icon: "✦", cost: 110, max: 3, desc: "+rare & glow species" },
  { id: "bait", name: "Shrimp Bait", icon: "🦐", cost: 60, max: 3, desc: "bites come faster" },
  { id: "lantern", name: "Night Lantern", icon: "🏮", cost: 100, max: 3, desc: "night rarity, wider bite ring" },
  { id: "sinker", name: "Deep Sinker", icon: "⬇", cost: 95, max: 3, desc: "reach deep species anywhere" },
  { id: "charm", name: "Lucky Charm", icon: "🍀", cost: 130, max: 3, desc: "+perfect-hook bonus coins" },
  { id: "cooler", name: "Cooler Box", icon: "🧊", cost: 120, max: 3, desc: "+12% sale value per level" },
  { id: "hook", name: "Golden Hook", icon: "🪝", cost: 180, max: 3, desc: "streaks pay double sooner" },
  { id: "kite", name: "Weather Kite", icon: "🪁", cost: 140, max: 3, desc: "storm/fog bonuses doubled" },
  { id: "boat", name: "Little Boat", icon: "⛵", cost: 220, max: 3, desc: "+2 casts a day per level" },
];
export const QUEST_POOL = [
  { id: "coins", label: (n) => `Earn ${n} coins today`, target: [180, 320, 520] },
  { id: "catches", label: (n) => `Land ${n} catches`, target: [5, 8, 11] },
  { id: "rare", label: (n) => `Catch ${n} Rare or better`, target: [1, 2, 3] },
  { id: "streak", label: (n) => `Reach a ×${n} streak`, target: [3, 4, 5] },
  { id: "heavy", label: (n) => `Land a fish over ${n} kg`, target: [2, 4, 7] },
  { id: "perfect", label: (n) => `Hook ${n} PERFECT bites`, target: [1, 2, 3] },
];
export const upgradeCost = (u, level) => Math.round(u.cost * Math.pow(1.9, level));
