// Generated WebAudio: water, bite ding, reel clicks, catch jingle, coins. No files.
let ctx = null, master = null, muted = false;
export function initAudio() {
  if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    startWater();
  } catch (e) { ctx = null; }
}
export function toggleMute() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.5; return muted; }
export const isMuted = () => muted;
function tone(freq, dur, type = "sine", vol = 0.2, slideTo = null, delay = 0) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur, vol, freq, delay = 0) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + delay, len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 0.8;
  const g = ctx.createGain(); g.gain.value = vol;
  src.connect(f); f.connect(g); g.connect(master); src.start(t);
}
function startWater() {
  if (!ctx) return;
  const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 480;
  const g = ctx.createGain(); g.gain.value = 0.05;
  const lfo = ctx.createOscillator(), lg = ctx.createGain();
  lfo.frequency.value = 0.14; lg.gain.value = 0.02; lfo.connect(lg); lg.connect(g.gain);
  src.connect(f); f.connect(g); g.connect(master); src.start(); lfo.start();
}
export const sfx = {
  cast: () => { noise(0.35, 0.12, 1400); tone(700, 0.3, "sine", 0.05, 240); },
  splash: () => { noise(0.4, 0.25, 700); tone(320, 0.25, "sine", 0.08, 90); },
  nibble: () => tone(880, 0.09, "sine", 0.07),
  bite: () => { tone(1320, 0.16, "triangle", 0.22); tone(1760, 0.22, "triangle", 0.18, null, 0.09); },
  hook: () => { tone(520, 0.18, "square", 0.08, 980); noise(0.2, 0.15, 900); },
  perfect: () => [880, 1174, 1568].forEach((f, i) => tone(f, 0.22, "triangle", 0.16, null, i * 0.07)),
  reelClick: () => noise(0.04, 0.06, 2600),
  strain: () => tone(140, 0.14, "sawtooth", 0.05, 110),
  snap: () => { noise(0.18, 0.3, 3200); tone(900, 0.3, "sine", 0.12, 120); },
  caught: (rarity) => { const base = [523, 659, 784, 1046, 1318]; for (let i = 0; i <= rarity + 2; i++) tone(base[Math.min(i, 4)] * (i > 4 ? 1.5 : 1), 0.32, "triangle", 0.16, null, i * 0.09); noise(0.5, 0.18, 600, 0.05); },
  coin: () => { tone(1568, 0.12, "square", 0.07); tone(2093, 0.2, "square", 0.07, null, 0.07); },
  buy: () => { sfx.coin(); tone(784, 0.25, "triangle", 0.14, null, 0.12); },
  denied: () => tone(196, 0.22, "square", 0.09, 147),
  quest: () => [659, 880, 1108, 1318].forEach((f, i) => tone(f, 0.3, "triangle", 0.15, null, i * 0.1)),
  day: () => [392, 523, 659].forEach((f, i) => tone(f, 0.45, "sine", 0.14, null, i * 0.16)),
};
