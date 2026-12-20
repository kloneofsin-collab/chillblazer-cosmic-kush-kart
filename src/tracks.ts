export interface Theme {
  sky: { bot: number; hor: number; top: number; n1: number; n2: number; n3: number; sun1: number; sun2: number; sunOn: number; nebBelow: number; stars: number; sunDir: [number, number, number] };
  fog: number; fogDensity: number; hemi: [number, number]; exposure: number;
  road: { base: string; grid: string; stripe: string; edge: string; rainbow?: boolean; dirt?: "clay" | "mud" | "forest" | "haunted" };
  dustColor?: number;
  curbs: number[]; curbPulse: "none" | "gold" | "rainbow";
  rails: [number, number]; railGrad: [string, string, string];
  ground: { kind: "checker" | "grid" | "city" | "jungle" | "blobs" | "none"; colors: string[]; hues?: number[] };
  groundSpeed?: number;
  scenery: { palms: number; shrooms: number; pillars: number; leaves: number; ferns: number; crystals: number; dabs: number; towers?: number; orbs?: number; cacti?: number; density: number };
  shroomScale: number; palmCols: number[]; capCols: number[]; pillarCols: number[];
  arches?: boolean; supports?: boolean;
  archStyle?: "half" | "ring"; archCols?: number[];
  crystalCol?: number; crystalEmissive?: number; orbCols?: number[]; cactusCols?: number[];
  towerCols?: number[]; towerSize?: [number, number, number, number]; towerTex?: "windows" | "stone" | "plain"; towerGround?: boolean;
}
export interface TrackDef {
  id: string; name: string; tag: string; vibe: string; accent: string; laps: number;
  halfW: number; scale: number; yScale: number; yOffset: number;
  cp: [number, number, number][];   // x, z, y
  pads: [number, number][];         // [fraction, lateral offset]
  items: number[];                  // fractions
  jumps?: { frac: number; d?: number; halfW?: number; len?: number; height?: number; power?: number }[];
  crossers?: { frac: number; kind: "jackalope" | "frog" | "fox" | "wisp"; speed?: number; phase?: number }[];
  burrows?: { frac: number; d: number; kind: "gopher" | "toad" | "critter"; period?: number; phase?: number }[];
  hollowTrees?: { frac: number; len?: number }[];
  livingTrees?: { frac: number; side: -1 | 1; period?: number; phase?: number }[];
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
    id: "haze", name: "Purple Haze Speedway", tag: "FAST", vibe: "Neon skyway: blazing straights, laser arches, high-speed sweepers", accent: "#c04bff", laps: 3,
    halfW: 14, scale: 1.25, yScale: 1.2, yOffset: 4,
    cp: [[0, 0, 0], [0, -200, 4], [0, -400, 12], [50, -520, 20], [180, -580, 24], [310, -530, 16], [370, -410, 8],
      [380, -280, 14], [350, -150, 22], [365, -20, 10], [340, 120, 4], [250, 220, 2], [120, 250, 8], [20, 200, 6], [-15, 100, 2]],
    pads: [[0.03, 0], [0.12, -6], [0.12, 6], [0.3, 0], [0.42, -5], [0.52, 5], [0.62, 0], [0.75, -6], [0.86, 6], [0.95, 0]],
    items: [0.09, 0.36, 0.57, 0.8],
    theme: {
      sky: { bot: 0x09071c, hor: 0x432371, top: 0x050414, n1: 0x7b4dff, n2: 0x00d9ff, n3: 0xff9f59, sun1: 0xff6e4a, sun2: 0xffe08a, sunOn: 1, nebBelow: 0, stars: 0.992, sunDir: [0.15, 0.14, -1] },
      fog: 0x161030, fogDensity: 0.00135, hemi: [0xb7a6ff, 0x18254d], exposure: 1.18,
      road: { base: "#140c22", grid: "rgba(0,217,255,0.18)", stripe: "#00f0ff", edge: "#c04bff" },
      curbs: [0xc04bff, 0x5c3aff, 0x00f0ff], curbPulse: "none", rails: [0xc04bff, 0x00f0ff],
      railGrad: ["rgba(0,240,255,0.92)", "rgba(123,77,255,0.32)", "rgba(192,75,255,0.82)"],
      ground: { kind: "city", colors: ["#0b0a1a", "#17142e", "#00d4ff", "#ffb347"] }, groundSpeed: 0,
      scenery: { palms: 14, shrooms: 0, pillars: 0, leaves: 10, ferns: 0, crystals: 0, dabs: 0, density: 8 },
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

  // ================= CUP 2: NEON HAZE CUP =================
  {
    id: "beach", name: "Sunset Bong Beach", tag: "COASTAL CHILL", vibe: "Neon sunset beachfront: breezy curves over a glowing turquoise ocean", accent: "#ff8a3d", laps: 3,
    halfW: 13, scale: 1.35, yScale: 1.0, yOffset: 2,
    cp: [[0, 0, 0], [0, -130, 2], [20, -230, 4], [80, -290, 3], [170, -300, 1], [250, -260, 2], [290, -180, 5], [270, -100, 3], [300, -20, 1],
      [330, 70, 2], [300, 160, 4], [220, 200, 2], [140, 170, 0], [70, 200, 3], [0, 170, 2], [-30, 100, 1], [0, 50, 0]],
    pads: [[0.04, 0], [0.18, -5], [0.32, 5], [0.5, 0], [0.66, -5], [0.82, 5]],
    items: [0.11, 0.36, 0.58, 0.8],
    theme: {
      sky: { bot: 0x2a0a30, hor: 0xff7a3d, top: 0x3a1060, n1: 0xff9a5a, n2: 0xff4fa0, n3: 0x40e0d0, sun1: 0xff3d7a, sun2: 0xffd23d, sunOn: 1, nebBelow: 0, stars: 0.999, sunDir: [-0.2, 0.06, -1] },
      fog: 0x6a2a50, fogDensity: 0.0022, hemi: [0xffb080, 0x10a0a0], exposure: 1.2,
      road: { base: "#2a1a2a", grid: "rgba(255,160,90,0.16)", stripe: "#ffd23d", edge: "#40e0d0" },
      curbs: [0xff7a3d, 0x40e0d0, 0xff4fa0], curbPulse: "none", rails: [0x40e0d0, 0xff7a3d],
      railGrad: ["rgba(255,210,61,0.9)", "rgba(255,79,160,0.3)", "rgba(64,224,208,0.85)"],
      ground: { kind: "blobs", colors: ["#04505a", "#066a70", "#03424e", "#08787a"], hues: [175, 185, 195] },
      groundSpeed: 0.5,
      scenery: { palms: 60, shrooms: 0, pillars: 24, leaves: 8, ferns: 0, crystals: 0, dabs: 0, orbs: 10, density: 8 },
      shroomScale: 1, palmCols: [0x40e0d0, 0xff7a3d, 0xff4fa0, 0xffd23d], capCols: [0xffffff], pillarCols: [0xffd23d, 0xff4fa0, 0x40e0d0],
      orbCols: [0xffd23d, 0xff7a3d], supports: true,
    },
  },
  {
    id: "skyline", name: "Sativa Skyline Run", tag: "CITY SPEED", vibe: "Cyberpunk rooftop highway above a neon city: long straights, extra boosts", accent: "#ffee00", laps: 3,
    halfW: 14, scale: 1.2, yScale: 1.2, yOffset: 30,
    cp: [[0, 0, 0], [0, -250, 4], [10, -450, 10], [70, -560, 14], [190, -590, 12], [300, -540, 8], [340, -430, 4], [340, -250, 10], [380, -120, 16],
      [460, -60, 12], [540, -90, 6], [600, -20, 4], [590, 100, 8], [500, 170, 12], [350, 180, 6], [200, 200, 2], [80, 170, 4], [10, 100, 2]],
    pads: [[0.03, 0], [0.1, -6], [0.1, 6], [0.24, 0], [0.36, -6], [0.46, 6], [0.56, 0], [0.68, -6], [0.78, 6], [0.9, 0]],
    items: [0.07, 0.31, 0.6, 0.84],
    theme: {
      sky: { bot: 0x050018, hor: 0x00b8ff, top: 0x020010, n1: 0x00f0ff, n2: 0xffee00, n3: 0xff2bd6, sun1: 0xff2bd6, sun2: 0xffee00, sunOn: 0, nebBelow: 0, stars: 0.996, sunDir: [0, 0.1, -1] },
      fog: 0x0a1030, fogDensity: 0.0016, hemi: [0x80e0ff, 0x302000], exposure: 1.2,
      road: { base: "#0e0e18", grid: "rgba(0,240,255,0.18)", stripe: "#ffee00", edge: "#00f0ff" },
      curbs: [0xffee00, 0x00f0ff], curbPulse: "none", rails: [0x00f0ff, 0xffee00],
      railGrad: ["rgba(255,238,0,0.9)", "rgba(0,240,255,0.3)", "rgba(255,43,214,0.7)"],
      ground: { kind: "grid", colors: ["#05061a", "#00f0ff", "#ffee00"] },
      scenery: { palms: 0, shrooms: 0, pillars: 6, leaves: 4, ferns: 0, crystals: 0, dabs: 0, towers: 60, density: 6 },
      shroomScale: 1, palmCols: [0xffffff], capCols: [0xffffff], pillarCols: [0x00f0ff, 0xffee00],
      towerCols: [0x00f0ff, 0xffee00, 0xff2bd6, 0x8a2bff], towerSize: [12, 26, 50, 150], towerTex: "windows", towerGround: true, supports: true,
    },
  },
  {
    id: "ice", name: "Indica Ice Caverns", tag: "FROST DRIFT", vibe: "Glacial crystal cavern: smooth downhill drift sweeps in icy blue mist", accent: "#7fe8ff", laps: 3,
    halfW: 12.5, scale: 1.35, yScale: 1.0, yOffset: 0,
    cp: [[0, 0, 30], [0, -120, 24], [-40, -220, 18], [-10, -310, 12], [70, -350, 8], [150, -320, 5], [180, -240, 3], [140, -170, 0], [150, -90, 2],
      [220, -60, 6], [290, -100, 10], [340, -40, 14], [320, 60, 20], [240, 110, 26], [150, 90, 30], [80, 140, 34], [20, 110, 32], [0, 60, 31]],
    pads: [[0.04, 0], [0.2, 4], [0.37, -4], [0.55, 0], [0.7, 5], [0.86, -4]],
    items: [0.12, 0.33, 0.6, 0.8],
    theme: {
      sky: { bot: 0x020818, hor: 0x2a5a9a, top: 0x050a20, n1: 0x7fe8ff, n2: 0xa070ff, n3: 0xffffff, sun1: 0xa0f0ff, sun2: 0xffffff, sunOn: 0, nebBelow: 0, stars: 0.998, sunDir: [0, 0.3, -1] },
      fog: 0x1a3a6a, fogDensity: 0.0042, hemi: [0xc0f0ff, 0x4020a0], exposure: 1.2,
      road: { base: "#1a2236", grid: "rgba(160,230,255,0.18)", stripe: "#a070ff", edge: "#7fe8ff" },
      curbs: [0xffffff, 0x7fe8ff, 0xa070ff], curbPulse: "none", rails: [0x7fe8ff, 0xa070ff],
      railGrad: ["rgba(255,255,255,0.9)", "rgba(127,232,255,0.3)", "rgba(160,112,255,0.8)"],
      ground: { kind: "blobs", colors: ["#0a1a3a", "#12264a", "#0e1e44", "#182a52"], hues: [190, 200, 260] },
      scenery: { palms: 0, shrooms: 0, pillars: 0, leaves: 4, ferns: 0, crystals: 50, dabs: 0, orbs: 8, density: 6 },
      shroomScale: 1, palmCols: [0xffffff], capCols: [0xffffff], pillarCols: [0x7fe8ff],
      crystalCol: 0x9ae8ff, orbCols: [0xffffff, 0x7fe8ff], arches: true, archCols: [0x9ae8ff, 0xa070ff, 0xffffff], supports: true,
    },
  },
  {
    id: "volcano", name: "Blunt Volcano Ridge", tag: "VOLCANIC HEAT", vibe: "Lava canyon: steep volcanic climbs & drops over glowing magma", accent: "#ff4a1a", laps: 3,
    halfW: 12, scale: 1.35, yScale: 1.0, yOffset: 10,
    cp: [[0, 0, 10], [0, -110, 20], [20, -200, 38], [80, -250, 46], [150, -230, 34], [170, -160, 16], [130, -100, 6], [160, -40, 10], [230, -30, 28],
      [290, -80, 42], [350, -50, 38], [370, 30, 20], [320, 100, 8], [230, 120, 18], [150, 150, 28], [70, 140, 22], [20, 90, 12]],
    pads: [[0.04, 0], [0.15, -4], [0.3, 4], [0.45, 0], [0.6, -4], [0.75, 4], [0.9, 0]],
    items: [0.1, 0.36, 0.56, 0.8],
    theme: {
      sky: { bot: 0x1a0000, hor: 0xff3a0a, top: 0x120008, n1: 0xff5a00, n2: 0xff2b8a, n3: 0xffd000, sun1: 0xff2b00, sun2: 0xffa000, sunOn: 1, nebBelow: 0, stars: 0.998, sunDir: [0.4, 0.18, -1] },
      fog: 0x4a0a08, fogDensity: 0.0028, hemi: [0xff9060, 0x400010], exposure: 1.15,
      road: { base: "#1a0e0e", grid: "rgba(255,90,0,0.18)", stripe: "#ffd000", edge: "#ff3a0a" },
      curbs: [0xff3a0a, 0xffd000, 0xff2b8a], curbPulse: "gold", rails: [0xff5a00, 0xff2b8a],
      railGrad: ["rgba(255,208,0,0.9)", "rgba(255,58,10,0.35)", "rgba(255,43,138,0.8)"],
      ground: { kind: "blobs", colors: ["#3a0500", "#5a0a00", "#2a0200", "#4a0800"], hues: [10, 25, 40] },
      groundSpeed: 0.25,
      scenery: { palms: 0, shrooms: 0, pillars: 8, leaves: 0, ferns: 0, crystals: 44, dabs: 0, orbs: 22, density: 6 },
      shroomScale: 1, palmCols: [0xffffff], capCols: [0xffffff], pillarCols: [0xff5a00, 0xffd000],
      crystalCol: 0x1a0a14, crystalEmissive: 0x5a0a00, orbCols: [0xff5a00, 0xffd000, 0xff2b00], supports: true,
    },
  },
  // ================= CUP 3: ASTRAL TOKER CUP =================
  {
    id: "castle", name: "Kush Castle Ramparts", tag: "FORTRESS", vibe: "Floating gothic battlements: tight 90° corners & hairpins by torchlight", accent: "#e8c040", laps: 3,
    halfW: 12, scale: 1.35, yScale: 1.0, yOffset: 40,
    cp: [[0, 0, 0], [0, -140, 0], [10, -175, 1], [40, -190, 2], [120, -190, 4], [150, -175, 4], [160, -145, 4], [160, -90, 3], [170, -60, 2], [200, -50, 2],
      [230, -60, 2], [240, -90, 3], [240, -160, 6], [255, -190, 7], [285, -200, 7], [315, -190, 6], [330, -160, 5], [330, 40, 2], [315, 75, 2], [285, 90, 2],
      [200, 90, 1], [40, 90, 0], [10, 80, 0], [0, 50, 0]],
    pads: [[0.04, 0], [0.2, -4], [0.36, 4], [0.55, 0], [0.7, -4], [0.86, 4]],
    items: [0.1, 0.32, 0.6, 0.8],
    theme: {
      sky: { bot: 0x0a0414, hor: 0x3a1a5a, top: 0x05020c, n1: 0x6a2aaa, n2: 0x19a060, n3: 0xe8c040, sun1: 0xe8e0ff, sun2: 0xffffff, sunOn: 0, nebBelow: 1, stars: 0.995, sunDir: [0, 0.3, -1] },
      fog: 0x1a0a2a, fogDensity: 0.0024, hemi: [0xc0a0ff, 0x103020], exposure: 1.2,
      road: { base: "#1c1a20", grid: "rgba(232,192,64,0.14)", stripe: "#e8c040", edge: "#19c070" },
      curbs: [0x0d5a2a, 0xe8c040], curbPulse: "none", rails: [0x19c070, 0xe8c040],
      railGrad: ["rgba(232,192,64,0.9)", "rgba(25,192,112,0.25)", "rgba(25,192,112,0.8)"],
      ground: { kind: "none", colors: [] },
      scenery: { palms: 0, shrooms: 0, pillars: 0, leaves: 8, ferns: 0, crystals: 0, dabs: 0, towers: 40, orbs: 20, density: 6 },
      shroomScale: 1, palmCols: [0xffffff], capCols: [0xffffff], pillarCols: [0xe8c040],
      towerCols: [0x3a4a3a, 0x2a3a2e, 0x4a4a40], towerSize: [5, 9, 16, 34], towerTex: "stone", orbCols: [0xff9a20, 0xe8c040],
      arches: true, archCols: [0xe8c040, 0x19c070], supports: true,
    },
  },
  {
    id: "graveyard", name: "Ganja Ghost Graveyard", tag: "SPECTRAL", vibe: "Haunted phantom valley: twisting S-chicanes through teal ghost-fog", accent: "#5dffd0", laps: 3,
    halfW: 12, scale: 1.35, yScale: 1.0, yOffset: 0,
    cp: [[0, 0, 0], [0, -80, 2], [-30, -130, 4], [0, -180, 5], [-30, -230, 4], [0, -280, 3], [50, -310, 4], [110, -300, 6], [140, -250, 7], [110, -200, 6],
      [140, -150, 5], [110, -100, 4], [150, -50, 3], [220, -60, 5], [270, -20, 7], [250, 40, 5], [280, 100, 3], [240, 150, 4], [170, 140, 6], [100, 160, 4], [40, 130, 2], [10, 70, 1]],
    pads: [[0.04, 0], [0.22, 4], [0.4, -4], [0.56, 0], [0.72, 4], [0.88, -4]],
    items: [0.12, 0.34, 0.6, 0.82],
    theme: {
      sky: { bot: 0x000a0a, hor: 0x0a4a40, top: 0x000505, n1: 0x5dffd0, n2: 0xa6ff00, n3: 0x8a2bff, sun1: 0xd0fff0, sun2: 0xffffff, sunOn: 1, nebBelow: 0, stars: 0.998, sunDir: [0.3, 0.35, -1] },
      fog: 0x0a3a34, fogDensity: 0.0055, hemi: [0x80ffe0, 0x102010], exposure: 1.25,
      road: { base: "#0e1614", grid: "rgba(93,255,208,0.14)", stripe: "#a6ff00", edge: "#5dffd0" },
      curbs: [0x5dffd0, 0x0a2a24, 0xa6ff00, 0x0a2a24], curbPulse: "gold", rails: [0x5dffd0, 0xa6ff00],
      railGrad: ["rgba(166,255,0,0.8)", "rgba(93,255,208,0.25)", "rgba(93,255,208,0.8)"],
      ground: { kind: "blobs", colors: ["#041210", "#061a16", "#08201a", "#041410"], hues: [160, 170, 90] },
      scenery: { palms: 0, shrooms: 10, pillars: 0, leaves: 6, ferns: 0, crystals: 0, dabs: 0, towers: 20, orbs: 40, density: 6 },
      shroomScale: 1.2, palmCols: [0xffffff], capCols: [0x5dffd0, 0xa6ff00, 0x8a2bff], pillarCols: [0x5dffd0],
      towerCols: [0x2a3a38, 0x1e2a28], towerSize: [3, 6, 4, 9], towerTex: "stone", orbCols: [0x5dffd0, 0xa6ff00, 0xc0ffee], supports: true,
    },
  },
  {
    id: "desert", name: "Terpene Desert Mirage", tag: "DUNES", vibe: "Psychedelic desert canyon: rolling sand-dune roller-coaster hills", accent: "#ffb43a", laps: 3,
    halfW: 13, scale: 1.35, yScale: 1.0, yOffset: 4,
    cp: [[0, 0, 0], [0, -100, 10], [10, -200, 0], [40, -290, 14], [110, -340, 2], [200, -350, 16], [280, -310, 4], [320, -230, 18], [310, -140, 6],
      [340, -50, 16], [320, 40, 4], [260, 110, 14], [180, 140, 2], [100, 170, 12], [30, 130, 4], [0, 60, 0]],
    pads: [[0.04, 0], [0.18, -5], [0.33, 5], [0.5, 0], [0.65, -5], [0.82, 5]],
    items: [0.1, 0.35, 0.6, 0.83],
    theme: {
      sky: { bot: 0x3a1020, hor: 0xffa040, top: 0x401060, n1: 0xff4fd0, n2: 0xffb43a, n3: 0x40ffe0, sun1: 0xff4f80, sun2: 0xfff060, sunOn: 1, nebBelow: 0, stars: 0.999, sunDir: [0.5, 0.12, -1] },
      fog: 0x8a4a40, fogDensity: 0.0018, hemi: [0xffd090, 0x803060], exposure: 1.1,
      road: { base: "#2a1c18", grid: "rgba(255,180,58,0.18)", stripe: "#ff4fd0", edge: "#ffb43a" },
      curbs: [0xffb43a, 0xff4fd0, 0x40ffe0], curbPulse: "none", rails: [0xff4fd0, 0xffb43a],
      railGrad: ["rgba(255,79,208,0.85)", "rgba(255,180,58,0.3)", "rgba(64,255,224,0.8)"],
      ground: { kind: "blobs", colors: ["#a0602a", "#b0702e", "#905424", "#c08034"], hues: [30, 40, 320] },
      scenery: { palms: 0, shrooms: 0, pillars: 6, leaves: 4, ferns: 0, crystals: 0, dabs: 0, towers: 14, cacti: 50, density: 7 },
      shroomScale: 1, palmCols: [0xffffff], capCols: [0xffffff], pillarCols: [0xff4fd0, 0x40ffe0],
      towerCols: [0xc0603a, 0xa04a30, 0xd08040], towerSize: [16, 34, 12, 34], towerTex: "plain", cactusCols: [0x39ff14, 0x40ffe0, 0xff4fd0], supports: true,
    },
  },
  {
    id: "nexus", name: "Galactic Grinder Nexus", tag: "MASTER FINALE", vibe: "Cyber-vortex in deep space: energy rings, huge elevation swings, fast chicanes", accent: "#ff2bd6", laps: 3,
    halfW: 11.5, scale: 1.35, yScale: 1.0, yOffset: 70,
    cp: [[0, 0, 0], [0, -120, 15], [20, -210, 40], [70, -260, 55], [140, -250, 40], [170, -190, 20], [150, -140, 10], [172, -100, 8], [150, -60, 10], [178, -20, 15],
      [250, -20, 35], [310, -60, 50], [370, -20, 40], [380, 60, 15], [330, 120, 0], [250, 130, -10], [180, 100, 0], [120, 150, 15], [50, 140, 10], [10, 80, 2]],
    pads: [[0.04, 0], [0.16, -4], [0.3, 4], [0.47, 0], [0.6, -4], [0.72, 4], [0.86, 0]],
    items: [0.1, 0.35, 0.57, 0.8],
    theme: {
      sky: { bot: 0x02000a, hor: 0x120030, top: 0x000004, n1: 0x00f0ff, n2: 0xff2bd6, n3: 0x39ff14, sun1: 0xff2699, sun2: 0xfff233, sunOn: 0, nebBelow: 1, stars: 0.992, sunDir: [0.3, 0.2, -1] },
      fog: 0x08001a, fogDensity: 0.0011, hemi: [0xffffff, 0x4020ff], exposure: 1.2,
      road: { base: "#0a0a1a", grid: "rgba(0,240,255,0.3)", stripe: "#39ff14", edge: "#ff2bd6" },
      curbs: [0x00f0ff, 0xff2bd6, 0x39ff14], curbPulse: "rainbow", rails: [0x00f0ff, 0xff2bd6],
      railGrad: ["rgba(0,240,255,0.95)", "rgba(255,43,214,0.3)", "rgba(57,255,20,0.85)"],
      ground: { kind: "none", colors: [] },
      scenery: { palms: 0, shrooms: 0, pillars: 0, leaves: 16, ferns: 0, crystals: 0, dabs: 30, orbs: 30, density: 7 },
      shroomScale: 1, palmCols: [0xffffff], capCols: [0xffffff], pillarCols: [0xffffff],
      orbCols: [0x00f0ff, 0xff2bd6, 0x39ff14], arches: true, archStyle: "ring", archCols: [0x00f0ff, 0xff2bd6, 0x39ff14], supports: false,
    },
  },
  // ==================== WILD DIRT CUP (4 Dirt Tracks) ====================
  {
    id: "clay", name: "Red Clay Canyon", tag: "DIRT CANYON", vibe: "Red-earth canyon rally: mesa jumps, darting jackalopes & popping burrow gophers", accent: "#ff6b35", laps: 3,
    halfW: 12.5, scale: 1.38, yScale: 1.0, yOffset: 2,
    cp: [[0, 0, 0], [0, -110, 6], [25, -210, 14], [95, -280, 8], [190, -295, 16], [275, -250, 6], [310, -165, 12],
      [285, -75, 4], [325, 15, 14], [305, 105, 6], [235, 165, 12], [150, 175, 4], [75, 200, 10], [5, 155, 6], [-20, 80, 2]],
    pads: [[0.04, 0], [0.27, -4], [0.54, 4], [0.78, 0]],
    items: [0.11, 0.34, 0.59, 0.83],
    jumps: [
      { frac: 0.09, d: 0, halfW: 6, len: 11, height: 2.5, power: 19 },
      { frac: 0.23, d: 3, halfW: 5, len: 10, height: 2.3, power: 18 },
      { frac: 0.44, d: -2, halfW: 5.5, len: 11, height: 2.6, power: 19.5 },
      { frac: 0.67, d: 0, halfW: 6, len: 11, height: 2.5, power: 19 },
      { frac: 0.88, d: 0, halfW: 6, len: 10.5, height: 2.4, power: 18.5 },
    ],
    crossers: [
      { frac: 0.16, kind: "jackalope", speed: 0.6, phase: 0.0 },
      { frac: 0.38, kind: "jackalope", speed: 0.68, phase: 0.35 },
      { frac: 0.61, kind: "jackalope", speed: 0.62, phase: 0.68 },
      { frac: 0.81, kind: "jackalope", speed: 0.72, phase: 0.18 },
    ],
    burrows: [
      { frac: 0.20, d: -4, kind: "gopher", period: 3.4, phase: 0.2 },
      { frac: 0.49, d: 4.5, kind: "gopher", period: 3.2, phase: 1.1 },
      { frac: 0.73, d: -3.5, kind: "gopher", period: 3.6, phase: 2.0 },
      { frac: 0.92, d: 3, kind: "gopher", period: 3.3, phase: 0.7 },
    ],
    theme: {
      sky: { bot: 0x4a1a10, hor: 0xff8a3d, top: 0x2a1848, n1: 0xff6b35, n2: 0xffd166, n3: 0x40e0d0, sun1: 0xff5e3a, sun2: 0xffe66d, sunOn: 1, nebBelow: 0, stars: 0.999, sunDir: [0.45, 0.18, -1] },
      fog: 0x8c4228, fogDensity: 0.0017, hemi: [0xffd8a8, 0x6e2b18], exposure: 1.12,
      road: { base: "#8b3e22", grid: "rgba(255,190,120,0.16)", stripe: "#ffd166", edge: "#ff6b35", dirt: "clay" },
      dustColor: 0xc96a3a,
      curbs: [0xd96b27, 0x5c2612, 0xffb84d, 0x5c2612], curbPulse: "none", rails: [0xff6b35, 0xffd166],
      railGrad: ["rgba(255,107,53,0.85)", "rgba(255,209,102,0.3)", "rgba(64,224,208,0.7)"],
      ground: { kind: "blobs", colors: ["#944324", "#a8522d", "#7d351a", "#bf6838"], hues: [20, 32, 12] },
      scenery: { palms: 0, shrooms: 0, pillars: 4, leaves: 4, ferns: 0, crystals: 0, dabs: 0, towers: 16, cacti: 44, density: 7 },
      shroomScale: 1, palmCols: [0xffffff], capCols: [0xffffff], pillarCols: [0xff6b35, 0xffd166],
      towerCols: [0xb8522e, 0x943b1e, 0xd4723c], towerSize: [14, 30, 14, 34], towerTex: "plain", cactusCols: [0x48e048, 0x39ff14, 0xffb84d], supports: true,
    },
  },
  {
    id: "bog", name: "Muddy Bog Hollow", tag: "SWAMP DIRT", vibe: "Deep-woods muddy trail: timber kickers, hopping swamp frogs & mud-hole toads", accent: "#7dff4f", laps: 3,
    halfW: 12.5, scale: 1.36, yScale: 1.0, yOffset: 0,
    cp: [[0, 0, 0], [0, -100, 2], [-35, -185, 5], [15, -265, 3], [105, -295, 6], [190, -255, 2], [225, -175, 5],
      [185, -105, 3], [235, -35, 4], [295, 30, 7], [270, 120, 3], [195, 175, 5], [110, 155, 2], [45, 185, 4], [-15, 130, 2], [-5, 65, 0]],
    pads: [[0.05, 0], [0.31, 4], [0.58, -4], [0.84, 0]],
    items: [0.13, 0.37, 0.62, 0.86],
    jumps: [
      { frac: 0.08, d: 0, halfW: 5.5, len: 10.5, height: 2.3, power: 18.5 },
      { frac: 0.25, d: -3, halfW: 5, len: 10, height: 2.2, power: 18 },
      { frac: 0.46, d: 2, halfW: 5.5, len: 11, height: 2.5, power: 19 },
      { frac: 0.70, d: 0, halfW: 6, len: 10.5, height: 2.4, power: 18.5 },
      { frac: 0.90, d: -2, halfW: 5.5, len: 10, height: 2.3, power: 18 },
    ],
    crossers: [
      { frac: 0.17, kind: "frog", speed: 0.55, phase: 0.1 },
      { frac: 0.40, kind: "frog", speed: 0.62, phase: 0.5 },
      { frac: 0.65, kind: "frog", speed: 0.58, phase: 0.8 },
      { frac: 0.82, kind: "frog", speed: 0.65, phase: 0.25 },
    ],
    burrows: [
      { frac: 0.21, d: 4, kind: "toad", period: 3.5, phase: 0.0 },
      { frac: 0.52, d: -4, kind: "toad", period: 3.2, phase: 1.4 },
      { frac: 0.76, d: 3.5, kind: "toad", period: 3.6, phase: 2.2 },
      { frac: 0.94, d: -3, kind: "toad", period: 3.4, phase: 0.8 },
    ],
    theme: {
      sky: { bot: 0x061f14, hor: 0x1a6b48, top: 0x041218, n1: 0x7dff4f, n2: 0x00e6a8, n3: 0xffd147, sun1: 0x88ff66, sun2: 0xe6ff99, sunOn: 1, nebBelow: 0, stars: 0.998, sunDir: [-0.35, 0.24, -1] },
      fog: 0x143828, fogDensity: 0.0032, hemi: [0xa6ffb0, 0x1a2e16], exposure: 1.18,
      road: { base: "#473322", grid: "rgba(125,255,79,0.14)", stripe: "#b8ff5c", edge: "#7dff4f", dirt: "mud" },
      dustColor: 0x6b4c30,
      curbs: [0x6b4c30, 0x2a5422, 0x7dff4f, 0x3b2614], curbPulse: "none", rails: [0x7dff4f, 0x38d9a9],
      railGrad: ["rgba(125,255,79,0.8)", "rgba(56,217,169,0.3)", "rgba(255,209,71,0.7)"],
      ground: { kind: "jungle", colors: ["#163820", "#1f4728", "#263b1c", "#122b18"], hues: [110, 145, 80] },
      scenery: { palms: 10, shrooms: 18, pillars: 0, leaves: 10, ferns: 28, crystals: 0, dabs: 0, orbs: 26, density: 6 },
      shroomScale: 1.35, palmCols: [0x2f8a3e, 0x45a849], capCols: [0x7dff4f, 0x00f0c0, 0xffd147], pillarCols: [0x7dff4f],
      orbCols: [0x7dff4f, 0xffe66d, 0x40ffe0], supports: true,
    },
  },
  {
    id: "creek", name: "Kush Creek Rally", tag: "FOREST RALLY", vibe: "Sun-dappled mountain dirt trail: crest jumps, sprinting foxes & dirt-burrow gophers", accent: "#ffd147", laps: 3,
    halfW: 12.5, scale: 1.38, yScale: 1.0, yOffset: 2,
    cp: [[0, 0, 0], [0, -120, 8], [40, -225, 16], [125, -280, 10], [215, -255, 4], [260, -175, 12], [220, -95, 18],
      [270, -15, 10], [315, 65, 4], [275, 155, 12], [190, 195, 16], [105, 165, 8], [45, 195, 4], [-25, 140, 8], [-25, 65, 3]],
    pads: [[0.04, 0], [0.28, -4], [0.55, 4], [0.80, 0]],
    items: [0.12, 0.36, 0.61, 0.85],
    jumps: [
      { frac: 0.08, d: 0, halfW: 6, len: 11, height: 2.5, power: 19 },
      { frac: 0.24, d: 2, halfW: 5.5, len: 10.5, height: 2.4, power: 18.5 },
      { frac: 0.48, d: -2, halfW: 5.5, len: 11, height: 2.6, power: 19.5 },
      { frac: 0.69, d: 0, halfW: 6, len: 11, height: 2.5, power: 19 },
      { frac: 0.89, d: 0, halfW: 5.5, len: 10, height: 2.3, power: 18.5 },
    ],
    crossers: [
      { frac: 0.16, kind: "fox", speed: 0.66, phase: 0.2 },
      { frac: 0.39, kind: "fox", speed: 0.72, phase: 0.6 },
      { frac: 0.63, kind: "fox", speed: 0.64, phase: 0.9 },
      { frac: 0.83, kind: "fox", speed: 0.70, phase: 0.35 },
    ],
    burrows: [
      { frac: 0.20, d: -4, kind: "gopher", period: 3.4, phase: 0.5 },
      { frac: 0.53, d: 4, kind: "gopher", period: 3.1, phase: 1.7 },
      { frac: 0.75, d: -3.5, kind: "gopher", period: 3.5, phase: 2.5 },
      { frac: 0.93, d: 3.5, kind: "gopher", period: 3.3, phase: 1.0 },
    ],
    theme: {
      sky: { bot: 0x1b4028, hor: 0x7cd992, top: 0x14457a, n1: 0xffd147, n2: 0x45e68a, n3: 0x40d9ff, sun1: 0xffe066, sun2: 0xffffff, sunOn: 1, nebBelow: 0, stars: 0.9995, sunDir: [0.35, 0.36, -1] },
      fog: 0x4a7a5c, fogDensity: 0.0016, hemi: [0xfff2cc, 0x2a5430], exposure: 1.15,
      road: { base: "#735132", grid: "rgba(255,215,120,0.16)", stripe: "#ffd147", edge: "#45e68a", dirt: "forest" },
      dustColor: 0xa67c52,
      curbs: [0x8c5e34, 0x2d6b34, 0xffd147, 0x2d6b34], curbPulse: "none", rails: [0xffd147, 0x45e68a],
      railGrad: ["rgba(255,209,71,0.85)", "rgba(69,230,138,0.35)", "rgba(64,217,255,0.7)"],
      ground: { kind: "jungle", colors: ["#245428", "#2f6b32", "#3a7838", "#1d4522"], hues: [105, 130, 50] },
      scenery: { palms: 14, shrooms: 8, pillars: 0, leaves: 12, ferns: 34, crystals: 0, dabs: 0, orbs: 12, density: 6 },
      shroomScale: 1.1, palmCols: [0x2a8038, 0x42a846, 0x62bf48], capCols: [0xff6b35, 0xffd147, 0x45e68a], pillarCols: [0xffd147],
      orbCols: [0xffe066, 0x88ff99], supports: true,
    },
  },
  {
    id: "haunted_forest", name: "Trippy Haunted Hollow", tag: "HAUNTED FOREST", vibe: "Psychedelic haunted dirt woods: drive through giant hollow trees while living roadside trees lean in to whack you!", accent: "#d84bff", laps: 3,
    halfW: 12.5, scale: 1.4, yScale: 1.0, yOffset: 0,
    cp: [[0, 0, 0], [0, -125, 3], [20, -235, 8], [105, -300, 12], [205, -290, 6], [280, -225, 10], [295, -130, 4],
      [245, -55, 8], [290, 35, 12], [285, 125, 6], [210, 190, 10], [115, 195, 4], [40, 165, 8], [-20, 110, 4], [-10, 55, 1]],
    pads: [[0.04, 0], [0.33, -4], [0.60, 4], [0.85, 0]],
    items: [0.14, 0.39, 0.65, 0.88],
    jumps: [
      { frac: 0.09, d: 0, halfW: 5.5, len: 10.5, height: 2.4, power: 19 },
      { frac: 0.36, d: 0, halfW: 5.5, len: 10.5, height: 2.5, power: 19 },
      { frac: 0.62, d: 0, halfW: 5.5, len: 10.5, height: 2.4, power: 19 },
      { frac: 0.90, d: 0, halfW: 5.5, len: 10, height: 2.3, power: 18.5 },
    ],
    crossers: [
      { frac: 0.27, kind: "wisp", speed: 0.56, phase: 0.15 },
      { frac: 0.54, kind: "wisp", speed: 0.62, phase: 0.55 },
      { frac: 0.79, kind: "wisp", speed: 0.58, phase: 0.85 },
    ],
    burrows: [
      { frac: 0.22, d: -4, kind: "critter", period: 3.5, phase: 0.3 },
      { frac: 0.49, d: 4, kind: "critter", period: 3.3, phase: 1.5 },
      { frac: 0.74, d: -3.5, kind: "critter", period: 3.6, phase: 2.4 },
    ],
    hollowTrees: [
      { frac: 0.15, len: 28 },
      { frac: 0.42, len: 28 },
      { frac: 0.68, len: 28 },
      { frac: 0.93, len: 26 },
    ],
    livingTrees: [
      { frac: 0.06, side: 1, period: 4.2, phase: 0.5 },
      { frac: 0.20, side: -1, period: 4.4, phase: 1.6 },
      { frac: 0.31, side: 1, period: 4.0, phase: 2.3 },
      { frac: 0.47, side: -1, period: 4.5, phase: 0.9 },
      { frac: 0.57, side: 1, period: 4.1, phase: 2.8 },
      { frac: 0.72, side: -1, period: 4.3, phase: 1.2 },
      { frac: 0.82, side: 1, period: 4.0, phase: 3.1 },
      { frac: 0.87, side: -1, period: 4.4, phase: 0.2 },
    ],
    theme: {
      sky: { bot: 0x160028, hor: 0x6b149e, top: 0x090018, n1: 0xd84bff, n2: 0x39ff14, n3: 0x00f0ff, sun1: 0xff4fd8, sun2: 0xd0a6ff, sunOn: 1, nebBelow: 0, stars: 0.996, sunDir: [0.25, 0.32, -1] },
      fog: 0x260942, fogDensity: 0.0038, hemi: [0xe077ff, 0x143318], exposure: 1.22,
      road: { base: "#2c1a36", grid: "rgba(57,255,20,0.16)", stripe: "#39ff14", edge: "#d84bff", dirt: "haunted" },
      dustColor: 0x8a38cc,
      curbs: [0xd84bff, 0x1e0b2e, 0x39ff14, 0x1e0b2e], curbPulse: "gold", rails: [0xd84bff, 0x39ff14],
      railGrad: ["rgba(216,75,255,0.85)", "rgba(57,255,20,0.35)", "rgba(0,240,255,0.8)"],
      ground: { kind: "blobs", colors: ["#180826", "#230c36", "#11241a", "#2b0d42"], hues: [285, 315, 115] },
      scenery: { palms: 0, shrooms: 32, pillars: 0, leaves: 14, ferns: 20, crystals: 0, dabs: 0, orbs: 46, density: 5 },
      shroomScale: 1.9, palmCols: [0x6b28a8], capCols: [0x00f0ff, 0xff2bd6, 0xb026ff, 0x39ff14], pillarCols: [0xd84bff],
      orbCols: [0x39ff14, 0xff2bd6, 0x00f0ff, 0xd84bff], supports: true,
    },
  },
];

export interface RaceClass { id: "50" | "100" | "150"; label: string; nick: string; speed: number; accel: number; turn: number; aiSkill: [number, number]; aiItemDelay: [number, number]; rubber: [number, number]; corner: number; }
export const CLASSES: RaceClass[] = [
  { id: "50", label: "50cc", nick: "CHILL", speed: 0.8, accel: 0.8, turn: 0.95, aiSkill: [0.84, 0.9], aiItemDelay: [3, 7], rubber: [-0.1, 0.06], corner: 1.0 },
  { id: "100", label: "100cc", nick: "BLAZED", speed: 1.0, accel: 1.0, turn: 1.0, aiSkill: [0.92, 0.98], aiItemDelay: [1, 5], rubber: [-0.08, 0.12], corner: 1.1 },
  { id: "150", label: "150cc", nick: "COSMIC", speed: 1.22, accel: 1.25, turn: 1.14, aiSkill: [0.97, 1.02], aiItemDelay: [0.5, 2.5], rubber: [-0.05, 0.15], corner: 1.18 },
];

export interface Cup { id: string; name: string; accent: string; tracks: number[]; }
export const CUPS: Cup[] = [
  { id: "leaf", name: "Cosmic Leaf Cup", accent: "#39ff14", tracks: [0, 1, 2, 3] },
  { id: "neon", name: "Neon Haze Cup", accent: "#ff8a3d", tracks: [4, 5, 6, 7] },
  { id: "astral", name: "Astral Toker Cup", accent: "#c04bff", tracks: [8, 9, 10, 11] },
  { id: "dirt", name: "Wild Dirt Cup", accent: "#ff6b35", tracks: [12, 13, 14, 15] },
];
export const GP_POINTS = [10, 7, 5, 3, 2, 1];
