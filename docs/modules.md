# Module map (after decryption)

Build: `1.0.1+202612010409` (2026-12-01) / https://neon-escape.pages.dev/

| Deobfuscated file | Original | Role |
|---|---|---|
| `src/js/inline-script-0.js` | module script inside index.html | App entry point; imports all chunks and boots the game |
| `src/js/inline-script-1.js` | small script inside index.html | Boot helper |
| `src/css/inline-style-0.css` | `<style>` inside index.html | All CSS (497 KB, inlined into the HTML) |
| `src/js/chunk-AMMPKXSL.js` | js/chunk-AMMPKXSL.js | Custom WebGL engine (vertex batching, matrix stack, bones, map geometry/collision) |
| `src/js/chunk-MHM54P6O.js` | js/chunk-MHM54P6O.js | React UI, Firebase layer (Auth/RTDB/App Check), operator logic, announcements, item data |
| `src/js/chunk-TNPEA43H.js` | js/chunk-TNPEA43H.js | Game logic, save system (`neonEscape.v1`), preview mode `ne.prev1`, season table |
| `src/js/chunk-BWWREZFF.js` | js/chunk-BWWREZFF.js | Audio manifest (BGM 44, SE 90, voice 28) |
| `src/js/admin-DLZV7EY5.js` | js/admin-DLZV7EY5.js | Operator admin panel (dynamically imported for admins only; still delivered to everyone) |
| `src/js/gachacine-FHCVKXZH.js` | js/gachacine-FHCVKXZH.js | Gacha cutscene |
| `src/js/dive-ZFHLNJKN.js` | js/dive-ZFHLNJKN.js | Vehicle/dive actions |
| `src/js/config.js` | config.js | Operator config (Firebase, TURN, App Check, audio flag) |
| `src/js/sw.js` | sw.js | Service worker (never obfuscated) |

## Import graph (summary)

- inline-script-0 → AMMP (engine), MHM (UI/net), TNPEA (logic), BWW (audio table)
- TNPEA → AMMP
- admin → MHM, TNPEA, AMMP, BWW
- gachacine / dive → lazy-loaded during gameplay

## Notable modules inside TNPEA

- `ne.prev1` preview: global `Date` replacement pinning the clock to
  2026-12-01, with an isolated save (`ne.prev1.save`)
- Season table: Beta = 2026-11-18 → 11-30, Season 1 = 2026-12-01 → 2027-01-31
- Save: localStorage `neonEscape.v1` (switches to `ne.prev1.save` in preview)
