# Command vocabulary, key code, offsets

## rq kinds — the host-resolved command set (`Cc`, 19 kinds)

A non-host client may only ask the host to resolve these (whitelist at
original offset **0x22406** in chunk-MHM54P6O.js; flood threshold `wf=15`
at **0x22536**):

| Kind | Action |
|---|---|
| `task` | Complete a terminal task |
| `rescue` | Rescue a jailed runner |
| `call` | Call / summon (elevator, vehicle) |
| `mobj` | Operate a mission object |
| `use` | Use an item |
| `lock` | Lock / hold interaction |
| `punch` | Hunter punch |
| `shoot` | Fire the mission gun |
| `card` | Use a card item |
| `pgo` | Punch animation/effect relay |
| `ixKit` | Interact: medical kit |
| `ixSt` | Interact: start |
| `ixRs` | Interact: rescue point |
| `ixAd` | Interact: admin/device object |
| `ixStop` | Interact: stop/cancel |
| `ixSk` | Interact: skill object |
| `scan` | Hunter scan (reveal runner positions) |
| `lift` | Ride a lift |
| `ride` | Ride a vehicle/zipline |

Other instruction names seen at call sites: `rstop` (ride stop), `mh`
(mission hit), `glass` (break glass).

## Key functions — code excerpts in `data/code/`

Verbatim deobfuscated bodies, with locations in the **original** file:

| Function | Original offset (MHM) | Deobfuscated line | File |
|---|---|---|---|
| `rqOk` (anti-cheat gate) | 0x308c5 | 2913 | data/code/rqok-sus-anti-cheat-gate.js |
| `sus` (suspicion tally) | 0x31c0a | 2925 | data/code/sus-tally.js |
| `cpuPunch` (hit test) | 0xd613c | 12279 | data/code/cpupunch-punch-hit-test.js |
| `catchR` (catch resolution) | 0xbfdee | 12294 | data/code/catchr-catch-resolution.js |
| `phys.move` (physics) | (phys object) | 7797 | data/code/phys-move-entity-physics.js |
| `applySnap` (state application) | 0xe6103 | 13308 | data/code/applysnap-state-application.js |
| `reachMap` (AI nav grid) | 0xb7c85 | 10241 | data/code/reachmap-ai-nav-grid.js |
| `gachaPool` | 0x75e93 | 6310 | data/code/gachapool-gacha-pools.js |

The full offset table (now 120+ entries) is `data/offsets.tsv`.
