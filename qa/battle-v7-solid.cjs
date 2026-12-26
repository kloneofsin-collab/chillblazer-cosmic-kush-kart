const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
const res = { checks: [], errors: [] };
const ok = (name, pass, info) => { res.checks.push({ name, pass: !!pass, ...info }); };
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  page.setDefaultTimeout(30000);
  page.on("pageerror", e => res.errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") res.errors.push(m.text()); });
  await page.goto("http://localhost:4182/", { waitUntil: "load" });
  await page.waitForTimeout(1000);
  const start = async (i) => { console.error("start", i, Date.now());
    await page.evaluate(i => { const g = window.__ckk; g.setMode("battle"); g.setBattleArena(i); g.startBattle(); }, i);
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 60000 });
    await page.evaluate(() => {
      const b = window.__ckk.battle;
      b.karts.slice(1).forEach(o => { o.eliminated = true; o.model.root.visible = false; });
      b.arena.itemBoxes.forEach(ib => { ib.respawn = 1e9; ib.mesh.visible = false; });
      // pause the live loop so physics only advances when the test steps it
      window.__ckk.battle && (window.__ckk.__paused = true);
    });
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => window.__ckk.mode === "paused", null, { timeout: 10000 });
  };
  const run = async (setup, steps) => page.evaluate(([setup, steps]) => {
    const b = window.__ckk.battle;
    const k = b.player;
    Object.assign(k, { speed: 0, yaw: 0, jumpY: 0, jumpVy: 0, airborne: false, item: null }, setup);
    const path = [];
    for (let i = 0; i < steps; i++) {
      b.update(1 / 60, true, { gas: true, brake: false, left: false, right: false, drift: false, fire: false });
      path.push([+k.x.toFixed(2), +k.z.toFixed(2), +k.jumpY.toFixed(2), !!k.airborne]);
    }
    return path;
  }, [setup, steps]);
  const end = (p) => p[p.length - 1];
  const maxY = (p) => Math.max(...p.map(q => q[2]));
  const anyAir = (p) => p.some(q => q[3]);
  const shot = async (path) => { try { await page.screenshot({ path, timeout: 15000 }); } catch (e) { res.errors.push("screenshot " + path + ": " + e.message); } };

  for (const [idx, id] of [[0, "donut"], [3, "lava"]]) {
    await start(idx); console.error("started", idx);
    let p = await run({ x: 81, z: 58, yaw: 0 }, 240);
    const minZ = Math.min(...p.map(q => q[1]));
    const inside = p.some(q => Math.abs(q[1] - 40) < 6.5 + 1.2 && q[0] > 59 && q[0] < 103 && q[2] < 1);
    ok(id + " drive-up ramp side blocked", minZ >= 40 + 6.5 + 1.6 && !inside, { minZ: +minZ.toFixed(2), end: end(p), maxY: maxY(p) });
    await shot("qa/bv7-" + id + "-ramp-side.png");

    // back of drive-up ramp is the tall high end against the block; approach from the block? blocked by block.
    // approach the high back from outside if exposed: skip, side is the exposed face.

    p = await run({ x: 108, z: 40, yaw: -Math.PI / 2 }, 520);
    ok(id + " drive-up ramp front climb to 16", maxY(p) >= 15.9 && end(p)[0] < 56, { end: end(p), maxY: maxY(p) });

    p = await run({ x: 0, z: 40, yaw: 0, jumpY: 16 }, 240);
    const minZB = Math.min(...p.map(q => q[1]));
    const minYB = Math.min(...p.map(q => q[2]));
    ok(id + " north bridge rail holds kart", minZB >= 33 + 0.8 && minYB > 14.5, { minZ: +minZB.toFixed(2), minY: minYB, end: end(p) });
    await shot("qa/bv7-" + id + "-bridge-rail.png");

    p = await run({ x: 40, z: 0, yaw: Math.PI / 2, jumpY: 16 }, 240);
    const maxXB = Math.max(...p.map(q => q[0]));
    ok(id + " east bridge rail holds kart", maxXB <= 47 - 0.8 && Math.min(...p.map(q => q[2])) > 14.5, { maxX: +maxXB.toFixed(2), end: end(p) });
  }

  for (const [idx, id] of [[0, "donut"], [1, "haunted"], [2, "beach"], [3, "lava"]]) {
    await start(idx); console.error("started", idx);
    const ramps = await page.evaluate(() => window.__ckk.battle.arena.def.ramps.map(r => ({ ...r })));
    const r = ramps[0];
    const backAlong = r.len / 2 + 9;
    const sx = r.x + r.dx * backAlong, sz = r.z + r.dz * backAlong;
    const yaw = Math.atan2(-r.dx, r.dz);
    let p = await run({ x: sx, z: sz, yaw }, 240);
    const alongs = p.map(q => (q[0] - r.x) * r.dx + (q[1] - r.z) * r.dz);
    const minAlong = Math.min(...alongs);
    ok(id + " jump ramp back blocked", minAlong >= r.len / 2 + 1.5, { minAlong: +minAlong.toFixed(2), backFace: +(r.len / 2).toFixed(2), end: end(p) });

    const ax = -r.dz, az = r.dx;
    const sideDist = r.halfW + 9;
    let p2 = await run({ x: r.x + ax * sideDist, z: r.z + az * sideDist, yaw: Math.atan2(-ax, az) }, 240);
    const acrosses = p2.map(q => (q[0] - r.x) * ax + (q[1] - r.z) * az);
    const minAcross = Math.min(...acrosses);
    // side near mid can be tall enough; if the kart slides along, still must not enter the footprint
    const entered = p2.some(q => {
      const al = (q[0] - r.x) * r.dx + (q[1] - r.z) * r.dz;
      const ac = (q[0] - r.x) * ax + (q[1] - r.z) * az;
      return Math.abs(ac) < r.halfW - 0.2 && al > -r.len / 2 + 1 && al < r.len / 2 - 0.2 && q[2] < 0.4;
    });
    ok(id + " jump ramp side blocked", !entered && minAcross >= r.halfW + 1.2, { minAcross: +minAcross.toFixed(2), side: r.halfW, entered, end: end(p2) });

    const frontAlong = -r.len / 2 - 14;
    let p3 = await run({ x: r.x + r.dx * frontAlong, z: r.z + r.dz * frontAlong, yaw: Math.atan2(r.dx, -r.dz) }, 280);
    ok(id + " jump ramp front lip launches", anyAir(p3) && maxY(p3) > 2.2, { maxY: maxY(p3), airborne: anyAir(p3), end: end(p3) });
  }

  const propTest = async (idx, id, px, pz, label, pr) => {
    await start(idx); console.error("started", idx);
    const p = await run({ x: px, z: pz + pr + 12, yaw: 0 }, 240);
    let minD = Infinity;
    for (const q of p) minD = Math.min(minD, Math.hypot(q[0] - px, q[1] - pz));
    ok(id + " " + label + " solid", minD >= pr + 1.5, { minD: +minD.toFixed(2), r: pr, end: end(p) });
  };
  console.error("prop"); await propTest(0, "donut", 0, 0, "central donut core", 13);
  console.error("prop"); await propTest(1, "haunted", 52, 40, "mushroom stem", 7.5);
  console.error("prop"); await propTest(1, "haunted", -17, 8, "hollow-tree corner trunk", 5.2);
  console.error("prop"); await propTest(2, "beach", 42, 42, "tiki totem", 5.5);
  console.error("prop"); await propTest(2, "beach", 80, 80, "umbrella pole", 4.4);
  console.error("prop"); await propTest(2, "beach", 84, 0, "umbrella pole east", 4.2);

  await start(1);
  let p = await run({ x: 0, z: 40, yaw: 0 }, 360);
  ok("haunted hollow-tree Z arch passable", Math.min(...p.map(q => q[1])) < -20, { minZ: Math.min(...p.map(q => q[1])), end: end(p) });
  p = await run({ x: -40, z: 0, yaw: Math.PI / 2 }, 360);
  ok("haunted hollow-tree X arch passable", Math.max(...p.map(q => q[0])) > 20, { maxX: Math.max(...p.map(q => q[0])), end: end(p) });

  await start(0);
  p = await run({ x: 40, z: 70, yaw: 0 }, 240);
  ok("donut fort block wall solid", Math.min(...p.map(q => q[1])) >= 59 + 1.5, { minZ: +Math.min(...p.map(q => q[1])).toFixed(2), end: end(p) });

  await start(3);
  const bz = await page.evaluate(() => {
    const b = window.__ckk.battle;
    const props = b.arena.def.pillars.filter(p => p.solidOnly);
    const target = props.find(p => Math.abs(p.x - 56) < 0.1 && Math.abs(p.z - 56) < 0.1) || props[0];
    const hit = b.arena.resolvePillars(target.x, target.z - 0.2, 2.0, 16);
    const mouth = b.arena.resolvePillars(59 - 1.0, 40, 2.0, 16);
    return { count: props.length, target, hit, mouthBlocked: mouth.hit, mouth };
  });
  ok("lava rooftop brazier solid", bz.count > 0 && bz.hit.hit && Math.hypot(bz.hit.x - bz.target.x, bz.hit.z - bz.target.z) >= bz.target.r + 1.9, bz);
  ok("lava ramp mouth not blocked by battlement collider", !bz.mouthBlocked, { mouth: bz.mouth });

  await start(0);
  const proj = await page.evaluate(() => {
    const b = window.__ckk.battle;
    const k = b.player;
    Object.assign(k, { x: 81, z: 70, yaw: 0, speed: 0, jumpY: 0 });
    const mesh = k.model.root.clone();
    b.projs.push({ kind: "rocket", x: 81, z: 58, y: 1.1, vx: 0, vz: -40, vy: 0, life: 4, bounces: 0, owner: k, mesh });
    const seen = [];
    for (let n = 0; n < 180; n++) {
      b.update(1 / 60, true, { gas: false, brake: false, left: false, right: false, drift: false, fire: false });
      const pr = b.projs.find(q => q.kind === "rocket");
      if (pr) seen.push([+pr.x.toFixed(2), +pr.z.toFixed(2), +pr.y.toFixed(2)]);
      else break;
    }
    return { seen, gone: !b.projs.some(q => q.kind === "rocket") };
  });
  const crossed = proj.seen.some(q => q[1] < 40 + 6.5 && q[1] > 40 - 6.5 && q[0] > 60 && q[0] < 102);
  ok("donut projectile blocked by drive-up ramp side", !crossed && proj.seen.length > 0, { samples: proj.seen.length, last: proj.seen[proj.seen.length - 1], gone: proj.gone, minZ: proj.seen.length ? Math.min(...proj.seen.map(q => q[1])) : null });

  await browser.close();
  res.failed = res.checks.filter(c => !c.pass).map(c => c.name);
  console.log(JSON.stringify(res, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
