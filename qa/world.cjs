const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
const URL = process.env.URL || "http://localhost:4188/";
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const errs = [];
  const ctx = await browser.newContext({ viewport: { width: 1024, height: 576 } }); const page = await ctx.newPage();
  page.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  page.on("pageerror", e => errs.push("PAGEERROR: " + e.message));
  await page.goto(URL, { waitUntil: "load" }); await page.waitForTimeout(2500);
  await page.click("#btn-play"); await page.waitForTimeout(400);
  const ONLY = (process.env.ONLY || "tracks,collide,ai").split(",");
  const start = async t => { await page.evaluate(t => { const g = window.__ckk; g.setMode("single", Math.floor(t / 4)); g.setTrack(t); g.startSetupRace(); }, t); };
  if (ONLY.includes("tracks")) {
    let base = null;
    for (const t of [...Array(12).keys(), 0]) {
      const t0 = Date.now(); await start(t); const loadMs = Date.now() - t0;
      await page.waitForTimeout(4300); await page.keyboard.down("ArrowUp"); await page.waitForTimeout(1800);
      await page.screenshot({ path: "qa/w-track" + t + ".png" }); await page.keyboard.up("ArrowUp");
      const st = await page.evaluate(() => { const g = window.__ckk; const tr = g.track; let tris = 0; tr.group.traverse(o => { if (o.geometry) { const p = o.geometry.getAttribute("position"); if (p) tris += (o.geometry.index ? o.geometry.index.count : p.count) / 3 * (o.count || 1); } });
        const minClear = Math.min(...tr.colliders.map(c => Math.abs(c.d) - c.radius));
        return { t: tr.def.name, colliders: tr.colliders.length, labels: [...new Set(tr.colliders.map(c => c.label))].join("/"), minInnerEdge: +(minClear - tr.halfW).toFixed(2), meshes: tr.group.children.length, ktris: Math.round(tris / 1000), calls: g.renderer.info.render.calls, geo: g.renderer.info.memory.geometries, tex: g.renderer.info.memory.textures }; });
      st.loadMs = loadMs; console.log(JSON.stringify(st));
      if (t === 0) { if (base) console.log("MEMORY track0 first vs after 12 switches:", JSON.stringify(base), "->", JSON.stringify({ geo: st.geo, tex: st.tex })); else base = { geo: st.geo, tex: st.tex }; }
    }
  }
  if (ONLY.includes("collide")) {
    for (const t of [0, 4, 7, 8]) {
      await start(t); await page.waitForTimeout(4500);
      const r = await page.evaluate(async () => { const g = window.__ckk; const tr = g.track; const k = g.karts[0];
        const cs = tr.colliders.filter(c => Math.abs(c.d) < tr.halfW + 3 && c.s > 60 && c.s < tr.length - 60); const c = cs[Math.floor(cs.length / 2)];
        const sgn = Math.sign(c.d); k.s = c.s - 14; k.d = sgn * (tr.halfW + 1.4); k.yaw = 0; k.speed = 45; k.boost = 0; k.drifting = false;
        let minDist = 1e9, passed = false; const rr = c.radius + 1.3; const startSpeed = k.speed; let minSpeed = 1e9;
        for (let f = 0; f < 90; f++) { await new Promise(res => requestAnimationFrame(res)); const ds = tr.delta(c.s, k.s), dd = k.d - c.d; const dist = Math.hypot(ds, dd); if (Math.abs(ds) < 0.5) minDist = Math.min(minDist, dist); minDist = Math.min(minDist, dist); minSpeed = Math.min(minSpeed, k.speed); if (ds > rr + 0.5 && Math.abs(dd) < rr - 0.2) passed = true; }
        return { track: tr.def.name, target: c.label, rr: +rr.toFixed(2), minDist: +minDist.toFixed(2), startSpeed, minSpeed: +minSpeed.toFixed(1), endD: +k.d.toFixed(2), clippedThrough: passed }; });
      console.log("COLLIDE", JSON.stringify(r));
    }
  }
  if (ONLY.includes("ai")) {
    for (const t of [2, 9, 11]) {
      await start(t); await page.waitForTimeout(4200);
      const s0 = await page.evaluate(() => window.__ckk.karts.map(k => k.s));
      await page.keyboard.down("ArrowUp"); await page.waitForTimeout(20000); await page.keyboard.up("ArrowUp");
      const r = await page.evaluate(s0 => { const g = window.__ckk; return { track: g.track.def.name, gains: g.karts.slice(1).map((k, i) => Math.round(k.s - s0[i + 1])), speeds: g.karts.slice(1).map(k => Math.round(k.speed)), off: g.karts.filter(k => Math.abs(k.d) > g.track.halfW + 1.5).length }; }, s0);
      console.log("AI", JSON.stringify(r));
    }
  }
  console.log("ERRORS", errs.length, errs.slice(0, 8).join(" | "));
  await browser.close();
})();
