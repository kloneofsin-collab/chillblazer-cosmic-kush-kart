export type WeaponId = "dabs" | "joint" | "bomb" | "bazooka" | "torpedo" | "paper" | "420" | "indica" | "roach" | "sativa";

export interface Hero {
  id: string; name: string; quote: string; role: string;
  speed: number; accel: number; handling: number; heavy?: boolean;
  body: number; accent: number; glow: number; skin: number; hair: number;
  style: "mask" | "beard" | "windswept" | "cape" | "hood" | "wavy";
  portrait: string;
  /** custom hero-on-kart illustration (4:3) */
  kartArt: string;
}

export const HEROES: Hero[] = [
  { id: "chillblazer", name: "ChillBlazer", quote: "Infinite power... and chill!", role: "Balanced", speed: 4, accel: 4, handling: 4,
    body: 0x19ff3c, accent: 0x111111, glow: 0x39ff14, skin: 0xe0ac7e, hair: 0x5a3416, style: "mask", portrait: "portrait-chillblazer.png", kartArt: "kart-chillblazer.webp" },
  { id: "indica", name: "Indica Immortal", quote: "Unbreakable body. Unstoppable chill.", role: "Heavy", speed: 5, accel: 3, handling: 3, heavy: true,
    body: 0x1d5e1d, accent: 0x7a8a6a, glow: 0xa6ff00, skin: 0xd09a70, hair: 0x2b1a0c, style: "beard", portrait: "portrait-indica-immortal.png", kartArt: "kart-indica-immortal.webp" },
  { id: "sativa", name: "Sativa Sentinel", quote: "Too fast, too creative to catch!", role: "Speedster", speed: 5, accel: 5, handling: 3,
    body: 0xd8ff1a, accent: 0x1a3d00, glow: 0xf5ff40, skin: 0xe8b88e, hair: 0xc78a2a, style: "windswept", portrait: "portrait-sativa-sentinel.png", kartArt: "kart-sativa-sentinel.webp" },
  { id: "kush", name: "Kush Knight", quote: "Justice from the shadows.", role: "Drift/Handling", speed: 3, accel: 4, handling: 5,
    body: 0x0f3a1a, accent: 0x050505, glow: 0x22ff88, skin: 0xc68e62, hair: 0x101010, style: "cape", portrait: "portrait-kush-knight.png", kartArt: "kart-kush-knight.webp" },
  { id: "ghost", name: "Ganja Ghost", quote: "Phasing through reality itself.", role: "Agile", speed: 4, accel: 5, handling: 4,
    body: 0x0b5a5a, accent: 0x7dffc8, glow: 0x5dffd0, skin: 0xbfe8d8, hair: 0x0a2a2a, style: "hood", portrait: "portrait-ganja-ghost.png", kartArt: "kart-ganja-ghost.webp" },
  { id: "haze", name: "Haze Huntress", quote: "Hybrid power meets stealthy chill.", role: "Hybrid", speed: 4, accel: 4, handling: 5,
    body: 0x1d5cff, accent: 0x22dd55, glow: 0x33ccff, skin: 0xe6b490, hair: 0x6b2f12, style: "wavy", portrait: "portrait-haze-huntress.png", kartArt: "kart-haze-huntress.webp" },
];

export interface WeaponInfo { id: WeaponId; name: string; icon: string; desc: string; }
export const WEAPONS: WeaponInfo[] = [
  { id: "dabs", name: "Dabs", icon: "weapon-dabs.png", desc: "Drop sticky golden dab puddles behind you. Rivals get stuck in the goo!" },
  { id: "joint", name: "Rolled Joint", icon: "weapon-rolled-joint.png", desc: "Leave a billowing smoke trail for 4s. Anyone crossing it slows in the haze." },
  { id: "bomb", name: "Blunt Bomb", icon: "weapon-blunt-bomb.png", desc: "Lob a cherry-tipped blunt bomb that explodes in a fiery green shockwave." },
  { id: "bazooka", name: "Bong Bazooka", icon: "weapon-bong-bazooka.png", desc: "Fire a fast neon bong rocket straight ahead. Blasts the first kart hit." },
  { id: "torpedo", name: "Pipe Torpedo", icon: "weapon-pipe-torpedo.png", desc: "Homing glass-pipe torpedo that hunts down the race leader." },
  { id: "paper", name: "Blaze Papers", icon: "weapon-rolling-paper.png", desc: "Blind everyone ahead! Papers slap across their screens for 3.5s." },
  { id: "indica", name: "Indica Pulse Wave", icon: "weapon-indica-pulse.png", desc: "Purple shockwave around your kart. Rivals caught get BLAZED for 4s: delayed, inverted steering." },
  { id: "roach", name: "Roach Missile", icon: "weapon-roach-missile.png", desc: "Fast homing all-white twisted joint. Spins out the nearest rival ahead and scorches their bumper." },
  { id: "sativa", name: "Sativa Surge", icon: "weapon-sativa-surge.png", desc: "3.2s high-energy speed surge with huge green exhaust flames and a screaming engine." },
  { id: "420", name: "420 Ultimate", icon: "weapon-420.png", desc: "Last place only! Become a giant rolling blunt for 5.5s: invincible, auto-pilot at top speed, knocking rivals aside." },
];
export const weaponInfo = (id: WeaponId) => WEAPONS.find(w => w.id === id)!;
export const asset = (f: string) => "./assets/" + f;
export const ORD = ["1st", "2nd", "3rd", "4th", "5th", "6th"];
export const LAPS = 3;
