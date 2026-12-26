const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
const DECK = Number(process.env.DECK || 16);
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
  const start = async (i) => {
    await page.evaluate(i => { const g = window.__ckk; g.setMode("battle"); g.setBattleArena(i); g.startBattle(); }, i);
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 60000 });
    await page.evaluate(() => { const b = window.__ckk.battle; b.karts.slice(1).forEach(o => { o.eliminated = true; o.model.root.visible = false; });
      b.arena.itemBoxes.forEach(ib => { ib.respawn = 1e9; ib.mesh.visible = false; }); });
    await hideBanner();
  };
  const setP = async (o) => { await page.evaluate(o => { Object.assign(window.__ckk.battle.player, { speed: 0, yaw: 0, jumpY: 0, jumpVy: 0, airborne: false, item: null }, o); }, o); await frames(2); };
  const driveUntil = async (pred, maxFrames = 2500) => page.evaluate(([src, maxF]) => new Promise(resolve => {
    const f = eval(src); const ys = []; let n = 0;
    const step = () => { const k = window.__ckk.battle.player; ys.push(+k.jumpY.toFixed(2)); n++;
      if (f(k) || n > maxF) resolve({ n, ys, x: +k.x.toFixed(1), z: +k.z.toFixed(1), y: +k.jumpY.toFixed(2) }); else requestAnimationFrame(step); };
    step();
  }), [pred, maxFrames]);

  for (const [idx, id] of [[0, "donut"], [3, "lava"]]) {
    const R = {};
    // normal chase camera, driving under the north wooden bridge on Level 1 (along +X at z=40)
    await start(idx);
    await setP({ x: 0, z: 66, yaw: 0 });
    await page.keyboard.down("ArrowUp");
    let u = await driveUntil("k => k.z < 47", 2500);
    await hideBanner();
    await page.waitForTimeout(300);
    R.underChase = { x: u.x, z: u.z, y: u.y, maxY: Math.max(...u.ys) };
    R.cam = await page.evaluate(() => { const c = window.__ckk.renderer ? null : null; return null; });
    await page.screenshot({ path: "qa/bv6-" + id + "-under-cam.png" });
    let u2 = await driveUntil("k => k.z < 26", 2500);
    await page.keyboard.up("ArrowUp");
    R.underExit = { x: u2.x, y: u2.y, maxY: Math.max(...u2.ys) };

    // ramp climb: NE ramp, outer low end, drive -X
    await start(idx);
    await setP({ x: 108, z: 40, yaw: -Math.PI / 2 });
    await page.keyboard.down("ArrowUp");
    let c = await driveUntil("k => k.x < 50", 3000);
    R.climb = { x: c.x, y: c.y, maxY: Math.max(...c.ys), reached: c.x < 50 };

    // cross north bridge westward
    await setP({ x: 40, z: 40, yaw: -Math.PI / 2, jumpY: DECK });
    let b1 = await driveUntil("k => k.x < -30", 3000);
    await page.keyboard.up("ArrowUp");
    R.bridgeCross = { endX: b1.x, endZ: b1.z, y: b1.y, minY: Math.min(...b1.ys) };

    // drop off NE block south edge
    await start(idx);
    await setP({ x: 32, z: 40, yaw: 0, jumpY: DECK });
    await page.keyboard.down("ArrowUp");
    let d = await driveUntil("k => k.jumpY < 0.05 && k.z < 15", 3000);
    await page.keyboard.up("ArrowUp");
    R.drop = { x: d.x, z: d.z, y: d.y, fallHeights: new Set(d.ys.filter(y => y > 0.3 && y < DECK - 0.2)).size, landed: d.y < 0.05 };
    res.arenas[id] = R;
  }
  await browser.close();
  console.log(JSON.stringify(res, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
