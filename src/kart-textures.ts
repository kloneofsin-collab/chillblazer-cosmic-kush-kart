import * as THREE from "three";

/** Procedural canvas textures for the karts. Cached module-wide and shared by every kart,
 *  so they are created once and never leak (materials using them are disposed per kart). */
const cache = new Map<string, THREE.Texture>();

function make(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, setup?: (t: THREE.CanvasTexture) => void): THREE.Texture {
  const hit = cache.get(key); if (hit) return hit;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d")!, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  setup?.(t); cache.set(key, t); return t;
}

/** 7-blade serrated cannabis leaf, pointing up, centred on (cx, cy) */
export function drawLeaf(g: CanvasRenderingContext2D, cx: number, cy: number, s: number) {
  const blades: [number, number][] = [[0, 1], [-0.5, 0.86], [0.5, 0.86], [-1.02, 0.64], [1.02, 0.64], [-1.6, 0.36], [1.6, 0.36]];
  g.save(); g.translate(cx, cy);
  for (const [a, L] of blades) {
    g.save(); g.rotate(a);
    const len = L * s, wid = 0.13 * s * (0.55 + 0.45 * L), n = 14;
    g.beginPath(); g.moveTo(0, 0);
    for (let i = 1; i <= n; i++) { const t = i / n; g.lineTo(wid * Math.sin(Math.PI * t) * (i % 2 ? 1 : 0.7), -len * t); }
    for (let i = n - 1; i >= 1; i--) { const t = i / n; g.lineTo(-wid * Math.sin(Math.PI * t) * (i % 2 ? 1 : 0.7), -len * t); }
    g.closePath(); g.fill(); g.restore();
  }
  g.fillRect(-s * 0.03, -s * 0.05, s * 0.06, s * 0.4);
  g.restore();
}

export const leafTex = () => make("leaf", 256, 256, (g) => {
  g.fillStyle = "#ffffff"; g.shadowColor = "rgba(255,255,255,0.9)"; g.shadowBlur = 16;
  drawLeaf(g, 128, 150, 104); g.shadowBlur = 0; drawLeaf(g, 128, 150, 104);
});

export const carbonTex = () => make("carbon", 64, 64, (g) => {
  g.fillStyle = "#121216"; g.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const on = (x + y) % 2 === 0; const gr = g.createLinearGradient(x * 8, y * 8, x * 8 + (on ? 8 : 0), y * 8 + (on ? 0 : 8));
    gr.addColorStop(0, "#1a1a20"); gr.addColorStop(0.5, on ? "#3a3a44" : "#2c2c34"); gr.addColorStop(1, "#16161b");
    g.fillStyle = gr; g.fillRect(x * 8 + 0.5, y * 8 + 0.5, 7, 7);
  }
}, t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4); });

export const treadTex = () => make("tread", 128, 64, (g) => {
  g.fillStyle = "#1c1c1e"; g.fillRect(0, 0, 128, 64);
  g.strokeStyle = "#060607"; g.lineWidth = 4; g.lineJoin = "miter";
  for (let i = 0; i < 8; i++) { const x = i * 16; g.beginPath(); g.moveTo(x, 14); g.lineTo(x + 9, 32); g.lineTo(x, 50); g.stroke(); }
  g.fillStyle = "#0a0a0b"; g.fillRect(0, 30, 128, 4);
  g.fillStyle = "#2a2a2e"; g.fillRect(0, 0, 128, 6); g.fillRect(0, 58, 128, 6);
}, t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1); });

export const glowPadTex = () => make("glowpad", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.45, "rgba(255,255,255,0.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});

/** neon-studio equirect env map: gives clearcoat paint + chrome real reflections without scene changes */
export const envTex = () => make("env", 256, 128, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, "#1a0a3a"); gr.addColorStop(0.38, "#5a2a8a"); gr.addColorStop(0.48, "#ff7ad9"); gr.addColorStop(0.52, "#4dffb0");
  gr.addColorStop(0.6, "#1a1030"); gr.addColorStop(1, "#050208");
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = "rgba(255,255,255,0.95)";
  for (let i = 0; i < 6; i++) { g.fillRect(i * 43 + 6, 14 + (i % 2) * 8, 22, 6); }
  g.fillStyle = "rgba(160,255,200,0.8)"; g.fillRect(0, 60, w, 2);
  g.fillStyle = "rgba(0,240,255,0.7)"; for (let i = 0; i < 4; i++) g.fillRect(i * 64 + 20, 40, 30, 3);
}, t => { t.mapping = THREE.EquirectangularReflectionMapping; });
