# Vulnerability sweep 6 — the new /api surface in depth, parser robustness re-audit, and the 1608 write census (build 1.1.6+202612061608)

Sixth pass. Sweeps 1–5 covered the economy, multiplayer authority,
the API gate stack, account/social, the client attack surface, the
room lifecycle, and the 1349→1608 delta. Sweep 5 inventoried the
~25 new `/api` routes of build 1608 but assessed most of them in a
single table row each. This sweep is the deep pass over exactly the
items sweep 5 flagged and left:

1. **Per-route audit** of every route that is new in 1608, at the
   granularity of `vuln-api.md` (§1), including a full client-side
   reconstruction of `/api/acct/follow` and of the
   `/api/eco/sync` + `/api/eco/rp` / `/api/eco/rpAck` reconciliation
   loop (§1.7, §1.8).
2. **Parser robustness re-audit** (the un-audited remainder of
   sweep 3, C-3): `applySnap` and everything that feeds it in 1608,
   including the new `snapCheck` pre-filter (§2).
3. **RTDB write census update** for 1608 and the resulting deltas
   to the flip table in `rtdb-rules-model.md` (§3). The full rules
   re-model is a separate document (sweep 7).
4. **New-feature inventory** for the +25 % code growth: what the
   new features are, and which new trust boundaries they add (§4).

Method: targeted reads of the decoded 1608 chunks
(`live-1608-dec/chunk-ZPEZXDSR.dec.js` for the game/Net/API code,
`chunk-WU2QQ5VM.dec.js` for the map ticket, `inline-1.dec.js` for
the UI/pack/admin module). Byte offsets cited below are into those
decoded files. `/version.json` was checked at the start and end of
this sweep: `{"build":"1.1.6+202612061608","v":202612061608}` both
times — the build did not change under the audit.

Live verification was limited to unauthenticated gate probes of the
same harmless kind as sweeps 1 and 5 (no Origin / no token / wrong
method; §1.10). No account was created, no room was joined, nothing
was written, and no token was ever requested. Every statement about
server-side validation that cannot be read out of the client is
marked **UNTESTED-BY-POLICY**; statements whose completion depends
on the unshipped RTDB rules or Pages Functions source are
**INFERRED**; **CONFIRMED** means visible in the shipped client
code or in a live response quoted here.

Helper conventions used throughout §1 (all in
`chunk-ZPEZXDSR.dec.js` unless noted): every helper POSTs JSON with
`Authorization: Bearer <Firebase ID token>`; the `X-NE-V` column
records whether the helper also sends `X-NE-V: "202612061608"`
(the build stamp as a decimal string; the value is a compiled-in
constant, see sweep 5 §2.7).

| Helper | Base | X-NE-V | Timeout / failure shape | Offset |
|---|---|---|---|---|
| `Ut(app, route, body={})` | `/api/eco/` | yes | 15 s `AbortController`; throws `Error` with `.code` = server `error` string; error taxonomy mapped to user messages (`auth/ban/limit/busy/setup/rate/maint/update`) | @565149 |
| `ue(app, route, body)` | `/api/bp/` | yes | no abort timeout; injects `season: Q1.key` into **every** body; error object carries `.retry` (true on HTTP 429 / 5xx / server `retry` flag) | @1029652 |
| `V0(net, route, body)` | `/api/invite/` | yes | throws on any `error` field | @1050621 |
| `W0(net, route, body)` | `/api/neobo/` | yes | throws on `!ok` or `error` | @1051669 |
| `X0(net, route, body)` | `/api/survey/` | yes | throws `Error` with `.code` and `.q` (server-supplied question payload on error) | @1080779 |
| `blkApi(action, body)` (Net method) | `/api/blk/` | yes | throws on `!ok` or `error` | @710578 |
| `H0(net, route, body)` | `/api/match/` (`j0`) | yes | 6 s abort; **returns null on any failure** (incl. server `error`/`off`) — callers silently degrade | @1017020 |
| `ru(net, route, body)` | `/api/match/` | yes | result submission; retries 429/404/5xx with [5, 15, 45, 120] s backoff (sweep 5 §2.5) | @1017k |
| `Pd(net, route, body)` | `/api/push/` (`sh()`) | **no** | throws on `!ok` | @637161 area |
| `qe(net, route, body)` | `/api/pay/` (`Yc()`) | yes | throws on `!ok` | @623924 |
| direct `fetch` | `/api/acct/follow`, `/api/acct/reg`, `/api/acct/delete`, `/api/season/*`, `/api/dr/rib`, `/api/diag/send` | mixed (see rows) | per call site | — |

One cross-cutting observation before the routes themselves: the
new server error taxonomies are themselves an information channel.
`Ut`'s message map and the per-route error strings quoted below
(`chain`, `target`, `ban`, `foreign`, `busy`, `none`, `moved`, …)
are client-visible enumerations of the server's internal decision
branches. None of them is a vulnerability; together they let an
attacker with a throwaway account map the server's state machine
for free, which is worth remembering when reading §1.7/§1.8.

---

## 1. Per-route audit of the 1608 routes

### 1.1 `/api/eco/*` — the economy family (11 routes)

All eleven go through `Ut` (auth + `X-NE-V`, 15 s timeout). The uid
is never client-supplied; amounts are never client-supplied except
where noted. The family's design centre is that the server now
holds a ledger and the client applies server-returned balances via
`ce()` (overwrites `v.coins / v.gems / v.lp`, and `v.tix` when
present). That makes every route below a *mint/claim* endpoint
whose entire security is server-side bookkeeping — the client side
can only be audited for what it **asserts**.

#### `/api/eco/sync` — see §1.8 (deep dive). Body `{}`. Low as a route; it is the read half of the reconciliation loop.

#### `/api/eco/gacha {b, n, ...extra}` — Low, server-rolled (sweep 5 §1.10)

Caller @1009717: `Ut(app,"gacha",{b: bannerId, n: count, ...oU})`,
where `oU` is an optional caller-supplied extra object (ticket /
multi-draw options from the gacha UI). Response `res[]` is rendered
by merging each entry over the local pool table by `id`
(`{...pool.find(id), ...ok}`), and `ce()` applies returned
balances. Client assertions: the banner id and draw count only.
The spread `...oU` means the request shape is open-ended by
construction — any field the UI layer passes rides along; if the
server reads fields beyond `b`/`n` (e.g. a ticket flag) from the
same object, the assertion surface is whatever the UI can be made
to emit. Whether the server charges before rolling, and whether
`n` is bounded server-side, is UNTESTED-BY-POLICY (a real draw
spends currency). The 1211 local-lottery finding (E3) stays closed
on the client.

#### `/api/eco/gift {id, all}` — Low

Caller (Net `claim`) @871861: for cloud gifts only,
`{id: gift.cid, all: gift.cloud === "all"}`. The `cid` originates
from the `gifts/<uid>` / `giftAll` RTDB nodes the client subscribes
to — i.e. the id is server/staff-issued data, echoed back for the
claim. Response `rw` is applied client-side with clamping
(`xp` floored at ≥ 0; balances via `ce()`). The trust question is
the obvious one: does the server verify that `id` names a gift
**addressed to the caller and not yet claimed**? The 1349 client
claimed gifts by writing `gifts/<uid>/<cid>/got = true` itself
(rules-model W-census); in 1608 that write is gone from the client
and the claim is this route, so the check *must* exist server-side
for the migration to mean anything. UNTESTED-BY-POLICY (a claim is
a state change). INFERRED sound shape, unverified.

#### `/api/eco/code {code}` — Low

Caller (Net `redeem`) @872810: the code is normalised client-side
(upper-case, `[A-Z0-9]` only, length 4–20) and sent as `{code}`;
the response's `rw` is the reward. This replaces the 1211 flow in
which the client read `secret/<CODE>`, incremented `used` itself
in a non-transactional root update, and applied `rw` locally
(economy §5.2 — the `used`-inflation DoS and the race both lived
in that write shape). In 1608 there is **no client write to
`secret/` or `redeem/` anywhere in the chunk** (write census, §3):
redemption is fully server-side. Residual: code guessing is now a
server rate-limit question; the client imposes no delay between
attempts beyond the 15 s `Ut` timeout. UNTESTED-BY-POLICY.

#### `/api/eco/cq {tab, id}` — Low

Caller @853169: challenge/quest claim. The client pre-checks
completion locally (`ls()` / `Se()` counters over local save state)
and sends only `{tab, id}` — no counts, no amounts. Response `rw`
applied as in `gift`. The pre-check is a UX gate, not a control:
a modified client can send `{tab, id}` for any challenge id at any
time, so the server must recompute completion from its own records
(match intake, §1.4 of `vuln-api.md`, is itself client-asserted —
the chain of trust ends at `/api/match/result`, sweep 5 §2.5).
Whether it does is UNTESTED-BY-POLICY.

#### `/api/eco/lpx {id}` — Low

Caller @1103911: login-point exchange, `{id: itemId}`; response
balances via `ce()`; the client then locally marks the item owned
if it is a BGM (`v.owned.push`) — i.e. the *entitlement record* for
this route's purchases is, on the client side, a save flag again.
If the server keeps its own ownership ledger (as `ent/<uid>`
suggests for paid items — the client only *reads* `ent/`), the
local flag is a cache; if it does not, re-claiming is a save-edit
away. Server behaviour UNTESTED-BY-POLICY.

#### `/api/eco/shop {id}` — Low

Caller @1105337: daily shop, `{id: itemId}`. For the free item the
client **also** fabricates the gift locally on success
(`v.sfDay = today; v.gifts.unshift({t:"ショップ無料", rw:{gems:10},
got:true, …})`) — the server's response is applied via `ce()` for
balances, but the freebie's *record* is client-composed. Same
shape as `lpx`: sound only if the server dedupes by day itself.
UNTESTED-BY-POLICY.

#### `/api/eco/arc {save, ver}` — Medium (assertion surface), UNTESTED-BY-POLICY

Caller: Net `rpRun` @676845, once per login (see §1.8). `save` is
the client's locally archived pre-maintenance save snapshot
(`L()` — the local archive getter) and `ver` is the build stamp
`ee`. Response handling: the archive is discarded (`B()`) only if
the server returns `{ok, foreign: falsy}` — the server therefore
**classifies the submitted save as belonging to this account or a
foreign one**, which means it parses and attributes an arbitrary
client-supplied save blob. This is the largest single assertion
surface in the eco family: a whole save file, submitted verbatim,
to a route whose purpose is importing it into the server ledger.
If the import honours the blob's balances/progress beyond what
the server's own records corroborate, `arc` is a one-shot save-
forgery channel that bypasses the RTDB write path entirely
(E1's new front door). If it only imports *progression flags* and
re-derives balances, it is benign. The client cannot distinguish
these; submitting a doctored archive would be a forgery attempt
against the live service and was not done. **UNTESTED-BY-POLICY.**
Flagged as the eco family's highest-priority server-side review
item, ahead of `sync` itself.

#### `/api/eco/rp {}` and `/api/eco/rpAck {id}` — see §1.8 (deep dive).

#### `/api/eco/drc {key, name}` / `{clear:1}` — Low

Callers @568920, @571087, @573143, @871861: Dot Rush link claim.
`key` is the 48-hex link key (validated client-side against
`/^[0-9a-f]{48}$/` before use), `name` the player's display name.
Response `add[]` (character ids) is filtered against the local
character table before being granted. `{clear:1}` unlinks. This
route absorbs the claim half of the old `/api/dr/rib` flow (which
is still called for status, @572420). The key is a bearer secret
shared with the Dot Rush worker (`Ro()` posts it cross-origin to
`dotrush-battle.keeikea3pro.workers.dev/link/*` with the ID token
in the **body**); `drc` itself is same-origin via `Ut`. No new
finding beyond sweep 4's L6 note; the static-key model is
unchanged.

### 1.2 `/api/bp/*` — the battle-pass family (8 routes)

All eight go through `ue` (auth + `X-NE-V`, `season` injected into
every body, no client timeout). The pass's state of record is now
the server's: `R0()` @1030351 pulls `state`, and the local copy
(`Cs()`) is overwritten from the response (`xp`, `bought`,
`claimed.f/p`, plus `srv:{at, m: matches, tk: tickets}`).

| Route | Body (beyond injected `season`) | Client-side handling | Note |
|---|---|---|---|
| `login` | `{}` | once per local day (`v.bpLogDay`) | idempotent-looking check-in |
| `state` | `{}` | response **replaces** local xp/bought/claimed/tickets (tickets clamped 0–20 locally) | the read of record |
| `sync` | `{f, p}` — the local **claimed-level arrays** | sent only when `state.imported` is falsy and season matches; then `state` is re-pulled | the one place the client uploads pass state |
| `claim` | `{t, lv}` or `{}` | response `claimed` replaces local arrays; `gift` (if any) applied | `t` = track (`f`/`p`), `lv` = level |
| `hist` | `{season: <past key>}` (overrides injected season) | response stored as historical record | read-only shape |
| `cpustart` | `{room}` or `{}` | returns a ticket `id` | server-ticketed CPU match start |
| `cpuend` | `{id, rule, me, n, time}` | retried up to 4× on retryable errors | `me` is a `Ya()` packet — see below |
| `ticket` | `{}` | on success the client decrements its local ticket count and fabricates a gift entry | caller @1045480 |

Assessments:

- **`sync {f, p}` — Medium (assertion surface), UNTESTED-BY-POLICY.**
  This is a one-time import: the client uploads which levels it
  *claims to have already claimed* under the old local system, and
  the server marks the pass `imported`. If the server honours the
  arrays, a modified client imports a fully-claimed premium track
  (`p` is the paid track's array) without paying — E5's save-flag
  premium returning through the migration door. The mitigations
  visible from the client are only that (a) it is one-shot
  (`imported` gate) and (b) `bought` comes back from `state`, not
  from the upload — so for the import to mint premium claims the
  server would have to accept `p[]` entries from an account whose
  own `bought` is false. Whether it cross-checks is exactly the
  kind of thing that cannot be seen from here and was not probed
  (a sync is a state change). Highest-priority review item in
  this family.
- **`cpuend {id, rule, me, n, time}` — Low–Medium.** `me` is built
  by the same `Ya()` builder as `/api/match/result` (per-player
  stats clamped to [0, 999], `pz` clamped to [0, 10,000,000]),
  here describing a **CPU match the client ran locally**. `n` is
  the roster size and `time` the client's own match clock. The
  `cpustart` ticket `id` binds the report to a server-issued
  session — a better shape than `match/result` (which needs the
  two-step open/join) — but the content is as client-asserted as
  ever: a CPU match has no witnesses at all, honest or otherwise.
  What `cpuend` pays out (BP xp, presumably) is therefore bounded
  only by the server's per-ticket caps. UNTESTED-BY-POLICY.
- **`claim {t, lv}` — Low.** No amounts; the response is the new
  claimed arrays, so double-claims are a server dedupe question.
  The client also *predicts* the reward locally for the result
  modal (`{coins, gems, items, dup}` built from the local reward
  table) — display only; balances come from the response/`ce()`
  path via gifts.
- **`ticket {}` — Low.** Converts server state to a BP ticket;
  the client decrements its local counter optimistically and
  unshifts a locally-composed gift. As with `eco/shop`, the local
  record is a cache if and only if the server ledgers it.
- `login` / `state` / `hist` — Info. Read/check-in shapes; `hist`
  takes a season key (client-chosen among the shipped season
  table) and returns that season's record for the caller only.

### 1.3 `/api/blk/*` — the block system (4 actions)

Via `blkApi` (auth + `X-NE-V`). This family is the server half of
the block system whose RTDB half (`blocks/<uid>/<other>`) existed
since 1211; 1608 adds server-side *device-level* blocking
(`devBlk`), which is what `chk` is for.

| Action | Body | Caller / purpose |
|---|---|---|
| `sync` | `{}` | once per local day when the RTDB block list is non-empty (Net `presence` listener @704950): pushes the caller's RTDB block list into the server record |
| `add` | `{to}` | Net `block` @709431, alongside the RTDB `blocks/<me>/<to>` write and a best-effort cross-delete of `friends/<them>/<me>` |
| `del` | `{to}` | Net `unblock` @709815, alongside the RTDB remove |
| `chk` | `{uids: […≤12]}` | Net `devBlk` @711319: batches of 12, results cached 10 min in a `Map`; returns `{b: [uids that are device-blocked relative to the caller]}` |

Assessments:

- **`chk {uids}` — Low (privacy oracle, by design).** Any authed
  user can ask the server "which of these ≤12 uids share a device
  block relationship with me?" The answer is a boolean per uid.
  The honest client only asks about room rosters / friend lists,
  but the route as shaped is a batch oracle for device-linkage
  between the caller and arbitrary uids — it necessarily reveals
  that the target is (or is not) blocked *at device level*, which
  in context means "the server believes this account shares a
  device with an account I blocked". That is a modest information
  leak about other accounts' device clustering, inherent to the
  feature's client-side enforcement model: the client must learn
  the answer to enforce the block. Severity Low; noted because
  the same answer also feeds `roomBlocked()` / `blockCheck()`
  (lobby ejection, sweep 5 §1.4) — a server-side false positive
  ejects honest users, and the client cannot distinguish a server
  answer from a spoofed one (there is no spoofing path: the call
  is TLS + token; the point is the client treats the answer as
  ground truth with a 10-minute cache).
- `add` / `del` / `sync` — Info. Self-scoped (the target is a
  parameter, the block *owner* is the token). The dual-write
  (RTDB + API) means the two records can desync — `sync` exists
  precisely to repair that — but desync fails safe (a block that
  exists in only one store still blocks via the other path:
  RTDB for the `blk` message check, API for device-level).

### 1.4 `/api/neobo/st`, `/api/neobo/send {to: [uids]}` — Low

Via `W0` (auth + `X-NE-V`). "Neobo" is a friend-gifting verb new
in 1608. `st` (no body) returns `{sent: [uids already sent today]}`
for the friend-list UI. `send` is called in batches of ≤ 3 uids
(@1072026) and returns a per-uid result map `res{uid: "ok"|…}`;
the client then fires a push notification (`he(net, uid, "nb")`)
for each `"ok"`. The server error taxonomy is fully client-visible
(`Hr` @1051669): `notfriend` (recipient must be a friend), `dev`
(same-device accounts excluded), `full` (recipient's daily
receive cap), `sent` (sender's daily send already used), `ng`.
That taxonomy is the audit result: **the server checks friendship,
device-sharing, and both sides' daily caps** — the four checks a
gifting route needs, all observable from the client's error table
(CONFIRMED as client-visible strings; the checks themselves are
INFERRED from them, since no send was performed). Residual: the
*value* of a neobo is fixed server-side (no amount field), and
`sent` is per-account, so Sybil farming is bounded by the same
free-guest problem as invites (sweep 1, A2) plus the `dev` check,
which raises the cost to one device identity per account.
UNTESTED-BY-POLICY beyond the taxonomy.

### 1.5 `/api/survey/list`, `/api/survey/ans {id, a}` — Low

Via `X0` (auth + `X-NE-V`). `list` (no body) returns
`{list: [{done, s: {id, t, gift, qs[]}}]}` — survey definitions
are **server-supplied content**: id, title, gift descriptor, and
the question set. Rendering escapes server strings (`be()` HTML
escaper on `s.t` and the gift label, survey modal @1081463 area),
so the server-content channel does not add an XSS surface beyond
the operator's own control (CONFIRMED in code; the operator is
the content author, so this is a negative result, not a finding).
`ans` sends `{id, a}` where `a` is a map from question id to the
answer value (choice index or free text). Client-side gates:
required-question check and a profanity filter over free-text
answers (`使えない言葉が含まれている回答があります` — the same
local word list as chat). Both are UX gates; a modified client
submits unfiltered text, so any moderation the operator expects
must exist server-side (UNTESTED). The response carries `gift`,
which the client announces as delivered to the gift box — the
reward is server-granted on first answer, and one-answer-per-
account is a server dedupe question (`done` comes from `list`).
New trust boundary, small: the client now renders and collects
input for arbitrary server-defined forms. No amounts, no uids.

### 1.6 `/api/acct/reg {did}` — covered in sweep 5 §2.4; one addition

The `reg` call is made from Net `markLast` (@676294 area) — the
same login path that stamps `users/<uid>/last` and kicks off
`rpRun`. It is therefore once-per-login, not once-per-account-
creation, from the client's side; the server's `"reg"` refusal
(error + `msg`) is displayed as a modal that *suggests recovering
the old account instead*. Nothing in the client distinguishes a
brand-new account from a returning one for this call — the
server must be deciding newness from its own records (first-seen
uid). That is the right shape; the `did` it keys on remains
client-minted (S3, unchanged).

### 1.7 `/api/acct/follow` — full reconstruction (Medium, flagged in sweep 5 §3.2)

**Purpose (from the client).** When an account has been merged
into another by the operator, the old account's RTDB record
carries `users/<oldUid>/mergedTo = <newUid>`. On login, `pull()`
(@683627) reads the caller's own `users/<uid>` node; if
`mergedTo` is a string, the client sets
`this.merged = {from: <own uid>, to: mergedTo}` and schedules
`follow()` (once, guarded by `_fol`). While `merged` is pending,
`push()` **suppresses the `rank/<uid>` leaf** of the save update
(@693085) — a merged account's play must not reach the
leaderboard. If `follow()` ultimately fails, the modal says so
explicitly ("このまま遊んだ分はランキングに入りません").

**The call** (Net `follow`, @702626):

```
loop attempt = 0..2, while this.uid is still the starting uid:
  token  = auth.currentUser.getIdToken(forceRefresh = true)
  POST /api/acct/follow
    headers: Authorization: Bearer <token>, Content-Type: application/json
             (NO X-NE-V — direct fetch, not a helper)
    body:    {}                                   ← literally empty
  response handling:
    {none: true}            → merged = null; stop. (Server: no merge pending.)
    {ok: true, token, moved?} and uid unchanged
                            → auth.signInWithCustomToken(token)
                            → switched()  (full session teardown/re-login)
                            → toast: "…今のアカウント（ID …）に切り替えました"
                                     + moved ? "Googleの連携も今のアカウントへ移しました" : ""
    {error: "chain" | "target" | "ban"} → break (terminal, show failure modal)
    any other error / exception → wait 2.5 s × attempt, retry
after the loop without success → failure modal quoting the last error
```

**What the client proves about the server.** (i) Eligibility is
keyed entirely on server-held state: the request carries no
target uid, no merge id, nothing but the caller's token — so the
server must be reading `users/<caller>/mergedTo` (or its own
equivalent) itself. (ii) The error taxonomy names the server's
checks: `chain` (the merge target is itself merged — chains are
refused), `target` (the target account is missing/ineligible),
`ban` (one side is banned), `none` (no merge recorded). (iii)
`moved` shows the server can also transfer the Google link to
the target as part of the operation. (iv) The custom token it
returns signs the client into the **target** account with full
Firebase privileges — there is no scoped/degraded session.

**Assessment — Medium, CONFIRMED pattern, impact UNTESTED.**
Sweep 5's flag stands and the reconstruction narrows it: the
*only* client-influenceable input is the caller's own identity.
The attack therefore reduces to one question — **can a user cause
`users/<theirUid>/mergedTo` to name a victim?** From the client,
`mergedTo` is never written: it does not appear in `push()`'s
save update, in `acct` updates, or in any other client write in
the census (§3) — it is read-only data that only the server (or
an operator, or a rules hole on `users/<uid>` children) can set.
The 1349 rules model granted per-child self-writes under
`users/<uid>` for the known leaves (`save/rev/t/eco/bk/last/code/
created/acct`); if the real rules grant the *node* or a wildcard
child instead of an enumerated leaf list, `mergedTo` becomes
self-writable and `follow` becomes a full account-takeover
primitive: write `mergedTo = <victim uid>` on a throwaway, call
`follow`, receive a custom token for the victim. That is a
rules-shape question, and it is the single most consequential
unknown this sweep leaves open (carried into sweep 7's flip
table). No probe was made: calling `follow` with a real account
would be a token-minting attempt, and writing `mergedTo` would be
a write. **UNTESTED-BY-POLICY.**

Secondary notes: the retry loop mints up to 3 tokens per login if
the server answers `{ok, token}` repeatedly with a failing
`signInWithCustomToken` — each token is a full credential for the
target with a 1 h life; they are not stored by the client, but a
modified client in a legitimately-merged account can harvest
them. That is inherent to the merge design (the account *is*
theirs), not a separate finding.

### 1.8 `/api/eco/sync` + `/api/eco/rp` / `/api/eco/rpAck` — the reconciliation loop, reconstructed

This is the mechanism sweep 5 §2.2 identified as "the first
server mechanism that could close E1/E2 retroactively". The
client side, fully traced, is **two separate loops** that are
easy to conflate:

**Loop A — `sync` (pending-reward delivery + cheat warning).**

```
Triggers:
  • ui(app) bootstrap: yc() is called once before the inv listener arms (@569725)
  • Net presence(): subscribes onValue(inv/<uid>) — a server-written RTDB node.
      inv becomes non-null → Yf(inv) applies the server inventory blob to the
        local save (setChar/refresh/pubWrite side effects), then if this is the
        first delivery also re-claims Dot Rush chars via eco/drc.
      inv becomes null after having been non-null → yc() again.
  • App.srvResync() (inline-1 @169328) re-runs the same bootstrap after rp events.

POST /api/eco/sync {}          (via Ut; auth + X-NE-V; 15 s timeout)
Response:
  {got: [...]}   → non-empty only re-renders the UI in yc(); the rewards
                   themselves arrive via the inv/<uid> node / gift system,
                   NOT in this response body (yc @569028 reads nothing else
                   out of it except `warn`).
  {warn: <id>}   → Jf(): once per distinct warn id (localStorage ne_rw),
                   toast "試合中に不自然な動きや通信が記録されました。
                   続くと試合の報酬が保留になることがあります…" —
                   i.e. the server has flagged suspicious match data and
                   warns that rewards may be withheld.
```

So `sync` asserts **nothing** — the request body is empty and the
client sends no save data with it. Whatever the server reconciles,
it reads from its own side: the RTDB save/`eco` leaves the client
wrote via `push()`, the `match/result` intake, and its ledger.
The reconciliation is therefore *server-initiated forensics over
data the client already submitted*, not a negotiation. That is
the strongest possible shape for closing E1/E2 — and it means
the client can offer **no evidence** about whether forged values
are rejected, repaired, or merely logged. The `warn` path proves
detection exists for *match behaviour*; it says nothing about
save totals. **UNTESTED-BY-POLICY** (testing requires submitting
a forged save).

**Loop B — `rp` / `rpAck` (server-side save repair).**

```
Trigger: Net markLast(), once per uid per session (@676294), after the
         users/<uid>/last stamp. rpRun() self-throttles:
           _slim save → retry every 5 s (≤6); busy/none → see below.

rpRun():
  1. arc step: if a local archive exists (L()):
       POST /api/eco/arc {save: <archive>, ver: <build>}
       → if {ok && !foreign}: discard the archive (B()).
  2. POST /api/eco/rp {}
     Response branches:
       {busy}            → retry in 60 s (≤6 attempts total)
       {none}            → nothing to repair; retry in 600 s (≤6)
       {save, id, …}     → Z1(save) applies the server-supplied save string
                           to local state; if that marks state dirty, push()
                           writes it back to RTDB; only when nothing remains
                           dirty does the client acknowledge:
                             POST /api/eco/rpAck {id}
                           (If push() leaves state dirty, the ack is NOT sent —
                           the repair stays unacknowledged and presumably
                           will be re-offered.)
       {applied, d, bp, more} → srvResync() + refresh + rpNote() toast
                           summarising what the server restored:
                           BP level before→after, items, coins, gems,
                           match records ("戦績 N試合分"), gifts;
                           `more` switches the wording to the
                           pre-maintenance carry-over variant.
```

Findings from the reconstruction:

- **The ack discipline is correct.** `rpAck` is sent only after
  the repaired save has been applied *and* flushed back to RTDB;
  a crash mid-repair leaves the repair unacknowledged. Whoever
  wrote this understood at-least-once delivery. (Positive result,
  CONFIRMED in code.)
- **The repair channel is a server→client save injection by
  design**: `Z1(save)` replaces local progression with a server
  string, and `push()` then enshrines it as the client's RTDB
  save at the next revision. That is exactly what a repair must
  do — and it means the *effective* save of record is now
  contestable by two writers (the client's `push()` and the
  server's `rp`), arbitrated by revision/force counters
  (`adopt()` honours `force` from the server copy, @683852).
  A forged-save attacker (E1) now races the repair loop: the
  open question is unchanged (does the server's repair *reduce*
  forged balances?), but the mechanism to do so provably exists
  and runs every login.
- **`rp` is also a state oracle**: `{none}` vs `{save}` vs
  `{busy}` tells the caller whether the server currently holds a
  pending repair for them — i.e. whether they have been flagged
  for correction. Combined with `sync`'s `warn`, a cheating user
  gets a clean feedback signal for calibrating how much forgery
  the server tolerates. Low, inherent to any user-visible repair
  UX, but worth stating: the anti-cheat's detect signal is
  user-visible by design.
- `arc` (§1.1) runs *inside* this loop, before `rp` — the import
  of the archived save is step 1 of the same login pass that then
  applies server repairs. If `arc` imports generously and `rp`
  repairs conservatively, the net effect is still a mint. The two
  must be reviewed together server-side.

### 1.9 Previously-flagged routes, revisited with the deep pass

- **`/api/diag/send {d}`** (sweep 5 §3.4): the payload is now
  fully inventoried from `diag()` (@663182–665485): build stamp,
  bootstrap step/error code, retry count, long-poll flag, App
  Check presence flag, UA (180 chars), standalone/PWA flag,
  online flag, `navigator.connection.effectiveType`, client
  timestamp, plus probe results (site fetch + clock skew vs the
  `Date` header, RTDB `sys/minVer` fetch status, reCAPTCHA load,
  IndexedDB open, ID-token refresh, App Check token fetch).
  It is a connectivity self-report with no uid field (identity,
  when present, is the token). The unauthenticated-acceptance
  concern from sweep 5 stands as INFERRED; the payload contains
  nothing that would make log injection worse than the usual
  self-report kind, and several fields (skew, probe statuses)
  are genuinely diagnostic. No change to the Low rating.
- **`/api/m/t {m}` → `import(/api/m/<t>/<f>)`** (map ticket,
  `chunk-WU2QQ5VM.dec.js` `V0()` @175387): request is
  `{m: mapId}` with auth + `X-NE-V` and `credentials:"omit"`;
  the response `{v, t, f, x}` is checked for `v === 202612061608`
  (the build stamp as a **number** here) before the import, and
  the module's export named `x` is taken as the map; the module
  may also set shared `__rs`/`__pk` hooks (`Ze()`). Two notes:
  (i) the version check is a *client* gate — a custom client
  imports whatever the server names, so the ticket's real value
  is server-side (it decides which module a given account/build
  gets); (ii) `t`/`f` are passed through `encodeURIComponent`,
  so the path traversal shape one might fear from a two-part
  server-supplied path is closed in the client. The trust
  observation from sweep 5 §3.3 stands (server-delivered JS is
  part of the TCB), with the addition that map modules are now
  **per-account ticketed** rather than static files — the server
  can serve different map code to different users, which cuts
  both ways (targeted fixes; targeted anything).
- **`/api/pack/list` + `/api/pack/m/<id>?h=`** (inline-1 `rs()`
  @44983): the list call attaches the ID token **only** when
  `net.canDebug` (`?t=`), matching sweep 5; the module import
  re-uses the list's server-supplied `h` verbatim as a query
  param (a content hash the server chose), plus `&t=` in debug
  mode. `v === build` is checked on the list. A pack's `default`
  export is executed immediately (`as()`), gated by a run-once
  id set and an optional `pre` timestamp window. No client-side
  integrity check on the module body beyond the server-issued
  `h` echo — the hash is an identifier here, not a verification:
  the client never hashes the received module. CONFIRMED.
- **`/api/adm?t=<token>`** (inline-1 `admin()` @166935): loaded
  only when `net.isAdmin`; the module's `adminPanel(app)` export
  is invoked with the full app object. Token-in-URL exposure as
  per sweep 5 §3.3. One addition: the import promise is cached
  (`_admP`) and only reset on failure, so a single token fetch
  serves the session — the token still transits the URL (and any
  logs) once per session.

### 1.10 Live probes for this sweep (read-only, unauthenticated)

From this VM, 2026-12-07 JST. POSTs carried `{}` and no token;
they were rejected at the gate and changed nothing.

| Probe | Result |
|---|---|
| POST (no Origin, no token): `eco/sync`, `eco/gacha`, `eco/rp`, `survey/list`, `survey/ans`, `blk/chk`, `blk/sync`, `neobo/st`, `neobo/send`, `acct/follow`, `acct/reg`, `m/t`, `diag/send` | 403 `{"error":"origin"}` — the sweep-1 gate order (Origin first) holds on **all** new families |
| POST (no Origin, no token): `bp/state`, `bp/sync` | 405 `{"error":"method"}` — see anomaly note |
| POST (Origin ok, no token): `eco/sync`, `bp/state`, `survey/list`, `blk/chk`, `acct/follow`, `m/t` | 401 `{"error":"auth"}` — auth gate intact on the new families, including `follow` |
| GET: `eco/sync` | 405 `{"error":"method"}` |
| GET: `acct/follow`, `survey/list` | 404 `{"error":"not found"}` — these handlers exist only as POST (Pages `onRequestPost` shape); the sweep-1 SPA-fallback behaviour does not apply to them |

**Anomaly (INFERRED):** the `bp` family answers a POST without an
Origin header with `405 method` instead of `403 origin`, while
answering the same POST *with* an Origin (and no token) with
`401 auth`. The other families check Origin first. The bp handler
therefore appears to run its method check — or a different first
check that reports as `method` — before the Origin gate. This is
a fingerprint of a separately-written Function (consistent with
the family's other differences: no client timeout, injected
`season`, its own retry semantics), not a security issue by
itself: with Origin present the auth gate held, and no bp route
was reachable unauthenticated in either ordering.

---

## 2. Parser robustness re-audit (C-3 remainder)

Sweep 5 §1.8 closed two of C-3's three items (`netBin` length
gate, safe `atob`) and explicitly left the third — `applySnap` —
un-audited. This section audits the whole inbound parsing stack
of 1608 as a system: RTDB values and hub messages are already
JSON-parsed by the Firebase SDK / `JSON.parse` before the game
sees them, so the interesting questions are shape validation,
numeric coercion, and exception containment per decoder.

### 2.1 The inbound paths and their first-line checks

| Path | Transport | First-line validation | Dispatch |
|---|---|---|---|
| Host `snap` object | RTDB `rooms/<code>/snap` onValue, or hub reliable channel | none at the Net layer: the value is emitted verbatim (`emit(cN)`, sub @740029) when the writer is the host and no hub link exists | `App.onRoom` → `Game.onNet` → `applySnap` (try/catch, §2.3) |
| Host `c` frame (base64) | RTDB `rooms/<code>/c` onValue | `zh()` safe-base64 (sweep 5) | `onRoom {t:"bin"}` → `netBin` |
| Guest `s/<uid>` frames | RTDB onChildAdded/Changed | value must be a string not starting `L\|`; `zh()` | host's `netBin(frame, uid)` |
| Hub binary | RTCDataChannel `onmessage` | size ≤ 480 B, flood counter (>80 msgs / 1 s window, `bad > 3` → peer dropped) | `inBin` (sender must be host, or receiver is host) → `netBin` |
| Hub JSON | RTCDataChannel `onmessage` | size ≤ 10,000 chars, same flood counter, `JSON.parse` in try/catch | `inMsg` (identity = connection key) |
| Room `m` pushes | RTDB onChildAdded (post-join watermark) | per-kind shape filter (§2.5) | `emit` → `onRoom` / `onNet` |
| Room `start` object | RTDB onValue | `started` latch only; **no shape check** (§2.6) | `emit` → `onRoom "start"` |

### 2.2 `netBin` — CLOSED (verifies sweep 5)

1608 `Game.netBin` (@1468236): requires `ArrayBuffer`,
`byteLength ≥ 2`; XORs in place (`xorWire`); reads `count` at
byte 1 and **drops the whole frame unless
`byteLength ≥ 2 + count*12`**. The record loop then reads only
within the gated region: slot byte → `ents[slot]` (absent,
own-player (`pl`), or non-movable entities are skipped), and all
numeric fields are `DataView` reads at fixed offsets. Every
decoded value is inherently finite and bounded (Int16/400 ⇒
±81.9 m; Int8/10 ⇒ ±12.7 m/s; yaw/anim/flags are bytes) — **NaN
and Infinity cannot be produced by this decoder at all**.
Trailing bytes beyond `count` records are ignored. Remaining
theoretical throw sites inside the loop are invariant violations
of the game's own state (`ent.nb` is unconditionally an array for
movable entities; `mvCheck` operates on the decoded numbers
only), not attacker-controlled shapes. The one uncaught-caller
note: `onRoom`'s `bin` branch calls `netBin` without a try/catch
(inline-1 @203020), so an invariant throw would surface in the
hub/RTDB callback — but with the length gate there is no longer
a *remote-controlled* throw to surface. C-3's netBin item is
closed, not merely mitigated.

### 2.3 `applySnap` — the throw is contained; the shape holes remain

1608 changed `applySnap` (@1480199) in two ways that matter:

1. **It now pre-processes through `snapCheck`** (@1020931), a
   guest-side witness filter that runs *before* any field is
   applied (client mode only). §2.4 details what it validates.
2. **Its only caller wraps it in try/catch**: `Game.onNet`
   (@1482850) — `try { this.applySnap(msg) } catch (e) {
   this.snapErr = (this.snapErr||0)+1; if (snapErr<4)
   console.warn("snap", e) }`. The C-3 failure mode "uncaught
   exception in the snapshot path" is therefore **closed as an
   exception-propagation issue**. What remains is a *partial-
   application* issue, below.

**Throw sites still present inside `applySnap`** (all CONFIRMED
by reading; each aborts the apply at that point):

- `Ys[mi.k][0]` / `He[mi.k][0]` — an unknown mission kind `mi.k`
  still throws a `TypeError` (reading `[0]` of `undefined`).
  `snapCheck` does **not** validate `mi` at all. This is C-3's
  original example, still live in 1608.
- `for (let x of snap.gb)` — a non-iterable `gb` (e.g. a number
  or a plain object) throws; `gb` is not shape-checked.
- Element-shape derefs in the bulk sections: `it[]` entries are
  indexed (`e[0]`, `e[4]`) without an array check (a `null`
  entry throws); `e[]` entries likewise (`e[0]`, `e[3]&1`, …),
  although entries for nonexistent slots are skipped via
  `ents[i]`; `rp`/`rn` are used via `.forEach` after only a
  truthiness check (a non-array truthy `rp` throws).
- `applyX` (treasure, @1222729): `tr[]` entries are
  **destructured** (`([k, on, x, y, z, si], i) => …`) — a
  non-iterable entry throws; `cs[]` entries are indexed and
  `.slice`d (a non-array throws).
- `applyInf` (infection, @792900): `ix.e[]` entries indexed
  without checks (`null` throws); `ix.tr[]` entries call
  `entry.slice(8, 12)` — a non-array entry throws.

**Partial-application semantics (the residual finding, P-0).**
`applySnap` applies fields in a fixed order — `rem`, `fz`,
`done`, `gb`, `ex`, `mi`, `rp`, `rn`, `it`, `e`, then
`applyX`/`applyInf` — with no transactionality. A throw at the
`mi` step leaves `rem/fz/done/gb/ex` updated and `it/e` stale
for that snapshot. Because snapshots are full-state and periodic
(~1 s), a *transiently* malformed snapshot self-heals on the
next one. A **persistently** malformed field (e.g. a host whose
`mi.k` the guest's build doesn't know — the forward-compat case,
not just malice) makes every snapshot throw at the same point:
the guest's entity *states* (caught/jailed/prize/…) freeze for
the whole match while positions keep flowing over `c`. The
guest is not crashed and can leave; the match view is silently
wrong. Severity Low (attacker class is the host, who already
controls the snapshot content entirely — this is a robustness/
compat defect more than a security one), CONFIRMED in code.
The `snapErr` counter is incremented but never acted on (no
threshold, no host distrust, no UI) — it is telemetry only.

### 2.4 `snapCheck` — what the new pre-filter does and does not do

`snapCheck` (@1020931) is primarily an anti-cheat witness (it
feeds `endCheck`, sweep 5 §1.11), but it is also now the only
shape validation a snapshot gets. It **rewrites the snapshot in
place** before `applySnap` sees it:

Validated / repaired (CONFIRMED):
- `rem`: must be finite, within `[0, total+2]`, and not jump
  forward implausibly vs. the previous snapshot; violations are
  replaced with a decayed previous value and tallied (`wit.sn`).
- `done[]`: a slot once done cannot become un-done.
- `e[i][0]` (state string): must be in the known state list
  (`ou`), else replaced with the previous/own state; state
  regressions are filtered (escaped is sticky; caught→escaped
  requires a witnessed release; free-after-caught is deferred
  through `snPend` pending a capture record).
- `e[i][1]` (prize): must be finite and ≥ 0 (else previous);
  cannot decrease (escape rule); hunter prizes capped by
  `I0(game)`; runner prizes capped by a rate envelope
  (100/s × elapsed×1.3 + 3 s, + escape bonus, + a 40 s-rate
  bonus window) — over-envelope values are clamped, and the
  excess is tallied differently depending on whether the
  beneficiary is the host (`wit.pz` vs `wit.sn`).
- It keeps a 2-deep snapshot history (`snH`) keyed by host uid;
  a host change wipes the history.

**Not validated** (CONFIRMED by absence): `mi` (kind, `o`, `c`,
`h` shapes), `gb`, `it[]` entry shapes, `e[]` entry shapes
beyond `[0]`/`[1]` (`[2]` items bitfield goes through the
tolerant `Hf()` decoder, §2.7; `[3]` flags are bit-tested, which
coerces; `[4]`–`[7]` are assigned verbatim), `rp`/`rn` array-
ness, `fz` (assigned verbatim to `freezeT` — a non-numeric `fz`
makes freeze comparisons false, i.e. *no freeze*, a fail-open),
and the `ix`/`tr`/`cs` extension blocks. `snapCheck` itself is
defensively written for the fields it touches (it guards
`Array.isArray(e)`, per-entry `Array.isArray`, and missing
history), and it runs inside the same try/catch via `applySnap`.

Net: for the fields the developers chose to witness, 1608's
snapshot path is genuinely robust — finite, bounded, monotone.
For the fields they didn't, it is exactly as trusting as 1211's.

### 2.5 The `m` filter and `inMsg` as parsers

The RTDB `m` dispatch (@733594) is a per-kind shape filter, and
in 1608 it is stricter than the game layer below it:

- Envelope: value must be truthy, `from !== own uid`,
  `typeof t === "string"`, and `to` (if present) must name the
  receiver.
- `chat`: `x` must be a string; truncated to 60 chars.
- `emo`: `e` must be a string of length < 16.
- `rdy`: sender must be on the roster and the room started.
- `rq` (host-bound): kind must be in the `$h` whitelist; `i`
  must be null or an integer in [0, 32); payload must pass the
  `Sh()` shape check; then `rqOk` (replay window + flood cap,
  sweep 5 §1.3) before dispatch.
- Everything else (`snap`/`ev`/`end`/…): requires
  `from === room.host`, with the `end`-from-`hubUid` carve-out;
  `ev` additionally passes a `q`-sequence dedupe (`dup()`).

The hub path (`inMsg`, @741356) is the same logic keyed on the
**connection identity** instead of the `from` field: `snap`/`ev`/
`end` are accepted only when the *peer* is the host. (This is
why sweep 5 §2.1's C-1 residual is specifically an RTDB-path
problem: on the hub path there is no `from` field to forge.)

Parser verdict for both: no uncaught-throw surface of their own
(they only read scalar fields of an already-parsed object, with
type checks before use); the objects they forward are then
handled by `onRoom`/`onNet`, whose robustness is §2.3/§2.6.

### 2.6 Two unguarded derefs outside the snapshot path

**P-1 — `endWith` assumes `end.r.list[mySlot]` exists (Low–
Medium, CONFIRMED).** `Game.onNet`'s `end` branch (guest side)
runs, in order: `this.over = true`, `srvResult(r, slot)`
(guarded — it returns early if `!r.list`), then
`endWith(r)` — which begins `let me = r.list[this.player.slot]`
and immediately reads `me.prize / me.catches / me.st`.
`endWith` (@~1483k, `["endWith"]`) has **no guard and no
try/catch anywhere on this path**. An `end` whose `r` lacks a
proper `list` (or whose list is shorter than the guest's slot)
throws a `TypeError` *after* `over` has been set: the guest
never reaches `App.onEnd`, the result screen never renders, and
since `over` also stops further `onNet` processing, the guest
is soft-locked in a finished-but-not-ended match until they
reload or the room dies. Reachability: the `end` sender is the
host (RTDB path: `from === host`; hub path: the host peer) or
anyone who can forge `from` on the RTDB path (C-1). A merely
*buggy* or version-skewed host triggers it without malice.
This is the one place in the 1608 inbound stack where a
malformed message has a **persistent** effect on the receiver.

**P-2 — `onRoom "start"` dereferences `cfg.roster` unguarded
(Low, CONFIRMED).** The RTDB `start` subscription emits the raw
value; `App.onRoom`'s `start` case (inline-1 @203020) calls the
tolerant `Ts(cfg, room)` (which no-ops on non-array rosters) and
then immediately does `cfg.roster.findIndex(...)`. A `start`
value with a missing/non-object `cfg`, or a non-array
`cfg.roster`, throws a `TypeError` inside the Firebase
`onValue` callback — which is **not** wrapped in try/catch at
either layer. The Net layer has already latched
`room.started = true` and run `pickHost`/`hostWatch` before the
emit, so the guest is left in a started room whose game never
starts, and the same value re-throws if the node changes again.
Reachability: `start` is written by the room creator/host in a
root update (census W3); rules-model-wise it is member-writable,
so a malicious *member* may be able to write a malformed `start`
directly (INFERRED on rules) — a wider attacker class than P-1's
host. Containment of an exception inside a Firebase JS SDK
listener is not documented behaviour; in practice each event is
dispatched separately, so later events likely still arrive
(INFERRED) — the room is nevertheless wedged for that guest.
The related known-`map` failure from sweep 3 (unknown map id →
guest stuck on loading) has changed shape in 1608: map loading
now goes through the `/api/m/t` ticket (§1.9), whose failures
throw inside `startGame`'s async flow; the guest-visible result
is the same loading-screen wedge, reached by an error path
rather than a constructor crash.

### 2.7 NaN / Infinity propagation — where non-finite values can live

- **Binary path (`c`/`s`): impossible** (§2.2 — fixed-width
  integer decodes only).
- **`Hf()` items bitfield** (snap `e[i][2]`, @1241881):
  `n > 0 ? n|0 : 0`, then base-`co` digit extraction with a
  table lookup guarded by existence. Strings/objects coerce to
  0 or NaN→0 (`NaN|0 === 0`). Tolerant by construction.
- **Snapshot numerics outside `snapCheck`'s remit**: `mi.t/T`
  are assigned verbatim (mission timer displays; NaN renders as
  a broken timer, nothing persists); `it[]` coordinates are
  assigned verbatim to item objects (a NaN coordinate makes the
  item unrenderable/unreachable — local cosmetic); `rp[]`/`rn[]`
  values are assigned verbatim into per-slot arrays consumed by
  HUD/physics helpers (NaN propagates into rescue-progress
  display; the values are re-sent fresh each snapshot, so
  nothing accumulates); `e[i].card/catches` assigned verbatim
  (`catches` feeds counters, not currency).
- **Persistence check**: none of the unvalidated snapshot fields
  are written into the local save by the apply path. The one
  economically meaningful number, `prize`, is exactly the one
  `snapCheck` bounds (and `endCheck` re-bounds at report time).
  A non-finite `prize` in a non-escape rule is only subject to
  the finite/≥0 repair, not the envelope — noted for
  completeness; the `end` packet's own `pz` is clamped again in
  `Ya()` ([0, 10,000,000], stats [0, 999]).

### 2.8 DoS reachability summary

| Surface | Attacker needed | Effect on receiver | Containment |
|---|---|---|---|
| Malformed `snap` (`mi.k`, `gb`, entry shapes) | host (or C-1 forger on RTDB path) | that snapshot partially applies; persistent bad field ⇒ entity states freeze for the match | try/catch in `onNet`; `c` stream unaffected; no crash |
| Malformed `end.r.list` (P-1) | host / C-1 forger | **soft-lock**: `over` set, result screen never renders | none — no try/catch; reload required |
| Malformed `start` (P-2) | host/creator; possibly any member (rules-dependent) | game never starts for the guest; exception in the RTDB callback | none at either layer |
| Short/garbage binary frame | any hub peer / any room member via `s/` | none in 1608 | length gate in `netBin`; safe `atob` |
| Hub JSON flood / oversize | hub peer | dropped messages; peer dropped after `bad > 3` | size caps + flood counter in `onmessage` |
| `rq` flood (RTDB or hub) | any member | host CPU only | kind whitelist + `Sh()` + `rqOk` flood cap (15/s) with `sus` tally |

The pattern: 1608 hardened the *high-frequency* parsers (binary
stream, snapshot numerics) thoroughly, and the remaining throw
sites sit on the *low-frequency* control messages (`start`,
`end`) where a single malformed message has session-level
effects precisely because those handlers latch state before
they validate.

---

## 3. RTDB write census — 1608 update

Method: every `["r"](...)` ref construction, every root
`update(ref("/"), …)`, and every wrapper call (`set` / `update` /
`push` / `remove` / `runTransaction` / `onDisconnect`) in the
decoded main chunk was re-tabulated and compared against the
1349 census in `rtdb-rules-model.md` §1. (The full 1608 rules
re-model, with an updated candidate rules JSON, is sweep 7;
this section records only the census deltas and what they do to
the existing flip table.)

### 3.1 Root multi-path updates

| # | 1349 | 1608 delta |
|---|---|---|
| W1 (save) | `users/<uid>/{save,rev,t,eco,bk}`, `rank/<uid>`, `backups/<uid>/<day>` | **Shape unchanged.** Two details: the `rank/` leaf is **suppressed while a merge is pending** (`this.merged.from === uid`, §1.7), and on the failure-retry path the client clamps balances to the *server-known* `eco` + fixed deltas (300,000 coins / 20,000 gems / 100,000 xp / 5,000,000 total, @693085) before retrying — the retry is a second, differently-shaped write of the same leaves |
| W2 (mkRoom) | `{rooms/<code>/meta, rlim/<uid>}` (+ `lobby/<code>`) | meta gains the `own: <creator uid>` leaf (sweep 5 §1.6); `freeCode` is 6-digit / 8 tries / throw (ibid.) |
| W3 (start) | `{start, host, meta/phase}` (+ lobby delete ≤1211) | **Split**: the root update is now only `{rooms/<code>/start, rooms/<code>/host}`; `meta/phase = "game"` is a separate follow-up `set`, and the public-room `lobby/<code>` delete is a separate `remove` issued only when `!priv` (Net `send`, @741879 area). The atomicity the 1349 model relied on (M8) is weaker: there is now an observable window where `start`+`host` exist but phase is still `"lobby"` |
| W4 (friends) | both-direction `friends/<a>/<b>` writes | unchanged |
| W5 (block) | `blocks/<me>/<them>` + `friends/<me>/<them>: null` | unchanged in RTDB; **plus** the `/api/blk/add` side-channel (§1.3) and a best-effort `remove(friends/<them>/<me>)` |
| W6 (owner bootstrap) | `sys/owner`, `admins/<own uid>` | unchanged (still shipped, still inert while owner is set) |
| W7 (news) | `news/<id>`, `newsImg/<id>` (staff) | unchanged |
| W8 (secret/redeem) | `secret/<CODE>/used`, `redeem/<CODE>/<uid>` | **GONE from the client.** Redemption moved to `/api/eco/code` (§1.1). No client in 1608 writes either path |
| W9 (unban cascade) | `devBans/<did>: null` ×n (staff) | unchanged |
| **W10 (join) — NEW** | 1349: bare `set(players/<me>)` | 1608 joins with a root update `{rooms/<code>/players/<me>: pdata, jlim/<me>: serverTimestamp}` (@730351) — the same *coupling* pattern as W2's `rlim`. Party joins use the identical shape (@1726289). Reconnect/resume, by contrast, is a bare `update(players/<me>, {…pdata, at})` with **no** `jlim` leaf (@1728249) |

### 3.2 Single-path writes — deltas only

| Path | Delta in 1608 |
|---|---|
| `rooms/<code>/hb` | **NEW.** Host writes `set(hb, serverTimestamp())`, throttled to 3 s (`hostBeat`, @737345). Read by guests via `hostStale` logic (indirectly — staleness is judged from `snap`/`hostAt` timing in the game layer; `hb` itself is subscribed by `hostWatch`'s sibling logic) |
| `rooms/<code>/host` | Now also written standalone by `claimHost` (`set(host, own uid)`, ≤8 retries, @737084) in addition to W3; guests validate claimants client-side in `adoptHost` (roster member ∧ `act`) |
| `rooms/<code>/players/<me>` | Join payload changes: `pri` is now the capability score (sweep 5 §1.2), `v` is the 1608 stamp, `xm` (cross-game keys bitmask) is included when set; `update` leaves now also include `act` toggles from `away()`/`resume()` (@738295 area) |
| `users/<uid>/social` | **NEW leaf.** `set(users/<uid>/social, {vis, …})` from Net `social()` (@707645 area), alongside the existing `status/`presence writes |
| `apr/<uid>` | **NEW root.** Presence record `{st, vis, t}` written by `aprWrite` (@704054) with an `onDisconnect` remove — a second presence node duplicating `status/<uid>`'s shape (both are written; `deleteAccount` cancels `onDisconnect` for `sess/seen/status/apr` together) |
| `inv/<uid>` | **NEW root, read-only for clients.** The client only subscribes (`onValue`); no write site exists in any chunk. Writer is the server (INFERRED — it is the eco-delivery node of §1.8 Loop A) |
| `blocks/<uid>/…` | Now also *read* cross-user in a new place: the `blk` message handler does `get(blocks/<sender>/<me>)` (@733594) — the read the 1349 model already implied for `blockedWith()` |
| `gifts/<uid>/<cid>/got` | The self-claim write is **gone**; claiming is `/api/eco/gift` (§1.1). `gifts/` and `giftAll` are subscribe-only in 1608 |
| `lobby/<code>` | Host's `{n}` update unchanged; the create/delete shapes unchanged |
| `sess/ seen/ status/` | unchanged (plus `apr/`, above) |
| `codes/<code>` | unchanged (`runTransaction` claim) |
| `inquiries` | unchanged (`push`) |
| `rooms/<code>/m` | New kinds on the same node: `rdy` (sweep 5 §3.6) only; `blk` semantics changed (sweep 5 §1.4). `q`-sequenced `ev` pushes unchanged in shape |

### 3.3 What the deltas do to the flip table (`rtdb-rules-model.md` §5)

- **§5.4 (`m.from` validate) — unchanged, and now load-bearing
  for P-1.** The census confirms every honest `m` push still
  sets `from` to the writer's uid, so the one-line validate
  remains expressible and absent-or-present exactly as before.
  P-1 (§2.6) adds a second consequence to the same missing
  line: a forged `end` no longer needs a well-formed `list` to
  hurt a guest — a *malformed* one soft-locks them.
- **§5.5 (host claim) — client side closed further, rules side
  unchanged.** `adoptHost`'s roster∧`act` validation (sweep 5
  §1.5) plus the new `hb` heartbeat means an overwritten claim
  no longer moves honest guests *even if the rules allow the
  overwrite*. The rules question is now mostly about `snap`/`c`
  gating (M7's claim check), not about guest belief. The flip
  downgrades from "host takeover without waiting" to "claim
  squatting / migration interference" (INFERRED): a member who
  overwrites `host` with their own uid and then goes silent
  forces guests through `hostStale` re-election cycles; they
  cannot be *believed* as host by 1608 guests unless they are
  also the roster's elected pick.
- **§5.6 (mkRoom stomp) — one new datum.** `meta` now carries
  `own`. A create-only rule can now also be an *owner* rule
  (`own == auth.uid` on update) without breaking any honest
  flow in the census — the honest client never rewrites another
  room's meta. This makes the closed variant *more* expressible
  than in 1349; it does not make it measured. Verdict stays
  "favored closed, weakly".
- **New flip — the `jlim` coupling (W10).** 1349 measurement M6
  proved a bare `set(players/<me>)` succeeds. In 1608 the honest
  join *never* performs a bare set — it always couples the
  players leaf with a fresh `jlim/<me>`. Two rules variants fit:
  (a) the coupling is decorative (rate limiting is read from
  `jlim` by Functions, writes are as before), or (b) room-join
  creation is now rlim-style coupled like room creation (D2),
  and M6's bare set would be **denied** in 1608. The variants
  differ observably — variant (b) breaks pre-1608 custom clients
  (including the reference client, sweep 5 R3) at the rules
  layer, not just the wire layer — but distinguishing them
  requires a write probe, which is prohibited. **UNTESTED.**
  The resume path (bare `update` on an *existing* entry, no
  `jlim`) proves only that updates are not coupled; creation
  is the open case.
- **§5.1 (friends), §5.2 (rankPurge), §5.3 (sweep), §5.7
  (save/rank) — unchanged.** The write shapes they depend on
  are byte-identical in the census. §5.7 in particular: W1's
  shape surviving unchanged, *plus* the new server-side loops
  of §1.8, is exactly the "client open, server unknown" state
  sweep 5 reported.
- **`secret/<CODE>/used` (§5.8) — moot.** The write is gone
  from the client (W8); the flip is retired, not closed — if
  the path is still writable, only non-client writers remain.

---

## 4. New-feature inventory — where the +25 % went

Sweep 5 measured ~14,951 statement chunks in 1608 vs 11,997 in
1349. The growth, inventoried from the decoded chunks (features
whose code is new or substantially new in 1608):

| Feature | Where | New trust boundary / input surface |
|---|---|---|
| Server economy (`/api/eco/*`, `inv/<uid>`, repair loop) | main chunk | §1.1, §1.8 — the big one: server ledger + server→client save injection |
| Battle pass server state (`/api/bp/*`, CPU tickets) | main chunk | §1.2 — one-shot state import (`sync {f,p}`); witness-less CPU match reports (`cpuend`) |
| Block system server half (`/api/blk/*`, `devBlk`) | main chunk | §1.3 — server as device-linkage oracle; client enforces server answers |
| Neobo friend gifting (`/api/neobo/*`) | main chunk | §1.4 — value transfer between accounts, server-capped |
| Surveys (`/api/survey/*`) | main chunk | §1.5 — server-defined forms rendered/collected by the client; free-text egress to the server |
| Party system | main chunk (@1726k) | Reuses `rooms/<code>` as the party container: leader writes `rooms/<code>/meta/go {c: <room code>, at, by: leaderUid}`; members follow it into matches. New surface: the `go` signal is trusted on `by === leader` + a 5–6-digit code shape + freshness (2 s skew) — all *value* checks on an RTDB node any party member can write (party-`m` has the same `from` model). A forged `go` can drag party members toward an attacker-chosen room code — bounded by the normal join flow (they land in that room's lobby, nothing more), so Low; but it is a new C-1-class value-trust in a new feature |
| Map tickets (`/api/m/t`) | engine chunk | §1.9 — per-account server-delivered map code |
| Content packs (`/api/pack/*`) | inline UI module | §1.9 — server-delivered JS, hash-as-identifier |
| Gacha cinema (`gachacine-6QTLZFAS.js`) | satellite chunk | Presentation only: **no `fetch`/XHR/WebSocket in the chunk** (grep-verified). It renders the server-rolled result; it does not roll |
| Dive (`dive-2EYLNBA5.js`) | satellite chunk | Presentation/gameplay only: no network calls (grep-verified), same verdict as sweep 5's satellites |
| `share-BMZ24FSG.js` | satellite chunk | Clean per sweep 5 §3.7 — not re-audited here, per scope |
| `signdata_hi-GQLLENDV.js` | satellite chunk | Data-only per sweep 5 §3.7 — not re-audited here, per scope |
| Diagnostics (`diag()` → `/api/diag/send`) | main chunk | §1.9 — unauthenticated-accepting self-report (INFERRED) |
| Second presence node (`apr/`) + `users/<uid>/social` | main chunk | §3.2 — more per-user state readable by the same audiences as `status/`; no new writer class |

Net assessment for §4: the +25 % is dominated by *serverisation*
(economy, BP, blocks) and *content plumbing* (tickets, packs,
cinema) rather than by new peer-to-peer surface. The only new
peer-facing trust is the party `go` signal, and it inherits the
room system's existing value-trust model rather than inventing
a worse one. The genuinely new *classes* of boundary are all
client↔server: state import (`bp/sync`, `eco/arc`), save repair
(`eco/rp`), and code delivery (`m/t`, `pack`, `adm`) — i.e. the
attack surface moved to exactly the components that do not ship
(the Functions), which is the recurring theme of all six sweeps
stated in its 1608 form.

---

## 5. Scoreboard for this sweep

| Item | Verdict |
|---|---|
| `/api/eco/arc {save}` import | **Medium — largest eco assertion surface; UNTESTED-BY-POLICY** (§1.1) |
| `/api/bp/sync {f, p}` one-shot import | **Medium — premium-track import question; UNTESTED-BY-POLICY** (§1.2) |
| `/api/acct/follow` | **Medium — pattern CONFIRMED, reconstruction complete; exploitability hinges on whether `users/<uid>/mergedTo` is self-writable under the real rules (UNTESTED-BY-POLICY)** (§1.7) |
| `/api/eco/sync` + `rp`/`rpAck` | Sound client shape (empty-body sync; ack-after-flush repair); server verdict on forged saves still **UNTESTED-BY-POLICY**; repair/`warn` is a user-visible detect oracle (Low) (§1.8) |
| `/api/bp/cpuend` | Low–Medium — ticketed but witness-less client-asserted CPU results (§1.2) |
| `/api/blk/chk` | Low — device-linkage oracle, by design (§1.3) |
| Remaining eco/bp routes, neobo, survey | Low / Info — ids and indexes only; server taxonomies show the right checks exist (§1.1–1.5) |
| Gate stack on new families | **Held** in live probes: Origin → auth everywhere; bp family checks in a different order (405 anomaly, INFERRED separate handler) (§1.10) |
| C-3 `netBin` / `atob` items | **Closed** (verified in 1608 code) (§2.2) |
| C-3 `applySnap` item | Exception propagation **closed** (try/catch + `snapCheck`); shape holes remain for `mi/gb/it/e/rp/rn/ix/tr/cs`; partial-apply + persistent-bad-field state freeze (P-0, Low) (§2.3–2.4) |
| P-1 `endWith` unguarded `list[slot]` | **New — Low–Medium, CONFIRMED**: malformed `end` soft-locks the guest after `over` latches (§2.6) |
| P-2 `onRoom "start"` unguarded `cfg.roster` | **New — Low, CONFIRMED**: malformed `start` throws uncaught in the RTDB callback; room wedged for the guest (§2.6) |
| NaN/Infinity | Impossible on the binary path; cosmetic-only on the snapshot path; the economic number (`prize`) is the bounded one (§2.7) |
| Write census deltas | W3 split; W8 retired; W10 `jlim` join coupling (**new flip, UNTESTED**); new nodes `hb`, `apr/`, `inv/`, `users/<uid>/social` (§3) |
| New features | Growth is serverisation + content plumbing; only new peer trust is the party `go` signal (Low, C-1-class) (§4) |

*End of sweep 6. Companion documents: sweep 7 (RTDB rules model,
1608 update) and sweep 8 (reference-client 1608 update), sweep 9
(misc surface), same directory.*
