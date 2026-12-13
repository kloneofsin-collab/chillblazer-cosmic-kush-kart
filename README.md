# ChillBlazer: Cosmic Kush Kart (Three.js)

Retro-trippy neon 3D kart racer built with **Three.js + Vite + TypeScript**. 4 tracks, 3 race classes (50cc Chill / 100cc Blazed / 150cc Cosmic), 6 playable heroes, 10 weapons, 5 AI rivals, 3 laps.

## Tracks
- **Cosmic Kush Circuit** (Classic): neon cosmos, hills, hairpin & chicane
- **Purple Haze Speedway** (Fast): neon skyway, long straights, laser arches, extra boost pads
- **Emerald Jungle Drift** (Technical): bioluminescent rainforest, S-curves, double hairpin
- **Rainbow Dab Highway** (Expert): floating rainbow road in deep space, roller-coaster drops, tight chicane

## Play
- **Desktop:** Arrows / WASD to drive · Space or Shift to fire · X / C to drift (hold ~0.9s for a mini-turbo) · R restart · P / Esc pause · M mute
- **Phone:** hold sideways (or tap ⛶ for full screen + landscape lock). Left/right pads bottom-left; FIRE / DRIFT / BRAKE bottom-right. Auto-Gas is on by default.

## Weapons
Dabs (sticky puddles) · Rolled Joint (smoke trail) · Blunt Bomb (shockwave) · Bong Bazooka (straight rocket) · Pipe Torpedo (homes in on the leader) · Blaze Papers (blinds rivals ahead)

- **Indica Pulse Wave** (area of effect): purple shockwave dome around your kart (~22 m). Rivals caught get **Blazed** for 4 s: steering arrives ~180 ms late and is inverted (AI karts weave and drift off their lines).
- **Roach Missile**: fast homing all-white twisted joint with a glowing ember and a thin white smoke trail. Locks onto the nearest rival ahead, spins them out and scorches their rear bumper for ~4 s.
- **Sativa Surge**: 3.2 s speed surge (~1.38× top speed, punchy acceleration, wider FOV), huge bright-green exhaust flames and a screaming 1.45× engine pitch.
- **420 Ultimate** (last place only, ~38% of item boxes in 6th): your kart turns into a giant rolling blunt for 5.5 s. Invincible, auto-pilots down the centre line at ~1.55× top speed and knocks rivals aside, then morphs back with 0.8 s of grace.

## Develop
```
npm install
npm run dev      # local dev server
npm run build    # static bundle in dist/
```


## 12 Tracks · 3 Cups · Circuit Mode
- **Cosmic Leaf Cup:** Cosmic Kush Circuit, Purple Haze Speedway, Emerald Jungle Drift, Rainbow Dab Highway
- **Neon Haze Cup:** Sunset Bong Beach, Sativa Skyline Run, Indica Ice Caverns, Blunt Volcano Ridge
- **Astral Toker Cup:** Kush Castle Ramparts, Ganja Ghost Graveyard, Terpene Desert Mirage, Galactic Grinder Nexus

**🏆 Circuit (4 tracks):** race all 4 tracks of a cup; GP points 10/7/5/3/2/1 per race (ties: best finish, then total time).
**🏁 Single Race:** pick any of the 12 tracks.
After the final race, the top 3 karts drive up onto a 3D neon Victory Stage (gold/silver/bronze podiums, trophy, fireworks).
