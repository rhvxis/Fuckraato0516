# Deep dive — internals recovered from the NEON ESCAPE client

Everything below was recovered by reading the deobfuscated client code
(`src/`), not by touching the live service.

## Device fingerprint (used for device bans)

The client builds a fingerprint string and hashes it with **FNV-1a 32-bit**:

- offset basis `2166136261` (0x811C9DC5), prime `16777619` (0x01000193),
  `h = Math.imul(h ^ charCode, prime)` per character — textbook FNV-1a.
- Input string, `|`-joined:
  `userAgent | platform | language | timezone (Intl) | maxScreen x minScreen @ devicePixelRatio | hardwareConcurrency | deviceMemory | maxTouchPoints | WebGL renderer (UNMASKED_RENDERER_WEBGL via WEBGL_debug_renderer_info, fallback RENDERER)`
- The result is the device id stored as `ne.did`; bans are enforced against
  it via the RTDB root `devBans/`. A WebGL renderer string is part of the
  hash, so a GPU/driver change alone changes the "device".

## Save format

- localStorage key `neonEscape.v1` (preview mode: `ne.prev1.save`), cloud
  synced to RTDB. The full default-save factory literal is in
  `data/save-schema.txt` (function `_t` in TNPEA).
- Notable defaults: new accounts start on character `miko` with skins
  `miko:default`, `ren:default`, pet `none`; `coins` starts at 500 during
  beta (`P0.beta ? 500 : 0`), `paid`/`gems` 0, tickets `tix{g,d,p}` 0.
- Stats tracked: games, wins, runner/hunter games and wins, catches, tasks,
  escapes, rescues.
- Settings keys (from the `h1` list): q, fps, bgm, se, voice, shadow, shake,
  blink, glow, res, dist, cloud, fx, blob, hud, view, autoQ, autoGpu, vvol,
  vo2 — plus sens, inv, plock/plockV, saver, punchR, compass in the save.
- BGM unlock list (`Ne`): opsong, game, game2, game3, map_tokyo, map_town,
  map_mall, map_park, map_candy, map_pyramid, map_edo, map_gakkou, map_haikou,
  map_haioffice, map_haibyoin. Ownership is checked as `owned.includes('bgm:'+id)`.

## Gacha logic (client-side)

- Rolls run **on the client** with `Math.random()`. Rarity is drawn from the
  gacha's `rates` table; the featured ("pickup") pool is chosen with
  `Math.random() < puR / rates['SSR']` (pickup share of the SSR band).
- Pity/guarantee counters and ticket balances live in the save
  (`tix{g,d,p}`), and results are written back through the normal cloud sync.
  There is no server-side roll: the server never sees the dice.
- Battle-pass rank titles by XP: 35 `bp_night`, 160 `bp_master`, 280 `bp_legend`.

## Netcode

- Signaling runs over the Realtime Database under `<room base>sig/`
  (the `sig/` root): a `Net` class keeps `peers` (Map), a pending queue and a
  single `host`; WebRTC offers/answers/candidates are exchanged through RTDB,
  then gameplay traffic goes P2P. When P2P fails, traffic is relayed through
  Firebase (the config's TURN URL is empty, so there is no TURN path).
- Presence records carry `v: Ni` where **Ni = 202612010409, the build number**
  (also `Ee = '1.0.1+202612010409'`). A remote `minVer` value greater than the
  local build triggers `onOutdated()`. (Correction to the earlier report:
  Ni is the version constant, not a hash seed. The hardcoded admin seed
  `[['572834620','admin']]` sits right next to it.)
- Player state sync uses a compact `p` object (x/y/z, sp, anim, vy, ground…)
  broadcast by the host-authoritative model; remote players are interpolated
  (`speed` normalized by 7 for animation blending).

## Map format

16 map definitions in the engine chunk, in two layers:

- **Metadata**: `id, name, sub, hue, half` (half-extent), `xmas` flag, `lim`,
  `dynTerm`, `terminals[]` (each x/z/r/y).
- **Geometry** (per map): wall segments `{a:[x,z], b:[x,z], ga, gb, ha, hb}`
  (endpoints, gate gaps, heights), `hunterBox {x,z,r}` (hunter spawn area),
  `spawns` (12 player spawn points), `items` (treasure/item points, some with
  a third component), `itemN` (items per match, e.g. 8), `missions` (task
  points), `inside` (indoor zones as rects), `amb` (ambient NPC/props:
  x/y/z/type/count), `blip` (minimap marker), and a full `env` lighting block
  (sun direction/color, sky/ground colors, fog color + density, stars,
  clouds). One full geometry object is preserved in `data/map-example.txt`.
- Decoration placement is procedural with a **seeded RNG** (`JA(seed)`);
  seeds found: 20261112, 20261113, 20261122, 20261123, 20261125 — dates,
  so every client generates identical decoration.

## Version gate

`version.json` (`v: 202612010409`) is polled by the client; the service
worker keeps exactly one previous cache generation so mid-update clients
don't strand on the 0% boot screen (the reasoning is spelled out in the
unobfuscated sw.js comments).
