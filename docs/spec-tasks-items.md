# Neon Escape — Task System & Item Effects: Exact Tables

Sources (primary, line-addressable 04:09 deobfuscation):
- `MHM` = `src/js/chunk-MHM54P6O.js`
- `AMMP` = `src/js/chunk-AMMPKXSL.js` (minigame implementations + item name table)

Cross-check (08:22 build): `build-0822/src/chunk-KXRN6QC6.dec.js` is string-table
packed, so most logic numbers are not directly greppable there. Spot checks that
DID verify: `freezeT = 0xc` (12 s) in the 0822 missionObj (dec offset ≈1,292,504);
mission scheduler (`mSched`) and the genTerms seeded RNG constant `1831565813`
present. Minigame `L()` triples in 0822 AMMP: **UNRESOLVED by direct grep**
(packed); no contradicting evidence found. All numbers below are from the 04:09
sources unless noted.

---

## 1. TASKS

### 1.1 Framework (escape rule)

| Fact | Value | Citation |
|---|---|---|
| Objective object | Terminals (端末）. Interact radius 1.9 m horizontal, \|Δy\| < 1.4 m | MHM:10518 |
| Busy rule | A second runner within 2.3 m of the terminal who is animating `task` (or a CPU claiming it) makes it "使用中" (busy); only one worker per terminal | MHM:10541 (`taskBusy`) |
| Terminal count (dynamic maps, `dynTerm`) | `min(18, need + 3)` generated per match | MHM:9667 |
| Need (tasks required to power the gate) | Custom room: `taskN` clamped 3–15, default 10; non-custom also 10. Training: 4. Fixed-terminal (non-dynTerm) maps: 5 | MHM:9664, MHM:9674 |
| Gate sequence (escape) | Exits open when `done >= need` **and** remaining time ≤ total × 0.5 (in training: immediately on completion). If tasks finish early, the game announces the gate will open at half-time | MHM:12268–12275 (`rules`) |
| Gate sequence (infect) | When all 4 panels are done: 45 s gate boot → exits open; exits also auto-open at remaining ≤ 60 s (not in training) | MHM:8468–8470 (`rulesInfect`) |
| Escape bonus | Escaping adds `remaining × rate × 0.6` to prize | MHM:8461 |
| Prize accrual (context) | Free runners gain `rate = 100` yen/sec passively; tasks add **no direct prize** | MHM:9651, MHM:10349 |
| Completion effect | `done[i]=true`, completer's `tasks++`, noise radius 24 m at the terminal (audible to hunters/CPU) | MHM:12544 (`taskDone`) |
| Host validation | `rq 'task'` accepted only if the runner is < 3 m from the terminal and `st==='free'` | MHM:10586 |
| Difficulty (`taskLv`) | 1 = かんたん, 2 = ふつう (default), 3 = むずかしい; custom rooms only, clamped 1–3; forced 1 in tutorial/training and in the infect rule | MHM:9674, MHM:10432 |
| Kind assignment | Host start payload `tk` is a 20-entry list built by repeatedly shuffling all 13 kind ids, so any kind can appear on any terminal. Fallback (no valid `tk`): kinds cycle `wires, numbers, timing` by terminal index mod 3 | MHM:9624 (B2 construction), MHM:9674 |
| Abandoning | Closing a minigame (× button / tapping outside / being caught) = failure, no partial progress saved for humans; terminal stays incomplete and reusable. No cooldown | AMMP `lg.start/finish/close`; MHM:9889 |
| CPU runners (for reference) | CPUs don't play minigames: they hold for `9 + rand×5 + (1−skill)×5` s, progress (`tprog`) is kept if interrupted | MHM:10959, MHM:11535 |

### 1.2 Terminal placement (`genTerms`, MHM:10084)

Seeded RNG (mulberry-style, constant `1831565813`), seed = match seed `ts`
(same on all clients → identical placement).

- Candidates must be on nav-reachable cells (flood fill from spawns), unblocked,
  with free space at 8 probe offsets (0.8–1.1 m), ≥ 2.6 m headroom, no solid
  intersecting a 1.6 m box above, and a facing direction (cardinal) with
  > 1.8 m clearance in front.
- Exclusion radii: jail 7 m, hunter box 8 m, exits 9 m, rescue panels 6 m,
  jump pads 3.5 m, mission spots 4.5 m, spawns 2.5 m; also excluded inside
  `noTerm` rectangles and mover (vehicle/elevator) footprints (+1.4 m margin).
- Minimum spacing between terminals: starts at 18 m, relaxed ×0.85 every
  500 failed tries, floor 6 m; spacing ignored if \|Δy\| ≥ 2.
- Upper floors: up to `round(count × 0.25)` terminals inside multi-floor
  buildings with interiors; rooftops: up to `min(2, round(count × 0.12))`
  near zip-line endpoints higher than 2 m.
- Up to 6,000 ground tries. If generation yields fewer than `need`, the map's
  built-in fixed `terminals` are used instead (MHM:9668).
- Non-dynamic maps use their fixed `terminals` arrays as-is.

### 1.3 The 13 minigame kinds

All implemented in `AMMP` (`class lg`, methods at lines 5236–5450).
`L(a,b,c)` selects by taskLv 1/2/3. Win delay = the ms argument of `win()`
before the completion callback fires. A minigame can be failed/abandoned
freely (no lockout) unless stated.

| # | id | 名前 | Mechanic | Lv1 | Lv2 | Lv3 | Extra rules | Citation (AMMP) |
|---|---|---|---|---|---|---|---|---|
| 1 | wires | 配線 | Tap a left node, then the right node of the same color; pairs in any order | 5 colors | 6 colors | 7 colors | Lv3 only: a wrong match resets ALL completed pairs. Win delay 200 ms | 5236 |
| 2 | numbers | 数字 | Tap numbered buttons in ascending order 1→N | N=9 | N=12 | N=16 | Lv≥2: a mistake resets progress to 1. Win delay 150 ms | 5255 |
| 3 | timing | タイミング | Cursor ping-pongs; press STOP inside the green zone, P times | P=4, speed ×0.95 | P=4, speed ×1.05 | P=5, speed ×1.2 | Zone width = 0.2/speed of the bar; hit tolerance ±0.04 beyond zone edges; zone re-randomizes after each hit; a miss decrements progress by 1 (min 0); cursor accelerates +25 % per success. Win delay 150 ms | 5268 |
| 4 | simon | 記憶 | Watch a color sequence flash, repeat it | length 4, flash 600 ms | length 5, flash 560 ms | length 5, flash 520 ms | Wrong tap replays the whole sequence. Win delay 200 ms | 5297 |
| 5 | code | 暗号 | Enter the digit code on a keypad. **The code is displayed on screen as a hint (`CODE: xxxxx`)** — it is a transcription task, not a memory task | 5 digits | 6 digits | 6 digits | Wrong digit clears the whole entry. Win delay 200 ms | 5313 |
| 6 | mash | 連打 | Mash PUSH to fill a gauge against decay | +0.100/tap, decay 0.15/s (≈10 taps net) | +0.085/tap, decay 0.18/s | +0.075/tap, decay 0.21/s | Gauge clamps 0–1. Win delay 150 ms | 5330 |
| 7 | dial | 周波数 | Drag sliders so every dial is within tolerance of its hidden target (targets uniform 15–84 on a 0–100 scale) | 3 dials, tol ±2.5 | 4 dials, tol ±2.0 | 4 dials, tol ±1.5 | All dials green simultaneously = win. Win delay 300 ms | 5343 |
| 8 | match | ペア | Memory pairs: flip 2 cards, match identical marks | 4 pairs | 5 pairs | 5 pairs | Mismatched pair flips back after 750/700/650 ms (by lv). Win delay 250 ms | 5358 |
| 9 | sort | 並べ替え | Tap bars from shortest to tallest | 6 bars | 7 bars | 8 bars | Any wrong tap resets ALL progress. Win delay 200 ms | 5372 |
| 10 | calc | 計算 | Answer arithmetic questions, 4 choices (correct ± up to 4 as distractors) | 4 questions; operands: a = 30 + rand×25, b = 3 + rand×25 | 5 questions; a = 40 + rand×45, b = 3 + rand×40 | 6 questions; a = 50 + rand×60, b = 3 + rand×45; also 35 % chance of × (a = 3 + rand×10, b = 3 + rand×7) | Operators +/− (and × at Lv3). Wrong answer: no progress loss, just an error buzz. Win delay 150 ms | 5385 |
| 11 | colors | 色 | Stroop test: tap the button matching the **ink color**, not the word | 5 rounds | 5 rounds | 5 rounds + answer buttons shuffled | Ink always differs from the word. Win delay 150 ms | 5402 |
| 12 | aim | ねらい撃ち | Tap a target that teleports around the panel | 7 hits, lifetime 1100 ms | 9 hits, 1000 ms | 11 hits, 900 ms | Lifetime shrinks 70 ms per hit, floor 450 ms; tapping the background = error buzz only. Win delay 150 ms | 5420 |
| 13 | arrows | 矢印 | Enter a shown arrow sequence on a 4-way pad | length 7 | length 9 | length 11 | Wrong input resets progress to 0. Win delay 200 ms | 5436 |

Defined but **never invoked** in the 04:09 game code (UNRESOLVED — possibly
dead code or a tutorial-only path not found): `lockpick` — a `timing` variant
with 4 successes, speed ×1.35, zone 0.22, titled 牢屋のロックを解除 (AMMP:5288).
No caller was found in MHM; jail escape is by rescue panel / rescue card only.

### 1.4 Rescue (a task-adjacent hold objective)

| Fact | Value | Citation |
|---|---|---|
| Where | Rescue panels (green) next to the jail; usable when ≥1 runner is jailed; interact radius 1.9 m (context), host counts holders within 2.4 m | MHM:10518 (context), MHM:12515 (`rescueTick`) |
| Progress rate | `p0(n)/8` per second, n = total holders across all panels, `p0(n) = 1 + 0.75×(n−1)`: 1 holder = 8.0 s, 2 = 4.57 s, 3 = 3.2 s, 4 = 2.46 s | MHM:9536 (`p0`, `d0=8`), MHM:12515 |
| Sharing/decay | Progress is a single shared value mirrored to every panel; decays at 0.12/s while nobody holds | MHM:12515 |
| Effect | Frees the longest-jailed runner (earliest `jailT`); every holder gets `rescues++`. Freed runner gets 4 s invulnerability | MHM:12534 (`rescueOne`), MHM:12505 |
| Noise | 16 m noise at the panel on every quarter of progress | MHM:12515 |
| Rescue card | Alternative: using a rescue card (from the `card` mission) frees 1 chosen jailed teammate instantly, `rescues++` for the user | MHM:12709 (`useCard`) |

### 1.5 Infect rule terminals （配電盤）

- Same terminal objects; `need = min(4, terminal count)`; completing all 4
  starts the same 45 s gate-boot, then exits open (MHM:9674, MHM:8468).
- Humans play the same minigames but always at taskLv 1 (MHM:10432).
- CPU humans hold instead: `holdNeed = (8 + rand×4) × hHold`, divided by
  `Q.ENG_TASK = 1.15` for the engineer job (MHM:8429; Q table in
  `data/q-constants.txt`).

### 1.6 Missions (mid-match events)

Definitions: runner-side `Ks` (MHM, also in `data/missions.txt`), hunter-side
counter-objectives `we` (MHM:9537).

#### Scheduling (host start-config generator, MHM:9618)

- At most **one** mission per match; only in the escape rule, never in
  training, and only if match length ≥ 160 s.
- Trigger: fires when remaining time drops to
  `at = time − 40 − rand × max(0, time − 150)` (remaining-seconds). For a
  300 s match: fires between 190 s and 40 s elapsed. (Live-capture check:
  300 s match, `at: 173` remaining — inside the predicted range.)
- Kind: uniform random from `block, gold, freeze, card`; `card` is excluded
  (pool of 3) if the map's jail y ≤ −10.
- Objective spots come from the map's `missions` spot list, shuffled,
  excluding spots within (jail radius‖3)+3 m of the jail and within 6 m of
  the hunter box.
  - `block`: runner objectives = spots[0], spots[1]; hunter objective = first
    spot from index order [3,0,1,2] not used by the runners.
  - `gold` / `freeze`: runner objective = spots[2] (or last); hunter
    objective selected the same way.
  - `card`: objectives are generated at trigger time (see below); hunter
    objective = spots[3 mod n], else a random low (floor y < 0.3) item spot
    > 18 m from the jail.
- In solo/training, missions can be triggered manually from a list of the
  same 4 kinds (`soloMissions`, MHM:12652).

#### Per-kind table

Runner-side interaction: hold E for **2 s** within 1.9 m (host validates
< 3 m), one objective at a time, `rq 'mobj'` (MHM:10518 context, MHM:10590).
Hunter-side counter-objective (`rq 'mh'`, host validates < 3 m, hunter,
`st==='free'`): hold **3 s** for freeze/card, **1.5 s** for block/gold
(MHM:10499). For freeze/card the hunter objective is locked for the first
**20 s** of the mission (`mhWait`, MHM:12666).

| Kind | Timer | Runner objective(s) | Runner success effect | Hunter counter effect | Timeout effect |
|---|---|---|---|---|---|
| block | 60 s | Release 2 lock terminals （解除） | Mission ends; the +2 hunters are prevented | Activating the release switch adds **+1 hunter immediately** (pod spawn, release delay 2.4 s); mission continues | **+2 hunters** added at pod spots (not in training) |
| gold | 45 s | Collect 1 gold chip （回収） | **Every runner** (incl. already-escaped, added to `final`) gains `rate × 40` = **+4,000 yen** prize | Activating the radar tower: `hRadar = 15` — for 15 s hunters see all runners (no distance/LOS culling in the host stream) | Nothing (mission just ends) |
| freeze | 60 s | Activate 1 stop device （起動） | `freezeT = 12`: **all hunters frozen 12 s** (cannot move or punch) | Sabotage: all runner objectives marked done, mission ends with no freeze | Nothing |
| card | 60 s | Shoot down floating capsules with the gun (see below); pick up the dropped rescue card | Card holder gains `card +1` (usable later to free 1 jailed teammate instantly) | Activating the recovery device (after the 20 s lock) marks all capsules done and ends the mission; a hunter touching the dropped card (within 1.3 m) also collects/destroys it | Nothing; an unclaimed dropped card is removed |

Citations: timers & objectives MHM:12558–12646 (`missions`), effects
MHM:12743 (`missionObj`), MHM:12720 (`hunterObj`), MHM:12714 (`endMission`).

Card-mission details (MHM:12558):
- 10 capsules placed via the item-spot generator, pairwise ≥ 7 m apart
  (up to 600 tries; mission aborts if fewer than 3 can be placed), floating
  at item height + `xa` (capsule hover offset; exact value UNRESOLVED —
  `xa` is defined in the engine chunk, not traced here).
- Exactly 1 of the 10 contains the rescue card (uniform random).
- Shooting: the runner's gun has cooldown `gunCd = tp` (value of `tp`
  UNRESOLVED — defined outside the traced code); a shot hits a capsule if
  it is within 45 m of the camera ray / 42 m of the shooter, within the aim
  cone, and ray visibility > 0.97 (MHM:12672 `shoot`). Host validates
  `rq 'shoot'`: runner, `st==='free'`, target within 45 m (MHM:10590).
- Breaking the card capsule drops the card at ground level; first runner
  within 1.3 m (\|Δy\| < 1.6) picks it up → mission success.

---

## 2. ITEMS

### 2.1 Scope note

`data/items.tsv` (123 entries) is the **cosmetic** catalog (accessories,
skins, emotes, gacha/pass rewards) — none of those have in-match mechanics.
The mechanically distinct usable items are the 9 field items defined in the
`Js` table (MHM:9504–9536). Their ids, in table order (this order is the
snapshot packing order, `te = Object.keys(Js)`, MHM:9536):

`boost, stealth, radar, stun, shield, warp, spring, decoy, trap`

### 2.2 Acquisition & inventory

| Fact | Value | Citation |
|---|---|---|
| Field pool | Fixed pool of item slots per map: `min(itemN ‖ 7, spots)` placed at match start from the map's item spots; initial types cycle through a shuffled `itemSet ‖ all 9 types` | MHM:9618 (start-config `fx`) |
| Respawn | A picked-up slot respawns after a shared item clock reaches 12 s (one spawn per 12 s max); if no valid spot is found the clock retries from 9 s (≈3 s later). Respawn type = uniform random from `itemSet ‖ all 9` | MHM:10277 (`itemDue`), MHM:8475 (`itemTick`) |
| Respawn spot rules | Reachable & unblocked; ≥ 4 m from previously used spots, ≥ 5 m from jail/hunter box/exits, ≥ 6 m from other active items, ≥ 2.4 m from terminals, outside `noTerm` zones; up to 300 tries | MHM:10262 (`randItemSpot`) |
| Pickup | Walk-over: within 1.2 m horizontal, \|Δy + 0.8 − itemY\| < 1.5, `st==='free'`, inventory < 3. **Both teams** can pick up and use every item | MHM:8477 |
| Inventory | Max **3** items; snapshot packing supports exactly 3 | MHM:9536 (`Yd`), MHM:8477 |
| Use | Consumed on use (single-use), except EMP's delayed blast (below). After any use the local client locks further use for 0.8 s (`useLock`) | MHM:10645 (`useItem`), MHM:10555 |
| Host validation | `rq 'use'` → host applies the same `useItem`; item effects are host-authoritative in online play | MHM:10555, MHM:10640 |

### 2.3 Per-item effects

Base move speed for scale: ground speed constant `Gt = 6` m/s (MHM:9502);
jump velocity runner 8.2 (`l0`), hunter 10.5 (MHM:10412).

| Item | 名前 | Effect (exact) | Duration | Citation |
|---|---|---|---|---|
| boost | ブースト | Own move speed × 1.3 (applies to ground movement, CPU flee/chase speed, and treasure-mode speed) | 6 s (`fx.boost = 6`) | MHM:10645; speed use MHM:10387, 10948 |
| stealth | ステルス | Invisible to CPU vision (`canSee0` returns false while active) and rendered near-invisible to other players (alpha ≈ 0.2, self 0.45); also excluded from flashlight reveal while active. It does **not** grant punch immunity — a hunter who connects a punch by position still catches | 7 s (`fx.stealth = 7`) | MHM:10645, MHM:10691 (`canSee0`), MHM:12913 |
| radar | レーダー | The **user** sees all opponents: sets user `revT = t + 10.5`; while a viewer's `revT` is active, the host's per-peer stream applies **no distance/LOS culling** (normally: < 25 m always sent, 25–90 m only with LOS and \|Δy\| < 6, > 90 m hidden) | 10.5 s (client-side optimistic display uses 10 s) | MHM:10645, MHM:13291 (`hideFrom`), MHM:13186 |
| stun | EMP | Two-phase: use consumes the item and arms a blast at **+0.5 s** (`empQ`), fx `empArm`. At detonation, every free hunter within **7.5 m** (3D) gets `fx.stun = 3.5` s; noise radius 20 m. In treasure rule instead: every other free entity within 7.5 m is stunned 1.6 s and drops 2 treasures; shielded entities are excluded in treasure mode only | fuse 0.5 s; stun 3.5 s (escape/infect), 1.6 s (treasure) | MHM:10660, MHM:10333 (empQ processing), MHM:10668 |
| shield | シールド | While active, the next punch that would catch the holder instead: shield consumed, holder gains 2 s invulnerability, **the attacking hunter is stunned 1.5 s** | 12 s window (`fx.shield = 12`) or until it blocks one catch | MHM:10645, MHM:10590 (punch resolution), MHM:9936 (fx) |
| warp | ワープ | 0.75 s channel (`warpT`), invulnerability raised to ≥ 1.9 s during the warp; teleports to the map spawn point that maximizes the distance to the nearest hunter (score = min(hunter distance, 40) + rand×6 − 20 if that spawn is < 10 m from current position); +1 s invulnerability after arrival | channel 0.75 s | MHM:11740 (`warpStart`), MHM:11787 (`warp`) |
| spring | ハイジャンプ | Jump velocity × 1.45 (ground jump), × 1.3 (double jump), × 1.15 (jump pads) | 10 s (`fx.spring = 10`) | MHM:10645, MHM:10412, MHM:11735 |
| decoy | デコイ | Spawns a fake runner at the user's position/yaw that runs straight forward at `Gt × 0.95` ≈ 5.7 m/s, turning randomly when blocked; CPU hunters target it. Lifetime **6 s**, then it vanishes. If a hunter touches it (< 1 m, \|Δy\| < 1.7): it pops and that hunter is stunned **1.6 s**. Noise radius 12 m on spawn | 6 s | MHM:10648, MHM:11802 (`addDecoy`), MHM:11816 (`decoyStep`), MHM:8451 |
| trap | トラップ | Places a trap at the user's feet (ground y). Lifetime **30 s**. Trigger: a hunter within 0.95 m horizontal and \|Δy\| < 1.2 → that hunter `fx.stun = 3` s, trap consumed | 30 s; stun 3 s | MHM:10654, MHM:9954 (fx trap, `t: 30`), MHM:8454 / 12242 |

### 2.4 Hunter vs runner differences

- The item set is **identical for both teams**; pickup and use have no
  team gate (MHM:8477, MHM:10645). Effects that target "hunters"
  (EMP, trap) therefore only make sense for runners, and a hunter holding
  a trap/EMP gains nothing from the anti-hunter effect — EMP used by a
  hunter would still stun *other* free hunters within 7.5 m (the target
  filter is `this.hunters()`, which includes teammates; there is no
  friendly-fire exclusion in the escape branch). This is as-coded, not a
  misread: MHM:10668.
- Hunter-only ability (not an item): **Scan** (Q key) — sets the hunter's
  `revT = t + 4.7` (same reveal mechanic as radar), host cooldown **21 s**
  (MHM:10582). The local client displays scan duration 4.5 s and cooldown
  22 s (MHM:9884) — a client/host discrepancy worth preserving in a
  reimplementation.
- CPU item use is heuristic-driven (MHM:10994, 8440): e.g. a CPU runner
  uses EMP when a hunter is < 6 m, stealth at 3.5–11 m while being
  approached, warp < 4.5 m, shield < 6 m, trap at 2.5–8 m, etc. CPU
  hunters prefer defensive items (stun/shield/decoy/warp at < 3.2 m,
  boost/stealth/trap/spring at < 5 m). These are AI policies, not item
  properties.

### 2.5 UNRESOLVED

- Capsule hover offset `xa` (card mission capsule height) — constant lives
  in the engine chunk; not traced in this pass.
- Gun cooldown constant `tp` for capsule shooting.
- 0822 minigame `L()` triples and item durations: packed string table
  prevented direct grep verification; the 04:09 values are assumed current
  (0822 spot checks that were possible — freeze 12 s, mission scheduler,
  genTerms RNG — matched).
- Whether `radar`'s reveal also feeds the minimap UI directly (the stream
  culling removal in `hideFrom` is verified; UI-side marker logic was not
  separately traced).
