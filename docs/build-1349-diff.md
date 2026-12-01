# Build diff: 1.0.1+202612011211 → 1.0.1+202612011349

Decoded game chunk, OLD `chunk-VXXKEJTP.dec.js` (1,913,493 B) vs NEW
`chunk-AZRKSS6O.dec.js` (1,905,036 B), live as of 2026-12-02 04:14 JST.

**Headline: the private-room match-start bug is fixed in the client.**
The `lobby/<code>: null` delete is gone from the atomic start update;
the lobby cleanup is now a separate, failure-swallowing `remove()` that
private rooms skip entirely. Everything else in the game logic —
including every area covered by the two vulnerability sweeps — is
statement-for-statement identical. The only other differences are the
version constants, the re-keyed packer's self-defending boilerplate,
and module alias tables.

## Method

Both files were tokenized with acorn (the string-table declaration
stubbed out), split into statement chunks at top-level `;` / braces,
and compared as multisets twice: raw (11,215 / 11,219 chunks differ —
pure identifier renaming) and with identifiers normalized away
(18,743 OLD / 18,747 NEW chunks; **only 7 chunks unique to OLD and 11
unique to NEW**). A normalized chunk captures string literals, numeric
constants and structure, so any change to a string, a constant, or
control flow anywhere in the file must surface there. All 18
differing chunks are accounted for below. The decoded string tables
were also compared as sets: 9,250 entries in both, 5 differing entries
per side (the version string plus 4 packer junk strings).

Caveat: a multiset diff is order-insensitive; a pure reordering of
identical statements would not surface. No evidence of any reordering
was seen while reading the differing regions in context.

## 1. Build constants

| | OLD (1211) | NEW (1349) |
|---|---|---|
| `Ee` | `"1.0.1+202612011211"` | `"1.0.1+202612011349"` |
| `Ni` | `0x2f2c9df0cb` | `0x2f2c9df155` |

Both sit in the same declaration, otherwise unchanged:

```js
// OLD
Ee="1.0.1+202612011211",Ni=0x2f2c9df0cb,yf=[]
// NEW
Ee="1.0.1+202612011349",Ni=0x2f2c9df155,yf=[]
```

(`Ni` is the build number 202612011211 / 202612011349 in hex, as
before. `yf=[]` — the grantStaff seed table is still empty.)

## 2. The private-room bug: FIXED

The bug (validation-1211.md): match start was one atomic root update
of four paths. For a private room there is no `lobby/<code>` entry,
deleting it returned `permission_denied`, the whole update failed, the
host's `.catch(() => {})` swallowed it, and guests waited in the lobby
forever while the host played alone.

OLD — `Net.send`, `t:"start"` branch (identifiers as decoded):

```js
Mz["t"]==="start"?(Mw["started"]=!0x0,Mw["hubUid"]=Mz["hub"]||null,
Mx["update"](this["r"]("/"),{
  ["rooms/"+Mw["code"]+"/start"]:MY(Mz),
  ["rooms/"+Mw["code"]+"/host"]:Mz["hub"]||Mw["you"],
  ["rooms/"+Mw["code"]+"/meta/phase"]:"game",
  ["lobby/"+Mw["code"]]:null
})["catch"](MQ),this["pickHost"](Mw)): ...
```

NEW — the update has only three paths, and the lobby delete is a
separate statement guarded by the room's `priv` flag:

```js
kN["t"]==="start"?(kS["started"]=!0x0,kS["hubUid"]=kN["hub"]||null,
kM["update"](this["r"]("/"),{
  ["rooms/"+kS["code"]+"/start"]:kI(kN),
  ["rooms/"+kS["code"]+"/host"]:kN["hub"]||kS["you"],
  ["rooms/"+kS["code"]+"/meta/phase"]:"game"
})["catch"](kJ),
kS["priv"]||kM["remove"](this["r"]("lobby/"+kS["code"]))["catch"](()=>{}),
this["pickHost"](kS)): ...
```

Semantics of the fix:

- The atomic update can no longer be poisoned by the lobby path — it
  contains only `rooms/<code>/start`, `rooms/<code>/host` and
  `rooms/<code>/meta/phase`, the three paths already measured to
  succeed individually and together.
- Private rooms (`room.priv` truthy) skip the lobby removal entirely —
  they never created a `lobby/<code>` entry.
- Public/quick rooms still get their lobby entry removed, but as an
  independent fire-and-forget `remove()` with its own
  `.catch(() => {})`; even if the RTDB rules still deny it, the
  failure is isolated and cannot affect match start.

Nothing else in the start flow changed: `mkRoom` is identical
(16,000 ms `rlim/<uid>` rate limiter, root multi-path update of
`rooms/<code>/meta` + `rlim/<uid>`, same retry/error text), the lobby
presence write (`!priv && you===host && !started` → `lobby/<code>`
`{n: roster length}`) is identical, and `leave()` still removes
`rooms/<code>` and `lobby/<code>` separately, as before. Whether the
RTDB rules themselves were also changed cannot be seen from the
client; the client no longer depends on the answer.

## 3. Vulnerability-sweep areas: all unchanged

Every item below is covered by the whole-file normalized diff: a
change to any of these code paths would have produced a differing
chunk, and none did (beyond the items in §2 and §4). Spot checks are
noted where taken.

| Area (sweep ref) | Verdict | Evidence |
|---|---|---|
| Save `push()` shape (E1) | identical | no differing chunk; syncable exclusion list `$c=["_rev","_dirty","_force","_bk","_uid","installHide","friendCode","debug"]` unchanged in the Ee/Ni declaration |
| ecoWin caps `Ao` (E4) | identical | spot check: `0x2dc6c0` (3,000,000) ×1, `0x7530` (30,000) ×4, `0xc350` (50,000) ×2 in both files |
| Gacha `gachaRoll` (E3) | identical | no differing chunk; all gacha strings unchanged |
| Rank writes (E2) | identical | no differing chunk |
| `pri` / `pickHost` host succession (M2) | identical | pickHost region read in context in both; lobby/`priv` handling around it unchanged |
| m-filter `t:"end"` exemption (M1) | identical | the whole `Net.send` dispatch was read in both files for §2; the `end` broadcast-over-links block preceding the start branch is character-identical modulo renaming |
| rqOk / `n` handling (M5) | identical | same dispatch: the `rq` branch still assigns `n` from the local `rqN` counter client-side in both |
| Account code `issueCode`/`loginCode` (S1) | identical | no differing chunk; `Sc` still maps a friend code to `"id"+code+"@player.neonescape.app"` in the Ee/Ni declaration |
| `did` generation `Hl` (S3) | identical | no differing chunk |
| `deleteAccount` (S2) | identical | no differing chunk |
| Friend writes (S4) | identical | no differing chunk |
| `blk` (M6) | identical | no differing chunk |
| Admin paths / `yf` | identical | `yf=[]` in both |

In short: **1349 fixes the start regression and nothing else.** None
of the sweep findings — critical, high or medium — are addressed in
this build.

## 4. Everything else that changed

- **Packer self-defending boilerplate (cosmetic).** The
  javascript-obfuscator wrapper at the head of the code was
  regenerated: in OLD the global-object getter
  (`Function("return (function) " + "{}.constructor(\"return this\")( )" + ");")`)
  is inlined in the wrapper function; in NEW it is factored into a
  named inner function that is called once and whose result is reused.
  The two anti-tamper junk strings and their character-class regexes
  were re-randomized (e.g. `"[LijfJRUiZUkGfkGERbjUHTIfZMmWkJkRDTqJKbSFuSMNwVECPAS]"`
  / the mangled `".LineonjfJ-…"` string in OLD vs
  `"[OONLbMTlFTiUKVIbkmVSVKxiiKXSPIXlElSZTXDCEPOONubyLQUzUDAFX]"` /
  `"OON.LbneoMTlFnTi-eUK…"` in NEW; same for the mangled
  `"about:blank"` string). These are 4 of the 5 differing string-table
  entries; the fifth is the version string.
- **Module alias tables (cosmetic).** The import/export
  `X as Y` alias chunk differs in alias assignment and by one entry
  (~265 → ~267 name tokens), a byproduct of the re-pack; the final
  export statement at the file tail is byte-identical in both,
  including `Ee as F`.
- **No text changes.** With the 5 entries above excluded, the decoded
  string tables are exactly equal (9,250 entries): no UI text, help
  text, eligibility text or error message changed.
- **No API changes.** All `/api/…` route strings are in the (equal)
  string table; no route was added or removed.
- **No gameplay-constant changes.** Spot checks: float literals
  `6.3` ×13, `0.42` ×40, `3.6` ×24 in both files (the physics block —
  `Gt=6`, `wn=6.3`, `Gd=0.42`, `Kd=3.6` — is inside those counts and
  produced no differing chunk). The 27 `Q` constants, the rq
  whitelist, mvCheck/sus, netcode/snapshot/hub code and the map/AI
  code likewise produced no differing chunks.
- **No new features.** No new strings, no new routes, no new chunks
  beyond the restructured start statement and the regenerated
  boilerplate.

## Verdict

1349 is a one-fix hotfix: it repairs the private-room match-start
regression introduced by the 1211 hardening, by removing the lobby
delete from the atomic start update and making it a separate,
priv-gated, failure-isolated cleanup. All other logic — including
every vulnerability-sweep finding — is carried over untouched.
