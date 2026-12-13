import * as THREE from "three";
import { asset, type Hero } from "./data";
import { makeKart, type Kart, type Particles } from "./kart";
import { makeSkyMaterial, leafCanvas } from "./track";

const STAGE_Y = 2;
const SLOTS = [ // 1st, 2nd, 3rd
  { x: 0, h: 4.2, col: 0xffd700, label: "1" },
  { x: -12, h: 2.8, col: 0xd8e0ff, label: "2" },
  { x: 12, h: 1.8, col: 0xcd7f32, label: "3" },
];
const PZ = -4;            // podium centre z
const START_Z = 78;

function cv(w: number, h: number) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; }

export class VictoryStage {
  group = new THREE.Group();
  sky: THREE.Mesh; skyMat: THREE.ShaderMaterial;
  racers: { kart: Kart; slot: number; delay: number; parkedAt: number }[] = [];
  spots: THREE.Mesh[] = []; trophy: THREE.Group; floorMat: THREE.MeshStandardMaterial; trims: THREE.MeshBasicMaterial[] = [];
  marqueeTex!: THREE.CanvasTexture;
  rockets: { mesh: THREE.Mesh; trail: THREE.Mesh; vel: THREE.Vector3; apex: number; col: THREE.Color; live: boolean }[] = [];
  bursts: { pts: THREE.Points; pos: Float32Array; life: number; maxLife: number; vel: Float32Array; flash: THREE.Sprite; lines: THREE.LineSegments; lpos: Float32Array; lvel: Float32Array; anchor: THREE.Vector3 }[] = [];
  fwTimer2 = 0; salvoDone = false; fwIdx = 0;
  confetti!: THREE.InstancedMesh; conf: { p: THREE.Vector3; v: THREE.Vector3; r: THREE.Euler; w: THREE.Vector3; ph: number; sw: number }[] = [];
  jumbo: THREE.Mesh | null = null; jumboFrame: THREE.MeshBasicMaterial | null = null; private disposed = false;
  t = 0; fwTimer = 0; private scene: THREE.Scene; private fx: Particles; textures: THREE.Texture[] = [];
  camPos = new THREE.Vector3(0, 10, 60); camLook = new THREE.Vector3(0, 3, 10);

  constructor(scene: THREE.Scene, top3: Hero[], fx: Particles) {
    this.scene = scene; this.fx = fx;
    const G = this.group; scene.add(G);
    this.skyMat = makeSkyMaterial({ bot: 0x05000f, hor: 0x2a0a4a, top: 0x000005, n1: 0x00f0ff, n2: 0xff2bd6, n3: 0xffd700, sun1: 0xffffff, sun2: 0xffffff, sunOn: 0, nebBelow: 1, stars: 0.993, sunDir: [0, 1, 0] });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1400, 48, 24), this.skyMat); this.sky.renderOrder = -10; scene.add(this.sky);
    // ground + stage floor
    const gridTex = this.tex(gridCanvas()); gridTex.wrapS = gridTex.wrapT = THREE.RepeatWrapping; gridTex.repeat.set(6, 4);
    this.floorMat = new THREE.MeshStandardMaterial({ color: 0x1a0a2a, emissive: 0xffffff, emissiveMap: gridTex, emissiveIntensity: 0.8, metalness: 0.6, roughness: 0.3 });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(60, STAGE_Y, 34), [new THREE.MeshStandardMaterial({ color: 0x220033, emissive: 0x440066 }), new THREE.MeshStandardMaterial({ color: 0x220033, emissive: 0x440066 }), this.floorMat, new THREE.MeshStandardMaterial({ color: 0x110018 }), new THREE.MeshStandardMaterial({ color: 0x220033, emissive: 0x6a0080 }), new THREE.MeshStandardMaterial({ color: 0x220033 })]);
    floor.position.set(0, STAGE_Y / 2, 0); G.add(floor);
    const groundTex = this.tex(gridCanvas()); groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping; groundTex.repeat.set(40, 40);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ color: 0x0a0014, emissive: 0xffffff, emissiveMap: groundTex, emissiveIntensity: 0.35 }));
    ground.rotation.x = -Math.PI / 2; G.add(ground);
    const trimCols = [0xff2bd6, 0x00f0ff, 0x39ff14, 0xffd700];
    const trimDefs: [number, number, number, number][] = [[0, STAGE_Y, 17, 60], [0, STAGE_Y, -17, 60], [30, STAGE_Y, 0, 0], [-30, STAGE_Y, 0, 0]];
    trimDefs.forEach(([x, y, z, len], i) => {
      const m = new THREE.MeshBasicMaterial({ color: trimCols[i] }); this.trims.push(m);
      const geo = len ? new THREE.BoxGeometry(len, 0.3, 0.3) : new THREE.BoxGeometry(0.3, 0.3, 34);
      const b = new THREE.Mesh(geo, m); b.position.set(x, y + 0.1, z); G.add(b);
    });
    // back wall with neon title
    const wallTex = this.tex(wallCanvas());
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 18), new THREE.MeshBasicMaterial({ map: wallTex, transparent: true }));
    wall.position.set(0, STAGE_Y + 13, -18); G.add(wall);
    this.buildMarquee(G);
    this.buildFireworks(G);
    this.buildConfetti(G);
    // champion jumbotron (1st place hero-on-kart art) mounted in front of the back wall
    {
      const W = 22, Hh = 16.5, JY = STAGE_Y + 10.6;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(W + 1.2, Hh + 1.2, 0.5), new THREE.MeshBasicMaterial({ color: 0x1a0030 }));
      frame.position.set(0, JY, -17.2); G.add(frame);
      this.jumboFrame = new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
      const f2 = new THREE.Mesh(new THREE.BoxGeometry(W + 1.9, Hh + 1.9, 0.3), this.jumboFrame); f2.position.set(0, JY, -17.45); G.add(f2);
      const loader = new THREE.TextureLoader();
      loader.load(asset(top3[0].kartArt), tex => {
        if (this.disposed) { tex.dispose(); return; }
        tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; this.textures.push(tex);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(W, Hh), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
        scr.position.set(0, JY, -16.9); G.add(scr); this.jumbo = scr;
      });
    }
    // podiums, ramps, lanes
    SLOTS.forEach((sl, i) => {
      const mat = new THREE.MeshStandardMaterial({ color: sl.col, metalness: 0.9, roughness: 0.2, emissive: sl.col, emissiveIntensity: 0.35 });
      const pod = new THREE.Mesh(new THREE.BoxGeometry(8, sl.h, 8), mat); pod.position.set(sl.x, STAGE_Y + sl.h / 2, PZ); G.add(pod);
      const num = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ map: this.tex(numCanvas(sl.label, sl.col)), transparent: true }));
      num.position.set(sl.x, STAGE_Y + sl.h / 2, PZ + 4.02); G.add(num);
      const ring = new THREE.Mesh(new THREE.RingGeometry(3.2, 3.8, 32), new THREE.MeshBasicMaterial({ color: sl.col, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(sl.x, STAGE_Y + sl.h + 0.05, PZ); G.add(ring);
      const laneMat = new THREE.MeshBasicMaterial({ color: trimCols[i], transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
      // podium ramp z 0..6
      this.slab(G, sl.x, 6, STAGE_Y, 0, STAGE_Y + sl.h, 6, mat);
      // stage ramp z 30..17
      this.slab(G, sl.x, 30, 0, 17, STAGE_Y, 6, new THREE.MeshStandardMaterial({ color: 0x2a0a40, emissive: trimCols[i], emissiveIntensity: 0.35 }));
      // glowing lane strips
      const ln = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 50), laneMat); ln.rotation.x = -Math.PI / 2; ln.position.set(sl.x, 0.05, 55); G.add(ln);
      const ln2 = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 11), laneMat); ln2.rotation.x = -Math.PI / 2; ln2.position.set(sl.x, STAGE_Y + 0.06, 11.5); G.add(ln2);
    });
    // spotlights
    const spotCols = [0xff2bd6, 0x00f0ff, 0x39ff14, 0xffd700, 0x8a2bff];
    for (let i = 0; i < 5; i++) {
      const g = new THREE.ConeGeometry(7, 46, 24, 1, true); g.translate(0, -23, 0);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: spotCols[i], transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      m.position.set(-28 + i * 14, 44, -14); m.userData.ph = i; G.add(m); this.spots.push(m);
    }
    // trophy
    this.trophy = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 1, roughness: 0.18, emissive: 0xaa7700, emissiveIntensity: 0.5 });
    const prof = [[0, 0], [2.2, 0], [2.2, 0.6], [0.8, 1], [0.6, 2.6], [1.2, 3.2], [2.6, 4.4], [3.2, 6.6], [3.4, 7.2], [0, 7.2]].map(([x, y]) => new THREE.Vector2(x, y));
    this.trophy.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 32), gold));
    for (const sgn of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.3, 10, 24, Math.PI * 1.2), gold); h.position.set(sgn * 3.2, 5.2, 0); h.rotation.z = sgn > 0 ? -Math.PI * 0.6 : Math.PI * 1.6; this.trophy.add(h); }
    const leaf = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshBasicMaterial({ map: this.tex(leafCanvas()), transparent: true, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    leaf.position.y = 9.4; this.trophy.add(leaf);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(5, 0.15, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending })); halo.rotation.x = Math.PI / 2; halo.position.y = 3.6; this.trophy.add(halo);
    this.trophy.scale.setScalar(0.5); this.trophy.position.set(0, STAGE_Y + 20.2, PZ - 12); G.add(this.trophy);
    const pl = new THREE.PointLight(0xffd88a, 400, 90, 1.6); pl.position.set(0, 22, 6); G.add(pl);
    // racers
    top3.forEach((h, i) => {
      const k = makeKart(h, i, false); k.model.root.position.set(SLOTS[i].x, 0, START_Z + i * 6); G.add(k.model.root);
      this.racers.push({ kart: k, slot: i, delay: [0.15, 0, 0.3][i], parkedAt: -1 });
    });
  }
  private tex(c: HTMLCanvasElement) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; this.textures.push(t); return t; }
  private slab(G: THREE.Group, x: number, z0: number, y0: number, z1: number, y1: number, w: number, mat: THREE.Material) {
    const len = Math.hypot(z1 - z0, y1 - y0); const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.4, len), mat);
    m.position.set(x, (y0 + y1) / 2 - 0.2, (z0 + z1) / 2); m.rotation.x = Math.atan2(y1 - y0, z0 - z1); G.add(m);
  }
  /** surface height along a lane */
  heightAt(z: number, slot: number) {
    const h = SLOTS[slot].h;
    if (z > 30) return 0; if (z > 17) return STAGE_Y * (30 - z) / 13; if (z > 6) return STAGE_Y;
    if (z > 0) return STAGE_Y + h * (6 - z) / 6; return STAGE_Y + h;
  }
  get driveDone() { return this.racers.every(r => r.parkedAt >= 0); }

  update(dt: number, t: number, camera: THREE.PerspectiveCamera) {
    this.t += dt; const T = this.t; this.skyMat.uniforms.uTime.value = t;
    const DRIVE = 3.5;
    for (const r of this.racers) {
      const k = r.kart, root = k.model.root, sl = SLOTS[r.slot];
      const u = THREE.MathUtils.clamp((T - r.delay) / DRIVE, 0, 1); const e = 1 - Math.pow(1 - u, 2.6);
      const z0 = START_Z + r.slot * 6; const z = z0 + (PZ - z0) * e;
      const y = this.heightAt(z, r.slot); const zA = z - 0.8; const yA = this.heightAt(zA, r.slot);
      const speed = u < 1 ? (z0 - PZ) * 2.6 * Math.pow(1 - u, 1.6) / DRIVE : 0;
      root.position.set(sl.x + Math.sin(T * 3 + r.slot) * 0.6 * (1 - e), y, z);
      k.wheelRot += speed * dt * 2; for (const w of k.model.wheels) w.rotation.x = k.wheelRot;
      const boosting = u < 0.75;
      for (const f of k.model.flames) { f.visible = boosting || (r.parkedAt >= 0 && Math.sin(T * 6 + r.slot) > 0.6); f.scale.set(1, 1 + Math.random(), 1); (f.material as THREE.MeshBasicMaterial).color.setHex(boosting ? 0xff7a00 : 0x00f0ff); }
      if (u < 1) {
        root.lookAt(sl.x, yA, zA);
        if (boosting && Math.random() < 0.7) { const p = root.position.clone(); p.y += 0.8; p.z += 2.4; this.fx.emit(p, new THREE.Vector3((Math.random() - .5) * 2, 1 + Math.random(), 4 + Math.random() * 3), new THREE.Color(0xff9900), 0.9, 0.35, -1, 0.92, 0); }
        if (Math.random() < 0.3) { const p = root.position.clone(); p.y += 0.6; p.z += 2.2; this.fx.emit(p, new THREE.Vector3(0, 1.5, 2), new THREE.Color(0x9999aa), 0.8, 0.8, 1.5, 0.95, -0.5); }
      } else {
        if (r.parkedAt < 0) { r.parkedAt = T; this.burst(root.position.clone().add(new THREE.Vector3(0, 3, 0)), 40); }
        const pt = T - r.parkedAt; const turn = THREE.MathUtils.clamp(pt / 0.9, 0, 1); const ang = Math.PI * (1 - Math.pow(1 - turn, 3));
        root.rotation.set(0, Math.PI + ang, 0);   // face -z then spin to face the audience (+z)
        const hop = pt > 1 ? Math.max(0, Math.sin((pt - 1) * 5 + r.slot * 1.3)) * (r.slot === 0 ? 0.9 : 0.55) : 0;
        root.position.y = y + hop; k.model.body.rotation.z = pt > 1 ? Math.sin(pt * 9 + r.slot) * 0.06 : 0;
        k.model.body.position.y = Math.sin(pt * 40) * 0.04;
      }
      (k.model.glow.material as THREE.MeshBasicMaterial).opacity = 0.45 + Math.sin(T * 6 + r.slot) * 0.2;
    }
    // stage FX
    this.floorMat.emissiveIntensity = 0.55 + Math.sin(T * 4) * 0.3;
    this.trims.forEach((m, i) => m.color.setHSL((T * 0.2 + i * 0.25) % 1, 1, 0.55));
    this.spots.forEach(s => { s.rotation.z = Math.sin(T * 0.8 + s.userData.ph) * 0.45; s.rotation.x = Math.cos(T * 0.6 + s.userData.ph) * 0.25; });
    this.trophy.rotation.y = T * 0.8; this.trophy.position.y = STAGE_Y + 20.2 + Math.sin(T * 1.5) * 0.4;
    if (this.jumboFrame) this.jumboFrame.color.setHSL(0.13 + Math.sin(T * 2) * 0.03, 1, 0.5 + Math.sin(T * 5) * 0.1);
    this.fwTimer -= dt;
    this.updateShow(dt, T);
    // camera: front approach view, then orbit
    const tp = new THREE.Vector3(), tl = new THREE.Vector3(0, 6, PZ);
    if (T < 3.6) { tp.set(Math.sin(T * 0.3) * 8, 9 + T * 0.4, 52 - T * 3.5); tl.set(0, 3 + T * 0.3, 12 - T * 4); }
    else { const a = (T - 3.6) * 0.28; tp.set(Math.sin(a) * 36, 10 + Math.sin(a * 0.7) * 2.5, PZ + Math.cos(a) * 34); }
    this.camPos.lerp(tp, 1 - Math.exp(-dt * 2.5)); this.camLook.lerp(tl, 1 - Math.exp(-dt * 3));
    camera.position.copy(this.camPos); camera.up.set(0, 1, 0); camera.lookAt(this.camLook);
    camera.fov = 60; camera.updateProjectionMatrix();
    this.sky.position.copy(camera.position);
  }

  // ---------- scrolling VICTORY LED marquee (mounted above the back wall, clear of jumbotron & trophy) ----------
  private buildMarquee(G: THREE.Group) {
    const W = 58, H = 3.5, MY = STAGE_Y + 19.9, MZ = -13.6;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(W + 1.4, H + 1.4, 0.6), new THREE.MeshBasicMaterial({ color: 0x12001f }));
    frame.position.set(0, MY, MZ - 0.35); G.add(frame);
    const rail = (w: number, h: number, x: number, y: number, col: number) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.3), new THREE.MeshBasicMaterial({ color: col })); b.position.set(x, MY + y, MZ); G.add(b); };
    rail(W + 1.4, 0.32, 0, H / 2 + 0.5, 0x39ff14); rail(W + 1.4, 0.32, 0, -H / 2 - 0.5, 0xff2bd6);
    rail(0.32, H + 1.4, -W / 2 - 0.5, 0, 0xffd700); rail(0.32, H + 1.4, W / 2 + 0.5, 0, 0x00f0ff);
    const bulbGeo = new THREE.SphereGeometry(0.17, 6, 5); const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff4b0 });
    for (let i = 0; i <= 44; i++) for (const sy of [-1, 1]) { const b = new THREE.Mesh(bulbGeo, bulbMat); b.position.set(-W / 2 + i * (W / 44), MY + sy * (H / 2 + 0.5), MZ + 0.22); G.add(b); }
    const tex = this.tex(marqueeCanvas()); tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set((W / H) / MARQUEE_ASPECT, 1); tex.anisotropy = 4; this.marqueeTex = tex;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    scr.position.set(0, MY, MZ + 0.02); G.add(scr);
  }

  // ---------- big fireworks ----------
  private buildFireworks(G: THREE.Group) {
    for (let i = 0; i < 8; i++) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      const trail = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.5, 8, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xffcc66, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
      mesh.visible = trail.visible = false; G.add(mesh); G.add(trail);
      this.rockets.push({ mesh, trail, vel: new THREE.Vector3(), apex: 0, col: new THREE.Color(), live: false });
    }
  }
  private flashTex() {
    if (!this.textures.includes(flashTexture!)) {
      if (!flashTexture) { const [c, g] = cv(64, 64); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.3, "rgba(255,255,255,0.6)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); flashTexture = new THREE.CanvasTexture(c); }
      this.textures.push(flashTexture);
    }
    return flashTexture!;
  }
  private launch(slot: number) {
    const r = this.rockets.find(x => !x.live); if (!r) return;
    const xs = [-25, -19, 25, -30, 19, -22, 30];
    const x = xs[slot % xs.length] + (Math.random() - 0.5) * 4;
    r.live = true; r.mesh.visible = r.trail.visible = true;
    r.mesh.position.set(x, STAGE_Y, -12 - Math.random() * 2);
    r.vel.set((Math.random() - 0.5) * 4, 34 + Math.random() * 5, 0);
    r.apex = 28 + Math.random() * 3;
    r.col.setHSL(FW_HUES[this.fwIdx++ % FW_HUES.length], 1, 0.6);
    (r.mesh.material as THREE.MeshBasicMaterial).color.copy(r.col).lerp(new THREE.Color(0xffffff), 0.6);
    (r.trail.material as THREE.MeshBasicMaterial).color.copy(r.col);
  }
  private explode(p: THREE.Vector3, col: THREE.Color) {
    const N = 300;
    let b = this.bursts.find(x => x.life <= 0);
    if (!b) {
      if (this.bursts.length >= 10) return;
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(N * 3), vel = new Float32Array(N * 3), cols = new Float32Array(N * 3);
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
      geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
      const mat = new THREE.PointsMaterial({ size: 1.5, sizeAttenuation: true, vertexColors: true, map: this.flashTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
      const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; this.group.add(pts);
      const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.flashTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      this.group.add(flash);
      const LN = 72; const lgeo = new THREE.BufferGeometry();
      const lpos = new Float32Array(LN * 2 * 3), lvel = new Float32Array(LN * 3), lcol = new Float32Array(LN * 2 * 3);
      lgeo.setAttribute("position", new THREE.BufferAttribute(lpos, 3).setUsage(THREE.DynamicDrawUsage));
      lgeo.setAttribute("color", new THREE.BufferAttribute(lcol, 3));
      const lines = new THREE.LineSegments(lgeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      lines.frustumCulled = false; this.group.add(lines);
      b = { pts, pos, vel, life: 0, maxLife: 1, flash, lines, lpos, lvel, anchor: new THREE.Vector3() }; this.bursts.push(b);
    }
    const cols = b.pts.geometry.getAttribute("color") as THREE.BufferAttribute;
    const white = new THREE.Color(0xffffff); const alt = new THREE.Color().setHSL(FW_HUES[(this.fwIdx + 2) % FW_HUES.length], 1, 0.62);
    const R = 13 + Math.random() * 3;
    for (let i = 0; i < N; i++) {
      const streak = i % 3 !== 0;
      const d = new THREE.Vector3().randomDirection();
      const sp = streak ? R * (0.92 + Math.random() * 0.12) : R * Math.random() * 0.8;
      b.pos.set([p.x, p.y, p.z], i * 3); b.vel.set([d.x * sp, d.y * sp, d.z * sp], i * 3);
      const c = (i % 7 === 0 ? alt : col).clone().lerp(white, Math.random() * 0.35); cols.setXYZ(i, c.r, c.g, c.b);
    }
    cols.needsUpdate = true; b.pts.geometry.getAttribute("position").needsUpdate = true;
    { // bold radial streaks
      const lcol = b.lines.geometry.getAttribute("color") as THREE.BufferAttribute; const LN = b.lvel.length / 3;
      b.anchor.copy(p);
      for (let i = 0; i < LN; i++) {
        const d = new THREE.Vector3().randomDirection(); const sp = (R * 1.15) * (0.8 + Math.random() * 0.35);
        b.lvel.set([d.x * sp, d.y * sp, d.z * sp], i * 3);
        for (const e of [0, 1]) b.lpos.set([p.x, p.y, p.z], (i * 2 + e) * 3);
        const c = (i % 4 === 0 ? alt : col).clone().lerp(white, e0(i)); lcol.setXYZ(i * 2, 1, 1, 1); lcol.setXYZ(i * 2 + 1, c.r, c.g, c.b);
      }
      lcol.needsUpdate = true; b.lines.geometry.getAttribute("position").needsUpdate = true;
      b.lines.visible = true; (b.lines.material as THREE.LineBasicMaterial).opacity = 1;
    }
    b.life = b.maxLife = 2.3 + Math.random() * 0.5;
    b.pts.visible = true; (b.pts.material as THREE.PointsMaterial).opacity = 1;
    b.flash.visible = false; b.flash.position.copy(p); b.flash.material.color.copy(col).lerp(white, 0.5);
  }
  private updateShow(dt: number, T: number) {
    if (this.marqueeTex) this.marqueeTex.offset.x = (this.marqueeTex.offset.x + dt * 0.14) % 1;
    if (!this.salvoDone && T > 0.3) { this.salvoDone = true; this.launch(0); this.launch(1); this.launch(2); this.fwTimer2 = 0.75; }
    this.fwTimer2 -= dt;
    if (this.salvoDone && this.fwTimer2 <= 0) { this.fwTimer2 = 0.6 + Math.random() * 0.3; this.launch(3 + Math.floor(Math.random() * 4)); if (Math.random() < 0.6) this.launch(Math.floor(Math.random() * 3)); }
    for (const r of this.rockets) {
      if (!r.live) continue;
      r.vel.y -= 6 * dt; r.mesh.position.addScaledVector(r.vel, dt);
      r.trail.position.copy(r.mesh.position); r.trail.position.y -= 4.2;
      const tp = r.mesh.position.clone(); tp.y -= 1;
      this.fx.emit(tp, new THREE.Vector3((Math.random() - .5) * 2, -4, (Math.random() - .5) * 2), r.col, 2.2, 0.55, 0, 0.95, 2);
      if (r.mesh.position.y >= r.apex || r.vel.y < 8) { r.live = false; r.mesh.visible = r.trail.visible = false; this.explode(r.mesh.position.clone(), r.col); }
    }
    for (const b of this.bursts) {
      if (b.life <= 0) continue;
      b.life -= dt; const k = 1 - b.life / b.maxLife;
      if (b.life <= 0) { b.pts.visible = false; b.flash.visible = false; b.lines.visible = false; continue; }
      const drag = Math.pow(0.955, dt * 60);
      for (let i = 0; i < b.pos.length / 3; i++) {
        const j = i * 3; b.vel[j] *= drag; b.vel[j + 2] *= drag; b.vel[j + 1] = b.vel[j + 1] * drag - 7 * dt;
        b.pos[j] += b.vel[j] * dt; b.pos[j + 1] += b.vel[j + 1] * dt; b.pos[j + 2] += b.vel[j + 2] * dt;
      }
      b.pts.geometry.getAttribute("position").needsUpdate = true;
      { // streaks: head follows its velocity, tail lags behind -> long glowing rays that arc down
        const LN = b.lvel.length / 3; const tail = Math.max(0.12, 0.42 - k * 0.3);
        b.anchor.y -= 2.5 * k * dt * 4;
        for (let i = 0; i < LN; i++) {
          const j = i * 3; b.lvel[j] *= drag; b.lvel[j + 2] *= drag; b.lvel[j + 1] = b.lvel[j + 1] * drag - 7 * dt;
          const hx = b.lpos[i * 6] + b.lvel[j] * dt, hy = b.lpos[i * 6 + 1] + b.lvel[j + 1] * dt, hz = b.lpos[i * 6 + 2] + b.lvel[j + 2] * dt;
          b.lpos[i * 6] = hx; b.lpos[i * 6 + 1] = hy; b.lpos[i * 6 + 2] = hz;
          b.lpos[i * 6 + 3] = hx - b.lvel[j] * tail; b.lpos[i * 6 + 4] = hy - b.lvel[j + 1] * tail; b.lpos[i * 6 + 5] = hz - b.lvel[j + 2] * tail;
        }
        b.lines.geometry.getAttribute("position").needsUpdate = true;
        (b.lines.material as THREE.LineBasicMaterial).opacity = Math.min(1, (1 - k) * 1.6);
      }
      const m = b.pts.material as THREE.PointsMaterial;
      m.opacity = Math.min(1, (1 - k) * 1.8) * (0.75 + 0.25 * Math.sin(b.life * 40)); m.size = 1.5 - k * 0.6;
      const fs = 4 + k * 14; b.flash.scale.set(fs, fs, 1); b.flash.material.opacity = Math.max(0, 1 - k * 5);
    }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion();
    for (let i = 0; i < this.conf.length; i++) {
      const c = this.conf[i];
      c.v.y = Math.max(c.v.y - 9 * dt, -5.5);
      c.p.y += c.v.y * dt; c.p.x += (c.v.x + Math.sin(T * c.sw + c.ph) * 2.2) * dt; c.p.z += Math.cos(T * c.sw * 0.8 + c.ph) * 1.2 * dt;
      c.r.x += c.w.x * dt; c.r.y += c.w.y * dt; c.r.z += c.w.z * dt;
      if (c.p.y < STAGE_Y + 0.1) { c.p.y = 36 + Math.random() * 10; c.p.x = (Math.random() - 0.5) * 64; c.p.z = -16 + Math.random() * 40; c.v.y = -2 - Math.random() * 2; }
      Q.setFromEuler(c.r); M.compose(c.p, Q, _one); this.confetti.setMatrixAt(i, M);
    }
    this.confetti.instanceMatrix.needsUpdate = true;
  }
  private buildConfetti(G: THREE.Group) {
    const N = 320;
    const geo = new THREE.PlaneGeometry(1.0, 0.58);
    const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false });
    this.confetti = new THREE.InstancedMesh(geo, mat, N); this.confetti.frustumCulled = false;
    const pal = [0xffd700, 0x7cff00, 0xff2bd6, 0x00f0ff, 0xfff04a, 0xffffff, 0xff7a00, 0xb060ff].map(h => new THREE.Color(h));
    for (let i = 0; i < N; i++) {
      this.conf.push({ p: new THREE.Vector3((Math.random() - 0.5) * 64, STAGE_Y + Math.random() * 40, -16 + Math.random() * 40), v: new THREE.Vector3((Math.random() - 0.5) * 1.5, -2 - Math.random() * 3, 0), r: new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6), w: new THREE.Vector3((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10), ph: Math.random() * 6.28, sw: 1.5 + Math.random() * 2 });
      this.confetti.setColorAt(i, pal[i % pal.length]);
    }
    G.add(this.confetti);
  }
  burst(p: THREE.Vector3, n: number) {
    const base = Math.random();
    for (let i = 0; i < n; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(8 + Math.random() * 10); this.fx.emit(p, v, new THREE.Color().setHSL((base + Math.random() * 0.25) % 1, 1, 0.6), 1 + Math.random(), 0.9 + Math.random() * 0.6, 0, 0.94, 6); }
  }
  dispose() {
    this.disposed = true;
    const mats = new Set<THREE.Material>(); const geos = new Set<THREE.BufferGeometry>();
    const collect = (o: THREE.Object3D) => o.traverse(c => { const m = c as THREE.Mesh; if (m.geometry) geos.add(m.geometry); if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => mats.add(x)); });
    collect(this.group); collect(this.sky);
    if (this.confetti) this.confetti.dispose();
    for (const b of this.bursts) b.flash.material.dispose();
    flashTexture = null;
    mats.forEach(m => m.dispose()); geos.forEach(g => g.dispose()); this.textures.forEach(t => t.dispose());
    this.scene.remove(this.group); this.scene.remove(this.sky);
  }
}

function gridCanvas() {
  const [c, g] = cv(128, 128); g.fillStyle = "#000"; g.fillRect(0, 0, 128, 128);
  g.shadowBlur = 8; g.lineWidth = 3; g.strokeStyle = "#ff2bd6"; g.shadowColor = "#ff2bd6"; g.strokeRect(1, 1, 126, 126);
  g.lineWidth = 1.5; g.strokeStyle = "#00f0ff"; g.shadowColor = "#00f0ff"; g.beginPath(); g.moveTo(64, 0); g.lineTo(64, 128); g.moveTo(0, 64); g.lineTo(128, 64); g.stroke();
  return c;
}
function numCanvas(n: string, col: number) {
  const [c, g] = cv(128, 128); const hex = "#" + col.toString(16).padStart(6, "0");
  g.font = "900 110px Trebuchet MS, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ffffff"; g.shadowBlur = 16; g.fillStyle = "#1a0026"; g.fillText(n, 64, 70);
  g.lineWidth = 6; g.strokeStyle = hex; g.strokeText(n, 64, 70); return c;
}
function wallCanvas() {
  const [c, g] = cv(1024, 300);
  const gr = g.createLinearGradient(0, 0, 1024, 0); gr.addColorStop(0, "rgba(255,43,214,0)"); gr.addColorStop(0.5, "rgba(80,0,120,0.75)"); gr.addColorStop(1, "rgba(0,240,255,0)");
  g.fillStyle = gr; g.fillRect(0, 40, 1024, 220);
  // subtle neon side stripes (old split vertical VICTORY / CHAMPION text removed; replaced by the scrolling marquee above)
  g.shadowBlur = 20; g.shadowColor = "#39ff14"; g.fillStyle = "rgba(57,255,20,0.35)";
  for (const x of [60, 964]) g.fillRect(x - 4, 60, 8, 190);
  return c;
}
const MARQUEE_ASPECT = 1024 / 200;
let flashTexture: THREE.CanvasTexture | null = null;
function e0(i: number) { return (i % 3) * 0.12; }
const FW_HUES = [0.13, 0.33, 0.88, 0.5, 0.07, 0.76];
const _one = new THREE.Vector3(1, 1, 1);
function marqueeCanvas() {
  const [c, g] = cv(1024, 200);
  g.fillStyle = "#07000f"; g.fillRect(0, 0, 1024, 200);
  g.fillStyle = "rgba(90,40,120,0.35)"; for (let y = 6; y < 200; y += 12) for (let x = 6; x < 1024; x += 12) { g.beginPath(); g.arc(x, y, 2.2, 0, Math.PI * 2); g.fill(); }
  g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.font = "900 150px Trebuchet MS, Arial Black, sans-serif";
  const txt = "\u2605    VICTORY    \u2605    VICTORY";
  g.shadowBlur = 34; g.shadowColor = "#39ff14"; g.strokeStyle = "#39ff14"; g.lineWidth = 12; g.strokeText(txt, 512, 106);
  g.shadowBlur = 14; g.shadowColor = "#ffd700"; g.fillStyle = "#ffffff"; g.fillText(txt, 512, 106);
  return c;
}
