# ChillBlazer: Cosmic Kush Kart (Three.js)

Retro-trippy neon 3D kart racer built with **Three.js + Vite + TypeScript**. 16 tracks across 4 Cups (including the 4-track Wild Dirt Cup), 3 race classes (50cc Chill / 100cc Blazed / 150cc Cosmic), 6 playable heroes, 10 weapons, 5 AI rivals, 3 laps.

## Tracks
- **Cosmic Kush Circuit** (Classic): neon cosmos, hills, hairpin & chicane
- **Purple Haze Speedway** (Fast): neon skyway, long straights, laser arches, extra boost pads
- **Emerald Jungle Drift** (Technical): bioluminescent rainforest, S-curves, double hairpin
- **Rainbow Dab Highway** (Expert): floating rainbow road in deep space, roller-coaster drops, tight chicane
- **Wild Dirt Cup (4 Dirt Tracks with Road Jumps & Road Creatures):**
  - **Red Clay Canyon**: packed red-earth canyon rally with mesa road jumps, darting jackalopes & burrow gophers
  - **Muddy Bog Hollow**: muddy swamp trail with timber kickers, hopping swamp frogs & mud-hole toads
  - **Kush Creek Rally**: mountain dirt trail with crest jumps, sprinting foxes & dirt-burrow gophers
  - **Trippy Haunted Hollow**: psychedelic haunted forest dirt track — drive through giant hollow tree tunnels while off-road living haunted trees lean over into the road to try to whack you!

## Play
- **Desktop:** Arrows / WASD to drive · Space or Shift to fire · X / C to drift (hold ~0.9s for a mini-turbo) · R restart · P / Esc pause · M mute
- **Phone:** hold sideways (or tap ⛶ for full screen + landscape lock). Left/right pads bottom-left; FIRE / DRIFT / BRAKE bottom-right. Auto-Gas is on by default.

## Weapons
Dabs (sticky puddles) · Rolled Joint (smoke trail) · Blunt Bomb (shockwave) · Bong Bazooka (straight rocket) · Pipe Torpedo (homes in on the leader) · Blaze Papers (blinds rivals ahead)

- **Indica Pulse Wave** (area of effect): purple shockwave dome around your kart (~22 m). Rivals caught get **Blazed** for 4 s: steering arrives ~180 ms late and is inverted (AI karts weave and drift off their lines).
- **Roach Missile**: fast homing all-white twisted joint with a glowing ember and a thin white smoke trail. Locks onto the nearest rival ahead, spins them out and scorches their rear bumper for ~4 s.
- **Sativa Surge**: 3.2 s speed surge (~1.38× top speed, punchy acceleration, wider FOV), huge bright-green exhaust flames and a screaming 1.45× engine pitch.
- **420 Ultimate** (last place only, ~38% of item boxes in 6th): your kart turns into a giant rolling blunt for 5.5 s. Invincible, auto-pilots down the centre line at ~1.55× top speed and knocks rivals aside, then morphs back with 0.8 s of grace.

## Music
100% original, procedurally generated (Web Audio) kart-racer soundtrack, inspired by the joyful arcade-racer spirit, with original melodies and chords. Cycle with **N** or the 🎵 button: AUTO → Grand Prix → Island → Rainbow → Haunted Swing → Desert → Volcano Rock → Snowland → OFF.
- **Grand Prix Fusion** (134 BPM, big-band jazz-fusion: brass stabs, slap bass, Rhodes 9ths) - Cosmic Kush Circuit, Purple Haze Speedway, Sativa Skyline Run
- **Island Calypso** (124 BPM, steel-pan lead, congas, guitar chops) - Sunset Bong Beach, Emerald Jungle Drift
- **Rainbow Orchestra** (142 BPM, brass + strings fanfare, glockenspiel sparkles) - Rainbow Dab Highway, Galactic Grinder Nexus
- **Haunted Swing** (132 BPM, harpsichord + spooky organ over a walking bass and brushes) - Ganja Ghost Graveyard, Kush Castle Ramparts
- **Desert Caravan** (128 BPM, flute + brass over clavinet funk) - Terpene Desert Mirage
- **Volcano Brass Rock** (146 BPM, horn stabs vs. rock lead, double-time drums) - Blunt Volcano Ridge
- **Snowland Bells** (130 BPM, glockenspiel, sleigh bells, piano + flute) - Indica Ice Caverns
- Menu / cup select: bright kart-select jazz-fusion (122 BPM). Final Lap: urgent brass + bell jingle and a 1.14x tempo lift. Victory stage: trophy brass fanfare into a big-band celebration (132 BPM).

- **Volume:** tap the **🎚️ VOLUME** pill on Setup, or the HUD 🔊 button during a race (the same sliders are in the Pause menu), to open the mixer with separate **Sound Effects** and **Background Music** sliders (0–100%), per-channel mute icons, the music style switcher and a master MUTE ALL. Levels are saved between visits.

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

## Battle Mode
- 6 karts, 3 balloons each, last kart standing wins.
- 4 big arenas (~220–230 m across): **Cosmic Donut Stadium** and **Lava Fortress Arena** have **2 levels** (an elevated ring / stone cross-bridge and bastions reached by wide drive-up ramps; you can drive underneath on Level 1 and fall off open edges). **Haunted Mushroom Courtyard** and **Sunset Tiki Pier** are huge **1 level** arenas.
- Balloons are puffy, glossy green weed-leaf balloons with a hero-tinted glowing rim, tied knots and bobbing strings.
- **420 Ultimate** and **Pipe Torpedo** are locked in Battle Mode (still available in Circuit / Single Race).
