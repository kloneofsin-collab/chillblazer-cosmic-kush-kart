import * as THREE from "three";
import { TRACKS } from "../src/tracks";
for (const t of TRACKS) {
  const pts = t.cp.map(([x, z, y]) => new THREE.Vector3(x * t.scale, y * t.yScale + t.yOffset, z * t.scale));
  const c = new THREE.CatmullRomCurve3(pts, true, "centripetal"); const N = 700; const sp = c.getSpacedPoints(N); const L = c.getLength(); const ds = L / N;
  let minSep = 1e9, at = ""; 
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const arc = Math.min(j - i, N - (j - i)) * ds; if (arc < 90) continue;
    const a = sp[i], b = sp[j]; const h = Math.hypot(a.x - b.x, a.z - b.z); if (Math.abs(a.y - b.y) > 9) continue;
    if (h < minSep) { minSep = h; at = i + "/" + j; }
  }
  let minR = 1e9, rAt = 0; const th: number[] = [];
  for (let i = 0; i < N; i++) { const a = sp[(i - 1 + N) % N], b = sp[(i + 1) % N]; th.push(Math.atan2(b.x - a.x, -(b.z - a.z))); }
  for (let i = 0; i < N; i++) { let d = th[(i + 2) % N] - th[(i - 2 + N) % N]; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const k = Math.abs(d) / (4 * ds); if (1 / k < minR) { minR = 1 / k; rAt = i; } }
  let maxSlope = 0; for (let i = 0; i < N; i++) { const a = sp[i], b = sp[(i + 1) % N]; maxSlope = Math.max(maxSlope, Math.abs(b.y - a.y) / ds); }
  const ok = minSep > 2 * t.halfW + 12 && minR > t.halfW + 2.5 && maxSlope < 0.45;
  let upOk = true; for (let i = 0; i < N; i++) { const a = sp[(i - 1 + N) % N], b = sp[(i + 1) % N]; const tn = b.clone().sub(a).normalize(); const r = new THREE.Vector3().crossVectors(tn, new THREE.Vector3(0, 1, 0)).normalize(); if (new THREE.Vector3().crossVectors(r, tn).y <= 0.2) upOk = false; }
  console.log(ok && upOk ? "PASS" : "FAIL", "upNormals", upOk, t.name, "len", L.toFixed(0), "minSep", minSep.toFixed(1), "(need >", 2 * t.halfW + 12, ") at", at, "minRadius", minR.toFixed(1), "at", (rAt / N).toFixed(2), "maxSlope", maxSlope.toFixed(2));
}
