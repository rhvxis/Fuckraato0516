# Anti-cheat — what exists, and why it doesn't hold

## What exists (more than nothing)

All of it runs in the room layer of the main chunk.

**Request gate `rqOk(room, from, msg)`** — every `rq` a client sends the
host must pass:

- kind whitelist (`Cc.includes(k)`), index `i` integer in [0, 32),
  payload shape check `Pc(p)`
- **flood limit**: per-sender counter, > **15 requests / 1 s** → flagged
  `sus('flood')`, request dropped
- **replay protection**: sequence `n` must be a fresh integer; a seen-set
  (128 entries, pruned to a 64 window behind the top) rejects duplicates
  and old numbers → `sus('replay')`

**Message discipline** (room receive path): anything that is not `rq`/`end`
from a non-host is dropped; `ev` events are deduplicated by id; malformed
traffic is charged to the sender's traffic tally.

**`sus(room, uid, reason)`** — a per-sender tally of suspicious events
(flood, replay, teleport-without-flag, …). A movement check feeds it: an
actor that jumps position without a teleport timestamp (`tpT`) is flagged.
Tallies are aggregated into the end-of-match report.

**Platform layer**: account bans (`bans/<uid>`) and device bans
(`devBans/<did>`, the FNV-1a fingerprint) are read at login **and**
subscribed live (`onValue`), so a ban lands mid-session; admins can also
write per-user `limits/`. Firebase App Check (reCAPTCHA v3) and
single-session enforcement sit underneath.

## Why it's weak

1. **The referee is a player.** Every check above executes on the *host's*
   browser, and the host is just the room creator's client. `rqOk` protects
   an honest host from cheating clients; nothing protects the room from a
   cheating host, who can resolve catches, prizes and CPU actions however
   they like.
2. **Detection without teeth.** `sus()` only increments counters. No
   automatic kick, ban or score invalidation threshold exists in the
   client — the tallies are merely reported. A cheater who stays under
   15 req/s and keeps sequence numbers fresh is, by the code's own rules,
   fine.
3. **Movement is client-trusted.** Each client streams its own actor state;
   receivers apply snapshots (`applySnap`) without rejecting impossible
   motion. The teleport check *flags* a tally — the position is still
   applied. There is no server-side simulation or rollback anywhere to
   roll back to.
4. **The economy is client-rolled.** Gacha uses local `Math.random()`,
   prize money accrues locally per second, and the save lives in
   localStorage before syncing. No signature/HMAC over results was found
   in the client; whatever stops edited saves can only be the RTDB rules,
   which are not shipped and could not be verified.
   *Correction (later find):* match results themselves are submitted to a
   ticketed same-origin server API (`/api/match/`, see
   `docs/complete-systems.md`) with independent witness reports — a real
   checkpoint for match outcomes. It does not cover the gacha/save economy
   above, and the server's own validation is not in the client.
5. **Bans are cheap to evade.** The device id is an FNV-1a hash of
   user-agent, screen, and WebGL renderer strings — a different browser or
   GPU string is a "new device". Account bans are per-uid and accounts are
   free.
6. **The rulebook ships with the game.** Thresholds (15/s, 64/128 replay
   windows), the check list, and even a `dbg('god')` debug hook that makes
   the local player uncatchable are all in the public client. Anyone
   building a cheat reads exactly what to stay under — this entire document
   is the proof.

Verdict: it's a *politeness layer* — it stops noisy accidents, replayed
packets and lazy flooding, and gives the operator a report. Against anyone
who has read the client (i.e. anyone), it is decorative.

**1211 note (vulnerability sweep 2):** the device id changed. In 1211
`did` is no longer the FNV-1a fingerprint — `Hl()` mints a random
`"d"+base36(CSPRNG)` id stored in localStorage/cookie/IndexedDB, so a
device ban is evaded by clearing site data. The real fingerprint
(`Rl()`: WebGL/Intl/navigator) is recorded in `devs/<uid>/<did>` for
admin correlation but never enforced. See vuln-social.md §3.
