import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Hero, WeaponId } from "./data";
import { leafTex, carbonTex, treadTex, glowPadTex, envTex } from "./kart-textures";

export interface KartModel { root: THREE.Group; body: THREE.Group; wheels: THREE.Object3D[]; frontWheels: THREE.Object3D[]; flames: THREE.Mesh[]; glow: THREE.Mesh; cape?: THREE.Mesh; }

// ---------------------------------------------------------------- helpers
type V3 = THREE.Vector3;
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = v3(0, 1, 0);
const xf = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
  new THREE.Matrix4().compose(v3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), v3(sx, sy, sz));
/** matrix that stretches a unit-height (Y) geometry from a to b */
const seg = (a: V3, b: V3) => { const d = b.clone().sub(a); const len = d.length(); return new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()), v3(1, len, 1)); };
const clamp = THREE.MathUtils.clamp;
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Collects static parts per material and merges them into one draw call per material. */
class Parts {
  private lists = new Map<THREE.Material, THREE.BufferGeometry[]>();
  add(geo: THREE.BufferGeometry, mat: THREE.Material, m?: THREE.Matrix4) {
    let g = geo;
    if (g.index) { g = geo.toNonIndexed(); geo.dispose(); }
    if (m) g.applyMatrix4(m);
    for (const k of Object.keys(g.attributes)) if (k !== "position" && k !== "normal" && k !== "uv") g.deleteAttribute(k);
    g.clearGroups();
    let l = this.lists.get(mat); if (!l) this.lists.set(mat, l = []); l.push(g);
  }
  build(parent: THREE.Object3D) {
    const out: THREE.Mesh[] = [];
    for (const [mat, list] of this.lists) {
      const g = mergeGeometries(list, false); list.forEach(x => x.dispose()); if (!g) continue;
      const me = new THREE.Mesh(g, mat); parent.add(me); out.push(me);
    }
    this.lists.clear(); return out;
  }
}

/** side-profile (z,y) extruded across x, centred, with rounded bevels */
function sideExtrude(pts: number[][], width: number, bevel = 0.05, segs = 2) {
  const sh = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  const depth = Math.max(0.01, width - bevel * 2);
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: segs, curveSegments: 6 });
  g.translate(0, 0, -depth / 2); g.rotateY(-Math.PI / 2);
  return g;
}
function deform(g: THREE.BufferGeometry, fn: (x: number, y: number, z: number) => [number, number, number]) {
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const r = fn(p.getX(i), p.getY(i), p.getZ(i)); p.setXYZ(i, r[0], r[1], r[2]); }
  g.computeVertexNormals(); return g;
}
/** wing cross-section, leading edge toward +z */
const airfoil = (c: number, t: number) => [[c * 0.5, 0], [c * 0.4, t * 0.6], [c * 0.18, t], [-c * 0.2, t * 0.75], [-c * 0.5, t * 0.12], [-c * 0.5, -t * 0.04], [-c * 0.1, -t * 0.28], [c * 0.36, -t * 0.3]];
const cyl = (rt: number, rb: number, segs = 8) => new THREE.CylinderGeometry(rt, rb, 1, segs, 1);

// ---------------------------------------------------------------- per-hero design
interface KSpec {
  paint: number; paint2: number; trim: number; glowA: number; glowB: number; rim: number;
  w: number; taper: number; noseZ: number; tipY: number; hood: number; podW: number;
  bumper: "wing" | "armor" | "blade" | "splitter" | "split";
  wing: "dual" | "wide" | "tall" | "swan" | "low" | "split";
  exhaust: "twin" | "diag" | "center" | "quad" | "boosters";
  lights: "round" | "slant" | "strip";
  fR: number; rR: number; fW: number; rW: number; tF: number; tR: number; fZ: number; rZ: number;
  leaf: number; fenders?: boolean; ghost?: boolean; stripes?: boolean;
}
interface DSpec {
  suit: number; suit2: number; armor: number; trim: number; mask: number; eye: number; glove: number; hair: number;
  hairStyle: "swept" | "short" | "spiky" | "long" | "wavy"; beard?: "full" | "goatee"; visor?: boolean;
  pauldron: number; cape?: number; capeGlow?: number; aura?: boolean; badges?: boolean; pin?: boolean;
}
const K: Record<string, KSpec> = {
  chillblazer: { paint: 0x19c43a, paint2: 0x0e0e10, trim: 0xc8d0d8, glowA: 0x39ff14, glowB: 0x9dff5a, rim: 0x2a2a30, w: 1.25, taper: 0.3, noseZ: 2.95, tipY: 0.4, hood: 1, podW: 0.42,
    bumper: "wing", wing: "dual", exhaust: "twin", lights: "round", fR: 0.45, rR: 0.54, fW: 0.38, rW: 0.5, tF: 1.22, tR: 1.3, fZ: 1.3, rZ: -1.2, leaf: 0.95 },
  indica: { paint: 0x1a5a2a, paint2: 0x0b0f0b, trim: 0xd4a83a, glowA: 0xa6ff00, glowB: 0xd4ff5a, rim: 0xb8902a, w: 1.5, taper: 0.82, noseZ: 2.7, tipY: 0.55, hood: 1.12, podW: 0.55,
    bumper: "armor", wing: "wide", exhaust: "diag", lights: "strip", fR: 0.5, rR: 0.64, fW: 0.45, rW: 0.66, tF: 1.32, tR: 1.48, fZ: 1.36, rZ: -1.32, leaf: 0.95, fenders: true },
  sativa: { paint: 0x9fe01a, paint2: 0x183300, trim: 0xe8f060, glowA: 0xf5ff40, glowB: 0xc8ff1a, rim: 0x303034, w: 1.05, taper: 0.14, noseZ: 3.2, tipY: 0.36, hood: 0.92, podW: 0.34,
    bumper: "blade", wing: "tall", exhaust: "center", lights: "strip", fR: 0.43, rR: 0.52, fW: 0.36, rW: 0.48, tF: 1.18, tR: 1.26, fZ: 1.36, rZ: -1.2, leaf: 0.8, stripes: true },
  kush: { paint: 0x0e3a1c, paint2: 0x050806, trim: 0xc9a640, glowA: 0x22ff88, glowB: 0x7dffb0, rim: 0xc9a640, w: 1.45, taper: 0.55, noseZ: 2.9, tipY: 0.46, hood: 1.05, podW: 0.5,
    bumper: "splitter", wing: "swan", exhaust: "quad", lights: "slant", fR: 0.47, rR: 0.56, fW: 0.42, rW: 0.54, tF: 1.3, tR: 1.38, fZ: 1.34, rZ: -1.22, leaf: 1.1, fenders: true },
  ghost: { paint: 0x0b2219, paint2: 0x040806, trim: 0x6fffd0, glowA: 0x5dffd0, glowB: 0x39ff8a, rim: 0x101614, w: 1.2, taper: 0.42, noseZ: 2.95, tipY: 0.36, hood: 0.86, podW: 0.42,
    bumper: "splitter", wing: "low", exhaust: "twin", lights: "slant", fR: 0.44, rR: 0.52, fW: 0.38, rW: 0.5, tF: 1.22, tR: 1.3, fZ: 1.3, rZ: -1.2, leaf: 0.9, ghost: true },
  haze: { paint: 0x0f2466, paint2: 0x070b1c, trim: 0x9fb4ff, glowA: 0x39ff14, glowB: 0x33ccff, rim: 0x1a2040, w: 1.22, taper: 0.28, noseZ: 3.0, tipY: 0.4, hood: 0.98, podW: 0.4,
    bumper: "split", wing: "split", exhaust: "boosters", lights: "strip", fR: 0.44, rR: 0.53, fW: 0.38, rW: 0.5, tF: 1.22, tR: 1.3, fZ: 1.32, rZ: -1.2, leaf: 0.9, stripes: true },
};
const DR: Record<string, DSpec> = {
  chillblazer: { suit: 0x18a83a, suit2: 0x0c0c0e, armor: 0x1fd13a, trim: 0x9dff5a, mask: 0x22e04a, eye: 0xc6ff9a, glove: 0x0c0c0e, hair: 0x5a3416, hairStyle: "swept", pauldron: 1 },
  indica: { suit: 0x1d4a22, suit2: 0x0a0a0a, armor: 0x2b5a2b, trim: 0xd4a83a, mask: 0x1fbf3a, eye: 0xd4ff5a, glove: 0x0a0a0a, hair: 0x2b1a0c, hairStyle: "short", beard: "full", pauldron: 1.45 },
  sativa: { suit: 0x8fd61f, suit2: 0x173300, armor: 0xb8f02a, trim: 0xf5ff40, mask: 0xf5ff40, eye: 0xffffff, glove: 0x173300, hair: 0x8a5a22, hairStyle: "spiky", visor: true, pauldron: 0.85 },
  kush: { suit: 0x0f3a1a, suit2: 0x050505, armor: 0x164a26, trim: 0xc9a640, mask: 0x1fbf3a, eye: 0x9dffc8, glove: 0x050505, hair: 0x121212, hairStyle: "short", pauldron: 1.25, cape: 0x0b3a1c, capeGlow: 0x033a12, badges: true },
  ghost: { suit: 0x0d2a1e, suit2: 0x050807, armor: 0x0f3a2a, trim: 0x5dffd0, mask: 0x060807, eye: 0x7dffe0, glove: 0x050505, hair: 0x3a2414, hairStyle: "long", beard: "goatee", pauldron: 1.05, cape: 0x07140f, capeGlow: 0x0a4a33, aura: true },
  haze: { suit: 0x10204f, suit2: 0x0a1230, armor: 0x1a3070, trim: 0x39ff14, mask: 0x2aff4a, eye: 0xc6ff9a, glove: 0x0a1230, hair: 0x6b2f12, hairStyle: "wavy", pauldron: 0.85, pin: true },
};
const kSpec = (h: Hero): KSpec => K[h.id] ?? { ...K.chillblazer, paint: h.body, paint2: h.accent, glowA: h.glow };
const dSpec = (h: Hero): DSpec => DR[h.id] ?? { ...DR.chillblazer, suit: h.body, hair: h.hair };

// ---------------------------------------------------------------- model
export function buildKartModel(h: Hero): KartModel {
  const S = kSpec(h), D = dSpec(h);
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const env = envTex();
  const phys = (color: number, o: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color, metalness: 0.45, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08, envMap: env, envMapIntensity: 1.1, ...o });
  const std = (color: number, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, envMap: env, envMapIntensity: 0.7, ...o });
  const basic = (color: number, o: THREE.MeshBasicMaterialParameters = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });

  // --- materials (one set per kart; disposed by the game's per-mesh cleanup; textures are shared/cached)
  const paint = phys(S.paint, { emissive: S.paint, emissiveIntensity: 0.07 });
  const paint2 = phys(S.paint2, { metalness: 0.55, roughness: 0.32 });
  const paintDS = phys(S.paint, { emissive: S.paint, emissiveIntensity: 0.07, side: THREE.DoubleSide });
  const carbon = std(0xffffff, { map: carbonTex(), roughness: 0.38, metalness: 0.45 });
  const chrome = std(0xf2f2fa, { metalness: 1, roughness: 0.15, envMapIntensity: 1.4 });
  const trim = std(S.trim, { metalness: 1, roughness: 0.24, envMapIntensity: 1.3 });
  const dark = std(0x1c1c22, { metalness: 0.6, roughness: 0.4 });
  const glowA = basic(S.glowA), glowB = basic(S.glowB);
  const lampW = basic(0xf4fbff), lampR = basic(0xff2a4a);
  const leafM = basic(S.glowA, { map: leafTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
  const P = new Parts();

  // --- sculpted tub: side profile extruded, then tapered into the nose cone
  const N = S.noseZ, W = S.w, hh = S.hood, BV = 0.06;
  const taperAt = (z: number) => {
    if (z > 0.9) return 1 - (1 - S.taper) * smooth(Math.min(1, (z - 0.9) / (N - 0.9)));
    if (z < -1.3) return 1 - 0.14 * Math.min(1, (-1.3 - z) / 0.6);
    return 1;
  };
  const halfW = (z: number) => W / 2 * taperAt(z);
  const topPts: number[][] = [[N - 0.05, S.tipY + 0.07], [1.5, 0.7 * hh + 0.06], [0.8, 0.86 * hh]];
  const topY = (z: number) => {
    for (let i = 0; i < topPts.length - 1; i++) { const [z0, y0] = topPts[i], [z1, y1] = topPts[i + 1]; if (z <= z0 && z >= z1) return y0 + (y1 - y0) * (z - z0) / (z1 - z0) + BV * 0.8; }
    return topPts[topPts.length - 1][1] + BV * 0.8;
  };
  const tub = sideExtrude([[-1.85, 0.3], [N - 0.45, 0.3], [N, S.tipY - 0.05], ...topPts, [0.55, 0.8 * hh], [0.42, 0.62], [-0.95, 0.62], [-1.0, 0.98], [-1.55, 1.0], [-1.85, 0.82]], W, BV, 3);
  deform(tub, (x, y, z) => [x * taperAt(z), y, z]);
  P.add(tub, paint);
  // cockpit side walls + coaming
  for (const sg of [1, -1]) {
    P.add(new THREE.BoxGeometry(0.08, 0.2, 1.45), paint, xf(sg * (W / 2 - 0.04), 0.72, -0.25));
    P.add(new THREE.BoxGeometry(0.1, 0.035, 1.45), trim, xf(sg * (W / 2 - 0.04), 0.835, -0.25));
  }
  // carbon floor pan
  P.add(new THREE.BoxGeometry(W + 2 * S.podW - 0.1, 0.06, N + 1.55), carbon, xf(0, 0.25, (N - 0.3 - 1.85) / 2));
  // sidepods between the wheels
  const podX = W / 2 + S.podW / 2 - 0.04, podOut = podX + S.podW / 2;
  for (const sg of [1, -1]) {
    const pod = sideExtrude([[-0.6, 0.3], [0.62, 0.3], [0.76, 0.42], [0.6, 0.66], [-0.42, 0.74], [-0.66, 0.6]], S.podW, 0.05, 2);
    P.add(pod, paint2, xf(sg * podX));
    P.add(new THREE.BoxGeometry(S.podW * 0.7, 0.12, 0.05), dark, xf(sg * podX, 0.56, 0.66, -0.6)); // intake
    P.add(new THREE.BoxGeometry(S.podW * 0.6, 0.03, 0.04), glowB, xf(sg * podX, 0.47, 0.73));
    P.add(new THREE.BoxGeometry(0.02, 0.045, 1.15), glowA, xf(sg * (podOut + 0.006), 0.37, 0.05));
    P.add(new THREE.PlaneGeometry(0.4, 0.4), leafM, xf(sg * (podOut + 0.012), 0.54, 0.0, 0, sg * Math.PI / 2));
    // tub flank pinstripes
    P.add(new THREE.BoxGeometry(0.015, 0.03, 1.6), glowA, xf(sg * (W / 2 + 0.006), 0.84, -1.05));
    if (S.stripes) P.add(new THREE.BoxGeometry(0.015, 0.03, 1.6), glowB, xf(sg * (W / 2 + 0.006), 0.76, -1.05));
  }
  // hood: glowing leaf emblem + stripes
  const zc = Math.min(1.95, (N + 1.5) / 2 + 0.08), phi = Math.atan2(topPts[1][1] - topPts[0][1], topPts[0][0] - topPts[1][0]);
  const leafSz = Math.min(S.leaf, halfW(zc) * 2 * 0.95, (zc - 1.5) * 2.1);
  P.add(new THREE.PlaneGeometry(leafSz, leafSz), leafM, xf(0, topY(zc) + 0.012, zc, phi - Math.PI / 2, 0, Math.PI));
  if (S.stripes) {
    const z0 = 1.45, z1 = N - 0.45, L = (z0 - z1) === 0 ? 1 : Math.hypot(z1 - z0, topY(z1) - topY(z0));
    for (const sg of [1, -1]) P.add(new THREE.BoxGeometry(0.06, 0.012, L), glowB, xf(sg * halfW((z0 + z1) / 2) * 0.62, topY((z0 + z1) / 2) + 0.008, (z0 + z1) / 2, phi));
  } else {
    P.add(new THREE.BoxGeometry(0.05, 0.012, 0.9), glowA, xf(0, topY(1.15) + 0.006, 1.15, Math.atan2(topPts[2][1] - topPts[1][1], 0.7)));
  }
  if (S.trim === 0xc9a640 || S.trim === 0xd4a83a) for (const sg of [1, -1]) { // gold armour edging on hood
    const za = 1.1, zb = N - 0.35; const a = v3(sg * halfW(za) * 0.92, topY(za) - 0.02, za), b = v3(sg * halfW(zb) * 0.88, topY(zb) - 0.02, zb);
    P.add(cyl(0.035, 0.035, 6), trim, seg(a, b));
  }
  // headlights
  if (S.lights === "round") {
    const zl = N - 0.8;
    for (const sg of [1, -1]) {
      P.add(new THREE.SphereGeometry(0.085, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), lampW, xf(sg * halfW(zl) * 0.55, topY(zl) - 0.01, zl, phi));
      P.add(new THREE.TorusGeometry(0.092, 0.016, 5, 16), glowA, xf(sg * halfW(zl) * 0.55, topY(zl) - 0.005, zl, -Math.PI / 2 + phi));
    }
  } else if (S.lights === "slant") {
    const zl = N - 0.6;
    for (const sg of [1, -1]) {
      P.add(new THREE.BoxGeometry(0.34, 0.035, 0.05), lampW, xf(sg * halfW(zl) * 0.55, topY(zl) + 0.01, zl, phi, sg * 0.55));
      P.add(new THREE.BoxGeometry(0.3, 0.02, 0.03), glowA, xf(sg * halfW(zl + 0.12) * 0.5, topY(zl + 0.12) + 0.004, zl + 0.12, phi, sg * 0.55));
    }
  } else {
    const zl = N - 0.42;
    P.add(new THREE.BoxGeometry(halfW(zl) * 1.7, 0.035, 0.05), lampW, xf(0, topY(zl) + 0.006, zl, phi));
    P.add(new THREE.BoxGeometry(halfW(zl - 0.1) * 1.5, 0.02, 0.03), glowA, xf(0, topY(zl - 0.1) + 0.004, zl - 0.1, phi));
  }

  // --- front bumper / wing
  const fz = N - 0.2;
  if (S.bumper === "wing") {
    P.add(sideExtrude(airfoil(0.5, 0.08), 2.6, 0.02, 1), paint2, xf(0, 0.3, fz, -0.08));
    P.add(new THREE.BoxGeometry(2.55, 0.025, 0.03), glowA, xf(0, 0.34, fz + 0.25));
    for (const sg of [1, -1]) P.add(sideExtrude([[0.3, 0.18], [0.3, 0.42], [-0.25, 0.48], [-0.3, 0.18]], 0.05, 0.015, 1), paint, xf(sg * 1.3, 0, fz));
  } else if (S.bumper === "armor") {
    P.add(sideExtrude([[N - 0.55, 0.18], [N + 0.05, 0.18], [N + 0.14, 0.36], [N + 0.05, 0.58], [N - 0.55, 0.6]], 2.3, 0.08, 2), paint2);
    for (let i = 0; i < 3; i++) P.add(new THREE.BoxGeometry(1.5, 0.035, 0.03), glowA, xf(0, 0.29 + i * 0.1, N + 0.17));
    for (const sg of [1, -1]) {
      P.add(new THREE.BoxGeometry(0.35, 0.36, 0.12), trim, xf(sg * 1.0, 0.39, N + 0.11));
      P.add(new THREE.BoxGeometry(0.24, 0.05, 0.03), lampW, xf(sg * 1.0, 0.47, N + 0.18));
    }
  } else if (S.bumper === "blade") {
    P.add(sideExtrude(airfoil(0.55, 0.06), 2.8, 0.015, 1), paint2, xf(0, 0.24, fz + 0.05, -0.05));
    P.add(sideExtrude(airfoil(0.36, 0.05), 2.6, 0.015, 1), paint, xf(0, 0.36, fz - 0.2, -0.3));
    P.add(new THREE.BoxGeometry(2.75, 0.02, 0.03), glowA, xf(0, 0.27, fz + 0.33));
    for (const sg of [1, -1]) P.add(sideExtrude([[0.35, 0.16], [0.3, 0.52], [-0.45, 0.56], [-0.45, 0.16]], 0.05, 0.015, 1), paint2, xf(sg * 1.4, 0, fz));
  } else if (S.bumper === "splitter") {
    P.add(sideExtrude([[N - 0.75, 0.2], [N + 0.1, 0.2], [N + 0.16, 0.25], [N - 0.75, 0.3]], 2.3, 0.03, 1), carbon);
    P.add(new THREE.BoxGeometry(2.25, 0.02, 0.03), glowA, xf(0, 0.23, N + 0.18));
    for (const sg of [1, -1]) P.add(sideExtrude([[0.2, 0.25], [0.0, 0.5], [-0.5, 0.45], [-0.45, 0.25]], 0.05, 0.015, 1), paint, xf(sg * 1.12, 0, N - 0.2, 0, sg * 0.2));
  } else { // split
    for (const sg of [1, -1]) {
      P.add(sideExtrude(airfoil(0.5, 0.07), 1.1, 0.02, 1), paint, xf(sg * 0.72, 0.3, fz - 0.1, -0.1, sg * 0.32));
      P.add(new THREE.BoxGeometry(1.05, 0.02, 0.03), glowB, xf(sg * 0.68, 0.34, fz + 0.06, 0, sg * 0.32));
      P.add(sideExtrude([[0.25, 0.18], [0.2, 0.46], [-0.3, 0.46], [-0.3, 0.18]], 0.05, 0.015, 1), paint2, xf(sg * 1.25, 0, fz - 0.32));
    }
  }

  // --- rear wing
  const wingEnd = (x: number, y0: number, y1: number, z: number, m: THREE.Material) => P.add(sideExtrude([[0.3, y0], [0.38, y1], [-0.42, y1 + 0.06], [-0.45, y0]], 0.06, 0.015, 1), m, xf(x, 0, z));
  if (S.wing === "dual") {
    P.add(sideExtrude(airfoil(0.55, 0.09), 2.2, 0.02, 1), paint, xf(0, 1.42, -1.75, -0.12));
    P.add(sideExtrude(airfoil(0.38, 0.07), 2.2, 0.02, 1), paint2, xf(0, 1.66, -1.92, -0.3));
    P.add(new THREE.BoxGeometry(2.2, 0.03, 0.03), glowA, xf(0, 1.74, -2.1));
    for (const sg of [1, -1]) { wingEnd(sg * 1.12, 1.0, 1.75, -1.82, paint2); P.add(new THREE.BoxGeometry(0.06, 0.45, 0.2), dark, xf(sg * 0.4, 1.18, -1.7)); }
  } else if (S.wing === "wide") {
    P.add(sideExtrude(airfoil(0.75, 0.14), 2.7, 0.03, 2), paint, xf(0, 1.32, -1.8, -0.1));
    P.add(new THREE.BoxGeometry(2.6, 0.035, 0.035), glowA, xf(0, 1.4, -2.18));
    for (const sg of [1, -1]) { wingEnd(sg * 1.36, 0.95, 1.55, -1.8, trim); P.add(new THREE.BoxGeometry(0.12, 0.35, 0.3), dark, xf(sg * 0.55, 1.13, -1.75)); }
  } else if (S.wing === "tall") {
    P.add(sideExtrude(airfoil(0.55, 0.08), 2.2, 0.02, 1), paint, xf(0, 1.95, -1.9, -0.18));
    P.add(new THREE.BoxGeometry(2.15, 0.03, 0.03), glowA, xf(0, 2.0, -2.18));
    for (const sg of [1, -1]) { wingEnd(sg * 1.1, 1.65, 2.1, -1.9, paint2); P.add(cyl(0.035, 0.05, 6), dark, seg(v3(sg * 0.3, 0.95, -1.5), v3(sg * 0.35, 1.95, -1.9))); }
  } else if (S.wing === "swan") {
    P.add(sideExtrude(airfoil(0.6, 0.09), 2.3, 0.02, 1), paint, xf(0, 1.92, -1.95, -0.15));
    P.add(new THREE.BoxGeometry(2.25, 0.03, 0.03), glowA, xf(0, 1.98, -2.24));
    for (const sg of [1, -1]) {
      wingEnd(sg * 1.15, 1.62, 2.1, -1.95, trim);
      P.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(sg * 0.35, 0.98, -1.4), v3(sg * 0.36, 1.6, -1.55), v3(sg * 0.38, 2.15, -1.85), v3(sg * 0.38, 2.02, -2.02)]), 12, 0.045, 6, false), trim);
    }
  } else if (S.wing === "low") {
    P.add(sideExtrude([[-1.4, 0.95], [-1.95, 0.98], [-2.08, 1.22], [-1.92, 1.25]], 1.9, 0.04, 2), paint);
    P.add(new THREE.BoxGeometry(1.85, 0.03, 0.03), glowA, xf(0, 1.26, -2.06));
  } else { // split
    for (const sg of [1, -1]) {
      P.add(sideExtrude(airfoil(0.5, 0.08), 0.95, 0.02, 1), paint, xf(sg * 0.66, 1.55, -1.85, -0.15, 0, -sg * 0.14));
      P.add(new THREE.BoxGeometry(0.9, 0.025, 0.025), glowB, xf(sg * 0.66, 1.6, -2.1, 0, 0, -sg * 0.14));
      wingEnd(sg * 1.13, 1.3, 1.78, -1.85, paint2); wingEnd(sg * 0.19, 1.25, 1.66, -1.85, paint2);
      P.add(new THREE.BoxGeometry(0.06, 0.4, 0.2), dark, xf(sg * 0.32, 1.18, -1.75));
    }
  }

  // --- engine bay, diffuser, tail lights
  P.add(new THREE.BoxGeometry(0.8, 0.26, 0.45), dark, xf(0, 1.1, -1.35));
  P.add(cyl(0.12, 0.14, 12), chrome, xf(0, 1.28, -1.35, 0, 0, 0, 1, 0.14, 1));
  P.add(new THREE.CircleGeometry(0.1, 12), glowA, xf(0, 1.352, -1.35, -Math.PI / 2));
  for (const sg of [1, -1]) P.add(cyl(0.07, 0.07, 8), chrome, xf(sg * 0.42, 1.06, -1.35, Math.PI / 2, 0, 0, 1, 0.42, 1));
  P.add(new THREE.BoxGeometry(W * 0.8, 0.04, 0.04), glowA, xf(0, 0.34, -1.9));
  for (const x of [-0.42, -0.15, 0.15, 0.42]) P.add(new THREE.BoxGeometry(0.03, 0.22, 0.32), dark, xf(x * W, 0.37, -1.8));
  for (const sg of [1, -1]) {
    P.add(new THREE.BoxGeometry(0.28, 0.08, 0.03), lampR, xf(sg * W * 0.3, 0.7, -1.885));
    P.add(new THREE.BoxGeometry(0.28, 0.02, 0.03), glowB, xf(sg * W * 0.3, 0.62, -1.885));
  }
  if (S.ghost) { // spectral trailing fins
    const ghostM = basic(S.glowA, { transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    for (const sg of [1, -1]) P.add(sideExtrude([[-0.5, 0.55], [-0.6, 0.86], [-1.9, 1.08], [-2.45, 0.98], [-1.6, 0.72]], 0.03, 0), ghostM, xf(sg * (W / 2 + 0.12)));
  }

  // --- suspension: front double wishbones + coilovers, rear axle
  for (const sg of [1, -1]) {
    const hub = v3(sg * (S.tF - S.fW / 2 - 0.06), S.fR, S.fZ), hz = S.fZ;
    const lo = hub.clone().setY(S.fR - 0.12), hi = hub.clone().setY(S.fR + 0.1);
    for (const dz of [0.25, -0.25]) {
      P.add(cyl(0.03, 0.03, 6), chrome, seg(v3(sg * halfW(hz + dz) * 0.85, 0.36, hz + dz), lo));
      P.add(cyl(0.028, 0.028, 6), chrome, seg(v3(sg * halfW(hz + dz) * 0.85, 0.58, hz + dz), hi));
    }
    P.add(cyl(0.055, 0.055, 8), trim, seg(v3(sg * halfW(hz) * 0.5, topY(hz) - 0.04, hz - 0.1), hi.clone().lerp(v3(sg * halfW(hz) * 0.5, topY(hz), hz - 0.1), 0.35)));
    const rh = v3(sg * (S.tR - S.rW / 2 - 0.05), S.rR, S.rZ);
    P.add(cyl(0.035, 0.035, 6), chrome, seg(v3(sg * W * 0.42, 0.42, S.rZ + 0.35), rh));
    P.add(cyl(0.055, 0.055, 8), trim, seg(v3(sg * W * 0.4, 0.95, S.rZ + 0.15), rh.clone().setY(S.rR + 0.1)));
  }
  P.add(cyl(0.05, 0.05, 8), chrome, seg(v3(-S.tR + S.rW / 2, S.rR, S.rZ), v3(S.tR - S.rW / 2, S.rR, S.rZ)));

  // --- cockpit: bucket seat, steering column
  P.add(new THREE.BoxGeometry(0.82, 0.12, 0.72), carbon, xf(0, 0.7, -0.42));
  P.add(new THREE.BoxGeometry(0.88, 1.0, 0.13), carbon, xf(0, 1.15, -0.92, -0.18));
  for (const sg of [1, -1]) { P.add(new THREE.BoxGeometry(0.1, 0.6, 0.6), paint2, xf(sg * 0.45, 1.0, -0.72, -0.18)); P.add(new THREE.BoxGeometry(0.02, 0.5, 0.02), glowA, xf(sg * 0.5, 1.05, -0.45, -0.18)); }
  P.add(new THREE.BoxGeometry(0.46, 0.3, 0.12), paint2, xf(0, 1.72, -1.0, -0.18));
  const swC = v3(0, 1.18, 0.38);
  P.add(cyl(0.04, 0.05, 8), chrome, seg(v3(0, 0.72, 0.9), swC));
  P.add(new THREE.BoxGeometry(0.34, 0.12, 0.06), dark, xf(0, topY(0.75) - 0.02, 0.62, -0.6));
  P.add(new THREE.PlaneGeometry(0.26, 0.07), glowB, xf(0, topY(0.75) - 0.01, 0.585, -0.6 + Math.PI));

  // --- driver legs (static)
  const suit = std(D.suit, { roughness: 0.42, metalness: 0.15, envMapIntensity: 0.6 });
  const suit2 = std(D.suit2, { roughness: 0.5, metalness: 0.2, envMapIntensity: 0.5 });
  for (const sg of [1, -1]) {
    const hip = v3(sg * 0.18, 0.82, -0.36), knee = v3(sg * 0.25, 1.0, 0.45), ank = v3(sg * 0.2, 0.7, 1.15);
    P.add(cyl(0.11, 0.13, 8), suit2, seg(hip, knee)); P.add(cyl(0.085, 0.1, 8), suit2, seg(knee, ank));
    P.add(new THREE.SphereGeometry(0.11, 8, 6), suit, xf(knee.x, knee.y, knee.z));
  }

  // --- exhausts + layered flames
  const flames: THREE.Mesh[] = [];
  const flameM = basic(0x00f0ff, { transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const coreM = basic(0xfff6d0, { transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const haloM = basic(0x00f0ff, { transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const coneG = (r: number, l: number) => { const g = new THREE.ConeGeometry(r, l, 10, 1, true); g.translate(0, l / 2, 0); return g; };
  const pipeCoreM = basic(S.glowB);
  const pipe = (start: V3, dir: V3, len: number, r: number, booster = false) => {
    const d = dir.clone().normalize(), end = start.clone().addScaledVector(d, len);
    P.add(cyl(r, r * (booster ? 0.85 : 1.15), 12), booster ? paint2 : chrome, seg(start, end));
    const q = new THREE.Quaternion().setFromUnitVectors(UP, d);
    P.add(new THREE.TorusGeometry(r * 0.92, booster ? 0.04 : 0.025, 6, 14).rotateX(Math.PI / 2), booster ? glowB : chrome, new THREE.Matrix4().compose(end, q, v3(1, 1, 1)));
    P.add(new THREE.CircleGeometry(r * 0.78, 12).rotateX(-Math.PI / 2), pipeCoreM, new THREE.Matrix4().compose(end.clone().addScaledVector(d, -0.01), q, v3(1, 1, 1)));
    const fl = new THREE.Mesh(coneG(r * 1.3, 1.1), flameM); fl.position.copy(end); fl.quaternion.copy(q); fl.visible = false;
    const core = new THREE.Mesh(coneG(r * 0.6, 0.62), coreM); fl.add(core);
    const halo = new THREE.Mesh(coneG(r * 1.75, 1.3), haloM); fl.add(halo);
    body.add(fl); flames.push(fl);
  };
  switch (S.exhaust) {
    case "twin": for (const sg of [1, -1]) pipe(v3(sg * 0.38, 0.86, -1.7), v3(sg * 0.18, 0.4, -1), 0.6, 0.11); break;
    case "diag": for (const sg of [1, -1]) pipe(v3(sg * 0.5, 0.92, -1.55), v3(sg * 0.55, 0.6, -1), 0.8, 0.15); break;
    case "center": for (const sg of [1, -1]) pipe(v3(sg * 0.15, 1.02, -1.78), v3(0, 0.22, -1), 0.45, 0.09); break;
    case "quad": for (const x of [-0.55, -0.22, 0.22, 0.55]) pipe(v3(x, 0.74, -1.75), v3(x * 0.1, 0.18, -1), 0.4, 0.08); break;
    case "boosters": for (const sg of [1, -1]) pipe(v3(sg * 0.68, 1.08, -1.15), v3(sg * 0.12, 0.06, -1), 0.95, 0.17, true); break;
  }

  // --- wheels: rounded treaded tyre, alloy barrel, 5-spoke star, brake disc, neon rim ring, caliper
  const wheels: THREE.Object3D[] = []; const frontWheels: THREE.Object3D[] = [];
  const tyreM = std(0xffffff, { map: treadTex(), roughness: 0.92, metalness: 0, envMapIntensity: 0.25, side: THREE.DoubleSide });
  const rimM = std(S.rim, { metalness: 0.95, roughness: 0.22, envMapIntensity: 1.3, side: THREE.DoubleSide });
  const ringM = basic(S.glowA);
  const calM = std(S.glowB, { metalness: 0.5, roughness: 0.35, emissive: S.glowB, emissiveIntensity: 0.35 });
  const wheelGeo = (R: number, Wd: number) => {
    const ri = R * 0.64, hw = Wd / 2;
    const tyre = new THREE.LatheGeometry([[ri, -hw], [R - 0.08, -hw], [R - 0.02, -hw + 0.035], [R, -hw + 0.1], [R, hw - 0.1], [R - 0.02, hw - 0.035], [R - 0.08, hw], [ri, hw]].map(([x, y]) => new THREE.Vector2(x, y)), 20);
    tyre.rotateZ(-Math.PI / 2);
    const rp = new Parts();
    rp.add(new THREE.LatheGeometry([[ri + 0.005, -hw + 0.04], [ri + 0.005, hw - 0.04], [ri - 0.035, hw - 0.06], [ri - 0.07, hw - 0.12]].map(([x, y]) => new THREE.Vector2(x, y)), 20).rotateZ(-Math.PI / 2), rimM);
    for (let k = 0; k < 5; k++) rp.add(new THREE.BoxGeometry(0.045, ri * 0.92, 0.075).translate(0, ri * 0.46, 0), rimM, xf(hw - 0.12, 0, 0, k * Math.PI * 2 / 5));
    rp.add(cyl(0.075, 0.09, 10).rotateZ(-Math.PI / 2), rimM, xf(hw - 0.11, 0, 0, 0, 0, 0, 0.08, 1, 1));
    rp.add(cyl(ri * 0.72, ri * 0.72, 16).rotateZ(-Math.PI / 2), rimM, xf(hw - 0.24, 0, 0, 0, 0, 0, 0.025, 1, 1));
    const rim = rp.build(new THREE.Group())[0].geometry;
    const ring = new THREE.TorusGeometry(ri - 0.012, 0.02, 5, 28).rotateY(Math.PI / 2);
    return { tyre, rim, ring, ri, hw };
  };
  const FG = wheelGeo(S.fR, S.fW), RG = wheelGeo(S.rR, S.rW);
  for (const [sg, front] of [[1, 1], [-1, 1], [1, 0], [-1, 0]] as [number, number][]) {
    const G = front ? FG : RG; const R = front ? S.fR : S.rR;
    const pivot = new THREE.Group(); pivot.position.set(sg * (front ? S.tF : S.tR), R, front ? S.fZ : S.rZ); body.add(pivot);
    const w = new THREE.Group(); pivot.add(w);
    w.add(new THREE.Mesh(G.tyre, tyreM));
    const rim = new THREE.Mesh(G.rim, rimM); rim.rotation.y = sg > 0 ? 0 : Math.PI; w.add(rim);
    const ring = new THREE.Mesh(G.ring, ringM); ring.position.x = sg * (G.hw - 0.03); w.add(ring);
    const cal = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.15, 0.2), calM); cal.position.set(sg * (G.hw - 0.2), G.ri * 0.5, -G.ri * 0.32); cal.rotation.x = 0.6; pivot.add(cal);
    if (front && S.fenders) {
      const fg = new THREE.CylinderGeometry(R + 0.1, R + 0.1, S.fW + 0.14, 14, 1, true, Math.PI * 1.1, Math.PI * 0.95); fg.rotateZ(-Math.PI / 2);
      const fender = new THREE.Mesh(fg, paintDS); pivot.add(fender);
      const fl = new THREE.Mesh(new THREE.TorusGeometry(R + 0.1, 0.02, 4, 16, Math.PI * 0.95), glowA); fl.rotation.set(Math.PI * 0.1, Math.PI / 2, 0); fl.position.x = sg * (S.fW / 2 + 0.07); pivot.add(fl);
    }
    wheels.push(w); if (front) frontWheels.push(pivot);
  }

  // --- neon underglow pad (opacity animated by the game)
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(S.tR * 2 + 0.7, 5.4), new THREE.MeshBasicMaterial({ color: S.glowA, map: glowPadTex(), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
  glow.rotation.x = -Math.PI / 2; glow.position.set(0, 0.07, 0.2); root.add(glow);

  // --- steering wheel (tilts toward driver, spins with steering)
  const swTilt = new THREE.Group(); swTilt.position.copy(swC); swTilt.rotation.x = -0.9; body.add(swTilt);
  const swSpin = new THREE.Group(); swTilt.add(swSpin);
  { const sp = new Parts();
    sp.add(new THREE.TorusGeometry(0.25, 0.042, 8, 22), carbon);
    for (const a of [Math.PI / 2, Math.PI * 7 / 6, -Math.PI / 6]) sp.add(new THREE.BoxGeometry(0.24, 0.05, 0.03).translate(0.12, 0, 0), dark, xf(0, 0, 0, 0, 0, a));
    sp.add(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 12).rotateX(Math.PI / 2), glowA);
    sp.add(new THREE.BoxGeometry(0.06, 0.03, 0.05), glowB, xf(0, 0.245, 0.0)); // top-centre marker
    sp.build(swSpin); }

  P.build(body);

  // ================================================================ DRIVER
  const skinM = std(h.id === "ghost" ? 0xbfe8d8 : h.skin, { roughness: 0.62, metalness: 0, envMapIntensity: 0.3, emissive: h.id === "ghost" ? 0x0a3a2a : 0x000000 });
  const armorM = std(D.armor, { metalness: 0.7, roughness: 0.28, envMapIntensity: 1.2 });
  const dTrim = std(D.trim, { metalness: 1, roughness: 0.25, envMapIntensity: 1.2, emissive: D.trim, emissiveIntensity: D.trim === 0xc9a640 || D.trim === 0xd4a83a ? 0 : 0.6 });
  const gloveM = std(D.glove, { roughness: 0.5, metalness: 0.1 });
  const hairM = std(D.hair, { roughness: 0.55, metalness: 0.05, envMapIntensity: 0.5 });
  const eyeM = basic(D.eye);
  const dGlow = basic(D.trim);
  const chestLeafM = basic(0x7dff4a, { map: leafTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const HIP = v3(0, 0.85, -0.45);
  const upper = new THREE.Group(); upper.position.copy(HIP); upper.rotation.x = 0.1; body.add(upper);
  const U = new Parts();
  // sculpted V-taper torso
  const torso = new THREE.LatheGeometry([[0, 0], [0.29, 0.02], [0.31, 0.2], [0.3, 0.36], [0.4, 0.58], [0.46, 0.76], [0.4, 0.9], [0.18, 0.98], [0, 0.99]].map(([x, y]) => new THREE.Vector2(x, y)), 14);
  U.add(torso, suit, xf(0, 0, 0, 0, 0, 0, 1, 1, 0.62));
  for (const sg of [1, -1]) U.add(new THREE.SphereGeometry(0.17, 10, 8), suit, xf(sg * 0.15, 0.68, 0.17, 0, 0, 0, 1, 0.72, 0.5)); // pecs
  U.add(new THREE.TorusGeometry(0.31, 0.04, 6, 18).rotateX(Math.PI / 2), dTrim, xf(0, 0.1, 0, 0, 0, 0, 1, 1, 0.64)); // belt
  U.add(new THREE.CircleGeometry(0.16, 18), suit2, xf(0, 0.6, 0.285, -0.18));
  U.add(new THREE.TorusGeometry(0.16, 0.016, 5, 20), dGlow, xf(0, 0.6, 0.288, -0.18));
  U.add(new THREE.PlaneGeometry(0.28, 0.28), chestLeafM, xf(0, 0.6, 0.296, -0.18));
  U.add(cyl(0.12, 0.13, 10), skinM, xf(0, 1.04, 0.02, 0, 0, 0, 1, 0.22, 1)); // neck
  // pauldrons
  const ps = D.pauldron;
  for (const sg of [1, -1]) {
    U.add(new THREE.SphereGeometry(0.21, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), armorM, xf(sg * 0.43, 0.84, 0, 0, 0, -sg * 0.45, 1.15 * ps, 0.75 * ps, 1.05 * ps));
    U.add(new THREE.TorusGeometry(0.2 * ps, 0.018, 4, 18).rotateX(Math.PI / 2), dTrim, xf(sg * (0.43 + 0.07 * ps), 0.84 - 0.06 * ps, 0, 0, 0, -sg * 0.45, 1.1, 1, 1.0));
    if (D.badges || ps > 1.3) U.add(new THREE.PlaneGeometry(0.2 * ps, 0.2 * ps), chestLeafM, xf(sg * (0.43 + 0.2 * ps), 0.86, 0, 0, sg * Math.PI / 2, -sg * 0.9));
  }
  if (D.pin) for (const sg of [1, -1]) { // tactical pinstripes
    U.add(cyl(0.012, 0.012, 4), dGlow, seg(v3(sg * 0.36, 0.86, 0.15), v3(sg * 0.1, 0.16, 0.2)));
    U.add(cyl(0.012, 0.012, 4), basic(0x33ccff), seg(v3(sg * 0.42, 0.78, 0.1), v3(sg * 0.2, 0.14, 0.19)));
  }
  let capeM: THREE.MeshStandardMaterial | null = null;
  if (D.cape !== undefined) {
    capeM = std(D.cape, { side: THREE.DoubleSide, emissive: D.capeGlow ?? 0, emissiveIntensity: D.aura ? 0.45 : 0.9, roughness: 0.55, metalness: 0.1, transparent: !!D.aura, opacity: D.aura ? 0.96 : 1 });
    U.add(new THREE.CylinderGeometry(0.4, 0.5, 0.32, 12, 1, true, Math.PI * 0.55, Math.PI * 0.9), capeM, xf(0, 0.82, 0)); // mantle around shoulders
    U.add(new THREE.TorusGeometry(0.06, 0.02, 4, 10), dTrim, xf(0.3, 0.93, 0.18)); U.add(new THREE.TorusGeometry(0.06, 0.02, 4, 10), dTrim, xf(-0.3, 0.93, 0.18));
  }
  U.build(upper);

  // head
  const head = new THREE.Group(); head.position.set(0, 1.22, 0.04); upper.add(head);
  const Hp = new Parts();
  Hp.add(new THREE.LatheGeometry([[0, -0.34], [0.12, -0.33], [0.24, -0.25], [0.31, -0.1], [0.33, 0.05], [0.31, 0.2], [0.22, 0.32], [0, 0.37]].map(([x, y]) => new THREE.Vector2(x, y)), 16), skinM);
  Hp.add(new THREE.SphereGeometry(0.14, 10, 8), skinM, xf(0, -0.22, 0.14, 0, 0, 0, 1.25, 0.75, 1)); // jaw / chin
  Hp.add(new THREE.ConeGeometry(0.045, 0.12, 6), skinM, xf(0, -0.05, 0.33, Math.PI / 2));
  for (const sg of [1, -1]) Hp.add(new THREE.SphereGeometry(0.06, 6, 6), skinM, xf(sg * 0.325, 0, 0, 0, 0, 0, 0.5, 1, 0.8));
  // grin
  const mouthZ = D.beard === "full" ? 0.37 : 0.302;
  Hp.add(new THREE.CircleGeometry(0.075, 12, Math.PI, Math.PI), basic(0xffffff), xf(0, -0.13, mouthZ, -0.15));
  Hp.add(new THREE.TorusGeometry(0.078, 0.014, 4, 10, Math.PI), std(0x3a1010, { roughness: 0.8 }), xf(0, -0.13, mouthZ + 0.002, -0.15, 0, Math.PI));
  // superhero domino mask / visor + glowing eyes
  if (D.visor) {
    Hp.add(new THREE.CylinderGeometry(0.35, 0.35, 0.14, 18, 1, true, -1.35, 2.7), basic(D.mask, { side: THREE.DoubleSide }), xf(0, 0.07, 0));
  } else {
    const maskM = std(D.mask, { side: THREE.DoubleSide, roughness: 0.35, metalness: 0.3, emissive: D.mask, emissiveIntensity: D.mask === 0x060807 ? 0 : 0.35 });
    Hp.add(new THREE.CylinderGeometry(0.342, 0.338, 0.15, 18, 1, true, -1.25, 2.5), maskM, xf(0, 0.065, 0));
    for (const sg of [1, -1]) Hp.add(new THREE.ConeGeometry(0.05, 0.14, 4), maskM, xf(sg * 0.31, 0.1, 0.12, 0, 0, -sg * 1.2)); // pointed mask wings
    for (const sg of [1, -1]) Hp.add(new THREE.SphereGeometry(0.06, 10, 6), eyeM, xf(sg * 0.115, 0.07, 0.33, 0, sg * 0.3, 0, 1.35, 0.75, 0.4));
  }
  // hair cap + beard
  Hp.add(new THREE.SphereGeometry(0.355, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), hairM, xf(0, 0.05, -0.03, -0.28, 0, 0, 1.03, 1, 1.06));
  if (D.hairStyle !== "spiky") for (const sg of [1, -1]) Hp.add(new THREE.SphereGeometry(0.12, 8, 6), hairM, xf(sg * 0.27, 0.1, -0.08, 0, 0, 0, 0.6, 1.3, 1.4)); // sideburn volume
  if (D.beard === "full") {
    Hp.add(new THREE.SphereGeometry(0.3, 12, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), hairM, xf(0, -0.12, 0.06, 0, 0, 0, 1.08, 1.0, 1.05));
    Hp.add(new THREE.TorusGeometry(0.09, 0.03, 5, 10, Math.PI), hairM, xf(0, -0.09, mouthZ - 0.01, 0, 0, 0, 1.2, 0.6, 1));
  } else if (D.beard === "goatee") {
    Hp.add(new THREE.ConeGeometry(0.07, 0.2, 6), hairM, xf(0, -0.36, 0.22, Math.PI - 0.35));
    Hp.add(new THREE.TorusGeometry(0.085, 0.022, 5, 10, Math.PI), hairM, xf(0, -0.09, 0.3, 0, 0, 0, 1.15, 0.55, 1));
  }
  // short/spiky hair goes in the static head parts; long locks go in fluttering groups
  const flowA = new THREE.Group(), flowB = new THREE.Group();
  flowA.position.set(0, 0.18, -0.12); flowB.position.copy(flowA.position); head.add(flowA, flowB);
  const FA = new Parts(), FB = new Parts();
  const lock = (L: number, r0: number, r1: number, wave: number) => {
    const g = new THREE.CylinderGeometry(r1, r0, L, 6, 6); g.translate(0, -L / 2, 0);
    if (wave) deform(g, (x, y, z) => { const t = -y / L; return [x + Math.sin(t * 9) * wave * t, y, z + Math.cos(t * 7) * wave * 0.5 * t]; });
    return g;
  };
  let flowBase = 0, flowLift = 0.1;
  switch (D.hairStyle) {
    case "swept":
      for (let i = 0; i < 8; i++) { const x = -0.25 + i * 0.0714; (i % 2 ? FA : FB).add(lock(0.6 + (i % 3) * 0.08, 0.1, 0.02, 0.02), hairM, xf(x, 0.05 + Math.abs(x) * -0.25, 0.02, 0, 0, -x * 0.7)); }
      FA.add(lock(0.5, 0.11, 0.03, 0), hairM, xf(0, 0.16, 0.22, 0.55));
      for (const sg of [1, -1]) FB.add(lock(0.45, 0.08, 0.02, 0.02), hairM, xf(sg * 0.3, -0.08, 0.1, -0.85, 0, sg * 0.15));
      flowBase = 1.25; flowLift = 0.35; break;
    case "long": case "wavy": {
      const wavy = D.hairStyle === "wavy"; const L0 = wavy ? 1.05 : 0.92;
      for (let i = 0; i < 9; i++) { const x = -0.27 + i * 0.0675; (i % 2 ? FA : FB).add(lock(L0 + (i % 3) * 0.1, 0.1, 0.03, wavy ? 0.06 : 0.025), hairM, xf(x, 0.02 - Math.abs(x) * 0.3, 0.0, 0, 0, -x * 0.5)); }
      for (const sg of [1, -1]) FA.add(lock(L0 * 0.8, 0.08, 0.025, wavy ? 0.05 : 0.02), hairM, xf(sg * 0.31, -0.1, 0.12, -0.6, 0, sg * 0.12));
      flowBase = 0.62; flowLift = 0.75; break; }
    case "spiky":
      for (let i = 0; i < 9; i++) { const x = -0.24 + i * 0.06; (i % 2 ? FA : FB).add(new THREE.ConeGeometry(0.1, 0.5, 6).translate(0, -0.25, 0), hairM, xf(x, 0.12 - Math.abs(x) * 0.3, 0.05 - Math.abs(x) * 0.1, 0, 0, -x * 0.9)); }
      FA.add(new THREE.ConeGeometry(0.11, 0.45, 6).translate(0, -0.22, 0), hairM, xf(0, 0.18, 0.25, 0.4));
      flowBase = 2.0; flowLift = 0.15; break;
    case "short":
      for (let i = 0; i < 5; i++) { const x = -0.2 + i * 0.1; FA.add(new THREE.ConeGeometry(0.1, 0.28, 6).translate(0, -0.14, 0), hairM, xf(x, 0.0, -0.02, 0, 0, -x * 0.6)); }
      flowBase = 1.45; flowLift = 0.05; break;
  }
  FA.build(flowA); FB.build(flowB);
  flowA.rotation.x = flowB.rotation.x = flowBase;
  Hp.build(head);

  // arms: dynamic two-bone reach to the steering wheel grips
  const armUp = cyl(0.085, 0.105, 8), armLo = cyl(0.075, 0.09, 8);
  const mkArm = (sg: number) => {
    const up = new THREE.Mesh(armUp, suit), lo = new THREE.Mesh(armLo, suit2);
    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 6), armorM);
    const hand = new THREE.Group(); const glove = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), gloveM); glove.scale.set(1, 0.85, 1.25); hand.add(glove);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.025, 5, 12), dTrim); cuff.position.z = -0.1; hand.add(cuff);
    body.add(up, lo, elbow, hand);
    return { sg, up, lo, elbow, hand };
  };
  const arms = [mkArm(1), mkArm(-1)];
  const placeLimb = (m: THREE.Mesh, a: V3, b: V3) => { const d = _d.copy(b).sub(a); const len = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.multiplyScalar(1 / len)); m.scale.set(1, len, 1); };

  // cape (animated cloth, drapes over the rear deck at rest and streams in the wind)
  let cape: THREE.Mesh | null = null; const CW = 6, CH = 10, CL = 1.65;
  if (capeM) {
    const cg = new THREE.PlaneGeometry(1.25, CL, CW, CH); cg.translate(0, -CL / 2, 0);
    cape = new THREE.Mesh(cg, capeM); cape.position.set(0, 1.72, -1.1); body.add(cape);
    cape.userData.base = (cg.getAttribute("position") as THREE.BufferAttribute).array.slice();
    cape.frustumCulled = false;
  }

  // ---------------------------------------------------------------- per-frame pose (runs inside render; no game-loop hook needed)
  const _d = v3(), _s = v3(), _h = v3(), _e = v3();
  const shoulderL = [v3(0.43, 0.8, 0.02), v3(-0.43, 0.8, 0.02)];
  let last = -1, lastWR = 0, spd = 0, steerS = 0, boostT = 0, cel = 0;
  const flameCol = flameM.color;
  const pose = (now: number, dt: number) => {
    const wr = wheels[0].rotation.x; const dw = Math.abs(wr - lastWR); lastWR = wr;
    const onStage = !!root.parent && root.parent.type !== "Scene";
    // race advances wheelRot by speed*0.066 per frame; the stage by speed*2*dt
    const target = onStage ? (dt > 0 ? clamp(dw / dt / 70, 0, 1) : 0) : clamp(dw / 0.066 / 42, 0, 1);
    spd += (target - spd) * Math.min(1, dt * 4);
    const steer = clamp(-frontWheels[0].rotation.y / 0.45, -1, 1);
    steerS += (steer - steerS) * Math.min(1, dt * 10);
    const boosting = flames[0].visible && flameCol.getHex() === 0xff7a00;
    boostT += ((boosting ? 1 : 0) - boostT) * Math.min(1, dt * 6);
    cel += ((onStage && spd < 0.08 ? 1 : 0) - cel) * Math.min(1, dt * 3);
    haloM.color.copy(flameCol);
    // torso lean into the turn, pushed back on boost, bouncing with excitement
    upper.rotation.z = steerS * 0.24 * (0.45 + 0.55 * Math.min(1, spd * 1.5)) + cel * Math.sin(now * 5) * 0.08;
    upper.rotation.x = 0.1 - boostT * 0.14 - cel * 0.06;
    upper.position.y = HIP.y + boostT * Math.abs(Math.sin(now * 18)) * 0.05 + cel * Math.abs(Math.sin(now * 6)) * 0.1;
    head.rotation.y = -steerS * 0.32 + cel * Math.sin(now * 2.2) * 0.35;
    head.rotation.z = steerS * 0.1;
    head.rotation.x = -boostT * 0.08 - cel * 0.12;
    swSpin.rotation.z = steerS * 0.95;
    // hair flutter
    const fl = Math.sin(now * (9 + spd * 16)) * (0.03 + 0.09 * spd), fl2 = Math.sin(now * (9 + spd * 16) + 1.7) * (0.03 + 0.09 * spd);
    flowA.rotation.x = flowBase + spd * flowLift + boostT * flowLift * 0.4 + fl;
    flowB.rotation.x = flowBase + spd * flowLift + boostT * flowLift * 0.4 + fl2;
    flowA.rotation.z = Math.sin(now * 3.1) * 0.04 * spd; flowB.rotation.z = -flowA.rotation.z;
    // arms: shoulders follow the leaning torso, gloves grip the wheel at 10-and-2 (one fist pumps on the podium)
    upper.updateMatrix(); swTilt.updateMatrix(); swSpin.updateMatrix();
    for (let i = 0; i < 2; i++) {
      const A = arms[i], sg = A.sg;
      _s.copy(shoulderL[i]).applyMatrix4(upper.matrix);
      _h.set(sg * 0.235, 0.07, 0.02).applyMatrix4(swSpin.matrix).applyMatrix4(swTilt.matrix);
      if (sg < 0 && cel > 0.01) { const pump = Math.abs(Math.sin(now * 6)); _e.set(_s.x - 0.12, _s.y + 0.55 + pump * 0.22, _s.z + 0.12); _h.lerp(_e, cel); }
      const reach = _s.distanceTo(_h);
      _e.copy(_s).add(_h).multiplyScalar(0.5); _e.x += sg * Math.max(0.05, 0.42 - reach * 0.3); _e.y -= Math.max(0, 0.95 - reach) * 0.35 + 0.05;
      placeLimb(A.up, _s, _e); placeLimb(A.lo, _e, _h); A.elbow.position.copy(_e);
      A.hand.position.copy(_h); A.hand.quaternion.copy(A.lo.quaternion); A.hand.rotateX(-Math.PI / 2);
    }
    // cape cloth: integrate each row from the shoulders, lying on the deck when slow
    if (cape) {
      const pa = cape.geometry.getAttribute("position") as THREE.BufferAttribute, base = cape.userData.base as Float32Array;
      const alpha = 0.18 + spd * 1.15 + boostT * 0.2, dd = CL / CH, cols = CW + 1;
      let y = 0, z = 0;
      for (let j = 0; j <= CH; j++) {
        const f = j / CH;
        if (j > 0) {
          const a = alpha * (0.6 + 0.4 * f) + Math.sin(now * (6 + spd * 9) - j * 0.9) * (0.04 + 0.14 * spd) * f;
          let ny = y - dd * Math.cos(a), nz = z - dd * Math.sin(a);
          const minY = (cape.position.z + nz) > -1.95 ? -0.66 : -1.35;
          if (ny < minY) { ny = Math.max(minY, y - dd * 0.15); nz = z - Math.sqrt(Math.max(0, dd * dd - (y - ny) * (y - ny))); }
          y = ny; z = nz;
        }
        for (let c = 0; c < cols; c++) {
          const k = j * cols + c, bx = base[k * 3];
          pa.setXYZ(k, bx * (0.62 + 0.45 * f) + Math.sin(now * 8 + j * 0.8) * 0.05 * f * spd, y, z + Math.sin(now * 13 + j * 1.1 + bx * 3) * 0.06 * f * (0.25 + spd));
        }
      }
      pa.needsUpdate = true; cape.geometry.computeVertexNormals();
    }
  };
  pose(0, 0);
  const tubMesh = body.children.find(o => (o as THREE.Mesh).material === paint) as THREE.Mesh;
  tubMesh.onBeforeRender = () => {
    const now = performance.now() / 1000; if (last < 0) last = now - 0.016;
    const dt = now - last; if (dt < 0.004) return; last = now;
    pose(now, Math.min(dt, 0.05));
  };

  root.traverse(o => { o.castShadow = false; });
  return { root, body, wheels, frontWheels, flames, glow, cape: undefined };
}

export interface Kart {
  hero: Hero; isPlayer: boolean; model: KartModel; idx: number;
  s: number; d: number; yaw: number; speed: number; vy: number; hop: number;
  maxSpeed: number; accel: number; turn: number;
  steer: number; drifting: boolean; driftDir: number; driftTime: number; boost: number; spin: number; spinAngle: number;
  sticky: number; hazed: number; blind: number; swerve: number; invuln: number;
  item: WeaponId | null; rolling: number; useTimer: number; jointTimer: number; jointEmit: number;
  finished: boolean; finishTime: number; laneTarget: number; laneTimer: number; place: number; lastLap: number;
  pos: THREE.Vector3; fwd: THREE.Vector3; wheelRot: number; bumpCd: number;
  // item effects: 420 Ultimate, Indica blaze, Sativa surge, Roach scorch
  ult: number; ultMesh: THREE.Group | null; blazed: number; blazeAura: THREE.Mesh | null; steerHist: number[];
  surge: number; scorch: number; scorchMesh: THREE.Mesh | null;
  jumpY: number; jumpVy: number; jumpPitch: number; jumpCd: number; critterCd: number; treeCd: number;
}

export function makeKart(h: Hero, idx: number, isPlayer: boolean): Kart {
  const model = buildKartModel(h);
  return {
    hero: h, isPlayer, model, idx, s: 0, d: 0, yaw: 0, speed: 0, vy: 0, hop: 0,
    maxSpeed: 40 + h.speed * 3.2, accel: 13 + h.accel * 3.2, turn: 1.25 + h.handling * 0.22,
    steer: 0, drifting: false, driftDir: 0, driftTime: 0, boost: 0, spin: 0, spinAngle: 0,
    sticky: 0, hazed: 0, blind: 0, swerve: 0, invuln: 0,
    item: null, rolling: 0, useTimer: 0, jointTimer: 0, jointEmit: 0,
    ult: 0, ultMesh: null, blazed: 0, blazeAura: null, steerHist: [], surge: 0, scorch: 0, scorchMesh: null,
    jumpY: 0, jumpVy: 0, jumpPitch: 0, jumpCd: 0, critterCd: 0, treeCd: 0,
    finished: false, finishTime: 0, laneTarget: 0, laneTimer: 0, place: 1, lastLap: 0,
    pos: new THREE.Vector3(), fwd: new THREE.Vector3(0, 0, 1), wheelRot: 0, bumpCd: 0,
  };
}

/** Points-based particle system: one draw call */
export class Particles {
  max: number; geo: THREE.BufferGeometry; points: THREE.Points;
  pos: Float32Array; col: Float32Array; size: Float32Array; alpha: Float32Array;
  vel: Float32Array; life: Float32Array; maxLife: Float32Array; grow: Float32Array; drag: Float32Array; grav: Float32Array; n = 0; cursor = 0;
  constructor(max: number, additive: boolean) {
    this.max = max; this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3); this.size = new Float32Array(max); this.alpha = new Float32Array(max);
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.maxLife = new Float32Array(max); this.grow = new Float32Array(max); this.drag = new Float32Array(max); this.grav = new Float32Array(max);
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("color", new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("size", new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("alpha", new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { uScale: { value: 400 }, uAlpha: { value: additive ? 1.0 : 0.45 } },
      vertexShader: "attribute float size; attribute float alpha; attribute vec3 color; varying vec3 vC; varying float vA; uniform float uScale; void main(){ vC=color; vA=alpha; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = size * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix*mv; }",
      fragmentShader: "uniform float uAlpha; varying vec3 vC; varying float vA; void main(){ vec2 c = gl_PointCoord-0.5; float d = length(c); if(d>0.5) discard; float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(vC, a*vA*uAlpha); }",
    });
    this.points = new THREE.Points(this.geo, mat); this.points.frustumCulled = false;
    for (let i = 0; i < max; i++) this.life[i] = 0;
  }
  emit(p: THREE.Vector3, v: THREE.Vector3, color: THREE.Color, size: number, life: number, grow = 0, drag = 1, grav = 0) {
    const i = this.cursor; this.cursor = (this.cursor + 1) % this.max;
    this.pos.set([p.x, p.y, p.z], i * 3); this.vel.set([v.x, v.y, v.z], i * 3); this.col.set([color.r, color.g, color.b], i * 3);
    this.size[i] = size; this.life[i] = life; this.maxLife[i] = life; this.grow[i] = grow; this.drag[i] = drag; this.grav[i] = grav; this.alpha[i] = 1;
  }
  update(dt: number) {
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) { this.alpha[i] = 0; continue; }
      this.life[i] -= dt; const k = i * 3; const dr = Math.pow(this.drag[i], dt * 60);
      this.vel[k] *= dr; this.vel[k + 1] = this.vel[k + 1] * dr - this.grav[i] * dt; this.vel[k + 2] *= dr;
      this.pos[k] += this.vel[k] * dt; this.pos[k + 1] += this.vel[k + 1] * dt; this.pos[k + 2] += this.vel[k + 2] * dt;
      this.size[i] += this.grow[i] * dt; const t = this.life[i] / this.maxLife[i]; this.alpha[i] = Math.max(0, Math.min(1, t * 1.6));
    }
    for (const n of ["position", "color", "size", "alpha"]) (this.geo.getAttribute(n) as THREE.BufferAttribute).needsUpdate = true;
  }
}
