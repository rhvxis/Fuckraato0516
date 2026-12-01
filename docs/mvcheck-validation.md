# mvCheck under a real host — live validation (build 1349)

Closes the one item left open by [validation-1211.md](validation-1211.md):
does the stock host's movement validation (`mvCheck`) actually correct a
cheating guest in a live match? Tested 2026-12-02 against the real
1.0.1+202612011349 client acting as host (the user's own account, private
rooms on the `port` map, 5-minute escape matches), with the spec client
extended into a scripted probe (`tools/spec-client/mvprobe.js`).

**Headline: the classic picture — continuous validation, `badN >= 3`
consecutive bad records, rollback to last-good — was NOT observed on the
RTDB relay path.** What the live host actually does to a relay guest's
position stream is stranger, and weaker:

1. For a long opening window the stream is **not applied at all** — the
   guest's authoritative (broadcast) position stays at the spawn point.
2. Mid-match, the host **adopts the guest's current streamed position
   wholesale, once** — including a +25 m teleport performed during the
   closed window. No rollback, no penalty.
3. After that single adoption the stream is **never applied again** for
   the rest of the match: sustained 12 m/s and 20 m/s movement, a 6 s
   hover at y = +20 m, and a return to legal speed all produced **zero**
   further broadcast updates and zero corrections.

The P2P (WebRTC) path could not be tested — the probe has no WebRTC hub,
which is precisely the relay fallback a real client also lands on when
P2P fails. Everything below is relay-path behaviour.

## Method

- Host: real 1349 client (account "safaa"), private room, map `port`,
  hunter 1 / runner 1 / CPU 1, 5 min. Host player idle at spawn.
- Guest: `mvprobe.js` — anonymous account, joins via the documented
  players-entry format, streams spec-format self frames (kind 0x01) to
  `rooms/<code>/s/<uid>` at 10 Hz, records every host broadcast record
  for its own slot from `rooms/<code>/c`, plus snapshots.
- Scripted phases (positions on a 2 m-radius circle around the current
  centre, y held at ground level 0.15):
  baseline 6 m/s ×10 s → burst (single-frame +25 m teleport, then 6 m/s)
  ×8 s → clean 6 m/s ×6 s → 12 m/s ×8 s → clean 6 m/s ×8 s →
  20 m/s ×8 s → vertical (y = ground +20 m, stationary) ×6 s →
  final 6 m/s ×6 s.
- A "correction" is a broadcast record for the probe's slot that matches
  none of the positions the probe sent in the preceding 3 s (divergence
  > 0.5 m), the same metric the spec client used in validation-1211.

## Runs

| Room | Result |
|---|---|
| 47534 | Aborted: probe's RTDB WebSocket was idle-killed (close 1006) ~150 s after joining, before the match started. Led to keepalive + same-account reconnect being added to the probe. |
| 39265 | Tainted: the host client left mid-match (page reload), data discarded. |
| 10464 | Full match. Probe's vertical model was wrong (see "Probe bug" below); stream sank through the floor (y sawtooth +1.0 → −4.7). |
| 18311 | Full match, clean stream (y = 0.15 constant). Primary data set. |

## What the broadcasts show (room 18311, clean stream)

Broadcast records received for the probe's own slot, grouped by phase:

| Phase | Records | Content |
|---|---|---|
| pre / baseline (6 m/s) | 1 + 1 | spawn point (−0.7, 0.1, −23.8) only — the legal orbit was never reflected |
| burst (+25 m teleport) | 3 | still spawn point |
| clean (6 m/s) | 0 | — |
| 12 m/s | 2 | first still spawn; then **(26.2, 0.1, −23.3) — the probe's current position on the post-teleport circle, matched to a sent frame exactly (divergence 0.00)** |
| clean2 (6 m/s) | 0 | — |
| 20 m/s | 0 | — |
| vertical (y +20 m) | 1 | still (26.2, **0.1**, −23.3) — the hover was never reflected |
| final (6 m/s) | 2 | still (26.2, 0.1, −23.3) |

Timeline: the probe's state flipped to `free` at probe t+150 s; the
single adoption happened at t+178 s (28 s later, 4.2 s into the 12 m/s
phase). After that, for the remaining ~2 minutes of the match, the
broadcast position never moved again.

## Room 10464 (invalid-y stream) for contrast

With the probe's stream sinking through the floor, the picture differed
in exactly one place: at the analogous mid-match moment (4.1 s into the
12 m/s phase) the host broadcast a single record pinning the probe at
the spawn point (x/z = spawn, y = 0.64), and nothing after. Read
together with 18311, this looks like the same one-time adoption step
*rejecting* an implausible position and keeping the spawn anchor —
not a `badN >= 3` rollback during play. A classic in-play rollback was
not cleanly observed in either run.

## Interpretation

- The relay guest position pipeline in the live host is gated: stream
  frames are ignored for an opening window (≥ 28 s after `free`, ~1 min
  into the match in these runs), applied at most once when the gate
  lifts, and ignored again afterwards. The gate most plausibly belongs
  to the host's peer management (WebRTC-first, relay fallback), not to
  mvCheck itself — but its security effect is the same regardless of
  which subsystem owns it.
- **Consequence for sweep 1's M4:** on the relay path, the "legal
  envelope ≈ 2× legit speed" framing is moot — there is effectively no
  continuous envelope at all. A relay guest can reposition arbitrarily
  during the closed window and have the result adopted as authoritative
  (measured: +25 m). Sustained overspeed after adoption drew no
  correction either, because the stream was no longer being applied.
- The one axis that never transferred is vertical: y = +20 m was not
  adopted even at the gate lift (the adopted record kept y = 0.1), and
  the sinking stream of room 10464 was refused adoption. Vertical
  plausibility appears to be checked (or y is host-simulated) even
  where horizontal validation is absent.
- Whether the same gating applies to WebRTC guests is unknown; the
  code paths differ (P2P records are host-relayed with identity from
  the connection). Real clients that succeed at P2P may well see the
  textbook mvCheck. Clients that fall back to relay — a normal failure
  mode behind NAT — get the behaviour measured here.

## Probe bug found and fixed en route (spec-client note)

The spec client's ground model treated "no collider below" as void;
the port map's base plane is not in the harvested collider list, so the
probe sank forever (room 10464). Fixed with a base-plane fallback
(0.15 on port). This also means the published spec's ground scan
(spec-physics §8) is incomplete in the same place: the real client
stands on a ground plane that `build()` colliders do not describe.

## Raw data

`data/wire/mvcheck-18311.jsonl` (sent frames, broadcast records, phase
markers, raw start/snapshot dumps) and `mvcheck-10464.jsonl`, kept with
the local research tree; summary statistics in this document are
computed from them.
