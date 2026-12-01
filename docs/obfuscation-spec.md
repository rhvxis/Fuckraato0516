# Obfuscation spec — the NEON ESCAPE transform, measured and reproduced

The client's "encryption" is a deterministic text transform, not an
obfuscator product. The rules below were measured on the shipped chunks and
then **reproduced**: `tools/neon_obfuscate.py` implements the transform, and
re-applying it to the deobfuscated source regenerates the original's pattern
statistics (round-trip A). Applying it to clean code and decrypting the
result returns the clean code exactly (round-trip B).

## The rules

Applied in this order (order matters — P4 before P1 is what produces the
shipped `!0x0` / `!0x1` forms):

| # | Rule | Example |
|---|---|---|
| P4 | `true` → `!0`, `false` → `!1` (minifier idiom) | `return true` → `return !0` |
| P1 | Every integer literal → lowercase hex. Floats stay decimal. | `1000` → `0x3e8`, `0` → `0x0`, `0.5` → `0.5` |
| P2 | Every member access → bracket notation with a single-quoted string | `obj.name` → `obj['name']` |
| P3 | Inside string literals: space → `\x20`, `"` → `\x22`, the `\n` escape → `\x0a`. Japanese text is left plain. | `"hero unit"` → `"hero\x20unit"` |

On top of this sits ordinary minifier output (short identifier names,
whitespace removal) — standard tooling, not part of the "encryption".

## Measurements (original chunks)

| File | Hex ints | Floats (decimal) | Bracket accesses | `\x20` in strings | Literal spaces in strings |
|---|---|---|---|---|---|
| chunk-AMMPKXSL.js | 43,465 | 39,060 | 22,818 | 510 | **0** |
| chunk-TNPEA43H.js | 5,320 | 6,283 | 4,733 | 483 | **0** |
| chunk-MHM54P6O.js | 13,463 | 5,850 | 37,822 | 10,326 | **0** |

- Decimal integers left in code: a handful per file (≤27), all inside regex
  literals or exponent notation — i.e. P1 is effectively total.
- Dot access on common APIs (`Math.floor`, `.push`, `.length`, …) surviving
  in the original: **0**. The only dots left are in import paths and decimal
  points. P2 is total.
- Spaces inside string literals are 100% escaped (`\x20`); real obfuscators
  don't do this — it is the fingerprint of a hand-rolled transformer (or an
  LLM asked to "encrypt" the code), matching the absence of a string-array
  decoder, `_0x` identifiers and control-flow flattening.

## Round-trip verification

**A — decrypt → re-obfuscate → compare with the original**
(chunk-TNPEA43H.js, pattern counts):

| Pattern | Original | Re-obfuscated |
|---|---|---|
| hex literals | 5,320 | 5,320 |
| `\x20` escapes | 483 | 483 |
| `\x0a` escapes | 3 | 3 |
| `!0x0` / `!0x1` | 206 | 206 |
| bracket accesses | 4,733 | 4,733 |
| leftover dot accesses in code | — | 0 |

**All five pattern classes reproduce exactly**, and the re-obfuscated output
passes `node --check`. (An early simulator build showed a +68 bracket excess;
that was a bug in the simulator — it bracketed the dots of `...` spread —
not a gap in the pattern model. Fixed and re-verified.)

**B — clean code → obfuscate → decrypt → compare**

A handwritten sample (class, methods, strings with spaces and a newline
escape, floats, booleans) obfuscated by the simulator is visually
indistinguishable from the game's own code style, and decrypting it returns
the sample **byte-for-byte** (whitespace-normalized).

## Tools

- `tools/neon_decrypt.py` — the inverse transform (decrypter).
- `tools/neon_obfuscate.py` — this spec as code (the simulator).
