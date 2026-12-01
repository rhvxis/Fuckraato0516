# Neon Escape — CPU (bot) AI: full reverse-engineering spec

Source: `build-0822/src/chunk-KXRN6QC6.dec.js` (decoded 08:22 build), cross-checked
against the 04:09 deobfuscation in `src/`. All citations are byte offsets into
`chunk-KXRN6QC6.dec.js` (the file is a single line). Distances are metres,
times are seconds. `rand` = `Math.random()` uniform in [0,1).

There are **two complete AI stacks** in the code, selected per match by the map,
plus a building overlay and two mode-specific brains. Bots are simulated **only
on the host** (`auth`): the main loop calls `think(ent, dt)` once per frame for
every entity with `ctl === "cpu"` (main loop @1157344 area). All "think ticks"
below are sub-timers inside that per-frame call.

---

## 1. Dispatch and the two stacks

`think(ent, dt)` (@1184426): if the entity has a personality object (`pers`,
the fake-player bots), the match difficulty is temporarily overridden for the
duration of that bot's think — **hunters think at diff 1, runners at diff 2** —
then `think0` runs. Non-`pers` bots use the match difficulty as-is.

`think0(ent, dt)` (@1186061), in order:

1. `st` is `wait`/`caught`/`escaped`/`out` → decelerate, return.
2. `st` is `jailed` → stand idle, return.
3. Stunned, or hunter while `freezeT > 0` (pre-release) → stand, return.
4. `unstick()` watchdog (§2.4) — if it fires, it owns this frame.
5. **If the map has layered nav (`this.navl`) → `thinkL` (Stack A).**
6. Treasure mode, runner team → `thinkTreasure` (§9).
7. If the map has buildings (`bldgs.length`) and `mfThink` handles the bot
   (bot is on an upper floor) → Stack B building overlay (§6).
8. Otherwise hunter → `thinkHunter`, runner → `thinkRunner` (Stack B, §4–§5).

`thinkL(ent, dt)` (@1023995, in the `Kh` mixin): treasure → `thinkTreasure`;
hunter team → `thinkZombie`; runner team → `thinkHuman`. Stack A is therefore
used for **every mode on a layered-nav map**, and is the only stack used by
infection mode. (Which shipped maps carry `nav3` data: UNRESOLVED — map
definitions live in the engine chunk and were not enumerated for this spec.)

### 1.1 Per-bot random traits (`ai` init @1124375)

Every CPU entity starts with:

| field | value |
|---|---|
| `mode` | `"idle"` |
| `think` | `rand * 0.3` (initial desync) |
| `brave` | `rand` ∈ [0,1) |
| `coward` | `rand < 0.2` — **dead field: written here, never read anywhere in the chunk** |
| `tasker` | `rand < 0.6` |
| `skill` | `0.35 + rand * 0.65` |
| `pace` | `0.74 + rand * 0.2` |
| `walk` | `0.45` |
| `stam` | 1, `notice` 0, `claim` −1, `mem` {}, `tprog` {} |

Fake-player personalities (`pers`, generated @590134) override several:
`skill = min(0.97, rand^1.6 * 0.75 + 0.18)`, tier `d = skill>0.72 ? 2 : skill>0.4 ? 1 : 0`,
`caution = 0.8 + rand*0.55`, `ag = 0.6 + rand*1.0`, `item = rand<0.3 ? 0.6+rand*0.4 : rand*0.3`.

### 1.2 Global speed constants

| const | value | meaning |
|---|---|---|
| `Gt` | 6 | runner base speed (Stack B) |
| `wn` | 6.3 | hunter base speed (Stack B) |
| `Nd` | 4 | zombie chase base speed (Stack A) |
| `Fd` | 2.2 | zombie wander/guard base speed (Stack A) |
| `Vh` | 4.8 | human base speed (Stack A; equals `Gt * 0.8`, the player runner speed in infection) |
| `Ud` | 6 | treasure-mode base speed |
| `Wd` | 4 | upstairs wander speed (`mfWander` for hunters) |
| `pa` | 11.6 | bot jump velocity (player hunter jump is 10.5, runner `l0` = 8.2) |
| `Ve` / `ya` / `ua` / `ma` | 0.45 / 1 / 0.95 / 1.05 | punch anim time / punch cooldown / punch range / punch-centre offset |
| `h0` / `Sn` | 0.7 / 2 | slide duration / slide cooldown |

Movement is velocity steering everywhere: `accel(a, tx, tz, dt, K)` lerps the
velocity toward the target velocity with factor `min(1, K*dt/6)`. `face()` caps
yaw turn rate at `K*dt` rad/frame (K default 7) with smoothing `min(1, dt*9)`.
All distance helpers (`Us`, `ht`, `Qs`, `je`) are **2D** (x,z only); height is
always compared separately.

---

## 2. Navigation

### 2.1 Flat grid nav — class `kn` (Stack B), @1009936–~1013000

- Grid over the map: cell size 1 m, `N = 2*half` (half default 62). Two grids:
  `block` (movement) and `sight` (line-of-sight blockers), rasterised from the
  map's solid boxes.
- `path(x0,z0, x1,z1, maxExpand = 6000, avoid = null)`: A* with binary heap,
  octile heuristic, 8-directional moves, **corner cutting forbidden** (a
  diagonal step requires both orthogonal neighbours free). Avoid circles
  `[x, z, r]` add `(r − dist) * 2.5` to the step cost inside the radius. If the
  goal is unreachable, the path goes to the expanded node with the lowest
  heuristic instead (best-effort). The raw cell path is then **string-pulled**:
  greedily shortcut with `walkLine`, looking up to 12 nodes ahead.
- `los(x0,z0,x1,z1)`: samples the sight grid every 0.5 m. `walkLine`: samples
  the block grid every 0.4 m. `nearestFree`: expanding ring search (16 angles,
  radius 1…8). `free`: single cell test.

### 2.2 Layered nav — class `Mn` (Stack A), @~1013000–1022700 (path method @1016740)

- Cell size **0.5 m**, one grid per floor layer (`floors[]` heights, `K`
  layers). Layer 0 is walkable wherever not blocked by a solid; an upper layer
  cell is walkable only where a solid top supports it (solid top within
  [floor−0.32, floor+2.5] and the cell strictly inside the box footprint).
- Stairs/ramps are explicit **links** between layers (`adj` graph, edge cost
  `(dist + 2) / res`); link endpoint cells are force-freed.
- `path(x, z, layerFrom, x, z, layerTo, avoid, maxExpand = 60000)`: A* over
  (layer, x, z) with a two-level heuristic that routes via link endpoints
  (+8 per layer hop, heuristic weight ×1.6); avoid penalty `(r − dist) * 0.5`,
  optionally restricted to one layer. Smoothing is applied only within a
  layer (segments ≤ 28 nodes); where the layer changes, the link's authored
  `via` points are spliced in with layer tag −1.
- `layer(y)`: highest floor whose height ≤ y + 0.6. `los` samples 3/m,
  `walkLine` 4/m, both on the caller's layer. `randomFree(layer)`: up to 400
  random cells. `onStair(x, y, z)`: detects standing on a link polyline
  (within 1.3–1.6 m of a segment, between the two floor heights ±0.25).

### 2.3 Path following

Stack B — `goTo(ent, x, z, force, avoid)` (@1177832) + `steer(ent, speed, dt, K=30)` (@1178155):

- Repath throttling: an existing path is kept if the new target is within
  1.2 m and `repath > 0`; after a repath, `repath = 1.2 + rand*0.6`.
  A **global budget of 3 path computations per frame** (`pathBudget`, reset in
  `physics()`) is enforced; non-forced `goTo` calls are dropped when the
  budget is spent (flee planning forcibly increments the budget).
- `steer` decrements `repath`; waypoint reach radius 0.9 (0.6 for the final
  point); every 4th frame (staggered by slot) it tries to skip to the next
  waypoint if `walkLine` is clear; within 2.2 m of a waypoint it blends 60%
  toward the next one (corner cutting); final approach slows to
  `max(0.35, dist/1.6)` of full speed inside 1.6 m.
- Stuck handling inside `steer`: if the bot has moved < `0.5 * speed / Gt`
  over a 1 s window while steering, it jumps (vy = 8 hunter / 6.5 runner) and
  drops the path.

Stack A — `goL(ent, x, z, layer, avoid)` (@1021438) + `followL(ent, speed, dt)` (@1022687):

- `goL` sets `ai.lp`, `ai.li = 0`, `ai.rp = 0.8 + rand*0.4` (the repath timer
  consulted by chase logic). If the bot is standing on a stair link, it tries
  paths from both link ends and prepends the authored via-points
  (`stairTo`, @1023159).
- `followL` waypoint radius 0.6 (0.45 final); a layer-tagged waypoint only
  counts as reached when the bot's current layer matches or
  `|y − floors[tag]| < 0.7`. Accel K = 26, face rate 9. Stuck: if per-frame
  movement < `speed*dt*0.25`, `stk` accumulates; `stk > 0.7` → jump
  (vy = 7.5); `stk > 1.6` → re-run `goL` to the same goal.
- `zGoal(pos)` (@1021025): if the target stands on a stair link, returns the
  link end on the correct side; else the target position clamped to a free
  cell on the target's layer.
- `randSpot(ent, sameLayerProb = 0.6)` (@1023676): `randomFree` on the bot's
  own layer with probability `sameLayerProb`, else a uniformly random layer;
  6 tries, must be inside `map.lim`.
- `sameFl(a, b)` (@1020951): `|a.y − b.y| < 2.2` (or always true without navl).

### 2.4 Unstick watchdog (Stack B) — `unstick(ent, dt)` (@1186513)

Runs before all other Stack B logic. Over each 3 s window it integrates
travelled distance (`go`) and net displacement. If `go > 2.2` but displacement
< 0.7 the bot is wedged: it raycasts 8 directions (4 m, at chest height
y+0.9, direction rotated by `0.4 * stuckCount`), picks the longest clearance,
jumps, clears path/route, and steers directly at the escape point for 1.3 s at
`0.9 * (hunter Gt*0.95 / runner Gt)`. After **3 consecutive** wedges it gives
up entirely: mode → idle, route and task claim cleared.

### 2.5 Building routes (Stack B overlay support)

`routeTo(ent, building, floor, after)` (@1215849) builds an explicit point
list: ground landing → (centre point if > 2.5 m away) → per-floor `up[]`
stair points (reversed when descending). `followRoute` (@1216867) walks the
list with direct steering (point radius 0.42, speed hunter `wn*0.9`, runner
`Gt * (fast ? 1 : 0.78)`), 45 s timeout, its own stuck detector (no progress
for 1.3 s → jump vy 6.5; > 4 fails → abandon). On completion the mode becomes
`after`: `"upHunt" → upSearch`, `"upHide" → upHide`, `"task" → upTask`.

Hide spots — `spots()` (@1180006): up to 160 precomputed points per map:
random free points where **2–5 of 8** neighbour probes at 1.6 m are blocked
(semi-enclosed), plus every item spawn point.

---

## 3. Difficulty parameters — what they actually gate

### 3.1 The `dp()` table (Stack A, treasure, infection jobs) — `dp()` @1024622

`dp()` returns one of three rows selected by `clamp(o.diff, 0, 2)` (default 1):

| key | easy (0) | normal (1) | hard (2) | used by |
|---|---|---|---|---|
| zThink | [0.5, 0.3] | [0.3, 0.14] | [0.2, 0.08] | zombie think interval = `[0] + rand*[1]` |
| zSight | 0.72 | 1 | 1.18 | zombie sight-range multiplier **and** chase lead factor |
| zReact | 0.65 | 0.35 | 0.15 | seconds a zombie must accumulate spotting before chasing |
| zSpd | 0.92 | 1 | 1.05 | zombie chase speed multiplier |
| zSearch | 4 | 6 | 9 | seconds spent searching a last-seen / predicted / heard point |
| zBurst | 0.35 | 0.8 | 1 | per-frame probability of starting a lunge when 1.5 m < dist < 4 + zAmbush*0.2 |
| zAmbush | 0 | 0.2 | 0.55 | probabilities: intercept cut-off, guard-post selection, wander-near-runner bias; also scales prediction horizon |
| zIdle | 2.2 | 1.5 | 0.7 | random idle time at wander/guard destinations = base + rand*zIdle |
| hSee | 10 | 14 | 18 | human (Stack A runner) hunter-detection range |
| hReact | 0.55 | 0.28 | 0.1 | seconds a hunter must be visible before the human flees |
| hSpd | 0.93 | 1 | 1 | human speed multiplier |
| hHold | 1.3 | 1 | 0.85 | task hold-time multiplier (lower = faster tasks) |
| hItem | 0.35 | 0.75 | 1 | item-use probability when a hunter is close |
| hSmart | 0 | 0.5 | 1 | flee-candidate count, flee noise, path avoidance, task danger penalty, exit-camping check, heal probability |
| hDark | 0 | 0.3 | 0.7 | probability of switching the flashlight off while fleeing (which shrinks zombie sight range, §7.1) |
| hQuit | 0.25 | 0.1 | 0 | **UNRESOLVED**: present in the table; no read site found in the decoded chunk |
| tThink | [0.9, 0.5] | [0.6, 0.4] | [0.4, 0.25] | treasure think interval |
| tNoise | 0.9 | 0.4 | 0.12 | treasure target-score noise amplitude |
| tSpd | 0.9 | 0.97 | 1.02 | treasure speed multiplier |
| tTackle | 0.08 | 0.3 | 0.55 | per-think-tick tackle probability |
| tItem | 0.35 | 0.75 | 1 | treasure item-use probability |
| tDodge | 0 | 0.4 | 0.85 | per-frame dodge probability when carrying and threatened |
| tWant | 2200 | 4000 | 6000 | treasure banking threshold = tWant + rand*3000 |

### 3.2 Stack B difficulty (no table — arrays indexed by `o.diff` inline)

| parameter | easy | normal | hard | site |
|---|---|---|---|---|
| hunter sight range | 21 × 0.9 = 18.9 | × 0.95 | × 1 = 21 | thinkHunter @1205058 |
| hunter notice (reaction) threshold | 0.55 | 0.35 | 0.22 | “ |
| hunter burst probability / s | 0.35 | 0.7 | 1.1 | “ |
| hunter target lead factor | 0.5 | 1 | 1.2 | “ |
| hunter direct-chase accel K | 11 | 14 | 17 | “ |
| hunter chase jump probability / s | 0.6 | 1.2 | 2 | “ |
| hunter stamina drain (full chase) | 7 s | 9.5 s | 12 s | `7 + diff*2.5` |
| hunter mission-objective probability | 0.5 | 0.85 | 1 | “ |
| cpuPunch attempts / s | 5 | 10 | 24 | cpuPunch @1265442 |
| upstairs sight range / accel | 16 × 0.9, K 12 | × 0.95, K 15 | × 1, K 17 | mfThink @1224650 |
| runner speed | × 0.95 if diff 0, else × 1 | | | thinkRunner @1188337 |

Stack A humans use the table; Stack A zombies use the table. The two stacks
therefore scale difficulty through completely different code paths.

---

## 4. Stack B hunter — `thinkHunter(ent, dt)` @1205058

Think tick: `think = 0.18 + rand*0.08` s. Movement decisions (steering, burst,
jumps) run every frame; perception and mode changes run on the tick.

### 4.1 Stamina

`stam` drains only in chase at `1 / (7 + diff*2.5)` per second. At 0 the bot
is `tired` for `2.5 + rand*1.2` s (chase speed × 0.78, no bursts), recovering
at 0.3/s; normal recovery 0.2/s.

### 4.2 Perception — `canSee(me, target, range)` @1177037

Result cached per target for 0.1 s (`ai.seeC`). `canSee0` (@1177263):

1. Target stealthed or not `free` → false.
2. Hunter radar active (`hRadar > 0`): runner within `range * 2.5` on the
   same floor → true.
3. 2D distance > range, or different building floor (`sameFloor`) → false.
4. Distance < 3.5 → true (point blank, no FOV/LOS).
5. FOV: forward dot `sin(yaw)*dx + cos(yaw)*dz < dist * 0.3` → false
   (half-angle ≈ 72.5°).
6. A **sliding** target beyond 12 m → false.
7. Else `nav.los` decides.

In `thinkHunter` the sight range is `21 * [0.9, 0.95, 1][diff]`. Additional
flat-roof rule: if both hunter and runner are above y = 6 with |Δy| < 4,
detection extends to 26 m without the canSee call.

**Hearing** (same tick): a non-visible, non-stealthed runner with |Δy| < 2.4,
speed > 2, and distance < `(speed > 4.5 || sliding ? 9 : 4) * sightMul` sets
`ai.heard = {x, z, t}` (footstep noise; sprinting/sliding is louder).

### 4.3 Target selection and reaction (notice)

Each tick every free, non-invulnerable runner that is visible (or roof-rule)
is scored `dist − (is current target ? 7 : 0) + hunterLoad * 6`, where
`hunterLoad(runner, me)` (@1204859) counts **other** hunters already targeting
that runner who are closer to it than me. Lowest score wins — this spreads
hunters across runners instead of stacking.

**Decoys** are then scored against the winner: `dist − 14 − (is current
target ? 7 : 0) − (owner is current target ? 20 : 0)`, gated by
`canSee(decoy, 30 * sightMul)` and range checks; a decoy with a lower score
replaces the target (effective target distance recorded as `max(0, dist − 7)`).

**Notice/reaction**: while a target is visible, `notice += tick * (scoreDist < 7 ? 3 : 1.2)`;
otherwise `notice` decays by one tick. Chase begins only when
`notice >= [0.55, 0.35, 0.22][diff]` (so ~1 tick point-blank, ~2–3 ticks at
range on easy, ~1 tick on hard) — or immediately if already in
chase/climb/hop. On acquisition: `target`, `seen = {pos, vel, t}`,
`chaseT = 0`, and the position is written to the **shared** `this.intel`
(all hunters; patrol uses it, §4.6).

### 4.4 Chase movement (per frame)

Speed: `wn * sightMul * 0.95 * (tired ? 0.78 : burstT > 0 ? 1.4 : 1)`
(tutorial × 0.75). `chaseT` accumulates.

- **Lead**: aim point = target pos + target vel × lead, where lead =
  `1.4` if another hunter also targets this runner (cut-off role), else
  `min(0.35, dist/14) * [0.5, 1, 1.2][diff]`.
- **Direct steering** when `walkLine` to both the aim point and the target is
  clear, or dist < 2.5, or both are on rooftops (y > 6): accel
  K = [11, 14, 17][diff], face rate 8, path discarded. Otherwise `goTo(aim)`
  with `repath` forced to 0.6 s and `steer` at K = 18.
- **Burst (dash)**: if 2.2 < dist < 4.8, not tired, no burst cooldown and
  `chaseT > 1`: probability per second `[0.35, 0.7, 1.1][diff] * (pers?.ag ?? 1)`
  → `burstT = 1` (1 s at × 1.4), `burstCd = 10 + rand*5`.
- **Jumps**: target higher by > 0.8 and dist < 3.2, grounded → full jump
  (vy = `pa`). Target higher by > 0.4 or airborne, 1.6 < dist < 5 →
  probability per second `[0.6, 1.2, 2][diff]` → vy = `pa * 0.75`.
- **Obstacle hop** (`hunterHop` @1214508, every frame): if ground speed > 3,
  a ray at y+0.45 1.3 m ahead is blocked and a ray at y+2.4 1.9 m ahead is
  clear → jump vy = `pa * 0.82`, `hopCd = 0.7`.
- **Give up**: `chaseT > 22` and dist > 9 → probability 1/s to drop the
  target and `look` for 1.2 s.

### 4.5 Losing the target: search and investigate

On the first tick with no visible target (and no building follow, §6):
mode → `search`, target cleared, `searchN = 1 + floor(rand*3)` (1–3 points),
`goTo(seen.pos + seen.vel * 1.4)`. Arriving → `searchLook` (look around
0.6 + rand*0.8 s) → next point = `seen.pos` + random offset of radius 7 →
… → after `searchN` points, `look` (1 + rand*1.5 s) → idle/patrol.

A fresh `heard` (< 1 s old) while not searching → mode `investigate`,
`goTo(heard)`; arrival falls through to look/patrol the same way.

### 4.6 Patrol — `patrol(ent)` @1229671

Called when idle with no path. The hunter's sector anchor is
`angle = (hunterIndex / hunterCount) * 2π + 0.6`, point at `lim * 0.5` in
that direction. Destination, by roll:

- `rand < 0.3` and shared `intel` is < 15 s old → intel ± 8.
- else `rand < 0.62` → the unfinished task point nearest the anchor
  (comparison jittered by rand*30), ± 4.
- else `rand < 0.74` and someone is jailed and no other hunter is within
  12 of the jail → jail ± 7, and the bot becomes a **guard** (arrival look
  time 2.5 + rand*3 instead of 0.8 + rand*1.6).
- else → best of 6 sampled hide `spots()` by distance-to-anchor + rand*20.

### 4.7 Vertical pursuit: climbs and hop-plans

- **Climbs**: if the target is > 3 higher and a climb object (ladder/pipe:
  `foot`, `pts`, `top`) can reach the target's height, the hunter picks the
  climb minimising `distToFoot + 0.6 * |topPoint − target|`, walks to the
  foot, then follows `pts` with direct steering; completion → chase.
- **Hop-plan** (`hopPlan` @1220012, `hopStep` @1221824): triggered when the
  target is above (Δy > 2.6, dist < 13) with no climb/floor route, or when
  `upStuck` (Δy > 0.8, dist < 3.6, grounded) accumulates > 2.2 s. It BFS-searches
  physics boxes within 12 m whose tops form a staircase to the target's box:
  step up ≤ 2.6, horizontal gap ≤ 1.6 (rising) or 2.4 (level/down). Execution
  jumps box to box (vy = `pa`); each point allows 3.2 s; **2 failures →
  `giveUp`** (@1218593): the target is marked unreachable for 12 s
  (`ai.unr`, invalidated if the target moves > 3 m or the height gap closes
  below 0.8), mode → look. (`giveUp` @1223484, `unreach` check @1223574 area.)

### 4.8 Mission objective and rides (on the think tick)

- If the mission has a hunter objective (`hobj`) and the bot has no target:
  the CPU hunter nearest the objective (among free, non-chasing CPU hunters)
  goes, provided the objective is not in its wait window and (no human hunter
  is in the match **or** the mission has run > 20 s), with probability
  `[0.5, 0.85, 1][diff]`. Within 2.2 m it channels `mhT` for 3 s
  (freeze/card) or 1.4 s (others) → `hunterObj`.
- If a ride currently carries runners and is not stopped, the nearest
  unassigned hunter within 40 m goes to stop it (`goRS`); arrival within
  `rideRadius + 0.6` and |Δy| < 1.6 → `rideStop`.

### 4.9 Catching — `cpuPunch(ent, runners, dt)` @1267701

Called per frame from the rules step for every CPU hunter (not part of
thinkHunter). Punch cycle: `punchT = 0.45` (anim), `punchCd = 1`,
`punchHit = 0.15` (the hit resolves 0.15 s after the swing starts, via
`doReq("punch")`; during the wind-up the yaw tracks the locked `punchAim`).

Trigger, when free / not punching / not on cooldown / not ziplining or sliding:

- Candidates: free, non-invulnerable runners with |Δy| ≤ 1.4 and clear
  `nav.los`, using **predicted positions** (target pos + vel*0.2 vs hunter
  pos + vel*0.2*0.6); nearest candidate with predicted distance
  < `ma + ua*0.85` = **1.8575**.
- Swing probability: `rand < [5, 10, 24][diff] * dt` — i.e. an expected
  0.2 / 0.1 / 0.042 s to swing once in range. On a swing the yaw snaps to
  the target and `punchAim` locks.

The hit itself resolves through the shared punch path: 3D distance from the
punch centre (1.05 m ahead, +1 up) < `ua + 0.35` (+0.5 and a velocity bonus
for remote players only). A shielded runner consumes the shield, gains 2 s
invulnerability, and the hunter is stunned 1.5 s; otherwise `catchR`
(escape) / `bite` (infection). After a catch the hunter's mode → idle,
target cleared.

---

## 5. Stack B runner — `thinkRunner(ent, dt)` @1188337

Decision tick: every `0.2 + rand*0.1` s (only when `ai.think <= 0`). Movement
and hold progress run every frame.

### 5.1 Perception: sense, memory, threats

`sense(ent)` (@1187544) runs on each decision tick. For every free hunter:

- Skip if 2D distance > 24 or different building floor.
- Memorise (`ai.mem[slot] = {x, z, vx, vz, t}`) if **either** distance <
  `6 + (hunter speed > 4 ? 3 : 0)` (proximity sense, any direction), **or**
  ((front dot > −0.5·dist — roughly a 120° cone — or distance < 11) **and**
  `nav.los` is clear).

**Memory sharing**: mem entries are also copied from other CPU runners
within 15 m who are currently fleeing (copied with a 0.4 s penalty, only if
> 0.5 s fresher than the local entry).

`threats(ent)` (@1187088): entries older than 3 s (or whose hunter is no
longer free) are deleted. Each live entry is extrapolated:
`pos + vel * min(1, age)`, with approach speed `app = (vel · toSelf) / dist`
and `vis = age < 0.35`. The **main threat** is the max of
`(d<6 ? 4 : 0) + (app>1.5 ? 3 : 0) + (24−d)/6 − age`.

**Danger test** (with `caution = pers?.caution ?? 1`): danger if
`d < 10.5*caution`, or (`app > 1.5` and `d < 17*caution`), or
(`d < 13*caution` and `vis` and that hunter's `ai.target` is this runner).
Exception: a "gutsy" runner (personality `gutsy`, or a per-bot coin flip
`rand < 0.3` rolled once) who is mid-rescue with progress ≥ `gutsyP`
(0.6–0.75, rolled once) does not flee while the threat is farther than
`gutsyD` (2.5–3.7, rolled once).

### 5.2 Reaction delay

On first entering danger while not fleeing:
`react = (0.12 + rand*0.3) * (1.3 − skill)` seconds, decremented by 0.25 per
decision tick — in practice the bot starts fleeing on the next tick
(≈0.2–0.3 s), slower for low-skill bots (max ≈ 0.4 s of timer). While
`react > 0` the bot keeps doing whatever it was doing.

### 5.3 Fleeing

On flee entry: `runnerItems` (§5.5), any hold is stopped (task progress is
banked at 85%, §5.6), claim/mission target cleared. A new flee path is
planned when not fleeing, `repath <= 0`, the path is finished, or the
current waypoint heads toward the threat (dot > 0.35).

`fleePlan(ent, threats)` (@1196324): 14 candidate points, direction
`k/14 * 2π + rand*0.35`, distance `9 + rand*8` (must be `nav.free` and inside
`lim − 1.5`). Score per candidate:

- per threat: `(candidateThreatDist − threatDist) * 1.5 * w`, w = 1 if the
  threat is < 12 away else 0.5;
- direction toward a threat (dot > 0.25): `−9 * dot * w`;
- no LOS from candidate to threat: `+4 * w` (breaking line of sight pays);
- `walkLine` from self to candidate: +3;
- velocity alignment: `+0.5 * (dir · vel) / speed`;
- openness (count of 8 directions with 3 m walkable, `openness()` ≈@1179600): `+0.6` each;
- exits open and candidate closer to an exit than self: +1.5;
- noise: `+ rand * 2 * (1.2 − skill)`.

Best candidate → `goTo(force, avoid = threats within 16 as [x, z, 4.5])`,
`repath = 1 + rand*0.4`.

**Close-range dodges** (evaluated before fleePlan):

- Threat visible, hunter speed > 7, d < 5: with prob `0.3 + skill*0.5` —
  slide (if off cooldown, speed > 3, second roll < 0.55), else a **juke**:
  single-point path 4 m in direction `away*0.3 + perp*±1` if `walkLine`
  allows, `repath = 0.5`.
- Else d < 2.6 and app > 0.5: roll — `< skill*0.45` slide; `< skill*0.8`
  juke at 4.5 m (`away*0.6 + perp*±1`); else fleePlan.

**Escape dash**: if exits are open, the nearest exit target is within 24,
and danger is live, the bot may commit to the exit instead of fleeing. The
decision is re-rolled every 3–5 s: `P = min(0.9, 0.2 + brave*0.35 +
pers.ag*0.25 + (exitDist<10 ? 0.25) + (rem<45 ? 0.25) − (d<2.5 && app>1 ? 0.2))`.
While dashing: mode `escape`, `goTo(exit, force, avoid = [])` — **no threat
avoidance** — and if d < 2.6, app > 0.5, grounded, speed > 3: slide with
prob `0.25 + skill*0.4` per tick.

Flee ends when no threat passes the danger test: mode → idle, and with
prob 0.6 → `look` for 0.5–1.7 s. A visible threat at d < 20 while not
holding/escaping/hiding/staging/rescuing triggers `hidePlan` instead of
normal planning; a holding bot breaks off at d < 13 (visible) unless the
gutsy-rescue exception applies.

`hidePlan(ent, threat)` (@1197485): with prob 0.35, route into a nearby
building (within 18) to a random upper floor (`upHide`). Else score the
precomputed `spots()` within 2–14 m:
`threatDist − myDist*0.6 + (LOS to threat ? −8 : +6) − (spot lies toward the threat, dot>0.2 ? 10 : 0) + rand*2`;
go with avoid `[[threat.x, threat.z, 5]]`. Arrival → `hideWait`
(look around 2.5 + rand*4 s).

### 5.4 Movement speeds (per frame)

`speed = Gt * paceFactor * (boost ? 1.3 : 1) * (diff==0 ? 0.95 : 1)` where
paceFactor = sprint 1; wander `ai.walk`; hide/stage 0.7; else `ai.pace`.
Sprint is true while fleeing, while escaping with `td < 20`, or on a
goMission with mission timer < 15. `steer` accel K = 26 sprinting, 18 else.

### 5.5 Item use while chased — `runnerItems(ent, threat)` @1195407

Gate: skip if `rand > 0.35 + skill*0.6 + pers.item*0.45`. Then the first
applicable in this priority order:

| item | condition |
|---|---|
| stun | threat d < 6 **and** another hunter within 7.5 of me |
| stealth | 3.5 < d < 11, app > 1, not already stealthed |
| boost | d < 8, app > 1, not already boosted |
| shield | d < 6, not already shielded |
| warp | d < 4.5 |
| decoy | d < 9, app > 0.8 |
| trap | 2.5 < d < 8, app > 1 |
| spring | d < 7, not already sprung |

### 5.6 Planning — `planRunner(ent)` @1198606 (when safe)

In priority order (each returns after acting):

1. **Escape**: exits open and (`brave < 0.55` or `rem < 50` or
   `prize > rate * total * 0.55`) → nearest exit, sort penalised +60 if a
   threat is within 15 of the exit; avoid circles radius 5 per threat.
2. **Rescue** (someone jailed): considered if `brave > 0.3`, or a rescue is
   already in progress / being attempted, or ≥ 3 are jailed. Rescue point
   chosen by max `rp[point] + rescuers(point)*0.3 − dist(point)/60`.
   Goes only if rescuers at that point < 3 and (jail within 34, or
   `brave > 0.6`, or progress exists). Threats within 13 of the jail:
   none → `goRescue` (avoid = those threats as radius-5 circles, centred on
   the rescue point); exactly one and `brave > 0.8` and it is > 9 from the
   rescue point → go anyway; otherwise **stage**: move to a spot 13–22 m
   from the jail with no LOS to the threat (avoid radius 6), wait there
   (`hideWait` 1.5 + rand*2 s), re-evaluate.
   Rescue execution: at the point (within 2.3) the bot holds; progress is
   shared across all rescue points and rises at `p0(n)/d0` per second where
   `p0(n) = 1 + 0.75*(n−1)`, `d0 = 8` — solo ≈ 8 s, two rescuers ≈ 4.6 s,
   three ≈ 3.2 s — and decays 0.12/s when nobody is rescuing
   (`rescueTick` @1282179). Every 25% step emits noise radius 16 (§8).
   The longest-jailed prisoner is freed first.
3. **Rescue card**: holding a card, teammates jailed, `rand < 0.5` → use it
   on a random jailed teammate.
4. **Card mission** (`mission.k == "card"`): if the card pickup is on the
   ground within 30 and no threat within 6 → `goCard`. Shooting capture
   points: every `shotCd` (1.2 + rand*1.5 after a shot) the bot checks for a
   mission objective within 18 with a clear 3D ray (`phys.ray > 0.97`);
   it faces it and fires — **70% a real `capBreak`, 30% a fake shot**
   (`cpuShot` fx only). Also walks to (`goCap`) the nearest unclaimed
   objective within 70 if no threat within 9 (entry gate `brave > 0.2` or
   `rand < 0.5`).
5. **Other missions** (objectives exist, k ≠ card): if `brave > 0.25` or
   the mission is gold/block: nearest unclaimed, uncontested objective
   within 60 with no threat within 8 → `goMission` (hold 2 s on arrival).
6. **Items**: carrying < 2 → nearest active item with y < 1.6 within 14 and
   no threat within 8 → mode `item`.
7. **Tasks**: candidates are unfinished tasks not claimed by another free
   runner, not busy, not roof tasks, with no threat within 10. Only if
   (`tasker` or `rem < total*0.6`) and completed < needed. Score =
   `dist − (tprog[task] ? 25 : 0) + rand*8` (resumed tasks strongly
   preferred). Ground tasks: `goTo` the point offset 1.2 m along the task
   facing, avoid radius 5 per threat. Elevated tasks (y > 0.5): building
   route (`routeTo`, after = "task"); if the floor lookup fails the claim
   is abandoned.
8. **Building whim**: idle and `rand < 0.12` and no threat within 20 →
   route into a building within 26 to a random upper floor (`upHide`).
9. **Wander**: sample 8 spots; score
   `−|dist − 18|*0.4 + rand*4 + Σ_threats min(30, threatDist)*0.5 − (teammate runner within 8 ? 4 : 0)`.
   `walk = rand < 0.45 ? 0.42 : pace * 0.85`.

**Holding a task**: on arrival within 2.2 (and the task not busy) the bot
holds: `holdDur = 9 + rand*5 + (1 − skill)*5` s, resuming from banked
`tprog[claim]`. Interruption (`stopHold`) banks `tprog = holdT * 0.85`.
Completion calls `taskDone`, which emits **noise radius 24** (§8).

---

## 6. Building overlay — `mfThink(ent, dt)` @1224650

Active only when the bot stands on an upper floor (floor index k > 0) of a
building; returns false on the ground floor (normal Stack B logic applies).
Floors are open-plan: **no grid paths upstairs** — all steering is direct,
with `routeTo` used to change floors.

### 6.1 Hunter upstairs

- Perception every 0.2 s (`mfSee` @1217954): nearest free, non-invulnerable,
  non-stealthed runner **on the same floor** within 16 m, using
  `canSee(range = 16 * [0.9, 0.95, 1][diff])`, or distance < 4 outright.
- `upChase`: direct steering at `wn * [0.9, 0.95, 1][diff]`, accel
  K = [12, 15, 17][diff]; jump (vy = `pa*0.7`) if the target is > 0.8
  higher and within 3.
- Target lost → `upSearch` for 3 + rand*3 s of `mfWander`, then route down
  to floor 0. If the target changed floors inside the same building, the
  hunter routes after it (`route.fast = true`) with prob 0.85 per scan
  (`mfFollow` @1223574, rolled on target loss in the ground logic too).
- `mfWander` (@1226576): target point = floor centre if > 3 away and the
  landing is < 3 away, else a uniform random point in the floor's inner
  rectangle; arrival (0.6 m) → with prob 0.6 look around 0.8 + rand*1.4 s.
  Speed `Wd` = 4 for hunters.
- While following a route (stairs), hunters re-scan every 0.22 s and abort
  the route into a chase on sight.

### 6.2 Runner upstairs

- Nearest hunter **on the same floor**; if within 13: `runnerItems` roll
  every 0.5 s (synthetic threat: app = 2, vis = true). Any in-progress task
  hold is abandoned (progress banked at 85%).
- Escape choice: if the floor landing (exit) is closer to me than to the
  hunter by ≥ 1.5 → `routeTo(ground, fast)`, mode `flee`. Else sprint
  (full `Gt`) to the **farthest corner** of the floor rectangle (`upFlee`).
- With a claim whose task is on this floor → `upTask`: walk at `Gt*0.8` to
  the task point (offset 1.1 along facing), then hold with the same
  `holdDur` formula as §5.6; completion → `upHide`.
- Exits open and (`brave < 0.55` or `rem < 60`) → route down.
- Otherwise `upHide`: wander the floor at `Gt*0.42` for 6 + rand*10 s,
  detouring to pick up any on-floor item while carrying < 3; then route down.

---

## 7. Stack A — layered-nav AI (infection, and all modes on nav3 maps)

### 7.1 Zombie/hunter brain — `thinkZombie(ent, dt)` @1025721

Speeds: chase `Nd * zSpd * (alpha zombie ? 1.06 : 1)`; search × 0.8 of that;
wander/guard `Fd * (0.9 + zSpd*0.1) + (alpha ? 0.6 : 0)`.

**Perception — `zSee(me, target, zSight)`** (@1026056):

1. Target not `free`, or stealthed → false.
2. Different floor (`sameFl` false): true only if 2D distance < 2.5.
3. Distance < 3.5 → true.
4. Range = `(target flashlight on ? 15 : 7) * zSight`. Beyond → false.
   (Runners' flashlights default ON; switching it off nearly halves the
   range — see hDark below.)
5. Behind check: cos(angle between my yaw and the target direction)
   < −0.2 (≈101°) **and** distance > 7 → false.
6. Else `navl.los` on my layer decides.

**Think tick** (`zThink[0] + rand*zThink[1]`): scan all runners with
`zSee`; nearest wins. **Decoys**: a free decoy on my floor within
`min(bestDist, 14)` overrides the target (flagged `decoy`).

**Reaction**: if a target is spotted while not chasing, `spotT` accumulates
the think intervals; while `spotT < zReact` and distance > 3.5 the zombie
only turns toward the target (face rate 3·dt, cap 6) and does not chase.
On acquisition: mode `chase`, `seen = [x, z, layer]`, `seenV = [vx, vz]`.

**Chase, per frame**:

- Same floor, distance < 7, `walkLine` clear → **direct steering** with
  target leading: lead time `min(0.6, dist/8) * (0.4 + zSight*0.5)`;
  accel K = 30, face rate 10, speed × 1.4 while bursting.
  **Lunge**: if `1.5 < dist < 4 + zAmbush*0.2`, no `burstCd`, and
  `rand < zBurst` (rolled per frame) → `burstT = 1` (1 s), `burstCd = 8`.
  If in 4 m and the roll fails, `burstCd = 2` anyway (whiff cooldown).
- Otherwise path via `goL(zGoal(target))`, repathing when `rp <= 0`.
  **Intercept**: with probability `zAmbush`, if another hunter is chasing
  the same target and is closer, aim instead at `target.pos + vel*1.6`
  (if that cell is free).

**Losing the target** (think tick, no spot):

- Target now on another floor, within 14, not out → `search` at
  `zGoal(target)`, `searchT = zSearch + 3`.
- Else if was chasing → `search` at the **predicted position**
  `seen + seenV * (zAmbush * 2.2)`, clamped to a free cell,
  `searchT = zSearch`.
- Else if `heard` is set → `search` at the heard point, `searchT = zSearch + 2`.
- Search movement is `followL` at chase speed × 0.8; path end or timer
  expiry → wander.

**Wander / guard** (path finished): first idle for
`(guard ? 2.5 : 0.6) + rand*zIdle` s (standing, occasional random yaw
twitches with prob dt*0.8). Next destination:

- With prob `zAmbush`: a **guard post** — if the exit gate is powering
  (`gateT != null`), exits exist, `zAmbush >= 0.5` and `rand < 0.5`: a free
  cell near `exits[0]` (x ± 5, z −5…−13). Else a random unfinished task
  point, offset 3 m along its facing ± jitter → mode `guard`.
- Else wander: with prob `0.3 + zAmbush*0.5`, a free cell within 18 of a
  random free runner (8 tries on the runner's layer); else `randSpot(0.5)`.

### 7.2 Human brain — `thinkHuman(ent, dt)` @1030864

Speeds: `Vh * hSpd * 0.95` fleeing and travelling (× boost 1.3), × 0.55 of
that roaming, × 0.9 going to a task. The decision block runs when
`ai.think <= 0` and re-arms to `0.4 + rand*0.4 + (1 − hSmart)*0.3`.

**Perception (every frame)**: nearest free, non-stunned hunter with
(same floor **and** distance < `hSee` **and** `navl.los`) **or** distance
< 4.5 (proximity, ignores LOS and floor). **No FOV check** — Stack A humans
are 360°-sighted, unlike Stack B.

**Reaction**: while a hunter is seen and the bot is not fleeing, `alertT`
accumulates dt; the hunter is ignored while `alertT < hReact` and distance
> 3.5. Item use on sight: if distance < 5.5 and `rand < hItem + 0.1` (per
frame, gated to once per 1.2 s) → `humanItems` (@1036323): distance < 3.2 →
first of stun/shield/decoy/warp; distance < 5 → first of
boost/stealth/trap/spring.

**Flee trigger**: distance < 10 (or < 9 / 7 when holding a task, the 7 only
when `hSmart == 0`) or already fleeing. Flee (re)planning happens on entry,
when `rp <= 0`, or when the path is exhausted:

- Sample `6 + hSmart*8` candidate points (6 / 10 / 14); the first 8 tries
  on the bot's own layer, later tries on random layers; `randomFree` each.
- Score = (min over hunters of dist-to-hunter, +14 if the hunter is on a
  different layer) + (candidate is on the far side of me from the nearest
  hunter ? +6 : −6) − `|distFromMe − 14| * 0.4` + `(rand − 0.5) * (1 − hSmart) * 10`.
- `goL` with an avoid list of hunter positions `[x, z, 7, layer]` **only
  if hSmart > 0** — easy humans path straight through danger.
- With prob `hDark`, if the nearest hunter is > 6 away, the bot switches
  its **flashlight off** for 3–6 s (halving zombie sight range, §7.1);
  the flashlight turns back on when the timer expires.
- Flee lasts `fleeT = 3 + rand*2` s minimum; it ends when the path finishes
  or (`fleeT` expired and nearest hunter > 12).

**Tasks**: claims are exclusive (a task claimed by another free runner is
excluded). Decision order in the think block:

1. Exits open → head to `exits[0]`. **But** if `hSmart >= 1`, ≥ 2 hunters
   are within 8 of the exit, `rem > 25` and `rand < 0.7` → roam instead
   (camped-exit avoidance; hard difficulty only).
2. Carrying < 3 items → nearest active item spawn within 9 (|Δy| < 1.5 to
   the item's shelf height) → `goItem`.
3. With prob `0.9 − (1 − hSmart)*0.15`: pick a task. Score =
   `tDist + dangerPenalty * hSmart + rand*(1 − hSmart)*12`, where
   `tDist = 2D dist + |Δy|*6` and dangerPenalty sums `(14 − dist)*3` over
   hunters within 14 of the task (|Δy| < 2.2). On easy (hSmart = 0) this
   degenerates to nearest task + noise up to 12. Claim it and `goTask`
   (approach offset 0.95 along task facing).
4. Else `roam` to `randSpot(0.7)`.

**Holding**: arrival within 1.8 m and |Δy| ≤ 1.2 (`startHoldL` @1035808)
starts the hold: `holdNeed = (8 + rand*4) * hHold / (engineer job ? Q.ENG_TASK : 1)`.
While holding the bot stands (anim `task`), faces the task (smart bots
occasionally look around: prob 0.02 per check → 0.8 s of yaw sweep), and
**emits noise radius 9 every 0.5 s** (§8). Completion → `taskDone`.

Infection jobs (`ixOn`) are handled by `ixCpu` between the flee block and
the holding block (§8.2) — fleeing always takes priority over job actions.

---

## 8. Infection mode specifics

### 8.1 Contact catch and conversion — `rulesInfect` @1036687, `bite` @1039550

There is no punch in infection. A free zombie catches a free,
non-invulnerable runner by **contact**: horizontal distance < 0.95 and
|Δy| < 1.6. Shield: consumed, runner invulnerable 2 s, zombie stunned 1.5 s.
Otherwise `bite`: runner `st = caught`, `caughtT = 1.5` (no rescue in
infection — the timer is a conversion fuse), items dropped, biter's
`catches++`, biter stunned 0.2 s and sent to wander. At 0 the runner
zombifies (`zombify`/`turnZombie` @1039550–1040189): back to `free`, stunned 2.5 s —
team → hunter, mesh swapped, `ai` reset to `{mode: wander, lp: null, think: 0.5}`.
Decoys popped by a zombie (distance < 1) stun it 1.6 s and reset it to
wander; traps stun 3 s. The gate-boot event writes `ai.heard` (exit point)
for **every** CPU zombie, pulling the horde to the gate.

### 8.2 Job AI — `ixCpu(ent, dt)` @774120 (called from `thinkHuman`)

Decision interval `ixT = 0.8 + rand*0.6` s; an active objective (`ixGo`)
has a 25 s (stations/kits) or 15 s (healing) timeout and is followed at
`4.8 * hSpd * 0.9`, repathing every 0.8 s for moving targets. In priority
order:

1. If the bot is part of an ongoing transfer (`ix.tr` lists it as giver or
   receiver) → stand still (anim `task` if giver).
2. **Guardian**: skill off cooldown and an ally within `Q.GUARD_R` has a
   hunter within 4 (|Δy| < 2) and is not already guarded → cast on ally.
3. **Scout**: `rand < dt*0.1` per frame → cast skill.
4. Active `ixGo`: travel; on arrival within `Q.KIT_R − 0.4` /
   `Q.ST_R − 0.4` / `Q.RS_R − 0.4` → fire `ixKit` / `ixAd` / `ixSt` / `ixRs`.
5. Self infected (`inf > 0`): if the shared antidote is available
   (`ad == 1`) → use it on self immediately; else travel to the nearest
   unused cure station (metric: 2D dist + |Δy|*6).
6. Infected ally within 16 not already being treated, and (antidote
   available or `kits > 0`), with prob `0.5 + hSmart*0.4` → go heal them.
7. `kits < Q.KIT_MAX`: nearest active kit pickup within 12 (same metric),
   with prob 0.6 → go fetch it.
8. Research station free: with prob 0.5 (researcher job) or 0.06 (others)
   → go use it.

(`Q.*` are the infection tuning constants; values are in
`data/q-constants.txt`.)

### 8.3 Hearing — `noiseL(x, y, z, radius)` @1033513

For every CPU hunter-team bot not in chase mode: horizontal distance <
radius and |Δy| < 5 → `ai.heard = [x, z, layer(y)]`. Sources: Stack A task
holds (radius 9, every 0.5 s), the gate-boot event (all zombies, §8.1),
decoy deployment (radius 12, via `noise` in the item code).

---

## 9. Treasure mode — `thinkTreasure(ent, dt)` @1087836

Used for all treasure-mode bots (both stacks route here). Speed
`Ud * loadMul * (boost ? 1.3 : 1) * tSpd`, where `loadMul` shrinks with
carried weight. Think interval `tThink[0] + rand*tThink[1]`.

- **Target selection** (per think tick): for each available treasure,
  skip if claimed by a closer CPU, "nob"-locked by me, in my skip map, or
  (flat stack) above y = 1.2. Score =
  `value / (dist + 6)^(1.15 + (1 − loadMul)*1.4) * (1 − min(0.5, weight*0.012*carryCount)) * (1 + (rand−0.5)*tNoise) * (current target ? 1.6 : 1)`.
- **Banking**: carrying and (carried value ≥ `tWant + rand*3000`, or
  `loadMul < 0.6`, or time is short — `rem < travelTimeToTruck + 10`, or no
  target, or best score < carriedValue*0.0009 while value > 1500) → mode
  `dep`, path to the nearest truck nozzle (metric: 2D dist + |Δy|*8);
  at the nozzle the bot stands and faces it (deposit).
- **Tackle**: per think tick, if `rand < tTackle`, not on tackle cooldown
  (6–12 s after an attempt) and `loadMul > 0.6`: candidates are rivals
  (non-teammates) carrying treasure worth ≥ 1200, within 5.5, no
  invulnerability/shield, not in my give-up map; the highest-value one
  with distance < 7, same floor and LOS becomes the target for 2.6 s.
  Execution is a direct chase with 0.25 s lead; within 2.6 m the bot
  **slide-tackles** (`startSlide`). One second later the result is checked:
  if the victim still carries ≥ the pre-tackle count, it's a fail; **2
  fails against the same rival → give up on them for 40 s**.
- **Dodge**: carrying, own value > 1500, `rand < tDodge` per frame: if a
  rival who is not slide-cooldowned is within 3.6 on my floor → one frame
  of full-speed accel directly away.
- **Items** (checked every 1–3 s; if `rand > tItem` the check is deferred
  a further 3 s): stun a rival within 6 carrying > 1500; boost while
  depositing with `loadMul < 0.75`; shield when own carried value > 4000;
  trap at a nozzle while carrying nothing; spring with prob 0.2.
- **Watchdogs**: if the distance to the current treasure (2D + |Δy|*3)
  fails to improve by 0.8 within 8 s, the treasure is skipped for 45 s.
  On the layered stack, an empty path for > 2 s in get/dep/roam triggers a
  1.8 s walk to `nearestFree`.

---

## 10. Noise / hearing summary

| event | stack | radius | effect |
|---|---|---|---|
| runner footsteps (speed > 2) | B | 4 (9 if speed > 4.5 or sliding) × sightMul | hunter `ai.heard` → investigate |
| task completed | B | 24 | `noise()` @1180569: hunters in radius, not chasing, set `heard` with prob `0.8 − dist/radius*0.4` |
| rescue progress quarter-step | B | 16 | same `noise()` |
| task hold in progress | A | 9, every 0.5 s | `noiseL` → zombie `heard` → search |
| decoy deployed | A/B | 12 | item code calls `noise`/`noiseL` |
| gate boot (exits powering) | A | ∞ (all CPU zombies) | `heard` = exit point |
| stun (EMP) fired | B | 20 | via `noise()` in `useItem` |

In Stack B, `noise()` skips hunters already in chase mode and applies the
probability falloff above; in Stack A, `noiseL` has no probability roll but
requires |Δy| < 5 and non-chase mode.

---

## 11. Honest gaps

- `hQuit` (dp table): no read site found in the decoded chunk — either dead
  or consumed in a part of the UI/lobby code not covered here. UNRESOLVED.
- `ai.coward`: written at init, never read in the chunk. Dead as far as the
  game chunk shows.
- Which maps carry `nav3` (and therefore use Stack A in escape/treasure
  modes) was not enumerated; the map definitions sit in the engine chunk.
  Stack selection logic itself is fully confirmed (§1).
- `pers`-bot simulation in online rooms: `botTick` @1559896 turned out to
  be lobby UI code (host adding CPU players), not match AI; how remote
  fake-player bots are driven in online matches was not traced here.
- Infection `Q.*` constants are referenced symbolically; their numeric
  values live in `data/q-constants.txt` (extracted earlier), not re-derived.
- The 04:09 cross-check: function names and structure match the 08:22
  decode (the earlier partial extracts in `data/code/` — ai-perception,
  reachmap-ai-nav-grid — are fragments of `canSee0` and the `kn` grid);
  no AI-logic differences between builds were found in the regions compared,
  consistent with the earlier finding that 0822 changed packaging, not logic.
