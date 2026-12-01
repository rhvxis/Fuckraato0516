# Snapshot format — complete semantics

The snapshot is the host's low-frequency **authoritative state channel**.
It contains **no entity positions** — positions travel only in the binary
netBin stream (`hostOut`/`encode(3, …)`). Everything here is game state:
timer, tasks, items on the ground, per-entity status, and the
rule-specific blocks (mission, rescue, treasure, infection).

## Locations

| Role | 04:09 build | 08:22 build |
|---|---|---|
| Writer `snapshot()` | `src/js/chunk-MHM54P6O.js:13299-13307` | `build-0822/src/chunk-KXRN6QC6.dec.js` char offset 1328461 |
| Reader `applySnap()` | `src/js/chunk-MHM54P6O.js:13308-13336` | same file, char offset 1329632 |
| Cadence (host tick) | `chunk-MHM54P6O.js:13171` (`netOut`) | identical expression |
| Transport `send()` | `chunk-MHM54P6O.js:2956-2972` | — |
| RTDB receive | `chunk-MHM54P6O.js:2862-2865` | — |
| Treasure writer/reader `snapX`/`applyX` | `chunk-MHM54P6O.js:9140-9155` | identical |
| Infection writer/reader `snapInf`/`applyInf` | `chunk-MHM54P6O.js:4462-4491` | identical |

The 08:22 writer, reader, `snapX`, `snapInf` and the cadence expression
were diffed against 04:09 and are **semantically identical** (only hex
literals / bracket notation differ).

## Cadence and transport

- Generated **only in host mode**: in `netOut(dt)`,
  `snapT -= dt; if (snapT <= 0) { snapT = 1; net.send(snapshot()) }`
  (`chunk-MHM54P6O.js:13171`). Nominal **1 Hz**; the timer is reset to
  exactly 1 (not accumulated), so the real rate is ≤1 Hz under load.
  Live check (room 81149): 300 snapshots / 342 s ≈ 0.88 Hz.
- **Full state every time.** No deltas, no partial updates, in either
  transport:
  - WebRTC: the whole object is `JSON.stringify`d and sent via the hub
    to every linked peer (`send()`, :2960-2968).
  - RTDB relay (only when `needRelay()` — at least one peer is not
    P2P-linked): `set(rooms/<code>/snap, JSON.parse(JSON.stringify(snap)))`
    — a whole-node **replace**, not `update()` (:2968).
- Reception:
  - P2P copy arrives as a room message `{t:'snap', …}`; the game applies
    it in `onNet` **only if `!this.auth`** (a client, never the
    authority) (:13339).
  - RTDB `onValue(rooms/<code>/snap)` is ignored when the receiver is
    the host, and ignored when a P2P link to the host already exists
    (`hub.linked(host)`) — no double application (:2862-2865).
- **RTDB serialization caveat (wire form only):** Firebase drops `null`,
  `undefined`, and empty arrays/objects. So on the RTDB wire, `mi:null`
  and an empty `gb` simply vanish, and empty `rp`/`rn` arrays vanish.
  Over P2P the full JSON (including `mi:null`) is delivered. A
  reimplementation reading RTDB must treat *absent* as *null/empty*,
  exactly as `applySnap` does (`LO.mi` falsy → mission cleared;
  `(LO.done||[])`, `(LO.it||[])`, `(LO.e||[])` guards).

## Top-level fields (base object, all rules)

Writer expression at `chunk-MHM54P6O.js:13302-13305`.

| Key | Type | Writer semantics | Reader (`applySnap`) semantics |
|---|---|---|---|
| `t` | string | Constant `'snap'`. | Dispatch only (`onNet` checks `LO.t==='snap'`). |
| `rem` | number | Match time remaining, seconds, rounded to 0.1 (`Math.round(rem*10)/10`). | `this.rem = LO.rem` — verbatim overwrite, no monotonic guard. |
| `done` | number[] (0/1) | Per-**terminal** task-completion flags: `this.done.map(Number)`. Length = number of terminals on the map (`this.done` is built from `map.terminals`, :9674) — *not* the number of tasks required to open the exit. Live: 13 entries on port (13 terminals) with `taskN=10`. | For each provided index: `this.done[i] = !!v`. Indices beyond the array are untouched. |
| `gb` | number[] \| absent | Broken-glass panel ids: `[...this.glassBroken]` (a Set, cumulative — only ever grows). Ids are 1-based indices into `world.glass` (glassVault calls `glassHit(ent, index+1)`, :10223; `glassInit` :10202). **Omitted (`undefined`) when the set is empty.** | If present: `glassBreak(id, true)` for every id (idempotent forced break, visual + state). |
| `ex` | 0/1 | `+this.exitsOpen` — whether the exits are open. | One-way latch: `if (LO.ex && !this.exitsOpen) exitsOpen = true`. A snapshot can never close the exits. |
| `fz` | number | Hunter freeze timer, seconds, rounded to 0.1 (`freezeT`). Set to **12** when the freeze device （停止装置） fires (`chunk-MHM54P6O.js:12752`); counts down to 0. | `this.freezeT = LO.fz` — verbatim overwrite. |
| `mi` | object \| null | Active mission, see below. `null` when no mission is running. | See below. |
| `it` | array | Ground-item states, see below. Always present (may be `[]`). | Wholesale replacement of the item list. |
| `rp` | number[] | Rescue progress per rescue point, rounded to 0.01. See "Rescue" below. | See below (anti-regression rule). |
| `rn` | number[] | Rescuers-present count per rescue point, verbatim copy (`slice()`). | Verbatim per-index copy. |
| `e` | array | Per-entity state, indexed by slot. See below. | See below. |
| `tr`, `cs` | array | **Treasure rule only** (spread of `snapX()`, `{}` otherwise). See below. | `applyX()`. |
| `ix` | object | **Infection rule only** (spread of `snapInf()` when `ixOn`; `{}` otherwise). See below. | `applyInf()`. |

### `mi` — mission object

Writer (`:13302-13303`): built from `this.mission` when one is active.

| Key | Semantics |
|---|---|
| `k` | Mission kind: `'block'` \| `'gold'` \| `'freeze'` \| `'card'` (title/desc tables `Ks` for runners, `we` for hunters). |
| `t` | Seconds **remaining** (integer, `Math.round`). The host decrements it (`mission.t -= dt`, :12611) and fails the mission at `t <= 0`. Initial values: block 60, gold 45, freeze 60, card 60 (:12584, :12596-12598). |
| `T` | Total duration; set equal to the initial `t` at mission creation (`mission.T = mission.t`, :12605). |
| `o` | Runner-side objectives: array of `[x, z, done01, y]` — `x`/`z` raw floats, `done` coerced to 0/1, `y` height or 0. |
| `c` | Rescue-card world position `[x, y, z]` while the dropped card is live (`card.on`), else `null`. Card mission only. |
| `h` | Hunter-side objective `[x, z, done01]` — note: **no `y`** (ground-projected). `null` when the mission has no hunter objective. |

Reader (`:13310-13321`):

- If the mission kind changed (or none was active), the local mission
  object is rebuilt with titles/descriptions from the `Ks`/`we` tables
  and the HUD is refreshed. `t` and `T` are overwritten on **every**
  snapshot regardless.
- `o` entries become `{x, z, done:!!v, y: v[3]||0, col: Qd[k]}`
  (`Qd[k]` = per-kind objective colour).
- `c` present: if no card is currently shown, spawn it as
  `{x, y, z, y0: y + xa, t0: t - 2, on: true}` (`xa` = card bobbing
  base offset constant). `c` absent while kind is `'card'` and the
  local card has been shown for >2 s (`t - card.t0 > 2`): `card.on=false`
  (the 2 s grace absorbs spawn timing differences).
- `h` becomes `{x, z, done:!!v, col: ar}` or `null`.
- `mi` absent/null: local mission is cleared (`mission = null`, HUD
  cleared, `card.on = false`).

### `it` — ground items

Each entry (`:13304`):

```
[ x, z, typeIndex, on01, yOff ]
```

- `x`, `z`: raw (unrounded) world coordinates of the item spawn point.
- `typeIndex`: index into the item-type table `te` (= `Object.keys(Js)`,
  the item definition table; writer uses `te.indexOf(item.type)`).
- `on01`: `+item.on` — 1 while the item is present/available on the
  ground, 0 once taken or consumed.
- `yOff`: `Math.round((item.y - 0.8) * 100) / 100` — world height minus
  the 0.8 m base offset, 2-decimal precision.

Reader (`:13331-13333`) **replaces the whole array**:
`{x: v[0], z: v[1], y: (v[4]||0) + 0.8, type: te[v[2]], on: !!v[3]}`.

### Rescue: `rp` / `rn`

Both arrays are indexed by **rescue point** (`map.rescue`); length =
number of rescue points on the map (both initialised from
`map.rescue.map(() => 0)`, :9692).

- `rn[i]` = number of free runners currently working rescue point `i`
  (host recomputes `rn[LJ] = LC.length` each tick, :12519). Copied
  verbatim by the reader.
- `rp[i]` = rescue progress 0…1. Host model (:12520-12536): there is a
  **single shared progress value** — the host computes
  `LF = max(rp)` and writes it back into *every* `rp[i]`
  (`for i: rp[i] = LF`). It grows at
  `p0(totalRescuers) / d0` per second with `p0(n) = 1 + 0.75·(n−1)`
  and `d0 = 8` (constants at :9527), decays at 0.12/s when nobody is
  rescuing, and at `LF >= 1` fires `rescueOne()` (frees the
  longest-jailed runner) and resets to 0. Client-side prediction caps
  the displayed progress at 0.98 (:10426).
- Reader anti-regression (`:13325-13330`): if the local player is
  currently holding a rescue action (`this.hold && hold.rescue !== undefined`)
  and the incoming value is > 0, the client keeps
  `max(incoming, local rp[i] − 0.15)` instead of the raw value (so its
  own in-progress bar never jumps backwards); otherwise verbatim.

Live note: in the room-81149 capture (port map) `rp`/`rn` never appear —
consistent with both arrays being empty for that map (no `map.rescue`
points; RTDB drops empty arrays). The jail on port works through the
card/pods mechanics instead. (Inference from absence, flagged as such.)

### `e` — per-entity state (8 fields, by slot)

Writer (`:13304`): `this.ents.map(ent => […])`, array position = slot.

| Idx | Writer | Meaning | Reader semantics (`:13334-13335`) |
|---|---|---|---|
| 0 | `ent.st` | State string, copied verbatim. Values used by the game: `'wait'` (pre-release / lobby hold), `'free'`, `'caught'`, `'jailed'`, `'escaped'`, `'out'`. | `ent.st = v` verbatim. |
| 1 | `Math.round(ent.prize)` | **Prize （賞金） accumulator**, integer yen. This is the monotonically increasing counter observed live (CPU runner: 2 → 102 → 15,019 mid-match; final result prize 30,001). Not a timer. | `ent.prize = v` verbatim. |
| 2 | `Xd(ent.items)` | Carried inventory, packed (below). | `ent.items = Yd(v)` — **except** for the local player while `useLock > 0` (item-use in progress), whose inventory is not overwritten. |
| 3 | bitmask of `ent.fx` timers | bit0 (1) stealth>0 · bit1 (2) invincible>0 · bit2 (4) stun>0 · bit3 (8) boost>0 · bit4 (16) shield>0. **Only "active now" is sent — durations are never transmitted.** | Reader synthesises a **0.6 s floor**: remote ents — stealth = bit0?0.6:0, boost = bit3?0.6:0 (hard set). All ents — inv = bit1 ? max(cur, 0.6) : 0; shield = bit4 ? max(cur‖0, 0.6) : 0. Stun = bit2 ? max(cur, 0.6) : (local player ? 0 : keep current). |
| 4 | `ent.catches` | Catch count (hunters). | Verbatim. |
| 5 | `ent.picked ? 1 : 0` | "Has picked up an item" flag. | Set-only: if 1, `ent.picked = true`; a 0 never clears it. |
| 6 | `ent.zombie ? 1 : 0` | Zombie-turned flag (infection). | If 1 and not already zombie: `turnZombie(ent)` (team→hunter, zombie avatar/AI, `zt = t`). See UNRESOLVED note below. |
| 7 | `ent.card ‖ 0` | **Number of rescue cards held** (incremented on card pickup :12623, decremented on use :12711). | `ent.card = v ‖ 0` verbatim. |

Inventory packing `Xd`/`Yd` (`:9525-9538`): base-16 positional packing,
`Xd(items) = Σ (te.indexOf(item) + 1) · 16^position`, position = inventory
index (0-based). `te` has at most 15 types (enforced: `if (te.length >= 16) throw`, `$n = 16`). `Yd` decodes **at most 3 items** and stops at a
zero digit or end of value; digit 0 = empty slot terminator.

## Treasure rule additions (`snapX`, :9140-9155)

Spread into the snapshot only when `rule === 'treasure'`.

- `tr[]` — every treasure: `[kind, on01, x, y, z, si]` — `kind` is the
  treasure-type key (string, into the `treK` table), `on` 1 while on the
  ground, coordinates rounded to 0.01, `si` = spawn-spot index.
  Reader (`applyX`) rebuilds the list but preserves local bookkeeping
  (`pend`, `nob`, `nobT`, `born`) for entries whose kind and x are
  unchanged.
- `cs[slot]` — `[score, carried, tackles, …carry]` — banked score,
  carried value (`ent.carried`), tackle count, then the list of carried
  treasure kind keys. Reader assigns score/carried/tackles verbatim,
  filters `carry` to known kinds, and recomputes
  `carryW = round((1 − loadMul(ent)) / 0.64 · 30)` locally (weight is
  never transmitted).

## Infection rule additions (`snapInf`/`applyInf`, :4462-4491)

Spread in only when `ixOn` (`rule === 'infect' && !training`).
Rounding helpers: `LV = round to 0.1`, `LM = round to 0.01`.
The block is a single key `ix` with:

| Key | Semantics |
|---|---|
| `ix.e[slot]` | `[inf, immT, kits, skCd, guardT, ixw]` — infection level (0…~100; set to `Q.START` on a bite, grows `Q.RATE`/s on free runners, :4458, :4223), immunity timer s, carried medkit count (integer), job-skill cooldown s, guardian shield timer s, `ixw` = highest infection-warning stage already announced (threshold table `Q.WARN`; :4264, :4405). All timers rounded to 0.1, `kits`/`ixw` integers. Reader assigns all six verbatim. |
| `ix.st` | Cure stations: `[x, z, y, uses]` — coordinates 0.01 precision, `uses` = remaining uses (integer). Reader rebuilds `{x, z, y, uses}`. |
| `ix.kp` | Medkit spawn points: `[x, z, y, on]` — coordinates 0.01; `on` passed through **unmodified** by both writer and reader (reader adds a local `t: 0`). See UNRESOLVED. |
| `ix.rs` | Antiviral research point `[x, z, y]` (0.01) or `null`. |
| `ix.rp` | Research progress, 0.1 precision, range 0…`Q.RS_T`. On completion the host sets `ad = 1` (:4255). Not to be confused with base `rp` (rescue). |
| `ix.ad` | Antiviral state: 0 = not ready, 1 = completed/available, 2 = used (set when a cure via the antiviral lands, :4353, :4420). |
| `ix.tr` | In-progress cure/research actions: `[id, k, h, r, si, t, need, sp, p0, p1, p2, p3]` — `id` from the `ixSeq` counter; `k` ∈ `'st'` (station cure) / `'kit'` / `'ad'` / `'rs'` (research); `h` = helper entity slot, `r` = recipient entity slot; `si` = station/point index; `t` = elapsed progress (0.1); `need` = required duration; `sp` = speed multiplier; `p` = `[helper.x, helper.z, recipient.x, recipient.z]` captured at action start (:4323), each rounded to 0.01. Reader rebuilds objects and re-derives `ctl` from the *current* `ents[h].ctl` / `ents[r].ctl` (control ownership is not transmitted). |
| `ix.sq` | `ixSeq` — monotonic action-id counter. Reader: `ixSeq = max(ixSeq, sq ‖ 0)`. |

Note: in infection mode clients also **locally extrapolate** between
snapshots (`tickInfLocal`, :4457-4461: infection growth, immunity /
cooldown / guard timers, station/research progress for non-authority
clients). The snapshot is the correction source, not the only driver —
a reimplementation that only applies snapshots at 1 Hz will drift from
the reference client's HUD values between ticks.

## What a snapshot never contains

- Entity positions / velocities / yaw (binary netBin stream only).
- Chat, emotes, votes, roster changes (room `m` channel / `players`).
- Player identity data (name/char/skin live in `rooms/<code>/players`
  and the `start` payload, not in snapshots).
- Effect *durations* (only the active-now bitmask, idx 3 above).

## UNRESOLVED / caveats

1. **`e[6]` writer source**: `snapshot()` reads `ent.zombie`, but no
   assignment to an entity-level `zombie` property exists anywhere in
   the game chunk of either build — `turnZombie()` and entity
   construction set only `ent.a.zombie` (the avatar flag, :8496, :9653).
   As far as the shipped code shows, a stock host therefore always sends
   0 here, and zombie turns actually propagate via the `fx 'zomb'`
   event. The reader-side handling (above) is real and implemented.
   Flagged, not guessed.
2. **`ix.kp[].on` type**: passed through writer and reader without
   coercion; its concrete type (0/1 vs boolean) is whatever the
   infection init placed there — not pinned down in this pass.
3. **`rp`/`rn` on port**: their absence in the live capture is
   *consistent with* an empty `map.rescue` for that map, but the map
   definition itself was not re-opened for this document.
