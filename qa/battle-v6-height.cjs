const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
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
  // Pin the kart where it is so the slow screenshot cannot drift past the spot.
  const pin = () => page.evaluate(() => { const b = window.__ckk.battle; if (!b.__origUpdate) b.__origUpdate = b.update.bind(b); const k = b.player; k.speed = 0; b.update = () => { k.speed = 0; }; });
  const unpin = () => page.evaluate(() => { const b = window.__ckk.battle; if (b.__origUpdate) { b.update = b.__origUpdate; b.__origUpdate = null; } });
  const camInfo = () => page.evaluate(() => { const b = window.__ckk.battle; const k = b.player; return { kart: [+k.x.toFixed(1), +k.jumpY.toFixed(2), +k.z.toFixed(1)], cam: b.camPos.toArray().map(v => +v.toFixed(2)), look: b.camLook.toArray().map(v => +v.toFixed(2)) }; });

  for (const [idx, id] of [[0, "donut"], [3, "lava"]]) {
    const R = {};
    await start(idx);
    await setP({ x: 0, z: 66, yaw: 0 });
    await page.keyboard.down("ArrowUp");
    let u = await driveUntil("k => k.z < 40.5", 2500);
    await page.keyboard.up("ArrowUp");
    await pin();
    await hideBanner();
    await frames(4);
    R.kartUnder = { x: u.x, z: u.z, y: u.y, maxY: Math.max(...u.ys), cam: await camInfo() };
    await page.screenshot({ path: "qa/bv6-" + id + "-under-cam.png" });
    R.afterShot = await camInfo();
    await unpin();

    await page.keyboard.down("ArrowUp");
    let u2 = await driveUntil("k => k.z < 28", 2500);
    await page.keyboard.up("ArrowUp");
    await pin();
    await frames(4);
    R.camUnder = { x: u2.x, z: u2.z, y: u2.y, cam: await camInfo() };
    await page.screenshot({ path: "qa/bv6-" + id + "-cam-under.png" });
    await unpin();

    await page.keyboard.down("ArrowUp");
    let u3 = await driveUntil("k => k.z < 16", 2500);
    await page.keyboard.up("ArrowUp");
    R.underExit = { x: u3.x, z: u3.z, y: u3.y, maxY: Math.max(...u3.ys) };

    await start(idx);
    await setP({ x: 108, z: 40, yaw: -Math.PI / 2 });
    await page.keyboard.down("ArrowUp");
    let c = await driveUntil("k => k.x < 50", 3000);
    R.climb = { x: c.x, y: c.y, maxY: Math.max(...c.ys), reached: c.x < 50 };
    await setP({ x: 40, z: 40, yaw: -Math.PI / 2, jumpY: 16 });
    let b1 = await driveUntil("k => k.x < -30", 3000);
    await page.keyboard.up("ArrowUp");
    R.bridgeCross = { endX: b1.x, endZ: b1.z, y: b1.y, minY: Math.min(...b1.ys) };
    await start(idx);
    await setP({ x: 32, z: 40, yaw: 0, jumpY: 16 });
    await page.keyboard.down("ArrowUp");
    let d = await driveUntil("k => k.jumpY < 0.05 && k.z < 15", 3000);
    await page.keyboard.up("ArrowUp");
    R.drop = { x: d.x, z: d.z, y: d.y, fallHeights: new Set(d.ys.filter(y => y > 0.3 && y < 15.8)).size, landed: d.y < 0.05 };
    res.arenas[id] = R;
  }
  await browser.close();
  console.log(JSON.stringify(res, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
