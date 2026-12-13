
const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
const URL = process.env.URL || "http://localhost:4179/";
const fit = (id) => { const s = document.getElementById(id); return s.scrollHeight + "/" + s.clientHeight + " w " + s.scrollWidth + "/" + s.clientWidth; };
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const errs = [];
  for (const [name, vp, mob] of [["desktop", { width: 1024, height: 576 }, false], ["phone-land", { width: 851, height: 393 }, true], ["phone-port", { width: 393, height: 851 }, true], ["desktop-sm", { width: 1280, height: 720 }, false]]) {
    const ctx = await browser.newContext({ viewport: vp, isMobile: mob, hasTouch: mob }); const page = await ctx.newPage();
    page.on("console", m => { if (m.type() === "error" || m.type() === "warning") errs.push(name + ": " + m.text()); });
    page.on("pageerror", e => errs.push(name + " PAGEERROR: " + e.message));
    await page.goto(URL, { waitUntil: "load" }); await page.waitForTimeout(2500);
    if (mob) await page.tap("#btn-play"); else await page.click("#btn-play"); await page.waitForTimeout(800);
    await page.evaluate(() => new Promise(r => { const ims = [...document.querySelectorAll("#cards img")]; let n = 0; ims.forEach(i => i.complete && i.naturalWidth ? ++n >= ims.length && r() : (i.onload = i.onerror = () => ++n >= ims.length && r())); setTimeout(r, 5000); }));
    await page.screenshot({ path: "qa/a-setup-" + name + ".png" });
    console.log(name, "setup fit", await page.evaluate(fit, "select"), "cards imgs", JSON.stringify(await page.evaluate(() => [...document.querySelectorAll("#cards img")].map(i => i.getAttribute("src").split("/").pop() + ":" + Math.round(i.getBoundingClientRect().width) + "x" + Math.round(i.getBoundingClientRect().height)))));
    // circuit to standings
    await page.evaluate(() => { const g = window.__ckk; g.setMode("circuit", 1); g.startSetupRace(); });
    await page.waitForTimeout(4500); await page.evaluate(() => window.__ckk.finishNow());
    await page.waitForSelector("#results:not(.hidden)", { timeout: 40000 }); await page.waitForTimeout(600);
    await page.screenshot({ path: "qa/a-standings-" + name + ".png" });
    console.log(name, "standings fit", await page.evaluate(fit, "results"));
    for (let r = 1; r < 4; r++) {
      await page.click("#btn-gp-next"); await page.waitForTimeout(4500); await page.evaluate(() => window.__ckk.finishNow());
      if (r < 3) { await page.waitForSelector("#results:not(.hidden)", { timeout: 40000 }); }
    }
    await page.waitForSelector("#ceremony:not(.hidden)", { timeout: 40000 });
    await page.waitForTimeout(1800); await page.screenshot({ path: "qa/a-stage-a-" + name + ".png" });
    await page.waitForTimeout(4500); await page.click("#btn-cer-more"); await page.waitForTimeout(500);
    await page.screenshot({ path: "qa/a-stage-b-" + name + ".png" });
    console.log(name, "stage", await page.evaluate(() => { const s = window.__ckk.stage; return "jumbo=" + !!s.jumbo + " geo=" + window.__ckk.renderer.info.memory.geometries + " tex=" + window.__ckk.renderer.info.memory.textures; }));
    console.log(name, "cer card", await page.evaluate(() => { const c = document.getElementById("cer-card").getBoundingClientRect(); return Math.round(c.width) + "x" + Math.round(c.height) + " at " + Math.round(c.left) + "," + Math.round(c.top); }));
    await page.click("#btn-cer-setup"); await page.waitForTimeout(800);
    console.log(name, "after setup", await page.evaluate(() => window.__ckk.mode + " geo=" + window.__ckk.renderer.info.memory.geometries + " tex=" + window.__ckk.renderer.info.memory.textures));
    await ctx.close();
  }
  console.log("ERRS", JSON.stringify(errs.slice(0, 20)));
  await browser.close();
})();
