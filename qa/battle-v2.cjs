const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
const URL = process.env.QA_URL || "http://localhost:4182/";
const res = { setup: {}, arenas: {}, levels: {}, items: {}, combat: {}, errors: [] };
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
  for (const [label, vp, touch] of [["desktop", { width: 1280, height: 800 }, false], ["phone_sideways", { width: 851, height: 393 }, true], ["phone_upright", { width: 393, height: 851 }, true]]) {
    const ctx = await browser.newContext({ viewport: vp, hasTouch: touch, isMobile: touch });
    const page = await ctx.newPage();
    page.on("pageerror", e => res.errors.push(label + " pageerror: " + e.message));
    page.on("console", m => { if (m.type() === "error" || m.type() === "warning") res.errors.push(label + " " + m.type() + ": " + m.text()); });
    await page.goto(URL, { waitUntil: "load" });
    await page.waitForTimeout(1200);
    await page.click("#btn-play");
    await page.waitForTimeout(400);
    await page.evaluate(() => document.querySelectorAll("#mode-pills .pill")[2].click());
    await page.waitForTimeout(400);
    res.setup[label] = await page.evaluate(() => {
      const sel = document.getElementById("select");
      return { arenaCount: document.querySelectorAll("#track-cards .tcard").length, badges: [...document.querySelectorAll("#track-cards .tag.lvl")].map(e => e.textContent),
        zeroScroll: sel.scrollHeight <= sel.clientHeight + 2, scrollH: sel.scrollHeight, clientH: sel.clientHeight };
    });
    await page.screenshot({ path: "qa/bv2-setup-" + label + ".png" });
    await ctx.close();
  }

  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  page.on("pageerror", e => res.errors.push("main pageerror: " + e.message));
  page.on("console", m => { if (m.type() === "error" || m.type() === "warning") res.errors.push("main " + m.type() + ": " + m.text()); });
  await page.goto(URL, { waitUntil: "load" });
  await page.waitForTimeout(1200);
  const start = async (i) => {
    await page.evaluate(i => { const g = window.__ckk; g.setMode("battle"); g.setBattleArena(i); g.startBattle(); }, i);
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 40000 });
    await page.waitForTimeout(300);
    await page.evaluate(() => { document.getElementById("banner-msg").classList.remove("show"); document.getElementById("countdown").textContent = ""; });
  };
  const frames = async (n) => { for (let i = 0; i < n; i++) await page.evaluate(() => new Promise(r => requestAnimationFrame(() => r()))); };
  // freeze AI & keep rivals away for physics tests
  const park = () => page.evaluate(() => { const b = window.__ckk.battle; b.karts.slice(1).forEach((o, i) => { o.eliminated = true; o.model.root.visible = false; }); });

  for (const [idx, id] of [[0, "battle_donut"], [1, "battle_haunted"], [2, "battle_beach"], [3, "battle_volcano"]]) {
    await start(idx);
    res.arenas[id] = await page.evaluate(() => {
      const b = window.__ckk.battle, d = b.arena.def;
      return { across: d.shape === "circle" ? d.radius * 2 : d.halfX * 2, levels: d.levels, decks: d.decks.length, climbs: d.climbs.length,
        karts: b.karts.length, all3Balloons: b.karts.every(k => k.balloons === 3 && k.balloonMeshes.length === 3),
        itemBoxes: b.arena.itemBoxes.length, upperBoxes: b.arena.itemBoxes.filter(x => x.level === 2).length,
        hudIcons: document.querySelectorAll("#hud-pos svg.leaf-balloon").length, music: window.__ckk.music.info().key };
    });
  }

  // ---- Item ban: 200+ rolls ----
  await start(0);
  res.items = await page.evaluate(() => {
    const b = window.__ckk.battle; const counts = {}; let n = 0;
    for (const k of b.karts) for (const bal of [3, 2, 1]) { k.balloons = bal; for (let i = 0; i < 40; i++) { const id = b.rollBattleItem(k); counts[id] = (counts[id] || 0) + 1; n++; } }
    b.karts.forEach(k => k.balloons = 3);
    // forced use guard
    const p = b.player; p.item = "420"; b.useItem(p); const ultAfterForced = p.ult;
    p.item = "torpedo"; b.useItem(p); const torpAfterForced = b.projs.filter(x => x.kind === "torpedo").length;
    return { rolls: n, counts, banned420: counts["420"] || 0, bannedPipe: counts["torpedo"] || 0, ultAfterForced, torpAfterForced };
  });

  // ---- 2-level physics ----
  async function drive(ms) { await page.keyboard.down("ArrowUp"); await page.waitForTimeout(ms); await page.keyboard.up("ArrowUp"); }
  async function setPlayer(o) { await page.evaluate(o => { const k = window.__ckk.battle.player; Object.assign(k, { speed: 0, yaw: 0, jumpY: 0, jumpVy: 0, airborne: false }, o); window.__ckk.battle.snapCamera; }, o); await frames(2); }
  async function trace(ms) {
    return await page.evaluate(ms => new Promise(resolve => {
      const ys = []; const t0 = performance.now();
      const f = () => { const k = window.__ckk.battle.player; ys.push(+k.jumpY.toFixed(2)); if (performance.now() - t0 < ms) requestAnimationFrame(f); else resolve(ys); };
      f();
    }), ms);
  }
  // DONUT: ramp up along +X at z=0 (ramp x 52..80), deck ring r 80..112
  await start(0); await park();
  await setPlayer({ x: 44, z: 0, yaw: Math.PI / 2 });
  await page.keyboard.down("ArrowUp");
  await page.waitForTimeout(2600);
  const up = await page.evaluate(() => { const k = window.__ckk.battle.player; return { x: +k.x.toFixed(1), y: +k.jumpY.toFixed(2) }; });
  await page.screenshot({ path: "qa/bv2-donut-upper-deck.png" });
  await page.keyboard.up("ArrowUp");
  res.levels.donut_rampUp = up;
  // drive inward off the inner edge (turn around to face -X)
  await page.evaluate(() => { const k = window.__ckk.battle.player; k.yaw = -Math.PI / 2; k.speed = 0; });
  await frames(2);
  await page.keyboard.down("ArrowUp");
  const fall = await trace(2600);
  await page.keyboard.up("ArrowUp");
  const after = await page.evaluate(() => { const k = window.__ckk.battle.player; return { x: +k.x.toFixed(1), r: +Math.hypot(k.x, k.z).toFixed(1), y: +k.jumpY.toFixed(2) }; });
  res.levels.donut_dropOff = { ...after, minYDuringFall: Math.min(...fall), maxY: Math.max(...fall), distinctFallHeights: new Set(fall.filter(y => y > 0.3 && y < 6.8)).size };
  // drive underneath the deck on Level 1: start at r=60 heading outward, pass under ring? climb ramp is at z=0. Use diagonal between ramp and ... ramp along axes. Use angle 45 deg but columns at 67. Go at angle 25deg.
  const a = 25 * Math.PI / 180;
  await setPlayer({ x: Math.cos(a) * 62, z: Math.sin(a) * 62, yaw: Math.PI / 2 - a });
  await page.keyboard.down("ArrowUp");
  const under = await trace(2200);
  await page.keyboard.up("ArrowUp");
  const uafter = await page.evaluate(() => { const k = window.__ckk.battle.player; return { r: +Math.hypot(k.x, k.z).toFixed(1), y: +k.jumpY.toFixed(2) }; });
  await page.screenshot({ path: "qa/bv2-donut-under-deck.png" });
  res.levels.donut_underDeck = { ...uafter, maxY: Math.max(...under) };

  // LAVA: south ramp at x=0, z -112..-84 going +Z; bridge
  await start(3); await park();
  await setPlayer({ x: 0, z: -104, yaw: 0 , speed: 0});
  // yaw 0 faces -Z; want +Z => yaw PI
  await setPlayer({ x: 0, z: -106, yaw: Math.PI });
  await page.keyboard.down("ArrowUp");
  await page.waitForTimeout(2400);
  const lup = await page.evaluate(() => { const k = window.__ckk.battle.player; return { z: +k.z.toFixed(1), y: +k.jumpY.toFixed(2) }; });
  await page.screenshot({ path: "qa/bv2-lava-upper-bridge.png" });
  await page.keyboard.up("ArrowUp");
  res.levels.lava_rampUp = lup;
  // drive off side edge of bridge: face +X from bridge center
  await page.evaluate(() => { const k = window.__ckk.battle.player; k.x = 0; k.z = 0; k.yaw = Math.PI / 2; k.speed = 0; k.jumpY = 7; });
  await frames(2);
  const beforeSide = await page.evaluate(() => +window.__ckk.battle.player.jumpY.toFixed(2));
  await page.keyboard.down("ArrowUp");
  const lfall = await trace(2200);
  await page.keyboard.up("ArrowUp");
  res.levels.lava_dropOff = { beforeSide, ...(await page.evaluate(() => { const k = window.__ckk.battle.player; return { x: +k.x.toFixed(1), z: +k.z.toFixed(1), y: +k.jumpY.toFixed(2) }; })), distinctFallHeights: new Set(lfall.filter(y => y > 0.3 && y < 6.8)).size };
  // underneath: drive along z=0 from x=-60? support columns at x=±36. drive along x, z=6 (bridge |z|<12) from x=-100 heading +X -> yaw PI/2
  await setPlayer({ x: -100, z: 6.5, yaw: Math.PI / 2 });
  await page.keyboard.down("ArrowUp");
  const lunder = await trace(2600);
  await page.keyboard.up("ArrowUp");
  res.levels.lava_underBridge = { ...(await page.evaluate(() => { const k = window.__ckk.battle.player; return { x: +k.x.toFixed(1), y: +k.jumpY.toFixed(2) }; })), maxY: Math.max(...lunder) };
  await page.screenshot({ path: "qa/bv2-lava-under-bridge.png" });

  // ---- balloon close-ups ----
  for (const [idx, id] of [[0, "donut"], [1, "haunted"], [2, "beach"], [3, "volcano"]]) {
    await start(idx);
    await page.evaluate(() => { const b = window.__ckk.battle; b.karts.forEach(k => { k.speed = 0; }); });
    await page.waitForTimeout(500);
    await page.screenshot({ path: "qa/bv2-arena-" + id + ".png" });
    // close-up: move camera close behind player
    await page.evaluate(() => {
      const b = window.__ckk.battle; const cam = window.__ckk.renderer;
      b.updateCamera = function (camera) { const k = this.player; const fx = Math.sin(k.yaw), fz = -Math.cos(k.yaw); camera.position.set(k.x - fx * 6.5 + 2.2, k.pos.y + 3.6, k.z - fz * 6.5); camera.lookAt(k.x, k.pos.y + 2.6, k.z); camera.fov = 55; camera.updateProjectionMatrix(); };
    });
    await frames(3);
    await page.screenshot({ path: "qa/bv2-balloons-" + id + ".png" });
  }

  // ---- combat still works ----
  await start(0);
  await page.evaluate(() => { const b = window.__ckk.battle, p = b.player, r = b.karts[1]; r.x = p.x + 6; r.z = p.z; r.invuln = 0; r.balloons = 3; p.item = "indica"; b.useItem(p); });
  await page.waitForTimeout(600);
  res.combat = await page.evaluate(() => { const b = window.__ckk.battle; return { rivalBalloons: b.karts[1].balloons, kos: b.player.kos }; });

  await browser.close();
  console.log(JSON.stringify(res, null, 2));
})().catch(e => { console.error(e); process.exit(1); });
