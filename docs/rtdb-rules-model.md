# Neon Escape — reconstructed RTDB security-rules model

A desk reconstruction of the (never shipped) Firebase RTDB security
rules, from client code and previously measured live behavior only.
No live contact was made for this document. Sources: the decoded 1349
game chunk (`build-check-1202/chunk-AZRKSS6O.dec.js`, logic identical
to 1211 in all areas cited), `validation-1211.md`,
`wire-capture-2.md` (the 31-root matrix), `admin-surface.md`,
`spec-netcode.md`, and the four vulnerability sweeps.

Confidence labels:

- **MEASURED** — observed against the live rules (guest/member probes,
  synthetic-room bisection, real-match captures).
- **STRONGLY IMPLIED** — the shipped honest client performs this
  operation routinely; if the rules denied it, the game would break
  for everyone.
- **WEAK** — a modeling choice; several variants fit all evidence.

## 0. The measured facts the model must reproduce

| # | Fact | Source |
|---|------|--------|
| M1 | Guest (anonymous-authed) root listens: `lobby`, `news`, `rank` answer **ok**; the other 28 roots (`admins`, `backups`, `bans`, `blocks`, `codes`, `devBans`, `devs`, `ent`, `friends`, `gifts`, `inqs`, `inquiries`, `invites`, `limits`, `newsImg`, `players`, `pub`, `pushsubs`, `redeem`, `ribs`, `rooms`, `secret`, `seen`, `sess`, `sig`, `status`, `users`, `wallet`) are `permission_denied`. | wire-capture-2 §2 |
| M2 | The whole `sys/` subtree is guest-readable (owner/upd/maint/minVer). | admin-surface §2 |
| M3 | Per-uid nodes `admins/`, `devs/`, `sess/`, `bans/`, `limits/`, `wallet/` are readable **for one's own uid** (empty for a fresh guest). | admin-surface §1 |
| M4 | A listen on `rooms/<code>` (room root) is `permission_denied` **even for room members**; listens on exactly 9 subpaths succeed for members: `players`, `meta/opts`, `meta/bots`, `start`, `m`, `snap`, `c`, `s`, `sig/<own uid>`. | validation-1211 |
| M5 | Room creation succeeds **only** as a root multi-path update `{rooms/<code>/meta, rlim/<uid>: ts}` (plus `lobby/<code>` for quick rooms). A single-path `set(rooms/<code>/meta)` is `permission_denied`. | validation-1211 |
| M6 | `set(rooms/<code>/players/<own uid>)` (join) and `set(rooms/<code>/s/<own uid>)` succeed for creator and guest alike. | validation-1211 |
| M7 | `snap`/`c` writes are denied for **everyone** until the writer has claimed `rooms/<code>/host = <own uid>`; after the claim, `set()` and merges succeed. Replaying byte-identical real capture payloads pre-claim was also denied → the gate is writer identity (the claim), not payload validation. | validation-1211 |
| M8 | The start update's room paths (`start`, `host`, `meta/phase`) succeed individually and as a 3-path update from the room creator. | validation-1211 |
| M9 | Deleting `lobby/<code>` when the entry **does not exist** is `permission_denied`; deleting an **existing, seconds-old** entry succeeds (same session, same writer). | validation-1211 |
| M10 | A single-path `set(users/<own uid>, …)` is denied for a fresh guest, while the honest client's `update(users/<uid>, {last})`, `update(users/<uid>, {code, created})`, `update(users/<uid>/acct, …)` and the big `push()` root update all work in production. | validation-1211 + chunk |
| M11 | A raw WebSocket RTDB client presenting **no App Check token** holds full read/write access → App Check is not enforced on RTDB. | sweep 4 (L5), from validation-phase work |
| M12 | The honest join flow **reads `rooms/<code>/meta` and `rooms/<code>/players` before joining** (non-member reads), and `get(rooms/<code>/meta)` is the room-existence oracle for arbitrary codes. | sweep 4 (L1) + chunk |

Two deductions that fall straight out of the measurements:

- **D1 (lobby deletes are identity-blind).** A `lobby/<code>` entry is
  `{at, map, n}` — it carries no creator or member field, so no rule
  can distinguish its creator from any other authed user. Combined
  with M9 (a *fresh* entry is deletable), the lobby write rule can
  only be existence-gated: roughly `auth != null && (data.exists() ||
  newData.exists())` — the one expression that allows create,
  overwrite and delete-of-existing while denying delete-of-nothing.
  An age check (the client's 120 s) is **disproven** for lobby by M9.
- **D2 (meta creation is coupled to the rate limiter).** M5's
  set-vs-update asymmetry with identical payloads cannot come from a
  `.validate` (validation is payload-only and mode-blind). The one
  standard mechanism that distinguishes them is a `.write` rule at
  `rooms/<code>/meta` that inspects the **post-update root** through
  `newData.parent()` chains — i.e. creation is granted only when the
  same atomic update also writes a fresh `rlim/<auth.uid>`. (The
  exact coupling expression is a degree of freedom, §4; the
  *existence* of a same-update condition is forced by M5.)

## 1. Write census — every RTDB write the 1349 client performs

Extracted from the decoded chunk (wrapper `D` = {set, update, push,
remove, get, onValue, onDisconnect, runTransaction, serverTimestamp};
`r(path)` builds refs). "Actor" is who runs the code path in the
honest client.

### 1.1 Root multi-path updates (`update(ref("/"), …)`)

| # | Paths written | Payload | Actor |
|---|---------------|---------|-------|
| W1 | `users/<uid>/save`, `users/<uid>/rev`, `users/<uid>/t`, `users/<uid>/eco`, `users/<uid>/bk`, `rank/<uid>`, `backups/<uid>/<key>` | save JSON string; rev+1; ts; eco counters; `{name, total, ss, ic, rb?}`; backup copy. On failure: retry without backup, then with client-clamped balances. | self (`push()`) |
| W2 | `rooms/<code>/meta`, `rlim/<uid>` (, `lobby/<code>` for quick/party) | meta `{priv, at: ts, phase:"lobby", map, opts}`; rlim = ts; lobby `{at: ts, map, n:0}`. On permission error: retry room-only, then combined ×3 @6 s. | creator (`mkRoom`) |
| W3 | `rooms/<code>/start`, `rooms/<code>/host`, `rooms/<code>/meta/phase` (, `lobby/<code>: null` in ≤1211) | start payload; host = hub uid; phase `"game"` | host/creator (`send({t:"start"})`) |
| W4 | `friends/<them>/<me>`, `friends/<me>/<them>` | `"in"`/`"out"` (request), `"ok"`/`"ok"` (accept), `null`/`null` (remove) | either party (`friendAct`) |
| W5 | `blocks/<me>/<them>`, `friends/<me>/<them>: null` | `{t: ts, n: name}`; plus a best-effort `remove(friends/<them>/<me>)` | self (block) |
| W6 | `sys/owner`, `admins/<own uid>` | own uid; `"admin"`. One retry after 1.8 s. | owner bootstrap (only when `uid === sys/owner`… and the write is what *makes* it so) |
| W7 | `news/<id>`, `newsImg/<id>` | news entry; image string or null | staff (`postNews`) |
| W8 | `secret/<CODE>/used`, `redeem/<CODE>/<own uid>` | used+1 (read-modify-write, no transaction); ts | any player (`redeem`) |
| W9 | `devBans/<did>: null` for each of a banned user's devices | nulls | staff (unban cascade in `setBan`) |

### 1.2 Single-path writes

| Path pattern | Op | Payload fields | Actor |
|---|---|---|---|
| `users/<uid>` | update | `{last: ts}`; `{code, created: ts}` | self |
| `users/<uid>/acct` | update | `{type:"code", code, codeAt: ts}` / `{type:"mail", code:null}` / `{google:true}` | self |
| `codes/<code>` | runTransaction | null → own uid (claim) | self (`ensureProfile`) |
| `pub/<uid>` | set | `{name, code, char, skin, lv, total, req, inv, icon, msg, rb}` | self |
| `sess/<uid>` | set + onDisconnect update | `{d: did, t: ts, on:true}`; OD: `{on:false}` | self |
| `status/<uid>` | set + onDisconnect remove | `{st, vis, t: ts}` | self |
| `seen/<uid>` | set + onDisconnect set | `{t: ts, vis}` | self |
| `devs/<uid>/<did>` | set | `{fp, ua, t: ts}` at login | self |
| `pushsubs/<uid>/s/<subhash>` | set / remove | `{endpoint, p256dh, auth, at: ts}` | self |
| `pushsubs/<uid>/prefs` | set | prefs object | self |
| `ribs/<uid>` | update | ribbon flags (own sync) | self |
| `ribs/<uid>` | update | `{<season>: true, …}` | **staff** (gift flow) |
| `gifts/<uid>/<cid>/got` | set | `true` | self (claim) |
| `gifts/<targetUid>` | push | `{t, body, rw, at: ts, from}` (gift / inquiry reply) | **staff** |
| `giftAll` | push | gift object | **staff** |
| `invites/<targetUid>` | push | `{from: me, name, code, map, at: ts}` (party variant adds `party:true`) | any player |
| `invites/<uid>` children | remove | own-node pruning of stale/blocked entries (via snapshot ref) | receiver (self) |
| `inquiries` | push | `{uid, name, fid, cat, body, at: ts, st:"open", dev}` | any player |
| `alog` | push | `{by: me, act, detail, at: ts}` | staff ops (`log()`) |
| `secret/<CODE>` | set / remove | `{rw, max, used:0, until, note, at: ts}` | **staff** (`makeSecret`) |
| `admins/<uid>` | set / remove | `"admin"` (grantStaff), `"tester"` / null (ops) | owner / staff |
| `bans/<uid>` | set / remove | `{reason, at: ts, until?}` | **staff** |
| `devBans/<did>` | set / remove | `{uid, reason, at: ts}` | **staff** |
| `limits/<uid>` | set / remove | `{sc:{…}, reason, at: ts, until?}` | **staff** |
| `rank` | update | `{<otherUid>: null, …}` for entries with stale `ss` | **admin-role clients only** (`rankPurge`, see §5.2) |
| `rooms` (query) | remove per child ref | whole stale rooms (meta/at > 3 h) | **every room creator** (`sweep`) |
| `lobby` (query) | remove per child ref | entries older than 120 s (client-side filter) | **every room creator** (`sweep`) |
| `lobby/<code>` | update | `{n: <roster size>}` while public & pre-start | room host |
| `rooms/<code>` | remove | whole room (last-leaver cleanup in `leave()`); also `lobby/<code>` remove | last member |
| `rooms/<code>/players/<me>` | set + onDisconnect remove | join entry `{name, char, skin, pet, acc, lv, ok, hc, vote, at: ts, act, pri, v, rb}` | self |
| `rooms/<code>/players/<me>` | update | `lobbySet` whitelist `{ok,hc,vote,char,skin,pet,acc,go,job,spec}`; `{act:false}` (resign); `{act:true, at: ts}` (resume/reconnect) | self |
| `rooms/<code>/players/<me>` | remove | leave / party leave (+ onDisconnect cancel) | self |
| `rooms/<code>/host` | set | own uid (start update W3; migration claim in `pickHost`) | creator / elected host |
| `rooms/<code>/meta/phase` | set | `"ended"` (end flow) | host |
| `rooms/<code>/meta/opts` | set | full opts object | host UI (`sendOpts`; **no check in the Net layer**) |
| `rooms/<code>/meta/bots/<id>` | set / remove | bot entry | any member (`botAdd`/`botDel`, guard is only `!room.started`) |
| `rooms/<code>/m` | push | `{t, from: me, to?, …}` — chat/emo/blk/rq/ev/end envelopes (spec-netcode §6/§8) | any member (ev/end/snap: host in honest flow) |
| `rooms/<code>/snap` | set | snapshot object | host (needs claim, M7) |
| `rooms/<code>/c` | set | base64 frame string | host (needs claim, M7) |
| `rooms/<code>/s/<me>` | set / remove | base64 frame or `"L|…"` lobby string; removed on leave / on P2P link-up | self |
| `rooms/<code>/sig/<peer>/<me>` | set / remove | `{o: sdp, n, at: ts}` offer / `{a: sdp, n, at: ts}` answer; node deleted when the peer opens | peer pair |

Reads the honest client performs on **other** users' nodes (all
STRONGLY IMPLIED): `pub/<any uid>`, `status/<any uid>`,
`seen/<any uid>`, `blocks/<them>/<me>` (`blockedWith()`),
`codes/<any code>`, `secret/<CODE>` (redeem), `rooms/<code>/meta` +
`rooms/<code>/players` pre-join (M12), the `lobby` list query, the
`rank` leaderboard queries, `news`/`newsImg`, `giftAll`, `sys/*`.

## 2. Per-path rules model

`auth` = any Firebase-authenticated user (anonymous guests included —
the game signs everyone in). "Member" below means
`root.child('rooms').child($code).child('players').child(auth.uid).exists()`
evaluated against the pre-write root. "Staff" means
`root.child('admins').child(auth.uid).val() == 'admin'`; "owner"
means `root.child('sys').child('owner').val() == auth.uid`.

| Path | Read | Write | Validate | Conf. | Evidence |
|---|---|---|---|---|---|
| `/` (root) | deny | deny (grants live below) | — | MEASURED | M1: 28/31 roots denied; every successful write traces to a sub-path grant |
| `sys` / `sys/*` | any authed (probably `true`) | — | — | MEASURED | M2 |
| `sys/owner` | (under sys) | create-only: `!data.exists() && newData.val() == auth.uid` | value is a uid string | STRONGLY IMPLIED | Bootstrap W6 ships with retry; 28/31 default-deny posture (admin-surface §2). Never tested live (claim attempt refused by policy) |
| `sys/maint`, `sys/upd`, `sys/minVer` | (under sys) | owner only (no client writer exists) | — | WEAK | Client only subscribes |
| `admins/<uid>` | self; staff/owner (grantStaff reads targets) | bootstrap clause (`auth.uid==$uid && sys/owner` absent pre-update) OR owner OR staff | value ∈ {"admin","tester"} or null | STRONGLY IMPLIED | M3 (own read); W6 + grantStaff + ops set/tester writes in chunk |
| `bans/<uid>` | self | staff | — | STRONGLY IMPLIED | M3; ops `setBan` |
| `limits/<uid>` | self | staff | — | STRONGLY IMPLIED | M3; ops `setLimit` |
| `devBans/<did>` | any authed (holder of the did; rules cannot bind a did to a uid) | staff | — | STRONGLY IMPLIED | Client reads `devBans/<own did>` at login; ops `setDevBan`, W9 |
| `devs/<uid>` / `devs/<uid>/<did>` | self; staff (ban flow enumerates a target's dids) | self (`devs/<auth.uid>/<did>`) | `{fp, ua, t}` shape unenforced | STRONGLY IMPLIED | M3; login write + ban flow reads in chunk |
| `sess/<uid>` | self | self (set + onDisconnect update) | — | STRONGLY IMPLIED | M3; `sessClaim`/`sessBeat` |
| `users/<uid>` (whole node) | self | **no grant at this level** (per-child grants only) | — | MEASURED (denial) + STRONGLY IMPLIED (mechanism) | M10: whole-node `set` denied; honest client never sets the node, only updates children |
| `users/<uid>/save|rev|t|eco|bk` | self | self, **as leaves of the W1 root update** | none inferred (see §5.7) | STRONGLY IMPLIED | W1 is the game's only save path |
| `users/<uid>/last`, `…/code`, `…/created` | self | self (update) | — | STRONGLY IMPLIED | chunk update sites |
| `users/<uid>/acct` | self | self (update at `acct`) | none — the plaintext code sits here | STRONGLY IMPLIED | sweep 2 §1.2 |
| `backups/<uid>/<key>` | self | self (leaf of W1) | none | STRONGLY IMPLIED | W1 |
| `rank` (root) | **any authed** (root listen ok; leaderboard queries) | no grant at this level | — | MEASURED | M1 |
| `rank/<uid>` | (under rank) | self (leaf of W1) — own entry only | none inferred on `total` (§5.7) | STRONGLY IMPLIED | W1; prizes pay on it server-side |
| `rank/<otherUid>` delete | — | **staff** (see §5.2 — the only honest deleter is an admin-role client) | — | WEAK→leaning closed | `rankPurge` fires only when the role listener delivers `"admin"` |
| `codes/<code>` | any authed | claim: `data.val() == null && newData.val() == auth.uid` (transaction); idempotent self-rewrite | value == claimant uid | STRONGLY IMPLIED | `ensureProfile` transaction; friendAct/search resolve codes |
| `pub/<uid>` | any authed | self (set) | none (name/total self-asserted) | STRONGLY IMPLIED | Root denied (M1) but per-uid reads are the friend system's backbone |
| `status/<uid>` | any authed | self (set; onDisconnect remove) | — | STRONGLY IMPLIED | Presence reads for arbitrary uids (sweep 2 §2.4) |
| `seen/<uid>` | any authed | self (set; onDisconnect set) | — | STRONGLY IMPLIED | same |
| `blocks/<a>/<b>` | `auth.uid == $a \|\| auth.uid == $b` | `auth.uid == $a` (set via W5; remove = unblock) | — | STRONGLY IMPLIED | `blockedWith()` reads the *other* party's node; blockList reads own |
| `friends/<a>/<b>` | `auth.uid == $a` (own subtree listener) | **either party**: `auth.uid == $a \|\| auth.uid == $b` | **none on the value/transition** (favored; §5.1) | STRONGLY IMPLIED (write) / WEAK (no-validate) | W4/W5 cross-writes are the design |
| `invites/<uid>` (children) | self (listener + pruning) | create: any authed (push); delete: self (pruning) | none on `from` (favored) | STRONGLY IMPLIED | invite() pushes into targets' nodes |
| `gifts/<uid>` (children) | self | create: staff (push); `…/<cid>/got`: self set `true` | — | STRONGLY IMPLIED | watchGifts/claim + ops gift/reply |
| `giftAll` (children) | any authed (query, limitToLast 20) | staff (push) | — | STRONGLY IMPLIED | watchGifts + ops gift |
| `ribs/<uid>` | self | self (update) OR staff (gift flow) | — | STRONGLY IMPLIED | ribSync + ops gift windows in chunk |
| `pushsubs/<uid>/…` | self | self (set/remove at `s/<sub>`, set at `prefs`) | — | STRONGLY IMPLIED | sweep 2 §3 |
| `inquiries` (children) | staff (query by `st`) | create: any authed (push) | none | STRONGLY IMPLIED | inquiry form + ops list |
| `alog` (children) | staff (query limitToLast 50) | create: staff/owner (push) | none | WEAK (actor gating) | Ops `log()`; all observed callers are staff flows |
| `secret/<CODE>` | any authed | staff (set/remove) | — | STRONGLY IMPLIED | redeem() gets it; makeSecret writes it |
| `secret/<CODE>/used` | (under secret) | any authed (leaf of W8) | none — no increment check (favored) | STRONGLY IMPLIED (write) / WEAK (no-validate) | redeem read-modify-write |
| `redeem/<CODE>/<uid>` | self | self (leaf of W8) | — | STRONGLY IMPLIED | redeem() |
| `news` / `news/<id>` | any authed (root listen ok) | staff (leaf of W7; delNews remove) | — | MEASURED (read) / STRONGLY IMPLIED (write) | M1; postNews |
| `newsImg/<id>` | any authed | staff (leaf of W7) | `data:image/` enforced client-side only | STRONGLY IMPLIED | fillNewsImgs + W7 |
| `wallet/<uid>` | self | **none** (server/Functions only) | — | MEASURED (read) / STRONGLY IMPLIED | M3; no client write site exists |
| `ent/<uid>` | self | **none** (server only) | — | STRONGLY IMPLIED | `ec()` only subscribes |
| `rlim/<uid>` | — | self (leaf of W2; serverTimestamp) | value ≈ now (the coupling in D2 may check freshness) | MEASURED (as part of W2) | M5 |
| `lobby` (root) | any authed (root listen ok; `at` query) | no grant at this level | — | MEASURED | M1 |
| `lobby/<code>` | (under lobby) | `auth != null && (data.exists() \|\| newData.exists())` — create/overwrite/delete-of-existing for **any** authed user; delete-of-nothing denied | none | **MEASURED** (signature) | M9 + D1; covers W2 lobby leaf, host `{n}` update, sweep removes, last-leaver remove |
| `rooms` (root) | **query-scoped only**: plain listen denied; the `sweep` query (`orderByChild "meta/at"` + `endAt` + limit) must pass → `.read` referencing the `query` object | no grant at this level | — | MEASURED (denial) + STRONGLY IMPLIED (query carve-out) | M1 vs sweep() in chunk — a plain `.read:false` at `rooms` would break sweep queries; RTDB rules can scope by `query.orderByChild` |
| `rooms/<code>` (whole) | **deny** (even members) | delete-only grant: `auth != null && data.exists() && !newData.exists()` (see §5.3) | — | MEASURED (read) / WEAK (delete shape) | M4; leave()/sweep() removes |
| `rooms/<code>/meta` | any authed | **create-only, rlim-coupled** (D2): `!data.exists()` + same-update fresh `rlim/<auth.uid>` | none on contents | MEASURED (asymmetry) / WEAK (exact expression) | M5, M12 |
| `rooms/<code>/meta/phase` | (under meta) | member (W3 leaf; `"ended"` set) | — | STRONGLY IMPLIED | M8 |
| `rooms/<code>/meta/opts` | member (listen ok) | member (favored; §5.6) | none | MEASURED (read) / WEAK (write) | M4; Net layer has no host check |
| `rooms/<code>/meta/bots/<id>` | member (listen ok) | member | ids inert unless in template table | MEASURED (read) / WEAK (write) | M4 |
| `rooms/<code>/players` | **any authed** (pre-join roster read) | no grant at this level | — | STRONGLY IMPLIED | M12 |
| `rooms/<code>/players/<uid>` | (under players) | `auth.uid == $uid` (set/update/remove + onDisconnect remove) | **none** — `pri`, `at`, `v` unclamped (favored) | MEASURED (own join) / WEAK (no-validate) | M6; sweeps M2/§2.2 |
| `rooms/<code>/host` | (never read by any client) | member (favored; §5.5): roster member may set it (creator at start; elected host at migration) | value == writer's uid in honest flow; not enforced in favored variant | MEASURED (claim gates M7) / WEAK (overwrite terms) | M7, M8; pickHost claim write |
| `rooms/<code>/start` | member (listen ok) | member (W3 leaf) | none | MEASURED | M4, M8 |
| `rooms/<code>/m/<pushid>` | member (onChildAdded from join watermark) | create: member (push) | **none on `from`** (favored; §5.4) | STRONGLY IMPLIED (write) / WEAK (no-validate) | spec-netcode §6/§8; sweep 3 C1 |
| `rooms/<code>/snap` | member, unlinked (listen ok) | **claim-gated**: pre-update `rooms/<code>/host == auth.uid` | none (M7: payload shape not inspected) | **MEASURED** | M4, M7 |
| `rooms/<code>/c` | member, unlinked (listen ok) | **claim-gated** (same as snap) | none | **MEASURED** | M4, M7 |
| `rooms/<code>/s/<uid>` | member (host route + lobby watcher) | `auth.uid == $uid` (set/remove) | none (arbitrary string: frame or `L|…`) | MEASURED (own write) / WEAK (self-only) | M6; multiplayer §4.1 |
| `rooms/<code>/sig/<to>/<from>` | `auth.uid == $to` (own inbox listen ok) | `auth.uid == $from` (set/remove own-keyed entries) | none on SDP/nonce/`at` | MEASURED (own inbox) / STRONGLY IMPLIED | M4; spec-netcode §4.1 |
| `players` (top-level root) | deny | deny | — | MEASURED | M1; no client path addresses it (legacy) |

## 3. Candidate rules JSON

This is a **model**: it reproduces M1–M12 and keeps every honest flow
in §1 working. It is not the operator's file. Places where a different
expression fits the same evidence are listed in §4 and flipped in §5.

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
        "acct":  { ".write": "auth.uid == $uid" }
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
          ".write": "!data.exists() && root.child('admins').child(auth.uid).val() == 'admin'",
          "got": { ".write": "auth.uid == $uid && newData.val() == true" }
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

    "rlim": { "$uid": { ".write": "auth.uid == $uid" } },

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
          ".write": "auth != null && !data.exists() && newData.parent().parent().parent().child('rlim').child(auth.uid).val() >= now - 30000",
          "phase": { ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()" },
          "opts":  { ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()" },
          "bots":  { "$bot": { ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()" } }
        },
        "players": {
          ".read": "auth != null",
          "$uid": { ".write": "auth.uid == $uid" }
        },
        "host": {
          ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()"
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

Notes on the candidate's mechanics:

- The `snap`/`c` write rule reads the claim from the **pre-update**
  root (`root.…host`), which is exactly M7: the claim must exist
  *before* the write; a claim and a snap in one atomic update would
  not authorize the snap. The honest client never does that.
- The `meta` creation rule reads `rlim` from the **post-update**
  root via `newData.parent()`×3 — the only standard way to make M5's
  set/update asymmetry real (D2). Its freshness window (30 s here) is
  arbitrary; see §4.
- The `rooms/<code>` `.write` grants **only** whole-room deletes
  (`data.exists() && !newData.exists()`); for any non-delete write
  the post-update room node exists, the expression is false, and
  authorization falls through to the sub-path rules. (RTDB grants
  cascade downward and cannot be revoked deeper, so every parent
  grant in this file is shaped to be false for the writes it must
  not authorize.)
- `users/<uid>` deliberately has **no** `.write` at the node level —
  that is what makes M10's whole-node `set` fail while every honest
  child `update` passes.

## 4. Degrees of freedom (variants that fit all evidence)

1. **Meta-creation coupling.** Forced: *some* same-update condition
   distinguishes set from update (D2). Free: its exact form —
   rlim-freshness (modeled), "rlim written in the same update with
   value == now", or a coupled `lobby` write for quick rooms. Also
   free: whether the coupling includes `!data.exists()` (create-only)
   — see §5.6.
2. **Host-claim overwrite terms.** Forced: a roster member can hold
   the claim and a *different* member can take it at migration
   (pickHost writes `host = self` while the old value names someone
   else). Free: whether the rule checks the old claimant's roster
   state (`act`/existence) — §5.5.
3. **All payload validation.** No measured write was ever rejected
   for content reasons (M7's control test is the closest: identical
   payloads, identity decided). Every `.validate` in the model is
   therefore set to "none", but a validate could exist on any path
   whose honest payloads always satisfy it — the candidates that
   matter are enumerated in §5.
4. **Room-delete guard.** Forced: non-members can delete whole rooms
   (sweep) and members can delete their room (leave). Free: an
   `meta/at` age condition on the non-member delete — §5.3.
5. **Staff gating.** Forced: staff flows run from ordinary clients
   whose only credential is `admins/<uid> == "admin"` (or being
   `sys/owner`). Free: whether each staff path checks admin, owner,
   or either; and whether `alog` pushes are staff-gated at all (all
   observed callers are staff flows, but the method ships in every
   client).
6. **Membership definition.** Modeled as "a `players/<auth.uid>`
   entry exists". Free: rules could additionally require
   `act == true`, or phase conditions (e.g. `m` pushes only in
   `lobby`/`game`). Nothing measured distinguishes these.
7. **`sys` read scope.** Modeled `auth != null`; `true`
   (unauthenticated) also fits — anonymous sign-in precedes all use,
   so the two are indistinguishable from the client.
8. **`rooms` query carve-out.** Forced: sweep's query succeeds while
   a plain root listen fails. Modeled via the `query` object; an
   alternative is `.read` at `rooms/$code` combined with
   query-evaluation subtleties — but a plain listen at `rooms/<code>`
   was *also* denied (M4), which is what pushes the model to the
   query-scoped root rule.

## 5. Flip table — rules-dependent findings

For each finding: the variant that makes it **exploitable**, the
variant that **closes** it, and which one the evidence favors.

### 5.1 Cross-user friend writes / force-add (sweep 2, S4)

- **Open:** `friends/<a>/<b>` writable by either party with no value
  validation (modeled). A modded client writes `"ok"` directly into
  `friends/<victim>/<attacker>`; the victim's client lists the
  attacker as an accepted friend.
- **Closed:** a transition validate, e.g. `newData == "ok"` only when
  `data` is `"in"` or `"out"` (both honest accept paths start from an
  existing entry), or `"ok"` writable only when the *other* side
  already reads `"in"`.
- **Favored: OPEN.** The cross-writes themselves are forced (W4/W5),
  and the dev's rules demonstrably gate identity and existence, never
  payload semantics (M7 control). A state-machine validate is
  expressible but would be the only one of its kind in the file.
  Confidence: moderate.

### 5.2 rankPurge cross-user rank deletes (sweep 1, E-4.1b)

- **Open:** `rank/<uid>` delete/write for any authed user.
- **Closed:** deletes gated on the admin role (modeled).
- **Favored: CLOSED for ordinary users — a correction to sweep 1's
  framing.** The chunk shows `rankPurge()` is invoked **only** from
  the `admins/<uid>` role listener, only when the delivered role is
  `"admin"` (and self-guarded to once per session). Sweep 1's "every
  client nulls other players' entries" is true of the *binary* but
  not of any honest *execution*: no non-admin client ever issues the
  write. A rules author who intended public deletion would have no
  reason to hide the only caller behind the admin role. Residual
  risk: an admin account (or the owner) can delete arbitrary rank
  entries — by design. Confidence: moderate-strong.

### 5.3 sweep() cross-user room/lobby cleanup (sweep 4, L3)

- **Open:** room/lobby deletes for any authed user, existence-only
  (modeled for lobby — forced by D1; modeled for rooms by parity).
- **Closed:** rules encode the client's thresholds: room delete only
  when `data.child('meta/at').val() < now - 3h`, lobby delete only
  when `data.child('at').val() < now - 120s`.
- **Favored: OPEN.** The lobby half of the closed variant is
  **measured-dead**: the entry deleted in the validation A-test was
  seconds old (M9), so no 120 s rule exists for lobby. For rooms, an
  age rule remains logically possible, but the same developer wrote
  the sibling rule without one, `meta` carries no creator field, and
  sweep deleters are non-members — existence is the only condition
  the two deletes provably share. Escalation worth noting: the
  query-scoped `rooms` read (forced, §4.8) accepts any `endAt`, so a
  modded client can enumerate *all* rooms by `meta/at`, not just
  stale ones, and — under the open variant — delete them.
  Confidence: moderate (lobby: high).

### 5.4 m-message `from` validation (sweeps 1 M1 / 3 C1)

- **Open:** `m/<pushid>` create for any member, no validate on
  `from` (modeled). Forged `end`, forged `snap`, host impersonation,
  block-bypassing chat spoofing all work.
- **Closed:** one line — `.validate`/`newData.child('from').val() ==
  auth.uid` on `m` children (plus `to` sanity). No honest flow
  violates it: every honest push sets `from` to the writer's uid.
- **Favored: OPEN.** Nothing measured bears on it directly; the
  inference is stylistic but consistent — across ~35 paths the model
  needs zero payload validates to reproduce every measurement, and
  the two identity checks that provably exist (host claim, per-uid
  subtrees) are path-shaped, not content-shaped. This single missing
  line is the highest-leverage unknown in the whole system.
  Confidence: moderate.

### 5.5 Host-node overwrite → snap/c forgery (sweep 1, M7)

- **Open:** `rooms/<code>/host` writable by any roster member
  (modeled). Any member overwrites the claim, then writes `snap`/`c`
  that every guest applies as host traffic — full state fabrication
  without winning succession.
- **Closed:** the write additionally requires the previous
  claimant's roster entry to be absent or `act != true` (a real
  migration), or requires `phase == "lobby"`-style conditions.
- **Favored: OPEN.** Migration *forces* member-overwrite of a live
  claim in at least the stale case, and no measurement shows the
  rules inspecting roster state for this path. The simplest rule
  consistent with M7+M8 is member-only. Note the floor: even under
  the closed variant, sweep 1's M2 (`pri` succession) still delivers
  host authority on a genuine disconnect — closing M7 does not close
  host takeover, it only removes the no-wait version. Confidence:
  moderate.

### 5.6 mkRoom stomping an existing room (sweep 4, L2)

- **Open:** the meta rule is the rlim coupling *without*
  `!data.exists()` — anyone can re-run the mkRoom update against a
  live code (fresh rlim in the same update) and reset its meta
  mid-match.
- **Closed:** create-only coupling (modeled: `!data.exists()` in the
  meta rule). Stomping is denied; `freeCode`'s unchecked 7th-try
  fallback becomes a guaranteed no-op instead of a blind stomp.
- **Favored: CLOSED, weakly.** The 1211 hardening pass was aimed
  precisely at room-creation abuse (the rlim itself), and a
  create-only clause is the natural companion. But no measurement
  distinguishes the variants — nobody ever attempted a stomp. This
  is the cheapest open question in the model to settle empirically
  (one root update against a live room's meta). Confidence: weak.

### 5.7 Save / rank write validation (sweep 1, E1 + E2)

- **Open:** per-uid self-writes with no `.validate` on the `save`
  string or on `rank/<uid>/total` (modeled). Save forgery and ranking
  poisoning work exactly as sweep 1 describes.
- **Closed:** only a content validate could close it — and the
  plausible ones don't: a monotonicity check
  (`newData.child('total') >= data.child('total')`) still permits
  arbitrary inflation; a growth-rate cap would need cross-node state
  rules cannot see (match history lives behind the API). A hard cap
  would break honest lifetime totals.
- **Favored: OPEN, strongly.** This finding is **rules-independent
  in practice**: the honest design *requires* the client to write
  arbitrary-shaped progress blobs and self-computed totals, the 1211
  caps were shipped client-side as the stated mitigation, and no
  measured write anywhere was content-rejected. No rules variant
  consistent with the honest client closes E1/E2; only server-side
  recomputation (Functions) could, and the save path has none.
  Confidence: strong.

### 5.8 Secondary flips (one line each)

| Finding | Open variant | Closed variant | Favored |
|---|---|---|---|
| `s/<victim>` cross-write → move another's entity (multiplayer §4.1) | `s/<uid>` writable by members | `auth.uid == $uid` (modeled) | **Closed** — no honest flow writes another's stream; self-only is the natural rule |
| `players/<victim>` cross-write → force migration (multiplayer §2.3) | member-writable entries | `auth.uid == $uid` (modeled) | **Closed** — same reasoning; M2 then requires a genuine disconnect |
| Guest `opts`/`bots` rewrite (sweep 1, M6) | member write (modeled) | host-only — barely expressible pre-start (no claim exists yet; "host" is just earliest `at`) | **Open** — the rules cannot name a pre-start host |
| `secret/<CODE>/used` inflation → code DoS (economy §5.2) | any-authed write (modeled) | validate `newData == data + 1` | **Open** (weak) — same no-validate style |
| `invites/<uid>` push `from` spoof | no validate (modeled) | `from == auth.uid` validate | **Open** (weak) — same pattern as §5.4 |
| `sys/owner` bootstrap claim (admin-surface §2) | create-only rule as modeled — first authed user to write it wins, but only while unset (it is set) | no client write at all (owner set via console) | **Moot** — owner is already claimed; the modeled rule is inert either way |

## 6. Most consequential conclusions

1. **The rules are tightly reconstructable.** Default-deny roots,
   per-uid self-service subtrees, member-gated room subtrees,
   claim-gated `snap`/`c`, existence-gated `lobby`, rlim-coupled
   room creation, and a query-scoped `rooms` read reproduce every
   one of the twelve measured behaviors. The model is forced at
   most points; the genuine unknowns concentrate in payload
   validation, which the evidence suggests is absent everywhere.
2. **Sweep 1's scariest cross-user item downgrades.** `rankPurge`
   runs only on admin-role clients, so cross-user rank deletion is
   most likely staff-gated in the rules too (§5.2). The "writable
   blast radius is your own data" verdict of sweep 1 survives —
   through the rules, not just the client.
3. **The reverse holds for cleanup.** `sweep()` deleters are
   non-members deleting nodes that carry no ownership fields; the
   lobby half is *provably* existence-only (a fresh entry was
   deleted in measurement). Arbitrary room/lobby deletion by any
   authed user is the model's most destructive open variant (§5.3).
4. **Three High/Critical chains hang on single missing validates**
   — `m.from` (§5.4), the host claim (§5.5), friend `"ok"` (§5.1) —
   each one line long, each consistent with everything measured,
   and each doubted for the same reason: this rules file, wherever
   it was careful, was careful about *paths and identity*, never
   about *content*.
5. **E1/E2 (save forgery, ranking poisoning) are not rules
   findings at all.** Every rules variant that keeps the honest
   client working leaves them open (§5.7). If the operators fix one
   thing server-side, it is there — in Functions-side recomputation
   — not in this file.
