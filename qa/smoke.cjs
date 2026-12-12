
const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const errs = [];
  const run = async (name, ctxOpts, fn) => {
    const ctx = await browser.newContext(ctxOpts); const page = await ctx.newPage();
    page.on("console", m => { if (m.type() === "error" || m.type() === "warning") errs.push(name + ": " + m.text()); });
    page.on("pageerror", e => errs.push(name + " PAGEERROR: " + e.message));
    await page.goto(process.env.URL || "http://localhost:4179/", { waitUntil: "load" });
    await page.waitForTimeout(2500);
    await fn(page);
    await ctx.close();
  };
  await run("desktop", { viewport: { width: 1280, height: 720 } }, async page => {
    await page.screenshot({ path: "qa/01-menu.png" });
    await page.click("#btn-play"); await page.waitForTimeout(500);
    await page.screenshot({ path: "qa/02-select.png" });
    await page.click("#btn-go"); await page.waitForTimeout(5500);
    await page.screenshot({ path: "qa/03-race.png" });
    await page.keyboard.down("ArrowLeft"); await page.waitForTimeout(800); await page.keyboard.up("ArrowLeft");
    await page.evaluate(() => { const g = window.__ckk; g.useItem("bomb"); });
    await page.waitForTimeout(700); await page.screenshot({ path: "qa/04-bomb.png" });
    await page.evaluate(() => { const g = window.__ckk; g.useItem("joint"); g.useItem("dabs"); g.useItem("bazooka"); g.useItem("torpedo"); });
    await page.waitForTimeout(1500); await page.screenshot({ path: "qa/05-weapons.png" });
    const st = await page.evaluate(() => { const g = window.__ckk; return { mode: g.mode, karts: g.karts.map(k => ({ n: k.hero.name, s: +k.s.toFixed(1), d: +k.d.toFixed(1), v: +k.speed.toFixed(1), place: k.place })) }; });
    console.log(JSON.stringify(st));
    // let race run for 20s and check AI progress
    await page.waitForTimeout(20000);
    const st2 = await page.evaluate(() => { const g = window.__ckk; return g.karts.map(k => ({ n: k.hero.name, s: +k.s.toFixed(0), d: +k.d.toFixed(1), v: +k.speed.toFixed(1), item: k.item })); });
    console.log(JSON.stringify(st2));
    await page.screenshot({ path: "qa/06-later.png" });
  });
  await run("phone-portrait", { viewport: { width: 393, height: 851 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2.75 }, async page => {
    await page.tap("#btn-play"); await page.waitForTimeout(600);
    await page.screenshot({ path: "qa/07-phone-select.png" });
    await page.tap("#btn-go"); await page.waitForTimeout(5000);
    await page.screenshot({ path: "qa/08-phone-race.png" });
    const info = await page.evaluate(() => ({ rot: document.body.classList.contains("force-rot"), cw: document.getElementById("app").clientWidth, ch: document.getElementById("app").clientHeight, canvas: [document.querySelector("canvas").width, document.querySelector("canvas").height] }));
    console.log("phone", JSON.stringify(info));
  });
  await run("phone-landscape", { viewport: { width: 851, height: 393 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2.75 }, async page => {
    await page.tap("#btn-play"); await page.waitForTimeout(600); await page.tap("#btn-go"); await page.waitForTimeout(5000);
    await page.screenshot({ path: "qa/09-phone-land.png" });
  });
  console.log("ERRS", JSON.stringify(errs.slice(0, 20)));
  await browser.close();
})();
