import { getCtx, getMusicBus, onAudioReady } from "./audio";

// Original kart-racer themes (Grand Prix big-band fusion, calypso steel-drums, rainbow orchestra, haunted swing, desert funk, volcano brass-rock, snowland bells).
export type Genre = "grandprix" | "island" | "rainbow" | "haunted" | "desert" | "volcano" | "snowland";
export type SceneKey = Genre | "menu" | "podium";
export type MusicChoice = "auto" | Genre | "off";
export const CHOICES: MusicChoice[] = ["auto", "grandprix", "island", "rainbow", "haunted", "desert", "volcano", "snowland", "off"];
export const LABEL: Record<MusicChoice, string> = { auto: "AUTO", grandprix: "Grand Prix", island: "Island", rainbow: "Rainbow", haunted: "Haunted Swing", desert: "Desert", volcano: "Volcano Rock", snowland: "Snowland", off: "OFF" };
export const ICON: Record<MusicChoice, string> = { auto: "🎵", grandprix: "🏁", island: "🌴", rainbow: "🌈", haunted: "👻", desert: "🏜️", volcano: "🌋", snowland: "❄️", off: "🔇" };
/** signature theme for each track (used by AUTO) */
export const TRACK_GENRE: Record<string, Genre> = {
  cosmic: "grandprix", haze: "grandprix", skyline: "grandprix", beach: "island", jungle: "island", rainbow: "rainbow", nexus: "rainbow",
  graveyard: "haunted", castle: "haunted", desert: "desert", volcano: "volcano", ice: "snowland",
  clay: "desert", bog: "island", creek: "grandprix", haunted_forest: "haunted",
  battle_donut: "grandprix", battle_haunted: "haunted", battle_beach: "island", battle_volcano: "volcano",
};

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const AC = () => getCtx()!;

// ------------------------------------------------------------------ voices
const waves: Record<string, PeriodicWave> = {}; let waveCtx: AudioContext | null = null;
function wave(name: "organ" | "p25" | "p125"): PeriodicWave {
  const c = AC(); if (waveCtx !== c) { waveCtx = c; for (const k in waves) delete waves[k]; }
  if (waves[name]) return waves[name];
  const N = 48, re = new Float32Array(N), im = new Float32Array(N);
  if (name === "organ") { [0, 1, 0.55, 0.4, 0.3, 0, 0.16, 0, 0.1].forEach((a, n) => { im[n] = a; }); }
  else { const duty = name === "p25" ? 0.25 : 0.125; for (let n = 1; n < N; n++) re[n] = (2 / (n * Math.PI)) * Math.sin(n * Math.PI * duty); }
  return (waves[name] = c.createPeriodicWave(re, im));
}
let nbuf: AudioBuffer | null = null;
function noiseBuf(c: AudioContext) {
  if (!nbuf || nbuf.sampleRate !== c.sampleRate) { nbuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  return nbuf;
}
interface NoteO { f: number; t: number; dur: number; vol: number; d: AudioNode; type?: OscillatorType; wave?: PeriodicWave; a?: number; lp?: number; lpFrom?: number; q?: number; glide?: number; glideT?: number; det?: number; vib?: number; vibD?: number; vibDelay?: number; hold?: boolean; }
function note(o: NoteO) {
  const c = AC(); const osc = c.createOscillator();
  if (o.wave) osc.setPeriodicWave(o.wave); else osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(o.glide ?? o.f, o.t);
  if (o.glide && o.glide !== o.f) osc.frequency.exponentialRampToValueAtTime(o.f, o.t + (o.glideT ?? 0.08));
  if (o.det) osc.detune.value = o.det;
  let out: AudioNode = osc;
  if (o.lp) {
    const fl = c.createBiquadFilter(); fl.type = "lowpass"; fl.Q.value = o.q ?? 0.8;
    fl.frequency.setValueAtTime(o.lpFrom ?? o.lp, o.t); if (o.lpFrom) fl.frequency.exponentialRampToValueAtTime(o.lp, o.t + Math.min(o.dur * 0.7, 0.25));
    osc.connect(fl); out = fl;
  }
  const g = c.createGain(); const a = o.a ?? 0.004;
  g.gain.setValueAtTime(0.0001, o.t); g.gain.linearRampToValueAtTime(o.vol, o.t + a);
  if (o.hold) { const rel = Math.min(0.12, o.dur * 0.4); g.gain.setValueAtTime(o.vol, Math.max(o.t + a, o.t + o.dur - rel)); g.gain.linearRampToValueAtTime(0.0001, o.t + o.dur); }
  else g.gain.exponentialRampToValueAtTime(0.0001, o.t + o.dur);
  out.connect(g); g.connect(o.d);
  if (o.vib) {
    const l = c.createOscillator(); l.frequency.value = o.vib; const lg = c.createGain();
    lg.gain.setValueAtTime(0, o.t); lg.gain.linearRampToValueAtTime(o.vibD ?? 15, o.t + (o.vibDelay ?? 0.15)); l.connect(lg); lg.connect(osc.detune); l.start(o.t); l.stop(o.t + o.dur + 0.05);
  }
  osc.start(o.t); osc.stop(o.t + o.dur + 0.05);
}
function noise(o: { t: number; dur: number; vol: number; d: AudioNode; type?: BiquadFilterType; f?: number; q?: number }) {
  const c = AC(); const s = c.createBufferSource(); s.buffer = noiseBuf(c); s.loop = true;
  const f = c.createBiquadFilter(); f.type = o.type ?? "highpass"; f.frequency.value = o.f ?? 6000; f.Q.value = o.q ?? 0.7;
  const g = c.createGain(); g.gain.setValueAtTime(o.vol, o.t); g.gain.exponentialRampToValueAtTime(0.0001, o.t + o.dur);
  s.connect(f); f.connect(g); g.connect(o.d); s.start(o.t, Math.random() * 0.5); s.stop(o.t + o.dur + 0.03);
}
function kick(d: AudioNode, t: number, v = 0.85, f0 = 150, f1 = 46, len = 0.28) {
  const c = AC(); const o = c.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + 0.1);
  const g = c.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(d); o.start(t); o.stop(t + len + 0.03);
  noise({ t, dur: 0.012, vol: v * 0.25, d, f: 2500 });
}
const snare = (d: AudioNode, t: number, v = 0.3, tone = 190) => { noise({ t, dur: 0.16, vol: v, d, type: "bandpass", f: 2200, q: 0.8 }); note({ f: tone, glide: tone * 1.7, glideT: 0.04, t, dur: 0.11, vol: v * 0.6, d, type: "triangle" }); };
const clap = (d: AudioNode, t: number, v = 0.22) => { for (let k = 0; k < 3; k++) noise({ t: t + k * 0.011, dur: 0.025, vol: v, d, type: "bandpass", f: 1500, q: 1 }); noise({ t: t + 0.03, dur: 0.14, vol: v * 0.7, d, type: "bandpass", f: 1400, q: 0.9 }); };
const hat = (d: AudioNode, t: number, v = 0.04, open = false) => noise({ t, dur: open ? 0.22 : 0.04, vol: v, d, f: 7500 });
const rim = (d: AudioNode, t: number, v = 0.2) => { note({ f: 1750, t, dur: 0.035, vol: v, d, type: "square" }); noise({ t, dur: 0.04, vol: v * 0.5, d, type: "bandpass", f: 3000 }); };
const crash = (d: AudioNode, t: number, v = 0.12) => noise({ t, dur: 1.3, vol: v, d, f: 3500 });
const moog = (d: AudioNode, f: number, t: number, dur: number, vol: number, lp = 900) => { note({ f, t, dur, vol, d, type: "sawtooth", lp, lpFrom: lp * 3.2, q: 5 }); note({ f, t, dur, vol: vol * 0.7, d, type: "sine" }); };
const rhodes = (d: AudioNode, f: number, t: number, dur: number, vol: number) => { note({ f, t, dur, vol, d, a: 0.006 }); note({ f, t, dur, vol: vol * 0.4, d, det: 5, a: 0.006 }); note({ f: f * 4, t, dur: 0.22, vol: vol * 0.2, d }); };
const brass = (d: AudioNode, f: number, t: number, dur: number, vol: number) => { for (const det of [-7, 7]) note({ f, t, dur, vol, d, type: "sawtooth", det, lp: 2600, lpFrom: 700, a: 0.015, hold: true }); };
function bell(d: AudioNode, f: number, t: number, dur: number, vol: number, ratio = 3.5, idx = 2) {
  const c = AC(); const car = c.createOscillator(), mod = c.createOscillator(), mg = c.createGain(), g = c.createGain();
  car.frequency.value = f; mod.frequency.value = f * ratio; mg.gain.setValueAtTime(f * idx, t); mg.gain.exponentialRampToValueAtTime(f * 0.05, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  mod.connect(mg); mg.connect(car.frequency); car.connect(g); g.connect(d); car.start(t); mod.start(t); car.stop(t + dur + 0.05); mod.stop(t + dur + 0.05);
}

// ------------------------------------------------------------------ sessions & scheduler
interface Sess { key: SceneKey; bus: GainNode; i: number; next: number; nodes: AudioNode[]; stops: OscillatorNode[]; fx: Record<string, AudioNode>; dead: boolean; last: number; }
interface Genre_ { bpm: number; swing: number; setup?: (S: Sess, sd: number) => void; step: (S: Sess, i: number, t: number, sd: number) => void; }
type Phrase = [number, number, number][];


// ------------------------------------------------------------------ kart-racer voices
const MP = (...bars: string[]): Phrase[] => bars.map(b => b.split(",").map(x => x.trim().split(/\s+/).map(Number) as [number, number, number]));
const playMel = (M: Phrase[], bar: number, s: number, fn: (m: number, len: number) => void) => { for (const [st, m, len] of M[bar]) if (st === s) fn(m, len); };
/** trumpet / sax-ish lead: two detuned saws + square, filter that blooms open, delayed vibrato */
const horn = (d: AudioNode, f: number, t: number, dur: number, vol = 0.07) => {
  for (const det of [-6, 6]) note({ f, t, dur, vol: vol * 0.7, d, type: "sawtooth", det, lp: 3200, lpFrom: 800, q: 1.4, a: 0.02, hold: true, vib: 5.5, vibD: 14, vibDelay: 0.16 });
  note({ f, t, dur, vol: vol * 0.45, d, type: "square", lp: 1900, a: 0.02, hold: true });
};
/** short punchy brass-section hit on a whole chord */
const stab = (d: AudioNode, ns: number[], t: number, dur: number, vol: number) => ns.forEach(m => { for (const det of [-8, 8]) note({ f: mtof(m + 12), t, dur, vol, d, type: "sawtooth", det, lp: 3400, lpFrom: 1000, q: 1.2, a: 0.008 }); });
/** slap bass: bright snappy attack that thumps down into a round sine body, plus a little pop */
const slap = (d: AudioNode, f: number, t: number, dur: number, vol = 0.34) => {
  note({ f, t, dur, vol, d, type: "sawtooth", lp: 420, lpFrom: 2800, q: 2.2, a: 0.003 });
  note({ f, t, dur: dur * 0.9, vol: vol * 0.8, d, a: 0.004 });
  note({ f: f * 2, t, dur: 0.05, vol: vol * 0.22, d, type: "square", lp: 2600, a: 0.002 });
};
const pan = (d: AudioNode, f: number, t: number, dur: number, vol: number) => { // steel pan
  const L = Math.max(dur, 0.32);
  note({ f, t, dur: L, vol, d, a: 0.004 }); note({ f: f * 2, t, dur: L * 0.6, vol: vol * 0.5, d, a: 0.004 }); note({ f: f * 3.01, t, dur: L * 0.3, vol: vol * 0.16, d, a: 0.003 });
  bell(d, f, t, L * 0.5, vol * 0.2, 2.0, 0.7);
};
const marimba = (d: AudioNode, f: number, t: number, vol: number) => { note({ f, t, dur: 0.3, vol, d, a: 0.002 }); note({ f: f * 4, t, dur: 0.06, vol: vol * 0.5, d, a: 0.001 }); };
const glock = (d: AudioNode, f: number, t: number, dur: number, vol: number) => bell(d, f, t, dur, vol, 3.5, 0.9);
const piano = (d: AudioNode, f: number, t: number, dur: number, vol: number) => { note({ f, t, dur, vol, d, type: "triangle", a: 0.003 }); note({ f: f * 2, t, dur: dur * 0.45, vol: vol * 0.35, d, a: 0.003 }); note({ f: f * 3, t, dur: 0.08, vol: vol * 0.12, d, a: 0.002 }); };
const harpsi = (d: AudioNode, f: number, t: number, dur: number, vol: number) => { note({ f, t, dur: Math.min(dur, 0.35), vol, d, type: "sawtooth", lp: 2400, lpFrom: 6500, q: 1, a: 0.002 }); note({ f: f * 2, t, dur: 0.1, vol: vol * 0.35, d, type: "square", lp: 5000, a: 0.002 }); };
const flute = (d: AudioNode, f: number, t: number, dur: number, vol: number) => {
  note({ f, t, dur, vol, d, a: 0.05, hold: true, vib: 5.2, vibD: 12, vibDelay: 0.12 }); note({ f: f * 2, t, dur, vol: vol * 0.18, d, type: "triangle", a: 0.05, hold: true });
  noise({ t, dur: Math.min(dur, 0.12), vol: vol * 0.25, d, type: "bandpass", f: f * 2, q: 2 });
};
const strings = (d: AudioNode, ns: number[], t: number, dur: number, vol: number) => ns.forEach(m => { for (const det of [-10, 10]) note({ f: mtof(m), t, dur, vol, d, type: "sawtooth", det, lp: 2300, a: 0.18, hold: true, vib: 4.8, vibD: 6, vibDelay: 0.4 }); });
const guitar = (d: AudioNode, ns: number[], t: number, dur: number, vol: number) => ns.forEach((m, k) => { const tt = t + k * 0.011; note({ f: mtof(m), t: tt, dur, vol, d, type: "triangle", a: 0.003 }); note({ f: mtof(m), t: tt, dur: dur * 0.7, vol: vol * 0.6, d, type: "sawtooth", lp: 1400, lpFrom: 3200, a: 0.002 }); });
const clav = (d: AudioNode, f: number, t: number, dur: number, vol: number) => { note({ f, t, dur, vol, d, type: "square", lp: 700, lpFrom: 3800, q: 1.5, a: 0.002 }); note({ f: f * 2, t, dur: dur * 0.6, vol: vol * 0.4, d, type: "sawtooth", lp: 2400, lpFrom: 5000, a: 0.002 }); };
const conga = (d: AudioNode, t: number, hi: boolean, v = 0.2) => { const f = hi ? 330 : 205; note({ f, glide: f * 1.35, glideT: 0.025, t, dur: 0.14, vol: v, d, a: 0.002 }); noise({ t, dur: 0.03, vol: v * 0.4, d, type: "bandpass", f: 1400, q: 1.2 }); };
const tom = (d: AudioNode, t: number, f: number, v = 0.3) => note({ f, glide: f * 1.5, glideT: 0.06, t, dur: 0.22, vol: v, d, a: 0.002 });
const shaker = (d: AudioNode, t: number, v = 0.03) => noise({ t, dur: 0.05, vol: v, d, f: 5800 });
const tambo = (d: AudioNode, t: number, v = 0.035) => { noise({ t, dur: 0.1, vol: v, d, f: 8500 }); for (const f of [2600, 3400]) bell(d, f, t, 0.08, v * 0.12, 5.1, 0.5); };
const brush = (d: AudioNode, t: number, v = 0.12) => { noise({ t, dur: 0.2, vol: v, d, type: "bandpass", f: 3600, q: 0.6 }); note({ f: 180, t, dur: 0.07, vol: v * 0.5, d, type: "triangle" }); };
const ride = (d: AudioNode, t: number, v = 0.035) => { noise({ t, dur: 0.3, vol: v, d, f: 9000 }); bell(d, 3300, t, 0.25, v * 0.15, 3.7, 0.6); };
const sleigh = (d: AudioNode, t: number, v = 0.014) => { for (const f of [2400, 3100, 3900]) bell(d, f, t + Math.random() * 0.012, 0.13, v, 5.1, 0.4); noise({ t, dur: 0.06, vol: v * 1.2, d, f: 9500 }); };


// walking bass notes, a bouncy slap pattern, comping, drums, melody: shared by the Grand Prix, menu and podium big-band fusion grooves
interface Fus { ROOT: number[]; CH: number[][]; M: Phrase[]; lead: (d: AudioNode, f: number, t: number, dur: number) => void; lv: number; stabs: boolean; }
const SLAP: Record<number, [number, number]> = { 0: [0, 2], 3: [12, 1], 6: [7, 1], 8: [0, 2], 10: [12, 1], 11: [7, 1], 14: [5, 1] };
function fusion(S: Sess, i: number, t: number, sd: number, F: Fus) {
  const s = i % 16, bar = (i >> 4) % 8, d = S.bus, ch = F.CH[bar], r = F.ROOT[bar], nr = F.ROOT[(bar + 1) % 8], lv = F.lv;
  if (s === 0) ch.forEach((m, k) => rhodes(d, mtof(m), t + k * 0.008, sd * 5, 0.06));
  if (s === 6 || s === 10 || (s === 3 && bar % 2 === 1)) ch.slice(1).forEach(m => rhodes(d, mtof(m), t, sd * 1.8, 0.045));
  if (F.stabs && ((s === 2 && bar % 2 === 0) || (s === 14 && bar % 2 === 1) || (s === 8 && bar % 4 === 3))) stab(d, ch.slice(0, 3), t, sd * 1.6, 0.04);
  const B = SLAP[s]; if (B && !(lv < 0.7 && (s === 3 || s === 11 || s === 14))) slap(d, mtof(r + 12 + B[0]), t, sd * B[1], 0.3 * (0.7 + 0.3 * lv));
  if (s === 15 && bar % 2 === 1) slap(d, mtof(nr + 11), t, sd, 0.2);
  if (s === 0 || s === 8) note({ f: mtof(r), t, dur: sd * 3, vol: 0.22, d, a: 0.01 });
  if (s === 0 || s === 10 || (lv > 0.7 && s === 7)) kick(d, t, 0.62 + 0.18 * lv, 140, 50, 0.2);
  if (s === 4 || s === 12) snare(d, t, 0.14 + 0.12 * lv, 200);
  if (lv > 0.7 && (s === 7 || s === 15 || s === 9) && bar % 2 === 0) snare(d, t, 0.04, 220);
  if (lv > 0.7 && bar % 4 === 3 && s >= 12 && s % 2 === 0) snare(d, t, 0.06, 220);
  if (s % 2 === 0) hat(d, t, (s % 4 === 2 ? 0.04 : 0.026) * (0.5 + 0.5 * lv));
  if (s === 14 && lv > 0.7) hat(d, t, 0.045, true);
  if (s === 0 && bar % 4 === 0 && lv > 0.7) crash(d, t, bar === 0 ? 0.09 : 0.05);
  playMel(F.M, bar, s, (m, len) => F.lead(d, mtof(m), t, sd * len * 0.92));
}
const GENRES: Record<SceneKey, Genre_> = {
  // 1. Grand Prix Fusion: joyful big-band jazz-fusion in C. Horn lead + stabs, slap bass, Rhodes 9ths, fusion kit
  grandprix: (() => {
    const F: Fus = {
      ROOT: [36, 33, 38, 31, 40, 33, 29, 31],
      CH: [[64, 67, 71, 74], [61, 64, 67, 71], [65, 69, 72, 76], [59, 65, 69, 76], [59, 62, 67, 71], [61, 64, 67, 71], [60, 64, 65, 69], [59, 65, 69, 74]],
      M: MP("0 79 2, 3 76 1, 4 79 2, 6 84 3, 10 83 2, 12 79 4", "0 81 3, 4 79 1, 5 76 2, 8 73 2, 10 76 2, 12 81 4", "0 77 2, 2 81 2, 4 84 3, 8 81 2, 10 77 2, 12 76 2, 14 74 2", "0 79 3, 4 77 1, 5 76 1, 6 74 2, 8 71 4, 12 74 2, 14 77 2",
        "0 79 2, 2 83 2, 4 86 3, 8 83 2, 10 79 2, 12 83 4", "0 85 2, 2 81 2, 4 76 3, 8 73 2, 10 76 2, 12 81 4", "0 84 3, 4 81 2, 6 77 2, 8 81 2, 10 84 2, 12 86 2, 14 84 2", "0 83 3, 4 79 1, 5 77 1, 6 79 2, 8 84 4, 12 79 2, 14 83 2"),
      lead: (d, f, t, dur) => horn(d, f, t, dur, 0.07), lv: 1, stabs: true,
    };
    return { bpm: 134, swing: 0.08, step: (S, i, t, sd) => fusion(S, i, t, sd, F) };
  })(),
  // menu: bright Kart-Select jazz-fusion, lighter drums, muted-brass melody (G major)
  menu: (() => {
    const F: Fus = {
      ROOT: [43, 40, 45, 38, 47, 40, 45, 38],
      CH: [[59, 62, 66, 69], [55, 59, 62, 67], [55, 60, 64, 67], [57, 60, 64, 66], [57, 62, 66, 71], [56, 59, 62, 66], [55, 60, 64, 67], [57, 60, 64, 66]],
      M: MP("0 79 2, 3 83 2, 6 86 3, 10 83 2, 12 79 2, 14 81 2", "0 83 2, 3 79 2, 6 76 3, 10 79 2, 12 83 4", "0 84 2, 3 81 2, 6 84 2, 8 88 3, 12 86 2, 14 84 2", "0 81 2, 3 78 2, 6 74 2, 8 78 2, 10 81 2, 12 84 4",
        "0 86 3, 4 83 2, 6 78 2, 8 83 2, 10 86 2, 12 83 4", "0 83 2, 2 80 2, 4 76 2, 6 80 2, 8 83 2, 10 86 2, 12 88 4", "0 88 3, 4 84 2, 6 81 2, 8 84 2, 10 88 2, 12 86 2, 14 84 2", "0 81 2, 2 84 2, 4 86 4, 8 81 2, 10 78 2, 12 74 4"),
      lead: (d, f, t, dur) => { for (const det of [-5, 5]) note({ f, t, dur, vol: 0.04, d, type: "sawtooth", det, lp: 1700, lpFrom: 600, q: 2, a: 0.03, hold: true, vib: 5, vibD: 12, vibDelay: 0.2 }); },
      lv: 0.55, stabs: false,
    };
    return { bpm: 122, swing: 0.1, step: (S, i, t, sd) => fusion(S, i, t, sd, F) };
  })(),
  // 2. Island Calypso: steel-pan lead, bouncy bass, guitar chops, congas + shaker (G major)
  island: (() => {
    const ROOT = [43, 40, 36, 38, 35, 40, 33, 38];
    const CH = [[55, 59, 62], [55, 59, 64], [55, 60, 64], [54, 57, 60, 62], [54, 59, 62], [55, 59, 64], [55, 57, 60, 64], [54, 57, 60, 62]];
    const M = MP("0 79 2, 3 83 2, 6 86 2, 8 83 2, 11 79 2, 14 81 2", "0 83 2, 3 79 2, 6 76 2, 8 79 3, 12 83 2, 14 86 2", "0 84 2, 3 88 2, 6 84 2, 8 79 2, 11 84 2, 14 79 2", "0 81 2, 3 78 2, 6 74 2, 8 78 2, 10 81 2, 12 86 4",
      "0 86 2, 3 83 2, 6 78 2, 8 83 2, 11 86 2, 14 83 2", "0 88 3, 4 86 1, 5 83 2, 8 79 2, 11 83 2, 14 86 2", "0 88 2, 3 84 2, 6 81 2, 8 84 2, 11 88 2, 14 86 2", "0 86 2, 3 84 2, 6 81 2, 8 78 3, 12 81 2, 14 83 2");
    const BP: Record<number, [number, number]> = { 0: [0, 2.5], 6: [7, 1.5], 8: [0, 2.5], 11: [7, 1.5], 14: [12, 1.5] };
    return { bpm: 124, swing: 0.04, step(S, i, t, sd) {
      const s = i % 16, bar = (i >> 4) % 8, d = S.bus, ch = CH[bar];
      const b = BP[s]; if (b) { const f = mtof(ROOT[bar] + b[0]); note({ f, t, dur: sd * b[1], vol: 0.34, d, type: "triangle", a: 0.006 }); note({ f, t, dur: sd * b[1], vol: 0.2, d, type: "sawtooth", lp: 600, lpFrom: 1500, a: 0.005 }); }
      if (s === 2 || s === 6 || s === 10 || s === 14) guitar(d, ch, t, sd * 1.6, 0.04);
      if (s === 4 || s === 12) marimba(d, mtof(ch[(s / 4) % ch.length] + 12), t, 0.05);
      if (s === 0 || s === 8 || (s === 11 && bar % 2 === 1)) kick(d, t, 0.6, 130, 50, 0.2);
      if (s === 4 || s === 12) rim(d, t, 0.14);
      if (s === 3 || s === 6 || s === 14) conga(d, t, true, 0.15); if (s === 8 || s === 11) conga(d, t, false, 0.17);
      shaker(d, t, s % 4 === 0 ? 0.04 : 0.024);
      if (s === 14 && bar % 2 === 1) tambo(d, t, 0.04);
      playMel(M, bar, s, (m, len) => pan(d, mtof(m), t, sd * len, 0.1));
      if (bar >= 4 && s % 4 === 0) pan(d, mtof(CH[bar][0] + 12), t, sd * 2, 0.025);
    } };
  })(),
  // 3. Rainbow Orchestra: soaring brass+strings fanfare, glockenspiel sparkles, galloping bass (D major)
  rainbow: (() => {
    const ROOT = [38, 33, 35, 31, 31, 33, 35, 33];
    const CH = [[62, 66, 69, 74], [61, 64, 69, 73], [62, 66, 71, 74], [59, 62, 67, 71], [59, 62, 67, 71], [61, 64, 69, 73], [62, 66, 71, 74], [61, 64, 69, 73]];
    const M = MP("0 78 2, 2 81 2, 4 86 4, 8 85 2, 10 86 2, 12 88 4", "0 85 3, 4 81 2, 6 85 2, 8 88 4, 12 86 2, 14 85 2", "0 86 3, 4 83 2, 6 86 2, 8 90 4, 12 88 2, 14 86 2", "0 83 2, 2 86 2, 4 88 2, 6 86 2, 8 83 4, 12 79 2, 14 83 2",
      "0 86 4, 4 83 2, 6 79 2, 8 83 2, 10 86 2, 12 88 4", "0 90 4, 4 88 2, 6 85 2, 8 81 2, 10 85 2, 12 88 4", "0 90 2, 2 88 2, 4 86 4, 8 83 2, 10 86 2, 12 90 4", "0 88 3, 4 85 2, 6 81 2, 8 85 4, 12 88 2, 14 85 2");
    return { bpm: 142, swing: 0, step(S, i, t, sd) {
      const s = i % 16, bar = (i >> 4) % 8, d = S.bus, ch = CH[bar], r = ROOT[bar];
      if (s === 0) strings(d, ch, t, sd * 15.6, 0.014);
      if (s % 4 === 0 || s % 4 === 2 || s % 4 === 3) { const f = mtof(r + (s % 4 === 3 ? 12 : 0)); note({ f, t, dur: sd * 1.5, vol: 0.3, d, type: "triangle", a: 0.005 }); note({ f, t, dur: sd * 1.2, vol: 0.14, d, type: "sawtooth", lp: 700, lpFrom: 1600, a: 0.004 }); }
      if (s % 4 === 0) kick(d, t, 0.74, 150, 50, 0.2);
      if (s === 15 && bar % 2 === 1) kick(d, t, 0.5);
      if (s === 4 || s === 12) { snare(d, t, 0.26, 210); clap(d, t, 0.08); }
      if (bar % 4 === 3 && s >= 12) snare(d, t, 0.07 + (s - 12) * 0.025, 220);
      if (s % 4 === 2) hat(d, t, 0.06, true); else if (s % 2 === 0) hat(d, t, 0.03);
      if (s % 2 === 1) tambo(d, t, 0.02);
      if (s === 0 && bar % 4 === 0) crash(d, t, 0.1);
      if (s % 2 === 0) { const a = [0, 1, 2, 3, 2, 1, 2, 3][(s / 2) % 8]; glock(d, mtof(ch[a] + 24), t, sd * 3, 0.026); }
      playMel(M, bar, s, (m, len) => { horn(d, mtof(m), t, sd * len * 0.93, 0.065); note({ f: mtof(m - 12), t, dur: sd * len * 0.93, vol: 0.02, d, type: "sawtooth", lp: 2000, a: 0.03, hold: true }); if (len >= 3) glock(d, mtof(m + 12), t, 0.7, 0.03); });
    } };
  })(),
  // 4. Haunted Swing: cheeky A-minor swing with harpsichord, spooky organ, walking bass, brushes
  haunted: (() => {
    const CH = [[57, 60, 64], [57, 60, 65], [57, 62, 65], [56, 59, 62, 64], [57, 60, 64], [55, 60, 64], [57, 60, 65], [56, 59, 62, 64]];
    const W = [[45, 47, 48, 52], [41, 43, 45, 48], [38, 41, 45, 41], [40, 44, 47, 46], [45, 48, 52, 48], [48, 52, 55, 52], [41, 45, 48, 45], [40, 44, 47, 46]];
    const M = MP("0 81 1, 1 84 1, 2 88 2, 4 86 2, 6 84 2, 8 81 2, 10 80 2, 12 81 4", "0 77 1, 1 81 1, 2 84 2, 4 83 2, 6 81 2, 8 77 4, 12 79 2, 14 77 2", "0 74 1, 1 77 1, 2 81 2, 4 79 2, 6 77 2, 8 74 2, 10 77 2, 12 81 4", "0 80 2, 2 83 2, 4 86 2, 6 83 2, 8 80 2, 10 83 2, 12 88 2, 14 87 2",
      "0 88 2, 2 86 1, 3 84 1, 4 81 4, 8 84 2, 10 86 2, 12 88 4", "0 84 2, 2 88 2, 4 91 2, 6 88 2, 8 84 4, 12 79 2, 14 84 2", "0 89 2, 2 88 1, 3 87 1, 4 86 2, 6 84 2, 8 81 2, 10 84 2, 12 89 4", "0 88 2, 2 86 2, 4 83 2, 6 80 2, 8 76 2, 10 80 2, 12 83 2, 14 87 2");
    return { bpm: 132, swing: 0, step(S, i, t0, sd) {
      const s = i % 16, bar = (i >> 4) % 8, d = S.bus, ch = CH[bar];
      const t = t0 + (s % 4 === 2 ? sd * 0.62 : 0); // swung eighths
      if (s === 0) { ch.forEach(m => note({ f: mtof(m - 12), t, dur: sd * 15.5, vol: 0.022, d, wave: wave("organ"), lp: 1600, a: 0.12, hold: true, vib: 5, vibD: 14, vibDelay: 0.3 })); }
      if (s % 4 === 0) { const w = W[bar][s / 4]; slap(d, mtof(w + 12), t, sd * 3, 0.2); note({ f: mtof(w), t, dur: sd * 3, vol: 0.22, d, a: 0.01 }); }
      if (s === 4 || s === 12) { ch.forEach(m => note({ f: mtof(m), t, dur: sd * 2, vol: 0.03, d, wave: wave("organ"), lp: 2600, lpFrom: 4200, a: 0.004 })); brush(d, t, 0.14); }
      if (s === 0 || (s === 8 && bar % 2 === 1)) kick(d, t, 0.5, 120, 48, 0.2);
      if (s === 0 || s === 4 || s === 6 || s === 8 || s === 12 || s === 14) ride(d, t, s % 4 === 2 ? 0.03 : 0.04);
      if (s === 4 || s === 12) hat(d, t, 0.035);
      if (s === 10 && bar % 2 === 0) rim(d, t, 0.06);
      if (bar % 4 === 3 && s >= 12 && s % 2 === 0) brush(d, t, 0.05);
      playMel(M, bar, s, (m, len) => harpsi(d, mtof(m), t, sd * len, 0.08));
      if (s === 0 && bar % 4 === 1) glock(d, mtof(CH[bar][2] + 31), t, 1.2, 0.025);
      if (s === 8 && bar === 3) glock(d, mtof(100), t, 1, 0.02);
    } };
  })(),
  // 5. Desert Caravan: E phrygian-dominant funk, flute + brass lead, clavinet, darbuka-style toms
  desert: (() => {
    const ROOT = [40, 41, 40, 45, 45, 43, 41, 40];
    const CH = [[56, 59, 62, 65], [57, 60, 65], [56, 59, 62, 65], [57, 60, 64], [57, 60, 64], [55, 59, 62], [57, 60, 65], [56, 59, 62, 65]];
    const M = MP("0 76 2, 2 80 2, 4 83 3, 8 84 2, 10 83 2, 12 80 2, 14 77 2", "0 77 2, 2 81 2, 4 84 3, 8 86 2, 10 84 2, 12 81 4", "0 83 2, 2 80 2, 4 76 2, 6 80 2, 8 83 4, 12 84 2, 14 83 2", "0 81 3, 4 84 2, 6 88 2, 8 86 2, 10 84 2, 12 81 2, 14 83 2",
      "0 88 3, 4 84 1, 5 86 1, 6 88 2, 8 86 2, 10 84 2, 12 81 4", "0 83 2, 2 86 2, 4 88 2, 6 86 2, 8 83 4, 12 79 2, 14 83 2", "0 84 2, 2 81 2, 4 77 2, 6 81 2, 8 84 4, 12 89 2, 14 88 2", "0 88 2, 2 86 2, 4 84 2, 6 83 2, 8 80 2, 10 83 2, 12 76 4");
    const BP: Record<number, [number, number]> = { 0: [0, 1.5], 3: [12, 1], 5: [0, 1], 7: [7, 1], 8: [0, 1.5], 10: [12, 1], 11: [7, 1], 14: [5, 1] };
    return { bpm: 128, swing: 0.06, step(S, i, t, sd) {
      const s = i % 16, bar = (i >> 4) % 8, d = S.bus, ch = CH[bar];
      const b = BP[s]; if (b) slap(d, mtof(ROOT[bar] + 12 + b[0]), t, sd * b[1], 0.28);
      if (s === 0 || s === 3 || s === 6 || s === 10 || s === 13) ch.slice(0, 3).forEach(m => clav(d, mtof(m), t, sd * 1.1, 0.045));
      if (s === 0 || s === 7 || s === 10) kick(d, t, 0.68, 135, 50, 0.2);
      if (s === 4 || s === 12) { snare(d, t, 0.2, 200); clap(d, t, 0.06); }
      if (s === 3 || s === 11) tom(d, t, 150, 0.18); if (s === 6) tom(d, t, 190, 0.14);
      if (bar % 4 === 3 && s >= 12) tom(d, t, 120 + (s - 12) * 25, 0.2);
      shaker(d, t, s % 4 === 0 ? 0.045 : 0.026); if (s % 4 === 2) tambo(d, t, 0.025);
      playMel(M, bar, s, (m, len) => { flute(d, mtof(m), t, sd * len * 0.92, 0.1); if (bar >= 4) horn(d, mtof(m - 12), t, sd * len * 0.9, 0.03); });
      if (s === 0 && bar % 2 === 0) { note({ f: mtof(ROOT[bar] + 24), t, dur: sd * 6, vol: 0.02, d, type: "triangle", a: 0.02, hold: true, vib: 5, vibD: 10 }); }
    } };
  })(),
  // 6. Volcano Brass Rock: horn stabs trading with a rock-lead, chunky distorted chords, double-time drums (E minor)
  volcano: (() => {
    const ROOT = [40, 36, 43, 38, 40, 36, 38, 35];
    const M = MP("0 83 3, 3 83 1, 4 86 3, 8 88 4, 12 86 2, 14 83 2", "0 84 3, 3 84 1, 4 88 3, 8 86 4, 12 84 2, 14 81 2", "0 86 3, 3 83 1, 4 79 3, 8 83 4, 12 86 2, 14 91 2", "0 90 4, 4 86 2, 6 81 2, 8 78 2, 10 81 2, 12 86 4",
      "0 88 2, 2 91 2, 4 88 2, 6 86 2, 8 83 4, 12 79 2, 14 83 2", "0 88 2, 2 84 2, 4 79 2, 6 84 2, 8 88 4, 12 91 2, 14 88 2", "0 90 2, 2 86 2, 4 81 2, 6 86 2, 8 90 4, 12 86 4", "0 87 2, 2 90 2, 4 87 2, 6 83 2, 8 90 2, 10 87 2, 12 83 4");
    const CH = [[64, 67, 71], [60, 64, 67], [62, 67, 71], [62, 66, 69], [64, 67, 71], [60, 64, 67], [62, 66, 69], [59, 63, 66, 69]];
    const GAL = [0, 3, 4, 6, 8, 11, 12, 14];
    return { bpm: 146, swing: 0,
      setup(S) {
        const c = AC(); const inn = c.createGain(); const sh = c.createWaveShaper(); const cu = new Float32Array(1024); for (let k = 0; k < 1024; k++) { const x = (k / 511.5) - 1; cu[k] = Math.tanh(x * 4); }
        sh.curve = cu; sh.oversample = "2x"; const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3600; const out = c.createGain(); out.gain.value = 0.55;
        inn.connect(sh); sh.connect(lp); lp.connect(out); out.connect(S.bus); S.fx.dist = inn; S.nodes.push(inn, sh, lp, out);
      },
      step(S, i, t, sd) {
        const s = i % 16, bar = (i >> 4) % 8, d = S.bus, r = ROOT[bar] + 12;
        if (GAL.includes(s)) { const dur = sd * (s % 4 === 0 ? 1.6 : 0.8); for (const [o, det] of [[0, -5], [7, 5], [12, 0]]) note({ f: mtof(r + 12 + o), t, dur, vol: 0.05, d: S.fx.dist, type: "sawtooth", det, a: 0.004 }); }
        if (s % 2 === 0) note({ f: mtof(r - 12 + (s % 8 === 6 ? 12 : 0)), t, dur: sd * 1.5, vol: 0.3, d, type: "triangle", a: 0.004 });
        if (s === 0 || s === 8 || (bar % 2 === 1 && s === 10) || s === 3 || s === 6 || s === 11) kick(d, t, 0.66, 140, 50, 0.14);
        if (s === 4 || s === 12) snare(d, t, 0.28, 210);
        if (bar % 4 === 3 && s >= 12) snare(d, t, 0.1 + (s - 12) * 0.03, 220);
        hat(d, t, s % 2 === 0 ? 0.04 : 0.02);
        if (s === 0 && bar % 4 === 0) crash(d, t, bar === 0 ? 0.12 : 0.08);
        if (s === 0 || (bar % 4 === 3 && (s === 6 || s === 10)) || s === 8) stab(d, CH[bar], t, sd * 1.4, 0.04);
        playMel(M, bar, s, (m, len) => note({ f: mtof(m), t, dur: sd * len * 0.95, vol: 0.058, d, type: "sawtooth", lp: 4300, lpFrom: 2200, a: 0.015, vib: 5.5, vibD: 22, vibDelay: 0.22, hold: true }));
      } };
  })(),
  // 7. Snowland Bells: sparkling glockenspiel + sleigh bells, bouncy piano / flute melody, winter jazz-fusion (F major)
  snowland: (() => {
    const ROOT = [41, 38, 34, 36, 34, 33, 31, 36];
    const CH = [[57, 60, 64, 67], [57, 60, 65, 69], [58, 62, 65, 69], [58, 64, 67, 70], [57, 62, 65, 69], [55, 60, 64, 67], [58, 62, 65, 69], [58, 64, 67, 70]];
    const M = MP("0 84 2, 2 81 2, 4 84 2, 6 89 3, 10 88 2, 12 84 4", "0 86 2, 2 84 2, 4 81 2, 6 86 3, 10 84 2, 12 81 4", "0 82 2, 2 86 2, 4 89 3, 8 86 2, 10 82 2, 12 86 2, 14 84 2", "0 84 2, 2 88 2, 4 82 2, 6 84 2, 8 79 4, 12 81 2, 14 82 2",
      "0 86 2, 2 89 2, 4 88 2, 6 86 2, 8 89 4, 12 86 2, 14 84 2", "0 88 2, 2 84 2, 4 81 2, 6 84 2, 8 88 4, 12 91 2, 14 88 2", "0 89 2, 2 86 2, 4 82 2, 6 86 2, 8 89 3, 12 91 2, 14 89 2", "0 88 2, 2 84 2, 4 79 2, 6 82 2, 8 84 4, 12 88 2, 14 84 2");
    const BP: Record<number, [number, number]> = { 0: [0, 2], 3: [7, 1], 6: [12, 1], 8: [0, 2], 11: [7, 1.5], 14: [5, 1] };
    return { bpm: 130, swing: 0.06, step(S, i, t, sd) {
      const s = i % 16, bar = (i >> 4) % 8, d = S.bus, ch = CH[bar];
      const b = BP[s]; if (b) { const f = mtof(ROOT[bar] + 12 + b[0]); note({ f, t, dur: sd * b[1], vol: 0.3, d, type: "triangle", a: 0.005 }); note({ f, t, dur: sd * b[1], vol: 0.12, d, type: "sawtooth", lp: 500, lpFrom: 2200, a: 0.004 }); }
      if (s === 0) ch.forEach((m, k) => piano(d, mtof(m), t + k * 0.01, sd * 4, 0.045));
      if (s === 6 || s === 10) ch.slice(1).forEach(m => piano(d, mtof(m), t, sd * 1.5, 0.032));
      if (s === 0 || s === 7 || s === 10) kick(d, t, 0.62, 140, 50, 0.2);
      if (s === 4 || s === 12) snare(d, t, 0.18, 210);
      if (s % 2 === 0) hat(d, t, s % 4 === 2 ? 0.035 : 0.022);
      if (s % 2 === 0) sleigh(d, t, s % 4 === 0 ? 0.018 : 0.012);
      if (s % 4 === 0) glock(d, mtof(ch[(s / 4 + bar) % ch.length] + 24), t, 0.9, 0.03);
      if (bar % 4 === 3 && s >= 12) snare(d, t, 0.05 + (s - 12) * 0.02, 220);
      playMel(M, bar, s, (m, len) => { piano(d, mtof(m), t, sd * len + 0.15, 0.08); if (bar >= 4 || len >= 3) flute(d, mtof(m), t, sd * len * 0.9, 0.04); if (len >= 3) glock(d, mtof(m + 12), t, 0.8, 0.03); });
    } };
  })(),
  // 3D victory stage: trophy brass fanfare, then a celebratory big-band groove (C major)
  podium: (() => {
    const F: Fus = {
      ROOT: [36, 33, 38, 31, 36, 40, 29, 31],
      CH: [[64, 67, 71, 74], [60, 64, 67, 71], [65, 69, 72, 76], [59, 65, 69, 74], [64, 67, 71, 74], [56, 59, 62, 66], [60, 64, 65, 69], [59, 65, 69, 74]],
      M: MP("0 84 2, 2 88 2, 4 91 3, 8 88 2, 10 84 2, 12 88 4", "0 81 2, 2 84 2, 4 88 3, 8 84 2, 10 81 2, 12 84 4", "0 86 2, 2 89 2, 4 89 3, 8 86 2, 10 81 2, 12 86 4", "0 83 2, 2 86 2, 4 89 3, 8 86 2, 10 83 2, 12 79 4",
        "0 84 2, 2 88 2, 4 91 3, 8 91 2, 10 88 2, 12 84 4", "0 83 2, 2 80 2, 4 83 2, 6 86 2, 8 88 4, 12 86 2, 14 83 2", "0 89 2, 2 84 2, 4 81 2, 6 84 2, 8 89 4, 12 88 2, 14 84 2", "0 86 2, 2 83 2, 4 79 2, 6 83 2, 8 86 4, 12 91 4"),
      lead: (d, f, t, dur) => { horn(d, f, t, dur, 0.07); glock(d, f * 2, t, 0.5, 0.02); }, lv: 1, stabs: true,
    };
    const chordAt = (d: AudioNode, ns: number[], t: number, dur: number, vol: number) => ns.forEach(m => brass(d, mtof(m), t, dur, vol));
    return { bpm: 132, swing: 0.05, step(S, i, t, sd) {
      const d = S.bus;
      if (i < 32) {
        const s = i % 16, bar = i >> 4;
        if (bar === 0) {
          if (s === 0 || s === 3 || s === 6) chordAt(d, [64, 67, 72], t, sd * 2, 0.06);
          if (s === 8) chordAt(d, [60, 67, 72, 76], t, sd * 8, 0.07);
          if (s >= 12) snare(d, t, 0.1 + 0.05 * (s - 12), 220);
          if (s === 0) crash(d, t, 0.12);
          if (s === 0 || s === 8) kick(d, t, 0.8);
        } else {
          if (s === 0) chordAt(d, [62, 67, 71, 74], t, sd * 2, 0.07);
          if (s === 2) chordAt(d, [64, 67, 72, 76], t, sd * 2, 0.07);
          if (s === 4) { chordAt(d, [48, 60, 67, 72, 76, 79], t, sd * 11, 0.075); crash(d, t, 0.16); kick(d, t, 0.9); [88, 91, 96].forEach((m, k) => glock(d, mtof(m), t + k * 0.05, 1.6, 0.05)); }
          if (s === 0) kick(d, t, 0.8);
          if (s >= 8 && s % 2 === 0) hat(d, t, 0.04);
        }
        return;
      }
      fusion(S, i - 32, t, sd, F);
      const s = (i - 32) % 16; if (s % 4 === 0) glock(d, mtof(F.CH[((i - 32) >> 4) % 8][0] + 24), t, 0.8, 0.02);
    } };
  })(),
};

let cur: Sess | null = null;
let timer: number | undefined;
let tempoMul = 1, tempoTarget = 1;
let want: { scene: "menu" | "race" | "podium" | "preview"; genre?: Genre } = { scene: "menu" };
// a saved key from the old style ids (gfunk, reggae, ...) isn't valid any more: fall back cleanly to AUTO
let choice: MusicChoice = (() => { try { const v = localStorage.getItem("ckk.music") as MusicChoice | null; if (v && CHOICES.includes(v)) return v; if (v) localStorage.removeItem("ckk.music"); return "auto"; } catch { return "auto"; } })();
let raceGenre: Genre = "grandprix";
let previewTimer: number | undefined;
const stats = { events: 0, sessions: 0 };
let analyser: AnalyserNode | null = null; let anBuf: Float32Array<ArrayBuffer> | null = null;

function resolveKey(): SceneKey | null {
  if (choice === "off") return null;
  if (want.scene === "menu") return "menu";
  if (want.scene === "podium") return "podium";
  if (want.scene === "preview") return want.genre!;
  return choice === "auto" ? raceGenre : choice;
}
function retune(force = false) {
  const c = getCtx(), bus = getMusicBus(); if (!c || !bus) return;
  const key = resolveKey();
  if (!force && ((cur && cur.key === key && !cur.dead) || (!cur && !key))) return;
  if (cur) fadeOut(cur);
  cur = key ? makeSession(key) : null;
  if (timer === undefined) timer = window.setInterval(tick, 40);
}
function makeSession(key: SceneKey): Sess {
  const c = AC(); const bus = c.createGain(); bus.gain.setValueAtTime(0.0001, c.currentTime); bus.gain.linearRampToValueAtTime(1, c.currentTime + 0.35);
  const mb = getMusicBus()!; bus.connect(mb);
  if (!analyser) { analyser = c.createAnalyser(); analyser.fftSize = 1024; mb.connect(analyser); anBuf = new Float32Array(analyser.fftSize); }
  const S: Sess = { key, bus, i: 0, next: c.currentTime + 0.08, nodes: [bus], stops: [], fx: {}, dead: false, last: 0 };
  const G = GENRES[key]; G.setup?.(S, 60 / G.bpm / 4 / tempoMul); stats.sessions++;
  return S;
}
function fadeOut(S: Sess) {
  S.dead = true; const c = AC();
  S.bus.gain.cancelScheduledValues(c.currentTime); S.bus.gain.setValueAtTime(S.bus.gain.value, c.currentTime); S.bus.gain.linearRampToValueAtTime(0.0001, c.currentTime + 0.5);
  setTimeout(() => { S.stops.forEach(o => { try { o.stop(); } catch { /**/ } }); S.nodes.forEach(n => { try { n.disconnect(); } catch { /**/ } }); }, 1100);
}
function tick() {
  const c = getCtx(); if (!c || !cur || c.state !== "running") return;
  const G = GENRES[cur.key];
  if (cur.next < c.currentTime - 0.25) cur.next = c.currentTime + 0.05;
  while (cur.next < c.currentTime + 0.3) {
    tempoMul += (tempoTarget - tempoMul) * 0.3; if (Math.abs(tempoTarget - tempoMul) < 0.002) tempoMul = tempoTarget;
    const sd = 60 / G.bpm / 4 / tempoMul, s = cur.i % 16, t = cur.next + ((s & 1) ? sd * G.swing : 0);
    try { G.step(cur, cur.i, t, sd); } catch { /* never let a bad note stop the music */ }
    cur.i++; cur.next += sd; stats.events++;
  }
}
onAudioReady(() => retune());

// ------------------------------------------------------------------ public API
export function getChoice() { return choice; }
export function setChoice(c: MusicChoice) { choice = c; try { localStorage.setItem("ckk.music", c); } catch { /**/ } clearPreview(); retune(); }
export function cycleChoice(dir = 1): MusicChoice { const n = CHOICES.length; setChoice(CHOICES[(CHOICES.indexOf(choice) + dir + n) % n]); return choice; }
export function setRaceTrack(trackId: string) { raceGenre = TRACK_GENRE[trackId] ?? "grandprix"; }
export function scene(s: "menu" | "race" | "podium", restart = false) {
  clearPreview(); want = { scene: s };
  if (s === "race") { tempoTarget = 1; tempoMul = 1; }
  retune(restart && s !== "menu");
}
/** hear a style from the Setup screen for ~9s, then fall back to the menu groove */
export function preview(g: Genre) {
  clearPreview(); want = { scene: "preview", genre: g }; retune();
  previewTimer = window.setTimeout(() => { previewTimer = undefined; want = { scene: "menu" }; retune(); }, 9000);
}
function clearPreview() { if (previewTimer !== undefined) { clearTimeout(previewTimer); previewTimer = undefined; } }
export function finalLap() {
  tempoTarget = 1.14;
  const c = getCtx(), m = getMusicBus(); if (!c || !m) return; // final-lap jingle follows the music volume
  const t = c.currentTime + 0.02;
  // urgent ascending FINAL LAP brass + bell jingle
  [[67, 0], [72, 0.1], [76, 0.2], [79, 0.3], [84, 0.4]].forEach(([n, dt]) => { brass(m, mtof(n), t + dt, 0.12, 0.06); bell(m, mtof(n + 12), t + dt, 0.5, 0.03, 3.5, 0.9); });
  [72, 76, 79, 84].forEach(n => brass(m, mtof(n), t + 0.56, 0.6, 0.07)); crash(m, t + 0.56, 0.08);
  [91, 96, 100].forEach((n, k) => bell(m, mtof(n), t + 0.56 + k * 0.07, 1.2, 0.04, 3.5, 1.2));
}
export function info() {
  let peak = 0; if (analyser && anBuf) { analyser.getFloatTimeDomainData(anBuf); for (let i = 0; i < anBuf.length; i++) peak = Math.max(peak, Math.abs(anBuf[i])); }
  return { key: cur?.key ?? null, bpm: cur ? +(GENRES[cur.key].bpm * tempoMul).toFixed(1) : 0, tempoMul: +tempoMul.toFixed(3), choice, events: stats.events, sessions: stats.sessions, peak: +peak.toFixed(3), state: getCtx()?.state ?? "none" };
}
