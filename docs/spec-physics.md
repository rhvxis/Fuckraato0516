# Neon Escape — Movement & Physics Specification

Extracted for a clean-room reimplementation. Every value below is quoted from
the game's own code; derived values are explicitly marked *(derived)*.
Nothing is guessed; anything not found is listed under **UNRESOLVED**.

## Sources and citation convention

- `MHM` = `src/js/chunk-MHM54P6O.js` (04:09 build, game logic), line numbers
  from the beautified working copy `spec-work/mhm0409.pretty.js`.
- `AMMP` = `src/js/chunk-AMMPKXSL.js` (04:09 build, engine/maps), lines from
  `spec-work/ammp0409.pretty.js`.
- `TNPEA` = `src/js/chunk-TNPEA43H.js` (shared chunk, actor class), lines from
  `spec-work/tnpea0409.pretty.js`.
- `INLINE` = `src/js/inline-script-0.js` (app shell: input, main loop, render).
- The 08:22 build (`build-0822/src/chunk-KXRN6QC6.dec.js`) was verified to
  carry the **identical constants block and jump code** — e.g. its constants
  declaration reads verbatim `var Kd=3.6,Gt=0x6,Gd=0.42,wn=6.3,Wd=0x4,l0=8.2,pa=11.6`
  and its double-jump is `(team==="hunter"&&!a["zombie"]?9.5:l0*(fx["spring"]>0?1.3:1))*0.92`.
  The 08:22 build is a packaging-only change; all values below apply to both.

The shared tuning block is declared at MHM:21181 and MHM:21249:

```
var Kd=3.6, Gt=6, Gd=0.42, wn=6.3, Wd=4, l0=8.2, pa=11.6        (MHM:21181)
ir=15, Ve=0.45, ya=1, ua=0.95, ma=1.05, h0=0.7, Sn=2, f0=0.55,
d0=8, p0 = n => n<=0 ? 0 : 1 + 0.75*(n-1)                        (MHM:21249)
```

(`Kd`=3.6 is a floor-height fallback for building rendering, `Wd`/`ua`/`ma`
have no movement use found; `pa` is the CPU-bot jump velocity, §13.)

---

## 1. Headline numbers

| Quantity | Runner | Hunter |
|---|---|---|
| Base ground speed | **6.0 m/s** (`Gt`) | **6.3 m/s** (`wn`) |
| Walk (Shift) | ×0.42 → 2.52 m/s | ×0.42 → 2.646 m/s |
| Boost item | ×1.3 → 7.8 m/s, 6 s | — (no boost item) |
| Dash (burst) | — | ×1.45 → 9.135 m/s, 1.3 s, CD 7 s |
| Crouch speed | ×0.32 of target | ×0.32 of target |
| Jump velocity | **8.2 m/s** (`l0`) | **10.5 m/s** |
| Double-jump velocity | 8.2 × 0.92 = **7.544 m/s** | 9.5 × 0.92 = **8.74 m/s** |
| Jump apex *(derived, v²/2g)* | 1.40 m | 2.30 m |
| Body radius | 0.32 m | 0.36 m |
| Body height | 1.5 m | 1.9 m |
| Gravity | 24 m/s² (both) | 24 m/s² |
| Step-up height | 0.45 m (both) | 0.45 m |

---

## 2. Simulation loop and integration model

- Main loop is `requestAnimationFrame`; during gameplay the frame rate is
  capped (`fpsCap`) and **dt is clamped to at most 0.05 s**:
  `X9 = Math.min(X9, 0.05)` (INLINE, app `loop`).
- Physics is **variable-step** (one step per rendered frame, dt as above).
  Inside the step, horizontal motion is sub-stepped so no sub-step moves
  more than 0.25 m (§8).
- Per-frame order for a locally simulated entity (MHM:25865 and surroundings):
  conveyors → movers (carry/shove) → `grav` set → `phys.move(a, dt)` →
  glass vault check → out-of-world reset → bounds clamp → pad bounce.
- Remote players are interpolated, not simulated (out of scope here).

## 3. Entity body (actor class `B0`, TNPEA:5937)

```js
this.r = kind==='hunter' ? 0.36 : 0.32;
this.h = kind==='hunter' ? 1.9  : 1.5;
this.step = 0.45;            // step-up height, both kinds
this.ground = true; this.gy = 0;
```

Height changes by state (assignments in MHM):

| State | h |
|---|---|
| standing | 1.9 hunter / 1.5 runner |
| sliding | 0.9 (`LV.h=0.9`, MHM:24018) |
| crouching | 1.05 (`Lm.h=1.05`, MHM:23128) |

## 4. Ground movement — target speed

The player controller (`controlPlayer`, MHM:23101–23145) builds a
camera-relative input vector from the input axes `mx, mz`. The input layer
normalizes the stick vector to magnitude ≤ 1
(`XX=hypot(x,z); XX>1 && (x/=XX, z/=XX)`, INLINE class `Bt`), so the input
magnitude `Lv ∈ [0,1]` and diagonal movement is **not** faster.

`Lk = held(ShiftLeft|ShiftRight) ? Gd : 1` with `Gd = 0.42` — Shift is a
**slow-walk** modifier, not a sprint (MHM:23101). There is no sprint and no
stamina pool anywhere in the controller; the HUD ring on the dash button is
the burst cooldown (§7).

Target horizontal speed `Lb` (MHM:23110 for runner, MHM:23120 for hunter):

```
runner: Lb = Gt * (fx.boost>0 ? 1.3 : 1) * Lv * Lk
             * (rule==='treasure' ? loadMul(ent)
              : rule==='infect'   ? 0.8 : 1)
hunter: Lb = (rule==='infect' ? 4.75 : wn)
             * (burstT>0 ? 1.45 : 1) * Lv * Lk
```

Consequences:

- Runner base **6.0 m/s**; boost item (duration `fx.boost = 6` s, MHM:23670)
  → **7.8 m/s**; infect-rule runner → 4.8 m/s.
- Hunter base **6.3 m/s**; infect-rule hunter → **4.75 m/s**
  (burst → 6.8875 m/s).
- Treasure rule carrying slowdown (`loadMul`, MHM:20032):
  `max(0.36, 1 − 0.024·(total carried weight) − 0.0035·(item count)²)`.
- A `sprint` boolean is recorded (`Lv*Lk > 0.8 && st==='free'`) but has no
  speed effect (animation/noise only).

Item-effect durations that touch movement (MHM:23670): boost 6 s,
stealth 7 s, shield 12 s, spring 10 s (see §5).

## 5. Acceleration model

All horizontal velocity shaping goes through one function (MHM:23657):

```js
accel(ent, tx, tz, dt, rate){
  let k = Math.min(1, rate * dt / 6);
  ent.vx += (tx - ent.vx) * k;
  ent.vz += (tz - ent.vz) * k;
}
```

i.e. exponential approach with time constant **τ = 6/rate seconds**
*(derived)*. Rates used by the player controller (MHM:23136–23142):

| Situation | rate | τ *(derived)* |
|---|---|---|
| ground, with input | 30 | 0.20 s |
| air, with input (air control) | 10 | 0.60 s |
| ground, no input (stop) | 30 | 0.20 s |
| air, no input (air drag) | 6 | 1.00 s |
| crouch, with input | 20 | 0.30 s |
| crouch, no input | 30 | 0.20 s |

Facing: while moving, yaw turns toward the move direction (or camera yaw in
first-person/aiming) with factor `min(1, dt*14)`; crouch `dt*10`; stationary
aiming `dt*16` (MHM:23136–23145).

## 6. Jumping

From MHM:23163 (verified verbatim in the 08:22 chunk):

```js
if (ground) jumps = 0;
if (jump pressed && slideT<=0) {
  if (ground) {
    vy = (team==='hunter' && !zombie) ? 10.5
       : l0 * (fx.spring>0 ? 1.45 : 1);          // l0 = 8.2
    ground = false; jumps = 1;
  } else if (jumps < 2) {
    vy = ((team==='hunter' && !zombie) ? 9.5
        : l0 * (fx.spring>0 ? 1.3 : 1)) * 0.92;
    jumps = 2; flipT = f0;                        // f0 = 0.55 s flip anim
  }
}
```

- Ground jump: runner **8.2 m/s**, hunter **10.5 m/s**. A zombie hunter uses
  the runner value (8.2).
- Spring item (`fx.spring`, 10 s): ground jump ×1.45 → runner 11.89 m/s;
  double jump ×1.3 before the 0.92 factor.
- Double jump: exactly one air jump; base 9.5 (hunter) / 8.2 (runner),
  then ×0.92 → **8.74 / 7.544 m/s**.
- Apex heights *(derived, v²/(2·24))*: runner 1.40 m, hunter 2.30 m;
  double-jump adds up to 1.19 m (runner) / 1.59 m (hunter) if fired at apex.
- Jump is blocked while sliding. Bounce pads and zipline exits set
  `jumps = 1` (one air jump remains).

## 7. Hunter burst (dash)

From MHM:23116: on KeyF / dash button, if `burstCd<=0` and state free:

```
burstT = 1.3 s;  burstCd = 7 s
```

While `burstT > 0` the hunter target speed is ×1.45 (§4). No initial
impulse — it is purely the speed multiplier through the normal accel
(rate 30), and no stamina resource exists.

## 8. Gravity, walls, ground — the `vn` physics class (MHM:17388+)

Solids are AABBs `[x0,y0,z0,x1,y1,z1]` in a spatial hash with **cell = 4 m**.
`phys.move(ent, dt)` (MHM:17448–17510):

**Horizontal.** Sub-steps `n = max(1, ceil(|v_xz|·dt / 0.25))`; per sub-step
`x += vx·dt/n; z += vz·dt/n`, then 2 relaxation passes of circle-vs-AABB
push-out against nearby solids. A solid is skipped if its top
`<= ent.y + ent.step` (0.45 — you step onto it) or its bottom
`>= ent.y + ent.h` (it is above your head). Push-out is positional only
(radial from the closest point, or min-axis when the centre is inside);
**velocity is not projected or zeroed by walls** — wall sliding emerges
from the positional correction. Glass solids set `ent.hitG` instead of
blocking (they break, §12).

**Vertical.**

```js
vy -= (ent.grav || 24) * dt;              // gravity 24 m/s²
newY = y + vy * dt;
groundH = max top of solids with top <= y + step + 0.01
          (footprint shrunk to r*0.75);
ceil    = min bottom of solids with bottom >= y + h*0.5;
if (newY + h > ceil && vy > 0) { newY = ceil - h; vy = 0; }
if (newY <= groundH) { newY = groundH; if (vy<0) vy = 0; ground = true; }
else ground = (newY - groundH < 0.04 && vy <= 0);   // 0.04 m ground snap
ent.gy = groundH; ent.y = newY;
```

- **No terminal velocity** — `vy` integrates without a clamp in `move`.
- **No fall damage** and no landing penalty: landing only zeroes `vy`
  (a land sound plays if air time > 0.25 s, MHM:28674).
- The entity step sets `ent.grav = diveIn ? 0 : 24` each frame (MHM:25865);
  24 is the only gravity value used for actors.
- Out-of-world: `y < -5` → `y = 1, vy = 0` (MHM:25872). Map bounds are
  then clamped by `keepIn` (MHM:29411): circular maps clamp
  `|(x,z)| <= circ - r`; square maps clamp to `±(half - 0.6)` adjusted
  by `r` as written in the code.

## 9. Player-vs-player collision

Soft push-out **between same-team players only** (MHM:25880–25900): if
horizontal distance < r1+r2 and |Δy| < 1.4, each movable side is moved by
half the overlap. Opposite-team players pass through each other (catching
is done by the punch action, not contact).

## 10. Slide and crouch

**Slide trigger** (MHM:23128): C / Ctrl / slide button while grounded,
not crouching, horizontal speed **> 2.5 m/s**, and `slideCd <= 0`.

**startSlide** (MHM:24010):

```js
scale = max(|v_xz|, Gt) * 1.5 / |v_xz|;   // entry speed = max(speed, 6)*1.5
slideV = v_xz * scale;                     // direction = current velocity
slideT = h0;                               // h0 = 0.7 s duration
h = 0.9; yaw = atan2(vx, vz);
```

Entry speed: **9.0 m/s** from a normal runner run, 9.45 hunter,
11.7 from boost, 13.7 from burst *(derived from the formula)*.

**slideStep** (MHM:24022): each frame velocity is *set* (no steering) to
`slideV * (1 - 0.2 * progress)`, progress = 1 − slideT/0.7 — i.e. a mild
linear decay to **80%** of entry speed over the 0.7 s slide
(distance ≈ 5.7 m at minimum entry speed, *derived*).
On exit: `h` restored, **`slideCd = Sn = 2` s**.

If the slide ends under a low ceiling (`blockedAbove`), it degrades into a
crawl: `slideT` is topped up to 0.08 s repeatedly, velocity toward the
slide start direction at 2.4 m/s (stored `slideV` = dir × 3.0); if crawling
makes < 0.3 m progress in 0.6 s windows for > 2.5 s total, the player is
teleported back to the slide start (+0.05 y) and the slide ends
(MHM:24033–24041).

**Crouch** (MHM:23128): same keys held while speed ≤ 2.5 m/s →
`h = 1.05`, target speed ×0.32 (§4), accel rate 20. Crouch ends when the
key is released, airborne, sliding, ziplining, riding, or not free.

## 11. Bounce pads

Map data `pads: [x, z, radius, y, vy]` (AMMP map definitions, e.g.
AMMP:15194, AMMP:27250). Observed values: radius 0.95–1.1, **vy = 15.5**
(one pad 17). Trigger (`padBounce`, MHM:26070): while grounded,
`|ent.y − pad.y| <= 0.2` and horizontal distance <= radius:

```js
vy = pad.vy * (fx.spring>0 ? 1.15 : 1);  ground = false;  jumps = 1;
```

Apex at vy 15.5: 5.0 m *(derived)*.

## 12. Glass vault

While airborne and moving into a glass panel (MHM:22719): if the panel is
0.2–1.1 m ahead, lateral offset within `w/2 − 0.1`, approach speed toward
the panel > 1.2 m/s, and the sill is 0.3–4.4 m above the feet, the glass
breaks and the player vaults:

```js
vy = sqrt(48 * (sillHeight + 0.25));   // = sqrt(2*g*(h+0.25)) with g=24
vx = -nx * 2.4; vz = -nz * 2.4;        // n = panel outward normal
vaultT = t + 0.8;                       // 0.8 s re-vault lockout
```

## 13. Ziplines, lifts, movers, conveyors

**Zipline** (`zipStart`/`zipStep`, MHM:27071–27120; constant `ir = 15`):

- Boarding (context action): endpoint within 1.5 m horizontally and
  |y − endpoint ground| < 1.6.
- Lift phase: the rider is raised to the cable with ease-out
  `1 − (1−lift)²`; lift duration
  `0.4 + max(0, cableHeightAtFarEnd − ground − 6) * 0.08` s.
- Travel: **`t += dir * 15 * dt / length` → 15 m/s** along the cable;
  rider hangs below the cable by 2.35 m (hunter) / 1.95 m (runner);
  reported velocity = dir × 15, `vy = 0`, `ground = false`.
- Exit (end of cable, or jump pressed once `lift >= 1` to drop):
  if the landing ground height > 1 → exit velocity dir × 2.5, `vy = 1`;
  else dir × 7, `vy = 2`. `jumps = 1` either way.

**Lifts (elevators)** (`liftGo`, MHM:26828): travel time
`= |Δy| / 2.4 + 0.4` s → **vertical speed 2.4 m/s** plus 0.4 s overhead;
doors stay open 5.5 s; departure delay 1.3 s when called from another
floor, 0.3 s otherwise.

**Moving platforms** (`movers`, MHM:25840): a grounded player standing on
a mover's top (|y − top| < 0.08, within the box + 0.2 m margin) is carried
by `vel * dt`. A mover that hits a player from the side shoves them to
the box edge with `vz = ±5, vy = 5` and applies `stun >= 0.6` s.

**Conveyor belts** (`world.convs = [x0,z0,x1,z1, vx, vz, y0, y1]`,
MHM:25830): if `vy < 0.8` and the player is inside the rect with
y within [y0−0.5, y1+0.5], position += belt velocity × dt.

**Riding another player** exists (`ride` state; jump or action after
0.4 s to dismount, MHM:23155) — the carrier's physics govern; no separate
constants found.

## 14. Teleports

- **Warp item** (`warpStart`, MHM:26087): 0.75 s channel with horizontal
  velocity forced to 0, grants `fx.inv >= 1.9` s, then teleports.
- **Door warp / lobby return pads**: cooldown `wfz = t + 3` s, velocity
  zeroed during the transition (MHM:27434, MHM:25865).
- Zipline and warp movement are exempt from the host's movement checks by
  design (teleport grace) — see the anti-cheat notes elsewhere.

## 15. Hunter release timing

Hunters spawn in state `wait` and become `free` when `t >= releaseAt`
(MHM:23012), where `releaseAt` comes from the start-config roster field
`rel`. In the live-captured match (room 81149) the two hunters had
`rel = 10` and `rel = 11.5` — i.e. release at 10.0 s with a 1.5 s stagger
per hunter slot (values as observed on the wire; the generating
expression was not located — see UNRESOLVED). A separate freeze effect
(the freeze item) sets `freezeT = 12` s, during which hunters cannot act
(MHM:28306). Mid-match spawns use `releaseAt = t + 2.2` (MHM:28113).

## 16. CPU bot movement (same physics, different tuning)

Bots use the same `accel`/`phys.move` but their own target speeds:

- Hunter bot chase: `wn * [0.9, 0.95, 1][difficulty]` = 5.67 / 5.985 /
  6.3 m/s, accel rate `[12, 15, 17][difficulty]` (MHM:25583).
- Runner bot: flee target `Gt * 0.8`, other movement `Gt * 0.7`,
  wander `Gt * 0.42` = 2.52 m/s, accel rate 18 (MHM:25629–25655).
- Bot jump velocity `pa = 11.6` (MHM:21181); wall-hop `pa * 0.82`
  (MHM:25112), chase hop over a target `pa * 0.7` (MHM:25585).
- Bots slide under the same conditions as players (speed > 3 and
  cooldown ready, with a probability gate, MHM:24276/24294).
- Zombie bots: accel rate 30, random burst `burstT = 1, burstCd = 8`
  (MHM:18542).

## 17. Lobby dive (peripheral)

The lobby sky-dive sets `grav = 0` and eases `vy` toward a terminal
**−17 m/s** (phase 1, rate 2.2/s) or **−48 m/s** (phase 2, rate 2/s);
phase-2 horizontal drift is clamped to radius 2.4 m (`diveFall`,
MHM:27312).

## 18. Camera

**Projection** (engine `Xt` class, AMMP:6273, AMMP:6547): the app sets
gameplay FOV every frame to **`fov = 1.15 + fovAdd + warpOffset` rad**
(INLINE, render loop) = **65.9°** base. Engine default (menus) is
1.05 rad; spectator/relay rendering uses 0.95 rad. Far plane defaults to
**260** (`this.far || 260`). Boost FOV kick: while the boost item is
active and speed > 3, `fovAdd` targets **+0.16 rad**, easing in at
6/s and out at 3/s (MHM:28919).

**Third person** (`camStep`, MHM:28873–28875):

- Aim/target height above feet: **1.35 runner / 1.75 hunter**.
- Desired distance: **4.4 runner / 5.2 hunter**, ×0.62 while aiming.
- Shoulder offset: 0.45 (0.8 while aiming); camera raised +0.25.
- Collision: a physics ray from the target to the desired position
  clamps the distance fraction to `max(0.12, rayT − 0.06)`; the smoothed
  distance factor eases toward the clamp at **30/s when shrinking,
  4/s when growing**. (The factor is stored as `camD`, initialised to
  4.6 at match start and immediately pulled into [0.12, 0.94].)
- Spawn pitch `cp = −0.18` rad (MHM:21601).
- Mouse look: yaw `−0.0055 rad/px`, pitch `−0.004 rad/px` (× user
  sensitivity), pitch clamped to **[−1, 1.3]** rad in third person
  (MHM:22953).

**First person** (MHM:28879–28881): blend factor `fpK` eases at 4.5/s
(smoothstepped). Eye = feet + **1.5 runner / 1.95 hunter**, −0.7 while
sliding, 0.16 m forward. When the third-person distance factor drops
below 0.35 the player actor is flagged `camNear` (own model hidden).

## 19. UNRESOLVED

- **Near clip plane**: the projection call passes `this.near`, which is
  never assigned a numeric literal in the engine chunk; the default
  inside the projection helper was not isolated.
- **Hunter `rel` generator**: live values are 10 + 1.5·(hunter index),
  but the expression that computes `rel` when the host builds the start
  config was not found in the game chunk (searched `rel` literals,
  bracket assignments, and the room/start code paths).
- **`Wd = 4` and `ua = 0.95`, `ma = 1.05`** (MHM:21181/21249): declared in
  the tuning blocks; no movement-related use was found (possibly
  animation or removed features).
- **Crawl stored velocity**: `slideV` is stored as dir × 3.0 while the
  immediate velocity is set to dir × 2.4 (MHM:24037) — reported as
  written; the discrepancy is in the original code.
- Water/pool behaviour: maps define `pools`, but no swim movement code
  was found in the game chunk (no `swim` symbol); pools appear to be
  visual/ambient only.
