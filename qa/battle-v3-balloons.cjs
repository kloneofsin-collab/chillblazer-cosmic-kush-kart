const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
const res = { pops: [], errors: [], info: {} };
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  for (const [name, vp] of [["desktop", { width: 1280, height: 800 }], ["phone", { width: 851, height: 393 }]]) {
    const page = await (await browser.newContext({ viewport: vp })).newPage();
    page.on("pageerror", e => res.errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") res.errors.push(m.text()); });
    await page.goto("http://localhost:4182/", { waitUntil: "load" });
    await page.waitForTimeout(1200);
    await page.evaluate(() => { const g = window.__ckk; g.setMode("battle"); g.setBattleArena(0); g.startBattle(); });
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 60000 });
    await page.evaluate(() => { document.getElementById("banner-msg")?.classList.remove("show"); const c = document.getElementById("countdown"); if (c) c.textContent = ""; });
    await page.keyboard.down("ArrowUp");
    await page.waitForTimeout(2500);
    await page.keyboard.up("ArrowUp");
    await page.waitForTimeout(800);
    await page.screenshot({ path: "qa/bv3-balloons-" + name + ".png" });
    if (name === "desktop") {
      res.info = await page.evaluate(() => {
        const p = window.__ckk.battle.player;
        return p.balloonMeshes.map(bg => { const bob = bg.userData.bob; const leaf = bob.children[0]; leaf.geometry.computeBoundingBox(); const bb = leaf.geometry.boundingBox; const wp = new THREE_V(leaf); return { slot: bg.userData.slot, size: [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z].map(v => +(v * leaf.scale.x).toFixed(3)), world: wp }; });
        function THREE_V(o) { o.updateWorldMatrix(true, false); const e = o.matrixWorld.elements; return [e[12], e[13], e[14]].map(v => +v.toFixed(2)); }
      });
      res.info.player = await page.evaluate(() => { const p = window.__ckk.battle.player; return [p.x, p.pos.y, p.z].map(v => +v.toFixed(2)); });
      for (let i = 0; i < 3; i++) {
        const n = await page.evaluate(() => { const b = window.__ckk.battle; const p = b.player; p.invuln = 0; b.damageKart(p); return { balloons: p.balloons, meshes: p.balloonMeshes.length, visible: p.balloonRig.children.length }; });
        res.pops.push(n);
        await page.waitForTimeout(1500);
        await page.screenshot({ path: "qa/bv3-pop-" + (2 - i) + ".png" });
      }
    }
    await page.close();
  }
  await browser.close();
  console.log(JSON.stringify(res, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
