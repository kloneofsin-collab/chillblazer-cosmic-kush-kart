
const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
const URL = process.env.URL || "http://localhost:4179/";
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const errs = [];
  const spd = p => p.evaluate(() => { const k = window.__ckk.karts.find(x => x.isPlayer); return +k.speed.toFixed(1); });
  const ts = p => p.evaluate(() => JSON.stringify(Object.fromEntries(Object.entries(window.__ckk.touch || {}).filter(([, v]) => v))));
  for (const [name, vp] of [["phone-land", { width: 851, height: 393 }], ["phone-port", { width: 393, height: 851 }]]) {
    const ctx = await browser.newContext({ viewport: vp, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const page = await ctx.newPage(); const cdp = await ctx.newCDPSession(page);
    page.on("console", m => { if (m.type() === "error" || m.type() === "warning") errs.push(name + ": " + m.text()); });
    page.on("pageerror", e => errs.push(name + " PAGEERROR: " + e.message));
    await page.goto(URL, { waitUntil: "load" }); await page.waitForTimeout(2500);
    console.log(name, "auto label:", await page.textContent("#btn-gas"), "touch class:", await page.evaluate(() => document.body.classList.contains("touch")));
    await page.tap("#btn-play"); await page.waitForTimeout(500);
    await page.evaluate(() => { const g = window.__ckk; g.setMode("single", 0); g.setTrack(0); g.startSetupRace(); });
    await page.waitForTimeout(8000); // countdown
    console.log(name, "mode", await page.evaluate(() => window.__ckk.mode));
    const box = async sel => { const b = await page.locator(sel).boundingBox(); return b; };
    const boxes = {}; for (const s of [".tb.gas", ".tb.brake", ".tb.drift", ".tb.fire", ".tleft .steer[data-k=left]", ".tleft .steer[data-k=right]", "#minimap", "#hud > div:first-child"]) boxes[s] = await box(s);
    console.log(name, "boxes", JSON.stringify(Object.fromEntries(Object.entries(boxes).map(([k, b]) => [k, b ? [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)] : null]))));
    const c = b => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 });
    const G = c(boxes[".tb.gas"]), L = c(boxes[".tleft .steer[data-k=left]"]), R = c(boxes[".tleft .steer[data-k=right]"]), DR = c(boxes[".tb.drift"]);
    await page.waitForTimeout(1500);
    console.log(name, "idle speed (no gas):", await spd(page));
    const touch = (type, pts) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts });
    await touch("touchStart", [{ ...G, id: 1 }]);
    await page.waitForTimeout(300); const s1 = await spd(page);
    await page.waitForTimeout(2500); const s2 = await spd(page);
    await page.screenshot({ path: "qa/g-gas-" + name + ".png" });
    console.log(name, "gas held pressed class:", await page.evaluate(() => document.querySelector(".tb.gas").classList.contains("pressed")), "speed after .3s:", s1, "after 2.8s:", s2, "touch", await ts(page));
    // add left + drift while holding gas
    await touch("touchStart", [{ ...G, id: 1 }, { ...L, id: 2 }]);
    await touch("touchStart", [{ ...G, id: 1 }, { ...L, id: 2 }, { ...DR, id: 3 }]);
    await page.waitForTimeout(600);
    console.log(name, "gas+left+drift:", await ts(page), "steer", await page.evaluate(() => +window.__ckk.karts.find(x => x.isPlayer).steer.toFixed(2)), "speed", await spd(page));
    await page.screenshot({ path: "qa/g-multi-" + name + ".png" });
    // lift drift, then left, keep gas
    await touch("touchEnd", [{ ...DR, id: 3 }]);
    await page.waitForTimeout(100);
    const mid = await ts(page);
    await touch("touchEnd", [{ ...L, id: 2 }]);
    await page.waitForTimeout(200);
    console.log(name, "after drift lift:", mid, "after left lift:", await ts(page));
    // slide finger off gas: move gas touch outside then end
    await touch("touchMove", [{ x: G.x - 200, y: G.y - 150, id: 1 }]);
    await page.waitForTimeout(100);
    await touch("touchEnd", []);
    await page.waitForTimeout(300);
    const r1 = await spd(page); await page.waitForTimeout(2000); const r2 = await spd(page);
    console.log(name, "after gas release (slid off):", await ts(page), "pressed:", await page.evaluate(() => document.querySelector(".tb.gas").classList.contains("pressed")), "speed", r1, "-> 2s later", r2);
    // cancel
    await touch("touchStart", [{ ...G, id: 5 }, { ...R, id: 6 }]); await page.waitForTimeout(800);
    await touch("touchCancel", []); await page.waitForTimeout(200);
    console.log(name, "after cancel:", await ts(page), "speed", await spd(page));
    // tap auto-gas toggle on
    await page.tap("#btn-gas"); await page.waitForTimeout(2500);
    console.log(name, "auto ON:", await page.textContent("#btn-gas"), "speed w/o gas", await spd(page), "autogas class", await page.evaluate(() => document.body.classList.contains("autogas")));
    await page.screenshot({ path: "qa/g-auto-" + name + ".png" });
    await page.tap("#btn-gas");
    await ctx.close();
  }
  // desktop mouse
  {
    const ctx = await browser.newContext({ viewport: { width: 1024, height: 576 } }); const page = await ctx.newPage();
    page.on("pageerror", e => errs.push("desktop PAGEERROR: " + e.message));
    await page.goto(URL, { waitUntil: "load" }); await page.waitForTimeout(2500);
    console.log("desktop touch controls visible:", await page.evaluate(() => getComputedStyle(document.getElementById("touch")).display));
    await page.click("#btn-play"); await page.waitForTimeout(400);
    await page.evaluate(() => { const g = window.__ckk; g.setMode("single", 0); g.startSetupRace(); }); await page.waitForTimeout(6500);
    const a = await spd(page); await page.keyboard.down("ArrowUp"); await page.waitForTimeout(2500); const b = await spd(page); await page.keyboard.up("ArrowUp"); await page.waitForTimeout(2000); const cc = await spd(page);
    console.log("desktop keyboard: idle", a, "up held", b, "released", cc);
    await ctx.close();
  }
  console.log("ERRS", JSON.stringify(errs));
  await browser.close();
})();
