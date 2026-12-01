# Anti-cheat, part 2 — movement validation, witnesses, debug gates

This round corrects two claims from `docs/anti-cheat.md`: movement is
**not** purely tallied (the host validates and rolls back), and the
`dbg('god')` hook is **not** usable online.

## Host movement validation: `mvCheck` (`data/code/mvcheck.js`)

Position updates arrive on the binary stream (`netBin`: 12 bytes per
entity — slot, x/y/z as int16 ÷400). On the host, every update from a
remote player in `free` state runs through `mvCheck(ent, x, y, z, now)`
against the entity's position history (`nb`, timestamped samples):

| Code | Rule |
|---|---|
| `tpw` | During teleport grace (`tpT`), landing > 4 m from the teleport anchor → update **silently dropped**, no strike |
| `oob` | Outside map bounds (−0.8 margin, unless in an open gate), or y < −4 |
| `clip` | Inside a solid (`inSolid`) for a cumulative > 0.6 s |
| `speed` | No history and > 6 m jump; or sustained speed from the ~350 ms sample > **15 m/s**; or from the 1.5–2.6 s sample > **11 m/s** |
| `wall` | The segment last→new crosses a wall (`wallBetween`) |
| `fly` | > 6.5 m above the ground below, or cumulative time > 1.2 m above ground exceeds 1.6 s |

Exemptions (`mvExempt`): teleport grace, launch pads (standing near a
pad grants `padT` +3.5 s), movers, vehicles/rides and just after a ride,
ziplines.

**Enforcement** (`data/code/netbin-host-validation.js`): each violation
(except `tpw`) increments `ent.strike` and tallies `sus(uid, code)`.
At **3 violations (`badN >= 3`) the host forcibly teleports the player
back to their last valid position** and resets the counter. So an honest
host does police speed/wall/fly cheats in real time — the earlier
"tallies only" verdict was wrong for movement. What remains true: a
cheating *host* is unchecked by this (it runs on the host), and the
strike/sus data still only reaches the server via the host's own report.

The complete `sus` reason set in the client is now known: from `rqOk` —
`badrq`, `flood`, `replay`; from `mvCheck` — `oob`, `clip`, `speed`,
`wall`, `fly`. There are no others.

## The witness system (`witness()`)

Non-host clients independently audit catches. On every `bite` / `catch`
/ `ixBite` event, each client measures the hunter–runner distance **in
its own simulation**:

- `wit.n` — catch events observed
- `wit.far` — catches that looked impossible: horizontal distance
  > 5 m (if the victim is the witness) or > 8 m (anyone else), or
  vertical gap > 4 m

Both are reported to `/api/match/result` (capped at 999), giving the
server an independent, per-client vote on whether the host's catches
were legitimate. The third field, `wit.mv`, counts host-overspeed
observations: a non-host client increments it when the host's own stream
implies movement faster than 16 m/s (see spec-netcode.md). *Correction:
an earlier version of this document called `wit.mv` a dead field that
is always 0; that was wrong — the increment lives in the non-host branch
of the binary-stream handler and is easy to miss.*

## Debug flags are properly gated

`dbg(flag)` (flags in the client: `god`, `fast`, `items`) returns true
only when **all** of these hold:

```js
app.debug[flag] && this.mode === 'off' && app.net.canDebug
```

`mode === 'off'` means solo/offline play, and `canDebug` requires the
account's RTDB role to be admin/tester. The god-mode hook therefore
cannot be switched on in an online match from the client as shipped —
the concern raised in part 1 is closed.

## Save integrity

Verified absence: the client contains **no checksum, HMAC or signature
over the save data** (the only hash in the codebase is the FNV-1a device
fingerprint). Cloud-save protection rests on the reserved-field list
(`_rev _dirty _force _bk _uid installHide friendCode debug`) and whatever
the RTDB rules enforce server-side — which, as before, is not shipped
and could not be read.
