import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Track } from "./track";

/** A solid, cylindrical trackside obstacle. (x,y,z) is the collider centre in world space; (s,d) is the same spot in track space. */
export interface TrackCollider { x: number; y: number; z: number; radius: number; halfHeight: number; s: number; d: number; label?: string; }

type Key = "solid" | "shiny" | "glow" | "add" | "sky" | "skyAdd" | "win" | "bill";
type V3 = [number, number, number];
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color();
const UPV = new THREE.Vector3(0, 1, 0);

/** Collects transformed, vertex-coloured copies of primitives and merges them into one mesh per material. */
class Batch {
  parts = new Map<Key, THREE.BufferGeometry[]>();
  push(key: Key, geo: THREE.BufferGeometry, m: THREE.Matrix4, color: number, uv?: [number, number, number, number]) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const n of Object.keys(g.attributes)) if (n !== "position" && n !== "normal" && n !== "uv") g.deleteAttribute(n);
    g.clearGroups();
    if (uv) { const a = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * uv[0] + uv[2], a.getY(i) * uv[1] + uv[3]); }
    g.applyMatrix4(m);
    const cnt = g.getAttribute("position").count, ca = new Float32Array(cnt * 3); _c.set(color);
    for (let i = 0; i < cnt; i++) { ca[i * 3] = _c.r; ca[i * 3 + 1] = _c.g; ca[i * 3 + 2] = _c.b; }
    g.setAttribute("color", new THREE.BufferAttribute(ca, 3));
    let arr = this.parts.get(key); if (!arr) { arr = []; this.parts.set(key, arr); } arr.push(g);
  }
  put(key: Key, geo: THREE.BufferGeometry, x: number, y: number, z: number, s: number | V3, color: number, ry = 0, rx = 0, rz = 0, uv?: [number, number, number, number]) {
    _e.set(rx, ry, rz, "YXZ"); _q.setFromEuler(_e); const sc = typeof s === "number" ? _s.set(s, s, s) : _s.set(s[0], s[1], s[2]);
    _m.compose(_p.set(x, y, z), _q, sc); this.push(key, geo, _m, color, uv);
  }
  /** a centred primitive stretched between two points (cables, branches, beams) */
  beam(key: Key, geo: THREE.BufferGeometry, a: THREE.Vector3, b: THREE.Vector3, r: number, color: number) {
    const dir = new THREE.Vector3().subVectors(b, a); const len = dir.length(); if (len < 1e-3) return;
    _q.setFromUnitVectors(UPV, dir.divideScalar(len)); _m.compose(_p.addVectors(a, b).multiplyScalar(0.5), _q, _s.set(r, len, r)); this.push(key, geo, _m, color);
  }
  flush(parent: THREE.Object3D, mat: (k: Key) => THREE.Material) {
    for (const [k, arr] of this.parts) { if (!arr.length) continue; const g = mergeGeometries(arr, false); arr.forEach(x => x.dispose()); if (g) { parent.add(new THREE.Mesh(g, mat(k))); } }
    this.parts.clear();
  }
}

function mulberry(a: number) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function cv(w: number, h: number) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; }
function windowCanvas() {
  const [c, g] = cv(128, 256); g.fillStyle = "#07070d"; g.fillRect(0, 0, 128, 256); const r = mulberry(99);
  const lit = ["#fff6d8", "#ffe9a8", "#9ff4ff", "#ff9ce8", "#ffffff"];
  for (let y = 6; y < 256; y += 12) for (let x = 6; x < 128; x += 14) { const on = r() < 0.58; g.fillStyle = on ? lit[Math.floor(r() * lit.length)] : "#1a1a2c"; g.fillRect(x, y, 8, 7); }
  g.fillStyle = "rgba(255,255,255,0.08)"; for (let x = 0; x < 128; x += 28) g.fillRect(x, 0, 2, 256);
  return c;
}
const SLOGANS = ["CHILLBLAZER", "COSMIC KUSH KART", "STAY LIFTED", "420 GRAND PRIX", "PHIL'S WORLD", "BLAZE THE TRAIL"];
function billboardCanvas() {
  const [c, g] = cv(512, 384); g.fillStyle = "#000"; g.fillRect(0, 0, 512, 384);
  const cols = ["#39ff14", "#ff2bd6", "#00f0ff", "#ffd23d", "#c04bff", "#ff7a3d"];
  g.textAlign = "center"; g.textBaseline = "middle"; g.font = "900 40px Trebuchet MS, sans-serif";
  SLOGANS.forEach((s, i) => { const y = i * 64; g.strokeStyle = cols[i]; g.lineWidth = 4; g.strokeRect(6, y + 6, 500, 52); g.shadowColor = cols[i]; g.shadowBlur = 14; g.fillStyle = cols[i]; g.fillText(s, 256, y + 34); g.shadowBlur = 0; });
  return c;
}
const billUV = (i: number): [number, number, number, number] => [1, 1 / 6, 0, 1 - ((i % 6) + 1) / 6];

/**
 * Builds the multi-layer environment (horizon landmarks, mid-ground set pieces, solid roadside props) for a track.
 * Everything is merged into a handful of meshes; animated layers are pushed to tr.anims. Solid things registered in tr.colliders.
 */
export function buildWorld(tr: Track, G: THREE.Group, groundY: number, archS: number[]) {
  const T = tr.theme, HW = tr.halfW, id = tr.def.id, n = tr.pos.length, ds = tr.ds;
  const rnd = mulberry(4242 + id.charCodeAt(0) * 131 + id.length * 7);
  const R0 = (a: number, b: number) => a + rnd() * (b - a);
  let cx = 0, cz = 0, ySum = 0, maxY = -1e9; for (const p of tr.pos) { cx += p.x; cz += p.z; ySum += p.y; maxY = Math.max(maxY, p.y); } cx /= n; cz /= n;
  const midY = ySum / n; let R = 0; for (const p of tr.pos) R = Math.max(R, Math.hypot(p.x - cx, p.z - cz));
  const floating = T.ground.kind === "none"; const gy = groundY;

  const geos: THREE.BufferGeometry[] = []; const keep = <G2 extends THREE.BufferGeometry>(g: G2) => { geos.push(g); return g; };
  const based = <G2 extends THREE.BufferGeometry>(g: G2) => keep(g.translate(0, 0.5, 0) as G2);
  const P = {
    box: based(new THREE.BoxGeometry(1, 1, 1)), boxC: keep(new THREE.BoxGeometry(1, 1, 1)),
    cyl: based(new THREE.CylinderGeometry(1, 1, 1, 10)), cylT: based(new THREE.CylinderGeometry(0.7, 1, 1, 10)), cylC: keep(new THREE.CylinderGeometry(1, 1, 1, 6)),
    cyl6: based(new THREE.CylinderGeometry(1, 1, 1, 6)), cone: based(new THREE.ConeGeometry(1, 1, 10)), cone4: based(new THREE.ConeGeometry(1, 1, 4)), cone6: based(new THREE.ConeGeometry(1, 1, 6)),
    sph: keep(new THREE.IcosahedronGeometry(1, 1)), ball: keep(new THREE.SphereGeometry(1, 32, 20)), ico: keep(new THREE.IcosahedronGeometry(1, 0)), octa: keep(new THREE.OctahedronGeometry(1, 0)), dode: keep(new THREE.DodecahedronGeometry(1, 0)),
    ring: keep(new THREE.TorusGeometry(1, 0.05, 6, 64)), tor: keep(new THREE.TorusGeometry(1, 0.16, 8, 40)), half: keep(new THREE.TorusGeometry(1, 0.12, 8, 24, Math.PI)), halfFat: keep(new THREE.TorusGeometry(1, 0.24, 8, 20, Math.PI)),
    disc: keep(new THREE.CircleGeometry(1, 40)), plane: keep(new THREE.PlaneGeometry(1, 1)), dome: keep(new THREE.SphereGeometry(1, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2)),
  };
  let winTex: THREE.Texture | null = null, billTex: THREE.Texture | null = null;
  const mats = new Map<Key, THREE.Material>();
  const mat = (k: Key): THREE.Material => {
    let m = mats.get(k); if (m) return m;
    const vc = { vertexColors: true } as const;
    switch (k) {
      case "solid": m = new THREE.MeshStandardMaterial({ ...vc, roughness: 0.82, metalness: 0.05, flatShading: true }); break;
      case "shiny": m = new THREE.MeshStandardMaterial({ ...vc, roughness: 0.25, metalness: 0.55, flatShading: true }); break;
      case "glow": m = new THREE.MeshBasicMaterial({ ...vc }); break;
      case "add": m = new THREE.MeshBasicMaterial({ ...vc, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }); break;
      case "sky": m = new THREE.MeshBasicMaterial({ ...vc, fog: false }); break;
      case "skyAdd": m = new THREE.MeshBasicMaterial({ ...vc, fog: false, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }); break;
      case "win": { if (!winTex) { winTex = new THREE.CanvasTexture(windowCanvas()); winTex.colorSpace = THREE.SRGBColorSpace; winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping; winTex.anisotropy = 4; tr.textures.push(winTex); }
        m = new THREE.MeshBasicMaterial({ ...vc, map: winTex }); break; }
      case "bill": { if (!billTex) { billTex = new THREE.CanvasTexture(billboardCanvas()); billTex.colorSpace = THREE.SRGBColorSpace; tr.textures.push(billTex); }
        m = new THREE.MeshBasicMaterial({ map: billTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }); break; }
    }
    mats.set(k, m!); return m!;
  };
  const B = new Batch();
  const animated = (fn: (b: Batch) => void, upd: (o: THREE.Group, t: number) => void, at?: V3) => {
    const b = new Batch(); fn(b); const g = new THREE.Group(); if (at) g.position.set(at[0], at[1], at[2]); b.flush(g, mat); G.add(g); tr.anims.push(t => upd(g, t)); return g;
  };

  // ---------- spatial helpers ----------
  const distTrack = (x: number, z: number, skip = -1, skipSpan = 0) => {
    let m = 1e9;
    for (let i = 0; i < n; i += 2) { if (skip >= 0) { const di = Math.abs(i - skip); if (Math.min(di, n - di) < skipSpan) continue; } const p = tr.pos[i]; const d = (p.x - x) * (p.x - x) + (p.z - z) * (p.z - z); if (d < m) m = d; }
    return Math.sqrt(m);
  };
  const solid = (x: number, y: number, z: number, radius: number, halfHeight: number, label: string, si?: number, d?: number) => {
    if (si === undefined) { // locate in track space
      let best = 1e18; si = 0; for (let i = 0; i < n; i++) { const p = tr.pos[i]; const dd = (p.x - x) ** 2 + (p.z - z) ** 2 + ((p.y - y) * 0.5) ** 2; if (dd < best) { best = dd; si = i; } }
    }
    { const p = tr.pos[si]; d = (x - p.x) * tr.right[si].x + (z - p.z) * tr.right[si].z; void d; }
    if (Math.abs(d) - radius > HW + 12) return; // nowhere near driving reach
    tr.colliders.push({ x, y, z, radius, halfHeight, s: si * ds, d, label });
  };
  /** n landmarks around the horizon ring, beyond the whole circuit */
  const horizon = (count: number, r0: number, r1: number, fn: (x: number, z: number, a: number, k: number) => void) => {
    for (let k = 0; k < count; k++) { const a = (k / count) * Math.PI * 2 + R0(-0.25, 0.25) * (Math.PI * 2 / count); const r = R + R0(r0, r1); fn(cx + Math.cos(a) * r, cz + Math.sin(a) * r, a, k); }
  };
  /** mid-ground set pieces near (but never on) the course; foot = visual radius of the piece */
  const scatter = (count: number, c0: number, c1: number, foot: number, fn: (x: number, y: number, z: number, i: number, k: number) => void) => {
    let placed = 0;
    for (let tries = 0; tries < count * 6 && placed < count; tries++) {
      const i = Math.floor(rnd() * n), sg = rnd() < 0.5 ? -1 : 1; const off = HW + c0 + foot + rnd() * (c1 - c0);
      const x = tr.pos[i].x + tr.right[i].x * sg * off, z = tr.pos[i].z + tr.right[i].z * sg * off;
      if (distTrack(x, z) < HW + 4 + foot) continue;
      fn(x, floating ? tr.pos[i].y : gy, z, i, placed++);
    }
  };
  /** shoulder props sitting on the curb, inside driving reach; they get solid colliders */
  const roadside = (spacing: number, fn: (x: number, y: number, z: number, i: number, sg: number, ry: number, k: number) => void, dOff = HW + 2.0) => {
    let k = 0;
    for (let s = 34; s < tr.length - 30; s += spacing * R0(0.8, 1.25)) {
      const i = Math.floor(s / ds) % n, sg = k % 2 ? 1 : -1;
      if (archS.some(a => Math.abs(a - s) < 9)) continue;
      if (Math.abs(tr.curv[i]) * (HW + 4) > 0.55) continue;
      const p = tr.pos[i], r = tr.right[i]; const x = p.x + r.x * sg * dOff, z = p.z + r.z * sg * dOff;
      if (distTrack(x, z, i, 70) < HW + 9) continue;
      fn(x, p.y, z, i, sg, Math.atan2(tr.tan[i].x, tr.tan[i].z), k++);
    }
  };
  /** an arch spanning the road whose legs sit on the curbs (solid) */
  const spanArch = (i: number, key: Key, col: number, legCol: number, tube = 0.6, legR = 1.0, extra?: (b: Batch, x: number, y: number, z: number, ry: number, r: number) => void) => {
    const p = tr.pos[i], rt = tr.right[i]; const r = HW + 2.1; const ry = Math.atan2(-rt.z, rt.x);
    const g = new THREE.TorusGeometry(r, tube, 8, 36, Math.PI); B.put(key, g, p.x, p.y, p.z, 1, col, ry); g.dispose();
    for (const sg of [-1, 1]) { const x = p.x + rt.x * sg * r, z = p.z + rt.z * sg * r; B.put("solid", P.cylT, x, p.y, z, [legR, 3.2, legR], legCol); B.put("glow", P.tor, x, p.y + 3.2, z, legR * 1.05, col, 0, Math.PI / 2); solid(x, p.y + 1.6, z, legR, 1.6, "arch leg", i, sg * r); }
    extra?.(B, p.x, p.y, p.z, ry, r);
  };
  const straights = (count: number) => { // indices of the straightest stretches, well separated
    const score: [number, number][] = []; for (let i = 0; i < n; i += 10) { let s = 0; for (let j = -20; j <= 20; j++) s += Math.abs(tr.curv[(i + j + n) % n]); score.push([s, i]); }
    score.sort((a, b) => a[0] - b[0]); const out: number[] = [];
    for (const [, i] of score) { if (out.length >= count) break; const sDist = Math.min(i, n - i) * ds; if (sDist < 60) continue; if (out.every(o => { const d = Math.abs(o - i); return Math.min(d, n - d) * ds > 160; })) out.push(i); }
    return out;
  };
  const spacedIdx = (count: number) => { const out: number[] = []; for (let k = 0; k < count; k++) { let i = Math.floor(((k + 0.3 + rnd() * 0.4) / count) * n) % n; for (let t = 0; t < 30 && (Math.abs(tr.curv[i]) * (HW + 4) > 0.5 || archS.some(a => Math.abs(a - i * ds) < 15) || Math.min(i, n - i) * ds < 40); t++) i = (i + 7) % n; out.push(i); } return out; };

  // ---------- reusable pieces ----------
  const lamp = (x: number, y: number, z: number, i: number, sg: number, col: number, h = 7, pole = 0x2a2238) => {
    B.put("solid", P.cyl, x, y, z, [0.75, 0.7, 0.75], 0x1a1424); B.put("shiny", P.cyl, x, y, z, [0.24, h, 0.24], pole);
    B.put("glow", P.sph, x, y + h, z, 0.62, col); B.put("add", P.sph, x, y + h, z, 1.5, col); B.put("glow", P.tor, x, y + 0.75, z, 0.8, col, 0, Math.PI / 2);
    solid(x, y + h / 2, z, 0.8, h / 2, "lamp post", i, sg * (HW + 2));
  };
  const crystal = (b: Batch, key: Key, x: number, y: number, z: number, s: number, col: number, cnt = 4) => {
    for (let j = 0; j < cnt; j++) { const h = s * R0(1.6, 3.2); b.put(key, P.octa, x + R0(-0.6, 0.6) * s, y + h * 0.45, z + R0(-0.6, 0.6) * s, [s * R0(0.35, 0.6), h, s * R0(0.35, 0.6)], col, R0(0, 3), R0(-0.35, 0.35), R0(-0.35, 0.35)); }
  };
  const grandstands = (cols: number[], roof: number) => {
    for (const sg of [-1, 1]) for (let s = 26; s < 96; s += 7) {
      const i = Math.floor(s / ds) % n; const p = tr.pos[i], rt = tr.right[i]; const ry = Math.atan2(tr.tan[i].x, tr.tan[i].z);
      const base = HW + 2.6; if (distTrack(p.x + rt.x * sg * (base + 10), p.z + rt.z * sg * (base + 10), i, 60) < HW + 16) continue;
      const fy = floating ? p.y : Math.min(p.y, gy + 0.1);
      for (let t = 0; t < 4; t++) { const off = base + 1.5 + t * 2.6; const h = (p.y - fy) + 1 + t * 1.6; const x = p.x + rt.x * sg * off, z = p.z + rt.z * sg * off;
        B.put("solid", P.box, x, fy, z, [2.6, h, 7.2], 0x2a1a40, ry); for (let c = -3; c <= 3; c++) B.put("glow", P.box, x + Math.sin(ry) * c * 0.95, fy + h, z + Math.cos(ry) * c * 0.95, [0.7, 0.9, 0.6], cols[(t * 7 + c + 99 + Math.floor(s)) % cols.length], ry); }
      const ox = p.x + rt.x * sg * (base + 13), oz = p.z + rt.z * sg * (base + 13); B.put("shiny", P.cyl, ox, fy, oz, [0.3, p.y - fy + 13, 0.3], 0x444466);
      B.put("glow", P.box, p.x + rt.x * sg * (base + 6), p.y + 12.5, p.z + rt.z * sg * (base + 6), [14, 0.5, 7.4], roof, ry);
      solid(p.x + rt.x * sg * (base + 1.5), p.y + 1, p.z + rt.z * sg * (base + 1.5), 1.3, 1.2, "grandstand", i, sg * (base + 1.5));
    }
  };
  const billboards = (count: number, h = 14) => scatter(count, 6, 40, 9, (x, y, z, i, k) => {
    const ry = Math.atan2(tr.tan[i].x, tr.tan[i].z) + Math.PI / 2 + (rnd() < 0.5 ? 0 : Math.PI); const top = (floating ? y : Math.max(y, tr.pos[i].y - 4)) + h;
    B.put("shiny", P.cyl, x, y, z, [0.45, top - y, 0.45], 0x30304a); B.put("solid", P.boxC, x, top + 4, z, [17, 8.6, 0.5], 0x0a0a14, ry);
    const fx = Math.sin(ry) * 0.3, fz = Math.cos(ry) * 0.3; B.put("bill", P.plane, x + fx, top + 4, z + fz, [16, 8, 1], 0xffffff, ry, 0, 0, billUV(k)); B.put("bill", P.plane, x - fx, top + 4, z - fz, [16, 8, 1], 0xffffff, ry + Math.PI, 0, 0, billUV(k + 3));
  });
  const skyBall = (x: number, y: number, z: number, r: number, col: number, halo?: number) => { B.put("sky", P.ball, x, y, z, r, col); if (halo) B.put("skyAdd", P.sph, x, y, z, r * 1.5, halo); };
  const crescent = (a: number, dist: number, y: number, r: number, col: number, shade: number) => {
    const x = cx + Math.cos(a) * dist, z = cz + Math.sin(a) * dist; B.put("sky", P.ball, x, y, z, r, col); B.put("skyAdd", P.sph, x, y, z, r * 1.6, col);
    const px = -Math.sin(a), pz = Math.cos(a); B.put("sky", P.ball, x - Math.cos(a) * r * 0.5 + px * r * 0.45, y + r * 0.15, z - Math.sin(a) * r * 0.5 + pz * r * 0.45, r * 0.96, shade);
  };
  const peaks = (count: number, r0: number, r1: number, baseY: number, cols: number[], cap: number | null, hMin: number, hMax: number) => horizon(count, r0, r1, (x, z) => {
    const w = R0(60, 150), h = R0(hMin, hMax), ry = R0(0, 6), c = cols[Math.floor(rnd() * cols.length)];
    B.put("solid", P.cone6, x, baseY, z, [w, h, w * R0(0.7, 1.2)], c, ry); if (cap !== null) B.put("solid", P.cone6, x, baseY + h * 0.62, z, [w * 0.39, h * 0.385, w * 0.39 * R0(0.7, 1.2)], cap, ry);
    const w2 = w * 0.6, h2 = h * R0(0.5, 0.8); B.put("solid", P.cone6, x + R0(-1, 1) * w, baseY, z + R0(-1, 1) * w, [w2, h2, w2], cols[Math.floor(rnd() * cols.length)], R0(0, 6));
  });
  const floatRock = (b: Batch, x: number, y: number, z: number, r: number, col: number) => { b.put("solid", P.cone6, x, y - r * 1.4, z, [r, r * 1.4, r], col, R0(0, 6), Math.PI); b.put("solid", P.cyl6, x, y - r * 0.15, z, [r, r * 0.3, r], col, R0(0, 6)); };

  // ================= per-track worlds =================
  switch (id) {
    case "cosmic": {
      const pa = -1.9, px = cx + Math.cos(pa) * (R + 750), pz = cz + Math.sin(pa) * (R + 750), py = midY + 280;
      skyBall(px, py, pz, 170, 0x7a3cff, 0x8a2bff); for (let k = -2; k <= 2; k++) B.put("sky", P.cylC, px, py + k * 38, pz, [Math.sqrt(1 - (k * 38 / 172) ** 2) * 172, 9, Math.sqrt(1 - (k * 38 / 172) ** 2) * 172], [0xb070ff, 0x5a1aaa, 0xff70d0, 0x5a1aaa, 0xb070ff][k + 2]);
      for (const [rr, c] of [[1.55, 0xff2bd6], [1.8, 0x00f0ff], [2.1, 0x39ff14]] as [number, number][]) B.put("skyAdd", P.tor, px, py, pz, [170 * rr, 170 * rr, 170 * rr * 0.05], c, 0.3, 1.25, 0.25);
      crescent(-0.6, R + 650, midY + 330, 70, 0xfff6c0, T.sky.top);
      animated(b => { for (let k = 0; k < 150; k++) { const a = rnd() * Math.PI * 2, r = R + R0(50, 170); const s = R0(1.5, 8); b.put("solid", P.dode, Math.cos(a) * r, midY + R0(25, 75), Math.sin(a) * r, [s, s * R0(0.6, 1), s * R0(0.6, 1.2)], [0x5a4a7a, 0x3a3050, 0x6a5a8a][k % 3], R0(0, 6), R0(0, 6)); if (k % 6 === 0) b.put("glow", P.sph, Math.cos(a) * r, midY + R0(25, 75), Math.sin(a) * r, s * 0.3, 0x39ff14); } },
        (g, t) => { g.rotation.y = t * 0.012; }, [cx, 0, cz]);
      grandstands([0xff2bd6, 0x00f0ff, 0x39ff14, 0xffe600, 0xffffff], 0xff2bd6);
      billboards(9);
      scatter(10, 10, 60, 4, (x, y, z) => { crystal(B, "glow", x, y, z, R0(2, 4), [0xff2bd6, 0x00f0ff, 0x39ff14][Math.floor(rnd() * 3)], 5); });
      roadside(44, (x, y, z, i, sg, _ry, k) => lamp(x, y, z, i, sg, k % 2 ? 0xff2bd6 : 0x00f0ff));
      break;
    }
    case "haze": {
      // === PURPLE HAZE SPEEDWAY: Twilight Futuristic City Speedway Overhaul ===
      // Soft atmospheric twilight moon, orbital skyline halo & distant nebula clouds
      crescent(-0.35, R + 680, midY + 260, 58, 0xffe9b5, T.sky.top);
      horizon(18, 260, 420, (x, z, _a, k) => {
        const py = midY + R0(65, 165);
        B.put("skyAdd", P.sph, x, py, z, [R0(55, 110), R0(12, 24), R0(40, 80)], [0x7b4dff, 0x00c8ff, 0xff8a4c][k % 3]);
      });

      // Helper for varied architectural stepped skyscrapers with glowing window bands, crowns & spires
      const steppedTower = (x: number, baseY: number, z: number, w: number, h: number, k: number, addRoofHolo = false) => {
        const ry = R0(0, Math.PI * 2);
        const bodyCol = [0x9088e8, 0x6fd8ff, 0xc996ff, 0xffb38a][k % 4];
        const trimCol = [0x00f0ff, 0xc04bff, 0xffb347, 0x39ff14][k % 4];
        const h1 = h * 0.56, h2 = h * 0.28, h3 = h * 0.16;
        B.put("win", P.box, x, baseY, z, [w, h1, w * 0.9], bodyCol, ry, 0, 0, [w / 12, h1 / 32, 0, 0]);
        B.put("glow", P.box, x, baseY + h1, z, [w * 1.04, 1.1, w * 0.94], trimCol, ry);
        B.put("win", P.box, x, baseY + h1 + 1.1, z, [w * 0.72, h2, w * 0.68], bodyCol, ry, 0, 0, [w / 15, h2 / 30, 0, 0]);
        B.put("glow", P.box, x, baseY + h1 + h2 + 1.1, z, [w * 0.76, 0.9, w * 0.72], trimCol, ry);
        B.put("shiny", P.box, x, baseY + h1 + h2 + 2.0, z, [w * 0.44, h3, w * 0.44], 0x221d42, ry);
        // Rooftop spire / antenna + beacon
        const topY = baseY + h + 2.0;
        const spireH = R0(12, 34);
        B.put("shiny", P.cylT, x, topY, z, [w * 0.08, spireH, w * 0.08], 0x6870a8);
        B.put("glow", P.sph, x, topY + spireH, z, 1.4, trimCol);
        B.put("add", P.sph, x, topY + spireH, z, 3.6, trimCol);
        if (addRoofHolo) {
          B.put("glow", P.tor, x, topY + 7, z, [w * 0.55, w * 0.55, 0.7], trimCol, ry, Math.PI / 2);
          B.put("bill", P.plane, x, topY + 11, z, [w * 0.9, w * 0.45, 1], 0xffffff, ry, 0, 0, billUV(k));
        }
      };

      // Dense horizon skyline ring (92 architectural stepped skyscrapers)
      horizon(92, 65, 320, (x, z, _a, k) => {
        steppedTower(x, gy, z, R0(15, 34), R0(75, 250), k, k % 5 === 0);
      });

      // Mid-ground architectural skyscrapers with neon skybridges connecting nearby towers
      const midTowers: { x: number; z: number; h: number }[] = [];
      scatter(38, 22, 110, 14, (x, y, z, _i, k) => {
        const w = R0(11, 20), h = R0(44, 115);
        steppedTower(x, y, z, w, h, k, k % 3 === 0);
        midTowers.push({ x, z, h });
      });
      for (let a = 0; a < midTowers.length; a++) {
        for (let b = a + 1; b < midTowers.length; b++) {
          const dx = midTowers[a].x - midTowers[b].x, dz = midTowers[a].z - midTowers[b].z;
          const dist = Math.hypot(dx, dz);
          if (dist > 28 && dist < 85) {
            const mx = (midTowers[a].x + midTowers[b].x) * 0.5, mz = (midTowers[a].z + midTowers[b].z) * 0.5;
            if (distTrack(mx, mz) > HW + 14) {
              const by = gy + Math.min(midTowers[a].h, midTowers[b].h) * 0.55;
              const p1 = new THREE.Vector3(midTowers[a].x, by, midTowers[a].z);
              const p2 = new THREE.Vector3(midTowers[b].x, by, midTowers[b].z);
              B.beam("shiny", P.cylC, p1, p2, 1.3, 0x26224a);
              B.beam("glow", P.cylC, p1.clone().setY(by + 1.4), p2.clone().setY(by + 1.4), 0.35, (a + b) % 2 ? 0x00f0ff : 0xffb347);
              break;
            }
          }
        }
      }

      // Scenic city-park plazas & glowing cyber-trees below & beside the speedway
      scatter(46, 8, 68, 6, (x, y, z, _i, k) => {
        const col = [0x00f0ff, 0x39ff9e, 0xc04bff, 0xffb347][k % 4];
        B.put("solid", P.cyl6, x, y, z, [5.5, 0.9, 5.5], 0x1e1a3a);
        B.put("glow", P.tor, x, y + 0.95, z, [5.2, 5.2, 0.25], col, 0, Math.PI / 2);
        // Cyber-tree cluster on plaza
        for (let t = 0; t < 2; t++) {
          const ox = x + (t ? 1.8 : -1.6), oz = z + (t ? -1.4 : 1.5);
          const th = R0(7, 13);
          B.put("shiny", P.cylT, ox, y + 0.9, oz, [0.45, th, 0.45], 0x2b2548);
          B.put("glow", P.cone6, ox, y + th * 0.65, oz, [3.0, 5.2, 3.0], col, R0(0, 3));
          B.put("solid", P.cone6, ox, y + th * 0.85, oz, [2.1, 3.8, 2.1], 0x1c3a5e, R0(0, 3));
        }
      });

      // Dramatic suspension bridges + overhead race LED gantries
      for (const i of straights(3)) {
        const p = tr.pos[i], rt = tr.right[i], tn = tr.tan[i]; const ry = Math.atan2(tn.x, tn.z); const off = HW + 2.6;
        for (const sg of [-1, 1]) {
          const x = p.x + rt.x * sg * off, z = p.z + rt.z * sg * off;
          B.put("shiny", P.cylT, x, Math.min(gy, p.y), z, [1.4, p.y - Math.min(gy, p.y) + 46, 1.4], 0x2f2856);
          B.put("glow", P.box, x, p.y + 30, z, [3.2, 0.8, 3.2], 0xc04bff, ry);
          B.put("glow", P.box, x, p.y + 44, z, [3.2, 0.8, 3.2], 0x00f0ff, ry);
          B.put("glow", P.box, x - rt.x * sg * 1.45, p.y + 2, z - rt.z * sg * 1.45, [0.25, 42, 0.25], 0x80e8ff, ry);
          solid(x, p.y + 23, z, 1.4, 23, "bridge pylon", i, sg * off);
          for (const dir of [-1, 1]) for (let c = 1; c <= 5; c++) {
            const j = (i + dir * Math.round((c * 9) / ds) + n) % n; const q = tr.pos[j], qr = tr.right[j];
            B.beam("glow", P.cylC, new THREE.Vector3(x, p.y + 44, z), new THREE.Vector3(q.x + qr.x * sg * (HW + 2.3), q.y + 1.8, q.z + qr.z * sg * (HW + 2.3)), 0.12, c % 2 ? 0x00f0ff : 0xffb347);
          }
        }
        const top = new THREE.Vector3(p.x - rt.x * off, p.y + 44, p.z - rt.z * off), top2 = new THREE.Vector3(p.x + rt.x * off, p.y + 44, p.z + rt.z * off);
        B.beam("shiny", P.cylC, top, top2, 0.9, 0x2f2856);
        B.beam("glow", P.cylC, top.setY(p.y + 30), top2.setY(p.y + 30), 0.6, 0xc04bff);
      }

      // Additional overhead race LED gantries with billboards
      for (const i of spacedIdx(4)) {
        const p = tr.pos[i], rt = tr.right[i], tn = tr.tan[i]; const ry = Math.atan2(tn.x, tn.z); const off = HW + 2.5;
        for (const sg of [-1, 1]) {
          const x = p.x + rt.x * sg * off, z = p.z + rt.z * sg * off;
          B.put("shiny", P.box, x, Math.min(gy, p.y), z, [1.3, p.y - Math.min(gy, p.y) + 15, 1.3], 0x282348, ry);
          solid(x, p.y + 7.5, z, 1.0, 7.5, "race gantry", i, sg * off);
        }
        B.put("solid", P.box, p.x, p.y + 13.5, p.z, [off * 2 + 1.5, 2.2, 1.6], 0x16122e, ry + Math.PI / 2);
        B.put("glow", P.box, p.x, p.y + 13.2, p.z, [off * 2 + 1.7, 0.4, 1.8], 0x00f0ff, ry + Math.PI / 2);
        B.put("glow", P.box, p.x, p.y + 15.6, p.z, [off * 2 + 1.7, 0.4, 1.8], 0xffb347, ry + Math.PI / 2);
      }

      // Multi-tier covered spectator grandstands at start + additional mid-track VIP stands with scoreboards
      grandstands([0x00f0ff, 0xffb347, 0xc04bff, 0x39ff14, 0xffffff], 0x00f0ff);
      for (const i of straights(4)) {
        const p = tr.pos[i], rt = tr.right[i], ry = Math.atan2(tr.tan[i].x, tr.tan[i].z);
        for (const sg of [-1, 1]) {
          const base = HW + 5.5;
          const cxS = p.x + rt.x * sg * (base + 8), czS = p.z + rt.z * sg * (base + 8);
          if (distTrack(cxS, czS, i, 55) < HW + 12) continue;
          const fy = Math.min(p.y, gy + 0.1);
          for (let t = 0; t < 5; t++) {
            const off = base + t * 2.5;
            const h = (p.y - fy) + 1.5 + t * 1.8;
            const x = p.x + rt.x * sg * off, z = p.z + rt.z * sg * off;
            B.put("solid", P.box, x, fy, z, [2.5, h, 20], 0x20183c, ry);
            for (let c = -8; c <= 8; c += 2) B.put("glow", P.box, x + Math.sin(ry) * c, fy + h, z + Math.cos(ry) * c, [0.75, 0.9, 0.65], [0x00f0ff, 0xffb347, 0xc04bff, 0x39ff14][(t * 5 + c + 40) % 4], ry);
          }
          // Covered grandstand canopy + glowing scoreboard
          const rx = p.x + rt.x * sg * (base + 6.5), rz = p.z + rt.z * sg * (base + 6.5);
          B.put("shiny", P.box, rx, p.y + 14.5, rz, [15, 0.7, 21], 0x2a2450, ry);
          B.put("glow", P.box, rx, p.y + 14.2, rz, [15.4, 0.35, 21.4], 0x00f0ff, ry);
          B.put("bill", P.plane, p.x + rt.x * sg * (base + 13), p.y + 18.5, p.z + rt.z * sg * (base + 13), [14, 5.5, 1], 0xffffff, ry + (sg > 0 ? -Math.PI / 2 : Math.PI / 2), 0, 0, billUV(i));
        }
      }

      // Elevated monorail viaduct loop + animated passing neon monorail trains!
      const mOff = -(HW + 30); let prev: THREE.Vector3 | null = null; let seg = 0;
      const railPts: THREE.Vector3[] = [];
      for (let i = 0; i <= n; i += 14) {
        const j = i % n; const p = tr.pos[j], rt = tr.right[j]; const v = new THREE.Vector3(p.x + rt.x * mOff, p.y + 20, p.z + rt.z * mOff);
        if (distTrack(v.x, v.z) < HW + 18) { prev = null; continue; }
        railPts.push(v);
        if (prev && prev.distanceTo(v) < 40) {
          B.beam("shiny", P.cylC, prev, v, 1.1, 0x2a2448);
          B.beam("glow", P.cylC, prev.clone().setY(prev.y + 1.2), v.clone().setY(v.y + 1.2), 0.3, 0x00f0ff);
          if (seg++ % 3 === 0) B.put("shiny", P.cyl, v.x, gy, v.z, [0.9, v.y - gy, 0.9], 0x2a2448);
        }
        prev = v;
      }
      if (railPts.length > 8) {
        for (let trIdx = 0; trIdx < 2; trIdx++) {
          animated(b => {
            for (let car = -2; car <= 2; car++) {
              b.put("shiny", P.boxC, 0, 2.2, car * 7.2, [2.6, 2.4, 6.4], 0x1e2246);
              b.put("glow", P.boxC, 0, 2.5, car * 7.2, [2.75, 0.55, 5.8], trIdx === 0 ? 0x00f0ff : 0xffb347);
            }
          }, (g, t) => {
            const f = ((t * 0.045 + trIdx * 0.5) % 1) * railPts.length;
            const i0 = Math.floor(f) % railPts.length, i1 = (i0 + 1) % railPts.length, al = f - Math.floor(f);
            const p0 = railPts[i0], p1 = railPts[i1];
            g.position.set(p0.x + (p1.x - p0.x) * al, p0.y + (p1.y - p0.y) * al, p0.z + (p1.z - p0.z) * al);
            g.rotation.y = Math.atan2(p1.x - p0.x, p1.z - p0.z);
          });
        }
      }

      // Floating dirigibles / blimps with glowing hulls & searchlight cones cruising overhead
      for (let bl = 0; bl < 3; bl++) {
        const orbitR = R * 0.55 + bl * 55, bh = midY + 72 + bl * 18, spd = (bl % 2 ? 1 : -1) * (0.04 + bl * 0.012);
        const col = [0x00f0ff, 0xffb347, 0xc04bff][bl];
        animated(b => {
          b.put("shiny", P.sph, 0, 0, 0, [8, 7.5, 22], 0x26214a);
          b.put("glow", P.tor, 0, 0, 0, [8.3, 8.3, 0.6], col, 0, 0);
          b.put("glow", P.boxC, 0, -7.8, 0, [3.2, 2.2, 8], col);
          b.put("shiny", P.boxC, 0, 3.5, -18, [0.5, 6, 6], 0x3b336b);
          b.put("shiny", P.boxC, 0, 0, -18, [10, 0.5, 6], 0x3b336b);
          // Volumetric searchlight cone sweeping below
          b.put("add", P.cone6, 0, -48, 4, [14, 42, 14], col);
        }, (g, t) => {
          const a = t * spd + bl * 2.1;
          g.position.set(cx + Math.cos(a) * orbitR, bh + Math.sin(t * 0.7 + bl) * 4, cz + Math.sin(a) * orbitR);
          g.rotation.y = -a + (spd > 0 ? 0 : Math.PI);
        });
      }

      // Animated distant hover-traffic light streams weaving around the city skyline
      animated(b => {
        for (let k = 0; k < 64; k++) {
          const a = (k / 64) * Math.PI * 2, r = R + R0(25, 130), h = midY + R0(14, 58);
          const col = k % 3 === 0 ? 0x00f0ff : k % 3 === 1 ? 0xffb347 : 0xff5ca8;
          b.put("glow", P.boxC, Math.cos(a) * r, h, Math.sin(a) * r, [1.4, 0.5, 5.2], col, -a);
        }
      }, (g, t) => { g.rotation.y = t * 0.08; }, [cx, 0, cz]);

      // Floating holographic sky rings above city center (subtle, crisp, not blinding)
      animated(b => {
        b.put("add", P.tor, 0, 0, 0, [115, 115, 3.2], 0x00f0ff, 0, Math.PI / 2);
        b.put("add", P.tor, 0, 14, 0, [85, 85, 2.5], 0xc04bff, 0, Math.PI / 2);
      }, (g, t) => { g.rotation.y = t * 0.14; g.position.y = midY + 95 + Math.sin(t * 0.6) * 5; }, [cx, midY + 95, cz]);

      billboards(12, 16);
      roadside(38, (x, y, z, i, sg, ry, k) => {
        const c = [0x00f0ff, 0xc04bff, 0xffb347][k % 3];
        B.put("solid", P.box, x, y, z, [1.2, 0.6, 1.2], 0x1a1536, ry);
        B.put("shiny", P.cyl, x, y + 0.6, z, [0.22, 6.2, 0.22], 0x3b3564);
        B.put("glow", P.sph, x, y + 6.9, z, 0.65, c);
        B.put("add", P.sph, x, y + 6.9, z, 1.5, c);
        solid(x, y + 3.3, z, 0.75, 3.3, "neon lamp", i, sg * (HW + 2));
      });
      break;
    }
    case "jungle": {
      horizon(10, 80, 220, (x, z) => { const w = R0(90, 150), h = R0(80, 140), d = R0(40, 70); const ry = Math.atan2(cx - x, cz - z);
        B.put("solid", P.box, x, gy, z, [w, h, d], 0x1f3a2a, ry); B.put("solid", P.dode, x, gy + h, z, [w * 0.55, 18, d * 0.6], 0x0f4a20, ry);
        const fx = x + Math.sin(ry) * (d / 2 + 0.6), fz = z + Math.cos(ry) * (d / 2 + 0.6); B.put("add", P.plane, fx, gy + h * 0.5, fz, [w * 0.12, h, 1], 0x60fff0, ry); B.put("glow", P.plane, fx + Math.sin(ry) * 0.3, gy + h * 0.5, fz + Math.cos(ry) * 0.3, [w * 0.04, h, 1], 0xd0fffa, ry);
        B.put("add", P.sph, fx + Math.sin(ry) * 6, gy + 4, fz + Math.cos(ry) * 6, [w * 0.14, 10, 10], 0x40c0b0); });
      scatter(42, 6, 70, 12, (x, y, z) => { const h = R0(28, 48), r = R0(1.4, 2.6); B.put("solid", P.cylT, x, y, z, [r, h, r], 0x3a2a1a, R0(0, 3));
        for (let c = 0; c < 3; c++) B.put("solid", P.sph, x + R0(-5, 5), y + h - c * 6 + R0(-2, 2), z + R0(-5, 5), [R0(8, 13), R0(4, 7), R0(8, 13)], [0x0f5a24, 0x157a30, 0x0a4a1c][c], R0(0, 3));
        for (let c = 0; c < 4; c++) B.put("glow", P.cyl, x + R0(-7, 7), y + h - 18, z + R0(-7, 7), [0.12, R0(8, 14), 0.12], 0x39ffb0);
        B.put("add", P.cone4, x, y + h - 3, z, [12, 6, 12], 0x19ff8c, R0(0, 3), Math.PI); });
      scatter(6, 12, 60, 16, (x, y, z) => { // temple ruin
        const ry = R0(0, 3); for (let t = 0; t < 5; t++) B.put("solid", P.box, x, y + t * 3.5, z, [22 - t * 4, 3.5, 22 - t * 4], t % 2 ? 0x55665a : 0x4a5a4e, ry);
        B.put("glow", P.box, x, y + 17.5, z, [3, 2.6, 3], 0x19ff8c, ry); B.put("add", P.sph, x, y + 19, z, 4, 0x19ff8c);
        for (let c = 0; c < 6; c++) { const a = ry + (c / 6) * Math.PI * 2; const px = x + Math.cos(a) * 15, pz = z + Math.sin(a) * 15; const h = c % 3 === 1 ? R0(2, 5) : R0(9, 13); B.put("solid", P.cyl, px, y, pz, [1.1, h, 1.1], 0x5a6a5a); B.put("solid", P.box, px, y + h, pz, [2.6, 0.8, 2.6], 0x3a6a3a); } });
      scatter(18, 6, 50, 9, (x, y, z, _i, k) => { const caps = [0xff2bd6, 0x00f0ff, 0xffd21a, 0xb026ff, 0x19ff8c]; let h = 0; for (let c = 0; c < 3; c++) { const hh = R0(4, 8); h += hh; const r = 7 - c * 1.8; B.put("solid", P.cyl, x + c * 0.6, y, z, [0.9 - c * 0.2, h, 0.9 - c * 0.2], 0xfff0d0); B.put("glow", P.dome, x + c * 0.6, y + h, z, [r, r * 0.55, r], caps[(k + c) % caps.length]); } });
      roadside(36, (x, y, z, i, sg, ry, k) => { const h = R0(3, 4.6); B.put("solid", P.cyl6, x, y, z, [0.95, h, 0.95], 0x6a7a6a, ry); B.put("glow", P.dome, x, y + h, z, [1.15, 0.6, 1.15], 0x2aff7a); if (k % 3 === 0) B.put("glow", P.dome, x + Math.sin(ry) * 1.6, y + 1.2, z + Math.cos(ry) * 1.6, [0.9, 0.6, 0.9], 0xff2bd6);
        solid(x, y + h / 2, z, 1.0, h / 2, "mossy pillar", i, sg * (HW + 2)); });
      break;
    }
    case "rainbow": {
      animated(b => { for (let k = 0; k < 30; k++) { const a = (k / 30) * Math.PI * 2 + R0(-0.1, 0.1), r = R + R0(30, 170); crystal(b, k % 4 ? "shiny" : "glow", Math.cos(a) * r, midY + R0(-60, 50), Math.sin(a) * r, R0(3, 7), k % 4 ? 0xffb020 : 0xffe680, 6); } },
        (g, t) => { g.rotation.y = t * 0.02; }, [cx, 0, cz]);
      animated(b => { for (const [r, c, tx, tz] of [[560, 0xff2bd6, 1.1, 0.3], [700, 0x2b5cff, 1.35, -0.4], [860, 0xffb020, 0.9, 0.7]] as [number, number, number, number][]) b.put("skyAdd", P.tor, 0, 0, 0, [r, r, r * 0.04], c, 0, tx, tz); },
        (g, t) => { g.rotation.y = t * 0.01; }, [cx, midY + 40, cz]);
      for (const [a, d, y, r] of [[0.8, 1100, 300, 90], [2.6, 1050, 160, 70], [4.4, 1150, 380, 110], [5.6, 1000, 220, 60]] as [number, number, number, number][]) { // spiral galaxies
        const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; const tx = R0(-0.6, 0.6) + Math.PI / 2;
        B.put("skyAdd", P.disc, x, midY + y, z, r, 0x8a6aff, 0, tx); B.put("skyAdd", P.disc, x, midY + y, z, r * 0.45, 0xffe0f0, 0, tx); B.put("sky", P.sph, x, midY + y, z, r * 0.1, 0xffffff);
        for (let k = 1; k <= 3; k++) B.put("skyAdd", P.ring, x, midY + y, z, [r * k * 0.33, r * k * 0.33, r * 0.4], 0xff9cf2, k, tx); }
      skyBall(cx + Math.cos(3.6) * 900, midY + 210, cz + Math.sin(3.6) * 900, 55, 0xc0c8ff, 0x6a7aff); skyBall(cx + Math.cos(1.5) * 950, midY + 120, cz + Math.sin(1.5) * 950, 30, 0xffd0a0, 0xff9a40);
      spacedIdx(8).forEach((i, k) => spanArch(i, "glow", [0xffd040, 0xff9cf2, 0x9ae8ff, 0xb08aff][k % 4], 0x2a1a50, 0.28, 1.0, (b, x, y, z, ry, r) => { for (let c = 1; c < 14; c++) { const a = (c / 14) * Math.PI; b.put("glow", P.sph, x + Math.cos(ry) * Math.cos(a) * r, y + Math.sin(a) * r - 0.9, z - Math.sin(ry) * Math.cos(a) * r, 0.3, 0xffffff); b.put("add", P.sph, x + Math.cos(ry) * Math.cos(a) * r, y + Math.sin(a) * r - 0.9, z - Math.sin(ry) * Math.cos(a) * r, 0.9, 0xffe680); } }));
      roadside(40, (x, y, z, i, sg, ry) => { crystal(B, "shiny", x, y, z, 1.1, 0xffb020, 3); B.put("add", P.sph, x, y + 2, z, 2, 0xff8800); solid(x, y + 2, z, 0.85, 2, "dab crystal", i, sg * (HW + 2)); void ry; }, HW + 2.1);
      break;
    }
    case "beach": {
      const sd = new THREE.Vector3(...T.sky.sunDir).normalize(); const sx = cx + sd.x * 1150, sz = cz + sd.z * 1150, syy = gy + 95;
      B.put("sky", P.ball, sx, syy, sz, 140, 0xffa040); B.put("skyAdd", P.sph, sx, syy, sz, 230, 0xff5a3d); B.put("skyAdd", P.sph, sx, syy, sz, 340, 0xff3d7a);
      const sAng = Math.atan2(sd.x, sd.z); for (let k = 0; k < 14; k++) { const t = R + 30 + k * 70; B.put("add", P.plane, cx + sd.x * t, gy + 0.4, cz + sd.z * t, [36 + k * 9, 46, 1], k % 2 ? 0xff8a3d : 0xffd23d, sAng, -Math.PI / 2); }
      horizon(7, 160, 420, (x, z) => { const w = R0(60, 120), h = R0(45, 90); B.put("solid", P.cone6, x, gy - 2, z, [w, h, w * 0.8], 0x1a3a2a, R0(0, 6)); B.put("glow", P.sph, x, gy + h * 0.95, z, w * 0.06, 0xff5a20); B.put("add", P.sph, x, gy + h + 8, z, w * 0.15, 0xff7a3d); });
      const palm = (b: Batch, x: number, y: number, z: number, h: number, lean: number, ry: number, col: number) => { let px = x, pz = z, py = y; const seg = 5; for (let s = 0; s < seg; s++) { const f = (s + 1) / seg; const nx = x + Math.sin(ry) * lean * f * f, nz = z + Math.cos(ry) * lean * f * f, ny = y + h * f; b.beam("solid", P.cylC, new THREE.Vector3(px, py, pz), new THREE.Vector3(nx, ny, nz), 0.55 - s * 0.06, s % 2 ? 0x8a6a4a : 0x7a5a3a); px = nx; pz = nz; py = ny; }
        for (let k = 0; k < 7; k++) b.put("glow", P.cone4, px, py, pz, [0.9, 6.5, 0.25], col, (k / 7) * Math.PI * 2, Math.PI / 2 - 0.45); b.put("solid", P.sph, px, py - 0.6, pz, 0.7, 0x5a3a1a); };
      scatter(50, 6, 70, 8, (x, y, z, _i, k) => palm(B, x, y, z, R0(10, 18), R0(1, 4), R0(0, 6), T.palmCols[k % T.palmCols.length]));
      scatter(8, 8, 40, 7, (x, y, z) => { B.put("solid", P.cyl, x, y, z, [4, 4, 4], 0x6a4a2a); B.put("solid", P.cone, x, y + 4, z, [6.5, 4.5, 6.5], 0xc8a050); B.put("glow", P.box, x, y + 0.5, z + 4, [1.6, 2.6, 0.2], 0xffb040);
        for (const o of [-1, 1]) { B.put("solid", P.cyl, x + o * 6, y, z, [0.2, 4, 0.2], 0x5a3a1a); B.put("glow", P.cone, x + o * 6, y + 4, z, [0.5, 1.4, 0.5], 0xff7a20); B.put("add", P.sph, x + o * 6, y + 4.6, z, 1.4, 0xff7a20); } });
      scatter(16, 6, 50, 4, (x, y, z, _i, k) => { const c = [0xff4fa0, 0x40e0d0, 0xffd23d, 0xff7a3d][k % 4]; B.put("shiny", P.cyl, x, y, z, [0.12, 4, 0.12], 0xffffff); B.put("glow", P.cone, x, y + 3.6, z, [3.2, 1.3, 3.2], c, R0(0, 3), R0(-0.2, 0.2)); B.put("glow", P.box, x + 1.5, y + 0.02, z, [1.4, 0.05, 3], c); });
      scatter(1, 20, 50, 8, (x, y, z) => { for (let s = 0; s < 8; s++) B.put("shiny", P.cylT, x, y + s * 4, z, [3.2 - s * 0.18, 4, 3.2 - s * 0.18], s % 2 ? 0xffffff : 0xff3d4a); B.put("glow", P.cyl, x, y + 32, z, [2, 3, 2], 0xffe680); B.put("solid", P.cone, x, y + 35, z, [2.4, 2.4, 2.4], 0xff3d4a);
        animated(b => { b.put("add", P.cone, 0, 0, 0, [6, 60, 6], 0xfff0a0, 0, 0, Math.PI / 2); }, (g, t) => { g.rotation.y = t * 0.9; }, [x, y + 33.5, z]); });
      roadside(38, (x, y, z, i, sg, ry, k) => { if (k % 3 === 2) { B.put("solid", P.cyl, x, y, z, [0.35, 4.5, 0.35], 0x5a3a1a); B.put("glow", P.cone, x, y + 4.5, z, [0.6, 1.6, 0.6], 0xff7a20); B.put("add", P.sph, x, y + 5.2, z, 1.6, 0xff7a20); solid(x, y + 2.3, z, 0.6, 2.3, "tiki torch", i, sg * (HW + 2)); }
        else { palm(B, x, y, z, R0(11, 15), R0(2, 3.5), ry + (sg > 0 ? Math.PI / 2 : -Math.PI / 2), T.palmCols[k % T.palmCols.length]); solid(x, y + 3, z, 0.75, 3, "palm trunk", i, sg * (HW + 2)); } }, HW + 2.2);
      break;
    }
    case "skyline": {
      const towers: [number, number, number, number][] = []; const tcol = [0x9ff4ff, 0xfff6d8, 0xff9ce8, 0xd0d0ff];
      const tower = (x: number, z: number, w: number, h: number, k: number) => { const d = w * R0(0.7, 1.3), ry = R0(0, 3); B.put("win", P.box, x, gy, z, [w, h, d], tcol[k % 4], ry, 0, 0, [Math.max(1, Math.round(w / 7)), Math.max(1, Math.round(h / 14)), 0, 0]);
        B.put("glow", P.box, x, gy + h, z, [w + 0.6, 0.8, d + 0.6], [0x00f0ff, 0xffee00, 0xff2bd6, 0x8a2bff][k % 4], ry);
        if (k % 3 === 0) { B.put("shiny", P.cyl, x, gy + h, z, [0.35, R0(10, 24), 0.35], 0x8888aa); B.put("glow", P.sph, x, gy + h + 24, z, 0.9, 0xff2020); }
        if (k % 4 === 1) { B.put("solid", P.boxC, x, gy + h + 6, z, [Math.min(w, 18), 7.4, 0.4], 0x050508, ry); B.put("bill", P.plane, x + Math.sin(ry) * 0.3, gy + h + 6, z + Math.cos(ry) * 0.3, [Math.min(w, 18) - 1, 6.6, 1], 0xffffff, ry, 0, 0, billUV(k)); }
        towers.push([x, z, h, w]); };
      scatter(80, 6, 90, 21, (x, _y, z, i, k) => { const w = R0(12, 24), h = Math.min(R0(40, 190), tr.pos[i].y - gy + R0(10, 120)); tower(x, z, w, h, k); });
      horizon(110, 40, 320, (x, z, _a, k) => tower(x, z, R0(16, 34), R0(60, 260), k));
      for (let a = 0; a < towers.length; a++) for (let b = a + 1; b < towers.length; b++) { const A = towers[a], C = towers[b]; const dd = Math.hypot(A[0] - C[0], A[1] - C[1]); if (dd > 26 && dd < 55 && rnd() < 0.25) { const h = Math.min(A[2], C[2]) * 0.72 + gy; const va = new THREE.Vector3(A[0], h, A[1]), vb = new THREE.Vector3(C[0], h, C[1]); B.beam("shiny", P.cylC, va, vb, 1.6, 0x3a3a5a); B.beam("glow", P.cylC, va.setY(h + 1.7), vb.setY(h + 1.7), 0.25, 0x00f0ff); } }
      animated(b => { for (let k = 0; k < 60; k++) { const a = (k / 60) * Math.PI * 2, r = R + 30 + (k % 3) * 18; b.put("glow", P.boxC, Math.cos(a) * r, midY + 25 + (k % 3) * 9, Math.sin(a) * r, [1.6, 0.8, 3.4], k % 2 ? 0xff2bd6 : 0xffee00, -a); } },
        (g, t) => { g.rotation.y = t * 0.05; }, [cx, 0, cz]);
      roadside(36, (x, y, z, i, sg, ry, k) => { const c = k % 2 ? 0xffee00 : 0x00f0ff; B.put("solid", P.cyl, x, y, z, [0.6, 0.6, 0.6], 0x15151f); B.put("shiny", P.cyl, x, y, z, [0.22, 8, 0.22], 0x555577);
        const rx = tr.right[i].x * -sg * 2.2, rz = tr.right[i].z * -sg * 2.2;
        B.beam("shiny", P.cylC, new THREE.Vector3(x, y + 8, z), new THREE.Vector3(x + rx, y + 8.2, z + rz), 0.18, 0x555577); B.put("glow", P.boxC, x + rx, y + 7.9, z + rz, [1.1, 0.25, 1.1], c, ry); B.put("add", P.cone, x + rx, y, z + rz, [2.4, 7.8, 2.4], c);
        solid(x, y + 4, z, 0.65, 4, "street lamp", i, sg * (HW + 2)); });
      break;
    }
    case "ice": {
      peaks(30, 60, 300, gy - 4, [0x3a4a8a, 0x5a4aa0, 0x2a3a7a, 0x4a5ab0], 0xeef6ff, 120, 300);
      scatter(30, 10, 70, 18, (x, y, z) => { B.put("solid", P.dode, x, y + R0(10, 20), z, [R0(10, 20), R0(28, 55), R0(10, 20)], [0x2a3a6a, 0x3a4a80, 0x24305a][Math.floor(rnd() * 3)], R0(0, 6), R0(-0.2, 0.2)); });
      scatter(34, 5, 55, 6, (x, y, z, _i, k) => { crystal(B, "add", x, y, z, R0(2, 4.5), k % 2 ? 0x7fe8ff : 0xa070ff, 6); crystal(B, "shiny", x, y, z, R0(1, 2), 0xd8f6ff, 2); });
      for (const i of spacedIdx(6)) spanArch(i, "shiny", 0xbfeaff, 0x6a8ac0, 0.9, 1.05, (b, x, y, z, ry, r) => { for (let c = 1; c < 12; c++) { const a = (c / 12) * Math.PI; b.put("add", P.cone, x + Math.cos(ry) * Math.cos(a) * r, y + Math.sin(a) * r - 0.6, z - Math.sin(ry) * Math.cos(a) * r, [0.45, R0(1.5, 3.2), 0.45], 0x9ae8ff, 0, Math.PI); } });
      animated(b => { for (const [a0, col] of [[0.3, 0x39ff9a], [2.4, 0xa070ff], [4.3, 0x40e0ff]] as [number, number][]) { const segs = 28, span = 1.6, rr = R + 260; const pos: number[] = [], cols: number[] = []; const c1 = new THREE.Color(col);
        for (let s = 0; s <= segs; s++) { const a = a0 + (s / segs) * span; const x = Math.cos(a) * rr, z = Math.sin(a) * rr, wob = Math.sin(s * 0.7) * 40; pos.push(x, wob, z, x, wob + 140, z); cols.push(c1.r, c1.g, c1.b, 0, 0, 0); }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array((segs + 1) * 4).fill(0), 2));
        const idx: number[] = []; for (let s = 0; s < segs; s++) { const q = s * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } g.setIndex(idx); g.computeVertexNormals();
        const ng = g.toNonIndexed(); g.dispose(); const arr = b.parts.get("skyAdd") ?? []; arr.push(ng); b.parts.set("skyAdd", arr); } },
        (g, t) => { g.rotation.y = Math.sin(t * 0.05) * 0.3; g.scale.y = 1 + Math.sin(t * 0.7) * 0.15; }, [cx, midY + 150, cz]);
      roadside(36, (x, y, z, i, sg) => { crystal(B, "shiny", x, y, z, 1.2, 0x9ae8ff, 3); B.put("add", P.octa, x, y + 2.4, z, [1.2, 2.8, 1.2], 0x7fe8ff); solid(x, y + 2.4, z, 0.9, 2.4, "ice spire", i, sg * (HW + 2)); });
      break;
    }
    case "volcano": {
      horizon(4, 160, 330, (x, z, _a, k) => { const w = R0(170, 230), h = R0(190, 260); B.put("solid", P.cone, x, gy - 5, z, [w, h, w], 0x2a1410, R0(0, 3)); B.put("solid", P.cyl, x, gy + h * 0.86, z, [w * 0.15, h * 0.06, w * 0.15], 0x1a0a08);
        B.put("glow", P.sph, x, gy + h * 0.9, z, w * 0.12, 0xff5a00); B.put("add", P.sph, x, gy + h * 0.95, z, w * 0.3, 0xff3a0a);
        const slope = Math.atan2(w, h); for (let s = 0; s < 7; s++) { const a = (s / 7) * Math.PI * 2 + R0(-0.3, 0.3); const L = h * R0(0.4, 0.7); const rr = w * 0.15 + Math.sin(slope) * L * 0.5;
          B.put("glow", P.boxC, x + Math.cos(a) * rr, gy + h * 0.86 - Math.cos(slope) * L * 0.5, z + Math.sin(a) * rr, [R0(2, 5), L, 1.5], s % 2 ? 0xff5a00 : 0xffb000, -a + Math.PI / 2, 0, slope); }
        animated(b => { for (let p = 0; p < 10; p++) b.put(p % 3 ? "add" : "glow", P.sph, R0(-10, 10), p * 14, R0(-10, 10), R0(6, 14) * (p % 3 ? 1 : 0.4), p % 3 ? 0x5a2a20 : 0xffa000); },
          (g, t) => { g.position.y = gy + h * 0.9 + ((t * 18 + k * 40) % 60); g.rotation.y = t * 0.3; }, [x, gy + h, z]); });
      scatter(26, 8, 60, 12, (x, y, z) => { for (let c = 0; c < 6; c++) { const r = R0(2.5, 5.5); B.put("solid", P.cyl6, x + R0(-8, 8), y, z + R0(-8, 8), [r, R0(10, 38), r], c % 2 ? 0x15101a : 0x221820); } });
      const vents: V3[] = []; scatter(20, 5, 50, 5, (x, y, z) => { B.put("solid", P.cone6, x, y, z, [4.5, 3.2, 4.5], 0x1a0e0c); B.put("glow", P.sph, x, y + 3.2, z, 1.6, 0xff6a00); B.put("add", P.sph, x, y + 3.6, z, 3.4, 0xff3a00); vents.push([x, y, z]); });
      animated(b => { for (const [x, y, z] of vents) for (let p = 0; p < 3; p++) b.put("add", P.sph, x - cx, y + 6 + p * 5, z - cz, 2 + p * 1.2, 0x4a2a2a); }, (g, t) => { g.position.y = (t * 3) % 6; }, [cx, 0, cz]);
      for (const i of spacedIdx(5)) spanArch(i, "solid", 0x1e1214, 0x2a1a18, 1.3, 1.15, (b, x, y, z, ry, r) => { const g = new THREE.TorusGeometry(r - 1.2, 0.3, 6, 30, Math.PI); b.put("glow", g, x, y, z, 1, 0xff5a00, ry); g.dispose(); });
      roadside(34, (x, y, z, i, sg, ry) => { const h = R0(3, 5.2); B.put("solid", P.cyl6, x, y, z, [0.95, h, 0.95], 0x18121c, ry); B.put("glow", P.boxC, x, y + h * 0.5, z, [0.2, h * 0.8, 1.94], 0xff5a00, ry + 0.5); B.put("glow", P.cyl6, x, y + h, z, [0.7, 0.15, 0.7], 0xff8a00, ry); solid(x, y + h / 2, z, 1.0, h / 2, "basalt column", i, sg * (HW + 2)); });
      break;
    }
    case "castle": {
      peaks(22, 120, 380, tr.minY - 160, [0x2a2a38, 0x22222e, 0x34344a], 0xd8e0ff, 200, 360);
      crescent(1.0, R + 700, midY + 260, 80, 0xeef4ff, T.sky.top);
      const castleKeep = (x: number, y: number, z: number, s: number) => { floatRock(B, x, y, z, 20 * s, 0x3a3040);
        B.put("solid", P.box, x, y, z, [18 * s, 34 * s, 18 * s], 0x3a3640); for (let c = 0; c < 12; c++) { const a = (c / 12) * Math.PI * 2; B.put("solid", P.box, x + Math.cos(a) * 9 * s, y + 34 * s, z + Math.sin(a) * 9 * s, [2.4 * s, 2.6 * s, 2.4 * s], 0x4a4652, a); }
        for (const [ox, oz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const tx = x + ox * 11 * s, tz = z + oz * 11 * s; B.put("solid", P.cyl, tx, y, tz, [3.6 * s, 44 * s, 3.6 * s], 0x34303c); B.put("solid", P.cone, tx, y + 44 * s, tz, [4.6 * s, 12 * s, 4.6 * s], 0x1e2a3a); B.put("glow", P.box, tx, y + 30 * s, tz, [7.4 * s, 2 * s, 1 * s], 0x19c070); }
        for (let w = 0; w < 6; w++) B.put("glow", P.box, x + R0(-7, 7) * s, y + R0(8, 30) * s, z + 9.1 * s, [1.6 * s, 2.8 * s, 0.4], 0x39ff8a);
        B.put("glow", P.plane, x, y + 22 * s, z - 9.3 * s, [5 * s, 14 * s, 1], 0x19c070, Math.PI); B.put("add", P.sph, x, y + 37 * s, z, 6 * s, 0x39ff8a); };
      horizon(9, 50, 260, (x, z) => castleKeep(x, midY + R0(-25, 25), z, R0(1, 1.8)));
      const braz: V3[] = [];
      scatter(16, 8, 50, 6, (x, y, z) => { floatRock(B, x, y - 6, z, 7, 0x3a3040); B.put("solid", P.cyl, x, y - 6, z, [3, 26, 3], 0x3a3640); for (let c = 0; c < 6; c++) { const a = (c / 6) * Math.PI * 2; B.put("solid", P.box, x + Math.cos(a) * 2.8, y + 20, z + Math.sin(a) * 2.8, [1.3, 1.6, 1.3], 0x4a4652, a); }
        B.put("glow", P.plane, x + 3.05, y + 10, z, [2.4, 8, 1], 0x19c070, Math.PI / 2); B.put("glow", P.plane, x - 3.05, y + 10, z, [2.4, 8, 1], 0x19c070, -Math.PI / 2); braz.push([x, y + 20.5, z]); });
      // viaduct following the course at a distance, below road level
      const vOff = HW + 34; let pv: THREE.Vector3 | null = null;
      for (let i = 0; i <= n; i += 12) { const j = i % n, p = tr.pos[j], rt = tr.right[j]; const v = new THREE.Vector3(p.x + rt.x * vOff, p.y - 6, p.z + rt.z * vOff); if (distTrack(v.x, v.z) < HW + 24) { pv = null; continue; }
        if (pv && pv.distanceTo(v) < 30) { B.beam("solid", P.cylC, pv, v, 2.2, 0x4a4450); B.put("solid", P.box, v.x, v.y - 30, v.z, [4, 30, 4], 0x3e3a46); const mid = pv.clone().add(v).multiplyScalar(0.5); const span = pv.distanceTo(v); B.put("solid", P.half, mid.x, v.y - (span * 0.5 - 2), mid.z, [span * 0.5 - 2, span * 0.5 - 2, 14], 0x4a4450, Math.atan2(-(v.z - pv.z), v.x - pv.x)); }
        pv = v; }
      roadside(32, (x, y, z, i, sg, ry) => { B.put("solid", P.box, x, y, z, [1.8, 3.6, 1.8], 0x45404e, ry); B.put("solid", P.box, x, y + 3.6, z, [2.3, 0.6, 2.3], 0x5a5466, ry); B.put("solid", P.cylT, x, y + 4.2, z, [0.6, 0.6, 0.6], 0x2a2a2a); braz.push([x, y + 4.8, z]); solid(x, y + 2.2, z, 1.15, 2.4, "rampart pillar", i, sg * (HW + 2)); });
      animated(b => { for (const [x, y, z] of braz) { b.put("glow", P.cone, x - cx, y, z - cz, [0.7, 1.8, 0.7], 0x39ff8a); b.put("add", P.sph, x - cx, y + 0.9, z - cz, 1.6, 0x19c070); } }, (g, t) => { g.scale.y = 1 + Math.sin(t * 13) * 0.004; g.children.forEach(c => { const m = (c as THREE.Mesh).material as THREE.MeshBasicMaterial; if (m.blending === THREE.AdditiveBlending) m.opacity = 0.45 + Math.sin(t * 11) * 0.12 + Math.sin(t * 17) * 0.08; }); }, [cx, 0, cz]);
      break;
    }
    case "graveyard": {
      const mx = cx + Math.cos(-1.2) * (R + 700), mz = cz + Math.sin(-1.2) * (R + 700); skyBall(mx, midY + 180, mz, 150, 0xffa850, 0xff7a20);
      peaks(16, 180, 400, gy - 4, [0x0a1a18, 0x10221e], null, 60, 140);
      const tree = (x: number, y: number, z: number, h: number) => { let a = new THREE.Vector3(x, y, z); const lean = R0(0, 6); for (let s = 0; s < 3; s++) { const b = a.clone().add(new THREE.Vector3(Math.cos(lean + s) * 1.5, h / 3, Math.sin(lean + s) * 1.5)); B.beam("solid", P.cylC, a, b, 0.9 - s * 0.22, 0x2a2420); a = b; }
        for (let k = 0; k < 6; k++) { const o = new THREE.Vector3(x, y + h * R0(0.45, 0.95), z); const e = o.clone().add(new THREE.Vector3(R0(-7, 7), R0(1, 5), R0(-7, 7))); B.beam("solid", P.cylC, o, e, 0.28, 0x2a2420); const e2 = e.clone().add(new THREE.Vector3(R0(-3, 3), R0(0.5, 3), R0(-3, 3))); B.beam("solid", P.cylC, e, e2, 0.12, 0x2a2420); } };
      scatter(44, 5, 60, 7, (x, y, z) => tree(x, y, z, R0(12, 22)));
      const stone = (b: Batch, x: number, y: number, z: number, ry: number, glow: boolean, s = 1) => { b.put("solid", P.box, x, y, z, [1.5 * s, 1.8 * s, 0.4 * s], 0x5a6664, ry, 0, R0(-0.18, 0.18)); b.put("solid", P.cylC, x, y + 1.8 * s, z, [0.75 * s, 0.4 * s, 0.75 * s], 0x5a6664, ry, Math.PI / 2); if (glow) b.put("glow", P.box, x + Math.sin(ry) * 0.21 * s, y + 0.7 * s, z + Math.cos(ry) * 0.21 * s, [0.8 * s, 0.25 * s, 0.02], 0x5dffd0, ry); };
      scatter(90, 3, 45, 2, (x, y, z, i) => stone(B, x, y, z, Math.atan2(tr.tan[i].x, tr.tan[i].z) + Math.PI / 2 + R0(-0.3, 0.3), rnd() < 0.35, R0(1, 1.6)));
      scatter(8, 8, 45, 8, (x, y, z) => { const ry = R0(0, 6); B.put("solid", P.box, x, y, z, [10, 9, 12], 0x4a5250, ry); B.put("solid", P.cone4, x, y + 9, z, [8.5, 5, 8.5], 0x3a4240, ry + Math.PI / 4); B.put("glow", P.box, x + Math.sin(ry) * 6.05, y, z + Math.cos(ry) * 6.05, [3, 5, 0.1], 0x5dffd0, ry);
        for (const o of [-1, 1]) B.put("solid", P.cyl, x + Math.sin(ry) * 6.6 + Math.cos(ry) * o * 3.8, y, z + Math.cos(ry) * 6.6 - Math.sin(ry) * o * 3.8, [0.6, 9, 0.6], 0x6a7270); B.put("add", P.sph, x, y + 3, z, 7, 0x2a8a70); });
      scatter(4, 10, 40, 8, (x, y, z, i) => { const ry = Math.atan2(tr.tan[i].x, tr.tan[i].z); for (const o of [-1, 1]) B.put("solid", P.box, x + Math.cos(ry) * o * 5, y, z - Math.sin(ry) * o * 5, [1.8, 7, 1.8], 0x4a5250, ry);
        for (let c = -4; c <= 4; c++) { B.put("shiny", P.box, x + Math.cos(ry) * c * 0.95, y, z - Math.sin(ry) * c * 0.95, [0.18, 6 - Math.abs(c) * 0.15, 0.18], 0x1a1a22, ry); B.put("shiny", P.cone4, x + Math.cos(ry) * c * 0.95, y + 6 - Math.abs(c) * 0.15, z - Math.sin(ry) * c * 0.95, [0.3, 0.6, 0.3], 0x1a1a22, ry); }
        B.put("shiny", P.half, x, y + 5.6, z, [4.3, 2.4, 2], 0x1a1a22, ry); B.put("glow", P.sph, x, y + 8, z, 0.6, 0xa6ff00); });
      for (let ph = 0; ph < 3; ph++) animated(b => { scatter(10, 2, 30, 1, (x, y, z, i) => { const yy = Math.max(y, tr.pos[i].y) + R0(5, 14); b.put("glow", P.sph, x, yy, z, 0.7, [0x5dffd0, 0xa6ff00, 0xc0ffee][ph]); b.put("add", P.sph, x, yy, z, 2.4, 0x2affb0); b.put("add", P.cone, x, yy - 3.4, z, [1.2, 3, 1.2], 0x1a8a70, 0, Math.PI); }); },
        (g, t) => { g.position.y = Math.sin(t * 1.3 + ph * 2.1) * 1.6; }, [0, 0, 0]);
      roadside(30, (x, y, z, i, sg, ry, k) => { if (k % 2) { stone(B, x, y, z, ry, k % 4 === 1, 1.25); solid(x, y + 1.3, z, 0.95, 1.4, "tombstone", i, sg * (HW + 2)); } else { B.put("solid", P.box, x, y, z, [1.1, 4, 1.1], 0x3a4240, ry); B.put("glow", P.sph, x, y + 4.5, z, 0.55, 0x5dffd0); B.put("add", P.sph, x, y + 4.5, z, 1.4, 0x5dffd0); solid(x, y + 2, z, 0.8, 2.2, "gate post", i, sg * (HW + 2)); } });
      break;
    }
    case "desert": {
      const layers = [0xb0502a, 0xc8703a, 0x9a4026, 0xd88a4a];
      const mesa = (x: number, z: number, r: number, h: number) => { const ry = R0(0, 3); let y = gy - 2; for (let l = 0; l < 4; l++) { const lh = h / 4, rr = r * (1 - l * 0.05); B.put("solid", P.cyl6, x, y, z, [rr, lh, rr * R0(0.6, 0.9)], layers[l], ry); y += lh; } };
      horizon(26, 70, 330, (x, z) => { if (rnd() < 0.7) mesa(x, z, R0(40, 100), R0(40, 90)); else mesa(x, z, R0(12, 22), R0(70, 120)); });
      scatter(10, 20, 80, 26, (x, _y, z) => mesa(x, z, R0(14, 26), R0(18, 40)));
      for (const [a, r, s] of [[0.6, 520, 1], [0.9, 640, 1.3], [0.4, 700, 0.8]] as V3[]) { const x = cx + Math.cos(a) * (R + r), z = cz + Math.sin(a) * (R + r); B.put("solid", P.cone4, x, gy - 1, z, [130 * s, 140 * s, 130 * s], 0xd8a868, 0.785); B.put("glow", P.sph, x, gy + 140 * s, z, 5 * s, 0xffe060); B.put("add", P.sph, x, gy + 140 * s, z, 18 * s, 0xffb43a); }
      scatter(6, 14, 60, 18, (x, y, z) => { const r = R0(12, 18), ry = R0(0, 3); const g = new THREE.TorusGeometry(r, 3.4, 7, 18, Math.PI); B.put("solid", g, x, y + 2, z, 1, 0xb85a30, ry); g.dispose(); for (const o of [-1, 1]) B.put("solid", P.box, x + Math.cos(ry) * o * r, y, z - Math.sin(ry) * o * r, [8, 4, 7], 0xa04a28, ry); });
      scatter(30, 6, 70, 22, (x, y, z) => B.put("solid", P.dome, x, y - 0.5, z, [R0(18, 34), R0(4, 9), R0(10, 20)], [0xd8a060, 0xe0b070, 0xc89050][Math.floor(rnd() * 3)], R0(0, 3)));
      const cc = T.cactusCols ?? [0x39ff14];
      const sag = (x: number, y: number, z: number, h: number, ry: number, col: number) => { B.put("glow", P.cyl, x, y, z, [0.62, h, 0.62], col, ry); B.put("glow", P.dome, x, y + h, z, 0.62, col);
        for (const o of [-1, 1]) { const ah = h * R0(0.35, 0.6), ax = Math.cos(ry) * o, az = -Math.sin(ry) * o; B.beam("glow", P.cylC, new THREE.Vector3(x, y + ah, z), new THREE.Vector3(x + ax * 1.8, y + ah, z + az * 1.8), 0.4, col); B.put("glow", P.cyl, x + ax * 1.8, y + ah, z + az * 1.8, [0.4, h * 0.35, 0.4], col); } };
      scatter(50, 4, 60, 3, (x, y, z, _i, k) => { const c = cc[k % cc.length]; sag(x, y, z, R0(4, 8), R0(0, 3), c); if (k % 3 === 0) sag(x + 3, y, z + 2, R0(3, 5), R0(0, 3), cc[(k + 1) % cc.length]); });
      roadside(36, (x, y, z, i, sg, ry, k) => { const h = R0(4, 6.5); sag(x, y, z, h, ry, cc[k % cc.length]); solid(x, y + h / 2, z, 0.8, h / 2, "saguaro", i, sg * (HW + 2)); });
      break;
    }
    case "nexus": {
      animated(b => { for (const [r, c, tx] of [[720, 0x00f0ff, 1.2], [880, 0xff2bd6, 1.5], [1050, 0x39ff14, 1.05]] as V3[]) { b.put("skyAdd", P.tor, 0, 0, 0, [r, r, r * 0.06], c, 0, tx); for (let k = 0; k < 40; k++) { const a = (k / 40) * Math.PI * 2; const v = new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0).applyEuler(new THREE.Euler(tx, 0, 0)); b.put("sky", P.boxC, v.x, v.y, v.z, [r * 0.03, r * 0.03, r * 0.012], 0x202040, 0, tx, a); } } },
        (g, t) => { g.rotation.y = t * 0.04; }, [cx, midY, cz]);
      horizon(14, 300, 700, (x, z, _a, k) => B.put("skyAdd", P.cone, x, midY - 200, z, [R0(30, 60), R0(300, 520), R0(30, 60)], k % 2 ? 0xff2bd6 : 0x00f0ff));
      const mono = (x: number, y: number, z: number, h: number, k: number) => { const ry = R0(0, 3); B.put("shiny", P.box, x, y, z, [8, h, 8], 0x0c0c1c, ry); for (const [ox, oz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const lx = (Math.cos(ry) * ox + Math.sin(ry) * oz) * 4.05, lz = (-Math.sin(ry) * ox + Math.cos(ry) * oz) * 4.05; B.put("glow", P.box, x + lx, y, z + lz, [0.35, h, 0.35], [0x00f0ff, 0xff2bd6, 0x39ff14][k % 3], ry); } };
      horizon(20, 40, 260, (x, z, _a, k) => mono(x, midY - R0(20, 80), z, R0(70, 160), k));
      scatter(14, 10, 60, 6, (x, y, z, _i, k) => mono(x, y - R0(10, 30), z, R0(40, 80), k));
      scatter(6, 14, 50, 20, (x, y, z, i, k) => { const ry = Math.atan2(tr.tan[i].x, tr.tan[i].z); const col = [0x00f0ff, 0xff2bd6, 0x39ff14][k % 3]; const yy = y + 12;
        animated(b => { b.put("glow", P.tor, 0, 0, 0, 16, col); b.put("add", P.disc, 0, 0, 0, 15, col); for (let c = 0; c < 8; c++) { const a = (c / 8) * Math.PI * 2; b.put("shiny", P.boxC, Math.cos(a) * 17, Math.sin(a) * 17, 0, [2.4, 2.4, 3], 0x202040, 0, 0, a); } }, (g, t) => { g.rotation.z = t * (0.6 + k * 0.1); }, [x, yy, z]).rotation.y = ry;
        void ry; });
      roadside(36, (x, y, z, i, sg, _ry, k) => { const c = [0x00f0ff, 0xff2bd6, 0x39ff14][k % 3]; B.put("shiny", P.cyl, x, y, z, [0.6, 6, 0.6], 0x15152a); for (let r = 0; r < 3; r++) B.put("glow", P.tor, x, y + 1.6 + r * 1.6, z, 0.85, c, 0, Math.PI / 2); B.put("glow", P.sph, x, y + 6.6, z, 0.75, c); B.put("add", P.sph, x, y + 6.6, z, 2, c); solid(x, y + 3.2, z, 0.85, 3.3, "energy pylon", i, sg * (HW + 2)); });
      break;
    }
    case "clay": {
      // Red-rock canyon mesas, natural stone arches & dusty canyon boulders
      horizon(18, 220, 480, (x, z, _a, k) => { const h = R0(45, 110), w = R0(45, 95); B.put("solid", P.cyl, x, groundY, z, [w * 0.75, h, w], k % 2 ? 0xb54822 : 0x943618); B.put("solid", P.cyl, x, groundY + h, z, [w * 0.82, 5, w * 0.82], 0xd96b38); });
      scatter(28, 10, 65, 8, (x, y, z, _i, k) => { const h = R0(14, 34), w = R0(8, 16); B.put("solid", P.cyl, x, y - 4, z, [w * 0.65, h, w], k % 2 ? 0xa8411e : 0xc45a2c); });
      roadside(30, (x, y, z, i, sg, _ry, k) => { const r = R0(1.2, 2.2); B.put("solid", P.sph, x, y + r * 0.6, z, [r * 1.2, r * 0.9, r], k % 2 ? 0x9c3d1c : 0xc05a2e); solid(x, y + r * 0.6, z, r * 1.1, r, "canyon boulder", i, sg * (HW + 2.5)); });
      break;
    }
    case "bog": {
      // Deep-woods swamp cypress trunks, glowing bog lanterns & mossy rocks
      horizon(22, 160, 420, (x, z, _a, k) => { const h = R0(30, 65); B.put("solid", P.cyl, x, groundY, z, [3.2, h, 3.2], 0x2d1e12); B.put("solid", P.cone, x, groundY + h * 0.7, z, [14, 24, 14], k % 2 ? 0x1c4a26 : 0x245e30); });
      scatter(34, 8, 55, 6, (x, y, z, _i, k) => { const h = R0(12, 24); B.put("solid", P.cyl, x, y - 4, z, [1.4, h, 1.4], 0x3b2616); B.put("solid", P.cone, x, y + h * 0.6, z, [6, 12, 6], 0x255928); B.put("glow", P.sph, x, y + h * 0.45, z, 0.7, k % 2 ? 0x7dff4f : 0xffe66d); });
      roadside(28, (x, y, z, i, sg, _ry, k) => { const c = k % 2 ? 0x7dff4f : 0x40ffe0; B.put("solid", P.cyl, x, y, z, [0.45, 4.2, 0.45], 0x4a2f18); B.put("glow", P.sph, x, y + 4.5, z, 0.65, c); B.put("add", P.sph, x, y + 4.5, z, 1.8, c); solid(x, y + 2.1, z, 0.7, 2.2, "swamp lantern", i, sg * (HW + 2.2)); });
      break;
    }
    case "creek": {
      // Mountain pine forest ridge, rustic trail posts & sun-dappled boulders
      horizon(24, 200, 480, (x, z, _a, k) => { const h = R0(55, 130), w = R0(55, 110); B.put("solid", P.cone, x, groundY, z, [w, h, w], k % 2 ? 0x225432 : 0x1b4228); });
      scatter(44, 8, 60, 5, (x, y, z, _i, k) => { const h = R0(12, 26); B.put("solid", P.cyl, x, y - 4, z, [1.1, h * 0.5, 1.1], 0x5c3a1e); B.put("solid", P.cone, x, y + h * 0.3, z, [5.5, h * 0.85, 5.5], k % 2 ? 0x2c7838 : 0x3b8f42); });
      roadside(28, (x, y, z, i, sg) => { B.put("solid", P.cyl, x, y, z, [0.45, 3.6, 0.45], 0x6b4423); B.put("glow", P.sph, x, y + 3.8, z, 0.45, 0xffd147); solid(x, y + 1.8, z, 0.65, 1.9, "trail post", i, sg * (HW + 2.2)); });
      break;
    }
    case "haunted_forest": {
      // Trippy Haunted Forest: towering indigo deadwood silhouette forest, giant glowing psychedelic mushrooms & floating neon wisps!
      horizon(28, 160, 420, (x, z, _a, k) => { const h = R0(48, 105); B.put("solid", P.cyl, x, groundY, z, [4.2, h, 4.2], 0x1c0b2e); B.put("solid", P.sph, x, groundY + h, z, [18, 14, 18], k % 2 ? 0x351059 : 0x240a42); B.put("glow", P.sph, x, groundY + h * 0.6, z, 1.6, k % 3 === 0 ? 0x39ff14 : k % 3 === 1 ? 0xff2bd6 : 0x00f0ff); });
      scatter(46, 9, 58, 5, (x, y, z, _i, k) => {
        const col = [0x00f0ff, 0xff2bd6, 0xb026ff, 0x39ff14][k % 4];
        if (k % 2 === 0) {
          // oversized psychedelic glowing mushroom
          const h = R0(6, 14), r = R0(3.5, 6.8);
          B.put("solid", P.cyl, x, y - 2, z, [r * 0.25, h, r * 0.25], 0x381d52);
          B.put("glow", P.sph, x, y + h - 1, z, [r, r * 0.55, r], col);
          B.put("add", P.sph, x, y + h - 1, z, [r * 1.4, r * 0.8, r * 1.4], col);
        } else {
          // twisted haunted background tree with glowing eyes
          const h = R0(14, 28);
          B.put("solid", P.cyl, x, y - 3, z, [1.8, h, 1.8], 0x281040);
          B.put("solid", P.sph, x, y + h - 2, z, [6.5, 5, 6.5], 0x3d1266);
          B.put("glow", P.sph, x, y + h * 0.45, z, 0.55, 0x39ff14);
        }
      });
      break;
    }
  }

  // ================= 3-layer background enrichment pass across all 16 tracks =================
  switch (id) {
    case "cosmic": {
      // Space-dome pavilions, glowing cosmic trees, tethered blimps & animated orbital shuttles
      scatter(18, 12, 68, 9, (x, y, z, _i, k) => {
        const col = [0x00f0ff, 0xff2bd6, 0x39ff14][k % 3];
        B.put("solid", P.cyl6, x, y, z, [6.5, 1.6, 6.5], 0x241840);
        B.put("add", P.dome, x, y + 1.6, z, [5.8, 5.2, 5.8], col);
        B.put("glow", P.tor, x, y + 1.7, z, [6.2, 6.2, 0.35], col, 0, Math.PI / 2);
      });
      scatter(34, 8, 62, 5, (x, y, z, _i, k) => {
        const col = [0x39ff14, 0x00f0ff, 0xc04bff][k % 3], h = R0(9, 17);
        B.put("solid", P.cylT, x, y, z, [0.55, h, 0.55], 0x2a1b44);
        B.put("glow", P.sph, x, y + h, z, [3.6, 2.5, 3.6], col);
        B.put("add", P.sph, x, y + h, z, [5.0, 3.4, 5.0], col);
      });
      for (let s = 0; s < 3; s++) {
        const rad = R * 0.65 + s * 45, sh = midY + 48 + s * 18, col = [0x00f0ff, 0xff2bd6, 0x39ff14][s];
        animated(b => {
          b.put("shiny", P.cone6, 0, 0, 4, [2.8, 9, 2.8], 0x8090c0, 0, Math.PI / 2);
          b.put("solid", P.boxC, 0, 0, -2, [8.5, 0.4, 3.2], 0x3a2a60);
          b.put("glow", P.sph, 0, 0, -4.5, 1.4, col);
        }, (g, t) => { const a = t * (0.09 + s * 0.025) + s * 2.1; g.position.set(cx + Math.cos(a) * rad, sh + Math.sin(t + s) * 4, cz + Math.sin(a) * rad); g.rotation.y = -a; });
      }
      break;
    }
    case "jungle": {
      // Extra towering kapok silhouettes, mossy stepped temple ruins, glowing tropical flowers & soaring birds/fireflies
      horizon(28, 70, 240, (x, z, _a, k) => {
        const h = R0(55, 105);
        B.put("solid", P.cylT, x, gy, z, [4.2, h, 4.2], 0x2b1d12);
        B.put("solid", P.sph, x, gy + h, z, [22, 11, 22], k % 2 ? 0x0f5a26 : 0x186e30);
      });
      scatter(36, 6, 52, 4, (x, y, z, _i, k) => {
        const col = [0xff2bd6, 0xffd21a, 0x00ffd0, 0x39ff14][k % 4];
        B.put("solid", P.cyl, x, y, z, [0.35, 3.5, 0.35], 0x126628);
        B.put("glow", P.cone6, x, y + 3.4, z, [2.6, 1.5, 2.6], col, R0(0, 3), Math.PI);
      });
      animated(b => {
        for (let k = 0; k < 48; k++) {
          const a = (k / 48) * Math.PI * 2, r = R0(40, R + 70), h = midY + R0(18, 52);
          b.put("glow", P.sph, Math.cos(a) * r, h, Math.sin(a) * r, 0.75, k % 2 ? 0x39ff14 : 0xffd21a);
        }
      }, (g, t) => { g.rotation.y = t * 0.05; g.position.y = Math.sin(t * 0.8) * 3; }, [cx, 0, cz]);
      break;
    }
    case "rainbow": {
      // Extra floating crystal islands, rainbow comet rings, nebula puffs, prism towers & cruising star-ships
      scatter(26, 14, 78, 9, (x, y, z, _i, k) => {
        const col = [0xff2bd6, 0x00f0ff, 0xffe600, 0x39ff14, 0x9b4dff][k % 5];
        const py = y + R0(-6, 18);
        floatRock(B, x, py, z, R0(5, 10), 0x322058);
        crystal(B, "glow", x, py, z, R0(2.2, 4.2), col, 4);
      });
      horizon(14, 100, 260, (x, z, _a, k) => {
        const col = [0xff2bd6, 0x00f0ff, 0xffe600, 0x39ff14][k % 4];
        B.put("skyAdd", P.tor, x, midY + R0(25, 95), z, [R0(24, 48), R0(24, 48), 2.8], col, R0(0, 3), R0(0, 2));
      });
      for (let s = 0; s < 3; s++) {
        const rad = R * 0.75 + s * 40, sh = midY + 42 + s * 16, col = [0x00f0ff, 0xff2bd6, 0xffe600][s];
        animated(b => {
          b.put("shiny", P.cone6, 0, 0, 5, [3.2, 11, 3.2], 0xffffff, 0, Math.PI / 2);
          b.put("glow", P.boxC, 0, 0, -1, [10, 0.5, 3], col);
        }, (g, t) => { const a = -t * (0.08 + s * 0.02) + s * 2.2; g.position.set(cx + Math.cos(a) * rad, sh + Math.cos(t + s) * 5, cz + Math.sin(a) * rad); g.rotation.y = -a + Math.PI; });
      }
      break;
    }
    case "beach": {
      // Beach boardwalks, surf shacks, colorful umbrellas & cabanas, rock sea-stacks, horizon Ferris wheel, sailboats & seagulls
      scatter(28, 7, 52, 5, (x, y, z, _i, k) => {
        const col = [0xff4f88, 0x00e5ff, 0xffd21a, 0x39ff88][k % 4];
        B.put("solid", P.cyl, x, y, z, [0.18, 4.4, 0.18], 0xe8d8b8);
        B.put("glow", P.cone6, x, y + 3.8, z, [3.4, 1.5, 3.4], col, R0(0, 3));
        B.put("solid", P.box, x + 1.8, y, z, [2.4, 0.45, 1.2], 0xf0e0c0, R0(0, 3));
      });
      scatter(14, 12, 66, 8, (x, y, z, _i, k) => {
        // Surf shack / tiki cabana on wooden deck
        const ry = R0(0, 3), col = [0xff6b35, 0x00d9ff, 0xffd21a][k % 3];
        B.put("solid", P.box, x, y, z, [8, 0.8, 6.5], 0x8a5a32, ry);
        B.put("solid", P.box, x, y + 0.8, z, [6.2, 4.2, 5], 0xd8a870, ry);
        B.put("solid", P.cone4, x, y + 5.0, z, [5.8, 3.2, 5.8], 0xc99a4a, ry + Math.PI / 4);
        B.put("glow", P.box, x, y + 2.6, z, [6.4, 1.1, 2.2], col, ry);
      });
      // Horizon pier & Ferris wheel silhouette
      const fa = 0.65, fx = cx + Math.cos(fa) * (R + 145), fz = cz + Math.sin(fa) * (R + 145), fry = Math.atan2(cx - fx, cz - fz);
      B.put("solid", P.box, fx, gy, fz, [14, 5, 65], 0x6b4a2b, fry);
      B.put("shiny", P.cyl, fx, gy + 5, fz, [1.5, 44, 1.5], 0x4a3860);
      B.put("glow", P.tor, fx, gy + 48, fz, [30, 30, 1.1], 0xff9f43, fry, 0);
      B.put("glow", P.tor, fx, gy + 48, fz, [22, 22, 0.7], 0x00f0ff, fry, 0);
      // Animated ocean sailboats & soaring seagulls
      animated(b => {
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2, r = R + R0(45, 130);
          const bx = Math.cos(a) * r, bz = Math.sin(a) * r;
          b.put("solid", P.box, bx, gy + 0.4, bz, [3.2, 1.8, 9.5], 0xffffff, -a);
          b.put("glow", P.cone4, bx, gy + 2.2, bz, [3.5, 10, 0.8], k % 2 ? 0xff6b8b : 0xffe66d, -a);
        }
      }, (g, t) => { g.rotation.y = t * 0.018; }, [cx, 0, cz]);
      animated(b => {
        for (let k = 0; k < 24; k++) {
          const a = (k / 24) * Math.PI * 2, r = R0(50, R + 80), h = midY + R0(26, 62);
          b.put("solid", P.boxC, Math.cos(a) * r, h, Math.sin(a) * r, [3.4, 0.35, 0.9], 0xfff8e8, -a);
        }
      }, (g, t) => { g.rotation.y = t * 0.09; g.position.y = Math.sin(t * 1.4) * 2.5; }, [cx, 0, cz]);
      break;
    }
    case "skyline": {
      // Extra downtown stepped skyscrapers, rooftop tower cranes, glowing park trees, blimps & multi-lane flying cars
      scatter(26, 18, 86, 12, (x, y, z, _i, k) => {
        const w = R0(10, 18), h = R0(45, 105), ry = R0(0, 3);
        const col = [0x00f0ff, 0x39ff14, 0xffd21a, 0xff4fa8][k % 4];
        B.put("win", P.box, x, y, z, [w, h, w], 0xa0d8ff, ry, 0, 0, [w / 12, h / 32, 0, 0]);
        B.put("glow", P.box, x, y + h, z, [w * 1.04, 1.0, w * 1.04], col, ry);
        if (k % 3 === 0) { // Rooftop tower crane
          B.put("shiny", P.cyl, x, y + h + 1, z, [0.7, 18, 0.7], 0xffcc22);
          B.put("shiny", P.box, x, y + h + 18, z, [22, 1.2, 1.2], 0xffcc22, ry);
        }
      });
      scatter(28, 7, 50, 5, (x, y, z, _i, k) => {
        B.put("solid", P.cyl, x, y, z, [0.5, 8, 0.5], 0x3b2a20);
        B.put("glow", P.sph, x, y + 8.5, z, [3.2, 2.8, 3.2], k % 2 ? 0x39ff88 : 0x00e5ff);
      });
      animated(b => {
        for (let k = 0; k < 56; k++) {
          const a = (k / 56) * Math.PI * 2, r = R + R0(15, 110), h = midY + R0(16, 65);
          b.put("glow", P.boxC, Math.cos(a) * r, h, Math.sin(a) * r, [1.3, 0.5, 4.8], k % 2 ? 0x00f0ff : 0xffd21a, -a);
        }
      }, (g, t) => { g.rotation.y = -t * 0.085; }, [cx, 0, cz]);
      break;
    }
    case "ice": {
      // Crystal stalagmites, frozen glacier arches, glowing igloos/ice-lantern lodges, snow-covered pines & aurora ribbons
      scatter(44, 7, 62, 5, (x, y, z, _i, k) => {
        const h = R0(10, 22);
        B.put("solid", P.cyl, x, y, z, [0.65, h * 0.35, 0.65], 0x4a3525);
        B.put("solid", P.cone6, x, y + h * 0.25, z, [4.6, h * 0.65, 4.6], k % 2 ? 0x1b5248 : 0x24665a);
        B.put("solid", P.cone6, x, y + h * 0.55, z, [3.4, h * 0.48, 3.4], 0xdff6ff);
      });
      scatter(16, 10, 64, 8, (x, y, z, _i, k) => {
        // Glowing igloo / ice lodge
        const col = k % 2 ? 0x60f8ff : 0xffe082;
        B.put("shiny", P.dome, x, y, z, [6.2, 4.8, 6.2], 0xb8eeff);
        B.put("glow", P.box, x, y + 1.2, z + 5.6, [2.2, 2.2, 1.4], col);
      });
      scatter(12, 14, 70, 10, (x, y, z) => {
        B.put("add", P.tor, x, y + 2, z, [11, 11, 2.2], 0x80f4ff, R0(0, 3), 0);
      });
      animated(b => {
        for (let k = 0; k < 14; k++) {
          const a = (k / 14) * Math.PI * 2, r = R + 120;
          b.put("skyAdd", P.boxC, Math.cos(a) * r, midY + 115 + Math.sin(k) * 18, Math.sin(a) * r, [70, 26, 2], k % 2 ? 0x39ffb8 : 0x60b8ff, -a);
        }
      }, (g, t) => { g.rotation.y = t * 0.015; }, [cx, 0, cz]);
      break;
    }
    case "volcano": {
      // Smoking lava vents, magma geysers, charred iron watchtowers, lava waterfalls & rising ember plumes
      scatter(22, 9, 64, 7, (x, y, z, _i, k) => {
        const h = R0(8, 18);
        B.put("solid", P.cone6, x, y, z, [5.5, h, 5.5], 0x261818);
        B.put("glow", P.cyl, x, y + h * 0.8, z, [1.8, 4.5, 1.8], k % 2 ? 0xff4500 : 0xffb300);
        B.put("add", P.sph, x, y + h + 3.5, z, [3.8, 4.5, 3.8], 0xff6a00);
      });
      scatter(14, 12, 66, 8, (x, y, z) => {
        // Charred iron obsidian watchtower with fire brazier
        const h = R0(20, 34);
        B.put("solid", P.box, x, y, z, [4.6, h, 4.6], 0x1e1416);
        B.put("solid", P.box, x, y + h, z, [6.4, 2.2, 6.4], 0x2e1e1e);
        B.put("glow", P.sph, x, y + h + 3.4, z, 2.2, 0xff5500);
        B.put("add", P.sph, x, y + h + 3.8, z, 4.8, 0xff8800);
      });
      animated(b => {
        for (let k = 0; k < 60; k++) {
          const a = (k / 60) * Math.PI * 2, r = R0(30, R + 90), h = midY + R0(8, 68);
          b.put("glow", P.sph, Math.cos(a) * r, h, Math.sin(a) * r, R0(0.6, 1.3), k % 2 ? 0xff5500 : 0xffd21a);
        }
      }, (g, t) => { g.rotation.y = t * 0.04; g.position.y = ((t * 9) % 36) - 10; }, [cx, 0, cz]);
      break;
    }
    case "castle": {
      // Clustered castle keeps with spires & banners, stone aqueduct arches, hillside cypress groves & floating wizard lanterns
      scatter(16, 14, 72, 10, (x, y, z, _i, k) => {
        const h = R0(24, 46), col = k % 2 ? 0xff3b5c : 0x8a4dff;
        B.put("solid", P.cyl, x, y, z, [4.8, h, 4.8], 0x6c6678);
        B.put("solid", P.cone6, x, y + h, z, [5.6, 13, 5.6], 0x2d2448);
        B.put("glow", P.box, x, y + h + 12, z, [0.4, 5.5, 3.2], col);
      });
      scatter(10, 18, 76, 12, (x, y, z) => {
        // Stone aqueduct arch span
        const ry = R0(0, 3);
        for (let p = -1; p <= 1; p++) B.put("solid", P.box, x + Math.cos(ry) * p * 10, y, z + Math.sin(ry) * p * 10, [3.2, 18, 3.2], 0x726c7e, ry);
        B.put("solid", P.box, x, y + 17.5, z, [24, 3.2, 3.6], 0x645e70, ry);
      });
      scatter(42, 7, 58, 4, (x, y, z) => {
        const h = R0(10, 20);
        B.put("solid", P.cyl, x, y, z, [0.55, h * 0.25, 0.55], 0x422d1e);
        B.put("solid", P.cone6, x, y + h * 0.2, z, [2.4, h * 0.85, 2.4], 0x1c4a2e);
      });
      animated(b => {
        for (let k = 0; k < 44; k++) {
          const a = (k / 44) * Math.PI * 2, r = R0(35, R + 75), h = midY + R0(14, 48);
          b.put("glow", P.sph, Math.cos(a) * r, h, Math.sin(a) * r, 0.9, k % 2 ? 0xffb84d : 0xb366ff);
        }
      }, (g, t) => { g.rotation.y = t * 0.035; g.position.y = Math.sin(t * 0.9) * 3; }, [cx, 0, cz]);
      break;
    }
    case "graveyard": {
      // Dense crooked deadwood trees, gothic iron fences, tilted headstone clusters, ornate mausoleums, glowing pumpkins & haunted manor
      scatter(42, 7, 58, 5, (x, y, z, _i, k) => {
        const h = R0(11, 22);
        B.put("solid", P.cylT, x, y, z, [1.1, h, 1.1], 0x221b26, R0(0, 3), R0(-0.12, 0.12));
        B.put("solid", P.cyl, x + 2.2, y + h * 0.65, z, [0.45, 6.5, 0.45], 0x221b26, 0, 0.7);
        B.put("solid", P.cyl, x - 2.0, y + h * 0.72, z, [0.4, 5.5, 0.4], 0x221b26, 0, -0.65);
        if (k % 3 === 0) B.put("glow", P.sph, x + 2.2, y + 0.9, z + 1.8, 1.1, 0xff7b00);
      });
      scatter(34, 6, 48, 4, (x, y, z, _i, k) => {
        // Headstone cluster + wrought-iron fence post
        const ry = R0(0, 3);
        B.put("solid", P.box, x, y, z, [2.2, 3.6, 0.6], 0x5c5c6e, ry, R0(-0.18, 0.18));
        B.put("solid", P.box, x + 2.5, y, z + 1.1, [1.8, 2.8, 0.5], 0x4e4e5e, ry + 0.3, R0(-0.2, 0.2));
        if (k % 2 === 0) B.put("glow", P.sph, x - 1.5, y + 0.8, z, 0.75, 0x39ff14);
      });
      scatter(14, 12, 64, 8, (x, y, z) => {
        // Ornate stone mausoleum
        const ry = R0(0, 3);
        B.put("solid", P.box, x, y, z, [7.5, 6.5, 9.5], 0x4a485a, ry);
        B.put("solid", P.cone4, x, y + 6.5, z, [6.5, 4.5, 6.5], 0x323042, ry + Math.PI / 4);
        B.put("glow", P.box, x, y + 2.2, z, [2.2, 3.8, 9.8], 0x7dff4f, ry);
      });
      // Looming haunted manor silhouette on the horizon
      const ma = -2.2, mx = cx + Math.cos(ma) * (R + 170), mz = cz + Math.sin(ma) * (R + 170), mry = Math.atan2(cx - mx, cz - mz);
      B.put("solid", P.box, mx, gy, mz, [62, 42, 30], 0x1b1526, mry);
      B.put("solid", P.cone4, mx, gy + 42, mz, [48, 26, 26], 0x140e1e, mry);
      B.put("solid", P.box, mx + Math.cos(mry) * 26, gy, mz + Math.sin(mry) * 26, [14, 68, 14], 0x1b1526, mry);
      B.put("solid", P.cone4, mx + Math.cos(mry) * 26, gy + 68, mz + Math.sin(mry) * 26, [12, 22, 12], 0x140e1e, mry);
      B.put("glow", P.box, mx, gy + 20, mz, [38, 6, 31], 0xff9f1a, mry);
      animated(b => {
        for (let k = 0; k < 36; k++) {
          const a = (k / 36) * Math.PI * 2, r = R0(30, R + 75), h = midY + R0(10, 42);
          b.put("add", P.sph, Math.cos(a) * r, h, Math.sin(a) * r, 1.8, k % 2 ? 0x60ffb8 : 0xb066ff);
        }
      }, (g, t) => { g.rotation.y = t * 0.05; g.position.y = Math.sin(t * 1.1) * 4; }, [cx, 0, cz]);
      break;
    }
    case "desert": {
      // Red-rock canyon arches, stepped pyramids, desert oasis palm clusters, sandstone obelisks & giant saguaro cacti
      scatter(12, 16, 72, 10, (x, y, z) => {
        B.put("solid", P.tor, x, y + 1, z, [12, 12, 2.8], 0xc96236, R0(0, 3), 0);
      });
      scatter(16, 10, 62, 7, (x, y, z) => {
        // Desert oasis pool + palm cluster
        B.put("glow", P.cyl, x, y + 0.1, z, [6.5, 0.3, 6.5], 0x00d9c0);
        for (let p = 0; p < 3; p++) {
          const ox = x + Math.cos(p * 2.1) * 5.2, oz = z + Math.sin(p * 2.1) * 5.2, h = R0(10, 15);
          B.put("solid", P.cyl, ox, y, oz, [0.55, h, 0.55], 0x7a4e2a);
          B.put("solid", P.cone6, ox, y + h, oz, [4.2, 2.4, 4.2], 0x248c3e);
        }
      });
      scatter(20, 9, 60, 5, (x, y, z) => {
        // Sandstone obelisk
        const h = R0(14, 26);
        B.put("solid", P.box, x, y, z, [3.2, h, 3.2], 0xd9a86c, R0(0, 3));
        B.put("glow", P.cone4, x, y + h, z, [2.4, 4.2, 2.4], 0xffd21a, 0.78);
      });
      scatter(38, 7, 56, 3.5, (x, y, z) => {
        const h = R0(7, 13);
        B.put("solid", P.cyl, x, y, z, [0.75, h, 0.75], 0x2e7d32);
        B.put("solid", P.cyl, x + 1.4, y + h * 0.45, z, [0.55, 3.4, 0.55], 0x2e7d32);
        B.put("solid", P.cyl, x - 1.3, y + h * 0.58, z, [0.5, 2.8, 0.5], 0x2e7d32);
      });
      break;
    }
    case "nexus": {
      // Interlocking rotating metal gears, floating space-station docks, plasma pylons & hovering cargo drones
      scatter(26, 9, 62, 6, (x, y, z, _i, k) => {
        const col = [0x00f0ff, 0x39ff14, 0xff9f1a][k % 3], h = R0(14, 28);
        B.put("shiny", P.cyl6, x, y, z, [1.8, h, 1.8], 0x303852);
        B.put("glow", P.tor, x, y + h * 0.6, z, [3.2, 3.2, 0.5], col, 0, Math.PI / 2);
        B.put("glow", P.sph, x, y + h + 1.5, z, 1.6, col);
      });
      horizon(14, 90, 230, (x, z, _a, k) => {
        // Floating space-station dock
        const py = midY + R0(20, 75), col = k % 2 ? 0x00f0ff : 0xffb347;
        B.put("shiny", P.box, x, py, z, [28, 10, 18], 0x2c344c, R0(0, 3));
        B.put("glow", P.tor, x, py + 5, z, [18, 18, 1.2], col, 0, Math.PI / 2);
      });
      for (let gr = 0; gr < 2; gr++) {
        const r = R * 0.55 + gr * 55, gh = midY + 55 + gr * 24;
        animated(b => {
          b.put("shiny", P.tor, 0, 0, 0, [32, 32, 3.2], 0x54627e, 0, Math.PI / 2);
          for (let t = 0; t < 12; t++) {
            const a = (t / 12) * Math.PI * 2;
            b.put("glow", P.boxC, Math.cos(a) * 35, 0, Math.sin(a) * 35, [5, 3.5, 4], gr ? 0x00f0ff : 0xff9f1a, -a);
          }
        }, (g, t) => { g.rotation.y = t * (gr ? -0.22 : 0.18); }, [cx + (gr ? 95 : -95), gh, cz + (gr ? -60 : 60)]);
      }
      animated(b => {
        for (let k = 0; k < 28; k++) {
          const a = (k / 28) * Math.PI * 2, r = R0(40, R + 70), h = midY + R0(14, 48);
          b.put("shiny", P.boxC, Math.cos(a) * r, h, Math.sin(a) * r, [3.2, 1.6, 4.4], 0x485670, -a);
          b.put("glow", P.sph, Math.cos(a) * r, h - 1.0, Math.sin(a) * r, 0.85, 0x00f0ff);
        }
      }, (g, t) => { g.rotation.y = t * 0.06; }, [cx, 0, cz]);
      break;
    }
    case "clay": {
      // Layered red-rock hoodoos, wooden mine-shaft trestles, water towers, rustic ranch fences, cacti & circling canyon hawks
      scatter(34, 8, 66, 6, (x, y, z) => {
        const h = R0(10, 24);
        B.put("solid", P.cyl6, x, y, z, [2.6, h, 2.6], 0xb84a28);
        B.put("solid", P.cyl6, x, y + h, z, [4.6, 2.8, 4.6], 0xd46238);
      });
      scatter(10, 12, 64, 8, (x, y, z) => {
        // Rustic wooden water tower
        for (const [ox, oz] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) B.put("solid", P.cyl, x + ox, y, z + oz, [0.45, 11, 0.45], 0x6b4423);
        B.put("solid", P.cyl, x, y + 11, z, [4.2, 6.2, 4.2], 0x8a5a32);
        B.put("solid", P.cone6, x, y + 17.2, z, [4.8, 3.2, 4.8], 0x5c3a1e);
      });
      scatter(10, 14, 68, 9, (x, y, z) => {
        // Wooden mine-shaft trestle frame
        const ry = R0(0, 3);
        B.put("solid", P.box, x, y, z, [11, 9, 8], 0x5c3a1e, ry);
        B.put("solid", P.box, x, y + 9, z, [13, 1.4, 9.5], 0x7a4e2a, ry);
        B.put("glow", P.sph, x, y + 7.2, z, 1.0, 0xffc145);
      });
      scatter(36, 6, 52, 3.5, (x, y, z, _i, k) => {
        if (k % 2 === 0) {
          const h = R0(5, 10);
          B.put("solid", P.cyl, x, y, z, [0.65, h, 0.65], 0x3b7a36);
          B.put("solid", P.cyl, x + 1.2, y + h * 0.45, z, [0.45, 2.6, 0.45], 0x3b7a36);
        } else {
          // Ranch rail fence
          const ry = R0(0, 3);
          B.put("solid", P.box, x, y + 1.2, z, [7, 0.35, 0.35], 0x7a502c, ry);
          B.put("solid", P.box, x, y + 2.2, z, [7, 0.35, 0.35], 0x7a502c, ry);
        }
      });
      animated(b => {
        for (let k = 0; k < 16; k++) {
          const a = (k / 16) * Math.PI * 2, r = R0(45, R + 75), h = midY + R0(28, 62);
          b.put("solid", P.boxC, Math.cos(a) * r, h, Math.sin(a) * r, [4.2, 0.35, 1.2], 0x3b2416, -a);
        }
      }, (g, t) => { g.rotation.y = t * 0.075; }, [cx, 0, cz]);
      break;
    }
    case "bog": {
      // Rickety stilt shacks with porch lanterns, giant lily-pad ponds, gnarled cypress moss, cattails & drifting swamp fireflies
      scatter(12, 12, 64, 8, (x, y, z) => {
        const ry = R0(0, 3);
        for (const [ox, oz] of [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]]) B.put("solid", P.cyl, x + ox, y, z + oz, [0.4, 4.5, 0.4], 0x422b18);
        B.put("solid", P.box, x, y + 4.5, z, [7.2, 4.8, 6.4], 0x563922, ry);
        B.put("solid", P.cone4, x, y + 9.3, z, [6.2, 3.6, 6.2], 0x2d3a20, ry + Math.PI / 4);
        B.put("glow", P.sph, x, y + 6.8, z + 3.6, 0.85, 0xffe066);
      });
      scatter(26, 7, 56, 5, (x, y, z) => {
        B.put("solid", P.cyl, x, y + 0.15, z, [4.8, 0.25, 4.8], 0x2a7a36);
        B.put("glow", P.sph, x + 0.6, y + 0.6, z, 0.75, 0xff80c0);
      });
      scatter(36, 6, 50, 3.5, (x, y, z) => {
        // Cattail reed cluster
        for (let r = 0; r < 4; r++) {
          const ox = x + R0(-1.5, 1.5), oz = z + R0(-1.5, 1.5), h = R0(3.5, 6.5);
          B.put("solid", P.cyl, ox, y, oz, [0.14, h, 0.14], 0x2e6b28);
          B.put("solid", P.cyl, ox, y + h - 1.2, oz, [0.32, 1.2, 0.32], 0x4f2c14);
        }
      });
      animated(b => {
        for (let k = 0; k < 56; k++) {
          const a = (k / 56) * Math.PI * 2, r = R0(25, R + 70), h = midY + R0(6, 36);
          b.put("glow", P.sph, Math.cos(a) * r, h, Math.sin(a) * r, 0.65, k % 2 ? 0x9dff40 : 0xffe66d);
        }
      }, (g, t) => { g.rotation.y = t * 0.03; g.position.y = Math.sin(t * 1.2) * 2.5; }, [cx, 0, cz]);
      break;
    }
    case "creek": {
      // Timber log cabins with warm glowing windows, wooden waterwheels, layered birch & pine groves, creek boulders & mountain peaks
      peaks(18, 120, 290, gy, [0x2a4d36, 0x365c44, 0x486958], 0xeaf4f8, 110, 210);
      scatter(14, 12, 66, 8, (x, y, z, _i, k) => {
        const ry = R0(0, 3);
        B.put("solid", P.box, x, y, z, [8.5, 5.5, 7.2], 0x6e4322, ry);
        B.put("solid", P.cone4, x, y + 5.5, z, [7.2, 4.4, 7.2], 0x3c2616, ry + Math.PI / 4);
        B.put("glow", P.box, x, y + 2.4, z, [8.7, 1.8, 2.2], 0xffd266, ry);
        if (k % 2 === 0) B.put("solid", P.tor, x + 4.8, y + 3.2, z, [3.2, 3.2, 0.45], 0x5c361a, ry, 0);
      });
      scatter(36, 7, 56, 4.5, (x, y, z, _i, k) => {
        if (k % 2 === 0) {
          // Birch tree
          const h = R0(11, 20);
          B.put("solid", P.cyl, x, y, z, [0.55, h * 0.65, 0.55], 0xe6e0d4);
          B.put("solid", P.sph, x, y + h * 0.72, z, [4.2, 4.8, 4.2], 0x8cc63f);
        } else {
          // Mossy creek boulder
          const s = R0(2.2, 4.5);
          B.put("solid", P.dode, x, y + s * 0.45, z, [s, s * 0.7, s * 0.9], 0x6e736e, R0(0, 3));
        }
      });
      break;
    }
    case "haunted_forest": {
      // Even denser psychedelic mushroom groves, glowing crystal clusters, eerie lantern shrines & swirling neon spore-orbs / wisps
      scatter(28, 9, 60, 5, (x, y, z, _i, k) => {
        crystal(B, "glow", x, y, z, R0(1.8, 3.4), [0x39ff14, 0xff2bd6, 0x00f0ff, 0xb026ff][k % 4], 4);
      });
      scatter(14, 12, 62, 6, (x, y, z, _i, k) => {
        // Eerie glowing lantern shrine
        const col = k % 2 ? 0x39ff14 : 0xff2bd6;
        B.put("solid", P.box, x, y, z, [3.2, 5.5, 3.2], 0x26123a);
        B.put("solid", P.cone4, x, y + 5.5, z, [4.2, 2.8, 4.2], 0x3b185c, Math.PI / 4);
        B.put("glow", P.sph, x, y + 3.6, z, 1.3, col);
        B.put("add", P.sph, x, y + 3.6, z, 3.0, col);
      });
      animated(b => {
        for (let k = 0; k < 64; k++) {
          const a = (k / 64) * Math.PI * 2, r = R0(25, R + 75), h = midY + R0(8, 44);
          const col = [0x39ff14, 0xff2bd6, 0x00f0ff, 0xc866ff][k % 4];
          b.put("glow", P.sph, Math.cos(a) * r, h, Math.sin(a) * r, R0(0.7, 1.4), col);
        }
      }, (g, t) => { g.rotation.y = t * 0.045; g.position.y = Math.sin(t * 1.0) * 3.5; }, [cx, 0, cz]);
      break;
    }
  }

  B.flush(G, mat);
  for (const g of geos) g.dispose();
  return { cx, cz, R };
}
