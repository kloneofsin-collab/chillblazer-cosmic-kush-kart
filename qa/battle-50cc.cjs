const { chromium } = require("/workspace/marble-gunslinger/tests/node_modules/playwright");
const res = { errors: [] };
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  page.on("pageerror", e => res.errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") res.errors.push(m.text()); });
  await page.goto("http://localhost:4182/", { waitUntil: "load" });
  await page.waitForTimeout(1500);
  await page.evaluate(() => { const b = [...document.querySelectorAll("button")].find(e => e.textContent.includes("PLAY")); b && b.click(); });
  await page.waitForTimeout(1500);
  const pills = () => page.evaluate(() => [...document.querySelectorAll("#class-pills .pill")].map(b => b.querySelector("b").textContent + (b.classList.contains("sel") ? "*" : "") + (b.classList.contains("locked") ? "(locked)" : "")));
  const clickText = (sel, txt) => page.evaluate(([sel, txt]) => { const b = [...document.querySelectorAll(sel)].find(e => e.textContent.includes(txt)); b && b.click(); return !!b; }, [sel, txt]);
  // choose 150cc for racing
  await clickText("#class-pills .pill", "150cc");
  res.circuit150 = await pills();
  await clickText("#mode-pills .pill", "BATTLE");
  res.battle = await pills();
  await clickText("#class-pills .pill", "150cc");
  res.battleAfterClicking150 = await pills();
  await page.screenshot({ path: "qa/b50-setup-battle.png" }); await page.setViewportSize({ width: 851, height: 393 }); await page.waitForTimeout(500); res.phoneScroll = await page.evaluate(() => document.documentElement.scrollHeight <= document.documentElement.clientHeight + 1); await page.screenshot({ path: "qa/b50-setup-battle-phone.png" }); await page.setViewportSize({ width: 1280, height: 800 });
  await clickText("#mode-pills .pill", "CIRCUIT");
  res.backToCircuit = await pills();
  await clickText("#mode-pills .pill", "SINGLE");
  res.backToSingle = await pills();
  await clickText("#mode-pills .pill", "BATTLE");
  // start battle via debug with 150 selected
  await page.evaluate(() => { const g = window.__ckk; g.setClass(2); g.setMode("battle"); g.setBattleArena(0); g.startBattle(); });
  await page.waitForFunction(() => window.__ckk.mode === "race", null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  res.battleRun = await page.evaluate(() => { const b = window.__ckk.battle; const p = b.player; return { hud: document.getElementById("hud-track").textContent, classIdx: b.classIdx, playerMaxSpeed: +p.maxSpeed.toFixed(2), aiMax: b.karts.slice(1).map(k => +k.maxSpeed.toFixed(2)) }; });
  await page.screenshot({ path: "qa/b50-battle-hud.png" });
  await browser.close();
  console.log(JSON.stringify(res, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
