# Vulnerability sweep 9 — service worker / PWA, the WebRTC hub, CPU (bot) trust boundaries, and the task/item delta (build 1.1.6+202612061608)

Ninth pass, scoped to the four areas sweeps 1–5 left open or
explicitly deferred:

1. **SW / PWA / manifest**: the full 1608 `sw.js`, the live
   `manifest.webmanifest`, and the SW registration / update code in
   `live-index.html` and the inline UI module.
2. **WebRTC hub**: the 1608 `Hub` class (`Da`) in
   `chunk-ZPEZXDSR.dec.js`, excluding the two items sweep 5 §1.7
   already closed (offer SDP ≤ 16,000 chars, 3 s per-sender rebuild
   throttle in `Hub.onSig` — verified present, not re-reported).
3. **CPU AI trust boundary**: who simulates bots in 1608, how (and
   whether) bot entities are distinguishable from humans, and how
   `/api/bp/cpustart|cpuend` (sweep 5 §1.10) actually bind to a CPU
   match.
4. **Task/item delta**: `spec-tasks-items.md` (0822/0409) diffed
   against the 1608 `doReq` / `applySnap` / item code, including the
   `applySnap` unknown-mission-kind item sweep 5 §1.8 left open
   (the third C3 item).

Method: static reads of `live-1608/sw.js`, `live-1608/config.js`,
`live-index.html`, and targeted extracts of
`live-1608-dec/chunk-ZPEZXDSR.dec.js` (game + Net + Hub) and
`live-1608-dec/chunk-WU2QQ5VM.dec.js` (minigame class, moved there
in 1608), plus two read-only GETs (`/version.json`,
`/manifest.webmanifest`). No account was created, no room was
joined, nothing was written to the service. Anything whose answer
lives in the RTDB rules or the Pages Functions source is marked
INFERRED or UNTESTED-BY-POLICY, as in previous sweeps.

**Build check:** `GET /version.json` at the start and at the end
of this sweep both returned
`{"build":"1.1.6+202612061608","v":202612061608}` — the build did
not change during the sweep.

---

## 1. Service worker, PWA, manifest

Source: `live-1608/sw.js` (complete read), `live-index.html` (SW
registration is the last inline script), `live-1608-dec/inline-1.dec.js`
(`checkUpdate` / `applyUpdate` / the `ne-swup` reply),
`live-1608/config.js` (the `ne.oldfix` bootstrap), and the live
manifest (§1.6).

### 1.1 Precache and cache layout — as designed, two gaps worth noting

- Two caches: `C = "neon-escape-202612061608"` (per-build) and
  `A = "ne-assets"` (persistent). `install` precaches into `C` the
  list `F`: `/`, `/manifest.webmanifest`, three icons, and 16 JS
  files (the 13 index chunks plus `share-`, `dive-`,
  `gachacine-`). Into `A` it precaches the content-hashed fonts /
  logo (`PRE`) and the four gstatic Firebase 10.12.2 modules
  (`FBJS`). CONFIRMED.
- **Gap 1 (Info):** `signdata_hi-GQLLENDV.js` is in neither `F`
  nor the index's `modulepreload` list. If it is lazy-loaded, a
  first-ever offline need misses; the generic fetch handler (§1.3)
  would have runtime-cached it after any first online fetch, so
  the exposure is first-run-offline only. INFERRED (load path not
  traced in this pass).
- **Gap 2 (Info):** every precache fetch is individually
  try/caught with only an `r.ok` check, and the whole install is
  raced against a 15 s timeout (`tm(..., 15000)`). Install
  therefore *succeeds* with an arbitrarily incomplete precache;
  the failure surfaces later as a boot failure, which the page's
  watchdog (§1.4) handles by wiping caches and reloading (up to 3
  times via the `ne_rl` session counter). Deliberate
  anti-brick design, but "installed" does not mean "offline-ready".

### 1.2 Update flow — `skipWaiting` + forced navigation of stale pages

- `install` calls `self.skipWaiting()` unconditionally; there is
  no waiting phase and no page-side `updatefound` handling (the
  registration in `live-index.html` is a bare
  `navigator.serviceWorker.register("/sw.js").catch(() => {})` on
  `load`).
- `activate`: deletes every cache except `C`, `A`, and **one**
  previous `neon-escape-*` cache (the lexicographically last —
  build stamps are timestamps, so this is the newest old build;
  it exists so a still-open old page can finish loading its
  chunks), then `clients.claim()`, then, if any old cache existed,
  probes every window with the `ne-swup` MessageChannel ping.
  A window that does not answer within 2 s is force-navigated
  (`stale()` → `c.navigate(c.url)`). The 1608 page answers
  (`inline-1.dec.js`: `serviceWorker.addEventListener("message",
  … data === "ne-swup" → port.postMessage("ok"))`) and defers to
  its own update prompt (`updPrompt`, suppressed in state
  `"game"`); a pre-1608 page has no listener and is reloaded
  **regardless of what it is doing, including mid-match**.
  CONFIRMED in code; this is a deliberate, commented trade-off
  (stale clients must not play a season rollover on old rules),
  recorded here as the one place the SW can destroy an in-progress
  session by design.
- The game-side path is independent and stronger:
  `applyUpdate()` (inline module) unregisters *all* SW
  registrations, deletes all caches except `ne-assets`, flushes
  the pending save push, and `location.replace("/?upd=…")`.
  `config.js`'s `ne.oldfix` does the same for pages lacking the
  `<meta name="ne-b">` stamp (throttled to once per 10 min).
  `/version.json` is never SW-served (§1.3), so none of these
  checks can be fed a stale version by the SW itself.

### 1.3 Fetch handler — strategy per class, and the pollution question

The handler returns early (browser-default, nothing cached) for:
non-GET, `/version.json`, `/__/…`, same-origin `/video/…`, and
same-origin `/api/…`. Everything else:

| Class | Strategy |
|---|---|
| Assets (`isAsset`: gstatic `/firebasejs/`, same-origin `/fonts/`, `/fb/`, `*.webp`, hashed `/audio/*.8hex.(mp3|m4a|ogg|wav|webm)`) | Cache-first from `A` (2 s cache-read timeout), network fill + `prune()` of older `?v=`/stem variants |
| `/config.js` | Network-first, fallback to cache in `C` |
| `/legal|privacy|terms(.html)` | Passthrough (not served offline, deliberate) |
| Navigations (`mode === "navigate"`, or `/` / `/index.html`) | Network-first for `/` (`cache: "no-store"`), 3.5 s race against the cached `/`; redirected responses are re-wrapped (`clean()`) for Safari |
| Everything else | Stale-while-revalidate against `caches.match(key)` across *all* caches; the network fetch always runs and re-puts on `res.ok`, but only for same-origin or `www.gstatic.com` |

Findings:

- **No cache-poisoning vector found (NEGATIVE, CONFIRMED in
  code).** Cache keys are request URLs; puts are gated on
  `res.ok` and on origin (same-origin or gstatic); `/api/` —
  including the server-delivered JS channels of sweep 5 §3.3 —
  is excluded entirely, as is `/version.json`. Cache Storage is
  origin-scoped, so web content from another origin cannot write
  here at all; the only writers are this SW and this origin's
  pages. One nuance: the generic branch caches *any* same-origin
  GET path a page chooses to fetch, under its full URL including
  the query string, and `prune()` only garbage-collects fonts
  and hashed audio — a page bug could accumulate junk entries,
  but cannot substitute content under a different URL's key.
- **`ne-assets` has no expiry (Low, by design).** Fonts, the
  logo, hashed audio, and the Firebase modules are served
  cache-first forever; the *only* integrity/version control is
  the hash embedded in the URL (`?v=` for fonts, the version
  directory for Firebase, the 8-hex stem for audio) plus
  `prune()` replacing same-stem variants. There is no body hash
  check. If a file's bytes ever changed without its URL changing,
  installed clients would keep the old bytes indefinitely —
  the same trust model as the rest of the precache, but without
  the per-build cache rotation that bounds `C`.
- **Offline behaviour (Info).** Offline, a navigation falls back
  to the cached `/` after the failed/3.5 s network race; chunks
  are cache-first, so a fully precached build boots offline
  (the config comment's "CPU戦・一人用" offline mode). `/api/`
  and RTDB are simply unreachable; nothing about the SW fakes or
  queues them.

### 1.4 Push — C5 verified, nothing new

`push` renders `d.t/d.b/d.tag/d.url` from the push payload with a
text fallback; `notificationclick` contains the sweep 5 §1.9 fix
verbatim (target URL parsed against the SW origin, only
same-origin path+query+hash opened; the source comment still
cites C5). Not re-reported as a finding. Note only that the
notification `icon`/`badge` are fixed local paths, not payload-
controlled.

### 1.5 Registration and bootstrap (index)

Covered in §1.2: registration is load-time, error-swallowed, with
no `registration.update()` polling in the page; freshness is
driven by the game's own `/version.json` checks
(`checkUpdate`, `onOutdated`, the boot check) and by the SW
lifecycle above. The boot watchdog (last inline script) deletes
all non-`ne-assets` caches and, from the second consecutive
failure, unregisters the SW — i.e. a persistently broken SW is
self-removing rather than bricking the client.

### 1.6 Manifest (live GET)

`GET https://neon-escape.pages.dev/manifest.webmanifest` →
`name`/`short_name` (Japanese), `start_url: "/"`, `scope: "/"`,
`id: "/"`, `display: "standalone"`, `lang: "ja"`, theme/background
`#0a0820`, four icons (192/512, `any` + `maskable`, each with a
`?v=<hash>` query). No `shortcuts`, `share_target`,
`protocol_handlers`, `file_handlers`, or related-application
entries — **no manifest attack surface found (NEGATIVE)**. Minor
hygiene note: the index links the manifest as
`/manifest.webmanifest?v=de3d052986` while the precache stores
`/manifest.webmanifest` (no query) — two cache keys for one
document; harmless duplication, and the SWR branch keeps both
fresh.

---

## 2. WebRTC hub (1608, class `Da` in `chunk-ZPEZXDSR.dec.js`)

Topology is unchanged from the netcode spec: a star — guests
connect only to the host; the host accepts one peer per offerer.
`pickHub()` and the host/hub identity: `start.hub` (the
`pickHub()` result at start: `dr()` — the clamped-`pri` pick of
sweep 5 §1.2 — over active non-spectators filtered to the maximum
roster build stamp `v`) is recorded as `room.hubUid`, and
`pickHost()` prefers `hubUid` as host for the whole match, so the
P2P star centre and the game host are the same client by
construction. Everything below is new or residual relative to
sweep 5 §1.7.

### 2.1 The answer path has none of the offer path's validation — Low, CONFIRMED

`Hub.onSig`, answer branch:

```js
if (cR.a && cT === this.host) {
  const peer = this.peers.get(cT);
  if (peer && peer.n === cR.n && peer.pc.signalingState === "have-local-offer")
    try { await peer.pc.setRemoteDescription({type: "answer", sdp: cR.a}); }
    catch { this.fail(cT); }
}
```

The nonce and signaling-state checks are present, but unlike the
offer branch there is **no `typeof` check and no length cap** on
`cR.a` — the 16,000-char cap added for C2 applies only to offers.
A malformed or oversized answer makes `setRemoteDescription`
throw, which routes to `fail(host)`: peer dropped, reconnect
after 2.5 s (later 20 s). Whoever can write
`sig/<guest>/<host>` can therefore keep a guest's peer in a
rebuild loop at the retry cadence — slower than the pre-1608
offer churn, and the writer-identity question is the same
rules-dependent one as C2 (INFERRED), but the asymmetry is real:
the fix was applied to one of the two SDP inputs.

### 2.2 Signaling freshness has no upper bound; offers are buffered pre-host — Low, CONFIRMED in code, exploitability INFERRED

- The constructor's `sig/<me>` listener accepts entries with
  `(at || 0) > hubConstructionTime − 15000`. There is **no upper
  bound**: an entry whose `at` lies in the future passes the
  freshness test at any later time. `at` is a value inside the
  writer's own `set()` payload (honest clients use
  `serverTimestamp()`, but nothing in the client checks that a
  received `at` actually came from the server clock).
- Offers that arrive while `this.host !== me` are not dropped;
  they are stored in `pend` (keyed by sender) and replayed when
  `setHost(me)` runs, subject to the same one-sided freshness
  test. Combined with the missing roster check on the offer path
  (sweep 5 §1.7 residual — still absent in 1608: `onSig` never
  consults the roster before `mk()`), a future-dated offer from
  an arbitrary key is a stored peer-rebuild that fires the moment
  the victim becomes host. The 3 s `sigT` throttle (§1.7) still
  bounds the rebuild rate per key once offers start being
  processed.

### 2.3 There is no ICE-candidate signaling to validate — Info, CONFIRMED

1608 contains **no `onicecandidate` handler and no
`addIceCandidate` call anywhere** (searched all decoded chunks).
Candidates travel exclusively inside the SDP, after the gather
wait `yh()` (resolves on `iceGatheringState === "complete"`,
350 ms after the first `srflx`/`relay` candidate, hard cap
2,500 ms). "ICE candidate validation" therefore reduces to:
the browser's own SDP parser, and the offer/answer length rules
of §2.1. A crafted SDP with a pathological candidate list is
bounded by the browser stack, not by any game code (behaviour
UNTESTED; no client-side finding either way).

### 2.4 ICE configuration: shipped config has no TURN; the fetch path trusts the endpoint — Info, CONFIRMED

- `Bd()` (ICE-server fetch) reads `window.NE_TURN_URL`;
  `live-1608/config.js` ships it as `""`, so in the shipped
  configuration `Bd()` never fetches and every peer is built
  with the built-in fallback: two public STUN servers
  (`stun.cloudflare.com:3478`, `stun.l.google.com:19302`). There
  is no TURN in the shipped game — clients that cannot connect
  directly fall back to the RTDB relay (§2.5), exactly as the
  config comment says.
- If an operator *does* set `NE_TURN_URL`, the returned
  `iceServers` are passed to `RTCPeerConnection` after only two
  filters: strip URLs containing `:53`, drop entries with no
  URLs left. No scheme/host allowlist; TURN credentials in the
  response are used as-is. The endpoint is operator-configured
  and the request carries the user's ID token — this is a
  configuration-trust note, not a vulnerability.
- `iceTransportPolicy` is still `room.relayOnly ? "relay" :
  "all"`, and `relayOnly` is still only ever initialised to
  `false` at room join — no setter exists in any 1608 chunk
  (netcode-spec UNRESOLVED #1: still unresolved, still dead).

### 2.5 Data-channel validation, and who actually relays `c`/`snap`

Two layers must not be conflated:

**The `Hub` class itself validates transport, not content.**
`wire()` enforces, per peer: a flood window (more than 80
messages in 1,000 ms increments `bad`; `bad > 3` → `fail()` /
drop), a 65,536-char cap on strings and a 480-byte cap on binary
frames (silently dropped). `JSON.parse` failures are caught and
the message dropped — but they only count toward the flood
window, so malformed JSON at a low rate costs the sender
nothing. The Hub does **no forwarding**: there is no
guest→guest relay in `Da` at all.

**Content gating lives in `Net.inMsg` / `Net.inBin`, keyed by
the connection identity** (the one place in the protocol where
`from` is *not* a payload field):

- Host side: only `t === "rq"` is accepted, through the same
  `$h` whitelist / `i` range / `Sh(p)` shape check / `rqOk`
  gate as the RTDB path; anything else is ignored (not even a
  `sus` tally on the P2P path for non-`rq` types).
- Guest side: only `t ∈ {"snap","ev","end"}` **and**
  `from === host` (connection key) are delivered; `ev` passes
  the `(from, q)` dedup. Binary: a non-host accepts frames only
  from the host's connection; the host accepts from any peer
  (per-record slot/uid binding then happens in `netBin`, as
  before).

**The RTDB relay for `c`/`snap` is host-authored, not
hub-relayed.** `Net.send`: a host `snap` goes by `sendR` to
linked peers and, only if `needRelay()`, is also `set()` to
`rooms/<code>/snap`; `ev` likewise becomes an `m` push only
when relay is needed; host binary broadcast (`hostOut` →
`sendRelay`) `set()`s `rooms/<code>/c` only when `needRelay()`.
Guest-side, `Net.route()` subscribes to `c` and `snap` only
while `!(isHost) && !linked(host)`, and `sub()` tears the
subscriptions down when the link forms. Two residual details:

- The `snap` delivery handler re-checks `!linked(host)` at
  delivery time; the `c` handler does **not** — it checks only
  `host !== you`. A `c` value already in flight when the link
  forms can still be applied after the switch. The value is
  host-node data either way (who may write `rooms/<code>/c` is
  a rules question, INFERRED), and the frame is attributed to
  the host locally regardless of writer — the C-1 pattern, on
  the relay path only.
- `sendU`'s congestion behaviour is unchanged from the spec:
  `bufferedAmount > 32768` returns **true without sending**, so
  a congested guest's self-frames are silently dropped and the
  RTDB `s/` fallback is *not* triggered for them (the caller
  believes the send succeeded). Known behaviour, retained in
  1608; noted because it makes "P2P linked" ≠ "frames flowing"
  under load.

### 2.6 Disconnect / reconnect state

- `drop()` removes the peer from the map, closes the
  `RTCPeerConnection`, clears the open-deadline and
  disconnect-grace timers, and fires `cb.change()` (→
  `route()` re-evaluation → RTDB relay takes over) only if the
  peer had been open. `setHost()` drops **all** peers and resets
  `tries`. A failed host peer retries at 2.5 s (`tries < 3`)
  then 20 s; `disconnected` gets a 4 s grace before `fail()`.
- **Replay/dedup state survives reconnect (good).** `rqOk`'s
  per-sender `{top, seen}` and the `ev` dedup set live on the
  *room* object (`room.rqg`, `room.seen`), not on the Hub or the
  peer — a guest that reconnects its data channel (or a match
  that migrates host) does not reset its `rq` sequence window,
  and the sender's `rqN` counter is likewise room-scoped. No
  reconnect-replay window was found on the P2P path.
- **`sigT` is never pruned (Info).** The offer-throttle map is
  per-Hub-instance and only ever grows, one entry per distinct
  sender key. Honest rooms bound it by roster size; arbitrary
  `sig/` writer keys (rules, INFERRED) could grow it without
  limit over a long session. Memory-only impact.
- On `leave()`, the Hub is `close()`d (all peers dropped, own
  `sig/<host>/<me>` node removed) — no cross-room peer or
  listener leakage was found.

---

## 3. CPU AI — the trust boundary

Baseline: `spec-cpu-ai.md` (two AI stacks, host-simulated). The
1608 code confirms and sharpens the boundary as follows. All
items CONFIRMED in `chunk-ZPEZXDSR.dec.js` unless noted.

### 3.1 Who simulates: the authoritative client only

The main loop gates bot simulation on authority:

```js
this.controlPlayer(dt);
if (this.auth) for (const e of this.ents)
  if (e.ctl === "cpu") { this.think(e, dt); if (e.pers) this.humanize(e, dt); }
```

`auth` is true for the host and for offline play, false for
guests. Guests never run `think` for any entity; bot movement
reaches them only through the host's binary stream and
snapshots, indistinguishable in transport from a remote human's
relayed records. The background/offline simulator (`bg` loop)
applies the same `ctl === "cpu"` rule.

Two transitions move entities *into* CPU control mid-match:

- `playerLeft(uid)`: the entity is marked `ctl = "cpu"` on every
  client (with the toast "…が退出（CPUが引き継ぎ）"); only the
  `auth` client actually simulates it.
- `becomeHost()` (host migration): every non-local entity whose
  `human` slot is **not currently connected** (`net.connected(
  human)`) becomes `ctl = "cpu"` with `ai.mode = "idle"` and
  `ai.path = null`; connected humans stay `"remote"`. A departed
  player's character therefore continues as a fresh-minded bot
  under the new host — its prior AI state (there was none; it
  was human) and its inventory/stats carry over as entity state.

### 3.2 How distinguishable a bot is — protocol-visible, UI-camouflaged

Entity construction from the start roster
(`human = slot ? slot.nslot : -1` in the roster builder;
`ctl` assigned at match build):

| Roster entry | `human` | `uid` | `bot` | `ctl` |
|---|---|---|---|---|
| Real player | slot index (≥ 0) | Firebase uid | — (or persona id if the lobby added one, see below) | `local`/`remote` |
| Filler CPU (empty slot) | `-1` | `""` | — | `cpu` |
| Persona ("fake player") bot | `-1` (no real slot) | `""` | persona id | `cpu` |

For persona bots the game additionally loads the persona record
(`ws(botId).pers`) and remaps its skill into the entity
(`ai.skill = 0.8 + pers.skill * 0.2`), and `humanize()` runs
emote/reaction behaviour for `pers` bots on the host.

Consequences:

- **To a modified client, bots are fully distinguishable.**
  The start payload every guest receives carries `human`,
  `uid`, and `bot` per roster entry; filler and persona bots
  are identifiable at a glance (`uid === ""`, `bot` set).
  Nothing in the binary stream or the snapshot adds a bot flag
  — the distinction exists *only* in this roster data — but
  that data is broadcast to all members by design.
- **To the honest UI, persona bots are presented as people.**
  They have names, characters, skins, friend-system entries
  (`hr()` builds a friend-row with `bot: 1`), and lobby
  presence. This is a product decision (fake-populated quick
  lobbies), documented here because it inverts the usual
  assumption: the camouflage is UI-layer only, and any
  third-party tool reading the start payload sees through it.
- **A takeover CPU (§3.1) keeps the departed human's roster
  identity** (`human` slot and `uid` unchanged), so at roster
  level it remains "a player"; only the `playerLeft` event
  reveals the switch. Its subsequent actions are host-simulated
  bot actions recorded under a human's slot — including in the
  host's result list.

### 3.3 Who can create bots: any lobby member, still

`Net.botAdd(room, id)` / `Net.botDel(room, id)` write/remove
`rooms/<code>/meta/bots/<id>` with exactly two checks: the room
exists and `!room.started`. **There is no host check** (the
sweep 5 scoreboard's M6 residual for `bots`, confirmed in the
1608 Net code). The UI's `botTick` auto-adds persona bots on a
timer in quick lobbies (first after a rule-dependent delay,
then every ~0.6–4 s until the cap), and trims one bot per
1.2 s if roster+bots exceed the cap — but that pacing is UI
behaviour; the Net method itself accepts a call from any
member's client at any pre-start moment. Impact is lobby
composition (who the host then simulates and whose results the
host reports), bounded by the room cap; the RTDB write itself
is a `meta/bots` child under the caller's own call, so rules
could in principle restrict it — client-side, it is ungated.

### 3.4 What a bot's play is worth: host-attested, like everything else

Because bots are simulated by the host and their entities flow
through the same snapshot / `end` / `Ya()` result plumbing as
humans, a bot's tasks, catches, and prize are exactly as
trustworthy as the host (sweep 5 §2.3, M3). There is no
separate bot accounting: `host.p` in the result packet covers
every slot. Conversely, a *guest* cannot inject bot behaviour —
there is no message by which a non-host speaks for a CPU entity
(its `rq`s would fail the entity lookup / gate). The "bot
impersonation" direction that exists is therefore host-side
only: a modified host can steer its CPUs arbitrarily, which is
a subset of M3, not a new primitive.

### 3.5 `/api/bp/cpustart` / `cpuend` — what the ticket actually binds

1608 call flow (game chunk: `Cx` = cpustart wrapper, `Px` =
cpuend wrapper, exported to the inline UI module; UI:
`startGame` / result handling in `inline-1.dec.js`):

- At **every** non-training, non-tutorial `startGame`, the UI
  fires `Cx(app, roomCodeOrNull)` → `POST /api/bp/cpustart
  {}` or `{room: <code>}`, and keeps the returned `id` as
  `cpuP`. This includes online matches.
- At match end, `Px` (→ `POST /api/bp/cpuend`) is called
  **only if the match has no `game.mid`** — i.e. not a
  server-opened online match (those report through
  `/api/match/result`) — and only if `cpuP` resolved.
  Payload:

```json
{ "id": <ticket>, "rule": <rule>,
  "me": Ya(myResult, myEnt, myChar),   // the sweep-5 §2.5 per-player builder:
                                      // team, st, clamped stat counters, pz ∈ [0, 9,999,999]
  "n": <result list length>, "time": round(game.total) }
```

- Failure handling is silent in both directions: `Cx` catches
  everything to `null` (offline or ticket failure ⇒ the match
  simply earns no BP progress, no error shown), and `Px`
  retries `cpuend` up to 4 times on retryable errors.

Assessment: the ticket binds **that a match was started** (and
optionally which room code it claimed), by an authenticated
user, before the result was submitted. It does not bind the
match's duration, participants, or content: `rule`, `n`,
`time`, and the entire `me` stat block are client-computed for
what is, in the `cpuend` case, a *solo local match with no
other witness*. Whether the server cross-checks `time` against
the ticket's age, caps XP per ticket, or sanity-checks `me`
against `n`/`rule` is not shipped and was not probed —
**UNTESTED-BY-POLICY**. The client-side statement that *can*
be made: BP progression for CPU matches has moved from a save
flag (1349's E5) to a server ticket whose only client-visible
anchor is start-time issuance; everything after issuance is
the same asserted-packet pattern as `/api/match/result` (A1).
A side note: on online matches the ticket is issued and never
redeemed (`mid` present ⇒ `cpuend` skipped) — harmless
client-side, but the server issues tickets at a 1-per-match
rate for matches that will never use them (server-side cost
UNTESTED).

---

## 4. Tasks and items — 1608 delta against `spec-tasks-items.md`

### 4.1 What did not change (NEGATIVE results)

- **Mission kinds:** still exactly `block, gold, freeze, card`.
  The kind tables in the game chunk (`Ys` titles/descriptions,
  `Wu` colours, the `missions()` builder) have the same four
  keys with the same timers/effects as the spec (gold still
  `rate × 40` to all runners, freeze still `freezeT = 12`).
  No new mission type was added in 1608.
- **Item types:** `Ks` still defines the same 9 field items in
  the same order (`boost, stealth, radar, stun, shield, warp,
  spring, decoy, trap`); snapshot packing is now base-16
  (`Nu`/`Hf`, 3 slots, with a startup guard that throws if the
  table ever reaches 16 types). `useItem` effect durations
  match the spec table (boost 6, stealth 7, shield 12, spring
  10, radar 10.5, EMP fuse 0.5 / stun 3.5, etc.).
- **Minigame kinds:** the 13 kinds of the spec are all present
  in the minigame class (now in `chunk-WU2QQ5VM.dec.js`);
  `lockpick` still exists as a method and still has **no
  caller** in the 1608 game chunk (absence CONFIRMED by search)
  — the spec's UNRESOLVED stays unresolved in the same state.
- **`spunch` is unrelated.** The 17th `ANIM_TABLE` entry
  (`Tf`, frozen array in the game chunk) is an animation label
  used by the punch/slide-punch presentation code; it touches
  neither missions nor items. It matters only to external
  tooling that decodes the `anim` byte (sweep 5 §4, R3).

### 4.2 New in 1608: item pickup is a host-confirmed request (`pk`)

The `rq` whitelist `$h` grew from 19 kinds (0822 spec) to 21:
`+ "xm", + "pk"`. `pk` is item pickup:

- Guest side (`pickLocal`): walking within **1.2 m** horizontal
  / |Δy + 0.8 − itemY| < 1.5 of an active item grants it
  *locally and immediately* (optimistic), sets a 1.6 s
  `pkLock` for that slot, and sends `rq {k:"pk", i:<slot>}`.
- Host side (`doReq "pk"`): validates against host state —
  item still `on`, sender `st === "free"`, team runner, not a
  zombie, inventory < 3 — but with **looser radii than the
  honest client's trigger: 3.4 m horizontal, 2.4 Δy**. A
  modified client can therefore claim pickups from nearly
  3× the honest walk-over distance (it still cannot claim an
  item the host considers taken, nor exceed 3 items; two
  honest claims race and the host's arrival order decides,
  the loser's optimistic copy being overwritten by the next
  snapshot's item list via `applySnap`/`Hf`, gated by
  `useLock`).

Net direction is positive (pickup is no longer purely
guest-local), with a tolerance gap worth recording.

### 4.3 Task and mission completion are still proximity claims — CONFIRMED

The minigame is, as in the spec, a purely local UI ritual.
What the host validates in 1608 (`doReq`, game chunk):

| `rq` | Host checks in 1608 | Not checked |
|---|---|---|
| `task` | terminal `T[i]` exists; horizontal distance < 3 m; sender `st === "free"` → `taskDone(i, ent)` | team, Δy, terminal busy, hold/minigame duration, task claim ownership |
| `mobj` | objective exists; horizontal distance < 3 m → `missionObj(obj, ent)` | team, `st`, Δy, the honest client's 2 s hold |
| `mh` (hunter objective) | hobj exists; `mhWait() ≤ 0`; team hunter; `st === "free"`; < 3 m | Δy |
| `use` | `useItem(ent, i)`: slot index within the host-side inventory | `st`, team (any holder may use), cooldown beyond the sender-side `useLock` |

And `taskDone` / `missionObj` themselves add no team or state
guard (only `done[]` once-only / `obj.done`). Concretely:

- A modified client that can get its host-tracked position
  within 3 m horizontal of a terminal (any height — the Δy
  term present in the honest interact prompt is absent here)
  completes the task **instantly** with `rq task`; the
  minigame's difficulty (`taskLv`) is unenforceable. This is
  the spec-era design (§1.1 "host validation") unchanged in
  1608 — the claim model is the finding, and it is bounded by
  `mvCheck`'s movement envelope (sweep 5 §1.12) for reaching
  the terminal.
- The missing team/`st` gates on `mobj` are new-sharp: a
  *hunter* entity standing at a runner objective satisfies
  `doReq "mobj"` as written, and `missionObj` would pay out
  the runner effect (gold: prize to all runners; freeze:
  `freezeT = 12`; block: objective marked done) credited to
  the hunter's slot. A hunter has no honest reason to be
  there, and doing so only helps runners — severity Low — but
  it demonstrates that the mission layer validates position
  only, not role. (Whether the hunter can physically reach
  the objective in a given match is map/mode-dependent;
  the code path is CONFIRMED, a live trigger is
  UNTESTED-BY-POLICY.)

### 4.4 `applySnap` and the unknown mission kind — C3's third item, now closed

Sweep 5 §1.8 left this open. In 1608:

- `snapCheck()` (the guest-side witness filter) validates
  `rem`, per-entity state transitions, and prize envelopes —
  it does **not** validate `snap.mi.k`.
- `applySnap()` then does, when `snap.mi` is present:

```js
this.mission = { k: mi.k,
  title: Ys[mi.k][0], desc: Ys[mi.k][1],
  htitle: He[mi.k][0], hdesc: He[mi.k][1], objs: [] };
… objs coloured by Wu[mi.k] …
```

`Ys`/`He`/`Wu` have exactly the four keys of §4.1, so an
unknown `mi.k` throws a `TypeError` mid-`applySnap`.
**The throw is still present in 1608 (CONFIRMED)** — but its
blast radius changed: `onNet` wraps `applySnap` in try/catch
(`snapErr` counter, first 3 logged), so the guest no longer
crashes. Instead:

1. Everything `applySnap` applies *before* the mission block
   (`rem`, `freezeT`, `done[]`, glass, exits) is committed;
   everything *after* it (rescue progress, item list, the
   per-entity state/prize/items block) is skipped for that
   snapshot.
2. The bogus mission persists in every subsequent snapshot,
   so the skip repeats at ~1 Hz indefinitely: the guest's
   entity/item state **freezes** while its timer and task
   state keep advancing, until the mission changes.

Authorship bounds the severity: snapshots are accepted only
from the host (P2P connection key, or the RTDB `snap` node
whose writability is a rules question, INFERRED; the payload
`from` problem of C-1 applies to the RTDB `m`-carried `ev`
path, not to `snap` acceptance in `route()`, which attributes
`snap` to the host unconditionally). The realistic author is
therefore a malicious host — already M3 — so this is rated
**Low**: C3 is closed as "still throwable, now contained,
host-only trigger". A one-line fix exists (`Ys[mi.k] || Ys.
block`-style fallback), and the codebase already applies
exactly that pattern one screen away: start-payload terminal
kinds are sanitised on receipt (`tk.map(o => QO[o] ? o :
"wires")`), while snapshot mission kinds are not.

Related minor note: `applySnap`'s item list maps
`type: re[it[2]]` with no bounds check — an out-of-range item
index yields `type: undefined` rather than throwing in
`applySnap` itself; downstream consumers that index
`Ks[type]` were not audited for this input (INFERRED, minor).

---

## 5. Live verification performed (read-only)

| Probe | Result |
|---|---|
| `GET /version.json` (start of sweep) | 200 `{"build":"1.1.6+202612061608","v":202612061608,"at":"2026-12-06T16:08:02.904Z"}` |
| `GET /manifest.webmanifest` | 200; contents as §1.6 |
| `GET /version.json` (end of sweep) | 200; build unchanged (`202612061608`) |

No account was created, no room was joined, and no
state-changing route was called. Server-side validation for
`/api/bp/cpuend`, RTDB writability of `sig/` and `snap`, and
all other items marked UNTESTED-BY-POLICY / INFERRED remain
untested by policy.

---

## 6. Scoreboard — items this sweep was asked to close

| Ref | Item | 1608 verdict |
|---|---|---|
| C5 | SW push URL origin check | **Verified fixed** (sweep 5 §1.9); no regression, no new push surface (§1.4) |
| C2 residual | WebRTC signaling: roster check, churn | SDP cap + throttle retained; **roster check still absent**, answer SDP uncapped (§2.1), future-dated `at` never expires (§2.2) |
| C3 (3rd item) | `applySnap` throw on unknown mission kind | **Still throwable; contained by try/catch; tail-of-snapshot freeze while the bogus mission persists; host-only trigger — Low** (§4.4) |
| M6 residual | `bots` without host check | **Unchanged** — `botAdd`/`botDel` check only `!started` (§3.3) |
| — (new) | SW/PWA surface | No poisoning vector found; `ne-assets` immortality and forced stale-page navigation recorded as by-design risks (§1) |
| — (new) | ICE/TURN | No trickle ICE exists to validate; shipped config has **no TURN** (STUN only); `relayOnly` still dead (§2.3–2.4) |
| — (new) | CPU boundary | Bots host-simulated only; protocol-visible but UI-camouflaged; takeover CPUs inherit human roster identity (§3.1–3.2) |
| — (new) | `cpustart`/`cpuend` binding | Ticket binds start only; `cpuend` payload fully client-computed for solo matches; server checks UNTESTED-BY-POLICY (§3.5) |
| — (new) | Task/item delta | No new mission/item/minigame kinds; **`pk` pickup request added** (host-confirmed, looser radii); `task`/`mobj` remain proximity claims without team/`st`/Δy gates (§4.2–4.3) |
