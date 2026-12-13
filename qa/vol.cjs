const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
const V = [["desktop", 1280, 800, false], ["phone-side", 851, 393, true], ["phone-upright", 393, 851, true]];
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
  let fails = 0; const ok = (c, m) => { if (!c) fails++; console.log((c ? "PASS " : "FAIL ") + m); };
  for (const [name, w, h, mob] of V) {
    console.log("===== " + name);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: mob, isMobile: mob });
    const page = await ctx.newPage(); const errs = [];
    page.on("console", m => { if (m.type() === "error" || m.type() === "warning") errs.push(m.text()); }); page.on("pageerror", e => errs.push("PAGEERROR " + e.message));
    await page.goto("http://localhost:4179/", { waitUntil: "load" }); await page.evaluate(() => localStorage.clear()); await page.reload({ waitUntil: "load" }); await page.waitForTimeout(2500);
    const tap = async sel => { if (mob) await page.tap(sel); else await page.click(sel); };
    const gains = () => page.evaluate(async () => { const a = await import("/src/audio.ts").catch(() => null); return null; });
    const st = () => page.evaluate(() => ({ ...window.__ckk.audio, sfxLS: localStorage.getItem("ckk_sfx_vol"), musLS: localStorage.getItem("ckk_music_vol"), mixer: !document.getElementById("mixer").classList.contains("hidden"), mode: window.__ckk.mode,
      pct: [...document.querySelectorAll("#mixer .mx-pct")].map(e => e.textContent) }));
    const setSlider = async (scope, ch, val) => { await page.evaluate(([scope, ch, val]) => { const r = document.querySelector(scope + ' .mx-range[data-ch="' + ch + '"]'); r.value = String(val); r.dispatchEvent(new Event("input", { bubbles: true })); r.dispatchEvent(new Event("change", { bubbles: true })); }, [scope, ch, val]); await page.waitForTimeout(150); };
    await tap("#btn-play"); await page.waitForTimeout(700);
    const fit0 = await page.evaluate(() => { const s = document.getElementById("select"); return s.scrollHeight + "/" + s.clientHeight + " w " + s.scrollWidth + "/" + s.clientWidth; });
    const volBtn = await page.evaluate(() => { const b = document.getElementById("btn-vol-setup").getBoundingClientRect(); const go = document.getElementById("btn-go").getBoundingClientRect(); const st = document.getElementById("setup-top").getBoundingClientRect(); return { vol: [b.left, b.top, b.right, b.bottom].map(Math.round), go: [go.left, go.right].map(Math.round), top: [st.left, st.right].map(Math.round) }; });
    console.log("setup fit", fit0, JSON.stringify(volBtn));
    ok(fit0.split(" ")[0].split("/")[0] === fit0.split(" ")[0].split("/")[1], "setup no vertical scroll");
    await page.screenshot({ path: "qa/vol-setup-" + name + ".png" });
    // open mixer on setup
    await tap("#btn-vol-setup"); await page.waitForTimeout(400);
    let s = await st(); ok(s.mixer, "setup: VOLUME pill opens mixer");
    const box = await page.evaluate(() => { const r = document.getElementById("mixer").getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round).join(","); });
    console.log("mixer rect", box, "viewport", w + "x" + h);
    await page.screenshot({ path: "qa/vol-mixer-setup-" + name + ".png" });
    // drag the SFX slider with real pointer events
    const dragTo = async (scope, ch, frac) => {
      const b = await page.locator(scope + ' .mx-range[data-ch="' + ch + '"]').boundingBox();
      const x0 = b.x + b.width * 0.98, y = b.y + b.height / 2, x1 = b.x + b.width * frac;
      if (mob) {
        // touch drag via CDP-less mouse events is fine for range inputs in chromium emulation; use mouse
      }
      await page.mouse.move(x0, y); await page.mouse.down(); await page.mouse.move((x0 + x1) / 2, y, { steps: 5 }); await page.mouse.move(x1, y, { steps: 5 }); await page.mouse.up();
      await page.waitForTimeout(250);
    };
    await dragTo("#mixer", "sfx", 0.4);
    s = await st(); console.log("after SFX drag:", JSON.stringify(s));
    ok(s.getSfxVolume < 0.6 && s.getSfxVolume > 0.2 && s.getMusicVolume === 1, "SFX drag lowers SFX only");
    await dragTo("#mixer", "music", 0.7);
    s = await st(); console.log("after music drag:", JSON.stringify(s));
    ok(s.getMusicVolume < 0.85 && s.getMusicVolume > 0.5 && s.getSfxVolume < 0.6, "music drag lowers music only");
    const saved = { sfx: s.getSfxVolume, mus: s.getMusicVolume };
    // icon mute/unmute
    await tap('#mixer .mx-ico[data-ch="music"]'); await page.waitForTimeout(200); s = await st(); ok(s.getMusicVolume === 0, "music icon mutes music");
    await tap('#mixer .mx-ico[data-ch="music"]'); await page.waitForTimeout(200); s = await st(); ok(Math.abs(s.getMusicVolume - saved.mus) < 0.01, "music icon restores previous level");
    // master mute keeps slider values
    await tap("#mx-mute"); await page.waitForTimeout(200); s = await st(); ok(s.isMuted && Math.abs(s.getSfxVolume - saved.sfx) < 0.01 && Math.abs(s.getMusicVolume - saved.mus) < 0.01, "master mute keeps slider values");
    await tap("#mx-mute"); await page.waitForTimeout(200); s = await st(); ok(!s.isMuted, "unmute all");
    // outside tap closes
    await page.mouse.click(mob && w < h ? 20 : 20, h - 20); await page.waitForTimeout(300); s = await st(); ok(!s.mixer, "tap outside closes mixer");
    // reload persistence
    await page.reload({ waitUntil: "load" }); await page.waitForTimeout(2200); s = await st();
    ok(Math.abs(s.getSfxVolume - saved.sfx) < 0.01 && Math.abs(s.getMusicVolume - saved.mus) < 0.01, "volumes persist across reload (sfx " + s.getSfxVolume.toFixed(2) + ", music " + s.getMusicVolume.toFixed(2) + ")");
    // race
    await tap("#btn-play"); await page.waitForTimeout(500);
    await page.evaluate(() => { const g = window.__ckk; g.setMode("single", 0); g.setTrack(0); g.startSetupRace(); });
    await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 40000 }); await page.waitForTimeout(800);
    await tap("#btn-sound"); await page.waitForTimeout(400); s = await st(); ok(s.mixer && !s.isMuted, "HUD sound button opens mixer in race (no mute)");
    const ov = await page.evaluate(() => { const r = el => { const b = el.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }; const m = r(document.getElementById("mixer")); const o = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
      const ids = ["minimap", "topbar", ...[...document.querySelectorAll(".tb")].filter(b => b.offsetParent).map((_, i) => i)];
      const hits = ["minimap", "topbar"].filter(id => o(m, r(document.getElementById(id)))); const tb = [...document.querySelectorAll(".tb")].filter(b => b.offsetParent && o(m, r(b))).length;
      return { mixer: m.map(Math.round), hits, touchHits: tb }; });
    console.log("in-race mixer overlap:", JSON.stringify(ov));
    ok(ov.hits.length === 0 && ov.touchHits === 0, "in-race mixer overlaps nothing (minimap / topbar / touch buttons)");
    await setSlider("#mixer", "sfx", 80); s = await st(); ok(Math.abs(s.getSfxVolume - 0.8) < 0.001, "in-race SFX slider -> " + s.getSfxVolume);
    await page.screenshot({ path: "qa/vol-mixer-race-" + name + ".png" });
    await tap("#btn-sound"); await page.waitForTimeout(300); s = await st(); ok(!s.mixer, "HUD sound button closes mixer again");
    // pause
    await page.keyboard.press("Escape"); await page.waitForTimeout(400); s = await st(); ok(s.mode === "paused", "paused");
    const pf = await page.evaluate(() => { const p = document.getElementById("pausemenu"); const btns = [...p.querySelectorAll("button")].map(b => b.getBoundingClientRect()); const inside = btns.every(b => b.top >= -1 && b.bottom <= innerHeight + 1 && b.left >= -1 && b.right <= innerWidth + 1); return { scroll: p.scrollHeight + "/" + p.clientHeight, inside, ranges: p.querySelectorAll(".mx-range").length }; });
    console.log("pause fit", JSON.stringify(pf));
    ok(pf.ranges === 2 && pf.inside, "pause overlay has both sliders and all buttons on screen");
    await setSlider("#pause-mix", "music", 30); s = await st(); ok(Math.abs(s.getMusicVolume - 0.3) < 0.001 && Math.abs(s.getSfxVolume - 0.8) < 0.001, "pause music slider -> " + s.getMusicVolume + " (sfx unchanged " + s.getSfxVolume + ")");
    await page.screenshot({ path: "qa/vol-pause-" + name + ".png" });
    await tap("#btn-resume"); await page.waitForTimeout(500); s = await st(); ok(s.mode === "race", "resume");
    // bad saved values clamp
    await page.evaluate(() => { localStorage.setItem("ckk_sfx_vol", "7"); localStorage.setItem("ckk_music_vol", "abc"); }); await page.reload({ waitUntil: "load" }); await page.waitForTimeout(2000);
    s = await st(); ok(s.getSfxVolume === 1 && s.getMusicVolume === 1, "out-of-range/invalid saved values clamp to [0,1] / default");
    console.log("errors:", JSON.stringify(errs));
    ok(errs.length === 0, "zero console errors/warnings");
    await ctx.close();
  }
  console.log("FAILS", fails);
  await browser.close();
})();