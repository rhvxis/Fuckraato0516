# neon-escape-re

Reverse engineering of the browser game **NEON ESCAPE** (https://neon-escape.pages.dev/,
build `1.0.1+202612010409`) — a custom WebGL engine + React + Firebase multiplayer
game whose client is served to every visitor. This repo holds the decrypter, the
deobfuscated source reconstruction, and every dataset extracted from the client.

## Contents

- `tools/neon_decrypt.py` — decrypter for the client's cosmetic obfuscation
- `src/` — deobfuscated source (every file passes `node --check`), CSS split out of the HTML
- `docs/analysis-report.md` — full analysis report
- `docs/modules.md` — original chunk to role mapping, import graph
- `data/game-data.json` — everything extracted, structured: physics constants,
  key bindings, gacha rates, economy, seasons, RTDB layout, offsets
- `data/characters.tsv` — 34 characters
- `data/items.tsv` — 123 items/accessories with rarities
- `data/gacha-defs.txt` — raw gacha definitions
- `data/offsets.tsv` — 113 key byte offsets across the original files
- `data/strings-jp.txt` — all 2,583 unique Japanese strings in the client
- `data/announcements.txt` — full in-game announcement / changelog texts
- `data/audio-manifest.txt` — 162 audio files (BGM 44 / SE 90 / voice 28)

## The obfuscation is fake

No string-array decoder, no `_0x` names, no control-flow flattening. The disguise
is hex number literals (43,465 in the engine chunk), bracket property access and
`\x` string escapes — plus a right-click block that stops nobody. The decrypter
tokenizes the source and rewrites only where syntactically safe (array literals,
method definitions and computed keys are left intact):

```bash
python3 tools/neon_decrypt.py input.js output.js
python3 tools/neon_decrypt.py --dir ./original ./deobfuscated
```

## Highlights

- Developer preview mode shipped in production: replaces the global `Date`
  with a clock anchored at 2026-12-01, one tap away in the settings screen.
- Full admin panel (`admin-DLZV7EY5.js`) delivered to every visitor; role is
  gated by RTDB `admins/<uid>`, with a hardcoded id-to-admin seed and an
  owner-bootstrap write in the client.
- Production config is the untouched distribution template: TURN URL empty,
  audio flag off, setup instructions still in the file.
- Physics from code: gravity 24, jump 8.2 (runner) / 10.5 (hunter), double
  jump x0.92, CPU speed factors 0.9 / 0.95 / 1.0, no stamina system.

## Notes

Identifier names were destroyed by the minifier and cannot be recovered;
structure, strings, numbers and logic read fine after decryption. Static
analysis of a publicly served client — no writes were made to the service
and its database was never read. The deobfuscated code remains the property
of its original author.

## Documentation index

- `docs/analysis-report.md` — full analysis report
- `docs/obfuscation-spec.md` — the transform, measured and reproduced
- `docs/deep-dive.md` — fingerprint, save format, gacha logic, netcode, maps
- `docs/functions.md` + `data/functions.tsv` — camera/player/physics/AI, all 1,499 functions
- `docs/combat-and-jail.md` — catch判定, jail flow, colliders
- `docs/actor-system.md` — Ent/Actor, ctl authority, CPU brain, anim selection
- `docs/pipeline-and-protocol.md` — shaders, room protocol, match economy
- `docs/anti-cheat.md` — rqOk/sus review and its limits
- `docs/commands-and-offsets.md` — 19 rq kinds, key code excerpts, offsets
- `docs/deeper-read.md` — transport paths, snapshot anatomy, interactions
- `docs/complete-systems.md` — /api/match server, infection jobs/Q, difficulty tables, missions
