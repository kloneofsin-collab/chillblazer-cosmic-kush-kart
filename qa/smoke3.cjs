
const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
const URL = process.env.URL || "http://localhost:4179/";
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const errs = [];
  const open = async (name, opts) => {
    const ctx = await browser.newContext(opts); const page = await ctx.newPage();
    page.on("console", m => { if (m.type() === "error" || m.type() === "warning") errs.push(name + ": " + m.text()); });
    page.on("pageerror", e => errs.push(name + " PAGEERROR: " + e.message));
    await page.goto(URL, { waitUntil: "load" }); await page.waitForTimeout(2500); return { ctx, page };
  };
  const ONLY = process.env.ONLY || "all";
  if (ONLY === "all" || ONLY === "tracks") {
    const { ctx, page } = await open("desktop", { viewport: { width: 1024, height: 576 } });
    await page.click("#btn-play"); await page.waitForTimeout(400);
    await page.screenshot({ path: "qa/v-setup-desktop.png" });
    for (let t = 0; t < 12; t++) {
      await page.evaluate(t => { const g = window.__ckk; g.setMode("single", Math.floor(t / 4)); g.setTrack(t); g.startSetupRace(); }, t);
      await page.waitForTimeout(4300); await page.keyboard.down("ArrowUp"); await page.waitForTimeout(2200);
      if (t >= 4) await page.screenshot({ path: "qa/v-track" + t + ".png" });
      await page.keyboard.up("ArrowUp");
      const st = await page.evaluate(() => { const g = window.__ckk; const k = g.karts; return { t: g.track.def.name, hud: document.getElementById("hud-track").textContent, nan: k.some(x => !isFinite(x.s) || !isFinite(x.d) || !isFinite(x.pos.y)), off: k.filter(x => Math.abs(x.d) > g.track.halfW + 1.5).length, prog: Math.round(Math.min(...k.map(x => x.s))), geo: g.renderer.info.memory.geometries, tex: g.renderer.info.memory.textures }; });
      console.log(JSON.stringify(st));
    }
    await ctx.close();
  }
  if (ONLY === "all" || ONLY === "gp") {
    const { ctx, page } = await open("gp", { viewport: { width: 1024, height: 576 } });
    await page.evaluate(() => { const g = window.__ckk; g.setMode("circuit", 1); g.setClass(2); g.startSetupRace(); });
    for (let r = 0; r < 4; r++) {
      await page.waitForTimeout(5000);
      console.log("race", r + 1, await page.evaluate(() => document.getElementById("hud-track").textContent));
      await page.evaluate(() => window.__ckk.finishNow());
      if (r < 3) {
        await page.waitForSelector("#results:not(.hidden)", { timeout: 40000 });
        if (r === 1) await page.screenshot({ path: "qa/v-standings.png" });
        console.log(" pts", JSON.stringify(await page.evaluate(() => window.__ckk.gp.pts)), "fit", await page.evaluate(() => { const s = document.getElementById("results"); return s.scrollHeight + "/" + s.clientHeight; }));
        await page.click("#btn-gp-next");
      }
    }
    await page.waitForSelector("#ceremony:not(.hidden)", { timeout: 40000 });
    console.log("podium mode:", await page.evaluate(() => window.__ckk.mode), "pts", JSON.stringify(await page.evaluate(() => window.__ckk.gp.pts)));
    await page.waitForTimeout(1500); await page.screenshot({ path: "qa/v-stage-1.png" });
    await page.waitForTimeout(3500); await page.screenshot({ path: "qa/v-stage-2.png" });
    await page.waitForTimeout(4000); await page.screenshot({ path: "qa/v-stage-3.png" });
    console.log("stage", JSON.stringify(await page.evaluate(() => { const s = window.__ckk.stage; return { parked: s.driveDone, pos: s.racers.map(r => [r.kart.hero.name, +r.kart.model.root.position.x.toFixed(1), +r.kart.model.root.position.y.toFixed(1), +r.kart.model.root.position.z.toFixed(1)]), geo: window.__ckk.renderer.info.memory.geometries }; })));
    console.log("cer text:", (await page.textContent("#cer-title")), "|", await page.textContent("#cer-sub"), "|", await page.textContent("#cer-top3"));
    await page.click("#btn-cer-next"); await page.waitForTimeout(1500);
    console.log("after next cup:", await page.evaluate(() => window.__ckk.mode + " " + document.getElementById("hud-track").textContent + " geo=" + window.__ckk.renderer.info.memory.geometries));
    await ctx.close();
  }
  if (ONLY === "all" || ONLY === "phone") {
    for (const [name, vp] of [["phone-land", { width: 851, height: 393 }], ["phone-port", { width: 393, height: 851 }]]) {
      const { ctx, page } = await open(name, { viewport: vp, isMobile: true, hasTouch: true, deviceScaleFactor: 2.75 });
      await page.tap("#btn-play"); await page.waitForTimeout(500);
      await page.screenshot({ path: "qa/v-setup-" + name + ".png" });
      console.log(name, "setup fit", await page.evaluate(() => { const s = document.getElementById("select"); return s.scrollHeight + "/" + s.clientHeight + " w " + s.scrollWidth + "/" + s.clientWidth; }));
      await page.tap(".cup:nth-child(3)"); await page.waitForTimeout(400);
      await page.tap("#btn-go"); await page.waitForTimeout(5500);
      await page.evaluate(() => window.__ckk.finishNow());
      await page.waitForSelector("#results:not(.hidden)", { timeout: 40000 });
      await page.screenshot({ path: "qa/v-standings-" + name + ".png" });
      console.log(name, "standings fit", await page.evaluate(() => { const s = document.getElementById("results"); return s.scrollHeight + "/" + s.clientHeight; }));
      // jump to ceremony via single race
      await page.evaluate(() => { const g = window.__ckk; g.setMode("single", 2); g.setTrack(11); g.startSetupRace(); });
      await page.waitForTimeout(5000); await page.evaluate(() => window.__ckk.finishNow());
      await page.waitForSelector("#ceremony:not(.hidden)", { timeout: 40000 }); await page.waitForTimeout(5000);
      await page.screenshot({ path: "qa/v-stage-" + name + ".png" });
      await ctx.close();
    }
  }
  console.log("ERRS", JSON.stringify(errs.slice(0, 20)));
  await browser.close();
})();
