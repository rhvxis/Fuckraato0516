# Complete systems — the remaining internals

## Server component: `/api/match/` (same origin, Pages Functions)

The client is not purely P2P after all. Three POST endpoints, called with
the Firebase ID token (`Authorization: Bearer`), 6 s timeout:

| Endpoint | Flow |
|---|---|
| `open` | Opens a match, returns its id (`mid`) |
| `join` | `join {m: mid}` → returns a ticket `tk` |
| `result` | `srvResult` — submits the outcome (below); response carries a version stamp |

**`result` payload** (`data/code/srvresult-server-report.js`):

- Everyone: `{m, tk, me: <own result>, d: duration}`
- Non-host **witness** block: `w {n, far, mv}` (each capped at 999) —
  observation counts the server can cross-check between clients
- Host: `host {p: {uid: {team, st}}, sus: {uid: {…}}}` — the host reports
  every player's final team/state, all `sus` tallies, and per-player
  `strike.speed` flags

So results are ticketed and reported to a server that receives independent
witness data — what the server does with it is not in the client and could
not be read. This corrects the earlier anti-cheat note: the *match layer*
is client-trusted, but the *result layer* has a server checkpoint.

## Infection mode — jobs and the Q table

Jobs (assigned per match, carried in the roster): **medic** (kit 6 s /
station 7 s instead of 8/10), **researcher** (research speed ×1.3),
**engineer** (task speed ×1.15), **scout** (scan: CD 40 s, 4 s reveal,
radius 20), **guardian** (guard: CD 60 s, 5 s, radius 6).

Full tuning object `Q` in `data/q-constants.txt`: zombie counts by lobby
size `[[6,1],…]`, infection start delay 20, immunity 15, kit/station times
and ranges (2.2/2 m), station uses 2, kit spawns [2,3] max 2 no respawn,
research 30 s at radius 2, channeling move speed ×0.6.

## CPU difficulty — three full parameter sets (`data/difficulty.txt`)

Per tier (easy/normal/hard), three brains are tuned separately:

- **Zombie (z)**: think [0.5,0.3]/[0.3,0.14]/[0.2,0.08] s, sight ×0.72/1/1.18,
  react 0.65/0.35/0.15 s, speed ×0.92/1/1.05, search 4/6/9 s, burst
  0.35/0.8/1, ambush chance 0/0.2/0.55, idle 2.2/1.5/0.7 s
- **Hunter (h)**: see range 10/14/18, react 0.55/0.28/0.1 s, hold-time
  ×1.3/1/0.85, item-use 0.35/0.75/1, smart-pathing 0/0.5/1, darkness
  penalty 0/0.3/0.7, give-up 0.25/0.1/0
- **Treasure runner (t)**: noise 0.9/0.4/0.12, tackle 0.08/0.3/0.55,
  dodge 0/0.4/0.85, prize target 2200/4000/6000

Perception (`data/code/ai-perception.js`): a spotted runner must stay
visible for `zReact` before the chase locks (`spotT` accumulates think
ticks; looking away resets it); the AI tracks `seen` position + velocity,
`lostT` after losing sight, and can roll `zAmbush` to cut off the target's
heading instead of chasing directly. Zombies groan every 4–10 s (faster in
chase), audible within 22 m unless the `zbreath` SE is owned/muted.

## Missions (`Ks`, `data/missions.txt`) — only 4

- **block**: unlock 2 lock terminals within 60 s, or 2 extra hunters spawn
- **gold**: collect the gold chip within 45 s → +40 s worth of prize
- **freeze**: hold the "!" device → all hunters frozen 12 s
- **card**: shoot down the airborne capsule (1 of 10 holds the rescue
  card) → frees one jailed teammate

## Animation selection (`animAll`, `data/code/pose-selection.js`)

Exact priority (first match wins): remote-not-movable → `netAnim`/`caught`;
`caught`; `zip`; ride → `sit`; `slide`; `crouch`; `punch`; `shoot`
(aim builds at +0.12/frame, air-shoot flagged when airT > 0.12 or vy > 0.5);
dive branch (`jump/slide/fall/dive` by height above ground with smoothstep
pitch `dvP` and roll `dvR`); airborne (`flip` if flipT > 0, else `jump`
when airT > 0.12 or vy > 0.5); then `run`/`idle` by speed. Footsteps fire
off the run cycle phase (`stepPh`). Extra anims beyond the frozen 16:
`fall`, `dive`, `hover`.

## Engine vertex format

Interleaved, 24 bytes/vertex: position (3×f32 via the shared buffer),
normal packed as int8 ×127, **bone index**, RGB color, emissive byte —
bone matrices (16) in the main shader do the skinning; characters are
assembled from primitives with per-part bone ids, which is why no model
files exist.

## Colliders from builders

Across the engine chunk: **331 `solid()` calls + 102 `solids.push`** (the
collision set) versus 2,599 `box()` + 803 `B()` visual placements — most
geometry is decoration; collision is a deliberate subset, plus each map's
`inside` zones and gate boxes. Ziplines are map data (`zips[]` in the map
objects). Audio: 374 `sfx()` call sites in the main chunk, positional
(`at(name, x, y, z, vol)`), BGM chosen per map/state from the manifest.
