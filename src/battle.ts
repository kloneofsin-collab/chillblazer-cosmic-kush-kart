import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { HEROES, WEAPONS, weaponInfo, type Hero, type WeaponId } from "./data";
import { CLASSES } from "./tracks";
import { makeKart, type Kart, type Particles } from "./kart";
import { BattleArena, BATTLE_ARENAS, buildArenaMinimapBase, DECK_Y } from "./battle-arenas";
import { leafCanvas } from "./track";
import { sfx, engine } from "./audio";

export const BATTLE_DURATION = 120; // 2:00 countdown
const BALLOON_COUNT = 3;
/** items that can appear in the Battle item roulette (420 Ultimate & Pipe Torpedo are banned in Battle Mode) */
const BATTLE_ROULETTE: WeaponId[] = ["dabs", "joint", "bomb", "bazooka", "paper", "indica", "roach", "sativa"];
const ITEM_RESPAWN = 4.5;
const INVULN_TIME = 2.2;
const ULT_TIME = 5.5;
const SURGE_TIME = 3.2;
const BLAZE_TIME = 4.0;
const PULSE_R = 22;

export interface BattleKart extends Kart {
  x: number;
  z: number;
  balloons: number;
  kos: number;
  eliminated: boolean;
  elimOrder: number;
  balloonRig: THREE.Group;
  balloonMeshes: THREE.Group[];
  aiTimer: number;
  aiGoalX: number;
  aiGoalZ: number;
  aiAvoid: number;
  smokeTrail: number;
  airborne: boolean;
}

interface ArenaHazard {
  kind: "dab" | "smoke";
  x: number;
  z: number;
  y: number;
  r: number;
  life: number;
  age: number;
  owner: BattleKart;
  mesh: THREE.Object3D;
}

interface ArenaProj {
  kind: "bomb" | "rocket" | "torpedo" | "roach";
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  speed: number;
  life: number;
  bounces: number;
  owner: BattleKart;
  target?: BattleKart;
  mesh: THREE.Object3D;
}

interface ArenaBlast {
  mesh: THREE.Mesh;
  ring: THREE.Mesh;
  t: number;
  max: number;
}

interface ArenaPulse {
  owner: BattleKart;
  x: number;
  z: number;
  y: number;
  t: number;
  hit: Set<BattleKart>;
  ring: THREE.Mesh;
  dome: THREE.Mesh;
}

export interface BattleRanking {
  hero: Hero;
  isPlayer: boolean;
  balloons: number;
  kos: number;
  eliminated: boolean;
  elimOrder: number;
}

export interface BattleCallbacks {
  setItemHud: (id: WeaponId | null, rolling: boolean) => void;
  showBanner: (msg: string, dur?: number) => void;
  showGoo: () => void;
  showPapers: () => void;
  onFinish: (rankings: BattleRanking[]) => void;
}

const BALLOON_COLORS = [0x39ff14, 0xff2bd6, 0x00f0ff];
const goldMat = new THREE.MeshStandardMaterial({
  color: 0xffb020, metalness: 0.4, roughness: 0.1,
  emissive: 0xaa5500, emissiveIntensity: 0.6, transparent: true, opacity: 0.92,
});

let sharedLeafTex: THREE.CanvasTexture | null = null;
function getLeafTex() {
  if (!sharedLeafTex) {
    sharedLeafTex = new THREE.CanvasTexture(leafCanvas());
    sharedLeafTex.colorSpace = THREE.SRGBColorSpace;
  }
  return sharedLeafTex;
}

/** One serrated leaflet: pointed tip, bulging middle, narrow base, saw-tooth edges. */
function leafletShape(len: number, wid: number): THREE.Shape {
  const sh = new THREE.Shape();
  const side = (sign: number) => {
    const pts: [number, number][] = [];
    const N = 26;
    for (let i = 0; i <= N; i++) {
      const t = i / N; // 0 base -> 1 tip
      const prof = Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.04)), 0.75) * (1 - t * 0.15);
      const tooth = 1;
      pts.push([sign * wid * prof * tooth, t * len]);
    }
    return pts;
  };
  const L = side(1), R = side(-1);
  sh.moveTo(0, 0);
  for (const [x, y] of L) sh.lineTo(x, y);
  sh.lineTo(0, len);
  for (const [x, y] of R.reverse()) sh.lineTo(x, y);
  sh.lineTo(0, 0);
  return sh;
}
const LEAFLETS = [
  { a: 0, len: 1.45, w: 0.27 },
  { a: 0.5, len: 1.28, w: 0.25 }, { a: -0.5, len: 1.28, w: 0.25 },
  { a: 1.02, len: 1.0, w: 0.23 }, { a: -1.02, len: 1.0, w: 0.23 },
  { a: 1.55, len: 0.68, w: 0.2 }, { a: -1.55, len: 0.68, w: 0.2 },
];
let leafBalloonGeo: THREE.BufferGeometry | null = null;
let veinGeo: THREE.BufferGeometry | null = null;
function getLeafBalloonGeo() {
  if (!leafBalloonGeo) {
    const parts: THREE.BufferGeometry[] = [];
    const veins: number[] = [];
    for (const f of LEAFLETS) {
      const g = new THREE.ExtrudeGeometry(leafletShape(f.len, f.w), { depth: 0.12, bevelEnabled: true, bevelThickness: 0.17, bevelSize: 0.04, bevelSegments: 5, curveSegments: 8 });
      g.translate(0, 0, 0); // stem (leaflet base) at the origin = the knot
      g.rotateZ(-f.a);
      parts.push(g.index ? g.toNonIndexed() : g);
      const sx = Math.sin(f.a), cy = Math.cos(f.a);
      veins.push(sx * 0.1, 0.12 + cy * 0.1, 0.24, sx * f.len * 0.9, 0.12 + cy * f.len * 0.9, 0.24);
    }
    leafBalloonGeo = mergeGeometries(parts, false)!;
    leafBalloonGeo.computeVertexNormals();
    veinGeo = new THREE.BufferGeometry();
    veinGeo.setAttribute("position", new THREE.Float32BufferAttribute(veins, 3));
  }
  return leafBalloonGeo;
}

const LEAF_BALLOON_SCALE = 0.36; // ~0.6 m tall weed-leaf balloon (about helmet size)
/** Anchor on the back of the seat where all 3 strings tie on (body-local; +Z is behind the kart). */
const BALLOON_ANCHOR = new THREE.Vector3(0, 0.9, 1.15);
/** Knot positions of the 3 balloons, fanned side-by-side above the driver's head (body-local). */
const BALLOON_KNOTS = [
  new THREE.Vector3(0, 2.8, 1.1),
  new THREE.Vector3(-0.68, 2.45, 0.95),
  new THREE.Vector3(0.68, 2.45, 0.95),
];
const BALLOON_TILT = [0, 0.16, -0.16];

function balloonStringCurve(knot: THREE.Vector3) {
  const mid = knot.clone().multiplyScalar(0.5);
  mid.x += Math.sign(knot.x) * 0.08;
  mid.z += 0.06;
  return new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), mid, knot.clone());
}

function makeBalloonGroup(colHex: number, slot = 0): THREE.Group {
  const g = new THREE.Group();
  const knot = BALLOON_KNOTS[slot % 3].clone().sub(BALLOON_ANCHOR);

  // Thin white curved tether string from the seat anchor up to the knot
  const stringMesh = new THREE.Mesh(
    new THREE.TubeGeometry(balloonStringCurve(knot), 12, 0.014, 4, false),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })
  );
  g.add(stringMesh);

  // Everything that bobs: the leaf balloon + its knot, pivoting around the seat anchor
  const bob = new THREE.Group();
  g.add(bob);

  // Sleek glossy foil / mylar green weed-leaf balloon (thin, puffy bevel)
  const leafMat = new THREE.MeshPhysicalMaterial({
    color: 0x3fe01c, emissive: 0x1d8a0c, emissiveIntensity: 0.35,
    roughness: 0.16, metalness: 0.35, clearcoat: 1.0, clearcoatRoughness: 0.05,
  });
  const leaf = new THREE.Mesh(getLeafBalloonGeo(), leafMat);
  leaf.scale.setScalar(LEAF_BALLOON_SCALE);
  leaf.rotation.z = BALLOON_TILT[slot % 3];
  leaf.position.copy(knot);
  bob.add(leaf);

  // faint leaflet veins
  const veins = new THREE.LineSegments(veinGeo!, new THREE.LineBasicMaterial({ color: 0x0b5a06, transparent: true, opacity: 0.6 }));
  veins.scale.copy(leaf.scale);
  veins.rotation.copy(leaf.rotation);
  veins.position.copy(leaf.position);
  bob.add(veins);

  // tiny neat tied knot at the bottom stem, lightly tinted with the kart's hero color
  const knotMesh = new THREE.Mesh(
    new THREE.ConeGeometry(0.045, 0.08, 7),
    new THREE.MeshPhysicalMaterial({ color: new THREE.Color(0x3fe01c).lerp(new THREE.Color(colHex), 0.35), roughness: 0.2, metalness: 0.3, clearcoat: 1 })
  );
  knotMesh.rotation.x = Math.PI;
  knotMesh.position.copy(knot).add(new THREE.Vector3(0, -0.035, 0));
  bob.add(knotMesh);

  g.userData.color = 0x3fe01c;
  g.userData.slot = slot;
  g.userData.bob = bob;
  g.userData.string = stringMesh;
  g.userData.knot = knot;
  return g;
}

function makeGiantBlunt(): THREE.Group {
  const g = new THREE.Group();
  const spin = new THREE.Group();
  g.add(spin);
  const wrap = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 0.95, 7.2, 16),
    new THREE.MeshStandardMaterial({ color: 0x6e4722, roughness: 0.85 })
  );
  wrap.rotation.x = Math.PI / 2;
  spin.add(wrap);
  const tip = new THREE.Mesh(
    new THREE.SphereGeometry(1.16, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xff5500 })
  );
  tip.position.z = 3.55;
  spin.add(tip);
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(1.5, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffaa00, transparent: true, opacity: 0.45 })
  );
  glow.position.z = 3.7;
  spin.add(glow);
  g.userData.spin = spin;
  g.userData.glow = glow;
  return g;
}

function freeObj(o: THREE.Object3D) {
  o.removeFromParent();
  o.traverse(c => {
    const m = c as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => {
      if (x !== goldMat) x.dispose();
    });
  });
}

export class BattleMatch {
  arena: BattleArena;
  arenaIdx: number;
  classIdx: number;
  scene: THREE.Scene;
  fx: Particles;
  smokeFx: Particles;
  cb: BattleCallbacks;

  karts: BattleKart[] = [];
  player!: BattleKart;
  hazards: ArenaHazard[] = [];
  projs: ArenaProj[] = [];
  blasts: ArenaBlast[] = [];
  pulses: ArenaPulse[] = [];

  timeLeft = BATTLE_DURATION;
  elapsed = 0;
  elimCounter = 0;
  finished = false;
  finishDelay = -1;
  shake = 0;
  rollTick = 0;

  camPos = new THREE.Vector3();
  camLook = new THREE.Vector3();
  camRoll = 0;
  camFov = 70;

  mmBase: HTMLCanvasElement;
  mmMeta: { scale: number; cx: number; cz: number };

  constructor(
    arenaIdx: number,
    heroIdx: number,
    classIdx: number,
    scene: THREE.Scene,
    aniso: number,
    fx: Particles,
    smokeFx: Particles,
    cb: BattleCallbacks
  ) {
    this.arenaIdx = arenaIdx;
    this.classIdx = 0; // Battle Mode always runs at 50cc (requested by Philip)
    this.scene = scene;
    this.fx = fx;
    this.smokeFx = smokeFx;
    this.cb = cb;

    const def = BATTLE_ARENAS[arenaIdx];
    this.arena = new BattleArena(def);
    this.arena.build(scene, aniso);

    this.mmBase = document.createElement("canvas");
    this.mmBase.width = this.mmBase.height = 300;
    this.mmMeta = buildArenaMinimapBase(this.mmBase, def);

    const order = [heroIdx, ...HEROES.map((_, i) => i).filter(i => i !== heroIdx)];
    const cls = CLASSES[0]; // Battle Mode is locked to 50cc

    order.forEach((hi, n) => {
      const sp = def.spawns[n % def.spawns.length];
      const baseKart = makeKart(HEROES[hi], n, n === 0);
      baseKart.maxSpeed *= cls.speed * 0.88; // tighter arena pacing
      baseKart.accel *= cls.accel * 1.15;
      baseKart.turn *= cls.turn * 1.25;
      if (!baseKart.isPlayer) {
        const diff = cls.aiSkill[0] + Math.random() * (cls.aiSkill[1] - cls.aiSkill[0]);
        baseKart.maxSpeed *= diff;
      }

      const rig = new THREE.Group();
      rig.position.copy(BALLOON_ANCHOR);
      baseKart.model.body.add(rig);

      const balloonMeshes: THREE.Group[] = [];
      for (let b = 0; b < BALLOON_COUNT; b++) {
        const col = b === 0 ? HEROES[hi].glow : BALLOON_COLORS[b % BALLOON_COLORS.length];
        const bg = makeBalloonGroup(col, b);
        rig.add(bg);
        balloonMeshes.push(bg);
      }

      const bk: BattleKart = Object.assign(baseKart, {
        x: sp.x,
        z: sp.z,
        yaw: sp.yaw,
        balloons: BALLOON_COUNT,
        kos: 0,
        eliminated: false,
        elimOrder: 0,
        balloonRig: rig,
        balloonMeshes,
        aiTimer: 0.4 + Math.random() * 0.8,
        aiGoalX: 0,
        aiGoalZ: 0,
        aiAvoid: 0,
        smokeTrail: 0,
        airborne: false,
        ult: 0, ultMesh: null, blazed: 0, blazeAura: null, steerHist: [], surge: 0, scorch: 0, scorchMesh: null,
      });

      scene.add(bk.model.root);
      this.karts.push(bk);
    });

    this.player = this.karts[0];
    for (const k of this.karts) this.syncKartTransform(k, 0);
  }

  get aliveCount() {
    return this.karts.filter(k => !k.eliminated).length;
  }

  get lockedOnPlayer() {
    return this.projs.some(p => p.kind === "torpedo" && p.target === this.player);
  }

  rollBattleItem(k: BattleKart): WeaponId {
    // Battle Mode ban: 420 Ultimate and Pipe Torpedo never roll here (they stay available in Race Mode).
    void k;
    const weights: [WeaponId, number][] = [
      ["bazooka", 22],
      ["bomb", 20],
      ["roach", 18],
      ["indica", 14],
      ["dabs", 12],
      ["joint", 10],
      ["sativa", 12],
      ["paper", 8],
    ];
    let r = Math.random() * weights.reduce((a, b) => a + b[1], 0);
    for (const [id, w] of weights) {
      r -= w;
      if (r <= 0) return id;
    }
    return "bazooka";
  }

  nearestRival(from: BattleKart): BattleKart | undefined {
    let best: BattleKart | undefined;
    let bestD2 = Infinity;
    for (const o of this.karts) {
      if (o === from || o.eliminated) continue;
      const d2 = (o.x - from.x) ** 2 + (o.z - from.z) ** 2;
      if (d2 < bestD2) { bestD2 = d2; best = o; }
    }
    return best;
  }

  useItem(k: BattleKart) {
    const id = k.item;
    if (!id || k.eliminated) return;
    if ((id as string) === "420" || (id as string) === "torpedo") { k.item = null; if (k.isPlayer) this.cb.setItemHud(null, false); return; }
    k.item = null;
    if (k.isPlayer) this.cb.setItemHud(null, false);
    const fxX = Math.sin(k.yaw), fxZ = -Math.cos(k.yaw);
    const near = k.isPlayer || Math.hypot(k.x - this.player.x, k.z - this.player.z) < 60;

    switch (id) {
      case "dabs": {
        for (const dist of [4.2, 7.6]) {
          const hx = k.x - fxX * dist + (Math.random() - 0.5) * 2.2;
          const hz = k.z - fxZ * dist + (Math.random() - 0.5) * 2.2;
          const r = dist < 5 ? 2.8 : 2.1;
          const g = new THREE.Group();
          const pud = new THREE.Mesh(new THREE.CircleGeometry(r, 18), goldMat);
          pud.rotation.x = -Math.PI / 2;
          g.add(pud);
          g.position.set(hx, k.jumpY + 0.1, hz);
          this.scene.add(g);
          this.hazards.push({ kind: "dab", x: hx, z: hz, y: k.jumpY, r, life: 24, age: 0, owner: k, mesh: g });
        }
        if (near) sfx.drop();
        break;
      }
      case "joint": {
        k.smokeTrail = 3.8;
        if (near) sfx.smoke();
        break;
      }
      case "bomb": {
        const g = new THREE.Group();
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 1.9, 10), new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.8 }));
        cyl.rotation.x = Math.PI / 2;
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.44, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff4500 }));
        tip.position.z = 0.95;
        g.add(cyl, tip);
        const sx = k.x + fxX * 3.0, sz = k.z + fxZ * 3.0;
        g.position.set(sx, k.jumpY + 1.5, sz);
        this.scene.add(g);
        const spd = Math.max(k.speed + 24, 46);
        this.projs.push({
          kind: "bomb", x: sx, y: k.jumpY + 1.5, z: sz, vx: fxX * spd, vy: 9.5, vz: fxZ * spd,
          speed: spd, life: 3.6, bounces: 3, owner: k, mesh: g,
        });
        if (near) sfx.fire();
        break;
      }
      case "bazooka": {
        const g = new THREE.Group();
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 2.2, 10), new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x11aa00, emissiveIntensity: 0.7 }));
        tube.rotation.x = Math.PI / 2;
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 10), new THREE.MeshBasicMaterial({ color: 0x00f0ff }));
        cone.rotation.x = Math.PI / 2; cone.position.z = 1.4;
        g.add(tube, cone);
        const sx = k.x + fxX * 3.2, sz = k.z + fxZ * 3.2;
        g.position.set(sx, k.jumpY + 1.1, sz);
        this.scene.add(g);
        const spd = Math.max(k.speed + 44, 72);
        this.projs.push({
          kind: "rocket", x: sx, y: k.jumpY + 1.1, z: sz, vx: fxX * spd, vy: 0, vz: fxZ * spd,
          speed: spd, life: 3.4, bounces: 1, owner: k, mesh: g,
        });
        if (near) sfx.fire();
        break;
      }
      case "torpedo": {
        const tgt = this.nearestRival(k);
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 2.3, 10), new THREE.MeshStandardMaterial({ color: 0xb026ff, emissive: 0x8800ff, emissiveIntensity: 0.85 }));
        body.rotation.x = Math.PI / 2;
        const nose = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff2bd6 }));
        nose.position.z = 1.2;
        g.add(body, nose);
        const sx = k.x + fxX * 3.2, sz = k.z + fxZ * 3.2;
        g.position.set(sx, k.jumpY + 1.2, sz);
        this.scene.add(g);
        const spd = 62;
        this.projs.push({
          kind: "torpedo", x: sx, y: k.jumpY + 1.2, z: sz, vx: fxX * spd, vy: 0, vz: fxZ * spd,
          speed: spd, life: 5.5, bounces: 0, owner: k, target: tgt, mesh: g,
        });
        if (near) sfx.fire();
        if (tgt?.isPlayer) sfx.lock();
        break;
      }
      case "roach": {
        const tgt = this.nearestRival(k);
        const g = new THREE.Group();
        const spin = new THREE.Group();
        g.add(spin);
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.36, 2.2, 10), new THREE.MeshStandardMaterial({ color: 0xf6f6f6, emissive: 0xcccccc, emissiveIntensity: 0.35 }));
        cyl.rotation.x = Math.PI / 2;
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff5500 }));
        tip.position.z = 1.1;
        spin.add(cyl, tip);
        g.userData.spin = spin;
        const sx = k.x + fxX * 3.0, sz = k.z + fxZ * 3.0;
        g.position.set(sx, k.jumpY + 1.1, sz);
        this.scene.add(g);
        const spd = 68;
        this.projs.push({
          kind: "roach", x: sx, y: k.jumpY + 1.1, z: sz, vx: fxX * spd, vy: 0, vz: fxZ * spd,
          speed: spd, life: 4.5, bounces: 0, owner: k, target: tgt, mesh: g,
        });
        if (near) sfx.roach();
        break;
      }
      case "indica": {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.7, 1.0, 32),
          new THREE.MeshBasicMaterial({ color: 0xb026ff, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(k.x, k.jumpY + 0.35, k.z);
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0xd84bff, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
        );
        dome.position.set(k.x, k.jumpY + 0.1, k.z);
        this.scene.add(ring, dome);
        this.pulses.push({ owner: k, x: k.x, z: k.z, y: k.jumpY, t: 0, hit: new Set([k]), ring, dome });
        if (near) sfx.pulse();
        if (k.isPlayer) this.shake = Math.max(this.shake, 0.6);
        break;
      }
      case "paper": {
        for (const o of this.karts) {
          if (o === k || o.eliminated) continue;
          o.blind = 3.5;
          if (o.isPlayer) this.cb.showPapers();
        }
        if (near) sfx.paper();
        break;
      }
      case "sativa": {
        k.surge = SURGE_TIME;
        k.boost = Math.max(k.boost, SURGE_TIME);
        k.speed = Math.max(k.speed, k.maxSpeed * 1.38);
        if (near) sfx.surge();
        if (k.isPlayer) this.cb.showBanner("⚡ SATIVA SURGE!", 1.8);
        break;
      }
      case "420": {
        k.ult = ULT_TIME;
        k.invuln = Math.max(k.invuln, ULT_TIME + 0.6);
        if (!k.ultMesh) {
          k.ultMesh = makeGiantBlunt();
          this.scene.add(k.ultMesh);
        }
        if (near) sfx.roar();
        if (k.isPlayer) this.cb.showBanner("🔥 420 GIANT BLUNT! RAM RIVALS!", 2.4);
        break;
      }
    }
  }

  /** Pop 1 balloon on victim, credit attacker with +1 KO/Hit, eliminate if 0 balloons left. */
  damageKart(victim: BattleKart, attacker?: BattleKart, label?: string): boolean {
    if (this.finished || victim.eliminated || victim.invuln > 0 || victim.ult > 0) return false;

    victim.balloons = Math.max(0, victim.balloons - 1);
    victim.invuln = INVULN_TIME;
    victim.spin = 1.05;
    victim.speed *= 0.35;

    // Pop one visual balloon with colorful burst particles
    const popped = victim.balloonMeshes.pop();
    if (popped) {
      const wp = new THREE.Vector3();
      popped.getWorldPosition(wp);
      wp.y += 1.2;
      const col = new THREE.Color((popped.userData.color as number) ?? 0x39ff14);
      for (let i = 0; i < 26; i++) {
        this.fx.emit(wp, new THREE.Vector3().randomDirection().multiplyScalar(6 + Math.random() * 10), i % 3 === 0 ? new THREE.Color(0xffffff) : col, 0.75, 0.65, 0.4, 0.92, 6);
      }
      freeObj(popped);
    }

    sfx.pop();

    if (attacker && attacker !== victim) {
      attacker.kos++;
    }

    if (victim.balloons <= 0) {
      victim.eliminated = true;
      victim.elimOrder = ++this.elimCounter;
      victim.model.root.visible = false;
      if (victim.ultMesh) { freeObj(victim.ultMesh); victim.ultMesh = null; }
      const p = new THREE.Vector3(victim.x, 1.4, victim.z);
      for (let i = 0; i < 36; i++) {
        this.smokeFx.emit(p, new THREE.Vector3().randomDirection().multiplyScalar(5 + Math.random() * 8), new THREE.Color(0xdddddd), 1.8, 1.2, 1.5, 0.94, -1);
      }
      sfx.elim();
      if (victim.isPlayer) {
        this.shake = Math.max(this.shake, 1.4);
        this.cb.showBanner("💀 ELIMINATED!", 2.6);
        this.endBattle("eliminated");
      } else if (attacker?.isPlayer) {
        this.shake = Math.max(this.shake, 0.8);
        this.cb.showBanner("💀 KO'D " + victim.hero.name.toUpperCase() + "! (+1)", 2.0);
      } else {
        this.cb.showBanner("💀 " + victim.hero.name.toUpperCase() + " OUT!", 1.5);
      }
    } else {
      if (victim.isPlayer) {
        this.shake = Math.max(this.shake, 1.0);
        this.cb.showBanner(label ? "💥 " + label + " (-1 🎈)" : "💥 BALLOON POPPED!", 1.8);
      } else if (attacker?.isPlayer) {
        this.shake = Math.max(this.shake, 0.45);
        this.cb.showBanner("🎈 POPPED " + victim.hero.name.toUpperCase() + "! (+1)", 1.6);
      }
    }

    // Check Last Kart Standing
    if (!this.finished && this.aliveCount <= 1) {
      this.endBattle("last_standing");
    }
    return true;
  }

  explode(x: number, z: number, radius: number, owner: BattleKart, direct?: BattleKart, y?: number) {
    const ey = y ?? this.arena.getArenaFloorY(x, z, owner.jumpY);
    const pos = new THREE.Vector3(x, ey + 1.2, z);
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: 0x39ff14, transparent: true, opacity: 0.85 }));
    sphere.position.copy(pos);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 1.0, 28), new THREE.MeshBasicMaterial({ color: 0xffd700, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, ey + 0.25, z);
    this.scene.add(sphere, ring);
    this.blasts.push({ mesh: sphere, ring, t: 0, max: radius });
    for (let i = 0; i < 24; i++) {
      this.fx.emit(pos, new THREE.Vector3().randomDirection().multiplyScalar(8 + Math.random() * 10), new THREE.Color(i % 2 ? 0x39ff14 : 0xff7a00), 0.9, 0.65, 0.8, 0.93, 8);
    }
    const near = owner.isPlayer || Math.hypot(x - this.player.x, z - this.player.z) < 65;
    if (near) sfx.boom();

    for (const k of this.karts) {
      if (k.eliminated || k === owner) continue;
      const dist = Math.hypot(k.x - x, k.z - z);
      if ((k === direct || dist <= radius + 1.6) && Math.abs(k.jumpY - ey) < 3.6) {
        this.damageKart(k, owner, "BLASTED!");
      }
    }
  }

  getRankings(): BattleRanking[] {
    return [...this.karts]
      .sort((a, b) => {
        if (a.eliminated !== b.eliminated) return a.eliminated ? 1 : -1;
        if (!a.eliminated) {
          if (b.balloons !== a.balloons) return b.balloons - a.balloons;
          return b.kos - a.kos;
        }
        // Both eliminated: higher elimOrder survived longer!
        if (b.elimOrder !== a.elimOrder) return b.elimOrder - a.elimOrder;
        return b.kos - a.kos;
      })
      .map(k => ({
        hero: k.hero,
        isPlayer: k.isPlayer,
        balloons: k.balloons,
        kos: k.kos,
        eliminated: k.eliminated,
        elimOrder: k.elimOrder,
      }));
  }

  endBattle(reason: "last_standing" | "time_up" | "eliminated") {
    if (this.finished) return;
    this.finished = true;
    this.finishDelay = 2.4;
    const ranks = this.getRankings();
    const myRank = ranks.findIndex(r => r.isPlayer);
    if (myRank === 0) {
      sfx.win();
      this.cb.showBanner("🏆 BATTLE CHAMPION! 🏆", 3.0);
    } else if (reason === "time_up") {
      if (myRank <= 2) sfx.lap(); else sfx.lose();
      this.cb.showBanner("⏱ TIME UP! #" + (myRank + 1), 3.0);
    } else {
      sfx.lose();
    }
  }

  update(
    dt: number,
    racing: boolean,
    input: { gas: boolean; brake: boolean; left: boolean; right: boolean; drift: boolean; fire: boolean }
  ) {
    this.elapsed += dt;
    this.arena.update(this.elapsed, dt);

    if (racing && !this.finished) {
      this.timeLeft = Math.max(0, this.timeLeft - dt);
      if (this.timeLeft <= 0) {
        this.endBattle("time_up");
      }
    }

    const steps = dt > 1 / 45 ? 2 : 1;
    const h = dt / steps;
    for (let s = 0; s < steps; s++) {
      for (const k of this.karts) {
        if (!k.eliminated) this.updateKart(k, h, racing && !this.finished, input);
      }
      this.collideKarts();
    }

    this.updateHazards(dt);
    this.updateProjectiles(dt);
    this.updatePulses(dt);
    this.updateBlasts(dt);

    for (const k of this.karts) {
      if (!k.eliminated) this.syncKartTransform(k, this.elapsed);
    }

    if (this.finishDelay > 0) {
      this.finishDelay -= dt;
      if (this.finishDelay <= 0) {
        this.cb.onFinish(this.getRankings());
      }
    }

    engine(
      this.player.eliminated ? 0 : Math.min(1, Math.abs(this.player.speed) / 55),
      racing && !this.finished && !this.player.eliminated,
      this.player.surge > 0 ? 1.45 : this.player.ult > 0 ? 1.25 : 1
    );
  }

  private updateKart(
    k: BattleKart,
    dt: number,
    active: boolean,
    input: { gas: boolean; brake: boolean; left: boolean; right: boolean; drift: boolean; fire: boolean }
  ) {
    if (k.invuln > 0) k.invuln = Math.max(0, k.invuln - dt);
    if (k.boost > 0) k.boost = Math.max(0, k.boost - dt);
    if (k.surge > 0) k.surge = Math.max(0, k.surge - dt);
    if (k.sticky > 0) k.sticky = Math.max(0, k.sticky - dt);
    if (k.hazed > 0) k.hazed = Math.max(0, k.hazed - dt);
    if (k.blind > 0) k.blind = Math.max(0, k.blind - dt);
    if (k.blazed > 0) k.blazed = Math.max(0, k.blazed - dt);
    if (k.jumpCd > 0) k.jumpCd = Math.max(0, k.jumpCd - dt);

    if (k.ult > 0) {
      k.ult = Math.max(0, k.ult - dt);
      if (k.ult <= 0 && k.ultMesh) { freeObj(k.ultMesh); k.ultMesh = null; }
    }

    let gas = 0, brake = 0, steerIn = 0, wantDrift = false, wantFire = false;

    if (!active) {
      k.speed *= Math.pow(0.2, dt);
    } else if (k.isPlayer) {
      gas = input.gas ? 1 : 0;
      brake = input.brake ? 1 : 0;
      steerIn = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      if (k.blazed > 0) steerIn = -steerIn;
      wantDrift = input.drift;
      wantFire = input.fire;
    } else {
      // Smart Combat AI
      const ai = this.computeAI(k, dt);
      gas = ai.gas;
      steerIn = ai.steer;
      wantDrift = ai.drift;
      wantFire = ai.fire;
    }

    if (k.ult > 0) {
      gas = 1;
      k.speed = Math.max(k.speed, k.maxSpeed * 1.35);
    }

    // Spinout
    if (k.spin > 0) {
      k.spin = Math.max(0, k.spin - dt);
      k.spinAngle += dt * 13;
      gas = 0;
      steerIn = 0;
    }

    // Drift & mini-turbo
    if (wantDrift && Math.abs(steerIn) > 0.2 && k.speed > 18 && !k.airborne && k.spin <= 0) {
      if (!k.drifting) { k.drifting = true; k.driftDir = Math.sign(steerIn); k.driftTime = 0; }
      k.driftTime += dt;
    } else if (k.drifting) {
      if (k.driftTime > 0.75) {
        k.boost = Math.max(k.boost, k.driftTime > 1.5 ? 1.1 : 0.6);
        if (k.isPlayer) sfx.boost();
      }
      k.drifting = false;
      k.driftTime = 0;
    }

    // Speed integration
    const topMult = (k.ult > 0 ? 1.38 : k.surge > 0 ? 1.32 : k.boost > 0 ? 1.24 : 1.0)
      * (k.sticky > 0 ? 0.55 : 1) * (k.hazed > 0 ? 0.68 : 1);
    const maxV = k.maxSpeed * topMult;

    if (gas > 0) {
      k.speed += k.accel * 1.25 * dt * (k.boost > 0 ? 1.5 : 1);
      if (k.speed > maxV) k.speed = THREE.MathUtils.lerp(k.speed, maxV, Math.min(1, dt * 4));
    } else if (brake > 0) {
      k.speed -= k.accel * 1.7 * dt;
      if (k.speed < -14) k.speed = -14;
    } else {
      k.speed *= Math.pow(0.28, dt);
      if (Math.abs(k.speed) < 0.2) k.speed = 0;
    }

    // Steering
    k.steer += (steerIn - k.steer) * Math.min(1, dt * 10);
    const turnScale = k.drifting ? 1.35 : 1.0;
    const spdFactor = Math.min(1, Math.abs(k.speed) / 14) * (k.speed >= 0 ? 1 : -1);
    k.yaw += k.steer * k.turn * 1.1 * turnScale * spdFactor * dt;

    // Move in world XZ
    const fx = Math.sin(k.yaw), fz = -Math.cos(k.yaw);
    k.x += fx * k.speed * dt;
    k.z += fz * k.speed * dt;

    // Perimeter & pillar collision
    const wallHit = this.arena.clampToArena(k.x, k.z, 2.0);
    k.x = wallHit.x; k.z = wallHit.z;
    if (wallHit.hit) {
      const dot = fx * wallHit.nx + fz * wallHit.nz;
      if (dot < 0) {
        // Deflect yaw gently along wall & damp speed slightly
        k.speed *= 0.82;
        const rx = fx - 1.35 * dot * wallHit.nx;
        const rz = fz - 1.35 * dot * wallHit.nz;
        k.yaw = Math.atan2(rx, -rz);
        if (k.isPlayer && Math.abs(dot) > 0.35) sfx.bump();
      }
    }

    const blkHit = this.arena.resolveBlocks(k.x, k.z, 2.0, k.jumpY);
    k.x = blkHit.x; k.z = blkHit.z;
    if (blkHit.hit) {
      const dot = fx * blkHit.nx + fz * blkHit.nz;
      if (dot < 0) {
        k.speed *= 0.78;
        const rx = fx - 1.4 * dot * blkHit.nx;
        const rz = fz - 1.4 * dot * blkHit.nz;
        k.yaw = Math.atan2(rx, -rz);
        if (k.isPlayer && Math.abs(dot) > 0.3) sfx.bump();
      }
    }

    const rampHit = this.arena.resolveRampSolids(k.x, k.z, 2.0, k.jumpY);
    k.x = rampHit.x; k.z = rampHit.z;
    if (rampHit.hit) {
      const dot = fx * rampHit.nx + fz * rampHit.nz;
      if (dot < 0) {
        k.speed *= 0.78;
        const rx = fx - 1.4 * dot * rampHit.nx;
        const rz = fz - 1.4 * dot * rampHit.nz;
        k.yaw = Math.atan2(rx, -rz);
        if (k.isPlayer && Math.abs(dot) > 0.3) sfx.bump();
      }
    }

    const railHit = this.arena.resolveBridgeRails(k.x, k.z, 2.0, k.jumpY);
    k.x = railHit.x; k.z = railHit.z;
    if (railHit.hit) {
      const dot = fx * railHit.nx + fz * railHit.nz;
      if (dot < 0) {
        k.speed *= 0.86;
        const rx = fx - 1.3 * dot * railHit.nx;
        const rz = fz - 1.3 * dot * railHit.nz;
        k.yaw = Math.atan2(rx, -rz);
        if (k.isPlayer && Math.abs(dot) > 0.35) sfx.bump();
      }
    }

    const pilHit = this.arena.resolvePillars(k.x, k.z, 2.0, k.jumpY);
    k.x = pilHit.x; k.z = pilHit.z;
    if (pilHit.hit) {
      const dot = fx * pilHit.nx + fz * pilHit.nz;
      if (dot < 0) {
        k.speed *= 0.78;
        const rx = fx - 1.4 * dot * pilHit.nx;
        const rz = fz - 1.4 * dot * pilHit.nz;
        k.yaw = Math.atan2(rx, -rz);
        if (k.isPlayer && Math.abs(dot) > 0.3) sfx.bump();
      }
    }

    // Height-aware floor support: Level 1 ground, jump ramps, drive-up ramps, Level 2 decks (drive-under aware)
    const support = this.arena.getArenaFloorY(k.x, k.z, k.jumpY);
    const jr = this.arena.sampleRamp(k.x, k.z, fx, fz);
    if (k.airborne) {
      k.jumpVy -= 34 * dt;
      k.jumpY += k.jumpVy * dt;
      k.jumpPitch = THREE.MathUtils.clamp(-k.jumpVy * 0.025, -0.45, 0.35);
      const land = this.arena.getArenaFloorY(k.x, k.z, k.jumpY);
      if (k.jumpVy <= 0 && k.jumpY <= land + 0.02) {
        k.jumpY = land;
        k.jumpVy = 0;
        k.jumpPitch = 0;
        k.airborne = false;
        k.boost = Math.max(k.boost, 0.55); // landing mini-boost!
        if (k.isPlayer) sfx.land();
      }
    } else if (k.jumpY > support + 0.3) {
      // drove or was knocked off an open deck edge: fall under gravity
      k.airborne = true;
      k.jumpVy = Math.min(k.jumpVy, 0);
    } else {
      const prevY = k.jumpY;
      k.jumpY = support;
      const slope = dt > 0 ? (support - prevY) / Math.max(0.001, Math.abs(k.speed) * dt) : 0;
      k.jumpPitch = THREE.MathUtils.clamp(-slope * 0.8, -0.3, 0.3);
      if (jr.onRamp && Math.abs(support - jr.y) < 0.05 && jr.launch && k.speed > 16 && k.jumpCd <= 0) {
        k.jumpVy = jr.launchVy;
        k.airborne = true;
        k.jumpCd = 0.7;
        k.boost = Math.max(k.boost, 0.5);
        if (k.isPlayer) sfx.jump();
      }
    }

    // Rolled Joint smoke trail spawning
    if (k.smokeTrail > 0) {
      k.smokeTrail -= dt;
      if (Math.random() < dt * 8) {
        const sx = k.x - fx * 3.4, sz = k.z - fz * 3.4;
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(2.4, 10, 8),
          new THREE.MeshBasicMaterial({ color: 0xccffdd, transparent: true, opacity: 0.45 })
        );
        m.position.set(sx, k.jumpY + 1.3, sz);
        this.scene.add(m);
        this.hazards.push({ kind: "smoke", x: sx, z: sz, y: k.jumpY, r: 2.8, life: 5.5, age: 0, owner: k, mesh: m });
      }
    }

    // 420 Giant Blunt particles & ramming!
    if (k.ult > 0) {
      if (Math.random() < dt * 35) {
        this.fx.emit(new THREE.Vector3(k.x - fx * 3.5, 1.5, k.z - fz * 3.5), new THREE.Vector3().randomDirection().multiplyScalar(6), new THREE.Color(Math.random() < 0.5 ? 0x39ff14 : 0xffd700), 0.75, 0.45, 0.6, 0.94, 4);
      }
      for (const o of this.karts) {
        if (o === k || o.eliminated || o.ult > 0) continue;
        if (Math.hypot(o.x - k.x, o.z - k.z) < 4.8) {
          this.damageKart(o, k, "420 RAMMED!");
        }
      }
    }

    // Item box pickup
    for (const b of this.arena.itemBoxes) {
      if (b.respawn > 0) continue;
      if (Math.hypot(k.x - b.x, k.z - b.z) < 3.1 && Math.abs(k.jumpY - b.floorY) < 3.0) {
        b.respawn = ITEM_RESPAWN;
        const p = b.mesh.position;
        for (let i = 0; i < 16; i++) {
          this.fx.emit(p, new THREE.Vector3().randomDirection().multiplyScalar(8), new THREE.Color(i % 2 ? 0xffd700 : 0x39ff14), 0.7, 0.5, 0, 0.93, 5);
        }
        if (!k.item && k.rolling <= 0) {
          k.rolling = k.isPlayer ? 1.0 : 0.6;
          if (k.isPlayer) sfx.item();
        }
      }
    }

    // Item roulette
    if (k.rolling > 0) {
      k.rolling -= dt;
      if (k.isPlayer) {
        this.rollTick -= dt;
        if (this.rollTick <= 0) {
          this.rollTick = 0.08;
          this.cb.setItemHud(BATTLE_ROULETTE[Math.floor(Math.random() * BATTLE_ROULETTE.length)], true);
          sfx.roll();
        }
      }
      if (k.rolling <= 0) {
        k.item = this.rollBattleItem(k);
        k.useTimer = 1.2 + Math.random() * 1.8;
        if (k.isPlayer) {
          this.cb.setItemHud(k.item, false);
          sfx.got();
          this.cb.showBanner(weaponInfo(k.item).name + "!", 1.5);
        }
      }
    }

    // Firing
    if (wantFire && k.item && active) {
      this.useItem(k);
    }
  }

  private computeAI(k: BattleKart, dt: number): { gas: number; steer: number; drift: boolean; fire: boolean } {
    k.aiTimer -= dt;
    let tx = k.aiGoalX, tz = k.aiGoalZ;
    let fire = false;

    const rival = this.nearestRival(k);
    let aiTargetLevel = 0;

    if (!k.item && k.rolling <= 0) {
      // Hunt nearest available Item Box
      let bestBox = null as { x: number; z: number; level: 1 | 2 } | null;
      let bestD2 = Infinity;
      for (const b of this.arena.itemBoxes) {
        if (b.respawn > 0) continue;
        const d2 = (b.x - k.x) ** 2 + (b.z - k.z) ** 2;
        if (d2 < bestD2) { bestD2 = d2; bestBox = b; }
      }
      aiTargetLevel = bestBox ? bestBox.level : 0;
      if (bestBox) { tx = bestBox.x; tz = bestBox.z; }
      else if (rival) { tx = rival.x; tz = rival.z; }
    } else if (rival) {
      // Hunt rival to attack!
      tx = rival.x;
      tz = rival.z;
      aiTargetLevel = this.arena.levelAt(rival.jumpY);
      const dx = rival.x - k.x, dz = rival.z - k.z;
      const dist = Math.hypot(dx, dz);
      const fx = Math.sin(k.yaw), fz = -Math.cos(k.yaw);
      const align = (dx * fx + dz * fz) / Math.max(0.01, dist);

      k.useTimer -= dt;
      if (k.useTimer <= 0 && k.item) {
        if (k.item === "indica" && dist < PULSE_R - 2) fire = true;
        else if ((k.item === "bazooka" || k.item === "bomb") && dist < 44 && align > 0.85) fire = true;
        else if (k.item === "torpedo" || k.item === "roach" || k.item === "paper" || k.item === "sativa" || k.item === "420") fire = true;
        else if ((k.item === "dabs" || k.item === "joint") && dist < 24) fire = true;
      }
    }

    // Two-level arenas: route via a drive-up ramp when the goal is on the other level
    const climbs = this.arena.def.climbs;
    if (climbs.length && aiTargetLevel) {
      const myLevel = this.arena.levelAt(k.jumpY);
      if (myLevel !== aiTargetLevel) {
        let best: { x: number; z: number } | null = null, bd = Infinity;
        for (const c of climbs) {
          // Level 1 -> go to the ramp's low end; Level 2 -> go to the ramp's top end and drive down
          const end = myLevel === 1 ? -c.len / 2 - 5 : c.len / 2 + 3;
          const ex = c.x + c.dx * end, ez = c.z + c.dz * end;
          const d = Math.hypot(ex - k.x, ez - k.z);
          if (d < bd) { bd = d; best = { x: ex, z: ez }; }
        }
        if (best) {
          if (bd < 9) {
            // on the ramp: aim straight along it
            const c = climbs.reduce((a, b) => Math.hypot(a.x - k.x, a.z - k.z) < Math.hypot(b.x - k.x, b.z - k.z) ? a : b);
            const dir = myLevel === 1 ? 1 : -1;
            tx = k.x + c.dx * dir * 30; tz = k.z + c.dz * dir * 30;
          } else { tx = best.x; tz = best.z; }
        }
      }
    }

    // Steer toward (tx, tz) with simple pillar & wall repulsion
    let wantX = tx - k.x, wantZ = tz - k.z;
    const len = Math.hypot(wantX, wantZ) || 1;
    wantX /= len; wantZ /= len;

    // Avoid nearby pillars
    const aiUpper = this.arena.levelAt(k.jumpY) === 2;
    for (const p of this.arena.def.pillars) {
      if (p.level === 1 && aiUpper) continue;
      const dx = k.x - p.x, dz = k.z - p.z;
      const d = Math.hypot(dx, dz);
      const safe = p.r + 7.5;
      if (d < safe && d > 0.01) {
        const w = (safe - d) / safe * 2.2;
        wantX += (dx / d) * w;
        wantZ += (dz / d) * w;
      }
    }

    // Avoid solid fort blocks on Level 1
    if (!aiUpper && this.arena.def.blocks) {
      for (const b of this.arena.def.blocks) {
        const qx = THREE.MathUtils.clamp(k.x, b.x0, b.x1), qz = THREE.MathUtils.clamp(k.z, b.z0, b.z1);
        let dx = k.x - qx, dz = k.z - qz;
        let d = Math.hypot(dx, dz);
        if (d < 0.01) { dx = k.x - (b.x0 + b.x1) / 2; dz = k.z - (b.z0 + b.z1) / 2; d = Math.hypot(dx, dz) || 1; }
        const safe = 12;
        if (d < safe && !this.arena.onClimbRamp(k.x, k.z, 3)) {
          const w = ((safe - d) / safe) * 2.6;
          wantX += (dx / d) * w; wantZ += (dz / d) * w;
        }
      }
    }

    // Avoid solid drive-up ramp sides/backs on Level 1 (approach the low front mouth instead)
    if (!aiUpper) {
      for (const c of this.arena.def.climbs) {
        const rx = k.x - c.x, rz = k.z - c.z;
        const along = rx * c.dx + rz * c.dz;
        const across = rx * (-c.dz) + rz * c.dx;
        const inFrontMouth = along < -c.len / 2 + 2 && Math.abs(across) < c.halfW + 1;
        if (inFrontMouth) continue;
        const qx = THREE.MathUtils.clamp(along, -c.len / 2, c.len / 2), qz = THREE.MathUtils.clamp(across, -c.halfW, c.halfW);
        let dx = along - qx, dz = across - qz;
        let d = Math.hypot(dx, dz);
        if (d < 0.01) {
          // inside: push toward nearest side
          dx = 0; dz = across >= 0 ? 1 : -1; d = 1;
        }
        const safe = 11;
        if (d < safe) {
          const w = ((safe - d) / safe) * 2.8;
          wantX += (c.dx * dx + (-c.dz) * dz) / d * w;
          wantZ += (c.dz * dx + c.dx * dz) / d * w;
        }
      }
    }
    // Avoid jump-ramp sides/backs (drive onto the low front lip instead)
    for (const r of this.arena.def.ramps) {
      const rx = k.x - r.x, rz = k.z - r.z;
      const along = rx * r.dx + rz * r.dz;
      const across = rx * (-r.dz) + rz * r.dx;
      if (along < -r.len / 2 + 1 && Math.abs(across) < r.halfW + 1) continue;
      const qx = THREE.MathUtils.clamp(along, -r.len / 2, r.len / 2), qz = THREE.MathUtils.clamp(across, -r.halfW, r.halfW);
      let dx = along - qx, dz = across - qz;
      let d = Math.hypot(dx, dz);
      if (d < 0.01) { dx = 0; dz = across >= 0 ? 1 : -1; d = 1; }
      const safe = 8;
      if (d < safe && k.jumpY < 1.2) {
        const w = ((safe - d) / safe) * 2.2;
        wantX += (r.dx * dx + (-r.dz) * dz) / d * w;
        wantZ += (r.dz * dx + r.dx * dz) / d * w;
      }
    }

    // Avoid outer wall
    const rNow = Math.hypot(k.x, k.z);
    if (rNow > this.arena.def.radius - 11) {
      wantX -= (k.x / rNow) * 1.8;
      wantZ -= (k.z / rNow) * 1.8;
    }

    const desiredYaw = Math.atan2(wantX, -wantZ);
    let diff = desiredYaw - k.yaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;

    const steer = THREE.MathUtils.clamp(diff * 2.2, -1, 1);
    const drift = Math.abs(diff) > 0.85 && k.speed > 24;
    return { gas: 1, steer, drift, fire };
  }

  private collideKarts() {
    for (let i = 0; i < this.karts.length; i++) {
      const a = this.karts[i];
      if (a.eliminated) continue;
      for (let j = i + 1; j < this.karts.length; j++) {
        const b = this.karts[j];
        if (b.eliminated) continue;
        const dx = b.x - a.x, dz = b.z - a.z;
        const d2 = dx * dx + dz * dz;
        const minD = 3.6;
        if (d2 < minD * minD && d2 > 0.0001) {
          const d = Math.sqrt(d2);
          const push = (minD - d) * 0.52;
          const ux = dx / d, uz = dz / d;
          a.x -= ux * push; a.z -= uz * push;
          b.x += ux * push; b.z += uz * push;
          if (a.isPlayer || b.isPlayer) sfx.bump();
        }
      }
    }
  }

  private updateHazards(dt: number) {
    for (const h of this.hazards) {
      h.life -= dt;
      h.age += dt;
      if (h.kind === "smoke") {
        const sc = 1 + h.age * 0.25;
        h.mesh.scale.setScalar(sc);
        ((h.mesh as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.45 * (h.life / 5.5));
      }
      for (const k of this.karts) {
        if (k.eliminated || k.jumpY > h.y + 2.2 || k.jumpY < h.y - 2.2) continue;
        if (k === h.owner && h.age < 1.2) continue;
        if (Math.hypot(k.x - h.x, k.z - h.z) < h.r + 1.4) {
          if (h.kind === "dab") {
            k.sticky = 2.4;
            if (k.isPlayer) { sfx.splat(); this.cb.showGoo(); }
            if (k !== h.owner) this.damageKart(k, h.owner, "DABBED!");
            h.life = 0;
            break;
          } else {
            k.hazed = 2.2;
            if (k !== h.owner) this.damageKart(k, h.owner, "SMOKED!");
            h.life = 0;
            break;
          }
        }
      }
    }
    this.hazards = this.hazards.filter(h => {
      if (h.life <= 0) { freeObj(h.mesh); return false; }
      return true;
    });
  }

  private updateProjectiles(dt: number) {
    for (const p of this.projs) {
      p.life -= dt;

      // Homing steering for torpedo & roach
      if ((p.kind === "torpedo" || p.kind === "roach")) {
        if (!p.target || p.target.eliminated) p.target = this.nearestRival(p.owner);
        if (p.target) {
          const dx = p.target.x - p.x, dz = p.target.z - p.z;
          const dy = p.target.jumpY + 1.1 - p.y;
          const d = Math.hypot(dx, dy, dz) || 1;
          const turnRate = p.kind === "roach" ? 9.5 : 7.0;
          const kf = Math.min(1, dt * turnRate);
          p.vx += ((dx / d) * p.speed - p.vx) * kf;
          p.vz += ((dz / d) * p.speed - p.vz) * kf;
          p.vy += ((dy / d) * p.speed - p.vy) * kf;
          const cur = Math.hypot(p.vx, p.vy, p.vz) || 1;
          p.vx = (p.vx / cur) * p.speed;
          p.vz = (p.vz / cur) * p.speed;
          p.vy = (p.vy / cur) * p.speed;
        }
      }

      p.x += p.vx * dt;
      p.z += p.vz * dt;
      const pFloor = this.arena.getArenaFloorY(p.x, p.z, p.y - 0.6);
      if (p.kind === "bomb") {
        p.vy -= 26 * dt;
        p.y += p.vy * dt;
        if (p.y < pFloor + 0.7) { p.y = pFloor + 0.7; p.vy = Math.abs(p.vy) * 0.48; p.vx *= 0.85; p.vz *= 0.85; }
      } else if (p.kind === "rocket") {
        p.y += p.vy * dt;
        if (p.y > pFloor + 1.1) p.vy -= 22 * dt; // fly off a deck edge: drop toward the floor below
        if (p.y < pFloor + 1.1) { p.y = pFloor + 1.1; p.vy = 0; }
      } else {
        p.y += p.vy * dt;
        if (p.y < pFloor + 1.1) { p.y = pFloor + 1.1; if (p.vy < 0) p.vy = 0; }
      }

      // Arena wall & pillar bounce or explode
      const wHit = this.arena.clampToArena(p.x, p.z, 0.9);
      const bHit = this.arena.resolveBlocks(wHit.x, wHit.z, 0.9, p.y - 0.6);
      const rHit = this.arena.resolveRampSolids(bHit.x, bHit.z, 0.9, p.y - 0.6);
      const gHit = this.arena.resolveBridgeRails(rHit.x, rHit.z, 0.9, p.y - 0.6);
      const pHit = this.arena.resolvePillars(gHit.x, gHit.z, 0.9, p.y - 0.6);
      // Level 2 deck slab side: a Level-1 projectile flying into the side of an upper deck explodes / bounces
      let deckHit = { hit: false, nx: 0, nz: 0 };
      if (this.arena.def.decks.length && p.y > DECK_Y - 1.0 && p.y < DECK_Y + 0.4) {
        const under = this.arena.def.decks.some(d => this.arena.deckCovers(d, p.x, p.z));
        if (under && p.y < DECK_Y - 0.2) { deckHit = { hit: true, nx: -p.vx, nz: -p.vz }; const l = Math.hypot(p.vx, p.vz) || 1; deckHit.nx /= l; deckHit.nz /= l; }
      }
      p.x = pHit.x; p.z = pHit.z;
      const hitWall = wHit.hit || pHit.hit || deckHit.hit || bHit.hit || rHit.hit || gHit.hit;
      if (hitWall) {
        const nx = pHit.hit ? pHit.nx : rHit.hit ? rHit.nx : bHit.hit ? bHit.nx : gHit.hit ? gHit.nx : wHit.hit ? wHit.nx : deckHit.nx;
        const nz = pHit.hit ? pHit.nz : rHit.hit ? rHit.nz : bHit.hit ? bHit.nz : gHit.hit ? gHit.nz : wHit.hit ? wHit.nz : deckHit.nz;
        if (p.bounces > 0) {
          p.bounces--;
          const dot = p.vx * nx + p.vz * nz;
          p.vx -= 2 * dot * nx;
          p.vz -= 2 * dot * nz;
          sfx.bump();
        } else {
          this.explode(p.x, p.z, p.kind === "bomb" ? 10 : 4.5, p.owner, undefined, p.y - 0.8);
          p.life = 0;
          continue;
        }
      }

      // Kart collision
      for (const k of this.karts) {
        if (k === p.owner || k.eliminated) continue;
        if (Math.hypot(k.x - p.x, k.z - p.z) < 2.9 && Math.abs(k.jumpY + 1.0 - p.y) < 2.8) {
          if (p.kind === "roach") {
            this.damageKart(k, p.owner, "ROACH HIT!");
            const q = new THREE.Vector3(k.x, k.jumpY + 1.4, k.z);
            for (let i = 0; i < 16; i++) this.fx.emit(q, new THREE.Vector3().randomDirection().multiplyScalar(8), new THREE.Color(0xffffff), 0.7, 0.45, 0, 0.93, 4);
            sfx.scorch();
          } else {
            this.explode(p.x, p.z, p.kind === "bomb" ? 10 : 5, p.owner, k, p.y - 0.8);
          }
          p.life = 0;
          break;
        }
      }

      if (p.life <= 0 && p.kind === "bomb" && p.mesh.parent) {
        this.explode(p.x, p.z, 10, p.owner, undefined, p.y - 0.6);
      }

      p.mesh.position.set(p.x, p.y, p.z);
      p.mesh.lookAt(p.x + p.vx, p.y, p.z + p.vz);
      if (p.kind === "roach" && p.mesh.userData.spin) {
        (p.mesh.userData.spin as THREE.Group).rotation.z = this.elapsed * 12;
      }
      const trailCol = p.kind === "rocket" ? 0x39ff14 : p.kind === "torpedo" ? 0xb026ff : p.kind === "roach" ? 0xffffff : 0xff5500;
      this.fx.emit(p.mesh.position, new THREE.Vector3((Math.random() - 0.5) * 2, Math.random() * 2, (Math.random() - 0.5) * 2), new THREE.Color(trailCol), 0.7, 0.35, 0.5, 0.94, 0);
    }

    this.projs = this.projs.filter(p => {
      if (p.life <= 0) { freeObj(p.mesh); return false; }
      return true;
    });
  }

  private updatePulses(dt: number) {
    for (const pl of this.pulses) {
      pl.t += dt;
      const f = pl.t / 0.75;
      const r = PULSE_R * (1 - Math.pow(1 - Math.min(1, f), 2.4));
      pl.ring.scale.setScalar(Math.max(0.1, r));
      (pl.ring.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.9 * (1 - f));
      pl.dome.scale.setScalar(Math.max(0.1, r));
      (pl.dome.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.38 * (1 - f));

      for (const k of this.karts) {
        if (pl.hit.has(k) || k.eliminated) continue;
        if (Math.hypot(k.x - pl.x, k.z - pl.z) <= r + 1.5 && Math.abs(k.jumpY - pl.y) < 3.6) {
          pl.hit.add(k);
          k.blazed = BLAZE_TIME;
          this.damageKart(k, pl.owner, "INDICA PULSE!");
        }
      }
    }
    this.pulses = this.pulses.filter(pl => {
      if (pl.t >= 0.75) { freeObj(pl.ring); freeObj(pl.dome); return false; }
      return true;
    });
  }

  private updateBlasts(dt: number) {
    for (const b of this.blasts) {
      b.t += dt;
      const f = b.t / 0.55;
      const r = b.max * (1 - Math.pow(1 - Math.min(1, f), 3));
      b.mesh.scale.setScalar(Math.max(0.01, r));
      (b.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.8 * (1 - f));
      b.ring.scale.setScalar(Math.max(0.01, r * 1.25));
      (b.ring.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.9 * (1 - f));
    }
    this.blasts = this.blasts.filter(b => {
      if (b.t >= 0.55) { freeObj(b.mesh); freeObj(b.ring); return false; }
      return true;
    });
  }

  private syncKartTransform(k: BattleKart, t: number) {
    const fx = Math.sin(k.yaw), fz = -Math.cos(k.yaw);
    k.fwd.set(fx, 0, fz);
    k.pos.set(k.x, 0.05 + k.jumpY, k.z);
    {
      const below = this.arena.getArenaFloorY(k.x, k.z, k.jumpY);
      const air = Math.max(0, k.jumpY - below);
      k.model.glow.position.y = 0.07 + below - k.jumpY;
      (k.model.glow.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.clamp(1 - air * 0.09, 0.28, 1) * 0.6;
    }

    const root = k.model.root;
    root.position.copy(k.pos);
    root.rotation.set(0, Math.atan2(fx, fz), 0);

    const body = k.model.body;
    const driftYaw = k.drifting ? k.driftDir * 0.36 : 0;
    body.rotation.y += ((k.spin > 0 ? k.spinAngle : driftYaw) - body.rotation.y) * (k.spin > 0 ? 1 : 0.2);
    body.rotation.x = k.jumpPitch;
    body.rotation.z = -k.steer * 0.06 * Math.min(1, Math.abs(k.speed) / 28);
    body.position.y = Math.sin(t * 25 + k.idx) * 0.03 * Math.min(1, Math.abs(k.speed) / 20);

    k.wheelRot += k.speed * 0.033 * 2;
    for (const w of k.model.wheels) w.rotation.x = k.wheelRot;
    for (const fw of k.model.frontWheels) fw.rotation.y = -k.steer * 0.45;

    const boosting = k.boost > 0, surging = k.surge > 0;
    for (const f of k.model.flames) {
      f.visible = boosting || k.speed > k.maxSpeed * 0.88;
      if (surging) f.scale.set(1.7, 2.5 + Math.random() * 0.9, 1.7);
      else f.scale.set(1, boosting ? 1.6 + Math.random() * 0.7 : 0.5 + Math.random() * 0.3, 1);
      (f.material as THREE.MeshBasicMaterial).color.setHex(surging ? 0x39ff14 : boosting ? 0xff7a00 : 0x00f0ff);
    }

    // Animate tethered balloons bobbing dynamically behind the kart
    const spdTilt = THREE.MathUtils.clamp(k.speed / 45, -0.2, 0.75);
    k.balloonMeshes.forEach((bg, bi) => {
      const bob = bg.userData.bob as THREE.Group;
      const slot = bg.userData.slot as number;
      bob.rotation.x = -spdTilt * 0.14 + Math.sin(t * 5.2 + k.idx * 1.7 + slot * 2.1) * 0.05;
      // splay outward a touch so neighbouring balloons never swing into each other
      const outward = slot === 1 ? 0.04 : slot === 2 ? -0.04 : 0;
      bob.rotation.z = -k.steer * 0.08 + outward + Math.cos(t * 4.1 + slot * 1.9 + k.idx) * 0.035;
      bob.position.y = Math.sin(t * 6.0 + slot * 1.5 + k.idx) * 0.05;
    });

    if (k.invuln > 0 && k.spin <= 0) root.visible = Math.floor(t * 18) % 2 === 0;
    else root.visible = !k.eliminated;

    if (k.ult > 0) root.visible = false;
    if (k.ultMesh) {
      k.ultMesh.position.set(k.x, 1.7 + k.jumpY, k.z);
      k.ultMesh.rotation.set(0, Math.atan2(fx, fz), 0);
      const sp = k.ultMesh.userData.spin as THREE.Group;
      if (sp) sp.rotation.z = -t * 9;
    }
  }

  snapCamera(camera: THREE.PerspectiveCamera) {
    const k = this.player;
    const fx = Math.sin(k.yaw), fz = -Math.cos(k.yaw);
    this.camPos.set(k.x - fx * 12.5, k.pos.y + 6.2, k.z - fz * 12.5);
    this.camLook.set(k.x + fx * 8, k.pos.y + 2.0, k.z + fz * 8);
    camera.position.copy(this.camPos);
    camera.lookAt(this.camLook);
    this.arena.sky.position.copy(camera.position);
  }

  updateCamera(camera: THREE.PerspectiveCamera, dt: number) {
    const k = this.player;
    const fx = Math.sin(k.yaw), fz = -Math.cos(k.yaw);
    const ub = k.ult > 0 ? 1 : 0;
    const tp = new THREE.Vector3(k.x - fx * (12.2 + ub * 5), k.pos.y + 6.0 + ub * 4.0, k.z - fz * (12.2 + ub * 5));
    const tl = new THREE.Vector3(k.x + fx * 8, k.pos.y + 2.0, k.z + fz * 8);

    const lerpK = 1 - Math.exp(-dt * 7.5);
    this.camPos.lerp(tp, lerpK);
    this.camLook.lerp(tl, 1 - Math.exp(-dt * 12));
    if (this.camPos.y < k.pos.y + 2.2) this.camPos.y = k.pos.y + 2.2;

    camera.position.copy(this.camPos);
    if (this.shake > 0) {
      camera.position.x += (Math.random() - 0.5) * this.shake;
      camera.position.y += (Math.random() - 0.5) * this.shake;
      this.shake = Math.max(0, this.shake - dt * 2.4);
    }
    camera.up.set(0, 1, 0);
    camera.lookAt(this.camLook);

    const rollT = -k.steer * 0.045 - (k.drifting ? k.driftDir * 0.05 : 0);
    this.camRoll += (rollT - this.camRoll) * Math.min(1, dt * 5);
    camera.rotateZ(this.camRoll);

    const fovT = 70 + (k.boost > 0 ? 10 : 0) + (k.surge > 0 ? 6 : 0) + (k.ult > 0 ? 12 : 0);
    this.camFov += (fovT - this.camFov) * Math.min(1, dt * 4);
    camera.fov = this.camFov;
    camera.updateProjectionMatrix();
    this.arena.sky.position.copy(camera.position);
  }

  drawMinimap(mctx: CanvasRenderingContext2D) {
    mctx.clearRect(0, 0, 300, 300);
    mctx.drawImage(this.mmBase, 0, 0);
    const { scale, cx, cz } = this.mmMeta;
    const mx = (x: number) => 150 + (x - cx) * scale;
    const mz = (z: number) => 150 + (z - cz) * scale;

    // Live item boxes
    mctx.fillStyle = "#ffd700";
    for (const b of this.arena.itemBoxes) {
      if (b.respawn > 0) continue;
      mctx.fillRect(mx(b.x) - 3.5, mz(b.z) - 3.5, 7, 7);
    }

    // Hazards
    for (const h of this.hazards) {
      mctx.fillStyle = h.kind === "dab" ? "#ffb020" : "rgba(200,255,200,0.55)";
      mctx.beginPath(); mctx.arc(mx(h.x), mz(h.z), 4, 0, Math.PI * 2); mctx.fill();
    }

    // Projectiles
    for (const p of this.projs) {
      mctx.fillStyle = p.kind === "roach" ? "#ffffff" : p.kind === "torpedo" ? "#b026ff" : p.kind === "rocket" ? "#39ff14" : "#ff5500";
      mctx.fillRect(mx(p.x) - 3, mz(p.z) - 3, 6, 6);
    }

    // Surviving rivals
    for (const k of this.karts) {
      if (k === this.player || k.eliminated) continue;
      mctx.fillStyle = "#" + k.hero.glow.toString(16).padStart(6, "0");
      mctx.strokeStyle = "#000";
      mctx.lineWidth = 2;
      mctx.beginPath();
      mctx.arc(mx(k.x), mz(k.z), 7.5, 0, Math.PI * 2);
      mctx.fill();
      mctx.stroke();
    }

    // Player pulsing dot + heading arrow
    if (!this.player.eliminated) {
      const px = mx(this.player.x), pz = mz(this.player.z);
      const pulse = 9.5 + Math.sin(this.elapsed * 8) * 1.8;
      mctx.fillStyle = "#ffffff";
      mctx.strokeStyle = "#ff2bd6";
      mctx.lineWidth = 3;
      mctx.beginPath();
      mctx.arc(px, pz, pulse, 0, Math.PI * 2);
      mctx.fill();
      mctx.stroke();

      // Facing pip
      const fx = Math.sin(this.player.yaw), fz = -Math.cos(this.player.yaw);
      mctx.fillStyle = "#39ff14";
      mctx.beginPath();
      mctx.arc(px + fx * 11, pz + fz * 11, 3.5, 0, Math.PI * 2);
      mctx.fill();
    }
  }

  dispose() {
    for (const k of this.karts) {
      if (k.ultMesh) freeObj(k.ultMesh);
      freeObj(k.model.root);
    }
    for (const h of this.hazards) freeObj(h.mesh);
    for (const p of this.projs) freeObj(p.mesh);
    for (const b of this.blasts) { freeObj(b.mesh); freeObj(b.ring); }
    for (const pl of this.pulses) { freeObj(pl.ring); freeObj(pl.dome); }
    this.karts = [];
    this.hazards = [];
    this.projs = [];
    this.blasts = [];
    this.pulses = [];
    this.arena.dispose();
  }
}
