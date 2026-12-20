import * as THREE from "three";
import "./style.css";
import { HEROES, WEAPONS, weaponInfo, asset, ORD, LAPS, type WeaponId, type Hero } from "./data";
import { Track } from "./track";
import { TRACKS, CLASSES, CUPS, GP_POINTS } from "./tracks";
import { VictoryStage } from "./podium";
import { makeKart, Particles, type Kart } from "./kart";
import { initAudio, sfx, setMuted, isMuted, engine, setHold, getSfxVolume, setSfxVolume, getMusicVolume, setMusicVolume, wakeForPreview, resumeHold, getCtx, getGainValues } from "./audio";
import * as music from "./music";
import { BATTLE_ARENAS, drawArenaPreview } from "./battle-arenas";
import { BattleMatch, type BattleRanking } from "./battle";

function initItemState(k: Kart) { Object.assign(k, { ult: 0, ultMesh: null, blazed: 0, blazeAura: null, steerHist: [], surge: 0, scorch: 0, scorchMesh: null }); }
const ULT_TIME = 5.5, ULT_GRACE = 0.8, BLAZE_TIME = 4.0, BLAZE_DELAY = 0.18, PULSE_R = 22, SURGE_TIME = 3.2;

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const isTouch = matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
if (isTouch) document.body.classList.add("touch");

// ---------- renderer / scene ----------
const app = $("app"), host = $("game");
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
renderer.setPixelRatio(pixelRatio);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
host.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x2a0838, 0.0026);
const camera = new THREE.PerspectiveCamera(70, 16 / 9, 0.3, 3200);
scene.add(new THREE.AmbientLight(0x7050b0, 0.7));
const hemi = new THREE.HemisphereLight(0xff77ff, 0x2200aa, 0.8); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0e0, 1.6); sun.position.set(150, 260, -500); scene.add(sun);
const rim = new THREE.DirectionalLight(0x00f0ff, 0.6); rim.position.set(-300, 120, 400); scene.add(rim);

let trackIdx = 0, classIdx = 1, cupIdx = 0, battleIdx = 0;
let raceMode: "circuit" | "single" | "battle" = "circuit";
let battle: BattleMatch | null = null;
interface GP { cup: number; race: number; pts: Record<string, number>; best: Record<string, number>; time: Record<string, number>; last: { id: string; pts: number; time: number }[] }
let gp: GP | null = null;
let stage: VictoryStage | null = null;
const newGP = (cup: number): GP => ({ cup, race: 0, pts: Object.fromEntries(HEROES.map(h => [h.id, 0])), best: Object.fromEntries(HEROES.map(h => [h.id, 9])), time: Object.fromEntries(HEROES.map(h => [h.id, 0])), last: [] });
function gpStandings(g: GP) { return [...HEROES].sort((a, b) => (g.pts[b.id] - g.pts[a.id]) || (g.best[a.id] - g.best[b.id]) || (g.time[a.id] - g.time[b.id])); }
function raceLabel() { const cl = CLASSES[classIdx].label; return gp ? "Race " + (gp.race + 1) + "/4 · " + CUPS[gp.cup].name + " · " + track.def.name + " · " + cl : track.def.name + " · " + cl; }
let track = new Track(TRACKS[0]);
const previews = TRACKS.map(d => new Track(d));
function loadTrack(i: number) {
  if (track.group.parent) track.dispose();
  track = new Track(TRACKS[i]); track.build(scene, renderer.capabilities.getMaxAnisotropy());
  const T = track.theme; const fog = scene.fog as THREE.FogExp2; fog.color.setHex(T.fog); fog.density = T.fogDensity;
  hemi.color.setHex(T.hemi[0]); hemi.groundColor.setHex(T.hemi[1]); renderer.toneMappingExposure = T.exposure;
  L = track.length; rebuildMinimap();
}
const fx = new Particles(900, true); scene.add(fx.points);
const smokeFx = new Particles(500, false); scene.add(smokeFx.points);

// ---------- sideways / sizing ----------
let autoRotate = true;
function applyLayout() {
  const portrait = window.innerHeight > window.innerWidth;
  document.body.classList.toggle("force-rot", isTouch && autoRotate && portrait);
  const w = app.clientWidth || window.innerWidth, h = app.clientHeight || window.innerHeight;
  app.style.setProperty("--vh", h / 100 + "px"); app.style.setProperty("--vw", w / 100 + "px");
  document.body.classList.toggle("short", h < 520);
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  (fx.points.material as THREE.ShaderMaterial).uniforms.uScale.value = h * 0.9;
  (smokeFx.points.material as THREE.ShaderMaterial).uniforms.uScale.value = h * 0.9;
}
let resizeT = 0;
const onResize = () => { clearTimeout(resizeT); resizeT = window.setTimeout(applyLayout, 80); };
window.addEventListener("resize", onResize);
window.addEventListener("orientationchange", onResize);
applyLayout();

async function goFullscreenLandscape() {
  try { const el: any = document.documentElement; if (!document.fullscreenElement) await (el.requestFullscreen?.({ navigationUI: "hide" }) ?? el.webkitRequestFullscreen?.()); } catch { /* ignore */ }
  try { await (window.screen.orientation as any)?.lock?.("landscape"); } catch { /* ignore */ }
  setTimeout(applyLayout, 300);
}

// ---------- state ----------
type Mode = "menu" | "select" | "countdown" | "race" | "results" | "paused" | "podium";
let mode: Mode = "menu";
let selected = 0;
let karts: Kart[] = [];
let player!: Kart;
let raceTime = 0, countdown = 0, finishDelay = -1;
let autoGas = false;
let shake = 0;
let L = track.length;

interface Hazard { kind: "dab" | "smoke"; s: number; d: number; r: number; life: number; owner: Kart; age: number; mesh?: THREE.Object3D; }
interface Proj { kind: "bomb" | "rocket" | "torpedo" | "roach"; s: number; d: number; h: number; vh: number; v: number; life: number; owner: Kart; target?: Kart; mesh: THREE.Object3D; }
interface Blast { mesh: THREE.Mesh; ring: THREE.Mesh; t: number; max: number; }
interface Pulse { owner: Kart; t: number; hit: Set<Kart>; ring: THREE.Mesh; dome: THREE.Mesh; }
let hazards: Hazard[] = []; let projs: Proj[] = []; let blasts: Blast[] = []; let pulses: Pulse[] = [];
/** remove an object and free its GPU geometry + materials (shared goldMat and cached textures are kept) */
function freeObj(o: THREE.Object3D) {
  o.removeFromParent();
  o.traverse(c => { const m = c as THREE.Mesh; if (m.geometry) m.geometry.dispose(); if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => { if (x !== goldMat) x.dispose(); }); });
}

// ---------- input ----------
const keys: Record<string, boolean> = {};
const touchState: Record<string, boolean> = {};
let firePressed = false, driftHeld = false;
addEventListener("keydown", e => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
  if (e.repeat) return;
  keys[e.code] = true;
  if ((e.code === "Space" || e.code === "ShiftLeft" || e.code === "ShiftRight") && mode === "race") firePressed = true;
  if (e.code === "KeyR" && (mode === "race" || mode === "countdown")) { if (battle) startBattle(); else startRace(); }
  if ((e.code === "Escape" || e.code === "KeyP") && (mode === "race" || mode === "paused")) togglePause();
  if (e.code === "KeyM") toggleMute();
  if (e.code === "KeyN") cycleMusic();
  if (e.code === "Enter" && mode === "menu") showSelect();
  else if (e.code === "Enter" && mode === "select") startSetupRace();
});
addEventListener("keyup", e => { keys[e.code] = false; });
const pointerKey = new Map<number, string>();
document.querySelectorAll<HTMLButtonElement>(".tb").forEach(b => {
  const k = b.dataset.k!;
  b.addEventListener("pointerdown", e => { e.preventDefault(); initAudio(); try { b.setPointerCapture(e.pointerId); } catch { /**/ } pointerKey.set(e.pointerId, k); touchState[k] = true; b.classList.add("pressed"); if (k === "fire" && mode === "race") firePressed = true; });
  const up = (e: PointerEvent) => { if (pointerKey.get(e.pointerId) !== k) return; pointerKey.delete(e.pointerId); if (![...pointerKey.values()].includes(k)) { touchState[k] = false; b.classList.remove("pressed"); } };
  b.addEventListener("pointerup", up); b.addEventListener("pointercancel", up); b.addEventListener("lostpointercapture", up);
  b.addEventListener("contextmenu", e => e.preventDefault());
});
function releaseTouch() { pointerKey.clear(); for (const k in touchState) touchState[k] = false; document.querySelectorAll(".tb.pressed").forEach(b => b.classList.remove("pressed")); }
addEventListener("blur", releaseTouch);
document.addEventListener("visibilitychange", () => { if (document.hidden) { releaseTouch(); setHold(true); } else if (mode !== "paused") setHold(false); });
host.addEventListener("pointerdown", () => initAudio());
["pointerdown", "touchstart", "keydown", "click"].forEach(ev => addEventListener(ev, () => initAudio(), { passive: true, capture: true }));

// ---------- UI setup ----------
function buildSelect() {
  const pills = $("class-pills"); pills.innerHTML = "";
  const battleLock = raceMode === "battle";
  CLASSES.forEach((cl, i) => { const b = document.createElement("button"); const on = battleLock ? i === 0 : i === classIdx; b.className = "pill" + (on ? " sel" : "") + (battleLock && i !== 0 ? " locked" : ""); b.innerHTML = "<b>" + cl.label + "</b><small>" + (battleLock && i === 0 ? "BATTLE" : cl.nick) + "</small>"; if (battleLock) { b.disabled = i !== 0; b.title = "Battle Mode is always 50cc"; } b.onclick = () => { if (battleLock) return; classIdx = i; sfx.got(); buildSelect(); }; pills.appendChild(b); });
  const mt = $("mode-pills"); mt.innerHTML = "";
  ([["circuit", "🏆 CIRCUIT", "4 TRACKS"], ["single", "🏁 SINGLE", "1 RACE"], ["battle", "⚔️ BATTLE", "4 ARENAS"]] as const).forEach(([m, a, b]) => { const el = document.createElement("button"); el.className = "pill" + (raceMode === m ? " sel" : ""); el.innerHTML = "<b>" + a + "</b><small>" + b + "</small>"; el.onclick = () => { raceMode = m; sfx.got(); buildSelect(); }; mt.appendChild(el); });
  $("btn-go").textContent = raceMode === "battle" ? "⚔️ BATTLE!" : "🏁 RACE!";
  const ct = $("cup-tabs"); ct.innerHTML = "";
  const tc = $("track-cards"); tc.innerHTML = ""; tc.classList.toggle("gp", raceMode === "circuit");
  if (raceMode === "battle") {
    const badge = document.createElement("div"); badge.className = "battle-badge"; badge.textContent = "🎈 BALLOON BATTLE · 3 BALLOONS · 2:00 · LAST KART STANDING";
    ct.appendChild(badge);
    BATTLE_ARENAS.forEach((ad, i) => {
      const el = document.createElement("div"); el.className = "tcard" + (i === battleIdx ? " sel" : ""); el.style.setProperty("--acc", ad.accent);
      const cvs = document.createElement("canvas"); cvs.width = 160; cvs.height = 100; drawArenaPreview(cvs, ad);
      el.appendChild(cvs);
      const info = document.createElement("div"); info.className = "tinfo"; info.innerHTML = '<div class="tn">' + ad.name + '</div><span class="tag">' + ad.tag + '</span><span class="tag lvl' + (ad.levels === 2 ? " two" : "") + '">' + ad.levels + (ad.levels === 2 ? " LEVELS" : " LEVEL") + '</span><div class="tv">' + ad.vibe + '</div>'; el.appendChild(info);
      el.onclick = () => { battleIdx = i; sfx.got(); buildSelect(); };
      el.ondblclick = () => startSetupRace();
      tc.appendChild(el);
    });
  } else {
    CUPS.forEach((cu, i) => { const el = document.createElement("button"); el.className = "cup" + (i === cupIdx ? " sel" : ""); el.style.setProperty("--acc", cu.accent); el.textContent = "🏆 " + cu.name; el.onclick = () => { cupIdx = i; const want = raceMode === "circuit" || !cu.tracks.includes(trackIdx) ? cu.tracks[0] : trackIdx; if (want !== trackIdx || track.def.id !== TRACKS[want].id) { trackIdx = want; loadTrack(want); } sfx.got(); buildSelect(); }; ct.appendChild(el); });
    CUPS[cupIdx].tracks.forEach((i, n) => { const td = TRACKS[i];
      const el = document.createElement("div"); el.className = "tcard" + ((raceMode === "circuit" || i === trackIdx) ? " sel" : ""); el.style.setProperty("--acc", td.accent);
      if (raceMode === "circuit") { const b = document.createElement("span"); b.className = "rnum"; b.textContent = String(n + 1); el.appendChild(b); }
      const cvs = document.createElement("canvas"); cvs.width = 160; cvs.height = 100; drawPreview(cvs, previews[i], td.accent);
      el.appendChild(cvs);
      const info = document.createElement("div"); info.className = "tinfo"; info.innerHTML = '<div class="tn">' + td.name + '</div><span class="tag">' + td.tag + '</span><div class="tv">' + td.vibe + '</div>'; el.appendChild(info);
      el.onclick = () => { if (raceMode === "circuit") { raceMode = "single"; } if (trackIdx !== i) { trackIdx = i; loadTrack(i); } sfx.got(); buildSelect(); };
      tc.appendChild(el);
    });
  }
  const c = $("cards"); c.innerHTML = "";
  HEROES.forEach((h, i) => {
    const el = document.createElement("div"); el.className = "card" + (i === selected ? " sel" : "");
    const bar = (n: string, v: number) => '<div>' + n + '</div><div class="bar"><i style="width:' + v * 20 + '%"></i></div>';
    el.innerHTML = '<img src="' + asset(h.kartArt) + '" alt="' + h.name + '"/><div class="nm">' + h.name + '</div><div class="q">"' + h.quote + '"</div><div class="stats"><b>' + h.role + '</b>' + bar("Speed", h.speed) + bar("Accel", h.accel) + bar("Handling", h.handling) + '</div>';
    el.onclick = () => { selected = i; initAudio(); sfx.got(); buildSelect(); };
    el.ondblclick = () => startSetupRace();
    c.appendChild(el);
  });
}
function drawPreview(cvs: HTMLCanvasElement, t: Track, accent: string) {
  const g = cvs.getContext("2d")!; let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of t.pos) { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z); }
  const sc = Math.min(140 / (maxX - minX), 84 / (maxZ - minZ)); const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
  g.clearRect(0, 0, 160, 100); g.lineJoin = "round"; g.beginPath();
  t.pos.forEach((p, i) => { const x = 80 + (p.x - cx) * sc, y = 50 + (p.z - cz) * sc; if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath();
  g.shadowColor = accent; g.shadowBlur = 10; g.strokeStyle = accent; g.lineWidth = 7; g.stroke(); g.shadowBlur = 0; g.strokeStyle = "#fff"; g.lineWidth = 2; g.stroke();
  const p0 = t.pos[0]; g.fillStyle = "#fff"; g.beginPath(); g.arc(80 + (p0.x - cx) * sc, 50 + (p0.z - cz) * sc, 4, 0, 7); g.fill();
}
function buildGuide() {
  $("guide-list").innerHTML = WEAPONS.map(w => '<div class="gitem"><img src="' + asset(w.icon) + '" alt=""/><div><b>' + w.name + '</b><p>' + w.desc + '</p></div></div>').join("");
}
buildGuide();
function screen(id: string | null) { if (typeof mixerOpen !== "undefined") closeMixer(); for (const s of ["menu", "select", "guide", "results", "pausemenu"]) $(s).classList.toggle("hidden", s !== id); }
function showSelect() { closeMixer(); initAudio(); music.scene("menu"); endCeremony(); if (!track.group.parent) loadTrack(trackIdx); mode = "select"; buildSelect(); screen("select"); $("hud").classList.add("hidden"); }
$("btn-play").onclick = () => { if (isTouch) goFullscreenLandscape(); showSelect(); };
$("btn-guide").onclick = () => screen("guide");
$("btn-guide-back").onclick = () => screen("menu");
$("btn-back").onclick = () => { mode = "menu"; screen("menu"); music.scene("menu"); };
$("btn-go").onclick = () => startSetupRace();
$("btn-change").onclick = () => showSelect();
$("btn-gp-next").onclick = () => { if (gp) { gp.race++; startRace(); } };
let lastWasBattle = false;
$("btn-cer-again").onclick = () => { endCeremony(); if (lastWasBattle) { startBattle(); return; } if (gp) gp = newGP(gp.cup); startRace(); };
$("btn-cer-next").onclick = () => { endCeremony(); if (lastWasBattle) { battleIdx = (battleIdx + 1) % BATTLE_ARENAS.length; startBattle(); return; } if (gp) { cupIdx = (gp.cup + 1) % CUPS.length; gp = newGP(cupIdx); } else { trackIdx = (trackIdx + 1) % TRACKS.length; cupIdx = Math.floor(trackIdx / 4); } startRace(); };
$("btn-cer-setup").onclick = () => showSelect();
$("btn-cer-more").onclick = () => $("cer-rest").classList.toggle("hidden");
function startSetupRace() { if (raceMode === "battle") { gp = null; startBattle(); return; } if (raceMode === "circuit") gp = newGP(cupIdx); else gp = null; startRace(); }
$("btn-resume").onclick = () => togglePause();
$("btn-restart").onclick = () => { setHold(false); if (battle) startBattle(); else startRace(); };
$("btn-quit").onclick = () => { setHold(false); mode = "menu"; gp = null; clearRace(); screen("menu"); $("hud").classList.add("hidden"); music.scene("menu"); };
$("btn-pause").onclick = () => togglePause();
$("btn-fs").onclick = () => goFullscreenLandscape();
$("btn-fs2").onclick = () => goFullscreenLandscape();
$("btn-gas").onclick = () => { autoGas = !autoGas; $("btn-gas").classList.toggle("on", autoGas); document.body.classList.toggle("autogas", autoGas); $("btn-gas").textContent = autoGas ? "⛽ AUTO" : "⛽ OFF"; };
function syncMuteUI() { $("btn-sound").textContent = isMuted() ? "🔇" : "🔊"; syncMixer(); }
function toggleMute() { setMuted(!isMuted()); syncMuteUI(); }
// HUD sound button opens the volume mixer (master mute lives inside it); M still toggles master mute
$("btn-sound").onclick = () => { initAudio(); toggleMixer("hud"); };

// ---------- volume mixer (SFX + music) ----------
let mixerOpen = false;
const lastVol: Record<string, number> = { sfx: 1, music: 1 };
// build the rows once, then clone them into the pause overlay so both stay in sync
{
  const pause = $("pause-mix"); const mx = $("mixer");
  mx.querySelectorAll(".mx-row").forEach(r => pause.appendChild(r.cloneNode(true)));
  const foot = mx.querySelector(".mx-foot")!.cloneNode(true) as HTMLElement;
  foot.querySelectorAll("button").forEach(b => { b.removeAttribute("id"); b.classList.add(b.textContent!.includes("MUTE") ? "mx-mute" : "mx-style"); });
  pause.appendChild(foot);
}
function syncMixer() {
  const sv = getSfxVolume(), mv = getMusicVolume();
  document.querySelectorAll<HTMLInputElement>(".mx-range").forEach(r => { const ch = r.dataset.ch!; const v = ch === "sfx" ? sv : mv; r.value = String(Math.round(v * 100)); r.style.setProperty("--p", Math.round(v * 100) + "%"); });
  document.querySelectorAll<HTMLElement>(".mx-pct").forEach(p => { const ch = p.dataset.ch!; p.textContent = Math.round((ch === "sfx" ? sv : mv) * 100) + "%"; });
  document.querySelectorAll<HTMLElement>(".mx-ico").forEach(b => { const ch = b.dataset.ch!; const v = ch === "sfx" ? sv : mv; b.textContent = ch === "sfx" ? (v <= 0 ? "🔇" : "🔊") : (v <= 0 ? "🔕" : "🎵"); b.classList.toggle("off", v <= 0); });
  const ch = music.getChoice();
  document.querySelectorAll<HTMLElement>("#mx-style, .mx-style").forEach(b => b.textContent = music.ICON[ch] + " " + music.LABEL[ch]);
  document.querySelectorAll<HTMLElement>("#mx-mute, .mx-mute").forEach(b => { b.textContent = isMuted() ? "🔇 UNMUTE ALL" : "🔊 MUTE ALL"; b.classList.toggle("on", isMuted()); });
}
function setChan(ch: string, v: number) { if (ch === "sfx") setSfxVolume(v); else setMusicVolume(v); if (v > 0) lastVol[ch] = v; syncMixer(); }
function openMixer(from: "setup" | "hud") {
  mixerOpen = true; const mx = $("mixer"); mx.classList.remove("hidden");
  mx.classList.toggle("from-setup", from === "setup"); mx.classList.toggle("from-hud", from === "hud");
  syncMixer();
}
function closeMixer() { if (!mixerOpen) return; mixerOpen = false; $("mixer").classList.add("hidden"); resumeHold(); }
function toggleMixer(from: "setup" | "hud") { if (mixerOpen) closeMixer(); else openMixer(from); }
$("btn-vol-setup").onclick = () => { initAudio(); toggleMixer("setup"); };
$("mx-close").onclick = () => closeMixer();
// keep slider drags from reaching the canvas, steering pads or game keys
for (const el of [$("mixer"), $("pause-mix")]) {
  for (const ev of ["pointerdown", "pointermove", "pointerup", "touchstart", "touchmove", "touchend", "mousedown", "click"]) el.addEventListener(ev, e => e.stopPropagation());
  el.addEventListener("keydown", e => e.stopPropagation());
}
document.querySelectorAll<HTMLInputElement>(".mx-range").forEach(r => {
  const ch = r.dataset.ch!;
  r.addEventListener("input", () => { initAudio(); if (mode === "paused") wakeForPreview(); setChan(ch, Number(r.value) / 100); });
  r.addEventListener("change", () => { if (ch === "sfx" && getSfxVolume() > 0 && !isMuted()) { wakeForPreview(); sfx.preview(); if (mode === "paused") setTimeout(() => { if (mode === "paused" && !mixerOpen) resumeHold(); }, 600); } });
});
document.querySelectorAll<HTMLButtonElement>(".mx-ico").forEach(b => b.addEventListener("click", () => {
  initAudio(); const ch = b.dataset.ch!; const v = ch === "sfx" ? getSfxVolume() : getMusicVolume();
  if (v > 0) { lastVol[ch] = v; setChan(ch, 0); } else setChan(ch, lastVol[ch] > 0 ? lastVol[ch] : 1);
  if (ch === "sfx" && getSfxVolume() > 0 && !isMuted()) { wakeForPreview(); sfx.preview(); if (mode === "paused") setTimeout(() => { if (mode === "paused" && !mixerOpen) resumeHold(); }, 600); }
}));
document.querySelectorAll<HTMLElement>("#mx-mute, .mx-mute").forEach(b => b.addEventListener("click", () => { initAudio(); toggleMute(); }));
document.querySelectorAll<HTMLElement>("#mx-style, .mx-style").forEach(b => b.addEventListener("click", () => cycleMusic()));
// tap outside the mixer closes it
document.addEventListener("pointerdown", e => { if (!mixerOpen) return; const t = e.target as HTMLElement; if ($("mixer").contains(t) || t.closest("#btn-sound, #btn-vol-setup")) return; closeMixer(); }, true);
syncMixer();
document.querySelectorAll("button").forEach(b => b.addEventListener("click", () => initAudio()));
function updateMusicUI() {
  const ch = music.getChoice();
  $("btn-music").textContent = music.ICON[ch]; $("btn-music").title = "Music: " + music.LABEL[ch] + " (N)";
  $("btn-music-setup").innerHTML = "<b>🎵 " + (ch === "auto" || ch === "off" ? music.LABEL[ch] : music.LABEL[ch]) + "</b><small>MUSIC</small>";
  $("btn-music-setup").classList.toggle("sel", ch !== "auto");
}
let toastT = 0;
function cycleMusic() {
  initAudio(); music.cycleChoice(); updateMusicUI();
  const curTrackId = battle ? battle.arena.def.id : track.def.id;
  const ch = music.getChoice(); const t = $("music-toast"); t.textContent = music.ICON[ch] + " Music: " + (ch === "auto" ? "AUTO (" + music.LABEL[music.TRACK_GENRE[curTrackId] ?? "grandprix"] + ")" : music.LABEL[ch]);
  t.classList.add("show"); clearTimeout(toastT); toastT = window.setTimeout(() => t.classList.remove("show"), 1800);
  if (mode === "select" && ch !== "auto" && ch !== "off") music.preview(ch);
}
$("btn-music").onclick = () => cycleMusic();
$("btn-music-setup").onclick = () => cycleMusic();
updateMusicUI();
function togglePause() {
  closeMixer();
  if (mode === "race") { mode = "paused"; screen("pausemenu"); syncMixer(); setHold(true); }
  else if (mode === "paused") { mode = "race"; screen(null); setHold(false); }
}

// preload images
{
  const files = ["title-banner.png", ...HEROES.map(h => h.portrait), ...HEROES.map(h => h.kartArt), ...WEAPONS.map(w => w.icon)];
  let n = 0; const done = () => { if (++n >= files.length) $("loading").classList.add("hidden"); };
  files.forEach(f => { const im = new Image(); im.onload = done; im.onerror = done; im.src = asset(f); });
  setTimeout(() => $("loading").classList.add("hidden"), 5000);
}

// ---------- race setup ----------
function setHudMode(isBattle: boolean) {
  $("hud").classList.toggle("battle-hud", isBattle);
  $("lbl-pos").textContent = isBattle ? "BALLOONS" : "POS";
  $("lbl-lap").textContent = isBattle ? "ALIVE" : "LAP";
  $("lbl-time").textContent = "TIME";
  $("lbl-speed").textContent = isBattle ? "KOs" : "SPEED";
  $("hud-time").classList.remove("urgent");
}
function clearRace() {
  if (battle) { battle.dispose(); battle = null; }
  setHudMode(false);
  for (const k of karts) { if (k.ultMesh) freeObj(k.ultMesh); freeObj(k.model.root); k.ultMesh = null; k.blazeAura = null; k.scorchMesh = null; }
  for (const h of hazards) if (h.mesh) freeObj(h.mesh);
  for (const p of projs) freeObj(p.mesh);
  for (const b of blasts) { freeObj(b.mesh); freeObj(b.ring); }
  for (const p of pulses) { freeObj(p.ring); freeObj(p.dome); }
  karts = []; hazards = []; projs = []; blasts = []; pulses = [];
}
/** crisp green weed-leaf balloon HUD icon (matches the 3D weed-leaf balloons) */
const LEAF_BALLOON_ICON = '<svg class="leaf-balloon" viewBox="0 0 40 48" aria-label="weed-leaf balloon">'
  + '<path d="M20 40 C19 43 21 45 20 48" stroke="#ffffff" stroke-width="1.3" fill="none" opacity=".85"/>'
  + '<path d="M20 36.5 L17.6 40 L22.4 40 Z" fill="#1fbf12"/>'
  + '<path d="M20 2 C22.2 7 22.6 12 21.4 17.5 C24 12.5 27.4 9.4 31.5 7.6 C29.6 12.4 27 16.2 22.8 19.6 C27.6 17.2 32.2 16.8 37 18.6 C32.8 21.8 28.6 23.2 23.2 23.4 C27 25.4 29.2 28.2 30.4 32 C26.4 30.4 23.4 28 21 24.6 L20.6 34.5 L19.4 34.5 L19 24.6 C16.6 28 13.6 30.4 9.6 32 C10.8 28.2 13 25.4 16.8 23.4 C11.4 23.2 7.2 21.8 3 18.6 C7.8 16.8 12.4 17.2 17.2 19.6 C13 16.2 10.4 12.4 8.5 7.6 C12.6 9.4 16 12.5 18.6 17.5 C17.4 12 17.8 7 20 2 Z" fill="url(#lbg)" stroke="#d8ffb0" stroke-width="1.1" stroke-linejoin="round"/>'
  + '<path d="M20 6 L20 33 M20 20 L31 18.8 M20 20 L9 18.8 M20 18 L28.5 9.5 M20 18 L11.5 9.5" stroke="#0c6b08" stroke-width="0.9" opacity=".7" fill="none"/>'
  + '<ellipse cx="16.5" cy="10" rx="1.6" ry="3.2" fill="#ffffff" opacity=".55" transform="rotate(18 16.5 10)"/>'
  + '<defs><linearGradient id="lbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9dff5a"/><stop offset=".55" stop-color="#39ff14"/><stop offset="1" stop-color="#149c08"/></linearGradient></defs>'
  + '</svg>';
function fmtBattleTime(sec: number) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60), r = s % 60;
  return m + ":" + (r < 10 ? "0" : "") + r;
}
function updateBattleHud() {
  if (!battle) return;
  const p = battle.player;
  const bStr = p.balloons > 0 ? LEAF_BALLOON_ICON.repeat(p.balloons) : "💀";
  setText("hud-pos", bStr);
  setText("hud-lap", battle.aliveCount + "<small>/6</small>");
  setText("hud-time", fmtBattleTime(battle.timeLeft));
  $("hud-time").classList.toggle("urgent", battle.timeLeft <= 15 && battle.timeLeft > 0);
  setText("hud-speed", String(p.kos));
  $("lock-warn").classList.toggle("hidden", !battle.lockedOnPlayer);
  $("haze").classList.toggle("hidden", !(p.hazed > 0));
  $("boostfx").classList.toggle("hidden", !(p.boost > 0) || p.surge > 0 || p.ult > 0);
  $("surgefx").classList.toggle("hidden", !(p.surge > 0) || p.ult > 0);
  $("ultfx").classList.toggle("hidden", !(p.ult > 0));
  $("blazed").classList.toggle("hidden", !(p.blazed > 0));
  if (p.blind > 0 && !papersShown) showPapers();
}
function onBattleFinish(rankings: BattleRanking[]) {
  const arenaDef = BATTLE_ARENAS[battleIdx];
  lastWasBattle = true;
  const order = rankings.map(r => r.hero);
  const rows = rankings.map((r, i) => ({
    hero: r.hero,
    info: ORD[i] + " · " + (r.balloons > 0 ? "🎈".repeat(r.balloons) : "OUT") + " · " + r.kos + " KO" + (r.kos === 1 ? "" : "s"),
  }));
  startCeremony(order, rows, {
    title: rankings[0]?.isPlayer ? "🏆 BATTLE CHAMPION!" : "⚔️ BATTLE RESULTS!",
    sub: arenaDef.name + " · 50cc " + CLASSES[0].nick,
    nextLabel: "NEXT ARENA ▶",
  });
}
function startBattle() {
  setHold(false); initAudio(); clearRace(); endCeremony();
  if (track.group.parent) track.dispose();
  lastWasBattle = true;
  battle = new BattleMatch(battleIdx, selected, classIdx, scene, renderer.capabilities.getMaxAnisotropy(), fx, smokeFx, {
    setItemHud,
    showBanner: (msg, dur = 2.0) => { showBanner(msg); bannerT = dur; },
    showGoo,
    showPapers,
    onFinish: onBattleFinish,
  });
  const D = battle.arena.def;
  const fog = scene.fog as THREE.FogExp2; fog.color.setHex(D.fog); fog.density = D.fogDensity;
  hemi.color.setHex(D.hemi[0]); hemi.groundColor.setHex(D.hemi[1]); renderer.toneMappingExposure = D.exposure;
  music.setRaceTrack(D.id); music.scene("race", true);
  countdown = 3.999; mode = "countdown"; shake = 0; lastCount = -1;
  ($("hud-portrait") as HTMLImageElement).src = asset(battle.player.hero.portrait);
  setItemHud(null, false);
  setHudMode(true);
  screen(null); $("hud").classList.remove("hidden");
  for (const id of ["goo", "papers", "haze", "boostfx", "lock-warn", "blazed", "surgefx", "ultfx"]) $(id).classList.add("hidden");
  battle.snapCamera(camera);
  $("hud-track").textContent = "⚔️ BATTLE · " + D.name + " · 50cc";
  showBanner("⚔️ " + D.name.toUpperCase() + " · 3 BALLOONS!"); bannerT = 2.8;
  updateBattleHud();
  battle.drawMinimap(mctx);
}
function startRace() {
  setHold(false); initAudio(); clearRace(); endCeremony();
  lastWasBattle = false;
  if (gp) { cupIdx = gp.cup; trackIdx = CUPS[gp.cup].tracks[gp.race]; }
  if (track.def.id !== TRACKS[trackIdx].id || !track.group.parent) loadTrack(trackIdx);
  const order = [selected, ...HEROES.map((_, i) => i).filter(i => i !== selected)];
  // player starts at the back-middle of the grid for fun
  const gridSlots = order.map((_, i) => i);
  order.forEach((hi, n) => {
    const slot = n === 0 ? 4 : gridSlots[n - 1 + (n - 1 >= 4 ? 1 : 0)];
    const k = makeKart(HEROES[hi], n, n === 0); const cls = CLASSES[classIdx]; k.maxSpeed *= cls.speed; k.accel *= cls.accel; k.turn *= cls.turn;
    k.s = -8 - Math.floor(slot / 2) * 8; k.d = slot % 2 ? 5 : -5; k.laneTarget = k.d;
    if (!k.isPlayer) { const diff = cls.aiSkill[0] + Math.random() * (cls.aiSkill[1] - cls.aiSkill[0]) + n * 0.006; k.maxSpeed *= diff; }
    initItemState(k); scene.add(k.model.root); karts.push(k);
  });
  player = karts[0];
  for (const b of track.itemBoxes) b.respawn = 0;
  music.setRaceTrack(track.def.id); music.scene("race", true);
  raceTime = 0; countdown = 3.999; finishDelay = -1; mode = "countdown"; shake = 0;
  ($("hud-portrait") as HTMLImageElement).src = asset(player.hero.portrait);
  setItemHud(null, false);
  screen(null); $("hud").classList.remove("hidden");
  for (const id of ["goo", "papers", "haze", "boostfx", "lock-warn", "blazed", "surgefx", "ultfx"]) $(id).classList.add("hidden");
  for (const k of karts) placeKart(k, 0);
  snapCamera();
  $("hud-track").textContent = raceLabel();
  showBanner((gp ? "RACE " + (gp.race + 1) + "/4 · " : "") + track.def.name.toUpperCase() + " · " + CLASSES[classIdx].label); bannerT = 2.8;
  lastCount = -1;
}

// ---------- items ----------
/** pos = race position, 1 (leader) .. 6 (last). The 420 Ultimate only ever rolls in last place. */
function itemWeights(pos: number): [WeaponId, number][] {
  pos = THREE.MathUtils.clamp(Math.round(pos), 1, 6);
  const t = (pos - 1) / 5; // 0 front .. 1 back
  const w: [WeaponId, number][] = [["dabs", 30 - 20 * t], ["joint", 25 - 15 * t], ["paper", 15], ["bomb", 15 + 5 * t], ["bazooka", 15 + 5 * t], ["torpedo", 25 * t],
    ["indica", pos >= 2 && pos <= 5 ? 14 : 6], ["roach", pos >= 2 ? 10 + 8 * t : 0], ["sativa", pos >= 2 ? 8 + 10 * t : 3]];
  if (pos === 6) { const sum = w.reduce((a, b) => a + b[1], 0); w.push(["420", sum * 0.38 / 0.62]); } // ~38% in last place
  return w;
}
function rollItem(pos: number): WeaponId {
  const w = itemWeights(pos);
  let r = Math.random() * w.reduce((a, b) => a + b[1], 0);
  for (const [id, wt] of w) { r -= wt; if (r <= 0) return id; }
  return "bomb";
}
let rollTick = 0;
function setItemHud(id: WeaponId | null, rolling: boolean) {
  const img = $("item-img") as HTMLImageElement, fire = $("fire-img") as HTMLImageElement;
  $("item-box").classList.toggle("rolling", rolling);
  if (id) { const src = asset(weaponInfo(id).icon); if (img.getAttribute("src") !== src) { img.src = src; } img.style.display = ""; $("item-none").style.display = "none"; if (!rolling) fire.src = src; }
  else { img.style.display = "none"; img.removeAttribute("src"); $("item-none").style.display = ""; fire.removeAttribute("src"); }
}

// ---------- helpers ----------
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3();
const sm = track.sample(0);
function placeKart(k: Kart, t: number) {
  track.sample(k.s, sm);
  const fwd = tmpV.copy(sm.tan).multiplyScalar(Math.cos(k.yaw)).addScaledVector(sm.right, Math.sin(k.yaw)).normalize();
  k.fwd.copy(fwd);
  k.pos.copy(sm.pos).addScaledVector(sm.right, k.d).addScaledVector(sm.up, 0.05 + k.hop + k.jumpY);
  const root = k.model.root; root.position.copy(k.pos);
  root.up.copy(sm.up); root.lookAt(tmpV2.copy(k.pos).add(fwd));
  const body = k.model.body;
  const driftYaw = k.drifting ? k.driftDir * 0.38 : 0;
  body.rotation.y += ((k.spin > 0 ? k.spinAngle : driftYaw) - body.rotation.y) * (k.spin > 0 ? 1 : 0.2);
  body.rotation.x = k.jumpPitch;
  body.rotation.z = -k.steer * 0.06 * Math.min(1, k.speed / 30) + (k.sticky > 0 ? Math.sin(t * 18) * 0.08 : 0);
  body.position.y = Math.sin(t * 25 + k.idx) * 0.03 * Math.min(1, k.speed / 20);
  k.wheelRot += k.speed * 0.033 * 2;
  for (const w of k.model.wheels) w.rotation.x = k.wheelRot;
  for (const fw of k.model.frontWheels) fw.rotation.y = -k.steer * 0.45;
  const boosting = k.boost > 0, surging = k.surge > 0;
  for (const f of k.model.flames) {
    f.visible = boosting || k.speed > k.maxSpeed * 0.9;
    if (surging) f.scale.set(1.7, 2.6 + Math.random() * 1.0, 1.7);
    else f.scale.set(1, boosting ? 1.6 + Math.random() * 0.8 : 0.5 + Math.random() * 0.3, 1);
    (f.material as THREE.MeshBasicMaterial).color.setHex(surging ? (Math.random() < 0.5 ? 0x39ff14 : 0x7dff5b) : boosting ? 0xff7a00 : 0x00f0ff);
  }
  const g = k.model.glow;
  g.position.y = 0.07 - k.jumpY;
  const airFade = THREE.MathUtils.clamp(1 - k.jumpY * 0.09, 0.28, 1);
  g.scale.setScalar(airFade);
  (g.material as THREE.MeshBasicMaterial).opacity = (0.4 + Math.sin(t * 6 + k.idx) * 0.15) * airFade;
  if (k.model.cape) {
    const cape = k.model.cape; const pa = (cape.geometry.getAttribute("position") as THREE.BufferAttribute); const base = cape.userData.base as Float32Array;
    const sp = Math.min(1, k.speed / 40);
    for (let i = 0; i < pa.count; i++) { const y = base[i * 3 + 1]; const x = base[i * 3]; const f = -y / 1.8; pa.setXYZ(i, x, y * (1 - sp * 0.5), -f * sp * 1.4 + Math.sin(t * 12 + y * 4 + x) * 0.12 * f); }
    pa.needsUpdate = true;
  }
  if (k.invuln > 0 && k.spin <= 0) root.visible = Math.floor(t * 20) % 2 === 0; else root.visible = true;
  if (k.ult > 0) root.visible = false;
  if (k.ultMesh) {
    const u = k.ultMesh; u.position.copy(k.pos).addScaledVector(sm.up, 1.75); u.quaternion.copy(root.quaternion);
    const spin = u.userData.spin as THREE.Group; spin.rotation.z = -t * 9;
    const age = ULT_TIME - k.ult, sc = Math.max(0.05, Math.min(1, age / 0.3, k.ult / 0.3));
    u.scale.setScalar(sc * (1 + Math.sin(t * 30) * 0.015));
    const glow = u.userData.glow as THREE.Mesh; glow.scale.setScalar(1 + Math.sin(t * 22) * 0.18);
  }
  if (k.blazeAura) { const a = k.blazeAura; a.rotation.z = t * 4; a.scale.setScalar(1 + Math.sin(t * 9) * 0.12); (a.material as THREE.MeshBasicMaterial).opacity = 0.55 + Math.sin(t * 13) * 0.25; }
  if (k.scorchMesh) (k.scorchMesh.material as THREE.MeshBasicMaterial).opacity = Math.min(1, k.scorch / 0.6) * (0.85 + Math.random() * 0.15);
}
function places() {
  const sorted = [...karts].sort((a, b) => {
    if (a.finished && b.finished) return a.finishTime - b.finishTime;
    if (a.finished) return -1; if (b.finished) return 1;
    return b.s - a.s;
  });
  sorted.forEach((k, i) => k.place = i);
  return sorted;
}

// ---------- weapons ----------
function trackPoint(s: number, d: number, h: number, out = new THREE.Vector3()) { return track.point(s, d, h, out); }
const goldMat = new THREE.MeshStandardMaterial({ color: 0xffb020, metalness: 0.4, roughness: 0.08, emissive: 0xaa5500, emissiveIntensity: 0.6, transparent: true, opacity: 0.92 });
function useItem(k: Kart) {
  const id = k.item; if (!id) return; k.item = null;
  if (k.isPlayer) { setItemHud(null, false); }
  const near = k.isPlayer || Math.abs(track.delta(player.s, k.s)) < 60;
  switch (id) {
    case "dabs": {
      for (const off of [[-5, 0], [-9, (Math.random() - 0.5) * 6]]) {
        const s = k.s + off[0], d = THREE.MathUtils.clamp(k.d + off[1], -track.halfW + 2, track.halfW - 2), r = off[0] === -5 ? 2.8 : 2.0;
        const g = new THREE.Group();
        const pud = new THREE.Mesh(new THREE.CircleGeometry(r, 20), goldMat); pud.rotation.x = -Math.PI / 2; g.add(pud);
        for (let b = 0; b < 5; b++) { const bl = new THREE.Mesh(new THREE.SphereGeometry(0.3 + Math.random() * 0.4, 8, 6), goldMat); bl.position.set((Math.random() - 0.5) * r * 1.4, 0.1, (Math.random() - 0.5) * r * 1.4); bl.scale.y = 0.4; g.add(bl); }
        track.sample(s, sm); g.position.copy(sm.pos).addScaledVector(sm.right, d).addScaledVector(sm.up, 0.12);
        g.up.copy(sm.up); g.lookAt(tmpV.copy(g.position).add(sm.tan)); scene.add(g);
        hazards.push({ kind: "dab", s, d, r, life: 28, owner: k, age: 0, mesh: g });
      }
      if (near) sfx.drop(); break;
    }
    case "joint": k.jointTimer = 4; k.jointEmit = 0; if (near) sfx.smoke(); break;
    case "bomb": projs.push({ kind: "bomb", s: k.s + 3, d: k.d, h: 1.6, vh: 10, v: Math.max(k.speed, 20) + 26, life: 1.7, owner: k, mesh: makeBomb() }); if (near) sfx.fire(); break;
    case "bazooka": projs.push({ kind: "rocket", s: k.s + 3, d: k.d, h: 1.2, vh: 0, v: Math.max(k.speed, 20) + 80, life: 2.4, owner: k, mesh: makeRocket() }); if (near) sfx.fire(); break;
    case "torpedo": {
      const order = places(); let target = order.find(o => o !== k && !o.finished);
      if (target && order[0] === k) target = order.find(o => o !== k && !o.finished);
      if (!target) break;
      projs.push({ kind: "torpedo", s: k.s + 3, d: k.d, h: 1.3, vh: 0, v: Math.max(k.speed + 25, 82), life: 16, owner: k, target, mesh: makeTorpedo() });
      if (near) sfx.fire(); if (target.isPlayer) sfx.lock(); break;
    }
    case "paper": {
      let victims = karts.filter(o => o !== k && !o.finished && o.s > k.s);
      if (victims.length === 0) victims = karts.filter(o => o !== k && !o.finished).sort((a, b) => Math.abs(a.s - k.s) - Math.abs(b.s - k.s)).slice(0, 2);
      for (const v of victims) { if (v.invuln > 0) continue; if (v.isPlayer) { v.blind = 3.5; showPapers(); } else { v.blind = 2.2; v.swerve = (Math.random() < 0.5 ? -1 : 1); } }
      sfx.paper(); break;
    }
    case "420": startUlt(k, near); break;
    case "indica": firePulse(k, near); break;
    case "roach": {
      const rivals = karts.filter(o => o !== k && !o.finished);
      const ahead = rivals.filter(o => track.delta(k.s, o.s) > 0).sort((a, b) => track.delta(k.s, a.s) - track.delta(k.s, b.s));
      const target = ahead[0] ?? rivals.sort((a, b) => Math.abs(track.delta(k.s, a.s)) - Math.abs(track.delta(k.s, b.s)))[0];
      if (!target) break;
      projs.push({ kind: "roach", s: k.s + 3, d: k.d, h: 1.25, vh: 0, v: Math.max(k.speed + 45, 105), life: 8, owner: k, target, mesh: makeRoach() });
      if (near) sfx.roach(); if (target.isPlayer) sfx.lock(); break;
    }
    case "sativa": {
      k.surge = SURGE_TIME; k.boost = Math.max(k.boost, SURGE_TIME); k.speed = Math.max(k.speed, k.maxSpeed * 0.9);
      if (near) sfx.surge(); break;
    }
  }
  if (k.isPlayer) showBanner(id === "420" ? "🔥 420 ULTIMATE! 🔥" : weaponInfo(id).name.toUpperCase() + "!");
}

// ---------- 420 Ultimate: giant rolling blunt ----------
let bluntTex: THREE.CanvasTexture | null = null, scorchTex: THREE.CanvasTexture | null = null; // cached, shared (never disposed per-use)
function getBluntTex() {
  if (bluntTex) return bluntTex;
  const c = document.createElement("canvas"); c.width = 256; c.height = 256; const g = c.getContext("2d")!;
  g.fillStyle = "#6b3f1d"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2500; i++) { const v = 60 + Math.random() * 70; g.fillStyle = "rgba(" + (v + 40 | 0) + "," + (v * 0.6 | 0) + "," + (v * 0.3 | 0) + ",0.35)"; g.fillRect(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 6, 1 + Math.random() * 2); }
  g.lineWidth = 7; for (let i = -4; i < 8; i++) { g.strokeStyle = "rgba(40,20,8,0.75)"; g.beginPath(); g.moveTo(i * 48, 0); g.lineTo(i * 48 + 128, 256); g.stroke(); g.strokeStyle = "rgba(170,110,60,0.45)"; g.lineWidth = 2; g.beginPath(); g.moveTo(i * 48 + 6, 0); g.lineTo(i * 48 + 134, 256); g.stroke(); g.lineWidth = 7; }
  g.strokeStyle = "rgba(57,255,20,0.55)"; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 32 + i * 64); g.lineTo(256, 32 + i * 64); g.stroke(); }
  bluntTex = new THREE.CanvasTexture(c); bluntTex.colorSpace = THREE.SRGBColorSpace; bluntTex.wrapS = bluntTex.wrapT = THREE.RepeatWrapping; bluntTex.repeat.set(2, 1);
  return bluntTex;
}
function makeBlunt() {
  const u = new THREE.Group(), spin = new THREE.Group(); u.add(spin);
  const wrap = new THREE.MeshStandardMaterial({ map: getBluntTex(), color: 0xc08050, roughness: 0.85, emissive: 0x2a1204, emissiveIntensity: 0.6 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.75, 7, 24, 1), wrap); body.rotation.x = Math.PI / 2; spin.add(body);
  const taper = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.25, 1.4, 24, 1), wrap); taper.rotation.x = Math.PI / 2; taper.position.z = 4.2; spin.add(taper);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.75, 0.25, 20), new THREE.MeshStandardMaterial({ color: 0x3a1f0c, roughness: 1 })); tip.rotation.x = Math.PI / 2; tip.position.z = 5.0; spin.add(tip);
  const ash = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.7, 0.35, 24), new THREE.MeshStandardMaterial({ color: 0x8a8580, roughness: 1 })); ash.rotation.x = Math.PI / 2; ash.position.z = -3.6; spin.add(ash);
  const cherry = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.5, 0.4, 24), new THREE.MeshBasicMaterial({ color: 0xff3a00 })); cherry.rotation.x = Math.PI / 2; cherry.position.z = -3.9; spin.add(cherry);
  const core = new THREE.Mesh(new THREE.CircleGeometry(1.2, 24), new THREE.MeshBasicMaterial({ color: 0xffb000 })); core.rotation.y = Math.PI; core.position.z = -4.12; spin.add(core);
  for (let i = 0; i < 3; i++) { const band = new THREE.Mesh(new THREE.TorusGeometry(1.42 + i * 0.12, 0.06, 6, 28), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xffd700 : 0x39ff14, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })); band.position.z = -1.8 + i * 1.8; spin.add(band); }
  const glow = new THREE.Mesh(new THREE.SphereGeometry(1.9, 16, 12), new THREE.MeshBasicMaterial({ color: 0xff5a00, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false })); glow.position.z = -4.0; glow.scale.z = 0.6; u.add(glow);
  u.userData.spin = spin; u.userData.glow = glow;
  scene.add(u); return u;
}
function startUlt(k: Kart, near: boolean) {
  if (k.ultMesh) freeObj(k.ultMesh);
  k.ult = ULT_TIME; k.invuln = Math.max(k.invuln, ULT_TIME + ULT_GRACE);
  k.sticky = 0; k.hazed = 0; k.spin = 0; k.spinAngle = 0; k.drifting = false; k.driftTime = 0; k.jointTimer = 0;
  if (k.blind > 0) { k.blind = 0; if (k.isPlayer && papersShown) peelPapers(); }
  clearBlaze(k); clearScorch(k);
  k.ultMesh = makeBlunt();
  const p = trackPoint(k.s, k.d, 1.6);
  for (let i = 0; i < 26; i++) smokeFx.emit(p, new THREE.Vector3().randomDirection().multiplyScalar(5 + Math.random() * 6), new THREE.Color().setHSL(0.1, 0.15, 0.55 + Math.random() * 0.3), 2.5 + Math.random() * 3, 0.9, 1.5, 0.95, 0);
  for (let i = 0; i < 50; i++) fx.emit(p, new THREE.Vector3().randomDirection().multiplyScalar(10 + Math.random() * 14), new THREE.Color(i % 2 ? 0x39ff14 : 0xffd700), 1 + Math.random(), 0.7, 1, 0.93, 6);
  if (near) { sfx.roar(); if (k.isPlayer) shake = Math.max(shake, 0.9); }
}
function endUlt(k: Kart) {
  k.ult = 0; k.invuln = Math.max(k.invuln, ULT_GRACE);
  if (k.ultMesh) { freeObj(k.ultMesh); k.ultMesh = null; }
  k.speed = Math.min(k.speed, k.maxSpeed * 1.15);
  const p = trackPoint(k.s, k.d, 1.4);
  for (let i = 0; i < 30; i++) smokeFx.emit(p, new THREE.Vector3().randomDirection().multiplyScalar(5), new THREE.Color().setHSL(0.3, 0.3, 0.7), 3 + Math.random() * 3, 1.0, 1.2, 0.95, 0);
  if (k.isPlayer) { showBanner("BACK ON WHEELS!"); sfx.turbo(); }
}

// ---------- Indica Pulse Wave ----------
function firePulse(k: Kart, near: boolean) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 8, 72), new THREE.MeshBasicMaterial({ color: 0xd060ff, transparent: true, opacity: 1, depthWrite: false }));
  const inner = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.035, 6, 72), new THREE.MeshBasicMaterial({ color: 0xff6bff, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false })); ring.add(inner);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x7a1fd6, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide }));
  const shell = new THREE.Mesh(new THREE.SphereGeometry(1.0, 36, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xc040ff, wireframe: true, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })); dome.add(shell);
  scene.add(ring, dome); const p: Pulse = { owner: k, t: 0, hit: new Set(), ring, dome }; pulses.push(p); placePulse(p, 0.01);
  if (near) { sfx.pulse(); if (k.isPlayer) shake = Math.max(shake, 0.5); }
}
const UPY = new THREE.Vector3(0, 1, 0);
function placePulse(p: Pulse, r: number) {
  const k = p.owner; track.sample(k.s, sm);
  const c = tmpV.copy(sm.pos).addScaledVector(sm.right, k.d).addScaledVector(sm.up, 0.4);
  p.ring.position.copy(c); p.ring.lookAt(tmpV2.copy(c).add(sm.up)); p.ring.scale.set(r, r, Math.max(1, r * 0.4));
  p.dome.position.copy(c); p.dome.quaternion.setFromUnitVectors(UPY, sm.up); p.dome.scale.set(r, r * 0.42, r);
}
function updatePulses(dt: number) {
  for (const p of pulses) {
    p.t += dt; const f = Math.min(1, p.t / 0.75), r = PULSE_R * (1 - (1 - f) * (1 - f));
    placePulse(p, Math.max(0.01, r));
    const ro = Math.max(0, 1 - Math.max(0, p.t - 0.35) / 0.55), dop = Math.max(0, 1 - p.t / 0.9);
    (p.ring.material as THREE.MeshBasicMaterial).opacity = ro; ((p.ring.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = ro;
    (p.dome.material as THREE.MeshBasicMaterial).opacity = 0.38 * dop; ((p.dome.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.5 * dop;
    if (Math.random() < 0.9) { const a = Math.random() * Math.PI * 2; const q = trackPoint(p.owner.s + Math.cos(a) * r, p.owner.d + Math.sin(a) * r, 0.8); fx.emit(q, new THREE.Vector3(0, 2 + Math.random() * 3, 0), new THREE.Color(Math.random() < 0.5 ? 0xb026ff : 0xff6bff), 1.2, 0.5, 0, 0.95, 0); }
    for (const o of karts) {
      if (o === p.owner || o.finished || p.hit.has(o)) continue;
      const ds = track.delta(p.owner.s, o.s), dd = o.d - p.owner.d;
      if (ds * ds + dd * dd < r * r) { p.hit.add(o); if (o.invuln <= 0) blazeKart(o); }
    }
  }
  pulses = pulses.filter(p => { if (p.t > 0.9) { freeObj(p.ring); freeObj(p.dome); return false; } return true; });
}
function blazeKart(o: Kart) {
  o.blazed = BLAZE_TIME; o.steerHist.length = 0;
  if (o.isPlayer) { $("blazed").classList.remove("hidden"); showBanner("💜 BLAZED! CONTROLS INVERTED!"); bannerT = 2.2; sfx.hit(); }
  else { o.swerve = Math.random() < 0.5 ? -1 : 1; }
  if (!o.blazeAura) {
    const a = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.12, 8, 40), new THREE.MeshBasicMaterial({ color: 0xb026ff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    a.rotation.x = Math.PI / 2; a.position.y = 0.35; o.model.root.add(a); o.blazeAura = a;
  }
}
function clearBlaze(k: Kart) { k.blazed = 0; k.steerHist.length = 0; if (k.blazeAura) { freeObj(k.blazeAura); k.blazeAura = null; } if (k.isPlayer) $("blazed").classList.add("hidden"); }

// ---------- Roach Missile ----------
function makeRoach() {
  const g = new THREE.Group(), spin = new THREE.Group(); g.add(spin); g.userData.spin = spin;
  const paper = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xcfcfcf, emissiveIntensity: 0.45, roughness: 0.7 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.42, 2.6, 14, 1), paper); body.rotation.x = Math.PI / 2; spin.add(body);
  // twisted, pinched nose: a cone whose vertices are twisted around its axis
  const tg = new THREE.ConeGeometry(0.24, 0.9, 6, 6); const pa = tg.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), a = (y + 0.45) * 5; pa.setXYZ(i, x * Math.cos(a) - z * Math.sin(a), y, x * Math.sin(a) + z * Math.cos(a)); }
  tg.computeVertexNormals();
  const nose = new THREE.Mesh(tg, paper); nose.rotation.x = Math.PI / 2; nose.position.z = 1.7; spin.add(nose);
  const curl = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 4), paper); curl.position.set(0.05, 0.04, 2.17); spin.add(curl);
  const ember = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff5a00 })); ember.scale.z = 0.45; ember.position.z = -1.32; spin.add(ember);
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff8a1a, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); glow.position.z = -1.4; g.add(glow);
  g.scale.setScalar(1.35); scene.add(g); return g;
}
function getScorchTex() {
  if (scorchTex) return scorchTex;
  const c = document.createElement("canvas"); c.width = 256; c.height = 128; const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(128, 64, 6, 128, 64, 120); gr.addColorStop(0, "rgba(10,6,4,1)"); gr.addColorStop(0.55, "rgba(25,15,10,0.95)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 70; i++) { const x = 40 + Math.random() * 176, y = 20 + Math.random() * 88, r = 1 + Math.random() * 4; g.fillStyle = Math.random() < 0.6 ? "rgba(255," + (90 + Math.random() * 100 | 0) + ",0,0.95)" : "rgba(70,70,70,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(255,120,0,0.8)"; g.lineWidth = 2; for (let i = 0; i < 9; i++) { g.beginPath(); let x = 128, y = 64; g.moveTo(x, y); for (let j = 0; j < 5; j++) { x += (Math.random() - 0.5) * 50; y += (Math.random() - 0.5) * 30; g.lineTo(x, y); } g.stroke(); }
  scorchTex = new THREE.CanvasTexture(c); scorchTex.colorSpace = THREE.SRGBColorSpace; return scorchTex;
}
function scorchKart(o: Kart) {
  o.scorch = 4;
  if (!o.scorchMesh) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.1), new THREE.MeshBasicMaterial({ map: getScorchTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, side: THREE.DoubleSide }));
    m.rotation.y = Math.PI; m.position.set(0, 0.62, -2.0); o.model.body.add(m); o.scorchMesh = m;
  }
  const p = tmpV.copy(o.pos).addScaledVector(o.fwd, -1.9); p.y += 0.8;
  for (let i = 0; i < 30; i++) fx.emit(p, new THREE.Vector3().randomDirection().multiplyScalar(6 + Math.random() * 8), new THREE.Color(i % 3 ? 0xff7a00 : 0x222222), 0.8 + Math.random(), 0.5, 1, 0.93, 6);
  if (o.isPlayer || Math.abs(track.delta(player.s, o.s)) < 60) sfx.scorch();
}
function clearScorch(k: Kart) { k.scorch = 0; if (k.scorchMesh) { freeObj(k.scorchMesh); k.scorchMesh = null; } }
function makeBomb() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 2.2, 10), new THREE.MeshStandardMaterial({ color: 0x6b3a1a, roughness: 0.8 })); b.rotation.x = Math.PI / 2; g.add(b);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.3, 10), new THREE.MeshBasicMaterial({ color: 0x39ff14 })); band.rotation.x = Math.PI / 2; band.position.z = -0.4; g.add(band);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff4400 })); tip.position.z = 1.15; g.add(tip);
  scene.add(g); return g;
}
function makeRocket() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 2.0, 10), new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x20aa00, emissiveIntensity: 0.8, transparent: true, opacity: 0.85 })); b.rotation.x = Math.PI / 2; g.add(b);
  const n = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 10), new THREE.MeshBasicMaterial({ color: 0xb6ff9c })); n.rotation.x = Math.PI / 2; n.position.z = 1.4; g.add(n);
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.6 })); bowl.position.z = -0.9; g.add(bowl);
  scene.add(g); return g;
}
function makeTorpedo() {
  const g = new THREE.Group();
  const glass = new THREE.MeshStandardMaterial({ color: 0xb026ff, emissive: 0x7a00ff, emissiveIntensity: 0.9, transparent: true, opacity: 0.8, metalness: 0.2, roughness: 0.05 });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 2.4, 10), glass); stem.rotation.x = Math.PI / 2; g.add(stem);
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.7, 14, 10), glass); bowl.position.set(0, 0.3, 1.2); g.add(bowl);
  const herb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 6), new THREE.MeshBasicMaterial({ color: 0x39ff14 })); herb.position.set(0, 0.6, 1.2); herb.scale.y = 0.5; g.add(herb);
  scene.add(g); return g;
}
function explode(s: number, d: number, radius: number, owner: Kart | null, direct?: Kart) {
  const p = trackPoint(s, d, 1.5);
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: 0x66ff22, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.25, 8, 32), new THREE.MeshBasicMaterial({ color: 0xff8800, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  mesh.position.copy(p); ring.position.copy(p); track.sample(s, sm); ring.lookAt(tmpV.copy(p).add(sm.up));
  scene.add(mesh, ring); blasts.push({ mesh, ring, t: 0, max: radius });
  const c1 = new THREE.Color(0x66ff22), c2 = new THREE.Color(0xff6600), c3 = new THREE.Color(0xffee55);
  for (let i = 0; i < 70; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(8 + Math.random() * 18); v.y = Math.abs(v.y); fx.emit(p, v, [c1, c2, c3][i % 3], 1.2 + Math.random() * 1.5, 0.6 + Math.random() * 0.5, 2, 0.93, 8); }
  for (const k of karts) {
    if (k.finished) continue;
    const ds = Math.abs(track.delta(s, k.s)), dd = Math.abs(k.d - d);
    if (k === direct || ds * ds + dd * dd < radius * radius) hitKart(k, k === direct ? 1.4 : 1.1);
  }
  const dist = player.pos.distanceTo(p); shake = Math.max(shake, THREE.MathUtils.clamp(1.4 - dist / 60, 0, 1.4));
  if (dist < 120) sfx.boom();
  void owner;
}
function hitKart(k: Kart, power: number) {
  if (k.invuln > 0 || k.spin > 0) return;
  const heavy = k.hero.heavy ? 0.6 : 1;
  k.spin = 1.1 * power * heavy; k.speed *= k.hero.heavy ? 0.5 : 0.25; k.hop = 0; k.vy = 7 * heavy; k.drifting = false; k.driftTime = 0;
  k.invuln = k.spin + 1.0;
  if (k.isPlayer) { sfx.hit(); showBanner("OUCH!"); shake = Math.max(shake, 0.8); }
}

// ---------- overlays ----------
let bannerT = 0;
function showBanner(t: string) { const b = $("banner-msg"); b.textContent = t; b.classList.toggle("long", t.length > 16); b.classList.add("show"); bannerT = 1.2; }
let papersShown = false;
function showPapers() { const p = $("papers"); p.classList.remove("hidden", "peel"); void p.offsetWidth; papersShown = true; sfx.paper(); }

// ---------- update ----------
function kartInput(k: Kart, dt: number) {
  let throttle = 0, brake = 0, steer = 0, drift = false;
  if (k.ult > 0 && !k.finished) {
    // 420 autopilot: the blunt barrels down the centre line at full throttle (yaw is steered directly in updateKart)
    if (k.isPlayer) { firePressed = false; driftHeld = false; }
    k.steer = THREE.MathUtils.clamp(-k.d * 0.08, -1, 1);
    return { throttle: 1, brake: 0, steer: k.steer, drift: false };
  }
  if (k.isPlayer && !k.finished) {
    const left = keys.ArrowLeft || keys.KeyA || touchState.left, right = keys.ArrowRight || keys.KeyD || touchState.right;
    const up = keys.ArrowUp || keys.KeyW || touchState.gas, down = keys.ArrowDown || keys.KeyS || touchState.brake;
    let target = (right ? 1 : 0) - (left ? 1 : 0);
    if (k.blazed > 0) {
      // BLAZED: steering arrives ~180ms late (time-stamped FIFO of inputs) and is inverted
      const h = k.steerHist; h.push(raceTime, target); if (h.length > 400) h.splice(0, h.length - 400);
      while (h.length >= 4 && h[2] <= raceTime - BLAZE_DELAY) h.splice(0, 2);
      target = h.length >= 2 && h[0] <= raceTime - BLAZE_DELAY ? -h[1] : 0;
    }
    k.steer += THREE.MathUtils.clamp(target - k.steer, -dt * 7, dt * 7);
    steer = k.steer;
    throttle = up || (autoGas && !down) ? 1 : 0; brake = down ? 1 : 0;
    drift = !!(keys.KeyX || keys.KeyC || touchState.drift);
    driftHeld = drift;
    if (firePressed) { firePressed = false; if (k.item && k.rolling <= 0) useItem(k); }
  } else {
    // AI
    k.laneTimer -= dt;
    if (k.laneTimer <= 0) { k.laneTimer = 2 + Math.random() * 3; k.laneTarget = (Math.random() * 2 - 1) * (track.halfW - 3); }
    for (const h of hazards) { const ah = track.delta(k.s, h.s); if (ah > 0 && ah < 30 && Math.abs(h.d - k.laneTarget) < h.r + 2.5) k.laneTarget = THREE.MathUtils.clamp(h.d + (h.d > 0 ? -1 : 1) * (h.r + 4), -track.halfW + 2, track.halfW - 2); }
    if (!k.item && k.rolling <= 0) for (const b of track.itemBoxes) { const ah = track.delta(k.s, b.s); if (ah > 5 && ah < 50 && b.respawn <= 0) { if (Math.abs(b.d - k.d) < 6) { k.laneTarget = b.d; } break; } }
    for (const c of track.colliders) { const ah = track.delta(k.s, c.s); if (ah > 0 && ah < 35 && Math.abs(c.d - k.laneTarget) < c.radius + 3.2) k.laneTarget = THREE.MathUtils.clamp(c.d - Math.sign(c.d || 1) * (c.radius + 4.5), -track.halfW + 2, track.halfW - 2); }
    for (const cr of track.crossers) { const ah = track.delta(k.s, cr.s); if (ah > 0 && ah < 34 && Math.abs(cr.d - k.laneTarget) < cr.radius + 3.5) k.laneTarget = THREE.MathUtils.clamp(cr.d + (cr.d > 0 ? -1 : 1) * 6.5, -track.halfW + 2, track.halfW - 2); }
    for (const bu of track.burrows) { const ah = track.delta(k.s, bu.s); if ((bu.active || bu.telegraph) && ah > 0 && ah < 32 && Math.abs(bu.d - k.laneTarget) < bu.radius + 3.0) k.laneTarget = THREE.MathUtils.clamp(bu.d + (bu.d > 0 ? -1 : 1) * 5.5, -track.halfW + 2, track.halfW - 2); }
    for (const lt of track.livingTrees) { const ah = track.delta(k.s, lt.s); if ((lt.danger || lt.telegraph) && ah > 0 && ah < 42 && k.laneTarget * lt.side > -1) k.laneTarget = THREE.MathUtils.clamp(-lt.side * (track.halfW * 0.55), -track.halfW + 2, track.halfW - 2); }
    if (k.blind > 0) k.laneTarget = THREE.MathUtils.clamp(k.d + k.swerve * 6, -track.halfW + 1, track.halfW - 1);
    if (k.blazed > 0) k.laneTarget = THREE.MathUtils.clamp(k.d + Math.sin(raceTime * 2.6 + k.idx) * 7 * k.swerve, -track.halfW + 1, track.halfW - 1);
    const look = Math.max(10, k.speed * 0.45);
    const kAhead = (track.curvatureAt(k.s + look * 0.5) + track.curvatureAt(k.s + look)) * 0.5;
    const desiredYaw = THREE.MathUtils.clamp((k.laneTarget - k.d) * (k.blazed > 0 ? 0.025 : 0.06), -0.35, 0.35);
    const rate = kAhead * k.speed * Math.cos(k.yaw) + (desiredYaw - k.yaw) * 3.2;
    steer = THREE.MathUtils.clamp(rate / k.turn, -1.25, 1.25);
    k.steer = THREE.MathUtils.clamp(steer, -1, 1);
    const vCurve = (k.turn * CLASSES[classIdx].corner) / Math.max(0.0001, Math.abs(track.curvatureAt(k.s + look)));
    throttle = k.speed < vCurve ? 1 : 0; brake = k.speed > vCurve * 1.12 ? 0.6 : 0;
    if (k.item && k.rolling <= 0) {
      k.useTimer -= dt;
      let go = k.useTimer <= 0;
      if (k.item === "bazooka") go = go && (karts.some(o => o !== k && track.delta(k.s, o.s) > 5 && track.delta(k.s, o.s) < 70 && Math.abs(o.d - k.d) < 3.5) || k.useTimer < -6);
      if (k.item === "dabs" || k.item === "joint") go = go && (karts.some(o => o !== k && track.delta(o.s, k.s) > 3 && track.delta(o.s, k.s) < 40) || k.useTimer < -5);
      if (k.item === "indica") go = go && (karts.some(o => o !== k && !o.finished && Math.abs(track.delta(k.s, o.s)) < 18 && Math.abs(o.d - k.d) < 12) || k.useTimer < -6);
      if (k.item === "roach") go = go && (karts.some(o => o !== k && !o.finished && track.delta(k.s, o.s) > 5 && track.delta(k.s, o.s) < 140) || k.useTimer < -6);
      if (k.item === "420") go = true;
      if (go) useItem(k);
    }
  }
  return { throttle, brake, steer, drift };
}

function updateKart(k: Kart, dt: number, t: number, racing: boolean) {
  const inp = racing ? kartInput(k, dt) : { throttle: 0, brake: 0, steer: 0, drift: false };
  // timers
  k.boost = Math.max(0, k.boost - dt); k.sticky = Math.max(0, k.sticky - dt); k.hazed = Math.max(0, k.hazed - dt);
  k.invuln = Math.max(0, k.invuln - dt); k.bumpCd = Math.max(0, k.bumpCd - dt);
  k.jumpCd = Math.max(0, k.jumpCd - dt); k.critterCd = Math.max(0, k.critterCd - dt); k.treeCd = Math.max(0, k.treeCd - dt);
  if (k.blind > 0) { k.blind -= dt; if (k.blind <= 0 && k.isPlayer) peelPapers(); }
  if (k.ult > 0) { k.ult -= dt; k.spin = 0; if (k.ult <= 0) endUlt(k); }
  if (k.blazed > 0) { k.blazed -= dt; if (k.blazed <= 0) clearBlaze(k); }
  if (k.surge > 0) k.surge = Math.max(0, k.surge - dt);
  if (k.scorch > 0) { k.scorch -= dt; if (k.scorch <= 0) clearScorch(k); }
  // hop / vertical & road-jump airtime
  k.vy -= 30 * dt; k.hop = Math.max(0, k.hop + k.vy * dt); if (k.hop <= 0) k.vy = 0;
  const wasAir = k.jumpY > 0.25;
  if (k.jumpY > 0 || k.jumpVy > 0) {
    k.jumpVy -= 34 * dt;
    k.jumpY += k.jumpVy * dt;
    if (k.jumpY <= 0) {
      k.jumpY = 0;
      if (wasAir && k.jumpVy < -5) {
        k.vy = 2.8;
        k.boost = Math.max(k.boost, 0.45);
        if (k.isPlayer) { sfx.land(); shake = Math.max(shake, 0.28); }
        const lp = trackPoint(k.s, k.d, 0.4);
        const dc = new THREE.Color(track.theme.dustColor ?? 0xc97b42);
        for (let i = 0; i < 12; i++) smokeFx.emit(lp, new THREE.Vector3((Math.random() - 0.5) * 9, 1.5 + Math.random() * 3.5, (Math.random() - 0.5) * 9), dc, 1.4 + Math.random() * 1.1, 0.65, 1.2, 0.94, 0);
        for (let i = 0; i < 8; i++) fx.emit(lp, new THREE.Vector3((Math.random() - 0.5) * 8, 2 + Math.random() * 4, (Math.random() - 0.5) * 8), new THREE.Color(track.def.accent), 0.5, 0.35, 0, 0.94, 8);
      }
      k.jumpVy = 0;
    }
  }
  const targetPitch = (k.jumpY > 0.05 || k.jumpVy > 1) ? -THREE.MathUtils.clamp(k.jumpVy * 0.02, -0.22, 0.36) : 0;
  k.jumpPitch += (targetPitch - k.jumpPitch) * Math.min(1, dt * 10);
  let max = k.maxSpeed;
  if (!k.isPlayer && !k.finished) { const gap = track.length * 0 + (player.s - k.s); const rb = CLASSES[classIdx].rubber; max *= 1 + THREE.MathUtils.clamp(gap / 350, rb[0], rb[1]); }
  if (k.boost > 0) max *= 1.38; if (k.sticky > 0) max *= 0.38; if (k.hazed > 0) max *= 0.6; if (k.blind > 0 && !k.isPlayer) max *= 0.75;
  if (k.blazed > 0 && !k.isPlayer) max *= 0.9;
  if (Math.abs(k.d) > track.halfW) max *= 0.85; // on curb
  if (k.ult > 0) max = k.maxSpeed * 1.55;
  if (k.spin > 0) {
    k.spin -= dt; k.spinAngle += dt * 15; k.speed *= Math.exp(-2.5 * dt);
    if (k.spin <= 0) { k.spinAngle = 0; }
  } else {
    if (k.boost > 0 && k.speed < max) k.speed = Math.min(max, k.speed + (k.surge > 0 ? 110 : 60) * dt);
    if (k.ult > 0 && k.speed < max) k.speed = Math.min(max, k.speed + 120 * dt);
    if (inp.throttle) k.speed += k.accel * dt * (k.speed < max * 0.5 ? 1.3 : 1);
    else k.speed -= 7 * dt;
    if (inp.brake) k.speed -= 38 * inp.brake * dt;
    if (k.speed > max) k.speed = Math.max(max, k.speed - 45 * dt);
    if (k.speed < -12) k.speed = -12;
    if (!inp.throttle && !inp.brake && Math.abs(k.speed) < 1) k.speed = 0;
    // drift
    if (inp.drift && !k.drifting && Math.abs(inp.steer) > 0.3 && k.speed > 18 && k.hop <= 0) { k.drifting = true; k.driftDir = Math.sign(inp.steer); k.driftTime = 0; k.vy = 5; }
    if (k.drifting && (!inp.drift || k.speed < 12)) {
      if (k.driftTime > 0.9) { k.boost = Math.max(k.boost, k.driftTime > 1.8 ? 1.5 : 0.9); if (k.isPlayer) { sfx.turbo(); showBanner(k.driftTime > 1.8 ? "SUPER TURBO!" : "MINI-TURBO!"); } }
      k.drifting = false; k.driftTime = 0;
    }
    let yawRate: number;
    const grip = Math.min(1, Math.abs(k.speed) / 14) * Math.sign(k.speed || 1);
    if (k.drifting) { k.driftTime += dt; yawRate = k.turn * (k.driftDir * 0.95 + inp.steer * 0.55) * grip; }
    else yawRate = inp.steer * k.turn * grip * (k.sticky > 0 ? 0.6 : 1);
    if (k.blind > 0 && !k.isPlayer) yawRate += Math.sin(t * 7 + k.idx) * 0.8;
    if (k.sticky > 0) yawRate += Math.sin(t * 16 + k.idx) * 0.6;
    if (k.blazed > 0 && !k.isPlayer) yawRate += Math.sin(t * 5 + k.idx * 2) * 0.5;
    if (k.ult > 0) { const want = THREE.MathUtils.clamp(-k.d * 0.08, -0.3, 0.3); k.yaw += (want - k.yaw) * Math.min(1, dt * 6); yawRate = 0; }
    k.yaw += yawRate * dt;
  }
  const dsF = k.speed * Math.cos(k.yaw) * dt;
  if (k.ult <= 0) k.yaw -= track.curvatureAt(k.s) * dsF;
  k.yaw = THREE.MathUtils.clamp(k.yaw, -1.35, 1.35);
  k.s += dsF; k.d += k.speed * Math.sin(k.yaw) * dt;
  // walls
  const lim = track.halfW + 1.4;
  if (Math.abs(k.d) > lim) {
    const sg = Math.sign(k.d); k.d = sg * lim;
    if (Math.sign(k.yaw) === sg) k.yaw *= -0.25;
    if (k.bumpCd <= 0 && k.speed > 10) { k.speed *= 0.72; k.bumpCd = 0.4; if (k.isPlayer) { sfx.bump(); shake = Math.max(shake, 0.3); }
      const p = trackPoint(k.s, k.d, 0.8); for (let i = 0; i < 8; i++) fx.emit(p, new THREE.Vector3((Math.random() - 0.5) * 8, Math.random() * 6, (Math.random() - 0.5) * 8), new THREE.Color(0xffee88), 0.5, 0.4, 0, 0.95, 10); }
  }
  if (k.ult > 0) ultEffects(k, dt); else collideProps(k);
  if (k.drifting && k.isPlayer === false && Math.random() < 0.02) k.drifting = false;
  // drift sparks
  if (k.drifting) {
    const col = new THREE.Color(k.driftTime > 1.8 ? 0xff2bd6 : k.driftTime > 0.9 ? 0xff8800 : 0x00f0ff);
    for (const sx of [-1.2, 1.2]) { const p = tmpV.copy(k.pos).addScaledVector(k.fwd, -1.4); track.sample(k.s, sm); p.addScaledVector(sm.right, sx); fx.emit(p, new THREE.Vector3((Math.random() - 0.5) * 4, 2 + Math.random() * 3, (Math.random() - 0.5) * 4), col, 0.45, 0.3, 0, 0.95, 12); }
  }
  if (k.boost > 0 && k.ult <= 0) { const p = tmpV.copy(k.pos).addScaledVector(k.fwd, -2.6); p.y += 0.8; fx.emit(p, k.fwd.clone().multiplyScalar(-6), new THREE.Color(k.surge > 0 ? 0x39ff14 : 0xff9900), k.surge > 0 ? 1.4 : 0.9, 0.25, -1, 0.9, 0); }
  if (k.surge > 0 && k.ult <= 0) {
    track.sample(k.s, sm);
    for (const sx of [-0.5, 0.5]) { const p = tmpV.copy(k.pos).addScaledVector(k.fwd, -2.4).addScaledVector(sm.right, sx); p.y += 1.0; fx.emit(p, k.fwd.clone().multiplyScalar(-10 - Math.random() * 8).add(new THREE.Vector3((Math.random() - 0.5) * 5, Math.random() * 4, (Math.random() - 0.5) * 5)), new THREE.Color(Math.random() < 0.5 ? 0x39ff14 : 0x7dff5b), 0.5 + Math.random() * 0.6, 0.35, 1, 0.93, 0); }
  }
  if (k.scorch > 0 && Math.random() < dt * 16) { const p = tmpV.copy(k.pos).addScaledVector(k.fwd, -2.0); p.y += 0.7; smokeFx.emit(p, new THREE.Vector3((Math.random() - 0.5) * 1.5, 1.5 + Math.random() * 1.5, (Math.random() - 0.5) * 1.5), new THREE.Color().setHSL(0, 0, 0.08 + Math.random() * 0.22), 1.0 + Math.random() * 1.2, 1.1, 1.8, 0.97, 0); }
  // joint smoke trail
  if (k.jointTimer > 0) {
    k.jointTimer -= dt; k.jointEmit -= dt;
    if (k.jointEmit <= 0) { k.jointEmit = 0.11; hazards.push({ kind: "smoke", s: k.s - 3, d: k.d, r: 3.4, life: 4, owner: k, age: 0 }); }
  }
  // dirt dust kicked up behind rear tires on dirt tracks
  if (track.theme.road.dirt && k.jumpY <= 0.12 && k.hop <= 0.12 && k.speed > 10 && Math.random() < dt * 22) {
    track.sample(k.s, sm);
    const dc = new THREE.Color(track.theme.dustColor ?? 0xb06a38);
    for (const sx of [-0.9, 0.9]) {
      const dp = tmpV.copy(k.pos).addScaledVector(k.fwd, -1.7).addScaledVector(sm.right, sx); dp.y += 0.3;
      smokeFx.emit(dp, k.fwd.clone().multiplyScalar(-3).add(new THREE.Vector3((Math.random() - 0.5) * 2.2, 1.2 + Math.random() * 1.8, (Math.random() - 0.5) * 2.2)), dc, 0.9 + Math.random() * 0.9, 0.65, 1.1, 0.95, 0);
    }
  }
  // road jumps (3D ramps -> smooth climb + airtime launch!)
  for (const j of track.jumps) {
    const a = track.delta(j.s, k.s);
    if (a >= 0 && a <= j.len + 1.2 && Math.abs(k.d - j.d) < j.halfW + 0.85) {
      const rampH = j.height * THREE.MathUtils.clamp(a / j.len, 0, 1);
      if (k.jumpY < rampH) k.jumpY = rampH;
      if (k.jumpCd <= 0 && a >= j.len * 0.55 && k.speed > 12) {
        const spFactor = 0.65 + 0.45 * Math.min(1.4, k.speed / Math.max(20, k.maxSpeed));
        k.jumpVy = Math.max(13, j.power * spFactor);
        k.jumpCd = 0.65;
        k.drifting = false;
        const jp = trackPoint(k.s, k.d, k.jumpY + 0.3);
        const dc = new THREE.Color(track.theme.dustColor ?? 0xc97b42);
        for (let i = 0; i < 10; i++) smokeFx.emit(jp, new THREE.Vector3((Math.random() - 0.5) * 7, 1 + Math.random() * 3, (Math.random() - 0.5) * 7), dc, 1.2 + Math.random(), 0.55, 1, 0.94, 0);
        if (k.isPlayer) { sfx.jump(); if (k.jumpVy >= 17) showBanner("AIRTIME!"); }
      }
    }
  }
  // road creatures (crossing + hole-jumping) & leaning living haunted trees
  if (k.ult <= 0 && !k.finished) {
    for (const cr of track.crossers) {
      if (k.critterCd <= 0 && k.jumpY < 1.9 && Math.abs(track.delta(cr.s, k.s)) < 2.2 && Math.abs(k.d - cr.d) < cr.radius + 1.0) {
        k.critterCd = 1.2;
        if (k.invuln <= 0) {
          hitKart(k, 0.85);
          if (k.isPlayer) { sfx.critter(); showBanner("CRITTER!"); shake = Math.max(shake, 0.65); }
        }
      }
    }
    for (const bu of track.burrows) {
      if (k.critterCd <= 0 && bu.active && bu.emergeY > 0.55 && Math.abs(track.delta(bu.s, k.s)) < 2.1 && Math.abs(k.d - bu.d) < bu.radius + 1.0 && Math.abs(k.jumpY - bu.emergeY) < 1.8) {
        k.critterCd = 1.2;
        if (k.invuln <= 0) {
          hitKart(k, 0.9);
          if (k.isPlayer) { sfx.critter(); showBanner("BURROW CRITTER!"); shake = Math.max(shake, 0.65); }
        }
      }
    }
    for (const lt of track.livingTrees) {
      if (k.treeCd <= 0 && lt.danger && k.jumpY < 4.5 && Math.abs(track.delta(lt.s, k.s)) < 3.6 && k.d >= lt.hitDMin && k.d <= lt.hitDMax) {
        k.treeCd = 1.4;
        if (k.invuln <= 0) {
          hitKart(k, 1.15);
          k.d = THREE.MathUtils.clamp(k.d - lt.side * 3.5, -track.halfW + 1, track.halfW - 1);
          const tp = trackPoint(k.s, k.d, 1.5);
          for (let i = 0; i < 20; i++) fx.emit(tp, new THREE.Vector3((Math.random() - 0.5) * 12, 2 + Math.random() * 8, (Math.random() - 0.5) * 12), new THREE.Color(i % 2 ? 0xd84bff : 0x39ff14), 0.7, 0.5, 1, 0.94, 8);
          if (k.isPlayer) { sfx.treeWhack(); showBanner("TREE WHACK!"); shake = Math.max(shake, 0.9); }
        }
      }
    }
  }
  // boost pads
  for (const p of track.boostPads) {
    const a = track.delta(p.s, k.s);
    if (a >= 0 && a <= p.len && Math.abs(k.d - p.d) < p.halfW + 0.6) { if (k.boost < 0.5 && k.isPlayer) sfx.boost(); k.boost = Math.max(k.boost, 1.1); }
  }
  // item boxes
  for (const b of track.itemBoxes) {
    if (b.respawn > 0) continue;
    if (Math.abs(track.delta(k.s, b.s)) < 2 && Math.abs(k.d - b.d) < 2.2) {
      b.respawn = 2.5;
      const p = b.mesh.position; for (let i = 0; i < 18; i++) fx.emit(p, new THREE.Vector3().randomDirection().multiplyScalar(9), new THREE.Color(i % 2 ? 0xffd700 : 0x39ff14), 0.7, 0.5, 0, 0.93, 5);
      if (!k.item && k.rolling <= 0) { k.rolling = k.isPlayer ? 1.3 : 0.8; if (k.isPlayer) sfx.item(); }
    }
  }
  if (k.rolling > 0) {
    k.rolling -= dt;
    if (k.isPlayer) { rollTick -= dt; if (rollTick <= 0) { rollTick = 0.08; setItemHud(WEAPONS[Math.floor(Math.random() * WEAPONS.length)].id, true); sfx.roll(); } }
    if (k.rolling <= 0) { k.item = rollItem(k.place + 1); k.useTimer = CLASSES[classIdx].aiItemDelay[0] + Math.random() * (CLASSES[classIdx].aiItemDelay[1] - CLASSES[classIdx].aiItemDelay[0]); if (k.isPlayer) { setItemHud(k.item, false); sfx.got(); showBanner(weaponInfo(k.item).name + "!"); } }
  }
  // laps / finish
  if (racing && !k.finished) {
    const lap = Math.floor(k.s / L);
    if (lap > k.lastLap) { k.lastLap = lap; if (k.isPlayer && lap < LAPS && lap >= 1) { if (lap === LAPS - 1) music.finalLap(); else sfx.lap(); showBanner(lap === LAPS - 1 ? "FINAL LAP!" : "LAP " + (lap + 1)); } }
    if (k.s >= LAPS * L) { k.finished = true; k.finishTime = raceTime; if (k.isPlayer) onPlayerFinish(); }
  }
}

// 420 Ultimate: thick smoke, sparks, and knocking rivals aside
function ultEffects(k: Kart, dt: number) {
  track.sample(k.s, sm);
  const back = tmpV.copy(k.pos).addScaledVector(k.fwd, -4.6).addScaledVector(sm.up, 1.75);
  if (Math.random() < dt * 45) { const sp = tmpV2.copy(back).addScaledVector(sm.right, (Math.random() - 0.5) * 3).addScaledVector(sm.up, 0.8); smokeFx.emit(sp, new THREE.Vector3((Math.random() - 0.5) * 4, 3 + Math.random() * 3, (Math.random() - 0.5) * 4), new THREE.Color().setHSL(0.08, 0.12, 0.5 + Math.random() * 0.3), 2.5 + Math.random() * 2.5, 1.3, 2.4, 0.97, 0); }
  if (Math.random() < dt * 40) fx.emit(back, new THREE.Vector3().randomDirection().multiplyScalar(6 + Math.random() * 8), new THREE.Color(Math.random() < 0.5 ? 0x39ff14 : 0xffd700), 0.7 + Math.random() * 0.6, 0.5, 1, 0.94, 4);
  if (Math.random() < dt * 30) { const p = tmpV2.copy(k.pos).addScaledVector(k.fwd, (Math.random() - 0.3) * 7).addScaledVector(sm.right, (Math.random() < 0.5 ? -1 : 1) * 1.6); fx.emit(p, new THREE.Vector3((Math.random() - 0.5) * 6, 3 + Math.random() * 4, (Math.random() - 0.5) * 6), new THREE.Color(0xffd700), 0.5, 0.35, 1, 0.94, 8); }
  for (const o of karts) {
    if (o === k || o.finished || o.ult > 0) continue;
    const ds = track.delta(k.s, o.s), dd = o.d - k.d;
    if (Math.abs(ds) < 5.2 && Math.abs(dd) < 4.5) {
      const side = dd === 0 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(dd);
      o.d = THREE.MathUtils.clamp(k.d + side * 6.2, -track.halfW - 1.2, track.halfW + 1.2);
      if (Math.abs(o.d - k.d) < 4.5) o.d = THREE.MathUtils.clamp(k.d - side * 6.2, -track.halfW - 1.2, track.halfW + 1.2);
      o.yaw = side * 0.6; hitKart(o, 1.2); o.vy = Math.max(o.vy, 9);
      const p = trackPoint(o.s, o.d, 1.2);
      for (let i = 0; i < 40; i++) fx.emit(p, new THREE.Vector3().randomDirection().multiplyScalar(8 + Math.random() * 12), new THREE.Color([0x39ff14, 0xffd700, 0xff6600][i % 3]), 0.9 + Math.random(), 0.55, 1.5, 0.93, 6);
      if (k.isPlayer || o.isPlayer) { sfx.boom(); shake = Math.max(shake, 0.7); }
      if (o.isPlayer) showBanner("BLUNT-SMACKED!");
    }
  }
}

// solid trackside props: resolve in track space (s along, d across) so elevated crossings never false-collide
const KART_R = 1.3;
function collideProps(k: Kart) {
  for (const c of track.colliders) {
    const rr = c.radius + KART_R; const ds = track.delta(c.s, k.s); if (ds > rr || ds < -rr) continue;
    const dd = k.d - c.d; const d2 = ds * ds + dd * dd; if (d2 >= rr * rr || Math.abs(k.pos.y - c.y) > c.halfHeight + 2.5) continue;
    const dist = Math.sqrt(d2) || 1e-3, ns = ds / dist, nd = dd / dist; k.s += ns * (rr - dist); k.d = THREE.MathUtils.clamp(k.d + nd * (rr - dist), -track.halfW - 1.4, track.halfW + 1.4);
    const vs = k.speed * Math.cos(k.yaw), vd = k.speed * Math.sin(k.yaw), vn = vs * ns + vd * nd; if (vn >= 0) continue;
    const head = Math.min(1, -vn / Math.max(4, Math.abs(k.speed))); // 0 = glancing scrape, 1 = head-on slam
    const e = 0.35 + 0.15 * head, ts = (vs - vn * ns) * (1 - 0.18 * head), td = (vd - vn * nd) * (1 - 0.18 * head);
    const nvs = ts - e * vn * ns, nvd = td - e * vn * nd, sp = Math.hypot(nvs, nvd);
    if (nvs >= 0) { k.speed = sp; k.yaw = THREE.MathUtils.clamp(Math.atan2(nvd, Math.max(nvs, 1e-3)), -1.35, 1.35); } else { k.speed = -Math.min(sp, 12); k.yaw = THREE.MathUtils.clamp(Math.atan2(-nvd, -nvs), -1.35, 1.35); }
    k.drifting = false;
    if (!k.isPlayer) { k.laneTarget = THREE.MathUtils.clamp(c.d - Math.sign(c.d || 1) * (c.radius + 5), -track.halfW + 2, track.halfW - 2); k.laneTimer = 1.5; if (k.speed < 6) k.speed = 6; }
    if (k.bumpCd <= 0 && -vn > 4) {
      k.bumpCd = 0.25; const p = trackPoint(k.s - ns * KART_R, k.d - nd * KART_R, 1);
      for (let i = 0; i < 6 + Math.round(head * 10); i++) fx.emit(p, new THREE.Vector3((Math.random() - 0.5) * 10, Math.random() * 7, (Math.random() - 0.5) * 10), new THREE.Color(i % 2 ? 0xffee88 : 0xff8a3d), 0.5, 0.45, 0, 0.95, 10);
      if (k.isPlayer) { sfx.bump(); shake = Math.max(shake, 0.25 + head * 0.6); if (head > 0.6) showBanner("BONK!"); }
    }
  }
}
function collideKarts() {
  for (let i = 0; i < karts.length; i++) for (let j = i + 1; j < karts.length; j++) {
    const a = karts[i], b = karts[j];
    if (a.ult > 0 || b.ult > 0) continue; // the 420 blunt shoves rivals itself (ultEffects)
    const ds = track.delta(a.s, b.s), dd = b.d - a.d;
    if (Math.abs(ds) < 3.2 && Math.abs(dd) < 2.2) {
      const push = (2.2 - Math.abs(dd)) * 0.5 * (dd >= 0 ? 1 : -1);
      const wa = a.hero.heavy ? 0.3 : 0.5, wb = b.hero.heavy ? 0.3 : 0.5;
      a.d -= push * wb * 1.6; b.d += push * wa * 1.6;
      if (Math.abs(ds) < 2.5) { const front = ds > 0 ? b : a, back = ds > 0 ? a : b; back.speed = Math.min(back.speed, front.speed * 0.98); }
      if ((a.isPlayer || b.isPlayer) && a.bumpCd <= 0) { sfx.bump(); a.bumpCd = 0.3; }
    }
  }
}

function updateHazards(dt: number) {
  for (const h of hazards) {
    h.life -= dt; h.age += dt;
    if (h.kind === "smoke") {
      if (Math.random() < dt * 14) { const p = trackPoint(h.s + (Math.random() - 0.5) * 3, h.d + (Math.random() - 0.5) * 3, 0.8 + Math.random()); smokeFx.emit(p, new THREE.Vector3((Math.random() - 0.5), 1 + Math.random() * 1.5, (Math.random() - 0.5)), new THREE.Color().setHSL(0.3, 0.6, 0.75 + Math.random() * 0.2), 2.5 + Math.random() * 2, 1.6, 2.2, 0.98, 0); }
    } else if (h.mesh) { const sc = h.life < 1 ? h.life : Math.min(1, h.age * 5); h.mesh.scale.setScalar(Math.max(0.01, sc)); }
    for (const k of karts) {
      if (k.finished || (k === h.owner && h.age < 1.2)) continue;
      const ds = track.delta(h.s, k.s), dd = k.d - h.d;
      if (ds * ds + dd * dd < (h.r + 1) * (h.r + 1) && (k.hop + k.jumpY) < 1.5) {
        if (h.kind === "dab") {
          if (k.sticky <= 0 && k.invuln <= 0) { k.sticky = 1.6; k.speed *= 0.55; if (k.isPlayer) { sfx.splat(); showGoo(); showBanner("STUCK IN THE DAB!"); } h.life = Math.min(h.life, 6); }
        } else {
          if (k.hazed <= 0 && k.invuln <= 0 && k.isPlayer) showBanner("HAZED!");
          if (k.invuln <= 0) k.hazed = Math.max(k.hazed, 0.9);
        }
      }
    }
  }
  hazards = hazards.filter(h => { if (h.life <= 0) { if (h.mesh) freeObj(h.mesh); return false; } return true; });
}
let gooT = 0;
function showGoo() { const g = $("goo"); g.classList.remove("hidden"); g.style.animation = "none"; void g.offsetWidth; g.style.animation = ""; gooT = 2.2; }
function peelPapers() { const p = $("papers"); p.classList.add("peel"); setTimeout(() => { p.classList.add("hidden"); p.classList.remove("peel"); papersShown = false; }, 650); }

function updateProjectiles(dt: number) {
  for (const p of projs) {
    p.life -= dt;
    if ((p.kind === "torpedo" || p.kind === "roach") && p.target) {
      const tgt = p.target; const ahead = track.delta(p.s, tgt.s), roach = p.kind === "roach";
      p.d += THREE.MathUtils.clamp(tgt.d - p.d, -(roach ? 20 : 14) * dt, (roach ? 20 : 14) * dt);
      p.v = Math.max(p.v, tgt.speed + (roach ? 35 : 22));
      if (Math.abs(ahead) < 2.6 && Math.abs(tgt.d - p.d) < 2.5) {
        if (roach) { const can = tgt.invuln <= 0 && tgt.spin <= 0; hitKart(tgt, 1.2); if (can) scorchKart(tgt); else { const q = trackPoint(tgt.s, tgt.d, 1.2); for (let i = 0; i < 14; i++) fx.emit(q, new THREE.Vector3().randomDirection().multiplyScalar(7), new THREE.Color(0xffffff), 0.7, 0.4, 0, 0.93, 4); } }
        else explode(tgt.s, tgt.d, 5, p.owner, tgt);
        p.life = 0; continue;
      }
      if (roach && ahead < -8) p.life = Math.min(p.life, 0.3);
      if (tgt.finished) p.life = Math.min(p.life, 0.01);
    }
    p.s += p.v * dt;
    if (p.kind === "bomb") { p.vh -= 26 * dt; p.h += p.vh * dt; if (p.h < 0.6) { p.h = 0.6; p.vh = Math.abs(p.vh) * 0.4; p.v *= 0.7; } }
    if (p.kind !== "torpedo" && p.kind !== "roach") {
      for (const k of karts) {
        if (k === p.owner || k.finished) continue;
        if (Math.abs(track.delta(p.s, k.s)) < 2.4 && Math.abs(k.d - p.d) < 2.3) { explode(p.s, p.d, p.kind === "bomb" ? 10 : 4.5, p.owner, k); p.life = 0; break; }
      }
    }
    if (p.life <= 0 && p.kind === "bomb" && p.mesh.parent) explode(p.s, p.d, 10, p.owner);
    else if (p.life <= 0 && p.kind === "rocket" && p.mesh.parent) explode(p.s, p.d, 3, p.owner);
    // visuals
    track.sample(p.s, sm);
    p.mesh.position.copy(sm.pos).addScaledVector(sm.right, p.d).addScaledVector(sm.up, p.h);
    p.mesh.up.copy(sm.up); p.mesh.lookAt(tmpV.copy(p.mesh.position).add(sm.tan));
    if (p.kind === "bomb") p.mesh.rotateX(-performance.now() * 0.01 % (Math.PI * 2));
    if (p.kind === "roach") {
      (p.mesh.userData.spin as THREE.Group).rotation.z = performance.now() * 0.012;
      const tail = tmpV.copy(p.mesh.position).addScaledVector(sm.tan, -1.7);
      smokeFx.emit(tail, new THREE.Vector3((Math.random() - .5) * 0.6, 0.4 + Math.random() * 0.5, (Math.random() - .5) * 0.6), new THREE.Color().setHSL(0, 0, 0.92 + Math.random() * 0.08), 0.7 + Math.random() * 0.35, 0.9, 0.9, 0.97, 0);
      fx.emit(tail, new THREE.Vector3((Math.random() - .5) * 1.5, Math.random() * 1.5, (Math.random() - .5) * 1.5), new THREE.Color(0xff6a00), 0.45, 0.2, 0, 0.95, 0);
      continue;
    }
    const col = p.kind === "rocket" ? new THREE.Color(0x39ff14) : p.kind === "torpedo" ? new THREE.Color(0xb026ff) : new THREE.Color(0xff5500);
    fx.emit(tmpV.copy(p.mesh.position).addScaledVector(sm.tan, -1.4), new THREE.Vector3((Math.random() - .5) * 2, Math.random() * 2, (Math.random() - .5) * 2), col, p.kind === "bomb" ? 0.6 : 1.0, 0.45, 1, 0.95, 0);
  }
  projs = projs.filter(p => { if (p.life <= 0) { freeObj(p.mesh); return false; } return true; });
  for (const b of blasts) {
    b.t += dt; const f = b.t / 0.6; const r = b.max * (1 - Math.pow(1 - Math.min(1, f), 3));
    b.mesh.scale.setScalar(Math.max(0.01, r)); (b.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.8 * (1 - f));
    b.ring.scale.setScalar(Math.max(0.01, r * 1.25)); (b.ring.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.9 * (1 - f));
  }
  blasts = blasts.filter(b => { if (b.t > 0.6) { freeObj(b.mesh); freeObj(b.ring); return false; } return true; });
  updatePulses(dt);
}

// ---------- camera ----------
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
let camRoll = 0, camFov = 70;
function camTargets(outPos: THREE.Vector3, outLook: THREE.Vector3) {
  track.sample(player.s, sm);
  const heading = tmpV.copy(sm.tan).multiplyScalar(Math.cos(player.yaw * 0.7)).addScaledVector(sm.right, Math.sin(player.yaw * 0.7)); heading.y *= 0.5; heading.normalize();
  const ub = player.ult > 0 ? 1 : 0;
  outPos.copy(player.pos).addScaledVector(heading, -9.5 - ub * 6); outPos.y += 4.4 + ub * 5.2;
  outLook.copy(player.pos).addScaledVector(heading, 7); outLook.y += 1.6;
}
function snapCamera() { camTargets(camPos, camLook); camera.position.copy(camPos); camera.lookAt(camLook); }
function updateCamera(dt: number, t: number) {
  const tp = new THREE.Vector3(), tl = new THREE.Vector3(); camTargets(tp, tl);
  const k = 1 - Math.exp(-dt * (7 + Math.max(0, player.speed - 40) * 0.3)); // tighter follow at surge / ult speeds
  camPos.lerp(tp, k); camLook.lerp(tl, 1 - Math.exp(-dt * 12));
  // keep camera above road
  const minY = player.pos.y + 1.5; if (camPos.y < minY) camPos.y = minY;
  camera.position.copy(camPos);
  if (shake > 0) { camera.position.x += (Math.random() - 0.5) * shake; camera.position.y += (Math.random() - 0.5) * shake; shake = Math.max(0, shake - dt * 2.2); }
  camera.up.set(0, 1, 0); camera.lookAt(camLook);
  const rollT = -player.steer * 0.05 - (player.drifting ? player.driftDir * 0.06 : 0);
  camRoll += (rollT - camRoll) * Math.min(1, dt * 5); camera.rotateZ(camRoll);
  const fovT = 70 + (player.boost > 0 ? 12 : 0) + (player.surge > 0 ? 6 : 0) + (player.ult > 0 ? 14 : 0) + Math.min(6, Math.max(0, player.speed - player.maxSpeed * 0.75) * 0.2);
  camFov += (fovT - camFov) * Math.min(1, dt * 4); camera.fov = camFov; camera.updateProjectionMatrix();
  track.sky.position.copy(camera.position);
  void t;
}

// ---------- minimap ----------
const mm = $("minimap") as HTMLCanvasElement, mctx = mm.getContext("2d")!;
let mScale = 1, mcx = 0, mcz = 0;
const mx = (x: number) => 150 + (x - mcx) * mScale, mz = (z: number) => 150 + (z - mcz) * mScale;
const mmBase = document.createElement("canvas"); mmBase.width = mmBase.height = 300;
function rebuildMinimap() {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of track.pos) { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z); }
  mScale = 250 / Math.max(maxX - minX, maxZ - minZ); mcx = (minX + maxX) / 2; mcz = (minZ + maxZ) / 2;
  const g = mmBase.getContext("2d")!; g.clearRect(0, 0, 300, 300); g.lineJoin = "round";
  g.beginPath(); track.pos.forEach((p, i) => i ? g.lineTo(mx(p.x), mz(p.z)) : g.moveTo(mx(p.x), mz(p.z))); g.closePath();
  g.strokeStyle = track.def.accent; g.globalAlpha = 0.6; g.lineWidth = 16; g.stroke(); g.globalAlpha = 1; g.strokeStyle = "#1a0a2a"; g.lineWidth = 10; g.stroke(); g.strokeStyle = "#ffffff"; g.lineWidth = 2; g.stroke();
  const s0 = track.pos[0]; g.fillStyle = "#fff"; g.fillRect(mx(s0.x) - 7, mz(s0.z) - 2, 14, 4);
}
function drawMinimap() {
  mctx.clearRect(0, 0, 300, 300); mctx.drawImage(mmBase, 0, 0);
  for (const h of hazards) { const p = trackPoint(h.s, h.d, 0); mctx.fillStyle = h.kind === "dab" ? "#ffb020" : "rgba(200,255,200,0.5)"; mctx.beginPath(); mctx.arc(mx(p.x), mz(p.z), h.kind === "dab" ? 4 : 3, 0, 7); mctx.fill(); }
  for (const p of projs) { const q = p.mesh.position; mctx.fillStyle = p.kind === "roach" ? "#ffffff" : p.kind === "torpedo" ? "#b026ff" : p.kind === "rocket" ? "#39ff14" : "#ff5500"; mctx.fillRect(mx(q.x) - 3, mz(q.z) - 3, 6, 6); }
  for (const k of karts) { if (k === player) continue; mctx.fillStyle = "#" + k.hero.glow.toString(16).padStart(6, "0"); mctx.strokeStyle = "#000"; mctx.lineWidth = 2; mctx.beginPath(); mctx.arc(mx(k.pos.x), mz(k.pos.z), 7, 0, 7); mctx.fill(); mctx.stroke(); }
  mctx.fillStyle = "#fff"; mctx.strokeStyle = "#ff2bd6"; mctx.lineWidth = 3; mctx.beginPath(); mctx.arc(mx(player.pos.x), mz(player.pos.z), 10, 0, 7); mctx.fill(); mctx.stroke();
}

// ---------- HUD ----------
const hudCache: Record<string, string> = {};
function setText(id: string, html: string) { if (hudCache[id] !== html) { hudCache[id] = html; $(id).innerHTML = html; } }
function fmt(t: number) { const m = Math.floor(t / 60), s = t - m * 60; return m + ":" + (s < 10 ? "0" : "") + s.toFixed(2); }
function updateHud() {
  setText("hud-pos", ORD[player.place] + "<small>/6</small>");
  setText("hud-lap", Math.min(LAPS, Math.max(1, Math.floor(player.s / L) + 1)) + "/" + LAPS);
  setText("hud-time", fmt(raceTime));
  setText("hud-speed", String(Math.round(Math.abs(player.speed) * 2.4)));
  const locked = projs.some(p => p.kind === "torpedo" && p.target === player);
  $("lock-warn").classList.toggle("hidden", !locked);
  $("haze").classList.toggle("hidden", !(player.hazed > 0));
  $("boostfx").classList.toggle("hidden", !(player.boost > 0) || player.surge > 0 || player.ult > 0);
  $("surgefx").classList.toggle("hidden", !(player.surge > 0) || player.ult > 0);
  $("ultfx").classList.toggle("hidden", !(player.ult > 0));
  $("blazed").classList.toggle("hidden", !(player.blazed > 0));
  if (player.blind > 0 && !papersShown) showPapers();
}

function onPlayerFinish() {
  finishDelay = 3.5;
  const pl = places().indexOf(player);
  showBanner(pl === 0 ? "🏆 YOU WIN! 🏆" : "FINISH! " + ORD[pl]);
  if (pl === 0) sfx.win(); else if (pl <= 2) sfx.lap(); else sfx.lose();
}
function showResults() {
  mode = "results";
  $("res-sub").textContent = track.def.name + " · " + CLASSES[classIdx].label + " " + CLASSES[classIdx].nick;
  // estimate remaining finishers
  for (const k of karts) if (!k.finished) { k.finished = true; k.finishTime = raceTime + Math.max(0, (LAPS * L - k.s)) / Math.max(20, k.maxSpeed * 0.9); }
  const order = [...karts].sort((a, b) => a.finishTime - b.finishTime);
  if (!gp) { startCeremony(order.map(k => k.hero), order.map((k, i) => ({ hero: k.hero, info: ORD[i] + " · " + fmt(k.finishTime) }))); return; }
  const g = gp; g.last = [];
  order.forEach((k, i) => { const id = k.hero.id; g.pts[id] += GP_POINTS[i]; g.best[id] = Math.min(g.best[id], i); g.time[id] += k.finishTime; g.last.push({ id, pts: GP_POINTS[i], time: k.finishTime }); });
  const st = gpStandings(g);
  if (g.race >= 3) { startCeremony(st, st.map((h, i) => ({ hero: h, info: ORD[i] + " · " + g.pts[h.id] + " pts" }))); return; }
  $("res-title").textContent = "RACE " + (g.race + 1) + " / 4 COMPLETE";
  $("res-sub").textContent = CUPS[g.cup].name + " · " + track.def.name + " · " + CLASSES[classIdx].label;
  const pic = (id: string) => '<img src="' + asset(HEROES.find(h => h.id === id)!.kartArt) + '" alt=""/>';
  const pl = player.hero.id;
  $("podium").innerHTML = '<div class="col"><h3>THIS RACE</h3>' + g.last.map((r, i) => '<div class="row' + (r.id === pl ? " me" : "") + '"><span class="rk">' + ORD[i] + '</span>' + pic(r.id) + '<span class="nm">' + HEROES.find(h => h.id === r.id)!.name + '</span><span class="pt">+' + r.pts + '</span></div>').join("") + '</div>'
    + '<div class="col"><h3>CIRCUIT STANDINGS</h3>' + st.map((h, i) => '<div class="row' + (h.id === pl ? " me" : "") + '"><span class="rk">' + ORD[i] + '</span>' + pic(h.id) + '<span class="nm">' + h.name + '</span><span class="pt big">' + g.pts[h.id] + '</span></div>').join("") + '</div>';
  $("result-table").innerHTML = 'Next up: <b>' + TRACKS[CUPS[g.cup].tracks[g.race + 1]].name + '</b> (Race ' + (g.race + 2) + '/4)';
  screen("results"); music.scene("menu");
  return;
  const pod = [1, 0, 2].map(i => order[i]).map((k, j) => { const p = [2, 1, 3][j]; return '<div class="pod p' + p + '"><img src="' + asset(k.hero.portrait) + '" alt=""/><div>' + k.hero.name + '</div><div class="blk">' + p + '</div></div>'; }).join("");
  $("podium").innerHTML = pod;
  $("result-table").innerHTML = order.map((k, i) => '<div class="' + (k.isPlayer ? "me" : "") + '">' + ORD[i] + " — " + k.hero.name + (k.isPlayer ? " (YOU)" : "") + " — " + fmt(k.finishTime) + "</div>").join("");
  screen("results");
}

// ---------- victory stage ----------
function startCeremony(order: Hero[], rows: { hero: Hero; info: string }[], custom?: { title: string; sub: string; nextLabel: string }) {
  clearRace(); if (track.group.parent) track.dispose();
  mode = "podium"; screen(null); $("hud").classList.add("hidden"); music.scene("podium", true);
  const fog = scene.fog as THREE.FogExp2; fog.color.setHex(0x12001f); fog.density = 0.0035; hemi.color.setHex(0xff88ff); hemi.groundColor.setHex(0x2200aa); renderer.toneMappingExposure = 1.15;
  stage = new VictoryStage(scene, order.slice(0, 3), fx);
  const cl = CLASSES[classIdx];
  $("cer-title").textContent = custom ? custom.title : (gp ? "🏆 CIRCUIT CHAMPION!" : "🏁 PODIUM FINISH!");
  $("cer-sub").textContent = custom ? custom.sub : ((gp ? CUPS[gp.cup].name : track.def.name) + " · " + cl.label + " " + cl.nick);
  const medals = ["🥇", "🥈", "🥉"]; const pid = HEROES[selected].id;
  $("cer-top3").innerHTML = rows.slice(0, 3).map((r, i) => '<div class="ct m' + (i + 1) + (r.hero.id === pid ? " me" : "") + '"><img src="' + asset(r.hero.kartArt) + '" alt=""/><div><div class="md">' + medals[i] + " " + r.hero.name + (r.hero.id === pid ? " (YOU)" : "") + '</div><div class="inf">' + r.info + '</div></div></div>').join("");
  $("cer-rest").innerHTML = rows.slice(3).map((r, i) => '<span class="' + (r.hero.id === pid ? "me" : "") + '">' + ORD[i + 3] + " " + r.hero.name + " — " + r.info.replace(/^\S+ · /, "") + '</span>').join("");
  $("cer-rest").classList.add("hidden");
  $("btn-cer-next").textContent = custom ? custom.nextLabel : (gp ? "NEXT CUP ▶" : "NEXT TRACK ▶");
  $("ceremony").classList.remove("hidden");
}
function endCeremony() { if (stage) { stage.dispose(); stage = null; } $("ceremony").classList.add("hidden"); }

// ---------- main loop ----------
let last = performance.now(), elapsed = 0, lastCount = -1;
let frameAcc = 0, frameN = 0;
function loop(now: number) {
  requestAnimationFrame(loop);
  let dt = (now - last) / 1000; last = now; if (dt > 0.1) dt = 0.1;
  elapsed += dt;
  // adaptive resolution
  frameAcc += dt; frameN++;
  if (frameAcc > 2.5) { const avg = frameAcc / frameN; if (avg > 0.024 && pixelRatio > 1) { pixelRatio = Math.max(1, pixelRatio - 0.25); renderer.setPixelRatio(pixelRatio); applyLayout(); } frameAcc = 0; frameN = 0; }
  if (track.group.parent) track.update(elapsed, dt);
  if (battle && (mode === "countdown" || mode === "race")) {
    if (mode === "countdown") {
      countdown -= dt; const c = Math.ceil(countdown - 1);
      if (c !== lastCount) { lastCount = c; if (c >= 1) { setText("countdown", String(c)); sfx.count(); } else if (c === 0) { setText("countdown", "FIGHT!"); sfx.go(); mode = "race"; } }
    } else if (countdown > -1) { countdown -= dt; if (countdown <= -1) setText("countdown", ""); }
    const gas = !!(keys.ArrowUp || keys.KeyW || touchState.gas || (autoGas && !(keys.ArrowDown || keys.KeyS || touchState.brake)));
    const brake = !!(keys.ArrowDown || keys.KeyS || touchState.brake);
    const left = !!(keys.ArrowLeft || keys.KeyA || touchState.left);
    const right = !!(keys.ArrowRight || keys.KeyD || touchState.right);
    const drift = !!(keys.KeyX || keys.KeyC || touchState.drift);
    const fire = firePressed; firePressed = false;
    battle.update(dt, mode === "race", { gas, brake, left, right, drift, fire });
    if (battle) {
      battle.updateCamera(camera, dt);
      updateBattleHud();
      battle.drawMinimap(mctx);
    }
    if (gooT > 0) { gooT -= dt; if (gooT <= 0) $("goo").classList.add("hidden"); }
    if (papersShown && battle && battle.player.blind <= 0) peelPapers();
  } else if (mode === "countdown" || mode === "race" || (mode === "results" && karts.length)) {
    const racing = mode === "race" || mode === "results";
    if (mode === "countdown") {
      countdown -= dt; const c = Math.ceil(countdown - 1);
      if (c !== lastCount) { lastCount = c; if (c >= 1) { setText("countdown", String(c)); sfx.count(); } else if (c === 0) { setText("countdown", "GO!"); sfx.go(); mode = "race"; } }
    } else if (countdown > -1) { countdown -= dt; if (countdown <= -1) setText("countdown", ""); }
    const steps = dt > 1 / 45 ? 2 : 1; const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      for (const k of karts) updateKart(k, h, elapsed, racing && mode !== "countdown");
      collideKarts();
    }
    if (mode === "race") raceTime += dt;
    updateHazards(dt); updateProjectiles(dt);
    places();
    for (const k of karts) placeKart(k, elapsed);
    updateCamera(dt, elapsed);
    if (mode !== "results") { updateHud(); drawMinimap(); }
    engine(Math.min(1, Math.abs(player.speed) / 60), mode === "race", player.surge > 0 ? 1.45 : player.ult > 0 ? 1.25 : 1);
    if (finishDelay > 0) { finishDelay -= dt; if (finishDelay <= 0) showResults(); }
    if (gooT > 0) { gooT -= dt; if (gooT <= 0) $("goo").classList.add("hidden"); }
  } else if (mode === "paused") {
    engine(0, false);
  } else if (mode === "podium" && stage) {
    stage.update(dt, elapsed, camera); engine(0, false);
  } else if (track.group.parent) {
    // attract-mode flyover camera
    const s = elapsed * 25; track.sample(s, sm);
    camera.position.copy(sm.pos).addScaledVector(sm.right, Math.sin(elapsed * 0.3) * 18).add(new THREE.Vector3(0, 12 + Math.sin(elapsed * 0.5) * 5, 0));
    camera.up.set(0, 1, 0); camera.lookAt(track.point(s + 40, 0, 2)); camera.fov = 70; camera.updateProjectionMatrix();
    track.sky.position.copy(camera.position);
    engine(0, false);
  }
  if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $("banner-msg").classList.remove("show"); }
  fx.update(dt); smokeFx.update(dt);
  renderer.render(scene, camera);
}
loadTrack(0);
requestAnimationFrame(loop);
(window as any).__ckk = { get mode() { return mode; }, get karts() { return karts; }, startRace, get track() { return track; }, renderer, setTrack: (i: number) => { trackIdx = i; }, get gp() { return gp; }, setMode: (m: "circuit" | "single" | "battle", cup = 0) => { raceMode = m; cupIdx = cup; }, setBattleArena: (i: number) => { battleIdx = i; }, startBattle, get battle() { return battle; }, startSetupRace, finishNow: () => { const k = karts[0]; if (k) k.s = 3 * track.length - 15; }, get stage() { return stage; }, get touch() { return touchState; }, get music() { return music; }, audio: { get getSfxVolume() { return getSfxVolume(); }, get getMusicVolume() { return getMusicVolume(); }, get isMuted() { return isMuted(); }, gains: getGainValues }, setClass: (i: number) => { classIdx = i; }, selectHero: (i: number) => { selected = i; }, useItem: (id: WeaponId) => { player.item = id; useItem(player); },
  useItemFor: (idx: number, id: WeaponId) => { const k = karts[idx]; if (k) { k.item = id; useItem(k); } }, rollItem: (pos: number) => rollItem(pos), itemWeights: (pos: number) => itemWeights(pos),
  get raceTime() { return raceTime; }, snapCamera, get projs() { return projs; }, get pulses() { return pulses; }, get hazards() { return hazards; }, get blasts() { return blasts; }, clearRace };
export type { Hero };
