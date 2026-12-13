const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
const OUT = "qa/items-";
const res = {}; const errors = [];
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
  const page = await (await browser.newContext({ viewport: { width: 1024, height: 576 } })).newPage();
  page.on("pageerror", e => errors.push("pageerror: " + e.message));
  page.on("console", m => { if (m.type() === "error") errors.push("console: " + m.text()); });
  await page.goto("http://localhost:4179/", { waitUntil: "load" }); await page.waitForTimeout(2500);
  // weapons guide (icons)
  await page.click("#btn-guide"); await page.waitForTimeout(800); await page.screenshot({ path: OUT + "guide.png" });
  res.guideCount = await page.evaluate(() => document.querySelectorAll("#guide-list .gitem").length);
  await page.click("#btn-guide-back"); await page.waitForTimeout(300);
  // odds
  res.odds = await page.evaluate(() => { const g = window.__ckk; const o = {}; for (let p = 1; p <= 6; p++) { const c = {}; for (let i = 0; i < 20000; i++) { const id = g.rollItem(p); c[id] = (c[id] || 0) + 1; } o[p] = c; } return o; });
  await page.click("#btn-play"); await page.waitForTimeout(400);
  const start = async () => { await page.evaluate(() => { const g = window.__ckk; g.setMode("single", 0); g.setTrack(0); g.startSetupRace(); }); await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 30000 }); await page.waitForTimeout(500); await gw(1.2); };
  const gw = async (sec) => { const t0 = await page.evaluate(() => window.__ckk.raceTime); await page.waitForFunction(([t0, s]) => window.__ckk.raceTime >= t0 + s, [t0, sec], { timeout: 60000, polling: 30 }); };
  const calm = () => page.evaluate(() => { const g = window.__ckk; g.karts.slice(1).forEach(o => { o.item = null; o.rolling = 0; o.useTimer = 99; }); const k = g.karts[0]; if (!k.ult) k.invuln = 0; k.blind = 0; k.sticky = 0; k.hazed = 0; document.getElementById("papers").classList.add("hidden"); g.hazards.length = 0; document.getElementById("banner-msg").classList.remove("show"); });
  const shot = async (n) => { await calm(); await page.screenshot({ path: OUT + n + ".png" }); };
  const mem = () => page.evaluate(() => ({ ...window.__ckk.renderer.info.memory }));
  // place helper: player at frac f, rivals at offsets
  const setup = (f, rivals) => page.evaluate(([f, rivals]) => { const g = window.__ckk; const k = g.karts[0]; k.s = g.track.length * f; k.d = 0; k.yaw = 0; k.speed = 30;
    g.karts.forEach(o => { o.invuln = 0; o.spin = 0; o.blazed = 0; o.boost = 0; o.surge = 0; o.item = null; o.rolling = 0; o.useTimer = 99; });
    g.karts.slice(1).forEach((o, i) => { const r = rivals[i] || [-200 - i * 10, (i % 2 ? 6 : -6)]; o.s = k.s + r[0]; o.d = r[1]; o.yaw = 0; o.speed = r[2] ?? 30; });
    document.getElementById("banner-msg").classList.remove("show"); g.snapCamera(); }, [f, rivals]);
  const cycle = async (shots) => {
    // ---- INDICA (player fires) ----
    await setup(0.10, [[8, 3], [12, -4], [-6, 2], [16, 6], [-150, 0]]);
    await gw(0.10);
    await page.evaluate(() => window.__ckk.useItem("indica"));
    await gw(0.32); if (shots) await shot("indica-pulse");
    await gw(0.50);
    res.indica = await page.evaluate(() => { const g = window.__ckk; return { blazedAI: g.karts.slice(1).filter(o => o.blazed > 0).length, auras: g.karts.slice(1).filter(o => o.blazeAura).length, farOneSafe: g.karts[5].blazed === 0, pulsesLeft: g.pulses.length }; });
    if (shots) await shot("indica-auras");
    // ---- INDICA on player: delayed + inverted steering ----
    await setup(0.16, [[5, 4]]);
    await page.evaluate(() => window.__ckk.useItemFor(1, "indica"));
    await gw(0.70);
    const pb = await page.evaluate(() => ({ blazed: window.__ckk.karts[0].blazed, vignette: !document.getElementById("blazed").classList.contains("hidden"), banner: document.getElementById("banner-msg").textContent }));
    await page.keyboard.down("ArrowRight");
    const samples = await page.evaluate(() => new Promise(res => { const g = window.__ckk, t0 = g.raceTime, out = []; const f = () => { out.push([+(g.raceTime - t0).toFixed(3), +g.karts[0].steer.toFixed(3)]); if (g.raceTime - t0 < 0.6) requestAnimationFrame(f); else res(out); }; requestAnimationFrame(f); }));
    const steerEarly = Math.max(...samples.filter(s => s[0] < 0.15).map(s => Math.abs(s[1])));
    const firstNeg = (samples.find(s => s[1] < -0.05) || [null])[0];
    const steerLate = samples[samples.length - 1][1];
    if (shots) await shot("indica-blazed-player");
    await page.keyboard.up("ArrowRight");
    res.indicaPlayer = { ...pb, steerEarly, firstNegAt: firstNeg, steerLate };
    await gw(3.60);
    res.indicaPlayer.clearedAfter4s = await page.evaluate(() => ({ blazed: window.__ckk.karts[0].blazed, vignetteHidden: document.getElementById("blazed").classList.contains("hidden"), aura: !!window.__ckk.karts[0].blazeAura }));
    // ---- ROACH ----
    await setup(0.25, [[45, 0, 28], [-30, 4], [-40, -4], [-50, 3], [-60, -3]]);
    await gw(0.08);
    await page.evaluate(() => window.__ckk.useItem("roach"));
    const roachInfo = await page.evaluate(() => { const p = window.__ckk.projs.find(p => p.kind === "roach"); return p ? { v: p.v, targetIdx: window.__ckk.karts.indexOf(p.target) } : null; });
    await gw(0.07); if (shots) await shot("roach-flight");
    await page.waitForFunction(() => window.__ckk.karts[1].scorch > 0, null, { timeout: 5000 }).catch(() => {});
    res.roachAtHit = await page.evaluate(() => { const t = window.__ckk.karts[1]; return { spin: t.spin, scorch: t.scorch }; });
    await page.waitForFunction(() => window.__ckk.karts[1].spin <= 0, null, { timeout: 30000 });
    await page.evaluate(() => { const g = window.__ckk, k = g.karts[0], t = g.karts[1]; t.speed = 20; t.yaw = 0; t.d = 0; k.s = t.s - 6.5; k.d = 0; k.speed = 20; k.yaw = 0; g.snapCamera(); });
    await gw(0.35);
    res.roach = { ...roachInfo, ...(await page.evaluate(() => { const t = window.__ckk.karts[1]; return { spin: t.spin, scorch: t.scorch, scorchMesh: !!t.scorchMesh }; })) };
    if (shots) await shot("roach-scorch");
    await gw(4.20);
    res.roach.clearedAfter4s = await page.evaluate(() => { const t = window.__ckk.karts[1]; return { scorch: t.scorch, scorchMesh: !!t.scorchMesh }; });
    // ---- SATIVA ----
    await setup(0.40, []);
    await page.keyboard.down("ArrowUp");
    await page.evaluate(() => window.__ckk.useItem("sativa"));
    res.sativaPeak = await page.evaluate(() => new Promise(r => { const g = window.__ckk, k = g.karts[0], t0 = g.raceTime; let peak = 0; const f = () => { k.d *= 0.5; k.yaw *= 0.5; peak = Math.max(peak, k.speed / k.maxSpeed); if (g.raceTime - t0 < 1.5) requestAnimationFrame(f); else r(+peak.toFixed(3)); }; requestAnimationFrame(f); }));
    res.sativa = await page.evaluate(() => { const k = window.__ckk.karts[0]; return { surge: k.surge, speedRatio: k.speed / k.maxSpeed, flameHex: k.model.flames[0].material.color.getHex().toString(16), flameVisible: k.model.flames[0].visible, flameScaleY: k.model.flames[0].scale.y, overlay: !document.getElementById("surgefx").classList.contains("hidden") }; });
    if (shots) await shot("sativa");
    await gw(2.20);
    res.sativa.after = await page.evaluate(() => window.__ckk.karts[0].surge);
    await page.keyboard.up("ArrowUp");
    // ---- 420 ----
    await setup(0.55, [[14, 0, 18], [24, 2, 18], [-14, 0, 30], [-18, 3, 30], [-25, -3, 30]]);
    await page.evaluate(() => window.__ckk.useItem("420"));
    await gw(0.25);
    const u0 = await page.evaluate(() => { const k = window.__ckk.karts[0]; return { ult: k.ult, invuln: k.invuln, mesh: !!k.ultMesh, rootHidden: !k.model.root.visible, banner: document.getElementById("banner-msg").textContent }; });
    await gw(0.50); if (shots) await shot("420-blunt");
    // attacks while ultimate: indica + roach + bomb from behind
    await page.evaluate(() => { const g = window.__ckk, k = g.karts[0]; g.karts[3].s = k.s - 6; g.karts[3].d = k.d; g.useItemFor(3, "indica"); g.karts[4].s = k.s - 20; g.useItemFor(4, "roach"); g.karts[5].s = k.s - 12; g.useItemFor(5, "torpedo"); });
    await gw(1.40);
    const u1 = await page.evaluate(() => { const g = window.__ckk, k = g.karts[0]; return { ult: k.ult, speedRatio: k.speed / k.maxSpeed, d: k.d, blazed: k.blazed, spin: k.spin, scorch: k.scorch, knocked: g.karts.slice(1).filter(o => o.spin > 0 || o.invuln > 0).map(o => g.karts.indexOf(o)) }; });
    if (shots) await shot("420-barrel");
    await gw(4.20);
    const u2 = await page.evaluate(() => { const k = window.__ckk.karts[0]; return { ult: k.ult, mesh: !!k.ultMesh, invuln: k.invuln, spin: k.spin }; });
    if (shots) await shot("420-morphback");
    res.ult = { u0, u1, u2 };
    if (shots) {
      await setup(0.70, [[16, 3, 30], [-200, 0], [-210, 0], [-220, 0], [-230, 0]]);
      await page.evaluate(() => { const g = window.__ckk; g.karts[0].d = -6; g.useItemFor(1, "420"); });
      await gw(0.6); await page.evaluate(() => { const g = window.__ckk, k = g.karts[0], o = g.karts[1]; k.s = o.s - 11; k.d = -7; k.speed = o.speed; k.yaw = 0; g.snapCamera(); });
      await gw(0.15); await shot("420-ai-view");
      await gw(5.5);
    }
  };
  await start();
  const m0 = await mem();
  await cycle(true);
  await gw(1.50);
  const mAfter1 = await mem();
  await start(); const mRestart1 = await mem();
  await cycle(false); await gw(1.50);
  const mAfter2 = await mem();
  await start(); const mRestart2 = await mem();
  res.mem = { m0, mAfter1, mRestart1, mAfter2, mRestart2 };
  res.oddsSummary = Object.fromEntries(Object.entries(res.odds).map(([p, c]) => [p, { p420: ((c["420"] || 0) / 200).toFixed(1) + "%", indica: ((c.indica || 0) / 200).toFixed(1) + "%", roach: ((c.roach || 0) / 200).toFixed(1) + "%", sativa: ((c.sativa || 0) / 200).toFixed(1) + "%" }])); delete res.odds;
  res.errors = errors;
  console.log(JSON.stringify(res, null, 1));
  await browser.close();
})().catch(e => { console.log("FAIL", e.message, JSON.stringify(res)); process.exit(1); });
