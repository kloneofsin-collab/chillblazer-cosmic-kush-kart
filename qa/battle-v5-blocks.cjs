const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
const TAG = process.env.TAG || "bv5";
const res = { arenas: {}, errors: [] };
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  page.on("pageerror", e => res.errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") res.errors.push(m.text()); });
  await page.goto("http://localhost:4182/", { waitUntil: "load" });
  await page.waitForTimeout(1200);
  const frames = async (n) => { for (let i = 0; i < n; i++) await page.evaluate(() => new Promise(r => requestAnimationFrame(() => r()))); };
  const hideBanner = () => page.evaluate(() => { document.getElementById("banner-msg")?.classList.remove("show"); const c = document.getElementById("countdown"); if (c) c.textContent = ""; });
  const start = async (i, hideAI = true) => {
    await page.evaluate(i => { const g = window.__ckk; g.setMode("battle"); g.setBattleArena(i); g.startBattle(); }, i);
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 60000 });
    await page.evaluate((h) => { const b = window.__ckk.battle; if (h) b.karts.slice(1).forEach(o => { o.eliminated = true; o.model.root.visible = false; });
      // keep item boxes from distracting: freeze respawned boxes hidden for player tests
      if (h) b.arena.itemBoxes.forEach(ib => { ib.respawn = 1e9; ib.mesh.visible = false; });
    }, hideAI);
    await hideBanner();
  };
  const setP = async (o) => { await page.evaluate(o => { Object.assign(window.__ckk.battle.player, { speed: 0, yaw: 0, jumpY: 0, jumpVy: 0, airborne: false, item: null }, o); }, o); await frames(2); };
  const driveUntil = async (pred, maxFrames = 1500) => page.evaluate(([src, maxF]) => new Promise(resolve => {
    const f = eval(src); const ys = []; const xs = []; let n = 0;
    const step = () => { const k = window.__ckk.battle.player; ys.push(+k.jumpY.toFixed(2)); xs.push([+k.x.toFixed(1), +k.z.toFixed(1)]); n++;
      if (f(k) || n > maxF) resolve({ n, ys, xs, x: +k.x.toFixed(1), z: +k.z.toFixed(1), y: +k.jumpY.toFixed(2) }); else requestAnimationFrame(step); };
    step();
  }), [pred, maxFrames]);
  const cam = async (pos, look, hideKart = false) => { await page.evaluate(([pos, look, h]) => { const b = window.__ckk.battle; if (h) b.player.model.root.traverse(o => o.visible = false);
      b.updateCamera = function (camera) { camera.position.set(...pos); camera.lookAt(...look); camera.fov = 65; camera.updateProjectionMatrix(); }; }, [pos, look, hideKart]); await page.waitForTimeout(900); };
  const insideDepth = (xs) => { // deepest penetration of kart centre into any block footprint (blocks |x| in 21..59, |z| in 21..59)
    let deepest = 0;
    for (const [x, z] of xs) for (const sx of [1, -1]) for (const sz of [1, -1]) {
      const x0 = sx > 0 ? 21 : -59, x1 = sx > 0 ? 59 : -21, z0 = sz > 0 ? 21 : -59, z1 = sz > 0 ? 59 : -21;
      if (x > x0 && x < x1 && z > z0 && z < z1) deepest = Math.max(deepest, Math.min(x - x0, x1 - x, z - z0, z1 - z));
    }
    return +deepest.toFixed(2);
  };

  for (const [idx, id] of [[0, "donut"], [3, "lava"]]) {
    const R = {};
    // overview from Level 1
    await start(idx);
    await cam([0, 30, -125], [0, 6, 10], false);
    await page.screenshot({ path: "qa/" + TAG + "-" + id + "-blocks.png" });

    // Level 1 wall collision: drive +X into west face of NE block (x=21) at z=40
    await start(idx);
    await setP({ x: 0, z: 40, yaw: Math.PI / 2 });
    await page.keyboard.down("ArrowUp");
    let w = await driveUntil("k => false", 90);
    await page.keyboard.up("ArrowUp");
    R.wall = { endX: w.x, endZ: w.z, maxX: Math.max(...w.xs.map(p => p[0])), deepestInside: insideDepth(w.xs) };

    // ramp climb: NE ramp, low end x=89, high end x=59
    await start(idx);
    await setP({ x: 97, z: 40, yaw: -Math.PI / 2 });
    await page.keyboard.down("ArrowUp");
    let c = await driveUntil("k => k.x < 50", 2000);
    R.climb = { x: c.x, y: c.y, maxY: Math.max(...c.ys), frames: c.n, reached: c.x < 50 };

    // cross the north wooden bridge (z 33..47, x -21..21) westward onto the NW block
    await setP({ x: 40, z: 40, yaw: -Math.PI / 2, jumpY: 11 });
    let shot = false;
    const watcher = (async () => { await page.waitForFunction(() => Math.abs(window.__ckk.battle.player.x) < 3 && window.__ckk.battle.player.jumpY > 10, null, { timeout: 120000 }).catch(() => {}); })();
    let b1p = driveUntil("k => k.x < 0 && k.x > -3", 2500);
    let mid = await b1p;
    await hideBanner();
    await cam([mid.x + 22, 17.5, mid.z + 1], [mid.x - 30, 10, mid.z], false);
    await page.screenshot({ path: "qa/" + TAG + "-" + id + "-bridge.png" });
    await page.evaluate(() => { delete window.__ckk.battle.updateCamera; });
    let b1 = await driveUntil("k => k.x < -30", 2500);
    await page.keyboard.up("ArrowUp");
    R.bridgeCross = { midX: mid.x, midY: mid.y, endX: b1.x, endZ: b1.z, y: b1.y, minY: Math.min(...mid.ys, ...b1.ys) };

    // drop off open edge toward centre: NE block south edge z=21, yaw 0 faces -Z
    await start(idx);
    await setP({ x: 32, z: 40, yaw: 0, jumpY: 11 });
    await page.keyboard.down("ArrowUp");
    let d = await driveUntil("k => k.jumpY < 0.05 && k.z < 15", 2500);
    await page.keyboard.up("ArrowUp");
    R.drop = { x: d.x, z: d.z, y: d.y, fallHeights: new Set(d.ys.filter(y => y > 0.3 && y < 10.8)).size, landed: d.y < 0.05 };

    // drive under north bridge on level 1 along x at z=40 (between the blocks)
    await start(idx);
    await setP({ x: -18, z: 40, yaw: Math.PI / 2 });
    await page.keyboard.down("ArrowUp");
    let u = await driveUntil("k => k.x > 18", 2000);
    await page.keyboard.up("ArrowUp");
    R.under = { x: u.x, z: u.z, y: u.y, maxY: Math.max(...u.ys) };
    await cam([0, 2.0, 24], [0, 10.5, 44], true);
    await page.screenshot({ path: "qa/" + TAG + "-" + id + "-under-bridge.png" });
    res.arenas[id] = R;
  }

  // AI observation: park the player up on the NE rooftop so AI rivals chase up the ramps
  for (const [idx, id] of [[0, "donut"], [3, "lava"]]) {
    await start(idx, false);
    await page.evaluate(() => { Object.assign(window.__ckk.battle.player, { x: 40, z: 40, jumpY: 11, speed: 0 }); });
    const stats = await page.evaluate(() => new Promise(resolve => {
      const b = window.__ckk.battle; const s = b.karts.map(() => ({ up: false, bridge: false, down: false, insideBlock: 0, rampUp: false }));
      let n = 0;
      const blocks = b.arena.def.blocks;
      const step = () => {
        Object.assign(b.player, { x: 40, z: 40, jumpY: 11, speed: 0 });
        b.karts.forEach((k, i) => {
          if (i === 0) return;
          if (k.jumpY > 1 && k.jumpY < 9.5 && b.arena.onClimbRamp(k.x, k.z, 1)) s[i].rampUp = true;
          if (k.jumpY > 9.5) {
            s[i].up = true;
            const onBridge = (Math.abs(k.x) < 21 && Math.abs(Math.abs(k.z) - 40) < 7) || (Math.abs(k.z) < 21 && Math.abs(Math.abs(k.x) - 40) < 7);
            if (onBridge) s[i].bridge = true;
          } else if (s[i].up && k.jumpY < 0.5) s[i].down = true;
          if (k.jumpY < 9.5 && blocks.some(bb => k.x > bb.x0 + 0.5 && k.x < bb.x1 - 0.5 && k.z > bb.z0 + 0.5 && k.z < bb.z1 - 0.5) && !b.arena.onClimbRamp(k.x, k.z, 2)) s[i].insideBlock++;
        });
        if (++n > 4000) resolve({ s, frames: n }); else requestAnimationFrame(step);
      };
      step();
    }));
    res.arenas[id].ai = { climbedRamp: stats.s.filter(s => s.rampUp).length, reachedTop: stats.s.filter(s => s.up).length, crossedBridge: stats.s.filter(s => s.bridge).length, backDown: stats.s.filter(s => s.down).length, insideBlockFrames: stats.s.map(s => s.insideBlock) };
  }
  await browser.close();
  console.log(JSON.stringify(res, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
