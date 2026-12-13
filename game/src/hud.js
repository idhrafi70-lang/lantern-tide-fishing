// HUD: top bar, right panel (day log + contracts / shop / species book), tension + catch card.
import { SPECIES, SPOTS, WEATHERS, TIMES, UPGRADES, RARITY, upgradeCost } from "./data.js";
import { CONTRACT_POOL } from "./contracts.js";
import { PANEL_X, WATER_Y, drawFish, rr } from "./art.js";
const INK = "#f4f1e6", DIM = "#b9c4c9", GOLD = "#ffd257", PANEL = "rgba(13,26,38,0.94)";
function text(c, str, x, y, size = 16, col = INK, align = "left", weight = 700) {
  c.fillStyle = col; c.font = `${weight} ${size}px system-ui, 'Segoe UI', sans-serif`;
  c.textAlign = align; c.textBaseline = "middle"; c.fillText(str, x, y);
}
// shrink a line until it fits its slot, so labels never collide with the value beside them
function textFit(c, str, x, y, size, col, maxWidth, weight = 700) {
  let fitted = size;
  c.font = `${weight} ${fitted}px system-ui, 'Segoe UI', sans-serif`;
  while (fitted > 10 && c.measureText(str).width > maxWidth) {
    fitted -= 0.5;
    c.font = `${weight} ${fitted}px system-ui, 'Segoe UI', sans-serif`;
  }
  text(c, str, x, y, fitted, col, "left", weight);
}
function pill(c, x, y, w, h, label, col, sub = "") {
  c.fillStyle = "rgba(10,22,34,0.82)"; rr(c, x, y, w, h, 12); c.fill();
  c.strokeStyle = col; c.lineWidth = 2; rr(c, x, y, w, h, 12); c.stroke();
  text(c, label, x + w / 2, y + (sub ? h / 2 - 9 : h / 2), 17, INK, "center", 800);
  if (sub) text(c, sub, x + w / 2, y + h / 2 + 13, 12.5, DIM, "center", 600);
}
export function drawTopBar(c, s, t) {
  c.fillStyle = "rgba(8,18,30,0.88)"; c.fillRect(0, 0, PANEL_X, 62);
  text(c, "🏮 LANTERN TIDE", 18, 24, 25, GOLD, "left", 900);
  textFit(c, `${SPECIES.length} species · ${UPGRADES.length} gear · ${SPOTS.length} spots · ${CONTRACT_POOL.length} contracts`, 18, 48, 12.5, DIM, 274, 600);
  const wth = WEATHERS[s.weatherIdx];
  pill(c, 300, 8, 150, 46, `Day ${s.day} · ${TIMES[s.timeIdx]}`, "#57b8ff", `${SPOTS[s.spotIdx].name}`);
  pill(c, 458, 8, 150, 46, `${wth.icon} ${wth.name}`, "#7ee08a", wth.note);
  pill(c, 616, 8, 104, 46, `🪙 ${s.coins}`, GOLD, `quota ${s.quota}`);
  pill(c, 728, 8, 104, 46, s.streak > 1 ? `🔥 ×${s.streak} streak` : `🎣 ${s.castsLeft}/${s.castsMax}`, s.streak > 1 ? "#ff9f43" : "#c792ff", s.streak > 1 ? `${s.castsLeft} casts left` : "casts left");
}
export function drawPanel(c, s, t) {
  s.hits = [];
  c.fillStyle = PANEL; c.fillRect(PANEL_X, 0, 1280 - PANEL_X, 720);
  c.fillStyle = GOLD; c.fillRect(PANEL_X, 0, 3, 720);
  const tabs = [["log", "📋 DAY LOG"], ["shop", `🛒 SHOP · ${UPGRADES.length}`], ["book", `🐟 BOOK ${Object.keys(s.collection).length}/${SPECIES.length}`]];
  tabs.forEach(([id, label], i) => {
    const x = PANEL_X + 12 + i * 140, active = s.tab === id;
    c.fillStyle = active ? "#177e89" : "rgba(255,255,255,0.09)"; rr(c, x, 12, 132, 40, 10); c.fill();
    if (active) { c.strokeStyle = GOLD; c.lineWidth = 2; rr(c, x, 12, 132, 40, 10); c.stroke(); }
    text(c, label, x + 66, 33, 15.5, active ? "#fff" : DIM, "center", 800);
    s.hits.push({ x, y: 12, w: 132, h: 40, action: "tab", arg: id });
  });
  if (s.tab === "log") drawLog(c, s);
  else if (s.tab === "shop") drawShop(c, s);
  else drawBook(c, s);
  // footer controls
  c.fillStyle = "rgba(255,255,255,0.07)"; rr(c, PANEL_X + 12, 662, 410, 46, 10); c.fill();
  text(c, `HOLD Space/click cast+reel · A/D steer · 1-${SPOTS.length} spots`, PANEL_X + 217, 678, 13.5, INK, "center", 700);
  text(c, "S sell · B shop · L log · C book · N next day · M mute", PANEL_X + 217, 696, 13.5, DIM, "center", 600);
}
function shortGiver(giver) {
  if (giver.includes("Mara")) return "Mara";
  if (giver.includes("Fen")) return "Old Fen";
  if (giver.includes("Ivo")) return "Ivo";
  if (giver.includes("Sella")) return "Sella";
  if (giver.includes("inn")) return "The Inn";
  return "Scales";
}
function drawLog(c, s) {
  const x = PANEL_X + 16;
  text(c, `Today's worth: ${s.earnedToday} coins`, x, 78, 26, GOLD, "left", 900);
  const pct = Math.min(1, s.earnedToday / s.quota);
  c.fillStyle = "rgba(255,255,255,0.14)"; rr(c, x, 94, 402, 16, 8); c.fill();
  c.fillStyle = pct >= 1 ? "#7ee08a" : "#ffb26b"; rr(c, x, 94, 402 * pct, 16, 8); c.fill();
  text(c, `quota ${s.quota} · ${s.catchCount} caught · sold ${s.soldToday} · best streak ×${Math.max(1, s.bestStreak)}`, x, 124, 14.5, DIM, "left", 600);
  // harbor contracts: 3 of the 12 standing orders, rolled fresh each day
  text(c, `⚓ HARBOR CONTRACTS — 3 of ${CONTRACT_POOL.length} today`, x, 148, 16, "#57b8ff", "left", 900);
  (s.contracts || []).forEach((contract, i) => {
    const y = 172 + i * 28;
    c.fillStyle = contract.done ? "rgba(87,184,255,0.18)" : "rgba(255,255,255,0.07)"; rr(c, x, y - 13, 402, 26, 8); c.fill();
    text(c, contract.done ? "✓" : "⚓", x + 16, y, 14, contract.done ? "#57b8ff" : GOLD, "center", 900);
    textFit(c, `${shortGiver(contract.giver)} — ${contract.label}`, x + 34, y, 14.5, contract.done ? "#57b8ff" : INK, 262, 700);
    text(c, `${Math.min(contract.progress, contract.target)}/${contract.target}  +${contract.done && contract.paid ? contract.paid : contract.reward}🪙`, x + 392, y, 14, GOLD, "right", 800);
  });
  text(c, "★ DAILY QUESTS", x, 262, 15, "#7ee08a", "left", 900);
  s.quests.forEach((q, i) => {
    const y = 284 + i * 26;
    c.fillStyle = q.done ? "rgba(126,224,138,0.16)" : "rgba(255,255,255,0.07)"; rr(c, x, y - 12, 402, 24, 8); c.fill();
    text(c, q.done ? "✓" : "○", x + 16, y, 15, q.done ? "#7ee08a" : DIM, "center", 900);
    textFit(c, q.label, x + 34, y, 14.5, q.done ? "#7ee08a" : INK, 262, 700);
    text(c, `${Math.min(q.progress, q.target)}/${q.target}  +${q.reward}🪙`, x + 392, y, 14, GOLD, "right", 800);
  });
  text(c, "CATCH LOG — newest first", x, 372, 16, "#57b8ff", "left", 900);
  if (!s.log.length) text(c, "No fish yet. Hold Space, release to cast!", x, 404, 16, DIM, "left", 600);
  s.log.slice(0, 5).forEach((e, i) => {
    const y = 398 + i * 44, r = RARITY[e.sp.rarity];
    c.fillStyle = i === 0 ? "rgba(255,210,87,0.14)" : "rgba(255,255,255,0.06)"; rr(c, x, y - 20, 402, 42, 9); c.fill();
    drawFish(c, e.sp, x + 40, y, 60, 0, 1, 1, i * 1.3);
    textFit(c, `${e.sp.name}${e.isNew ? "  NEW!" : ""}`, x + 82, y - 10, 16.5, r.color, 218, 800);
    textFit(c, `${"★".repeat(r.stars)} ${r.name} · ${e.kg} kg · ${e.spot}`, x + 82, y + 12, 13, DIM, 218, 600);
    text(c, `+${e.value}🪙`, x + 392, y - 10, 19, GOLD, "right", 900);
    if (e.sold) text(c, "✓ SOLD", x + 392, y + 12, 12.5, "#7ee08a", "right", 900);
  });
  const unsold = s.log.filter((e) => !e.sold).reduce((a, e) => a + e.value, 0);
  if (unsold) {
    c.fillStyle = "#e4572e"; rr(c, x, 604, 402, 42, 11); c.fill();
    text(c, `SELL ALL  +${unsold} coins  (S)`, x + 201, 626, 19, "#fff", "center", 900);
    s.hits.push({ x, y: 604, w: 402, h: 42, action: "sell" });
  }
}
function drawShop(c, s) {
  const x = PANEL_X + 16;
  text(c, `Gear shop — 🪙 ${s.coins} coins`, x, 76, 22, GOLD, "left", 900);
  text(c, `${UPGRADES.length} upgrades × 3 levels — gear changes cast, fight, price.`, x, 99, 13.5, DIM, "left", 600);
  UPGRADES.forEach((u, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const bx = x + col * 206, by = 112 + row * 56, level = s.upgrades[u.id], maxed = level >= u.max;
    const cost = maxed ? 0 : upgradeCost(u, level), afford = s.coins >= cost;
    c.fillStyle = maxed ? "rgba(126,224,138,0.14)" : "rgba(255,255,255,0.07)"; rr(c, bx, by, 196, 52, 10); c.fill();
    c.strokeStyle = afford && !maxed ? "rgba(255,210,87,0.55)" : "rgba(255,255,255,0.12)"; c.lineWidth = 1.6; rr(c, bx, by, 196, 52, 10); c.stroke();
    textFit(c, `${u.icon} ${u.name}`, bx + 10, by + 14, 14.5, INK, 178, 800);
    textFit(c, u.desc, bx + 10, by + 30, 11.5, DIM, 178, 600);
    for (let p = 0; p < u.max; p++) { c.fillStyle = p < level ? GOLD : "rgba(255,255,255,0.2)"; c.beginPath(); c.arc(bx + 15 + p * 15, by + 44, 4.6, 0, 7); c.fill(); }
    text(c, maxed ? "MAX" : `${cost}🪙`, bx + 186, by + 44, 14.5, maxed ? "#7ee08a" : afford ? GOLD : "#ff8a7a", "right", 900);
    s.hits.push({ x: bx, y: by, w: 196, h: 52, action: "buy", arg: i });
  });
  text(c, `${SPOTS.length} FISHING SPOTS — click / 1-${SPOTS.length} · ♥ loves this weather`, x, 574, 14.5, "#57b8ff", "left", 900);
  SPOTS.forEach((spot, i) => {
    const bx = x + i * 58, by = 586, here = s.spotIdx === i, unlocked = i < 2 || (s.unlockedSpots || []).includes(i);
    const lovesWeather = spot.wxBonus === s.weatherIdx;
    c.fillStyle = here ? "#177e89" : "rgba(255,255,255,0.08)"; rr(c, bx, by, 54, 62, 9); c.fill();
    if (here || lovesWeather) { c.strokeStyle = here ? GOLD : "#7ee08a"; c.lineWidth = 2; rr(c, bx, by, 54, 62, 9); c.stroke(); }
    text(c, `${i + 1} ${spot.tag}`, bx + 27, by + 14, 11.5, INK, "center", 800);
    text(c, unlocked ? spot.depth : `🔒${spot.unlock}`, bx + 27, by + 32, 10.5, unlocked ? DIM : GOLD, "center", 700);
    text(c, `${WEATHERS[spot.wxBonus].icon}${lovesWeather ? " ♥" : ""}`, bx + 27, by + 50, 12, lovesWeather ? "#7ee08a" : DIM, "center", 800);
    s.hits.push({ x: bx, y: by, w: 54, h: 62, action: "spot", arg: i });
  });
}
function drawBook(c, s) {
  const x = PANEL_X + 16, found = Object.keys(s.collection).length;
  text(c, `Species book ${found}/${SPECIES.length}`, x, 76, 23, GOLD, "left", 900);
  text(c, "Spot + time + weather decide who bites.", x, 100, 13.5, DIM, "left", 600);
  SPECIES.forEach((sp, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const bx = x + col * 67.6, by = 114 + row * 84, got = s.collection[sp.id] || 0, r = RARITY[sp.rarity];
    c.fillStyle = got ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)"; rr(c, bx, by, 64, 80, 9); c.fill();
    c.strokeStyle = got ? r.color : "rgba(255,255,255,0.1)"; c.lineWidth = 1.4; rr(c, bx, by, 64, 80, 9); c.stroke();
    if (got) drawFish(c, sp, bx + 32, by + 27, 48, 0, 1, 1, i);
    else { c.fillStyle = "rgba(140,160,175,0.5)"; c.font = "900 26px system-ui"; c.textAlign = "center"; c.fillText("?", bx + 32, by + 29); }
    const name = got ? sp.name : "???";
    let nameSize = 9.5;
    c.font = `800 ${nameSize}px system-ui, 'Segoe UI', sans-serif`;
    while (nameSize > 7.5 && c.measureText(name).width > 60) {
      nameSize -= 0.5;
      c.font = `800 ${nameSize}px system-ui, 'Segoe UI', sans-serif`;
    }
    text(c, name, bx + 32, by + 54, nameSize, got ? r.color : DIM, "center", 800);
    text(c, got ? `${"★".repeat(r.stars)} ×${got}` : r.name, bx + 32, by + 69, 9.5, DIM, "center", 700);
  });
}
export function drawSceneOverlays(c, s, t) {
  // cast power meter
  if (s.phase === "idle" || s.phase === "charging") {
    const x = 300, y = 668, w = 420;
    c.fillStyle = "rgba(8,18,30,0.85)"; rr(c, x - 14, y - 34, w + 28, 62, 14); c.fill();
    text(c, s.phase === "charging" ? "RELEASE to cast!" : "HOLD Space / mouse — charge the cast", x + w / 2, y - 16, 16, INK, "center", 800);
    c.fillStyle = "rgba(255,255,255,0.16)"; rr(c, x, y, w, 16, 8); c.fill();
    const grad = c.createLinearGradient(x, 0, x + w, 0);
    grad.addColorStop(0, "#57b8ff"); grad.addColorStop(0.65, "#7ee08a"); grad.addColorStop(0.88, "#ffd257"); grad.addColorStop(1, "#ff6b5e");
    c.fillStyle = grad; rr(c, x, y, w * s.power, 16, 8); c.fill();
    text(c, "near · common", x + 4, y + 28, 12, DIM, "left", 600);
    text(c, "far · rarer, harder fight", x + w - 4, y + 28, 12, GOLD, "right", 700);
  }
  if (s.phase === "bite" && s.bobber) {
    const bx = s.bobber.x, by = WATER_Y - 64, frac = Math.max(0, s.biteWindow / (s.biteMax || 1));
    c.fillStyle = "#e4572e"; c.beginPath(); c.arc(bx, by, 30 + Math.sin(t * 18) * 3, 0, 7); c.fill();
    c.strokeStyle = "#fff"; c.lineWidth = 3; c.stroke();
    text(c, "!", bx, by + 1, 38, "#fff", "center", 900);
    c.fillStyle = "rgba(8,18,30,0.88)"; rr(c, bx - 118, by - 76, 236, 34, 10); c.fill();
    text(c, "BITE! Press SPACE / click!", bx, by - 59, 17, GOLD, "center", 900);
    c.fillStyle = "rgba(255,255,255,0.2)"; rr(c, bx - 70, by + 42, 140, 10, 5); c.fill();
    c.fillStyle = frac > 0.72 ? "#7ee08a" : frac > 0.38 ? "#ffd257" : "#ff6b5e"; rr(c, bx - 70, by + 42, 140 * frac, 10, 5); c.fill();
  }
  if (s.phase === "reeling" && s.hooked) {
    drawHookedBadge(c, s, t);
    drawReelBar(c, s, t);
  }
  if (s.phase === "caught" && s.card) drawCatchCard(c, s, t);
  if (s.messageT > 0 && s.phase !== "title") {
    c.font = "800 18px system-ui"; const w = Math.min(780, c.measureText(s.message).width + 44);
    c.fillStyle = "rgba(8,18,30,0.9)"; rr(c, (PANEL_X - w) / 2, 74, w, 40, 12); c.fill();
    c.strokeStyle = "rgba(255,210,87,0.6)"; c.lineWidth = 1.6; rr(c, (PANEL_X - w) / 2, 74, w, 40, 12); c.stroke();
    text(c, s.message, PANEL_X / 2, 95, 18, INK, "center", 800);
  }
  for (const f of s.floaters) { c.globalAlpha = Math.min(1, f.life); text(c, f.text, f.x, f.y, 24, f.col, "center", 900); }
  c.globalAlpha = 1;
  if (s.dayOver && s.phase === "idle") {
    c.fillStyle = "rgba(8,18,30,0.92)"; rr(c, 190, 250, 466, 150, 18); c.fill();
    c.strokeStyle = GOLD; c.lineWidth = 2.5; rr(c, 190, 250, 466, 150, 18); c.stroke();
    text(c, `Day ${s.day} done — worth ${s.earnedToday} coins`, 423, 292, 26, GOLD, "center", 900);
    text(c, s.earnedToday >= s.quota ? `Quota ${s.quota} smashed! The lanterns approve.` : `Quota was ${s.quota}. Gear + rarer spots close the gap.`, 423, 330, 16.5, INK, "center", 600);
    text(c, "S sell · shop upgrades · N tomorrow →", 423, 366, 18, "#7ee08a", "center", 900);
  }
}
function drawHookedBadge(c, s, t) {
  const h = s.hooked;
  // splash rings where the hooked fish thrashes at the surface
  c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 2.6;
  for (let i = 0; i < 3; i++) {
    const r = 26 + ((t * 44 + i * 30) % 74);
    c.globalAlpha = Math.max(0.12, 0.8 - r / 110);
    c.beginPath(); c.ellipse(h.x + 30, WATER_Y + 14, r, r * 0.3, 0, 0, 7); c.stroke();
  }
  c.globalAlpha = 1;
  const label = `⚡ HOOKED! tension ${Math.round(s.tension * 100)}%`;
  c.font = "900 17px system-ui";
  const w = c.measureText(label).width + 34, bx = Math.max(16, Math.min(PANEL_X - w - 16, h.x - w / 2 + 30));
  c.fillStyle = s.tension > 0.8 ? "#c0392b" : "rgba(8,18,30,0.92)"; rr(c, bx, WATER_Y - 58, w, 36, 11); c.fill();
  c.strokeStyle = s.tension > 0.8 ? "#ffb0a5" : GOLD; c.lineWidth = 2; rr(c, bx, WATER_Y - 58, w, 36, 11); c.stroke();
  text(c, label, bx + w / 2, WATER_Y - 39, 17, "#fff", "center", 900);
}
function drawReelBar(c, s, t) {
  const h = s.hooked, x = 230, y = 630, w = 520;
  c.fillStyle = "rgba(8,18,30,0.9)"; rr(c, x - 18, y - 58, w + 36, 128, 16); c.fill();
  c.strokeStyle = s.tension > 0.86 ? "#ff6b5e" : "rgba(255,210,87,0.55)"; c.lineWidth = 2.2; rr(c, x - 18, y - 58, w + 36, 128, 16); c.stroke();
  const r = RARITY[h.sp.rarity];
  text(c, `${h.sp.name} · ${h.kg} kg · ${"★".repeat(r.stars)}`, x, y - 38, 19, r.color, "left", 900);
  text(c, h.run > 0.6 ? (h.runDir < 0 ? "◀ IT RUNS LEFT — steer A" : "IT RUNS RIGHT — steer D ▶") : "it tires… reel now!", x + w, y - 38, 15, h.run > 0.6 ? "#ff9f43" : "#7ee08a", "right", 800);
  // tension track with green zone
  c.fillStyle = "rgba(255,255,255,0.14)"; rr(c, x, y - 18, w, 22, 11); c.fill();
  c.fillStyle = "rgba(126,224,138,0.75)"; rr(c, x + w * 0.32, y - 18, w * 0.48, 22, 8); c.fill();
  c.fillStyle = "rgba(255,107,94,0.8)"; rr(c, x + w * 0.86, y - 18, w * 0.14, 22, 8); c.fill();
  const tx = x + w * Math.min(1, s.tension);
  c.fillStyle = "#fff"; c.beginPath(); c.moveTo(tx, y + 8); c.lineTo(tx - 8, y - 6); c.lineTo(tx + 8, y - 6); c.closePath(); c.fill();
  c.fillRect(tx - 2.5, y - 20, 5, 24);
  text(c, `TENSION ${Math.round(s.tension * 100)}% — hold in the green, ease off in the red`, x, y + 20, 13.5, DIM, "left", 700);
  // distance + stamina
  text(c, "DISTANCE", x, y + 44, 12.5, DIM, "left", 800);
  c.fillStyle = "rgba(255,255,255,0.14)"; rr(c, x + 86, y + 36, 190, 13, 7); c.fill();
  c.fillStyle = "#57b8ff"; rr(c, x + 86, y + 36, 190 * (1 - s.fishDist), 13, 7); c.fill();
  text(c, "FISH STAMINA", x + 292, y + 44, 12.5, DIM, "left", 800);
  c.fillStyle = "rgba(255,255,255,0.14)"; rr(c, x + 402, y + 36, 118, 13, 7); c.fill();
  c.fillStyle = "#ffb26b"; rr(c, x + 402, y + 36, 118 * Math.max(0, Math.min(1, s.stamina / (h.stamina || 1))), 13, 7); c.fill();
}
function drawCatchCard(c, s, t) {
  const e = s.card, r = RARITY[e.sp.rarity];
  const x = 432, y = 118, w = 356, hgt = 138, pop = 1 + Math.max(0, s.cardT - 3.1) * 0.35;
  c.save(); c.translate(x + w / 2, y + hgt / 2); c.scale(pop, pop); c.translate(-w / 2, -hgt / 2);
  c.fillStyle = "rgba(10,24,38,0.95)"; rr(c, 0, 0, w, hgt, 18); c.fill();
  c.strokeStyle = r.color; c.lineWidth = 3.5; rr(c, 0, 0, w, hgt, 18); c.stroke();
  text(c, e.isNew ? "✦ NEW SPECIES! ✦" : `CATCH #${s.catchCount} TODAY`, w / 2, 23, 16, GOLD, "center", 900);
  drawFish(c, e.sp, 84, 80, 96, -0.12, 1, 1, t * 9);
  textFit(c, e.sp.name, 150, 54, 25, r.color, 192, 900);
  textFit(c, `${"★".repeat(r.stars)} ${r.name} · ${e.kg} kg`, 150, 82, 15, INK, 192, 700);
  text(c, `+${e.value} coins${s.streak > 1 ? ` · streak ×${s.streak}` : ""}`, 146, 108, 18, GOLD, "left", 900);
  text(c, `“${e.sp.blurb}”`, w / 2, hgt - 13, 13.5, DIM, "center", 600);
  c.restore();
}
export function drawTitle(c, s, t) {
  c.fillStyle = "rgba(6,14,26,0.55)"; c.fillRect(0, 0, PANEL_X, 720);
  text(c, "🏮 LANTERN TIDE", PANEL_X / 2, 150, 64, GOLD, "center", 900);
  text(c, "Fish by lantern light. Sell the day. Buy better gear.", PANEL_X / 2, 202, 21, INK, "center", 700);
  const lines = [
    "🎣  HOLD Space / mouse to charge — RELEASE to cast (far = rarer)",
    "⚡  BITE flashes: press fast for a PERFECT hook bonus",
    "🪝  REEL in the green tension zone — steer A/D against its runs",
    `🐟  ${SPECIES.length} species · ${SPOTS.length} spots · ${WEATHERS.length} weathers · dawn→night`,
    `🛒  ${UPGRADES.length} upgrades ×3 · quests · ${CONTRACT_POOL.length} harbor contracts`,
  ];
  lines.forEach((l, i) => text(c, l, PANEL_X / 2, 262 + i * 38, 19, INK, "center", 700));
  const pulse = 1 + Math.sin(t * 3.4) * 0.03;
  c.save(); c.translate(PANEL_X / 2, 512); c.scale(pulse, pulse);
  c.fillStyle = "#e4572e"; rr(c, -190, -32, 380, 64, 16); c.fill();
  text(c, "▶  CLICK OR PRESS ENTER TO FISH", 0, 1, 21, "#fff", "center", 900);
  c.restore();
  text(c, `Day 1 quota: ${s.quota} coins in ${s.castsMax} casts · H help · M mute`, PANEL_X / 2, 578, 15, DIM, "center", 600);
}
export function drawHelp(c, s) {
  c.fillStyle = "rgba(6,14,26,0.9)"; rr(c, 120, 84, 606, 524, 20); c.fill();
  c.strokeStyle = GOLD; c.lineWidth = 2.5; rr(c, 120, 84, 606, 524, 20); c.stroke();
  text(c, "HOW TO FISH", 423, 122, 30, GOLD, "center", 900);
  const rows = [
    ["Cast", "Hold Space / mouse, release. Farther casts meet rarer, stronger fish."],
    ["Hook", "When BITE! flashes, press Space/click fast. PERFECT pays bonus coins."],
    ["Reel", "Hold to reel. Keep tension in the GREEN; red snaps the line."],
    ["Steer", "A/D or ←/→ against the fish's run to bleed tension."],
    [`Spots 1-${SPOTS.length}`, "Dock, Reeds, Jetty, Deep Pool, Breakwater, Mangrove, Bell Reef."],
    ["Weather ♥", "Each spot loves one weather: ♥ spots bite faster and rarer."],
    ["Time/weather", "Time advances as you catch. Rain bites fast; fog/storm bring rarities."],
    ["Sell & shop", `S sells the log. ${UPGRADES.length} upgrades change cast, fight, rarity, price.`],
    ["Contracts", `3 of ${CONTRACT_POOL.length} harbor orders daily; paid the moment you fill one.`],
    ["Quests/streak", "3 daily quests pay coins. Consecutive catches multiply value."],
    ["Keys", "L log · B shop · C book · N next day · M mute · H help"],
  ];
  rows.forEach(([k, v], i) => {
    text(c, k, 152, 168 + i * 40, 16.5, "#7ee08a", "left", 900);
    textFit(c, v, 272, 168 + i * 40, 15, INK, 428, 600);
  });
  text(c, "Press H or click to close", 423, 582, 15, DIM, "center", 700);
}
