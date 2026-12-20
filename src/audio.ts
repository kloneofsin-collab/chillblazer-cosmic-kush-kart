let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let musicGain: GainNode | null = null;
let sfxGain: GainNode | null = null;
const SFX_KEY = "ckk_sfx_vol", MUS_KEY = "ckk_music_vol";
const clamp01 = (v: number) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 1);
function loadVol(key: string) { try { const v = localStorage.getItem(key); return v === null ? 1 : clamp01(parseFloat(v)); } catch { return 1; } }
/** user volume levels, 0..1 (1 = the game's original balance) */
let sfxVol = loadVol(SFX_KEY), musicVol = loadVol(MUS_KEY);
const MUSIC_BASE = 0.22;
let muted = false;
let comp: DynamicsCompressorNode | null = null;
let hold = false;
const readyHooks: (() => void)[] = [];
let engineOsc: OscillatorNode | null = null;
let engineGain: GainNode | null = null;

export function onAudioReady(f: () => void) { readyHooks.push(f); }
export const getCtx = () => ctx;
export const getMaster = () => master;
export const getMusicBus = () => musicGain;
export const getSfxBus = () => sfxGain;
export const getGainValues = () => ({ sfx: sfxGain?.gain.value ?? null, music: musicGain?.gain.value ?? null, master: master?.gain.value ?? null });
export const getSfxVolume = () => sfxVol;
export const getMusicVolume = () => musicVol;
export function setSfxVolume(v: number) {
  sfxVol = clamp01(v); try { localStorage.setItem(SFX_KEY, String(sfxVol)); } catch { /**/ }
  if (sfxGain && ctx) sfxGain.gain.setTargetAtTime(sfxVol, ctx.currentTime, 0.02);
}
export function setMusicVolume(v: number) {
  musicVol = clamp01(v); try { localStorage.setItem(MUS_KEY, String(musicVol)); } catch { /**/ }
  if (musicGain && ctx) musicGain.gain.setTargetAtTime(MUSIC_BASE * musicVol, ctx.currentTime, 0.02);
}
/** temporary resume while paused, so slider previews are audible */
export function wakeForPreview() { if (ctx && ctx.state === "suspended") ctx.resume(); }
export function resumeHold() { if (hold && ctx && ctx.state === "running") ctx.suspend(); }
/** pause/hide: suspend the whole audio graph (music + sfx) and stop initAudio from resuming it */
export function setHold(h: boolean) { hold = h; if (!ctx) return; if (h) ctx.suspend(); else ctx.resume(); }
export function initAudio() {
  if (ctx) { if (ctx.state === "suspended" && !hold) ctx.resume(); readyHooks.forEach(f => f()); return; }
  try {
    const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
    ctx = new AC() as AudioContext;
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.5;
    comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 14; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.18;
    master.connect(comp); comp.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = MUSIC_BASE * musicVol; musicGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.gain.value = sfxVol; sfxGain.connect(master);
    engineOsc = ctx.createOscillator(); engineOsc.type = "sawtooth"; engineOsc.frequency.value = 50;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 500;
    engineGain = ctx.createGain(); engineGain.gain.value = 0;
    engineOsc.connect(lp); lp.connect(engineGain); engineGain.connect(sfxGain); engineOsc.start();
    readyHooks.forEach(f => f());
  } catch { ctx = null; }
}
export function isMuted() { return muted; }
export function setMuted(m: boolean) {
  muted = m;
  if (master && ctx) master.gain.setTargetAtTime(m ? 0 : 0.5, ctx.currentTime, 0.02);
}
export function engine(speed01: number, on: boolean, pitchMul = 1) {
  if (!ctx || !engineOsc || !engineGain) return;
  const t = ctx.currentTime;
  engineOsc.frequency.setTargetAtTime((45 + speed01 * 120) * pitchMul, t, 0.05);
  engineGain.gain.setTargetAtTime(on ? 0.05 + speed01 * 0.06 : 0, t, 0.08);
}

function tone(freq: number, dur: number, type: OscillatorType = "square", vol = 0.25, slideTo?: number, delay = 0, dest?: AudioNode) {
  if (!ctx || !master) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g); g.connect(dest || sfxGain || master); o.start(t); o.stop(t + dur + 0.02);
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
  s.connect(f); f.connect(g); g.connect(sfxGain || master); s.start(t);
}

export const sfx = {
  preview: () => { tone(880, 0.09, "triangle", 0.3); tone(1320, 0.14, "triangle", 0.25, undefined, 0.08); },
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
  roar: () => { noise(1.4, 0.55, 500); tone(70, 1.3, "sawtooth", 0.35, 140); tone(105, 1.1, "sawtooth", 0.22, 210, 0.05); tone(420, 0.5, "square", 0.12, 840, 0.15); },
  pulse: () => { for (let i = 0; i < 4; i++) tone(95 - i * 8, 0.22, "sine", 0.5, 40, i * 0.16); tone(55, 1.0, "sawtooth", 0.18, 30); noise(0.7, 0.18, 300); },
  surge: () => { noise(0.9, 0.35, 5000); tone(220, 0.8, "sawtooth", 0.2, 1400); tone(330, 0.6, "square", 0.08, 1800, 0.08); },
  roach: () => { noise(0.4, 0.22, 6000); tone(1800, 0.45, "triangle", 0.12, 600); },
  scorch: () => { noise(0.5, 0.3, 1800); tone(240, 0.3, "sawtooth", 0.18, 80); },
  jump: () => { tone(240, 0.32, "triangle", 0.28, 780); noise(0.22, 0.16, 3200); },
  land: () => { tone(130, 0.18, "sine", 0.32, 48); noise(0.16, 0.22, 650); },
  critter: () => { tone(620, 0.12, "square", 0.22, 240); tone(380, 0.18, "triangle", 0.22, 160, 0.08); noise(0.15, 0.18, 1200); },
  treeWhack: () => { noise(0.45, 0.45, 520); tone(150, 0.38, "sawtooth", 0.32, 42); tone(92, 0.42, "triangle", 0.26, 38, 0.04); },
  pop: () => { noise(0.09, 0.55, 2600); tone(920, 0.08, "sine", 0.34, 180); tone(460, 0.11, "triangle", 0.24, 90, 0.02); },
  elim: () => { noise(0.38, 0.45, 700); tone(320, 0.22, "sawtooth", 0.28, 70); tone(190, 0.35, "triangle", 0.26, 48, 0.12); },
  lose: () => { [523, 466, 415, 349].forEach((f, i) => tone(f, 0.3, "triangle", 0.25, undefined, i * 0.2)); },
};

