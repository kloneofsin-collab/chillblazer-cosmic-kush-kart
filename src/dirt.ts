import * as THREE from "three";
import type { Track } from "./track";

export interface RoadJump {
  s: number; d: number; halfW: number; len: number; height: number; power: number;
  mesh: THREE.Group;
}
export interface RoadCrosser {
  s: number; d: number; halfW: number; speed: number; phase: number; radius: number;
  kind: "jackalope" | "frog" | "fox" | "wisp";
  mesh: THREE.Group; legs: THREE.Object3D[];
}
export interface RoadBurrow {
  s: number; d: number; period: number; phase: number; radius: number;
  emergeY: number; active: boolean; telegraph: boolean;
  kind: "gopher" | "toad" | "critter";
  mesh: THREE.Group; critter: THREE.Group; dirtRing: THREE.Mesh;
}
export interface LivingTree {
  s: number; side: -1 | 1; baseD: number; period: number; phase: number;
  lean: number; danger: boolean; telegraph: boolean;
  hitDMin: number; hitDMax: number;
  pivot: THREE.Group; arms: THREE.Group[]; eyes: THREE.MeshBasicMaterial; mouth: THREE.MeshBasicMaterial;
  baseEyeHex: number;
}

const _V = new THREE.Vector3(), _V2 = new THREE.Vector3(), _U = new THREE.Vector3(0, 1, 0);

function placeOnTrack(tr: Track, o: THREE.Object3D, s: number, d: number, lift = 0) {
  const sm = tr.sample(s);
  o.position.copy(sm.pos).addScaledVector(sm.right, d).addScaledVector(sm.up, lift);
  o.up.copy(sm.up);
  o.lookAt(_V.copy(o.position).add(sm.tan));
}

function rampChevronTex(accent: string) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#5a361e"; g.fillRect(0, 0, 256, 256);
  // timber planks
  for (let y = 0; y < 256; y += 32) {
    g.fillStyle = y % 64 === 0 ? "#6b4125" : "#4e2d17";
    g.fillRect(0, y, 256, 30);
    g.fillStyle = "#2b1608"; g.fillRect(0, y + 30, 256, 2);
  }
  // bright glowing chevrons pointing up the ramp
  g.strokeStyle = accent; g.lineWidth = 18; g.lineCap = "round"; g.lineJoin = "round";
  for (let y = 48; y < 256; y += 76) {
    g.beginPath(); g.moveTo(32, y + 36); g.lineTo(128, y - 10); g.lineTo(224, y + 36); g.stroke();
    g.strokeStyle = "#ffffff"; g.lineWidth = 6;
    g.beginPath(); g.moveTo(46, y + 32); g.lineTo(128, y - 6); g.lineTo(210, y + 32); g.stroke();
    g.strokeStyle = accent; g.lineWidth = 18;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function barkTex(haunted: boolean) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = haunted ? "#241338" : "#4a2f1d";
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 42; i++) {
    const x = (i / 42) * 256;
    g.fillStyle = i % 2 ? (haunted ? "#160a26" : "#341e11") : (haunted ? "#3a1e5c" : "#5e3d26");
    g.fillRect(x, 0, 4 + (i % 5), 256);
  }
  // gnarly knots & moss veins
  for (let i = 0; i < 18; i++) {
    g.strokeStyle = haunted ? (i % 2 ? "rgba(57,255,20,0.45)" : "rgba(216,75,255,0.45)") : "rgba(90,140,50,0.35)";
    g.lineWidth = 2 + (i % 3);
    g.beginPath();
    const x0 = (i * 37) % 256;
    g.moveTo(x0, 0);
    g.bezierCurveTo(x0 + 18, 80, x0 - 18, 170, x0 + 6, 256);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

// ---------- 1. Road Jumps ----------
export function buildRoadJumps(tr: Track, G: THREE.Group): RoadJump[] {
  const defs = tr.def.jumps; if (!defs?.length) return [];
  const tex = rampChevronTex(tr.def.accent);
  tr.textures.push(tex);
  tex.userData.speed = -1.6;
  tr.animTex.push(tex);
  const topMat = new THREE.MeshStandardMaterial({ map: tex, emissive: new THREE.Color(tr.def.accent), emissiveMap: tex, emissiveIntensity: 0.45, roughness: 0.65 });
  const sideMat = new THREE.MeshStandardMaterial({ color: tr.def.id === "haunted_forest" ? 0x3b1f54 : 0x6b3e1f, roughness: 0.9 });
  const postMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(tr.def.accent) });
  const out: RoadJump[] = [];

  for (const jd of defs) {
    const s = jd.frac * tr.length;
    const d = jd.d ?? 0;
    const hw = jd.halfW ?? Math.min(5.5, tr.halfW * 0.48);
    const len = jd.len ?? 10.5;
    const h = jd.height ?? 2.35;
    const power = jd.power ?? 18.5;

    const grp = new THREE.Group();
    // wedge geometry: z from 0 (entry) to +len (lip), y from 0 to h
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(len, 0);
    shape.lineTo(len, h);
    shape.lineTo(len - 0.6, h);
    shape.quadraticCurveTo(len * 0.45, h * 0.35, 0, 0.08);
    shape.closePath();
    const wedgeG = new THREE.ExtrudeGeometry(shape, { depth: hw * 2, bevelEnabled: false });
    // Extrude is in XY with depth along +Z; rotate so X=width (-hw..hw), Y=height, Z=length (0..len)
    wedgeG.translate(0, 0, -hw);
    wedgeG.rotateY(-Math.PI / 2);
    const wedge = new THREE.Mesh(wedgeG, sideMat);
    grp.add(wedge);

    // top deck plane with animated glowing chevrons
    const deckLen = Math.hypot(len, h);
    const deckG = new THREE.PlaneGeometry(hw * 1.92, deckLen);
    deckG.rotateX(-Math.PI / 2);
    const deck = new THREE.Mesh(deckG, topMat);
    deck.position.set(0, h * 0.5 + 0.06, len * 0.5);
    deck.rotation.x = -Math.atan2(h, len);
    grp.add(deck);

    // glowing launch posts at lip
    const postG = new THREE.CylinderGeometry(0.16, 0.2, h + 1.1, 8);
    for (const sg of [-1, 1]) {
      const post = new THREE.Mesh(postG, postMat);
      post.position.set(sg * (hw + 0.15), (h + 1.1) * 0.5, len - 0.2);
      grp.add(post);
    }

    placeOnTrack(tr, grp, s, d, 0.02);
    G.add(grp);
    out.push({ s, d, halfW: hw, len, height: h, power, mesh: grp });
  }
  return out;
}

// ---------- 2. Road-Crossing Creatures ----------
function makeCritterMesh(kind: "jackalope" | "frog" | "fox" | "wisp" | "gopher" | "toad" | "critter"): { grp: THREE.Group; legs: THREE.Object3D[] } {
  const grp = new THREE.Group();
  const legs: THREE.Object3D[] = [];
  const eyeMat = new THREE.MeshBasicMaterial({ color: kind === "wisp" || kind === "critter" ? 0x39ff14 : 0xffee33 });

  if (kind === "frog" || kind === "toad") {
    const col = kind === "frog" ? 0x39d944 : 0x8a5a2b;
    const bodyM = new THREE.MeshStandardMaterial({ color: col, emissive: kind === "frog" ? 0x104418 : 0x2a1404, emissiveIntensity: 0.45, roughness: 0.5 });
    const bellyM = new THREE.MeshStandardMaterial({ color: 0xc8ff88, roughness: 0.6 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.95, 14, 10), bodyM); body.scale.set(1.15, 0.72, 1.25); body.position.y = 0.75; grp.add(body);
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 8), bellyM); belly.scale.set(1, 0.45, 1.1); belly.position.set(0, 0.5, 0.15); grp.add(belly);
    for (const sg of [-1, 1]) {
      const eyeBall = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), bodyM); eyeBall.position.set(sg * 0.48, 1.32, 0.62); grp.add(eyeBall);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), eyeMat); pupil.position.set(sg * 0.5, 1.36, 0.82); grp.add(pupil);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.65, 0.75), bodyM); leg.position.set(sg * 0.9, 0.35, -0.35); grp.add(leg); legs.push(leg);
    }
  } else if (kind === "fox" || kind === "jackalope") {
    const bodyCol = kind === "fox" ? 0xe8641c : 0xc98a52;
    const bodyM = new THREE.MeshStandardMaterial({ color: bodyCol, emissive: 0x331200, emissiveIntensity: 0.3, roughness: 0.75 });
    const whiteM = new THREE.MeshStandardMaterial({ color: 0xfff4e0, roughness: 0.7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.75, 1.65), bodyM); body.position.y = 0.95; grp.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.65, 0.78), bodyM); head.position.set(0, 1.35, 1.0); grp.add(head);
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.55, 8), whiteM); snout.rotation.x = Math.PI / 2; snout.position.set(0, 1.24, 1.55); grp.add(snout);
    for (const sg of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), eyeMat); eye.position.set(sg * 0.24, 1.44, 1.35); grp.add(eye);
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.16, kind === "jackalope" ? 0.95 : 0.48, 6), bodyM);
      ear.position.set(sg * 0.24, kind === "jackalope" ? 2.05 : 1.82, 0.9); grp.add(ear);
      if (kind === "jackalope") {
        const antler = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.75, 6), whiteM);
        antler.position.set(sg * 0.42, 2.0, 1.0); antler.rotation.z = -sg * 0.4; grp.add(antler);
      }
      for (const lz of [-0.55, 0.55]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.65, 0.22), bodyM); leg.position.set(sg * 0.34, 0.35, lz); grp.add(leg); legs.push(leg);
      }
    }
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.25, 8), kind === "fox" ? bodyM : whiteM);
    tail.rotation.x = -Math.PI / 2.6; tail.position.set(0, 1.15, -1.25); grp.add(tail);
  } else if (kind === "wisp" || kind === "critter") {
    // psychedelic haunted forest creature with glowing spots & antlers
    const bodyM = new THREE.MeshStandardMaterial({ color: 0xb026ff, emissive: 0x6a00cc, emissiveIntensity: 0.7, roughness: 0.4 });
    const glowM = new THREE.MeshBasicMaterial({ color: 0x39ff14 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.9, 14, 10), bodyM); body.scale.set(1, 1.05, 1.2); body.position.y = 1.05; grp.add(body);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.1, 0.75, 12), new THREE.MeshStandardMaterial({ color: 0xff2bd6, emissive: 0x990077, emissiveIntensity: 0.6 }));
    cap.position.y = 1.95; grp.add(cap);
    for (const sg of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), eyeMat); eye.position.set(sg * 0.34, 1.2, 0.85); grp.add(eye);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.7, 6), glowM); leg.position.set(sg * 0.45, 0.35, 0); grp.add(leg); legs.push(leg);
    }
  } else {
    // gopher
    const furM = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, emissive: 0x221105, emissiveIntensity: 0.25, roughness: 0.85 });
    const teethM = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.82, 1.45, 12), furM); body.position.y = 0.75; grp.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 10), furM); head.position.y = 1.55; grp.add(head);
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.1), teethM); tooth.position.set(0, 1.32, 0.72); grp.add(tooth);
    for (const sg of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), eyeMat); eye.position.set(sg * 0.28, 1.72, 0.62); grp.add(eye);
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), furM); ear.position.set(sg * 0.52, 2.02, 0.1); grp.add(ear);
      const paw = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.45, 0.35), furM); paw.position.set(sg * 0.65, 1.0, 0.45); grp.add(paw); legs.push(paw);
    }
  }
  return { grp, legs };
}

export function buildCrossers(tr: Track, G: THREE.Group): RoadCrosser[] {
  const defs = tr.def.crossers; if (!defs?.length) return [];
  const out: RoadCrosser[] = [];
  for (const cd of defs) {
    const s = cd.frac * tr.length;
    const { grp, legs } = makeCritterMesh(cd.kind);
    G.add(grp);
    const c: RoadCrosser = { s, d: -tr.halfW, halfW: tr.halfW + 1.2, speed: cd.speed ?? 0.55, phase: cd.phase ?? 0, radius: 1.25, kind: cd.kind, mesh: grp, legs };
    out.push(c);
  }
  return out;
}

// ---------- 3. Hole-Jumping Burrow Creatures ----------
export function buildBurrows(tr: Track, G: THREE.Group): RoadBurrow[] {
  const defs = tr.def.burrows; if (!defs?.length) return [];
  const holeMat = new THREE.MeshBasicMaterial({ color: 0x090408 });
  const moundMat = new THREE.MeshStandardMaterial({ color: tr.def.id === "haunted_forest" ? 0x3b1f54 : tr.def.id === "clay" ? 0x994222 : 0x5c3a21, roughness: 0.95 });
  const out: RoadBurrow[] = [];

  for (const bd of defs) {
    const s = bd.frac * tr.length;
    const grp = new THREE.Group();
    const hole = new THREE.Mesh(new THREE.CircleGeometry(1.75, 18), holeMat);
    hole.rotation.x = -Math.PI / 2; hole.position.y = 0.09; grp.add(hole);
    const dirtRing = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.36, 8, 20), moundMat);
    dirtRing.rotation.x = Math.PI / 2; dirtRing.position.y = 0.14; grp.add(dirtRing);

    const { grp: critter } = makeCritterMesh(bd.kind);
    critter.position.y = -2.2;
    critter.visible = false;
    grp.add(critter);

    placeOnTrack(tr, grp, s, bd.d, 0.02);
    G.add(grp);
    out.push({ s, d: bd.d, period: bd.period ?? 3.6, phase: bd.phase ?? 0, radius: 1.65, emergeY: 0, active: false, telegraph: false, kind: bd.kind, mesh: grp, critter, dirtRing });
  }
  return out;
}

// ---------- 4. Drive-Through Hollow Tree Tunnels ----------
export function buildHollowTrees(tr: Track, G: THREE.Group) {
  const defs = tr.def.hollowTrees; if (!defs?.length) return;
  const bTex = barkTex(true);
  tr.textures.push(bTex);
  const outerMat = new THREE.MeshStandardMaterial({ map: bTex, color: 0x6a4388, emissive: 0x1a0828, emissiveIntensity: 0.45, roughness: 0.9, side: THREE.DoubleSide });
  const innerMat = new THREE.MeshStandardMaterial({ map: bTex, color: 0x452266, emissive: 0x39ff14, emissiveIntensity: 0.18, roughness: 0.85, side: THREE.BackSide });
  const veinMat = new THREE.MeshBasicMaterial({ color: 0x39ff14, transparent: true, opacity: 0.85 });
  const capCols = [0x00f0ff, 0xff2bd6, 0xb026ff, 0x39ff14];

  for (const hd of defs) {
    const s0 = hd.frac * tr.length;
    const len = hd.len ?? 28;
    const segs = 7;
    const ds = len / segs;
    const R = tr.halfW + 3.0; // wide open drive-through interior!

    for (let i = 0; i < segs; i++) {
      const si = s0 + (i + 0.5) * ds;
      const sm = tr.sample(si);
      const segG = new THREE.Group();
      segG.position.copy(sm.pos);
      segG.up.copy(sm.up);
      segG.lookAt(_V.copy(sm.pos).add(sm.tan));

      // gnarled hollow arch (semi-cylinder shell over the road)
      const wobble = 1 + Math.sin(i * 1.4) * 0.06;
      const archG = new THREE.CylinderGeometry(R * wobble, R * (1 + Math.cos(i) * 0.05), ds * 1.18, 16, 1, true, 0, Math.PI);
      archG.rotateZ(-Math.PI / 2);
      archG.rotateY(Math.PI / 2);
      const outer = new THREE.Mesh(archG, outerMat);
      outer.position.y = -0.5;
      segG.add(outer);

      const innerG = new THREE.CylinderGeometry((R - 0.85) * wobble, (R - 0.85) * wobble, ds * 1.16, 14, 1, true, 0, Math.PI);
      innerG.rotateZ(-Math.PI / 2);
      innerG.rotateY(Math.PI / 2);
      const inner = new THREE.Mesh(innerG, innerMat);
      inner.position.y = -0.5;
      segG.add(inner);

      // thick bark lip rings at entrance and exit
      if (i === 0 || i === segs - 1) {
        const lipG = new THREE.TorusGeometry(R - 0.25, 1.35, 8, 22, Math.PI);
        const lip = new THREE.Mesh(lipG, outerMat);
        lip.position.set(0, -0.4, i === 0 ? -ds * 0.5 : ds * 0.5);
        segG.add(lip);

        // giant off-road root buttresses + solid colliders ONLY outside the road
        for (const sg of [-1, 1]) {
          const root = new THREE.Mesh(new THREE.ConeGeometry(2.6, 8.5, 7), outerMat);
          root.position.set(sg * (R + 2.4), 2.8, i === 0 ? -ds * 0.4 : ds * 0.4);
          root.rotation.z = sg * 0.45;
          segG.add(root);

          const colD = sg * (tr.halfW + 3.8);
          const cp = tr.point(si, colD, 0);
          tr.colliders.push({ x: cp.x, y: cp.y, z: cp.z, radius: 2.2, halfHeight: 8, s: si, d: colD, label: "hollow-tree-wall" });
        }
      }

      // glowing psychedelic moss veins & mushrooms lining the inside walls
      if (i % 2 === 1) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(R - 1.05, 0.22, 6, 18, Math.PI), veinMat);
        rib.position.y = -0.4;
        segG.add(rib);
        for (const sg of [-1, 1]) {
          const col = capCols[(i + (sg > 0 ? 1 : 0)) % capCols.length];
          const cap = new THREE.Mesh(new THREE.SphereGeometry(1.15, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshBasicMaterial({ color: col }));
          cap.position.set(sg * (R - 1.7), 3.2 + (i % 3) * 1.4, 0);
          cap.rotation.z = sg * 1.1;
          segG.add(cap);
        }
      }

      // gnarled exterior top branches
      if (i % 2 === 0) {
        for (const sg of [-1, 1]) {
          const br = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.85, 7, 7), outerMat);
          br.position.set(sg * (R * 0.55), R + 1.5, 0);
          br.rotation.z = -sg * 0.55;
          segG.add(br);
        }
      }

      G.add(segG);
    }
  }
}

// ---------- 5. Off-Road Living Haunted Trees ----------
export function buildLivingTrees(tr: Track, G: THREE.Group): LivingTree[] {
  const defs = tr.def.livingTrees; if (!defs?.length) return [];
  const bTex = barkTex(true);
  tr.textures.push(bTex);
  const trunkMat = new THREE.MeshStandardMaterial({ map: bTex, color: 0x522970, emissive: 0x1a0628, emissiveIntensity: 0.45, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3a0f66, emissive: 0x7b1fa2, emissiveIntensity: 0.45, roughness: 0.8, flatShading: true });
  const out: LivingTree[] = [];

  for (const ltd of defs) {
    const s = ltd.frac * tr.length;
    const side = ltd.side;
    const baseD = side * (tr.halfW + 4.8); // strictly OFF the road!

    const root = new THREE.Group();
    placeOnTrack(tr, root, s, baseD, -0.2);

    // pivot at ground level so the whole living tree leans over into the road!
    const pivot = new THREE.Group();
    root.add(pivot);

    // gnarled trunk + roots
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.95, 11.5, 9), trunkMat);
    trunk.position.y = 5.75;
    pivot.add(trunk);
    for (let r = 0; r < 4; r++) {
      const a = (r / 4) * Math.PI * 2;
      const rt = new THREE.Mesh(new THREE.ConeGeometry(0.7, 3.2, 6), trunkMat);
      rt.position.set(Math.cos(a) * 1.4, 0.8, Math.sin(a) * 1.4);
      rt.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6);
      pivot.add(rt);
    }

    // eerie glowing eyes & crooked haunted mouth facing the road (inward = -side along local X)
    const inward = side; // local +X is -sm.right, so +side points inward toward road
    const baseEyeHex = 0x39ff14;
    const eyes = new THREE.MeshBasicMaterial({ color: baseEyeHex });
    const mouth = new THREE.MeshBasicMaterial({ color: 0xd84bff });
    // eerie glowing eyes + haunted mouth angled toward oncoming karts (-Z) and the road (inward)
    for (const ex of [-0.52, 0.52]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6), eyes);
      eye.scale.set(1.25, 1.1, 0.7);
      eye.position.set(ex + inward * 0.45, 6.0, -1.28);
      pivot.add(eye);
    }
    const mMesh = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.62, 0.3), mouth);
    mMesh.position.set(inward * 0.45, 4.4, -1.34);
    mMesh.rotation.z = -inward * 0.14;
    pivot.add(mMesh);

    // twisted canopy puffs
    for (const [ox, oy, oz, rad] of [[0, 12.2, 0, 3.6], [inward * 2.2, 11.0, 1.4, 2.5], [inward * 1.8, 10.8, -1.6, 2.4], [-inward * 1.6, 11.5, 0, 2.7]]) {
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), leafMat);
      puff.position.set(ox, oy, oz);
      pivot.add(puff);
    }

    // long reaching branch-arms extending toward the road to swipe at passing karts
    const arms: THREE.Group[] = [];
    for (const az of [-1.2, 1.2]) {
      const armPivot = new THREE.Group();
      armPivot.position.set(inward * 0.9, 6.2, az);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.55, 7.2, 7), trunkMat);
      upper.rotation.z = inward * (Math.PI / 2 - 0.15);
      upper.position.set(inward * 3.5, 0.4, 0);
      armPivot.add(upper);
      // claw-like twigs at the tip
      for (const tz of [-0.6, 0, 0.6]) {
        const twig = new THREE.Mesh(new THREE.ConeGeometry(0.18, 2.4, 5), trunkMat);
        twig.rotation.z = inward * (Math.PI / 2 + 0.35);
        twig.position.set(inward * 7.2, -0.35, tz);
        armPivot.add(twig);
      }
      pivot.add(armPivot);
      arms.push(armPivot);
    }

    G.add(root);

    // solid off-road collider at the trunk base (outside the road)
    const cp = tr.point(s, baseD, 0);
    tr.colliders.push({ x: cp.x, y: cp.y, z: cp.z, radius: 1.9, halfHeight: 8, s, d: baseD, label: "living-tree" });

    // lane zone covered when the tree leans over into the road
    const hitDMin = side > 0 ? 0.5 : -tr.halfW - 0.5;
    const hitDMax = side > 0 ? tr.halfW + 0.5 : -0.5;
    out.push({
      s, side, baseD, period: ltd.period ?? 4.6, phase: ltd.phase ?? 0,
      lean: 0, danger: false, telegraph: false, hitDMin, hitDMax,
      pivot, arms, eyes, mouth, baseEyeHex,
    });
  }
  return out;
}

// ---------- Per-frame animation ----------
export function updateDirtFeatures(tr: Track, t: number) {
  // 1. Road-crossing creatures
  for (const c of tr.crossers) {
    // cycle: 0..0.38 cross L->R, 0.38..0.50 pause R, 0.50..0.88 cross R->L, 0.88..1.00 pause L
    const u = ((t * c.speed * 0.22 + c.phase) % 1 + 1) % 1;
    let frac = 0, dir = 1, moving = true;
    if (u < 0.38) { frac = u / 0.38; dir = 1; }
    else if (u < 0.5) { frac = 1; dir = -1; moving = false; }
    else if (u < 0.88) { frac = 1 - (u - 0.5) / 0.38; dir = -1; }
    else { frac = 0; dir = 1; moving = false; }

    c.d = THREE.MathUtils.lerp(-c.halfW, c.halfW, frac);
    const sm = tr.sample(c.s);
    const hop = moving ? Math.abs(Math.sin(t * (c.kind === "frog" ? 8.5 : 13) + c.phase * 10)) * (c.kind === "frog" ? 1.55 : 0.45) : 0;
    c.mesh.position.copy(sm.pos).addScaledVector(sm.right, c.d).addScaledVector(sm.up, 0.06 + hop);
    c.mesh.up.copy(sm.up);
    c.mesh.lookAt(_V2.copy(c.mesh.position).addScaledVector(sm.right, dir));
    for (let li = 0; li < c.legs.length; li++) {
      c.legs[li].rotation.x = moving ? Math.sin(t * 16 + li * Math.PI) * 0.65 : 0;
    }
  }

  // 2. Hole-jumping burrow creatures
  for (const b of tr.burrows) {
    const u = (((t + b.phase) % b.period) + b.period) % b.period / b.period;
    // 0..0.48 underground, 0.48..0.64 telegraph rumble, 0.64..0.94 high jump out of hole, 0.94..1.0 settle
    if (u < 0.48) {
      b.emergeY = 0; b.active = false; b.telegraph = false;
      b.critter.visible = false;
      b.dirtRing.scale.setScalar(1);
    } else if (u < 0.64) {
      const k = (u - 0.48) / 0.16;
      b.emergeY = 0.25 * k; b.active = false; b.telegraph = true;
      b.critter.visible = true;
      b.critter.position.y = -1.5 + k * 0.9;
      b.dirtRing.scale.setScalar(1 + Math.sin(t * 42) * 0.08);
    } else if (u < 0.94) {
      const k = (u - 0.64) / 0.30; // 0..1 parabolic jump
      const arc = Math.sin(k * Math.PI);
      b.emergeY = 0.35 + arc * 3.1;
      b.active = true; b.telegraph = false;
      b.critter.visible = true;
      b.critter.position.y = -0.3 + arc * 2.95;
      b.critter.rotation.y = Math.sin(k * Math.PI * 2) * 0.45;
      b.dirtRing.scale.setScalar(1);
    } else {
      b.emergeY = 0; b.active = false; b.telegraph = false;
      b.critter.visible = false;
      b.dirtRing.scale.setScalar(1);
    }
  }

  // 3. Off-road living haunted trees leaning over to hit karts in the road
  for (const lt of tr.livingTrees) {
    const u = (((t + lt.phase) % lt.period) + lt.period) % lt.period / lt.period;
    // 0..0.46 alive idle sway, 0.46..0.62 eye-flare telegraph + rear back, 0.62..0.84 lean into road & swipe, 0.84..1.0 recoil
    let lean = 0;
    if (u < 0.46) {
      lean = Math.sin(t * 2.1 + lt.phase) * 0.06;
      lt.danger = false; lt.telegraph = false;
      lt.eyes.color.setHex(lt.baseEyeHex);
      lt.mouth.color.setHex(0xd84bff);
    } else if (u < 0.62) {
      const k = (u - 0.46) / 0.16;
      lean = -0.1 * Math.sin(k * Math.PI); // rear back slightly before slamming!
      lt.danger = false; lt.telegraph = true;
      lt.eyes.color.setHex(Math.floor(t * 16) % 2 ? 0xff1a55 : 0xffee00);
      lt.mouth.color.setHex(0xff1a55);
    } else if (u < 0.84) {
      const k = (u - 0.62) / 0.22;
      const slam = Math.sin(Math.min(1, k * 2.2) * (Math.PI / 2));
      lean = 0.72 * slam; // leans heavily over into the road!
      lt.danger = k > 0.15; lt.telegraph = false;
      lt.eyes.color.setHex(0xff1a55);
      lt.mouth.color.setHex(0xff6600);
    } else {
      const k = (u - 0.84) / 0.16;
      lean = 0.72 * (1 - k);
      lt.danger = false; lt.telegraph = false;
      lt.eyes.color.setHex(lt.baseEyeHex);
      lt.mouth.color.setHex(0xd84bff);
    }
    lt.lean = lean;
    // local X: +1 is right, -1 is left. Rotating around Z by +angle tilts +Y toward -X (inward from right side!)
    lt.pivot.rotation.z = -lt.side * lean;
    for (let ai = 0; ai < lt.arms.length; ai++) {
      lt.arms[ai].rotation.z = -lt.side * (lean * 0.45 + Math.sin(t * 3.5 + ai * 1.7) * 0.08);
    }
  }
}
