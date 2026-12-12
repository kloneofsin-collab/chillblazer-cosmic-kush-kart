let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let musicGain: GainNode | null = null;
let muted = false;
let musicTimer: number | undefined;
let engineOsc: OscillatorNode | null = null;
let engineGain: GainNode | null = null;

export function initAudio() {
  if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
  try {
    const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
    ctx = new AC() as AudioContext;
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = 0.22; musicGain.connect(master);
    engineOsc = ctx.createOscillator(); engineOsc.type = "sawtooth"; engineOsc.frequency.value = 50;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 500;
    engineGain = ctx.createGain(); engineGain.gain.value = 0;
    engineOsc.connect(lp); lp.connect(engineGain); engineGain.connect(master); engineOsc.start();
  } catch { ctx = null; }
}
export function isMuted() { return muted; }
export function setMuted(m: boolean) {
  muted = m;
  if (master && ctx) master.gain.setTargetAtTime(m ? 0 : 0.5, ctx.currentTime, 0.02);
}
export function engine(speed01: number, on: boolean) {
  if (!ctx || !engineOsc || !engineGain) return;
  const t = ctx.currentTime;
  engineOsc.frequency.setTargetAtTime(45 + speed01 * 120, t, 0.05);
  engineGain.gain.setTargetAtTime(on ? 0.05 + speed01 * 0.06 : 0, t, 0.08);
}

function tone(freq: number, dur: number, type: OscillatorType = "square", vol = 0.25, slideTo?: number, delay = 0, dest?: AudioNode) {
  if (!ctx || !master) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur: number, vol = 0.3, freq = 1200, delay = 0) {
  if (!ctx || !master) return;
  const t = ctx.currentTime + delay;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate); const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const s = ctx.createBufferSource(); s.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = freq;
  const g = ctx.createGain(); g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(master); s.start(t);
}

export const sfx = {
  count: () => tone(440, 0.25, "square", 0.25),
  go: () => { tone(880, 0.5, "square", 0.3); tone(1320, 0.5, "square", 0.15, undefined, 0.05); },
  item: () => { for (let i = 0; i < 6; i++) tone(500 + i * 120, 0.06, "square", 0.12, undefined, i * 0.05); },
  roll: () => tone(700 + Math.random() * 500, 0.04, "square", 0.08),
  got: () => { tone(660, 0.1, "triangle", 0.25); tone(990, 0.18, "triangle", 0.25, undefined, 0.09); },
  boost: () => tone(200, 0.5, "sawtooth", 0.2, 900),
  turbo: () => { tone(300, 0.35, "square", 0.2, 1200); noise(0.3, 0.15, 3000); },
  fire: () => { tone(600, 0.2, "square", 0.2, 150); noise(0.15, 0.2, 2000); },
  drop: () => tone(300, 0.15, "triangle", 0.25, 120),
  boom: () => { noise(0.8, 0.6, 700); tone(120, 0.6, "sawtooth", 0.3, 30); },
  hit: () => { tone(400, 0.3, "sawtooth", 0.25, 60); noise(0.25, 0.25, 1500); },
  splat: () => { noise(0.3, 0.3, 500); tone(180, 0.25, "sine", 0.3, 60); },
  smoke: () => noise(0.5, 0.12, 900),
  paper: () => { noise(0.25, 0.3, 4000); tone(1200, 0.1, "triangle", 0.12, 400); },
  lock: () => { tone(1500, 0.08, "square", 0.15); tone(1500, 0.08, "square", 0.15, undefined, 0.15); },
  bump: () => tone(140, 0.12, "square", 0.18, 70),
  lap: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.15, "square", 0.2, undefined, i * 0.1)); },
  win: () => { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, 0.2, "square", 0.22, undefined, i * 0.13)); },
  lose: () => { [523, 466, 415, 349].forEach((f, i) => tone(f, 0.3, "triangle", 0.25, undefined, i * 0.2)); },
};

// upbeat retro chiptune loop
const BASS = [45, 45, 52, 45, 48, 48, 55, 48, 43, 43, 50, 43, 47, 47, 52, 50];
const ARP = [69, 72, 76, 72, 67, 71, 74, 71, 67, 70, 74, 70, 71, 74, 76, 79];
const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
let step = 0;
export function startMusic() {
  if (!ctx || musicTimer !== undefined) return;
  const stepDur = 0.14;
  let next = ctx.currentTime + 0.05;
  musicTimer = window.setInterval(() => {
    if (!ctx || !musicGain) return;
    while (next < ctx.currentTime + 0.3) {
      const d = next - ctx.currentTime;
      const bar = Math.floor(step / 2) % 16;
      if (step % 2 === 0) tone(mtof(BASS[bar]), stepDur * 1.8, "triangle", 0.5, undefined, d, musicGain);
      tone(mtof(ARP[(step) % 16] + (Math.floor(step / 32) % 2 ? 12 : 0)), stepDur * 0.9, "square", 0.12, undefined, d, musicGain);
      if (step % 4 === 2) noiseHat(d);
      step++; next += stepDur;
    }
  }, 60);
}
function noiseHat(delay: number) {
  if (!ctx || !musicGain) return;
  const t = ctx.currentTime + delay; const len = Math.floor(ctx.sampleRate * 0.04);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate); const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const s = ctx.createBufferSource(); s.buffer = buf; const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 6000;
  const g = ctx.createGain(); g.gain.value = 0.25; s.connect(f); f.connect(g); g.connect(musicGain); s.start(t);
}
export function stopMusic() { if (musicTimer !== undefined) { clearInterval(musicTimer); musicTimer = undefined; } }
