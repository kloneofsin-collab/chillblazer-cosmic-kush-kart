const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
const URL = "http://localhost:4181/";
const res = { setup: {}, arenas: {}, physics: {}, combat: {}, victory: {}, errors: [] };

(async () => {
  const browser = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"]
  });

  // --- 1. Setup screen zero-scroll checks across desktop, sideways phone, upright phone ---
  for (const [label, vp, touch] of [
    ["desktop", { width: 1280, height: 800 }, false],
    ["phone_sideways", { width: 851, height: 393 }, true],
    ["phone_upright", { width: 393, height: 851 }, true],
  ]) {
    const ctx = await browser.newContext({ viewport: vp, hasTouch: touch, isMobile: touch });
    const page = await ctx.newPage();
    page.on("pageerror", e => res.errors.push(label + " pageerror: " + e.message));
    page.on("console", m => { if (m.type() === "error" || m.type() === "warning") res.errors.push(label + " " + m.type() + ": " + m.text()); });

    await page.goto(URL, { waitUntil: "load" });
    await page.waitForTimeout(1200);
    await page.click("#btn-play");
    await page.waitForTimeout(400);

    // Click Battle pill (3rd pill in #mode-pills)
    await page.evaluate(() => {
      const pills = document.querySelectorAll("#mode-pills .pill");
      pills[2].click();
    });
    await page.waitForTimeout(400);

    const layout = await page.evaluate(() => {
      const sel = document.getElementById("select");
      const cards = document.querySelectorAll("#track-cards .tcard");
      const goBtn = document.getElementById("btn-go").textContent;
      return {
        arenaCount: cards.length,
        goBtn,
        scrollH: sel.scrollHeight,
        clientH: sel.clientHeight,
        zeroScroll: sel.scrollHeight <= sel.clientHeight + 2,
        scrollW: sel.scrollWidth,
        clientW: sel.clientWidth,
      };
    });
    res.setup[label] = layout;
    if (label === "desktop") await page.screenshot({ path: "qa/battle-setup-desk.png" });
    if (label === "phone_sideways") await page.screenshot({ path: "qa/battle-setup-phone.png" });
    await ctx.close();
  }

  // --- 2. All 4 Battle Arenas + Gameplay + Combat + Victory Stage ---
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  page.on("pageerror", e => res.errors.push("main pageerror: " + e.message));
  page.on("console", m => { if (m.type() === "error" || m.type() === "warning") res.errors.push("main " + m.type() + ": " + m.text()); });

  await page.goto(URL, { waitUntil: "load" });
  await page.waitForTimeout(1200);

  const expected = [
    [0, "battle_donut", "grandprix", "qa/battle-arena-donut.png"],
    [1, "battle_haunted", "haunted", "qa/battle-arena-haunted.png"],
    [2, "battle_beach", "island", "qa/battle-arena-beach.png"],
    [3, "battle_volcano", "volcano", "qa/battle-arena-volcano.png"],
  ];

  for (const [idx, id, expMusic, shot] of expected) {
    await page.evaluate(i => {
      const g = window.__ckk;
      g.setMode("battle");
      g.setBattleArena(i);
      g.startBattle();
    }, idx);
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 30000 });
    await page.waitForTimeout(450);

    const info = await page.evaluate(() => {
      const g = window.__ckk, b = g.battle;
      return {
        id: b.arena.def.id,
        name: b.arena.def.name,
        music: g.music.info().key,
        karts: b.karts.length,
        all3Balloons: b.karts.every(k => k.balloons === 3 && k.balloonMeshes.length === 3),
        itemBoxes: b.arena.itemBoxes.length,
        hudLabels: [
          document.getElementById("lbl-pos").textContent,
          document.getElementById("lbl-lap").textContent,
          document.getElementById("lbl-time").textContent,
          document.getElementById("lbl-speed").textContent,
        ],
        hudPos: document.getElementById("hud-pos").textContent,
        hudAlive: document.getElementById("hud-lap").textContent,
      };
    });
    res.arenas[id] = { ...info, musicOk: info.music === expMusic };
    await page.evaluate(() => { document.getElementById("banner-msg").classList.remove("show"); document.getElementById("countdown").textContent = ""; });
    await page.waitForTimeout(100);
    await page.screenshot({ path: shot });
  }

  // --- 3. Physics: driving, wall collision, pillar collision, jump ramp airtime ---
  await page.evaluate(() => {
    const g = window.__ckk;
    g.setMode("battle");
    g.setBattleArena(0);
    g.startBattle();
  });
  await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 30000 });

  // Drive forward
  const pos0 = await page.evaluate(() => ({ x: window.__ckk.battle.player.x, z: window.__ckk.battle.player.z }));
  await page.keyboard.down("ArrowUp");
  await page.waitForTimeout(700);
  await page.keyboard.up("ArrowUp");
  const pos1 = await page.evaluate(() => ({ x: window.__ckk.battle.player.x, z: window.__ckk.battle.player.z, speed: window.__ckk.battle.player.speed }));
  res.physics.movedDist = +Math.hypot(pos1.x - pos0.x, pos1.z - pos0.z).toFixed(2);

  // Wall & Pillar clamp check
  res.physics.collisions = await page.evaluate(() => {
    const b = window.__ckk.battle;
    const w = b.arena.clampToArena(90, 0, 2);
    const p = b.arena.resolvePillars(0, 0, 2);
    return { wallHit: w.hit, wallX: +w.x.toFixed(1), pillarHit: p.hit, pillarDist: +Math.hypot(p.x, p.z).toFixed(1) };
  });

  // Jump ramp airtime check (ramp 0 on Cosmic Donut Stadium is at (0, -21) launching toward (0, -1))
  await page.evaluate(() => {
    const b = window.__ckk.battle, k = b.player;
    k.x = 0; k.z = -14; k.yaw = 0; k.speed = 46; k.jumpY = 0; k.jumpVy = 0; k.jumpCd = 0;
    window.__bJump = { maxY: 0, landed: false };
    const trackJump = () => {
      const p = window.__ckk.battle?.player;
      if (!p) return;
      if (p.jumpY > window.__bJump.maxY) window.__bJump.maxY = p.jumpY;
      if (window.__bJump.maxY > 2.2 && p.jumpY <= 0.05) { window.__bJump.landed = true; return; }
      requestAnimationFrame(trackJump);
    };
    requestAnimationFrame(trackJump);
  });
  await page.keyboard.down("ArrowUp");
  await page.waitForFunction(() => window.__bJump.landed, null, { timeout: 15000, polling: 30 });
  await page.keyboard.up("ArrowUp");
  res.physics.jump = await page.evaluate(() => ({ maxY: +window.__bJump.maxY.toFixed(2), landed: window.__bJump.landed }));

  // --- 4. Combat: pick up item, pop rival's balloon, verify KO increment & balloon drop ---
  res.combat = await page.evaluate(() => {
    const b = window.__ckk.battle, p = b.player, r = b.karts[1];
    // Position player right next to rival & trigger Indica Pulse Wave
    r.x = p.x + 6; r.z = p.z; r.invuln = 0; r.ult = 0; r.balloons = 3;
    p.item = "indica";
    b.useItem(p);
    return { pulseCount: b.pulses.length };
  });
  await page.waitForTimeout(500);
  res.combat.afterHit = await page.evaluate(() => {
    const b = window.__ckk.battle, p = b.player, r = b.karts[1];
    return {
      rivalBalloons: r.balloons,
      rivalMeshes: r.balloonMeshes.length,
      playerKos: p.kos,
      hudKos: document.getElementById("hud-speed").textContent,
    };
  });

  // --- 5. Elimination & Victory Stage transition ---
  await page.evaluate(() => {
    const b = window.__ckk.battle, p = b.player;
    for (let i = 1; i < b.karts.length; i++) {
      const r = b.karts[i];
      r.invuln = 0; r.ult = 0; r.balloons = 1;
      b.damageKart(r, p, "TEST KO");
    }
  });
  await page.waitForFunction(() => window.__ckk.mode === "podium", null, { timeout: 15000 });
  await page.waitForTimeout(1600);
  res.victory = await page.evaluate(() => ({
    mode: window.__ckk.mode,
    hasStage: !!window.__ckk.stage,
    title: document.getElementById("cer-title").textContent,
    sub: document.getElementById("cer-sub").textContent,
    nextBtn: document.getElementById("btn-cer-next").textContent,
  }));
  await page.screenshot({ path: "qa/battle-podium.png" });

  await browser.close();
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.errors.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
