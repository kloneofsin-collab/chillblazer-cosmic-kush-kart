import * as THREE from "three";
import type { Hero, WeaponId } from "./data";

export interface KartModel { root: THREE.Group; body: THREE.Group; wheels: THREE.Object3D[]; frontWheels: THREE.Object3D[]; flames: THREE.Mesh[]; glow: THREE.Mesh; cape?: THREE.Mesh; }

export function buildKartModel(h: Hero): KartModel {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const paint = new THREE.MeshStandardMaterial({ color: h.body, metalness: 0.55, roughness: 0.3, emissive: h.body, emissiveIntensity: 0.15 });
  const dark = new THREE.MeshStandardMaterial({ color: h.accent, metalness: 0.4, roughness: 0.5 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 1, roughness: 0.2 });
  const glowM = new THREE.MeshBasicMaterial({ color: h.glow });
  const add = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = body) => { const me = new THREE.Mesh(g, m); me.position.set(x, y, z); parent.add(me); return me; };
  // chassis (+z forward)
  add(new THREE.BoxGeometry(2.1, 0.5, 3.4), paint, 0, 0.55, 0);
  add(new THREE.BoxGeometry(1.7, 0.35, 1.2), dark, 0, 0.9, -0.5); // seat back area
  const nose = add(new THREE.CylinderGeometry(0.15, 0.75, 1.4, 4), paint, 0, 0.55, 2.2); nose.rotation.x = Math.PI / 2; nose.rotation.y = Math.PI / 4; nose.scale.set(1.4, 1, 0.6);
  add(new THREE.BoxGeometry(2.5, 0.12, 0.5), dark, 0, 0.45, 2.75); // front bumper wing
  add(new THREE.BoxGeometry(0.4, 0.06, 2.2), glowM, -0.7, 0.81, 0.6); add(new THREE.BoxGeometry(0.4, 0.06, 2.2), glowM, 0.7, 0.81, 0.6); // racing stripes
  // side pods
  add(new THREE.BoxGeometry(0.4, 0.4, 1.6), dark, -1.15, 0.55, -0.1); add(new THREE.BoxGeometry(0.4, 0.4, 1.6), dark, 1.15, 0.55, -0.1);
  // rear wing
  add(new THREE.BoxGeometry(0.12, 0.7, 0.3), dark, -0.8, 1.05, -1.55); add(new THREE.BoxGeometry(0.12, 0.7, 0.3), dark, 0.8, 1.05, -1.55);
  add(new THREE.BoxGeometry(2.4, 0.12, 0.7), paint, 0, 1.45, -1.6);
  add(new THREE.BoxGeometry(2.4, 0.05, 0.1), glowM, 0, 1.53, -1.9);
  // steering wheel
  const sw = add(new THREE.TorusGeometry(0.28, 0.05, 6, 12), dark, 0, 1.15, 0.55); sw.rotation.x = -0.9;
  // exhausts + flames
  const flames: THREE.Mesh[] = [];
  const flameM = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  for (const x of [-0.45, 0.45]) {
    const ex = add(new THREE.CylinderGeometry(0.14, 0.18, 0.6, 8), chrome, x, 0.75, -1.85); ex.rotation.x = Math.PI / 2;
    const fl = add(new THREE.ConeGeometry(0.2, 1.2, 8), flameM, x, 0.75, -2.6); fl.rotation.x = -Math.PI / 2; fl.visible = false; flames.push(fl);
  }
  // wheels
  const wheels: THREE.Object3D[] = []; const frontWheels: THREE.Object3D[] = [];
  const tyre = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
  const rimM = new THREE.MeshBasicMaterial({ color: h.glow });
  const wGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.45, 12); wGeo.rotateZ(Math.PI / 2);
  const rGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.47, 6); rGeo.rotateZ(Math.PI / 2);
  for (const [x, z, front] of [[-1.25, 1.25, 1], [1.25, 1.25, 1], [-1.3, -1.2, 0], [1.3, -1.2, 0]] as [number, number, number][]) {
    const pivot = new THREE.Group(); pivot.position.set(x, 0.5, z); body.add(pivot);
    const w = new THREE.Group(); pivot.add(w);
    const t = new THREE.Mesh(wGeo, tyre); if (!front) t.scale.set(1.15, 1.08, 1.08); w.add(t); w.add(new THREE.Mesh(rGeo, rimM));
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.7), rimM); w.add(spoke);
    wheels.push(w); if (front) frontWheels.push(pivot);
  }
  // underglow ring
  const glow = new THREE.Mesh(new THREE.RingGeometry(1.2, 2.3, 32), new THREE.MeshBasicMaterial({ color: h.glow, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = 0.08; glow.scale.set(1, 1.5, 1); root.add(glow);
  // driver
  const skin = new THREE.MeshStandardMaterial({ color: h.skin, roughness: 0.7 });
  const suit = new THREE.MeshStandardMaterial({ color: h.style === "hood" ? 0x0e3a36 : h.accent === 0x111111 ? 0x0a0a0a : h.body, roughness: 0.6, emissive: h.glow, emissiveIntensity: h.style === "hood" ? 0.25 : 0.05 });
  const hairM = new THREE.MeshStandardMaterial({ color: h.hair, roughness: 0.8 });
  const torso = add(new THREE.BoxGeometry(1.0, 0.95, 0.6), suit, 0, 1.35, -0.35);
  add(new THREE.CylinderGeometry(0.12, 0.12, 0.9, 6), suit, -0.45, 1.3, 0.1).rotation.x = 1.2; add(new THREE.CylinderGeometry(0.12, 0.12, 0.9, 6), suit, 0.45, 1.3, 0.1).rotation.x = 1.2;
  const emblem = add(new THREE.CircleGeometry(0.2, 5), glowM, 0, 1.45, -0.04); void torso; void emblem;
  const head = new THREE.Group(); head.position.set(0, 2.15, -0.3); body.add(head);
  add(new THREE.SphereGeometry(0.42, 16, 12), skin, 0, 0, 0, head);
  const eyeM = new THREE.MeshBasicMaterial({ color: 0xffffff });
  add(new THREE.SphereGeometry(0.07, 6, 6), eyeM, -0.15, 0.06, 0.38, head); add(new THREE.SphereGeometry(0.07, 6, 6), eyeM, 0.15, 0.06, 0.38, head);
  const maskM = new THREE.MeshStandardMaterial({ color: h.id === "haze" ? 0x22dd55 : 0x19c93a, emissive: 0x0a5a10, roughness: 0.4 });
  let cape: THREE.Mesh | undefined;
  switch (h.style) {
    case "mask": {
      add(new THREE.BoxGeometry(0.9, 0.18, 0.2), maskM, 0, 0.06, 0.3, head);
      const hair = add(new THREE.SphereGeometry(0.46, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), hairM, 0, 0.05, -0.04, head); hair.rotation.x = -0.25;
      add(new THREE.ConeGeometry(0.15, 0.4, 5), hairM, 0, 0.45, 0.1, head).rotation.x = 0.6; break; }
    case "beard": {
      add(new THREE.SphereGeometry(0.36, 10, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), hairM, 0, -0.08, 0.1, head).scale.set(1.15, 1.4, 1.1);
      add(new THREE.SphereGeometry(0.45, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), hairM, 0, 0.05, -0.03, head);
      const aura = add(new THREE.SphereGeometry(0.8, 12, 10), new THREE.MeshBasicMaterial({ color: 0xa6ff00, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }), 0, -0.4, 0, head); void aura;
      add(new THREE.BoxGeometry(1.4, 0.35, 0.8), dark, 0, -0.5, -0.05, head); // shoulder armor
      break; }
    case "windswept": {
      for (let k = 0; k < 5; k++) { const c = add(new THREE.ConeGeometry(0.13, 0.9, 5), hairM, -0.3 + k * 0.15, 0.25, -0.35, head); c.rotation.x = -1.9; }
      add(new THREE.SphereGeometry(0.45, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2.2), hairM, 0, 0.05, -0.03, head);
      add(new THREE.BoxGeometry(0.85, 0.14, 0.2), new THREE.MeshBasicMaterial({ color: 0xf5ff40 }), 0, 0.08, 0.32, head); // visor
      break; }
    case "cape": {
      add(new THREE.SphereGeometry(0.47, 12, 8, 0, Math.PI * 2, 0, Math.PI / 1.7), new THREE.MeshStandardMaterial({ color: 0x0a2a10, roughness: 0.4 }), 0, 0.02, 0, head);
      add(new THREE.BoxGeometry(0.8, 0.12, 0.2), new THREE.MeshBasicMaterial({ color: 0x22ff88 }), 0, 0.08, 0.34, head);
      add(new THREE.ConeGeometry(0.07, 0.35, 4), dark, -0.25, 0.48, 0, head); add(new THREE.ConeGeometry(0.07, 0.35, 4), dark, 0.25, 0.48, 0, head);
      const capeGeo = new THREE.PlaneGeometry(1.3, 1.8, 6, 8); capeGeo.translate(0, -0.9, 0);
      cape = add(capeGeo, new THREE.MeshStandardMaterial({ color: 0x062a12, side: THREE.DoubleSide, emissive: 0x033a10, roughness: 0.6 }), 0, 1.85, -0.7);
      cape.userData.base = (capeGeo.getAttribute("position") as THREE.BufferAttribute).array.slice();
      break; }
    case "hood": {
      add(new THREE.ConeGeometry(0.6, 1.1, 10, 1, true), new THREE.MeshStandardMaterial({ color: 0x0b3a36, emissive: 0x1aff99, emissiveIntensity: 0.25, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }), 0, 0.2, -0.08, head);
      (head.children[0] as THREE.Mesh).material = new THREE.MeshBasicMaterial({ color: 0x1a3a30 });
      (head.children[1] as THREE.Mesh).material = new THREE.MeshBasicMaterial({ color: 0x5dffd0 }); (head.children[2] as THREE.Mesh).material = (head.children[1] as THREE.Mesh).material;
      break; }
    case "wavy": {
      add(new THREE.BoxGeometry(0.9, 0.18, 0.2), maskM, 0, 0.06, 0.3, head);
      add(new THREE.SphereGeometry(0.47, 12, 8, 0, Math.PI * 2, 0, Math.PI / 1.9), hairM, 0, 0.04, -0.04, head);
      for (let k = 0; k < 6; k++) { const a = -1.2 + k * 0.48; const w = add(new THREE.TorusGeometry(0.16, 0.07, 5, 8, Math.PI * 1.5), hairM, Math.sin(a) * 0.42, -0.35, -0.2 + Math.cos(a) * -0.05, head); w.rotation.y = a; }
      break; }
  }
  root.traverse(o => { (o as THREE.Mesh).castShadow = false; });
  return { root, body, wheels, frontWheels, flames, glow, cape };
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
}

export function makeKart(h: Hero, idx: number, isPlayer: boolean): Kart {
  const model = buildKartModel(h);
  return {
    hero: h, isPlayer, model, idx, s: 0, d: 0, yaw: 0, speed: 0, vy: 0, hop: 0,
    maxSpeed: 40 + h.speed * 3.2, accel: 13 + h.accel * 3.2, turn: 1.25 + h.handling * 0.22,
    steer: 0, drifting: false, driftDir: 0, driftTime: 0, boost: 0, spin: 0, spinAngle: 0,
    sticky: 0, hazed: 0, blind: 0, swerve: 0, invuln: 0,
    item: null, rolling: 0, useTimer: 0, jointTimer: 0, jointEmit: 0,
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
