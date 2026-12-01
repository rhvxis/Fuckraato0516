# Neon Escape — /api/* (Pages Functions) vulnerability audit

Build audited: 1.0.1+202612011211 (decoded chunk `chunk-VXXKEJTP.dec.js`).
Live probes run 2026-12-01 against `https://neon-escape.pages.dev` with a
fresh throwaway anonymous Firebase guest account (uid `qUeL…Wy1`), using
read-only or malformed-body requests only. Raw probe log:
`vuln-api-probes.json` (same directory). Probe script:
`tools/wire/api-audit-probe.js`.

**CONFIRMED** = observed in client code or in a live response.
**INFERRED** = reasoned from client code / error behaviour, not directly
observed server-side. **UNTESTED-BY-POLICY** = a meaningful probe would
have created, paid, deleted, redeemed, sent, or recorded something.

---

## 1. Cross-cutting findings

### 1.1 The gate stack is Origin → Firebase ID token → per-route checks (CONFIRMED)

Every `/api/*` route probed applies, in order:

1. **Origin allowlist** — exact string match on `https://neon-escape.pages.dev`.
   Missing, foreign, subdomain (`foo.neon-escape.pages.dev`), suffix-spoof
   (`neon-escape.pages.dev.evil.example`), `http://`, trailing-slash,
   uppercase-host, and `null` origins all return `403 {"error":"origin"}`.
   The check runs *before* auth (a request with no Origin and no token gets
   403, not 401).
2. **Firebase Auth ID-token verification** — `Authorization: Bearer <JWT>`
   from `auth.currentUser.getIdToken()`. Missing, garbage, and
   signature-tampered tokens return `401 {"error":"auth"}` on every route.
3. Route-specific validation (`400 bad` / `400 season` / `403 link` /
   `403 admin` / `404 nomatch`, …).

### 1.2 Origin is a speed bump, not a boundary (CONFIRMED)

The Origin gate stops drive-by browser requests from other sites, nothing
more. Every probe in this audit was issued from Node with the Origin header
set in one line — any non-browser client passes the gate trivially. The real
boundary is the ID token, and it held everywhere probed.

### 1.3 …but "authenticated" means "has any free anonymous account" (CONFIRMED)

Anonymous sign-up is open; a working token costs one REST call. No
`/api` request from the client carries an App Check token (zero occurrences
of `X-Firebase-AppCheck` in the chunk; App Check exists in config only for
the Firebase SDK services). Consequences:

- Per-account rate limits, bans, and one-time claims are all evadable by
  minting a fresh guest, *unless* the route additionally requires a linked
  (Google / email / account-code) identity. `/api/pay/*` does exactly that
  (`403 {"error":"link"}` for guests — the strongest gate seen). The other
  routes do not.
- The invite system's mitigations (24 h window, inviter cap, one-time use)
  are the only things standing between it and fresh-account farming
  (§2.9).

### 1.4 The whole /api/match layer is voluntary (CONFIRMED, client code)

The match ticket/witness system only sees matches whose clients choose to
participate. `sr()` returns `null` on any error and the game silently falls
back to pure-RTDB rooms; `srvJoin()`/`srvResult()` early-return when the
client holds no match id / ticket. A modified client can firewall the three
endpoints (or just never call them) and play fully — producing **no**
server-side witness record. The server layer is an advisory overlay on an
RTDB game, not a gate in front of it.

### 1.5 Unknown /api paths serve the SPA (CONFIRMED, cosmetic)

`GET /api/nonexistent-route` → `200` with the app's HTML (Pages SPA
fallback), not a JSON 404. Route enumeration by status code is noisy, and
a mistyped future Function route would silently serve the app shell.

### 1.6 Method gate (CONFIRMED)

Non-POST methods on `/api/match/*` return `405 {"error":"method"}`
(GET and PUT both probed; matches the earlier deep-dive observation).

---

## 2. Route inventory (from client call sites)

All calls are same-origin `fetch`. Unless noted, the only headers are
`Authorization: Bearer <Firebase ID token>` and `Content-Type:
application/json`. The client sets no Origin itself (the browser does) and
no App Check header anywhere.

| # | Route | Method | Caller in client | Payload (client-supplied) |
|---|-------|--------|------------------|---------------------------|
| 2.1 | `/api/match/open` | POST | host at match start (`srvOpen`, via `sr()`) | `{room, uids[], rule, map, time}` |
| 2.2 | `/api/match/join` | POST | every participant (`srvJoin`) | `{m}` |
| 2.3 | `/api/match/result` | POST | every participant at match end (`srvResult`) | `{m, tk, me, d, w?, host?}` |
| 2.4 | `/api/season/prize` | POST | season-end sweep | `{key}` (season key) |
| 2.5 | `/api/season/mine` | POST | season-end sweep | `{key}` |
| 2.6 | `/api/season/keep?key=` | GET | season rollover restore | — (uid from token) |
| 2.7 | `/api/season/arc?key=` | GET | past-season rankings | — (uid from token) |
| 2.8 | `/api/pay/status` | GET | shop bootstrap (`sc()`) | — (token optional) |
| 2.9 | `/api/pay/checkout` | POST | shop (`Ce()`) | `{pack, test}` |
| 2.10 | `/api/pay/spend` | POST | battle-pass / BP-level purchase (`Ce()`) | `{item:"bp", season}` or `{item:"bplv", n, rid}` |
| 2.11 | `/api/pay/age` | POST | age-gate prompt (`Ce()`) | `{band}` |
| 2.12 | `/api/acct/delete` | POST | account deletion | `{}` (empty) |
| 2.13 | `/api/invite/code` | POST | invite modal (`Ih()`) | `{}` |
| 2.14 | `/api/invite/use` | POST | invite modal (`Ih()`) | `{code}` |
| 2.15 | `/api/push/key` | GET | push bootstrap | — (no token) |
| 2.16 | `/api/push/notify` | POST | friend/invite pings (`hc()`) | `{to, kind}` |
| 2.17 | `/api/push/broadcast` | POST | admin broadcast helper (`Qp`) | `{title, body}` |
| 2.18 | `/api/dr/rib` | POST | DotRush link check on load | `{key, name, sea}` |

Base URLs are overridable via `window.NE_PAY` / `window.NE_PUSH`
(default `/api/pay`, `/api/push`); neither is set in the shipped
`config.js`.

---

## 3. Per-route assessment

### 3.1 `/api/match/open` — Medium (design), validation CONFIRMED

The host unilaterally declares the roster: `uids[]` is whatever the host's
client lists. The server does **not** issue match ids on demand — a
well-formed fabricated body (`{room, uids[2], rule, map, time}` for a
nonexistent room) was rejected `400 {"error":"bad"}` in the earlier
deep-dive, and malformed bodies get the same `400` after auth. The server
evidently cross-checks the request against RTDB state (room existence /
roster membership). Residual risk (INFERRED): a host who *does* have a real
room can presumably register a match over any roster actually present in
that room — which is the intended function — but nothing on the client
proves the listed uids consented to *this* match record.

Probe results (this audit): no token → 401; guest token + `{}` → 400 bad;
`uids:"notarray"` → 400 bad.

### 3.2 `/api/match/join` — Low

`{m}` with a bogus id → `404 {"error":"nomatch"}`; `{}` → `400 bad`. The
match id is server-issued by `open`; joining returns the ticket `tk`.
Guessing resistance depends on `m`'s entropy, which was never observed
(open has never succeeded for a probe account) — INFERRED adequate if `m`
is a Firestore-style random id, weak if sequential/short. UNTESTED beyond
the bogus-id probe (a successful join requires a real match).

### 3.3 `/api/match/result` — **High (inherent), submission UNTESTED-BY-POLICY**

The result payload is almost entirely caller-asserted:

- `me` — the caller's own result object (their claimed outcome),
- `d` — match duration in seconds, as measured by the caller's client,
- `w` — witness counters (`n`, `far`, `mv`, each client-capped at 999)
  self-reported by non-hosts,
- `host` (host caller only) — `p`: **every** player's team and final state,
  and `sus`: cheat-suspicion flags for other players, both as computed —
  or invented — by the host's client.

*Refinement (result-packet-anatomy.md, 2026-12-02): "final state" is
only the `{team, st}` pair — the packet contains no prize, catches,
tasks, score, or win/loss field for anyone. Economy outcomes never
leave the room; they are applied locally from the host-authored `end`
object, fully decoupled from this report (rewards can be applied with
no report filed, and vice versa). Also: `sus.speed` is mislabeled —
it carries the all-kinds mvCheck strike total unless a speed tally
overwrites it, and the mvCheck rollback counter (`badN`) is
consecutive, not cumulative: one clean record resets it.*

The ticket binds the submission to (this account, this match); it binds
nothing about the content. If the server records outcomes, stats, or
anti-cheat flags from these submissions, a malicious host can fix results
and frame other players with `sus` entries, and any participant can file a
self-serving `me`/`w`. The counter-design is cross-reporting (host report
vs. witness reports), but every input channel is client-supplied, and per
§1.4 the honest clients' reports only exist if their clients bother to
send them. Whether the server requires a quorum, weights the host, or
pays anything out on result: **UNTESTED-BY-POLICY** (a real submission is
a fabricated match result). The empty-body shape probe returned
`400 {"error":"bad"}` after auth, confirming validation precedes any
intake.

### 3.4 `/api/season/prize` and `/api/season/mine` — Low

Payload is only `{key}` (a season key from the client's own season table);
the uid comes from the token and no amounts, scores, or target uids are
client-supplied. Bad/missing keys → `400 {"error":"season"}` (CONFIRMED,
both routes, plus no-Origin → 403). Prize *eligibility* is therefore a
server-side decision over server-kept records — the right shape. The
authed happy path (ended-season key, own account) is
UNTESTED-BY-POLICY: calling it evaluates an actual prize grant.

Note (from the 1211 build diff): prize eligibility now also demands
"10+ online matches vs other players; CPU/practice don't count" — a rule
whose enforcement data can only come from `/api/match/result` intake,
which §3.3 shows is client-asserted and §1.4 shows is voluntary.

### 3.5 `/api/season/keep` and `/api/season/arc` — Low

GET, token-required (no token → 401 CONFIRMED), bogus key →
`400 {"error":"season"}`. `keep` returns the *caller's own* previous-season
save blob (`{ok, save}`); there is no uid parameter to tamper with.
`arc` returns the aggregate archive (`top[]`, `tot[]`) used for past-season
rankings — aggregate data the game displays publicly anyway.

### 3.6 `/api/pay/status` — Info (public by design)

No token needed; returns shop state and the pack table
(`c160`…`c5800`, JPY prices) — identical to the client's built-in fallback
list. With a token it additionally returns the caller's own `age` field.
No `admin` field is emitted for a guest (the client reads one; presumably
present only for staff accounts — INFERRED).

### 3.7 `/api/pay/checkout` — Low

Client supplies only a pack id (prices are server-side, from the same pack
table as `/status`) plus a `test` flag echoed from the status response.
Guests are stopped before pack validation: `{pack:"nope"}` with a guest
token → `403 {"error":"link"}` (account must be linked to Google / email /
account-code first). A valid-pack call was not made (it would create a
real Stripe checkout session; not a charge, but outside the probe policy).
Whether the server honours the client-sent `test` flag in a way that
could mint test-mode purchases is INFERRED-not: the flag originates from
the server's own status response, but if the Function trusts the echoed
value, a modified client could try `test:true` against a live shop —
worth a server-side check that `test` is derived, not echoed.
UNTESTED-BY-POLICY.

### 3.8 `/api/pay/spend` — Low–Medium

Spends from the server-managed paid-coin wallet (`wallet/<uid>`, which the
client only *reads* via RTDB). Client supplies an item id (`bp`, `bplv`),
a season string, a level count `n`, and — for `bplv` — a client-generated
idempotency id `rid` (base36 timestamp + random). No prices or amounts are
client-supplied; the debit amount must be computed server-side.
Guests → `403 {"error":"link"}` before any balance logic (CONFIRMED for
both `{}` and `{item:"bp"}`). Residual questions, all UNTESTED (they need
a funded, linked account): does the server dedupe on `rid` (if not, is a
double-submit a double-debit or, with a raced refund path, worse), and is
`n` bounded server-side? The client caps `n` at the remaining levels;
server-side enforcement is INFERRED but unverified.

### 3.9 `/api/pay/age` — Low, UNTESTED-BY-POLICY

`{band}` sets the caller's own age band (drives purchase eligibility /
spending caps for minors, per the shop UI). Self-scoped by token; the only
trust question is whether self-declared age bands are acceptable for the
legal purpose they serve — a policy matter, not a cross-account risk. Not
called (it writes to the caller's account record, even a throwaway's).

### 3.10 `/api/acct/delete` — Low (well-shaped)

Body is literally `{}`; the deletion target can only be the token's own
uid — there is no identifier to tamper with. Auth gate CONFIRMED: no token
→ 401, garbage token → 401, no Origin → 403. A real-token call was
**not** made (policy: irreversible). One residual (INFERRED): the client
force-refreshes the token (`getIdToken(true)`) before calling, but whether
the server requires a *recent* login (sensitive-action re-auth) is
server-side and unobservable from here; a stolen long-lived session would
otherwise be enough to delete the account.

### 3.11 `/api/invite/code` — Low, issuance UNTESTED-BY-POLICY

Auth-gated (401 without / with garbage token, CONFIRMED). Returns the
caller's own invite code and counts (`{code, n, max}`); nothing
client-supplied. Not called with the real guest token: issuance writes a
code record for the account.

### 3.12 `/api/invite/use` — Medium (residual farming risk)

The client's error-string table documents the server-side checks:
`late` (redeemable only within 24 h of account start), `self`, `used`
(one redemption per account), `full` (inviter cap, 50), `newer` (inviter
must have started *before* the redeemer), `format` (8 chars), `ban`,
`auth`. Rewards are fixed server-side amounts (coins 1,000 / gems 50 /
gacha tickets 10 to **both** parties, per the invite UI). Auth gate
CONFIRMED (401 unauthenticated). Redemption itself was not probed
(policy: it would consume a real code and grant rewards). Residual risk
(INFERRED): the `newer` + 24 h rules force an attacker to age accounts in
sequence, but nothing seen prevents a patient chain of free guests from
each collecting the invitee side and feeding one inviter up to the
50-cap. The cap bounds the damage per inviter account; minting inviters
is also free, so the bound is on patience, not cost.

### 3.13 `/api/push/key` — Info

Returns the VAPID **public** key unauthenticated — public by design (the
client needs it before login). No issue.

### 3.14 `/api/push/notify` — Medium-Low (spam vector, INFERRED impact)

Auth-gated (401 unauthenticated CONFIRMED); `{}` → `400 bad`. The client
payload is `{to, kind}` — a **client-chosen recipient uid** and a template
kind; title/body are *not* client-supplied, so content is server-templated
(friend/invite/update pings). If the server does not verify a relationship
between sender and `to` (friendship, pending invite), any authed guest can
push templated notifications at arbitrary uids — a harassment/spam vector
bounded by template content and whatever rate limiting exists server-side
(unobservable). Sending a real notification was prohibited and not done;
the relationship check is therefore UNTESTED. The subscription records
themselves live in RTDB (`pushsubs/<uid>/…`) written by the client SDK
path, not by this route.

### 3.15 `/api/push/broadcast` — Low (correctly gated)

The dangerous route (arbitrary title/body to all subscribers) is gated
beyond auth: a regular guest token gets `403 {"error":"admin"}`
(CONFIRMED); no token → 401. This is the one route where a server-side
staff check was directly observed working.

### 3.16 `/api/dr/rib` — Low

Own-account DotRush link status: `{key, name, sea}` in, `{"linked":false}`
out for the unlinked probe account (200, CONFIRMED — a complete successful
call). `key` is the 48-hex link key the client stores in localStorage;
`name`/`sea` are cosmetic/season scoping. No cross-account data is
returned. The sibling Worker endpoints (`/link/neclaim` etc. on
`dotrush-battle.keeikea3pro.workers.dev`) are a different surface and out
of scope here.

---

## 4. Answers to the audit questions

**Is Origin the only gate on any route?** No. Origin is the *first* gate
on every route, but every route also verified the Firebase ID token
(401s across the board), and several add more: `/api/pay/*` requires a
linked (non-anonymous) account, `/api/push/broadcast` requires staff,
`/api/match/open` cross-checks RTDB room/roster state. The only
unauthenticated routes are the two designed to be public
(`/api/pay/status`, `/api/push/key`). Origin alone would be worthless as
a boundary (§1.2); as deployed it is not load-bearing.

**Does any route trust client-supplied uids or amounts?**
- Uids: `/api/match/open` takes the whole roster from the host (mitigated
  by a server-side RTDB cross-check, CONFIRMED by rejection of a
  fabricated roster); `/api/push/notify` takes a recipient uid
  (relationship check UNTESTED). Everywhere else the uid comes from the
  token — notably `/api/acct/delete` accepts no identifier at all.
- Amounts/prices: none. Pay routes take pack/item *ids* only; season
  routes take a season *key* only; rewards are fixed server-side amounts.
  The soft spot is not amounts but *attestations*: `/api/match/result`'s
  `me`/`w`/`host` blocks are client-asserted facts (§3.3).

**What does the match ticket actually bind?** `open` (host, real room)
→ server match id `m`; `join {m}` → per-participant ticket `tk`;
`result` requires `{m, tk}`. So the ticket binds *one authenticated
account to one server-registered match* and keeps non-participants from
filing results into it. It does not bind, sign, or corroborate anything
inside the result payload, and participation itself is optional (§1.4).

---

## 5. Probe transcript (abridged; full log in vuln-api-probes.json)

```
GET  /api/pay/status            (no token)            -> 200 {on:true, open:true, packs:[c160..c5800]}
GET  /api/pay/status            (garbage token)       -> 200 (same; token ignored)
GET  /api/push/key              (no headers)          -> 200 {key:"BF1t…OqI"} (VAPID public key)
POST /api/dr/rib                (Origin ok + token)   -> 200 {"linked":false}
POST /api/dr/rib                (no Origin)           -> 403 {"error":"origin"}
POST /api/dr/rib                (Origin evil.example) -> 403 {"error":"origin"}
POST /api/dr/rib                (Origin localhost)    -> 403 {"error":"origin"}
POST /api/dr/rib                (subdomain/suffix/http/trailing-slash/null/case variants) -> 403 origin (all)
POST /api/dr/rib                (no token)            -> 401 {"error":"auth"}
POST /api/dr/rib                (garbage token)       -> 401 {"error":"auth"}
POST /api/dr/rib                (tampered-signature)  -> 401 {"error":"auth"}
GET|PUT /api/match/open                               -> 405 {"error":"method"}
POST /api/match/bogus | /api/match | /api/match/      -> 400 {"error":"bad"}
GET  /api/nonexistent-route                           -> 200 (SPA HTML fallback)
POST /api/match/open            {} no token           -> 401 auth
POST /api/match/open            {} guest              -> 400 bad
POST /api/match/open            {uids:"notarray"}     -> 400 bad
POST /api/match/join            {}                    -> 400 bad
POST /api/match/join            {m:"bogus-id"}        -> 404 {"error":"nomatch"}
POST /api/match/result          {} (shape only)       -> 400 bad
POST /api/season/prize|mine     {} / {key:"nope"}     -> 400 {"error":"season"}
GET  /api/season/arc|keep       ?key=nope, token      -> 400 season
GET  /api/season/arc            ?key=nope, no token   -> 401 auth
POST /api/season/prize          (no Origin)           -> 403 origin
POST /api/pay/spend             {} / {item:"bp"}      -> 403 {"error":"link"} (guest)
POST /api/pay/checkout          {pack:"nope"}         -> 403 {"error":"link"} (guest)
POST /api/pay/spend             {} no token           -> 401 auth
POST /api/acct/delete           {} no/garbage token   -> 401 auth (real token: NOT probed, policy)
POST /api/invite/code           {} no/garbage token   -> 401 auth
POST /api/invite/use            {} no token           -> 401 auth
POST /api/invite/bogus          {} guest              -> 404 {"error":"not found"}
POST /api/push/notify           {} guest              -> 400 bad ; no token -> 401 auth
POST /api/push/broadcast        {} guest              -> 403 {"error":"admin"} ; no token -> 401 auth
```

Skipped by policy: `/api/match/result` with content, `/api/match/open`
with a plausible roster for a real room, `/api/pay/checkout` with a valid
pack, `/api/pay/age` with a token, `/api/acct/delete` with a real token,
`/api/invite/code` with a real token, `/api/invite/use` with any code,
`/api/push/notify` with a recipient.
