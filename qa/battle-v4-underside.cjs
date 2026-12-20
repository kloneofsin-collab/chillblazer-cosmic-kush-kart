const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("http://localhost:4182/", { waitUntil: "load" });
  await page.waitForTimeout(1200);
  const shot = async (arena, name, kart, cam) => {
    await page.evaluate(i => { const g = window.__ckk; g.setMode("battle"); g.setBattleArena(i); g.startBattle(); }, arena);
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 60000 });
    await page.evaluate(([kart, cam]) => {
      const b = window.__ckk.battle;
      b.karts.slice(1).forEach(o => { o.eliminated = true; o.model.root.visible = false; });
      Object.assign(b.player, { speed: 0, jumpY: 0, airborne: false }, kart); b.player.model.root.traverse(o => { o.visible = false; });
      document.getElementById("banner-msg")?.classList.remove("show");
      const c = document.getElementById("countdown"); if (c) c.textContent = "";
      b.updateCamera = function (camera) { camera.position.set(...cam.pos); camera.lookAt(...cam.look); camera.fov = 70; camera.updateProjectionMatrix(); };
    }, [kart, cam]);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: "qa/" + name + ".png" });
  };
  // donut: under ring (r 80..112), look up and outward; plus ramp underside
  await shot(0, process.env.TAG + "-donut-underside", { x: 90, z: 0, yaw: Math.PI / 2 }, { pos: [84, 1.3, -4], look: [104, 5.6, 14] });
  await shot(0, process.env.TAG + "-donut-ramp-underside", { x: 66, z: 25, yaw: 0 }, { pos: [60, 1.2, 22], look: [68, 3.5, 2] });
  // lava: under the X bridge (along x, z within +-12), look up
  await shot(3, process.env.TAG + "-lava-underside", { x: -45, z: 0, yaw: Math.PI / 2 }, { pos: [-62, 1.3, -3], look: [-34, 5.6, 9] });
  await shot(3, process.env.TAG + "-lava-ramp-underside", { x: 0, z: -90, yaw: 0 }, { pos: [20, 1.2, -84], look: [2, 3.5, -100] });
  console.log(JSON.stringify(errors));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
