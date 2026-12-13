const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await (await browser.newContext({ viewport: { width: 1024, height: 576 } })).newPage();
  await page.goto("http://localhost:4188/", { waitUntil: "load" }); await page.waitForTimeout(2500); await page.click("#btn-play"); await page.waitForTimeout(400);
  const list = (process.env.T || "0,1,2,3,4,5,6,7,8,9,10,11").split(",").map(Number); const fr = (process.env.F || "0.3,0.62").split(",").map(Number);
  for (const t of list) {
    await page.evaluate(t => { const g = window.__ckk; g.setMode("single", Math.floor(t / 4)); g.setTrack(t); g.startSetupRace(); }, t);
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 30000 });
    for (const f of fr) {
      await page.evaluate(f => { const g = window.__ckk; const k = g.karts[0]; k.s = g.track.length * f; k.d = 0; k.speed = 0; k.yaw = 0; g.karts.slice(1).forEach((o, i) => { o.s = k.s + 25 + i * 9; o.speed = 0; }); document.getElementById("banner-msg").classList.remove("show"); }, f);
      await page.waitForTimeout(2600);
      await page.screenshot({ path: "qa/w-shot" + t + "-" + Math.round(f * 100) + ".png" });
    }
  }
  await browser.close();
})();
