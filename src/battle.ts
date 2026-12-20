import * as THREE from "three";
import { HEROES, WEAPONS, weaponInfo, type Hero, type WeaponId } from "./data";
import { CLASSES } from "./tracks";
import { makeKart, type Kart, type Particles } from "./kart";
import { BattleArena, BATTLE_ARENAS, buildArenaMinimapBase } from "./battle-arenas";
import { leafCanvas } from "./track";
import { sfx, engine } from "./audio";

export const BATTLE_DURATION = 120; // 2:00 countdown
const BALLOON_COUNT = 3;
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
}

interface ArenaHazard {
  kind: "dab" | "smoke";
  x: number;
  z: number;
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

function makeBalloonGroup(colHex: number): THREE.Group {
  const g = new THREE.Group();
  // Tether string from anchor (0,0,0) up to balloon base
  const stringGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.55, 5);
  stringGeo.translate(0, 0.775, 0);
  const stringMesh = new THREE.Mesh(stringGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 }));
  g.add(stringMesh);

  // Balloon body (slightly elongated sphere)
  const bMat = new THREE.MeshStandardMaterial({
    color: colHex,
    emissive: colHex,
    emissiveIntensity: 0.55,
    roughness: 0.15,
    metalness: 0.15,
    transparent: true,
    opacity: 0.92,
  });
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.56, 14, 12), bMat);
  orb.scale.set(0.95, 1.15, 0.95);
  orb.position.y = 2.08;
  g.add(orb);

  // Glowing cosmic leaf emblem on front/back of balloon
  const badgeMat = new THREE.MeshBasicMaterial({ map: getLeafTex(), transparent: true, side: THREE.DoubleSide });
  const b1 = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), badgeMat);
  b1.position.set(0, 2.08, 0.54);
  const b2 = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), badgeMat);
  b2.position.set(0, 2.08, -0.54);
  b2.rotation.y = Math.PI;
  g.add(b1, b2);

  // Knot at base
  const knot = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.22, 6), bMat);
  knot.position.y = 1.46;
  g.add(knot);

  g.userData.color = colHex;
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
    this.classIdx = classIdx;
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
    const cls = CLASSES[classIdx];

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
      rig.position.set(0, 1.35, -1.9);
      baseKart.model.body.add(rig);

      const balloonMeshes: THREE.Group[] = [];
      for (let b = 0; b < BALLOON_COUNT; b++) {
        const col = b === 0 ? HEROES[hi].glow : BALLOON_COLORS[b % BALLOON_COLORS.length];
        const bg = makeBalloonGroup(col);
        const angle = (b - 1) * 0.42;
        bg.position.set(Math.sin(angle) * 0.65, 0, -Math.cos(angle) * 0.25);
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
    const lowBalloons = k.balloons <= 1;
    const weights: [WeaponId, number][] = [
      ["bazooka", 22],
      ["bomb", 20],
      ["roach", 18],
      ["torpedo", 14],
      ["indica", 14],
      ["dabs", 12],
      ["joint", 10],
      ["sativa", 12],
      ["paper", 8],
    ];
    if (lowBalloons) weights.push(["420", 22]);
    else weights.push(["420", 4]);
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
          g.position.set(hx, 0.1, hz);
          this.scene.add(g);
          this.hazards.push({ kind: "dab", x: hx, z: hz, r, life: 24, age: 0, owner: k, mesh: g });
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
        g.position.set(sx, 1.5, sz);
        this.scene.add(g);
        const spd = Math.max(k.speed + 24, 46);
        this.projs.push({
          kind: "bomb", x: sx, y: 1.5, z: sz, vx: fxX * spd, vy: 9.5, vz: fxZ * spd,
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
        g.position.set(sx, 1.1, sz);
        this.scene.add(g);
        const spd = Math.max(k.speed + 44, 72);
        this.projs.push({
          kind: "rocket", x: sx, y: 1.1, z: sz, vx: fxX * spd, vy: 0, vz: fxZ * spd,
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
        g.position.set(sx, 1.2, sz);
        this.scene.add(g);
        const spd = 62;
        this.projs.push({
          kind: "torpedo", x: sx, y: 1.2, z: sz, vx: fxX * spd, vy: 0, vz: fxZ * spd,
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
        g.position.set(sx, 1.1, sz);
        this.scene.add(g);
        const spd = 68;
        this.projs.push({
          kind: "roach", x: sx, y: 1.1, z: sz, vx: fxX * spd, vy: 0, vz: fxZ * spd,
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
        ring.position.set(k.x, 0.35, k.z);
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0xd84bff, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
        );
        dome.position.set(k.x, 0.1, k.z);
        this.scene.add(ring, dome);
        this.pulses.push({ owner: k, x: k.x, z: k.z, t: 0, hit: new Set([k]), ring, dome });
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
      wp.y += 1.8;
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

  explode(x: number, z: number, radius: number, owner: BattleKart, direct?: BattleKart) {
    const pos = new THREE.Vector3(x, 1.2, z);
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: 0x39ff14, transparent: true, opacity: 0.85 }));
    sphere.position.copy(pos);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 1.0, 28), new THREE.MeshBasicMaterial({ color: 0xffd700, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.25, z);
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
      if (k === direct || dist <= radius + 1.6) {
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
    if (wantDrift && Math.abs(steerIn) > 0.2 && k.speed > 18 && k.jumpY <= 0.1 && k.spin <= 0) {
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

    const pilHit = this.arena.resolvePillars(k.x, k.z, 2.0);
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

    // Jump ramps & airtime physics
    const ramp = this.arena.sampleRamp(k.x, k.z, fx, fz);
    if (k.jumpY > 0.01 || k.jumpVy > 0) {
      k.jumpVy -= 34 * dt;
      k.jumpY += k.jumpVy * dt;
      k.jumpPitch = THREE.MathUtils.clamp(-k.jumpVy * 0.025, -0.45, 0.35);
      const floorY = ramp.onRamp ? ramp.y : 0;
      if (k.jumpY <= floorY) {
        k.jumpY = floorY;
        k.jumpVy = 0;
        k.jumpPitch = 0;
        k.boost = Math.max(k.boost, 0.55); // landing mini-boost!
        if (k.isPlayer) sfx.land();
      }
    } else if (ramp.onRamp) {
      k.jumpY = ramp.y;
      k.jumpPitch = -0.24;
      if (ramp.launch && k.speed > 16 && k.jumpCd <= 0) {
        k.jumpVy = ramp.launchVy;
        k.jumpCd = 0.7;
        k.boost = Math.max(k.boost, 0.5);
        if (k.isPlayer) sfx.jump();
      }
    } else {
      k.jumpY = 0;
      k.jumpPitch *= Math.pow(0.05, dt);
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
        m.position.set(sx, 1.3, sz);
        this.scene.add(m);
        this.hazards.push({ kind: "smoke", x: sx, z: sz, r: 2.8, life: 5.5, age: 0, owner: k, mesh: m });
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
      if (Math.hypot(k.x - b.x, k.z - b.z) < 3.1 && k.jumpY < 3.5) {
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
          this.cb.setItemHud(WEAPONS[Math.floor(Math.random() * WEAPONS.length)].id, true);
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

    if (!k.item && k.rolling <= 0) {
      // Hunt nearest available Item Box
      let bestBox = null as { x: number; z: number } | null;
      let bestD2 = Infinity;
      for (const b of this.arena.itemBoxes) {
        if (b.respawn > 0) continue;
        const d2 = (b.x - k.x) ** 2 + (b.z - k.z) ** 2;
        if (d2 < bestD2) { bestD2 = d2; bestBox = b; }
      }
      if (bestBox) { tx = bestBox.x; tz = bestBox.z; }
      else if (rival) { tx = rival.x; tz = rival.z; }
    } else if (rival) {
      // Hunt rival to attack!
      tx = rival.x;
      tz = rival.z;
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

    // Steer toward (tx, tz) with simple pillar & wall repulsion
    let wantX = tx - k.x, wantZ = tz - k.z;
    const len = Math.hypot(wantX, wantZ) || 1;
    wantX /= len; wantZ /= len;

    // Avoid nearby pillars
    for (const p of this.arena.def.pillars) {
      const dx = k.x - p.x, dz = k.z - p.z;
      const d = Math.hypot(dx, dz);
      const safe = p.r + 7.5;
      if (d < safe && d > 0.01) {
        const w = (safe - d) / safe * 2.2;
        wantX += (dx / d) * w;
        wantZ += (dz / d) * w;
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
        if (k.eliminated || k.jumpY > 2.2) continue;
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
          const d = Math.hypot(dx, dz) || 1;
          const turnRate = p.kind === "roach" ? 9.5 : 7.0;
          p.vx += ((dx / d) * p.speed - p.vx) * Math.min(1, dt * turnRate);
          p.vz += ((dz / d) * p.speed - p.vz) * Math.min(1, dt * turnRate);
          const cur = Math.hypot(p.vx, p.vz) || 1;
          p.vx = (p.vx / cur) * p.speed;
          p.vz = (p.vz / cur) * p.speed;
        }
      }

      p.x += p.vx * dt;
      p.z += p.vz * dt;
      if (p.kind === "bomb") {
        p.vy -= 26 * dt;
        p.y += p.vy * dt;
        if (p.y < 0.7) { p.y = 0.7; p.vy = Math.abs(p.vy) * 0.48; p.vx *= 0.85; p.vz *= 0.85; }
      }

      // Arena wall & pillar bounce or explode
      const wHit = this.arena.clampToArena(p.x, p.z, 0.9);
      const pHit = this.arena.resolvePillars(wHit.x, wHit.z, 0.9);
      p.x = pHit.x; p.z = pHit.z;
      const hitWall = wHit.hit || pHit.hit;
      if (hitWall) {
        const nx = pHit.hit ? pHit.nx : wHit.nx;
        const nz = pHit.hit ? pHit.nz : wHit.nz;
        if (p.bounces > 0) {
          p.bounces--;
          const dot = p.vx * nx + p.vz * nz;
          p.vx -= 2 * dot * nx;
          p.vz -= 2 * dot * nz;
          sfx.bump();
        } else {
          this.explode(p.x, p.z, p.kind === "bomb" ? 10 : 4.5, p.owner);
          p.life = 0;
          continue;
        }
      }

      // Kart collision
      for (const k of this.karts) {
        if (k === p.owner || k.eliminated) continue;
        if (Math.hypot(k.x - p.x, k.z - p.z) < 2.9 && Math.abs(k.jumpY - p.y) < 3.2) {
          if (p.kind === "roach") {
            this.damageKart(k, p.owner, "ROACH HIT!");
            const q = new THREE.Vector3(k.x, 1.4, k.z);
            for (let i = 0; i < 16; i++) this.fx.emit(q, new THREE.Vector3().randomDirection().multiplyScalar(8), new THREE.Color(0xffffff), 0.7, 0.45, 0, 0.93, 4);
            sfx.scorch();
          } else {
            this.explode(p.x, p.z, p.kind === "bomb" ? 10 : 5, p.owner, k);
          }
          p.life = 0;
          break;
        }
      }

      if (p.life <= 0 && p.kind === "bomb" && p.mesh.parent) {
        this.explode(p.x, p.z, 10, p.owner);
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
        if (Math.hypot(k.x - pl.x, k.z - pl.z) <= r + 1.5) {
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
      bg.rotation.x = -spdTilt * 0.55 + Math.sin(t * 5.2 + k.idx * 1.7 + bi * 2.1) * 0.14;
      bg.rotation.z = -k.steer * 0.35 + Math.cos(t * 4.1 + bi * 1.9 + k.idx) * 0.12;
      bg.position.y = Math.sin(t * 6.0 + bi * 1.5 + k.idx) * 0.12;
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
