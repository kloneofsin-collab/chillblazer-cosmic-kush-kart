const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
const res = { errors: [], race: null, battle: null, pickup: null };
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await (await browser.newContext({ viewport: { width: 1100, height: 700 } })).newPage();
  page.setDefaultTimeout(25000);
  page.on("pageerror", e => res.errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") res.errors.push(m.text()); });
  await page.goto("http://localhost:4182/", { waitUntil: "load" });
  await page.waitForTimeout(900);

  // Race-track item box reference
  await page.evaluate(() => { const g = window.__ckk; g.setMode("single"); g.setTrack(0); g.startRace(); });
  await page.waitForFunction(() => window.__ckk.mode === "race" || window.__ckk.mode === "countdown", null, { timeout: 30000 });
  await page.waitForTimeout(2500);
  res.race = await page.evaluate(() => {
    const b = window.__ckk.track.itemBoxes[0];
    const m = b.mesh;
    return { count: window.__ckk.track.itemBoxes.length, size: m.geometry.parameters, children: m.children.map(c => c.type + ":" + (c.geometry?.type || "")), opacity: m.material.opacity, emissive: m.material.emissiveIntensity, y: +m.position.y.toFixed(2) };
  });
  await page.screenshot({ path: "qa/bv8-race-boxes.png", timeout: 20000 });

  // Battle item boxes
  await page.evaluate(() => { const g = window.__ckk; g.setMode("battle"); g.setBattleArena(0); g.startBattle(); });
  await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 30000 });
  await page.evaluate(() => {
    const b = window.__ckk.battle;
    b.karts.slice(1).forEach(o => { o.eliminated = true; o.model.root.visible = false; });
    const box = b.arena.itemBoxes.find(ib => ib.level === 1 && Math.hypot(ib.x, ib.z) > 20) || b.arena.itemBoxes[0];
    Object.assign(b.player, { x: box.x, z: box.z + 14, yaw: 0, speed: 0, jumpY: 0, airborne: false });
    window.__box = box;
  });
  await page.waitForTimeout(700);
  res.battle = await page.evaluate(() => {
    const boxes = window.__ckk.battle.arena.itemBoxes;
    const m = boxes[0].mesh;
    return {
      count: boxes.length,
      level2: boxes.filter(b => b.level === 2).length,
      size: m.geometry.parameters,
      children: m.children.map(c => c.type + ":" + (c.geometry?.type || "")),
      opacity: m.material.opacity,
      emissive: m.material.emissiveIntensity,
      y: +m.position.y.toFixed(2),
      mapIsQuestion: !!m.material.map,
    };
  });
  await page.screenshot({ path: "qa/bv8-battle-boxes.png", timeout: 20000 });

  // Pickup
  res.pickup = await page.evaluate(() => {
    const b = window.__ckk.battle;
    const box = window.__box;
    Object.assign(b.player, { x: box.x, z: box.z, speed: 0, item: null, rolling: 0, jumpY: box.floorY });
    for (let i = 0; i < 8; i++) b.update(1 / 60, true, { gas: false, brake: false, left: false, right: false, drift: false, fire: false });
    return { respawn: +box.respawn.toFixed(2), visible: box.mesh.visible, rolling: +b.player.rolling.toFixed(2), level: box.level };
  });

  await browser.close();
  console.log(JSON.stringify(res, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
