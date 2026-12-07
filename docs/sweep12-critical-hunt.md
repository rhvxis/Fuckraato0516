# Sweep 12 — Critical-only re-hunt: XSS→token theft, maintenance, task expansion, missed-surface census (build 1700)

Date: 2026-12-07. Target build: `1.1.6+202612070034` (build stamp
`202612070034`), confirmed still live at the time of writing
(`GET /version.json` → `{"build":"1.1.6+202612070034", …}`, read-only).
Materials: the decoded build-1700 tree in `live-1700-dec/` (same corpus as
sweep 11). This sweep deliberately does **not** re-dig candidates A–E of
sweep 10 or the areas closed by sweeps 5–11; it hunts only the angles that
had never been examined with a Critical lens:

1. the XSS → token-theft chain (token storage × every remote-data string sink),
2. the maintenance feature added in 1700 (`sys/maint`, `/api/maint/tick`),
3. the trust boundary of the expanded task/minigame set (24 types in 1700),
4. a whole-tree census of dangerous patterns, with a per-hit reachability
   verdict (negative results recorded).

Method and policy are unchanged: static analysis of the decoded client plus
the read-only probes already recorded in sweep 11 for this same build. No
writes, no account creation, no token acquisition or presentation, and the
sweep-10 A/E live-confirmation procedures were **not** executed (they await
the user's separate explicit approval). Verdict labels are strict:
CONFIRMED / REFUTED / UNKNOWN; nothing is promoted to Critical on
speculation.

**Headline result: no new Critical and no new High.** The XSS→token chain is
REFUTED at code level for build 1700 — the tokens are maximally exposed *if*
script execution were ever obtained (they live in `localStorage`), but every
remote-data string sink in the client is escaped, stripped, or
property-assigned, including the one sink (news images, old finding C-4)
that used to concatenate a server-supplied URL into `innerHTML`. The
maintenance feature is client-gated only, which cuts both ways and neither
way is Critical (see §2). The 1700 task expansion changes nothing about the
completion-attestation model (§3). The dangerous-pattern census is clean
except for the already-known server-delivered-module surfaces (§4). Two
items remain UNKNOWN, both server-side and both unreachable by read-only
means: the effect of `POST /api/maint/tick`, and whether the real RTDB
rules would let a non-admin write `sys/maint` (no client code path attempts
it).

---

## 1. XSS → token-theft chain

The chain needs two halves: (a) tokens worth stealing, reachable from
same-origin script; (b) a sink where **another user's** data reaches script
execution in a victim's client. Half (a) is fully present. Half (b) is not
found anywhere in build 1700.

### 1.1 Where the secrets live (CONFIRMED, code level)

| Secret | Storage | Notes |
|---|---|---|
| Firebase refresh token + ID token (`stsTokenManager`) | `localStorage`, key `firebase:authUser:<apiKey>:[DEFAULT]` | Standard Firebase Auth web persistence: the serialised user object contains `stsTokenManager.refreshToken` and the current access token. Readable by any same-origin script. |
| Same, pre-migration copy | IndexedDB `firebaseLocalStorageDb` / store `firebaseLocalStorage` | A client migration helper (`Kd`) reads an auth user stored in IndexedDB, copies it into the `localStorage` key above, and deletes the IDB entry. Either way the tokens end up in `localStorage`. |
| Account code (the credential behind account recovery / merging) | Inside the save object; copied to `localStorage` `ne.orphan` as `{code, at}` when an account is orphaned by an account switch | Plaintext, same-origin readable (consistent with sweep 5/10 finding S1 — the code was already known to be a client-held plaintext credential). |
| Device id `did` | `localStorage` `ne.did`; mirrored to a 10-year cookie `ne_did` (`SameSite=Lax; Secure`, **no HttpOnly**) and to IndexedDB `ne-dev` (store `k`, key `did`) | Not a session credential by itself, but it is the key of the `did`-based device ban (sweep 5, S3) and of `/api/acct/reg {did}`. The non-HttpOnly cookie mirror means even a non-script cookie read path would expose it; noted for completeness, not a finding on its own. |
| Google-link nonce | `localStorage` `ne.gn` = `{raw, h, state, t}` | The **raw** nonce is stored, not only its hash. The returning `id_token` is parsed from `location.hash`; `state` and the nonce hash are checked before use and the hash is stripped via `history.replaceState`. A nonce is single-purpose and short-lived; even with XSS this adds nothing beyond the Firebase tokens above. |

Consequence framing: **if** any same-origin script-execution primitive
existed, it would immediately be full session theft (refresh token →
indefinite ID tokens → the account, its save, and every token-authenticated
`/api` route). That is exactly why the sink census below matters, and why
its negative result is the substantive finding of this section.

### 1.2 Sink census — every remote-data string sink, re-adjudicated in 1700

"Remote" = data another user (or a host, or the server on another user's
behalf) can influence. Escape helpers in this codebase are a family of
near-identical functions of the form
`String(x).replace(<control/BiDi chars>, '').replace(/[&<>"']/g, …)`; a few
weaker variants **strip** `[&<>"']` to `''` instead of encoding (safe for
element content, and the stripped values are never placed in an attribute
or URL context — checked per sink).

| # | Sink | Remote input | 1700 treatment | Verdict |
|---|---|---|---|---|
| 1 | News image URL (old **C-4**) | Server-published news entries | **Fixed in 1700.** The image value is validated before use: either a `data:image/(png\|jpeg\|webp\|gif);base64,…` string under 3,000,000 chars, or a same-origin relative path matching `/^\/[\w./-]{1,120}$/` (which rejects `//host` protocol-relative URLs). The renderer additionally requires the `data:image/` prefix and assigns via the `src` **property**; on any mismatch the element is removed. No string concatenation into `innerHTML` remains on this path. | REFUTED (was Low in 1608; the concatenation is gone) |
| 2 | News title / body | Server-published news | Title and every body line pass the escape helper before insertion. | REFUTED |
| 3 | Room / party chat text and sender names | Other players in the room/party | Chat is accepted only pre-start and sliced to 60 chars at ingestion; the paint function escapes name, text, and system lines. Emotes render only from a local constant table (no remote emote data). | REFUTED |
| 4 | Player names everywhere else (lobby, roster, results, rankings) | Other players | Names are normalised at ingestion (control/BiDi strip + length slice) and escaped at each render site. In the in-game HUD log path the name accessor additionally **strips** `[&<>"']` outright and wraps the result in a `<b>` tag by design — the log's `innerHTML` insertion is therefore safe by construction. 3D name labels use `textContent`. | REFUTED |
| 5 | Party code / party member rows | Party members | Member names normalised + escaped as in #4. The one raw `innerHTML` insertion of a party code inserts the **local user's own** code (self-data; self-XSS is not a vulnerability). | REFUTED |
| 6 | Invites (list + popup) | Inviting player | Sender name sliced to 10 chars at ingestion and escaped at both render sites. | REFUTED |
| 7 | Survey titles, descriptions, options, gift labels | Server (`POST /api/survey/list`, token-authenticated) | All rendered through the escape helper. Free-text survey **answers** are only submitted; the client never re-renders one user's answer into another user's view. | REFUTED |
| 8 | Gifts / mail titles and bodies | Server / other users via server | Rendered through the escape helper. | REFUTED |
| 9 | Maintenance message (`sys/maint.msg`) | Server / operator | Escaped at render (see §2). | REFUTED |
| 10 | Share module (`share-*.js`) | Local user's own results only | Canvas rendering; share text is `encodeURIComponent`-ed into `https://x.com/intent/post?text=…`; the window is opened with `opener=null` / `rel=noopener`; the image goes through a blob URL. No remote input exists in this module. | REFUTED (no remote input) |
| 11 | Docs pages (`/<doc>.html`: terms/privacy etc.) | Operator's own static pages | Fetched same-origin, parsed with `DOMParser`, `script` elements (and headings/footer chrome) removed, then the `<main>` content is inserted. The source is first-party static content, not user data; noted because it is the tree's only `DOMParser` use. | Not a remote-data sink |
| 12 | Host event strings in-game (`ev` say/toast/log lines) | Room host | Text is built from local constant tables plus slot→name lookups via the stripping name accessor (#4); the toast entry point escapes its argument before the log insertion. | REFUTED |

Escape-bypass angles checked explicitly, per the sweep brief:

- **Attribute context**: the renderers that place values inside attributes
  use the full `[&<>"']`-encoding variant, so quote-breakout is not
  available. The strip-variant helpers feed element content only.
- **URL context**: the only remote-influenced URL assignment left is the
  news image, now allow-listed and property-assigned (#1). Avatar/icon
  URLs in profiles are composed from local constant tables and numeric
  ids, not from free remote strings.
- **Double insertion** (already-escaped data inserted twice): chat and
  party messages are stored raw (post profanity filter) and escaped
  exactly once, at paint time; names are normalised once at ingestion and
  escaped at the sink. No path stores an escaped string and later
  re-inserts it as markup. Double-escaping (harmless) occurs in a couple
  of name paths; the dangerous direction (escape-then-decode, or
  insert-then-reparse) does not occur.
- **`insertAdjacentHTML`** (12 hits, all in the main chunk): all call
  sites insert locally built template constants; remote values reach them
  only through the escaped paths above.

### 1.3 Verdict for §1

The XSS→token-theft chain is **REFUTED at code level for build 1700**: no
remote-data sink reaching script execution was found, and the one
historical concatenation sink (C-4) is closed by an allow-list plus
property assignment. The token-storage half (§1.1) stands as a documented
amplifier: it raises the stakes of any *future* sink, and it is the reason
this chain should be re-checked whenever a new remote-data display feature
ships — but an amplifier without a sink is not a Critical.

---

## 2. Maintenance feature (new in 1700) — per-route audit

### 2.1 Data model and readership

`sysWatch()` subscribes to `sys/maint` (alongside `sys/owner`, `sys/upd`,
`sys/minVer`). The value is consumed as `{on, sat, until, msg}`:

- `maintEff()` returns the stored object, with one synthesis: if `on` is
  falsy but `sat` is a finite timestamp and `now >= sat`, it returns
  `{...maint, on: true, at: sat}` — a scheduled maintenance **takes effect
  on the client at the scheduled time** without any further server push.
- `inMaint()` = `maintEff().on && !isAdmin`, where `isAdmin` is
  `Net.role === "admin"` and the role is read from `admins/<ownUid>` at
  login (server-side data, not a client constant — see §4).
- `inMaint()` gates `App.enter()`, `Net.quick()`, and `Net.joinRoom()`.
  All three gates are **client-side only**.
- `maintWatch()` (15 s interval) fires "maintenance soon" notices at the
  30/10/5/1-minute thresholds before `sat`, and once `sat` passes it shows
  the maintenance screen and fires the tick (§2.3). The `msg` string is
  escaped at render.

### 2.2 Who can write `sys/maint`?

The client contains **no writes to `sys/` on any maintenance path** (the
only `sys/` write in the client at all is the pre-existing owner-claim
flow, which writes `sys/owner` together with `admins/<uid>` — unrelated to
maintenance and unchanged since before 1700). There is no client code
path — honest or merely hidden — that sets `sys/maint`.

Impact adjudication, both directions from the brief:

- **"Confine everyone to the maintenance screen"** would require a write
  to `sys/maint` landing under the real RTDB rules. No client path
  attempts it, so the question is purely a rules posture question of the
  same family as sweep 7's open `sys/` flips. **UNKNOWN** (rules-side;
  not testable read-only), with no new evidence in 1700 either way. If it
  were writable it would be an availability attack (all non-admin clients
  honour `on`/`sat`, including the client-side scheduled synthesis), i.e.
  High at most — not Critical, and currently unsupported by any evidence.
- **"Ignore maintenance"** is trivially possible for a modified client
  (the gates are local), but it buys the modifier nothing server-side:
  maintenance is an operator availability control, not an authorisation
  boundary, and no privileged data or function is gated by `inMaint()`.
  **Not a vulnerability.**

### 2.3 `POST /api/maint/tick`

- **Caller**: `maintWatch()`, once, when the scheduled time passes.
- **Shape** (CONFIRMED from code): `fetch("/api/maint/tick", {method:
  "POST", headers: {"X-NE-V": String(<build constant>)}})` after a random
  0–4 s delay. **No body, no ID token, no identifier of any kind.** The
  response is ignored entirely — nothing in the client depends on it.
- **Route posture** (sweep 11, same build, read-only): `GET
  /api/maint/tick` → 404 (POST-only route).
- **Server-side effect**: **UNKNOWN.** The request shape (anonymous,
  content-free, response ignored, jittered) is consistent with a
  liveness/counting beacon — e.g. "a client has seen the maintenance
  start" telemetry, in line with `/api/diag/send`'s role. Because the
  route accepts unauthenticated POSTs from anyone on the internet, its
  abuse ceiling depends entirely on what the server does with it: if it
  performed a privileged action (actually starting maintenance, mutating
  shared state) on the strength of this beacon, that would be serious;
  there is **no evidence** that it does, and the client's design (fire
  once per client at `sat`, ignore the reply) points the other way. Per
  policy the POST itself was not issued (it is a state-changing call,
  not a read-only probe), so this stays UNKNOWN with the minimal
  verification noted in §5.

### 2.4 Verdict for §2

No Critical/High. The feature is a client-side display gate fed by a
server-controlled node; the only open questions are server-side (tick
effect, `sys/` rules posture) and both are UNKNOWN rather than evidenced.

---

## 3. Task expansion in 1700 (24 minigame types) — trust boundary

Sweep 11 established that 1700 grows the minigame set from 13 to 24 types
(new: among others `safe`, `memcode`, `word`, `wire`-family variants —
all methods on the single engine-chunk minigame class). Sweep 9's
conclusion for the completion path was: a guest's minigame success is
attested only by the guest sending `rq "task"`; the host validates
proximity and state, nothing about the minigame itself. The 1700
re-check, at the code level:

- **The request-kind whitelist is unchanged.** The host's `rq` kind list
  in 1700 is identical to 1608's 20 kinds
  (`task, rescue, call, mobj, use, lock, punch, shoot, card, pgo, ixKit,
  ixSt, ixRs, ixAd, ixStop, ixSk, scan, lift, ride, xm, pk`). The new
  minigame types introduce **no new request kind** and no new message
  shape.
- **Host adjudication of `rq "task"` is unchanged**: terminal exists,
  horizontal distance < 3, requester `st === "free"` → `taskDone`. No
  team check (as before). `rq "mobj"` is likewise unchanged (proximity
  only; no team/`st` check — sweep 9's Low stands, neither better nor
  worse).
- **The new minigames are entirely local.** Each type generates its own
  challenge on the guest's own device with `Math.random` — e.g. `safe`
  generates the combination locally, `memcode` generates the code
  locally, `word` is free-text input — and success calls the shared
  `win(delay)` → `finish(true)`. The challenge, the answer, and the
  judgement all live on the same untrusted client; nothing about the
  minigame is transmitted to, or verified by, the host or any server.
  The 11 new types are alternative local UIs over the **same** terminal
  completion claim that sweep 9 already rated.

**Verdict for §3: no worsening, no new finding.** The trust boundary is
exactly where sweep 9 left it (host-trusted proximity claims for
terminals/mission objects; the mission/reward consequences remain
bounded by the match-result and economy paths already adjudicated in
sweeps 9–10). The expansion adds attack *surface* only in the trivial
sense of more local code; it adds no new server- or host-asserted
completion or reward path.

---

## 4. Missed-surface census — dangerous patterns over the whole 1700 tree

Grep-based census over all decoded 1700 files, per-hit adjudication.
Counts are occurrences in the decoded tree.

| Pattern | Hits | Adjudication |
|---|---|---|
| `eval(` | **0** | Clean. |
| `document.write` | **0** | Clean. |
| `new Function` / `Function(...)` constructor | 1 per chunk | In every chunk this is the obfuscator's constant global-getter (`Function("return (function(){}.constructor(\"return this\")())")`) plus its string-deobfuscation wrapper. The argument is a compile-time constant; no data — remote or otherwise — reaches it. **Not a sink.** |
| `.innerHTML =` via dot notation | 0 (assignments go through bracket notation; `innerHTML` appears 253 times overall) | All insertion sites were covered by the sink census (§1.2) or insert local template constants. |
| `insertAdjacentHTML` | 12 (all main chunk) | Local templates only; see §1.2. |
| `srcdoc` | **0** | Clean. |
| `DOMParser` | 1 | Docs pages only; §1.2 #11. |
| `window.addEventListener("message", …)` consuming web content | **0** | The only `message` listener in the page is on `navigator.serviceWorker` (the update handshake: it replies `"ok"` through the port iff `data === "ne-swup"` — a constant comparison, no data consumed). `sw.js` uses a MessageChannel port ping for the same handshake and **origin-checks** notification-click URLs against its own origin. The WebRTC data-channel `onmessage` is the already-audited hub channel (sweeps 5/9), not a `postMessage` surface. **Negative result: no origin-less web `postMessage` consumer exists.** |
| `location` assignment from remote data | **0** | All assignments use constants: the update/reload flow, the boot watchdog (`location.replace("/?r=" + Date.now())`), and the config old-version fixer. The Google-link flow **reads** `location.hash` (validates `state` + nonce hash, then strips it) but assigns nothing remote-controlled. |
| JSON loaded as script / JSONP | **0** | No `<script src>` is ever built from data; see dynamic `import()` below for the module-loading surface. |
| Dynamic `import()` | 27 | Enumerated exhaustively. Arguments are: (a) compile-time constant chunk paths (share, dive, gacha-cine, high-quality sign data, Firebase modules under the constant CDN base); (b) the **pack loader** — `import("/api/pack/m/" + encodeURIComponent(id) + "?h=" + … [+ "&t=" + token])` for ids from the server-delivered pack list (sweep 10 candidate D surface; list is empty for anonymous/bogus callers, measured); (c) the **map-ticket loader** — `import("/api/m/" + encodeURIComponent(t) + "/" + encodeURIComponent(f))` with `t`/`f` from a version-checked server response (sweep 6/11 surface); (d) the **admin module** — `import("/api/adm?t=" + encodeURIComponent(<own ID token>))`, gated client-side on a non-null `admins/<uid>` role, server returns 401 for absent/bogus tokens (sweep 10). No import path is influenced by another *user's* data; (b)–(d) are server-issued by design and were adjudicated in sweeps 6/10/11. **No new surface.** |
| Token-bearing URL to an external origin | **0** | The ID token appears in a URL only same-origin (`/api/adm?t=`, pack `&t=`) — already recorded as Low in sweeps 5/10 (log/referrer exposure class). No redirect or link sends a token off-origin. The only external URL construction is the X/Twitter share intent, which carries `encodeURIComponent`-ed share text and no token. |
| Client-constant debug / staff determination | None that grants anything | Staff state comes from server data: `Net.role` is read from `admins/<ownUid>`; `isAdmin` ⇔ `role === "admin"`; the pack debug gate is `!!role`. Client globals in `config.js` (`NE_PREVIEW`, `NE_AUDIO`, `NE_TURN_URL`, …) configure the local client only — e.g. setting `NE_PREVIEW` merely takes the *local* client offline; it is not set by the shipped config and confers no server-side privilege (the server checks behind `adm`/pack were measured in sweep 10). A local-storage flag `ne_adm` only hides admin UI chrome. **Negative result: no client-side constant confers staff or debug capability.** |
| Anti-tamper / self-defence notes | — | The client prints the standard "stop — pasting here is a scam" console warning and has a copy/paste guard helper. Cosmetic; neither a control nor a finding. |

---

## 5. Consolidated verdicts and what remains UNKNOWN

### Newly REFUTED / closed in this sweep

- **XSS → Firebase-token theft chain** (the sweep's main candidate):
  REFUTED at code level for build 1700. Token storage is maximally
  script-reachable (§1.1), but no remote-data sink reaches script
  execution (§1.2), and the historical C-4 news-image concatenation is
  fixed by an allow-list + property assignment.
- **Maintenance confinement via any client path**: REFUTED (no client
  writes `sys/maint` exist). **Maintenance bypass as a vulnerability**:
  REFUTED (client-side gate, no server-side privilege behind it).
- **Task-expansion trust-boundary worsening**: REFUTED (whitelist and
  host adjudication unchanged; new types are local-only UIs over the
  same claim).
- **Missed-surface classes**: `eval`, `document.write`, `srcdoc`,
  origin-less web `postMessage`, remote-data `location` assignment,
  JSON-as-script, off-origin token redirects, client-constant staff
  grants — all **absent** (negative results, §4).

### Still UNKNOWN (server-side; not testable under read-only policy)

1. **`/api/maint/tick` server effect.** Client side is a content-free
   anonymous beacon whose response is ignored. Minimal verification
   (NOT performed — it is a state-changing POST): issue one tick from a
   test context and observe whether any shared/privileged state changes;
   or obtain the route's server behaviour from the operator. Until then
   no severity is assigned.
2. **`sys/maint` writability under the real RTDB rules** (confinement
   prerequisite). No client path exists; this is a rules-posture
   question in the same family as sweep 7's open `sys/` flips. Minimal
   verification would be the same class of own-account write probe as
   sweep 10's A/E procedures — **not performed**, and it is not part of
   the A/E approval currently pending with the user.
3. Sweep 10's **A4** (`mergedTo` wildcard-child grant) and **E3**
   (roster-entry `.validate` absence) remain exactly as sweep 10/11 left
   them: UNKNOWN, one condition each, live confirmation awaiting the
   user's explicit approval. Nothing in sweep 12 changes either.

### Bottom line

Sweep 12 finds **no new Critical and no new High** in build 1700 from the
four fresh angles. The most valuable result is a strong negative: the
token-theft chain that the client's `localStorage` token storage makes
*consequential* is not *reachable* — the codebase's escaping discipline
held up under a sink-by-sink re-audit, and the one sink that used to leak
(C-4) was fixed by the developer between 1608 and 1700. The remaining
Critical-grade uncertainty in this title is unchanged and concentrated
where sweep 10 left it: candidates A and E, each one rules-side
condition away, each awaiting a user-approved minimal live check.
