
const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
const URL = process.env.URL || "http://localhost:4179/";
const EXP = { cosmic: "grandprix", haze: "grandprix", jungle: "island", rainbow: "rainbow", beach: "island", skyline: "grandprix", ice: "snowland", volcano: "volcano", castle: "haunted", graveyard: "haunted", desert: "desert", nexus: "rainbow" };
const IDS = ["cosmic", "haze", "jungle", "rainbow", "beach", "skyline", "ice", "volcano", "castle", "graveyard", "desert", "nexus"];
const BPM = { grandprix: 134, island: 124, rainbow: 142, haunted: 132, desert: 128, volcano: 146, snowland: 130 };
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
  const errs = []; let fails = 0; const ok = (c, m) => { if (!c) fails++; console.log((c ? "PASS " : "FAIL ") + m); };
  const ctx = await browser.newContext({ viewport: { width: 1024, height: 576 } }); const page = await ctx.newPage();
  page.on("console", m => { if (m.type() === "error" || m.type() === "warning") errs.push(m.text()); });
  page.on("pageerror", e => errs.push("PAGEERROR " + e.message));
  const info = () => page.evaluate(() => window.__ckk.music.info());
  const peakOf = async (ms = 2500) => { let p = 0; const n = Math.floor(ms / 60); for (let i = 0; i < n; i++) { p = Math.max(p, (await info()).peak); await page.waitForTimeout(60); } return p; };
  await page.goto(URL, { waitUntil: "load" }); await page.waitForTimeout(2500);
  console.log("before gesture:", JSON.stringify(await info()));
  await page.click("#btn-play"); await page.waitForTimeout(1500);
  let i0 = await info(); console.log("menu:", JSON.stringify(i0));
  ok(i0.key === "menu" && i0.state === "running" && Math.round(i0.bpm) === 122, "menu kart-select groove starts after first tap @122bpm");
  const mp = await peakOf(2000); ok(mp > 0.02, "menu audible peak=" + mp.toFixed(3));
  // cycle every style via N in setup
  const seen = [];
  for (let k = 0; k < 9; k++) {
    await page.keyboard.press("n"); await page.waitForTimeout(2600);
    const inf = await info(); const pk = await peakOf(1500);
    const lbl = await page.textContent("#btn-music-setup");
    seen.push(inf.choice);
    console.log("choice", inf.choice, "-> key", inf.key, "bpm", inf.bpm, "peak", pk, "label:", lbl.replace(/\s+/g, " "));
    if (inf.choice !== "auto" && inf.choice !== "off") ok(inf.key === inf.choice && pk > 0.02 && pk < 0.95 && Math.round(inf.bpm) === BPM[inf.choice], inf.choice + " plays, audible, no clipping, bpm " + inf.bpm);
    if (inf.choice === "off") ok(inf.key === null, "OFF silences music");
  }
  ok(seen[8] === "auto" || seen.includes("auto"), "cycle wraps back to AUTO: " + seen.join(">"));
  console.log("persisted:", await page.evaluate(() => localStorage.getItem("ckk.music")));
  // setup screenshot
  await page.waitForTimeout(500); await page.screenshot({ path: "qa/m-setup-desktop.png" });
  // auto mapping on all 12 tracks
  for (const [ti, id] of IDS.entries()) {
    await page.evaluate(t => { const g = window.__ckk; g.setMode("single", Math.floor(t / 4)); g.setTrack(t); g.startSetupRace(); }, ["cosmic","haze","jungle","rainbow","beach","skyline","ice","volcano","castle","graveyard","desert","nexus"].indexOf(id) );
    await page.waitForTimeout(1300); const inf = await info();
    ok(inf.key === EXP[id], id + " -> " + inf.key + " (expect " + EXP[id] + ") bpm " + inf.bpm);
  }
  console.log("tracks order idx check:", await page.evaluate(() => window.__ckk.track.def.id));
  // race mid-switch, pause, mute
  await page.evaluate(() => { const g = window.__ckk; g.setMode("single", 0); g.setTrack(0); g.startSetupRace(); });
  await page.waitForTimeout(8000);
  await page.keyboard.down("ArrowUp"); await page.waitForTimeout(500);
  await page.keyboard.press("n"); await page.waitForTimeout(900); let a = await info(); ok(a.key === "grandprix" || a.choice === "grandprix", "N mid-race switches style (choice=" + a.choice + ", key=" + a.key + ")");
  await page.click("#btn-music"); await page.waitForTimeout(900); a = await info(); ok(a.choice === "island" && a.key === "island", "HUD music button cycles -> " + a.choice + "/" + a.key);
  console.log("toast:", await page.textContent("#music-toast"));
  await page.screenshot({ path: "qa/m-hud-desktop.png" });
  // back to auto for later tests
  for (let k = 0; k < 8; k++) { if ((await info()).choice === "auto") break; await page.keyboard.press("n"); await page.waitForTimeout(150); }
  await page.waitForTimeout(800);
  const e0 = (await info()).events; await page.keyboard.press("Escape"); await page.waitForTimeout(900); const p1 = await info(); await page.waitForTimeout(800); const p2 = await info();
  ok(p1.state === "suspended" && p2.events === p1.events, "pause suspends audio (state " + p1.state + ", events frozen " + (p2.events === p1.events) + ")");
  await page.keyboard.press("Escape"); await page.waitForTimeout(1200); const p3 = await info(); ok(p3.state === "running" && p3.events > p2.events, "resume continues (state " + p3.state + ")");
  await page.keyboard.press("m"); await page.waitForTimeout(300); ok((await page.textContent("#btn-sound")).includes("🔇"), "mute toggles"); await page.keyboard.press("m");
  // hidden tab
  await page.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
  await page.waitForTimeout(700); ok((await info()).state === "suspended", "tab hidden suspends");
  await page.evaluate(() => { Object.defineProperty(document, "hidden", { value: false, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
  await page.waitForTimeout(900); ok((await info()).state === "running", "tab visible resumes");
  // final lap
  const before = await info(); console.log("pre-final-lap:", JSON.stringify(before));
  await page.evaluate(() => { const g = window.__ckk; const k = g.karts.find(x => x.isPlayer); k.s = 2 * g.track.length - 12; });
  await page.waitForTimeout(3500);
  const fl = await info(); const banner = await page.textContent("#banner-msg"); console.log("final lap:", JSON.stringify(fl), "banner:", banner, "lap hud:", await page.textContent("#hud-lap"));
  ok(fl.tempoMul > 1.12 && fl.tempoMul <= 1.1401, "final lap tempo x" + fl.tempoMul);
  await page.screenshot({ path: "qa/m-finallap.png" });
  // victory
  await page.evaluate(() => window.__ckk.finishNow()); await page.waitForSelector("#ceremony:not(.hidden)", { timeout: 40000 }); await page.waitForTimeout(1500);
  const v = await info(); ok(v.key === "podium", "victory stage plays podium fanfare (key " + v.key + ", peak " + (await peakOf(1500)) + ")");
  await page.waitForTimeout(3500); ok((await info()).key === "podium" && (await peakOf(1200)) > 0.02, "celebration groove continues");
  await page.click("#btn-cer-setup"); await page.waitForTimeout(1200); ok((await info()).key === "menu", "back to setup -> menu groove");
  // GP standings -> menu
  await page.evaluate(() => { const g = window.__ckk; g.setMode("circuit", 2); g.startSetupRace(); }); await page.waitForTimeout(7000);
  await page.evaluate(() => window.__ckk.finishNow()); await page.waitForSelector("#results:not(.hidden)", { timeout: 40000 }); await page.waitForTimeout(1200);
  ok((await info()).key === "menu", "standings screen -> menu groove");
  await page.click("#btn-gp-next"); await page.waitForTimeout(1500); ok((await info()).key === "haunted", "GP race 2 (Ganja Ghost Graveyard) -> haunted: " + (await info()).key);
  // persistence
  await page.evaluate(() => window.__ckk.music.setChoice("volcano")); await page.reload({ waitUntil: "load" }); await page.waitForTimeout(2000);
  ok((await page.evaluate(() => window.__ckk.music.getChoice())) === "volcano", "choice persists across reload");
  await page.evaluate(() => { localStorage.setItem("ckk.music", "gfunk"); }); await page.reload({ waitUntil: "load" }); await page.waitForTimeout(2000);
  ok((await page.evaluate(() => window.__ckk.music.getChoice())) === "auto", "old saved style id 'gfunk' falls back to auto");
  ok((await page.evaluate(() => localStorage.getItem("ckk.music"))) === null, "stale key cleared");
  await page.evaluate(() => window.__ckk.music.setChoice("auto"));
  await ctx.close();
  // phone screenshots
  for (const [name, vp] of [["phone-land", { width: 851, height: 393 }], ["phone-port", { width: 393, height: 851 }]]) {
    const c2 = await browser.newContext({ viewport: vp, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); const p = await c2.newPage();
    p.on("console", m => { if (m.type() === "error" || m.type() === "warning") errs.push(name + ": " + m.text()); }); p.on("pageerror", e => errs.push(name + " PAGEERROR " + e.message));
    await p.goto(URL, { waitUntil: "load" }); await p.waitForTimeout(2500);
    await p.tap("#btn-play"); await p.waitForTimeout(800);
    for (let k = 0; k < 4; k++) { await p.tap("#btn-music-setup"); await p.waitForTimeout(150); }   // longest label: Crystal Trance / Haunted Trap
    await p.waitForTimeout(400);
    const fit = await p.evaluate(() => { const s = document.getElementById("select"); const b = document.getElementById("btn-music-setup").getBoundingClientRect(); const go = document.getElementById("btn-go").getBoundingClientRect(); return s.scrollHeight + "/" + s.clientHeight + " w " + s.scrollWidth + "/" + s.clientWidth + " musicBtn " + Math.round(b.left) + "-" + Math.round(b.right) + " go " + Math.round(go.left) + "-" + Math.round(go.right); });
    console.log(name, "setup fit", fit, "label", (await p.textContent("#btn-music-setup")).replace(/\s+/g, " "));
    await p.screenshot({ path: "qa/m-setup-" + name + ".png" });
    await p.evaluate(() => { const g = window.__ckk; g.music.setChoice("auto"); g.setMode("single", 0); g.setTrack(0); g.startSetupRace(); }); await p.waitForTimeout(7500);
    const hb = await p.evaluate(() => { const r = (id) => { const b = document.getElementById(id).getBoundingClientRect(); return Math.round(b.left) + "-" + Math.round(b.right); }; const top = document.getElementById("topbar").getBoundingClientRect(); return { top: Math.round(top.left) + "-" + Math.round(top.right) + " vw=" + innerWidth, music: r("btn-music"), snd: r("btn-sound"), gas: r("btn-gas"), fs: r("btn-fs"), pause: r("btn-pause"), over: document.getElementById("topbar").scrollWidth > document.getElementById("topbar").clientWidth }; });
    console.log(name, "hud", JSON.stringify(hb));
    await p.tap("#btn-music"); await p.waitForTimeout(500);
    await p.screenshot({ path: "qa/m-hud-" + name + ".png" });
    await c2.close();
  }
  console.log("ERRS", JSON.stringify(errs.slice(0, 20))); console.log("FAILS", fails);
  await browser.close();
})();
