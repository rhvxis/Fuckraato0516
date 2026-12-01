# Actor system — how entities are built, judged and animated

## Two layers

Every participant is an **Ent** (game layer, main chunk) holding an engine
**Actor** in `ent.a` (the physics/animation body):

- **Ent**: `slot, name, team ('runner'|'hunter'), st (state), ctl, pl, ai{},
  fx{}, pers{}, items[], prize, catches, char/skin/pet, ping`
- **Actor (`ent.a`)**: `x, y, z, yaw, vx, vy, vz, ground, gy, grav, anim,
  speed, zombie, hover` + `pose()` — exactly the 11 movement fields the
  netcode replicates (see deep-dive).

## ctl — who controls the actor

`ent.ctl` is one of:

- **local** — the device's own player; identified by `ent.pl` being set.
  Reads input (keys/touch), camera follows this actor.
- **remote** — another human. Its actor is *not* simulated locally for
  decisions: state arrives over the net (`st` changes, positions), and local
  effects are suppressed for it (e.g. on catch, velocity is only zeroed when
  `ctl !== 'remote'` — the owner's client owns that).
- **cpu** — AI. Simulated **only by the host** (`this.auth`): non-host
  clients send requests (`req`/`doReq`, e.g. punch → `'pgo'`) and the host
  resolves them. When a cpu ent's `st` replicates in, its velocity is zeroed
  and its AI target cleared so it doesn't drift on stale state.

The match config carries a per-slot ctl table (`cfg.ctl[slot]`), and
interaction targeting double-checks `target.ctl === cfg.ctl[target.slot]`
before letting you act on an actor.

## Team / role判定

- At match setup each slot is dealt `team` from the match config
  (default 2 hunters / 6 runners); the player's own role is shown as
  あなたの役割 (runner/hunter). Spawn: runners from the map's `spawns[12]`,
  hunters from `hunterBox`.
- **Infection mode** overrides team dynamically: a bitten runner gets
  `a.zombie = true`, `team = 'hunter'`, `zt = now` (zombie time) — from then
  on every hunter check (`team==='hunter' && !a.zombie` for the *original*
  hunters' jump bonus, etc.) treats them as a hunter-class actor.
- Role skills (infection jobs, KeyR) hang off the actor's job assignment;
  CPU hunters additionally get a **personality** (`ent.pers`): `caution`
  scales detection ranges, `gutsy` changes chase commitment.

## CPU brain (`ent.ai`)

`mode` cycles `idle → wander → chase` (plus `holding` while working a
terminal/objective). Fields: `target` (claimed runner — claiming stops two
hunters chasing the same actor), `lp` (last known position), `path/route`
(from the `reachMap` nav grid), `claim`, `mem`, and `heard`: hunters react
to **noise** — a sound event at (x,z) is heard by free cpu hunters within a
radius and |Δy| < 5, setting `ai.heard = [x, z]` as an investigate point.

## State (`ent.st`)

`wait` (pre-release / in jail queue, with `releaseAt`) → `free` → `caught`
→ `jailed` → back to `free`; `escaped` at the exits. Full transitions and
timers are in `docs/combat-and-jail.md`.

## Animation判定 (`a.anim`)

No skeletal animation files exist — poses are **procedural**. `a.anim` is
one of a frozen enum:

`idle, run, jump, task, caught, sit, dance, wave, win, slide, flip, zip,
stun, punch, shoot, crouch`

chosen each tick by priority from actor state:

1. `stun` while `fx.stun > 0`
2. `caught` while `st === 'caught'/'jailed'`
3. `slide` while `slideT > 0`, `zip` on a zipline, `task` while holding an
   interaction, `punch` while `punchT > 0`, `shoot` while firing the
   mission gun
4. airborne: `flip` for the double-jump front flip, else `jump`
5. grounded: `run` above a speed threshold (blend speed normalized by 7),
   else `idle`; `hover` replaces locomotion in dive/vehicle mode

`pose()` then rotates the character rig's bones (the box-built characters in
the engine chunk carry `bone` indices) to match the named pose, with
`a.speed` driving stride phase. Pets/props use a separate mini-system in the
engine builder: `anim` types `jelly`, `bird`, `slime`, `shiba` with their
own bone setups.
