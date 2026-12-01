# Neon Escape — account & social surface audit (build 1211)

Build audited: 1.0.1+202612011211, decoded chunk `chunk-VXXKEJTP.dec.js`
(byte offsets below refer to that file). Code analysis only; the live
service was not contacted.

Scope: the areas the earlier sweep did not cover — account linking
(Google / mail / account code), account deletion client-side, the friend
system, profile/presence exposure, blocks, push subscription storage,
the client-visible `/api/season` surface, session handling, and the
device-id / ban plumbing. Economy, gacha, save forgery, ranking,
match integrity and the /api gate stack are in `vuln-economy.md`,
`vuln-multiplayer.md`, `vuln-api.md` and are not repeated here.

**CONFIRMED-IN-CODE** = read directly in the client.
**INFERRED** = depends on RTDB security-rule semantics the client
cannot show; the client code proves the *attempted* write/read shape,
not that the rules accept every variant of it.

---

## 1. Account linking

### 1.1 The account code is a Firebase password whose "email" is the public friend code — HIGH (design)

`issueCode()` (≈848.5k) generates the transfer code with `Po(0xc)`:

```js
Po = (n=12) => Array.from(crypto.getRandomValues(new Uint8Array(n)),
              b => vf[b % 32]).join('').replace(/(.{4})(?=.)/g, "$1-")
vf = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"        // 32 symbols, no I/O/0/1
```

12 symbols × 5 bits = **60 bits, CSPRNG, unbiased** (256 = 8×32). The
code is then installed as a real Firebase credential:

```js
// issueCode()
linkWithCredential(user, EmailAuthProvider.credential(Sc(this.code), MF))
//   or, on reissue: updatePassword(user, MF)
Sc = code => "id" + code + "@player.neonescape.app"

// loginCode(friendCode, code)
signInWithEmailAndPassword(auth,
  Sc(String(friendCode).replace(/\D/g, '')),
  code.toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/(.{4})(?=.)/g,"$1-"))
```

Consequences, all CONFIRMED-IN-CODE:

- The login identifier is the player's **friend code** — a public
  9-digit ID printed on the title screen, profile cards and friend
  lists. The 12-character code is the *only* secret protecting the
  account.
- The same credential works against Firebase Auth's REST endpoints
  directly; nothing about the game client (Origin gates etc.) is
  involved.
- **The code never expires.** The only lifetime logic is a *reissue
  cooldown*: `codeLeft()` = `codeAt + 86,400,000 ms − now` (24 h)
  blocks issuing a *new* code more than once a day. A leaked code is
  valid indefinitely until the owner happens to reissue.
- **Takeover is persistent and unrecoverable.** An attacker who signs
  in with a leaked code holds a *fresh* login and can immediately
  reissue (`updatePassword`), rotating the code and locking the owner
  out. The synthetic mailbox `id…@player.neonescape.app` receives no
  mail, so Firebase password reset is a dead end for code accounts
  (`resetMail()` exists only for real mail accounts). There is no
  other recovery path in the client.
- Online guessing is *not* the weak point: 60 bits plus Firebase
  Auth's platform throttling (the client maps `auth/too-many-requests`)
  make brute force impractical. The risk is leakage, not guessing —
  which makes §1.2 matter.

Exploitability: anyone holding the victim's code (screenshot, shared
note, shoulder-surf, §1.2) gains the full account — save, purchases,
paid-coin balance — permanently.

### 1.2 The live account code is stored in plaintext in RTDB — MEDIUM

`issueCode()` first writes the credential to the database:

```js
D.update(users/<uid>/acct, {type: "code", code: MF, codeAt: serverTimestamp()})
```

`acct` is also where link state lives (`reloadAcct()`, `kinds()`).
The client only ever reads its *own* `users/<uid>/acct`, so exposure
to other players depends on the rules (INFERRED) — but a
password-equivalent secret is sitting in a general-purpose database
node that admin tooling, backups, rule misconfigurations or any
future read-path bug can disclose, with §1.1 consequences (no expiry,
no recovery). Storing the code server-side in plaintext is never
necessary: Firebase Auth already stores the credential.

### 1.3 Mail linking — LOW/MEDIUM

`linkMail(email, pw)` (≈851k): user-chosen password, client enforces
only ≥ 8 characters; `linkWithCredential` takes effect immediately.
A verification mail is sent (`sendEmailVerification`) but verification
is **not required** before the credential works — typo'd or
uncontrolled addresses still become working logins, and the account's
recovery story silently depends on that address. `loginMail()` is a
plain email/password sign-in. Code and mail are mutually exclusive
(one password-provider slot): `issueCode()` refuses while mail is
linked and vice versa — a sound constraint, enforced client-side but
also inherent to the single `password` provider.

### 1.4 Google linking — LOW (sound shape)

Popup flow, or a redirect flow when a client ID is configured: the
return handler parses the `id_token` payload client-side only to check
`nonce` against the stored value, then hands the token to
`GoogleAuthProvider.credential` — actual verification is Firebase's.
`auth/credential-already-in-use` falls back to a full sign-in as that
Google account (`switched()`), which is the intended transfer path,
not a link-hijack: linking always binds a provider to the *caller's*
uid, and there is no client primitive that attaches another account's
provider or data to yours. The dangerous direction in this design is
sign-in-as (§1.1), not link manipulation.

Guests (anonymous, no link) cannot be code-hijacked — but they also
have no recovery at all; the account UI says as much.

### 1.5 Account deletion: one fresh session + one POST, no re-authentication — HIGH (chained)

`deleteAccount()` (≈846.1k) gates on: signed in, online. It cancels
onDisconnect handlers, POSTs `/api/acct/delete` with body `{}` and the
current ID token, then tears the session down. The UI adds a two-step
confirmation and a type-「削除」 field — pure UI friction; **the client
performs no re-authentication, password/code re-entry, or recent-login
check**. The error strings the UI handles include server codes
`admin` (staff accounts cannot self-delete), `setup`, and
`auth`/`stale` — from which it is INFERRED the server rejects stale
tokens. That does not help the §1.1 victim: a code-login attacker's
token is always fresh, so a leaked code escalates to **irreversible
account deletion, including the paid-coin balance**, in a single POST.
Deletion of *other* accounts is not possible (the endpoint acts on the
token's uid — see vuln-api.md).

---

## 2. Friend system

### 2.1 Friend codes: public phonebook by design — informational

`ensureProfile()` (≈831.7k) mints the 9-digit code as
`100000000 + floor(Math.random() * 900000000)` (Math.random, but the
claim is a `codes/<code>` transaction with 8 retries, so codes are
unique) and publishes `codes/<code> → uid`. `friendAct("request")`
resolves arbitrary codes with a plain read, so **code ↔ uid mapping
is public to any signed-in user**. That is intended for a friend ID —
but combined with §1.1 it means the account-code login identifier of
every player is public information.

### 2.2 The consent state machine is client-written on both sides — MEDIUM/HIGH (INFERRED)

Friend state lives in `friends/<uid>/<otherUid> ∈ {"in","out","ok"}`,
and every transition is performed by *one* client writing *both*
users' nodes in a single root update (≈862.2k):

```js
// request:  friends/<target>/<me> = "in",  friends/<me>/<target> = "out"
// accept:   friends/<target>/<me> = "ok",  friends/<me>/<target> = "ok"
// remove:   both = null
// block:    blocks/<me>/<them> = {t, n}, friends/<me>/<them> = null,
//           then best-effort remove(friends/<them>/<me>)
```

Cross-user writes into `friends/<other>/…` are therefore *required by
design*. Whether a modified client can skip the request step and
write `"ok"` directly into `friends/<victim>/<attacker>` depends on
whether the RTDB rules validate the value/transition (INFERRED —
Firebase rules in this codebase's style validate shape, not state
machines). If they do not, any player can **force-add themselves as
an accepted friend on a victim's client** — gaining the friend-only
surfaces the victim's settings intend to gate (presence detail,
invites, party) and the victim's trust — without consent. The
victim's own client derives everything from that node
(`friends()` lists `state === "ok"` as friends).

Even in the intended flow, consent checks such as the target's
`pub.req === "off"` refusal are performed by the *requester's* stock
client before writing; the node write itself carries no consent
proof.

### 2.3 Request / invite spam with push amplification — MEDIUM

- No client-side rate limit or cooldown on friend requests or room
  invites; the only gate is `limited("social")`, an admin-imposed
  restriction flag. Request → remove → request cycles re-fire the
  victim's live `friends/` listener popup (`onFriend`) indefinitely.
- `invite()` (≈864.3k) pushes unbounded entries into
  `invites/<targetUid>` ({from, name, code, map, at}); the receiver's
  client prunes only entries older than 10 min or from blocked
  senders, and fresh entries trigger the invite UI.
- Every request/accept/invite also fires `Pe()` → `POST
  /api/push/notify {to, kind}` (kinds `freq`/`fok`/`inv`), so the
  spam reaches the victim's device as **push notifications** even
  with the game closed. (The endpoint's arbitrary-recipient issue is
  vuln-api.md A3; the new point here is that the stock social flows
  themselves generate the traffic with no throttling anywhere in the
  client.)
- The `inv: "off"` / `req: "off"` privacy settings are honored only
  by the stock client performing the action (INFERRED for modded
  clients, same rules caveat as §2.2).

### 2.4 Profile & presence exposure — LOW/MEDIUM

`pubWrite()` (≈832k) publishes, and any signed-in user can read for
arbitrary uids (the friend/invite flows require it):

`pub/<uid>` = {name (≤10), code, char, skin, **lv**, **total**
(lifetime score), req, inv, icon, msg (≤20), rb (ribbon)}.

Additionally the client reads, for arbitrary uids:

- `status/<uid>` = {st: "home"|"game", vis, t} — **live presence**;
- `seen/<uid>` = {t, vis} — **last-online timestamp** (rendered to
  friends as 最終オンライン …).

So any signed-in user can track any player's online state and
last-seen time if they know the uid (and uid ↔ public friend code is
§2.1). The only opt-out, `vis: "hidden"`, works by the *owner's
client* declining to write `status/`/`seen/` — a client-side courtesy,
not an access control. No sensitive fields leak through `pub` (no
email, no acct/link data, no device info) — that part is clean.

### 2.5 Blocks — LOW

`blocks/<me>/<them> = {t, n}`; blocking also strips the friendship on
both sides and ejects the user from a shared lobby (room `blk`
message — see vuln-multiplayer.md). `blockedWith()` reads
`blocks/<them>/<me>`, i.e. **any user can check whether a specific
player has blocked them** — a minor social-graph leak, apparently by
design (used to filter room joins via `roomBlocked()`).

### 2.6 Non-findings

No player→player gifting exists in the client (gifts are ops-issued
via `gifts/<uid>` / `giftAll`; claims covered in vuln-economy.md).
There is no mailbox/DM system; chat exists only as room-lobby and
party messages over the room `m` node (≤60 chars, block-filtered on
the receiving client).

---

## 3. Push — LOW

Web Push, not FCM. `Mo()` (≈798.5k) stores the subscription under the
owner's own node:

```
pushsubs/<uid>/s/<sha256(endpoint) prefix> = {endpoint, p256dh, auth, at}
pushsubs/<uid>/prefs = rc()  (notification preferences)
```

The client writes only its own `pushsubs/` subtree and never reads
another user's. Even if the rules exposed subscriptions (INFERRED),
endpoint + p256dh/auth are not sufficient to send: delivery requires
a VAPID JWT signed with the server's private key (the public key is
fetched from `/api/push/key`; see vuln-api.md). `/api/push/notify`
recipient choice is covered in vuln-api.md (A3) and §2.3 above;
`broadcast {title, body}` is staff-gated server-side.

---

## 4. /api/season client surface — nothing new (informational)

Client calls (all with the caller's ID token):

- `POST /api/season/prize {key}` — claim ended-season prizes;
- `POST /api/season/mine  {key}` — claim per-player season rewards;
- `GET  /api/season/arc?key=` — archived leaderboard.

The client asserts **nothing but the season key** — no totals, ranks
or match counts travel in these payloads. Client-side claim de-dup
is only localStorage flags (`ne.sp.<key>`, `ne.sa.<key>.<uid>`),
trivially cleared, so one-time enforcement must be server-side (and
per vuln-api.md the route does check server state). The residual
trust problem is unchanged from vuln-economy.md §5: eligibility is
computed server-side over `rank/<uid>.total`, a value the client
writes itself.

---

## 5. Session & identity

### 5.1 Session handling — standard Firebase, no device binding

Auth is initialized with the persistence cascade
`[indexedDBLocalPersistence, browserLocalPersistence,
browserSessionPersistence, inMemoryPersistence]` (≈823.7k): a
long-lived refresh token in browser storage, standard SDK refresh,
no client-side session expiry, no device/session binding.
`onAuthStateChanged` drives login; `switched()` (after any sign-in-as
flow) correctly stops presence/watchers, zeroes `_rev`/`_force`/`_uid`
and force-refreshes the token before `afterLogin()` adopts the new
account — no cross-account state bleed found in code.

### 5.2 `did` is a random, resettable, settable local ID — and it is the device-ban key — HIGH

Correction to the 0409-era picture (where `ne.did` was a hardware
fingerprint): in 1211, `Hl()` (≈746.1k) returns

```js
j0() = "d" + base36(crypto.getRandomValues(12 bytes)).slice(0,16)
```

stored in localStorage `ne.did`, mirrored to a 10-year cookie
`ne_did` and IndexedDB `ne-dev`. Format check: `/^d[0-9a-z]{10,30}$/`.

At login the client reads `devBans/<did>` and keeps watching it;
`banned` = `!!devBan || bans/<uid> active`, enforced purely by the
client UI (`app.onBan`). Consequences:

- **Device-ban evasion is trivial (CONFIRMED-IN-CODE).** Clear site
  data (or edit localStorage) → a fresh random `did` is minted → the
  `devBans/<did>` entry no longer matches. The device ban was
  presumably the answer to "banned users just make a new guest
  account"; it does not survive a storage clear. (The `bans/<uid>`
  account ban is likewise enforced only by the banned user's own
  client, and guest accounts are free.)
- **The real fingerprint is recorded but never enforced.**
  `Rl()` (≈746.4k) computes an actual fingerprint (WebGL renderer,
  Intl, navigator/screen properties) stored as `fp` in
  `devs/<uid>/<did> = {fp, ua, t}` on every login. The client never
  checks `fp`; it exists for admin correlation (the ops `devices()`
  view links accounts sharing a `did`, and flags accounts whose
  `fp` matches another account's device).
- **Ban framing (INFERRED, low exploitability).** Because `did` is
  just a localStorage value, an attacker can plant a *victim's* did
  on their own client: their logins then write
  `devs/<attackerUid>/<victimDid>`, admin tooling shows the two
  accounts sharing a device, and if that did is device-banned the
  victim's genuine client is banned too. Requires knowing the
  victim's did, which is not published in `pub/`/`status/`/`seen/` —
  hence low, but the mechanism is entirely client-trust.

### 5.3 Single-session enforcement is client-honored — LOW

`sess/<uid> = {d: did, on, t}`: `sessClaim()` refuses to proceed if a
*different* did was active within 150 s, and `sessBeat()` (60 s
heartbeat) invokes `app.onKicked` when another did takes the node
over. All of it is voluntary: the node is written with a plain `set`,
so a modified client runs parallel sessions freely; conversely,
anyone signed in as the victim (§1.1) can kick the victim's stock
client by claiming the session. No server component participates.

### 5.4 Ban / limit storage recap

- `bans/<uid>` = {until?, reason?} — account ban, read at login and
  watched live; written by ops tooling (admin-surface.md).
- `limits/<uid>` = {sc: {online, rank, social, shop}, until, reason}
  — per-feature restrictions, consulted by the client before room
  play, ranking, social actions and purchases (`limited(scope)`).
- `devBans/<did>` — see §5.2.
- All three are enforced exclusively by the restricted user's own
  client; none of them is checked by any server component visible in
  the client (the /api routes do their own auth, and no ban field
  appears in any /api payload).

---

## Summary table

| # | Finding | Severity | Status |
|---|---------|----------|--------|
| 1.1 | Account code = Firebase password; identifier is the public friend code; code never expires; takeover is persistent and unrecoverable | High | CONFIRMED |
| 1.2 | Live account code stored in plaintext in `users/<uid>/acct` | Medium | CONFIRMED (storage) / INFERRED (exposure) |
| 1.3 | Mail link works before email verification; 8-char floor | Low–Medium | CONFIRMED |
| 1.4 | Google link/transfer flow | Low (sound) | CONFIRMED |
| 1.5 | Deletion needs no re-auth; fresh code-login session can irreversibly delete the account incl. paid balance | High (chained with 1.1) | CONFIRMED (client) / INFERRED (server `stale` check) |
| 2.1 | Friend code ↔ uid mapping is a public phonebook | Informational (feeds 1.1) | CONFIRMED |
| 2.2 | Friend consent state machine written by one client into both users' nodes; direct `"ok"` write may bypass consent | Medium–High | CONFIRMED (write shape) / INFERRED (rules) |
| 2.3 | Friend-request & invite spam, amplified to push notifications; no client throttling | Medium | CONFIRMED |
| 2.4 | `pub/<uid>`, `status/<uid>`, `seen/<uid>` readable for arbitrary uids — profile, live presence, last-seen | Low–Medium | CONFIRMED |
| 2.5 | Anyone can check whether a specific user blocked them | Low | CONFIRMED |
| 3 | Web Push subscriptions under own node only; theft alone insufficient to send | Low | CONFIRMED |
| 4 | /api/season client asserts only the season key | Informational | CONFIRMED |
| 5.2 | Device ban keyed on a random, resettable, settable local ID; fingerprint recorded but never enforced; ban framing possible | High (evasion) / Low (framing) | CONFIRMED / INFERRED |
| 5.3 | Single-session (`sess/`) enforcement is client-honored only | Low | CONFIRMED |
| 5.4 | bans/limits/devBans all enforced only by the restricted user's own client | Medium (systemic) | CONFIRMED |
