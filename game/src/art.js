// Painted canvas art: dusk lake, dock angler, species-shaped fish, line and splash.
// All art is drawn in code; no image files.
import { SPOTS, WEATHERS } from "./data.js";
export const W = 1280, H = 720, PANEL_X = 846, WATER_Y = 438;
const SKIES = [
  ["#2b3a67", "#e88ca0", "#ffd9a0"], // dawn
  ["#3a7bd5", "#8ec9e8", "#e8f6ff"], // morning
  ["#2f8fd0", "#a5ddf2", "#fff3c4"], // noon
  ["#31255e", "#c94f6d", "#ffb26b"], // dusk
  ["#0b1026", "#1d2a52", "#3b4a7a"], // night
];
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
export function drawFish(c, sp, x, y, len, angle = 0, flip = 1, alpha = 1, wiggle = 0) {
  c.save(); c.translate(x, y); c.rotate(angle); c.scale(flip, 1); c.globalAlpha = alpha;
  const hgt = len * (sp.id === "ray" ? 0.62 : sp.id === "eel" || sp.id === "ghost" ? 0.2 : sp.id === "grouper" || sp.id === "bream" ? 0.46 : sp.id === "tuna" || sp.id === "mackerel" ? 0.3 : 0.36);
  const wag = Math.sin(wiggle) * len * 0.06;
  if (sp.pattern === "glow") { const g = c.createRadialGradient(0, 0, 2, 0, 0, len * 0.75); g.addColorStop(0, "rgba(160,240,255,0.5)"); g.addColorStop(1, "rgba(160,240,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(0, 0, len * 0.75, 0, 7); c.fill(); }
  // tail
  c.fillStyle = sp.fin; c.beginPath();
  c.moveTo(-len * 0.42, 0); c.lineTo(-len * 0.72, -hgt * 0.72 + wag); c.lineTo(-len * 0.62, wag * 0.4); c.lineTo(-len * 0.72, hgt * 0.72 + wag); c.closePath(); c.fill();
  // dorsal / sail fin
  c.beginPath(); c.moveTo(-len * 0.18, -hgt * 0.42);
  if (sp.pattern === "fin") { c.quadraticCurveTo(len * 0.05, -hgt * 1.5, len * 0.3, -hgt * 0.4); }
  else c.quadraticCurveTo(len * 0.02, -hgt * 0.95, len * 0.22, -hgt * 0.4);
  c.closePath(); c.fill();
  // body
  const grad = c.createLinearGradient(0, -hgt / 2, 0, hgt / 2);
  grad.addColorStop(0, sp.body); grad.addColorStop(0.62, sp.body); grad.addColorStop(1, sp.belly);
  c.fillStyle = grad; c.beginPath();
  c.moveTo(-len * 0.48, 0);
  c.quadraticCurveTo(-len * 0.1, -hgt * 0.62, len * 0.28, -hgt * 0.34);
  c.quadraticCurveTo(len * 0.52, -hgt * 0.08, len * 0.52, 0);
  c.quadraticCurveTo(len * 0.52, hgt * 0.12, len * 0.26, hgt * 0.36);
  c.quadraticCurveTo(-len * 0.12, hgt * 0.62, -len * 0.48, 0);
  c.fill();
  c.save(); c.clip();
  if (sp.pattern === "bands") { c.fillStyle = "rgba(0,0,0,0.22)"; for (let i = 0; i < 4; i++) c.fillRect(-len * 0.34 + i * len * 0.19, -hgt, len * 0.075, hgt * 2); }
  if (sp.pattern === "stripe") { c.fillStyle = "rgba(255,255,255,0.45)"; c.fillRect(-len * 0.5, -hgt * 0.07, len, hgt * 0.16); c.fillStyle = "rgba(0,0,0,0.18)"; c.fillRect(-len * 0.5, hgt * 0.12, len, hgt * 0.07); }
  if (sp.pattern === "spots") { c.fillStyle = sp.fin; const pts = [[-0.3, -0.15], [-0.12, 0.12], [0.02, -0.2], [0.16, 0.08], [-0.2, 0.22], [0.28, -0.1]]; for (const [px, py] of pts) { c.beginPath(); c.arc(px * len, py * hgt * 1.6, len * 0.045, 0, 7); c.fill(); } }
  if (sp.id === "boot" || sp.id === "chest") { c.fillStyle = "rgba(255,210,87,0.85)"; c.fillRect(-len * 0.05, -hgt * 0.5, len * 0.09, hgt); }
  c.restore();
  // pectoral fin, gill, eye, mouth
  c.fillStyle = sp.fin; c.beginPath(); c.moveTo(len * 0.08, hgt * 0.16); c.quadraticCurveTo(-len * 0.06, hgt * 0.62, len * 0.2, hgt * 0.42); c.closePath(); c.fill();
  c.strokeStyle = "rgba(0,0,0,0.28)"; c.lineWidth = Math.max(1.5, len * 0.016);
  c.beginPath(); c.arc(len * 0.3, 0, hgt * 0.34, -1.1, 1.1); c.stroke();
  c.fillStyle = "#10151c"; c.beginPath(); c.arc(len * 0.38, -hgt * 0.1, Math.max(2, len * 0.032), 0, 7); c.fill();
  c.fillStyle = "#fff"; c.beginPath(); c.arc(len * 0.395, -hgt * 0.14, Math.max(1, len * 0.012), 0, 7); c.fill();
  c.strokeStyle = "rgba(0,0,0,0.4)"; c.beginPath(); c.arc(len * 0.5, hgt * 0.05, len * 0.045, 0.4, 2.2); c.stroke();
  if (sp.id === "catfish" || sp.id === "angler") { // whiskers / lure
    c.strokeStyle = sp.id === "angler" ? "#ffd257" : "rgba(230,240,240,0.8)"; c.lineWidth = 2;
    if (sp.id === "angler") { c.beginPath(); c.moveTo(len * 0.3, -hgt * 0.4); c.quadraticCurveTo(len * 0.62, -hgt * 1.1, len * 0.72, -hgt * 0.55); c.stroke(); c.fillStyle = "#ffe89a"; c.beginPath(); c.arc(len * 0.72, -hgt * 0.5, len * 0.055, 0, 7); c.fill(); }
    else for (const s of [-1, 1]) { c.beginPath(); c.moveTo(len * 0.48, s * hgt * 0.08); c.quadraticCurveTo(len * 0.68, s * hgt * 0.3, len * 0.8, s * hgt * 0.18); c.stroke(); }
  }
  c.restore();
}
function pine(c, x, y, s, col) {
  c.fillStyle = col;
  c.fillRect(x - 2 * s, y - 14 * s, 4 * s, 14 * s);
  for (let i = 0; i < 3; i++) { const w = (26 - i * 6) * s, yy = y - (12 + i * 17) * s; c.beginPath(); c.moveTo(x - w / 2, yy); c.lineTo(x + w / 2, yy); c.lineTo(x, yy - 24 * s); c.closePath(); c.fill(); }
}
export function drawScene(c, s, t) {
  const sky = SKIES[s.timeIdx], spot = SPOTS[s.spotIdx];
  const g = c.createLinearGradient(0, 0, 0, WATER_Y);
  g.addColorStop(0, sky[0]); g.addColorStop(0.62, sky[1]); g.addColorStop(1, sky[2]);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_X, WATER_Y + 2);
  // stars at night/dawn
  if (s.timeIdx === 4 || s.timeIdx === 0 || s.timeIdx === 3) {
    c.fillStyle = "rgba(255,255,255,0.8)";
    for (let i = 0; i < 70; i++) { const x = (i * 137.5) % PANEL_X, y = (i * 89.3) % 240; c.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(t * 0.7 + i)); c.fillRect(x, y, 2, 2); }
    c.globalAlpha = 1;
  }
  // sun / moon
  const sunX = [640, 560, 430, 660, 650][s.timeIdx], sunY = [330, 150, 90, 345, 105][s.timeIdx];
  const glow = c.createRadialGradient(sunX, sunY, 4, sunX, sunY, 150);
  glow.addColorStop(0, s.timeIdx === 4 ? "rgba(220,232,255,0.55)" : "rgba(255,190,90,0.65)"); glow.addColorStop(1, "rgba(255,190,90,0)");
  c.fillStyle = glow; c.fillRect(sunX - 160, sunY - 160, 320, 320);
  c.fillStyle = s.timeIdx === 4 ? "#eef3ff" : "#ffdf8a"; c.beginPath(); c.arc(sunX, sunY, s.timeIdx === 4 ? 30 : 40, 0, 7); c.fill();
  if (s.timeIdx === 4) { c.fillStyle = "rgba(170,185,215,0.5)"; for (const [dx, dy, r] of [[-9, -6, 6], [11, 8, 4], [4, -15, 3]]) { c.beginPath(); c.arc(sunX + dx, sunY + dy, r, 0, 7); c.fill(); } }
  // clouds
  c.fillStyle = s.timeIdx >= 3 ? "rgba(60,45,95,0.55)" : "rgba(255,255,255,0.75)";
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 190 + t * (4 + i)) % (PANEL_X + 220)) - 110, cy = 52 + (i % 3) * 52;
    for (const [dx, dy, r] of [[0, 0, 34], [34, 6, 26], [-36, 8, 24], [8, -14, 24]]) { c.beginPath(); c.arc(cx + dx, cy + dy, r, 0, 7); c.fill(); }
  }
  // mountains + far shore pines
  c.fillStyle = s.timeIdx >= 3 ? "#2a2450" : "#5d7fa3";
  c.beginPath(); c.moveTo(0, WATER_Y);
  for (const [x, y] of [[0, 360], [130, 262], [250, 345], [390, 238], [520, 340], [650, 275], [760, 352], [PANEL_X, 315]]) c.lineTo(x, y);
  c.lineTo(PANEL_X, WATER_Y); c.closePath(); c.fill();
  c.fillStyle = "rgba(255,255,255,0.75)";
  for (const [x, y] of [[130, 262], [390, 238], [650, 275]]) { c.beginPath(); c.moveTo(x - 22, y + 26); c.lineTo(x, y); c.lineTo(x + 22, y + 26); c.lineTo(x + 7, y + 18); c.lineTo(x, y + 27); c.lineTo(x - 8, y + 17); c.closePath(); c.fill(); }
  c.fillStyle = s.timeIdx >= 3 ? "#171233" : "#2e5d4b"; c.fillRect(0, WATER_Y - 26, PANEL_X, 28);
  for (let i = 0; i < 26; i++) pine(c, 14 + i * 33 + (i % 3) * 6, WATER_Y - 18, 0.75 + (i % 4) * 0.16, s.timeIdx >= 3 ? "#120e2c" : "#24503e");
  // water
  const wg = c.createLinearGradient(0, WATER_Y, 0, H);
  wg.addColorStop(0, spot.hue); wg.addColorStop(0.25, "#155e75"); wg.addColorStop(1, "#082f45");
  if (s.timeIdx === 4) { wg.addColorStop(0, "#123a5e"); }
  c.fillStyle = wg; c.fillRect(0, WATER_Y, PANEL_X, H - WATER_Y);
  // sun glitter path
  c.save(); c.globalAlpha = 0.5;
  for (let i = 0; i < 42; i++) {
    const y = WATER_Y + 8 + i * 6.4, wob = Math.sin(t * 2.2 + i * 1.7) * (8 + i * 0.7);
    c.fillStyle = s.timeIdx === 4 ? "#cfe0ff" : "#ffd98a";
    c.fillRect(sunX - 26 - i * 1.1 + wob, y, 52 + i * 2.2, 2.4);
  }
  c.restore();
  // surface waves
  c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    c.beginPath();
    for (let x = 0; x <= PANEL_X; x += 14) { const y = WATER_Y + 6 + row * 26 + Math.sin(x * 0.03 + t * 2 + row * 1.6) * 2.6; x === 0 ? c.moveTo(x, y) : c.lineTo(x, y); }
    c.globalAlpha = 0.32 - row * 0.05; c.stroke();
  }
  c.globalAlpha = 1;
  // underwater: rocks, kelp, reeds by spot
  c.fillStyle = "rgba(6,35,50,0.85)";
  for (const [x, w, h] of [[300, 150, 42], [520, 190, 56], [720, 150, 40]]) { c.beginPath(); c.ellipse(x, H + 6, w / 2, h, 0, Math.PI, 7); c.fill(); }
  c.strokeStyle = "rgba(52,160,110,0.45)"; c.lineWidth = 4; c.lineCap = "round";
  for (let i = 0; i < 16; i++) {
    const x = 285 + i * 36 + (i % 3) * 8, hgt = 52 + (i % 5) * 20;
    c.beginPath(); c.moveTo(x, H); c.quadraticCurveTo(x + Math.sin(t * 1.4 + i) * 12, H - hgt * 0.6, x + Math.sin(t * 1.4 + i + 1) * 18, H - hgt); c.stroke();
  }
  if (s.spotIdx === 1 || s.spotIdx === 0) { // reed bed right
    c.strokeStyle = "#2e7d52"; c.lineWidth = 4;
    for (let i = 0; i < 14; i++) { const x = 742 + i * 7; c.beginPath(); c.moveTo(x, WATER_Y + 70); c.quadraticCurveTo(x + Math.sin(t + i) * 5, WATER_Y - 30, x + Math.sin(t * 1.3 + i) * 9, WATER_Y - 74 - (i % 4) * 13); c.stroke(); c.fillStyle = "#7a4a21"; c.fillRect(x + Math.sin(t * 1.3 + i) * 9 - 3, WATER_Y - 96 - (i % 4) * 13, 6, 24); }
  }
  if (s.spotIdx === 4) { // breakwater rocks
    c.fillStyle = "#3c4356";
    for (const [x, y, r] of [[770, 452, 44], [812, 468, 36], [738, 470, 30]]) { c.beginPath(); c.arc(x, y, r, Math.PI, 7); c.fill(); }
    c.fillStyle = "rgba(255,255,255,0.75)"; c.beginPath(); c.ellipse(772, 452 + Math.sin(t * 3) * 3, 52, 7, 0, 0, 7); c.fill();
  }
  if (s.spotIdx === 5) { // mangrove maze: arched roots and a low canopy on the right
    c.strokeStyle = "#3a2c1c"; c.lineWidth = 7; c.lineCap = "round";
    for (let i = 0; i < 5; i++) {
      const x = 688 + i * 34;
      c.beginPath(); c.moveTo(x, WATER_Y + 96); c.quadraticCurveTo(x + 16, WATER_Y - 6, x + 30, WATER_Y - 118 - (i % 2) * 22); c.stroke();
      c.lineWidth = 4;
      c.beginPath(); c.moveTo(x + 8, WATER_Y + 40); c.quadraticCurveTo(x - 14, WATER_Y + 6, x - 22, WATER_Y + 74); c.stroke();
      c.lineWidth = 7;
    }
    c.fillStyle = s.timeIdx >= 3 ? "#12382a" : "#1f6e4a";
    for (const [x, y, r] of [[700, 292, 44], [756, 268, 52], [812, 296, 42], [728, 316, 38], [788, 320, 36]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    c.fillStyle = "rgba(255,220,130,0.85)";
    for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(678 + i * 19, 300 + (i % 3) * 17 + Math.sin(t * 2 + i) * 3, 3.2, 0, 7); c.fill(); }
  }
  if (s.spotIdx === 6) { // sunken bell reef: coral heads and the old harbor bell underwater
    c.fillStyle = "#7a4a63";
    for (const [x, y, r] of [[712, 668, 46], [792, 684, 54], [648, 690, 36]]) { c.beginPath(); c.arc(x, y, r, Math.PI, 7); c.fill(); }
    c.strokeStyle = "#e56aa0"; c.lineWidth = 5; c.lineCap = "round";
    for (let i = 0; i < 7; i++) { const x = 640 + i * 28; c.beginPath(); c.moveTo(x, 700); c.quadraticCurveTo(x + Math.sin(t * 1.6 + i) * 8, 656, x + 12, 628 - (i % 3) * 14); c.stroke(); }
    c.save(); c.translate(742, 596); c.rotate(0.32);
    c.fillStyle = "#8c7a3a"; c.beginPath(); c.moveTo(-34, 26); c.quadraticCurveTo(-30, -30, 0, -38); c.quadraticCurveTo(30, -30, 34, 26); c.closePath(); c.fill();
    c.fillStyle = "#c9a84c"; c.fillRect(-38, 24, 76, 9);
    c.fillStyle = "#5c4c22"; c.beginPath(); c.arc(0, 42, 9, 0, 7); c.fill();
    c.strokeStyle = "rgba(255,240,190,0.5)"; c.lineWidth = 3; c.beginPath(); c.arc(-8, -2, 22, 2.4, 4.2); c.stroke();
    c.restore();
    c.fillStyle = "rgba(220,245,255,0.7)";
    for (let i = 0; i < 8; i++) { const y = 560 - ((t * 26 + i * 31) % 110); c.beginPath(); c.arc(730 + (i % 4) * 13, y, 2.6, 0, 7); c.fill(); }
  }
  // ambient fish shadows (species-coloured) under surface
  for (const f of s.ambient) drawFish(c, f.sp, f.x, f.y, f.len, 0, f.dir, 0.38, t * 7 + f.phase);
  // weather fx
  const wth = WEATHERS[s.weatherIdx].name;
  if (wth === "Warm Rain" || wth === "Storm Edge") {
    c.strokeStyle = "rgba(200,230,255,0.55)"; c.lineWidth = 1.6; c.beginPath();
    const n = wth === "Storm Edge" ? 130 : 80;
    for (let i = 0; i < n; i++) { const x = (i * 71 + t * 260) % PANEL_X, y = (i * 113 + t * 620) % H; c.moveTo(x, y); c.lineTo(x - 5, y + 15); }
    c.stroke();
    c.strokeStyle = "rgba(255,255,255,0.4)";
    for (let i = 0; i < 12; i++) { const x = (i * 83 + 40) % PANEL_X, r = ((t * 26 + i * 13) % 20) + 3; c.beginPath(); c.ellipse(x, WATER_Y + 24 + (i % 5) * 34, r, r * 0.32, 0, 0, 7); c.stroke(); }
  }
  if (wth === "Low Fog") { c.fillStyle = "rgba(225,235,240,0.28)"; for (let i = 0; i < 5; i++) { const y = 350 + i * 34; c.beginPath(); c.ellipse(((i * 230 + t * 12) % (PANEL_X + 300)) - 150, y, 210, 26, 0, 0, 7); c.fill(); } }
  drawDockAndAngler(c, s, t);
}
function drawDockAndAngler(c, s, t) {
  // dock planks + posts
  c.fillStyle = "#5c4028"; c.fillRect(0, WATER_Y + 26, 292, 16);
  c.fillStyle = "#7a5636";
  for (let i = 0; i < 7; i++) c.fillRect(4 + i * 42, WATER_Y + 22, 38, 10);
  c.fillStyle = "#4a3220";
  for (const x of [26, 130, 238, 278]) c.fillRect(x, WATER_Y + 38, 14, 120);
  c.strokeStyle = "rgba(255,255,255,0.3)"; c.lineWidth = 2;
  for (const x of [33, 137, 245, 285]) { c.beginPath(); c.ellipse(x, WATER_Y + 96 + Math.sin(t * 2 + x) * 2, 20, 5, 0, 0, 7); c.stroke(); }
  // crates, bucket, lantern post
  c.fillStyle = "#8a6544"; c.fillRect(28, WATER_Y - 16, 46, 38); c.strokeStyle = "#5c4028"; c.lineWidth = 3; c.strokeRect(28, WATER_Y - 16, 46, 38);
  c.beginPath(); c.moveTo(28, WATER_Y - 16); c.lineTo(74, WATER_Y + 22); c.moveTo(74, WATER_Y - 16); c.lineTo(28, WATER_Y + 22); c.stroke();
  c.fillStyle = "#b03a2e"; c.beginPath(); c.moveTo(238, WATER_Y - 2); c.lineTo(272, WATER_Y - 2); c.lineTo(267, WATER_Y + 24); c.lineTo(243, WATER_Y + 24); c.closePath(); c.fill();
  c.fillStyle = "#d9d9d9"; c.fillRect(236, WATER_Y - 7, 38, 7);
  const lx = 96, ly = WATER_Y - 118;
  c.fillStyle = "#3d2b18"; c.fillRect(lx - 3, ly, 6, 142);
  const lg = c.createRadialGradient(lx, ly - 8, 2, lx, ly - 8, 74);
  lg.addColorStop(0, "rgba(255,200,90,0.75)"); lg.addColorStop(1, "rgba(255,200,90,0)");
  c.fillStyle = lg; c.fillRect(lx - 78, ly - 86, 156, 156);
  c.fillStyle = "#2b2118"; rr(c, lx - 13, ly - 28, 26, 34, 5); c.fill();
  c.fillStyle = "#ffd98a"; rr(c, lx - 8, ly - 23, 16, 24, 4); c.fill();
  // angler (original: teal coat, orange scarf, lantern hat)
  const ax = 196, ay = WATER_Y + 22, bob = Math.sin(t * 1.8) * 1.6;
  const lean = s.phase === "reeling" ? -0.14 - s.tension * 0.12 : s.phase === "charging" ? 0.1 : 0.03;
  c.save(); c.translate(ax, ay); c.rotate(lean);
  c.strokeStyle = "#263238"; c.lineWidth = 11; c.lineCap = "round";
  c.beginPath(); c.moveTo(0, -52); c.lineTo(-13, -4); c.moveTo(2, -52); c.lineTo(17, -4); c.stroke(); // legs
  c.fillStyle = "#1c262b"; c.fillRect(-24, -9, 20, 8); c.fillRect(9, -9, 21, 8); // boots
  c.fillStyle = "#177e89"; rr(c, -19, -112 + bob, 40, 66, 13); c.fill(); // coat
  c.fillStyle = "#0f5e66"; rr(c, -19, -64 + bob, 40, 9, 4); c.fill();
  c.fillStyle = "#f4a259"; rr(c, -15, -118 + bob, 34, 13, 6); c.fill(); // scarf
  c.fillRect(8, -108 + bob, 10, 26 + Math.sin(t * 3) * 3);
  c.fillStyle = "#f2c49b"; c.beginPath(); c.arc(3, -132 + bob, 17, 0, 7); c.fill(); // head
  c.fillStyle = "#173f35"; c.beginPath(); c.arc(3, -140 + bob, 18, Math.PI, 7); c.fill(); c.fillRect(-20, -142 + bob, 47, 6); // hat
  c.fillStyle = "#ffd98a"; c.beginPath(); c.arc(24, -146 + bob, 5, 0, 7); c.fill(); // hat lantern
  c.fillStyle = "#10151c"; c.beginPath(); c.arc(12, -131 + bob, 2.4, 0, 7); c.fill();
  c.strokeStyle = "#8a5a3a"; c.lineWidth = 2; c.beginPath(); c.arc(11, -123 + bob, 6, 0.3, 1.7); c.stroke();
  // arms to rod grip
  const grip = rodGrip(s);
  c.strokeStyle = "#177e89"; c.lineWidth = 10;
  c.beginPath(); c.moveTo(12, -98 + bob); c.lineTo(grip.x - ax, grip.y - ay); c.stroke();
  c.fillStyle = "#f2c49b"; c.beginPath(); c.arc(grip.x - ax, grip.y - ay, 6, 0, 7); c.fill();
  c.restore();
  drawRodAndLine(c, s, t);
}
export function rodGrip(s) { return { x: 226, y: WATER_Y - 78 }; }
export function rodTip(s, t) {
  const bend = s.phase === "reeling" ? s.tension * 46 : s.phase === "caught" ? 30 : s.phase === "charging" ? -s.power * 34 : Math.sin(t * 1.6) * 4;
  const aim = s.phase === "charging" || s.phase === "idle" ? -s.power * 20 : 0;
  return { x: 398 - bend * 0.35, y: WATER_Y - 212 + bend + aim };
}
function drawRodAndLine(c, s, t) {
  const grip = rodGrip(s), tip = rodTip(s, t);
  c.strokeStyle = "#3d2b18"; c.lineWidth = 6; c.lineCap = "round";
  c.beginPath(); c.moveTo(grip.x - 26, grip.y + 16); c.lineTo(grip.x, grip.y); c.stroke();
  c.strokeStyle = "#6b4a2f"; c.lineWidth = 4.5;
  c.beginPath(); c.moveTo(grip.x, grip.y);
  c.quadraticCurveTo((grip.x + tip.x) / 2, (grip.y + tip.y) / 2 - 16, tip.x, tip.y); c.stroke();
  c.fillStyle = "#c9a227"; c.beginPath(); c.arc(grip.x + 4, grip.y + 10, 9, 0, 7); c.fill();
  c.strokeStyle = "#7a5c14"; c.lineWidth = 2; c.beginPath(); c.arc(grip.x + 4, grip.y + 10, 5, 0, 7); c.stroke();
  if (!s.lineTo) return;
  const p = s.lineTo;
  // the line itself reads the fight: green in the safe zone, amber straining, red near snap
  const lineCol = s.phase === "caught" ? "#ffd257"
    : s.phase === "reeling" ? (s.tension > 0.8 ? "#ff5a4e" : s.tension > 0.62 ? "#ffb26b" : "#7ee08a")
    : "#f4fbff";
  const sag = s.phase === "waiting" || s.phase === "bite" ? 34 : 4;
  const traceLine = () => {
    c.beginPath(); c.moveTo(tip.x, tip.y);
    c.quadraticCurveTo((tip.x + p.x) / 2, Math.max(tip.y, p.y) + sag, p.x, p.y); c.stroke();
  };
  c.lineCap = "round";
  c.strokeStyle = "rgba(8,18,30,0.62)"; c.lineWidth = 5; traceLine();
  c.strokeStyle = lineCol; c.lineWidth = s.phase === "reeling" || s.phase === "caught" ? 3 : 2.4; traceLine();
  if (s.phase === "reeling" || s.phase === "caught") { // hook bead where line meets mouth
    c.fillStyle = "#fff"; c.beginPath(); c.arc(p.x, p.y, 4.6, 0, 7); c.fill();
    c.strokeStyle = "rgba(8,18,30,0.7)"; c.lineWidth = 1.8; c.stroke();
  }
}
export function drawBobber(c, x, y, t, bite) {
  c.save(); c.translate(x, y + Math.sin(t * 3.2) * (bite ? 5 : 2.2));
  c.strokeStyle = "rgba(255,255,255,0.55)"; c.lineWidth = 2;
  for (let i = 0; i < 3; i++) { const r = 12 + ((t * 22 + i * 13) % 34); c.globalAlpha = 0.55 - r / 90; c.beginPath(); c.ellipse(0, 5, r, r * 0.3, 0, 0, 7); c.stroke(); }
  c.globalAlpha = 1;
  c.fillStyle = "#e4572e"; c.beginPath(); c.arc(0, 0, 9, Math.PI, 7); c.fill();
  c.fillStyle = "#ffffff"; c.beginPath(); c.arc(0, 0, 9, 0, Math.PI); c.fill();
  c.fillStyle = "#ffd257"; c.fillRect(-1.6, -17, 3.2, 10);
  c.restore();
}
export function splash(c, particles) {
  for (const p of particles) {
    c.globalAlpha = Math.max(0, p.life); c.fillStyle = p.col;
    c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
}
export { rr };
