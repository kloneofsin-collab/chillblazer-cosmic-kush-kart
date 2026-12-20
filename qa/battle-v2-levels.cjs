const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
const URL = "http://localhost:4182/";
const res = { levels: {}, errors: [] };
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  page.on("pageerror", e => res.errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" || m.type() === "warning") res.errors.push(m.type() + ": " + m.text()); });
  await page.goto(URL, { waitUntil: "load" });
  await page.waitForTimeout(1200);
  const frames = async (n) => { for (let i = 0; i < n; i++) await page.evaluate(() => new Promise(r => requestAnimationFrame(() => r()))); };
  const start = async (i) => {
    await page.evaluate(i => { const g = window.__ckk; g.setMode("battle"); g.setBattleArena(i); g.startBattle(); }, i);
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 40000 });
    await page.evaluate(() => { const b = window.__ckk.battle; b.karts.slice(1).forEach(o => { o.eliminated = true; o.model.root.visible = false; }); document.getElementById("banner-msg").classList.remove("show"); document.getElementById("countdown").textContent = ""; });
  };
  const setP = async (o) => { await page.evaluate(o => { Object.assign(window.__ckk.battle.player, { speed: 0, yaw: 0, jumpY: 0, jumpVy: 0, airborne: false }, o); }, o); await frames(2); };
  // drive holding gas until predicate or maxFrames; record y trace
  const driveUntil = async (pred, maxFrames = 1500) => page.evaluate(([src, maxF]) => new Promise(resolve => {
    const f = eval(src); const ys = []; let n = 0;
    const step = () => { const k = window.__ckk.battle.player; ys.push(+k.jumpY.toFixed(2)); n++;
      if (f(k) || n > maxF) resolve({ n, ys, x: +k.x.toFixed(1), z: +k.z.toFixed(1), y: +k.jumpY.toFixed(2), r: +Math.hypot(k.x, k.z).toFixed(1) }); else requestAnimationFrame(step); };
    step();
  }), [pred, maxFrames]);
  const fallStats = (ys) => ({ distinctFallHeights: new Set(ys.filter(y => y > 0.3 && y < 6.8)).size, maxY: Math.max(...ys) });

  // DONUT
  await start(0);
  await setP({ x: 44, z: 0, yaw: Math.PI / 2 });
  await page.keyboard.down("ArrowUp");
  let r1 = await driveUntil("k => k.x > 92");
  res.levels.donut_rampUp = { x: r1.x, y: r1.y, frames: r1.n, maxY: Math.max(...r1.ys) };
  await page.screenshot({ path: "qa/bv2-donut-upper-deck.png" });
  // turn around, drive inward off the inner edge
  await page.evaluate(() => { window.__ckk.battle.player.yaw = -Math.PI / 2; });
  let r2 = await driveUntil("k => k.jumpY < 0.05 && k.x < 78");
  await page.keyboard.up("ArrowUp");
  res.levels.donut_dropOff = { x: r2.x, y: r2.y, ...fallStats(r2.ys) };
  await page.screenshot({ path: "qa/bv2-donut-after-drop.png" });
  // drive under deck on level 1 at 25 degrees
  const a = 25 * Math.PI / 180;
  await setP({ x: Math.cos(a) * 62, z: Math.sin(a) * 62, yaw: Math.PI / 2 - a });
  await page.keyboard.down("ArrowUp");
  let r3 = await driveUntil("k => Math.hypot(k.x, k.z) > 104");
  await page.keyboard.up("ArrowUp");
  res.levels.donut_underDeck = { r: r3.r, y: r3.y, maxY: Math.max(...r3.ys) };
  await page.screenshot({ path: "qa/bv2-donut-under-deck.png" });

  // LAVA
  await start(3);
  await setP({ x: 0, z: -106, yaw: Math.PI });
  await page.keyboard.down("ArrowUp");
  let l1 = await driveUntil("k => k.z > -60");
  res.levels.lava_rampUp = { z: l1.z, y: l1.y, maxY: Math.max(...l1.ys) };
  await page.screenshot({ path: "qa/bv2-lava-upper-bridge.png" });
  // drive off side of bridge toward +X
  await page.evaluate(() => { const k = window.__ckk.battle.player; k.yaw = Math.PI / 2; });
  let l2 = await driveUntil("k => k.jumpY < 0.05 && k.x > 12");
  await page.keyboard.up("ArrowUp");
  res.levels.lava_dropOff = { x: l2.x, z: l2.z, y: l2.y, ...fallStats(l2.ys) };
  // drive across bridge to far side then check staying on level 2
  await setP({ x: 0, z: -70, yaw: Math.PI, jumpY: 7 });
  await page.keyboard.down("ArrowUp");
  let l3 = await driveUntil("k => k.z > 70");
  await page.keyboard.up("ArrowUp");
  res.levels.lava_crossBridgeTop = { z: l3.z, y: l3.y, minY: Math.min(...l3.ys) };
  // underneath along z=6.5
  await setP({ x: -100, z: 6.5, yaw: Math.PI / 2 });
  await page.keyboard.down("ArrowUp");
  let l4 = await driveUntil("k => k.x > 30");
  await page.keyboard.up("ArrowUp");
  res.levels.lava_underBridge = { x: l4.x, y: l4.y, maxY: Math.max(...l4.ys) };

  // balloon closeups
  for (const [idx, id] of [[0, "donut"], [1, "haunted"], [2, "beach"], [3, "volcano"]]) {
    await start(idx);
    await page.waitForTimeout(400);
    await page.screenshot({ path: "qa/bv2-arena-" + id + ".png" });
    await page.evaluate(() => { const b = window.__ckk.battle;
      b.updateCamera = function (camera) { const k = this.player; const fx = Math.sin(k.yaw), fz = -Math.cos(k.yaw); camera.position.set(k.x - fx * 6.5 + 2.2, k.pos.y + 3.6, k.z - fz * 6.5); camera.lookAt(k.x, k.pos.y + 2.6, k.z); camera.fov = 55; camera.updateProjectionMatrix(); }; });
    await frames(3);
    await page.screenshot({ path: "qa/bv2-balloons-" + id + ".png" });
  }
  await browser.close();
  console.log(JSON.stringify(res, null, 2));
})().catch(e => { console.error(e); process.exit(1); });
