# Neon Escape — Client Attack Surface Audit

Scope: attacks one player (or a web attacker) can land on **other players' clients** —
DOM injection, fake system messages, parser crashes, signaling abuse, deep links,
service-worker behavior, and remote-URL loading. This complements
`vulnerability-sweep.md` / `vulnerability-sweep-2.md` (economy, host authority,
account/social); findings already established there are not repeated except where
this audit extends them.

Sources (code analysis only, no live contact): decoded 1349 game chunk
`build-check-1202/chunk-AZRKSS6O.dec.js` (logic identical to 1211 in all areas
checked), `build-check-1202/index.html`, `assets/sw.js` (0409) and
`build-0822/sw.js` (same design, per-build cache name). Line references are to the
pretty-printed 0822 copy (`spec-work/kxrn.pretty.js`), whose relevant code is
statement-identical to 1349.

Ratings: severity reflects impact on a victim client; exploitability states what
the attacker needs. **CONFIRMED-IN-CODE** = the client-side behavior is directly
visible in the shipped code. **INFERRED** = completion of the chain depends on
something not shipped (RTDB security rules are server-side and not in the client).

---

## Findings

### C-1. The m-message sender check is spoofable: `from` is a self-asserted value field — fake system messages, forged snapshots, teleports and identity spoofing from any room member
**Severity: High · CONFIRMED-IN-CODE (client) · exploitability INFERRED (depends on RTDB rules not validating `from`)**

Every room message under `rooms/<code>/m` is a pushed JSON object whose sender is
the `from` **field inside the value**:

```js
// Net send (honest client): D.push(r(base+"m"), {t:"chat", from: room.you, x, at})
// Net receive (kxrn.pretty.js ~L3667):
EM = EK.val();
if (EM.from === me || (EM.to && EM.to !== me)) skip;
if (EM.t === "blk")  { /* no sender check at all — known from sweep 1 */ }
if (EM.t === "chat") { typeof EM.x === "string" && !blocked.has(EM.from) && dispatch }
if (EM.t === "emo")  { typeof EM.e === "string" && EM.e.length < 16 && !blocked.has(EM.from) && dispatch }
// everything else:
EM.t === "rq" && !valid(EM)                       // skip invalid requests
|| EM.t !== "rq" && EM.from !== room.host && EM.t !== "end"   // skip non-host
|| EM.t === "ev" && EM.q && dup(EM.from, EM.q)     // skip duplicate events
|| dispatch(EM)                                    // → game.onNet(EM)
```

Nothing on the client binds `from` to the authenticated writer (nothing can —
only the RTDB rules could enforce `from == auth.uid`, and rules are not shipped).
The honest client writes its own uid, but a modified client can push an entry
with `from` set to the **host's uid**, which passes the "host-only" gate for
every remaining kind. `game.onNet` then executes, on every non-host victim:

- `t:"snap"` → `applySnap(msg)` — **full snapshot forgery without being host**:
  arbitrary entity states, prizes, freeze timer (`fz`), mission, glass/exit
  state. Previously (sweep 1) snap forgery required winning host succession or
  overwriting `rooms/<code>/host`; via a spoofed `m` entry it needs neither.
- `t:"ev", k:"msg"` → `hud.toast(s, c)` — arbitrary **fake system announcements**
  in the in-game log. The text is escaped (see N-1), so this is content spoofing,
  not HTML injection: fake "mission failed", fake admin-style notices, etc.
- `t:"ev", k:"fx"` → `onFx(f, a)` with attacker-chosen effect kind/args (stun,
  EMP, decoy/trap visuals and state, item effects…).
- `t:"ev", k:"tp"` → if `ents[s].pl` (the victim's own slot), the **victim is
  teleported** to attacker-chosen `x/y/z` and their velocity is zeroed.
- `t:"ev", k:"addh"` → spawns a phantom CPU hunter entity with an
  attacker-chosen display `name` on every guest client.
- `t:"end"` → match termination with attacker results (already in sweep 1;
  listed here because it rides the same unauthenticated channel).

The same spoofing applies to the checked kinds:

- `chat` / `emo`: post **under another member's name**; the block-list check keys
  on the spoofed `from`, so impersonation also bypasses per-user blocks (and can
  frame a third player). The party channel (`parties/<code>/m`) has the identical
  pattern: `recv`/`recvEmo` look the sender up by the value's `from`.
- `blk` (pre-start eject) has no sender check whatsoever (sweep 1) — with
  spoofing it also gains a plausible "the host kicked you" disguise.

Note the asymmetry: the **P2P path is not affected** — hub messages arrive on a
peer connection whose identity is the connection key, so `snap`/`ev`/`end` over
WebRTC are genuinely host-bound. The weak path is the RTDB `m` relay, which is
also the fallback every client uses when P2P is unavailable.

### C-2. WebRTC signaling: host rebuilds a peer for any `sig/` writer — renegotiation churn, no roster or rate check
**Severity: Medium · CONFIRMED-IN-CODE · impact partly INFERRED (which keys a writer may use is rules-defined)**

Guest→host offers are handled in `Hub.onSig(senderKey, v)` (1349 chunk):

```js
if (v.o) {                       // offer, and I am the host
  this.drop(senderKey, true);    // tear down any existing peer for that key
  const p = await this.mk(senderKey);
  p.n = v.n;
  await p.pc.setRemoteDescription({type:"offer", sdp: v.o});  // unvalidated string
  await p.pc.setLocalDescription(await p.pc.createAnswer());
  ... write answer to sig/<senderKey>/<me> ...
}
```

- No roster-membership check in code: any uid key that appears under
  `sig/<myUid>/` is treated as a peer.
- No validation of `v.o` beyond being passed to `setRemoteDescription`
  (malformed SDP rejects and is caught → `drop`), and **no rate limit**: each
  rewritten offer destroys and recreates an `RTCPeerConnection` plus a full ICE
  gather (2.5 s window). A writer who can repeatedly write offers under their
  key keeps the host's peer slot for them permanently down and burns host CPU —
  and because the host is the match authority, degrading the host degrades the
  match for everyone.
- The freshness window (`at > joinTime − 15000`) is applied by the listener, not
  to replays of an old captured offer value with a fresh `at`.

Negative half: the **answer path is properly bound** — an answer is applied only
if `senderKey === host`, the nonce `n` matches the outstanding offer, and
`signalingState === "have-local-offer"`. Guests store offers in `pend` until the
host is known rather than answering arbitrary senders. ICE trickle is not used
(full SDP after gathering), so there is no `addIceCandidate` injection surface.

### C-3. Parser robustness: uncaught exceptions in the binary/base64/snapshot decoders
**Severity: Low–Medium · CONFIRMED-IN-CODE (throw sites) · impact INFERRED (contained per-message, but repeatable)**

- **netBin**: the decoder reads the record count at byte 1 before any length
  check (`new DataView(buf).getUint8(1)`). The hub accepts binary messages up to
  480 bytes with **no minimum size**, so a 0–1 byte frame from a peer throws a
  `RangeError` inside the channel `onmessage` handler. The exception is uncaught;
  it aborts only that message (the game loop is a separate rAF), but a peer can
  repeat it until the hub's flood counter (>80 msgs/1 s sustained, `bad > 3`)
  drops them. With a valid header the bounds are correct:
  `byteLength < 2 + count*12` skips the loop, slot indices are looked up in
  `ents[]` and skipped if absent/non-movable.
- **Relay base64 (`Ac` = raw `atob`)**: the host decodes every guest's
  `s/<uid>.c` with `atob` and no try/catch. A guest who writes non-base64 into
  their own stream field makes the host's listener throw on **every** relay
  update — repeated uncaught exceptions inside the Firebase callback path,
  degrading the host's relay processing for the whole room. (The guest→host
  direction only; the value is the attacker's own node, so this is a
  self-node-grenade against the host's parser, not a write-primitive.)
- **applySnap**: fields are applied verbatim with selective guards only
  (`(snap.done||[])`, `snap.mi.o||[]`). An unknown mission kind makes
  `Ks[snap.mi.k][0]` throw a `TypeError` mid-apply; a non-iterable `snap.gb`
  throws in `for…of`. The apply aborts half-way, leaving partially-updated
  state, and every subsequent identical snapshot throws again — a guest's match
  view freezes while the match continues. The `snap` writer is the host (or a
  C-1 spoofer), so this amplifies existing host trust rather than creating a new
  attacker class; the `start` payload has the same shape (unknown `map` id →
  constructor failure → guest stuck on the loading screen).

### C-4. News image URL is concatenated unescaped into an `<img src="…">` attribute
**Severity: Low · CONFIRMED-IN-CODE · not cross-player exploitable (operator-written data)**

Both news renderers (list and detail) do:

```js
"<img class=\"nwi\" src=\"" + entry.img + "\" draggable=\"false\" alt=\"\">"
```

while the title/body around it are escaped (`Qt(...)`, body via per-line escape +
`<br>`). A `"` in `img` breaks out of the attribute (`x" onerror="…`). News
entries are written by the operator tooling to the `news/` node, so no player
can reach this sink today; it is a defense-in-depth defect (any future import /
UGC path for news would become stored XSS). The newer image path is safe — see
N-6.

### C-5. Service worker: push-notification target URL is not origin-checked
**Severity: Low · CONFIRMED-IN-CODE · chain INFERRED (requires a push whose `url` an attacker can influence)**

`assets/sw.js` push handler stores `data.url = d.url || '/'` verbatim;
`notificationclick` focuses an existing game window if one exists (URL ignored),
otherwise calls `clients.openWindow(u)` with no origin validation. Push payloads
are server-composed (VAPID), so a player cannot push directly; but any
server-side notification whose URL incorporates sender-controlled data (invite /
notify flows) would turn a notification tap into an off-site redirect
(phishing). No player-to-server push path was found in the client, hence Low.

### C-6. Display-name impersonation: renderers escape HTML but never re-sanitize; names are not unique
**Severity: Low · CONFIRMED-IN-CODE**

Receive-side, names are escaped for HTML (N-1) but **not** passed through the
write-side normalizer `Ls()` again. A name written directly to RTDB by a modded
client (bypassing the UI) can therefore contain characters the UI would have
stripped — bidi overrides (U+202A–202E), zero-width characters, combining
sequences — and will render with them in rosters, chat and results, enabling
convincing impersonation (e.g. a visually identical name, or RTL-spoofed chat
attribution, which compounds C-1's `from` spoofing). Display names have no
uniqueness constraint anywhere; the friend code is the only real identity.

---

## Negative results (checked and safe)

### N-1. XSS: every player-controlled string sink is escaped — no injection found
The codebase defines one HTML escaper (`& < > " '` → entities) under many
aliases (`Xn, Ka, Tf, Oc, li, Qt, Zs, as, pi, qe, ps, Ft, hr`) and applies it at
every sink a remote string can reach:

| Sink | Escaping |
|---|---|
| Profile card (name, one-line msg) | `li()` on both |
| Lobby roster rows (name, job) | `hr()`; job additionally length-capped/coerced by the roster builder |
| Match results / treasure results (names) | `Ft()` |
| Friend list, incoming requests, recent players, Dot Rush recommendations | `ps()` on names; friend **code** additionally `encodeURIComponent` before entering a `data-copy` attribute |
| Ranking rows + season note | `qe()` |
| Lobby chat + party chat (`chatPaint`) | `as()` on name and text |
| Invite popups (room + party) | `Ft()` / `as()` on inviter name |
| Gift list (title, body) | `Zs()` |
| News (title, body) | `Qt()`; body formatter escapes per line, then joins with `<br>` |
| Gacha cinema card (character name) | its own `ct()` escaper |
| HUD toast / banner | `toast()` passes text through `Ft()` before `log()`'s `innerHTML`; `banner()` wraps with `Ft()` |
| HUD log lines with player names | `nm()` **deletes** `&<>"'` from names before wrapping in `<b>` |
| Home-screen toasts (`toastHome`, incl. friend/invite notices with names) | `textContent`, never HTML |

In-game nameplates are canvas `fillText` (safe by construction). The one
`DOMParser` use loads same-origin legal pages (`/terms` etc.), strips
`h1,.bar,script`, forces `target=_blank rel=noopener` on links — operator
content only. **No `eval`, `new Function`, `document.write`, or
`dangerouslySetInnerHTML`-equivalent exists in the shipped chunks** (this is a
vanilla-DOM app, not React, despite earlier assumptions). The only unescaped
remote-string attribute sink found is C-4 (operator data).

Write-side validation (honest client): profile name input `maxlength=10`,
stored `trim().slice(0,10)`, rejected if `Ls(name).bad`; profile message capped
at the same pipeline. `Ls()` strips control characters **including zero-width
and bidi overrides** (`[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]`),
collapses whitespace, NFKC-normalizes, caps at 40 code points, and masks banned
words, URLs, emails and phone-like digit runs. Chat send uses `Ls()` and rejects
mask-only text; receivers truncate chat text to 60 chars. `<` and `>` survive
`Ls()` (they are not stripped) — safety comes from the render-side escaping
above, which is applied consistently. Emoji survive (intended).

### N-2. Prototype pollution: no merge surface for remote JSON
No `__proto__` / `constructor.prototype` literals anywhere in the decoded
chunks. `Object.assign` uses are (a) prototype patching with local module
objects at load time and (b) `Object.assign(CH.set, draft)` from the local
settings UI. Remote data is never deep-merged: snapshots are applied field by
field (`applySnap`), the `start` payload is read field by field, cloud-save
load maps known keys individually, and there is no settings-import feature that
accepts remote JSON (the HUD-layout editor consumes the local user's own
input). **No pollution primitive found.**

### N-3. Hub (P2P) message parsing is guarded
Data-channel `onmessage`: >80 messages in a 1 s window increments `bad`
(`bad > 3` drops the peer); strings >65,536 chars and binaries >480 bytes are
dropped silently; `JSON.parse` is wrapped in try/catch and failures return.
Interpolation buffers are capped (12 entries). The unguarded spot is the
binary minimum size (C-3).

### N-4. URL / deep links: no room/invite parameters exist
`index.html` reads no query string at all. In the game chunk, the only
`location.search` consumer is `payReturn()`: `?pay=ok|cancel` shows a fixed
toast and is stripped via `history.replaceState` — no auto-join, no redirect,
no state change. Room joining is by typed 5-digit code (`/^\d{5}$/` enforced)
or by in-app invite entries carrying the code; there is no `?room=`, `?invite=`
or `?ref=` handling to abuse, and therefore no room-code leakage via URL
`Referer` either (codes never enter the URL). The OAuth return is parsed from
`location.hash` with `state` + nonce verification before use (sweep 2).
External links: legal/Discord/Dot Rush links use `target="_blank"
rel="noopener"`; the one `window.open(url, "_blank", "noopener")` falls back to
`location.href` on the same (bundled, constant) URL; the checkout redirect goes
to a URL returned by the game's own `/api` (server-trusted). News CTA buttons
dispatch through a local handler table keyed by `go`'s prefix — a news entry
cannot inject an arbitrary link.

### N-5. Avatars / icons: generated locally, no remote URL loading from player data
Profile and roster icons are rendered from local character/skin data
(`Ys()`/`gh()`/`ge()` produce canvas/data-URL sprites; unknown char/skin ids
fall back to catalog defaults). No player-controlled value is ever used as an
`<img src>` URL. The inquiry form's image attachment is a local file re-encoded
through canvas before upload. **No tracking-pixel / SSRF-style surface from
player data.**

### N-6. News images (new path): data-URL only, property assignment
`fillNewsImgs()` fetches `newsImg/<id>` from RTDB and assigns it via
`img.src = value` **only if** it is a string starting with `data:image/`;
otherwise the element is removed. No external fetch, no attribute injection.
(The legacy inline `img` field is C-4.)

### N-7. Service worker cache: no player-reachable poisoning path
Chunks are content-hashed filenames; navigations are network-first (3.5 s race
against the cached `/`), `/config.js` is network-first, `/api/` and `/video/`
bypass the SW, and cache writes only ever store same-origin (or gstatic
Firebase) responses fetched by the SW itself. No player-controlled content can
be placed in a cache. Residual quirks, by design: on activate the SW keeps the
**3** most recent old `neon-escape-*` caches (the comment says one previous
version) so in-flight old pages can finish loading, and it force-navigates
windows that don't answer the `ne-swup` probe within 2 s after an update. A
stale chunk can therefore persist for at most the update transition, and only
from the operator's own origin — there is no cross-player stale-content attack.

### N-8. Fake announcements via *checked* kinds are constrained
Within the honest-sender model, `chat` is lobby-only, string-typed, blockable
and truncated to 60 chars; `emo` requires a string of length <16 and the
in-game handler additionally requires the id to exist in the emote catalog.
`msg`/`fx` announcements have **no honest non-host send path at all** — the
only reason they are reachable by a member is C-1.

---

## Summary table

| ID | Issue | Severity | Status |
|---|---|---|---|
| C-1 | Spoofable `from` in RTDB `m` → fake system msgs, forged snap, tp, addh, chat identity spoofing | High | CONFIRMED (client) / rules INFERRED |
| C-2 | Host accepts WebRTC offers from any sig key; drop+rebuild per offer, no rate limit | Medium | CONFIRMED |
| C-3 | Uncaught decoder exceptions (netBin short frame, `atob` relay, applySnap bad mission kind) | Low–Medium | CONFIRMED throw sites |
| C-4 | News `img` unescaped in `src="…"` | Low | CONFIRMED (operator data only) |
| C-5 | SW push `url` not origin-checked before `openWindow` | Low | CONFIRMED / chain INFERRED |
| C-6 | No receive-side name re-sanitization; duplicate names → impersonation | Low | CONFIRMED |
| N-1…N-8 | XSS sinks, proto pollution, deep links, avatars, SW cache, hub parsing | — | Checked, safe |
