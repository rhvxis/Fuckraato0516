# Wire capture 3 — a full live match, end to end (2026-12-01)

Method: a protocol-level probe client (raw RTDB WebSocket, anonymous guest
account, `tools/wire/probe4.js`) joined a private room as a real player,
alongside the room host and one CPU. The probe has no WebRTC stack, so the
game's designed Firebase-relay fallback served it — which is exactly the
traffic this capture records. Three matches were needed: the first was
lost to a VM replacement mid-match, the second produced the rules finding
in §1, the third (room 81149, map "port", 2 hunters vs 1 CPU runner,
5-minute escape rule) is the full capture analyzed here: **2,776 frames
over 342 s**.

## 1. Rules finding: no room-root reads, even for members

A listen on `rooms/<code>` from a joined member's own session returns
`permission_denied`. The rules grant reads only on the exact subpaths the
real client subscribes to. All nine per-subpath listens used by the client
were accepted for a room member:

`players`, `meta/opts`, `meta/bots`, `start`, `m`, `snap`, `c`, `s`,
`sig/<own uid>`

## 2. Match start (`rooms/<code>/start`, one write by the host)

Keys: `cfg`, `hub`, `map`, `o`, `t`. Inside `cfg`:

- `items`: item spawns as `[x, z, kind, param]` (radar, decoy, shield,
  stealth, trap, spring, boost, stun in this match).
- `mSched`: mission schedule — `{at: 173, k: "card"}` fired the
  "stop the rescue card" hunter mission at 173 s, as scheduled.
- `mSpots`: mission spot coordinates.
- `roster`, `tk` (the server match ticket from `/api/match/open`),
  `ts`.

## 3. The relay position channel (`rooms/<code>/c`) — netBin verified live

2,441 frames over 302.6 s ≈ **8.1 frames/s**. Every frame:

```
[kind u8 = 0x03] [count u8] [record × count]
record (12 bytes): slot u8 | x i16 LE | y i16 LE | z i16 LE |
                   yaw u8 (full turn / 255) | anim u8 |
                   vx i8 (÷10, clamped ±127) | vz i8 (÷10) |
                   flags u8 (bit0 airborne, bit1 rescue-hold)
```

Coordinates are int16 ÷ 400, exactly as statically decoded. The field
order was verified empirically against the capture: reading the second
int16 as Y puts 3,041/3,041 records inside a plausible height band; any
other assignment fails. Slots: 0 = probe (hunter), 1 = host (hunter),
2 = CPU runner.

*Correction (same day, from the send-side spec in spec-netcode.md): an
earlier reading of this section described a "trailing byte" and a yaw
i16. The byte after the last record is that record's flags byte — the
frame is exactly `[kind][count][records]` — and yaw/anim/velocity/flags
occupy the record's last four bytes as shown above. The capture's
"mostly 0" trailing values were flags=0 (grounded, not rescue-holding),
with 16 frames carrying flags=1.*

This confirms the static model end-to-end: a peer with no P2P link is
served the same binary position stream over RTDB at ~8 Hz.

## 4. Snapshots (`rooms/<code>/snap`)

300 snapshots over the match (≈0.9 Hz), each a full state object:
`done[13]` task flags, `e[slot]` = `[state, counter, …]` with states
observed `wait` → `free`, `ex`, `fz`, `it` item states. The runner slot's
second field grew monotonically (2 → 102 → 15,019 mid-match); the final
result lists that runner's prize as 30,001, consistent with this field
being the live prize accumulator.

## 5. Room messages (`rooms/<code>/m`)

All messages in this match came from the host, `t: "ev"` with a host
sequence number `q` = 1..11:

- `k:"fx", f:"mid"` — carries the server match id (`a.m`).
- `k:"fx", f:"release"` — hunters released.
- `k:"msg"` + `k:"fx", f:"task"` pairs — task completions by the CPU
  runner ("<name> がタスク完了 (1/10)"), with `{i, n, s}` payload.
- `k:"fx", f:"mission"` `{a:{k:"card"}}` — the scheduled mission (§2).
- `k:"fx", f:"capBr"`, then a mission-failure `msg`, then
  `k:"fx", f:"mend"` `{a:{ok:false}}`.
- Final message `t:"end"` with the full result object `r`:
  `{hunterWin:false, why:"time", perfect:false, rule:"escape",
  list:{slot:{name, kind, orig, team, prize, catches, tasks, rescues,
  carried, score, st, uid}}}`. CPU entries carry `uid:""` and
  `kind:"ren"`. The runner won on timeout with prize 30,001 and 2 tasks —
  matching the client-side reward formulas published earlier.

## 6. Signaling: none

Zero frames arrived on `sig/<probe uid>` during the whole match. The host
never attempted a WebRTC offer to the probe (the probe likewise never
published signaling state), and the relay path carried everything from
the first second. P2P negotiation appears to start only when both sides
participate in `sig/`; a silent peer is served by relay unconditionally.

## 7. Phase lifecycle (from the earlier room 39289 capture)

`meta/phase` transitions observed live: `lobby` → `game` → `ended`,
after which room nodes are swept (the host's `s/<uid>` node read back as
null during cleanup).

Raw frames stay in the author's local archive (they contain the host
player's account id); this document publishes the decoded structures,
formats and counts only.
