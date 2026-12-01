# Anatomy of a Neon Escape match-result packet

Build audited: **1.0.1+202612011349** (decoded chunk
`build-check-1202/chunk-AZRKSS6O.dec.js`; all `@char N` citations are
character offsets into that file). Desk audit — code only, no live
contact. Prior art: `vuln-api.md` §3, `vuln-multiplayer.md`,
`anti-cheat.md`, `anti-cheat-2.md`, `rewards-and-requests.md`,
`spec-snapshot.md`.

**Headline:** at match end, *three* different things leave (or move
inside) a client, and they carry very different data:

1. **The `end` room message** (host → all guests, via hub P2P or the
   RTDB `m` relay): the rich result object `r` — every player's name,
   prize, catches, tasks, rescues, final state. This is the only
   channel that ever carries prize numbers, and it never leaves the
   room.
2. **The `/api/match/result` POST** (each participant → server): a
   much thinner packet than the word "result" suggests —
   `{m, tk, me:{team, st}, d}` plus, for non-hosts, witness counters
   `w`, and for the host, `host.p` (**only** `{team, st}` per player)
   and `host.sus`. **No prize, catches, tasks, score, map, rule, or
   win/loss field is sent to the server by anyone.** The server-side
   record of a match contains no economy-bearing numbers at all.
3. **The local `onEnd` application** (inside each client): each client
   converts the `r` entry for its own slot into coins/XP and pushes
   its save through the ordinary profile flow (`vuln-economy.md`).
   This happens **regardless of whether (2) was sent, and without
   waiting for its response** (§4.3).

---

## 1. Ticket setup — what must happen before any result exists

All three `/api/match/*` calls go through one helper:

```js
Vd = "/api/match/";
async function sr(net, path, body) {           // @char 1102295
  const u = net?.auth?.currentUser; if (!u) return null;
  const tok = await u.getIdToken();            // NOT force-refreshed
  // POST Vd+path, headers {Authorization: "Bearer "+tok,
  //   Content-Type: application/json}, body JSON.stringify(body),
  //   AbortController timeout 6000 ms
  const j = await res.json().catch(() => null);
  return (j && !j.off && !j.error) ? j : null;  // any error → null
  // catch → null
}
```

A server rejection, a timeout, and a network failure are
**indistinguishable** client-side: all become `null` and are silently
dropped by every caller.

### 1.1 `srvOpen` — host only, raced against the match (@char ~1102900)

- Runs only when `mode === "host"`, not training/tutorial. Called once
  from the match-init path (@char 1124049), which first resets
  `mid = mtk = mver = null`, `srvSent = false`.
- Skipped entirely if the roster has **< 2 distinct uids**
  (`cfg.roster.map(uid)`, deduped, falsy filtered).
- First attempt is delayed **1500 ms** after match start; body:
  `{room: room.code, uids: [...roster uids], rule, map, time: total}`.
- On success (`resp.m`): the host stores `mid`, **broadcasts it to the
  room as an fx event** — `this.fx("mid", {m})` — and calls its own
  `srvJoin()`.
- On failure: **exactly one retry**, 2500 ms later, and only if the
  match is not already over. If both attempts fail, `mid` stays null
  and the match has **no API presence at all**: no guest ever learns a
  match id, nobody joins, nobody reports.

### 1.2 Guest acquisition of `mid` — the fx channel (@char 1132882)

```js
case "mid": !this.auth && typeof ev.m === "string"
  && /^[A-Za-z0-9_-]{8,40}$/.test(ev.m)
  && (this.mid = ev.m, this.srvJoin());
```

A guest accepts the match id from a host fx event, validating only
the string's *format*. The fx channel is the same one whose sender
field is self-asserted on the RTDB path (`vuln-client.md` C1 /
sweep 3): on that transport, a forged `mid` fx would point every
guest's `join`/`result` traffic at an attacker-registered match.
(On the P2P transport, identity is the connection key and this does
not apply.)

### 1.3 `srvJoin` — one shot (@char ~1103858)

`if (!mid || mtk) return;` → `sr(net, "join", {m: mid})` → on
`resp.tk`, store `mtk = tk`. Called exactly twice in a client's life:
by the host right after a successful open, and by a guest right after
the `mid` fx. **No retry.** If join fails (or the `mid` fx is lost),
`mtk` stays null and that client's `srvResult` will silently no-op
for the whole match (§3.1 guard).

### 1.4 Host migration never re-opens

`becomeHost()` (@char 1334889 region) does **not** call `srvOpen`. If
the original host's open failed, a migrated host never registers the
match. If open succeeded, the migrated host already holds `mid`/`mtk`
from its guest tenure and can file the host-variant result — but see
§5.4 for what its `sus`/strike data actually covers.

---

## 2. The host's result assembly — `finish()` and the `r` object

`finish(why, skip = false)` (@char ~1367002) runs on the authority
client only (the host, or the local client in offline mode). Callers
and their `why` values:

| Caller | `why` |
|---|---|
| Match clock `rem <= 0` (authority tick) | `"time"` |
| No runner left `free`/`caught` (two tick paths) | `"escaped"` / `"allz"` / `"allout"` |
| Host's pause-menu "end match for everyone" (two-tap confirm) | `"host"` |
| Training completion | `"train"` |
| Spectator skip paths (§3.3) | `"skip"` |
| Staff debug panel (offline only) | `"time"` |

### 2.1 Final-state fixups (before anything is built)

In order, on the host's simulation:

1. Escape rule: a runner still `free` who has been standing inside
   the jail area for > 3 s since `freeT` is reclassified
   `st = "jailed"`.
2. Base `final` (the prize that will be reported per player):
   `free → final = prize`; `jailed`/`caught → final = 0`; any other
   state with `final` still undefined → `final = prize`. (`prize` is
   the snapshot `e[1]` accumulator — survival yen, `spec-snapshot.md`.)
3. Infection rule rewrites `final` per entity:
   - turned (`zt !== undefined`): `final = round(prize × 0.15)`,
     `ixWin = false`;
   - runner, escaped: `infEsc = inf > 0`,
     `final = round(prize × (infEsc ? 0.8 : 1))`, `ixWin = true`;
   - runner, not escaped: `final = round(prize × 0.3)`,
     `ixWin = false`;
   - hunter: `kg = catches × 1500 + turned × 3000`;
     `ixWin = perfect || anyInfected`; `final = perfect ? 20000 + kg
     : ixWin ? kg : 0`; `perfect` (all original runners turned) is
     also stored per-hunter.
4. `hunterWin`: infection → *no runner has `st === "escaped"`;
   otherwise → `caughtOrJailed > runners / 2`.

### 2.2 The `r` object (@char ~1368300)

```js
r = {
  why,                                   // finish() argument, §2 table
  rule,                                  // this.rule
  hunterWin,                             // §2.1.4
  list: ents.map(ent => ({
    name:    ent.name,
    team:    ent.team,                   // CURRENT team (post-turn)
    orig:    ent.zt !== undefined ? "runner" : ent.team,
    st:      ent.st,
    prize:   Math.round(ent.final || 0),
    catches: ent.catches,
    tasks:   ent.tasks,
    rescues: ent.rescues,
    kind:    ent.a.kind,                 // character kind
    uid:     ent.uid,
    slot:    ent.slot,
    score:   ent.score   || 0,           // treasure
    carried: ent.carried || 0,           // treasure
    // infection only:
    win:     !!ent.ixWin,
    infEsc:  !!ent.infEsc,
    turned:  ent.turned || 0,
    perfect: !!ent.perfect,
  })),
  perfect: <all original runners turned>,   // false outside infection
}
```

### 2.3 Treasure post-processing — `treResult(r)` (@char 1088180)

For `rule === "treasure"`, `finish` calls `treResult(r)` **before**
broadcast, mutating `r` in place: `hunterWin = false`; every list
entry's `prize`/`score` are overwritten with `ent.score`, `carried`
and `tackles` are copied, `st` is **forced to `"free"` for everyone**,
and `winner` is set — per-team variant: the entry's team score equals
the maximum team score (and max > 0); solo variant: the entry's own
score equals the maximum. `ent.final = ent.score` for all ents.

### 2.4 Emission order (host, `skip = false`)

```js
if (rule === "treasure") treResult(r);
if (mode === "host" && !skip) net.send({t: "end", r});          // (a)
if (mode === "host" && !skip) srvResult({team: ownTeam, st: ownSt}); // (b)
endWith(r);                                                      // (c)
```

(a) travels the room message channel (hub P2P, or RTDB `m` push for
unlinked guests). (b)'s `me` argument is the host's **own**
`{team, st}` only — the per-player data rides in `host.p` (§3.2).
(c) applies the result locally (§4).

---

## 3. The `/api/match/result` request

### 3.1 `srvResult(me)` — guards and common body (@char ~1104005)

```js
srvResult(me) {
  if (!this.mid || !this.mtk || this.srvSent) return;  // silent no-op
  this.srvSent = true;                                  // one-shot, no retry
  const body = { m: this.mid, tk: this.mtk, me,
                 d: Math.round(this.t) };
  ...
  sr(this.net, "result", body).then(r => { this.mver = r?.v || null; });
}
```

- `me` is supplied by the caller (§2.4, §3.3, §3.4) and is always
  exactly `{team, st}` — the caller's own team (with the infection
  normalization below) and its own final state string. Nothing else
  about the caller is self-reported: no prize, no catches, no win
  flag.
- `team` normalization (all call sites, and `host.p`): 
  `ent.zt !== undefined ? "runner" : ent.team` — a player who turned
  zombie is reported under their **original** team `"runner"`, even
  though their current `ent.team` is `"hunter"` and the room-facing
  `r.list` carries `team: "hunter"` plus `orig: "runner"`.
- `d` = `Math.round(this.t)`, where `this.t` is the **reporting
  client's own simulation-elapsed seconds** (`this.t += dt` per tick,
  @char 1157251; `rem = total − t`, @char 1296435). Not wall-clock,
  not server time. Host and guests measure independently, so their
  `d` values are independent observations that can legitimately
  differ by start skew and tab-throttling.

### 3.2 Host variant — `host: {p, sus}`

```js
if (mode === "host") {
  const p = {}, sus = {};
  for (const ent of this.ents) if (ent.uid) {
    p[ent.uid] = { team: ent.zt !== undefined ? "runner" : ent.team,
                   st: ent.st };
    if (ent.strike) sus[ent.uid] = { speed: ent.strike };   // (i)
  }
  const room = this.net?.room;
  if (room?.sus) for (const [uid, tally] of Object.entries(room.sus))
    Object.assign(sus[uid] ||= {}, tally);                  // (ii)
  body.host = { p, sus };
}
```

- `p` covers every entity with a truthy `uid` — remote guests (and
  any uid-bearing bots) — with **only** `{team, st}` each. The values
  are read from the host's simulation *after* the §2.1 fixups (the
  call sits inside `finish`).
- The `sus` merge has a consequential quirk, (i) then (ii):
  the host first files each entity's **cumulative mvCheck strike
  count under the key `"speed"`**, then `Object.assign`s the room's
  per-reason tallies over it. So:
  - if `room.sus[uid]` has a `speed` entry (count of *speed-rule*
    violations only), it **overwrites** the strike total;
  - if it doesn't, the reported `sus[uid].speed` is the **total
    strike count across all violation kinds** (oob/clip/wall/fly
    included), mislabeled as `speed`;
  - all other reasons (`oob`, `clip`, `wall`, `fly`, `flood`,
    `replay`, `badrq`) come solely from `room.sus` tallies.
  Either way, the number under `speed` is not "the speed-violation
  count" in general.
- `sus` can contain uids that are **not in `p`** — `room.sus` is keyed
  by message sender, so a player who flooded/badrq'd and then left
  still appears in `sus` with no corresponding `p` entry.

### 3.3 Guest variant — `w` (witness counters)

```js
if (this.wit && mode !== "host")
  body.w = { n:   min(999, wit.n),
             far: min(999, wit.far),
             mv:  min(999, wit.mv || 0) };
```

- Attached only if the guest's `wit` object exists at all — it is
  created lazily by the first witnessed catch event or the first
  host-overspeed observation. A guest who saw neither sends **no `w`
  field** (not zeros).
- A migrated host loses its `w`: the condition is on *current* mode,
  so witness data accumulated as a guest is dropped once it becomes
  host (it sends the host variant instead).

### 3.4 The three call sites — who reports, and when

| # | Site | Caller | `me` source | Timing |
|---|---|---|---|---|
| A | `finish()` (@char ~1369364) | host (and offline client, where it no-ops) | host's own player ent, post-fixup | after the `end` broadcast, before local `endWith` |
| B | `onNet` `end` handler (@char 1334889) | every guest, on receiving `{t:"end"}` while `!this.auth` | guest's **local** player ent — its own simulation's `team`/`st` at that instant | **before** `endWith(r)` overwrites local state with the host's version |
| C | spectator skip (@char 1295661) | host/off client when only bots remain active and no remote player is active | own player ent | immediately before `finish("skip", true)` + `bgStart()` (continue as background CPU match) |

Site B is the cross-report the design intends: the guest files its
own pre-adoption view of its final state, *then* adopts the host's.
The two can legitimately disagree (the guest's local `st` lags the
host's by up to a snapshot interval, and the guest's local prize is
not part of `me` at all).

### 3.5 The guest local-skip path — rewards with **no report at all**

In `spectate()` (@char 1295976), a **client-mode** guest with an
empty spectate list calls `finish("skip", true)` directly. Inside
`finish`, the `net.send` and the `srvResult` call are both gated on
`mode === "host"`, and no other `srvResult` call exists on this path.
The guest builds `r` from its own (host-fed) simulation, runs
`endWith(r)`, and applies rewards — **without the host's `end`
message and without filing any `/api/match/result`**. If the host's
`end` arrives later it is processed normally (`over` is already true
locally; the `end` handler at site B does not check `over` before
calling `srvResult` — so a late `end` can still produce a report
after rewards were already applied).

### 3.6 Response handling — the verdict goes nowhere

The only use of the result response, anywhere, is:

```js
sr(...).then(r => { this.mver = r?.v || null; });
```

`mver` is reset to `null` at match init and written here — and **read
by nothing** in any locally available code (1349 chunk, 0822 chunk,
`index.html`, satellite chunks all grepped; the one unaudited file is
`hi-NJUKOLGP.js`, sweep 4). A rejection (`error` field → `sr` returns
null) is indistinguishable from a network failure, changes nothing,
and is never retried (`srvSent` is already latched). **Rewards are
applied in the same synchronous flow that *initiates* the fetch**
(§4) — the server's answer cannot gate, reduce, or claw back
anything the client does with the result.

---

## 4. What each client applies locally — `endWith` → `app.onEnd`

`endWith(r)` (@char ~1369937) runs on every client (host via
`finish`, guests via site B, skippers via §3.5):

1. `entry = r.list[player.slot]`; the local player adopts
   `final = entry.prize`, `catches = entry.catches`, `st = entry.st`
   — wholesale, no comparison with the local simulation or with the
   `me` just filed.
2. Win/loss is derived locally: treasure → `!!entry.winner`;
   infection → `entry.win` if present, else (runner) `st ===
   "escaped"`; escape, runner → `(st ∈ {free, escaped, out}) &&
   prize > 0`; hunter → `r.hunterWin`.
3. `app.onEnd({...r, role, win, player: {...entry, final: entry.prize,
   kind, tasks, rescues}, list: r.list.map(e => ({...e, pl: e.slot
   === mySlot})), training, watch, tutorial, solo, map: map.id,
   online: mode !== "off", rule, stats: {jumps, flips, slides, zips,
   items: itemsUsed, mobj: mobjN}})` — the `stats` counters are the
   client's own local action tallies. `onEnd` (app layer, see
   `rewards-and-requests.md`) converts `player.final` to coins/XP
   (×1.2 XP online, ×0.5 offline, none in training), updates quests
   from the counters, and the resulting profile goes out through the
   ordinary save `push()` — a separate flow with its own timing, not
   part of, and not gated by, the match-result POST.

---

## 5. Witness / `sus` data flow — full provenance

### 5.1 Counters that exist, per client type

| Counter | Lives on | Incremented by | Reported by |
|---|---|---|---|
| `room.sus[uid][reason]` | host's Net room object | host's Net layer: `rqOk` (`badrq`, `flood`, `replay`) and the host's `netBin` handler via `sus(room, fromUid, code)` for mvCheck codes (`oob`, `clip`, `speed`, `wall`, `fly`) (@char 666539, 1321663) | host only, inside `host.sus` |
| `ent.strike` | host's simulation, per entity | host's `netBin`: +1 per mvCheck violation record (any code except `tpw`), **including records during teleport grace** | host only, as `sus[uid].speed` (subject to the §3.2 overwrite) |
| `ent.badN` | host's simulation, per entity | +1 per violation record *outside* teleport grace; **reset to 0 by any clean record** and after firing | never reported — it is the rollback trigger only |
| `wit.n` / `wit.far` | every non-host client | own `witness()` on host-issued `bite`/`catch`/`ixBite` fx, measuring hunter–runner distance **in the witness's own, host-fed simulation** (@char ~1103606) | that guest only, as `w.n` / `w.far` |
| `wit.mv` | every non-host client | own `netBin` non-host branch: the **host's** record implies horizontal speed > 16 m/s over a ≥ ~350 ms sample and the host is not `mvExempt` (@char 1322433) | that guest only, as `w.mv` |

### 5.2 `mvCheck` enforcement semantics (precision update to anti-cheat-2)

The "3 violations → teleport back" rule is **3 *consecutive*
violating records**: `badN` resets to 0 on the first clean record
(@char 1321663: the clean path sets `badN = 0`). `strike`, the
reported number, has no such reset — but it also counts violations
committed during teleport grace (`tpT > now` suppresses only the
`badN` increment and the rollback, not the strike or the `sus`
tally), while `tpw` (teleport-anchor mismatch) is silently dropped
with no strike, no tally, no rollback.

### 5.3 `room.sus` is never reset

No `room.sus = {}` (or equivalent) exists anywhere in the chunk; the
object is created lazily on the room object, which persists from
lobby through match end. Tallies therefore cover the **whole room
session**, including any pre-start traffic the host's Net layer
processed — not just the match. The host itself never appears in its
own `room.sus`: it executes its own requests locally without `rqOk`,
and `mvCheck` never runs over its own entity.

### 5.4 Migration degradation

Everything in `host.sus` and every `ent.strike` is a product of the
*reporting host's own tenure*: a client that becomes host mid-match
ran no `rqOk`/`mvCheck` while it was a guest, so its entities carry
`strike = undefined` and its `room.sus` is empty for the entire
pre-migration period. Its host-variant report (§3.2) silently covers
only the post-migration window, and its accumulated `wit` is dropped
(§3.3). Nothing in the packet marks that the reporter changed or
that coverage is partial.

### 5.5 Self-reported vs observed — the honest summary

- **Observed by another party:** `host.p` (host's simulation view of
  everyone), `host.sus`/`strike` (host's Net layer over guests'
  traffic), `w.*` (each guest's view of the *host's* catches and the
  *host's* movement — guests never witness each other).
- **Self-reported:** `me` (own final team/state), `d` (own clock),
  `w` itself as a *transmission* (the counters are locally observed
  but the server receives whatever the guest's client chooses to
  send; the 999 cap is applied client-side).
- **Asserted by construction:** `r` (and therefore every prize number
  in every client's reward flow) is authored by the host's
  `finish()` from the host's simulation — including for players whose
  own clients computed something different.

---

## 6. The RTDB fallback — there is no result record

When the API layer is absent or fails (no `mid`, failed join, `sr`
null), **no result data is written to RTDB instead**. The end flow
contains no RTDB result write: the only result artifact on RTDB is
the `end` room message itself when it rides the `m` relay for
unlinked guests, and that is transient room traffic, not a record.
Each client still runs `endWith` → `onEnd` → save `push()` exactly
as in §4. The server is simply never told the match happened
(`vuln-api.md` §1.4) — and, per §2/§3, even when it *is* told, it
learns no prize, catches, or win/loss from the packet.

---

## 7. Field-by-field table

### 7.1 `/api/match/result` body (per participant)

| Field | Type | Computed by | Observed / verified by | Influenceable by |
|---|---|---|---|---|
| `m` | string (8–40 chars accepted guest-side) | server (issued at `open`) | server | host (chooses whether/when to open; distributes `mid` via fx) |
| `tk` | string | server (issued at `join`) | server | nobody (bound to token uid server-side, per `vuln-api.md`) |
| `me.team` | `"runner"`/`"hunter"` | reporter's client, from own ent (`zt` normalization) | host's `p` entry for the same uid (cross-report) | self (trivially, modded client); host indirectly via `r`/snap state |
| `me.st` | state string | reporter's client, own local ent at call instant | host's `p` entry | self; host (its snap/stream drives guest state) |
| `d` | int (seconds) | reporter's client, own sim clock `round(this.t)` | other participants' `d` values (independent clocks) | self (clock is local; tab throttling alone skews it) |
| `w.n` | int ≤ 999 | guest's client, count of catch fx observed | nobody else counts the same events for this guest | self (self-reported; cap is client-side) |
| `w.far` | int ≤ 999 | guest's client, distance in its host-fed simulation | nobody | self; host (broadcast positions feed the measurement) |
| `w.mv` | int ≤ 999 | guest's client, host-stream overspeed > 16 m/s | nobody | self; host (its own stream) |
| `host.p[uid].team` | string | host's client, post-fixup sim (`zt` normalization) | that player's `me.team` | host |
| `host.p[uid].st` | string | host's client, post-fixup sim | that player's `me.st` | host |
| `host.sus[uid].speed` | int | host's client: `ent.strike` total, **or** `room.sus` speed tally if one exists (§3.2) | nobody | host; the guest (its traffic generates the underlying events) |
| `host.sus[uid].<other>` | int | host's Net layer tallies (`oob`/`clip`/`wall`/`fly`/`flood`/`replay`/`badrq`) | nobody | host (sole reporter); the guest (generates the events) |
| *(absent)* prize / catches / tasks / win / map / rule / why | — | — | — | **never transmitted to the server by anyone** |

### 7.2 The `end` room message `r` (host → guests; drives all rewards)

| Field | Type | Computed by | Verified by | Influenceable by |
|---|---|---|---|---|
| `why` | string | host's `finish` caller | nobody | host |
| `rule` | string | host | nobody | host |
| `hunterWin` | bool | host, §2.1.4 (treasure: forced false, `treResult`) | nobody (guests derive own win from it for hunters) | host |
| `list[].name` | string | host, from roster/start data | nobody | the player (own profile name); host |
| `list[].team` / `orig` | string | host (`team` = current, `orig` = pre-turn) | nobody | host |
| `list[].st` | string | host, post-fixup sim | guest's own `me.st` (filed separately, never reconciled client-side) | host |
| `list[].prize` | int (yen) | host: `round(ent.final)` after §2.1 conversions | nobody | host (its sim accrues `ent.prize` from guest streams) |
| `list[].catches` / `tasks` / `rescues` | int | host's sim counters | nobody | host |
| `list[].kind` / `uid` / `slot` | — | host, from start payload | nobody | host |
| `list[].score` / `carried` / `tackles` / `winner` / `tteam` / `tscore` | treasure fields | host (`treResult`) | nobody | host |
| `list[].win` / `infEsc` / `turned` / `perfect` | infection fields | host (§2.1.3) | nobody | host |
| `perfect` | bool | host (all original runners turned) | nobody | host |

### 7.3 Ticket-setup traffic

| Field | Type | Computed by | Verified by | Influenceable by |
|---|---|---|---|---|
| `open.room` | string (5-digit code) | host's client | server (RTDB cross-check, `vuln-api.md` §3.1) | host |
| `open.uids[]` | string[] | host's client, from `cfg.roster` | server cross-check (room membership) | host |
| `open.rule` / `open.map` / `open.time` | string/string/number | host's client | cross-checked at most against room state | host |
| fx `mid` (`m`) | string | server via host's fx broadcast | guests: format regex only | host (distribution); any `m`-sender on the RTDB path (sweep 3, `from` spoofing) |
| `join.m` | string | the joining client, echoing `mid` | server | whoever supplied the client's `mid` |

---

## 8. Where this is weaker — or stronger — than the sweeps assumed

**Weaker than assumed:**

1. **The server never receives the numbers that matter.** Sweep
   write-ups described `host.p` as "every player's final state" —
   true, but the full truth is thinner: `p` is `{team, st}` only,
   `me` is `{team, st}` only, and *no field anywhere in the packet*
   carries prize, catches, tasks, score, or win/loss. Season-prize
   eligibility ("10+ online matches", `vuln-api.md` §3.4) can
   therefore rest only on match *participation* records like this
   one — the packet cannot corroborate what happened in the match
   beyond team/state/duration claims.
2. **`sus.speed` is not the speed count.** The strike total is filed
   under `speed` and then conditionally overwritten by the
   speed-*tally* (§3.2). The server cannot reconstruct either number
   reliably from the merged object.
3. **The rollback trigger is consecutive, not cumulative** (§5.2):
   `badN` resets on any clean record, so interleaving one legal
   frame between violations defeats the only in-match movement
   sanction, while the cumulative `strike` that *is* reported is
   also inflated by teleport-grace records.
4. **A guest can reach rewards with no report and no host `end`**
   (§3.5), and a late `end` can still file a report *after* rewards
   were applied — report and reward are fully decoupled in both
   directions.
5. **Migration silently truncates anti-cheat coverage** (§5.4) and
   drops the migrated client's witness block; nothing marks the
   report as partial or the reporter as changed.
6. **`room.sus` covers the whole room session** (§5.3), lobby
   included — pre-match noise is indistinguishable from in-match
   offences in the report.
7. **The verdict is write-only** (§3.6): `mver` is read by no shipped
   code found, rejection is indistinguishable from failure, and
   nothing is retried. The API is a mailbox, not a checkpoint.

**Stronger than assumed:**

1. **`me` is a genuinely independent observation.** It is captured
   from the guest's local simulation *before* `endWith` adopts the
   host's list (§3.4 site B), and it is minimal (`{team, st}`) — a
   server that compares `me` against `host.p` gets a real, if
   narrow, cross-check, including the infection `zt` normalization
   applied consistently on both sides.
2. **`d` is independently measured per reporter** (own sim clock),
   giving the server a second weak corroboration channel that a
   single fabricator cannot align across honest clients.
3. **The one-shot/latching design prevents duplicate filing** from
   the honest client (`srvSent`, `mtk` guard), and `open`'s
   server-side RTDB cross-check (probed in `vuln-api.md`) remains
   the one place the server verifies client claims against its own
   state.
