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
    if (T > 2 && this.fwTimer <= 0) { this.fwTimer = this.driveDone ? 0.35 : 0.8; this.burst(new THREE.Vector3((Math.random() - 0.5) * 70, 18 + Math.random() * 20, -10 - Math.random() * 25), 60); }
    if (Math.random() < 0.6) { // rising confetti
      const p = new THREE.Vector3((Math.random() - 0.5) * 58, STAGE_Y, (Math.random() - 0.5) * 30);
      this.fx.emit(p, new THREE.Vector3((Math.random() - 0.5) * 3, 8 + Math.random() * 8, (Math.random() - 0.5) * 3), new THREE.Color().setHSL(Math.random(), 1, 0.6), 0.6, 1.6, 0, 0.97, 4);
    }
    // camera: front approach view, then orbit
    const tp = new THREE.Vector3(), tl = new THREE.Vector3(0, 6, PZ);
    if (T < 3.6) { tp.set(Math.sin(T * 0.3) * 8, 9 + T * 0.4, 52 - T * 3.5); tl.set(0, 3 + T * 0.3, 12 - T * 4); }
    else { const a = (T - 3.6) * 0.28; tp.set(Math.sin(a) * 36, 10 + Math.sin(a * 0.7) * 2.5, PZ + Math.cos(a) * 34); }
    this.camPos.lerp(tp, 1 - Math.exp(-dt * 2.5)); this.camLook.lerp(tl, 1 - Math.exp(-dt * 3));
    camera.position.copy(this.camPos); camera.up.set(0, 1, 0); camera.lookAt(this.camLook);
    camera.fov = 60; camera.updateProjectionMatrix();
    this.sky.position.copy(camera.position);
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
  g.textAlign = "center"; g.textBaseline = "middle"; for (const [x, al] of [[150, "left"], [874, "right"]] as [number, CanvasTextAlign][]) { g.textAlign = al; g.font = "900 96px Trebuchet MS, sans-serif"; g.shadowBlur = 30; g.shadowColor = "#39ff14"; g.fillStyle = "#ffffff"; g.save(); g.translate(x, 150); g.rotate(-Math.PI / 2); g.fillText("VICTORY", 0, 0); g.restore(); }
  g.textAlign = "center"; g.font = "900 26px Trebuchet MS, sans-serif"; g.shadowColor = "#ff2bd6"; g.fillStyle = "#ffd700"; g.fillText("✦ CHAMPION ✦", 150, 272); g.fillText("✦ CHAMPION ✦", 874, 272);
  return c;
}
