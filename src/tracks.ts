export interface Theme {
  sky: { bot: number; hor: number; top: number; n1: number; n2: number; n3: number; sun1: number; sun2: number; sunOn: number; nebBelow: number; stars: number; sunDir: [number, number, number] };
  fog: number; fogDensity: number; hemi: [number, number]; exposure: number;
  road: { base: string; grid: string; stripe: string; edge: string; rainbow?: boolean };
  curbs: number[]; curbPulse: "none" | "gold" | "rainbow";
  rails: [number, number]; railGrad: [string, string, string];
  ground: { kind: "checker" | "grid" | "jungle" | "none"; colors: string[] };
  scenery: { palms: number; shrooms: number; pillars: number; leaves: number; ferns: number; crystals: number; dabs: number; density: number };
  shroomScale: number; palmCols: number[]; capCols: number[]; pillarCols: number[];
  arches?: boolean; supports?: boolean;
}
export interface TrackDef {
  id: string; name: string; tag: string; vibe: string; accent: string; laps: number;
  halfW: number; scale: number; yScale: number; yOffset: number;
  cp: [number, number, number][];   // x, z, y
  pads: [number, number][];         // [fraction, lateral offset]
  items: number[];                  // fractions
  theme: Theme;
}

export const TRACKS: TrackDef[] = [
  {
    id: "cosmic", name: "Cosmic Kush Circuit", tag: "CLASSIC", vibe: "Balanced neon cosmos: hills, sweepers, a hairpin & a chicane", accent: "#39ff14", laps: 3,
    halfW: 12, scale: 1.35, yScale: 1.1, yOffset: 0,
    cp: [[0, 0, 0], [0, -150, 3], [30, -260, 14], [110, -320, 8], [200, -300, 2], [250, -230, 6], [240, -150, 16],
      [205, -100, 9], [240, -55, 5], [205, -10, 2], [220, 50, 0], [280, 110, 6],
      [330, 150, 10], [335, 205, 12], [285, 225, 10], [235, 185, 6], [180, 160, 2],
      [120, 205, -3], [40, 235, 4], [-40, 205, 10], [-75, 150, 6], [-45, 100, 2], [0, 60, 0]],
    pads: [[0.05, 0], [0.235, -5], [0.33, 5], [0.5, 0], [0.62, -6], [0.74, 4], [0.9, -4]],
    items: [0.115, 0.37, 0.585, 0.81],
    theme: {
      sky: { bot: 0x1f0033, hor: 0x8c0d73, top: 0x08001f, n1: 0x00e6ff, n2: 0xff1ad9, n3: 0x66ff1a, sun1: 0xff2699, sun2: 0xfff233, sunOn: 1, nebBelow: 0, stars: 0.997, sunDir: [0.3, 0.12, -1] },
      fog: 0x2a0838, fogDensity: 0.0026, hemi: [0xff77ff, 0x2200aa], exposure: 1.15,
      road: { base: "#1a1426", grid: "rgba(160,60,255,0.18)", stripe: "#ff2bd6", edge: "#00f0ff" },
      curbs: [0x39ff14, 0xff2bd6, 0x00f0ff], curbPulse: "none", rails: [0x00f0ff, 0xff2bd6],
      railGrad: ["rgba(255,43,214,0.9)", "rgba(0,240,255,0.25)", "rgba(57,255,20,0.8)"],
      ground: { kind: "checker", colors: ["#3a0a5a", "#0a3a4a", "#1a4a0a", "#4a0a3a"] },
      scenery: { palms: 38, shrooms: 34, pillars: 14, leaves: 14, ferns: 0, crystals: 0, dabs: 0, density: 9 },
      shroomScale: 1, palmCols: [0x39ff14, 0x00f0ff, 0xff2bd6, 0xb6ff00], capCols: [0xff2bd6, 0xff6a00, 0x00f0ff, 0xb026ff, 0x39ff14, 0xffe600], pillarCols: [0x00f0ff, 0xff2bd6, 0xb6ff00, 0x39ff14],
      supports: true,
    },
  },
  {
    id: "haze", name: "Purple Haze Speedway", tag: "FAST", vibe: "Synthwave skyway: blazing straights, laser arches, high-speed sweepers", accent: "#c04bff", laps: 3,
    halfW: 14, scale: 1.25, yScale: 1.2, yOffset: 4,
    cp: [[0, 0, 0], [0, -200, 4], [0, -400, 12], [50, -520, 20], [180, -580, 24], [310, -530, 16], [370, -410, 8],
      [380, -280, 14], [350, -150, 22], [365, -20, 10], [340, 120, 4], [250, 220, 2], [120, 250, 8], [20, 200, 6], [-15, 100, 2]],
    pads: [[0.03, 0], [0.12, -6], [0.12, 6], [0.3, 0], [0.42, -5], [0.52, 5], [0.62, 0], [0.75, -6], [0.86, 6], [0.95, 0]],
    items: [0.09, 0.36, 0.57, 0.8],
    theme: {
      sky: { bot: 0x14002b, hor: 0xff2bd6, top: 0x0a0033, n1: 0x8a2bff, n2: 0x00f0ff, n3: 0xff4fe0, sun1: 0xff1a8c, sun2: 0xffb300, sunOn: 1, nebBelow: 0, stars: 0.996, sunDir: [0, 0.08, -1] },
      fog: 0x3a0a5e, fogDensity: 0.0019, hemi: [0xd070ff, 0x0030aa], exposure: 1.2,
      road: { base: "#140c22", grid: "rgba(255,43,214,0.22)", stripe: "#00f0ff", edge: "#ff2bd6" },
      curbs: [0xff2bd6, 0x8a2bff, 0x00f0ff], curbPulse: "none", rails: [0xff2bd6, 0x00f0ff],
      railGrad: ["rgba(0,240,255,0.95)", "rgba(138,43,255,0.3)", "rgba(255,43,214,0.85)"],
      ground: { kind: "grid", colors: ["#12002a", "#ff2bd6", "#00f0ff"] },
      scenery: { palms: 60, shrooms: 6, pillars: 22, leaves: 12, ferns: 0, crystals: 0, dabs: 0, density: 8 },
      shroomScale: 1, palmCols: [0xff2bd6, 0x00f0ff, 0x8a2bff, 0xff9cf2], capCols: [0xff2bd6, 0x8a2bff, 0x00f0ff], pillarCols: [0xff2bd6, 0x00f0ff, 0x8a2bff, 0xffffff],
      arches: true, supports: true,
    },
  },
  {
    id: "jungle", name: "Emerald Jungle Drift", tag: "TECHNICAL", vibe: "Bioluminescent rainforest: S-curves, double hairpin, drift heaven", accent: "#19e68c", laps: 3,
    halfW: 12, scale: 1.35, yScale: 1.1, yOffset: 0,
    cp: [[0, 0, 0], [0, -100, 3], [-35, -165, 7], [5, -225, 11], [-30, -290, 6], [10, -350, 2],
      [70, -375, 4], [115, -345, 8], [105, -285, 12], [90, -220, 9], [120, -160, 5], [175, -150, 3],
      [215, -190, 6], [210, -250, 10], [250, -290, 8], [300, -270, 5], [305, -200, 3], [280, -120, 6],
      [300, -40, 9], [260, 30, 5], [180, 60, 2], [100, 40, 6], [40, 65, 3], [0, 60, 0]],
    pads: [[0.04, 0], [0.2, 4], [0.38, -4], [0.55, 0], [0.72, 5], [0.88, -4]],
    items: [0.11, 0.33, 0.6, 0.83],
    theme: {
      sky: { bot: 0x001a0d, hor: 0x1f8a3a, top: 0x001408, n1: 0x19ff8c, n2: 0xffd21a, n3: 0x00ffd0, sun1: 0x80ff40, sun2: 0xfff2a0, sunOn: 0, nebBelow: 0, stars: 0.998, sunDir: [0.4, 0.3, -1] },
      fog: 0x0b3a1c, fogDensity: 0.0052, hemi: [0x8affb0, 0x1a3300], exposure: 1.25,
      road: { base: "#10180f", grid: "rgba(40,255,140,0.14)", stripe: "#ffd21a", edge: "#19ff8c" },
      curbs: [0xffd21a, 0x19ff8c, 0xffd21a, 0x0a8a3a], curbPulse: "gold", rails: [0x19ff8c, 0xffd21a],
      railGrad: ["rgba(255,210,26,0.9)", "rgba(25,255,140,0.25)", "rgba(0,255,208,0.8)"],
      ground: { kind: "jungle", colors: ["#06240f", "#0b3a14", "#123d0a", "#0a2a1f"] },
      scenery: { palms: 10, shrooms: 34, pillars: 0, leaves: 10, ferns: 34, crystals: 18, dabs: 0, density: 6 },
      shroomScale: 2.0, palmCols: [0x19ff8c, 0xb6ff00], capCols: [0xff2bd6, 0x00f0ff, 0xffd21a, 0xb026ff, 0x19ff8c, 0xff6a00], pillarCols: [0x19ff8c, 0xffd21a],
      supports: true,
    },
  },
  {
    id: "rainbow", name: "Rainbow Dab Highway", tag: "EXPERT", vibe: "Floating cosmic rainbow road: roller-coaster drops, tight chicanes, no rails below", accent: "#ffb020", laps: 3,
    halfW: 11.5, scale: 1.35, yScale: 1.0, yOffset: 60,
    cp: [[0, 0, 0], [0, -120, 10], [10, -200, 35], [40, -260, 45], [90, -280, 25], [150, -260, 0], [170, -200, -5],
      [150, -160, 2], [172, -120, 6], [150, -80, 2], [168, -35, -2], [230, 0, 10], [290, -30, 30], [330, -90, 40],
      [380, -60, 20], [390, 20, -5], [350, 90, -12], [280, 120, 0], [200, 100, 15], [130, 140, 25], [60, 130, 10], [10, 80, 2]],
    pads: [[0.04, 0], [0.16, -4], [0.3, 4], [0.47, 0], [0.6, -4], [0.72, 4], [0.86, 0]],
    items: [0.1, 0.36, 0.56, 0.79],
    theme: {
      sky: { bot: 0x05000f, hor: 0x1a0a3a, top: 0x000005, n1: 0x2b5cff, n2: 0xff2bd6, n3: 0xffb020, sun1: 0xff2699, sun2: 0xfff233, sunOn: 0, nebBelow: 1, stars: 0.993, sunDir: [0.3, 0.2, -1] },
      fog: 0x0a0420, fogDensity: 0.0012, hemi: [0xffffff, 0x4020ff], exposure: 1.2,
      road: { base: "#0d0a1a", grid: "rgba(255,255,255,0.08)", stripe: "#ffffff", edge: "#ffffff", rainbow: true },
      curbs: [0xff0040, 0xff8800, 0xffee00, 0x33ff33, 0x00ccff, 0x8a2bff], curbPulse: "rainbow", rails: [0xff2bd6, 0x00f0ff],
      railGrad: ["rgba(255,255,255,0.9)", "rgba(120,80,255,0.3)", "rgba(255,176,32,0.8)"],
      ground: { kind: "none", colors: [] },
      scenery: { palms: 0, shrooms: 0, pillars: 0, leaves: 30, ferns: 0, crystals: 0, dabs: 70, density: 7 },
      shroomScale: 1, palmCols: [0xffffff], capCols: [0xffffff], pillarCols: [0xffb020],
      supports: false,
    },
  },
];

export interface RaceClass { id: "50" | "100" | "150"; label: string; nick: string; speed: number; accel: number; turn: number; aiSkill: [number, number]; aiItemDelay: [number, number]; rubber: [number, number]; corner: number; }
export const CLASSES: RaceClass[] = [
  { id: "50", label: "50cc", nick: "CHILL", speed: 0.8, accel: 0.8, turn: 0.95, aiSkill: [0.84, 0.9], aiItemDelay: [3, 7], rubber: [-0.1, 0.06], corner: 1.0 },
  { id: "100", label: "100cc", nick: "BLAZED", speed: 1.0, accel: 1.0, turn: 1.0, aiSkill: [0.92, 0.98], aiItemDelay: [1, 5], rubber: [-0.08, 0.12], corner: 1.1 },
  { id: "150", label: "150cc", nick: "COSMIC", speed: 1.22, accel: 1.25, turn: 1.14, aiSkill: [0.97, 1.02], aiItemDelay: [0.5, 2.5], rubber: [-0.05, 0.15], corner: 1.18 },
];
