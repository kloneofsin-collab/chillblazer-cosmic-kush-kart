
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
  const pix = async page => page.evaluate(() => { const c = document.querySelector("#game canvas"); const g = c.getContext("webgl2") || c.getContext("webgl"); return null; });
  { // desktop: all 4 tracks x classes
    const { ctx, page } = await open("desktop", { viewport: { width: 1280, height: 720 } });
    await page.click("#btn-play"); await page.waitForTimeout(400);
    await page.screenshot({ path: "qa/s-setup-desktop.png" });
    const combos = [[0, 2], [1, 2], [2, 0], [3, 1], [1, 0], [3, 2]];
    for (const [t, c] of combos) {
      await page.evaluate(([t, c]) => { window.__ckk.setTrack(t); window.__ckk.setClass(c); window.__ckk.startRace(); }, [t, c]);
      await page.waitForTimeout(4200);
      await page.keyboard.down("ArrowUp");
      await page.waitForTimeout(5000);
      await page.screenshot({ path: "qa/t" + t + "-c" + c + ".png" });
      await page.waitForTimeout(6000);
      await page.keyboard.up("ArrowUp");
      const st = await page.evaluate(() => { const g = window.__ckk; const k = g.karts; return { track: g.track.def.name, hud: document.getElementById("hud-track").textContent, maxV: k.map(x => +x.maxSpeed.toFixed(1)), s: k.map(x => Math.round(x.s)), nan: k.some(x => !isFinite(x.s) || !isFinite(x.d)), offroad: k.filter(x => Math.abs(x.d) > g.track.halfW + 1.5).length, mem: { ...g.renderer.info.memory } }; });
      console.log(JSON.stringify(st));
    }
    // finish -> results -> next track
    await page.evaluate(() => { const g = window.__ckk; g.karts[0].s = 3 * g.track.length - 20; });
    await page.waitForSelector("#results:not(.hidden)", { timeout: 30000 }); await page.waitForTimeout(500);
    await page.screenshot({ path: "qa/s-results.png" });
    console.log("results visible:", await page.isVisible("#results"), await page.textContent("#res-sub"));
    await page.click("#btn-next"); await page.waitForTimeout(1500);
    console.log("after next:", await page.evaluate(() => window.__ckk.track.def.name + " " + window.__ckk.mode));
    await ctx.close();
  }
  for (const [name, vp] of [["phone-land", { width: 851, height: 393 }], ["phone-port", { width: 393, height: 851 }]]) {
    const { ctx, page } = await open(name, { viewport: vp, isMobile: true, hasTouch: true, deviceScaleFactor: 2.75 });
    await page.tap("#btn-play"); await page.waitForTimeout(500);
    await page.screenshot({ path: "qa/s-setup-" + name + ".png" });
    const fit = await page.evaluate(() => { const s = document.getElementById("select"); return { scrollH: s.scrollHeight, clientH: s.clientHeight }; });
    console.log(name, "setup fit", JSON.stringify(fit));
    await page.tap(".tcard:nth-child(4)"); await page.tap(".pill:nth-child(3)"); await page.waitForTimeout(300);
    await page.tap("#btn-go"); await page.waitForTimeout(6000);
    await page.screenshot({ path: "qa/s-race-" + name + ".png" });
    console.log(name, await page.evaluate(() => document.getElementById("hud-track").textContent));
    await ctx.close();
  }
  console.log("ERRS", JSON.stringify(errs.slice(0, 20)));
  await browser.close();
})();
