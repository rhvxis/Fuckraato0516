# Vulnerability sweep 7 — RTDB write census and rules model, updated for build 1608

Seventh pass. Scope: (1) a fresh census of every RTDB write the
**1608** client performs, diffed against the 1349 census in
`spec-repo/docs/rtdb-rules-model.md` §1; (2) the candidate rules JSON
updated to 1608; (3) the §5 flip table re-judged against the 1608
write shapes; (4) read-only unauthenticated probes as a measurement
floor. The 1349 model document remains the baseline; this document
follows its format and confidence labels (**MEASURED** /
**STRONGLY IMPLIED** / **WEAK**), and the sweep-wide labels
**CONFIRMED** (visible in shipped code), **INFERRED** (depends on
the unshipped rules / Functions source), **UNTESTED-BY-POLICY**
(not exercised live).

**Build stamp check:** `GET https://neon-escape.pages.dev/version.json`
returned `{"build":"1.1.6+202612061608","v":202612061608}` both at
the start and at the end of this sweep. The build did **not** change
during the work; everything below describes 1608.

Method: all RTDB traffic in 1608 still flows through one wrapper
(`this["D"]` = {set, update, push, remove, get, onValue,
onChildAdded/Changed, onDisconnect, runTransaction,
serverTimestamp, …}; `this["r"](path)` builds refs) in
`live-1608-dec/chunk-ZPEZXDSR.dec.js`. Every one of the 144
`["r"](` call sites and every root `update(r("/"), …)` in that chunk
was extracted and classified by hand. The other decoded chunks
contain no RTDB wrapper use (their `["set"](` hits are Map/DOM
calls; sweep 5 §3.7 already established they carry no network
surface), and `inline-1.dec.js` talks only to `/api` via `fetch`.
Live contact was limited to unauthenticated `GET … .json?shallow=true`
requests (§0, M13). No writes, no account creation, no room joins.

---

## 0. Measured facts

M1–M12 from the 1349 model stand as measured (they were live
measurements against the rules; nothing in 1608 can un-measure
them). One new measurement from this sweep:

| # | Fact | Source |
|---|------|--------|
| M13 | **Unauthenticated** REST GETs are denied on every probed path: `/`, `lobby`, `news`, `rank`, `sys`, `sys/owner`, `rooms`, `users`, `blocks`, `invites`, `jlim`, `apr`, `friends`, `rlim`, `lobby/000000`, `rooms/000000`, `rooms/000000/meta`, `giftAll`, `codes`, `pub`, `status`, `seen`, `inquiries`, `inqs`, `secret`, `admins`, `wallet`, `ent`, `inv` — all **401 `{"error":"Permission denied"}`** (shallow). No node — including the new `jlim`, `apr`, `inv`, `inqs` — is world-readable; every read rule in the model must require `auth != null` at minimum. | this sweep, §4 probe log |

Two new deductions from the 1608 code (same style as D1/D2):

- **D3 (join is coupled to the join limiter, or `jlim` is
  decoration).** Both join paths (`Net.joinRoom`,
  `Party.join` in `chunk-ZPEZXDSR.dec.js`) write the roster entry
  **only** as a root update `{rooms/<code>/players/<me>, jlim/<me>:
  serverTimestamp}` and — unlike `mkRoom`, which retries room-only
  on permission errors — a failure of this update **fails the join**
  (the `onDisconnect` remove is cancelled and an error is thrown).
  The reconnect path, by contrast, is a single-path
  `update(players/<me>, {…pdata, act, at})` with no `jlim` leaf.
  If the rules couple the two at all, the coupling must therefore
  be **create-only** on `players/<uid>` (`!data.exists()`), exactly
  mirroring the meta/rlim structure of D2 — a non-create coupling
  would break every reconnect in production.
- **D4 (the `host` value is not the writer).** The 1608 start
  update writes `rooms/<code>/host = <hub uid>` from the *starter's*
  client (`send({t:"start"})`: `host: cT["hub"] || you`). The hub
  is an elected peer, routinely a different uid than the writer.
  Therefore **no** rules variant consistent with the honest client
  can validate `host`'s value against `auth.uid`, and the write
  grant must cover a member writing a *third party's* uid into the
  claim node. `claimHost` (migration) writes `host = <self>`, so
  the grant must cover both shapes.

---

## 1. Write census — every RTDB write the 1608 client performs

Wrapper and notation as in the 1349 census. **Δ** marks a change
from 1349. Function names and byte offsets are into
`live-1608-dec/chunk-ZPEZXDSR.dec.js`.

### 1.1 Root multi-path updates (`update(ref("/"), …)`)

| # | Paths written | Payload | Actor | Δ vs 1349 |
|---|---------------|---------|-------|-----------|
| W1 | `users/<uid>/save`, `…/rev`, `…/t`, `…/eco`, `…/bk`, `rank/<uid>`, `backups/<uid>/<key>` | save JSON string; rev+1; ts; eco counters; rank `{name, total, pr?, ss, ic, rb?}`; backup copy. Fallbacks unchanged (drop backup, then clamp balances to server eco + {coins 300k, gems 20k, xp 100k, total 5M} and retry). | self (`push()`, @693564) | **Changed:** the `rank/<uid>` leaf is now **conditional** — omitted when the season has ended, when `limited("rank")`, when `!jo()`, when the writer `isAdmin`, or when the account is a merge source (`merged.from === uid`). Rank payload gains optional `pr` (prize-rank snapshot from `ma()`). Core shape identical. |
| W2 | `rooms/<code>/meta`, `rlim/<uid>` (, `lobby/<code>`) | meta now `{priv, at: ts, phase:"lobby", map?, opts?, own: <creator uid>}` — **`own` is new** (all three creators: `createRoom` @726520, `quick` @724861, party `create` @1725300 writes `{priv:true, party:true, phase, at, own}` and no lobby leaf); rlim = ts; lobby `{at: ts, map, n:0}`. Retry dance unchanged (room-only, then combined ×3 @6 s). Client also self-throttles: `mkRoom` sleeps until 16 s after the previous `_rlimAt`. | creator (`mkRoom`, @727248) | **Changed:** `own` field added; party-room variant added. Coupling structure identical. |
| W3 | `rooms/<code>/start`, `rooms/<code>/host` | start payload; **host = hub uid (may be a third party, D4)**. Then, chained on success: single-path `set(meta/phase, "game")`; and, for public rooms, a separate `remove(lobby/<code>)`. | starter (`send({t:"start"})`, @744567) | **Changed:** 1349's 3-path update is split — `meta/phase` left the atomic update, and the lobby delete (absent in 1349, present ≤1211) is back as a separate non-atomic `remove`. |
| W4 | `friends/<them>/<me>`, `friends/<me>/<them>` | `"in"`/`"out"` (request), `"ok"`/`"ok"` (accept, two call sites incl. auto-accept on reciprocal `"in"`), `null`/`null` (cancel/remove) | either party (`friendAct`, @715107) | Unchanged, byte-for-byte in shape. |
| W5 | `blocks/<me>/<them>`, `friends/<me>/<them>: null` | `{t: ts, n: name}`; then a separate best-effort `remove(friends/<them>/<me>)`; then `/api/blk/add` server sync (`blkApi`). | self (`block`, @709121) | **Same RTDB shape as 1349**, plus the new server-side `blkApi("add")` mirror. The failure branch's user-facing text now reads "ブロックできませんでした（データベースのルールが古い可能性があります）" — the developers themselves treat this write as rules-version-sensitive. `unblock` = `remove(blocks/<me>/<them>)` + `blkApi("del")`. |
| W6 | `sys/owner`, `admins/<own uid>` | own uid; `"admin"`. One retry after 1.8 s. | owner bootstrap (`claimOwner`, @701505) | Unchanged. |
| W7 | ~~`news/<id>`, `newsImg/<id>`~~ | — | staff | **REMOVED from the shipped client.** No `postNews`/`delNews` exists in any 1608 chunk; the staff panel is now the server-delivered `import("/api/adm?t=<token>")` module (sweep 5 §3.3), which is not shipped and was not fetched. Whether it writes RTDB directly is UNTESTED/unknown. |
| W8 | ~~`secret/<CODE>/used`, `redeem/<CODE>/<own uid>`~~ | — | any player | **REMOVED.** `redeem()` (@872646) is now `POST /api/eco/code {code}` only; gift claim is `POST /api/eco/gift` / `/api/eco/drc`. The client neither reads nor writes `secret/` anymore, and the 1349 `gifts/<uid>/<cid>/got` set is gone with it. |
| W9 | ~~`devBans/<did>: null` unban cascade~~ | — | staff | **REMOVED from the shipped client** (with the rest of the ops surface, cf. W7). |
| **W10 (new)** | `rooms/<code>/players/<me>`, `jlim/<me>` | join entry (see §1.2); `jlim` = serverTimestamp. **No fallback**: failure aborts the join. Written identically by `Net.joinRoom` (@730315) and `Party.join` (@1726240). | self (join) | **New in 1608.** The join-side analogue of W2's rlim coupling (D3). |
| **W11 (new shape)** | `inquiries/<key>`, `users/<uid>/inqAt`, `inqs/<uid>/<key>` | inquiry `{uid, name, fid, cat, body, at: ts, st:"open", dev, ver, mail?, oldId?, img0?, img1?}` (key pre-minted via `push()` — key generation only, no write); `inqAt` = same ts; `inqs` mirror `{cat, body[0:200], at, st:"open"}`. | any player (`inquire`, @873381) | **Changed:** 1349 was a bare `push(inquiries)`. The failure message ("連続送信は2分あけてください" — wait 2 min between sends) implies the `inqAt` leaf is the rate-limit stamp, i.e. a second candidate coupling (§4.5). `inqs/<uid>` is a new per-user mirror node (read by `myInquiries`). |

### 1.2 Single-path writes

| Path pattern | Op | Payload fields | Actor | Δ vs 1349 |
|---|---|---|---|---|
| `users/<uid>` | update | `{last: ts}` (`markLast`); `{code, created: ts}` (`ensureProfile`) | self | Unchanged |
| `users/<uid>/acct` | update | `{type:"code", code, codeAt: ts}` / `{type:"mail", code:null}` / `{google:true}` / unlink variants `{google:null}` / `{type:null, code:null}` | self | Unchanged |
| `users/<uid>/social` | **set** | social prefs object `{req, inv, vis, …}` (`social()`, @707032) | self | **New child** under `users/<uid>` — needs its own grant in the model (1349 stored these only inside the save blob / `pub`). |
| `users/<uid>/inqAt` | (leaf of W11) | ts | self | **New** |
| `codes/<code>` | runTransaction | null → own uid (claim) | self (`ensureProfile`) | Unchanged |
| `pub/<uid>` | set | `{name, code, char, skin, lv, total, req, inv, icon, msg, rb?}` | self | Unchanged |
| `sess/<uid>` | set + onDisconnect update | `{d: did, t: ts, on:true}`; OD: `{on:false}` | self | Unchanged |
| `status/<uid>` | set / update / remove + onDisconnect remove | `{st, vis, t: ts}` | self | Unchanged |
| `seen/<uid>` | set + onDisconnect set | `{t: ts, vis}` | self | Unchanged |
| **`apr/<uid>`** | **set + onDisconnect remove; remove in `stopPresence`** | `{st, vis, t: ts}` — byte-identical shape to `status` (`aprWrite`, @706442) | self | **New node in 1608.** A second presence node written in lockstep with `status` (every `status()` call also calls `aprWrite()`); `deleteAccount` cancels its onDisconnect alongside sess/seen/status. No client reads it in the shipped chunks — it is written for a server/other-surface consumer. |
| `devs/<uid>/<did>` | set | `{fp, ua, t: ts}` at login | self | Unchanged |
| `pushsubs/<uid>/s/<subhash>` | set / remove | `{endpoint, p256dh, auth, at: ts}` | self | Unchanged |
| `pushsubs/<uid>/prefs` | set | prefs object | self | Unchanged |
| `ribs/<uid>` | update | ribbon flags (own sync; the admin branch of `ribSync` @686510 now only ever writes the **writer's own** node) | self | **Changed:** the 1349 staff gift flow (writing another user's `ribs`) is gone from the shipped client (moved behind `/api/adm`, presumed). |
| `invites/<targetUid>` | push | `{from: me, name, code, map, at: ts}`; party variant `{…, map:"party", party:true}` (`invite` @716100, party `invite` @1730642) | any player | Unchanged shape; party variant new |
| `invites/<uid>` children | remove | own-node pruning via snapshot ref (stale > 2.5 h, or sender blocked / dev-blocked) | receiver (self) | Unchanged |
| `inquiries` | (via W11) | see W11 | any player | Changed (was push) |
| `rank` | update | `{<otherUid>: null, …}` for entries with stale `ss` (`rankPurge`, @717114) | **admin-role clients only** — and 1608 additionally gates the call on `seasonPrize(true)` having run | Unchanged mechanism; one more client-side gate |
| `rooms` (query) | remove per child ref | whole stale rooms (`meta/at` > 3 h) | every room creator (`sweep`, @728152) | Unchanged |
| `lobby` (query) | remove per child ref | entries older than 120 s (client-side filter) | every room creator (`sweep`) | Unchanged |
| `lobby/<code>` | update | now `{at: ts, n: <roster+bots>, h: <roster>}` — 1608 refreshes `at` too (`lbBeat` @726520, throttled 5 s, host-only) and `{n, h}` from the roster handler (@732505) | room host | **Changed:** new `h` field; `at` is refreshed while the lobby lives, so the sweep's 120 s staleness test measures *host liveness*, not entry age. |
| `rooms/<code>` | remove | whole room (last-leaver cleanup in `leave()`); also `lobby/<code>` remove | last member | Unchanged |
| `rooms/<code>/players/<me>` | (via W10) + onDisconnect remove | join entry `{xm?, name, char, skin, pet, acc, …, lv, ok, hc, vote, at: ts, act, pri, v, rb?}`; party `pdata()` variant `{name, char, skin, pet, acc, …, lv, icon, at, v, act}` | self | Join now only via W10; payload gains the capability `pri` (sweep 5 §1.2) |
| `rooms/<code>/players/<me>` | update | `lobbySet` whitelist now `{ok,hc,vote,char,skin,pet,acc,go,job,spec,**xp,rb**}`; `{act:false}` (resign/away); `{act:true, at: ts}` (resume/reconnect — single-path, **no `jlim` leaf**, cf. D3) | self | Whitelist +2 fields |
| `rooms/<code>/players/<me>` | remove | leave / party leave (+ onDisconnect cancel) | self | Unchanged |
| `rooms/<code>/host` | set | **hub uid** (W3, starter) or **own uid** (`claimHost` @737204, elected host; up to 8 retries, adopting instead if the node already names someone adoptable) | starter / elected host | **Changed:** two writers, one of them writing a third party's uid (D4) |
| **`rooms/<code>/hb`** | **set** | **serverTimestamp scalar** (`hostBeat` @738211; client-throttled to ≥3 s; only when `host === you` and started) | host | **New node in 1608.** The host-liveness signal `hostStale` re-election is built around. |
| `rooms/<code>/meta/phase` | set | `"game"` (chained after W3), `"ended"` (end flow) | starter / host | Now a standalone set in both flows |
| `rooms/<code>/meta/opts` | set | full opts object (`send({t:"opts"})`) | host UI (no Net-layer check) | Unchanged |
| `rooms/<code>/meta/bots/<id>` | set / remove | `{at: ts}` | any member (`botAdd`/`botDel`, guard still only `!started`) | Payload reduced to `{at}` |
| **`rooms/<code>/meta/go`** | **set** | `{c: <room code string>, at: ts, by: <leader uid>}` (`Party.go`, @1730989) | party leader | **New.** The party "move to game room" signal; receivers validate `by === leader`, code format, and freshness client-side. |
| `rooms/<code>/meta` | update | `{at: ts}` every 20 min (`Party` keepalive interval, @1728770) | party leader | **New — and in tension with a create-only meta rule** (§5.6): an honest client now *updates an existing room's meta node*. The call is `catch`-swallowed, so a denial would be silent — this is evidence, not proof, that meta writes post-creation are granted at least to the leader/`own`. |
| `rooms/<code>/m` | push | `{t, from: me, to?, …}` — chat/emo/blk/rq/ev/end envelopes; generic `send()` pushes `{...msg, from: you}` (rq adds `to: host`); party room chat/emo share the node | any member | Unchanged shape |
| `rooms/<code>/snap` | set | snapshot object | host (needs claim, M7) | Unchanged |
| `rooms/<code>/c` | set | base64 frame string (`sendRelay`) | host (needs claim, M7) | Unchanged |
| `rooms/<code>/s/<me>` | set / remove | base64 frame or `"L|…"` lobby string; removed on leave / on P2P link-up | self | Unchanged |
| `rooms/<code>/sig/<peer>/<me>` | set / remove | `{o: sdp, n, at: ts}` / `{a: sdp, n, at: ts}`; own inbox entries removed on link-up / hub close | peer pair | Unchanged (payload caps are receiver-side, sweep 5 §1.7) |
| `gifts/`, `giftAll`, `secret/`, `news/`, `newsImg/`, `bans/`, `limits/`, `devBans/`, `admins/` (grant), `alog` | — | **no write sites in the shipped 1608 client** | (staff, via `/api/adm` module — not shipped) | **Removed surface.** Reads remain for `gifts/<uid>`, `giftAll`, `news`, `newsImg`, `bans/<own>`, `limits/<own>`, `admins/<own>`. |

New **reads** the honest client performs (STRONGLY IMPLIED grants):
`inv/<uid>` (own inventory subscription, `St` watcher @568529 —
server-written, like `wallet`/`ent`), `blocks/<uid>` (own block
list listener, @704669), `blocks/<them>/<me>` (cross-read in the
`blk` handler @733585 and `blockedWith` — as in 1349),
`rooms/<code>/hb` is *not* read by any shipped code path found
(`hostStale` is invoked from snapshot-silence logic; the hb write
exists for a consumer outside this chunk — noted, not resolved),
`rooms/<code>/meta/go` (party members), `inqs/<uid>` (own).

---

## 2. Per-path rules model — 1608 deltas

Only rows that changed or are new are listed; every other row of
the 1349 model §2 carries over verbatim.

| Path | Read | Write | Validate | Conf. | Evidence |
|---|---|---|---|---|---|
| `users/<uid>/social` | self | self (set) | — | STRONGLY IMPLIED | `social()` @707032 |
| `users/<uid>/inqAt` | self | self (leaf of W11) | value ≈ now if the 2-min gate is rules-side (§4.5) | STRONGLY IMPLIED (write) / WEAK (gate) | W11 |
| `inqs/<uid>` / `inqs/<uid>/<key>` | self (`myInquiries`) | self (leaf of W11) | — | STRONGLY IMPLIED | W11 |
| `inquiries/<mid>` | staff | create: any authed, **as leaf of W11** (1349: bare push) | none on contents | STRONGLY IMPLIED | W11 |
| `jlim/<uid>` | — (no client read) | self (leaf of W10; serverTimestamp) | value ≈ now if coupled (D3) | STRONGLY IMPLIED | W10, D3 |
| `apr/<uid>` | any authed (presumed, by parity with `status` — no shipped reader found) | self (set; onDisconnect remove) | — | STRONGLY IMPLIED | `aprWrite` @706442 mirrors `status` exactly |
| `inv/<uid>` | self | **none** (server/Functions only) | — | STRONGLY IMPLIED | `St` watcher only subscribes; no write site exists — same posture as `wallet`/`ent` |
| `rooms/<code>/hb` | member (presumed; no shipped reader found) | **host-gated** (modeled): pre-update `rooms/<code>/host == auth.uid` — the honest writer is always the current host; member-gated is the alternative (§4.6) | value is a timestamp | STRONGLY IMPLIED (a grant exists) / WEAK (host- vs member-gated) | `hostBeat` @738211 |
| `rooms/<code>/meta` | any authed | create: rlim-coupled (D2) — **plus** a post-creation grant sufficient for the party leader's `{at}` keepalive update and `meta/go` set: modeled as `own == auth.uid` for updates to an existing meta (§4.7) | `own` now exists as data; whether rules read it is INFERRED | MEASURED (creation asymmetry) / WEAK (update grant) | M5, W2, keepalive @1728770 |
| `rooms/<code>/meta/go` | member (party listener) | member / leader (modeled member; honest writer is the leader) | none (`by` checked receiver-side only) | STRONGLY IMPLIED / WEAK | `Party.go` @1730989 |
| `rooms/<code>/host` | member (`hostWatch` subscribes — 1349 noted "never read"; 1608 **does** read it) | member; **value unconstrained** (D4: starter writes the hub's uid) | **cannot** be `newData == auth.uid` | MEASURED (claim gates M7) / STRONGLY IMPLIED (value freedom) | W3, `claimHost`, `hostWatch` @737595 |
| `rooms/<code>/players/<uid>` | (under players) | `auth.uid == $uid`; the **create** instance rides W10 with `jlim` (D3) | none — `pri`, `at`, `v` unclamped (favored) | MEASURED (own join) / WEAK (no-validate) | W10; reconnect update proves any coupling is create-only |
| `blocks/<a>/<b>` | `auth.uid == $a \|\| auth.uid == $b` | `auth.uid == $a` (set via W5; remove = unblock) | — | STRONGLY IMPLIED | Unchanged from 1349; 1608 adds a *listener* on the own node and the `blkApi` server mirror, neither changes the RTDB shape |
| `secret/…`, `redeem/…`, `gifts/<uid>/<cid>/got` | (secret: no shipped reader left) | no shipped writer left; staff grants retained in the JSON for the `/api/adm` module, which may or may not use RTDB | — | WEAK (dormant) | W8 removal |

## 3. Candidate rules JSON — 1608

The 1349 candidate, updated: new nodes `jlim`, `apr`, `inv`,
`inqs`, `users/$uid/social`, `users/$uid/inqAt`,
`rooms/$code/hb`, `rooms/$code/meta/go`; `meta` gains an
`own`-scoped update grant; `host` documented as value-free.
Everything else is carried over, including the mechanics notes
(pre-update root for the claim gate, post-update root for the
rlim coupling, delete-only parent grant at `rooms/$code`).

```json
{
  "rules": {
    ".read": false,
    ".write": false,

    "sys": {
      ".read": "auth != null",
      "owner": { ".write": "!data.exists() && newData.val() == auth.uid" },
      "maint": { ".write": "root.child('sys/owner').val() == auth.uid" },
      "upd":   { ".write": "root.child('sys/owner').val() == auth.uid" },
      "minVer":{ ".write": "root.child('sys/owner').val() == auth.uid" }
    },

    "admins": {
      "$uid": {
        ".read": "auth.uid == $uid || root.child('admins').child(auth.uid).val() == 'admin' || root.child('sys/owner').val() == auth.uid",
        ".write": "(auth.uid == $uid && !root.child('sys/owner').exists()) || root.child('sys/owner').val() == auth.uid || root.child('admins').child(auth.uid).val() == 'admin'"
      }
    },
    "bans":   { "$uid": { ".read": "auth.uid == $uid",
                          ".write": "root.child('admins').child(auth.uid).val() == 'admin'" } },
    "limits": { "$uid": { ".read": "auth.uid == $uid",
                          ".write": "root.child('admins').child(auth.uid).val() == 'admin'" } },
    "devBans":{ "$did": { ".read": "auth != null",
                          ".write": "root.child('admins').child(auth.uid).val() == 'admin'" } },
    "devs":   { "$uid": { ".read": "auth.uid == $uid || root.child('admins').child(auth.uid).val() == 'admin'",
                          "$did": { ".write": "auth.uid == $uid" } } },
    "sess":   { "$uid": { ".read": "auth.uid == $uid", ".write": "auth.uid == $uid" } },

    "users": {
      "$uid": {
        ".read": "auth.uid == $uid",
        "save":  { ".write": "auth.uid == $uid" },
        "rev":   { ".write": "auth.uid == $uid" },
        "t":     { ".write": "auth.uid == $uid" },
        "eco":   { ".write": "auth.uid == $uid" },
        "bk":    { ".write": "auth.uid == $uid" },
        "last":  { ".write": "auth.uid == $uid" },
        "code":  { ".write": "auth.uid == $uid" },
        "created":{ ".write": "auth.uid == $uid" },
        "acct":  { ".write": "auth.uid == $uid" },
        "social":{ ".write": "auth.uid == $uid" },
        "inqAt": { ".write": "auth.uid == $uid" }
      }
    },
    "backups": { "$uid": { ".read": "auth.uid == $uid",
                           "$key": { ".write": "auth.uid == $uid" } } },

    "rank": {
      ".read": "auth != null",
      "$uid": {
        ".write": "auth.uid == $uid || (newData.val() == null && root.child('admins').child(auth.uid).val() == 'admin')"
      }
    },

    "codes": {
      "$code": {
        ".read": "auth != null",
        ".write": "auth != null && newData.val() == auth.uid && (data.val() == null || data.val() == auth.uid)"
      }
    },
    "pub":    { "$uid": { ".read": "auth != null", ".write": "auth.uid == $uid" } },
    "status": { "$uid": { ".read": "auth != null", ".write": "auth.uid == $uid" } },
    "seen":   { "$uid": { ".read": "auth != null", ".write": "auth.uid == $uid" } },
    "apr":    { "$uid": { ".read": "auth != null", ".write": "auth.uid == $uid" } },

    "blocks": {
      "$a": { "$b": {
        ".read": "auth.uid == $a || auth.uid == $b",
        ".write": "auth.uid == $a"
      } }
    },
    "friends": {
      "$a": {
        ".read": "auth.uid == $a",
        "$b": { ".write": "auth != null && (auth.uid == $a || auth.uid == $b)" }
      }
    },
    "invites": {
      "$uid": { "$mid": {
        ".read": "auth.uid == $uid",
        ".write": "auth != null && (!data.exists() || auth.uid == $uid)"
      } }
    },
    "gifts": {
      "$uid": {
        ".read": "auth.uid == $uid",
        "$cid": {
          ".write": "!data.exists() && root.child('admins').child(auth.uid).val() == 'admin'"
        }
      }
    },
    "giftAll": {
      ".read": "auth != null",
      "$mid": { ".write": "root.child('admins').child(auth.uid).val() == 'admin'" }
    },
    "ribs": { "$uid": { ".read": "auth.uid == $uid",
                        ".write": "auth.uid == $uid || root.child('admins').child(auth.uid).val() == 'admin'" } },
    "pushsubs": { "$uid": { ".read": "auth.uid == $uid", ".write": "auth.uid == $uid" } },

    "inquiries": {
      ".read": "root.child('admins').child(auth.uid).val() == 'admin'",
      "$mid": { ".write": "(!data.exists() && auth != null) || root.child('admins').child(auth.uid).val() == 'admin'" }
    },
    "inqs": { "$uid": { ".read": "auth.uid == $uid",
                        "$key": { ".write": "auth.uid == $uid" } } },
    "alog": {
      ".read": "root.child('admins').child(auth.uid).val() == 'admin'",
      "$mid": { ".write": "!data.exists() && (root.child('admins').child(auth.uid).val() == 'admin' || root.child('sys/owner').val() == auth.uid)" }
    },

    "secret": {
      "$code": {
        ".read": "auth != null",
        ".write": "root.child('admins').child(auth.uid).val() == 'admin'",
        "used": { ".write": "auth != null" }
      }
    },
    "redeem": { "$code": { "$uid": { ".read": "auth.uid == $uid", ".write": "auth.uid == $uid" } } },

    "news":    { ".read": "auth != null",
                 "$id": { ".write": "root.child('admins').child(auth.uid).val() == 'admin'" } },
    "newsImg": { ".read": "auth != null",
                 "$id": { ".write": "root.child('admins').child(auth.uid).val() == 'admin'" } },

    "wallet": { "$uid": { ".read": "auth.uid == $uid", ".write": false } },
    "ent":    { "$uid": { ".read": "auth.uid == $uid", ".write": false } },
    "inv":    { "$uid": { ".read": "auth.uid == $uid", ".write": false } },

    "rlim": { "$uid": { ".write": "auth.uid == $uid" } },
    "jlim": { "$uid": { ".write": "auth.uid == $uid" } },

    "lobby": {
      ".read": "auth != null",
      "$code": { ".write": "auth != null && (data.exists() || newData.exists())" }
    },

    "rooms": {
      ".read": "auth != null && query.orderByChild == 'meta/at'",
      "$code": {
        ".write": "auth != null && data.exists() && !newData.exists()",
        "meta": {
          ".read": "auth != null",
          ".write": "auth != null && ((!data.exists() && newData.parent().parent().parent().child('rlim').child(auth.uid).val() >= now - 30000) || (data.exists() && data.child('own').val() == auth.uid))",
          "phase": { ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()" },
          "opts":  { ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()" },
          "go":    { ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()" },
          "bots":  { "$bot": { ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()" } }
        },
        "players": {
          ".read": "auth != null",
          "$uid": { ".write": "auth.uid == $uid" }
        },
        "host": {
          ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()"
        },
        "hb": {
          ".read": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()",
          ".write": "root.child('rooms').child($code).child('host').val() == auth.uid"
        },
        "start": {
          ".read": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()",
          ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()"
        },
        "m": {
          ".read": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()",
          "$mid": { ".write": "auth != null && !data.exists() && root.child('rooms').child($code).child('players').child(auth.uid).exists()" }
        },
        "snap": {
          ".read": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()",
          ".write": "root.child('rooms').child($code).child('host').val() == auth.uid"
        },
        "c": {
          ".read": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()",
          ".write": "root.child('rooms').child($code).child('host').val() == auth.uid"
        },
        "s": {
          ".read": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()",
          "$uid": { ".write": "auth.uid == $uid" }
        },
        "sig": {
          "$to": { "$from": {
            ".read": "auth.uid == $to",
            ".write": "auth.uid == $from"
          } }
        }
      }
    }
  }
}
```

Notes on the 1608 candidate's mechanics (beyond the 1349 notes,
which still apply):

- The `meta` `.write` now has two clauses: the D2 create coupling
  (unchanged), and an update clause keyed on the **pre-existing**
  `own` field (`data.child('own').val() == auth.uid`). The second
  clause is what the party keepalive (`update(meta, {at})`) and a
  hypothetical owner-side `meta/go`-adjacent maintenance need; it
  is WEAK — see §4.7/§5.6 for the tension. Note it does **not** let
  a non-owner stomp: a full-meta overwrite by anyone else still
  fails both clauses, and an overwrite by the owner that *changes*
  `own` is not separately constrained in this variant (a
  `.validate` on `newData.child('own')` would be needed; no
  evidence either way).
- The `players/$uid` rule is deliberately **not** jlim-coupled in
  the JSON: D3 shows a coupling is *possible* (create-only form),
  but the plain self-write also fits every observation, because
  the honest client always sends the pair anyway. The coupling
  variant is spelled out in §4.4; the flip it controls is in
  §5.8.
- `hb` is modeled host-gated (mirroring `snap`/`c`, the other
  host-liveness node). The member-gated variant fits the client
  evidence equally well; §5.8 carries the flip.
- `secret`/`redeem`/`gifts.…/got` grants are retained but dormant:
  no shipped 1608 code exercises them. They stay in the model
  because the `/api/adm` module (unshipped) may, and because
  deleting them from the model would assert a rules change for
  which there is no evidence.

## 4. Degrees of freedom — 1608 update

Items 1–8 of the 1349 model §4 stand, with these amendments:

1. **Meta-creation coupling** — unchanged, plus: `own` now gives
   the rules a creator field they did not have in 1349 (see 7).
2. **Host-claim overwrite terms** — narrowed by D4: the value is
   provably *not* bound to the writer (the starter writes the
   hub). What remains free is only whether the rule inspects the
   *previous* claimant's roster state.
3. **Payload validation** — unchanged stance (none inferred).
4. **Room-delete guard** — unchanged.
5. **Staff gating** — now doubly free: the staff writers no longer
   ship in the client at all, so even the "honest caller" evidence
   for W7/W9-class writes is gone (the `/api/adm` module may use
   RTDB or the API; unknown).
6. **Membership definition** — unchanged.
7. **NEW — `own`-scoped meta updates.** Forced: *something* must
   be said about post-creation meta writes, because an honest
   client now issues them (party keepalive). Free: (a) meta stays
   create-only and the keepalive is silently dead (its `catch`
   hides the failure; the only cost is party rooms going sweep-
   stale while the leader idles 3 h — possible but odd); (b) an
   `own`-scoped update grant (modeled); (c) a member-scoped update
   grant (any member can then rewrite `at` — and, absent a
   validate, any other meta field, which re-opens §5.6 stomping
   for members).
8. **`rooms` query carve-out** — unchanged.
9. **NEW — `jlim` coupling (D3).** Free: plain self-write on both
   `jlim/<uid>` and `players/<uid>` (modeled), or a create-only
   coupling in the D2 style — `players/$uid` `.write` additionally
   requiring, when `!data.exists()`, a same-update fresh
   `jlim/<auth.uid>` in the post-update root. The client's
   no-fallback join (W10) means the devs *can* rely on the
   coupling without a compatibility shim, exactly as with rlim.
   What a coupling would buy: a rules-enforced minimum interval
   between *fresh* joins per uid (reconnects exempt by design).
10. **NEW — `inqAt` coupling.** The W11 failure text asserts a
    2-minute inquiry interval. Free: enforced client-side only
    (nothing in `inquire` throttles locally before the write —
    the message appears only in the `catch`, i.e. it *expects the
    write to be deniable*), or rules-side: `inquiries/$mid` create
    (or the `inqAt` write itself) conditioned on the pre-update
    `users/<uid>/inqAt < now - 120000`. The catch-text is genuine
    evidence for the rules-side variant — the 1349 bare push had
    no such expectation. WEAK-to-moderate.
11. **NEW — `hb` gating.** Host-gated (modeled) vs member-gated;
    see §5.8.

## 5. Flip table — re-judged for 1608

### 5.1 Cross-user friend writes / force-add (sweep 2, S4)

- **1608 shape:** W4/W5 are byte-identical in structure to 1349.
  Nothing about the friend write path changed.
- **Verdict: OPEN, favored — unchanged.** Same reasoning as 1349:
  the cross-writes are forced, and no payload/transition validate
  is evidenced anywhere in the system. Confidence: moderate.

### 5.2 rankPurge cross-user rank deletes (sweep 1, E-4.1b)

- **1608 shape:** `rankPurge` (@717114) is still invoked only from
  the `admins/<uid>` role listener on role `"admin"`, and now
  additionally returns early unless `seasonPrize(true)` passes.
  The write itself (`update(rank, {<uid>: null, …})`) is unchanged.
- **Verdict: CLOSED for ordinary users, favored — unchanged, one
  notch stronger.** Two independent client gates now hide the only
  caller. Confidence: moderate-strong.

### 5.3 sweep() cross-user room/lobby cleanup (sweep 4, L3)

- **1608 shape:** `sweep()` (@728152) is threshold-identical
  (rooms `meta/at` > 3 h, `limitToFirst 10`; lobby `at` > 120 s,
  `limitToFirst 20`). One nuance: the lobby entry's `at` is now
  refreshed by the live host (`lbBeat`), so the 120 s test tracks
  host liveness rather than entry age — the *rule* question is
  untouched, since M9 already proved the lobby delete is
  existence-gated, and D1 (no ownership field in the entry) still
  holds. Party rooms complicate the room half slightly: the
  leader's 20-minute meta keepalive means an *attended* party
  room never goes stale, but an unattended one is deletable by
  any authed sweeper exactly as before.
- **Verdict: OPEN, favored — unchanged.** Confidence: moderate
  (lobby: high, per M9).

### 5.4 m-message `from` validation (sweeps 1 M1 / 3 C1)

- **1608 shape:** the write shape is identical (member push,
  `from` a payload field), and sweep 5 §2.1 showed the *receiver*
  side now leans even harder on `from` (the reworked `end`/`blk`
  filters compare it against `room.host`). That raises the value
  of a forged `from` without adding any evidence about a rules
  validate.
- **Verdict: OPEN, favored — unchanged.** Still the highest-
  leverage single unknown in the system. Confidence: moderate.

### 5.5 Host-node overwrite → snap/c forgery (sweep 1, M7)

- **1608 shape:** changed on both sides. Client-side, the finding
  is **mitigated** (sweep 5 §1.5): `adoptHost` ignores claims
  naming non-roster or inactive members, `hostWatch` tracks the
  node, `hostStale` re-elects. Rules-side, D4 *removes* one
  hypothetical closure: because the starter legitimately writes a
  **third party's** uid into `host`, no variant can bind the value
  to the writer. The remaining closed variant (previous claimant
  must be roster-absent/`act != true`) is still expressible, and
  still unevidenced; `claimHost`'s adopt-instead-of-retry behavior
  shows the *client* expects overwrites to be contestable, not
  that the rules arbitrate them.
- **Verdict: rules-side OPEN, favored — unchanged; impact
  downgraded by the client mitigation.** A forged claim now has
  to name an active roster member (e.g. the attacker themselves,
  if active) to move honest guests — which is precisely the
  migration case the rule must allow anyway. Confidence:
  moderate.

### 5.6 mkRoom stomping an existing room (sweep 4, L2)

- **1608 shape:** `freeCode`'s blind fallback is gone (sweep 5
  §1.6), and `meta` now carries `own`. That changes the rules
  author's options: a stomp can now be closed three ways —
  create-only coupling (1349 model), an `own`-preserving validate,
  or scoping all post-creation meta writes to `own` (the modeled
  §3 variant). Against closure stands the party keepalive: the
  devs wrote a post-creation meta update into an honest flow,
  which is hard to square with a strictly create-only meta rule
  *unless* the keepalive is silently failing in production
  (possible; `catch`-swallowed) or the grant is `own`-scoped
  (modeled — in which case stomping by non-owners is closed and
  by the owner is a self-own-goal the model need not prevent).
  The member-scoped variant (§4.7c) would re-open stomping for
  any roster member and is the least consistent with the `own`
  field's introduction.
- **Verdict: CLOSED, favored — still weak, but less weak than
  1349.** The introduction of `own` in the same build that added
  an owner-shaped meta update reads as deliberate rules support.
  Confidence: weak-moderate. (Still the cheapest question to
  settle empirically: one root update against a live room's meta
  — not attempted, by policy.)

### 5.7 Save / rank write validation (sweep 1, E1 + E2)

- **1608 shape:** W1 is the same client-composed root update;
  the rank leaf's new conditional omission and the `pr` field do
  not constrain values. The surrounding server reconciliation
  (`/api/eco/sync`, `rp`/`rpAck`) is unchanged from sweep 5 §2.2's
  account: it exists, its verdicts on forged writes are
  UNTESTED-BY-POLICY.
- **Verdict: OPEN, favored strongly — unchanged.** Still a
  Functions-side question, not a rules finding.

### 5.8 Secondary flips

| Finding | Open variant | Closed variant | 1608 verdict |
|---|---|---|---|
| `s/<victim>` cross-write | `s/<uid>` member-writable | `auth.uid == $uid` (modeled) | **Closed — unchanged** |
| `players/<victim>` cross-write | member-writable entries | `auth.uid == $uid` (modeled) | **Closed — unchanged**; note the *create* instance now also rides W10, which changes nothing cross-user |
| Guest `opts`/`bots` rewrite (M6) | member write (modeled) | host-only (barely expressible pre-start) | **Open — unchanged**; `bots` payload is now only `{at}`, impact unchanged |
| `secret/<CODE>/used` inflation | any-authed write | `newData == data + 1` validate | **MOOT in 1608** — the RTDB redeem path was deleted from the client (W8); redemption is `/api/eco/code` now. The rules row is dormant, not closed. |
| `gifts/<uid>/<cid>/got` self-claim forgery | self set `true` (1349) | staff-only | **MOOT in 1608** — claim moved to `/api/eco/gift`; the RTDB write site is gone. |
| `invites/<uid>` push `from` spoof | no validate (modeled) | `from == auth.uid` validate | **Open (weak) — unchanged**; party invites share the shape |
| `blocks/` cross-write | — | — | **No cross-write exists to flip:** W5 writes only `blocks/<me>/<them>` (self-scoped) and nulls the *own* friends leaf; the cross-user effect travels through the `m` `blk` message plus the receiver's cross-**read** of `blocks/<from>/<me>`. Write side closed by construction (self-only, modeled); the either-party **read** is forced by `blockedWith()` and the `blk` handler. The residual risk sits in §5.4 (`blk` with forged `from`), not in the blocks rules. |
| **NEW — `hb` forgery → migration suppression** | `hb` member-writable: any member refreshes a dead host's heartbeat, delaying the staleness re-election the node exists to trigger | `hb` writable only when pre-update `host == auth.uid` (modeled) | **Unknown, leaning closed-by-parity (weak).** `hb` is functionally a sibling of `snap`/`c` (host-liveness traffic), which are *measured* claim-gated (M7); a dev who gated those two has a one-line pattern for the third. But no measurement touches `hb`, and no shipped code even reads it — flagged as the cleanest new unknown of 1608. |
| **NEW — join churn / roster spam vs the `jlim` coupling** | plain self-writes (modeled): a modded client creates/deletes its roster entry at wire speed | create-only coupling (D3/§4.9): fresh joins are rules-rate-limited per uid; reconnects exempt | **Unknown.** The no-fallback join design (W10) makes the coupling *safe to deploy* for the first time — with rlim, `mkRoom` needed its room-only retry precisely because the coupling could strand honest users; no such shim exists for joins. That asymmetry is suggestive but not decisive. UNTESTED-BY-POLICY (testing = joining rooms). |
| **NEW — inquiry spam vs the `inqAt` coupling** | `inquiries` create for any authed user at wire speed; the 2-minute text is a client fiction | create conditioned on stale `users/<uid>/inqAt` (§4.10) | **Leaning closed (weak-moderate)** — uniquely among these rows, the client *tells the user* the limit lives in the write's failure, and `inquire` performs no local throttle before writing. |
| **NEW — `meta/go` forgery (party)** | member write (modeled): any party member sets `go` and drags the party into a room of their choosing | write scoped to the leader — but RTDB rules cannot see "leader" (it is roster order + `own`; an `own == auth.uid` scope *is* expressible via meta) | **Open-leaning (weak)** under the member model; receivers check `by === leader` client-side, so a forged `go` must also forge `by` — a payload field, i.e. §5.4's problem again. An `own`-scoped grant (consistent with §3's meta update clause if extended to children — it is not, in the JSON as written) would close it. Noted as a modeling seam. |
| `sys/owner` bootstrap claim | create-only rule as modeled | no client write at all | **Moot — unchanged** (owner already claimed) |

## 6. Live probes performed (read-only)

Unauthenticated, from this VM, 2026-12-07 JST. GET only; no
writes of any kind, no account creation, no token acquisition.

| Probe | Result |
|---|---|
| `GET /version.json` (start and end of sweep) | 200, `v: 202612061608` both times — build unchanged during the sweep |
| `GET <rtdb>/….json?shallow=true` for the 29 paths listed in M13 | **401 Permission denied on every path**, including `/`, `sys`, `rooms/000000/meta`, and the new roots `jlim`, `apr`, `inv`, `inqs` |

What this does and does not establish: it confirms the model's
floor — no `.read: true` (unauthenticated) anywhere probed, so
the 1349 model's one free choice on read scope (§4.7 of the old
document: `auth != null` vs `true` for `sys`) is now resolved in
favor of `auth != null` for every probed subtree, `sys` included.
It says nothing about authenticated behavior; all M1–M12
guest/member measurements remain the only authenticated evidence,
and they predate 1608. Re-running them would require creating an
account, which this sweep's policy forbids — the 1608 rules are
therefore modeled, at authenticated depth, from the 1349
measurements plus the 1608 write shapes, and every place where
1608 could have changed a measured behavior is flagged above
rather than silently carried over. The one structural candidate
for such a change is §5.6/`own`.

## 7. Most consequential conclusions

1. **The census moved less than the build did.** Of the 1349 root
   updates, W1–W6 survive with one structural change (W3 split),
   W7–W9 left the shipped client entirely (staff surface moved
   behind the server-delivered `/api/adm` module), and two new
   coupled updates appeared — **W10 (join + `jlim`)** and
   **W11 (inquiry + `inqAt` + `inqs`)** — both following the
   rlim pattern of pairing a write with a per-uid timestamp leaf.
   The devs' rules idiom is now clearly "timestamp-leaf coupling
   for rate limits", applied three times.
2. **`own` is the build's most important rules-relevant datum.**
   Room meta finally carries the creator field whose absence
   forced the 1349 model's weakest points (D1-parity for rooms,
   §5.6). Whether the rules read it is INFERRED, but the same
   build writes an owner-shaped meta update (party keepalive),
   which makes "the rules know about `own`" the coherent reading.
3. **D4 kills a hypothetical host-claim hardening.** Because the
   starter writes the *hub's* uid into `host`, value-binding the
   claim was never available; §5.5's rules-side openness is now
   structural, and the client-side `adoptHost` validation (sweep
   5 §1.5) is the only layer that will ever arbitrate claims.
4. **Two findings went moot, not closed.** Secret-code redemption
   and gift claiming no longer touch RTDB from the client
   (W8 removal); their rules rows are dormant. Any future audit
   should not mistake the missing client writes for fixed rules.
5. **The new unknowns are small and sharp:** `hb` gating (§5.8),
   the `jlim` coupling (§4.9), the `inqAt` coupling (§4.10), and
   the scope of post-creation meta writes (§4.7). Each is one
   rules expression wide, each is consistent with all evidence,
   and each is settleable only by an authenticated probe this
   sweep's policy excludes.
6. **Unauthenticated surface: zero.** M13 — every probed path,
   old and new, denies anonymous REST reads. Whatever the rules'
   authenticated subtleties, nothing in 1608 opened a public
   read.
