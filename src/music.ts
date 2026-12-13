import { getCtx, getMaster, getMusicBus, onAudioReady } from "./audio";

export type Genre = "gfunk" | "reggae" | "funk" | "chiptune" | "haunted" | "rock" | "trance";
export type SceneKey = Genre | "menu" | "podium";
export type MusicChoice = "auto" | Genre | "off";
export const CHOICES: MusicChoice[] = ["auto", "gfunk", "reggae", "funk", "chiptune", "haunted", "rock", "trance", "off"];
export const LABEL: Record<MusicChoice, string> = { auto: "AUTO", gfunk: "G-Funk", reggae: "Dub Reggae", funk: "Psych Funk", chiptune: "16-Bit Turbo", haunted: "Haunted Trap", rock: "Volcanic Rock", trance: "Crystal Trance", off: "OFF" };
export const ICON: Record<MusicChoice, string> = { auto: "🎵", gfunk: "🎤", reggae: "🌴", funk: "🕺", chiptune: "👾", haunted: "👻", rock: "🎸", trance: "💎", off: "🔇" };
/** signature genre for each track (used by AUTO) */
export const TRACK_GENRE: Record<string, Genre> = {
  cosmic: "gfunk", haze: "gfunk", skyline: "gfunk", beach: "reggae", jungle: "reggae", rainbow: "funk", desert: "funk",
  nexus: "chiptune", graveyard: "haunted", castle: "haunted", volcano: "rock", ice: "trance",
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

const GENRES: Record<SceneKey, Genre_> = {
  // West Coast G-Funk / hip-hop: boom-bap kick, clap, Moog bass, Rhodes, portamento whistle
  gfunk: (() => {
    const CH = [[55, 58, 62, 65, 69], [51, 55, 58, 62, 65], [53, 57, 60, 63, 67], [50, 54, 60, 65, 69]], ROOT = [43, 39, 41, 38];
    const BASS: Record<number, [number, number]> = { 0: [0, 3], 3: [0, 1.5], 6: [7, 1.5], 8: [0, 2], 10: [12, 1.5], 11: [10, 1.5], 14: [5, 1.5] };
    const LEAD: Phrase[] = [[[0, 86, 6], [8, 89, 3], [11, 91, 5]], [[0, 89, 4], [6, 86, 6]], [[2, 84, 4], [8, 86, 3], [11, 89, 2], [13, 86, 3]], [[0, 91, 6], [8, 94, 4], [12, 91, 4]]];
    return { bpm: 100, swing: 0.12, step(S, i, t, sd) {
      const s = i % 16, bar = (i >> 4) % 4, d = S.bus;
      if (s === 0) CH[bar].forEach((m, k) => rhodes(d, mtof(m), t + k * 0.012, sd * 13, 0.085));
      if (s === 10 && bar % 2 === 0) CH[bar].slice(1).forEach(m => rhodes(d, mtof(m), t, sd * 2.5, 0.06));
      const b = BASS[s]; if (b) moog(d, mtof(ROOT[bar] + b[0]), t, sd * b[1], 0.4);
      if (s === 0 || s === 7 || s === 10 || (bar === 3 && s === 14)) kick(d, t, 0.8, 140, 48, 0.3);
      if (s === 4 || s === 12) { snare(d, t, 0.26); clap(d, t, 0.18); }
      if (bar === 3 && s === 15) snare(d, t, 0.09);
      if (s % 2 === 0) hat(d, t, s % 4 === 2 ? 0.05 : 0.032);
      if (s === 14 && bar % 2 === 1) hat(d, t, 0.05, true);
      for (const [st, m, len] of LEAD[bar]) if (st === s) { note({ f: mtof(m), glide: mtof(S.last || m), glideT: 0.11, t, dur: sd * len, vol: 0.055, d, a: 0.03, vib: 5.5, vibD: 18, hold: true }); S.last = m; }
    } };
  })(),
  // lo-fi hip-hop / dub lounge for menus & standings
  menu: (() => {
    const CH = [[50, 53, 57, 60, 64], [53, 59, 64, 69], [55, 59, 62, 64], [55, 59, 60, 64]], ROOT = [38, 31, 36, 33];
    const MEL: Phrase[] = [[[6, 76, 4], [9, 72, 4]], [[2, 74, 4], [8, 71, 4], [12, 69, 4]], [[0, 72, 4], [6, 76, 4], [10, 79, 4]], [[4, 81, 4], [8, 79, 4], [14, 76, 4]]];
    return { bpm: 76, swing: 0.22,
      setup(S) { const c = AC(); const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2300; lp.connect(S.bus); S.fx.lp = lp; S.nodes.push(lp); },
      step(S, i, t, sd) {
        const s = i % 16, bar = (i >> 4) % 4, d = S.bus, lp = S.fx.lp;
        if (s === 0) CH[bar].forEach((m, k) => rhodes(lp, mtof(m), t + k * 0.02, sd * 14, 0.075));
        if (s === 10 && bar % 2 === 1) CH[bar].slice(1).forEach(m => rhodes(lp, mtof(m), t, sd * 3, 0.045));
        if (s === 0) note({ f: mtof(ROOT[bar]), t, dur: sd * 7, vol: 0.45, d, hold: true });
        if (s === 10) note({ f: mtof(ROOT[bar] + (bar % 2 ? 7 : 0)), t, dur: sd * 3, vol: 0.36, d, hold: true });
        if (s === 0 || s === 10 || (bar % 2 === 1 && s === 7)) kick(d, t, 0.62, 120, 44, 0.3);
        if (s === 4 || s === 12) snare(d, t, 0.13, 170);
        if (bar === 3 && s === 15) rim(d, t, 0.1);
        if (s % 2 === 0) hat(d, t, s % 4 === 2 ? 0.02 : 0.013);
        if ((i * 7) % 9 < 1) noise({ t, dur: 0.012, vol: 0.03, d, f: 4500 }); // vinyl crackle
        for (const [st, m, len] of MEL[bar]) if (st === s) note({ f: mtof(m), t, dur: sd * len, vol: 0.1, d: lp, type: "triangle", lp: 1800, lpFrom: 3200 });
      } };
  })(),
  // dub reggae chill
  reggae: (() => {
    const SK = [[57, 60, 64], [62, 65, 69], [57, 60, 64], [56, 59, 64]], ROOT = [33, 38, 33, 40];
    const BASS: Record<number, [number, number]> = { 0: [0, 5], 6: [0, 2], 8: [7, 3], 11: [5, 1.5], 12: [0, 3] };
    const MEL: Phrase[] = [[[0, 69, 6], [8, 72, 4]], [[2, 74, 4], [8, 72, 3], [12, 69, 4]], [[0, 67, 6], [8, 64, 6]], [[0, 68, 3], [4, 71, 3], [8, 72, 8]]];
    return { bpm: 94, swing: 0.06,
      setup(S, sd) {
        const c = AC(); const dl = c.createDelay(1.5); dl.delayTime.value = sd * 3; const fb = c.createGain(); fb.gain.value = 0.42;
        const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1800; const ret = c.createGain(); ret.gain.value = 0.8; const send = c.createGain(); send.gain.value = 0.55;
        send.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(ret); ret.connect(S.bus);
        S.fx.send = send; S.nodes.push(dl, fb, lp, ret, send);
      },
      step(S, i, t, sd) {
        const s = i % 16, bar = (i >> 4) % 4, d = S.bus, send = S.fx.send;
        const b = BASS[s]; if (b) { const f = mtof(ROOT[bar] + b[0]); note({ f, t, dur: sd * b[1], vol: 0.5, d, type: "triangle", a: 0.01, hold: true }); note({ f, t, dur: sd * b[1], vol: 0.35, d, hold: true }); }
        if (s % 4 === 2) SK[bar].forEach(m => { for (const dst of [d, send]) note({ f: mtof(m), t, dur: sd * 1.4, vol: 0.05, d: dst, wave: wave("organ"), lp: 2000, lpFrom: 4200, a: 0.004 }); });
        if (s === 8) { kick(d, t, 0.8, 120, 46, 0.34); rim(d, t, 0.2); }
        if (bar === 3 && s === 15) rim(d, t, 0.12);
        if (s % 2 === 0) hat(d, t, s % 4 === 0 ? 0.03 : 0.04);
        if (s === 14 && bar % 2 === 1) hat(d, t, 0.045, true);
        for (const [st, m, len] of MEL[bar]) if (st === s) for (const dst of [d, send]) note({ f: mtof(m), t, dur: sd * len, vol: 0.075, d: dst, type: "triangle", lp: 2400, a: 0.02, vib: 4.5, vibD: 14, hold: true });
      } };
  })(),
  // psychedelic funk
  funk: (() => {
    const CH = [[52, 56, 59, 62, 66], [52, 56, 59, 62, 66], [57, 61, 64, 67, 71], [59, 63, 66, 69, 73]], ROOT = [40, 40, 45, 47];
    const BASS: Record<number, [number, number]> = { 0: [0, 1.5], 3: [12, 1], 5: [0, 1], 7: [7, 1], 8: [0, 1.5], 10: [12, 1], 11: [10, 1], 14: [7, 1] };
    const STAB = [0, 3, 6, 10, 13];
    const LEAD: Phrase[] = [[], [[14, 74, 2]], [[0, 76, 2], [3, 79, 2], [6, 81, 3], [10, 79, 2], [12, 76, 3]], [[0, 83, 2], [3, 81, 2], [6, 79, 2], [8, 76, 6]]];
    return { bpm: 118, swing: 0.08,
      setup(S) {
        const c = AC(); const w = c.createBiquadFilter(); w.type = "bandpass"; w.Q.value = 3.5; w.frequency.value = 1300; const g = c.createGain(); g.gain.value = 2.4; w.connect(g); g.connect(S.bus);
        const l = c.createOscillator(); l.frequency.value = 1.7; const lg = c.createGain(); lg.gain.value = 900; l.connect(lg); lg.connect(w.frequency); l.start();
        S.fx.wah = w; S.stops.push(l); S.nodes.push(w, g, lg);
      },
      step(S, i, t, sd) {
        const s = i % 16, bar = (i >> 4) % 4, d = S.bus;
        const b = BASS[s]; if (b) { const f = mtof(ROOT[bar] + b[0]); note({ f, t, dur: sd * b[1] * 0.9, vol: 0.34, d, type: "sawtooth", lp: b[0] === 12 ? 1800 : 900, lpFrom: 3500, q: 4 }); note({ f, t, dur: sd * b[1], vol: 0.3, d, type: "square", lp: 700 }); }
        if (STAB.includes(s)) CH[bar].slice(1, 4).forEach(m => note({ f: mtof(m), t, dur: sd * 1.3, vol: 0.075, d: S.fx.wah, type: "sawtooth" }));
        if (s === 0) CH[bar].forEach((m, k) => rhodes(d, mtof(m), t + k * 0.008, sd * 5, 0.04));
        if (s === 0 || s === 7 || s === 10 || (bar === 3 && s === 3)) kick(d, t, 0.75, 135, 50, 0.24);
        if (s === 4 || s === 12) { snare(d, t, 0.26, 200); clap(d, t, 0.1); }
        if (s === 7 || s === 9 || s === 15) snare(d, t, 0.06);
        hat(d, t, s % 4 === 0 ? 0.05 : 0.026);
        if (s === 14) hat(d, t, 0.05, true);
        for (const [st, m, len] of LEAD[bar]) if (st === s) note({ f: mtof(m), t, dur: sd * len * 0.9, vol: 0.06, d, wave: wave("p25"), lp: 3200, vib: 6, vibD: 10 });
      } };
  })(),
  // 16-bit chiptune turbo
  chiptune: (() => {
    const CH = [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]], ROOT = [45, 41, 48, 43];
    const ARP = [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 1, 2, 3];
    const LEAD: Phrase[] = [
      [[0, 76, 2], [2, 76, 1], [3, 79, 1], [4, 81, 3], [8, 79, 2], [10, 76, 2], [12, 74, 2], [14, 76, 2]],
      [[0, 77, 2], [2, 77, 1], [3, 81, 1], [4, 84, 3], [8, 81, 2], [10, 77, 2], [12, 76, 2], [14, 77, 2]],
      [[0, 79, 2], [2, 79, 1], [3, 84, 1], [4, 88, 3], [8, 84, 2], [10, 79, 2], [12, 76, 2], [14, 79, 2]],
      [[0, 79, 2], [2, 83, 2], [4, 86, 3], [8, 83, 2], [10, 79, 2], [12, 83, 2], [14, 86, 2]]];
    return { bpm: 142, swing: 0, step(S, i, t, sd) {
      const s = i % 16, bar = (i >> 4) % 4, d = S.bus, ch = CH[bar];
      const tones = [ch[0], ch[1], ch[2], ch[0] + 12];
      note({ f: mtof(tones[ARP[s]] + 12), t, dur: sd * 0.9, vol: 0.035, d, wave: wave("p125") });
      if (s % 2 === 0) note({ f: mtof(ROOT[bar] + (s % 4 === 2 ? 12 : 0)), t, dur: sd * 1.7, vol: 0.4, d, type: "triangle" });
      for (const [st, m, len] of LEAD[bar]) if (st === s) note({ f: mtof(m), t, dur: sd * len * 0.92, vol: 0.075, d, wave: wave("p25"), vib: 6, vibD: 8, vibDelay: 0.2 });
      if (s === 0 || s === 8 || s === 10) kick(d, t, 0.7, 130, 55, 0.14);
      if (s === 4 || s === 12 || (bar === 3 && s >= 14)) noise({ t, dur: 0.1, vol: 0.1, d, type: "lowpass", f: 7000 });
      if (s % 2 === 0) hat(d, t, 0.03);
    } };
  })(),
  // haunted organ trap
  haunted: (() => {
    const CH = [[57, 60, 64], [56, 59, 64], [53, 57, 60], [56, 59, 64]], ROOT = [33, 40, 41, 40];
    const MEL: Phrase[] = [[[0, 81, 8], [8, 84, 6]], [[0, 83, 6], [8, 80, 4], [12, 81, 4]], [[0, 84, 8], [8, 81, 4], [12, 77, 4]], [[0, 80, 6], [8, 83, 4], [12, 88, 4]]];
    const BELL = [[0, 93], [0, 92], [0, 89], [0, 92]];
    return { bpm: 132, swing: 0, step(S, i, t, sd) {
      const s = i % 16, bar = (i >> 4) % 4, d = S.bus;
      if (s === 0) { CH[bar].forEach(m => note({ f: mtof(m), t, dur: sd * 15.5, vol: 0.05, d, wave: wave("organ"), a: 0.09, hold: true })); note({ f: mtof(CH[bar][0] - 12), t, dur: sd * 15.5, vol: 0.06, d, wave: wave("organ"), a: 0.09, hold: true }); }
      if (s === 0) note({ f: mtof(ROOT[bar]), glide: mtof(ROOT[bar]) * 1.35, glideT: 0.05, t, dur: sd * 8, vol: 0.5, d });
      if (s === 10) note({ f: mtof(ROOT[bar]), glide: mtof(ROOT[bar]) * 1.35, glideT: 0.05, t, dur: sd * 3.5, vol: 0.42, d });
      if (s === 6 && bar % 2 === 1) note({ f: mtof(ROOT[bar] + 12), t, dur: sd * 2, vol: 0.28, d });
      if (s === 0 || s === 10 || (bar % 2 === 1 && s === 6)) kick(d, t, 0.55, 120, 44, 0.2);
      if (s === 8) { snare(d, t, 0.28, 180); clap(d, t, 0.2); }
      hat(d, t, s % 4 === 0 ? 0.045 : 0.03);
      if (bar % 2 === 1 && s >= 12) hat(d, t + sd / 2, 0.03);
      if (bar === 3 && s >= 8 && s % 2 === 0) hat(d, t + sd / 3, 0.025);
      if (s === 6) hat(d, t, 0.05, true);
      for (const [st, m, len] of MEL[bar]) if (st === s) { note({ f: mtof(m), glide: mtof(S.last || m), glideT: 0.14, t, dur: sd * len, vol: 0.07, d, a: 0.06, vib: 6, vibD: 28, hold: true }); S.last = m; }
      if (s === BELL[bar][0]) bell(d, mtof(BELL[bar][1]), t, 1.4, 0.04, 3.5, 1.6);
      if (bar % 2 === 0 && s === 10) bell(d, mtof(CH[bar][2] + 24), t, 1.0, 0.03, 3.5, 1.4);
    } };
  })(),
  // volcanic rock
  rock: (() => {
    const RIFF: Phrase[] = [
      [[0, 0, 3], [3, 0, 1], [4, 0, 1], [6, 0, 1], [8, 3, 3], [11, 3, 1], [12, 0, 1], [14, 0, 1]],
      [[0, 0, 3], [3, 0, 1], [4, 0, 1], [6, 0, 1], [8, 5, 3], [11, 5, 1], [12, 3, 2], [14, 2, 2]],
      [[0, 3, 3], [3, 3, 1], [4, 3, 1], [6, 3, 1], [8, 5, 3], [11, 5, 1], [12, 7, 2], [14, 5, 2]],
      [[0, -2, 3], [3, -2, 1], [4, -2, 1], [6, -2, 1], [8, 0, 3], [11, 0, 1], [12, 3, 1], [14, 5, 1], [15, 7, 1]]];
    const KICK = [0, 2, 6, 8, 10, 11];
    const LEAD: Phrase[] = [[[0, 83, 6], [8, 79, 3], [11, 83, 5]], [[0, 86, 6], [8, 83, 4], [12, 81, 4]], [[0, 88, 8], [8, 86, 4], [12, 83, 4]], [[0, 91, 6], [8, 88, 4], [12, 86, 2], [14, 83, 2]]];
    return { bpm: 138, swing: 0,
      setup(S) {
        const c = AC(); const inn = c.createGain(); const sh = c.createWaveShaper(); const cur = new Float32Array(1024); for (let k = 0; k < 1024; k++) { const x = (k / 511.5) - 1; cur[k] = Math.tanh(x * 5); }
        sh.curve = cur; sh.oversample = "2x"; const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3200; const out = c.createGain(); out.gain.value = 0.5;
        inn.connect(sh); sh.connect(lp); lp.connect(out); out.connect(S.bus); S.fx.dist = inn; S.nodes.push(inn, sh, lp, out);
      },
      step(S, i, t, sd) {
        const s = i % 16, bar = (i >> 4) % 4, d = S.bus;
        for (const [st, m, len] of RIFF[bar]) if (st === s) {
          const r = 40 + m, dur = sd * len * (len >= 3 ? 0.95 : 0.7);
          for (const [o, det] of [[0, -6], [7, 6], [12, 0]]) note({ f: mtof(r + o), t, dur, vol: 0.075, d: S.fx.dist, type: "sawtooth", det, a: 0.004 });
          note({ f: mtof(r - 12), t, dur, vol: 0.32, d, type: "triangle" });
        }
        if (KICK.includes(s) || (bar === 3 && s >= 12)) kick(d, t, 0.72, 140, 50, 0.16);
        if (s === 4 || s === 12) snare(d, t, 0.3, 210);
        if (s === 0 && bar % 2 === 0) crash(d, t, bar === 0 ? 0.12 : 0.07);
        if (s % 2 === 0) hat(d, t, 0.035);
        for (const [st, m, len] of LEAD[bar]) if (st === s) note({ f: mtof(m), t, dur: sd * len, vol: 0.06, d, type: "sawtooth", lp: 4200, a: 0.02, vib: 5.5, vibD: 22, vibDelay: 0.25, hold: true });
      } };
  })(),
  // crystal trance
  trance: (() => {
    const PAD = [[57, 60, 64, 69], [53, 57, 60, 65], [60, 64, 67, 72], [55, 59, 62, 67]], ROOT = [45, 41, 48, 43];
    const SEQ = [0, 1, 2, 3, 2, 1, 2, 3];
    return { bpm: 134, swing: 0,
      setup(S) { const c = AC(); const duck = c.createGain(); duck.connect(S.bus); S.fx.duck = duck; S.nodes.push(duck); },
      step(S, i, t, sd) {
        const s = i % 16, bar = (i >> 4) % 4, d = S.bus, duck = S.fx.duck as GainNode;
        if (s % 4 === 0) { kick(d, t, 0.8, 150, 48, 0.24); duck.gain.setValueAtTime(0.28, t); duck.gain.linearRampToValueAtTime(1, t + sd * 3.4); }
        if (s % 4 === 2) hat(d, t, 0.06, true);
        else if (s % 2 === 1) hat(d, t, 0.018);
        if (s === 4 || s === 12) clap(d, t, 0.14);
        if (s % 4 !== 0) note({ f: mtof(ROOT[bar] + (bar === 3 && s >= 12 && s % 4 === 3 ? 7 : 0)), t, dur: sd * 0.9, vol: 0.2, d: duck, type: "sawtooth", lp: 650, lpFrom: 1400, q: 3 });
        if (s === 0) { const dur = sd * 16; PAD[bar].forEach(m => { for (const det of [-12, 0, 12]) note({ f: mtof(m), t, dur, vol: 0.017, d: duck, type: "sawtooth", det, lp: 1700, a: 0.5, hold: true }); }); }
        if (s % 2 === 0) { const ch = PAD[bar]; bell(d, mtof(ch[SEQ[(s / 2) % 8]] + 12), t, sd * 3.4, 0.05, 3.5, 1.3); }
      } };
  })(),
  // victory fanfare (2 bars) then upbeat celebration groove
  podium: (() => {
    const PG = [[60, 64, 67], [60, 64, 69], [60, 65, 69], [59, 62, 67]], ROOT = [48, 45, 41, 43];
    const chordAt = (d: AudioNode, ns: number[], t: number, dur: number, vol: number) => ns.forEach(m => brass(d, mtof(m), t, dur, vol));
    return { bpm: 120, swing: 0, step(S, i, t, sd) {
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
          if (s === 4) { chordAt(d, [48, 60, 67, 72, 76, 79], t, sd * 11, 0.075); crash(d, t, 0.16); kick(d, t, 0.9); [88, 91, 96].forEach((m, k) => bell(d, mtof(m), t + k * 0.05, 1.6, 0.05, 3.5, 1.6)); }
          if (s === 0) kick(d, t, 0.8);
          if (s >= 8 && s % 2 === 0) hat(d, t, 0.04);
        }
        return;
      }
      const j = i - 32, s = j % 16, bar = (j >> 4) % 4, ch = PG[bar];
      if (s % 4 === 0) kick(d, t, 0.7, 140, 50, 0.22);
      if (s === 4 || s === 12) clap(d, t, 0.2);
      if (s % 4 === 2) hat(d, t, 0.05, true); else if (s % 2 === 1) hat(d, t, 0.022);
      if (s % 2 === 0) moog(d, mtof(ROOT[bar] + (s % 4 === 2 ? 12 : 0)), t, sd * 1.6, 0.3, 1100);
      if (s === 0 || s === 3 || s === 6 || s === 10) ch.forEach(m => brass(d, mtof(m), t, sd * 1.5, 0.04));
      if (s % 2 === 0) bell(d, mtof(ch[[0, 1, 2, 1][(s / 2) % 4]] + 24), t, sd * 2.6, 0.04, 3.5, 1.3);
    } };
  })(),
};

let cur: Sess | null = null;
let timer: number | undefined;
let tempoMul = 1, tempoTarget = 1;
let want: { scene: "menu" | "race" | "podium" | "preview"; genre?: Genre } = { scene: "menu" };
let choice: MusicChoice = (() => { try { const v = localStorage.getItem("ckk.music") as MusicChoice | null; return v && CHOICES.includes(v) ? v : "auto"; } catch { return "auto"; } })();
let raceGenre: Genre = "gfunk";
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
export function setRaceTrack(trackId: string) { raceGenre = TRACK_GENRE[trackId] ?? "gfunk"; }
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
  tempoTarget = 1.13;
  const c = getCtx(), m = getMaster(); if (!c || !m) return;
  const t = c.currentTime + 0.02;
  [[67, 0], [72, 0.1], [76, 0.2], [79, 0.3]].forEach(([n, dt]) => brass(m, mtof(n), t + dt, 0.12, 0.06));
  [72, 76, 79, 84].forEach(n => brass(m, mtof(n), t + 0.42, 0.55, 0.07)); crash(m, t + 0.42, 0.08);
}
export function info() {
  let peak = 0; if (analyser && anBuf) { analyser.getFloatTimeDomainData(anBuf); for (let i = 0; i < anBuf.length; i++) peak = Math.max(peak, Math.abs(anBuf[i])); }
  return { key: cur?.key ?? null, bpm: cur ? +(GENRES[cur.key].bpm * tempoMul).toFixed(1) : 0, tempoMul: +tempoMul.toFixed(3), choice, events: stats.events, sessions: stats.sessions, peak: +peak.toFixed(3), state: getCtx()?.state ?? "none" };
}
