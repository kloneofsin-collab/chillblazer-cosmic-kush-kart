const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
const V = [["desktop", 1280, 720, false], ["phone-side", 851, 393, true], ["phone-upright", 393, 851, true], ["small-desk", 800, 600, false]];
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  for (const [name, w, h, mob] of V) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: mob, isMobile: mob, deviceScaleFactor: 1 });
    const page = await ctx.newPage(); const errs = []; page.on("pageerror", e => errs.push(e.message)); page.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
    await page.goto("http://localhost:4179/", { waitUntil: "load" }); await page.waitForTimeout(2500);
    const tap = async sel => { if (mob) await page.tap(sel); else await page.click(sel); };
    await tap("#btn-play"); await page.waitForTimeout(500);
    await page.evaluate(() => { const g = window.__ckk; g.setMode("single", 0); g.setTrack(0); g.startSetupRace(); });
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 40000 });
    await page.waitForTimeout(1500);
    const m = await page.evaluate(() => {
      const r = el => { const b = el.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; };
      const mm = r(document.getElementById("minimap")), tb = r(document.getElementById("topbar")), tr = r(document.getElementById("hud-track"));
      const st = [...document.querySelectorAll(".tleft .tb")].filter(b => b.offsetParent).map(r);
      const ov = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
      return { mm, tb, tr, steers: st, overlapTopbar: ov(mm, tb), overlapTrack: ov(mm, tr), overlapSteer: st.some(s => ov(mm, s)), gapToTopbar: tb[0] - mm[2], forceRot: document.body.classList.contains("force-rot"), touch: document.body.classList.contains("touch"), short: document.body.classList.contains("short") };
    });
    await page.screenshot({ path: "qa/map-" + name + ".png" });
    console.log(name, JSON.stringify(m), "errors:", errs.length);
    await ctx.close();
  }
  await browser.close();
})();