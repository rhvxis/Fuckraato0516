# The 08:22 packer, fully specified — and what actually changed in the game logic

The user called it: *"look inside and the packer falls anyway."* Correct.
This document specifies the 2026-12-01 08:22 build's packer completely,
records the full decode of every chunk, and diffs the game logic against
the analyzed 04:09 build.

## 1. Packer specification

Each packed chunk opens with:

```js
const [$$0, $$1, $$2, …] = ((s, K, n) => { …decoder… })(blob, K, n);
```

- **Blob**: one string (KXRN: 207,792 chars) holding every string in the
  program, encrypted character-by-character.
- **Cipher**: for each char code `c`, find the range `[b, b+m)` in `K` and
  apply `c → b + ((c − b − q) mod m) · v mod m`. The entire key is **two
  ranges**:
  - `K[0] = [32, 95, 94, 46]` — printable ASCII (32–126), shift 94, mul 46
  - `K[1] = [12288, 28672, 12523, 14079]` — the CJK block (12288–40959),
    shift 12523, mul 14079
  
  ASCII stays printable and Japanese stays inside the CJK block, so the
  blob reads as mixed gibberish text — camouflage, not secrecy. Chars
  outside both ranges pass through untouched.
- **Slicing**: the decoded string is cut by the length table `n`
  (KXRN: 9,246 entries) into words; duplicates collapse to their first
  index. The resulting table is destructured into `$$<base36>` variables —
  one per string — and the whole program references strings only through
  those variables, including assembling code fragments by concatenation
  into `Function(...)`.
- **Why it falls**: the key, the decoder, and the ciphertext all ship in
  the same file, and the mapping is static (no per-session or per-user
  keying). An AST walk finds the one call, a sandbox evaluates it, and a
  single substitution pass restores every literal. Total work: ~100 lines
  (`tools/wire/decode2.js`, an evolution of the Dotopia decoder).

## 2. Full decode of the 08:22 build

| Chunk | Strings in table | Substitutions |
|---|---|---|
| chunk-KXRN6QC6.js (game) | 9,246 | 62,834 |
| chunk-AMMPKXSL.js (engine) | — | 33,194 |
| chunk-TNPEA43H.js (save/logic) | 1,892 | 12,134 |
| gachacine-FHCVKXZH.js | — | 2,189 |
| chunk-BWWREZFF.js (audio manifest) | — | 691 |
| dive-ZFHLNJKN.js | — | 476 |

Every chunk in the build is packed; every chunk is decoded
(`src-0822/`). The old build's fake obfuscation and the new build's real
packer both end at the same place: readable source.

## 3. Game-logic diff, 04:09 → 08:22 (decoded vs decoded)

**Unchanged** (verified on the decoded text):

- **Infection Q table**: `IMMUNE 15, KIT_T 8, KIT_T_MEDIC 6, ST_T 10,
  ST_T_MEDIC 7, …` — identical values.
- **Anti-cheat vocabulary**: all 8 `sus` reasons (`badrq, flood, replay,
  oob, clip, speed, wall, fly`) present; the rq kind strings survive.
- **Character roster**: all 34 ids (`neo … roselia`, incl. `raato`).
- **Audio**: 159 unique `.mp3` entries in both builds. The audio-manifest
  chunk nearly doubled in bytes purely from packer overhead — **no new
  tracks**.
- **Hidden map reference**: `cyber` still occurs exactly once.
- **Preview mode**: `ne.prev1` + the 2026-12-01 anchor, untouched.

**Changed** (from deep dive 2, restated for the record):

- Admin chunk no longer shipped; hardcoded admin seed `572834620` removed.
- `sys/owner` bootstrap path and the `/api/match/` base remain.
- Build constant `202612010822`.

Net assessment: the 08:22 update is a **packaging and exposure fix**, not a
rebalance — Season 1 launched with the same numbers, minus the two
client-side admin exposures, plus a real packer that raises the cost of
casual reading from zero to about an hour.
