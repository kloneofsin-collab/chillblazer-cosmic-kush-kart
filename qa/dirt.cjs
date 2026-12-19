const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
const URL = "http://localhost:4179/";
const res = { tracks: {}, setup: {}, errors: [] };
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  page.on("pageerror", e => res.errors.push("pageerror: " + e.message));
  page.on("console", m => { if (m.type() === "error" || m.type() === "warning") res.errors.push(m.type() + ": " + m.text()); });

  await page.goto(URL, { waitUntil: "load" });
  await page.waitForTimeout(2000);
  await page.click("#btn-play");
  await page.waitForTimeout(500);

  // Verify 4 cup tabs exist & click Wild Dirt Cup
  res.cupCount = await page.evaluate(() => document.querySelectorAll("#cup-tabs .cup").length);
  await page.evaluate(() => { const tabs = document.querySelectorAll("#cup-tabs .cup"); tabs[3].click(); });
  await page.waitForTimeout(400);
  await page.screenshot({ path: "qa/dirt-setup-desk.png" });

  // Helper to wait in game time
  const gw = async (sec) => {
    const t0 = await page.evaluate(() => window.__ckk.raceTime);
    await page.waitForFunction(([t0, s]) => window.__ckk.raceTime >= t0 + s, [t0, sec], { timeout: 60000, polling: 30 });
  };

  // 1. Load all 4 dirt tracks & verify music + feature counts
  for (const [ti, id, expMusic] of [[12, "clay", "desert"], [13, "bog", "island"], [14, "creek", "grandprix"], [15, "haunted_forest", "haunted"]]) {
    await page.evaluate(t => { const g = window.__ckk; g.setMode("single", 3); g.setTrack(t); g.startSetupRace(); }, ti);
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 35000 });
    await page.waitForTimeout(300);
    const info = await page.evaluate(() => {
      const g = window.__ckk, tr = g.track;
      return { id: tr.def.id, name: tr.def.name, music: g.music.info().key, jumps: tr.jumps.length, crossers: tr.crossers.length, burrows: tr.burrows.length, livingTrees: tr.livingTrees.length, allTreesOffRoad: tr.livingTrees.every(lt => Math.abs(lt.baseD) > tr.halfW + 2) };
    });
    res.tracks[id] = { ...info, musicOk: info.music === expMusic };
  }

  // 2. Road Jump Airtime + Road Creatures on Red Clay Canyon (idx 12)
  await page.evaluate(() => { const g = window.__ckk; g.setMode("single", 3); g.setTrack(12); g.startSetupRace(); });
  await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 35000 });
  await gw(0.3);

  // Place player 18m before jump 0 at speed 44
  await page.evaluate(() => {
    const g = window.__ckk, k = g.karts[0], j = g.track.jumps[0];
    g.karts.slice(1).forEach((o, i) => { o.s = k.s - 100 - i * 15; o.useTimer = 99; o.item = null; });
    k.s = j.s - 16; k.d = j.d; k.yaw = 0; k.speed = 46; k.jumpY = 0; k.jumpVy = 0; k.jumpCd = 0;
    document.getElementById("banner-msg").classList.remove("show");
    g.snapCamera();
  });
  await page.keyboard.down("ArrowUp");
  await page.evaluate(() => {
    window.__jumpStats = { maxY: 0, landed: false, landBoost: false };
    const track = () => {
      const k = window.__ckk.karts[0];
      if (k.jumpY > window.__jumpStats.maxY) window.__jumpStats.maxY = k.jumpY;
      if (window.__jumpStats.maxY > 2.5 && k.jumpY === 0) { window.__jumpStats.landed = true; if (k.boost > 0) window.__jumpStats.landBoost = true; }
      if (!window.__jumpStats.landed) requestAnimationFrame(track);
    };
    requestAnimationFrame(track);
  });
  await page.waitForFunction(() => window.__ckk.karts[0].jumpY > 3.2, null, { timeout: 15000, polling: 20 });
  await page.screenshot({ path: "qa/dirt-jump.png" });
  await page.waitForFunction(() => window.__jumpStats.landed, null, { timeout: 15000, polling: 30 });
  await page.keyboard.up("ArrowUp");
  res.jump = await page.evaluate(() => ({ maxJumpY: +window.__jumpStats.maxY.toFixed(2), landed: window.__jumpStats.landed, landingBoost: window.__jumpStats.landBoost }));

  // Crosser movement & collision
  const c0 = await page.evaluate(() => window.__ckk.track.crossers[0].d);
  await gw(0.7);
  const c1 = await page.evaluate(() => window.__ckk.track.crossers[0].d);
  await page.evaluate(() => {
    const g = window.__ckk, k = g.karts[0], cr = g.track.crossers[0];
    k.s = cr.s - 11; k.d = cr.d; k.yaw = 0; k.speed = 18; k.invuln = 0; k.spin = 0; k.critterCd = 0;
    document.getElementById("banner-msg").classList.remove("show");
    g.snapCamera();
  });
  await gw(0.15);
  await page.screenshot({ path: "qa/dirt-crosser.png" });
  // Place right onto crosser to verify collision
  await page.evaluate(() => {
    const g = window.__ckk, k = g.karts[0], cr = g.track.crossers[0];
    k.s = cr.s; k.d = cr.d; k.speed = 30; k.invuln = 0; k.spin = 0; k.critterCd = 0; k.jumpY = 0;
  });
  await gw(0.12);
  res.crosser = await page.evaluate(([c0, c1]) => ({ moved: Math.abs(c1 - c0) > 0.5, dDelta: +(c1 - c0).toFixed(2), hitSpin: window.__ckk.karts[0].spin > 0, banner: document.getElementById("banner-msg").textContent }), [c0, c1]);

  // Burrow emergence & screenshot
  await page.evaluate(() => {
    const g = window.__ckk, k = g.karts[0], bu = g.track.burrows[0];
    k.s = bu.s - 12; k.d = bu.d; k.yaw = 0; k.speed = 0; k.invuln = 0; k.spin = 0;
    document.getElementById("banner-msg").classList.remove("show");
    g.snapCamera();
  });
  await page.waitForFunction(() => window.__ckk.track.burrows[0].active && window.__ckk.track.burrows[0].emergeY > 1.8, null, { timeout: 30000, polling: 40 });
  const buInfo = await page.evaluate(() => ({ emergeY: +window.__ckk.track.burrows[0].emergeY.toFixed(2), active: window.__ckk.track.burrows[0].active }));
  await page.screenshot({ path: "qa/dirt-burrow.png" });
  res.burrow = buInfo;

  // 3. Trippy Haunted Hollow (idx 15): hollow tree tunnel + living leaning trees!
  await page.evaluate(() => { const g = window.__ckk; g.setMode("single", 3); g.setTrack(15); g.startSetupRace(); });
  await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 35000 });
  await gw(0.3);

  // Screenshot driving INSIDE a hollow tree tunnel (frac 0.15, len 28 -> middle at s0 + 10)
  await page.evaluate(() => {
    const g = window.__ckk, k = g.karts[0];
    g.karts.slice(1).forEach((o, i) => { o.s = k.s - 120 - i * 15; o.useTimer = 99; o.item = null; });
    k.s = g.track.length * 0.15 + 6; k.d = 0; k.yaw = 0; k.speed = 25; k.invuln = 0; k.spin = 0;
    document.getElementById("banner-msg").classList.remove("show");
    g.snapCamera();
  });
  await gw(0.15);
  await page.screenshot({ path: "qa/dirt-hollow-tunnel.png" });

  // Screenshot approaching + witnessing a living off-road tree leaning into the road
  await page.evaluate(() => {
    const g = window.__ckk, k = g.karts[0], lt = g.track.livingTrees[0];
    k.s = lt.s - 15; k.d = -2; k.yaw = 0; k.speed = 0; k.invuln = 0; k.spin = 0; k.treeCd = 0;
    document.getElementById("banner-msg").classList.remove("show");
    g.snapCamera();
  });
  await page.waitForFunction(() => window.__ckk.track.livingTrees[0].danger && window.__ckk.track.livingTrees[0].lean > 0.5, null, { timeout: 35000, polling: 40 });
  await page.screenshot({ path: "qa/dirt-living-tree.png" });
  // Wait for danger window again and test tree whack collision directly
  await page.waitForFunction(() => window.__ckk.track.livingTrees[0].danger, null, { timeout: 35000, polling: 30 });
  await page.evaluate(() => {
    const g = window.__ckk, k = g.karts[0], lt = g.track.livingTrees[0];
    k.s = lt.s; k.d = lt.side * 5; k.speed = 10; k.invuln = 0; k.spin = 0; k.treeCd = 0; k.jumpY = 0;
  });
  await gw(0.10);
  res.livingTree = await page.evaluate(() => {
    const g = window.__ckk, lt = g.track.livingTrees[0];
    return { baseD: lt.baseD, halfW: g.track.halfW, offRoad: Math.abs(lt.baseD) > g.track.halfW + 2, hitSpin: g.karts[0].spin > 0, banner: document.getElementById("banner-msg").textContent };
  });

  // 4. Circuit Mode progression on Wild Dirt Cup (Cup 3)
  await page.evaluate(() => { const g = window.__ckk; g.setMode("circuit", 3); g.startSetupRace(); });
  await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 35000 });
  const gp1 = await page.evaluate(() => ({ race: window.__ckk.gp?.race, track: window.__ckk.track.def.id }));
  await page.keyboard.down("ArrowUp");
  await page.evaluate(() => { window.__ckk.finishNow(); window.__ckk.karts[0].speed = 45; });
  await page.waitForSelector("#results:not(.hidden)", { timeout: 45000 });
  await page.keyboard.up("ArrowUp");
  await page.click("#btn-gp-next");
  await page.waitForFunction(() => window.__ckk.mode === "race" || window.__ckk.mode === "countdown", null, { timeout: 30000 });
  const gp2 = await page.evaluate(() => ({ race: window.__ckk.gp?.race, track: window.__ckk.track.def.id }));
  res.circuit = { gp1, gp2 };

  await ctx.close();

  // 5. Setup screen zero-scroll check across desktop 1280x800, sideways phone 851x393, upright phone 393x851
  for (const [name, w, h, mob] of [["desk", 1280, 800, false], ["phone-side", 851, 393, true], ["phone-up", 393, 851, true]]) {
    const c2 = await browser.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob });
    const p = await c2.newPage();
    await p.goto(URL, { waitUntil: "load" });
    await p.waitForTimeout(1800);
    if (mob) await p.tap("#btn-play"); else await p.click("#btn-play");
    await p.waitForTimeout(500);
    await p.evaluate(() => { document.querySelectorAll("#cup-tabs .cup")[3].click(); });
    await p.waitForTimeout(350);
    const fit = await p.evaluate(() => {
      const s = document.getElementById("select");
      const ct = document.getElementById("cup-tabs");
      return { sh: s.scrollHeight, ch: s.clientHeight, sw: s.scrollWidth, cw: s.clientWidth, vOk: s.scrollHeight <= s.clientHeight + 2, hOk: s.scrollWidth <= s.clientWidth + 2, cupOverflow: ct.scrollWidth > ct.clientWidth + 2 };
    });
    await p.screenshot({ path: "qa/dirt-setup-" + name + ".png" });
    res.setup[name] = fit;
    await c2.close();
  }

  console.log(JSON.stringify(res, null, 2));
  await browser.close();
})().catch(e => { console.log("FAIL", e.message, JSON.stringify(res)); process.exit(1); });
