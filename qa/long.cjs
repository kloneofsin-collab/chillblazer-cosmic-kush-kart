
const { chromium } = require("/workspace/chillblazer-brawler/node_modules/playwright");
(async () => {
  const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const p = await (await b.newContext({ viewport: { width: 480, height: 270 } })).newPage(); const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.goto("http://localhost:4179/"); await p.waitForTimeout(2000);
  for (const [t, c] of [[2, 2], [3, 2], [0, 2], [1, 2]]) {
    await p.evaluate(([t, c]) => { window.__ckk.setTrack(t); window.__ckk.setClass(c); window.__ckk.startRace(); }, [t, c]);
    await p.waitForTimeout(40000);
    console.log(JSON.stringify(await p.evaluate(() => { const g = window.__ckk; return { t: g.track.def.name, L: Math.round(g.track.length), ai: g.karts.slice(1).map(k => Math.round(k.s) + "@" + Math.round(k.speed)), stuck: g.karts.slice(1).filter(k => k.speed < 8).length }; })));
  }
  console.log("errs", errs.length); await b.close();
})();
