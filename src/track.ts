import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const HALF_W = 12;          // half road width
export const N = 1400;              // samples

// x, z, y   (scaled below)
const CP: [number, number, number][] = [
  [0, 0, 0], [0, -150, 3], [30, -260, 14], [110, -320, 8], [200, -300, 2], [250, -230, 6], [240, -150, 16],
  [205, -100, 9], [240, -55, 5], [205, -10, 2], [220, 50, 0], [280, 110, 6],
  [330, 150, 10], [335, 205, 12], [285, 225, 10], [235, 185, 6], [180, 160, 2],
  [120, 205, -3], [40, 235, 4], [-40, 205, 10], [-75, 150, 6], [-45, 100, 2], [0, 60, 0],
];
const SCALE = 1.35;

export interface TrackSample { pos: THREE.Vector3; tan: THREE.Vector3; right: THREE.Vector3; up: THREE.Vector3; k: number; theta: number; }

export class Track {
  curve: THREE.CatmullRomCurve3;
  length: number;
  ds: number;
  pos: THREE.Vector3[] = []; tan: THREE.Vector3[] = []; right: THREE.Vector3[] = []; up: THREE.Vector3[] = [];
  theta: number[] = []; curv: number[] = [];
  group = new THREE.Group();
  itemBoxes: { mesh: THREE.Mesh; s: number; d: number; respawn: number }[] = [];
  boostPads: { s: number; d: number; len: number; halfW: number }[] = [];
  animTex: THREE.Texture[] = [];
  floaters: THREE.Object3D[] = [];
  minY = 0;
  sky!: THREE.Mesh;
  skyMat!: THREE.ShaderMaterial;
  gantryMat!: THREE.MeshBasicMaterial;
  pillarMat!: THREE.MeshBasicMaterial;

  constructor() {
    const pts = CP.map(([x, z, y]) => new THREE.Vector3(x * SCALE, y * 1.1, z * SCALE));
    this.curve = new THREE.CatmullRomCurve3(pts, true, "centripetal");
    const sp = this.curve.getSpacedPoints(N);
    this.length = this.curve.getLength();
    this.ds = this.length / N;
    const UP = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < N; i++) this.pos.push(sp[i].clone());
    for (let i = 0; i < N; i++) {
      const a = this.pos[(i - 1 + N) % N], b = this.pos[(i + 1) % N];
      const t = b.clone().sub(a).normalize();
      this.tan.push(t);
      const r = new THREE.Vector3().crossVectors(t, UP).normalize();
      this.right.push(r);
      this.up.push(new THREE.Vector3().crossVectors(r, t).normalize());
    }
    let prev = 0;
    for (let i = 0; i < N; i++) {
      let th = Math.atan2(this.tan[i].x, -this.tan[i].z);
      if (i > 0) { while (th - prev > Math.PI) th -= Math.PI * 2; while (th - prev < -Math.PI) th += Math.PI * 2; }
      this.theta.push(th); prev = th;
    }
    for (let i = 0; i < N; i++) {
      const a = this.theta[(i - 2 + N) % N], b = this.theta[(i + 2) % N];
      let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      this.curv.push(d / (4 * this.ds));
    }
    this.minY = Math.min(...this.pos.map(p => p.y));
  }

  wrap(s: number) { return ((s % this.length) + this.length) % this.length; }
  /** signed shortest distance a->b along loop */
  delta(a: number, b: number) { let d = this.wrap(b) - this.wrap(a); if (d > this.length / 2) d -= this.length; if (d < -this.length / 2) d += this.length; return d; }

  private _o = { pos: new THREE.Vector3(), tan: new THREE.Vector3(), right: new THREE.Vector3(), up: new THREE.Vector3(), k: 0, theta: 0 };
  sample(s: number, out: TrackSample = { pos: new THREE.Vector3(), tan: new THREE.Vector3(), right: new THREE.Vector3(), up: new THREE.Vector3(), k: 0, theta: 0 }): TrackSample {
    const f = this.wrap(s) / this.ds; const i0 = Math.floor(f) % N; const i1 = (i0 + 1) % N; const t = f - Math.floor(f);
    out.pos.lerpVectors(this.pos[i0], this.pos[i1], t);
    out.tan.lerpVectors(this.tan[i0], this.tan[i1], t).normalize();
    out.right.lerpVectors(this.right[i0], this.right[i1], t).normalize();
    out.up.lerpVectors(this.up[i0], this.up[i1], t).normalize();
    out.k = this.curv[i0] * (1 - t) + this.curv[i1] * t;
    out.theta = this.theta[i0];
    return out;
  }
  point(s: number, d: number, h = 0, out = new THREE.Vector3()) {
    const sm = this.sample(s, this._o as TrackSample);
    return out.copy(sm.pos).addScaledVector(sm.right, d).addScaledVector(sm.up, h);
  }
  curvatureAt(s: number) { const f = this.wrap(s) / this.ds; return this.curv[Math.floor(f) % N]; }

  /** generic ribbon between two lateral offsets (or vertical wall when vertical=true) for sample range */
  ribbon(d0: number, d1: number, opts: { i0?: number; i1?: number; lift?: number; vScale?: number; vertical?: number; color?: (i: number, side: number) => THREE.Color }) {
    const i0 = opts.i0 ?? 0, i1 = opts.i1 ?? N; const lift = opts.lift ?? 0; const vScale = opts.vScale ?? 20;
    const rows = i1 - i0 + 1;
    const posA = new Float32Array(rows * 2 * 3), uv = new Float32Array(rows * 2 * 2), col = opts.color ? new Float32Array(rows * 2 * 3) : null;
    const idx: number[] = [];
    for (let r = 0; r < rows; r++) {
      const i = (i0 + r) % N; const p = this.pos[i], R = this.right[i], U = this.up[i];
      for (let side = 0; side < 2; side++) {
        const v = new THREE.Vector3();
        if (opts.vertical !== undefined) { v.copy(p).addScaledVector(R, d0).addScaledVector(U, lift + (side ? opts.vertical : 0)); }
        else { v.copy(p).addScaledVector(R, side ? d1 : d0).addScaledVector(U, lift); }
        const o = (r * 2 + side);
        posA.set([v.x, v.y, v.z], o * 3);
        uv.set([side, (r * this.ds) / vScale], o * 2);
        if (col && opts.color) { const c = opts.color(i, side); col.set([c.r, c.g, c.b], o * 3); }
      }
      if (r < rows - 1) { const a = r * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, b, c, b, d, c); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(posA, 3));
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    if (col) g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
  }

  build(scene: THREE.Scene, maxAniso: number) {
    const G = this.group; scene.add(G);
    // --- sky
    this.skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uTime: { value: 0 } }, vertexShader: SKY_VS, fragmentShader: SKY_FS });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1400, 48, 24), this.skyMat);
    this.sky.renderOrder = -10; scene.add(this.sky);

    // --- road
    const roadTex = new THREE.CanvasTexture(roadCanvas()); roadTex.wrapS = roadTex.wrapT = THREE.RepeatWrapping; roadTex.anisotropy = maxAniso; roadTex.colorSpace = THREE.SRGBColorSpace;
    const road = new THREE.Mesh(this.ribbon(-HALF_W, HALF_W, { lift: 0.02, vScale: 24 }), new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.55, metalness: 0.2, emissive: 0x220033, emissiveIntensity: 0.4 }));
    road.receiveShadow = false; G.add(road);
    // underside
    const under = new THREE.Mesh(this.ribbon(-HALF_W - 2.2, HALF_W + 2.2, { lift: -0.6 }), new THREE.MeshBasicMaterial({ color: 0x1a0030, side: THREE.DoubleSide }));
    G.add(under);
    // curbs
    const curbCols = [new THREE.Color(0x39ff14), new THREE.Color(0xff2bd6), new THREE.Color(0x00f0ff)];
    const curbColor = (i: number) => curbCols[Math.floor(i / 6) % 3];
    const curbMat = new THREE.MeshBasicMaterial({ vertexColors: true });
    G.add(new THREE.Mesh(this.ribbon(HALF_W, HALF_W + 2.2, { lift: 0.12, color: curbColor }), curbMat));
    G.add(new THREE.Mesh(this.ribbon(-HALF_W - 2.2, -HALF_W, { lift: 0.12, color: curbColor }), curbMat));
    // guard rails (translucent neon)
    const railTex = new THREE.CanvasTexture(railCanvas()); railTex.wrapS = railTex.wrapT = THREE.RepeatWrapping;
    this.animTex.push(railTex);
    const railMat = new THREE.MeshBasicMaterial({ map: railTex, transparent: true, opacity: 0.75, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
    for (const sgn of [-1, 1]) {
      const rg = this.ribbon(sgn * (HALF_W + 2.3), 0, { vertical: 1.6, lift: 0.1, vScale: 12 });
      // remap uv: v along, u vertical -> swap for texture
      const uvA = rg.getAttribute("uv") as THREE.BufferAttribute; for (let k = 0; k < uvA.count; k++) { const u = uvA.getX(k), v = uvA.getY(k); uvA.setXY(k, v, u); }
      G.add(new THREE.Mesh(rg, railMat));
      const top = this.ribbon(sgn * (HALF_W + 2.3), 0, { vertical: 0.18, lift: 1.62 });
      G.add(new THREE.Mesh(top, new THREE.MeshBasicMaterial({ color: sgn > 0 ? 0xff2bd6 : 0x00f0ff })));
    }
    // start / finish checker strip
    const chk = new THREE.CanvasTexture(checkerCanvas()); chk.magFilter = THREE.NearestFilter;
    const startI0 = N - 3, startRib = this.ribbon(-HALF_W, HALF_W, { i0: startI0, i1: startI0 + 5, lift: 0.06, vScale: 6 * this.ds });
    G.add(new THREE.Mesh(startRib, new THREE.MeshBasicMaterial({ map: chk, polygonOffset: true, polygonOffsetFactor: -2 })));
    // supports under elevated road
    const supGeo = new THREE.CylinderGeometry(0.9, 1.3, 1, 8); supGeo.translate(0, 0.5, 0);
    this.pillarMat = new THREE.MeshBasicMaterial({ color: 0x7a2aff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
    const groundY = this.minY - 8;
    const supCount = Math.floor(N / 28) * 2; const sup = new THREE.InstancedMesh(supGeo, this.pillarMat, supCount);
    const m4 = new THREE.Matrix4(); let si = 0;
    for (let i = 0; i < N && si < supCount; i += 28) for (const sgn of [-1, 1]) {
      const p = this.pos[i].clone().addScaledVector(this.right[i], sgn * (HALF_W + 1)); const h = p.y - groundY - 0.6;
      m4.compose(new THREE.Vector3(p.x, groundY, p.z), new THREE.Quaternion(), new THREE.Vector3(1, Math.max(0.1, h), 1)); sup.setMatrixAt(si++, m4);
    }
    G.add(sup);
    // terrain
    const terTex = new THREE.CanvasTexture(terrainCanvas()); terTex.wrapS = terTex.wrapT = THREE.RepeatWrapping; terTex.repeat.set(26, 26); terTex.colorSpace = THREE.SRGBColorSpace; terTex.anisotropy = maxAniso;
    this.animTex.push(terTex);
    const ter = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), new THREE.MeshStandardMaterial({ map: terTex, roughness: 0.9, emissive: 0xffffff, emissiveMap: terTex, emissiveIntensity: 0.35 }));
    ter.rotation.x = -Math.PI / 2; ter.position.set(this.pos.reduce((a, p) => a + p.x, 0) / N, groundY, this.pos.reduce((a, p) => a + p.z, 0) / N); G.add(ter);

    this.buildGantry(G);
    this.buildPads(G);
    this.buildItemBoxes(G);
    this.buildScenery(G, groundY);
  }

  buildGantry(G: THREE.Group) {
    const s0 = 0; const sm = this.sample(s0); const g = new THREE.Group();
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x220033, emissive: 0xff2bd6, emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.3 });
    for (const sgn of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.6, 13, 1.6), pillarMat); p.position.set(sgn * (HALF_W + 3.4), 6.5, 0); g.add(p);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.18, 6, 16), new THREE.MeshBasicMaterial({ color: 0x39ff14 }));
      ring.rotation.x = Math.PI / 2; ring.position.set(sgn * (HALF_W + 3.4), 0.3, 0); g.add(ring);
    }
    const signTex = new THREE.CanvasTexture(signCanvas()); signTex.colorSpace = THREE.SRGBColorSpace;
    this.gantryMat = new THREE.MeshBasicMaterial({ map: signTex });
    const beam = new THREE.Mesh(new THREE.BoxGeometry((HALF_W + 4.4) * 2, 4, 1.2), [pillarMat, pillarMat, pillarMat, pillarMat, this.gantryMat, this.gantryMat]);
    beam.position.y = 12; g.add(beam);
    const tube = new THREE.Mesh(new THREE.BoxGeometry((HALF_W + 4.4) * 2, 0.3, 0.3), new THREE.MeshBasicMaterial({ color: 0x00f0ff })); tube.position.set(0, 14.2, 0); g.add(tube);
    const tube2 = tube.clone(); tube2.position.y = 9.8; (tube2.material as THREE.MeshBasicMaterial) = new THREE.MeshBasicMaterial({ color: 0x39ff14 }); g.add(tube2);
    g.position.copy(sm.pos);
    g.lookAt(sm.pos.clone().add(new THREE.Vector3(sm.tan.x, 0, sm.tan.z)));
    G.add(g);
  }

  buildPads(G: THREE.Group) {
    const tex = new THREE.CanvasTexture(chevronCanvas()); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; this.animTex.push(tex);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
    const defs: [number, number][] = [[0.05, 0], [0.235, -5], [0.33, 5], [0.5, 0], [0.62, -6], [0.74, 4], [0.9, -4]];
    for (const [f, d] of defs) {
      const s = f * this.length; const len = 9; const hw = 2.8;
      const i0 = Math.floor(s / this.ds); const cnt = Math.ceil(len / this.ds);
      const g = this.ribbon(d - hw, d + hw, { i0, i1: i0 + cnt, lift: 0.08, vScale: len });
      G.add(new THREE.Mesh(g, mat));
      this.boostPads.push({ s, d, len, halfW: hw });
    }
  }

  buildItemBoxes(G: THREE.Group) {
    const tex = new THREE.CanvasTexture(itemCanvas()); tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.8, transparent: true, opacity: 0.88, metalness: 0.3, roughness: 0.2 });
    const geo = new THREE.BoxGeometry(2.2, 2.2, 2.2);
    const core = new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
    for (const f of [0.115, 0.37, 0.585, 0.81]) {
      const s = f * this.length;
      for (const d of [-7.5, -2.5, 2.5, 7.5]) {
        const m = new THREE.Mesh(geo, mat); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 0), core); m.add(c);
        this.point(s, d, 2.0, m.position); G.add(m);
        this.itemBoxes.push({ mesh: m, s, d, respawn: 0 });
      }
    }
  }

  nearTrack(x: number, z: number, minD: number) {
    for (let i = 0; i < N; i += 3) { const p = this.pos[i]; const dx = p.x - x, dz = p.z - z; if (dx * dx + dz * dz < minD * minD) return true; }
    return false;
  }

  buildScenery(G: THREE.Group, groundY: number) {
    const rnd = mulberry(1337);
    const palms: THREE.Vector3[] = [], shrooms: THREE.Vector3[] = [], pillars: THREE.Vector3[] = [], leaves: THREE.Vector3[] = [];
    for (let i = 0; i < N; i += 9) {
      for (const sgn of [-1, 1]) {
        const off = HALF_W + 7 + rnd() * 45; const p = this.pos[i].clone().addScaledVector(this.right[i], sgn * off);
        if (this.nearTrack(p.x, p.z, HALF_W + 5)) continue;
        const r = rnd(); p.y = groundY;
        if (r < 0.38) palms.push(p); else if (r < 0.72) shrooms.push(p); else if (r < 0.86) pillars.push(p); else { p.y = this.pos[i].y + 6 + rnd() * 10; leaves.push(p); }
      }
    }
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), col = new THREE.Color();
    // palms
    const trunkGeo = new THREE.CylinderGeometry(0.35, 0.7, 1, 6, 4); trunkGeo.translate(0, 0.5, 0);
    const trunk = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ color: 0x5a2a7a, emissive: 0x2a0040, roughness: 0.8 }), palms.length);
    const frondParts: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 7; k++) { const fg = new THREE.ConeGeometry(0.9, 6, 4, 1); fg.scale(1, 1, 0.25); fg.translate(0, 3, 0); fg.rotateX(Math.PI / 2 - 0.5); fg.rotateY((k / 7) * Math.PI * 2); frondParts.push(fg); }
    const frondGeo = mergeGeometries(frondParts)!;
    const fronds = new THREE.InstancedMesh(frondGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), palms.length);
    const palmCols = [0x39ff14, 0x00f0ff, 0xff2bd6, 0xb6ff00];
    palms.forEach((p, k) => {
      const h = 10 + rnd() * 10;
      q.setFromEuler(new THREE.Euler((rnd() - 0.5) * 0.2, 0, (rnd() - 0.5) * 0.2)); m4.compose(p, q, sc.set(1, h, 1)); trunk.setMatrixAt(k, m4);
      const top = new THREE.Vector3(0, h, 0).applyQuaternion(q).add(p);
      q.setFromEuler(new THREE.Euler(0, rnd() * 6, 0)); m4.compose(top, q, sc.set(1, 1, 1)); fronds.setMatrixAt(k, m4);
      fronds.setColorAt(k, col.set(palmCols[k % palmCols.length]));
    });
    G.add(trunk, fronds);
    // mushrooms
    const stemGeo = new THREE.CylinderGeometry(0.5, 0.8, 1, 8); stemGeo.translate(0, 0.5, 0);
    const capGeo = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const stems = new THREE.InstancedMesh(stemGeo, new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0x443322 }), shrooms.length);
    const caps = new THREE.InstancedMesh(capGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), shrooms.length);
    const capCols = [0xff2bd6, 0xff6a00, 0x00f0ff, 0xb026ff, 0x39ff14, 0xffe600];
    shrooms.forEach((p, k) => {
      const s = 1 + rnd() * 2.6; const h = 3 * s;
      m4.compose(p, q.identity(), sc.set(s * 0.8, h, s * 0.8)); stems.setMatrixAt(k, m4);
      m4.compose(p.clone().setY(p.y + h * 0.95), q.identity(), sc.set(s * 2.6, s * 1.8, s * 2.6)); caps.setMatrixAt(k, m4);
      caps.setColorAt(k, col.set(capCols[k % capCols.length]));
    });
    G.add(stems, caps);
    // light pillars
    const pilGeo = new THREE.CylinderGeometry(0.8, 0.8, 1, 10, 1, true); pilGeo.translate(0, 0.5, 0);
    const pil = new THREE.InstancedMesh(pilGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), pillars.length);
    pillars.forEach((p, k) => { m4.compose(p, q.identity(), sc.set(1 + rnd(), 60 + rnd() * 80, 1 + rnd())); pil.setMatrixAt(k, m4); pil.setColorAt(k, col.set(palmCols[(k + 1) % 4])); });
    G.add(pil);
    // floating leaves
    const leafTex = new THREE.CanvasTexture(leafCanvas()); leafTex.colorSpace = THREE.SRGBColorSpace;
    const leafMat = new THREE.MeshBasicMaterial({ map: leafTex, transparent: true, side: THREE.DoubleSide, alphaTest: 0.1, depthWrite: false, blending: THREE.AdditiveBlending });
    const leafGeo = new THREE.PlaneGeometry(7, 7);
    for (const p of leaves) { const m = new THREE.Mesh(leafGeo, leafMat); m.position.copy(p); m.userData.base = p.y; m.userData.ph = rnd() * 6; G.add(m); this.floaters.push(m); }
    // big background leaves in the sky
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2; const m = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), leafMat);
      m.position.set(Math.cos(a) * 650 + 250, 80 + rnd() * 120, Math.sin(a) * 650); m.lookAt(250, 60, 0); m.userData.base = m.position.y; m.userData.ph = k; m.userData.big = true; G.add(m); this.floaters.push(m);
    }
  }

  update(t: number, dt: number) {
    this.skyMat.uniforms.uTime.value = t;
    for (const tx of this.animTex) { tx.offset.y -= dt * (tx.userData.speed ?? 1.2); }
    for (const f of this.floaters) {
      if (f.userData.big) { f.position.y = f.userData.base + Math.sin(t * 0.3 + f.userData.ph) * 10; continue; }
      f.rotation.y = t * 1.2 + f.userData.ph; f.position.y = f.userData.base + Math.sin(t * 1.5 + f.userData.ph) * 1.5;
    }
    for (const b of this.itemBoxes) {
      if (b.respawn > 0) { b.respawn -= dt; b.mesh.visible = false; if (b.respawn <= 0) { b.mesh.visible = true; b.mesh.scale.setScalar(0.01); } }
      else { b.mesh.visible = true; b.mesh.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 6)); }
      b.mesh.rotation.y += dt * 1.6; b.mesh.rotation.x = Math.sin(t * 1.3 + b.d) * 0.4;
    }
    const hue = (t * 0.08) % 1; this.pillarMat.color.setHSL(hue, 1, 0.5);
  }
}

function mulberry(a: number) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function cv(w: number, h: number) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; }

function roadCanvas() {
  const [c, g] = cv(256, 512);
  g.fillStyle = "#1a1426"; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 2600; i++) { const v = 20 + Math.random() * 40; g.fillStyle = "rgb(" + v + "," + (v * 0.8) + "," + (v * 1.3) + ")"; g.fillRect(Math.random() * 256, Math.random() * 512, 2, 2); }
  g.strokeStyle = "rgba(160,60,255,0.18)"; g.lineWidth = 2;
  for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  for (let x = 0; x <= 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  g.fillStyle = "#ff2bd6"; g.shadowColor = "#ff2bd6"; g.shadowBlur = 12; g.fillRect(122, 40, 12, 200); g.fillRect(122, 296, 12, 200);
  g.fillStyle = "#00f0ff"; g.shadowColor = "#00f0ff"; g.fillRect(8, 0, 6, 512); g.fillRect(242, 0, 6, 512);
  return c;
}
function railCanvas() {
  const [c, g] = cv(128, 64);
  const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, "rgba(255,43,214,0.9)"); gr.addColorStop(0.5, "rgba(0,240,255,0.25)"); gr.addColorStop(1, "rgba(57,255,20,0.8)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 64);
  g.fillStyle = "rgba(255,255,255,0.6)"; for (let x = 0; x < 128; x += 32) g.fillRect(x, 0, 4, 64);
  return c;
}
function checkerCanvas() {
  const [c, g] = cv(256, 64); const n = 16;
  for (let y = 0; y < 4; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? "#ffffff" : "#111111"; g.fillRect(x * 16, y * 16, 16, 16); }
  return c;
}
function chevronCanvas() {
  const [c, g] = cv(128, 128); g.clearRect(0, 0, 128, 128);
  g.fillStyle = "rgba(0,240,255,0.25)"; g.fillRect(0, 0, 128, 128);
  g.lineWidth = 16; g.lineCap = "round"; g.shadowBlur = 16;
  g.strokeStyle = "#ffe600"; g.shadowColor = "#ff8800";
  g.beginPath(); g.moveTo(20, 100); g.lineTo(64, 40); g.lineTo(108, 100); g.stroke();
  return c;
}
function terrainCanvas() {
  const [c, g] = cv(256, 256);
  const cols = ["#3a0a5a", "#0a3a4a", "#1a4a0a", "#4a0a3a"];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = cols[(x + y * 2) % 4]; g.fillRect(x * 64, y * 64, 64, 64); }
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 10; i++) {
    const x = Math.random() * 256, y = Math.random() * 256, r = 20 + Math.random() * 60;
    const gr = g.createRadialGradient(x, y, 0, x, y, r); const h = Math.floor(Math.random() * 360);
    gr.addColorStop(0, "hsla(" + h + ",100%,55%,0.35)"); gr.addColorStop(1, "hsla(" + h + ",100%,50%,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  }
  g.globalCompositeOperation = "source-over";
  g.strokeStyle = "rgba(255,43,214,0.55)"; g.lineWidth = 2; g.strokeRect(1, 1, 254, 254);
  return c;
}
function signCanvas() {
  const [c, g] = cv(1024, 128);
  g.fillStyle = "#12001f"; g.fillRect(0, 0, 1024, 128);
  for (let x = 0; x < 1024; x += 32) { g.fillStyle = (x / 32) % 2 ? "#fff" : "#111"; g.fillRect(x, 0, 32, 12); g.fillStyle = (x / 32) % 2 ? "#111" : "#fff"; g.fillRect(x, 116, 32, 12); }
  g.font = "900 78px Trebuchet MS, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = "#39ff14"; g.shadowBlur = 20; g.fillStyle = "#b6ff9c"; g.fillText("START ✦ FINISH", 512, 66);
  return c;
}
export function leafCanvas() {
  const [c, g] = cv(256, 256); g.translate(128, 150);
  g.shadowColor = "#39ff14"; g.shadowBlur = 18; g.fillStyle = "#39ff14";
  const blade = (ang: number, len: number, w: number) => { g.save(); g.rotate(ang); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -len * 0.5, 0, -len); g.quadraticCurveTo(-w, -len * 0.5, 0, 0); g.fill(); g.restore(); };
  blade(0, 120, 22); blade(0.5, 100, 18); blade(-0.5, 100, 18); blade(1.0, 75, 14); blade(-1.0, 75, 14); blade(1.45, 50, 10); blade(-1.45, 50, 10);
  g.fillStyle = "#1a8a00"; g.fillRect(-3, 0, 6, 40);
  return c;
}
function itemCanvas() {
  const [c, g] = cv(128, 128);
  const gr = g.createLinearGradient(0, 0, 128, 128); gr.addColorStop(0, "#39ff14"); gr.addColorStop(0.5, "#00a060"); gr.addColorStop(1, "#ffd700");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = "#ffd700"; g.lineWidth = 10; g.strokeRect(5, 5, 118, 118);
  g.font = "900 84px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.shadowColor = "#ff2bd6"; g.shadowBlur = 12; g.fillText("?", 64, 70);
  return c;
}

const SKY_VS = "varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
const SKY_FS = [
  "uniform float uTime; varying vec3 vDir;",
  "float hash(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }",
  "float noise(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);",
  " return mix(mix(mix(hash(i+vec3(0,0,0)),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),",
  "  mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }",
  "float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }",
  "void main(){ vec3 d = normalize(vDir); float y = d.y;",
  " vec3 col = mix(vec3(0.55,0.05,0.45), vec3(0.03,0.0,0.12), smoothstep(0.0,0.6,y));",
  " col = mix(col, vec3(0.12,0.0,0.2), smoothstep(0.0,-0.3,y));",
  " float t = uTime*0.03; float n = fbm(d*3.0 + vec3(t, t*0.7, -t));",
  " float n2 = fbm(d*5.0 - vec3(t*1.3, 0.0, t));",
  " vec3 neb = mix(vec3(0.0,0.9,1.0), vec3(1.0,0.1,0.85), n2); neb = mix(neb, vec3(0.4,1.0,0.1), smoothstep(0.55,0.8,n));",
  " col += neb * smoothstep(0.42,0.85,n) * 0.75 * smoothstep(-0.05,0.25,y);",
  " float st = hash(floor(d*400.0)); col += vec3(1.0) * step(0.997, st) * (0.6+0.4*sin(uTime*3.0+st*50.0)) * smoothstep(0.05,0.3,y);",
  " vec3 sd = normalize(vec3(0.3,0.12,-1.0)); float sdot = dot(d, sd); float r = acos(clamp(sdot,-1.0,1.0));",
  " float disc = smoothstep(0.24,0.235,r); float bands = step(0.5, fract((d.y - sd.y)*60.0 + 0.5)); float cut = (d.y < sd.y) ? bands : 1.0;",
  " vec3 sunc = mix(vec3(1.0,0.15,0.6), vec3(1.0,0.95,0.2), smoothstep(-0.1,0.25,(d.y-sd.y)/0.24*0.5+0.5));",
  " col = mix(col, sunc, disc*cut); col += vec3(1.0,0.2,0.6) * exp(-r*5.0) * 0.5;",
  " float hz = exp(-abs(y)*14.0); col += vec3(1.0,0.2,0.8)*hz*0.5;",
  " gl_FragColor = vec4(col,1.0); }",
].join("\n");
