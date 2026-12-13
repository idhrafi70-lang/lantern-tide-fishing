// Core loop: cast power -> bobber -> bite timing -> tension reel -> catch -> sell/upgrade.
// Spots, weather, time of day and gear all change which of the 36 species bite.
import { SPECIES, SPOTS, WEATHERS, TIMES, UPGRADES, QUEST_POOL, upgradeCost } from "./data.js";
import { rollContracts, updateContracts } from "./contracts.js";
import { sfx } from "./audio.js";
import { WATER_Y } from "./art.js";

export function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function newGame(seed = 7) {
  const rng = mulberry(seed);
  const s = {
    rng, seed, phase: "title", tab: "log", day: 1, timeIdx: 3, weatherIdx: 4, spotIdx: 0,
    coins: 140, castsLeft: 12, castsMax: 12, quota: 260, earnedToday: 0, soldToday: 0,
    streak: 0, bestStreak: 0, catchCount: 0, totalCatches: 0, perfects: 0, escapes: 0,
    log: [], collection: {}, upgrades: {}, quests: [], contracts: [], ambient: [],
    power: 0.45, powerDir: 1, bobber: null, lineTo: null, biteTimer: 0, biteWindow: 0,
    hooked: null, tension: 0, stamina: 1, fishDist: 1, fishRun: 0, runDir: 1, reelHeld: false,
    steer: 0, message: "", messageT: 0, card: null, cardT: 0, particles: [], floaters: [],
    shake: 0, dayOver: false, help: false, startedAt: 0, castX: 620, nibbles: 0,
  };
  for (const u of UPGRADES) s.upgrades[u.id] = 0;
  rollQuests(s); rollContracts(s); spawnAmbient(s);
  return s;
}
export function spawnAmbient(s) {
  s.ambient = [];
  const locals = SPECIES.filter((sp) => sp.rarity <= 2 && sp.spot.includes(s.spotIdx));
  for (let i = 0; i < 9; i++) {
    const sp = locals.length ? locals[Math.floor(s.rng() * locals.length)] : SPECIES[Math.floor(s.rng() * 18)];
    s.ambient.push({ sp, x: 320 + s.rng() * 500, y: WATER_Y + 52 + s.rng() * 205, len: 36 + s.rng() * 48, dir: s.rng() < 0.5 ? 1 : -1, speed: 12 + s.rng() * 26, phase: s.rng() * 9 });
  }
}
export function rollQuests(s) {
  const pool = [...QUEST_POOL], tier = Math.min(2, Math.floor((s.day - 1) / 2));
  s.quests = [];
  for (let i = 0; i < 3; i++) {
    const q = pool.splice(Math.floor(s.rng() * pool.length), 1)[0];
    s.quests.push({ id: q.id, label: q.label(q.target[tier]), target: q.target[tier], progress: 0, reward: 60 + tier * 45 + i * 15, done: false });
  }
}
const lvl = (s, id) => s.upgrades[id] || 0;
export function say(s, msg, dur = 2.6) { s.message = msg; s.messageT = dur; }
export function burst(s, x, y, n = 26, col = "#dff4ff", spread = 150) {
  for (let i = 0; i < n; i++) {
    const a = s.rng() * Math.PI - Math.PI, v = 40 + s.rng() * spread;
    s.particles.push({ x, y, vx: Math.cos(a) * v * 0.7, vy: -Math.abs(Math.sin(a)) * v - 30, r: 1.6 + s.rng() * 3.4, life: 0.9, col });
  }
}
export function floater(s, x, y, text, col = "#ffd257") { s.floaters.push({ x, y, text, col, life: 1.6 }); }

export function spotWeatherMatch(s) {
  return SPOTS[s.spotIdx].wxBonus === s.weatherIdx;
}
function pickSpecies(s, dist01) {
  const spot = SPOTS[s.spotIdx], wth = WEATHERS[s.weatherIdx];
  const kite = lvl(s, "kite") && (wth.name === "Storm Edge" || wth.name === "Low Fog") ? 2 : 1;
  const matchBonus = spotWeatherMatch(s) ? 0.05 + lvl(s, "chart") * 0.035 : 0;
  const rarityBoost = spot.rarityBoost + wth.rarity * kite + matchBonus + lvl(s, "lure") * 0.035 + (s.timeIdx === 4 ? lvl(s, "lantern") * 0.04 : 0) + dist01 * 0.05;
  let total = 0; const weights = SPECIES.map((sp) => {
    let w = [100, 34, 9, 2.4, 0.45][sp.rarity] * Math.pow(1 + rarityBoost * 2.6, sp.rarity);
    if (sp.spot.includes(s.spotIdx)) w *= 2.2; else w *= lvl(s, "sinker") >= 2 && sp.rarity >= 2 ? 0.4 : 0.08;
    if (sp.time.includes(s.timeIdx)) w *= 1.9; else w *= 0.15;
    if (sp.wx.includes(s.weatherIdx)) w *= 1.85; else w *= 0.68;
    if (sp.pattern === "glow") w *= 1 + lvl(s, "lure") * 0.45 + (s.timeIdx === 4 ? 0.8 : 0);
    if (sp.id === "boot") w = 5;
    total += w; return w;
  });
  let roll = s.rng() * total;
  for (let i = 0; i < SPECIES.length; i++) { roll -= weights[i]; if (roll <= 0) return SPECIES[i]; }
  return SPECIES[0];
}
export function startCast(s) {
  if (s.phase !== "idle" || s.castsLeft <= 0) return;
  s.phase = "charging"; s.power = 0.08; s.powerDir = 1;
}
export function releaseCast(s) {
  if (s.phase !== "charging") return;
  const maxX = 560 + lvl(s, "rod") * 55;
  s.castX = 400 + s.power * (maxX - 400) + 120;
  s.castX = Math.min(812, s.castX);
  s.phase = "casting"; s.castT = 0;
  s.bobber = { x: 398, y: WATER_Y - 212, fromX: 398, fromY: WATER_Y - 212, toX: s.castX, toY: WATER_Y + 14 };
  sfx.cast();
}
export function updateFishing(s, dt, t) {
  if (s.messageT > 0) s.messageT -= dt;
  if (s.cardT > 0) s.cardT -= dt;
  s.shake = Math.max(0, s.shake - dt * 2.4);
  for (const f of s.ambient) { f.x += f.dir * f.speed * dt; if (f.x > 850) { f.x = 850; f.dir = -1; } if (f.x < 300) { f.x = 300; f.dir = 1; } }
  for (const p of s.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 520 * dt; p.life -= dt * 1.15; }
  s.particles = s.particles.filter((p) => p.life > 0);
  for (const f of s.floaters) { f.y -= 34 * dt; f.life -= dt; }
  s.floaters = s.floaters.filter((f) => f.life > 0);

  if (s.phase === "idle") { s.power = 0.45 + Math.sin(t * 1.7) * 0.06; s.lineTo = null; }
  if (s.phase === "charging") {
    s.power += s.powerDir * dt * 0.95;
    if (s.power >= 1) { s.power = 1; s.powerDir = -1; }
    if (s.power <= 0.05) { s.power = 0.05; s.powerDir = 1; }
  }
  if (s.phase === "casting" && s.bobber) {
    s.castT += dt * 1.55; const k = Math.min(1, s.castT), b = s.bobber;
    b.x = b.fromX + (b.toX - b.fromX) * k;
    b.y = b.fromY + (b.toY - b.fromY) * k - Math.sin(k * Math.PI) * 120;
    s.lineTo = { x: b.x, y: b.y };
    if (k >= 1) {
      s.phase = "waiting"; s.castsLeft--; s.nibbles = 0;
      const spot = SPOTS[s.spotIdx], wth = WEATHERS[s.weatherIdx];
      const matchRate = spotWeatherMatch(s) ? 1.18 + lvl(s, "chart") * 0.09 : 1;
      const biteRate = spot.bite * wth.bite * matchRate * (1 + lvl(s, "bait") * 0.28);
      s.biteTimer = (1.6 + s.rng() * 3.4) / biteRate;
      s.dist01 = Math.max(0, Math.min(1, (s.castX - 480) / 330));
      burst(s, b.x, WATER_Y + 12, 22); sfx.splash();
      say(s, "Bobber down… watch for the ring to flash!", 2.2);
    }
  }
  if (s.phase === "waiting" && s.bobber) {
    s.lineTo = { x: s.bobber.x, y: WATER_Y + 12 };
    s.biteTimer -= dt;
    if (s.biteTimer < 0.9 && s.nibbles === 0) { s.nibbles = 1; sfx.nibble(); floater(s, s.bobber.x, WATER_Y - 26, "…nibble", "#bfe6ff"); }
    if (s.biteTimer <= 0) {
      s.phase = "bite";
      s.biteWindow = 0.85 + lvl(s, "rod") * 0.12 + lvl(s, "lantern") * 0.05;
      s.biteMax = s.biteWindow; sfx.bite(); burst(s, s.bobber.x, WATER_Y + 10, 16, "#ffe89a", 90);
    }
  }
  if (s.phase === "bite" && s.bobber) {
    s.lineTo = { x: s.bobber.x, y: WATER_Y + 16 };
    s.biteWindow -= dt;
    if (s.biteWindow <= 0) {
      s.phase = "idle"; s.streak = 0; s.escapes++; s.lineTo = null; s.bobber = null;
      say(s, "Too slow — it spat the hook. Streak lost!", 2.6); checkDayEnd(s);
    }
  }
  if (s.phase === "reeling" && s.hooked) updateReel(s, dt, t);
  if (s.phase === "caught" && s.hooked) {
    const h = s.hooked;
    h.leap = Math.max(0, (h.leap ?? 1) - dt * 0.55);
    h.x += (400 - h.x) * dt * 1.8; h.y += ((WATER_Y - 92) - h.y) * dt * 1.8;
    // line ends exactly at the leaping fish's mouth (drawn tilted -0.38 rad)
    s.lineTo = { x: h.x + Math.cos(-0.38) * h.len * 0.52, y: h.y + Math.sin(-0.38) * h.len * 0.52 };
    if (h.leap <= 0 && s.cardT <= 0) { s.phase = "idle"; s.hooked = null; s.lineTo = null; checkDayEnd(s); }
  }
}
export function hookFish(s) {
  if (s.phase !== "bite") return;
  const frac = s.biteWindow / s.biteMax;
  const quality = frac > 0.72 ? "PERFECT" : frac > 0.38 ? "Great" : "Late";
  const sp = pickSpecies(s, s.dist01 || 0.4);
  const kg = +(sp.kg[0] + Math.pow(s.rng(), 1.6) * (sp.kg[1] - sp.kg[0])).toFixed(2);
  const sizeBonus = 0.75 + (kg - sp.kg[0]) / Math.max(0.01, sp.kg[1] - sp.kg[0]) * 0.9;
  s.hooked = { sp, kg, quality, x: s.bobber.x, y: WATER_Y + 74, len: 62 + Math.min(120, kg * 13) + sp.rarity * 9, stamina: 0.55 + sp.fight * 0.55, run: 0, runDir: s.rng() < 0.5 ? -1 : 1, runT: 0.7 };
  s.stamina = s.hooked.stamina; s.fishDist = 0.55 + (s.dist01 || 0.4) * 0.45; s.tension = 0.35;
  s.phase = "reeling"; s.bobber = null;
  if (quality === "PERFECT") { s.perfects++; sfx.perfect(); floater(s, s.hooked.x, WATER_Y - 44, "PERFECT HOOK!", "#ffd257"); }
  else sfx.hook();
  say(s, `${quality} hook! Hold to reel — ease off in the red, steer with A/D.`, 3);
  burst(s, s.hooked.x, WATER_Y + 12, 30);
}
function updateReel(s, dt, t) {
  const h = s.hooked, wth = WEATHERS[s.weatherIdx];
  h.runT -= dt;
  if (h.runT <= 0) { h.run = s.rng() < 0.62 ? 1 : 0.25; h.runDir = s.rng() < 0.5 ? -1 : 1; h.runT = 0.65 + s.rng() * 0.9; }
  const fight = h.sp.fight * wth.tension;
  if (s.reelHeld) {
    const inGreen = s.tension > 0.32 && s.tension < 0.8;
    s.tension += dt * (0.4 + fight * 0.32) * (h.run > 0.6 ? 1.35 : 0.8) * (1 - lvl(s, "drag") * 0.13);
    s.fishDist -= dt * (0.19 + lvl(s, "reel") * 0.04) * (inGreen ? 1.3 : 0.8);
    s.stamina -= dt * (inGreen ? 0.2 : 0.08) * (1 + lvl(s, "reel") * 0.12 + lvl(s, "circle") * 0.07);
    if (Math.random() < dt * 9) sfx.reelClick();
  } else {
    s.tension -= dt * 0.68;
    s.fishDist += dt * 0.045 * fight * h.run * (1 - lvl(s, "circle") * 0.2);
    s.stamina += dt * 0.018;
  }
  // steering against the run keeps tension down; steering with it spikes it
  s.tension += s.steer * h.runDir * dt * 0.34 * h.run;
  s.tension = Math.max(0.02, Math.min(1.25, s.tension));
  s.fishDist = Math.max(0, Math.min(1.08, s.fishDist));
  h.x = 330 + s.fishDist * 470 + Math.sin(t * 5.2) * 7 * h.run;
  h.y = WATER_Y + 58 + s.fishDist * 92 + Math.sin(t * 6.4) * 9;
  s.lineTo = { x: h.x + h.len * 0.42, y: h.y - 6 };
  if (s.tension > 0.86 && Math.random() < dt * 5) { sfx.strain(); s.shake = Math.min(1, s.shake + 0.35); }
  const snapAt = 1.02 + lvl(s, "line") * 0.07;
  if (s.tension >= snapAt) {
    s.phase = "idle"; s.streak = 0; s.escapes++; s.hooked = null; s.lineTo = null; s.shake = 1;
    sfx.snap(); say(s, "SNAP! The line gave way — streak lost. Braided Line helps.", 3.2); checkDayEnd(s); return;
  }
  if (s.fishDist >= 1.07) {
    s.phase = "idle"; s.streak = 0; s.escapes++; s.hooked = null; s.lineTo = null;
    say(s, "It ran to deep water and shook free. Streak lost!", 3); checkDayEnd(s); return;
  }
  if (s.fishDist <= 0.02 || s.stamina <= 0) landFish(s);
}
export function landFish(s) {
  const h = s.hooked, sp = h.sp;
  s.streak++; s.bestStreak = Math.max(s.bestStreak, s.streak);
  s.catchCount++; s.totalCatches++;
  const streakMult = 1 + Math.min(9, s.streak - 1) * (lvl(s, "hook") >= 1 ? 0.11 : 0.06);
  const perfectBonus = h.quality === "PERFECT" ? Math.round(10 + lvl(s, "charm") * 14 + sp.value * 0.12) : 0;
  const coolerMult = 1 + lvl(s, "cooler") * 0.12;
  const sizeMult = 0.75 + (h.kg - sp.kg[0]) / Math.max(0.01, sp.kg[1] - sp.kg[0]) * 0.9;
  const value = Math.max(1, Math.round(sp.value * sizeMult * streakMult * coolerMult)) + perfectBonus;
  const isNew = !s.collection[sp.id];
  s.collection[sp.id] = (s.collection[sp.id] || 0) + 1;
  const entry = { sp, kg: h.kg, value, quality: h.quality, time: TIMES[s.timeIdx], spot: SPOTS[s.spotIdx].short, spotIdx: s.spotIdx, isNew };
  s.log.unshift(entry); s.earnedToday += value;
  h.value = value; h.isNew = isNew; h.streakMult = streakMult; h.leap = 1.6;
  s.card = entry; s.cardT = 3.4; s.phase = "caught"; s.shake = 0.5;
  sfx.caught(sp.rarity); burst(s, h.x, WATER_Y + 8, 44, sp.rarity >= 3 ? "#ffd257" : "#dff4ff", 210);
  floater(s, 300, WATER_Y - 168, `+${value} coins`, "#ffd257");
  advanceTime(s); updateQuests(s, entry);
  for (const contract of updateContracts(s, entry)) {
    sfx.quest();
    say(s, `Contract paid: ${contract.label}  +${contract.paid} coins!`, 3.6);
    floater(s, 430, 196, `CONTRACT +${contract.paid}`, "#57b8ff");
  }
}
function advanceTime(s) {
  if (s.catchCount % 3 === 0) { s.timeIdx = (s.timeIdx + 1) % TIMES.length; }
}
export function updateQuests(s, entry = null) {
  for (const q of s.quests) {
    if (q.done) continue;
    if (q.id === "coins") q.progress = s.earnedToday;
    if (q.id === "catches") q.progress = s.catchCount;
    if (q.id === "rare" && entry && entry.sp.rarity >= 2) q.progress++;
    if (q.id === "streak") q.progress = Math.max(q.progress, s.streak);
    if (q.id === "heavy" && entry) q.progress = Math.max(q.progress, Math.floor(entry.kg));
    if (q.id === "perfect") q.progress = s.perfects;
    if (q.progress >= q.target) {
      q.done = true; s.coins += q.reward; sfx.quest();
      say(s, `Quest done: ${q.label}  +${q.reward} coins!`, 3.4);
      floater(s, 430, 150, `QUEST +${q.reward}`, "#7ee08a");
    }
  }
}
export function sellAll(s) {
  const unsold = s.log.filter((e) => !e.sold);
  if (!unsold.length) { say(s, "Nothing to sell — land a fish first!", 2.2); sfx.denied(); return 0; }
  const total = unsold.reduce((a, e) => a + e.value, 0);
  for (const e of unsold) e.sold = true;
  s.coins += total; s.soldToday += total; sfx.coin();
  say(s, `Sold ${unsold.length} fish for ${total} coins. Day worth so far: ${s.earnedToday}.`, 3);
  floater(s, 620, 170, `+${total} coins`, "#ffd257");
  return total;
}
export function buyUpgrade(s, idx) {
  const u = UPGRADES[idx], level = lvl(s, u.id);
  if (level >= u.max) { say(s, `${u.name} is maxed (Lv ${u.max}).`, 2); return false; }
  const cost = upgradeCost(u, level);
  if (s.coins < cost) { say(s, `Need ${cost} coins for ${u.name} — sell your catch (S).`, 2.6); sfx.denied(); return false; }
  s.coins -= cost; s.upgrades[u.id] = level + 1; sfx.buy();
  if (u.id === "boat") { s.castsMax += 2; s.castsLeft += 2; }
  say(s, `${u.name} Lv ${level + 1}! ${u.desc}.`, 2.8);
  return true;
}
export function travelToSpot(s, idx) {
  const spot = SPOTS[idx];
  if (s.coins < spot.unlock && !s.unlockedSpots?.includes(idx)) {
    say(s, `${spot.name} needs ${spot.unlock} coins to unlock.`, 2.6); sfx.denied(); return false;
  }
  if (!s.unlockedSpots) s.unlockedSpots = [0, 1];
  if (!s.unlockedSpots.includes(idx)) { s.coins -= spot.unlock; s.unlockedSpots.push(idx); sfx.buy(); say(s, `Unlocked ${spot.name}! ${spot.note}. Loves ${WEATHERS[spot.wxBonus].name}.`, 3); }
  else say(s, `${spot.name} — ${spot.note}. Loves ${WEATHERS[spot.wxBonus].name}.`, 2.6);
  s.spotIdx = idx; spawnAmbient(s);
  return true;
}
export function checkDayEnd(s) {
  if (s.castsLeft <= 0 && s.phase === "idle") {
    s.dayOver = true;
    const met = s.earnedToday >= s.quota;
    say(s, met ? `Quota smashed! Day worth ${s.earnedToday} coins. Press N for tomorrow.` : `Day done: ${s.earnedToday}/${s.quota} coins. Sell (S), then N for tomorrow.`, 6);
    sfx.day();
  }
}
export function nextDay(s) {
  sellAll(s);
  s.day++; s.catchCount = 0; s.earnedToday = 0; s.soldToday = 0; s.perfects = 0; s.streak = 0;
  s.castsMax = 12 + lvl(s, "boat") * 2; s.castsLeft = s.castsMax;
  s.quota = Math.round(260 * Math.pow(1.32, s.day - 1));
  s.weatherIdx = Math.floor(s.rng() * WEATHERS.length);
  s.timeIdx = 0; s.log = []; s.dayOver = false; s.phase = "idle"; s.card = null;
  rollQuests(s); rollContracts(s); spawnAmbient(s); sfx.day();
  say(s, `Day ${s.day}: ${WEATHERS[s.weatherIdx].name}. Quota ${s.quota} coins, ${s.castsMax} casts, 3 new contracts.`, 3.6);
}
export { TIMES, SPOTS, WEATHERS, UPGRADES, upgradeCost };
