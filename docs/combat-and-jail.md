# HP, catch判定, jail, colliders

## There is no HP

Players have no health value anywhere in the client. Damage is a **binary
state machine** on each runner:

`free → caught → jailed → (wait → free) | escaped`

(plus `zombie` in infection mode). One clean hit captures; the only "health-
like" mechanics are invincibility timers (`fx.inv`) and the hunter's stun.

## Catch判定 — the hunter punch (`cpuPunch`, main chunk ~line 12280)

Constants (frozen block, ~line 9536): `ma = 1.05`, `ua = 0.95`, `Ve = 0.45`
(punch duration s), `ya = 1` (punch cooldown s).

A CPU hunter punches when a target passes **all** of these:

1. Target state is `free` and `fx.inv <= 0` (not invincible).
2. Vertical gap `|target.y − hunter.y| ≤ 1.4`.
3. **Predicted** distance with a 0.2 s lead — target position + velocity×0.2
   vs hunter position + velocity×0.12 — is `< ma + ua*0.85 ≈ 1.86 m`.
4. Line of sight: `nav.los(hunter.x, hunter.z, target.x, target.z)` is clear.
5. Probability gate by difficulty: punch rate `[5, 10, 24][diff]` per second
   (`Math.random() > rate*dt` skips) — on hard, CPU hunters punch almost
   whenever in range; on easy, ~5 chances/s.

The punch itself: `punchT = 0.45`, the hit lands at `punchHit = 0.15` s,
during which the hunter keeps yawing to track the aim target (`punchAim`).
A landed punch calls `catchR`:

- Runner: `st = 'caught'`, `caughtT = 1.6` s, items dropped, velocity zeroed.
- Hunter: `catches++`, AI returns to idle. After landing a bite (zombie),
  the attacker is stunned `fx.stun = 2` s; a normal catch resolution is at
  `catchR` (~line 12295). A `dbg('god')` debug flag makes a player
  uncatchable.

Defenses:

- **Shield item**: consumes the shield, grants the runner `fx.inv = 2` s and
  stuns the attacker `fx.stun = 1.5` s.
- **Invincibility windows**: spawn 1.5 s, after rescue 4 s, item use 1 s,
  shield break 2 s.

Zombie bite (infection): same shape, `caughtT = 1.5` s, then `zombify()`
turns the runner (their own spawn protection `fx.inv = 1.5` applies on turn).

## Jail

- Each map has `jail: {x, z, r (≈3), y}`; a jail is active only when
  `jail.y > -10` (buried jails are disabled). Treasure-hunt and infection
  modes strip the jail (and rescue points) from the map at match start.
- When `caughtT` expires the runner is moved: `st = 'jailed'`, `jailT = now`,
  AI/path state cleared.
- Release paths: a **release timer** (`st = 'wait'`, `releaseAt` — when
  `t >= releaseAt` the runner returns to `free` with a release effect), or a
  teammate using a rescue point/machine, which teleports the runner out
  (`tp()` to above the rescue point) with `st = 'free'` and `fx.inv = 4` s.
- Mission/item placement avoids the jail: spawn points within `jail.r + 3`
  or within 6 of the hunter box are filtered out at match setup.

## Colliders

- **Entity body**: a vertical cylinder — circle radius `ent.r` in the XZ
  plane, height `ent.h` (hunter 1.9 / runner 1.5), step-up height `ent.step`.
  The physics body is the entity's `a` object (x/y/z/yaw/vx/vy/vz/ground/gy/
  grav/anim — the same 11 fields the netcode replicates).
- **Map solids**: AABBs `[x0, y0, z0, x1, y1, z1]` registered by the map
  builders via `solid(...)` in the engine chunk; indoor zones and gates are
  boxes too.
- **`phys.near(x, z, r, out)`**: gathers candidate solids around a point
  (query radius + 0.5 margin) — the broadphase for both movement and rays.
- **`phys.move(ent, dt)`**: circle-vs-AABB minimum-penetration push-out,
  then gravity, ground/ceiling resolution (see `docs/functions.md`).
- **`phys.ray` / `nav.los`**: line-of-sight over the same solids, with a
  height **layer** parameter (`navl.layer(y)`) so multi-floor maps test the
  right floor. AI vision adds a facing cone: a target behind the hunter
  (cos of angle < −0.2) is unseen beyond 7 m.
- **AI navigation grid** (`reachMap`): the map's `lim` (default 57) squared
  grid with per-cell costs — jail 7, hunter box 8, exits 9, rescue points 6,
  pads — used for CPU pathing around the colliders.
