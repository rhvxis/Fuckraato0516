# NEON ESCAPE — Full Analysis Report

- Target: https://neon-escape.pages.dev/
- Date: 2026-12-01 (static analysis only; no writes to the service, database never read)
- Build: `1.0.1+202612010409` (version.json, built 2026-12-01T04:09:21Z)
- What it is: a browser 3D escape/tag game (PWA) with online multiplayer via
  Firebase, seasons, gacha, a battle pass and paid currency.

## 1. File inventory

| File | Size | SHA-256 (first 16) | Role |
|---|---|---|---|
| index.html | 664,845 B | 934acba7707a632e | Entry page; 497 KB of CSS inlined |
| js/chunk-AMMPKXSL.js | 1,343,129 B | a23cedd2bcfe0f63 | Custom WebGL engine, map geometry/collision |
| js/chunk-MHM54P6O.js | 1,275,583 B | 3f2c288431ecb882 | React UI, Firebase layer, operator logic, announcements, item data |
| js/chunk-TNPEA43H.js | 219,386 B | 316532e5bee01e7d | Game logic, save system, preview mode |
| js/chunk-BWWREZFF.js | 6,085 B | 5108488f815f7886 | Audio manifest (162 files) |
| js/admin-DLZV7EY5.js | 42,758 B | db851ab280950557 | Operator admin panel (see §5) |
| js/gachacine-FHCVKXZH.js | 31,402 B | 57970d8bbfc65fd6 | Gacha cutscene |
| js/dive-ZFHLNJKN.js | 7,764 B | 32a22624b21d6555 | Vehicle/dive actions |
| config.js | 1,402 B | a0e5b13b34e499cb | Operator config (see §8.1) |
| sw.js | 9,160 B | 43f6f19fa153270a | Service worker — **not obfuscated, commented** |
| manifest.webmanifest | 685 B | — | PWA manifest |
| audio, 162 files | n/a (see note) | — | BGM 44, SE 90, voice 28 |

Note: audio is served without Content-Length, so per-file sizes cannot be
measured with HEAD. Largest sampled track (bgm_game): 2,670,803 B.

First load is ~4.2 MB (HTML 665 KB + JS 2.85 MB + 9 font files ~612 KB + logo
95 KB), hence the "NEON-NET // BOOT SEQUENCE" loading screen.

## 2. Architecture

- Rendering: no known engine. The string `three` occurs 0 times across all
  files; no Three.js class names or shader chunks. The engine is custom WebGL
  (vertex batching, matrix stack, bones) in chunk-AMMPKXSL.
- UI: React, bundled into chunk-MHM54P6O.
- Backend: Firebase SDK 10.12.2 — Auth + Realtime Database (asia-southeast1)
  + App Check (reCAPTCHA v3).
- Multiplayer: WebRTC P2P first, Firebase relay as fallback. The TURN relay
  URL is not configured (empty), so unreachable peers fall back to the relay.
- Cross-game: friend integration with the author's other title (Dot Rush)
  through a Cloudflare Worker, `dotrush-battle.keeikea3pro.workers.dev`,
  hardcoded as the default when `window.NE_DR_URL` is unset.
- PWA: service-worker offline cache, push notifications, update checks via
  version.json. Terms / commerce-disclosure / privacy pages exist.

## 3. The "obfuscation" is cosmetic

The game JS looks obfuscated but shows none of the fingerprints of a real
obfuscator (javascript-obfuscator and similar):

- No string-array decoder — strings are plain literals.
- No `_0x` identifiers, no control-flow flattening.
- Only bracket property access (`obj['prop']`) and hex numeric literals
  (43,465 of them in the engine chunk).

Any formatter makes it readable. `tools/neon_decrypt.py` in this repo reverses
it mechanically (hex→decimal, bracket→dot where syntactically safe, `\x`
escape decoding, indentation); all outputs pass `node --check`. On top of
that, sw.js and config.js ship completely unobfuscated, and the page blocks
right-click — which stops nobody, since every asset is fetchable with curl.

## 4. Preview mode `ne.prev1` — a developer time simulator in production

The settings screen shows a preview button to **every** user. Behavior,
recovered from code:

1. Copies the current save, forces the season field to `sea='b'` (Beta),
   sets `_prevSim=1`, stores it under localStorage `ne.prev1.save`
   (the real save is `neonEscape.v1`).
2. Replaces the global `Date` with a subclass: `Date.now()` and `new Date()`
   return a clock anchored at **2026-12-01T00:00:05+09:00**, advancing in
   real time from the moment of first entry (offset kept in sessionStorage
   `ne.prev1.t`, active flag `ne.prev1`).
3. Reloads into preview: a "preview" bar with the fake clock is shown;
   the client runs offline.
4. Exiting deletes the preview save and flags and reloads.

It is a season-rollover QA tool, but it ships enabled in the production build
and every date gate in the game (including the early-registration campaign
below) is evaluated against this replaceable clock on the client.

## 5. Admin system

- `admin-DLZV7EY5.js` (42 KB) is delivered to every visitor — it appears in
  the service worker's cache list. At runtime it is imported only for admins.
- Role check: RTDB `admins/<uid>` must equal `admin` (`canDebug`: admin or
  tester).
- Owner bootstrap in the client: if unclaimed, code writes
  `{'sys/owner': uid, 'admins/'+uid: 'admin'}` — the classic first-come
  pattern; actual safety depends entirely on the RTDB rules, which were not
  probed.
- A hardcoded seed maps one account id to admin: `[['572834620','admin']]`.
- Panel features: user list (users/pub/admins/bans/limits/sess), bans,
  device bans (`devBans/`), role grants (admin/tester), account deletion
  (operator accounts are protected from deletion).

## 6. Backend layout

Realtime Database roots observed in code (31):
`admins/ backups/ bans/ blocks/ codes/ devBans/ devs/ ent/ friends/ gifts/
inqs/ inquiries/ invites/ limits/ lobby/ news/ newsImg/ players/ pub/
pushsubs/ rank/ redeem/ ribs/ rooms/ secret/ seen/ sess/ sig/ status/
users/ wallet/`

- Save: localStorage `neonEscape.v1`, cloud-synced. Reserved fields protected
  during sync include `_rev _dirty _force _bk _uid installHide friendCode`.
- Auth tokens and ids sit in localStorage in plain text: `ne.token`,
  `ne.uid`, `ne.did`, `ne.gcid`, `ne.gn`, `ne.lp`, `ne.pcoff`, `ne.sa.*`,
  `ne.sp.*`, `ne.tos`.
- One session per account: logging in on a second device kicks the first
  back to the title screen.

## 7. Game data (extracted — see `data/game-data.json`)

- Modes: escape, infection tag, treasure hunt, custom match, solo.
- Maps: Edo, school, abandoned hospital, abandoned school, abandoned office,
  pyramid, shopping mall, candy, Tokyo, town, park (16 BGM variants).
- Seasons: Beta 2026-11-18 → 11-30; Season 1 2026-12-01 → 2027-01-31.
  December events: random snow matches, Christmas tree on all maps (Dec 15–31).
- Characters: 34. Items/accessories/ribbons: 123 named entries with rarities.
- Physics (from code): gravity 24; jump velocity 8.2 (runner) / 10.5 (hunter);
  double jump ×0.92 (max 2); spring item ×1.45 ground / ×1.3 air; entity
  height 1.9 (hunter) / 1.5 (runner); boost item ×1.3 speed; CPU speed factor
  by difficulty 0.9 / 0.95 / 1.0; no stamina system; carrying treasure slows
  the runner (heavy warning below 0.62 speed ratio).
- Match defaults: 300 s, 2 hunters, 6 runners, difficulty 1.
- Gacha rates (from definitions and in-game help): free-coin gacha SSR 3% /
  SR 17% / R 80% (500/pull, SSR guaranteed at 50); coin gacha SR 15% / R 85%
  (300/pull); rare-diamond gacha SSR 12% / SR 88% (30 gems/pull, SSR
  guaranteed in a 10-pull); premium gacha SSR 12% (paid coins only, 300/pull,
  SSR guaranteed at 30). Duplicates convert to gems (R 10 / SR 25 / SSR 50).
  Paid coins expire 180 days after purchase.
- Campaigns: invite-a-friend pays both sides 1,000 coins / 50 gems / 10
  tickets (code within 24 h, inviter capped at 50); early registration
  (login by Dec 7 23:59) pays 5,000 coins / 300 gems / 5 premium tickets.
- Audio: BGM 44, SE 90, voice lines 28 (announcer: start_hunter,
  start_zombie, escape, caught, …).

## 8. Issues summary

1. config.js is the distribution template, verbatim: setup instructions
   ("paste your Firebase config here", "see README — TURN / security")
   ship in production.
2. Unfinished setup in production: `NE_TURN_URL = ""` (no TURN relay),
   `NE_AUDIO = false` (audio off in config despite 162 audio files present).
3. Cosmetic obfuscation + right-click blocking (§3).
4. Developer preview mode (global `Date` replacement) ships in production,
   one tap away in settings (§4).
5. The full admin panel ships to every visitor; the client-side role check
   is the front door and everything depends on RTDB rules (§5).
6. Author's Cloudflare account name leaks via the worker subdomain
   (`keeikea3pro`). Sister sites (dot-rush.pages.dev, dotopia.pages.dev),
   a Discord invite and a `http://127.0.0.1` leftover are also in the code.
7. 497 KB of CSS inlined into the HTML; the HTML is `must-revalidate`, so
   it is re-downloaded on every visit instead of being cached as a file.
8. Auth tokens in localStorage (§6).

Fair points: the security headers (CSP etc.) are properly set by Cloudflare
Pages, source maps are not exposed (`.map` requests return the SPA fallback),
and the Firebase apiKey being visible is by design, not a leak.

## Appendix

- `data/game-data.json` — everything above, structured.
- `data/characters.tsv`, `data/items.tsv`, `data/gacha-defs.txt`,
  `data/offsets.tsv`, `data/strings-jp.txt`, `data/announcements.txt`,
  `data/audio-manifest.txt`
- `src/` — deobfuscated source; `tools/neon_decrypt.py` — the decrypter.
