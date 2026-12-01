# Reimplementation spec — Neon Escape

This document indexes the specification set at a precision intended to
make an independent, wire-compatible reimplementation of the Neon Escape
client possible: same physics, same netcode, same game logic, same maps.
Everything is derived from the two shipped builds (1.0.1+202612010409 and
1.0.1+202612010822, logic-identical) and verified against a full live
match capture (wire-capture-3.md).

## The set

| Area | Document | Contents |
|---|---|---|
| Movement & physics | spec-physics.md | Base speeds (runner 6.0 / hunter 6.3 m/s), the exponential accel model, slide/crouch, jump & double jump, step-up 0.45 m, the `vn.move` collision solver, pads/ziplines/lifts/movers, camera model |
| Netcode | spec-netcode.md | Binary stream frame `[kind][count][12B records]` (slot, x/y/z i16 ÷400, yaw u8, anim u8, vx/vz i8, flags u8), send gating, host 10 Hz delta broadcast, anti-wallhack culling, hub WebRTC star (channels "u"/"r", signaling format), route decision, all 19 rq kinds with verbatim payloads, `m` envelopes |
| Snapshots | spec-snapshot.md | The 1 Hz full-state object: every top-level key, `e[slot]` all 8 fields (state, prize, packed inventory, fx bitmask, catches, picked, zombie, rescue cards), `it[]`, missions `mi`, rescue `rp`/`rn`, infection `ix`, treasure `tr`/`cs` |
| Tasks & items | spec-tasks-items.md | All 13 minigame kinds with per-level parameters, terminal generation (seeded, exclusion radii), rescue progress model, the one-mission-per-match scheduler and all 4 mission kinds, all 9 mechanical items with exact magnitudes/durations/cooldowns |
| CPU AI | spec-cpu-ai.md | Both AI stacks (layered A* `Mn` for nav3 maps, flat A* `kn` otherwise), perception models, hunter chase/stamina/vertical pursuit, runner flee planning, infection job AI, treasure AI, every difficulty parameter traced to its read site |
| Maps | ../data/maps/ | All 14 maps as JSON: runtime collider AABBs (28,058 total, harvested by executing the game's own `build()` functions), spawns, hunter box, jail, rescue points, exits, ziplines, terminals, mission spots, item points, pads, bounds; INDEX.md documents the encoding and per-map counts |
| Wire reality check | wire-capture-3.md | The live capture all formats were verified against (2,776 frames, one full match) |
| Game systems | complete-systems.md, rewards-and-requests.md, combat-and-jail.md | Modes, economy and reward formulas, gacha, battle pass, seasons, combat/jail state machine, host validation (doReq / mvCheck) |
| Accounts & backend | admin-surface.md, wire-capture-2.md, pipeline-and-protocol.md | Auth/account model, RTDB layout and measured rules, the `/api/*` surface and its Origin gate, staff roles |
| Anti-cheat | anti-cheat.md, anti-cheat-2.md | rqOk gate, mvCheck movement validation, sus taxonomy, witness system |
| Validation | validation-1211.md | Proof by construction on build 1211: a from-spec client and host interoperating with the real client in both directions; the frame layout confirmed against a live client; a server-side regression that breaks private-room match start (atomic start update poisoned by the lobby delete) |
| Vulnerability sweep | vulnerability-sweep.md (+ vuln-economy.md / vuln-multiplayer.md / vuln-api.md) | Dedicated security pass: save forgery, ranking poisoning, local gacha, forged match end, buyable host succession, client-side economy caps, and the /api gate stack under ~50 safe probes |
| Vulnerability sweep 2 | vulnerability-sweep-2.md (+ vuln-social.md) | Account & social surface: the account code is a plaintext Firebase password keyed by the public friend code, deletion without re-auth, resettable device-ban id (1211 correction), client-written friend consent, presence exposure |
| Build 1349 diff | build-1349-diff.md | Build 1.0.1+202612011349 vs 1211: the private-room start regression is fixed (lobby delete split out of the atomic start update); no vulnerability-sweep finding was addressed; everything else is obfuscator cosmetics |
| Vulnerability sweep 3 | vulnerability-sweep-3.md (+ vuln-client.md) | Client attack surface: the m-message `from` field is self-asserted, so every host-only message kind is spoofable (forged snap/toasts/teleports/phantom hunters, block-list bypass); WebRTC sig churn; parser throw sites; and the negatives — XSS fully escaped, no prototype pollution, no deep links |
| Vulnerability sweep 4 | vulnerability-sweep-4.md (+ vuln-lifecycle.md) | Room lifecycle & remainder: "private" rooms enumerable over the 90k code space with full roster read; client-delegated room cleanup; honest-client-only version gate (0822 still plays); App Check fail-open; /api/dr/rib is a localStorage bearer secret; modes and satellite chunks clean |
| Result packet anatomy | result-packet-anatomy.md | Field-by-field provenance of everything filed at match end: the API packet carries no economy numbers ({team, st} only), rewards are decoupled from reporting, sus.speed is mislabeled, the mvCheck rollback counter is consecutive, host migration silently truncates report coverage |
| RTDB rules model | rtdb-rules-model.md | The server rules reconstructed from ~50 client write shapes + 12 measured behaviors: lobby rule provably identity-blind/existence-only, mkRoom coupled to the rlim write, save/rank findings rules-independent, sweep() cleanup the most destructive favored-open variant, and a flip table for every rules-dependent finding |

## Corrections folded into this set

- The relay frame has **no trailing byte**: it is `[kind][count][records]`;
  the last record's flags byte was misread as a trailer in the first
  capture write-up (fixed in wire-capture-3.md).
- `wit.mv` is **not** a dead field: non-host clients increment it when the
  host's stream implies >16 m/s movement (fixed in anti-cheat-2.md).
- `rescue`/`call`/`lock` are whitelisted in the rq gate but have no send
  site and no host handler in 0822; rescue actually flows through the
  position stream's flags bit1. Conversely `glass`/`mh`/`rstop` are sent
  via `req()` but are not whitelisted — from remote clients they always
  draw `badrq` and only work host-locally.
- In escape mode, exits open only when tasks are complete **and**
  remaining time is at most half the match length.
- Tasks give no direct prize; runner prize is survival time (100 yen/s).

## Known open items (marked UNRESOLVED in their documents)

Near clip plane literal; the expression generating hunter release times;
capsule hover offset and gun cooldown constants in the packed 0822 table;
which shipped maps carry `nav3` (the CPU spec's stack selector);
infect/treasure collider deltas per map (counts and hashes published,
full alternate sets not dumped); a handful of map-data tail fields
(zips `ha`/`hb`, pads elements 3–4, mover periods).
