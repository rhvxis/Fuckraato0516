# Neon Escape 1211 — host-authority & guest-abuse audit (multiplayer)

Scope: build `1.0.1+202612011211`, decoded chunk
`build-live-2146/chunk-VXXKEJTP.dec.js` (all `@char N` citations are offsets
into that file). Analysis only; no live contact. Cross-checked against
`docs/spec-netcode.md`, `docs/anti-cheat.md`, `docs/anti-cheat-2.md`,
`docs/validation-1211.md`.

**CONFIRMED-IN-CODE** = the behavior is fully determined by the shipped
client code quoted here. **INFERRED** = the final gate is the (unshipped)
RTDB rules; the code-side half of the chain is quoted, the rules step is
marked as the assumption it is.

Ratings: severity (impact if exercised) × exploitability (who can do it,
under what preconditions).

---

## 1. Malicious host powers

The host is a player's browser. Every guest-side consumer of host output
trusts it almost completely.

### 1.1 Snapshots are applied verbatim — total state fabrication
**CONFIRMED-IN-CODE · Severity High · Exploitability: trivial for the host**

`applySnap` (@char 1340118) copies the snapshot into the guest's simulation
with no bounds, consistency, or plausibility checks:

- `rem` (match clock), `done[]` (task-terminal flags), `gb` (glass panels
  broken via `glassBreak(id, true)`), `ex` (exits-open latch).
- `mi` — the mission is fabricated wholesale: kind, countdown `t`, objective
  positions, the card-capsule position, the hunter objective.
- `rp` / `rn` — rescue progress overwritten (one narrow exception: a guest
  currently holding a rescue keeps `max(host, local − 0.15)`).
- `it` — item spawns: arbitrary position, type, on/off.
- `e[slot]` per entity: `st` (state — the host can mark any player
  `caught` / `jailed` / `escaped` / `free` at will), `prize` accumulator,
  rescue-card count, packed inventory, `catches`, `picked`, the fx bitmask,
  and the zombie flag (`MQ[0x6]` → `turnZombie(ent)`).

Two weaponizable consequences of the fx bitmask: bits are re-asserted every
snapshot (~1 Hz) with timers refreshed to ≥ 0.6 s, so a host can keep any
player **permanently stunned** (bit 2), permanently invulnerable (bit 1),
or permanently shielded (bit 4) for the whole match.

### 1.2 `fz` — indefinite freeze of all guest hunters
**CONFIRMED-IN-CODE · Severity High · Exploitability: trivial for the host**

`applySnap` sets `this.freezeT = snap.fz` directly. While `freezeT > 0`,
hunters cannot accelerate or punch (movement code @char 1196917 zeroes
acceleration and forces the stun anim; punch gate @char 1184331). The
legit use is the 12 s freeze mission; a hostile host sets `fz = 12` in
every snapshot and guest hunters never move again. No guest-side cap
exists — `freezeT` is also taken from the snapshot in the HUD/render path
(@char 1474524).

### 1.3 Host event channel (`ev`) — teleports, phantom hunters, fake fx
**CONFIRMED-IN-CODE · Severity Medium-High · Exploitability: trivial for the host**

Guests accept `ev` from the host (Net filter, §4 of spec-netcode) and
`onNet` (@char 1342548) dispatches on `k` with no content validation:

- `k:"tp"` — sets the position of a player entity (`ents[s]`, if `pl`) to
  attacker-chosen `x/y/z` and zeroes its velocity. Legit use: jail/release
  enforcement. Abuse: yank any player anywhere, any time.
- `k:"addh"` — spawns an extra CPU hunter (`ctl:"cpu"`, `human:-1`) at
  attacker-chosen `x/z` with an attacker-chosen name, mid-match, on every
  guest. There is no roster cross-check.
- `k:"fx"` → `onFx` (@char 1137026): `glass` breaks arbitrary panels,
  `lift` rewrites elevator car state, `catch`/`bite`/`task`/`rescue`/
  `escape` drive the log, announcements and the witness counters (§3.4).
- `k:"msg"` — arbitrary toast text rendered on all guests' HUDs
  (social-engineering surface, e.g. fake system messages).

### 1.4 Fabricated match results — two channels
**CONFIRMED-IN-CODE · Severity High · Exploitability: trivial for the host**

1. **To guests:** the host's `end` message carries `r`, and each guest's
   `endWith(r)` (@char 1378032) adopts `r.list[mySlot]` wholesale:
   `player.final = prize`, `catches`, `st` (final state), win/loss
   (derived from the fabricated entry), plus `tasks`/`rescues` for the
   results screen. These feed `app.onEnd` — the local reward/save flow.
   The guest does cross-report its own pre-end local `{team, st}` to the
   server first (`srvResult` runs before `endWith` in `onNet`), but
   nothing on the client reconciles the two.
2. **To the server:** the host's own `srvResult` (@char 1112804) submits
   `host: { p: { <uid>: {team, st} for every entity }, sus: {…} }` — the
   host unilaterally reports **every** player's final team/state, plus
   the accumulated `sus` tallies and movement `strike` counts. A hostile
   host can report rivals as caught, itself as winner, and fabricate
   anti-cheat strikes against any guest. The only counterweights are the
   guests' own `{me}` reports and witness votes (§3.4), whose server-side
   weighting is not in the client (impact of the fabrication on accounts
   is therefore INFERRED, the submission itself is CONFIRMED).

### 1.5 The host's start payload is authored, not negotiated
**CONFIRMED-IN-CODE · Severity Medium · Exploitability: trivial for the host**

The match constructor (@char 1126128) builds entities directly from the
received start's `cfg.roster` (kind, skin, team, name, acc, spawn x/z/yaw,
release time) and `cfg` item/mission schedules. Guests never cross-check
the start against `meta/opts` or the lobby roster: a host can assign
itself hunter, stack teams, move spawns, or seed items — all inside the
"legitimate" protocol.

### 1.6 No host kick — and none needed
**CONFIRMED-IN-CODE · Severity Info**

There is no host-issued kick message in the client. The only forced-leave
message is `blk` (§5.1), which is not host-gated at all. A host who wants
a guest gone instead fabricates their state (§1.1) or ends the match
(§1.4). Conversely, an honest host cannot remove a cheating guest
mid-match by any code path — enforcement stops at `mvCheck` rollback
(§3.3) and after-the-fact `sus` reporting (§3.5).

### 1.7 The host's own movement is effectively unpoliced
**CONFIRMED-IN-CODE · Severity Medium · Exploitability: inherent to the design**

`mvCheck` runs only on the host, only over guests. The host's stream is
checked by guests solely for the witness counter `wit.mv` (§3.4), which is
self-reported and which the host's own result submission omits entirely
(`srvResult` attaches `w` only when `mode !== "host"`).

---

## 2. Host-election attacks

### 2.1 `pri` — self-declared host-succession priority (the big one)
**CONFIRMED-IN-CODE · Severity High · Exploitability: one field in the join write; needs the current host to leave**

Host selection helper `Co()` (@char 679319) is a max-reduction over one
field:

```js
Co = roster => roster.reduce((best, e) =>
  !best || (e.pri || 0) > (best.pri || 0) ? e : best, null)
```

`pickHost` (@char 671034), post-start: if `hubUid` (from `start.hub`) is
still in the active roster, that uid is host; **otherwise the new host is
`Co(activeRoster)` — the highest-`pri` active member.** `pickHub`
(@char 671695) uses the same max-`pri` rule (no caller found in this
chunk; likely used by another chunk or vestigial).

`pri` flows straight from the players node into the roster with no clamp
or normalization (`'pri': MP["pri"] || 0`, roster builder @char 666974),
and it is written by the joining client itself in its join payload (the
honest client writes a small value — `Math.random()` in the 0822 join
shape, `4` in a captured 1211 host entry). **A guest who joins with
`pri = 1e9` is first in line for host migration.** When the current host
disconnects — a designed, routine event — every remaining client
independently elects the attacker, whose client then runs `becomeHost`
(@char 1343504), writes the claim node `rooms/<code>/host = <self>`
(pickHost tail, @char 671498), and inherits every power in §1, including
the server result report (§1.4). `hubUid` is even rewritten to the new
host, making the takeover sticky.

### 2.2 Pre-start host = earliest `at`; `at` is just a number
**Code CONFIRMED, value-forcing INFERRED (rules) · Severity Medium**

Before start (or before `hubUid` exists), `pickHost` picks `Mw[0]` — the
active roster sorted by (`at`, uid) (roster sort @char 666974). The
honest client writes `at` as a server timestamp, and re-stamps it on
every reconnect (`.info/connected` handler), which *demotes* honest
reconnecters. Nothing in the client prevents a raw client from writing a
small/zero/negative `at`; whether the rules force the serverTimestamp
sentinel is not visible in the client (INFERRED). If they don't, the
first-sorted position — and pre-start host — is buyable at join.

### 2.3 `lobbySet` fields — self-only, but self is enough
**CONFIRMED-IN-CODE · Severity Low (each), enabling for §2.1/§5**

`lobbySet` (@char 670739) updates `players/<you>` — the uid in the path
is hard-coded to the caller's own — with a whitelist:

| field | meaning in code |
|---|---|
| `ok` | ready flag; the lobby start flow waits for all-OK |
| `hc` | hunter candidacy (infection: zombie candidacy); consumed by the host's team assignment |
| `vote` | map-vote string, tallied by `voteCount` (§5.4) |
| `char`/`skin`/`pet`/`acc` | cosmetics; `acc` is re-sanitized by `d()` in the roster builder |
| `go` | "loaded/ready-to-go" flag carried in the roster |
| `job` | infection role wish (validated against the `pt` table in the UI; roster caps it to < 12 chars) |
| `spec` | spectator wish; excluded from `pickHub`'s first pass |

No code path writes another player's entry: every `players/…` write in
the client targets `players/<own uid>` (join put, `lobbySet`, `resume`
→ `act:true`, `resign` → `act:false`, reconnect re-stamp). Cross-player
field writes (e.g. setting the host's `act:false` to force a migration
without waiting for a disconnect) are therefore **rules-only questions**
(INFERRED) — if the rules ever allow them, §2.1 becomes a no-wait
takeover: deactivate the host's roster entry and the max-`pri` guest is
elected on the next players update.

### 2.4 The claim node `rooms/<code>/host` is write-only in the client
**CONFIRMED-IN-CODE (client side) · Severity: see chain in §4.2**

No client code ever *reads* `rooms/<code>/host`; it exists purely as an
anchor for the RTDB rules (validation-1211 measured: `snap`/`c` writes
are denied until the writer holds the claim). Client-side host election
(§2.1) is computed locally from `players` + `start`, never from the
claim node — so overwriting the claim does not change who clients
*believe* the host is, it changes who the *rules* let write `snap`/`c`.
That distinction is the whole chain in §4.2.

---

## 3. Guest → host attacks

### 3.1 Replay protection is optional: omit `n`, skip the check
**CONFIRMED-IN-CODE · Severity Medium · Exploitability: trivial (raw client)**

`rqOk` (@char 674544) runs its replay logic only when the field exists:

```js
if (Mx["n"] !== void 0) { …integer / window / seen-set checks… }
```

A request with **no `n` at all passes unconditionally** (both transports —
the same `rqOk` gates the RTDB `m` path and the hub path in `inMsg`,
@char 674274). The shipped client always stamps `n = ++room.rqN`, but the
gate does not require it. Impact is bounded by the per-kind handlers
(§3.2) and by the flood limit, which *does* apply regardless of `n`:
> 15 requests in a 1 s window → `sus("flood")`, drop (counter increments
before the `n` check). So: unlimited *distinct* requests at 15/s with no
sequence bookkeeping — e.g. replaying one captured `task`/`punch` request
verbatim forever is unnecessary; just omit `n` and re-send.

### 3.2 Per-kind handler trust (host side, `doReq` @char 1182386)
**CONFIRMED-IN-CODE · Severity varies**

Handlers validate against the sender's **stream position** (`ent.a`),
which is itself only loosely policed (§3.3):

- `task` / `mobj` / `mh`: terminal/objective within 3 m (horizontal) of
  the stream position, `st === "free"` → completed. Sound *if* the stream
  position is honest; §3.3 shows it need not be.
- `punch`: for a remote sender, the payload `p` is accepted as the punch
  origin when within 3 m horizontal / 2 m vertical of the stream
  position; the hit test then uses reach `ua + 0.35 + 0.5 +
  min(1, targetSpeed × 0.12)` plus a `punchBest` search at **+0.25 range
  for remote senders**. Net effect: effective catch reach is extended by
  up to ~3 m of origin displacement plus bonuses — comfortably inside
  the witness `far` thresholds (5 m / 8 m, §3.4), so stretched catches
  generate no witness signal.
- `lift`: **no distance, state, or team check at all** —
  `liftCmd(p[0]|0, p[1]|0, p[2]|0, p[3]-1)` executes for any guest,
  anywhere, any car, any floor (the `Pc` gate only bounds |p| < 10000).
  Remote elevator operation as griefing or as a positioning tool.
  Severity Low-Medium.
- `ride`: `rideAssign(ent, i)` / `rideEnd(ent)` with no distance check
  in `doReq`; the 1.2 s throttle exists only in the sender's UI path.
- `scan`: correctly host-enforced (hunter, free, 21 s `scanAt` cooldown).
- `card`: checks `card > 0`, target jailed, same team. Sound.
- `use`: host applies `useItem` against host-tracked inventory
  (cross-checked in the 0822 spec; unchanged per the 1211 diff).
- Whitelisted-but-dead kinds `rescue`/`call`/`lock` have no handler;
  rescue is driven by stream flags bit1 → `rhold = now + 900 ms`
  (@char 1330029 region). The flag is an unauthenticated intent bit: a
  guest can assert "I am rescue-holding" from anywhere; whether rescue
  *progress* accrues still depends on host-side position/distance logic
  evaluated on stream positions (§3.3 caveat applies).

### 3.3 `mvCheck` gaps — the speed limit is ~2× the game's, and exemptions are farmable
**CONFIRMED-IN-CODE · Severity High (for competitive integrity) · Exploitability: moderate (raw client streaming crafted frames)**

`mvCheck` (@char 1333674) + `mvExempt` (@char 1334856), host-side, per
record, only when `st === "free"`:

- **Sustained caps are 15 m/s (~350 ms window) and 11 m/s (1.5–2.6 s
  window)** vs. legitimate top speeds of 6.0 (runner) / 6.3 (hunter) m/s,
  ×1.3 with boost. A guest streaming a constant **11 m/s** is never
  flagged — 1.75× runner speed, forever, with zero strikes.
- **Exemption farming:** `mvExempt` grants `padT = now + 3.5 s` whenever
  the checked position is within (pad radius + 2.5 m) of a bounce pad,
  and `padT = now + 2.5 s` within 3 m of any zipline segment — re-granted
  on *every* check while in range. While exempt: the 350 ms cap rises to
  **40 m/s**, and the `wall`, `clip` and `fly` checks are skipped
  entirely (`if (ML) return airT = 0, ''`). Loitering near a pad/zipline
  (they span every map) yields a renewable license for 40 m/s bursts and
  wall penetration.
- **Vertical is nearly unchecked:** both speed windows are horizontal
  (`hypot(dx, dz)`). The only vertical rules are `oob` (y < −4) and
  `fly` — height above ground > 6.5 m **while not descending**
  (`MU = !last || y >= last.y − 0.05`), or cumulative hover > 1.2 m for
  1.6 s. There is no upward-velocity limit: rise 6.4 m instantly, then
  descend — never flagged. Downward teleports are unbounded above y = −4.
- **First-sample leniency:** with an empty history buffer, only a > 6 m
  jump from the authoritative position is `speed`.
- **Punishment ceiling:** violations increment `strike` + `sus`; at
  `badN >= 3` the host teleports the entity to its last valid sample and
  **resets the counter**. No escalation, no kick (§1.6), and the record
  of it exists only in the host's result submission (§1.4).

### 3.4 Witness system — narrow, host-fed, self-reported
**CONFIRMED-IN-CODE · Severity Medium**

- `wit.mv` counts **only the host's** overspeed: the check lives in the
  non-host branch of `netBin` (@char 1329569) and fires only for the
  record whose `ent.uid === room.host`, st `free`, horizontal speed
  > 16 m/s against a ≥ 350 ms-old sample, and not `mvExempt`. **Guest
  cheating produces no witness signal at all** — other guests never
  speed-check each other.
- `witness()` (@char 1112352) runs on host-issued `bite`/`catch`/`ixBite`
  fx and measures hunter–runner distance **in the witness's own
  simulation — whose positions arrive from the host's broadcast**. A
  host that broadcasts plausible positions while catching at range
  scores `far = 0`. Thresholds are generous anyway: `far` requires
  > 5 m horizontal (own catch) / > 8 m (others') or > 4 m vertical.
- All three counters are **self-reported** in `srvResult` (capped at
  999). Nothing binds a report to observations: colluding guests can
  frame an honest host with maxed `far`/`mv`, or whitewash a cheating
  one. Server-side weighting is not in the client (INFERRED impact).

### 3.5 `sus` has no teeth on any client
**CONFIRMED-IN-CODE · Severity Medium**

`sus()` (@char 674544 region) is a counter increment — full stop. No
threshold in the client kicks, bans, or invalidates. The complete reason
set is `badrq`, `flood`, `replay`, `oob`, `clip`, `speed`, `wall`, `fly`.
The tallies leave the room only inside the host's result submission
(§1.4), i.e. the party with the most to gain from lying is the sole
reporter.

### 3.6 No rate limit on the RTDB stream path
**CONFIRMED-IN-CODE · Severity Low**

The hub enforces a per-peer flood counter (> 80 msg / 1 s → `bad++`,
drop at `bad > 3`; spec-netcode §4.3). The RTDB `s/` path has **no
equivalent in code**: the host's `route()` handler processes every
`s/<uid>` child add/change into `netBin` + `mvCheck` as fast as RTDB
delivers them. A guest rewriting `s/<me>` at transport speed taxes the
host's CPU (decode + physics checks per frame). Bounded by RTDB write
throughput, hence Low.

---

## 4. Stream & signaling spoofing

### 4.1 `s/<uid>` — identity is the node key
**Code CONFIRMED; cross-uid write INFERRED (rules) · Severity High if rules allow cross-writes**

The host's `s/` handler (@char 672360) takes `from` from the **child
key** and feeds `netBin(buf, key)`. `netBin` then binds records to that
identity (`if (Mw && MU.uid !== Mw) continue`, @char 1329569) — so the
only thing standing between an attacker and "moving another player's
entity on the host" is whether the rules let them write
`s/<victimUid>`. The client adds no signature, no token, nothing. (Own
stream is self-controlled by design; §3.3 is the only police.) The same
handler skips values starting with `"L|"` (lobby positions share the
node) and processes bin values whenever the subscriber is host —
including pre-start.

### 4.2 Claim-node overwrite → `snap`/`c` forgery without being host
**Chain: rules steps INFERRED, code steps CONFIRMED · Severity Critical if the rules steps hold**

1. Guests consume the `c` and `snap` **nodes** as host traffic:
   `route()` (@char 672360 / 672693) delivers any value on `c` as
   `{t:"bin", from: host}` and any value on `snap` via `emit` to
   `applySnap`, provided only `host !== you` and (for snap) not
   hub-linked to the host. **Writer identity is never checked in code.**
2. Validation-1211 measured that the *rules* gate `snap`/`c` writes on
   holding `rooms/<code>/host`.
3. The claim node is write-only in the client (§2.4) and its value is
   never validated against the writer anywhere in code.

If a guest can overwrite `rooms/<code>/host` with their own uid (rules
question), the rules then authorize *their* `snap`/`c` writes, and every
guest applies the forged state with the full force of §1.1/§1.2 — while
`pickHost` still names the real host, so nothing looks wrong. This is
the single most dangerous chain found; its exploitability rests
entirely on the unshipped rules for the claim node.

### 4.3 `sig/` — identity is the node key; offers are accepted from anyone
**Code CONFIRMED; cross-uid write INFERRED (rules) · Severity Medium-High**

Hub constructor (@char 604975): listens on `sig/<me>`; entries pass if
`at > joinTime − 15000`. `onSig(senderKey, val)`:

- **Offers:** if I am host, *any* sender key triggers `drop(key, true)` +
  a fresh `RTCPeerConnection` + answer. There is **no roster or
  room-membership check in code** — the sender is whoever the node key
  says. Two abuses: (a) cross-key write (rules) → the host tears down
  its real peer with the victim and connects to the attacker (link
  hijack / MitM position for that guest's `rq` and stream, or a plain
  forced disconnect); (b) own-key offer flooding → repeated peer
  teardown/rebuild churn on the host. The `at` freshness check compares
  a client-supplied value against local time; the honest client uses the
  serverTimestamp sentinel, a raw client writes any number (rules
  permitting).
- **Answers:** properly bound — applied only if `senderKey === host`,
  nonce `n` matches the outstanding offer, and
  `signalingState === "have-local-offer"`. No issue found.
- Offers received while not host are buffered (`pend`, keyed by sender,
  no size cap) and replayed if that client later becomes host
  (`setHost`), subject to the same 15 s freshness at replay.

### 4.4 Linked-peer trust
**CONFIRMED-IN-CODE · Severity Low**

Once a hub peer is open, `inBin`/`inMsg` trust the peer key as the uid
(host accepts bin from any peer; guests accept bin/msg only from the
host's key). Combined with §4.3(a), a hijacked link inherits the
victim's full trust position on that transport.

---

## 5. Lobby-phase abuse

### 5.1 `blk` — anyone can eject anyone (or everyone) pre-start
**CONFIRMED-IN-CODE · Severity Medium-High · Exploitability: trivial (one `m` push)**

The `m` delivery filter passes any message whose `to` is unset or
equals the receiver. The `blk` branch (@char 668700) then runs **with no
check on `from` at all**:

```js
if (MN.t === "blk") { if (!room.started) { leave(); lobbyClose();
  toast("このルームには参加できません"); } return; }
```

Any room member pushes `{t:"blk", from:<anything>, to:<victim>}` → the
victim's client leaves the room. Omit `to` and **every** member's client
processes it → the whole lobby empties. `blk` is designed as a
block-list notification between two players; nothing binds it to an
actual block relationship on the receiving side. Pushing to `m` is a
normal member capability (chat/emo travel the same path).

### 5.2 `blockCheck` — pre-block griefing
**CONFIRMED-IN-CODE · Severity Low**

On every roster change pre-start, each client checks `blockedWith` for
earlier-joined members (`at` comparison, @char 668700 region): if a
block relationship exists with someone who joined *earlier*, the
*later* joiner's client leaves. A griefer who has blocked a target (or
been blocked by them) and sits in a public room first forces the target
out on arrival, repeatedly, with the "polite" toast as cover.

### 5.3 `opts` — rule settings have no host check in the Net layer
**Code CONFIRMED; guest writability INFERRED (rules) · Severity Medium-High if writable**

`Net.send` (@char 676982 region): `t === "opts"` → `set(rooms/<code>/
meta/opts, obj.opts)` — no `isHost`, no creator check, nothing. The UI
entry point `sendOpts()` (@char 1450984) is an ordinary method that
serializes the local lobby UI state; the settings UI is merely *shown*
to the host. `meta/opts` is consumed by every client (opts listener →
`room.opts` → the host's `startGame` parameters: rule, map selection
mode, time, hunter count, task count/difficulty, custom/party flags).
A guest who can write the node (rules) rewrites the match configuration
for the whole room pre-start. The same no-check pattern applies to
`Net.send({t:"start"})` — the code attempts the atomic root update
naming `hub: obj.hub || me`; if the rules ever let a non-creator's
update land, guests build the entire match from the attacker's `cfg`
(§1.5) with the attacker as hub/host. (Validation-1211 showed the
update *fails* for private rooms even from the creator, due to the
lobby-delete poison — that regression currently blunts this path in
private rooms specifically.)

### 5.4 `meta/bots` — CPU fill has no host check either
**Code CONFIRMED; guest writability INFERRED (rules) · Severity Low-Medium**

`botAdd` / `botDel` (@char 651323) `set`/`remove` `meta/bots/<id>` with
the only guard `!room.started`. The bots list feeds room fill and the
host's CPU count; ids are filtered through the template table (`qi(id)
= !!ys(id)`) on read, so arbitrary ids are inert, but adding/removing
*valid* bot ids pre-start is open to whoever the rules let write.

### 5.5 Map vote — one entry, one vote; Sybil is the only multiplier
**CONFIRMED-IN-CODE · Severity Low**

`voteCount` (@char 1575264) tallies the roster's self-written `vote`
strings (mode `"host"` counts only the host's). A uid gets exactly one
roster entry, so stuffing requires extra accounts — which are free and
anonymous-capable. No code flaw beyond the identity economics.

### 5.6 Private-room privacy is a 5-digit code over a readable `meta`
**CONFIRMED (measured in validation work) · Severity Low-Medium**

Room codes are 5 digits (`freeCode` samples the space). During the
validation work, non-member clients could listen to `rooms/<code>/meta`
for arbitrary codes (join flow depends on it) — so code secrecy is the
only barrier, the space is 100k, and `meta` confirms a hit (map, opts,
phase, priv flag). Private rooms are discoverable by enumeration;
combined with §5.1/§5.3, discovery is actionable.

---

## 6. Client-side debug / privilege leftovers (1211)

### 6.1 `dbg()` — properly gated (verdict unchanged from anti-cheat-2)
**CONFIRMED-IN-CODE · Severity Info**

`dbg(flag)` (@char 1152166): `app.debug[flag] && mode === "off" &&
net.canDebug`. `god`/`fast`/`items` cannot take effect in an online
match from the shipped client.

### 6.2 Debug panel — staff-gated, offline-scoped effects
**CONFIRMED-IN-CODE · Severity Low**

`debugPanel` (@char 870933) returns immediately unless `net.canDebug`
(role `admin`/`tester`, read from `admins/<uid>` at login and
live-subscribed, @char 622110 / 629608 — server data; the client never
writes its own role in these flows). Its action buttons (spawn item,
end match, maintenance preview) additionally require an offline game
(`state === "game" && mode === "off"` check @char 872688). Residual
risk is the usual one: the *gate* is client-side UI over a server-read
role, so a compromised staff account — not a normal player — is the
threat. The `sys/owner` bootstrap that can *create* an admin is covered
in `docs/admin-surface.md` and was verified unchanged in 1211; out of
scope here.

### 6.3 Preview mode (`prev1`) — hardened in 1211
**CONFIRMED-IN-CODE · Severity Info (was a real exposure in 0409)**

In 0409 the Dec-1 preview was reachable from general settings. In 1211
the `prev1` button is rendered **only when `net.isAdmin`**, inside the
`canDebug`-gated debug panel (@char 871863); its handler runs the
preview on a copy of the data, offline (`a(E3)` flow, @char 872688).
The underlying functions remain in the shipped client and are
console-reachable, but their effects are local and offline-only — no
online-match impact found.

### 6.4 `mixOK` / staff content gates
**CONFIRMED-IN-CODE · Severity Info**

`mixOK()` (@char 1445001) is `net.isAdmin === true`; it unlocks staff
map/rule sets in `ruleMaps`. Purely presentational — the data ships in
the client regardless.

### 6.5 `NE_PREVIEW` page flag
**CONFIRMED-IN-CODE · Severity Info**

`configured()` (@char 613793 region) treats `window.NE_PREVIEW` as a
preview-shell switch. It is set by the preview page environment, not
reachable from the normal game UI; noted for completeness.

---

## Top chains (summary for the reader)

1. **Join with a huge `pri` → wait for the host to leave → inherit the
   match** (§2.1 + §1). Fully code-confirmed; the only precondition is a
   host disconnect, which the migration feature exists precisely to
   handle.
2. **Any member can end every guest's match with a fabricated result**
   — one `m` push of `{t:"end", r:{…}}`, which the Net filter passes
   from *any* sender (spec-netcode §8) into `endWith` (§1.4). Guests in
   any transport mode receive `m`.
3. **Claim-node overwrite → forged `snap`/`c`** (§4.2): the only chain
   rated Critical; it depends on the unshipped rules for
   `rooms/<code>/host`, and everything downstream of the rules step is
   code-confirmed blind trust.
4. **Legalized cheating envelope** (§3.3): 11 m/s sustained speed,
   pad/zipline exemption farming (40 m/s + no wall/clip/fly), and
   unpoliced vertical movement all pass an honest host's `mvCheck`
   indefinitely — and guests generate no witness signal about each
   other (§3.4).
5. **Lobby griefing kit** (§5.1–5.3): `blk` mass-ejection, block-check
   ambushes, and — rules permitting — `opts`/`meta/bots` rewrites, all
   from unprivileged member writes that the client code does not
   role-check.
