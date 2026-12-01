# The admin-equivalent surface — privilege architecture of the 08:22 build

Everything "admin-like" in the current build, mapped from the decoded
source and verified where possible with guest-session probes. This is a
map, not a master key: every path below was checked with a fresh guest
account and none of them grants a guest anything.

## 1. Roles live in `admins/<uid>`

- At login the client reads `admins/<own uid>` and `bans/<own uid>` in
  parallel, then keeps a **live subscription** on `admins/<own uid>` — a
  role change mid-session takes effect immediately (`role` field,
  `isAdmin` = `role === "admin"`).
- `canDebug` = role is `admin` **or** `tester`. It unlocks a debug section
  in the settings UI and the `dbg()` flags (`god`, `fast`, `items`) —
  which additionally require solo mode, so they stay inert online
  (unchanged from the old build).
- Probe (own uid): `admins/<uid>`, `devs/<uid>`, `sess/<uid>`,
  `bans/<uid>`, `limits/<uid>`, `wallet/<uid>` are all **readable for
  one's own uid and empty** for a fresh guest — per-user scoping works as
  the root matrix suggested.

## 2. The owner: `sys/owner`

- Every client subscribes to the **`sys/`** subtree at boot:
  `sys/owner` (the operator's uid), `sys/upd` (update mode: `force` vs
  `soft` — a forced-update gate), `sys/maint` (maintenance flag →
  `onMaint`). Probe: the whole subtree is **guest-readable** (it has to
  be — every client needs maint/update state before login), root payload
  empty at capture time.
- `isOwner` = (`uid` === `sys/owner`). When a client finds itself owner,
  it calls `grantStaff()` (once per session).
- The bootstrap write is still in the code, verbatim in structure:
  a multi-path update of `{ "sys/owner": uid, "admins/<uid>": "admin" }`
  with one retry after 1,800 ms. Whether the rules would let a non-owner
  perform it was **not** tested (that would be an actual claim attempt);
  statically, the rules evidence (28/31 roots default-deny) points the
  other way.

## 3. grantStaff — the seed mechanism, now empty

`grantStaff()` iterates a table `yf` of `[friendCode, role]` pairs: it
resolves `codes/<friendCode>` to a uid and, if `admins/<uid>` differs,
writes the role and logs `staff-add` to the ops log. In the 04:09 build
this table contained one live entry (`572834620` → `admin`) — the single
most sensitive string in the old client.

**In the 08:22 build the table is `yf = []` — empty.** The mechanism
still ships; the seeds do not. Combined with the admin panel's removal,
the client-side staff-provisioning exposure is closed as far as the
shipped code shows.

## 4. Server API surface (Pages Functions, same origin)

Routes present in the 08:22 client (the old build's pass only surfaced
`/api/match/`):

| Route | Purpose (from client call sites) |
|---|---|
| `/api/match/open` `/join` `/result` | match tickets + result intake |
| `/api/season/mine` `/prize` `/keep` `/arc` | season record, prizes, carry-over, archive |
| `/api/pay` | paid-coin checkout (Stripe-hosted page, per client strings) |
| `/api/acct/delete` | account deletion |
| `/api/invite/` | invite campaign |
| `/api/push` | push notifications |
| `/api/dr/rib` | DotRush link status/rewards |

### The gate is the Origin header — correction to wire-capture-2 §3

Deep dive 2 reported `/api/match/` as uniformly `405 {"error":"method"}`
with the cause undetermined. The missing piece: **the API validates the
`Origin` header**. With `Origin: https://neon-escape.pages.dev` and a
valid guest token, the same endpoints answer semantically:

- `/api/dr/rib` → **200 `{"linked":false}`** (a complete, successful call
  for the probe's own account)
- `/api/season/mine`, `/api/season/prize` → 400 `{"error":"season"}`
  (past the gate; the synthetic body lacks the expected season fields)
- `/api/match/open` with a well-formed body `{room, uids[2], rule, map,
  time}` → 400 `{"error":"bad"}`; `/api/match/join` likewise. The server
  evidently cross-checks the request (room existence / roster validity)
  rather than issuing match ids on demand — the witness/result layer has
  a real front door.
- `/api/match/result` was **not** probed: calling it means submitting a
  fabricated match result, which is forgery against the service, not
  observation.

## 5. Net assessment

Admin-equivalents in this game are: the `sys/owner` account, `admins/`
role holders (admin/tester), and the server-side Functions (which hold
the real power: payments, season prizes, match validation). Of these,
the client still *describes* the owner bootstrap but no longer *carries*
any staff seeds, the rules deny guests everything except `sys/`, the
three public roots, and their own per-user nodes, and the API demands a
browser Origin plus a Firebase token before it will even validate a
body. The remaining theoretical surface is exactly the part that is not
shipped: the RTDB rules and the Functions' source.
