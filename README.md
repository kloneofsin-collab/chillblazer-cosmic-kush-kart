# ChillBlazer: Cosmic Kush Kart (Three.js)

Retro-trippy neon 3D kart racer built with **Three.js + Vite + TypeScript**. 4 tracks, 3 race classes (50cc Chill / 100cc Blazed / 150cc Cosmic), 6 playable heroes, 6 weapons, 5 AI rivals, 3 laps.

## Tracks
- **Cosmic Kush Circuit** (Classic): neon cosmos, hills, hairpin & chicane
- **Purple Haze Speedway** (Fast): synthwave skyway, long straights, laser arches, extra boost pads
- **Emerald Jungle Drift** (Technical): bioluminescent rainforest, S-curves, double hairpin
- **Rainbow Dab Highway** (Expert): floating rainbow road in deep space, roller-coaster drops, tight chicane

## Play
- **Desktop:** Arrows / WASD to drive · Space or Shift to fire · X / C to drift (hold ~0.9s for a mini-turbo) · R restart · P / Esc pause · M mute
- **Phone:** hold sideways (or tap ⛶ for full screen + landscape lock). Left/right pads bottom-left; FIRE / DRIFT / BRAKE bottom-right. Auto-Gas is on by default.

## Weapons
Dabs (sticky puddles) · Rolled Joint (smoke trail) · Blunt Bomb (shockwave) · Bong Bazooka (straight rocket) · Pipe Torpedo (homes in on the leader) · Rolling Paper (blinds rivals ahead)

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
