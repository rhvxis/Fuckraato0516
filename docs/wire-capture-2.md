# Deep dive 2 — the 08:22 build, the rules matrix, and the match API (2026-12-01)

Three follow-ups to `wire-capture.md`: what changed in this morning's new
build, what the RTDB rules actually permit (all 31 roots, measured), and how
the `/api/match/` server component answers a real client-shaped request.

## 1. Build 1.0.1+202612010822 vs the analyzed 1.0.1+202612010409

Fetched fresh and hash-compared. **Every file changed except `config.js`.**

| File | 04:09 build | 08:22 build |
|---|---|---|
| main game chunk | chunk-MHM54P6O.js (1,275,583 B) | **chunk-KXRN6QC6.js** (1,246,476 B) |
| engine chunk | chunk-AMMPKXSL.js (1,343,129 B) | same name, 1,348,538 B |
| save/logic chunk | chunk-TNPEA43H.js (219,386 B) | same name, 229,460 B |
| audio manifest chunk | 6,085 B | **11,552 B** (nearly doubled) |
| admin chunk | admin-DLZV7EY5.js shipped via sw.js | **gone** (see below) |
| config.js | — | byte-identical |

### The obfuscation was upgraded from cosmetic to real

The 04:09 build's "obfuscation" was fake (bracket access + hex literals, no
decoder). The 08:22 build packs **all** major chunks (KXRN, TNPEA, AMMP) with
a custom string-table packer:

- One giant cipher string is decoded by a per-range affine char cipher
  `c → b + ((c − b − q) mod m) · v mod m`, sliced by a length table into a
  string table (KXRN: **9,246 entries**; TNPEA: 1,892), and destructured into
  `$$<base36>` variables. Every string in the program — property names, UI
  text, paths — is one of those variables; some code is even assembled by
  concatenating fragments into `Function(...)`.
- It falls to the same treatment as Dotopia's: locate the call with an AST
  walk, evaluate it in a sandbox, substitute the literals back
  (`tools/wire/decode2.js`; KXRN: 62,834 substitutions, output passes a
  syntax check once the packer declaration itself is stubbed).

Timeline note: this build is stamped **2026-12-01 08:22 JST**, hours before
this research was first published (15:31 JST). The hardening shipped with
the Season 1 launch; it is not a reaction to the publication.

### Security-relevant deltas (from the decoded 08:22 chunk)

- **The admin panel no longer ships.** `js/admin-DLZV7EY5.js` is absent from
  the new `sw.js` and its old URL now returns the SPA fallback HTML. The
  "admin panel served to every visitor" finding is **closed** in this build.
- **The hardcoded admin seed is gone.** `572834620` occurs **0 times** in the
  decoded KXRN (it sat at MHM offset 0x21867 in the old build).
- **The owner-bootstrap code path remains**: `sys/owner` still occurs in the
  main chunk. The client-side bootstrap logic was not removed; its
  supporting panel and seed were.
- **Preview mode remains**: `ne.prev1` and the `2026-12-01T00:00:05+09:00`
  Date anchor are still in TNPEA, unchanged.
- Build/version constant updated to `202612010822`, as expected.

## 2. RTDB rules — the full 31-root matrix, measured

Method: fresh anonymous guest, authenticated WebSocket, one listen per root
(`tools/wire/probe2.js`). Only the status and the data **shape** were
recorded — no values were read or stored.

- **Readable (3):** `lobby`, `news`, `rank` — each answered `ok` with an
  **empty** root payload at capture time (no data messages followed).
  `news` being empty matches the earlier finding that announcements live in
  the client bundle; `lobby`/`rank` data evidently lives below the root or
  was momentarily empty — a root listen alone does not settle which.
- **Denied (28):** `admins`, `backups`, `bans`, `blocks`, `codes`, `devBans`,
  `devs`, `ent`, `friends`, `gifts`, `inqs`, `inquiries`, `invites`,
  `limits`, `newsImg`, `players`, `pub`, `pushsubs`, `redeem`, `ribs`,
  `rooms`, `secret`, `seen`, `sess`, `sig`, `status`, `users`, `wallet` —
  all `permission_denied` for a fresh guest.

So the unshipped security rules are, at root level, default-deny with three
public exceptions — considerably tighter than the client code alone suggested
(`pub/` being denied at root is notable: public profiles are evidently read
per-user, not listed).

## 3. /api/match/ — the server gate moved

The client's helper (`sr`) POSTs `{base}/open|join|result` with a Firebase
ID-token Bearer and a JSON body, 6 s timeout, and treats any error as "no
server" (silent fallback to pure RTDB rooms). Replaying that exact request
shape with a valid guest token — and every variation tried (GET/PUT/PATCH/
DELETE/OPTIONS, `/api/match/` with an action field, version-stamped body,
empty body) — returns uniformly:

```
405 {"error":"method"}
```

The endpoint exists (it answers JSON, not a 404/fallback), but no request
constructible from the shipped client is accepted from outside a real
browser session. What the gate actually checks could not be determined from
outside; the client-side fallback means matchmaking degrades to RTDB-only
rooms when it fails. Recorded as observed; the cause is **not** established.
