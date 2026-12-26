import * as THREE from "three";
import { makeSkyMaterial, itemCanvas } from "./track";
import type { Genre } from "./music";

export type BattleArenaId = "battle_donut" | "battle_haunted" | "battle_beach" | "battle_volcano";

export interface ArenaPillar {
  x: number;
  z: number;
  r: number;
  h: number;
  kind: "neon" | "donutCore" | "mushroom" | "treeWall" | "tiki" | "umbrella" | "bastion" | "altar";
  color?: number;
  /** 1 = Level-1-only obstacle (deck support column); karts/projectiles on Level 2 pass over it */
  level?: 1 | 2;
  /** collider only: the prop is already drawn by the arena builder */
  solidOnly?: boolean;
}

export interface ArenaRamp {
  x: number;
  z: number;
  /** unit direction vector the ramp launches toward */
  dx: number;
  dz: number;
  halfW: number;
  len: number;
  height: number;
  launchVy: number;
}

export interface ArenaDeck {
  kind: "ring" | "rect";
  y: number;
  r0?: number; r1?: number;
  x0?: number; x1?: number; z0?: number; z1?: number;
}

export interface FortBlock {
  x0: number; x1: number; z0: number; z1: number;
  /** wall / trim color */
  color: number;
  /** rooftop pad color */
  top: number;
}

export interface ClimbRamp {
  x: number; z: number;
  /** unit direction from the low end toward the high (deck) end */
  dx: number; dz: number;
  halfW: number; len: number;
  y0: number; y1: number;
}

export interface ArenaItemBox {
  mesh: THREE.Mesh;
  x: number;
  z: number;
  respawn: number;
  baseY: number;
  /** floor height the box floats above (0 on Level 1, deck height on Level 2) */
  floorY: number;
  level: 1 | 2;
}

export interface BattleArenaDef {
  id: BattleArenaId;
  name: string;
  tag: string;
  levels: 1 | 2;
  vibe: string;
  accent: string;
  music: Genre;
  shape: "circle" | "roundedRect";
  radius: number;
  halfX: number;
  halfZ: number;
  cornerR: number;
  fog: number;
  fogDensity: number;
  hemi: [number, number];
  exposure: number;
  sky: {
    bot: number; hor: number; top: number;
    n1: number; n2: number; n3: number;
    sun1: number; sun2: number; sunOn: number;
    nebBelow: number; stars: number; sunDir: [number, number, number];
  };
  pillars: ArenaPillar[];
  ramps: ArenaRamp[];
  /** [x, z] or [x, z, level] (level 2 = on the upper deck) */
  itemSpawns: ([number, number] | [number, number, number])[];
  decks: ArenaDeck[];
  climbs: ClimbRamp[];
  /** Solid ground-to-rooftop fort blocks (Block Fort style); Level-1 karts collide with their walls */
  blocks?: FortBlock[];
  spawns: { x: number; z: number; yaw: number }[];
}

/** Block Fort layout shared by the two 2-level arenas: 4 solid blocks, 4 ramps, 4 wooden bridges. */
const FORT_C = 40;      // block centre offset
const FORT_H = 19;      // block half-size (38 x 38 m rooftops)
const FORT_BW = 7;      // wooden bridge half-width (14 m)
function fortBlocks(cols: [number, number][]): FortBlock[] {
  const q: [number, number][] = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
  return q.map(([sx, sz], i) => ({
    x0: sx * FORT_C - FORT_H, x1: sx * FORT_C + FORT_H,
    z0: sz * FORT_C - FORT_H, z1: sz * FORT_C + FORT_H,
    color: cols[i][0], top: cols[i][1],
  }));
}
function fortDecks(): ArenaDeck[] {
  const I = FORT_C - FORT_H, O = FORT_C + FORT_H;
  return [
    // rooftops
    { kind: "rect", y: DECK_Y, x0: I, x1: O, z0: I, z1: O },
    { kind: "rect", y: DECK_Y, x0: -O, x1: -I, z0: I, z1: O },
    { kind: "rect", y: DECK_Y, x0: I, x1: O, z0: -O, z1: -I },
    { kind: "rect", y: DECK_Y, x0: -O, x1: -I, z0: -O, z1: -I },
    // wooden bridges (north, south, east, west)
    { kind: "rect", y: DECK_Y, x0: -I, x1: I, z0: FORT_C - FORT_BW, z1: FORT_C + FORT_BW },
    { kind: "rect", y: DECK_Y, x0: -I, x1: I, z0: -FORT_C - FORT_BW, z1: -FORT_C + FORT_BW },
    { kind: "rect", y: DECK_Y, x0: FORT_C - FORT_BW, x1: FORT_C + FORT_BW, z0: -I, z1: I },
    { kind: "rect", y: DECK_Y, x0: -FORT_C - FORT_BW, x1: -FORT_C + FORT_BW, z0: -I, z1: I },
  ];
}
function fortClimbs(): ClimbRamp[] {
  const O = FORT_C + FORT_H, L = 44; // longer ramp keeps the slope gentle up to 16 m
  const cx = O + L / 2;
  return [
    { x: cx, z: FORT_C, dx: -1, dz: 0, halfW: 6.5, len: L, y0: 0, y1: DECK_Y },
    { x: cx, z: -FORT_C, dx: -1, dz: 0, halfW: 6.5, len: L, y0: 0, y1: DECK_Y },
    { x: -cx, z: FORT_C, dx: 1, dz: 0, halfW: 6.5, len: L, y0: 0, y1: DECK_Y },
    { x: -cx, z: -FORT_C, dx: 1, dz: 0, halfW: 6.5, len: L, y0: 0, y1: DECK_Y },
  ];
}
function fortSpawns(): { x: number; z: number; yaw: number }[] {
  // on the Level-1 cross lanes and perimeter, clear of blocks and ramps
  return [
    { x: 0, z: -80, yaw: 0 }, { x: 0, z: 80, yaw: Math.PI },
    { x: -80, z: 0, yaw: Math.PI / 2 }, { x: 80, z: 0, yaw: -Math.PI / 2 },
    { x: 0, z: -62, yaw: 0 }, { x: 0, z: 62, yaw: Math.PI },
  ];
}

function ringSpawns(r: number, count = 6, angleOffset = 0): { x: number; z: number; yaw: number }[] {
  const out: { x: number; z: number; yaw: number }[] = [];
  for (let i = 0; i < count; i++) {
    const a = angleOffset + (i / count) * Math.PI * 2;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    // yaw: 0 faces -Z, +yaw rotates clockwise toward +X (sin(yaw), -cos(yaw))
    // face inward toward (0,0): dir = (-x, -z) => sin(yaw) = -cos(a), -cos(yaw) = -sin(a)
    const yaw = Math.atan2(-x, z);
    out.push({ x, z, yaw });
  }
  return out;
}

/** Lava Fortress rooftop battlements + corner braziers sit on the drivable deck: solid on Level 2 (inside the blocks, so Level 1 is unaffected). */
function lavaRooftopProps(): ArenaPillar[] {
  const out: ArenaPillar[] = [];
  for (const b of fortBlocks([[0, 0], [0, 0], [0, 0], [0, 0]])) {
    const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    const ox = Math.sign(cx), oz = Math.sign(cz);
    for (let i = 0; i < 5; i++) {
      const z1 = cz + (i - 2) * 6.5;
      if (Math.abs(z1 - (oz > 0 ? b.z1 : b.z0)) > 4 && Math.abs(z1 - cz) > 8.5) out.push({ x: ox > 0 ? b.x1 - 0.7 : b.x0 + 0.7, z: z1, r: 1.6, h: 1.8, kind: "bastion", solidOnly: true }); // skip the drive-up ramp mouth on the outer face
      const x2 = cx + (i - 2) * 6.5;
      if (Math.abs(x2 - (ox > 0 ? b.x1 : b.x0)) > 4) out.push({ x: x2, z: oz > 0 ? b.z1 - 0.7 : b.z0 + 0.7, r: 1.6, h: 1.8, kind: "bastion", solidOnly: true });
    }
    out.push({ x: ox > 0 ? b.x1 - 3 : b.x0 + 3, z: oz > 0 ? b.z1 - 3 : b.z0 + 3, r: 1.6, h: 3, kind: "bastion", solidOnly: true });
  }
  return out;
}

export const DECK_Y = 16.0; // raised so wooden bridges clear the Level-1 chase camera
const DECK_T = 1.0;

export const BATTLE_ARENAS: BattleArenaDef[] = [
  {
    id: "battle_donut",
    name: "Cosmic Donut Stadium",
    tag: "NEON COLOSSEUM",
    levels: 2,
    vibe: "Block Fort: 4 neon fort blocks, drive-up ramps & wooden bridges",
    accent: "#00f0ff",
    music: "grandprix",
    shape: "circle",
    radius: 112,
    halfX: 112,
    halfZ: 112,
    cornerR: 112,
    fog: 0x160530,
    fogDensity: 0.0014,
    hemi: [0xff77ff, 0x1a0066],
    exposure: 1.18,
    sky: {
      bot: 0x080018, hor: 0x2d0a58, top: 0x02000a,
      n1: 0x00f0ff, n2: 0xff2bd6, n3: 0x39ff14,
      sun1: 0x00f0ff, sun2: 0xff2bd6, sunOn: 0.35,
      nebBelow: 1, stars: 0.992, sunDir: [0.2, 0.35, -0.9],
    },
    pillars: [
      { x: 0, z: 0, r: 13, h: 16, kind: "donutCore", color: 0x00f0ff },
    ],
    ramps: [
      { x: 0, z: 84, dx: 0, dz: -1, halfW: 6.5, len: 13, height: 2.8, launchVy: 17.5 },
      { x: 0, z: -84, dx: 0, dz: 1, halfW: 6.5, len: 13, height: 2.8, launchVy: 17.5 },
      { x: 84, z: 0, dx: -1, dz: 0, halfW: 6.5, len: 13, height: 2.8, launchVy: 17.5 },
      { x: -84, z: 0, dx: 1, dz: 0, halfW: 6.5, len: 13, height: 2.8, launchVy: 17.5 },
    ],
    blocks: fortBlocks([[0x1fd14a, 0x39ff14], [0x00b8e6, 0x00f0ff], [0x8a3ff0, 0xc060ff], [0xe6a000, 0xffc83a]]),
    decks: fortDecks(),
    climbs: fortClimbs(),
    itemSpawns: [
      [0, 0], [0, 74], [0, -74], [74, 0], [-74, 0],
      [82, 82], [-82, 82], [82, -82], [-82, -82],
      [40, 40, 2], [-40, 40, 2], [40, -40, 2], [-40, -40, 2],
      [48, 32, 2], [-48, 32, 2], [48, -32, 2], [-48, -32, 2],
      [0, 40, 2], [0, -40, 2], [40, 0, 2], [-40, 0, 2],
    ],
    spawns: fortSpawns(),
  },
  {
    id: "battle_haunted",
    name: "Haunted Mushroom Courtyard",
    tag: "TRIPPY FOREST",
    levels: 1,
    vibe: "Huge hollow-tree crossroad, giant shroom groves & wisps",
    accent: "#d84bff",
    music: "haunted",
    shape: "circle",
    radius: 115,
    halfX: 115,
    halfZ: 115,
    cornerR: 115,
    fog: 0x160728,
    fogDensity: 0.0022,
    hemi: [0xd84bff, 0x123a18],
    exposure: 1.12,
    sky: {
      bot: 0x0a0418, hor: 0x2c0d4e, top: 0x050010,
      n1: 0xd84bff, n2: 0x39ff14, n3: 0x00f0ff,
      sun1: 0xddffbb, sun2: 0x9944ff, sunOn: 0.7,
      nebBelow: 0.5, stars: 0.994, sunDir: [-0.35, 0.42, -0.84],
    },
    pillars: [
      { x: -17, z: -8, r: 5.2, h: 24, kind: "treeWall", color: 0x3a204a },
      { x: -17, z: 8, r: 5.2, h: 24, kind: "treeWall", color: 0x3a204a },
      { x: 17, z: -8, r: 5.2, h: 24, kind: "treeWall", color: 0x3a204a },
      { x: 17, z: 8, r: 5.2, h: 24, kind: "treeWall", color: 0x3a204a },
      { x: 52, z: 40, r: 7.5, h: 14, kind: "mushroom", color: 0xff2bd6 },
      { x: -52, z: 40, r: 7.5, h: 14, kind: "mushroom", color: 0x39ff14 },
      { x: 52, z: -40, r: 7.5, h: 14, kind: "mushroom", color: 0x00f0ff },
      { x: -52, z: -40, r: 7.5, h: 14, kind: "mushroom", color: 0xff66ff },
      { x: 80, z: 6, r: 6, h: 12, kind: "mushroom", color: 0xff66ff },
      { x: -80, z: -6, r: 6, h: 12, kind: "mushroom", color: 0xff2bd6 },
      { x: 8, z: 84, r: 6, h: 12, kind: "mushroom", color: 0x39ff14 },
      { x: -8, z: -84, r: 6, h: 12, kind: "mushroom", color: 0x00f0ff },
    ],
    ramps: [
      { x: 0, z: -50, dx: 0, dz: 1, halfW: 7, len: 13, height: 2.6, launchVy: 17 },
      { x: 0, z: 50, dx: 0, dz: -1, halfW: 7, len: 13, height: 2.6, launchVy: 17 },
      { x: -56, z: 0, dx: 1, dz: 0, halfW: 6.5, len: 12, height: 2.5, launchVy: 16.5 },
      { x: 56, z: 0, dx: -1, dz: 0, halfW: 6.5, len: 12, height: 2.5, launchVy: 16.5 },
      { x: 62, z: 62, dx: -0.7071, dz: -0.7071, halfW: 6, len: 12, height: 2.5, launchVy: 16.5 },
      { x: -62, z: -62, dx: 0.7071, dz: 0.7071, halfW: 6, len: 12, height: 2.5, launchVy: 16.5 },
    ],
    decks: [],
    climbs: [],
    itemSpawns: [
      [0, 0], [0, -26], [0, 26],
      [34, 0], [-34, 0], [78, 0], [-78, 0],
      [0, 62], [0, -62], [0, 98], [0, -98],
      [46, 70], [-46, 70], [46, -70], [-46, -70],
      [74, 44], [-74, 44], [74, -44], [-74, -44],
      [96, 30], [-96, -30], [40, -98], [-40, 98],
    ],
    spawns: ringSpawns(86, 6, 0),
  },
  {
    id: "battle_beach",
    name: "Sunset Tiki Pier",
    tag: "TROPICAL ARENA",
    levels: 1,
    vibe: "Long boardwalk cross-lanes, tiki totems & turquoise surf",
    accent: "#ffae00",
    music: "island",
    shape: "roundedRect",
    radius: 110,
    halfX: 110,
    halfZ: 110,
    cornerR: 24,
    fog: 0x4a2a58,
    fogDensity: 0.0011,
    hemi: [0xffd08a, 0x0e6b7a],
    exposure: 1.2,
    sky: {
      bot: 0x1a5a78, hor: 0xff7b54, top: 0x1c1248,
      n1: 0xffae00, n2: 0xff4ea8, n3: 0x00e5ff,
      sun1: 0xfff0a0, sun2: 0xff5522, sunOn: 1,
      nebBelow: 0, stars: 0.999, sunDir: [0.25, 0.22, -0.94],
    },
    pillars: [
      { x: 42, z: 42, r: 5.5, h: 14, kind: "tiki", color: 0x39ff14 },
      { x: -42, z: 42, r: 5.5, h: 14, kind: "tiki", color: 0x00f0ff },
      { x: 42, z: -42, r: 5.5, h: 14, kind: "tiki", color: 0xffae00 },
      { x: -42, z: -42, r: 5.5, h: 14, kind: "tiki", color: 0xff4ea8 },
      { x: 80, z: 80, r: 4.4, h: 8, kind: "umbrella", color: 0xff3b7a },
      { x: -80, z: 80, r: 4.4, h: 8, kind: "umbrella", color: 0x00e5ff },
      { x: 80, z: -80, r: 4.4, h: 8, kind: "umbrella", color: 0xffd000 },
      { x: -80, z: -80, r: 4.4, h: 8, kind: "umbrella", color: 0x39ff14 },
      { x: 84, z: 0, r: 4.2, h: 8, kind: "umbrella", color: 0x00e5ff },
      { x: -84, z: 0, r: 4.2, h: 8, kind: "umbrella", color: 0xffd000 },
    ],
    ramps: [
      { x: 0, z: -34, dx: 0, dz: 1, halfW: 7, len: 13, height: 2.6, launchVy: 17 },
      { x: 0, z: 34, dx: 0, dz: -1, halfW: 7, len: 13, height: 2.6, launchVy: 17 },
      { x: -34, z: 0, dx: 1, dz: 0, halfW: 7, len: 13, height: 2.6, launchVy: 17 },
      { x: 34, z: 0, dx: -1, dz: 0, halfW: 7, len: 13, height: 2.6, launchVy: 17 },
      { x: 66, z: -66, dx: -0.7071, dz: 0.7071, halfW: 6, len: 12, height: 2.5, launchVy: 16.5 },
      { x: -66, z: 66, dx: 0.7071, dz: -0.7071, halfW: 6, len: 12, height: 2.5, launchVy: 16.5 },
    ],
    decks: [],
    climbs: [],
    itemSpawns: [
      [0, 0], [60, 0], [-60, 0], [0, 60], [0, -60],
      [0, 92], [0, -92], [96, 22], [-96, 22], [96, -22], [-96, -22],
      [22, 96], [-22, 96], [22, -96], [-22, -96],
      [62, 62], [-62, 62], [62, -62], [-62, -62],
      [84, 40], [-84, -40], [40, -84], [-40, 84],
    ],
    spawns: ringSpawns(80, 6, Math.PI / 6),
  },
  {
    id: "battle_volcano",
    name: "Lava Fortress Arena",
    tag: "MAGMA CITADEL",
    levels: 2,
    vibe: "Block Fort: 4 obsidian fortress blocks, drive-up ramps & wooden bridges",
    accent: "#ff4800",
    music: "volcano",
    shape: "roundedRect",
    radius: 110,
    halfX: 110,
    halfZ: 110,
    cornerR: 20,
    fog: 0x260806,
    fogDensity: 0.0018,
    hemi: [0xff6a22, 0x380804],
    exposure: 1.15,
    sky: {
      bot: 0x1a0302, hor: 0x6a1408, top: 0x0a0104,
      n1: 0xff4800, n2: 0xffaa00, n3: 0xaa0033,
      sun1: 0xff9933, sun2: 0xff2200, sunOn: 0.6,
      nebBelow: 0.4, stars: 0.996, sunDir: [-0.3, 0.25, -0.92],
    },
    pillars: lavaRooftopProps(),
    ramps: [
      { x: 0, z: 84, dx: 0, dz: -1, halfW: 6, len: 12, height: 2.5, launchVy: 17 },
      { x: 0, z: -84, dx: 0, dz: 1, halfW: 6, len: 12, height: 2.5, launchVy: 17 },
      { x: 84, z: 0, dx: -1, dz: 0, halfW: 6, len: 12, height: 2.5, launchVy: 17 },
      { x: -84, z: 0, dx: 1, dz: 0, halfW: 6, len: 12, height: 2.5, launchVy: 17 },
    ],
    blocks: fortBlocks([[0x2a2230, 0x3a2c38], [0x2a2230, 0x3a2c38], [0x2a2230, 0x3a2c38], [0x2a2230, 0x3a2c38]]),
    decks: fortDecks(),
    climbs: fortClimbs(),
    itemSpawns: [
      [0, 0], [0, 74], [0, -74], [74, 0], [-74, 0],
      [82, 82], [-82, 82], [82, -82], [-82, -82],
      [40, 40, 2], [-40, 40, 2], [40, -40, 2], [-40, -40, 2],
      [48, 32, 2], [-48, 32, 2], [48, -32, 2], [-48, -32, 2],
      [0, 40, 2], [0, -40, 2], [40, 0, 2], [-40, 0, 2],
    ],
    spawns: fortSpawns(),
  },
];

function cv(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
}

function makeFloorTexture(id: BattleArenaId): THREE.CanvasTexture {
  const [c, g] = cv(512, 512);
  if (id === "battle_donut") {
    g.fillStyle = "#180a2e";
    g.fillRect(0, 0, 512, 512);
    // radial rings & neon grid
    g.strokeStyle = "rgba(0,240,255,0.22)";
    g.lineWidth = 4;
    for (let i = 0; i <= 512; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke();
    }
    g.strokeStyle = "rgba(255,43,214,0.35)";
    g.lineWidth = 6;
    g.beginPath(); g.arc(256, 256, 180, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "rgba(57,255,20,0.28)";
    g.beginPath(); g.arc(256, 256, 95, 0, Math.PI * 2); g.stroke();
  } else if (id === "battle_haunted") {
    g.fillStyle = "#1b1428";
    g.fillRect(0, 0, 512, 512);
    // packed enchanted moss & dirt patches
    for (let i = 0; i < 240; i++) {
      g.fillStyle = i % 3 === 0 ? "rgba(50,95,40,0.26)" : i % 3 === 1 ? "rgba(95,42,130,0.22)" : "rgba(42,30,52,0.4)";
      g.beginPath(); g.arc(Math.random() * 512, Math.random() * 512, 8 + Math.random() * 28, 0, Math.PI * 2); g.fill();
    }
    // glowing bioluminescent roots
    g.lineWidth = 4;
    for (let r = 0; r < 14; r++) {
      g.strokeStyle = r % 2 ? "rgba(57,255,20,0.26)" : "rgba(216,75,255,0.28)";
      g.beginPath();
      let x = Math.random() * 512, y = Math.random() * 512;
      g.moveTo(x, y);
      for (let s = 0; s < 5; s++) { x += (Math.random() - 0.5) * 120; y += (Math.random() - 0.5) * 120; g.lineTo(x, y); }
      g.stroke();
    }
  } else if (id === "battle_beach") {
    // warm tropical sandbar with subtle ripple texture
    g.fillStyle = "#e8c47a";
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 360; i++) {
      g.fillStyle = i % 2 ? "rgba(255,240,190,0.28)" : "rgba(195,148,78,0.25)";
      g.beginPath(); g.arc(Math.random() * 512, Math.random() * 512, 4 + Math.random() * 16, 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = "rgba(255,238,185,0.32)";
    g.lineWidth = 3;
    for (let y = 16; y < 512; y += 32) {
      g.beginPath();
      for (let x = 0; x <= 512; x += 32) {
        const yy = y + Math.sin(x * 0.04) * 5;
        if (x === 0) g.moveTo(x, yy); else g.lineTo(x, yy);
      }
      g.stroke();
    }
  } else {
    // dark obsidian tiles with glowing lava cracks
    g.fillStyle = "#1c171c";
    g.fillRect(0, 0, 512, 512);
    g.strokeStyle = "#2b222a";
    g.lineWidth = 4;
    for (let i = 0; i <= 512; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke();
    }
    // molten lava fissures
    for (let k = 0; k < 18; k++) {
      g.strokeStyle = k % 2 ? "rgba(255,90,0,0.75)" : "rgba(255,180,20,0.65)";
      g.lineWidth = k % 2 ? 4 : 2.5;
      g.beginPath();
      let x = Math.random() * 512, y = Math.random() * 512;
      g.moveTo(x, y);
      for (let s = 0; s < 5; s++) { x += (Math.random() - 0.5) * 95; y += (Math.random() - 0.5) * 95; g.lineTo(x, y); }
      g.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(9, 9);
  return tex;
}

function makeRampTexture(accent: string): THREE.CanvasTexture {
  const [c, g] = cv(128, 256);
  g.fillStyle = "#261436";
  g.fillRect(0, 0, 128, 256);
  g.fillStyle = accent;
  for (let y = 16; y < 256; y += 54) {
    g.beginPath();
    g.moveTo(12, y + 34);
    g.lineTo(64, y);
    g.lineTo(116, y + 34);
    g.lineTo(116, y + 48);
    g.lineTo(64, y + 14);
    g.lineTo(12, y + 48);
    g.closePath();
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBoardwalkTexture(): THREE.CanvasTexture {
  const [c, g] = cv(256, 256);
  g.fillStyle = "#9c6638";
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 24) {
    g.fillStyle = y % 48 === 0 ? "#8d592e" : "#a87040";
    g.fillRect(0, y, 256, 22);
    g.fillStyle = "#523015";
    g.fillRect(0, y + 22, 256, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(2, 12);
  return tex;
}

export class BattleArena {
  def: BattleArenaDef;
  group = new THREE.Group();
  sky!: THREE.Mesh;
  skyMat!: THREE.ShaderMaterial;
  itemBoxes: ArenaItemBox[] = [];
  anims: ((t: number) => void)[] = [];
  textures: THREE.Texture[] = [];
  private scene: THREE.Scene | null = null;

  constructor(def: BattleArenaDef) {
    this.def = def;
  }

  private tex(t: THREE.Texture) {
    this.textures.push(t);
    return t;
  }

  build(scene: THREE.Scene, aniso = 4) {
    this.scene = scene;
    scene.add(this.group);
    const D = this.def;
    const G = this.group;

    // Sky dome
    this.skyMat = makeSkyMaterial(D.sky);
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1400, 40, 20), this.skyMat);
    this.sky.renderOrder = -10;
    scene.add(this.sky);

    // Arena floor
    const floorTex = this.tex(makeFloorTexture(D.id));
    floorTex.anisotropy = aniso;
    const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: D.id === "battle_donut" ? 0.35 : 0.8, metalness: D.id === "battle_donut" ? 0.35 : 0.1 });
    if (D.shape === "circle") {
      const floor = new THREE.Mesh(new THREE.CylinderGeometry(D.radius + 1, D.radius + 2, 2, 64), floorMat);
      floor.position.y = -1;
      G.add(floor);
    } else {
      const floor = new THREE.Mesh(new THREE.BoxGeometry(D.halfX * 2 + 2, 2, D.halfZ * 2 + 2), floorMat);
      floor.position.y = -1;
      G.add(floor);
    }

    // Perimeter walls & theme-specific arena set pieces
    if (D.id === "battle_donut") this.buildDonutStadium();
    else if (D.id === "battle_haunted") this.buildHauntedCourtyard();
    else if (D.id === "battle_beach") this.buildTikiPier();
    else this.buildLavaFortress();

    // Cover pillars
    this.buildPillars();

    // Jump ramps
    this.buildRamps();

    // Item boxes: identical to the race-track item boxes (? texture, gold core, size, spin)
    const tex = this.tex(new THREE.CanvasTexture(itemCanvas()));
    const boxMat = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.8, transparent: true, opacity: 0.88, metalness: 0.3, roughness: 0.2 });
    const boxGeo = new THREE.BoxGeometry(2.2, 2.2, 2.2), coreGeo = new THREE.IcosahedronGeometry(0.8, 0);
    const core = new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
    for (const sp of D.itemSpawns) {
      const [x, z] = sp;
      const level: 1 | 2 = sp.length > 2 && sp[2] === 2 ? 2 : 1;
      const floorY = level === 2 ? DECK_Y : 0;
      const m = new THREE.Mesh(boxGeo, boxMat);
      m.add(new THREE.Mesh(coreGeo, core));
      m.position.set(x, floorY + 2.0, z);
      G.add(m);
      this.itemBoxes.push({ mesh: m, x, z, respawn: 0, baseY: floorY + 2.0, floorY, level });
    }

    this.buildUpperLevel();
  }

  /** Block Fort Level 2: 4 solid ground-to-rooftop blocks, 4 wide drive-up ramps, 4 wooden bridges. */
  private buildUpperLevel() {
    const D = this.def, G = this.group;
    if (!D.decks.length) return;
    const lava = D.id === "battle_volcano";
    const blocks = D.blocks ?? [];

    // ---------- textures ----------
    const [wc, wg] = cv(512, 512);
    if (lava) {
      wg.fillStyle = "#221a26"; wg.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 64) {
        const off = (y / 64) % 2 ? 64 : 0;
        for (let x = -64; x < 512; x += 128) {
          wg.fillStyle = ((x + y) / 64) % 3 === 0 ? "#2c2230" : "#261d2a";
          wg.fillRect(x + off + 3, y + 3, 122, 58);
        }
      }
      wg.strokeStyle = "#ff6a00"; wg.lineWidth = 3; wg.shadowColor = "#ff7a00"; wg.shadowBlur = 10;
      wg.beginPath(); wg.moveTo(40, 0); wg.lineTo(90, 120); wg.lineTo(60, 260); wg.lineTo(130, 400); wg.lineTo(110, 512); wg.stroke();
      wg.beginPath(); wg.moveTo(420, 0); wg.lineTo(380, 150); wg.lineTo(450, 300); wg.lineTo(400, 512); wg.stroke();
    } else {
      wg.fillStyle = "#ffffff"; wg.fillRect(0, 0, 512, 512);
      wg.strokeStyle = "rgba(0,0,0,0.28)"; wg.lineWidth = 6;
      for (let i = 0; i <= 512; i += 128) { wg.beginPath(); wg.moveTo(i, 0); wg.lineTo(i, 512); wg.stroke(); wg.beginPath(); wg.moveTo(0, i); wg.lineTo(512, i); wg.stroke(); }
      wg.fillStyle = "rgba(255,255,255,0.18)";
      for (let y = 0; y < 512; y += 128) for (let x = 0; x < 512; x += 128) wg.fillRect(x + 10, y + 10, 108, 20);
    }
    const wallTex = this.tex(new THREE.CanvasTexture(wc));
    wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;

    const [pc, pg] = cv(256, 256);
    pg.fillStyle = "#8a5a2b"; pg.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 32) {
      pg.fillStyle = (y / 32) % 2 ? "#9a6633" : "#7d4f25";
      pg.fillRect(0, y + 2, 256, 28);
      pg.fillStyle = "#3d2410"; pg.fillRect(0, y, 256, 2);
      pg.fillStyle = "#2a1a0c";
      for (let x = 12; x < 256; x += 64) { pg.beginPath(); pg.arc(x + ((y / 32) % 2) * 32, y + 16, 2.6, 0, Math.PI * 2); pg.fill(); }
    }
    const plankTex = this.tex(new THREE.CanvasTexture(pc));
    plankTex.wrapS = plankTex.wrapT = THREE.RepeatWrapping;
    plankTex.colorSpace = THREE.SRGBColorSpace;

    // ---------- solid blocks ----------
    for (const b of blocks) {
      const w = b.x1 - b.x0, l = b.z1 - b.z0;
      const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
      const wt = wallTex.clone(); wt.repeat.set(3, 2); wt.needsUpdate = true;
      const wallMat = lava
        ? new THREE.MeshStandardMaterial({ map: wt, color: 0xffffff, roughness: 0.9, metalness: 0.1 })
        : new THREE.MeshStandardMaterial({ map: wt, color: b.color, emissive: b.color, emissiveIntensity: 0.18, roughness: 0.45, metalness: 0.3 });
      const roofMat = lava
        ? new THREE.MeshStandardMaterial({ color: b.top, roughness: 0.85 })
        : new THREE.MeshStandardMaterial({ color: 0x1a0c38, emissive: 0x140830, roughness: 0.4, metalness: 0.4 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, DECK_Y, l), [wallMat, wallMat, roofMat, wallMat, wallMat, wallMat]);
      body.position.set(cx, DECK_Y / 2, cz);
      G.add(body);

      const trimMat = new THREE.MeshBasicMaterial({ color: lava ? 0xff7a00 : b.top });
      // glowing edge trim around the rooftop + base trim
      const trim = (y: number, t: number) => {
        const mk = (px: number, pz: number, sx: number, sz: number) => { const m = new THREE.Mesh(new THREE.BoxGeometry(sx, t, sz), trimMat); m.position.set(px, y, pz); G.add(m); };
        mk(cx, b.z0, w + 0.6, 0.6); mk(cx, b.z1, w + 0.6, 0.6);
        mk(b.x0, cz, 0.6, l + 0.6); mk(b.x1, cz, 0.6, l + 0.6);
      };
      trim(DECK_Y + 0.05, 0.35);
      trim(0.4, 0.8);
      // vertical corner trims
      for (const sx of [b.x0, b.x1]) for (const sz of [b.z0, b.z1]) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, DECK_Y, 0.9), trimMat);
        m.position.set(sx, DECK_Y / 2, sz); G.add(m);
      }

      if (lava) {
        // rooftop pad + battlements on the outer corner + corner braziers
        const pad = new THREE.Mesh(new THREE.BoxGeometry(w - 6, 0.12, l - 6), new THREE.MeshStandardMaterial({ color: 0x33262f, roughness: 0.9 }));
        pad.position.set(cx, DECK_Y + 0.06, cz); G.add(pad);
        const ox = Math.sign(cx), oz = Math.sign(cz);
        const stone = new THREE.MeshStandardMaterial({ color: 0x2e2430, roughness: 0.9 });
        for (let i = 0; i < 5; i++) {
          const m1 = new THREE.Mesh(new THREE.BoxGeometry(3, 1.8, 1.4), stone);
          m1.position.set(cx + ox * (FORT_H - 8 + 0) - ox * i * 6.5 * 0 + ox * (i - 2) * 0, 0, 0);
          m1.position.set(b.x0 + (ox > 0 ? w : 0) - ox * 0, DECK_Y + 0.9, cz + (i - 2) * 6.5);
          // outer x face battlements
          m1.position.x = ox > 0 ? b.x1 - 0.7 : b.x0 + 0.7;
          if (Math.abs(m1.position.z - (oz > 0 ? b.z1 : b.z0)) > 4) G.add(m1);
          const m2 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.8, 3), stone);
          m2.position.set(cx + (i - 2) * 6.5, DECK_Y + 0.9, oz > 0 ? b.z1 - 0.7 : b.z0 + 0.7);
          if (Math.abs(m2.position.x - (ox > 0 ? b.x1 : b.x0)) > 4) G.add(m2);
        }
        const bx = ox > 0 ? b.x1 - 3 : b.x0 + 3, bz = oz > 0 ? b.z1 - 3 : b.z0 + 3;
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 0.9, 1.2, 10), stone);
        bowl.position.set(bx, DECK_Y + 2.4, bz); G.add(bowl);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, 2, 8), stone);
        post.position.set(bx, DECK_Y + 1, bz); G.add(post);
        const fire = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 8), new THREE.MeshBasicMaterial({ color: 0xff8a1a }));
        fire.position.set(bx, DECK_Y + 4.2, bz); G.add(fire);
      } else {
        // neon rooftop pad in the block's color
        const pad = new THREE.Mesh(new THREE.BoxGeometry(w - 7, 0.1, l - 7), new THREE.MeshStandardMaterial({ color: b.top, emissive: b.top, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.3 }));
        pad.position.set(cx, DECK_Y + 0.05, cz); G.add(pad);
        const ring = new THREE.Mesh(new THREE.RingGeometry(7.5, 8.3, 40), new THREE.MeshBasicMaterial({ color: b.top, side: THREE.DoubleSide }));
        ring.rotation.x = -Math.PI / 2; ring.position.set(cx, DECK_Y + 0.12, cz); G.add(ring);
      }
    }

    // ---------- wooden bridges ----------
    const decks = D.decks;
    const plankSide = new THREE.MeshStandardMaterial({ color: 0x5a3718, roughness: 0.85 });
    const beamMat = new THREE.MeshStandardMaterial({ color: 0x4a2c12, roughness: 0.9, side: THREE.DoubleSide });
    const railMat = new THREE.MeshStandardMaterial({ color: 0x7a4c22, roughness: 0.8 });
    const blocksRects = blocks;
    const onBlock = (x: number, z: number) => blocksRects.some(b => x > b.x0 + 0.01 && x < b.x1 - 0.01 && z > b.z0 + 0.01 && z < b.z1 - 0.01);
    for (const d of decks) {
      const cx = (d.x0! + d.x1!) / 2, cz = (d.z0! + d.z1!) / 2;
      if (onBlock(cx, cz)) continue; // rooftop decks are the block tops
      const w = d.x1! - d.x0!, l = d.z1! - d.z0!;
      const alongX = w >= l;
      const pt = plankTex.clone(); pt.repeat.set(alongX ? w / 6 : w / 6, l / 6); pt.needsUpdate = true;
      const topMat = new THREE.MeshStandardMaterial({ map: pt, roughness: 0.75 });
      const T = 1.2;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(w, T, l), [plankSide, plankSide, topMat, plankSide, plankSide, plankSide]);
      slab.position.set(cx, DECK_Y - T / 2, cz);
      G.add(slab);
      // solid underside support beams (visible from Level 1)
      const span = alongX ? w : l;
      for (const t of [-span / 2 + 1.5, 0, span / 2 - 1.5]) {
        const beam = new THREE.Mesh(alongX ? new THREE.BoxGeometry(1.2, 0.9, l + 0.6) : new THREE.BoxGeometry(w + 0.6, 0.9, 1.2), beamMat);
        beam.position.set(cx + (alongX ? t : 0), DECK_Y - T - 0.45, cz + (alongX ? 0 : t));
        G.add(beam);
      }
      for (const s of [-1, 1]) {
        const lb = new THREE.Mesh(alongX ? new THREE.BoxGeometry(w, 0.8, 0.9) : new THREE.BoxGeometry(0.9, 0.8, l), beamMat);
        lb.position.set(cx + (alongX ? 0 : s * (w / 2 - 0.6)), DECK_Y - T - 0.4, cz + (alongX ? s * (l / 2 - 0.6) : 0));
        G.add(lb);
      }
      // low timber guardrails + posts along both long edges
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(alongX ? new THREE.BoxGeometry(w, 0.45, 0.45) : new THREE.BoxGeometry(0.45, 0.45, l), railMat);
        rail.position.set(cx + (alongX ? 0 : s * ((alongX ? l : w) / 2 - 0.3)), DECK_Y + 1.25, cz + (alongX ? s * (l / 2 - 0.3) : 0));
        G.add(rail);
        const n = Math.round(span / 5);
        for (let i = 0; i <= n; i++) {
          const t = -span / 2 + 0.4 + (span - 0.8) * (i / n);
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.5, 0.55), railMat);
          post.position.set(cx + (alongX ? t : s * (w / 2 - 0.3)), DECK_Y + 0.75, cz + (alongX ? s * (l / 2 - 0.3) : t));
          G.add(post);
        }
      }
    }

    // ---------- wide drive-up ramps ----------
    const acc = new THREE.Color(D.accent);
    const sideMat = lava
      ? new THREE.MeshStandardMaterial({ color: 0x1e161e, roughness: 0.9, side: THREE.DoubleSide })
      : new THREE.MeshStandardMaterial({ color: 0x160830, emissive: 0x220a44, roughness: 0.5, metalness: 0.4, side: THREE.DoubleSide });
    const rampTop = new THREE.MeshStandardMaterial({ map: this.tex(makeRampTexture(D.accent)), emissive: acc, emissiveIntensity: 0.3, roughness: 0.45, side: THREE.DoubleSide });
    for (const c of D.climbs) {
      const grp = new THREE.Group();
      const sh = new THREE.Shape();
      sh.moveTo(-c.len / 2, 0);
      sh.lineTo(c.len / 2, 0);
      sh.lineTo(c.len / 2, c.y1);
      sh.lineTo(-c.len / 2, c.y0);
      sh.closePath();
      const wedge = new THREE.ExtrudeGeometry(sh, { depth: c.halfW * 2, bevelEnabled: false });
      wedge.translate(0, 0, -c.halfW);
      wedge.rotateY(-Math.PI / 2);
      grp.add(new THREE.Mesh(wedge, sideMat));
      const slopeLen = Math.hypot(c.len, c.y1 - c.y0);
      const slopeAng = Math.atan2(c.y1 - c.y0, c.len);
      const top = new THREE.Mesh(new THREE.PlaneGeometry(c.halfW * 1.96, slopeLen), rampTop);
      top.rotation.x = -Math.PI / 2 - slopeAng;
      top.position.set(0, (c.y0 + c.y1) / 2 + 0.06, 0);
      grp.add(top);
      // glowing edge strips along the ramp sides
      for (const s of [-1, 1]) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.3, slopeLen), new THREE.MeshBasicMaterial({ color: lava ? 0xff8a00 : 0x39ff14 }));
        strip.position.set(s * (c.halfW - 0.2), (c.y0 + c.y1) / 2 + 0.2, 0);
        strip.rotation.x = -slopeAng;
        grp.add(strip);
      }
      grp.position.set(c.x, 0, c.z);
      grp.rotation.y = Math.atan2(c.dx, c.dz);
      G.add(grp);
    }
  }

  private buildDonutStadium() {
    const G = this.group;
    const R = this.def.radius;

    // Glowing arena rim wall
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x220845, emissive: 0x00aaff, emissiveIntensity: 0.45, roughness: 0.3, metalness: 0.6 });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.4, R + 1.4, 3.6, 64, 1, true), wallMat);
    wall.position.y = 1.8;
    wall.material.side = THREE.DoubleSide;
    G.add(wall);

    const rimNeon = new THREE.Mesh(new THREE.TorusGeometry(R + 0.5, 0.45, 10, 72), new THREE.MeshBasicMaterial({ color: 0x00f0ff }));
    rimNeon.rotation.x = Math.PI / 2;
    rimNeon.position.y = 3.6;
    G.add(rimNeon);

    const rimNeon2 = new THREE.Mesh(new THREE.TorusGeometry(R - 0.1, 0.35, 8, 72), new THREE.MeshBasicMaterial({ color: 0xff2bd6 }));
    rimNeon2.rotation.x = Math.PI / 2;
    rimNeon2.position.y = 0.55;
    G.add(rimNeon2);

    // Tiered spectator grandstands all around the stadium
    const standMat = new THREE.MeshStandardMaterial({ color: 0x16052a, roughness: 0.6, metalness: 0.3 });
    for (let tier = 0; tier < 3; tier++) {
      const rIn = R + 4 + tier * 7;
      const y = 3 + tier * 4.5;
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(rIn + 6, rIn, 3.5, 48, 1, true), standMat);
      ring.position.y = y;
      ring.material.side = THREE.DoubleSide;
      G.add(ring);

      // Animated crowd lights along each tier
      const count = 44 + tier * 10;
      const cols = [0x39ff14, 0xff2bd6, 0x00f0ff, 0xffd700];
      const dotGeo = new THREE.BoxGeometry(1.1, 1.3, 1.1);
      const crowd = new THREE.InstancedMesh(dotGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), count);
      const dummy = new THREE.Object3D();
      const c = new THREE.Color();
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        dummy.position.set(Math.cos(a) * (rIn + 2.5), y + 2.2, Math.sin(a) * (rIn + 2.5));
        dummy.lookAt(0, y + 2.2, 0);
        dummy.updateMatrix();
        crowd.setMatrixAt(i, dummy.matrix);
        c.setHex(cols[(i + tier) % cols.length]);
        crowd.setColorAt(i, c);
      }
      G.add(crowd);
      this.anims.push(t => { crowd.position.y = Math.sin(t * 5 + tier) * 0.25; });
    }

    // Floating orbital rings & 4 overhead neon jumbotrons
    const orb1 = new THREE.Mesh(new THREE.TorusGeometry(R + 18, 1.1, 12, 72), new THREE.MeshBasicMaterial({ color: 0xff2bd6 }));
    orb1.position.y = 34; orb1.rotation.x = Math.PI / 2 + 0.18;
    G.add(orb1);
    const orb2 = new THREE.Mesh(new THREE.TorusGeometry(R + 26, 0.9, 10, 72), new THREE.MeshBasicMaterial({ color: 0x39ff14 }));
    orb2.position.y = 44; orb2.rotation.x = Math.PI / 2 - 0.15;
    G.add(orb2);
    this.anims.push(t => { orb1.rotation.z = t * 0.25; orb2.rotation.z = -t * 0.18; });

    const jumboMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1a0833, emissive: 0xff2bd6, emissiveIntensity: 0.35 });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const g = new THREE.Group();
      const board = new THREE.Mesh(new THREE.BoxGeometry(22, 9, 1.8), frameMat);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(19, 6.8), jumboMat);
      screen.position.z = 1.0;
      g.add(board, screen);
      g.position.set(Math.cos(a) * (R + 16), 28, Math.sin(a) * (R + 16));
      g.lookAt(0, 14, 0);
      G.add(g);
    }
  }

  private buildHauntedCourtyard() {
    const G = this.group;
    const R = this.def.radius;

    // Surrounding dark forest floor beyond courtyard
    const outer = new THREE.Mesh(new THREE.RingGeometry(R, R + 220, 48), new THREE.MeshStandardMaterial({ color: 0x0e0718, roughness: 0.95 }));
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = -0.15;
    G.add(outer);

    // Spooky stone ruin perimeter wall
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x2d203d, roughness: 0.9, metalness: 0.08 });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.5, R + 2.2, 4.2, 48, 1, true), stoneMat);
    wall.position.y = 2.1;
    wall.material.side = THREE.DoubleSide;
    G.add(wall);

    // Glowing moss/rune band on inner wall
    const runeBand = new THREE.Mesh(new THREE.TorusGeometry(R + 0.1, 0.32, 8, 64), new THREE.MeshBasicMaterial({ color: 0x39ff14 }));
    runeBand.rotation.x = Math.PI / 2;
    runeBand.position.y = 1.4;
    G.add(runeBand);

    // Giant drive-through Hollow Tree Arch over the center crossroad (along Z axis, spanning x = -17 to +17)
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x331d3d, roughness: 0.95 });
    const archGeo = new THREE.CylinderGeometry(18.5, 19, 30, 24, 1, true, 0, Math.PI);
    archGeo.rotateZ(Math.PI / 2);
    archGeo.rotateY(Math.PI / 2);
    const arch = new THREE.Mesh(archGeo, barkMat);
    arch.material.side = THREE.DoubleSide;
    arch.position.set(0, 0.4, 0);
    G.add(arch);

    // Glowing neon runes lining inside of the hollow tree arch
    const glowArch = new THREE.Mesh(new THREE.TorusGeometry(17.4, 0.5, 8, 32, Math.PI), new THREE.MeshBasicMaterial({ color: 0xd84bff }));
    glowArch.position.set(0, 0.4, -14.8);
    G.add(glowArch);
    const glowArch2 = glowArch.clone();
    glowArch2.position.set(0, 0.4, 14.8);
    G.add(glowArch2);

    // Gnarled crown branches atop hollow tree
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x2a0f44, emissive: 0x39ff14, emissiveIntensity: 0.2, roughness: 0.8 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const b = new THREE.Mesh(new THREE.ConeGeometry(6.5, 15, 7), foliageMat);
      b.position.set(Math.cos(a) * 13, 23 + (i % 2) * 4, Math.sin(a) * 13);
      b.rotation.z = Math.cos(a) * 0.4;
      G.add(b);
    }

    // Ring of towering living haunted trees around the perimeter with glowing eyes
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x281430, roughness: 0.95 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x39ff14 });
    const eyeMat2 = new THREE.MeshBasicMaterial({ color: 0xff2bd6 });
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const dist = R + 6 + (i % 3) * 4;
      const tree = new THREE.Group();
      const h = 18 + (i % 4) * 5;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 3.2, h, 8), trunkMat);
      trunk.position.y = h / 2;
      tree.add(trunk);
      const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(6.5, 0), foliageMat);
      canopy.position.y = h + 2;
      tree.add(canopy);
      const em = i % 2 === 0 ? eyeMat : eyeMat2;
      const eL = new THREE.Mesh(new THREE.SphereGeometry(0.65, 8, 6), em); eL.position.set(-0.9, 8.5, 2.2);
      const eR = new THREE.Mesh(new THREE.SphereGeometry(0.65, 8, 6), em); eR.position.set(0.9, 8.5, 2.2);
      tree.add(eL, eR);
      tree.position.set(Math.cos(a) * dist, 0, Math.sin(a) * dist);
      tree.lookAt(0, 0, 0);
      G.add(tree);
      this.anims.push(t => { tree.rotation.x = Math.sin(t * 1.4 + i) * 0.06; });
    }

    // Floating bioluminescent wisps drifting around the courtyard
    const wispGeo = new THREE.SphereGeometry(0.75, 10, 8);
    for (let i = 0; i < 16; i++) {
      const col = i % 3 === 0 ? 0x39ff14 : i % 3 === 1 ? 0xd84bff : 0x00f0ff;
      const wisp = new THREE.Mesh(wispGeo, new THREE.MeshBasicMaterial({ color: col }));
      const a0 = (i / 16) * Math.PI * 2;
      const rr = 18 + (i % 4) * 11;
      G.add(wisp);
      this.anims.push(t => {
        const a = a0 + t * (0.18 + (i % 3) * 0.05);
        wisp.position.set(Math.cos(a) * rr, 6 + Math.sin(t * 2.4 + i) * 2.2, Math.sin(a) * rr);
      });
    }
  }

  private buildTikiPier() {
    const G = this.group;
    const hx = this.def.halfX, hz = this.def.halfZ;

    // Sparkling turquoise ocean surrounding the pier
    const seaMat = new THREE.MeshStandardMaterial({ color: 0x00a8c6, emissive: 0x003e52, emissiveIntensity: 0.35, roughness: 0.25, metalness: 0.35 });
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(1100, 1100), seaMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -1.6;
    G.add(sea);
    this.anims.push(t => { sea.position.y = -1.6 + Math.sin(t * 1.6) * 0.25; });

    // Wooden boardwalk cross-lanes across the sandbar
    const bwTex = this.tex(makeBoardwalkTexture());
    const bwMat = new THREE.MeshStandardMaterial({ map: bwTex, roughness: 0.85 });
    const laneZ = new THREE.Mesh(new THREE.PlaneGeometry(24, hz * 2 - 2), bwMat);
    laneZ.rotation.x = -Math.PI / 2; laneZ.position.y = 0.04;
    G.add(laneZ);
    const laneX = new THREE.Mesh(new THREE.PlaneGeometry(hx * 2 - 2, 24), bwMat);
    laneX.rotation.x = -Math.PI / 2; laneX.position.y = 0.05;
    G.add(laneX);

    // Timber pier railing perimeter with glowing tiki torches
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b3e1b, roughness: 0.9 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0xd9a86c, roughness: 0.8 });
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
    const sides: [number, number, number, number][] = [
      [0, -hz - 0.8, hx * 2 + 2, 1.4],
      [0, hz + 0.8, hx * 2 + 2, 1.4],
      [-hx - 0.8, 0, 1.4, hz * 2 + 2],
      [hx + 0.8, 0, 1.4, hz * 2 + 2],
    ];
    for (const [x, z, w, d] of sides) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(w, 2.2, d), woodMat);
      curb.position.set(x, 1.1, z);
      G.add(curb);
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.4, d), railMat);
      topRail.position.set(x, 2.6, z);
      G.add(topRail);
    }

    // Perimeter torch posts
    for (let i = -100; i <= 100; i += 25) {
      for (const [px, pz] of [[i, -hz - 0.8], [i, hz + 0.8], [-hx - 0.8, i], [hx + 0.8, i]]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 5.2, 8), woodMat);
        post.position.set(px, 2.6, pz);
        G.add(post);
        const fl = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.6, 6), flameMat);
        fl.position.set(px, 5.8, pz);
        G.add(fl);
      }
    }

    // Surrounding tropical palm islands & sailboats
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xe6bf74, roughness: 0.9 });
    const palmLeafMat = new THREE.MeshStandardMaterial({ color: 0x22aa33, roughness: 0.7 });
    const islands: [number, number, number][] = [
      [-185, -150, 26], [190, -160, 30], [-195, 165, 28], [185, 175, 24], [0, -215, 36],
    ];
    for (const [ix, iz, ir] of islands) {
      const isl = new THREE.Mesh(new THREE.CylinderGeometry(ir * 0.65, ir, 4, 14), sandMat);
      isl.position.set(ix, -0.5, iz);
      G.add(isl);
      for (let p = 0; p < 3; p++) {
        const px = ix + (p - 1) * 6, pz = iz + ((p % 2) ? 4 : -4);
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.1, 14, 7), woodMat);
        tr.position.set(px, 7, pz); tr.rotation.z = (p - 1) * 0.18;
        G.add(tr);
        const crown = new THREE.Mesh(new THREE.ConeGeometry(5.5, 4, 7), palmLeafMat);
        crown.position.set(px - (p - 1) * 2.2, 14.5, pz);
        G.add(crown);
      }
    }

    // Sailboats gently bobbing on the turquoise ocean
    const hullMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
    const sailMat = new THREE.MeshBasicMaterial({ color: 0xffebcc, side: THREE.DoubleSide });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const boat = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.6, 8.5), hullMat);
      const sail = new THREE.Mesh(new THREE.ConeGeometry(3.4, 9.5, 3), sailMat);
      sail.position.y = 5.4;
      boat.add(hull, sail);
      boat.position.set(Math.cos(a) * 95, -0.8, Math.sin(a) * 95);
      boat.rotation.y = a + Math.PI / 2;
      G.add(boat);
      this.anims.push(t => { boat.position.y = -0.8 + Math.sin(t * 2 + i) * 0.35; boat.rotation.z = Math.sin(t * 1.7 + i) * 0.08; });
    }
  }

  private buildLavaFortress() {
    const G = this.group;
    const hx = this.def.halfX, hz = this.def.halfZ;

    // Glowing molten lava moat surrounding the fortress
    const lavaMat = new THREE.MeshBasicMaterial({ color: 0xff4500 });
    const lava = new THREE.Mesh(new THREE.PlaneGeometry(1100, 1100), lavaMat);
    lava.rotation.x = -Math.PI / 2;
    lava.position.y = -2.2;
    G.add(lava);
    this.anims.push(t => {
      const s = 0.5 + 0.5 * Math.sin(t * 2.5);
      lavaMat.color.setRGB(1.0, 0.22 + s * 0.16, 0.02);
    });

    // Dark obsidian battlement walls
    const obsMat = new THREE.MeshStandardMaterial({ color: 0x221b24, roughness: 0.75, metalness: 0.3 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xff6a00 });
    const sides: [number, number, number, number][] = [
      [0, -hz - 1.2, hx * 2 + 4, 2.4],
      [0, hz + 1.2, hx * 2 + 4, 2.4],
      [-hx - 1.2, 0, 2.4, hz * 2 + 4],
      [hx + 1.2, 0, 2.4, hz * 2 + 4],
    ];
    for (const [x, z, w, d] of sides) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 3.8, d), obsMat);
      wall.position.set(x, 1.9, z);
      G.add(wall);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(w > d ? w : 0.35, 0.4, d > w ? d : 0.35), glowMat);
      strip.position.set(x, 3.9, z);
      G.add(strip);
    }

    // Iron fire braziers along the fortress rim
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x332b36, metalness: 0.7, roughness: 0.4 });
    const fireMat = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
    for (let i = -96; i <= 96; i += 32) {
      for (const [bx, bz] of [[i, -hz - 1.2], [i, hz + 1.2], [-hx - 1.2, i], [hx + 1.2, i]]) {
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 0.9, 2.2, 8), ironMat);
        bowl.position.set(bx, 4.9, bz);
        G.add(bowl);
        const flame = new THREE.Mesh(new THREE.ConeGeometry(1.3, 3.4, 7), fireMat);
        flame.position.set(bx, 7.2, bz);
        G.add(flame);
      }
    }

    // Jagged erupting volcano peaks around the horizon
    const volMat = new THREE.MeshStandardMaterial({ color: 0x1d1218, roughness: 0.95 });
    const peakPos: [number, number, number, number][] = [
      [-215, -190, 60, 90], [220, -185, 66, 104], [-225, 200, 58, 86], [210, 205, 64, 96], [0, -240, 74, 112], [0, 245, 68, 98],
    ];
    for (const [vx, vz, vr, vh] of peakPos) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(vr, vh, 10, 1, false), volMat);
      cone.position.set(vx, vh / 2 - 4, vz);
      G.add(cone);
      const caldera = new THREE.Mesh(new THREE.CylinderGeometry(vr * 0.22, vr * 0.18, 3, 10), glowMat);
      caldera.position.set(vx, vh - 4, vz);
      G.add(caldera);
    }

    // Rising ember sparks
    const emberGeo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
    for (let i = 0; i < 20; i++) {
      const em = new THREE.Mesh(emberGeo, fireMat);
      const ex = (Math.random() - 0.5) * 240, ez = (Math.random() - 0.5) * 240;
      const ph = Math.random() * 20;
      G.add(em);
      this.anims.push(t => {
        const y = ((t * 4.5 + ph) % 26) + 1;
        em.position.set(ex + Math.sin(t * 2 + i) * 2, y, ez);
      });
    }
  }

  private buildPillars() {
    const G = this.group;
    for (const p of this.def.pillars) {
      if (p.solidOnly) continue;
      const col = p.color ?? 0x00f0ff;
      if (p.kind === "donutCore") {
        const core = new THREE.Mesh(
          new THREE.CylinderGeometry(p.r * 0.92, p.r, p.h, 24),
          new THREE.MeshStandardMaterial({ color: 0x1d093d, emissive: 0x220055, roughness: 0.3, metalness: 0.6 })
        );
        core.position.set(p.x, p.h / 2, p.z);
        G.add(core);
        const halo = new THREE.Mesh(new THREE.TorusGeometry(p.r + 1.2, 0.75, 12, 40), new THREE.MeshBasicMaterial({ color: 0x00f0ff }));
        halo.rotation.x = Math.PI / 2;
        halo.position.set(p.x, p.h + 1.5, p.z);
        G.add(halo);
        const halo2 = new THREE.Mesh(new THREE.TorusGeometry(p.r * 0.7, 0.55, 10, 32), new THREE.MeshBasicMaterial({ color: 0x39ff14 }));
        halo2.position.set(p.x, p.h + 5.5, p.z);
        G.add(halo2);
        this.anims.push(t => { halo2.rotation.y = t * 1.1; halo2.rotation.x = Math.sin(t) * 0.4; });
      } else if (p.kind === "neon") {
        const cyl = new THREE.Mesh(
          new THREE.CylinderGeometry(p.r * 0.85, p.r, p.h, 16),
          new THREE.MeshStandardMaterial({ color: 0x200a3c, metalness: 0.5, roughness: 0.35 })
        );
        cyl.position.set(p.x, p.h / 2, p.z);
        G.add(cyl);
        for (const yy of [1.5, p.h * 0.55, p.h - 0.5]) {
          const band = new THREE.Mesh(new THREE.TorusGeometry(p.r * 0.96, 0.28, 8, 24), new THREE.MeshBasicMaterial({ color: col }));
          band.rotation.x = Math.PI / 2;
          band.position.set(p.x, yy, p.z);
          G.add(band);
        }
      } else if (p.kind === "mushroom") {
        const stalk = new THREE.Mesh(
          new THREE.CylinderGeometry(p.r * 0.42, p.r * 0.65, p.h * 0.65, 12),
          new THREE.MeshStandardMaterial({ color: 0xeedcff, emissive: col, emissiveIntensity: 0.18, roughness: 0.75 })
        );
        stalk.position.set(p.x, p.h * 0.325, p.z);
        G.add(stalk);
        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(p.r * 1.35, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, roughness: 0.35 })
        );
        cap.position.set(p.x, p.h * 0.6, p.z);
        G.add(cap);
      } else if (p.kind === "treeWall") {
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(p.r * 0.85, p.r, p.h * 0.6, 10),
          new THREE.MeshStandardMaterial({ color: 0x331d3d, roughness: 0.95 })
        );
        post.position.set(p.x, p.h * 0.3, p.z);
        G.add(post);
      } else if (p.kind === "tiki") {
        const totem = new THREE.Mesh(
          new THREE.CylinderGeometry(p.r * 0.8, p.r * 0.95, p.h, 10),
          new THREE.MeshStandardMaterial({ color: 0x7a4822, roughness: 0.85 })
        );
        totem.position.set(p.x, p.h / 2, p.z);
        G.add(totem);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(p.r * 0.9, 0.32, 8, 16), new THREE.MeshBasicMaterial({ color: col }));
        ring.rotation.x = Math.PI / 2; ring.position.set(p.x, p.h * 0.68, p.z);
        G.add(ring);
        const fl = new THREE.Mesh(new THREE.ConeGeometry(1.4, 3.0, 7), new THREE.MeshBasicMaterial({ color: 0xffaa00 }));
        fl.position.set(p.x, p.h + 1.5, p.z);
        G.add(fl);
      } else if (p.kind === "umbrella") {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, p.h, 8), new THREE.MeshStandardMaterial({ color: 0xf5e6c8 }));
        pole.position.set(p.x, p.h / 2, p.z);
        G.add(pole);
        const top = new THREE.Mesh(new THREE.ConeGeometry(p.r * 1.45, 2.5, 10), new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 }));
        top.position.set(p.x, p.h, p.z);
        G.add(top);
      } else if (p.kind === "bastion") {
        const blk = new THREE.Mesh(
          new THREE.CylinderGeometry(p.r * 0.88, p.r, p.h, 8),
          new THREE.MeshStandardMaterial({ color: 0x261d26, roughness: 0.75, metalness: 0.35 })
        );
        blk.position.set(p.x, p.h / 2, p.z);
        G.add(blk);
        const vent = new THREE.Mesh(new THREE.TorusGeometry(p.r * 0.96, 0.38, 8, 16), new THREE.MeshBasicMaterial({ color: 0xff5500 }));
        vent.rotation.x = Math.PI / 2; vent.position.set(p.x, p.h * 0.5, p.z);
        G.add(vent);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(2.2, 4.2, 7), new THREE.MeshBasicMaterial({ color: 0xff8800 }));
        cap.position.set(p.x, p.h + 2.0, p.z);
        G.add(cap);
      } else if (p.kind === "altar") {
        const base = new THREE.Mesh(
          new THREE.CylinderGeometry(p.r * 0.85, p.r, p.h * 0.65, 8),
          new THREE.MeshStandardMaterial({ color: 0x24161e, roughness: 0.7, metalness: 0.4 })
        );
        base.position.set(p.x, p.h * 0.325, p.z);
        G.add(base);
        const magma = new THREE.Mesh(new THREE.TorusGeometry(p.r * 0.88, 0.5, 10, 24), new THREE.MeshBasicMaterial({ color: 0xff5500 }));
        magma.rotation.x = Math.PI / 2; magma.position.set(p.x, p.h * 0.66, p.z);
        G.add(magma);
        const orb = new THREE.Mesh(new THREE.OctahedronGeometry(2.4, 0), new THREE.MeshBasicMaterial({ color: 0xffaa00 }));
        orb.position.set(p.x, p.h + 2.2, p.z);
        G.add(orb);
        this.anims.push(t => { orb.rotation.y = t * 1.6; orb.position.y = p.h + 2.2 + Math.sin(t * 3) * 0.6; });
      }
    }
  }

  private buildRamps() {
    const G = this.group;
    const tex = this.tex(makeRampTexture(this.def.accent));
    const topMat = new THREE.MeshStandardMaterial({ map: tex, emissive: new THREE.Color(this.def.accent), emissiveIntensity: 0.32, roughness: 0.4 });
    const sideMat = new THREE.MeshStandardMaterial({ color: 0x2a1b38, roughness: 0.8 });

    for (const r of this.def.ramps) {
      const grp = new THREE.Group();
      // Wedge geometry: low at -len/2, high at +len/2 along local +Z
      const sh = new THREE.Shape();
      sh.moveTo(-r.len / 2, 0);
      sh.lineTo(r.len / 2, 0);
      sh.lineTo(r.len / 2, r.height);
      sh.closePath();
      const wedge = new THREE.ExtrudeGeometry(sh, { depth: r.halfW * 2, bevelEnabled: false });
      wedge.translate(0, 0, -r.halfW);
      wedge.rotateY(-Math.PI / 2);
      const body = new THREE.Mesh(wedge, sideMat);
      grp.add(body);

      const slopeLen = Math.hypot(r.len, r.height);
      const slopeAng = Math.atan2(r.height, r.len);
      const deck = new THREE.Mesh(new THREE.PlaneGeometry(r.halfW * 1.96, slopeLen), topMat);
      deck.rotation.x = -Math.PI / 2 - slopeAng;
      deck.position.set(0, r.height / 2 + 0.06, 0);
      grp.add(deck);

      grp.position.set(r.x, 0, r.z);
      // Local +Z maps to (r.dx, r.dz)
      grp.rotation.y = Math.atan2(r.dx, r.dz);
      G.add(grp);
    }
  }

  /** Keep a circle (kart or projectile) inside the arena perimeter wall. */
  clampToArena(x: number, z: number, radius: number): { x: number; z: number; hit: boolean; nx: number; nz: number } {
    const D = this.def;
    if (D.shape === "circle") {
      const maxR = D.radius - radius;
      const dist = Math.hypot(x, z);
      if (dist > maxR && dist > 0.001) {
        const nx = -x / dist, nz = -z / dist;
        return { x: (x / dist) * maxR, z: (z / dist) * maxR, hit: true, nx, nz };
      }
      return { x, z, hit: false, nx: 0, nz: 0 };
    } else {
      const maxX = D.halfX - radius;
      const maxZ = D.halfZ - radius;
      let cx = x, cz = z, hit = false, nx = 0, nz = 0;
      if (cx > maxX) { cx = maxX; hit = true; nx = -1; }
      else if (cx < -maxX) { cx = -maxX; hit = true; nx = 1; }
      if (cz > maxZ) { cz = maxZ; hit = true; nz = -1; }
      else if (cz < -maxZ) { cz = -maxZ; hit = true; nz = 1; }
      // Rounded corners
      const ix = maxX - D.cornerR, iz = maxZ - D.cornerR;
      if (Math.abs(cx) > ix && Math.abs(cz) > iz) {
        const sx = Math.sign(cx), sz = Math.sign(cz);
        const dx = cx - sx * ix, dz = cz - sz * iz;
        const dd = Math.hypot(dx, dz);
        if (dd > D.cornerR && dd > 0.001) {
          cx = sx * ix + (dx / dd) * D.cornerR;
          cz = sz * iz + (dz / dd) * D.cornerR;
          hit = true;
          nx = -dx / dd;
          nz = -dz / dd;
        }
      }
      return { x: cx, z: cz, hit, nx, nz };
    }
  }

  deckCovers(d: ArenaDeck, x: number, z: number): boolean {
    if (d.kind === "ring") { const r = Math.hypot(x, z); return r >= d.r0! && r <= d.r1! + 0.5; }
    return x >= d.x0! && x <= d.x1! && z >= d.z0! && z <= d.z1!;
  }

  /** Height-aware floor support. Upper decks only support when currentY >= deckY - 1.5 (below that you are on Level 1 underneath). */
  getArenaFloorY(x: number, z: number, currentY: number): number {
    let best = 0;
    for (const r of this.def.ramps) {
      const rx = x - r.x, rz = z - r.z;
      const along = rx * r.dx + rz * r.dz;
      const across = rx * (-r.dz) + rz * r.dx;
      if (Math.abs(across) <= r.halfW + 0.6 && along >= -r.len / 2 && along <= r.len / 2 + 0.3) {
        const h = THREE.MathUtils.clamp((along + r.len / 2) / r.len, 0, 1) * r.height;
        if (currentY >= h - 1.2) best = Math.max(best, h);
      }
    }
    for (const c of this.def.climbs) {
      const rx = x - c.x, rz = z - c.z;
      const along = rx * c.dx + rz * c.dz;
      const across = rx * (-c.dz) + rz * c.dx;
      if (Math.abs(across) <= c.halfW + 0.3 && along >= -c.len / 2 && along <= c.len / 2 + 0.6) {
        const h = c.y0 + THREE.MathUtils.clamp((along + c.len / 2) / c.len, 0, 1) * (c.y1 - c.y0);
        if (currentY >= h - 1.6) best = Math.max(best, h);
      }
    }
    for (const d of this.def.decks) {
      if (currentY >= d.y - 1.5 && this.deckCovers(d, x, z)) best = Math.max(best, d.y);
    }
    return best;
  }

  /** Is (x, z) on a drive-up ramp footprint (used to let karts climb onto blocks)? */
  onClimbRamp(x: number, z: number, margin = 0): boolean {
    for (const c of this.def.climbs) {
      const rx = x - c.x, rz = z - c.z;
      const along = rx * c.dx + rz * c.dz;
      const across = rx * (-c.dz) + rz * c.dx;
      if (Math.abs(across) <= c.halfW + margin && along >= -c.len / 2 - margin && along <= c.len / 2 + 1.0) return true;
    }
    return false;
  }

  /**
   * Solid fort blocks: on Level 1 (below the rooftop) the block walls push karts/projectiles out.
   * On Level 2, karts on a rooftop are pushed back onto it if they slide past an edge? No: edges are open drop-offs,
   * so Level 2 objects are never blocked here.
   */
  resolveBlocks(x: number, z: number, radius: number, currentY: number): { x: number; z: number; hit: boolean; nx: number; nz: number } {
    const blocks = this.def.blocks;
    if (!blocks || !blocks.length || currentY >= DECK_Y - 1.5) return { x, z, hit: false, nx: 0, nz: 0 };
    let cx = x, cz = z, hit = false, nx = 0, nz = 0;
    for (const b of blocks) {
      const x0 = b.x0 - radius, x1 = b.x1 + radius, z0 = b.z0 - radius, z1 = b.z1 + radius;
      if (cx <= x0 || cx >= x1 || cz <= z0 || cz >= z1) continue;
      // a kart climbing the ramp attached to this block is allowed through near the crest
      if (currentY > 0.6 && this.onClimbRamp(cx, cz, radius)) continue;
      const dl = cx - x0, dr = x1 - cx, db = cz - z0, dt = z1 - cz;
      const m = Math.min(dl, dr, db, dt);
      if (m === dl) { cx = x0; nx = -1; nz = 0; }
      else if (m === dr) { cx = x1; nx = 1; nz = 0; }
      else if (m === db) { cz = z0; nx = 0; nz = -1; }
      else { cz = z1; nx = 0; nz = 1; }
      hit = true;
    }
    return { x: cx, z: cz, hit, nx, nz };
  }

  /**
   * Solid ramp sides & backs. A drive-up ramp (climbs) or jump ramp is a solid wedge:
   * its left side, right side and tall back wall block any kart/projectile that is below the
   * ramp surface (kart.y < surface - thresh). The low front lip stays open, and anything
   * riding on / above the surface is never pushed. Pushes out along the nearest side/back face.
   */
  resolveRampSolids(x: number, z: number, radius: number, currentY: number): { x: number; z: number; hit: boolean; nx: number; nz: number } {
    let cx = x, cz = z, hit = false, nx = 0, nz = 0;
    type Wedge = { x: number; z: number; dx: number; dz: number; halfW: number; len: number; y0: number; y1: number; thresh: number };
    const wedges: Wedge[] = [];
    for (const c of this.def.climbs) wedges.push({ x: c.x, z: c.z, dx: c.dx, dz: c.dz, halfW: c.halfW, len: c.len, y0: c.y0, y1: c.y1, thresh: 0.85 });
    for (const r of this.def.ramps) wedges.push({ x: r.x, z: r.z, dx: r.dx, dz: r.dz, halfW: r.halfW, len: r.len, y0: 0, y1: r.height, thresh: 0.65 });
    for (const w of wedges) {
      const rx = cx - w.x, rz = cz - w.z;
      const along = rx * w.dx + rz * w.dz;
      const ax = -w.dz, az = w.dx;
      const across = rx * ax + rz * az;
      const aHalf = w.len / 2, cHalf = w.halfW;
      // outside the radius-expanded footprint (front side included: the low mouth is open anyway)
      if (along <= -aHalf - radius || along >= aHalf + radius) continue;
      if (Math.abs(across) >= cHalf + radius) continue;
      const u = THREE.MathUtils.clamp((along + aHalf) / w.len, 0, 1);
      const surf = w.y0 + u * (w.y1 - w.y0);
      if (currentY >= surf - w.thresh) continue;
      // push out through the nearest of: left side, right side, back (never the front mouth)
      const dRight = (cHalf + radius) - across;
      const dLeft = across + (cHalf + radius);
      const dBack = (aHalf + radius) - along;
      let px = 0, pz = 0;
      if (dBack <= dRight && dBack <= dLeft) {
        px = w.dx * dBack; pz = w.dz * dBack; nx = w.dx; nz = w.dz;
      } else if (dRight <= dLeft) {
        px = ax * dRight; pz = az * dRight; nx = ax; nz = az;
      } else {
        px = -ax * dLeft; pz = -az * dLeft; nx = -ax; nz = -az;
      }
      cx += px; cz += pz;
      hit = true;
    }
    return { x: cx, z: cz, hit, nx, nz };
  }

  /** Wooden bridge guardrails on Level 2: keep karts/projectiles on the bridge deck from passing through the side rails. */
  resolveBridgeRails(x: number, z: number, radius: number, currentY: number): { x: number; z: number; hit: boolean; nx: number; nz: number } {
    let cx = x, cz = z, hit = false, nx = 0, nz = 0;
    if (!this.def.decks.length || this.levelAt(currentY) !== 2) return { x, z, hit, nx, nz };
    const blocks = this.def.blocks ?? [];
    const inset = 0.45 + radius * 0.55;
    for (const d of this.def.decks) {
      const x0 = d.x0!, x1 = d.x1!, z0 = d.z0!, z1 = d.z1!;
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      if (blocks.some(b => mx > b.x0 + 0.01 && mx < b.x1 - 0.01 && mz > b.z0 + 0.01 && mz < b.z1 - 0.01)) continue; // rooftop, not a bridge
      const alongX = (x1 - x0) >= (z1 - z0);
      if (alongX) {
        if (cx < x0 - 0.2 || cx > x1 + 0.2) continue;
        // only constrain something that is on / crossing the bridge deck itself
        if (cz <= z0 - 0.3 || cz >= z1 + 0.3) continue;
        const lo = z0 + inset, hi = z1 - inset;
        if (cz < lo) { cz = lo; hit = true; nx = 0; nz = 1; }
        else if (cz > hi) { cz = hi; hit = true; nx = 0; nz = -1; }
      } else {
        if (cz < z0 - 0.2 || cz > z1 + 0.2) continue;
        if (cx <= x0 - 0.3 || cx >= x1 + 0.3) continue;
        const lo = x0 + inset, hi = x1 - inset;
        if (cx < lo) { cx = lo; hit = true; nx = 1; nz = 0; }
        else if (cx > hi) { cx = hi; hit = true; nx = -1; nz = 0; }
      }
    }
    return { x: cx, z: cz, hit, nx, nz };
  }

  /** 2 if standing on the upper deck, else 1. */
  levelAt(y: number): 1 | 2 { return this.def.decks.length && y >= DECK_Y - 1.5 ? 2 : 1; }

  /** Push out of interior cover pillars (Level-1-only columns are skipped for karts up on Level 2). */
  resolvePillars(x: number, z: number, radius: number, currentY = 0): { x: number; z: number; hit: boolean; nx: number; nz: number } {
    let cx = x, cz = z, hit = false, nx = 0, nz = 0;
    const upper = this.levelAt(currentY) === 2;
    for (const p of this.def.pillars) {
      if (p.level === 1 && upper) continue;
      const dx = cx - p.x, dz = cz - p.z;
      const minD = p.r + radius;
      const d2 = dx * dx + dz * dz;
      if (d2 < minD * minD) {
        const d = Math.sqrt(d2);
        const ux = d > 0.001 ? dx / d : 1, uz = d > 0.001 ? dz / d : 0;
        cx = p.x + ux * minD;
        cz = p.z + uz * minD;
        hit = true;
        nx = ux;
        nz = uz;
      }
    }
    return { x: cx, z: cz, hit, nx, nz };
  }

  /** Check if a kart is driving over any ramp; returns surface height & launch flag. */
  sampleRamp(x: number, z: number, fwdX: number, fwdZ: number): { onRamp: boolean; y: number; launch: boolean; launchVy: number } {
    for (const r of this.def.ramps) {
      const rx = x - r.x, rz = z - r.z;
      const along = rx * r.dx + rz * r.dz;
      const across = rx * (-r.dz) + rz * r.dx;
      if (Math.abs(across) <= r.halfW + 0.6 && along >= -r.len / 2 && along <= r.len / 2 + 1.2) {
        const u = THREE.MathUtils.clamp((along + r.len / 2) / r.len, 0, 1);
        const aligned = fwdX * r.dx + fwdZ * r.dz;
        const launch = u > 0.72 && aligned > 0.25;
        return { onRamp: true, y: u * r.height, launch, launchVy: r.launchVy };
      }
    }
    return { onRamp: false, y: 0, launch: false, launchVy: 0 };
  }

  update(t: number, dt: number) {
    for (const b of this.itemBoxes) {
      // same respawn pop, spin and tilt as the race-track item boxes
      if (b.respawn > 0) { b.respawn -= dt; b.mesh.visible = false; if (b.respawn <= 0) { b.mesh.visible = true; b.mesh.scale.setScalar(0.01); } }
      else { b.mesh.visible = true; b.mesh.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 6)); }
      b.mesh.rotation.y += dt * 1.6;
      b.mesh.rotation.x = Math.sin(t * 1.3 + b.z) * 0.4;
      b.mesh.position.y = b.baseY;
    }
    for (const fn of this.anims) fn(t);
  }

  dispose() {
    if (this.scene) {
      if (this.sky) this.scene.remove(this.sky);
      this.scene.remove(this.group);
    }
    this.group.traverse(o => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => x.dispose());
    });
    if (this.sky) { this.sky.geometry.dispose(); this.skyMat.dispose(); }
    for (const t of this.textures) t.dispose();
    this.textures = [];
    this.itemBoxes = [];
    this.anims = [];
    this.scene = null;
  }
}

/** Draw Level 2 decks (lighter accent fill) + drive-up ramps on a 2D map. */
function drawDeckShapes(g: CanvasRenderingContext2D, def: BattleArenaDef, mx: (x: number) => number, mz: (z: number) => number, sc: number) {
  if (!def.decks.length) return;
  g.save();
  const blocks = def.blocks ?? [];
  const isBlockDeck = (d: ArenaDeck) => { const cx = ((d.x0 ?? 0) + (d.x1 ?? 0)) / 2, cz = ((d.z0 ?? 0) + (d.z1 ?? 0)) / 2; return blocks.some(b => cx > b.x0 && cx < b.x1 && cz > b.z0 && cz < b.z1); };
  g.strokeStyle = "#ffffffcc";
  g.lineWidth = 1.5;
  // wooden bridges first (warm timber)
  for (const d of def.decks) {
    if (d.kind !== "rect" || !blocks.length || isBlockDeck(d)) continue;
    g.fillStyle = "#b5763a";
    g.fillRect(mx(d.x0!), mz(d.z0!), (d.x1! - d.x0!) * sc, (d.z1! - d.z0!) * sc);
    g.strokeRect(mx(d.x0!), mz(d.z0!), (d.x1! - d.x0!) * sc, (d.z1! - d.z0!) * sc);
  }
  // solid blocks in their fort colors
  for (const b of blocks) {
    g.fillStyle = "#" + b.top.toString(16).padStart(6, "0");
    g.fillRect(mx(b.x0), mz(b.z0), (b.x1 - b.x0) * sc, (b.z1 - b.z0) * sc);
    g.strokeRect(mx(b.x0), mz(b.z0), (b.x1 - b.x0) * sc, (b.z1 - b.z0) * sc);
  }
  g.fillStyle = def.accent + "55";
  for (const d of def.decks) {
    if (blocks.length) break;
    g.beginPath();
    if (d.kind === "ring") {
      g.arc(mx(0), mz(0), d.r1! * sc, 0, Math.PI * 2);
      g.arc(mx(0), mz(0), d.r0! * sc, 0, Math.PI * 2, true);
    } else {
      g.rect(mx(d.x0!), mz(d.z0!), (d.x1! - d.x0!) * sc, (d.z1! - d.z0!) * sc);
    }
    g.fill(); g.stroke();
  }
  g.fillStyle = "rgba(255,255,255,0.55)";
  for (const c of def.climbs) {
    g.save();
    g.translate(mx(c.x), mz(c.z));
    g.rotate(Math.atan2(c.dz, c.dx));
    g.fillRect(-c.len * sc * 0.5, -c.halfW * sc * 0.5, c.len * sc, c.halfW * sc);
    g.restore();
  }
  g.restore();
}

/** Draw a stylized arena map preview on a 160x100 canvas (for Setup cards). */
export function drawArenaPreview(cvs: HTMLCanvasElement, def: BattleArenaDef) {
  const g = cvs.getContext("2d")!;
  g.clearRect(0, 0, 160, 100);
  const cx = 80, cy = 50;
  const sc = def.shape === "circle" ? 40 / def.radius : 40 / Math.max(def.halfX, def.halfZ);

  g.save();
  g.shadowColor = def.accent;
  g.shadowBlur = 10;
  g.strokeStyle = def.accent;
  g.fillStyle = "rgba(30, 10, 50, 0.85)";
  g.lineWidth = 4;
  if (def.shape === "circle") {
    g.beginPath();
    g.arc(cx, cy, def.radius * sc, 0, Math.PI * 2);
    g.fill();
    g.stroke();
  } else {
    const w = def.halfX * 2 * sc, h = def.halfZ * 2 * sc, r = def.cornerR * sc;
    g.beginPath();
    g.roundRect(cx - w / 2, cy - h / 2, w, h, r);
    g.fill();
    g.stroke();
  }
  g.shadowBlur = 0;

  drawDeckShapes(g, def, (x: number) => cx + x * sc, (z: number) => cy + z * sc, sc);
  // Ramps
  g.fillStyle = "#ffffffaa";
  for (const rm of def.ramps) {
    g.save();
    g.translate(cx + rm.x * sc, cy + rm.z * sc);
    g.rotate(Math.atan2(rm.dz, rm.dx));
    g.fillRect(-rm.len * sc * 0.5, -rm.halfW * sc * 0.5, rm.len * sc, rm.halfW * sc);
    g.restore();
  }

  // Cover pillars
  g.fillStyle = def.accent;
  for (const p of def.pillars) {
    g.beginPath();
    g.arc(cx + p.x * sc, cy + p.z * sc, Math.max(2.5, p.r * sc), 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

/** Render the static 300x300 minimap background for an arena. */
export function buildArenaMinimapBase(cvs: HTMLCanvasElement, def: BattleArenaDef): { scale: number; cx: number; cz: number } {
  const g = cvs.getContext("2d")!;
  g.clearRect(0, 0, 300, 300);
  const maxR = def.shape === "circle" ? def.radius : Math.max(def.halfX, def.halfZ);
  const scale = 122 / maxR;
  const cx = 0, cz = 0;
  const mx = (x: number) => 150 + (x - cx) * scale;
  const mz = (z: number) => 150 + (z - cz) * scale;

  g.save();
  g.fillStyle = "rgba(18, 6, 36, 0.88)";
  g.strokeStyle = def.accent;
  g.lineWidth = 8;
  if (def.shape === "circle") {
    g.beginPath(); g.arc(150, 150, def.radius * scale, 0, Math.PI * 2); g.fill(); g.stroke();
  } else {
    const w = def.halfX * 2 * scale, h = def.halfZ * 2 * scale, r = def.cornerR * scale;
    g.beginPath(); g.roundRect(150 - w / 2, 150 - h / 2, w, h, r); g.fill(); g.stroke();
  }

  // Subtle grid crosshair
  g.strokeStyle = "rgba(255,255,255,0.12)";
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(30, 150); g.lineTo(270, 150); g.moveTo(150, 30); g.lineTo(150, 270); g.stroke();

  drawDeckShapes(g, def, mx, mz, scale);
  // Ramps
  g.fillStyle = "rgba(255,255,255,0.35)";
  for (const rm of def.ramps) {
    g.save();
    g.translate(mx(rm.x), mz(rm.z));
    g.rotate(Math.atan2(rm.dz, rm.dx));
    g.fillRect(-rm.len * scale * 0.5, -rm.halfW * scale * 0.5, rm.len * scale, rm.halfW * scale);
    g.restore();
  }

  // Pillars
  g.fillStyle = def.accent;
  g.strokeStyle = "#080016";
  g.lineWidth = 2;
  for (const p of def.pillars) {
    g.beginPath();
    g.arc(mx(p.x), mz(p.z), Math.max(4, p.r * scale), 0, Math.PI * 2);
    g.fill();
    g.stroke();
  }
  g.restore();
  return { scale, cx, cz };
}
