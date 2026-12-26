import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { TrackDef, Theme } from "./tracks";
import { buildWorld, type TrackCollider } from "./scenery";
import { buildRoadJumps, buildCrossers, buildBurrows, buildHollowTrees, buildLivingTrees, updateDirtFeatures, type RoadJump, type RoadCrosser, type RoadBurrow, type LivingTree } from "./dirt";
export type { TrackCollider, RoadJump, RoadCrosser, RoadBurrow, LivingTree };

export const N = 1400;
export interface TrackSample { pos: THREE.Vector3; tan: THREE.Vector3; right: THREE.Vector3; up: THREE.Vector3; k: number; theta: number; }

export class Track {
  def: TrackDef; theme: Theme; halfW: number;
  curve: THREE.CatmullRomCurve3; length: number; ds: number;
  pos: THREE.Vector3[] = []; tan: THREE.Vector3[] = []; right: THREE.Vector3[] = []; up: THREE.Vector3[] = [];
  theta: number[] = []; curv: number[] = [];
  group = new THREE.Group();
  itemBoxes: { mesh: THREE.Mesh; s: number; d: number; respawn: number }[] = [];
  boostPads: { s: number; d: number; len: number; halfW: number }[] = [];
  jumps: RoadJump[] = [];
  crossers: RoadCrosser[] = [];
  burrows: RoadBurrow[] = [];
  livingTrees: LivingTree[] = [];
  animTex: THREE.Texture[] = [];
  floaters: THREE.Object3D[] = [];
  arches: THREE.Mesh[] = [];
  /** solid trackside obstacles (arch legs, gantry posts, pillars, trunks, rocks...) karts bounce off */
  colliders: TrackCollider[] = [];
  /** per-frame animations of background set pieces */
  anims: ((t: number) => void)[] = [];
  textures: THREE.Texture[] = [];
  minY = 0;
  sky!: THREE.Mesh; skyMat!: THREE.ShaderMaterial;
  pillarMat: THREE.MeshBasicMaterial | null = null;
  curbMat!: THREE.MeshBasicMaterial;
  roadTex!: THREE.Texture;
  private scene: THREE.Scene | null = null;

  constructor(def: TrackDef) {
    this.def = def; this.theme = def.theme; this.halfW = def.halfW;
    const pts = def.cp.map(([x, z, y]) => new THREE.Vector3(x * def.scale, y * def.yScale + def.yOffset, z * def.scale));
    this.curve = new THREE.CatmullRomCurve3(pts, true, "centripetal");
    const sp = this.curve.getSpacedPoints(N);
    this.length = this.curve.getLength(); this.ds = this.length / N;
    const UP = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < N; i++) this.pos.push(sp[i].clone());
    for (let i = 0; i < N; i++) {
      const t = this.pos[(i + 1) % N].clone().sub(this.pos[(i - 1 + N) % N]).normalize(); this.tan.push(t);
      const r = new THREE.Vector3().crossVectors(t, UP).normalize(); this.right.push(r);
      this.up.push(new THREE.Vector3().crossVectors(r, t).normalize());
    }
    let prev = 0;
    for (let i = 0; i < N; i++) {
      let th = Math.atan2(this.tan[i].x, -this.tan[i].z);
      if (i > 0) { while (th - prev > Math.PI) th -= Math.PI * 2; while (th - prev < -Math.PI) th += Math.PI * 2; }
      this.theta.push(th); prev = th;
    }
    for (let i = 0; i < N; i++) {
      let d = this.theta[(i + 2) % N] - this.theta[(i - 2 + N) % N]; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      this.curv.push(d / (4 * this.ds));
    }
    this.minY = Math.min(...this.pos.map(p => p.y));
  }

  wrap(s: number) { return ((s % this.length) + this.length) % this.length; }
  delta(a: number, b: number) { let d = this.wrap(b) - this.wrap(a); if (d > this.length / 2) d -= this.length; if (d < -this.length / 2) d += this.length; return d; }
  private _o: TrackSample = { pos: new THREE.Vector3(), tan: new THREE.Vector3(), right: new THREE.Vector3(), up: new THREE.Vector3(), k: 0, theta: 0 };
  sample(s: number, out: TrackSample = { pos: new THREE.Vector3(), tan: new THREE.Vector3(), right: new THREE.Vector3(), up: new THREE.Vector3(), k: 0, theta: 0 }): TrackSample {
    const f = this.wrap(s) / this.ds; const i0 = Math.floor(f) % N; const i1 = (i0 + 1) % N; const t = f - Math.floor(f);
    out.pos.lerpVectors(this.pos[i0], this.pos[i1], t);
    out.tan.lerpVectors(this.tan[i0], this.tan[i1], t).normalize();
    out.right.lerpVectors(this.right[i0], this.right[i1], t).normalize();
    out.up.lerpVectors(this.up[i0], this.up[i1], t).normalize();
    out.k = this.curv[i0] * (1 - t) + this.curv[i1] * t; out.theta = this.theta[i0];
    return out;
  }
  point(s: number, d: number, h = 0, out = new THREE.Vector3()) { const sm = this.sample(s, this._o); return out.copy(sm.pos).addScaledVector(sm.right, d).addScaledVector(sm.up, h); }
  curvatureAt(s: number) { return this.curv[Math.floor(this.wrap(s) / this.ds) % N]; }

  ribbon(d0: number, d1: number, opts: { i0?: number; i1?: number; lift?: number; vScale?: number; vertical?: number; color?: (i: number, side: number) => THREE.Color }) {
    const i0 = opts.i0 ?? 0, i1 = opts.i1 ?? N; const lift = opts.lift ?? 0; const vScale = opts.vScale ?? 20;
    const rows = i1 - i0 + 1;
    const posA = new Float32Array(rows * 6), uv = new Float32Array(rows * 4), col = opts.color ? new Float32Array(rows * 6) : null;
    const idx: number[] = []; const v = new THREE.Vector3();
    for (let r = 0; r < rows; r++) {
      const i = (i0 + r) % N; const p = this.pos[i], R = this.right[i], U = this.up[i];
      for (let side = 0; side < 2; side++) {
        if (opts.vertical !== undefined) v.copy(p).addScaledVector(R, d0).addScaledVector(U, lift + (side ? opts.vertical : 0));
        else v.copy(p).addScaledVector(R, side ? d1 : d0).addScaledVector(U, lift);
        const o = r * 2 + side; posA.set([v.x, v.y, v.z], o * 3); uv.set([side, (r * this.ds) / vScale], o * 2);
        if (col && opts.color) { const c = opts.color(i, side); col.set([c.r, c.g, c.b], o * 3); }
      }
      if (r < rows - 1) { const a = r * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, b, c, b, d, c); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(posA, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    if (col) g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  private tex(c: HTMLCanvasElement, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; this.textures.push(t); return t; }

  build(scene: THREE.Scene, maxAniso: number) {
    this.scene = scene; const T = this.theme; const HW = this.halfW;
    const G = this.group; scene.add(G);
    // sky
    const S = T.sky; const C = (h: number) => new THREE.Color(h);
    this.skyMat = makeSkyMaterial(S); void C;
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1400, 48, 24), this.skyMat); this.sky.renderOrder = -10; scene.add(this.sky);
    // road
    this.roadTex = this.tex(roadCanvas(T)); this.roadTex.wrapS = this.roadTex.wrapT = THREE.RepeatWrapping; this.roadTex.anisotropy = maxAniso;
    if (T.road.rainbow) { this.roadTex.userData.speed = 0.25; this.animTex.push(this.roadTex); }
    G.add(new THREE.Mesh(this.ribbon(-HW, HW, { lift: 0.02, vScale: 24 }), new THREE.MeshStandardMaterial({ map: this.roadTex, roughness: 0.55, metalness: 0.2, emissive: T.road.rainbow ? 0xffffff : 0x220033, emissiveMap: T.road.rainbow ? this.roadTex : null, emissiveIntensity: T.road.rainbow ? 0.55 : 0.4 })));
    G.add(new THREE.Mesh(this.ribbon(-HW - 2.2, HW + 2.2, { lift: -0.6 }), new THREE.MeshBasicMaterial({ color: T.road.rainbow ? 0x2a1050 : 0x1a0030, side: THREE.DoubleSide })));
    // curbs
    const curbCols = T.curbs.map(h => new THREE.Color(h));
    const curbColor = (i: number) => curbCols[Math.floor(i / 6) % curbCols.length];
    this.curbMat = new THREE.MeshBasicMaterial({ vertexColors: true });
    G.add(new THREE.Mesh(this.ribbon(HW, HW + 2.2, { lift: 0.12, color: curbColor }), this.curbMat));
    G.add(new THREE.Mesh(this.ribbon(-HW - 2.2, -HW, { lift: 0.12, color: curbColor }), this.curbMat));
    // rails
    const railTex = this.tex(railCanvas(T), false); railTex.wrapS = railTex.wrapT = THREE.RepeatWrapping; this.animTex.push(railTex);
    const railMat = new THREE.MeshBasicMaterial({ map: railTex, transparent: true, opacity: 0.75, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
    for (const sgn of [-1, 1]) {
      const rg = this.ribbon(sgn * (HW + 2.3), 0, { vertical: 1.6, lift: 0.1, vScale: 12 });
      const uvA = rg.getAttribute("uv") as THREE.BufferAttribute; for (let k = 0; k < uvA.count; k++) { const u = uvA.getX(k), v = uvA.getY(k); uvA.setXY(k, v, u); }
      G.add(new THREE.Mesh(rg, railMat));
      G.add(new THREE.Mesh(this.ribbon(sgn * (HW + 2.3), 0, { vertical: 0.18, lift: 1.62 }), new THREE.MeshBasicMaterial({ color: sgn > 0 ? T.rails[1] : T.rails[0] })));
    }
    // checker start strip
    const chk = this.tex(checkerCanvas()); chk.magFilter = THREE.NearestFilter;
    G.add(new THREE.Mesh(this.ribbon(-HW, HW, { i0: N - 3, i1: N + 2, lift: 0.06, vScale: 6 * this.ds }), new THREE.MeshBasicMaterial({ map: chk, polygonOffset: true, polygonOffsetFactor: -2 })));
    const groundY = this.minY - 8;
    if (T.supports) {
      const supGeo = new THREE.CylinderGeometry(0.9, 1.3, 1, 8); supGeo.translate(0, 0.5, 0);
      this.pillarMat = new THREE.MeshBasicMaterial({ color: 0x7a2aff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
      const supCount = Math.floor(N / 28) * 2; const sup = new THREE.InstancedMesh(supGeo, this.pillarMat, supCount);
      const m4 = new THREE.Matrix4(); let si = 0;
      for (let i = 0; i < N && si < supCount; i += 28) for (const sgn of [-1, 1]) {
        const p = this.pos[i].clone().addScaledVector(this.right[i], sgn * (HW + 1)); const h = p.y - groundY - 0.6;
        m4.compose(new THREE.Vector3(p.x, groundY, p.z), new THREE.Quaternion(), new THREE.Vector3(1, Math.max(0.1, h), 1)); sup.setMatrixAt(si++, m4);
      }
      sup.count = si; G.add(sup);
    }
    if (T.ground.kind !== "none") {
      const terTex = this.tex(terrainCanvas(T)); terTex.wrapS = terTex.wrapT = THREE.RepeatWrapping; terTex.repeat.set(26, 26); terTex.anisotropy = maxAniso;
      terTex.userData.speed = T.groundSpeed ?? (T.ground.kind === "grid" ? 0.6 : 0.15); this.animTex.push(terTex);
      const ter = new THREE.Mesh(new THREE.PlaneGeometry(2600, 2600), new THREE.MeshStandardMaterial({ map: terTex, roughness: 0.9, emissive: 0xffffff, emissiveMap: terTex, emissiveIntensity: T.ground.kind === "jungle" || T.ground.kind === "blobs" ? 0.5 : 0.35 }));
      ter.rotation.x = -Math.PI / 2; ter.position.set(this.pos.reduce((a, p) => a + p.x, 0) / N, groundY, this.pos.reduce((a, p) => a + p.z, 0) / N); G.add(ter);
    }
    this.buildGantry(G); this.buildPads(G); this.buildItemBoxes(G);
    if (T.arches) this.buildArches(G);
    this.jumps = buildRoadJumps(this, G);
    this.crossers = buildCrossers(this, G);
    this.burrows = buildBurrows(this, G);
    buildHollowTrees(this, G);
    this.livingTrees = buildLivingTrees(this, G);
    this.buildScenery(G, groundY);
    buildWorld(this, G, groundY, this.theme.arches && this.theme.archStyle !== "ring" ? this.arches.map((_, k) => ((k + 0.5) / this.arches.length) * this.length) : []);
  }

  /** remove from scene and free GPU memory */
  dispose() {
    const mats = new Set<THREE.Material>(); const geos = new Set<THREE.BufferGeometry>();
    const collect = (o: THREE.Object3D) => o.traverse(c => { const m = c as THREE.Mesh; if (m.geometry) geos.add(m.geometry); if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => mats.add(x)); });
    collect(this.group); collect(this.sky);
    for (const m of mats) { for (const k of ["map", "emissiveMap"] as const) { const t = (m as THREE.MeshStandardMaterial)[k]; if (t) t.dispose(); } m.dispose(); }
    for (const g of geos) g.dispose();
    for (const t of this.textures) t.dispose();
    for (const c of this.group.children) if ((c as THREE.InstancedMesh).isInstancedMesh) (c as THREE.InstancedMesh).dispose();
    this.scene?.remove(this.group); this.scene?.remove(this.sky); this.scene = null;
  }

  buildGantry(G: THREE.Group) {
    const sm = this.sample(0); const g = new THREE.Group(); const HW = this.halfW; const T = this.theme;
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x220033, emissive: T.rails[1], emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.3 });
    const ringMat = new THREE.MeshBasicMaterial({ color: T.curbs[0] });
    for (const sgn of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.6, 13, 1.6), pillarMat); p.position.set(sgn * (HW + 2.3), 6.5, 0); g.add(p);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.18, 6, 16), ringMat); ring.rotation.x = Math.PI / 2; ring.position.set(sgn * (HW + 2.3), 0.3, 0); g.add(ring);
      const pp = sm.pos.clone().addScaledVector(sm.right, sgn * (HW + 2.3));
      this.colliders.push({ x: pp.x, y: pp.y + 6.5, z: pp.z, radius: 1.05, halfHeight: 6.5, s: 0, d: sgn * (HW + 2.3), label: "start gantry post" });
    }
    const signMat = new THREE.MeshBasicMaterial({ map: this.tex(signCanvas(this.def.name, this.def.accent)) });
    const beam = new THREE.Mesh(new THREE.BoxGeometry((HW + 4.4) * 2, 4, 1.2), [pillarMat, pillarMat, pillarMat, pillarMat, signMat, signMat]); beam.position.y = 12; g.add(beam);
    const tube = new THREE.Mesh(new THREE.BoxGeometry((HW + 4.4) * 2, 0.3, 0.3), new THREE.MeshBasicMaterial({ color: T.rails[0] })); tube.position.y = 14.2; g.add(tube);
    const tube2 = new THREE.Mesh(tube.geometry, ringMat); tube2.position.y = 9.8; g.add(tube2);
    g.position.copy(sm.pos); g.lookAt(sm.pos.clone().add(new THREE.Vector3(sm.tan.x, 0, sm.tan.z))); G.add(g);
  }
  buildPads(G: THREE.Group) {
    const tex = this.tex(chevronCanvas()); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; this.animTex.push(tex);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
    for (const [f, d] of this.def.pads) {
      const s = f * this.length; const len = 9; const hw = 2.8; const i0 = Math.floor(s / this.ds);
      G.add(new THREE.Mesh(this.ribbon(d - hw, d + hw, { i0, i1: i0 + Math.ceil(len / this.ds), lift: 0.08, vScale: len }), mat));
      this.boostPads.push({ s, d, len, halfW: hw });
    }
  }
  buildItemBoxes(G: THREE.Group) {
    const tex = this.tex(itemCanvas());
    const mat = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.8, transparent: true, opacity: 0.88, metalness: 0.3, roughness: 0.2 });
    const geo = new THREE.BoxGeometry(2.2, 2.2, 2.2), coreGeo = new THREE.IcosahedronGeometry(0.8, 0);
    const core = new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
    const lanes = this.halfW >= 13 ? [-9, -3, 3, 9] : [-7.5, -2.5, 2.5, 7.5];
    for (const f of this.def.items) {
      const s = f * this.length;
      for (const d of lanes) { const m = new THREE.Mesh(geo, mat); m.add(new THREE.Mesh(coreGeo, core)); this.point(s, d, 2.0, m.position); G.add(m); this.itemBoxes.push({ mesh: m, s, d, respawn: 0 }); }
    }
  }
  buildArches(G: THREE.Group) {
    const cols = this.theme.archCols ?? [0xff2bd6, 0x00f0ff, 0x8a2bff, 0xff9cf2]; const ring = this.theme.archStyle === "ring";
    const AR = this.halfW + 2.1;
    const geo = ring ? new THREE.TorusGeometry(this.halfW + 6, 0.5, 8, 56) : new THREE.TorusGeometry(AR, 0.35, 8, 40, Math.PI);
    const legGeo = new THREE.CylinderGeometry(0.75, 1.05, 2.6, 10); legGeo.translate(0, 1.3, 0);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x241638, emissive: cols[0], emissiveIntensity: 0.35, metalness: 0.6, roughness: 0.35 });
    const n = 18;
    for (let k = 0; k < n; k++) {
      const s = ((k + 0.5) / n) * this.length; const sm = this.sample(s);
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: cols[k % cols.length], transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
      m.position.copy(sm.pos); if (ring) m.position.addScaledVector(sm.up, 4); m.lookAt(m.position.clone().add(ring ? sm.tan : new THREE.Vector3(sm.tan.x, 0, sm.tan.z))); G.add(m); this.arches.push(m);
      if (!ring) for (const sgn of [-1, 1]) {
        const lp = sm.pos.clone().addScaledVector(sm.right, sgn * AR); const leg = new THREE.Mesh(legGeo, legMat); leg.position.copy(lp); G.add(leg);
        this.colliders.push({ x: lp.x, y: lp.y + 1.3, z: lp.z, radius: 1.05, halfHeight: 1.6, s, d: sgn * AR, label: "arch leg" });
      }
    }
  }
  /** horizontal distance from (x,z) to the nearest road centreline point */
  clearance(x: number, z: number) {
    let m = 1e18; for (let i = 0; i < N; i += 2) { const p = this.pos[i]; const d = (p.x - x) * (p.x - x) + (p.z - z) * (p.z - z); if (d < m) m = d; }
    return Math.sqrt(m);
  }
  nearTrack(x: number, z: number, minD: number) {
    for (let i = 0; i < N; i += 3) { const p = this.pos[i]; const dx = p.x - x, dz = p.z - z; if (dx * dx + dz * dz < minD * minD) return true; }
    return false;
  }

  buildScenery(G: THREE.Group, groundY: number) {
    const T = this.theme, W = T.scenery; const HW = this.halfW;
    const rnd = mulberry(1337 + this.def.id.length * 97);
    const kinds: [keyof typeof W, number][] = (["palms", "shrooms", "pillars", "leaves", "ferns", "crystals", "dabs", "towers", "orbs", "cacti"] as const).map(k => [k, W[k] ?? 0] as [keyof typeof W, number]).filter(k => k[1] > 0);
    const tot = kinds.reduce((a, k) => a + k[1], 0);
    const buckets: Record<string, THREE.Vector3[]> = { palms: [], shrooms: [], pillars: [], leaves: [], ferns: [], crystals: [], dabs: [], towers: [], orbs: [], cacti: [] };
    const roomOf = new Map<THREE.Vector3, number>();
    const floating = T.ground.kind === "none"; const kindsHasTowers = (W.towers ?? 0) > 0 && T.towerGround;
    for (let i = 0; i < N; i += W.density) {
      for (const sgn of [-1, 1]) {
        const off = HW + (W.dabs > 0 ? 16 : 7) + rnd() * 45 + (kindsHasTowers ? rnd() * 30 : 0); const p = this.pos[i].clone().addScaledVector(this.right[i], sgn * off);
        if (this.nearTrack(p.x, p.z, HW + 5)) continue;
        let r = rnd() * tot; let kind = kinds[0][0];
        for (const [k, w] of kinds) { r -= w; if (r <= 0) { kind = k; break; } }
        const room = this.clearance(p.x, p.z) - HW - 3; // free space between this prop and the nearest road edge
        const foot = kind === "shrooms" ? 2.6 * T.shroomScale : kind === "palms" ? 6.5 : kind === "crystals" ? 6 : kind === "towers" ? (T.towerSize?.[0] ?? 10) * 0.8 : kind === "cacti" ? 2.5 : kind === "pillars" ? 2 : kind === "orbs" ? 1.5 : kind === "leaves" || kind === "dabs" ? 4 : 0;
        if (room < foot) continue;
        roomOf.set(p, room);
        if (kind === "leaves") p.y = this.pos[i].y + 6 + rnd() * 10;
        else if (kind === "dabs") p.y = this.pos[i].y + (rnd() - 0.5) * 30;
        else if (kind === "orbs") p.y = this.pos[i].y + 2 + rnd() * 8;
        else if (kind === "towers" && (T.towerGround || !floating)) p.y = groundY;
        else p.y = floating ? this.pos[i].y - 4 : groundY;
        buckets[kind].push(p);
      }
    }
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), col = new THREE.Color();
    const palms = buckets.palms, shrooms = buckets.shrooms, pillars = buckets.pillars;
    if (palms.length) {
      const trunkGeo = new THREE.CylinderGeometry(0.35, 0.7, 1, 6, 4); trunkGeo.translate(0, 0.5, 0);
      const trunk = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ color: 0x5a2a7a, emissive: 0x2a0040, roughness: 0.8 }), palms.length);
      const parts: THREE.BufferGeometry[] = [];
      for (let k = 0; k < 7; k++) { const fg = new THREE.ConeGeometry(0.9, 6, 4, 1); fg.scale(1, 1, 0.25); fg.translate(0, 3, 0); fg.rotateX(Math.PI / 2 - 0.5); fg.rotateY((k / 7) * Math.PI * 2); parts.push(fg); }
      const fronds = new THREE.InstancedMesh(mergeGeometries(parts)!, new THREE.MeshBasicMaterial({ color: 0xffffff }), palms.length);
      parts.forEach(p => p.dispose());
      palms.forEach((p, k) => {
        const h = 10 + rnd() * 10; q.setFromEuler(new THREE.Euler((rnd() - 0.5) * 0.2, 0, (rnd() - 0.5) * 0.2)); m4.compose(p, q, sc.set(1, h, 1)); trunk.setMatrixAt(k, m4);
        const top = new THREE.Vector3(0, h, 0).applyQuaternion(q).add(p); q.setFromEuler(new THREE.Euler(0, rnd() * 6, 0)); m4.compose(top, q, sc.set(1, 1, 1)); fronds.setMatrixAt(k, m4);
        fronds.setColorAt(k, col.set(T.palmCols[k % T.palmCols.length]));
      });
      G.add(trunk, fronds);
    }
    if (shrooms.length) {
      const stemGeo = new THREE.CylinderGeometry(0.5, 0.8, 1, 8); stemGeo.translate(0, 0.5, 0);
      const capGeo = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
      const stems = new THREE.InstancedMesh(stemGeo, new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0x443322 }), shrooms.length);
      const caps = new THREE.InstancedMesh(capGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), shrooms.length);
      shrooms.forEach((p, k) => {
        const s = Math.min((1 + rnd() * 2.6) * T.shroomScale, (roomOf.get(p) ?? 99) / 2.6); const h = 3 * s;
        m4.compose(p, q.identity(), sc.set(s * 0.8, h, s * 0.8)); stems.setMatrixAt(k, m4);
        m4.compose(p.clone().setY(p.y + h * 0.95), q.identity(), sc.set(s * 2.6, s * 1.8, s * 2.6)); caps.setMatrixAt(k, m4);
        caps.setColorAt(k, col.set(T.capCols[k % T.capCols.length]));
      });
      G.add(stems, caps);
    }
    if (pillars.length) {
      const pilGeo = new THREE.CylinderGeometry(0.8, 0.8, 1, 10, 1, true); pilGeo.translate(0, 0.5, 0);
      const pil = new THREE.InstancedMesh(pilGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), pillars.length);
      pillars.forEach((p, k) => { m4.compose(p, q.identity(), sc.set(1 + rnd(), 60 + rnd() * 80, 1 + rnd())); pil.setMatrixAt(k, m4); pil.setColorAt(k, col.set(T.pillarCols[k % T.pillarCols.length])); });
      G.add(pil);
    }
    if (buckets.crystals.length) { // emerald crystal pillars
      const cg = new THREE.OctahedronGeometry(1, 0);
      const cc = T.crystalCol ?? 0x19ff8c; const ce = T.crystalEmissive ?? new THREE.Color(cc).multiplyScalar(0.45).getHex();
      const cr = new THREE.InstancedMesh(cg, new THREE.MeshStandardMaterial({ color: cc, emissive: ce, emissiveIntensity: 0.9, metalness: 0.3, roughness: 0.1, transparent: true, opacity: 0.85 }), buckets.crystals.length * 3);
      let n = 0;
      buckets.crystals.forEach(p => { for (let j = 0; j < 3; j++) { const h = 8 + rnd() * 16; q.setFromEuler(new THREE.Euler((rnd() - 0.5) * 0.5, rnd() * 3, (rnd() - 0.5) * 0.5)); m4.compose(p.clone().add(new THREE.Vector3((rnd() - 0.5) * 6, h * 0.4, (rnd() - 0.5) * 6)), q, sc.set(1.6 + rnd() * 1.5, h, 1.6 + rnd() * 1.5)); cr.setMatrixAt(n++, m4); } });
      G.add(cr);
    }
    if (buckets.dabs.length) { // floating golden dab crystals
      const dg = new THREE.IcosahedronGeometry(1, 0);
      const dm = new THREE.InstancedMesh(dg, new THREE.MeshStandardMaterial({ color: 0xffb020, emissive: 0xff8800, emissiveIntensity: 0.9, metalness: 0.5, roughness: 0.05, transparent: true, opacity: 0.9 }), buckets.dabs.length);
      buckets.dabs.forEach((p, k) => { const s = 1.2 + rnd() * 2.6; q.setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, rnd() * 3)); m4.compose(p, q, sc.set(s, s * (1 + rnd()), s)); dm.setMatrixAt(k, m4); });
      dm.userData.spin = true; G.add(dm); this.floaters.push(dm);
    }
    if (buckets.towers.length) {
      const tg = new THREE.BoxGeometry(1, 1, 1); tg.translate(0, 0.5, 0);
      const ttex = this.tex(towerCanvas(T.towerTex ?? "plain")); ttex.wrapS = ttex.wrapT = THREE.RepeatWrapping;
      const tm = new THREE.InstancedMesh(tg, new THREE.MeshBasicMaterial({ map: ttex, color: 0xffffff }), buckets.towers.length);
      const [w0, w1, h0, h1] = T.towerSize ?? [10, 20, 30, 80]; const tc = T.towerCols ?? [0x888888];
      buckets.towers.forEach((p, k) => { const w = Math.min(w0 + rnd() * (w1 - w0), (roomOf.get(p) ?? 99) / 0.8), h = h0 + rnd() * (h1 - h0); q.setFromEuler(new THREE.Euler(0, rnd() * 3, 0)); m4.compose(p, q, sc.set(w, h, w * (0.7 + rnd() * 0.6))); tm.setMatrixAt(k, m4); tm.setColorAt(k, col.set(tc[k % tc.length])); });
      G.add(tm);
      if (T.towerTex === "stone") { // glowing torch caps
        const fg = new THREE.SphereGeometry(1, 8, 6); const fm = new THREE.InstancedMesh(fg, new THREE.MeshBasicMaterial({ color: 0xffffff }), buckets.towers.length);
        const oc = T.orbCols ?? [0xff9a20]; const v = new THREE.Vector3();
        buckets.towers.forEach((_, k) => { tm.getMatrixAt(k, m4); m4.decompose(v, q, sc); m4.compose(v.clone().setY(v.y + sc.y + 0.8), q.identity(), new THREE.Vector3(0.9, 1.3, 0.9)); fm.setMatrixAt(k, m4); fm.setColorAt(k, col.set(oc[k % oc.length])); });
        G.add(fm);
      }
    }
    if (buckets.orbs.length) {
      const og = new THREE.SphereGeometry(1, 12, 8); const oc = T.orbCols ?? [0xffffff];
      const om = new THREE.InstancedMesh(og, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }), buckets.orbs.length);
      buckets.orbs.forEach((p, k) => { const s = 0.6 + rnd() * 1.4; m4.compose(p, q.identity(), sc.set(s, s, s)); om.setMatrixAt(k, m4); om.setColorAt(k, col.set(oc[k % oc.length])); });
      om.userData.bob = true; om.userData.base = 0; G.add(om); this.floaters.push(om);
    }
    if (buckets.cacti.length) {
      const parts: THREE.BufferGeometry[] = [];
      const tr = new THREE.CylinderGeometry(0.8, 0.9, 8, 8); tr.translate(0, 4, 0); parts.push(tr);
      const a1 = new THREE.CylinderGeometry(0.55, 0.55, 3.5, 8); a1.translate(2, 5.5, 0); parts.push(a1);
      const a1b = new THREE.CylinderGeometry(0.55, 0.55, 2.2, 8); a1b.rotateZ(Math.PI / 2); a1b.translate(1.1, 4, 0); parts.push(a1b);
      const a2 = new THREE.CylinderGeometry(0.5, 0.5, 3, 8); a2.translate(-1.8, 4.5, 0); parts.push(a2);
      const a2b = new THREE.CylinderGeometry(0.5, 0.5, 1.8, 8); a2b.rotateZ(Math.PI / 2); a2b.translate(-0.9, 3.2, 0); parts.push(a2b);
      const cg2 = mergeGeometries(parts)!; parts.forEach(x => x.dispose());
      const cm = new THREE.InstancedMesh(cg2, new THREE.MeshBasicMaterial({ color: 0xffffff }), buckets.cacti.length); const ccs = T.cactusCols ?? [0x39ff14];
      buckets.cacti.forEach((p, k) => { const s = 0.8 + rnd() * 1.2; q.setFromEuler(new THREE.Euler(0, rnd() * 6, 0)); m4.compose(p, q, sc.set(s, s, s)); cm.setMatrixAt(k, m4); cm.setColorAt(k, col.set(ccs[k % ccs.length])); });
      G.add(cm);
    }
    const leafTex = this.tex(leafCanvas());
    const leafMat = new THREE.MeshBasicMaterial({ map: leafTex, transparent: true, side: THREE.DoubleSide, alphaTest: 0.1, depthWrite: false, blending: THREE.AdditiveBlending });
    if (T.ground.kind === "jungle") leafMat.color.set(0x9affc0);
    const leafGeo = new THREE.PlaneGeometry(7, 7);
    for (const p of buckets.leaves) { const m = new THREE.Mesh(leafGeo, leafMat); m.position.copy(p); m.userData.base = p.y; m.userData.ph = rnd() * 6; G.add(m); this.floaters.push(m); }
    if (buckets.ferns.length) { // giant glowing ferns standing on the ground
      const fernGeo = new THREE.PlaneGeometry(14, 14); fernGeo.translate(0, 6.5, 0);
      const fernMat = new THREE.MeshBasicMaterial({ map: leafTex, transparent: true, side: THREE.DoubleSide, alphaTest: 0.15, depthWrite: false, blending: THREE.AdditiveBlending, color: 0x1f7a40 });
      for (const p of buckets.ferns) for (let j = 0; j < 2; j++) { const m = new THREE.Mesh(fernGeo, fernMat); m.position.copy(p); m.rotation.y = rnd() * Math.PI + j * 1.57; m.scale.setScalar(Math.min(0.8 + rnd() * 1.2, (roomOf.get(p) ?? 99) / 7)); G.add(m); }
    }
    // giant sky leaves
    const cx = this.pos.reduce((a, p) => a + p.x, 0) / N, cz = this.pos.reduce((a, p) => a + p.z, 0) / N;
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2; const m = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), leafMat);
      m.position.set(Math.cos(a) * 700 + cx, this.minY + 80 + rnd() * 120, Math.sin(a) * 700 + cz); m.lookAt(cx, this.minY + 60, cz);
      m.userData.base = m.position.y; m.userData.ph = k; m.userData.big = true; G.add(m); this.floaters.push(m);
    }
  }

  update(t: number, dt: number) {
    this.skyMat.uniforms.uTime.value = t;
    for (const a of this.anims) a(t);
    updateDirtFeatures(this, t);
    for (const tx of this.animTex) tx.offset.y -= dt * (tx.userData.speed ?? 1.2);
    for (const f of this.floaters) {
      if (f.userData.spin) { f.rotation.y = t * 0.05; continue; }
      if (f.userData.bob) { f.position.y = Math.sin(t * 1.2) * 1.2; continue; }
      if (f.userData.big) { f.position.y = f.userData.base + Math.sin(t * 0.3 + f.userData.ph) * 10; continue; }
      f.rotation.y = t * 1.2 + f.userData.ph; f.position.y = f.userData.base + Math.sin(t * 1.5 + f.userData.ph) * 1.5;
    }
    for (const b of this.itemBoxes) {
      if (b.respawn > 0) { b.respawn -= dt; b.mesh.visible = false; if (b.respawn <= 0) { b.mesh.visible = true; b.mesh.scale.setScalar(0.01); } }
      else { b.mesh.visible = true; b.mesh.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 6)); }
      b.mesh.rotation.y += dt * 1.6; b.mesh.rotation.x = Math.sin(t * 1.3 + b.d) * 0.4;
    }
    if (this.pillarMat) this.pillarMat.color.setHSL((t * 0.08) % 1, 1, 0.5);
    if (this.theme.curbPulse === "gold") { const k = 0.65 + Math.sin(t * 4) * 0.35; this.curbMat.color.setRGB(k, k, k * 0.8); }
    else if (this.theme.curbPulse === "rainbow") { this.curbMat.color.setHSL((t * 0.25) % 1, 0.6, 0.75); }
    this.arches.forEach((a, i) => { (a.material as THREE.MeshBasicMaterial).opacity = 0.55 + 0.45 * Math.sin(t * 5 - i * 0.6); });
  }
}

export function makeSkyMaterial(S: Theme["sky"]) {
  const C = (h: number) => new THREE.Color(h);
  return new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: SKY_VS, fragmentShader: SKY_FS,
    uniforms: { uTime: { value: 0 }, uBot: { value: C(S.bot) }, uHor: { value: C(S.hor) }, uTop: { value: C(S.top) }, uN1: { value: C(S.n1) }, uN2: { value: C(S.n2) }, uN3: { value: C(S.n3) },
      uSun1: { value: C(S.sun1) }, uSun2: { value: C(S.sun2) }, uSunOn: { value: S.sunOn }, uNebBelow: { value: S.nebBelow }, uStars: { value: S.stars }, uSunDir: { value: new THREE.Vector3(...S.sunDir).normalize() } } });
}
function mulberry(a: number) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function cv(w: number, h: number) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; }

function roadCanvas(T: Theme) {
  const [c, g] = cv(256, 512); const R = T.road;
  g.fillStyle = R.base; g.fillRect(0, 0, 256, 512);
  if (R.rainbow) {
    const cols = ["#ff0040", "#ff8800", "#ffee00", "#33ff33", "#00ccff", "#3355ff", "#a033ff"];
    const bw = 236 / cols.length; cols.forEach((cl, i) => { g.fillStyle = cl; g.globalAlpha = 0.85; g.fillRect(10 + i * bw, 0, bw, 512); });
    g.globalAlpha = 1; g.fillStyle = "rgba(255,255,255,0.35)"; for (let y = 0; y < 512; y += 64) g.fillRect(0, y, 256, 6);
    g.fillStyle = "#fff"; g.fillRect(0, 0, 8, 512); g.fillRect(248, 0, 8, 512);
    return c;
  }
  if (R.dirt) {
    // packed dirt / mud / haunted mossy forest dirt with tire ruts & gravel speckles
    const rutCol = R.dirt === "clay" ? "rgba(85,28,10,0.42)" : R.dirt === "mud" ? "rgba(28,18,10,0.52)" : R.dirt === "haunted" ? "rgba(18,6,28,0.55)" : "rgba(62,38,18,0.42)";
    const shCol = R.dirt === "clay" ? "rgba(235,140,80,0.28)" : R.dirt === "mud" ? "rgba(65,110,45,0.34)" : R.dirt === "haunted" ? "rgba(160,55,255,0.25)" : "rgba(110,150,65,0.3)";
    g.fillStyle = shCol; g.fillRect(0, 0, 26, 512); g.fillRect(230, 0, 26, 512);
    g.fillStyle = rutCol; g.fillRect(48, 0, 44, 512); g.fillRect(164, 0, 44, 512);
    for (let i = 0; i < 3600; i++) {
      const bright = Math.random() < 0.5;
      g.fillStyle = bright ? "rgba(255,220,170,0.16)" : "rgba(20,10,5,0.28)";
      g.fillRect(Math.random() * 256, Math.random() * 512, 2 + Math.random() * 3, 2 + Math.random() * 4);
    }
    if (R.dirt === "haunted") {
      // glowing mossy roots & psychedelic fungal veins across the dirt road
      for (let i = 0; i < 14; i++) {
        g.strokeStyle = i % 2 ? "rgba(57,255,20,0.35)" : "rgba(216,75,255,0.38)";
        g.lineWidth = 3;
        g.beginPath(); const y0 = (i / 14) * 512;
        g.moveTo(0, y0); g.bezierCurveTo(85, y0 + 28, 170, y0 - 28, 256, y0 + 10); g.stroke();
      }
    }
    g.fillStyle = R.stripe; g.globalAlpha = 0.65; g.fillRect(123, 36, 10, 170); g.fillRect(123, 292, 10, 170);
    g.globalAlpha = 0.85; g.fillStyle = R.edge; g.fillRect(6, 0, 6, 512); g.fillRect(244, 0, 6, 512);
    g.globalAlpha = 1;
    return c;
  }
  for (let i = 0; i < 2600; i++) { const v = 20 + Math.random() * 40; g.fillStyle = "rgba(" + v + "," + v + "," + (v * 1.2) + ",0.6)"; g.fillRect(Math.random() * 256, Math.random() * 512, 2, 2); }
  g.strokeStyle = R.grid; g.lineWidth = 2;
  for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  for (let x = 0; x <= 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  g.fillStyle = R.stripe; g.shadowColor = R.stripe; g.shadowBlur = 12; g.fillRect(122, 40, 12, 200); g.fillRect(122, 296, 12, 200);
  g.fillStyle = R.edge; g.shadowColor = R.edge; g.fillRect(8, 0, 6, 512); g.fillRect(242, 0, 6, 512);
  return c;
}
function railCanvas(T: Theme) {
  const [c, g] = cv(128, 64); const gr = g.createLinearGradient(0, 0, 0, 64);
  gr.addColorStop(0, T.railGrad[0]); gr.addColorStop(0.5, T.railGrad[1]); gr.addColorStop(1, T.railGrad[2]);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 64); g.fillStyle = "rgba(255,255,255,0.6)"; for (let x = 0; x < 128; x += 32) g.fillRect(x, 0, 4, 64);
  return c;
}
function towerCanvas(kind: "windows" | "stone" | "plain") {
  const [c, g] = cv(64, 128);
  if (kind === "windows") { g.fillStyle = "#101018"; g.fillRect(0, 0, 64, 128); for (let y = 4; y < 128; y += 8) for (let x = 4; x < 64; x += 10) { g.fillStyle = Math.random() < 0.55 ? "#ffffff" : "#24243a"; g.fillRect(x, y, 6, 4); } }
  else if (kind === "stone") { g.fillStyle = "#909090"; g.fillRect(0, 0, 64, 128); g.strokeStyle = "#505050"; g.lineWidth = 2; for (let y = 0; y < 128; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(64, y); g.stroke(); for (let x = (y / 12) % 2 ? 0 : 16; x < 64; x += 32) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 12); g.stroke(); } } g.fillStyle = "#ffcc55"; g.fillRect(26, 20, 12, 18); g.fillRect(26, 70, 12, 18); }
  else { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#bbbbbb"); g.fillStyle = gr; g.fillRect(0, 0, 64, 128); g.fillStyle = "rgba(0,0,0,0.12)"; for (let y = 10; y < 128; y += 18) g.fillRect(0, y, 64, 3); }
  return c;
}
function checkerCanvas() { const [c, g] = cv(256, 64); for (let y = 0; y < 4; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 2 ? "#ffffff" : "#111111"; g.fillRect(x * 16, y * 16, 16, 16); } return c; }
function chevronCanvas() {
  const [c, g] = cv(128, 128); g.fillStyle = "rgba(0,240,255,0.25)"; g.fillRect(0, 0, 128, 128);
  g.lineWidth = 16; g.lineCap = "round"; g.shadowBlur = 16; g.strokeStyle = "#ffe600"; g.shadowColor = "#ff8800";
  g.beginPath(); g.moveTo(20, 100); g.lineTo(64, 40); g.lineTo(108, 100); g.stroke(); return c;
}
function terrainCanvas(T: Theme) {
  const [c, g] = cv(256, 256); const cols = T.ground.colors;
  if (T.ground.kind === "grid") {
    g.fillStyle = cols[0]; g.fillRect(0, 0, 256, 256);
    g.shadowBlur = 10; g.lineWidth = 4; g.strokeStyle = cols[1]; g.shadowColor = cols[1]; g.strokeRect(2, 2, 252, 252);
    g.lineWidth = 2; g.strokeStyle = cols[2]; g.shadowColor = cols[2]; g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke();
    return c;
  }
  if (T.ground.kind === "city") {
    // Rich twilight futuristic city plaza, illuminated avenues, terraced blocks & glowing canal strip
    g.fillStyle = cols[0]; g.fillRect(0, 0, 256, 256);
    // City plaza blocks
    g.fillStyle = cols[1];
    for (const [bx, by, bw, bh] of [[14, 14, 96, 96], [146, 14, 96, 96], [14, 146, 96, 96], [146, 146, 96, 96]]) {
      g.fillRect(bx, by, bw, bh);
      g.strokeStyle = "rgba(140,120,255,0.28)"; g.lineWidth = 1.5; g.strokeRect(bx + 6, by + 6, bw - 12, bh - 12);
      // Plaza courtyard light dots
      g.fillStyle = "rgba(255,180,80,0.42)";
      for (let px = bx + 16; px < bx + bw - 10; px += 22) for (let py = by + 16; py < by + bh - 10; py += 22) g.fillRect(px, py, 4, 4);
      g.fillStyle = cols[1];
    }
    // Illuminated river-canal strip along horizontal avenue
    g.fillStyle = "rgba(10,36,78,0.88)"; g.fillRect(0, 114, 256, 28);
    g.fillStyle = "rgba(0,212,255,0.26)"; g.fillRect(0, 124, 256, 8);
    // Glowing boulevard median lanes
    g.strokeStyle = cols[2]; g.lineWidth = 2; g.globalAlpha = 0.65;
    g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 114); g.lineTo(256, 114); g.moveTo(0, 142); g.lineTo(256, 142); g.stroke();
    // Warm avenue streetlight ticks
    g.fillStyle = cols[3]; g.globalAlpha = 0.75;
    for (let k = 12; k < 256; k += 32) { g.fillRect(118, k, 3, 6); g.fillRect(135, k, 3, 6); g.fillRect(k, 108, 6, 3); g.fillRect(k, 145, 6, 3); }
    g.globalAlpha = 1;
    return c;
  }
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = cols[(x + y * 2) % cols.length]; g.fillRect(x * 64, y * 64, 64, 64); }
  g.globalCompositeOperation = "lighter";
  const jungle = T.ground.kind === "jungle" || T.ground.kind === "blobs"; const hues = T.ground.hues ?? [140, 50];
  for (let i = 0; i < (jungle ? 26 : 10); i++) {
    const x = Math.random() * 256, y = Math.random() * 256, r = jungle ? 6 + Math.random() * 22 : 20 + Math.random() * 60;
    const gr = g.createRadialGradient(x, y, 0, x, y, r); const h = jungle ? hues[Math.floor(Math.random() * hues.length)] + Math.random() * 20 : Math.floor(Math.random() * 360);
    gr.addColorStop(0, "hsla(" + h + ",100%,55%," + (jungle ? 0.5 : 0.35) + ")"); gr.addColorStop(1, "hsla(" + h + ",100%,50%,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  }
  g.globalCompositeOperation = "source-over";
  if (!jungle) { g.strokeStyle = "rgba(255,43,214,0.55)"; g.lineWidth = 2; g.strokeRect(1, 1, 254, 254); }
  return c;
}
function signCanvas(name: string, accent: string) {
  const [c, g] = cv(1024, 160);
  g.fillStyle = "#12001f"; g.fillRect(0, 0, 1024, 160);
  for (let x = 0; x < 1024; x += 32) { g.fillStyle = (x / 32) % 2 ? "#fff" : "#111"; g.fillRect(x, 0, 32, 12); g.fillStyle = (x / 32) % 2 ? "#111" : "#fff"; g.fillRect(x, 148, 32, 12); }
  g.textAlign = "center"; g.textBaseline = "middle"; g.shadowBlur = 20;
  g.font = "900 70px Trebuchet MS, sans-serif"; g.shadowColor = accent; g.fillStyle = "#ffffff"; g.fillText("START ✦ FINISH", 512, 62);
  g.font = "700 30px Trebuchet MS, sans-serif"; g.fillStyle = accent; g.fillText(name.toUpperCase(), 512, 118);
  return c;
}
export function leafCanvas() {
  const [c, g] = cv(256, 256); g.translate(128, 150);
  g.shadowColor = "#39ff14"; g.shadowBlur = 18; g.fillStyle = "#39ff14";
  const blade = (ang: number, len: number, w: number) => { g.save(); g.rotate(ang); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -len * 0.5, 0, -len); g.quadraticCurveTo(-w, -len * 0.5, 0, 0); g.fill(); g.restore(); };
  blade(0, 120, 22); blade(0.5, 100, 18); blade(-0.5, 100, 18); blade(1.0, 75, 14); blade(-1.0, 75, 14); blade(1.45, 50, 10); blade(-1.45, 50, 10);
  g.fillStyle = "#1a8a00"; g.fillRect(-3, 0, 6, 40); return c;
}
export function itemCanvas() {
  const [c, g] = cv(128, 128); const gr = g.createLinearGradient(0, 0, 128, 128); gr.addColorStop(0, "#39ff14"); gr.addColorStop(0.5, "#00a060"); gr.addColorStop(1, "#ffd700");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.strokeStyle = "#ffd700"; g.lineWidth = 10; g.strokeRect(5, 5, 118, 118);
  g.font = "900 84px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.shadowColor = "#ff2bd6"; g.shadowBlur = 12; g.fillText("?", 64, 70); return c;
}

const SKY_VS = "varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
const SKY_FS = [
  "uniform float uTime; uniform vec3 uBot; uniform vec3 uHor; uniform vec3 uTop; uniform vec3 uN1; uniform vec3 uN2; uniform vec3 uN3; uniform vec3 uSun1; uniform vec3 uSun2;",
  "uniform float uSunOn; uniform float uNebBelow; uniform float uStars; uniform vec3 uSunDir; varying vec3 vDir;",
  "float hash(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }",
  "float noise(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);",
  " return mix(mix(mix(hash(i+vec3(0,0,0)),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),",
  "  mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }",
  "float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }",
  "void main(){ vec3 d = normalize(vDir); float y = d.y;",
  " vec3 col = mix(uHor, uTop, smoothstep(0.0,0.6,y)); col = mix(col, uBot, smoothstep(0.0,-0.3,y));",
  " float t = uTime*0.03; float n = fbm(d*3.0 + vec3(t, t*0.7, -t)); float n2 = fbm(d*5.0 - vec3(t*1.3, 0.0, t));",
  " vec3 neb = mix(uN1, uN2, n2); neb = mix(neb, uN3, smoothstep(0.55,0.8,n));",
  " float nm = mix(smoothstep(-0.05,0.25,y), 1.0, uNebBelow); col += neb * smoothstep(0.42,0.85,n) * 0.75 * nm;",
  " float sm = mix(smoothstep(0.05,0.3,y), 1.0, uNebBelow); float st = hash(floor(d*400.0)); col += vec3(1.0) * step(uStars, st) * (0.6+0.4*sin(uTime*3.0+st*50.0)) * sm;",
  " if (uSunOn > 0.5) { vec3 sd = uSunDir; float r = acos(clamp(dot(d, sd),-1.0,1.0));",
  "  float disc = smoothstep(0.24,0.235,r); float bands = step(0.5, fract((d.y - sd.y)*60.0 + 0.5)); float cut = (d.y < sd.y) ? bands : 1.0;",
  "  vec3 sunc = mix(uSun1, uSun2, smoothstep(-0.1,0.25,(d.y-sd.y)/0.24*0.5+0.5)); col = mix(col, sunc, disc*cut); col += uSun1 * exp(-r*5.0) * 0.5; }",
  " float hz = exp(-abs(y)*14.0); col += uHor*hz*0.5*(1.0-uNebBelow);",
  " gl_FragColor = vec4(col,1.0); }",
].join("\n");
