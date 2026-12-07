# Vulnerability sweep 10 — critical-chain adjudication (build 1.0.1+202612061608)

Tenth pass, deliberately unlike sweeps 1–9. No new surface is
catalogued here. Five pre-selected candidate chains — the ones
that could plausibly reach **Critical** — are each taken apart
into their necessary conditions, and every condition is judged
against code or prior measurement as exactly one of:

- **CONFIRMED** — established by shipped-code evidence (file /
  function / byte offset given) or by a prior live measurement
  carried in the sweep 1–9 record;
- **REFUTED** — shipped code or a prior measurement contradicts
  it;
- **UNKNOWN** — decidable only by the unshipped RTDB rules or
  Pages Functions source, or by a live state-changing probe.
  UNKNOWNs are left UNKNOWN. No candidate is promoted to
  Critical on inference.

Method: full re-extraction of the relevant functions from
`live-1608-dec/chunk-ZPEZXDSR.dec.js` (the only 1608 chunk that
touches RTDB `users/` at all — verified by grep across all 21
decoded files) and `live-1608-dec/inline-1.dec.js` (adm / pack
loaders), plus the 1349 measurement record (M1–M13) in
`spec-repo/docs/rtdb-rules-model.md` and sweep 7. Live contact
was four read-only GETs (§4.2); the build was re-checked
unchanged (`version.json` → `1.1.6+202612061608`) at the time of
the probes. No account was created, no write was made, no token
was acquired or presented.

---

## 1. Candidate A — account takeover via `mergedTo` + `/api/acct/follow`

The chain, as reconstructed in sweep 6 §1.7: an attacker who can
set `users/<ownUid>/mergedTo = <victimUid>` on a throwaway
account then calls `POST /api/acct/follow {}`, and the server —
reading `mergedTo` from the caller's own RTDB record — returns a
full Firebase custom token for the victim.

### Necessary conditions

| # | Condition | Verdict |
|---|-----------|---------|
| A1 | The server takes the merge target from server-held state (`users/<caller>/mergedTo`), not from the request; the returned custom token is a full, unscoped credential for the target | **CONFIRMED** (client side) |
| A2 | The honest client never writes `mergedTo` anywhere | **CONFIRMED** |
| A3 | The rules grant a node-level `.write` at `users/$uid` | **REFUTED** |
| A4 | The rules grant a **wildcard child** `.write` under `users/$uid` (a `$leaf` rule instead of an enumerated leaf list) | **UNKNOWN** — the one surviving variant |
| A5 | The server performs no provenance check on `mergedTo` beyond the checks implied by its error taxonomy (`chain` / `target` / `ban` / `none`) | **UNKNOWN** |
| A6 | The attacker knows a victim's uid | **CONFIRMED** |

### Evidence

**A1.** `Net.follow` (@702626, sweep 6 §1.7): the request body is
literally `{}`; the only input is the caller's ID token. The
response `{ok, token, moved?}` is fed to
`signInWithCustomToken` — a full session as the target, not a
scoped grant. The error taxonomy (`chain` = target is itself
merged, `target` = target missing/ineligible, `ban`, `none`)
proves the server resolves and vets a target it read from
somewhere other than the request. `pull()` (@683627) shows where
the client expects that state to live:
`users/<uid>/mergedTo`, read at login.

**A2 — the full `users/` write census, re-run for this sweep.**
Every write site touching the `users/` subtree in the entire
1608 client (all in `chunk-ZPEZXDSR.dec.js`; no other decoded
chunk or inline script references `users/`):

| Site | Operation | Child names written |
|------|-----------|---------------------|
| `push()` (@692776 ff.) | root `update(r("/"), …)` | keys are computed as `"users/"+uid+"/"` **+ a literal suffix** from the closed set `{save, rev, t, eco, bk}` (plus `rank/<uid>` and `backups/<uid>/<Xd()>` outside `users/`) |
| `markLast` (@676208) | `update(users/<uid>)` | `{last}` |
| `ensureProfile` (@678933) | `update(users/<uid>)` | `{code, created}` |
| `issueCode` (@697450) | `update(users/<uid>/acct)` | `{type, code, codeAt}` |
| `linkMail` / `unlink` / Google link (@672935, @698982, @699910, @700858) | `update(users/<uid>/acct)` | `{type, code}` / `{google}` / nulls — closed set `{type, code, codeAt, google}` |
| `social()` (@707032) | `set(users/<uid>/social, <prefs object>)` | the single fixed child `social` |
| `inquire` (@873381) | root `update(r("/"), …)` (W11) | `"users/"+uid+"/inqAt"` — literal suffix again |

Two structural facts fall out of this table, and they are the
new content of this sweep for candidate A:

1. **No write site constructs a `users/` child name from data.**
   The two root updates that use *computed* keys (`push()`,
   `inquire`) concatenate the uid with **string-literal
   suffixes**; the suffix set is closed and auditable
   (`save/rev/t/eco/bk`, `inqAt`). There is no spread of an
   attacker-shaped object into a `users/` path, and no RTDB
   `push()` under `users/` (the push sites are `rooms/<code>/m`,
   `invites/<uid>`, and the key-minting for `inquiries`).
   `mergedTo` occurs in the binary exactly as a string-table
   entry and as the read in `pull()` — never in a write payload.
2. The complete child set the honest client ever writes under
   `users/<uid>` is therefore enumerable:
   `save, rev, t, eco, bk, last, code, created, acct{…}, social,
   inqAt`. `mergedTo` (and the staff-written `force`, which the
   client only reads in `watchSelf`) are outside it.

**A3.** Measurement M10 (1211, carried through sweep 7): a
single-path `set(users/<own uid>, …)` is **denied** for a fresh
guest while every leaf update above works. A node-level
`.write` grant at `users/$uid` would have allowed that set
(subject to validates, of which none are evidenced anywhere in
this system). The node-grant variant of A4's question is
therefore dead.

**A4 — why M10 cannot also kill the wildcard variant.** RTDB
`.write` rules do not cascade *upward*: a grant at
`users/$uid/$leaf` permits writes to individual children —
including, if `$leaf` is a wildcard, a child named `mergedTo`
via `set(users/<uid>/mergedTo)` or an `update(users/<uid>,
{mergedTo: …})` — while still denying `set(users/<uid>, …)` at
the node itself, exactly as M10 observed. Enumerated-leaf and
wildcard-child rules are **indistinguishable from every client
artefact and every measurement in the record**: both reproduce
the census, M10, and all of M1–M13. Two circumstantial points,
neither decisive:

- *For enumerated:* the developers' demonstrated rules idiom is
  per-path grants with same-update couplings (rlim/jlim/inqAt,
  sweep 7 §7.1) — a shop that writes couplings tends to
  enumerate.
- *For wildcard:* 1608 added two brand-new `users/` children
  (`social`, `inqAt`) in one build; under enumerated rules each
  needed a coordinated rules deploy. That is ordinary release
  hygiene, not evidence — noted only because it is the sole
  place the two variants make different predictions about the
  developers' workflow, and both workflows are plausible.

**A5.** The follow error taxonomy contains no class resembling
"merge not operator-recorded" — but the taxonomy is what the
*client* surfaces; a server that kept its own merge ledger
(e.g. in Firestore, invisible to RTDB) would present identically
from here. No evidence either way.

**A6.** Uids are not secret: they are roster keys in any room
the attacker joins, keys of the any-authed-readable `rank` node,
and the value stored at `codes/<friendCode>` (readable by any
authed user; friend codes are public by design).

### Verdict — **one condition away, not established**

If A4 resolves to *wildcard*, A is a full, persistent account
takeover (compose with sweep 2 §1.1: the victim's credential can
then be rotated, and code accounts have no recovery path) —
**Critical**. If A4 resolves to *enumerated*, A is dead
outright; A5 never even comes into play. Nothing in the shipped
code or the measurement record distinguishes the two. The
candidate is therefore rated **High-potential / unproven**, and
is the single most valuable open question in the system.

**Minimal safe verification (owner's own accounts only; NOT
performed here).** Authenticated as one's own throwaway guest,
attempt one write of a *novel, inert* child —
`PUT users/<ownUid>/zzProbe10 = true` (RTDB REST or SDK) — then
delete it. Success proves the wildcard variant (and with it A,
since `mergedTo` is then writable by the same grant); a
`permission_denied` proves the enumerated variant and kills A.
Note the probe child is deliberately *not* `mergedTo`: the
question is answered without touching the merge machinery or
calling `follow` at all.

---

## 2. Candidate B — account-code leakage to other players

The chain would be: the account code (a password-equivalent,
sweep 2 §1.1) sits in plaintext at `users/<uid>/acct {code}`;
some cross-user read path lets another player read it; the
attacker signs in as `id<friendCode>@player.neonescape.app` with
it (friend code = the public login ID) and takes the account.

### Necessary conditions

| # | Condition | Verdict |
|---|-----------|---------|
| B1 | The code is a full password-equivalent and the login ID (friend code) is public | **CONFIRMED** |
| B2 | The live code is stored in plaintext at `users/<uid>/acct.code` | **CONFIRMED** |
| B3 | A cross-user read path to another player's `users/` subtree (or to `acct`) exists in the shipped client | **REFUTED** |
| B4 | The rules permit an authenticated user to read `users/<otherUid>` / `…/acct` directly (REST/SDK), regardless of client paths | **UNKNOWN** |
| B5 | The server-delivered staff module (`/api/adm`, §4) reads other users' `acct` | **UNKNOWN**, staff-gated by design; not a general-user path |

### Evidence

**B1/B2** stand as in sweep 2 §§1.1–1.2; the 1608 code is
shape-identical (`issueCode` @697450 writes
`{type:"code", code, codeAt}` to `users/<uid>/acct` and installs
the same value as the Firebase password for the
`id<friendCode>@…` synthetic mailbox; `loginCode` signs in with
friend code + code).

**B3 — the cross-user read census (new in this sweep).** Every
`get` / `onValue` site in the 1608 client was extracted and its
path classified. The result is absolute in one direction:

- **Every** read of the `users/` subtree is parameterised by the
  reader's *own* uid: `pull()` / `checkRemote()` / `push()` read
  `users/<own>`; `reloadAcct()` / login bootstrap read
  `users/<own>/acct`; `ensureProfile` reads `users/<own>/code`;
  `watchSelf` subscribes to `users/<own>/rev` and `…/force`;
  `Hh()` (@761197) reads `users/<net.uid>/save`, where the uid is
  the caller's own Net object. No site — friend flows, profile
  views, room flows, ranking, party — reads `users/<other>`.
- The complete list of cross-user reads that *do* exist, with
  what they can carry: `pub/<other>` = `{name, code, char, skin,
  lv, total, req, inv, icon, msg, rb?}` where `code` is the
  **friend code** (the public ID itself, written by `pubWrite`
  from `this.code` = `users/<own>/code`); `status/<other>`,
  `seen/<other>` (presence); `blocks/<other>/<me>` (a boolean
  existence check); `friends/<other>/<me>` (`"in"/"out"/"ok"`);
  `codes/<friendCode>` (→ uid); `rank` (`{name, total, pr, ss,
  ic, rb}`); `rooms/<code>/players` and `…/host`.
- One naming trap is worth killing explicitly, because the
  roster *does* contain a field called `acc`:
  `players/<uid>.acc` is the player's **accessory** loadout
  (`G(v["acc"])`, spread by `Na()` in both `joinRoom`'s join
  payload @730170 and Party `pdata()` @1724844; the locker code
  manages `v.acc = {head, back, …}`). It has no relation to
  `users/<uid>/acct`. No result, roster, snapshot or ranking
  structure carries `acct` or its `code`.

So there is no operation a player can perform in the shipped
client — friending, viewing a profile, joining a room, reading
the leaderboard — at which the client ever fetches another
player's `users/` node. B3 is not "unproven"; the code contains
no such path.

**B4** is the same species of rules unknown as A4, on the read
side. The model (1349 §2, sweep 7 §2) gives `users/$uid` a
self-only `.read`; M1 measured the `users` *root* denied to a
guest root-listen and M3 measured per-uid nodes readable for
one's *own* uid. No measurement in the record is a cross-user
read attempt on `users/<other>`, so B4 stays UNKNOWN — but note
the asymmetry with A: even the *shape* of an exploit needs the
attacker to bypass the client entirely and query RTDB directly,
against a rules posture that is self-only in every model that
fits the measurements.

### Verdict — **dead at the code level**

The leakage chain has no client-side link; sweep 2's §1.2
finding stands only in its original, weaker form (a
password-equivalent secret resides in a general-purpose database
node — a hygiene / blast-radius concern for backups, tooling and
future bugs, not a player-reachable disclosure). The residual
B4 is a single rules expression, shared with the A4 class of
unknowns.

**Minimal safe verification (owner's own accounts only; NOT
performed here).** With two accounts both owned by the tester:
authenticate as account X and attempt one read,
`GET users/<Y>/acct.json`, where Y is the tester's second
account. `permission_denied` closes B4 (and corroborates the
self-only read model); a returned node would reopen B at
Critical. Read-only, own data on both sides.

---

## 3. Candidate C — fabricated `match/result` → server-paid season prize

The chain would be: the attacker manufactures `/api/match/result`
submissions (1608's `Ya()` now asserts a per-player prize `pz`),
the server credits those assertions to season standings, and
`/api/season/prize` — which pays out server-side — converts them
into a real prize.

### Necessary conditions

| # | Condition | Verdict |
|---|-----------|---------|
| C1 | The attacker can obtain the ticket pair (`mid`, `mtk`) for a match under their control | **CONFIRMED** in code; server issuance against a fabricated roster **UNKNOWN** in part |
| C2 | The result packet's content — including `pz` — is entirely client-asserted | **CONFIRMED** |
| C3 | The server records match *participation* from the ticket/result flow | **INFERRED** (strong) |
| C4 | The server aggregates the asserted `pz` into season standings or prize amounts | **UNKNOWN**, with new negative evidence (§3.2) |
| C5 | The prize endpoint itself takes no client-supplied amount/standing | **CONFIRMED** |

### 3.1 What is solid

**C1.** `srvOpen` (@1018242) runs on the host only, requires a
roster of ≥ 2 distinct uids and a non-training match, and sends
`{room, uids, rule, map, time}` to `/api/match/open`; the
returned `mid` is relayed to participants, each of whom calls
`/api/match/join` for their own `mtk` (ticket bound to the
token's uid, vuln-api §3.3). An attacker controlling two free
guest accounts satisfies every client-side precondition with
their own room. From the 1349 probes, `open` cross-checks the
room against RTDB (vuln-api §3.1, CONFIRMED then); whether it
also verifies each roster uid's actual presence in that room is
not visible from the client — hence the partial UNKNOWN.

**C2.** `Ya()` (@1017549) builds
`{team, st, s:{tk, rs, sl, bl, ct, tu, mo, mw, rk, hw}, pz, ch?}`
from the caller's local end object; the only transforms are
client-side clamps (counters to [0, 999]; `pz` to
[0, 0x989680] = [0, 10,000,000]). `srvResult` (@1025608) wraps
it as `{m, tk, me, d, w?, host?}`; the host's variant adds
`host.p` — the same `Ya()` output for **every** player,
host-authored — and `host.sus`. Nothing in the packet is
server-verifiable: no signatures, no cross-references the
server can check against RTDB (there is no RTDB result record;
result-packet-anatomy §6). A guest's copy of its own entry is
passed through `endCheck` first (sweep 5 §1.11), which is an
honest-client behaviour a modified client simply omits.

**C5.** `seasonPrize()` (@717771) POSTs `/api/season/prize
{key}` and `/api/season/mine {key}` — season key only, uid from
the token, amounts nowhere. Delivery arrives through
server-written channels (gift / `inv/<uid>`). The endpoint's
shape is clean, as vuln-api §3.4 already found.

### 3.2 The weak leg is C4 — and 1608 weakens it further

Three observations, all new or newly sharp:

1. **Season standings, everywhere the client can see, are
   totals — not result prizes.** `rankPast()` (@719333) fetches
   `/api/season/arc` → `{top[], tot[]}` and computes the
   caller's rank from `v.seaTot[<key>]` — the season total kept
   in the caller's **own save** — against the server's `tot[]`
   distribution. The `top[]` entries are the same `total` metric
   the RTDB `rank/<uid>` node carries (`Ho()`). No client flow
   reads, displays, or reconciles a season quantity derived
   from `pz`.
2. **Prizes predate `pz`.** In the 1211 packet anatomy, the
   result packet carried **no prize field at all** ("never
   transmitted to the server by anyone"), yet season prizes
   already existed and were understood to pay on the
   client-asserted `rank/<uid>.total` (vuln-economy §5.3:
   "the payout path is sound, the standings it pays on are
   not"). 1608 *added* `pz` to the packet; nothing in the
   client suggests the payout input changed with it.
3. `pz` has **no visible consumer**: the result response is
   used only for `mver` (`srvResult`), and no season call takes
   a prize-like value. If the server aggregates `pz`, it does
   so entirely invisibly — possible, but the client offers it
   no corroboration, while offering the totals path (point 1)
   direct corroboration.

**C3** is the one server behaviour the client *does*
corroborate indirectly: the published eligibility rule for
season prizes — "10+ online matches vs other players; CPU /
practice don't count" (vuln-api §3.4 note) — needs per-account
match counts, and the only server-side match record the system
creates is the `open`/`join`/`result` flow. Fabricated matches
under the attacker's control (C1) would therefore plausibly
inflate the *participation* leg of eligibility. That is a real
sub-chain, but it buys eligibility, not a prize amount: the
amount still comes from standings (C4 / the totals path).

### Verdict — **the chain as stated is not established; its `pz` leg is dead-leaning**

Fabricated results are submittable (C1/C2) and probably move a
participation counter (C3), but the step that would make this
Critical — asserted `pz` becoming server-paid prize — has no
code support and one structural argument against it (prizes ran
on totals before `pz` existed). The prize-forgery surface that
*is* code-supported in 1608 remains the one from sweep 5 §2.2 /
vuln-economy §5.3 — forged `rank/<uid>.total` and save-resident
season totals (E1/E2/E4), whose server-side fate sits with
`/api/eco/sync` reconciliation, **not** with `match/result`.
Sweep 10 therefore *redirects* candidate C rather than
confirming it: if a Critical economy chain exists, its last
link is the eco/rank reconciliation, and `match/result` is at
most the eligibility-count feeder.

No minimal client-side verification settles C4: whether the
server sums `pz` is invisible until a season closes, and
testing it requires submitting fabricated results —
state-changing and excluded by policy. It is settleable only by
developer disclosure or by a season-end comparison across the
tester's own accounts (honest results vs no results), which is
a season-long experiment, recorded here for completeness rather
than recommended as a quick check.

---

## 4. Candidate D — server-delivered JS: `/api/adm` and `/api/pack/*`

The chain would be: the staff panel and the content packs are
ES modules served from `/api/*` and `import()`-ed into the page
with full page privileges; if a general user can obtain the
adm module (or a role-gated pack module), they gain staff
tooling / code / information they should not have.

### Necessary conditions

| # | Condition | Verdict |
|---|-----------|---------|
| D1 | The adm module is requested by client code gated only client-side | **CONFIRMED** |
| D2 | The server serves `/api/adm` without a valid ID token | **REFUTED** (measured, this sweep) |
| D3 | The server serves `/api/adm` to any *valid* token, without checking the caller's staff role | **UNKNOWN** |
| D4 | Pack list content is filtered server-side by caller role | **CONFIRMED** for anonymous/bogus callers (measured); the role boundary itself **INFERRED** |
| D5 | A role-gated pack module can be fetched with only its `id` + `h`, without a role token | **UNKNOWN**, client shape argues the endpoint is capability-based |
| D6 | Imported modules execute with full page privilege | **CONFIRMED** (by construction) |

### 4.1 adm

`App.admin()` (inline-1 @166935) is the only adm call site:

```js
admin(){ if(!(this.net && this.net.isAdmin)) return;
  const QC = () => this.net.auth.currentUser.getIdToken()
    .then(QE => import("/api/adm?t=" + encodeURIComponent(QE)));
  … QC().then(QE => QE.adminPanel(this)) … }
```

`isAdmin` is `Net.role === "admin"`, where `role` is the value
of `admins/<ownUid>` read from RTDB at login (@674772). The
client gate is therefore exactly as weak as expected — anyone
can *issue* the import URL with their own token — and exactly
as irrelevant: the server decides what the URL returns. (The ID
token in a query string is sweep 5 §3.3's Low: it transits
logs/history; not re-argued here.)

### 4.2 Measured, this sweep (read-only)

Probes run 2026-12-07 JST, no credentials of any kind,
build re-verified as 1608 immediately before:

| Probe | Result |
|-------|--------|
| `GET /api/adm` (no `t`) | **401**, empty body, `text/plain` |
| `GET /api/adm?t=bogus.invalid.token` | **401**, empty body |
| `GET /api/pack/list` (no `t`) | 200 `{"v":202612061608,"p":[]}` |
| `GET /api/pack/list?t=bogus.invalid.token` | 200 `{"v":202612061608,"p":[]}` |
| `GET /api/pack/m/nonexistent-probe?h=` | **404**, empty body |

D2 is therefore REFUTED: token *validity* is checked
server-side on the adm route — the module is not fetchable by
an unauthenticated or bogus-token caller. What the probes
cannot distinguish is D3: whether a *valid* token belonging to
a non-staff account is also refused. That requires presenting
a real account's token, which this sweep's policy excludes
(token acquisition). Note the consequence gradient if D3 fails
in the attacker's favour: the module itself is staff tooling
(its contents = information disclosure of the operator surface,
and a map of every staff API call); whether importing it
confers any actual staff *power* depends on whether the
module's own API calls are independently role-gated server-side
— the pattern elsewhere in this system (each `/api` route
re-checks its caller) suggests they would be, but the module is
unshipped and unexamined, so this stays a stated unknown, not
a rating input.

### 4.3 packs and the map-ticket sibling

The pack loader (`rs`, inline-1 @44991) runs for **every**
user (title screen, then every 10 min):

```js
QE = (net.canDebug && currentUser) ? await currentUser.getIdToken() : '';
fetch("/api/pack/list" + (QE ? "?t="+QE : ''))         // → {v, p:[{id, h, pre}]}
for (pack of p) import("/api/pack/m/" + pack.id + "?h=" + pack.h + (QE ? "&t="+QE : ''))
```

- `canDebug` is `!!Net.role` — **any** non-null `admins/<uid>`
  value (admin or lesser staff/tester roles), not `isAdmin`.
  So the token is attached exactly for role holders, and the
  measured anonymous/bogus response (`p: []`) shows the server
  uses it to filter the list: role-gated packs are not merely
  unlisted client-side, they are absent from the response to
  non-role callers (D4). Their `id`/`h` pairs are therefore not
  disclosed to general users through the list.
- For packs that *are* listed to a caller, the module request
  carries `h` — a per-pack hash from the list — and, for
  non-role users, **no token at all**. The module endpoint
  thus necessarily serves at least the generally-listed packs
  on `id`+`h` alone: `h` functions as a capability. Whether
  the server additionally checks the pack's visibility class
  (or the `t` it is offered) before serving a *role-gated*
  module is D5 — UNKNOWN. Exploiting it would require a leaked
  `id`+`h` pair for a gated pack; no such pair is obtainable
  from the client or the measured responses.
- The sibling map flow is the same pattern with a stronger
  ticket: `POST /api/m/t {m}` → `{v, t, f, x}` with `v` pinned
  to the build constant, then `import("/api/m/<t>/<f>")`
  returning export `[x]` (engine chunk `chunk-WU2QQ5VM.dec.js`
  @175751). Ticket issuance is a state-changing POST and was
  not probed; the payload is game map content, so even full
  disclosure there is a Low.

### Verdict — **dead as a general-user chain on current evidence**

The one link that would have made D a finding — unauthenticated
or bogus-token access to the adm module — is measured closed.
The chain survives only inside D3 (valid-token-but-not-staff),
which is a single server-side if-statement this sweep cannot
see.

**Minimal safe verification (owner's own account only; NOT
performed here).** Signed in as one's own ordinary (non-staff)
account, issue one `GET /api/adm?t=<own ID token>` (or the
equivalent `import()` in one's own browser console). A
401/403 closes D3 and kills D completely; a 200 with module
source confirms staff-tooling disclosure to any account holder
(severity then depends on the module's contents and on whether
its API calls re-gate — to be assessed from the fetched module,
which the tester obtained with their own credentials).

---

## 5. Candidate E — composite host takeover of a public room

The chain would be: a guest in a public room combines the
post-clamp `pri` tie, an `at` forgery, `claimHost`'s validation,
and `hb` forgery to displace the legitimate host and inherit
full host authority (fabricated `snap`/`end`/`host.p`, sweep 1
M3) mid-match or at start.

### Necessary conditions

| # | Condition | Verdict |
|---|-----------|---------|
| E1 | The attacker can join a public room and hold a normal roster entry | **CONFIRMED** |
| E2 | The attacker can set their own entry's `pri` to the consumer clamp maximum (5) | **CONFIRMED** that 5 is both the honest maximum and the consumer ceiling; the direct-write route depends on E3's unknown |
| E3 | The rules apply no `.validate` to `rooms/<code>/players/<me>` payloads — specifically to `pri` and `at` | **UNKNOWN** (single shared unknown for E2/E3; favoured open) |
| E4 | The election math then picks the attacker | **CONFIRMED** (code, both variants below) |
| E5 | A takeover trigger exists: (pre-start variant) none needed; (mid-match variant) the incumbent host departs or stalls | Pre-start: **CONFIRMED** not needed. Mid-match vs a live host: **REFUTED** as attacker-inducible |
| E6 | The claim, once elected, unlocks host authority | **CONFIRMED** (measured M7 + 1608 code) |
| E7 | `hb` forgery is a useful ingredient (suppress or fake liveness) | **REFUTED** for shipped clients |

### Evidence

**Election math (E4).** All consumers are in
`chunk-ZPEZXDSR.dec.js`:

- Roster order: entries sorted by `at` ascending, ties by uid
  (@731953 area).
- `Lh` (@746886): `pri` clamped to **[−8, 5]** at consumption.
  `dr()`: reduce keeping the **first** entry with strictly
  maximal `Lh(pri)` — i.e. among equal `pri`, the earliest in
  roster order (smallest `at`) wins.
- `pickHub()` (@738294 area): among `act && !spec` members,
  first restrict to the maximal build version `v`, then `dr()`
  over that group.
- `pickHost()` (@736598): candidates = `act` entries not in the
  local `stale` set. If started and `hubUid` names a present
  candidate, that uid is host. Otherwise, if started, host =
  `dr(candidates)`; if **not started**, host = **roster[0]** —
  the earliest-`at` entry, full stop. Whenever `pickHost`
  lands on the local user in a started room, it calls
  `claimHost`.

**The honest ceilings (E2).** The join payload (@730170) writes
`pri = max(-10, Zd() − (lp ? 6 : 0))`, and `Zd()` (@746492)
scores the device/link: +3 non-coarse pointer, +1
wifi/ethernet, −2 cellular, −2 save-data, −4 battery-saver
setting, +1 for ≥ 8 hardware threads. Its maximum is **5**
(desktop-class device on ethernet) — exactly the `Lh` clamp.
So a forged `pri = 5` does not outrank honest players; it
**ties** the best honest players, and the tie is broken by
`at` (E4). `v` needs no forging: the current build constant
`Be` is public and every up-to-date honest client shares it.

**`at` (E3).** The honest join writes `at` as a
`serverTimestamp`, but roster construction consumes the stored
value raw (`'at': oQ["at"] || 0`). A modified client that
writes a plain small number (e.g. `1`) into its own entry —
via a direct `update(players/<me>, {at: 1, pri: 5})`, bypassing
the client-side `lobbySet` whitelist, which does not include
either field — would sort itself to roster[0] and win every
`pri` tie. The only thing that can stop this is a rules-side
`.validate` on the players entry (e.g. `at` must be a fresh
timestamp, `pri` within a derived bound). No such validate is
evidenced anywhere in this system: the measurement record
shows payload validation to be generally absent (M7's
byte-identical replay point; §5.7 of the rules model — rank
values unvalidated, favoured strongly; sweep 7 §5 carries the
players row as "none — `pri`, `at`, `v` unclamped (favoured)").
E3 is nevertheless a rules question and stays UNKNOWN —
favoured open, not confirmed.

**Triggers (E5).** *Pre-start:* none. `pickHost` runs on every
roster change in the lobby; the moment the forged entry lands,
every honest client in the room recomputes host = roster[0] =
the attacker. The attacker is then the lobby host — the client
that honest UIs treat as room owner for start purposes.
*Mid-match:* the incumbent is protected by the `hubUid`
preference — `pickHost` keeps the started room's hub while the
hub is present and `act`. The attacker's routes in are only:
(a) the hub's entry disappears (hub leaves / disconnects —
its join-time `onDisconnect` removes the entry) or goes
`act = false`, after which `dr(candidates)` decides and E2+E3
win it; or (b) snapshot silence drives honest guests into
`hostStale()` (@738294), which adds the hub to their local
`stale` set and re-runs `pickHost` without it. Neither route is
attacker-inducible against a live, streaming host: post-1608
`blk` requires host authorship or a real `blocks/` entry
(sweep 5 §1.4), and a guest has no other lever on the hub's
presence or stream. **The mid-match variant is therefore a
host-departure inheritance attack, not a displacement of an
active host.**

**Claim and authority (E6).** Once elected, `claimHost`
(@737083) writes `rooms/<code>/host = <self>`; the failure path
re-reads the node and defers to `adoptHost`, which accepts a
claimer who is in the roster with `act = true` — both
conditions the attacker satisfies legitimately. The write
itself must be member-permitted (sweep 7 D4: the claim node's
value provably cannot be bound to the writer, since the
starter writes the *hub's* uid there). With the claim in
place, measurement M7 (1211) is the authority gate: `snap`/`c`
writes are denied to everyone until `host == auth.uid`, and
succeed after — the attacker inherits the full M3 host powers
over the room. One honest-client mitigation from sweep 5
§1.5 cuts the other way for *third-party* claims (a claim
naming someone else is ignored unless roster+act), but it does
not apply here: the attacker claims **themselves**, the exact
shape the migration design must allow.

**hb is a red herring (E7).** `hostBeat` (@737273) writes
`rooms/<code>/hb` every ≥ 3 s, but **no shipped code reads
`hb`** (sweep 7 §1.2): `hostStale` is driven by snapshot
silence, not by the heartbeat node. Forging `hb` therefore
changes nothing in any shipped client — it can neither
suppress a migration (guests are not watching it) nor fake
one. Whatever consumes `hb` lives outside the shipped client;
as an ingredient of a takeover against shipped clients, E7 is
REFUTED. (The sweep 7 flip about `hb` gating stands only for
that unknown external consumer.)

### Verdict — **one condition away (E3), High if it holds**

The composite chain assembles completely from shipped code
plus one rules unknown. If `players/<me>` payloads are
unvalidated — the posture every measurement in this system
points to — then:

- the **pre-start variant** needs nothing else at all: join a
  public room, rewrite one's own entry `{pri: 5, at: 1}`, and
  every honest client elects the attacker lobby host;
- the **mid-match variant** additionally waits for the
  incumbent hub to leave or stall, then wins the inheritance
  election deterministically (max `pri`, earliest `at`).

Impact if E3 holds is **High** (full host authority over one
room: fabricated snapshots, end lists and host result reports
for everyone in it) — severe for the room's players, but
room-scoped, so High rather than Critical.

**Minimal safe verification (owner's own room + own second
account only; NOT performed here).** Create a private room
with account X; join it with account Y (both the tester's).
As Y, issue one direct RTDB update of Y's *own* entry —
`update(rooms/<code>/players/<Y>, {pri: 5, at: 1})` — bypassing
the game client. Two observations settle E3 and the chain:
(a) the write is accepted (→ no validate; E3 open) or denied
(→ E3 closed, chain dead); (b) if accepted, X's honest client
re-elects Y as lobby host on the roster update (→ E4/E6
confirmed end-to-end in a controlled room).

---

## 6. Adjudication table

Rows = necessary conditions; ● CONFIRMED, ✕ REFUTED, ? UNKNOWN,
— not applicable. A chain is only as strong as its weakest
necessary row.

| Condition | A: follow ATO | B: code leak | C: result→prize | D: adm/pack | E: host takeover |
|---|:---:|:---:|:---:|:---:|:---:|
| Attacker prerequisites obtainable (own guest a/cs, public room, public IDs) | ● | ● | ● | ● | ● |
| Core mechanism exists as designed (token mint / plaintext store / asserted packet / module import / election) | ● | ● | ● | ● | ● |
| Client-side gate is the only gate | ? (A5) | — | — | ✕ (D2) | — |
| **Pivotal unknown** | **? A4 wildcard child grant** | **? B4 cross-read rule** | **? C4 server aggregates `pz`** | **? D3 role check behind valid token** | **? E3 no `.validate` on own entry** |
| Counter-evidence against the pivotal unknown | none (M10 kills only the node variant) | model is self-only; no client path (B3 ✕) | prizes predate `pz`; standings are totals-based | list filtering measured for non-role callers | none; system-wide pattern favours open |
| Attacker-inducible trigger needed | none | none | own match suffices | none | none pre-start; host departure mid-match |
| **Chain verdict** | **One step away — Critical if A4 = wildcard** | **Dead (code level)** | **Not established; `pz` leg dead-leaning, redirect to eco/rank** | **Dead for unauthenticated; survives only inside D3** | **One step away — High if E3 open** |

### Bottom line

- **確定 (established):** no candidate reaches Critical on
  code + measurement alone. Two candidates (B, D) lost their
  load-bearing link to direct evidence this sweep: B has no
  cross-user read path in the shipped client at all, and
  `/api/adm` measurably refuses missing/bogus tokens.
- **あと一歩 (one unknown away):** **A** (a single rules
  expression — wildcard vs enumerated children under
  `users/$uid` — decides between "dead" and "full account
  takeover, Critical") and **E** (a single `.validate` —
  or its absence — on one's own roster entry decides a
  complete, code-assembled host-takeover of public rooms,
  High). Both unknowns are settleable with one write each,
  inside the tester's own accounts/room, as specified in
  §§1 and 5; neither write was performed here.
- **死んだ / 方向違い (dead or mis-aimed):** **B** as a
  player-reachable leak (residual: the B4 rules expression and
  the standing hygiene point that a password-equivalent sits
  in RTDB at all), **D** as an unauthenticated/bogus-token
  chain (residual: D3, valid-token role check), and **C** as
  stated — fabricated `pz` has no code-visible path into
  server-paid prizes; the economy chain that remains live runs
  through forged rank/save totals and the `/api/eco/sync`
  reconciliation, with `match/result` as at most an
  eligibility-count feeder (C3).

Live contact in this sweep, complete list: `GET
/version.json`; `GET /api/adm` ×2 (no token, bogus token);
`GET /api/pack/list` ×2 (no token, bogus token);
`GET /api/pack/m/nonexistent-probe?h=`. All read-only; no
account, write, join, or token acquisition of any kind.
