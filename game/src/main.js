// Lantern Tide — entry point: canvas, input (keyboard + mouse), game loop.
// 36 species, 16 upgrades, 7 spots, 6 weathers, quests, contracts, streaks, day quota.
import { newGame, updateFishing, startCast, releaseCast, hookFish, sellAll, buyUpgrade, travelToSpot, nextDay, say } from "./fishing.js";
import { drawScene, drawBobber, drawFish, splash, W, H, WATER_Y } from "./art.js";
import { drawTopBar, drawPanel, drawSceneOverlays, drawTitle, drawHelp } from "./hud.js";
import { applyShot } from "./shots.js";
import { initAudio, toggleMute, isMuted } from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const status = document.getElementById("status");
const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || 7) || 7;
const shot = params.get("shot");
const s = newGame(seed);
if (shot) applyShot(s, shot);
window.LanternTide = { state: s };

function resize() {
  const scale = Math.min(innerWidth / W, innerHeight / H);
  canvas.width = W; canvas.height = H;
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
addEventListener("resize", resize); resize();

function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
}
function press(x, y) {
  initAudio();
  if (s.help) { s.help = false; return; }
  if (s.phase === "title") { s.phase = "idle"; say(s, "Day 1 at Willow Dock. Hold Space, release to cast!", 3.4); return; }
  for (const hit of s.hits || []) {
    if (x >= hit.x && x <= hit.x + hit.w && y >= hit.y && y <= hit.y + hit.h) {
      if (hit.action === "tab") s.tab = hit.arg;
      else if (hit.action === "sell") sellAll(s);
      else if (hit.action === "buy") buyUpgrade(s, hit.arg);
      else if (hit.action === "spot") travelToSpot(s, hit.arg);
      return;
    }
  }
  if (x > 846) return;
  if (s.phase === "idle") { if (s.castsLeft > 0) startCast(s); else say(s, "No casts left — sell (S) and press N for tomorrow.", 3); }
  else if (s.phase === "bite") hookFish(s);
  else if (s.phase === "reeling") s.reelHeld = true;
  else if (s.phase === "caught") { s.cardT = Math.min(s.cardT, 0.05); if (s.hooked) s.hooked.leap = Math.min(s.hooked.leap, 0.05); }
}
function release() {
  if (s.phase === "charging") releaseCast(s);
  s.reelHeld = false;
}
canvas.addEventListener("pointerdown", (e) => { const p = toGame(e); press(p.x, p.y); });
addEventListener("pointerup", release);
const keys = {};
addEventListener("keydown", (e) => {
  if (e.repeat) return;
  const k = e.key.toLowerCase(); keys[k] = true;
  if (k === " " || k === "arrowup") { e.preventDefault(); press(420, 360); }
  else if (k === "enter" && s.phase === "title") press(420, 360);
  else if (k >= "1" && k <= "7") travelToSpot(s, Number(k) - 1);
  else if (k === "s") sellAll(s);
  else if (k === "b") s.tab = "shop";
  else if (k === "l") s.tab = "log";
  else if (k === "c") s.tab = "book";
  else if (k === "m") say(s, toggleMute() ? "Sound off." : "Sound on.", 1.6);
  else if (k === "h") s.help = !s.help;
  else if (k === "n") { if (s.dayOver || s.castsLeft <= 0) nextDay(s); else say(s, `${s.castsLeft} casts left today — finish the day first!`, 2.4); }
});
addEventListener("keyup", (e) => {
  const k = e.key.toLowerCase(); keys[k] = false;
  if (k === " " || k === "arrowup") release();
});

let last = performance.now(), announced = "";
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const t = now / 1000;
  s.steer = (keys["a"] || keys["arrowleft"] ? -1 : 0) + (keys["d"] || keys["arrowright"] ? 1 : 0);
  if (!shot) updateFishing(s, dt, t);
  ctx.save();
  if (s.shake > 0) ctx.translate((Math.random() - 0.5) * s.shake * 9, (Math.random() - 0.5) * s.shake * 7);
  drawScene(ctx, s, t);
  if (s.bobber && (s.phase === "waiting" || s.phase === "bite" || s.phase === "casting" || shot)) {
    if (s.phase === "casting") drawBobber(ctx, s.bobber.x, s.bobber.y, t, false);
    else drawBobber(ctx, s.bobber.x, WATER_Y + 12, t, s.phase === "bite");
  }
  if (s.hooked && (s.phase === "reeling" || s.phase === "caught")) {
    const h = s.hooked;
    const angle = s.phase === "caught" ? -0.38 : Math.sin(t * 6) * 0.14 * (h.run || 0.4);
    if (s.phase === "caught") { // shadow on water under leaping fish
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(h.x, WATER_Y + 26, h.len * 0.42, 10, 0, 0, 7); ctx.fill();
    }
    drawFish(ctx, h.sp, h.x, h.y, h.len, angle, 1, 1, t * 10);
  }
  splash(ctx, s.particles);
  ctx.restore();
  drawTopBar(ctx, s, t);
  drawSceneOverlays(ctx, s, t);
  drawPanel(ctx, s, t);
  if (s.phase === "title") drawTitle(ctx, s, t);
  if (s.help) drawHelp(ctx, s);
  const line = `${s.phase} day ${s.day} coins ${s.coins} casts ${s.castsLeft} caught ${s.catchCount} streak ${s.streak} ${s.message}`;
  if (line !== announced) { announced = line; status.textContent = line; }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
