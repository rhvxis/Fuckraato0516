# Vulnerability audit 4 — room lifecycle, modes, App Check, update gate, remaining chunks

Scope: the areas sweeps 1–3 did not cover. Primary source: decoded
build **1.0.1+202612011349** game chunk
(`build-check-1202/chunk-AZRKSS6O.dec.js`, char offsets below refer to
it), its `index.html` and shipped `config.js`, plus the decoded
0822 copies of the satellite chunks (AMMP/TNPEA/BWW/dive/gachacine —
filenames are content hashes and are unchanged in 1349, so the 0822
decodes are byte-representative). Code analysis only; the live service
was not contacted. CONFIRMED-IN-CODE vs INFERRED (RTDB-rules- or
server-dependent) is marked per finding. Findings from sweeps 1–3 are
referenced, not repeated.

---

## 1. Room lifecycle

### L1 — Private rooms are enumerable and joinable by anyone (High, INFERRED on rules; the client side is CONFIRMED)

Room codes are 5 digits from a 90,000-code space, generated with a
CSPRNG:

```js
["rcode"](){ return String(0x2710 + crypto["getRandomValues"](new Uint32Array(0x1))[0x0] % 0x15f90); }   // 10000 + rnd % 90000
```

There is **no room password, invite token, or membership concept** for
code-join rooms. The honest join flow itself requires pre-join reads
of other people's rooms, so the data exposure is by design:

- `joinCode(code)` (@654961 region): strips non-digits, requires
  `/^\d{5}$/`, then `get("rooms/"+code+"/meta")` — rejects only party
  rooms and non-`lobby` phases. Meta is an existence + state oracle
  for every code in the space.
- `joinRoom(code)` (@656529): reads `rooms/<code>/meta` **and
  `rooms/<code>/players`** before joining (capacity and block checks),
  then writes its own player entry. The pre-join players read exposes
  the full roster of a room you have not joined: every member's uid
  (the node keys), name, char/skin/pet/acc, level, `pri` (the
  host-succession field of sweep 1, M2), build stamp `v`, and public
  ribbon data (`rb`).
- `quick()` (@653332) does the same players read for up to 6 candidate
  public rooms it has not joined.

Consequence: any signed-in account (including a free anonymous guest)
can scan the 90,000-code space, enumerate every room currently in
`lobby` phase — private rooms included — read its roster, and join it.
"Private" is obscurity only, and the obscurity is a 5-digit number
with a fast, honest-client-shaped oracle. Exploitability is INFERRED
only in the narrow sense that RTDB rules could in principle restrict
the pre-join reads — but the shipped client depends on them working
for non-members, so the rules must permit them for the game to
function at all.

### L2 — `mkRoom` has no existence/ownership guard: meta stomp on an arbitrary code (Medium, INFERRED on rules)

Room creation is a single root multi-path `update()` whose payload is
just `{ "rooms/<code>/meta": {...}, "rlim/<uid>": serverTimestamp }`
(`mkRoom`, @654961). The honest callers (`createRoom`, `quick`, party
`create`) obtain the code from `freeCode()`, which checks
`get("rooms/"+code+"/meta")` up to 6 times and returns the first
unused code — **but after 6 collisions it returns a seventh, unchecked
`rcode()`** (CONFIRMED; probability negligible at current occupancy,
but the fallback is a blind stomp by construction).

Nothing in `mkRoom` itself checks existence or ownership. A modified
client can issue the same root update for **any** code at any time,
replacing that room's whole meta node: `phase` reset to `"lobby"`
(mid-match), `priv` flipped, `map`/`opts` wiped or replaced. Downstream
effects available in code: `joinRoom`/`joinCode` accept new joiners
into a room whose phase reads `"lobby"` again (i.e. into a running
match, with roster/pickHost side effects per sweep 1), and the
3-hour sweep clock (`meta/at`) is refreshed. Whether a non-member may
write `rooms/<code>/meta` is a rules question (the 1211 regression
showed rules do gate some room paths, e.g. the lobby delete and the
`snap`/`c` host claim), so end-to-end feasibility is INFERRED; the
client contributes no defense of its own.

### L3 — `sweep()`: every client is a garbage collector for other people's rooms (Medium, INFERRED on rules)

Immediately after creating a room (both `createRoom` and `quick`),
the honest client runs `sweep()` (@654961 region):

```js
get(query(ref("rooms"), orderByChild("meta/at"), endAt(now - 3*3600000), limitToFirst(10)))
  .forEach(s => remove(s.ref))                       // whole room node
get(query(ref("lobby"), orderByChild("at"), endAt(now - 120000), limitToFirst(20)))
  .forEach(s => remove(s.ref))                       // lobby entries > 120 s
```

So the design *intends* arbitrary clients to delete rooms and lobby
entries they do not own, with `.catch(()=>{})` swallowing denials.
The 3 h / 120 s thresholds and the result caps are literals in a
query the client builds — a modified client can widen `endAt` to
`now` and raise the limits, turning the housekeeping path into a
mass room-deletion primitive, **if** the rules authorize the honest
deletes without themselves checking the age of the node (RTDB rules
*can* compare `meta/at` against `now`, so this stays INFERRED; the
client-side primitive and the design intent are CONFIRMED).
Independently of malice, the last-leaver cleanup in `leave()`
(@670404) also deletes the whole `rooms/<code>` and `lobby/<code>`
nodes when the roster-minus-self is empty — by design, but it means
room-node deletion by ordinary members is a normal, rules-sanctioned
operation in this system.

### L7 — Join checks are read-then-write, no transaction (Low, CONFIRMED)

`joinRoom`'s capacity check (8 players; 6 for non-custom infection)
and block check are a `get(players)` followed later by
`set(players/<uid>)` with no transaction and no server-side counter.
Simultaneous joins race: a room can be overfilled past its cap, and
the block check has the same TOCTOU shape. Impact is lobby-quality,
not integrity of results (the host sim works off the roster it sees),
hence Low.

---

## 2. Lobby enumeration & privacy

The `lobby/<code>` node itself is minimal — `{at, map, n}` written at
creation (`quick`, @653332) with `n` refreshed by the host on roster
changes while public and pre-start (@658995). It carries **no host
name or uid**. A modified client can read the lobby list wholesale
(the honest `quick()` already queries it by `at`), yielding every
public room's code, mode/map, and player count.

The real exposure is one hop deeper and is L1: pre-join readability of
`rooms/<code>/meta` + `rooms/<code>/players` gives mode/options plus
the full identified roster (uids included) for any room, public or
private. Uids harvested this way feed the sweep-2 exposures
(`pub/<uid>`, `status/<uid>`, `seen/<uid>` are keyed by uid). No
*additional* host data (IP, device, account email) is present in any
room node — negative result.

---

## 3. Mode-specific trust (infection / treasure / jobs)

**Negative result — no new guest→host fabrication surface was found
in either special mode.** Detail:

- **Treasure.** There is no treasure request kind: the `Cc` whitelist
  (spec-netcode §7.1) contains no treasure entry. Pickup, carrying
  (cap 14 kinds), tackling and banking are computed in the host
  simulation from streamed positions (`treNear(ent)` proximity;
  `carried++` and the `tdep`/`tpick` fx fire host-side). The `tr`/`cs`
  snapshot blocks are host→guest state and are applied verbatim by
  guests — the already-documented malicious-host class (sweep 1, M3),
  not a new guest capability. A guest's only lever on treasure is its
  streamed position, bounded by the mvCheck envelope (sweep 1, M4).
- **Infection conversion.** `ixBite` (@758704) is a host-sim function:
  contact in simulation sets `inf = Q.START`, `bitBy`, increments the
  zombie's `catches`, with guardian-shield (`guardT`) and
  immunity (`immT`) branches. There is no "bite" or "convert" request
  a guest can send; conversion events (`fx "ixBite"`, `ix.tr`
  treatment records in the snapshot) originate from the host.
- **Jobs / abilities.** The six infection kinds (`ixKit`, `ixSt`,
  `ixRs`, `ixAd`, `ixStop`, `ixSk`) are dispatched through `doReqInf`
  only while `ixOn`, each with the per-kind distance/state/cooldown
  validation already documented in spec-netcode §7.2 — medic kit/research
  speed modifiers, the researcher's `ixRs` (requires the antidote not
  yet produced and proximity to the research point), the guardian and
  scout skills behind `ixSk` (with `SCOUT_CD` and guard-target checks)
  are all host-evaluated; a guest cannot assert the outcome, only ask.
  Job *selection* is via `lobbySet`, whose field whitelist
  (`ok,hc,vote,char,skin,pet,acc,go,job,spec`) writes only the
  caller's own `players/<uid>` entry (@661594) — self-assignment of a
  lobby job preference is by design, and the authoritative job
  assignment travels in the host's start payload.

The residual mode risk is therefore exactly the composition of
already-rated findings: a malicious host fabricates `ix`/`tr`/`cs`
state at will (M3), and any member can spoof host-origin mode events
via the `m`-`from` flaw (sweep 3, C1). Nothing mode-specific raises
or lowers those ratings.

---

## 4. App Check reality (build 1349)

**L5 — App Check is initialized, but fail-open, config-gated, and
never attached manually (Medium-Low; init CONFIRMED-IN-CODE,
enforcement INFERRED).**

From the Net init (@607444):

```js
window["NE_APPCHECK"] && !cfg["emulator"] &&
  initializeAppCheck(fb, {
    provider: window["NE_APPCHECK_V3"] ? new ReCaptchaV3Provider(window["NE_APPCHECK"])
                                       : new ReCaptchaEnterpriseProvider(window["NE_APPCHECK"]),
    isTokenAutoRefreshEnabled: true })
```
wrapped in `try/catch` whose failure path is only
`console.warn("appcheck", e)` — the game continues without App Check
and merely leaves `this.appCheck` unset.

Facts established from the shipped files:

- The live `config.js` **does** set `window.NE_APPCHECK` to a
  reCAPTCHA site key (public by design), so honest 1349 clients
  attempt initialization. (The 0409-era template comment framing —
  "paste your key here" — is still in the file, but the key field is
  filled in the deployed copy.)
- `NE_APPCHECK_V3` is set **nowhere** in the shipped files (not in
  `config.js`, not in `index.html`), so the provider actually
  constructed is `ReCaptchaEnterpriseProvider`. Whether the deployed
  key is an Enterprise key cannot be determined from the client; if
  it is a plain v3 key, initialization fails into the warn-only catch
  and App Check silently never activates.
- The client **never** fetches or attaches an App Check token itself:
  there is no `getToken` call and no `X-Firebase-AppCheck` header
  anywhere in the chunk (0 occurrences each). The `/api/*` fetches
  carry only `Authorization: Bearer <idToken>` (e.g. the dr/rib call
  site, §6). When initialization succeeds, token attachment to
  RTDB/Auth traffic is done by the Firebase SDK automatically — that
  is the only coverage App Check can have here.
- Enforcement is a Firebase-console setting and is not observable
  from the client. Context from this project's earlier *measured*
  work (validation phase): a raw WebSocket RTDB client presenting no
  App Check token read and wrote successfully, which indicates RTDB
  App Check enforcement is not enabled on this project. A modified
  client can additionally skip initialization entirely (it is gated
  on a `window` global the page itself supplies).

Net: App Check, even where it initializes, is an advisory signal for
Firebase-product traffic only; it plays no role in the `/api` trust
decisions rated in sweep 1 (A1).

---

## 5. Update flow & version gate

**L4 — The minimum-version gate is enforced only by the honest
client (Medium, CONFIRMED-IN-CODE).**

Three separate client-side mechanisms exist; none has a server-side
counterpart:

1. **RTDB `sys/minVer`.** `sysWatch()` (@614645) subscribes to
   `sys/minVer`, `sys/maint`, `sys/upd`, `sys/owner`. The check is
   `minVer > Ni && app.onOutdated()` — a comparison against the
   client's own compiled-in constant (`Ni = 0x2f2c9df155` in 1349,
   `Ee = "1.0.1+202612011349"`). `onOutdated` raises the update modal
   whose forced variant says the game cannot be played until updated
   (`updateModal`, @844899) — but that is the honest client policing
   itself. A modified or merely stale client that never runs
   `sysWatch` is unaffected. `sys/upd` (`"force"`/`"soft"`) and
   `sys/maint` are the same class: operator levers rendered by the
   client, not enforced by any server component.
2. **`/version.json` polling.** The packed inline bootstrap in
   `index.html` fetches `version.json` (cache-busted, 5 s abort) at
   boot and via the settings "checkUpdate" path; it compares the
   returned build against its own with `!==` — **any** difference,
   including a downgrade, counts as "newer" — and responds by purging
   caches and reloading (boot watchdog inline script: cache delete +
   `location.replace("/?r="+Date.now())`, max 3 attempts via
   `sessionStorage ne_rl`). All client-side; `version.json` is an
   operator-controlled static file, so the practical impact is
   limited to honest clients being reload-herded.
3. **The players-entry `v` field.** Join writes `'v': Ni` into
   `players/<uid>` (@656529; likewise the party join path). No code
   anywhere reads another player's `v` for admission, host election,
   or result handling — every `["v"]` read site in the chunk is an
   unrelated value field. There is no peer version check and no
   API-side build check.

Consequence: downgraded and custom clients never die. The 0822 build
— the one that shipped the admin chunk to everyone — can still
authenticate, join, host, and write results today; if the operators
raise `sys/minVer`, only honest clients leave. This caps the value of
every client-side fix the operators ship (including the 1349
private-room fix): an attacker simply keeps running the build whose
behavior they prefer.

---

## 6. `/api/dr/rib`

**L6 — Cross-game ribbon claim keyed by a static link secret
(Low, CONFIRMED call shape; server behavior INFERRED).**

Sole call site `A0()` (@516797): fired once per season (local flag
`drRibAsked = "drrib-" + sea`) when the account has an active Dot
Rush link. Request:

```
POST /api/dr/rib
Authorization: Bearer <Firebase idToken>
{ "key": Ba(), "name": UI.name, "sea": UI.sea }
```

`Ba()` returns the cross-game link key: `UI.dr.key`, falling back to
`localStorage["neonEscape.drkey"]` — a static bearer secret for the
Dot Rush ↔ Neon Escape link, stored in web storage. The response is
consumed as a bare boolean: `{ok}` or `{done}` sets the local
asked-flag and persists UI state; **no data is returned or exposed**
by this route. The actual cross-game entitlement (linked characters,
`drChars`) flows through the separate `/link/nesync` exchange
(`Jn()`/`Zn()`), which is server-mediated.

Assessment: the route itself leaks nothing and grants nothing the
client can see. The soft spot is architectural and mirrors sweep 2's
S1 pattern at lower stakes: link authority rests on a static,
non-rotating key held in `localStorage`; whoever holds the key plus
any signed-in token can present the link as theirs to the `/link/*`
and `/api/dr/*` endpoints. What the server does with a presented key
is not visible in the client (INFERRED).

---

## 7. Other chunks & index.html

Roles identified, each scanned for network calls, storage,
`postMessage`/message listeners, dynamic code execution, and dynamic
loading. **Negative result overall: no satellite chunk opens a
network connection, registers a message listener, or loads remote
code.**

| Chunk | Role | Surface found |
|---|---|---|
| `chunk-AMMPKXSL.js` (1.34 MB) | Engine: WebGL renderer, physics/collision helpers, task minigames (`wires`/`calc`/`colors`…), HUD DOM | No fetch/XHR/WebSocket/postMessage. `innerHTML` uses are static templates and `='' ` clears; dynamic text goes through `textContent` in the sampled sites (consistent with sweep 3's escaper finding) |
| `chunk-TNPEA43H.js` (219 KB) | Cosmetic catalog (characters/skins/emotes/pets, incl. Dot Rush link cosmetics) **plus the local profile store module** | `localStorage` ×10 — all the local save itself (key `bt`, plus `ne.token`/`ne.uid` cleanup and the preview-sim writer that sets `window.NE_PREVIEW`). This is the storage half of sweep 1's E1, not a new surface |
| `chunk-BWWREZFF.js` (6 KB) | Audio manifest: sound/voice/BGM names → hashed `.mp3` paths | Pure data; no I/O at all |
| `dive-ZFHLNJKN.js` (7.7 KB) | "Dive" character-animation rig (bones/cubes/anim states) | Pure animation math; no I/O |
| `gachacine-FHCVKXZH.js` (31 KB) | Gacha reveal cinematic | Static `innerHTML` templates only; no I/O |
| `admin-DLZV7EY5.js` (43 KB) | 0409 admin panel | **Not referenced by the 1349 index** (the 1349 loader pulls AMMP/AZRK/BWW/TNPEA/dive/gachacine/hi only). Already covered by the admin-surface audit |
| `hi-NJUKOLGP.js` | Referenced by the 1349 `index.html` loader | **Not present in local materials — NOT audited.** Coverage gap, flagged rather than guessed |

Cross-cutting notes:

- The single `Function("return (function(){}.constructor(\"return this\")...")`
  in every chunk is the javascript-obfuscator global-object getter
  boilerplate — not a code-evaluation sink (no remote input reaches
  it).
- `index.html` inline scripts: (0) the packer bootstrap for the main
  chunk — includes the version.json checker of §5 and the chunk
  loader (dynamic `import()` of same-origin `/js/` paths only);
  (1) a boot watchdog (error surface, SW registration, cache-purge
  reload loop). Neither registers a `postMessage` listener; the only
  `window.*` global the page sets for itself is the `__neBoot` flag.
- The game chunk exposes no debug object on `window`: reads are the
  `NE_*` config globals; the only writes are `__neBip` (boot/audio
  flag) and the preview flag noted above. No `window.app`/`window.net`
  handle exists for a same-origin script or console user to grab —
  negative result for the "exposed globals" question. (Sweep 1's
  note stands that the 1211 debug *UI* is properly gated; this is
  about programmatic handles.)

---

## 8. postMessage / iframes / payments

**Negative result (CONFIRMED-IN-CODE).** The string `iframe` occurs
0 times in the game chunk and the app embeds no frames; `postMessage`
occurs 0 times in the game chunk and 0 times in `index.html` (the
only `postMessage` in the shipped set is the service worker's push /
`ne-swup` channel from sweep 3, C5). There is no cross-window message
handler to spoof, on either side.

Payments specifically: `/api/pay` checkout is a **top-level
navigation**, not an embedded payment iframe —
`Ce(net, "checkout", {pack, test})` returns `{url}` and the client
assigns `location["href"] = url` (@579484). The return path is the
`?pay=` display-only toast flag already covered in sweep 3. The
client trusts the server-returned URL as a navigation target, which
is server-trusted by construction. Other `window.open` calls use
`"_blank", "noopener"` (news/media links), with a same-tab
`location.href` fallback on the same URL.

---

## Summary of ratings

| # | Finding | Severity | Status |
|---|---|---|---|
| L1 | Private-room enumeration & join via 5-digit code + pre-join meta/players reads (full roster incl. uids, `pri`, build) | High | Client CONFIRMED; rules INFERRED (honest flow depends on the reads) |
| L2 | `mkRoom` meta stomp on arbitrary code (phase reset mid-match, opts wipe, priv flip); `freeCode` 7th-try unchecked fallback | Medium | Client CONFIRMED; write permission INFERRED |
| L3 | `sweep()` cross-user room/lobby deletion primitive; thresholds are client-chosen query literals | Medium | Client CONFIRMED; rules INFERRED |
| L4 | Version gate is honest-client-only (`sys/minVer` vs `Ni`, version.json `!==` check); peers' `v` never verified; stale/custom builds play indefinitely | Medium | CONFIRMED |
| L5 | App Check: config-gated, fail-open init, Enterprise/V3 provider ambiguity, tokens never attached to `/api`; RTDB enforcement not observed in prior measured work | Medium-Low | Init CONFIRMED; enforcement INFERRED |
| L6 | `/api/dr/rib` + link flow keyed by a static `localStorage` link secret; route itself returns only `{ok\|done}` | Low | Call shape CONFIRMED; server INFERRED |
| L7 | Join capacity/block checks are non-transactional (TOCTOU overfill) | Low | CONFIRMED |
| — | Treasure & infection modes: no new guest→host fabrication (host-sim from position streams; `doReqInf` checks as documented) | Negative | CONFIRMED |
| — | Satellite chunks: no network/message/dynamic-load surface; roles identified; `hi-NJUKOLGP.js` not in local materials, not audited | Negative + gap | CONFIRMED (for the five audited) |
| — | No iframes, no postMessage handlers, checkout is top-level navigation, `window.open` uses `noopener`, no debug globals on `window` | Negative | CONFIRMED |
